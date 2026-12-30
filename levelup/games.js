/* Level Up English — six mini-jeux (window.Games). Marche seul ; se sert de Sound, Fx et Pron s'ils sont là.
   Games.mount(el, id, {words:[[en,fr,emoji]], sents:[{en,fr,alt?}], lvl, hard: 0 facile | 1 moyen | 2 difficile, onend}) → {destroy} */
(function () {
'use strict';
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const low = s => String(s).toLowerCase().trim();
const icon = (d, s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const IC = {
  eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  sound: 'M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11',
  hand: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0 0 12 3z',
  book: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z',
  slow: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  check: 'M5 12.500l4.500 4.500L19 7', undo: 'M9 7L4 12l5 5M4 12h11a5 5 0 0 1 5 5v1'
};
/* Taille de texte qui tient dans w pixels : le mot le plus long décide. */
const fit = (t, w, max, min = 12) => { const l = Math.max(...String(t).split(/[\s-]+/).map(x => x.length), 1); return Math.max(min, Math.min(max, Math.floor(w / (l * .64)))); };
const calmNow = () => document.documentElement.dataset.motion === 'reduce' || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const plur = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;

/* ---------- Mots : on nettoie, et on évite deux mots qui se confondent ---------- */
const alts = fr => String(fr).split(' / ').map(x => low(x).replace(/^(le |la |les |l'|un |une |des )/, ''));
function clean(words) {
  const out = [];
  (words || []).forEach(w => { if (!w || !w[0] || !w[1]) return; const o = { en: String(w[0]).trim(), fr: String(w[1]).split(' / ')[0].trim(), em: w[2] || '', all: alts(w[1]) };
    if (!out.some(x => low(x.en) === low(o.en) || x.all.some(a => o.all.includes(a)))) out.push(o); });
  return out;
}
const bare = en => en.replace(/^to /i, '');

/* ---------- Socle commun ---------- */
function stage(el, id, o) {
  const root = document.createElement('div'); root.className = 'gm gm-' + id; el.innerHTML = ''; el.appendChild(root);
  const timers = new Set(), offs = [], seen = new Map(); let raf = 0, over = false, spoke = false, t0 = performance.now();
  const g = {
    root, o, lvl: +o.lvl || 0, hard: +o.hard || 0, get voice() { return !!(window.Sound && Sound.canSpeak); }, words: clean(o.words), calm: calmNow(), kb: false, dragged: false, ok: 0, ko: 0,
    get over() { return over; },
    $: s => root.querySelector(s), $$: s => Array.from(root.querySelectorAll(s)),
    later(f, ms) { const t = setTimeout(() => { timers.delete(t); if (!over) f(); }, ms); timers.add(t); return t; },
    cancel(t) { clearTimeout(t); timers.delete(t); },
    on(t, e, f, x) { t.addEventListener(e, f, x); offs.push(() => t.removeEventListener(e, f, x)); },
    loop(f) { let last = 0; const go = t => { if (over) return; if (!document.hidden) f(Math.min(.05, (t - (last || t)) / 1000)); last = t; raf = requestAnimationFrame(go); }; raf = requestAnimationFrame(go); },
    fx(n) { try { if (window.Sound) Sound.fx(n); } catch (e) { /* le jeu continue sans bruit */ } },
    say(t, x) { if (!window.Sound || !Sound.canSpeak) return Promise.resolve(false); spoke = true; try { return Promise.resolve(Sound.say(t, x || {})); } catch (e) { return Promise.resolve(false); } },
    burst(n) { if (!g.calm && window.Fx && Fx.burst) try { Fx.burst(n); } catch (e) { /* décor seulement */ } },
    live(t) { const n = g.$('.gm-live'); if (n) n.textContent = t; },
    note(t, kind) { const n = g.$('.gm-note'); if (!n) return; n.className = 'gm-note' + (kind ? ' ' + kind : ''); n.innerHTML = t; },
    count(a, b, label) { const n = g.$('.gm-count'); if (n) n.innerHTML = `<b>${a}</b><span aria-hidden="true">/${b}</span><span class="sr"> sur ${b} ${label || ''}</span>`; },
    mark(en, ok) { if (ok) g.ok++; else g.ko++; seen.set(en, seen.get(en) !== false && !!ok); },
    focus(n) { if (g.kb && n) n.focus({ preventScroll: true }); },
    finish(ms, extra) { g.later(() => { const r = Object.assign({ ok: g.ok, ko: g.ko, words: [...seen], sec: Math.round((performance.now() - t0) / 1000) }, extra); g.destroy(true); if (typeof o.onend === 'function') o.onend(r); }, ms == null ? 900 : ms); },
    destroy(keep) { if (over) return; over = true; timers.forEach(clearTimeout); timers.clear(); cancelAnimationFrame(raf); offs.splice(0).forEach(f => f()); if (spoke && !keep && window.Sound) Sound.stop(); if (!keep && root.parentNode) root.remove(); }
  };
  g.on(document, 'keydown', () => { g.kb = true; }, true);
  g.on(document, 'pointerdown', () => { g.kb = false; }, true);
  return g;
}
const frame = (how, body, foot) => `<div class="gm-top"><p class="gm-how">${how}</p><p class="gm-count"></p></div>${body}<div class="gm-note" aria-live="polite"></div>${foot ? `<div class="gm-foot">${foot}</div>` : ''}<div class="gm-live sr" aria-live="polite"></div>`;
const tool = (a, ic, t) => `<button type="button" class="gm-tool" data-t="${a}">${icon(IC[ic])}<span>${t}</span></button>`;

/* Glisser : seulement après 7 px ; sinon c'est un toucher simple (événement click habituel). */
function drag(g, box, sel, h) {
  let d = null;
  g.on(box, 'pointerdown', e => { const n = e.target.closest(sel); if (!n || d || e.button || n.disabled) return; d = { n, id: e.pointerId, x: e.clientX, y: e.clientY, go: false }; });
  g.on(window, 'pointermove', e => {
    if (!d || e.pointerId !== d.id) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.go) { if (Math.hypot(dx, dy) < 7) return; if (h.start(d.n, e) === false) { d = null; return; } d.go = true; }
    e.preventDefault(); h.move(d.n, e, dx, dy);
  }, { passive: false });
  const up = e => { if (!d || e.pointerId !== d.id) return; const x = d; d = null; if (!x.go) return; g.dragged = true; setTimeout(() => { g.dragged = false; }, 40); h.end(x.n, e, e.type === 'pointercancel'); };
  g.on(window, 'pointerup', up); g.on(window, 'pointercancel', up);
}
/* Glisse les éléments de leur ancienne place vers la nouvelle. */
function flip(g, nodes, change) {
  if (g.calm || !nodes.length || !nodes[0].animate) return change();
  const a = nodes.map(n => n.getBoundingClientRect()); nodes.forEach(n => { n.style.transform = ''; }); change();
  nodes.forEach((n, i) => { const b = n.getBoundingClientRect(), x = a[i].left - b.left, y = a[i].top - b.top; if (Math.abs(x) + Math.abs(y) > 2) n.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.16,1,.3,1)' }); });
}

/* ================= 1. Cartes jumelles ================= */
const DROP = '<path d="M30 9C22 21 14 29 14 40a16 16 0 0 0 32 0C46 29 38 21 30 9z" fill="#8FB0FF"/><path d="M30 9c8 12 16 20 16 31a16 16 0 0 1-16 16c7-4 10-10 10-18 0-10-5-19-10-29z" fill="#7A4DFF" opacity=".55"/><path d="M20 37c0-5 3-9 5-12" stroke="#DCE7FF" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="25" cy="41" r="2.400" fill="#14204F"/><circle cx="35" cy="41" r="2.400" fill="#14204F"/><path d="M27 47q3 3 6 0" stroke="#14204F" stroke-width="2" stroke-linecap="round" fill="none"/>';
function memory(g) {
  const H = g.hard, ear = H === 2 && g.voice, W = shuffle(g.words).slice(0, H ? 8 : 6), known = new Set(), cards = shuffle(W.flatMap((w, i) => [{ i, en: true }, { i, en: false }]));
  const cw = (g.root.clientWidth - 40) / (H || g.root.clientWidth >= 520 ? 4 : 3) - 14;
  let open = [], left = W.length, back = 0, peeked = false, busy = false;
  g.root.innerHTML = frame(ear ? 'Écoute la carte anglaise, puis trouve sa traduction.' : 'Retourne deux cartes qui veulent dire la même chose.', `<div class="gm-cards${H ? ' x4' : ''}" role="group" aria-label="Cartes">${cards.map((c, k) => { const w = W[c.i];
    return `<button type="button" class="gm-card" data-k="${k}"><span class="gm-flip" aria-hidden="true"><span class="gm-back"><svg viewBox="0 0 60 64">${DROP}</svg></span><span class="gm-face ${c.en ? 'en' : 'fr'}">${c.en ? ear ? `<span class="gm-hear">${icon(IC.sound, 30)}</span><b class="late" style="font-size:${fit(w.en, cw, 20)}px">${esc(w.en)}</b>` : `<b style="font-size:${fit(w.en, cw, 23)}px">${esc(w.en)}</b>` : w.em && !H ? `<i class="gm-em">${w.em}</i><small style="font-size:${fit(w.fr, cw, 14.5, 11)}px">${esc(w.fr)}</small>` : `<b style="font-size:${fit(w.fr, cw, 20)}px">${esc(w.fr)}</b>`}</span></span></button>`; }).join('')}</div>`,
    H === 2 ? '' : tool('peek', 'eye', 'Coup d’œil'));
  const els = g.$$('.gm-card');
  const name = k => { const c = cards[k], w = W[c.i]; return c.en ? `${w.en}, en anglais` : w.fr; };
  const label = () => els.forEach((n, k) => { const st = n.classList; n.setAttribute('aria-label', `Carte ${k + 1} : ` + (st.contains('won') ? name(k) + ', paire trouvée' : st.contains('up') ? name(k) : 'cachée')); });
  const hide = () => { if (!back) return; g.cancel(back); back = 0; open.forEach(k => els[k].classList.remove('up')); open = []; label(); };
  const turn = k => {
    if (busy || els[k].classList.contains('won')) return; if (back) hide(); if (open.includes(k)) return;
    els[k].classList.add('up'); open.push(k); g.fx('tap'); label(); g.live(name(k));
    if (cards[k].en) g.say(W[cards[k].i].en);
    if (open.length < 2) return;
    const [a, b] = open;
    if (cards[a].i !== cards[b].i) { if (H && known.has(a) && known.has(b)) g.ko++; known.add(a); known.add(b); back = g.later(hide, 1500); return; }
    const w = W[cards[a].i]; open = []; left--; g.mark(w.en, true);
    g.later(() => { [a, b].forEach(x => { els[x].classList.add('won'); g.burst(els[x]); }); g.fx('good'); label(); g.note(`<b lang="en">${esc(w.en)}</b> = ${esc(w.fr)}`, 'ok'); g.count(W.length - left, W.length, 'paires'); if (!left) g.finish(1500); }, g.calm ? 0 : 320);
  };
  g.on(g.root, 'click', e => { const c = e.target.closest('.gm-card'); if (c) return turn(+c.dataset.k);
    if (e.target.closest('[data-t=peek]') && !peeked) { peeked = busy = true; if (back) hide(); open.forEach(k => els[k].classList.remove('up')); open = []; const h = els.filter(n => !n.classList.contains('won')); h.forEach(n => n.classList.add('up')); label(); const b = g.$('[data-t=peek]'); b.disabled = true; b.querySelector('span').textContent = 'Regarde bien';
      g.later(() => { h.forEach(n => n.classList.remove('up')); busy = false; label(); b.querySelector('span').textContent = 'Déjà utilisé'; }, 2600); } });
  g.on(g.$('.gm-cards'), 'keydown', e => { const k = els.indexOf(document.activeElement), cols = getComputedStyle(g.$('.gm-cards')).gridTemplateColumns.split(' ').length, d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key]; if (k < 0 || !d) return; e.preventDefault(); const n = els[k + d]; if (n) n.focus(); });
  label(); g.count(0, W.length, 'paires'); g.note(`${plur(W.length, 'paire')} à trouver. ${H === 2 ? 'Retiens bien les places.' : 'Tu peux regarder toutes les cartes une fois.'}`);
}

/* ================= 2. Plein de bulles ================= */
const SEA = `<svg class="gm-sea" viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<path class="s1" d="M0 0h400v420H0z"/><path class="s2" d="M0 150c60-26 120 18 190-4s140-20 210 6v268H0z"/><path class="s3" d="M0 285c50-20 96-6 140 6s120-34 260-6v135H0z"/>
<g class="gm-fish"><path d="M92 214l-18-11v22z" fill="#E8614F"/><path d="M86 214c8-15 34-17 46-2 2 2 2 3 0 5-12 14-38 12-46-3z" fill="#FF7A6B"/><path d="M96 206c8-7 22-8 31 1-10-3-20-3-31-1z" fill="#FFA79C"/><path d="M106 204c2 7 2 14 0 21 5 1 8 1 11 0 2-7 2-15 0-22z" fill="#FFF4DE"/><circle cx="125" cy="212" r="2.600" fill="#14204F"/></g>
<path d="M30 420c-8-34 10-50 0-88 18 22 10 50 16 88zM50 420c-2-26 14-40 12-64 14 22 2 40 4 64z" fill="#17B877"/><path d="M30 332c18 22 10 50 16 88h-8c2-34 2-60-8-88z" fill="#0E8F5C"/>
<path d="M352 420c-14-30 2-46-6-78 20 20 14 48 22 78z" fill="#7A4DFF"/><path d="M346 342c20 20 14 48 22 78h-8c-2-28-4-54-14-78z" fill="#5A32D0"/>
<path class="s4" d="M0 392c50-16 90 2 150-4s130-16 250 2v30H0z"/><path class="s5" d="M250 398c0-20 12-30 30-30s34 12 34 30z"/><path class="s6" d="M296 372c12 5 18 14 18 26h-20c6-8 6-17 2-26z"/><path d="M96 399l5-9 5 9 10 1-7 7 2 9-10-5-9 5 2-9-8-7z" fill="#FFC861"/>
</svg>`;
function bulles(g) {
  const W = shuffle(g.words), n = Math.min(10, Math.max(W.length, Math.min(8, W.length * 2))), SPD = [0, 24, 46, 66], H = g.hard; let ear = H === 2 && g.voice;
  const Q = Array.from({ length: n }, (_, i) => W[i % W.length]); let i = -1, spd = g.calm ? 0 : H + 1, bubs = [], done = false, clean1 = true, w = 0, h = 0, t = 0;
  const fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
  g.root.innerHTML = frame(ear ? 'Écoute, puis éclate la bonne traduction.' : 'Éclate la bulle de la bonne traduction.', `<div class="gm-tank">${SEA}<p class="gm-ask"></p><div class="gm-field" role="group" aria-label="Bulles"></div></div>`,
    g.calm || H === 2 ? '' : `<div class="gm-seg" role="radiogroup" aria-label="Vitesse des bulles">${['Fixes', 'Douces', 'Vives'].map((x, k) => `<button type="button" role="radio" aria-checked="${k === spd}" tabindex="${k === spd ? 0 : -1}" data-s="${k}">${x}</button>`).join('')}</div>`);
  const field = g.$('.gm-field'), D = 106;
  const place = b => { const y = spd ? b.y : b.fix * (h - D - 26) + 6, x = b.x + (spd ? Math.sin(t * .9 + b.k * 1.7) * b.sway : 0); b.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; };
  const size = () => { w = field.clientWidth; h = field.clientHeight; const lanes = Math.max(2, Math.min(5, Math.floor(w / (D + 8)))), step = w / lanes; bubs.forEach((b, k) => { b.x = step * (k % lanes) + (step - D) / 2; b.sway = Math.max(0, Math.min(9, (step - D) / 2 - 1)); place(b); }); };
  function next() {
    i++; if (i >= n) return g.finish(300);
    done = false; clean1 = true; const q = Q[i], rev = !ear && (g.lvl >= 2 || H) && i >= n / 2, show = x => rev ? x.en : x.fr, cnt = Math.min(W.length, field.clientWidth < (D + 8) * 3 ? 4 : 5);
    const set = shuffle([q, ...shuffle(W.filter(x => x !== q)).slice(0, cnt - 1)]);
    const ask = g.$('.gm-ask'); ask.lang = rev ? 'fr' : 'en'; ask.textContent = rev ? q.fr : q.en; ask.style.fontSize = fit(rev ? q.fr : q.en, 270, 27, 17) + 'px'; if (ear) { ask.lang = 'fr'; ask.style.fontSize = '19px'; ask.innerHTML = `<button type="button" class="gm-re">${icon(IC.sound, 24)} Réécouter</button>`; }
    field.innerHTML = set.map((x, k) => `<button type="button" class="gm-bub" data-k="${k}" lang="${rev ? 'en' : 'fr'}" aria-keyshortcuts="${k + 1}"><span class="gm-orb"><b style="font-size:${fit(show(x), 82, 17.500)}px">${esc(show(x))}</b>${fine ? `<small aria-hidden="true">${k + 1}</small>` : ''}</span></button>`).join('');
    h = field.clientHeight; const L = h + D;
    bubs = set.map((x, k) => ({ w: x, k, el: field.children[k], y: ((k * L / set.length + L * .12) % L) - D * .25, fix: set.length > 1 ? k / (set.length - 1) : .4 })); size();
    g.count(i, n, 'mots'); if (!ear) g.live(`Trouve : ${rev ? q.fr : q.en}`); if (!rev) g.say(q.en).then(ok => { if (ear && !ok && !document.hidden && !done && Q[i] === q) { ear = false; ask.lang = 'en'; ask.textContent = q.en; g.note('La voix n’est pas disponible ici : lis le mot.'); } }); g.focus(bubs[0].el);
  }
  const hit = k => { const b = bubs[k], q = Q[i]; if (!b || done || b.el.classList.contains('no')) return;
    if (b.w === q) { done = true; b.el.classList.add('pop'); bubs.forEach(x => { if (x !== b) x.el.classList.add('bye'); }); g.fx('good'); g.burst(b.el); g.mark(q.en, clean1); g.count(i + 1, n, 'mots'); g.note(`<b lang="en">${esc(q.en)}</b> = ${esc(q.fr)}`, 'ok'); if (!ear && (g.lvl >= 2 || H) && i >= n / 2) g.say(q.en); return g.later(next, 1000); }
    clean1 = false; g.fx('tap'); b.el.classList.add('no'); b.el.setAttribute('aria-disabled', 'true'); g.note(`Ici, c’est <b lang="en">${esc(b.w.en)}</b> = ${esc(b.w.fr)}. Cherche encore.`); };
  g.on(g.$('.gm-ask'), 'click', e => { if (e.target.closest('.gm-re') && !done) g.say(Q[i].en); });
  g.on(field, 'pointerdown', e => { const b = e.target.closest('.gm-bub'); if (b && !e.button) { e.preventDefault(); hit(+b.dataset.k); } });
  g.on(field, 'click', e => { const b = e.target.closest('.gm-bub'); if (b) hit(+b.dataset.k); });
  g.on(document, 'keydown', e => { if (/^[1-5]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) hit(e.key - 1); });
  const seg = g.$('.gm-seg'); if (seg) { const set = k => { spd = k; g.$$('.gm-seg button').forEach((x, j) => { x.setAttribute('aria-checked', j === k); x.tabIndex = j === k ? 0 : -1; }); bubs.forEach(place); };
    g.on(seg, 'click', e => { const b = e.target.closest('button'); if (b) set(+b.dataset.s); }); g.on(seg, 'keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: 2, ArrowUp: 2 }[e.key]; if (!d) return; e.preventDefault(); set((spd + d) % 3); g.$$('.gm-seg button')[spd].focus(); }); }
  g.on(window, 'resize', size); g.note('Prends ton temps : une bulle qui sort revient par le bas.'); if (g.calm) g.note('Les bulles restent en place.'); next();
  if (!g.calm) g.loop(dt => { if (!spd) return; t += dt; bubs.forEach(b => { if (b.el.classList.contains('pop')) return; b.y -= SPD[spd] * dt; if (b.y < -D) b.y += h + D; place(b); }); });
}

/* ================= 3. Le train des mots ================= */
const LOCO = `<svg class="gm-loco" viewBox="0 0 96 74" width="96" height="74" aria-hidden="true"><g class="gm-smoke"><circle cx="24" cy="9" r="6"/><circle cx="35" cy="5" r="4.500"/></g><path d="M18 18h14l-2 14H20z" fill="#14204F"/><rect x="15" y="14" width="20" height="6" rx="3" fill="#2E3A7E"/><path d="M12 30h50v28H12a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z" fill="#FF7A6B"/><path d="M12 30h50v7H6.500A8 8 0 0 1 12 30z" fill="#FFA79C"/><path d="M4.500 50H62v8H12a8 8 0 0 1-7.500-8z" fill="#D9503F"/><rect x="58" y="14" width="34" height="44" rx="5" fill="#2F62F5"/><path d="M82 14h5a5 5 0 0 1 5 5v39H82z" fill="#1D45C4"/><rect x="53" y="8" width="43" height="9" rx="4.500" fill="#FFC861"/><rect x="65" y="22" width="16" height="15" rx="3.500" fill="#DCE7FF"/><path d="M68 34l9-12h4v5l-7 10h-6z" fill="#fff"/><circle cx="12" cy="42" r="4.500" fill="#FFF4DE"/><path d="M44 24a7 7 0 0 1 14 0v6H44z" fill="#FFC861"/><path d="M0 62l9-6h83v6z" fill="#14204F"/><g fill="#14204F"><circle cx="20" cy="64" r="9"/><circle cx="43" cy="64" r="9"/><circle cx="76" cy="62" r="12"/></g><g fill="#8FB0FF"><circle cx="20" cy="64" r="4"/><circle cx="43" cy="64" r="4"/><circle cx="76" cy="62" r="5.500"/></g></svg>`;
const HILLS = '<svg class="gm-hills" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="sun" cx="330" cy="34" r="17"/><g class="cl"><rect x="52" y="24" width="62" height="16" rx="8"/><rect x="68" y="14" width="30" height="20" rx="10"/><rect x="206" y="36" width="46" height="12" rx="6"/><rect x="217" y="28" width="22" height="16" rx="8"/></g><path class="h1" d="M0 78c50-30 90-28 140-4s90-34 150-26 80 26 110 18v54H0z"/><path class="h2" d="M0 98c60-24 120-8 180-2s140-26 220-6v30H0z"/><g class="tr"><path d="M44 98l12-30 12 30zM62 102l10-24 10 24zM338 98l11-28 11 28z"/><path class="t2" d="M56 68l12 30H58zM72 78l10 24h-9zM349 70l11 28h-10z"/></g><g><rect x="236" y="66" width="42" height="30" rx="3" class="wa"/><path d="M230 68l27-18 27 18z" fill="#E8614F"/><path d="M257 50l27 18h-13z" fill="#C24A3A"/><rect x="243" y="74" width="9" height="10" rx="2" class="wi"/><rect x="262" y="74" width="9" height="10" rx="2" class="wi"/></g></svg>';
function train(g) {
  const cut = s => s.replace(/[.!?…]+$/, '').trim().split(/\s+/);
  const all = (g.o.sents || []).filter(s => s && s.en && s.fr), good = all.filter(s => { const n = cut(s.en).length; return n >= 3 && n <= 9; });
  const H = g.hard, S = shuffle(good.length ? good : all).sort((a, b) => H ? cut(b.en).length - cut(a.en).length : 0).slice(0, 4), log = [], SMALL = /^(the|a|an|to|not|very|really|so|too|now|today|and|but|that|this|my|your|his|her|our|their)$/i; let ear = H === 2 && g.voice, N = 0, i = -1, tk, line, tries, helped, busy, ways;
  g.root.innerHTML = frame(ear ? 'Écoute, puis accroche les wagons dans l’ordre.' : 'Accroche les wagons dans l’ordre. Touche-les ou glisse-les.', `<p class="gm-say"></p><div class="gm-land">${HILLS}<div class="gm-rail" role="group" aria-label="Ton train"></div><div class="gm-quai" role="group" aria-label="Wagons sur le quai"></div></div>`, tool('help', 'hand', 'Accroche le suivant'));
  const rail = g.$('.gm-rail'), quai = g.$('.gm-quai'), gap = document.createElement('i'); gap.className = 'gm-gap';
  const cars = () => tk.map(x => x.el), free = x => !line.includes(x);
  const draw = () => { const act = document.activeElement; flip(g, cars(), () => { line.forEach(x => rail.appendChild(x.el)); tk.forEach(x => { x.slot.classList.toggle('empty', !free(x)); if (free(x)) x.slot.appendChild(x.el); x.el.setAttribute('aria-label', x.w + (free(x) ? ', sur le quai' : `, wagon ${line.indexOf(x) + 1} du train`)); }); }); if (g.kb && cars().includes(act)) act.focus({ preventScroll: true }); };
  const pre = () => Math.max(...ways.map(v => { let k = 0; while (k < line.length && line[k].w === v[k]) k++; return k; }));
  const best = () => ways.slice().sort((a, b) => { const f = v => { let k = 0; while (k < line.length && line[k].w === v[k]) k++; return k; }; return f(b) - f(a); })[0];
  function next() {
    i++; if (i >= S.length) return g.finish(200, { sents: log });
    const s = S[i], a = cut(s.en), key = v => v.map(low).sort().join(' '); tries = 0; helped = busy = false; line = [];
    ways = [a, ...(s.alt || []).map(cut).filter(v => key(v) === key(a)).map(v => { const p = a.slice(); return v.map(x => p.splice(p.findIndex(y => low(y) === low(x)), 1)[0]); })];
    N = a.length; const trap = H ? shuffle([...new Set(all.filter(x => x !== s).flatMap(x => cut(x.en).slice(1)))].filter(w => /^[a-z']+$/.test(w) && !SMALL.test(w) && !a.some(y => low(y) === w))).slice(0, H) : [];
    let o = a.map((w, k) => ({ w, k })).concat(trap.map((w, k) => ({ w, k: N + k }))); for (let z = 0; z < 8; z++) { o = shuffle(o); if (o.some((x, k) => x.w !== a[k])) break; }
    rail.innerHTML = LOCO; quai.innerHTML = ''; const sy = g.$('.gm-say'); sy.textContent = ear ? '' : s.fr; if (ear) { sy.innerHTML = `<button type="button" class="gm-re">${icon(IC.sound, 24)} Réécouter la phrase</button>`; g.later(() => g.say(s.en).then(ok => { if (!ok && !document.hidden && S[i] === s) { ear = false; sy.textContent = s.fr; } }), 300); } if (trap.length) g.note(trap.length > 1 ? 'Attention : deux wagons sont en trop.' : 'Attention : un wagon est en trop.');
    tk = o.map(x => { const el = document.createElement('button'), slot = document.createElement('span'); el.type = 'button'; el.lang = 'en'; el.className = 'gm-car c' + x.k * 3 % 4; el.textContent = x.w; slot.className = 'gm-slot'; quai.appendChild(slot); slot.appendChild(el); slot.style.width = Math.ceil(el.offsetWidth) + 'px'; const c = { w: x.w, el, slot }; el.gm = c; return c; });
    draw(); g.count(i, S.length, 'phrases'); if (!ear) g.live(s.fr); if (!g.calm && i) rail.animate([{ transform: 'translateX(110%)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' }); g.focus(tk[0].el);
  }
  const lock = () => line.forEach((x, k) => x.el.classList.toggle('set', k < x.max));
  function check() {
    if (line.length < N) return; const p = pre(), s = S[i];
    if (p === N) { busy = true; const ok = !tries && !helped; if (ok) g.ok++; else g.ko++; log.push([s.en, ok]); g.fx('good'); g.count(i + 1, S.length, 'phrases'); line.forEach(x => x.el.classList.add('set')); g.note(`<b lang="en">${esc(s.en)}</b>${ear ? `<br>${esc(s.fr)}` : ''}`, 'ok'); g.say(s.en);
      rail.classList.add('go'); if (!g.calm) g.later(() => rail.animate([{ transform: 'none' }, { transform: 'translateX(-115%)' }], { duration: 900, easing: 'cubic-bezier(.7,0,.84,0)', fill: 'forwards' }).finished.catch(() => {}), 1500);
      return g.later(() => { rail.getAnimations && rail.getAnimations().forEach(a => a.cancel()); rail.classList.remove('go'); g.note(''); next(); }, 2500); }
    tries++; g.fx('tap'); busy = true; g.note(p ? `Le début est bon. Replace la suite.` : `Pas encore. Le premier wagon est <b lang="en">${esc(best()[0])}</b>.`);
    g.later(() => { line.forEach((x, k) => { x.max = k < p ? 99 : 0; }); lock(); line = line.slice(0, p); busy = false; draw(); }, 900);
  }
  const put = (x, at) => { if (busy) return; line = line.filter(y => y !== x); if (at != null) line.splice(Math.min(at, line.length), 0, x); x.el.classList.remove('set'); g.fx('tap'); draw(); check(); };
  g.on(g.root, 'click', e => { if (e.target.closest('.gm-re') && !busy) { g.say(S[i].en); return; } const c = e.target.closest('.gm-car'); if (c) { if (!g.dragged) put(c.gm, free(c.gm) ? line.length : null); return; }
    if (e.target.closest('[data-t=help]') && !busy && tk) { const p = pre(), v = best(); helped = true; line = line.slice(0, p); const x = tk.find(y => free(y) && y.w === v[p]); if (x) { line.push(x); g.fx('tap'); draw(); line.forEach(y => y.el.classList.add('set')); g.live(x.w + ' accroché'); check(); } } });
  g.on(g.root, 'keydown', e => { const c = e.target.closest('.gm-car'); if (!c || busy) return; const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d) return; e.preventDefault(); const x = c.gm, k = line.indexOf(x);
    if (k < 0) { const q = tk.filter(free), n = q[q.indexOf(x) + d]; if (n) n.el.focus(); } else if (k + d >= 0 && k + d < line.length) put(x, k + d); });
  const spot = e => { const r = rail.getBoundingClientRect(); if (e.clientY > r.bottom + 14 || e.clientY < r.top - 60) return -1; const o = Array.from(rail.querySelectorAll('.gm-car:not(.lift)')); let k = 0; for (const n of o) { const b = n.getBoundingClientRect(); if (e.clientY > b.bottom + 6 || (e.clientY > b.top - 6 && e.clientX > b.left + b.width / 2)) k++; else break; } return k; };
  drag(g, g.$('.gm-land'), '.gm-car', {
    start: n => { if (busy) return false; n.classList.add('lift'); g.fx('tap'); },
    move: (n, e, dx, dy) => { n.style.transform = `translate(${dx}px,${dy}px) rotate(-3deg)`; const k = spot(e); rail.classList.toggle('over', k >= 0); if (k !== gap.k) { gap.k = k; gap.remove(); if (k >= 0) { const o = rail.querySelectorAll('.gm-car:not(.lift)'); if (n.parentNode !== rail) rail.insertBefore(gap, o[k] || null); } } },
    end: (n, e, off) => { gap.remove(); gap.k = null; rail.classList.remove('over'); const k = off ? (free(n.gm) ? -1 : line.indexOf(n.gm)) : spot(e); if (n.gm) { const r = () => { n.classList.remove('lift'); }; put(n.gm, k < 0 ? null : k); r(); n.style.transform = ''; } }
  });
  next();
}

/* ================= 4. Mot mystère ================= */
const SHOW = `<svg class="gm-show" viewBox="0 0 400 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="b0" d="M0 0h400v360H0z"/><path class="b1" d="M150 0h100l110 360H40z"/><path d="M0 0h74c6 90-14 190-52 262L0 292z" fill="#5A32D0"/><path d="M0 0h22c4 90-4 190-22 260zM40 0h16c4 80-6 160-30 228 12-74 18-150 14-228z" fill="#7A4DFF"/><path d="M400 0h-74c-6 90 14 190 52 262l22 30z" fill="#4A27B4"/><path d="M400 0h-20c-4 90 4 180 20 250zM358 0h-16c-4 80 6 160 30 228-12-74-18-150-14-228z" fill="#6A3DF0"/><path d="M0 0h400v18c-16 14-34 14-50 0-16 14-34 14-50 0-16 14-34 14-50 0-16 14-34 14-50 0-16 14-34 14-50 0-16 14-34 14-50 0-16 14-34 14-50 0C34 32 16 32 0 18z" fill="#8E66FF"/><path class="b2" d="M0 318c90-20 310-20 400 0v42H0z"/></svg>`;
const CLOTH = '<svg class="gm-cloth" viewBox="0 0 120 110" aria-hidden="true"><path d="M60 8c26 0 34 22 38 46 3 18 8 30 14 42-10 8-16-4-24 0s-14 10-22 2-14 8-22 2-12-8-20-4-12 4-16-2c8-12 10-24 13-40C25 30 34 8 60 8z" fill="#FF7A6B"/><path d="M60 8c26 0 34 22 38 46 3 18 8 30 14 42-10 8-16-4-24 0-4-32-8-66-28-88z" fill="#D9503F"/><path d="M42 20c-10 12-12 30-16 50 10-12 12-32 16-50z" fill="#FFA79C"/><path d="M62 30c2 24 0 48-4 66M80 40c4 18 6 36 8 54" stroke="#C24A3A" stroke-width="3" stroke-linecap="round" fill="none"/></svg>';
function mystere(g) {
  const L = w => bare(w.en).replace(/[^a-z]/gi, ''), can = g.words.filter(w => /^[a-z' -]+$/i.test(w.en) && L(w).length >= 3 && L(w).length <= 14);
  const H = g.hard; let ear = H === 2 && g.voice;
  const W = shuffle(can).sort((a, b) => (L(a).length > 9) - (L(b).length > 9) || (H ? L(b).length - L(a).length : 0)).slice(0, H ? 5 : 4).sort((a, b) => L(a).length - L(b).length);
  let i = -1, w, sol, slots, toks, bad, aid, busy, sense, seq = [];
  g.root.innerHTML = frame('Trouve le mot anglais caché. Relie les lettres ou touche-les.', `<div class="gm-stage">${SHOW}<p class="gm-clue"></p><div class="gm-word" role="group" aria-label="Lettres trouvées"></div><div class="gm-ring" role="group" aria-label="Lettres à choisir"></div></div>`, tool('sense', 'book', 'Le sens') + tool('hear', 'sound', 'Écouter') + tool('letter', 'hand', 'Une lettre'));
  const ring = g.$('.gm-ring'), wordEl = g.$('.gm-word');
  const sentence = x => { const b = bare(x.en).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), r = new RegExp('(^|[^a-z])' + b + '(?![a-z])', 'i'); const s = (g.o.sents || []).find(s => s && s.en && r.test(s.en)); return s ? esc(s.en.replace(r, '$1____')) : ''; };
  const wire = () => { const p = seq.map(k => toks[k]).filter(t => t.at != null).map(t => `${t.x},${t.y}`).join(' '); g.$('.gm-ring polyline').setAttribute('points', p); };
  const draw = () => { slots.forEach((s, k) => { const b = wordEl.querySelector(`[data-p="${k}"]`); b.textContent = s.c || ''; b.className = 'gm-let' + (s.c ? ' in' : '') + (s.set ? ' set' : ''); b.disabled = !s.c || s.set; b.setAttribute('aria-label', s.set ? `Lettre ${k + 1} : ${s.c}, juste` : s.c ? `Lettre ${k + 1} : ${s.c}. Enlever` : `Lettre ${k + 1}, vide`); }); toks.forEach(t => { t.el.classList.toggle('used', t.at != null); t.el.setAttribute('aria-pressed', t.at != null); }); wire(); };
  const add = k => { const t = toks[k], e = slots.findIndex(s => !s.c); if (busy || !t || t.at != null || e < 0) return; t.at = e; slots[e].c = t.c; slots[e].t = k; seq.push(k); g.fx('tap'); draw(); if (slots.every(s => s.c)) test(); };
  const del = p => { const s = slots[p]; if (busy || !s || !s.c || s.set) return; const t = toks[s.t]; t.at = null; seq = seq.filter(x => x !== s.t); s.c = ''; s.t = null; g.fx('tap'); draw(); };
  function test() {
    busy = true; const good = slots.map((s, k) => s.c === sol[k]);
    if (good.every(Boolean)) { slots.forEach(s => { s.set = true; }); g.later(() => { draw(); g.mark(w.en, !aid && bad < 2); g.fx('good'); g.say(w.en); ring.classList.add('won'); g.burst(ring); g.count(i + 1, W.length, 'mots'); g.note(`<b lang="en">${esc(w.en)}</b> = ${esc(w.fr)}`, 'ok'); g.later(next, 2300); }, 200); return; }
    bad++; const n = good.filter(Boolean).length; g.note(n ? `${n > 1 ? n + ' lettres sont bien placées' : 'Une lettre est bien placée'}. Je les garde.`.replace('Une lettre est bien placée. Je les garde', 'Une lettre est bien placée. Je la garde') : 'Pas encore. Change l’ordre des lettres.');
    g.later(() => { slots.forEach((s, k) => { if (good[k]) s.set = true; else if (!s.set) { toks[s.t].at = null; s.c = ''; s.t = null; } }); seq = []; busy = false; draw(); }, 750);
  }
  const clue = () => { if (ear) { g.$('.gm-clue').innerHTML = '<span>Écoute, puis écris le mot.</span>'; return; } const s = sentence(w); if (!s) sense = true; g.$('.gm-clue').innerHTML = (sense ? `<span>${esc(w.fr)}</span>` : '') + (s ? `<span lang="en" class="${sense ? 'sm' : ''}">${s}</span>` : ''); g.$('[data-t=sense]').disabled = sense; };
  function next() {
    i++; if (i >= W.length) return g.finish(100); w = W[i]; sol = low(L(w)).split(''); bad = 0; aid = busy = sense = false; seq = []; slots = sol.map(() => ({ c: '', set: false, t: null }));
    let p = 0; const to = /^to /i.test(w.en); wordEl.innerHTML = (to ? '<span class="gm-fix">to</span>' : '') + bare(w.en).split(/(?=[ ])| /).filter(x => x.trim()).map(part => `<span class="gm-part">${part.split('').map(c => /[a-z]/i.test(c) ? `<button type="button" class="gm-let" data-p="${p++}"></button>` : `<span class="gm-fix">${esc(c)}</span>`).join('')}</span>`).join('');
    wordEl.style.setProperty('--n', Math.max(...bare(w.en).split(' ').map(x => x.length)));
    const extra = H ? Math.max(0, Math.min(H + 2, 12 - sol.length)) : sol.length <= 6 ? 2 : sol.length <= 9 ? 1 : 0, dec = shuffle('aeioutnrslpmdc'.split('').filter(c => !sol.includes(c))).slice(0, extra), cs = shuffle(sol.concat(dec)), R = Math.max(88, cs.length * 51 / 6.283), C = R + 25;
    ring.className = 'gm-ring'; ring.style.width = ring.style.height = 2 * C + 'px';
    ring.innerHTML = `<svg class="gm-wire" viewBox="0 0 ${2 * C} ${2 * C}" aria-hidden="true"><polyline points=""/></svg><div class="gm-prize" aria-hidden="true"><span class="gm-in">${w.em ? `<i>${w.em}</i>` : `<b style="font-size:${fit(w.fr, 96, 20)}px">${esc(w.fr)}</b>`}</span>${CLOTH}</div>` + cs.map((c, k) => `<button type="button" class="gm-tok" data-k="${k}" aria-label="${c}">${c}</button>`).join('');
    toks = cs.map((c, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / cs.length, x = C + R * Math.cos(a), y = C + R * Math.sin(a), el = ring.querySelector(`[data-k="${k}"]`); el.style.left = x + 'px'; el.style.top = y + 'px'; return { c, el, x, y, at: null }; });
    clue(); draw(); g.$('[data-t=letter]').disabled = false; g.count(i, W.length, 'mots'); g.note(`${plur(sol.length, 'lettre')}${extra ? `, et ${['', 'une lettre', 'deux lettres', 'trois lettres', 'quatre lettres'][extra]} en trop` : ''}.${ear ? '' : ' Les indices sont gratuits.'}`); if (ear) g.later(() => { const me = w; g.say(w.en).then(ok => { if (!ok && !document.hidden && w === me) { ear = false; sense = true; g.$('.gm-prize').classList.remove('gm-hid'); clue(); } }); }, 300); g.focus(toks[0].el);
  }
  g.on(g.root, 'click', e => { const t = e.target.closest('.gm-tok'), s = e.target.closest('.gm-let'), b = e.target.closest('[data-t]'); if (t) { if (g.dragged) return; const k = +t.dataset.k; if (toks[k].at != null) del(toks[k].at); else add(k); return; } if (s) return del(+s.dataset.p); if (!b || busy) return;
    if (b.dataset.t === 'sense') { sense = true; clue(); } if (b.dataset.t === 'hear') g.say(w.en, { slow: H < 2 });
    if (b.dataset.t === 'letter') { aid = true; const p = slots.findIndex((x, k) => x.c !== sol[k]); if (p < 0) return; if (slots[p].c) del(p); let k = toks.findIndex(x => x.at == null && x.c === sol[p]); if (k < 0) { const q = slots.findIndex((x, j) => !x.set && x.c === sol[p] && sol[j] !== x.c); k = slots[q].t; del(q); } toks[k].at = p; slots[p] = { c: sol[p], set: true, t: k }; g.live('Lettre ' + sol[p]); g.fx('tap'); draw(); if (slots.every(x => x.c)) test(); } });
  if (!g.voice) g.$('[data-t=hear]').hidden = true; if (ear) g.$('[data-t=sense]').hidden = true;
  g.on(document, 'keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || !toks) return; if (e.key === 'Backspace') { e.preventDefault(); for (let k = slots.length - 1; k >= 0; k--) if (slots[k].c && !slots[k].set) return del(k); } else if (/^[a-z]$/i.test(e.key)) add(toks.findIndex(t => t.at == null && t.c === low(e.key))); });
  // Tracer : le doigt passe d'une lettre à l'autre.
  const over = e => { const n = document.elementFromPoint(e.clientX, e.clientY), t = n && n.closest && n.closest('.gm-tok'); if (t && ring.contains(t)) add(+t.dataset.k); };
  drag(g, ring, '.gm-tok', { start: n => { if (busy) return false; add(+n.dataset.k); }, move: (n, e) => over(e), end: () => {} });
  next();
}

/* ================= 5. Bonne oreille ================= */
const HOMO = 'meat meet|sea see|two to too|their there|hear here|buy by bye|write right|son sun|week weak|hour our|one won|four for|eight ate|know no|new knew|piece peace|flour flower|wear where|whole hole|mail male|plane plain|break brake|wait weight|red read|blue blew|sale sail|cent sent scent|tail tale|road rode|night knight|pair pear|steel steal|which witch|weather whether|wood would|board bored|allowed aloud|stairs stares|sell cell|sight site|check cheque|tyre tire|through threw|heal heel|role roll|aisle isle|root route|bean been|fair fare|hi high|court caught|source sauce|law lore|not knot|week weak|be bee|i eye|hair hare|bare bear|dear deer|great grate|made maid|main mane|pause paws|principal principle|poor pour paw|rain reign|sum some|toe tow|waist waste|wine whine|current currant|draft draught|cue queue|key quay|licence license|practice practise|stationary stationery'.split('|').map(x => x.split(' '));
const NEAR = 'ship sheep live leave work walk want won\'t hat hot hut cut cat cup cap cold called bird bed bad bag back bath path thin thing think sink three tree free tired third thirty thirteen dirty hungry angry happy heavy ready red late light right night eight milk meal meat mill fish dish wish finish cheese choose chose chair cheap chip sugar shower soup soap shop job jug jump boss bus box boat both bread breath break brake bridge bring brown house horse home hope kitchen chicken kettle cattle glass class glove globe door floor four food foot book boot key tea tree tool pull pump pomp desk disk dust clean clear close clothes cloud crowd tank thank train rain rail road load room broom window winter water waiter letter litter better butter bitter leg lake lock luck look morning meeting mating mask task test text taste waste waist wrist list last lost lunch launch bench beach peach teach touch watch wash match march market pocket ticket jacket packet car card cart heart hand hard bank thank valve wolf volt pipe pepper paper leak lick leader ladder safe save sleep slip step stop start street sweet weather leather feather mother brother station nation holiday today yesterday office coffee'.split(' ');
const dist = (a, b) => { const m = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = m[0]; m[0] = i; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return m[b.length]; };
const same = (a, b) => { a = low(bare(a)); b = low(bare(b)); return a === b || HOMO.some(h => h.includes(a) && h.includes(b)); };
const RADIO = '<svg class="gm-radio" viewBox="0 0 280 170" aria-hidden="true"><path d="M206 46L250 6" stroke="#8C97C9" stroke-width="5" stroke-linecap="round"/><circle cx="251" cy="6" r="5" fill="#FF7A6B"/><rect x="34" y="150" width="34" height="14" rx="6" fill="#14204F"/><rect x="212" y="150" width="34" height="14" rx="6" fill="#14204F"/><rect x="14" y="40" width="252" height="116" rx="28" fill="#FFC861"/><path d="M238 40a28 28 0 0 1 28 28v60a28 28 0 0 1-28 28H42a28 28 0 0 1-26-18c10 6 18 6 30 6h170c20 0 30-10 30-30V68c0-12-2-20-8-28z" fill="#E8A62E"/><path d="M42 48h120" stroke="#FFE3A6" stroke-width="6" stroke-linecap="round"/><circle cx="84" cy="100" r="44" fill="#14204F"/><circle cx="84" cy="100" r="37" fill="#2E3A7E"/><rect x="146" y="62" width="98" height="34" rx="9" fill="#FFF4DE"/><path d="M156 86v-8M168 86v-12M180 86v-8M192 86v-12M204 86v-8M216 86v-12M228 86v-8" stroke="#8A6A2A" stroke-width="2.500" stroke-linecap="round"/><path class="gm-needle" d="M176 66v26" stroke="#E8614F" stroke-width="4" stroke-linecap="round"/><circle cx="166" cy="122" r="14" fill="#14204F"/><circle cx="162" cy="118" r="4" fill="#4C5CB0"/><circle cx="222" cy="122" r="14" fill="#14204F"/><circle cx="218" cy="118" r="4" fill="#4C5CB0"/></svg>';
function oreille(g) {
  const W = shuffle(g.words).slice(0, 9), ems = [...new Set(g.words.map(w => w.em).filter(Boolean))]; let i = -1, w, ops, img, voice = !!(window.Sound && Sound.canSpeak), clean1, busy, turn = 0, left = 9; const H = g.hard;
  const pool = [...new Set([...g.words.map(x => bare(x.en)), ...(window.Pron && Pron.LIST ? Pron.LIST.flatMap(p => p.pairs.flatMap(q => [q[0], q[1]])).filter(x => /^[a-z']+$/.test(x)) : []), ...NEAR])];
  g.root.innerHTML = frame('', `<div class="gm-hifi"><button type="button" class="gm-play">${RADIO}<span class="gm-hp" aria-hidden="true">${icon(IC.sound, 34)}</span><span class="gm-waves" aria-hidden="true"><i></i><i></i><i></i></span><span class="sr">Réécouter le mot</span></button></div><p class="gm-say" hidden></p><div class="gm-picks" role="group" aria-label="Réponses"></div>`, H === 2 ? '' : tool('slow', 'slow', 'Plus lentement'));
  const play = slow => { if (!voice) return; if (H === 2) { if (left <= 0) { g.note('Plus d’écoute pour ce mot. Fie-toi à ta mémoire.'); return; } left--; slow = false; } const me = ++turn, r = g.$('.gm-hifi'); r.classList.add('on'); g.say(bare(w.en), { slow }).then(ok => { if (me !== turn || g.over) return; r.classList.remove('on'); if (!ok && !document.hidden) mute(); }); };
  const intro = () => { g.$('.gm-how').textContent = voice ? 'Écoute le mot, puis touche ce que tu entends.' : 'Choisis le bon mot anglais.'; g.root.classList.toggle('mute', !voice); const ft = g.$('.gm-foot'); if (ft) ft.hidden = !voice; };
  // Pas de voix ici : on le dit, et le jeu continue avec les yeux.
  const mute = () => { voice = false; intro(); setup(); g.note('La voix n’est pas disponible ici. On joue avec les yeux : attention, les mots se ressemblent.'); };
  const near = x => { const a = low(bare(x.en)); const c = pool.filter(p => !same(p, x.en)).map(p => { const b = low(bare(p)); return { p: b, s: dist(a, b) / Math.max(a.length, b.length) + (a[0] === b[0] ? 0 : .12) + Math.random() * .08 }; }).sort((m, n) => m.s - n.s); const out = []; for (const { p } of c) { if (out.length === (H === 2 ? 5 : 3)) break; if (!out.some(o => same(o, p))) out.push(p); } return out; };
  function setup() {
    img = !H && voice && w.em && ems.length >= 4 && i % 2 === 0; const fake = img ? shuffle(g.words.filter(x => x.em && x.em !== w.em)).filter((x, k, a) => a.findIndex(y => y.em === x.em) === k).slice(0, 3) : near(w);
    ops = shuffle([{ ok: true, w: img ? w : { en: bare(w.en), fr: w.fr } }, ...fake.map(x => ({ w: img ? x : { en: x } }))]); clean1 = true; busy = false;
    const say = g.$('.gm-say'); say.hidden = voice; say.textContent = w.fr;
    g.$('.gm-picks').innerHTML = ops.map((o, k) => `<button type="button" class="gm-pick${img ? ' img' : ''}" data-k="${k}" ${img ? `aria-label="${esc(o.w.fr)}"` : 'lang="en"'}>${img ? `<i aria-hidden="true">${o.w.em}</i>` : `<b style="font-size:${fit(o.w.en, 120, 22, 14)}px">${esc(o.w.en)}</b>`}</button>`).join('');
  }
  function next() { i++; if (i >= W.length) return g.finish(100); w = W[i]; left = 2; setup(); g.count(i, W.length, 'mots'); g.$('.gm-hifi').style.setProperty('--tune', (i % 5) * 13 - 18 + 'px'); play(); g.focus(g.$('.gm-pick')); }
  const pick = k => { const o = ops && ops[k], n = g.$$('.gm-pick')[k]; if (!o || busy || n.disabled) return;
    if (o.ok) { busy = true; n.classList.add('ok'); g.$$('.gm-pick').forEach(x => { if (x !== n) x.classList.add('off'); }); g.fx('good'); g.burst(n); g.mark(w.en, clean1); g.count(i + 1, W.length, 'mots'); g.note(`<b lang="en">${esc(w.en)}</b> = ${esc(w.fr)}`, 'ok'); return g.later(next, 1300); }
    clean1 = false; n.disabled = true; g.fx('tap'); if (g.kb) { const f = g.$('.gm-pick:not(:disabled)'); if (f) f.focus(); } g.note(voice ? (img ? `Ici, c’est ${esc(o.w.fr)}. Réécoute.` : `Pas <b lang="en">${esc(o.w.en)}</b>. ${H === 2 ? 'Cherche encore.' : 'Réécoute bien.'}`) : `Pas <b lang="en">${esc(o.w.en)}</b>. Regarde bien les lettres.`); if (H < 2) g.later(() => play(true), 450); };
  g.on(g.root, 'click', e => { const p = e.target.closest('.gm-pick'); if (p) return pick(+p.dataset.k); if (e.target.closest('.gm-play')) play(); if (e.target.closest('[data-t=slow]')) play(true); });
  g.on(document, 'keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (/^[1-6]$/.test(e.key)) pick(e.key - 1); else if (low(e.key) === 'r') play(); });
  intro(); g.note(voice ? H === 2 ? 'Deux écoutes par mot, et des mots qui se ressemblent.' : 'Tu peux réécouter autant que tu veux.' : 'La voix n’est pas disponible ici. On joue avec les yeux : attention, les mots se ressemblent.'); next();
}

/* ================= 6. Branche vite ================= */
const WIRES = ['#FF7A6B', '#FFC861', '#23D791', '#8FB0FF', '#C08BFF'];
function chrono(g) {
  const H = g.hard, TOT = [60, 45, 35][H], W = shuffle(g.words), per = Math.min(5, W.length), max = Math.max(per, Math.min(24, W.length * 2)); let queue = [], prev = [], set, R, sel, links, done = 0, time = TOT, run = false, free = false, tmp = null, wrong, busy = false;
  g.root.innerHTML = frame('Relie chaque mot à sa traduction.', `<div class="gm-clock"><span class="gm-batt" aria-hidden="true"><i></i></span><b class="gm-sec"></b>${H === 2 ? '' : '<button type="button" class="gm-off" data-t="free">Sans chrono</button>'}</div><div class="gm-board"><svg class="gm-cables" aria-hidden="true"></svg><div class="gm-colL" role="group" aria-label="Anglais"></div><div class="gm-colR" role="group" aria-label="Français"></div></div>`);
  const board = g.$('.gm-board'), svg = g.$('.gm-cables');
  const clock = () => { const s = Math.ceil(time); g.$('.gm-sec').textContent = free ? 'À ton rythme' : time > 0 ? s + ' s' : 'Finis tranquille'; g.$('.gm-batt').style.setProperty('--v', free ? 1 : Math.max(0, time / TOT)); g.root.classList.toggle('low', !free && time <= 10); };
  const jack = n => { const j = n.querySelector('.gm-jack').getBoundingClientRect(), b = svg.getBoundingClientRect(); return [j.left + j.width / 2 - b.left, j.top + j.height / 2 - b.top]; };
  const path = (a, b) => { const sag = 14 + Math.abs(a[0] - b[0]) * .12, m = (a[0] + b[0]) / 2; return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}C${m.toFixed(1)} ${(a[1] + sag).toFixed(1)} ${m.toFixed(1)} ${(b[1] + sag).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; };
  const cable = (d, c, x) => `<path class="u ${x || ''}" d="${d}"/><path class="w ${x || ''}" d="${d}" style="stroke:${c}"/>`;
  const draw = () => { svg.innerHTML = links.map(l => cable(path(jack(l.a), jack(l.b)), l.c, l.bad ? 'bad' : '')).join('') + (tmp ? cable(path(tmp.a, tmp.b), WIRES[done % 5]) : ''); };
  const items = () => g.$$('.gm-plug');
  function next() {
    if (done >= max || (time <= 0 && !free && done) || (free && done >= Math.min(max, per * 3))) return g.finish(300);
    if (queue.length < per) { const q = shuffle(W.filter(x => !queue.includes(x))); queue.push(...q.filter(x => !prev.includes(x)), ...q.filter(x => prev.includes(x))); } set = prev = queue.splice(0, per); R = shuffle(set.map((_, k) => k)); links = []; sel = null; tmp = null; wrong = new Set(); busy = false;
    const tw = (board.clientWidth - (board.clientWidth < 330 ? 148 : 170)) / 2, side = (o, en) => o.map(k => { const w = set[k], t = en ? w.en : w.fr; return `<button type="button" class="gm-plug" data-k="${k}" data-s="${en ? 'L' : 'R'}" aria-pressed="false" lang="${en ? 'en' : 'fr'}">${en ? '' : '<span class="gm-jack"></span>'}<b style="font-size:${fit(t, tw, 17.500, 10.5)}px">${esc(t)}</b>${en ? '<span class="gm-jack"></span>' : ''}</button>`; }).join('');
    g.$('.gm-colL').innerHTML = side(set.map((_, k) => k), true); g.$('.gm-colR').innerHTML = side(R, false); draw(); g.focus(g.$('.gm-plug')); cnt();
  }
  const cnt = () => { g.$('.gm-count').innerHTML = `<b>${done}</b> <span>relié${done > 1 ? 's' : ''}</span>`; };
  const choose = n => { items().forEach(x => { x.classList.toggle('sel', x === n); x.setAttribute('aria-pressed', x === n || x.classList.contains('ok')); }); sel = n; };
  function link(a, b) {
    if (a.dataset.s === 'R') [a, b] = [b, a]; const k = +a.dataset.k, w = set[k], l = { a, b, c: WIRES[done % 5] }; run = true; choose(null); tmp = null;
    if (a.dataset.k === b.dataset.k) { links.push(l); [a, b].forEach(x => { x.classList.add('ok'); x.disabled = true; x.style.setProperty('--w', l.c); }); done++; g.mark(w.en, !wrong.has(k)); g.fx('good'); cnt(); g.note(`<b lang="en">${esc(w.en)}</b> = ${esc(w.fr)}`, 'ok'); draw(); if (g.kb) { const f = g.$('.gm-colL .gm-plug:not(:disabled)'); if (f) f.focus(); }
      if (links.filter(x => !x.bad).length === set.length) { busy = true; g.later(next, 650); } return; }
    wrong.add(k); if (H === 2) time = Math.max(0, time - 3); l.bad = true; links.push(l); draw(); g.fx('tap'); g.note(`Ce câble ne va pas là. <b>${esc(set[b.dataset.k].fr)}</b> = <span lang="en">${esc(set[b.dataset.k].en)}</span>.`); g.later(() => { links = links.filter(x => x !== l); draw(); }, 650);
    wrong.add(+b.dataset.k);
  }
  const tap = n => { if (busy) return; if (!sel || sel.dataset.s === n.dataset.s) { choose(sel === n ? null : n); g.fx('tap'); } else link(sel, n); };
  g.on(board, 'click', e => { const n = e.target.closest('.gm-plug'); if (n && !g.dragged && !n.disabled) tap(n); });
  g.on(board, 'keydown', e => { const n = e.target.closest('.gm-plug'), d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!n) return; const col = x => g.$$(`.gm-col${x} .gm-plug:not(:disabled)`), mine = col(n.dataset.s), k = mine.indexOf(n); if (d) { e.preventDefault(); const f = mine[(k + d + mine.length) % mine.length]; if (f) f.focus(); } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const o = col(e.key === 'ArrowRight' ? 'R' : 'L'); const f = o[Math.min(Math.max(k, 0), o.length - 1)]; if (f) f.focus(); } });
  drag(g, board, '.gm-plug', {
    start: n => { if (busy) return false; run = true; choose(n); },
    move: (n, e) => { const b = svg.getBoundingClientRect(); tmp = { a: jack(n), b: [e.clientX - b.left, e.clientY - b.top] }; const t = document.elementFromPoint(e.clientX, e.clientY), o = t && t.closest && t.closest('.gm-plug'); items().forEach(x => x.classList.toggle('aim', x === o && x.dataset.s !== n.dataset.s && !x.disabled)); draw(); },
    end: (n, e, off) => { items().forEach(x => x.classList.remove('aim')); tmp = null; const t = !off && document.elementFromPoint(e.clientX, e.clientY), o = t && t.closest && t.closest('.gm-plug'); if (o && board.contains(o) && !o.disabled && o.dataset.s !== n.dataset.s) link(n, o); else { choose(null); draw(); } }
  });
  g.on(g.root, 'click', e => { const b = e.target.closest('[data-t=free]'); if (!b) return; free = !free; b.textContent = free ? 'Avec chrono' : 'Sans chrono'; clock(); if (g.kb) b.focus(); });
  g.on(window, 'resize', draw); if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!g.over && links) draw(); }); ro.observe(board); }
  let last = performance.now(); (function tick() { const n = performance.now(), dt = (n - last) / 1000; last = n; if (run && !free && time > 0 && !document.hidden && !busy) { time -= Math.min(dt, .5); if (time <= 0) { time = 0; g.live('Temps écoulé'); g.note('Temps écoulé. Finis ces câbles tranquillement, rien n’est perdu.'); } } clock(); g.later(tick, 200); })();
  g.note('Glisse un câble, ou touche les deux mots. Le chrono part quand tu commences.' + (H === 2 ? ' Une erreur coûte 3 secondes.' : '')); next();
}

/* ---------- Vignettes pour l'écran d'accueil des jeux (120 × 90) ---------- */
const ART = {
  memory: '<rect width="120" height="90" rx="18" fill="#2F62F5"/><path d="M0 62c40-14 80 8 120-8v18a18 18 0 0 1-18 18H18A18 18 0 0 1 0 72z" fill="#1D45C4"/><g transform="rotate(-9 42 46)"><rect x="20" y="16" width="42" height="58" rx="9" fill="#141C4A"/><rect x="24" y="20" width="34" height="50" rx="6" fill="#26347F"/><g transform="translate(20 22) scale(.7)">' + DROP + '</g></g><g transform="rotate(8 80 46)"><rect x="60" y="18" width="42" height="58" rx="9" fill="#E9D9B4"/><rect x="58" y="16" width="42" height="58" rx="9" fill="#FFF4DE"/><path d="M79 34c-5-8-15-3-13 5 1 6 8 10 13 15 5-5 12-9 13-15 2-8-8-13-13-5z" fill="#FF7A6B"/><path d="M79 34c5-8 15-3 13 5-1 6-8 10-13 15 5-8 8-13 0-20z" fill="#D9503F"/></g>',
  bulles: '<rect width="120" height="90" rx="18" fill="#1B8FC4"/><path d="M0 40c30-12 60 8 120-6v38a18 18 0 0 1-18 18H18A18 18 0 0 1 0 72z" fill="#14709E"/><path d="M14 90c-6-16 6-22 0-38 12 12 6 24 10 38z" fill="#17B877"/><circle cx="50" cy="38" r="22" fill="#BFE9FA"/><path d="M72 38a22 22 0 0 1-40 13c18 6 34-4 34-28 4 4 6 9 6 15z" fill="#8CCFEA"/><ellipse cx="42" cy="28" rx="7" ry="4.500" fill="#fff" transform="rotate(-32 42 28)"/><circle cx="90" cy="56" r="14" fill="#BFE9FA"/><path d="M104 56a14 14 0 0 1-25 8c12 3 21-3 21-18 3 3 4 6 4 10z" fill="#8CCFEA"/><ellipse cx="85" cy="50" rx="4.500" ry="3" fill="#fff" transform="rotate(-32 85 50)"/><g stroke="#FFC861" stroke-width="4" stroke-linecap="round"><path d="M92 14v7M80 20l5 4M104 20l-5 4"/></g><circle cx="72" cy="72" r="5" fill="#BFE9FA"/>',
  train: '<rect width="120" height="90" rx="18" fill="#9CC8FF"/><circle cx="96" cy="20" r="9" fill="#FFC861"/><path d="M0 50c30-22 60-4 120-12v34a18 18 0 0 1-18 18H18A18 18 0 0 1 0 72z" fill="#5FCB93"/><path d="M0 70h120v2a18 18 0 0 1-18 18H18A18 18 0 0 1 0 72z" fill="#2B8F63"/><path d="M0 74h120" stroke="#14204F" stroke-width="3"/><g transform="translate(6 23) scale(.68)">' + LOCO.replace(/^<svg[^>]*>|<\/svg>$/g, '').replace('class="gm-smoke"', 'fill="#fff"') + '</g><rect x="76" y="44" width="38" height="22" rx="5" fill="#7A4DFF"/><path d="M76 59h38v2a5 5 0 0 1-5 5H81a5 5 0 0 1-5-5z" fill="#5A32D0"/><path d="M83 52h22" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M70 62h7" stroke="#14204F" stroke-width="4"/><circle cx="85" cy="69" r="5" fill="#14204F"/><circle cx="105" cy="69" r="5" fill="#14204F"/>',
  mystere: '<rect width="120" height="90" rx="18" fill="#2A1C66"/><path d="M46 0h28l28 90H18z" fill="#4B35A0"/><ellipse cx="60" cy="76" rx="38" ry="8" fill="#1B1149"/><g transform="translate(26 14) scale(.57)">' + CLOTH.replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g><g font-family="Lexend,sans-serif" font-weight="700" font-size="14" text-anchor="middle"><circle cx="20" cy="34" r="12" fill="#E8A62E"/><circle cx="19" cy="32" r="12" fill="#FFC861"/><text x="19" y="37" fill="#14204F">a</text><circle cx="102" cy="28" r="12" fill="#E8A62E"/><circle cx="101" cy="26" r="12" fill="#FFC861"/><text x="101" y="31" fill="#14204F">e</text><circle cx="102" cy="66" r="11" fill="#E8A62E"/><circle cx="101" cy="64" r="11" fill="#FFC861"/><text x="101" y="69" fill="#14204F">t</text></g>',
  oreille: '<rect width="120" height="90" rx="18" fill="#FF7A6B"/><path d="M0 62c40-12 70 10 120-6v16a18 18 0 0 1-18 18H18A18 18 0 0 1 0 72z" fill="#D9503F"/><g transform="translate(14 18) scale(.33)">' + RADIO.replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g><g fill="none" stroke="#FFF4DE" stroke-width="4" stroke-linecap="round"><path d="M22 24a22 22 0 0 1 26-10M14 16A34 34 0 0 1 38 4"/></g>',
  chrono: '<rect width="120" height="90" rx="18" fill="#12564E"/><rect x="10" y="10" width="100" height="70" rx="12" fill="#0C3F3A"/><g fill="none" stroke-linecap="round" stroke-width="6"><path d="M26 26C54 34 66 72 94 64" stroke="#FFC861"/><path d="M26 64C54 72 66 40 94 45" stroke="#FF7A6B"/><path d="M26 45c12 5 20 6 30 0" stroke="#8FB0FF"/></g><g fill="#FFF4DE"><circle cx="24" cy="26" r="8"/><circle cx="24" cy="45" r="8"/><circle cx="24" cy="64" r="8"/><circle cx="96" cy="26" r="8"/><circle cx="96" cy="45" r="8"/><circle cx="96" cy="64" r="8"/></g><g fill="#14204F"><circle cx="24" cy="26" r="3.500"/><circle cx="24" cy="45" r="3.500"/><circle cx="24" cy="64" r="3.500"/><circle cx="96" cy="26" r="3.500"/><circle cx="96" cy="45" r="3.500"/><circle cx="96" cy="64" r="3.500"/></g><path d="M62 24l-10 14h8l-3 11 11-15h-8z" fill="#FFC861"/>'
};

const RUN = { memory, bulles, train, mystere, oreille, chrono };
const LIST = [
  { id: 'memory', name: 'Cartes jumelles', desc: 'Retourne les cartes et retrouve les paires.', min: 1.5, words: 3, sents: 0 },
  { id: 'bulles', name: 'Plein de bulles', desc: 'Éclate la bulle de la bonne traduction.', min: 1, words: 3, sents: 0 },
  { id: 'train', name: 'Le train des mots', desc: 'Accroche les wagons pour former la phrase.', min: 1.5, words: 0, sents: 1 },
  { id: 'mystere', name: 'Mot mystère', desc: 'Relie les lettres et découvre le mot caché.', min: 1.5, words: 2, sents: 0 },
  { id: 'oreille', name: 'Bonne oreille', desc: 'Écoute le mot à la radio et reconnais-le.', min: 1, words: 3, sents: 0 },
  { id: 'chrono', name: 'Branche vite', desc: 'Relie les mots par des câbles avant la fin du chrono.', min: 1, words: 3, sents: 0 }
];
/* Assez de matière pour ce jeu ? (min = durée en minutes ; words / sents = quantité minimale) */
const can = (id, o) => { const d = LIST.find(x => x.id === id); if (!d) return false; o = o || {}; const w = clean(o.words); return id === 'train' ? (o.sents || []).some(s => s && s.en && s.fr && s.en.trim().split(/\s+/).length > 1) : id === 'mystere' ? w.filter(x => /^[a-z' -]+$/i.test(x.en) && bare(x.en).replace(/[^a-z]/gi, '').length >= 3 && bare(x.en).replace(/[^a-z]/gi, '').length <= 14).length >= 2 : w.length >= d.words; };

window.Games = {
  LIST, can,
  card: (id, w = 120) => `<svg viewBox="0 0 120 90" width="${w}" height="${w * .75}" aria-hidden="true">${ART[id] || ''}</svg>`,
  mount(el, id, o) {
    o = o || {}; if (!RUN[id]) throw new Error('Jeu inconnu : ' + id);
    if (el.gmStop) el.gmStop(); const g = stage(el, id, o);
    if (!can(id, o)) { g.root.innerHTML = `<p class="gm-none">Il faut encore quelques ${id === 'train' ? 'phrases' : 'mots'} pour ouvrir ce jeu. Continue tes leçons, il t’attend.</p>`; }
    else RUN[id](g);
    const destroy = () => { g.destroy(); if (g.root.parentNode) g.root.remove(); if (el.gmStop === destroy) el.gmStop = null; };
    el.gmStop = destroy; return { destroy };
  }
};
})();
