/* Popote — composeur de plats.
   Fabrique des milliers de plats cohérents à partir de composants (protéine, légume, féculent, sauce),
   avec des règles d'accord (quelle sauce va avec quoi) et des quantités nourrissantes pour 2 portions.
   Chaque plat garde la liste de ses ingrédients « essentiels » (ceux de son nom) : s'il faut en retirer un,
   le plat n'est pas proposé, mais ses variantes avec d'autres légumes ou protéines le sont.
   Photos : photo réelle d'un plat du même type (Wikimedia Commons, licences libres), signalée comme « photo d'illustration ». */
(function () {
  const PH = {
    pomodoro: '3/33/Spaghettata.JPG', alfredo: '9/91/Fettuccine_Alfredo_originals.jpg', pesto: '5/59/Trenette.jpg', primavera: 'd/dd/Pasta_primavera.jpg', vodka: '8/82/PenneAllaVodka.jpg', puttanesca: 'a/ac/Pasta_Puttanesca.jpg', macaroni: '4/44/Original_Mac_n_Cheese_.jpg', ziti: 'e/e7/Ziti_al_ragù.jpg', pates_four: 'f/f9/Pasta_al_Forno_01.jpg', amatriciana: '9/9d/Bucatini_allamatriciana.jpg', tagliabolo: '4/4d/Tagliatelle_al_ragù_(image_modified).jpg',
    tikka: '0/00/Chicken_tikka_masala_(cropped).jpg', massaman: 'b/b5/Kaeng_matsaman_kai.JPG', teriyaki: '9/91/22nd_June_2012_Teriyaki_Duck.jpg', ricebeans: '0/07/Rice_and_beans,_Hotel_in_Itatiaia.jpeg', marengo: '2/2c/Poulet_Marengo.jpg', paprikash: '9/9c/Chicken_Paprikash_(Csirke_Paprikás).jpg', buddha: '5/53/BuddhaBowlLot.jpg', mafe: '3/31/Mafe.malien.jpg', stroganoff: '9/95/Moscow_(8351271825).jpg', korma: 'a/a8/Chicken_Korma.JPG', curry_vert: 'e/e5/Thai_green_chicken_curry_and_roti.jpg', redcurry: '2/29/Kaeng_phet_mu.jpg', pilaf: 'd/dd/Afghan_Palo.jpg', kungpao: 'c/c2/Kung-pao-shanghai.jpg', bulgogi: 'c/ce/Bulgogi_2.jpg', sweetsour: '2/2e/Sweet_and_sour_pork.jpg', butter: '4/41/Butter_Chicken_&_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg', chole: '0/02/Choleindia.jpg', chana: '8/8e/Chana_masala.jpg', palak: 'b/b7/Palakpaneer_Rayagada_Odisha_0009.jpg', aloo: 'a/a9/Aloo_Ghobi.jpg', biryani: '5/5a/"Hyderabadi_Dum_Biryani".jpg',
    chowmein: 'a/a6/Homemade_Chow_mein_with_shrimps_and_meat_with_a_choy_and_Choung.jpg', yakisoba: '0/01/Yakisoba_-_01.jpg', friedrice: 'c/c3/Koh_Mak,_Thailand,_Fried_rice_with_seafood,_Thai_fried_rice.jpg', nasi: 'c/c7/Nasi_Goreng_Kampung_(11967588375).jpg', cantonais: '3/38/Yeung_Chow_Fried_Rice.jpg', padthai: '3/39/Phat_Thai_kung_Chang_Khien_street_stall.jpg',
    gratin: '0/0b/Gratin-Dauphinois.jpg', cauli: '5/51/Cauliflower_cheese_side_dish.jpg', tian: 'f/f6/Tian_provençal_de_légumes.jpg', quiche: '2/29/Quiche.jpg', quiche_l: '0/0b/54._Quiche_lorraine.jpg', spanako: '3/37/Spanakopita.jpg', pizza: '5/57/Neapolitan_pizza_at_Trappica_(48701940197).jpg', calzone: '2/20/Wikimania_2016_Deryck_day_0_-_07_calzone.jpg',
    burger: '0/0b/RedDot_Burger.jpg', vburger: 'e/e0/המבורגר_טבעוני.jpg',
    wrap: 'f/f8/Smoked_chicken_and_avocado_wrap.jpg', quesadilla: '7/75/Quesadilla_2.jpg', taco: '7/73/001_Tacos_de_carnitas,_carne_asada_y_al_pastor.jpg', fajita: 'c/cf/Chicken_fajitas.jpg',
    gyros: 'c/c7/Pita_giros.JPG', shawarma: '0/00/Shawarma_2.jpg', panini: '1/11/Italian_Sandwich.jpeg', banhmi: '0/0c/Bánh_mì_thịt_nướng.png', panbagnat: '2/2b/Pan-bagnat002.jpg', club: '5/51/Club_sandwich_at_Café_Picnic.jpg', croque: '3/3e/Croque_monsieur.jpg', grilled: '1/13/Classic_Grilled_Cheese_Sandwich_(25791331763)_(cropped).jpg',
    s_carotte: 'a/ab/Carrot_soup.jpg', s_potiron: 'c/cd/Kürbissuppe_mit_Kernöl.JPG', s_poireau: 'a/a5/Vichyssoise.jpg', s_champi: '9/98/Cream_mushroom_soup_3.jpg', s_tomate: '8/8c/Tomato_soup,_plant-based_(44040252791).jpg', s_vert: '4/4a/Hernekeitto.jpg', s_lentille: '!6/61/EgFoodLentilSoup.jpg', minestrone: '3/32/Minestrone_soup.jpg',
    ramen: 'c/c3/Shoyu_Ramen（Tokyo_Ramen）_-_01.jpg', pho: '5/52/Bowl_of_Meatball_pho.jpg', laksa: '1/1c/Nyonya_Laksa.jpg', chickensoup: 'b/b3/Chicken_Noodle_Soup.jpg', miso: 'e/e8/Miso_Soup_001.jpg',
    potsalad: 'e/e9/Potato_salad_(1).jpg', pastasalad: 'e/e1/Pasta_salad_closeup.JPG', poke: '5/5d/Shoyu_and_onion_poke.jpg', cobb: '3/38/Cobb_salad,_15_October_2010.jpg', greek: 'f/f2/Greece_Food_Horiatiki.JPG', caprese: 'b/b1/Caprese-1_(tigher_crop).jpg', nicoise: 'f/f1/Salade_niçoise_(7545098258).jpg', cesar: '0/0c/Ceasar_salad_(6814864465).jpg', taboule: 'a/ac/Tabouleh_1.JPG',
    goulash: '5/5c/Gulyas080.jpg', stew: 'e/e6/Lamb-stew.jpg', coqauvin: '5/5a/Gourmet_coq_au_vin.jpg', tajine: '3/3a/Tajine-marocain-un-plat-varie-et-sain_(cropped).jpg', japcurry: '3/3b/Beef_curry_rice_003.jpg', basquaise: '9/98/Poulet_basquaise_01.jpg', chili: '5/50/Bowl_of_chili.jpg', bourguignon: '9/90/Boeuf_Bourguignon_2022.jpg', cassoulet: 'a/a5/Bowl_of_cassoulet.JPG', petitsale: '3/3d/Petit_salé_02.jpg',
    roastchicken: "d/d9/Max's_Roasted_Chicken_-_Evan_Swigart.jpg", papillote: '6/64/Black_Cod_en_Papillot.jpg', bangers: '9/9c/Sausage_and_mash_with_peas.jpg', souvlaki: 'c/cd/Ελληνικό_Σουβλάκι_-_panoramio.jpg',
    omelette: 'e/ed/Omelette-Plate.jpg', frittata: '7/77/Frittata02.jpg', scrambled: '2/20/Scrambed_eggs.jpg', friedegg: 'f/f0/Fried_Egg_2.jpg', chakchouka: '1/18/Shakshuka_by_Calliopejen1.jpg', piperade: '2/23/Pipérade.jpg',
    steakfrites: '9/9a/Reel_and_Brand_-_September_2021_-_Sarah_Stierch_05.jpg', schnitzel: '2/22/Breitenlesau_Krug_Bräu_Schnitzel.JPG', fishchips: 'f/ff/Fish_and_chips_blackpool.jpg', fishfinger: '6/64/Fishfinger_classic_fried_2.jpg', steakpoivre: '6/6c/Steak_au_poivre_2025.jpg',
    risotto: 'a/a5/Risotto_with_speck_and_goat_cheese_(6101067436).jpg', risotto2: 'c/cc/Flickr_-_cyclonebill_-_Risotto_med_citron_og_grønne_bønner.jpg', lasagne: 'b/ba/Lasagne_-_stonesoup.jpg', cannelloni: '6/6e/Cannelloni2.png', hachis: '5/5b/Hachis_parmentier_01.jpg', shepherd: "5/52/Homerton_College_-_Shepherd's_pie_(cropped).jpg",
    crepe: '0/09/Crepes_dsc07085.jpg', kofta: '3/38/Koofteh_tabrizi.jpg', kefta: '5/5b/Lula_kebab_2.jpg', falafel: '5/57/Falafels_2.jpg', couscous: '0/0c/Moroccan_cuscus,_from_Casablanca,_September_2018.jpg', paella: 'e/ed/01_Paella_Valenciana_original.jpg', gnocchi: '!8/86/Gnocchi_di_ricotta_burro_e_salvia.jpg', polenta: '0/0c/Cotechino-Servito-Polenta-Lenticchie.jpg',
    ravioli: '9/95/Flickr_-_cyclonebill_-_Ravioli_med_skinke_og_asparges_i_mascarponecreme.jpg', tortellini: '4/42/Tortellini_Bolognesi.jpg', burrito: '6/60/Burrito.JPG', bakedpotato: '9/93/BakedPotatoWithButter.jpg', tartiflette: '0/0d/Une_tartiflette_sortie_du_four.jpg', burrata: 'f/f1/Burrata2.jpg', carbonara: '3/33/Espaguetis_carbonara.jpg', nuggets: '6/64/Chicken_Nuggets.jpg', cordon: 'c/cd/Cordon-bleu-2.jpg', hotdog: 'b/b1/Hot_dog_with_mustard.png', porkchop: '2/2b/Pork_chops_167541218.jpg', rosti: '3/3d/Roesti.jpg', bruschetta: '1/1f/2014_Bruschetta_The_Larder_Chiang_Mai.jpg', tortilla_e: '4/49/Tortilla_de_patata_-_San_Sebastián.jpg',
    porridge: '6/67/Oatmeal_(1).jpg', granola: '9/94/Granola,_yogurt,_fruit._(16696981528).jpg', fromage_b: '7/7e/Fromage-blanc1_cropped.jpg', pancake: '4/40/Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg', smoothie: '0/0c/Kiwi_Smoothie.jpg', avotoast: '5/5b/Avocado_toast_at_Voyager_Espresso_(33134505776).jpg', compote: 'f/fa/Applesauce.jpg', crumble: '2/2d/Vegan_apple_crumble_(8293111737).jpg', clafoutis: '6/6a/Clafoutis3.jpg', yogcake: '9/9a/Pound_cake_2.jpg', muffin: '2/25/NCI_Visuals_Food_Muffins.jpg', fruitsalad: '7/74/Fruktsallad_(Fruit_salad).jpg', bakedapple: 'f/f9/Hot_and_Sweet_Baked_Apples_-_50495578482.jpg', yogurt: 'b/b8/Joghurt.jpg', frenchtoast: '4/42/FrenchToast.JPG', bananabread: '5/55/Banana_bread_slices.jpg'
  };

  /* ---------- outils ---------- */
  const H = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const pick = (arr, key) => arr[H(key) % arr.length];
  const choose = (arr, k, key) => arr.map(x => [H(key + '|' + (x.k || x)), x]).sort((a, b) => a[0] - b[0]).slice(0, k).map(x => x[1]);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const de = s => /^[aeéèêiîoôuœ]/i.test(s) ? "d'" + s : 'de ' + s;
  const ids = s => (s || '').split(/\s+/).filter(Boolean).map(p => p.split(':')[0]);
  function ingJoin(...parts) {
    const m = {};
    parts.filter(Boolean).join(' ').split(/\s+/).filter(Boolean).forEach(p => { const [id, q] = p.split(':'); m[id] = (m[id] || 0) + +q; });
    return Object.keys(m).map(id => id + ':' + Math.round(m[id] * 100) / 100).join(' ');
  }
  const SEEN = new Set(), NAMES = new Set(RECIPES.map(r => r.name));
  /* plusieurs photos d'illustration par type de plat : deux plats au poulet n'ont plus forcément la même photo */
  const PH2 = { marsala: '1/14/Flickr_preppybyday_4843102799--Chicken_marsala.jpg', cacciatore: 'a/ad/Flickr_preppybyday_4618397089--Chicken_cacciatore.jpg', brasa: '1/1e/Un_cuarto_de_Pollo_a_la_Brasa.JPG', chickenparm: '1/17/Chicken_parm_at_a_diner.jpg', kiev: '0/08/Chicken_Kiev_-_Ukrainian_East_Village_restaurant.jpg',
    hamburgsteak: 'e/e0/Hamburg-Steak.jpg', salisbury: '6/67/Salisbury_steak_with_brown_sauce.jpg', merguez_p: 'b/bc/Merguez_sausages.jpg', toulouse: '2/24/Saucisse_de_Toulouse.jpg', fishfinger2: '6/64/Fishfinger_classic_fried_2.jpg',
    meatballs: '7/7c/Spaghetti_and_meatballs_1.jpg', cacio: '9/99/Cacio_e_pepe.jpg', rigatoni: '8/84/Rigatoni.jpg', ratatouille_p: '3/37/Ratatouille_home_cooked.jpg', omelette_p: 'b/b1/FoodOmelete.jpg', frittata_p: '7/77/Frittata02.jpg',
    stirfry: '6/62/Making_Stir-Fry_(3286445383).jpg', mash: '5/51/Sous_vide_mashed_potatoes.jpg', homefries: '3/30/Flickr_lifeontheedge_3672951574--Home_fried_potatoes.jpg', pastasalad: 'e/e1/Pasta_salad_closeup.JPG', potatosalad: 'e/e9/Potato_salad_(1).jpg',
    carrotsoup: 'a/ab/Carrot_soup.jpg', pumpkinsoup: 'c/cd/Kürbissuppe_mit_Kernöl.JPG', peasoup: '4/4a/Hernekeitto.jpg', tomatosoup: '8/8c/Tomato_soup,_plant-based_(44040252791).jpg', shepherd: '5/52/Homerton_College_-_Shepherd\'s_pie_(cropped).jpg', schnitzel2: '2/22/Breitenlesau_Krug_Bräu_Schnitzel.JPG',
    cheeseburger: '4/4d/Cheeseburger.jpg', burrito_p: '6/60/Burrito.JPG', shawarma_p: '0/00/Shawarma_2.jpg', enchilada_p: 'e/ec/Enchilada_Rice_Beans.jpg', nachos_p: '8/87/Nachos-cheese.jpg', fajita_p: 'e/e2/Chicken_fajita_platter,_Lone_Star_Texas_Grill,_Windsor,_Ontario,_2025-06-14_03.jpg',
    padseeew: 'a/ab/Pad_see_ew.jpg', miegoreng: '0/03/Mie_Goreng_in_Bali.jpg', dandan: 'd/d2/Dan-dan_noodles,_Shanghai.jpg', couscous_p: '0/0c/Moroccan_cuscus,_from_Casablanca,_September_2018.jpg', lasagne_p: 'b/ba/Lasagne_-_stonesoup.jpg',
    moussaka_p: 'a/a8/MussakasMeMelitsanesKePatates01.JPG', greeksalad: 'f/f2/Greece_Food_Horiatiki.JPG', caesar_p: '2/23/Caesar_salad_(2).jpg', nicoise_p: '8/88/Nizza-Salat_an_der_F_Mittelmeerküste.JPG', risotto_p: 'a/a5/Risotto_with_speck_and_goat_cheese_(6101067436).jpg',
    ravioli_p: '9/95/Flickr_-_cyclonebill_-_Ravioli_med_skinke_og_asparges_i_mascarponecreme.jpg', tortellini_p: '4/42/Tortellini_Bolognesi.jpg', minestrone_p: 'f/fe/Minestrone_soup_(5).jpg', lentilsoup: '6/61/EgFoodLentilSoup.jpg',
    bruschetta2: '1/1f/2014_Bruschetta_The_Larder_Chiang_Mai.jpg', panini_p: '1/11/Italian_Sandwich.jpeg', grilledcheese: '1/13/Classic_Grilled_Cheese_Sandwich_(25791331763)_(cropped).jpg', club_p: '5/51/Club_sandwich_at_Café_Picnic.jpg', chili_p: '5/50/Bowl_of_chili.jpg', jambalaya_p: 'e/e0/Homemade_Jambalaya.JPG',
    sole: '0/0d/Sole_meuniere_(4689490702).jpg', fishherbs: '1/19/Fish_stuffed_with_Thai_herbs.jpg', fishpie: '6/6b/Fish_Pie.jpg', kedgeree: 'b/b8/Kedgeree.jpg' };
  const VAR = { roastchicken: ['paprikash', 'marsala', 'cacciatore', 'brasa', 'chickenparm'], steakfrites: ['hamburgsteak', 'salisbury'], bangers: ['merguez_p', 'toulouse'], fishfinger: ['fishfinger2', 'fishchips'],
    macaroni: ['rigatoni', 'cacio', 'ziti'], pomodoro: ['meatballs', 'rigatoni', 'ziti'], alfredo: ['cacio', 'carbonara'], puttanesca: ['ziti', 'meatballs'], vodka: ['meatballs', 'rigatoni'], primavera: ['cacio'], papillote: ['sole', 'fishherbs', 'kedgeree'], cannelloni: ['fishpie'], padthai: ['chowmein', 'friedrice', 'stirfry', 'padseeew', 'miegoreng', 'dandan'], burger: ['cheeseburger'], wrap: ['shawarma_p', 'burrito_p'], taco: ['enchilada_p', 'nachos_p', 'fajita_p'], quesadilla: ['enchilada_p', 'burrito_p'], taboule: ['couscous_p'], ravioli: ['ravioli_p', 'tortellini_p'], tortellini: ['tortellini_p'], chowmein: ['miegoreng', 'padseeew'], friedrice: ['jambalaya_p'], bruschetta: ['bruschetta2'],
    tian: ['ratatouille_p'], friedegg: ['omelette_p', 'frittata_p'], gratin: ['shepherd', 'moussaka_p', 'lasagne_p'], pizza: ['calzone'] };
  const hsh = t => { let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  function photoFor(key, photo, name) {
    const v = VAR[photo]; if (!v) return PH[photo] || PH2[photo] || photo;
    // la photo suit d'abord l'accompagnement du nom (purée, pommes sautées), puis varie selon le plat
    if (/purée/.test(name) && !/Poisson/.test(name)) return PH2.mash;
    if (/pommes de terre sautées/.test(name) && photo !== 'roastchicken') return PH2.homefries;
    const all = [photo, ...v], k = all[hsh(key) % all.length];
    return PH[k] || PH2[k] || PH[photo];
  }
  function add(key, name, photo, prep, cook, diff, tags, eq, ing, steps, x = {}) {
    if (SEEN.has(key) || NAMES.has(name)) return; SEEN.add(key); NAMES.add(name);
    R('g_' + key, name, photoFor(key, photo, name), prep, cook, diff, [...new Set(tags.filter(Boolean))].join(','), [...new Set(eq.filter(Boolean))].join(','), ing, steps.filter(Boolean), x.b || 2);
    const r = RECIPES[RECIPES.length - 1];
    r.gen = true; r.illus = true; r.ess = [...new Set(x.ess || [])]; if (x.season) r.season = x.season; r.ap = x.ap || 2;
  }
  const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], ETE = [5, 6, 7, 8, 9, 10], HIVER = [10, 11, 12, 1, 2, 3, 4];

  /* ---------- composants ---------- */
  // Protéines (quantités pour 2 portions). k : famille (vol volaille, vi viande, ch charcuterie, po poisson, fdm, oeuf, leg végétal, fro fromage)
  const P = {
    poulet: { i: 'poulet:300', N: 'Poulet', a: 'au poulet', k: 'vol', st: "Coupe le poulet en morceaux et fais-le dorer dans un filet d'huile. [7]" },
    dinde: { i: 'dinde:300', N: 'Dinde', a: 'à la dinde', k: 'vol', st: "Coupe la dinde en lanières et fais-la dorer dans un filet d'huile. [6]" },
    boeuf: { i: 'boeuf_e:300', N: 'Bœuf', a: 'au bœuf', k: 'vi', st: "Fais saisir le bœuf émincé à feu vif dans un filet d'huile, puis réserve-le. [4]" },
    hache: { i: 'boeuf_h:300', N: 'Bœuf haché', a: 'au bœuf haché', k: 'vi', st: "Fais dorer le bœuf haché en l'émiettant. [6]" },
    porc: { i: 'porc_f:300', N: 'Porc', a: 'au porc', k: 'vi', st: "Coupe le porc en fines lamelles et fais-le dorer dans un filet d'huile. [7]" },
    saucisse: { i: 'saucisse:400', N: 'Saucisses', a: 'aux saucisses', k: 'vi', g: 1, st: "Fais dorer les saucisses, puis coupe-les en rondelles. [10]" },
    merguez: { i: 'merguez:400', N: 'Merguez', a: 'aux merguez', k: 'vi', g: 1, st: "Fais griller les merguez à la poêle, puis coupe-les en tronçons. [8]" },
    jambon: { i: 'jambon:160', N: 'Jambon', a: 'au jambon', k: 'ch', st: 'Coupe le jambon en lanières.' },
    lardons: { i: 'lardons:150', N: 'Lardons', a: 'aux lardons', k: 'ch', g: 1, st: 'Fais dorer les lardons à sec. [4]' },
    bacon: { i: 'bacon:120', N: 'Bacon', a: 'au bacon', k: 'ch', g: 1, st: 'Coupe le bacon en lanières et fais-le dorer à sec. [4]' },
    chipolata: { i: 'chipolata:400', N: 'Chipolatas', a: 'aux chipolatas', k: 'vi', g: 1, st: 'Fais dorer les chipolatas à la poêle, puis coupe-les en morceaux. [12]' },
    saumon: { i: 'saumon:250', N: 'Saumon', a: 'au saumon', k: 'po', st: 'Fais cuire le saumon à la poêle, 3 min par face, puis effeuille-le. [6]' },
    colin: { i: 'colin:400', N: 'Colin', a: 'au colin', k: 'po', st: "Fais cuire le colin à la poêle dans un filet d'huile, 4 min par face, puis coupe-le en morceaux. [8]" },
    thon: { i: 'thon:280', N: 'Thon', a: 'au thon', k: 'po', st: 'Égoutte et émiette le thon.' },
    crevette: { i: 'crevette:300', N: 'Crevettes', a: 'aux crevettes', k: 'fdm', st: "Fais sauter les crevettes 2 minutes dans un filet d'huile. [2]" },
    oeuf: { i: 'oeuf:4', N: 'Œufs', a: 'aux œufs', k: 'oeuf', st: "Fais cuire les œufs 7 min dans l'eau bouillante, refroidis-les et écale-les. [7]" },
    tofu: { i: 'tofu:300', N: 'Tofu', a: 'au tofu', k: 'leg', st: "Coupe le tofu en cubes et fais-le dorer dans un filet d'huile. [7]" },
    pois_ch: { i: 'pois_ch:400', N: 'Pois chiches', a: 'aux pois chiches', k: 'leg', st: 'Rince et égoutte les pois chiches.' },
    lentille: { i: 'lentille_v:160', N: 'Lentilles', a: 'aux lentilles', k: 'leg', st: "Cuis les lentilles dans l'eau non salée. [20]", c: 20 },
    haricot_r: { i: 'haricot_r:400', N: 'Haricots rouges', a: 'aux haricots rouges', k: 'leg', st: 'Rince et égoutte les haricots rouges.' },
    haricot_b: { i: 'haricot_b:400', N: 'Haricots blancs', a: 'aux haricots blancs', k: 'leg', st: 'Rince et égoutte les haricots blancs.' },
    feta: { i: 'feta:200', N: 'Feta', a: 'à la feta', k: 'fro', st: 'Coupe la feta en dés.' },
    chevre: { i: 'chevre:180', N: 'Chèvre', a: 'au chèvre', k: 'fro', st: 'Coupe le chèvre en rondelles.' }
  };
  // Légumes : s = mois de saison (produits frais)
  const V = {
    courgette: { i: 'courgette:300', l: 'courgettes', st: 'Coupe les courgettes en dés.', c: 6, s: ETE },
    champi: { i: 'champi:250', l: 'champignons', st: 'Émince les champignons.', c: 6 },
    epinard: { i: 'epinard_s:300', l: 'épinards', st: 'Fais décongeler les épinards à la poêle et égoutte-les.', c: 6 },
    brocoli: { i: 'brocoli:400', l: 'brocoli', st: 'Détaille le brocoli en petits bouquets.', c: 6, s: [1, 2, 3, 9, 10, 11, 12] },
    poivron: { i: 'poivron:250', l: 'poivrons', st: 'Coupe les poivrons en lanières.', c: 7, s: ETE },
    tomate_c: { i: 'tomate_c:250', l: 'tomates cerises', st: 'Coupe les tomates cerises en deux.', c: 2, s: ETE },
    petit_pois: { i: 'petit_pois:250', l: 'petits pois', st: 'Sors les petits pois du congélateur.', c: 5 },
    aubergine: { i: 'aubergine:350', l: 'aubergine', st: "Coupe l'aubergine en dés.", c: 10, s: ETE },
    poireau: { i: 'poireau:400', l: 'poireaux', st: 'Émince les poireaux et lave-les bien.', c: 8, s: HIVER },
    haricot_v: { i: 'haricot_v_s:300', l: 'haricots verts', st: 'Coupe les haricots verts en tronçons.', c: 8 },
    carotte: { i: 'carotte:300', l: 'carottes', st: 'Coupe les carottes en fines rondelles.', c: 8 },
    chou_fleur: { i: 'chou_fleur:0.6', l: 'chou-fleur', st: 'Détaille le chou-fleur en petits bouquets.', c: 8, s: HIVER },
    courge: { i: 'courge:600', l: 'butternut', st: 'Épluche la courge et coupe-la en dés.', c: 12, s: [9, 10, 11, 12, 1, 2] },
    chou: { i: 'chou:0.4', l: 'chou', st: 'Émince finement le chou.', c: 6, s: HIVER },
    mais: { i: 'mais:285', l: 'maïs', st: 'Égoutte le maïs.', c: 2 }
  };
  const vk = Object.keys(V);
  const seasonOf = list => { const fresh = list.filter(v => V[v] && V[v].s); if (!fresh.length) return null; return fresh.reduce((a, v) => a.filter(m => V[v].s.includes(m)), ALL.slice()); };
  // Féculents
  const B = {
    spaghetti: { i: 'spaghetti:200', l: 'spaghetti', c: 10 }, coquillettes: { i: 'coquillettes:200', l: 'coquillettes', c: 9 }, penne: { i: 'penne:200', l: 'penne', c: 11 }, fusilli: { i: 'fusilli:200', l: 'fusilli', c: 11 }, tagliatelle: { i: 'tagliatelle:200', l: 'tagliatelles', c: 6 }, macaroni: { i: 'macaroni:200', l: 'macaronis', c: 10 },
    riz: { i: 'riz:160', l: 'riz', c: 12, st: "Cuis le riz dans l'eau bouillante salée. [12]" },
    basmati: { i: 'basmati:160', l: 'riz basmati', c: 11, st: "Cuis le riz basmati dans l'eau bouillante salée. [11]" },
    semoule: { i: 'semoule:160', l: 'semoule', c: 5, st: "Verse la même quantité d'eau bouillante salée sur la semoule, couvre et laisse gonfler, puis égrène. [5]" },
    boulgour: { i: 'boulgour:160', l: 'boulgour', c: 12, st: "Cuis le boulgour dans 2 fois son volume d'eau salée. [12]" },
    quinoa: { i: 'quinoa:150', l: 'quinoa', c: 15, st: "Rince le quinoa et cuis-le dans 2 fois son volume d'eau salée. [15]" },
    pdt: { i: 'pdt:600', l: 'pommes de terre', c: 20, st: "Cuis les pommes de terre en morceaux dans l'eau salée. [20]" },
    sautees: { i: 'pdt:600 huile:20', l: 'pommes de terre sautées', c: 25, st: "Coupe les pommes de terre en dés et fais-les dorer à la poêle dans l'huile, d'abord à couvert. [25]" },
    puree: { i: 'pdt:700 lait:150 beurre:20', l: 'purée maison', c: 20, st: "Cuis les pommes de terre à l'eau, puis écrase-les avec le lait chaud et le beurre. [20]" },
    frites: { i: 'frites:500', l: 'frites au four', c: 25, eq: 'f', st: 'Enfourne les frites selon le paquet. [25]' },
    patate_d: { i: 'patate_d:600 huile:15', l: 'patates douces rôties', c: 30, eq: 'f', st: "Coupe les patates douces en cubes, arrose d'huile et fais-les rôtir au four à 210 °C. [30]" },
    polenta: { i: 'polenta:200', l: 'polenta', c: 5, st: "Verse la polenta en pluie dans l'eau bouillante salée et remue jusqu'à ce qu'elle épaississe. [5]" },
    pita: { i: 'pita:4', l: 'pitas chaudes', c: 2, st: 'Réchauffe les pitas à la poêle ou au grille-pain. [2]' },
    tagl: { i: 'tagliatelle:200', l: 'tagliatelles', c: 6, st: "Cuis les tagliatelles dans l'eau bouillante salée. [6]" }
  };
  const bst = b => B[b].st || `Cuis les ${B[b].l} dans une grande casserole d'eau bouillante salée. [${B[b].c}]`;
  // Sauces de poêlée / pâtes
  const S = {
    tomate: { i: 'passata:300 ail:1 herbes_p:1', p: 'sauce tomate', a: 'sauce tomate', st: "Ajoute le coulis, l'ail haché et les herbes, laisse mijoter. [10]", ok: 'vol vi ch po fdm leg fro', e: 'passata', ph: 'pomodoro', cu: 'it', l: 1, v: 'courgette aubergine poivron champi epinard tomate_c haricot_v petit_pois', suf: 'sauce tomate' },
    creme: { i: 'creme_l:200 parmesan:20', p: 'crème', a: 'à la crème', st: 'Verse la crème, laisse épaissir puis ajoute le parmesan. [3]', ok: 'vol vi ch po', e: 'creme_l', ph: 'alfredo', cu: 'fr', g: 1, v: 'champi poireau epinard brocoli petit_pois courgette haricot_v', suf: 'à la crème' },
    pesto: { i: 'pesto:90', p: 'pesto', a: 'au pesto', st: 'Hors du feu, ajoute le pesto et mélange.', ok: 'vol po fdm fro ch', e: 'pesto', ph: 'pesto', cu: 'it', v: 'courgette tomate_c haricot_v brocoli petit_pois epinard', suf: 'au pesto' },
    fromage: { i: 'creme_l:100 emmental:80', p: 'sauce fromagère', a: 'sauce fromagère', st: "Ajoute la crème et le fromage, mélange jusqu'à ce qu'il fonde. [3]", ok: 'vol vi ch', e: 'emmental', ph: 'macaroni', cu: 'fr', g: 1, v: 'brocoli champi petit_pois poireau chou_fleur', suf: 'sauce au fromage' },
    citron: { i: 'citron:1 huile_o:20 persil:0.5 ail:1', p: 'citron & herbes', a: 'au citron & aux herbes', st: "Ajoute le jus et le zeste du citron, l'ail, l'huile d'olive et le persil.", ok: 'vol po fdm', e: 'citron', ph: 'primavera', cu: 'me', l: 1, v: 'courgette haricot_v brocoli petit_pois epinard', suf: 'au citron' },
    provencale: { i: 'tomate_cc:400 herbes_p:1 ail:2 olive:40', p: 'sauce provençale', a: 'à la provençale', st: "Ajoute les tomates, l'ail, les herbes et les olives, laisse mijoter. [12]", ok: 'vol vi po fro', e: 'tomate_cc', ph: 'puttanesca', cu: 'fr', l: 1, v: 'courgette aubergine poivron tomate_c', suf: 'à la provençale' },
    rosee: { i: 'passata:250 creme_l:100', p: 'sauce tomate-crème', a: 'sauce tomate-crème', st: 'Verse le coulis et la crème, laisse mijoter. [8]', ok: 'vol vi ch po fdm', e: 'passata', ph: 'vodka', cu: 'it', v: 'champi epinard courgette poivron petit_pois', suf: 'sauce tomate-crème' },
    ail_persil: { i: 'beurre:20 ail:2 persil:0.5', p: 'ail & persil', a: "à l'ail & au persil", st: "Ajoute le beurre, l'ail haché et le persil, mélange 1 minute.", ok: 'po fdm', e: 'ail', ph: 'primavera', cu: 'fr', v: 'courgette tomate_c epinard haricot_v', suf: "à l'ail & au persil" },
    curry: { i: 'lait_coco:400 curry_e:2 ail:1', p: 'curry coco', a: 'au curry coco', st: 'Ajoute le curry, puis le lait de coco, laisse mijoter. [10]', ok: 'vol vi po fdm', e: 'lait_coco', ph: 'massaman', cu: 'in', v: 'courgette carotte epinard chou_fleur petit_pois poivron haricot_v brocoli' },
    tikka: { i: 'yaourt:150 tomate_cc:400 garam:2 ail:1', p: 'sauce tikka', a: 'sauce tikka', st: 'Ajoute le garam masala et les tomates, laisse mijoter, puis le yaourt hors du feu. [12]', ok: 'vol fdm', e: 'garam', ph: 'tikka', cu: 'in', v: 'epinard chou_fleur petit_pois poivron courgette' },
    soja: { i: 'soja_s:40 miel:20 ail:1 gingembre:10', p: 'sauce soja-miel', a: 'sauce soja-miel', st: "Ajoute la sauce soja, le miel, l'ail et le gingembre, laisse caraméliser. [3]", ok: 'vol vi po fdm', e: 'soja_s', ph: 'teriyaki', cu: 'as', l: 1, v: 'brocoli poivron carotte haricot_v champi courgette' },
    mexi: { i: 'tomate_cc:400 cumin:1 paprika:1 piment_p:0.3', p: 'sauce mexicaine', a: 'à la mexicaine', st: 'Ajoute les tomates et les épices, laisse mijoter. [10]', ok: 'vol vi', e: 'tomate_cc', ph: 'ricebeans', cu: 'mx', l: 1, v: 'poivron mais courgette' },
    paprika: { i: 'creme_l:150 paprika:2', p: 'crème au paprika', a: 'au paprika & à la crème', st: 'Ajoute le paprika puis la crème, laisse épaissir. [5]', ok: 'vol vi', e: 'creme_l', ph: 'paprikash', cu: 'me', g: 1, v: 'poivron champi courgette' },
    satay: { i: 'beurre_c:60 lait_coco:200 soja_s:20', p: 'sauce cacahuète', a: 'sauce cacahuète', st: "Ajoute le beurre de cacahuète, le lait de coco et la sauce soja, mélange jusqu'à ce que ce soit nappant. [4]", ok: 'vol vi', e: 'beurre_c', ph: 'mafe', cu: 'as', v: 'carotte poivron brocoli haricot_v' },
    miel_mout: { i: 'miel:20 moutarde:20 creme_l:100', p: 'sauce miel-moutarde', a: 'au miel & à la moutarde', st: 'Ajoute le miel, la moutarde et la crème, laisse réduire. [4]', ok: 'vol vi', e: 'moutarde', ph: 'roastchicken', cu: 'fr', v: 'haricot_v carotte brocoli poireau champi' },
    aigre: { i: 'ketchup:40 vinaigre:20 sucre:15 soja_s:20', p: 'sauce aigre-douce', a: 'sauce aigre-douce', st: "Ajoute ketchup, vinaigre, sucre et sauce soja, laisse napper. [3]", ok: 'vol vi fdm', e: 'ketchup', ph: 'sweetsour', cu: 'as', v: 'poivron carotte brocoli' }
  };
  const fits = (s, p) => S[s].ok.split(' ').includes(P[p].k);
  const vOk = (s, list) => list.filter(v => (S[s].v || '').split(' ').includes(v));
  const essOf = (...parts) => parts.flatMap(ids);

  /* 1. Pâtes */
  const PATES_S = ['tomate', 'creme', 'pesto', 'fromage', 'citron', 'provencale', 'rosee', 'ail_persil'];
  const PATES_P = ['poulet', 'dinde', 'boeuf', 'hache', 'porc', 'saucisse', 'chipolata', 'jambon', 'lardons', 'bacon', 'saumon', 'thon', 'crevette', 'feta', 'chevre'];
  const PATES_TOP = new Set(['poulet', 'hache', 'jambon', 'lardons', 'bacon', 'saumon', 'thon', 'chevre']);
  const PATES_V = ['courgette', 'champi', 'epinard', 'brocoli', 'poivron', 'tomate_c', 'petit_pois', 'aubergine', 'poireau', 'haricot_v'];
  PATES_P.forEach(p => PATES_S.forEach(s => {
    if (!fits(s, p)) return;
    [...choose(vOk(s, PATES_V), 4, 'pv' + p + s), 'none'].forEach(v => {
      const b = pick(['spaghetti', 'penne', 'fusilli', 'tagliatelle', 'macaroni', 'coquillettes'], p + s + v), pr = P[p], sa = S[s], ve = v === 'none' ? { i: '', l: '', st: '.', c: 0 } : V[v];
      add(`pa_${p}_${s}_${v}`, `${cap(B[b].l)} ${pr.a}${v === 'none' ? '' : ' & ' + ve.l} ${sa.suf}`, (p === 'hache' && s === 'tomate') ? 'tagliabolo' : (p === 'lardons' && s === 'tomate') ? 'amatriciana' : sa.ph,
        10, Math.max(B[b].c, (pr.c || 7) + ve.c + 8), 1, ['it', 'pates', sa.l && !pr.g ? 'leger' : '', sa.g || pr.g ? 'gras' : ''], ['p'],
        ingJoin(B[b].i, pr.i, ve.i, sa.i, v === 'none' ? 'oignon:60 huile:15 salade:0.5' : 'oignon:60 huile:15'),
        ["Porte une grande casserole d'eau salée à ébullition.", pr.st, v === 'none' ? "Dans une sauteuse, fais revenir l'oignon émincé. [3]" : `Dans une sauteuse, fais revenir l'oignon émincé et les ${ve.l} (${ve.st.charAt(0).toLowerCase() + ve.st.slice(1, -1)}). [${ve.c}]`, sa.st, bst(b), `Égoutte les ${B[b].l}, mélange-les à la sauce avec le reste et sers bien chaud${v === 'none' ? ', avec une salade verte' : ''}.`],
        { ess: essOf(B[b].i, pr.i, ve.i, sa.e), season: seasonOf(v === 'none' ? [] : [v]), ap: PATES_TOP.has(p) && ['tomate', 'creme', 'fromage', 'pesto', 'rosee'].includes(s) ? 3 : 2 });
    });
  }));

  /* 2. Poêlées & assiettes (protéine + sauce + légume + féculent) */
  const POE_B = { tomate: ['riz', 'semoule', 'boulgour', 'quinoa'], creme: ['riz', 'sautees', 'puree', 'tagl'], citron: ['quinoa', 'boulgour', 'semoule', 'riz'], provencale: ['semoule', 'riz', 'pdt', 'quinoa', 'polenta'], curry: ['basmati', 'riz'], tikka: ['basmati', 'pita'], soja: ['riz', 'basmati'], mexi: ['riz', 'patate_d'], paprika: ['riz', 'tagl', 'puree'], satay: ['riz', 'basmati'], miel_mout: ['sautees', 'riz', 'puree', 'patate_d'], aigre: ['riz'] };
  const POE_P = ['poulet', 'dinde', 'boeuf', 'hache', 'porc', 'saucisse', 'chipolata', 'merguez', 'saumon', 'colin', 'crevette', 'tofu'];
  Object.keys(POE_B).forEach(s => POE_P.forEach(p => {
    if (!fits(s, p) && !(p === 'tofu' && ['soja', 'satay', 'aigre', 'curry'].includes(s))) return;
    if (['saucisse', 'chipolata', 'merguez'].includes(p) && !['tomate', 'provencale', 'mexi', 'creme', 'miel_mout'].includes(s)) return;
    const sa = S[s], pr = P[p];
    choose(vOk(s, vk), 3, 'po' + s + p).forEach(v => {
      const b = pick(POE_B[s], s + p + v), ve = V[v], bb = B[b];
      let ph = sa.ph; if (pr.k === 'po' && (s === 'citron' || s === 'provencale' || s === 'creme')) ph = 'papillote'; if (pr.k === 'leg' && s === 'tomate') ph = 'chole'; if (p === 'oeuf' && s === 'tomate') ph = 'chakchouka';
      const oeufNote = p === 'oeuf' ? ' Ajoute les œufs coupés en deux au moment de servir.' : '';
      add(`po_${s}_${p}_${v}`, `${pr.N} ${sa.a}, ${ve.l} & ${bb.l}`, ph, 10, Math.max(bb.c, (pr.c || 7) + ve.c + 10), 1,
        [sa.cu, b === 'riz' || b === 'basmati' ? 'riz' : '', sa.l && !pr.g ? 'leger' : '', sa.g || pr.g ? 'gras' : '', ['curry', 'tikka'].includes(s) ? 'curry' : '', ['curry', 'tikka', 'mexi'].includes(s) ? 'epice' : '', 'restes'], ['p', bb.eq],
        ingJoin(bb.i, pr.i, ve.i, sa.i, 'oignon:80 huile:15'),
        [bst(b), pr.st, `Ajoute l'oignon émincé et les ${ve.l}, laisse cuire. [${ve.c}]`, sa.st + oeufNote, `Sers avec ${b === 'pita' ? 'les' : /^(riz|quinoa|boulgour)/.test(bb.l) ? 'le' : /^(pommes|patates|frites|tagliatelles|pitas)/.test(bb.l) ? 'les' : 'la'} ${bb.l}.`],
        { ess: essOf(bb.i.split(' ')[0], pr.i, ve.i, sa.e), season: seasonOf([v]), ap: p === 'tofu' ? 1 : ['poulet', 'hache', 'boeuf', 'dinde'].includes(p) && ['creme', 'tomate', 'soja', 'curry', 'miel_mout', 'mexi'].includes(s) ? 3 : 2 });
    });
  }));

  /* 3. Woks & riz sautés */
  const WOK_P = ['poulet', 'dinde', 'boeuf', 'porc', 'crevette', 'tofu', 'oeuf'];
  const WOK_S = ['soja', 'satay', 'aigre', 'curry'];
  const WOK_V = ['brocoli', 'poivron', 'carotte', 'champi', 'chou', 'haricot_v', 'petit_pois', 'courgette'];
  WOK_P.forEach(p => WOK_S.forEach(s => WOK_V.forEach(v => {
    const base = pick(['nouille_o', 'nouille_r', 'riz'], 'w' + p + s + v), pr = P[p], sa = S[s], ve = V[v];
    const pst = p === 'oeuf' ? 'Bats les œufs et fais-les cuire en omelette fine, puis coupe-la en lanières. [3]' : pr.st;
    const pi = p === 'oeuf' ? 'oeuf:4 cacahuete:30' : pr.i;
    const nm = base === 'riz' ? `Riz sauté ${pr.a} & ${ve.l}, ${sa.p}` : `Nouilles ${base === 'nouille_r' ? 'de riz ' : ''}sautées ${pr.a} & ${ve.l}, ${sa.p}`;
    const ph = base === 'riz' ? pick(['friedrice', 'nasi', 'cantonais'], p + v) : base === 'nouille_r' ? 'padthai' : pick(['chowmein', 'yakisoba'], p + v);
    add(`wk_${p}_${s}_${v}_${base}`, nm, ph, 15, base === 'riz' ? 20 : 12, 1, ['as', 'wok', 'rapide', base === 'riz' ? 'riz' : '', s === 'soja' ? 'leger' : '', s === 'curry' ? 'epice' : ''], ['p'],
      ingJoin(base === 'riz' ? 'riz:180' : base + ':200', pi, ve.i, sa.i, 'oignon:60 huile:20'),
      [base === 'riz' ? "Cuis le riz (idéalement la veille) et laisse-le refroidir. [12]" : "Fais cuire les nouilles selon le paquet, égoutte-les. [5]", pst, `Fais sauter l'oignon et les ${ve.l} à feu vif. [${Math.min(ve.c, 5)}]`, base === 'riz' ? 'Ajoute le riz et fais-le sauter 3 minutes. [3]' : 'Ajoute les nouilles et mélange.', sa.st],
      { ess: essOf(base, pi.split(' ')[0], ve.i, sa.e), season: seasonOf([v]), ap: p === 'tofu' ? 1 : s === 'soja' || s === 'aigre' ? 3 : 2 });
  })));

  /* 4. Gratins */
  const BECH = 'lait:400 farine:30 beurre:30 emmental:80 muscade:0.5';
  const GR_P = ['jambon', 'poulet', 'hache', 'lardons', 'thon', 'saumon', 'colin', 'chevre', 'none'];
  const GR_V = ['courgette', 'brocoli', 'chou_fleur', 'epinard', 'poireau', 'champi', 'aubergine', 'courge', 'haricot_v'];
  GR_P.forEach(p => GR_V.forEach(v => ['pates', 'pdt', 'legumes'].forEach(base => {
    const pr = P[p], ve = V[v];
    const bi = base === 'pates' ? 'macaroni:200' : base === 'pdt' ? 'pdt:700' : 'riz:140';
    const vi = base === 'legumes' ? ingJoin(ve.i, ve.i) : ve.i;
    const nm = base === 'pates' ? `Gratin de pâtes ${pr ? pr.a + ' & ' : 'aux '}${ve.l}` : base === 'pdt' ? `Gratin de pommes de terre ${pr ? pr.a + ' & ' : 'aux '}${ve.l}` : `Gratin ${de(ve.l)}${pr ? ' ' + pr.a : ' au fromage'} & riz`;
    const ph = base === 'pates' ? pick(['macaroni', 'pates_four'], p + v) : base === 'pdt' ? 'gratin' : (v === 'chou_fleur' || v === 'brocoli') ? 'cauli' : 'tian';
    add(`gr_${base}_${p}_${v}`, nm, ph, 20, 35, 1, ['fr', 'four', 'gratin', 'gras', 'reconfort', 'restes', base === 'pdt' ? 'pdt' : base === 'pates' ? 'pates' : ''], ['f', 'p'],
      ingJoin(bi, pr ? pr.i : 'emmental:40', vi, BECH),
      [base === 'pates' ? "Cuis les pâtes 2 minutes de moins que sur le paquet. [8]" : base === 'pdt' ? "Coupe les pommes de terre en rondelles et cuis-les 10 minutes dans l'eau salée. [10]" : "Cuis le riz. [12]",
        pr ? pr.st : '', `${ve.st} Fais-les précuire à la poêle ou à l'eau. [${ve.c}]`,
        "Béchamel : fais fondre le beurre, ajoute la farine, puis le lait petit à petit en fouettant jusqu'à ce que ça épaississe. Ajoute la muscade et la moitié du fromage. [6]",
        'Mélange tout dans un plat à gratin et couvre du reste de fromage.', 'Enfourne à 200 °C jusqu\'à ce que ce soit bien doré. [25]'],
      { ess: essOf(base === 'legumes' ? '' : bi, pr ? pr.i : '', ve.i, 'lait'), season: seasonOf([v]) });
  })));

  /* 5. Quiches & tartes salées */
  const QU_P = ['lardons', 'jambon', 'poulet', 'thon', 'saumon', 'chevre', 'feta', 'none'];
  const QU_V = { poireau: V.poireau, epinard: V.epinard, courgette: V.courgette, brocoli: V.brocoli, tomate_c: V.tomate_c, champi: V.champi, poivron: V.poivron, courge: V.courge, oignon: { i: 'oignon:400', l: 'oignons', st: 'Émince les oignons et fais-les fondre doucement.', c: 12 } };
  QU_P.forEach(p => Object.keys(QU_V).forEach(v => {
    const pr = P[p], ve = QU_V[v], feuil = H('q' + p + v) % 3 === 0, pate = feuil ? 'pate_f:1' : 'pate_b:1';
    const nm = `${feuil ? 'Tarte feuilletée' : 'Quiche'} ${ve.l}${pr ? ' & ' + pr.N.toLowerCase() : ' & emmental'}`;
    const ph = (p === 'lardons' || p === 'jambon') ? 'quiche_l' : (feuil && (v === 'epinard' || p === 'feta')) ? 'spanako' : 'quiche';
    add(`qu_${p}_${v}`, nm, ph, 20, 35, 1, ['fr', 'four', 'tarte', 'gras', 'reconfort'], ['f', 'p'],
      ingJoin(pate, 'oeuf:3 creme_l:200 lait:100 emmental:60 salade:1', pr ? pr.i.replace(/:(\d+)/, (m, q) => ':' + Math.round(q * 0.75)) : '', ve.i),
      ['Préchauffe le four à 200 °C, étale la pâte dans un moule et pique-la à la fourchette.', pr ? pr.st : '', `${ve.st} Fais-les revenir à la poêle. [${ve.c}]`, "Bats les œufs avec la crème, le lait, le fromage, du sel et du poivre.", 'Répartis la garniture sur la pâte et verse l\'appareil.', 'Enfourne jusqu\'à ce que ce soit doré. [35]', 'Sers avec la salade.'],
      { ess: essOf(pate, pr ? pr.i : '', ve.i, 'oeuf'), season: seasonOf([v]) });
  }));

  /* 6. Pizzas */
  const PZ_P = ['jambon', 'poulet', 'thon', 'merguez', 'lardons', 'chevre', 'oeuf', 'none'];
  const PZ_V = { champi: V.champi, poivron: V.poivron, courgette: V.courgette, aubergine: V.aubergine, oignon_r: { i: 'oignon_r:150', l: 'oignons rouges' }, tomate_c: V.tomate_c, epinard: V.epinard, olive: { i: 'olive:60', l: 'olives' } };
  PZ_P.forEach(p => Object.keys(PZ_V).forEach(v => ['rouge', 'blanche'].forEach(base => {
    const pr = P[p], ve = PZ_V[v];
    if (base === 'blanche' && (v === 'olive' || p === 'thon')) return;
    const pi = p === 'oeuf' ? 'oeuf:2 jambon:80' : pr ? pr.i.replace(/:(\d+)/, (m, q) => ':' + Math.round(q * 0.6)) : '';
    const nm = `Pizza ${base === 'blanche' ? 'blanche ' : ''}${p === 'oeuf' ? 'jambon-œuf' : pr ? pr.N.toLowerCase() : 'mozzarella'} & ${ve.l}`;
    add(`pz_${p}_${v}_${base}`, nm, 'pizza', 15, 15, 1, ['it', 'four', 'pizza', 'streetfood', (p === 'lardons' || p === 'merguez' || base === 'blanche') ? 'gras' : ''], ['f'],
      ingJoin('pate_p:1 mozza:125 origan:0.5 salade:0.5', base === 'rouge' ? 'passata:150' : 'creme:100', pi, ve.i),
      ['Préchauffe le four au maximum (240 °C).', `Déroule la pâte sur la plaque et étale ${base === 'rouge' ? 'le coulis de tomate' : 'la crème'}.`, pr && p !== 'oeuf' ? pr.st.replace(/\s*\[\d+\]/, '') : '', `Ajoute les ${ve.l}${pr ? ' et la garniture' : ''}, puis la mozzarella et l'origan.${p === 'oeuf' ? " Casse les œufs dessus à mi-cuisson." : ''}`, 'Enfourne jusqu\'à ce que la pâte soit dorée. [13]', 'Sers avec la salade.'],
      { ess: essOf('pate_p mozza', base === 'rouge' ? 'passata' : 'creme', pi, ve.i) });
  })));

  /* 7. Burgers */
  const BG_P = { steak: { i: 'steak_h:2', n: 'Burger classique', st: 'Fais cuire les steaks à la poêle bien chaude, 3 min par face. [6]' }, poulet: { i: 'poulet:250 chapelure:40 oeuf:1 farine:15 huile:20', n: 'Burger poulet croustillant', st: "Passe le poulet en morceaux aplatis dans la farine, l'œuf puis la chapelure, et fais-le dorer. [8]" }, pois_ch: { i: 'pois_ch:400 farine:20 cumin:1', n: 'Burger végétarien aux pois chiches', st: 'Écrase les pois chiches avec la farine et le cumin, forme 2 galettes et fais-les dorer. [8]', veg: 1 }, poisson: { i: 'poisson_pane:4', n: 'Burger au poisson pané', st: 'Fais dorer le poisson pané à la poêle. [8]' }, dinde: { i: 'dinde:250', n: 'Burger à la dinde grillée', st: 'Fais griller les escalopes de dinde. [6]' }, chevre: { i: 'chevre:180 aubergine:200', n: 'Burger chèvre & aubergine grillée', st: "Fais griller les rondelles d'aubergine, ajoute le chèvre dessus en fin de cuisson. [8]", veg: 1 } };
  const BG_T = { bbq: { i: 'cheddar:60 bbq:40', l: 'cheddar-barbecue' }, classic: { i: 'cheddar:60 ketchup:30 moutarde:10', l: 'cheddar, ketchup & moutarde' }, chevre: { i: 'chevre:90 miel:15', l: 'chèvre-miel' }, bacon: { i: 'cheddar:60 bacon:80', l: 'cheddar & bacon' }, yaourt: { i: 'yaourt:80 persil:0.5 citron:0.3', l: 'sauce yaourt aux herbes' }, oignon: { i: 'oignon:200 emmental:60', l: 'oignons fondants & emmental' } };
  const BG_S = { frites: 'frites', patate_d: 'patate_d', sautees: 'sautees', salade: null };
  Object.keys(BG_P).forEach(p => Object.keys(BG_T).forEach(t => Object.keys(BG_S).forEach(sd => {
    if (p === 'chevre' && t === 'chevre') return;
    const pr = BG_P[p], tp = BG_T[t], side = BG_S[sd];
    const si = side ? B[side].i : 'salade:1 carotte:200';
    add(`bg_${p}_${t}_${sd}`, `${pr.n}, ${tp.l} & ${side ? B[side].l : 'crudités'}`, pr.veg ? 'vburger' : 'burger', 15, 25, p === 'poulet' ? 2 : 1, ['us', 'burger', 'streetfood', sd === 'salade' && t === 'yaourt' ? 'leger' : 'gras', pr.veg ? 'legumineuse' : ''], ['p', side ? B[side].eq : ''],
      ingJoin('pain_b:2 salade:0.3 tomate:150', pr.i, tp.i, si),
      [side ? B[side].st : 'Râpe les carottes et lave la salade.', pr.st, t === 'oignon' ? 'Fais fondre les oignons émincés à la poêle. [10]' : '', 'Fais toaster les pains coupés en deux. [2]', `Monte les burgers : pain, salade, tomate, ${pr.n.includes('végétarien') ? 'galette' : 'garniture'}, ${tp.l}, pain.`],
      { ess: essOf('pain_b', pr.i.split(' ')[0], tp.i.split(' ')[0]), ap: pr.veg || p === 'chevre' ? 1 : (p === 'steak' || p === 'poulet') && sd !== 'patate_d' ? 3 : 2 });
  })));

  /* 8. Wraps, quesadillas & tacos */
  const WR_P = ['poulet', 'hache', 'dinde', 'crevette', 'thon', 'saumon', 'oeuf', 'nuggets'];
  P.nuggets = { i: 'nuggets:300', N: 'Poulet croustillant', a: 'au poulet croustillant', k: 'vol', st: 'Fais cuire les nuggets au four ou à la poêle. [12]' };
  const WR_S = { yaourt: { i: 'yaourt:100 citron:0.3 ail:1', l: 'sauce yaourt' }, salsa: { i: 'tomate:200 oignon_r:40 citron_v:1', l: 'salsa tomate' }, bbq: { i: 'bbq:60', l: 'sauce barbecue' }, guaca: { i: 'avocat:1 citron_v:1', l: 'guacamole' }, curry: { i: 'yaourt:100 curry_e:1', l: 'sauce yaourt-curry' } };
  const WR_C = { salade: { i: 'salade:0.5 tomate:150', l: 'salade-tomate' }, carotte: { i: 'carotte:200', l: 'carottes râpées' }, concombre: { i: 'concombre:1', l: 'concombre' }, mais: { i: 'mais:140 poivron:100', l: 'maïs & poivron' }, chou: { i: 'chou:0.25', l: 'chou croquant' }, poivron: { i: 'poivron:250', l: 'poivrons grillés' } };
  WR_P.forEach(p => Object.keys(WR_S).forEach(s => Object.keys(WR_C).forEach(c => {
    const f = pick(['wrap', 'quesadilla', 'tacos'], 'f' + p + s + c), pr = P[p], sa = WR_S[s], cr = WR_C[c];
    const nm = `${f === 'wrap' ? 'Wraps' : f === 'quesadilla' ? 'Quesadillas' : 'Tacos'} ${pr.a}, ${sa.l} & ${cr.l}`;
    add(`wr_${p}_${s}_${c}`, nm, f === 'wrap' ? 'wrap' : f === 'quesadilla' ? 'quesadilla' : 'taco', 15, f === 'quesadilla' ? 12 : 8, 1, [s === 'salsa' || s === 'guaca' || f !== 'wrap' ? 'mx' : 'me', 'wrap', 'streetfood', 'rapide', f === 'quesadilla' ? 'gras' : 'leger'], ['p'],
      ingJoin(f === 'tacos' ? 'tortilla:6' : 'tortilla:4', f === 'quesadilla' ? 'cheddar:80' : '', pr.i, sa.i, cr.i, p === 'hache' || p === 'haricot_r' ? 'cumin:1 paprika:1' : ''),
      [pr.st, `Prépare la ${sa.l}${s === 'guaca' ? " : écrase l'avocat avec le citron vert" : s === 'salsa' ? ' : coupe tomate et oignon en petits dés, ajoute le citron vert' : ''}.`, cr.l === 'poivrons grillés' ? 'Fais griller les poivrons en lanières. [7]' : `Prépare les crudités (${cr.l}).`,
        f === 'quesadilla' ? 'Garnis une moitié de chaque tortilla de fromage et de garniture, replie et fais dorer à la poêle, 2 min par face. [4]' : f === 'tacos' ? 'Chauffe les tortillas à la poêle, garnis-les et plie-les. [2]' : 'Garnis les tortillas et roule-les bien serré.'],
      { ess: essOf('tortilla', pr.i, sa.i.split(' ')[0], cr.i.split(' ')[0]), ap: ['poulet', 'hache', 'nuggets'].includes(p) ? 3 : 2 });
  })));

  /* 9. Sandwichs chauds & pitas */
  const SW_P = ['poulet', 'hache', 'dinde', 'pois_ch', 'saumon', 'thon', 'jambon', 'oeuf', 'chevre', 'feta', 'merguez'];
  const SW_S = { yaourt: { i: 'yaourt:100 ail:1 menthe:0.5', l: 'sauce yaourt' }, pesto: { i: 'pesto:40', l: 'pesto' }, mayo: { i: 'mayo:40 moutarde:10', l: 'mayo-moutarde' } };
  const SW_C = { tomate: 'tomate:200 salade:0.5', concombre: 'concombre:1 oignon_r:40', carotte: 'carotte:200', poivron: 'poivron:200', chou: 'chou:0.25' };
  const SW_L = { tomate: 'tomate & salade', concombre: 'concombre & oignon rouge', carotte: 'carottes râpées', poivron: 'poivrons', chou: 'chou croquant' };
  SW_P.forEach(p => Object.keys(SW_S).forEach(s => Object.keys(SW_C).forEach(c => {
    const pr = P[p], sa = SW_S[s], pain = pick(['pita', 'pita', 'baguette'], 's' + p + s + c), side = pick(['frites', 'salade', 'fruit'], 'sd' + p + s + c);
    const pi = p === 'pois_ch' ? 'pois_ch:400 farine:20 cumin:1' : pr.i;
    const nm = `${pain === 'pita' ? 'Pitas' : 'Sandwichs chauds'} ${p === 'pois_ch' ? 'aux falafels' : pr.a}, ${sa.l} & ${SW_L[c]}${side === 'frites' ? ', frites au four' : side === 'fruit' ? ' & fruit' : ''}`;
    const ph = pain === 'pita' ? (p === 'pois_ch' ? 'falafel' : pick(['gyros', 'shawarma'], p + c)) : (p === 'thon' ? 'panbagnat' : p === 'jambon' ? 'panini' : 'banhmi');
    add(`sw_${p}_${s}_${c}`, nm, ph, 15, side === 'frites' ? 25 : 10, 1, [pain === 'pita' ? 'me' : 'fr', 'sandwich', 'streetfood', side === 'frites' ? 'gras' : 'rapide'], ['p', side === 'frites' ? 'f' : ''],
      ingJoin(pain === 'pita' ? 'pita:4' : 'baguette:1', pi, sa.i, SW_C[c], side === 'frites' ? 'frites:400' : side === 'salade' ? 'salade:0.5' : 'pomme:300'),
      [side === 'frites' ? 'Enfourne les frites. [25]' : '', p === 'pois_ch' ? 'Écrase les pois chiches avec la farine et le cumin, forme des boulettes et fais-les dorer à la poêle. [8]' : pr.st, `Prépare la ${sa.l} et les crudités.`, `${pain === 'pita' ? 'Réchauffe les pitas et ouvre-les' : 'Coupe la baguette en tronçons, ouvre-les et passe-les 3 min au four'}, puis garnis-les.`],
      { ess: essOf(pain === 'pita' ? 'pita' : 'baguette', pi.split(' ')[0], sa.i.split(' ')[0]) });
  })));

  /* 10. Croques */
  const CR_F = { jambon: { i: 'jambon:120 emmental:80', l: 'jambon-emmental' }, poulet: { i: 'poulet:200 cheddar:80', l: 'poulet-cheddar' }, thon: { i: 'thon:140 emmental:80', l: 'thon-emmental' }, chevre: { i: 'chevre:180 miel:15', l: 'chèvre-miel' }, mozza: { i: 'tomate:200 mozza:125 pesto:30', l: 'tomate-mozzarella' }, madame: { i: 'jambon:120 emmental:80 oeuf:2', l: 'madame (jambon, fromage, œuf)' } };
  const CR_S = { salade: { i: 'salade:1', l: 'salade verte' }, soupe: { i: 'tomate_cc:400 oignon:60 bouillon:1', l: 'soupe de tomates' }, crudites: { i: 'carotte:200 concombre:0.5', l: 'crudités' }, frites: { i: 'frites:400', l: 'frites au four' } };
  Object.keys(CR_F).forEach(f => Object.keys(CR_S).forEach(sd => {
    add(`cr_${f}_${sd}`, `Croque ${CR_F[f].l} & ${CR_S[sd].l}`, 'croque', 10, sd === 'soupe' ? 20 : 15, 1, ['fr', 'four', 'sandwich', 'rapide', sd === 'frites' ? 'gras' : ''], ['f'],
      ingJoin('pain_mie:8 beurre:20', CR_F[f].i, CR_S[sd].i),
      ['Préchauffe le four à 200 °C.', sd === 'soupe' ? "Fais revenir l'oignon, ajoute les tomates, le bouillon et 20 cl d'eau, puis mixe ou écrase. [15]" : sd === 'frites' ? 'Enfourne les frites. [25]' : `Prépare la ${CR_S[sd].l}.`, `Beurre le pain, garnis de ${CR_F[f].l}${f === 'madame' ? ' (les œufs se cuisent au plat à part et se posent dessus)' : ''}.`, 'Enfourne jusqu\'à ce que ce soit doré. [12]'],
      { ess: essOf('pain_mie', CR_F[f].i) });
  }));

  /* 11. Veloutés & soupes complètes */
  const VE = {
    carotte: { i: 'carotte:600', l: 'carottes', ph: 's_carotte', s: null }, courgette: { i: 'courgette:700', l: 'courgettes', ph: 's_vert', s: ETE }, courge: { i: 'courge:900', l: 'butternut', ph: 's_potiron', s: [9, 10, 11, 12, 1, 2] },
    poireau: { i: 'poireau:500 pdt:300', l: 'poireaux & pommes de terre', ph: 's_poireau', s: HIVER }, brocoli: { i: 'brocoli:600 pdt:200', l: 'brocoli', ph: 's_vert', s: HIVER }, chou_fleur: { i: 'chou_fleur:1 pdt:200', l: 'chou-fleur', ph: 's_poireau', s: HIVER },
    petit_pois: { i: 'petit_pois:500', l: 'petits pois', ph: 's_vert' }, champi: { i: 'champi:500 pdt:200', l: 'champignons', ph: 's_champi' }, tomate: { i: 'tomate_cc:800', l: 'tomates', ph: 's_tomate' },
    patate_d: { i: 'patate_d:700', l: 'patate douce', ph: 's_potiron' }, epinard: { i: 'epinard_s:500 pdt:300', l: 'épinards', ph: 's_vert' }, lentille: { i: 'lentille_c:200 carotte:200', l: 'lentilles corail & carottes', ph: 's_lentille' }
  };
  const VE_F = { creme: { i: 'creme_l:100', l: 'à la crème' }, coco: { i: 'lait_coco:200 curry_e:1', l: 'coco-curry' }, cumin: { i: 'cumin:1 huile_o:15', l: 'au cumin', leg: 1 } };
  const VE_T = { pain: { i: 'baguette:1 emmental:80', l: 'tartines gratinées', st: "Fais gratiner des tranches de pain couvertes d'emmental au four. [6]" }, oeuf: { i: 'oeuf:4 pain_c:4', l: 'œufs mollets & pain', st: "Fais cuire les œufs 6 min dans l'eau bouillante, refroidis-les et écale-les. [6]" }, lardons: { i: 'lardons:120 baguette:0.5', l: 'lardons & croûtons', st: 'Fais dorer les lardons et des petits cubes de pain. [6]' }, chevre: { i: 'chevre:150 baguette:1', l: 'tartines au chèvre', st: 'Fais griller des tartines couvertes de chèvre. [6]' } };
  Object.keys(VE).forEach(v => Object.keys(VE_F).forEach(f => Object.keys(VE_T).forEach(t => {
    const ve = VE[v], fi = VE_F[f], tp = VE_T[t];
    add(`ve_${v}_${f}_${t}`, `Velouté ${de(ve.l)} ${fi.l}, ${tp.l}`, ve.ph, 10, 30, 1, [f === 'coco' ? 'in' : 'fr', 'soupe', fi.leg || f === 'coco' ? 'leger' : '', 'restes', 'legumes'], ['p'],
      ingJoin(ve.i, fi.i, tp.i, 'oignon:80 bouillon:1 huile:10'),
      ["Fais revenir l'oignon émincé dans un filet d'huile. [3]", `Ajoute les ${ve.l} coupés en morceaux, le cube de bouillon et de l'eau juste à hauteur. [22]`, `Mixe, ou écrase au presse-purée, puis ajoute ${f === 'creme' ? 'la crème' : f === 'coco' ? 'le lait de coco et le curry' : "le cumin et l'huile d'olive"}.`, tp.st],
      { ess: essOf(ve.i.split(' ')[0], fi.i.split(' ')[0], tp.i.split(' ')[0]), season: ve.s || null });
  })));
  // Soupes-repas aux nouilles
  const SN_P = ['poulet', 'boeuf', 'crevette', 'tofu', 'porc', 'oeuf'];
  const SN_B = { soja: { i: 'bouillon:2 soja_s:30 gingembre:10', l: 'bouillon soja-gingembre', ph: 'ramen' }, miso: { i: 'bouillon:1 miso:40', l: 'bouillon miso', ph: 'miso' }, coco: { i: 'lait_coco:400 curry_p:20 bouillon:1', l: 'bouillon coco-curry', ph: 'laksa' }, clair: { i: 'bouillon:2 citron_v:1 coriandre:0.5', l: 'bouillon citronné', ph: 'pho' } };
  const SN_V = ['champi', 'carotte', 'epinard', 'chou', 'brocoli', 'poireau'];
  SN_P.forEach(p => Object.keys(SN_B).forEach(b => SN_V.forEach(v => {
    const pr = P[p], br = SN_B[b], ve = V[v], nd = pick(['nouille_o', 'nouille_r'], p + b + v);
    add(`sn_${p}_${b}_${v}`, `Soupe de nouilles ${pr.a}, ${ve.l} & ${br.l}`, p === 'poulet' && b === 'clair' ? 'chickensoup' : br.ph, 15, 20, 1, ['as', 'soupe', b === 'coco' ? 'epice' : 'leger'], ['p'],
      ingJoin(nd + ':150', pr.i, ve.i, br.i),
      [`Porte 1,2 L d'eau à frémissement avec ${br.l.replace('bouillon ', 'les ingrédients du bouillon ')}. [5]`, p === 'oeuf' ? "Fais cuire les œufs 6 min, refroidis-les et écale-les. [6]" : pr.st, `${ve.st} Ajoute-les au bouillon. [${Math.min(ve.c, 6)}]`, 'Ajoute les nouilles et laisse cuire selon le paquet. [4]', `Sers dans de grands bols avec ${p === 'oeuf' ? 'les œufs coupés en deux' : 'la garniture'}.`],
      { ess: essOf(nd, pr.i, ve.i, br.i.split(' ')[0]), season: seasonOf([v]) });
  })));

  /* 12. Salades composées */
  const SA_B = { pdt: { i: 'pdt:500', l: 'pommes de terre', st: "Cuis les pommes de terre dans l'eau salée, puis coupe-les. [20]" }, riz: { i: 'riz:140', l: 'riz', st: 'Cuis le riz et rince-le à l\'eau froide. [12]' }, pates: { i: 'fusilli:160', l: 'pâtes', st: "Cuis les pâtes et rince-les à l'eau froide. [11]" }, quinoa: { i: 'quinoa:140', l: 'quinoa', st: 'Cuis le quinoa et laisse-le refroidir. [15]' }, boulgour: { i: 'boulgour:140', l: 'boulgour', st: "Fais gonfler le boulgour dans l'eau bouillante. [12]" }, lentilles: { i: 'lentille_v:160', l: 'lentilles', st: "Cuis les lentilles dans l'eau non salée, puis refroidis-les. [20]" }, verte: { i: 'salade:1 baguette:1', l: 'verdure', st: 'Lave et essore la salade.' }, semoule: { i: 'semoule:140', l: 'semoule', st: "Fais gonfler la semoule dans l'eau bouillante, puis égrène-la. [5]" } };
  const SA_P = { poulet: P.poulet, thon: P.thon, saumon: P.saumon, oeuf: P.oeuf, feta: P.feta, chevre: P.chevre, mozza: { i: 'mozza:250', N: 'Mozzarella', a: 'à la mozzarella', k: 'fro', st: 'Coupe la mozzarella en dés.' }, pois_ch: P.pois_ch, jambon: P.jambon, crevette: P.crevette, surimi: { i: 'surimi:250', N: 'Surimi', a: 'au surimi', k: 'po', st: 'Coupe le surimi en tronçons.' } };
  const SA_C = { tc: { i: 'tomate:300 concombre:0.5', l: 'tomates & concombre', s: ETE }, mp: { i: 'mais:140 poivron:150', l: 'maïs & poivron' }, ca: { i: 'carotte:250', l: 'carottes râpées' }, av: { i: 'avocat:1 tomate_c:150', l: 'avocat & tomates cerises' }, hv: { i: 'haricot_v_s:250', l: 'haricots verts' } };
  const SA_D = { vin: { i: 'huile:30 vinaigre:15 moutarde:5', l: 'vinaigrette moutardée' }, cit: { i: 'citron:1 huile_o:30', l: 'citron & huile d\'olive' }, yao: { i: 'yaourt:100 citron:0.3', l: 'sauce yaourt' }, soj: { i: 'soja_s:20 sesame:5 huile:15', l: 'sauce soja-sésame' } };
  Object.keys(SA_B).forEach(b => Object.keys(SA_P).forEach(p => {
    if (b === 'lentilles' && SA_P[p].k === 'leg') return;
    if (p === 'pois_ch' && !['boulgour', 'semoule', 'quinoa', 'verte'].includes(b)) return;
    choose(Object.keys(SA_C), 3, 'sc' + b + p).forEach(c => {
      const ba = SA_B[b], pr = SA_P[p], cr = SA_C[c];
      const d = pick((b === 'riz' || b === 'quinoa' || p === 'tofu') ? ['soj', 'cit', 'yao'] : ['vin', 'cit', 'yao'], b + p + c), dr = SA_D[d];
      const nm = b === 'verte' ? `Salade composée ${pr.a}, ${cr.l} & pain` : `Salade de ${ba.l} ${pr.a}, ${cr.l}`;
      let ph = b === 'pdt' ? 'potsalad' : b === 'pates' ? 'pastasalad' : (b === 'boulgour' || b === 'semoule') ? 'taboule' : 'buddha';
      if ((b === 'riz' || b === 'quinoa') && ['saumon', 'thon', 'crevette', 'tofu'].includes(p)) ph = 'poke';
      if (b === 'verte') ph = p === 'feta' ? 'greek' : p === 'mozza' ? 'caprese' : (p === 'thon' || p === 'oeuf') ? 'nicoise' : p === 'poulet' ? 'cesar' : 'cobb';
      add(`sa_${b}_${p}_${c}`, nm, ph, 15, b === 'verte' ? 8 : 15, 1, [(b === 'boulgour' || b === 'semoule') ? 'me' : d === 'soj' ? 'as' : 'fr', 'salade', 'leger', b === 'verte' ? 'rapide' : 'restes'], ['p'],
        ingJoin(ba.i, pr.i, cr.i, dr.i),
        [ba.st, pr.st, `Prépare les légumes : ${cr.l}.`, `Mélange le tout avec la ${dr.l}.`],
        { ess: essOf(ba.i.split(' ')[0], pr.i, cr.i.split(' ')[0]), season: cr.s || null, ap: ['pdt', 'pates', 'riz', 'verte'].includes(b) && ['poulet', 'thon', 'oeuf', 'jambon', 'mozza', 'surimi'].includes(p) ? 3 : 2 });
    });
  }));

  /* 13. Currys du monde */
  const CU_S = { korma: { i: 'yaourt:100 creme_l:100 amande:30 garam:2', l: 'korma', ph: 'korma', cu: 'in', e: 'garam' }, vert: { i: 'lait_coco:400 curry_p:30', l: 'vert thaï', ph: 'curry_vert', cu: 'as', e: 'curry_p' }, massaman: { i: 'lait_coco:400 curry_p:30 beurre_c:40 pdt:300', l: 'massaman', ph: 'massaman', cu: 'as', e: 'beurre_c' }, jaune: { i: 'lait_coco:400 curry_e:3 tomate_cc:200', l: 'jaune', ph: 'chole', cu: 'in', e: 'curry_e' }, butter: { i: 'beurre:20 tomate_cc:400 creme_l:100 garam:2', l: 'butter', ph: 'butter', cu: 'in', e: 'garam', g: 1 } };
  const CU_P = ['poulet', 'dinde', 'boeuf', 'crevette', 'colin', 'tofu', 'pois_ch'];
  const CU_V = ['epinard', 'courgette', 'poivron', 'haricot_v', 'chou_fleur', 'carotte', 'brocoli', 'aubergine', 'petit_pois', 'courge'];
  Object.keys(CU_S).forEach(s => CU_P.forEach(p => choose(CU_V, 3, 'cu' + s + p).forEach(v => {
    const sa = CU_S[s], pr = P[p], ve = V[v], b = pick(['basmati', 'riz', 'pita'], s + p + v);
    const nm = s === 'butter' ? `Curry butter ${pr.a}, ${ve.l} & ${B[b].l}` : `Curry ${sa.l} ${pr.a} & ${ve.l}, ${B[b].l}`;
    add(`cu_${s}_${p}_${v}`, nm, sa.ph, 15, 25, 1, [sa.cu, 'curry', 'epice', 'restes', b === 'pita' ? '' : 'riz', sa.g ? 'gras' : ''], ['p'],
      ingJoin(B[b].i, pr.i, ve.i, sa.i, 'oignon:80 ail:2 gingembre:10 huile:15'),
      [bst(b), "Fais revenir l'oignon, l'ail et le gingembre hachés. [4]", pr.st, `Ajoute les ${ve.l} et les ingrédients de la sauce (${sa.l}), laisse mijoter à couvert. [15]`, 'Goûte, rectifie le sel et sers.'],
      { ess: essOf(pr.i, ve.i, sa.e), season: seasonOf([v]), ap: p === 'poulet' && (s === 'korma' || s === 'butter') ? 3 : p === 'tofu' ? 1 : 2 });
  })));

  /* 14. Mijotés */
  const MJ_P = { poulet: { i: 'cuisse:800', N: 'Poulet', d: 'de poulet', c: 45 }, boeuf: { i: 'boeuf_b:600', N: 'Bœuf', d: 'de bœuf', c: 120 }, porc: { i: 'porc_f:600', N: 'Porc', d: 'de porc', c: 60 }, dinde: { i: 'dinde:500', N: 'Dinde', d: 'de dinde', c: 35 }, saucisse: { i: 'saucisse:500', N: 'Saucisses', d: 'de saucisses', c: 35, g: 1 }, merguez: { i: 'merguez:400', N: 'Merguez', d: 'de merguez', c: 30, g: 1 }, pois_ch: { i: 'pois_ch:800', N: 'Pois chiches', d: 'de pois chiches', c: 30, v: 1 }, lentille: { i: 'lentille_v:250', N: 'Lentilles', d: 'de lentilles', c: 35, v: 1 }, haricot_b: { i: 'haricot_b:800', N: 'Haricots blancs', d: 'de haricots blancs', c: 30, v: 1 }, haricot_r: { i: 'haricot_r:800', N: 'Haricots rouges', d: 'de haricots rouges', c: 30, v: 1 } };
  const MJ_S = {
    provencale: { i: 'tomate_cc:400 herbes_p:1 ail:2 olive:40 poivron:150', a: 'à la provençale', ph: 'marengo', b: ['semoule', 'riz', 'pdt', 'polenta'], e: 'tomate_cc', cu: 'fr' },
    moutarde: { i: 'moutarde:30 creme:100 champi:250 bouillon:1', a: 'à la moutarde', ph: 'stew', b: ['puree', 'riz', 'tagl'], e: 'moutarde', cu: 'fr', g: 1 },
    paprika: { i: 'paprika:3 tomate_cc:400 poivron:150 bouillon:1', a: 'au paprika façon goulash', ph: 'goulash', b: ['pdt', 'tagl', 'riz'], e: 'paprika', cu: 'me' },
    carottes: { i: 'carotte:500 bouillon:1 bouquet:1', a: 'aux carottes', ph: 'stew', b: ['pdt', 'puree', 'riz'], e: 'carotte', cu: 'fr' },
    chasseur: { i: 'champi:250 tomate_cc:200 vin_b:100 bouillon:1', a: 'chasseur', ph: 'coqauvin', b: ['pdt', 'tagl', 'riz'], e: 'champi', cu: 'fr' },
    basquaise: { i: 'poivron:400 tomate_cc:400 piment_p:0.5 ail:2', a: 'basquaise', ph: 'basquaise', b: ['riz', 'pdt'], e: 'poivron', cu: 'fr' },
    tajine: { i: 'ras:2 citron:1 olive:50 carotte:300 courgette:300', a: 'façon tajine', ph: 'tajine', b: ['semoule'], e: 'ras', cu: 'me' },
    chili: { i: 'tomate_cc:400 haricot_r:400 cumin:1 paprika:1 piment_p:0.5 poivron:150', a: 'façon chili', ph: 'chili', b: ['riz', 'patate_d'], e: 'haricot_r', cu: 'mx' },
    curry: { i: 'lait_coco:400 curry_e:3 carotte:200', a: 'au curry', ph: 'japcurry', b: ['riz', 'basmati'], e: 'lait_coco', cu: 'in' },
    creme: { i: 'creme:150 champi:250 bouillon:1', a: 'à la crème & aux champignons', ph: 'stroganoff', b: ['riz', 'tagl', 'puree'], e: 'creme', cu: 'fr', g: 1 }
  };
  Object.keys(MJ_P).forEach(p => Object.keys(MJ_S).forEach(s => {
    const pr = MJ_P[p], sa = MJ_S[s];
    if (s === 'chili' && p === 'haricot_r') return;
    const bases = choose(sa.b, Math.min(2, sa.b.length), 'mj' + p + s);
    bases.forEach(b => {
      const nm = pr.v ? `Mijoté ${pr.d} ${sa.a} & ${B[b].l}` : `${p === 'poulet' || p === 'saucisse' || p === 'merguez' ? pr.N : 'Sauté ' + pr.d} ${sa.a} & ${B[b].l}`;
      add(`mj_${p}_${s}_${b}`, nm, p === 'boeuf' && s === 'carottes' ? 'bourguignon' : p === 'saucisse' && s === 'carottes' ? 'petitsale' : p === 'haricot_b' ? 'cassoulet' : sa.ph, 20, pr.c, 1, [sa.cu, 'mijote', 'reconfort', 'restes', pr.v ? 'legumineuse' : '', sa.g || pr.g ? 'gras' : '', s === 'chili' || s === 'curry' ? 'epice' : ''], ['p', B[b].eq],
        ingJoin(B[b].i, pr.i, sa.i, 'oignon:100 huile:15'),
        [`Dans une cocotte, fais dorer ${pr.v ? "l'oignon émincé" : 'la viande en morceaux avec l\'oignon émincé'} dans l'huile. [8]`, `Ajoute les ingrédients de la sauce (${sa.a}) et un verre d'eau.`, `Couvre et laisse mijoter à feu doux en remuant de temps en temps. [${pr.c}]`, bst(b), 'Sers bien chaud : encore meilleur réchauffé le lendemain.'],
        { ess: essOf(pr.i, sa.e, B[b].i.split(' ')[0]) });
    });
  }));

  /* 15. Plaques au four */
  const FO_P = { cuisse: { i: 'cuisse:800', N: 'Cuisses de poulet', c: 40, ph: 'roastchicken' }, poulet: { i: 'poulet:300', N: 'Poulet', c: 25, ph: 'roastchicken' }, saumon: { i: 'saumon:250', N: 'Saumon', c: 15, ph: 'papillote' }, colin: { i: 'colin:400', N: 'Colin', c: 18, ph: 'papillote' }, saucisse: { i: 'saucisse:400', N: 'Saucisses', c: 30, ph: 'bangers', g: 1 }, porc: { i: 'porc_f:400', N: 'Porc', c: 35, ph: 'souvlaki' }, merguez: { i: 'merguez:400', N: 'Merguez', c: 25, ph: 'bangers', g: 1 }, dinde: { i: 'dinde:300', N: 'Dinde', c: 25, ph: 'roastchicken' } };
  const FO_M = { citron: { i: 'citron:1 herbes_p:1 huile_o:20', a: 'citron & herbes' }, paprika: { i: 'paprika:2 ail:2 huile:20', a: 'paprika & ail' }, miel: { i: 'miel:20 moutarde:20 huile:10', a: 'miel-moutarde' }, tandoori: { i: 'yaourt:100 curry_e:2', a: 'façon tandoori' }, soja: { i: 'soja_s:30 miel:20 huile:10', a: 'soja-miel' }, bbq: { i: 'bbq:60 huile:10', a: 'barbecue' }, provence: { i: 'herbes_p:1 ail:2 tomate_c:250 huile_o:20', a: 'à la provençale' } };
  const FO_V = ['courgette', 'poivron', 'carotte', 'brocoli', 'chou_fleur', 'courge', 'aubergine', 'tomate_c', 'haricot_v'];
  const FO_B = ['pdt', 'patate_d', 'riz', 'semoule', 'quinoa'];
  Object.keys(FO_P).forEach(p => Object.keys(FO_M).forEach(m => choose(FO_V, 4, 'fo' + p + m).forEach(v => {
    const pr = FO_P[p], ma = FO_M[m], ve = V[v], b = pick(FO_B, p + m + v);
    const roast = b === 'pdt' || b === 'patate_d';
    add(`fo_${p}_${m}_${v}`, `${pr.N} ${ma.a} au four, ${ve.l} & ${roast ? (b === 'pdt' ? 'pommes de terre rôties' : 'patates douces rôties') : B[b].l}`, pr.ph, 15, Math.max(pr.c, 30), 1, ['fr', 'four', pr.g ? 'gras' : 'leger', m === 'tandoori' ? 'epice' : ''], ['f', roast ? '' : 'p'],
      ingJoin(roast ? (b === 'pdt' ? 'pdt:600 huile:15' : 'patate_d:600 huile:15') : B[b].i, pr.i, ve.i, ma.i),
      ['Préchauffe le four à 210 °C.', `Mélange ${p === 'pois_ch' ? 'les pois chiches égouttés' : p === 'tofu' ? 'le tofu en cubes' : 'la viande ou le poisson'} avec la marinade (${ma.a}).`, `Étale ${roast ? 'les ' + (b === 'pdt' ? 'pommes de terre' : 'patates douces') + ' en cubes et ' : ''}les ${ve.l} sur la plaque avec un filet d'huile. ${roast ? 'Enfourne 15 minutes. [15]' : ''}`, `Ajoute ${pr.N.toLowerCase()} sur la plaque et enfourne. [${pr.c}]`, roast ? 'Sers dès que tout est doré.' : bst(b)],
      { ess: essOf(pr.i, ve.i, roast ? (b === 'pdt' ? 'pdt' : 'patate_d') : B[b].i), season: seasonOf([v]) });
  })));

  /* 16. Œufs */
  const OE_F = { omelette: { i: 'oeuf:5 beurre:10', n: 'Omelette', ph: 'omelette', st: "Bats les œufs, verse-les dans la poêle beurrée chaude et ramène les bords vers le centre. [4]" }, frittata: { i: 'oeuf:6 huile_o:15', n: 'Frittata', ph: 'frittata', st: 'Verse les œufs battus sur les légumes, couvre et laisse prendre à feu doux. [10]' }, brouilles: { i: 'oeuf:5 beurre:15', n: 'Œufs brouillés', ph: 'scrambled', st: 'Verse les œufs battus à feu doux et remue sans arrêt jusqu\'à ce qu\'ils soient crémeux. [4]' }, tomate: { i: 'oeuf:4 tomate_cc:400 cumin:1', n: 'Œufs pochés à la tomate', ph: 'chakchouka', st: 'Ajoute les tomates et le cumin, laisse réduire, puis casse les œufs dessus, couvre. [12]' }, plat: { i: 'oeuf:4 huile:10', n: 'Œufs au plat', ph: 'friedegg', st: 'Fais cuire les œufs au plat à côté des légumes. [4]' } };
  const OE_V = { champi: V.champi, courgette: V.courgette, epinard: V.epinard, poivron: V.poivron, tomate_c: V.tomate_c, poireau: V.poireau, pdt: { i: 'pdt:400', l: 'pommes de terre', st: 'Coupe les pommes de terre en petits dés.', c: 15 }, petit_pois: V.petit_pois, brocoli: V.brocoli, oignon: { i: 'oignon:250', l: 'oignons', st: 'Émince les oignons.', c: 8 } };
  const OE_A = { emmental: { i: 'emmental:60', l: 'emmental' }, chevre: { i: 'chevre:100', l: 'chèvre' }, feta: { i: 'feta:100', l: 'feta' }, jambon: { i: 'jambon:120', l: 'jambon' }, lardons: { i: 'lardons:100', l: 'lardons' }, none: null };
  const OE_S = { salade: { i: 'salade:0.5 baguette:0.5', l: 'salade & pain' }, sautees: { i: 'pdt:400 huile:15', l: 'pommes de terre sautées' }, pain: { i: 'pain_c:4', l: 'pain complet' } };
  Object.keys(OE_F).forEach(f => Object.keys(OE_V).forEach(v => choose(Object.keys(OE_A), 4, 'oe' + f + v).forEach(a => {
    const fo = OE_F[f], ve = OE_V[v], ad = OE_A[a], sd = v === 'pdt' ? 'pain' : pick(Object.keys(OE_S), f + v + a);
    if (f === 'tomate' && (v === 'tomate_c' || v === 'pdt')) return;
    add(`oe_${f}_${v}_${a}`, `${fo.n} ${ve.l}${ad ? ' & ' + ad.l : ''}, ${OE_S[sd].l}`, v === 'pdt' && f === 'frittata' ? '4/49/Tortilla_de_patata_-_San_Sebastián.jpg' : fo.ph, 10, Math.max(ve.c, 6) + (sd === 'sautees' ? 15 : 8), 1, [f === 'frittata' ? 'it' : f === 'tomate' ? 'me' : 'fr', 'oeuf', 'rapide', a === 'lardons' ? 'gras' : 'leger'], ['p'],
      ingJoin(fo.i, ve.i, ad ? ad.i : '', OE_S[sd].i),
      [sd === 'sautees' ? "Fais dorer les pommes de terre en dés dans l'huile. [15]" : '', `${ve.st} Fais-les revenir à la poêle. [${ve.c}]`, ad ? `Ajoute ${a === 'lardons' ? 'les lardons' : a === 'jambon' ? 'le jambon en lanières' : 'le fromage'}.` : '', fo.st, `Sers avec ${OE_S[sd].l}.`],
      { ess: essOf('oeuf', ve.i, ad ? ad.i : ''), season: seasonOf([v]) });
  })));

  /* 17. Plats « viande ou poisson + accompagnement » */
  const CL_P = { steak_h: { i: 'steak_h:2', N: 'Steak haché', k: 'vi', st: 'Fais cuire les steaks à la poêle bien chaude, 3 min par face. [6]', ph: 'steakfrites' }, dinde: { i: 'dinde:300', N: 'Escalope de dinde', k: 'vol', st: 'Fais dorer les escalopes à la poêle, 3 min par face. [6]', ph: 'roastchicken' }, poulet: { i: 'poulet:300', N: 'Blanc de poulet', k: 'vol', st: 'Fais dorer le poulet à la poêle à feu moyen. [10]', ph: 'roastchicken' }, saucisse: { i: 'saucisse:400', N: 'Saucisses', k: 'vi', st: 'Fais dorer les saucisses à la poêle en les retournant. [15]', ph: 'bangers', g: 1 }, porc: { i: 'porc_f:400', N: 'Tranches de porc', k: 'vi', st: 'Fais griller les tranches de porc, 4 min par face. [8]', ph: 'souvlaki' }, saumon: { i: 'saumon:250', N: 'Pavé de saumon', k: 'po', st: 'Fais cuire le saumon côté peau, puis 2 min de l\'autre côté. [7]', ph: 'papillote' }, colin: { i: 'colin:400', N: 'Filet de colin', k: 'po', st: 'Fais cuire le colin à la poêle, 4 min par face. [8]', ph: 'papillote' }, pane: { i: 'poisson_pane:6', N: 'Poisson pané', k: 'po', st: 'Fais dorer le poisson pané à la poêle. [8]', ph: 'fishfinger' }, merguez: { i: 'merguez:400', N: 'Merguez grillées', k: 'vi', st: 'Fais griller les merguez. [10]', ph: 'bangers', g: 1 }, steak: { i: 'steak:300', N: 'Steak', k: 'vi', st: 'Saisis les steaks à feu vif, 2 à 3 min par face. [6]', ph: 'steakpoivre' }, cordon: { i: 'cordon:2', N: 'Cordons bleus', k: 'pane', st: 'Fais dorer les cordons bleus à la poêle, 5 min par face. [10]', ph: 'cordon' }, nuggets: { i: 'nuggets:300', N: 'Nuggets de poulet', k: 'pane', st: 'Fais cuire les nuggets au four à 200 °C. [15]', ph: 'nuggets' }, cote_porc: { i: 'cote_porc:300', N: 'Côtes de porc', k: 'vi', st: 'Fais griller les côtes de porc, 5 min par face. [10]', ph: 'porkchop' }, chipolata: { i: 'chipolata:400', N: 'Chipolatas', k: 'vi', st: 'Fais dorer les chipolatas à la poêle en les retournant. [12]', ph: 'bangers', g: 1 }, escalope_p: { i: 'dinde:300 chapelure:50 oeuf:1 farine:20 huile:20', N: 'Escalopes de dinde panées', k: 'pane', st: "Passe les escalopes dans la farine, l'œuf battu puis la chapelure, et fais-les dorer. [8]", ph: 'schnitzel' } };
  const CL_S = { nature: { i: '', a: '', ok: 'vi vol po pane' }, champi: { i: 'creme:100 champi:200', a: 'crème-champignons', ok: 'vol vi', ph: 'stroganoff', g: 1 }, moutarde: { i: 'moutarde:20 creme_l:100', a: 'sauce moutarde', ok: 'vol vi' }, citron: { i: 'beurre:20 citron:1', a: 'beurre citronné', ok: 'po' }, poivre: { i: 'creme:100', a: 'sauce au poivre', ok: 'vi', g: 1 }, tomate: { i: 'passata:200 herbes_p:1', a: 'sauce tomate', ok: 'vol vi po' }, persil: { i: 'ail:1 persil:0.5 beurre:15', a: 'persillade', ok: 'vi vol po' } };
  const CL_D = { coq: { i: 'coquillettes:200 beurre:15', l: 'coquillettes au beurre', c: 9 }, poelee: { i: 'legumes_p:500 pain_c:4', l: 'poêlée de légumes & pain', c: 12, st: 'Fais cuire la poêlée de légumes à la poêle avec un filet d\'huile. [12]' }, puree: B.puree, sautees: B.sautees, frites: B.frites, riz: B.riz, pates: { i: 'penne:200', l: 'pâtes', c: 11 }, hv: { i: 'haricot_v_s:400 pain_c:4', l: 'haricots verts & pain', c: 10, st: 'Cuis les haricots verts à l\'eau salée. [10]' }, leg: { i: 'courgette:300 carotte:200 huile:15 pain_c:4', l: 'légumes rôtis & pain', c: 30, eq: 'f', st: 'Fais rôtir courgettes et carottes en morceaux au four à 210 °C. [30]' }, ppc: { i: 'petit_pois:250 carotte:200 pdt:300', l: 'petits pois-carottes & pommes de terre', c: 20, st: 'Cuis petits pois, carottes en rondelles et pommes de terre en dés avec un fond d\'eau, à couvert. [20]' }, epi: { i: 'epinard_s:400 creme_l:100 riz:120', l: 'épinards à la crème & riz', c: 12, st: 'Cuis le riz ; fais chauffer les épinards avec la crème. [12]' } };
  Object.keys(CL_P).forEach(p => Object.keys(CL_S).forEach(s => {
    const pr = CL_P[p], sa = CL_S[s];
    if (!sa.ok.split(' ').includes(pr.k)) return;
    if (s === 'poivre' && p !== 'steak' && p !== 'steak_h') return;
    choose(Object.keys(CL_D), s === 'nature' ? 6 : 3, 'cl' + p + s).forEach(d => {
      const sd = CL_D[d];
      add(`cl_${p}_${s}_${d}`, `${pr.N}${sa.a ? ' ' + sa.a : ''} & ${sd.l}`, s === 'poivre' ? 'steakpoivre' : (d === 'frites' && pr.k === 'po') ? 'fishchips' : (d === 'frites' && pr.k === 'vi' && p !== 'saucisse') ? 'steakfrites' : (sa.ph && pr.k !== 'po') ? sa.ph : pr.ph, 10, Math.max(sd.c, 12), 1, ['fr', 'classique', sa.g || pr.g || d === 'frites' ? 'gras' : '', d === 'puree' || d === 'sautees' || d === 'frites' ? 'pdt' : '', d === 'riz' ? 'riz' : '', d === 'pates' ? 'pates' : '', pr.k === 'po' && s !== 'champi' ? 'leger' : ''], ['p', sd.eq],
        ingJoin(sd.i, pr.i, sa.i),
        [sd.st || bst(d === 'pates' ? 'penne' : d === 'coq' ? 'coquillettes' : d), pr.st, s === 'nature' ? '' : s === 'champi' ? 'Dans la même poêle, fais revenir les champignons émincés, ajoute la crème et laisse épaissir. [6]' : s === 'moutarde' ? 'Déglace la poêle avec la crème et la moutarde, laisse épaissir. [2]' : s === 'citron' ? 'Fais fondre le beurre avec le jus de citron et verse sur le poisson.' : s === 'poivre' ? 'Déglace la poêle avec la crème et beaucoup de poivre concassé. [2]' : s === 'tomate' ? 'Fais chauffer le coulis avec les herbes. [5]' : "Fais fondre le beurre avec l'ail et le persil hachés, verse dessus.", 'Sers aussitôt.'],
        { ess: essOf(pr.i.split(' ')[0], sa.i.split(' ')[0], sd.i.split(' ')[0]), ap: s === 'nature' || s === 'ketchup' || s === 'champi' || s === 'moutarde' || s === 'citron' ? 3 : 2 });
    });
  }));

  /* 18. Risottos */
  const RI_V = ['champi', 'courgette', 'petit_pois', 'poireau', 'courge', 'epinard', 'tomate_c', 'brocoli', 'chou_fleur'];
  const RI_P = ['none', 'poulet', 'lardons', 'crevette', 'saumon', 'jambon', 'chevre'];
  RI_V.forEach(v => RI_P.forEach(p => {
    const pr = P[p], ve = V[v];
    add(`ri_${v}_${p}`, `Risotto ${pr ? pr.N.toLowerCase().replace(/^œufs/, 'œuf') + ' & ' : 'aux '}${ve.l}`, pick(['risotto', 'risotto2'], v + p), 10, 25, 2, ['it', 'riz', 'reconfort'], ['p'],
      ingJoin('arborio:160 bouillon:1 parmesan:40 oignon:60 beurre:15', pr ? pr.i.replace(/:(\d+)/, (m, q) => ':' + Math.round(q * 0.8)) : 'parmesan:20', ve.i),
      ["Prépare 80 cl de bouillon chaud.", pr ? pr.st : '', "Fais fondre l'oignon haché dans le beurre, ajoute le riz et remue jusqu'à ce qu'il devienne nacré. [3]", `Ajoute le bouillon louche par louche en remuant, avec les ${ve.l} à mi-cuisson. [18]`, 'Hors du feu, ajoute le parmesan' + (pr ? ' et la garniture' : '') + ', couvre 2 minutes et sers.'],
      { ess: essOf('arborio', pr ? pr.i : '', ve.i), season: seasonOf([v]) });
  }));

  /* 19. Lasagnes */
  const LA_P = { hache: { i: 'boeuf_h:250 passata:400', l: 'à la bolognaise', ph: 'lasagne' }, poulet: { i: 'poulet:250', l: 'au poulet', ph: 'lasagne' }, saumon: { i: 'saumon:250', l: 'au saumon', ph: 'cannelloni' }, jambon: { i: 'jambon:160', l: 'au jambon', ph: 'cannelloni' }, lentille: { i: 'lentille_v:150 passata:400', l: 'bolognaise aux lentilles', ph: 'lasagne' }, chevre: { i: 'chevre:180', l: 'au chèvre', ph: 'lasagne' }, none: { i: 'emmental:40', l: 'aux légumes', ph: 'lasagne' } };
  const LA_V = ['epinard', 'courgette', 'aubergine', 'champi', 'poireau', 'courge'];
  Object.keys(LA_P).forEach(p => LA_V.forEach(v => {
    const la = LA_P[p], ve = V[v];
    add(`la_${p}_${v}`, `Lasagnes ${la.l} & ${ve.l}`, la.ph, 30, 40, 2, ['it', 'four', 'pates', 'gratin', 'gras', 'reconfort', 'restes'], ['f', 'p'],
      ingJoin('lasagne:150', la.i, ve.i, BECH, 'oignon:60 huile:10'),
      [`${ve.st} Fais-les revenir avec l'oignon. [${ve.c}]`, p === 'hache' || p === 'lentille' ? `Ajoute ${p === 'hache' ? 'la viande' : 'les lentilles rincées'} et le coulis, laisse mijoter. [15]` : p === 'none' ? '' : `Ajoute ${p === 'chevre' ? 'le chèvre émietté hors du feu' : 'la garniture coupée en morceaux'}.`, "Béchamel : fais fondre le beurre, ajoute la farine, puis le lait petit à petit en fouettant jusqu'à ce que ça épaississe. Ajoute la muscade. [6]", 'Alterne dans un plat : béchamel, feuilles, garniture… et finis par la béchamel et le fromage.', 'Enfourne à 180 °C. [40]'],
      { ess: essOf('lasagne', la.i.split(' ')[0], ve.i), season: seasonOf([v]) });
  }));

  /* 20. Dahls & chilis */
  const DA_V = { epinard: V.epinard, courge: V.courge, carotte: V.carotte, tomate: { i: 'tomate_cc:400', l: 'tomates' }, patate_d: { i: 'patate_d:400', l: 'patate douce', c: 15 }, chou_fleur: V.chou_fleur };
  Object.keys(DA_V).forEach(v => ['coco', 'nature'].forEach(f => ['basmati', 'pita'].forEach(b => {
    const ve = DA_V[v];
    add(`da_${v}_${f}_${b}`, `Dahl de lentilles corail${f === 'coco' ? ' au lait de coco' : ''}, ${ve.l} & ${B[b].l}`, pick(['s_lentille', 'chana'], v + f), 10, 25, 1, ['in', 'legumineuse', 'epice', 'leger', 'restes', b === 'basmati' ? 'riz' : ''], ['p'],
      ingJoin('lentille_c:200 oignon:80 ail:2 gingembre:10 curry_e:2 cumin:1 huile:15', f === 'coco' ? 'lait_coco:200' : 'tomate_cc:200', ve.i, B[b].i),
      ["Fais revenir l'oignon, l'ail, le gingembre et les épices. [4]", `Ajoute les lentilles rincées, les ${ve.l} et 60 cl d'eau. [20]`, f === 'coco' ? 'Ajoute le lait de coco et laisse épaissir. [5]' : 'Ajoute les tomates et laisse épaissir. [5]', bst(b)],
      { ess: essOf('lentille_c', ve.i), season: seasonOf([v]) });
  })));
  const CH_P = { hache: { i: 'boeuf_h:300', n: 'Chili con carne' }, dinde: { i: 'dinde:300', n: 'Chili à la dinde' }, poulet: { i: 'poulet:300', n: 'Chili au poulet' }, haricot: { i: 'haricot_r:400 mais:140', n: 'Chili sin carne' }, lentille: { i: 'lentille_v:150', n: 'Chili aux lentilles' } };
  const CH_V = { poivron: V.poivron, mais: V.mais, courgette: V.courgette, patate_d: { i: 'patate_d:400', l: 'patate douce' } };
  Object.keys(CH_P).forEach(p => Object.keys(CH_V).forEach(v => {
    const b = pick(['riz', 'tortilla', 'riz', 'patate_d'], 'ch' + p + v), ve = CH_V[v];
    add(`ch_${p}_${v}`, `${CH_P[p].n} ${v === 'mais' && p === 'haricot' ? '' : 'aux ' + ve.l + ' '}& ${b === 'tortilla' ? 'tortillas' : B[b].l}`.replace('  ', ' '), 'chili', 15, 35, 1, ['mx', 'epice', 'mijote', 'restes', 'legumineuse', b === 'riz' ? 'riz' : ''], ['p', b === 'patate_d' ? 'f' : ''],
      ingJoin(CH_P[p].i, 'haricot_r:400 tomate_cc:400 oignon:100 ail:2 cumin:1 paprika:1 piment_p:0.5 huile:15', ve.i, b === 'tortilla' ? 'tortilla:4 creme:60' : B[b].i),
      ["Fais revenir l'oignon et l'ail" + (p === 'haricot' || p === 'lentille' ? '' : ', puis la viande') + ' avec les épices. [8]', `Ajoute les ${ve.l}, les tomates et les haricots rincés${p === 'lentille' ? ', les lentilles et 30 cl d\'eau' : ''}. [25]`, b === 'tortilla' ? 'Chauffe les tortillas et sers avec un peu de crème.' : bst(b)],
      { ess: essOf(CH_P[p].i.split(' ')[0], ve.i), season: seasonOf([v]) });
  }));

  /* 21. Parmentiers */
  const PA_P = { hache: { i: 'boeuf_h:350', l: 'de bœuf' }, poulet: { i: 'poulet:300', l: 'de poulet' }, saumon: { i: 'saumon:250 epinard_s:200', l: 'de saumon aux épinards' }, colin: { i: 'colin:400', l: 'de colin (façon brandade)' }, lentille: { i: 'lentille_v:180 carotte:150', l: 'de lentilles' }, canard: { i: 'canard:2', l: 'de canard confit' }, saucisse: { i: 'saucisse:400', l: 'de saucisses' } };
  const PA_T = { pdt: { i: 'pdt:700 lait:150 beurre:20', l: '' }, patate_d: { i: 'patate_d:700 beurre:20', l: ' à la patate douce' }, courge: { i: 'pdt:400 courge:500 beurre:20', l: ' pommes de terre-butternut' } };
  Object.keys(PA_P).forEach(p => Object.keys(PA_T).forEach(t => {
    add(`pa2_${p}_${t}`, `Parmentier ${PA_P[p].l}${PA_T[t].l}`, pick(['hachis', 'shepherd'], p + t), 25, 30, 1, ['fr', 'four', 'gratin', 'pdt', 'reconfort', 'restes', p === 'canard' || p === 'saucisse' ? 'gras' : ''], ['f', 'p'],
      ingJoin(PA_P[p].i, PA_T[t].i, 'oignon:80 emmental:50 huile:10'),
      ["Cuis les légumes de la purée dans l'eau salée, puis écrase-les avec le beurre (et le lait). [20]", `Fais revenir l'oignon avec la garniture ${PA_P[p].l.replace(/^de /, '')} émiettée. [8]`, 'Étale la garniture dans un plat, couvre de purée et de fromage.', 'Enfourne à 200 °C. [25]'],
      { ess: essOf(PA_P[p].i, PA_T[t].i.split(' ')[0]) });
  }));

  /* 22. Crêpes salées, boulettes, couscous, paellas, gnocchis */
  const CS = { complete: { i: 'jambon:120 emmental:80 oeuf:2', l: 'complètes (jambon, œuf, fromage)' }, champi: { i: 'champi:250 creme_l:100 jambon:120', l: 'jambon, champignons & crème' }, poulet: { i: 'poulet:250 champi:200 creme_l:100', l: 'poulet-champignons' }, epinard: { i: 'epinard_s:300 chevre:150', l: 'épinards & chèvre' }, saumon: { i: 'saumon:250 poireau:300 creme_l:100', l: 'saumon & poireaux' }, chevre: { i: 'chevre:180 miel:20 noix:20', l: 'chèvre, miel & noix' }, thon: { i: 'thon:140 tomate:200 mozza:125', l: 'thon, tomate & mozzarella' }, ratatouille: { i: 'courgette:200 poivron:150 tomate:200 emmental:60', l: 'légumes du soleil & fromage' } };
  Object.keys(CS).forEach(c => add(`cs_${c}`, `Crêpes salées ${CS[c].l} & salade`, 'crepe', 20, 20, 2, ['fr', 'crepes', 'oeuf'], ['p'], ingJoin('farine:150 oeuf:2 lait:300 beurre:20 salade:0.5', CS[c].i),
    ['Mélange la farine, les œufs et le lait jusqu\'à obtenir une pâte lisse.', 'Fais cuire les crêpes dans une poêle beurrée. [10]', 'Prépare la garniture à la poêle. [8]', 'Garnis les crêpes, plie-les et réchauffe-les 1 minute. Sers avec la salade.'], { ess: essOf('farine oeuf lait', CS[c].i.split(' ')[0]) }));
  const BO_P = { boeuf: { i: 'boeuf_h:400 oeuf:1 chapelure:30', n: 'Boulettes de bœuf' }, falafel: { i: 'pois_ch:800 farine:40 cumin:1 persil:0.5', n: 'Falafels maison', ph: 'falafel' }, lentille: { i: 'lentille_v:200 oeuf:1 chapelure:40', n: 'Boulettes de lentilles' } };
  const BO_S = { tomate: { i: 'passata:400 herbes_p:1', l: 'sauce tomate' }, curry: { i: 'lait_coco:400 curry_e:2', l: 'au curry coco' }, creme: { i: 'creme_l:200 moutarde:10', l: 'à la crème' }, yaourt: { i: 'yaourt:150 citron:0.5 menthe:0.5', l: 'sauce yaourt' } };
  Object.keys(BO_P).forEach(p => Object.keys(BO_S).forEach(s => choose(['spaghetti', 'riz', 'semoule', 'puree'], 2, 'bo' + p + s).forEach(b => {
    add(`bo_${p}_${s}_${b}`, `${BO_P[p].n} ${BO_S[s].l} & ${B[b].l}`, BO_P[p].ph || (s === 'tomate' ? 'kefta' : 'kofta'), 20, 25, 1, [s === 'curry' ? 'in' : s === 'yaourt' ? 'me' : 'fr', 'classique', p !== 'boeuf' ? 'legumineuse' : '', b === 'riz' ? 'riz' : b === 'spaghetti' ? 'pates' : ''], ['p'],
      ingJoin(BO_P[p].i, BO_S[s].i, B[b].i, 'oignon:60 huile:20'),
      [`Mélange les ingrédients des ${BO_P[p].n.toLowerCase()} avec l'oignon haché, forme des boulettes.`, 'Fais-les dorer à la poêle dans l\'huile. [10]', s === 'yaourt' ? 'Mélange le yaourt, le citron et la menthe.' : `Ajoute la sauce (${BO_S[s].l}) et laisse mijoter. [10]`, bst(b)],
      { ess: essOf(BO_P[p].i.split(' ')[0], BO_S[s].i.split(' ')[0], B[b].i.split(' ')[0]) });
  })));
  const CC = { poulet: 'cuisse:800', merguez: 'merguez:400', boeuf: 'boeuf_b:500', pois_ch: 'pois_ch:400', colin: 'colin:400', royal: 'cuisse:500 merguez:250' };
  const CCL = { poulet: 'au poulet', merguez: 'aux merguez', boeuf: 'au bœuf', pois_ch: 'aux légumes & pois chiches', colin: 'au poisson', royal: 'royal (poulet & merguez)' };
  Object.keys(CC).forEach(c => add(`cc_${c}`, `Couscous ${CCL[c]}`, 'couscous', 30, c === 'boeuf' ? 90 : 50, 2, ['me', 'mijote', 'restes', 'legumes', c === 'merguez' || c === 'royal' ? 'gras' : ''], ['p'],
    ingJoin(CC[c], c === 'pois_ch' ? '' : 'pois_ch:400', 'semoule:300 carotte:300 courgette:300 navet:250 oignon:100 tomate_cc:400 ras:2 huile_o:30'),
    ['Fais dorer la viande (ou le poisson) avec l\'oignon et le ras el hanout. [8]', 'Ajoute tomates, carottes, navets et 1 L d\'eau, couvre. [30]', 'Ajoute courgettes et pois chiches. [15]', 'Prépare la semoule et sers avec le bouillon.'], { ess: essOf(CC[c], 'semoule') }));
  const PE = { poulet: 'cuisse:600', mer: 'crevette:200 colin:300', chorizo: 'cuisse:500 chorizo:100', legumes: 'poivron:250 haricot_v_s:200 petit_pois:200 pois_ch:400' };
  const PEL = { poulet: 'au poulet', mer: 'aux fruits de mer', chorizo: 'poulet & chorizo', legumes: 'aux légumes' };
  Object.keys(PE).forEach(p => add(`pe_${p}`, `Paella ${PEL[p]}`, 'paella', 20, 35, 2, ['es', 'riz', 'restes'], ['p'],
    ingJoin('riz:250 tomate_cc:200 oignon:100 ail:2 paprika:1 bouillon:1 huile_o:30 citron:1', PE[p], p === 'legumes' ? '' : 'poivron:150 petit_pois:150'),
    ['Fais dorer la garniture dans l\'huile d\'olive avec l\'oignon et l\'ail. [10]', 'Ajoute les tomates, le paprika et le riz, mélange.', 'Verse 75 cl de bouillon et les légumes, ne remue plus. [20]', 'Couvre d\'un torchon 5 minutes et sers avec le citron.'], { ess: essOf(PE[p], 'riz') }));
  const GN_S = { tomate: S.tomate, creme: S.creme, pesto: S.pesto, fromage: S.fromage, ail_persil: S.ail_persil };
  Object.keys(GN_S).forEach(s => ['epinard', 'champi', 'tomate_c', 'courgette', 'petit_pois'].forEach(v => choose(['none', 'lardons', 'jambon', 'poulet', 'chevre'], 2, 'gn' + s + v).forEach(p => {
    const sa = GN_S[s], ve = V[v], pr = P[p];
    add(`gn_${s}_${v}_${p}`, `Gnocchis ${pr ? pr.a + ', ' : ''}${ve.l} & ${sa.p}`, 'gnocchi', 10, 15, 1, ['it', 'rapide', sa.g || (pr && pr.g) ? 'gras' : ''], ['p'],
      ingJoin('gnocchi:500', sa.i, ve.i, pr ? pr.i.replace(/:(\d+)/, (m, q) => ':' + Math.round(q * 0.7)) : 'parmesan:30'),
      [pr ? pr.st : '', `${ve.st} Fais-les revenir à la poêle. [${ve.c}]`, sa.st, "Cuis les gnocchis dans l'eau bouillante : ils sont prêts quand ils remontent. [3]", 'Mélange les gnocchis à la sauce et sers.'],
      { ess: essOf('gnocchi', sa.e, ve.i, pr ? pr.i : ''), season: seasonOf([v]) });
  })));

  /* 23. Raviolis & tortellinis */
  const RV_B = { raviolis: { i: 'raviolis:500', l: 'Raviolis au fromage', ph: 'ravioli' }, tortellini: { i: 'tortellini:500', l: 'Tortellinis au jambon', ph: 'tortellini' } };
  const RV_S = { creme: { i: 'creme_l:200 parmesan:30', l: 'à la crème & au parmesan', st: 'Fais chauffer la crème, ajoute le parmesan. [3]', g: 1 }, tomate: { i: 'passata:300 herbes_p:1 parmesan:20', l: 'sauce tomate', st: 'Fais mijoter le coulis avec les herbes. [8]' }, pesto: { i: 'pesto:80 parmesan:20', l: 'au pesto', st: 'Mélange les pâtes égouttées avec le pesto.' }, beurre: { i: 'beurre:30 sauge:0.3 parmesan:30', l: 'au beurre & à la sauge', st: 'Fais mousser le beurre avec la sauge. [2]' }, gratin: { i: 'creme_l:200 emmental:80', l: 'gratinés au four', st: "Mets-les dans un plat avec la crème, couvre d'emmental et fais gratiner à 220 °C. [12]", g: 1, f: 1 } };
  const RV_V = { none: null, champi: V.champi, epinard: V.epinard, tomate_c: V.tomate_c, jambon: { i: 'jambon:120', l: 'jambon', st: 'Coupe le jambon en lanières.', c: 0 }, bacon: { i: 'bacon:120', l: 'bacon', st: 'Fais dorer le bacon en lanières. [4]', c: 4 } };
  Object.keys(RV_B).forEach(b => Object.keys(RV_S).forEach(sc => Object.keys(RV_V).forEach(v => {
    if (b === 'tortellini' && v === 'jambon') return;
    const ba = RV_B[b], sa = RV_S[sc], ve = RV_V[v];
    add(`rv_${b}_${sc}_${v}`, `${ba.l}${ve ? ', ' + ve.l : ''} ${sa.l}`, ba.ph, 5, 12, 1, ['it', 'pates', 'rapide', sa.g ? 'gras' : ''], [sa.f ? 'f' : '', 'p'],
      ingJoin(ba.i, sa.i, ve ? ve.i : '', 'salade:0.5'),
      [ve ? `${ve.st} Fais-les revenir à la poêle. [${Math.max(3, ve.c)}]` : '', "Cuis les pâtes fraîches dans l'eau bouillante salée. [3]", sa.st, 'Mélange et sers avec une salade verte.'],
      { ess: essOf(ba.i, sa.i.split(' ')[0], ve ? ve.i : ''), ap: v === 'none' || v === 'jambon' || v === 'champi' || v === 'bacon' ? 3 : 2 });
  })));

  /* 24. Gnocchis simples, coquillettes jambon-fromage, carbonara */
  const GS = { creme: { i: 'creme_l:200 parmesan:40', l: 'à la crème & au parmesan' }, bacon: { i: 'bacon:120 creme_l:150 parmesan:30', l: 'poêlés au bacon & à la crème' }, tomate: { i: 'passata:300 mozza:125', l: 'à la tomate & mozzarella, gratinés', f: 1 }, pesto: { i: 'pesto:80 tomate_c:200', l: 'au pesto & tomates cerises' }, chevre: { i: 'chevre:150 creme_l:150 epinard_s:200', l: 'chèvre & épinards' }, beurre: { i: 'beurre:30 parmesan:40 sauge:0.3', l: 'poêlés au beurre & parmesan' }, gorgo: { i: 'creme_l:200 comte:80 jambon:120', l: 'jambon & comté à la crème' } };
  Object.keys(GS).forEach(g => add(`gs_${g}`, `Gnocchis ${GS[g].l}`, 'gnocchi', 5, 12, 1, ['it', 'rapide', 'gras'], [GS[g].f ? 'f' : '', 'p'], ingJoin('gnocchi:500 salade:0.5', GS[g].i),
    ['Fais dorer les gnocchis 5 minutes dans une poêle avec un filet d\'huile (ou cuis-les à l\'eau). [5]', 'Ajoute les ingrédients de la sauce et laisse napper. [4]', GS[g].f ? 'Mets dans un plat, ajoute la mozzarella et fais gratiner à 220 °C. [10]' : '', 'Sers avec une salade verte.'], { ess: essOf('gnocchi', GS[g].i.split(' ')[0]), ap: 3 }));
  const CQ = { jambon: { i: 'jambon:160 emmental:80 beurre:15', l: 'Coquillettes jambon-fromage' }, comte: { i: 'jambon:160 comte:80 creme_l:100', l: 'Coquillettes jambon, comté & crème' }, poulet: { i: 'poulet:250 emmental:60 creme_l:100', l: 'Coquillettes au poulet & fromage' }, knacki: { i: 'knacki:4 emmental:60 beurre:15', l: 'Coquillettes & saucisses de Strasbourg' }, thon: { i: 'thon:140 creme_l:100 emmental:60', l: 'Coquillettes au thon & fromage' } };
  Object.keys(CQ).forEach(c => add(`cq_${c}`, `${CQ[c].l}, salade`, 'macaroni', 5, 12, 1, ['fr', 'pates', 'rapide', 'gras', 'reconfort'], ['p'], ingJoin('coquillettes:250 salade:0.5', CQ[c].i),
    ["Cuis les coquillettes dans l'eau bouillante salée. [9]", c === 'poulet' ? 'Fais dorer le poulet en dés. [7]' : c === 'knacki' ? 'Réchauffe les saucisses coupées en rondelles. [3]' : 'Coupe la garniture en petits morceaux.', 'Égoutte, ajoute la garniture et le fromage, mélange jusqu\'à ce qu\'il fonde.', 'Sers avec une salade verte.'], { ess: essOf('coquillettes', CQ[c].i.split(' ')[0]), ap: 3 }));
  const CB = { lardons: 'lardons:150', bacon: 'bacon:120', champi: 'lardons:120 champi:200', courgette: 'lardons:120 courgette:250', poulet: 'poulet:200 lardons:80' };
  const CBL = { lardons: 'Spaghetti carbonara', bacon: 'Spaghetti carbonara au bacon', champi: 'Pâtes carbonara aux champignons', courgette: 'Pâtes carbonara aux courgettes', poulet: 'Pâtes carbonara au poulet' };
  Object.keys(CB).forEach(c => add(`cb2_${c}`, CBL[c], 'carbonara', 10, 12, 1, ['it', 'pates', 'rapide', 'gras'], ['p'], ingJoin(c === 'lardons' || c === 'bacon' ? 'spaghetti:200' : 'penne:200', CB[c], 'oeuf:2 parmesan:40'),
    ["Cuis les pâtes dans l'eau bouillante salée. [10]", 'Fais dorer la garniture à la poêle. [6]', 'Bats les œufs avec le parmesan et du poivre.', 'Hors du feu, mélange les pâtes égouttées, la garniture et les œufs : la chaleur suffit à faire la sauce.'], { ess: essOf(CB[c].split(' ')[0], 'oeuf'), ap: 3 }));

  /* 25. Pommes de terre au four garnies, tartiflettes, röstis */
  const PF = { jambon: { i: 'boursin:150 jambon:120', l: 'fromage frais & jambon' }, bacon: { i: 'creme:100 bacon:120 emmental:60', l: 'crème, bacon & fromage' }, thon: { i: 'thon:140 creme:100', l: 'thon & crème' }, chevre: { i: 'chevre:150 miel:15', l: 'chèvre & miel' }, chili: { i: 'boeuf_h:200 haricot_r:200 tomate_cc:200 cumin:1 cheddar:60', l: 'chili & cheddar' }, poulet: { i: 'poulet:200 creme:100 emmental:60', l: 'poulet & fromage' } };
  Object.keys(PF).forEach(f => add(`pf_${f}`, `Pommes de terre au four, ${PF[f].l} & salade`, 'bakedpotato', 10, 45, 1, ['fr', 'four', 'pdt', 'reconfort'], ['f'], ingJoin('pdt:800 salade:0.5', PF[f].i),
    ['Lave les pommes de terre, pique-les et enveloppe-les dans du papier aluminium.', 'Enfourne à 210 °C jusqu\'à ce qu\'elles soient tendres. [45]', 'Prépare la garniture (à la poêle si besoin). [6]', 'Ouvre les pommes de terre, garnis-les et sers avec la salade.'], { ess: essOf('pdt', PF[f].i.split(' ')[0]), ap: 2 }));
  const TF = { reblochon: { i: 'reblochon:1 lardons:200', l: 'Tartiflette' }, raclette: { i: 'raclette:250 lardons:150', l: 'Gratin de pommes de terre à la raclette' }, comte: { i: 'comte:150 jambon:160', l: 'Gratin savoyard au jambon & comté' }, chevre: { i: 'chevre:180 lardons:150', l: 'Tartiflette au chèvre' } };
  Object.keys(TF).forEach(t => add(`tf_${t}`, `${TF[t].l} & salade verte`, 'tartiflette', 20, 35, 1, ['fr', 'four', 'gratin', 'pdt', 'gras', 'reconfort'], ['f', 'p'], ingJoin('pdt:900 oignon:100 creme:150 salade:1', TF[t].i),
    ["Cuis les pommes de terre en rondelles 10 minutes dans l'eau salée. [10]", "Fais dorer l'oignon et la garniture. [8]", 'Mélange dans un plat avec la crème, couvre de fromage.', 'Enfourne à 200 °C. [25]', 'Sers avec la salade verte.'], { ess: essOf(TF[t].i), ap: 3 }));
  const RO = { oeuf: { i: 'oeuf:2 salade:0.5', l: 'œuf au plat & salade' }, saumon: { i: 'saumon:250 creme:80', l: 'saumon & crème' }, jambon: { i: 'jambon_c:120 salade:0.5', l: 'jambon cru & salade' }, bacon: { i: 'bacon:120 salade:0.5', l: 'bacon & salade' } };
  Object.keys(RO).forEach(r => add(`ro_${r}`, `Röstis de pommes de terre, ${RO[r].l}`, 'rosti', 15, 20, 1, ['fr', 'pdt', 'gras'], ['p'], ingJoin('pdt:700 oeuf:1 farine:20 huile:30', RO[r].i),
    ['Râpe les pommes de terre et presse-les dans un torchon pour enlever l\'eau.', "Mélange avec l'œuf et la farine, forme des galettes.", "Fais-les dorer dans l'huile, 5 min par face. [12]", 'Sers avec la garniture.'], { ess: essOf('pdt', RO[r].i.split(' ')[0]), ap: 2 }));

  /* 26. Hot-dogs, fajitas, burritos, tartines du soir */
  const HD = { classic: { i: 'knacki:4 moutarde:10 ketchup:20', l: 'Hot-dogs classiques' }, cheese: { i: 'knacki:4 cheddar:60 oignon:60', l: 'Hot-dogs au cheddar & oignons' }, chipo: { i: 'chipolata:400 moutarde:10', l: 'Hot-dogs aux chipolatas' } };
  Object.keys(HD).forEach(h => ['frites', 'salade', 'crudites'].forEach(sd => add(`hd_${h}_${sd}`, `${HD[h].l} & ${sd === 'frites' ? 'frites au four' : sd === 'salade' ? 'salade' : 'carottes râpées'}`, 'hotdog', 10, sd === 'frites' ? 25 : 10, 1, ['us', 'streetfood', 'sandwich', 'rapide', 'gras'], [sd === 'frites' ? 'f' : '', 'p'], ingJoin('pain_hd:4', HD[h].i, sd === 'frites' ? 'frites:400' : sd === 'salade' ? 'salade:0.5' : 'carotte:250'),
    [sd === 'frites' ? 'Enfourne les frites. [25]' : sd === 'salade' ? 'Lave la salade.' : 'Râpe les carottes.', h === 'chipo' ? 'Fais dorer les chipolatas. [12]' : "Réchauffe les saucisses 5 minutes dans l'eau frémissante. [5]", 'Glisse-les dans les pains chauds avec la garniture.'], { ess: essOf(HD[h].i.split(' ')[0], 'pain_hd'), ap: 3 })));
  const FJ = { poulet: { i: 'poulet:300', l: 'au poulet' }, boeuf: { i: 'boeuf_e:300', l: 'au bœuf' }, crevette: { i: 'crevette:250', l: 'aux crevettes' } };
  Object.keys(FJ).forEach(f => ['fajitas', 'burritos'].forEach(t => add(`fj_${t}_${f}`, t === 'fajitas' ? `Fajitas ${FJ[f].l}, poivrons & crème` : `Burritos ${FJ[f].l}, riz, haricots & cheddar`, t === 'fajitas' ? 'fajita' : 'burrito', 15, 15, 1, ['mx', 'wrap', 'streetfood', 'epice'], ['p'],
    ingJoin('tortilla:6', FJ[f].i, t === 'fajitas' ? 'poivron:300 oignon:100 creme:100 paprika:1 cumin:1' : 'riz:100 haricot_r:200 cheddar:80 tomate:150 cumin:1'),
    [t === 'burritos' ? 'Cuis le riz. [12]' : '', `Fais sauter la viande en lanières avec les épices${t === 'fajitas' ? ', les poivrons et l\'oignon' : ''}. [8]`, t === 'burritos' ? 'Réchauffe les haricots rincés.' : '', 'Chauffe les tortillas, garnis-les et roule-les.'], { ess: essOf(FJ[f].i, 'tortilla'), ap: f === 'crevette' ? 2 : 3 })));
  const TS = { chevre: { i: 'chevre:180 miel:15 salade:1', l: 'Tartines chèvre-miel & salade verte' }, burrata: { i: 'burrata:2 tomate:300 pesto:40 jambon_c:120', l: 'Burrata, tomates, pesto & jambon cru, pain grillé' }, croque_av: { i: 'oeuf:4 avocat:1 salade:0.5', l: 'Tartines avocat & œufs, salade' }, raclette: { i: 'raclette:200 jambon:120 salade:0.5', l: 'Tartines raclette-jambon & salade' }, bruschetta: { i: 'tomate:300 mozza:125 basilic:0.3 huile_o:15 jambon_c:80', l: 'Bruschettas tomate-mozzarella & jambon cru' }, sardine: { i: 'sardine:270 citron:0.5 salade:0.5', l: 'Tartines de sardines au citron & salade' } };
  Object.keys(TS).forEach(t => add(`ts_${t}`, TS[t].l, t === 'burrata' ? 'burrata' : 'bruschetta', 10, 8, 1, ['fr', 'rapide', 'leger'], ['f'], ingJoin('pain_c:6', TS[t].i),
    ['Fais griller les tranches de pain (au four ou au grille-pain). [5]', 'Garnis-les et passe-les 3 minutes au four si besoin. [3]', 'Sers avec la salade.'], { ess: essOf(TS[t].i.split(' ')[0]), ap: 2 }));

  /* 27. Assiettes simples : protéine + féculent + légume, sans sauce compliquée */
  const AS_P = { poulet: CL_P.poulet, dinde: CL_P.dinde, steak_h: CL_P.steak_h, saumon: CL_P.saumon, colin: CL_P.colin, cote_porc: CL_P.cote_porc, saucisse: CL_P.saucisse, chipolata: CL_P.chipolata, cordon: CL_P.cordon, oeuf: { i: 'oeuf:4', N: 'Œufs au plat', st: 'Fais cuire les œufs au plat. [4]', ph: 'friedegg' } };
  const AS_B = { riz: B.riz, pdt: { i: 'pdt:600', l: 'pommes de terre vapeur', c: 20, st: "Cuis les pommes de terre à l'eau salée. [20]" }, puree: B.puree, pates: { i: 'penne:200', l: 'pâtes', c: 11 }, frites: B.frites, sautees: B.sautees };
  const AS_V = { hv: { i: 'haricot_v_s:300', l: 'haricots verts' }, brocoli: { i: 'brocoli:400', l: 'brocoli' }, ppc: { i: 'petit_pois:250 carotte:150', l: 'petits pois-carottes' }, poelee: { i: 'legumes_p:400', l: 'poêlée de légumes' }, courgette: { i: 'courgette:300', l: 'courgettes poêlées' }, carotte: { i: 'carotte:300', l: 'carottes' }, salade: { i: 'salade:0.5 tomate:150', l: 'salade-tomate' } };
  Object.keys(AS_P).forEach(p => Object.keys(AS_B).forEach(b => choose(Object.keys(AS_V), 2, 'as' + p + b).forEach(v => {
    const pr = AS_P[p], ba = AS_B[b], ve = AS_V[v];
    if (b === 'frites' && !['steak_h', 'cordon', 'saucisse', 'chipolata', 'colin', 'oeuf'].includes(p)) return;
    add(`as_${p}_${b}_${v}`, `${pr.N}, ${ba.l} & ${ve.l}`, pr.ph, 10, Math.max(ba.c, 15), 1, ['fr', 'classique', b === 'frites' || b === 'sautees' ? 'gras' : 'leger', b === 'riz' ? 'riz' : b === 'pates' ? 'pates' : 'pdt', 'rapide'], ['p', ba.eq],
      ingJoin(ba.i, pr.i, ve.i, 'huile:10'),
      [ba.st || bst(b === 'pates' ? 'penne' : b), v === 'salade' ? 'Lave la salade et coupe la tomate.' : `Fais cuire les ${ve.l.replace(/ poêlées$/, '')} (à l'eau, à la vapeur ou à la poêle). [10]`, pr.st, 'Sers bien chaud avec un filet d\'huile ou une noisette de beurre.'],
      { ess: essOf(pr.i.split(' ')[0], ba.i.split(' ')[0], ve.i.split(' ')[0]), ap: 3 });
  })));

  /* 28. Repas express (10-15 min) : parfaits pour un midi pressé */
  const XP = [
    ['wrap_jf', 'Wraps jambon-fromage & crudités', 'wrap', 10, 2, 'tortilla:4 jambon:120 emmental:60 salade:0.5 tomate:150', ['Lave la salade, coupe la tomate en rondelles.', 'Garnis les tortillas de jambon, emmental et crudités, puis roule-les.', "Passe-les 2 minutes à la poêle pour faire fondre le fromage si tu veux. [2]"], 'p'],
    ['quesa_jf', 'Quesadillas jambon-fromage & salade', 'quesadilla', 5, 6, 'tortilla:4 jambon:120 emmental:100 salade:0.5', ['Mets jambon et emmental sur une tortilla, couvre d\'une autre.', 'Fais dorer à la poêle sans matière grasse, 3 min par face. [6]', 'Coupe en parts et sers avec la salade.'], 'p'],
    ['pita_thon', 'Pitas thon-crudités', 'gyros', 10, 2, 'pita:4 thon:140 tomate:150 salade:0.5 mayo:30', ['Mélange le thon égoutté avec la mayonnaise.', 'Réchauffe les pitas 1 minute au grille-pain. [2]', 'Garnis-les de thon, salade et tomate.'], ''],
    ['sandw_dinde', 'Sandwichs dinde, emmental & crudités', 'croque_m', 10, 0, 'baguette:1 blanc_dinde:160 emmental:60 salade:0.5 tomate:150 beurre:15', ['Coupe la baguette en deux et beurre-la.', 'Garnis de blanc de dinde, emmental, salade et tomate.'], ''],
    ['oeufs_jt', 'Œufs au plat, jambon & tartines', 'friedegg', 3, 5, 'oeuf:4 jambon:120 pain_c:4 salade:0.5', ['Fais griller le pain.', 'Fais cuire les œufs au plat à la poêle. [4]', 'Sers avec le jambon et un peu de salade.'], 'p'],
    ['omel_jf', 'Omelette jambon-fromage & salade', 'omelette_p', 3, 6, 'oeuf:6 jambon:80 emmental:40 salade:0.5', ['Bats les œufs avec le jambon coupé et l\'emmental.', 'Fais cuire à la poêle à feu moyen. [6]', 'Sers avec la salade.'], 'p'],
    ['riz_oeuf', 'Riz sauté express aux œufs & petits pois', 'friedrice', 5, 12, 'riz:150 oeuf:3 petit_pois:150 soja_s:20', ["Cuis le riz (ou utilise un reste de riz). [11]", 'Fais sauter les petits pois 2 minutes, ajoute le riz.', 'Pousse sur le côté, brouille les œufs, mélange avec la sauce soja. [3]'], 'p'],
    ['sal_rtm', 'Salade express riz, thon & maïs', 'pastasalad', 5, 12, 'riz:150 thon:140 mais:140 tomate:150 huile:15', ['Cuis le riz puis rince-le à l\'eau froide. [11]', 'Mélange avec le thon, le maïs, la tomate en dés et un filet d\'huile.'], ''],
    ['sal_pje', 'Salade de pâtes jambon, emmental & tomates', 'pastasalad', 5, 10, 'coquillettes:200 jambon:120 emmental:60 tomate:200 mayo:20', ["Cuis les coquillettes puis rince-les à l'eau froide. [9]", 'Mélange avec le jambon et la tomate en dés, l\'emmental et un peu de mayonnaise.'], ''],
    ['nouil_x', 'Nouilles sautées express au poulet', 'chowmein', 5, 10, 'nouille_o:250 poulet:250 legumes_w:300 soja_s:30', ['Cuis les nouilles 3 minutes. [3]', 'Fais sauter le poulet en lanières puis les légumes surgelés. [7]', 'Ajoute les nouilles et la sauce soja, mélange.'], 'p'],
    ['gnoc_x', 'Gnocchis poêlés au pesto & jambon cru', 'gnocchi', 2, 8, 'gnocchi:500 pesto:60 jambon_c:80 salade:0.5', ['Fais dorer les gnocchis à la poêle avec un filet d\'huile. [8]', 'Hors du feu, ajoute le pesto et le jambon cru en lanières.'], 'p'],
    ['tart_tm', 'Croque-tartines tomate-mozzarella & salade', 'bruschetta', 5, 8, 'pain_c:6 tomate:200 mozza:125 salade:0.5', ['Garnis les tranches de pain de tomate et de mozzarella.', 'Passe-les au four ou au grille-pain. [8]', 'Sers avec la salade.'], 'f'],
    ['sem_mg', 'Semoule express, merguez & tomates', 'merguez_p', 5, 12, 'semoule:150 merguez:300 tomate:200', ['Fais cuire les merguez à la poêle. [12]', "Verse l'eau bouillante salée sur la semoule, couvre 5 minutes. [5]", 'Sers avec les tomates en dés.'], 'p'],
    ['wrap_px', 'Wraps poulet, crudités & sauce yaourt', 'wrap', 8, 8, 'tortilla:4 poulet:250 salade:0.5 tomate:150 yaourt:100', ['Fais dorer le poulet en lanières. [8]', 'Mélange le yaourt avec sel et poivre.', 'Garnis les tortillas et roule-les.'], 'p'],
    ['pat_tt', 'Pâtes thon-tomate express', 'pomodoro', 3, 11, 'penne:200 thon:140 passata:300 herbes_p:1', ["Cuis les pâtes dans l'eau bouillante salée. [11]", 'Réchauffe le coulis avec le thon émietté et les herbes. [5]', 'Mélange et sers.'], 'p'],
    ['croq_ex', 'Croque-monsieur express & salade', 'croque_m', 5, 8, 'pain_mie:6 jambon:120 emmental:80 beurre:15 salade:0.5', ['Beurre le pain, garnis de jambon et d\'emmental.', 'Fais dorer à la poêle ou au four, 4 min par face. [8]', 'Sers avec la salade.'], 'p']
  ];
  XP.forEach(([k, n, ph, pr, ck, i, st, eq]) => add('xp_' + k, n, ph === 'croque_m' ? '3/3e/Croque_monsieur.jpg' : ph, pr, ck, 1, ['fr', 'rapide', 'express'], [eq], i, st, { ess: essOf(i.split(' ')[0], i.split(' ')[1]), ap: 3 }));

  /* ---------- Petits-déjeuners, desserts & goûters ---------- */
  const FR = { banane: { i: 'banane:150', l: 'banane' }, pomme: { i: 'pomme:150', l: 'pomme' }, poire: { i: 'poire:150', l: 'poire' }, fruits_r: { i: 'fruits_r:150', l: 'fruits rouges' }, orange: { i: 'orange:250', l: 'orange' } };
  const TOP = { miel: { i: 'miel:15', l: 'miel' }, cannelle: { i: 'cannelle:0.5', l: 'cannelle' }, cacao: { i: 'cacao:10', l: 'cacao' }, noix: { i: 'noix:20', l: 'noix' }, amande: { i: 'amande:20', l: 'amandes' } };
  ['banane', 'pomme', 'poire', 'fruits_r'].forEach(f => Object.keys(TOP).forEach(t => add(`pr_${f}_${t}`, `Porridge ${FR[f].l} & ${TOP[t].l}`, 'porridge', 2, 6, 1, ['matin', 'rapide'], ['p'], ingJoin('flocons:100 lait:400', FR[f].i, TOP[t].i), ['Fais chauffer le lait avec les flocons en remuant. [5]', `Ajoute ${FR[f].l === 'fruits rouges' ? 'les fruits rouges' : 'la ' + FR[f].l + ' en morceaux'} et ${TOP[t].l === 'amandes' ? 'les amandes' : 'le ' + TOP[t].l}.`], { ess: ['flocons', ...ids(FR[f].i), ...ids(TOP[t].i)] })));
  ['yaourt', 'fromage_b'].forEach(y => Object.keys(FR).forEach(f => ['granola', 'noix', 'amande', 'miel'].forEach(t => {
    const yi = y === 'yaourt' ? 'yaourt:250' : 'fromage_b:300', ti = t === 'granola' ? 'flocons:60 miel:15' : TOP[t].i;
    add(`bl_${y}_${f}_${t}`, `Bol ${y === 'yaourt' ? 'yaourt grec' : 'fromage blanc'}, ${FR[f].l} & ${t === 'granola' ? 'granola maison' : TOP[t].l}`, y === 'yaourt' ? 'granola' : 'fromage_b', 5, t === 'granola' ? 12 : 0, 1, ['matin', 'dessert', 'rapide'], [t === 'granola' ? 'f' : ''], ingJoin(yi, FR[f].i, ti),
      [t === 'granola' ? 'Mélange flocons et miel, fais dorer au four à 170 °C. [12]' : '', `Verse le ${y === 'yaourt' ? 'yaourt' : 'fromage blanc'} dans des bols, ajoute le fruit coupé et la garniture.`], { ess: [...ids(yi), ...ids(FR[f].i)] });
  })));
  const PC_T = { banane_miel: { i: 'banane:150 miel:20', l: 'banane & miel' }, fruits_r: { i: 'fruits_r:150 sucre:10', l: 'fruits rouges' }, pomme: { i: 'pomme:200 cannelle:0.5 beurre:10', l: 'pommes poêlées à la cannelle' }, choco: { i: 'chocolat:50', l: 'chocolat fondu' }, confiture: { i: 'confiture:40', l: 'confiture' }, citron: { i: 'citron:0.5 sucre:15', l: 'sucre & citron' } };
  Object.keys(PC_T).forEach(t => ['pancakes', 'crepes', 'pain_perdu'].forEach(f => add(`pc_${f}_${t}`, `${f === 'pancakes' ? 'Pancakes' : f === 'crepes' ? 'Crêpes' : 'Pain perdu'} ${PC_T[t].l}`, f === 'pancakes' ? 'pancake' : f === 'crepes' ? 'crepe' : 'frenchtoast', 10, 12, 1, ['matin', 'dessert', 'gouter'], ['p'],
    ingJoin(f === 'pancakes' ? 'farine:150 oeuf:1 lait:200 sucre:15 levure:0.5 beurre:15' : f === 'crepes' ? 'farine:125 oeuf:2 lait:250 sucre:10 beurre:15' : 'pain_mie:4 oeuf:2 lait:150 sucre:15 beurre:15', PC_T[t].i),
    [f === 'pain_perdu' ? 'Bats les œufs avec le lait et le sucre, trempe les tranches de pain.' : 'Prépare la pâte : farine, sucre, œufs puis lait petit à petit.', 'Fais cuire dans une poêle beurrée. [10]', `Sers avec ${PC_T[t].l}.`], { ess: ['farine', 'oeuf', 'lait', ...ids(PC_T[t].i).slice(0, 1)].filter(x => !(f === 'pain_perdu' && x === 'farine')) })));
  const SM = { bfr: { i: 'banane:150 fruits_r:150', l: 'banane & fruits rouges' }, bor: { i: 'banane:150 orange:250', l: 'banane & orange' }, pp: { i: 'pomme:150 poire:150', l: 'pomme & poire' }, fro: { i: 'fruits_r:150 orange:250', l: 'fruits rouges & orange' }, bp: { i: 'banane:150 pomme:150', l: 'banane & pomme' }, pb: { i: 'poire:150 banane:150', l: 'poire & banane' } };
  Object.keys(SM).forEach(s => ['lait', 'yaourt'].forEach(b => add(`sm_${s}_${b}`, `Smoothie ${SM[s].l}${b === 'yaourt' ? ' au yaourt' : ''} & tartine`, 'smoothie', 5, 0, 1, ['matin', 'gouter', 'rapide'], ['m'], ingJoin(SM[s].i, b === 'lait' ? 'lait:300' : 'yaourt_n:2 lait:100', 'pain_c:2'), ['Mixe les fruits avec le ' + (b === 'lait' ? 'lait' : 'yaourt et un peu de lait') + '.', 'Sers avec une tartine de pain complet.'], { ess: ids(SM[s].i) })));
  const TA = { avocat: { i: 'avocat:1 oeuf:2 citron:0.3', l: 'avocat & œuf', ph: 'avotoast' }, chevre: { i: 'chevre:100 miel:15', l: 'chèvre & miel', ph: 'avotoast' }, beurre_miel: { i: 'beurre:15 miel:20 orange:300', l: 'beurre-miel & orange', ph: 'yogurt' }, banane_cac: { i: 'banane:150 beurre_c:30', l: 'banane & beurre de cacahuète', ph: 'avotoast' }, fromage_b: { i: 'fromage_b:200 confiture:30', l: 'fromage blanc & confiture', ph: 'fromage_b' }, oeuf_tomate: { i: 'oeuf:2 tomate:200', l: 'œuf au plat & tomate', ph: 'friedegg' } };
  Object.keys(TA).forEach(t => add(`ta_${t}`, `Tartines ${TA[t].l}`, TA[t].ph, 5, 5, 1, ['matin', 'rapide'], ['p'], ingJoin('pain_c:4', TA[t].i), ['Fais griller le pain.', `Garnis de ${TA[t].l}.`], { ess: ids(TA[t].i).slice(0, 1) }));
  const DF = { pomme: { i: 'pomme:600', l: 'pommes' }, poire: { i: 'poire:600', l: 'poires' }, fruits_r: { i: 'fruits_r:400', l: 'fruits rouges' }, pp: { i: 'pomme:300 poire:300', l: 'pommes & poires' }, pfr: { i: 'pomme:400 fruits_r:200', l: 'pommes & fruits rouges' }, banane: { i: 'banane:400 chocolat:50', l: 'banane & chocolat' } };
  Object.keys(DF).forEach(f => {
    add(`cb_${f}`, `Crumble ${DF[f].l}`, 'crumble', 15, 30, 1, ['dessert', 'fr'], ['f'], ingJoin(DF[f].i, 'farine:80 beurre:60 sucre:60'), ['Mets les fruits coupés dans un plat.', 'Sable du bout des doigts la farine, le sucre et le beurre, puis couvre les fruits.', 'Enfourne à 180 °C. [30]'], { b: 4, ess: ids(DF[f].i) });
    if (f !== 'banane') add(`cp_${f}`, `Compote ${de(DF[f].l)} maison`, 'compote', 10, 20, 1, ['dessert', 'gouter', 'leger'], ['p'], ingJoin(DF[f].i.replace(/:(\d+)/g, (m, q) => ':' + q * 1.5), 'sucre:20 cannelle:0.5'), ['Coupe les fruits en morceaux.', "Fais-les cuire à couvert avec un fond d'eau, le sucre et la cannelle. [20]", 'Écrase à la fourchette.'], { b: 6, ess: ids(DF[f].i) });
    add(`cf_${f}`, `Clafoutis ${f === 'banane' ? 'banane-chocolat' : 'aux ' + DF[f].l}`, 'clafoutis', 10, 35, 1, ['dessert', 'fr'], ['f'], ingJoin(DF[f].i, 'oeuf:3 lait:250 farine:60 sucre:70 beurre:10'), ['Beurre un plat et étale les fruits.', 'Bats les œufs et le sucre, ajoute la farine puis le lait.', 'Verse sur les fruits et enfourne à 180 °C. [35]'], { b: 6, ess: [...ids(DF[f].i), 'oeuf'] });
    add(`fa_${f}`, `Fruits au four : ${DF[f].l} & cannelle`, f === 'pomme' ? 'bakedapple' : 'fruitsalad', 10, 25, 1, ['dessert', 'leger'], ['f'], ingJoin(DF[f].i, 'beurre:15 sucre:15 cannelle:0.5'), ['Coupe les fruits en gros morceaux dans un plat.', 'Ajoute beurre, sucre et cannelle.', 'Enfourne à 180 °C. [25]'], { b: 4, ess: ids(DF[f].i) });
  });
  const GY = { nature: { i: '', l: 'nature' }, citron: { i: 'citron:1', l: 'au citron' }, pomme: { i: 'pomme:300', l: 'aux pommes' }, choco: { i: 'chocolat:100', l: 'aux pépites de chocolat' }, fruits_r: { i: 'fruits_r:200', l: 'aux fruits rouges' }, banane: { i: 'banane:250', l: 'à la banane' } };
  Object.keys(GY).forEach(g => {
    add(`gy_${g}`, `Gâteau au yaourt ${GY[g].l}`, 'yogcake', 10, 35, 1, ['dessert', 'gouter', 'fr'], ['f'], ingJoin('yaourt_n:1 farine:250 sucre:150 oeuf:3 huile:80 levure:1', GY[g].i), ['Mélange le yaourt, le sucre, les œufs, la farine, la levure et l\'huile (mesurés avec le pot).', GY[g].i ? 'Ajoute la garniture.' : '', 'Verse dans un moule et enfourne à 180 °C. [35]'], { b: 8, ess: ['yaourt_n', 'farine', 'oeuf', ...ids(GY[g].i)] });
    if (g !== 'nature') add(`mf_${g}`, `Muffins ${GY[g].l}`, 'muffin', 15, 22, 1, ['gouter', 'matin', 'us'], ['f'], ingJoin('farine:200 sucre:100 oeuf:2 lait:150 huile:80 levure:1', GY[g].i), ['Mélange les ingrédients secs, puis les liquides sans trop travailler.', 'Ajoute la garniture.', 'Remplis des moules et enfourne à 180 °C. [22]'], { b: 10, ess: ['farine', 'oeuf', ...ids(GY[g].i)] });
  });
  Object.keys(FR).forEach(f => ['yaourt_n', 'fromage_b'].forEach(y => add(`yf_${f}_${y}`, `${y === 'yaourt_n' ? 'Yaourt' : 'Fromage blanc'} & ${FR[f].l}`, y === 'yaourt_n' ? 'yogurt' : 'fromage_b', 2, 0, 1, ['gouter', 'dessert', 'rapide', 'leger'], [''], ingJoin(y === 'yaourt_n' ? 'yaourt_n:2' : 'fromage_b:200', FR[f].i), ['Sers le ' + (y === 'yaourt_n' ? 'yaourt' : 'fromage blanc') + ' avec le fruit coupé.'], { ess: [y, ...ids(FR[f].i)] })));
})();

/* Carottes râpées (crues) ≠ carottes cuites : un ingrédient à part, pour pouvoir aimer l'un et pas l'autre. */
(function () {
  const RX = /carottes? râpées?|râpe[rz]? (la |les )?carottes?|carottes?,? (finement )?râpé|carotte .{0,20}râp/i;
  RECIPES.forEach(r => { if (/(^| )carotte:/.test(r.ingStr) && (RX.test(r.name) || RX.test(JSON.stringify(r.steps)))) r.ingStr = r.ingStr.replace(/(^| )carotte:/, '$1carotte_r:'); });
})();
