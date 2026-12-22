/* Popote — planification des repas & courses. Tout est enregistré sur le téléphone (localStorage). */
'use strict';

/* ---------- utilitaires ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur = n => (Math.round(n * 100) / 100).toFixed(2).replace('.', ',') + ' €';
const eur0 = n => Math.round(n) + ' €';
const uid = () => Math.random().toString(36).slice(2, 9);
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const DAYS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const DAYS_S = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const longDate = d => DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
const wd = d => (d.getDay() + 6) % 7; // 0 = lundi
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function norm(s) {
  return String(s).toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim().split(' ').map(w => w.length > 3 ? w.replace(/[sx]$/, '') : w).join(' ');
}
const fmtNum = n => { const r = Math.round(n * 10) / 10; return String(r).replace('.', ','); };

const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  book: '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.5 12h11.5l2-8H6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', check: '<path d="M5 12l5 5 9-10"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v7h14v-7"/>',
  swap: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', play: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M8 4v16M16 4v16"/>',
  leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l8-8"/>', fridge: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 10h14M9 5v2M9 13v3"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
const I = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const LOGO = `<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><rect x="1.5" y="1.5" width="61" height="61" rx="18" fill="#FFC93C" stroke="#2B1B10" stroke-width="3"/><path d="M15 31h34v9a10 10 0 0 1-10 10H25a10 10 0 0 1-10-10z" fill="#F0457A" stroke="#2B1B10" stroke-width="3" stroke-linejoin="round"/><path d="M11 31h42" stroke="#2B1B10" stroke-width="3.2" stroke-linecap="round"/><path d="M27 24c-3-3 3-5 0-9M37 24c-3-3 3-5 0-9" fill="none" stroke="#2B1B10" stroke-width="3" stroke-linecap="round"/></svg>`;

/* ---------- données ---------- */
const ING = {};
ING_RAW.trim().split('\n').forEach(l => {
  const [id, name, aisle, unit, pq, pl, price, al, tr, aka, flags] = l.split('|');
  const pcu = unit.startsWith('pc:') ? unit.slice(3) : null;
  ING[id] = { id, name, aisle, unit: pcu ? 'pc' : unit, pcu, pq: +pq, pl, price: +price, al: al ? al.split(',') : [], tr: tr ? tr.split(',') : [],
    keys: [norm(name), ...(aka ? aka.split(',').map(norm) : [])], flags: flags || '' };
});
RECIPES.forEach(r => {
  r.ing = r.ingStr.split(' ').map(p => { const [id, q] = p.split(':'); if (!ING[id]) console.warn('ingrédient inconnu', id, r.id); return { id, q: +q }; });
  const t = new Set(r.tags);
  r.ing.forEach(({ id }) => {
    const g = ING[id]; if (!g) return;
    if (['poulet', 'cuisse', 'poulet_e'].includes(id)) t.add('poulet');
    if (id.startsWith('boeuf')) t.add('boeuf');
    if (g.flags.includes('p')) t.add('porc');
    if (g.flags.includes('f') && id !== 'nuoc_mam' && id !== 'anchois') t.add('poisson');
    if (g.flags.includes('c')) t.add('fdm');
    if (g.aisle === 'fr') t.add('fromage');
  });
  if (r.ing.filter(x => ING[x.id] && ING[x.id].aisle === 'fl' && !['ail', 'persil', 'coriandre', 'basilic', 'menthe', 'sauge', 'citron', 'citron_v', 'oignon', 'gingembre'].includes(x.id)).length >= 3) t.add('legumes');
  if (r.ing.some(x => x.id === 'oeuf' && x.q >= 3)) t.add('oeuf');
  if (r.prep + r.cook <= 30) t.add('rapide');
  r.tags = [...t];
  r.time = r.prep + r.cook;
  r.allergens = [...new Set(r.ing.flatMap(x => ING[x.id] ? ING[x.id].al : []))];
  r.traces = [...new Set(r.ing.flatMap(x => ING[x.id] ? ING[x.id].tr : []))].filter(a => !r.allergens.includes(a));
});
const RICH = ['lasagnes', 'quiche', 'gratin_dauph', 'hachis', 'tartiflette', 'carbonara', 'croque', 'burger', 'mac_cheese', 'cassoulet', 'bourguignon', 'moussaka', 'falafels', 'brandade', 'chou_fleur', 'blanquette', 'petit_sale', 'pizza', 'quesadillas', 'butter_chicken', 'gnocchi_sauge', 'pates_four', 'gyros'];
/* Protéines (g par g, ml ou pièce d'ingrédient) : sert au filtre « Protéiné ». */
const PROT = { poulet: .23, cuisse: .18, poulet_e: .23, dinde: .24, boeuf_h: .2, boeuf_e: .22, boeuf_b: .2, porc_f: .21, porc_ps: .2, saucisse: .14, merguez: .15, steak_h: 20, steak: .22, jambon: .2, lardons: .15, chorizo: .24, saumon: .2, colin: .18, thon: .25, crevette: .2, poisson_pane: 7, oeuf: 6.5, tofu: .13, pois_ch: .07, lentille_v: .25, lentille_c: .25, haricot_r: .08, haricot_b: .08, feta: .17, chevre: .2, mozza: .2, emmental: .28, cheddar: .25, parmesan: .33, raclette: .24, yaourt: .09, yaourt_n: 5, fromage_b: .08, lait: .033, canard: 25, quinoa: .14, spaghetti: .12, penne: .12, fusilli: .12, macaroni: .12, tagliatelle: .12, lasagne: .12, riz: .07, basmati: .07, semoule: .12, boulgour: .12, flocons: .13, pain_c: 3, pain_mie: 2.5, baguette: 25, tortilla: 3, pita: 5, beurre_c: .25, amande: .21, noix: .15, pdt: .02, petit_pois: .05, soja_g: .03, gnocchi: .04, nouille_o: .1, nouille_r: .06, arborio: .07, polenta: .08, pate_p: 20, pate_b: 12, pate_f: 12 };
const CAT_RX = [['pizza', /pizza|calzone/i], ['burger', /burger|sloppy/i], ['tarte', /tarte|quiche|feuillet|pissaladi/i], ['wrap', /wrap|tacos|quesadilla|enchilada|fajita|burrito|nachos/i], ['sandwich', /sandwich|croque|panini|banh|bagnat|jambon-beurre|hot dog|club|pita|shawarma|souvlaki|gyros|kebab|grilled/i], ['curry', /curry|korma|tikka|massaman|biryani|dahl|dal\b|masala|aloo|palak/i], ['oeuf', /omelette|œufs?|frittata|chakchouka|shakshuka|piperade/i], ['gratin', /gratin|lasagne|parmentier|hachis|moussaka|cannelloni|tartiflette|pie\b/i], ['wok', /wok|saut[ée] |pad thai|chow|yakisoba|nasi|nouilles/i], ['mijote', /mijot|bourguignon|blanquette|goulash|tajine|daube|pot-au-feu|coq au vin|chili|cassoulet|navarin|mafé|maf[ée]|yassa|stroganoff|marengo|paprikash|carottes/i]];
RECIPES.forEach(r => {
  if (RICH.includes(r.id)) r.tags.push('gras');
  if (!r.gen) CAT_RX.forEach(([t, rx]) => { if (rx.test(r.name) && !r.tags.includes(t)) r.tags.push(t); });
  r.course = r.tags.includes('matin') ? 'matin' : (r.tags.includes('dessert') || r.tags.includes('gouter')) ? 'dessert' : 'plat';
  r.prot = Math.round(r.ing.reduce((s, x) => s + (PROT[x.id] || 0) * x.q, 0) / r.b);
  r.nn = norm(r.name);
});

/* envie : 3 = plat du quotidien qui donne envie, 1 = plat plus inhabituel (proposé moins souvent) */
const AP3 = new Set('chili lasagnes tagliatelles_bolo quiche gratin_dauph hachis basquaise blanquette omelette croque carbonara cantonais couscous bourguignon pizza tartiflette fajitas burger chowmein poulet_roti cesar burrito mac_cheese pates_four tortilla_esp quesadillas gyros penne_rosee alfredo salade_pates cannelloni calzone panini teriyaki riz_saute_crevettes tikka butter_chicken wrap_poulet_avocat tacos_boeuf nachos club_sandwich hot_dog nuggets boeuf_carottes paprikash stroganoff cottage_pie saucisses_puree steak_frites escalope_panee cordon_bleu fish_chips poisson_pane_puree tomates_farcies crepes_salees raclette steak_poivre soupe_oignon grilled_cheese salade_pdt aigre_doux paella papillote'.split(' '));
const AP1 = new Set('laksa wat bobotie okonomiyaki thieboudienne mapo_tofu palak_tofu aloo_gobi imam_bayildi chowder pasta_fagioli miso jollof soupe_pois_casses brandade buddha houmous_assiette'.split(' '));
RECIPES.forEach(r => { if (!r.gen) r.ap = AP3.has(r.id) ? 3 : AP1.has(r.id) ? 1 : 2; });
const COURSE_OF = { matin: 'matin', midi: 'plat', soir: 'plat', dessert: 'dessert' };
const MEAL_ORD = { matin: 0, midi: 1, soir: 2, dessert: 3 };
const MEAL_LBL = { matin: '🥐 Petit-déj', midi: '☀️ Midi', soir: '🌙 Soir', dessert: '🍰 Dessert' };
const mealCmp = (a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0) || MEAL_ORD[a.m] - MEAL_ORD[b.m];
const inCourse = (r, m) => m === 'matin' ? r.tags.includes('matin') : m === 'dessert' ? r.course === 'dessert' || (r.tags.includes('dessert')) : r.course === 'plat';
const isRich = r => r.tags.includes('gras');
const FAT = [['libre', 'Pas de limite', 'Je mange de tout, sans compter', '🍟', 99], ['moins', 'Un peu moins gras', 'Plats riches 2 fois par semaine maximum', '🥗', 2], ['peu', 'Moins gras', 'Plat riche 1 fois par semaine maximum', '🌿', 1], ['aucun', 'Le plus léger possible', 'Aucun plat riche', '🥦', 0]];
const fatLimit = () => (FAT.find(f => f[0] === S.prof.fat) || FAT[0])[4];
const REC = Object.fromEntries(RECIPES.map(r => [r.id, r]));
const ALG = Object.fromEntries(ALLERGENS.map(a => [a[0], a]));

/* ---------- état ---------- */
const KEY = 'popote-v1';
const DEFAULT = () => ({
  v: 1, onboarded: false, name: '',
  prof: { period: 'sem', amount: 60, preset: 60, store: '', storeDetail: '', adults: 2, kids: 0, diet: 'none', likes: [], dislikes: [], manual: [], allergies: [], strict: false,
    days: 7, weekdays: [0, 1, 2, 3, 4, 5, 6], meals: ['midi', 'soir'], tWeek: 30, tWeekend: 60, tMidi: null, favIng: [], level: 2, equip: ['p', 'f', 'mo'], fat: 'libre', staples: ['huile_o', 'huile', 'farine', 'sucre', 'moutarde', 'cumin', 'paprika', 'herbes_p', 'muscade'], leftovers: true, tol: null, eco: 'auto' },
  plan: null, favs: [], checked: {}, owned: {}, extra: [], pantry: [], spend: [], history: [], prices: {}, theme: 'auto'
});
let S;
try { S = Object.assign(DEFAULT(), JSON.parse(localStorage.getItem(KEY) || '{}')); S.prof = Object.assign(DEFAULT().prof, S.prof || {}); } catch (e) { S = DEFAULT(); }
/* garde-fou : un plat qui n'existe plus (catalogue modifié) est retiré du planning, sans toucher au reste */
function sanitize() {
  if (!S.prices || typeof S.prices !== 'object') S.prices = {};
  if (S.plan && Array.isArray(S.plan.slots)) S.plan.slots = S.plan.slots.filter(s => s && (s.r === null || REC[s.r]) && MEAL_ORD[s.m] !== undefined);
  else if (S.plan) S.plan = null;
}
sanitize();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Impossible d'enregistrer : mémoire du téléphone pleine ?"); } };
const ui = { tab: 'home', seq: null, i: 0, edit: false, day: null, recQ: '', recF: 'tout', avCat: 'Légumes', avQ: '', shopTab: 'liste', storeMode: false, ov: null, confirm: null };

/* ---------- calculs ---------- */
const storeF = () => (STORES.find(s => s[0] === S.prof.store) || [0, 1])[1];
const persons = () => S.prof.adults + S.prof.kids * 0.6;
const weekBudget = () => S.prof.period === 'mois' ? S.prof.amount * 12 / 52 : S.prof.amount;
/* Prix d'un paquet : le prix réel tapé par l'utilisateur s'il existe, sinon l'estimation moyenne ajustée à l'enseigne. */
const isReal = id => !!(S.prices && S.prices[id] && S.prices[id] > 0);
const packPrice = id => isReal(id) ? +S.prices[id] : ING[id].price * storeF();
const ingUnitPrice = id => packPrice(id) / ING[id].pq;
let PP = {};
const perPortion = r => r ? (PP[r.id] ?? (PP[r.id] = ingOf(r).reduce((s, x) => s + (ING[x.id] ? ingUnitPrice(x.id) * x.q / r.b : 0), 0))) : 0;
const recipeCost = (r, n) => perPortion(r) * n;
const filled = s => !!(s && s.r && REC[s.r]);

/* ---------- budget : cible + tolérance ---------- */
const periodTol = () => S.prof.tol != null ? +S.prof.tol : (S.prof.period === 'mois' ? 20 : 5);
const budgetOf = days => weekBudget() * days / 7;
function tolOf(days) { const sc = budgetOf(days) / Math.max(1, S.prof.amount); const t = periodTol() * sc; return [t, t * 2]; }
function budgetStatus(cost, days) {
  const B = budgetOf(days), [t1, t2] = tolOf(days), over = cost - B;
  const k = over <= 0.005 ? 'ideal' : over <= t1 + 0.005 ? 'ok' : over <= t2 + 0.005 ? 'exc' : 'over';
  return { k, B, over, t1, t2, cost };
}
const STATUS = { ideal: ['Dans le budget', 'var(--mint)', '✅'], ok: ['Léger dépassement, acceptable', 'var(--yel)', '👌'], exc: ['Dépassement exceptionnel', '#FF9F6B', '⚠️'], over: ['Budget dépassé', 'var(--pink)', '⛔'] };

function exclusionInfo() {
  const p = S.prof, flags = DIET_FLAGS[p.diet] || '';
  const cat = new Set(p.dislikes.map(norm)), man = p.manual.map(norm);
  const algs = new Set(p.allergies);
  const ex = {};
  for (const id in ING) {
    const g = ING[id]; let why = null;
    for (const f of flags) if (g.flags.includes(f)) why = 'régime';
    if (!why && g.al.some(a => algs.has(a))) why = 'allergie';
    if (!why && p.strict && g.tr.some(a => algs.has(a))) why = 'traces';
    if (!why && g.keys.some(k => cat.has(k))) why = 'aversion';
    if (!why && man.some(m => m && g.keys.some(k => (' ' + k + ' ').includes(' ' + m + ' ')))) why = 'aversion';
    if (why) ex[id] = why;
  }
  // ne pas aimer les carottes, c'est aussi ne pas aimer les carottes râpées (l'inverse n'est pas vrai)
  if (ex.carotte && !ex.carotte_r) ex.carotte_r = ex.carotte;
  return ex;
}
/* Adaptation : un ingrédient exclu mais pas indispensable est retiré, ou remplacé si possible.
   Les allergènes ne sont jamais « remplacés par un équivalent qui en contient » : le remplaçant passe lui aussi le filtre. */
const OPTIONAL = new Set(['oignon', 'oignon_r', 'oignon_v', 'echalote', 'ail', 'persil', 'coriandre', 'basilic', 'menthe', 'sauge', 'gingembre', 'piment', 'piment_p', 'cumin', 'paprika', 'curry_e', 'garam', 'herbes_p', 'muscade', 'cannelle', 'ras', 'origan', 'bouquet', 'celeri', 'olive', 'anchois', 'sesame', 'cacahuete', 'concentre', 'moutarde', 'citron', 'citron_v', 'wakame', 'soja_g', 'avocat', 'salade', 'baguette', 'champi', 'parmesan', 'emmental', 'lardons', 'jambon', 'chorizo', 'yaourt', 'creme', 'mais', 'poivron', 'epinard', 'petit_pois', 'navet', 'concombre', 'bouillon', 'gochujang', 'nuoc_mam', 'sucre', 'noix', 'amande', 'miel', 'vanille', 'pain_c', 'tomate', 'tomate_c', 'cheddar', 'creme_l', 'vin_b', 'vin_r', 'pesto', 'ketchup', 'bbq', 'mayo']);
const ESSENTIAL = { croque: ['emmental', 'jambon'], cesar: ['parmesan'], taboule: ['persil', 'menthe'], gnocchi_sauge: ['sauge'], aglio_olio: ['ail', 'piment'], quiche: ['lardons'], carbonara: ['lardons', 'parmesan'], tartiflette: ['lardons'], basquaise: ['poivron'], fajitas: ['poivron'], chakchouka: ['poivron'], curry_pc: ['garam'], butter_chicken: ['garam'], cantonais: ['jambon'], bibimbap: ['gochujang'], veloute_poireaux: [], potaufeu: ['navet'] };
const SUBST = { vin_r: ['bouillon', 1], vin_b: ['bouillon', 1], creme: ['creme_l'], creme_l: ['creme'], beurre: ['huile_o'], tagliatelle: ['spaghetti'], nouille_o: ['nouille_r'], riz: ['basmati'], basmati: ['riz'], huile_o: ['huile'], huile: ['huile_o'], nuoc_mam: ['soja_s'], cuisse: ['poulet'], poulet: ['cuisse'], lait_coco: ['creme_l'], cheddar: ['emmental'], emmental: ['cheddar'], mozza: ['emmental'], penne: ['macaroni'], macaroni: ['penne'], arborio: ['riz'], fusilli: ['penne'], spaghetti: ['penne'], yaourt: ['fromage_b'], fromage_b: ['yaourt'], tomate_c: ['tomate'], tomate: ['tomate_c'], poireau: ['oignon'], courge: ['patate_d'], patate_d: ['courge'], epinard_s: ['epinard'], haricot_v_s: ['haricot_v'], brocoli: ['chou_fleur'], chou_fleur: ['brocoli'], pois_ch: ['haricot_b'], haricot_b: ['pois_ch'], lentille_v: ['lentille_c'], lentille_c: ['lentille_v'], steak_h: ['boeuf_h', 250], boeuf_h: ['steak_h', 2] };
/* Équivalents moins chers (même usage) : appliqués si le budget est serré (ou toujours, selon le réglage). */
const ECO = { huile_o: 'huile', basmati: 'riz', tagliatelle: 'spaghetti', fusilli: 'penne', creme: 'creme_l', parmesan: 'emmental', epinard: 'epinard_s', haricot_v: 'haricot_v_s', cheddar: 'emmental', tomate_c: 'tomate', poulet_e: 'poulet', steak: 'boeuf_e', boeuf_b: 'boeuf_e' };
/* remplaçants qui changent la nature du plat : refusés si l'ingrédient donne son nom au plat */
const ALT = new Set(['poireau', 'courge', 'patate_d', 'brocoli', 'chou_fleur', 'pois_ch', 'haricot_b', 'lentille_v', 'lentille_c', 'tomate', 'tomate_c', 'poulet', 'cuisse', 'lait_coco', 'yaourt', 'fromage_b']);
let ECO_TRY = null, ECO_ACTIVE = false;
const ecoCheaper = (a, b) => ING[a] && ING[b] && a !== b && !EX[b] && ING[b].price / ING[b].pq < ING[a].price / ING[a].pq * 0.95;
/* l'ingrédient est-il cité dans le nom du plat ? (on ne sert pas une « calzone jambon » sans jambon) */
const GENERIC = new Set(['porc', 'viande', 'lait', 'riz', 'poisson', 'fromage', 'volaille', 'legume', 'fruit', 'pate', 'sauce', 'huile', 'sucre', 'pain', 'oeuf', 'creme', 'boeuf', 'poulet']);
const named = (r, id) => ING[id].keys.some((k, i) => (i === 0 || !GENERIC.has(k)) && k.length >= 3 && (' ' + r.nn + ' ').includes(' ' + k + ' '));
/* Remplaçants par rôle culinaire (du plus proche au plus éloigné). Le premier qui n'est pas exclu est retenu :
   une allergie ou un régime exclut aussi les remplaçants, donc rien d'interdit ne revient par la bande. */
