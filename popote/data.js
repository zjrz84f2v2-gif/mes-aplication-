/* Popote — données : ingrédients, recettes, catalogues.
   Prix = estimations moyennes nationales par paquet (pas des prix réels de magasin).
   Photos = Wikimedia Commons (licences libres), une photo différente par recette. */

// id|nom|rayon|unité|qté paquet|libellé paquet|prix estimé|allergènes|traces|mots-clés|régime (m viande, p porc, f poisson, c fruits de mer, l laitier, o œuf, a alcool)
const ING_RAW = `
oignon|Oignon|fl|g|1000|filet 1 kg|1.49|||oignon,oignon jaune|
oignon_r|Oignon rouge|fl|g|500|filet 500 g|1.39|||oignon rouge,oignon|
oignon_v|Oignon nouveau|fl|pc:botte|1|1 botte|0.99|||oignon nouveau,oignon,ciboulette|
echalote|Échalote|fl|g|250|sachet 250 g|1.49|||echalote|
ail|Ail|fl|pc:gousse|10|1 tête|0.69|||ail|
carotte|Carotte|fl|g|1000|sachet 1 kg|1.29|||carotte|
carotte_r|Carottes râpées|fl|g|500|sachet 500 g|1.79|||carottes rapees|
pdt|Pomme de terre|fl|g|2500|filet 2,5 kg|2.99|||pomme de terre,patate|
tomate|Tomate|fl|g|1000|1 kg|2.79|||tomate|
tomate_c|Tomates cerises|fl|g|250|barquette 250 g|1.79|||tomate,tomate cerise|
courgette|Courgette|fl|g|1000|1 kg|2.19|||courgette|
aubergine|Aubergine|fl|g|350|1 pièce|1.29|||aubergine|
poivron|Poivron|fl|g|500|sachet de 3|2.49|||poivron|
poireau|Poireau|fl|g|1000|botte 1 kg|2.29|||poireau|
champi|Champignons de Paris|fl|g|250|barquette 250 g|1.59|||champignon|
epinard|Épinards frais|fl|g|300|sachet 300 g|1.99|||epinard|
salade|Salade (laitue)|fl|pc:salade|1|1 pièce|0.99|||laitue,salade|
romaine|Salade romaine|fl|pc:cœur|2|2 cœurs|1.69|||laitue,salade,romaine|
concombre|Concombre|fl|pc:concombre|1|1 pièce|0.89|||concombre|
courge|Courge butternut|fl|g|1200|1 pièce|2.29|||courge,potiron,butternut|
chou_fleur|Chou-fleur|fl|pc:chou-fleur|1|1 pièce|2.19|||chou-fleur,chou|
haricot_v|Haricots verts|fl|g|500|500 g|2.49|||haricot vert|
citron|Citron|fl|pc:citron|4|filet de 4|1.79|||citron|
citron_v|Citron vert|fl|pc:citron vert|3|filet de 3|1.29|||citron vert,citron|
avocat|Avocat|fl|pc:avocat|1|1 pièce|0.99|||avocat|
celeri|Céleri branche|fl|g|500|1 pied|1.59|celeri||celeri|
persil|Persil frais|fl|pc:botte|1|1 botte|0.99|||persil|
coriandre|Coriandre fraîche|fl|pc:botte|1|1 botte|0.99|||coriandre|
basilic|Basilic frais|fl|pc:pot|1|1 pot|1.99|||basilic|
menthe|Menthe fraîche|fl|pc:botte|1|1 botte|0.99|||menthe|
sauge|Sauge fraîche|fl|pc:barquette|1|1 barquette|1.49|||sauge|
gingembre|Gingembre frais|fl|g|150|1 morceau|0.89|||gingembre|
piment|Piment frais|fl|pc:piment|4|sachet de 4|0.99|||piment|
soja_g|Pousses de soja|fl|g|200|sachet 200 g|1.29|||pousse de soja,germe|
navet|Navet|fl|g|500|botte 500 g|1.49|||navet|
poulet|Blanc de poulet|bo|g|500|barquette 500 g|6.49|||poulet,volaille,viande|m
cuisse|Cuisses de poulet|bo|g|1000|barquette 1 kg|5.49|||poulet,volaille,viande|m
poulet_e|Poulet entier|bo|g|1400|1 poulet (~1,4 kg)|8.49|||poulet,volaille,viande|m
boeuf_h|Bœuf haché 5 %|bo|g|500|barquette 500 g|6.29|||boeuf,viande,viande hachee|m
boeuf_b|Bœuf à braiser|bo|g|1000|barquette 1 kg|13.90|||boeuf,viande|m
boeuf_p|Bœuf pour pot-au-feu|bo|g|1200|barquette 1,2 kg|12.90|||boeuf,viande|m
veau|Veau pour blanquette|bo|g|800|barquette 800 g|14.50|||veau,viande|m
porc_ps|Petit salé (porc demi-sel)|bo|g|600|barquette 600 g|6.49|||porc,viande|mp
canard|Cuisses de canard confites|bo|pc:cuisse|2|boîte de 2|8.90|||canard,viande|m
lardons|Lardons fumés|ch|g|200|2 × 100 g|1.95|||lardon,porc,viande|mp
jambon|Jambon blanc|ch|g|160|4 tranches|2.29|||jambon,porc,viande|mp
chorizo|Chorizo|ch|g|250|1 chorizo|2.89|||chorizo,porc,viande|mp
saucisse|Saucisses de Toulouse|ch|g|500|4 saucisses|4.49|||saucisse,porc,viande|mp
saucisse_f|Saucisses fumées|ch|g|280|2 saucisses|3.49|||saucisse,porc,viande|mp
cabillaud|Dos de cabillaud|po|g|300|2 pavés|6.49|poisson||cabillaud,poisson|f
morue|Morue salée|po|g|400|400 g|8.90|poisson||morue,poisson|f
crevette|Crevettes décortiquées|po|g|200|barquette 200 g|4.49|crustaces||crevette,fruits de mer|c
thon|Thon au naturel|co|g|140|1 boîte|1.89|poisson||thon,poisson|f
anchois|Anchois à l'huile|co|g|50|1 petite boîte|1.59|poisson||anchois,poisson|f
oeuf|Œufs|cr|pc:œuf|6|boîte de 6|2.09|oeufs||oeuf|o
beurre|Beurre doux|cr|g|250|plaquette 250 g|2.59|lait||beurre,lait|l
creme|Crème fraîche épaisse|cr|ml|200|pot 20 cl|1.19|lait||creme,creme fraiche,lait|l
creme_l|Crème liquide|cr|ml|200|brique 20 cl|0.99|lait||creme,lait|l
lait|Lait demi-écrémé|cr|ml|1000|bouteille 1 L|1.05|lait||lait|l
yaourt|Yaourt grec|cr|g|500|pot 500 g|2.19|lait||yaourt,lait|l
pate_b|Pâte brisée|cr|pc:rouleau|1|1 rouleau|1.29|gluten,lait||pate brisee,ble,beurre|l
pate_p|Pâte à pizza|cr|pc:rouleau|1|1 rouleau|1.49|gluten||pate a pizza,ble|
gnocchi|Gnocchis frais|cr|g|500|sachet 500 g|1.59|gluten|oeufs,lait|gnocchi,ble|
tofu|Tofu nature|cr|g|200|bloc 200 g|2.29|soja||tofu,soja|
feta|Feta|fr|g|200|200 g|2.39|lait||feta,fromage,fromage de brebis|l
mozza|Mozzarella|fr|g|125|boule 125 g|0.95|lait||mozzarella,fromage|l
parmesan|Parmesan|fr|g|100|100 g|2.89|lait||parmesan,fromage|l
emmental|Emmental râpé|fr|g|200|sachet 200 g|1.95|lait||emmental,gruyere,fromage|l
reblochon|Reblochon|fr|g|450|1 reblochon|6.49|lait||reblochon,fromage|l
cheddar|Cheddar|fr|g|200|200 g|2.59|lait||cheddar,fromage|l
riz|Riz long|fe|g|1000|paquet 1 kg|1.89|||riz|
basmati|Riz basmati|fe|g|1000|paquet 1 kg|2.39|||riz,riz basmati|
arborio|Riz rond (risotto)|fe|g|500|paquet 500 g|2.29|||riz|
spaghetti|Spaghetti|fe|g|500|paquet 500 g|0.95|gluten||pates,spaghetti,ble|
tagliatelle|Tagliatelles aux œufs|fe|g|500|paquet 500 g|1.59|gluten,oeufs||pates,ble,oeuf|o
penne|Penne|fe|g|500|paquet 500 g|0.95|gluten||pates,ble|
macaroni|Macaronis|fe|g|500|paquet 500 g|0.95|gluten||pates,ble|
lasagne|Feuilles de lasagnes|fe|g|500|paquet 500 g|1.49|gluten||pates,lasagne,ble|
semoule|Semoule moyenne|fe|g|1000|paquet 1 kg|1.59|gluten||semoule,couscous,ble|
boulgour|Boulgour|fe|g|500|paquet 500 g|1.49|gluten||boulgour,ble|
farine|Farine de blé|fe|g|1000|paquet 1 kg|0.85|gluten||farine,ble|
lentille_v|Lentilles vertes|fe|g|500|paquet 500 g|1.69|||lentille|
lentille_c|Lentilles corail|fe|g|500|paquet 500 g|2.09|||lentille|
nouille_r|Nouilles de riz|mo|g|400|paquet 400 g|2.19|||nouille|
nouille_o|Nouilles aux œufs|mo|g|250|paquet 250 g|1.79|gluten,oeufs||nouille,ble,oeuf|o
pois_ch|Pois chiches (boîte)|co|g|400|boîte 400 g|0.79|||pois chiche|
haricot_r|Haricots rouges (boîte)|co|g|400|boîte 400 g|0.85|||haricot rouge|
haricot_b|Haricots blancs (boîte)|co|g|800|boîte 800 g|1.39|||haricot blanc|
tomate_cc|Tomates concassées|co|g|400|boîte 400 g|0.85|||tomate,sauce tomate|
passata|Coulis de tomate|co|ml|700|bouteille 70 cl|1.19|||tomate,sauce tomate|
concentre|Concentré de tomate|co|g|140|petite boîte|0.65|||tomate|
mais|Maïs doux (boîte)|co|g|285|boîte 285 g|0.89|||mais|
olive|Olives noires|co|g|150|bocal 150 g|1.59|||olive|
petit_pois|Petits pois surgelés|su|g|1000|sachet 1 kg|1.89|||petit pois|
huile_o|Huile d'olive|ep|ml|1000|bouteille 1 L|7.49|||huile,huile d'olive|
huile|Huile de tournesol|ep|ml|1000|bouteille 1 L|2.39|||huile|
moutarde|Moutarde de Dijon|ep|g|200|pot 200 g|1.19|moutarde||moutarde|
mayo|Mayonnaise|ep|g|235|pot 235 g|1.79|oeufs,moutarde||mayonnaise,oeuf,moutarde|o
bouillon|Bouillon cube (légumes)|ep|pc:cube|10|boîte de 10|1.29|celeri|gluten|bouillon,celeri|
pesto|Pesto au basilic|ep|g|190|bocal 190 g|2.39|lait,fruits_coque||pesto,pignon,parmesan,fromage,basilic,ail|l
cacahuete|Cacahuètes grillées|ep|g|200|sachet 200 g|1.99|arachides||cacahuete|
sesame|Graines de sésame|ep|g|100|sachet 100 g|1.49|sesame||sesame|
sucre|Sucre en poudre|ep|g|1000|paquet 1 kg|1.19|||sucre|
soja_s|Sauce soja|mo|ml|250|bouteille 25 cl|2.09|soja,gluten||sauce soja,soja|
nuoc_mam|Sauce nuoc-mâm|mo|ml|200|bouteille 20 cl|1.99|poisson||nuoc mam,poisson|f
miso|Pâte miso|mo|g|200|pot 200 g|3.49|soja||miso,soja|
wakame|Algues wakame séchées|mo|g|30|sachet 30 g|2.49|||algue|
curry_p|Pâte de curry vert|mo|g|100|pot 100 g|2.49||crustaces|curry,piment,sauce curry|
lait_coco|Lait de coco|mo|ml|400|boîte 40 cl|1.35|||coco|
gochujang|Sauce gochujang|mo|g|200|pot 200 g|3.49|soja,gluten||gochujang,piment,soja|
tortilla|Tortillas de blé|mo|pc:tortilla|8|paquet de 8|1.89|gluten||tortilla,ble|
baguette|Baguette|bl|pc:baguette|1|1 baguette|0.95|gluten||pain,ble|
pain_mie|Pain de mie|bl|pc:tranche|14|paquet de 14 tranches|1.39|gluten,lait|soja,sesame|pain,pain de mie,ble|
pain_b|Pains à burger|bl|pc:pain|4|paquet de 4|1.59|gluten,sesame,oeufs,lait||pain,ble,sesame|
pita|Pains pita|bl|pc:pita|6|paquet de 6|1.59|gluten|sesame|pain,ble|
vin_r|Vin rouge|bv|ml|750|bouteille 75 cl|4.49|sulfites||vin,alcool|a
vin_b|Vin blanc sec|bv|ml|750|bouteille 75 cl|3.99|sulfites||vin,alcool|a
cumin|Cumin moulu|es|pc:c. à café|30|1 pot|1.49|||cumin|
paprika|Paprika|es|pc:c. à café|30|1 pot|1.49|||paprika|
curry_e|Curry en poudre|es|pc:c. à café|30|1 pot|1.49||moutarde,celeri|curry|
garam|Garam masala|es|pc:c. à café|30|1 pot|1.89|||garam masala|
herbes_p|Herbes de Provence|es|pc:c. à café|30|1 pot|1.29|||herbes de provence,thym,romarin|
muscade|Noix de muscade moulue|es|pc:pincée|60|1 pot|1.59|||muscade|
piment_p|Piment en poudre|es|pc:c. à café|30|1 pot|1.49|||piment|
cannelle|Cannelle|es|pc:c. à café|30|1 pot|1.49|||cannelle|
ras|Ras el hanout|es|pc:c. à café|30|1 pot|1.79|||ras el hanout|
origan|Origan séché|es|pc:c. à café|30|1 pot|1.29|||origan|
bouquet|Bouquet garni|es|pc:bouquet|6|boîte de 6|1.39|||thym,laurier|
dinde|Escalopes de dinde|bo|g|500|barquette 500 g|6.29|||dinde,volaille,viande|m
porc_f|Échine de porc|bo|g|500|barquette 500 g|4.99|||porc,viande|mp
boeuf_e|Émincé de bœuf|bo|g|400|barquette 400 g|7.29|||boeuf,viande|m
steak_h|Steaks hachés 5 %|bo|pc:steak|4|boîte de 4 (400 g)|4.49|||boeuf,viande,viande hachee,steak hache|m
steak|Steaks de bœuf|bo|g|300|2 steaks (300 g)|7.49|||boeuf,viande,steak|m
merguez|Merguez|ch|g|400|6 merguez|3.99|||merguez,viande,boeuf,agneau|m
saumon|Pavés de saumon|po|g|250|2 pavés|5.99|poisson||saumon,poisson|f
colin|Filets de colin|su|g|400|sachet 400 g (surgelé)|3.99|poisson||colin,lieu,poisson|f
poisson_pane|Poisson pané|su|pc:pièce|10|boîte de 10 (surgelé)|2.99|poisson,gluten|lait|poisson pane,poisson,ble|f
frites|Frites au four|su|g|1000|sachet 1 kg (surgelé)|1.79|||frite,pomme de terre|
epinard_s|Épinards hachés|su|g|1000|sachet 1 kg (surgelé)|1.99|||epinard|
haricot_v_s|Haricots verts|su|g|1000|sachet 1 kg (surgelé)|1.99|||haricot vert|
fruits_r|Fruits rouges|su|g|500|sachet 500 g (surgelé)|2.99|||fruits rouges,fraise,framboise,myrtille|
patate_d|Patate douce|fl|g|1000|1 kg|2.79|||patate douce|
brocoli|Brocoli|fl|g|500|1 pièce|1.79|||brocoli,chou|
chou|Chou vert|fl|pc:chou|1|1 pièce|1.89|||chou|
pomme|Pommes|fl|g|1500|sachet 1,5 kg|2.49|||pomme|
banane|Bananes|fl|g|1000|1 kg|1.79|||banane|
poire|Poires|fl|g|1000|1 kg|2.79|||poire|
orange|Oranges|fl|g|2000|filet 2 kg|2.99|||orange|
quinoa|Quinoa|fe|g|500|paquet 500 g|2.99|||quinoa|
fusilli|Fusilli|fe|g|500|paquet 500 g|0.95|gluten||pates,ble|
flocons|Flocons d'avoine|fe|g|500|paquet 500 g|1.19|gluten||avoine,flocons d'avoine|
polenta|Polenta|fe|g|500|paquet 500 g|1.69|||polenta,mais|
pois_c|Pois cassés|fe|g|500|paquet 500 g|1.49|||pois casse|
chapelure|Chapelure|ep|g|250|paquet 250 g|0.99|gluten||chapelure,ble|
miel|Miel|ep|g|250|pot 250 g|3.49|||miel|
bbq|Sauce barbecue|ep|g|300|flacon 300 g|1.89|||sauce barbecue|
ketchup|Ketchup|ep|g|560|flacon 560 g|1.79|||ketchup|
vinaigre|Vinaigre de vin|ep|ml|500|bouteille 50 cl|0.99|sulfites||vinaigre|
beurre_c|Beurre de cacahuète|ep|g|350|pot 350 g|2.99|arachides||cacahuete,beurre de cacahuete|
chips_t|Chips de maïs (tortilla)|ep|g|200|sachet 200 g|1.79|||chips,mais|
chocolat|Chocolat noir pâtissier|ep|g|200|tablette 200 g|1.99||lait,fruits_coque,soja|chocolat|
cacao|Cacao en poudre|ep|g|250|boîte 250 g|2.49|||cacao,chocolat|
levure|Levure chimique|ep|pc:sachet|6|6 sachets|0.89|||levure|
vanille|Sucre vanillé|ep|pc:sachet|10|10 sachets|0.99|||vanille|
confiture|Confiture|ep|g|370|pot 370 g|1.89|||confiture|
amande|Amandes en poudre|ep|g|125|sachet 125 g|1.89|fruits_coque||amande|
noix|Cerneaux de noix|ep|g|100|sachet 100 g|2.29|fruits_coque||noix|
agar|Agar-agar|ep|pc:sachet|5|5 sachets|2.49|||agar|
boudoir|Biscuits cuillère|ep|g|200|paquet 200 g|1.89|gluten,oeufs||biscuit,ble,oeuf|o
cafe|Café soluble|ep|g|100|pot 100 g|3.49|||cafe|
chevre|Bûche de chèvre|fr|g|180|bûche 180 g|2.29|lait||fromage de chevre,chevre,fromage|l
raclette|Fromage à raclette|fr|g|400|barquette 400 g|5.49|lait||raclette,fromage|l
mascarpone|Mascarpone|cr|g|250|pot 250 g|2.49|lait||mascarpone,fromage,lait|l
yaourt_n|Yaourts nature|cr|pc:yaourt|8|8 × 125 g|1.69|lait||yaourt,lait|l
fromage_b|Fromage blanc|cr|g|1000|pot 1 kg|2.29|lait||fromage blanc,lait|l
pate_f|Pâte feuilletée|cr|pc:rouleau|1|1 rouleau|1.29|gluten||pate feuilletee,ble|
choucroute|Choucroute cuite|cr|g|1000|barquette 1 kg|3.49|||choucroute,chou|
pain_c|Pain complet|bl|pc:tranche|16|paquet 500 g|1.69|gluten|sesame|pain,ble|
bacon|Bacon en tranches|ch|g|120|barquette 120 g|1.89|||bacon,porc,viande|mp
chipolata|Chipolatas|bo|g|400|barquette de 6 (400 g)|3.49|||chipolata,saucisse,porc,viande|mp
knacki|Saucisses de Strasbourg|ch|pc:saucisse|10|paquet de 10 (350 g)|2.29|||saucisse de strasbourg,knacki,saucisse,porc,viande|mp
cordon|Cordons bleus de dinde|bo|pc:cordon bleu|4|boîte de 4|3.49|gluten,lait|oeufs|cordon bleu,dinde,volaille,viande|m
nuggets|Nuggets de poulet|su|g|500|sachet 500 g (surgelé)|3.29|gluten||nugget,poulet,volaille,viande|m
cote_porc|Côtes de porc|bo|g|600|barquette de 4 (600 g)|4.99|||cote de porc,porc,viande|mp
jambon_c|Jambon cru|ch|g|120|barquette 6 tranches|2.49|||jambon cru,jambon,porc,viande|mp
blanc_dinde|Blanc de dinde en tranches|ch|g|160|4 tranches|2.19|||blanc de dinde,dinde,volaille,viande|m
sardine|Sardines à l'huile|co|g|135|boîte 135 g|1.29|poisson||sardine,poisson|f
maquereau|Maquereau à la tomate (boîte)|co|g|176|boîte 176 g|1.69|poisson||maquereau,poisson|f
surimi|Surimi|cr|g|250|paquet 250 g|1.79|poisson,oeufs,gluten|crustaces|surimi,poisson|f
comte|Comté|fr|g|200|morceau 200 g|3.19|lait||comte,fromage|l
burrata|Burrata|fr|g|125|1 burrata 125 g|1.99|lait||burrata,mozzarella,fromage|l
ricotta|Ricotta|fr|g|250|pot 250 g|1.89|lait||ricotta,fromage|l
boursin|Fromage frais ail & fines herbes|fr|g|150|boîte 150 g|1.99|lait||fromage frais,boursin,fromage|l
raviolis|Raviolis frais au fromage|cr|g|500|2 × 250 g|2.99|gluten,oeufs,lait||ravioli,raviole,pates,fromage,ble|
tortellini|Tortellinis au jambon|cr|g|500|2 × 250 g|3.19|gluten,oeufs,lait||tortellini,pates,jambon,ble|p
coquillettes|Coquillettes|fe|g|500|paquet 500 g|0.89|gluten||coquillette,pates,ble|
legumes_p|Poêlée de légumes|su|g|1000|sachet 1 kg (surgelé)|2.49|||poelee de legumes,legumes|
legumes_w|Légumes pour wok|su|g|750|sachet 750 g (surgelé)|2.29|||legumes wok,legumes|
champi_b|Champignons émincés (boîte)|co|g|230|boîte 230 g|1.09|||champignon|
pesto_r|Pesto rouge|ep|g|190|pot 190 g|2.29|lait|fruits_coque|pesto rouge,pesto|l
radis|Radis|fl|pc:botte|1|1 botte|1.29|||radis|
betterave|Betteraves cuites|fl|g|500|sachet 500 g|1.19|||betterave|
pain_hd|Pains à hot-dog|bl|pc:pain|6|paquet de 6|1.49|gluten|lait,sesame|pain hot dog,pain,ble|
`;

