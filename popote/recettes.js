/* Popote — recettes classiques supplémentaires (plats du monde, petits-déjeuners, desserts, goûters).
   Quantités pour b portions (2 par défaut). Étapes séparées par « / » ; [n] = minuteur de n minutes.
   Photos : image principale de l'article Wikipédia du plat (Wikimedia Commons, licence libre). */
function C(id, name, photo, prep, cook, diff, tags, eq, ing, steps, b) { R(id, name, photo, prep, cook, diff, tags, eq, ing, steps.split(' / '), b); }

/* ---------- Italie ---------- */
C('amatriciana', "Spaghetti à l'amatriciana", '9/9d/Bucatini_allamatriciana.jpg', 10, 20, 1, 'it,pates', 'p', 'spaghetti:200 lardons:120 tomate_cc:400 oignon:60 piment_p:0.5 parmesan:30 huile_o:10',
  "Fais dorer les lardons dans l'huile, ajoute l'oignon émincé. [5] / Verse les tomates et le piment, laisse mijoter. [12] / Cuis les spaghetti dans l'eau bouillante salée. [10] / Mélange les pâtes à la sauce et parsème de parmesan.");
C('puttanesca', 'Spaghetti alla puttanesca', 'a/ac/Pasta_Puttanesca.jpg', 10, 15, 1, 'it,pates,rapide', 'p', 'spaghetti:200 tomate_cc:400 olive:60 anchois:20 ail:2 piment_p:0.5 persil:0.5 huile_o:20',
  "Fais revenir l'ail et les anchois dans l'huile d'olive jusqu'à ce qu'ils fondent. [3] / Ajoute tomates, olives et piment, laisse réduire. [10] / Cuis les spaghetti. [10] / Mélange, parsème de persil et sers.");
C('penne_rosee', 'Penne tomate & crème', '8/82/PenneAllaVodka.jpg', 5, 15, 1, 'it,pates,rapide', 'p', 'penne:200 passata:300 creme_l:150 oignon:60 parmesan:30 huile_o:10',
  "Fais fondre l'oignon haché dans l'huile. [4] / Ajoute le coulis, laisse mijoter puis verse la crème. [8] / Cuis les penne. [11] / Mélange, ajoute le parmesan et sers.");
C('alfredo', 'Tagliatelles Alfredo (crème & parmesan)', '9/91/Fettuccine_Alfredo_originals.jpg', 5, 10, 1, 'it,pates,rapide', 'p', 'tagliatelle:200 beurre:30 creme_l:150 parmesan:60 salade:0.5',
  "Cuis les tagliatelles dans l'eau bouillante salée. [6] / Fais fondre le beurre avec la crème sans faire bouillir. / Égoutte les pâtes, mélange-les à la crème et au parmesan. / Sers avec la salade.");
C('primavera', 'Pâtes primavera aux légumes', 'd/dd/Pasta_primavera.jpg', 10, 15, 1, 'it,pates,leger,legumes', 'p', 'penne:200 courgette:200 petit_pois:100 tomate_c:150 ail:1 parmesan:30 huile_o:20',
  "Coupe la courgette en dés et les tomates en deux. / Fais revenir la courgette et l'ail dans l'huile, ajoute les petits pois. [7] / Cuis les penne. [11] / Mélange avec les tomates et le parmesan.");
C('salade_pates', 'Salade de pâtes thon, maïs & tomates', 'e/e1/Pasta_salad_closeup.JPG', 15, 10, 1, 'it,salade,pates,restes', 'p', 'fusilli:180 thon:140 mais:140 tomate_c:200 poivron:100 mayo:40 huile_o:10',
  "Cuis les fusilli, rince-les à l'eau froide. [10] / Coupe tomates et poivron en petits morceaux. / Mélange pâtes, thon émietté, maïs, légumes et mayonnaise. / Garde au frais jusqu'au repas.");
C('cannelloni', 'Cannellonis bœuf & tomate gratinés', '6/6e/Cannelloni2.png', 25, 30, 2, 'it,four,pates,reconfort,restes,gras', 'f,p', 'lasagne:150 boeuf_h:250 passata:400 oignon:60 emmental:60 huile_o:10',
  "Fais revenir l'oignon puis la viande. Ajoute la moitié du coulis. [8] / Plonge les feuilles de lasagne 2 minutes dans l'eau bouillante. [2] / Garnis chaque feuille de viande et roule-la. / Range dans un plat, couvre du reste de coulis et d'emmental. / Enfourne à 200 °C. [25]");
C('calzone', 'Calzone jambon, champignons & mozzarella', '2/20/Wikimania_2016_Deryck_day_0_-_07_calzone.jpg', 15, 20, 1, 'it,four,streetfood', 'f', 'pate_p:1 passata:150 jambon:120 champi:150 mozza:125 origan:0.5 salade:0.5',
  "Préchauffe le four à 220 °C. / Étale la sauce sur une moitié de la pâte, ajoute jambon, champignons émincés et mozzarella. / Replie la pâte et soude les bords. / Enfourne. [18] / Sers avec la salade.");
C('bruschetta', 'Bruschettas tomate-mozzarella & salade', '1/1f/2014_Bruschetta_The_Larder_Chiang_Mai.jpg', 15, 5, 1, 'it,leger,rapide', 'f', 'baguette:1 tomate:400 mozza:125 ail:1 basilic:0.5 huile_o:20 salade:0.5',
  "Coupe la baguette en tranches et fais-les griller au four. [5] / Frotte-les avec l'ail. / Garnis de tomates en dés, de mozzarella et de basilic, arrose d'huile d'olive. / Sers avec la salade.");
C('panini', 'Paninis jambon, mozzarella & pesto', '1/11/Italian_Sandwich.jpeg', 10, 8, 1, 'it,rapide,streetfood', 'p', 'baguette:1 jambon:120 mozza:125 tomate:150 pesto:30 salade:0.5',
  "Coupe la baguette en deux tronçons et ouvre-les. / Tartine de pesto, garnis de jambon, tomate et mozzarella. / Fais dorer à la poêle en appuyant avec une assiette, 3 min par face. [6] / Sers avec la salade.");
C('arancini', 'Arancini (boulettes de risotto) & sauce tomate', 'e/ee/Arancini_002.jpg', 40, 30, 3, 'it,riz,gras', 'p', 'arborio:250 bouillon:1 parmesan:30 mozza:125 oeuf:2 chapelure:80 farine:30 passata:200 huile:200 salade:0.5',
  "Cuis le riz dans le bouillon comme un risotto, ajoute le parmesan et laisse refroidir. [25] / Forme des boules avec un dé de mozzarella au centre. / Passe-les dans la farine, l'œuf battu puis la chapelure. / Fais-les frire dans l'huile chaude jusqu'à ce qu'elles soient dorées. [6] / Sers avec le coulis chaud et la salade.");
C('polenta_saucisse', 'Polenta, saucisses & lentilles', '0/0c/Cotechino-Servito-Polenta-Lenticchie.jpg', 10, 35, 1, 'it,mijote,legumineuse,reconfort', 'p', 'polenta:200 saucisse:400 lentille_v:150 oignon:80 carotte:100 bouillon:1',
  "Cuis les lentilles avec la carotte, l'oignon et le bouillon. [25] / Fais dorer les saucisses à la poêle. [15] / Prépare la polenta dans l'eau bouillante salée en remuant. [5] / Sers la polenta avec les lentilles et les saucisses.");

/* ---------- Asie ---------- */
C('riz_saute_crevettes', 'Riz sauté aux crevettes & légumes', 'c/c3/Koh_Mak,_Thailand,_Fried_rice_with_seafood,_Thai_fried_rice.jpg', 10, 15, 1, 'as,riz,rapide', 'p', 'riz:160 crevette:200 oeuf:2 petit_pois:100 carotte:100 soja_s:30 oignon_v:0.5 huile:20',
  "Cuis le riz (idéalement la veille) et laisse-le refroidir. [12] / Fais sauter la carotte en dés et les petits pois dans l'huile. [4] / Ajoute les crevettes, puis les œufs battus en remuant. [3] / Ajoute le riz et la sauce soja, fais sauter à feu vif. [3] / Parsème d'oignon nouveau.");
C('tikka', 'Poulet tikka masala & riz basmati', '0/00/Chicken_tikka_masala_(cropped).jpg', 15, 25, 1, 'in,riz,epice,restes', 'p', 'poulet:300 yaourt:100 tomate_cc:400 creme_l:100 garam:2 oignon:80 ail:2 gingembre:10 basmati:160 huile:15',
  "Coupe le poulet en morceaux et mélange-le au yaourt et à 1 c. à café de garam masala. / Fais revenir oignon, ail et gingembre, ajoute le reste d'épices. [5] / Ajoute le poulet, fais-le dorer. [6] / Verse tomates et crème, laisse mijoter. [15] / Cuis le riz et sers.");
C('curry_porc_thai', 'Curry thaï au porc & haricots verts', '2/29/Kaeng_phet_mu.jpg', 15, 20, 1, 'as,riz,epice', 'p', 'porc_f:300 lait_coco:400 curry_p:30 haricot_v:150 poivron:100 riz:160 nuoc_mam:15 sucre:5 huile:10',
  "Coupe le porc en fines lamelles. / Fais revenir la pâte de curry dans l'huile, ajoute la moitié du lait de coco. [3] / Ajoute le porc puis le reste du lait de coco, les haricots et le poivron. [12] / Assaisonne avec nuoc-mâm et sucre. / Sers avec le riz.");
C('teriyaki', 'Poulet teriyaki, brocoli & riz', '9/91/22nd_June_2012_Teriyaki_Duck.jpg', 10, 15, 1, 'as,riz,rapide', 'p', 'poulet:300 soja_s:40 miel:25 gingembre:10 ail:1 riz:160 brocoli:300 sesame:5 huile:10',
  "Cuis le riz. [12] / Cuis le brocoli en fleurettes à la vapeur ou à l'eau. [6] / Fais dorer le poulet en lamelles dans l'huile. [6] / Ajoute soja, miel, ail et gingembre, laisse caraméliser. [3] / Parsème de sésame et sers.");
