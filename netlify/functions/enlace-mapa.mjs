// Lee la ubicación de un enlace de Google Maps, también de los cortos (maps.app.goo.gl) que da el botón "Compartir" (V 1.21).
// El servidor sigue el enlace por la persona, solo dentro de direcciones de Google, y devuelve latitud, longitud y nombre.
const CORTOS = /^(maps\.app\.goo\.gl|goo\.gl|g\.co)$/i;
const GOOGLE = /^((www|maps|consent)\.)?google\.(com|cl)$/i;
const dentro = (la, ln) => la < -41.4 && la > -43.8 && ln > -75.2 && ln < -72.3;

export function sacarEnlace(t) {
  const m = String(t || '').match(/https?:\/\/[^\s"'<>]+|(?:maps\.app\.)?goo\.gl\/[^\s"'<>]+/i);
  if (!m) return null;
  try {
    const u = new URL(/^https?:/i.test(m[0]) ? m[0] : 'https://' + m[0]);
    if (u.protocol === 'http:') u.protocol = 'https:';
    return permitido(u) ? u : null;
  } catch { return null; }
}
function permitido(u) {
  if (u.protocol !== 'https:' || u.port || u.username || u.password) return false;
  if (/^goo\.gl$/i.test(u.hostname)) return u.pathname.startsWith('/maps/');
  return CORTOS.test(u.hostname) || GOOGLE.test(u.hostname);
}
// Primero el punto exacto del lugar (!3d…!4d…); el centro de la pantalla (@…) puede estar corrido y va al final.
export function coordenadas(s) {
  let t = String(s || '');
  try { t = decodeURIComponent(t.replace(/\+/g, ' ')); } catch { /* se usa tal cual */ }
  const n = '(-?\\d{1,3}\\.\\d+)';
  const pruebas = [
    [...t.matchAll(new RegExp('!3d' + n + '!4d' + n, 'g'))].pop(),
    t.match(new RegExp('[?&](?:q|ll|query|destination|daddr|center)=(?:loc:)?\\s*' + n + '\\s*,\\s*' + n)),
    t.match(new RegExp('/(?:search|place|dir)/+' + n + '\\s*,\\s*' + n)),
    t.match(new RegExp('@' + n + ',' + n))
  ];
  for (const m of pruebas) if (m && dentro(+m[1], +m[2])) return { lat: +m[1], lng: +m[2] };
  return null;
}
function nombre(u) {
  const m = u.pathname.match(/\/place\/([^/@]+)/);
  let t = m ? m[1] : (u.searchParams.get('q') || '');
  try { t = decodeURIComponent(t.replace(/\+/g, ' ')); } catch { /* se usa tal cual */ }
  t = t.normalize('NFC').split(',')[0].trim();
  return /^[-\d.°'"NSEWO\s]+$/i.test(t) ? '' : t.slice(0, 120);
}
// La página del lugar trae el punto en su configuración: [[[altura, longitud, latitud]…
function deLaPagina(html) {
  const c = coordenadas((html.match(/!3d-?\d+\.\d+!4d-?\d+\.\d+/) || [''])[0]);
  if (c) return c;
  const m = html.match(/center=(-?\d+\.\d+)(?:%2C|,)(-?\d+\.\d+)/i);
  if (m && dentro(+m[1], +m[2])) return { lat: +m[1], lng: +m[2] };
  const a = html.match(/APP_INITIALIZATION_STATE\s*=\s*\[\[\[[\d.]+,(-?\d+\.\d+),(-?\d+\.\d+)\]/);
  if (a && dentro(+a[2], +a[1])) return { lat: +a[2], lng: +a[1] };
  return null;
}
async function texto(r, max) {
  if (!r.body || !r.body.getReader) return (await r.text()).slice(0, max);
  const rd = r.body.getReader(), dec = new TextDecoder(); let t = '';
  while (t.length < max) { const { done, value } = await rd.read(); if (done) break; t += dec.decode(value, { stream: true }); }
  rd.cancel().catch(() => {});
  return t;
}

export async function leerEnlace(entrada, buscar = fetch) {
  let u = sacarEnlace(entrada), nom = '';
  if (!u) return null;
  const corte = AbortSignal.timeout(8000);
  for (let i = 0; i < 6; i++) {
    nom = nombre(u) || nom;
    const seguir = u.hostname.startsWith('consent.') && u.searchParams.get('continue');
    if (seguir) { u = sacarEnlace(seguir); if (!u) return null; continue; }
    const c = coordenadas(u.href);
    if (c) return { ...c, name: nom };
    const r = await buscar(u.href, { redirect: 'manual', signal: corte, headers: { 'accept-language': 'es-CL,es;q=0.9', 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36' } });
    const a = r.headers.get('location');
    if (r.status >= 300 && r.status < 400 && a) {
      let s; try { s = new URL(a, u); } catch { return null; }
      if (s.protocol === 'http:') s.protocol = 'https:';
      if (!permitido(s)) return null;
      u = s; continue;
    }
    if (!r.ok) return null;
    const p = deLaPagina(await texto(r, 900000));
    return p ? { ...p, name: nom } : null;
  }
  return null;
}
