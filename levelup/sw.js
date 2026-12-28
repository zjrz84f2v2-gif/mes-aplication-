/* Level Up English — hors connexion et mises à jour. Portée : ce dossier.
   D'autres applis partagent ce domaine : on ne lit, n'écrit et n'efface QUE les caches `levelup-…`.
   La progression n'est pas ici (elle est dans localStorage) : une mise à jour ne peut pas la toucher.
   À chaque publication : régénérer files.js et changer le numéro V. */
const V = '5';
try { importScripts('files.js?v=' + V); } catch (e) { /* sans la liste, on garde au moins la page */ }
const SCOPE = new URL('./', self.location).href, PRE = 'levelup-', FONTS = 'levelup-fonts-1';
const LIST = [...new Set(['./', ...(Array.isArray(self.LEVELUP_FILES) ? self.LEVELUP_FILES : [])].map(f => new URL(f, SCOPE).href.split('#')[0]))].filter(u => u.startsWith(SCOPE) && !/\/sw\.js(\?|$)/.test(u));
const hash = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
const MAIN = PRE + 'app-' + V + '-' + hash(LIST.join());
const SHORT = 2500, SLOW = 30000, ANY = { ignoreVary: true };
let slowUntil = 0;

const keepable = r => r && r.ok && r.status === 200 && r.type === 'basic' && !r.redirected;
const isFont = u => u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';

/* Polices : la feuille de style liée dans la page, puis seulement les fichiers latins. */
async function fonts(page) {
  const c = await caches.open(FONTS), html = await page.text();
  for (const m of html.matchAll(/href="(https:\/\/fonts\.googleapis\.com\/[^"]+)"/g)) {
    const url = m[1].replace(/&amp;/g, '&'); if (!/\/css/.test(url)) continue;
    const r = await fetch(url, { mode: 'cors', credentials: 'omit' }); if (!r.ok) continue; const css = await r.clone().text(); await c.put(url, r);
    for (const b of css.matchAll(/\/\*\s*latin(?:-ext)?\s*\*\/[^}]*?url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)) if (!await c.match(b[1], ANY)) { const f = await fetch(b[1], { mode: 'cors', credentials: 'omit' }); if (f.ok) await c.put(b[1], f); }
  }
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(MAIN), miss = []; let i = 0;
  const one = async u => { try { const r = await fetch(u, { cache: 'no-cache' }); if (!keepable(r)) throw new Error(r.status); await c.put(u, r); } catch (x) { miss.push(u); } };
  await Promise.all(Array.from({ length: 6 }, async () => { while (i < LIST.length) await one(LIST[i++]); }));
  // une page ou un script manquant = version incomplète : on garde l'ancienne, le navigateur réessaiera plus tard
  if (miss.some(u => u === SCOPE || /\.(js|css|html)(\?|$)/.test(u))) { await caches.delete(MAIN); throw new Error('Fichiers manquants : ' + miss.join(' ')); }
  await fonts((await c.match(SCOPE)).clone()).catch(() => {});
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(k => k.startsWith(PRE) && k !== MAIN && k !== FONTS);
  await Promise.all(old.map(k => caches.delete(k))); await self.clients.claim();
  if (old.length) (await self.clients.matchAll({ type: 'window' })).filter(w => w.url.startsWith(SCOPE)).forEach(w => w.postMessage({ type: 'levelup-update', version: V }));
})()));

async function cached(req, nav) { const c = await caches.open(MAIN); return (await c.match(req, ANY)) || (nav ? c.match(SCOPE, ANY) : undefined); }
/* Réseau d'abord ; s'il traîne plus de 2,5 s on sert la copie, et on ne l'attend plus pendant 30 s. */
async function app(e) {
  const req = e.request, nav = req.mode === 'navigate', t0 = Date.now();
  const net = fetch(req).then(r => {
    if (Date.now() - t0 < SHORT) slowUntil = 0; // le réseau est revenu à la normale
    // la page n'est mise en cache qu'à l'installation, avec tous ses fichiers : jamais une page neuve avec d'anciens scripts
    if (!nav && keepable(r)) { const copy = r.clone(); e.waitUntil(caches.open(MAIN).then(c => c.put(req, copy)).catch(() => {})); }
    return r;
  });
  net.catch(() => {}); e.waitUntil(net.catch(() => {}));
  let t; const late = new Promise(ok => { t = setTimeout(ok, Date.now() < slowUntil ? 0 : SHORT, 'late'); });
  const first = await Promise.race([net.catch(() => 'fail'), late]); clearTimeout(t);
  if (first instanceof Response && (first.ok || first.type === 'opaqueredirect' || first.status < 500)) return first;
  const hit = await cached(req, nav); if (first === 'late' && hit) slowUntil = Date.now() + SLOW;
  return hit || (first instanceof Response ? first : net);
}
/* Polices : la copie d'abord (les fichiers ne changent jamais d'adresse). */
async function font(e, u) {
  const c = await caches.open(FONTS), hit = await c.match(u.href, ANY), css = u.hostname === 'fonts.googleapis.com';
  const net = () => fetch(u.href, { mode: 'cors', credentials: 'omit' }).then(async r => { if (r.ok) await c.put(u.href, r.clone()); return r; });
  if (hit) { if (css) e.waitUntil(net().catch(() => {})); return hit; } return net();
}
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || r.headers.has('range')) return; const u = new URL(r.url);
  if (isFont(u)) return e.respondWith(font(e, u)); if (r.url.startsWith(SCOPE)) e.respondWith(app(e));
});
