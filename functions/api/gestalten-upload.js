// Sicheres Hochladen fuer den Tab "Gestalten" (/webpages/gestalten/).
// Die Projekt-ZIP wird in Teilen (je hoechstens 50 MB, Grenze von Cloudflare
// fuer eine Anfrage: 100 MB) in den privaten R2-Speicher "gestalten-projekte"
// geladen (Binding GESTALTEN, Speicherort EU). Niemand ausser dem Verlag kann
// die Dateien abrufen; eine Lebenszyklus-Regel im Speicher loescht sie nach
// 90 Tagen. Siehe DOCUMENTATION.md, "Tab Gestalten".
//
// Ablauf (alles POST, nur von der eigenen Seite):
//   ?schritt=start  Body {groesse}            -> {schluessel, uploadId}
//   ?schritt=teil&schluessel=..&uploadId=..&nr=N  Body: Datenstueck -> {partNumber, etag}
//   ?schritt=fertig Body {schluessel, uploadId, teile:[{partNumber, etag}]} -> {nummer}

const MAX_BYTES = 1024 ** 3;          // hoechstens 1 GB pro Projekt
const MAX_TEIL = 55 * 1024 * 1024;    // Stuecke zu 50 MB plus Spielraum
// Kostengrenze: R2 kennt keine feste Ausgabengrenze. Deshalb nimmt der Upload
// nichts mehr an, sobald der Speicher 9 GB erreichen wuerde; die ersten 10 GB
// im Monat sind kostenlos. Alte Projekte loescht die 90-Tage-Regel.
const MAX_SPEICHER = 9 * 1024 ** 3;

async function belegt(bucket) {
  let summe = 0, cursor;
  do {
    const seite = await bucket.list({ prefix: "projekte/", cursor });
    for (const o of seite.objects) summe += o.size;
    cursor = seite.truncated ? seite.cursor : undefined;
  } while (cursor);
  return summe;
}
const SCHLUESSEL = /^projekte\/\d{4}-\d{2}-\d{2}\/[0-9a-f-]{36}\.zip$/;

const antwort = (daten, status = 200) =>
  new Response(JSON.stringify(daten), { status, headers: { "Content-Type": "application/json" } });

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin") || "";
  const url = new URL(request.url);
  if (origin !== url.origin) return antwort({ ok: false, fehler: "nicht erlaubt" }, 403);
  if (!env.GESTALTEN) return antwort({ ok: false, fehler: "Speicher nicht eingerichtet" }, 503);

  const schritt = url.searchParams.get("schritt");
  try {
    if (schritt === "start") {
      const { groesse } = await request.json();
      if (!(groesse > 0 && groesse <= MAX_BYTES)) return antwort({ ok: false, fehler: "zu gross" }, 413);
      if ((await belegt(env.GESTALTEN)) + groesse > MAX_SPEICHER) return antwort({ ok: false, fehler: "speicher voll" }, 507);
      const schluessel = `projekte/${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.zip`;
      const mpu = await env.GESTALTEN.createMultipartUpload(schluessel, {
        httpMetadata: { contentType: "application/zip" },
        customMetadata: { groesse: String(groesse) }
      });
      return antwort({ ok: true, schluessel, uploadId: mpu.uploadId });
    }

    const schluessel = url.searchParams.get("schluessel") || "";
    if (schritt === "teil") {
      const nr = Number(url.searchParams.get("nr"));
      const laenge = Number(request.headers.get("Content-Length") || 0);
      if (!SCHLUESSEL.test(schluessel) || !(nr >= 1 && nr <= 25) || !(laenge > 0 && laenge <= MAX_TEIL)) {
        return antwort({ ok: false, fehler: "ungueltig" }, 400);
      }
      const mpu = env.GESTALTEN.resumeMultipartUpload(schluessel, url.searchParams.get("uploadId") || "");
      const teil = await mpu.uploadPart(nr, request.body);
      return antwort({ ok: true, partNumber: teil.partNumber, etag: teil.etag });
    }

    if (schritt === "fertig") {
      const { schluessel: s, uploadId, teile } = await request.json();
      if (!SCHLUESSEL.test(s) || !Array.isArray(teile) || !teile.length || teile.length > 25) {
        return antwort({ ok: false, fehler: "ungueltig" }, 400);
      }
      const obj = await env.GESTALTEN.resumeMultipartUpload(s, uploadId).complete(teile);
      if (obj.size > MAX_BYTES) { await env.GESTALTEN.delete(s); return antwort({ ok: false, fehler: "zu gross" }, 413); }
      return antwort({ ok: true, nummer: s.split("/").pop().replace(".zip", "").slice(0, 8), schluessel: s });
    }
  } catch (e) {
    return antwort({ ok: false, fehler: "Speicherfehler" }, 500);
  }
  return antwort({ ok: false, fehler: "unbekannter Schritt" }, 400);
}