const AISLES = {fl:'Fruits & légumes',bo:'Boucherie & volaille',ch:'Charcuterie',po:'Poissonnerie',cr:'Crèmerie & frais',fr:'Fromages',fe:'Pâtes, riz & féculents',co:'Conserves',mo:'Produits du monde',ep:'Épicerie & sauces',es:'Épices & herbes',su:'Surgelés',bl:'Boulangerie',bv:'Boissons'};
const AISLE_ORDER = ['fl','bl','bo','ch','po','cr','fr','fe','co','ep','mo','es','su','bv','xx'];

const ALLERGENS = [
 ['gluten','Gluten','🌾'],['crustaces','Crustacés','🦐'],['oeufs','Œufs','🥚'],['poisson','Poisson','🐟'],
 ['arachides','Arachides','🥜'],['soja','Soja','🫘'],['lait','Lait (et lactose)','🥛'],['fruits_coque','Fruits à coque','🌰'],
 ['celeri','Céleri','🥬'],['moutarde','Moutarde','🟡'],['sesame','Sésame','⚪'],['sulfites','Sulfites','🍷'],
 ['lupin','Lupin','🌼'],['mollusques','Mollusques','🦪']];

const STORES = [['E.Leclerc',.95,'#0067B1'],['Carrefour',1,'#1E4FA0'],['Lidl',.88,'#0050AA'],['Aldi',.87,'#00285E'],['Intermarché',.99,'#E2001A'],['Auchan',.98,'#E3001B'],['Super U',1,'#D0021B'],['Hyper U',.97,'#D0021B'],['Monoprix',1.22,'#E4002B'],['Franprix',1.25,'#F28B00'],['Grand Frais',.98,'#2E8B3D'],['Autre',1,'#6B4E3A']];

