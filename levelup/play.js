/* Level Up English — lecteur d'exercices : reprise exacte, corrections détaillées, aide qui s'adapte. */
(function () {
'use strict';
const App = window.App, { A, C, S, esc, nb, $, plu, mmss, fx, say, lineBtn, auBtns } = App, Snd = window.Sound, layer = document.getElementById('layer');
/* Ce qui change forcément le sens : négation, personne, temps. Si cela diffère du modèle, ce n'est pas « une autre façon de le dire ». */
const SENSE = 'not never no i you he she it we they my your his her our their was were will did going'.split(' ');
const sense = t => { const w = t.toLowerCase().replace(/[’`]/g, "'").replace(/won't/g, 'will not').replace(/can't|cannot/g, 'can not').replace(/n't/g, ' not').replace(/'ll/g, ' will').replace(/[^a-z0-9]+/g, ' ').trim().split(' '); return w.filter(x => SENSE.includes(x) || /^\d+$/.test(x)).sort().join(' ') ; };
const ex = () => App.P.list[App.P.i];
const RI = { talk: 'talk' };

/* ---------- Corrections : chaque aspect séparément ---------- */
const CAT = { comp: 'Sens', gram: 'Grammaire', conj: 'Conjugaison', orth: 'Orthographe', voc: 'Vocabulaire', pert: 'Réponse adaptée' };
const mark = (t, iss) => { let o = '', p = 0; iss.filter(x => x.sev === 'error' && x.e >= x.s).sort((a, b) => a.s - b.s).forEach(x => { if (x.s < p) return; o += esc(t.slice(p, x.s)) + (x.e > x.s ? `<mark class="ko">${esc(t.slice(x.s, x.e))}</mark>` : '<mark class="ko gap" aria-label="mot manquant">+</mark>'); p = x.e; }); return o + esc(t.slice(p)); };
const markGood = (t, iss) => { let h = esc(t); const seen = {}; iss.filter(x => x.sev === 'error' && x.good).forEach(x => { const g = esc(x.good); if (seen[g]) return; seen[g] = 1; const i = h.search(new RegExp(`(^|[^A-Za-z'])${g.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z'])`, 'i')); if (i >= 0) { const k = h.toLowerCase().indexOf(g.toLowerCase(), i); h = h.slice(0, k) + `<mark class="ok">${h.slice(k, k + g.length)}</mark>` + h.slice(k + g.length); } }); return h; };
App.good = r => r && ['ok', 'tips'].includes(r.status);
App.corrTitle = r => !r || r.status === 'empty' ? 'Écris quelque chose' : r.status === 'french' ? 'En anglais, tu peux y arriver' : r.status === 'unclear' ? 'Je n’ai pas bien compris' : r.status === 'errors' ? (r.comp === 'yes' ? 'Presque parfait !' : 'On y est presque') : r.relevant === false ? 'Bonne phrase, mais à côté' : r.sure ? 'Très bien, sans faute !' : 'Bien, on te comprend';
App.corr = (r, o = {}) => {
  if (!r) return ''; const er = r.issues.filter(x => x.sev === 'error'), tp = r.issues.filter(x => x.sev !== 'error'); let h = '';
  if (r.status === 'errors') h += `<p>${r.comp === 'yes' ? 'J’ai compris ce que tu voulais dire.' : 'J’ai compris une partie de ta phrase.'}</p><div class="cmp"><p><span class="k">Ta phrase</span>${mark(r.text, er)}</p><div class="row"><p class="grow"><span class="k">Correction</span><b>${markGood(r.corrected, er)}</b></p>${lineBtn(r.corrected)}</div></div>${er.map(x => `<p class="why">${esc(x.why)}</p>`).join('')}`;
  else if (r.status === 'french') h += '<p>Tu as répondu en français. Regarde l’aide, puis essaie avec deux ou trois mots anglais.</p>';
  else if (r.status === 'unclear') h += `<p>Ta phrase : ${esc(r.text)}</p><p>Essaie plus court : qui + verbe + le reste.</p>`;
  else if (!r.sure) h += '<p>Je ne repère pas de faute, mais je ne sais pas vérifier toute cette phrase.</p>';
  if (r.relevant === false) h += '<p>Ta phrase ne répond pas vraiment à la question.</p>';
  if (tp.length) h += tp.slice(0, 2).map(x => `<p class="tipl">${I('bulb', 18)}<span>${esc(x.why)}</span></p>`).join('');
  if (r.also && r.also.length && r.status !== 'unclear') h += `<p>Tu peux aussi dire : <b>${r.also.slice(0, 2).map(esc).join('</b> ou <b>')}</b></p>`;
  if (r.cats && !['empty', 'french'].includes(r.status) && !o.short) h += `<ul class="cats" aria-label="Analyse détaillée">${Object.keys(CAT).map(k => { const c = r.cats[k] || { state: 'unknown' }; return `<li class="${c.state}">${I(c.state === 'ok' ? 'check' : c.state === 'ko' ? 'close' : c.state === 'warn' ? 'bulb' : 'more', 15)}<span>${CAT[k]}<span class="sr"> : ${c.state === 'ok' ? 'bien' : c.state === 'ko' ? 'à corriger' : c.state === 'warn' ? 'à améliorer' : 'non vérifié'}</span></span></li>`; }).join('')}</ul>`;
  return h;
};
App.gram = (t, ctx) => { try { return window.Gram ? window.Gram.analyze(t, Object.assign({ lvl: C.reach() }, ctx)) : null; } catch (e) { return null; } };
/* Les vraies fautes vont dans le carnet, avec leur règle. */
App.logGram = (r, src, q) => { if (!r || r.status !== 'errors') return; const e = r.issues.find(x => x.sev === 'error'); C.logErr({ src: src + '|' + e.rule, t: 'gram', q }, r.text, r.corrected, r.issues.filter(x => x.sev === 'error').map(x => x.why).join(' ')); r.issues.filter(x => x.sev === 'error').forEach(x => { if (['gram', 'conj', 'voc'].includes(x.cat)) C.skillHit(x.cat, Math.max(1, C.reach()), false, .5); }); };

/* ---------- Démarrer, reprendre, garder ---------- */
const clean = P => { const o = Object.assign({}, P, { st: Object.assign({}, P.st) }); ['url', 'lis', 'rec', 'pl', 'on'].forEach(k => delete o.st[k]); delete o.film; return o; };
const keepRun = () => { const P = App.P; if (!P || P.end || !P.key) return; const r = S().runs; r[P.key] = JSON.parse(JSON.stringify(clean(P))); r[P.key].at = Date.now(); const ks = Object.keys(r).sort((a, b) => r[b].at - r[a].at); ks.slice(6).forEach(k => delete r[k]); C.save(); };
const dropRun = k => { delete S().runs[k]; };
App.lastRun = () => { const r = S().runs, t = C.today(), k = Object.keys(r).filter(k => !k.startsWith('blk:') || k.endsWith(t)).filter(k => r[k].list && r[k].i < r[k].list.length && (r[k].i > 0 || r[k].st)).sort((a, b) => r[b].at - r[a].at)[0]; return k ? r[k] : null; };
const prep = list => list.filter(Boolean).filter(e => e.t !== 'ear' || Snd.canSpeak).map(e => { if (Snd.canSpeak) return e; if (e.t === 'dict') { const [l, , i] = e.src.split('|'); return C.L[l] ? C.mk.toEn(C.L[l], +i, true) : null; } return e.t === 'listen' && !e.place ? Object.assign({}, e, { t: 'read', skill: 'ce', q: 'Lis, puis réponds' }) : e; }).filter(Boolean);
App.run = o => {
  App.unsheet(); App.stopAll(); const old = o.key && S().runs[o.key];
  if (old && old.list && old.i < old.list.length) { App.P = JSON.parse(JSON.stringify(old)); App.P.blk = o.blk || App.P.blk; App.P.node = o.node || App.P.node; App.P.st.t0 = Date.now(); App.P.last = -1; if (App.P.i > 0) App.toast('On reprend là où tu en étais.'); return App.refresh(); }
  if (!o.list.length) { App.toast('Rien à faire ici pour le moment.'); return; }
  App.P = Object.assign({ i: 0, ok: 0, ko: 0, xp: 0, coins0: S().coins, extra: 0, used: 0, row: {}, combo: 0 }, o); App.P.list = o.place ? o.list : prep(o.list); start(); App.refresh();
};
A.restart = v => { dropRun(v); App.unsheet(); const P = App.P; if (P) { App.P = null; } App.refresh(true); if (v.startsWith('les:')) { const [, id, s] = v.split(':'); A.step(id + ':' + s); } };
A.resume = () => { const r = App.lastRun(); if (!r) return App.refresh(); App.run({ key: r.key, list: r.list }); };
const tok = s => { const a = s.replace(/[.!?]+$/, '').split(/\s+/); if (/^(The|A|An|She|He|It|We|They|You|My|Your|His|Her|Our|Their|This|That|These|Those|There|Is|Are|Am|Do|Does|Did|Can|Could|Will|What|Where|When|Why|Who|How|If|In|On|At|Was|Were|Have|Has|Would|Should|Must|First|Then|After|Before|Please|Let's|Don't|To|For|With|As|Some|Many|No|Not|Yes|All|Every|Both|One|Two|Although|However|While|Whereas|Because|Once|Finally|Next|Never|Had|Hello|Hi|Good|Nice|Thank|Excuse|Sorry|See|Which|Whose|It's|He's|She's|We're|They're|You're|That's|There's|What's|Where's|Who's|How's)$/.test(a[0])) a[0] = a[0][0].toLowerCase() + a[0].slice(1); return a; };
function start() {
  const P = App.P, e = ex(); if (!e) return end(); const st = P.st = { sel: null, t0: Date.now() }; P.fb = null; P.hint = false;
  if (e.t === 'order' || e.tiles) { const w = tok(e.a), x = e.t === 'order' ? [] : (e.extra || []).filter(z => !z.includes(' ')).slice(0, 3); st.tiles = C.shuffle([...w, ...x]); if (st.tiles.join(' ') === w.join(' ')) st.tiles.reverse(); st.put = []; }
  if (e.t === 'pairs' || e.t === 'img') { st.L = C.shuffle(e.pairs.map((_, i) => i)); st.R = C.shuffle(e.pairs.map((_, i) => i)); st.gone = []; st.miss = 0; }
  if (e.qs) { st.k = 0; st.good = 0; st.ops = e.qs.map(q => C.shuffle([q.a, ...q.w])); st.log = []; st.ph = e.t === 'story' ? 'watch' : 'q'; }
  if (e.t === 'fix') st.txt = e.bad; if (e.t === 'conj') st.fill = e.hid.map(() => null); if (e.t === 'scene') st.on = []; if (e.t === 'memo') st.ph = 'see'; if (e.t === 'scene') st.pick = [];
  keepRun();
  const go = t => setTimeout(() => App.P && App.P.st === st && !App.P.fb && say(t), 280);
  if (e.t === 'dict' || e.t === 'ear') go(e.a); if (e.t === 'card') go(e.w[0]); if (e.say) go(e.say); if (e.t === 'life') go(e.ask);
}

/* ---------- Dessin de chaque exercice ---------- */
const hole = (en, g, fill) => { const i = en.toLowerCase().search(new RegExp(`(^|[^a-z'])${g.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-z'])`)); if (i < 0) return esc(en); const s = en.toLowerCase().indexOf(g.toLowerCase(), i); return `${esc(en.slice(0, s))}<span class="hole">${fill ? esc(fill) : '&nbsp;'}</span>${esc(en.slice(s + g.length))}`; };
const inp = (ph, area) => area ? `<textarea class="field" id="ans" rows="3" aria-label="${ph || 'Ta réponse'}" placeholder="${ph}" autocapitalize="sentences" autocorrect="off" autocomplete="off" spellcheck="false">${esc(App.P.st.txt || '')}</textarea>` : `<input class="field" id="ans" aria-label="${ph}" placeholder="${ph}" value="${esc(App.P.st.txt || '')}" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="done">`;
const tilesH = st => `<div class="tl line" aria-label="Ta phrase">${st.put.map((i, k) => `<button class="tile" data-a="unput" data-v="${k}">${esc(st.tiles[i])}</button>`).join('')}</div><div class="tl c">${st.tiles.map((w, i) => `<button class="tile ${st.put.includes(i) ? 'used' : ''}" data-a="put" data-v="${i}" ${st.put.includes(i) ? 'tabindex="-1" aria-hidden="true"' : ''}>${esc(w)}</button>`).join('')}</div>`;
const optsH = (ops, sel, good, out) => { const P = App.P; return `<div class="opts" role="radiogroup">${ops.map((o, i) => `<button class="opt ${P.fb || P.st.shown ? (o === good ? 'ok' : i === sel ? 'ko' : '') : i === sel ? 'on' : ''} ${out && out.includes(i) ? 'out' : ''}" role="radio" aria-checked="${i === sel}" data-a="opt" data-v="${i}" ${P.fb || P.st.shown || (out && out.includes(i)) ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`; };
const script = App.script = (lines, fr, sp) => `<div class="stk s">${lines.map((l, i) => `<div class="row top">${lineBtn(l[1])}<p class="grow">${sp ? `<b>${esc((sp.find(x => x[0] === l[0]) || [])[1] || l[0])} : </b>` : ''}${esc(l[1])}${fr ? `<br><span class="mut sm">${esc(fr[i])}</span>` : ''}</p></div>`).join('')}</div>`;
const micRow = () => { const st = App.P.st; return `<div class="row wrap">${Snd.canListen ? `<button class="chip ${st.lis ? 'hot' : ''}" data-a="dictate">${I(st.lis ? 'stop' : 'mic', 20)} ${st.lis ? 'J’écoute…' : 'Dicter'}</button>` : ''}${Snd.canRecord ? `<button class="chip ${st.rec ? 'hot' : ''}" data-a="rec">${I(st.rec ? 'stop' : 'mic', 20)} ${st.rec ? 'Arrêter' : 'M’enregistrer'}</button>` : ''}${st.url ? `<button class="chip" data-a="recplay">${I('play', 20)} Me réécouter</button>` : ''}</div>${st.micmsg ? `<p class="sm mut">${esc(st.micmsg)}</p>` : ''}`; };
const freeIn = () => inp('Écris ta réponse en anglais', true) + micRow();
const trad = (fr, k = 'fr') => App.P.st[k] ? `<p class="mut">${esc(fr)}</p>` : `<button class="lk" data-a="show" data-v="${k}">Voir la traduction</button>`;
const qBox = (e, body) => { const st = App.P.st, q = e.qs[st.k]; return `${body}<h3 class="qn">${esc(q.q)}</h3>${optsH(st.ops[st.k], st.sel, q.a)}${st.shown ? `<p class="why">${esc(q.why)}</p>` : ''}`; };
const pairsH = (e, im) => { const st = App.P.st, b = (s, i) => `<button class="opt ${st.gone.includes(i) ? 'gone' : st.pk && st.pk[0] === s && st.pk[1] === i ? 'on' : st.bad && st.bad[s] === i ? 'ko' : ''}" data-a="pair" data-v="${s}:${i}" ${st.gone.includes(i) ? 'disabled' : ''}>${s === 'R' && im ? `<span class="em">${e.pairs[i][1]}</span>` : esc(e.pairs[i][s === 'L' ? 0 : 1])}</button>`; return `<h2>${esc(e.q)}</h2><div class="g2">${st.L.map((l, k) => b('L', l) + b('R', st.R[k])).join('')}</div>`; };
const parts = b => `<div class="parts">${b.parts.map((p, i) => `<div class="part c${i % 4}"><b>${esc(p[0])}</b><span>${esc(p[1])}</span></div>`).join('')}</div><p class="mut c">${esc(b.fr)}</p>`;
const exs = L => L.map(x => `<div class="ex2"><div class="row"><p class="b grow">${esc(x[0])}</p>${lineBtn(x[0])}</div><p class="mut">${esc(x[1])}</p></div>`).join('');
App.docHtml = d => `<div class="docu k-${esc(d.kind)}">${d.html.map(x => x.h ? `<h3>${esc(x.h)}</h3>` : x.p ? `<p>${esc(x.p)}</p>` : x.row ? `<p class="dr">${x.row.map(y => `<span>${esc(y)}</span>`).join('')}</p>` : x.li ? `<p class="dl">${esc(x.li)}</p>` : '').join('')}</div>`;
const ruleTop = (l, h) => `<p class="mut b">${esc(l.title)}</p><h1>${h}</h1>`;
const R = App.R = {
  rule: e => { const l = C.L[e.lid], r = l.rule, m = LU.more[l.id] || {}; const pg = e.pg || 0;
    if (pg === 0) return `${ruleTop(l, 'L’idée')}<div class="row top kt">${App.kel(92, 'talk')}<p class="bubk grow">${esc(r.text)}</p></div><ul class="pts">${r.points.map(p => `<li>${I('check', 18)}<span>${esc(p)}</span></li>`).join('')}</ul>`;
    if (pg === 1) return `${ruleTop(l, 'Des exemples')}<div>${exs(r.ex)}</div>`;
    if (pg === 2) return `${ruleTop(l, 'Comment la phrase se construit')}<p>${esc(m.build.text)}</p>${parts(m.build)}${m.conj ? `<table class="cj"><tbody>${m.conj.map(c => `<tr><td>${esc(c[0])}</td><td class="b">${esc(c[1])}</td></tr>`).join('')}</tbody></table>` : ''}`;
    return `${ruleTop(l, 'Les erreurs à éviter')}<p class="note">${esc(r.trap)}</p>${(m.errs || []).map(x => `<div class="ex2"><p class="no">${I('close', 18)}<span>${esc(x[0])}</span></p><p class="yes">${I('check', 18)}<b>${esc(x[1])}</b></p><p class="mut sm">${esc(x[2])}</p></div>`).join('')}`; },
  again: e => { const l = C.L[e.lid], m = LU.more[l.id]; return m && m.again ? `${ruleTop(l, 'Autrement dit…')}<div class="row top kt">${App.kel(92, 'cheer')}<p class="bubk grow">${esc(m.again.text)}</p></div><div>${exs(m.again.ex)}</div><p class="note"><b>Astuce :</b> ${esc(m.again.tip)}</p>` : `${ruleTop(l, 'On reprend calmement')}<p>${esc(l.rule.text)}</p><div>${exs(l.words.slice(0, 3).map(w => [w[3], w[4]]))}</div>`; },
  card: e => `<h2>Nouveau mot</h2><div class="word">${e.w[2] ? `<span class="em" aria-hidden="true">${e.w[2]}</span>` : ''}<p class="w">${esc(e.w[0])}</p><p class="fr">${esc(e.w[1])}</p></div>${auBtns(e.w[0])}<div class="ex2"><div class="row"><p class="grow b">${esc(e.w[3])}</p>${lineBtn(e.w[3])}</div><p class="mut">${esc(e.w[4])}</p></div>`,
  mcq: e => `${e.text ? `<h2>Lis, puis réponds</h2><p class="panel">${esc(e.text)}</p>` : ''}<div class="row"><h2 class="grow">${esc(e.q)}</h2>${e.say ? lineBtn(e.say, 1) : ''}</div>${optsH(e.opts, App.P.st.sel, e.a, App.P.st.out)}`,
  gap: e => `<h2>${esc(e.q)}</h2><p class="en">${hole(e.en, e.gap, App.P.fb ? e.gap : App.P.st.sel != null ? e.opts[App.P.st.sel] : '')}</p><p class="mut">${esc(e.fr)}</p>${optsH(e.opts, App.P.st.sel, e.a, App.P.st.out)}`,
  ear: e => `<h2>${esc(e.q)}</h2>${auBtns(e.a)}<div class="g2">${e.opts.map((o, i) => `<button class="opt tall ${App.P.fb ? (o === e.a ? 'ok' : i === App.P.st.sel ? 'ko' : '') : i === App.P.st.sel ? 'on' : ''}" data-a="opt" data-v="${i}" ${App.P.fb ? 'disabled' : ''}><b>${esc(o)}</b><span class="mut sm">${esc(e.frs[i])}</span></button>`).join('')}</div>`,
  spot: e => `<h2>${esc(e.q)}</h2><div class="spot">${e.bad.split(' ').map((w, i) => `<button class="tile ${App.P.fb ? (i === e.k ? 'ok' : i === App.P.st.sel ? 'ko' : '') : i === App.P.st.sel ? 'on' : ''}" data-a="opt" data-v="${i}" ${App.P.fb ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>`,
  order: e => `<h2>${esc(e.q)}</h2><p class="fr">${esc(e.fr)}</p>${tilesH(App.P.st)}`,
  toEn: e => `<h2>${esc(e.q)}</h2><p class="fr">${esc(e.fr)}</p>${e.tiles ? tilesH(App.P.st) : inp('Écris en anglais', true)}`,
  toFr: e => `<h2>${esc(e.q)}</h2><div class="row"><p class="en grow">${esc(e.en)}</p>${lineBtn(e.en, 1)}</div>${inp('Écris en français', true)}`,
  dict: e => `<h2>${esc(e.q)}</h2>${auBtns(e.a)}${e.tiles ? tilesH(App.P.st) : inp('Écris ce que tu entends', true)}`,
  memo: e => App.P.st.ph === 'see' ? `<h2>Regarde bien cette phrase</h2><div class="word"><p class="en">${esc(e.a)}</p><p class="mut">${esc(e.fr)}</p></div>${auBtns(e.a)}<p class="mut c">Lis-la deux fois, ferme les yeux, redis-la.</p>` : `<h2>Réécris-la de mémoire</h2><p class="fr">${esc(e.fr)}</p>${inp('Écris en anglais', true)}`,
  fix: e => `<h2>${esc(e.q)}</h2><p class="mut">Il y a une seule erreur. Modifie la phrase directement.</p>${inp('', true)}`,
  conj: e => { const st = App.P.st; return `<h2>${esc(e.q)}</h2><table class="cj"><tbody>${e.rows.map((r, i) => { const k = e.hid.indexOf(i), v = k < 0 ? r[1] : st.fill[k] != null ? e.bank[st.fill[k]] : ''; const good = k >= 0 && App.P.fb ? (v === r[1] ? 'ok' : 'ko') : ''; return `<tr><td>${esc(r[0])}</td><td>${k < 0 ? `<b>${esc(v)}</b>` : `<button class="cell ${good}" data-a="unfill" data-v="${k}" aria-label="Case ${k + 1} : ${esc(v || 'vide')}" ${App.P.fb ? 'disabled' : ''}>${esc(v) || '&nbsp;'}</button>`}</td></tr>`; }).join('')}</tbody></table><div class="tl c">${e.bank.map((w, i) => `<button class="tile ${st.fill.includes(i) ? 'used' : ''}" data-a="fill" data-v="${i}">${esc(w)}</button>`).join('')}</div>`; },
  word: e => `<h2>${esc(e.q)}</h2>${e.dir === 'gap' ? `<p class="en">${hole(e.en, e.gap, App.P.fb ? e.gap : '')}</p><p class="mut">${esc(e.fr)}</p>` : `<div class="word sm">${e.em ? `<span class="em" aria-hidden="true">${e.em}</span>` : ''}<p class="w">${esc(e.show)}</p>${e.say ? lineBtn(e.say, 1) : ''}</div>`}${App.P.st.clue ? `<p class="note">${esc(App.P.st.clue)}</p>` : ''}${inp(e.dir === 'fr' ? 'Français' : 'En anglais')}`,
  pairs: e => pairsH(e, false), img: e => pairsH(e, true),
  listen: e => qBox(e, `<h2>${esc(e.q)}</h2>${e.title ? `<p class="mut">${esc(e.title)}</p>` : ''}${Snd.canSpeak ? `<div class="aus"><button class="au grow ${App.P.st.pl ? 'on' : ''}" data-a="lines">${I(App.P.st.pl ? 'stop' : 'sound')} ${App.P.st.pl ? 'Arrêter' : App.P.st.heardAll ? 'Réécouter' : 'Écouter'}</button><button class="au s" data-a="lines" data-v="slow">Lentement</button></div>` : `<p class="note">Pas de voix disponible ici : lis le texte.</p><div class="panel">${script(e.lines, null)}</div>`}`),
  read: e => qBox(e, `<h2>${esc(e.q)}</h2><div class="panel">${script(e.lines, null)}</div>`),
  doc: e => { const d = LU.docs.find(x => x.id === e.id); return qBox(e, `<h2>${esc(d.titleFr)}</h2>${App.docHtml(d)}${App.P.st.voc ? `<div class="gloss">${d.words.map(w => `<p><b>${esc(w[0])}</b> ${esc(w[1])}</p>`).join('')}</div>` : '<button class="lk" data-a="show" data-v="voc">Voir le vocabulaire</button>'}`); },
  story: e => App.P.st.ph === 'watch' ? `<h2>${esc(e.q)}</h2><div class="stage" id="stage"></div><div class="row wrap mid"><button class="chip" id="flm" data-a="film0">${I('stop', 20)} Pause</button></div><div class="row wrap mid">${[['none', 'Sans texte'], ['en', 'Anglais'], ['fr', 'En français']].map(x => `<button class="chip" data-a="subs" data-v="${x[0]}" aria-pressed="${(S().subs || 'en') === x[0]}">${x[1]}</button>`).join('')}</div><p class="mut c">Regarde l’histoire, puis réponds à 4 questions.</p>` : qBox(e, `<h2>${esc(e.q)}</h2><button class="lk" data-a="rewatch">${I('play', 18)} Revoir l’histoire</button>`),
  scene: e => { const s = Scenes.LIST.find(x => x.id === e.id), st = App.P.st; return `<h2>${esc(e.q)}</h2><div class="pic">${s.svg()}</div><div class="opts">${e.ops.map((o, i) => `<button class="opt ${App.P.fb ? (o[2] ? 'ok' : st.pick.includes(i) ? 'ko' : '') : st.pick.includes(i) ? 'on' : ''}" aria-pressed="${st.pick.includes(i)}" data-a="multi" data-v="${i}" ${App.P.fb ? 'disabled' : ''}>${esc(o[0])}${App.P.fb ? `<br><span class="mut sm">${esc(o[1])}</span>` : ''}</button>`).join('')}</div>`; },
  desc: e => { const s = Scenes.LIST.find(x => x.id === e.id); return `<h2>${esc(e.q)}</h2><div class="pic">${s.svg()}</div><div class="gloss">${e.words.map(w => `<p><b>${esc(w[0])}</b> ${esc(w[1])}</p>`).join('')}</div>${freeIn()}`; },
  life: e => { const p = window.People && People.LIST.find(x => x.id === e.who); return `<h2>Dans la vraie vie</h2><p>${esc(e.sit)}</p><div class="row top">${p ? People.svg(p.id, { size: 76, mood: App.P.fb ? 'smile' : 'talk' }) : ''}<div class="bub grow"><div class="row top"><p class="grow b">${esc(e.ask)}</p>${lineBtn(e.ask)}</div>${App.P.st.fr ? `<p class="mut sm">${esc(e.askFr)}</p>` : '<button class="lk" data-a="show" data-v="fr">Voir la traduction</button>'}</div></div>${App.P.st.clue ? `<p class="note">${esc(App.P.st.clue)}</p>` : ''}${freeIn()}`; },
  pron: e => { const p = Pron.LIST.find(x => x.id === e.id); return App.pronCard(p); },
  speak: e => { const st = App.P.st, r = st.heard; return `<h2>${esc(e.q)}</h2><div><p class="en">${r ? r.words.map(w => `<span class="${w[1] ? 'w-ok' : 'w-ko'}">${esc(w[0])}</span>`).join(' ') : esc(e.a)}</p>${trad(e.fr)}</div>${auBtns(e.a)}
    ${Snd.canListen ? `<button class="mic ${st.lis ? 'on' : ''}" data-a="mic" aria-label="${st.lis ? 'Arrêter' : 'Parler'}">${I(st.lis ? 'stop' : 'mic', 42)}</button><p class="c mut">${st.lis ? 'J’écoute… parle maintenant.' : r ? `Mots reconnus : ${r.ok} sur ${r.total}. Ce n’est pas une note de prononciation.` : 'Touche le micro et dis la phrase.'}</p>` : ''}${st.micmsg ? `<p class="note">${esc(st.micmsg)}</p>` : ''}
    ${Snd.canRecord ? `<div class="row wrap mid"><button class="chip ${st.rec ? 'hot' : ''}" data-a="rec">${I(st.rec ? 'stop' : 'mic', 20)} ${st.rec ? 'Arrêter' : 'M’enregistrer'}</button>${st.url ? `<button class="chip" data-a="recplay">${I('play', 20)} Me réécouter</button>` : ''}</div>` : ''}`; },
  write: e => `<h2>${esc(e.q)}</h2><p class="mut">Au moins ${e.min} mots.</p>${e.tips && !e.place ? `<div class="gloss">${e.tips.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : ''}${freeIn()}`,
  free: e => `<h2>Réponds avec tes mots</h2><div class="row"><p class="en grow">${esc(e.q)}</p>${lineBtn(e.q, 1)}</div>${trad(e.fr)}${App.P.st.clue ? `<p class="note">${esc(App.P.st.clue)}</p>` : ''}${freeIn()}`,
};
const TYPED = ['toEn', 'toFr', 'dict', 'fix', 'word', 'write', 'free', 'life', 'desc', 'memo'];
const lost = e => e.lid && C.L[e.lid] ? `<button class="btn t" data-a="lost">Je n’ai pas compris</button>` : '';
function foot(e) {
  const P = App.P, st = P.st;
  if (P.fb) { const f = P.fb; return `<div class="pfoot fb ${f.ok ? '' : 'ko'}" role="status"><div><div class="row fbh"><h2 class="grow">${esc(f.title)}</h2><span class="fk" aria-hidden="true">${App.kel(74, f.mood || (f.ok ? (P.combo >= 5 ? 'party' : ['happy', 'clap', 'proud'][P.i % 3]) : 'oops'))}</span></div><div class="fbx">${f.html}</div><button class="btn ${f.ok ? 'g' : 'r'}" data-a="next">Continuer</button></div></div>`; }
  let m;
  if (e.t === 'rule' || e.t === 'again') m = `<button class="btn" data-a="next">${e.t === 'again' ? 'C’est plus clair' : 'J’ai compris'}</button>${e.t === 'rule' ? lost(e) : ''}`; else if (e.t === 'card') m = '<button class="btn" data-a="next">Mot suivant</button>'; else if (e.t === 'pron') m = '<button class="btn" data-a="next">Continuer</button>';
  else if (e.t === 'pairs' || e.t === 'img') return ''; else if (e.t === 'story' && st.ph === 'watch') m = '<button class="btn" data-a="toq">Répondre aux questions</button>';
  else if (e.t === 'memo' && st.ph === 'see') m = '<button class="btn" data-a="hide">Je l’ai en tête</button>';
  else if (e.qs) m = st.shown ? '<button class="btn" data-a="qnext">Continuer</button>' : `<button class="btn" data-a="qcheck" ${st.sel == null ? 'disabled' : ''}>Vérifier</button>`;
  else if (e.t === 'speak') m = `<button class="btn" data-a="spok" ${st.heard || st.url ? '' : 'disabled'}>${st.heard && !st.heard.good ? 'Continuer quand même' : 'Continuer'}</button><button class="btn t" data-a="spskip">Je ne peux pas parler maintenant</button>`;
  else { const typed = TYPED.includes(e.t) && !e.tiles, dis = typed ? !(st.txt || '').trim() : e.t === 'conj' ? st.fill.includes(null) : e.t === 'scene' ? st.pick.length !== 3 : st.put ? !st.put.length : st.sel == null; m = `<div class="row"><button class="btn grow" id="chk" data-a="check" ${dis ? 'disabled' : ''}>Vérifier</button>${!e.test && !e.place && !P.hint && ['mcq', 'gap', 'toEn', 'dict', 'word', 'fix', 'free', 'life'].includes(e.t) && !e.tiles ? `<button class="ib big" data-a="hint" aria-label="Aide">${I('bulb')}</button>` : ''}</div>`; }
  if (e.place) m += '<button class="btn t" data-a="dunno">Je ne sais pas</button>';
  return `<div class="pfoot"><div>${m}</div></div>`;
}
let film = null;
App.drawPlay = () => {
  const P = App.P, o = layer.querySelector('.pbody'), same = o && P.last === P.i && !P.end, y = same ? o.scrollTop : 0; P.last = P.i; if (film) { try { film.stop(); } catch (e) { /* rien */ } film = null; }
  if (P.end) { layer.innerHTML = `<div class="play fin"><div class="pbody"><div class="pin">${P.end}</div></div></div>`; return; }
  const e = ex(), n = P.list.length;
  layer.innerHTML = `<div class="play" role="dialog" aria-label="${esc(P.title)}"><div class="phead"><button class="ib n" data-a="quit" aria-label="Quitter">${I('close')}</button><span class="bar" role="progressbar" aria-valuenow="${P.i}" aria-valuemax="${n}" aria-label="Avancement"><i style="--v:${(P.i + (P.fb ? 1 : 0)) / n}"></i></span><span class="mut sm num">${P.kind === 'place' ? `${P.i + 1} / ${P.quick ? 8 : n}` : P.combo >= 3 ? `<span class="cb">${I('flame', 18)} ${P.combo}</span>` : `${P.i + 1} / ${n}`}</span></div><div class="pbody"><div class="pin ${same ? '' : 'in'}">${R[e.t](e)}</div></div>${foot(e)}</div>`;
  layer.querySelector('.pbody').scrollTop = y;
  if (e.t === 'story' && P.st.ph === 'watch') film = P.film = Stories.mount($('#stage'), e.id, { slow: S().slow, subs: S().subs || 'en', onend: () => { if (App.P === P && P.st.ph === 'watch') { P.st.seen = true; } }, onstate: () => { const b = $('#flm'); if (b && film) b.innerHTML = film.playing ? `${I('stop', 20)} Pause` : `${I('play', 20)} ${P.st.seen ? 'Revoir' : 'Lire'}`; } }), film.play();
};

/* ---------- Vérifier ---------- */
const good2 = App.good2 = (a, fr) => `<div class="row top"><p class="grow"><b>${esc(a)}</b>${fr ? `<br><span class="sm">${esc(fr)}</span>` : ''}</p>${lineBtn(a)}</div>`;
const lostBtn = e => e.lid && C.L[e.lid] && !e.word ? `<button class="lk" data-a="ruleof" data-v="${e.lid}">Réexplique-moi la règle</button>` : '';
function finish(r) {
  const P = App.P, e = ex(); r.title = r.title || (r.ok ? ['Bien joué !', 'Exact !', 'C’est ça !', 'Parfait !', 'Oui !'][P.i % 5] : 'Pas tout à fait'); r.hint = P.hint; const s = Math.min(150, (Date.now() - P.st.t0) / 1000); C.addTime(s); P.used += s; try { Snd.stopListen(); } catch (x) { /* rien */ }
  if (e.place) return placeNext(r);
  const before = C.xpLevel().l; P.xp += C.result(e, r); r.ok ? P.ok++ : P.ko++; P.combo = r.ok ? P.combo + 1 : 0; if (e.t !== 'pairs' && e.t !== 'img') fx(r.ok ? 'good' : 'bad'); void before;
  if (e.id && r.ok !== undefined) { if (e.t === 'doc') S().docs[e.id] = C.today(); if (e.t === 'story' || e.t === 'scene' || e.t === 'desc') S().stories[e.id] = C.today(); }
  /* 2 erreurs de suite sur la même notion : on réexplique autrement, puis un exercice plus simple. Sinon : un exercice du même genre un peu plus loin. */
  if (e.lid) P.row[e.lid] = r.ok ? 0 : (P.row[e.lid] || 0) + 1; const room = !P.budget || P.used < P.budget * 1.05;
  if (!r.ok && !e.test && !r.self && P.extra < 5 && room && C.L[e.lid]) { const l = C.L[e.lid];
    if (P.row[e.lid] === 2 && !e.word) { P.extra++; P.list.splice(P.i + 1, 0, ...prep([C.mk.again(l), Object.assign(C.mk.gap(l, (P.i + 1) % l.sents.length), { again: true })])); r.html += '<p class="sm">On va revoir cette règle autrement.</p>'; }
    else if (!e.again) { const n = C.similar(e); if (n) { P.extra++; P.list.splice(Math.min(P.list.length, P.i + 2), 0, ...prep([n])); r.html += '<p class="sm">Un exercice du même genre revient juste après.</p>'; } } }
  P.fb = r; C.save(); keepRun(); App.drawPlay(); $('#live').textContent = r.title; const b = layer.querySelector('.fb h2'); if (r.ok && b && window.Fx && !App.calm()) try { Fx.burst(b); } catch (x) { /* décor */ }
}
A.check = () => {
  const P = App.P; if (!P || P.fb || P.end) return; const e = ex(), st = P.st;
  if (e.t === 'mcq' || e.t === 'gap' || e.t === 'ear') { if (st.sel == null) return; const g = e.opts[st.sel], ok = g === e.a, full = e.t === 'gap' ? e.en : e.a; return finish({ ok, given: e.t === 'gap' ? e.en.replace(e.gap, g) : g, good: full, why: e.why, html: ok ? `${e.t === 'gap' ? good2(full, e.fr) : ''}<p class="sm">${esc(e.why)}</p>` : `<p>La bonne réponse :</p>${e.t === 'gap' ? good2(full, e.fr) : `<p class="b">${esc(e.a)}</p>`}<p class="why">${esc(e.why)}</p>${lostBtn(e)}` }); }
  if (e.t === 'spot') { if (st.sel == null) return; const ok = st.sel === e.k; return finish({ ok, given: e.bad, good: e.a, why: e.why, html: `<p>${ok ? 'La phrase juste :' : `Le mot faux était « ${esc(e.bad.split(' ')[e.k])} ». La phrase juste :`}</p>${good2(e.a)}<p class="why">${esc(e.why)}</p>${ok ? '' : lostBtn(e)}` }); }
  if (e.t === 'conj') { const bad = e.hid.filter((h, k) => e.bank[st.fill[k]] !== e.rows[h][1]); return finish({ ok: !bad.length, given: e.hid.map((h, k) => `${e.rows[h][0]} ${e.bank[st.fill[k]]}`).join(', '), good: e.a, why: e.why, html: bad.length ? `<p>À retenir : ${bad.map(h => `<b>${esc(e.rows[h][0])} ${esc(e.rows[h][1])}</b>`).join(', ')}</p><p class="why">${esc(e.why)}</p>` : `<p class="sm">${esc(e.why)}</p>` }); }
  if (e.t === 'scene') { const ok = st.pick.every(i => e.ops[i][2]); return finish({ ok, self: true, html: ok ? '<p>Tu as bien lu l’image.</p>' : '<p>Les phrases vraies sont en vert. Compare-les avec l’image.</p>' }); }
  if (e.t === 'word') { const r = e.dir === 'fr' ? C.checkWordFr(st.txt, e.a) : C.checkWordEn(st.txt, e.a); if (r.empty) return; return finish({ ok: r.ok, given: st.txt, good: e.a, why: e.why, html: r.ok ? (r.typo ? `<p>Attention à l’orthographe : <b>${esc(e.a)}</b></p>` : e.dir !== 'fr' ? good2(C.W[e.word].en, C.W[e.word].fr) : `<p>${esc(e.why)}</p>`) : `<p>La bonne réponse : <b>${esc(e.a)}</b></p><p class="sm">${esc(e.why)}</p>` }); }
  if (e.t === 'toFr') { const r = C.checkFr(st.txt, [e.a, ...e.alt]); if (r.empty) return; if (!r.ok && r.close && !st.judged) { st.judged = 1; return App.sheet(`<h2>C’est peut-être juste</h2><p>Tu as écrit :<br><b>${esc(st.txt)}</b></p><p>Je connais cette réponse :<br><b>${esc(r.best)}</b></p><p>Est-ce que ça veut dire la même chose ?</p><button class="btn g" data-a="judge" data-v="1">Oui, même sens</button><button class="btn s" data-a="judge" data-v="0">Non, c’est différent</button>`); } return finish({ ok: r.ok, given: st.txt, good: r.best, why: e.why, html: r.ok ? `<p>${esc(r.best)}</p>` : `<p>La bonne réponse :</p><p class="b">${esc(r.best)}</p><p class="sm">${esc(e.why)}</p>${lostBtn(e)}` }); }
  if (['toEn', 'dict', 'order', 'fix', 'memo'].includes(e.t)) {
    const g = st.put ? st.put.map(i => st.tiles[i]).join(' ') : st.txt, r = C.checkEn(g, [e.a, ...(e.alt || [])], e.t === 'fix'); if (r.empty) return; if (e.t === 'fix' && C.canon(g) === C.canon(e.bad)) return App.toast('Change un mot de la phrase avant de vérifier.');
    /* Autre formulation, anglais vérifié : on ne la refuse pas, la personne dit si le sens est le même. */
    if (!r.ok && e.t === 'toEn' && !st.put && !e.test && !st.judged) { const an = App.gram(g, { models: [[e.a, e.fr]] }), sim = r.pairs.filter(p => p[0] === p[1]).length / Math.max(1, r.pairs.length); if (an && an.status === 'ok' && sim >= (an.sure ? .4 : .5) && [e.a, ...(e.alt || [])].some(x => sense(x) === sense(g))) { st.judged = 1; return App.sheet(`<h2>${an.sure ? 'Ta phrase est correcte' : 'C’est peut-être juste'}</h2><p><b>${esc(g)}</b></p><p>${an.sure ? 'Mais je ne connaissais pas cette façon de le dire.' : 'Je ne repère pas de faute, mais je ne peux pas tout vérifier.'} Je pensais à :<br><b>${esc(e.a)}</b></p><p>À traduire : ${esc(e.fr)}<br>Est-ce que ça veut dire la même chose ?</p><button class="btn g" data-a="judge" data-v="1">Oui, même sens</button><button class="btn s" data-a="judge" data-v="0">Non, c’est différent</button>`); } }
    return finish({ ok: r.ok, given: g, good: r.best, why: [r.msg && !r.ok ? r.msg : '', e.why].filter(Boolean).join(' '), html: r.ok ? `${r.typo ? `<p>Presque parfait. Orthographe : ${esc(r.msg)}</p>` : ''}${good2(r.best, e.fr)}${C.canon(r.best) !== C.canon(e.a) ? `<p class="sm">On peut dire aussi : ${esc(e.a)}</p>` : ''}${e.t === 'fix' ? `<p class="sm">${esc(e.why)}</p>` : ''}` : `<div class="cmp"><p><span class="k">Ta réponse</span>${r.pairs.filter(p => p[0]).map(p => p[0] === p[1] ? esc(p[0]) : `<mark class="ko">${esc(p[0])}</mark>`).join(' ')}</p><div class="row"><p class="grow"><span class="k">Correction</span><b>${esc(r.best)}</b></p>${lineBtn(r.best)}</div></div><p class="why">${esc(r.msg)}</p>${e.why && e.why !== r.msg ? `<p class="sm">${esc(e.why)}</p>` : ''}${lostBtn(e)}` });
  }
  if (['write', 'free', 'life', 'desc'].includes(e.t)) return finish(App.freeFb(st.txt || '', e));
};
/* Réponse libre : anglais vérifié phrase par phrase + idées attendues, séparément. */
App.freeFb = (txt, e) => {
  const f = C.checkFree(txt, e.must, e.min || 3), g = App.gram(txt, { question: e.t === 'life' ? e.ask : e.q, must: e.must, models: e.models || [[e.model, e.modelFr]] }), miss = e.must.filter((_, i) => !f.hits[i]).map(x => x[0]), long = e.min > 5, short = long ? f.n < e.min * .6 : f.n < 1;
  const err = g ? g.issues.filter(x => x.sev === 'error').length : f.notes.length, bad = g && ['french', 'unclear', 'empty'].includes(g.status); const idea = long ? f.ideas >= .6 : f.ideas >= .6 || (g && g.relevant === true);
  const ok = !bad && !short && idea && (long ? err <= Math.max(1, f.n / 12) : err === 0);
  if (g) App.logGram(g, e.src || 'libre', e.q);
  const title = bad ? App.corrTitle(g) : short ? 'Développe un peu' : err ? 'Presque parfait !' : !idea ? 'Il manque une idée' : g && g.sure ? 'Très bien, sans faute !' : 'Bien, on te comprend';
  return { ok, title, self: false, mood: ok ? null : err || bad ? 'oops' : 'think', given: txt, good: g && g.status === 'errors' ? g.corrected : e.model, why: g && err ? g.issues.find(x => x.sev === 'error').why : miss.length ? `Il manquait une idée, par exemple avec « ${miss[0]} ».` : 'Réponse trop courte.', score: (f.ideas * .7 + Math.min(1, f.n / (e.min || 3)) * .3) * (bad ? 0 : err ? .75 : 1), spoken: App.P && App.P.st.spoken, logged: !!(g && g.status === 'errors'),
    html: `${g ? App.corr(g) : f.notes.map(n => `<p>${esc(n)}</p>`).join('')}${!bad && miss.length && !idea ? `<p>Pense à dire, par exemple : <b>« ${miss.slice(0, 2).map(esc).join('… », « ')}… »</b></p>` : ''}<p class="k">Une réponse possible</p>${good2(e.model, e.modelFr)}` };
};
A.judge = v => { App.unsheet(); const e = ex(), ok = v === '1'; finish({ ok, given: App.P.st.txt, good: e.a, why: e.why, html: ok ? `<p>D’accord. Ma version : <b>${esc(e.a)}</b></p>` : `<p class="b">${esc(e.a)}</p><p class="sm">${esc(e.why)}</p>` }); };
A.hint = () => {
  const P = App.P, e = ex(), st = P.st; P.hint = true;
  if (e.opts) { const bad = e.opts.map((o, i) => i).filter(i => e.opts[i] !== e.a); st.out = [bad[Math.floor(Math.random() * bad.length)]]; if (st.sel === st.out[0]) st.sel = null; }
  else if (e.t === 'toEn' || e.t === 'dict') { e.tiles = true; const w = tok(e.a); st.tiles = C.shuffle([...w, ...(e.extra || []).filter(z => !z.includes(' ')).slice(0, 2)]); st.put = []; }
  else if (e.t === 'word') { const a = e.a.split(' / ')[0]; st.clue = `Ça commence par « ${a.slice(0, a.startsWith('to ') ? 4 : 1)} », ${a.replace(/ /g, '').length} lettres.`; }
  else if (e.t === 'fix') { const r = C.checkEn(e.bad, [e.a, ...e.alt], true), b = r.pairs.find(p => p[0] !== p[1]); App.toast(b && b[0] ? `Regarde le mot « ${b[0]} ».` : r.msg || 'Il manque un petit mot.'); }
  else st.clue = `Tu peux commencer par : ${(e.help && (Array.isArray(e.help) ? e.help[0] : e.help)) || e.model.split(' ').slice(0, 4).join(' ') + '…'}`;
  App.drawPlay();
};
A.next = () => {
  const P = App.P, e = ex(); if (!P.fb) { const s = Math.min(90, (Date.now() - P.st.t0) / 1000); C.addTime(s); P.used += s; if (e.t === 'card') C.learn('w:' + e.w[0].toLowerCase()); if (e.t === 'pron') S().pron[e.id] = C.today(); fx('tap'); C.save(); }
  try { Snd.stop(); Snd.record.clear(); } catch (x) { /* rien */ }
  if (P.budget && !P.lesson && P.used > P.budget) P.list.length = P.i + 1; P.i++; start(); App.drawPlay();
};
A.lost = () => { const P = App.P, l = C.L[ex().lid]; if (P.list[P.i + 1] && P.list[P.i + 1].t === 'again') return A.next(); P.list.splice(P.i + 1, 0, C.mk.again(l)); A.next(); };
A.ruleof = v => { const l = C.L[v]; App.sheet(`${R.again({ lid: v })}<h2>La règle</h2><ul class="pts">${l.rule.points.map(p => `<li>${I('check', 18)}<span>${esc(p)}</span></li>`).join('')}</ul><button class="btn" data-a="unsheet">Fermer</button>`); };
A.rule = v => { const l = C.L[v], m = LU.more[v] || {}; App.sheet(`${R.rule({ lid: v, pg: 0 })}${m.build ? parts(m.build) : ''}<div>${exs(l.rule.ex)}</div>${R.rule({ lid: v, pg: 3 })}<button class="btn" data-a="unsheet">Fermer</button>`); };

/* ---------- Gestes ---------- */
Object.assign(A, {
  opt: v => { const P = App.P; if (P.fb) return; P.st.sel = +v; fx('tap'); App.drawPlay(); keepRun(); }, multi: v => { const p = App.P.st.pick, i = +v, k = p.indexOf(i); if (k >= 0) p.splice(k, 1); else { if (p.length >= 3) p.shift(); p.push(i); } fx('tap'); App.drawPlay(); keepRun(); },
  put: v => { App.P.st.put.push(+v); fx('tap'); App.drawPlay(); keepRun(); }, unput: v => { if (App.P.fb) return; App.P.st.put.splice(+v, 1); App.drawPlay(); keepRun(); },
  fill: v => { const f = App.P.st.fill, k = f.indexOf(null); if (k < 0 || App.P.fb) return; f[k] = +v; fx('tap'); App.drawPlay(); keepRun(); }, unfill: v => { App.P.st.fill[+v] = null; App.drawPlay(); keepRun(); },
  pair: v => { const [s, i0] = v.split(':'), i = +i0, st = App.P.st, e = ex(); st.bad = null; if (!st.pk || st.pk[0] === s) { st.pk = [s, i]; if (s === 'L') say(e.pairs[i][0]); return App.drawPlay(); } const a = st.pk[1]; if (a === i) { st.gone.push(i); fx('good'); } else { st.miss++; fx('bad'); st.bad = { [s]: i, [st.pk[0]]: a }; } st.pk = null; App.drawPlay(); keepRun(); if (st.gone.length === e.pairs.length) finish({ ok: st.miss <= 1, self: true, title: st.miss ? 'Toutes les paires sont trouvées' : 'Sans une erreur !', html: '' }); },
  lines: async v => { const P = App.P, st = P.st, e = ex(); if (st.pl) { Snd.stop(); st.pl = false; return App.drawPlay(); } st.pl = true; App.drawPlay(); await Snd.sayLines(e.lines, { slow: v === 'slow' || S().slow }); if (App.P === P && P.st === st) { st.pl = false; st.heardAll = true; if (!P.fb) App.drawPlay(); } },
  film0: () => { const f = App.P.film; if (!f) return; if (f.playing) f.pause(); else { if (App.P.st.seen) { f.seek(0); App.P.st.seen = false; } f.play(); } },
  subs: v => { S().subs = v; C.save(); App.drawPlay(); }, toq: () => { App.P.st.ph = 'q'; Snd.stop(); keepRun(); App.drawPlay(); }, rewatch: () => { App.P.st.ph = 'watch'; App.drawPlay(); }, hide: () => { App.P.st.ph = 'type'; Snd.stop(); keepRun(); App.drawPlay(); const i = $('#ans'); if (i) i.focus(); },
  qcheck: () => { const st = App.P.st, e = ex(), q = e.qs[st.k], g = st.ops[st.k][st.sel], ok = g === q.a; if (st.sel == null) return; if (e.place) { Snd.stop(); return finish({ ok, html: '' }); } st.shown = true; if (ok) st.good++; else st.log.push([q, g]); fx(ok ? 'good' : 'bad'); App.drawPlay(); keepRun(); },
  qnext: () => { const st = App.P.st, e = ex(); if (st.k + 1 < e.qs.length) { st.k++; st.sel = null; st.shown = false; keepRun(); return App.drawPlay(); } Snd.stop(); const ok = st.good / e.qs.length >= .6, q = st.log[0], d = e.t === 'doc' && LU.docs.find(x => x.id === e.id), f = e.t === 'story' && Stories.LIST.find(x => x.id === e.id); finish({ ok, given: q && q[1], good: q && q[0].a, why: q && q[0].why, title: `${st.good} sur ${e.qs.length}`, html: d ? `<p>${esc(d.fr)}</p>` : f ? script(f.beats.filter(b => b.en).map(b => [b.who, b.en]), f.beats.filter(b => b.en).map(b => b.fr)) : script(e.lines, e.fr) }); },
  show: v => { App.P.st[v] = true; App.drawPlay(); }, mic: () => { const st = App.P.st; App.listenTo(st, r => { if (r.ok) { st.heard = C.heard(r.alts, ex().a); st.micmsg = ''; fx(st.heard.good ? 'good' : 'tap'); } else st.micmsg = App.MICERR[r.error] || ''; }); }, rec: () => App.record(App.P.st),
  spok: () => { const h = App.P.st.heard; finish({ ok: h ? h.good : true, self: !h || !h.good, mood: 'clap', title: h ? (h.good ? 'On te comprend bien !' : 'Tu as osé parler, bravo') : 'Bravo, tu as parlé !', html: h ? `<p>Mots reconnus : ${h.ok} sur ${h.total}.</p>` : '<p>Réécoute le modèle et compare avec ta voix.</p>' }); }, spskip: () => { App.P.i++; start(); App.drawPlay(); },
  dictate: () => { const st = App.P.st; App.listenTo(st, r => { if (r.ok) { st.txt = ((st.txt || '') + ' ' + r.text).trim(); st.spoken = true; st.micmsg = 'Relis : la dictée peut se tromper.'; } else st.micmsg = App.MICERR[r.error] || ''; }, { maxMs: 25000, continuous: true }); },
  quit: () => { const P = App.P; keepRun(); if (P.kind === 'place') return App.ask('Mettre le test en pause ?', 'Tu pourras le reprendre à la même question.', 'quitok', '', 'Mettre en pause'); A.quitok(); if (P.key && P.i > 0) App.toast('C’est gardé. Tu reprendras à la même question.'); },
  quitok: () => { App.unsheet(); App.stopAll(); const P = App.P; if (P && P.blk) { C.daily().used = (C.daily().used || 0) + P.used; const r = S().runs[P.key]; if (r) r.used = 0; } C.save(); App.P = null; App.refresh(true); }, done: () => { App.P = null; App.stopAll(); const U = App.U, w = U.walk; if (w) { U.tab = 'path'; U.sub = []; U.sec = 'map'; U.chap = w.startsWith('test:') ? null : +w.split('-')[0]; U.jump = true; } App.refresh(); App.rewards(); },
});
document.addEventListener('input', e => { if (e.target.id !== 'ans' || !App.P) return; App.P.st.txt = e.target.value; const c = $('#chk'); if (c) c.disabled = !e.target.value.trim(); clearTimeout(A.kt); A.kt = setTimeout(keepRun, 400); });
document.addEventListener('keydown', e => { if (e.key !== 'Enter' || e.shiftKey || !App.P || App.P.end) return; if (e.target.id === 'ans' && !['write', 'free', 'desc', 'life'].includes(ex().t)) { e.preventDefault(); if ((App.P.st.txt || '').trim()) A.check(); } else if (App.P.fb && !e.target.closest('button')) { e.preventDefault(); A.next(); } });
addEventListener('pagehide', keepRun);

/* ---------- Test de niveau (complet ou rapide) ---------- */
const placeEx = p => p.skill === 'co' ? { t: 'listen', place: 1, skill: 'co', lvl: p.lvl, q: 'Écoute, puis réponds', title: '', lines: p.lines, fr: null, qs: [p] } : p.skill === 'ce' ? { t: 'mcq', place: 1, skill: 'ce', lvl: p.lvl, text: p.text, q: p.q, a: p.a, opts: C.shuffle([p.a, ...p.w]), why: p.why } : p.type === 'write' ? Object.assign({ t: 'write', place: 1 }, p) : { t: 'mcq', place: 1, skill: p.skill, lvl: p.lvl, q: p.q, a: p.a, opts: C.shuffle([p.a, ...p.w]), why: p.why };
A.place = () => { if (window.Store) Store.persist(); App.run({ key: 'place', kind: 'place', place: 1, title: 'Test de niveau', res: [], list: LU.placement.map(placeEx) }); };
A.quick = () => { const i = C.quickNext([]); App.run({ key: 'quick', kind: 'place', quick: 1, place: 1, title: 'Test rapide', log: [], cur: i, list: [placeEx(LU.placement[i])] }); };
function placeNext(r) {
  const P = App.P; fx('tap');
  if (P.quick) { P.log.push({ i: P.cur, r: r.ok ? 1 : 0 }); const n = C.quickNext(P.log); if (n == null) return placeEnd(C.applyQuick(P.log)); P.cur = n; P.list.push(placeEx(LU.placement[n])); P.i++; start(); return App.drawPlay(); }
  P.res[P.i] = r.score != null ? Math.min(1, r.score) : r.ok ? 1 : 0; P.run0 = r.ok ? 0 : (P.run0 || 0) + 1; P.i++; if (P.i >= P.list.length) return placeEnd(C.applyPlacement(P.res), true); start(); App.drawPlay();
  if (P.run0 === 6) App.ask('C’est difficile ? C’est normal.', 'Les questions deviennent de plus en plus dures. Tu peux t’arrêter là : on a déjà assez pour te placer.', 'placestop', '', 'Arrêter le test ici');
}
A.placestop = () => { App.unsheet(); const P = App.P; while (P.res.length < LU.placement.length) P.res.push(0); placeEnd(C.applyPlacement(P.res)); };
A.dunno = () => finish({ ok: false, score: 0, html: '' });
function placeEnd(r, full) {
  const P = App.P, L = LU.levels.find(l => l.id === r.start); dropRun(P.key); C.save(); fx('level'); if (full && window.Fx) Fx.confetti(); const ks = r.scores ? Object.keys(r.scores).sort((a, b) => r.scores[a] - r.scores[b]).slice(0, 3) : [];
  P.end = `<div class="hero">${App.kel(170, 'party')}<h1>Niveau estimé : ${C.cefr(C.global())}</h1><p>${plu(r.right, 'bonne réponse', 'bonnes réponses')} sur ${P.quick ? 8 : 25}. Tu commences au chapitre « ${esc(L.title)} ».</p></div>${r.scores ? `<div class="stk">${App.skills()}</div><p class="note"><b>À travailler en premier :</b> ${ks.map(k => C.SK[k].toLowerCase()).join(', ')}. Tes séances en tiendront compte.</p>` : '<p class="mut c">C’est une première estimation. Elle va s’ajuster à chaque exercice, et tu peux passer le test complet quand tu veux dans ton profil.</p>'}<button class="btn" data-a="placeok">Commencer</button>`; App.drawPlay();
}
A.placeok = () => { App.P = null; App.U.tab = 'home'; App.U.sub = []; App.refresh(); };

/* ---------- Fin d'une séance ---------- */
App.gains = async st0 => { const st1 = C.stage(), l = C.xpLevel().l; if (l > st0.l && window.Fx) { App.pendingFx.push(() => { fx('level'); return Fx.levelUp({ stageBefore: st0.s, stageAfter: st1, worn: S().worn, rank: l }); }); C.addCoins(20 * (l - st0.l)); } };
App.rankNow = () => ({ l: S().rankSeen || C.xpLevel().l, s: C.stageAt(S().rankSeen || C.xpLevel().l) });
App.closeGains = () => { const before = App.rankNow(), q = C.claim(), b = C.newBadges(); App.gains(before); S().rankSeen = C.xpLevel().l; C.save(); return { q, b }; };
App.gainsHtml = (q, b) => `${q.map(x => `<p class="gain">${I('target', 22)}<span class="grow"><b>${esc(x.t)} réussie</b><br>${esc(x.l)}</span><span class="num b">+${x.coins}</span>${Coin(20)}</p>`.replace('Objectif du mois réussie', 'Objectif du mois réussi')).join('')}${b.map((x, i) => `<div class="gain">${Medal(1, 'star', i)}<p class="grow"><b>Nouveau trophée</b><br>${esc(x[1])} : ${esc(x[2].toLowerCase())}</p></div>`).join('')}`;
function end() {
  if (App.P.duel) { App.P.end = App.endDuel(App.P); App.P.key = null; fx('done'); return; }
  const P = App.P, s = S(), n = P.ok + P.ko, pct = n ? Math.round(100 * P.ok / n) : 100, d = C.daily(); let title = 'Bien travaillé !', big = false, extra = '';
  if (P.key) dropRun(P.key); const before = App.rankNow();
  if (P.lesson) { const l = s.lessons[P.lesson] || (s.lessons[P.lesson] = { step: 0 }), was = l.step; if (P.step > l.step) l.step = P.step; l.at = C.today(); l.best = Math.max(l.best || 0, pct); C.bump('step'); C.addCoins(10); title = `Étape ${P.step} terminée !`; if (l.step >= 3) { title = P.step === 3 ? 'Leçon terminée !' : title; big = P.step === 3; if (was < 3) { C.addCoins(20); C.notionStart(P.lesson); if (!C.L[P.lesson].track) App.U.walk = P.lesson; } }
    extra = `<div class="steps" aria-label="${l.step} étapes sur 3">${[1, 2, 3].map(i => `<span class="${i <= l.step ? 'on' : ''}">${I(i <= l.step ? 'check' : 'more', 20)}</span>`).join('')}</div>${l.step >= 3 && was < 3 ? '<p class="c mut">Cette notion reviendra toute seule dans quelques jours, pour que tu ne l’oublies pas.</p>' : ''}`; }
  if (P.test != null) { const ok = pct >= 70, was = s.tests[P.test] || 0, k = LU.levels.findIndex(L => L.id === P.test), nx = LU.levels[k + 1]; s.tests[P.test] = Math.max(was, pct); title = ok ? 'Chapitre réussi !' : `${pct} %, il faut 70 %`; big = ok; extra = ok ? (nx ? `<p class="c">Le chapitre « ${esc(nx.title)} » est ouvert.</p>` : '<p class="c">Tu as fini tout le parcours disponible.</p>') : '<p class="c">Pas grave. Tes erreurs sont dans ton carnet : revois-les, puis recommence quand tu veux.</p>'; if (ok && was < 70) { C.addXp(80); C.addCoins(100); App.U.walk = 'test:' + P.test; } }
  if (P.node) { if (!s.nodes[P.node]) { s.nodes[P.node] = C.today(); C.addCoins(15); App.U.walk = P.node; } title = 'Étape réussie !'; }
  if (P.blk) { d.used = (d.used || 0) + P.used; d.done[P.blk] = true; if (!P.lesson && P.test == null) title = { rev: 'Révision terminée !', lis: 'Écoute terminée !', exp: 'Tu as parlé anglais !', lec: 'Lecture terminée !', son: 'Prononciation travaillée !', obj: 'Un pas vers ton objectif !' }[P.blk] || title; }
  const nx = P.blk ? C.nextBlock() : null; if (P.blk && !nx) { title = 'Séance du jour terminée !'; big = true; C.addCoins(25); }
  C.log({ k: P.lesson ? 'les' : P.test != null ? 'test' : 'ex', id: P.lesson || (P.test != null ? String(P.test) : ''), t: P.title, pct, sec: Math.round(P.used) });
  s.rankSeen = s.rankSeen || before.l; const { q, b } = App.closeGains(); fx(big ? 'level' : 'done'); if (big && window.Fx) Fx.confetti(); if (b.length) setTimeout(() => fx('badge'), 700);
  P.end = `<div class="hero">${App.kel(176, big ? 'party' : pct >= 60 ? 'clap' : 'cheer')}<h1>${title}</h1></div>${extra}<div class="trio"><div><b class="num">+${P.xp}</b><span>points</span></div><div><b class="num">+${Math.max(0, s.coins - P.coins0)}</b><span>pièces</span></div><div><b class="num">${pct} %</b><span>réussite</span></div></div>${App.gainsHtml(q, b)}<div class="stk s">${nx ? `<button class="btn" data-a="block" data-v="${nx[0]}">Continuer : ${nx[1].toLowerCase()}</button><button class="btn t" data-a="done">M’arrêter là</button>` : '<button class="btn" data-a="done">Terminer</button>'}</div>`;
}

/* ---------- Lancer ---------- */
Object.assign(A, {
  block: v => { App.P = null; App.G = null; const d = C.daily(), done = d.done[v], key = `blk:${v}:${C.today()}`, blk = done ? null : v; if (!done && S().runs[key]) return App.run({ key, list: [], blk }); const b = C.block(v), N = C.BLOCKS[v];
    if (b.game) return App.playGame(null, blk); if (b.test) return A.test(String(b.test.id), blk); if (b.step) return A.step(b.step.l.id + ':' + b.step.step, null, blk);
    if (!b.list.length) { d.done[v] = true; C.save(); App.toast('Rien à revoir : on passe à la suite.'); const n = C.nextBlock(); return n ? A.block(n[0]) : App.refresh(); } App.run({ key, title: N, list: b.list, blk, budget: C.blockSec() }); },
  step: (v, _, blk) => { const [id, s] = v.split(':'), l = C.L[id], d = C.daily(), n = C.next(), t = C.nextTrack(); if (!blk) blk = n && n.l === l && n.step === +s && d.list.includes('les') && !d.done.les ? 'les' : t && t.l === l && t.step === +s && d.list.includes('obj') && !d.done.obj ? 'obj' : null; App.run({ key: `les:${id}:${s}`, title: l.title, list: S().runs[`les:${id}:${s}`] ? [] : C.step(l, +s), lesson: id, step: +s, blk }); },
  test: (v, blk) => App.run({ key: 'test:' + v, title: 'Examen de chapitre', list: S().runs['test:' + v] ? [] : C.levelTest(LU.levels.find(l => l.id === +v)), test: +v, blk: typeof blk === 'string' ? blk : null }),
  practice: v => { const l = C.L[v], n = l.sents.length, i = C.shuffle([...Array(n).keys()]), g = C.mastery(v), k = C.mk; App.run({ title: l.notion, list: [g === 0 ? k.again(l) : k.rule(l, 0), k.gap(l, i[0]), k.order(l, i[1]), k.spot(l, 0), k.conj(l), k.toEn(l, i[2], g < 2), k.mcq(l, 1), k.memo(l, i[3]), k.fix(l, 1), k.toEn(l, i[4], false), k.life(l)].filter(Boolean) }); },
  repeat: () => { const { st, bts } = C.pool(), all = C.shuffle([...st, ...bts.slice(0, 6)]).slice(0, 8); App.run({ title: 'Répéter', list: all.map(l => C.mk.speak(l, Math.floor(Math.random() * l.sents.length))) }); },
  fixerrs: () => App.run({ title: 'Mes erreurs', list: S().errs.filter(e => !e.done).map(e => { const x = C.errEx(e); if (x) x.fromErr = true; return x; }).filter(Boolean).slice(0, 12) }), revwords: () => App.run({ title: 'Mes mots', list: C.dueWords().slice(0, 25).map(C.wordEx) }),
  revnode: v => { const L = LU.levels.find(x => v === x.id + '-rev'), out = []; L.lessons.slice(0, 2).forEach(l => { const n = l.sents.length, i = C.shuffle([...Array(n).keys()]); out.push(C.mk.gap(l, i[0]), C.mk.spot(l, 1), C.mk.memo(l, i[1]), C.mk.toEn(l, i[2], true), C.mk.toFr(l, i[3])); C.shuffle(l.words).slice(0, 2).forEach(w => out.push(C.wordEx('w:' + w[0].toLowerCase()))); }); App.run({ key: 'node:' + v, title: 'Révision du chapitre', list: C.shuffle(out), node: v }); },
  readdoc: v => App.run({ title: 'Lecture', list: [C.mk.doc(LU.docs.find(d => d.id === v))] }), film: v => App.run({ title: 'Mini-film', list: [C.mk.story(Stories.LIST.find(d => d.id === v))] }), pic: v => { const s = Scenes.LIST.find(d => d.id === v); App.run({ title: s.title, list: [C.mk.scene(s), C.mk.desc(s)] }); },
});
void RI; void nb; void mmss;
})();
