/* Level Up English — moteur (aucun accès à l'écran ici, testable dans Node). */
(function () {
'use strict';
const LU = window.LU;
const DAY = 864e5, KEY = 'levelup-v1';
const pad = n => String(n).padStart(2, '0');
const C = window.Core = {};
C.now = () => new Date();
const ymd = C.ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = C.today = () => ymd(C.now());
const addDays = C.addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return ymd(new Date(y, m - 1, d + n)); };
const diffDays = C.diffDays = (a, b) => { const p = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((p(b) - p(a)) / DAY); };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const shuffle = C.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const hash = t => { let h = 2166136261; for (const c of t) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

/* ---------- Données ---------- */
const SK = C.SK = { voc: 'Vocabulaire', gram: 'Grammaire', conj: 'Conjugaison', ce: 'Compréhension écrite', co: 'Compréhension orale', ee: 'Expression écrite', eo: 'Expression orale' };
const fresh = () => ({ v: 2, name: '', who: '', job: '', avatar: 'kelvin', goals: [], interests: [], self: '', exam: '', mins: 15, theme: 'auto', motion: 'auto', sound: true, slow: false, voice: '', accent: 'gb', placed: null, xp: 0, coins: 0, owned: {}, worn: {},
  lessons: {}, tests: {}, nodes: {}, items: {}, notions: {}, skills: { voc: 0, gram: 0, conj: 0, ce: 0, co: 0, ee: 0, eo: 0 }, errs: [], days: {}, badges: {}, daily: null, talks: {}, mocks: [], dossier: {}, seen: {}, cnt: {}, claimed: [], hist: [], runs: {}, talkRuns: {}, stories: {}, docs: {}, pron: {}, duels: [] });
let S = C.S = fresh();
C.broken = false;
C.load = () => { try { const o = window.Store ? window.Store.boot() : JSON.parse(localStorage.getItem(KEY) || 'null'); if (o) C.adopt(o); } catch (e) { C.broken = true; } return C.S; };
/* Anciennes sauvegardes (v1) : tout est gardé ; seules les nouvelles cases sont ajoutées. */
C.adopt = o => { if (!o || ![1, 2].includes(o.v) || typeof o.lessons !== 'object' || typeof o.items !== 'object') throw new Error('format'); const f = fresh(), old = o.v === 1; S = C.S = Object.assign(f, o, { v: 2, skills: Object.assign(f.skills, o.skills) });
  const shift = o.who == null && !S.placed && S.ob > 2;
  if (o.job == null && S.goals && S.goals.includes('bts') || old && S.placed) { S.job = S.job || 'industrie'; S.who = S.who || 'bts'; } if (old && S.placed) { S.goals = S.goals.length ? S.goals : ['bts']; S.coins = S.coins || Math.round(S.xp / 8); S.hist = S.hist || []; } ['owned', 'worn', 'nodes', 'stories', 'docs', 'pron', 'runs', 'talkRuns'].forEach(k => { if (!S[k] || typeof S[k] !== 'object') S[k] = {}; }); ['goals', 'interests', 'claimed', 'hist', 'duels', 'errs', 'mocks'].forEach(k => { if (!Array.isArray(S[k])) S[k] = []; }); if (shift) S.ob += 1 + (C.asksJob() ? 1 : 0); if (window.Store && Store.attach) Store.attach(S); return S; };
C.save = () => { if (window.Store) { window.Store.save(S); return !window.Store.problem; } try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { C.broken = true; return false; } };
C.init_ = fresh; C.reset = () => { S = C.S = fresh(); C.save(); };

/* ---------- Objectifs et goûts : ils décident des parcours, conversations et documents proposés ---------- */
C.GOALS = [['voyage', 'Voyager', ['voyage']], ['parler', 'Parler couramment', ['series', 'voyage']], ['films', 'Comprendre films et séries', ['series']], ['ecole', 'Avoir de meilleures notes', ['brevet']], ['brevet', 'Préparer le brevet', ['brevet']], ['bac', 'Préparer le bac', ['bac']], ['bts', 'Préparer un BTS', ['pro', 'sup']], ['sup', 'Réussir mes études', ['sup', 'pro']], ['entretien', 'Réussir un entretien', ['entretien']], ['pro', 'Anglais professionnel', ['pro', 'entretien']], ['plaisir', 'Pour le plaisir', ['sport', 'series']]];
C.LIKES = [['voyage', 'Voyages'], ['films', 'Films et séries'], ['musique', 'Musique'], ['sport', 'Sport'], ['cuisine', 'Cuisine'], ['jeux', 'Jeux vidéo'], ['sciences', 'Sciences'], ['animaux', 'Animaux'], ['techno', 'Technologie'], ['mode', 'Mode'], ['lecture', 'Lecture'], ['nature', 'Nature']];
C.MINS = [5, 10, 15, 20, 30, 45, 60];
C.track = id => LU.tracks.find(t => t.id === id);
/* Qui utilise l'appli : la situation choisit les objectifs proposés, le domaine choisit les leçons de métier. */
C.WHO = [['eleve', 'Au collège ou au lycée', 'Brevet, bac, meilleures notes', 'school'], ['bts', 'En BTS', 'Épreuve d’anglais et examens blancs', 'cap'], ['sup', 'En licence, master ou école', 'Mémoire, oral, e-mails aux professeurs', 'book'], ['travail', 'Je travaille', 'L’anglais utile dans ton métier', 'user'], ['moi', 'Juste pour moi', 'Voyages, films, culture, curiosité', 'star']];
C.JOBS = [['industrie', 'Opérateur, industrie', 'Production, sécurité, qualité', 'flask', 'bts'], ['archi', 'Architecture d’intérieur', 'Plans, ambiance, matériaux, clients', 'home', 'archi'], ['autre', 'Un autre domaine', 'Anglais professionnel général. D’autres métiers arriveront plus tard.', 'more', null]];
C.asksJob = () => ['bts', 'sup', 'travail'].includes(S.who); C.jobTrack = () => { const j = C.JOBS.find(x => x[0] === S.job); return j && j[4] && C.track(j[4]) ? j[4] : null; };
C.goalList = () => { const no = { eleve: ['bts', 'sup'], bts: ['ecole', 'brevet', 'bac', 'sup'], sup: ['ecole', 'brevet', 'bac', 'bts'], travail: ['ecole', 'brevet', 'bac', 'bts', 'sup'], moi: ['ecole', 'brevet', 'bac', 'bts', 'sup'] }[S.who] || []; return C.GOALS.filter(g => S.goals.includes(g[0]) || !no.includes(g[0])); };
C.setWho = v => { const auto = { bts: 'bts', sup: 'sup', travail: 'pro' }, was = auto[S.who], now = auto[v]; if (was && was !== now) S.goals = S.goals.filter(g => g !== was); S.who = v; if (!C.asksJob()) S.job = ''; const bad = { eleve: ['bts', 'sup'], bts: ['ecole', 'brevet', 'bac'], sup: ['ecole', 'brevet', 'bac'], travail: ['ecole', 'brevet', 'bac'], moi: ['ecole', 'brevet', 'bac'] }[v] || []; S.goals = S.goals.filter(g => !bad.includes(g)); if (now && !S.goals.includes(now)) S.goals = [now, ...S.goals].slice(0, 3); C.daily().list = null; };
C.examiner = () => LU.examiner.filter(q => !q.job || q.job === S.job).map(q => { const n = S.job !== 'industrie' && LU.neutral && LU.neutral[q.q]; return n ? Object.assign({}, q, { model: n[0], modelFr: n[1] }) : q; });
C.myTracks = () => { const o = [], jt = C.jobTrack(), W = S.goals.some(g => ['bts', 'sup', 'pro', 'entretien'].includes(g)); if (jt && W) o.push(jt); S.goals.forEach(g => { const G = C.GOALS.find(x => x[0] === g); if (G) G[2].forEach(t => { if (!o.includes(t) && C.track(t)) o.push(t); }); }); if (S.interests.includes('voyage') && !o.includes('voyage') && C.track('voyage')) o.push('voyage'); if (S.interests.includes('films') && !o.includes('series') && C.track('series')) o.push('series'); if (S.interests.includes('sport') && !o.includes('sport') && C.track('sport')) o.push('sport'); if (jt && !o.includes(jt)) o.push(jt); return o; };

C.init = () => {
  LU.levels.sort((a, b) => a.id - b.id);
  C.L = {}; C.W = {}; C.order = [];
  LU.levels.forEach(L => L.lessons.forEach(l => { l.lvl = L.id; C.L[l.id] = l; C.order.push(l.id); }));
  if (LU.bts.length && !LU.tracks.some(t => t.id === 'bts')) LU.tracks.unshift({ id: 'bts', kind: 'metier', title: 'Industrie et production', blurb: 'L’atelier, la sécurité, la qualité.', icon: 'flask', world: 'industrie', lessons: LU.bts });
  LU.bts.forEach(l => { l.lvl = 5; l.bts = true; });
  LU.tracks.forEach(t => t.lessons.forEach(l => { l.track = t.id; C.L[l.id] = l; }));
  const lex = C.lex = new Set();
  const feed = t => toks(t).forEach(w => lex.add(w));
  Object.values(C.L).forEach(l => {
    l.words.forEach(w => { const k = 'w:' + w[0].toLowerCase(); if (!C.W[k]) C.W[k] = { k, en: w[0], fr: w[1], em: w[2], ex: w[3], exFr: w[4], lid: l.id, lvl: l.lvl == null ? 1 : l.lvl, sents: [] }; feed(w[0]); feed(w[3]); });
    l.sents.forEach(s => { feed(s.en); s.alt.forEach(feed); s.gap.forEach(feed); });
    l.listen.lines.forEach(x => feed(x[1])); feed(l.write.model); const m = LU.more[l.id]; if (m) { (m.again ? m.again.ex : []).forEach(x => feed(x[0])); if (m.life) m.life.models.forEach(x => feed(x[0])); (m.errs || []).forEach(x => feed(x[1])); } l.free.forEach(f => feed(f.model)); l.rule.ex.forEach(e => feed(e[0]));
  });
  LU.talks.forEach(t => t.turns.forEach(u => { feed(u.en); u.models.forEach(m => feed(m[0])); }));
  // phrases qui contiennent chaque mot : pour le revoir dans des phrases différentes
  const all = []; Object.values(C.L).forEach(l => { l.sents.forEach((s, i) => all.push({ en: s.en, fr: s.fr, lid: l.id, i, lvl: l.lvl, trk: l.track, n: ' ' + toks(s.en).join(' ') + ' ' })); l.words.forEach(w => all.push({ en: w[3], fr: w[4], lid: l.id, i: -1, lvl: l.lvl, trk: l.track, n: ' ' + toks(w[3]).join(' ') + ' ' })); });
  Object.values(C.W).forEach(w => { const b = toks(w.en.replace(/^to /, '')).join(' '); if (b) w.sents = all.filter(s => s.n.includes(' ' + b + ' ')); });
};

/* ---------- Comparer une réponse ---------- */
const UKUS = { color: 'colour', favorite: 'favourite', center: 'centre', organize: 'organise', organization: 'organisation', realize: 'realise', neighbor: 'neighbour', labor: 'labour', liter: 'litre', liters: 'litres', meter: 'metre', meters: 'metres', traveling: 'travelling', program: 'programme', gray: 'grey', movie: 'film', movies: 'films', okay: 'ok', analyze: 'analyse', optimize: 'optimise', minimize: 'minimise', recognize: 'recognise', behavior: 'behaviour', learned: 'learnt', mom: 'mum', maneuver: 'manoeuvre', gonna: 'going to', wanna: 'want to' };
const NUM = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const TENS = { thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, twenty: 20 };
const base = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\b([ap])\.\s?m\b\.?/g, '$1m').replace(/(\d)([ap]m)\b/g, '$1 $2').replace(/\b(does|do|did|is|are|was|were|has|have|had|could|would|should|must|ca|wo)nt\b/g, "$1n't").replace(/\bim\b/g, "i'm").replace(/\bwilln't\b/g, 'willnt').replace(/%/g, ' percent ').replace(/°\s*c\b/g, ' degrees ').replace(/(\d)[ ,](?=\d{3}\b)/g, '$1').replace(/(\d)\.(\d)/g, '$1point$2').replace(/[^a-z0-9à-ÿœ' ]/g, ' ').replace(/\s+/g, ' ').trim();
function wordsOut(t) {
  const a = t.split(' ').map(w => UKUS[w] || w).join(' ').split(' '), out = [];
  for (let i = 0; i < a.length; i++) { const w = a[i]; if (TENS[w] != null) { const u = NUM.indexOf(a[i + 1]); if (u > 0 && u < 10) { out.push(String(TENS[w] + u)); i++; } else out.push(String(TENS[w])); } else { const n = NUM.indexOf(w); out.push(n > 1 ? String(n) : w); } }
  return out.join(' ');
}
function variants(s) {
  let t = ' ' + base(s) + ' ';
  t = t.replace(/ let's /g, ' let us ').replace(/ can't /g, ' can not ').replace(/ cannot /g, ' can not ').replace(/ won't /g, ' will not ').replace(/ shan't /g, ' shall not ').replace(/ i'm /g, ' i am ').replace(/'re /g, ' are ').replace(/'ve /g, ' have ').replace(/'ll /g, ' will ').replace(/n't /g, ' not ').replace(/ o'clock /g, ' oclock ');
  let vs = [t];
  const split = (rx, reps) => { for (let g = 0; g < 4; g++) { const nx = []; let hit = false; vs.forEach(v => { if (rx.test(v)) { hit = true; reps.forEach(r => nx.push(v.replace(rx, r))); } else nx.push(v); }); vs = nx.slice(0, 24); if (!hit) break; } };
  split(/([a-z])'s /, ['$1 is ', '$1 has ', '$1~s ']); split(/([a-z])'d /, ['$1 would ', '$1 had ']);
  return [...new Set(vs.map(v => wordsOut(v.replace(/~s/g, "'s").replace(/s' /g, "s ").trim().replace(/\s+/g, ' '))))];
}
const canon = C.canon = s => variants(s)[0];
function toks(s) { return base(s).split(' ').filter(Boolean); }
const lev = C.lev = (a, b) => { if (Math.abs(a.length - b.length) > 2) return 9; const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); } return d[a.length][b.length]; };
/* alignement mot à mot : [donné|null, attendu|null] */
function align(g, e) {
  const n = g.length, m = e.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0)); const cost = (a, b) => a === b ? 0 : (lev(a, b) <= Math.max(1, Math.floor(b.length / 3)) || stem(a) === stem(b) || sameFam(a, b)) ? .8 : 1.5;
  for (let i = 1; i <= n; i++) d[i][0] = i; for (let j = 1; j <= m; j++) d[0][j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost(g[i - 1], e[j - 1]));
  const out = []; let i = n, j = m;
  while (i || j) { if (i && j && Math.abs(d[i][j] - d[i - 1][j - 1] - cost(g[i - 1], e[j - 1])) < 1e-9) out.unshift([g[--i], e[--j]]); else if (i && Math.abs(d[i][j] - d[i - 1][j] - 1) < 1e-9) out.unshift([g[--i], null]); else out.unshift([null, e[--j]]); }
  return { pairs: out, cost: d[n][m] };
}
const stem = w => w.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '');
const BE = ['am', 'is', 'are', 'was', 'were', 'be', 'been'], HAVE = ['have', 'has', 'had'], DO = ['do', 'does', 'did'], ART = ['a', 'an', 'the'], PREP = ['in', 'on', 'at', 'to', 'for', 'of', 'from', 'by', 'with', 'into', 'about', 'since', 'during'], POSS = ['my', 'your', 'his', 'her', 'its', 'our', 'their'], SUBJ = ['i', 'you', 'he', 'she', 'it', 'we', 'they'];
const FAM = [BE, HAVE, DO, ART, PREP, POSS, SUBJ, ['will', 'would', 'can', 'could', 'must', 'should', 'may', 'might']];
const sameFam = (a, b) => FAM.some(f => f.includes(a) && f.includes(b));
/* Explication en français de la première vraie différence. */
function diagnose(pairs, given, exp) {
  const bad = pairs.filter(p => p[0] !== p[1]); if (!bad.length) return '';
  if (given.length === exp.length && given.slice().sort().join(' ') === exp.slice().sort().join(' ')) return 'Tu as tous les bons mots, mais pas dans le bon ordre. En anglais : qui + verbe + quoi + où + quand.';
  const i = pairs.findIndex(p => p[0] !== p[1]), [g, e] = pairs[i]; const prev = (pairs.slice(0, i).reverse().find(p => p[1]) || [])[1];
  const miss = bad.filter(p => !p[0]).map(p => p[1]), extra = bad.filter(p => !p[1]).map(p => p[0]);
  if (miss.some(w => DO.includes(w))) { const w = miss.find(x => DO.includes(x)); return `Il manque l'auxiliaire « ${w} ». On en a besoin pour poser une question ou dire non.`; }
  if (miss.includes('not')) return 'Il manque « not » : la phrase doit être négative.';
  if (g && e) {
    if (BE.includes(g) && BE.includes(e)) return `Le verbe « be » change avec la personne et le temps : ici c'est « ${e} », pas « ${g} ».`;
    if (HAVE.includes(g) && HAVE.includes(e)) return `Ici c'est « ${e} », pas « ${g} ». Au présent : he / she / it → has, les autres → have.`;
    if ((g === 'a' && e === 'an') || (g === 'an' && e === 'a')) return `« an » devant un son de voyelle, « a » devant un son de consonne : ici « ${e} ».`;
    if (sameFam(g, e) && PREP.includes(e)) return `Le petit mot (préposition) n'est pas le bon : « ${e} » et pas « ${g} ».`;
    if (POSS.includes(g) && POSS.includes(e)) return `Le possessif dépend de la personne qui possède : ici « ${e} », pas « ${g} ».`;
    if (stem(g) === stem(e) || stem(g) + 'e' === stem(e) || stem(e) + 'e' === stem(g)) {
      if (/ing$/.test(e)) return `Il faut la forme en -ing ici : « ${e} ».`; if (/ing$/.test(g)) return `Pas de -ing ici : « ${e} ».`;
      if (/ed$/.test(e)) return `C'est au passé : le verbe prend -ed → « ${e} ».`; if (/ed$/.test(g)) return `Pas de -ed ici : « ${e} ».`;
      if (/s$/.test(e) && !/s$/.test(g)) return ['he', 'she', 'it'].includes(prev) ? `Avec ${prev}, le verbe prend un -s : « ${e} ».` : `Il manque le -s : « ${e} » (pluriel, ou verbe avec he / she / it).`;
      if (/s$/.test(g) && !/s$/.test(e)) return `Le -s est en trop : « ${e} ».`;
    }
    return `« ${e} » était attendu à la place de « ${g} ».`;
  }
  if (miss.some(w => ART.includes(w)) && miss.length === 1) return `Il manque le petit mot « ${miss[0]} » devant le nom.`;
  if (extra.length && ART.includes(extra[0]) && !miss.length) return `« ${extra[0]} » est en trop : ici, l'anglais ne met pas d'article.`;
  if (miss.some(w => BE.includes(w))) return `Il manque le verbe « be » (${miss.find(w => BE.includes(w))}). Une phrase anglaise a toujours un verbe.`;
  if (miss.length) return `Il manque : « ${miss.join(' … ')} ».`; return `En trop : « ${extra.join(' … ')} ».`;
}
/* Réponse en anglais. → {ok, typo, best, pairs, msg} */
C.checkEn = (given, answers, strict) => {
  const gv = variants(given); if (!gv[0]) return { ok: false, empty: true, best: answers[0], pairs: [], msg: '' };
  let best = null;
  for (const a of answers) for (const ev of variants(a)) for (const g of gv) {
    if (g === ev) return { ok: true, best: a, pairs: [], msg: '' };
    const gt = g.split(' '), et = ev.split(' '), al = align(gt, et); if (!best || al.cost < best.cost) best = { cost: al.cost, a, gt, et, pairs: al.pairs };
  }
  const bad = best.pairs.filter(p => p[0] !== p[1]);
  const typo = !strict && bad.length <= Math.max(1, Math.floor(best.et.length / 5)) && bad.every(([g, e]) => g && e && e.length >= 4 && lev(g, e) === 1 && g !== e + 's' && e !== g + 's' && !C.lex.has(g) && !/^\d+$/.test(g));
  if (typo) return { ok: true, typo: true, best: best.a, pairs: best.pairs, msg: bad.map(p => `« ${p[1]} » (tu as écrit « ${p[0]} »)`).join(', ') };
  return { ok: false, best: best.a, pairs: best.pairs, msg: diagnose(best.pairs, best.gt, best.et) };
};
/* Réponse en français : plus souple. ok | close (la personne juge elle-même) */
const plain = C.plain = s => String(s).toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`-]/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const FRS = new Set('le la les l un une des de du d a au aux et en ce cette c est que qu se s y ne n pas'.split(' '));
const frKey = s => plain(s).replace(/\bne\b|\bn\b/g, ' ').replace(/\bnous sommes\b/g, 'on est').replace(/\best ce que\b/g, '').replace(/\bvotre\b/g, 'ton').replace(/\bvos\b/g, 'tes').replace(/\bvous\b/g, 'tu').replace(/\btoi\b/g, 'tu').replace(/\s+/g, ' ').trim();
const frStem = w => w.replace(/(ez|es|ent|e|s|x|t)$/, '');
C.checkFr = (given, answers) => {
  const g = frKey(given); if (!g) return { ok: false, empty: true, best: answers[0] };
  let top = 0, best = answers[0];
  for (const a of answers) { const e = frKey(a); if (e === g) return { ok: true, best: a }; const A = g.split(' ').filter(w => !FRS.has(w)).map(frStem), B = e.split(' ').filter(w => !FRS.has(w)).map(frStem); if (!A.length || !B.length) continue; const used = new Set(); let hit = 0; B.forEach(b => { const i = A.findIndex((x, j) => !used.has(j) && (x === b || (b.length > 4 && lev(x, b) === 1))); if (i >= 0) { used.add(i); hit++; } }); const f = 2 * hit / (A.length + B.length); if (f > top) { top = f; best = a; } }
  const neg = s => /\bpas\b|\bjamais\b|\baucun|\brien\b|\bplus\b/.test(plain(s));
  if (top >= .95 && neg(given) === neg(best)) return { ok: true, best }; return { ok: false, close: top >= .5, best };
};
C.checkWordFr = (given, fr) => { const alts = fr.split('/').map(x => x.trim()).filter(Boolean); const strip = s => plain(String(s).replace(/\(.*?\)/g, '')).replace(/^(j|je) /, '').replace(/^(ai|suis) (?=.)/, '').replace(/^(le|la|les|l|un|une|des|du|de|se|s) /, '').trim(); const g = strip(given); const ok = alts.some(a => { const e = strip(a.replace(/\(.*?\)/g, '')); return e === g || (e.length > 4 && lev(e, g) === 1); }); return { ok, empty: !g, best: fr }; };
C.checkWordEn = (given, en) => { const s = x => canon(x).replace(/^(to|a|an|the) /, ''); const g = s(given), e = s(en); if (g === e) return { ok: true, best: en }; if (e.length >= 5 && lev(g, e) === 1 && !C.lex.has(g)) return { ok: true, typo: true, best: en, msg: `« ${en} »` }; return { ok: false, empty: !g, best: en, msg: '' }; };

/* Expression libre : présence des idées attendues + erreurs classiques. Jamais présenté comme une correction complète. */
const has = (vs, k) => { const e = variants(k)[0]; return vs.some(v => (' ' + v + ' ').includes(' ' + e + ' ') || (e.length >= 4 && !e.includes(' ') && (' ' + v).includes(' ' + e))); };
const LINT = [
  [/\bi (have|has) (got )?\d+ years?( old)?\b/, "L'âge se dit avec « be » : I am 20 (years old)."], [/\bi am agree\b/, '« I agree », sans « am ».'], [/\b(he|she|it) (work|live|like|want|need|use|make|go|do|have|play|start|help|say|take)\b/, 'Avec he / she / it, le verbe prend un -s (works, goes, has…).'],
  [/\b(he|she|it) do not\b/, 'Avec he / she / it : « does not » (doesn’t).'], [/\b(i|you|we|they) does\b/, 'Avec I / you / we / they : « do ».'], [/\bdid not \w+ed\b/, 'Après « didn’t », le verbe reste à la base : didn’t work.'], [/\bdoes not \w+[^s]s\b/, 'Après « doesn’t », le verbe ne prend pas de -s.'],
  [/\b(informations|advices|equipments|furnitures|homeworks|softwares)\b/, 'Ce mot ne prend pas de -s en anglais (information, advice, equipment…).'], [/\bpeoples\b/, '« people » est déjà un pluriel.'], [/\bpeople is\b/, '« people are » : people est un pluriel.'], [/\bsince \d+ (day|days|week|weeks|month|months|year|years|hour|hours)\b/, 'Une durée se dit avec « for » : for 2 years. « since » = depuis une date.'],
  [/\bmore (better|bigger|easier|safer|faster|cheaper)\b/, 'Pas de « more » devant un adjectif en -er : better, safer…'], [/\b(can|must|should|will|could|would) to\b/, 'Après can / must / should / will, pas de « to ».'], [/\bwant (that )?(he|she|you|they)\b/, '« want » + personne + to : I want you to help.'], [/\bin the morning at\b/, "On dit d'abord l'heure : at 6 in the morning."],
  [/\bi am (work|live|like|go|have|want)\b/, 'Pas de « am » devant un verbe simple : I work (ou I am working).'], [/\b(a) (engineer|apprentice|hour|important|office|operator|industrial|accident|exam|example|idea|incident|alarm)\b/, '« an » devant un son de voyelle : an apprentice.'], [/\ban (company|job|pump|valve|filter|team|uniform|university|student|factory|reactor)\b/, '« a » devant un son de consonne : a company.'], [/\bi am apprentice\b|\bi am (student|operator|technician)\b/, 'Un métier prend un article : I am an apprentice.'], [/\bdepend of\b|\bdepends of\b/, '« depend on », pas « of ».'], [/\bresponsible of\b/, '« responsible for », pas « of ».'], [/\binterested by\b/, '« interested in », pas « by ».'], [/\blisten (music|the|a|to to)\b/, '« listen to » : I listen to music.'], [/\bexplain me\b/, '« explain to me ».'], [/\bactually i am 1st\b/, '']
];
C.checkFree = (text, must, min) => {
  const vs = variants(text), t = vs[0], n = t ? t.split(' ').length : 0, hits = must.map(g => g.some(k => has(vs, k))), notes = [];
  LINT.forEach(([rx, m]) => { if (m && rx.test(t) && !notes.includes(m)) notes.push(m); });
  if (/(^|[\s,.;])i([\s'’]|$)/.test(text)) notes.push('« I » (je) s’écrit toujours en majuscule.');
  const spell = []; toks(text).forEach(w => { if (w.length >= 5 && !C.lex.has(w) && !w.includes("'") && spell.length < 4) { const c = [...C.lex].find(x => x.length >= 5 && x[0] === w[0] && lev(x, w) === 1 && stem(x) !== stem(w)); if (c) spell.push([w, c]); } });
  const ideas = hits.filter(Boolean).length / Math.max(1, must.length), len = Math.min(1, n / Math.max(1, min || 3));
  const score = Math.round(100 * (ideas * .65 + len * .2 + Math.max(0, 1 - notes.length * .34) * .15));
  return { n, hits, notes, spell, ideas, score, ok: n >= 2 && ideas >= .6 && len >= .6 };
};
C.checkPoints = (text, points) => { const t = plain(text); const r = points.map(p => p.k.every(g => g.some(k => t.includes(plain(k))))); return { hits: r, pts: points.reduce((a, p, i) => a + (r[i] ? p.w : 0), 0) }; };
/* Reconnaissance vocale : quels mots attendus ont été entendus ? (pas un score de prononciation) */
C.heard = (alts, target) => { const e = variants(target)[0].split(' '); let best = null; alts.forEach(a => variants(a).forEach(v => { const al = align(v.split(' '), e).pairs, ok = al.filter(p => p[1] && p[0] === p[1]).length; if (!best || ok > best.ok) best = { ok, text: a, words: al.filter(p => p[1]).map(p => [p[1], p[0] === p[1]]) }; })); return best ? Object.assign(best, { total: e.length, good: best.ok / e.length >= .8 }) : { ok: 0, total: e.length, words: e.map(w => [w, false]), text: '', good: false }; };

/* ---------- Mémoire espacée ---------- */
const IV = C.IV = [1, 3, 7, 14, 30];
C.learn = k => { if (!S.items[k]) { S.items[k] = { b: 0, e: 1, due: addDays(today(), 1), ok: 0, ko: 0, last: today() }; const d = C.day(); d.nw = (d.nw || 0) + 1; } };
C.review = (k, ok) => {
  const t = today(); if (!S.items[k]) { C.learn(k); if (!ok) { S.items[k].ko++; S.items[k].bad = t; } return; }
  const it = S.items[k];
  if (ok) { it.ok++; it.e = Math.min(1.3, it.e + .05); if (it.due <= t && it.bad !== t) { it.b = Math.min(5, it.b + 1); it.due = addDays(t, Math.max(1, Math.round(IV[Math.min(it.b, 4)] * it.e))); } }
  else { it.ko++; it.e = Math.max(.5, it.e - .2); it.b = Math.max(0, it.b - 2); it.due = addDays(t, 1); it.bad = t; }
  it.last = t;
};
C.dueWords = () => Object.keys(S.items).filter(k => C.W[k] && S.items[k].due <= today()).sort((a, b) => S.items[a].e - S.items[b].e || (S.items[a].due < S.items[b].due ? -1 : 1));
C.hardWords = () => Object.keys(S.items).filter(k => C.W[k] && S.items[k].ko >= 2 && S.items[k].b < 3).sort((a, b) => S.items[b].ko - S.items[a].ko);
C.mastered = () => Object.keys(S.items).filter(k => C.W[k] && S.items[k].b >= 3).length;
C.known = () => Object.keys(S.items).filter(k => C.W[k]).length;
C.notionHit = (lid, ok) => { const n = S.notions[lid] || (S.notions[lid] = { m: .5, n: 0 }); n.m += .18 * ((ok ? 1 : 0) - n.m); n.n++; n.at = today(); if (n.due) { if (ok) { if (n.due <= today() && n.bad !== today()) { n.b = Math.min(4, (n.b || 0) + 1); n.due = addDays(today(), IV[n.b]); } } else if (n.m < .6) { n.b = Math.max(0, (n.b || 0) - 1); n.due = addDays(today(), 1); n.bad = today(); } } };
C.notionStart = lid => { const n = S.notions[lid] || (S.notions[lid] = { m: .5, n: 0 }); if (!n.due) { n.b = 0; n.due = addDays(today(), n.m < .5 ? 1 : 2); } };
C.dueNotions = () => Object.keys(S.notions).filter(l => C.L[l] && S.notions[l].due && S.notions[l].due <= today()).sort((a, b) => S.notions[a].m - S.notions[b].m);
/* 0 = a du mal, 1 = en cours, 2 = maîtrise : règle l'aide et la difficulté des exercices. */
C.mastery = lid => { const n = S.notions[lid]; if (!n || n.n < 4) return 1; return n.m < .55 ? 0 : n.m >= .82 && n.n >= 8 ? 2 : 1; };
C.weakNotions = () => Object.keys(S.notions).filter(l => C.L[l] && S.notions[l].n >= 4 && S.notions[l].m < .72).sort((a, b) => S.notions[a].m - S.notions[b].m);
C.strongNotions = () => Object.keys(S.notions).filter(l => C.L[l] && S.notions[l].n >= 8 && S.notions[l].m >= .85);
/* Compétences 0-100 : une réussite tire vers le niveau de l'exercice, une erreur vers un niveau plus bas. */
C.skillHit = (sk, lvl, ok, w = 1) => { if (S.skills[sk] == null) return; const p = S.skills[sk], tgt = ok ? lvl * 10 : Math.max(0, (lvl - 3) * 10); if ((ok && tgt > p) || (!ok && tgt < p)) S.skills[sk] = +(p + .05 * w * (tgt - p)).toFixed(2); };
C.cefr = p => p < 30 ? 'A1' : p < 50 ? 'A2' : p < 60 ? 'A2+' : p < 80 ? 'B1' : p < 90 ? 'B1+' : p < 106 ? 'B2' : 'C1'; C.MAX = 120;
C.global = () => { const v = Object.values(S.skills); return v.reduce((a, b) => a + b, 0) / v.length; };

/* ---------- Carnet d'erreurs ---------- */
C.logErr = (ex, given, good, why) => { const id = ex.src || (ex.t + ':' + good); let e = S.errs.find(x => x.id === id); if (!e) { e = { id, lid: ex.lid || '', n: 0 }; S.errs.unshift(e); } Object.assign(e, { at: today(), q: ex.err || ex.q || '', given: String(given || '').slice(0, 300), good, why, ok: 0, done: false }); e.n++; S.errs.sort((a, b) => a.at < b.at ? 1 : -1); if (S.errs.length > 400) S.errs.length = 400; };
C.errOk = id => { const e = S.errs.find(x => x.id === id); if (e && !e.done) { e.ok++; if (e.ok >= 2) { e.done = true; bump('fixed'); } } };

/* ---------- Exercices ---------- */
const EST = C.EST = { rule: 28, again: 25, card: 11, spot: 16, memo: 30, conj: 28, life: 70, scene: 40, desc: 90, story: 110, doc: 90, ear: 14, pairs: 30, img: 25, mcq: 13, word: 16, gap: 15, order: 25, toEn: 38, toFr: 34, dict: 36, fix: 32, listen: 65, read: 65, speak: 24, write: 170, free: 70 };
const src = (l, k, i) => `${l.id}|${k}|${i}`;
const wsk = l => l.skill;
const mk = C.mk = {
  gap: (l, i) => { const s = l.sents[i], g = s.gap[0]; return { t: 'gap', src: src(l, 's', i), lid: l.id, lvl: l.lvl, skill: wsk(l), q: 'Complète la phrase', en: s.en, fr: s.fr, gap: g, a: g, opts: shuffle(s.gap), why: s.why }; },
  order: (l, i) => { const s = l.sents[i]; return { t: 'order', src: src(l, 's', i), lid: l.id, lvl: l.lvl, skill: wsk(l), q: 'Remets les mots dans le bon ordre', fr: s.fr, a: s.en, alt: s.alt, why: s.why }; },
  toEn: (l, i, tiles) => { const s = l.sents[i]; return { t: 'toEn', tiles, src: src(l, 's', i), lid: l.id, lvl: l.lvl, skill: 'ee', q: 'Traduis en anglais', fr: s.fr, a: s.en, alt: s.alt, extra: s.gap.slice(1), why: s.why }; },
  toFr: (l, i) => { const s = l.sents[i]; return { t: 'toFr', src: src(l, 's', i), lid: l.id, lvl: l.lvl, skill: 'ce', q: 'Traduis en français', en: s.en, a: s.fr, alt: s.altFr, why: s.why }; },
  dict: (l, i, tiles) => { const s = l.sents[i]; return { t: 'dict', tiles, src: src(l, 's', i), lid: l.id, lvl: l.lvl, skill: 'co', q: 'Écoute et écris la phrase', a: s.en, fr: s.fr, alt: [], extra: s.gap.slice(1), why: s.why }; },
  speak: (l, i) => { const s = l.sents[i]; return { t: 'speak', src: src(l, 's', i), lid: l.id, lvl: l.lvl, skill: 'eo', q: 'Répète à voix haute', a: s.en, fr: s.fr, why: '' }; },
  fix: (l, i) => { const f = l.fix[i]; return { t: 'fix', src: src(l, 'f', i), lid: l.id, lvl: l.lvl, skill: wsk(l), q: "Trouve l'erreur et corrige", bad: f.bad, a: f.good, alt: f.alt || [], why: f.why, err: f.bad }; },
  mcq: (l, i) => { const q = l.qcm[i]; return { t: 'mcq', src: src(l, 'q', i), lid: l.id, lvl: l.lvl, skill: wsk(l), q: q.q, a: q.a, opts: shuffle([q.a, ...q.w]), why: q.why }; },
  listen: l => ({ t: 'listen', src: src(l, 'l', 0), lid: l.id, lvl: l.lvl, skill: 'co', q: 'Écoute, puis réponds', title: l.listen.title, lines: l.listen.lines, fr: l.listen.fr, qs: l.listen.q }),
  read: l => ({ t: 'read', src: src(l, 'r', 0), lid: l.id, lvl: l.lvl, skill: 'ce', q: 'Lis, puis réponds', title: l.listen.title, lines: l.listen.lines, fr: l.listen.fr, qs: l.listen.q }),
  write: l => Object.assign({ t: 'write', src: src(l, 'w', 0), lid: l.id, lvl: l.lvl, skill: 'ee' }, l.write),
  free: (l, i) => Object.assign({ t: 'free', src: src(l, 'o', i), lid: l.id, lvl: l.lvl, skill: 'eo' }, l.free[i]),
  pairs: ws => ({ t: 'pairs', q: 'Associe les paires', pairs: ws.map(w => [w[0], w[1].split(' / ')[0]]), skill: 'voc' }),
  img: ws => ({ t: 'img', q: "Associe chaque image à son mot", pairs: ws.map(w => [w[0], w[2]]), skill: 'voc' }),
  card: (l, w) => ({ t: 'card', lid: l.id, w }), rule: (l, pg = 0) => ({ t: 'rule', lid: l.id, pg }),
  /* Toucher le mot faux (la phrase corrigée ne diffère que d'un mot). */
  spot: (l, i) => { const f = l.fix[i], a = f.bad.split(' '), b = f.good.split(' '); if (a.length !== b.length || a.length < 3) return mk.fix(l, i); const d = a.map((w, k) => w !== b[k] ? k : -1).filter(k => k >= 0); return d.length !== 1 ? mk.fix(l, i) : { t: 'spot', src: src(l, 'f', i), lid: l.id, lvl: l.lvl, skill: wsk(l), q: 'Touche le mot qui est faux', bad: f.bad, k: d[0], a: f.good, why: f.why, err: f.bad }; },
  memo: (l, i) => { const s = l.sents[i]; return { t: 'memo', src: src(l, 's', i), lid: l.id, lvl: l.lvl, skill: 'ee', q: 'Mémorise la phrase, puis réécris-la', a: s.en, fr: s.fr, alt: s.alt, why: s.why }; },
  conj: l => { const m = LU.more[l.id]; if (!m || !m.conj || m.conj.length < 3) return null; const f = [...new Set(m.conj.map(x => x[1]))], hid = shuffle(m.conj.map((_, i) => i)).slice(0, Math.min(3, m.conj.length - 1)).sort((a, b) => a - b); return { t: 'conj', src: src(l, 'c', 0), lid: l.id, lvl: l.lvl, skill: 'conj', q: 'Complète le tableau', rows: m.conj, hid, bank: shuffle([...hid.map(i => m.conj[i][1]), ...f.filter(x => !hid.some(i => m.conj[i][1] === x)).slice(0, 2)]), a: hid.map(i => m.conj[i].join(' ')).join(', '), why: l.rule.points[0] }; },
  life: l => { const m = LU.more[l.id]; return m && m.life ? Object.assign({ t: 'life', src: src(l, 'v', 0), lid: l.id, lvl: l.lvl, skill: 'eo', min: 2, model: m.life.models[0][0], modelFr: m.life.models[0][1], q: m.life.ask }, m.life) : null; },
  again: l => ({ t: 'again', lid: l.id }),
  scene: s => ({ t: 'scene', src: 'im|' + s.id, lid: '', lvl: Math.max(1, s.lvl), skill: 'ce', q: 'Regarde l’image. Touche les 3 phrases vraies.', id: s.id, ops: shuffle([...shuffle(s.sees).slice(0, 3).map(x => [...x, true]), ...shuffle(s.no).slice(0, 2).map(x => [...x, false])]) }),
  desc: s => ({ t: 'desc', src: 'im|' + s.id, lid: '', lvl: Math.max(2, s.lvl), skill: 'ee', q: 'Décris cette image en anglais.', id: s.id, min: s.lvl < 4 ? 8 : 18, must: s.must, model: s.model, modelFr: s.modelFr, words: s.words }),
  story: s => ({ t: 'story', src: 'st|' + s.id, lid: '', lvl: Math.max(1, s.lvl), skill: 'co', q: s.title, id: s.id, qs: s.q }),
  audio: a => ({ t: 'listen', au: 1, src: 'au|' + a.id, lid: '', lvl: Math.max(1, a.lvl), skill: 'co', q: a.kind, title: a.title, id: a.id, lines: a.lines, fr: a.fr, qs: a.q }),
  doc: d => ({ t: 'doc', src: 'dc|' + d.id, lid: '', lvl: Math.max(1, d.lvl), skill: 'ce', q: d.titleFr, id: d.id, qs: d.q }),
  ear: (p, i) => { const x = p.pairs[i], k = Math.random() < .5 ? 0 : 1; return { t: 'ear', src: 'pr|' + p.id + '|' + i, lid: '', lvl: Math.max(1, p.lvl), skill: 'co', q: 'Quel mot entends-tu ?', a: x[k], opts: [x[0], x[1]], frs: [x[2], x[3]], why: `« ${x[0]} » = ${x[2]}. « ${x[1]} » = ${x[3]}.` }; },
};
/* Révision d'un mot : le type et la phrase changent à chaque fois ; plus il est connu, moins il y a d'aide. */
C.wordEx = k => {
  const w = C.W[k], it = S.items[k] || { b: 0, ok: 0, ko: 0 }, n = it.ok + it.ko, l = C.L[w.lid], fr1 = w.fr.split(' / ')[0];
  const pool = Object.values(C.W).filter(x => x.k !== k && x.fr !== w.fr && x.en.startsWith('to ') === w.en.startsWith('to ')); const near = pool.filter(x => x.lid === w.lid); const wr = shuffle(near).slice(0, 3); while (wr.length < 3) { const c = pick(pool); if (!wr.includes(c)) wr.push(c); }
  const b = { src: k, word: k, lid: w.lid, lvl: l.lvl, skill: 'voc', why: `« ${w.en} » = ${w.fr}. Exemple : ${w.ex}` };
  const inS = w.sents.filter(s => s.lvl <= l.lvl + 2), s = inS.length ? inS[n % inS.length] : null;
  const kind = it.b === 0 ? n % 3 : it.b === 1 ? 2 + n % 3 : 3 + n % 3;
  if (kind === 0) return { ...b, t: 'mcq', q: `Que veut dire « ${w.en} » ?`, say: w.en, a: fr1, opts: shuffle([fr1, ...wr.map(x => x.fr.split(' / ')[0])]) };
  if (kind === 1) return { ...b, t: 'mcq', q: `Comment dit-on « ${fr1} » ?`, a: w.en, opts: shuffle([w.en, ...wr.map(x => x.en)]) };
  if (kind === 2 && s) { const m = findIn(s.en, w.en); if (m) return { ...b, t: 'gap', q: 'Quel mot manque ?', en: s.en, fr: s.fr, gap: m, a: m, opts: shuffle([m, ...wr.map(x => x.en.replace(/^to /, ''))]) }; }
  if (kind === 3) return { ...b, t: 'word', dir: 'en', q: 'Écris le mot en anglais', show: w.fr, em: w.em, a: w.en };
  if (kind === 4) return { ...b, t: 'word', dir: 'fr', q: 'Que veut dire ce mot ?', show: w.en, say: w.en, a: w.fr };
  if (s) { const m = findIn(s.en, w.en); if (m) return { ...b, t: 'word', dir: 'gap', q: 'Écris le mot qui manque', en: s.en, fr: s.fr, gap: m, a: m }; }
  return { ...b, t: 'word', dir: 'en', q: 'Écris le mot en anglais', show: w.fr, em: w.em, a: w.en };
};
const findIn = (sent, w) => { const b = w.replace(/^to /, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); const m = sent.match(new RegExp(`(^|[^a-zA-Z'])(${b})(?![a-zA-Z'])`, 'i')); return m ? m[2] : null; };
const rot = (l, k, n) => { const c = S.seen[l.id + k] || 0; S.seen[l.id + k] = c + 1; return c % n; };
const canTiles = l => { const n = S.notions[l.id]; return !(l.lvl >= 6 || (n && n.n >= 10 && n.m > .75)); };
/* Une leçon = 3 étapes d'environ 5 minutes : découvrir (expliqué + guidé), s'entraîner, utiliser (sans aide + vraie situation).
   Refaire une étape change les exercices (compteur « seen ») ; la maîtrise de la notion règle l'aide. */
C.step = (l, step) => {
  const n = l.sents.length, m = LU.more[l.id], g = C.mastery(l.id), turn = rot(l, 'p' + step, 12), i0 = (turn * 3) % n, at = i => (i0 + i) % n, T = canTiles(l) || g === 0, keep = a => a.filter(Boolean);
  if (step === 1) { const em = l.words.filter(w => w[2]), out = [mk.rule(l, 0), mk.rule(l, 1)]; if (m && m.build) out.push(mk.rule(l, 2)); const half = Math.ceil(l.words.length / 2), A = l.words.slice(0, half), B = l.words.slice(half);
    A.forEach(w => out.push(mk.card(l, w))); out.push(mk.mcq(l, 0), turn % 2 && em.length >= 3 ? mk.img(shuffle(em).slice(0, 5)) : mk.pairs(A.slice(0, 5))); B.forEach(w => out.push(mk.card(l, w))); out.push(!(turn % 2) && em.length >= 3 ? mk.img(shuffle(em).slice(0, 5)) : mk.pairs(B.slice(0, 5)));
    if (m && m.errs) out.push(mk.rule(l, 3)); out.push(mk.gap(l, 0), mk.mcq(l, 1), mk.conj(l) || mk.gap(l, 3), C.wordEx('w:' + pick(l.words)[0].toLowerCase()), mk.gap(l, 1), mk.order(l, 2)); return keep(out); }
  if (step === 2) { const V = [
      [mk.gap(l, at(2)), mk.order(l, at(0)), mk.mcq(l, 2), mk.toEn(l, at(1), T), mk.dict(l, at(3), T), mk.spot(l, 0), mk.toFr(l, at(5)), mk.memo(l, at(4)), mk.toEn(l, at(6), T), mk.speak(l, at(2)), g === 2 ? mk.toEn(l, at(5), false) : mk.gap(l, at(7))],
      [mk.toFr(l, at(1)), mk.spot(l, 1), mk.order(l, at(3)), mk.speak(l, at(0)), mk.gap(l, at(4)), mk.memo(l, at(2)), mk.dict(l, at(5), T), mk.mcq(l, 2), mk.toEn(l, at(0), T), mk.conj(l), mk.toEn(l, at(6), T), g === 2 ? mk.fix(l, 0) : mk.gap(l, at(7))],
      [mk.dict(l, at(0), T), mk.gap(l, at(1)), mk.memo(l, at(3)), mk.toEn(l, at(2), T), mk.spot(l, 2), mk.toFr(l, at(6)), mk.order(l, at(5)), mk.speak(l, at(4)), mk.mcq(l, 0), mk.toEn(l, at(7), T), mk.fix(l, 0)]];
    return keep(V[turn % 3]); }
  const idx = shuffle([...Array(n).keys()]), life = mk.life(l), F = g > 0;
  const end = (turn + hash(l.id)) % 2 ? [mk.write(l)] : [mk.toEn(l, idx[2], !F), mk.free(l, 1)];
  return keep([mk.listen(l), mk.toEn(l, idx[0], !F), mk.fix(l, 1), mk.dict(l, idx[1], !F), life, mk.fix(l, 2), mk.speak(l, idx[3]), life && end.length > 1 ? null : mk.free(l, 0), ...end]);
};
/* Après une erreur : même notion, autre phrase, autre forme. */
C.similar = ex => {
  const l = C.L[ex.lid]; if (!l) return null; if (['life', 'write', 'free', 'listen', 'read'].includes(ex.t)) return null; if (ex.t === 'conj') return mk.conj(l); if (ex.word) { const e = C.wordEx(ex.word); return e; }
  const cur = ex.src && ex.src.split('|'), i = cur ? +cur[2] : 0, n = l.sents.length, j = (i + 1 + rot(l, 'sim', n - 1)) % n, k = j === i ? (j + 1) % n : j;
  let r; if (ex.t === 'fix' || ex.t === 'spot') r = mk.fix(l, (i + 1) % l.fix.length); else if (ex.t === 'dict') r = mk.dict(l, k, true); else if (ex.t === 'toEn') r = mk.toEn(l, k, true); else if (ex.t === 'toFr') r = mk.toFr(l, k); else if (ex.t === 'order') r = mk.order(l, k); else if (ex.t === 'speak') return null; else r = mk.gap(l, k); r.again = true; return r;
};
/* Une phrase à toi, corrigée pendant une conversation ou un texte : on la redonne à corriger. */
const ownFix = e => { const a = String(e.given || '').trim(), b = String(e.good || '').trim(), n = a.split(/\s+/).length; return a && b && a !== b && n >= 2 && n <= 16 && /\|/.test(e.id) && !/^(im|st|au|dc|pr)\|/.test(e.id) ? { t: 'fix', src: e.id, lid: '', lvl: Math.max(1, reach()), skill: 'gram', q: 'Trouve l’erreur et corrige', bad: a, a: b, alt: [], why: e.why || '', err: a } : null; };
C.errEx = e => { if (e.id.startsWith('w:')) return C.W[e.id] ? C.wordEx(e.id) : null; const [lid, k, i] = e.id.split('|'), l = C.L[lid]; if (lid === 'pr') { const p = window.Pron && window.Pron.LIST.find(x => x.id === k); return p && p.pairs[i] ? mk.ear(p, +i) : null; } if (!l) return ownFix(e); const n = e.n + e.ok;
  if (k === 's' && l.sents[i]) return [mk.toEn(l, +i, false), mk.gap(l, +i), mk.order(l, +i)][n % 3]; if (k === 'f' && l.fix[i]) return mk.fix(l, +i); if (k === 'q' && l.qcm[i]) return mk.mcq(l, +i); if (k === 'l') return mk.listen(l); if (k === 'r') return mk.read(l); if (k === 'c') return mk.conj(l); if (k === 'v') return mk.life(l); return ownFix(e); };
/* Celles qu'on peut vraiment refaire : les seules à compter dans « À revoir » et dans les missions. */
C.errsTodo = () => S.errs.filter(e => !e.done && (e.id.startsWith('w:') ? C.W[e.id] : C.errEx(e)));

/* ---------- Parcours ---------- */
C.les = id => S.lessons[id] || { step: 0 };
C.startLevel = () => S.placed ? S.placed.start : LU.levels[0].id;
const prevL = id => LU.levels[LU.levels.findIndex(L => L.id === id) - 1];
C.levelOpen = id => { if (id <= C.startLevel()) return true; const p = prevL(id); return !p || (S.tests[p.id] || 0) >= 70; };
C.lessonOpen = id => { const l = C.L[id]; if (l.track) return true; if (!C.levelOpen(l.lvl)) return false; if (l.lvl < C.startLevel()) return true; const L = LU.levels.find(x => x.id === l.lvl), i = L.lessons.indexOf(l); return i === 0 || C.les(L.lessons[i - 1].id).step >= 3; };
C.levelDone = L => L.lessons.every(l => C.les(l.id).step >= 3);
C.next = () => { for (const L of LU.levels) { if (L.id < C.startLevel()) continue; const l = L.lessons.find(x => C.les(x.id).step < 3); if (l) return { l, step: C.les(l.id).step + 1 }; if ((S.tests[L.id] || 0) < 70) return { test: L }; } return null; };
/* Étapes d'un chapitre : 5 leçons + révision, conversation, mini-jeu, coffre, examen. Les étapes spéciales ne bloquent jamais les leçons. */
C.nodes = L => { const o = []; L.lessons.forEach((l, i) => { o.push({ k: 'les', l, id: l.id }); if (i === 1) o.push({ k: 'rev', id: L.id + '-rev' }); if (i === 2) o.push({ k: 'talk', id: L.id + '-talk' }); if (i === 3) o.push({ k: 'game', id: L.id + '-game' }); }); o.push({ k: 'chest', id: L.id + '-chest' }, { k: 'test', id: L.id + '-test' });
  o.forEach((x, i) => { if (x.k === 'les') { x.v = C.les(x.id).step; x.open = C.lessonOpen(x.id); x.done = x.v >= 3; } else if (x.k === 'test') { x.v = S.tests[L.id] || 0; x.done = x.v >= 70; x.open = C.levelOpen(L.id) && (L.id < C.startLevel() || C.levelDone(L)); } else { const p = o.slice(0, i).filter(y => y.k === 'les'); x.done = !!S.nodes[x.id]; x.open = C.levelOpen(L.id) && (x.k === 'chest' ? C.levelDone(L) : p.every(y => y.done)); } }); return o; };
C.nextTrack = () => { const lv = reach(); for (const id of C.myTracks()) { const t = C.track(id), l = t.lessons.filter(x => x.lvl <= Math.max(3, lv + 2)).find(x => C.les(x.id).step < 3); if (l) return { l, step: C.les(l.id).step + 1, track: t }; } return null; };
C.levelTest = L => { const out = []; const T = ['gap', 'toEn', 'fix']; L.lessons.forEach((l, i) => { const r = rot(l, 't', 7); T.forEach((t, j) => out.push(t === 'fix' ? mk.fix(l, r % l.fix.length) : mk[t](l, (r + i + j * 3) % l.sents.length, false))); }); const a = pick(L.lessons), b = pick(L.lessons.filter(x => x !== a)); out.splice(5, 1, mk.listen(a)); out.splice(10, 1, mk.dict(b, rot(b, 'td', b.sents.length), false)); out.forEach(e => { e.test = true; }); return out; };

/* ---------- Séance du jour ---------- */
const cost = ex => (EST[ex.t] || 20);
const fit = (list, sec) => { const out = []; let s = 0; for (const e of list) { if (s && s + cost(e) > sec * 1.1) break; out.push(e); s += cost(e); } return out; };
C.review_ = sec => {
  const out = [], errs = C.errsTodo().filter(e => e.at < today()).slice(0, Math.max(3, Math.round(sec / 60))).map(C.errEx).filter(Boolean), due = C.dueWords(), hard = C.hardWords().filter(k => !due.includes(k)).slice(0, 3);
  const wk = [...new Set([...C.dueNotions(), ...C.weakNotions()])].slice(0, Math.max(2, Math.round(sec / 120))).flatMap(id => { const l = C.L[id], n = l.sents.length; const g = C.mastery(id), a = () => rot(l, 'rv', n); return g === 0 ? [mk.again(l), mk.gap(l, a()), mk.order(l, a())] : g === 2 ? [mk.toEn(l, a(), false)] : [mk.spot(l, rot(l, 'rf', l.fix.length)), mk.toEn(l, a(), canTiles(l))]; });
  const W = [...due, ...hard].map(C.wordEx); while (W.length || errs.length || wk.length) { for (let i = 0; i < 3 && W.length; i++) out.push(W.shift()); if (errs.length) out.push(errs.shift()); if (wk.length) out.push(wk.shift()); }
  if (!out.length) { const done = Object.keys(S.lessons).filter(k => C.L[k] && S.lessons[k].step); shuffle(done).slice(0, 5).forEach(id => { const l = C.L[id], n = l.sents.length; out.push(mk.gap(l, rot(l, 'rv', n)), mk.order(l, rot(l, 'rv', n)), mk.toFr(l, rot(l, 'rv', n))); }); }
  return fit(out, sec);
};
const reach = () => { const nx = C.next(); const cur = nx ? (nx.l ? nx.l.lvl : nx.test.id) : LU.levels[LU.levels.length - 1].id; return cur; }; C.reach = () => reach();
/* Leçons déjà vues d'abord, puis niveau en cours ; un jour sur deux, on pioche côté BTS. */
C.pool = () => { const lv = reach(), st = Object.values(C.L).filter(l => !l.track && (l.lvl < lv ? l.lvl >= Math.max(0, lv - 2) : l.lvl === lv && C.lessonOpen(l.id))); const my = C.myTracks(), bts = Object.values(C.L).filter(l => my.includes(l.track) && (C.les(l.id).step > 0 || l.lvl <= lv + 1)); return { st, bts }; };
const least = (arr, k) => arr.slice().sort((a, b) => (S.seen[a.id + k] || 0) - (S.seen[b.id + k] || 0) || hash(a.id + today()) - hash(b.id + today()));
C.listenBlock = (sec, useBts) => { const { st, bts } = C.pool(), P = useBts && bts.length ? bts : st, T = reach() <= 4; const out = []; const co = least(P, 'li'); const a = co[0]; if (!a) return []; rot(a, 'li', 1); out.push(mk.listen(a)); const n = a.sents.length; for (let i = 0; i < 3; i++) out.push(mk.dict(a, rot(a, 'di', n), T)); const b = co[1] || a; if (b !== a) { rot(b, 'li', 1); out.push(S.skills.ce < S.skills.co ? mk.read(b) : mk.listen(b)); out.push(mk.dict(b, rot(b, 'di', b.sents.length), T), mk.dict(b, rot(b, 'di', b.sents.length), T)); } return fit(out, sec); };
C.exprBlock = (sec, useBts) => { const { st, bts } = C.pool(), P = useBts && bts.length ? bts : st, lv = reach(), T = lv <= 2; const a = least(P, 'ex')[0]; if (!a) return []; rot(a, 'ex', 1); const n = a.sents.length, out = []; const wr = S.skills.ee <= S.skills.eo;
  out.push(mk.speak(a, rot(a, 'sp', n)), mk.toEn(a, rot(a, 'te', n), T)); const left = C.left(); if (left != null && left < 75 && S.goals.some(g => g === 'bts' || g === 'sup') && LU.examiner.length) { const L = C.examiner(), E = L.filter(q => q.lvl <= lv + 2), q = (E.length ? E : L)[hash(today()) % (E.length || L.length)]; out.push(Object.assign({ t: 'free', skill: 'eo', src: 'x|' + q.q, lid: '' }, q)); }
  if (wr) out.push(mk.write(a), mk.free(a, rot(a, 'fr', 2))); else out.push(mk.free(a, rot(a, 'fr', 2)), mk.speak(a, rot(a, 'sp', n)), mk.free(a, rot(a, 'fr', 2)), mk.toEn(a, rot(a, 'te', n), T)); return fit(out, sec); };
C.BLOCKS = { rev: 'Révision', les: 'Nouvelle leçon', obj: 'Ton objectif', lis: 'Écoute', exp: 'Écrire et parler', lec: 'Lecture', son: 'Prononciation', jeu: 'Mini-jeu' };
/* La séance est composée chaque jour : révisions dues, leçon, puis ce que tes résultats montrent comme le plus faible. */
C.daily = () => { const t = today(), d = S.daily; if (d && d.d === t && d.m === S.mins && d.list) return d; const old = d && d.d === t ? d : { done: {}, used: 0 };
  const due = C.dueWords().length + C.dueNotions().length * 2 + C.errsTodo().filter(e => e.at < t).length, day = diffDays('2026-01-01', t), odd = day % 2 === 1, sk = S.skills, n = { 5: 1, 10: 2, 15: 3, 20: 3, 30: 4, 45: 5, 60: 6 }[S.mins] || 3, seen = Object.keys(S.lessons).length;
  const list = [], add = x => { if (!list.includes(x) && list.length < n) list.push(x); }; const trk = C.nextTrack();
  if (S.mins <= 5) add(due >= 6 && odd ? 'rev' : 'les'); else { if (due >= 3) add('rev'); if (S.mins <= 15 && trk && seen >= 3 && day % 3 === 0) add('obj'); else add('les'); if (trk && seen >= 2 && (S.mins >= 30 || odd)) add('obj'); }
  if (seen || S.placed) { const low = [['lis', sk.co], ['exp', (sk.ee + sk.eo) / 2], ['lec', sk.ce], ['son', sk.eo + 6], ['jeu', sk.voc + 12]].map(([k, v]) => [k, v + ((hash(t + k) % 100) / 100) * 14]).sort((a, b) => a[1] - b[1]); low.forEach(x => add(x[0])); }
  S.daily = { d: t, m: S.mins, list, done: old.done || {}, used: old.used || 0, trk: odd }; return S.daily; };
C.blockList = () => C.daily().list.map(k => [k, C.BLOCKS[k]]);
const stepSec = nx => nx.test ? 480 : (() => { const keep = Object.assign({}, S.seen), v = C.step(nx.l, nx.step).reduce((a, e) => a + cost(e), 0); S.seen = keep; return v; })();
C.lessonSec = () => { const d = S.daily || C.daily(); let s = 0; if (d.list.includes('les') && !d.done.les) { const nx = C.next(); if (nx) s += stepSec(nx); } if (d.list.includes('obj') && !d.done.obj) { const t = C.nextTrack(); if (t) s += stepSec(t); } return s; };
/* Le temps choisi est un maximum : ce qui a déjà été passé aujourd'hui est déduit des blocs restants. */
C.blockSec = () => { const d = C.daily(), o = d.list.filter(b => !d.done[b] && b !== 'les' && b !== 'obj').length; return Math.max(90, (S.mins * 60 - (d.used || 0) - C.lessonSec()) / Math.max(1, o)); };
C.nextBlock = () => { const d = C.daily(); return C.blockList().find(b => !d.done[b[0]]) || null; };
const by = (arr, box, lv) => arr.filter(x => x.lvl <= lv + 1).sort((a, b) => (box[a.id] ? 1 : 0) - (box[b.id] ? 1 : 0) || (box[a.id] || '') .localeCompare(box[b.id] || '') || Math.abs(a.lvl - lv) - Math.abs(b.lvl - lv));
C.readBlock = sec => { const lv = reach(), my = [...S.goals, ...S.interests, S.job], ds = by(LU.docs, S.docs, lv).sort((a, b) => (S.docs[a.id] ? 1 : 0) - (S.docs[b.id] ? 1 : 0) || (b.goals || []).filter(g => my.includes(g)).length - (a.goals || []).filter(g => my.includes(g)).length), sc = window.Scenes ? by(window.Scenes.LIST, S.stories, lv) : []; const o = []; if (ds[0]) o.push(mk.doc(ds[0])); if (sc[0]) o.push(mk.scene(sc[0])); if (sc[0] && lv >= 2) o.push(mk.desc(sc[0])); if (ds[1]) o.push(mk.doc(ds[1])); const { st } = C.pool(), a = least(st, 'rd')[0]; if (a) { rot(a, 'rd', 1); o.push(mk.toFr(a, rot(a, 'tf', a.sents.length)), mk.read(a)); } return fit(o, sec); };
C.soundBlock = sec => { const P = window.Pron ? by(window.Pron.LIST, S.pron, Math.max(2, reach())) : []; const { st } = C.pool(), a = least(st, 'sn')[0], o = []; if (P[0]) { o.push({ t: 'pron', id: P[0].id, src: 'pr|' + P[0].id }, mk.ear(P[0], 0), mk.ear(P[0], 1)); P[0].sents.slice(0, 2).forEach(s => o.push({ t: 'speak', src: '', lid: '', lvl: P[0].lvl, skill: 'eo', q: 'Répète à voix haute', a: s[0], fr: s[1], why: '' })); } if (a) { rot(a, 'sn', 1); for (let i = 0; i < 4; i++) o.push(mk.speak(a, rot(a, 'sp', a.sents.length))); } return fit(o, sec); };
C.block = id => { const s = C.blockSec(), d = C.daily(); if (id === 'rev') return { list: C.review_(s) }; if (id === 'lis') { const st = window.Stories ? by(window.Stories.LIST, S.stories, reach())[0] : null, au = by(LU.audios, S.stories, reach())[0], L = C.listenBlock(s, d.trk), n = LU.audios.filter(x => S.stories[x.id]).length, fs = st && !S.stories[st.id], as = au && !S.stories[au.id]; /* un film, puis un audio sans image, chacun son tour */ const x = as && (!fs || n < window.Stories.LIST.filter(y => S.stories[y.id]).length) ? mk.audio(au) : fs ? mk.story(st) : null; return { list: x && s >= 150 ? fit([x, ...L], s) : L }; } if (id === 'exp') return { list: C.exprBlock(s, d.trk) }; if (id === 'lec') return { list: C.readBlock(s) }; if (id === 'son') return { list: C.soundBlock(s) }; if (id === 'jeu') return { game: true };
  if (id === 'obj') { const t = C.nextTrack(); return t ? { step: t } : { list: C.exprBlock(s, true) }; }
  const nx = C.next(); if (!nx) return { list: C.review_(s) }; if (nx.test) return { test: nx.test }; return { step: nx }; };
/* Mots pour un mini-jeu : d'abord ceux qui sont dus ou difficiles, puis les derniers appris. */
C.gameWords = (n = 8) => { const k = [...new Set([...C.dueWords(), ...C.hardWords(), ...shuffle(Object.keys(S.items).filter(x => C.W[x]))])].slice(0, n); if (k.length < n) { const { st } = C.pool(); shuffle(st.flatMap(l => l.words.map(w => 'w:' + w[0].toLowerCase()))).forEach(x => { if (k.length < n && !k.includes(x) && C.W[x]) k.push(x); }); } const fr = new Set(); return k.map(x => C.W[x]).filter(w => { const f = w.fr.split(' / ')[0]; if (fr.has(f)) return false; fr.add(f); return true; }).map(w => [w.en, w.fr.split(' / ')[0], w.em || '']); };
C.gameSents = (n = 5) => { const { st } = C.pool(); return shuffle(st).slice(0, n).map(l => pick(l.sents)).filter(s => s.en.split(' ').length <= 9).map(s => ({ en: s.en, fr: s.fr })); };

/* ---------- Programme jusqu'au BTS ---------- */
C.left = () => S.exam ? diffDays(today(), S.exam) : null;
/* Jusqu'où aller avant la date : dépend de l'objectif (niveaux visés, pas des promesses). */
C.target = () => { const T = { brevet: 6, voyage: 7, ecole: 7, films: 9, plaisir: 7 }; const m = S.goals.map(g => T[g] || 10); return Math.max(C.startLevel(), m.length ? Math.max(...m) : 10); };
C.stepsLeft = () => LU.levels.filter(L => L.id >= C.startLevel() && L.id <= C.target()).reduce((a, L) => a + L.lessons.reduce((b, l) => b + 3 - Math.min(3, C.les(l.id).step), 0) + ((S.tests[L.id] || 0) >= 70 ? 0 : 1), 0);
C.program = () => { const left = C.left(), steps = C.stepsLeft(); if (left == null || left <= 0) return { left, steps };
  const rev = Math.min(28, Math.round(left * .2)), learn = Math.max(1, left - rev), perDay = steps / learn, cap = Math.max(.6, S.mins / 15), ok = perDay <= cap; const rate = Math.min(perDay, cap); let day = 0; const plan = [];
  LU.levels.filter(L => L.id >= C.startLevel() && L.id <= C.target()).forEach(L => { const n = L.lessons.reduce((b, l) => b + 3 - Math.min(3, C.les(l.id).step), 0) + ((S.tests[L.id] || 0) >= 70 ? 0 : 1); if (!n) return; const from = day; day += n / Math.max(rate, .01); plan.push({ L, from: addDays(today(), Math.round(from)), to: addDays(today(), Math.max(Math.round(from), Math.round(day) - 1)), late: day > learn }); });
  return { left, steps, rev, learn, perDay, ok, plan, revFrom: addDays(today(), learn), need: ok ? S.mins : (C.MINS.find(m => m / 15 >= perDay) || 60), perWeek: Math.max(1, Math.round(rate * 7)) }; };
C.lessonSteps = () => { const p = C.program(); return p.perDay > 1.15 && S.mins >= 30 ? 2 : 1; };

/* ---------- Test de niveau ---------- */
C.placeScore = res => { const o = {}, pl = LU.placement; Object.keys(SK).forEach(k => { const it = pl.map((p, i) => [p, res[i]]).filter(x => x[0].skill === k); if (!it.length) return; const tot = it.reduce((a, [p]) => a + p.lvl, 0), got = it.reduce((a, [p, r]) => a + p.lvl * (r || 0), 0); o[k] = Math.round(92 * got / tot); }); o.eo = Math.round(Math.min(o.ee, o.co) * .7); return o; };
C.applyPlacement = res => { const sc = C.placeScore(res); Object.assign(S.skills, sc); const m = (sc.voc + sc.gram + sc.conj) / 3; const start = clamp(Math.floor(m / 11) + 1, 1, 7); S.placed = { at: today(), scores: sc, start, right: res.filter(r => r >= .6).length }; C.save(); return S.placed; };
/* Version rapide : 8 questions qui montent ou descendent selon tes réponses. */
/* Le test tire une variante par question, au hasard parmi les moins vues sur cet appareil (tous profils confondus) : deux personnes n'ont pas le même test. */
const PK = 'levelup-test';
C.placePick = i => { const v = LU.placeAll[i]; let m = {}; try { m = JSON.parse(localStorage.getItem(PK)) || {}; } catch (e) { /* pas de mémoire : hasard simple */ } const n = v.map((_, k) => +(m[i] || [])[k] || 0), lo = Math.min(...n), k = pick(v.map((_, k) => k).filter(k => n[k] === lo)); n[k]++; m[i] = n; try { localStorage.setItem(PK, JSON.stringify(m)); } catch (e) { /* idem */ } return v[k]; };
C.quickNext = log => { if (log.length >= 8) return null; let lv = 3, st = 2; log.forEach(x => { lv += x.r ? st : -st; st = Math.max(1, st * .75); lv = clamp(lv, 1, 10); }); const used = log.map(x => x.i), c = LU.placement.map((p, i) => ({ p, i })).filter(x => !used.includes(x.i) && x.p.type !== 'write' && x.p.skill !== 'co'); const last = log.length ? LU.placement[log[log.length - 1].i].skill : ''; c.sort((a, b) => Math.abs(a.p.lvl - lv) - Math.abs(b.p.lvl - lv) || (a.p.skill === last ? 1 : 0) - (b.p.skill === last ? 1 : 0)); return c[0] ? c[0].i : null; };
C.applyQuick = log => { let best = 0; const n = log.filter(x => x.r).length; for (let lv = 1; lv <= 10; lv++) { const u = log.filter(x => LU.placement[x.i].lvl <= lv), hi = u.filter(x => LU.placement[x.i].lvl >= lv - 1); if (u.length && u.filter(x => x.r).length / u.length >= .7 && (!hi.length || hi.some(x => x.r))) best = lv; } const start = n <= 1 ? 0 : clamp(Math.floor(best * .7), 0, 7), v = Math.max(0, start * 9); Object.keys(S.skills).forEach(k => { S.skills[k] = v; }); S.placed = { at: today(), start, right: n, of: log.length, quick: true }; C.save(); return S.placed; };
C.startAt = id => { const v = Math.max(0, id * 8); Object.keys(S.skills).forEach(k => { S.skills[k] = v; }); S.placed = { at: today(), start: id, self: true }; C.save(); return S.placed; };

/* ---------- Points, séries, défis, badges ---------- */
const bump = C.bump = (k, n = 1) => { S.cnt[k] = (S.cnt[k] || 0) + n; const d = C.day(); d.c = d.c || {}; d.c[k] = (d.c[k] || 0) + n; };
C.day = () => S.days[today()] || (S.days[today()] = { xp: 0, sec: 0, ok: 0, ko: 0 });
C.addXp = n => { S.xp += n; C.day().xp += n; };
C.addTime = s => { C.day().sec += Math.round(s); };
C.totalSec = () => Object.values(S.days).reduce((a, d) => a + d.sec, 0);
/* Série : un jour manqué est pardonné si tu as travaillé au moins 5 jours depuis le dernier oubli. */
C.streakInfo = () => { const act = d => S.days[d] && S.days[d].xp > 0; let d = today(), n = 0, since = 9, saved = 0; if (!act(d)) d = addDays(d, -1); for (let i = 0; i < 3000; i++) { if (act(d)) { n++; since++; d = addDays(d, -1); } else if (n && since >= 5 && act(addDays(d, -1))) { saved++; since = 0; d = addDays(d, -1); } else break; } return { n, saved, today: !!act(today()) }; };
C.streak = () => C.streakInfo().n;
C.xpLevel = (xp = S.xp) => { let l = 1, need = 120, acc = 0; while (xp >= acc + need) { acc += need; l++; need = 120 + (l - 1) * 45; } return { l, cur: xp - acc, need, v: xp - acc, n: need }; };
const RANKS = [1, 3, 5, 8, 12, 16, 21, 27, 34, 42]; C.stageAt = l => RANKS.filter(r => l >= r).length;
C.stage = () => C.stageAt(C.xpLevel().l); C.stageRank = i => RANKS[i - 1];
C.addCoins = n => { S.coins += n; S.cnt.coins = (S.cnt.coins || 0) + n; return n; };
C.buy = it => { if (S.owned[it.id] || S.coins < it.price || C.xpLevel().l < (it.rank || 1)) return false; S.coins -= it.price; S.coinsSpent = (S.coinsSpent || 0) + it.price; S.owned[it.id] = today(); C.save(); return true; };
C.wear = it => { if (!S.owned[it.id]) return false; if (S.worn[it.slot] === it.id) delete S.worn[it.slot]; else { S.worn[it.slot] = it.id; if (it.slot === 'cap') delete S.worn.hat; if (it.slot === 'hat') delete S.worn.cap; } C.save(); return true; };
C.log = o => { S.hist.unshift(Object.assign({ at: today(), h: C.now().toTimeString().slice(0, 5) }, o)); if (S.hist.length > 300) S.hist.length = 300; };
const QUESTS = [['ok', 15, '15 bonnes réponses'], ['ok', 30, '30 bonnes réponses'], ['listen', 3, '3 exercices d’écoute'], ['speak', 3, '3 phrases dites à voix haute'], ['write', 1, '1 petit texte écrit'], ['words', 8, '8 mots révisés'], ['nohint', 4, '4 phrases écrites sans aide'], ['errfix', 3, '3 erreurs à refaire'], ['talk', 1, '1 conversation'], ['step', 1, '1 étape de leçon'], ['game', 1, '1 mini-jeu'], ['read', 1, '1 document lu']];
C.quests = () => { const t = today(), easy = S.mins <= 10, a = QUESTS.map((q, i) => [hash(t + i), q]).filter(x => !(x[1][0] === 'errfix' && C.errsTodo().length < 3 && !((C.day().c || {}).errfix)) && !(reach() < 2 && ['read', 'nohint', 'write', 'errfix'].includes(x[1][0])) && !(easy && (x[1][1] === 30 || x[1][0] === 'write'))).sort((x, y) => x[0] - y[0]).map(x => x[1]), out = []; a.forEach(q => { if (out.length < 3 && !out.some(o => o[0] === q[0])) out.push(q); }); const c = C.day().c || {}; return out.map(([k, n, l]) => ({ id: t + k, k, n, l, v: Math.min(n, c[k] || 0), xp: 20, coins: 15 })); };
C.monday = (t = today()) => { const [y, m, d] = t.split('-').map(Number); return addDays(t, -((new Date(y, m - 1, d).getDay() + 6) % 7)); };
C.span = (from, n) => [...Array(n)].map((_, i) => addDays(from, i));
const sumD = (days, f) => days.reduce((a, x) => a + (S.days[x] ? f(S.days[x]) || 0 : 0), 0), cn = k => x => (x.c || {})[k] || 0;
const WEEK = [['speak', 15, '15 phrases dites à voix haute'], ['listen', 15, '15 exercices d’écoute'], ['words', 40, '40 mots révisés'], ['fixed', 5, '5 erreurs réparées'], ['write', 4, '4 textes écrits'], ['game', 4, '4 mini-jeux'], ['read', 4, '4 documents lus'], ['nohint', 20, '20 phrases sans aide']];
C.week = () => { const mon = C.monday(), D = C.span(mon, 7), goal = Math.min(5, 7), h = hash(mon), sp = WEEK[h % WEEK.length]; const W = [{ id: mon + 'd', l: 'Travailler 4 jours cette semaine', n: 4, v: sumD(D, x => x.xp > 0 ? 1 : 0) }, { id: mon + 'm', l: `${S.mins * 4} minutes dans la semaine`, n: S.mins * 4, v: Math.floor(sumD(D, x => x.sec) / 60) }, { id: mon + 't', l: '2 conversations', n: 2, v: sumD(D, cn('talk')) }, { id: mon + 's', l: sp[2], n: sp[1], v: sumD(D, cn(sp[0])), special: true }]; W.forEach(w => { w.v = Math.min(w.n, w.v); w.xp = w.special ? 120 : 80; w.coins = w.special ? 90 : 50; }); void goal; return W; };
C.month = () => { const m = today().slice(0, 7), D = C.span(m + '-01', 31).filter(d => d.startsWith(m)); const M = [{ id: m + 'd', l: 'Travailler 15 jours ce mois-ci', n: 15, v: sumD(D, x => x.xp > 0 ? 1 : 0) }, { id: m + 'l', l: '12 étapes de leçon', n: 12, v: sumD(D, cn('step')) }]; M.forEach(w => { w.v = Math.min(w.n, w.v); w.xp = 200; w.coins = 200; }); return M; };
C.claim = () => { const got = []; S.claimed = S.claimed.slice(-120); [['Mission du jour', C.quests(), 'quest'], ['Mission de la semaine', C.week(), 'weekq'], ['Objectif du mois', C.month(), 'monthq']].forEach(([t, L, k]) => L.forEach(q => { if (q.v >= q.n && !S.claimed.includes(q.id)) { S.claimed.push(q.id); C.addXp(q.xp); C.addCoins(q.coins); bump(k); got.push({ t, l: q.l, xp: q.xp, coins: q.coins }); } })); return got; };
/* Bilan d'une semaine (lundi → dimanche), uniquement avec les vraies données. */
C.report = (mon = C.monday()) => { const D = C.span(mon, 7), P = C.span(addDays(mon, -7), 7), g = D => ({ sec: sumD(D, x => x.sec), days: sumD(D, x => x.xp > 0 ? 1 : 0), ok: sumD(D, x => x.ok), ko: sumD(D, x => x.ko), xp: sumD(D, x => x.xp), words: sumD(D, x => x.nw), sents: sumD(D, cn('phr')), steps: sumD(D, cn('step')), talks: sumD(D, cn('talk')) }); const a = g(D), b = g(P), sk = D.concat().reverse().map(d => S.days[d] && S.days[d].sk).find(Boolean), s0 = P.concat().reverse().map(d => S.days[d] && S.days[d].sk).find(Boolean) || D.map(d => S.days[d] && S.days[d].sk0).find(Boolean); const diff = sk && s0 ? Object.keys(SK).map(k => [k, +(sk[k] - s0[k]).toFixed(1)]).sort((x, y) => y[1] - x[1]) : [];
  const weak = C.weakNotions().slice(0, 3), low = Object.keys(SK).sort((x, y) => S.skills[x] - S.skills[y])[0], next = []; if (weak[0]) next.push(`Reprendre « ${C.L[weak[0]].notion} »`); next.push({ voc: 'Faire 3 mini-jeux de vocabulaire', gram: 'Faire 2 étapes de leçon', conj: 'Faire 2 étapes de leçon', ce: 'Lire 2 documents', co: 'Faire 2 séances d’écoute', ee: 'Écrire 2 petits textes', eo: 'Faire 2 conversations' }[low]); next.push(a.days < 4 ? `Travailler ${Math.min(7, a.days + 1)} jours` : 'Garder ton rythme'); return { mon, now: a, prev: b, diff, weak, low, next }; };
C.levelHist = () => Object.keys(S.days).sort().filter(d => S.days[d].g != null).map(d => [d, S.days[d].g]);
const steps3 = () => Object.values(S.lessons).filter(l => l.step >= 3).length;
C.BADGES = [
  ['first', 'Première goutte', 'Finir une première étape', () => Object.keys(S.lessons).length >= 1], ['l1', 'Leçon bouclée', 'Finir une leçon entière', () => steps3() >= 1], ['l10', 'Lancé', 'Finir 10 leçons', () => steps3() >= 10], ['l30', 'Plein régime', 'Finir 30 leçons', () => steps3() >= 30],
  ['s3', 'Trois jours de suite', 'Série de 3 jours', () => C.streak() >= 3], ['s7', 'Semaine complète', 'Série de 7 jours', () => C.streak() >= 7], ['s30', 'Un mois sans pause', 'Série de 30 jours', () => C.streak() >= 30],
  ['w50', '50 mots rencontrés', 'Découvrir 50 mots', () => C.known() >= 50], ['m25', '25 mots maîtrisés', 'Maîtriser 25 mots', () => C.mastered() >= 25], ['m150', '150 mots maîtrisés', 'Maîtriser 150 mots', () => C.mastered() >= 150],
  ['e10', 'Je répare', 'Corriger 10 erreurs du carnet', () => (S.cnt.fixed || 0) >= 10], ['v20', 'Voix ouverte', 'Dire 20 phrases à voix haute', () => (S.cnt.speak || 0) >= 20], ['li30', 'Oreille fine', '30 exercices d’écoute', () => (S.cnt.listen || 0) >= 30], ['wr10', 'Plume anglaise', 'Écrire 10 textes', () => (S.cnt.write || 0) >= 10],
  ['t7', 'À l’aise partout', '7 conversations terminées', () => Object.keys(S.talks).length >= 7], ['b6', 'Droit au but', '6 leçons d’objectif terminées', () => Object.values(C.L).filter(l => l.track).filter(l => C.les(l.id).step >= 3).length >= 6], ['x1', 'Contrôle validé', 'Réussir un contrôle de niveau', () => Object.values(S.tests).some(v => v >= 70)], ['mock3', 'Prêt pour le jour J', '3 examens blancs terminés', () => S.mocks.length >= 3],
  ['p100', 'Bâtisseur de phrases', 'Construire 100 phrases justes', () => (S.cnt.phr || 0) >= 100], ['g10', 'Toujours partant', 'Finir 10 mini-jeux', () => (S.cnt.game || 0) >= 10], ['r8', 'Rat de bibliothèque', 'Lire 8 documents', () => Object.keys(S.docs).length >= 8], ['f8', 'Au premier rang', 'Voir les 8 mini-films', () => Object.keys(S.stories).filter(k => window.Stories && window.Stories.LIST.some(s => s.id === k)).length >= 8], ['ch3', 'Trois chapitres', 'Réussir 3 examens de chapitre', () => Object.values(S.tests).filter(v => v >= 70).length >= 3], ['shop5', 'Le style Kelvin', 'Offrir 5 accessoires à Kelvin', () => Object.keys(S.owned).length >= 5], ['duel', 'Bon joueur', 'Finir un défi entre amis', () => S.duels.length >= 1]];
C.newBadges = () => C.BADGES.filter(b => !S.badges[b[0]] && b[3]()).map(b => { S.badges[b[0]] = today(); return b; });

/* Résultat d'un exercice : tout ce qui apprend passe par ici. r = {ok, hint, given, good, why, self} */
C.result = (ex, r) => {
  const d = C.day(); if (!d.sk0) d.sk0 = Object.assign({}, S.skills); const typed = !ex.tiles && ['toEn', 'dict', 'toFr', 'fix', 'word', 'write', 'free', 'life', 'desc', 'memo'].includes(ex.t);
  if (r.ok) d.ok++; else d.ko++;
  let xp = r.ok ? (ex.t === 'write' || ex.t === 'desc' ? 30 : ['free', 'life', 'listen', 'read', 'story', 'doc'].includes(ex.t) ? 18 : typed ? 14 : 10) : 3; if (r.hint) xp = Math.max(3, Math.round(xp * .6)); C.addXp(xp); if (r.ok) C.addCoins(typed ? 2 : 1); if (r.ok && ['toEn', 'order', 'write', 'free', 'life', 'desc', 'fix'].includes(ex.t)) bump('phr'); if (ex.t === 'doc') bump('read');
  if (r.ok) bump('ok'); if (['listen', 'dict', 'story', 'ear'].includes(ex.t)) bump('listen'); if (ex.t === 'speak' || (['free', 'life'].includes(ex.t) && r.spoken)) bump('speak'); if (ex.t === 'write' || ex.t === 'desc') bump('write'); if (ex.word) bump('words'); if (r.ok && typed && !r.hint && ['toEn', 'dict', 'fix'].includes(ex.t)) bump('nohint'); const old = ex.src && S.errs.find(e => e.id === ex.src && !e.done); if (ex.fromErr || old && old.at < today()) bump('errfix'); 
  if (!r.self) { if (ex.skill) C.skillHit(ex.skill, ex.lvl || 1, r.ok, r.hint ? .5 : 1); if (ex.lid && C.L[ex.lid] && !['speak'].includes(ex.t)) { C.notionHit(ex.lid, r.ok); if (!['voc'].includes(ex.skill) && C.L[ex.lid].skill !== ex.skill && ['toEn', 'fix'].includes(ex.t)) C.skillHit(C.L[ex.lid].skill, ex.lvl, r.ok, .5); } }
  if (ex.word) C.review(ex.word, r.ok && !r.hint);
  if (r.ok) { if (ex.src) C.errOk(ex.src); } else if (r.good && !r.self) C.logErr(ex, r.given, r.good, r.why || ex.why || '');
  d.sk = Object.assign({}, S.skills); d.g = +C.global().toFixed(1);
  return xp;
};
})();
