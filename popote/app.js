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
// Prix indicatifs par paquet. Les prix saisis par le foyer restent prioritaires.
function stock(category, aisle, rows, flags='', al=[], aliases=[], unit='g', traces=[]) {
  for (const row of rows.split(';')) {
    const [id,name,size,price,protein] = row.split('|');
    const pq = Number(size);
    ING[id] = {id,name,aisle,unit,pq,pl:pq+' '+unit,price:+price,al,tr:traces,flags,
      keys:[name,...aliases].map(norm)};
    if (protein) extraProtein[id] = +protein;
    offer(category,name);
  }
}
function offer(cat, label) {
  if (!AVERSIONS[cat].split(', ').some(v=>norm(v)===norm(label))) AVERSIONS[cat] += ', '+label;
}
const extraProtein = {};
stock('Laitiers & œufs','fr','comte|Comté|200|3.39|0.27;bleu|Bleu|150|2.4|0.2;gouda|Gouda|200|2.69|0.24;ricotta|Ricotta|250|1.89|0.09;brie|Brie|200|2.45|0.18;tomme|Tomme|200|3.2|0.23;camembert|Camembert|250|2.69|0.2;halloumi|Halloumi|225|3.8|0.22','l',['lait'],['fromage','lait']);
stock('Laitiers & œufs','cr','fleurette|Crème fleurette|200|1.49;legere|Crème légère|200|1.15;semi|Crème semi-épaisse|200|1.25','l',['lait'],['crème','lait'],'ml');
stock('Sauces & condiments','mo','soja_c|Crème de soja|200|1.35','',['soja'],['soja','crème'],'ml');
stock('Sauces & condiments','mo','avoine_c|Crème d’avoine|200|1.69','',['gluten'],['avoine','crème'],'ml');
stock('Sauces & condiments','mo','riz_c|Crème de riz|200|1.89','',[],['riz','crème'],'ml');
stock('Féculents & céréales','fe','farfalle|Farfalle|500|1.25|0.12;rigatoni|Rigatoni|500|1.35|0.12;orzo|Orzo|500|1.49|0.12;coquillettes|Coquillettes|500|0.89|0.12;linguine|Linguine|500|1.29|0.12;torsades|Torsades|500|0.99|0.12;conchiglie|Conchiglie|500|1.4|0.12','',['gluten'],['pâtes','blé']);
stock('Féculents & céréales','cr','poeler|Gnocchis à poêler|400|2.15|0.04','',['gluten'],['gnocchi','blé'], 'g',['oeufs','lait']);
stock('Féculents & céréales','fe','riz_cuit|Riz complet précuit|250|1.39|0.026;quinoa_cuit|Quinoa précuit|250|1.89|0.04;millet|Millet précuit|250|2.1|0.035;sarrasin|Sarrasin précuit|250|1.99|0.035');
for(const id of ['riz_cuit','quinoa_cuit','millet','sarrasin']) ING[id].keys.push(ING[id].keys[0].split(' ')[0]);
stock('Viandes','bo','agneau|Agneau émincé|300|6.9|0.2;lapin|Filets de lapin|300|6.5|0.21;pintade|Filets de pintade|300|5.89|0.22;canard_f|Aiguillettes de canard|300|5.5|0.22;veau_f|Escalopes de veau|300|6.95|0.21;roti_b|Rosbif cuit|160|3.79|0.26','m',[],['viande']);
stock('Viandes','ch','roti_p|Rôti de porc cuit|160|2.85|0.22;bayonne|Jambon de Bayonne|100|3.25|0.26','mp',[],['viande','porc']);
for(const [id,n] of Object.entries({agneau:'agneau',lapin:'lapin',pintade:'pintade',canard_f:'canard',veau_f:'veau',roti_b:'bœuf',bayonne:'jambon'})) ING[id].keys.push(norm(n));
for(const id of ['pintade','canard_f']) ING[id].keys.push('volaille');
stock('Poissons & fruits de mer','co','sardine|Sardines|120|1.55|0.24;maquereau|Maquereau|120|1.75|0.23;truite|Truite fumée|120|4.29|0.22','f',['poisson'],['poisson']);
ING.truite.aisle='po'; ING.truite.keys.push('truite');
stock('Légumes','fl','radis|Radis|200|1.2;betterave|Betterave cuite|500|1.5;mache|Mâche|125|1.39;roquette|Roquette|125|1.49;fenouil|Fenouil|300|1.45;endive|Endives|500|1.75;chou_r|Chou rouge|500|1.35');
ING.betterave.keys.push('betterave'); ING.chou_r.keys.push('chou');
stock('Légumes','co','artichaut|Cœurs d’artichaut|200|2.29;asperge|Asperges|200|2.39;poivron_g|Poivrons grillés|200|2.25');
ING.artichaut.keys.push('artichaut'); ING.poivron_g.keys.push('poivron');
stock('Légumineuses','co','noir|Haricots noirs|240|1.09|0.08;feve|Fèves|240|1.35|0.07;flageolet|Flageolets|240|1.15|0.06;lentille_b|Lentilles cuites|240|0.95|0.08');
ING.lentille_b.keys.push('lentille');
stock('Fruits','fl','kiwi|Kiwi|300|1.89;mangue|Mangue|350|2.19;fraise|Fraises|250|2.95;raisin|Raisin|500|2.49;peche|Pêche|500|2.35;abricot|Abricots|500|2.75;ananas|Ananas|500|2.5;myrtille|Myrtilles|125|2.2');
stock('Herbes & épices','fl','aneth|Aneth|20|1.29;ciboulette|Ciboulette|20|1.15;estragon|Estragon|20|1.39;thym|Thym|20|1.05');
offer('Herbes & épices','Herbes');
for(const id of ['persil','herbes_p','aneth','ciboulette','estragon','thym','menthe','basilic','sauge','coriandre','origan']) ING[id].keys.push(norm('herbes'));
offer('Poissons & fruits de mer','Poisson pané');
stock('Fruits secs & graines','ep','chia|Graines de chia|150|2.25;courge_g|Graines de courge|150|2.25;tournesol|Graines de tournesol|150|1.49;lin|Graines de lin|150|1.6','',[],['graines']);
for(const id of ['chia','courge_g','tournesol','lin']) ING[id].keys.push(ING[id].keys[0].split(' ').at(-1));