C('biryani', 'Biryani de poulet', '5/5a/"Hyderabadi_Dum_Biryani".jpg', 20, 40, 2, 'in,riz,epice,restes', 'p', 'cuisse:600 basmati:200 yaourt:100 oignon:150 garam:2 cumin:1 ail:2 gingembre:10 huile:20',
  "Fais mariner le poulet avec le yaourt, l'ail, le gingembre et les épices. / Fais dorer les oignons émincés dans l'huile. [10] / Ajoute le poulet et fais-le revenir. [8] / Ajoute le riz rincé et 2 fois son volume d'eau, couvre. [20] / Laisse reposer 5 minutes avant de servir.");
C('pilaf', 'Riz pilaf aux carottes & pois chiches', 'd/dd/Afghan_Palo.jpg', 10, 25, 1, 'me,riz,legumineuse,restes', 'p', 'riz:200 carotte:200 pois_ch:400 oignon:100 cumin:1 bouillon:1 huile:20',
  "Fais revenir l'oignon et les carottes en bâtonnets dans l'huile. [6] / Ajoute le riz et le cumin, mélange 1 minute. / Verse le bouillon chaud (2 fois le volume du riz) et les pois chiches. / Couvre et laisse cuire à feu doux. [17]");
C('chowmein_crevettes', 'Chow mein aux crevettes & chou', 'a/a6/Homemade_Chow_mein_with_shrimps_and_meat_with_a_choy_and_Choung.jpg', 15, 10, 1, 'as,rapide', 'p', 'nouille_o:200 crevette:200 chou:0.25 carotte:100 soja_s:30 oignon_v:0.5 huile:20',
  "Cuis les nouilles et égoutte-les. [4] / Fais sauter le chou émincé et la carotte dans l'huile. [4] / Ajoute les crevettes. [2] / Ajoute les nouilles et la sauce soja, fais sauter. [2] / Parsème d'oignon nouveau.");
C('yakisoba', 'Yakisoba au porc & chou', '0/01/Yakisoba_-_01.jpg', 15, 10, 1, 'as,rapide', 'p', 'nouille_o:200 porc_f:200 chou:0.25 carotte:100 soja_s:30 ketchup:20 huile:15',
  "Coupe le porc en fines lamelles et le chou en lanières. / Fais sauter le porc dans l'huile. [4] / Ajoute chou et carotte. [4] / Ajoute les nouilles cuites, la sauce soja et le ketchup, mélange à feu vif. [2]");
C('nasi_goreng', 'Nasi goreng (riz sauté indonésien) & œuf', 'c/c7/Nasi_Goreng_Kampung_(11967588375).jpg', 15, 15, 1, 'as,riz,epice', 'p', 'riz:160 poulet:200 oeuf:2 soja_s:30 oignon:80 ail:2 piment_p:0.5 concombre:0.5 huile:20',
  "Cuis le riz et laisse-le refroidir. [12] / Fais revenir oignon, ail et piment, puis le poulet en dés. [7] / Ajoute le riz et la sauce soja, fais sauter. [3] / Fais cuire les œufs au plat. [3] / Sers avec un œuf et des tranches de concombre.");
C('curry_japonais', 'Curry japonais au bœuf & riz', '3/3b/Beef_curry_rice_003.jpg', 15, 45, 1, 'as,riz,mijote,restes', 'p', 'boeuf_b:300 pdt:300 carotte:150 oignon:150 curry_e:3 farine:20 beurre:20 riz:160 bouillon:1 miel:10',
  "Fais dorer le bœuf en cubes et l'oignon. [6] / Ajoute carottes et pommes de terre en morceaux, couvre de bouillon. [30] / Fais un roux : beurre fondu, farine et curry. [2] / Ajoute le roux et le miel, laisse épaissir. [5] / Sers avec le riz.");
C('oyakodon', 'Oyakodon (bol de riz poulet & œuf)', '2/29/Oyakodon_003.jpg', 10, 15, 1, 'as,riz,rapide', 'p', 'poulet:250 oeuf:3 oignon:100 soja_s:30 sucre:10 riz:160 oignon_v:0.3',
  "Cuis le riz. [12] / Fais cuire l'oignon émincé dans un fond d'eau avec la sauce soja et le sucre. [4] / Ajoute le poulet en petits morceaux. [6] / Verse les œufs battus, couvre 1 minute. / Dépose sur le riz et parsème d'oignon nouveau.");
C('gyudon', 'Gyūdon (bol de riz au bœuf & oignons)', '4/45/Gyuu-don_001.jpg', 10, 15, 1, 'as,riz,rapide', 'p', 'boeuf_e:250 oignon:150 soja_s:40 sucre:15 gingembre:10 riz:160',
  "Cuis le riz. [12] / Fais cuire l'oignon émincé avec un fond d'eau, la sauce soja, le sucre et le gingembre. [5] / Ajoute le bœuf en fines lamelles. [3] / Dépose le tout sur le riz avec un peu de jus.");
C('kungpao', 'Poulet kung pao (cacahuètes & poivron) & riz', 'c/c2/Kung-pao-shanghai.jpg', 15, 12, 1, 'as,riz,epice', 'p', 'poulet:300 cacahuete:40 poivron:150 oignon_v:0.5 soja_s:30 vinaigre:10 sucre:10 piment_p:0.5 riz:160 huile:15',
  "Cuis le riz. [12] / Fais sauter le poulet en dés dans l'huile très chaude. [5] / Ajoute le poivron et le piment. [3] / Verse soja, vinaigre et sucre, ajoute les cacahuètes. [2] / Parsème d'oignon nouveau et sers.");
C('aigre_doux', 'Porc aigre-doux & riz', '2/2e/Sweet_and_sour_pork.jpg', 20, 15, 2, 'as,riz,gras', 'p', 'porc_f:300 poivron:150 oignon:80 ketchup:40 vinaigre:20 sucre:20 soja_s:20 farine:20 riz:160 huile:30',
  "Cuis le riz. [12] / Coupe le porc en cubes et roule-les dans la farine. / Fais-les dorer dans l'huile. [7] / Ajoute poivron et oignon. [3] / Verse ketchup, vinaigre, sucre et soja, mélange jusqu'à ce que ça nappe. [2]");
C('bulgogi', 'Bulgogi (bœuf mariné coréen) & riz', 'c/ce/Bulgogi_2.jpg', 15, 10, 1, 'as,riz,rapide', 'p', 'boeuf_e:300 soja_s:40 miel:20 ail:2 sesame:5 oignon:80 riz:160 carotte:100',
  "Mélange le bœuf avec soja, miel et ail, laisse mariner 10 min. / Cuis le riz. [12] / Fais sauter l'oignon et la carotte en julienne. [3] / Ajoute le bœuf et fais-le saisir à feu vif. [3] / Parsème de sésame.");
C('laksa', 'Laksa (soupe coco épicée aux crevettes)', '1/1c/Nyonya_Laksa.jpg', 15, 15, 1, 'as,soupe,epice', 'p', 'nouille_r:150 crevette:200 lait_coco:400 curry_p:30 bouillon:1 soja_g:100 citron_v:1',
  "Fais revenir la pâte de curry 1 minute. / Ajoute le lait de coco et 50 cl d'eau avec le bouillon, porte à frémissement. [8] / Ajoute les crevettes. [3] / Fais tremper les nouilles dans l'eau chaude. [5] / Sers nouilles et bouillon avec pousses de soja et citron vert.");
C('massaman', 'Curry massaman au poulet & pommes de terre', 'b/b5/Kaeng_matsaman_kai.JPG', 15, 35, 1, 'as,riz,mijote,restes', 'p', 'cuisse:500 pdt:300 lait_coco:400 curry_p:30 cacahuete:30 oignon:80 riz:160',
  "Fais dorer le poulet en morceaux. [6] / Ajoute la pâte de curry et l'oignon. [2] / Verse le lait de coco, ajoute les pommes de terre en cubes. [25] / Ajoute les cacahuètes. / Sers avec le riz.");
C('banh_mi', 'Bánh mì au poulet & légumes croquants', '0/0c/Bánh_mì_thịt_nướng.png', 20, 10, 1, 'as,streetfood,rapide', 'p', 'baguette:1 poulet:200 carotte:100 concombre:0.5 soja_s:20 mayo:30 coriandre:0.5 vinaigre:20 sucre:10',
  "Fais mariner la carotte râpée dans le vinaigre et le sucre. [10] / Fais dorer le poulet en lamelles avec la sauce soja. [6] / Ouvre la baguette, tartine de mayonnaise. / Garnis de poulet, carottes, concombre et coriandre.");
C('mapo_tofu', 'Mapo tofu & riz', '8/88/Chen_Mapo_Tofu.jpg', 10, 15, 1, 'as,riz,epice', 'p', 'tofu:400 boeuf_h:150 ail:2 gingembre:10 soja_s:30 piment_p:1 oignon_v:0.5 riz:160 huile:15',
  "Cuis le riz. [12] / Fais revenir la viande avec ail, gingembre et piment. [5] / Ajoute 15 cl d'eau, la sauce soja et le tofu en cubes. [6] / Parsème d'oignon nouveau et sers sur le riz.");
C('okonomiyaki', 'Okonomiyaki (galette japonaise au chou)', '5/59/Okonomiyaki_001.jpg', 15, 15, 2, 'as,oeuf', 'p', 'chou:0.5 farine:120 oeuf:3 lardons:100 oignon_v:0.5 mayo:30 soja_s:15 huile:15',
  "Émince finement le chou. / Mélange farine, œufs et 10 cl d'eau, ajoute le chou et l'oignon nouveau. / Verse dans une poêle huilée, ajoute les lardons dessus. [6] / Retourne et cuis l'autre face. [6] / Sers avec mayonnaise et sauce soja.");