const SUBR = {
  poisson_pane: ['steak_h', 'nuggets', 'cordon', 'colin'], saumon: ['colin', 'cabillaud', 'poulet'], colin: ['cabillaud', 'saumon', 'poulet'], cabillaud: ['colin', 'saumon', 'poulet'], morue: ['cabillaud', 'colin'],
  crevette: ['poulet', 'dinde', 'colin'], thon: ['poulet', 'jambon'], sardine: ['thon', 'maquereau'], maquereau: ['sardine', 'thon'], surimi: ['thon', 'crevette'],
  porc_f: ['poulet', 'dinde', 'boeuf_e'], porc_ps: ['boeuf_b', 'cuisse'], cote_porc: ['poulet', 'dinde'],
  lardons: ['bacon', 'jambon', 'poulet'], bacon: ['lardons', 'jambon', 'blanc_dinde'], jambon: ['blanc_dinde', 'poulet'], jambon_c: ['jambon', 'blanc_dinde'], chorizo: ['saucisse', 'poulet'],
  saucisse: ['chipolata', 'merguez', 'knacki', 'poulet'], merguez: ['chipolata', 'saucisse', 'poulet'], chipolata: ['saucisse', 'merguez', 'poulet'], knacki: ['saucisse', 'chipolata'], saucisse_f: ['saucisse', 'chipolata'],
  boeuf_e: ['porc_f', 'poulet', 'dinde'], boeuf_h: ['steak_h', 'poulet', 'dinde'], boeuf_b: ['porc_ps', 'cuisse'], steak: ['boeuf_e', 'porc_f', 'poulet'], steak_h: ['boeuf_h', 'poulet', 'dinde'], veau: ['dinde', 'poulet', 'porc_f'],
  poulet: ['cuisse', 'dinde', 'porc_f'], cuisse: ['poulet', 'dinde'], dinde: ['poulet', 'porc_f'], poulet_e: ['cuisse'], canard: ['cuisse'], nuggets: ['cordon', 'poisson_pane'], cordon: ['nuggets', 'steak_h'],
  tofu: ['poulet'],
  pois_ch: ['haricot_b', 'haricot_r', 'lentille_v'], haricot_b: ['pois_ch', 'haricot_r'], haricot_r: ['haricot_b', 'pois_ch'], lentille_v: ['lentille_c', 'pois_ch'], lentille_c: ['lentille_v'],
  courgette: ['aubergine', 'poivron', 'brocoli', 'champi'], aubergine: ['courgette', 'poivron'], poivron: ['courgette', 'tomate', 'carotte'], brocoli: ['haricot_v', 'chou_fleur', 'courgette'], chou_fleur: ['brocoli', 'courgette'],
  champi: ['champi_b', 'courgette'], champi_b: ['champi'], epinard: ['epinard_s', 'courgette'], epinard_s: ['epinard', 'courgette'], poireau: ['oignon', 'courgette'], courge: ['patate_d', 'carotte'], patate_d: ['pdt', 'courge', 'carotte'],
  haricot_v: ['haricot_v_s', 'brocoli'], haricot_v_s: ['haricot_v', 'brocoli', 'petit_pois'], petit_pois: ['haricot_v_s', 'mais'], carotte: ['courgette', 'petit_pois'], carotte_r: ['concombre', 'chou', 'radis'], tomate: ['tomate_c', 'poivron'], tomate_c: ['tomate'],
  concombre: ['tomate', 'radis'], avocat: ['tomate', 'concombre'], celeri: ['carotte'], navet: ['carotte', 'pdt'], chou: ['brocoli', 'carotte'], mais: ['petit_pois', 'tomate'], radis: ['concombre'], betterave: ['carotte', 'tomate'],
  chevre: ['feta', 'mozza', 'emmental'], feta: ['chevre', 'mozza'], mozza: ['emmental', 'feta'], emmental: ['cheddar', 'comte', 'mozza'], cheddar: ['emmental', 'comte'], comte: ['emmental', 'cheddar'], parmesan: ['comte', 'emmental'],
  raclette: ['emmental', 'comte'], reblochon: ['raclette', 'emmental'], burrata: ['mozza'], ricotta: ['boursin', 'mozza'], boursin: ['ricotta', 'chevre'], mascarpone: ['ricotta'],
  quinoa: ['boulgour', 'riz', 'semoule'], boulgour: ['semoule', 'quinoa', 'riz'], semoule: ['boulgour', 'riz'], polenta: ['semoule', 'pdt'], gnocchi: ['pdt', 'penne'], nouille_r: ['nouille_o', 'riz'], nouille_o: ['nouille_r', 'spaghetti'],
  lait_coco: ['creme_l'], pesto: ['pesto_r'], pesto_r: ['pesto'], passata: ['tomate_cc'], tomate_cc: ['passata']
};
/* portion habituelle (dans l'unité de l'ingrédient) : sert à convertir les quantités d'un remplaçant */
const DQ = { poulet: 125, cuisse: 200, dinde: 125, porc_f: 125, porc_ps: 150, cote_porc: 150, boeuf_e: 125, boeuf_b: 150, boeuf_h: 110, steak: 125, veau: 125, steak_h: 1, cordon: 1, nuggets: 130, poisson_pane: 2, knacki: 2, chipolata: 130, saucisse: 130, merguez: 130, saucisse_f: 100,
  saumon: 125, colin: 125, cabillaud: 125, morue: 100, crevette: 90, thon: 70, sardine: 70, maquereau: 80, surimi: 70, lardons: 50, bacon: 40, jambon: 60, jambon_c: 40, blanc_dinde: 60, chorizo: 40, tofu: 100, oeuf: 1.5, canard: 1, poulet_e: 350,
  pois_ch: 100, haricot_b: 100, haricot_r: 100, lentille_v: 60, lentille_c: 60, gnocchi: 125, pdt: 250, penne: 90, spaghetti: 90, riz: 75, polenta: 70, semoule: 70, lait_coco: 100, creme_l: 50,
  avocat: 0.5, concombre: 0.3, tomate: 100, radis: 0.25, carotte: 100, carotte_r: 100, chou: 0.2, brocoli: 150, chou_fleur: 0.25, courgette: 150, petit_pois: 100, mais: 70, poivron: 100 };
/* comment écrire le remplaçant dans le nom et les étapes (genre : m, f, p = pluriel) */
const FORMS = { steak_h: ['steak haché', 'm'], boeuf_h: ['bœuf haché', 'm'], nuggets: ['nuggets de poulet', 'p'], cordon: ['cordons bleus', 'p'], colin: ['colin', 'm'], cabillaud: ['cabillaud', 'm'], saumon: ['saumon', 'm'],
  poulet: ['poulet', 'm'], cuisse: ['poulet', 'm'], dinde: ['dinde', 'f'], porc_f: ['porc', 'm'], porc_ps: ['porc', 'm'], boeuf_e: ['bœuf', 'm'], boeuf_b: ['bœuf', 'm'], jambon: ['jambon', 'm'], blanc_dinde: ['blanc de dinde', 'm'],
  bacon: ['bacon', 'm'], lardons: ['lardons', 'p'], oeuf: ['œufs', 'p'], thon: ['thon', 'm'], maquereau: ['maquereau', 'm'], sardine: ['sardines', 'fp'], crevette: ['crevettes', 'fp'], saucisse: ['saucisses', 'fp'], chipolata: ['chipolatas', 'fp'],
  merguez: ['merguez', 'fp'], knacki: ['saucisses de Strasbourg', 'fp'], pois_ch: ['pois chiches', 'p'], haricot_b: ['haricots blancs', 'p'], haricot_r: ['haricots rouges', 'p'], lentille_v: ['lentilles', 'fp'], lentille_c: ['lentilles corail', 'fp'],
  aubergine: ['aubergines', 'fp'], courgette: ['courgettes', 'fp'], poivron: ['poivrons', 'p'], brocoli: ['brocoli', 'm'], chou_fleur: ['chou-fleur', 'm'], champi: ['champignons', 'p'], champi_b: ['champignons', 'p'], epinard: ['épinards', 'p'],
  epinard_s: ['épinards', 'p'], oignon: ['oignons', 'p'], carotte: ['carottes', 'fp'], carotte_r: ['carottes râpées', 'fp'], petit_pois: ['petits pois', 'p'], haricot_v: ['haricots verts', 'p'], haricot_v_s: ['haricots verts', 'p'], tomate: ['tomates', 'fp'], tomate_c: ['tomates cerises', 'fp'],
  courge: ['courge', 'f'], patate_d: ['patate douce', 'f'], pdt: ['pommes de terre', 'fp'], mais: ['maïs', 'm'], radis: ['radis', 'p'], concombre: ['concombre', 'm'], feta: ['feta', 'f'], chevre: ['chèvre', 'm'], mozza: ['mozzarella', 'f'],
  emmental: ['emmental', 'm'], cheddar: ['cheddar', 'm'], comte: ['comté', 'm'], raclette: ['raclette', 'f'], ricotta: ['ricotta', 'f'], boursin: ['fromage frais', 'm'], quinoa: ['quinoa', 'm'], boulgour: ['boulgour', 'm'], semoule: ['semoule', 'f'],
  riz: ['riz', 'm'], basmati: ['riz basmati', 'm'], penne: ['pâtes', 'p'], spaghetti: ['spaghetti', 'p'], macaroni: ['macaronis', 'p'], nouille_o: ['nouilles', 'fp'], nouille_r: ['nouilles de riz', 'fp'], creme_l: ['crème', 'f'], creme: ['crème', 'f'],
  pesto_r: ['pesto rouge', 'm'], pesto: ['pesto', 'm'], tomate_cc: ['tomates concassées', 'fp'], passata: ['coulis de tomate', 'm'], fromage_b: ['fromage blanc', 'm'], yaourt: ['yaourt', 'm'] };
