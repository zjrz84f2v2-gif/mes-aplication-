/* Level Up English — défis entre amis par lien, sans serveur, et classement de l'appareil.
   Un score reçu par lien est DÉCLARÉ par l'autre personne : le contrôle d'intégrité détecte un lien abîmé, pas une triche. */
(function () {
'use strict';
const So = window.Social = {};
const KEY = 'levelup-social', TAG = '#defi=', VER = 1, MAX_IDS = 40, MAX_DUELS = 100;
So.NOTE = 'déclaré par ton ami·e';
So.now = () => Date.now();
const isO = o => !!o && typeof o === 'object' && !Array.isArray(o);
const h32 = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); return (h ^ h >>> 16) >>> 0; };
const rid = () => { let s = ''; while (s.length < 8) s += Math.floor(Math.random() * 36).toString(36); return s; };
const cleanName = So.cleanName = s => [...String(s == null ? '' : s).normalize('NFC').replace(/[^\p{L}\p{M}\p{N} '’.\-]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, 20).join('').trim();
const int = (x, max) => Number.isInteger(x) && x >= 0 && x <= max;
const okSeed = s => typeof s === 'string' && /^[\w-]{1,24}$/.test(s);
const okId = s => typeof s === 'string' && s.length > 0 && s.length <= 80 && !/[<>"&\u0000-\u001f\u007f]/.test(s);

/* ---------- Tirage identique sur deux appareils ---------- */
So.seed = () => rid();
const idOf = x => typeof x === 'object' && x ? String(x.id !== undefined ? x.id : x.k) : String(x);
/* Ne dépend ni de l'ordre du réservoir ni du hasard. Si un appareil a quelques éléments en plus, le reste du tirage ne bouge pas. */
So.pick = (seed, pool, n) => { const m = new Map(); (pool || []).forEach(x => { const id = idOf(x); if (!m.has(id)) m.set(id, x); }); return [...m].map(([id, x]) => ({ id, x, h: h32(seed + '\n' + id) })).sort((a, b) => a.h - b.h || (a.id < b.id ? -1 : 1)).slice(0, Math.max(0, n)).map(o => o.x); };
So.duelId = (seed, ids) => h32(seed + '\n' + (ids || []).join('\n')).toString(36);

/* ---------- Lien ---------- */
const enc = t => { const b = new TextEncoder().encode(t); let s = ''; b.forEach(c => { s += String.fromCharCode(c); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const dec = t => { const s = atob(t.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(s, c => c.charCodeAt(0))); };
const sum = t => h32('lu-defi' + t).toString(36);
/* {seed, ids, name, score, sec, xp?} → '#defi=…'. score 0..9999, sec 0..36000. xp facultatif : sert au classement. */
So.makeDuel = d => {
  const seed = String(d.seed), ids = (d.ids || []).map(String), score = Math.round(d.score), sec = Math.min(36000, Math.round(d.sec)), xp = d.xp == null ? -1 : Math.round(d.xp);
  if (!okSeed(seed) || ids.length > MAX_IDS || !ids.every(okId) || !int(score, 9999) || !int(sec, 36000) || (xp !== -1 && !int(xp, 1e8))) throw new Error('Défi impossible à créer : données invalides.');
  const body = enc(JSON.stringify([VER, seed, cleanName(d.name), score, sec, xp, me(), ids])); return TAG + body + '.' + sum(body);
};
/* Accepte un fragment ou une adresse complète. Renvoie null si le lien est abîmé, trop long ou invalide. */
So.readDuel = link => {
  try {
    const t = String(link || ''), i = t.indexOf(TAG); if (i < 0 || t.length > 8000) return null;
    const m = /^([\w-]+)\.([0-9a-z]+)$/.exec(t.slice(i + TAG.length)); if (!m || sum(m[1]) !== m[2]) return null;
    const a = JSON.parse(dec(m[1])); if (!Array.isArray(a) || a.length !== 8 || a[0] !== VER) return null; const [, seed, name, score, sec, xp, from, ids] = a;
    if (!okSeed(seed) || typeof name !== 'string' || !int(score, 9999) || !int(sec, 36000) || !(xp === -1 || int(xp, 1e8)) || !/^[0-9a-z]{4,12}$/.test(from) || !Array.isArray(ids) || ids.length > MAX_IDS || !ids.every(okId)) return null;
    return { id: So.duelId(seed, ids), seed, ids, name: cleanName(name) || 'Ami·e', score, sec, xp: xp < 0 ? null : xp, from, own: Object.values(db().me).includes(from), declared: true, note: So.NOTE };
  } catch (e) { return null; }
};

/* ---------- Historique sur l'appareil ---------- */
let mem = null;
const db = () => { let o = mem; if (!o) try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* abîmé ou bloqué */ } if (!isO(o)) o = {}; return { v: 1, me: isO(o.me) ? o.me : {}, duels: Array.isArray(o.duels) ? o.duels.filter(d => isO(d) && d.id && Array.isArray(d.scores)) : [] }; };
const save = o => { o.duels.sort((a, b) => b.at - a.at); o.duels.length = Math.min(o.duels.length, MAX_DUELS); try { localStorage.setItem(KEY, JSON.stringify(o)); mem = null; } catch (e) { mem = o; } };
const pid = () => (window.Store && window.Store.current) || 'local';
/* Numéro au hasard propre au profil : distingue deux amis du même prénom, ne dit rien sur la personne. */
const me = () => { const o = db(), p = pid(); if (!o.me[p]) { o.me[p] = rid(); save(o); } return o.me[p]; };
const add = (d, s) => { const o = db(); let x = o.duels.find(y => y.id === d.id); if (!x) { x = { id: d.id, seed: d.seed, ids: d.ids, scores: [] }; o.duels.push(x); } x.at = So.now(); if (x.scores.some(y => y.k === s.k)) { save(o); return false; } x.scores.push(Object.assign({ at: So.now() }, s)); save(o); return true; };
/* Mon résultat : seul le PREMIER essai compte (après, on connaît les réponses). Renvoie false si déjà joué. */
So.saveMine = d => add({ id: So.duelId(String(d.seed), (d.ids || []).map(String)), seed: String(d.seed), ids: (d.ids || []).map(String) }, { k: me(), name: cleanName(d.name), score: Math.round(d.score), sec: Math.round(d.sec), xp: d.xp == null ? null : Math.round(d.xp) });
/* Résultat reçu (objet renvoyé par readDuel). Ignoré si c'est mon propre lien ou s'il est déjà enregistré. */
So.receive = d => !!d && d.from !== me() && add(d, { k: d.from, name: d.name, score: d.score, sec: d.sec, xp: d.xp });
const beats = (a, b) => a.score !== b.score ? a.score - b.score : b.sec - a.sec;
/* [{id, seed, ids, at, me:{name,score,sec,at}|null, others:[{name,score,sec,at,declared,note}], result:'todo'|'wait'|'win'|'lose'|'tie'}] */
So.history = () => { const o = db(), k = me(), local = new Set(Object.values(o.me)); return o.duels.map(d => { const m = d.scores.find(s => s.k === k) || null, others = d.scores.filter(s => s.k !== k).sort((a, b) => beats(b, a)).map(s => ({ name: s.name, score: s.score, sec: s.sec, at: s.at, declared: !local.has(s.k), note: local.has(s.k) ? '' : So.NOTE })); const c = m && others.length ? beats(m, others[0]) : 0; return { id: d.id, seed: d.seed, ids: d.ids, at: d.at, me: m && { name: m.name, score: m.score, sec: m.sec, at: m.at }, others, result: !m ? 'todo' : !others.length ? 'wait' : c > 0 ? 'win' : c < 0 ? 'lose' : 'tie' }; }).filter(d => d.me || d.others.length); };
So.played = (seed, ids) => So.history().some(d => d.me && d.id === So.duelId(String(seed), (ids || []).map(String)));
/* Classement par XP : profils de cet appareil + amis dont un lien contenait l'XP (valeur du jour où il a été envoyé). Pas de classement mondial. */
So.ranking = () => {
  const o = db(), cur = pid(), mine = new Set(Object.values(o.me)), fr = new Map();
  o.duels.forEach(d => d.scores.forEach(s => { if (mine.has(s.k)) return; const x = fr.get(s.k); if (!x) fr.set(s.k, { name: s.name, xp: s.xp, at: s.at, duels: 1 }); else { x.duels++; if (s.at > x.at) { x.at = s.at; x.name = s.name; if (s.xp != null) x.xp = s.xp; } else if (x.xp == null) x.xp = s.xp; } }));
  const l = (window.Store ? window.Store.profiles() : []).map(p => ({ kind: 'profil', name: p.name, avatar: p.avatar, xp: p.xp, at: p.at, me: p.id === cur, declared: false, note: '' })).concat([...fr.values()].map(f => ({ kind: 'ami', name: f.name, avatar: null, xp: f.xp, at: f.at, duels: f.duels, me: false, declared: true, note: So.NOTE })));
  l.sort((a, b) => (b.xp == null ? -1 : b.xp) - (a.xp == null ? -1 : a.xp) || (a.name < b.name ? -1 : 1)); let r = 0; l.forEach((x, i) => { if (x.xp == null) { x.rank = null; return; } if (!i || l[i - 1].xp !== x.xp) r = i + 1; x.rank = r; }); return l;
};
So.forget = id => { const o = db(); o.duels = id ? o.duels.filter(d => d.id !== id) : []; save(o); };
})();