C('ramen', 'Ramen au porc & œuf mollet', 'c/c3/Shoyu_Ramen（Tokyo_Ramen）_-_01.jpg', 15, 20, 1, 'as,soupe', 'p', 'nouille_o:200 bouillon:2 soja_s:40 porc_f:200 oeuf:2 oignon_v:0.5 champi:100 huile:10',
  "Cuis les œufs 6 min, passe-les sous l'eau froide et écale-les. [6] / Fais dorer le porc en tranches fines. [6] / Prépare 1 L de bouillon avec la sauce soja, ajoute les champignons. [5] / Cuis les nouilles. [4] / Sers nouilles, bouillon, porc, œuf coupé en deux et oignon nouveau.");
C('pho', 'Phở au bœuf (soupe vietnamienne)', '5/52/Bowl_of_Meatball_pho.jpg', 15, 30, 1, 'as,soupe,leger', 'p', 'nouille_r:200 boeuf_e:200 bouillon:2 oignon:100 gingembre:15 cannelle:0.5 nuoc_mam:20 soja_g:100 citron_v:1 coriandre:0.5',
  "Fais griller l'oignon et le gingembre coupés en deux à la poêle. [5] / Mets-les dans 1,2 L d'eau avec le bouillon, la cannelle et le nuoc-mâm. [20] / Fais tremper les nouilles. [5] / Dépose nouilles et bœuf cru très finement tranché dans les bols, verse le bouillon bouillant dessus. / Ajoute pousses de soja, coriandre et citron vert.");

/* ---------- Soupes ---------- */
C('soupe_poulet', 'Soupe de poulet aux nouilles', 'b/b3/Chicken_Noodle_Soup.jpg', 15, 25, 1, 'us,soupe,leger,reconfort,restes', 'p', 'poulet:250 nouille_o:100 carotte:150 celeri:80 oignon:80 bouillon:2 persil:0.5',
  "Mets le poulet, l'oignon, la carotte et le céleri en dés dans 1,2 L d'eau avec le bouillon. [20] / Sors le poulet et effiloche-le. / Ajoute les nouilles. [4] / Remets le poulet, parsème de persil.");
C('gazpacho', 'Gazpacho & tartines grillées', '9/99/Gazpacho_Malagueño_con_su_“picaíto”_-_Moreno,_Playa_Burriana_(cropped).jpg', 15, 0, 1, 'es,soupe,leger,legumes', 'm', 'tomate:800 concombre:1 poivron:100 ail:1 huile_o:30 vinaigre:15 baguette:1 oeuf:2',
  "Coupe tomates, concombre et poivron en morceaux. / Mixe avec l'ail, l'huile, le vinaigre, sel et poivre. / Mets au frais au moins 1 heure. / Fais cuire les œufs durs. [9] / Sers bien froid avec les œufs hachés et le pain grillé.");
C('soupe_oignon', "Soupe à l'oignon gratinée", "5/5a/Soupe_à_l'oignon.jpg", 15, 40, 1, 'fr,soupe,reconfort', 'f,p', 'oignon:600 beurre:30 farine:15 bouillon:2 baguette:0.5 emmental:80',
  "Fais fondre les oignons émincés dans le beurre jusqu'à ce qu'ils soient bien dorés. [20] / Ajoute la farine, puis 1 L d'eau et le bouillon. [15] / Verse dans des bols, ajoute des tranches de pain et l'emmental. / Fais gratiner au four. [5]");
C('soupe_pois_casses', 'Soupe de pois cassés aux lardons', '4/4a/Hernekeitto.jpg', 10, 50, 1, 'fr,soupe,legumineuse,reconfort,restes', 'p', 'pois_c:250 carotte:100 oignon:80 lardons:100 bouillon:1 baguette:0.5',
  "Rince les pois cassés. / Mets-les dans 1,2 L d'eau avec la carotte, l'oignon et le bouillon. [45] / Fais dorer les lardons. [5] / Mixe ou écrase la soupe, ajoute les lardons. Sers avec du pain.");
C('soupe_tomate', 'Soupe de tomates & croûtons', '8/8c/Tomato_soup,_plant-based_(44040252791).jpg', 10, 25, 1, 'it,soupe,leger', 'p', 'tomate_cc:800 oignon:80 ail:1 creme_l:50 bouillon:1 basilic:0.5 baguette:0.5 emmental:60',
  "Fais revenir l'oignon et l'ail. [4] / Ajoute les tomates, le bouillon et 30 cl d'eau. [20] / Mixe ou écrase, ajoute la crème et le basilic. / Sers avec des croûtons de pain gratinés à l'emmental.");
C('veloute_champi', 'Velouté de champignons & tartines au fromage', '9/98/Cream_mushroom_soup_3.jpg', 10, 25, 1, 'fr,soupe', 'p', 'champi:500 oignon:80 pdt:200 creme_l:100 bouillon:1 beurre:15 baguette:0.5 emmental:60',
  "Fais revenir l'oignon et les champignons émincés dans le beurre. [8] / Ajoute la pomme de terre en dés, le bouillon et 70 cl d'eau. [17] / Mixe ou écrase et ajoute la crème. / Sers avec des tartines gratinées.");
C('soupe_carotte_coco', 'Velouté carottes, coco & cumin', 'a/ab/Carrot_soup.jpg', 10, 25, 1, 'in,soupe,leger,legumes', 'p', 'carotte:600 oignon:80 lait_coco:200 cumin:1 bouillon:1 gingembre:10 pain_c:4 oeuf:2',
  "Fais revenir l'oignon et le gingembre. [3] / Ajoute les carottes en rondelles, le cumin, le bouillon et 60 cl d'eau. [22] / Mixe ou écrase et ajoute le lait de coco. / Sers avec des œufs mollets et du pain.");
C('bouillabaisse', 'Soupe de poisson façon bouillabaisse', '2/24/Bullabessa.jpg', 20, 30, 2, 'fr,soupe,mijote', 'p', 'colin:400 crevette:200 pdt:400 tomate_cc:400 oignon:100 ail:2 herbes_p:1 huile_o:30 baguette:1',
  "Fais revenir l'oignon et l'ail dans l'huile d'olive. [4] / Ajoute tomates, herbes, pommes de terre en rondelles et 80 cl d'eau. [18] / Ajoute le poisson en morceaux et les crevettes. [6] / Sers avec du pain grillé frotté à l'ail.");
C('chowder', 'Chowder de maïs & pommes de terre', 'e/e1/Vegan_Garden_Corn_Chowder_with_Chives_(cropped).jpg', 10, 25, 1, 'us,soupe,reconfort', 'p', 'mais:285 pdt:400 oignon:80 lardons:100 lait:400 bouillon:1 beurre:15',
  "Fais dorer les lardons et l'oignon dans le beurre. [5] / Ajoute les pommes de terre en dés, le bouillon et 40 cl d'eau. [15] / Ajoute le maïs et le lait, chauffe sans bouillir. [5] / Écrase légèrement pour épaissir et sers.");

/* ---------- Street food, burgers, sandwichs ---------- */
C('burger_vege', 'Burger végétarien aux pois chiches & frites', 'e/e0/המבורגר_טבעוני.jpg', 20, 25, 2, 'us,streetfood,legumineuse', 'f,p', 'pain_b:2 pois_ch:400 farine:20 oignon:50 cumin:1 salade:0.5 tomate:150 yaourt:60 frites:400 huile:20',
  "Enfourne les frites selon le paquet. [25] / Écrase les pois chiches avec l'oignon haché, le cumin et la farine. / Forme 2 galettes et fais-les dorer à la poêle. [8] / Garnis les pains : sauce yaourt, salade, tomate, galette.");
C('wrap_poulet_avocat', 'Wraps poulet & avocat', 'f/f8/Smoked_chicken_and_avocado_wrap.jpg', 15, 8, 1, 'mx,streetfood,rapide', 'p', 'tortilla:4 poulet:250 avocat:1 salade:0.5 tomate:150 creme:60 paprika:1 citron_v:1',
  "Fais dorer le poulet en lamelles avec le paprika. [7] / Écrase l'avocat avec le citron vert. / Garnis les tortillas : avocat, poulet, salade, tomate, crème. / Roule bien serré.");
C('tacos_boeuf', 'Tacos de bœuf épicé', '7/73/001_Tacos_de_carnitas,_carne_asada_y_al_pastor.jpg', 15, 10, 1, 'mx,streetfood,epice,rapide', 'p', 'tortilla:6 boeuf_h:300 oignon:80 tomate:200 salade:0.5 cumin:1 paprika:1 cheddar:60 citron_v:1',
  "Fais revenir l'oignon puis la viande avec les épices. [8] / Coupe tomate et salade. / Chauffe les tortillas à la poêle. [2] / Garnis : viande, tomate, salade, fromage, un trait de citron vert.");
C('enchiladas', 'Enchiladas poulet & haricots', 'e/ec/Enchilada_Rice_Beans.jpg', 20, 25, 1, 'mx,four,gras,restes', 'f,p', 'tortilla:4 poulet:250 haricot_r:400 passata:300 cheddar:100 oignon:80 cumin:1',
  "Fais revenir l'oignon et le poulet en dés avec le cumin. [7] / Ajoute les haricots et un tiers du coulis. / Garnis les tortillas, roule-les et range-les dans un plat. / Couvre du reste de coulis et du fromage. / Enfourne à 200 °C. [20]");
