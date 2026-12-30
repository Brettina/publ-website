// Schalter fuer Tabs: liest im Cloudflare-Dashboard gepflegte Liste abgeschalteter
// Tabs aus Workers KV (Binding SCHALTER, Schluessel "aus", z. B. "gestalten,webshop").
// Ohne Binding, leeren Wert oder bei Fehlern: nichts abgeschaltet.
// Die Antwort wird 60 s zwischengespeichert. Siehe DOCUMENTATION.md, "Tabs abschalten".
export async function onRequestGet({ env }) {
  let aus = [];
  try {
    const wert = env.SCHALTER ? await env.SCHALTER.get("aus") : "";
    aus = String(wert || "").split(",").map(t => t.trim().toLowerCase()).filter(Boolean);
  } catch (e) { aus = []; }
  return new Response(JSON.stringify({ aus }), {
    headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=60" }
  });
}