// Chaque composant contient la quantité pour deux et son rôle dans la recette.
const modules = new Map();
const cheeses='comte bleu gouda ricotta brie tomme camembert chevre feta mozza';
const creams='fleurette legere semi soja_c avoine_c riz_c creme creme_l';
const vegetables='radis betterave mache roquette fenouil endive chou_r artichaut asperge poivron_g concombre tomate';
const proteins='roti_b roti_p bayonne sardine maquereau truite noir feve flageolet lentille_b';
const herbs='ciboulette aneth estragon thym';
const seeds='chia courge_g tournesol lin';
const parts=(ids,q)=>ids.split(' ').map(id=>[id,id==='concombre'?0.5:q]);
function series(key,count,photo,tags,eq,prep,cook,components,describe) {
  for(let i=0;i<count;i++){
    const choices=components.map((a,j)=>a[(i+j+(key==='fruit'&&j===2?Math.floor(i/8):j===1?Math.floor(i/12):0))%a.length]);
    const id='g_'+key+'_'+i;
    const [title,...steps]=describe(...choices.map(([k])=>ING[k].name.toLowerCase()));
    R(id,title,RECIPES.find(r=>r.id===photo).photo,prep,cook,1,tags,eq,choices.map(x=>x.join(':')).join(' '),steps);
    Object.assign(RECIPES.at(-1),{gen:true,illus:true,ess:choices.map(x=>x[0])});
    modules.set(id,{components,choices,describe});
  }
}
const wash='Lave les produits frais et découpe-les. Égoutte les conserves éventuelles.';
const dairy=parts(cheeses,80), veg=parts(vegetables,120), ready=parts(proteins,100), greens=parts(herbs,5);
series('pasta',28,'carbonara','pates,it','p',5,18,[parts('coquillettes farfalle rigatoni orzo linguine torsades conchiglie',200),parts(creams,120),dairy,greens],
 (p,c,f,h)=>[p[0].toUpperCase()+p.slice(1)+' · '+f+' et '+h,'Cuis les pâtes selon le paquet et égoutte-les.', 'Chauffe doucement la sauce ('+c+'), ajoute le fromage en morceaux ('+f+').','Incorpore les pâtes et termine avec les herbes lavées et hachées ('+h+').']);
series('gn',18,'gnocchi_sauge','it,pdt','p',4,10,[parts('poeler',400),parts(creams,100),dairy,greens],
 (p,c,f,h)=>['Gnocchis poêlés · '+f+' et '+h,'Coupe le fromage et cisèle les herbes lavées.','Dore les gnocchis à la poêle antiadhésive selon le paquet.','Ajoute la sauce ('+c+') et le fromage ('+f+'), mélange à feu doux. Parsème de '+h+'.']);
series('wr',24,'fajitas','wrap,streetfood','',10,0,[parts('tortilla',4),ready,veg,dairy],
 (p,a,v,f)=>['Wraps · '+a+', '+v+' et '+f,wash,'Garnis les tortillas avec '+[a,v,f].join(', ')+'. Replie les côtés puis roule.']);
series('tart',24,'croque','sandwich','p',6,5,[parts('pain_c',4),dairy,veg,ready],
 (p,f,v,a)=>['Tartines · '+f+', '+a+' et '+v,wash,'Fais dorer le pain à la poêle avec le fromage ('+f+') sur le dessus, à couvert.','Ajoute les garnitures ('+v+', '+a+') et sers.']);
series('oe',16,'omelette','oeuf','p',5,8,[parts('oeuf',5),dairy,greens,parts('artichaut poivron_g asperge',120)],
 (p,f,h,v)=>['Omelette · '+f+', '+v+' et '+h,wash,'Bats les œufs avec les herbes ('+h+'). Verse dans une poêle antiadhésive.','Ajoute '+v+' et '+f+'. Couvre et cuis jusqu’à ce que les œufs soient pris.']);
series('sa',24,'nicoise','salade','',12,0,[parts('noir feve flageolet lentille_b',240),veg,dairy,parts(seeds,20),parts('huile_o huile',15)],
 (b,v,f,g,o)=>['Salade · '+b+', '+v+' et '+f,wash,'Rince les légumineuses, mélange avec '+v+' et '+f+'. Ajoute '+g+' et un filet d’huile.']);
series('bol',28,'buddha','legumes','p',8,5,[parts('riz_cuit quinoa_cuit millet sarrasin',250),ready,veg,parts(seeds,15)],
 (b,a,v,g)=>['Bol de '+b+' · '+a+' et '+v,wash,'Réchauffe les céréales précuites à la poêle selon le paquet.','Répartis dans deux bols et ajoute '+[a,v,g].join(', ')+'.']);
series('grill',20,'steak_frites','fr','p',10,25,[parts('agneau lapin pintade canard_f veau_f halloumi',300),parts('semoule riz',160),veg,parts('huile huile_o',15)],
 (a,b,v)=>['Assiette grillée · '+a+', '+b+' et '+v,wash,'Prépare les céréales selon le paquet.','Découpe en lamelles ('+a+'), puis fais dorer à la poêle huilée.'+(a==='halloumi'?'':' Poursuis la cuisson à cœur.'),'Sers avec les céréales et '+v+'.']);