C('nachos', 'Nachos gratinés au bœuf', '8/87/Nachos-cheese.jpg', 15, 15, 1, 'mx,four,gras,streetfood', 'f,p', 'chips_t:200 boeuf_h:200 haricot_r:400 cheddar:100 tomate:150 avocat:1 creme:60 cumin:1',
  "Fais revenir la viande avec le cumin, ajoute les haricots. [8] / Étale les chips dans un plat, couvre de viande et de fromage. / Gratine au four. [6] / Ajoute tomate en dés, avocat et crème.");
C('shawarma', 'Shawarma au poulet, pita & crudités', '0/00/Shawarma_2.jpg', 20, 25, 1, 'me,streetfood,epice', 'f', 'pita:4 cuisse:500 yaourt:100 ail:2 cumin:1 paprika:1 citron:1 tomate:150 salade:0.5 oignon_r:50',
  "Fais mariner le poulet désossé avec la moitié du yaourt, l'ail, les épices et le citron. / Fais-le rôtir au four à 220 °C. [22] / Coupe-le en lamelles. / Garnis les pitas : poulet, crudités et sauce au yaourt.");
C('souvlaki', 'Souvlaki de porc, pita & tzatziki', 'c/cd/Ελληνικό_Σουβλάκι_-_panoramio.jpg', 20, 12, 1, 'me,streetfood', 'p', 'porc_f:350 pita:4 yaourt:150 concombre:0.5 ail:1 origan:1 citron:1 tomate:150 oignon_r:50',
  "Coupe le porc en cubes, mélange avec origan, citron et un filet d'huile. / Râpe le concombre, essore-le et mélange-le au yaourt et à l'ail. / Fais griller le porc à la poêle. [10] / Sers dans les pitas avec tomate, oignon et tzatziki.");
C('kefta', 'Keftas de bœuf, semoule & sauce yaourt', '5/5b/Lula_kebab_2.jpg', 20, 15, 1, 'me,epice', 'p', 'boeuf_h:350 oignon:60 cumin:1 persil:0.5 semoule:160 yaourt:100 tomate:150 concombre:0.5',
  "Mélange la viande avec l'oignon râpé, le cumin et le persil. Forme des boudins. / Fais-les dorer à la poêle. [10] / Prépare la semoule avec la même quantité d'eau bouillante salée. [5] / Sers avec la sauce yaourt et la salade tomate-concombre.");
C('houmous_assiette', 'Assiette houmous, crudités & pita', 'b/bf/Lebanese_style_hummus.jpg', 15, 0, 1, 'me,leger,legumineuse,rapide', 'm', 'pois_ch:400 citron:1 ail:1 huile_o:30 cumin:0.5 pita:4 carotte:200 concombre:1 oeuf:2',
  "Mixe les pois chiches avec le citron, l'ail, l'huile, le cumin et un peu d'eau. / Fais cuire les œufs durs. [9] / Coupe carottes et concombre en bâtonnets. / Sers le houmous avec les pitas tiédies, les crudités et les œufs.");
C('sloppy_joe', 'Sloppy joes (burgers bœuf-tomate) & crudités', '9/90/Sloppy_Joe_"homemade".jpg', 10, 15, 1, 'us,streetfood', 'p', 'pain_b:4 boeuf_h:400 oignon:80 poivron:100 ketchup:60 concentre:20 moutarde:10 carotte:200',
  "Fais revenir l'oignon et le poivron hachés, puis la viande. [8] / Ajoute ketchup, concentré, moutarde et un peu d'eau. [6] / Garnis les pains de ce mélange. / Sers avec des carottes en bâtonnets.");
C('pulled_pork', 'Porc effiloché BBQ, pains & coleslaw', 'e/e5/Pulled_pork_while_pulling.JPG', 20, 150, 1, 'us,streetfood,mijote,restes', 'f', 'porc_f:800 bbq:150 oignon:100 pain_b:4 chou:0.25 carotte:150 mayo:40 paprika:1',
  "Frotte le porc avec le paprika, pose-le sur l'oignon dans une cocotte avec la moitié de la sauce et un fond d'eau. / Couvre et enfourne à 160 °C. [150] / Effiloche à la fourchette et mélange au reste de sauce. / Mélange chou et carotte râpés avec la mayonnaise. / Garnis les pains.");
C('grilled_cheese', 'Grilled cheese & soupe de tomates', '1/13/Classic_Grilled_Cheese_Sandwich_(25791331763)_(cropped).jpg', 10, 20, 1, 'us,rapide,reconfort', 'p', 'pain_mie:8 cheddar:150 beurre:30 tomate_cc:400 oignon:60 bouillon:1',
  "Fais revenir l'oignon, ajoute les tomates, le bouillon et 20 cl d'eau. [15] / Mixe ou écrase. / Beurre le pain à l'extérieur, garnis de cheddar. / Fais dorer à la poêle 3 min par face. [6]");
C('club_sandwich', 'Club sandwich poulet & bacon', '5/51/Club_sandwich_at_Café_Picnic.jpg', 15, 10, 1, 'us,rapide', 'p', 'pain_mie:6 poulet:200 lardons:80 tomate:150 salade:0.5 mayo:40 oeuf:2',
  "Fais dorer le poulet en lamelles et les lardons. [8] / Fais cuire les œufs durs et coupe-les en rondelles. [9] / Fais griller le pain. / Monte en 3 étages : mayonnaise, salade, poulet, tomate, œuf, lardons. Coupe en triangles.");
C('pan_bagnat', 'Pan bagnat (thon, œuf & tomate)', '2/2b/Pan-bagnat002.jpg', 15, 10, 1, 'fr,rapide,leger', 'p', 'baguette:1 thon:140 oeuf:2 tomate:200 poivron:80 olive:30 oignon_r:30 huile_o:20',
  "Fais cuire les œufs durs. [9] / Coupe la baguette en deux tronçons, ouvre-les et arrose d'huile d'olive. / Garnis de tomate, poivron, oignon, thon, olives et œufs en rondelles. / Presse un peu et laisse reposer 10 min.");
C('jambon_beurre', 'Jambon-beurre, crudités & fruit', '8/81/Sandwich_jambon-beurre.jpg', 10, 0, 1, 'fr,rapide', '', 'baguette:1 jambon:120 beurre:20 carotte:200 tomate_c:150 pomme:300',
  "Coupe la baguette en deux tronçons et beurre-les. / Garnis de jambon. / Sers avec des carottes en bâtonnets, des tomates cerises et une pomme.");
C('hot_dog', 'Hot-dogs & frites au four', 'b/b1/Hot_dog_with_mustard.png', 10, 25, 1, 'us,streetfood,gras', 'f,p', 'baguette:1 saucisse_f:280 moutarde:15 oignon:60 frites:400 ketchup:30',
  "Enfourne les frites. [25] / Fais chauffer les saucisses dans l'eau frémissante. [8] / Fais dorer l'oignon émincé. [6] / Garnis les morceaux de baguette avec saucisse, oignon, moutarde et ketchup.");

/* ---------- Salades ---------- */
C('salade_pdt', 'Salade de pommes de terre, œufs & thon', 'e/e9/Potato_salad_(1).jpg', 15, 20, 1, 'fr,salade,restes', 'p', 'pdt:600 oeuf:3 thon:140 oignon_r:40 huile:30 vinaigre:15 moutarde:10 persil:0.5',
  "Cuis les pommes de terre dans l'eau salée. [20] / Fais cuire les œufs durs. [9] / Prépare la vinaigrette : moutarde, vinaigre, huile. / Mélange pommes de terre tièdes, œufs, thon, oignon et persil avec la vinaigrette.");
C('grecque', 'Salade grecque & pita', 'f/f2/Greece_Food_Horiatiki.JPG', 15, 0, 1, 'me,salade,leger,rapide', '', 'tomate:400 concombre:1 feta:200 olive:50 oignon_r:50 huile_o:30 origan:0.5 pita:4 pois_ch:400',
  "Coupe tomates, concombre et oignon en morceaux. / Ajoute les pois chiches rincés, les olives et la feta en dés. / Arrose d'huile d'olive et d'origan. / Sers avec les pitas.");
C('caprese', 'Salade caprese, jambon & pain', 'b/b1/Caprese-1_(tigher_crop).jpg', 10, 0, 1, 'it,salade,leger,rapide', '', 'tomate:500 mozza:250 basilic:0.5 huile_o:20 baguette:1 jambon:120',
  "Coupe tomates et mozzarella en tranches. / Alterne-les dans l'assiette avec les feuilles de basilic. / Arrose d'huile d'olive, sale et poivre. / Sers avec le jambon et le pain.");
C('cobb', 'Salade cobb (poulet, œuf, avocat)', '3/38/Cobb_salad,_15_October_2010.jpg', 15, 10, 1, 'us,salade', 'p', 'salade:1 poulet:250 oeuf:2 avocat:1 tomate:200 lardons:80 emmental:40 huile:30 vinaigre:10 moutarde:10',
  "Fais cuire les œufs durs. [9] / Fais dorer le poulet et les lardons. [8] / Coupe tous les ingrédients et dispose-les en rangées sur la salade. / Arrose de vinaigrette à la moutarde.");
C('poke', 'Poke bowl au saumon', '5/5d/Shoyu_and_onion_poke.jpg', 20, 12, 1, 'as,salade,riz', 'p', 'riz:160 saumon:250 avocat:1 concombre:0.5 carotte:100 soja_s:30 sesame:5 vinaigre:10 sucre:5',
  "Cuis le riz, assaisonne-le de vinaigre et de sucre et laisse tiédir. [12] / Coupe le saumon en cubes (saumon extra-frais, ou saisi 2 min à la poêle) et mélange-le à la sauce soja. / Coupe avocat, concombre et carotte. / Dispose le tout sur le riz et parsème de sésame.");
