/* Level Up English — sauvegarde sur l'appareil : profils, copies de secours, import/export, fusion.
   La clé d'origine `levelup-v1` est seulement LUE, jamais modifiée ni effacée.
   Clés utilisées : levelup-profiles (liste), levelup-p-<id> (progression), levelup-b-<id>-0|1|x (secours), -s|t (bouton Sauvegarder), levelup-x-<id> (texte abîmé gardé). */
(function () {
'use strict';
const OLD = 'levelup-v1', IDX = 'levelup-profiles', P = 'levelup-p-', B = 'levelup-b-', X = 'levelup-x-';
const TRASH_DAYS = 30, WAIT = 120, MAX_IMPORT = 12e6;
const St = window.Store = {};
St.now = () => Date.now();
const pad = n => String(n).padStart(2, '0');
const dayOf = ms => { const d = new Date(ms); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const isO = o => !!o && typeof o === 'object' && !Array.isArray(o);
const num = x => typeof x === 'number' && isFinite(x) ? x : 0;
const parse = t => { try { return t == null ? null : JSON.parse(t); } catch (e) { return null; } };
const rid = n => { let s = ''; while (s.length < n) s += Math.floor(Math.random() * 36).toString(36); return s; };
const hash = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + t.length.toString(36); };

/* ---------- Événements : change, saved, switch, profiles, problem ---------- */
const subs = {};
St.on = (ev, fn) => { (subs[ev] = subs[ev] || []).push(fn); return () => { subs[ev] = subs[ev].filter(f => f !== fn); }; };
const emit = (ev, data) => (subs[ev] || []).slice().forEach(f => { try { f(data); } catch (e) { setTimeout(() => { throw e; }); } });

/* ---------- Accès au stockage (jamais d'exception vers l'extérieur) ---------- */
const MSG = {
  blocked: 'Ton navigateur bloque la sauvegarde (navigation privée ?). Ta progression sera perdue à la fermeture : fais une copie.',
  full: 'La mémoire de ton navigateur est pleine. Fais une copie de ta progression, puis libère de la place.',
  broken: 'La sauvegarde de ce profil est abîmée et aucune copie de secours n’est lisible. Le fichier abîmé est gardé.',
  recovered: 'La sauvegarde était abîmée : ta dernière copie de secours a été remise.',
  legacy: 'Ton ancienne sauvegarde est illisible. Elle est gardée telle quelle, sans être effacée.',
};
St.problem = null;
const trouble = (code, more) => { const p = code ? Object.assign({ code, msg: MSG[code] }, more) : null; const chg = (St.problem && St.problem.code) !== code; St.problem = p; if (chg) emit('problem', p); };
const mem = {}; let blocked = false;
const get = k => { if (k in mem) return mem[k]; try { return localStorage.getItem(k); } catch (e) { return null; } };
const raw = (k, v) => { if (blocked) { mem[k] = v; return true; } try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };
const del = k => { if (k === OLD) return; delete mem[k]; try { localStorage.removeItem(k); } catch (e) { /* bloqué */ } };
const keys = () => { const out = Object.keys(mem); try { for (let i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch (e) { /* bloqué */ } return out; };
/* Plus de place : on sacrifie d'abord les textes abîmés, puis les copies de secours, jamais une progression. */
const put = (k, v) => {
  if (raw(k, v)) return true;
  for (const p of [X, B]) { const l = keys().filter(x => x.startsWith(p) && x !== k).sort(); for (const x of l) { del(x); if (raw(k, v)) return true; } }
  return false;
};
const probe = () => { try { localStorage.setItem('levelup-test', '1'); localStorage.removeItem('levelup-test'); blocked = false; } catch (e) { let any = false; try { any = localStorage.length > 0; } catch (x) { /* inaccessible */ } blocked = !any; } };

/* ---------- Liste des profils ---------- */
const readIdx = () => {
  const t = get(IDX), o = parse(t);
  if (isO(o) && Array.isArray(o.list)) { o.list = o.list.filter(p => isO(p) && p.id); o.trash = Array.isArray(o.trash) ? o.trash : []; return o; }
  const r = { v: 1, cur: '', list: [], trash: [] };
  // liste perdue ou abîmée : on la reconstruit à partir des progressions présentes
  keys().filter(k => k.startsWith(P)).sort().forEach(k => { const e = parse(get(k)), s = e && e.s; r.list.push(card(k.slice(P.length), isO(s) ? s : {}, { at: e ? num(e.at) : 0 })); });
  if (r.list.length) { r.list.sort((a, b) => b.at - a.at); r.cur = r.list[0].id; raw(IDX, JSON.stringify(r)); }
  return r;
};
const editIdx = f => { const o = readIdx(), r = f(o); if (!put(IDX, JSON.stringify(o))) trouble('full'); emit('profiles', St.profiles()); return r; };
const card = (id, s, p) => ({ ...p, id, name: String(s.name || (p && p.name) || '').slice(0, 40), avatar: s.avatar !== undefined ? s.avatar : (p && p.avatar) || null, xp: num(s.xp), at: (p && p.at) || St.now() });
St.profiles = () => readIdx().list.map(({ id, name, avatar, at, xp }) => ({ id, name, avatar, at, xp }));
St.trash = () => readIdx().trash.map(({ id, name, avatar, xp, removedAt }) => ({ id, name, avatar, xp, removedAt, until: removedAt + TRASH_DAYS * 864e5 }));
St.current = null;
St.profile = () => St.profiles().find(p => p.id === St.current) || null;

/* ---------- Une progression = enveloppe {r: numéro de version, at, s: état} ---------- */
let live = null, base = 0, timer = null, dirty = false, wrote = false, moved = false;
const revOf = t => { const m = /^\{"r":(\d+)/.exec(t || ''); return m ? +m[1] : 0; };
const env = (r, s) => JSON.stringify({ r, at: St.now(), s });
const good = e => isO(e) && (e.s === null || isO(e.s));
const newRev = old => Math.max(old + 1, St.now()) ;
const lastDay = s => isO(s) && isO(s.days) ? Object.keys(s.days).sort().pop() || '' : '';

/* Lecture avec réparation automatique depuis la copie de secours la plus récente. */
const read = id => {
  const t = get(P + id); if (t == null) return fromBackup(id);
  const e = parse(t); if (good(e)) return { s: e.s, r: num(e.r) };
  raw(X + id, t); return fromBackup(id);
};
const fromBackup = id => {
  const b = slots(id)[0]; if (!b) { trouble('broken', { id }); return { s: null, r: 0 }; }
  const s = parse(get(b.key)).s, r = newRev(0); put(P + id, env(r, s)); trouble('recovered', { id, at: b.at }); return { s, r };
};
const slots = id => ['0', '1', 'x', 's', 't'].map(n => { const key = `${B}${id}-${n}`, e = parse(get(key)); return e && isO(e.s) ? { key, at: num(e.at), day: e.d, xp: num(e.s.xp), manual: n === 'x', quick: n === 's' || n === 't' } : null; }).filter(Boolean).sort((a, b) => b.at - a.at);
/* Copies tournantes : au premier enregistrement de chaque jour, la dernière version saine est mise de côté ; on garde les 2 plus récentes. */
const backup = (id, slot) => {
  const t = get(P + id), e = parse(t); if (!good(e) || !e.s) return; const d = dayOf(St.now());
  if (slot == null) { const old = [0, 1].map(n => parse(get(`${B}${id}-${n}`))); if (old.some(o => o && o.d === d)) return; slot = !old[0] ? 0 : !old[1] ? 1 : num(old[0].at) <= num(old[1].at) ? 0 : 1; }
  raw(`${B}${id}-${slot}`, JSON.stringify({ d, at: num(e.at), s: e.s }));
};
St.backups = (id = St.current) => slots(id).map(({ key, at, day, xp, manual, quick }) => ({ key, at, day, xp, manual, quick }));
/* Bouton « Sauvegarder » : écrit la progression, en garde un point de retour, puis relit les deux. Vrai seulement si tout est bien là.
   Un point plus avancé que la progression actuelle (profil recommencé) est mis de côté au lieu d'être remplacé. */
St.keep = () => {
  if (!live || blocked) return false; dirty = true; if (!St.flush()) return false; const id = St.current, S1 = `${B}${id}-s`, S2 = `${B}${id}-t`;
  const old = parse(get(S1)), far = parse(get(S2)); if (old && isO(old.s) && num(old.s.xp) > num(live.xp) && (!far || !isO(far.s) || num(old.s.xp) >= num(far.s.xp)) && !raw(S2, get(S1))) return false;
  backup(id, 's'); const p = parse(get(P + id)), q = parse(get(S1)); return !!(p && q && q.at === num(p.at) && isO(q.s) && num(q.s.xp) === num(live.xp));
};
St.restoreBackup = key => { const e = parse(get(key)); if (!e || !isO(e.s) || !key.startsWith(`${B}${St.current}-`)) return null; return St.replace(e.s); };

/* ---------- Démarrage ---------- */
let hooked = false;
St.boot = () => {
  trouble(null); probe(); if (blocked) trouble('blocked');
  live = null; dirty = false; clearTimeout(timer); timer = null; hook();
  let ix = readIdx();
  const oldT = get(OLD), oldS = parse(oldT);
  if (oldT && !isO(oldS)) { if (!ix.list.length && !ix.trash.length) trouble('legacy'); }
  else if (oldT) {
    const h = hash(oldT);
    if (!ix.list.length && !ix.trash.length) {
      const id = rid(8); if (!put(P + id, env(newRev(0), oldS))) trouble('full');
      else { ix.list.push(card(id, oldS, { at: Date.parse(lastDay(oldS)) || St.now() })); ix.cur = id; ix.legacy = { id, h }; put(IDX, JSON.stringify(ix)); }
      if (!ix.legacy) return oldS;
    } else if (ix.legacy && ix.legacy.h !== h && ix.list.some(p => p.id === ix.legacy.id)) {
      // une ancienne version de l'appli a encore écrit dans l'ancienne clé : on récupère ce qu'elle a ajouté
      const c = read(ix.legacy.id); if (put(P + ix.legacy.id, env(newRev(c.r), c.s ? St.merge(c.s, oldS) : oldS))) { ix.legacy.h = h; put(IDX, JSON.stringify(ix)); }
    }
  }
  const lim = St.now() - TRASH_DAYS * 864e5, gone = ix.trash.filter(t => num(t.removedAt) < lim);
  if (gone.length) { gone.forEach(t => wipe(t.id)); editIdx(o => { o.trash = o.trash.filter(t => num(t.removedAt) >= lim); }); ix = readIdx(); }
  const id = ix.list.some(p => p.id === ix.cur) ? ix.cur : ix.list.length ? ix.list[0].id : null;
  return open(id);
};
const open = id => { live = null; dirty = false; wrote = moved = false; St.current = id; if (!id) { base = 0; return null; } const c = read(id); base = c.r; return c.s; };
const wipe = id => { del(P + id); ['0', '1', 'x', 's', 't'].forEach(n => del(`${B}${id}-${n}`)); del(X + id); del('levelup-sync-' + id); };

St.create = ({ name = '', avatar = null, state = null } = {}) => { const id = rid(8), s = isO(state) ? tidy(state) : null; if (!put(P + id, env(newRev(0), s))) { trouble('full'); return null; } editIdx(o => { o.list = o.list.filter(p => p.id !== id); o.list.push(Object.assign(card(id, s || {}, { name, avatar }), name ? { name: String(name).slice(0, 40) } : {})); }); return id; };
St.switchTo = id => { if (!readIdx().list.some(p => p.id === id)) return null; St.flush(); editIdx(o => { o.cur = id; }); const s = open(id); emit('switch', { id, state: s }); return s; };
St.rename = (id, name) => {
  name = String(name || '').trim().slice(0, 40); if (!name) return false; if (id === St.current && live) { live.name = name; St.save(live); St.flush(); }
  else { const e = parse(get(P + id)); if (e && e.s) { e.s.name = name; e.s.savedAt = St.now(); const r = newRev(num(e.r)); if (!put(P + id, env(r, e.s))) return false; if (id === St.current) base = r; } }
  return editIdx(o => { const p = o.list.find(x => x.id === id); if (p) p.name = name; return !!p; });
};
/* Corbeille : rien n'est effacé pendant 30 jours. Renvoie {current, state} : le profil ouvert ensuite. */
St.remove = id => {
  if (id === St.current) St.flush();
  editIdx(o => { const i = o.list.findIndex(p => p.id === id); if (i < 0) return; const [p] = o.list.splice(i, 1); p.removedAt = St.now(); o.trash = o.trash.filter(t => t.id !== id); o.trash.unshift(p); if (o.cur === id) o.cur = o.list[0] ? o.list[0].id : ''; });
  if (id === St.current) { const s = open(readIdx().cur || null); emit('switch', { id: St.current, state: s }); return { current: St.current, state: s }; }
  return { current: St.current, state: St.state() };
};
St.restore = id => editIdx(o => { const i = o.trash.findIndex(p => p.id === id); if (i < 0) return false; const [p] = o.trash.splice(i, 1); delete p.removedAt; o.list.push(p); return true; });
St.purge = id => { const t = readIdx().trash.some(p => p.id === id); if (!t) return false; wipe(id); return editIdx(o => { o.trash = o.trash.filter(p => p.id !== id); return true; }); };

/* ---------- Enregistrer ---------- */
St.state = () => live || (St.current ? read(St.current).s : null);
/* `state` est l'objet vivant du moteur : il est relu au moment d'écrire, et complété sur place si un autre onglet ou appareil a avancé. */
/* Numéro au hasard de l'appareil : `vv` note jusqu'où chaque appareil a été vu, pour distinguer « jamais vu » de « terminé puis retiré ». */
let devId = ''; const dev = () => { if (!devId) { devId = get('levelup-dev') || ''; if (!/^[a-z0-9]{6}$/.test(devId)) { devId = rid(6); raw('levelup-dev', devId); } } return devId; };
St.save = state => { if (!isO(state)) return false;
  // le moteur a changé d'objet alors qu'une fusion venait d'arriver dans l'ancien : on relira la version enregistrée
  if (state !== live && moved) base = -1; live = state; moved = false; live.savedAt = St.now(); live.vv = Object.assign({}, live.vv, { [dev()]: live.savedAt }); dirty = true; if (!timer) timer = setTimeout(St.flush, Math.max(0, Math.min(WAIT, lastW + WAIT - Date.now()))); return true; };
/* Désigne l'objet vivant du moteur sans rien écrire : à appeler juste après chaque chargement (boot, switchTo, import…). */
St.attach = state => { if (isO(state) && state !== live) { St.flush(); live = state; moved = false; } return state; };
St.flush = () => {
  clearTimeout(timer); timer = null; if (!dirty || !live) return true;
  if (!St.current) { const id = rid(8); St.current = id; base = 0; editIdx(o => { o.list.push(card(id, live, {})); o.cur = id; }); }
  const r = write('app'); if (r && !wrote) { wrote = true; if (num(live.xp) > 0) St.persist(); } return r;
};
const absorb = () => { const t = get(P + St.current), r = revOf(t); if (!r || r === base) return false; const e = parse(t); base = r; if (!good(e) || !e.s) return false; const m = St.merge(live, e.s), chg = !St.same(m, live); if (chg) { graft(live, m); moved = true; } return { chg, ahead: !St.same(m, e.s) }; };
/* Écrit dès la fin de l'action en cours ; seules des actions très rapprochées sont groupées. Fermer juste après un geste ne perd donc rien. */
let lastW = 0;
const write = from => {
  lastW = Date.now();
  const id = St.current, a = absorb(); backup(id);
  const r = newRev(base); if (!put(P + id, env(r, live))) { dirty = true; trouble(blocked ? 'blocked' : 'full'); return false; }
  base = r; dirty = false; if (St.problem && St.problem.code === 'full') trouble(null);
  editIdx(o => { let p = o.list.find(x => x.id === id); if (!p) { const i = o.trash.findIndex(x => x.id === id); p = i >= 0 ? o.trash.splice(i, 1)[0] : { id }; delete p.removedAt; o.list.push(p); } Object.assign(p, card(id, live, { ...p, at: St.now() })); });
  if (a && a.chg) emit('change', { state: live, from: 'tab' });
  emit('saved', { id, from }); return true;
};
/* Reçoit un état venu d'ailleurs (autre appareil) : fusion avec l'actuel, écriture immédiate. Renvoie l'état fusionné. */
St.receive = (other, from = 'sync') => {
  if (!St.current || !isO(other)) return null; clearTimeout(timer); timer = null;
  const held = !!live; if (!held) live = read(St.current).s || {};
  const m = Object.keys(live).length ? St.merge(live, tidy(other)) : tidy(other), chg = !St.same(m, live);
  if (chg) { graft(live, m); moved = true; } const out = live;
  if (chg || dirty) write(from); if (!held) live = null;
  if (chg) emit('change', { state: out, from }); return out;
};
/* Remplace volontairement la progression du profil ouvert (tout effacer, copie remise). L'état d'avant reste dans backups(). */
St.replace = state => {
  if (!isO(state)) return null; if (live && dirty) St.flush(); if (St.current) backup(St.current, 'x');
  const s = tidy(state); s.resetAt = s.savedAt = St.now(); if (live) graft(live, s); else live = s; moved = false; dirty = true; St.flush(); return live;
};
St.reset = St.replace;
St.persist = async () => { try { const s = navigator.storage; if (!s || !s.persist) return false; return (await s.persisted()) || (await s.persist()); } catch (e) { return false; } };
const hook = () => {
  if (hooked || !window.addEventListener) return; hooked = true;
  window.addEventListener('pagehide', () => St.flush());
  if (window.document) document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') St.flush(); });
  window.addEventListener('storage', e => {
    if (e.key === IDX) return emit('profiles', St.profiles());
    if (!St.current || e.key !== P + St.current || !e.newValue || !live) return;
    const a = absorb(); if (!a) return; if (a.ahead) { dirty = true; if (!timer) timer = setTimeout(St.flush, WAIT); } if (a.chg) emit('change', { state: live, from: 'tab' });
  });
};

/* ---------- Comparer, copier sur place ---------- */
const canon = o => Array.isArray(o) ? '[' + o.map(canon).join() + ']' : isO(o) ? '{' + Object.keys(o).filter(k => o[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + canon(o[k])).join() + '}' : JSON.stringify(o === undefined ? null : o);
St.same = (a, b) => canon(a) === canon(b);
const graft = (to, from) => {
  if (Array.isArray(to)) { if (!St.same(to, from)) to.splice(0, to.length, ...from); return; }
  Object.keys(to).forEach(k => { if (!(k in from)) delete to[k]; });
  Object.keys(from).forEach(k => { const a = to[k], b = from[k]; if (a === b) return; if ((isO(a) && isO(b)) || (Array.isArray(a) && Array.isArray(b))) graft(a, b); else to[k] = b; });
};

/* ---------- Fusion sans perte ---------- */
const BADK = /^(__proto__|constructor|prototype)$/;
const uni = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => !BADK.test(k));
const clone = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
const ts = v => typeof v === 'number' ? v : typeof v === 'string' ? Date.parse(v) || 0 : 0;
const when = r => { if (Array.isArray(r)) return typeof r[0] === 'string' && /^\d{4}-\d\d/.test(r[0]) ? ts(r[0]) : typeof r[0] === 'number' && r[0] > 1e12 ? r[0] : 0; if (!isO(r)) return 0; for (const k of ['last', 'at', 'date', 'd', 't']) { const x = ts(r[k]); if (x && (typeof r[k] === 'string' || r[k] > 1e11)) return x + (typeof r[k] === 'string' && /^\d\d:\d\d$/.test(r.h) ? (+r.h.slice(0, 2) * 60 + +r.h.slice(3)) * 6e4 : 0); } return 0; };
const blank = v => v == null || v === '' || (Array.isArray(v) && !v.length) || (isO(v) && !Object.keys(v).length);
const active = s => num(s.xp) > 0 || ['lessons', 'items', 'tests', 'days'].some(k => isO(s[k]) && Object.keys(s[k]).length) || (Array.isArray(s.errs) && s.errs.length > 0);
St.empty = s => !isO(s) || !active(s);
const stamp = s => num(s.savedAt) || Date.parse(lastDay(s)) || 0;
const map = (n, o, f) => { const a = isO(n) ? n : {}, b = isO(o) ? o : {}, r = {}; uni(a, b).forEach(k => { r[k] = a[k] === undefined ? clone(b[k]) : b[k] === undefined ? clone(a[k]) : f(a[k], b[k], k); }); return r; };
const maxv = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.max(a, b) : isO(a) && isO(b) ? map(a, b, maxv) : blank(a) ? clone(b) : clone(a);
const any = (n, o) => isO(n) && isO(o) ? (when(n) && when(o) ? clone(when(o) > when(n) ? o : n) : map(n, o, any)) : Array.isArray(n) && Array.isArray(o) && [...n, ...o].some(x => x && typeof x === 'object') ? union(n, o) : clone(n);
/* Deux fiches du même élément : la plus récente, sinon la plus avancée ; les compteurs ne reculent jamais. */
const RANK = ['step', 'b', 'n', 'ok', 'm', 'ko'];
const card2 = (counters) => (n, o) => {
  if (!isO(n) || !isO(o)) return maxv(n, o); const a = when(n), b = when(o); let w = n, l = o;
  if (b > a) { w = o; l = n; } else if (a === b) for (const k of RANK) if (num(n[k]) !== num(o[k])) { if (num(o[k]) > num(n[k])) { w = o; l = n; } break; }
  const r = Object.assign(clone(l), clone(w)); counters.forEach(k => { if (typeof n[k] === 'number' || typeof o[k] === 'number') r[k] = Math.max(num(n[k]), num(o[k])); }); return r;
};
const lesson = (n, o) => { if (!isO(n) || !isO(o)) return maxv(n, o); const [w, l] = num(o.step) > num(n.step) ? [o, n] : [n, o], r = Object.assign(clone(l), clone(w)); Object.keys(r).forEach(k => { if (typeof n[k] === 'number' && typeof o[k] === 'number') r[k] = Math.max(n[k], o[k]); }); const at = [n.at, o.at].filter(Boolean).sort((x, y) => ts(x) - ts(y)).pop(); if (at) r.at = at; return r; };
/* Réunion de deux historiques : un même passage n'est compté qu'une fois, même si une version est plus complète. */
const inside = (x, y) => isO(x) && isO(y) ? when(x) === when(y) && !!when(x) && Object.keys(x).every(k => k in y && canon(x[k]) === canon(y[k])) : canon(x) === canon(y);
function union(n, o, desc) {
  n = Array.isArray(n) ? n : []; o = Array.isArray(o) ? o : []; const r = n.map(clone), free = r.map(() => true);
  const sig = new Map(); r.forEach((x, i) => { const k = canon(x); (sig.get(k) || sig.set(k, []).get(k)).push(i); });
  const rest = []; o.forEach(x => { const q = sig.get(canon(x)); if (q && q.length) free[q.shift()] = false; else rest.push(x); });
  rest.forEach(x => { const i = isO(x) ? r.findIndex((y, j) => j < n.length && free[j] && (inside(x, y) || inside(y, x))) : -1; if (i >= 0) { free[i] = false; if (inside(r[i], x)) r[i] = clone(x); } else r.push(clone(x)); });
  if (!r.some(when)) return r;
  if (desc === undefined) { const s = [n, o].find(a => a.length > 1 && when(a[0]) !== when(a[a.length - 1])); desc = s ? when(s[0]) > when(s[s.length - 1]) : false; }
  return r.sort((x, y) => desc ? when(y) - when(x) : when(x) - when(y)); // tri stable : même date = ordre d'origine
}
const errs = (n, o) => { const m = new Map(); const add = e => { if (!isO(e) || e.id == null) return; const x = m.get(e.id); if (!x) return void m.set(e.id, clone(e)); const a = when(x), b = when(e); let w = a > b ? x : b > a ? e : (num(e.done) || e.done === true) && !x.done ? e : x.done && !e.done ? x : num(e.ok) > num(x.ok) ? e : x; w = Object.assign(clone(w === x ? e : x), clone(w)); w.n = Math.max(num(x.n), num(e.n)); m.set(e.id, w); }; (n || []).forEach(add); (o || []).forEach(add); return [...m.values()].sort((a, b) => when(b) - when(a) || (String(a.id) < String(b.id) ? -1 : 1)).slice(0, 400); };
const early = (n, o) => typeof n === 'string' && typeof o === 'string' ? (n < o ? n : o) : maxv(n, o);
const sumXp = d => isO(d) ? Object.values(d).reduce((a, x) => a + num(x && x.xp), 0) : 0;
/* Liste d'identifiants ou objet {id: …} : les deux formes sont acceptées. */
const owned = (n, o) => Array.isArray(n) || Array.isArray(o) ? [...new Set([...(Array.isArray(n) ? n : Object.keys(n || {})), ...(Array.isArray(o) ? o : Object.keys(o || {}))])] : map(n, o, early);

St.merge = (a, b) => {
  if (!isO(a)) return clone(b) || null; if (!isO(b)) return clone(a);
  // « Tout effacer » ou « remplacer » est un choix explicite : le plus récent gagne en entier.
  if (num(a.resetAt) !== num(b.resetAt)) return clone(num(a.resetAt) > num(b.resetAt) ? a : b);
  const ea = active(a), eb = active(b), sa = stamp(a), sb = stamp(b);
  const bNew = ea !== eb ? eb : sa !== sb ? sb > sa : canon(b) > canon(a), n = bNew ? b : a, o = bNew ? a : b;
  const r = map(n, o, any), has = k => a[k] !== undefined || b[k] !== undefined, set = (k, f) => { if (has(k)) r[k] = f(n[k], o[k]); };
  ['name', 'avatar', 'who', 'job', 'goals', 'interests', 'dailyGoal'].forEach(k => set(k, (x, y) => clone(blank(x) ? y : x)));
  r.v = Math.max(num(a.v), num(b.v)) || r.v; if (a.savedAt || b.savedAt) r.savedAt = Math.max(num(a.savedAt), num(b.savedAt));
  set('lessons', (x, y) => map(x, y, lesson)); set('tests', (x, y) => map(x, y, maxv));
  set('items', (x, y) => map(x, y, card2(['ok', 'ko']))); set('notions', (x, y) => map(x, y, card2(['n'])));
  ['phr', 'talks'].forEach(k => set(k, (x, y) => Array.isArray(x) || Array.isArray(y) ? union(x, y) : map(x, y, (p, q) => isO(p) && isO(q) ? card2(['n', 'ok', 'ko'])(p, q) : typeof p === 'string' && typeof q === 'string' ? (p > q ? p : q) : maxv(p, q))));
  set('days', (x, y) => map(x, y, maxv)); ['cnt', 'seen'].forEach(k => set(k, (x, y) => map(x, y, maxv)));
  set('skills', (x, y) => map(x, y, (p, q) => num(p) ? p : q)); set('badges', (x, y) => Array.isArray(x) || Array.isArray(y) ? owned(x, y) : map(x, y, early));
  set('errs', errs); ['mocks', 'hist', 'duels'].forEach(k => set(k, (x, y) => union(x, y, true))); ['nodes', 'stories', 'docs', 'pron'].forEach(k => set(k, (x, y) => map(x, y, early))); set('rankSeen', maxv); set('vv', (x, y) => map(x, y, maxv)); set('worn', (x, y) => clone(isO(x) ? x : y) || {});
  set('claimed', (x, y) => owned(x, y).sort().slice(-120)); set('dossier', (x, y) => map(x, y, (p, q) => clone(blank(p) ? q : p)));
  set('placed', (x, y) => { if (!isO(x) || !isO(y)) return clone(isO(x) ? x : y) || null; if (!!x.zero !== !!y.zero) return clone(x.zero ? y : x); const d = when(x) - when(y); return clone(d > 0 ? x : d < 0 ? y : num(y.start) > num(x.start) ? y : x); });
  set('daily', (x, y) => { if (!isO(x) || !isO(y)) return clone(isO(x) ? x : y) || null; if (x.d !== y.d) return clone(x.d > y.d ? x : y); const m = Object.assign(clone(y), clone(x)); m.done = map(x.done, y.done, maxv); if (has('daily') && (x.used || y.used)) m.used = Math.max(num(x.used), num(y.used)); return m; });
  // séance en cours : si le moteur note `runAt` (ms) à chaque changement de `run`, y compris quand il la vide, le plus récent gagne ; sinon l'état le plus récent.
  if (has('run')) { const w = num(o.runAt) > num(n.runAt) ? o : n; r.run = w.run === undefined ? null : clone(w.run); if (has('runAt')) r.runAt = Math.max(num(a.runAt), num(b.runAt)); }
  // séances en cours : ce que l'état récent avait déjà vu puis retiré (séance finie) ne revient pas ; ce qu'il n'a jamais vu est gardé.
  const nv = isO(n.vv) ? n.vv : {}, ov = isO(o.vv) ? o.vv : {}, ahead = Object.keys(ov).filter(d => num(ov[d]) > num(nv[d])), seen = x => Object.keys(ov).length > 0 && (when(x) && typeof x.at === 'number' ? !ahead.some(d => x.at > num(nv[d])) : !ahead.length);
  // l'inverse : l'état ancien a pu finir une séance que l'état récent n'a pas touchée depuis
  const back = Object.keys(nv).filter(d => num(nv[d]) > num(ov[d])), gone = x => Object.keys(nv).length > 0 && typeof (x && x.at) === 'number' && !back.some(d => x.at > num(ov[d]));
  ['runs', 'talkRuns'].forEach(k => { if (!has(k)) return; const x = isO(n[k]) ? n[k] : {}, y = isO(o[k]) ? o[k] : {}; r[k] = {}; uni(x, y).forEach(i => { if (x[i] === undefined ? !seen(y[i]) : y[i] !== undefined || !gone(x[i])) r[k][i] = clone(x[i] === undefined ? y[i] : y[i] === undefined ? x[i] : num(y[i] && y[i].at) > num(x[i] && x[i].at) ? y[i] : x[i]); }); });
  if (has('xrun')) { if (n.xrun) r.xrun = clone(n.xrun); else if (o.xrun && !seen(o.xrun)) r.xrun = clone(o.xrun); else delete r.xrun; }
  // points : total des jours réunis + ce qui n'est rattaché à aucun jour
  if (has('xp')) r.xp = Math.max(num(a.xp), num(b.xp), sumXp(r.days) + Math.max(num(a.xp) - sumXp(a.days), num(b.xp) - sumXp(b.days)));
  // pièces : `coins` = solde, `coinsSpent` = total dépensé. Gagné = solde + dépensé.
  set('owned', owned);
  if (has('coins')) { const won = s => num(s.coins) + num(s.coinsSpent); r.coinsSpent = Math.max(num(a.coinsSpent), num(b.coinsSpent)); r.coins = Math.max(0, Math.max(won(a), won(b)) - r.coinsSpent); }
  return r;
};

/* ---------- Copie / retour ---------- */
/* Fichier reçu : on retire les clés dangereuses et on ignore les champs du mauvais type. */
const TYPE = { lessons: 'o', runs: 'o', talkRuns: 'o', xrun: 'o', nodes: 'o', stories: 'o', docs: 'o', pron: 'o', worn: 'o', vv: 'o', hist: 'a', duels: 'a', rankSeen: 'number', ob: 'number', gd: 'number', tests: 'o', items: 'o', notions: 'o', skills: 'o', days: 'o', badges: 'o', talks: 'o', dossier: 'o', seen: 'o', cnt: 'o', errs: 'a', mocks: 'a', claimed: 'a', goals: 'a', interests: 'a', name: 'string', who: 'string', job: 'string', xp: 'number', mins: 'number', coins: 'number', coinsSpent: 'number', savedAt: 'number', resetAt: 'number', runAt: 'number' };
const strip = (o, d = 0) => { if (d > 14) return null; if (Array.isArray(o)) return o.map(x => strip(x, d + 1)); if (!isO(o)) return o; const r = {}; Object.keys(o).forEach(k => { if (!BADK.test(k)) r[k] = strip(o[k], d + 1); }); return r; };
const tidy = s => { const r = strip(clone(s)); Object.keys(TYPE).forEach(k => { if (r[k] == null) return; const t = TYPE[k], v = r[k]; if (!(t === 'o' ? isO(v) : t === 'a' ? Array.isArray(v) : typeof v === t)) delete r[k]; }); if (r.name) r.name = r.name.slice(0, 40); return r; };
const sum = s => ({ name: String(s.name || ''), xp: num(s.xp), lessons: isO(s.lessons) ? Object.values(s.lessons).filter(l => l && num(l.step) >= 3).length : 0, words: isO(s.items) ? Object.keys(s.items).length : 0, days: isO(s.days) ? Object.keys(s.days).length : 0, errs: Array.isArray(s.errs) ? s.errs.length : 0, last: lastDay(s) });
St.summary = s => isO(s) ? sum(s) : null;
St.export = (what = 'current') => {
  St.flush(); const ix = readIdx(), l = what === 'all' ? ix.list : ix.list.filter(p => p.id === (what === 'current' ? St.current : what));
  const profiles = l.map(p => ({ id: p.id, name: p.name, avatar: p.avatar, state: p.id === St.current ? St.state() : read(p.id).s })).filter(p => p.state);
  if (!profiles.length && live) profiles.push({ id: '', name: live.name || '', avatar: live.avatar || null, state: live });
  return JSON.stringify({ app: 'levelup-english', format: 1, at: new Date(St.now()).toISOString(), profiles });
};
const bad = (code, msg) => Object.assign(new Error(msg), { code });
/* Ne modifie rien : renvoie un aperçu, puis apply() fait le choix de la personne. */
const even = (s, cur) => { const r = { ...s }; if (cur && cur.resetAt) r.resetAt = cur.resetAt; else delete r.resetAt; return r; };
St.import = text => {
  if (typeof text !== 'string' || text.length > MAX_IMPORT) throw bad('size', 'Ce fichier est trop gros pour être une copie de Level Up.');
  const o = parse(text.replace(/^\uFEFF/, '')), NO = () => bad('format', 'Ce fichier n’est pas une copie de Level Up.'); if (!isO(o)) throw NO();
  const okS = s => isO(s) && isO(s.lessons) && isO(s.items); let src, format;
  if (Array.isArray(o.profiles)) { format = 'multi'; src = o.profiles.filter(p => isO(p) && okS(p.state)); } else if (okS(o)) { format = 'v' + (o.v || 1); src = [{ name: o.name, avatar: o.avatar, state: o }]; } else throw NO();
  if (!src.length) throw bad('empty', 'Cette copie ne contient aucune progression.');
  const list = readIdx().list;
  const items = src.map(p => { const state = tidy(p.state), name = String(p.name || state.name || '').slice(0, 40); const m = list.find(x => x.id === p.id) || (name && list.find(x => x.name.toLowerCase() === name.toLowerCase())); return { name, avatar: p.avatar || null, state, same: m ? m.id : null }; });
  return {
    format, at: typeof o.at === 'string' ? o.at : null, profiles: items.map(p => ({ ...sum(p.state), name: p.name, avatar: p.avatar, same: p.same })), current: St.summary(St.state()),
    /* Réunion demandée à la main : une ancienne remise à zéro ne doit faire ignorer aucun des deux côtés. */
    /* mode : 'merge' (réunir) | 'replace' (remplacer) dans le profil ouvert, 'new' (nouveau profil). i = numéro, ou 'all' pour tout remettre (réunit avec le profil du même nom, sinon en crée un). */
    apply(mode = 'merge', i = 0) {
      if (i === 'all') { const done = items.map(p => { if (p.same && p.same === St.current) { St.receive(even(p.state, St.state()), 'import'); return p.same; } if (p.same) { const c = read(p.same), m = St.merge(c.s, even(p.state, c.s)); backup(p.same, 'x'); if (!put(P + p.same, env(newRev(c.r), m))) { trouble('full'); return null; } editIdx(x => { const q = x.list.find(z => z.id === p.same); if (q) Object.assign(q, card(q.id, m, q)); }); return p.same; } return St.create(p); }); if (!St.current && done[0]) St.switchTo(done[0]); return { ids: done, state: St.state() }; }
      const p = items[i]; if (!p) throw bad('index', 'Profil introuvable dans cette copie.');
      if (mode === 'new' || !St.current) { const id = St.create(p); return { id, state: id ? St.switchTo(id) : null }; }
      if (mode === 'replace') return { id: St.current, state: St.replace(p.state) };
      if (live && dirty) St.flush(); backup(St.current, 'x'); return { id: St.current, state: St.receive(even(p.state, St.state()), 'import') };
    },
  };
};
})();