const DIETS = [['none','Je mange de tout','🍽️'],['vege','Végétarien','🥕'],['vegan','Vegan','🌱'],['pesco','Pescétarien','🐟'],['noporc','Sans porc','🚫'],['halal','Halal (sans porc ni alcool)','☪️'],['noalc','Sans alcool','🧃']];
const DIET_FLAGS = {none:'',vege:'mpfc',vegan:'mpfclo',pesco:'mp',noporc:'p',halal:'pa',noalc:'a'};

const LIKES = [['🍝','Pâtes','pates'],['🍚','Riz','riz'],['🥔','Pommes de terre','pdt'],['🍗','Poulet','poulet'],['🥩','Bœuf','boeuf'],['🥓','Porc','porc'],['🐟','Poisson','poisson'],['🦐','Fruits de mer','fdm'],['🥚','Œufs','oeuf'],['🧀','Fromage','fromage'],['🥦','Légumes','legumes'],['🫘','Légumineuses','legumineuse'],['🍲','Soupes','soupe'],['🥗','Salades','salade'],['🌯','Street food','streetfood'],['🫕','Plats mijotés','mijote'],['🧑‍🍳','Gratins & four','four'],['🌶️','Épicé','epice'],['🥖','Cuisine française','fr'],['🍕','Italienne','it'],['🥢','Asiatique','as'],['🍛','Indienne','in'],['🌮','Mexicaine','mx'],['🫒','Méditerranée & Orient','me'],['🥘','Espagnole','es'],['🍔','Américaine','us'],['🌍','Africaine','af'],['⚡','Rapide','rapide'],['🌿','Léger','leger'],['🛋️','Réconfortant','reconfort'],['🥡','Bon en restes','restes']];

