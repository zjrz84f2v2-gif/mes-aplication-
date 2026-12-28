LU.levels.push({
 id: 8, title: "Vocabulaire professionnel", goal: "Parler de ton entreprise, de tes missions et réussir un entretien", cefr: "B1",
 lessons: [
 {
  id: "8-1", title: "L'entreprise et les métiers", skill: "voc", notion: "Dire son métier et son service",
  rule: {
   text: "En anglais, un métier a toujours besoin de a ou an : I'm a driver. Ensuite, un petit mot change tout : on travaille for une entreprise, in un service, as un métier.",
   points: ["I'm an apprentice. = Je suis en apprentissage.", "work for a company = travailler pour une entreprise", "work in + service : in the sales department", "work as + a + métier : as a cook"],
   ex: [["She is a nurse.", "Elle est infirmière."], ["I work for a small company.", "Je travaille pour une petite entreprise."], ["He works in the marketing department.", "Il travaille au service marketing."]],
   trap: "En français, on dit « je suis technicien » sans article. En anglais, I am technician est faux : dis I am a technician."
  },
  words: [
   ["factory", "usine", "🏭", "The factory opens at six.", "L'usine ouvre à six heures."],
   ["head office", "siège social", "🏢", "The head office has ten floors.", "Le siège social a dix étages."],
   ["employee", "salarié / employé", "", "Each employee has a badge.", "Chaque salarié a un badge."],
   ["engineer", "ingénieur", "", "The engineer draws a new model.", "L'ingénieur dessine un nouveau modèle."],
   ["warehouse", "entrepôt", "📦", "The warehouse is cold in winter.", "L'entrepôt est froid en hiver."],
   ["shift", "poste / équipe (horaires)", "🕑", "My shift ends at two.", "Mon poste finit à quatorze heures."],
   ["to hire", "embaucher", "", "They hire students in summer.", "Ils embauchent des étudiants en été."],
   ["customer", "client", "", "The customer is waiting outside.", "Le client attend dehors."],
   ["department", "service (d'entreprise)", "", "Which department are you in?", "Tu es dans quel service ?"]
  ],
  sents: [
   { en: "My sister is an accountant.", fr: "Ma sœur est comptable.", alt: ["My sister works as an accountant."], altFr: ["Ma sœur travaille comme comptable.", "Ma sœur est experte-comptable.", "Ma soeur est comptable."], gap: ["an", "a", "one"], why: "Un métier prend toujours un article. Devant une voyelle, a devient an." },
   { en: "They make spare parts for bicycles.", fr: "Ils fabriquent des pièces détachées pour vélos.", alt: ["They make spare parts for bikes.", "They manufacture spare parts for bicycles.", "They produce spare parts for bicycles."], altFr: ["Elles fabriquent des pièces détachées pour vélos.", "Ils font des pièces détachées pour les vélos.", "Ils produisent des pièces détachées pour vélos.", "Ils fabriquent des pièces de rechange pour vélos."], gap: ["make", "makes", "making"], why: "Avec they, le verbe au présent ne prend pas de -s." },
   { en: "Who is in charge of sales?", fr: "Qui est responsable des ventes ?", alt: ["Who is responsible for sales?"], altFr: ["Qui s'occupe des ventes ?", "Qui est chargé des ventes ?", "Qui est en charge des ventes ?"], gap: ["of", "for", "from"], why: "L'expression complète est in charge of. Avec responsible, ce serait for." },
   { en: "The company employs two hundred people.", fr: "L'entreprise emploie deux cents personnes.", alt: ["The company has two hundred employees."], altFr: ["L'entreprise emploie 200 personnes.", "La société emploie deux cents personnes."], gap: ["hundred", "hundreds", "hundredth"], why: "Après un nombre précis (two), hundred reste sans -s : two hundred people." },
   { en: "He works as a lab technician.", fr: "Il travaille en tant que technicien de laboratoire.", alt: ["He works as a laboratory technician."], altFr: ["Il travaille comme technicien de laboratoire.", "Il est technicien de laboratoire.", "Il travaille comme technicien de labo."], gap: ["as", "like", "how"], why: "« En tant que » + métier = as. Like voudrait dire qu'il ressemble à un technicien sans l'être." },
   { en: "Our head office is in Lyon.", fr: "Notre siège social est à Lyon.", alt: ["Our headquarters are in Lyon.", "Our headquarters is in Lyon."], altFr: ["Notre siège se trouve à Lyon.", "Notre siège est à Lyon."], gap: ["head", "chief", "top"], why: "Le siège social se dit head office : « le bureau-tête »." },
   { en: "Twenty people work in the warehouse.", fr: "Vingt personnes travaillent dans l'entrepôt.", alt: ["There are twenty people working in the warehouse."], altFr: ["Vingt personnes travaillent à l'entrepôt.", "Il y a vingt personnes qui travaillent dans l'entrepôt."], gap: ["work", "works", "working"], why: "People est un pluriel en anglais : they work, sans -s." },
   { en: "The company was founded in 1998.", fr: "L'entreprise a été fondée en 1998.", alt: ["The company was created in 1998.", "The company was set up in 1998."], altFr: ["L'entreprise a été créée en 1998.", "La société a été fondée en 1998."], gap: ["was", "has", "is"], why: "Une date passée demande was. On dit was founded = a été fondée." }
  ],
  fix: [
   { bad: "I am apprentice in a bakery.", good: "I am an apprentice in a bakery.", alt: [], why: "Devant un métier ou un statut, il faut a ou an." },
   { bad: "The staff is made up of thirty peoples.", good: "The staff is made up of thirty people.", alt: ["There are thirty people on the staff."], why: "People est déjà le pluriel de person : pas de -s." },
   { bad: "She works like a secretary in a school.", good: "She works as a secretary in a school.", alt: ["She is a secretary in a school."], why: "Pour un vrai métier, on dit as. Like sert à comparer." }
  ],
  qcm: [
   { q: "Que veut dire « He is on the night shift » ?", a: "Il travaille de nuit", w: ["Il dort très mal", "Il change de service"], why: "Shift = une équipe avec ses horaires. Night shift = équipe de nuit." },
   { q: "Complète : « I work ___ a transport company. »", a: "for", w: ["of", "as"], why: "Travailler pour une entreprise = work for." },
   { q: "Comment dit-on « embaucher » ?", a: "to hire", w: ["to fire", "to tire"], why: "Hire = embaucher. Attention : fire = licencier, une seule lettre de différence !" }
  ],
  listen: {
   title: "Au salon des métiers",
   lines: [["A", "Good morning. So, what does your company do?"], ["B", "We make furniture for schools: desks, chairs and cupboards."], ["A", "Interesting. How many people work there?"], ["B", "About eighty. Fifty of them work in the workshop."], ["A", "And what is your job?"], ["B", "I'm a designer. I draw the new models, and I test them with real pupils."]],
   fr: ["Bonjour. Alors, que fait votre entreprise ?", "Nous fabriquons des meubles pour les écoles : des bureaux, des chaises et des armoires.", "Intéressant. Combien de personnes y travaillent ?", "Environ quatre-vingts. Cinquante d'entre elles travaillent à l'atelier.", "Et quel est votre métier ?", "Je suis designer. Je dessine les nouveaux modèles, et je les teste avec de vrais élèves."],
   q: [{ q: "Que fabrique l'entreprise ?", a: "Des meubles d'école", w: ["Des jouets en bois", "Des livres scolaires"], why: "Furniture for schools = des meubles pour les écoles." }, { q: "Combien de personnes travaillent à l'atelier ?", a: "50", w: ["80", "15"], why: "Il y a 80 personnes en tout, et fifty of them (50) à l'atelier." }, { q: "Avec qui le designer teste-t-il ses modèles ?", a: "Des élèves", w: ["Des professeurs", "Des clients"], why: "Pupils = élèves." }]
  },
  write: { q: "Présente une entreprise imaginaire : ce qu'elle fait, où elle est, combien de personnes y travaillent.", min: 20, must: [["company", "factory"], ["make", "produce", "sell", "manufacture"], ["people", "employees", "staff"]], tips: ["The company makes...", "It is in...", "... people work there."], model: "Bluewave is a small company near Bristol. It makes sports bags from old sails. Thirty-five people work there, and the customers live all over Europe.", modelFr: "Bluewave est une petite entreprise près de Bristol. Elle fabrique des sacs de sport à partir de vieilles voiles. Trente-cinq personnes y travaillent, et les clients habitent partout en Europe." },
  free: [
   { q: "What sort of company do you work for?", fr: "Pour quelle sorte d'entreprise travailles-tu ?", must: [["i work", "it is", "my company"]], model: "I work for a large company that makes health products.", modelFr: "Je travaille pour une grande entreprise qui fabrique des produits de santé." },
   { q: "Would you like to work at night? Why or why not?", fr: "Aimerais-tu travailler la nuit ? Pourquoi ?", must: [["i would"], ["because"]], model: "No, I wouldn't, because I need regular sleep.", modelFr: "Non, parce que j'ai besoin d'un sommeil régulier." }
  ]
 },
 {
  id: "8-2", title: "Réunions et e-mails", skill: "voc", notion: "Les formules d'e-mail et de réunion",
  rule: {
   text: "Un e-mail professionnel suit toujours le même chemin : salutation, raison, demande, formule de fin. Apprends les formules par cœur, elles servent partout. Pour les rendez-vous, choisis bien ton petit mot : on, at ou in.",
   points: ["Dear Ms Reed, / Hello Sam, = pour commencer", "I am writing to... = je vous écris pour...", "Please find attached... = veuillez trouver ci-joint...", "Best regards, = cordialement", "on Monday, at 3 p.m., in March"],
   ex: [["I am writing to ask a question.", "Je vous écris pour poser une question."], ["The meeting is on Thursday at 2 p.m.", "La réunion est jeudi à 14 h."], ["Best regards, Lee", "Cordialement, Lee"]],
   trap: "I look forward to est suivi de -ing : I look forward to meeting you. Ici, to ne fonctionne pas comme dans I want to meet."
  },
  words: [
   ["meeting", "réunion", "👥", "The meeting lasted an hour.", "La réunion a duré une heure."],
   ["agenda", "ordre du jour", "📋", "The first point on the agenda is the budget.", "Le premier point à l'ordre du jour est le budget."],
   ["diary", "agenda (carnet)", "📅", "I'll check my diary.", "Je vérifie mon agenda."],
   ["attachment", "pièce jointe", "📎", "I can't open the attachment.", "Je n'arrive pas à ouvrir la pièce jointe."],
   ["to reply", "répondre", "", "He didn't reply to my email.", "Il n'a pas répondu à mon e-mail."],
   ["to postpone", "reporter / repousser", "", "They want to postpone the visit.", "Ils veulent reporter la visite."],
   ["deadline", "date limite", "⏰", "The deadline is next Friday.", "La date limite est vendredi prochain."],
   ["available", "disponible", "", "Is the big room available?", "La grande salle est-elle disponible ?"]
  ],
  sents: [
   { en: "The meeting starts at nine o'clock.", fr: "La réunion commence à neuf heures.", alt: ["The meeting begins at nine o'clock.", "The meeting starts at nine.", "The meeting is at nine o'clock."], altFr: ["La réunion débute à neuf heures.", "La réunion commence à 9 heures."], gap: ["at", "on", "in"], why: "Une heure précise s'annonce avec at. On sert pour les jours, in pour les mois." },
   { en: "Let me know if you are free.", fr: "Dis-moi si tu es libre.", alt: ["Tell me if you are free.", "Let me know if you are available."], altFr: ["Dites-moi si vous êtes libre.", "Fais-moi savoir si tu es libre.", "Faites-moi savoir si vous êtes disponible.", "Dis-moi si tu es disponible."], gap: ["know", "to know", "knowing"], why: "Après let me, le verbe vient sans to : let me know." },
   { en: "She is on holiday until Monday.", fr: "Elle est en vacances jusqu'à lundi.", alt: ["She is on vacation until Monday.", "She is on leave until Monday."], altFr: ["Elle est en vacances jusque lundi.", "Elle est en congés jusqu'à lundi.", "Elle est en congé jusqu'à lundi."], gap: ["on", "in", "at"], why: "« En vacances » se dit on holiday." },
   { en: "Please find attached the report.", fr: "Veuillez trouver le rapport ci-joint.", alt: ["Please find the report attached.", "The report is attached.", "I have attached the report."], altFr: ["Veuillez trouver ci-joint le rapport.", "Vous trouverez le rapport en pièce jointe.", "Vous trouverez ci-joint le rapport."], gap: ["attached", "attach", "attaching"], why: "Attached = joint. C'est une formule figée, à apprendre en bloc." },
   { en: "I am writing to confirm our appointment.", fr: "Je vous écris pour confirmer notre rendez-vous.", alt: ["I'm writing in order to confirm our appointment."], altFr: ["J'écris pour confirmer notre rendez-vous.", "Je t'écris pour confirmer notre rendez-vous."], gap: ["to confirm", "for confirm", "confirm"], why: "Le but se dit avec to + verbe. « Pour + verbe » ne se traduit jamais par for + verbe." },
   { en: "Everyone agrees with the new schedule.", fr: "Tout le monde est d'accord avec le nouveau planning.", alt: ["Everybody agrees with the new schedule.", "Everyone agrees with the new timetable."], altFr: ["Tout le monde est d'accord avec le nouvel emploi du temps.", "Tout le monde est d'accord avec les nouveaux horaires."], gap: ["agrees", "is agree", "agree"], why: "Agree est un verbe, on ne met pas be devant. Everyone compte comme he/she : -s." },
   { en: "Could we postpone the call until Friday?", fr: "Pourrait-on reporter l'appel à vendredi ?", alt: ["Could we put off the call until Friday?", "Can we postpone the call until Friday?", "Could we postpone the call to Friday?"], altFr: ["Pourrions-nous reporter l'appel à vendredi ?", "Est-ce qu'on pourrait repousser l'appel à vendredi ?", "Peut-on reporter l'appel à vendredi ?"], gap: ["until", "since", "during"], why: "On repousse jusqu'à une date : until. Since = depuis, during = pendant." },
   { en: "I look forward to hearing from you.", fr: "Dans l'attente de votre réponse.", alt: ["I'm looking forward to hearing from you."], altFr: ["J'attends votre réponse avec impatience.", "J'ai hâte d'avoir de vos nouvelles.", "Au plaisir de vous lire.", "Dans l'attente de vous lire."], gap: ["hearing", "hear", "heard"], why: "Après look forward to, le verbe prend toujours -ing." }
  ],
  fix: [
   { bad: "I am agree with your idea.", good: "I agree with your idea.", alt: [], why: "« Être d'accord » = un seul verbe, agree. Pas de am." },
   { bad: "I look forward to meet you.", good: "I look forward to meeting you.", alt: ["I'm looking forward to meeting you."], why: "Look forward to est suivi de -ing." },
   { bad: "We have a meeting the Tuesday.", good: "We have a meeting on Tuesday.", alt: ["We have a meeting on Tuesdays.", "We have a meeting this Tuesday."], why: "Un jour s'annonce avec on, sans the." }
  ],
  qcm: [
   { q: "Dans une réunion, que veut dire « the agenda » ?", a: "L'ordre du jour", w: ["Le carnet de rendez-vous", "Le compte rendu"], why: "Faux ami ! Agenda = ordre du jour. Le carnet se dit diary." },
   { q: "Quelle formule termine un e-mail professionnel ?", a: "Best regards,", w: ["Dear Mr Hall,", "Lots of kisses,"], why: "Best regards = cordialement. Dear sert à commencer." },
   { q: "Complète : « The deadline is ___ April. »", a: "in", w: ["on", "at"], why: "Un mois sans jour précis prend in. Avec un jour : on 4 April." }
  ],
  listen: {
   title: "Changer l'heure d'une réunion",
   lines: [["A", "Hi Grace, are you available on Wednesday morning?"], ["B", "Let me check my diary. No, sorry, I'm visiting a customer."], ["A", "What about Thursday at eleven?"], ["B", "Thursday is perfect. Which room?"], ["A", "Room twelve, on the second floor. Can you send the agenda to everyone?"], ["B", "Sure, I'll email it this afternoon."]],
   fr: ["Salut Grace, tu es disponible mercredi matin ?", "Je regarde mon agenda. Non, désolée, je rends visite à un client.", "Et jeudi à onze heures ?", "Jeudi, c'est parfait. Quelle salle ?", "Salle douze, au deuxième étage. Tu peux envoyer l'ordre du jour à tout le monde ?", "Bien sûr, je l'envoie par e-mail cet après-midi."],
   q: [{ q: "Pourquoi mercredi ne convient-il pas ?", a: "Grace voit un client", w: ["Grace est en congé", "La salle est prise"], why: "I'm visiting a customer = je rends visite à un client." }, { q: "Quand aura lieu la réunion ?", a: "Jeudi à 11 h", w: ["Jeudi à 12 h", "Mardi à 11 h"], why: "Thursday at eleven. Douze (twelve), c'est le numéro de la salle." }, { q: "Que doit envoyer Grace ?", a: "L'ordre du jour", w: ["Le plan d'accès", "La facture"], why: "The agenda = l'ordre du jour." }]
  },
  write: { q: "Écris un court e-mail pour demander de déplacer une réunion. Mets une salutation, la raison, une nouvelle date et une formule de fin.", min: 28, must: [["dear", "hello", "hi"], ["i am writing", "could we", "can we", "would it be possible"], ["on monday", "on tuesday", "on wednesday", "on thursday", "on friday", "at"], ["regards", "sincerely"]], tips: ["Dear...", "I am writing to...", "Could we...?", "Best regards,"], model: "Dear Ms Carter, I am writing about our meeting on Tuesday. I have a medical appointment that day. Could we meet on Thursday at 10 a.m. instead? I look forward to your reply. Best regards, Alex", modelFr: "Madame Carter, je vous écris au sujet de notre réunion de mardi. J'ai un rendez-vous médical ce jour-là. Pourrions-nous plutôt nous voir jeudi à 10 h ? Dans l'attente de votre réponse. Cordialement, Alex" },
  free: [
   { q: "When are you available for a meeting?", fr: "Quand es-tu disponible pour une réunion ?", must: [["i am", "i can", "i will be"], ["on", "at", "in the", "tomorrow", "after"]], model: "I'm available on Friday morning, after ten.", modelFr: "Je suis disponible vendredi matin, après dix heures." },
   { q: "What makes a good meeting?", fr: "Qu'est-ce qui fait une bonne réunion ?", must: [["a good meeting", "it is", "it has", "people"]], model: "A good meeting is short, and everyone can speak.", modelFr: "Une bonne réunion est courte, et tout le monde peut parler." }
  ]
 },
 {
  id: "8-3", title: "Mes missions, mes compétences", skill: "gram", notion: "Préposition + verbe en -ing",
  rule: {
   text: "Pour décrire tes missions, tu utilises souvent un petit mot : for, of, at, with. Après ce petit mot, le verbe prend toujours -ing. C'est une règle sans exception, très rentable à l'oral.",
   points: ["responsible for + -ing = responsable de", "in charge of + -ing = chargé(e) de", "good at + -ing = doué(e) pour", "used to + -ing = habitué(e) à (avec be devant)", "I can / I know how to + verbe = je sais faire"],
   ex: [["I'm responsible for cleaning the office.", "Je suis responsable du nettoyage du bureau."], ["Are you good at drawing?", "Tu es doué en dessin ?"], ["I know how to cook.", "Je sais cuisiner."]],
   trap: "« Je sais nager » ne se dit pas I know swim. Dis I can swim ou I know how to swim."
  },
  words: [
   ["skill", "compétence", "", "Patience is a useful skill.", "La patience est une compétence utile."],
   ["task", "tâche", "📝", "This task takes two days.", "Cette tâche prend deux jours."],
   ["to train", "former", "", "We train ten people a year.", "Nous formons dix personnes par an."],
   ["to handle", "gérer / s'occuper de", "", "He can handle difficult clients.", "Il sait gérer les clients difficiles."],
   ["spreadsheet", "tableur / feuille de calcul", "📊", "The spreadsheet has six columns.", "Le tableur a six colonnes."],
   ["teamwork", "travail d'équipe", "🤝", "Teamwork makes the job easier.", "Le travail d'équipe facilite le travail."],
   ["reliable", "fiable", "", "Our driver is very reliable.", "Notre chauffeur est très fiable."],
   ["to repair", "réparer", "🔧", "Who can repair the coffee machine?", "Qui peut réparer la machine à café ?"],
   ["newcomer", "nouvel arrivant", "", "Each newcomer gets a tour.", "Chaque nouvel arrivant a droit à une visite."]
  ],
  sents: [
   { en: "I can use a spreadsheet.", fr: "Je sais utiliser un tableur.", alt: ["I know how to use a spreadsheet.", "I am able to use a spreadsheet."], altFr: ["Je peux utiliser un tableur.", "Je sais me servir d'un tableur.", "Je sais utiliser une feuille de calcul."], gap: ["use", "to use", "using"], why: "Can est suivi du verbe seul. Il traduit aussi « savoir faire »." },
   { en: "She is good at solving problems.", fr: "Elle est douée pour résoudre des problèmes.", alt: ["She is good at problem-solving."], altFr: ["Elle est douée pour résoudre les problèmes.", "Elle sait bien résoudre les problèmes.", "Elle est bonne pour résoudre les problèmes."], gap: ["at", "in", "for"], why: "Une aptitude se dit good at. Good for voudrait dire « bon pour (la santé) »." },
   { en: "I know how to repair a bike.", fr: "Je sais réparer un vélo.", alt: ["I can repair a bike.", "I know how to fix a bike.", "I can fix a bike."], altFr: ["Je sais réparer une bicyclette.", "Je sais comment on répare un vélo.", "Je sais comment réparer un vélo."], gap: ["how to", "to", "how"], why: "« Savoir faire » se dit know how to + verbe : les deux mots sont obligatoires." },
   { en: "I am responsible for checking deliveries.", fr: "Je suis responsable du contrôle des livraisons.", alt: ["I am in charge of checking deliveries."], altFr: ["Je suis chargé de contrôler les livraisons.", "Je suis chargée de contrôler les livraisons.", "Je suis responsable de la vérification des livraisons.", "Je m'occupe de vérifier les livraisons."], gap: ["checking", "check", "to check"], why: "Après for, le verbe prend -ing." },
   { en: "He is in charge of training newcomers.", fr: "Il est chargé de former les nouveaux.", alt: ["He is responsible for training newcomers.", "He is in charge of training new employees."], altFr: ["Il est chargé de la formation des nouveaux.", "Il s'occupe de former les nouveaux arrivants.", "Il est responsable de la formation des nouveaux arrivants."], gap: ["training", "train", "to train"], why: "Of est un petit mot de liaison : le verbe qui suit prend -ing." },
   { en: "We deal with customer complaints every day.", fr: "Nous gérons les réclamations des clients tous les jours.", alt: ["We handle customer complaints every day.", "Every day, we deal with customer complaints."], altFr: ["On gère les réclamations des clients tous les jours.", "Nous traitons les réclamations des clients chaque jour.", "Nous nous occupons des plaintes des clients tous les jours."], gap: ["with", "of", "about"], why: "« S'occuper de, traiter » = deal with." },
   { en: "My job involves lifting heavy boxes.", fr: "Mon travail implique de soulever des cartons lourds.", alt: ["My work involves lifting heavy boxes."], altFr: ["Dans mon travail, je dois soulever des cartons lourds.", "Mon travail consiste à soulever des cartons lourds.", "Mon travail implique de soulever de lourdes caisses."], gap: ["lifting", "to lift", "lift"], why: "Involve est suivi d'un verbe en -ing, jamais de to + verbe." },
   { en: "He is used to working at night.", fr: "Il est habitué à travailler la nuit.", alt: ["He is used to working nights."], altFr: ["Il a l'habitude de travailler la nuit.", "Il est habitué à travailler de nuit."], gap: ["working", "work", "worked"], why: "Be used to = être habitué à. Il est suivi de -ing." }
  ],
  fix: [
   { bad: "She is responsible of the stock.", good: "She is responsible for the stock.", alt: ["She is in charge of the stock."], why: "Responsible va avec for. C'est in charge qui va avec of." },
   { bad: "Thank you for help me.", good: "Thank you for helping me.", alt: ["Thank you for your help.", "Thanks for helping me."], why: "Après for, le verbe prend -ing." },
   { bad: "I know drive a van.", good: "I know how to drive a van.", alt: ["I can drive a van."], why: "« Savoir faire » = know how to, ou simplement can." }
  ],
  qcm: [
   { q: "Complète : « I'm not very good at ___. »", a: "singing", w: ["sing", "to sing"], why: "At est suivi d'un verbe en -ing." },
   { q: "Comment décris-tu quelqu'un sur qui on peut compter ?", a: "reliable", w: ["terrible", "available"], why: "Reliable = fiable. Available = disponible." },
   { q: "Que veut dire « I'm used to noise » ?", a: "J'ai l'habitude du bruit", w: ["J'utilise du bruit", "Je faisais du bruit"], why: "Be used to = être habitué à. Rien à voir avec to use (utiliser)." }
  ],
  listen: {
   title: "Une journée au magasin de vélos",
   lines: [["A", "So, Zoe, what are you responsible for in the shop?"], ["B", "I'm responsible for repairing bikes and ordering tyres."], ["A", "Do you talk to customers too?"], ["B", "Yes, and at first I was terrible at it. I was too shy."], ["A", "And now?"], ["B", "Now I'm used to it. I even train the new staff!"]],
   fr: ["Alors, Zoe, de quoi es-tu responsable au magasin ?", "Je suis responsable de la réparation des vélos et des commandes de pneus.", "Tu parles aussi aux clients ?", "Oui, et au début j'étais très mauvaise. J'étais trop timide.", "Et maintenant ?", "Maintenant, j'ai l'habitude. Je forme même les nouveaux !"],
   q: [{ q: "Que commande Zoe ?", a: "Des pneus", w: ["Des vélos", "Des outils"], why: "Ordering tyres = commander des pneus." }, { q: "Pourquoi Zoe avait-elle du mal avec les clients ?", a: "Elle était timide", w: ["Elle était fatiguée", "Elle était impolie"], why: "I was too shy = j'étais trop timide." }, { q: "Que fait-elle de nouveau maintenant ?", a: "Elle forme les nouveaux", w: ["Elle dirige le magasin", "Elle vend sur Internet"], why: "I even train the new staff = je forme même les nouveaux." }]
  },
  write: { q: "Décris un travail ou un stage : deux missions et une compétence. Utilise au moins une forme en -ing.", min: 20, must: [["responsible for", "in charge of", "my job involves", "i deal with"], ["good at", "i can", "i know how to"]], tips: ["I'm responsible for ...ing", "I'm good at ...ing", "I know how to..."], model: "In the kitchen, I'm responsible for preparing vegetables and cleaning the fridge. I'm good at organising my time, and I know how to work under pressure.", modelFr: "En cuisine, je suis responsable de la préparation des légumes et du nettoyage du frigo. Je sais bien organiser mon temps, et je sais travailler sous pression." },
  free: [
   { q: "What are you good at?", fr: "Quels sont tes talents ?", must: [["i am good at", "i am quite good at", "i am very good at", "i can"]], model: "I'm good at explaining things to other people.", modelFr: "Je suis à l'aise pour expliquer les choses aux autres." },
   { q: "What task do you dislike at work?", fr: "Quelle tâche n'aimes-tu pas au travail ?", must: [["i do not like", "i hate", "i dislike"]], model: "I don't like answering the phone when I'm busy.", modelFr: "Je n'aime pas répondre au téléphone quand j'ai beaucoup de travail." }
  ]
 },
 {
  id: "8-4", title: "Candidature et entretien", skill: "conj", notion: "For et since : parler de son parcours",
  rule: {
   text: "Pour une situation commencée dans le passé et encore vraie, le français utilise le présent : « je travaille ici depuis deux ans ». L'anglais utilise have + 3e forme : I have worked here for two years. Ensuite, choisis for (une durée) ou since (un point de départ).",
   points: ["for + durée : for three months", "since + début : since January", "How long have you...? = Depuis combien de temps... ?", "Une action finie avec une date reste au passé simple : I left in May."],
   ex: [["I have known him for ten years.", "Je le connais depuis dix ans."], ["We have had this car since 2020.", "Nous avons cette voiture depuis 2020."], ["How long have you been here?", "Depuis combien de temps es-tu ici ?"]],
   trap: "I work here since two years cumule deux erreurs. Il faut have worked, et for devant une durée."
  },
  words: [
   ["CV", "CV", "📄", "Her CV is only one page long.", "Son CV fait une seule page."],
   ["cover letter", "lettre de motivation", "✉️", "A good cover letter is short.", "Une bonne lettre de motivation est courte."],
   ["job interview", "entretien d'embauche", "", "My job interview lasted forty minutes.", "Mon entretien d'embauche a duré quarante minutes."],
   ["to apply for", "postuler à / poser sa candidature pour", "", "Fifty people want to apply for the post.", "Cinquante personnes veulent postuler."],
   ["strength", "point fort / qualité", "💪", "Curiosity is a real strength.", "La curiosité est un vrai point fort."],
   ["weakness", "point faible / défaut", "", "Everybody has a weakness.", "Tout le monde a un point faible."],
   ["experience", "expérience", "", "No experience is necessary.", "Aucune expérience n'est nécessaire."],
   ["salary", "salaire", "💰", "The salary depends on your age.", "Le salaire dépend de ton âge."],
   ["degree", "diplôme (du supérieur)", "🎓", "He has a degree in history.", "Il a un diplôme d'histoire."]
  ],
  sents: [
   { en: "I am applying for this position.", fr: "Je postule à ce poste.", alt: ["I'm applying for this job.", "I am applying for this post."], altFr: ["Je pose ma candidature pour ce poste.", "Je postule pour ce poste.", "Je suis candidat à ce poste.", "Je suis candidate à ce poste."], gap: ["for", "on", "at"], why: "On postule « pour » un poste : apply for." },
   { en: "My main strength is my patience.", fr: "Mon principal point fort est ma patience.", alt: ["My greatest strength is my patience.", "Patience is my main strength."], altFr: ["Ma principale qualité est ma patience.", "Mon point fort principal est ma patience.", "Mon principal atout est ma patience."], gap: ["strength", "strong", "strongly"], why: "Après my, il faut un nom : strength. Strong est un adjectif (fort)." },
   { en: "I learn quickly and I work hard.", fr: "J'apprends vite et je travaille dur.", alt: ["I learn fast and I work hard.", "I'm a quick learner and I work hard."], altFr: ["J'apprends rapidement et je travaille dur.", "J'apprends vite et je travaille beaucoup."], gap: ["hard", "hardly", "hardy"], why: "« Dur » après un verbe = hard. Piège : hardly veut dire « à peine » !" },
   { en: "I would like to improve my skills.", fr: "J'aimerais améliorer mes compétences.", alt: ["I'd love to improve my skills."], altFr: ["Je voudrais améliorer mes compétences.", "Je souhaite améliorer mes compétences.", "Je souhaiterais améliorer mes compétences."], gap: ["to improve", "improve", "improving"], why: "Would like est suivi de to + verbe." },
   { en: "I have worked here for two years.", fr: "Je travaille ici depuis deux ans.", alt: ["I have been working here for two years."], altFr: ["Ça fait deux ans que je travaille ici.", "Cela fait deux ans que je travaille ici."], gap: ["for", "since", "ago"], why: "Two years est une durée : for. Since demande un point de départ." },
   { en: "She has lived in Leeds since 2019.", fr: "Elle habite à Leeds depuis 2019.", alt: ["She has been living in Leeds since 2019."], altFr: ["Elle vit à Leeds depuis 2019.", "Depuis 2019, elle habite à Leeds."], gap: ["since", "for", "during"], why: "2019 est un point de départ : since." },
   { en: "How long have you studied English?", fr: "Depuis combien de temps étudies-tu l'anglais ?", alt: ["How long have you been studying English?", "How long have you learned English?", "How long have you been learning English?"], altFr: ["Depuis combien de temps apprends-tu l'anglais ?", "Tu étudies l'anglais depuis combien de temps ?", "Depuis combien de temps étudiez-vous l'anglais ?"], gap: ["have", "do", "are"], why: "« Depuis combien de temps » = How long have you + 3e forme." },
   { en: "He left his last job in June.", fr: "Il a quitté son dernier emploi en juin.", alt: ["He quit his last job in June.", "He left his previous job in June."], altFr: ["Il a quitté son dernier travail en juin.", "Il a quitté son dernier poste en juin.", "Il a quitté son précédent emploi en juin."], gap: ["left", "has left", "leaved"], why: "In June date une action finie : passé simple. Leave est irrégulier : left." }
  ],
  fix: [
   { bad: "I have worked there since six months.", good: "I have worked there for six months.", alt: ["I have been working there for six months."], why: "Six months est une durée : on dit for." },
   { bad: "We are here since Monday.", good: "We have been here since Monday.", alt: [], why: "La situation a commencé lundi et continue : have been, pas are." },
   { bad: "I finished my formation in March.", good: "I finished my training in March.", alt: ["I finished my training course in March.", "I finished my course in March."], why: "Formation est un faux ami. Une formation professionnelle = training ou training course." }
  ],
  qcm: [
   { q: "Complète : « I have had this phone ___ Christmas. »", a: "since", w: ["for", "during"], why: "Christmas est le point de départ : since." },
   { q: "Le recruteur demande : « What is your main weakness? » De quoi parle-t-il ?", a: "Ton point faible", w: ["Ta semaine type", "Ton point fort"], why: "Weakness vient de weak (faible). Ne confonds pas avec week (semaine)." },
   { q: "« Je connais Emma depuis cinq ans. »", a: "I have known Emma for five years.", w: ["I know Emma since five years.", "I am knowing Emma for five years."], why: "Situation encore vraie : have known. Durée : for." }
  ],
  listen: {
   title: "Un entretien dans un hôtel",
   lines: [["A", "Good afternoon, Liam. Why are you applying for this job?"], ["B", "Because I love meeting people, and I speak three languages."], ["A", "How long have you worked in hotels?"], ["B", "For about a year. I've been a receptionist since last spring."], ["A", "What would you say is your weakness?"], ["B", "Well, I'm not very organised, so I write everything in a notebook."], ["A", "Good answer. We'll contact you by Friday."]],
   fr: ["Bonjour Liam. Pourquoi postulez-vous à cet emploi ?", "Parce que j'adore rencontrer des gens, et je parle trois langues.", "Depuis combien de temps travaillez-vous dans l'hôtellerie ?", "Depuis environ un an. Je suis réceptionniste depuis le printemps dernier.", "Quel est votre point faible, d'après vous ?", "Eh bien, je ne suis pas très organisé, alors je note tout dans un carnet.", "Bonne réponse. Nous vous contacterons d'ici vendredi."],
   q: [{ q: "Depuis quand Liam est-il réceptionniste ?", a: "Le printemps dernier", w: ["L'hiver dernier", "Trois ans"], why: "Since last spring = depuis le printemps dernier." }, { q: "Quelle solution Liam a-t-il trouvée à son défaut ?", a: "Il note tout", w: ["Il arrive en avance", "Il demande de l'aide"], why: "I write everything in a notebook = je note tout dans un carnet." }, { q: "Que va faire le recruteur ?", a: "Le contacter d'ici vendredi", w: ["Le revoir vendredi", "Lui faire visiter l'hôtel"], why: "By Friday = au plus tard vendredi." }]
  },
  write: { q: "Présente-toi pour un entretien : ton parcours avec for ou since, un point fort, et ta motivation.", min: 25, must: [["i have"], ["for", "since"], ["strength", "good at", "i can", "i learn"], ["i would like", "i am applying", "i want"]], tips: ["I have worked / studied ... for / since...", "My main strength is...", "I would like to..."], model: "I have studied industrial processes since September, and I have worked in a factory for one year. My main strength is teamwork. I would like to join your company because I want to learn more.", modelFr: "J'étudie les procédés industriels depuis septembre, et je travaille dans une usine depuis un an. Mon principal point fort est le travail d'équipe. J'aimerais rejoindre votre entreprise parce que je veux en apprendre plus." },
  free: [
   { q: "How long have you lived in your town?", fr: "Depuis combien de temps habites-tu dans ta ville ?", must: [["i have"], ["for", "since"]], model: "I have lived in my town since I was born.", modelFr: "J'habite dans ma ville depuis ma naissance." },
   { q: "What are your strengths and weaknesses?", fr: "Quels sont tes points forts et tes points faibles ?", must: [["i am", "my"], ["but", "weakness"]], model: "I'm curious and reliable, but I sometimes forget small details.", modelFr: "Je suis une personne curieuse et fiable, mais j'oublie parfois de petits détails." }
  ]
 },
 {
  id: "8-5", title: "Comparer au travail", skill: "gram", notion: "Comparatifs et superlatifs",
  rule: {
   text: "Pour comparer, l'anglais regarde la longueur de l'adjectif. Mot court : on ajoute -er, puis than. Mot long : on met more devant. Pour « le plus », c'est the + -est, ou the most.",
   points: ["fast → faster than → the fastest", "expensive → more expensive than → the most expensive", "less + adjectif = moins", "as + adjectif + as = aussi... que", "good → better → the best ; bad → worse → the worst"],
   ex: [["The train is faster than the bus.", "Le train est plus rapide que le bus."], ["This is the cheapest option.", "C'est l'option la moins chère."], ["He is as tall as his father.", "Il est aussi grand que son père."]],
   trap: "Ne cumule pas : more faster est faux. C'est soit -er, soit more, jamais les deux."
  },
  words: [
   ["comfortable", "confortable", "🛋️", "These boots are comfortable.", "Ces bottes sont confortables."],
   ["noisy", "bruyant", "📢", "The street is noisy at noon.", "La rue est bruyante à midi."],
   ["quiet", "calme / silencieux", "🤫", "Sunday mornings are quiet.", "Les dimanches matin sont calmes."],
   ["useful", "utile", "", "That was a useful tip.", "C'était un conseil utile."],
   ["heavy", "lourd", "🏋️", "The door is heavy.", "La porte est lourde."],
   ["tiring", "fatigant", "", "Long drives are tiring.", "Les longs trajets en voiture sont fatigants."],
   ["to compare", "comparer", "⚖️", "Always compare two prices.", "Compare toujours deux prix."],
   ["to commute", "faire le trajet domicile-travail", "", "Many people commute by train.", "Beaucoup de gens vont au travail en train."],
   ["convenient", "pratique", "", "The bus stop is very convenient.", "L'arrêt de bus est très pratique."]
  ],
  sents: [
   { en: "This office is bigger than the old one.", fr: "Ce bureau est plus grand que l'ancien.", alt: ["This office is larger than the old one."], altFr: ["Ce bureau est plus grand que le précédent.", "Ce bureau est plus grand que l'ancien bureau.", "Ce bureau est plus grand que le vieux."], gap: ["bigger", "big", "more big"], why: "Big est court : bigger, avec deux g. Jamais more big." },
   { en: "Your desk is as tidy as mine.", fr: "Ton bureau est aussi bien rangé que le mien.", alt: ["Your desk is just as tidy as mine."], altFr: ["Ton bureau est aussi propre que le mien.", "Votre bureau est aussi bien rangé que le mien.", "Ton bureau est aussi rangé que le mien.", "Ton bureau est aussi ordonné que le mien."], gap: ["tidy", "tidier", "tidiest"], why: "Entre as et as, l'adjectif ne change pas." },
   { en: "She arrives earlier than everyone else.", fr: "Elle arrive plus tôt que tous les autres.", alt: ["She arrives earlier than everybody else."], altFr: ["Elle arrive plus tôt que tout le monde.", "Elle arrive avant tout le monde.", "Elle arrive plus tôt que les autres."], gap: ["than", "that", "as"], why: "« Plus... que » se dit avec than. That sert à autre chose (ce, que)." },
   { en: "This is the worst printer in the office.", fr: "C'est la pire imprimante du bureau.", alt: ["It is the worst printer in the office."], altFr: ["C'est la pire des imprimantes du bureau.", "Cette imprimante est la pire du bureau.", "C'est la plus mauvaise imprimante du bureau."], gap: ["worst", "worse", "baddest"], why: "Bad est irrégulier : worse (pire que), the worst (le pire)." },
   { en: "It is the quietest room in the building.", fr: "C'est la pièce la plus calme du bâtiment.", alt: ["This is the quietest room in the building.", "It is the most quiet room in the building."], altFr: ["C'est la salle la plus calme du bâtiment.", "C'est la pièce la plus silencieuse du bâtiment."], gap: ["the quietest", "quietest", "quieter"], why: "« Le plus » = the + -est. Le mot the est obligatoire." },
   { en: "My new schedule is better for my sleep.", fr: "Mes nouveaux horaires sont meilleurs pour mon sommeil.", alt: ["My new timetable is better for my sleep."], altFr: ["Mon nouveau planning est mieux pour mon sommeil.", "Mon nouvel emploi du temps est meilleur pour mon sommeil.", "Mes nouveaux horaires sont mieux pour mon sommeil."], gap: ["better", "gooder", "more good"], why: "Good est irrégulier : better. Gooder n'existe pas." },
   { en: "The new software is more useful than the old one.", fr: "Le nouveau logiciel est plus utile que l'ancien.", alt: ["The new software is more useful than the previous one."], altFr: ["Le nouveau logiciel est plus utile que le vieux.", "Le nouveau logiciel est plus pratique que l'ancien.", "Le nouveau logiciel est plus utile que le précédent."], gap: ["more", "most", "much"], why: "Useful est un mot long : more useful than. Most sert pour « le plus »." },
   { en: "Working from home is less tiring than commuting.", fr: "Le télétravail est moins fatigant que les trajets.", alt: ["Working from home is less tiring than travelling to work."], altFr: ["Travailler de chez soi est moins fatigant que faire les trajets.", "Travailler à la maison est moins fatigant que de faire la navette.", "Télétravailler est moins fatigant que faire les trajets."], gap: ["less", "least", "little"], why: "« Moins... que » = less... than. Least veut dire « le moins »." }
  ],
  fix: [
   { bad: "My job is more easy than yours.", good: "My job is easier than yours.", alt: [], why: "Easy finit par -y : le y devient i, puis on ajoute -er." },
   { bad: "He is the most fast driver.", good: "He is the fastest driver.", alt: [], why: "Fast est court : the fastest, sans most." },
   { bad: "This chair is as comfortable than that one.", good: "This chair is as comfortable as that one.", alt: ["This chair is more comfortable than that one."], why: "L'égalité se dit as... as. Than va avec more ou -er." }
  ],
  qcm: [
   { q: "Quelle forme est correcte ?", a: "the most interesting job", w: ["the interestingest job", "the most interestingest job"], why: "Interesting est long : the most interesting." },
   { q: "« Paul is not as old as Dan. » Qui est le plus âgé ?", a: "Dan", w: ["Paul", "Ils ont le même âge"], why: "Not as old as = pas aussi vieux que. Paul est donc plus jeune." },
   { q: "Complète : « Today is ___ than yesterday. »", a: "hotter", w: ["hottest", "more hot"], why: "Hot est court : hotter, avec deux t, suivi de than." }
  ],
  listen: {
   title: "Quel fourgon choisir ?",
   lines: [["A", "Which van do you prefer, the white one or the blue one?"], ["B", "The white one is cheaper, but the blue one is newer."], ["A", "True. And the blue one has more space for the boxes."], ["B", "Yes, but it's also the heaviest, so it uses more fuel."], ["A", "Is it more comfortable to drive?"], ["B", "Much more comfortable. For long trips, that's the most important thing."], ["A", "Right. Let's take the blue one, then."]],
   fr: ["Tu préfères quel fourgon, le blanc ou le bleu ?", "Le blanc est moins cher, mais le bleu est plus récent.", "C'est vrai. Et le bleu a plus de place pour les cartons.", "Oui, mais c'est aussi le plus lourd, donc il consomme plus de carburant.", "Il est plus confortable à conduire ?", "Beaucoup plus confortable. Pour les longs trajets, c'est le plus important.", "D'accord. Prenons le bleu, alors."],
   q: [{ q: "Quel est l'avantage du fourgon blanc ?", a: "Il est moins cher", w: ["Il est plus récent", "Il est plus spacieux"], why: "The white one is cheaper = le blanc est moins cher." }, { q: "Quel est le défaut du fourgon bleu ?", a: "Il consomme plus", w: ["Il est inconfortable", "Il est trop petit"], why: "It uses more fuel = il consomme plus de carburant." }, { q: "Quel fourgon choisissent-ils ?", a: "Le bleu", w: ["Le blanc", "Aucun des deux"], why: "Let's take the blue one = prenons le bleu." }]
  },
  write: { q: "Compare deux métiers ou deux lieux de travail. Utilise au moins deux comparaisons et un superlatif.", min: 22, must: [["than"], ["the most", "the best", "the worst", "the least", "the easiest", "the hardest", "the biggest", "the quietest"]], tips: ["... is more ... than ...", "... is quieter than ...", "The best thing is..."], model: "Working in an office is quieter than working in a restaurant, but a restaurant is more fun. Cooks are more tired than office workers. The best thing is the team spirit in the kitchen.", modelFr: "Travailler dans un bureau est plus calme que travailler dans un restaurant, mais un restaurant est plus amusant. Les cuisiniers sont plus fatigués que les employés de bureau. Le mieux, c'est l'esprit d'équipe en cuisine." },
  free: [
   { q: "Is it better to work alone or in a team?", fr: "Vaut-il mieux travailler en solo ou en équipe ?", must: [["better", "easier", "more", "prefer"], ["because", "but", "than"]], model: "It's better to work in a team because you can share ideas.", modelFr: "C'est mieux de travailler en équipe parce qu'on peut partager des idées." },
   { q: "What is the most difficult part of your week?", fr: "Quel est le moment le plus difficile de ta semaine ?", must: [["the most difficult", "the hardest", "the worst", "monday", "it is"]], model: "The most difficult part is Monday morning, because I wake up at five.", modelFr: "Le moment le plus difficile est le lundi matin, parce que je me réveille à cinq heures." }
  ]
 }
 ]
});