C('nuggets', 'Nuggets de poulet maison, frites & coleslaw', '6/64/Chicken_Nuggets.jpg', 20, 25, 1, 'us,gras', 'f', 'poulet:300 farine:30 oeuf:1 chapelure:60 frites:400 chou:0.25 carotte:150 mayo:50 huile:20',
  "Enfourne les frites. [25] / Coupe le poulet en morceaux, passe-les dans la farine, l'œuf puis la chapelure. / Fais-les dorer à la poêle dans l'huile. [8] / Mélange chou et carotte râpés avec la mayonnaise.");

/* ---------- Mijotés & plats familiaux ---------- */
C('goulash', 'Goulash de bœuf & pommes de terre', '5/5c/Gulyas080.jpg', 20, 90, 1, 'me,mijote,epice,reconfort,restes', 'p', 'boeuf_b:600 oignon:200 paprika:3 tomate_cc:400 poivron:150 pdt:500 bouillon:1 huile:20',
  "Fais dorer le bœuf en cubes dans l'huile. [8] / Ajoute les oignons et le paprika. [4] / Verse tomates, poivron et bouillon, couvre. [60] / Ajoute les pommes de terre en cubes. [25]");
C('boeuf_carottes', 'Bœuf aux carottes', 'e/e6/Lamb-stew.jpg', 20, 120, 1, 'fr,mijote,reconfort,restes', 'p', 'boeuf_b:700 carotte:500 oignon:150 bouillon:1 farine:20 bouquet:1 pdt:500 huile:20',
  "Fais dorer le bœuf en morceaux, saupoudre de farine. [8] / Ajoute oignons, carottes en rondelles, bouquet garni et bouillon à hauteur. / Couvre et laisse mijoter doucement. [100] / Cuis les pommes de terre à l'eau et sers. [20]");
C('coq_au_vin', 'Coq au vin & pommes de terre', '5/5a/Gourmet_coq_au_vin.jpg', 25, 75, 2, 'fr,mijote,reconfort,restes', 'p', 'cuisse:1000 vin_r:500 lardons:120 champi:250 oignon:150 carotte:150 farine:20 bouquet:1 pdt:600 beurre:20',
  "Fais dorer le poulet dans le beurre, réserve. [8] / Fais revenir lardons, oignons et carottes, saupoudre de farine. [5] / Remets le poulet, verse le vin et le bouquet garni. [50] / Ajoute les champignons. [15] / Sers avec les pommes de terre cuites à l'eau.");
C('tajine_poulet', 'Tajine de poulet, carottes & pois chiches', '3/3a/Tajine-marocain-un-plat-varie-et-sain_(cropped).jpg', 20, 50, 1, 'me,mijote,epice,restes', 'p', 'cuisse:800 carotte:300 courgette:300 pois_ch:400 oignon:150 ras:2 citron:1 olive:50 semoule:200 huile_o:30',
  "Fais dorer le poulet avec l'oignon et le ras el hanout. [8] / Ajoute carottes, 30 cl d'eau, couvre. [25] / Ajoute courgettes, pois chiches, olives et citron en quartiers. [15] / Prépare la semoule et sers.");
C('paprikash', 'Poulet au paprika & à la crème, tagliatelles', '9/9c/Chicken_Paprikash_(Csirke_Paprikás).jpg', 15, 40, 1, 'me,mijote,reconfort,gras', 'p', 'cuisse:800 oignon:200 paprika:3 creme:150 tomate_cc:200 tagliatelle:200 huile:15',
  "Fais dorer le poulet. [8] / Ajoute les oignons et le paprika. [4] / Verse les tomates et 15 cl d'eau, couvre. [25] / Ajoute la crème hors du feu. / Sers avec les tagliatelles. [6]");
C('stroganoff', 'Bœuf stroganoff & tagliatelles', '9/95/Moscow_(8351271825).jpg', 15, 20, 1, 'me,pates,gras', 'p', 'boeuf_e:400 champi:250 oignon:100 creme:150 moutarde:10 paprika:1 tagliatelle:200 beurre:20',
  "Fais saisir le bœuf en lamelles dans le beurre, réserve. [4] / Fais revenir oignon et champignons. [8] / Ajoute crème, moutarde, paprika, puis le bœuf. [3] / Sers avec les tagliatelles. [6]");
C('marengo', 'Poulet Marengo & riz', '2/2c/Poulet_Marengo.jpg', 15, 45, 1, 'fr,mijote,restes', 'p', 'cuisse:800 tomate_cc:400 champi:250 oignon:100 ail:2 vin_b:150 riz:200 huile_o:20 herbes_p:1',
  "Fais dorer le poulet dans l'huile d'olive. [8] / Ajoute oignon et ail, puis vin blanc, tomates et herbes, couvre. [30] / Ajoute les champignons. [10] / Sers avec le riz.");
C('frittata', 'Frittata courgettes & feta', '7/77/Frittata02.jpg', 10, 20, 1, 'it,oeuf,leger', 'p', 'oeuf:6 courgette:300 feta:100 oignon:60 huile_o:15 salade:0.5 baguette:0.5',
  "Fais revenir l'oignon et la courgette en rondelles. [8] / Verse les œufs battus, ajoute la feta émiettée. / Couvre et laisse cuire à feu doux. [10] / Sers en parts avec la salade et du pain.");
C('oeufs_brouilles', 'Œufs brouillés, champignons & tartines', '2/20/Scrambed_eggs.jpg', 5, 10, 1, 'us,oeuf,rapide', 'p', 'oeuf:5 beurre:15 champi:200 pain_c:4 tomate_c:150',
  "Fais sauter les champignons émincés dans la moitié du beurre. [5] / Fais fondre le reste du beurre à feu doux, verse les œufs battus et remue sans arrêt. [4] / Fais griller le pain. / Sers avec les tomates cerises.");
C('cottage_pie', 'Cottage pie (bœuf, légumes & purée)', "5/52/Homerton_College_-_Shepherd's_pie_(cropped).jpg", 25, 30, 1, 'us,four,pdt,reconfort,restes,gras', 'f,p', 'pdt:700 boeuf_h:350 carotte:150 petit_pois:100 oignon:80 lait:150 beurre:20 cheddar:60 bouillon:1',
  "Cuis les pommes de terre et écrase-les avec le lait et le beurre. [20] / Fais revenir oignon, carotte en dés et viande, ajoute petits pois et bouillon. [10] / Mets la viande dans un plat, couvre de purée et de fromage. / Enfourne à 200 °C. [20]");
C('saucisses_puree', 'Saucisses, purée & petits pois', '9/9c/Sausage_and_mash_with_peas.jpg', 10, 25, 1, 'fr,pdt,reconfort,gras', 'p', 'saucisse:500 pdt:700 lait:150 beurre:20 petit_pois:200 oignon:100 bouillon:1',
  "Cuis les pommes de terre à l'eau. [20] / Fais dorer les saucisses à la poêle. [15] / Fais revenir l'oignon, ajoute un peu de bouillon pour faire une sauce. [5] / Cuis les petits pois. [5] / Écrase les pommes de terre avec le lait et le beurre.");
C('steak_frites', 'Steak haché, frites au four & salade', '9/9a/Reel_and_Brand_-_September_2021_-_Sarah_Stierch_05.jpg', 5, 25, 1, 'fr,rapide,pdt', 'f,p', 'steak_h:2 frites:400 salade:0.5 moutarde:10 huile:10',
  "Enfourne les frites selon le paquet. [25] / Fais cuire les steaks à la poêle bien chaude, 2 à 4 min par face. [6] / Sers avec la salade et la moutarde.");
C('escalope_panee', 'Escalope de dinde panée, pommes de terre & salade', '2/22/Breitenlesau_Krug_Bräu_Schnitzel.JPG', 20, 20, 1, 'me,pdt,gras', 'p', 'dinde:300 farine:30 oeuf:1 chapelure:60 pdt:500 salade:0.5 citron:1 huile:40',
  "Cuis les pommes de terre à l'eau. [20] / Aplatis les escalopes, passe-les dans la farine, l'œuf puis la chapelure. / Fais-les dorer dans l'huile. [8] / Sers avec un quartier de citron et la salade.");
C('cordon_bleu', 'Cordons bleus maison & haricots verts', 'c/cd/Cordon-bleu-2.jpg', 25, 20, 2, 'fr,gras', 'p', 'dinde:300 jambon:80 emmental:60 farine:20 oeuf:1 chapelure:60 haricot_v_s:400 huile:30',
  "Ouvre les escalopes en portefeuille, garnis de jambon et fromage, referme. / Passe-les dans la farine, l'œuf puis la chapelure. / Fais-les dorer doucement dans l'huile. [12] / Cuis les haricots verts. [10]");
C('fish_chips', 'Fish & chips au four & petits pois', 'f/ff/Fish_and_chips_blackpool.jpg', 20, 25, 1, 'us,poisson,gras', 'f', 'colin:400 farine:40 oeuf:1 chapelure:60 frites:500 petit_pois:200 citron:1 huile:20',
  "Enfourne les frites. [25] / Passe le poisson dans la farine, l'œuf puis la chapelure. / Fais-le dorer dans l'huile. [8] / Cuis les petits pois. [5] / Sers avec le citron.");
C('poisson_pane_puree', 'Poisson pané, purée & carottes', '6/64/Fishfinger_classic_fried_2.jpg', 10, 25, 1, 'fr,rapide,pdt', 'p', 'poisson_pane:6 pdt:600 lait:150 beurre:20 carotte:300',
  "Cuis les pommes de terre et les carottes à l'eau. [20] / Écrase les pommes de terre avec le lait et le beurre. / Fais dorer le poisson pané à la poêle. [8]");
C('poivrons_farcis', 'Poivrons farcis au quinoa & feta', '2/20/Quinoa_stuffed_peppers.jpg', 20, 35, 1, 'me,four,leger,legumes', 'f,p', 'poivron:500 quinoa:120 tomate_cc:400 feta:100 oignon:60 cumin:1 pois_ch:400 huile_o:15',
  "Cuis le quinoa. [15] / Mélange-le avec oignon revenu, pois chiches, la moitié des tomates, le cumin et la feta. / Garnis les poivrons coupés en deux. / Range-les sur le reste des tomates et enfourne à 190 °C. [30]");
