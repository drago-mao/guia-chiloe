// Playas de Chiloé con prohibición de baño por fragata portuguesa (V 1.28).
// Se lee la lista oficial de Salud Responde (Ministerio de Salud), que cambia varias veces al día.
export const FRAGATA_URL = 'https://saludresponde.minsal.cl/fragata-portuguesa/';
const CHILOE = ['Ancud', 'Quemchi', 'Dalcahue', 'Castro', 'Chonchi', 'Queilén', 'Quellón', 'Quinchao', 'Curaco de Vélez', 'Puqueldón'];
// Última lista revisada a mano: se usa solo si nunca se pudo leer la oficial.
export const FRAGATA_INICIAL = {
  act: '31 de diciembre de 2026, 16:06', leido: Date.parse('2026-12-31T19:06:00Z'),
  playas: [['Punta Voigue', 'Quemchi'], ['Playa Cucao', 'Chonchi'], ['Playa Rahue', 'Chonchi'], ['Playa Norte de Isla Linlín', 'Quinchao'], ['Playa Chaiguao', 'Quellón'], ['Isla Cailín, sector Hualpén', 'Quellón'], ['Isla Chaullín', 'Quellón'], ['Caleta Inio', 'Quellón']].map(([n, c]) => ({ n, c }))
};
const ENT = { amp: '&', nbsp: ' ', ntilde: 'ñ', Ntilde: 'Ñ', aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', middot: '·', '#8211': '–' };
const limpio = (s) => s.replace(/<span class="f2-resol"[\s\S]*?<\/span>/g, '').replace(/<[^>]*>/g, ' ').replace(/&(#?\w+);/g, (m, k) => ENT[k] || ' ').replace(/\s+/g, ' ').trim().slice(0, 90);
// Devuelve null si la página cambió de forma o los números no cuadran: es mejor no mostrar nada nuevo que mostrar algo errado.
export function leerFragata(html) {
  const h = String(html || ''), a = h.indexOf('class="f2-region"');
  const act = (h.match(/Actualizado al\s+(\d{1,2} de [a-zé]+ de \d{4},? \d{1,2}:\d{2})/i) || [])[1];
  const total = Number((h.match(/(\d{1,4})\s+playas? o sector(?:es)? con prohibici/i) || [])[1]);
  if (!act || !total || a < 0) return null;
  const fin = h.indexOf('class="f2-note"', a), cuerpo = h.slice(a, fin > 0 ? fin : undefined);
  if ((cuerpo.match(/<li[\s>]/g) || []).length !== total) return null;
  const lagos = cuerpo.split('class="f2-region"').find((r) => /Regi(ó|&oacute;)n de Los Lagos/.test(r));
  const playas = [];
  for (const b of (lagos || '').split('class="f2-commune"').slice(1)) {
    const c = limpio((b.match(/<strong>([\s\S]*?)<\/strong>/) || [])[1] || '').replace(/^Comuna de /, '');
    if (CHILOE.includes(c)) for (const m of b.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)) playas.push({ n: limpio(m[1]), c });
  }
  return { act, playas };
}
export async function traerFragata(buscar = fetch) {
  const r = await buscar(FRAGATA_URL, { signal: AbortSignal.timeout(7000), headers: { 'accept-language': 'es-CL,es;q=0.9', 'user-agent': 'Mozilla/5.0 (compatible; GuiaChiloe/1.28; +https://guia-chiloe.netlify.app)' } });
  if (!r.ok) return null;
  return leerFragata(await r.text());
}