const AVERSIONS = {
'Légumes':'Ail, Artichaut, Asperge, Aubergine, Avocat, Betterave, Blette, Brocoli, Butternut, Carotte, Carottes râpées, Céleri, Céleri-rave, Champignon, Chou, Chou-fleur, Chou de Bruxelles, Chou rouge, Chou kale, Concombre, Cornichon, Courge, Courgette, Cresson, Échalote, Endive, Épinard, Fenouil, Germe, Haricot vert, Laitue, Mâche, Maïs, Navet, Oignon, Oignon rouge, Oignon nouveau, Okra, Olive, Pak choï, Panais, Patate douce, Petit pois, Piment, Poireau, Poivron, Pomme de terre, Potiron, Pousse de soja, Radis, Roquette, Rutabaga, Salade, Salsifis, Tomate, Tomate cerise, Topinambour, Algue, Câpre, Cœur de palmier',
'Fruits':'Abricot, Ananas, Banane, Cassis, Cerise, Citron, Citron vert, Clémentine, Coco, Coing, Datte, Figue, Fraise, Framboise, Fruit de la passion, Goyave, Grenade, Groseille, Kaki, Kiwi, Litchi, Mangue, Melon, Mirabelle, Mûre, Myrtille, Nectarine, Orange, Pamplemousse, Papaye, Pastèque, Pêche, Physalis, Poire, Pomme, Prune, Pruneau, Raisin, Raisin sec, Rhubarbe',
'Viandes':'Viande, Bœuf, Veau, Porc, Agneau, Mouton, Poulet, Volaille, Dinde, Canard, Lapin, Cheval, Gibier, Viande hachée, Lardon, Jambon, Bacon, Saucisse, Chorizo, Merguez, Saucisson, Abats, Foie, Rognon, Boudin, Andouillette, Pâté, Rillettes, Foie gras, Caille, Pintade',
'Poissons & fruits de mer':'Poisson, Saumon, Thon, Cabillaud, Colin, Merlu, Sardine, Maquereau, Hareng, Anchois, Truite, Sole, Dorade, Bar, Lieu, Morue, Raie, Surimi, Fruits de mer, Crevette, Crabe, Homard, Langoustine, Moule, Huître, Coquille Saint-Jacques, Calamar, Poulpe, Seiche, Bulot, Œufs de poisson, Nuoc-mâm',
'Laitiers & œufs':'Lait, Beurre, Crème, Crème fraîche, Yaourt, Fromage blanc, Œuf, Fromage, Fromage de chèvre, Fromage de brebis, Fromage bleu, Roquefort, Camembert, Brie, Comté, Emmental, Gruyère, Raclette, Reblochon, Mozzarella, Parmesan, Feta, Ricotta, Mascarpone, Cheddar, Munster, Mimolette',
'Féculents & céréales':'Pâtes, Riz, Riz basmati, Semoule, Couscous, Boulgour, Quinoa, Blé, Pain, Pain de mie, Tortilla, Nouille, Gnocchi, Lasagne, Polenta, Sarrasin, Avoine, Orge, Épeautre, Seigle, Farine',
'Légumineuses':'Lentille, Pois chiche, Haricot rouge, Haricot blanc, Haricot noir, Fève, Pois cassé, Flageolet, Soja, Tofu, Edamame, Lupin',
'Herbes & épices':'Persil, Coriandre, Basilic, Menthe, Ciboulette, Aneth, Estragon, Thym, Romarin, Laurier, Sauge, Origan, Herbes de Provence, Cumin, Curry, Paprika, Poivre, Cannelle, Muscade, Gingembre, Curcuma, Safran, Cardamome, Clou de girofle, Anis, Badiane, Ras el hanout, Garam masala, Wasabi, Raifort, Sésame, Pavot, Fenugrec',
'Sauces & condiments':'Moutarde, Mayonnaise, Ketchup, Vinaigre, Sauce soja, Pesto, Sauce tomate, Harissa, Tabasco, Sauce barbecue, Miso, Aïoli, Tapenade, Houmous, Tahini, Bouillon, Gochujang, Sauce curry, Vin, Alcool, Bière, Sucre, Miel',
'Fruits secs & graines':'Amande, Noisette, Noix, Noix de cajou, Pistache, Cacahuète, Pignon, Noix de pécan, Noix de macadamia, Noix du Brésil, Graine de tournesol, Graine de courge, Graine de lin, Chia, Coco râpée',
'Autres':'Chocolat, Café, Gélatine, Levure, Friture, Plats très gras'
};

const EQUIP = [['p','Plaques de cuisson','🔥'],['f','Four','♨️'],['m','Mixeur','🌀'],['mo','Micro-ondes','📡'],['af','Airfryer','💨'],['cm','Cocotte-minute','🥘'],['ro','Robot multifonction','🤖']];
const STAPLES = ['huile_o','huile','farine','sucre','riz','basmati','spaghetti','penne','moutarde','bouillon','soja_s','concentre','cumin','paprika','curry_e','garam','herbes_p','muscade','piment_p','cannelle','ras','origan','bouquet'];

/* Recettes — quantités pour b portions (2 par défaut). [n] dans une étape = minuteur de n minutes.
   photo : chemin Wikimedia Commons ; « ! » devant = image d'origine seulement (petite). */
const RECIPES = [];
function R(id,name,photo,prep,cook,diff,tags,eq,ing,steps,b){RECIPES.push({id,name,photo,prep,cook,diff,tags:tags.split(','),eq:eq?eq.split(','):[],ingStr:ing,steps,b:b||2})}

