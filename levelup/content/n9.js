LU.levels.push({
 id: 9, title: "Anglais industriel et scientifique", goal: "Décrire un procédé, donner des mesures et commenter un graphique", cefr: "B1+",
 lessons: [
 {
  id: "9-1", title: "Mesures et unités", skill: "voc", notion: "Dire une mesure, une unité, un nombre",
  rule: {
   text: "Pour donner une dimension, l'anglais utilise be : The wall is three metres high (mot à mot : « le mur est trois mètres haut »). Pour poser la question, on colle l'adjectif à how. Et la virgule des décimaux devient un point.",
   points: ["How high / long / wide / deep / heavy...? = Quelle hauteur / longueur / largeur / profondeur / quel poids ?", "2.5 se lit two point five", "20 °C se lit twenty degrees Celsius", "a five-litre bucket = un seau de cinq litres (pas de -s à litre)", "per = par : 80 km per hour"],
   ex: [["The pool is two metres deep.", "La piscine fait deux mètres de profondeur."], ["How wide is the door?", "Quelle est la largeur de la porte ?"], ["It weighs 1.5 kilos.", "Ça pèse 1,5 kilo."]],
   trap: "Ne traduis pas « fait » ou « a » : The table has two metres est faux. Dis The table is two metres long."
  },
  words: [
   ["length", "longueur", "📏", "The length of the rope is six metres.", "La longueur de la corde est de six mètres."],
   ["width", "largeur", "", "Measure the width of the window.", "Mesure la largeur de la fenêtre."],
   ["height", "hauteur / taille", "", "What is the height of this tower?", "Quelle est la hauteur de cette tour ?"],
   ["depth", "profondeur", "", "The depth of the lake is unknown.", "La profondeur du lac est inconnue."],
   ["weight", "poids", "⚖️", "The weight is written on the box.", "Le poids est écrit sur la boîte."],
   ["temperature", "température", "🌡️", "The temperature drops at night.", "La température baisse la nuit."],
   ["amount", "quantité", "", "Use a small amount of soap.", "Utilise une petite quantité de savon."],
   ["to measure", "mesurer", "📐", "We measure the rain every week.", "On mesure la pluie chaque semaine."],
   ["accurate", "précis / exact", "", "This old clock is not accurate.", "Cette vieille horloge n'est pas précise."]
  ],
  sents: [
   { en: "The shelf is two metres high.", fr: "L'étagère fait deux mètres de haut.", alt: ["The shelf is two metres tall."], altFr: ["L'étagère mesure deux mètres de haut.", "L'étagère fait deux mètres de hauteur.", "L'étagère mesure deux mètres."], gap: ["high", "height", "highly"], why: "Après une mesure avec be, on met l'adjectif : high. Height est le nom (la hauteur)." },
   { en: "How heavy is this parcel?", fr: "Combien pèse ce colis ?", alt: ["How much does this parcel weigh?", "What is the weight of this parcel?"], altFr: ["Quel est le poids de ce colis ?", "Ce colis pèse combien ?", "Combien ce colis pèse-t-il ?"], gap: ["heavy", "weight", "weigh"], why: "How + adjectif : how heavy. Weight est un nom, weigh un verbe." },
   { en: "The box weighs twelve kilos.", fr: "La boîte pèse douze kilos.", alt: ["The box is twelve kilos."], altFr: ["Le carton pèse douze kilos.", "La caisse pèse douze kilos."], gap: ["weighs", "weight", "weighing"], why: "Il faut un verbe : to weigh. Avec the box (it), il prend un -s." },
   { en: "Honey melts at forty degrees.", fr: "Le miel fond à quarante degrés.", alt: [], altFr: ["Le miel fond à 40 degrés.", "Le miel devient liquide à quarante degrés."], gap: ["melts", "melt", "melting"], why: "Honey = it : le verbe prend un -s pour un fait général. Et la température se dit avec at." },
   { en: "The result is two point five.", fr: "Le résultat est deux virgule cinq.", alt: [], altFr: ["Le résultat, c'est deux virgule cinq.", "Le résultat est de 2,5.", "Le résultat est 2,5.", "Le résultat est de deux virgule cinq."], gap: ["point", "comma", "dot"], why: "Dans un nombre, la virgule française se lit point. Dot sert pour les adresses web." },
   { en: "The speed is ninety kilometres per hour.", fr: "La vitesse est de quatre-vingt-dix kilomètres par heure.", alt: ["The speed is ninety kilometres an hour."], altFr: ["La vitesse est de quatre-vingt-dix kilomètres-heure.", "La vitesse est de 90 km/h.", "La vitesse est de quatre-vingt-dix kilomètres à l'heure."], gap: ["per", "by", "for"], why: "« Par » dans une unité (km/h, g/l) se dit per." },
   { en: "We need a ten-metre cable.", fr: "Il nous faut un câble de dix mètres.", alt: ["We need a ten-metre-long cable."], altFr: ["Nous avons besoin d'un câble de dix mètres.", "On a besoin d'un câble de dix mètres.", "Il faut un câble de dix mètres."], gap: ["ten-metre", "ten-metres", "metres-ten"], why: "Devant un nom, la mesure devient un adjectif : metre ne prend pas de -s." },
   { en: "There is not enough salt in the mixture.", fr: "Il n'y a pas assez de sel dans le mélange.", alt: ["There isn't sufficient salt in the mixture.", "There is not enough salt in the mix."], altFr: ["Il n'y a pas assez de sel dans la préparation.", "Le mélange n'a pas assez de sel.", "Il manque du sel dans le mélange."], gap: ["enough", "many", "a lot"], why: "« Assez de » = enough + nom, sans of." }
  ],
  fix: [
   { bad: "The room has four metres long.", good: "The room is four metres long.", alt: [], why: "Une dimension se donne avec be, pas avec have." },
   { bad: "It is a three-hours film.", good: "It is a three-hour film.", alt: ["It is a three-hour movie."], why: "Devant un nom, l'unité reste au singulier : three-hour." },
   { bad: "What is the high of the ceiling?", good: "What is the height of the ceiling?", alt: ["How high is the ceiling?"], why: "Après the, il faut le nom : height. High est l'adjectif." }
  ],
  qcm: [
   { q: "Comment lit-on 0.75 ?", a: "zero point seven five", w: ["zero comma seventy-five", "zero dot seventy-five"], why: "On dit point, puis chaque chiffre un par un." },
   { q: "Quelle question demande la profondeur ?", a: "How deep is it?", w: ["How wide is it?", "How long is it?"], why: "Deep = profond, wide = large, long = long." },
   { q: "Que veut dire « an accurate scale » ?", a: "Une balance précise", w: ["Une balance cassée", "Une balance légère"], why: "Accurate = précis, exact." }
  ],
  listen: {
   title: "Installer un aquarium",
   lines: [["A", "How big is your new fish tank?"], ["B", "It's one metre long and forty centimetres wide."], ["A", "And how much water does it hold?"], ["B", "About one hundred and sixty litres. So the full tank weighs nearly two hundred kilos!"], ["A", "Is the water warm?"], ["B", "Yes, twenty-five degrees. The fish are sick below twenty."]],
   fr: ["Il est grand comment, ton nouvel aquarium ?", "Il fait un mètre de long et quarante centimètres de large.", "Et il contient combien d'eau ?", "Environ cent soixante litres. Du coup, plein, il pèse presque deux cents kilos !", "L'eau est chaude ?", "Oui, vingt-cinq degrés. Les poissons sont malades en dessous de vingt."],
   q: [{ q: "Quelle est la largeur de l'aquarium ?", a: "40 cm", w: ["14 cm", "1 m"], why: "Forty centimetres wide = 40 cm de large. Attention à l'oreille : forty (40), fourteen (14)." }, { q: "Quel volume d'eau contient-il ?", a: "160 litres", w: ["116 litres", "200 litres"], why: "One hundred and sixty = 160. 200, c'est le poids en kilos." }, { q: "Que se passe-t-il sous 20 degrés ?", a: "Les poissons sont malades", w: ["L'eau devient trouble", "Le chauffage s'arrête"], why: "The fish are sick below twenty : below = en dessous de." }]
  },
  write: { q: "Décris un objet avec ses dimensions et son poids. Donne au moins deux mesures.", min: 18, must: [["long", "wide", "high", "deep", "tall"], ["weighs", "heavy", "weight"], ["metre", "centimetre", "kilo", "gram", "litre", "cm", "kg"]], tips: ["It is ... long / wide / high.", "It weighs...", "It holds ... litres."], model: "My suitcase is seventy centimetres high and forty-five centimetres wide. It weighs three kilos when it is empty, and it holds sixty litres.", modelFr: "Ma valise fait soixante-dix centimètres de haut et quarante-cinq centimètres de large. Elle pèse trois kilos quand elle est vide, et elle contient soixante litres." },
  free: [
   { q: "What do people measure in your job?", fr: "Que mesure-t-on dans ton métier ?", must: [["we", "i", "people"], ["measure", "check"]], model: "We measure temperature and weight, and we write down every result.", modelFr: "On mesure la température et le poids, et on note chaque résultat." },
   { q: "How far is your home from your school?", fr: "À quelle distance de ton école habites-tu ?", must: [["kilomet", "km", "minutes", "metre", "mile"]], model: "It's about fifteen kilometres from my school.", modelFr: "C'est à environ quinze kilomètres de mon école." }
  ]
 },
 {
  id: "9-2", title: "Décrire un procédé", skill: "gram", notion: "La voix passive au présent",
  rule: {
   text: "Dans un procédé, on ne dit pas qui agit : on dit ce que subit le produit. C'est la voix passive. La recette : is ou are + verbe à la 3e forme. The bottle is washed = la bouteille est lavée.",
   points: ["Un seul objet : is + 3e forme (is washed)", "Plusieurs objets : are + 3e forme (are washed)", "by = par (celui qui agit) : by a robot", "Négation : is not washed. Question : Is it washed?", "made from = fait à partir de (la matière est transformée)"],
   ex: [["The fruit is picked in August.", "Les fruits sont cueillis en août."], ["The jars are closed by a robot.", "Les bocaux sont fermés par un robot."], ["Is the water changed every day?", "L'eau est-elle changée tous les jours ?"]],
   trap: "Le français dit souvent « on » : « on chauffe le lait ». En anglais, évite one ou we : dis The milk is heated."
  },
  words: [
   ["to fill", "remplir", "", "Fill the glass with ice.", "Remplis le verre de glaçons."],
   ["to crush", "écraser / broyer", "", "You must crush the garlic first.", "Il faut d'abord écraser l'ail."],
   ["to melt", "fondre / faire fondre", "🫠", "Chocolate can melt in your hand.", "Le chocolat peut fondre dans la main."],
   ["to cut", "couper", "✂️", "Cut the ribbon here.", "Coupe le ruban ici."],
   ["to pack", "emballer", "📦", "They pack the glasses in paper.", "Ils emballent les verres dans du papier."],
   ["to label", "étiqueter", "🏷️", "Please label your lunch box.", "Étiquette ta boîte à déjeuner, s'il te plaît."],
   ["raw material", "matière première", "", "Cotton is a raw material.", "Le coton est une matière première."],
   ["step", "étape", "👣", "The last step is the longest.", "La dernière étape est la plus longue."],
   ["to store", "stocker / conserver", "", "Store the honey in a dry place.", "Conserve le miel dans un endroit sec."]
  ],
  sents: [
   { en: "Coffee is grown in Brazil.", fr: "Le café est cultivé au Brésil.", alt: ["They grow coffee in Brazil."], altFr: ["On cultive du café au Brésil.", "On cultive le café au Brésil."], gap: ["grown", "grew", "grow"], why: "Grow, grew, grown : au passif, on prend la 3e forme, grown." },
   { en: "Bread is made from flour and water.", fr: "Le pain est fait à partir de farine et d'eau.", alt: ["Bread is made with flour and water.", "Bread is made of flour and water."], altFr: ["Le pain est fait avec de la farine et de l'eau.", "On fait le pain avec de la farine et de l'eau.", "Le pain est fabriqué à partir de farine et d'eau."], gap: ["made", "make", "making"], why: "Passif = is + 3e forme. Make donne made." },
   { en: "The labels are printed in the morning.", fr: "Les étiquettes sont imprimées le matin.", alt: ["The labels are printed every morning."], altFr: ["Les étiquettes s'impriment le matin.", "Les étiquettes sont imprimées dans la matinée.", "On imprime les étiquettes le matin."], gap: ["printed", "print", "printer"], why: "Print est régulier : sa 3e forme finit par -ed." },
   { en: "The bottles are filled by a machine.", fr: "Les bouteilles sont remplies par une machine.", alt: ["A machine fills the bottles."], altFr: ["C'est une machine qui remplit les bouteilles.", "Les bouteilles sont remplies par la machine.", "Une machine remplit les bouteilles."], gap: ["are", "is", "have"], why: "The bottles est au pluriel, et le passif se construit avec be : are." },
   { en: "The boxes are not checked by hand.", fr: "Les boîtes ne sont pas contrôlées à la main.", alt: ["The boxes aren't inspected by hand."], altFr: ["Les cartons ne sont pas contrôlés à la main.", "Les boîtes ne sont pas vérifiées à la main.", "On ne contrôle pas les boîtes à la main."], gap: ["by", "with", "at"], why: "« À la main » = by hand, une expression fixe." },
   { en: "How is paper recycled?", fr: "Comment le papier est-il recyclé ?", alt: ["How do they recycle paper?"], altFr: ["Comment est-ce que le papier est recyclé ?", "Comment recycle-t-on le papier ?", "Comment on recycle le papier ?"], gap: ["is", "does", "are"], why: "Question au passif : is passe devant le sujet. Paper est singulier." },
   { en: "The milk is kept in a cold room.", fr: "Le lait est conservé en chambre froide.", alt: ["The milk is stored in a cold room."], altFr: ["Le lait est gardé dans une chambre froide.", "Le lait est conservé dans une chambre froide.", "On garde le lait dans une chambre froide.", "Le lait est gardé dans une pièce froide."], gap: ["kept", "keep", "keeped"], why: "Keep, kept, kept : verbe irrégulier." },
   { en: "The cans are crushed and recycled.", fr: "Les canettes sont écrasées et recyclées.", alt: ["The cans are crushed and then recycled."], altFr: ["Les canettes sont broyées et recyclées.", "Les boîtes de conserve sont écrasées et recyclées.", "On écrase et on recycle les canettes."], gap: ["crushed", "crush", "crushing"], why: "Les deux verbes sont au passif : are crushed and (are) recycled." }
  ],
  fix: [
   { bad: "The eggs is sorted by size.", good: "The eggs are sorted by size.", alt: ["The egg is sorted by size."], why: "Eggs est au pluriel : are." },
   { bad: "The oil is change every month.", good: "The oil is changed every month.", alt: [], why: "Après is, au passif, le verbe prend sa 3e forme : changed." },
   { bad: "The soap is cutted into squares.", good: "The soap is cut into squares.", alt: [], why: "Cut est irrégulier et ne change jamais : cut, cut, cut." }
  ],
  qcm: [
   { q: "Quelle phrase est au passif ?", a: "The windows are cleaned.", w: ["The men are cleaning.", "She cleans the windows."], why: "Are + cleaned (3e forme) : les fenêtres subissent l'action." },
   { q: "Comment traduire « On vend les billets ici » ?", a: "Tickets are sold here.", w: ["Tickets are selling here.", "Tickets have sold here."], why: "« On » se traduit souvent par un passif : are + sold." },
   { q: "Complète : « This cake is made ___ my uncle. »", a: "by", w: ["from", "of"], why: "By annonce celui qui fait l'action. From annonce la matière." }
  ],
  listen: {
   title: "Visite d'une chocolaterie",
   lines: [["A", "Welcome! Here, the cocoa beans are cleaned and roasted."], ["B", "Where are the beans grown?"], ["A", "In Ghana. After roasting, they're crushed into a paste. Then sugar is added."], ["C", "Is milk added too?"], ["A", "Only for milk chocolate. Finally, the bars are wrapped by this robot."], ["B", "How many bars are made every day?"], ["A", "About nine thousand."]],
   fr: ["Bienvenue ! Ici, les fèves de cacao sont nettoyées et torréfiées.", "Où sont cultivées les fèves ?", "Au Ghana. Après la torréfaction, elles sont broyées en pâte. Puis on ajoute du sucre.", "On ajoute aussi du lait ?", "Seulement pour le chocolat au lait. Enfin, les tablettes sont emballées par ce robot.", "Combien de tablettes sont fabriquées chaque jour ?", "Environ neuf mille."],
   q: [{ q: "Que fait-on juste après le broyage ?", a: "On ajoute du sucre", w: ["On ajoute de l'eau", "On emballe"], why: "Then sugar is added = puis du sucre est ajouté." }, { q: "Qui emballe les tablettes ?", a: "Un robot", w: ["Des ouvriers", "Des apprentis"], why: "Wrapped by this robot : by indique qui fait l'action." }, { q: "Combien de tablettes par jour ?", a: "9 000", w: ["19 000", "900"], why: "Nine thousand = 9 000." }]
  },
  write: { q: "Décris en 3 étapes comment on fabrique un produit simple (jus de fruits, pain, savon…). Utilise le passif.", min: 22, must: [["is", "are"], ["washed", "cut", "mixed", "heated", "crushed", "pressed", "added", "baked", "cooked", "melted", "poured"], ["filled", "packed", "stored", "sold", "labelled", "kept", "wrapped"]], tips: ["The fruit is washed.", "Sugar is added.", "The bottles are filled."], model: "The oranges are washed and cut in half. They are pressed, and the seeds are removed. The juice is heated for a few seconds, and the bottles are filled and labelled.", modelFr: "Les oranges sont lavées et coupées en deux. Elles sont pressées, et les pépins sont enlevés. Le jus est chauffé pendant quelques secondes, et les bouteilles sont remplies et étiquetées." },
  free: [
   { q: "What is made in your region?", fr: "Que fabrique-t-on dans ta région ?", must: [["is made", "are made", "is produced", "are produced", "they make", "we make"]], model: "Cheese and cider are made in my region.", modelFr: "On fabrique du fromage et du cidre dans ma région." },
   { q: "What is recycled in your home?", fr: "Que recycle-t-on chez toi ?", must: [["recycl"], ["is", "are", "we"]], model: "Glass, paper and plastic bottles are recycled in my home.", modelFr: "Le verre, le papier et les bouteilles en plastique sont recyclés chez moi." }
  ]
 },
 {
  id: "9-3", title: "Les étapes dans l'ordre", skill: "gram", notion: "Les mots d'ordre : first, then, once, until",
  rule: {
   text: "Pour qu'on te suive, annonce chaque étape avec un petit mot. First ouvre, then et next enchaînent, finally ferme. Once, until et while relient deux actions dans une même phrase.",
   points: ["First → then / next / after that → finally", "once = une fois que", "until = jusqu'à ce que", "while = pendant que (deux actions en même temps)", "before / after + verbe en -ing"],
   ex: [["First, open the box.", "D'abord, ouvre la boîte."], ["Once it is dry, paint it.", "Une fois que c'est sec, peins-le."], ["Wash your hands after eating.", "Lave-toi les mains après avoir mangé."]],
   trap: "Ne confonds pas then (ensuite) et than (que, dans une comparaison). Une seule lettre, deux sens."
  },
  words: [
   ["to stir", "remuer", "🥄", "Stir your tea gently.", "Remue ton thé doucement."],
   ["to pour", "verser", "🫗", "Pour the milk slowly.", "Verse le lait lentement."],
   ["to switch on", "allumer", "", "Switch on the lamp.", "Allume la lampe."],
   ["to switch off", "éteindre", "", "Did you switch off the computer?", "Tu as éteint l'ordinateur ?"],
   ["to wait", "attendre", "⏳", "We wait outside every morning.", "On attend dehors chaque matin."],
   ["to rinse", "rincer", "🚿", "Rinse your hair with cold water.", "Rince tes cheveux à l'eau froide."],
   ["smooth", "lisse", "", "The stone is perfectly smooth.", "La pierre est parfaitement lisse."],
   ["to remove", "retirer / enlever", "", "Remove your shoes at the door.", "Enlève tes chaussures à la porte."],
   ["instructions", "notice / consignes", "", "The instructions are in four languages.", "La notice est en quatre langues."]
  ],
  sents: [
   { en: "First, wash the apples in cold water.", fr: "D'abord, lave les pommes à l'eau froide.", alt: ["Firstly, wash the apples in cold water.", "First, wash the apples with cold water."], altFr: ["D'abord, lavez les pommes à l'eau froide.", "Premièrement, lave les pommes à l'eau froide.", "En premier, lave les pommes à l'eau froide."], gap: ["First", "Once", "While"], why: "First annonce la première étape. Once et while doivent relier deux actions." },
   { en: "Then cut them into small pieces.", fr: "Ensuite, coupe-les en petits morceaux.", alt: ["Next, cut them into small pieces.", "After that, cut them into small pieces."], altFr: ["Ensuite, coupez-les en petits morceaux.", "Puis coupe-les en petits morceaux.", "Puis coupez-les en petits morceaux."], gap: ["Then", "Than", "Until"], why: "Then = ensuite. Than ne sert qu'à comparer." },
   { en: "Finally, let the cake cool down.", fr: "Enfin, laisse refroidir le gâteau.", alt: ["Lastly, let the cake cool down.", "Finally, let the cake cool."], altFr: ["Enfin, laissez refroidir le gâteau.", "Pour finir, laisse refroidir le gâteau.", "Enfin, laisse le gâteau refroidir."], gap: ["cool", "to cool", "cooling"], why: "Let + quelqu'un ou quelque chose + verbe seul, sans to." },
   { en: "Check the label before opening the jar.", fr: "Vérifie l'étiquette avant d'ouvrir le bocal.", alt: ["Check the label before you open the jar.", "Before opening the jar, check the label."], altFr: ["Vérifiez l'étiquette avant d'ouvrir le bocal.", "Vérifie l'étiquette avant d'ouvrir le pot.", "Regarde l'étiquette avant d'ouvrir le bocal."], gap: ["opening", "open", "to open"], why: "Before est suivi de -ing, là où le français dit « avant de + verbe »." },
   { en: "After mixing the paint, clean the brush.", fr: "Après avoir mélangé la peinture, nettoie le pinceau.", alt: ["Clean the brush after mixing the paint.", "After you mix the paint, clean the brush."], altFr: ["Après avoir mélangé la peinture, nettoyez le pinceau.", "Nettoie le pinceau après avoir mélangé la peinture."], gap: ["After", "Then", "Next"], why: "After + -ing = après avoir fait. Then et next commencent une nouvelle étape, sans -ing." },
   { en: "Stir the sauce until it is smooth.", fr: "Remue la sauce jusqu'à ce qu'elle soit lisse.", alt: ["Stir the sauce till it is smooth.", "Stir the sauce until smooth."], altFr: ["Remuez la sauce jusqu'à ce qu'elle soit lisse.", "Mélange la sauce jusqu'à ce qu'elle soit lisse."], gap: ["until", "during", "from"], why: "Until = jusqu'à ce que. During est suivi d'un nom, pas d'une phrase." },
   { en: "Once the oven is hot, add the tray.", fr: "Une fois le four chaud, mets la plaque.", alt: ["When the oven is hot, add the tray.", "Add the tray once the oven is hot."], altFr: ["Une fois que le four est chaud, mets la plaque.", "Quand le four est chaud, mets la plaque.", "Une fois le four chaud, mettez la plaque.", "Une fois que le four est chaud, ajoute la plaque."], gap: ["Once", "Then", "Next"], why: "Once relie deux actions : la seconde commence quand la première est finie." },
   { en: "The dough rests while the oven heats up.", fr: "La pâte repose pendant que le four chauffe.", alt: ["While the oven heats up, the dough rests.", "The dough rests while the oven is heating up."], altFr: ["Pendant que le four chauffe, la pâte repose.", "La pâte repose pendant que le four préchauffe."], gap: ["while", "during", "meanwhile"], why: "While + sujet + verbe. During serait suivi d'un nom : during the night." }
  ],
  fix: [
   { bad: "Turn left, than stop.", good: "Turn left, then stop.", alt: ["Turn left and then stop."], why: "« Ensuite » s'écrit then, avec un e." },
   { bad: "Lock the door before to leave.", good: "Lock the door before leaving.", alt: ["Lock the door before you leave."], why: "Before + -ing. « Avant de » ne se traduit pas avec to." },
   { bad: "I read during he cooks.", good: "I read while he cooks.", alt: ["I'm reading while he's cooking."], why: "Devant sujet + verbe, « pendant » se dit while." }
  ],
  qcm: [
   { q: "Quel mot annonce la dernière étape ?", a: "Finally", w: ["Firstly", "Meanwhile"], why: "Finally = enfin. Meanwhile = pendant ce temps." },
   { q: "« Wait until the light is green. » Que fais-tu ?", a: "J'attends le vert, puis j'y vais", w: ["J'y vais, puis j'attends le vert", "J'attends tant que c'est vert"], why: "Until = jusqu'à ce que : tu attends que le feu passe au vert." },
   { q: "Complète : « ___ you finish, call me. »", a: "Once", w: ["Then", "During"], why: "Once + sujet + verbe = une fois que." }
  ],
  listen: {
   title: "La machine à café du bureau",
   lines: [["A", "Can you show me how this coffee machine works?"], ["B", "Sure. First, fill the water tank, but not above the red line."], ["A", "OK. And then?"], ["B", "Then switch it on and wait until the green light appears."], ["A", "How long does that take?"], ["B", "About a minute. Once the light is green, press the big button."], ["A", "Is that all?"], ["B", "Not quite! Before leaving, empty the tray, please."]],
   fr: ["Tu peux me montrer comment marche cette machine à café ?", "Bien sûr. D'abord, remplis le réservoir d'eau, mais pas au-dessus de la ligne rouge.", "D'accord. Et ensuite ?", "Ensuite, allume-la et attends que la lumière verte apparaisse.", "Ça prend combien de temps ?", "Environ une minute. Une fois que la lumière est verte, appuie sur le gros bouton.", "C'est tout ?", "Pas tout à fait ! Avant de partir, vide le bac, s'il te plaît."],
   q: [{ q: "Que faut-il faire en premier ?", a: "Mettre de l'eau", w: ["Allumer la machine", "Vider le bac"], why: "First, fill the water tank = d'abord, remplis le réservoir." }, { q: "Quand faut-il appuyer sur le gros bouton ?", a: "Quand le voyant est vert", w: ["Quand le voyant est rouge", "Dès l'allumage"], why: "Once the light is green = une fois que la lumière est verte. Le rouge, c'est la ligne d'eau." }, { q: "Que faut-il faire avant de partir ?", a: "Vider le bac", w: ["Rincer la tasse", "Éteindre la lumière"], why: "Before leaving, empty the tray = avant de partir, vide le bac." }]
  },
  write: { q: "Explique une recette ou une tâche simple en 4 étapes. Utilise first, then, once ou until, et finally.", min: 25, must: [["first"], ["then", "next", "after"], ["once", "until", "while", "before"], ["finally", "lastly"]], tips: ["First,...", "Then...", "Once ... is ...,", "Finally,..."], model: "First, put some butter in a pan. Then break two eggs and mix them with a fork. Once the butter is hot, pour in the eggs. Stir until they are soft. Finally, add salt and serve.", modelFr: "D'abord, mets du beurre dans une poêle. Ensuite, casse deux œufs et mélange-les avec une fourchette. Une fois que le beurre est chaud, verse les œufs. Remue jusqu'à ce qu'ils soient moelleux. Enfin, ajoute du sel et sers." },
  free: [
   { q: "What do you do before going to work?", fr: "Que fais-tu avant d'aller au travail ?", must: [["first", "then", "before", "after"], ["i"]], model: "First, I have a shower. Then I eat some toast and check my bag.", modelFr: "D'abord, je prends une douche. Ensuite, je mange des tartines et je vérifie mon sac." },
   { q: "How do you wash a car?", fr: "Comment laves-tu une voiture ?", must: [["first"], ["then", "next", "finally", "after"]], model: "First, you rinse it. Then you use soap and a sponge. Finally, you dry it.", modelFr: "D'abord, on la rince. Ensuite, on utilise du savon et une éponge. Enfin, on la sèche." }
  ]
 },
 {
  id: "9-4", title: "Cause, conséquence, but", skill: "gram", notion: "Because, due to, so, in order to",
  rule: {
   text: "Expliquer pourquoi, c'est la clé d'une bonne réponse. Regarde ce qui suit : une phrase complète ou juste un nom. Because prend une phrase ; because of et due to prennent un nom. Pour le but, utilise to ou in order to.",
   points: ["because + phrase : because it rains", "because of / due to + nom : because of the rain", "so / therefore = donc (conséquence)", "to / in order to + verbe = pour, afin de", "lead to = mener à, entraîner"],
   ex: [["I'm late because I missed the bus.", "Je suis en retard parce que j'ai raté le bus."], ["I'm late because of the bus.", "Je suis en retard à cause du bus."], ["He runs to keep fit.", "Il court pour rester en forme."]],
   trap: "« Pour + verbe » ne se dit jamais for + verbe. For to learn et for learn sont faux : dis to learn."
  },
  words: [
   ["cause", "cause", "", "Nobody knows the cause of the fire.", "Personne ne connaît la cause de l'incendie."],
   ["result", "résultat", "🎯", "The result surprised everyone.", "Le résultat a surpris tout le monde."],
   ["therefore", "donc / par conséquent", "", "He was ill and therefore absent.", "Il était malade et donc absent."],
   ["to prevent", "empêcher / prévenir", "🛑", "Good shoes prevent falls.", "De bonnes chaussures évitent les chutes."],
   ["to avoid", "éviter", "", "I avoid sugar in the evening.", "J'évite le sucre le soir."],
   ["mistake", "erreur", "❌", "Everyone can make a mistake.", "Tout le monde peut faire une erreur."],
   ["battery", "batterie / pile", "🔋", "My phone battery is dead.", "La batterie de mon téléphone est vide."],
   ["power cut", "coupure de courant", "🕯️", "The power cut lasted all night.", "La coupure de courant a duré toute la nuit."],
   ["lack", "manque", "", "The lack of light is a problem.", "Le manque de lumière est un problème."]
  ],
  sents: [
   { en: "Wear a coat to stay warm.", fr: "Porte un manteau pour rester au chaud.", alt: ["Wear a coat in order to stay warm."], altFr: ["Mets un manteau pour rester au chaud.", "Portez un manteau pour rester au chaud.", "Mets un manteau pour avoir chaud."], gap: ["to stay", "for stay", "to staying"], why: "Le but se dit avec to + verbe, sans for." },
   { en: "We stopped because the light went out.", fr: "Nous nous sommes arrêtés parce que la lumière s'est éteinte.", alt: ["We stopped as the light went out.", "We stopped because the light went off."], altFr: ["On s'est arrêtés parce que la lumière s'est éteinte.", "Nous avons arrêté parce que la lumière s'est éteinte.", "Nous nous sommes arrêtés car la lumière s'est éteinte."], gap: ["because", "because of", "due to"], why: "The light went out est une phrase complète : because, sans of." },
   { en: "The road is closed because of the snow.", fr: "La route est fermée à cause de la neige.", alt: ["The road is closed due to the snow.", "The road is closed owing to the snow."], altFr: ["La route est fermée à cause de la neige qui est tombée.", "À cause de la neige, la route est fermée.", "La route est fermée en raison de la neige."], gap: ["because of", "because", "so"], why: "The snow est un simple nom : il faut because of." },
   { en: "The alarm rang, so everyone left.", fr: "L'alarme a sonné, donc tout le monde est parti.", alt: ["The alarm rang, so everybody left.", "The alarm went off, so everyone left."], altFr: ["L'alarme a sonné, alors tout le monde est parti.", "L'alarme a sonné, alors tout le monde est sorti.", "L'alarme a sonné, donc tout le monde est sorti."], gap: ["so", "due to", "because of"], why: "So annonce la conséquence. Due to et because of annoncent une cause, suivie d'un nom." },
   { en: "The delay was due to a strike.", fr: "Le retard était dû à une grève.", alt: ["The delay was because of a strike.", "The delay was caused by a strike."], altFr: ["Le retard était causé par une grève.", "Le retard venait d'une grève.", "Ce retard était dû à une grève.", "Le retard a été causé par une grève."], gap: ["due to", "due of", "because"], why: "« Dû à » = due to, toujours avec to." },
   { en: "Lack of sleep leads to mistakes.", fr: "Le manque de sommeil entraîne des erreurs.", alt: ["Lack of sleep causes mistakes.", "A lack of sleep leads to mistakes."], altFr: ["Le manque de sommeil mène à des erreurs.", "Le manque de sommeil conduit à des erreurs.", "Le manque de sommeil provoque des erreurs."], gap: ["leads to", "leads", "causes to"], why: "Lead a besoin de to devant le résultat. Cause, lui, s'utilise sans to." },
   { en: "She opened the window in order to cool the room.", fr: "Elle a ouvert la fenêtre afin de rafraîchir la pièce.", alt: ["She opened the window to cool the room.", "She opened the window so as to cool the room."], altFr: ["Elle a ouvert la fenêtre pour rafraîchir la pièce.", "Elle a ouvert la fenêtre pour refroidir la pièce."], gap: ["in order to", "in order", "for"], why: "« Afin de » = in order to + verbe. Le to est obligatoire." },
   { en: "The battery was flat; therefore, the car didn't start.", fr: "La batterie était à plat ; par conséquent, la voiture n'a pas démarré.", alt: ["The battery was flat, so the car didn't start.", "The battery was dead; therefore, the car didn't start."], altFr: ["La batterie était à plat, donc la voiture n'a pas démarré.", "La batterie était vide ; donc, la voiture n'a pas démarré."], gap: ["therefore", "because", "in order"], why: "Therefore = par conséquent. C'est plus soutenu que so." }
  ],
  fix: [
   { bad: "The match was cancelled because the rain.", good: "The match was cancelled because of the rain.", alt: ["The match was cancelled due to the rain.", "The match was cancelled because it rained."], why: "Devant un nom seul, il faut because of." },
   { bad: "I study for to have a better job.", good: "I study to have a better job.", alt: ["I study in order to have a better job.", "I study to get a better job."], why: "Le but = to + verbe. On supprime for." },
   { bad: "The flood was due of a storm.", good: "The flood was due to a storm.", alt: ["The flood was caused by a storm."], why: "On dit due to, jamais due of." }
  ],
  qcm: [
   { q: "Complète : « He was tired ___ he worked all night. »", a: "because", w: ["because of", "due to"], why: "He worked all night est une phrase complète : because." },
   { q: "Quel mot annonce une conséquence ?", a: "therefore", w: ["because", "in order to"], why: "Therefore = donc. Because annonce la cause, in order to le but." },
   { q: "Que veut dire « to prevent accidents » ?", a: "éviter les accidents", w: ["annoncer les accidents", "déclarer les accidents"], why: "Prevent = empêcher. « Prévenir quelqu'un » se dit to warn." }
  ],
  listen: {
   title: "Pourquoi le magasin était fermé",
   lines: [["A", "Why was the shop closed yesterday?"], ["B", "Because of a power cut. The freezers stopped at midnight."], ["A", "Oh no! Did you lose any food?"], ["B", "Yes, all the ice cream melted, so we had to throw it away."], ["A", "What caused the power cut?"], ["B", "A tree fell on a line during the storm."], ["A", "And what will you do to avoid this next time?"], ["B", "We've ordered a generator in order to keep the freezers cold."]],
   fr: ["Pourquoi le magasin était-il fermé hier ?", "À cause d'une coupure de courant. Les congélateurs se sont arrêtés à minuit.", "Oh non ! Vous avez perdu de la nourriture ?", "Oui, toute la glace a fondu, donc on a dû la jeter.", "Qu'est-ce qui a causé la coupure ?", "Un arbre est tombé sur une ligne pendant la tempête.", "Et que ferez-vous pour éviter ça la prochaine fois ?", "Nous avons commandé un groupe électrogène afin de garder les congélateurs froids."],
   q: [{ q: "Quelle est la cause de la coupure ?", a: "Un arbre tombé", w: ["Un incendie", "Une facture impayée"], why: "A tree fell on a line = un arbre est tombé sur une ligne." }, { q: "Quelle conséquence a eu la panne ?", a: "La glace a fondu", w: ["Des clients ont été blessés", "Les vitrines ont cassé"], why: "All the ice cream melted = toute la glace a fondu." }, { q: "Pourquoi achètent-ils un groupe électrogène ?", a: "Pour garder le froid", w: ["Pour payer moins", "Pour éclairer la rue"], why: "In order to keep the freezers cold = afin de garder les congélateurs froids." }]
  },
  write: { q: "Raconte un petit problème (panne, retard…) : la cause, la conséquence, et ce que tu fais pour l'éviter.", min: 25, must: [["because", "due to", "because of"], ["so", "therefore"], ["to avoid", "in order to", "to prevent", "to be", "to stop"]], tips: ["... because of ...", "..., so ...", "In order to avoid this,..."], model: "Last week, my scooter broke down because of the cold. I missed my first class, so I had to copy the notes. In order to avoid this problem, I now keep the scooter inside.", modelFr: "La semaine dernière, mon scooter est tombé en panne à cause du froid. J'ai raté mon premier cours, donc j'ai dû recopier les notes. Afin d'éviter ce problème, je garde maintenant le scooter à l'intérieur." },
  free: [
   { q: "Why did you choose your course?", fr: "Pourquoi as-tu choisi ta formation ?", must: [["because", "to", "in order to"], ["i"]], model: "I chose it because I like machines, and I want to find a stable job.", modelFr: "Je l'ai choisie parce que j'aime les machines, et je veux trouver un emploi stable." },
   { q: "What can cause an accident at home?", fr: "Qu'est-ce qui peut causer un accident à la maison ?", must: [["can", "cause", "lead", "because"]], model: "A wet floor can lead to a bad fall.", modelFr: "Un sol mouillé peut entraîner une mauvaise chute." }
  ]
 },
 {
  id: "9-5", title: "Lire un graphique", skill: "voc", notion: "Commenter une courbe et des chiffres",
  rule: {
   text: "Pour commenter un graphique, suis trois temps : ce qu'il montre, la tendance générale, puis un chiffre marquant. Chaque mouvement a son verbe : rise (monter), fall (baisser), remain stable (rester stable).",
   points: ["The graph shows... = Le graphique montre...", "from 5 to 8 = de 5 à 8 ; by 10% = de 10 % (la différence)", "a sharp rise = une forte hausse ; a slight fall = une légère baisse", "rise, rose, risen / fall, fell, fallen", "half = la moitié, a third = un tiers, a quarter = un quart"],
   ex: [["The figures rose in May.", "Les chiffres ont augmenté en mai."], ["Costs fell by five percent.", "Les coûts ont baissé de cinq pour cent."], ["One in three people cooks every day.", "Une personne sur trois cuisine tous les jours."]],
   trap: "By et to changent le sens. It rose by 10 = de 10 en plus. It rose to 10 = jusqu'à 10."
  },
  words: [
   ["graph", "graphique", "📊", "This graph is hard to read.", "Ce graphique est difficile à lire."],
   ["to increase", "augmenter", "📈", "Rents increase every January.", "Les loyers augmentent chaque mois de janvier."],
   ["to decrease", "diminuer / baisser", "📉", "Our costs decrease in summer.", "Nos coûts diminuent en été."],
   ["percentage", "pourcentage", "", "A high percentage of people voted.", "Un pourcentage élevé de gens a voté."],
   ["average", "moyenne", "", "The average is twelve out of twenty.", "La moyenne est de douze sur vingt."],
   ["figure", "chiffre", "🔢", "Check each figure twice.", "Vérifie chaque chiffre deux fois."],
   ["trend", "tendance", "", "The trend is positive.", "La tendance est positive."],
   ["sharply", "fortement / brutalement", "", "The road turns sharply here.", "La route tourne brusquement ici."],
   ["data", "données", "", "The data comes from a survey.", "Les données viennent d'un sondage."]
  ],
  sents: [
   { en: "The graph shows our electricity use.", fr: "Le graphique montre notre consommation d'électricité.", alt: ["The chart shows our electricity use.", "The graph shows our electricity consumption."], altFr: ["Le graphique représente notre consommation d'électricité.", "Le graphique montre notre consommation électrique."], gap: ["shows", "show", "showing"], why: "The graph = it, donc shows. C'est la phrase pour commencer." },
   { en: "Demand remained stable in spring.", fr: "La demande est restée stable au printemps.", alt: ["Demand stayed stable in spring.", "Demand remained stable in the spring.", "Demand was stable in spring."], altFr: ["La demande est demeurée stable au printemps.", "La demande n'a pas bougé au printemps.", "Au printemps, la demande est restée stable."], gap: ["stable", "stably", "stability"], why: "Après remain (rester), on met un adjectif : stable." },
   { en: "Sales rose by ten percent last year.", fr: "Les ventes ont augmenté de dix pour cent l'an dernier.", alt: ["Sales increased by ten percent last year.", "Sales went up by ten percent last year.", "Last year, sales rose by ten percent."], altFr: ["Les ventes ont augmenté de 10 % l'année dernière.", "Les ventes ont progressé de dix pour cent l'an dernier.", "Les ventes ont augmenté de dix pour cent l'année dernière."], gap: ["rose", "risen", "rised"], why: "Rise, rose, risen : au passé simple, on dit rose." },
   { en: "The number of visitors fell sharply.", fr: "Le nombre de visiteurs a fortement baissé.", alt: ["The number of visitors dropped sharply.", "The number of visitors decreased sharply."], altFr: ["Le nombre de visiteurs a fortement diminué.", "Le nombre de visiteurs a chuté.", "Le nombre de visiteurs a chuté brutalement."], gap: ["fell", "fallen", "felt"], why: "Fall, fell, fallen. Felt est le passé de feel (ressentir)." },
   { en: "Prices went from five to eight pounds.", fr: "Les prix sont passés de cinq à huit livres.", alt: ["Prices rose from five to eight pounds.", "Prices increased from five to eight pounds."], altFr: ["Les prix ont augmenté de cinq à huit livres.", "Les prix sont allés de cinq à huit livres.", "Les prix sont passés de 5 à 8 livres."], gap: ["from", "of", "since"], why: "« De... à... » = from... to... Of ne marque jamais un point de départ." },
   { en: "There was a slight drop in May.", fr: "Il y a eu une légère baisse en mai.", alt: ["There was a slight fall in May.", "There was a slight decrease in May."], altFr: ["Il y a eu une petite baisse en mai.", "On a observé une légère baisse en mai.", "Il y a eu une légère diminution en mai."], gap: ["slight", "slightly", "lightly"], why: "Devant un nom (drop), on met l'adjectif : slight. Slightly accompagne un verbe." },
   { en: "The curve reached a peak in July.", fr: "La courbe a atteint un pic en juillet.", alt: ["The curve hit a peak in July.", "The curve peaked in July."], altFr: ["La courbe a atteint son maximum en juillet.", "La courbe a atteint un sommet en juillet."], gap: ["reached", "arrived", "reaching"], why: "Atteindre = reach, sans préposition. Arrive ne prend pas de complément direct." },
   { en: "A quarter of the staff cycles to work.", fr: "Un quart du personnel vient au travail à vélo.", alt: ["A quarter of the staff cycle to work.", "One quarter of the staff cycles to work."], altFr: ["Un quart du personnel va au travail à vélo.", "Un quart des salariés vient au travail à vélo.", "Un quart des employés va au travail à vélo."], gap: ["quarter", "quarterly", "four"], why: "Un quart = a quarter. Quarterly veut dire « trimestriel »." }
  ],
  fix: [
   { bad: "The price raised in March.", good: "The price rose in March.", alt: ["The price increased in March.", "The price went up in March."], why: "Rise = monter tout seul (rose). Raise = augmenter quelque chose : They raised the price." },
   { bad: "The number of cars increased of 20%.", good: "The number of cars increased by 20%.", alt: ["The number of cars rose by 20%."], why: "La différence se dit avec by, pas of." },
   { bad: "The graph show two curves.", good: "The graph shows two curves.", alt: ["The graphs show two curves."], why: "The graph est au singulier : shows avec un -s." }
  ],
  qcm: [
   { q: "« It fell to 30. » Que signifie ce chiffre ?", a: "La valeur finale est 30", w: ["La baisse est de 30", "La valeur de départ est 30"], why: "To = jusqu'à. Pour une baisse de 30, on dirait by 30." },
   { q: "Quelle phrase décrit une forte hausse ?", a: "It rose sharply.", w: ["It fell sharply.", "It rose slightly."], why: "Rose = est monté, sharply = fortement. Slightly = légèrement." },
   { q: "Comment dit-on « la moyenne » ?", a: "the average", w: ["the medium", "the middle"], why: "La moyenne d'une série = the average. Medium = taille moyenne, middle = milieu." }
  ],
  listen: {
   title: "Les chiffres de la cantine",
   lines: [["A", "Look at this graph. It shows how much food we waste at the canteen."], ["B", "Wow, forty kilos a day in September!"], ["A", "Yes, but it fell to twenty-five in November."], ["B", "What happened?"], ["A", "We started to serve smaller plates. People can come back for more."], ["B", "And why is there a peak in December?"], ["A", "That's the Christmas meal. We always cook too much!"]],
   fr: ["Regarde ce graphique. Il montre combien de nourriture on gaspille à la cantine.", "Oh là là, quarante kilos par jour en septembre !", "Oui, mais c'est descendu à vingt-cinq en novembre.", "Que s'est-il passé ?", "On a commencé à servir des assiettes plus petites. Les gens peuvent se resservir.", "Et pourquoi y a-t-il un pic en décembre ?", "C'est le repas de Noël. On cuisine toujours trop !"],
   q: [{ q: "Que montre le graphique ?", a: "Le gaspillage alimentaire", w: ["Le nombre de repas", "Le prix des repas"], why: "How much food we waste : waste = gaspiller." }, { q: "Quelle est la valeur en novembre ?", a: "25 kg par jour", w: ["15 kg par jour", "40 kg par jour"], why: "It fell to twenty-five : c'est la valeur finale." }, { q: "Pourquoi le chiffre a-t-il baissé ?", a: "Les assiettes sont plus petites", w: ["La cantine a moins de clients", "Le menu a changé"], why: "Smaller plates = des assiettes plus petites." }]
  },
  write: { q: "Commente ces données : visiteurs d'un musée, janvier 200, avril 500, juillet 900, octobre 450. Dis la tendance et un chiffre clé.", min: 25, must: [["show"], ["rose", "increased", "went up"], ["fell", "decreased", "dropped", "went down"], ["peak", "highest", "from", "by", "to"]], tips: ["The data shows...", "The number rose from ... to ...", "It reached a peak in...", "Then it fell to..."], model: "The data shows the number of visitors to a museum. It rose from 200 in January to 500 in April, and it reached a peak of 900 in July. Then it fell by half in October.", modelFr: "Les données montrent le nombre de visiteurs d'un musée. Il est passé de 200 en janvier à 500 en avril, et il a atteint un pic de 900 en juillet. Ensuite, il a baissé de moitié en octobre." },
  free: [
   { q: "What has increased in price recently?", fr: "Qu'est-ce qui a augmenté récemment ?", must: [["increased", "risen", "gone up", "more expensive", "rose"]], model: "Petrol and food have become more expensive this year.", modelFr: "L'essence et la nourriture sont devenues plus chères cette année." },
   { q: "Why are graphs useful at work?", fr: "Pourquoi les graphiques sont-ils utiles au travail ?", must: [["because", "they", "you can"]], model: "They are useful because you can see a problem very quickly.", modelFr: "Ils sont utiles parce qu'on voit un problème très vite." }
  ]
 }
 ]
});
