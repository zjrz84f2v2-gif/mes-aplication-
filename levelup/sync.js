/* Level Up English — compte facultatif et synchronisation entre appareils (API REST de Firebase, sans bibliothèque).
   Actif seulement si LEVELUP_CONFIG.firebase est rempli. Un compte est relié à UN profil de l'appareil.
   Le mot de passe n'est jamais gardé : seul un jeton de session (révocable) est enregistré dans levelup-sync-<profil>.
   Nuage : users/{uid} (fiche + premier morceau) et users/{uid}/parts/{1..n} si la progression dépasse un document. */
(function () {
'use strict';
const Sy = window.Sync = {}, St = () => window.Store;
const cfg = () => (window.LEVELUP_CONFIG && window.LEVELUP_CONFIG.firebase) || {};
const KEY = 'levelup-sync-', CHUNK = 250000, MAXPARTS = 12, EVERY = 20000, TIMEOUT = 15000;
Object.defineProperty(Sy, 'ready', { get: () => !!(cfg().apiKey && cfg().projectId) });

/* ---------- États lisibles ---------- */
const TXT = { off: 'Synchronisation non disponible sur cette version.', out: 'Pas de compte relié : ta progression est gardée sur cet appareil.', choice: 'Ce compte a déjà une progression : choisis quoi en faire.', syncing: 'Synchronisation en cours…', ok: 'Ta progression est à jour sur tous tes appareils.', pending: 'Des progrès attendent d’être envoyés.', offline: 'Hors connexion : tout est gardé ici et partira au retour du réseau.', error: 'La synchronisation a échoué. Rien n’est perdu, on réessaiera.' };
const ERR = {
  EMAIL_EXISTS: 'Ce pseudo est déjà pris. Choisis-en un autre, ou connecte-toi si c’est le tien.', INVALID_EMAIL: 'Pseudo : 3 à 20 lettres ou chiffres, sans symbole.', MISSING_EMAIL: 'Écris ton pseudo.', MISSING_PASSWORD: 'Écris ton code secret.', WEAK_PASSWORD: 'Code secret trop court : 8 caractères minimum.', PASSWORD_DOES_NOT_MEET_REQUIREMENTS: 'Code secret trop simple : mélange lettres, chiffres et symboles.',
  EMAIL_NOT_FOUND: 'Pseudo ou code secret incorrect.', INVALID_PASSWORD: 'Pseudo ou code secret incorrect.', INVALID_LOGIN_CREDENTIALS: 'Pseudo ou code secret incorrect.', USER_DISABLED: 'Ce compte a été désactivé.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Trop d’essais. Attends quelques minutes.', RESET_PASSWORD_EXCEED_LIMIT: 'Trop de demandes. Réessaie plus tard.',
  SESSION: 'Ta session a expiré. Reconnecte-toi : ta progression est toujours ici.', OPERATION_NOT_ALLOWED: 'La connexion n’est pas activée dans Firebase.', CONFIGURATION_NOT_FOUND: 'La connexion n’est pas activée dans Firebase.', BAD_KEY: 'La configuration Firebase est refusée (clé ou nom de projet).', PERMISSION_DENIED: 'Accès refusé par le serveur : les règles de sécurité sont à vérifier.', NO_DB: 'La base de données n’est pas encore créée dans Firebase.', RESOURCE_EXHAUSTED: 'Le service est saturé pour aujourd’hui. On réessaiera plus tard.',
  OFFLINE: 'Pas de connexion Internet. Réessaie quand le réseau revient.', TOO_BIG: 'Ta progression est trop grosse pour être envoyée. Fais une copie dans un fichier.', BAD_DATA: 'La sauvegarde en ligne est illisible. Rien n’a été modifié ici.', BUSY: 'Un autre appareil enregistre en même temps. On réessaiera.', NOT_READY: 'Les comptes ne sont pas encore activés sur cette version.', NO_PROFILE: 'Crée d’abord ton profil.', WRONG_ACCOUNT: 'Ce n’est pas le compte relié à ce profil.', UNKNOWN: 'Une erreur est survenue. Réessaie dans un moment.',
};
const fail = (code, detail) => Object.assign(new Error(ERR[code] || ERR.UNKNOWN), { code: ERR[code] ? code : 'UNKNOWN', detail: detail || code });
const subs = []; Sy.on = fn => { subs.push(fn); return () => subs.splice(subs.indexOf(fn), 1); };
let ses = null, tok = null, status = {};
const set = (state, more) => { status = Object.assign({ state, msg: TXT[state], email: ses ? ses.email : null, at: ses ? ses.at || null : null, code: null }, more); subs.slice().forEach(f => { try { f(status); } catch (e) { setTimeout(() => { throw e; }); } }); return status; };
Object.defineProperty(Sy, 'status', { get: () => status });

/* ---------- Session de chaque profil ---------- */
const load = id => { try { const s = JSON.parse(localStorage.getItem(KEY + id)); return s && s.uid && s.refresh ? s : null; } catch (e) { return null; } };
const keep = (s = ses) => { if (!s) return; const { pid, ...d } = s; try { localStorage.setItem(KEY + pid, JSON.stringify(d)); } catch (e) { /* plein : la session vivra jusqu'à la fermeture */ } };
const attach = () => { const id = St() && St().current; tok = null; ses = null; if (id) { const s = load(id); if (s) ses = Object.assign(s, { pid: id }); } return ses; };

/* ---------- Requêtes ---------- */
const net = async (url, opt) => {
  const c = typeof AbortController === 'function' ? new AbortController() : null, t = c && setTimeout(() => c.abort(), TIMEOUT); let r;
  try { r = await fetch(url, Object.assign({ cache: 'no-store', credentials: 'omit' }, opt, c ? { signal: c.signal } : {})); const b = await r.text(); let j = null; try { j = b ? JSON.parse(b) : {}; } catch (e) { /* réponse non JSON */ } return { ok: r.ok, code: r.status, j: Array.isArray(j) && j[0] && j[0].error ? j[0] : j }; }
  catch (e) { throw fail('OFFLINE', String(e && e.message)); } finally { clearTimeout(t); }
};
const authErr = r => { const m = String((r.j && r.j.error && (r.j.error.message || r.j.error)) || ''), k = m.split(/[ :]/)[0]; if (/^(TOKEN_EXPIRED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|INVALID_ID_TOKEN|INVALID_GRANT|CREDENTIAL_TOO_OLD)/i.test(k)) return fail('SESSION', m); if (/API[ _]key|API_KEY/i.test(m) || r.code === 403) return fail('BAD_KEY', m); return fail(k, m); };
const idp = async (what, body) => { const r = await net(`https://identitytoolkit.googleapis.com/v1/accounts:${what}?key=${encodeURIComponent(cfg().apiKey)}`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Firebase-Locale': 'fr' }, body: JSON.stringify(body) }); if (!r.ok) throw authErr(r); return r.j; };
const setTok = (s, id, sec) => { tok = { pid: s.pid, id, until: Date.now() + (Number(sec) || 3600) * 1000 - 120000 }; return id; };
const token = async (s, force) => {
  if (!force && tok && tok.pid === s.pid && tok.until > Date.now()) return tok.id;
  const r = await net(`https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(cfg().apiKey)}`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(s.refresh) });
  if (!r.ok) throw authErr(r); if (r.j.refresh_token && r.j.refresh_token !== s.refresh) { s.refresh = r.j.refresh_token; if (s === ses) keep(s); } return setTok(s, r.j.id_token, r.j.expires_in);
};
const root = () => `projects/${cfg().projectId}/databases/(default)/documents`, API = 'https://firestore.googleapis.com/v1/';
const fs = async (s, path, opt = {}, again) => {
  const r = await net(API + path, Object.assign({}, opt, { headers: Object.assign({ Authorization: 'Bearer ' + await token(s, again) }, opt.body ? { 'Content-Type': 'application/json' } : {}) }));
  if (r.ok) return r.j; const e = (r.j && r.j.error) || {}; if (r.code === 401 && !again) return fs(s, path, opt, true);
  const st = e.status || ''; if (r.code === 404 && /database/i.test(e.message || '') && /does not exist/i.test(e.message || '')) throw fail('NO_DB', e.message);
  if (r.code === 401) throw fail('SESSION', e.message); if (st === 'PERMISSION_DENIED') throw fail(/has not been used|disabled/i.test(e.message || '') ? 'NO_DB' : 'PERMISSION_DENIED', e.message); if (r.code === 429) throw fail('RESOURCE_EXHAUSTED', e.message);
  throw Object.assign(fail('UNKNOWN', `${r.code} ${st} ${e.message || ''}`), { http: r.code, st });
};

/* ---------- Lire / écrire la progression en ligne ---------- */
const docName = s => `${root()}/users/${s.uid}`, F = (d, k) => { const v = d.fields && d.fields[k]; return v ? (v.stringValue !== undefined ? v.stringValue : v.integerValue !== undefined ? +v.integerValue : null) : null; };
const pull = async s => {
  for (let i = 0; i < 4; i++) {
    let d; try { d = await fs(s, docName(s)); } catch (e) { if (e.http === 404) return null; throw e; }
    const n = F(d, 'n') || 1, rev = F(d, 'rev'); let text = F(d, 'data') || '';
    if (n > 1) {
      const got = await fs(s, root() + ':batchGet', { method: 'POST', body: JSON.stringify({ documents: Array.from({ length: n - 1 }, (_, k) => `${docName(s)}/parts/${k + 1}`) }) });
      const parts = {}; (Array.isArray(got) ? got : []).forEach(x => { if (x.found && F(x.found, 'rev') === rev) parts[x.found.name.split('/').pop()] = F(x.found, 'data'); });
      if (Object.keys(parts).length !== n - 1) continue; // un autre appareil écrit en ce moment : on relit
      for (let k = 1; k < n; k++) text += parts[k];
    }
    let state; try { state = JSON.parse(text); } catch (e) { throw fail('BAD_DATA'); } if (!state || typeof state !== 'object' || Array.isArray(state)) throw fail('BAD_DATA');
    return { state, time: d.updateTime, n };
  }
  throw fail('BUSY');
};
const cut = t => { const out = []; for (let i = 0; i < t.length;) { let j = Math.min(t.length, i + CHUNK); const c = t.charCodeAt(j - 1); if (j < t.length && c >= 0xD800 && c < 0xDC00) j--; out.push(t.slice(i, j)); i = j; } return out.length ? out : ['']; };
/* Écriture tout ou rien, refusée si un autre appareil est passé entre-temps (updateTime). Renvoie null dans ce cas. */
const push = async (s, state, prev) => {
  const parts = cut(JSON.stringify(state)); if (parts.length > MAXPARTS) throw fail('TOO_BIG');
  const rev = Date.now().toString(36) + Math.random().toString(36).slice(2, 8), S = v => ({ stringValue: v }), N = v => ({ integerValue: String(v) });
  const writes = [{ update: { name: docName(s), fields: { v: N(1), rev: S(rev), n: N(parts.length), at: N(Date.now()), data: S(parts[0]) } }, currentDocument: prev ? { updateTime: prev.time } : { exists: false } }];
  parts.slice(1).forEach((p, i) => writes.push({ update: { name: `${docName(s)}/parts/${i + 1}`, fields: { rev: S(rev), data: S(p) } } }));
  for (let k = parts.length; prev && k < prev.n; k++) writes.push({ delete: `${docName(s)}/parts/${k}` });
  try { const r = await fs(s, root() + ':commit', { method: 'POST', body: JSON.stringify({ writes }) }); return { time: r.writeResults[0].updateTime, n: parts.length }; }
  catch (e) { if (e.http === 409 || (e.http === 404 && e.code === 'UNKNOWN') || /FAILED_PRECONDITION|ABORTED|ALREADY_EXISTS/.test(e.st || '')) return null; throw e; }
};

/* ---------- Synchroniser ---------- */
let job = null, timer = null, seq = 0, wait = EVERY, lastTry = 0;
const offline = () => typeof navigator !== 'undefined' && navigator.onLine === false;
const soon = ms => { clearTimeout(timer); timer = setTimeout(() => { timer = null; Sy.now(); }, ms); };
const run = async s => {
  const mine = () => s === ses && St().current === s.pid;
  for (let i = 0; i < 5; i++) {
    St().flush(); const mark = seq, rem = await pull(s); if (!mine()) return;
    if (!rem && s.at) { await token(s, true); if (!mine()) return; } // la sauvegarde en ligne a disparu : compte supprimé ailleurs ? alors on ne renvoie rien
    const state = rem ? St().receive(rem.state, 'sync') : St().state(); if (!state) { if (!rem) return; throw fail('BAD_DATA'); }
    let done = rem; if (!rem || !St().same(state, rem.state)) { done = await push(s, state, rem); if (!mine()) return; }
    if (!done) { await new Promise(r => setTimeout(r, 200 + Math.random() * 600)); if (!mine()) return; continue; }
    s.at = Date.now(); s.dirty = seq !== mark; keep(s); return;
  }
  throw fail('BUSY');
};
/* Synchronise maintenant. Ne lève jamais d'erreur : lis Sync.status. */
Sy.now = () => {
  if (!Sy.ready || !ses || !ses.linked) return Promise.resolve(status); if (job) return job; clearTimeout(timer); timer = null; lastTry = Date.now();
  if (offline()) return Promise.resolve(set('offline')); const s = ses; set('syncing');
  job = run(s).then(() => { wait = EVERY; if (s === ses) { set(s.dirty ? 'pending' : 'ok'); if (s.dirty) soon(EVERY); } }, e => {
    if (s !== ses) return; if (e.code === 'SESSION' || e.code === 'USER_DISABLED') { s.expired = true; s.linked = false; keep(s); return set('out', { msg: e.message, code: e.code }); }
    if (e.code === 'OFFLINE') set('offline', { code: e.code }); else set('error', { msg: e.message, code: e.code, detail: e.detail }); wait = Math.min(wait * 2, 15 * 60000); soon(wait);
  }).then(() => { job = null; if (s !== ses && ses && ses.linked) return Sy.now(); return status; });
  return job;
};

/* ---------- Compte ---------- */
const need = () => { if (!Sy.ready) throw fail('NOT_READY'); if (!St() || !St().current) throw fail('NO_PROFILE'); if (offline()) throw fail('OFFLINE'); };
/* Compte = pseudo + code secret, sans e-mail. Firebase exige une adresse : on en fabrique une sous example.com, domaine réservé qui ne reçoit jamais rien. */
const DOM = '@levelup.example.com', pseudo = e => String(e || '').replace(DOM, '');
const mail = e => { e = String(e || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-'); if (!e) throw fail('MISSING_EMAIL'); if (!/^[a-z0-9](?:[a-z0-9_-]{1,18})[a-z0-9]$/.test(e)) throw fail('INVALID_EMAIL'); return e + DOM; };
const begin = (j, pid) => { if (St().current !== pid) throw fail('UNKNOWN', 'profil changé'); ses = { pid, uid: j.localId, email: j.email, refresh: j.refreshToken, linked: false, dirty: true, at: 0 }; setTok(ses, j.idToken, j.expiresIn); return ses; };
const link = async () => { ses.linked = true; delete ses.expired; keep(ses); if (job) await job; await Sy.now(); return { status }; };
Sy.signUp = async (email, password) => { need(); email = mail(email); if (String(password || '').length < 8) throw fail('WEAK_PASSWORD'); const pid = St().current; const j = await idp('signUp', { email, password, returnSecureToken: true }); begin(j, pid); return link(); };
/* Renvoie {status} si tout est relié, ou {choice:{local, cloud}} si les deux côtés ont déjà une progression : appeler alors Sync.choose(). */
Sy.signIn = async (email, password) => {
  need(); email = mail(email); if (!password) throw fail('MISSING_PASSWORD'); const pid = St().current, old = load(pid), j = await idp('signInWithPassword', { email, password, returnSecureToken: true });
  const known = old && old.expired && old.uid === j.localId; begin(j, pid); if (known) return link();
  const s = ses; let rem; try { rem = await pull(s); } catch (e) { if (s === ses) { ses = null; tok = null; set('out'); } throw e; } if (s !== ses) throw fail('UNKNOWN', 'profil changé');
  if (!rem || St().empty(rem.state) || St().empty(St().state())) return link();
  s.cloud = rem.state; set('choice'); return { choice: { local: St().summary(St().state()), cloud: St().summary(rem.state) } };
};
/* 'merge' : réunit les deux. 'new' : la progression en ligne va dans un nouveau profil, celui-ci ne change pas. 'cancel' : on abandonne. */
Sy.choose = async how => {
  if (!ses || !ses.cloud) return { status }; const s = ses, cloud = s.cloud; delete s.cloud;
  if (how === 'merge') return link(); if (how !== 'new') { ses = null; tok = null; set('out'); return { status }; }
  const id = St().create({ name: cloud.name || '', avatar: cloud.avatar || null, state: cloud }); if (!id) { ses = null; tok = null; set('out'); throw fail('UNKNOWN', 'mémoire pleine'); }
  s.pid = id; s.linked = true; keep(s); const state = St().switchTo(id); await Sy.now(); return { status, id, state };
};
/* Se déconnecter garde la progression sur l'appareil. On tente d'abord un dernier envoi. */
Sy.signOut = async () => { if (!ses) return set(Sy.ready ? 'out' : 'off'); const s = ses; if (s.linked && !offline()) await Sy.now(); forget(s); return status; };
const forget = s => { try { localStorage.removeItem(KEY + s.pid); } catch (e) { /* bloqué */ } if (ses === s) { clearTimeout(timer); timer = null; ses = null; tok = null; set('out'); } };
/* Efface les données en ligne puis le compte. La progression reste sur l'appareil. Le mot de passe est redemandé. */
Sy.deleteAccount = async password => {
  need(); if (!ses) throw fail('SESSION'); if (!password) throw fail('MISSING_PASSWORD'); const s = ses; if (job) await job;
  const j = await idp('signInWithPassword', { email: s.email, password, returnSecureToken: true }); if (j.localId !== s.uid) throw fail('WRONG_ACCOUNT'); s.linked = false; setTok(s, j.idToken, j.expiresIn);
  try {
    // les morceaux portent des numéros fixes : on les supprime tous, même si la fiche est illisible
    const writes = Array.from({ length: MAXPARTS }, (_, i) => ({ delete: `${docName(s)}/parts/${i}` })).concat({ delete: docName(s) });
    await fs(s, root() + ':commit', { method: 'POST', body: JSON.stringify({ writes }) }); await idp('delete', { idToken: j.idToken });
  } catch (e) { s.linked = true; throw e; }
  forget(s); return { msg: 'Ton compte et ta sauvegarde en ligne sont supprimés. Ta progression reste sur cet appareil.' };
};
Object.defineProperty(Sy, 'user', { get: () => ses && ses.linked ? { name: pseudo(ses.email), uid: ses.uid } : null });

/* ---------- Démarrage : à appeler après Store.boot() ---------- */
let hooked = false;
const resume = () => { attach(); if (!Sy.ready) return set('off'); if (!ses) return set('out'); if (!ses.linked) return set('out', ses.expired ? { msg: ERR.SESSION, code: 'SESSION' } : {}); set('pending'); Sy.now(); return status; };
Sy.start = () => {
  if (!hooked && St()) {
    hooked = true;
    St().on('saved', e => { if (e.from === 'sync') return; seq++; if (!ses || !ses.linked || e.id !== ses.pid) return; if (!ses.dirty) { ses.dirty = true; keep(); } if (job) return; set(offline() ? 'offline' : 'pending'); if (!timer) soon(wait); });
    St().on('switch', resume);
    if (window.addEventListener) { window.addEventListener('online', () => { wait = EVERY; Sy.now(); }); window.addEventListener('offline', () => { if (ses && ses.linked) set('offline'); }); }
    if (window.document) document.addEventListener('visibilitychange', () => { if (!ses || !ses.linked) return; if (document.visibilityState === 'hidden') { if (ses.dirty) Sy.now(); } else if (Date.now() - lastTry > 60000) Sy.now(); });
  }
  return resume();
};
set(Sy.ready ? 'out' : 'off');
})();