R('curry_pc','Curry de pois chiches & riz basmati','0/02/Choleindia.jpg',10,20,1,'in,legumineuse,epice,restes','p','pois_ch:400 tomate_cc:400 oignon:100 ail:2 gingembre:15 garam:1 cumin:1 basmati:150 coriandre:0.5 huile:15',
["Émince l'oignon, l'ail et le gingembre.","Fais-les revenir dans l'huile avec le garam masala et le cumin. [5]","Ajoute les tomates et les pois chiches égouttés, puis laisse mijoter à feu doux. [15]","Pendant ce temps, cuis le riz dans l'eau bouillante salée. [11]","Sers le curry sur le riz avec la coriandre ciselée."]);
R('chili','Chili con carne','5/50/Bowl_of_chili.jpg',15,40,1,'mx,epice,mijote,restes','p','boeuf_h:300 haricot_r:400 tomate_cc:400 oignon:100 poivron:150 ail:2 cumin:1 piment_p:0.5 riz:150 huile:15',
["Coupe l'oignon et le poivron en dés, hache l'ail.","Fais dorer la viande hachée avec l'oignon dans l'huile. [6]","Ajoute le poivron, l'ail, le cumin et le piment, mélange 1 minute.","Verse les tomates et les haricots rincés, laisse mijoter à couvert. [30]","Cuis le riz et sers bien chaud. [11]"]);
R('ratatouille','Ratatouille & riz','1/15/Ratatouille_001.jpg',20,45,1,'fr,mijote,leger,restes,legumes','p','aubergine:350 courgette:300 poivron:250 tomate:400 oignon:100 ail:2 herbes_p:1 huile_o:30 riz:120',
["Coupe tous les légumes en dés de même taille.","Fais revenir l'oignon et l'aubergine dans l'huile d'olive. [8]","Ajoute courgette et poivron, puis tomates, ail et herbes.","Laisse mijoter à couvert en remuant de temps en temps. [35]","Cuis le riz et sers avec la ratatouille. [11]"]);
R('lasagnes','Lasagnes à la bolognaise','b/ba/Lasagne_-_stonesoup.jpg',25,40,2,'it,four,pates,reconfort,restes','f,p','lasagne:150 boeuf_h:250 passata:350 oignon:80 carotte:80 beurre:30 farine:30 lait:400 muscade:0.5 emmental:60 huile_o:15',
["Fais revenir l'oignon et la carotte hachés, puis la viande. Ajoute le coulis et laisse mijoter. [15]","Béchamel : fais fondre le beurre, ajoute la farine, puis le lait petit à petit en fouettant jusqu'à ce que ça épaississe. Ajoute la muscade. [5]","Préchauffe le four à 180 °C.","Alterne dans un plat : béchamel, feuilles, sauce viande… Termine par béchamel et emmental.","Enfourne jusqu'à ce que le dessus soit doré. [35]"]);
R('tagliatelles_bolo','Tagliatelles à la bolognaise','4/4d/Tagliatelle_al_ragù_(image_modified).jpg',15,35,1,'it,pates','p','tagliatelle:200 boeuf_h:200 passata:300 oignon:80 carotte:80 celeri:50 parmesan:20 huile_o:15',
["Hache finement oignon, carotte et céleri.","Fais-les revenir dans l'huile d'olive, puis ajoute la viande et fais-la dorer. [8]","Verse le coulis, sale, poivre et laisse mijoter doucement. [25]","Cuis les tagliatelles dans l'eau bouillante salée. [6]","Mélange les pâtes à la sauce et sers avec le parmesan."]);
R('quiche','Quiche lorraine & salade','0/0b/54._Quiche_lorraine.jpg',15,35,1,'fr,four,reconfort','f','pate_b:1 lardons:200 oeuf:3 creme_l:200 lait:100 muscade:0.5 salade:1',
["Préchauffe le four à 200 °C et étale la pâte dans un moule en la piquant à la fourchette.","Fais dorer les lardons à la poêle sans matière grasse. [4]","Bats les œufs avec la crème, le lait, la muscade et un peu de poivre.","Répartis les lardons sur la pâte et verse l'appareil.","Enfourne jusqu'à ce que la quiche soit bien dorée. [35]","Sers avec la salade."],4);
R('gratin_dauph','Gratin dauphinois & salade','2/2a/Gratin_dauphinois.jpg',20,60,1,'fr,four,pdt,gratin,reconfort','f','pdt:600 creme_l:200 lait:250 ail:1 muscade:0.5 beurre:10 salade:0.5',
["Préchauffe le four à 160 °C. Frotte un plat avec l'ail coupé puis beurre-le.","Épluche les pommes de terre et coupe-les en rondelles fines (sans les rincer).","Fais chauffer le lait et la crème avec sel, poivre et muscade, ajoute les pommes de terre et laisse frémir. [10]","Verse tout dans le plat.","Enfourne jusqu'à ce que le dessus soit doré et que le couteau s'enfonce tout seul. [60]"]);
R('hachis','Hachis parmentier','5/5b/Hachis_parmentier_01.jpg',25,25,1,'fr,four,pdt,reconfort,restes','f,p','pdt:600 boeuf_h:300 oignon:100 lait:150 beurre:30 emmental:50 muscade:0.5',
["Épluche les pommes de terre, coupe-les en morceaux et cuis-les dans l'eau salée. [20]","Pendant ce temps, fais revenir l'oignon haché puis la viande. [8]","Écrase les pommes de terre avec le beurre, le lait chaud et la muscade.","Préchauffe le four à 200 °C. Mets la viande dans un plat, couvre de purée puis d'emmental.","Fais gratiner. [20]"]);
R('basquaise','Poulet basquaise & riz','9/98/Poulet_basquaise_01.jpg',15,45,1,'fr,mijote,restes,epice','p','cuisse:600 poivron:300 tomate_cc:400 oignon:100 ail:2 piment_p:0.5 riz:150 huile_o:15',
["Fais dorer les cuisses de poulet dans l'huile sur toutes les faces, puis réserve-les. [8]","Dans la même cocotte, fais revenir l'oignon et les poivrons en lanières. [6]","Ajoute ail, tomates et piment, remets le poulet.","Couvre et laisse mijoter. [35]","Cuis le riz et sers. [11]"]);
R('blanquette','Blanquette de veau','c/c3/Blanquette_de_veau_à_l\'ancienne_04.jpg',20,90,2,'fr,mijote,reconfort,restes','p','veau:800 carotte:250 champi:250 oignon:100 bouillon:1 beurre:30 farine:30 creme:150 citron:1 riz:300',
["Mets le veau dans une cocotte, couvre d'eau froide avec le cube, l'oignon et les carottes en rondelles.","Laisse cuire à petit frémissement en écumant. [75]","Fais revenir les champignons dans un peu de beurre. [6]","Sauce : beurre fondu + farine, puis 50 cl de bouillon de cuisson en fouettant. Ajoute la crème et le jus de citron. [5]","Remets la viande, les légumes et les champignons dans la sauce. Sers avec le riz cuit. [11]"],4);
R('omelette','Omelette au fromage & salade','e/ed/Omelette-Plate.jpg',5,8,1,'fr,rapide,leger','p','oeuf:5 beurre:10 emmental:40 salade:0.5',
["Bats les œufs en omelette avec sel et poivre.","Fais fondre le beurre dans une poêle chaude.","Verse les œufs, ramène les bords vers le centre. [3]","Parsème d'emmental, plie l'omelette en deux. [1]","Sers avec la salade."]);
R('croque','Croque-monsieur & salade','3/3e/Croque_monsieur.jpg',10,12,1,'fr,four,rapide,streetfood','f','pain_mie:8 jambon:160 emmental:80 beurre:20 salade:0.5',
["Préchauffe le four à 200 °C.","Beurre légèrement les tranches de pain de mie sur une face.","Garnis : pain, jambon, emmental, pain, puis un peu d'emmental dessus.","Enfourne jusqu'à ce que ce soit doré. [12]","Sers avec la salade."]);
R('nicoise','Salade niçoise','f/f1/Salade_niçoise_(7545098258).jpg',20,10,1,'fr,salade,leger','p','salade:1 tomate:300 oeuf:2 thon:140 haricot_v:150 olive:40 anchois:25 oignon_r:40 huile_o:30',
["Fais cuire les œufs 9 minutes dans l'eau bouillante, puis passe-les sous l'eau froide. [9]","Cuis les haricots verts dans l'eau salée, puis refroidis-les. [8]","Lave la salade, coupe tomates et oignon rouge.","Dispose tout dans un saladier avec le thon, les olives, les anchois et les œufs en quartiers.","Arrose d'huile d'olive, sale et poivre."]);
R('taboule','Taboulé libanais','a/ac/Tabouleh_1.JPG',25,0,1,'me,salade,leger','','boulgour:80 persil:2 menthe:1 tomate:300 oignon_v:0.5 citron:2 huile_o:40',
["Couvre le boulgour d'eau tiède et laisse gonfler. [15]","Pendant ce temps, cisèle très finement le persil et la menthe.","Coupe les tomates en petits dés et émince l'oignon nouveau.","Égoutte bien le boulgour et mélange avec le reste.","Assaisonne avec le jus de citron, l'huile, le sel. Garde au frais."]);
R('risotto','Risotto citron & haricots verts','c/cc/Flickr_-_cyclonebill_-_Risotto_med_citron_og_grønne_bønner.jpg',10,25,2,'it,riz,legumes','p','arborio:160 haricot_v:200 citron:1 oignon:60 bouillon:1 parmesan:40 beurre:20 huile_o:15',
["Fais chauffer 80 cl d'eau avec le cube de bouillon. Coupe les haricots en tronçons.","Fais revenir l'oignon haché dans l'huile, ajoute le riz et remue jusqu'à ce qu'il devienne nacré. [2]","Ajoute le bouillon louche par louche en remuant, à chaque fois qu'il est absorbé. [18]","Ajoute les haricots à mi-cuisson.","Hors du feu, ajoute le beurre, le parmesan, le zeste et un peu de jus de citron."]);
R('carbonara','Spaghetti carbonara','3/33/Espaguetis_carbonara.jpg',5,12,1,'it,pates,rapide','p','spaghetti:200 lardons:150 oeuf:3 parmesan:50',
["Fais cuire les spaghetti dans l'eau bouillante salée. [10]","Fais dorer les lardons à la poêle. [5]","Mélange les œufs avec le parmesan et beaucoup de poivre.","Égoutte les pâtes en gardant un fond d'eau, mets-les dans la poêle hors du feu.","Verse le mélange œufs-parmesan et remue vite : ça doit être crémeux, pas brouillé."]);
R('padthai','Pad thaï aux crevettes','3/39/Phat_Thai_kung_Chang_Khien_street_stall.jpg',20,10,2,'as,rapide,epice,fdm','p','nouille_r:200 crevette:200 oeuf:2 soja_g:100 cacahuete:30 citron_v:1 oignon_v:0.5 nuoc_mam:30 sucre:15 huile:20 ail:2',
["Fais tremper les nouilles dans l'eau chaude. [8]","Mélange nuoc-mâm, sucre et jus d'un demi-citron vert.","Fais sauter l'ail et les crevettes dans l'huile très chaude. [2]","Pousse sur le côté, brouille les œufs, puis ajoute nouilles égouttées et sauce. [3]","Ajoute pousses de soja et oignon nouveau, sers avec cacahuètes concassées et citron vert."]);
R('cantonais','Riz cantonais','3/38/Yeung_Chow_Fried_Rice.jpg',10,15,1,'as,riz,rapide,restes','p','riz:150 oeuf:2 jambon:80 petit_pois:100 oignon_v:0.5 soja_s:20 huile:20',
["Cuis le riz et laisse-le refroidir (le riz de la veille est parfait). [11]","Brouille les œufs dans un peu d'huile, réserve. [2]","Fais sauter les petits pois et le jambon en dés. [3]","Ajoute le riz et fais-le sauter à feu vif. [3]","Remets les œufs, ajoute sauce soja et oignon nouveau."]);
R('soupe_lentilles','Soupe de lentilles corail','!6/61/EgFoodLentilSoup.jpg',10,25,1,'me,soupe,legumineuse,leger,restes','p,m','lentille_c:150 carotte:150 oignon:100 cumin:1 citron:1 bouillon:1 huile_o:15',
["Fais revenir l'oignon et la carotte en dés dans l'huile avec le cumin. [5]","Ajoute les lentilles rincées, le cube et 1 litre d'eau.","Laisse cuire à feu moyen. [20]","Mixe la soupe.","Sers avec un filet de jus de citron."]);
R('couscous','Couscous poulet & légumes','0/0c/Moroccan_cuscus,_from_Casablanca,_September_2018.jpg',30,50,2,'me,mijote,restes,legumes','p','cuisse:800 semoule:300 carotte:300 courgette:300 navet:250 pois_ch:400 oignon:100 tomate_cc:400 ras:2 huile_o:30',
["Fais dorer le poulet dans l'huile avec l'oignon et le ras el hanout. [8]","Ajoute les tomates, les carottes et les navets en gros morceaux, couvre d'eau.","Laisse mijoter. [30]","Ajoute courgettes et pois chiches. [15]","Prépare la semoule : verse la même quantité d'eau bouillante salée, couvre 5 minutes puis égraine à la fourchette. [5]"],4);
R('bourguignon','Bœuf bourguignon','9/90/Boeuf_Bourguignon_2022.jpg',30,150,2,'fr,mijote,reconfort,restes','p','boeuf_b:800 lardons:150 champi:250 carotte:250 oignon:150 vin_r:500 farine:20 bouquet:1 pdt:600 beurre:20',
["Coupe le bœuf en gros cubes et fais-le dorer par petites quantités dans une cocotte. [10]","Ajoute lardons, oignons et carottes, saupoudre de farine et mélange.","Verse le vin et de l'eau à hauteur, ajoute le bouquet garni.","Laisse mijoter à couvert, à tout petit feu. [140]","Ajoute les champignons poêlés au beurre pour les 20 dernières minutes. Sers avec les pommes de terre cuites à l'eau. [20]"],4);
R('potaufeu','Pot-au-feu','!5/51/Pot-au-feu2.jpg',20,180,1,'fr,mijote,soupe,reconfort,restes','p','boeuf_p:1200 carotte:400 poireau:400 navet:300 pdt:600 oignon:100 bouquet:1 moutarde:20 celeri:100',
["Mets la viande dans un grand faitout, couvre d'eau froide et porte à ébullition en écumant.","Ajoute l'oignon et le bouquet garni, sale, et laisse frémir. [120]","Ajoute carottes, poireaux, navets et céleri. [40]","Ajoute les pommes de terre. [25]","Sers la viande et les légumes avec la moutarde, et garde le bouillon en soupe."],4);
R('pizza','Pizza margherita maison','5/57/Neapolitan_pizza_at_Trappica_(48701940197).jpg',15,12,1,'it,four,streetfood','f','pate_p:1 passata:150 mozza:250 basilic:0.5 huile_o:15 origan:0.5',
["Préchauffe le four au maximum (250 °C).","Déroule la pâte sur la plaque avec son papier.","Étale le coulis, ajoute l'origan, sale légèrement.","Répartis la mozzarella en morceaux et un filet d'huile.","Enfourne, puis ajoute le basilic frais à la sortie. [12]"]);
R('tartiflette','Tartiflette & salade','a/a7/Tartiflette_5.jpg',20,30,1,'fr,four,pdt,reconfort,fromage','f,p','pdt:1000 reblochon:450 lardons:200 oignon:150 creme:100 salade:1',
["Cuis les pommes de terre dans l'eau salée, sans les éplucher. [20]","Fais revenir les oignons émincés et les lardons. [8]","Préchauffe le four à 200 °C. Épluche et coupe les pommes de terre en rondelles.","Mélange avec oignons, lardons et crème dans un plat. Pose le reblochon coupé en deux, croûte vers le haut.","Enfourne jusqu'à ce que ce soit bien gratiné. [25]"],4);
R('gnocchi_sauge','Gnocchis beurre & sauge','!8/86/Gnocchi_di_ricotta_burro_e_salvia.jpg',5,8,1,'it,rapide','p','gnocchi:500 beurre:50 sauge:1 parmesan:40 salade:0.5',
["Porte une grande casserole d'eau salée à ébullition.","Fais fondre le beurre doucement avec les feuilles de sauge. [3]","Plonge les gnocchis : ils sont cuits quand ils remontent à la surface. [2]","Égoutte-les et fais-les sauter dans le beurre à la sauge. [2]","Sers avec le parmesan et la salade."]);
R('chakchouka','Chakchouka (œufs, poivrons & tomates)','1/18/Shakshuka_by_Calliopejen1.jpg',10,25,1,'me,epice,leger,oeuf','p','oeuf:4 poivron:300 tomate_cc:400 oignon:100 ail:2 cumin:1 paprika:1 coriandre:0.5 baguette:1 huile_o:20',
["Fais revenir l'oignon et les poivrons en lanières dans l'huile. [8]","Ajoute ail, cumin, paprika puis les tomates. Laisse compoter. [10]","Creuse 4 petits puits et casse un œuf dans chacun.","Couvre et laisse cuire jusqu'à ce que les blancs soient pris. [6]","Parsème de coriandre et sers avec le pain."]);
R('fajitas','Fajitas au poulet','c/cf/Chicken_fajitas.jpg',15,12,1,'mx,rapide,streetfood,epice','p','poulet:300 poivron:250 oignon_r:100 tortilla:4 paprika:1 cumin:1 citron_v:1 creme:60 avocat:1 huile:15',
["Coupe le poulet, les poivrons et l'oignon en lanières.","Fais sauter le poulet à feu vif avec paprika et cumin. [5]","Ajoute poivrons et oignon, laisse croquant. [5]","Arrose de jus de citron vert. Réchauffe les tortillas à sec dans une poêle.","Garnis avec la crème et l'avocat en tranches."]);
R('burger','Burger maison & potatoes','0/0b/RedDot_Burger.jpg',15,30,1,'us,streetfood,reconfort','f,p','pain_b:2 boeuf_h:250 cheddar:60 tomate:150 salade:0.5 oignon_r:50 moutarde:10 pdt:400 paprika:1 huile:20',
["Préchauffe le four à 220 °C. Coupe les pommes de terre en quartiers, mélange avec huile, paprika et sel.","Enfourne les potatoes. [30]","Forme 2 steaks avec la viande, sale et poivre.","Fais-les cuire à la poêle, pose le cheddar dessus à la fin. [6]","Monte les burgers : pain, moutarde, salade, steak, tomate, oignon."]);
R('miso','Soupe miso au tofu & riz','e/e8/Miso_Soup_001.jpg',10,10,1,'as,soupe,leger,rapide','p','miso:40 tofu:200 wakame:5 oignon_v:0.5 riz:120',
["Cuis le riz. [11]","Fais tremper les algues dans un peu d'eau. [5]","Chauffe 80 cl d'eau sans faire bouillir, ajoute le tofu en dés et les algues. [3]","Délaye la pâte miso dans une louche de bouillon puis remets-la dans la casserole (sans bouillir).","Ajoute l'oignon nouveau émincé et sers avec le riz."]);
R('moussaka','Moussaka','d/d7/Mousakas.jpg',30,50,3,'me,four,reconfort,restes','f,p','aubergine:700 boeuf_h:400 tomate_cc:400 oignon:100 ail:2 cannelle:0.5 beurre:40 farine:40 lait:500 muscade:0.5 emmental:60 huile_o:40',
["Coupe les aubergines en tranches, badigeonne d'huile et fais-les dorer au four à 200 °C. [20]","Fais revenir oignon, ail et viande, ajoute tomates et cannelle. [15]","Béchamel : beurre fondu + farine, puis le lait en fouettant, et la muscade. [5]","Dans un plat : aubergines, viande, aubergines, puis béchamel et emmental.","Enfourne à 180 °C. [40]"],4);
R('falafels','Falafels, pita & sauce yaourt','5/57/Falafels_2.jpg',20,15,2,'me,streetfood,legumineuse','p,m','pois_ch:400 oignon:60 ail:2 persil:1 coriandre:0.5 cumin:1 farine:20 huile:200 pita:2 yaourt:150 tomate:150 concombre:0.5',
["Égoutte bien les pois chiches et mixe-les avec oignon, ail, herbes, cumin, sel et farine.","Forme des petites boulettes un peu aplaties.","Fais-les frire dans l'huile chaude jusqu'à ce qu'elles soient dorées. [6]","Mélange le yaourt avec un peu de concombre râpé, sel et poivre.","Garnis les pitas avec falafels, tomate, concombre et sauce."]);
R('chowmein','Nouilles sautées au poulet','!d/d1/Chow_mein_1_by_yuen.jpg',15,10,2,'as,rapide','p','nouille_o:200 poulet:200 carotte:100 soja_g:100 oignon_v:0.5 soja_s:30 huile:20 ail:2 gingembre:10',
["Cuis les nouilles selon le paquet et égoutte-les. [4]","Coupe le poulet en lanières, la carotte en bâtonnets fins.","Fais sauter le poulet avec ail et gingembre à feu vif. [4]","Ajoute la carotte puis les nouilles et la sauce soja. [3]","Termine par les pousses de soja et l'oignon nouveau."]);
R('minestrone','Minestrone','3/32/Minestrone_soup.jpg',20,35,1,'it,soupe,leger,restes,legumes','p','carotte:150 courgette:200 celeri:80 pdt:200 haricot_b:400 tomate_cc:400 macaroni:80 oignon:80 bouillon:1 parmesan:20 huile_o:15',
["Coupe tous les légumes en petits dés.","Fais revenir l'oignon, la carotte et le céleri dans l'huile. [5]","Ajoute pommes de terre, tomates, cube et 1 litre d'eau. [15]","Ajoute la courgette, les haricots et les pâtes. [12]","Sers avec le parmesan râpé."]);
R('tian','Tian provençal & riz','f/f6/Tian_provençal_de_légumes.jpg',20,50,1,'fr,four,leger,legumes','f','courgette:300 aubergine:350 tomate:400 oignon:100 ail:2 herbes_p:1 huile_o:30 riz:120',
["Préchauffe le four à 180 °C.","Fais fondre l'oignon émincé et l'ail dans un peu d'huile, mets-les au fond du plat. [5]","Coupe courgette, aubergine et tomates en rondelles fines.","Range-les en alternant, debout, serrées. Herbes, sel, huile d'olive.","Enfourne. Cuis le riz pendant la fin de cuisson. [50]"]);
R('poulet_roti','Poulet rôti & pommes de terre','d/d9/Max\'s_Roasted_Chicken_-_Evan_Swigart.jpg',15,75,1,'fr,four,reconfort,restes','f','poulet_e:1400 pdt:800 ail:4 beurre:30 herbes_p:1 salade:1',
["Préchauffe le four à 200 °C.","Badigeonne le poulet de beurre, sale, poivre et ajoute les herbes.","Pose-le dans un plat entouré des pommes de terre en morceaux et des gousses d'ail.","Enfourne en arrosant avec le jus toutes les 20 minutes. [75]","Laisse reposer 5 minutes avant de découper. Sers avec la salade."],4);
R('brandade','Brandade de morue','!6/68/Brandade5.jpg',30,30,2,'fr,four,pdt','f,p','morue:400 pdt:600 lait:300 ail:3 huile_o:100 persil:0.5',
["La veille : fais dessaler la morue 24 h dans l'eau froide, en changeant l'eau 3 ou 4 fois.","Cuis les pommes de terre à l'eau. [20]","Poche la morue dans le lait frémissant, puis émiette-la. [8]","Écrase pommes de terre, morue, ail et huile d'olive en ajoutant un peu de lait de cuisson.","Mets dans un plat et fais gratiner au four à 200 °C. Parsème de persil. [15]"],4);
R('cesar','Salade César au poulet','0/0c/Ceasar_salad_(6814864465).jpg',15,12,1,'us,salade,leger','p','romaine:2 poulet:250 baguette:0.5 parmesan:40 mayo:60 citron:1 ail:1 anchois:10',
["Fais dorer le poulet assaisonné à la poêle, puis coupe-le en lamelles. [10]","Coupe le pain en cubes et fais-les dorer à sec. [3]","Sauce : mayonnaise, jus de citron, ail râpé, anchois écrasés et un peu de parmesan.","Coupe la romaine.","Mélange salade et sauce, ajoute poulet, croûtons et copeaux de parmesan."]);
R('burrito','Burritos bœuf & haricots','!3/3f/Basic_burrito.jpg',15,20,1,'mx,streetfood','p','tortilla:4 boeuf_h:250 haricot_r:400 riz:100 cheddar:60 tomate:150 salade:0.5 cumin:1 paprika:1',
["Cuis le riz. [11]","Fais revenir la viande avec cumin et paprika. [6]","Ajoute les haricots rincés et écrase-en une partie. [3]","Réchauffe les tortillas à sec.","Garnis : riz, viande-haricots, tomate, salade, cheddar. Roule bien serré."]);
R('petit_sale','Petit salé aux lentilles','3/3d/Petit_salé_02.jpg',15,60,1,'fr,mijote,legumineuse,reconfort,restes','p','porc_ps:600 saucisse_f:280 lentille_v:400 carotte:250 oignon:100 bouquet:1',
["Mets le petit salé dans l'eau froide, porte à ébullition puis jette l'eau (ça enlève l'excès de sel).","Recouvre d'eau neuve avec l'oignon et le bouquet garni. [30]","Ajoute les lentilles rincées et les carottes en rondelles. [20]","Ajoute les saucisses. [15]","Vérifie l'assaisonnement (souvent pas besoin de sel) et sers."],4);
R('veloute_potiron','Velouté de potiron & pain','c/cd/Kürbissuppe_mit_Kernöl.JPG',15,30,1,'fr,soupe,leger,restes','p,m','courge:1000 pdt:200 oignon:100 bouillon:1 creme_l:100 baguette:1',
["Épluche la courge et la pomme de terre, coupe-les en cubes.","Fais suer l'oignon dans une casserole, ajoute les légumes. [3]","Couvre d'eau avec le cube de bouillon. [25]","Mixe avec la crème, sale et poivre.","Sers avec le pain."],4);
R('veloute_poireaux','Velouté poireaux & pommes de terre','a/a5/Vichyssoise.jpg',15,30,1,'fr,soupe,leger','p,m','poireau:600 pdt:500 oignon:80 bouillon:1 creme_l:150 beurre:20',
["Lave bien les poireaux et coupe-les en rondelles.","Fais-les fondre dans le beurre avec l'oignon. [8]","Ajoute les pommes de terre en cubes, le cube et 1 litre d'eau. [25]","Mixe avec la crème.","Sale, poivre, et sers chaud (ou froid l'été, comme une vichyssoise)."],4);
R('papillote','Cabillaud en papillote & riz','6/64/Black_Cod_en_Papillot.jpg',10,20,1,'fr,four,leger,poisson','f','cabillaud:300 courgette:200 tomate_c:150 citron:1 huile_o:15 herbes_p:0.5 riz:120',
["Préchauffe le four à 200 °C.","Coupe la courgette en fines rondelles et les tomates cerises en deux.","Sur du papier cuisson : légumes, poisson, rondelles de citron, herbes, huile, sel et poivre.","Ferme bien les papillotes et enfourne. [18]","Cuis le riz pendant ce temps. [11]"]);
R('bibimbap','Bibimbap au bœuf','4/44/Dolsot-bibimbap.jpg',25,15,2,'as,riz,epice','p','riz:180 boeuf_h:200 oeuf:2 carotte:100 epinard:150 soja_g:100 courgette:150 gochujang:30 soja_s:20 sesame:10 ail:1 huile:20',
["Cuis le riz. [11]","Fais revenir la viande avec l'ail et la sauce soja. [5]","Fais sauter séparément carotte en bâtonnets, courgette, puis épinards, chacun 2 minutes.","Fais cuire les œufs au plat. [3]","Dans chaque bol : riz, légumes en petits tas, viande, œuf, sésame et gochujang."]);
R('chou_fleur','Gratin de chou-fleur','5/51/Cauliflower_cheese_side_dish.jpg',15,30,1,'fr,four,gratin,reconfort,legumes','f,p','chou_fleur:1 beurre:30 farine:30 lait:400 cheddar:80 muscade:0.5 baguette:0.5',
["Coupe le chou-fleur en bouquets et cuis-les à l'eau salée. [8]","Préchauffe le four à 200 °C.","Béchamel : beurre fondu + farine, puis le lait en fouettant. Ajoute muscade et la moitié du fromage. [5]","Mets le chou-fleur égoutté dans un plat, nappe de sauce et parsème le reste du fromage.","Fais gratiner. Sers avec du pain. [20]"]);
R('mac_cheese','Macaroni & cheese','4/44/Original_Mac_n_Cheese_.jpg',10,25,1,'us,pates,four,reconfort,fromage','f,p','macaroni:200 cheddar:120 lait:350 beurre:30 farine:25 moutarde:5',
["Cuis les macaronis 2 minutes de moins que le paquet. [8]","Fais fondre le beurre, ajoute la farine, puis le lait en fouettant. [5]","Hors du feu, ajoute le cheddar râpé et la moutarde.","Mélange avec les pâtes, verse dans un plat.","Fais gratiner au four à 200 °C. [12]"]);
R('butter_chicken','Butter chicken & riz basmati','4/41/Butter_Chicken_&_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg',20,30,2,'in,epice,mijote,restes','p','poulet:350 yaourt:100 tomate_cc:400 creme_l:100 beurre:30 oignon:100 ail:2 gingembre:15 garam:2 piment_p:0.5 basmati:150',
["Coupe le poulet en morceaux et mélange-le avec le yaourt et 1 c. à café de garam masala. Laisse reposer. [15]","Fais fondre l'oignon, l'ail et le gingembre dans le beurre. [6]","Ajoute le reste des épices, puis les tomates. [10]","Ajoute le poulet, laisse cuire, puis la crème. [12]","Sers avec le riz basmati. [11]"]);
R('paella','Paella au poulet','e/ed/01_Paella_Valenciana_original.jpg',20,40,2,'es,riz,restes','p','cuisse:800 arborio:300 poivron:200 haricot_v:200 tomate:200 haricot_b:300 ail:3 paprika:2 bouillon:2 huile_o:40 citron:1',
["Fais dorer le poulet en morceaux dans l'huile, dans une grande poêle. [10]","Ajoute poivron, haricots verts, ail et tomate râpée. [5]","Ajoute le paprika et le riz, mélange 1 minute.","Verse 1 litre de bouillon chaud, ajoute les haricots blancs et ne touche plus. [20]","Laisse reposer 5 minutes sous un torchon. Sers avec le citron."],4);
R('pates_four','Pâtes au four tomate & mozzarella','f/f9/Pasta_al_Forno_01.jpg',15,30,1,'it,pates,four,reconfort,restes','f,p','penne:250 passata:400 mozza:125 parmesan:30 basilic:0.5 oignon:60 huile_o:15',
["Cuis les pâtes 3 minutes de moins que le paquet. [8]","Fais revenir l'oignon dans l'huile, ajoute le coulis. [10]","Préchauffe le four à 200 °C. Mélange pâtes, sauce et basilic.","Verse dans un plat, ajoute la mozzarella et le parmesan.","Enfourne jusqu'à ce que ce soit doré. [20]"]);
R('pasta_fagioli','Pasta e fagioli','8/85/Pasta_e_fagioli_cannellini.jpg',10,30,1,'it,soupe,legumineuse,reconfort','p','haricot_b:400 macaroni:120 tomate_cc:400 ail:2 oignon:80 carotte:80 celeri:50 bouillon:1 huile_o:20 parmesan:20',
["Fais revenir oignon, carotte et céleri hachés dans l'huile. [6]","Ajoute l'ail, les tomates, la moitié des haricots écrasés et 80 cl d'eau avec le cube. [10]","Ajoute les pâtes et le reste des haricots. [12]","Laisse reposer 2 minutes : ça doit être épais.","Sers avec un filet d'huile et le parmesan."]);
R('cassoulet','Cassoulet','a/a5/Bowl_of_cassoulet.JPG',20,90,2,'fr,mijote,four,reconfort,restes','f,p','haricot_b:1600 canard:2 saucisse:500 tomate_cc:400 oignon:100 ail:3 bouquet:1',
["Fais dorer les saucisses coupées en tronçons, puis l'oignon. [8]","Ajoute haricots égouttés, tomates, ail, bouquet garni et un verre d'eau.","Préchauffe le four à 160 °C.","Mets dans un plat à four avec les cuisses de canard dessus.","Enfourne : une croûte doit se former, enfonce-la 2 fois pendant la cuisson. [80]"],4);
R('tortilla_esp','Tortilla espagnole & salade','4/49/Tortilla_de_patata_-_San_Sebastián.jpg',15,25,2,'es,pdt,oeuf','p','pdt:500 oeuf:5 oignon:150 huile_o:80 salade:0.5',
["Épluche et coupe les pommes de terre en fines lamelles et l'oignon en lanières.","Fais-les cuire doucement dans l'huile, sans dorer. [18]","Égoutte-les et mélange avec les œufs battus et salés.","Reverse dans la poêle à feu doux. Retourne avec une assiette à mi-cuisson. [7]","Sers tiède avec la salade."]);
R('aglio_olio','Spaghetti ail, huile & piment','6/6f/Aglio_e_olio.jpg',5,12,1,'it,pates,rapide,epice','p','spaghetti:200 ail:4 huile_o:50 piment:1 persil:0.5',
["Fais cuire les spaghetti dans l'eau bouillante salée. [10]","Pendant ce temps, fais chauffer l'huile très doucement avec l'ail émincé et le piment.","L'ail doit juste blondir, jamais brunir. [3]","Mélange les pâtes égouttées dans la poêle avec un peu d'eau de cuisson.","Ajoute le persil haché et sers tout de suite."]);
R('buddha','Buddha bowl pois chiches rôtis','5/53/BuddhaBowlLot.jpg',20,25,1,'leger,salade,legumineuse,legumes','f','basmati:120 pois_ch:400 avocat:1 carotte:100 concombre:0.5 epinard:80 sesame:10 soja_s:20 citron:1 paprika:1 huile_o:20',
["Préchauffe le four à 200 °C. Mélange les pois chiches égouttés avec huile et paprika.","Fais-les rôtir jusqu'à ce qu'ils soient croustillants. [25]","Cuis le riz. [11]","Râpe la carotte, coupe concombre et avocat.","Dans des bols : riz, légumes, pousses d'épinard, pois chiches. Sauce : soja + citron, et sésame."]);
R('quesadillas','Quesadillas poulet & fromage','7/75/Quesadilla_2.jpg',10,10,1,'mx,rapide,streetfood,fromage','p','tortilla:4 cheddar:120 poulet:200 poivron:100 mais:140 oignon_r:40 salade:0.5',
["Coupe le poulet en petits morceaux et fais-le cuire avec le poivron. [6]","Sur une moitié de chaque tortilla : fromage, poulet, maïs, oignon.","Replie la tortilla.","Fais dorer à sec dans une poêle, 2 minutes de chaque côté. [4]","Coupe en triangles et sers avec la salade."]);
R('curry_vert','Curry vert thaï au poulet','e/e5/Thai_green_chicken_curry_and_roti.jpg',15,20,1,'as,epice','p','poulet:300 curry_p:40 lait_coco:400 haricot_v:150 courgette:150 basilic:0.5 nuoc_mam:15 basmati:150 sucre:5',
["Fais chauffer la moitié du lait de coco avec la pâte de curry en remuant. [3]","Ajoute le poulet en morceaux. [5]","Ajoute le reste du lait de coco, les haricots et la courgette. [10]","Assaisonne avec nuoc-mâm et sucre, ajoute le basilic.","Sers avec le riz basmati. [11]"]);
R('gyros','Pita gyros au poulet & frites au four','c/c7/Pita_giros.JPG',20,30,1,'me,streetfood','f,p','poulet:300 pita:4 yaourt:150 concombre:0.5 ail:1 tomate:150 oignon_r:50 paprika:1 origan:1 pdt:300 huile_o:20 citron:1',
["Fais mariner le poulet en lanières avec huile, citron, paprika et origan. [15]","Fais cuire les pommes de terre en frites au four à 220 °C. [30]","Sauce : yaourt, concombre râpé, ail, sel.","Fais dorer le poulet à la poêle. [8]","Garnis les pitas : poulet, sauce, tomate, oignon et quelques frites."]);
R('jambalaya','Jambalaya poulet, chorizo & crevettes','!e/e0/Homemade_Jambalaya.JPG',20,30,2,'us,riz,epice,restes,fdm','p','riz:180 poulet:250 chorizo:100 crevette:150 poivron:150 celeri:60 oignon:100 tomate_cc:400 paprika:1 piment_p:0.5 bouillon:1 huile:15',
["Fais dorer le poulet et le chorizo en morceaux. [6]","Ajoute oignon, poivron et céleri. [5]","Ajoute le riz, les épices, les tomates et 40 cl de bouillon.","Couvre et laisse cuire à feu doux. [18]","Ajoute les crevettes pour les dernières minutes. [4]"]);
R('pesto','Pâtes au pesto, pommes de terre & haricots verts','5/59/Trenette.jpg',10,15,1,'it,pates,rapide','p','spaghetti:200 pesto:90 pdt:200 haricot_v:150 parmesan:20',
["Coupe la pomme de terre en petits dés et les haricots en tronçons.","Fais cuire les pâtes, les dés de pomme de terre et les haricots ensemble dans l'eau salée. [11]","Garde une louche d'eau de cuisson.","Égoutte et mélange avec le pesto et un peu d'eau de cuisson.","Sers avec le parmesan."]);