const VOW = w => /^[aeiouyéèêàâîôœ]/i.test(w) || /^h(uile|erbe)/i.test(w);
function formOf(id) {
  if (FORMS[id]) return FORMS[id];
  const n = ING[id].name.replace(/\s*\(.*\)/, '').toLowerCase();
  return [n, /[sx]$/.test(n) ? 'p' : /e$/.test(n) ? 'f' : 'm'];
}
function withArt(prep, id) {
  const [w, g0] = formOf(id), g = g0 === 'fp' ? 'p' : g0, v = VOW(w), p = prep.toLowerCase().replace('’', "'");
  if (/^(au|aux|à la|à l')$/.test(p)) return (g === 'p' ? 'aux ' : v ? "à l'" : g === 'f' ? 'à la ' : 'au ') + w;
  if (/^(du|de la|de l'|des)$/.test(p)) return (g === 'p' ? 'des ' : v ? "de l'" : g === 'f' ? 'de la ' : 'du ') + w;
  if (/^(de|d')$/.test(p)) return (v ? "d'" : 'de ') + w;
  if (/^(le|la|l'|les)$/.test(p)) return (g === 'p' ? 'les ' : v ? "l'" : g === 'f' ? 'la ' : 'le ') + w;
  return w;
}
/* repère dans un texte les mots qui désignent l'ingrédient (on compare les mots normalisés) */
function spanOf(text, keys) {
  const toks = [...text.matchAll(/[\p{L}\p{N}]+/gu)].map(m => ({ i: m.index, e: m.index + m[0].length, n: norm(m[0]) }));
  let best = null;
  for (const k of keys) {
    const kw = k.split(' '); if (k.length < 3) continue;
    for (let i = 0; i + kw.length <= toks.length; i++) {
      if (kw.every((w, j) => toks[i + j].n === w) && (!best || kw.length > best.len)) { best = { s: toks[i].i, e: toks[i + kw.length - 1].e, len: kw.length }; break; }
    }
  }
  return best;
}
const PREP = /(^|[\s(,&'’-])(au|aux|à la|à l['’]|du|de la|de l['’]|des|de|d['’]|le|la|l['’]|les)\s*$/iu;
const cap = (s, up) => up ? s.charAt(0).toUpperCase() + s.slice(1) : s;
/* clés de l'ingrédient qui peuvent le désigner dans ce plat (les mots génériques seulement si rien d'autre ne les porte) */
function nameKeys(id, others, skip = []) {
  return ING[id].keys.filter((k, i) => k.length >= 3 && !skip.includes(k) && (i === 0 || !GENERIC.has(k) || !others.some(o => o !== id && ING[o] && ING[o].keys.includes(k))));
}
function swapIn(text, keys, to) {
  for (let n = 0; n < 4; n++) {
    const sp = spanOf(text, keys); if (!sp) break;
    let a = sp.s; const before = text.slice(0, a), m = before.match(PREP);
    let rep = formOf(to)[0];
    if (m) { a = before.length - m[0].length + m[1].length; rep = withArt(m[2], to); }
    rep = rep.replace(/' /, "'");
    // accord de l'adjectif qui suit : « poivrons grillés » → « courgettes grillées »
    const g = formOf(to)[1], end = { m: 'é', f: 'ée', p: 'és', fp: 'ées' }[g];
    const rest = text.slice(sp.e).replace(/^(\s+)(grill|poêl|saut|brais|marin|hach|pan|râp|éminc|rôt|farc)(é|i)(e?)(s?)(?![\p{L}])/u, (m0, s0, st, v) => s0 + st + (v === 'i' ? end.replace('é', 'i') : end));
    text = text.slice(0, a) + cap(rep, a === 0 || /[.!?]\s*$/.test(text.slice(0, a))) + rest;
  }
  return text;
}
function tidy(t) {
  return t.replace(/\(\s*\)/g, '').replace(/(^|\s)-(?=\s|$)|(\S)-(?=\s|$)/g, '$1$2').replace(/([,&])\s*([,&.])/g, '$2').replace(/\s+([,.])/g, '$1').replace(/\s(?:&|,)?\s*sauce(?=\s*(?:[,&]|$))/gi, '').replace(/\s{2,}/g, ' ')
    .replace(/^[\s,&]+|[\s,&]+$/g, '').replace(/\s(&|et|avec)$/i, '').trim();
}
/* retire l'ingrédient d'un texte ; null si c'est le cœur du plat (« Soupe à l'oignon » sans oignon) */
const MODP = /(^|[\s,&])(au|aux|à la|à l['’]|du|de la|de l['’]|des|de|d['’]|avec(?: des| du| de la| de l['’])?)\s*$/iu;
const ARTP = /(^|[\s,&])(le|la|les|l['’])\s*$/iu;
function dropFrom(text, keys, head = true) {
  for (let n = 0; n < 3; n++) {
    const sp = spanOf(text, keys); if (!sp) return text;
    let before = text.slice(0, sp.s), after = text.slice(sp.e);
    if (head && !before.trim() && !/^\s*(,|&|et\s|-)/.test(after)) return null;
    // « Soupe à l'oignon », « Velouté de carottes » : l'ingrédient complète directement le premier mot
    if (head && /^\s*[\p{L}-]+\s+(?:à|à la|à l['’]|au|aux|de|d['’]|du|des)\s*$/iu.test(before)) return null;
    const mm = before.match(MODP), am = !mm && before.match(ARTP);
    if (mm) text = before.slice(0, before.length - mm[0].length + mm[1].length).replace(/\s+$/, '') + after;
    else {
      if (am) before = before.slice(0, before.length - am[0].length + am[1].length);
      if (/(,|&|\set|-)\s*$/.test(before)) before = before.replace(/\s*(,|&|\set|-)\s*$/, '');
      else after = after.replace(/^\s*(,|&|et\s|-)\s*/, ' ');
      text = before.replace(/\s+$/, '') + (/^[,.]/.test(after) ? '' : ' ') + after.replace(/^\s+/, '');
    }
    text = tidy(text);
    if (!text) return null;
    if (head) text = cap(text, true);
  }
  return text;
}
function dropFromSteps(steps, keys) {
  return steps.map(st => st.split(/(?<=[.!?])\s+/).map(s => {
    if (!spanOf(s, keys)) return s;
    const t = dropFrom(s, keys, false);
    return t && t.replace(/\[\d+\]/g, '').split(/\s+/).filter(Boolean).length >= 3 ? t : (s.match(/\[\d+\]/) ? '' + s.match(/\[\d+\]/)[0] : '');
  }).filter(Boolean).join(' ')).map(s => s.trim()).filter(s => s && !/^\[\d+\]$/.test(s));
}
function convQ(from, to, q, n) {
  const a = ING[from], b = ING[to];
  if (DQ[from] && DQ[to]) { const v = q / DQ[from] * DQ[to]; return b.unit === 'pc' ? Math.max(0.5, Math.round(v * 2) / 2) : Math.round(v / 5) * 5 || v; }
  return a.unit === b.unit ? q : null;
}
/* Ingrédients adorés : ajoutés (une seule fois par plat) dans les plats où ils vont bien, jamais s'ils sont exclus ou allergènes. */
const FAV = [['chevre', 'Chèvre', '🐐', 40], ['feta', 'Feta', '🧀', 40], ['mozza', 'Mozzarella', '🧀', 50], ['parmesan', 'Parmesan', '🧀', 15], ['comte', 'Comté', '🧀', 25], ['lardons', 'Lardons', '🥓', 50], ['bacon', 'Bacon', '🥓', 30],
  ['champi', 'Champignons', '🍄', 75], ['avocat', 'Avocat', '🥑', 0.5], ['tomate_c', 'Tomates cerises', '🍅', 60], ['olive', 'Olives', '🫒', 20]];
const STRONG = ['feta', 'chevre', 'mozza', 'burrata', 'raclette', 'reblochon', 'ricotta', 'boursin', 'comte', 'parmesan', 'cheddar'];
const FAV_HOW = { chevre: 'Ajoute le chèvre émietté au moment de servir.', feta: 'Ajoute la feta émiettée au moment de servir.', mozza: 'Ajoute la mozzarella en morceaux (passe-la au four 3 min si tu veux qu\'elle fonde).', parmesan: 'Parsème de parmesan au moment de servir.', comte: 'Ajoute le comté râpé ou en dés au moment de servir.',
  lardons: 'Fais dorer les lardons à la poêle et ajoute-les. [5]', bacon: 'Fais dorer le bacon en lanières et ajoute-le. [4]', champi: 'Fais poêler les champignons émincés et ajoute-les. [5]', avocat: "Ajoute l'avocat en tranches.", tomate_c: 'Ajoute les tomates cerises coupées en deux.', olive: 'Ajoute les olives.' };
function favFits(r, id, ids) {
  if (r.course !== 'plat' || ids.includes(id) || r.tags.some(t => ['as', 'in', 'mx', 'curry', 'soupe', 'dessert', 'matin'].includes(t))) return false;
  const n = r.name, has = f => ids.some(x => ING[x] && f(ING[x]));
  if (/curry|tandoori|mexicaine|soja|teriyaki|coco|barbecue|satay|cacahu|aigre/i.test(n)) return false;
  // on regarde le type de plat (premier mot du nom), pas un accompagnement : « Côtes de porc & coquillettes » n'est pas un plat de pâtes
  const PAT = /^(p[aâ]tes|penne|spaghetti|fusilli|coquillettes|macaronis?|tagliatelles?|gnocchis?|raviolis|tortellinis|gratin de p[aâ]tes)/i, SAL = /^salade/i, OEUF = /^(omelette|frittata|œufs (brouillés|au plat))/i,
    TAR = /^(quiche|tarte|pizza|tartines?|bruschettas?|croque|feuilleté)/i, WR = /^(wraps?|pitas?|sandwichs?)/i, GR = /^(gratin|tartiflette|pommes de terre au four)/i;
  const fish = has(g => /[fc]/.test(g.flags)), meat = has(g => /[mfc]/.test(g.flags));
  if (['chevre', 'feta', 'mozza', 'parmesan', 'comte'].includes(id)) {
    if (ids.some(x => STRONG.includes(x))) return false;
    if (id === 'parmesan' || id === 'comte') return PAT.test(n) || GR.test(n) || /^risotto/i.test(n);
    if (fish && !SAL.test(n)) return false;
    return PAT.test(n) || SAL.test(n) || OEUF.test(n) || TAR.test(n) || (id !== 'mozza' && (WR.test(n) || GR.test(n)));
  }
  if (id === 'lardons' || id === 'bacon') return !meat && (PAT.test(n) || SAL.test(n) || OEUF.test(n) || TAR.test(n) || GR.test(n));
  if (id === 'champi') return !fish && !ids.includes('champi_b') && (PAT.test(n) || OEUF.test(n) || TAR.test(n) || /^(risotto|riz sauté|poêlée)/i.test(n));
  if (id === 'avocat') return SAL.test(n) || WR.test(n);
  if (id === 'tomate_c') return !ids.some(x => /^tomate|passata/.test(x)) && (SAL.test(n) || PAT.test(n) || WR.test(n));
  if (id === 'olive') return SAL.test(n) || /^(pizza|tarte)/i.test(n) || /provençale/i.test(n) && PAT.test(n);
  return false;
}
const hstr = t => { let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
function adapt(r) {
  const fail = { ok: false, ing: r.ing, removed: [], subs: [], eco: [] };
  const ing = [], removed = [], subs = [], eco = [], ess = ESSENTIAL[r.id] || r.ess || [];
  const orig = r.ing.map(x => x.id), taken = new Set(orig);
  for (const x of r.ing) {
    let id = x.id, q = x.q;
    if (EX[id]) {
      const flat = SUBST[id], cands = [...(flat ? [flat[0]] : []), ...(SUBR[id] || [])];
      let to = null, tq = null;
      for (const c of cands) {
        if (!ING[c] || EX[c] || (taken.has(c) && c !== id)) continue;
        let cq = convQ(id, c, q, r.b);
        if (cq == null && flat && c === flat[0] && flat[1] != null) cq = flat[1];
        if (cq == null) continue;
        to = c; tq = cq; break;
      }
      const opt = OPTIONAL.has(id) && !ess.includes(id);
      /* un aromate ou une garniture facultative : on l'enlève plutôt que de le remplacer par autre chose */
      if (to && !(opt && !named(r, id) && !SUBST[id] && !['champi', 'poivron', 'epinard', 'tomate', 'tomate_c', 'petit_pois', 'mais', 'lardons', 'jambon', 'chorizo', 'cheddar', 'emmental', 'parmesan', 'creme', 'creme_l'].includes(id))) {
        subs.push([id, to]); taken.add(to); id = to; q = tq;
      } else if (opt) { removed.push(id); continue; }
      else return fail;
    }
    if (ECO_ACTIVE && ECO[id] && ecoCheaper(id, ECO[id]) && !named(r, id) && !taken.has(ECO[id])) { eco.push([id, ECO[id]]); id = ECO[id]; }
    ing.push({ id, q });
  }
  // un ingrédient adoré, dans un plat sur deux où il va bien (pour ne pas en mettre partout)
  const added = [];
  for (const id of (S.prof.favIng || [])) {
    const f = FAV.find(x => x[0] === id); if (!f || !ING[id] || EX[id] || added.length) continue;
    if (favFits(r, id, ing.map(x => x.id)) && hstr(r.id + id) % 2 === 0) { added.push(id); ing.push({ id, q: f[3] * r.b }); }
  }
  const m = {}; ing.forEach(x => { m[x.id] = (m[x.id] || 0) + x.q; });
  const fin = Object.keys(m);
  /* nom et étapes réécrits : « Burger de poisson pané » → « Burger de steak haché », « sans citron » retiré du nom */
  let name = r.name, steps = r.steps;
  for (const [a, b] of subs) {
    const ks = nameKeys(a, fin.concat(orig), ING[b].keys);
    name = swapIn(name, ks, b); steps = steps.map(s => swapIn(s, ks, b));
  }
  for (const a of removed) {
    const ks = nameKeys(a, fin.concat(orig));
    const nm = dropFrom(name, ks); if (nm == null) return fail;
    name = nm; steps = dropFromSteps(steps, ks);
  }
  for (const a of added) { name += ` (+ ${formOf(a)[0]})`; steps = [...steps.slice(0, -1), FAV_HOW[a], ...steps.slice(-1)]; }
  // sécurité : le nom ne doit plus citer un ingrédient exclu
  const nn = norm(name);
  if ([...removed, ...subs.map(s => s[0])].some(a => nameKeys(a, fin).some(k => !fin.some(o => ING[o].keys.includes(k)) && (' ' + nn + ' ').includes(' ' + k + ' ')))) return fail;
  return { ok: true, ing: fin.map(id => ({ id, q: m[id] })), removed, subs, eco, added, name: name === r.name ? null : name, steps: steps === r.steps ? null : steps, nn: name === r.name ? r.nn : nn };
}
let EX = {}, ADAPT = {}, ELIG = null, POOLS = {}, MAINS = {};
function refreshEx() {
  EX = exclusionInfo();
  ECO_ACTIVE = ECO_TRY != null ? ECO_TRY : (S.prof.eco === 'on' || (S.prof.eco === 'auto' && !!(S.plan && S.plan.eco)));
  ADAPT = {}; PP = {}; ELIG = null; POOLS = {};
  MAINS = {};
  RECIPES.forEach(r => { ADAPT[r.id] = adapt(r); });
  // un plat adapté qui porterait le même nom qu'un autre plat proposé : on garde l'original
  const seen = new Set(RECIPES.filter(r => ADAPT[r.id].ok && !ADAPT[r.id].name).map(r => r.nn));
  RECIPES.forEach(r => { const a = ADAPT[r.id]; if (a.ok && a.name) { if (seen.has(a.nn)) ADAPT[r.id] = { ...a, ok: false }; else seen.add(a.nn); } });
}
refreshEx();
const ingOf = r => (ADAPT[r.id] || {}).ing || r.ing;
const nameOf = r => (ADAPT[r.id] || {}).name || r.name;
const stepsOf = r => (ADAPT[r.id] || {}).steps || r.steps;
const nnOf = r => (ADAPT[r.id] || {}).nn || r.nn;
const isAdapted = r => ADAPT[r.id] && (ADAPT[r.id].removed.length || ADAPT[r.id].subs.length || ADAPT[r.id].eco.length || (ADAPT[r.id].added || []).length);
const recipeAllowed = r => !!(r && ADAPT[r.id] && ADAPT[r.id].ok);
function recipeFits(r) {
  const p = S.prof;
  if (!recipeAllowed(r)) return false;
  if (r.diff > p.level) return false;
  if (r.eq.some(e => !p.equip.includes(e))) return false;
  return true;
}
const eligible = () => ELIG || (ELIG = RECIPES.filter(recipeFits));
/* plats possibles pour un repas donné, et la même liste triée du moins cher au plus cher */
const poolFor = m => POOLS[m] || (POOLS[m] = eligible().filter(r => inCourse(r, m)));
const cheapFor = m => POOLS['$' + m] || (POOLS['$' + m] = poolFor(m).slice().sort((a, b) => perPortion(a) - perPortion(b)));
function poolAdvice() {
  if (!S.plan) return '';
  const p = S.prof, el = poolFor('soir'), need = S.plan.slots.filter(s => !s.rest && (s.m === 'midi' || s.m === 'soir')).length;
  const inTime = el.filter(r => r.time <= p.tWeek).length;
  if (el.length >= Math.max(need * 3, 30) && inTime >= Math.min(need * 2, 20)) return '';
  const plats = RECIPES.filter(r => r.course === 'plat');
  const why = [];
  const byEx = plats.length - plats.filter(recipeAllowed).length;
  const byLvl = plats.filter(r => recipeAllowed(r) && r.diff > p.level).length;
  const byEq = plats.filter(r => recipeAllowed(r) && r.diff <= p.level && r.eq.some(e => !p.equip.includes(e))).length;
  if (byEx) why.push([byEx, 'à cause des aliments exclus ou du régime', 'avers']);
  if (byLvl) why.push([byLvl, 'à cause du niveau en cuisine', 'plan']);
  if (byEq) why.push([byEq, "à cause de l'équipement", 'plan']);
  if (inTime < 20) why.push([el.length - inTime, `parce qu'ils prennent plus de ${p.tWeek} min (temps max en semaine)`, 'plan']);
  return `<div class="card" style="background:var(--yel);color:#2B1B10"><b style="font:600 18px var(--f1)">${el.length} plats possibles pour toi</b>
    <p style="margin:6px 0">Dont ${inTime} en ${p.tWeek} min ou moins. Plats écartés :</p>
    <ul style="margin:0 0 8px;padding-left:20px">${why.filter(w => w[0] > 0).map(w => `<li>${w[0]} ${w[1]}</li>`).join('')}</ul>
    <div class="acts">${[...new Set(why.map(w => w[2]))].map(g => `<button class="btn small sec" data-a="edit" data-v="${g}">${g === 'avers' ? 'Revoir mes exclusions' : 'Revoir temps, niveau, équipement'}</button>`).join('')}</div></div>`;
}
const algOf = r => [...new Set(ingOf(r).flatMap(x => ING[x.id] ? ING[x.id].al : []))];
const traceWarn = r => { const al = algOf(r); return [...new Set(ingOf(r).flatMap(x => ING[x.id] ? ING[x.id].tr : []))].filter(a => !al.includes(a) && S.prof.allergies.includes(a)); };

/* pantry */
function pantryMap() {
  const m = {};
  S.pantry.forEach(p => { if (!p.ing) return; const q = parseFloat(String(p.qty || '').replace(',', '.')); m[p.ing] = (m[p.ing] || 0) + (isNaN(q) ? Infinity : q); });
  return m;
}
const daysLeft = p => p.exp ? Math.round((parse(p.exp) - today()) / 864e5) : null;
const expiring = () => S.pantry.filter(p => { const d = daysLeft(p); return d !== null && d <= 3; }).sort((a, b) => daysLeft(a) - daysLeft(b));


/* ---------- Diversité : les ingrédients principaux (viande, poisson, légumineuse, féculent, légume, fromage, sauce)
   sont comptés sur toute la semaine. Le budget ne peut pas dépasser ces plafonds. ---------- */
const DIVK = { spaghetti: 'pates', penne: 'pates', fusilli: 'pates', macaroni: 'pates', tagliatelle: 'pates', coquillettes: 'pates', lasagne: 'pates', riz: 'riz', basmati: 'riz', arborio: 'riz', poulet: 'poulet', cuisse: 'poulet', poulet_e: 'poulet',
  boeuf_h: 'hache', steak_h: 'hache', creme: 'creme', creme_l: 'creme', passata: 's_tomate', tomate_cc: 's_tomate', epinard_s: 'epinard', haricot_v_s: 'haricot_v', nouille_r: 'nouilles', nouille_o: 'nouilles', lentille_c: 'lentille', lentille_v: 'lentille',
  pate_b: 'pate_tarte', pate_f: 'pate_tarte', pate_p: 'pate_tarte', saucisse_f: 'saucisse', chipolata: 'saucisse', knacki: 'saucisse', merguez: 'saucisse', pain_c: 'pain', pain_mie: 'pain', baguette: 'pain', pain_b: 'pain', pain_hd: 'pain', pita: 'pain',
  frites: 'pdt', carotte_r: 'carotte', raviolis: 'pates_f', tortellini: 'pates_f', champi_b: 'champi', tomate_c: 'tomate', boeuf_e: 'boeuf', boeuf_b: 'boeuf', steak: 'boeuf', boeuf_p: 'boeuf', porc_f: 'porc', porc_ps: 'porc', cote_porc: 'porc', blanc_dinde: 'dinde',
  pesto_r: 'pesto', legumes_p: 'poelee', legumes_w: 'poelee', jambon_c: 'jambon', nuggets: 'pane', cordon: 'pane', poisson_pane: 'pane' };
const LEGSEC = new Set(['pois_ch', 'haricot_r', 'haricot_b', 'lentille', 'pois_c']);
/* garnitures que tout le monde met partout (emmental râpé, parmesan) : elles peuvent revenir sans souci */
const DIV_SKIP = new Set(['emmental', 'parmesan', 'salade', 'romaine', 'oignon', 'oignon_r', 'oignon_v', 'echalote', 'ail', 'persil', 'coriandre', 'basilic', 'menthe', 'sauge', 'gingembre', 'piment', 'citron', 'citron_v', 'beurre', 'lait', 'farine', 'flocons', 'yaourt', 'yaourt_n', 'fromage_b',
  'mascarpone', 'soja_s', 'nuoc_mam', 'miso', 'wakame', 'gochujang', 'concentre', 'olive', 'anchois', 'pomme', 'banane', 'poire', 'orange', 'fruits_r']);
const DIV_IN = new Set(['fl', 'bo', 'ch', 'po', 'co', 'cr', 'fr', 'fe', 'mo', 'su', 'bl']), DIV_EP = new Set(['pesto', 'pesto_r', 'curry_p', 'lait_coco']);
const DIV3 = new Set(['poulet', 'hache', 'oeuf', 'pates', 'riz', 'pdt', 'creme', 's_tomate', 'carotte', 'tomate', 'pain']);
const divCap = k => LEGSEC.has(k) ? 1 : DIV3.has(k) ? 3 : 2;
function mainsOf(r) {
  if (MAINS[r.id]) return MAINS[r.id];
  const ks = new Set();
  if (r.course === 'plat') ingOf(r).forEach(x => {
    const g = ING[x.id]; if (!g || DIV_SKIP.has(x.id) || !(DIV_IN.has(g.aisle) || DIV_EP.has(x.id))) return;
    const per = x.q / r.b;
    if (g.unit === 'pc' ? per >= 0.4 : per >= (g.aisle === 'fr' ? 18 : 25)) ks.add(DIVK[x.id] || x.id);
  });
  return (MAINS[r.id] = [...ks]);
}
const hasLeg = ks => ks.some(k => LEGSEC.has(k));
function divOk(r, cnt, sc) {
  if (r.course !== 'plat') return true;
  const ks = mainsOf(r);
  for (const k of ks) if ((cnt[k] || 0) + 1 > Math.max(1, Math.round(divCap(k) * sc))) return false;
  return !(hasLeg(ks) && (cnt.$leg || 0) + 1 > Math.max(1, Math.round(2 * sc)));
}
function divAdd(cnt, r) { if (r.course !== 'plat') return; const ks = mainsOf(r); ks.forEach(k => { cnt[k] = (cnt[k] || 0) + 1; }); if (hasLeg(ks)) cnt.$leg = (cnt.$leg || 0) + 1; }
const divCount = (slots, ex) => { const c = {}; slots.forEach(s => { if (s !== ex && !s.rest && filled(s)) divAdd(c, REC[s.r]); }); return c; };
/* pénalité douce : un ingrédient déjà servi cette semaine rend le plat un peu moins prioritaire */
const divPen = (r, cnt) => r.course !== 'plat' ? 0 : mainsOf(r).reduce((s, k) => s + (cnt[k] || 0) * (DIV3.has(k) ? 0.5 : 1), 0);
/* deux plats presque identiques (« steak haché & frites » puis « steak haché, frites & salade ») : refusé dans la même semaine */
function twin(r, others) {
  if (r.course !== 'plat') return false;
  const a = mainsOf(r); if (a.length < 2) return false;
  return others.some(o => { if (o === r || o.course !== 'plat') return false; const b = mainsOf(o), sh = a.filter(k => b.includes(k)).length; return sh >= 2 && sh >= Math.min(a.length, b.length) * 0.66; });
}
/* même viande / poisson deux repas de suite (ex. steak haché jeudi soir puis vendredi midi) : évité */
const PROTK = new Set(['poulet', 'hache', 'boeuf', 'porc', 'dinde', 'saucisse', 'pane', 'jambon', 'oeuf', 'tofu', 'lardons', 'bacon']);
const protKeys = r => r.course !== 'plat' ? [] : mainsOf(r).filter(k => PROTK.has(k) || LEGSEC.has(k) || (ING[k] && /[mfc]/.test(ING[k].flags)));
const shareProt = (r, others) => { const a = protKeys(r); return a.length > 0 && others.some(o => o && o !== r && protKeys(o).some(k => a.includes(k))); };
function nearOf(slots, s) {
  const ps = slots.filter(x => !x.rest && filled(x) && REC[x.r].course === 'plat' || x === s).sort(mealCmp), i = ps.indexOf(s);
  return ps.slice(Math.max(0, i - 2), i).concat(ps.slice(i + 1, i + 3)).filter(x => x !== s && filled(x)).map(x => REC[x.r]);
}
/* les plafonds sont pensés pour ~12 plats (une semaine midi + soir avec quelques restes) */
const divScale = n => Math.max(0.5, n / 12);

/* ---------- génération du planning ---------- */
const histSet = (k = 3) => new Set(S.history.slice(0, k).flatMap(h => h.recipes || []));
/* nombre de fois qu'un plat est sorti dans les 20 derniers plannings : anti-répétition sur l'année */
const histCount = () => { const c = {}; S.history.forEach(h => (h.recipes || []).forEach(id => { c[id] = (c[id] || 0) + 1; })); return c; };
function newCtx(days) {
  const t = mealTarget();
  return { used: {}, lastProt: null, tgt: t, pantry: pantryMap(), exp: new Set(expiring().map(p => p.ing)), hist: histSet(2), hc: histCount(), month: today().getMonth() + 1, tpl: {}, ing: {}, sc: 1 };
}
function score(r, ctx, m = 'soir') {
  let s = Math.random() * 2.2;
  const likes = S.prof.likes;
  s += r.tags.filter(t => likes.includes(t)).length * 1.3;
  if (S.favs.includes(r.id)) s += 1.6;
  if (fatLimit() < 99 && r.tags.includes('leger')) s += 1;
  const pm = ctx.pantry || {};
  ingOf(r).forEach(x => { if (ctx.exp && ctx.exp.has(x.id)) s += 3; else if (pm[x.id]) s += 0.4; });
  const over = perPortion(r) - ((ctx.tgt || {})[m] || 3);
  if (over > 0) s -= over * 3;
  const used = ctx.used[r.id] || 0; s -= used * 8;
  if ((ctx.recent || []).includes(r.id)) s -= 12;
  if (ctx.hist && ctx.hist.has(r.id)) s -= 5;
  if (ctx.hc) s -= (ctx.hc[r.id] || 0) * 1.5;
  if (r.season) s += r.season.includes(ctx.month || 1) ? 0.6 : -2.5;
  s += ((r.ap || 2) - 2) * 0.9;
  if (r.course === 'plat') {
    s -= divPen(r, ctx.ing || {}) * 0.6;
    const f = fam(r), same = (ctx.fams || []).filter(x => x === f).length;
    if (f !== 'autre') s -= same * 2.5;
    if ((ctx.fams || []).slice(-1)[0] === f && f !== 'autre') s -= 2;
    if (ctx.lastProt && prot(r) === ctx.lastProt) s -= 1.5;
    s -= ((ctx.tpl || {})[tpl(r)] || 0) * 3;
    if (f === 'soupe' && (ctx.soupe || 0) >= 2) s -= 6;
  }
  return s;
}
function prot(r) { for (const t of ['poulet', 'boeuf', 'porc', 'poisson', 'fdm']) if (r.tags.includes(t)) return t; return r.tags.includes('legumineuse') ? 'leg' : 'veg'; }
function fam(r) { for (const t of ['pates', 'riz', 'soupe', 'salade', 'pdt', 'streetfood']) if (r.tags.includes(t)) return t; return 'autre'; }
/* « modèle » d'un plat : évite d'avoir 4 currys ou 4 gratins dans la même semaine */
const tpl = r => r.gen ? r.id.split('_')[1] : 'c' + fam(r);
function pickRecipe(pool, ctx, tmax, exclude = [], m = 'soir') {
  const base = pool.filter(r => !exclude.includes(r.id));
  const u = r => ctx.used[r.id] || 0;
  // 1) jamais servi et dans le temps  2) jamais servi, un peu plus long  3) le moins servi dans le temps  4) n'importe lequel
  const dv = r => divOk(r, ctx.ing || {}, ctx.sc || 1) && !(fam(r) === 'soupe' && (ctx.soupe || 0) >= Math.max(1, Math.round(2 * (ctx.sc || 1)))) && ((ctx.tpl || {})[tpl(r)] || 0) < 2 && !twin(r, ctx.dishes || []);
  const pv = r => !shareProt(r, ctx.near || []);
  // le temps choisi est respecté, avec 5 minutes de marge au plus (30 min → jusqu'à 35 min)
  const tl = tmax + 5;
  const tiers = [r => !u(r) && r.time <= tmax && dv(r) && pv(r), r => !u(r) && r.time <= tl && dv(r) && pv(r), r => !u(r) && r.time <= tl && dv(r), r => !u(r) && r.time <= tl, r => r.time <= tl, () => true];
  let c = [];
  for (const f of tiers) { c = base.filter(f); if (c.length) break; }
  if (!c.length) c = pool;
  if (!c.length) return null;
  let best = null, bs = -1e9;
  c.forEach(r => { const s = score(r, ctx, m); if (s > bs) { bs = s; best = r; } });
  return best;
}
function note(ctx, r) {
  ctx.used[r.id] = (ctx.used[r.id] || 0) + 1;
  if (r.course !== 'plat') return;
  divAdd(ctx.ing, r); (ctx.dishes = ctx.dishes || []).push(r); ctx.near = [...(ctx.near || []), r].slice(-2);
  ctx.lastProt = prot(r);
  ctx.recent = [...(ctx.recent || []), r.id].slice(-6);
  ctx.fams = [...(ctx.fams || []), fam(r)].slice(-4);
  ctx.tpl[tpl(r)] = (ctx.tpl[tpl(r)] || 0) + 1;
  if (fam(r) === 'soupe') ctx.soupe = (ctx.soupe || 0) + 1;
}
/* coût visé par portion pour chaque type de repas (un petit-déj ou un dessert coûte moins qu'un plat) */
const MEAL_W = { matin: 0.45, midi: 1, soir: 1, dessert: 0.35 };
function mealTarget() {
  const p = S.prof; let w = 0;
  for (let i = 0; i < 7; i++) if (p.weekdays.includes(i)) p.meals.forEach(m => { w += MEAL_W[m] || 1; });
  const unit = weekBudget() * 0.8 / Math.max(1, w) / Math.max(1, persons());
  return Object.fromEntries(Object.keys(MEAL_W).map(m => [m, unit * MEAL_W[m]]));
}
/* temps max d'un repas : le midi en semaine peut être plus court que le soir */
const tmaxFor = (w, m) => w >= 5 ? S.prof.tWeekend : (m === 'midi' && S.prof.tMidi ? Math.min(S.prof.tMidi, S.prof.tWeek) : S.prof.tWeek);
const tmaxOf = (d, m) => tmaxFor(wd(parse(d)), m);
function buildPlan(start, days, forced, opts = {}) {
  const p = S.prof;
  const meals = Object.keys(MEAL_ORD).filter(m => p.meals.includes(m));
  if (!opts.empty && !meals.some(m => poolFor(m).length)) return null;
  const n = Math.round(persons() * 10) / 10;
  const ctx = newCtx(days);
  { let np = 0; for (let i = 0; i < days; i++) if (p.weekdays.includes(wd(addDays(start, i)))) np += meals.filter(m => m === 'midi' || m === 'soir').length; ctx.sc = divScale(np * (p.leftovers && meals.includes('midi') && meals.includes('soir') ? 0.85 : 1)); }
  const slots = []; let pending = null; let fi = 0;
  for (let i = 0; i < days; i++) {
    const d = addDays(start, i), w = wd(d);
    if (!p.weekdays.includes(w)) { pending = null; continue; }
    for (const m of meals) {
      const tmax = tmaxFor(w, m);
      if (opts.empty) { slots.push({ id: uid(), d: ymd(d), m, r: null, n }); continue; }
      if (m === 'midi' && pending) { slots.push({ id: uid(), d: ymd(d), m, r: pending, n, rest: true }); pending = null; continue; }
      let pool = poolFor(m); if (!pool.length) continue;
      const wk = Math.floor(i / 7); ctx.rich = ctx.rich || {};
      const full = (ctx.rich[wk] || 0) >= fatLimit();
      if (full || (m === 'dessert' && fatLimit() < 99)) { const lp = pool.filter(x => !isRich(x)); if (lp.length) pool = lp; }
      let r = forced ? REC[forced[fi++ % forced.length]] : null;
      if (!r || !recipeFits(r) || !inCourse(r, m) || (full && isRich(r)) || (ctx.used[r.id] && pool.length > 20)) r = pickRecipe(pool, ctx, tmax, [], m);
      if (!r) continue;
      if (isRich(r) && r.course === 'plat') ctx.rich[wk] = (ctx.rich[wk] || 0) + 1;
      const s = { id: uid(), d: ymd(d), m, r: r.id, n };
      const nd = addDays(d, 1);
      if (m === 'soir' && p.leftovers && p.meals.includes('midi') && i + 1 < days && p.weekdays.includes(wd(nd)) && r.tags.includes('restes')) { s.n = n * 2; s.double = true; pending = r.id; }
      slots.push(s); note(ctx, r);
    }
    if (pending && !p.meals.includes('midi')) pending = null;
  }
  if (!opts.empty) optimize(slots, days);
  return slots;
}
function setSlotRecipe(slots, s, rid) {
  s.r = rid;
  if (s.double) { const nx = slots.find(x => x.rest && x.d === ymd(addDays(parse(s.d), 1)) && x.m === 'midi'); if (nx) nx.r = rid; }
}

/* ---------- panier réel : paquets entiers, placard, frigo, prix réels ---------- */
function needOf(slots) {
  const need = {};
  slots.forEach(s => { if (s.rest || !filled(s)) return; const r = REC[s.r]; ingOf(r).forEach(x => { need[x.id] = (need[x.id] || 0) + x.q * s.n / r.b; }); });
  return need;
}
function basket(need, pm = pantryMap()) {
  const st = new Set(S.prof.staples); let total = 0; const items = [];
  for (const id in need) {
    const g = ING[id]; if (!g || st.has(id)) continue;
    const q = need[id] - (pm[id] || 0); if (q <= 0.0001) continue;
    const packs = Math.max(1, Math.ceil(q / g.pq - 0.04)), price = packs * packPrice(id);
    total += price; items.push({ id, need: q, packs, price, left: packs * g.pq - q });
  }
  return { total, items };
}
const planCost = slots => basket(needOf(slots)).total;
/* Optimiseur : tant que le panier dépasse le budget, remplace le plat dont le changement fait le plus baisser
   le VRAI total (paquets entiers, ingrédients partagés). Les portions ne sont jamais réduites. */
function optimize(slots, days, maxIt = 60) {
  const B = budgetOf(days), pm = pantryMap(), lim = fatLimit(), hist = histSet(4), hc = histCount(), st = new Set(S.prof.staples), month = today().getMonth() + 1;
  const cost = () => basket(needOf(slots), pm).total;
  let cur = cost(); const start0 = cur;
  const plats = slots.filter(s => !s.rest && filled(s) && REC[s.r].course === 'plat').length;
  const maxTpl = Math.max(2, Math.ceil(plats / 4)), maxFam = Math.max(2, Math.ceil(plats / 3)), sc = divScale(plats);
  for (let it = 0; it < maxIt && cur > B + 0.01; it++) {
    const used = new Set(slots.filter(filled).map(s => s.r));
    const cnt = (f, ex) => slots.filter(x => x !== ex && !x.rest && filled(x) && f(REC[x.r])).length;
    // 1) quels créneaux coûtent le plus au panier ? (ce qu'on économiserait en les retirant)
    const free = slots.filter(s => filled(s) && !s.rest && !s.lock).map(s => {
      const old = s.r; setSlotRecipe(slots, s, null); const c = cost(); setSlotRecipe(slots, s, old); return [s, cur - c];
    }).sort((a, b) => b[1] - a[1]).slice(0, 7);
    let best = null;
    for (const [s] of free) {
      const curR = REC[s.r], tmax = tmaxOf(s.d, s.m), old = s.r;
      setSlotRecipe(slots, s, null);
      const dc = divCount(slots, s), others = slots.filter(x => x !== s && !x.rest && filled(x)).map(x => REC[x.r]), near = nearOf(slots, s);
      const need = needOf(slots), left = {};
      for (const id in need) { const g = ING[id]; if (!g || st.has(id)) continue; const q = need[id] - (pm[id] || 0); left[id] = q <= 0 ? (pm[id] === Infinity ? 1e9 : (pm[id] || 0) - need[id]) : Math.max(1, Math.ceil(q / g.pq - 0.04)) * g.pq - q; }
      // 2) coût marginal estimé de chaque plat possible : 0 si l'ingrédient reste d'un paquet déjà acheté
      const marg = r => { let m = 0; for (const x of ingOf(r)) { const g = ING[x.id]; if (!g || st.has(x.id)) continue; const q = x.q * s.n / r.b - (left[x.id] != null ? left[x.id] : (pm[x.id] || 0)); if (q > 0.0001) m += Math.max(1, Math.ceil(q / g.pq - 0.04)) * packPrice(x.id); } return m; };
      const okR = r => r.id !== old && !used.has(r.id) && r.time <= tmax + 5 && (lim >= 99 || !isRich(r) || isRich(curR)) && (poolFor(s.m).length < 150 || !hist.has(r.id)) && (!r.season || r.season.includes(month)) &&
        divOk(r, dc, sc) && !twin(r, others) && !shareProt(r, near) && (r.course !== 'plat' || (cnt(x => tpl(x) === tpl(r), s) < maxTpl && (fam(r) === 'autre' || cnt(x => fam(x) === fam(r), s) < (fam(r) === 'soupe' ? Math.max(1, Math.round(2 * sc)) : maxFam))));
      const top = poolFor(s.m).filter(okR).map(r => [r, marg(r) + (hc[r.id] || 0) * 0.35 + (2 - (r.ap || 2)) * 0.25]).sort((a, b) => a[1] - b[1]).slice(0, 10);
      for (const [r] of top) {
        setSlotRecipe(slots, s, r.id); const c = cost();
        const gain = cur - c + (r.tags.some(t => S.prof.likes.includes(t)) ? 0.15 : 0) + ((r.ap || 2) - 2) * 0.15;
        if (cur - c > 0.05 && (!best || gain > best.gain)) best = { s, r, gain, c };
      }
      setSlotRecipe(slots, s, old);
    }
    if (!best) break;
    setSlotRecipe(slots, best.s, best.r.id); cur = best.c;
  }
  return { before: start0, after: cur };
}
function generate(forced, opts = {}) {
  ECO_TRY = S.prof.eco === 'on'; refreshEx();
  const start = today(), days = Math.max(1, Math.min(31, +S.prof.days || 7));
  let slots = buildPlan(start, days, forced, opts);
  // plusieurs essais si le budget n'est pas tenu : on garde le panier le moins cher
  if (slots && !opts.empty && !forced) { let bc = planCost(slots); for (let k = 0; k < 2 && budgetStatus(bc, days).k !== 'ideal'; k++) { const alt = buildPlan(start, days, null, opts); const c = alt ? planCost(alt) : 1e9; if (c < bc) { slots = alt; bc = c; } } }
  if (!slots || (!opts.empty && !slots.length)) { ECO_TRY = null; refreshEx(); toast('Aucune recette ne correspond à tes critères. Assouplis un peu tes exclusions ou ton équipement.'); return false; }
  let eco = S.prof.eco === 'on';
  if (!opts.empty && S.prof.eco === 'auto') {
    const st = budgetStatus(planCost(slots), days);
    if (st.k !== 'ideal') { ECO_TRY = true; refreshEx(); optimize(slots, days); eco = true; if (budgetStatus(planCost(slots), days).k === 'over') { optimize(slots, days, 120); } }
  }
  ECO_TRY = null;
  archivePlan();
  S.plan = { start: ymd(start), days, slots, created: Date.now(), eco, manual: !!opts.empty };
  refreshEx();
  S.checked = {}; S.owned = {}; ui.day = ymd(start);
  save(); return true;
}
function reoptimize() {
  if (!S.plan) return null;
  const days = S.plan.days, before = planCost(S.plan.slots);
  optimize(S.plan.slots, days, 80);
  if (S.prof.eco === 'auto' && !S.plan.eco && budgetStatus(planCost(S.plan.slots), days).k !== 'ideal') { S.plan.eco = true; refreshEx(); optimize(S.plan.slots, days, 80); }
  save(); return { before, after: planCost(S.plan.slots) };
}
function archivePlan() {
  if (!S.plan || !S.plan.slots.some(filled)) return;
  S.history.unshift({ start: S.plan.start, days: S.plan.days, recipes: S.plan.slots.filter(s => !s.rest && filled(s)).map(s => s.r), cost: planCost(S.plan.slots) });
  S.history = S.history.slice(0, 20);
}
function fixPlanAfterProfileChange() {
  refreshEx();
  if (!S.plan) return 0;
  let changed = 0;
  const ctx = newCtx(S.plan.days);
  S.plan.slots.forEach(s => { if (filled(s)) ctx.used[s.r] = (ctx.used[s.r] || 0) + 1; });
  S.plan.slots.filter(s => !s.rest && filled(s)).forEach(s => {
    if (!recipeAllowed(REC[s.r])) {
      const r = pickRecipe(poolFor(s.m), ctx, tmaxOf(s.d, s.m), [s.r], s.m);
      if (r) { setSlotRecipe(S.plan.slots, s, r.id); changed++; } else { s.r = null; changed++; }
    }
  });
  S.plan.slots = S.plan.slots.filter(s => s.r === null || recipeAllowed(REC[s.r]));
  const lim = fatLimit();
  if (lim < 99) {
    const start = parse(S.plan.start), cnt = {};
    S.plan.slots.filter(s => !s.rest && filled(s) && REC[s.r].course === 'plat').sort(mealCmp).forEach(s => {
      const wk = Math.floor((parse(s.d) - start) / 864e5 / 7);
      if (!isRich(REC[s.r])) return;
      cnt[wk] = (cnt[wk] || 0) + 1;
      if (cnt[wk] > lim) { const lp = poolFor(s.m).filter(r => !isRich(r)); const r = pickRecipe(lp, ctx, tmaxOf(s.d, s.m), [s.r], s.m); if (r) { setSlotRecipe(S.plan.slots, s, r.id); ctx.used[r.id] = (ctx.used[r.id] || 0) + 1; changed++; } }
    });
  }
  return changed;
}

/* ---------- liste de courses ---------- */
function shoppingList() {
  const t = ymd(today());
  const need = S.plan ? needOf(S.plan.slots.filter(s => s.d >= t)) : {};
  const pm = pantryMap(), st = new Set(S.prof.staples);
  const items = [], placard = [], owned = [];
  Object.keys(need).forEach(id => {
    const g = ING[id]; if (!g) return;
    if (st.has(id)) { placard.push({ id, why: 'Toujours dans ton placard' }); return; }
    const q = need[id] - (pm[id] || 0);
    if (q <= 0.0001) { placard.push({ id, why: 'Dans ton frigo / placard' }); return; }
    const packs = Math.max(1, Math.ceil(q / g.pq - 0.04));
    const it = { id, need: q, packs, price: packs * packPrice(id), real: isReal(id), aisle: g.aisle };
    if (S.owned[id]) owned.push(it); else items.push(it);
  });
  S.extra.forEach(e => items.push({ id: 'x:' + e.id, extra: e, aisle: 'xx', price: 0 }));
  const ord = a => AISLE_ORDER.indexOf(a);
  items.sort((a, b) => ord(a.aisle) - ord(b.aisle) || (a.extra ? 1 : b.extra ? -1 : ING[a.id].name.localeCompare(ING[b.id].name)));
  const total = items.reduce((t, i) => t + i.price, 0);
  const realN = items.filter(i => i.real).length;
  return { items, placard, owned, total, realN };
}
function qtyText(g, q) {
  if (g.unit === 'pc') { const v = fmtNum(q); return v + ' ' + g.pcu + (q > 1.01 && !/s$|x$|\.$/.test(g.pcu) ? 's' : ''); }
  if (g.unit === 'g') return q >= 1000 ? fmtNum(q / 1000) + ' kg' : Math.round(q) + ' g';
  return q >= 1000 ? fmtNum(q / 1000) + ' L' : q >= 100 ? fmtNum(q / 10) + ' cl' : Math.round(q) + ' ml';
}
function packText(it) { const g = ING[it.id]; return (it.packs > 1 ? it.packs + ' × ' : '') + g.pl; }
/* équivalent moins cher pour un article de la liste */
function cheaperAlt(id) { const b = ECO[id]; if (!b || !ecoCheaper(id, b)) return null; return b; }

/* ---------- budget ---------- */
function usedCost() { const t = ymd(today()); return S.plan ? S.plan.slots.filter(s => s.d >= t && !s.rest && filled(s)).reduce((a, s) => a + recipeCost(REC[s.r], s.n), 0) : 0; }
function weekStart(d = today()) { return addDays(d, -wd(d)); }
function spentThisWeek() { const s = ymd(weekStart()), e = ymd(addDays(weekStart(), 6)); return S.spend.filter(x => x.date >= s && x.date <= e).reduce((t, x) => t + x.amt, 0); }
function swapIdeas(slot, k = 8, seen = new Set()) {
  const cur = slot.r, pool = poolFor(slot.m).filter(r => r.id !== cur && !seen.has(r.id));
  const ctx = newCtx(7);
  (S.plan ? S.plan.slots : []).forEach(s => { if (filled(s)) { ctx.used[s.r] = (ctx.used[s.r] || 0) + 1; } });
  return pool.map(r => ({ r, s: score(r, ctx, slot.m) })).sort((a, b) => b.s - a.s).slice(0, k).map(x => x.r);
}
/* différence exacte du panier si on met r à la place du plat du créneau */
function basketDelta(slot, rid) {
  const sl = S.plan.slots, old = slot.r, base = planCost(sl);
  setSlotRecipe(sl, slot, rid); const c = planCost(sl); setSlotRecipe(sl, slot, old);
  return c - base;
}
function bestSaving() {
  if (!S.plan) return null;
  const t = ymd(today()); let best = null;
  const used = new Set(S.plan.slots.filter(filled).map(s => s.r));
  S.plan.slots.filter(s => !s.rest && filled(s) && s.d >= t && !s.lock).forEach(s => {
    const cur = REC[s.r], cc = recipeCost(cur, s.n);
    cheapFor(s.m).slice(0, 60).filter(r => !used.has(r.id) && (!S.prof.likes.length || r.tags.some(x => S.prof.likes.includes(x)))).slice(0, 6).forEach(r => {
      const gain = cc - recipeCost(r, s.n);
      if (gain > 1.5 && (!best || gain > best.gain)) best = { slot: s, r, gain };
    });
  });
  if (best) { const d = -basketDelta(best.slot, best.r.id); if (d < 0.5) return null; best.gain = d; }
  return best;
}


/* ---------- photos ---------- */
function photoUrls(r, big) {
  let p = r.photo, full = false;
  if (p.startsWith('!')) { full = true; p = p.slice(1); }
  const file = p.split('/').pop(), enc = encodeURIComponent(file), dir = p.slice(0, p.length - file.length);
  const orig = 'https://upload.wikimedia.org/wikipedia/commons/' + dir + enc;
  if (full) return [orig];
  const th = w => 'https://upload.wikimedia.org/wikipedia/commons/thumb/' + dir + enc + '/' + w + 'px-' + enc;
  return big ? [th(960), orig] : [th(500), th(960), orig];
}
const commonsPage = r => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(r.photo.replace('!', '').split('/').pop());
const EMO = { poulet: '🍗', boeuf: '🥩', porc: '🥓', poisson: '🐟', fdm: '🦐', soupe: '🍲', salade: '🥗', pates: '🍝', riz: '🍚', pdt: '🥔' };
const emojiOf = r => { for (const t of ['soupe', 'salade', 'pates', 'riz', 'poisson', 'fdm', 'poulet', 'boeuf', 'porc', 'pdt']) if (r.tags.includes(t)) return EMO[t]; return '🍽️'; };
function img(r, big) {
  const u = photoUrls(r, big);
  return `<img src="${u[0]}" data-f="${u.slice(1).join('|')}" data-e="${emojiOf(r)}" alt="${esc(nameOf(r))}" loading="lazy" decoding="async" onerror="imgFail(this)">`;
}
window.imgFail = el => {
  const rest = (el.dataset.f || '').split('|').filter(Boolean);
  if (rest.length) { el.dataset.f = rest.slice(1).join('|'); el.src = rest[0]; return; }
  const d = document.createElement('div'); d.className = 'noimg'; d.textContent = el.dataset.e || '🍽️'; el.replaceWith(d);
};

/* ---------- petits composants ---------- */
function toast(msg) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg.replace(/ ([!?:;»])/g, '\u00a0$1'); document.body.appendChild(t);
  setTimeout(() => t.remove(), 3400);
}
function confetti() {
  if (reduceMotion()) return;
  const cols = ['#FF6B2C', '#FFC93C', '#F0457A', '#7FE0C4', '#2B1B10'];
  for (let i = 0; i < 46; i++) {
    const c = document.createElement('i'); c.className = 'conf';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % 5]; c.style.animationDelay = Math.random() * .5 + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 2300);
  }
}
let wakeLock = null;
async function keepAwake(on) {
  try { if (on && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; } } catch (e) { }
}
function applyTheme() { const r = document.documentElement; if (S.theme === 'auto') r.removeAttribute('data-theme'); else r.dataset.theme = S.theme; }

/* ---------- onboarding ---------- */
const OB_ALL = ['welcome', 'budget', 'store', 'foyer', 'likes', 'sante', 'avers', 'allerg', 'plan1', 'plan2', 'plan3', 'plan4'];
const OB_STEP = { budget: 1, store: 2, foyer: 3, likes: 4, sante: 4, avers: 5, allerg: 5, plan1: 6, plan2: 6, plan3: 6, plan4: 6 };
const EDIT_GROUPS = { budget: ['budget'], store: ['store'], foyer: ['foyer'], likes: ['likes', 'sante'], avers: ['avers', 'allerg'], plan: ['plan1', 'plan2', 'plan3', 'plan4'] };
function startOnboarding() { ui.seq = OB_ALL; ui.i = 0; ui.edit = false; render(); }
function editGroup(g) { ui.seq = EDIT_GROUPS[g]; ui.i = 0; ui.edit = true; ui.editBefore = JSON.stringify(S.prof); render(); }
const opt = (act, v, on, em, title, sub, extra = '') => `<button class="opt ${on ? 'on' : ''}" data-a="${act}" data-v="${esc(v)}" aria-pressed="${on}" ${extra}>${em ? `<span class="em" aria-hidden="true">${em}</span>` : ''}<span><b>${esc(title)}</b>${sub ? `<small class="mut">${esc(sub)}</small>` : ''}</span><span class="ck">${on ? I('check') : ''}</span></button>`;
const BUDGETS = { sem: [[35, '🪙', 'Serré', 'environ 35 €'], [60, '🧺', 'Équilibré', 'environ 60 €'], [95, '🛒', 'Confortable', 'environ 95 €']], mois: [[150, '🪙', 'Serré', 'environ 150 €'], [260, '🧺', 'Équilibré', 'environ 260 €'], [400, '🛒', 'Confortable', 'environ 400 €']] };

function obScreen(k) {
  const p = S.prof;
  switch (k) {
    case 'welcome': return `<div class="welcome">${LOGO}<h1>Popote</h1><p class="mut" style="max-width:32ch;font-size:18px">Tes repas de la semaine et ta liste de courses, prêts en 2 minutes, dans ton budget.</p>
      <div style="width:100%;max-width:360px;text-align:left"><label class="lbl" for="name">Ton prénom (facultatif)</label><input type="text" id="name" autocomplete="given-name" value="${esc(S.name)}" placeholder="Ex. Thibaut"></div></div>`;
    case 'budget': {
      const custom = p.preset === 'custom';
      return `<h2>Quel budget pour tes courses ?</h2><p class="mut">Tu pourras le changer quand tu veux.</p>
      <div class="seg" role="group" aria-label="Période"><button data-a="period" data-v="sem" class="${p.period === 'sem' ? 'on' : ''}">Par semaine</button><button data-a="period" data-v="mois" class="${p.period === 'mois' ? 'on' : ''}">Par mois</button></div>
      <div class="opts">${BUDGETS[p.period].map(([v, e, t, s]) => opt('budget', v, !custom && p.amount === v, e, t, s)).join('')}${opt('budget', 'custom', custom, '✏️', 'Mon montant', 'je tape le chiffre')}</div>
      ${custom ? `<div><label class="lbl" for="amt">Montant ${p.period === 'sem' ? 'par semaine' : 'par mois'} (€)</label><input type="text" inputmode="decimal" id="amt" value="${p.amount}"></div>` : ''}
      <h3>Dépassement que tu acceptes</h3><p class="mut">Popote vise toujours ton budget. Au-delà de ce montant, il réoptimise. Jusqu'au double, c'est « exceptionnel » et signalé.</p>
      <div class="chips">${(p.period === 'mois' ? [0, 10, 20, 40] : [0, 3, 5, 10]).map(v => `<button class="chip ${periodTol() === v ? 'on' : ''}" data-a="tol" data-v="${v}" aria-pressed="${periodTol() === v}">${v ? '+' + v + ' €' : 'Aucun'}</button>`).join('')}</div>
      <h3>Équivalents moins chers</h3><p class="mut">Ex. huile de tournesol au lieu d'huile d'olive, riz rond au lieu de basmati, emmental au lieu de parmesan.</p>
      <div class="chips">${[['auto', 'Si le budget est serré'], ['on', 'Toujours'], ['off', 'Jamais']].map(([v, l]) => `<button class="chip ${p.eco === v ? 'on' : ''}" data-a="eco" data-v="${v}" aria-pressed="${p.eco === v}">${l}</button>`).join('')}</div>`;
    }
    case 'store': return `<h2>Où fais-tu tes courses ?</h2><p class="mut">Les prix estimés s'adaptent au type d'enseigne (discount, hyper, proximité).</p>
      <div class="opts g2">${STORES.map(([n, , c]) => `<button class="opt ${p.store === n ? 'on' : ''}" data-a="store" data-v="${esc(n)}" aria-pressed="${p.store === n}"><span class="em" style="background:${c};color:#fff;font:700 15px var(--f1)">${esc(n.replace('E.', '').slice(0, 2))}</span><span><b>${esc(n)}</b></span></button>`).join('')}</div>
      <div><label class="lbl" for="sdet">Magasin précis ou code postal (facultatif)</label><input type="text" id="sdet" value="${esc(p.storeDetail)}" placeholder="Ex. Leclerc de Buchy, ou 76750"></div>
      <p class="est">Les prix sont des estimations moyennes, pas les prix réels du magasin : aucune enseigne ne publie ses prix pour les applis.</p>`;
    case 'foyer': return `<h2>Vous êtes combien à table ?</h2><p class="mut">Les quantités et la liste de courses s'adaptent automatiquement.</p>
      <div class="card row between"><div><b style="font:600 20px var(--f1)">Adultes</b><small class="mut" style="display:block">et ados</small></div><div class="stepper"><button class="ib" data-a="cnt" data-v="adults:-1" aria-label="Un adulte de moins">${I('minus')}</button><b>${p.adults}</b><button class="ib" data-a="cnt" data-v="adults:1" aria-label="Un adulte de plus">${I('plus')}</button></div></div>
      <div class="card row between"><div><b style="font:600 20px var(--f1)">Enfants</b><small class="mut" style="display:block">moins de 12 ans</small></div><div class="stepper"><button class="ib" data-a="cnt" data-v="kids:-1" aria-label="Un enfant de moins">${I('minus')}</button><b>${p.kids}</b><button class="ib" data-a="cnt" data-v="kids:1" aria-label="Un enfant de plus">${I('plus')}</button></div></div>
      <p class="mut">Un enfant compte pour environ 0,6 part.</p>`;
    case 'likes': return `<h2>Qu'est-ce que tu aimes manger ?</h2><p class="mut">Choisis autant que tu veux : on te proposera ça plus souvent.</p>
      <h3>Ton régime</h3><div class="chips">${DIETS.map(([v, l, e]) => `<button class="chip ${p.diet === v ? 'on' : ''}" data-a="diet" data-v="${v}" aria-pressed="${p.diet === v}">${e} ${esc(l)}</button>`).join('')}</div>
      ${p.diet === 'halal' ? '<p class="est">La viande doit être achetée certifiée halal : l\'appli retire le porc et l\'alcool des recettes.</p>' : ''}
      <h3>Tes envies</h3><div class="opts g3">${LIKES.map(([e, l, t]) => `<button class="opt col ${p.likes.includes(t) ? 'on' : ''}" data-a="like" data-v="${t}" aria-pressed="${p.likes.includes(t)}"><span style="font-size:28px" aria-hidden="true">${e}</span><b>${esc(l)}</b></button>`).join('')}</div>
      <h3>Ingrédients que tu adores</h3><p class="mut">On en ajoute dans certains plats où ça va bien.</p><div class="chips">${FAV.map(([id, l, e]) => `<button class="chip ${(p.favIng || []).includes(id) ? 'on' : ''}" data-a="favi" data-v="${id}" aria-pressed="${(p.favIng || []).includes(id)}">${e} ${esc(l)}</button>`).join('')}</div>`;
    case 'sante': return `<h2>Tu veux manger moins gras ?</h2><p class="mut">Les plats riches (gratins, fromage fondu, crème, friture, charcuterie…) seront limités dans ton planning. Les plats légers seront proposés plus souvent.</p>
      <div class="opts">${FAT.map(([v, t, sub, e]) => opt('fat', v, (p.fat || 'libre') === v, e, t, sub)).join('')}</div>`;
    case 'avers': return aversScreen();
    case 'allerg': return `<h2>Allergies ou intolérances ?</h2><p class="mut">Les recettes qui en contiennent, même en ingrédient secondaire ou dans une sauce, ne te seront jamais proposées.</p>
      <div class="opts g2">${ALLERGENS.map(([v, l, e]) => opt('alg', v, p.allergies.includes(v), e, l, '')).join('')}</div>
      <button class="opt ${p.strict ? 'on' : ''}" data-a="strict" aria-pressed="${p.strict}"><span class="em" aria-hidden="true">⚠️</span><span><b>Je réagis aussi aux traces</b><small class="mut">Exclut aussi les produits « peut contenir des traces de… »</small></span><span class="ck">${p.strict ? I('check') : ''}</span></button>
      <div class="soft"><b>Important :</b> les traces et la contamination croisée dépendent de la marque achetée. Lis toujours l'étiquette des produits, l'appli ne peut pas le faire à ta place.</div>`;
    case 'plan1': return `<h2>Ton planning</h2><p class="mut">Sur combien de temps, quels jours et quels repas ?</p>
      <h3>Durée</h3><div class="chips">${[[3, '3 jours'], [5, '5 jours'], [7, '1 semaine'], [14, '2 semaines']].map(([v, l]) => `<button class="chip ${+p.days === v ? 'on' : ''}" data-a="days" data-v="${v}">${l}</button>`).join('')}</div>
      <div class="row"><label class="lbl" for="ndays" style="margin:0">Ou nombre de jours :</label><input type="number" id="ndays" min="1" max="31" value="${p.days}" style="width:100px"></div>
      <h3>Jours où tu cuisines</h3><div class="chips">${['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((l, i) => `<button class="chip ${p.weekdays.includes(i) ? 'on' : ''}" data-a="wday" data-v="${i}" aria-pressed="${p.weekdays.includes(i)}">${l}</button>`).join('')}</div>
      <h3>Repas à prévoir</h3><div class="opts g2">${opt('meal', 'matin', p.meals.includes('matin'), '🥐', 'Petit-déj', '')}${opt('meal', 'midi', p.meals.includes('midi'), '☀️', 'Midi', '')}${opt('meal', 'soir', p.meals.includes('soir'), '🌙', 'Soir', '')}${opt('meal', 'dessert', p.meals.includes('dessert'), '🍰', 'Dessert / goûter', '')}</div>`;
    case 'plan2': return `<h2>Temps et niveau</h2>
      <h3>Temps max pour cuisiner en semaine (le soir)</h3><div class="chips">${[15, 30, 45, 60, 90].map(v => `<button class="chip ${p.tWeek === v ? 'on' : ''}" data-a="tweek" data-v="${v}">${v === 90 ? '1 h 30' : v === 60 ? '1 h' : v + ' min'}</button>`).join('')}</div>
      <h3>Le midi en semaine</h3><div class="chips">${[[0, 'comme le soir'], [10, '10 min'], [15, '15 min'], [20, '20 min'], [30, '30 min']].map(([v, l]) => `<button class="chip ${(p.tMidi || 0) === v ? 'on' : ''}" data-a="tmidi" data-v="${v}">${l}</button>`).join('')}</div>
      <h3>Le week-end</h3><div class="chips">${[30, 60, 90, 240].map(v => `<button class="chip ${p.tWeekend === v ? 'on' : ''}" data-a="twe" data-v="${v}">${v === 240 ? 'pas de limite' : v === 90 ? '1 h 30' : v === 60 ? '1 h' : v + ' min'}</button>`).join('')}</div>
      <h3>Ton niveau en cuisine</h3><div class="opts">${opt('level', 1, p.level === 1, '🥚', 'Débutant', 'Recettes très simples')}${opt('level', 2, p.level === 2, '🍳', 'Je me débrouille', 'Recettes simples et moyennes')}${opt('level', 3, p.level === 3, '👩‍🍳', 'À l\'aise', 'Tout, y compris les recettes plus longues')}</div>`;
    case 'plan3': return `<h2>Ton équipement</h2><p class="mut">On ne te proposera que des recettes faisables chez toi.</p>
      <div class="opts g2">${EQUIP.map(([v, l, e]) => opt('equip', v, p.equip.includes(v), e, l, '')).join('')}</div>`;
    case 'plan4': return `<h2>Ce que tu as déjà</h2><p class="mut">Ces produits ne seront pas ajoutés à ta liste de courses. Sel et poivre sont toujours comptés comme présents.</p>
      <div class="chips">${STAPLES.map(id => `<button class="chip ${p.staples.includes(id) ? 'on' : ''}" data-a="staple" data-v="${id}" aria-pressed="${p.staples.includes(id)}">${esc(ING[id].name)}</button>`).join('')}</div>
      <button class="opt ${p.leftovers ? 'on' : ''}" data-a="leftovers" aria-pressed="${p.leftovers}"><span class="em" aria-hidden="true">🥡</span><span><b>Cuisiner en double le soir</b><small class="mut">Pour manger les restes le lendemain midi : moins cher, moins de vaisselle</small></span><span class="ck">${p.leftovers ? I('check') : ''}</span></button>`;
  }
  return '';
}
function aversScreen() {
  const p = S.prof, q = norm(ui.avQ);
  const cats = Object.keys(AVERSIONS);
  let items;
  if (q) items = [...new Set(cats.flatMap(c => AVERSIONS[c].split(', ')))].filter(x => norm(x).includes(q));
  else items = AVERSIONS[ui.avCat].split(', ');
  const total = cats.reduce((t, c) => t + AVERSIONS[c].split(', ').length, 0);
  const sel = [...p.dislikes, ...p.manual];
  return `<h2>Ce que tu n'aimes pas</h2><p class="mut">Ces aliments n'apparaîtront jamais dans tes recettes, même en ingrédient secondaire. ${total} aliments au choix.</p>
    <div style="position:relative"><label class="sr" for="avq">Chercher un aliment</label><input type="search" id="avq" value="${esc(ui.avQ)}" placeholder="Chercher (ex. coriandre, olive…)" autocomplete="off"></div>
    ${q ? '' : `<div class="days" style="margin:0">${cats.map(c => `<button class="chip ${ui.avCat === c ? 'on' : ''}" data-a="avcat" data-v="${esc(c)}" style="flex:none">${esc(c)}</button>`).join('')}</div>`}
    <div class="chips" id="avlist">${items.map(x => `<button class="chip no ${p.dislikes.includes(x) ? 'on' : ''}" data-a="dis" data-v="${esc(x)}" aria-pressed="${p.dislikes.includes(x)}">${p.dislikes.includes(x) ? '✕ ' : ''}${esc(x)}</button>`).join('') || '<p class="mut">Pas trouvé : ajoute-le ci-dessous.</p>'}</div>
    <form class="row" data-form="manual"><label class="sr" for="man">Ajouter un aliment</label><input type="text" id="man" placeholder="Ajouter un autre aliment" autocomplete="off"><button class="btn small yel" type="submit">Ajouter</button></form>
    ${sel.length ? `<div class="soft"><b>${sel.length} exclu${sel.length > 1 ? 's' : ''} :</b><div class="chips" style="margin-top:8px">${p.dislikes.map(x => `<button class="chip no on" data-a="dis" data-v="${esc(x)}" aria-label="Retirer ${esc(x)}">✕ ${esc(x)}</button>`).join('')}${p.manual.map(x => `<button class="chip no on" data-a="unman" data-v="${esc(x)}" aria-label="Retirer ${esc(x)}">✕ ${esc(x)}</button>`).join('')}</div></div>` : ''}`;
}
function obValid(k) {
  const p = S.prof;
  if (k === 'store') return !!p.store;
  if (k === 'plan1') return p.meals.length > 0 && p.weekdays.length > 0 && p.days >= 1;
  if (k === 'plan3') return p.equip.includes('p') || p.equip.includes('f');
  if (k === 'budget') return p.amount >= 5;
  return true;
}
function renderOnboarding() {
  const k = ui.seq[ui.i], last = ui.i === ui.seq.length - 1;
  const step = OB_STEP[k];
  const top = k === 'welcome' ? '' : `<div class="obtop"><button class="ib" data-a="obback" aria-label="Retour">${I('back')}</button>${ui.edit ? '<b style="font:600 18px var(--f1)">Modifier</b><span class="grow"></span>' : `<div class="prog" role="progressbar" aria-valuemin="1" aria-valuemax="6" aria-valuenow="${step}"><i style="width:${step / 6 * 100}%"></i></div><small><b>${step}/6</b></small>`}</div>`;
  const label = k === 'welcome' ? 'Commencer' : ui.edit && last ? 'Enregistrer' : last ? 'Créer mon planning' : 'Continuer';
  const hint = k === 'store' && !obValid(k) ? 'Choisis un magasin' : k === 'plan1' && !obValid(k) ? 'Choisis au moins un jour et un repas' : k === 'plan3' && !obValid(k) ? 'Il faut au moins des plaques ou un four' : '';
  $('#app').innerHTML = `<div class="ob screen">${top}<div class="obbody">${obScreen(k)}</div><div class="obfoot">${hint ? `<p class="mut" style="text-align:center;margin-bottom:8px">${hint}</p>` : ''}<button class="btn full" data-a="obnext" ${obValid(k) ? '' : 'disabled'}>${label}</button></div></div>`;
  $('#app').style.paddingBottom = '0';
}
function obNext() {
  const k = ui.seq[ui.i];
  if (k === 'welcome') { const v = $('#name'); if (v) S.name = v.value.trim().slice(0, 30); }
  if (k === 'store') { const v = $('#sdet'); if (v) S.prof.storeDetail = v.value.trim().slice(0, 60); }
  if (k === 'plan1') { const v = $('#ndays'); if (v) S.prof.days = Math.max(1, Math.min(31, parseInt(v.value) || S.prof.days)); }
  if (k === 'budget' && S.prof.preset === 'custom') { const v = $('#amt'); if (v) S.prof.amount = Math.max(5, parseFloat(String(v.value).replace(',', '.')) || S.prof.amount); }
  save();
  if (ui.i < ui.seq.length - 1) { ui.i++; window.scrollTo(0, 0); render(); return; }
  if (ui.edit) {
    const changed = ui.editBefore !== JSON.stringify(S.prof);
    ui.seq = null; ui.edit = false; ui.tab = 'profil';
    if (changed) { const n = fixPlanAfterProfileChange(); if (S.plan && !S.plan.manual && budgetStatus(planCost(S.plan.slots), S.plan.days).k !== 'ideal') reoptimize(); save(); toast(n ? `Enregistré. ${n} plat${n > 1 ? 's remplacés' : ' remplacé'} dans ton planning pour respecter tes choix.` : 'Enregistré.'); }
    render(); return;
  }
  S.onboarded = true; ui.seq = null;
  if (generate()) { ui.tab = 'home'; toast('Ton planning est prêt !'); confetti(); }
  render();
}

/* ---------- écrans principaux ---------- */
function slotCard(s, opts = {}) {
  const r = REC[s.r];
  if (!r) return `<div class="card slot" style="padding:10px;border-style:dashed"><div class="lab"><span>${MEAL_LBL[s.m]}</span></div>
    <button class="btn sec full" data-a="swap" data-v="${s.id}">${I('plus')} Choisir un plat</button>${opts.actions ? `<div class="acts"><button class="ib" data-a="rmslot" data-v="${s.id}" aria-label="Retirer ce repas">${I('trash')}</button></div>` : ''}</div>`;
  const fav = S.favs.includes(r.id);
  const cost = s.rest ? 0 : recipeCost(r, s.n);
  return `<div class="card slot" style="padding:10px">
    <div class="lab"><span>${MEAL_LBL[s.m]}${s.lock && !s.rest ? ' · <span class="tag">choisi par toi</span>' : ''}${s.rest ? ' · <span class="tag m">Restes de la veille</span>' : s.double ? ' · <span class="tag y">En double pour demain midi</span>' : ''}</span></div>
    <button class="rc" data-a="open" data-v="${r.id}" data-slot="${s.id}" style="background:none;border:0;padding:0">
      <div class="photo">${img(r)}</div>
      <div class="grow"><b>${esc(nameOf(r))}</b><div class="meta">${isRich(r) ? '<span class="tag p">riche</span>' : ''}<span>${I('clock')} ${s.rest ? '5 min' : r.time + ' min'}</span><span>${fmtNum(s.n)} part${s.n > 1 ? 's' : ''}</span><span>${s.rest ? 'déjà payé' : '≈ ' + eur(cost)}</span></div></div>
    </button>
    ${opts.actions ? `<div class="acts">${s.rest ? '' : `<button class="btn small sec" data-a="swap" data-v="${s.id}">${I('swap')} Remplacer</button>`}
      <button class="ib ${fav ? 'on' : ''}" data-a="fav" data-v="${r.id}" aria-label="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}" aria-pressed="${fav}">${I('heart')}</button>
      ${s.rest ? '' : `<button class="ib" data-a="por" data-v="${s.id}:-1" aria-label="Une part de moins">${I('minus')}</button><button class="ib" data-a="por" data-v="${s.id}:1" aria-label="Une part de plus">${I('plus')}</button>`}
      <button class="ib" data-a="rmslot" data-v="${s.id}" aria-label="Retirer ce repas">${I('trash')}</button></div>` : ''}
  </div>`;
}
function homeScreen() {
  const h = new Date().getHours();
  const hi = (h < 18 ? 'Bonjour' : 'Bonsoir') + (S.name ? ' ' + esc(S.name) : '');
  const t = ymd(today());
  const wb = weekBudget(), spent = spentThisWeek();
  const list = shoppingList();
  const todo = list.items.filter(i => !S.checked[i.id]);
  const todoCost = todo.reduce((a, i) => a + i.price, 0);
  const pct = Math.min(1, spent / wb);
  const ring = `<svg viewBox="0 0 80 80" width="92" height="92" aria-hidden="true"><circle cx="40" cy="40" r="32" fill="none" stroke="var(--soft)" stroke-width="12"/><circle cx="40" cy="40" r="32" fill="none" stroke="${spent > wb ? 'var(--pink)' : 'var(--mint)'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${Math.max(0.01, pct) * 201} 201" transform="rotate(-90 40 40)"/><circle cx="40" cy="40" r="38" fill="none" stroke="var(--bd)" stroke-width="2"/><circle cx="40" cy="40" r="26" fill="none" stroke="var(--bd)" stroke-width="2"/></svg>`;
  const todays = S.plan ? S.plan.slots.filter(s => s.d === t).sort(mealCmp) : [];
  const exp = expiring();
  const sav = bestSaving();
  let next = null;
  if (S.plan && !todays.length) next = S.plan.slots.filter(s => s.d > t).sort(mealCmp)[0];
  return `<div class="wrap stack screen">
    <div class="head"><div><p class="mut">${longDate(today())}</p><h1>${hi}</h1></div><button class="ib" data-a="tab" data-v="profil" aria-label="Profil" style="background:var(--yel);color:#2B1B10;font:700 18px var(--f1)">${S.name ? esc(S.name[0].toUpperCase()) : I('user')}</button></div>
    <div class="card"><div class="ring">${ring}<div class="grow"><small class="mut">Budget de la semaine · ${eur0(wb)}</small><div class="big">${eur(Math.max(0, wb - spent))}</div><small class="mut">restants · ${eur(spent)} dépensés</small></div></div>
      <div class="acts"><button class="btn small yel" data-a="spend">${I('plus')} Ajouter une dépense</button>${S.plan ? `<button class="btn small sec" data-a="tab" data-v="courses">Courses ≈ ${eur(todoCost)}</button>` : ''}</div></div>
    ${!S.plan ? `<div class="card empty"><span class="em">🍲</span><h2>Pas encore de planning</h2><p class="mut">On te prépare les repas de la semaine selon tes goûts et ton budget.</p><button class="btn" data-a="gen">Créer mon planning</button></div>` : ''}
    ${S.plan ? statusCard(true) : ''}
    ${todays.length ? `<h2>Aujourd'hui</h2>${todays.map(s => slotCard(s)).join('')}<button class="btn sec full" data-a="cookfirst" data-v="${(todays.find(s => !s.rest && filled(s) && REC[s.r].course === 'plat') || todays.find(filled) || {}).r || ''}">${I('play')} Cuisiner pas à pas</button>` : ''}
    ${next ? `<h2>Prochain repas</h2><p class="mut">${longDate(parse(next.d))}</p>${slotCard(next)}` : ''}
    <div class="grid2">
      <button class="card" data-a="tab" data-v="courses" style="text-align:left;background:var(--yel);color:#2B1B10"><div class="big">${todo.length}</div><b>${todo.length > 1 ? 'articles à acheter' : 'article à acheter'}</b></button>
      <button class="card" data-a="shoptab" data-v="frigo" style="text-align:left;background:var(--mint);color:#2B1B10"><div class="big">${exp.length}</div><b>${exp.length > 1 ? 'produits à finir vite' : 'produit à finir vite'}</b></button>
    </div>
    ${exp.length ? antiGaspi(exp) : ''}
    ${sav ? `<div class="card"><div class="row">${I('sparkle')}<b style="font:600 17px var(--f1)">Astuce budget</b></div><p style="margin-top:6px">Remplace <b>${esc(nameOf(REC[sav.slot.r]))}</b> (${DAYS[parse(sav.slot.d).getDay()].toLowerCase()} ${sav.slot.m}) par <b>${esc(sav.r.name)}</b> : environ <b>${eur(sav.gain)}</b> d'économie.</p><div class="acts"><button class="btn small mint" data-a="applysave" data-v="${sav.slot.id}:${sav.r.id}">Remplacer</button><button class="btn small sec" data-a="open" data-v="${sav.r.id}">Voir la recette</button></div></div>` : ''}
    <p class="est">Prix estimés (moyennes, ajustées à ${esc(S.prof.store || 'ton magasin')}), sauf ceux que tu as corrigés dans la liste de courses (« prix réel »).</p>
  </div>`;
}
/* Carte « où en est mon budget » : panier réel (paquets entiers) comparé au budget + tolérance */
function statusCard(compact) {
  if (!S.plan) return '';
  const pl = S.plan, cost = planCost(pl.slots), st = budgetStatus(cost, pl.days), [lbl, col, em] = STATUS[st.k];
  const L = compact ? null : shoppingList();
  const empty = pl.slots.filter(s => !filled(s)).length;
  const keepV = basket(needOf(pl.slots)).items.reduce((a, i) => a + i.left / ING[i.id].pq * packPrice(i.id), 0);
  const head = `<div class="row between"><b style="font:600 18px var(--f1)">${em} ${lbl}</b><b>${eur(cost)} / ${eur0(st.B)}</b></div>
    <div class="bar" style="margin-top:8px"><i style="width:${Math.min(100, cost / Math.max(1, st.B) * 100)}%;background:#2B1B10"></i></div>
    <p style="margin-top:6px">${st.over <= 0 ? `Il te reste <b>${eur(-st.over)}</b> sur ce planning.` : `<b>+${eur(st.over)}</b> au-dessus du budget (toléré : +${eur(st.t1)}, exceptionnel jusqu'à +${eur(st.t2)}).`}${empty ? ` ${empty} repas encore à choisir.` : ''}${!compact && keepV >= 1 ? ` Dont ≈ ${eur(keepV)} de produits qui te resteront pour la suite (épices, paquets entamés).` : ''}</p>`;
  if (compact) return `<button class="card" data-a="tab" data-v="plan" style="text-align:left;background:${col};color:#2B1B10">${head}</button>`;
  const opt = st.k !== 'ideal' && pl.slots.some(s => filled(s) && !s.rest && !s.lock);
  let help = '';
  if (st.k === 'over') {
    const nMeals = pl.slots.filter(s => !s.rest && filled(s)).length;
    help = `<div class="soft" style="margin-top:8px"><b>Pourquoi ?</b> Pour ${fmtNum(persons())} personne${persons() > 1 ? 's' : ''} et ${nMeals} repas, même avec les plats compatibles les moins chers, le panier dépasse ton budget. Popote ne réduit jamais les portions. Tu peux :
      <ul style="margin:6px 0 0;padding-left:20px"><li>réoptimiser (garde tes plats choisis à la main, change les autres)</li><li>prévoir moins de repas ou de jours</li><li>remonter un peu le budget ou la tolérance</li><li>retirer quelques exclusions</li></ul></div>`;
  }
  return `<div class="card" style="background:${col};color:#2B1B10">${head}
    <p class="est" style="margin-top:4px;color:#2B1B10">Prix du panier réel : paquets entiers, sans ce que tu as déjà. ${L && L.realN ? `${L.realN} prix réel${L.realN > 1 ? 's' : ''}, le reste estimé.` : 'Prix estimés.'}${pl.eco ? ' Équivalents moins chers activés.' : ''}</p>
    ${help}
    <div class="acts">${opt ? `<button class="btn small" data-a="reopt">${I('refresh')} Réoptimiser le budget</button>` : ''}<button class="btn small sec" data-a="edit" data-v="budget">Budget & tolérance</button></div></div>`;
}
function antiGaspi(exp) {
  const ids = new Set(exp.map(p => p.ing).filter(Boolean));
  const recs = eligible().filter(r => ingOf(r).some(x => ids.has(x.id))).slice(0, 3);
  return `<div class="card"><div class="row">${I('leaf')}<b style="font:600 17px var(--f1)">Anti-gaspi</b></div>
    <p style="margin-top:6px">${exp.map(p => `<b>${esc(p.name)}</b> (${daysLeft(p) < 0 ? 'date dépassée' : daysLeft(p) === 0 ? "aujourd'hui" : daysLeft(p) === 1 ? 'demain' : 'dans ' + daysLeft(p) + ' jours'})`).join(', ')}</p>
    ${recs.length ? `<p class="mut" style="margin-top:6px">Idées pour les finir :</p><div class="stack" style="gap:8px;margin-top:6px">${recs.map(r => `<button class="rc card" data-a="open" data-v="${r.id}" style="padding:8px"><div class="photo" style="width:56px;height:56px">${img(r)}</div><div><b>${esc(nameOf(r))}</b><div class="meta">${r.time} min · ≈ ${eur(perPortion(r))}/pers.</div></div></button>`).join('')}</div>` : ''}</div>`;
}
function planScreen() {
  if (!S.plan) return `<div class="wrap stack screen"><h1>Planning</h1><div class="card empty"><span class="em">📅</span><h2>Aucun planning</h2><p class="mut">Crée ton planning : il suit tes goûts, ton budget et ton temps.</p><button class="btn" data-a="gen">Créer mon planning</button></div></div>`;
  const pl = S.plan, start = parse(pl.start);
  const dates = []; for (let i = 0; i < pl.days; i++) dates.push(ymd(addDays(start, i)));
  if (!ui.day || !dates.includes(ui.day)) ui.day = dates.includes(ymd(today())) ? ymd(today()) : dates[0];
  const t = ymd(today());
  const day = ui.day, slots = pl.slots.filter(s => s.d === day);
  const missing = S.prof.meals.filter(m => !slots.some(s => s.m === m));
  const end = addDays(start, pl.days - 1);
  return `<div class="wrap stack screen">
    <div class="head"><div><h1>Planning</h1><p class="mut">Du ${start.getDate()} ${MONTHS[start.getMonth()]} au ${end.getDate()} ${MONTHS[end.getMonth()]}</p></div><button class="ib" data-a="regen" aria-label="Refaire tout le planning">${I('refresh')}</button></div>
    ${statusCard()}
    ${poolAdvice()}
    <div class="days" role="tablist" aria-label="Jours">${dates.map(d => { const x = parse(d); return `<button role="tab" aria-selected="${d === day}" class="${d === day ? 'on' : ''} ${d === t ? 'today' : ''}" data-a="day" data-v="${d}"><span>${DAYS_S[x.getDay()]}</span><b>${x.getDate()}</b></button>`; }).join('')}</div>
    <h2>${longDate(parse(day))}${day === t ? " · aujourd'hui" : ''}</h2>
    ${slots.length ? slots.sort(mealCmp).map(s => slotCard(s, { actions: true })).join('') : '<p class="mut">Pas de repas prévu ce jour-là.</p>'}
    ${missing.map(m => `<button class="btn sec full" data-a="addslot" data-v="${day}:${m}">${I('plus')} Ajouter : ${MEAL_LBL[m]}</button>`).join('')}
    <hr><button class="btn yel full" data-a="newplan">Nouveau planning à partir d'aujourd'hui</button>
    <button class="btn sec full" data-a="manualplan">✍️ Je compose moi-même mon planning</button>
  </div>`;
}
const REC_FILTERS = [['tout', 'Tout'], ['favs', '♥ Favoris'], ['plat', '🍽️ Plats'], ['matin', '🥐 Petit-déj'], ['dessert', '🍰 Desserts & goûters'], ['rapide', '⚡ Rapide'], ['budget', '🪙 Petit prix'], ['proteine', '💪 Protéiné'], ['vege', '🥕 Végé'], ['leger', '🌿 Léger'], ['pates', '🍝 Pâtes'], ['riz', '🍚 Riz'], ['soupe', '🍲 Soupes'], ['salade', '🥗 Salades'], ['curry', '🍛 Currys'], ['mijote', '🫕 Mijotés'], ['gratin', '🧀 Gratins'], ['four', '♨️ Au four'], ['wok', '🥢 Woks'], ['oeuf', '🍳 Œufs'], ['tarte', '🥧 Tartes'], ['pizza', '🍕 Pizzas'], ['burger', '🍔 Burgers'], ['wrap', '🌯 Wraps & tacos'], ['sandwich', '🥪 Sandwichs'], ['poulet', '🍗 Poulet'], ['boeuf', '🥩 Bœuf'], ['porc', '🥓 Porc'], ['poisson', '🐟 Poisson'], ['fdm', '🦐 Fruits de mer'], ['legumineuse', '🫘 Légumineuses']];
const REC_CUIS = [['all', 'Toutes les cuisines'], ['fr', 'Française'], ['it', 'Italienne'], ['as', 'Asiatique'], ['in', 'Indienne'], ['mx', 'Mexicaine'], ['me', 'Méditerranée & Orient'], ['es', 'Espagnole'], ['us', 'Américaine'], ['af', 'Africaine']];
const H32 = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const SEED = String(Math.floor(Date.now() / 864e5));
function recipeList() {
  const q = norm(ui.recQ), f = ui.recF, c = ui.recC || 'all';
  let list = RECIPES.filter(recipeAllowed);
  if (q) list = list.filter(r => nnOf(r).includes(q) || ingOf(r).some(x => ING[x.id].keys.some(k => k.includes(q))));
  if (c !== 'all') list = list.filter(r => r.tags.includes(c));
  if (f === 'favs') list = list.filter(r => S.favs.includes(r.id));
  else if (f === 'plat' || f === 'matin' || f === 'dessert') list = list.filter(r => r.course === f || (f === 'dessert' && r.tags.includes('dessert')));
  else if (f === 'leger') list = list.filter(r => !isRich(r) && r.tags.includes('leger'));
  else if (f === 'budget') list = list.filter(r => perPortion(r) <= 1.8);
  else if (f === 'proteine') list = list.filter(r => r.prot >= 30);
  else if (f === 'vege') list = list.filter(r => !ingOf(r).some(x => /[mpfc]/.test(ING[x.id].flags)));
  else if (f !== 'tout') list = list.filter(r => r.tags.includes(f));
  // mélange stable (change chaque jour) : les catégories sont entremêlées, les plats « d'origine » un peu devant
  const key = r => (H32(r.id + SEED) % 1000) - (r.gen ? 0 : 250) - (S.favs.includes(r.id) ? 600 : 0) - (q && nnOf(r).includes(q) ? 400 : 0);
  return list.map(r => [key(r), r]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
function recipeTiles(list) {
  if (!list.length) return `<div class="empty"><span class="em">🔍</span><p class="mut">${ui.recF === 'favs' ? 'Pas encore de favoris : touche le cœur sur une recette.' : 'Aucune recette ne correspond.'}</p></div>`;
  const n = ui.recN || 24, shown = list.slice(0, n);
  return `<p class="mut"><b>${list.length}</b> plat${list.length > 1 ? 's' : ''} compatible${list.length > 1 ? 's' : ''} avec tes goûts</p>
    <div class="grid2">${shown.map(r => `<button class="card tile" data-a="open" data-v="${r.id}"><div class="photo">${img(r)}${S.favs.includes(r.id) ? `<span class="fav">${I('heart')}</span>` : ''}</div><div class="tx"><b>${esc(nameOf(r))}</b><div class="meta">${isAdapted(r) ? '<span class="tag m">adaptée</span>' : ''}<span>${r.time} min</span><span>≈ ${eur(perPortion(r))}/pers.</span></div></div></button>`).join('')}</div>
    ${list.length > n ? `<button class="btn sec full" data-a="recmore" style="margin-top:12px">Voir plus de plats (encore ${list.length - n})</button>` : ''}`;
}
function recipesScreen() {
  const hidden = RECIPES.length - RECIPES.filter(recipeAllowed).length;
  return `<div class="wrap stack screen"><h1>Recettes</h1>
    <div><label class="sr" for="recq">Chercher une recette ou un ingrédient</label><input type="search" id="recq" value="${esc(ui.recQ)}" placeholder="Chercher un plat, un ingrédient…" autocomplete="off"></div>
    <div class="days" style="margin:0">${REC_FILTERS.map(([v, l]) => `<button class="chip ${ui.recF === v ? 'on' : ''}" data-a="recf" data-v="${v}" aria-pressed="${ui.recF === v}" style="flex:none">${l}</button>`).join('')}</div>
    <div class="days" style="margin:0">${REC_CUIS.map(([v, l]) => `<button class="chip ${(ui.recC || 'all') === v ? 'on' : ''}" data-a="recc" data-v="${v}" aria-pressed="${(ui.recC || 'all') === v}" style="flex:none">${l}</button>`).join('')}</div>
    <div id="reclist">${recipeTiles(recipeList())}</div>
    ${hidden ? `<p class="est">${hidden} recette${hidden > 1 ? 's sont cachées' : ' est cachée'} : elle${hidden > 1 ? 's ont' : ' a'} besoin d'un aliment que tu as exclu, sans remplaçant possible.</p>` : ''}
    <p class="est">Photos : Wikimedia Commons (licences libres). Pour les variantes, c'est une vraie photo d'un plat du même type, indiquée « photo d'illustration ».</p></div>`;
}
function coursesScreen() {
  const seg = `<div class="seg" role="tablist"><button role="tab" aria-selected="${ui.shopTab === 'liste'}" class="${ui.shopTab === 'liste' ? 'on' : ''}" data-a="shoptab" data-v="liste">Liste de courses</button><button role="tab" aria-selected="${ui.shopTab === 'frigo'}" class="${ui.shopTab === 'frigo' ? 'on' : ''}" data-a="shoptab" data-v="frigo">Frigo & placard</button></div>`;
  if (ui.shopTab === 'frigo') return `<div class="wrap stack screen"><h1>Courses</h1>${seg}${fridgeView()}</div>`;
  const L = shoppingList();
  const all = L.items, done = all.filter(i => S.checked[i.id]).length;
  const groups = {};
  all.forEach(i => { (groups[i.aisle] = groups[i.aisle] || []).push(i); });
  const left = all.filter(i => !S.checked[i.id]).reduce((t, i) => t + i.price, 0);
  return `<div class="wrap stack screen ${ui.storeMode ? 'storemode' : ''}">
    <div class="head"><div><h1>Courses</h1><p class="mut">${esc(S.prof.store || 'Ton magasin')}${S.prof.storeDetail ? ' · ' + esc(S.prof.storeDetail) : ''}</p></div><button class="ib" data-a="sharelist" aria-label="Partager la liste">${I('share')}</button></div>
    ${seg}
    ${!S.plan && !S.extra.length ? `<div class="card empty"><span class="em">🛒</span><p class="mut">Ta liste se remplit toute seule à partir de ton planning.</p><button class="btn" data-a="gen">Créer mon planning</button></div>` : `
    <div class="card"><div class="row between"><b>${done} sur ${all.length} dans le panier</b><b>≈ ${eur(L.total)}</b></div><div class="bar" style="margin-top:8px"><i style="width:${all.length ? done / all.length * 100 : 0}%"></i></div>
      <p class="est" style="margin-top:6px">Paquets réellement vendus. ${L.realN ? `${L.realN} prix réel${L.realN > 1 ? 's' : ''} (tapé${L.realN > 1 ? 's' : ''} par toi), le reste estimé.` : 'Prix estimés : touche un prix pour mettre le vrai prix de ton magasin.'} Il reste ≈ ${eur(left)} à acheter.</p>
      <div class="acts"><button class="btn small ${ui.storeMode ? 'mint' : 'sec'}" data-a="storemode" aria-pressed="${ui.storeMode}">${I('eye')} Mode magasin</button>${done ? `<button class="btn small sec" data-a="uncheck">Tout décocher</button>` : ''}</div></div>
    ${S.plan ? statusCard() : ''}
    <form class="row" data-form="extra"><label class="sr" for="extra">Ajouter un article</label><input type="text" id="extra" placeholder="Ajouter un article (ex. papier toilette)" autocomplete="off"><button class="btn small yel" type="submit" aria-label="Ajouter">${I('plus')}</button></form>
    ${done === all.length && all.length ? paidCard(L.total) : ''}
    ${Object.keys(groups).map(a => `<div class="card aisle"><h3><span>${a === 'xx' ? 'Divers' : AISLES[a]}</span><small class="mut">${groups[a].length}</small></h3>${groups[a].map(itemRow).join('')}</div>`).join('')}
    ${L.owned.length ? `<div class="card aisle"><h3>Je l'ai déjà</h3>${L.owned.map(it => `<div class="it"><div class="grow"><span class="nm">${esc(ING[it.id].name)}</span><span class="q">${packText(it)}</span></div><button class="btn small sec" data-a="own" data-v="${it.id}">Remettre</button></div>`).join('')}</div>` : ''}
    ${L.placard.length ? `<details class="card"><summary style="font:600 17px var(--f1);cursor:pointer;min-height:32px">Déjà au placard (${L.placard.length})</summary><p class="mut" style="margin:6px 0">Pas ajoutés à la liste. Modifie-les dans Profil › Organisation ou dans Frigo & placard.</p>${L.placard.map(p => `<div class="it"><span class="grow nm" style="font-weight:700">${esc(ING[p.id].name)}</span><small class="mut">${p.why}</small></div>`).join('')}</details>` : ''}`}
  </div>`;
}
function itemRow(it) {
  const on = !!S.checked[it.id];
  if (it.extra) return `<div class="it ${on ? 'done' : ''}"><button class="cbx" data-a="chk" data-v="${it.id}" aria-label="${on ? 'Décocher' : 'Cocher'} ${esc(it.extra.t)}" aria-pressed="${on}">${on ? I('check') : ''}</button><div class="grow"><span class="nm">${esc(it.extra.t)}</span></div><button class="ib" data-a="rmextra" data-v="${it.extra.id}" aria-label="Supprimer" style="width:40px;height:40px;box-shadow:none">${I('x')}</button></div>`;
  const g = ING[it.id];
  return `<div class="it ${on ? 'done' : ''}"><button class="cbx" data-a="chk" data-v="${it.id}" aria-label="${on ? 'Décocher' : 'Cocher'} ${esc(g.name)}" aria-pressed="${on}">${on ? I('check') : ''}</button>
    <div class="grow"><span class="nm">${esc(g.name)}</span><span class="q">${packText(it)} · il te faut ${qtyText(g, it.need)}</span>${(() => { const b = cheaperAlt(it.id); return b && !on ? `<span class="q" style="color:var(--ok)">💡 Moins cher : ${esc(ING[b].name.toLowerCase())}</span>` : ''; })()}</div>
    <div style="text-align:right"><button class="btn ghost pr" data-a="setprice" data-v="${it.id}" aria-label="Prix de ${esc(g.name)} : ${it.real ? 'prix réel' : 'estimé'} ${eur(it.price)}. Modifier" style="min-height:32px;padding:0">${it.real ? '' : '≈ '}${eur(it.price)}</button><div style="font:700 11px var(--f2);color:var(--mut)">${it.real ? 'prix réel' : 'estimation'}</div>${on ? '' : `<button class="btn ghost" data-a="own" data-v="${it.id}" style="min-height:32px;padding:0;font:700 13px var(--f2)">j'en ai</button>`}</div></div>`;
}
function paidCard(total) {
  return `<div class="card" style="background:var(--mint);color:#2B1B10"><b style="font:600 20px var(--f1)">Tout est dans le panier ! 🎉</b><p style="margin:6px 0 10px">Combien as-tu payé ? Ça met ton budget à jour.</p>
    <form class="row" data-form="paid"><label class="sr" for="paid">Montant payé</label><input type="text" inputmode="decimal" id="paid" placeholder="${fmtNum(total)}"><button class="btn small" type="submit">Enregistrer</button></form></div>`;
}
function fridgeView() {
  const items = [...S.pantry].sort((a, b) => (daysLeft(a) ?? 999) - (daysLeft(b) ?? 999));
  const col = p => { const d = daysLeft(p); return d === null ? 'var(--card)' : d <= 1 ? 'var(--pink)' : d <= 3 ? 'var(--yel)' : 'var(--mint)'; };
  return `<p class="mut">Ce que tu as chez toi. Les produits proches de leur date sont mis en avant dans tes menus pour éviter le gaspillage.</p>
    <form class="card stack" data-form="pantry" style="gap:10px"><div><label class="lbl" for="pname">Produit</label><input type="text" id="pname" list="inglist" placeholder="Ex. Épinards frais" autocomplete="off" required></div>
      <datalist id="inglist">${Object.values(ING).map(g => `<option value="${esc(g.name)}">`).join('')}</datalist>
      <div class="grid2"><div><label class="lbl" for="pqty">Quantité (facultatif)</label><input type="text" id="pqty" placeholder="Ex. 300 (g, ml ou pièces)"></div><div><label class="lbl" for="pexp">À consommer avant</label><input type="date" id="pexp"></div></div>
      <button class="btn yel" type="submit">${I('plus')} Ajouter au frigo / placard</button></form>
    ${items.length ? `<div class="card">${items.map(p => { const d = daysLeft(p); return `<div class="pan"><span class="dot" style="background:${col(p)}"></span><div class="grow"><b>${esc(p.name)}</b>${p.qty ? ` <span class="mut">· ${esc(p.qty)}${p.ing && ING[p.ing].unit !== 'pc' ? ' ' + ING[p.ing].unit : ''}</span>` : ''}<div class="meta">${d === null ? 'pas de date' : d < 0 ? 'date dépassée' : d === 0 ? "à finir aujourd'hui" : d === 1 ? 'à finir demain' : 'encore ' + d + ' jours'}${p.ing ? '' : ' · pas reconnu dans les recettes'}</div></div><button class="ib" data-a="rmpan" data-v="${p.id}" aria-label="Supprimer ${esc(p.name)}" style="width:40px;height:40px;box-shadow:none">${I('trash')}</button></div>`; }).join('')}</div>` : '<div class="empty"><span class="em">🧊</span><p class="mut">Ton frigo est vide dans l\'appli. Ajoute ce que tu as pour que Popote l\'utilise en priorité.</p></div>'}
    ${expiring().length ? antiGaspi(expiring()) : ''}`;
}
function profileScreen() {
  const p = S.prof;
  const diet = DIETS.find(d => d[0] === p.diet);
  const row = (g, em, t, sub) => `<button class="card rc" data-a="edit" data-v="${g}" style="padding:12px"><span class="em" style="font-size:26px;width:44px;height:44px;display:grid;place-items:center;border-radius:12px;background:var(--soft)">${em}</span><div class="grow"><b>${t}</b><div class="meta">${sub}</div></div><span aria-hidden="true">›</span></button>`;
  const exN = p.dislikes.length + p.manual.length;
  return `<div class="wrap stack screen">
    <div class="row">${LOGO.replace('class="logo"', 'style="width:64px;height:64px"')}<div><h1>${S.name ? esc(S.name) : 'Mon profil'}</h1><p class="mut">Tout est enregistré sur ce téléphone.</p></div></div>
    <h2>Mes réglages</h2>
    ${row('budget', '💶', 'Budget', `${eur0(p.amount)} par ${p.period === 'mois' ? 'mois' : 'semaine'}`)}
    ${row('store', '🏪', 'Magasin', esc(p.store || 'à choisir') + (p.storeDetail ? ' · ' + esc(p.storeDetail) : ''))}
    ${row('foyer', '👨‍👩‍👧', 'Foyer', `${p.adults} adulte${p.adults > 1 ? 's' : ''}${p.kids ? ` · ${p.kids} enfant${p.kids > 1 ? 's' : ''}` : ''}`)}
    ${row('likes', '😋', 'Goûts, régime & gras', `${esc(diet ? diet[1] : '')} · ${p.likes.length} envie${p.likes.length > 1 ? 's' : ''} · ${(FAT.find(f => f[0] === (p.fat || 'libre')) || FAT[0])[1].toLowerCase()}`)}
    ${row('avers', '🚫', 'Exclusions & allergies', `${exN} aliment${exN > 1 ? 's' : ''} exclu${exN > 1 ? 's' : ''} · ${p.allergies.length ? p.allergies.map(a => ALG[a][1]).join(', ') : 'aucune allergie'}`)}
    ${row('plan', '🗓️', 'Organisation', `${p.days} jours · ${p.meals.join(' + ')} · ${p.tWeek} min en semaine`)}
    <h2>Mes dépenses</h2>
    <div class="card">${S.spend.length ? S.spend.slice(0, 12).map(x => `<div class="pan"><div class="grow"><b>${eur(x.amt)}</b> <span class="mut">· ${esc(x.store || '')}</span><div class="meta">${longDate(parse(x.date))}</div></div><button class="ib" data-a="rmspend" data-v="${x.id}" aria-label="Supprimer cette dépense" style="width:40px;height:40px;box-shadow:none">${I('trash')}</button></div>`).join('') : '<p class="mut">Aucune dépense enregistrée.</p>'}
      <div class="acts"><button class="btn small yel" data-a="spend">${I('plus')} Ajouter une dépense</button></div>
      ${S.spend.length ? `<p class="est" style="margin-top:8px">Coût moyen d'un repas par personne (planning actuel) : ≈ ${S.plan ? eur(planCost(S.plan.slots) / Math.max(1, S.plan.slots.length) / Math.max(1, persons())) : '—'}</p>` : ''}</div>
    <h2>Historique des menus</h2>
    <div class="card">${S.history.length ? S.history.map((h, i) => `<div class="pan"><div class="grow"><b>Depuis le ${longDate(parse(h.start))}</b><div class="meta">${h.days} jours · ${h.recipes.length} plats · ≈ ${eur(h.cost)}</div><div class="meta">${h.recipes.slice(0, 4).map(id => REC[id] ? esc(nameOf(REC[id])) : '').join(', ')}${h.recipes.length > 4 ? '…' : ''}</div></div><button class="btn small sec" data-a="reuse" data-v="${i}">Reprendre</button></div>`).join('') : '<p class="mut">Tes anciens plannings apparaîtront ici.</p>'}</div>
    <h2>Apparence</h2>
    <div class="seg" role="group" aria-label="Thème">${[['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) => `<button class="${S.theme === v ? 'on' : ''}" data-a="theme" data-v="${v}">${l}</button>`).join('')}</div>
    <h2>Sauvegarde</h2>
    <div class="card stack" style="gap:10px"><p class="mut">Tes données restent sur ce téléphone. Fais une sauvegarde pour les garder si tu changes de téléphone.</p>
      <div class="acts" style="margin:0"><button class="btn small sec" data-a="export">Exporter mes données</button><label class="btn small sec" for="imp" style="cursor:pointer">Importer une sauvegarde</label><input type="file" id="imp" accept="application/json,.json" class="sr"></div></div>
    <button class="btn mint full" data-a="shareapp">${I('share')} Partager l'appli</button>
    ${ui.confirm === 'reset' ? `<div class="card" style="background:var(--pink);color:#2B1B10"><b>Tout effacer ?</b><p style="margin:6px 0 10px">Profil, planning, frigo, dépenses : tout sera supprimé de ce téléphone.</p><div class="acts"><button class="btn small sec" data-a="cancel">Annuler</button><button class="btn small" data-a="reset">Oui, tout effacer</button></div></div>` : `<button class="btn ghost" data-a="askreset">Tout effacer et recommencer</button>`}
    <p class="est">Prix : estimations moyennes par paquet, ajustées selon l'enseigne. Aucune enseigne ne fournit ses prix réels aux applis. Photos : Wikimedia Commons, licences libres.</p>
  </div>`;
}

/* ---------- surcouches (recette, cuisine, feuilles) ---------- */
function recipeOverlay(o) {
  const r = REC[o.id], fav = S.favs.includes(r.id);
  const n = o.n || (o.slot && S.plan && (S.plan.slots.find(s => s.id === o.slot) || {}).n) || Math.max(1, Math.round(persons()));
  o.n = n;
  const pm = pantryMap(), st = new Set(S.prof.staples);
  const tw = traceWarn(r);
  const steps = stepsOf(r).map(s => s.replace(/\s*\[(\d+)\]/, (m, x) => ` <span class="tag y">${I('clock')} ${x} min</span>`));
  return `<div class="fullscr" role="dialog" aria-modal="true" aria-label="${esc(nameOf(r))}"><div class="inner">
    <div class="photo hero">${img(r, true)}<div class="tb"><button class="ib" data-a="close" aria-label="Fermer">${I('back')}</button><button class="ib ${fav ? 'on' : ''}" data-a="fav" data-v="${r.id}" aria-label="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}" aria-pressed="${fav}">${I('heart')}</button></div><a class="credit" href="${commonsPage(r)}" target="_blank" rel="noopener">${r.illus ? "Photo d'illustration (plat du même type)" : 'Photo'} : Wikimedia Commons ↗</a></div>
    <div class="stack" style="margin-top:16px">
      <h1>${esc(nameOf(r))}</h1>
      <div class="chips"><span class="tag y">${I('clock')} ${r.prep} min de préparation${r.cook ? ' + ' + r.cook + ' min de cuisson' : ''}</span><span class="tag">${['', 'Facile', 'Moyen', 'Plus long'][r.diff]}</span>${isRich(r) ? '<span class="tag p">Plat riche</span>' : r.tags.includes('leger') ? '<span class="tag m">Léger</span>' : ''}<span class="tag m">≈ ${eur(recipeCost(r, n))} pour ${fmtNum(n)} · ${eur(perPortion(r))}/pers.</span>${r.prot >= 15 ? `<span class="tag">💪 ${r.prot} g de protéines/pers.</span>` : ''}</div>
      ${!recipeAllowed(r) ? `<div class="soft" style="background:var(--yel);color:#2B1B10"><b>Ce plat ne te sera plus proposé</b><br>Il contient un aliment que tu as exclu et qu'on ne peut pas enlever sans changer le plat.</div>` : ''}
      ${isAdapted(r) ? `<div class="soft" style="background:var(--mint);color:#2B1B10"><b>Adaptée pour toi</b>${ADAPT[r.id].removed.length ? `<br>Sans ${ADAPT[r.id].removed.map(id => ING[id].name.toLowerCase()).join(', ')} (retiré des étapes).` : ''}${ADAPT[r.id].subs.map(([a, b]) => `<br>${esc(ING[a].name)} → ${esc(ING[b].name.toLowerCase())}`).join('')}${ADAPT[r.id].eco.map(([a, b]) => `<br>💡 ${esc(ING[a].name)} → ${esc(ING[b].name.toLowerCase())} (moins cher, même usage)`).join('')}${(ADAPT[r.id].added || []).map(a => `<br>❤️ + ${esc(ING[a].name.toLowerCase())} (tu adores)`).join('')}</div>` : ''}
      ${algOf(r).length ? `<p><b>Contient :</b> ${algOf(r).map(a => ALG[a][1]).join(', ')}</p>` : '<p class="mut">Aucun des 14 allergènes majeurs dans les ingrédients.</p>'}
      ${tw.length ? `<div class="soft" style="background:var(--pink);color:#2B1B10"><b>⚠️ Attention :</b> selon la marque, un ingrédient peut contenir des traces de ${tw.map(a => ALG[a][1].toLowerCase()).join(', ')}. Vérifie l'étiquette.</div>` : ''}
      <div class="row between"><h2>Ingrédients</h2><div class="stepper"><button class="ib" data-a="rpor" data-v="-1" aria-label="Une part de moins">${I('minus')}</button><b style="font-size:22px">${fmtNum(n)}</b><button class="ib" data-a="rpor" data-v="1" aria-label="Une part de plus">${I('plus')}</button></div></div>
      <div>${ingOf(r).map(x => { const g = ING[x.id]; const have = st.has(x.id) || pm[x.id]; return `<div class="ing"><span>${esc(g.name)}${have ? ' <span class="tag m">tu en as</span>' : ''}</span><span class="row" style="gap:4px;flex:none"><b>${qtyText(g, x.q * n / r.b)}</b><button class="nope" data-a="nolike" data-v="${x.id}" aria-label="Je n'aime pas : ${esc(g.name.toLowerCase())}" title="Je n'aime pas">👎</button></span></div>`; }).join('')}<div class="ing"><span class="mut">Sel, poivre</span><span class="mut">au goût</span></div></div>
      <h2>Préparation</h2><ol class="steps">${steps.map(s => `<li><p>${s}</p></li>`).join('')}</ol>
      <button class="btn full" data-a="cook" data-v="${r.id}">${I('play')} Cuisiner pas à pas</button>
      <button class="btn sec full" data-a="addto" data-v="${r.id}">${I('cal')} Ajouter au planning</button>
    </div></div></div>`;
}
function cookOverlay(o) {
  const r = REC[o.id], st = stepsOf(r)[o.i], m = st.match(/\[(\d+)\]/);
  const txt = st.replace(/\s*\[\d+\]/, '');
  const t = o.timer;
  const mm = t ? Math.floor(t.left / 60) + ':' + pad(t.left % 60) : '';
  return `<div class="cook" role="dialog" aria-modal="true" aria-label="Cuisiner ${esc(nameOf(r))}">
    <div class="row between"><button class="ib" data-a="close" aria-label="Quitter">${I('x')}</button><b>Étape ${o.i + 1} sur ${stepsOf(r).length}</b><span style="width:44px"></span></div>
    <div class="prog" style="flex:none;margin-top:12px"><i style="width:${(o.i + 1) / stepsOf(r).length * 100}%"></i></div>
    <div class="txt"><p>${esc(txt)}</p>
      ${m ? `<div class="card" style="text-align:center">${t ? `<div class="timer" aria-live="polite">${mm}</div><div class="acts" style="justify-content:center"><button class="btn small sec" data-a="tpause">${t.run ? I('pause') + ' Pause' : I('play') + ' Reprendre'}</button><button class="btn small sec" data-a="treset" data-v="${m[1]}">Recommencer</button></div>` : `<button class="btn yel" data-a="tstart" data-v="${m[1]}">${I('clock')} Lancer le minuteur ${m[1]} min</button>`}</div>` : ''}</div>
    <div class="row" style="max-width:640px;margin:0 auto;width:100%"><button class="btn sec grow" data-a="cprev" ${o.i ? '' : 'disabled'}>Précédent</button>${o.i < stepsOf(r).length - 1 ? '<button class="btn grow" data-a="cnext">Suivant</button>' : '<button class="btn mint grow" data-a="cdone">Terminé ! 🎉</button>'}</div>
  </div>`;
}
function swapSheet(o) {
  const s = S.plan.slots.find(x => x.id === o.slot); if (!s) return '';
  const cur = REC[s.r];
  const q = norm(o.q || '');
  let list;
  if (q) list = poolFor(s.m).filter(r => r.id !== s.r && (nnOf(r).includes(q) || ingOf(r).some(x => ING[x.id].keys.some(k => k.includes(q))))).slice(0, o.qn || 20);
  else if (o.mode === 'eco') list = (o.eco || (o.eco = cheapFor(s.m).filter(r => r.id !== s.r).slice(0, 40).map(r => [r, basketDelta(s, r.id)]).sort((a, b) => a[1] - b[1]).slice(0, 12).map(x => x[0].id))).map(id => REC[id]);
  else list = (o.list || (o.list = swapIdeas(s).map(r => r.id))).map(id => REC[id]);
  const total = planCost(S.plan.slots);
  const rows = list.map(r => { const d = basketDelta(s, r.id), st = budgetStatus(total + d, S.plan.days); return `<button class="card rc" data-a="doswap" data-v="${r.id}" style="padding:8px"><div class="photo" style="width:64px;height:64px">${img(r)}</div><div class="grow"><b>${esc(nameOf(r))}</b><div class="meta">${isRich(r) ? '<span class="tag p">riche</span>' : ''}${isAdapted(r) ? '<span class="tag m">adaptée</span>' : ''}<span>${r.time} min</span><span style="font-weight:800;color:${d < -0.005 ? 'var(--ok)' : d > 0.005 ? 'var(--warn)' : 'inherit'}">panier ${Math.abs(d) < 0.005 ? '= ' : d < 0 ? '−' + eur(-d) : '+' + eur(d)}</span>${st.k === 'over' && d > 0.005 ? '<span class="tag p">hors budget</span>' : ''}</div></div></button>`; }).join('');
  return `<div class="scrim" data-a="close"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="Choisir un plat"><div class="inner">
    <div class="row between"><h2>${cur ? `Remplacer « ${esc(nameOf(cur))} »` : `Choisir : ${MEAL_LBL[s.m]}`}</h2><button class="ib" data-a="close" aria-label="Fermer">${I('x')}</button></div>
    <p class="mut">Panier actuel : <b>${eur(total)}</b> (budget ${eur0(budgetOf(S.plan.days))}). Le chiffre de chaque plat = ce que ça change sur le panier.</p>
    <div><label class="sr" for="swq">Chercher un plat ou un ingrédient</label><input type="search" id="swq" value="${esc(o.q || '')}" placeholder="Chercher parmi ${poolFor(s.m).length} plats possibles" autocomplete="off"></div>
    ${q ? '' : `<div class="seg" role="group"><button class="${o.mode !== 'eco' ? 'on' : ''}" data-a="swmode" data-v="idees">Idées pour toi</button><button class="${o.mode === 'eco' ? 'on' : ''}" data-a="swmode" data-v="eco">Les moins chères</button></div>`}
    <div class="stack" style="gap:10px" id="swlist">${rows || '<p class="mut">Aucun plat trouvé.</p>'}</div>
    ${q ? (list.length >= (o.qn || 20) ? `<button class="btn sec" data-a="swqmore">Voir plus de résultats</button>` : '') : o.mode === 'eco' ? '' : `<button class="btn sec" data-a="moreswap">${I('refresh')} Autres idées</button>`}
  </div></div>`;
}
function addToSheet(o) {
  const pl = S.plan;
  if (!pl) return `<div class="scrim" data-a="close"></div><div class="sheet"><div class="inner"><h2>Pas de planning</h2><p class="mut">Crée d'abord un planning.</p><button class="btn" data-a="gen">Créer mon planning</button></div></div>`;
  const dates = []; for (let i = 0; i < pl.days; i++) dates.push(ymd(addDays(parse(pl.start), i)));
  const r = REC[o.id];
  return `<div class="scrim" data-a="close"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="Ajouter au planning"><div class="inner">
    <div class="row between"><h2>Ajouter « ${esc(nameOf(r))} »</h2><button class="ib" data-a="close" aria-label="Fermer">${I('x')}</button></div>
    <p class="mut">Choisis le jour et le repas. S'il y a déjà un plat, il sera remplacé.</p>
    <div class="stack" style="gap:8px">${dates.map(d => `<div class="row between card" style="padding:8px 12px"><b>${longDate(parse(d))}</b><div class="row">${(r.course === 'plat' ? ['midi', 'soir'] : r.course === 'matin' ? ['matin'] : ['dessert', 'matin']).map(m => `<button class="btn small ${pl.slots.some(s => s.d === d && s.m === m && filled(s)) ? 'sec' : 'yel'}" data-a="putin" data-v="${d}:${m}">${MEAL_LBL[m].split(' ').slice(1).join(' ')}</button>`).join('')}</div></div>`).join('')}</div>
  </div></div>`;
}
function spendSheet() {
  return `<div class="scrim" data-a="close"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="Ajouter une dépense"><div class="inner">
    <div class="row between"><h2>Ajouter une dépense</h2><button class="ib" data-a="close" aria-label="Fermer">${I('x')}</button></div>
    <form class="stack" data-form="spend" style="gap:12px"><div><label class="lbl" for="samt">Montant (€)</label><input type="text" inputmode="decimal" id="samt" required></div>
      <div><label class="lbl" for="sstore">Magasin</label><input type="text" id="sstore" value="${esc(S.prof.store)}"></div>
      <div><label class="lbl" for="sdate">Date</label><input type="date" id="sdate" value="${ymd(today())}"></div>
      <button class="btn" type="submit">Enregistrer</button></form></div></div>`;
}
function priceSheet(o) {
  const g = ING[o.id];
  return `<div class="scrim" data-a="close"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="Prix réel"><div class="inner">
    <div class="row between"><h2>Prix réel : ${esc(g.name)}</h2><button class="ib" data-a="close" aria-label="Fermer">${I('x')}</button></div>
    <p class="mut">Tape le prix affiché dans ton magasin pour <b>${esc(g.pl)}</b>. Popote l'utilisera pour tous tes calculs à la place de l'estimation (≈ ${eur(g.price * storeF())}).</p>
    <form class="stack" data-form="price" style="gap:12px"><div><label class="lbl" for="pprice">Prix du paquet (€)</label><input type="text" inputmode="decimal" id="pprice" value="${isReal(o.id) ? fmtNum(S.prices[o.id]) : ''}" placeholder="${fmtNum(g.price * storeF())}"></div>
      <button class="btn" type="submit">Enregistrer ce prix</button>${isReal(o.id) ? `<button class="btn sec" type="button" data-a="rmprice" data-v="${o.id}">Revenir à l'estimation</button>` : ''}</form></div></div>`;
}
function confirmSheet(o) {
  return `<div class="scrim" data-a="close"></div><div class="sheet" role="dialog" aria-modal="true"><div class="inner"><h2>${o.title}</h2><p>${o.text}</p><div class="acts"><button class="btn sec grow" data-a="close">Annuler</button><button class="btn grow" data-a="${o.ok}">${o.okLabel}</button></div></div></div>`;
}
function renderOv() {
  const ov = $('#ov'), o = ui.ov;
  if (!o) { ov.className = ''; ov.innerHTML = ''; document.body.style.overflow = ''; return; }
  ov.className = 'show'; document.body.style.overflow = 'hidden';
  const html = o.type === 'recipe' ? recipeOverlay(o) : o.type === 'cook' ? cookOverlay(o) : o.type === 'swap' ? swapSheet(o) : o.type === 'addto' ? addToSheet(o) : o.type === 'spend' ? spendSheet() : o.type === 'price' ? priceSheet(o) : o.type === 'confirm' ? confirmSheet(o) : '';
  ov.innerHTML = html;
}
function openOv(o) { ui.ovStack = ui.ov && o.type !== 'recipe' ? ui.ov : null; ui.ov = o; renderOv(); const f = $('#ov [data-a=close]'); if (f && o.type !== 'swap') f.focus({ preventScroll: true }); }
function closeOv() {
  if (ui.ov && ui.ov.type === 'cook') { stopTimer(); keepAwake(false); }
  ui.ov = ui.ovStack || null; ui.ovStack = null; renderOv(); render();
}

/* minuteur */
let tick = null;
function stopTimer() { clearInterval(tick); tick = null; }
function startTimer(min) {
  const o = ui.ov; stopTimer();
  o.timer = { left: min * 60, run: true };
  tick = setInterval(() => {
    if (!ui.ov || ui.ov.type !== 'cook' || !o.timer) { stopTimer(); return; }
    if (!o.timer.run) return;
    o.timer.left--;
    if (o.timer.left <= 0) { o.timer.left = 0; o.timer.run = false; stopTimer(); ring(); toast('⏰ Minuteur terminé !'); }
    const el = $('.timer'); if (el) el.textContent = Math.floor(o.timer.left / 60) + ':' + pad(o.timer.left % 60);
    if (!o.timer.run) renderOv();
  }, 1000);
  renderOv();
}
function ring() {
  try { navigator.vibrate && navigator.vibrate([300, 150, 300]); } catch (e) { }
  try {
    const A = window.AudioContext || window.webkitAudioContext; const a = new A();
    [0, .35, .7].forEach(t => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.25, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + t + .3); o.start(a.currentTime + t); o.stop(a.currentTime + t + .3); });
  } catch (e) { }
}

/* ---------- rendu ---------- */
function render() {
  applyTheme();
  if (!S.onboarded && !ui.seq) startOnboarding();
  if (ui.seq) { renderOnboarding(); return; }
  $('#app').style.paddingBottom = '';
  const body = ui.tab === 'home' ? homeScreen() : ui.tab === 'plan' ? planScreen() : ui.tab === 'recettes' ? recipesScreen() : ui.tab === 'courses' ? coursesScreen() : profileScreen();
  const tabs = [['home', 'Accueil', 'home'], ['plan', 'Planning', 'cal'], ['recettes', 'Recettes', 'book'], ['courses', 'Courses', 'cart'], ['profil', 'Profil', 'user']];
  $('#app').innerHTML = `<main>${body}</main><nav class="nav" aria-label="Navigation">${tabs.map(([k, l, i]) => `<button class="${ui.tab === k ? 'on' : ''}" data-a="tab" data-v="${k}" ${ui.tab === k ? 'aria-current="page"' : ''}>${I(i)}<span>${l}</span></button>`).join('')}</nav>`;
}

/* ---------- actions ---------- */
function toggle(arr, v) { const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); }
function shareText() {
  const L = shoppingList();
  let t = `🛒 Courses Popote${S.prof.store ? ' – ' + S.prof.store : ''}\n`;
  let a = null;
  L.items.filter(i => !S.checked[i.id]).forEach(i => {
    if (i.aisle !== a) { a = i.aisle; t += `\n${a === 'xx' ? 'Divers' : AISLES[a]}\n`; }
    t += i.extra ? `☐ ${i.extra.t}\n` : `☐ ${ING[i.id].name} : ${packText(i)}\n`;
  });
  t += `\nTotal estimé ≈ ${eur(L.total)}`;
  return t;
}
async function share(data, fallback) {
  try { if (navigator.share) { await navigator.share(data); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(fallback); toast('Copié ! Tu peux le coller dans un message.'); } catch (e) { toast("Le partage n'est pas disponible ici."); }
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, v = el.dataset.v, p = S.prof;
  if (el.tagName === 'A') return;
  switch (a) {
    // onboarding
    case 'obnext': obNext(); return;
    case 'obback': if (ui.i > 0) { ui.i--; render(); } else if (ui.edit) { S.prof = JSON.parse(ui.editBefore); save(); ui.seq = null; ui.edit = false; render(); } else { ui.i = 0; render(); } return;
    case 'period': if (p.period !== v) { p.period = v; const b = BUDGETS[v][1][0]; if (p.preset !== 'custom') { p.amount = b; p.preset = b; } else p.amount = Math.round(v === 'mois' ? p.amount * 52 / 12 : p.amount * 12 / 52); } break;
    case 'budget': if (v === 'custom') p.preset = 'custom'; else { p.preset = +v; p.amount = +v; } break;
    case 'store': p.store = v; { const d = $('#sdet'); if (d) p.storeDetail = d.value; } break;
    case 'cnt': { const [k, d] = v.split(':'); p[k] = Math.max(k === 'adults' ? 1 : 0, Math.min(12, p[k] + +d)); } break;
    case 'diet': p.diet = v; break;
    case 'fat': p.fat = v; break;
    case 'like': toggle(p.likes, v); break;
    case 'favi': p.favIng = p.favIng || []; toggle(p.favIng, v); break;
    case 'avcat': ui.avCat = v; break;
    case 'dis': toggle(p.dislikes, v); break;
    case 'unman': toggle(p.manual, v); break;
    case 'alg': toggle(p.allergies, v); break;
    case 'strict': p.strict = !p.strict; break;
    case 'days': p.days = +v; break;
    case 'wday': toggle(p.weekdays, +v); p.weekdays.sort(); break;
    case 'meal': toggle(p.meals, v); p.meals.sort((a, b) => MEAL_ORD[a] - MEAL_ORD[b]); break;
    case 'tweek': p.tWeek = +v; break;
    case 'tmidi': p.tMidi = +v || null; break;
    case 'twe': p.tWeekend = +v; break;
    case 'level': p.level = +v; break;
    case 'equip': toggle(p.equip, v); break;
    case 'staple': toggle(p.staples, v); break;
    case 'leftovers': p.leftovers = !p.leftovers; break;
    case 'tol': p.tol = +v; break;
    case 'eco': p.eco = v; break;
    // navigation
    case 'tab': ui.tab = v; ui.confirm = null; save(); render(); window.scrollTo(0, 0); return;
    case 'shoptab': ui.tab = 'courses'; ui.shopTab = v; render(); window.scrollTo(0, 0); return;
    case 'edit': editGroup(v); window.scrollTo(0, 0); return;
    // planning
    case 'manualplan': openOv({ type: 'confirm', title: 'Composer moi-même ?', text: `Un planning vide de ${p.days} jours démarre aujourd'hui. Tu choisis chaque plat (recherche dans tout le catalogue) et Popote recalcule le panier et le budget à chaque choix. L'ancien planning va dans l'historique.`, ok: 'genempty', okLabel: 'Composer' }); return;
    case 'genempty': if (generate(null, { empty: true })) { ui.ov = null; renderOv(); ui.tab = 'plan'; toast('À toi de jouer : touche « Choisir un plat ».'); } render(); return;
    case 'reopt': { const r = reoptimize(); render(); if (r) { const st = budgetStatus(r.after, S.plan.days); toast(r.after < r.before - 0.05 ? `Panier : ${eur(r.before)} → ${eur(r.after)}. ${STATUS[st.k][0]}.` : `Impossible de faire moins cher sans réduire les portions. ${STATUS[st.k][0]}.`); } } return;
    case 'gen': if (generate()) { ui.ov = null; renderOv(); ui.tab = 'plan'; toast('Ton planning est prêt !'); confetti(); } render(); return;
    case 'regen': openOv({ type: 'confirm', title: 'Refaire le planning ?', text: 'Tous les plats seront à nouveau choisis (les mêmes dates). L\'ancien planning va dans l\'historique.', ok: 'gen', okLabel: 'Refaire' }); return;
    case 'newplan': openOv({ type: 'confirm', title: 'Nouveau planning ?', text: `Un nouveau planning de ${p.days} jours démarre aujourd'hui. L'ancien va dans l'historique et la liste de courses est recalculée.`, ok: 'gen', okLabel: 'Créer' }); return;
    case 'day': ui.day = v; render(); return;
    case 'swap': openOv({ type: 'swap', slot: v }); return;
    case 'moreswap': { const o = ui.ov, s = S.plan.slots.find(x => x.id === o.slot); o.seen = new Set([...(o.seen || []), ...(o.list || [])]); let more = swapIdeas(s, 8, o.seen); if (!more.length) { o.seen = new Set(); more = swapIdeas(s, 8); } o.list = more.map(r => r.id); renderOv(); } return;
    case 'swmode': ui.ov.mode = v === 'eco' ? 'eco' : 'idees'; renderOv(); return;
    case 'swqmore': ui.ov.qn = (ui.ov.qn || 20) + 20; renderOv(); return;
    case 'doswap': { const s = S.plan.slots.find(x => x.id === ui.ov.slot); const was = !!s.r; s.lock = true; setSlotRecipe(S.plan.slots, s, v); save(); ui.ov = null; renderOv(); render(); let st = budgetStatus(planCost(S.plan.slots), S.plan.days), msg = '';
      if (st.k === 'over' && !S.plan.manual) { const r = reoptimize(); st = budgetStatus(r.after, S.plan.days); render(); msg = r.after < r.before - 0.05 ? ` Trop cher : j'ai réoptimisé les autres plats (ton choix est gardé).` : ''; }
      toast(`${was ? 'Plat remplacé' : 'Plat choisi'}. Panier ≈ ${eur(st.cost)} : ${STATUS[st.k][0].toLowerCase()}.${msg}`); } return;
    case 'applysave': { const [sid, rid] = v.split(':'); const s = S.plan.slots.find(x => x.id === sid); if (s) { setSlotRecipe(S.plan.slots, s, rid); save(); render(); toast(`Remplacé ! Panier ≈ ${eur(planCost(S.plan.slots))}, liste à jour.`); } } return;
    case 'por': { const [sid, d] = v.split(':'); const s = S.plan.slots.find(x => x.id === sid); if (s) { s.n = Math.max(1, Math.round((s.n + +d) * 10) / 10); save(); render(); } } return;
    case 'rmslot': { const s = S.plan.slots.find(x => x.id === v); S.plan.slots = S.plan.slots.filter(x => x.id !== v && !(s && s.double && x.rest && x.r === s.r && x.d === ymd(addDays(parse(s.d), 1)))); save(); render(); toast('Repas retiré.'); } return;
    case 'addslot': { const [d, m] = v.split(':'); const pool = poolFor(m); if (!pool.length) { toast('Aucune recette possible avec tes critères.'); return; } const s = { id: uid(), d, m, r: null, n: Math.round(persons() * 10) / 10 }; S.plan.slots.push(s); save(); render(); openOv({ type: 'swap', slot: s.id }); } return;
    case 'reuse': { const h = S.history[+v]; if (h && generate(h.recipes)) { ui.tab = 'plan'; toast('Menu repris à partir d\'aujourd\'hui.'); } render(); return; }
    // recettes
    case 'open': openOv({ type: 'recipe', id: v, slot: el.dataset.slot }); return;
    case 'recf': ui.recF = v; ui.recN = 24; render(); return;
    case 'recc': ui.recC = v; ui.recN = 24; render(); return;
    case 'recmore': { ui.recN = (ui.recN || 24) + 24; const l = $('#reclist'); if (l) l.innerHTML = recipeTiles(recipeList()); } return;
    case 'setprice': openOv({ type: 'price', id: v }); setTimeout(() => { const i = $('#pprice'); if (i) i.focus(); }, 50); return;
    case 'rmprice': delete S.prices[v]; save(); refreshEx(); ui.ov = null; renderOv(); render(); toast('Retour au prix estimé.'); return;
    case 'nolike': {
      const g = ING[v]; if (!g) return;
      // « Moutarde de Dijon » → « Moutarde » : on exclut l'aliment en général, pas seulement cette variété
      const full = g.name.replace(/\s*\(.*\)/, '').trim(), w1 = full.split(/\s+/)[0], nm = full !== w1 && g.keys.includes(norm(w1)) ? w1 : full;
      if (!S.prof.manual.some(m => norm(m) === norm(nm))) S.prof.manual.push(nm);
      const n = fixPlanAfterProfileChange(); save(); if (ui.ov) renderOv(); render();
      toast(`Noté : plus de ${nm.toLowerCase()} dans tes plats.${n ? ` ${n} plat${n > 1 ? 's remplacés' : ' remplacé'}.` : ''} Pour annuler : Profil, aliments exclus.`);
    } return;
    case 'fav': toggle(S.favs, v); save(); if (ui.ov) renderOv(); render(); toast(S.favs.includes(v) ? 'Ajouté aux favoris ♥' : 'Retiré des favoris'); return;
    case 'rpor': ui.ov.n = Math.max(1, Math.round((ui.ov.n + +v) * 10) / 10); renderOv(); return;
    case 'addto': openOv({ type: 'addto', id: v }); return;
    case 'putin': { const [d, m] = v.split(':'); const rid = ui.ov.id; let s = S.plan.slots.find(x => x.d === d && x.m === m); if (s) { s.rest = false; s.double = false; s.r = rid; s.lock = true; } else { S.plan.slots.push({ id: uid(), d, m, r: rid, n: Math.round(persons() * 10) / 10, lock: true }); } save(); ui.ov = null; ui.ovStack = null; renderOv(); ui.tab = 'plan'; ui.day = d; render(); toast(`Ajouté. Panier ≈ ${eur(planCost(S.plan.slots))}, liste mise à jour.`); } return;
    case 'cook': case 'cookfirst': if (!REC[v]) return; openOv({ type: 'cook', id: v, i: 0 }); keepAwake(true); return;
    case 'cnext': stopTimer(); ui.ov.timer = null; ui.ov.i++; renderOv(); return;
    case 'cprev': stopTimer(); ui.ov.timer = null; ui.ov.i = Math.max(0, ui.ov.i - 1); renderOv(); return;
    case 'cdone': stopTimer(); keepAwake(false); ui.ov = null; ui.ovStack = null; renderOv(); render(); confetti(); toast('Bon appétit ! 🍽️'); return;
    case 'tstart': case 'treset': startTimer(+v); return;
    case 'tpause': if (ui.ov.timer) { ui.ov.timer.run = !ui.ov.timer.run; if (ui.ov.timer.run && !tick) { const left = ui.ov.timer.left; startTimer(left / 60); ui.ov.timer.left = left; } renderOv(); } return;
    case 'close': closeOv(); return;
    // courses
    case 'chk': { S.checked[v] = !S.checked[v]; if (!S.checked[v]) delete S.checked[v]; save(); const L = shoppingList(); render(); if (L.items.length && L.items.every(i => S.checked[i.id]) && S.checked[v]) { confetti(); } } return;
    case 'own': if (S.owned[v]) delete S.owned[v]; else S.owned[v] = 1; save(); render(); return;
    case 'uncheck': S.checked = {}; save(); render(); return;
    case 'rmextra': S.extra = S.extra.filter(x => x.id !== v); delete S.checked['x:' + v]; save(); render(); return;
    case 'storemode': ui.storeMode = !ui.storeMode; keepAwake(ui.storeMode); render(); if (ui.storeMode) toast('Mode magasin : gros texte, écran allumé.'); return;
    case 'sharelist': share({ title: 'Liste de courses', text: shareText() }, shareText()); return;
    case 'rmpan': S.pantry = S.pantry.filter(x => x.id !== v); save(); render(); return;
    // budget / profil
    case 'spend': openOv({ type: 'spend' }); setTimeout(() => { const i = $('#samt'); if (i) i.focus(); }, 50); return;
    case 'rmspend': S.spend = S.spend.filter(x => x.id !== v); save(); render(); return;
    case 'theme': S.theme = v; save(); render(); return;
    case 'export': exportData(); return;
    case 'shareapp': { const u = location.origin + location.pathname; share({ title: 'Popote', text: 'Popote : mes repas de la semaine et ma liste de courses, dans mon budget.', url: u }, u); } return;
    case 'askreset': ui.confirm = 'reset'; render(); return;
    case 'cancel': ui.confirm = null; render(); return;
    case 'reset': try { localStorage.removeItem(KEY); } catch (er) { } S = DEFAULT(); ui.confirm = null; ui.tab = 'home'; refreshEx(); render(); return;
    default: return;
  }
  // changements de profil pendant l'onboarding
  save(); refreshEx();
  const y = window.scrollY; render(); window.scrollTo(0, y);
});

document.addEventListener('submit', e => {
  const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
  const k = f.dataset.form;
  if (k === 'manual') { const v = $('#man').value.trim(); if (v && !S.prof.manual.includes(v)) { S.prof.manual.push(v.slice(0, 40)); save(); refreshEx(); const y = scrollY; render(); scrollTo(0, y); toast(`« ${v} » exclu.`); } }
  if (k === 'extra') { const v = $('#extra').value.trim(); if (v) { S.extra.push({ id: uid(), t: v.slice(0, 60) }); save(); render(); const i = $('#extra'); if (i) i.focus(); } }
  if (k === 'paid' || k === 'spend') {
    const amt = parseFloat(String((k === 'paid' ? $('#paid') : $('#samt')).value).replace(',', '.'));
    if (!(amt > 0)) { toast('Entre un montant.'); return; }
    const date = k === 'spend' && $('#sdate').value ? $('#sdate').value : ymd(today());
    const store = k === 'spend' ? $('#sstore').value.trim() : S.prof.store;
    S.spend.unshift({ id: uid(), date, amt, store });
    if (k === 'paid') { S.checked = {}; S.owned = {}; S.extra = []; }
    save(); ui.ov = null; renderOv(); render(); toast(`Dépense de ${eur(amt)} enregistrée.`);
  }
  if (k === 'price') {
    const id = ui.ov && ui.ov.id, v = parseFloat(String($('#pprice').value).replace(',', '.'));
    if (!id) return;
    if (!(v > 0 && v < 1000)) { toast('Entre un prix, par ex. 2,49.'); return; }
    S.prices[id] = Math.round(v * 100) / 100; save(); refreshEx(); ui.ov = null; renderOv(); render();
    const st = S.plan ? budgetStatus(planCost(S.plan.slots), S.plan.days) : null;
    toast(`Prix réel enregistré.${st ? ` Panier ≈ ${eur(st.cost)} : ${STATUS[st.k][0].toLowerCase()}.` : ''}`);
  }
  if (k === 'pantry') {
    const name = $('#pname').value.trim(); if (!name) return;
    const n = norm(name);
    const g = Object.values(ING).find(x => norm(x.name) === n) || Object.values(ING).find(x => x.keys.includes(n));
    S.pantry.push({ id: uid(), name: g ? g.name : name, ing: g ? g.id : null, qty: $('#pqty').value.trim(), exp: $('#pexp').value || null });
    save(); render(); toast(g ? 'Ajouté. Popote en tiendra compte.' : 'Ajouté (pas reconnu dans les recettes, mais noté).');
  }
});

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'avq') { ui.avQ = t.value; const pos = t.selectionStart; render(); const i = $('#avq'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } }
  if (t.id === 'recq') { ui.recQ = t.value; ui.recN = 24; const l = $('#reclist'); if (l) l.innerHTML = recipeTiles(recipeList()); }
  if (t.id === 'swq') { ui.ov.q = t.value; const pos = t.selectionStart; renderOv(); const i = $('#swq'); if (i) { i.focus(); i.setSelectionRange(pos, pos); } }
  if (t.id === 'amt') { const v = parseFloat(String(t.value).replace(',', '.')); if (v >= 5) { S.prof.amount = v; save(); } }
  if (t.id === 'ndays') { const v = parseInt(t.value); if (v >= 1 && v <= 31) { S.prof.days = v; save(); } }
  if (t.id === 'name') { S.name = t.value.slice(0, 30); save(); }
  if (t.id === 'sdet') { S.prof.storeDetail = t.value.slice(0, 60); save(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'imp') {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        if (!d || typeof d !== 'object' || !d.prof) throw new Error('format');
        S = Object.assign(DEFAULT(), d); S.prof = Object.assign(DEFAULT().prof, d.prof); sanitize(); save(); refreshEx(); render(); toast('Sauvegarde importée !');
      } catch (er) { toast("Ce fichier n'est pas une sauvegarde Popote."); }
    };
    rd.readAsText(f);
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && ui.ov) closeOv(); });
function exportData() {
  const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
  const name = 'popote-sauvegarde-' + ymd(today()) + '.json';
  try {
    const file = new File([blob], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: 'Sauvegarde Popote' }).catch(() => { }); return; }
  } catch (e) { }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Sauvegarde téléchargée.');
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && ui.ov && ui.ov.type === 'cook') keepAwake(true); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

render();
