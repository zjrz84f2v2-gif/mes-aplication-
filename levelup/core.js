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
const fresh = () => ({ v: 1, name: 'Thibaut', exam: '', mins: 20, theme: 'auto', sound: true, slow: false, voice: '', placed: null, xp: 0, lessons: {}, tests: {}, items: {}, notions: {},
  skills: { voc: 0, gram: 0, conj: 0, ce: 0, co: 0, ee: 0, eo: 0 }, errs: [], days: {}, badges: {}, daily: null, talks: {}, mocks: [], dossier: {}, seen: {}, cnt: {} });
let S = C.S = fresh();
C.load = () => { try { const t = localStorage.getItem(KEY); if (t) C.adopt(JSON.parse(t)); } catch (e) { C.broken = true; } return C.S; };
C.adopt = o => { if (!o || o.v !== 1 || typeof o.lessons !== 'object' || typeof o.items !== 'object') throw new Error('format'); const f = fresh(); S = C.S = Object.assign(f, o, { skills: Object.assign(f.skills, o.skills) }); };
C.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { C.broken = true; return false; } };
C.reset = () => { S = C.S = fresh(); C.save(); };

C.init = () => {
  LU.levels.sort((a, b) => a.id - b.id);
  C.L = {}; C.W = {}; C.order = [];
  LU.levels.forEach(L => L.lessons.forEach(l => { l.lvl = L.id; C.L[l.id] = l; C.order.push(l.id); }));
  LU.bts.forEach(l => { l.lvl = 5; l.bts = true; C.L[l.id] = l; });
  const lex = C.lex = new Set();
  const feed = t => toks(t).forEach(w => lex.add(w));
  Object.values(C.L).forEach(l => {
    l.words.forEach(w => { const k = 'w:' + w[0].toLowerCase(); if (!C.W[k]) C.W[k] = { k, en: w[0], fr: w[1], em: w[2], ex: w[3], exFr: w[4], lid: l.id, sents: [] }; feed(w[0]); feed(w[3]); });
    l.sents.forEach(s => { feed(s.en); s.alt.forEach(feed); s.gap.forEach(feed); });
    l.listen.lines.forEach(x => feed(x[1])); feed(l.write.model); l.free.forEach(f => feed(f.model)); l.rule.ex.forEach(e => feed(e[0]));
  });
  LU.talks.forEach(t => t.turns.forEach(u => { feed(u.en); u.models.forEach(m => feed(m[0])); }));
  // phrases qui contiennent chaque mot : pour le revoir dans des phrases différentes
  const all = []; Object.values(C.L).forEach(l => { l.sents.forEach((s, i) => all.push({ en: s.en, fr: s.fr, lid: l.id, i, lvl: l.lvl, n: ' ' + toks(s.en).join(' ') + ' ' })); l.words.forEach(w => all.push({ en: w[3], fr: w[4], lid: l.id, i: -1, lvl: l.lvl, n: ' ' + toks(w[3]).join(' ') + ' ' })); });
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
C.learn = k => { if (!S.items[k]) S.items[k] = { b: 0, e: 1, due: addDays(today(), 1), ok: 0, ko: 0, last: today() }; };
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
C.notionHit = (lid, ok) => { const n = S.notions[lid] || (S.notions[lid] = { m: .5, n: 0 }); n.m += .18 * ((ok ? 1 : 0) - n.m); n.n++; n.at = today(); };
C.weakNotions = () => Object.keys(S.notions).filter(l => C.L[l] && S.notions[l].n >= 4 && S.notions[l].m < .72).sort((a, b) => S.notions[a].m - S.notions[b].m);
C.strongNotions = () => Object.keys(S.notions).filter(l => C.L[l] && S.notions[l].n >= 8 && S.notions[l].m >= .85);
/* Compétences 0-100 : une réussite tire vers le niveau de l'exercice, une erreur vers un niveau plus bas. */
C.skillHit = (sk, lvl, ok, w = 1) => { if (S.skills[sk] == null) return; const p = S.skills[sk], tgt = ok ? lvl * 10 : Math.max(0, (lvl - 3) * 10); if ((ok && tgt > p) || (!ok && tgt < p)) S.skills[sk] = +(p + .05 * w * (tgt - p)).toFixed(2); };
C.cefr = p => p < 30 ? 'A1' : p < 50 ? 'A2' : p < 60 ? 'A2+' : p < 80 ? 'B1' : p < 90 ? 'B1+' : 'B2';
C.global = () => { const v = Object.values(S.skills); return v.reduce((a, b) => a + b, 0) / v.length; };

/* ---------- Carnet d'erreurs ---------- */
C.logErr = (ex, given, good, why) => { const id = ex.src || (ex.t + ':' + good); let e = S.errs.find(x => x.id === id); if (!e) { e = { id, lid: ex.lid || '', n: 0 }; S.errs.unshift(e); } Object.assign(e, { at: today(), q: ex.err || ex.q || '', given: String(given || '').slice(0, 300), good, why, ok: 0, done: false }); e.n++; S.errs.sort((a, b) => a.at < b.at ? 1 : -1); if (S.errs.length > 400) S.errs.length = 400; };
C.errOk = id => { const e = S.errs.find(x => x.id === id); if (e && !e.done) { e.ok++; if (e.ok >= 2) { e.done = true; bump('fixed'); } } };

/* ---------- Exercices ---------- */
const EST = C.EST = { rule: 50, card: 11, pairs: 30, img: 25, mcq: 13, word: 16, gap: 15, order: 25, toEn: 38, toFr: 34, dict: 36, fix: 32, listen: 65, read: 65, speak: 24, write: 170, free: 70 };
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
  card: (l, w) => ({ t: 'card', lid: l.id, w }), rule: l => ({ t: 'rule', lid: l.id }),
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
/* Une leçon = 3 étapes d'environ 5 minutes. */
C.step = (l, step) => {
  const n = l.sents.length, idx = shuffle([...Array(n).keys()]), easy = [...Array(n).keys()], T = canTiles(l);
  if (step === 1) { const em = l.words.filter(w => w[2]), out = [mk.rule(l)]; const half = Math.ceil(l.words.length / 2), A = l.words.slice(0, half), B = l.words.slice(half);
    A.forEach(w => out.push(mk.card(l, w))); out.push(mk.mcq(l, 0), mk.pairs(A.slice(0, 5))); B.forEach(w => out.push(mk.card(l, w))); if (em.length >= 3) out.push(mk.img(shuffle(em).slice(0, 5))); else out.push(mk.pairs(B.slice(0, 5)));
    out.push(mk.gap(l, 0), mk.mcq(l, 1), mk.gap(l, 1), C.wordEx('w:' + pick(l.words)[0].toLowerCase()), mk.order(l, 2)); return out; }
  if (step === 2) return [mk.gap(l, easy[2]), mk.order(l, 0), mk.mcq(l, 2), mk.toEn(l, 1, T), mk.dict(l, 3, T), mk.gap(l, 4), mk.toFr(l, 5), mk.fix(l, 0), mk.toEn(l, 3, T), mk.speak(l, 2), mk.gap(l, 6), mk.order(l, 5)];
  const end = hash(l.id) % 2 ? [mk.write(l)] : [mk.toEn(l, idx[2], false), mk.free(l, 1)];
  return [mk.listen(l), mk.toEn(l, idx[0], false), mk.fix(l, 1), mk.dict(l, idx[1], false), mk.fix(l, 2), mk.speak(l, idx[3]), mk.free(l, 0), ...end];
};
/* Après une erreur : même notion, autre phrase, autre forme. */
C.similar = ex => {
  const l = C.L[ex.lid]; if (!l) return null; if (ex.word) { const e = C.wordEx(ex.word); return e; }
  const cur = ex.src && ex.src.split('|'), i = cur ? +cur[2] : 0, n = l.sents.length, j = (i + 1 + rot(l, 'sim', n - 1)) % n, k = j === i ? (j + 1) % n : j;
  let r; if (ex.t === 'fix') r = mk.fix(l, (i + 1) % l.fix.length); else if (ex.t === 'dict') r = mk.dict(l, k, true); else if (ex.t === 'toEn') r = mk.toEn(l, k, true); else if (ex.t === 'toFr') r = mk.toFr(l, k); else if (ex.t === 'order') r = mk.order(l, k); else if (ex.t === 'speak') return null; else r = mk.gap(l, k); r.again = true; return r;
};
C.errEx = e => { if (e.id.startsWith('w:')) return C.W[e.id] ? C.wordEx(e.id) : null; const [lid, k, i] = e.id.split('|'), l = C.L[lid]; if (!l) return null; const n = e.n + e.ok;
  if (k === 's' && l.sents[i]) return [mk.toEn(l, +i, false), mk.gap(l, +i), mk.order(l, +i)][n % 3]; if (k === 'f' && l.fix[i]) return mk.fix(l, +i); if (k === 'q' && l.qcm[i]) return mk.mcq(l, +i); if (k === 'l') return mk.listen(l); if (k === 'r') return mk.read(l); return null; };

/* ---------- Parcours ---------- */
C.les = id => S.lessons[id] || { step: 0 };
C.startLevel = () => S.placed ? S.placed.start : 1;
C.levelOpen = id => id <= C.startLevel() || (S.tests[id - 1] || 0) >= 70;
C.lessonOpen = id => { const l = C.L[id]; if (l.bts) return true; if (!C.levelOpen(l.lvl)) return false; if (l.lvl < C.startLevel()) return true; const L = LU.levels.find(x => x.id === l.lvl), i = L.lessons.indexOf(l); return i === 0 || C.les(L.lessons[i - 1].id).step >= 3; };
C.levelDone = L => L.lessons.every(l => C.les(l.id).step >= 3);
C.next = () => { for (const L of LU.levels) { if (L.id < C.startLevel()) continue; const l = L.lessons.find(x => C.les(x.id).step < 3); if (l) return { l, step: C.les(l.id).step + 1 }; if ((S.tests[L.id] || 0) < 70) return { test: L }; } return null; };
C.levelTest = L => { const out = []; const T = ['gap', 'toEn', 'fix']; L.lessons.forEach((l, i) => { const r = rot(l, 't', 7); T.forEach((t, j) => out.push(t === 'fix' ? mk.fix(l, r % l.fix.length) : mk[t](l, (r + i + j * 3) % l.sents.length, false))); }); const a = pick(L.lessons), b = pick(L.lessons.filter(x => x !== a)); out.splice(5, 1, mk.listen(a)); out.splice(10, 1, mk.dict(b, rot(b, 'td', b.sents.length), false)); out.forEach(e => { e.test = true; }); return out; };

/* ---------- Séance du jour ---------- */
const cost = ex => (EST[ex.t] || 20);
const fit = (list, sec) => { const out = []; let s = 0; for (const e of list) { if (s && s + cost(e) > sec * 1.1) break; out.push(e); s += cost(e); } return out; };
C.review_ = sec => {
  const out = [], errs = S.errs.filter(e => !e.done && e.at < today()).slice(0, 6).map(C.errEx).filter(Boolean), due = C.dueWords(), hard = C.hardWords().filter(k => !due.includes(k)).slice(0, 3);
  const wk = C.weakNotions().slice(0, 3).flatMap(id => { const l = C.L[id], n = l.sents.length; return [mk.gap(l, rot(l, 'rv', n)), mk.toEn(l, rot(l, 'rv', n), canTiles(l))]; });
  const W = [...due, ...hard].map(C.wordEx); while (W.length || errs.length || wk.length) { for (let i = 0; i < 3 && W.length; i++) out.push(W.shift()); if (errs.length) out.push(errs.shift()); if (wk.length) out.push(wk.shift()); }
  if (!out.length) { const done = Object.keys(S.lessons).filter(k => C.L[k] && S.lessons[k].step); shuffle(done).slice(0, 5).forEach(id => { const l = C.L[id], n = l.sents.length; out.push(mk.gap(l, rot(l, 'rv', n)), mk.order(l, rot(l, 'rv', n)), mk.toFr(l, rot(l, 'rv', n))); }); }
  return fit(out, sec);
};
const reach = () => { const nx = C.next(); const cur = nx ? (nx.l ? nx.l.lvl : nx.test.id) : 10; return cur; };
/* Leçons déjà vues d'abord, puis niveau en cours ; un jour sur deux, on pioche côté BTS. */
C.pool = () => { const lv = reach(), st = Object.values(C.L).filter(l => !l.bts && (l.lvl < lv ? l.lvl >= Math.max(1, lv - 2) : l.lvl === lv && C.lessonOpen(l.id))); const bts = LU.bts.filter(l => lv >= 3 || C.les(l.id).step > 0 || LU.bts.indexOf(l) < 0); return { st, bts }; };
const least = (arr, k) => arr.slice().sort((a, b) => (S.seen[a.id + k] || 0) - (S.seen[b.id + k] || 0) || hash(a.id + today()) - hash(b.id + today()));
C.listenBlock = (sec, useBts) => { const { st, bts } = C.pool(), P = useBts && bts.length ? bts : st, T = reach() <= 4; const out = []; const co = least(P, 'li'); const a = co[0]; if (!a) return []; rot(a, 'li', 1); out.push(mk.listen(a)); const n = a.sents.length; for (let i = 0; i < 3; i++) out.push(mk.dict(a, rot(a, 'di', n), T)); const b = co[1] || a; if (b !== a) { rot(b, 'li', 1); out.push(S.skills.ce < S.skills.co ? mk.read(b) : mk.listen(b)); out.push(mk.dict(b, rot(b, 'di', b.sents.length), T), mk.dict(b, rot(b, 'di', b.sents.length), T)); } return fit(out, sec); };
C.exprBlock = (sec, useBts) => { const { st, bts } = C.pool(), P = useBts && bts.length ? bts : st, lv = reach(), T = lv <= 2; const a = least(P, 'ex')[0]; if (!a) return []; rot(a, 'ex', 1); const n = a.sents.length, out = []; const wr = S.skills.ee <= S.skills.eo;
  out.push(mk.speak(a, rot(a, 'sp', n)), mk.toEn(a, rot(a, 'te', n), T)); const left = C.left(); if (left != null && left < 75 && LU.examiner.length) { const E = LU.examiner.filter(q => q.lvl <= lv + 2); const q = (E.length ? E : LU.examiner)[hash(today()) % (E.length || LU.examiner.length)]; out.push(Object.assign({ t: 'free', skill: 'eo', src: 'x|' + q.q, lid: '' }, q)); }
  if (wr) out.push(mk.write(a), mk.free(a, rot(a, 'fr', 2))); else out.push(mk.free(a, rot(a, 'fr', 2)), mk.speak(a, rot(a, 'sp', n)), mk.free(a, rot(a, 'fr', 2)), mk.toEn(a, rot(a, 'te', n), T)); return fit(out, sec); };
C.BLOCKS = [['rev', 'Révision'], ['les', 'Nouvelle leçon'], ['lis', 'Écoute'], ['exp', 'Parler et écrire']];
C.daily = () => { const t = today(); if (!S.daily || S.daily.d !== t || S.daily.m !== S.mins) { const old = S.daily && S.daily.d === t ? S.daily.done : {}; S.daily = { d: t, m: S.mins, done: old || {}, bts: (diffDays('2026-01-01', t) % 2) === 0 }; if (!C.dueWords().length && !S.errs.some(e => !e.done && e.at < t) && !Object.keys(S.lessons).length) S.daily.skip = 'rev'; } return S.daily; };
C.blockList = () => { const d = C.daily(); return C.BLOCKS.filter(b => b[0] !== d.skip); };
/* Le temps choisi est un maximum : ce qui a déjà été passé aujourd'hui est déduit des blocs restants. */
C.lessonSec = () => { const nx = C.next(); if (!nx || S.daily.done.les) return 0; const one = nx.test ? 480 : C.step(nx.l, nx.step).reduce((a, e) => a + (EST[e.t] || 20), 0); return nx.test ? one : one * C.lessonSteps(); };
C.blockSec = () => { const d = C.daily(), o = C.blockList().filter(b => !d.done[b[0]] && b[0] !== 'les').length; return Math.max(90, (S.mins * 60 - (d.used || 0) - C.lessonSec()) / Math.max(1, o)); };
C.nextBlock = () => { const d = C.daily(); return C.blockList().find(b => !d.done[b[0]]) || null; };
C.block = id => { const s = C.blockSec(), d = C.daily(); if (id === 'rev') return { list: C.review_(s) }; if (id === 'lis') return { list: C.listenBlock(s, d.bts) }; if (id === 'exp') return { list: C.exprBlock(s, d.bts) };
  const nx = C.next(); if (!nx) return { list: C.review_(s) }; if (nx.test) return { test: nx.test }; return { step: nx }; };

/* ---------- Programme jusqu'au BTS ---------- */
C.left = () => S.exam ? diffDays(today(), S.exam) : null;
C.stepsLeft = () => LU.levels.filter(L => L.id >= C.startLevel()).reduce((a, L) => a + L.lessons.reduce((b, l) => b + 3 - Math.min(3, C.les(l.id).step), 0) + ((S.tests[L.id] || 0) >= 70 ? 0 : 1), 0);
C.program = () => { const left = C.left(), steps = C.stepsLeft(); if (left == null || left <= 0) return { left, steps };
  const rev = Math.min(28, Math.round(left * .2)), learn = Math.max(1, left - rev), perDay = steps / learn, cap = S.mins >= 30 ? 2 : S.mins >= 20 ? 1.4 : 1, ok = perDay <= cap; const rate = Math.min(perDay, cap); let day = 0; const plan = [];
  LU.levels.filter(L => L.id >= C.startLevel()).forEach(L => { const n = L.lessons.reduce((b, l) => b + 3 - Math.min(3, C.les(l.id).step), 0) + ((S.tests[L.id] || 0) >= 70 ? 0 : 1); if (!n) return; const from = day; day += n / Math.max(rate, .01); plan.push({ L, from: addDays(today(), Math.round(from)), to: addDays(today(), Math.max(Math.round(from), Math.round(day) - 1)), late: day > learn }); });
  return { left, steps, rev, learn, perDay, ok, plan, revFrom: addDays(today(), learn), need: ok ? S.mins : (perDay <= 1.4 ? 20 : 30), perWeek: Math.max(1, Math.round(rate * 7)) }; };
C.lessonSteps = () => { const p = C.program(); return p.perDay > 1.15 && S.mins >= 20 ? 2 : 1; };

/* ---------- Test de niveau ---------- */
C.placeScore = res => { const o = {}, pl = LU.placement; Object.keys(SK).forEach(k => { const it = pl.map((p, i) => [p, res[i]]).filter(x => x[0].skill === k); if (!it.length) return; const tot = it.reduce((a, [p]) => a + p.lvl, 0), got = it.reduce((a, [p, r]) => a + p.lvl * (r || 0), 0); o[k] = Math.round(92 * got / tot); }); o.eo = Math.round(Math.min(o.ee, o.co) * .7); return o; };
C.applyPlacement = res => { const sc = C.placeScore(res); Object.assign(S.skills, sc); const m = (sc.voc + sc.gram + sc.conj) / 3; const start = clamp(Math.floor(m / 11) + 1, 1, 7); S.placed = { at: today(), scores: sc, start, right: res.filter(r => r >= .6).length }; C.save(); return S.placed; };

/* ---------- Points, séries, défis, badges ---------- */
const bump = C.bump = (k, n = 1) => { S.cnt[k] = (S.cnt[k] || 0) + n; const d = C.day(); d.c = d.c || {}; d.c[k] = (d.c[k] || 0) + n; };
C.day = () => S.days[today()] || (S.days[today()] = { xp: 0, sec: 0, ok: 0, ko: 0 });
C.addXp = n => { S.xp += n; C.day().xp += n; };
C.addTime = s => { C.day().sec += Math.round(s); };
C.totalSec = () => Object.values(S.days).reduce((a, d) => a + d.sec, 0);
C.streak = () => { const act = d => S.days[d] && S.days[d].xp > 0; let d = today(), n = 0; if (!act(d)) d = addDays(d, -1); while (act(d)) { n++; d = addDays(d, -1); } return n; };
C.xpLevel = (xp = S.xp) => { let l = 1, need = 120, acc = 0; while (xp >= acc + need) { acc += need; l++; need = 120 + (l - 1) * 45; } return { l, cur: xp - acc, need }; };
C.stage = () => { const l = C.xpLevel().l; return l >= 20 ? 5 : l >= 12 ? 4 : l >= 7 ? 3 : l >= 3 ? 2 : 1; };
const QUESTS = [['ok', 20, '20 bonnes réponses'], ['ok', 35, '35 bonnes réponses'], ['listen', 3, '3 exercices d’écoute'], ['speak', 3, '3 phrases dites à voix haute'], ['write', 1, '1 petit texte écrit'], ['words', 10, '10 mots révisés'], ['nohint', 5, '5 phrases écrites sans aide'], ['errfix', 3, '3 erreurs du carnet retravaillées'], ['talk', 1, '1 conversation'], ['bts', 5, '5 exercices BTS']];
C.quests = () => { const t = today(), a = QUESTS.map((q, i) => [hash(t + i), q]).sort((x, y) => x[0] - y[0]).map(x => x[1]), out = []; a.forEach(q => { if (out.length < 3 && !out.some(o => o[0] === q[0])) out.push(q); }); const c = C.day().c || {}; return out.map(([k, n, l]) => ({ k, n, l, v: Math.min(n, c[k] || 0) })); };
C.week = () => { const d = C.now(), off = (d.getDay() + 6) % 7, mon = addDays(today(), -off), days = [...Array(7)].map((_, i) => addDays(mon, i)); const sum = f => days.reduce((a, x) => a + (S.days[x] ? f(S.days[x]) : 0), 0); return [{ id: mon + 'd', l: 'Travailler 5 jours cette semaine', n: 5, v: Math.min(5, sum(x => x.xp > 0 ? 1 : 0)) }, { id: mon + 'm', l: `${S.mins * 5} minutes dans la semaine`, n: S.mins * 5, v: Math.min(S.mins * 5, Math.floor(sum(x => x.sec) / 60)) }, { id: mon + 't', l: '2 conversations ou examens', n: 2, v: Math.min(2, sum(x => (x.c && ((x.c.talk || 0) + (x.c.mock || 0))) || 0)) }]; };
C.claim = () => { const got = []; S.claimed = (S.claimed || []).slice(-60); C.quests().forEach(q => { const id = today() + q.k; if (q.v >= q.n && !S.claimed.includes(id)) { S.claimed.push(id); C.addXp(25); bump('quest'); got.push(['Défi du jour réussi', q.l, 25]); } }); C.week().forEach(w => { if (w.v >= w.n && !S.claimed.includes(w.id)) { S.claimed.push(w.id); C.addXp(100); bump('weekq'); got.push(['Défi de la semaine réussi', w.l, 100]); } }); return got; };
const steps3 = () => Object.values(S.lessons).filter(l => l.step >= 3).length;
C.BADGES = [
  ['first', 'Première goutte', 'Finir une première étape', () => Object.keys(S.lessons).length >= 1], ['l1', 'Cuve pleine', 'Finir une leçon entière', () => steps3() >= 1], ['l10', 'Production lancée', 'Finir 10 leçons', () => steps3() >= 10], ['l30', 'Ligne à plein régime', 'Finir 30 leçons', () => steps3() >= 30],
  ['s3', 'Trois jours de suite', 'Série de 3 jours', () => C.streak() >= 3], ['s7', 'Semaine complète', 'Série de 7 jours', () => C.streak() >= 7], ['s30', 'Un mois sans pause', 'Série de 30 jours', () => C.streak() >= 30],
  ['w50', '50 mots rencontrés', 'Découvrir 50 mots', () => C.known() >= 50], ['m25', '25 mots maîtrisés', 'Maîtriser 25 mots', () => C.mastered() >= 25], ['m150', '150 mots maîtrisés', 'Maîtriser 150 mots', () => C.mastered() >= 150],
  ['e10', 'Je répare', 'Corriger 10 erreurs du carnet', () => (S.cnt.fixed || 0) >= 10], ['v20', 'Voix ouverte', 'Dire 20 phrases à voix haute', () => (S.cnt.speak || 0) >= 20], ['li30', 'Oreille fine', '30 exercices d’écoute', () => (S.cnt.listen || 0) >= 30], ['wr10', 'Plume anglaise', 'Écrire 10 textes', () => (S.cnt.write || 0) >= 10],
  ['t7', 'À l’aise partout', '7 conversations terminées', () => Object.keys(S.talks).length >= 7], ['b6', 'Opérateur bilingue', '6 leçons BTS terminées', () => LU.bts.filter(l => C.les(l.id).step >= 3).length >= 6], ['x1', 'Contrôle validé', 'Réussir un contrôle de niveau', () => Object.values(S.tests).some(v => v >= 70)], ['mock3', 'Prêt pour le jour J', '3 examens blancs terminés', () => S.mocks.length >= 3]];
C.newBadges = () => C.BADGES.filter(b => !S.badges[b[0]] && b[3]()).map(b => { S.badges[b[0]] = today(); return b; });

/* Résultat d'un exercice : tout ce qui apprend passe par ici. r = {ok, hint, given, good, why, self} */
C.result = (ex, r) => {
  const d = C.day(), typed = !ex.tiles && ['toEn', 'dict', 'toFr', 'fix', 'word', 'write', 'free'].includes(ex.t);
  if (r.ok) d.ok++; else d.ko++;
  let xp = r.ok ? (ex.t === 'write' ? 30 : ex.t === 'free' || ex.t === 'listen' || ex.t === 'read' ? 18 : typed ? 14 : 10) : 3; if (r.hint) xp = Math.max(3, Math.round(xp * .6)); C.addXp(xp);
  if (r.ok) bump('ok'); if (ex.t === 'listen' || ex.t === 'dict') bump('listen'); if (ex.t === 'speak' || (ex.t === 'free' && r.spoken)) bump('speak'); if (ex.t === 'write') bump('write'); if (ex.word) bump('words'); if (r.ok && typed && !r.hint && ['toEn', 'dict', 'fix'].includes(ex.t)) bump('nohint'); if (ex.fromErr) bump('errfix'); if (ex.lid && ex.lid.startsWith('b-')) bump('bts');
  if (!r.self) { if (ex.skill) C.skillHit(ex.skill, ex.lvl || 1, r.ok, r.hint ? .5 : 1); if (ex.lid && C.L[ex.lid] && !['speak'].includes(ex.t)) { C.notionHit(ex.lid, r.ok); if (!['voc'].includes(ex.skill) && C.L[ex.lid].skill !== ex.skill && ['toEn', 'fix'].includes(ex.t)) C.skillHit(C.L[ex.lid].skill, ex.lvl, r.ok, .5); } }
  if (ex.word) C.review(ex.word, r.ok && !r.hint);
  if (r.ok) { if (ex.src) C.errOk(ex.src); } else if (r.good && !r.self) C.logErr(ex, r.given, r.good, r.why || ex.why || '');
  return xp;
};
})();