C('imam_bayildi', 'Aubergines farcies à la turque & boulgour', '7/7b/İmam_bayıldı_AvL.JPG', 20, 40, 2, 'me,four,leger,legumes', 'f,p', 'aubergine:700 tomate:400 oignon:200 ail:2 huile_o:40 persil:0.5 boulgour:160 yaourt:150',
  "Fais dorer les aubergines coupées en deux dans l'huile. [8] / Fais fondre oignons, ail et tomates. [10] / Creuse les aubergines, garnis-les de cette farce. / Enfourne à 180 °C. [30] / Sers avec le boulgour et le yaourt.");
C('feuillete_epinards', 'Feuilleté épinards & feta', '3/37/Spanakopita.jpg', 20, 35, 1, 'me,four,gras', 'f,p', 'pate_f:1 epinard_s:500 feta:200 oeuf:2 oignon:60 salade:0.5',
  "Fais décongeler les épinards à la poêle avec l'oignon et presse-les. [8] / Mélange avec la feta et les œufs. / Étale sur la pâte, replie les bords. / Enfourne à 200 °C. [30] / Sers avec la salade.");
C('chana_epinards', 'Pois chiches aux épinards façon chana masala & riz', '8/8e/Chana_masala.jpg', 10, 25, 1, 'in,legumineuse,epice,restes', 'p', 'pois_ch:800 epinard_s:300 tomate_cc:400 oignon:100 garam:2 gingembre:10 ail:2 basmati:160 huile:15',
  "Fais revenir oignon, ail, gingembre et épices. [5] / Ajoute tomates, pois chiches et épinards. [18] / Cuis le riz. [12] / Sers ensemble.");
C('palak_tofu', "Épinards à l'indienne & tofu, riz basmati", 'b/b7/Palakpaneer_Rayagada_Odisha_0009.jpg', 10, 25, 1, 'in,epice,legumes', 'p', 'epinard_s:600 tofu:300 creme_l:100 garam:2 oignon:80 ail:2 gingembre:10 basmati:160 huile:15',
  "Fais revenir oignon, ail, gingembre et épices. [5] / Ajoute les épinards et laisse cuire. [10] / Ajoute la crème et le tofu en cubes doré à part. [8] / Sers avec le riz.");
C('aloo_gobi', 'Aloo gobi (pommes de terre & chou-fleur épicés)', 'a/a9/Aloo_Ghobi.jpg', 15, 30, 1, 'in,epice,legumes', 'p', 'pdt:500 chou_fleur:1 tomate_cc:400 oignon:100 curry_e:2 cumin:1 gingembre:10 coriandre:0.5 huile:20 pita:2 yaourt:150',
  "Fais revenir l'oignon, le gingembre et les épices. [5] / Ajoute pommes de terre et chou-fleur en morceaux, puis les tomates, couvre. [25] / Parsème de coriandre. / Sers avec pita chaude et yaourt.");
C('korma', 'Poulet korma & riz', 'a/a8/Chicken_Korma.JPG', 15, 25, 1, 'in,riz', 'p', 'poulet:300 yaourt:100 creme_l:100 amande:30 oignon:100 garam:2 basmati:160 huile:15',
  "Fais fondre l'oignon. [6] / Ajoute le poulet en morceaux et les épices. [6] / Ajoute yaourt, crème et poudre d'amande. [12] / Sers avec le riz basmati.");

/* ---------- Afrique ---------- */
C('mafe', 'Mafé de poulet (sauce arachide) & riz', '3/31/Mafe.malien.jpg', 20, 50, 1, 'af,mijote,restes', 'p', 'cuisse:800 beurre_c:100 tomate_cc:400 concentre:30 oignon:150 carotte:200 patate_d:400 riz:200 bouillon:1',
  "Fais dorer le poulet avec l'oignon. [8] / Ajoute concentré, tomates, bouillon et 40 cl d'eau. / Ajoute le beurre de cacahuète, les carottes et la patate douce en cubes. [40] / Sers avec le riz.");
C('yassa', 'Poulet yassa (oignons & citron) & riz', '4/45/Poulet_Yassa_Chicken_rice_with_onion_sauce.jpg', 20, 45, 1, 'af,mijote,restes', 'p', 'cuisse:800 oignon:500 citron:3 moutarde:20 ail:2 riz:200 huile:30 bouillon:1',
  "Fais mariner le poulet avec citron, moutarde, ail et oignons émincés (1 h si possible). / Fais dorer le poulet, réserve. [8] / Fais fondre les oignons de la marinade. [12] / Remets le poulet avec un peu de bouillon, couvre. [25] / Sers avec le riz.");
C('jollof', 'Riz jollof au poulet', '0/0a/Jollof_Rice_with_Stew.jpg', 20, 45, 1, 'af,riz,epice,restes', 'p', 'riz:250 cuisse:600 tomate_cc:400 concentre:30 poivron:150 oignon:150 paprika:1 curry_e:1 bouillon:1 huile:30',
  "Fais dorer le poulet, réserve. [8] / Mixe ou hache tomates, poivron et oignon, fais cuire avec le concentré et les épices. [10] / Ajoute le riz, le bouillon et 40 cl d'eau, remets le poulet. / Couvre et laisse cuire à feu doux. [25]");
C('thieboudienne', 'Thiéboudienne (riz au poisson & légumes)', '5/51/Thieboudienne.JPG', 25, 50, 2, 'af,riz,poisson,restes', 'p', 'riz:250 colin:400 tomate_cc:200 concentre:60 carotte:200 chou:0.25 patate_d:300 aubergine:200 oignon:100 ail:2 persil:0.5 huile:40',
  "Fais revenir oignon, ail et concentré dans l'huile. [5] / Ajoute tomates, 1 L d'eau et les légumes en gros morceaux. [25] / Ajoute le poisson. [8] / Retire poisson et légumes, cuis le riz dans le bouillon. [18] / Sers le riz avec le poisson et les légumes.");
C('wat', 'Wat de poulet épicé (Éthiopie) & riz', '5/54/Ethiopian_wat.jpg', 20, 50, 1, 'af,mijote,epice', 'p', 'cuisse:800 oignon:400 paprika:3 piment_p:1 gingembre:10 ail:2 oeuf:2 beurre:30 riz:200',
  "Fais fondre longuement les oignons hachés à sec puis avec le beurre. [15] / Ajoute épices, ail et gingembre. [2] / Ajoute le poulet et 30 cl d'eau, couvre. [30] / Ajoute les œufs durs écalés. / Sers avec le riz.");
C('bobotie', "Bobotie (gratin de bœuf épicé d'Afrique du Sud)", 'f/f1/Bobotie,_South_African_dish.jpg', 20, 40, 1, 'af,four,epice', 'f,p', 'boeuf_h:500 oignon:100 curry_e:2 pain_mie:2 lait:200 oeuf:2 pomme:150 riz:200',
  "Fais revenir l'oignon, la viande et le curry, ajoute la pomme râpée et le pain trempé dans la moitié du lait. [10] / Tasse dans un plat. / Bats les œufs avec le reste du lait et verse dessus. / Enfourne à 180 °C. [30] / Sers avec le riz.");

/* ---------- France & Europe ---------- */
C('choucroute', 'Choucroute garnie', '9/93/2021-01-10_13-08-38_ILCE-6500_DSC01353_DxO_(50958169387).jpg', 15, 60, 1, 'fr,mijote,reconfort,gras', 'p', 'choucroute:800 saucisse_f:280 porc_ps:400 pdt:500 vin_b:150',
  "Rince la choucroute. / Mets-la dans une cocotte avec le vin, le porc et 20 cl d'eau, couvre. [40] / Ajoute les pommes de terre épluchées et les saucisses. [20]");
C('piperade', 'Piperade aux œufs & jambon', '2/23/Pipérade.jpg', 15, 30, 1, 'fr,oeuf,legumes', 'p', 'poivron:500 tomate:400 oignon:100 ail:2 oeuf:4 jambon:120 piment_p:0.5 huile_o:20 baguette:1',
  "Fais fondre oignon et poivrons en lanières dans l'huile d'olive. [12] / Ajoute tomates, ail et piment. [12] / Casse les œufs dessus et laisse prendre. [5] / Sers avec le jambon poêlé et le pain.");
C('pissaladiere', 'Pissaladière & salade', 'e/ee/Pissaladière.jpg', 20, 45, 1, 'fr,four', 'f,p', 'pate_p:1 oignon:800 anchois:40 olive:40 huile_o:30 herbes_p:1 salade:1 oeuf:2',
  "Fais fondre doucement les oignons émincés dans l'huile d'olive avec les herbes. [25] / Étale-les sur la pâte, dispose anchois et olives. / Enfourne à 220 °C. [20] / Sers avec la salade et des œufs durs.");
C('steak_poivre', 'Steak au poivre & pommes sautées', '6/6c/Steak_au_poivre_2025.jpg', 10, 25, 1, 'fr,pdt', 'p', 'steak:300 creme:100 pdt:600 beurre:20 huile:15 salade:0.5',
  "Fais sauter les pommes de terre en dés dans l'huile. [20] / Enrobe les steaks de poivre concassé, saisis-les dans le beurre. [6] / Déglace avec la crème, laisse épaissir. [2] / Sers avec les pommes de terre et la salade.");
C('raclette', 'Raclette (à la poêle ou à l’appareil)', '2/2f/Raclette_20040817_140816.jpg', 10, 25, 1, 'fr,pdt,reconfort,fromage,gras', 'p', 'pdt:800 raclette:400 jambon:160 salade:1',
  "Cuis les pommes de terre avec la peau. [25] / Fais fondre le fromage à l'appareil, ou à la poêle sur les pommes de terre coupées. / Sers avec le jambon et la salade.");
