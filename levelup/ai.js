/* Mode IA facultatif. Inactif tant que LEVELUP_CONFIG.aiUrl est vide : l'appli utilise alors dialog.js seul.
   Aucune clé ici : elle reste sur le serveur intermédiaire (voir server/README.md). */
(function () {
'use strict';
const url = () => { const u = ((window.LEVELUP_CONFIG || {}).aiUrl || '').trim(); return /^https:\/\//.test(u) || /^http:\/\/localhost[:/]/.test(u) ? u : ''; };
const fail = (code, status) => Object.assign(new Error('AI ' + code), { code, status });
const MSG = { offline: 'Tu es hors connexion.', timeout: "L'IA met trop de temps à répondre.", limit: "Trop de messages envoyés à l'IA pour le moment.", refused: "L'IA n'a pas pu répondre à ce message.", off: "Le mode IA n'est pas activé." };
const str = (s, n) => typeof s === 'string' ? s.trim().slice(0, n) : '';
window.AI = {
  get ready() { return !!url(); },
  message: c => MSG[c] || "Le mode IA ne répond pas.",
  /* {scene, level:'A1'|'B1'|'B2', last, messages:[{role:'user'|'assistant', text}]} → {reply, replyFr, corrections:[{bad,good,why,cat}], relevant} ; sinon erreur avec .code */
  async chat({ scene, level, last, messages }, ms = 20000) {
    const u = url(); if (!u) throw fail('off'); if (typeof navigator !== 'undefined' && navigator.onLine === false) throw fail('offline');
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'omit', signal: ctl.signal, body: JSON.stringify({ scene, level, last: !!last, messages: messages.slice(-20).map(m => ({ role: m.role, text: String(m.text).slice(0, 600) })) }) });
      if (!r.ok) throw fail(r.status === 429 ? 'limit' : r.status === 422 ? 'refused' : 'server', r.status);
      const j = await r.json(), reply = str(j && j.reply, 800); if (!reply) throw fail('format');
      return { reply, replyFr: str(j.replyFr, 1000), relevant: typeof j.relevant === 'boolean' ? j.relevant : null, corrections: (Array.isArray(j.corrections) ? j.corrections : []).slice(0, 5).map(c => ({ bad: str(c.bad, 300), good: str(c.good, 300), why: str(c.why, 300), cat: str(c.cat, 10) })).filter(c => c.bad && c.good && c.bad !== c.good) };
    } catch (e) { if (e && e.code && typeof e.code === 'string') throw e; throw fail(e && e.name === 'AbortError' ? 'timeout' : 'network'); } finally { clearTimeout(t); }
  }
};
})();
