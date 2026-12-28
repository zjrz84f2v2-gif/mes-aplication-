/* Level Up English — démarrage. */
(function () {
'use strict';
const App = window.App, C = App.C;
C.init(); C.load(); App.setVoice(); try { window.Sound.muted = !C.S.sound; } catch (e) { /* rien */ }
if (window.Store && Store.current && C.S.name) C.save();
App.refresh(); App.checkDuel(); addEventListener('hashchange', App.checkDuel);
if (window.Store) { Store.on('problem', p => p && App.toast(p.msg)); if (Store.problem) App.toast(Store.problem.msg); if (Store.persist && C.S.placed) Store.persist(); Store.on('change', ({ state }) => { if (!state) return; if (App.busy()) { App.stale = state; return; } C.adopt(state); App.refresh(true); }); Sync.on && Sync.on(() => { const k = App.U.sub[App.U.sub.length - 1]; if (k && k[0] === 'save' && !App.busy() && !document.activeElement.matches('input')) App.drawSub(true); }); }
if (window.Sync) try { Sync.start(); } catch (e) { /* compte facultatif */ }
let day = C.today(); document.addEventListener('visibilitychange', () => { if (document.hidden) { C.save(); if (window.Store) Store.flush(); } else if (day !== C.today()) { day = C.today(); if (!App.busy()) App.refresh(true); } });
if ('serviceWorker' in navigator && location.protocol !== 'file:') { navigator.serviceWorker.register('sw.js').catch(() => {}); navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.type === 'levelup-update') { if (App.busy()) return; App.sheet('<h2>Mise à jour prête</h2><p>Ta progression ne change pas.</p><button class="btn" data-a="reload">Mettre à jour</button><button class="btn t" data-a="unsheet">Plus tard</button>'); } }); }
App.A.reload = () => { C.save(); if (window.Store) Store.flush(); location.reload(); };
})();
