LU.levels.push({
 id: 7, title: "Conversations du quotidien", goal: "Discuter, commander, voyager et te faire comprendre dans la vie de tous les jours", cefr: "B1",
 lessons: [
 {
  id: "7-1", title: "Faire connaissance", skill: "gram", notion: "Saluer et relancer la conversation",
  rule: {
   text: "Pour lancer une conversation, tu salues, tu réponds, puis tu renvoies la question. C'est ce renvoi qui fait vivre l'échange. Tu peux aussi montrer que tu partages un goût avec so ou either.",
   points: ["What about you? = Et toi ? (pour renvoyer la question)", "So do I. = Moi aussi. (après une phrase positive)", "either = non plus (en fin de phrase négative)", "Nice to meet you. = Enchanté(e). (seulement la première fois)"],
   ex: [["I'm fine, thanks. What about you?", "Ça va, merci. Et toi ?"], ["I play chess. So do I!", "Je joue aux échecs. Moi aussi !"], ["I don't smoke. I don't either.", "Je ne fume pas. Moi non plus."]],
   trap: "How are you? veut dire « Comment ça va ? ». What do you do? ne parle pas de ce que tu fais maintenant : c'est la question sur ton métier."
  },
  words: [
   ["neighbour", "voisin / voisine", "🏘️", "My neighbour plays the piano.", "Mon voisin joue du piano."],
   ["to introduce", "présenter (quelqu'un)", "", "Let me introduce my cousin.", "Laisse-moi te présenter mon cousin."],
   ["to chat", "bavarder / discuter", "💬", "They chat for hours.", "Ils bavardent pendant des heures."],
   ["party", "fête / soirée", "🎉", "The party starts at eight.", "La fête commence à huit heures."],
   ["guest", "invité / invitée", "", "Every guest brings a dessert.", "Chaque invité apporte un dessert."],
   ["handshake", "poignée de main", "🤝", "He has a firm handshake.", "Il a une poignée de main ferme."],
   ["to get on well", "bien s'entendre", "", "My cousins get on well.", "Mes cousins s'entendent bien."],
   ["hometown", "ville d'origine", "", "Her hometown is very small.", "Sa ville d'origine est toute petite."]
  ],
  sents: [
   { en: "Nice to meet you.", fr: "Ravi de te rencontrer.", alt: ["Pleased to meet you.", "Good to meet you.", "It's nice to meet you."], altFr: ["Enchanté.", "Enchantée.", "Ravie de te rencontrer.", "Ravi de vous rencontrer.", "Ravie de vous rencontrer.", "Content de te rencontrer."], gap: ["meet", "meeting", "met"], why: "Après to, le verbe reste à sa forme de base : to meet." },
   { en: "Where are you from?", fr: "Tu viens d'où ?", alt: ["Where do you come from?"], altFr: ["D'où viens-tu ?", "Vous venez d'où ?", "D'où venez-vous ?", "D'où est-ce que tu viens ?"], gap: ["from", "of", "come"], why: "L'origine se dit avec from. Avec be (are), on n'ajoute pas come." },
   { en: "How are you doing today?", fr: "Comment ça va aujourd'hui ?", alt: ["How are you today?"], altFr: ["Comment vas-tu aujourd'hui ?", "Comment allez-vous aujourd'hui ?", "Tu vas bien aujourd'hui ?"], gap: ["doing", "do", "done"], why: "Après are you, on met le verbe en -ing : are you doing." },
   { en: "What do you do for a living?", fr: "Qu'est-ce que tu fais dans la vie ?", alt: ["What is your job?", "What do you do?"], altFr: ["Que fais-tu dans la vie ?", "Tu fais quoi dans la vie ?", "Que faites-vous dans la vie ?", "Quel est ton métier ?"], gap: ["living", "life", "live"], why: "L'expression figée est for a living : « pour gagner sa vie »." },
   { en: "I live near the station. What about you?", fr: "J'habite près de la gare. Et toi ?", alt: ["I live near the station. How about you?", "I live near the station. And you?", "I live close to the station. What about you?"], altFr: ["Je vis près de la gare. Et toi ?", "J'habite près de la gare. Et vous ?", "J'habite à côté de la gare. Et toi ?"], gap: ["about", "for", "with"], why: "Pour renvoyer la question, on dit toujours What about you?" },
   { en: "We have a lot in common.", fr: "Nous avons beaucoup de points communs.", alt: ["We have many things in common.", "We have lots in common.", "We have a lot of things in common."], altFr: ["On a beaucoup de points communs.", "Nous avons beaucoup en commun.", "On a beaucoup de choses en commun."], gap: ["common", "same", "together"], why: "Avoir des points communs se dit to have something in common." },
   { en: "I love cycling, and so does my brother.", fr: "J'adore le vélo, et mon frère aussi.", alt: ["I love cycling, and my brother does too.", "I love cycling and my brother loves it too."], altFr: ["J'adore faire du vélo, et mon frère aussi.", "J'aime beaucoup le vélo, et mon frère aussi."], gap: ["does", "do", "is"], why: "On reprend le verbe love avec do. My brother = he, donc does." },
   { en: "I don't like crowds either.", fr: "Je n'aime pas la foule non plus.", alt: ["I do not like crowds either."], altFr: ["Moi non plus, je n'aime pas la foule.", "Je n'aime pas les foules non plus."], gap: ["either", "neither", "too"], why: "La phrase a déjà une négation (don't) : « non plus » se dit alors either." }
  ],
  fix: [
   { bad: "I am living here. What for you?", good: "I am living here. What about you?", alt: ["I live here. What about you?", "I am living here. How about you?", "I am living here. And you?"], why: "« Et toi ? » se dit What about you?, jamais What for you?" },
   { bad: "She likes jazz and so do he.", good: "She likes jazz and so does he.", alt: ["She likes jazz and he does too."], why: "Avec he, do devient does, même après so." },
   { bad: "He is come from Spain.", good: "He comes from Spain.", alt: ["He is from Spain."], why: "Choisis : he is from ou he comes from. On ne mélange pas les deux." }
  ],
  qcm: [
   { q: "On te dit : « I love football. » Tu veux répondre « Moi aussi. »", a: "So do I.", w: ["So am I.", "So have I."], why: "On reprend love (un verbe normal) avec do : So do I." },
   { q: "Que demande la question « What do you do? » ?", a: "Quel est ton métier", w: ["Comment tu te sens", "Où tu vas ce soir"], why: "What do you do? est la question habituelle sur le travail." },
   { q: "Tu rencontres quelqu'un pour la première fois. Que dis-tu ?", a: "Nice to meet you.", w: ["See you next week.", "Long time no see."], why: "Nice to meet you ne sert qu'à la première rencontre. Long time no see veut dire « ça fait longtemps »." }
  ],
  listen: {
   title: "Chez des amis",
   lines: [["A", "Hi! I don't think we've met. I'm Priya."], ["B", "Nice to meet you, Priya. I'm Owen, Kate's neighbour."], ["A", "Oh, really? I went to school with Kate. What do you do, Owen?"], ["B", "I'm a baker. I start work at four in the morning!"], ["A", "Wow, that's early. I hate getting up early."], ["B", "So do I, but I love the smell of fresh bread."]],
   fr: ["Salut ! Je crois qu'on ne se connaît pas. Moi, c'est Priya.", "Enchanté, Priya. Moi, c'est Owen, le voisin de Kate.", "Ah bon ? J'étais à l'école avec Kate. Tu fais quoi dans la vie, Owen ?", "Je suis boulanger. Je commence à quatre heures du matin !", "Oh là là, c'est tôt. Je déteste me lever tôt.", "Moi aussi, mais j'adore l'odeur du pain frais."],
   q: [{ q: "Comment Owen connaît-il Kate ?", a: "C'est son voisin", w: ["C'est son frère", "C'est son collègue"], why: "Il dit : I'm Owen, Kate's neighbour." }, { q: "Quel est le métier d'Owen ?", a: "Boulanger", w: ["Professeur", "Cuisinier"], why: "I'm a baker = je suis boulanger. Le pain frais (fresh bread) confirme." }, { q: "Que pense Owen de se lever tôt ?", a: "Il déteste ça", w: ["Il adore ça", "Il s'en moque"], why: "So do I reprend I hate : lui aussi, il déteste." }]
  },
  write: { q: "Tu rencontres quelqu'un à une fête. Salue, dis où tu habites, un goût, et renvoie la question.", min: 15, must: [["nice to meet", "pleased to meet", "hello", "hi"], ["i live", "i am from", "i come from"], ["i like", "i love", "i enjoy"], ["what about you", "how about you", "and you"]], tips: ["Nice to meet you.", "I live in...", "I love...", "What about you?"], model: "Hi, nice to meet you! I live in a small town near the sea. I love music and cooking. What about you?", modelFr: "Salut, content de te rencontrer ! J'habite dans une petite ville près de la mer. J'adore la musique et la cuisine. Et toi ?" },
  free: [
   { q: "Where are you from?", fr: "D'où viens-tu ?", must: [["i am from", "i come from", "i live"]], model: "I'm from a small village in the north of France.", modelFr: "Je viens d'un petit village du nord de la France." },
   { q: "What do you have in common with your best friend?", fr: "Quels points communs as-tu avec ton meilleur ami ou ta meilleure amie ?", must: [["we"], ["like", "love", "have", "play", "enjoy", "are"]], model: "We both love video games and we have the same sense of humour.", modelFr: "Nous adorons tous les deux les jeux vidéo et nous avons le même humour." }
  ]
 },
 {
  id: "7-2", title: "Commander et acheter", skill: "gram", notion: "Demander poliment : I'd like, Can I have",
  rule: {
   text: "Pour demander poliment, on évite I want, trop direct. On dit I'd like (je voudrais) ou Can I have (est-ce que je peux avoir). Pour le prix : How much is devant une chose, How much are devant plusieurs.",
   points: ["I'd like = I would like = je voudrais", "I'd like + chose, ou I'd like to + verbe", "Can I have...? = Je peux avoir... ?", "some dans une phrase positive, any dans une phrase négative"],
   ex: [["I'd like a sandwich.", "Je voudrais un sandwich."], ["I'd like to order.", "Je voudrais commander."], ["How much is this hat?", "Combien coûte ce chapeau ?"]],
   trap: "I like et I'd like ne disent pas la même chose. I like coffee = j'aime le café. I'd like a coffee = je voudrais un café."
  },
  words: [
   ["bill", "addition / facture", "🧾", "The bill is on the table.", "L'addition est sur la table."],
   ["starter", "entrée (du repas)", "", "The starter was delicious.", "L'entrée était délicieuse."],
   ["waiter", "serveur", "🤵", "The waiter speaks Italian.", "Le serveur parle italien."],
   ["cash", "espèces / liquide", "💵", "I never carry cash.", "Je n'ai jamais d'espèces sur moi."],
   ["to try on", "essayer (un vêtement)", "", "You can try on both jackets.", "Tu peux essayer les deux vestes."],
   ["refund", "remboursement", "", "He asked for a refund.", "Il a demandé un remboursement."],
   ["to order", "commander", "", "Are you ready to order?", "Vous êtes prêts à commander ?"],
   ["shopping bag", "sac de courses", "🛍️", "My shopping bag is full.", "Mon sac de courses est plein."],
   ["cheap", "bon marché / pas cher", "", "These socks are cheap.", "Ces chaussettes sont bon marché."]
  ],
  sents: [
   { en: "I'd like a black coffee, please.", fr: "Je voudrais un café noir, s'il vous plaît.", alt: ["Can I have a black coffee, please?", "Could I have a black coffee, please?"], altFr: ["J'aimerais un café noir, s'il vous plaît.", "Je voudrais un café noir, s'il te plaît."], gap: ["like", "likes", "liking"], why: "Après would ('d), le verbe reste à la forme de base : I'd like." },
   { en: "Can I have the bill, please?", fr: "Je peux avoir l'addition, s'il vous plaît ?", alt: ["Could I have the bill, please?", "Can I get the bill, please?", "Can we have the bill, please?", "Can I have the check, please?"], altFr: ["Est-ce que je peux avoir l'addition, s'il vous plaît ?", "Puis-je avoir l'addition, s'il vous plaît ?", "L'addition, s'il vous plaît."], gap: ["have", "has", "having"], why: "Après can, le verbe ne change jamais : can I have." },
   { en: "How much are these shoes?", fr: "Combien coûtent ces chaussures ?", alt: ["How much do these shoes cost?"], altFr: ["Ces chaussures coûtent combien ?", "C'est combien, ces chaussures ?", "Quel est le prix de ces chaussures ?"], gap: ["are", "is", "do"], why: "These shoes est au pluriel, donc How much are." },
   { en: "I'll have the chicken with rice.", fr: "Je vais prendre le poulet avec du riz.", alt: ["I'll take the chicken with rice."], altFr: ["Je prendrai le poulet avec du riz.", "Je prends le poulet avec du riz.", "Je vais prendre le poulet au riz."], gap: ["have", "having", "has"], why: "Au restaurant, on choisit avec I'll have. Après will, le verbe reste à la forme de base." },
   { en: "Would you like something to drink?", fr: "Voulez-vous boire quelque chose ?", alt: ["Would you like a drink?", "Would you like anything to drink?"], altFr: ["Voudriez-vous boire quelque chose ?", "Tu veux boire quelque chose ?", "Vous voulez boire quelque chose ?", "Désirez-vous quelque chose à boire ?"], gap: ["to drink", "drinking", "drink"], why: "« Quelque chose à boire » se dit something to drink, avec to + verbe." },
   { en: "We don't have any soup left.", fr: "Nous n'avons plus de soupe.", alt: ["We have no soup left.", "There isn't any soup left."], altFr: ["On n'a plus de soupe.", "Il ne nous reste plus de soupe.", "Il n'y a plus de soupe."], gap: ["any", "some", "no"], why: "Avec don't, on utilise any. No ferait une double négation." },
   { en: "Do you have this shirt in a larger size?", fr: "Avez-vous cette chemise dans une taille plus grande ?", alt: ["Do you have this shirt in a bigger size?", "Have you got this shirt in a larger size?"], altFr: ["Vous avez cette chemise en plus grand ?", "Est-ce que vous avez cette chemise dans une taille plus grande ?", "Avez-vous cette chemise en taille plus grande ?"], gap: ["in", "at", "on"], why: "La taille et la couleur d'un vêtement s'annoncent avec in : in a larger size, in blue." },
   { en: "Is service included in the price?", fr: "Le service est-il compris dans le prix ?", alt: ["Is the service included in the price?"], altFr: ["Est-ce que le service est compris dans le prix ?", "Le service est inclus dans le prix ?", "Le service est compris dans le prix ?"], gap: ["included", "include", "including"], why: "« Compris » décrit un état : be + included." }
  ],
  fix: [
   { bad: "I'd like order a pizza.", good: "I'd like to order a pizza.", alt: ["I would like to order a pizza."], why: "Devant un verbe, il faut to : I'd like to order." },
   { bad: "How much is the tickets?", good: "How much are the tickets?", alt: ["How much is the ticket?", "How much do the tickets cost?"], why: "Tickets est au pluriel : on met are." },
   { bad: "Can I to pay now?", good: "Can I pay now?", alt: ["May I pay now?", "Could I pay now?"], why: "Après can, jamais de to." }
  ],
  qcm: [
   { q: "Quelle demande est la plus polie dans un café ?", a: "I'd like some tea, please.", w: ["Give me some tea now.", "I want some tea quickly."], why: "I'd like + please est la forme polie de base." },
   { q: "Complète : « ___ this jacket? »", a: "How much is", w: ["How much are", "How many is"], why: "This jacket est au singulier, et le prix se demande avec how much." },
   { q: "Que veut dire « I like ice cream » ?", a: "J'aime la glace", w: ["Je veux une glace", "Je voudrais une glace"], why: "Sans 'd, like parle d'un goût, pas d'une commande." }
  ],
  listen: {
   title: "Un pull trop petit",
   lines: [["A", "Good morning, can I help you?"], ["B", "Yes, please. I bought this jumper yesterday, but it's too small."], ["A", "No problem. Would you like a refund or another size?"], ["B", "I'd like a medium, please. Do you have it in green?"], ["A", "I'm sorry, we only have it in grey or red."], ["B", "Grey is fine. Thank you very much."]],
   fr: ["Bonjour, je peux vous aider ?", "Oui, s'il vous plaît. J'ai acheté ce pull hier, mais il est trop petit.", "Pas de problème. Vous voulez un remboursement ou une autre taille ?", "Je voudrais un M, s'il vous plaît. Vous l'avez en vert ?", "Désolée, nous l'avons seulement en gris ou en rouge.", "Gris, ça me va. Merci beaucoup."],
   q: [{ q: "Quel est le problème avec le pull ?", a: "Il est trop petit", w: ["Il est trop cher", "Il est déchiré"], why: "It's too small = il est trop petit." }, { q: "Que veut finalement le client ?", a: "Une autre taille", w: ["Un remboursement", "Un bon d'achat"], why: "Il répond I'd like a medium : il demande un M." }, { q: "Quelle couleur prend-il ?", a: "Gris", w: ["Vert", "Rouge"], why: "Le vert n'existe pas en magasin. Il conclut : Grey is fine." }]
  },
  write: { q: "Tu es au restaurant. Commande un plat et une boisson, puis demande le prix ou l'addition.", min: 15, must: [["i would like", "can i have", "could i have", "i will have"], ["please"], ["how much", "the bill", "the check"]], tips: ["I'd like...", "Can I have...?", "How much is...?", "please"], model: "Hello. I'd like the fish with vegetables, please. Can I have a glass of water too? How much is the chocolate cake?", modelFr: "Bonjour. Je voudrais le poisson avec des légumes, s'il vous plaît. Je peux aussi avoir un verre d'eau ? Combien coûte le gâteau au chocolat ?" },
  free: [
   { q: "What would you like to drink?", fr: "Que voudrais-tu boire ?", must: [["i would like", "i will have", "can i have", "could i have"]], model: "I'd like an orange juice, please.", modelFr: "Je voudrais un jus d'orange, s'il vous plaît." },
   { q: "Do you prefer shopping online or in shops?", fr: "Préfères-tu acheter en ligne ou en magasin ?", must: [["i prefer", "i like"], ["online", "shop"]], model: "I prefer shops because I can try clothes on.", modelFr: "Je préfère les magasins parce que je peux essayer les vêtements." }
  ]
 },
 {
  id: "7-3", title: "Voyager, trouver son chemin", skill: "voc", notion: "Demander et indiquer son chemin",
  rule: {
   text: "Pour demander ta route, une phrase suffit presque toujours : How do I get to...? Pour l'indiquer, on donne des ordres simples, sans sujet : turn, go, take. Ajoute un repère avec next to, opposite ou at.",
   points: ["How do I get to...? = Comment aller à... ?", "Turn left / right = Tourne à gauche / à droite", "Go straight on = Va tout droit", "opposite = en face de (sans of)", "It takes ten minutes. = Il faut dix minutes."],
   ex: [["Take the second street on the right.", "Prends la deuxième rue à droite."], ["How do I get to the airport?", "Comment on va à l'aéroport ?"], ["The café is on the corner.", "Le café est au coin de la rue."]],
   trap: "In front of veut dire « devant », pas « en face de ». Pour l'autre côté de la rue, dis opposite."
  },
  words: [
   ["map", "carte / plan", "🗺️", "This map is out of date.", "Ce plan n'est plus à jour."],
   ["ticket office", "guichet", "🎫", "The ticket office closes early.", "Le guichet ferme tôt."],
   ["platform", "quai", "🚉", "Wait for me on the platform.", "Attends-moi sur le quai."],
   ["luggage", "bagages", "🧳", "Her luggage is very light.", "Ses bagages sont très légers."],
   ["crossroads", "carrefour", "", "The crossroads is dangerous.", "Le carrefour est dangereux."],
   ["flight", "vol (en avion)", "✈️", "Our flight leaves at noon.", "Notre vol part à midi."],
   ["delayed", "retardé / en retard", "", "The last bus is delayed.", "Le dernier bus est en retard."],
   ["to get lost", "se perdre", "", "We always get lost in big cities.", "On se perd toujours dans les grandes villes."],
   ["return ticket", "billet aller-retour", "", "A return ticket is cheaper.", "Un billet aller-retour est moins cher."]
  ],
  sents: [
   { en: "You can't miss it.", fr: "Tu ne peux pas le rater.", alt: ["You cannot miss it."], altFr: ["Vous ne pouvez pas le rater.", "Tu ne peux pas le manquer.", "Vous ne pouvez pas le manquer.", "Tu ne peux pas la rater.", "Vous ne pouvez pas la rater.", "Impossible de le rater."], gap: ["miss", "missing", "missed"], why: "Après can't, le verbe reste à la forme de base : miss." },
   { en: "How do I get to the museum?", fr: "Comment est-ce que je vais au musée ?", alt: ["How can I get to the museum?", "How do I go to the museum?", "How do you get to the museum?"], altFr: ["Comment aller au musée ?", "Comment je vais au musée ?", "Comment fait-on pour aller au musée ?", "Comment puis-je aller au musée ?"], gap: ["get", "arrive", "reach"], why: "La question toute faite est How do I get to. Arrive et reach ne s'utilisent pas avec to." },
   { en: "Turn left at the traffic lights.", fr: "Tournez à gauche aux feux.", alt: ["Go left at the traffic lights."], altFr: ["Tourne à gauche aux feux.", "Tournez à gauche au feu.", "Tourne à gauche au feu.", "Tournez à gauche aux feux tricolores."], gap: ["at", "to", "of"], why: "Un repère précis sur la route se dit avec at : at the traffic lights." },
   { en: "Go straight on until the bridge.", fr: "Allez tout droit jusqu'au pont.", alt: ["Go straight ahead until the bridge.", "Go straight until the bridge.", "Go straight on to the bridge."], altFr: ["Va tout droit jusqu'au pont.", "Continuez tout droit jusqu'au pont.", "Continue tout droit jusqu'au pont."], gap: ["until", "during", "while"], why: "« Jusqu'à » se dit until. During = pendant, while = pendant que." },
   { en: "The bank is opposite the post office.", fr: "La banque est en face de la poste.", alt: ["The bank is across from the post office."], altFr: ["La banque est en face du bureau de poste.", "La banque est face à la poste.", "La banque se trouve en face de la poste."], gap: ["opposite", "in front", "face"], why: "Opposite suffit tout seul, sans of. C'est « de l'autre côté de la rue »." },
   { en: "There is a chemist's next to the hotel.", fr: "Il y a une pharmacie à côté de l'hôtel.", alt: ["There is a pharmacy next to the hotel.", "There is a chemist next to the hotel.", "There is a chemist's beside the hotel."], altFr: ["Il y a une pharmacie près de l'hôtel.", "Il y a une pharmacie juste à côté de l'hôtel.", "Une pharmacie se trouve à côté de l'hôtel."], gap: ["next", "beside", "behind"], why: "« À côté de » = next to. Beside et behind s'utilisent sans to." },
   { en: "It takes ten minutes on foot.", fr: "Il faut dix minutes à pied.", alt: ["It takes ten minutes by foot.", "It's a ten-minute walk."], altFr: ["Ça prend dix minutes à pied.", "Cela prend dix minutes à pied.", "C'est à dix minutes à pied."], gap: ["on", "at", "with"], why: "« À pied » se dit on foot. Pour les véhicules, c'est by : by bus, by train." },
   { en: "Which platform does the train leave from?", fr: "De quel quai part le train ?", alt: ["What platform does the train leave from?", "Which platform is the train leaving from?"], altFr: ["Le train part de quel quai ?", "Sur quel quai part le train ?", "Le train part de quelle voie ?", "De quelle voie part le train ?"], gap: ["does", "do", "is"], why: "The train = it : la question se construit avec does, puis leave sans -s." }
  ],
  fix: [
   { bad: "How do I go at the beach?", good: "How do I go to the beach?", alt: ["How do I get to the beach?"], why: "Un mouvement vers un lieu se dit avec to, pas at." },
   { bad: "The cinema is opposite of the park.", good: "The cinema is opposite the park.", alt: ["The cinema is across from the park."], why: "Opposite contient déjà « de » : pas de of." },
   { bad: "My luggages are in the car.", good: "My luggage is in the car.", alt: ["My bags are in the car.", "My suitcases are in the car."], why: "Luggage est toujours au singulier en anglais, même pour plusieurs valises." }
  ],
  qcm: [
   { q: "« Va tout droit » se dit :", a: "Go straight on", w: ["Go right away", "Go up right"], why: "Straight = droit devant. Right = à droite, ou « tout de suite » dans right away." },
   { q: "Tu veux aller à Londres et revenir. Que demandes-tu ?", a: "A return ticket", w: ["A single ticket", "A turning ticket"], why: "Return = aller-retour. Single = aller simple." },
   { q: "Que veut dire « The bus is delayed » ?", a: "Il est en retard", w: ["Il est complet", "Il est annulé"], why: "Delayed = retardé. Annulé se dit cancelled, complet se dit full." }
  ],
  listen: {
   title: "Où est la gare routière ?",
   lines: [["A", "Excuse me, how do I get to the bus station?"], ["B", "Go straight on, then turn right at the church."], ["A", "Right at the church. Is it far?"], ["B", "No, it takes about five minutes on foot. It's opposite the library."], ["A", "Great. My bus leaves at twenty past three."], ["B", "Then hurry up! It's already ten past."]],
   fr: ["Excusez-moi, comment on va à la gare routière ?", "Allez tout droit, puis tournez à droite à l'église.", "À droite à l'église. C'est loin ?", "Non, il faut environ cinq minutes à pied. C'est en face de la bibliothèque.", "Super. Mon bus part à trois heures vingt.", "Alors dépêchez-vous ! Il est déjà trois heures dix."],
   q: [{ q: "Où faut-il tourner à droite ?", a: "À l'église", w: ["Au pont", "À l'école"], why: "Turn right at the church = tournez à droite à l'église." }, { q: "Qu'y a-t-il en face de la gare routière ?", a: "La bibliothèque", w: ["La librairie", "La boulangerie"], why: "Library = bibliothèque. Attention au faux ami : librairie se dit bookshop." }, { q: "Combien de temps reste-t-il avant le départ du bus ?", a: "Dix minutes", w: ["Vingt minutes", "Cinq minutes"], why: "Il est ten past (3 h 10) et le bus part à twenty past (3 h 20)." }]
  },
  write: { q: "Explique à un touriste comment aller de la gare à un café. Donne au moins deux indications et un repère.", min: 15, must: [["turn", "take the"], ["go ", "walk"], ["next to", "opposite", "near", "on the left", "on the right", "on the corner", "behind"]], tips: ["Go straight on...", "Turn left at...", "It's next to...", "It takes..."], model: "Go straight on for two hundred metres and turn left at the bakery. The café is next to the cinema. It takes five minutes.", modelFr: "Allez tout droit pendant deux cents mètres et tournez à gauche à la boulangerie. Le café est à côté du cinéma. Il faut cinq minutes." },
  free: [
   { q: "How do you travel when you go on holiday?", fr: "Comment voyages-tu quand tu pars en vacances ?", must: [["by", "i drive", "i take", "i fly", "i walk"]], model: "I usually travel by train because it is relaxing.", modelFr: "D'habitude, je voyage en train parce que c'est reposant." },
   { q: "What is near your home?", fr: "Qu'y a-t-il près de chez toi ?", must: [["there is", "there are"]], model: "There is a supermarket, and there are two bus stops near my home.", modelFr: "Il y a un supermarché, et il y a deux arrêts de bus près de chez moi." }
  ]
 },
 {
  id: "7-4", title: "Goûts, avis et expériences", skill: "conj", notion: "Le present perfect (expériences)",
  rule: {
   text: "Pour parler d'une expérience de ta vie, sans dire quand, on utilise have ou has + le verbe à la 3e forme (seen, been, eaten). C'est le present perfect. Dès que tu dis quand (hier, en 2020), tu reviens au passé simple. Ensuite, donne ton avis avec I think ou In my opinion.",
   points: ["I have seen = j'ai vu (à un moment de ma vie)", "Have you ever...? = As-tu déjà... ?", "never = jamais, already = déjà, not... yet = pas encore", "have been to = être déjà allé à", "I think... / In my opinion,... = je pense / à mon avis"],
   ex: [["I have tried sushi.", "J'ai déjà goûté des sushis."], ["Has he ever been to Scotland?", "Est-ce qu'il est déjà allé en Écosse ?"], ["I tried sushi last week.", "J'ai goûté des sushis la semaine dernière."]],
   trap: "Le passé composé français pousse à dire I have seen partout. Avec yesterday, last week ou une date, c'est interdit : dis I saw."
  },
  words: [
   ["movie", "film", "🎬", "The movie lasts three hours.", "Le film dure trois heures."],
   ["boring", "ennuyeux", "🥱", "Golf is boring on television.", "Le golf est ennuyeux à la télé."],
   ["amazing", "génial / incroyable", "🤩", "The view is amazing.", "La vue est incroyable."],
   ["concert", "concert", "🎤", "The concert was very loud.", "Le concert était très bruyant."],
   ["to recommend", "recommander / conseiller", "", "Can you recommend a good book?", "Tu peux me recommander un bon livre ?"],
   ["to enjoy", "aimer / apprécier", "", "They enjoy long walks.", "Ils aiment les longues promenades."],
   ["taste", "goût", "", "You have good taste in music.", "Tu as bon goût en musique."],
   ["twice", "deux fois", "", "I read the letter twice.", "J'ai lu la lettre deux fois."]
  ],
  sents: [
   { en: "I prefer tea to coffee.", fr: "Je préfère le thé au café.", alt: ["I like tea better than coffee.", "I like tea more than coffee."], altFr: ["Je préfère le thé plutôt que le café.", "J'aime plus le thé que le café.", "J'aime mieux le thé que le café."], gap: ["to", "than", "from"], why: "Après prefer, on compare avec to : prefer A to B." },
   { en: "I think this song is too slow.", fr: "Je pense que cette chanson est trop lente.", alt: ["I think that this song is too slow.", "I find this song too slow."], altFr: ["Je trouve que cette chanson est trop lente.", "Je trouve cette chanson trop lente.", "Je crois que cette chanson est trop lente."], gap: ["too", "much", "enough"], why: "« Trop » devant un adjectif = too. Enough (assez) se place après : slow enough." },
   { en: "I have visited London twice.", fr: "J'ai visité Londres deux fois.", alt: ["I have been to London twice."], altFr: ["J'ai déjà visité Londres deux fois.", "Je suis allé à Londres deux fois.", "Je suis allée à Londres deux fois."], gap: ["visited", "visit", "visiting"], why: "Après have, on met la 3e forme du verbe. Pour un verbe régulier, elle finit par -ed." },
   { en: "Have you ever eaten Indian food?", fr: "As-tu déjà mangé indien ?", alt: ["Have you ever tried Indian food?", "Have you ever had Indian food?"], altFr: ["Tu as déjà mangé indien ?", "As-tu déjà mangé de la cuisine indienne ?", "Est-ce que tu as déjà mangé de la nourriture indienne ?", "Avez-vous déjà mangé indien ?", "As-tu déjà mangé de la nourriture indienne ?"], gap: ["eaten", "ate", "eat"], why: "Eat, ate, eaten : après have, on prend la 3e forme, eaten." },
   { en: "She has never seen the sea.", fr: "Elle n'a jamais vu la mer.", alt: ["She has never seen the ocean."], altFr: ["Elle n'a encore jamais vu la mer.", "Elle n'a jamais vu l'océan.", "De sa vie, elle n'a jamais vu la mer."], gap: ["seen", "saw", "see"], why: "See, saw, seen : après has, on prend seen. Never suffit pour la négation." },
   { en: "I saw that film last night.", fr: "J'ai vu ce film hier soir.", alt: ["I saw that movie last night.", "I saw this film last night.", "I watched that film last night.", "Last night, I saw that film."], altFr: ["J'ai regardé ce film hier soir.", "Hier soir, j'ai vu ce film."], gap: ["saw", "have seen", "seen"], why: "Last night dit quand : on utilise le passé simple, saw." },
   { en: "We haven't finished the series yet.", fr: "Nous n'avons pas encore fini la série.", alt: ["We have not finished the series yet."], altFr: ["On n'a pas encore fini la série.", "Nous n'avons pas encore terminé la série.", "On n'a pas encore terminé la série."], gap: ["yet", "already", "ever"], why: "« Pas encore » = not... yet, avec yet en fin de phrase." },
   { en: "In my opinion, the book is better.", fr: "À mon avis, le livre est mieux.", alt: ["I think the book is better.", "In my view, the book is better."], altFr: ["À mon avis, le livre est meilleur.", "Selon moi, le livre est mieux.", "Pour moi, le livre est mieux."], gap: ["In", "For", "At"], why: "« À mon avis » est une expression fixe : In my opinion." }
  ],
  fix: [
   { bad: "I have met her yesterday.", good: "I met her yesterday.", alt: [], why: "Yesterday dit quand : passé simple obligatoire, donc met sans have." },
   { bad: "Have you ever went to Ireland?", good: "Have you ever been to Ireland?", alt: ["Did you ever go to Ireland?", "Have you ever gone to Ireland?"], why: "Après have, il faut la 3e forme. Pour une visite déjà faite, on dit been to." },
   { bad: "I prefer cats than dogs.", good: "I prefer cats to dogs.", alt: ["I like cats more than dogs."], why: "Prefer s'utilise avec to, pas than." }
  ],
  qcm: [
   { q: "Quelle phrase est correcte ?", a: "I have never flown.", w: ["I have never flew.", "I never have fly."], why: "Fly, flew, flown : après have never, on met flown." },
   { q: "Complète : « He ___ his keys last Monday. »", a: "lost", w: ["has lost", "has lose"], why: "Last Monday est une date précise : passé simple, lost." },
   { q: "Que veut dire « Have you ever played chess? » ?", a: "As-tu déjà joué aux échecs ?", w: ["Joues-tu souvent aux échecs ?", "Veux-tu jouer aux échecs ?"], why: "Have you ever + 3e forme demande si tu as vécu l'expérience au moins une fois." }
  ],
  listen: {
   title: "Le festival",
   lines: [["A", "Have you ever been to a music festival?"], ["B", "Yes, I have. I went to one in Belgium two years ago."], ["A", "Did you like it?"], ["B", "The music was amazing, but I hated sleeping in a tent."], ["A", "I've never been camping. I think I prefer hotels!"], ["B", "Next time, I'll come with you, then."]],
   fr: ["Tu es déjà allé à un festival de musique ?", "Oui. Je suis allé à un festival en Belgique il y a deux ans.", "Ça t'a plu ?", "La musique était géniale, mais j'ai détesté dormir sous une tente.", "Je n'ai jamais fait de camping. Je crois que je préfère les hôtels !", "La prochaine fois, je viendrai avec toi, alors."],
   q: [{ q: "Quand a eu lieu le festival en Belgique ?", a: "Il y a deux ans", w: ["Il y a deux mois", "L'été dernier"], why: "Two years ago = il y a deux ans." }, { q: "Qu'est-ce qui n'a pas plu ?", a: "Dormir sous la tente", w: ["La qualité du son", "Le prix des billets"], why: "I hated sleeping in a tent = j'ai détesté dormir sous une tente." }, { q: "La personne A a-t-elle déjà campé ?", a: "Non, jamais", w: ["Oui, une fois", "Oui, souvent"], why: "I've never been camping = je n'ai jamais fait de camping." }]
  },
  write: { q: "Parle d'un film, d'un jeu ou d'un pays que tu connais. Dis ton expérience, puis ton avis avec une raison.", min: 18, must: [["i have"], ["i think", "in my opinion", "i prefer", "i love", "i like"], ["because"]], tips: ["I have seen / played / visited...", "I think...", "because..."], model: "I have visited Portugal twice. In my opinion, it is a beautiful country because the people are friendly and the food is excellent.", modelFr: "J'ai visité le Portugal deux fois. À mon avis, c'est un beau pays parce que les gens sont sympathiques et la cuisine est excellente." },
  free: [
   { q: "Have you ever been to an English-speaking country?", fr: "As-tu déjà visité un pays anglophone ?", must: [["i have"], ["been", "visited", "never", "not"]], model: "No, I have never been to an English-speaking country, but I would love to go to Canada.", modelFr: "Non, je n'ai jamais visité de pays anglophone, mais j'adorerais aller au Canada." },
   { q: "What kind of music do you like, and why?", fr: "Quel genre de musique aimes-tu, et pourquoi ?", must: [["i like", "i love", "i prefer", "i enjoy"], ["because"]], model: "I like rap because the lyrics tell real stories.", modelFr: "J'aime le rap parce que les paroles racontent de vraies histoires." }
  ]
 },
 {
  id: "7-5", title: "Faire répéter, téléphoner", skill: "gram", notion: "Demander de l'aide : Could you",
  rule: {
   text: "Ne pas comprendre, c'est normal. L'important est de le dire poliment. Could you + verbe demande un service. Au téléphone, on se présente avec This is, pas avec I am.",
   points: ["Could you + verbe...? = Pourriez-vous... ?", "Sorry, I didn't catch that. = Pardon, je n'ai pas bien entendu.", "What does ... mean? = Que veut dire... ?", "This is Paul. = C'est Paul (au téléphone).", "Hold on, please. = Ne quittez pas."],
   ex: [["Could you repeat that, please?", "Pourriez-vous répéter, s'il vous plaît ?"], ["Hello, this is Nina.", "Allô, c'est Nina."], ["Do you mean tomorrow?", "Tu veux dire demain ?"]],
   trap: "Ne dis pas What? tout court : c'est sec, presque impoli. Dis Sorry? ou Pardon? avec une voix qui monte."
  },
  words: [
   ["phone call", "appel téléphonique", "📞", "I had a long phone call.", "J'ai eu un long appel téléphonique."],
   ["voicemail", "messagerie vocale", "", "His voicemail is full.", "Sa messagerie est pleine."],
   ["to hang up", "raccrocher", "", "Please don't hang up.", "Ne raccroche pas, s'il te plaît."],
   ["to hold on", "patienter / ne pas quitter", "", "Hold on a second.", "Ne quitte pas une seconde."],
   ["loud", "fort (son)", "🔊", "Your radio is too loud.", "Ta radio est trop forte."],
   ["to misunderstand", "mal comprendre", "", "People often misunderstand him.", "Les gens le comprennent souvent mal."],
   ["to spell", "épeler", "🔤", "Can you spell your surname?", "Tu peux épeler ton nom de famille ?"],
   ["wrong number", "mauvais numéro", "", "Sorry, you have the wrong number.", "Désolé, vous avez fait un mauvais numéro."]
  ],
  sents: [
   { en: "How do you spell that?", fr: "Comment ça s'écrit ?", alt: ["How is that spelled?", "How is that spelt?", "How do you spell it?"], altFr: ["Comment est-ce que ça s'écrit ?", "Comment tu épelles ça ?", "Comment épelez-vous cela ?", "Ça s'écrit comment ?"], gap: ["spell", "spelling", "spelt"], why: "Après do you, le verbe reste à la forme de base : spell." },
   { en: "What does this word mean?", fr: "Que veut dire ce mot ?", alt: ["What is the meaning of this word?"], altFr: ["Que signifie ce mot ?", "Qu'est-ce que ce mot veut dire ?", "Ce mot veut dire quoi ?", "Ça veut dire quoi, ce mot ?"], gap: ["mean", "means", "meaning"], why: "Does porte déjà le -s : le verbe mean n'en prend plus." },
   { en: "This is Tom speaking.", fr: "Tom à l'appareil.", alt: ["Tom speaking.", "This is Tom."], altFr: ["C'est Tom à l'appareil.", "Ici Tom.", "C'est Tom."], gap: ["speaking", "speak", "spoke"], why: "Au téléphone, la formule fixe est This is + prénom + speaking." },
   { en: "Sorry, I didn't catch your name.", fr: "Désolé, je n'ai pas bien entendu votre nom.", alt: ["Sorry, I did not catch your name.", "Sorry, I didn't hear your name."], altFr: ["Désolée, je n'ai pas bien entendu votre nom.", "Pardon, je n'ai pas compris votre nom.", "Désolé, je n'ai pas saisi ton nom.", "Désolé, je n'ai pas bien entendu ton nom."], gap: ["catch", "caught", "catching"], why: "Didn't marque déjà le passé : le verbe reste catch." },
   { en: "Could you speak more slowly, please?", fr: "Pourriez-vous parler plus lentement, s'il vous plaît ?", alt: ["Could you speak slower, please?", "Can you speak more slowly, please?"], altFr: ["Pourrais-tu parler plus lentement, s'il te plaît ?", "Pouvez-vous parler plus lentement, s'il vous plaît ?", "Tu peux parler plus lentement, s'il te plaît ?"], gap: ["speak", "speaking", "to speak"], why: "Après could, on met le verbe seul : ni to, ni -ing." },
   { en: "Can I speak to Sarah, please?", fr: "Je peux parler à Sarah, s'il vous plaît ?", alt: ["Could I speak to Sarah, please?", "May I speak to Sarah, please?", "Can I speak with Sarah, please?", "Can I talk to Sarah, please?"], altFr: ["Est-ce que je peux parler à Sarah, s'il vous plaît ?", "Puis-je parler à Sarah, s'il vous plaît ?", "Pourrais-je parler à Sarah, s'il vous plaît ?"], gap: ["to", "at", "for"], why: "Parler à quelqu'un = speak to someone." },
   { en: "Could I leave a message?", fr: "Pourrais-je laisser un message ?", alt: ["Can I leave a message?", "May I leave a message?"], altFr: ["Je peux laisser un message ?", "Est-ce que je pourrais laisser un message ?", "Puis-je laisser un message ?"], gap: ["leave", "let", "left"], why: "Laisser un objet ou un message = leave. Let veut dire « permettre »." },
   { en: "I'll call you back in five minutes.", fr: "Je te rappelle dans cinq minutes.", alt: ["I'll ring you back in five minutes.", "I'll phone you back in five minutes."], altFr: ["Je vous rappelle dans cinq minutes.", "Je te rappellerai dans cinq minutes.", "Je vous rappellerai dans cinq minutes."], gap: ["back", "return", "behind"], why: "Rappeler = call back. Le petit mot back donne l'idée de retour." }
  ],
  fix: [
   { bad: "Could you to help me?", good: "Could you help me?", alt: ["Can you help me?"], why: "Après could, le verbe vient directement, sans to." },
   { bad: "What means this sign?", good: "What does this sign mean?", alt: ["What is the meaning of this sign?"], why: "La question se construit avec does : What does... mean?" },
   { bad: "I didn't understood the end.", good: "I didn't understand the end.", alt: ["I did not understand the end."], why: "Après didn't, le verbe revient à sa forme de base." }
  ],
  qcm: [
   { q: "Au téléphone, comment dis-tu qui tu es ?", a: "Hello, this is Alex.", w: ["Hello, here is Alex.", "Hello, me is Alex."], why: "Au téléphone, on se présente avec this is." },
   { q: "Que veut dire « Hold on » au téléphone ?", a: "Ne quittez pas", w: ["Raccrochez vite", "Parlez plus fort"], why: "Hold on = patienter en ligne. Raccrocher = hang up." },
   { q: "Quelle phrase demande de répéter poliment ?", a: "Could you say that again?", w: ["Did you hear that again?", "Do you repeat that often?"], why: "Could you + verbe est une demande polie. Say that again = redire." }
  ],
  listen: {
   title: "Un message pour Julia",
   lines: [["A", "Hello, City Dental Clinic. How can I help you?"], ["B", "Hello, this is Mark Bailey. Could I speak to Julia, please?"], ["A", "I'm afraid she's out at the moment. Sorry, how do you spell your surname?"], ["B", "B-A-I-L-E-Y. Could you ask her to call me back after four?"], ["A", "After four. And what's your number, please?"], ["B", "It's oh seven seven, double three, five one eight."], ["A", "Thank you, Mr Bailey. I'll give her the message."]],
   fr: ["Bonjour, clinique dentaire City. Que puis-je faire pour vous ?", "Bonjour, ici Mark Bailey. Pourrais-je parler à Julia, s'il vous plaît ?", "Malheureusement, elle est sortie pour le moment. Pardon, comment s'écrit votre nom de famille ?", "B-A-I-L-E-Y. Pourriez-vous lui demander de me rappeler après quatre heures ?", "Après quatre heures. Et quel est votre numéro, s'il vous plaît ?", "C'est le zéro sept sept, trois trois, cinq un huit.", "Merci, monsieur Bailey. Je lui transmettrai le message."],
   q: [{ q: "Pourquoi Mark ne peut-il pas parler à Julia ?", a: "Elle est sortie", w: ["Elle est malade", "Elle est en ligne"], why: "She's out at the moment = elle est sortie." }, { q: "Quand Julia doit-elle rappeler ?", a: "Après quatre heures", w: ["Avant quatre heures", "Demain matin"], why: "After four = après quatre heures." }, { q: "Que veut dire « double three » dans un numéro ?", a: "33", w: ["23", "32"], why: "Double + chiffre = le chiffre répété deux fois." }]
  },
  write: { q: "Laisse un message vocal : dis qui tu es, pourquoi tu appelles, et demande qu'on te rappelle.", min: 18, must: [["this is"], ["i am calling", "i call", "calling"], ["call me", "ring me", "phone me"]], tips: ["Hello, this is...", "I'm calling about...", "Could you call me back...?"], model: "Hello, this is Alex. I'm calling about the flat in Bridge Street. Could you call me back this evening, please? Thank you.", modelFr: "Bonjour, c'est Alex. J'appelle au sujet de l'appartement de Bridge Street. Pourriez-vous me rappeler ce soir, s'il vous plaît ? Merci." },
  free: [
   { q: "What do you say when you don't understand?", fr: "Que dis-tu quand tu ne comprends pas ?", must: [["could you", "can you", "sorry", "i do not understand"]], model: "I say: sorry, could you repeat that more slowly, please?", modelFr: "Je dis : pardon, pourriez-vous répéter plus lentement, s'il vous plaît ?" },
   { q: "Do you prefer calling people or sending messages?", fr: "Préfères-tu appeler les gens ou envoyer des messages ?", must: [["i prefer", "i like"], ["call", "messag", "text"]], model: "I prefer sending messages because I have time to think.", modelFr: "Je préfère envoyer des messages parce que j'ai le temps de réfléchir." }
  ]
 }
 ]
});