series('fruit',24,'porridge','matin,dessert','',8,0,[parts('kiwi mangue fraise raisin peche abricot ananas myrtille',220),parts('fromage_b yaourt',240),parts(seeds,15),parts('flocons',60)],
 (f,y,g)=>['Bol fruité · '+f+' et '+g,'Lave et prépare les fruits, épluche ou dénoyaute si nécessaire.','Mélange les flocons avec '+y+', ajoute les fruits et '+g+'.']);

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
const PROT = { ...extraProtein, poulet: .23, cuisse: .18, poulet_e: .23, dinde: .24, boeuf_h: .2, boeuf_e: .22, boeuf_b: .2, porc_f: .21, porc_ps: .2, saucisse: .14, merguez: .15, steak_h: 20, steak: .22, jambon: .2, lardons: .15, chorizo: .24, saumon: .2, colin: .18, thon: .25, crevette: .2, poisson_pane: 7, oeuf: 6.5, tofu: .13, pois_ch: .07, lentille_v: .25, lentille_c: .25, haricot_r: .08, haricot_b: .08, feta: .17, chevre: .2, mozza: .2, emmental: .28, cheddar: .25, parmesan: .33, raclette: .24, yaourt: .09, yaourt_n: 5, fromage_b: .08, lait: .033, canard: 25, quinoa: .14, spaghetti: .12, penne: .12, fusilli: .12, macaroni: .12, tagliatelle: .12, lasagne: .12, riz: .07, basmati: .07, semoule: .12, boulgour: .12, flocons: .13, pain_c: 3, pain_mie: 2.5, baguette: 25, tortilla: 3, pita: 5, beurre_c: .25, amande: .21, noix: .15, pdt: .02, petit_pois: .05, soja_g: .03, gnocchi: .04, nouille_o: .1, nouille_r: .06, arborio: .07, polenta: .08, pate_p: 20, pate_b: 12, pate_f: 12 };
const CAT_RX = [['pizza', /pizza|calzone/i], ['burger', /burger|sloppy/i], ['tarte', /tarte|quiche|feuillet|pissaladi/i], ['wrap', /wrap|tacos|quesadilla|enchilada|fajita|burrito|nachos/i], ['sandwich', /sandwich|croque|panini|banh|bagnat|jambon-beurre|hot dog|club|pita|shawarma|souvlaki|gyros|kebab|grilled/i], ['curry', /curry|korma|tikka|massaman|biryani|dahl|dal\b|masala|aloo|palak/i], ['oeuf', /omelette|œufs?|frittata|chakchouka|shakshuka|piperade/i], ['gratin', /gratin|lasagne|parmentier|hachis|moussaka|cannelloni|tartiflette|pie\b/i], ['wok', /wok|saut[ée] |pad thai|chow|yakisoba|nasi|nouilles/i], ['mijote', /mijot|bourguignon|blanquette|goulash|tajine|daube|pot-au-feu|coq au vin|chili|cassoulet|navarin|mafé|maf[ée]|yassa|stroganoff|marengo|paprikash|carottes/i]];
RECIPES.forEach(r => {
  if (RICH.includes(r.id)) r.tags.push('gras');
  if (!r.gen) CAT_RX.forEach(([t, rx]) => { if (rx.test(r.name) && !r.tags.includes(t)) r.tags.push(t); });
  r.course = r.tags.includes('matin') ? 'matin' : (r.tags.includes('dessert') || r.tags.includes('gouter')) ? 'dessert' : 'plat';
  r.prot = Math.round(r.ing.reduce((s, x) => s + (PROT[x.id] || 0) * x.q, 0) / r.b);
  r.nn = norm(r.name);
});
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
    days: 7, weekdays: [0, 1, 2, 3, 4, 5, 6], meals: ['midi', 'soir'], tWeek: 30, tWeekend: 60, level: 2, equip: ['p', 'f', 'mo'], fat: 'libre', staples: ['huile_o', 'huile', 'farine', 'sucre', 'moutarde', 'cumin', 'paprika', 'herbes_p', 'muscade'], leftovers: true, tol: null, eco: 'auto' },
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
function adapt(r) {
  const ing = [], removed = [], subs = [], eco = [], ess = ESSENTIAL[r.id] || r.ess || [];
  for (const x of r.ing) {
    let id = x.id, q = x.q;
    if (EX[id]) {
      let sb = SUBST[id];
      if (['creme','creme_l'].includes(id)) {
        const option=choosePart(parts(creams,q));
        if(option) sb=option;
      }
      if (named(r, id) && !(sb && ING[sb[0]] && !EX[sb[0]] && !ALT.has(id) && named(r, sb[0]))) return { ok: false, ing: r.ing, removed: [], subs: [], eco: [] };
      if (sb && ING[sb[0]] && !EX[sb[0]] && !(ess.includes(id) && ALT.has(id))) { subs.push([id, sb[0]]); q = sb[1] == null ? q : sb[1]; id = sb[0]; }
      else if (OPTIONAL.has(id) && !ess.includes(id)) { removed.push(id); continue; }
      else return { ok: false, ing: r.ing, removed: [], subs: [], eco: [] };
    }
    if (ECO_ACTIVE && ECO[id] && ecoCheaper(id, ECO[id]) && !named(r, id)) { eco.push([id, ECO[id]]); id = ECO[id]; }
    ing.push({ id, q });
  }
  const m = {}; ing.forEach(x => { m[x.id] = (m[x.id] || 0) + x.q; });
  return { ok: true, ing: Object.keys(m).map(id => ({ id, q: m[id] })), removed, subs, eco };
}
const originals = new Map(RECIPES.map(r=>[r.id,{...r}]));
const prefers = id => S.prof.likes.includes('ing:'+id);
const choosePart = options => options.find(([id])=>!EX[id] && prefers(id)) || options.find(([id])=>!EX[id]);
const ingredientLikes = ['chevre','comte','mozza','feta','ricotta','bleu','steak_h','poulet','truite','creme','soja_c','avoine_c','riz_c','poeler','lentille_b','roquette','tomate','radis','concombre'];
function customize(r) {
  const spec = modules.get(r.id);
  if (spec) {
    const choices = spec.choices.map((part,i)=> EX[part[0]] ? choosePart(spec.components[i]) : part);
    if(choices.some(x=>!x)) return null;
    const [name,...steps] = spec.describe(...choices.map(([id])=>ING[id].name.toLowerCase()));
    const subs = [];
    choices.forEach(([id],i)=>{if(id!==spec.choices[i][0]) subs.push([spec.choices[i][0],id]);});
    return {name,steps,ing:choices.map(([id,q])=>({id,q})),subs,removed:[],eco:[]};
  }
  if(r.id.startsWith('g_bg_') && r.id.includes('_yaourt_') && (EX.persil || EX.citron)) {
    const removed=['persil','citron'].filter(id=>EX[id]);
    const ing=r.ing.filter(x=>!removed.includes(x.id));
    if(ing.some(x=>EX[x.id])) return null;
    const label='sauce yaourt'+(EX.persil?'':' aux herbes')+(EX.citron?'':' citronnée');
    const rename=s=>s.replace('sauce yaourt aux herbes',label);
    return {name:rename(r.name),steps:r.steps.map(rename),ing,subs:[],removed,eco:[]};
  }
  if (!r.id.startsWith('g_pa_') || !r.id.includes('_citron_')) return null;
  const sauce=['citron','persil','ail','oignon','huile_o','huile'];
  const removed=r.ing.filter(x=>sauce.includes(x.id)&&EX[x.id]).map(x=>x.id);
  if (!removed.length && !(EX.pois_ch && r.ing.some(x=>x.id==='pois_ch'))) return null;
  const ing=r.ing.filter(x=>!removed.includes(x.id));
  const subs=[];
  const chick=ing.findIndex(x=>x.id==='pois_ch');
  if(chick>=0 && EX.pois_ch) {
    ing.splice(chick,1);
    removed.push('pois_ch');
  }
  if(ing.some(x=>EX[x.id])) return null;
  const cheese=dairy.find(([id])=>prefers(id)&&!EX[id]);
  if(cheese && !ing.some(x=>ING[x.id].aisle==='fr')) ing.push({id:cheese[0],q:cheese[1]});
  const has=id=>ing.some(x=>x.id===id);
  const title=ing.filter(x=>!sauce.includes(x.id)).map(x=>ING[x.id].name.replace(' (boîte)',''));
  const steps=[r.steps[0]];
  if(!r.ing.some(x=>x.id==='pois_ch') || has('pois_ch')) steps.push(r.steps[1]);
  steps.push(r.steps[2].replace("l'oignon émincé et ",has('oignon')?"l'oignon émincé et ":''),
    r.steps[4], 'Égoutte les pâtes et mélange-les avec la garniture.'+
    (has('ail')?' Ajoute l’ail haché.':'')+(has('citron')?' Presse le citron sur les pâtes.':'')+
    (has('persil')?' Parsème de persil haché.':'')+(has('huile')||has('huile_o')?' Ajoute un filet d’huile.':'')+
    (cheese && has(cheese[0])?' Incorpore le fromage en morceaux.':''));
  return {name:title.join(' · '),steps,ing,subs,removed,eco:[]};
}
function prepareRecipe(r){
  Object.assign(r,originals.get(r.id));
  const variant=customize(r);
  if(variant){
    r.name=variant.name; r.nn=norm(r.name); r.steps=variant.steps;
    r.tags=r.tags.filter(t=>!['poisson','porc','fromage','boeuf'].includes(t));
    for(const {id} of variant.ing){
      const g=ING[id];
      if(g.flags.includes('f')) r.tags.push('poisson');
      if(g.flags.includes('p')) r.tags.push('porc');
      if(g.aisle==='fr') r.tags.push('fromage');
      if(id==='roti_b'||id.startsWith('boeuf')) r.tags.push('boeuf');
    }
    r.tags=[...new Set(r.tags)];
  }
  if(r.id.startsWith('g_bg_steak_')) r.steps=r.steps.map(step=>step.startsWith('Fais cuire les steaks')?'Fais cuire les steaks hachés à cœur à la poêle selon les indications du paquet.':step);
  const a=variant ? {...variant,ok:true} : adapt(r);
  if(modules.has(r.id)&&!variant) a.ok=false;
  r.prot=Math.round(a.ing.reduce((sum,x)=>sum+(PROT[x.id]||0)*x.q,0)/r.b);
  return a;
}
function burgerAlternative(id) {
  if(!id.startsWith('g_bg_poisson_') || !EX.poisson_pane) return null;
  for(const key of ['steak','dinde','poulet','chevre','pois_ch']){
    const alt=REC[id.replace('g_bg_poisson_', 'g_bg_'+key+'_')];
    if(alt && recipeFits(alt)) return alt;
  }
  return null;
}
const chickpeas = r => ingOf(r).some(x=>x.id==='pois_ch');

