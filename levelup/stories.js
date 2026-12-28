/* Level Up English — 8 mini-films dessinés (window.Stories). A besoin de people.js, scenes.js et people.css.
   Chaque réplique porte un act : a = personnages, p = objets, pre = attente avant de parler (ms), t = suite après la réplique, post = attente ensuite. */
(function () {
'use strict';
const { INK, dk, lt, p, l, el, ci, re } = window.People.art, { G, sha, tx, sky } = window.Scenes.util, O = window.Scenes.prop, H = window.Scenes.held;
const T = (id, title, lvl, world, set, cast, props, beats, q) => ({ id, title, lvl, world, who: Object.keys(cast), set, cast, props, beats: beats.map(b => ({ who: b[0], en: b[1], fr: b[2], act: b[3] || {} })), q: q.map(x => ({ q: x[0], a: x[1], w: x[2], why: x[3] })) });

/* ───── Objets propres aux films ───── */
const X = {
  milk: G(0, 0, 1.250, p('M-8-14L8-14L8 14L-8 14Z', '#FFFFFF') + p('M3-14L8-14L8 14L3 14Z', '#D8DFF5') + p('M-8-14L-3-22L3-22L8-14Z', '#8FB0FF') + re(-8, -4, 16, 9, 0, '#2F62F5')),
  sock: G(0, 2, 1.300, p('M-5-2L6-2L7 14L20 18Q22 26 14 26L-4 25Z', '#FF7A6B') + re(-6, -4, 13, 5, 1, '#FFFFFF')),
  phone: G(0, 0, 1.300, H.phone()), cup: G(0, 0, 1.100, H.cup()), big: G(0, -10, 2.900, H.cup()), book: G(4, -6, 1.500, H.book('#2F62F5')), clip: H.clip(), case: H.case('#E0457B'),
  sandwich: p('M-14 4L0-12L16 4Z', '#F2CC80') + p('M-14 4L16 4L15 9L-13 9Z', '#E5A95A') + l('M-13 5q4 4 7 0t7 0t7 0t7 0', '#4DA85F', 3), tea: G(0, 0, 1.300, H.mug('#23B47C')), spanner: G(0, 0, 1.200, H.spanner()),
  plate: p('M-20-3L20-3Q14 5 0 5Q-14 5-20-3Z', '#FFFFFF') + el(0, -3, 20, 4, '#EEF2FF') + p('M-9-4L10-4L10-14L-7-12Z', '#6B3A2C') + l('M-8-12.500L10-14.500', '#FFD3DC', 3),
  plug: l('M-4 2C-20 10-40-4-60 4', INK, 3)
};
const floor = (y, c, line) => re(0, y, 480, 300 - y, 0, c) + l(`M0 ${y + 24}H480M0 ${y + 56}H480M80 ${y}V${y + 24}M250 ${y}V${y + 24}M400 ${y}V${y + 24}M160 ${y + 24}V${y + 56}M330 ${y + 24}V${y + 56}`, line || dk(c, .1), 1.600);
const fridge = sha(38, 5) + re(-34, -158, 68, 158, 9, '#FBFCFF') + p('M20-158L25-158Q34-158 34-149L34-9Q34 0 25 0L20 0Z', '#D8DFF5') + re(-34, -106, 68, 3, 0, '#C6CEEA') + re(-27, -134, 5, 22, 2.500, '#8C97BE') + re(-27, -94, 5, 36, 2.500, '#8C97BE');
const cake = () => re(-38, -4, 76, 5, 2, '#EEF2FF') + p('M-30-32L4-32L4-4L-30-4Z', '#6B3A2C') + p('M4-32L14-26L14-1L4-4Z', '#8A4B38') + p('M4-20L14-15L14-11L4-16Z', '#F2CC80') + re(-30, -20, 34, 4, 0, '#F2CC80') + p('M-30-35L4-35L14-29L14-24Q9-20 4-28Q-1-21-7-28Q-13-21-19-28Q-25-21-30-27Z', '#FFB3C4') + ci(-20, -39, 4.500, '#E8404A') + ci(-5, -39, 4.500, '#E8404A') + [[20, -3], [27, -5], [24, -2]].map(a => ci(a[0], a[1], 1.600, '#6B3A2C')).join('');
const shelf = (x, y, w, seed, h = 40) => { const c = ['#E8404A', '#2F62F5', '#23B47C', '#FFC861', '#7A4DFF', '#FF7A6B', '#18A5B8', '#8E3F86']; let o = '', a = x + 3, i = seed; while (a < x + w - 9) { const bw = 7 + (i * 5) % 5, bh = h - 12 - (i * 7) % 9, k = c[(i * 3) % 8]; o += re(a, y - bh, bw, bh, 1, k) + re(a, y - bh + 5, bw, 2.500, 0, lt(k, .4)); a += bw + ((i * 11) % 9 === 0 ? 7 : 1); i++; } return o + re(x - 2, y, w + 4, 5, 1, '#7A4B33'); };

const LIST = [
T('phone', 'Où est mon téléphone ?', 0, 'maison', () => re(0, 0, 480, 300, 0, '#FFE4C9') + re(0, 200, 480, 6, 0, '#FFFFFF') + floor(206, '#D7A172')
  + G(34, 34, 1, O.window(82, 76, sky('#9FD6FF', '#E6F6FF', 82, 76) + G(50, 28, .5, O.cloud()) + p('M0 60Q40 44 82 60V76H0Z', '#7CCB7A'))) + G(192, 54, 1, re(-26, 0, 52, 40, 3, '#B9764A') + re(-21, 5, 42, 30, 1, '#CFEBDD') + p('M-21 35L-4 15L6 25L12 19L21 35Z', '#4DA85F'))
  + G(98, 248, 1, sha(84, 6) + re(-78, -78, 156, 56, 14, '#2F8F83') + re(-66, -40, 132, 24, 8, '#3FA99B') + l('M0-38V-18', '#2F8F83', 2) + re(-84, -56, 24, 48, 10, '#3FA99B') + re(60, -56, 24, 48, 10, '#27786E') + re(-72, -10, 8, 10, 2, '#6B4231') + re(64, -10, 8, 10, 2, '#6B4231')),
  { jack: { x: 168, s: .8 }, emma: { x: 336, s: .78, flip: 1 } },
  { table: { x: 262, y: 246, z: 0, svg: O.table(74, 42) + G(-12, -46, .8, O.plant()) }, bag: { x: 268, y: 288, z: 1, svg: G(0, 0, 1.050, O.rucksack('#7A4DFF')) }, fridge: { x: 434, y: 250, z: 0, svg: fridge }, open: { x: 434, y: 250, z: 0, o: 0, svg: re(-28, -100, 56, 94, 4, '#CFE8FF') + l('M-26-68H26M-26-38H26', '#8FB0D9', 3) + G(-10, -68, .8, H.apple()) + G(12, -44, .8, H.apple('#5DBB63')) + p('M34-104L52-96L52 8L34 0Z', '#D8DFF5') }, inside: { x: 420, y: 202, z: 0, o: 0, svg: G(0, 0, 1.300, H.phone()) }, ring: { x: 434, y: 78, z: 1, o: 0, svg: l('M-22 6Q-30-6-22-18M-32 12Q-44-6-32-24M22 6Q30-6 22-18M32 12Q44-6 32-24', '#7A4DFF', 4) } },
  [['jack', 'Where is my phone?', 'Où est mon téléphone ?', { a: { jack: { pose: 'search', mood: 'sad' } }, pre: 700 }],
   ['emma', 'Is it on the table?', 'Est-ce qu’il est sur la table ?', { a: { emma: { pose: 'point' } } }],
   ['jack', 'No, it is not.', 'Non, il n’y est pas.', { a: { jack: { x: 214, pose: 'search', mood: 'sad' }, emma: { pose: 'stand' } }, pre: 700 }],
   ['emma', 'Is it under the sofa?', 'Est-ce qu’il est sous le canapé ?', { a: { emma: { pose: 'think', mood: 'think' } } }],
   ['jack', 'No. But I have a sock!', 'Non. Mais j’ai une chaussette !', { a: { jack: { x: 176, face: -1, pose: 'crouch' }, emma: { pose: 'stand', mood: 'neutral' } }, pre: 1300, s: { jack: { pose: 'give', hold: 'sock', mood: 'smile' } } }],
   ['emma', 'OK. I can call you.', 'D’accord. Je peux t’appeler.', { a: { emma: { pose: 'give', hold: 'phone' }, jack: { hold: '', face: 1, pose: 'stand' } } }],
   ['jack', 'Listen! It is near the fridge!', 'Écoute ! Il est près du frigo !', { a: { jack: { mood: 'surprised' }, emma: { hold: '', pose: 'stand', face: 1, mood: 'surprised' } }, p: { ring: { o: 1 }, fridge: { shake: 1 } }, pre: 1500 }],
   ['emma', 'It is in the fridge!', 'Il est dans le frigo !', { a: { emma: { x: 376, pose: 'point' } }, p: { ring: { o: 0 }, fridge: { shake: 0 }, open: { o: 1 }, inside: { o: 1 } }, pre: 900 }],
   ['jack', 'Brr! My phone is very cold!', 'Brr ! Mon téléphone est très froid !', { a: { jack: { x: 262, pose: 'give', hold: 'phone', mood: 'smile' }, emma: { face: -1, pose: 'stand', mood: 'smile' } }, p: { inside: { o: 0 } }, pre: 1300 }],
   ['emma', 'And where is the milk?', 'Et où est le lait ?', { a: { emma: { pose: 'shrug', mood: 'think' } }, pre: 300 }],
   ['jack', 'Oh no! The milk is in my bag!', 'Oh non ! Le lait est dans mon sac !', { a: { jack: { x: 236, face: 1, hold: '', pose: 'bow' }, emma: { pose: 'stand' } }, pre: 1000, s: { jack: { pose: 'give', face: 1, hold: 'milk', mood: 'surprised' } }, t: { a: { emma: { mood: 'laugh' }, jack: { mood: 'laugh' } } }, post: 1500 }]],
  [['Où est le téléphone de Jack ?', 'Dans le frigo', ['Sur la table', 'Sous le canapé'], '« It is in the fridge » : in = dans.'], ['Qu’est-ce que Jack trouve sous le canapé ?', 'Une chaussette', ['Une clé', 'Un livre'], 'Il dit « I have a sock » : sock = chaussette.'], ['Comment Emma aide-t-elle Jack ?', 'Elle appelle son téléphone', ['Elle ouvre son sac', 'Elle range le salon'], '« I can call you » = je peux t’appeler.'], ['Où est le lait ?', 'Dans le sac de Jack', ['Dans le frigo', 'Sur la table'], '« The milk is in my bag » : Jack a mis le lait dans son sac, et le téléphone au frigo.']]),

T('coffee', 'Un petit café', 1, 'restaurant', () => re(0, 0, 480, 300, 0, '#F7D9B0') + re(0, 0, 480, 26, 0, '#8A4B38') + floor(218, '#B9805A') + G(128, 48, 1, re(-70, 0, 140, 62, 5, '#33406F') + tx(0, 25, 'COFFEE', 17, '#FFC861') + tx(0, 47, '£3', 17, '#FFFFFF')) + shelf(16, 164, 80, 3, 34) + G(260, 42, 1, O.window(120, 104, sky('#9FD6FF', '#E6F6FF', 120, 104) + O.street([[0, 34, 62, '#F0B49A'], [40, 34, 78, '#A9CBB7'], [82, 40, 54, '#F6D28C']], 104))) + l('M210 26V52M420 26V48', '#5C3A30', 2.500) + [210, 420].map(x => G(x, 50, .9, p('M-20 18Q-18 0 0 0Q18 0 20 18Z', '#FF7A6B') + el(0, 18, 10, 3.500, '#FFF4C8'))).join(''),
  { sam: { x: 120, s: .8 }, sofia: { x: 520, s: .8, flip: 1 } },
  { bar: { x: 118, y: 282, z: 1, svg: sha(110, 6) + re(-112, -76, 216, 76, 5, '#8A4B38') + [-104, -52, 0, 52].map(x => re(x, -62, 46, 54, 4, '#A35C45')).join('') + re(-118, -84, 230, 12, 5, '#F2D2A0') + G(-76, -84, 1, re(-24, -48, 48, 48, 6, '#DCE3F6') + re(12, -48, 12, 48, 5, '#AEB9D6') + re(-18, -40, 28, 12, 2, '#33406F') + ci(-10, -20, 3, '#E8404A') + ci(0, -20, 3, '#23B47C')) }, giant: { x: 620, y: 292, z: 0, svg: sha(70, 7) + p('M-66-168L66-168L50 0L-50 0Z', '#FFFFFF') + p('M34-168L66-168L50 0L26 0Z', '#D8DFF5') + p('M-62-120L62-120L54-34L-54-34Z', '#23B47C') + tx(0, -66, 'LARGE', 24, '#FFFFFF') + el(0, -168, 66, 12, '#6B3A2C') + el(-6, -170, 46, 6, '#8A5038') + l('M66-150L84 0M78-150L98 0M69-130h12M71-108h13M74-84h13M77-60h13M80-34h13M82-12h14', '#C98A55', 4) } },
  [['sam', 'Hello! What would you like?', 'Bonjour ! Qu’est-ce que tu veux ?', { a: { sofia: { x: 292 }, sam: { pose: 'wave', mood: 'smile' } }, pre: 2100 }],
   ['sofia', 'A coffee, please.', 'Un café, s’il te plaît.', { a: { sam: { pose: 'stand' }, sofia: { mood: 'smile' } } }],
   ['sam', 'Small or large?', 'Petit ou grand ?', { a: { sam: { pose: 'shrug' } } }],
   ['sofia', "Small, please. I'm late!", 'Petit, s’il te plaît. Je suis en retard !', { a: { sam: { pose: 'stand' } } }],
   ['sam', 'No problem. One small coffee!', 'Pas de problème. Un petit café !', { a: { sam: { x: 74, face: -1, pose: 'give' } }, pre: 900 }],
   ['sofia', 'How much is it?', 'C’est combien ?', { a: { sofia: { pose: 'phone' } }, pre: 700 }],
   ['sam', "It's three pounds.", 'C’est trois livres.', { a: { sam: { x: 150, face: 1, pose: 'carry', hold: 'big', mood: 'smile' }, sofia: { pose: 'stand' } }, pre: 1300 }],
   ['sofia', 'Wow! Is this a small coffee?', 'Ouah ! C’est un petit café, ça ?', { a: { sofia: { pose: 'shock', mood: 'surprised' } }, pre: 500 }],
   ['sam', 'Yes! It is very small here.', 'Oui ! C’est très petit, ici.', {}],
   ['sofia', 'And where is the large coffee?', 'Et il est où, le grand café ?', { a: { sofia: { pose: 'shrug', mood: 'think' } } }],
   ['sam', 'Look behind you!', 'Regarde derrière toi !', { a: { sam: { mood: 'laugh' } }, p: { giant: { x: 398 } }, pre: 900, t: { a: { sofia: { face: 1, pose: 'shock', mood: 'surprised' } } }, post: 900 }],
   ['sofia', "That's not a coffee. It's a swimming pool!", 'Ça, ce n’est pas un café. C’est une piscine !', { a: { sofia: { x: 270 } }, post: 1300 }]],
  [['Quel café Sofia demande-t-elle ?', 'Un petit café', ['Un grand café', 'Deux cafés'], 'Elle dit « Small, please » : small = petit.'], ['Pourquoi est-elle pressée ?', 'Elle est en retard', ['Elle a faim', 'Elle est fatiguée'], '« I’m late » = je suis en retard.'], ['Combien coûte le café ?', 'Trois livres', ['Treize livres', 'Deux livres'], '« Three pounds » = trois livres. Treize se dit thirteen.'], ['À quoi Sofia compare-t-elle le grand café ?', 'À une piscine', ['À un seau', 'À une baignoire'], '« Swimming pool » = piscine : la tasse est énorme !']]),

T('dog', 'Le chien de Tom', 2, 'campagne', () => sky('#A9DBFF', '#E6F6FF', 480, 300) + G(60, 46, 1, O.sun()) + G(210, 40, .8, O.cloud()) + G(400, 60, .6, O.cloud()) + p('M0 176C90 140 180 156 260 168C340 142 410 146 480 170V300H0Z', '#A6DDA0') + G(150, 178, .5, O.tree('#6CC58A')) + G(300, 176, .4, O.tree('#6CC58A')) + p('M0 194C140 180 320 186 480 196V300H0Z', '#7CCB7A') + p('M0 240C140 226 330 230 480 244V292C330 276 140 274 0 288Z', '#F2DDAF') + G(424, 232, 1.250, O.tree('#35A262')) + G(56, 230, .95, O.bench()) + G(180, 214, .6, O.bush()) + G(20, 298, .7, O.bush()),
  { tom: { x: 180, s: .8 }, liam: { x: 530, s: .78, flip: 1 } }, { dog: { x: -50, y: 278, z: 1, dir: 1, svg: G(0, 0, .8, O.dogW()) } },
  [['liam', 'Hello! Are you OK?', 'Bonjour ! Ça va ?', { a: { liam: { x: 320 }, tom: { pose: 'search', mood: 'sad' } }, pre: 2000 }],
   ['tom', "No. I can't find my dog!", 'Non. Je ne trouve pas mon chien !', { a: { tom: { pose: 'shrug' } } }],
   ['liam', 'Is he a big dog?', 'C’est un gros chien ?', { a: { tom: { pose: 'stand' }, liam: { pose: 'think' } }, p: { dog: { x: 112 } }, pre: 400 }],
   ['tom', "No, he's small and white.", 'Non, il est petit et blanc.', { a: { liam: { pose: 'stand' } } }],
   ['liam', "What's his name?", 'Comment il s’appelle ?', {}],
   ['tom', 'His name is Biscuit. Biscuit!', 'Il s’appelle Biscuit. Biscuit !', { a: { tom: { pose: 'cheer' } } }],
   ['liam', 'Is he behind the tree?', 'Est-ce qu’il est derrière l’arbre ?', { a: { liam: { face: 1, pose: 'point' }, tom: { pose: 'stand' } } }],
   ['tom', "No, he isn't there.", 'Non, il n’est pas là.', { a: { tom: { x: 262, pose: 'search' }, liam: { pose: 'stand', x: 376 } }, p: { dog: { x: 190 } }, pre: 1100 }],
   ['liam', 'Does he like food?', 'Est-ce qu’il aime manger ?', { a: { liam: { face: -1 }, tom: { pose: 'stand' } } }],
   ['tom', 'Yes! He loves my sandwiches!', 'Oui ! Il adore mes sandwichs !', { a: { tom: { pose: 'give', hold: 'sandwich', mood: 'smile' } }, pre: 400, t: { p: { dog: { jump: 1 } } }, post: 600 }],
   ['liam', 'Look! He is behind you!', 'Regarde ! Il est derrière toi !', { a: { liam: { pose: 'point', mood: 'laugh' } }, p: { dog: { jump: 0 } } }],
   ['tom', 'Biscuit! You are here!', 'Biscuit ! Tu es là !', { a: { tom: { face: -1, pose: 'crouch', mood: 'smile' }, liam: { pose: 'stand' } }, pre: 700, t: { a: { liam: { pose: 'cheer' } } }, post: 1400 }]],
  [['Pourquoi Tom est-il triste ?', 'Il ne trouve pas son chien', ['Il a perdu ses clés', 'Il a très faim'], '« I can’t find my dog » : can’t = ne peux pas.'], ['Comment est le chien ?', 'Petit et blanc', ['Gros et blanc', 'Petit et noir'], '« Small and white » = petit et blanc.'], ['Qu’est-ce que Biscuit adore ?', 'Les sandwichs', ['Les balles', 'Les arbres'], '« He loves my sandwiches » : to love = adorer.'], ['Où est vraiment le chien ?', 'Derrière Tom', ['Derrière l’arbre', 'Sous le banc'], '« He is behind you » : behind = derrière. Il suit Tom depuis le début !']]),

T('train', 'Le train pour York', 3, 'gare', () => re(0, 0, 480, 300, 0, '#C6D4F2') + p('M0 0H480V40L0 70Z', '#8FA6D9') + l('M0 70L480 40M80 0V65M180 0V58M280 0V52M380 0V46', '#5B78C9', 4)
  + G(0, 216, 1, re(-20, -122, 330, 116, 14, '#23967A') + re(-20, -56, 330, 8, 0, '#FFF4DE') + re(-20, -48, 330, 42, 0, '#1B7862') + [10, 64, 172, 226].map(x => re(x, -104, 42, 36, 6, '#CFE8FF') + p(`M${x + 6}-104h12l-12 24h-6v-18z`, '#EEF8FF')).join('') + re(114, -110, 48, 102, 4, '#33B090') + re(121, -100, 34, 34, 4, '#CFE8FF') + p('M258-122L292-122Q312-104 310-56L258-56Z', '#33B090') + p('M268-106L290-106Q300-92 300-70L268-70Z', '#CFE8FF')) + re(0, 214, 480, 86, 0, '#D9DEEE') + re(0, 214, 480, 6, 0, '#FFC861') + l('M0 254H480M120 222V300M280 222V300M420 222V300', '#C3CADF', 1.800)
  + G(40, 18, 1, l('M16-18V4M84-18V4', '#33406F', 3) + re(0, 2, 100, 28, 5, '#14204F') + tx(50, 22, '10:20 Bath', 14, '#FFC861')) + G(352, 18, 1, l('M16-18V4M100-18V4', '#33406F', 3) + re(0, 2, 118, 46, 5, '#14204F') + tx(59, 21, '10:00 York', 14, '#FFC861') + tx(59, 40, 'Platform 4', 12, '#E8F0FF')) + G(256, 44, 1, l('M0-44V-20', '#33406F', 3) + O.clock(10, 0, 21)),
  { omar: { x: 176, s: .82, wear: { badge: 0 } }, priya: { x: -60, s: .8, hold: '' } },
  { bench: { x: 398, y: 262, z: 0, svg: O.bench('#5B78C9') }, bag: { x: 0, y: 0, z: 1, o: 0, svg: G(0, 0, 1.050, O.suitcase('#E0457B')) } },
  [['priya', 'Excuse me! Is this the train to York?', 'Excusez-moi ! C’est le train pour York ?', { a: { omar: { x: 300, face: -1, hold: 'tea', pose: 'hold' }, priya: { x: 190, mood: 'sad' } }, p: { bag: { o: 1, x: 150, y: 278 } }, pre: 2300 }],
   ['omar', "No, it isn't. This train is going to Bath.", 'Non. Ce train va à Bath.', {}],
   ['priya', "Oh no! Where's the train to York?", 'Oh non ! Où est le train pour York ?', { a: { priya: { pose: 'shock', mood: 'surprised' } } }],
   ['omar', "It's on platform 4, just over there.", 'Il est au quai 4, juste là-bas.', { a: { omar: { mood: 'smile' }, priya: { pose: 'stand', mood: 'neutral' } } }],
   ['priya', "But it leaves at ten o'clock! What time is it?", 'Mais il part à dix heures ! Quelle heure est-il ?', { a: { priya: { pose: 'explain', mood: 'sad' } } }],
   ['omar', "It's ten o'clock now. Would you like some tea?", 'Il est dix heures. Vous voulez du thé ?', { a: { omar: { pose: 'give' }, priya: { pose: 'stand' } } }],
   ['priya', "No, thank you! I'm going to miss my train!", 'Non merci ! Je vais rater mon train !', { a: { priya: { pose: 'shock', mood: 'cross' }, omar: { pose: 'hold' } } }],
   ['omar', "Don't worry. It can't leave without me.", 'Ne vous inquiétez pas. Il ne peut pas partir sans moi.', { a: { omar: { mood: 'smile' } } }],
   ['priya', 'Why not? Are you very important?', 'Pourquoi ? Vous êtes très important ?', { a: { priya: { pose: 'shrug', mood: 'think' } } }],
   ['omar', "A little bit. I'm the driver.", 'Un petit peu. Je suis le conducteur.', { a: { omar: { mood: 'laugh' } }, pre: 500, t: { a: { priya: { mood: 'surprised', pose: 'stand' } } }, post: 700 }],
   ['priya', "Oh! Then I'd love a cup of tea.", 'Oh ! Alors, je veux bien une tasse de thé.', { a: { priya: { mood: 'laugh', pose: 'give', hold: 'tea' }, omar: { hold: '', pose: 'stand' } }, pre: 500, post: 1200 }]],
  [['Où va le train qui est devant Priya ?', 'À Bath', ['À York', 'À Londres'], '« This train is going to Bath. » To indique la destination.'], ['De quel quai part le train pour York ?', 'Du quai 4', ['Du quai 2', 'Du quai 10'], '« Platform 4 » : platform = quai. Dix, c’est l’heure du départ.'], ['Pourquoi Priya refuse-t-elle d’abord le thé ?', 'Elle a peur de rater son train', ['Elle préfère le café', 'Elle trouve le thé trop chaud'], '« I’m going to miss my train » : to miss = rater.'], ['Pourquoi le train ne peut-il pas partir sans Omar ?', 'C’est lui qui le conduit', ['Il a tous les billets', 'Il doit réparer les portes'], '« I’m the driver » : driver = conducteur.']]),

T('cake', 'Le gâteau au chocolat', 4, 'village', () => re(0, 0, 480, 300, 0, '#CDE7E4') + floor(212, '#D9B48C') + G(36, 36, 1, O.window(84, 78, re(0, 0, 84, 78, 0, '#1F2A66') + ci(58, 22, 10, '#FFF4DE') + ci(62, 19, 9, '#1F2A66') + ci(18, 18, 1.400, '#FFF4DE') + ci(34, 34, 1.400, '#FFF4DE') + O.street([[0, 30, 30, '#33407F', 1], [36, 44, 44, '#2B3670', 1]], 78)))
  + re(300, 146, 130, 86, 4, '#E8785A') + [306, 368].map(x => re(x, 160, 56, 66, 4, '#F08D70') + re(x + 21, 167, 14, 4, 2, '#FFF4DE')).join('') + re(294, 138, 142, 11, 4, '#FFF9EC') + re(308, 36, 116, 48, 5, '#F08D70') + re(365, 36, 2.500, 48, 0, '#D9684C') + G(332, 138, 1, O.bottle('#23B47C', 11)) + G(350, 138, 1, O.bottle('#C9A12A', 11)) + G(406, 138, .9, H.mug('#2F62F5')) + G(454, 240, .96, fridge) + l('M240 0V30', '#5B6B9E', 2.500) + G(240, 30, 1, p('M-26 22Q-24 0 0 0Q24 0 26 22Z', '#FFC861') + el(0, 22, 13, 4, '#FFF4C8')),
  { nora: { x: -60, s: .8, wear: { cut: 'coat', top: '#5B78C9', in: '#FFF4DE' } }, mei: { x: 334, s: .78, flip: 1, mood: 'smile' } },
  { cake: { x: 240, y: 244, z: 1, svg: O.table(110, 48, '#B9764A') }, slice: { x: 240, y: 192, z: 1, o: 0, svg: cake() }, banner: { x: 240, y: -60, z: 1, svg: l('M-190-14Q0 40 190-14', '#5B6B9E', 2) + Array.from('HAPPY BIRTHDAY').map((c, i) => { if (c === ' ') return ''; const x = -158 + i * 24.300, y = 13 - x * x / 1400; return `<g transform="translate(${x} ${y}) rotate(${-x / 18})">${p('M-11-6L11-6L11 18L0 26L-11 18Z', ['#FF7A6B', '#FFC861', '#2F62F5', '#23B47C', '#7A4DFF'][i % 5])}${tx(0, 13, c, 15, i % 5 === 1 ? INK : '#FFFFFF')}</g>`; }).join('') } },
  [['nora', 'Hi, Mei! Did you have a good day?', 'Salut, Mei ! Tu as passé une bonne journée ?', { a: { nora: { x: 146, mood: 'smile' } }, pre: 2300 }],
   ['mei', 'Yes, but I was so hungry when I got home!', 'Oui, mais j’avais tellement faim en rentrant !', {}],
   ['nora', 'Did you cook something?', 'Tu as cuisiné quelque chose ?', {}],
   ['mei', "No, I didn't. I found a chocolate cake in the fridge.", 'Non. J’ai trouvé un gâteau au chocolat dans le frigo.', { a: { mei: { hold: 'plate', pose: 'give' } }, p: { slice: { o: 1 } }, pre: 400 }],
   ['nora', 'Oh! And how much did you eat?', 'Oh ! Et tu en as mangé combien ?', { a: { nora: { pose: 'shock', mood: 'surprised' } } }],
   ['mei', 'I ate one slice. Then I ate two more!', 'J’en ai mangé une part. Puis encore deux !', { a: { mei: { mood: 'sad', pose: 'hold' }, nora: { pose: 'stand' } } }],
   ['nora', 'Mei! I made that cake for a friend.', 'Mei ! J’avais fait ce gâteau pour une amie.', { a: { nora: { pose: 'explain', mood: 'cross' } } }],
   ['mei', "I'm so sorry! Was it for a party?", 'Je suis vraiment désolée ! C’était pour une fête ?', { a: { mei: { hold: '', pose: 'shrug', mood: 'sad' }, nora: { pose: 'stand' } } }],
   ['nora', "Yes. It's her birthday today.", 'Oui. C’est son anniversaire aujourd’hui.', {}],
   ['mei', 'Oh no! Do I know her?', 'Oh non ! Je la connais ?', { a: { mei: { pose: 'think', mood: 'think' } } }],
   ['nora', "Yes, it's you! Happy birthday, Mei!", 'Oui, c’est toi ! Joyeux anniversaire, Mei !', { a: { nora: { pose: 'cheer', mood: 'laugh' } }, p: { banner: { y: 34 } }, pre: 400, t: { a: { mei: { pose: 'shock', mood: 'surprised' } } }, post: 700 }],
   ['mei', 'I forgot my own birthday! But the cake was delicious.', 'J’ai oublié mon propre anniversaire ! Mais le gâteau était délicieux.', { a: { mei: { mood: 'laugh', pose: 'stand' }, nora: { pose: 'stand' } }, post: 1300 }]],
  [['Où Mei a-t-elle trouvé le gâteau ?', 'Dans le frigo', ['Sur la table', 'Au supermarché'], '« I found a chocolate cake in the fridge » : found est le passé de find.'], ['Combien de parts a-t-elle mangées en tout ?', 'Trois', ['Une', 'Deux'], 'One slice, then two more : 1 + 2 = 3.'], ['Qui a fait le gâteau ?', 'Nora', ['Mei', 'Une voisine'], 'Nora dit « I made that cake » : made est le passé de make.'], ['Pourquoi est-ce drôle ?', 'Le gâteau était pour Mei', ['Le gâteau était raté', 'La fête était la veille'], '« It’s you! Happy birthday! » Mei avait oublié son propre anniversaire.']]),

T('printer', "L'imprimante en panne", 5, 'bureau', () => re(0, 0, 480, 300, 0, '#DCE6FF') + re(0, 206, 480, 94, 0, '#A9B8E0') + re(0, 206, 480, 7, 0, '#F4F7FF') + G(30, 34, 1, O.window(130, 92, sky('#8FCBFF', '#E6F6FF', 130, 92) + O.street([[0, 28, 50, '#8FA6D9'], [32, 26, 72, '#A9B8E0'], [62, 32, 44, '#8FA6D9'], [98, 32, 62, '#A9B8E0']], 92))) + G(382, 50, 1, O.clock(4, 30, 22)) + G(448, 232, 1.300, O.plant('#2FA36B', '#FFC861')) + G(214, 42, 1, re(0, 0, 80, 60, 3, '#FFFFFF') + l('M12 14h40M12 26h56M12 38h48', '#BFD0FF', 4)) + G(290, 188, 1, re(-9, -10, 18, 20, 4, '#FFFFFF') + ci(-3, 0, 1.800, INK) + ci(4, 0, 1.800, INK)),
  { olsen: { x: 340, s: .8, flip: 1 }, david: { x: -60, s: .8 } },
  { desk: { x: 240, y: 252, z: 0, svg: O.table(104, 54, '#C98A55') }, printer: { x: 240, y: 194, z: 0, svg: p('M-18-62L18-62L20-38L-20-38Z', '#FFFFFF') + l('M-10-54h20M-11-47h22', '#BFD0FF', 2.500) + re(-36, -42, 72, 42, 7, '#5B6B9E') + re(22, -42, 14, 42, 6, '#46547F') + re(-26, -18, 46, 6, 2, '#232E66') + ci(27, -32, 3, '#FF4D4D') }, lid: { x: 240, y: 194, z: 0, o: 0, svg: p('M-34-42L-28-74L30-74L34-42Z', '#7E8EC0') + re(-28, -40, 52, 12, 2, '#232E66') }, robot: { x: -70, y: 288, z: 1, svg: X.plug + G(-64, 4, 1, re(-14, -5, 12, 10, 2, '#FFFFFF') + l('M-14-2.500h-6M-14 2.500h-6', '#8C97BE', 2)) + sha(28, 4) + re(-24, -16, 50, 15, 7, '#33406F') + el(1, -16, 23, 5, '#5B78C9') + ci(16, -9, 2.500, '#4FE6AB') } },
  [['olsen', 'Thank goodness! The printer has stopped working again.', 'Ouf ! L’imprimante ne marche plus, encore une fois.', { a: { david: { x: 146, mood: 'smile' }, olsen: { mood: 'sad' } }, pre: 2300 }],
   ['david', "Don't worry. I've repaired hundreds of printers.", 'Ne vous inquiétez pas. J’ai réparé des centaines d’imprimantes.', { a: { david: { pose: 'explain', mood: 'smile' } } }],
   ['olsen', "I've checked the paper, and I've just changed the ink.", 'J’ai vérifié le papier et je viens de changer l’encre.', { a: { olsen: { pose: 'explain' }, david: { pose: 'stand' } } }],
   ['david', "Strange. I'll have a look inside.", 'Bizarre. Je vais regarder à l’intérieur.', { a: { david: { pose: 'search', hold: 'spanner', mood: 'think' }, olsen: { pose: 'stand' } }, p: { lid: { o: 1 } } }],
   ['olsen', 'Please hurry! I have to print a contract before five.', 'Vite, s’il vous plaît ! Je dois imprimer un contrat avant cinq heures.', { a: { olsen: { pose: 'explain', mood: 'sad' } } }],
   ['david', "I've tried everything. I'm afraid it's completely dead.", 'J’ai tout essayé. J’ai bien peur qu’elle soit complètement morte.', { a: { david: { pose: 'shrug', hold: '', mood: 'sad' }, olsen: { pose: 'stand' } }, p: { lid: { o: 0 } }, pre: 900 }],
   ['olsen', "Wait. What's that noise?", 'Attendez. C’est quoi, ce bruit ?', { a: { olsen: { pose: 'think', mood: 'surprised' } }, p: { robot: { x: 236, t: 2.600 } }, pre: 700 }],
   ['david', "It's your robot vacuum cleaner. It's pulling a cable!", 'C’est votre robot aspirateur. Il tire un câble !', { a: { david: { pose: 'point', mood: 'surprised' }, olsen: { pose: 'stand' } }, pre: 1000 }],
   ['olsen', "That's the printer cable!", 'C’est le câble de l’imprimante !', { a: { olsen: { pose: 'shock', mood: 'surprised' }, david: { pose: 'stand' } } }],
   ['david', "So it isn't broken. It just wasn't plugged in.", 'Donc elle n’est pas cassée. Elle n’était simplement pas branchée.', { a: { david: { pose: 'shrug', mood: 'think' } } }],
   ['olsen', 'How long have you been an engineer, David?', 'Vous êtes ingénieur depuis combien de temps, David ?', { a: { olsen: { pose: 'explain', mood: 'think' }, david: { pose: 'stand' } } }],
   ['david', "For twenty-five years. Please don't tell anyone!", 'Depuis vingt-cinq ans. S’il vous plaît, ne le dites à personne !', { a: { david: { pose: 'shrug', mood: 'sad' }, olsen: { pose: 'stand', mood: 'smile' } }, t: { a: { olsen: { mood: 'laugh' }, david: { mood: 'laugh', pose: 'stand' } } }, post: 1300 }]],
  [['Pourquoi Mme Olsen est-elle pressée ?', 'Elle doit imprimer un contrat', ['Elle doit prendre un train', 'Elle a une réunion à midi'], '« I have to print a contract before five » : have to = devoir.'], ['Qu’a-t-elle changé juste avant ?', 'L’encre', ['Le papier', 'Le câble'], '« I’ve just changed the ink » : have just + participe = venir de.'], ['Quel était le vrai problème ?', 'L’imprimante était débranchée', ['L’encre était vide', 'Une pièce était cassée'], '« It just wasn’t plugged in » : to plug in = brancher.'], ['Pourquoi David demande-t-il le silence ?', 'Il a honte après 25 ans de métier', ['Il veut faire une surprise', 'Il a cassé le robot'], '« Please don’t tell anyone! » Un ingénieur expérimenté aurait dû vérifier la prise.']]),

T('interview', "La salle d'attente", 6, 'examens', () => re(0, 0, 480, 300, 0, '#E3DDF7') + re(0, 150, 480, 60, 0, '#D3CBF0') + re(0, 208, 480, 92, 0, '#B7ABDF') + re(0, 204, 480, 7, 0, '#FFFFFF') + G(80, 60, 1, re(-34, -20, 68, 54, 3, '#FFFFFF') + re(-29, -15, 58, 44, 1, '#FFE3B0') + ci(0, 6, 12, '#FF7A6B') + p('M-29 29L-29 18Q0 6 29 18L29 29Z', '#7A4DFF')) + G(196, 62, 1, O.clock(9, 0, 22)) + G(30, 262, 1.200, O.plant())
  + G(420, 236, 1, re(-46, -166, 92, 166, 4, '#FFFFFF') + re(-38, -158, 76, 158, 1, '#FFE9B8') + re(-38, -40, 76, 40, 0, '#F0D49A')) + G(292, 60, 1, re(-50, -16, 100, 32, 5, '#33406F') + tx(0, 6, 'Interviews', 15, '#FFFFFF')),
  { grace: { x: 424, s: .74, flip: 1, hide: 1 }, hughes: { x: 176, s: .8, y: 270, pose: 'sit', wear: { cut: 'blazer', top: '#5B6B9E', sleeve: 0 } }, liam: { x: -60, s: .78, mood: 'sad', wear: { cut: 'shirt', top: '#FFFFFF', tie: '#7A4DFF' } } },
  { door: { x: 420, y: 236, z: 0, svg: re(-38, -158, 76, 158, 2, '#8A5A7A') + re(24, -158, 14, 158, 2, '#734A66') + re(-26, -144, 44, 56, 3, '#9D6C8C') + re(-26, -76, 44, 62, 3, '#9D6C8C') + ci(26, -76, 4, '#FFC861') }, c1: { x: 176, y: 270, z: 0, svg: G(0, 0, .96, O.chair('#2F62F5')) }, c2: { x: 306, y: 270, z: 0, svg: G(0, 0, .96, `<g transform="scale(-1 1)">${O.chair('#2F62F5')}</g>`) } },
  [['liam', 'Excuse me, are the interviews being held here?', 'Excusez-moi, c’est ici que se passent les entretiens ?', { a: { liam: { x: 96 } }, pre: 1900 }],
   ['hughes', 'Yes, take a seat. You look a bit nervous.', 'Oui, assieds-toi. Tu as l’air un peu nerveux.', { a: { hughes: { face: -1 } } }],
   ['liam', "I am! I'm Liam, by the way. I've heard the manager is terrifying.", 'Oui ! Moi, c’est Liam, au fait. On m’a dit que le directeur était terrifiant.', { a: { liam: { x: 306, face: -1, y: 270, pose: 'sit' }, hughes: { face: 1 } }, pre: 2000 }],
   ['hughes', 'Really? What else have you heard?', 'Vraiment ? Qu’est-ce qu’on t’a dit d’autre ?', { a: { hughes: { mood: 'think' } } }],
   ['liam', 'Apparently, he never smiles, and he asks impossible questions.', 'Il paraît qu’il ne sourit jamais et qu’il pose des questions impossibles.', {}],
   ['hughes', 'What would you say to him if he were here?', 'Que lui dirais-tu s’il était ici ?', {}],
   ['liam', "I'd say that I work hard and learn from my mistakes.", 'Je dirais que je travaille dur et que j’apprends de mes erreurs.', { a: { liam: { mood: 'neutral' } } }],
   ['hughes', "That's a very good answer. You should say exactly that.", 'C’est une très bonne réponse. Tu devrais dire exactement ça.', { a: { hughes: { mood: 'neutral' } } }],
   ['liam', 'Thanks! Are you here for the same job?', 'Merci ! Vous êtes là pour le même poste ?', { a: { liam: { mood: 'smile' } } }],
   ['grace', 'Mr Hughes? Everything is ready. You can start the interviews.', 'Monsieur Hughes ? Tout est prêt. Vous pouvez commencer les entretiens.', { a: { grace: { hide: 0 } }, p: { door: { o: 0 } }, pre: 700, t: { a: { liam: { mood: 'surprised', face: 1 } } }, post: 700 }],
   ['liam', "Oh no. You're the manager, aren't you?", 'Oh non. C’est vous, le directeur, n’est-ce pas ?', { a: { liam: { face: -1, mood: 'surprised' } } }],
   ['hughes', "I'm afraid so. Come in, Liam. And look: I'm smiling!", 'J’en ai bien peur. Entre, Liam. Et regarde : je souris !', { a: { hughes: { mood: 'smile' } }, t: { a: { hughes: { mood: 'laugh' }, liam: { mood: 'laugh' } } }, post: 1300 }]],
  [['Qu’est-ce que Liam a entendu sur le directeur ?', 'Il ne sourit jamais', ['Il est toujours en retard', 'Il parle trop vite'], '« Apparently, he never smiles » : apparently = il paraît que.'], ['Que répondrait Liam au directeur ?', 'Qu’il apprend de ses erreurs', ['Qu’il ne fait jamais d’erreurs', 'Qu’il connaît déjà le métier'], '« I’d say that I… learn from my mistakes » : I’d = I would, pour une situation imaginée.'], ['Qui est vraiment M. Hughes ?', 'Le directeur', ['Un autre candidat', 'Le gardien'], 'Grace lui dit « You can start the interviews » : c’est lui qui fait passer les entretiens.'], ['Que veut dire « I’m afraid so » ici ?', 'Eh oui, malheureusement', ['J’ai très peur', 'Je ne crois pas'], '« I’m afraid so » est une façon polie de dire oui quand la réponse gêne l’autre.']]),

T('book', 'Le livre prêté', 8, 'ville', () => re(0, 0, 480, 300, 0, '#7A4B4F') + floor(214, '#9C6548') + re(10, 22, 150, 194, 4, '#5E3A2C') + [0, 1, 2, 3].map(i => shelf(16, 66 + i * 47, 138, 2 + i * 5)).join('') + re(322, 22, 148, 194, 4, '#5E3A2C') + [0, 1, 2, 3].map(i => shelf(328, 66 + i * 47, 136, 9 + i * 4)).join('')
  + G(190, 36, 1, O.window(102, 92, sky('#6E80B8', '#AEBBE0', 102, 92) + O.street([[0, 34, 54, '#5B6794', 1], [38, 30, 70, '#6B77A6', 1], [72, 34, 46, '#5B6794', 1]], 92) + `<g class="st-rain" stroke="#DDE8FF" stroke-width="1.600" stroke-linecap="round" opacity=".7">${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 37) % 118} ${(i * 29) % 160 - 60}l-2 9"/>`).join('')}</g>`, '#D9A066')) + l('M240 0V12', '#3A2430', 2.500) + G(240, 10, .8, p('M-26 22Q-24 0 0 0Q24 0 26 22Z', '#FFC861') + el(0, 22, 13, 4, '#FFF4C8')),
  { tom: { x: -60, s: .8 }, emma: { x: 348, s: .78, flip: 1 } },
  { counter: { x: 400, y: 288, z: 1, svg: sha(80, 6) + re(-52, -72, 150, 72, 4, '#8A5A3C') + re(-44, -60, 60, 50, 3, '#A06C49') + re(24, -60, 60, 50, 3, '#A06C49') + re(-58, -80, 162, 11, 4, '#C98A55') + G(40, -80, 1, re(-24, -9, 46, 9, 2, '#23B47C') + re(-20, -17, 40, 8, 2, '#FF7A6B') + re(-22, -25, 42, 8, 2, '#FFC861')) }, heart: { x: 180, y: 70, z: 1, o: 0, svg: p('M0 10C-22-4-14-22 0-12C14-22 22-4 0 10Z', '#FF7A6B') } },
  [['emma', 'Good afternoon! Are you looking for anything in particular?', 'Bonjour ! Vous cherchez quelque chose en particulier ?', { a: { tom: { x: 176 }, emma: { mood: 'smile' } }, pre: 2500 }],
   ['tom', "An old novel, The Paper Lighthouse. It's been out of print for years.", 'Un vieux roman, The Paper Lighthouse. Il n’est plus édité depuis des années.', { a: { tom: { mood: 'smile' } } }],
   ['emma', "You're in luck. We've got one copy, although it's rather worn.", 'Vous avez de la chance. Nous en avons un exemplaire, même s’il est assez usé.', {}],
   ['tom', 'I lent mine to a girl forty years ago, and never saw it again.', 'J’ai prêté le mien à une fille il y a quarante ans, et je ne l’ai jamais revu.', { a: { tom: { mood: 'sad' } } }],
   ['emma', 'What a shame! You should have asked for it back.', 'Quel dommage ! Vous auriez dû le lui redemander.', { a: { emma: { mood: 'sad' } } }],
   ['tom', 'I would have, but she moved away before I could.', 'Je l’aurais fait, mais elle a déménagé avant que je puisse.', {}],
   ['emma', "Here it is. Oh, there's something written inside.", 'Le voici. Oh, il y a quelque chose d’écrit à l’intérieur.', { a: { emma: { pose: 'give', hold: 'book', mood: 'surprised' } }, pre: 500 }],
   ['tom', "'To Rose. Bring it back soon. Tom.' That's my handwriting!", '« Pour Rose. Rapporte-le vite. Tom. » C’est mon écriture !', { a: { emma: { hold: '', pose: 'stand' }, tom: { x: 200, pose: 'give', hold: 'book', mood: 'surprised' } }, pre: 700 }],
   ['emma', "Rose? That's my grandmother! This book belonged to her.", 'Rose ? C’est ma grand-mère ! Ce livre lui appartenait.', { a: { emma: { pose: 'shock', mood: 'surprised' } } }],
   ['tom', 'You mean she kept it all this time?', 'Vous voulez dire qu’elle l’a gardé tout ce temps ?', { a: { tom: { pose: 'hold', mood: 'sad' }, emma: { pose: 'stand', mood: 'smile' } } }],
   ['emma', 'She did. You could always tell her off in person, you know.', 'Oui. Vous pourriez toujours la gronder en personne, vous savez.', { a: { emma: { mood: 'laugh' } } }],
   ['tom', 'In person? Where is she?', 'En personne ? Où est-elle ?', { a: { tom: { mood: 'surprised' } } }],
   ['emma', "Upstairs. She's just put the kettle on.", 'À l’étage. Elle vient de mettre l’eau à chauffer.', { a: { emma: { pose: 'pointUp', mood: 'smile' } }, t: { a: { tom: { mood: 'laugh' } }, p: { heart: { o: 1, y: 56 } } }, post: 1500 }]],
  [['Pourquoi le roman est-il difficile à trouver ?', 'Il n’est plus édité', ['Il est interdit', 'Il coûte trop cher'], '« Out of print » = qui n’est plus édité.'], ['Pourquoi Tom n’a-t-il pas récupéré son livre ?', 'La jeune fille a déménagé', ['Il avait oublié son nom', 'Il n’en avait plus envie'], '« She moved away before I could » : to move away = déménager.'], ['Comment Tom reconnaît-il son livre ?', 'Il reconnaît son écriture', ['Il reconnaît la couverture', 'Il trouve sa photo dedans'], '« That’s my handwriting! » : handwriting = écriture à la main.'], ['Que propose Emma à la fin ?', 'Que Tom aille voir Rose', ['Que Tom revienne demain', 'Que Tom offre le livre'], '« Upstairs » : Rose est à l’étage et prépare le thé (put the kettle on).']])
];
LIST.forEach(s => { const c = t => t.replace(/’/g, "'"); s.beats.forEach(b => { b.fr = c(b.fr); }); s.q.forEach(q => { q.q = c(q.q); q.a = c(q.a); q.w = q.w.map(c); q.why = c(q.why); }); });

/* ───── État à chaque réplique : tout se recalcule, donc on peut sauter n'importe où ───── */
const get = id => LIST.find(s => s.id === id) || null;
const words = t => t.split(/\s+/).length;
const say = (b, slow) => Math.round(Math.max(1300, words(b.en) * 350 + 650) / (slow ? .65 : 1));
const duration = (id, slow) => { const s = get(id); return s ? Math.round(s.beats.reduce((a, b) => a + say(b, slow) + 280 + (b.act.pre || 0) + (b.act.post || 0), 0) / 1000) : 0; };
function begin(s) {
  const st = { a: {}, p: {} };
  for (const k in s.cast) st.a[k] = Object.assign({ x: 0, y: 274, s: .8, face: s.cast[k].flip ? -1 : 1, pose: 'stand', mood: 'neutral', hold: '', hide: 0 }, s.cast[k]);
  for (const k in s.props) st.p[k] = Object.assign({ x: 0, y: 0, o: 1, shake: 0, jump: 0, t: .9 }, s.props[k]);
  return st;
}
function merge(st, c) {
  if (!c) return st;
  for (const k in c.a || {}) { const o = st.a[k], c1 = c.a[k]; if (c1.x != null && c1.x !== o.x && c1.face == null) o.face = c1.x > o.x ? 1 : -1; Object.assign(o, c1); }
  for (const k in c.p || {}) Object.assign(st.p[k], c.p[k]);
  return st;
}
const settle = (st, b) => { merge(st, b.act); if (b.act.s) merge(st, { a: b.act.s }); return merge(st, b.act.t); };

function mount(root, id, o = {}) {
  const s = get(id); if (!s || !root) return null;
  let subs = o.subs || 'none', slow = !!o.slow, i = 0, phase = 0, playing = false, dead = false, run = 0, timers = [], S = begin(s);
  const box = document.createElement('div'); box.className = 'st st-paused';
  const prop = z => Object.keys(s.props).filter(k => (s.props[k].z || 0) === z).map(k => `<g class="st-p" data-p="${k}"><g class="st-in">${s.props[k].svg}</g></g>`).join('');
  box.innerHTML = `<div class="st-screen"><svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mini-film : ${s.title}">${s.set()}${prop(0)}${s.who.map(k => `<g class="st-a" data-a="${k}"><g class="st-dir st-swing">${window.People.fig(k, { look: 5, wear: s.cast[k].wear })}</g></g>`).join('')}${prop(1)}</svg></div><div class="st-sub"></div>`;
  root.innerHTML = ''; root.appendChild(box);
  const sub = box.querySelector('.st-sub'), A = {}, P = {}, seen = {};
  s.who.forEach(k => { A[k] = box.querySelector(`[data-a="${k}"]`); }); Object.keys(s.props).forEach(k => { P[k] = box.querySelector(`[data-p="${k}"]`); });
  const wait = (ms, f) => { const t = setTimeout(f, ms); timers.push(t); return t; };
  const still = () => document.documentElement.dataset.motion === 'reduce' || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);

  function draw(now, talk) {
    box.classList.toggle('st-now', !!now);
    for (const k in S.a) {
      const c = S.a[k], g = A[k], w = seen[k] || {}, dir = g.firstChild, f = dir.firstChild, dist = w.x == null ? 0 : Math.abs(c.x - w.x), walk = !now && dist > 4 && !still(), mv = Math.min(2.200, dist / 105), seated = /^sit/.test(c.pose);
      const pz = talk === k && c.pose === 'stand' ? 'talk' : c.pose, md = talk === k ? 'talk' : c.mood;
      if (dist > 4) g.style.setProperty('--mv', mv + 's');
      g.style.transform = `translate(${c.x}px,${c.y}px) scale(${c.s})`; g.style.opacity = c.hide ? 0 : 1;
      dir.style.transform = `scaleX(${walk ? (c.x > w.x ? 1 : -1) : c.face})`; dir.classList.toggle('st-swing', !c.hold);
      if (w.hold !== c.hold) f.querySelector('[data-j=af3]').innerHTML = c.hold ? X[c.hold] : '';
      if (w.md !== md) window.People.mood(f, k, md, s.cast[k].wear);
      clearTimeout(g.wt); g.classList.remove('st-walk');
      g.classList.toggle('st-wave', pz === 'wave');
      if (walk) { // marche d'abord, pose ensuite
        window.People.pose(f, c.hold ? 'hold' : 'stand'); g.classList.add('st-walk');
        g.wt = wait(mv * 1000, () => { g.classList.remove('st-walk'); dir.style.transform = `scaleX(${c.face})`; window.People.pose(f, pz); });
      } else if (w.pz !== pz || dist > 4) window.People.pose(f, pz);
      seen[k] = { x: c.x, hold: c.hold, md, pz, seated };
    }
    for (const k in S.p) { const c = S.p[k], g = P[k]; g.style.setProperty('--pt', c.t + 's'); g.style.transform = `translate(${c.x}px,${c.y}px)`; g.style.opacity = c.o; g.firstChild.setAttribute('class', 'st-in' + (c.shake ? ' st-shake' : c.jump ? ' st-jump' : '')); }
    if (now) { void box.offsetWidth; box.classList.remove('st-now'); }
  }
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function caption(b, force) {
    const on = b && (subs !== 'none' || force);
    sub.innerHTML = on ? `<i>${window.People.get(b.who).name}</i><b lang="en">${esc(b.en)}</b>${subs === 'fr' ? `<span>${esc(b.fr)}</span>` : ''}` : '';
  }
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const state = v => { playing = v; box.classList.toggle('st-paused', !v); if (o.onstate) o.onstate(v); };
  const upto = n => { S = begin(s); for (let k = 0; k < n; k++) settle(S, s.beats[k]); };
  const voice = who => 'ABC'[s.who.slice().sort((x, y) => first(x) - first(y)).indexOf(who)] || 'A', first = w => s.beats.findIndex(b => b.who === w);

  function beat() {
    const r = ++run, b = s.beats[i], ok = () => r === run && playing && !dead;
    if (!box.isConnected) return stop();
    if (o.onbeat) o.onbeat(i, b);
    const talk = async () => {
      if (!ok()) return;
      phase = 1; if (b.act.s) merge(S, { a: b.act.s });
      draw(false, b.who); caption(b);
      const D = window.Sound, t0 = performance.now(), est = say(b, slow); let heard = false, started = false;
      if (D && D.canSpeak) heard = await D.say(b.en, { slow, voice: voice(b.who), onstart: () => { started = true; } });
      if (!ok()) return;
      if (document.hidden) return pause();
      if (!heard) { // pas de voix : sous-titres obligatoires et durée estimée
        if (started && D.speaking) return pause(); // un autre son a pris la place
        caption(b, true); await new Promise(res => wait(Math.max(300, est - (started ? performance.now() - t0 : 0)), res));
        if (!ok()) return;
      }
      merge(S, b.act.t); draw(false); phase = 0;
      wait((b.act.post || 0) + 280, () => { if (!ok()) return; if (++i < s.beats.length) beat(); else { i = s.beats.length; state(false); caption(null); if (o.onend) o.onend(); } });
    };
    if (phase) return talk();
    merge(S, b.act); draw(false); caption(null);
    wait(b.act.pre || 60, talk);
  }
  function halt() { run++; clear(); if (playing && window.Sound && window.Sound.stop) window.Sound.stop(); }
  function play() { if (dead || playing) return; if (i >= s.beats.length) { i = 0; phase = 0; upto(0); draw(true); } state(true); beat(); }
  function pause() { if (!playing) return; halt(); state(false); if (i < s.beats.length) { upto(i); if (phase) { merge(S, s.beats[i].act); } draw(true); } }
  function seek(n) { const was = playing; halt(); if (was) state(false); i = Math.max(0, Math.min(s.beats.length - 1, n | 0)); phase = 0; upto(i); draw(true); caption(null); if (was) play(); }
  function stop() { if (dead) return; halt(); if (playing) state(false); dead = true; document.removeEventListener('visibilitychange', hid); }
  const hid = () => { if (document.hidden) pause(); };
  document.addEventListener('visibilitychange', hid);
  // image d'attente : les personnages déjà en scène
  merge(S, s.beats[0].act); draw(true); S = begin(s);
  return { play: () => { if (!playing && i === 0 && !phase) { S = begin(s); draw(true); } play(); }, pause, stop, seek, setSubs(m) { subs = m; if (phase) caption(s.beats[i]); }, setSlow(v) { slow = !!v; }, get playing() { return playing; }, get index() { return i; }, get length() { return s.beats.length; } };
}
/* Vignette fixe pour les listes. */
function thumb(id) {
  const s = get(id); if (!s) return ''; const S = merge(begin(s), s.beats[0].act), pr = z => Object.keys(S.p).filter(k => (S.p[k].z || 0) === z && S.p[k].o).map(k => `<g transform="translate(${S.p[k].x} ${S.p[k].y})">${s.props[k].svg}</g>`).join('');
  return `<svg class="sc" viewBox="0 0 480 300" aria-hidden="true">${s.set()}${pr(0)}${s.who.filter(k => !S.a[k].hide).map(k => { const c = S.a[k]; return window.People.fig(k, { x: c.x, y: c.y, s: c.s, flip: c.face < 0, pose: c.pose, mood: c.mood === 'sad' ? 'think' : 'smile', wear: s.cast[k].wear, holdF: X[c.hold] }); }).join('')}${pr(1)}</svg>`;
}
window.Stories = { LIST, get, duration, mount, thumb };
})();
