/* Level Up English : correcteur local (aucun réseau, aucun accès à l'écran, testable dans Node).
   Gram.analyze(text, ctx) → voir V2.md. Principe : mieux vaut se taire que corriger à tort. */
(function (root) {
'use strict';
const L = root.GramLex || (typeof require === 'function' ? require('./gram-lex.js') : null);
const G = {};
const set = s => new Set(typeof s === 'string' ? s.split(/[ |]+/) : s);

/* ---------- Formes des mots ---------- */
const IRR = {}, NIRR = {};
L.irr.split('|').forEach(x => { const [a, b, c] = x.split(' '); IRR[a] = [b, c]; });
IRR.go = ['went', 'gone']; IRR.do = ['did', 'done']; IRR.have = ['had', 'had']; IRR.be = ['was', 'been'];
L.nirr.split('|').forEach(x => { const [a, b] = x.split(' '); NIRR[a] = b; });
const DBL = set(L.dbl);
const cvc = w => w.length > 2 && /^[^aeiou]*(qu)?[aeiou][^aeiouwxy]$/.test(w);
const dbl = w => cvc(w) || DBL.has(w);
const sfx = w => /(s|x|z|ch|sh)$/.test(w) || /^(potato|tomato|hero|echo|go|do|veto|cargo|undergo)$/.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's';
const edf = w => /e$/.test(w) ? w + 'd' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ied' : dbl(w) ? w + w.slice(-1) + 'ed' : w + 'ed';
const ing = w => w === 'be' ? 'being' : /ie$/.test(w) ? w.slice(0, -2) + 'ying' : /(ee|oe|ye)$/.test(w) ? w + 'ing' : /e$/.test(w) ? w.slice(0, -1) + 'ing' : dbl(w) ? w + w.slice(-1) + 'ing' : w + 'ing';
const p3 = w => w === 'have' ? 'has' : w === 'be' ? 'is' : sfx(w);
const past = w => IRR[w] ? IRR[w][0] : edf(w), pp = w => IRR[w] ? IRR[w][1] : edf(w);
const plur = w => NIRR[w] || (/man$/.test(w) && !/^(human|german|roman)$/.test(w) ? w.slice(0, -3) + 'men' : sfx(w));
const short1 = w => /^[^aeiou]*[aeiouy]+[^aeiouy]*e?$/.test(w);
const canEr = w => short1(w) || /[^aeiou]y$/.test(w) || /^(quiet|simple|narrow|clever|gentle|shallow|noble|humble|little)$/.test(w);
const CMPI = { good: ['better', 'best'], bad: ['worse', 'worst'], far: ['further', 'furthest'], fun: ['more fun', 'most fun'] };
const er = (w, x) => CMPI[w] ? CMPI[w][x === 'est' ? 1 : 0] : /e$/.test(w) ? w + x.slice(1) : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'i' + x : cvc(w) ? w + w.slice(-1) + x : w + x;

/* ---------- Lexique ----------
   Une fiche : c = natures possibles et leur poids ; vb/z/d/p/g = lemme si base, -s, passé, participe, -ing ;
   n/s = lemme si singulier, pluriel ; j/cmp/sup = adjectif ; vu/nu/ju = poids d'emploi ; r = rang. */
let X = null, WRONG = null, BUCK = null, FR, FRF, TYPO, TI, TR, NT;
const ent = w => { let e = X.get(w); if (!e) X.set(w, e = { c: {}, r: 3 }); return e; };
function build() {
  if (X) return; X = new Map();
  const add = (w, r, tags, props) => { const e = ent(w); if (r < e.r) e.r = r; for (const t in tags) e.c[t] = Math.max(e.c[t] || 0, tags[t]); if (props) for (const k in props) if (!e[k] || /^[vnj]u$/.test(k) && props[k] > e[k]) e[k] = props[k]; };
  L.w.split('\n').forEach(line => {
    const i = line.indexOf(':'), sig = line.slice(0, i - 1), r = +line[i - 1];
    line.slice(i + 1).split(' ').forEach(w => { for (const ch of sig) {
      const T = ch.toUpperCase(), u = ch === T ? .9 : .08;
      if (T === 'V') { add(w, r, { F: u, I: u }, { vb: w, vu: u }); add(p3(w), r, { F: u }, { z: w, vu: u }); add(past(w), r, { F: u }, { d: w, vu: u }); add(pp(w), r, { V: u }, { p: w, vu: u }); add(ing(w), r, { G: u }, { g: w, vu: u }); }
      else if (T === 'N') { add(w, r, { N: u }, { n: w, nu: u }); add(plur(w), r, { N: u }, { s: w, nu: Math.max(u, .3) }); }
      else if (T === 'S') add(w, r, { N: u }, { s: w, pt: 1, nu: u });
      else if (T === 'J') { add(w, r, { J: u }, { j: w, ju: u }); if (canEr(w) && !CMPI[w] && !/(ed|ing|less|ous|ful|ish|ive|al)$/.test(w)) { const q = Math.min(3, r + 1); add(er(w, 'er'), q, { J: u }, { cmp: w, ju: u }); add(er(w, 'est'), q, { J: u }, { sup: w, ju: u }); } }
      else if (T === 'R') add(w, r, { R: u });
    } });
  });
  L.closed.split('|').forEach(g => { const i = g.indexOf(':'), k = g.slice(0, i), c = {}; let uh = 0; for (let j = 0; j < k.length; j += 2) if (k[j] === 'i') uh = 1; else c[k[j]] = +k[j + 1] / 10; g.slice(i + 1).split(' ').forEach(w => add(w, 0, uh && !Object.keys(c).length ? { R: .3 } : c, { cl: 1, uh })); });
  [['better', 'cmp', 'good'], ['worse', 'cmp', 'bad'], ['further', 'cmp', 'far'], ['farther', 'cmp', 'far'], ['best', 'sup', 'good'], ['worst', 'sup', 'bad']].forEach(([w, k, v]) => add(w, 0, { J: .5 }, { [k]: v }));
  const aux = (ws, tagc, o) => ws.split(' ').forEach(w => { X.set(w, Object.assign({ c: { [tagc]: .9 }, r: 0, cl: 1 }, o)); });
  aux('am is are was were be been being', 'B', { be: 1 }); aux('have has had having', 'H', { hv: 1 }); aux('do does did', 'X', { dv: 1 });
  add('done', 0, { V: .9 }, { p: 'do' }); add('doing', 0, { G: .9 }, { g: 'do' });
  const nm = (l, p) => L[l].forEach(w => { const e = ent(w); e.r = Math.min(e.r, 1); e.c.E = .9; Object.assign(e, p); });
  nm('countries', { nm: 1, ctry: 1 }); nm('cities', { nm: 1, city: 1 }); nm('fnames', { nm: 1, who: 'f' }); nm('mnames', { nm: 1, who: 'm' }); nm('names', { nm: 1 }); nm('days', { nm: 1, day: 1 }); nm('months', { nm: 1, mon: 1 });
  L.days.forEach(d => X.set(d + 's', { r: 1, c: { E: .9 }, nm: 1, days: 1 }));
  L.nats.forEach(w => X.set(w, { r: 1, c: { J: .8, N: .2 }, j: w, ju: .8, nat: 1, nu: .2 }));
  'american european african asian australian canadian mexican brazilian belgian german italian russian egyptian moroccan algerian tunisian greek indian norwegian ukrainian romanian'.split(' ').forEach(w => { const e = ent(w); e.n = w; e.nu = .3; X.set(w + 's', { c: { N: .9 }, s: w, nu: .9, nat: 1, r: 1 }); });
  FR = new Map(); L.fr.split(',').forEach(x => { const [a, b] = x.split(':'); if (!X.has(a)) FR.set(a, b); }); FRF = set(L.frf);
  /* deuxièmes formes et mots courants absents du lexique */
  'learn:learnt burn:burnt dream:dreamt spell:spelt smell:smelt spill:spilt spoil:spoilt lean:leant leap:leapt'.split(' ').forEach(x => { const [v, f] = x.split(':'); add(f, 1, { F: .5, V: .5 }, { d: v, p: v, vu: .9 }); });
  add('gotten', 1, { V: .9 }, { p: 'get', vu: .9 }); add('been', 0, { V: .9 }, null);
  'noun verb pronoun adverb adjective quid excerpt extract'.split(' ').forEach(w => { add(w, 1, { N: .9 }, { n: w, nu: .9 }); if (w !== 'quid') add(plur(w), 1, { N: .9 }, { s: w, nu: .9 }); });
  { const e = ent('quid'); e.s = 'quid'; } add('ageing', 1, { N: .5, G: .5 }, { g: 'age', nu: .5, vu: .9 }); add('persons', 1, { N: .9 }, { s: 'person', nu: .9 });
  const more = (g, ws) => ws.split(' ').forEach(w => { if (g === 'J') add(w, 1, { J: .9 }, { j: w, ju: .9 }); else if (g === 'R') add(w, 1, { R: .9 }); else if (g === 'N') { add(w, 1, { N: .9 }, { n: w, nu: .9 }); add(plur(w), 1, { N: .9 }, { s: w, nu: .9 }); } });
  more('J', 'major minor brown rural junior senior chief outdoor indoor widespread evident dominant moderate rigid vague'); more('R', 'apparently previously largely widely hence continually consequently similarly thereby presumably'); more('N', 'association valley output professor controversy emission county historian researcher tram');
  'travel cancel label model'.split(' ').forEach(v => { add(v + 'ed', 1, { F: .5, V: .5 }, { d: v, p: v, vu: .9 }); add(v + 'ing', 1, { G: .9 }, { g: v, vu: .9 }); });
  { let p = ''; MORE = new Set(); L.more.replace(/(\d)([a-z]*)/g, (m, k, r) => { p = p.slice(0, +k) + r; MORE.add(p); return ''; }); }
  'order email text'.split(' ').forEach(v => add(v, 0, { F: .3, I: .4 }, { vb: v, vu: .4 }));
  'youth customs crossroads headquarters species series'.split(' ').forEach(w => COLLECT.add(w));
  X.forEach((e, w) => { if (e.n === w && e.s && e.s !== w && /s$/.test(w) && plur(e.s) === w && !/^(news|works|means|glasses|maths)$/.test(w)) e.n = 0; });
  add('punchy', 1, { J: .9 }, { j: 'punchy', ju: .9 }); add('gonna', 1, { G: .9 }, { cl: 1 }); add('wanna', 1, { F: .9 }, { cl: 1 }); add('gotta', 1, { F: .5, V: .5 }, { cl: 1 }); add('lemme', 1, { K: .9 }, { cl: 1 }); add('gimme', 1, { F: .9 }, { cl: 1 });
  'megan nora leah zoe ella mia ava lily ruby holly amber daisy ivy maya nadia sofia elena clara'.split(' ').forEach(w => { const e = ent(w); if (e.r > 1) { e.r = 1; e.c.E = .9; e.nm = 1; e.who = 'f'; } });
  'owen liam noah ethan lucas mason logan dylan ryan kevin brian colin graham nathan felix hugo omar karim'.split(' ').forEach(w => { const e = ent(w); if (e.r > 1) { e.r = 1; e.c.E = .9; e.nm = 1; e.who = 'm'; } });
  ['cant', 'wont', 'dont', 'im'].forEach(w => X.delete(w)); TYPO = new Map(); L.typos.split(',').forEach(x => { const [a, b] = x.split(':'); if (!X.has(a)) TYPO.set(a, b); });
  NT = L.tags.length; TI = {}; [...L.tags].forEach((c, i) => TI[c] = i); TR = new Float64Array(NT * NT);
  for (let i = 0; i < NT * NT; i++) { const c = L.trans.charCodeAt(i); TR[i] = (c <= 57 ? c + 4 : c <= 90 ? c - 65 : c - 71) / 6; }
}
/* Formes fabriquées par erreur : goed, childs, driveing, studys, stoped, biger... */
function wrongs() {
  if (WRONG) return WRONG; WRONG = new Map(); const put = (w, v) => { if (!X.has(w) && !WRONG.has(w)) WRONG.set(w, v); };
  X.forEach((e, w) => {
    const dw = w + w.slice(-1);
    if (e.vb === w && e.vu > .05) {
      if (IRR[w]) { const t = { v: w, irr: 1 }; [edf(w), w + 'ed', IRR[w][0] + 'ed', IRR[w][1] + 'ed'].forEach(x => put(x, t)); put(IRR[w][0] + 's', { v: w, z: 1 }); }
      else { const t = { v: w, ed: 1 }; put(w + 'ed', t); put(dw + 'ed', t); if (/y$/.test(w)) put(w.slice(0, -1) + 'ied', t); }
      put(w + 'ing', { v: w, ing: 1 }); put(dw + 'ing', { v: w, ing: 1 }); if (/y$/.test(w)) put(w.slice(0, -1) + 'ing', { v: w, ing: 1 });
      if (/([^aeiou]y|s|x|ch|sh)$/.test(w)) put(w + 's', { v: w, z: 1 });
    }
    if (e.n === w && e.nu > .05) { if (NIRR[w] || /man$/.test(w)) { put(w + 's', { n: w, ni: 1 }); put(sfx(w), { n: w, ni: 1 }); put(plur(w) + 's', { n: w, ni: 1 }); } else if (/([^aeiou]y|s|x|ch|sh)$/.test(w)) put(w + 's', { n: w }); }
    if (e.j === w && e.ju > .3 && !e.nat) { if (!e.n) put(w + 's', { j: w, pl: 1 }); const long = !canEr(w); if (!/ly$/.test(w)) { put(w + 'er', { j: w, er: 1, long }); put(w + 'est', { j: w, est: 1, long }); if (CMPI[w]) { put(dw + 'er', { j: w, er: 1 }); put(dw + 'est', { j: w, est: 1 }); } } if (/l$/.test(w)) put(w + 'y', { adv: w + 'ly' }); }
  });
  Object.keys(L.massS).forEach(w => WRONG.set(w, { n: L.massS[w], mass: 1 }));
  return WRONG;
}
const MASS = set(L.mass), MASS0 = set(L.mass0), COUNT = set(L.count), JOBS = set(L.jobs), PLACES = set(L.places), SPORTS = set(L.sports), LANGS = set(L.langs), FEM = set(L.fem), MASC = set(L.masc), ANW = set(L.an), YUW = set(L.yu);
'orange plant class watch cake pizza egg film'.split(' ').forEach(w => COUNT.delete(w));
const PERS = new Set([...L.fem, ...L.masc, ...L.jobs, ...'friend colleague neighbour neighbor boss child baby parent person cousin customer visitor kid guy team people employee worker landlord police family animal dog cat horse bird twin'.split(' ')]);
const COLLECT = set('family team staff company government class group crew police band couple data majority public audience crowd army committee management number lot plenty half rest percent % range variety pair fish sheep media maths physics news politics united bts none');
const UNITS = set('second minute hour day week month year euro pound dollar cent metre meter kilometre kilometer km kg kilo gram litre liter degree mile percent centimetre millimetre tonne time');
const TIMEU = set('second minute hour day week month year');
const NUMW = {}; 'two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ').forEach((w, i) => NUMW[w] = i + 2); 'thirty forty fifty sixty seventy eighty ninety hundred'.split(' ').forEach((w, i) => NUMW[w] = i * 10 + 30); NUMW.thousand = 1000;
const STATIVE = set('agree like want need know love hate prefer understand believe belong own have mean seem remember forget hope wish live come depend cost contain exist speak');
const STAT2 = set('know need want believe belong own understand prefer mean seem agree');
const VOWEL = w => { if (/^\d/.test(w)) return /^(8|11(\D|$)|18(\D|$)|11\d{3}|18\d{3})/.test(w); if (w.length > 1 && /^[A-Z]+$/.test(w)) return /^[AEFHILMNORSX]/.test(w); w = w.toLowerCase(); const h = w.split('-')[0]; if (ANW.has(w)) return true; if (YUW.has(w) || YUW.has(h) || /^(uni(?!n|m)|eu|ewe|use|usu|uti|uto|ubi|ura|uri|one-|once)/.test(w)) return false; return /^[aeiouàâäéèêëîïôöùûü]/.test(w); };

/* ---------- Découpe ---------- */
const AZ = 'A-Za-zÀ-ÖØ-öø-ÿœŒ', WRX = new RegExp(`[${AZ}]+(?:['’‘\`´][${AZ}]+)*(?:-[${AZ}0-9]+(?:['’][a-z]+)?)*|\\d+(?:[.,:]\\d+)*(?:[a-zA-Z]+)?(?:-[A-Za-z]+)*|%|°|[^\\sA-Za-z0-9]`, 'g');
const PRON = { i: '1', he: 's', she: 's', it: 's', we: 'p', you: 'p', they: 'p' };
const POSS = { me: 'my', i: 'my', he: 'his', him: 'his', she: 'her', we: 'our', they: 'their', you: 'your' };
const OBJ = { i: 'me', he: 'him', she: 'her', we: 'us', they: 'them' };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
let WID = 0, MORE = null;
/* « don't » → [do][n't] ; s, e = positions dans le texte */
function split(raw, s) {
  const r = raw.replace(/[’‘`´]/g, "'"), lw = r.toLowerCase(), out = [], id = ++WID; let m;
  const T = (w, a, b, glue, x) => out.push(Object.assign({ w, d: r.slice(a, b), s: s + a, e: s + b, glue, k: 'w', wid: id }, x)), n = r.length;
  if (lw === 'cannot') { T('can', 0, 3, false); T('not', 3, 6, true); return out; }
  if ((m = /^(.+)n't$/.exec(lw))) { const b = m[1]; T({ ca: 'can', wo: 'will', sha: 'shall', ai: 'is' }[b] || b, 0, n - 3, false, b === 'ai' ? { aint: 1 } : null); T('not', n - 3, n, true); return out; }
  if ((m = /^(.+)'(m|re|ve|ll|d|s)$/.exec(lw)) && !/^o'/.test(lw)) { const a = m[1].length; T(m[1], 0, a, false); T({ m: 'am', re: 'are', ve: 'have', ll: 'will', d: 'would', s: "'s" }[m[2]], a, n, true, { cl: m[2] }); return out; }
  T(lw, 0, n, false, { k: /^\d/.test(r) ? 'n' : /^[A-Za-zÀ-ÿœŒ]/.test(r) ? 'w' : 'p' }); return out;
}
function tokenize(text) {
  const sents = [[]], all = []; let m; WRX.lastIndex = 0; while ((m = WRX.exec(text))) all.push([m[0], m.index]);
  for (let i = 0; i < all.length; i++) {
    const [r, s] = all[i], next = all[i + 1];
    if (i && /\n/.test(text.slice(all[i - 1][1] + all[i - 1][0].length, s)) && sents[sents.length - 1].length) sents.push([]);
    const S = sents[sents.length - 1], p = S[S.length - 1], sp = /\s/.test(text[s - 1] || '');
    if (/^[.!?…;:]$/.test(r)) {
      if (r === '.' && p && p.e === s && next && (/^(mr|mrs|ms|dr|st|vs)$/.test(p.w) || /^(e|g|a|p|m|etc|no)$/.test(p.w) && !/^[A-Z]/.test(next[0]))) { p.dot = 1; p.e = s + 1; p.d += '.'; continue; }
      S.push({ w: r, d: r, s, e: s + 1, k: 'p', glue: true, wid: ++WID, sp });
      if (!next || !/^[.!?…"”»)]$/.test(next[0])) sents.push([]);
    } else if (!/^[A-Za-zÀ-ÖØ-öø-ÿœŒ0-9]/.test(r)) {
      if (/^['’]$/.test(r) && p && p.e === s && p.k === 'w' && /s$/.test(p.w) && text[s + 1] === ' ') { S.push({ w: "'s", d: "'", s, e: s + 1, k: 'w', glue: true, wid: p.wid, cl: 's', poss: 1 }); continue; }
      S.push({ w: r, d: r, s, e: s + 1, k: 'p', glue: !/[("“«#$£€&+\-–—/=]/.test(r), wid: ++WID, sp });
    } else S.push(...split(r, s));
  }
  return sents.filter(S => S.length).map(t => ({ t, q: false, n: 0 }));
}

/* ---------- Étiquetage (nature de chaque mot dans la phrase) ---------- */
function look(t) {
  if (t.x && t.xw === t.w) return t.x; t.xw = t.w; let e = X.get(t.w);
  if (t.k === 'n') e = { c: { Q: .9 }, r: 0, num: 1, known: 1 };
  else if (t.k === 'p' || t.w === "'s") e = { c: t.poss ? { D: 1 } : {}, r: 0, known: 1 };
  else if (!e && t.w.includes('-')) {
    const ps = t.w.split('-').filter(Boolean), kn = ps.every(p => X.has(p) || /^\d+$/.test(p) || /^(co|re|non|pre|anti|semi|ex|mid|un|self|multi|e|x|t|post|sub)$/.test(p)), last = X.get(ps[ps.length - 1]) || { c: {} }, num = ps.every(p => NUMW[p] || p === 'one');
    e = { c: num ? { Q: .9 } : { J: .6, N: last.n || last.s ? .5 : .1, R: .05, V: last.p ? .3 : 0 }, r: kn ? 1 : 9, known: kn, num, hy: 1, n: !num && last.n ? t.w : 0, s: !num && last.s ? t.w : 0, nu: .5, j: num ? 0 : t.w, ju: .6 };
  } else if (!e) { const w = t.w, c = /ly$/.test(w) ? { R: .8, J: .1 } : /ing$/.test(w) ? { G: .6, N: .3 } : /ed$/.test(w) ? { V: .5, F: .4 } : /s$/.test(w) ? { N: .6, F: .1, E: .2 } : /(ous|ful|ive|able|ible|al|ic)$/.test(w) ? { J: .8, N: .2 } : { N: .5, E: .3, J: .1, F: .03, I: .03 }; e = { c, r: 9, unk: 1, seen: MORE.has(w) ? 1 : 0 }; }
  if (!e.unk && !(e.hy && !e.known)) e.known = 1; t.x = e; return e;
}
const isCap = t => /^[A-ZÀ-Þ]/.test(t.d);
const IS_NEXT = set('a an the my your his her our their not in at on from here there so very too really just always never gonna going being also still already coming with about like because it that this quite now');
function clitics(T) {
  T.forEach((t, i) => {
    if (t.set) return; const p = T[i - 1], nx = T[i + 1], nn = T[i + 2];
    if (t.cl === 's') {
      t.set = 1; if (t.poss) { t.x = null; look(t); return; } let r;
      if (p && p.w === 'let') r = 'us'; else if (!p) r = 'is';
      else {
        const x = nx ? nx.x : { c: {} }, hs = nx && /^(got|been|had|done|become)$/.test(nx.w), nnN = nn && nn.k === 'w' && (nn.x.n || nn.x.s) && !nn.x.cl;
        if (/^(he|she|it|that|there|here|what|who|where|how|when|why|this|everything|something|nothing)$/.test(p.w)) r = hs ? 'has' : 'is';
        else if (!nx || nx.k === 'p') r = 'poss'; else if (hs) r = 'has'; else if (IS_NEXT.has(nx.w)) r = 'is';
        else if (x.g && !(x.nu > .5) && !nnN) r = 'is'; else if (x.p && !x.vb && !x.n && !nnN) r = 'is';
        else if (x.j && !(x.nu > .5) && (!nn || nn.k === 'p' || /^(and|but|to|with|for|at|in|than|because|today|now|about|that)$/.test(nn.w))) r = 'is'; else r = 'poss';
      }
      if (r === 'poss') t.poss = 1; else t.w = r; t.x = null; look(t);
    } else if (t.cl === 'd') { t.set = 1; let j = i + 1; while (T[j] && (T[j].w === 'not' || T[j].x.c.R > .5)) j++; const x = T[j] && T[j].x; t.w = x && (/^(better|been)$/.test(T[j].w) || x.p && !x.vb) ? 'had' : 'would'; look(t); }
  });
}
function tag(S) {
  const T = S.t, n = T.length; T.forEach(look); clitics(T);
  let prev = null; const back = [];
  for (let i = 0; i < n; i++) {
    const t = T[i]; let c = t.x.c;
    if (t.k === 'p') c = /^[.!?…;:]$/.test(t.w) ? { '.': 1 } : { ',': 1 };
    else if (t.x.unk && isCap(t)) c = i > 0 ? { E: .95, N: .05 } : { E: .6, N: .2, J: .05, G: /ing$/.test(t.w) ? .5 : 0 };
    else if (isCap(t) && i > 0 && !t.x.cl && !t.x.nat && T[i - 1].k !== 'p') c = Object.assign({}, c, { E: .5 });
    else if (t.x.nm && !isCap(t) && Object.keys(c).length > 1) c = Object.assign({}, c, { E: .1 });
    const row = {}, bk = back[i] = {}; let any = false;
    for (const g in c) { const g1 = TI[g]; if (!c[g] || g1 == null) continue; any = true; const em = -Math.log(c[g]) - L.uni[g1] * .09; let best = 1e9, bp = null;
      if (!prev) best = TR[TI['.'] * NT + g1]; else for (const h in prev) { const v = prev[h] + TR[TI[h] * NT + g1]; if (v < best) { best = v; bp = h; } }
      row[g] = best + em; bk[g] = bp; }
    if (!any) { const h = prev && Object.keys(prev)[0]; row.N = h ? prev[h] : 0; bk.N = h; }
    prev = row;
  }
  let cur = null, bv = 1e9; for (const g in prev) { const v = prev[g] + TR[TI[g] * NT + TI['.']]; if (v < bv) { bv = v; cur = g; } }
  for (let i = n - 1; i >= 0; i--) { T[i].g_ = cur; cur = back[i][cur]; }
  T.forEach((t, i) => { if (t.w === 'last' && 'FIV'.includes(t.g_) && T[i + 1] && (T[i + 1].x.day || T[i + 1].x.mon || TIMEU.has(T[i + 1].w) || /^(night|week|year|month|summer|winter|spring|autumn|weekend|time)$/.test(T[i + 1].w))) t.g_ = 'J'; if (t.w === 'extent' || t.w === 'extents') t.g_ = 'N'; });
}

/* ---------- Corrections ---------- */
let CTX = {};
function render(ts) { let o = ''; ts.forEach((t, i) => { const p = ts[i - 1]; o += (i && !t.glue && !(p.k === 'p' && /^[("“«#$£/-]$/.test(p.w)) ? ' ' : '') + t.d; }); return o; }
/* Remplace les mots i..j par rep (chaînes, ou mots de la phrase gardés tels quels). */
function fix(S, i, j, rep, m) {
  const T = S.t; let a = i, b = j, ch = true;
  while (ch) { ch = false; while (a > 0 && (T[a - 1].wid === T[a].wid || T[a].gr && T[a - 1].gr === T[a].gr)) { a--; ch = true; } while (b < T.length - 1 && (T[b + 1].wid === T[b].wid || T[b].gr && T[b + 1].gr === T[b].gr)) { b++; ch = true; } }
  const old = T.slice(a, b + 1), o0 = old[0], up = a <= S.start && isCap(T[S.start]), nt = [];
  rep.forEach(r => { if (typeof r !== 'string') nt.push(r); else r.split(' ').forEach(w => { if (w) nt.push(...split(w, 0).map(t => { delete t.s; delete t.e; return t; })); }); });
  const body = [...old.slice(0, i - a), ...nt, ...old.slice(old.length - (b - j))]; if (!body.length) return false;
  const g = { s: 1e9, e: -1, ms: [] };
  old.forEach(t => { const o = t.gr || t; g.s = Math.min(g.s, o.s); g.e = Math.max(g.e, o.e); if (t.gr) t.gr.ms.forEach(x => { if (!g.ms.includes(x)) g.ms.push(x); }); });
  g.ms.push(Object.assign({ cat: 'gram', sev: 'error', rule: '' }, m));
  if (up && body[0] !== o0) { if (body.includes(o0) && o0.w !== 'i' && !look(o0).nm && !o0.x.nat && !o0.x.unk) o0.d = o0.d.charAt(0).toLowerCase() + o0.d.slice(1); body[0].d = cap(body[0].d); }
  body.forEach((t, k) => { t.gr = g; if (t.cl && t.glue && (!k || body[k - 1].k === 'p') && k + a === 0) { t.glue = false; } });
  if (body[0] !== o0) body[0].glue = false; T.splice(a, old.length, ...body); tag(S); S.n++; return true;
}
const q = s => '« ' + s + ' »';
/* ---------- Outils de lecture ---------- */
const W = (T, i, s) => !!T[i] && T[i].k !== 'p' && (s.has ? s.has(T[i].w) : ('|' + s + '|').includes('|' + T[i].w + '|'));
const end = (T, i) => !T[i] || T[i].k === 'p';
const tg = (T, i, s) => !!T[i] && T[i].k !== 'p' && s.includes(T[i].g_);
const vlem = t => { const x = t.x; return x.be ? 'be' : x.hv ? 'have' : x.dv ? 'do' : x.vb || x.z || x.d || x.p || x.g; };
const isV = t => !!t && t.k === 'w' && (!!t.x.vb && t.x.vu > .3 && !t.x.nat || /^(have|be|do)$/.test(t.w));
/* verbe à la base, et presque jamais autre chose */
const pureV = t => isV(t) && !(t.x.nu > .3) && !(t.x.ju > .3) && (!t.x.cl || /^(have|be|do)$/.test(t.w));
const isN = t => !!t && t.k === 'w' && !!(t.x.n || t.x.s) && t.x.nu > .3;
const isJ = t => !!t && t.k === 'w' && !!t.x.j && t.x.ju > .5;
const isNum = t => !!t && (t.k === 'n' || !!t.x.num || !!NUMW[t.w]);
const plOnly = t => !!t && (t.x.pt || t.x.s && !t.x.n && t.x.s !== t.w);
const PLACEN = t => !!t && !!(t.x.ctry || t.x.city);
const ADVM = set('always never often also really usually sometimes just still only already ever even both all probably certainly definitely actually');
const isAdv = t => !!t && t.k === 'w' && (t.w === 'not' || ADVM.has(t.w) || t.g_ === 'R' && !/^(on|in|at|up|out|off|over|down|away|back|home|here|there|today|tomorrow|yesterday|tonight)$/.test(t.w));
const skipR = (T, i) => { while (isAdv(T[i])) i++; return i; };
const backR = (T, i) => { while (T[i] && T[i].k === 'w' && (isAdv(T[i]) || /^(today|tomorrow|yesterday|tonight)$/.test(T[i].w) && T[i].g_ === 'R')) i--; return i; };
const finites = (T, a = 0, b = T.length) => { const o = []; for (let i = a; i < b; i++) if ('FKXHB'.includes(T[i].g_) && T[i].k !== 'p') o.push(i); return o; };
const has = (T, rx) => T.some(t => rx.test(t.w));
const ctxQ = rx => !!CTX.question && rx.test(CTX.question);
const SING = set('someone somebody anyone anybody everyone everybody nobody something anything everything nothing one');

/* Groupe nominal commençant en i : {a, b, k} ; k = 1 (I), s, p ou u (on ne sait pas) */
function np(T, i) {
  const t = T[i]; if (!t || t.k === 'p') return null;
  if (PRON[t.w]) return { a: i, b: i, k: PRON[t.w], pr: t.w };
  if (/^(me|him|us|them)$/.test(t.w)) return { a: i, b: i, k: 'u', ob: t.w };
  if (SING.has(t.w) && !(t.w === 'one' && isN(T[i + 1]))) return { a: i, b: W(T, i + 1, 'else') ? i + 1 : i, k: 's', u: t.w };
  if (/^(mine|yours|hers|ours|theirs|myself|yourself|himself|herself|itself|ourselves|themselves|others)$/.test(t.w)) return { a: i, b: i, k: 'u' };
  let j = i, h = -1, det = null, num = null;
  for (; j < T.length; j++) {
    const u = T[j], g = u.g_, nx = T[j + 1], ng = nx && nx.k !== 'p' ? nx.g_ : '';
    if (u.k === 'p') { if (/^[-/&]$/.test(u.w) && h === j - 1 && ng && 'NE'.includes(ng)) continue; break; }
    if (u.poss) { if (h !== j - 1) break; if (ng && 'NEJQGV'.includes(ng)) { det = u; continue; } h = j; break; }
    if (g === 'D' || g === 'T') { if (j > i && !(j === i + 1 && /^(all|both|half|such|what)$/.test(T[i].w))) break; det = u; continue; }
    if (g === 'Q') { if (h >= 0 && u.k !== 'n') break; num = u; if (h >= 0) h = j; continue; }
    if (g === 'J') { if (h >= 0) break; continue; }
    if (g === 'R') { if (h < 0 && ng && ('JQ'.includes(ng) || ng === 'V' && tg(T, j + 2, 'N')) && /^(very|really|quite|so|too|more|most|less|extremely|fairly|pretty|highly|well|newly|nearly|almost|about|only)$/.test(u.w)) continue; break; }
    if (g === 'V' || g === 'G') { if (h < 0 && ng && 'NEJ'.includes(ng) && (j > i || g === 'V')) continue; break; }
    if (g === 'N' || g === 'E') { h = j; continue; }
    break;
  }
  if (h < 0) return j === i + 1 && (det && det.g_ === 'T' || num) ? { a: i, b: i, k: /^(this|that)$/.test(t.w) ? 's' : /^(these|those|both|many|few|several)$/.test(t.w) ? 'p' : 'u', dem: t.w } : null;
  const H = T[h], x = H.x; let k = 'u';
  if (H.g_ === 'E' || x.unk && isCap(H)) k = x.days || !x.nm && /s$/.test(H.w) ? 'u' : 's';
  else if (H.poss || H.k === 'n' || H.g_ === 'Q' || COLLECT.has(H.w) || x.unk) k = 'u'; else if (plOnly(H)) k = 'p'; else if (H.w === 'people') k = 'p'; else if (x.n === H.w && !x.s) k = 's';
  if (det && /^(the|a|an)$/.test(det.w) && !isN(H) && !H.x.s && H.g_ !== 'E') k = 'u';
  if (det && /^(these|those|both)$/.test(det.w)) k = 'p';
  const unit = UNITS.has(x.n) || UNITS.has(x.s);
  if (num && !unit && (NUMW[num.w] || /^(many|few|several)$/.test(num.w) || num.k === 'n' && num.w !== '1') && k === 's') k = T[h - 1] === num ? 'p' : 'u';
  if (num && unit) k = 'u';
  return { a: i, b: h, k, head: H, h, det, num, nm: H.g_ === 'E' };
}
function nps(S) { if (S.npv === S.n && S.nps) return S.nps; const T = S.t, o = []; for (let i = 0; i < T.length;) { const r = np(T, i); if (r) { o.push(r); i = r.b + 1; } else i++; } S.nps = o; S.npv = S.n; return o; }
const endsAt = (S, j) => nps(S).find(r => r.b === j);
const startOK = (T, a) => { const p = T[a - 1]; return !p || p.k === 'p' || 'CSWFR'.includes(p.g_) || !!p.x.uh; };
/* Sujet du verbe placé en i : {k, r, pr?, co?, rel?} ou null si ce n'est pas certain */
function subj(S, i) {
  const T = S.t; let j = backR(T, i - 1); if (j < 0 || T[j].k === 'p') return null;
  if (/^(who|which|that)$/.test(T[j].w) && j > S.start) { const r = endsAt(S, j - 1); return r && !r.pr && !r.ob && !r.dem && r.k !== 'u' && !(r.a && (/^(of|and|or)$/.test(T[r.a - 1].w) || 'PQ'.includes(T[r.a - 1].g_))) ? { k: r.k, r, rel: true } : null; }
  let r = endsAt(S, j); if (!r || r.ob) return null; let p = T[r.a - 1];
  if (WHX.test(T[r.a].w) || p && p.k === 'w' && (WHX.test(p.w) || /^(how|as|so)$/.test(p.w))) return null; // « what time do you... »
  if (r.pr) {
    const l = p && endsAt(S, r.a - 2);
    if (p && p.w === 'and' && l) { if (l.a <= S.start || T[l.a - 1].k === 'p' || /^(that|if|because|when|so|but|while|and)$/.test(T[l.a - 1].w)) return { k: 'p', r, co: true }; if (/^(it|you)$/.test(r.pr)) return null; }
    if (p && /^(or|nor)$/.test(p.w) && l) return null;
    if (/^(it|you)$/.test(r.pr) && p && p.k !== 'p' && (p.g_ === 'P' && !/^(before|after|since|until|as|like)$/.test(p.w) || p.w === 'to' || 'FIGV'.includes(p.g_) && !/^(think|know|hope|believe|say|guess|suppose|feel|see|mean|said|thought|knew|like|wish)$/.test(p.w))) return null;
    return { k: r.k, r, pr: r.pr };
  }
  for (let guard = 0; guard < 4; guard++) {
    p = T[r.a - 1]; if (!p) break; const l = endsAt(S, r.a - 2);
    if (p.w === 'and' || p.w === '&') { if (l && !l.ob && (l.a <= S.start || /^(if|when|because|that|so|but)$/.test(T[l.a - 1].w)) && !(l.k === 's' && r.k === 's' && !l.pr && !r.det && !r.nm)) return { k: 'p', r: l, co: true }; return null; }
    if (/^(or|nor)$/.test(p.w)) return null;
    if (p.g_ === 'P' || /^(to|like|as|than)$/.test(p.w)) {
      if (!l || l.ob || l.pr) return null;
      if (p.w === 'of' && (!l.head || COLLECT.has(l.head.w) || /^(kind|type|sort|series|percentage|part|quarter|third|bit|piece|dozen|hundreds|thousands|millions)$/.test(l.head.w))) return l.u === 'one' ? { k: 's', r: l, of: true } : null;
      if (l.k === 'u' || !(l.a <= S.start || startOK(T, l.a))) return null; r = Object.assign({}, l, { pp: true }); continue; }
    if (p.w === ',') { let f = false; for (let z = r.a - 2; z >= 0; z--) if ('FKXHBP'.includes(T[z].g_) || /^(yesterday|today|tomorrow|yes|no|however|then|now|well|so)$/.test(T[z].w)) f = true; if (!f && r.a - 2 > S.start) return null; }
    else if (p.k === 'p') { if (!/[:;"“«]/.test(p.w)) return null; }
    else if (!'SCW'.includes(p.g_) && !SAYV.test(p.w) && (finites(T, clStart(T, r.a), r.a).length || isV(T[S.start]) && S.start < r.a && T[S.start].g_ !== 'N')) return null; // « turned down the job offer »
    else if ('GVIME'.includes(p.g_) || p.g_ === 'N' && r.nm) return null;
    break;
  }
  return r.k === 'u' ? null : { k: r.k, r };
}
const WHX = /^(what|which|whose|whatever|whichever)$/, SAYV = /^(think|thinks|thought|know|knows|knew|hope|hopes|believe|believes|say|says|said|guess|suppose|feel|mean|means|sure|wish|bet|imagine)$/;
const clStart = (T, i) => { let j = i - 1; while (j > 0 && T[j].k !== 'p' && !'SCW'.includes(T[j].g_)) j--; return Math.max(0, j); };
const beF = (k, d) => d ? (k === 'p' ? 'were' : 'was') : k === '1' ? 'am' : k === 's' ? 'is' : 'are';
const doF = (k, d) => d ? 'did' : k === 's' ? 'does' : 'do';
const CAUS = set('let lets make makes made help helps helped have see saw seen watch watched hear heard feel felt letting making helping');
/* un auxiliaire (ou let, make, suggest...) commande-t-il le verbe en i ? */
function auxBefore(S, i) {
  const T = S.t;
  for (let j = i - 1, n = 0; j >= 0 && n < 7; j--, n++) { const t = T[j]; if (t.k === 'p') return null; if ('KXLBH'.includes(t.g_) || /^(can|could|will|would|must|should|may|might|do|does|did|wanna|gonna|lemme|gotta)$/.test(t.w)) return t; if (CAUS.has(t.w) && i - j > 1) return t; if (/^(suggest|recommend|insist|demand|propose|important|essential|vital|crucial|necessary|requests?|asks?|suggested|recommended|insisted)$/.test(t.w)) return t; if (t.g_ === 'G' || t.g_ === 'I' && n) return t; if ('FSW'.includes(t.g_) || t.g_ === 'C' && T[j + 1] && PRON[T[j + 1].w]) return null; }
  return null;
}
const isPerson = s => !!s && (s.pr ? s.pr !== 'it' : !!(s.r && (s.r.nm || s.r.u && !/thing$/.test(s.r.u) || s.r.head && PERS.has(s.r.head.x.s || s.r.head.w))));
const whyBe = (k, d, who) => d ? `Au passé, le verbe être devient was avec I, he, she et it, et were avec you, we et they. Ici : ${q(beF(k, d))}.` : who === 'i' ? 'Avec I, le verbe être au présent devient am.' : `Avec ${who || (k === 's' ? 'une seule personne ou une seule chose' : 'plusieurs personnes ou choses')}, le verbe être au présent devient ${beF(k)}.`;
const mkA = (S, dflt) => (a, b, rep, why, o) => fix(S, a, b, [].concat(rep), Object.assign({}, dflt, { why }, o));

/* ---------- Orthographe ---------- */
function orth(S) {
  const T = S.t;
  for (let i = 0; i < T.length; i++) {
    const t = T[i]; if (t.k !== 'w' || t.gr || t.dot) continue; const n = T[i + 1], w = t.w, first = i === S.start;
    const M = (rep, why, m) => fix(S, i, i, [rep], Object.assign({ cat: 'orth', rule: 'orth', why }, m)), kc = v => !first && isCap(t) && !v.includes(' ') ? cap(v) : v;
    if (t.d === 'i') { M('I', `${q('I')} (je) s'écrit toujours avec une majuscule, même au milieu d'une phrase.`, { rule: 'i-maj' }); continue; }
    const joined = t.glue || n && n.wid === t.wid;
    if (!joined && TYPO.has(w)) { const v = TYPO.get(w), ap = v.includes("'") && !w.includes("'"); M(kc(v), ap ? `Il manque l'apostrophe : ${q(v)}. Elle remplace une lettre qu'on n'entend plus.` : `Le mot s'écrit ${q(v)}.`, { rule: ap ? 'apostrophe' : 'orth' }); continue; }
    if (!isCap(t)) {
      if (t.x.day || t.x.days || t.x.mon && !/^(may|march|august)$/.test(w)) { M(cap(w), 'En anglais, les jours et les mois prennent une majuscule.', { rule: 'maj-jour' }); continue; }
      if (t.x.nat) { M(cap(w), 'En anglais, les langues et les nationalités prennent une majuscule.', { rule: 'maj-langue' }); continue; }
      if (PLACEN(t) && !/^(china|turkey|reunion)$/.test(w)) { M(cap(w), 'Un nom de pays ou de ville prend une majuscule.', { rule: 'maj-nom' }); continue; }
    }
    if (t.x.known || t.x.seen || derived(w) || t.glue || isCap(t) && !first || w.length < 3 || /^[A-Z]{2,}$/.test(t.d)) continue;
    if (/ies$/.test(w)) { const a = X.get(w.slice(0, -3) + 'y'); if (a && a.ju > .3 && !a.n) { M(w.slice(0, -3) + 'y', "En anglais, l'adjectif ne change jamais : pas de -s, même au pluriel.", { cat: 'gram', rule: 'adj-invariable' }); continue; } }
    const wr = wrongs().get(w), p = T[backR(T, i - 1)];
    if (wr) {
      if (wr.adv) M(wr.adv, `Le mot s'écrit ${q(wr.adv)}.`);
      else if (wr.v) { const v = wr.v; if (wr.irr || wr.ed) { const f = p && (p.x.hv || p.x.be) ? pp(v) : past(v); M(f, wr.irr ? `${q(cap(v))} est un verbe irrégulier : on n'ajoute pas -ed. Ici, on dit ${q(f)}.` : `Au passé, ce verbe s'écrit ${q(f)}.`, { cat: wr.irr ? 'conj' : 'orth', rule: wr.irr ? 'irregulier' : 'orth-ed' }); } else { const f = wr.ing ? ing(v) : p3(v); M(f, wr.ing ? `Avec -ing, ce verbe s'écrit ${q(f)}.` : `Avec he, she et it, ce verbe s'écrit ${q(f)}.`, { rule: 'orth-forme' }); } }
      else if (wr.mass) { const sg = wr.n, pr = T[i - 1], sw = pr && { many: 'much', these: 'this', those: 'that', few: 'little' }[pr.w]; if (sw) fix(S, i - 1, i, [sw, sg], { rule: 'indenombrable', why: `${q(sg)} ne se compte pas en anglais : pas de -s, et ${q(sw)} au lieu de ${pr.w}.` }); else M(sg, `${q(sg)} ne se compte pas en anglais : jamais de -s.`, { cat: 'gram', rule: 'indenombrable' }); }
      else if (wr.n) { const f = plur(wr.n); M(f, wr.ni ? `Pluriel irrégulier : ${wr.n} devient ${q(f)}, sans -s ajouté.` : `Au pluriel, on écrit ${q(f)}.`, { cat: wr.ni ? 'gram' : 'orth', rule: 'pluriel' }); }
      else if (wr.pl) M(wr.j, "En anglais, l'adjectif ne change jamais : pas de -s, même au pluriel.", { cat: 'gram', rule: 'adj-invariable' });
      else { const f = wr.long ? (wr.er ? 'more ' : 'most ') + wr.j : er(wr.j, wr.er ? 'er' : 'est'); M(f, wr.long ? `C'est un adjectif long : on met ${wr.er ? 'more' : 'most'} devant.` : `Cette forme s'écrit ${q(f)}.`, { cat: 'gram', rule: 'comparatif' }); }
      continue;
    }
    if (FR.has(w)) { const v = FR.get(w); M(kc(v), `${q(t.d)} est un mot français. En anglais : ${q(v)}.`, { cat: 'voc', rule: 'mot-francais' }); continue; }
    if (first && isCap(t) && n && (n.w === ',' || n.poss || n.w === "'s" || n.k === 'w' && (n.x.be || n.x.hv || n.x.z || /^(said|and)$/.test(n.w)))) continue;
    const g = suggest(w, isCap(t)); if (g) M(g.w, `Le mot s'écrit ${q(g.w)}.`, { sev: g.sure ? 'error' : 'tip' });
  }
}
function dist(a, b, max) { const n = a.length, m = b.length; if (Math.abs(n - m) > max) return 9; let p2 = null, p = Array.from({ length: m + 1 }, (_, i) => i); for (let i = 1; i <= n; i++) { const c = [i]; let lo = i; for (let j = 1; j <= m; j++) { let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1); c[j] = v; if (v < lo) lo = v; } if (lo > max) return 9; p2 = p; p = c; } return p[m]; }
/* mot absent du lexique mais bien formé : researcher, worsen, unhelpful */
const derived = w => { const m = /^(un|re|non|over|under|dis|mis|pre|out)?(.+?)(er|ers|en|ened|ness|less|able|ful|ish|ly|ment|ments|hood|ship|wise|like|free|al|ity|ist|ists|ism|ed|ing|s)?$/.exec(w); if (!m || !m[1] && !m[3]) return false; const b = m[2]; return b.length > 3 && [b, b + 'e', b.replace(/i$/, 'y')].some(z => { const e = X.get(z); return !!e && e.r < 2 && (!/^(s|ed|ing|er|ers|ly)$/.test(m[3]) || !!m[1] || /^(er|ers)$/.test(m[3]) && e.vu > .3 && !wrongs().has(w)); }); };
/* Le mot connu le plus proche, ou null */
function suggest(w, capd) {
  if (w.length < 4 || /['-]/.test(w)) return null;
  if (!BUCK) { BUCK = {}; X.forEach((e, k) => { if (!e.nm && e.r < 3 && k.length > 2 && !k.includes('-')) (BUCK[k[0]] = BUCK[k[0]] || []).push(k); }); }
  if (w.includes('.')) return null; let best = null, tie = false; const cw = CTX.words, max = w.length >= 8 ? 2 : 1, key = [...w].sort().join('');
  const go = (k, r) => { const d = dist(w, k, max); if (d > max) return; let sc = d * 3 + r * 1.2; if (k.length === w.length && [...k].sort().join('') === key) sc -= 1.5; if (cw && cw.has(k)) sc -= 3; if (best && Math.abs(best.sc - sc) < .5) { if (k !== best.w) tie = true; } else if (!best || sc < best.sc) { tie = false; best = { w: k, d, sc, r }; } };
  if (cw) cw.forEach(k => { if (!X.has(k)) go(k, 1); });
  (BUCK[w[0]] || []).forEach(k => go(k, X.get(k).r)); if (w[1] !== w[0]) (BUCK[w[1]] || []).forEach(k => { if (k[1] === w[0]) go(k, X.get(k).r); });
  if (!best) return null; const inC = !!cw && cw.has(best.w);
  if (best.d === 2 && (tie || !inC && best.r > 1) || capd && best.r > 0 && !inC) return null;
  return { w: best.w, sure: !tie && (inC || best.d === 1 && best.r <= 1 && w.length >= 5) };
}

/* ---------- Mots confondus ---------- */
function confus(S) {
  const T = S.t, C = (i, rep, why, j = i, o) => fix(S, i, j, [rep], Object.assign({ cat: 'orth', rule: 'confusion', why }, o));
  const two = (a, fa, b, fb) => `${q(a)} veut dire « ${fa} ». Pour dire « ${fb} », on écrit ${q(b)}.`;
  for (let i = 0; i < T.length; i++) {
    const t = T[i], w = t.w, p = T[i - 1], n = T[i + 1], n2 = T[i + 2], n3 = T[i + 3]; if (t.k !== 'w') continue; const pw = p ? p.w : '', nw = n && n.k !== 'p' ? n.w : '', st = i === S.start, Z = p2 => T[i - 2] && p2.test(T[i - 2].w);
    switch (w) {
      case 'then': if (p && (p.x.cmp || Z(/^(more|less)$/)) && nw && !/^(i|we|he|she|they)$/.test(nw)) C(i, 'than', `${q('then')} veut dire « ensuite ». Pour comparer, on écrit ${q('than')}.`); break;
      case 'than': if ((st || pw === ',' || pw === 'and') && nw && (PRON[nw] || isV(n) || n.g_ === 'D' && st)) C(i, 'then', `${q('than')} sert à comparer. Pour dire « ensuite », on écrit ${q('then')}.`); break;
      case 'their': if (nw && (n.x.be || nw === 'will')) C(i, 'there', two('their', 'leur', 'there', 'il y a')); break;
      case 'there': if (nw && COUNT.has(n.x.n) && (p && p.k === 'w' && (p.g_ === 'P' && !/^(from|near|over|in|up|down|out)$/.test(pw) || p.g_ === 'F' && vlem(p) !== 'go') || st && n2 && (n2.x.be || n2.g_ === 'F'))) C(i, 'their', two('there', 'là', 'their', 'leur')); break;
      case 'they': if (nw === 'are' && n.glue && isN(n2) && n3 && n3.x.be) C(i, 'their', two("they're", 'ils sont', 'their', 'leur'), i + 1); break;
      case 'your': if (nw && (/^(welcome|a|the|my)$/.test(nw) || nw === 'right' && end(T, i + 2) || (/^(very|so|not|always|too|really|late|in|from|sure|kidding|joking|beautiful|crazy|funny|amazing|awesome|early|wrong|happy|tired|ready|nice)$/.test(nw) || n.x.g && !(n.x.nu > .3) && !n.x.j) && !(n2 && n2.k === 'w' && (isN(n2) || n2.x.j || n2.x.g || n2.x.p)))) C(i, "you're", `${q('your')} veut dire « ton » ou « ta ». Ici c'est « tu es » : ${q("you're")}.`); break;
      case 'you': if (nw === 'are' && n.glue && n2 && COUNT.has(n2.w) && (n3 && n3.x.be || p && p.k === 'w' && (p.g_ === 'P' || p.x.be || p.g_ === 'F'))) C(i, 'your', two("you're", 'tu es', 'your', 'ton'), i + 1); break;
      case 'it': if (nw === 'is' && n.glue && isN(n2) && !n2.x.g && (n3 && n3.k === 'w' && (n3.x.be || n3.x.hv) && COUNT.has(n2.w) || p && p.k === 'w' && /^(in|on|of|with|from|to|lost|has|likes|eats)$/.test(pw) && isN(n2) && !MASS.has(n2.w) && !(n2.x.ju > .3) && end(T, i + 3) || p && p.k === 'w' && (p.g_ === 'P' || p.x.z || p.x.d) && COUNT.has(n2.w))) C(i, 'its', `${q("it's")} veut dire « c'est » (it is). Pour dire « son » ou « sa » pour une chose, on écrit ${q('its')}, sans apostrophe.`, i + 1); break;
      case 'its': if (nw && (/^(a|an|the|not|my|raining|snowing|ok|okay|been|because|me|him|you|your|his|here|there|in|at|on|for)$/.test(nw) || nw === 'time' && (end(T, i + 2) || W(T, i + 2, 'to|for')) || /^(very|too|so|really)$/.test(nw) && end(T, i + 3) || isJ(n) && nw !== 'own' && !(n.x.nu > .5) && end(T, i + 2) || n.x.day)) C(i, "it's", `${q('its')} veut dire « son » ou « sa ». Pour dire « c'est », on écrit ${q("it's")} (it is).`); break;
      case 'to':
        if (end(T, i + 1) && /^(me|you|him|her|us|them|i|he|here|there)$/.test(pw) && !T.slice(0, i - 1).some(z => /^(who|what|where|which|listen|talk|talking|speak|speaking|listening|want|wants|like|need|happened|happen|whom|go|going|tell|told|said|say|ask|asked|used|have|has|had|able|allowed|forced)$/.test(z.w))) C(i, 'too', `${q('to')} veut dire « à ». Pour dire « aussi », on écrit ${q('too')}, avec deux o.`);
        else if (/^(much|many)$/.test(nw) && (p && p.x.be || end(T, i + 2)) || p && p.x.be && isJ(n) && !n.x.nat && !(n.x.vu > .3) && !(n.x.nu > .3) && (end(T, i + 2) || W(T, i + 2, 'for|to|in|and|now|today|here'))) C(i, 'too', `Pour dire « trop », on écrit ${q('too')}, avec deux o.`); break;
      case 'too': if (pureV(n) && /^(want|wants|like|going|have|has|need|needs|nice|able|try|love|wanted|had)$/.test(pw)) C(i, 'to', `${q('too')} veut dire « aussi » ou « trop ». Devant un verbe, on écrit ${q('to')}.`); break;
      case 'now': if ((pw === 'not' || PRON[pw]) && T[i - 2] && T[i - 2].x.dv && end(T, i + 1) || nw && (/^(i|you|we|they)$/.test(pw) && /^(that|the|how|what|where|him|her|them|it|you|my|your|who|why)$/.test(nw) && (/^(that|how|what|where|who|why)$/.test(nw) || !finites(T, i + 1).length) || (pw === 'not' || PRON[pw]) && T[i - 2] && T[i - 2].x.dv && !finites(T, i + 1, i + 2).length)) C(i, 'know', `${q('now')} veut dire « maintenant ». Le verbe « savoir », c'est ${q('know')}.`); break;
      case 'know': if (/^(right|until|till|from)$/.test(pw) && end(T, i + 1) || st && PRON[nw] && n2 && n2.k === 'w' && (n2.x.be || n2.x.g || n2.g_ === 'F')) C(i, 'now', two('know', 'savoir', 'now', 'maintenant')); break;
      case 'where': if (/^(we|you|they)$/.test(pw) && nw && !PRON[nw] && !/^(the|a|my|your|his|her|is|are|was|were|to|people|there)$/.test(nw) && !Z(/^(tell|ask|show|told|asked)$/)) C(i, 'were', `${q('where')} veut dire « où ». Le passé de be avec you, we et they, c'est ${q('were')}.`); break;
      case 'were': if (st && nw && (n.x.dv || n.x.be && nw !== 'been')) C(i, 'where', `Pour dire « où », on écrit ${q('where')}, avec un h.`); else if (st && nw && n.x.g && !S.q) C(i, "we're", `Il manque l'apostrophe : ${q("we're")} (we are).`); break;
      case 'hear': if (p && (p.x.be && end(T, i + 1) || /^(come|live|work|sit|over|right)$/.test(pw) && (end(T, i + 1) || n.g_ === 'P'))) C(i, 'here', two('hear', 'entendre', 'here', 'ici')); break;
      case 'here': if ((/^(can|to|cannot|i)$/.test(pw) && !(pw === 'to' && Z(/^(come|came|get|moved?|close|back)$/)) || pw === 'not' && Z(/^(can|do|could|did)$/)) && /^(you|me|him|the|a|music|it|them|something|anything)$/.test(nw)) C(i, 'hear', two('here', 'ici', 'hear', 'entendre')); break;
      case 'by': if ((/^(to|can|will|i|we)$/.test(pw) || pw === 'not' && T[i - 2] && T[i - 2].x.dv) && /^(a|an|some|the|it|new|food|bread|two|my)$/.test(nw)) C(i, 'buy', two('by', 'par', 'buy', 'acheter')); break;
      case 'loose': if (/^(to|will|not|can|do|i|we|you|might|could)$/.test(pw) && nw) C(i, 'lose', two('loose', 'desserré', 'lose', 'perdre')); break;
      case 'quit': if (p && p.x.be && isJ(n)) C(i, 'quite', `Pour dire « assez », on écrit ${q('quite')}.`); break;
      case 'quiet': if (p && p.x.be && isJ(n) && !(n.x.nu > .3)) C(i, 'quite', two('quiet', 'calme', 'quite', 'assez')); break;
      case 'witch': if (st && nw && (n.x.be || isN(n))) C(i, 'which', two('witch', 'sorcière', 'which', 'lequel')); break;
      case 'whose': if (/^(a|the|in|here|there|that|this)$/.test(nw)) C(i, "who's", `${q('whose')} veut dire « à qui ». Ici c'est ${q("who's")} (who is).`); break;
      case 'an': if (p && p.k === 'w' && nw && (PRON[nw] || /^(the|my|his|her|then)$/.test(nw))) C(i, 'and', `Pour dire « et », on écrit ${q('and')}, avec un d.`); break;
      case 'ill': if (st && isV(n) && !end(T, i + 1)) C(i, "I'll", `Il manque l'apostrophe : ${q("I'll")} (I will).`); break;
      case 'id': if (st && /^(like|love|prefer)$/.test(nw)) C(i, "I'd", `Il manque l'apostrophe : ${q("I'd")} (I would).`); break;
      case 'lets': if (st && isV(n)) C(i, "let's", `Il manque l'apostrophe : ${q("let's")} (let us).`); break;
      case 'leave': case 'leaves': if (nw === 'in' && p && p.k === 'w' && (PRON[pw] || /^(to|also|and|not)$/.test(pw) || p.g_ === 'N' || p.g_ === 'E') && (PLACEN(n2) || n2 && n2.w === 'a' && T.slice(i + 3, i + 6).some(z => /^(flat|house|village|town|city|apartment)$/.test(z.w)))) C(i, w === 'leave' ? 'live' : 'lives', two('leave', 'partir', 'live', 'habiter'), i, { cat: 'voc' }); break;
      case 'fell': if (/^(i|we|you|they)$/.test(pw) && /^(good|bad|happy|sad|tired|sick|great|better|cold|hot|well|nervous|stressed)$/.test(nw)) C(i, 'feel', `${q('fell')} veut dire « est tombé ». Pour dire « je me sens », c'est ${q('feel')}.`); break;
      case 'advice': if (/^(to|i|can|will|would)$/.test(pw) && /^(you|him|her|them|me)$/.test(nw)) C(i, 'advise', `${q('advice')} est un nom (un conseil). Le verbe s'écrit ${q('advise')}.`); break;
      case 'advise': if (/^(an|some|good|the|your|any)$/.test(pw)) C(i, 'advice', `Le nom « conseil » s'écrit ${q('advice')}, avec un c.`); break;
      case 'diner': if (/^(for|have|make|cook|eat|after|before|had|having)$/.test(pw)) C(i, 'dinner', `Le repas du soir s'écrit ${q('dinner')}, avec deux n.`); break;
      case 'weak': if (/^(last|next|this|every|per)$/.test(pw) && end(T, i + 1)) C(i, 'week', two('weak', 'faible', 'week', 'semaine')); break;
      case 'boring': if ((pw === 'am' || Z(/^am$/) && isAdv(p)) && (end(T, i + 1) || /^(at|today|now|in|because|when|with)$/.test(nw))) C(i, 'bored', `${q('boring')} = ennuyeux (la chose). Pour dire que tu t'ennuies : ${q('bored')}.`, i, { cat: 'voc' }); break;
      case 'interesting': if (nw === 'in' && p && (p.x.be || Z(/^(am|is|are)$/) && isAdv(p)) && T.slice(0, i).some(z => /^(i|he|she|we|they|you)$/.test(z.w))) C(i, 'interested', `La personne est ${q('interested')} (intéressée). La chose est ${q('interesting')} (intéressante).`, i, { cat: 'voc' }); break;
      case 'exciting': if ((pw === 'am' || Z(/^am$/) && isAdv(p)) && (end(T, i + 1) || /^(to|about|for|because)$/.test(nw))) C(i, 'excited', `La personne est ${q('excited')}. La chose est ${q('exciting')}.`, i, { cat: 'voc' }); break;
    }
  }
}
/* ---------- Tournures fixes et calques du français ----------
   [motif, mots à remplacer « a-b », remplacement, pourquoi, options, condition(T, i, S)]
   Motif : ^ début, $ fin ou ponctuation, a|b mots, =lem toutes les formes d'un verbe, <V> verbe, <N> nom, <J> adjectif, <Num>, <D> déterminant, <P> pronom sujet, <L> pays ou ville, <*> un mot.
   Remplacement : $0 $1... mots gardés, ~lem = ce verbe à la même forme que le premier mot. */
const V_ = { cat: 'voc' }, F_ = { rule: 'formule' };
const YOU = 'my|your|his|her|our|their|the|a|an|this', PO = 'me|him|her|us|them|you';
const nTIME = (T, i) => TIMEU.has((T[i] && (T[i].x.s || T[i].x.n)) || '');
const PH = [
  ['^ morning|afternoon|evening good', '0-1', 'good $0', "L'ordre est good + moment de la journée.", F_],
  ['^ see tomorrow|soon|later $', '0-1', 'see you $1', `Il faut dire qui on va voir : ${q('see you')}.`, F_],
  ['^ you see soon|tomorrow|later', '0-1', 'see you', `La formule est ${q('see you soon')}.`, F_],
  ['^ please you', '0-1', 'thank you', `« Merci » se dit ${q('thank you')}. Please veut dire « s'il te plaît ».`, { cat: 'voc', rule: 'formule' }],
  ['thank $', '0-0', 'thank you', `« Merci » se dit ${q('thank you')} ou ${q('thanks')}.`, F_, (T, i) => !W(T, i - 1, 'to|i|we')],
  ['thank for|very', '0-0', 'thank you', `« Merci » se dit ${q('thank you')} ou ${q('thanks')}.`, F_, (T, i) => !W(T, i - 1, 'to|i|we')],
  ['thanks you', '0-1', 'thank you', `On dit ${q('thank you')} ou ${q('thanks')}, pas les deux.`, F_],
  ['^ excuse $', '0-0', 'excuse me', `La formule complète est ${q('excuse me')}.`, F_],
  ['nice to meet $', '2-2', 'meet you', `Il faut dire qui on rencontre : ${q('meet you')}.`, F_],
  ['please to <V>', '1-2', '$2', 'Après please, le verbe reste seul, sans to.', { rule: 'imperatif' }],
  ['^ do not to <V>', '2-3', '$3', "Après don't, le verbe reste seul, sans to.", { rule: 'imperatif' }],
  ["^ no <V> the|a|my|your|it|me|that|this|in|on|at|here", '0-0', "don't", `Pour interdire quelque chose, on commence par ${q("don't")} + verbe.`, { rule: 'imperatif-neg' }, (T, i) => !W(T, i + 1, 'need|use|problem|work|change|plan|smoking|help|answer|sign')],
  ['=have need of', '0-2', '~need', `« Avoir besoin de » se dit simplement ${q('need')}.`, { rule: 'have-need' }],
  ['how do|does|did <P> =call <*>', '0-0', 'what', `Pour demander un mot, on dit ${q('What do you call...?')}, pas how.`, { rule: 'how-call' }, (T, i) => !W(T, i + 4, 'you|me|him|her|us|them|back|the_') && !has(T, /^(phone|number|app|doctor|police|manager)$/)],
  ['=explain me|us|him|them', '0-1', '$0 to $1', `On explique quelque chose À quelqu'un : ${q('explain to me')}.`, { rule: 'explain-to' }],
  ['=say me|him|us|them', '0-0', '~tell', `Avec une personne juste après, on utilise ${q('tell')} : tell me.`, { cat: 'voc', rule: 'say-tell' }],
  ['=say you|her that|to|the|it|what|a|hello|how|where|if|yes|no|your', '0-0', '~tell', `Avec une personne juste après, on utilise ${q('tell')} : tell me.`, { cat: 'voc', rule: 'say-tell' }],
  ['=learn me|him|us|them <*>', '0-0', '~teach', `Learn = apprendre soi-même. Apprendre quelque chose à quelqu'un, c'est ${q('teach')}.`, { cat: 'voc', rule: 'learn-teach' }],
  ['remember me|us|him the|my', '0-1', 'remind $1 of', `« Rappeler quelque chose à quelqu'un » : ${q('remind')}. Remember veut dire « se souvenir ».`, { cat: 'voc', rule: 'remind' }, (T, i) => W(T, i - 1, 'you|please|can|could|to')],
  ['remember me|us|him to|that', '0-1', 'remind $1', `« Rappeler quelque chose à quelqu'un » : ${q('remind')}. Remember veut dire « se souvenir ».`, { cat: 'voc', rule: 'remind' }, (T, i) => W(T, i - 1, 'you|please|can|could|to')],
  ['according to me', '0-2', 'in my opinion', `« Selon moi » se dit ${q('in my opinion')}. According to s'utilise pour les autres.`, { cat: 'voc', rule: 'opinion' }],
  ['=assist to|at', '0-1', '~attend', `« Assister à » se dit ${q('attend')}. Assist veut dire « aider ».`, { cat: 'voc', rule: 'faux-ami' }],
  ['=discuss about|of', '0-1', '$0', 'Discuss s\'utilise sans préposition : discuss a problem.', { rule: 'prep-trop' }],
  [`=answer to ${YOU}|me|him|them`, '0-1', '$0', "Answer s'utilise sans to : answer the question.", { rule: 'prep-trop' }, (T, i) => T[i].g_ !== 'N'],
  [`=ask to my|me|him|her|them|the|your|you`, '0-1', '$0', "Ask s'utilise sans to : ask him, ask the teacher.", { rule: 'prep-trop' }],
  [`=enter in|into|to ${YOU}`, '0-1', '$0', "Enter s'utilise sans préposition : enter the room.", { rule: 'prep-trop' }],
  ['married with', '1-1', 'to', `On dit ${q('married to')}.`, { rule: 'prep' }, (T, i) => T[i - 1] && (T[i - 1].x.be || W(T, i - 1, 'get|got|getting')) && !W(T, i + 2, 'two|three|children|kids')],
  [`marry|marries with`, '0-1', '$0', "Marry s'utilise sans with : marry someone.", { rule: 'prep-trop' }],
  [`=phone to`, '0-1', '$0', "On appelle quelqu'un sans to : phone her.", { rule: 'prep-trop' }, (T, i) => T[i].g_ !== 'N'],
  [`=call to my|me|him|her|them|the`, '0-1', '$0', "On appelle quelqu'un sans to : call him.", { rule: 'prep-trop' }, (T, i) => T[i].g_ !== 'N'],
  [`=listen music|me|him|${YOU}|radio`, '0-0', '$0 to', `On dit ${q('listen to')} : listen to music.`, { rule: 'prep-manque' }],
  [`=wait the|my|me|him|her|them|you|us|your`, '0-0', '$0 for', `On attend quelqu'un ou quelque chose avec for : ${q('wait for')}.`, { rule: 'prep-manque' }, (T, i) => T[i].g_ !== 'N' && !nTIME(T, i + 2)],
  ['=look at tv|television', '0-1', '~watch', `Pour la télé, on dit ${q('watch TV')}.`, { cat: 'voc', rule: 'watch' }],
  ['=look at the tv|television', '0-2', '~watch', `Pour la télé, on dit ${q('watch TV')}.`, { cat: 'voc', rule: 'watch' }],
  ['=look television|tv', '0-0', '~watch', `Pour la télé, on dit ${q('watch TV')}.`, { cat: 'voc', rule: 'watch' }],
  ['=look the|my|a tv|television|film|movie', '0-0', '~watch', `Pour un écran, on utilise ${q('watch')}.`, { cat: 'voc', rule: 'watch' }],
  ['=look the|my|me|him|them|this', '0-0', '$0 at', `On dit ${q('look at')} pour regarder quelque chose.`, { rule: 'prep-manque' }, (T, i) => T[i].g_ !== 'N'],
  ['=search a|my|an job|work|flat|house|key|keys|phone|book|hotel|restaurant|apprenticeship|company|word|internship', '0-0', '~look for', `« Chercher quelque chose » se dit ${q('look for')}.`, { cat: 'voc', rule: 'look-for' }],
  ['=participate to|at', '1-1', 'in', `On dit ${q('participate in')}.`, { rule: 'prep' }],
  ['=depend of|from', '1-1', 'on', `On dit ${q('depend on')}.`, { rule: 'prep' }],
  ['=arrive to|at <L> $', '1-1', 'in', `Pour une ville ou un pays, on dit ${q('arrive in')}.`, { rule: 'prep' }],
  ['=arrive to', '1-1', 'at', `On dit ${q('arrive at')} (un lieu) ou ${q('arrive in')} (une ville, un pays), jamais to.`, { rule: 'prep' }],
  ['responsible of', '1-1', 'for', `On dit ${q('responsible for')}.`, { rule: 'prep' }],
  ['in charge for', '2-2', 'of', `On dit ${q('in charge of')}.`, { rule: 'prep' }],
  ['interested by|on|for|at|about|of', '1-1', 'in', `On dit ${q('interested in')}.`, { rule: 'prep' }],
  ['afraid by|from', '1-1', 'of', `On dit ${q('afraid of')}.`, { rule: 'prep' }],
  ['good|bad in', '1-1', 'at', `Pour dire « bon en », on dit ${q('good at')}.`, { rule: 'prep' }, (T, i) => !!T[i + 2] && (LANGS.has(T[i + 2].w) || SPORTS.has(T[i + 2].w) || W(T, i + 2, 'maths|science|cooking|swimming|history|sport|sports|physics|chemistry')) && end(T, i + 3)],
  ['different of', '1-1', 'from', `On dit ${q('different from')}.`, { rule: 'prep' }],
  ['capable to', '0-0', 'able', `On dit ${q('able to')} + verbe.`, { rule: 'prep' }],
  ['proud for', '1-1', 'of', `On dit ${q('proud of')}.`, { rule: 'prep' }],
  ['despite of', '0-1', '$0', "Despite s'utilise seul, sans of.", { rule: 'prep-trop' }],
  ['due of', '1-1', 'to', `On dit ${q('due to')}.`, { rule: 'prep' }],
  ['because of i|he|she|we|they', '0-1', '$0', `Devant une phrase avec un verbe, on dit ${q('because')}, sans of.`, { rule: 'because-of' }],
  [`in front ${YOU}|me`, '1-1', 'front of', `« Devant » se dit ${q('in front of')}.`, { rule: 'prep-manque' }],
  [`next ${YOU}|me`, '0-0', 'next to', `« À côté de » se dit ${q('next to')}.`, { rule: 'prep-manque' }, (T, i) => !!T[i - 1] && !!T[i - 1].x.be],
  [`behind|under|near|opposite of ${YOU}|me|it`, '0-1', '$0', "Ce mot s'utilise seul, sans of.", { rule: 'prep-trop' }, (T, i) => !W(T, i - 1, 'the|an')],
  ['=increase|=decrease|rose|fell|dropped of <Num>', '1-1', 'by', `Après ce verbe, on dit de combien avec ${q('by')}.`, { rule: 'prep' }, (T, i) => T[i].g_ !== 'N'],
  ['=prefer <*> than', '2-2', 'to', `Avec prefer, on compare avec ${q('to')} : prefer cats to dogs.`, { rule: 'prefer-to' }, T => !has(T, /^(rather|more|better)$/)],
  ['what for you|him|her|them $', '1-1', 'about', `« Et toi ? » se dit ${q('What about you?')}`, F_],
  ['during <P> <*>', '0-0', 'while', `Devant une phrase avec un verbe, « pendant que » se dit ${q('while')}.`, { rule: 'during-while' }, (T, i) => tg(T, i + 2, 'FBXHR')],
  ['during <Num> <*>', '0-0', 'for', `Pour une durée, on dit ${q('for')} : for two hours.`, { rule: 'during-for' }, (T, i) => nTIME(T, i + 2)],
  ['since a long', '0-0', 'for', `Pour une durée, on dit ${q('for')}. Since s'utilise avec une date de départ.`, { rule: 'since-for' }],
  ['since <Num>|a|many|several|few <*>', '0-0', 'for', `Pour une durée, on dit ${q('for')}. Since s'utilise avec une date de départ.`, { rule: 'since-for' }, (T, i) => nTIME(T, i + 2) && !W(T, i + 3, 'ago') && !finites(T, i + 1).length],
  ['ago <Num>|a|one <*>', '0-2', '$1 $2 $0', `Ago se place après la durée : ${q('three years ago')}.`, { rule: 'ago' }, (T, i) => nTIME(T, i + 2)],
  ['there is|are <Num>|a|one <*> $', '0-3', '$2 $3 ago', `« Il y a deux ans » se dit ${q('two years ago')}.`, { rule: 'ago' }, (T, i) => i > 2 && nTIME(T, i + 3) && finites(T, 0, i).length > 0 && T[i - 1].k === 'w' && !W(T, i - 1, 'and|but|that|because|think')],
  ['=go|=come to|at home', '1-2', '$2', `On dit ${q('go home')}, sans to.`, { rule: 'go-home' }, (T, i) => !isN(T[i + 3])],
  ['at the home $', '1-2', '$2', `On dit ${q('at home')}, sans the.`, { rule: 'at-home' }],
  ['at the night $', '1-2', '$2', `On dit ${q('at night')}, sans the.`, { rule: 'at-night' }],
  ['=go to the work', '2-3', '$3', `On dit ${q('go to work')}, sans the.`, { rule: 'go-to-work' }, (T, i) => end(T, i + 4) || W(T, i + 4, 'by|at|every|on|in|with')],
  ['the monday|tuesday|wednesday|thursday|friday|saturday|sunday $|<P>', '0-1', 'on $1', `Devant un jour, on dit ${q('on')}, sans the.`, { rule: 'on-jour' }, (T, i) => !tg(T, i - 1, 'P') && !W(T, i - 1, 'to')],
  ['yesterday night', '0-1', 'last night', `« Hier soir » se dit ${q('last night')}.`, { cat: 'voc', rule: 'last-night', sev: 'tip' }],
  ['=like very|a much|lot', '1-2', '', '', { rule: 'ordre-very-much' }],
  ['i|we|you|they|he|she very =like|=love|=want|=enjoy|=hate|=need', '1-1', 'really', `Devant un verbe, on dit ${q('really')}, pas very.`, { rule: 'very-verbe' }],
  ['i me get|wake|wash|ask|call me up', '1-3', '$2', `« Se lever » se dit ${q('get up')}, sans me.`, { rule: 'reflechi' }],
  ['i =get|=wake me|myself up', '1-2', '$1', `« Se lever » se dit ${q('get up')}, sans me.`, { rule: 'reflechi' }],
  ['i me <V>', '1-2', '$2', "En anglais, pas de me : le verbe suffit.", { rule: 'reflechi' }],
  ['so do he|she|it $', '1-1', 'does', `Avec he, she et it, do devient does : ${q('so does he')}.`, { cat: 'conj', rule: 'accord' }],
  ['=work like a|an <N>', '1-1', 'as', `Pour un métier, on dit ${q('work as')}. Like veut dire « comme si ».`, { rule: 'as-like' }, (T, i) => JOBS.has(T[i + 3].w)],
  ['=know to <V>', '0-0', '$0 how', `« Savoir faire » se dit ${q('know how to')} + verbe.`, { rule: 'know-how' }, (T, i) => !W(T, i - 1, 'let|to') && T[i].g_ !== 'N' && !T.slice(0, i).some(z => /^(only|thing|what)$/.test(z.w))],
  ['=know <V> <*>', '0-0', '$0 how to', `« Savoir faire » se dit ${q('know how to')} + verbe, ou can + verbe.`, { rule: 'know-how' }, (T, i) => pureV(T[i + 1]) && !W(T, i + 1, 'like|please|love|have|be|do|let') || W(T, i + 1, 'play|cook|swim|drive') && (tg(T, i + 2, 'DNE'))],
  ['my|this|the|your formation', '1-1', 'training', `« Une formation » se dit ${q('training')}.`, { cat: 'voc', rule: 'faux-ami' }, T => !has(T, /^(rock|star|cloud|ice|salt|foam|crystals?|steam|vapour|of)$/)],
  ['=live|=work|am|is actually $', '1-1', 'currently', `Actually veut dire « en fait ». Pour « actuellement », dis ${q('currently')} ou ${q('now')}.`, { cat: 'voc', rule: 'faux-ami', sev: 'tip' }],
  ['<Num> hundreds|thousands|millions <N>', '1-1', '', '', { rule: 'nombre' }],
  ['enough <J> $|to|for', '0-1', '$1 $0', `Enough se place après l'adjectif : ${q('cold enough')}.`, { rule: 'enough' }, (T, i) => !T[i + 1].x.cmp && !(T[i + 1].x.nu > .3)],
  ['as <J> than', '2-2', 'as', `Pour dire « aussi... que », on utilise ${q('as... as')}.`, { rule: 'as-as' }],
  ['=want i|he|she|we|they =*', '1-2', '', '', { rule: 'want-to' }],
  ['=want that <P> <*>', '1-3', '', '', { rule: 'want-to' }],
  ['=want me|you|him|us|them <V>', '2-2', 'to $2', `On dit want + personne + to + verbe : ${q('I want you to come')}.`, { rule: 'want-to' }, (T, i) => pureV(T[i + 2])],
  [`let|make|makes|made|lets ${PO} to <V>`, '2-3', '$3', 'Après let et make + personne, le verbe reste seul, sans to.', { rule: 'let-make' }],
  ['this moment', '0-0', 'the', `On dit ${q('at the moment')}.`, { rule: 'moment', sev: 'tip' }, (T, i) => W(T, i - 1, 'in|at')],
  [`=make cold|hot|sunny|warm $|today|in|here|now|outside`, '0-0', 'is', `Pour le temps qu'il fait, on utilise be : ${q('it is cold')}.`, { cat: 'voc', rule: 'meteo' }, (T, i) => W(T, i - 1, 'it')],
  ['tend|tends|tended <V>', '0-0', '$0 to', `On dit ${q('tend to')} + verbe.`, { rule: 'verbe-to' }, (T, i) => T[i].g_ !== 'N'],
  ['it is probably that', '2-2', 'likely', `On dit ${q('it is likely that')}.`, V_],
  ['to be agree', '1-2', '$2', "Agree est déjà un verbe : pas besoin de be.", { rule: 'be-agree' }],
  ['^ never|rarely|seldom <P> have|has <*>', '1-2', '$2 $1', "Après never ou rarely en début de phrase, l'auxiliaire passe devant la personne.", { rule: 'inversion' }, (T, i) => !!T[i + 3].x.p],
  ['i wish i|he|she|we|they|you have|has <*>', '3-3', 'had', "Après I wish, un regret sur le passé se dit avec had + participe passé.", { cat: 'conj', rule: 'wish' }, (T, i) => !!T[i + 4].x.p],
  ['=turn|=pick|=bring|=call|=give|=throw|=switch|=put up|down|off|away|back|on it|them|him|me|her|us|you $|at|in|at|later|tomorrow|today|when|please', '1-2', '$2 $1', "Avec un pronom, l'ordre est verbe + pronom + petit mot : turn it off.", { rule: 'phrasal' }, (T, i) => !(W(T, i + 1, 'on') && !W(T, i, 'turn|turned|switch|switched|put')) && T[i].g_ !== 'N'],
  ['given of the|his|her|this', '0-1', '$0', `On dit ${q('given')} sans of.`, { rule: 'prep-trop' }, (T, i) => i === 0],
  ['provided|unless|until|once|when|if|as that|soon|as <P> will <V>', '0-0', '$0', '', { rule: 'zz' }, () => false],
  ['appreciate if', '0-0', '$0 it', `On dit ${q('I would appreciate it if...')}.`, { rule: 'formule' }],
  ['thank you|for to <V>', '2-3', '', '', { rule: 'thank-ing' }],
  ['a bit <N>', '1-1', '$1 of', `Devant un nom, on dit ${q('a bit of')}.`, { rule: 'prep-manque' }, (T, i) => MASS.has(T[i + 2].w) && !isJ(T[i + 2]) && end(T, i + 3)],
  ['by foot', '0-0', 'on', `On dit plus souvent ${q('on foot')}.`, { rule: 'prep', sev: 'tip' }],
  ['allergic at|of|by|with', '1-1', 'to', `On dit ${q('allergic to')}.`, { rule: 'prep' }],
  ['i|we|they|you use to be|have|live|work|play|go|do', '1-1', 'used', `Une ancienne habitude se dit ${q('used to')}, avec un d.`, { cat: 'conj', rule: 'used-to' }, (T, i) => i === 0],
  ['am|is|are|was use to', '1-1', 'used', `On dit ${q('be used to')}, avec un d.`, { cat: 'conj', rule: 'used-to' }],
  ['=search a|my|an|some|the <*> job|work|flat|house|key|keys|phone|hotel|restaurant|partner|solution', '0-0', '~look for', `« Chercher quelque chose » se dit ${q('look for')}.`, { cat: 'voc', rule: 'look-for' }],
  ['=suggest to <V>', '1-2', '', '', { rule: 'thank-ing' }, (T, i) => !has(T, /^(what|which|who|how)$/)],
  ['=fancy to <V>', '1-2', '', '', { rule: 'thank-ing' }],
  ['how about to <V>', '2-3', '', '', { rule: 'thank-ing' }],
  ['worth to <V>', '1-2', '', '', { rule: 'thank-ing' }],
  ['by to <V>', '1-2', '', '', { rule: 'thank-ing' }],
  ['gonna|wanna to <V>', '1-2', '$2', 'Gonna et wanna contiennent déjà to.', { rule: 'gonna' }],
  ['he|she|it wanna', '1-1', 'wants to', "Avec he, she et it, wanna ne s'emploie pas : on dit wants to.", { cat: 'conj', rule: 'gonna' }],
  ['i|he|she|we|they|you gonna', '0-0', '', '', { rule: 'gonna-be' }, (T, i) => !(T[i - 1] && T[i - 1].x.be)],
  ['^ are you wanna', '0-0', 'do', 'Wanna = want to : la question commence par do.', { rule: 'gonna' }],
  ['=miss to my|the|him|her|you|them', '1-1', '', '', { rule: 'del' }],
  ['on the|this photo|picture', '0-0', 'in', `On dit ${q('in the photo')}.`, { rule: 'prep' }, (T, i) => i === 0 && end(T, i + 3)],
  ['think|thinks|believe|guess|hope is|was', '1-1', 'it $1', `Il manque le sujet : en français on dit « je pense que c'est », en anglais ${q('I think it is')}.`, { rule: 'sujet-manque' }, (T, i) => W(T, i - 1, 'i|we|you|they|he|she') && !(W(T, i - 2, 'what|which|who|that|do|does')) && !T.slice(0, i).some(z => /^(what|who|which)$/.test(z.w))],
  ['^ the life is|was', '0-1', '$1', "Pour parler de la vie en général, pas de the.", { rule: 'article-trop' }, (T, i) => T.length < 7],
  ['=deal about|of', '1-1', 'with', `On dit ${q('deal with')}.`, { rule: 'prep' }, (T, i) => T[i].g_ !== 'N'],
  ['=treat of', '0-1', '~deal with', `Un texte qui « traite de » : ${q('deals with')}.`, { cat: 'voc', rule: 'faux-ami' }, (T, i) => T[i].g_ !== 'N'],
  ['the both <N>', '0-1', '$1', "Both s'emploie sans the devant.", { rule: 'article-trop' }],
  ['^ you welcome', '0-0', "you're", `La formule est ${q("you're welcome")}.`, F_],
  ['^ sorry me', '0-1', 'excuse me', `On dit ${q('excuse me')}, ou sorry tout seul.`, F_],
  ['i am <L> $', '1-1', '$1 from', `Pour dire d'où tu viens : ${q('I am from...')}.`, { rule: 'prep-manque' }],
  ['one little english|french|spanish|german', '0-0', 'a', `« Un peu » se dit ${q('a little')}.`, { cat: 'voc', rule: 'a-little' }],
  ['past|to of <Num>', '0-1', '$0', "Pour l'heure : ten past five, sans of.", { rule: 'prep-trop' }],
  ['in|at the|my home $', '0-0', '$0', '', { rule: 'zz' }, () => false],
  ['in home $', '0-0', 'at', `On dit ${q('at home')}.`, { rule: 'at-home' }],
  ['in night $', '0-0', 'at', `On dit ${q('at night')}.`, { rule: 'at-night' }],
  ['how old|tall have|has|do|does you|he|she|they|i $', '2-2', '', '', { rule: 'how-be' }],
  ['often|always|usually|never is|are|am', '0-1', '$1 $0', 'Avec be, les adverbes de fréquence se placent après.', { rule: 'ordre-adverbe' }, (T, i) => i === 1 && PRON[T[0].w] && !end(T, i + 2)],
  ['=do a shower|bath|nap', '0-0', '~have', `On dit ${q('have a shower')}.`, { cat: 'voc', rule: 'make-do' }],
  ['=go in|at bed', '1-1', 'to', `On dit ${q('go to bed')}.`, { rule: 'prep' }],
  ['=leave at home', '1-2', '$2', `« Quitter la maison » : ${q('leave home')}.`, { rule: 'prep-trop' }],
  ['^ i seen|done|gone|written|eaten|taken|drunk|spoken', '1-1', '', '', { rule: 'pp-seul' }],
  ['^ me also', '0-1', 'me too', `« Moi aussi » se dit ${q('me too')}.`, F_],
  ['nice to meeting', '2-2', 'meet', `La formule est ${q('nice to meet you')}.`, F_],
  ['at|to left|right $', '0-0', 'on the', `On dit ${q('on the left')} et ${q('on the right')}.`, { rule: 'prep' }, (T, i) => W(T, i, 'at')],
  ['at the left|right $', '0-0', 'on', `On dit ${q('on the left')} et ${q('on the right')}.`, { rule: 'prep' }],
  ['far of', '1-1', 'from', `On dit ${q('far from')}.`, { rule: 'prep' }],
  ['did you|he|she|they|we ever been', '0-0', '', '', { rule: 'did-been' }],
  ['=repeat me', '1-1', 'that', `On dit ${q('Can you repeat that?')}`, F_],
  ['my|his|her|your|the actual job|address|boss|work|situation|company|position', '1-1', 'current', `Actual veut dire « réel ». Pour « actuel », on dit ${q('current')}.`, { cat: 'voc', rule: 'faux-ami' }],
  ['the better <N> of|in', '1-1', 'best', `« Le meilleur » se dit ${q('the best')}.`, { rule: 'comparatif' }],
  ['it|he|she weights', '1-1', 'weighs', `Le verbe « peser » s'écrit ${q('weigh')}. Weight est le nom (le poids).`, { cat: 'voc', rule: 'confusion' }],
  ['due to it|he|she|we|they <*>', '0-1', 'because', `Devant une phrase avec un verbe, on dit ${q('because')}.`, { rule: 'because-of' }, (T, i) => 'FBXHK'.includes(T[i + 3].g_)],
  ['despite it|he|she|we|they|i <*>', '0-0', 'although', `Devant une phrase avec un verbe, on dit ${q('although')}.`, { rule: 'despite' }, (T, i) => 'FBXHK'.includes(T[i + 2].g_)],
  ['<Num> percents', '1-1', 'percent', "Percent ne prend jamais de -s.", { rule: 'nombre' }],
  ['=tell that', '0-0', '~say', `Sans personne après, on utilise ${q('say')} : she said that...`, { cat: 'voc', rule: 'say-tell' }, (T, i) => i > 0 && !!PRON[T[i - 1].w] && !!PRON[(T[i + 2] || {}).w]],
  ['=speak you|me|him|her|them|us', '0-0', '$0 to', `On dit ${q('speak to')} quelqu'un.`, { rule: 'prep-manque' }],
  ['in the other hand', '0-0', 'on', `On dit ${q('on the other hand')}.`, { rule: 'prep' }],
  ['in some extent', '0-0', 'to', `On dit ${q('to some extent')}.`, { rule: 'prep' }],
  ['<*> as a|the|me|you|water|him|her|yours|mine', '1-1', 'than', `Pour comparer, on utilise ${q('than')}.`, { rule: 'than' }, (T, i) => !!T[i].x.cmp && T[i].w !== 'better' && T[i].w !== 'later' && W(T, i - 1, 'is|are|was|much')],
  ['^ not touch|stop|open|close|go|move|smoke|use|run|forget|eat|drink', '0-0', "don't", `Pour interdire quelque chose, on commence par ${q("don't")} + verbe.`, { rule: 'imperatif-neg' }, (T, i) => !W(T, i + 1, 'only') && !end(T, i + 2)],
  ['too much <J> $|for|to', '0-1', '$0', "Devant un adjectif, on dit too tout seul : too low.", { rule: 'too-much' }, (T, i) => !(T[i + 2].x.nu > .3) && T[i + 2].w !== 'more'],
  ['is|are|am enough <J>', '1-2', '$2 $1', `Enough se place après l'adjectif : ${q('warm enough')}.`, { rule: 'enough' }, (T, i) => !(T[i + 2].x.nu > .3)],
  ['=work|open of <Num> to', '1-1', 'from', `On dit ${q('from... to...')}.`, { rule: 'prep' }],
  ['<N> which', '1-1', '', '', { rule: 'which-who' }],
  ['a|the <N> who', '2-2', '', '', { rule: 'who-which' }],
  ['is|are|am|was tend to', '0-1', '', '', { rule: 'be-tend' }],
  ['all what', '0-1', '$0', `« Tout ce que » se dit ${q('all')}, sans what.`, { rule: 'all-what' }, (T, i) => i === 0],
  ['less|rather that', '1-1', 'than', `Pour comparer, on utilise ${q('than')}.`, { rule: 'than' }, (T, i) => T[i + 2] && (T[i + 2].x.g || isJ(T[i + 2]))],
  ['increase|decrease of the number', '1-1', 'in', `On dit ${q('an increase in')}.`, { rule: 'prep' }],
  ['^ i like a|an|some <*> please', '1-1', '', '', { rule: 'like-please' }],
  ['without no', '1-1', '', '', { rule: 'del' }],
  ['i|he|she|we|they|you used to <*>', '3-3', '', '', { rule: 'used-base' }],
  ['=know if is|are there', '2-3', '$3 $2', "À l'intérieur d'une phrase, on garde l'ordre normal : there is.", { rule: 'question-indirecte' }],
  ['find attach', '1-1', 'attached', `La formule est ${q('please find attached')}.`, F_],
  ['=let a message', '0-0', '~leave', `On dit ${q('leave a message')}.`, { cat: 'voc', rule: 'leave' }],
  ['am|is|are in late', '1-2', '$2', `« En retard » se dit ${q('late')}, sans in.`, { rule: 'prep-trop' }],
  ['^ never minds', '1-1', 'mind', `La formule est ${q('never mind')}.`, F_],
  ['dear my <N>', '0-1', 'my dear', `On dit ${q('my dear friend')} ou ${q('dear friend')}.`, F_],
  ['=look like <J> $', '1-2', '$2', "Devant un adjectif, on dit look tout seul : she looks happy.", { rule: 'look-like' }, (T, i) => !(T[i + 2].x.nu > .3)],
  ['for|to my opinion', '0-0', 'in', `On dit ${q('in my opinion')}.`, { rule: 'opinion' }],
  ['is|am|are about of', '1-2', '$1', `On dit ${q('about')} sans of.`, { rule: 'prep-trop' }],
  ['if could|can|will', '0-0', '$0', '', { rule: 'zz' }, () => false],
  ["<N> very|really|so interested|bored|excited $", '2-2', '', '', { rule: 'zz' }, () => false],
  ['is|was|are very|really|so interested|bored|excited|surprised|tired $', '2-2', '', '', { rule: 'ed-ing' }],
  ['is|was|are interested|bored|excited $', '1-1', '', '', { rule: 'ed-ing' }],
  ['neither <*> <*> or', '3-3', 'nor', `Avec neither, on utilise ${q('nor')}.`, { rule: 'neither-nor' }],
  ['am|is|are used to <V>', '2-3', '', '', { rule: 'used-ing' }, (T, i) => W(T, i - 1, 'i|he|she|we|they|you') && (pureV(T[i + 3]) || end(T, i + 4) || W(T, i + 4, 'alone|with|in|late|hard|at|here|the|a|my'))],
  ['instead to <V>', '1-2', '', '', { rule: 'instead' }],
  ['=go to swimming|shopping|running|fishing|skiing|dancing|camping|hiking|cycling', '1-2', '$2', 'Pour une activité, on dit go + -ing, sans to : go swimming.', { rule: 'go-ing' }],
  ['he|she|it is got', '1-1', 'has', `« Avoir » se dit ${q('has got')}.`, { cat: 'conj', rule: 'has-got' }],
  ['^ when|if is <J>', '1-1', 'it is', `Il manque le sujet : ${q('it is')}.`, { rule: 'sujet-manque' }, T => T.some(z => z.w === ',')],
  ['years|year of experiences', '2-2', 'experience', "L'expérience professionnelle ne se compte pas : pas de -s.", { rule: 'indenombrable' }],
  ['do|does|did you|he|she|we|they|i have wear|go|pay|wait|buy|take|bring|do|come|leave', '2-2', '$2 to', `L'obligation se dit ${q('have to')} + verbe.`, { cat: 'conj', rule: 'have-to' }],
  ['^ not only <P> <*>', '2-3', '', '', { rule: 'not-only' }],
  ['not entire|complete|total|real sure', '1-1', '', '', { rule: 'adv-ly' }],
];
const PHC = PH.map(r => ({ r, el: r[0].split(' ') }));
const elOK = (el, T, j, S) => {
  const t = T[j]; if (el === '$') return end(T, j); if (el === '=*') return !!t && t.k === 'w' && !!(t.x.vb || t.x.z);
  return el.split('|').some(e => e === '$' ? end(T, j) : !!t && t.k !== 'p' && (e[0] === '=' && e.length > 1 ? vlem(t) === e.slice(1) && (t.x.vu > .3 || t.x.be || t.x.hv || t.x.dv) : e === '<V>' ? isV(t) : e === '<N>' ? isN(t) : e === '<J>' ? isJ(t) : e === '<Num>' ? isNum(t) && !(t.k === 'n' && +t.w > 999) : e === '<P>' ? !!PRON[t.w] : e === '<L>' ? PLACEN(t) : e === '<*>' ? true : t.w === e));
};
const same = (t, lem) => { const x = t.x; return x.z && !x.vb ? p3(lem) : x.vb ? lem : x.d ? past(lem) : x.p ? pp(lem) : x.g ? ing(lem) : lem; };
function phrases(S) {
  for (const { r, el } of PHC) {
    const st = el[0] === '^', E = st ? el.slice(1) : el; const T = S.t;
    for (let i = st ? S.start : 0; i < T.length; i++) {
      if (E.every((e, k) => elOK(e, T, i + k, S)) && (!r[5] || r[5](T, i, S)) && !(T[i].gr && T[i].gr.ms.some(m => m.rule === r[4].rule))) {
        const [a, b] = r[1].split('-').map(Number); let rep = r[2], why = r[3], x = i + a, y = i + b;
        if (!rep) { const c = SPECIAL[r[4].rule](S, T, i); if (!c) { if (st) break; continue; } [x, y, rep, why] = c; }
        else rep = rep.split(' ').map(z => z[0] === '$' ? T[i + +z.slice(1)] : z[0] === '~' ? same(T[i], z.slice(1)) : z);
        fix(S, x, y, rep, Object.assign({ cat: 'gram', why }, r[4]));
      }
      if (st) break;
    }
  }
  special(S);
}
const THINGN = /^(lesson|film|movie|book|match|game|story|job|party|trip|course|show|video|play|class|exam|concert|programme)$/;
const SPECIAL = {
  'thank-ing': (S, T, i) => { const j = T.findIndex((z, a) => a >= i && z.w === 'to'), v = T[j + 1]; if (T[i].w === 'suggest' && 0) return null; const f = ing(v.x.vb || v.w), th = W(T, i, 'thank'); return [j, j + 1, th ? ['for', f] : [f], th ? `On remercie avec ${q('for')} + verbe en -ing.` : `Ici, le verbe prend -ing : ${q(f)}.`]; },
  'gonna-be': (S, T, i) => [i, i, [T[i], beF(PRON[T[i].w])], `Gonna = going to : il faut be devant, ${q(beF(PRON[T[i].w]) + ' gonna')}.`],
  'used-ing': (S, T, i) => { const f = ing(T[i + 3].x.vb || T[i + 3].w); return [i + 3, i + 3, [f], `Être habitué à : be used to + verbe en -ing, ${q('used to ' + f)}.`]; },
  instead: (S, T, i) => { const f = ing(T[i + 2].x.vb || T[i + 2].w); return [i + 1, i + 2, ['of', f], `On dit instead of + verbe en -ing : ${q('instead of ' + f)}.`]; },
  'not-only': (S, T, i) => { const v = T[i + 3], P_ = T[i + 2]; if (!(v.x.z || v.x.vb) || v.x.cl) return null; return [i + 2, i + 3, [doF(PRON[P_.w]), P_, v.x.vb || v.x.z], "Après not only en début de phrase, on met l'ordre d'une question."]; },
  del: (S, T, i) => [i, i + 1, [T[i]], `Le mot ${q(T[i + 1].w)} est en trop ici.`],
  'how-be': (S, T, i) => { const f = beF(PRON[T[i + 3].w]); return [i + 2, i + 2, [f], `L'âge et la taille se disent avec be : ${q(f)}.`]; },
  'pp-seul': (S, T, i) => [i + 1, i + 1, [past(T[i + 1].w === 'done' ? 'do' : T[i + 1].x.p)], `Tout seul, le passé simple de ${T[i + 1].w === 'done' ? 'do' : T[i + 1].x.p} est ${q(past(T[i + 1].w === 'done' ? 'do' : T[i + 1].x.p))}.`],
  'did-been': (S, T, i) => { const f = PRON[T[i + 1].w] === 's' ? 'has' : 'have'; return [i, i, [f], `Avec been, la question commence par ${q(f)}.`]; },
  'which-who': (S, T, i) => { const v = T[i + 2]; return PERS.has(T[i].x.s || T[i].w) && v && v.k === 'w' && 'FBHKX'.includes(v.g_) ? [i + 1, i + 1, ['who'], `Pour une personne, on dit ${q('who')}, pas which.`] : null; },
  'who-which': (S, T, i) => { const h = T[i + 1], v = T[i + 3]; return COUNT.has(h.w) && !PERS.has(h.w) && !JOBS.has(h.w) && !COLLECT.has(h.w) && !/^(cat|dog|pet|friend|neighbour|boss|guest|customer|company|team|family)$/.test(h.w) && v && 'FBHK'.includes(v.g_) || /^(machine|plant|pump|film|book|house|car)$/.test(h.w) ? [i + 2, i + 2, ['which'], `Who est pour les personnes. Pour une chose, on dit ${q('which')} ou that.`] : null; },
  'be-tend': (S, T, i) => [i, i + 1, [T[i].w === 'is' ? 'tends' : 'tend'], 'Tend est déjà un verbe : pas de be devant.'],
  'like-please': (S, T, i) => [i, i, ["I'd"], `Pour commander, on dit ${q("I'd like")} (je voudrais). I like veut dire « j'aime ».`],
  'used-base': (S, T, i) => T[i + 3].x.g ? [i + 3, i + 3, [T[i + 3].x.g], `Une ancienne habitude : used to + verbe à la base, ${q('used to ' + T[i + 3].x.g)}.`] : null,
  'ed-ing': (S, T, i) => { const j = isAdv(T[i + 1]) ? i + 2 : i + 1, sb = subj(S, i), h = sb && sb.r.head; const f = { interested: 'interesting', bored: 'boring', excited: 'exciting', surprised: 'surprising', tired: 'tiring' }[T[j].w]; return h && THINGN.test(h.x.s || h.w) ? [j, j, [f], `La chose est ${q(f)}. La personne est ${q(T[j].w)}.`] : null; },
  'adv-ly': (S, T, i) => { const f = { entire: 'entirely', complete: 'completely', total: 'totally', real: 'really' }[T[i + 1].w]; return [i + 1, i + 1, [f], `Devant un adjectif, il faut l'adverbe : ${q(f)}.`]; },
  'ordre-very-much': (S, T, i) => { const n = T[i + 1], n2 = T[i + 2], n3 = T[i + 3]; if (!(n.w === 'very' && n2.w === 'much' || n.w === 'a' && n2.w === 'lot') || end(T, i + 3) || !tg(T, i + 3, 'NDEJGMT')) return null; let e; const g = np(T, i + 3); if (g) e = g.b; else if (n3.x.g) { const h = np(T, i + 4); e = h ? h.b : i + 3; } else return null; return [i + 1, e, [...T.slice(i + 3, e + 1), n, n2], `${q(n.w + ' ' + n2.w)} se met après la chose que tu aimes : I like tea very much.`]; },
  nombre: (S, T, i) => T[i].k === 'n' && +T[i].w > 999 ? null : [i + 1, i + 1, [T[i + 1].w.slice(0, -1)], 'Après un nombre, hundred et thousand ne prennent pas de -s.'],
  'want-to': (S, T, i) => { const that = W(T, i + 1, 'that'), a = i + (that ? 2 : 1), v = T[a + 1]; const l = v && (v.x.be ? 'be' : v.x.vb || v.x.z || (v.x.hv ? 'have' : null)); return l ? [i + 1, a + 1, [OBJ[T[a].w] || T[a].w, 'to', l], `On dit want + personne + to + verbe : ${q('I want you to come')}.`] : null; },
};
function special(S) {
  const A = mkA(S, { cat: 'gram', rule: 'calque' }); let T = S.t;
  for (let i = 0; i < T.length; i++) {
    const t = T[i], w = t.w, n = T[i + 1], p = T[i - 1]; if (t.k === 'p') continue; const vl = vlem(t);
    /* avoir faim, avoir 20 ans, avoir 4 mètres de long */
    if (t.x.hv && w !== 'having' && !(p && 'KL'.includes(p.g_))) {
      const sb = subj(S, i), j = skipR(T, i + 1), g = j + (W(T, j, 'got') ? 1 : 0), a = T[g], c = T[g + 1], d = w === 'had';
      if (sb && a && a.k !== 'p') {
        const mid = T.slice(i + 1, j), yr = W(T, g + 1, 'years|year'), old = W(T, g + 2, 'old'), be = beF(sb.k, d);
        if (isNum(a) && isPerson(sb) && (yr && (old || end(T, g + 2) || /^(and|today|now|but|so)$/.test(T[g + 2].w)) || ctxQ(/how old|your age/) && end(T, g + 1))) { A(i, yr ? old ? g + 2 : g + 1 : g, [be, ...mid, a, ...(yr ? ['years', 'old'] : [])], `En anglais, l'âge se dit avec le verbe être : ${q(be)}, pas have.`, { rule: 'age' }); continue; }
        if (isNum(a) && W(T, g + 1, 'metres|meters|metre|kilometres|centimetres|km|cm|m') && W(T, g + 2, 'long|high|wide|deep|tall')) { A(i, i, [be], 'Une dimension se dit avec be : it is four metres long.', { rule: 'dimension' }); continue; }
        if (/^(hungry|cold|hot|thirsty|afraid|sleepy|tired|sick|scared|right|wrong|lucky|ashamed|fear)$/.test(a.w) && (!c || end(T, g + 1) || /^(and|because|now|in|today|at|of|when|but|on|so|after|yesterday|last)$/.test(c.w))) { const f = a.w === 'fear' ? 'afraid' : a; A(i, g, [be, ...mid, f], `En français on « a » faim, froid ou peur. En anglais, on utilise be : ${q(be + ' ' + (f.w || f))}.`, { rule: 'have-be' }); continue; }
      }
    }
    if (/^(am|is|are)$/.test(w)) {
      const sb = subj(S, i);
      if (sb && isNum(n) && W(T, i + 2, 'years') && end(T, i + 3) && isPerson(sb)) { A(i + 2, i + 2, ['years old'], `Pour l'âge, on dit ${q('years old')}, ou seulement le nombre.`, { rule: 'age' }); continue; }
      if (sb && W(T, i + 1, 'born')) { A(i, i, [sb.k === 'p' ? 'were' : 'was'], `La naissance est passée : ${q('was born')}.`, { cat: 'conj', rule: 'born' }); continue; }
      const j = skipR(T, i + 1);
      if (W(T, j, 'agree|disagree')) { if (sb) { const v = T[j].w, neg = T.slice(i + 1, j).some(z => z.w === 'not'), rest = T.slice(i + 1, j).filter(z => z.w !== 'not'); A(i, j, neg ? [doF(sb.k) + "n't", ...rest, v] : [...rest, sb.k === 's' ? p3(v) : v], neg ? `Agree est déjà un verbe : pas de be. Pour dire non : ${q("don't agree")}.` : "Agree est déjà un verbe (être d'accord) : pas besoin de be.", { rule: 'be-agree' }); continue; } }
      else if (i === S.start && W(T, i + 1, 'you|they|we') && W(T, i + 2, 'agree')) { A(i, i, ['do'], 'Agree est un verbe : la question commence par do.', { rule: 'be-agree' }); continue; }
    }
    /* make / do / have / take */
    if ((vl === 'make' || vl === 'do') && t.g_ !== 'N') { const g = np(T, i + 1), h = g && !g.pr && g.head && g.head.w; if (h) {
      if (vl === 'make' && /^(sport|sports|homework|exercise|exercises|cooking|shopping|dishes|housework|gym|yoga|laundry)$/.test(h) && !(h === 'sport' && isJ(T[g.b + 1]))) { A(i, i, [same(t, 'do')], `Pour une activité (sport, devoirs, ménage), on utilise ${q('do')}. Make sert à fabriquer quelque chose.`, { cat: 'voc', rule: 'make-do' }); continue; }
      if (vl === 'make' && h === 'party') { A(i, i, [same(t, 'have')], `On dit ${q('have a party')}.`, { cat: 'voc', rule: 'make-do' }); continue; }
      if (/^(photo|photos|picture|pictures)$/.test(h) && !(vl === 'do' && i === S.start)) { A(i, i, [same(t, 'take')], `On dit ${q('take a photo')}.`, { cat: 'voc', rule: 'make-do' }); continue; }
      if (vl === 'do' && /^(mistake|mistakes|cake|cakes|noise|decision|decisions)$/.test(h) && !(i === S.start || tg(T, i - 1, 'W'))) { A(i, i, [same(t, 'make')], `On dit ${q('make a mistake')}, ${q('make a cake')}, pas do.`, { cat: 'voc', rule: 'make-do' }); continue; } } }
    if (w === 'because' && i > 1 && T.length > 4 && !W(T, i + 1, 'of')) { const g = np(T, i + 1); if (g && g.det && (!T[g.b + 1] || /^[.!?]$/.test(T[g.b + 1].w)) && !finites(T, g.a, g.b + 1).length && !T.slice(g.a, g.b + 1).some(z => z.x.z)) { A(i, i, ['because of'], `Devant un nom seul, on dit ${q('because of')}. Because s'utilise devant une phrase avec un verbe.`, { rule: 'because-of' }); continue; } }
    if (w === 'between') { const j = T.findIndex((z, a) => a > i && a < i + 5 && z.w === 'or'); if (j > 0) { A(j, j, ['and'], `On dit ${q('between... and...')}.`, { rule: 'between' }); continue; } }
    if (w === 'although') { const j = T.findIndex((z, a) => a > i + 2 && z.w === ',' && W(T, a + 1, 'but')); if (j > 0 && T[j + 2]) { A(j + 1, j + 2, [T[j + 2]], "Although suffit : on n'ajoute pas but.", { rule: 'although-but' }); continue; } }
    if (w === 'like' && i === S.start + 1 && T[S.start].w === 'i' && W(T, i + 1, 'a|an|some') && T.length < 9 && W(T, T.length - (T[T.length - 1].k === 'p' ? 2 : 1), 'please')) { A(S.start, S.start, ["I'd"], `Pour commander, on dit ${q("I'd like")} (je voudrais). I like veut dire « j'aime ».`, { cat: 'voc', rule: 'like-please' }); continue; }
    if (/^(until|unless|once|provided)$/.test(w)) { const o = W(T, i + 1, 'that') ? i + 2 : i + 1, g = np(T, o), v = g && T[g.b + 2]; if (g && W(T, g.b + 1, 'will') && isV(v) && T[g.b + 2].w !== 'not') { const l = v.x.vb || v.w; A(g.b + 1, g.b + 2, [l === 'be' ? beF(g.k) : g.k === 's' ? p3(l) : l], `Après ${w}, on parle du futur avec le présent : pas de will.`, { cat: 'conj', rule: 'if-will' }); continue; } }
    if (w === 'if' && i === S.start) { const f = finites(T), a = f[0], z = T.findIndex(y => y.w === ','); if (z > 0 && a < z && (T[a].w === 'could' || T[a].w === 'had' || T[a].w === 'were') && !has(T, /^(already|yesterday|now|last)$/)) { const y = f.find(k => k > z); if (y && T[y].w === 'will') { A(y, y, 'would', 'Après if + passé, la suite se dit avec would.', { cat: 'conj', rule: 'if-would' }); continue; } } }
    if (vl === 'raise' && 'FV'.includes(t.g_) && !(T[i + 1] && 'DN'.includes(T[i + 1].g_)) && isN(p) && (end(T, i + 1) || W(T, i + 1, 'in|by|to|last|yesterday'))) { A(i, i, [same(t, 'rise')], `Une chose qui monte toute seule : ${q('rise')} (rose au passé). Raise veut dire « lever quelque chose ».`, { cat: 'voc', rule: 'rise-raise' }); continue; }
    if (p && p.w === 'there' && t.x.hv && !W(T, i + 1, 'been|to|got|not|never|always')) { const g = np(T, i + 1); if (g) { A(i, i, [beF(g.k === 'p' ? 'p' : 's', w === 'had')], `« Il y a » se dit ${q('there is')} ou ${q('there are')}, avec be.`, { rule: 'there-be' }); continue; } }
    if (w === 'morning' && p && p.w === 'the' && W(T, i - 2, 'in') && W(T, i + 1, 'at') && isNum(T[i + 2])) { const e = W(T, i + 3, "o'clock") ? i + 3 : i + 2; A(i - 2, e, [...T.slice(i + 1, e + 1), T[i - 2], T[i - 1], t], "On donne d'abord l'heure, puis le moment : at eight in the morning.", { rule: 'heure-moment', sev: 'tip' }); continue; }
    if (w === 'it' && W(T, i + 1, 'is') && isNum(T[i + 2]) && W(T, i + 3, 'hours') && end(T, i + 4) && (!CTX.question || ctxQ(/time/)) && !ctxQ(/how long/)) { A(i + 3, i + 3, ["o'clock"], `Pour dire l'heure, on utilise ${q("o'clock")}. Hours sert pour une durée.`, { rule: 'heure' }); continue; }
  }
}
/* ---------- Verbes et auxiliaires ---------- */
const TOV = set('want wants wanted need needs needed hope hopes hoped decide decides decided plan plans planned learn try learning trying');
const INGV = set('enjoy enjoys enjoyed finish finishes finished avoid avoids avoided dislike dislikes');
const LIKEV = set('like likes love loves hate hates');
const ACT = set('play cook travel swim run read drive drink eat visit watch dance sing ride listen write go learn speak ski draw paint take make do see meet');
const HABIT = /^(always|never|usually|often|sometimes|rarely|every|normally|generally)$/;
/* début d'une question ou d'une proposition */
const AMBP = { found: 'find', fell: 'fall', felt: 'feel', saw: 'see', left: 'leave', thought: 'think', lost: 'lose', met: 'meet', knew: 'know', gave: 'give' }, g0 = v => !!v && !!v.g.pr;
const qStart = (S, i) => { if (S.t[i].x.dv && PRON[(S.t[i + 1] || {}).w] && !subj(S, i)) return true; const p = S.t[i - 1]; return i <= S.start || !!p && (p.k === 'p' || 'WC'.includes(p.g_) || !!p.x.uh); };
const isBeW = t => /^(am|is|are|was|were)$/.test(t.w);
/* sujet placé APRÈS l'auxiliaire i (question) : {g, j} avec j = mot suivant */
function invSubj(S, i, j) {
  const T = S.t, g = np(T, j); if (!g || g.ob || !(g.pr || g.det || g.nm || g.u || g.num)) return null; let b = g.b;
  // "your brother works" lu comme un seul nom : le dernier mot est le verbe
  if (!isBeW(T[i]) && !g.pr && b > g.a && g.head && (g.head.x.z || g.head.x.vb && (plOnly(T[b - 1]) || T[b - 1].w === 'people' || g.head.x.vu > .3 && !COUNT.has(g.head.w))) && (isN(T[b - 1]) || T[b - 1].g_ === 'E') && !(T[b + 1] && T[b + 1].k === 'w' && (isV(T[b + 1]) || T[b + 1].x.z || T[b + 1].x.g || T[b + 1].x.p))) { b--; return { g: Object.assign({}, g, { b, k: plOnly(T[b]) || T[b].w === 'people' ? 'p' : 's', cut: true }), j: b + 1 }; }
  return { g, j: b + 1 };
}
function verbs(S) {
  const T = S.t, A = mkA(S, { cat: 'conj', rule: 'verbe' });
  for (let i = 0; i < T.length; i++) {
    const t = T[i], w = t.w, n = T[i + 1], p = T[i - 1]; if (t.k !== 'w') continue; const pw = p ? p.w : '';
    if (/^(cans|musts|shoulds|coulds|wills|mays)$/.test(w) && p && p.k === 'w' && (PRON[pw] || 'NE'.includes(p.g_)) && n && (isV(n) || n.x.z)) { A(i, i, w.slice(0, -1), "Can, must, will... ne prennent jamais de -s, même avec he ou she.", { rule: 'modal-s' }); i--; continue; }
    /* modaux */
    if (t.g_ === 'K') {
      let j = i + 1, inv = null; const sb = subj(S, i); if (W(T, j, 'not')) j++;
      if (!sb && qStart(S, i)) { inv = invSubj(S, i, j); if (inv) j = inv.j; }
      j = skipR(T, j); const m = T[j]; if (!m || m.k === 'p' || !sb && !inv && j !== i + 1 && !W(T, i + 1, 'not')) continue; const x = m.x, base = `Après ${w}, le verbe reste à la base, sans -s, -ed ni -ing`;
      if (m.w === 'to' && isV(T[j + 1]) && (sb || inv)) { A(j, j + 1, T[j + 1], `Après ${w}, le verbe vient tout de suite, sans to.`, { rule: 'modal-to' }); continue; }
      if (sb && j === i + 1 && /^(can|must|could|should)$/.test(m.w) && !end(T, j + 1)) { const r = /c/.test(m.w) ? 'be able to' : 'have to'; A(j, j, r, `On ne met pas ${w} et ${m.w} à la suite. On dit ${q(w + ' ' + r)}.`, { rule: 'modal-double' }); continue; }
      if (AMBP[m.w] && (sb || g0(inv)) && !(m.w === 'found' && o_(T, j))) { A(j, j, AMBP[m.w], `${base} : ${q(AMBP[m.w])}.`, { rule: 'modal-base' }); continue; }
      if (m.w === 'be' && sb && T[j + 1] && isV(T[j + 1]) && !T[j + 1].x.p && !(T[j + 1].x.ju > .05)) { const v = T[j + 1], pas = !isPerson(sb) && (end(T, j + 2) || W(T, j + 2, 'by|every|in|at|before|after|once|twice')) && !/^(rain|snow|go|come|work|arrive)$/.test(v.w); if (pas) { A(j + 1, j + 1, pp(v.w), `La chose subit l'action : be + participe passé, ${q(pp(v.w))}.`, { rule: 'passif' }); continue; } if (pureV(v)) { A(j, j + 1, v, `Un seul verbe suffit après ${w} : pas de be devant ${v.w}.`, { rule: 'be-verbe' }); continue; } }
      if (x.be && !/^(be|been|being)$/.test(m.w) && (sb || inv && inv.g.pr)) { A(j, j, 'be', `${base} : ${q('be')}.`, { rule: 'modal-base' }); continue; }
      if ((x.hv && m.w !== 'have' || x.dv && m.w !== 'do') && (sb || inv)) { const f = x.hv ? 'have' : 'do'; A(j, j, f, `${base} : ${q(f)}.`, { rule: 'modal-base' }); continue; }
      const lem = x.z || x.d || x.p || x.g;
      if (lem && !x.vb && !x.cl && !x.be && (sb || inv && (inv.g.pr || inv.g.cut || !(x.nu > .8))) && !(x.j && !x.z && !sb)) {
        if (sb && x.p && !x.z && !isPerson(sb) && (end(T, j + 1) || W(T, j + 1, 'by|in|at|on|before|after|with|every|here|first'))) A(j, j, ['be', m], `La chose subit l'action : il faut ${q('be')} avant ${m.w}.`, { rule: 'passif' });
        else A(j, j, lem, `${base} : ${q(lem)}.`, { rule: 'modal-base' }); continue; }
      if (sb && isJ(m) && !x.vb && !x.p && !x.cl && (end(T, j + 1) || W(T, j + 1, 'to|for|because|in|at')) || sb && w === 'will' && W(T, j, 'a|an') && T[j + 1] && JOBS.has(T[j + 1].w)) { A(j, j, ['be', m], `Il manque un verbe : ${q(w + ' be ' + m.w)}.`, { cat: 'gram', rule: 'be-manque' }); }
      continue;
    }
    /* do, does, did */
    if (t.x.dv && t.g_ === 'X' && !(p && ('KL'.includes(p.g_) || p.x.hv || pw === 'to'))) {
      const neg = W(T, i + 1, 'not'), sb = subj(S, i); let j = i + (neg ? 2 : 1), inv = null;
      if (!sb && qStart(S, i)) { inv = invSubj(S, i, j); if (inv) j = inv.j; } if (!inv && !(neg && sb)) { if (!(neg && i === S.start)) continue; }
      j = skipR(T, j); const m = T[j]; if (!m || m.k === 'p') continue; if (AMBP[m.w] && (neg || g0(inv))) { A(j, j, AMBP[m.w], `${cap(w)} suffit : le verbe reste à la base, ${q(AMBP[m.w])}.`, { rule: 'do-base' }); continue; } const x = m.x, d = w === 'did', g = inv && inv.g, k = g ? g.k : sb ? sb.k : 'p', aux = w + (neg ? "n't" : ''), nn = neg ? "n't" : '';
      const G_ = g ? T.slice(g.a, j) : [], subjOnly = g ? T.slice(g.a, g.b + 1) : [];
      if (/^(am|is|are|was|were)$/.test(m.w)) { const f = k === 'u' ? m.w : beF(k, d); A(i, j, g ? [f + (f === 'am' ? '' : nn), ...G_] : f === 'am' ? 'am not' : f + "n't", g ? `Avec be, pas besoin de do : on met ${q(f)} devant la personne.` : `Avec be, on dit non sans do : ${q(f + ' not')}.`, { rule: 'do-be' }); continue; }
      if (/^(can|could|will|would|must|should)$/.test(m.w)) { const f = neg ? { can: "can't", will: "won't" }[m.w] || m.w + "n't" : m.w; A(i, j, g ? [f, ...G_] : [f, ...T.slice(i + 2, j)], g ? `${cap(m.w)} pose la question tout seul, sans do.` : `Avec ${m.w}, on dit non sans do : ${q(f)}.`, { rule: 'do-modal' }); continue; }
      if (m.w === 'to' && isV(T[j + 1])) { A(j, j + 1, T[j + 1], `Après ${aux}, le verbe vient tout de suite, sans to.`, { rule: 'do-to' }); continue; }
      if (x.g && !x.vb && (!(x.nu > .5) || g && g.pr) && !x.j) { const f = beF(k === 'u' ? 'p' : k, d); if (g) A(i, i, f + nn, 'Avec un verbe en -ing, la question commence par be (am, is, are), pas par do.', { rule: 'do-ing' }); else A(i, i + 1, f === 'am' ? 'am not' : f + "n't", `Avec un verbe en -ing, on utilise be : ${q(f + ' not')}.`, { rule: 'do-ing' }); continue; }
      const lem = x.hv ? 'have' : x.dv ? 'do' : !x.vb && (!x.cl || /^(needs|likes)$/.test(m.w)) && !(x.j && !x.z && !x.d) ? x.z || x.d || x.p : null;
      if (lem && lem !== m.w && !(x.be) && (neg || g && (g.pr || g.cut || m.g_ === 'F' || !(x.nu > .8)))) { A(j, j, lem, d ? `Did montre déjà le passé : le verbe reste à la base, ${q(lem)}.` : `${cap(aux)} suffit : le verbe reste à la base, ${q(lem)}.`, { rule: 'do-base' }); continue; }
      if (isJ(m) && !x.vb && !x.cl && k !== 'u' && (end(T, j + 1) || W(T, j + 1, 'today|now|with|because|to|in|at')) && !(x.nu > .3) && (sb || g && g.pr)) { const f = beF(k, d); if (g) A(i, i, f + nn, 'Devant un adjectif, la question se pose avec be.', { rule: 'do-adj' }); else A(i, i + 1, f === 'am' ? 'am not' : f + "n't", `Devant un adjectif, on utilise be : ${q(f + ' not ' + m.w)}.`, { rule: 'do-adj' }); }
      continue;
    }
    /* have + participe */
    if (t.x.hv && w !== 'having') {
      const sb = subj(S, i); let j = i + (W(T, i + 1, 'not') ? 2 : 1), inv = null; if (!sb && S.q && qStart(S, i)) { inv = invSubj(S, i, j); if (inv) j = inv.j; }
      if (!sb && !inv && !(p && 'KL'.includes(p.g_))) continue; j = skipR(T, j); const m = T[j], o = T[j + 1]; if (!m || m.k === 'p') continue; const x = m.x; let lem = null;
      if (x.hv || m.w === 'to' || W(T, j, 'better|got')) continue;
      if (x.be) { if (/^(be|was|were)$/.test(m.w) && j === i + 1) lem = 'be'; } else if (x.dv) lem = 'do'; else if (x.cl || x.p) lem = null;
      else if (x.d && !x.vb && !(x.nu > .5) && !x.j) lem = x.d; else if (x.z && !x.s && !x.n) lem = x.z;
      else if (isV(m) && !(x.ju > .3) && !(p && 'KL'.includes(p.g_))) { const nou = x.nu > .05; if (!nou || o && o.k === 'w' && ('DM'.includes(o.g_) || PLACEN(o)) && !W(T, j + 1, 'all|this|that|both|every|each')) lem = x.vb; }
      if (inv && !inv.g.pr && lem && x.nu > .05) lem = null;
      if (lem) { const f = lem === 'go' && W(T, j - 1, 'ever') && W(T, j + 1, 'to') ? 'been' : pp(lem); if (f !== m.w) A(j, j, f, f === 'been' && lem === 'go' ? `Pour une expérience de voyage, on dit ${q('Have you ever been to...?')}` : `Après ${w}, on met le participe passé : ${lem} devient ${q(f)}.`, { rule: 'have-pp' }); }
      continue;
    }
    /* be + ... */
    if (/^(am|is|are|was|were)$/.test(w) && t.x.be) {
      if (n && n.w === 'read' && W(T, i + 2, 'a|the|my') && subj(S, i) && isPerson(subj(S, i))) { A(i + 1, i + 1, 'reading', `Après be, le verbe prend -ing pour une action en cours : ${q('reading')}.`, { rule: 'be-ing' }); continue; }
      const sb = subj(S, i), neg = W(T, i + 1, 'not'); let j = i + (neg ? 2 : 1), inv = null; if (!sb && qStart(S, i)) { inv = invSubj(S, i, j); if (inv) j = inv.j; }
      const s0 = inv ? { k: inv.g.k, r: inv.g, pr: inv.g.pr } : sb; if (!s0 || s0.k === 'u') continue; const j0 = j; j = skipR(T, j); const m = T[j]; if (!m || m.k === 'p') continue; const x = m.x, o = T[j + 1], d = /^was|were/.test(w), k = s0.k, per = isPerson(s0), mid = T.slice(neg ? i + 2 : i + 1, j), now = has(T, /^(now|currently|look|moment)$/);
      const doQ = v => A(i, j, [doF(k, d) + (neg ? "n't" : ''), ...T.slice(s0.r.a, j), v], `Avec le verbe ${v}, la question se pose avec do, does ou did, pas avec be.`, { rule: 'be-do' });
      const drop = v => neg ? A(i, j, [doF(k, d) + "n't", ...mid, v], `Avec le verbe ${v}, on dit non avec ${doF(k, d)}n't, pas avec be.`, { rule: 'be-verbe' }) : A(i, j, [...mid, d ? past(v) : k === 's' ? p3(v) : v], `Un seul verbe suffit : pas de be devant ${v}.`, { rule: 'be-verbe' });
      if (T.slice(i + 1, j + 1).some(z => /^(gonna|gotta|wanna)$/.test(z.w))) continue;
      if (m.w === 'like') { if (s0.pr && per && j === j0 && !d && o && o.k === 'w' && (W(T, j + 1, 'football|tennis|music|coffee|tea|pizza|chocolate|sport|sports|reading|swimming|cooking|dancing|travelling|to|rugby|basketball|bread|milk|cheese|fish|meat|cats|dogs|animals|films|books|games'))) inv ? doQ('like') : drop('like'); continue; }
      if (x.hv || x.dv) { if (s0.pr && per && x.hv && m.w !== 'having') inv ? doQ('have') : drop('have'); continue; }
      if (x.cl) continue;
      if (!inv && !neg && !per && !s0.pr && TECHV.has(m.w) && (W(T, j + 1, 'to|by') || o && !o.x.cl && 0) && !(x.ju > .3 && !W(T, j + 1, 'by'))) { A(j, j, pp(m.w), `La chose subit l'action : be + participe passé, ${q(pp(m.w))}.`, { rule: 'passif' }); continue; }
      if (!inv && s0.pr && per && (o && o.w === 'me' && m.w === 'kid' || /^(sleep|smoke)$/.test(m.w) && (end(T, j + 1) || W(T, j + 1, 'now|here')))) { A(j, j, ing(m.w), `Après be, le verbe prend -ing pour une action en cours : ${q(ing(m.w))}.`, { rule: 'be-ing' }); continue; }
      const amb = x.nu > .3 || x.ju > .3 || x.p, tail = o && o.k === 'w' && (o.g_ === 'M' || 'DT'.includes(o.g_) && !W(T, j + 1, 'of') || W(T, j + 1, 'football|tennis|music|english|french|here|there|always|today|now|tomorrow|to|in|at|on|with|every|late|hard') || isN(o) && ACT.has(m.w));
      if (isV(m) && !x.g && (!amb || s0.pr && s0.pr !== 'it' && !(x.ju > .3) && !x.p && x.nu < .95 && !JOBS.has(m.w) && tail)) { const v = x.vb;
        if (inv) { if (s0.pr && per && j === j0) { if (now && !STATIVE.has(v)) A(j, j, ing(v), 'Pour une action en cours : be + verbe en -ing.', { rule: 'be-ing' }); else doQ(v); } continue; }
        if (neg && isN(o)) { drop(v); continue; }
        if (STATIVE.has(v) || per && T.some(z => HABIT.test(z.w))) { drop(v); continue; }
        if (!per && s0.pr !== 'it' && (end(T, j + 1) || W(T, j + 1, 'by|here|in|every|of|at|before|after|with|on|from')) && !/^(run|rise|arrive|stop|start|begin|rain|snow|go|come|boil|leak)$/.test(v)) { A(j, j, pp(v), `La chose subit l'action : be + participe passé, ${q(pp(v))}.`, { rule: 'passif' }); continue; }
        A(j, j, ing(v), `Après be, le verbe prend -ing pour une action en cours : ${q(ing(v))}.`, { rule: 'be-ing' }); continue; }
      if (!inv && s0.k !== '1' && !per && TECHV.has(m.w) && s0.r && !s0.pr && (end(T, j + 1) || W(T, j + 1, 'by|every|here|in|at|to|before|after|with|once|twice')) && !(x.ju > .3 && !W(T, j + 1, 'by|every'))) { A(j, j, pp(m.w), `La chose subit l'action : be + participe passé, ${q(pp(m.w))}.`, { rule: 'passif' }); continue; }
      if (!per && !inv && s0.r.det && x.vb && x.vu > .3 && !x.p && !/^(work|run|cost|open)$/.test(x.vb) && (x.nu > .3 && !x.j && W(T, j + 1, 'every|by') || x.j && W(T, j + 1, 'by') && !W(T, j + 2, 'the_'))) { A(j, j, pp(x.vb), `La chose subit l'action : be + participe passé, ${q(pp(x.vb))}.`, { rule: 'passif' }); continue; }
      if (inv) continue; if (x.z && !x.s) { drop(x.z); continue; }
      if (x.d && !x.p && !x.vb && !x.n && !x.j) { if (per || !(end(T, j + 1) || W(T, j + 1, 'by|on|in|at'))) A(i, j, neg ? ["didn't", ...mid, x.d] : [...mid, m], neg ? "Au passé, on dit non avec didn't + verbe à la base." : `${cap(m.w)} est déjà le passé : pas de be devant.`, { rule: 'be-verbe' }); else A(j, j, pp(x.d), `Après be, on met le participe passé : ${q(pp(x.d))}.`, { rule: 'passif' }); continue; }
      if (!d && !neg && per && /^(arrived|come|died|stayed|left|gone)$/.test(m.w)) { const v = { arrived: 'arrive', come: 'come', died: 'die', stayed: 'stay', left: 'leave', gone: 'go' }[m.w], pm = has(T, /^(yesterday|last|ago)$/); if (v === 'come') drop(v); else if (pm || /^(arrive|die|stay)$/.test(v) || v === 'go' && W(T, j + 1, 'to')) A(i, j, [...mid, past(v)], `« Je suis arrivé », « je suis allé » : en anglais, pas de be au passé. On dit ${q(past(v))}.`, { rule: 'etre-passe' }); continue; }
      if (x.g && STAT2.has(x.g) && s0.pr && o && o.k === 'w') { neg ? A(i, j, [doF(k, d) + "n't", ...mid, x.g], `${cap(x.g)} ne se met pas en -ing : c'est un état, pas une action.`, { rule: 'etat' }) : A(i, j, [...mid, d ? past(x.g) : k === 's' ? p3(x.g) : x.g], `${cap(x.g)} ne se met pas en -ing : c'est un état, pas une action.`, { rule: 'etat' }); }
      continue;
    }
    if (!n || n.k !== 'w') continue; const nx = n.x, o = T[i + 2];
    /* to + verbe */
    if (w === 'to') {
      if ((!nx.vb || AMBP[n.w]) && !nx.cl && !nx.nm && /^(want|wants|wanted|need|needs|needed|have|has|had|going|try|trying|decided|decide|hope|able|like|love|learn|used|ready|how|nice|easy|difficult|hard|important|is|happy|started|start|began|wants|time|me|forget|forgot|came)$/.test(pw)) {
        const lem = nx.z || nx.d || nx.p || AMBP[n.w], det = o && 'DTM'.includes(o.g_);
        if (lem && !(nx.j && !/^(going|want|wants)$/.test(pw)) && !(nx.s && (!nx.z || !det && !/^(want|wants|going|need|has|able|how)$/.test(pw)))) { A(i + 1, i + 1, lem, `Après to, le verbe reste à la base : ${q(lem)}.`, { rule: 'to-base' }); continue; }
        if (nx.g && (!nx.j || /^(want|wants|need|needs|have|has)$/.test(pw) && !T.slice(0, i - 1).some(z => z.w === 'what')) && (/^(want|wants|wanted|need|needs|have|has|had|going|try|decided|hope|able|learn|how)$/.test(pw) || pw === 'used' && T[i - 2] && T[i - 2].x.be && subj(S, i - 2) && !isPerson(subj(S, i - 2)))) { A(i + 1, i + 1, nx.g, `Ici, après to, le verbe reste à la base : ${q(nx.g)}.`, { rule: 'to-base' }); continue; }
      }
      if (pw === 'forward' && isV(n) && (!(nx.nu > .3) || o && 'DM'.includes(o.g_))) { A(i + 1, i + 1, ing(nx.vb || n.w), `Après ${q('look forward to')}, le verbe prend -ing.`, { rule: 'prep-ing' }); continue; }
      if (/^(before|after|without|for)$/.test(pw) && isV(n)) { if (pw === 'for') A(i - 1, i, 'to', `Pour dire un but, ${q('to')} + verbe suffit, sans for.`, { rule: 'for-to' }); else A(i, i + 1, ing(nx.vb || n.w), `Après ${pw}, le verbe prend -ing, sans to.`, { rule: 'prep-ing' }); i--; continue; }
      continue;
    }
    /* préposition + verbe */
    if (/^(of|in|at|without|for|by|before|after|about)$/.test(w) && isV(n) && (!nx.cl || n.w === 'have')) {
      const nou = nx.nu > .05 || nx.ju > .05 || nx.p, good = /^(good|bad|interested|great|excellent)$/.test(pw), g = np(T, i + 1);
      const ok = !nou || good && ACT.has(n.w) || !(nx.ju > .3) && !nx.p && nx.nu < .95 && /^(for|without|of|before|after|by)$/.test(w) && W(T, i + 2, 'me|him|us|them|you|the|my|a|your|it') && !(g && g.b > i + 1);
      if (ok && !(w === 'at' && !good) && !(w === 'in' && pw !== 'interested') && !(w === 'about' && !/^(think|talk|what|how|dream|thinking|talking)$/.test(pw)) && !(/^(before|after)$/.test(w) && tg(T, i + 2, 'FKB'))) {
        if (w === 'for' && !T.slice(0, i).some(z => /^(thank|thanks|sorry|used|responsible|famous|reason|ready|good|great|perfect|bad|useful|apologi[sz]e|ideal|better)$/.test(z.w))) A(i, i, 'to', `Pour dire un but, on utilise ${q('to')} + verbe, pas for.`, { rule: 'for-to' }); else A(i + 1, i + 1, ing(nx.vb || n.w), `Après une préposition comme ${w}, le verbe prend -ing : ${q(ing(nx.vb || n.w))}.`, { rule: 'prep-ing' }); continue; }
    }
    /* verbe + verbe */
    const would = pw === 'would' || W(T, i - 2, 'would') && (pw === 'not' || PRON[pw]);
    if ((TOV.has(w) && t.g_ !== 'N' && !(p && 'DJ'.includes(p.g_)) || w === 'like' && would) && isV(n) && !nx.p && !/^(please|like|let|help)$/.test(n.w)) {
      const g = np(T, i + 1), nou = nx.nu > .05 || nx.ju > .05; if (pureV(n) && !(o && (isN(o) || 'NJ'.includes(o.g_)) && !ACT.has(n.w)) || W(T, i + 2, 'the|a|my|your|me|him|her|us|them|it|you|to') && (!(g && g.b > i + 1) || W(T, i + 2, 'the|a|my|your')) && nx.nu < .95 || /^(play|visit|watch|read|eat|buy|learn|speak)$/.test(n.w) && (isN(o) || o && o.g_ === 'E')) { A(i + 1, i + 1, ['to', n], `Entre ces deux verbes, il faut ${q('to')} : ${q(w + ' to ' + n.w)}.`, { rule: 'verbe-to' }); continue; } }
    if ((/^(want|wants|wanted|hope|decided|decide)$/.test(w) && t.g_ !== 'N' || w === 'like' && would) && nx.g && (!nx.vb && !(nx.nu > .3) || n.w === 'going' && o && o.k === 'w') && !nx.j) { A(i + 1, i + 1, ['to', nx.g], `Après ${would ? 'would like' : w}, on met ${q('to')} + verbe : ${q('to ' + nx.g)}.`, { rule: 'verbe-to' }); continue; }
    if (INGV.has(w) && t.g_ !== 'N' && n.w === 'to' && isV(o)) { const f = ing(o.x.vb || o.w); A(i + 1, i + 2, f, `Après ${vlem(t)}, le verbe prend -ing : ${q(f)}.`, { rule: 'verbe-ing' }); continue; }
    if ((LIKEV.has(w) && t.g_ === 'F' && !would || INGV.has(w)) && isV(n) && !nx.p && !W(T, i + 1, 'work|please|last|long|most|best|that|this')) { const oN = o && (isN(o) || 'NEJ'.includes(o.g_)), oD = o && 'DTMP'.includes(o.g_) && o.k !== 'p'; if ((oN ? /^(play|read|eat|watch|visit|speak|learn|drive|buy|cook|ride)$/.test(n.w) : pureV(n) || oD && nx.nu < .95 && ACT.has(n.w)) && !(end(T, i + 2) && /^(dance|love|drink|walk|play)$/.test(n.w))) { const f = ing(nx.vb || n.w); A(i + 1, i + 1, f, `Après ${vlem(t)}, le deuxième verbe prend -ing : ${q(f)}.`, { rule: 'verbe-ing' }); } }
  }
}
/* I not like, I understand not, double négation */
function negation(S) {
  const T = S.t, A = mkA(S, { cat: 'conj', rule: 'negation' });
  for (let i = 1; i < T.length; i++) {
    const t = T[i], p = T[i - 1], n = T[i + 1]; if (p.k !== 'w' || t.k !== 'w') continue; const nw = n && n.k === 'w' ? n.w : '';
    if (nw && !t.glue && (t.w === 'not' || t.w === 'no' && PRON[p.w] && (pureV(n) || W(T, i + 1, 'like|want|work|speak|play|drink')))) {
      const r = endsAt(S, i - 1);
      if (r && !r.ob && startOK(T, r.a) && (r.pr || r.det || r.nm) && !(r.a && /^(or|why|whether|of|than)$/.test(T[r.a - 1].w)) && !auxBefore(S, i)) {
        const x = n.x, k = r.k === 'u' ? 'p' : r.k, v = x.hv ? 'have' : x.vb || x.z;
        if (/^(am|is|are|was|were|can|will|must|should|could|would)$/.test(nw) || x.hv && T[i + 2] && T[i + 2].x.p) { A(i, i + 1, [n, 'not'], `Not se place après ${x.be ? 'le verbe être' : nw}, jamais avant : ${q(nw + ' not')}.`, { rule: 'not-place' }); continue; }
        if (x.hv || isV(n) && (r.pr || !(x.nu > .3)) || x.z && (!x.s || r.pr && T[i + 2] && T[i + 2].k === 'w') && !x.cl) { A(i, i + 1, [doF(k) + "n't", v], `Pour dire non avec un verbe comme ${v}, il faut ${doF(k)}n't + verbe.`, { rule: 'neg-do' }); continue; }
        if (x.d && !x.cl && (!x.j || r.pr && !PPJ.has(n.w) && T[i + 2] && 'DTM'.includes(T[i + 2].g_)) && t.w === 'not') { A(i, i + 1, ["didn't", x.d], `Au passé, on dit non avec ${q("didn't")} + verbe à la base.`, { rule: 'neg-do' }); continue; }
        if (r.pr && r.pr !== 'it' && t.w === 'not' && (x.g || isJ(n) || tg(T, i + 1, 'DP') && !W(T, i + 1, 'like|as|because')) && !finites(T, i + 1).length) { A(i, i, [beF(k), 'not'], `Il manque le verbe être : ${q(beF(k) + ' not')}.`, { cat: 'gram', rule: 'be-manque' }); continue; }
      }
    }
    if (t.w === 'not' && !t.glue && W(T, i - 1, 'understand|like|know|want|see|speak|eat|drink|go|likes|knows|wants|understands|speaks|eats') && i > 1 && PRON[T[i - 2].w] && !auxBefore(S, i - 1) && (end(T, i + 1) || 'DNEJTMP'.includes(n.g_)) && !W(T, i + 1, 'only|just|to|because')) { const f = doF(PRON[T[i - 2].w]) + "n't", v = p.x.vb || p.x.z; A(i - 1, i, [f, v], `On ne met pas not après le verbe. On dit ${q(f + ' ' + v)}.`, { rule: 'neg-do' }); continue; }
    if (t.w === 'no' && p.x.be && isJ(n) && !n.x.cmp && !(n.x.nu > .3) && end(T, i + 2) && !/^(good|different|fun|easy|big|small)$/.test(nw)) { A(i, i, 'not', `Devant un adjectif, on utilise ${q('not')}, pas no.`, { cat: 'gram', rule: 'no-not' }); continue; }
    if (/^(nothing|nobody|never|nowhere)$/.test(t.w) || t.w === 'no' && isN(n)) {
      let neg = -1; for (let j = i - 1, c = 0; j > 0 && c < 7 && T[j].k === 'w' && !/^(but|and|because|that|if|so|when|or|there|say|said|think|mean)$/.test(T[j].w); j--, c++) if (T[j].w === 'not' && 'XKBH'.includes(T[j - 1].g_)) { neg = j; break; }
      if (neg < 0) continue; const a = T[neg - 1];
      if (t.w !== 'never') { if (nw && 'FKB'.includes(n.g_)) continue; const r = { nothing: 'anything', nobody: 'anybody', nowhere: 'anywhere', no: 'any' }[t.w]; A(i, i, r, `Une seule négation suffit en anglais : après ${a.w}${T[neg].glue ? "n't" : ' not'}, on dit ${q(r)}.`, { cat: 'gram', rule: 'double-neg' }); }
      else if (neg === i - 1 && nw && a.x.dv) { const v = n.x.vb || n.w; A(neg - 1, i + 1, ['never', a.w === 'did' ? past(v) : a.w === 'does' ? p3(v) : v], "Never contient déjà la négation : pas de don't ni de doesn't avec.", { cat: 'gram', rule: 'double-neg' }); }
    }
  }
}
/* ---------- Questions : ordre des mots ---------- */
const FILL = set('so and but well ok okay oh hey hi hello yes no please sorry then');
function wphrase(T, i) { // fin du groupe interrogatif
  const w = T[i].w; let j = i + 1; const nom = () => { while (T[j] && T[j].k === 'w' && !T[j].x.be && (T[j].g_ === 'N' || T[j].g_ === 'J' && tg(T, j + 1, 'N'))) { j++; if (W(T, j, 'of') && tg(T, j + 1, 'N')) j++; } };
  if (w === 'how') { if (W(T, j, 'old|long|often|far|big|tall|fast|good|well|late|high|deep|heavy|expensive|hot|cold')) j++; else if (W(T, j, 'much|many')) { j++; nom(); } } else if (/^(what|which|whose)$/.test(w)) nom();
  return j;
}
function questions(S) {
  const T = S.t, A = mkA(S, { cat: 'gram', rule: 'question' }); let i = S.start;
  while (T[i] && (FILL.has(T[i].w) || T[i].w === ',') && i < 4) i++; const t = T[i]; if (!t || t.k !== 'w') return;
  const c = T.findIndex((z, a) => a > i && z.w === ','), comma = c > 0 && !(T[c + 1] && (T[c + 1].x.nm || W(T, c + 1, 'please')));
  if (t.w === 'what' && W(T, i + 1, 'means|mean')) { const g = np(T, i + 2); if (g && end(T, g.b + 1)) { A(i + 1, g.b, [g.k === 'p' ? 'do' : 'does', ...T.slice(g.a, g.b + 1), 'mean'], `Une question se construit avec do ou does : ${q('What does this mean?')}`); return; } }
  if (t.w === 'how' && W(T, i + 1, 'much') && W(T, i + 2, 'costs|cost')) { const g = np(T, i + 3); if (g && end(T, g.b + 1)) { A(i + 2, g.b, [g.k === 'p' ? 'do' : 'does', ...T.slice(g.a, g.b + 1), 'cost'], `Une question se construit avec do ou does : ${q('How much does it cost?')}`); return; } }
  if (t.w === 'how' && W(T, i + 1, 'many') && W(T, i + 2, 'is|are|cost|costs|does') && !W(T, i + 3, 'there|of|you|in|left|here')) { A(i + 1, i + 1, 'much', `Pour demander un prix, on dit ${q('how much')}.`, { cat: 'voc', rule: 'how-much' }); return; }
  const why = "Dans une question, l'auxiliaire passe devant la personne : question + auxiliaire + personne + verbe.";
  if (/^(what|where|when|why|how|who|which|whose)$/.test(t.w)) {
    if (comma || W(T, i + 1, 'a|an|about|come|else|if')) return; const v = wphrase(T, i); if (!T[v] || T[v].k === 'p') return;
    if (!S.q && !(/^(where|why)$/.test(t.w) || v > i + 1 && t.w === 'how' || W(T, i + 1, 'time'))) return;
    const r = invSubj(S, i, v); if (!r || !(r.g.pr || r.g.det || r.g.nm)) return; const g = r.g, j = skipR(T, r.j), m = T[j]; if (!m || m.k === 'p' || !S.q && (finites(T, i).length > 1 || T.length > 8)) return;
    const x = m.x, NP = T.slice(g.a, g.b + 1), mid = T.slice(g.b + 1, j), k = g.k === 'u' ? 's' : g.k, not = W(T, j + 1, 'not'), auxn = (a) => a + (not ? "n't" : '');
    if (/^(am|is|are|was|were)$/.test(m.w) || m.g_ === 'K' || x.dv && not || x.hv && T[j + 1] && (T[j + 1].x.p || not || T[j + 1].x.be)) { A(g.a, not ? j + 1 : j, [auxn({ can: not ? 'ca' : 'can', will: not ? 'wo' : 'will' }[m.w] || m.w), ...NP, ...mid], why); return; }
    if (isV(m) || x.z && !x.cl) { if (t.w === 'who' && !g.pr) return; const l = x.vb || x.z || m.w; A(g.a, j, [k === 's' ? 'does' : 'do', ...NP, ...mid, l], why); return; }
    if (x.hv || x.dv) { A(g.a, j, [/^(had|did)$/.test(m.w) ? 'did' : k === 's' ? 'does' : 'do', ...NP, ...mid, x.hv ? 'have' : 'do'], why); return; }
    if (x.d && !x.cl) { A(g.a, j, ['did', ...NP, ...mid, x.d], 'Question au passé : did + personne + verbe à la base.'); return; }
    if (x.g && !x.cl || isJ(m) && end(T, j + 1)) A(g.a, g.b, [beF(k), ...NP], `Il manque le verbe être dans la question : ${q(beF(k))} devant la personne.`, { rule: 'be-manque' });
    return;
  }
  if (!S.q || comma) return; const g = np(T, i); if (!g || !g.pr) return; const j = skipR(T, i + 1), m = T[j]; if (!m || m.k === 'p' || finites(T, i).length > 1) return;
  const x = m.x, tip = { sev: 'tip', rule: 'question-orale' }, ws = "À l'oral, ta question passe. La forme complète commence par l'auxiliaire.";
  if (W(T, j + 1, 'not')) return;
  if (/^(am|is|are|was|were)$/.test(m.w) || m.g_ === 'K') A(i, j, [m.w, ...T.slice(i, j)], ws, tip);
  else if (isV(m) && m.g_ !== 'N') A(i, i, [doF(g.k), T[i]], ws, tip);
  else if (x.z && !x.cl) A(i, j, ['does', ...T.slice(i, j), x.z], ws, tip);
  else if (x.g && !x.nu || isJ(m) && end(T, j + 1)) A(i, i, [beF(g.k), T[i]], ws, tip);
}
/* Question à l'intérieur d'une phrase : I know where is the station */
function embedded(S) {
  const T = S.t; if (has(T, /["“«:]/)) return;
  for (let i = 1; i < T.length; i++) {
    const t = T[i]; if (!W(T, i, 'where|when|why|how|what|who') || T[i - 1].k === 'p') continue; const p = /^(me|you|him|her|us|them)$/.test(T[i - 1].w) && T[i - 2] ? T[i - 2] : T[i - 1];
    if (!/^(know|understand|ask|wonder|tell|see|remember|explain|forget|forgot|knows|understood|asks|asked|told|wondering|understands|sure)$/.test(p.w)) continue;
    const v = wphrase(T, i), a = T[v], r = a && a.k === 'w' && invSubj(S, v, v + 1); if (!r) continue; const g = r.g, j = r.j, NP = T.slice(g.a, g.b + 1), n = T[j];
    const A = (y, rep) => fix(S, v, y, rep, { cat: 'gram', rule: 'question-indirecte', why: "Quand la question est à l'intérieur d'une phrase, on garde l'ordre normal : la personne, puis le verbe." });
    if (/^(is|are|was|were)$/.test(a.w) && (g.pr || g.det) && (end(T, j) && (g.pr || t.w !== 'what' || g.det && !/^an?$/.test(g.det.w)) || g.pr && n && (n.x.g || n.x.j || n.g_ === 'P'))) { A(g.b, [...NP, a]); return; }
    if (/^(do|does|did)$/.test(a.w) && isV(n) && (g.pr || g.det || g.nm)) { const l = n.x.vb || n.w; A(j, [...NP, a.w === 'did' ? past(l) : a.w === 'does' ? p3(l) : l]); return; }
    if (/^(can|will|should|could)$/.test(a.w) && g.pr && isV(n)) { A(g.b, [...NP, a]); return; }
  }
}
/* ---------- Verbe être (ou sujet) oublié ---------- */
function missingBe(S) {
  const T = S.t, A = mkA(S, { cat: 'gram', rule: 'be-manque' }), s = S.start, t0 = T[s]; if (!t0) return; const Y = f => `Il manque le verbe être : ${q(f)}. Une phrase anglaise a toujours un verbe.`, n0 = T[s + 1];
  if (!S.q && t0.w === 'is' && n0 && n0.k === 'w' && (W(T, s + 1, 'a|an|very|not|raining|snowing') || isJ(n0) && (end(T, s + 2) || W(T, s + 2, 'today|in|here|and|for|to')))) { A(s, s, 'it is', `Il manque le sujet : en français on dit « c'est », en anglais ${q('it is')}.`, { rule: 'sujet-manque' }); return; }
  if (!S.q && t0.w === 'there' && n0 && n0.k === 'w' && W(T, s + 1, 'a|an|some|many|two|three|four|five') && !finites(T, s).length) { const g = np(T, s + 1); if (g && g.head) { const f = beF(g.k === 'p' ? 'p' : 's'); A(s, s, [t0, f], Y('there ' + f)); return; } }
  for (let i = s; i < T.length; i++) {
    const t = T[i], p = T[i - 1]; if (t.k !== 'w' || !(i === s || p && (p.w === ',' || /^(and|but|because|so|if|when|that)$/.test(p.w) || p.x.uh))) continue;
    const g = np(T, i); if (!g || g.ob || g.dem || t.w === 'there' || p && p.w === 'and' && g.pr && endsAt(S, i - 2) && !finites(T, 0, i).length) continue;
    if (g.det && g.b === g.a + 2 && T[g.a + 1].w === 'name' && T[g.b].g_ === 'E' && end(T, g.b + 1)) { A(g.a + 1, g.a + 1, 'name is', Y('is')); return; }
    if (S.q && i === s) continue; const j0 = g.b + 1; if (W(T, j0, 'and') || g.k === 'u' || i > s && p.w === 'and' && !g.pr) continue;
    const j = T[j0] && (PRED.has(T[j0].w) || g.pr && PPJ.has(T[j0].w) && end(T, j0 + 1)) ? j0 : skipR(T, j0), v = T[j]; if (!v || v.k === 'p') continue; const x = v.x;
    if (!(g.pr && PPJ.has(v.w) && end(T, j + 1)) && 'FKXHBI'.includes(v.g_) || isV(v) && !(x.ju > .8) || x.z || x.be || (x.d || x.p && /ed$/.test(v.w)) && !PPJ.has(v.w) || T[i - 1] && T[i - 1].k === 'w' && T.slice(clStart(T, i), i).some(z => /^(did|do|does|was|were|is|are|had|have|has)$/.test(z.w))) continue;
    let e = j; while (T[e] && T[e].k !== 'p' && !(e > j && 'SCW'.includes(T[e].g_))) e++;
    if (finites(T, PPJ.has(v.w) ? j + 1 : j, e).length || T.slice(j, e).some(z => z.x.z && !z.x.s && !z.x.p)) continue; const f = beF(g.k), more = T[j + 1] && T[j + 1].k === 'w';
    if (g.pr) {
      if (/^(like|as|too|both|all|first|myself|guys|and|so|then)$/.test(v.w)) continue;
      if (x.g || isJ(v) || x.p && !x.d || PRED.has(v.w) || W(T, j, 'a|an|the|my|your|his|her') && more || W(T, j, 'in|at|from|on|with|near') && more || isNum(v) && g.pr !== 'it' && (W(T, j + 1, 'years') || ctxQ(/how old/)) || g.pr === 'i' && end(T, j + 1) && (isCap(v) && (x.unk || x.nm && !x.day && !x.mon)) || JOBS.has(v.w) && end(T, j + 1)) { A(g.b, g.b, [T[g.b], f], Y(f), x.g && g.pr === 'you' ? { sev: 'tip' } : null); return; }
      continue; }
    if (!(g.det && /^(the|my|your|his|her|our|their)$/.test(g.det.w)) || ctxQ(/^(who|which|what|whose)/) || i > s && p.k === 'p') continue;
    const last = end(T, j + 1), very = j > j0 && /^(very|really|so|too|not)$/.test(T[j - 1].w);
    if (last && (isJ(v) && !(x.nu > .3 && !very) && !x.sup && !W(T, j, 'responsible|available|possible|concerned|present|involved|alone|next|last|else|enough|old|long|only|same|first|free|wide|high|deep|away|general|right|left') || x.g && !(x.nu > .3) && !x.j)) { A(g.b, g.b, [T[g.b], f], Y(f)); return; }
  }
}
const o_ = (T, j) => W(T, j + 1, 'a') && 0, TECHV = set('filter wash clean pump heat cool mix change control check test cook lock close stop send paint use');
const PPJ = set('tired bored interested worried married excited scared confused disappointed stressed surprised'), PRED = set('here there late early ready ok okay fine well sorry alone away back');
/* ---------- Accords ---------- */
const pn = p => p === 'i' ? 'I' : p;
function agree(S) {
  const T = S.t, A = mkA(S, { cat: 'conj', rule: 'accord' }), subjv = has(T, /^(if|wish|though|wishes|suppose|unless)$/);
  const qui = (pr, k) => pn(pr) || (k === 's' ? 'une seule personne ou une seule chose' : 'plusieurs personnes ou choses');
  for (let i = 0; i < T.length; i++) {
    const t = T[i], n = T[i + 1], p = T[i - 1], w = t.w, x = t.x; if (t.k !== 'w' || t.aint) continue; const isBe = /^(am|is|are|was|were)$/.test(w), pst = /^(was|were)$/.test(w), st = qStart(S, i);
    /* there is / there are */
    const inv = isBe && W(T, i + 1, 'there') && st && !W(T, i - 1, 'who|what|where');
    if (isBe && p && p.w === 'there' && !W(T, i - 2, 'over|out|in|up|down|from') || inv) {
      let j = i + 1; if (W(T, j, 'not')) j++; if (inv) j++; j = skipR(T, j); let k, g;
      if (W(T, j, 'a|an') && W(T, j + 1, 'lot|few|couple')) { g = np(T, W(T, j + 2, 'of') ? j + 3 : j + 2); if (g && g.k === 'p') k = 'p'; else continue; }
      else { g = np(T, j); if (!g) { if (W(T, j, 'many|several|few')) k = 'p'; else continue; } else { k = g.k; if (g.num && g.head) { if (NUMW[g.num.w] || g.num.k === 'n' && +g.num.w > 1 || /^(many|several|few)$/.test(g.num.w)) k = 'p'; else if (g.num.w === 'one') k = 's'; } if (k === 's' && T[g.b + 1] && /^(and|,|or|of)$/.test(T[g.b + 1].w) || g.head && g.head.x.unk || g.det && /^an?$/.test(g.det.w) && k === 'p') continue; } }
      if (k === 'u' || k === '1') continue; const f = beF(k, pst); if (f !== w) A(i, i, f, `Il y a ${k === 'p' ? 'plusieurs choses' : 'une seule chose'} : ${q('there ' + f)}.`, { rule: 'there', sev: t.glue && k === 'p' ? 'tip' : 'error' }); continue;
    }
    /* questions : Is they, Do she, Has you */
    const sb = subj(S, i);
    if (!sb && (isBe || x.dv || x.hv) && (st || p && /^(much|here|there)$/.test(p.w) && i <= S.start + 2 || S.q && p && 'NJ'.includes(p.g_) && T.slice(0, i).some(z => z.g_ === 'W')) && !W(T, i - 1, 'who|that')) {
      const r = invSubj(S, i, W(T, i + 1, 'not') ? i + 2 : i + 1), g = r && r.g;
      if (g && g.k !== 'u' && !(isBe && T[g.b + 1] && T[g.b + 1].x.s && !g.pr) && (S.q || p && p.w === 'here' && g.det || g.pr && p && p.g_ === 'W') && !(T[g.b + 1] && /^(and|or|of|,)$/.test(T[g.b + 1].w) && !(x.dv && g.pr && T[g.b + 1].w === ',')) && !(x.hv && i === S.start && w === 'having')) {
        const f = x.dv ? (w === 'did' ? w : doF(g.k)) : x.hv ? (w === 'had' ? w : g.k === 's' ? 'has' : 'have') : beF(g.k, pst);
        if (f !== w && !(w === 'are' && g.pr === 'i' && W(T, i + 1, 'not')) && !(pst && subjv)) A(i, i, f, isBe ? whyBe(g.k, pst, g.pr) : `Avec ${qui(g.pr, g.k)}, la question commence par ${q(f)}.`);
      } continue; }
    if (!sb || sb.k === 'u') continue; const k = sb.k, co = 'Deux personnes ou deux choses reliées par and, ';
    if (isBe) {
      const f = beF(k, pst); if (f === w || w === 'were' && (subjv || has(T, /^as$/))) continue; const r0 = endsAt(S, backR(T, i - 1));
      if (sb.r.pp && r0 && r0.k !== k && r0.a && !/^(of|in|on|at|with|from|for|near)$/.test(T[r0.a - 1].w) || S.q && T[sb.r.a - 1] && T[sb.r.a - 1].x.be) continue;
      const h = sb.r.head && sb.r.head.w; if (f === 'am' && W(T, i + 1, 'not') && T[i + 1].glue) A(i, i + 1, 'am not', whyBe(k, pst, sb.pr)); else A(i, i, f, sb.co ? `${co}c'est un pluriel : ${q(f)}.` : sb.r.u ? `${cap(sb.r.u)} se conjugue comme he ou she : ${q(f)}.` : h === 'people' ? `People est un pluriel : ${q('people ' + f)}.` : whyBe(k, pst, sb.pr)); continue;
    }
    if (!isBe && !x.hv && !x.dv && T[i + 1] && T[i + 1].k === 'w' && !sb.pr && (() => { const z = T[skipR(T, i + 1)]; return z && 'BKHXF'.includes(z.g_) && z.k === 'w'; })()) continue; // « the bus stop is »
    const ab = auxBefore(S, i);
    if (x.hv || x.dv) { if (/^(did|had|having)$/.test(w) || ab && ('KL'.includes(ab.g_) || CAUS.has(ab.w) && !ab.x.hv || ab.x.dv || /^(suggest|recommend|insist|important|essential|ask|demand|propose|necessary|vital)/.test(ab.w))) continue; const f = x.dv ? doF(k) : k === 's' ? 'has' : 'have'; if (f !== w) A(i, i, f, sb.co ? `${co}c'est un pluriel : ${q(f)}.` : `Avec ${qui(sb.pr, k)}, on dit ${q(f)}.`); continue; }
    if (!(x.vb || x.z) || !(x.vu > .3) || x.cl && w !== 'like' && w !== 'need' || x.p && !x.vb && !x.z) continue;
    if (ab && !(sb.rel && 'BH'.includes(ab.g_) && T.indexOf(ab) < sb.r.a)) continue;
    const o = T[i + 1], hd = sb.r.head, alive = hd && (PERS.has(hd.x.s || hd.w) || sb.r.nm && !hd.x.unk);
    if (k === 's' && x.vb && !x.d && !x.z) {
      if (!sb.pr || sb.pr === 'it') { if (!'FI'.includes(t.g_) && !(o && o.k === 'w' && 'DTMPR'.includes(o.g_) && alive) || x.ju > .3 && (end(T, i + 1) || 'NJC'.includes(o.g_)) || w === 'like' && !(sb.pr || alive && t.g_ === 'F')) continue; }
      if (t.g_ === 'J' || t.g_ === 'R' || sb.rel && t.g_ === 'N') continue;
      A(i, i, p3(x.vb), `Avec ${pn(sb.pr) || 'une seule personne ou une seule chose'}, le verbe prend un -s au présent : ${q(p3(x.vb))}.`); continue; }
    if (k !== 's' && x.z && !x.vb) {
      if (t.g_ !== 'F' && !(sb.pr && sb.pr !== 'you' && i === sb.r.b + 1) && !(plOnly(hd) && o && o.k === 'w' && 'DTMPR'.includes(o.g_)) || !sb.pr && x.s && end(T, i + 1) && T.length < 4) continue;
      A(i, i, x.z, sb.co ? `${co}c'est un pluriel : pas de -s au verbe.` : `Avec ${pn(sb.pr) || 'un pluriel'}, le verbe ne prend pas de -s : ${q(x.z)}.`); }
  }
  /* deuxième verbe du même sujet : closes at 7 and open at 9 */
  for (let i = 2; i < T.length - 1; i++) { const v2 = T[i + 1]; if (T[i].w !== 'and' || !isV(v2) || v2.x.cl || v2.x.nu > .3 || v2.x.d || end(T, i + 2) || 'NJV'.includes(v2.g_)) continue;
    const f = finites(T, 0, i); if (f.length !== 1) continue; const v = T[f[0]], sb = subj(S, f[0]); if (!(v.x.z && !v.x.vb) || !sb || sb.k !== 's' || T.slice(f[0], i).some((z, a) => z.w === 'to' && isV(T[f[0] + a + 1])) || T.slice(f[0], i).some(z => 'IG'.includes(z.g_))) continue;
    A(i + 1, i + 1, p3(v2.x.vb), 'Les deux verbes ont le même sujet : le deuxième prend aussi un -s.'); }
}

/* ---------- Temps et marqueurs ---------- */
let IRP_ = null; const IRP = () => IRP_ || (IRP_ = new Set(Object.keys(IRR).map(v => past(v)))); // found, fell, felt... : déjà au passé
function tenses(S) {
  const T = S.t, A = mkA(S, { cat: 'conj', rule: 'temps' }), cut = [];
  T.forEach((t, i) => { if (i > S.start && (W(T, i, 'but|because|so|if|when|while|although|that|who|which|then|where|how|what|why|before|until|as|after') && !end(T, i + 1) || t.w === ',' || t.w === 'and' && T[i + 1] && (PRON[T[i + 1].w] || 'FKBHX'.includes(T[i + 1].g_) || 'DE'.includes(T[i + 1].g_)) || t.k === 'p' && /^[-–—("“:;]$/.test(t.w))) cut.push(i); });
  const segs = []; let a0 = S.start; cut.concat(T.length).forEach(c => { if (c > a0) segs.push([a0, c]); a0 = c; });
  for (let i = 0; i < segs.length - 1; i++) if (!finites(T, segs[i][0], segs[i][1]).length && T[segs[i + 1][0]].w === ',') { segs[i + 1][0] = segs[i][0]; segs.splice(i--, 1); }
  for (const [a, b] of segs) {
    let pm = null;
    for (let i = a; i < b; i++) { const t = T[i], n = T[i + 1]; if (W(T, i - 1, 'since|from|than|until|till|by|before|like|as|of|about')) continue;
      if (t.w === 'yesterday' && !(n && n.poss)) pm = t.w; else if (t.w === 'last' && n && (/^(week|month|year|night|summer|winter|weekend|spring)$/.test(n.w) || n.x.day) && !W(T, i - 1, 'the|my|our') && !(T[i + 2] && T[i + 2].poss)) pm = 'last ' + n.d; else if (t.w === 'ago' && i > a + 1) pm = 'ago'; else if (t.w === 'in' && n && n.k === 'n' && /^(1[5-9]\d\d|20[01]\d|202[0-4])$/.test(n.w) && end(T, i + 2)) pm = 'in ' + n.w; }
    const f = finites(T, a, b); if (!f.length) continue; const i = f[0], v = T[i], x = v.x, sb = subj(S, i), lead = pm && q(cap(pm)), why = `${lead} parle du passé terminé : le verbe se met au passé.`;
    if (pm && sb) {
      const j = skipR(T, i + 1), m = T[j];
      if (/^(have|has)$/.test(v.w) && m && j < b && (m.x.p || m.w === 'been') && m.w !== 'got' && f.every(z => z === i || z === j)) { const neg = W(T, i + 1, 'not'), l = m.w === 'been' ? 'be' : m.x.p; if (l === 'be') { if (T[j + 1] && T[j + 1].x.g) continue; A(i, j, [beF(sb.k, 1), ...T.slice(i + 1, j)], why); } else A(i, j, neg ? ["didn't", l] : [...T.slice(i + 1, j), past(l)], `${lead} parle du passé terminé : on dit ${q(neg ? "didn't " + l : past(l))}, sans have.`); return tenses(S); }
      if (f.length > 1) continue;
      if (/^(am|is|are)$/.test(v.w)) { if (m && m.x.g && pm === 'ago' || T.slice(i + 1, b).some(z => (z.x.p || z.x.d) && z.w !== 'last' && !z.x.n && !(z.x.ju > .3)) || !isPerson(sb) && /^in/.test(pm)) continue; A(i, i, beF(sb.k, 1), why); return; }
      if (/^(do|does)$/.test(v.w)) { A(i, i, 'did', why); return; } if (/^(have|has)$/.test(v.w)) { A(i, i, 'had', why); return; }
      if ((v.g_ === 'F' || v.w === 'like') && (x.vb || x.z) && !x.d && !IRP().has(v.w) && (!x.cl || v.w === 'like')) { A(i, i, past(x.vb || x.z), why); return; }
    } else if (pm && (f.length === 1 || f.length === 2) && /^(do|does)$/.test(v.w) && S.q) { A(i, i, 'did', `${lead} parle du passé : la question se pose avec did.`); return; }
    /* depuis */
    if (!pm && sb && f.length === 1) {
      const si = T.findIndex((z, c) => c >= a && c < b && z.w === 'since'), fi = T.findIndex((z, c) => c >= a && c < b && z.w === 'for'), s1 = T[si + 1], f1 = T[fi + 1];
      const since = si > i && s1 && s1.k !== 'p' && (s1.x.day || s1.x.mon || isNum(s1) || W(T, si + 1, 'last|yesterday|this|then|the|my|birth|childhood')), un = fi > i && f1 && (isNum(f1) || W(T, fi + 1, 'a|many|several')) && T.slice(fi + 2, fi + 4).find(z => /^(years|year|months|month|weeks|days|time|hours)$/.test(z.w));
      if (since || un) {
        const l = x.be ? 'be' : x.hv ? 'have' : x.vb || x.z, hv = sb.k === 's' ? 'has' : 'have', wasS = !!un && T[fi].gr && T[fi].gr.ms.some(m => m.rule === 'since-for'), strong = since || wasS || l === 'know', wh = "L'action a commencé dans le passé et dure encore : have ou has + participe passé.";
        const live = sb.pr && /^(live|work|learn|study)$/.test(l) && un && /^years?$/.test(un.w); const j = skipR(T, i + 1), m = T[j];
        if (l && !W(T, i + 1, 'not') && !(x.d && !x.vb && !x.z) && (strong || live)) { const o = strong ? null : { sev: 'tip' };
          if (/^(am|is|are)$/.test(v.w)) { if (strong && !(m && m.x.p && !m.x.j)) { A(i, i, [hv, 'been'], wh, o); return; } }
          else if (/^(have|has)$/.test(v.w)) { if (strong && !(m && (m.x.p || m.x.be || 'RV'.includes(m.g_))) && !T.slice(i, b).some(z => z.x.p && !z.x.j && !z.x.n)) { A(i, i, [hv, 'had'], wh, o); return; } }
          else if (v.g_ === 'F' && !x.dv && !/^(did|was|were|had)$/.test(v.w)) { A(i, i, [hv, pp(l)], wh, o); return; } } }
      /* demain */
      if (T.slice(a, b).some(z => z.w === 'tomorrow')) { const g = 'Tomorrow parle du futur : on dit ' + q('will') + ' + verbe.'; if (v.g_ === 'F' && x.d && !x.vb && !x.cl) { A(i, i, ['will', x.d], g); return; } if (/^(was|were)$/.test(v.w) && sb.pr) { A(i, i, 'will be', g); return; } if (sb.pr && a === S.start && v.g_ === 'F' && /^(go|goes|see|visit|eat|buy|call)$/.test(v.w)) { A(i, i, ['will', x.vb || x.z], `Pour demain, on dit plutôt ${q('will')} + verbe, ou be going to.`, { sev: 'tip' }); return; } }
    }
  }
  const s = S.start, t0 = T[s]; if (!t0) return;
  /* if + will, when + will */
  if (/^(if|when)$/.test(t0.w) && !S.q) { const c = T.findIndex(z => z.w === ','), g = np(T, s + 1); if (g && c > 0 && g.b + 2 < c) { const j = g.b + 1, m = T[j + 1], l = m && (m.x.vb || m.w); if (T[j].w === 'will' && isV(m)) A(j, j + 1, l === 'be' ? beF(g.k) : g.k === 's' ? p3(l) : l, `Après ${t0.w}, on parle du futur avec le présent : pas de will.`, { rule: 'if-will' }); else if (t0.w === 'if' && T[j].w === 'would' && isV(m) && m.w !== 'like') A(j, j + 1, l === 'be' ? 'were' : past(l), 'Après if, pas de would : on met le passé.', { rule: 'if-would' }); } }
  if (/^(look|listen)$/.test(t0.w) && T[s + 1] && T[s + 1].w === ',') { const f = finites(T, s + 2), v = T[f[0]], sb = f.length === 1 && subj(S, f[0]); if (sb && v.x.z && end(T, f[0] + 1)) A(f[0], f[0], [beF(sb.k), ing(v.x.z)], "L'action se passe maintenant : be + verbe en -ing.", { rule: 'be-ing' }); }
  /* She is going to the dentist twice a year */
  if (T.some((z, i) => /^(once|twice)$/.test(z.w) && W(T, i + 1, 'a') || z.w === 'every' && i > 3 && W(T, i + 1, 'day|week|morning|year')) && !has(T, /^(now|this|currently|still|until|because|while)$/)) { const f = finites(T), i = f[0], m = T[i + 1]; if (f.length === 1 && /^(am|is|are)$/.test(T[i].w) && /^(going|working|playing|eating|drinking|reading|watching|visiting)$/.test(m && m.w)) { const sb = subj(S, i), l = m.x.g; if (sb && !(l === 'go' && W(T, i + 2, 'to') && isV(T[i + 3]))) A(i, i + 1, sb.k === 's' ? p3(l) : l, "C'est une habitude : présent simple, sans be ni -ing.", { rule: 'habitude' }); } }
}

/* ---------- Noms, articles, adjectifs, comparatifs ---------- */
const ADJO = set('red blue green yellow black white brown pink purple grey gray big small large little new old young good bad beautiful nice pretty ugly expensive cheap difficult easy interesting important long short high fast slow happy sad french english spanish german italian american british chinese funny friendly quiet noisy clean dirty heavy modern famous delicious comfortable dangerous useful strong tall fat thin rich poor hot cold warm lovely great fantastic amazing electric');
const isNoun = t => !!t && t.k === 'w' && (t.g_ === 'N' || isN(t) && !(t.x.vu > .3) && !(t.x.ju > .3));
function nouns(S) {
  const T = S.t, A = mkA(S, { cat: 'gram', rule: 'nom' });
  for (let i = 0; i < T.length; i++) {
    const t = T[i], w = t.w, n = T[i + 1], n2 = T[i + 2], p = T[i - 1], x = t.x; if (t.k === 'p') continue; const pw = p && p.k !== 'p' ? p.w : '', nw = n && n.k !== 'p' ? n.w : '', ng = nw ? n.g_ : '', st = i === S.start;
    const cl0 = st || p && (p.k === 'p' || /^(and|but|because|yes|no|so)$/.test(pw));
    if (x.s && !x.n && !x.vb && MASS0.has(x.s) && x.s !== w && (t.g_ === 'N' || !x.z)) { const pr = { many: 'much', these: 'this', those: 'that', few: 'little', several: 'some', two: 'some', three: 'some' }[pw], y = pr || (/^an?$/.test(pw) ? 'some' : null), why = `${q(x.s)} ne se compte pas en anglais : jamais de -s.`; let a = i, rep = [x.s]; if (y) { a = i - 1; rep = [y, x.s]; } A(a, i, rep, why, { rule: 'indenombrable' }); const v = T[i + 1]; if (v && /^(are|were)$/.test(v.w) && !y) A(i + 1, i + 1, v.w === 'are' ? 'is' : 'was', `${cap(x.s)} se conjugue comme it.`, { cat: 'conj', rule: 'accord' }); continue; }
    if (w === 'peoples' && !(p && p.w === 'the' && nw === 'of') && (st || p && (isNum(p) || /^(many|some|the|other|young|old|those|these|most|more|few)$/.test(pw)))) { A(i, i, 'people', `People est déjà un pluriel : pas de -s.`, { rule: 'pluriel' }); continue; }
    if (/s$/.test(w) && ADJO.has(w.slice(0, -1)) && p && /^(are|were)$/.test(pw) && end(T, i + 1) && plOnly(T[i - 2])) { A(i, i, w.slice(0, -1), `En anglais, l'adjectif ne change jamais : ${q(w.slice(0, -1))}, même au pluriel.`, { rule: 'adj-invariable' }); continue; }
    if (w === 'me' && /^(love|like|miss)$/.test(pw) && isN(n) && COUNT.has(nw) && end(T, i + 2)) { A(i, i, 'my', `Devant un nom, on utilise le possessif : ${q('my')}.`, { rule: 'possessif' }); continue; }
    if (x.who && isCap(t) && nw && COUNT.has(nw) && end(T, i + 2) && p && (p.x.be || p.g_ === 'P' || p.g_ === 'F')) { A(i, i, t.d + "'s", `Pour dire « de ${t.d} », on ajoute 's : ${q(t.d + "'s " + nw)}.`, { rule: 'possessif-s' }); continue; }
    if (OBJ[w] && p && /^(asked|told|gave|saw|met|helped|called|love|miss)$/.test(pw) && T[i - 2] && T[i - 2].k === 'w' && (end(T, i + 1) || /^(a|an|his|her|the|my|at|on|in|yesterday|for)$/.test(nw)) && w !== 'it' && w !== 'you') { A(i, i, OBJ[w], `Après un verbe, ${w === 'i' ? 'I' : w} devient ${q(OBJ[w])}.`, { rule: 'pronom' }); continue; }
    /* pronoms et possessifs */
    if (/^(she|he|they|i|me|we|you|him)$/.test(w) && nw && (nw === 'name' && cl0 && n2 && (n2.x.be || n2.g_ === 'E') || w === 'me' && COUNT.has(nw) && n2 && n2.x.be && cl0 || /^(she|he|they|we|him)$/.test(w) && COUNT.has(n.x.s || nw) && !n.x.vb && !n.x.z && pw && (p.x.hv || p.g_ === 'F' || p.g_ === 'P' && w !== 'him'))) { A(i, i, POSS[w], `Devant un nom, on utilise le possessif : ${q(POSS[w])}.`, { rule: 'possessif' }); continue; }
    if (/^(mine|yours|hers|ours|theirs)$/.test(w) && nw && COUNT.has(n.x.s || nw) && pw !== 'of') { const r = { mine: 'my', yours: 'your', hers: 'her', ours: 'our', theirs: 'their' }[w]; A(i, i, r, `Devant un nom, on utilise ${q(r)}. ${cap(w)} s'emploie tout seul.`, { rule: 'possessif' }); continue; }
    if (w === 'the' && /^(my|your|his|our|their|its)$/.test(nw) && !end(T, i + 2)) { A(i, i + 1, n, `On ne met pas the devant ${nw}.`, { rule: 'article-trop' }); continue; }
    if (OBJ[w] && (/^(with|for|to|from|at|about|of|without)$/.test(pw) || /^(love|loves|help|helps|see|call|excuse|tell|give)$/.test(pw)) && (end(T, i + 1) || /^(and|at|on|in|every|today)$/.test(nw)) && !(w === 'i' && nw === 'and' && 0)) { A(i, i, OBJ[w], `Après un verbe ou une préposition, ${w === 'i' ? 'I' : w} devient ${q(OBJ[w])}.`, { rule: 'pronom' }); continue; }
    if (/^(him|her|them|me|us)$/.test(w) && nw && cl0 && (/^(is|are|am|was|were|has)$/.test(nw) || n.x.z && !n.x.s)) { const r = { him: 'he', her: 'she', them: 'they', me: 'I', us: 'we' }[w]; A(i, i, r, `Devant le verbe, on utilise ${q(r)}, pas ${w}.`, { rule: 'pronom' }); continue; }
    if (/^(have|has|take|love|like)$/.test(pw) && w === 'they' && isN(n)) { A(i, i, 'their', `Devant un nom, on utilise le possessif : ${q('their')}.`, { rule: 'possessif' }); continue; }
    /* a / an */
    if (/^(a|an)$/.test(w) && nw && t.g_ === 'D') {
      const g = np(T, i), h = g && g.head, af = g && T[g.b + 1], compound = af && af.k === 'w' && 'NEJ'.includes(af.g_);
      if (h && (g.b === i + 1 || g.b === i + 2 && isJ(T[i + 1]) && !isNum(T[i + 1])) && h.x.s && !h.x.n && h.x.s !== h.w && !h.x.pt && !h.x.vb && !compound && !h.x.unk && !/^(works|gas|hundred|thousand)$/.test(h.w)) { A(g.b, g.b, h.x.s, `Après a ou an, le nom est au singulier : ${q(h.x.s)}.`, { rule: 'pluriel' }); i--; continue; }
      if (h && MASS0.has(h.w) && !/^(knowledge|accommodation|rice|butter)$/.test(h.w) && g.b - i <= 2 && !compound && !(af && af.glue && af.k === 'w') && !/^(lot|bit)$/.test(nw)) { A(i, i, 'some', `${q(cap(h.w))} ne se compte pas en anglais : pas de ${w} devant. On dit ${q('some ' + h.w)}.`, { rule: 'indenombrable' }); continue; }
      const word = n.k === 'n' || /^[A-Z]{2,}$/.test(n.d) ? n.d : nw; if (word.length === 1 || n.x.unk && /^(u|h|eu|o)/.test(nw) && word === nw || /^(historic|historical|hotel|herb|sop|or)$/i.test(word)) continue;
      const v = VOWEL(word); if (v !== (w === 'an')) A(i, i, v ? 'an' : 'a', `Devant un son de ${v ? 'voyelle' : 'consonne'} (${n.d}), on met ${q(v ? 'an' : 'a')}.`, { rule: 'a-an' }); continue;
    }
    /* nombre, many, these + nom au singulier */
    const plq = NUMW[w] || t.k === 'n' && /^\d{1,3}$/.test(w) && +w > 1 || /^(many|several|these|those|both|few)$/.test(w);
    if (w === 'peoples' && 0) continue;
    if (plq && nw && !(isNum(t) && p && p.k === 'w' && p.g_ === 'N' && !p.x.s) && !(isNum(t) && /^(at|by|page|chapter|unit|room|level|platform|step|line|zone|number|half|past|to|and)$/.test(pw) && !nTIME(T, i + 1) && !(pw === 'and' && !isNum(T[i - 2] || t)) && !(pw === 'to' && !/^(past|to)$/.test(nw)))) {
      let j = i + 1; while (T[j] && T[j].k === 'w' && isJ(T[j]) && isNoun(T[j + 1])) j++; const h = T[j], y = h && h.x, f = T[j + 1];
      const lone = !f || f.k === 'p' && f.w !== '-' || f.k === 'w' && !(f.g_ === 'N' || f.g_ === 'E' || f.x.unk || f.x.nat || f.poss || (f.x.n || f.x.s) && !/^(work|works|help|need|live|like|want|cost|costs)$/.test(f.w));
      if (h && h.k === 'w' && lone && /^(many|few|several)$/.test(w) && j === i + 1 && MASS0.has(h.w)) { const r = { many: 'much', few: 'little', several: 'some' }[w]; A(i, i, r, `${q(cap(h.w))} ne se compte pas : on dit ${q(r + ' ' + h.w)}.`, { rule: 'much-many' }); continue; }
      if (h && h.k === 'w' && lone && y.n === h.w && !y.s && !y.hy && y.nu > .3 && h.g_ !== 'G' && !NUMW[h.w] && (!(y.ju > .5) || COUNT.has(h.w)) && !MASS.has(h.w) && !/^(o'clock|per|percent|million|billion|dozen|half|past|quarter|times|pair|bar|kg|km|cm|mm|ml|mg|uk|gas|left|chance|way|point|zero|number|oh|person)$/.test(h.w) && (y.vu > .3 ? COUNT.has(h.w) || UNITS.has(h.w) || /^(friend|visit|question|answer)$/.test(h.w) : true) && !W(T, i - 1, 'first|last|next')) { const f2 = plur(h.w); A(j, j, f2, `${/^th/.test(w) && !NUMW[w] ? `Après ${w}, le nom est au pluriel` : 'Il y en a plusieurs : le nom se met au pluriel'}, ${q(f2)}.`, { rule: 'pluriel' }); continue; }
    }
    if (w === 'much' && ng === 'N' && plOnly(n) && !n.x.vb && !/^(times|news|maths)$/.test(nw) && !/^(very|thanks|pretty)$/.test(pw)) { A(i, i, 'many', `Pour des choses qu'on compte, on dit ${q('many')}. Much va avec ce qui ne se compte pas.`, { rule: 'much-many' }); continue; }
    if (w === 'of' && /^(lot|lots|couple|one|two|three|few|many)$/.test(pw)) { const g = np(T, i + 1), h = g && g.head; if (h && h.x.n === h.w && !h.x.s && (COUNT.has(h.w) || h.w === 'friend') && !isN(T[g.b + 1]) && (/^(lot|lots|couple)$/.test(pw) ? !g.det : g.det)) { const f = plur(h.w); A(g.b, g.b, f, `Il y en a plusieurs : le nom se met au pluriel, ${q(f)}.`, { rule: 'pluriel' }); continue; } }
    if (/^(every|each)$/.test(w) && nw && n.x.s && !n.x.n && n.x.s !== nw && !n.x.pt && n.x.nu > .3 && ng === 'N') { A(i + 1, i + 1, n.x.s, `Après ${w}, le nom reste au singulier : ${q(w + ' ' + n.x.s)}.`, { rule: 'every' }); continue; }
    if (w === 'all' && nw === 'the' && W(T, i + 2, 'days|weeks|mornings|years|months')) { A(i, i + 2, ['every', n2.x.s], `« Tous les jours » se dit ${q('every day')}.`, { rule: 'every' }); continue; }
    if (w === 'this' && nw && t.g_ !== 'W' && (nw === 'people' || plOnly(n) && (!n.x.z || COUNT.has(n.x.s) && W(T, i + 2, 'are|were|have')) && !n.x.pt) || w === 'this' && nw === 'are' && st && n2) { A(i, i, 'these', `Pour plusieurs choses ou personnes, this devient ${q('these')}.`, { rule: 'this-these' }); continue; }
    if (w === 'these' && nw === 'is') { const g = np(T, i + 2); if (g && g.k === 's') A(i, i, 'this', `Pour une seule chose, on dit ${q('this is')}.`, { rule: 'this-these' }); else A(i + 1, i + 1, 'are', `These est un pluriel : ${q('these are')}.`, { cat: 'conj', rule: 'accord' }); continue; }
    /* adjectif au pluriel */
    if (x.s && ADJO.has(x.s) && x.s !== w && !x.vb && nw && (isN(n) && n.x.s || isJ(n) && n2 && n2.x.s) && !/^(trains?|lifts?)$/.test(nw)) { A(i, i, x.s, `En anglais, l'adjectif ne change jamais : ${q(x.s)}, même au pluriel.`, { rule: 'adj-invariable' }); continue; }
    if (w === 'news' && p && p.x.be && plOnly(T[i - 2]) && end(T, i + 1)) { A(i, i, 'new', `L'adjectif ne prend jamais de -s : ${q('new')}.`, { rule: 'adj-invariable' }); continue; }
    if (w === 'others' && isNoun(n) && n.x.s) { A(i, i, 'other', 'Devant un nom, other ne prend pas de -s.', { rule: 'adj-invariable' }); continue; }
    /* car red → red car */
    if (isN(t) && t.g_ === 'N' && nw && ADJO.has(nw) && n.x.j && !UNITS.has(w) && !UNITS.has(x.s) && !/^(bit|little|lot|something|anything|nothing|while|way|day|kind|time)$/.test(w)) {
      let a = i; while (a > 0 && T[a - 1].k === 'w' && 'JN'.includes(T[a - 1].g_)) a--; const d = T[a - 1], af = T[i + 2], why = `L'adjectif se place avant le nom : ${q(nw + ' ' + w)}.`;
      const res = T.slice(0, i).some(z => /^(make|makes|made|making|keep|keeps|kept|find|found|paint|painted|leave|left|get|think|consider|turn|dye|serve|served|drink|eat)$/.test(z.w)) || S.q && /^(is|are|was|were)$/.test(T[S.start].w);
      if (d && d.k === 'w' && !res && !(af && af.k === 'w' && !(af.w === 'and' && T[i + 3] && PRON[T[i + 3].w]) && (/^(and|than|ago|enough|before|after)$/.test(af.w) || 'NEJ'.includes(af.g_)))) {
        if (/^an?$/.test(d.w) && x.n || end(T, i + 2) && x.s && /^(two|three|four|some|many|have|has|like|likes|buy)$/.test(d.w) || x.n && d.g_ === 'D' && a - 1 === S.start && af && /^(is|are|was|has|costs)$/.test(af.w)) { A(i, i + 1, [n, t], why, { rule: 'ordre-adj' }); if (/^an?$/.test(d.w)) i = Math.max(-1, a - 2); continue; } }
    }
    /* comparatifs */
    if (/^(more|most)$/.test(w) && nw && (n.x.cmp && w === 'more' || n.x.sup && w === 'most')) { A(i, i + 1, n, `${q(cap(nw))} contient déjà l'idée de « ${w === 'more' ? 'plus' : 'le plus'} » : pas de ${w} devant.`, { rule: 'comparatif' }); continue; }
    if (/^(more|most)$/.test(w) && isJ(n) && (/^(good|bad)$/.test(nw) || short1(nw) || /^(easy|happy|heavy|early|dirty|pretty|funny|noisy|busy|dry|healthy|lucky|ugly|simple)$/.test(nw)) && !n.x.p && !n.x.nat && canEr(nw) && !/^(quiet|real|clear|true|right|wrong|fun|like|just|tired|bored|strict|fair|ill|sure|wet|proud|calm|free|fresh|open|live|vague|harsh|keen)$/.test(nw) && (w === 'most' ? /^(the|my)$/.test(pw) : (end(T, i + 2) || W(T, i + 2, 'than|that|and|but|for|to|in|now|today|here|with')) && !NUMW[pw])) { const f = er(nw, w === 'more' ? 'er' : 'est'); A(i, i + 1, f, CMPI[nw] ? `${cap(nw)} est irrégulier : on dit ${q(f)}.` : `C'est un adjectif court : on ajoute ${w === 'more' ? '-er' : '-est'}, sans ${w}.`, { rule: 'comparatif' }); i--; continue; }
    if ((x.cmp && w !== 'later' && t.g_ !== 'N' || /^(more|less)$/.test(pw) && isJ(t)) && nw === 'that' && n2 && n2.k === 'w' && (W(T, i + 2, 'me|the|my|you|him|her|his|your|this|a|before|yours|mine|yesterday|us') || n2.g_ === 'E') && !finites(T, i + 2).length) { A(i + 1, i + 1, 'than', `Pour comparer, on utilise ${q('than')}.`, { rule: 'than' }); continue; }
    if (isJ(t) && short1(w) && !x.cmp && nw === 'than' && !/^(more|less|as|other|different|rather)$/.test(pw)) { A(i, i, er(w, 'er'), `Pour comparer, ${w} devient ${q(er(w, 'er'))}.`, { rule: 'comparatif' }); continue; }
    /* article oublié : I am student, I have car, I work in factory */
    if (x.n === w && !x.s && !x.cmp && !/er$/.test(w) | !X.get(w.replace(/er$/, '')) | !((X.get(w.replace(/er$/, '')) || {}).ju > .3) && pw && (end(T, i + 1) || W(T, i + 1, 'and|in|at|but|for|from|because|now|with|on')) && !(n && n.w === '-')) {
      const adj = isJ(p) && p.g_ !== 'N' && !p.x.cl, bi = adj ? i - 2 : i - 1; let v = bi; if (W(T, v, 'very|not|also|really|still|already|only')) v--; const vt = T[v], hd = adj ? p : t, art = VOWEL(hd.w) ? 'an' : 'a', full = art + ' ' + (adj ? pw + ' ' : '') + w;
      if (vt && vt.k === 'w' && (!adj || ADJO.has(pw) || p.x.nat)) {
        const add = why => A(bi + 1, bi + 1, [art, T[bi + 1]], `${why} : ${q(full)}.`, { rule: 'article-manque' });
        if (vt.x.be && (JOBS.has(w) || COUNT.has(w) && adj)) { const sb = subj(S, v); if (sb && sb.k !== 'p' && sb.k !== 'u' && !sb.co || vt.w === 'be' && JOBS.has(w)) { add(JOBS.has(w) ? 'Un métier ou un statut prend un article en anglais' : "Un nom au singulier a besoin d'un article"); continue; } }
        if (S.q && JOBS.has(w) && /^(are|is)$/.test(T[S.start].w) && PRON[vt.w] && v === S.start + 1) { add('Un métier ou un statut prend un article en anglais'); continue; }
        if (COUNT.has(w) && !/^(party|holiday|shower|toilet|sport|page|exam|test|plane|bus|train|bed|school|church|interview|farm)$/.test(w) && (vt.x.hv || /^(want|wants|need|needs|buy|bought|see|saw|wanted|got)$/.test(vt.w)) && vt.g_ !== 'N' && (subj(S, v) || W(T, v - 1, 'have|has|to|you|i') || T[v - 1] && 'KX'.includes(T[backR(T, v - 1)].g_))) { add("Un nom au singulier a besoin d'un petit mot devant"); continue; }
        if (!adj && PLACES.has(w) && /^(in|to|at)$/.test(pw) && W(T, i - 2, 'work|works|live|lives|go|goes|went|working|worked|going|am|is|eat')) { add("Un nom au singulier a besoin d'un petit mot devant"); continue; } } }
    /* the en trop */
    if (w === 'the' && nw) {
      const e2 = end(T, i + 2) || !isN(n2) && !'NEJ'.includes(n2.g_), pl = p && p.k === 'w' ? vlem(p) || pw : '', D = why => A(i, i + 1, n, why, { rule: 'article-trop' });
      if (/^(breakfast|lunch|dinner)$/.test(nw) && (/^(have|eat|make|cook|prepare|take)$/.test(pl) || pw === 'at') && (end(T, i + 2) || W(T, i + 2, 'at|with|in|and|together|every|before|then|for|because|on'))) { D(`Pas de the devant les repas : ${q('have ' + nw)}.`); continue; }
      if (SPORTS.has(nw) && pl === 'play' && e2) { D(`Pas de the devant un sport : ${q('play ' + nw)}.`); continue; }
      if (LANGS.has(nw) && /^(speak|learn|study|teach|understand)$/.test(pl) && e2) { D(`Pas de the devant une langue : ${q(n.d)}.`); continue; }
      if (PLACEN(n) && isCap(n) && e2 && !W(T, i + 2, 'of|that|i|we|you')) { D(`Pas de the devant un nom de ville ou de pays : ${q(n.d)}.`); continue; } }
    if (/^(in|to|from|visit)$/.test(w) && nw && (/^(usa|uk|netherlands|philippines)$/.test(nw) && !isN(n2) || nw === 'united' && W(T, i + 2, 'states|kingdom') && isCap(n) && !isN(T[i + 3]))) { A(i, i, [t, 'the'], 'Quelques pays prennent the : the UK, the USA, the Netherlands.', { rule: 'article-manque' }); continue; }
    if (w === 'of' && nw && n.x.who && isCap(n) && end(T, i + 2) && p && COUNT.has(pw) && W(T, i - 2, 'the') && !/^(picture|photo|map|friend|story|city|film|song|video|book|street)$/.test(pw)) { A(i - 2, i + 1, [n.d + "'s", p], `Pour dire « de Tom », on met le nom en premier + 's : ${q(n.d + "'s " + pw)}.`, { rule: 'possessif-s' }); continue; }
    if (x.hy && /^(\d+|one|two|three|four|five|six|seven|eight|nine|ten)-(hours|years|days|weeks|months|minutes|metres|stars)$/.test(w) && isNoun(n)) { A(i, i, w.slice(0, -1), `Devant un nom, l'unité ne prend pas de -s : ${q(w.slice(0, -1))}.`, { rule: 'adj-compose' }); continue; }
    if (w === 'high' && pw === 'the' && nw === 'of') { A(i, i, 'height', `High est l'adjectif (haut). Le nom, c'est ${q('height')} (la hauteur).`, { cat: 'voc', rule: 'height' }); continue; }
    if (w === 'who' && 'FBHK'.includes(ng || '.') && /^(machine|pump|book|film|car|house|company|tank|computer|phone|valve|robot|table|thing|product|shop|app|website|word|song|game|bus|train|factory)s?$/.test(pw)) { A(i, i, 'which', `Who est pour les personnes. Pour une chose, on dit ${q('which')} ou that.`, { rule: 'who-which' }); continue; }
    if (w === 'good' && end(T, i + 1) && p && (W(T, i - 1, 'drive|drives|sing|sings|cook|cooks|swim|swims|sleep|sleeps|dances|slept') && p.g_ !== 'N' || (LANGS.has(pw) || SPORTS.has(pw)) && W(T, i - 2, 'speak|speaks|play|plays|understand'))) { A(i, i, 'well', `Pour dire comment on fait quelque chose, good devient ${q('well')}.`, { rule: 'good-well' }); continue; }
  }
}
/* Place des adverbes, ordre sujet + verbe + objet */
function order(S) {
  const T = S.t, A = mkA(S, { cat: 'gram', rule: 'ordre' });
  for (let i = 1; i < T.length; i++) {
    const t = T[i], n = T[i + 1], p = T[i - 1]; if (t.k !== 'w' || p.k !== 'w') continue;
    if (/^(always|never|usually)$/.test(t.w) && p.g_ === 'F' && !p.x.cl && n && n.k === 'w' && 'DTNEPGJL'.includes(n.g_) && !W(T, i + 1, 'on|because|as') && subj(S, i - 1)) { A(i - 1, i, [t, p], `${cap(t.w)} se place avant le verbe : ${q(t.w + ' ' + p.w)}.`, { rule: 'ordre-adverbe' }); continue; }
    if (/^(love|like|eat|drink|want|play|speak)$/.test(t.w) && end(T, i + 1) && i === S.start + 2 && W(T, S.start, 'i|we|they|you') && isN(p) && !(isV(p) && !MASS.has(p.w))) { A(i - 1, i, [t, p], "L'ordre anglais : personne + verbe + chose.", { rule: 'ordre-svo' }); }
  }
}
/* Prépositions de temps et de lieu */
function preps(S) {
  const T = S.t, A = mkA(S, { cat: 'gram', rule: 'prep-temps' });
  for (let i = 0; i < T.length; i++) {
    const t = T[i], w = t.w, n = T[i + 1], n2 = T[i + 2], p = T[i - 1]; if (!/^(at|in|on|to)$/.test(w) || !n || n.k === 'p') continue; const e2 = end(T, i + 2);
    if (w !== 'to') {
      if ((n.x.day || n.x.days) && w !== 'on' && (e2 || !isN(n2) || W(T, i + 2, 'morning|afternoon|evening|night|mornings|evenings'))) { A(i, i, 'on', `Devant un jour, on dit ${q('on')} : on Monday.`); continue; }
      if (n.x.mon && isCap(n) && w !== 'in' && (e2 || !isNum(n2) && !isN(n2) && n2.w !== 'the') && !W(T, i - 1, 'depend|depends|based|focus')) { A(i, i, 'in', `Devant un mois, on dit ${q('in')} : in July.`); continue; }
      if (n.x.mon && w === 'in' && n2 && /^\d{1,2}(st|nd|rd|th)?$/.test(n2.w)) { A(i, i, 'on', `Avec une date précise, on dit ${q('on')}.`); continue; }
      if (n.k === 'n' && /^(1[89]|20)\d\d$/.test(n.w) && w !== 'in' && e2 && T.length < 12 && !has(T, /^(euros?|pounds?|price)$/)) { A(i, i, 'in', `Devant une année, on dit ${q('in')}.`); continue; }
      if (w !== 'at' && (n.k === 'n' && /^\d{1,2}(am|pm|:\d\d)$/.test(n.w) || (n.k === 'n' && +n.w < 25 || NUMW[n.w] < 13 || n.w === 'one') && W(T, i + 2, "o'clock|am|pm"))) { A(i, i, 'at', `Devant une heure, on dit ${q('at')} : at six o'clock.`); continue; }
      if (w !== 'at' && /^(noon|midnight)$/.test(n.w)) { A(i, i, 'at', `On dit ${q('at ' + n.w)}.`); continue; }
      if (n.w === 'the' && W(T, i + 2, 'morning|afternoon|evening') && (w === 'at' && !W(T, i + 3, 'of') && !isN(T[i + 3]) || w === 'on' && end(T, i + 3))) { A(i, i, 'in', `On dit ${q('in the ' + n2.w)}.`); continue; }
      if (w === 'in' && n.w === 'the' && W(T, i + 2, 'weekend') && !isN(T[i + 3])) { A(i, i, 'at', `On dit ${q('at the weekend')} (ou on the weekend).`); continue; }
    }
    const pl = p && p.k === 'w' && p.g_ !== 'N' ? vlem(p) : null, L = PLACEN(n);
    if (pl === 'go' && (w === 'in' && L || w === 'at' && (L || /^(work|school)$/.test(n.w) && e2 || n.w === 'the' && W(T, i + 2, 'cinema|beach|restaurant|supermarket|school|gym|station|park|shop|hospital|bank|airport|doctor|office|museum|market|theatre')))) A(i, i, 'to', `Avec go, on indique la direction avec ${q('to')}.`, { rule: 'prep-lieu' });
    else if (pl === 'live' && w !== 'in' && L) A(i, i, 'in', `Pour une ville ou un pays, on dit ${q('live in')}.`, { rule: 'prep-lieu' });
  }
}
/* his / her, he / she quand la personne est claire */
function gender(SS) {
  const gen = t => t.k === 'w' && (t.x.who || (FEM.has(t.w) ? 'f' : MASC.has(t.w) ? 'm' : null)); let who = null; const ctxP = ctxQ(/\b(he|she|his|her|they)\b/);
  SS.forEach(S => {
    let T = S.t; const s = S.start, A = (i, r, f) => fix(S, i, i, [r], { cat: 'gram', rule: 'his-her', why: `Tu parles d'${f ? 'une femme' : 'un homme'} : on dit ${q(r)}.` }), t0 = T[s], f = who === 'f';
    if (who && t0 && !ctxP && T[s + 1]) { if (/^(his|her)$/.test(t0.w) && T[s + 1].w === 'name' && (t0.w === 'his') === f) A(s, f ? 'her' : 'his', f); else if (/^(he|she)$/.test(t0.w) && (t0.w === 'he') === f && !T.some(gen)) A(s, f ? 'she' : 'he', f); else if (who === 'pl' && /^(he|she)$/.test(t0.w) && W(T, s + 1, 'are')) fix(S, s, s, ['they'], { cat: 'gram', rule: 'they', why: `Pour plusieurs personnes, on dit ${q('they')}.` }); }
    T = S.t; const ps = T.filter((t, i) => gen(t) && !(T[i + 1] && T[i + 1].poss)), other = T.some(z => z.x.unk && isCap(z) || /^(he|she|friends?|colleague|cousin|boss|neighbour|child|baby|teacher|doctor|manager)$/.test(z.w) || PRON[z.w] && !/^(i|it|you)$/.test(z.w));
    const atStart = ps[0] && (T[s] === ps[0] || T[s + 1] === ps[0] || /^(this|that)$/.test(T[s].w) || T[s].w === 'i' && T[s + 1] && T[s + 1].x.hv);
    if (ps.length === 1 && !other && atStart) who = gen(ps[0]); else if (ps.length === 2 && T[s] === ps[0] && W(T, s + 1, 'and') && T[s + 2] === ps[1]) who = 'pl'; else if (ps.length || other) who = null;
    T.forEach((t, i) => { const her = t.w === 'his' && W(T, i + 1, 'husband|boyfriend'), his = t.w === 'her' && W(T, i + 1, 'wife|girlfriend'); if (!her && !his) return; const b = T.slice(0, i), g = her ? 'f' : 'm', anti = her ? /^(he|him|his)$/ : /^(she|her)$/; const a = b.find(z => z.w === (her ? 'she' : 'he') || gen(z)); if (a && (gen(a) || g) === g && !b.some(z => anti.test(z.w) || gen(z) && gen(z) !== g)) fix(S, i, i, [her ? 'her' : 'his'], { cat: 'gram', rule: 'his-her', why: `Le possessif dépend de la personne qui possède : pour ${her ? 'une femme' : 'un homme'}, on dit ${q(her ? 'her' : 'his')}.` }); });
  });
}
/* Ponctuation et majuscule de début : conseils seulement */
function punct(S) {
  const T = S.t, s = S.start, t0 = T[s], last = T[T.length - 1], word = i => { while (i > 0 && T[i - 1].wid === T[i].wid) i--; return i; };
  const mark = (a, b, m) => { if (T.slice(a, b + 1).every(z => !z.gr)) { const g = { s: T[a].s, e: Math.max(...T.slice(a, b + 1).map(z => z.e || 0)), ms: [Object.assign({ cat: 'punct', sev: 'tip' }, m)] }; for (let k = a; k <= b; k++) T[k].gr = g; } };
  if (t0 && t0.k === 'w' && !isCap(t0)) { let e = s; while (T[e + 1] && T[e + 1].wid === t0.wid) e++; if (!t0.gr) mark(s, e, { cat: 'orth', rule: 'maj-debut', why: 'Une phrase commence par une majuscule.' }); t0.d = cap(t0.d); }
  T.forEach((t, i) => { if (i && t.k === 'p' && /^[?!]$/.test(t.w) && t.sp && T[i - 1].k !== 'p') mark(word(i - 1), i, { rule: 'espace', why: `En anglais, pas d'espace avant ${t.w === '?' ? "le point d'interrogation" : "le point d'exclamation"}.` }); });
  if (S.isQ && !S.q && last) { const m = { rule: 'question-mark', why: "Une question se termine par un point d'interrogation." }; if (last.w === '.') { mark(T.length - 1, T.length - 1, m); last.d = '?'; } else if (last.k !== 'p' && !last.gr) { const a = word(T.length - 1); T.push({ w: '?', d: '?', k: 'p', glue: true, wid: ++WID, x: { c: {}, known: 1 }, g_: '.' }); mark(a, T.length - 1, m); } }
}
/* ---------- La phrase est-elle entièrement vérifiée ? ----------
   On ne répond oui que si CHAQUE morceau correspond à un modèle simple et connu. Sinon : « je ne peux pas tout vérifier ». */
const VN = { // verbe → compléments admis : n objet, g -ing, I to + verbe, j adjectif, 0 rien
  like: 'ngI', love: 'ngI', hate: 'ng', enjoy: 'ng', prefer: 'ngI', want: 'nI', need: 'nI', eat: 'n0', drink: 'n0', read: 'n0', watch: 'n', see: 'n', buy: 'n', visit: 'n', help: 'n0', know: 'n0', understand: 'n0', live: '0', work: '0', sleep: '0', walk: '0', swim: '0', run: '0', play: 's0', speak: 'l0', learn: 'l', study: 'l0', cook: 'n0', open: 'n0', close: 'n0', go: '0', come: '0', arrive: '0', start: '0', finish: '0', agree: '0', travel: '0', feel: 'j', call: 'n', meet: 'n', wear: 'n', clean: 'n', wash: 'n', find: 'n', lose: 'n', use: 'n', cost: 'm', hope: '0', stop: 'n0', take: 't', make: 'k', do: 'd', have: 'n' };
const VX = { t: /^(bus|train|taxi|shower|photo|photos|break|plane|tram|coffee|tea|picture|pictures)$/, k: /^(cake|cakes|mistake|mistakes|dinner|breakfast|lunch|coffee|tea|noise|decision|soap|bread)$/, d: /^(homework|sport|housework|judo|yoga|exercise|exercises|shopping|dishes)$/ };
const FOOD = /^(coffee|tea|water|juice|milk|wine|beer|soup|beer|lemonade)$/;
const okNP = (T, g) => {
  if (g.pr || g.ob) return true; if (g.u) return /^(everyone|everybody|someone|nobody|something|nothing)$/.test(g.u); if (g.dem) return /^(this|that|these|those)$/.test(g.dem);
  let adj = 0, n = 0; for (let i = g.a; i <= g.b; i++) { const t = T[i]; if (t.k !== 'w' && t.k !== 'n' || !t.x.known && !(t.g_ === 'E' && isCap(t)) || t.hy) return false; if (t.g_ === 'J') { adj++; if (!ADJO.has(t.w) && !t.x.nat && !/^(best|favourite|next|last|first|same|free|older|younger|hot|cold|black|white|busy|empty|full)$/.test(t.w)) return false; } if ('NE'.includes(t.g_)) n++; if ('VGR'.includes(t.g_)) return false; if (t.poss && !T[i - 1].x.who && !PERS.has(T[i - 1].w)) return false; }
  if (!g.head || adj > 1 || n > 1 && !T.slice(g.a, g.b + 1).some(t => t.poss)) return false; const h = g.head;
  if (g.nm || h.k === 'n') return !g.det || !!(h.x.n || h.x.s); if (g.num && !g.det && h.x.n && !h.x.s && !(g.num.w === 'one' || /^(some|any|no|much|little)$/.test(g.num.w))) return false;
  if (MASS0.has(h.w) || MASS.has(h.w)) return !(g.det && /^an?$/.test(g.det.w)); if (g.det && g.det.w === 'the' && PERS.has(h.x.s) && adj) return false; if (plOnly(h) || h.w === 'people') return !(g.det && /^(an?|this|that)$/.test(g.det.w)); return !!(g.det || g.num) && COUNT.has(h.w) || !!(g.det || g.num) && h.x.n === h.w && h.x.r < 2;
};
const HOMEY = /^(home|school|work|university|college|night|noon|midnight)$/, WHEN = /^(every|this|last|next)$/, SMALLT = /^(today|tomorrow|yesterday|tonight|now|here|there|too|together|well|always|home|often|sometimes|alone|later|soon|early|late)$/;
const PADJ = set('happy sad tired hungry thirsty cold hot sick ill busy free ready late early sorry fine ok okay well great good bad nice tall short young old new big small beautiful expensive cheap easy difficult interesting boring bored interested funny friendly quiet noisy clean dirty delicious open closed red blue green white black yellow brown french english german spanish italian american british married single nervous scared afraid angry worried excited lucky important dangerous useful slow fast right wrong true far near empty full heavy long famous kind strong wonderful perfect lovely warm born different safe sunny cloudy windy rainy');
/* complément de lieu ou de temps commençant en i : indice suivant, ou -1 */
function okPP(T, i, live) {
  const t = T[i], n = T[i + 1]; if (!t || t.k === 'p') return -1; if (WHEN.test(t.w) && n && (n.x.day || /^(day|week|month|year|morning|evening|afternoon|night|weekend|summer|winter)$/.test(n.w)) && !(t.w === 'this' && n.w === 'day') && !(t.w === 'last' && /^(morning|evening|afternoon|day)$/.test(n.w))) return i + 2;
  if (SMALLT.test(t.w)) return i + 1; if (!n || n.k === 'p') return -1; const g = np(T, i + 1), e = g ? g.b + 1 : i + 2, h = g && g.head, hw = h && h.w;
  switch (t.w) {
    case 'at': if (HOMEY.test(n.w)) return i + 2; if (isNum(n)) return W(T, i + 2, "o'clock|am|pm") ? i + 3 : i + 2; return n.w === 'the' && T[i + 2] && (PLACES.has(T[i + 2].w) || /^(weekend|station|airport|cinema|party|door|gym|bank)$/.test(T[i + 2].w)) ? i + 3 : -1;
    case 'on': return n.x.day || n.x.days ? (W(T, i + 2, 'morning|afternoon|evening|night') ? i + 3 : i + 2) : n.w === 'holiday' || n.w === 'foot' ? i + 2 : n.w === 'the' && W(T, i + 2, 'table|left|right|phone|bus|train|wall|floor') ? i + 3 : -1;
    case 'in': return n.x.mon || PLACEN(n) || n.k === 'n' && n.w.length === 4 ? i + 2 : n.w === 'the' && W(T, i + 2, 'morning|afternoon|evening|kitchen|garden|street|park|mountains|country|house|car|box|bag|fridge') ? i + 3 : g && g.det && h && PLACES.has(hw) && okNP(T, g) || h && /^(town|city|bag|bedroom|room|summer|winter|spring|autumn|english|french)$/.test(hw) && okNP(T, g) || W(T, i + 1, 'english|french|summer|winter|spring|autumn|town') ? e : -1;
    case 'to': return live !== 'go' ? -1 : PLACEN(n) || /^(school|work|bed)$/.test(n.w) ? i + 2 : g && g.det && h && (PLACES.has(hw) || /^(cinema|beach|park|gym|station|airport|market|doctor|dentist|theatre|swimming|party|pool|hospital)$/.test(hw)) && okNP(T, g) ? e : -1;
    case 'from': return PLACEN(n) || isNum(n) && W(T, i + 2, 'to') && isNum(T[i + 3]) ? (PLACEN(n) ? i + 2 : i + 4) : -1;
    case 'with': case 'for': return g && (g.ob || h && (PERS.has(h.x.s || hw) || g.nm && h.x.who)) && okNP(T, g) ? e : t.w === 'for' && g && g.num && TIMEU.has(h && (h.x.s || h.w)) ? e : -1;
    case 'by': return W(T, i + 1, 'bus|car|train|bike|plane|boat|taxi|tram') ? i + 2 : -1;
    case 'near': return g && g.det && okNP(T, g) ? e : -1;
  } return -1;
}
function okTail(T, i, end_, lem) { let n = 0; const mv = /^(go|come|walk|travel|run)$/.test(lem) ? 'go' : ''; while (i < end_) { const j = okPP(T, i, mv); if (j < 0 || ++n > 3) return false; i = j; } return true; }
/* suite d'un verbe à la base ou conjugué */
function okVP(T, i, e, lem) {
  if (lem === 'listen') { if (i >= e) return true; if (!W(T, i, 'to')) return false; const g = np(T, i + 1); return !!g && (!!g.ob || W(T, i + 1, 'music|it') || W(T, i + 2, 'radio|teacher') && W(T, i + 1, 'the')) && okTail(T, g.b + 1, e, ''); }
  if (/^(get|wake)$/.test(lem) && W(T, i, 'up')) return okTail(T, i + 1, e, ''); if (lem === 'go' && W(T, i, 'swimming|running|shopping|skiing|fishing|dancing|cycling')) return okTail(T, i + 1, e, '');
  const f = VN[lem]; if (!f) return false; if (i >= e) return /[0]/.test(f); if (f.includes('0') && okTail(T, i, e, lem)) return !(T[i] && 0); const t = T[i];
  if (f.includes('I') && t.w === 'to' && isV(T[i + 1])) { if (T[i + 1].w === 'be') return T[i + 2] && (PADJ.has(T[i + 2].w) || JOBS.has((T[i + 3] || {}).w) && W(T, i + 2, 'a|an')) && i + (PADJ.has(T[i + 2].w) ? 3 : 4) >= e; return okVP(T, i + 2, e, T[i + 1].w); }
  if (f.includes('g') && t.x.g && t.g_ === 'G' || f.includes('g') && t.x.g && /^(swimming|cooking|reading|dancing|running|travelling|singing|shopping|playing|watching|listening|fishing|skiing|cycling)$/.test(t.w)) return i + 1 >= e ? /0|g/.test(VN[t.x.g] || '') && true : okVP(T, i + 1, e, t.x.g);
  if (f === 'j') return PADJ.has(t.w) && i + 1 >= e; const g = np(T, i); if (!g || !okNP(T, g) || g.pr && !/^(it|you)$/.test(g.pr)) return false; const h = g.head ? g.head.w : '';
  const ok = /n/.test(f) ? (lem === 'eat' ? !FOOD.test(h) || h === 'soup' : lem === 'drink' ? FOOD.test(h) || !!g.ob || g.pr === 'it' : lem === 'read' ? /^(book|books|newspaper|magazine|novel|story|it|message|email|letter)$/.test(h || g.pr) : lem === 'watch' ? /^(tv|television|film|films|movie|movies|series|video|videos|it|match|football|news)$/.test(h || g.pr) : lem === 'have' ? !g.pr && !g.ob && !/^(shower_|hunger|pain|fever|hair|year|years|cold)$/.test(g.head ? g.head.x.s || h : '') && !isJ(T[g.b + 1]) : !(lem === 'call' && g.nm && 0)) : f.includes('s') ? SPORTS.has(h) && !g.det && h !== 'judo' || g.det && g.det.w === 'the' && /^(piano|guitar|violin|drums)$/.test(h) : f.includes('l') ? LANGS.has(h) && !g.det || /^(maths|history|science|music)$/.test(h) : f === 'm' ? isNum(T[g.a]) : VX[f] ? VX[f].test(h) : false;
  if (!ok) return false; let k = g.b + 1; if (W(T, k, 'and')) { const g2 = np(T, k + 1); if (!g2 || !okNP(T, g2) || g2.pr) return false; k = g2.b + 1; }
  return k >= e || okTail(T, k, e, lem === 'have' ? '' : lem);
}
function okClause(S, a, e) {
  const T = S.t; if (a >= e) return false; const words = T.slice(a, e); if (words.some(t => t.k === 'p')) return false; const t0 = T[a];
  if (words.every(t => t.x.uh || /^(yes|no|please|thanks|hello|hi|sorry|thank|you|very|much|fine|great|good|ok|bye|goodbye)$/.test(t.w)) && words.length < 4) return /^(yes please|no thanks|no thank you|yes thank you|thank you( very much)?|thanks|please|yes|no|hello|hi|sorry|fine|very well|fine thanks|great|ok|bye|goodbye|good|very good|yes of course|no problem|very well thanks?)$/.test(words.map(t => t.w).join(' '));
  if (/^(good (morning|evening|afternoon|night)|nice to meet you( too)?|see you (soon|later|tomorrow)|how are you|what about you|and you|you're welcome|excuse me|my name is \w+|me too|of course|what is your name|where are you from|where do you live|how old are you|what time is it|i do not know|i do not understand|yes i (do|am|can)|no i (do|am|can) not|it is me)$/.test(words.map(t => t.w).join(' '))) return true;
  if (/^(and you|(yes )?i (am|do|can|have|will|did|was)( not)?|(yes |no )?(a little|never|sometimes|nobody|always)|i am not|i do not|i can not|yes it is|it is|for two|a table for (two|three|four)|and your name|follow me)$/.test(words.map(t => t.w).join(' '))) return true;
  let i = a, inv = false, g, k; const q3 = words[0].w;
  if (S.q && /^(do|does|did|can)$/.test(q3)) { g = np(T, a + 1); if (!g || !g.pr && !g.det && !g.nm || !okNP(T, g)) return false; const v = T[g.b + 1]; return !!v && isV(v) && v.x.vb !== undefined | v.w === 'have' && okVP(T, g.b + 2, e, v.w); }
  if (S.q && /^(am|is|are)$/.test(q3)) { g = np(T, a + 1); if (!g || !okNP(T, g)) return false; i = g.b + 1; inv = true; k = T[a]; return PADJ.has((T[i] || {}).w) && i + 1 >= e || i < e && okTail(T, i, e, ''); }
  if (S.q) { return false; }
  if (t0.w === 'there' && T[a + 1] && /^(is|are)$/.test(T[a + 1].w)) { g = np(T, a + 2); return !!g && !g.pr && !g.ob && (!!g.num || !!g.det && /^an?$/.test(g.det.w)) && okNP(T, g) && (g.b + 1 >= e || okTail(T, g.b + 1, e, '')); }
  g = np(T, a); if (!g) return false; if (!okNP(T, g) || g.ob) return false; i = g.b + 1;
  if (W(T, i, 'and')) { const g2 = np(T, i + 1); if (g2 && okNP(T, g2) && !g2.ob) { g = Object.assign({}, g2, { a: g.a, co: 1, k: 'p' }); i = g2.b + 1; } }
  if (i >= e) return a === S.start && !g.pr && !g.u && !g.dem; const per = isPerson({ pr: g.pr, r: g, k: g.k });
  if (!g.pr && !g.det && !g.nm && !g.num && g.k !== 'p' && !g.dem && !g.u) return false; let adv = 0; while (T[i] && /^(always|never|often|usually|sometimes|really|also)$/.test(T[i].w)) { i++; adv++; } if (adv > 1) return false;
  const v = T[i]; if (!v || i >= e) return false; let j = i + 1; const neg = W(T, j, 'not'); if (neg) j++;
  if (/^(am|is|are|was|were)$/.test(v.w)) {
    if (adv || g.num && !g.det && /^(euros?|pounds?|dollars?)$/.test((g.head || {}).w)) return false; if (W(T, j, 'always|never|often|usually|sometimes|also')) j++; if (j >= e) return false; if (W(T, j, 'very|really|so|too|quite')) return !!T[j + 1] && PADJ.has(T[j + 1].w) && !T[j + 1].x.nat && T[j + 1].w !== 'born' && (j + 2 >= e || okTail(T, j + 2, e, ''));
    const c = T[j]; if (PADJ.has(c.w) && (c.w !== 'born' || /^was|were/.test(v.w))) { if (/^(clean|cool|open|close|closed|dirty|right|wrong)$/.test(c.w) && j + 1 < e || /^(interested|bored|married|afraid|excited|tired|hungry|thirsty)$/.test(c.w) && !per || c.w === 'afraid' && j + 1 < e) return false; return j + 1 >= e || W(T, j + 1, 'and') && T[j + 2] && PADJ.has(T[j + 2].w) && j + 3 >= e || okTail(T, j + 1, e, ''); }
    if (c.x.g && c.g_ === 'G' && !STAT2.has(c.x.g)) return per && okVP(T, j + 1, e, c.x.g); const m = np(T, j);
    if (m && !m.pr && !m.ob && (m.b + 1 >= e || W(T, m.b + 1, 'old') && m.b + 2 >= e || okTail(T, m.b + 1, e, ''))) { if (T[m.b + 1] && m.b + 1 < e && W(T, m.b + 1, 'at|on')) return false; if (m.nm) return !m.head.x.ctry && !m.head.x.city && !W(T, m.b + 1, 'on|at'); const h = m.head; if (!h) return m.a === m.b && isNum(T[j]); if (h.k === 'n' || isNum(h)) return per || g.pr === 'it'; if (/^years?$/.test(h.w)) return W(T, m.b + 1, 'old'); if (!okNP(T, m)) return false; const role = JOBS.has(h.x.s || h.w) || PERS.has(h.x.s || h.w); return per && g.pr !== 'he' + 0 ? role : !role || /^(this|that|it)$/.test(g.pr || g.dem); }
    return okTail(T, j, e, '');
  }
  if (g.dem) return false;
  if (/^(can|will|must|should|would)$/.test(v.w)) { const m = T[j]; if (!m || !isV(m)) return false; if (v.w === 'would') return m.w === 'like' && !neg && (T[j + 1] && T[j + 1].w === 'to' || (() => { const o = np(T, j + 1); return !!o && !o.pr && okNP(T, o); })()) && okVP(T, j + 1, e, W(T, j + 1, 'to') ? 'want' : 'like'); if (m.w === 'be') return !!T[j + 1] && PADJ.has(T[j + 1].w) && j + 2 >= e; return okVP(T, j + 1, e, m.w); }
  if (/^(do|does|did)$/.test(v.w) && neg) return !!T[j] && isV(T[j]) && okVP(T, j + 1, e, T[j].w);
  if (/^(have|has|had)$/.test(v.w)) { if (neg || g.pr === 'it') return false; if (W(T, j, 'got')) j++; if (W(T, j, 'to')) return isV(T[j + 1]) && okVP(T, j + 2, e, T[j + 1].w); return okVP(T, j, e, 'have') && !!np(T, j); }
  const lem = v.x.vb || v.x.z || v.x.d; if (!lem || neg || has(words, /^now$/)) return false; if (v.x.d && !v.x.vb && has(words, /^(tomorrow|tonight|every)$/) || v.x.vb && v.x.d !== v.w && has(words, /^(yesterday|last|tomorrow|tonight|next)$/)) return false;
  return okVP(T, j, e, lem);
}
function covered(S) {
  const T = S.t; if (T.length > 20 || T.some(t => t.k === 'w' && !t.x.known && !isCap(t))) return false; let e = T.length; while (e > S.start && /^[.!?]$/.test(T[e - 1].w)) e--; let a = S.start, okAll = true, hd = 0;
  for (let i = a; i <= e && okAll; i++) { const c = T[i], cut = i === e || c.w === ',' || c.k === 'w' && /^(but|because|so|and)$/.test(c.w) && i > a && (() => { const g = np(T, i + 1); return !!g && T.slice(a, i).some(t => 'FBHXK'.includes(t.g_)) && !!T[g.b + 1] && g.b + 1 < e && 'FBHXK'.includes(T[skipR(T, g.b + 1)] ? T[skipR(T, g.b + 1)].g_ : '-'); })(); if (!cut) continue;
    if (i === a) { a = i + 1; continue; } let b = i, a2 = a; while (a2 < b && T[a2].k === 'w' && (/^(yes|no|hello|hi|and|but|so|because|well|oh)$/.test(T[a2].w)) && b - a2 > 1) a2++; if (T[b - 1] && T[b - 1].w === 'please' && b - a2 > 1 && T[a2].w !== 'yes') b--;
    okAll = !(c && c.w === 'but' && T[i - 1].w === 'afraid') && okClause(S, a2, b) || hd++ > 0 && b - a2 === 1 && T[a2].g_ === 'E'; a = c && c.w === ',' ? i + 1 : i; }
  return okAll;
}
/* ---------- Est-ce que ça répond à la question ? (null si on ne sait pas) ---------- */
const flat = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d\b/g, ' would').replace(/\b(it|he|she|that|what|there|name)'s\b/g, '$1 is').replace(/[^a-zà-ÿ0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
const STOP = set('the and are was were does have has you they your his her our their this that with for not yes very can will would him them there what how where when who why please thanks thank from about');
function relevance(corr, ctx, toks) {
  const t = ' ' + flat(corr) + ' ', Q = flat(ctx.question); let none = false;
  if (ctx.must && ctx.must.length) { const hs = ctx.must.map(g => [].concat(g).some(k => { const e = flat(k); return !!e && (t.includes(' ' + e + ' ') || t.includes(' ' + e) && (e.length > 3 || /^\d$/.test(e))); })); if (hs.every(Boolean)) return true; none = !hs.some(Boolean); }
  const eq = (ctx.accept || []).concat((ctx.models || []).map(m => Array.isArray(m) ? m[0] : m)).map(flat).filter(Boolean); if (eq.some(m => ' ' + m + ' ' === t)) return true; if (!Q) return null;
  if (/ (do not know|not sure|do not understand|repeat|sorry|say that again|no idea|secret|pardon|do not want to|none of) /.test(t)) return true;
  const num = toks.some(x => isNum(x) || /^(one|zero|half|noon|midnight|teenager|eighteen)$/.test(x.w)), ask = r => r.test(Q), long = toks.length > 3;
  if (ask(/how old/)) return num ? true : long && none ? false : null;
  if (ask(/what time|how many|how much/)) return num || / (free|some|many|lot|few|none|nothing|early|late|cheap|expensive|no) /.test(t) ? true : long && none ? false : null;
  if (ask(/\bwhere (are|do|is|did|does|have)\b/) && (toks.some(PLACEN) || / (in|at|from|near|next|on|here|there|home) /.test(t))) return true;
  if (ask(/your name/)) return / (name|am|call|it is) /.test(t) || !long ? true : null;
  if (!ask(/\b(what|how|why|where|when|who|which)\b/) && /^ (yes|no|yeah|yep|sure|of course|maybe|ok|okay|not|absolutely|certainly|i do|i am|i have|i can|never)\b/.test(t)) return true;
  const w = Q.split(' ').concat(eq.join(' ').split(' ')).filter(z => z.length > 3 && !STOP.has(z)); return w.some(z => t.includes(' ' + z.replace(/(ing|ed|s|e)$/, ''))) ? true : null;
}
/* ---------- Autres façons naturelles de dire la même chose ---------- */
const CONTR = c => c.replace(/\bI am(?= \w)/g, "I'm").replace(/\b(You|you|We|we|They|they) are(?= \w)/g, "$1're").replace(/\b(He|he|She|she|It|it|That|that|There|there) is(?= (?!not\b)\w)/g, "$1's").replace(/\b(is|are|was|were|do|does|did|has|have|had|could|would|should) not\b/g, "$1n't").replace(/\b(can ?not)\b/g, "can't").replace(/\bwill not\b/g, "won't").replace(/\b(I|You|you|We|we|They|they|He|he|She|she|It|it) will(?= [a-z])/g, "$1'll").replace(/\bI would like\b/g, "I'd like");
const EXPAND = c => c.replace(/\bI'm\b/g, 'I am').replace(/\b(You|you|We|we|They|they)'re\b/g, '$1 are').replace(/'ll\b/g, ' will').replace(/\b(I|you|You|we|We|they|They)'ve\b/g, '$1 have').replace(/\b(It|it|He|he|She|she)'s (?=(a|an|the|my|not|very|in|at|on|from)\b)/g, '$1 is ').replace(/\b([Cc])an't\b/g, '$1annot').replace(/\bwon't\b/g, 'will not').replace(/\b(is|are|was|were|do|does|did|has|have|had|could|would|should)n't\b/g, '$1 not');
function also(corr, isQ) {
  const o = [], add = s => { if (s !== corr && !o.includes(s) && o.length < 2) o.push(s); }; if (corr.length > 90) return o; const low = corr.toLowerCase();
  if (/^I want (a|an|some) /.test(corr)) add(corr.replace(/^I want/, "I'd like").replace(/([.!]?)$/, low.includes('please') ? '$1' : ', please$1')); else if (/^I want to /.test(corr) && !/^I want to (be|say)\b/.test(corr)) add(corr.replace(/^I want/, "I'd like"));
  if (!/["“«]/.test(corr)) { if (/^(is|are|do|does|did|was|were|have|has)\b.* not\b/i.test(corr)) { } else { const c = CONTR(corr); if (c !== corr) add(c); else if (!isQ) add(EXPAND(corr)); } }
  if (/thank you\b(?! (for|very|so))/i.test(corr)) add(corr.replace(/\bthank you\b/, 'thanks').replace(/\bThank you\b/, 'Thanks')); else if (/\bthanks\b(?! (for|a|to))/i.test(corr)) add(corr.replace(/\bthanks\b/, 'thank you').replace(/\bThanks\b/, 'Thank you'));
  return o;
}
/* ---------- Analyse complète ---------- */
const RULES = [confus, phrases, questions, embedded, negation, verbs, missingBe, order, nouns, tenses, agree, preps];
G.analyze = (text, ctx) => {
  build(); text = String(text == null ? '' : text); ctx = ctx || {}; const cw = new Set(), feed = s => String(s || '').toLowerCase().split(/[^a-zà-ÿ']+/).forEach(w => { if (w.length > 3 && !w.includes("'")) cw.add(w); });
  feed(ctx.question); (ctx.models || []).forEach(m => feed(Array.isArray(m) ? m[0] : m)); (ctx.accept || []).forEach(feed); CTX = { question: ctx.question ? flat(ctx.question) : '', words: cw.size ? cw : null };
  const out = (status, note, o) => Object.assign({ text, corrected: text, status, issues: [], comp: 'no', relevant: null, sure: false, cats: mkCats([], status, null, false, 'no', note), also: [] }, o);
  if (!text.trim()) return out('empty', '');
  const SS = tokenize(text), all = SS.flatMap(S => S.t), words = all.filter(t => t.k === 'w'); all.forEach(look);
  if (!words.length) { if (!all.some(t => t.k === 'n')) return out('unclear', 'Je ne vois pas de phrase. Écris avec des mots simples.'); const r = relevance(text, ctx, all); return out('ok', '', { comp: 'yes', sure: true, relevant: r, cats: mkCats([], 'ok', r, true, 'yes') }); }
  let fr = 0, frs = 0, en = 0, unk = 0, W1 = 0, junk = 0; const w0 = words[0];
  words.forEach(t => { if (t.glue) return; W1++; const c = t.w.replace(/^(j|l|d|c|n|m|t|s|qu)'(?=[a-zà-ÿ])/, ''), F = FRF.has(t.w) || FR.has(t.w) || c !== t.w || FR.has(c), E = !!(t.x.known || t.x.seen || t.x.unk && derived(t.w)); if (F) { fr++; if (!E) frs++; } else if (E) en++; else if (TYPO.has(t.w) || wrongs().has(t.w)) en += .7; else if (/^([a-z]\.)+[a-z]?\.?$/.test(t.w)) en++; else if (isCap(t) && (t !== w0 || W1 && words.length === 1)) en += .3; else if (suggest(t.w)) en += .6; else { unk++; if (!t.dot && !t.w.includes('.') && !/[aeiouyàâéèêîôû]/.test(t.w) || /[bcdfghjklmnpqrstvwxz]{5}/.test(t.w)) junk++; } });
  if (frs && fr >= .5 * W1 && frs + .4 * (fr - frs) > en) return out('french', 'Tu as répondu en français. Essaie en anglais, même avec des mots très simples.');
  if (unk > W1 * .5 || junk >= Math.max(1, W1 * .4) || W1 === 1 && unk) return out('unclear', 'Je ne comprends pas cette phrase. Réessaie avec des mots simples.');
  SS.forEach(S => {
    let s = 0; while (S.t[s].k === 'p' && s < S.t.length - 1) s++; S.start = s; S.q = S.t.slice(-3).some(t => t.w === '?');
    const run = f => { try { f(S); } catch (e) { if (G.debug) throw e; } S.n++; }; tag(S); orth(S); tag(S); S.n++; RULES.forEach(run);
    const T = S.t, a = T[s], b = T[s + 1], c = T[s + 2]; S.isQ = !S.q && !!b && !!c && (/^(do|does|did|are|is|can|could|would|will|have|has|was|were)$/.test(a.w) && !!PRON[b.w] || /^(what|where|why|how|who|when)$/.test(a.w) && /^(is|are|do|does|did|can|will|was|were)$/.test(b.w) && (!!PRON[c.w] || /^(the|your|my)$/.test(c.w)));
  });
  try { gender(SS); } catch (e) { if (G.debug) throw e; }
  SS.forEach(punct);
  const issues = [];
  SS.forEach(S => { const seen = new Set(); S.t.forEach(t => { const g = t.gr; if (!g || seen.has(g)) return; seen.add(g); const good = render(S.t.filter(z => z.gr === g)), bad = text.slice(g.s, g.e); if (good === bad) return; const er_ = g.ms.filter(m => m.sev === 'error'), ms = er_.length ? er_ : g.ms, m0 = ms[0]; issues.push({ cat: m0.cat, sev: er_.length ? 'error' : 'tip', s: g.s, e: g.e, bad, good, why: [...new Set(ms.map(m => m.why).filter(Boolean))].slice(0, 3).join(' '), rule: m0.rule }); }); });
  issues.sort((a, b) => a.s - b.s); let corr = '', at = 0; issues.forEach(x => { corr += text.slice(at, x.s) + x.good; at = x.e; }); corr += text.slice(at);
  const errs = issues.filter(x => x.sev === 'error').length, status = errs ? 'errors' : issues.length ? 'tips' : 'ok', rel = relevance(corr, ctx, SS.flatMap(S => S.t).filter(t => t.k !== 'p')), idem = !issues.length && (ctx.accept || []).concat((ctx.models || []).map(m => Array.isArray(m) ? m[0] : m)).some(m => flat(m) === flat(text)), sure = idem || !issues.some(x => x.sev === 'tip' && x.cat !== 'punct' && x.cat !== 'orth' && x.rule !== 'question-orale') && errs <= 2 && SS.every(covered), comp = rel === false || errs > 2 && errs / W1 > .5 || unk / W1 > .34 ? 'partly' : 'yes';
  return { text, corrected: corr, status, issues, comp, relevant: rel, sure, cats: mkCats(issues, status, rel, sure, comp), also: SS.length <= 3 ? also(corr, corr.includes('?')) : [] };
};
function mkCats(is, status, rel, sure, comp, note) {
  const c = {}, off = /^(empty|french|unclear)$/.test(status), cnt = (k, s) => is.filter(x => x.cat === k && x.sev === s).length;
  c.comp = off ? { state: status === 'empty' ? 'unknown' : 'ko', note: note || '' } : comp === 'partly' ? { state: 'warn', note: 'On te comprend en partie.' } : { state: 'ok', note: 'On te comprend.' };
  ['gram', 'conj', 'orth', 'voc'].forEach(k => { const e = cnt(k, 'error'), t = cnt(k, 'tip') + (k === 'orth' ? cnt('punct', 'tip') : 0); c[k] = off ? { state: 'unknown', note: '' } : e ? { state: 'ko', note: e > 1 ? `${e} fautes à corriger.` : 'Une faute à corriger.' } : t ? { state: 'warn', note: 'Un petit conseil.' } : sure ? { state: 'ok', note: 'Pas de faute repérée.' } : { state: 'unknown', note: 'Pas de faute repérée, mais je ne peux pas tout vérifier.' }; });
  c.pert = off || rel == null ? { state: 'unknown', note: off ? '' : 'Je ne peux pas vérifier si ça répond à la question.' } : rel ? { state: 'ok', note: 'Ta réponse va avec la question.' } : { state: 'warn', note: "Relis la question : ta réponse semble parler d'autre chose." };
  return c;
}
G._tags = t => { build(); CTX = {}; return tokenize(t).map(S => { S.start = 0; tag(S); return S.t.map(z => z.w + '/' + z.g_).join(' '); }).join(' | '); };
root.Gram = G;
if (typeof module !== 'undefined' && module.exports) module.exports = G;
})(typeof window !== 'undefined' ? window : globalThis);
