/* Moteur de conversation local (sans IA) : graphe d'états, détails retenus, relances, reformulations.
   Contenu dans dialog-data.js. Window.Gram (corrections) et window.AI (facultatif) sont utilisés s'ils existent. */
(function () {
'use strict';
const D = window.DialogData, ANY = D.ANY, MAXEX = 14, BUDGET = 4;
const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘`]/g, "'").toLowerCase();
/* c : texte normalisé avec « | » entre les propositions ; n : sans séparateur */
function norm(text) {
  let t = ' ' + plain(text) + ' ';
  t = t.replace(/\bwon't\b/g, 'will not').replace(/\bcan'?t\b|\bcannot\b/g, 'can not').replace(/n't\b/g, ' not').replace(/\b(do|does|did|is|are|was|have|has|would|could|should)nt\b/g, '$1 not')
    .replace(/\bim\b|\bi'm\b/g, 'i am').replace(/\bive\b/g, 'i have').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/'d\b/g, ' would').replace(/\blet's\b/g, 'let us')
    .replace(/\b(it|that|he|she|what|where|who|there|here|name|how|when|everything)'s\b/g, '$1 is').replace(/'s?\b/g, '').replace(/([.,;:!?]+)(?=\s|$)/g, ' | ').replace(/\b(but|because)\b/g, ' | $1').replace(/[^a-z0-9|]+/g, ' ');
  const c = t.replace(/(\| *)+/g, '| ').replace(/ +/g, ' ').trim().replace(/^\| |\|$/g, '').trim();
  return { c, n: c.replace(/ ?\| ?/g, ' ').replace(/ +/g, ' ').trim(), raw: String(text).replace(/[’‘]/g, "'").trim() };
}
const count = n => n ? n.split(' ').length : 0;
const hash = s => { let h = 7; for (const x of s) h = (h * 31 + x.charCodeAt(0)) >>> 0; return h; };

/* ---------- Détails ---------- */
const UNIT = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const FRN = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize'.split(' ');
const enN = n => n <= 12 ? UNIT[n] : String(n), frN = n => n <= 16 ? FRN[n] : String(n);
const toDigits = s => { /* « twenty five » → 25, « two hundred » → 200 */
  const out = []; for (const w of s.split(' ')) { const l = out[out.length - 1]; let v = UNIT.indexOf(w); if (v < 0 && TENS[w]) v = TENS[w];
    if (v >= 0) { if (v > 0 && v < 10 && l && l.w && TENS[l.w]) out[out.length - 1] = { v: l.v + v }; else out.push({ v, w }); }
    else if ((w === 'hundred' || w === 'thousand') && l) { const k = w === 'hundred' ? 100 : 1000; if (l.v !== undefined) out[out.length - 1] = { v: l.v * k }; else out.push(l.s === 'a' ? (out.pop(), { v: k }) : { s: w }); }
    else out.push({ s: w }); }
  return out.map(x => x.v === undefined ? x.s : x.v).join(' ');
};
const val = (en, fr, enT, frT) => ({ en, fr, enT: enT || en, frT: frT || fr });
const article = f => f.replace(/^(un|une|du|des) |^de la |^de l'/, '');
const pluralFr = f => { const w = f.split(' '); if (!/[sxz]$/.test(w[0])) w[0] += /eau$/.test(w[0]) ? 'x' : 's'; return w.join(' '); };
const pluralEn = e => { e = e.replace(/^(a|an|some) /, ''); return / of /.test(e) ? e.replace(' of ', 's of ') : /s$/.test(e) ? e : e + 's'; };
const RX = {};
function lexRx(name) {
  return RX[name] || (RX[name] = D.LEX[name].map(e => ({ e, r: new RegExp(`\\b(?:${e.k.split('|').map(k => plain(k).replace(/[^a-z0-9]+/g, ' ').trim()).sort((a, b) => b.length - a.length).join('|')})(?:s|es)?\\b`, 'g') })));
}
const SOLO = /place|town|job|topic|company|move|seat|pay|cook|room|often|size|colour|dessert|season|sector|app|snack/;
const NEGW = /\b(not|never|hate|hates|without|than|dislike|except|avoid)\b(?! (know|sure|mind|only|bad))/;
const clauseBefore = (c, i) => { const s = c.slice(0, i), p = s.lastIndexOf('|'); return s.slice(p + 1).trim().split(' ').slice(-6).join(' '); };
const isNeg = b => NEGW.test(b) || /\bno( more| \w+)?$/.test(b);
function lexFind(name, c, strict) {
  let hits = []; for (const { e, r } of lexRx(name)) { r.lastIndex = 0; let m; while ((m = r.exec(c))) if (!strict || (m[0].length > 1 && !/^(big|middle)$/.test(m[0]))) hits.push({ e, i: m.index, l: m[0].length }); }
  hits.sort((a, b) => b.l - a.l); const keep = []; for (const h of hits) if (!keep.some(k => h.i < k.i + k.l && k.i < h.i + h.l)) keep.push(h);
  keep.sort((a, b) => a.i - b.i); const seen = {}; return keep.map(h => ({ ...h, before: clauseBefore(c, h.i) })).filter(h => !seen[h.e.en] && (seen[h.e.en] = 1)).map(h => ({ ...h, neg: isNeg(h.before) }));
}
const joined = (hits, name, c) => {
  if (SOLO.test(name) || (hits.length > 1 && /\bor\b/.test(c.slice(hits[0].i, hits[1].i)))) hits = hits.slice(0, 1);
  const vs = hits.slice(0, 3).map(({ e, before }) => { const q = /food|drink/.test(name) && +toDigits(before.split(' ').pop() || ''); return q >= 2 && q <= 12 && !/^the /.test(e.en) ? val(`${enN(q)} ${pluralEn(e.en)}`, `${frN(q)} ${pluralFr(article(e.fr))}`, `the ${enN(q)} ${pluralEn(e.en)}`, `les ${frN(q)} ${pluralFr(article(e.fr))}`) : val(e.en, e.fr, e.enT, e.frT); });
  const j = (k, w) => vs.map(v => v[k]).reduce((a, x, i) => i ? a + (i === vs.length - 1 ? ` ${w} ` : ', ') + x : x, '');
  return val(j('en', 'and'), j('fr', 'et'), j('enT', 'and'), j('frT', 'et'));
};
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const NOTNAME = new Set('a an the not very so from here there fine good well ok okay great happy tired sorry ready hungry thirsty nervous busy lost sick new in at on to for with and but yes no hi hello hey thanks thank you please i it is am are my your me what who why how where when nothing nobody bye goodbye student looking calling just also really too bit little sure of course never maybe late early cold hot french english bonjour salut oui non merci pizza this that do does can can not want like stupid idk'.split(' '));
function findName(x) {
  const t = x.raw.replace(/[.,;:!?()"]+/g, ' ').replace(/\s+/g, ' ').trim(), okW = w => w && /^[\p{L}][\p{L}'-]*$/u.test(w) && /[aeiouy]/.test(plain(w)) && !NOTNAME.has(plain(w)) && !/(ing|ed)$/.test(w);
  const ms = [...t.matchAll(/(?:my name(?:'s| is)|name of|the name(?:'s| is)|call me|this is|it(?:'s| is)|\bi(?:'m| am)|(?:^| )im|here is) ([\p{L}'-]+)(?: ([\p{L}'-]+))?/igu)], m = ms.find(k => okW(k[1])) || ms[0];
  let w = null;
  if (m && okW(m[1])) { w = [m[1]]; if (okW(m[2]) && /^\p{Lu}/u.test(m[2])) w.push(m[2]); }
  else if (!m) { const p = t.split(' ').filter(y => !/^(hi|hello|hey|yes)$/i.test(y)); if (p.length && p.length <= 2 && p.every(okW)) w = p; }
  if (!w) return null; const s = w.map(cap).join(' '); return val(s, s);
}
function findCount(x) {
  if (/\b(just|only) (me|myself|one)\b|\balone\b|by myself|\bone person\b/.test(x.n)) return 1;
  if (/\b(me|i) and my \w+|my \w+ and (me|i|myself)\b|\bcouple\b/.test(x.n)) return 2;
  const m = /\b(\d{1,6})\b/.exec(toDigits(x.n.replace(/\b(this|that|which|the) one\b/g, ''))); return m ? +m[1] : null;
}
const UF = { second: ['seconde', 1], minute: ['minute', 1], hour: ['heure', 1], night: ['nuit', 1], day: ['jour', 0], week: ['semaine', 1], month: ['mois', 0], year: ['an', 0] };
const durVal = (n, u) => { const [f, fem] = UF[u], one = n === 1; return val(`${one ? 'one' : enN(n)} ${u}${one ? '' : 's'}`, `${one ? (fem ? 'une' : 'un') : frN(n)} ${f}${one || f === 'mois' ? '' : 's'}`); };
function findDur(x, unit) {
  const t = toDigits(x.n).replace(/\b(once|twice|times) an? \w+/g, ''), m = /\b(a few|few|several|some|\d+|an?) (?:more |long )?(second|minute|hour|night|day|week|month|year)s?\b/.exec(t);
  if (m) { if (/few|several|some/.test(m[1])) return val(`a few ${m[2]}s`, `quelques ${UF[m[2]][0]}${m[2] === 'month' ? '' : 's'}`); return durVal(/^an?$/.test(m[1]) ? 1 : +m[1], m[2]); }
  const b = unit && /\b(\d{1,3})\b/.exec(t); return b && +b[1] ? durVal(+b[1], unit) : null;
}
const DAYS = { monday: 'lundi', tuesday: 'mardi', wednesday: 'mercredi', thursday: 'jeudi', friday: 'vendredi', saturday: 'samedi', sunday: 'dimanche' };
const MONTHS = { january: 'janvier', february: 'février', march: 'mars', april: 'avril', may: 'mai', june: 'juin', july: 'juillet', august: 'août', september: 'septembre', october: 'octobre', november: 'novembre', december: 'décembre' };
const PART = { morning: 'matin', afternoon: 'après-midi', evening: 'soir', night: 'soir' };
function findTime(x, asked) {
  const n = x.n, dn = Object.keys(DAYS).join('|'), en = [], fr = []; let m;
  const day = (e, f) => { const p = new RegExp(`${e.split(' ').pop().toLowerCase()} (morning|afternoon|evening|night)`).exec(n); en.push(e + (p ? ' ' + p[1] : '')); fr.push(f + (p ? ' ' + PART[p[1]] : '')); return p; };
  if ((m = new RegExp(`\\bnext (${dn})\\b`).exec(n))) day('next ' + cap(m[1]), DAYS[m[1]] + ' prochain');
  else if ((m = new RegExp(`\\b(${dn})s?\\b`).exec(n))) day('on ' + cap(m[1]), DAYS[m[1]]);
  else if ((m = /\b(tomorrow|yesterday|today|tonight)\b/.exec(n))) day(m[1], { tomorrow: 'demain', yesterday: 'hier', today: "aujourd'hui", tonight: 'ce soir' }[m[1]]);
  else if ((m = /\b(this|next) (week|weekend|month|year|summer|morning|afternoon|evening)\b/.exec(n))) { const f = { week: ['cette semaine', 'la semaine prochaine'], weekend: ['ce week-end', 'le week-end prochain'], month: ['ce mois-ci', 'le mois prochain'], year: ['cette année', "l'année prochaine"], summer: ['cet été', "l'été prochain"], morning: ['ce matin', 'demain matin'], afternoon: ['cet après-midi', 'demain après-midi'], evening: ['ce soir', 'demain soir'] }[m[2]]; en.push(m[0]); fr.push(f[m[1] === 'next' ? 1 : 0]); }
  else if ((m = new RegExp(`\\b(?:in|for|until|of) (${Object.keys(MONTHS).join('|')})\\b|^(${Object.keys(MONTHS).filter(k => k !== 'may' && k !== 'march').join('|')})$`).exec(n))) { const k = m[1] || m[2]; en.push('in ' + cap(k)); fr.push('en ' + MONTHS[k]); }
  if (!en.length && (m = /\bin the (morning|afternoon|evening)\b/.exec(n))) { en.push(m[0]); fr.push(m[1] === 'afternoon' ? "l'après-midi" : 'le ' + PART[m[1]]); }
  if ((m = /\bafter (work|school|lunch|dinner)\b/.exec(n))) { en.push(m[0]); fr.push({ work: 'après le travail', school: 'après les cours', lunch: 'après le déjeuner', dinner: 'après le dîner' }[m[1]]); }
  const t = toDigits(plain(x.raw).replace(/[^a-z0-9:.' ]+/g, ' ').replace(/\.(?!\d)/g, ' ').replace(/\s+/g, ' ').trim()); let h = null, mi = 0, ap = '', pre = '';
  if (/\b(noon|midday)\b/.test(n)) h = 12; else if (/\bmidnight\b/.test(n)) h = 0;
  else if ((m = /\b(half past|quarter past|quarter to) (\d{1,2})\b\s*(am|pm)?/.exec(t))) { h = +m[2]; mi = m[1] === 'half past' ? 30 : m[1] === 'quarter past' ? 15 : 45; if (mi === 45) h = (h + 23) % 24 || 12; ap = m[3] || ''; }
  else if ((m = /\b(?:(after|before|around|about) )?(\d{1,2})[:.](\d\d)\s*(am|pm)?/.exec(t)) || (m = /\b(?:(after|before|around|about) )?(\d{1,2})()\s*(am|pm|o'? ?clock)/.exec(t)) || (m = /\b(at|after|before|around|about) (\d{1,2})(?: (15|30|45))?\b(?! (?:second|minute|hour|night|day|week|month|year|people|person))()/.exec(t)) || (asked && (m = /^()(\d{1,2})(?: (15|30|45))?()(?: please)?$/.exec(t)))) { pre = /after|before|around|about/.test(m[1] || '') ? m[1] : ''; h = +m[2]; mi = +(m[3] || 0); ap = /^[ap]m$/.test(m[4] || '') ? m[4] : ''; }
  if (h !== null && h < 25 && mi < 60) { const h24 = ap === 'pm' && h < 12 ? h + 12 : ap === 'am' && h === 12 ? 0 : h; en.push(`${pre || 'at'} ${h === 0 ? 'midnight' : h === 12 && !mi && !ap ? 'noon' : h + (mi ? ':' + String(mi).padStart(2, '0') : '') + (ap ? ' ' + ap : '')}`); fr.push(`${{ after: 'après', before: 'avant', around: 'vers', about: 'vers' }[pre] || 'à'} ${h === 0 ? 'minuit' : h24 === 12 && !mi ? 'midi' : h24 + ' h' + (mi ? ' ' + String(mi).padStart(2, '0') : '')}`); }
  return en.length ? val(en.join(' '), fr.join(' '), en.join(' ').replace(/^on /, '')) : null;
}
const NOPLACE = /^(a|an|the|my|your|his|her|our|bed|home|work|school|here|there|town|this|that|english|french|general|fact|front|it|you|me|us|is|am|go|be|do|see|visit|have|live|love|learn|and|two|three|one|monday|june|july|bus|train|car|foot|some|any|another|every|holiday|summer|winter|spring|autumn|please|by|[a-z])$/;
function findPlace(x) {
  const h = lexFind('place', x.c).filter(k => !k.neg); if (h.length) return joined(h, 'place', x.c);
  const m = /\b(?:from|in|to|near|visit) ([\p{L}][\p{L}-]+)/iu.exec(x.raw), w = m ? m[1] : /^\p{Lu}[\p{L}-]{2,}[.!]?$/u.test(x.raw) ? x.raw.replace(/[.!]$/, '') : '';
  return w && !NOPLACE.test(plain(w)) && !NOTNAME.has(plain(w)) && (m ? /^\p{Lu}/u.test(w) : 1) ? val(cap(w), cap(w)) : null;
}
function findDigits(x) {
  const g = /\d[\d .-]{3,}\d/.exec(x.raw); if (g) { const s = g[0].replace(/[.-]/g, ' ').replace(/ +/g, ' '); return val(s, s); }
  const d = x.n.split(' ').map(w => w === 'oh' ? 0 : /^\d+$/.test(w) ? w : UNIT.indexOf(w)).filter(v => v !== -1).join(''); return d.length >= 4 ? val(d.split('').join(' '), d.split('').join(' ')) : null;
}
/* → {v} trouvé, {neg} seulement cité au négatif, ou null */
function extract(slot, type, x, node, strict) {
  let v = null;
  if (type === 'name') v = findName(x); else if (type === 'place') v = findPlace(x); else if (type === 'dur') v = findDur(x, node && node.unit); else if (type === 'time') v = findTime(x, !strict); else if (type === 'digits') v = findDigits(x);
  else if (type === 'count' || type === 'num') { const k = findCount(x); if (k) v = slot === 'people' && k === 1 ? val('one', 'une personne') : val(enN(k), frN(k)); }
  else {
    let h = lexFind(type, x.c, strict);
    if (node && node.neg) h = h.filter(k => !/not allergic|no allerg/.test(k.before) && !(/\b(i|we) (like|love|enjoy|prefer)\b/.test(k.before))); else { const g = h.filter(k => !k.neg); if (!g.length && h.length) return { neg: joined(h, type, x.c) }; h = g; }
    if (h.length) v = joined(h, type, x.c);
  }
  return v ? { v } : null;
}

/* ---------- Intentions ---------- */
const FRW = new Set('je tu il elle nous vous est les des une le la mais avec pour pas suis veux voudrais bonjour bonsoir merci oui non dans mon ma mes sur plait et du moi c j qu que qui ca comment pourquoi jaime aime ai au aux salut'.split(' '));
const ENW = new Set('i you he she it we they the a an is am are was were be to of in on at for with and but or not no yes my your his her our their this that have has had do does did can could would will like want love go went work play very good because so please thank thanks hello hi what when where who how why there from me some about think'.split(' '));
const looksFrench = x => { const w = plain(x.raw).replace(/[^a-z]+/g, ' ').trim().split(' '); const f = w.filter(t => FRW.has(t)).length, e = w.filter(t => ENW.has(t)).length; return f > e && (f >= 2 || (w.length <= 2 && /^(oui|non|bonjour|bonsoir|merci|salut)$/.test(w[0]))); };
const REPEAT = /\b(can|could|would|will) you (please )?(repeat|say (that|it)|speak|slow|rephrase|explain|talk (more )?slow)|\brepeat\b|say (that|it) again|again please|\bslow(ly|er| down)\b|(do|did|can) not (really )?(understand|get (it|that)|follow|catch)|what (do|does) .*mean|^(what|sorry|pardon|huh|excuse me|pardon me|again)$/;
const REFUSE = /not (want|wish) to (answer|say|tell|talk)|rather not|none of your business|no comment|(is|it is) private|i refuse|^(skip|pass|next)( it| question)?$|next question|skip (it|this|that)/;
const DUNNO = /(do|did) not (know|remember)|no idea|not sure|\bdunno\b|^idk$/;
const QUITR = /^(i |sorry )*(have|need|want|must|got)( got)? to (go|leave|stop)( now)?$|^(stop|quit|(good ?)?bye( bye)?|see you( later| soon)?)$/;
const RUDE = /\b(shut up|stupid|idiot|fuck\w*|shit|bitch|asshole|i hate you)\b/;
const yn = x => {
  const n = x.n; if (DUNNO.test(n) && !/^(yes|no) /.test(n)) return ''; if (/^(no problem|why not|not at all$)|do not mind|not a problem/.test(n)) return 'yes'; if (/of course not|^not? /.test(n + ' ') && !/^not bad/.test(n)) return 'no';
  if (/^(well |oh |hi |hello |hmm |ah )*(yes|yeah|yep|yup|sure|of course|certainly|absolutely|definitely|ok|okay|all right|alright|great|good idea|with pleasure|perfect|i do(?! not)|i am(?! not)|i would love|i would like to|please)\b/.test(n)) return 'yes';
  if (/^(well |oh |sorry |hmm |ah )*(no|nope|nah|none|never|neither|not)\b/.test(n) || D.NOTHING.test(n) || /\bi (do|am|have|did|can|would|will) not\b/.test(n)) return 'no';
  return /\b(yes|sure|of course|i would|i have|i do|i did)\b/.test(n) ? 'yes' : '';
};
function hitRx(re, x) {
  const m = re.exec(x.n); if (!m) return false; if (/not|\bno /.test(re.source)) return true;
  const i = x.c.indexOf(m[0].trim()); return i < 0 || !isNeg(clauseBefore(x.c, i));
}

/* ---------- Session ---------- */
const plays = {};
const tierOf = l => { if (typeof l === 'string') { const s = l.toUpperCase(); if (/^A1|^PRE/.test(s)) return 0; if (/^A2|^B1/.test(s)) return 1; if (/^[BC]/.test(s)) return 2; l = +l || 1; } l = l == null ? 1 : +l; return l <= 3 ? 0 : l <= 9 ? 1 : 2; };
const slotsIn = s => [...s.matchAll(/\{(\w+)!?\}/g)].map(m => m[1]);
const SCR = { 'intro-1': 'emma', 'intro-2': 'david', 'hobby-1': 'jack', 'hobby-2': 'emma', 'food-1': 'sofia', 'food-2': 'sofia', 'travel-1': 'grace', 'travel-2': 'omar', 'job-1': 'grace', 'job-2': 'hughes', 'company-1': 'sam', 'company-2': 'olsen', 'exam-1': 'nora', 'exam-2': 'hughes', 'archi-1': 'sofia', 'archi-2': 'hughes' };
const SCW = { intro: 'bureau', hobby: 'village', food: 'restaurant', travel: 'voyage', job: 'bureau', company: 'industrie', exam: 'examens', archi: 'maison' };
const talkOf = id => ((window.LU || {}).talks || []).find(t => t.id === id);
const sceneOf = id => id === 'free' ? D.FREE : D.SCENES.find(s => s.id === id);
const theme = id => D.THEMES.find(t => t.id === id);
const IKEY = { music: /musi/, films: /film|serie|cinema/, food: /cuisin|food|gastro/, travel: /voyag|travel/, sport: /sport/, work: /travail|metier|business|work/, family: /famil|ami/, games: /jeu|game/, animals: /anima/, weather: /meteo/, home: /maison|deco|bricol/, books: /lect|livre|read|book/, tech: /tech|info|internet|science/, nature: /natur|ecolo|planet|jardin/, future: /avenir|projet/ };
const CATS = { gram: 'grammaire', conj: 'conjugaison', orth: 'orthographe', voc: 'vocabulaire', punct: 'ponctuation' };

function start(id, opt = {}) {
  const talk = talkOf(id), sc = sceneOf(id); if (!talk && !sc) return null;
  const p = opt.profile || {}, V = D.VOICE[sc ? sc.who : SCR[id] || 'emma'];
  if (opt.memory && opt.memory.play != null) plays[id] = opt.memory.play + 1; else if (!(id in plays)) plays[id] = Math.floor(Math.random() * 97); else plays[id]++;
  const st = opt.state ? JSON.parse(JSON.stringify(opt.state)) : { v: 1, id, name: p.name || '', lvl: p.level == null ? 1 : p.level, tier: tierOf(p.level), ints: (p.interests || []).map(String), play: opt.play == null ? plays[id] : opt.play, node: '', ex: 0, tries: 0, miss: 0, rep: 0, nrep: 0, stayed: 0, asked: [], mem: {}, used: {}, polite: 0, themes: [], props: [], theme: opt.theme && theme(opt.theme) ? opt.theme : '', log: [], turns: [], last: [], ai: !!(opt.ai !== false && window.AI && AI.ready && !talk), done: false, mood: 'smile' };
  const reg = sc && sc.vous ? 1 : 0;

  const vars = () => { const m = { ...st.mem }, me = st.name || 'Alex'; m.me = val(me, me); m.who = val(V.name, V.name); m.spell = val(me.toUpperCase().replace(/[^A-Z\u00C0-\u00DC]/g, '').split('').join('-'), me.toUpperCase().replace(/[^A-Z\u00C0-\u00DC]/g, '').split('').join('-')); st.props.forEach((t, i) => { const n = theme(t).name; m['t' + (i + 1)] = val(n[0], n[1]); }); const f = ['music', 'genre', 'sport', 'food', 'pet', 'place'].find(k => st.mem[k]); if (f) m.fav = st.mem[f]; return m; };
  const can = (l, m) => slotsIn(l[0] + l[1]).every(k => m[k]) && (!l[2] || m[l[2]]);
  const fill = (l, x) => {
    const m = { ...vars(), ...x }, f = (s, a) => s.replace(/\{(\w+)(!?)\}/g, (z, k, b, i, all) => { const v = m[k][a + (b ? 'T' : '')], pre = all.slice(0, i); return !pre.trim() || /(^|[^.])[.!?] $/.test(pre) || /^\([^)]*\) $/.test(pre) ? cap(v) : v; });
    let en = f(l[0], 'en'), fr = f(l[1], 'fr').replace(/\[([^\]|]*)\|([^\]]*)\]/g, (z, a, b) => reg ? b : a), note; const s = /^\(([^)]+)\) /.exec(fr);
    if (s) { note = s[1]; fr = fr.slice(s[0].length); en = en.replace(/^\([^)]+\) /, ''); } const o = { en, fr }; if (note) o.note = note; return o;
  };
  /* variante suivante, jamais une phrase de la réplique précédente si une autre est possible */
  const pick = (list, key, x) => {
    const m = { ...vars(), ...x }, ok = (list || []).filter(l => can(l, m)); if (!ok.length) return null;
    const u = st.used[key] || 0; st.used[key] = u + 1; const base = st.play + hash(key) + u;
    for (let i = 0; i < ok.length; i++) { const l = fill(ok[(base + i) % ok.length], x); if (!st.last.some(o => o.en === l.en)) return l; }
    return fill(ok[base % ok.length], x);
  };
  const voice = k => pick(V[k], 'v.' + k), any = (k, x) => pick(ANY[k], 'a.' + k, x);

  /* --- nœuds --- */
  const node = nid => {
    if (id !== 'free') return sc.nodes.find(n => n.id === nid);
    const F = D.FREE; if (nid === 'hi') return F.hi; if (nid === 'bye') return F.bye; if (nid === 'pick' || nid === 'more') return { id: nid, ...F[nid], h: F.pick.h, choose: 1 };
    const [t, k] = nid.split('.'), n = theme(t).nodes.find(q => q.id === k); return n;
  };
  const props = () => { const left = D.THEMES.map(t => t.id).filter(t => !st.themes.includes(t)); const liked = left.filter(t => st.ints.some(i => IKEY[t].test(plain(i)))); const rest = left.filter(t => !liked.includes(t)), k = (st.play * 3 + st.themes.length * 2) % rest.length; st.props = [...liked, ...rest.slice(k), ...rest.slice(0, k)].slice(0, 3); };
  const nextId = (n, to, skipped) => {
    if (id === 'free') {
      if (n.id === 'bye') return ''; if (n.id === 'hi') { if (st.theme) { st.themes.push(st.theme); return st.theme + '.1'; } return 'pick'; } if (to) return to; if (n.choose) { const t = st.props[0]; st.themes.push(t); return t + '.1'; }
      const [t, k] = st.node.split('.'); return +k < 3 ? `${t}.${+k + 1}` : st.themes.length < 2 && st.ex < 9 ? 'more' : 'bye';
    }
    const L = sc.nodes; let i = L.indexOf(n), k = to || (skipped ? n.skip : typeof n.to === 'function' ? n.to(st.mem) : n.to) || n.next;
    let q = k ? L.find(z => z.id === k) : L[i + 1]; while (q && q.pre && st.mem[q.get]) q = q.next ? L.find(z => z.id === q.next) : L[L.indexOf(q) + 1]; return q ? q.id : '';
  };
  const ask = (n, easier) => {
    const m = vars(), Q = n.q.map((l, i) => ({ l, i })).filter(o => can(o.l, m)); let pool;
    if (easier) { pool = Q.filter(o => !st.asked.includes(o.i)); if (!pool.length) pool = Q.filter(o => !st.last.some(y => y.en === fill(o.l).en)); pool = (pool.length ? pool : Q).slice(0, 1); }
    else { const want = (n.q.length === 4 ? [[0, 1], [2, 1], [3, 2]] : [[0], [1], [2]])[st.tier]; pool = Q.filter(o => want.includes(o.i)); if (!pool.length) pool = Q.slice(0, 1); }
    const o = pool[(st.play + hash(n.id)) % pool.length]; st.asked.push(o.i); const q = fill(o.l); return easier && st.last.some(y => y.en === q.en) ? example(n) : q;
  };
  const enter = nid => { st.node = nid; st.tries = st.nrep = st.stayed = 0; st.asked = []; const n = node(nid); if (n.choose) props(); return ask(n); };
  const finish = () => {
    st.done = true; const out = [], m = vars(), w = l => slotsIn(l[0]).length + (l[2] ? 2 : 0), ok = sc.end.filter(l => can(l, m)), top = Math.max(...ok.map(w));
    if (st.polite >= 3) out.push(any('nice')); else if (st.miss >= BUDGET) out.push(any('hard')); const e = ok.filter(l => w(l) === top); out.push(fill(e[st.play % e.length])); return out;
  };
  const go = (n, to, skipped) => { const nx = st.ex >= MAXEX ? '' : nextId(n, to, skipped); return nx ? [enter(nx)] : finish(); };
  const example = n => { const h = hintsRaw(n), l = h[st.asked.length % h.length]; return any('example', { ex: val(l.en, l.en), exfr: val(l.fr, l.fr) }); };
  const hintsRaw = n => { const x = {}; if (n.choose) st.props.forEach((t, i) => { const k = theme(t).name; x['t' + (i + 1)] = val(k[0].replace(/\byour\b/, 'my'), k[1].replace('chez toi', 'chez moi').replace(/\btes\b/g, 'mes')); }); return n.h.filter(l => can(l, vars())).map(l => { const o = fill(l, x); return { en: o.en, fr: o.fr }; }); };
  const fail = (n, first) => {
    st.tries++; st.miss++; st.mood = 'think';
    if (st.tries >= 3 || st.miss > BUDGET) return [voice('skip'), ...go(n, null, true)];
    if (st.tries === 2 || first === 'ex') return [first && first !== 'ex' ? first : any('dunno'), example(n)];
    return [first || voice('lost'), ask(n, true)];
  };

  /* --- compréhension d'une réponse --- */
  const faq = x => { const f = (sc.faq || []).find(q => q[0].test(x.n)); return f ? fill([f[1], f[2]]) : null; };
  function match(n, x) {
    const setAll = s => { for (const k in s || {}) st.mem[k] = val(s[k][0], s[k][1]); };
    const take = (b, key) => { if (b.stay && st.stayed) return null; setAll(b.set); return { ack: pick(b.a, key) || voice('ok'), stay: b.stay, to: b.to }; };
    if (n.choose) {
      const f = D.THEMES.filter(t => !st.themes.includes(t.id)).map(t => { const m = t.kw.exec(x.n); return m && hitRx(t.kw, x) ? { t, i: m.index } : null; }).filter(Boolean).sort((a, b) => a.i - b.i)[0], y = yn(x);
      if (n.id === 'more' && y === 'no' && !f) return { ack: voice('ok'), to: 'bye' };
      const t = f ? f.t : theme(st.props[0]), V2 = { t: val(t.name[0], t.name[1]) }; st.themes.push(t.id);
      return { ack: f || y === 'yes' ? pick(D.FREE.theme, 'theme', V2) : fill(D.FREE.chosen[DUNNO.test(x.n) || count(x.n) < 2 ? 0 : 1], V2), to: t.id + '.1' };
    }
    if (id === 'free' && /\./.test(st.node) && /(talk|speak) about|(change|another|different) (the )?(subject|topic)|something else/.test(x.n)) {
      const t = D.THEMES.find(q => !st.themes.includes(q.id) && q.kw.test(x.n)); if (t) { st.themes.push(t.id); return { ack: pick(D.FREE.theme, 'theme', { t: val(t.name[0], t.name[1]) }), to: t.id + '.1' }; } return { ack: voice('ok'), to: 'more' };
    }
    let neg = null;
    if (n.get) { const r = extract(n.get, sc.slots[n.get], x, n); if (r && r.v) { st.mem[n.get] = r.v; return { ack: pick(n.a, st.node + '.a') || voice('ok') }; } if (r) neg = r.neg; }
    const on = n.on || [];
    for (let i = 0; i < on.length; i++) {
      const b = on[i]; let hit;
      if (b.slot) { const r = extract(b.slot, sc.slots[b.slot], x, n); hit = r && r.v; if (hit) st.mem[b.slot] = r.v; } else hit = hitRx(b.re, x);
      if (hit) { const r = take(b, `${st.node}.${i}`); if (r) return r; }
    }
    if (neg && (id === 'free' || !n.no)) return { ack: any('dislike', { neg }), stay: id !== 'free', re: 1 };
    if (n.asks && (isQ(x) || /\?/.test(x.raw))) return { ack: faq(x) || any('unknown') };
    const y = yn(x), bare = count(x.n) <= 3 || !n.any; if (y && n[y] && (bare || y === 'no' || !n.any)) { const r = take(n[y], `${st.node}.${y}`); if (r) return r; }
    if (n.asks && (/thank|clear|fine|ok/.test(x.n))) return { ack: voice('ok') };
    if (n.any && count(x.n) >= n.any && !wh(x) && !(DUNNO.test(x.n) && count(x.n) < 6) && (n.any === 1 || x.n.split(' ').some(w => ENW.has(w)))) return { ack: (n.get ? null : pick(n.a, st.node + '.a')) || voice('ok') };
    if (y && n[y]) return take(n[y], `${st.node}.${y}`);
    return null;
  }
  const wh = x => /^(and |so |but )?(what|where|when|who|why|how|which|is|are|do|does|did|have) /.test(x.n) && (/\?/.test(x.raw) || /^(what|where|who|how|why)/.test(x.n));
  const isQ = x => /\?\s*$/.test(x.raw) || wh(x);
  const answer = x => {
    if (/how are you|how do you do/.test(x.n)) return any('how'); if (/your name|who are you/.test(x.n)) return any('myname');
    if (/(and|about) you( |$)|and yours/.test(x.n) && count(x.n) < 9 || /^you$/.test(x.n)) return /hello|hi$|ready/.test(st.node) ? any('how') : any('you'); return faq(x);
  };
  function step(text) {
    const x = norm(text), n = node(st.node); st.mood = 'smile';
    if (!x.n) { if (st.nrep++ > 1) return fail(n); st.mood = 'think'; return [any('empty'), st.nrep === 1 ? ask(n, true) : example(n)]; }
    if (QUITR.test(x.n) && !/^(bye|check)$/.test(n.id)) { st.done = true; st.quit = true; return [pick(D.QUIT, 'quit'), fill(sc.end[sc.end.length - 1])]; }
    if (!n.norep && REPEAT.test(x.n) && count(x.n) < 14) {
      st.rep++; st.nrep++; if (st.rep === 3 && st.tier) st.tier--; st.mood = 'neutral';
      if (st.nrep <= 2 && st.rep <= 8) return [voice('rep'), ask(n, true)]; if (st.nrep === 3 && st.rep <= 8) return [voice('rep'), example(n)]; return [voice('skip'), ...go(n, null, true)];
    }
    st.ex++; if (/\b(please|thank|thanks)\b/.test(x.n)) st.polite++;
    if (RUDE.test(x.n)) { st.polite -= 3; return fail(n, any('rude')); }
    if (looksFrench(x)) return fail(n, any('french'));
    if (REFUSE.test(x.n)) { st.mood = 'neutral'; return [any('refuse'), ...go(n, null, true)]; }
    /* détails donnés en avance et changements d'avis */
    let vol = [], chg = null;
    if (id !== 'free') for (const q of sc.nodes) {
      if (!q.get || q.get === n.get || sc.slots[q.get] === sc.slots[n.get]) continue; const type = sc.slots[q.get]; if (!D.LEX[type]) continue;
      if (q.pre && !st.mem[q.get] && sc.nodes.indexOf(q) > sc.nodes.indexOf(n)) { const r = extract(q.get, type, x, null, true); if (r && r.v) { st.mem[q.get] = r.v; vol.push(r.v); } }
      else if (st.mem[q.get] && /food|drink|side|clothes|colour|size|town|room/.test(type) && /\b(actually|instead|changed? my mind|finally)\b/.test(x.n)) { const r = extract(q.get, type, x, null, true); if (r && r.v && r.v.en !== st.mem[q.get].en) { st.mem[q.get] = r.v; chg = r.v; } }
    }
    const r = match(n, x), extra = [];
    if (vol.length) extra.push(any('vol', { vol: val(vol.map(v => v.en).join(' and '), vol.map(v => v.fr).join(' et ')) })); if (chg) extra.push(any('change', { chg }));
    if (r) {
      const parts = x.raw.split(/(?<=[.!?])\s+/), q = parts.length > 1 && parts.find(s => /\?/.test(s)); if (q && !n.asks) { const a = answer(norm(q)); if (a) extra.push(a); }
      if (r.stay) { st.stayed = 1; if (r.re) { st.tries++; return [r.ack, ...extra, ask(n, true)]; } return [...extra, r.ack]; }
      return [r.ack, ...extra, ...go(n, r.to)].filter((l, i, a) => l && a.findIndex(o => o && o.en === l.en) === i);
    }
    if (extra.length) { st.tries++; return [...extra, ask(n, true)]; }
    if (isQ(x)) return fail(n, answer(x) || any('unknown'));
    if (DUNNO.test(x.n)) return fail(n, 'ex');
    if (/^(thank you|thanks)/.test(x.n)) return fail(n, any('thanks'));
    return fail(n, count(x.n) <= 2 && (yn(x) || n.any) ? any('short') : null);
  }

  /* --- dialogues écrits (LU.talks) --- */
  const spoken = s => s.replace(/\b(Chloe|Sarah|Ben)\b/g, V.name);
  const scriptAsk = () => { const u = talk.turns[st.ex]; return { en: spoken(u.en), fr: spoken(u.fr) }; };
  function scriptStep(text) {
    const x = norm(text), u = talk.turns[+st.node]; st.mood = 'smile'; const last = () => talk.turns[+st.node];
    const helpLine = () => { const m = u.models[st.nrep % u.models.length]; return any('example', { ex: val(m[0], m[0]), exfr: val(m[1], m[1]) }); };
    const has = g => g.some(k => { const e = norm(k).n; return e && (' ' + x.n + ' ').includes(' ' + e) || plain(text).includes(plain(k).trim()); });
    const idea = !u.must.length || u.must.filter(has).length / u.must.length >= .5;
    if ((!x.n || (REPEAT.test(x.n) && !idea) || looksFrench(x) || !idea) && st.tries < 1 && !REFUSE.test(x.n)) { st.tries++; st.nrep++; st.miss++; st.mood = 'think'; return [!x.n ? any('empty') : looksFrench(x) ? any('french') : voice(REPEAT.test(x.n) ? 'rep' : 'lost'), helpLine()]; }
    st.node = String(+st.node + 1); st.tries = 0; st.ex++; const nx = last(); if (nx) return [{ en: spoken(nx.en), fr: spoken(nx.fr) }]; st.done = true; return [{ en: spoken(talk.end[0]), fr: spoken(talk.end[1]) }];
  }

  const lines = L => { L = L.filter(Boolean); st.last = L; L.forEach(l => st.log.push({ who: 'them', ...l })); return L; };
  const question = () => { for (let i = st.log.length - 1; i >= 0; i--) if (st.log[i].who === 'them') return st.log[i].en; return ''; };
  function analyse(text) {
    if (!window.Gram || !Gram.analyze || !String(text).trim()) return null; const u = talk ? talk.turns[+st.node] : node(st.node), h = !u ? [] : talk ? u.models : hintsRaw(u).map(o => [o.en, o.fr]);
    try { return Gram.analyze(String(text), { question: question(), must: talk && u ? u.must : [], models: h, accept: st.mem.name ? [st.mem.name.en] : [], lvl: st.lvl }) || null; } catch (e) { return null; }
  }
  const keep = (text, a, ai) => { const iss = ai ? (ai.corrections || []).map(k => ({ cat: CATS[k.cat] ? k.cat : 'gram', bad: k.bad, good: k.good, why: k.why, sev: 'error', src: 'ai' })) : ((a && a.issues) || []).map(k => ({ cat: k.cat, bad: k.bad, good: k.good, why: k.why, sev: k.sev })); st.turns.push({ t: String(text), chk: !!(a || ai), st: a ? a.status : '', sure: !!(a && a.sure), cor: a && a.corrected && a.corrected !== text ? a.corrected : '', iss }); };

  const S = {
    id, who: sc ? sc.who : SCR[id] || 'emma', kind: talk ? 'script' : id === 'free' ? 'free' : 'scene', get state() { return st; },
    open() {
      if (st.last.length) return { lines: st.last, analysis: null, done: st.done, mood: st.mood, source: st.ai ? 'ai' : 'local', resumed: true };
      if (talk) st.node = '0'; const L = lines([talk ? scriptAsk() : enter(id === 'free' ? 'hi' : sc.nodes[0].id)]); return { lines: L, analysis: null, done: false, mood: 'smile', source: st.ai ? 'ai' : 'local', resumed: false };
    },
    async reply(text) {
      text = String(text == null ? '' : text).slice(0, 600); if (!st.last.length) S.open(); if (st.done) return { lines: [], analysis: null, done: true, mood: st.mood, source: 'local' };
      const a = analyse(text); let notice = null;
      if (st.ai) {
        try {
          if (!window.AI || !AI.ready) throw { code: 'off' }; const n = (st.aiN || 0) + 1, r = await AI.chat({ scene: id, level: ['A1', 'B1', 'B2'][st.tier], last: n >= 10, messages: [...st.log.map(l => ({ role: l.who === 'me' ? 'user' : 'assistant', text: l.en })), { role: 'user', text }] });
          st.log.push({ who: 'me', en: text }); keep(text, a, r); st.aiN = n; st.ex++; if (n >= 10) st.done = true; st.mood = 'smile';
          return { lines: lines([{ en: r.reply, fr: r.replyFr }]), analysis: a, done: st.done, mood: st.mood, source: 'ai', ai: { corrections: r.corrections, relevant: r.relevant } };
        } catch (e) {
          st.ai = false; notice = { fr: ((window.AI && AI.message) ? AI.message(e && e.code) : 'Le mode IA ne répond pas.') + ' On continue avec le mode simple, sans IA.' };
          if (st.aiN) { st.log.push({ who: 'me', en: text }); keep(text, a); const q = talk ? scriptAsk() : ask(node(st.node), true); return { lines: lines([q]), analysis: a, done: false, mood: 'neutral', source: 'local', notice }; }
        }
      }
      st.log.push({ who: 'me', en: text }); if (text.trim()) keep(text, a); const L = lines(talk ? scriptStep(text) : step(text));
      const o = { lines: L, analysis: a, done: st.done, mood: st.mood, source: 'local' }; if (notice) o.notice = notice; return o;
    },
    hints() { if (st.done || !st.node) return []; if (talk) { const u = talk.turns[+st.node], h = u.models.map(m => ({ en: m[0], fr: m[1] })); if (h.length < 3 && u.help[0]) h.unshift({ en: u.help[0], fr: 'Début de phrase à compléter.' }); return h.slice(0, 3); } return hintsRaw(node(st.node)).slice(0, 3); },
    help() {
      if (st.done || !st.node) return null; if (talk) { const u = talk.turns[+st.node]; return { goal: u.goal, simple: { en: spoken(u.en), fr: spoken(u.fr) }, start: u.help.slice(0, 3), words: [] }; }
      const n = node(st.node), q = n.q.find(l => can(l, vars())); return { goal: n.g, simple: (o => ({ en: o.en, fr: o.fr }))(fill(q)), start: S.hints().map(h => h.en.split(' ').slice(0, h.en.split(' ').length > 3 ? 3 : 1).join(' ').replace(/[.,!?]$/, '') + '...').filter((s, i, z) => z.indexOf(s) === i), words: sc.words.slice(0, 5) };
    },
    recap() {
      const T = st.turns, chk = T.filter(t => t.chk), errs = T.flatMap(t => t.iss.filter(i => i.sev === 'error').map(i => ({ ...i, t }))), errors = {}; errs.forEach(e => { errors[e.cat] = (errors[e.cat] || 0) + 1; });
      const phrases = [], seen = {}; for (const e of errs) { const good = e.src !== 'ai' && e.t.cor ? e.t.cor : e.good, bad = e.src !== 'ai' && e.t.cor ? e.t.t : e.bad; if (good && !seen[good] && phrases.length < 3) { seen[good] = 1; phrases.push({ bad, good, why: e.why || '' }); } }
      const said = ' ' + norm(st.log.map(l => l.en).join(' . ')).n + ' ', W = sc ? sc.words : [], heard = W.filter(w => plain(w[0]).split('/').some(k => said.includes(k.replace(/^ *(a|an|the|to) |\.+/g, '').replace(/[^a-z ]/g, ' ').trim()))), words = [...heard, ...W.filter(w => !heard.includes(w))].slice(0, 6);
      const top = Object.keys(errors).sort((a, b) => errors[b] - errors[a])[0], avg = T.length ? T.reduce((a, t) => a + count(norm(t.t).n), 0) / T.length : 0;
      const fr = !T.length ? 'Lance-toi : une réponse de deux mots suffit pour commencer.' : top ? `Priorité pour la prochaine fois : ${CATS[top] || top}. ${errors[top]} ${errors[top] > 1 ? 'fautes repérées' : 'faute repérée'} ici.` : st.rep >= 3 ? 'Refais cette scène : les questions te seront déjà familières.' : avg < 4 ? 'La prochaine fois, ajoute « because » et une raison à une de tes réponses.' : 'Essaie une scène un peu plus difficile, ou refais celle-ci sans les aides.';
      return { exchanges: T.length, checked: chk.length, clean: chk.length ? chk.filter(t => !t.iss.some(i => i.sev === 'error') && !/french|unclear|empty/.test(t.st)).length : null, sure: chk.filter(t => t.sure).length, errors, total: errs.length, phrases, words, repeats: st.rep, avgWords: Math.round(avg * 10) / 10, finished: st.done && !st.quit, next: fr, nextCat: top || '', summary: `${T.length} ${T.length > 1 ? 'réponses' : 'réponse'}${chk.length ? `, ${errs.length} ${errs.length > 1 ? 'fautes repérées' : 'faute repérée'}` : ''}.`, memory: { play: st.play } };
    }
  };
  return S;
}

const meta = s => ({ id: s.id, who: s.who, title: s.title, place: s.place, lvl: s.lvl, world: s.world, goal: s.goal, kind: s.kind || 'scene' });
window.Dialog = {
  get LIST() { return [...D.SCENES.map(meta), { ...meta(D.FREE), themes: D.THEMES.map(t => ({ id: t.id, fr: t.fr })) }, ...((window.LU || {}).talks || []).map(t => ({ id: t.id, who: SCR[t.id] || 'emma', title: t.title, place: t.scene, lvl: t.lvl, job: t.job, world: SCW[t.id.split('-')[0]] || 'village', goal: `Dialogue guidé en ${t.turns.length} répliques.`, kind: 'script' }))]; },
  start, _norm: norm, _extract: extract
};
})();