C('crepes_salees', 'Crêpes jambon, œuf & fromage', '0/09/Crepes_dsc07085.jpg', 15, 20, 2, 'fr,oeuf', 'p', 'farine:150 oeuf:5 lait:300 beurre:20 jambon:120 emmental:80 salade:0.5',
  "Mélange farine, 2 œufs et lait jusqu'à obtenir une pâte lisse. / Fais cuire les crêpes dans une poêle beurrée. [10] / Remets une crêpe dans la poêle, ajoute jambon, fromage et un œuf. [3] / Replie les bords et sers avec la salade.");
C('gambas_ail', "Crevettes à l'ail & riz", '6/65/Gambas_al_ajillo.jpg', 10, 15, 1, 'es,rapide,riz', 'p', 'crevette:300 ail:4 piment_p:0.5 huile_o:40 persil:0.5 riz:160 citron:1 courgette:300',
  "Cuis le riz. [12] / Fais sauter la courgette en dés. [6] / Fais chauffer l'huile avec l'ail émincé et le piment, ajoute les crevettes. [3] / Parsème de persil et sers avec le citron.");
C('poule_au_pot', 'Poule au pot & légumes', 'b/b3/Poule_au_pot_02.jpg', 20, 120, 1, 'fr,mijote,soupe,reconfort,restes', 'p', 'poulet_e:1400 carotte:400 poireau:400 navet:300 oignon:100 bouquet:1 riz:200 bouillon:1',
  "Mets le poulet dans une grande cocotte, couvre d'eau avec le bouillon, l'oignon et le bouquet garni. [60] / Ajoute les légumes en gros morceaux. [45] / Cuis le riz dans un peu de bouillon. [15] / Sers le poulet découpé avec les légumes, le riz et le bouillon.");
C('tomates_farcies', 'Tomates farcies & riz', 'c/cc/Pomidor_dolması_Azerbaijani_cuisine.jpg', 25, 45, 1, 'fr,four,restes', 'f,p', 'tomate:1000 boeuf_h:300 oignon:60 persil:0.5 riz:160 oeuf:1 pain_mie:1',
  "Évide les tomates, garde la pulpe. / Mélange viande, oignon, persil, œuf et pain trempé. / Farcis les tomates, range-les dans un plat avec la pulpe et le riz cru autour, plus 20 cl d'eau. / Enfourne à 180 °C. [45]");
C('riz_haricots', 'Riz & haricots rouges à la créole', '0/07/Rice_and_beans,_Hotel_in_Itatiaia.jpeg', 10, 25, 1, 'mx,riz,legumineuse,restes', 'p', 'riz:200 haricot_r:400 oignon:80 poivron:100 ail:2 cumin:1 paprika:1 bouillon:1 huile:15 oeuf:2',
  "Fais revenir oignon, poivron et ail avec les épices. [5] / Ajoute le riz, mélange, puis 45 cl de bouillon et les haricots. [18] / Sers avec un œuf au plat.");

/* ---------- Petits-déjeuners ---------- */
C('porridge', 'Porridge banane & cannelle', '6/67/Oatmeal_(1).jpg', 2, 6, 1, 'matin,rapide', 'p', 'flocons:100 lait:400 banane:150 cannelle:0.5 miel:15',
  "Fais chauffer le lait avec les flocons en remuant. [5] / Ajoute la banane en rondelles, la cannelle et le miel.");
C('pancakes', 'Pancakes moelleux & miel', '4/40/Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg', 10, 12, 1, 'matin,us', 'p', 'farine:150 oeuf:1 lait:200 sucre:15 levure:0.5 beurre:15 miel:30',
  "Mélange farine, sucre et levure, puis l'œuf et le lait. / Fais cuire des petits tas de pâte dans une poêle beurrée, 2 min par face. [12] / Arrose de miel.");
C('crepes', 'Crêpes sucrées', '0/09/Crepes_dsc07085.jpg', 10, 15, 1, 'matin,dessert,fr', 'p', 'farine:125 oeuf:2 lait:250 sucre:10 beurre:15 confiture:40',
  "Mélange farine et sucre, ajoute les œufs puis le lait petit à petit. / Laisse reposer si tu as le temps. / Fais cuire les crêpes dans une poêle beurrée. [15] / Garnis de confiture.");
C('pain_perdu', 'Pain perdu à la cannelle', '4/42/FrenchToast.JPG', 5, 8, 1, 'matin,dessert,fr', 'p', 'pain_mie:4 oeuf:2 lait:150 sucre:15 beurre:15 cannelle:0.5',
  "Bats les œufs avec le lait, le sucre et la cannelle. / Trempe les tranches de pain. / Fais-les dorer dans le beurre, 2 min par face. [6]");
C('bol_granola', 'Bol yaourt, granola maison & fruits rouges', '9/94/Granola,_yogurt,_fruit._(16696981528).jpg', 5, 15, 1, 'matin', 'f', 'flocons:80 miel:20 noix:20 yaourt:250 fruits_r:150',
  "Mélange flocons, noix et miel, étale sur une plaque. / Fais dorer au four à 170 °C en remuant à mi-cuisson. [15] / Sers sur le yaourt avec les fruits rouges.");
C('bircher', 'Bircher muesli (flocons trempés & pomme)', 'd/da/Dorset_Cereals_muesli.jpg', 5, 0, 1, 'matin,rapide', '', 'flocons:100 lait:200 yaourt_n:2 pomme:150 miel:10',
  "La veille, mélange flocons, lait et yaourt. / Le matin, ajoute la pomme râpée et le miel.");
C('smoothie', 'Smoothie banane & fruits rouges', '0/0c/Kiwi_Smoothie.jpg', 5, 0, 1, 'matin,gouter,rapide', 'm', 'banane:200 fruits_r:150 yaourt_n:2 lait:150 pain_c:2',
  "Mixe banane, fruits rouges, yaourts et lait. / Sers avec une tartine de pain complet.");
C('avocado_toast', 'Tartines avocat & œuf', '5/5b/Avocado_toast_at_Voyager_Espresso_(33134505776).jpg', 5, 8, 1, 'matin,rapide', 'p', 'pain_c:4 avocat:1 oeuf:2 citron:0.5',
  "Fais cuire les œufs mollets ou au plat. [6] / Fais griller le pain. / Écrase l'avocat avec le citron, étale sur le pain et ajoute l'œuf.");
C('banana_bread', 'Banana bread', '5/55/Banana_bread_slices.jpg', 15, 50, 1, 'matin,gouter', 'f', 'banane:350 farine:200 oeuf:2 sucre:80 beurre:80 levure:1',
  "Écrase les bananes, ajoute le beurre fondu, les œufs et le sucre. / Ajoute farine et levure. / Verse dans un moule à cake et enfourne à 180 °C. [50]", 8);
C('oeufs_coque', 'Œufs à la coque & mouillettes', 'c/cc/Soft-boiled-egg.jpg', 3, 4, 1, 'matin,rapide', 'p', 'oeuf:4 pain_mie:4 beurre:15 orange:300',
  "Plonge les œufs dans l'eau bouillante. [3] / Coupe le pain beurré en mouillettes. / Sers avec une orange.");
C('oeufs_plat', 'Œufs au plat, tomates & pain complet', 'f/f0/Fried_Egg_2.jpg', 3, 6, 1, 'matin,rapide', 'p', 'oeuf:4 tomate:200 pain_c:4 beurre:10',
  "Fais cuire les œufs dans le beurre. [4] / Fais revenir les tomates coupées en deux. / Sers avec le pain.");
C('fromage_blanc_miel', 'Fromage blanc, miel & noix', '7/7e/Fromage-blanc1_cropped.jpg', 3, 0, 1, 'matin,dessert,rapide', '', 'fromage_b:300 miel:20 noix:20 pain_c:2',
  "Verse le fromage blanc dans des bols. / Ajoute le miel et les noix. / Sers avec une tartine.");
C('tartines_confiture', 'Tartines beurre-confiture, yaourt & orange', 'b/b8/Joghurt.jpg', 3, 0, 1, 'matin,rapide', '', 'pain_c:4 beurre:15 confiture:30 yaourt_n:2 orange:300',
  "Tartine le pain de beurre et de confiture. / Sers avec un yaourt et une orange.");

/* ---------- Desserts ---------- */
C('crumble_pommes', 'Crumble aux pommes', '2/2d/Vegan_apple_crumble_(8293111737).jpg', 15, 30, 1, 'dessert,fr', 'f', 'pomme:600 farine:80 beurre:60 sucre:60 cannelle:0.5',
  "Coupe les pommes en morceaux dans un plat, ajoute la cannelle. / Sable du bout des doigts farine, sucre et beurre. / Recouvre les pommes. / Enfourne à 180 °C. [30]", 4);
C('clafoutis', 'Clafoutis aux fruits rouges', '6/6a/Clafoutis3.jpg', 10, 35, 1, 'dessert,fr', 'f', 'fruits_r:400 oeuf:3 lait:250 farine:60 sucre:70 beurre:10',
  "Beurre un plat et étale les fruits. / Bats œufs et sucre, ajoute la farine puis le lait. / Verse sur les fruits. / Enfourne à 180 °C. [35]", 6);
C('gateau_yaourt', 'Gâteau au yaourt', '9/9a/Pound_cake_2.jpg', 10, 35, 1, 'dessert,gouter,fr', 'f', 'yaourt_n:1 farine:250 sucre:150 oeuf:3 huile:80 levure:1',
  "Verse le yaourt dans un saladier et garde le pot pour mesurer : 2 pots de sucre, 3 œufs, 3 pots de farine, la levure, 1/2 pot d'huile. / Mélange. / Verse dans un moule et enfourne à 180 °C. [35]", 8);
