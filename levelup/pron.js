/* Level Up English — fiches de sons (window.Pron). Contenu seul : aucun score de prononciation.
   IPA britannique d'abord ; « US /…/ » s'ajoute quand la prononciation américaine diffère. */
(function () {
'use strict';
/* ---------- Bouche vue de profil (visage tourné vers la gauche), 200 × 150 ----------
   o = ouverture (6 à 34), lips : n(eutre) | s(ouriant) | r(ond) | b(dent sur la lèvre), t = dos de la langue, v = la gorge vibre, air = souffle */
let uid = 0;
const curve = p => { let d = `M${p[0][0]} ${p[0][1]}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c, f = n => Math.round(n * 10) / 10; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${c[0]} ${c[1]}`; } return d; };
function profile({ o = 16, lips = 'n', t, v, air, cap, z = 20 }, dx = 0) {
  const r = lips === 'r', b = lips === 'b', ux = r ? 40 : lips === 's' ? 52 : 47, ly = b ? 74 : 68 + o, lx = b ? 58 : ux + 2, fl = 88 + o * .55;
  const skin = `M200 0H72C64 12 50 26 33 38c-5 4-2 10 5 11 6 1 9 2 9 6l-2 8 12 6-2 ${o}-6 8c2 8-3 10-3 17 0 12 4 22 16 26 16 5 28 4 40 12 6 5 8 12 9 18H200z`;
  const hole = `M52 66C60 62 66 60 70 56 78 44 92 39 106 40c16 0 28 6 36 18 6 9 14 14 16 26v66h-30L112 122 66 ${fl + 6}C60 ${ly} 56 ${ly} 52 ${ly - 2}z`;
  const tongue = curve([[72, fl + 4], ...t, [146, 112], [150, 150]]) + `L118 150C112 128 92 122 72 ${fl + 4}z`;
  const id = 'pr' + (++uid);
  return `<g transform="translate(${dx} 0)" clip-path="url(#${id})"><clipPath id="${id}"><rect width="200" height="150" rx="22"/></clipPath><path d="${skin}" fill="#E7A988"/><path d="M200 0h-46c18 40 22 96 12 150h34z" fill="#D08F6E"/><path d="M72 0C64 12 50 26 33 38l6-1C54 28 72 16 82 0z" fill="#F7C9AE"/><path d="${hole}" fill="#14204F"/>
<path d="${tongue}" fill="#FF7A6B"/><path d="${curve(t)}" fill="none" stroke="#FFB0A6" stroke-width="4" stroke-linecap="round"/>
<path d="M58 58h9v13a4.500 4.500 0 0 1-9 0z" fill="#fff"/><path d="M64 58h3v13a4 4 0 0 1-2 3z" fill="#CBD6F7"/>${b ? '' : `<path d="M60 ${ly + 6}h9v-13a4.500 4.500 0 0 0-9 0z" fill="#fff"/><path d="M66 ${ly + 6}h3v-13a4 4 0 0 0-2-3z" fill="#CBD6F7"/>`}
<rect x="${ux - 9}" y="${r ? 57 : 58}" width="${r ? 22 : 17}" height="${r ? 14 : 12}" rx="6.500" fill="#D9503F"/><rect x="${ux - 7}" y="${r ? 59 : 60}" width="8" height="4" rx="2" fill="#FF9C90"/><rect x="${lx - 9}" y="${ly}" width="${r ? 22 : 17}" height="${r ? 14 : 12}" rx="6.500" fill="#D9503F"/><rect x="${lx - 7}" y="${ly + 2}" width="8" height="4" rx="2" fill="#FF9C90"/>
${air ? `<g fill="none" stroke="#17B877" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"><path d="M30 ${70 + o / 2}H8M15 ${63 + o / 2}l-8 7 8 7"/>${air > 1 ? `<path d="M30 ${84 + o / 2}H16"/>` : ''}</g>` : ''}
${v ? '<g fill="none" stroke="#FFC861" stroke-width="4" stroke-linecap="round"><path d="M172 118q6 7 0 14M181 113q9 12 0 24M190 108q12 17 0 34"/></g>' : ''}</g>${cap ? `<text x="${dx + 100}" y="${155 + z * .95}" text-anchor="middle" font-size="${z}" font-weight="600" fill="currentColor" font-family="Lexend,sans-serif">${cap}</text>` : ''}`;
}
const wrap = (w, alt, s, h = 150) => `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${Math.min(w, 420)}px;height:auto" role="img" aria-label="${alt}">${s}</svg>`;
const one = (alt, p) => wrap(200, alt, profile(p), p.cap ? 184 : 150);
const two = (alt, a, b) => wrap(420, alt, profile(a) + profile(b, 220), 184);
/* Schémas de rythme : bulles grandes (fort) et petites (faible), ou courbe de la voix */
const txt = (x, y, s, z = 15, w = 600) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" font-weight="${w}" fill="currentColor" font-family="Lexend,sans-serif">${s}</text>`;
const beats = (alt, rows) => wrap(300, alt, rows.map((row, j) => { const st = 290 / row.length; return row.map(([s, big], i) => { const x = 5 + st * (i + .5), y = 32 + j * 92; return `<circle cx="${x}" cy="${y}" r="${big ? 24 : 9}" fill="${big ? '#7A4DFF' : '#8FB0FF'}"/>${big ? `<path d="M${x - 14} ${y - 6}q3-9 12-11" stroke="#C9B6FF" stroke-width="4" stroke-linecap="round" fill="none"/>` : ''}` + txt(x, y + 46, s, big ? 17 : 14.5, big ? 700 : 500); }).join(''); }).join(''), rows.length * 92);
const line = (d, x, y, a) => `<path d="${d}" fill="none" stroke="#7A4DFF" stroke-width="7" stroke-linecap="round"/><path d="M-9 -9L0 0L-9 9" transform="translate(${x} ${y}) rotate(${a})" fill="none" stroke="#7A4DFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;

const T = { // dos de la langue, de la pointe vers la gorge
  th: [[52, 77], [66, 77], [90, 76], [118, 82]], mid: [[76, 90], [90, 78], [110, 74], [130, 84]], r: [[80, 64], [88, 74], [104, 80], [126, 68]], i: [[72, 84], [84, 56], [100, 50], [128, 74]], ii: [[74, 88], [86, 68], [102, 61], [128, 78]],
  u: [[88, 92], [104, 76], [126, 55], [142, 78]], uu: [[82, 91], [100, 76], [120, 64], [138, 82]], ng: [[80, 94], [100, 82], [128, 50], [143, 68]], ae: [[74, 98], [88, 86], [106, 84], [130, 92]], ah: [[84, 106], [102, 100], [122, 92], [140, 98]], uh: [[80, 96], [96, 86], [114, 80], [134, 90]], o: [[90, 102], [106, 94], [128, 80], [143, 92]]
};

const LIST = [
{ id: 'i', lvl: 1, title: 'Le i court et le i long', ipa: '/ɪ/ et /iː/', tip: 'Pour le i court, relâche tout : la bouche est molle, le son est bref, entre « i » et « é ». Pour le i long, souris et tiens le son.',
  mouth: two('À gauche, i court : langue un peu basse et lèvres détendues. À droite, i long : langue haute et sourire.', { o: 16, t: T.ii, v: 1, cap: 'court : ship' }, { o: 9, lips: 's', t: T.i, v: 1, cap: 'long : sheep' }),
  trap: 'Le « i » français est entre les deux. Si tu l’utilises partout, « ship » et « sheep » deviennent pareils.',
  words: [['ship', '/ʃɪp/', 'bateau'], ['sheep', '/ʃiːp/', 'mouton'], ['big', '/bɪɡ/', 'grand'], ['key', '/kiː/', 'clé'], ['minute', '/ˈmɪnɪt/', 'minute'], ['people', '/ˈpiːpəl/', 'gens']],
  pairs: [['ship', 'sheep', 'bateau', 'mouton'], ['live', 'leave', 'vivre', 'partir'], ['sit', 'seat', 's’asseoir', 'siège'], ['fill', 'feel', 'remplir', 'ressentir']],
  sents: [['Please sit on this seat.', 'Assieds-toi sur ce siège, s’il te plaît.'], ['The big ship leaves at six.', 'Le grand bateau part à six heures.'], ['We need these keys.', 'Nous avons besoin de ces clés.']] },
{ id: 'h', lvl: 1, title: 'Le h qui souffle', ipa: '/h/', tip: 'Ouvre la bouche et souffle doucement, comme pour faire de la buée sur une vitre. La gorge ne vibre pas.',
  mouth: one('Bouche entrouverte, langue au repos, un souffle sort de la bouche.', { o: 20, t: T.mid, air: 2 }),
  trap: 'En français, le h ne s’entend pas. En anglais, l’oublier change le mot : « hair » devient « air ». Et n’en ajoute pas devant « and » ou « old ».',
  words: [['house', '/haʊs/', 'maison'], ['hello', '/həˈləʊ/ US /həˈloʊ/', 'bonjour'], ['hungry', '/ˈhʌŋɡri/', 'qui a faim'], ['help', '/help/', 'aider'], ['behind', '/bɪˈhaɪnd/', 'derrière'], ['hour', '/ˈaʊə/ US /ˈaʊər/', 'heure (h muet)']],
  pairs: [['hair', 'air', 'cheveux', 'air'], ['heat', 'eat', 'chaleur', 'manger'], ['hold', 'old', 'tenir', 'vieux'], ['hand', 'and', 'main', 'et']],
  sents: [['How can I help him?', 'Comment puis-je l’aider ?'], ['He has a house on a hill.', 'Il a une maison sur une colline.'], ['Her hat is behind her.', 'Son chapeau est derrière elle.']] },
{ id: 'th', lvl: 1, title: 'Les deux sons th', ipa: '/θ/ et /ð/', tip: 'Pose le bout de la langue entre les dents, sans la mordre, et souffle. Pour « think », seul l’air passe. Pour « this », la gorge vibre aussi : pose un doigt dessus pour le sentir.',
  mouth: two('Le bout de la langue passe entre les dents. À gauche, souffle seul. À droite, la gorge vibre.', { o: 14, t: T.th, air: 2, cap: 'souffle : think' }, { o: 14, t: T.th, air: 1, v: 1, cap: 'vibre : this' }),
  trap: 'On a envie de dire « sink » ou « zis ». Vérifie : ta langue doit toucher tes dents du haut.',
  words: [['think', '/θɪŋk/', 'penser'], ['three', '/θriː/', 'trois'], ['month', '/mʌnθ/', 'mois'], ['this', '/ðɪs/', 'ceci'], ['mother', '/ˈmʌðə/ US /ˈmʌðər/', 'mère'], ['with', '/wɪð/ US /wɪθ/', 'avec']],
  pairs: [['think', 'sink', 'penser', 'évier'], ['three', 'tree', 'trois', 'arbre'], ['mouth', 'mouse', 'bouche', 'souris'], ['they', 'day', 'ils / elles', 'jour']],
  sents: [['I think this is the third month.', 'Je pense que c’est le troisième mois.'], ['My mother has three brothers.', 'Ma mère a trois frères.'], ['Thanks for everything.', 'Merci pour tout.']] },
{ id: 'r', lvl: 1, title: 'Le r anglais', ipa: '/r/', tip: 'Recule la langue et lève un peu la pointe, sans toucher le palais. Arrondis légèrement les lèvres. Rien ne frotte dans la gorge.',
  mouth: one('La pointe de la langue se lève sans toucher le palais, les lèvres sont un peu arrondies.', { o: 14, lips: 'r', t: T.r, v: 1 }),
  trap: 'Le r français gratte au fond de la gorge. L’anglais, lui, est doux. En anglais britannique, le r à la fin d’un mot ne s’entend pas : « car » se dit /kɑː/.',
  words: [['red', '/red/', 'rouge'], ['right', '/raɪt/', 'droite / juste'], ['room', '/ruːm/', 'pièce'], ['train', '/treɪn/', 'train'], ['sorry', '/ˈsɒri/ US /ˈsɑːri/', 'désolé / désolée'], ['car', '/kɑː/ US /kɑːr/', 'voiture']],
  pairs: [['right', 'white', 'juste', 'blanc'], ['run', 'one', 'courir', 'un'], ['ring', 'wing', 'bague', 'aile'], ['rest', 'west', 'repos', 'ouest']],
  sents: [['The red room is on the right.', 'La pièce rouge est à droite.'], ['Run, the train is ready!', 'Cours, le train est prêt !'], ["I'm really sorry.", 'Je suis vraiment désolé.']] },
{ id: 'schwa', lvl: 2, title: 'Le petit son mou : le schwa', ipa: '/ə/', tip: 'Ne fais presque rien : bouche à peine ouverte, langue au repos. C’est un « e » très court, comme dans « le ». C’est le son le plus fréquent de l’anglais.',
  mouth: one('Bouche à peine ouverte, langue au repos au milieu.', { o: 11, t: T.mid, v: 1 }),
  trap: 'On a envie de lire toutes les voyelles comme elles s’écrivent. Dans une syllabe faible, a, e, o et u deviennent souvent ce petit son.',
  words: [['about', '/əˈbaʊt/', 'à propos de'], ['banana', '/bəˈnɑːnə/ US /bəˈnænə/', 'banane'], ['teacher', '/ˈtiːtʃə/ US /ˈtiːtʃər/', 'prof'], ['doctor', '/ˈdɒktə/ US /ˈdɑːktər/', 'médecin'], ['today', '/təˈdeɪ/', 'aujourd’hui'], ['problem', '/ˈprɒbləm/ US /ˈprɑːbləm/', 'problème']],
  pairs: [['teach', 'teacher', 'enseigner', 'prof'], ['drive', 'driver', 'conduire', 'personne qui conduit'], ['clean', 'cleaner', 'propre', 'plus propre'], ['long', 'longer', 'long', 'plus long']],
  sents: [['The doctor is here today.', 'Le médecin est là aujourd’hui.'], ['My sister is a teacher.', 'Ma sœur est prof.'], ['It is about a problem at work.', 'Il s’agit d’un problème au travail.']] },
{ id: 'ng', lvl: 2, title: 'La fin en -ng', ipa: '/ŋ/', tip: 'Colle l’arrière de la langue au fond du palais, là où tu fais « k ». Laisse l’air sortir par le nez. La bouche reste ouverte.',
  mouth: one('L’arrière de la langue touche le fond du palais, l’air sort par le nez.', { o: 18, t: T.ng, v: 1 }),
  trap: 'N’ajoute pas de « g » dur ni de « ge » à la fin : « working » s’arrête dans le nez, comme la fin de « parking » en français.',
  words: [['sing', '/sɪŋ/', 'chanter'], ['long', '/lɒŋ/ US /lɔːŋ/', 'long'], ['morning', '/ˈmɔːnɪŋ/ US /ˈmɔːrnɪŋ/', 'matin'], ['working', '/ˈwɜːkɪŋ/ US /ˈwɜːrkɪŋ/', 'en train de travailler'], ['bank', '/bæŋk/', 'banque'], ['finger', '/ˈfɪŋɡə/ US /ˈfɪŋɡər/', 'doigt (ici, le g s’entend)']],
  pairs: [['win', 'wing', 'gagner', 'aile'], ['thin', 'thing', 'mince', 'chose'], ['sin', 'sing', 'péché', 'chanter'], ['ran', 'rang', 'a couru', 'a sonné']],
  sents: [["I'm working this morning.", 'Je travaille ce matin.'], ['She is singing a long song.', 'Elle chante une longue chanson.'], ['He is wearing a ring.', 'Il porte une bague.']] },
{ id: 's', lvl: 2, title: 'Les trois sons du -s final', ipa: '/s/, /z/ et /ɪz/', tip: 'Après p, t, k et f : un « s » qui siffle (books). Après une voyelle ou un son qui vibre : un « z » (dogs, plays). Après s, z, ch, sh ou ge : ajoute « iz », une syllabe de plus (watches).',
  mouth: beats('Books : une syllabe. Dogs : une syllabe. Watches : deux syllabes, la première forte.', [[['books /s/', 1], ['dogs /z/', 1]], [['watch', 1], ['es /ɪz/', 0]]]),
  trap: 'En français, le s du pluriel ne s’entend pas. En anglais, il faut toujours l’entendre, sinon on comprend un seul objet.',
  words: [['books', '/bʊks/', 'livres'], ['stops', '/stɒps/ US /stɑːps/', 's’arrête'], ['dogs', '/dɒɡz/ US /dɔːɡz/', 'chiens'], ['plays', '/pleɪz/', 'joue'], ['watches', '/ˈwɒtʃɪz/ US /ˈwɑːtʃɪz/', 'regarde / montres'], ['buses', '/ˈbʌsɪz/', 'bus (pluriel)']],
  pairs: [['cat', 'cats', 'un chat', 'des chats'], ['ice', 'eyes', 'glace', 'yeux'], ['price', 'prize', 'prix à payer', 'prix à gagner'], ['box', 'boxes', 'une boîte', 'des boîtes']],
  sents: [['She plays with her cats.', 'Elle joue avec ses chats.'], ['He watches two films.', 'Il regarde deux films.'], ['The bus stops near the shops.', 'Le bus s’arrête près des magasins.']] },
{ id: 'ed', lvl: 4, title: 'Les trois sons de -ed', ipa: '/t/, /d/ et /ɪd/', tip: 'Après p, k, f, s, ch ou sh : un simple « t » (worked). Après une voyelle ou un son qui vibre : un « d » (played). Après t ou d seulement : « id », une syllabe de plus (wanted).',
  mouth: beats('Worked : une syllabe. Played : une syllabe. Wanted : deux syllabes, la première forte.', [[['worked /t/', 1], ['played /d/', 1]], [['want', 1], ['ed /ɪd/', 0]]]),
  trap: 'Ne dis pas « work-ed » en deux morceaux. Le e ne s’entend pas, sauf après t ou d.',
  words: [['worked', '/wɜːkt/ US /wɜːrkt/', 'a travaillé'], ['stopped', '/stɒpt/ US /stɑːpt/', 's’est arrêté'], ['played', '/pleɪd/', 'a joué'], ['called', '/kɔːld/', 'a appelé'], ['wanted', '/ˈwɒntɪd/ US /ˈwɑːntɪd/', 'voulait'], ['needed', '/ˈniːdɪd/', 'avait besoin']],
  pairs: [['play', 'played', 'jouer (présent)', 'joué (passé)'], ['call', 'called', 'appeler (présent)', 'appelé (passé)'], ['work', 'worked', 'travailler (présent)', 'travaillé (passé)'], ['want', 'wanted', 'vouloir (présent)', 'voulu (passé)']],
  sents: [['I worked late and called a taxi.', 'J’ai travaillé tard et j’ai appelé un taxi.'], ['We played cards all evening.', 'Nous avons joué aux cartes toute la soirée.'], ['She wanted to help.', 'Elle voulait aider.']] },
{ id: 'u', lvl: 3, title: 'Le ou court et le ou long', ipa: '/ʊ/ et /uː/', tip: 'Pour le son court (good), les lèvres sont à peine rondes et molles : c’est bref. Pour le son long (food), arrondis bien les lèvres et tiens le son.',
  mouth: two('À gauche, son court : lèvres détendues. À droite, son long : lèvres rondes en avant, langue haute au fond.', { o: 14, t: T.uu, v: 1, cap: 'court : good' }, { o: 9, lips: 'r', t: T.u, v: 1, cap: 'long : food' }),
  trap: 'Les deux s’écrivent souvent « oo ». « Good » et « food » ne riment pas. Et ce n’est jamais le « u » français de « lune ».',
  words: [['good', '/ɡʊd/', 'bon'], ['food', '/fuːd/', 'nourriture'], ['book', '/bʊk/', 'livre'], ['school', '/skuːl/', 'école'], ['put', '/pʊt/', 'mettre'], ['blue', '/bluː/', 'bleu']],
  pairs: [['full', 'fool', 'plein', 'idiot'], ['pull', 'pool', 'tirer', 'piscine'], ['look', 'Luke', 'regarder', 'Luke (prénom)'], ['soot', 'suit', 'suie', 'costume']],
  sents: [['The food is good.', 'La nourriture est bonne.'], ['Put the blue book here.', 'Mets le livre bleu ici.'], ['The school pool is full.', 'La piscine de l’école est pleine.']] },
{ id: 'o', lvl: 3, title: 'Le o bref et le o qui glisse', ipa: '/ɒ/ et /əʊ/ US /ɑː/ et /oʊ/', tip: 'Pour « hot », ouvre bien la bouche : le son est bref. Pour « home », pars d’une bouche détendue, puis ferme en rond : le son glisse vers « ou ».',
  mouth: two('À gauche, bouche ouverte et un peu ronde. À droite, les lèvres se ferment en rond à la fin.', { o: 30, lips: 'r', t: T.o, v: 1, cap: 'bref : hot' }, { o: 11, lips: 'r', t: T.uu, v: 1, cap: 'fin : home' }),
  trap: 'Le « o » français reste fixe. En anglais, « no », « home » et « phone » bougent. « Want » et « won’t » veulent dire presque le contraire : fais bien la différence.',
  words: [['hot', '/hɒt/ US /hɑːt/', 'chaud'], ['home', '/həʊm/ US /hoʊm/', 'maison (chez soi)'], ['job', '/dʒɒb/ US /dʒɑːb/', 'travail'], ['phone', '/fəʊn/ US /foʊn/', 'téléphone'], ['stop', '/stɒp/ US /stɑːp/', 'arrêter'], ['cold', '/kəʊld/ US /koʊld/', 'froid']],
  pairs: [['not', 'note', 'ne… pas', 'note'], ['want', "won't", 'vouloir', 'ne… pas (futur)'], ['cost', 'coast', 'coût', 'côte (mer)'], ['hop', 'hope', 'sautiller', 'espérer']],
  sents: [["Don't go home alone.", 'Ne rentre pas seul à la maison.'], ['The coffee is hot, the milk is cold.', 'Le café est chaud, le lait est froid.'], ["I hope it won't cost a lot.", 'J’espère que ça ne coûtera pas cher.']] },
{ id: 'wv', lvl: 3, title: 'W ou v', ipa: '/w/ et /v/', tip: 'Pour w, fais un petit rond avec les lèvres, comme au début de « oui ». Pour v, pose les dents du haut sur la lèvre du bas, comme en français.',
  mouth: two('À gauche, w : lèvres rondes en avant. À droite, v : les dents du haut touchent la lèvre du bas.', { o: 6, lips: 'r', t: T.u, v: 1, cap: 'lèvres : west' }, { o: 8, lips: 'b', t: T.mid, v: 1, air: 1, cap: 'dents : vest' }),
  trap: 'Le w de « wagon » se dit « v » en français. En anglais, jamais : le w est toujours rond.',
  words: [['water', '/ˈwɔːtə/ US /ˈwɑːtər/', 'eau'], ['window', '/ˈwɪndəʊ/ US /ˈwɪndoʊ/', 'fenêtre'], ['work', '/wɜːk/ US /wɜːrk/', 'travail'], ['very', '/ˈveri/', 'très'], ['voice', '/vɔɪs/', 'voix'], ['seven', '/ˈsevən/', 'sept']],
  pairs: [['west', 'vest', 'ouest', 'maillot de corps'], ['wet', 'vet', 'mouillé', 'vétérinaire'], ['wine', 'vine', 'vin', 'vigne'], ['wheel', 'veal', 'roue', 'viande de veau']],
  sents: [['The water is very warm.', 'L’eau est très chaude.'], ['We work seven days a week.', 'Nous travaillons sept jours par semaine.'], ['The vet washed his van.', 'Le vétérinaire a lavé sa camionnette.']] },
{ id: 'a', lvl: 4, title: 'Les trois sons proches du a', ipa: '/æ/, /ʌ/ et /ɑː/', tip: 'Pour « cat », ouvre grand et étire les lèvres, entre « a » et « è ». Pour « cup », bouche à moitié ouverte, son très bref. Pour « car », ouvre grand, langue basse, et tiens le son.',
  mouth: wrap(630, 'Trois bouches. Cat : grande ouverture, langue en avant. Cup : ouverture moyenne, langue au milieu. Car : grande ouverture, langue basse et en arrière.', profile({ o: 28, lips: 's', t: T.ae, v: 1, cap: '/æ/ cat', z: 30 }) + profile({ o: 18, t: T.uh, v: 1, cap: '/ʌ/ cup', z: 30 }, 215) + profile({ o: 32, t: T.ah, v: 1, cap: "/ɑː/ car", z: 30 }, 430), 194),
  trap: 'Avec un seul « a » français, « cat » et « cut » se confondent. Le u de « cup » et « bus » n’est ni « u » ni « eu ».',
  words: [['cat', '/kæt/', 'chat'], ['man', '/mæn/', 'homme'], ['cup', '/kʌp/', 'tasse'], ['bus', '/bʌs/', 'bus'], ['father', '/ˈfɑːðə/ US /ˈfɑːðər/', 'père'], ['park', '/pɑːk/ US /pɑːrk/', 'parc']],
  pairs: [['cat', 'cut', 'chat', 'couper'], ['ran', 'run', 'a couru', 'courir'], ['hat', 'heart', 'chapeau', 'cœur'], ['match', 'march', 'match', 'marcher au pas']],
  sents: [['My father has a black cat.', 'Mon père a un chat noir.'], ['The man ran to the bus.', 'L’homme a couru vers le bus.'], ['There is a cup in the car.', 'Il y a une tasse dans la voiture.']] },
{ id: 'mute', lvl: 4, title: 'Les lettres muettes', ipa: 'k, w, l, t, b… sans aucun son', tip: 'Certaines lettres s’écrivent mais ne se disent pas. Repère les groupes : kn se dit « n », wr se dit « r », mb à la fin se dit « m ».',
  mouth: wrap(300, 'Know : le k ne se dit pas. Write : le w ne se dit pas. Lamb : le b ne se dit pas.', [['know', 0], ['write', 0], ['lamb', 3]].map(([full, mute], i) => { const x0 = 150 - full.length * 14, y = 34 + i * 48; return full.split('').map((c, k) => { const x = x0 + 14 + k * 28, q = k === mute; return `<rect x="${x - 13}" y="${y - 24}" width="26" height="36" rx="8" fill="${q ? '#8C97C9' : '#7A4DFF'}" opacity="${q ? .45 : 1}"/><text x="${x}" y="${y + 1}" text-anchor="middle" font-size="19" font-weight="700" fill="${q ? 'currentColor' : '#fff'}" font-family="Lexend,sans-serif">${c}</text>${q ? `<path d="M${x - 9} ${y + 6}l18-24" stroke="#E8614F" stroke-width="3.500" stroke-linecap="round"/>` : ''}`; }).join(''); }).join(''), 152),
  trap: 'Ne lis pas toutes les lettres. « Wednesday » n’a que deux syllabes, et « know » n’a pas de k.',
  words: [['know', '/nəʊ/ US /noʊ/', 'savoir'], ['write', '/raɪt/', 'écrire'], ['listen', '/ˈlɪsən/', 'écouter'], ['Wednesday', '/ˈwenzdeɪ/', 'mercredi'], ['walk', '/wɔːk/', 'marcher'], ['island', '/ˈaɪlənd/', 'île']],
  pairs: [['know', 'now', 'savoir', 'maintenant'], ['lamb', 'lamp', 'agneau', 'lampe'], ['comb', 'come', 'peigne', 'venir'], ['knot', 'note', 'nœud', 'note']],
  sents: [['Listen and write the answer.', 'Écoute et écris la réponse.'], ['I know this island.', 'Je connais cette île.'], ['We walk to work on Wednesdays.', 'Le mercredi, nous allons au travail à pied.']] },
{ id: 'mot', lvl: 5, title: 'L’accent dans le mot', ipa: 'le signe ˈ se place avant la syllabe forte', tip: 'Dans chaque mot long, une syllabe est plus forte, plus longue et plus haute. Tape dans tes mains sur cette syllabe et avale un peu les autres.',
  mouth: beats('Computer : la deuxième syllabe est forte. Vegetable : la première syllabe est forte.', [[['com', 0], ['PU', 1], ['ter', 0]], [['VEG', 1], ['ta', 0], ['ble', 0]]]),
  trap: 'En français, on appuie toujours sur la fin du mot. En anglais, la place change selon le mot. Une syllabe forte au mauvais endroit peut rendre le mot incompréhensible.',
  words: [['table', '/ˈteɪbəl/', 'table'], ['hotel', '/həʊˈtel/ US /hoʊˈtel/', 'hôtel'], ['important', '/ɪmˈpɔːtənt/ US /ɪmˈpɔːrtənt/', 'important'], ['computer', '/kəmˈpjuːtə/ US /kəmˈpjuːtər/', 'ordinateur'], ['vegetable', '/ˈvedʒtəbəl/', 'légume'], ['information', '/ˌɪnfəˈmeɪʃən/ US /ˌɪnfərˈmeɪʃən/', 'information(s)']],
  pairs: [['thirteen', 'thirty', '13', '30'], ['fourteen', 'forty', '14', '40'], ['fifteen', 'fifty', '15', '50'], ['sixteen', 'sixty', '16', '60']],
  sents: [['The hotel has thirty rooms.', 'L’hôtel a trente chambres.'], ['This information is important.', 'Cette information est importante.'], ['I need a new computer.', 'J’ai besoin d’un nouvel ordinateur.']] },
{ id: 'phrase', lvl: 5, title: 'Le rythme de la phrase', ipa: 'mots forts et mots faibles', tip: 'Appuie sur les mots qui portent le sens : noms, verbes, adjectifs, négations. Passe vite sur les petits mots comme to, of, and, can : leur voyelle devient toute molle.',
  mouth: beats('I WANT to GO to the SHOP : want, go et shop sont forts, les autres mots sont faibles.', [[['I', 0], ['WANT', 1], ['to', 0], ['GO', 1], ['to the', 0], ['SHOP', 1]]]),
  trap: 'En français, toutes les syllabes ont presque la même force. En anglais, si tu appuies sur « can », on peut croire que tu dis « can’t ».',
  words: [['and', '/ən/ (forme faible)', 'et'], ['can', '/kən/ (forme faible)', 'pouvoir'], ['of', '/əv/ (forme faible)', 'de'], ['to', '/tə/ (forme faible)', 'à / pour'], ['for', '/fə/ US /fər/ (forme faible)', 'pour'], ['but', '/bət/ (forme faible)', 'mais']],
  pairs: [['I can swim.', "I can't swim.", 'Je sais nager.', 'Je ne sais pas nager.'], ['She can come.', "She can't come.", 'Elle peut venir.', 'Elle ne peut pas venir.'], ['We can wait.', "We can't wait.", 'Nous pouvons attendre.', 'Nous avons hâte.'], ['He can drive.', "He can't drive.", 'Il sait conduire.', 'Il ne sait pas conduire.']],
  sents: [['I want to go to the shop.', 'Je veux aller au magasin.'], ['Can I have a cup of tea?', 'Puis-je avoir une tasse de thé ?'], ['Fish and chips for two, please.', 'Un poisson-frites pour deux, s’il vous plaît.']] },
{ id: 'question', lvl: 5, title: 'La voix monte ou descend', ipa: 'la mélodie des questions', tip: 'Question à laquelle on répond oui ou non : la voix monte à la fin. Question avec what, where, when, why ou how : la voix descend souvent à la fin.',
  mouth: wrap(300, 'Are you ready : la voix monte à la fin. Where are you : la voix descend à la fin.', line('M22 48C60 52 92 48 128 14', 128, 14, -46) + txt(75, 82, 'Are you ready?', 15) + line('M178 20C206 6 232 16 276 50', 276, 50, 38) + txt(226, 82, 'Where are you?', 15) + txt(75, 106, 'oui ou non : ça monte', 12.5, 500) + txt(226, 106, 'mot en wh- : ça descend', 12.5, 500), 114),
  trap: 'En français, on monte presque à chaque question. En anglais, « Where do you live? » qui monte beaucoup donne l’impression que tu n’as pas entendu la réponse.',
  words: [['what', '/wɒt/ US /wʌt/', 'quoi / quel'], ['where', '/weə/ US /wer/', 'où'], ['when', '/wen/', 'quand'], ['why', '/waɪ/', 'pourquoi'], ['who', '/huː/', 'qui'], ['how', '/haʊ/', 'comment']],
  pairs: [["You're ready.", "You're ready?", 'affirmation', 'question'], ["It's free.", "It's free?", 'affirmation', 'question'], ['She left.', 'She left?', 'affirmation', 'question'], ['He works here.', 'He works here?', 'affirmation', 'question']],
  sents: [['Are you ready?', 'Es-tu prêt ? (la voix monte)'], ['Where do you live?', 'Où habites-tu ? (la voix descend)'], ['Do you want tea or coffee?', 'Tu veux du thé ou du café ? (monte sur tea, descend sur coffee)']] },
{ id: 'lien', lvl: 7, title: 'Les mots collés et raccourcis', ipa: '/tɜː nɪ tɒf/ pour « turn it off »', tip: 'Quand un mot finit par une consonne et que le suivant commence par une voyelle, colle-les : « turn it off » se dit « tur-ni-toff ». À l’oral rapide, « going to » devient « gonna ».',
  mouth: wrap(300, 'Turn it off : le n se colle à it, le t se colle à off.', [['turn', 52, 78], ['it', 150, 50], ['off', 242, 66]].map(([s, x, w]) => `<rect x="${x - w / 2}" y="18" width="${w}" height="44" rx="13" fill="#7A4DFF"/><path d="M${x - w / 2 + 10} 27h${w - 24}" stroke="#B79CFF" stroke-width="4" stroke-linecap="round"/><text x="${x}" y="49" text-anchor="middle" font-size="19" font-weight="700" fill="#fff" font-family="Lexend,sans-serif">${s}</text>`).join('') + '<g fill="none" stroke="#17B877" stroke-width="5" stroke-linecap="round"><path d="M80 70q28 20 54 0M166 70q26 20 52 0"/></g>' + txt(150, 112, 'tur · ni · toff', 18), 122),
  trap: 'Sépare les mots et tu comprendras mal les films. Reconnais « gonna » et « wanna » à l’oreille, mais écris « going to » et « want to » dans un devoir ou un mail professionnel.',
  words: [['gonna', '/ˈɡənə/', 'aller (futur) = going to'], ['wanna', '/ˈwɒnə/ US /ˈwɑːnə/', 'vouloir = want to'], ['gotta', '/ˈɡɒtə/ US /ˈɡɑːtə/', 'devoir = (have) got to'], ['kinda', '/ˈkaɪndə/', 'plutôt = kind of'], ["I'll", '/aɪl/', 'je vais (futur) = I will'], ["don't", '/dəʊnt/ US /doʊnt/', 'ne… pas = do not']],
  pairs: [['going to', 'gonna', 'forme complète', 'forme rapide'], ['want to', 'wanna', 'forme complète', 'forme rapide'], ['got to', 'gotta', 'forme complète', 'forme rapide'], ['kind of', 'kinda', 'forme complète', 'forme rapide']],
  sents: [['Turn it off.', 'Éteins-le.'], ['Pick it up and give it to me.', 'Ramasse-le et donne-le-moi.'], ['What are you going to do?', 'Qu’est-ce que tu vas faire ?']] },
{ id: 'gbus', lvl: 6, title: 'Anglais britannique ou américain', ipa: '/dɑːns/ ou /dæns/', tip: 'Les deux sont justes. Au Royaume-Uni, le r final ne s’entend pas et « dance » a un a long. Aux États-Unis, on dit tous les r, et le t de « better » ressemble à un d très rapide.',
  mouth: two('Le mot dance. À gauche, britannique : langue basse et en arrière. À droite, américain : langue plus en avant, lèvres étirées.', { o: 32, t: T.ah, v: 1, cap: 'GB : dance /ɑː/' }, { o: 28, lips: 's', t: T.ae, v: 1, cap: 'US : dance /æ/' }),
  trap: 'Pas besoin d’imiter un accent parfait. Choisis une version et garde-la : on te comprendra partout. À l’écoute, entraîne-toi avec les deux.',
  words: [['dance', '/dɑːns/ US /dæns/', 'danser'], ['bath', '/bɑːθ/ US /bæθ/', 'bain'], ['tomato', '/təˈmɑːtəʊ/ US /təˈmeɪtoʊ/', 'tomate'], ['better', '/ˈbetə/ US /ˈbeɾər/', 'mieux'], ['schedule', '/ˈʃedjuːl/ US /ˈskedʒuːl/', 'planning'], ['garage', '/ˈɡærɑːʒ/ US /ɡəˈrɑːʒ/', 'garage']],
  pairs: [['lift', 'elevator', 'ascenseur (GB)', 'ascenseur (US)'], ['holiday', 'vacation', 'vacances (GB)', 'vacances (US)'], ['flat', 'apartment', 'appartement (GB)', 'appartement (US)'], ['biscuit', 'cookie', 'biscuit (GB)', 'biscuit (US)']],
  sents: [["I can't dance.", 'Je ne sais pas danser.'], ['I feel better after a bath.', 'Je me sens mieux après un bain.'], ['The car is in the garage.', 'La voiture est dans le garage.']] }
];

/* Espaces insécables du français : pas de « ou de ? seul en début de ligne. */
const nb = s => s.replace(/« /g, '«\u00a0').replace(/ ([»?!:;])/g, '\u00a0$1');
LIST.forEach(p => { p.tip = nb(p.tip); p.trap = nb(p.trap); p.words.forEach(w => { w[2] = nb(w[2]); }); p.pairs.forEach(w => { w[2] = nb(w[2]); w[3] = nb(w[3]); }); p.sents.forEach(w => { w[1] = nb(w[1]); }); });

/* Pron.words("She works here.") → [{w, ipa, ids}] : IPA si le mot est dans une fiche ('' sinon), ids = fiches utiles pour ce mot.
   Repérage par l'orthographe, limité aux cas sûrs : ids vide ne veut pas dire « facile ». */
const know = {}; LIST.forEach(p => p.words.forEach(([w, ipa]) => { know[w.toLowerCase()] = { ipa, id: p.id }; }));
const words = s => (String(s || '').replace(/[’‘]/g, "'").match(/[A-Za-z]+(?:'[A-Za-z]+)*/g) || []).map(w => {
  const l = w.toLowerCase(), k = know[l], ids = k ? [k.id] : [], add = (c, id) => { if (c && !ids.includes(id)) ids.push(id); };
  add(/th/.test(l) && !/^(thomas|thames|thai|thailand|theresa|asthma)$|hth|[a-z]*thouse$/.test(l), 'th');
  add(/^h/.test(l) && !/^(hour|hours|hourly|honest|honestly|honesty|honou?r.*|heir.*)$/.test(l), 'h');
  add(/^(w[aeiou]|wh(?!o(le|se|m|ever)?$))/.test(l) && !/^who/.test(l), 'wv');
  add(/^r/.test(l), 'r'); add(/^(kn|wr)|mb$/.test(l), 'mute'); add(/ing$/.test(l), 'ng');
  return { w, ipa: k ? k.ipa : '', ids };
});
window.Pron = { LIST, words };
})();