let EX = {}, ADAPT = {}, ELIG = null, POOLS = {};
function refreshEx() {
  EX = exclusionInfo();
  ECO_ACTIVE = ECO_TRY != null ? ECO_TRY : (S.prof.eco === 'on' || (S.prof.eco === 'auto' && !!(S.plan && S.plan.eco)));
  ADAPT = {}; PP = {}; ELIG = null; POOLS = {};
  RECIPES.forEach(r => { ADAPT[r.id] = prepareRecipe(r); });
}
refreshEx();
const ingOf = r => (ADAPT[r.id] || {}).ing || r.ing;
const isAdapted = r => ADAPT[r.id] && (ADAPT[r.id].removed.length || ADAPT[r.id].subs.length || ADAPT[r.id].eco.length);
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

/* ---------- génération du planning ---------- */
const histSet = (k = 3) => new Set(S.history.slice(0, k).flatMap(h => h.recipes || []));
/* nombre de fois qu'un plat est sorti dans les 20 derniers plannings : anti-répétition sur l'année */
const histCount = () => { const c = {}; S.history.forEach(h => (h.recipes || []).forEach(id => { c[id] = (c[id] || 0) + 1; })); return c; };
function newCtx(days) {
  const t = mealTarget();
  return { used: {}, lastProt: null, tgt: t, pantry: pantryMap(), exp: new Set(expiring().map(p => p.ing)), hist: histSet(2), hc: histCount(), month: today().getMonth() + 1, tpl: {} };
}
function score(r, ctx, m = 'soir') {
  let s = Math.random() * 2.2;
  const likes = S.prof.likes;
  s += r.tags.filter(t => likes.includes(t)).length * 1.3;
  if (S.favs.includes(r.id)) s += 1.6;
  if (ingOf(r).some(x=>prefers(x.id))) s+=1.3;
  if (fatLimit() < 99 && r.tags.includes('leger')) s += 1;
  const pm = ctx.pantry || {};
  ingOf(r).forEach(x => { if (ctx.exp && ctx.exp.has(x.id)) s += 3; else if (pm[x.id]) s += 0.4; });
  const over = perPortion(r) - ((ctx.tgt || {})[m] || 3);
  if (over > 0) s -= over * 1.6;
  // Lors des nouveaux essais, partager les achats entre des plats différents.
  if (ctx.shopping) {
    for (const x of ingOf(r)) {
      if (!ctx.shopping.has(x.id) && !pm[x.id]) s -= packPrice(x.id) * ctx.saving;
    }
  }
  const used = ctx.used[r.id] || 0; s -= used * 8;
  if ((ctx.recent || []).includes(r.id)) s -= 12;
  if (ctx.hist && ctx.hist.has(r.id)) s -= 5;
  if (ctx.hc) s -= (ctx.hc[r.id] || 0) * 1.5;
  if (r.season) s += r.season.includes(ctx.month || 1) ? 0.6 : -2.5;
  if (r.course === 'plat') {
    const f = fam(r), same = (ctx.fams || []).filter(x => x === f).length;
    if (f !== 'autre') s -= same * 2.5;
    if ((ctx.fams || []).slice(-1)[0] === f && f !== 'autre') s -= 2;
    if (ctx.lastProt && prot(r) === ctx.lastProt) s -= 1.5;
    s -= ((ctx.tpl || {})[tpl(r)] || 0) * 1.8;
  }
  return s;
}
function prot(r) { for (const t of ['poulet', 'boeuf', 'porc', 'poisson', 'fdm']) if (r.tags.includes(t)) return t; return r.tags.includes('legumineuse') ? 'leg' : 'veg'; }
function fam(r) { for (const t of ['pates', 'riz', 'soupe', 'salade', 'pdt', 'streetfood']) if (r.tags.includes(t)) return t; return 'autre'; }
/* « modèle » d'un plat : évite d'avoir 4 currys ou 4 gratins dans la même semaine */
const tpl = r => r.gen ? r.id.split('_')[1] : 'c' + fam(r);
// Même préparation malgré une garniture ou une sauce différente.
// Les classiques sans équivalent gardent leur propre identité.
const dishGroups = {
  pa: 'tagliatelles_bolo carbonara aglio_olio pesto amatriciana puttanesca penne_rosee alfredo primavera',
  sa: 'nicoise cesar salade_pates salade_pdt grecque caprese cobb',
  ve: 'soupe_lentilles veloute_potiron veloute_poireaux soupe_pois_casses soupe_tomate veloute_champi soupe_carotte_coco',
  cu: 'curry_pc curry_vert curry_porc_thai korma massaman curry_japonais',
  wr: 'wrap_poulet_avocat fajitas burrito', sw: 'club_sandwich jambon_beurre pan_bagnat panini',
  bg: 'burger burger_vege', gr: 'gratin_dauph pates_four chou_fleur', wk: 'chowmein chowmein_crevettes yakisoba padthai',
  cl: 'poisson_pane_puree steak_frites steak_poivre saucisses_puree fish_chips',
  la: 'lasagnes', ri: 'risotto', ch: 'chili', qu: 'quiche', cr: 'croque', pz: 'pizza',
  pa2: 'hachis cottage_pie', pe: 'paella', cc: 'couscous', gn: 'gnocchi_sauge',
  oe: 'omelette frittata tortilla_esp', sn: 'ramen pho soupe_poulet laksa',
  pr: 'porridge', pc: 'pancakes', sm: 'smoothie', bl: 'bol_granola'
};
const dishKey = new Map(RECIPES.map(r => [r.id, r.gen ? (tpl(r)==='pasta'?'pa':tpl(r)) : r.id]));
for (const [key, ids] of Object.entries(dishGroups)) {
  for (const id of ids.split(' ')) dishKey.set(id, key);
}
// Sept jours glissants, y compris lors du remplacement d'un repas.
// En dernier recours, deux plats de même famille peuvent partager des achats
// si leur ingrédient principal change aussi (jamais seulement la sauce).
function variantKey(r) {
  const key = dishKey.get(r.id);
  if (!r.gen || !['pa', 'sa', 've', 'fo', 'mj', 'po', 'wk'].includes(key)) return key;
  return key + ':' + r.id.split('_')[key === 'po' ? 3 : 2];
}
// Deux variantes doivent également différer par la sauce ou la garniture.
function garnishKey(r) {
  const key = dishKey.get(r.id);
  if (!r.gen || !['pa', 'po', 'mj', 'fo', 'wk'].includes(key)) return variantKey(r);
  const parts = r.id.split('_');
  return key + '/' + (key === 'po' ? parts[2] : parts.at(-2));
}
function nearbyDishes(slots, slot, flexible = false) {
  const d = parse(slot.d), lo = ymd(addDays(d, -6)), hi = ymd(addDays(d, 6));
  const other = slots.filter(x => x !== slot && !x.rest && filled(x) && x.d >= lo && x.d <= hi);
  const keys = new Set(), groups = new Set();
  for (const x of other) {
    if (chickpeas(REC[x.r])) keys.add('ingredient:pois_ch');
    const group = dishKey.get(x.r);
    keys.add(flexible ? variantKey(REC[x.r]) : group);
    if (flexible) keys.add(garnishKey(REC[x.r]));
    if (groups.has(group)) keys.add(group);
    groups.add(group);
  }
  return keys;
}
function pickRecipe(pool, ctx, tmax, exclude = [], m = 'soir', nearby = new Set()) {
  const base = pool.filter(r => !exclude.includes(r.id) && (tmax !== 15 || r.time <= 15)
    && (!nearby.has('ingredient:pois_ch') || !chickpeas(r)));
  const fresh = r => !ctx.used[r.id];
  const distinct = r => fresh(r) && !nearby.has(dishKey.get(r.id));
  // Si les contraintes épuisent les choix, préférer une variante à un doublon.
  const tiers = [r => distinct(r) && r.time <= tmax, r => distinct(r) && r.time <= tmax + 15,
    r => fresh(r) && r.time <= tmax, r => fresh(r) && r.time <= tmax + 15, fresh, r => r.time <= tmax, () => true];
  let c = [];
  for (const f of tiers) { c = base.filter(f); if (c.length) break; }
  if (!c.length) c = pool.filter(r => (tmax !== 15 || r.time <= 15) && (!nearby.has("ingredient:pois_ch") || !chickpeas(r)));
  if (!c.length) return null;
  let best = null, bs = -1e9;
  c.forEach(r => { const s = score(r, ctx, m); if (s > bs) { bs = s; best = r; } });
  return best;
}
function note(ctx, r) {
  if (ctx.shopping) ingOf(r).forEach(x => ctx.shopping.add(x.id));
  ctx.used[r.id] = (ctx.used[r.id] || 0) + 1;
  if (r.course !== 'plat') return;
  ctx.lastProt = prot(r);
  ctx.recent = [...(ctx.recent || []), r.id].slice(-6);
  ctx.fams = [...(ctx.fams || []), fam(r)].slice(-4);
  ctx.tpl[tpl(r)] = (ctx.tpl[tpl(r)] || 0) + 1;
}
/* coût visé par portion pour chaque type de repas (un petit-déj ou un dessert coûte moins qu'un plat) */
const MEAL_W = { matin: 0.45, midi: 1, soir: 1, dessert: 0.35 };
function mealTarget() {
  const p = S.prof; let w = 0;
  for (let i = 0; i < 7; i++) if (p.weekdays.includes(i)) p.meals.forEach(m => { w += MEAL_W[m] || 1; });
  const unit = weekBudget() * 0.8 / Math.max(1, w) / Math.max(1, persons());
  return Object.fromEntries(Object.keys(MEAL_W).map(m => [m, unit * MEAL_W[m]]));
}
const tmaxOf = d => wd(parse(d)) >= 5 ? S.prof.tWeekend : S.prof.tWeek;
function buildPlan(start, days, forced, opts = {}) {
  const p = S.prof;
  const meals = Object.keys(MEAL_ORD).filter(m => p.meals.includes(m));
  if (!opts.empty && !meals.some(m => poolFor(m).length)) return null;
  const n = Math.round(persons() * 10) / 10;
  const ctx = newCtx(days);
  if (opts.saving) { ctx.shopping = new Set(p.staples); ctx.saving = opts.saving; }
  const slots = []; let pending = null; let fi = 0;
  for (let i = 0; i < days; i++) {
    const d = addDays(start, i), w = wd(d);
    if (!p.weekdays.includes(w)) { pending = null; continue; }
    const tmax = w >= 5 ? p.tWeekend : p.tWeek;
    for (const m of meals) {
      if (opts.empty) { slots.push({ id: uid(), d: ymd(d), m, r: null, n }); continue; }
      if (m === 'midi' && pending) { slots.push({ id: uid(), d: ymd(d), m, r: pending, n, rest: true }); pending = null; continue; }
      let pool = poolFor(m); if (!pool.length) continue;
      const wk = Math.floor(i / 7); ctx.rich = ctx.rich || {};
      const full = (ctx.rich[wk] || 0) >= fatLimit();
      if (full || (m === 'dessert' && fatLimit() < 99)) { const lp = pool.filter(x => !isRich(x)); if (lp.length) pool = lp; }
      let r = forced ? REC[forced[fi++ % forced.length]] : null;
      if(r) r=burgerAlternative(r.id)||r;
      if (!r || (tmax===15 && r.time>15) || (chickpeas(r) && nearbyDishes(slots,{d:ymd(d)}).has('ingredient:pois_ch')) || !recipeFits(r) || !inCourse(r, m) || (full && isRich(r)) || (ctx.used[r.id] && pool.length > 20)) r = pickRecipe(pool, ctx, tmax, [], m, nearbyDishes(slots, { d: ymd(d) }));
      if (!r) continue;
      if (isRich(r) && r.course === 'plat') ctx.rich[wk] = (ctx.rich[wk] || 0) + 1;
      const s = { id: uid(), d: ymd(d), m, r: r.id, n };
      const nd = addDays(d, 1);
      if (m === 'soir' && p.leftovers && p.meals.includes('midi') && i + 1 < days && p.weekdays.includes(wd(nd)) && !chickpeas(r) && r.tags.includes('restes')) { s.n = n * 2; s.double = true; pending = r.id; }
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
  const maxFam = Math.max(2, Math.ceil(plats / 4));
  for (let it = 0; it < maxIt && cur > B + 0.01; it++) {
    const used = new Set(slots.filter(filled).map(s => s.r));

    // 1) quels créneaux coûtent le plus au panier ? (ce qu'on économiserait en les retirant)
    const free = slots.filter(s => filled(s) && !s.rest && !s.lock).map(s => {
      const old = s.r; setSlotRecipe(slots, s, null); const c = cost(); setSlotRecipe(slots, s, old); return [s, cur - c];
    }).sort((a, b) => b[1] - a[1]).slice(0, 5);
    let best = null;
    for (const [s] of free) {
      const curR = REC[s.r], tmax = tmaxOf(s.d), old = s.r;
      setSlotRecipe(slots, s, null);
      const need = needOf(slots), left = {};
      for (const id in need) { const g = ING[id]; if (!g || st.has(id)) continue; const q = need[id] - (pm[id] || 0); left[id] = q <= 0 ? (pm[id] === Infinity ? 1e9 : (pm[id] || 0) - need[id]) : Math.max(1, Math.ceil(q / g.pq - 0.04)) * g.pq - q; }
      // 2) coût marginal estimé de chaque plat possible : 0 si l'ingrédient reste d'un paquet déjà acheté
      const marg = r => { let m = 0; for (const x of ingOf(r)) { const g = ING[x.id]; if (!g || st.has(x.id)) continue; const q = x.q * s.n / r.b - (left[x.id] != null ? left[x.id] : (pm[x.id] || 0)); if (q > 0.0001) m += Math.max(1, Math.ceil(q / g.pq - 0.04)) * packPrice(x.id); } return m; };
      const flexible = it > 0 && cur > B + tolOf(days)[1];
      const nearby = nearbyDishes(slots, s, flexible), counts = {};
      for (const x of slots) {
        if (x.rest || !filled(x) || REC[x.r].course !== 'plat') continue;
        const f = fam(REC[x.r]);
        counts[f] = (counts[f] || 0) + 1;
      }
      const okR = r => (!nearby.has('ingredient:pois_ch') || !chickpeas(r)) &&
        (tmax !== 15 || r.time <= 15) && r.id !== old && !used.has(r.id) && !nearby.has(dishKey.get(r.id)) && (!flexible || (!nearby.has(variantKey(r)) && !nearby.has(garnishKey(r)))) && (!s.double || (!chickpeas(r) && r.tags.includes('restes'))) && r.time <= tmax + 15 && (lim >= 99 || !isRich(r) || isRich(curR)) && (poolFor(s.m).length < 150 || !hist.has(r.id)) && (!r.season || r.season.includes(month)) &&
        (r.course !== 'plat' || fam(r) === 'autre' || (counts[fam(r)] || 0) < maxFam);
      const top = poolFor(s.m).filter(okR).map(r => [r, marg(r) + 0.2 * perPortion(r) + (hc[r.id] || 0) * 0.35]).sort((a, b) => a[1] - b[1]).slice(0, 8);
      for (const [r] of top) {
        setSlotRecipe(slots, s, r.id); const c = cost();
        const gain = cur - c + (r.tags.some(t => S.prof.likes.includes(t)) ? 0.15 : 0);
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
  if (slots && !opts.empty && !forced) {
    let bestCost = planCost(slots);
    for (const saving of [0.45, 0.95, 1.25, 0.7]) {
      const status = budgetStatus(bestCost, days).k;
      if (status === 'ideal' || (saving !== 0.45 && status !== 'over')) break;
      const alt = buildPlan(start, days, null, { ...opts, saving });
      const cost = alt ? planCost(alt) : Infinity;
      if (cost < bestCost) { slots = alt; bestCost = cost; }
    }
  }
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
      const burger=burgerAlternative(s.r);
      if(burger) s.lock=true;
      const r = burger || pickRecipe(poolFor(s.m), ctx, tmaxOf(s.d), [s.r], s.m, nearbyDishes(S.plan.slots, s));
      if (r) { setSlotRecipe(S.plan.slots, s, r.id); note(ctx, r); changed++; } else { s.r = null; changed++; }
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
      if (cnt[wk] > lim) { const lp = poolFor(s.m).filter(r => !isRich(r)); const r = pickRecipe(lp, ctx, tmaxOf(s.d), [s.r], s.m, nearbyDishes(S.plan.slots, s)); if (r) { setSlotRecipe(S.plan.slots, s, r.id); ctx.used[r.id] = (ctx.used[r.id] || 0) + 1; changed++; } }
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
  const nearby=nearbyDishes(S.plan?.slots||[],slot);
  const cur = slot.r, pool = poolFor(slot.m).filter(r => r.id !== cur && !seen.has(r.id)
    && (tmaxOf(slot.d)!==15 || r.time<=15)
    && (!chickpeas(r) || !nearby.has('ingredient:pois_ch')));
  const ctx = newCtx(7);
  (S.plan ? S.plan.slots : []).forEach(s => { if (filled(s)) { ctx.used[s.r] = (ctx.used[s.r] || 0) + 1; } });
  const alt=cur?.startsWith('g_bg_poisson_') ? cur.replace('g_bg_poisson_','g_bg_steak_') : null;
  return pool.map(r => ({ r, s: score(r, ctx, slot.m)+(r.id===alt?100:0) })).sort((a, b) => b.s - a.s).slice(0, k).map(x => x.r);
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
  return `<img src="${u[0]}" data-f="${u.slice(1).join('|')}" data-e="${emojiOf(r)}" alt="${esc(r.name)}" loading="lazy" decoding="async" onerror="imgFail(this)">`;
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
      <h3>Mes ingrédients préférés</h3><p class="mut">Pour les substitutions compatibles, tes exclusions restent prioritaires.</p>
      <div class="chips">${ingredientLikes.map(id=>`<button class="chip ${prefers(id)?'on':''}" data-a="like" data-v="ing:${id}" aria-pressed="${prefers(id)}">${esc(ING[id].name)}</button>`).join('')}</div>
      <h3>Tes envies</h3><div class="opts g3">${LIKES.map(([e, l, t]) => `<button class="opt col ${p.likes.includes(t) ? 'on' : ''}" data-a="like" data-v="${t}" aria-pressed="${p.likes.includes(t)}"><span style="font-size:28px" aria-hidden="true">${e}</span><b>${esc(l)}</b></button>`).join('')}</div>`;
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
      <h3>Temps max pour cuisiner en semaine</h3><div class="chips">${[15, 30, 45, 60, 90].map(v => `<button class="chip ${p.tWeek === v ? 'on' : ''}" data-a="tweek" data-v="${v}">${v === 90 ? '1 h 30' : v === 60 ? '1 h' : v + ' min'}</button>`).join('')}</div>
      <h3>Le week-end</h3><div class="chips">${[15, 30, 60, 90, 240].map(v => `<button class="chip ${p.tWeekend === v ? 'on' : ''}" data-a="twe" data-v="${v}">${v === 240 ? 'pas de limite' : v === 90 ? '1 h 30' : v === 60 ? '1 h' : v + ' min'}</button>`).join('')}</div>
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
      <div class="grow"><b>${esc(r.name)}</b><div class="meta">${isRich(r) ? '<span class="tag p">riche</span>' : ''}<span>${I('clock')} ${s.rest ? '5 min' : r.time + ' min'}</span><span>${fmtNum(s.n)} part${s.n > 1 ? 's' : ''}</span><span>${s.rest ? 'déjà payé' : '≈ ' + eur(cost)}</span></div></div>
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
    ${sav ? `<div class="card"><div class="row">${I('sparkle')}<b style="font:600 17px var(--f1)">Astuce budget</b></div><p style="margin-top:6px">Remplace <b>${esc(REC[sav.slot.r].name)}</b> (${DAYS[parse(sav.slot.d).getDay()].toLowerCase()} ${sav.slot.m}) par <b>${esc(sav.r.name)}</b> : environ <b>${eur(sav.gain)}</b> d'économie.</p><div class="acts"><button class="btn small mint" data-a="applysave" data-v="${sav.slot.id}:${sav.r.id}">Remplacer</button><button class="btn small sec" data-a="open" data-v="${sav.r.id}">Voir la recette</button></div></div>` : ''}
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
    ${recs.length ? `<p class="mut" style="margin-top:6px">Idées pour les finir :</p><div class="stack" style="gap:8px;margin-top:6px">${recs.map(r => `<button class="rc card" data-a="open" data-v="${r.id}" style="padding:8px"><div class="photo" style="width:56px;height:56px">${img(r)}</div><div><b>${esc(r.name)}</b><div class="meta">${r.time} min · ≈ ${eur(perPortion(r))}/pers.</div></div></button>`).join('')}</div>` : ''}</div>`;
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
const REC_FILTERS = [['tout', 'Tout'], ['favs', '♥ Favoris'], ['plat', '🍽️ Plats'], ['matin', '🥐 Petit-déj'], ['dessert', '🍰 Desserts & goûters'], ['express', '⚡ 15 min max'], ['rapide', 'Rapide'], ['budget', '🪙 Petit prix'], ['proteine', '💪 Protéiné'], ['vege', '🥕 Végé'], ['leger', '🌿 Léger'], ['pates', '🍝 Pâtes'], ['riz', '🍚 Riz'], ['soupe', '🍲 Soupes'], ['salade', '🥗 Salades'], ['curry', '🍛 Currys'], ['mijote', '🫕 Mijotés'], ['gratin', '🧀 Gratins'], ['four', '♨️ Au four'], ['wok', '🥢 Woks'], ['oeuf', '🍳 Œufs'], ['tarte', '🥧 Tartes'], ['pizza', '🍕 Pizzas'], ['burger', '🍔 Burgers'], ['wrap', '🌯 Wraps & tacos'], ['sandwich', '🥪 Sandwichs'], ['poulet', '🍗 Poulet'], ['boeuf', '🥩 Bœuf'], ['porc', '🥓 Porc'], ['poisson', '🐟 Poisson'], ['fdm', '🦐 Fruits de mer'], ['legumineuse', '🫘 Légumineuses']];
const REC_CUIS = [['all', 'Toutes les cuisines'], ['fr', 'Française'], ['it', 'Italienne'], ['as', 'Asiatique'], ['in', 'Indienne'], ['mx', 'Mexicaine'], ['me', 'Méditerranée & Orient'], ['es', 'Espagnole'], ['us', 'Américaine'], ['af', 'Africaine']];
const H32 = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const SEED = String(Math.floor(Date.now() / 864e5));
function recipeList() {
  const q = norm(ui.recQ), f = ui.recF, c = ui.recC || 'all';
  let list = RECIPES.filter(recipeAllowed);
  if (q) list = list.filter(r => r.nn.includes(q) || ingOf(r).some(x => ING[x.id].keys.some(k => k.includes(q))));
  if (c !== 'all') list = list.filter(r => r.tags.includes(c));
  if (f === 'favs') list = list.filter(r => S.favs.includes(r.id));
  else if (f === 'plat' || f === 'matin' || f === 'dessert') list = list.filter(r => r.course === f || (f === 'dessert' && r.tags.includes('dessert')));
  else if (f === 'leger') list = list.filter(r => !isRich(r) && r.tags.includes('leger'));
  else if (f === 'budget') list = list.filter(r => perPortion(r) <= 1.8);
  else if (f === 'express') list = list.filter(r=>r.time<=15);
  else if (f === 'proteine') list = list.filter(r => r.prot >= 30);
  else if (f === 'vege') list = list.filter(r => !ingOf(r).some(x => /[mpfc]/.test(ING[x.id].flags)));
  else if (f !== 'tout') list = list.filter(r => r.tags.includes(f));
  // mélange stable (change chaque jour) : les catégories sont entremêlées, les plats « d'origine » un peu devant
  const key = r => (H32(r.id + SEED) % 1000) - (r.gen ? 0 : 250) - (S.favs.includes(r.id) ? 600 : 0) - (q && r.nn.includes(q) ? 400 : 0);
  return list.map(r => [key(r), r]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
function recipeTiles(list) {
  if (!list.length) return `<div class="empty"><span class="em">🔍</span><p class="mut">${ui.recF === 'favs' ? 'Pas encore de favoris : touche le cœur sur une recette.' : 'Aucune recette ne correspond.'}</p></div>`;
  const n = ui.recN || 24, shown = list.slice(0, n);
  return `<p class="mut"><b>${list.length}</b> plat${list.length > 1 ? 's' : ''} compatible${list.length > 1 ? 's' : ''} avec tes goûts</p>
    <div class="grid2">${shown.map(r => `<button class="card tile" data-a="open" data-v="${r.id}"><div class="photo">${img(r)}${S.favs.includes(r.id) ? `<span class="fav">${I('heart')}</span>` : ''}</div><div class="tx"><b>${esc(r.name)}</b><div class="meta">${isAdapted(r) ? '<span class="tag m">adaptée</span>' : ''}<span>${r.time} min</span><span>≈ ${eur(perPortion(r))}/pers.</span></div></div></button>`).join('')}</div>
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
    <div class="card">${S.history.length ? S.history.map((h, i) => `<div class="pan"><div class="grow"><b>Depuis le ${longDate(parse(h.start))}</b><div class="meta">${h.days} jours · ${h.recipes.length} plats · ≈ ${eur(h.cost)}</div><div class="meta">${h.recipes.slice(0, 4).map(id => REC[id] ? esc(REC[id].name) : '').join(', ')}${h.recipes.length > 4 ? '…' : ''}</div></div><button class="btn small sec" data-a="reuse" data-v="${i}">Reprendre</button></div>`).join('') : '<p class="mut">Tes anciens plannings apparaîtront ici.</p>'}</div>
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
  const steps = r.steps.map(s => s.replace(/\s*\[(\d+)\]/, (m, x) => ` <span class="tag y">${I('clock')} ${x} min</span>`));
  return `<div class="fullscr" role="dialog" aria-modal="true" aria-label="${esc(r.name)}"><div class="inner">
    <div class="photo hero">${img(r, true)}<div class="tb"><button class="ib" data-a="close" aria-label="Fermer">${I('back')}</button><button class="ib ${fav ? 'on' : ''}" data-a="fav" data-v="${r.id}" aria-label="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}" aria-pressed="${fav}">${I('heart')}</button></div><a class="credit" href="${commonsPage(r)}" target="_blank" rel="noopener">${r.illus ? "Photo d'illustration (plat du même type)" : 'Photo'} : Wikimedia Commons ↗</a></div>
    <div class="stack" style="margin-top:16px">
      <h1>${esc(r.name)}</h1>
      <div class="chips"><span class="tag y">${I('clock')} ${r.prep} min de préparation${r.cook ? ' + ' + r.cook + ' min de cuisson' : ''}</span><span class="tag">${['', 'Facile', 'Moyen', 'Plus long'][r.diff]}</span>${isRich(r) ? '<span class="tag p">Plat riche</span>' : r.tags.includes('leger') ? '<span class="tag m">Léger</span>' : ''}<span class="tag m">≈ ${eur(recipeCost(r, n))} pour ${fmtNum(n)} · ${eur(perPortion(r))}/pers.</span>${r.prot >= 15 ? `<span class="tag">💪 ${r.prot} g de protéines/pers.</span>` : ''}</div>
      ${isAdapted(r) ? `<div class="soft" style="background:var(--mint);color:#2B1B10"><b>Adaptée pour toi</b>${ADAPT[r.id].removed.length ? `<br>Sans ${ADAPT[r.id].removed.map(id => ING[id].name.toLowerCase()).join(', ')} : ignore-les dans les étapes.` : ''}${ADAPT[r.id].subs.map(([a, b]) => `<br>${esc(ING[a].name)} → ${esc(ING[b].name.toLowerCase())}`).join('')}${ADAPT[r.id].eco.map(([a, b]) => `<br>💡 ${esc(ING[a].name)} → ${esc(ING[b].name.toLowerCase())} (moins cher, même usage)`).join('')}</div>` : ''}
      ${algOf(r).length ? `<p><b>Contient :</b> ${algOf(r).map(a => ALG[a][1]).join(', ')}</p>` : '<p class="mut">Aucun des 14 allergènes majeurs dans les ingrédients.</p>'}
      ${tw.length ? `<div class="soft" style="background:var(--pink);color:#2B1B10"><b>⚠️ Attention :</b> selon la marque, un ingrédient peut contenir des traces de ${tw.map(a => ALG[a][1].toLowerCase()).join(', ')}. Vérifie l'étiquette.</div>` : ''}
      <div class="row between"><h2>Ingrédients</h2><div class="stepper"><button class="ib" data-a="rpor" data-v="-1" aria-label="Une part de moins">${I('minus')}</button><b style="font-size:22px">${fmtNum(n)}</b><button class="ib" data-a="rpor" data-v="1" aria-label="Une part de plus">${I('plus')}</button></div></div>
      <div>${ingOf(r).map(x => { const g = ING[x.id]; const have = st.has(x.id) || pm[x.id]; return `<div class="ing"><span>${esc(g.name)}${have ? ' <span class="tag m">tu en as</span>' : ''}</span><b>${qtyText(g, x.q * n / r.b)}</b></div>`; }).join('')}<div class="ing"><span class="mut">Sel, poivre</span><span class="mut">au goût</span></div></div>
      <h2>Préparation</h2><ol class="steps">${steps.map(s => `<li><p>${s}</p></li>`).join('')}</ol>
      <button class="btn full" data-a="cook" data-v="${r.id}">${I('play')} Cuisiner pas à pas</button>
      <button class="btn sec full" data-a="addto" data-v="${r.id}">${I('cal')} Ajouter au planning</button>
    </div></div></div>`;
}
function cookOverlay(o) {
  const r = REC[o.id], st = r.steps[o.i], m = st.match(/\[(\d+)\]/);
  const txt = st.replace(/\s*\[\d+\]/, '');
  const t = o.timer;
  const mm = t ? Math.floor(t.left / 60) + ':' + pad(t.left % 60) : '';
  return `<div class="cook" role="dialog" aria-modal="true" aria-label="Cuisiner ${esc(r.name)}">
    <div class="row between"><button class="ib" data-a="close" aria-label="Quitter">${I('x')}</button><b>Étape ${o.i + 1} sur ${r.steps.length}</b><span style="width:44px"></span></div>
    <div class="prog" style="flex:none;margin-top:12px"><i style="width:${(o.i + 1) / r.steps.length * 100}%"></i></div>
    <div class="txt"><p>${esc(txt)}</p>
      ${m ? `<div class="card" style="text-align:center">${t ? `<div class="timer" aria-live="polite">${mm}</div><div class="acts" style="justify-content:center"><button class="btn small sec" data-a="tpause">${t.run ? I('pause') + ' Pause' : I('play') + ' Reprendre'}</button><button class="btn small sec" data-a="treset" data-v="${m[1]}">Recommencer</button></div>` : `<button class="btn yel" data-a="tstart" data-v="${m[1]}">${I('clock')} Lancer le minuteur ${m[1]} min</button>`}</div>` : ''}</div>
    <div class="row" style="max-width:640px;margin:0 auto;width:100%"><button class="btn sec grow" data-a="cprev" ${o.i ? '' : 'disabled'}>Précédent</button>${o.i < r.steps.length - 1 ? '<button class="btn grow" data-a="cnext">Suivant</button>' : '<button class="btn mint grow" data-a="cdone">Terminé ! 🎉</button>'}</div>
  </div>`;
}
function swapSheet(o) {
  const s = S.plan.slots.find(x => x.id === o.slot); if (!s) return '';
  const cur = REC[s.r];
  const q = norm(o.q || '');
  let list;
  if (q) list = poolFor(s.m).filter(r => r.id !== s.r && (r.nn.includes(q) || ingOf(r).some(x => ING[x.id].keys.some(k => k.includes(q))))).slice(0, o.qn || 20);
  else if (o.mode === 'eco') list = (o.eco || (o.eco = cheapFor(s.m).filter(r => r.id !== s.r).slice(0, 40).map(r => [r, basketDelta(s, r.id)]).sort((a, b) => a[1] - b[1]).slice(0, 12).map(x => x[0].id))).map(id => REC[id]);
  else list = (o.list || (o.list = swapIdeas(s).map(r => r.id))).map(id => REC[id]);
  const total = planCost(S.plan.slots);
  const rows = list.map(r => { const d = basketDelta(s, r.id), st = budgetStatus(total + d, S.plan.days); return `<button class="card rc" data-a="doswap" data-v="${r.id}" style="padding:8px"><div class="photo" style="width:64px;height:64px">${img(r)}</div><div class="grow"><b>${esc(r.name)}</b><div class="meta">${isRich(r) ? '<span class="tag p">riche</span>' : ''}${isAdapted(r) ? '<span class="tag m">adaptée</span>' : ''}<span>${r.time} min</span><span style="font-weight:800;color:${d < -0.005 ? 'var(--ok)' : d > 0.005 ? 'var(--warn)' : 'inherit'}">panier ${Math.abs(d) < 0.005 ? '= ' : d < 0 ? '−' + eur(-d) : '+' + eur(d)}</span>${st.k === 'over' && d > 0.005 ? '<span class="tag p">hors budget</span>' : ''}</div></div></button>`; }).join('');
  return `<div class="scrim" data-a="close"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="Choisir un plat"><div class="inner">
    <div class="row between"><h2>${cur ? `Remplacer « ${esc(cur.name)} »` : `Choisir : ${MEAL_LBL[s.m]}`}</h2><button class="ib" data-a="close" aria-label="Fermer">${I('x')}</button></div>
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
    <div class="row between"><h2>Ajouter « ${esc(r.name)} »</h2><button class="ib" data-a="close" aria-label="Fermer">${I('x')}</button></div>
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
    case 'avcat': ui.avCat = v; break;
    case 'dis': toggle(p.dislikes, v); break;
    case 'unman': toggle(p.manual, v); break;
    case 'alg': toggle(p.allergies, v); break;
    case 'strict': p.strict = !p.strict; break;
    case 'days': p.days = +v; break;
    case 'wday': toggle(p.weekdays, +v); p.weekdays.sort(); break;
    case 'meal': toggle(p.meals, v); p.meals.sort((a, b) => MEAL_ORD[a] - MEAL_ORD[b]); break;
    case 'tweek': p.tWeek = +v; break;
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