C('mousse_choco', 'Mousse au chocolat', 'c/cb/Chocolate_coffee_mousse.jpg', 20, 0, 2, 'dessert,fr', 'p', 'chocolat:200 oeuf:6 sucre:20',
  "Fais fondre le chocolat au bain-marie. / Sépare les blancs des jaunes, mélange les jaunes au chocolat. / Monte les blancs en neige avec le sucre et incorpore-les délicatement. / Mets au frais au moins 3 heures. (Œufs crus : à éviter pour les femmes enceintes et les jeunes enfants.)", 6);
C('riz_lait', 'Riz au lait', '4/40/Kheer_with_condensed_milk..JPG', 5, 40, 1, 'dessert,fr', 'p', 'arborio:100 lait:800 sucre:60 vanille:1',
  "Porte le lait à ébullition avec la vanille. / Ajoute le riz et laisse cuire à feu très doux en remuant souvent. [35] / Ajoute le sucre en fin de cuisson. Sers tiède ou froid.", 6);
C('compote', 'Compote de pommes maison', 'f/fa/Applesauce.jpg', 10, 20, 1, 'dessert,gouter', 'p', 'pomme:1000 sucre:20 cannelle:0.5',
  "Épluche et coupe les pommes. / Fais-les cuire avec un fond d'eau, le sucre et la cannelle. [20] / Écrase à la fourchette.", 6);
C('tarte_tatin', 'Tarte Tatin', '1/16/Franse_tarte_tatin.jpg', 20, 40, 2, 'dessert,fr', 'f,p', 'pate_b:1 pomme:1000 sucre:120 beurre:60',
  "Fais un caramel avec le sucre et le beurre dans un moule allant sur le feu. [6] / Range les pommes en quartiers serrés dessus. [10] / Couvre de pâte, rentre les bords. / Enfourne à 200 °C. [30] / Retourne tiède sur un plat.", 6);
C('tarte_pommes', 'Tarte aux pommes', '2/2f/Apple_pie_14.jpg', 20, 35, 1, 'dessert,fr', 'f', 'pate_b:1 pomme:800 sucre:40 beurre:20',
  "Étale la pâte dans un moule. / Dispose les pommes en fines lamelles. / Saupoudre de sucre, ajoute des noisettes de beurre. / Enfourne à 200 °C. [35]", 6);
C('brownie', 'Brownie aux noix', '6/68/Chocolatebrownie.JPG', 15, 25, 1, 'dessert,gouter,us', 'f', 'chocolat:200 beurre:120 sucre:150 oeuf:3 farine:80 noix:50',
  "Fais fondre chocolat et beurre. / Ajoute sucre, œufs, farine puis noix. / Verse dans un moule et enfourne à 180 °C. [25]", 10);
C('gateau_choco', 'Gâteau au chocolat', '5/55/Chocolate_fudge_cake.jpg', 15, 25, 1, 'dessert,gouter,fr', 'f', 'chocolat:200 beurre:150 sucre:120 oeuf:4 farine:50',
  "Fais fondre chocolat et beurre. / Ajoute sucre, œufs un par un, puis farine. / Enfourne à 180 °C. [25]", 8);
C('panna_cotta', 'Panna cotta aux fruits rouges', '8/80/Panna_Cotta_with_cream_and_garnish.jpg', 10, 5, 1, 'dessert,it', 'p', 'creme_l:400 sucre:50 vanille:1 agar:1 fruits_r:200',
  "Porte la crème, le sucre, la vanille et l'agar-agar à ébullition 2 minutes. [3] / Verse dans des verres et mets au frais au moins 3 heures. / Fais cuire les fruits rouges avec un peu de sucre et verse dessus.", 4);
C('creme_caramel', 'Crème caramel', '5/58/Cremecaramel.jpg', 15, 40, 2, 'dessert,fr', 'f', 'lait:500 oeuf:4 sucre:150 vanille:1',
  "Fais un caramel avec 100 g de sucre et un peu d'eau, verse-le dans des ramequins. [6] / Bats les œufs avec le reste de sucre et la vanille, ajoute le lait chaud. / Verse dans les ramequins et cuis au bain-marie à 160 °C. [35] / Mets au frais.", 6);
C('cookies', 'Cookies aux pépites de chocolat', 'b/b4/Choco_chip_cookie.png', 15, 12, 1, 'gouter,dessert,us', 'f', 'farine:200 beurre:100 sucre:120 oeuf:1 chocolat:100 levure:0.5',
  "Mélange beurre mou et sucre, ajoute l'œuf, puis farine et levure. / Ajoute le chocolat haché. / Forme des boules sur une plaque. / Enfourne à 180 °C. [12]", 12);
C('muffins', 'Muffins aux fruits rouges', '2/25/NCI_Visuals_Food_Muffins.jpg', 15, 22, 1, 'gouter,matin,us', 'f', 'farine:200 sucre:100 oeuf:2 lait:150 huile:80 levure:1 fruits_r:150',
  "Mélange les ingrédients secs, puis ajoute les liquides sans trop travailler. / Ajoute les fruits. / Remplis des moules aux 2/3. / Enfourne à 180 °C. [22]", 10);
C('far_breton', 'Far breton', '!9/9e/Far-breton.jpg', 10, 45, 1, 'dessert,fr', 'f', 'farine:125 sucre:100 oeuf:3 lait:500 beurre:20',
  "Mélange farine et sucre, ajoute les œufs puis le lait. / Verse dans un plat beurré. / Enfourne à 200 °C. [45]", 6);
C('madeleines', 'Madeleines au citron', '!1/10/Madeleines_pic.jpg', 15, 12, 1, 'gouter,fr', 'f', 'farine:100 sucre:80 oeuf:2 beurre:80 levure:0.5 citron:0.5',
  "Bats œufs et sucre, ajoute farine, levure, zeste de citron et beurre fondu. / Laisse reposer 30 min au frais. / Remplis les moules et enfourne à 200 °C. [12]", 10);
C('marbre', 'Gâteau marbré', 'a/a0/Marmorkuchen.jpg', 20, 45, 1, 'gouter,dessert,fr', 'f', 'farine:200 sucre:150 oeuf:4 beurre:150 cacao:20 levure:1',
  "Prépare la pâte : beurre mou, sucre, œufs, farine et levure. / Partage en deux, ajoute le cacao dans une moitié. / Alterne les pâtes dans un moule à cake. / Enfourne à 170 °C. [45]", 8);
C('tarte_citron', 'Tarte au citron', '4/4c/Lemon_tart_-_star5112.jpg', 25, 30, 2, 'dessert,fr', 'f,p', 'pate_b:1 citron:4 oeuf:3 sucre:120 beurre:60',
  "Fais cuire la pâte à blanc à 180 °C. [15] / Fais épaissir au bain-marie le jus et le zeste des citrons, les œufs et le sucre en fouettant. [10] / Ajoute le beurre hors du feu. / Verse sur la pâte et mets au frais.", 6);
C('ile_flottante', 'Îles flottantes', '3/3d/Ujuvad_saarekesed.jpg', 20, 15, 2, 'dessert,fr', 'p', 'oeuf:4 lait:500 sucre:100 vanille:1',
  "Prépare une crème anglaise avec le lait, les jaunes, 60 g de sucre et la vanille, sans faire bouillir. [10] / Monte les blancs en neige avec le reste du sucre. / Poche des cuillerées de blancs dans du lait frémissant, 1 min par face. [4] / Dépose sur la crème froide.", 4);
C('pudding_pain', 'Pudding au pain (anti-gaspi)', 'c/ca/Rew13c05-745a_Bread_Pudding.JPG', 10, 40, 1, 'dessert,gouter', 'f', 'baguette:1 lait:500 oeuf:3 sucre:80 cannelle:0.5',
  "Coupe le pain rassis en morceaux. / Verse dessus le lait chaud, laisse imbiber. / Ajoute œufs, sucre et cannelle. / Enfourne à 180 °C. [40]", 6);
C('salade_fruits', 'Salade de fruits frais', '7/74/Fruktsallad_(Fruit_salad).jpg', 15, 0, 1, 'dessert,leger', '', 'orange:400 banane:200 pomme:300 fruits_r:150',
  "Pèle les oranges à vif et coupe-les. / Coupe la banane et la pomme. / Mélange avec les fruits rouges et le jus des oranges.", 4);
C('pommes_four', 'Pommes au four & cannelle', 'f/f9/Hot_and_Sweet_Baked_Apples_-_50495578482.jpg', 10, 30, 1, 'dessert,leger', 'f', 'pomme:600 beurre:20 sucre:20 cannelle:0.5',
  "Évide les pommes. / Remplis le centre de beurre, sucre et cannelle. / Enfourne à 180 °C. [30]", 4);
C('tiramisu', 'Tiramisu', '5/58/Tiramisu_-_Raffaele_Diomede.jpg', 25, 0, 2, 'dessert,it', '', 'mascarpone:250 oeuf:3 sucre:60 boudoir:200 cafe:10 cacao:10',
  "Prépare 30 cl de café. / Bats les jaunes avec le sucre, ajoute le mascarpone, puis les blancs montés en neige. / Trempe les biscuits dans le café et alterne biscuits et crème. / Saupoudre de cacao et mets au frais 6 heures. (Œufs crus.)", 6);
C('crudites_houmous', 'Crudités & houmous', 'd/d0/Veggie_platter.jpg', 15, 0, 1, 'gouter,leger', 'm', 'carotte:300 concombre:1 pois_ch:400 citron:1 huile_o:20',
  "Mixe les pois chiches avec le citron, l'huile et un peu d'eau. / Coupe les légumes en bâtonnets. / Trempe !", 4);
C('fruit_yaourt', 'Yaourt & fruit de saison', 'b/b8/Joghurt.jpg', 2, 0, 1, 'gouter,dessert,rapide', '', 'yaourt_n:2 pomme:300',
  "Un yaourt et un fruit de saison : simple et suffisant.");
