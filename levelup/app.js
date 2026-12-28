/* Level Up English — coquille : outils partagés, navigation, feuilles, micro. */
(function () {
'use strict';
const C = window.Core, A = {}, app = document.getElementById('app'), layer = document.getElementById('layer');
const App = window.App = { A, C, U: { tab: 'home', sub: [], sec: 'map', mis: 'day', chart: 7, day: null, wf: 'all', slot: 'glasses' }, screens: {}, subs: {}, P: null, T: null, X: null, G: null };
const U = App.U, S = App.S = () => C.S, $ = App.$ = s => document.querySelector(s);
const nb = App.nb = s => String(s).replace(/ ([!?:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
App.licon = l => l.icon || { gram: 'cards', conj: 'clock', voc: 'book', co: 'ear', eo: 'talk', ee: 'pen', ce: 'doc' }[l.skill] || 'star';
const esc = App.esc = s => nb(String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])));
App.plu = (n, s, p) => `${n} ${n > 1 ? p || s + 's' : s}`;
App.dfr = (d, o = { day: 'numeric', month: 'long' }) => { const [y, m, j] = d.split('-').map(Number); return new Date(y, m - 1, j).toLocaleDateString('fr-FR', o); };
App.mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
App.dur = s => { const m = Math.round(s / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; };
const Snd = window.Sound;
App.fx = n => { try { Snd.fx(n); } catch (e) { /* sans son */ } };
App.voice = () => { try { const v = Snd.voices(); if (S().voice && v.some(x => x.name === S().voice)) return S().voice; const l = S().accent === 'us' ? /en[-_]US/i : /en[-_]GB/i, x = v.find(x => l.test(x.lang)); return x ? x.name : ''; } catch (e) { return ''; } };
App.setVoice = () => { try { Snd.setVoice(App.voice()); } catch (e) { /* rien */ } };
App.say = (t, slow) => { try { return Snd.say(t, { slow: slow || S().slow }); } catch (e) { return Promise.resolve(false); } };
App.stopAll = () => { try { Snd.stop(); Snd.stopListen(); Snd.record.clear(); } catch (e) { /* rien */ } };
App.calm = () => S().motion === 'reduce' || matchMedia('(prefers-reduced-motion:reduce)').matches;
App.kel = (size, mood = 'idle', o = {}) => window.Kelvin.html(Object.assign({ size, mood, stage: C.stage(), worn: S().worn }, o));
App.avatar = (size = 48, av = S().avatar) => av && av !== 'kelvin' && window.People && People.LIST.some(p => p.id === av) ? People.svg(av, { size, mood: 'smile' }) : `<span class="avk" style="width:${size}px;height:${size}px">${App.kel(Math.round(size * .92), 'idle', { still: true })}</span>`;
App.bar = (v, c) => `<span class="bar"><i style="--v:${Math.max(0, Math.min(1, v || 0))};${c ? `--c:${c}` : ''}"></i></span>`;
App.lineBtn = (en, big) => Snd.canSpeak ? `<button class="say" data-a="say" data-v="${esc(en)}" aria-label="Écouter">${I('sound', big ? 26 : 22)}</button>` : '';
App.auBtns = en => Snd.canSpeak ? `<div class="aus"><button class="au grow" data-a="say" data-v="${esc(en)}">${I('sound')} Écouter</button><button class="au s" data-a="slow" data-v="${esc(en)}">Lentement</button></div>` : '<p class="note">Cet appareil ne sait pas lire à voix haute. Tu peux continuer sans le son.</p>';
App.MICERR = { unsupported: 'La reconnaissance vocale n’existe pas sur ce navigateur.', denied: 'Le micro est bloqué. Tu peux l’autoriser dans les réglages du navigateur.', nospeech: 'Je n’ai rien entendu. Réessaie un peu plus fort.', network: 'La reconnaissance vocale a besoin d’Internet.', aborted: '', failed: 'Le micro n’a pas répondu. Réessaie.' };

/* ---------- Messages et feuilles ---------- */
App.toast = m => { document.querySelectorAll('.toast').forEach(t => t.remove()); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = nb(m); document.body.appendChild(d); setTimeout(() => d.classList.add('bye'), 3000); setTimeout(() => d.remove(), 3300); };
let sheet = null, back = null;
App.sheet = h => { App.unsheet(); back = document.activeElement; sheet = document.createElement('div'); sheet.className = 'scrim'; sheet.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" tabindex="-1"><span class="grab" aria-hidden="true"></span>${h}</div>`; document.body.appendChild(sheet); sheet.firstChild.focus({ preventScroll: true }); };
App.unsheet = () => { if (sheet) { sheet.remove(); sheet = null; if (back && back.isConnected) back.focus({ preventScroll: true }); } };
App.ask = (t, x, a, v, l, danger) => App.sheet(`<h2>${esc(t)}</h2><p>${esc(x)}</p><button class="btn ${danger ? 'r' : ''}" data-a="${a}" data-v="${esc(v || '')}">${esc(l)}</button><button class="btn t" data-a="unsheet">Annuler</button>`);

/* ---------- Affichage ---------- */
App.theme = () => { const t = S().theme, d = t === 'auto' ? (matchMedia('(prefers-color-scheme:light)').matches ? 'light' : 'dark') : t, r = document.documentElement; r.dataset.theme = d; r.dataset.motion = S().motion === 'reduce' ? 'reduce' : ''; $('meta[name=theme-color]').content = d === 'light' ? '#F6F8FF' : '#0A0F2E'; return d; };
App.dark = () => document.documentElement.dataset.theme !== 'light';
const TABS = [['home', 'home', 'Accueil'], ['path', 'map', 'Parcours'], ['talk', 'talk', 'Parler'], ['play', 'trophy', 'Défis'], ['me', 'user', 'Profil']];
let shown = '';
App.render = keep => {
  App.theme(); const y = keep ? scrollY : 0;
  if (!S().placed) { app.innerHTML = App.screens.welcome(); app.className = 'solo'; App.after && App.after('welcome'); return; }
  app.className = ''; const key = U.tab + U.sec;
  app.innerHTML = `<nav class="tabs" aria-label="Menu principal"><div>${TABS.map(x => `<button data-a="tab" data-v="${x[0]}" ${x[0] === U.tab ? 'aria-current="page"' : ''}>${I(x[1], 26)}<span>${x[2]}</span></button>`).join('')}</div></nav><main class="${shown !== key ? 'in' : ''}">${App.screens[U.tab]()}</main>`;
  shown = key; scrollTo(0, y); App.after && App.after(U.tab, keep);
};
App.drawSub = keep => { const o = layer.querySelector('.screen'), y = keep && o ? o.scrollTop : 0, k = U.sub[U.sub.length - 1]; if (!k) { layer.innerHTML = ''; return; } const [id, arg] = k; layer.innerHTML = `<div class="screen ${keep ? '' : 'in'}" data-sub="${id}"><div class="page"><div class="row"><button class="ib" data-a="back" aria-label="Retour">${I('back')}</button></div>${App.subs[id](arg)}</div></div>`; layer.querySelector('.screen').scrollTop = y; App.afterSub && App.afterSub(id, arg); };
App.busy = () => !!(App.P || App.T || App.X || App.G);
App.refresh = keep => { document.documentElement.style.overflow = App.busy() || U.sub.length ? 'hidden' : ''; if (App.G) return; if (App.P) App.drawPlay(); else if (App.T) App.drawTalk(); else if (App.X) App.drawExam(); else { App.render(keep); App.drawSub(keep); } };
App.open = (id, arg) => { U.sub.push([id, arg]); App.refresh(); };
App.pendingFx = []; // récompenses à montrer quand l'écran est libre
App.rewards = async () => { while (App.pendingFx.length) { const f = App.pendingFx.shift(); try { await f(); } catch (e) { /* l'animation ne bloque jamais */ } } };

/* ---------- Micro ---------- */
App.listenTo = async (o, cb, opt) => { if (o.lis) { Snd.stopListen(); return; } Snd.stop(); o.lis = true; const p = Snd.listen(Object.assign({ lang: S().accent === 'us' ? 'en-US' : 'en-GB' }, opt)); App.refresh(true); const at = [App.P, App.P && App.P.i, App.T], r = await p; o.lis = false; if (App.P !== at[0] || (App.P && App.P.i !== at[1]) || App.T !== at[2]) return; cb(r); if (App.busy() || U.sub.length) App.refresh(true); };
App.record = async o => { if (o.rec) { const r = await Snd.record.stop(); o.rec = false; if (r.ok) o.url = r.url; } else { Snd.stop(); const r = await Snd.record.start(); if (r.ok) { o.rec = true; o.url = null; } else App.toast(o.micmsg = App.MICERR[r.error] || App.MICERR.failed); } App.refresh(true); };

/* ---------- Actions de base ---------- */
Object.assign(A, {
  tab: v => { App.unsheet(); if (v === 'path' && U.tab !== 'path') { U.jump = true; U.chap = null; } U.tab = v; U.sub = []; App.stopAll(); App.refresh(); }, sub: v => { App.unsheet(); const [id, arg] = v.split(':'); App.open(id, arg); }, back: () => { App.stopAll(); U.sub.pop(); App.refresh(!U.sub.length); }, unsheet: App.unsheet,
  say: (v, el) => { el && el.classList.add('on'); App.say(v).then(() => el && el.classList.remove('on')); }, slow: v => App.say(v, true), recplay: () => Snd.record.play(),
});
document.addEventListener('click', e => { try { Snd.unlock(); } catch (x) { /* rien */ } if (sheet && e.target === sheet) return App.unsheet(); const b = e.target.closest('[data-a]'); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return; const f = A[b.dataset.a]; if (f) f(b.dataset.v, b); });
document.addEventListener('keydown', e => { const g = (e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('g[data-a]'); if (g) { e.preventDefault(); A[g.dataset.a](g.dataset.v, g); } if (e.key === 'Escape') { if (sheet) App.unsheet(); else if (!App.busy() && U.sub.length) A.back(); } });
matchMedia('(prefers-color-scheme:light)').addEventListener('change', () => { if (!App.busy()) App.refresh(true); });
})();
