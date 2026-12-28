/* Kelvin, la mascotte : personnage SVG articulé (10 évolutions, 13 humeurs, garde-robe) + effets de récompense (Fx).
   Repère de dessin : 200 x 220, sol à y = 206, axe du corps à x = 100 (x = 0 dans le groupe principal). */
(function () {
'use strict';
let uid = 0;
const NUIT = '#14204F', r1 = n => Math.round(n * 10) / 10;
/* ---------- petits outils de dessin ---------- */
const p = (d, f, x = '') => `<path d="${d}" fill="${f}"${x}/>`;
const ln = (d, s, w = 3, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const ci = (x, y, r, f, o = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${f}"${o}/>`;
const el = (x, y, a, b, f, o = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${f}"${o}/>`;
const rr = (x, y, w, h, r, f, o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r1(r)}" fill="${f}"${o}/>`;
const at = (x, y, s, t) => `<g transform="translate(${r1(x)} ${r1(y)})${s !== 1 ? ` scale(${s})` : ''}">${t}</g>`;
const flip = t => t + `<g transform="scale(-1 1)">${t}</g>`;
const op = o => ` opacity="${o}"`;
const SPARK = 'M0-8Q1.2-1.2 8 0Q1.2 1.2 0 8Q-1.2 1.2-8 0Q-1.2-1.2 0-8Z';
const STAR = 'M0-9L2.6-3.2 8.8-2.7 4.1 1.4 5.5 7.5 0 4.2-5.5 7.5-4.1 1.4-8.8-2.7-2.6-3.2Z';
const HEART = 'M0 9C-12 1-11-9-5-9-2-9 0-7 0-5 0-7 2-9 5-9 11-9 12 1 0 9Z';
const DROP = 'M0-9C2-4 7 0 7 5A7 7 0 0 1-7 5C-7 0-2-4 0-9Z';
const round = (c, w = 2) => ` stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`;

/* ---------- couleurs du corps ---------- */
const PAL = {
  base: { a: '#A9C2FF', b: '#5B8CFF', c: '#8A63FF', s: '#6A45E0', l: '#8FB3FF', ls: '#4166E0', f: '#7F62FB', fs: '#5B3FD0', d: '#233590', lid: '#8DB1FF', h: '#D3E1FF' },
  'co-menthe': { a: '#B8F7DD', b: '#3FD9A2', c: '#12A98C', s: '#0C8576', l: '#82EDC6', ls: '#149A7D', f: '#1DB392', fs: '#0B7F70', d: '#0B5A52', lid: '#86EBC6', h: '#E3FFF4' },
  'co-peche': { a: '#FFD9BD', b: '#FF9A76', c: '#F2657E', s: '#D14A6E', l: '#FFBD9C', ls: '#DC5F62', f: '#F3757F', fs: '#C24468', d: '#8E2B4C', lid: '#FFBE9E', h: '#FFF0E2' },
  'co-lagon': { a: '#B4F3F7', b: '#35C6DE', c: '#2A86E0', s: '#1D67BE', l: '#84E2EE', ls: '#1C86B8', f: '#3695E2', fs: '#1C66B0', d: '#12497F', lid: '#82E0EC', h: '#E2FCFF' },
  'co-miel': { a: '#FFEFB5', b: '#FFC94A', c: '#F59A3C', s: '#D97B22', l: '#FFE08F', ls: '#D98E22', f: '#F8A748', fs: '#CB7220', d: '#8A4B12', lid: '#FFDD86', h: '#FFFAE0' },
  'co-framboise': { a: '#FFC6E3', b: '#F774B5', c: '#B757E8', s: '#943CC4', l: '#FFA9D4', ls: '#C9489A', f: '#C468EA', fs: '#8E3ABB', d: '#6E1F6B', lid: '#FFA5D2', h: '#FFE8F4' },
  'co-minuit': { a: '#7C8AE6', b: '#3E4BB3', c: '#3A2B8C', s: '#271C69', l: '#6F7DDD', ls: '#262F85', f: '#4F3FAE', fs: '#2C2075', d: '#141B57', lid: '#6472D6', h: '#AEB9FF' }
};

/* ---------- anatomie des 10 stades ----------
   hy/hw : ligne du front (assise des chapeaux) ; ey/ed/es : yeux ; my : bouche ; ny : encolure ; pts : contour droit du front au bas ;
   sx/sy : épaule ; u/f : bras, avant-bras ; aw : épaisseur ; lx : hanche ; fs : pied ; crest : mèche du sommet. */
const ST = [null,
  { hy: 114, hw: 37, ey: 137, ed: 18, es: 1.16, my: 156, ny: 171.5, pts: [[50, 141], [51, 165], [36, 187], [0, 195]], sx: 41, sy: 165, u: 11, f: 9, aw: 11, lx: 18, fs: .88,
    crest: 'C-30-15-12-18-1-35C2-40 10-39 10-33 9-21 28-15' },
  { hy: 101, hw: 35, ey: 123, ed: 17, es: 1.1, my: 141.5, ny: 157, pts: [[47, 126], [49, 152], [37, 177], [0, 187]], sx: 39, sy: 152, u: 13, f: 12, aw: 11.5, lx: 17, fs: .92,
    crest: 'C-28-18-13-22-5-40C1-53 17-53 20-42 13-45 9-40 11-32 14-20 28-15' },
  { hy: 88, hw: 34, ey: 110, ed: 16.5, es: 1.06, my: 128, ny: 143, pts: [[46, 112], [46, 134], [46, 154], [34, 174], [0, 183]], sx: 38, sy: 140, u: 15, f: 14, aw: 12, lx: 17, fs: .98,
    crest: 'C-27-19-9-26-2-49C-1-53 3-53 4-49 10-26 27-19' },
  { hy: 80, hw: 34, ey: 102, ed: 16.5, es: 1.04, my: 120, ny: 135, pts: [[45.5, 103], [42, 125], [47, 148], [35, 171], [0, 181]], sx: 37, sy: 134, u: 17, f: 15, aw: 12.5, lx: 18, fs: 1.04,
    crest: 'C-33-30-16-50 9-48 27-46 38-34 33-19 28-28 20-29 14-25 22-21 29-12' },
  { hy: 74, hw: 35, ey: 96, ed: 16.5, es: 1.03, my: 114, ny: 129, pts: [[46, 97], [42, 118], [49.5, 140], [39, 166], [0, 179]], sx: 39, sy: 130, u: 18, f: 16, aw: 13, lx: 19, fs: 1.08,
    crest: 'C-43-34-22-64 12-59 40-55 53-31 37-12 41-28 29-37 17-31 25-25 32-13' },
  { hy: 71, hw: 35, ey: 93, ed: 16.5, es: 1.02, my: 111, ny: 125, pts: [[46, 94], [41.5, 115], [51, 135], [41, 163], [0, 177]], sx: 41, sy: 126, u: 19, f: 17, aw: 13.5, lx: 20, fs: 1.12,
    crest: 'C-41-14-42-30-33-44-29-33-21-31-15-34-17-48-5-59 9-63 6-51 11-44 18-41 22-46 29-48 35-48 29-37 37-15' },
  { hy: 68, hw: 35, ey: 90, ed: 16.5, es: 1.01, my: 108, ny: 121.5, pts: [[46, 91], [41, 111], [54, 129], [43, 158], [28, 172], [0, 176]], sx: 44, sy: 122, u: 20, f: 17, aw: 14, lx: 21, fs: 1.16 },
  { hy: 66, hw: 35, ey: 88, ed: 16.5, es: 1, my: 106, ny: 119.5, pts: [[46, 89], [41, 109], [55, 127], [44, 157], [28, 171], [0, 175]], sx: 45, sy: 120, u: 20, f: 18, aw: 14.5, lx: 21, fs: 1.2,
    crest: 'C-29-19-15-24-8-40-3-51 12-54 18-44 12-46 9-41 11-33 14-21 28-17' },
  { hy: 64, hw: 35, ey: 86, ed: 16.5, es: 1, my: 104, ny: 117.5, pts: [[46.5, 87], [41, 107], [56, 125], [45, 156], [28, 171], [0, 175]], sx: 46, sy: 118, u: 21, f: 18, aw: 14.5, lx: 21, fs: 1.22,
    crest: 'C-30-16-21-24-18-36-12-30-8-32-6-36-6-46-2-53 0-58 2-53 6-46 6-36 8-32 12-30 18-36 21-24 30-16' },
  { hy: 66, hw: 34, ey: 87, ed: 16.3, es: 1, my: 105, ny: 118, pts: [[45.5, 88], [40.5, 107], [55, 124], [42, 151], [26, 167], [0, 172]], sx: 45, sy: 118, u: 21, f: 18, aw: 14, lx: 19, fs: 1.16,
    crest: 'C-29-20-15-26-9-42-6-52-1-58 5-62 4-54 8-48 9-41 11-27 27-20' }
];
const STAGES = [
  { name: 'Gouttelette', desc: 'Toute petite, toute ronde, et prête à dire hello.', rank: 1 },
  { name: 'Goutte', desc: 'Des bras, des jambes et une mèche rebelle.', rank: 3 },
  { name: 'Plouf', desc: 'Deux éclaboussures lui poussent sur les joues : on entend mieux !', rank: 5 },
  { name: 'Ruisseau', desc: 'Une vague sur la tête, une queue, et les phrases qui coulent.', rank: 8 },
  { name: 'Vague', desc: 'Grande crête et écume blanche : rien ne l’arrête.', rank: 12 },
  { name: 'Torrent', desc: 'Une chevelure d’eau vive et beaucoup d’élan.', rank: 16 },
  { name: 'Cristal', desc: 'De la glace claire et solide, comme tes bases.', rank: 21 },
  { name: 'Orage', desc: 'Un manteau de nuages et des éclairs plein les idées.', rank: 27 },
  { name: 'Océan', desc: 'De grandes nageoires pour traverser toutes les conversations.', rank: 34 },
  { name: 'Légende', desc: 'Des ailes d’eau, une étoile d’or. Il ne marche plus : il flotte.', rank: 42 }
];

/* Courbe lisse par des points (Catmull-Rom), et largeur du corps à une hauteur donnée */
function spline(P, from, to) {
  let d = '';
  for (let i = from; i < to; i++) {
    const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], e = P[i + 2] || c, k = 6;
    d += `C${r1(b[0] + (c[0] - a[0]) / k)} ${r1(b[1] + (c[1] - a[1]) / k)} ${r1(c[0] - (e[0] - b[0]) / k)} ${r1(c[1] - (e[1] - b[1]) / k)} ${r1(c[0])} ${r1(c[1])}`;
  }
  return d;
}
function body(S, tuck) {
  const { hy, hw } = S, dome = [[-.74 * hw, hy - .6 * hw], [0, hy - .86 * hw], [.74 * hw, hy - .6 * hw]];
  const right = [[hw, hy], ...S.pts], left = S.pts.slice(0, -1).reverse().map(q => [-q[0], q[1]]).concat([[-hw, hy]]);
  const all = [[-hw, hy], ...dome, ...right, ...left, dome[0]];
  if (tuck || !S.crest) return `M${-hw} ${hy}` + spline(all, 0, all.length - 2) + 'Z';
  const cr = S.crest.replace(/-?\d*\.?\d+/g, m => ' ' + m).trim(), nums = cr.match(/-?\d*\.?\d+/g).map(Number);
  let d = `M${-hw} ${hy}C`;
  nums.forEach((n, i) => { d += r1(i % 2 ? n + hy : n) + ' '; });
  return d + `${hw} ${hy}` + spline(all, 4, all.length - 2) + 'Z';
}
function wAt(S, y) {
  const q = [[S.hw, S.hy], ...S.pts];
  for (let i = 0; i < q.length - 1; i++) if (y <= q[i + 1][1]) {
    let t = Math.max(0, (y - q[i][1]) / (q[i + 1][1] - q[i][1]));
    if (i === q.length - 2) t = 1 - Math.sqrt(1 - t * t); else t = t * t * (3 - 2 * t);
    return q[i][0] + (q[i + 1][0] - q[i][0]) * t;
  }
  return 0;
}
[2, 6, 8, 9, 10].forEach(i => { ST[i].off = '-3.5 -3'; });
ST.forEach(S => { if (!S) return; S.yB = S.pts[S.pts.length - 1][1]; S.h = S.yB - S.ny; S.w = Math.max(wAt(S, S.ny + S.h * .2), wAt(S, S.ny + S.h * .35)); S.hip = S.yB - 9; S.ll = 206 - 10 * S.fs - S.hip; });

/* ---------- détails propres à chaque stade : b = derrière, t = sommet (caché sous un chapeau), f = devant ---------- */
const ICE = ['#EAF8FF', '#B5DCFF', '#7FAEF6'];
const shard = (x, y, w, h, r) => `<g transform="translate(${x} ${y}) rotate(${r})">` + p(`M${-w} 0L${-w * .8} ${-h * .62} 0 ${-h} ${w * .8} ${-h * .62} ${w} 0Z`, ICE[1], round(ICE[1], 3)) + p(`M${-w} 0L${-w * .8} ${-h * .62} 0 ${-h} ${-w * .1} 0Z`, ICE[0]) + p(`M${w * .45} 0L${w * .35} ${-h * .6} 0 ${-h} ${w * .8} ${-h * .62} ${w} 0Z`, ICE[2]) + '</g>';
const cloud = (l, f, s) => l.map(c => ci(c[0], c[1] + 3.5, c[2], s)).join('') + l.map(c => ci(c[0] - .8, c[1], c[2] - .6, f)).join('');
const BOLT = 'M4-22L-9 3H-1L-5 22 10-6H2Z';
const feather = (r, L, w, a, b, hl) => `<g transform="rotate(${r})">` + p(`M0 0C${w} ${-L * .25} ${w * 1.1} ${-L * .7} 0 ${-L}C${-w * .8} ${-L * .75} ${-w} ${-L * .3} 0 0Z`, a) + p(`M0 0C${w} ${-L * .25} ${w * 1.1} ${-L * .7} 0 ${-L}C${w * .45} ${-L * .7} ${w * .3} ${-L * .3} 0 0Z`, b) + ln(`M${-w * .38} ${-L * .4}Q${-w * .45} ${-L * .6} ${-w * .22} ${-L * .76}`, hl, 2.6, op(.8)) + '</g>';
const DECO = {
  3: { b: c => `<g class="kv-fin">${flip(p('M38 102C54 98 63 84 63 68 63 63 69 62 71 67 76 88 66 114 40 120Z', c.b) + p('M42 112C58 107 68 92 70 70 74 90 66 114 40 120Z', c.c) + ln('M59 92Q64 84 65.5 75', c.h, 2.6, op(.75)))}</g>` },
  4: { b: c => `<g class="kv-tail">${p('M0 160C50 174 66 160 64 140 63 132 72 129 76 136 88 164 58 192 4 175Z', c.c) + p('M4 175C58 192 88 164 76 136 90 162 66 200 14 179Z', c.s) + ln('M66 160Q70 151 69.5 143', c.h, 2.8, op(.7))}</g><g class="kv-fin">${flip(p('M38 92C52 90 62 78 64 62 66 57 71 58 72 63 73 74 70 82 66 88 71 88 75 85 77 87 80 91 68 108 40 111Z', c.b) + p('M42 104C62 102 74 94 78 88 79 94 66 109 40 111Z', c.c) + ln('M60 82Q65 76 66.5 68', c.h, 2.6, op(.75)))}</g>`,
    t: c => ln('M-19-24Q-10-39 8-40', '#fff', 4, op(.5)) + ln('M30-22Q26-31 16-29', c.h, 3.4) },
  5: { b: c => `<g class="kv-tail">${p('M0 160C56 176 74 156 70 130 68 121 79 117 84 126 100 160 66 196 4 173Z', c.c) + p('M4 173C66 196 100 160 84 126 102 160 70 206 12 177Z', c.s) + ln('M74 152Q78 142 77 133', c.h, 3, op(.7)) + ci(74, 125, 5, '#C9D8FF') + ci(82, 123, 5.5, '#E6EEFF') + ci(77, 118, 4, '#F6F9FF')}</g><g class="kv-fin">${flip(p('M38 84C54 82 66 68 69 50 71 44 77 46 78 51 79 64 75 74 70 81 76 81 81 77 84 80 86 88 70 104 40 106Z', c.b) + p('M42 99C64 97 80 88 84 80 87 90 68 105 40 106Z', c.c) + ln('M63 74Q70 66 72 56', c.h, 2.8, op(.75)) + ci(74, 47, 4.5, '#C9D8FF') + ci(73.4, 46.2, 3.7, '#F1F6FF'))}</g>`,
    t: () => [[22, -30, 6], [31, -32, 6.5], [39, -26, 7], [42, -16, 5.5], [27, -23, 4.5], [34, -19, 4.5]].map(q => ci(q[0] + 1, q[1] + 1.8, q[2], '#A9BFFB')).join('') + [[22, -30, 6], [31, -32, 6.5], [39, -26, 7], [42, -16, 5.5], [27, -23, 4.5], [34, -19, 4.5]].map(q => ci(q[0], q[1], q[2] - .4, '#F1F6FF')).join('') + ci(49, -5, 3, '#C9D8FF') + ci(43, 2, 2, '#C9D8FF') + ln('M-23-24C-15-42 0-49 14-48', '#fff', 4, op(.5)) },
  6: { b: c => { const lock = p('M-14 46C-60 36-80 74-72 108-67 130-76 150-94 158-76 176-46 166-42 138-38 108-44 76-14 46Z', c.b) + p('M-30 60C-62 62-62 98-57 118-53 138-64 156-94 158-76 176-46 166-42 138-38 108-44 80-30 60Z', c.c) + p('M-34 78C-52 88-46 112-44 130-42 148-50 164-68 168-50 172-38 156-36 138Z', c.s) + ln('M-58 64Q-70 84-65 108', c.h, 4, op(.85)) + ln('M-67 124Q-67 140-77 150', c.h, 3, op(.65)) + ci(-92, 172, 3.2, c.b) + ci(-82, 182, 2.2, c.b); return `<g class="kv-hair">${lock}</g><g transform="scale(-1 1)"><g class="kv-hair b">${lock}</g></g>`; },
    t: c => ln('M-27-22Q-24-14-18-16M-8-40Q-4-24 6-26M24-32Q20-22 24-16', c.h, 3, op(.6)) },
  7: { b: () => `<g class="kv-fin">${flip(shard(54, 128, 9, 46, 48) + shard(50, 118, 8, 44, 24) + shard(58, 142, 7, 34, 74))}</g>`,
    t: () => shard(-29, -8, 7, 27, -30) + shard(29, -8, 7, 27, 30) + shard(-16, -18, 8, 36, -13) + shard(16, -18, 8, 36, 13) + shard(0, -21, 9, 46, 0),
    f: S => flip(at(33, S.sy - 5, 1, '')) },
  8: { b: () => `<g class="kv-fin">${flip(`<g transform="translate(58 58) rotate(28) scale(1.05)">${p(BOLT, '#FFC861', round('#FFC861', 3)) + p('M4-22L-9 3H-3L4-8Z', '#FFE3A0')}</g>`)}</g><g class="kv-cl">${cloud([[-46, 122, 20], [46, 122, 20], [-68, 134, 18], [68, 134, 18], [-82, 146, 11], [82, 146, 11], [-56, 148, 16], [56, 148, 16]], '#EEF2FF', '#A9B6EE')}</g><g class="kv-bolt">${at(-70, 170, .72, p(BOLT, '#FFC861', round('#FFC861', 3)))}${at(72, 172, .72, p(BOLT, '#FFC861', round('#FFC861', 3)))}</g>`,
    t: () => cloud([[-20, -20, 9], [-7, -27, 10], [8, -27, 10], [21, -20, 9]], '#F6F8FF', '#B9C4F5') },
  9: { b: c => `<g class="kv-tail">${p('M16 164C50 178 74 176 82 190 88 184 96 184 99 190 92 190 90 194 92 201 84 203 76 200 74 195 60 192 34 194 14 182Z', c.s)}</g><g class="kv-fin">${flip(p('M34 112C60 92 82 100 97 70 104 112 92 156 38 162Z', c.b) + p('M40 128C66 120 86 112 98 78 102 118 90 157 38 162Z', c.c) + p('M38 146C66 146 84 136 95 116 90 144 72 160 38 162Z', c.s) + ci(80, 104, 3.6, c.h) + ci(70, 113, 2.8, c.h) + ci(87, 116, 2.4, c.h) + ci(78, 124, 2, c.h))}</g><g class="kv-fin h">${flip(p('M26 60C44 52 54 36 50 14 49 9 55 7 58 12 72 38 66 74 40 88Z', c.b) + p('M44 78C62 66 66 44 58 12 74 40 66 76 40 88Z', c.c) + ln('M50 46Q56 36 55 24', c.h, 3, op(.75)))}</g>`,
    t: c => ln('M0-42V-24M-10-27Q-9-20-8-17M10-27Q9-20 8-17', c.h, 3, op(.65)),
    f: (S, c, o) => o ? '' : flip([[31, 7], [36, 16], [32, 26]].map((q, i) => ci(q[0], S.ny + q[1], 2.9 - i * .5, c.h, op(.9))).join('')) },
  10: { b: c => `<g class="kv-halo">${el(0, 52, 56, 56, 'none', ' stroke="#FFC861" stroke-width="4"') + el(0, 52, 48.5, 48.5, 'none', ' stroke="#FFE3A0" stroke-width="1.6" stroke-dasharray="1 9" stroke-linecap="round"')}</g><g class="kv-wing l"><g transform="translate(-34 124) scale(-1 1)">${feather(112, 48, 13, c.c, c.s, c.h) + feather(84, 60, 15, c.b, c.c, c.h) + feather(56, 72, 16, c.a, c.b, '#fff')}</g></g><g class="kv-wing r"><g transform="translate(34 124)">${feather(112, 48, 13, c.c, c.s, c.h) + feather(84, 60, 15, c.b, c.c, c.h) + feather(56, 72, 16, c.a, c.b, '#fff')}</g></g><g class="kv-tail">${p('M-14 160C-10 186 8 194 30 190 40 188 44 194 40 200 20 212-18 204-26 164Z', c.s)}</g>`,
    t: () => ln('M-4-40Q-7-30-14-24', '#fff', 3, op(.6)),
    f: (S, c, o, hat) => (hat ? '' : ln(`M-35 ${S.hy + 1}Q0 ${S.hy - 13} 35 ${S.hy + 1}`, '#E8A62E', 5) + ln(`M-35 ${S.hy}Q0 ${S.hy - 14} 35 ${S.hy}`, '#FFC861', 3.6) + at(0, S.hy - 9, 1.05, p(STAR, '#E8A62E', round('#E8A62E', 3)) + p(STAR, '#FFE3A0'))) + (o ? '' : at(0, S.ny + 16, 1.15, p(DROP, '#E8A62E', round('#E8A62E', 4)) + p(DROP, '#FFF4DE') + p('M0-9C2-4 7 0 7 5A7 7 0 0 1 0 12Z', '#FFC861'))) }
};

/* ---------- visage ---------- */
const eyeOpen = (c, g) => `<g clip-path="url(#${g}e)">${el(0, 0, 9.6, 11.4, '#fff')}${p('M-10-3Q0-13 10-3V-13H-10Z', '#C9D6FF', op(.55))}<g class="kv-pu">${el(0, .8, 6.6, 8.2, NUIT) + p('M-5 4Q0 11.5 5 4 2 7.5 0 7.5-2 7.5-5 4Z', '#5B8CFF') + ci(-2, -2.6, 2.5, '#fff') + ci(2.6, 3, 1.2, '#fff')}</g><g class="kv-ld"><path class="kv-bk" d="M-13-40H13V-12.5Q0-9-13-12.5Z" fill="${c.lid}"/></g><path class="kv-lo" d="M-13 30H13V13.5Q0 9-13 13.5Z" fill="${c.lid}"/></g>`;
const EYES = {
  open: (c, g) => eyeOpen(c, g),
  joy: () => ln('M-8.5 3.5C-6-6.5 6-6.5 8.5 3.5', NUIT, 5),
  shut: () => ln('M-8.5-1C-5 5.5 5 5.5 8.5-1', NUIT, 4.6),
  star: () => ci(0, 0, 11.5, '#fff') + `<g class="kv-twk">${p(STAR, '#F0A422', round('#F0A422', 2))}</g>`
};
const MOUTH = {
  smile: () => ln('M-7.5-1.5Q0 6 7.5-1.5', NUIT, 3.6),
  open: () => p('M-11-4.5Q0-1.5 11-4.5C11 6 5 11 0 11S-11 6-11-4.5Z', NUIT) + p('M-6.5 6.5Q0 1 6.5 6.5 3.5 11 0 11T-6.5 6.5Z', '#FF7A6B') + p('M-8.5-3.7Q0-1.3 8.5-3.7 8.2-1.2 7.5-.6 0 1-7.5-.6-8.2-1.2-8.5-3.7Z', '#fff'),
  grin: () => p('M-9-3Q0 .5 9-3C8 5 4 7.5 0 7.5S-8 5-9-3Z', NUIT) + p('M-4.5 5Q0 1.5 4.5 5 2.5 7.5 0 7.5T-4.5 5Z', '#FF7A6B'),
  o: () => el(0, 2, 6.2, 8, NUIT) + el(0, 6.6, 3.8, 2.8, '#FF7A6B'),
  hum: () => ln('M-5 1.5Q0-1.5 6.5-1', NUIT, 3.6),
  oops: () => ln('M-7.5 2C-5-2.5-2.5-2.5 0 .5S5 3.5 7.5-1', NUIT, 3.6),
  snore: () => `<g class="kv-sn">${el(0, 1.5, 3.8, 3.2, NUIT)}</g>`,
  talk: () => `<g class="kv-tk">${p('M-8.5-3Q0-5 8.5-3C9 5 4 8.5 0 8.5S-9 5-8.5-3Z', NUIT) + p('M-4.5 5.5Q0 2 4.5 5.5 2.5 8.5 0 8.5T-4.5 5.5Z', '#FF7A6B')}</g>`,
  smirk: () => ln('M-7 .5Q1 6 8.5-3.5', NUIT, 3.6) + ln('M7-5.5Q9.5-4.5 10-2', NUIT, 2.6)
};
/* humeur : yeux, bouche, sourcils [montée gauche, angle gauche, montée droite, angle droit] (angle + = coin intérieur vers le bas) */
const FACE = {
  idle: ['open', 'smile', 0, 0, 0, 0], hi: ['open', 'grin', -3, -4, -3, -4], happy: ['joy', 'open', -3, -6, -3, -6], clap: ['joy', 'grin', -1, -3, -1, -3],
  think: ['open', 'hum', 2.5, 12, -5, -8], cheer: ['open', 'open', 0, 13, 0, 13], oops: ['open', 'oops', -2, -20, -2, -20], sleep: ['shut', 'snore', 2, -4, 2, -4],
  party: ['star', 'open', -4, -6, -4, -6], walk: ['open', 'grin', -1, 0, -1, 0], talk: ['open', 'talk', -1.5, -3, -3, -5], proud: ['open', 'smirk', 1, 8, -3, 2], wow: ['open', 'o', -7, -6, -7, -6]
};
const MOODS = Object.keys(FACE);
/* poses des bras : [bras, coude, main retournée] en degrés, ou fonction donnant la cible de la main {x: vers l'extérieur, y} */
const REST = [36, -14, 0];
const POSE = {
  idle: [REST, REST], hi: [REST, [120, 38, 1, -4]], happy: [[142, 12, 1, -6], [142, 12, 1, -6]],
  clap: [S => [3.5, S.ny + S.h * .12], S => [3.5, S.ny + S.h * .12]],
  think: [S => [-8, S.ny + S.h * .42], S => [4, S.my + 12]],
  cheer: [[58, 84, 1], [154, 4, 1, -7]], oops: [[50, 26, 0], S => [S.hw + 9, S.hy + 4, 1]],
  sleep: [S => [9, S.ny + S.h * .34], S => [9, S.ny + S.h * .34]], party: [[150, 4, 1, -7], [124, 36, 1, -4]],
  walk: [[22, -26, 0], [22, -26, 0]], talk: [[34, -30, 0], [64, 58, 1]],
  proud: [S => [wAt(S, S.ny + S.h * .5) - 3, S.ny + S.h * .5], S => [wAt(S, S.ny + S.h * .5) - 3, S.ny + S.h * .5]],
  wow: [S => [S.ed + 15, S.my + 3, 1], S => [S.ed + 15, S.my + 3, 1]]
};
function pose(S, q) {
  if (typeof q !== 'function') return { t: `translate(0px,${q[3] || 0}px) rotate(${q[0]}deg)`, e: `rotate(${q[1]}deg)`, h: q[2] };
  const [tx, ty, fl] = q(S), f = S.f + 3;
  let vx = S.sx - tx, vy = ty - S.sy, d = Math.hypot(vx, vy), max = (S.u + f) * .93, mx = 0, my = 0;
  if (d > max) { mx = vx * (1 - max / d); my = vy * (1 - max / d); vx -= mx; vy -= my; d = max; }
  d = Math.max(d, Math.abs(S.u - f) + 3);
  const A = Math.acos(Math.max(-1, Math.min(1, (S.u * S.u + d * d - f * f) / (2 * S.u * d)))), a1 = Math.atan2(-vx, vy) + A;
  const ex = -Math.sin(a1) * S.u, ey = Math.cos(a1) * S.u;
  let a2 = Math.atan2(-(vx - ex), vy - ey) - a1;
  while (a2 > Math.PI) a2 -= 2 * Math.PI; while (a2 < -Math.PI) a2 += 2 * Math.PI;
  const g = v => Math.round(v * 1800 / Math.PI) / 10;
  return { t: `translate(${r1(mx)}px,${r1(my)}px) rotate(${g(a1)}deg)`, e: `rotate(${g(a2)}deg)`, h: fl };
}
/* petits signes autour de la tête, selon l'humeur */
const zed = 'M-4-4.5H4L-4 4.5H4';
const EXTRA = {
  sleep: S => at(S.hw + 14, S.hy - 2, 1, `<g class="kv-z">${ln(zed, '#8FB0FF', 3.2)}</g>`) + at(S.hw + 25, S.hy - 18, 1.35, `<g class="kv-z b">${ln(zed, '#8FB0FF', 2.8)}</g>`),
  think: S => at(S.hw + 14, S.hy + 2, 1, `<g class="kv-dot">${ci(0, 0, 3.5, '#8FB0FF')}</g>`) + at(S.hw + 23, S.hy - 9, 1, `<g class="kv-dot b">${ci(0, 0, 5, '#8FB0FF')}</g>`) + at(S.hw + 37, S.hy - 27, 1, `<g class="kv-dot c">${ci(0, 0, 11, '#8FB0FF') + ln('M-3.2-2.5C-3-7 4-6.5 3.5-2.5 3.2 0 0 0 0 2.5', NUIT, 2.8) + ci(0, 6.3, 1.7, NUIT)}</g>`),
  oops: S => at(-S.hw - 7, S.hy + 6, 1, `<g class="kv-swt">${p(DROP, '#BFE6FF', ' transform="scale(.75)"') + ln('M-2 3.5Q-2.5 1.5-1.2-.5', '#fff', 1.6)}</g>`),
  wow: S => flip(`<g class="kv-ray">${ln(`M${S.hw + 13} ${S.hy + 4}L${S.hw + 23} ${S.hy}M${S.hw + 7} ${S.hy - 12}L${S.hw + 15} ${S.hy - 21}`, '#FFC861', 4)}</g>`),
  proud: S => at(S.hw + 17, S.hy + 2, 1, `<g class="kv-twk">${p(SPARK, '#FFC861')}</g>`) + at(-S.hw - 14, S.hy - 12, .7, `<g class="kv-twk b">${p(SPARK, '#FFC861')}</g>`),
  party: S => [[-62, -8, '#FF7A6B', 20], [-48, -34, '#FFC861', 60], [-74, 26, '#23D791', -30], [60, -14, '#23D791', 40], [46, -40, '#FF7A6B', -20], [76, 20, '#FFC861', 10]].map((q, i) => at(q[0], Math.max(14, S.hy + q[1]), 1, `<g class="kv-cf" style="--d:${-i * .23}s"><rect x="-3.5" y="-2.2" width="7" height="4.5" rx="1.3" fill="${q[2]}" transform="rotate(${q[3]})"/></g>`)).join(''),
  clap: S => flip(`<g class="kv-ray">${ln(`M15 ${S.ny - 1}L21 ${S.ny - 6}`, '#FFC861', 3.2)}</g>`),
  cheer: S => at(-S.hw - 20, S.hy + 6, 1, `<g class="kv-ray">${ln('M0 0L-8-3M4-10L-1-17', '#23D791', 4)}</g>`)
};

/* ---------- garde-robe ----------
   Repères : lunettes = milieu des yeux, œil à x = 16.5 ; couvre-chefs = ligne du front, demi-largeur 36 ; chaussures = cheville gauche. */
const SHINE = o => op(o);
const GL = {
  'gl-rondes': e => flip(ci(16.5, 0, 13, '#fff', op(.16)) + ln(`M29.5-2L${e}-5`, '#C98A1E', 3) + ln('M7.5-5.5Q10-9 14-9.5', '#fff', 2.2, op(.85))) + flip(`<circle cx="16.5" cy="0" r="13" fill="none" stroke="#FFC861" stroke-width="3.4"/>`) + ln('M-4-2Q0-6 4-2', '#FFC861', 3.4),
  'gl-atelier': e => flip(ln(`M31-1L${e}-3`, '#0E8F63', 7)) + `<rect x="-33" y="-14" width="66" height="28" rx="13" fill="#17B877"/>` + p('M-20 14H20C27 14 33 8 33 1V-1C33 8 27 10.5 20 10.5H-20C-27 10.5-33 8-33-1V1C-33 8-27 14-20 14Z', '#0E8F63') + `<rect x="-28.5" y="-10" width="57" height="19.5" rx="9.5" fill="#DFFBEF"/>` + 'EYES' + `<rect x="-28.5" y="-10" width="57" height="19.5" rx="9.5" fill="#7BF0C2" opacity=".28"/>` + ln('M-22-5.5H-12', '#fff', 3, op(.9)),
  'gl-soleil': e => flip(ln(`M29-6L${e}-7`, '#0F1740', 4) + p('M3-9C12-11.5 24-11.5 32-9 32 5 27 12 18 12 9 12 4 5 3-9Z', '#1B2760') + p('M6-6.5C13-8.5 23-8.5 29-6.5 29 3 25 9 18 9 11 9 7 3 6-6.5Z', '#3B2F8F') + p('M6-6.5C13-8.5 23-8.5 29-6.5L28.5-2.5 7-1Z', '#6D5BE0') + ln('M10 3L16-5M16 4L20-1', '#fff', 2.2, op(.55))) + ln('M-4-7.5H4', '#1B2760', 4.5),
  'gl-coeur': e => flip(ln(`M28-4L${e}-6`, '#D14A6E', 3.4) + at(16.5, .5, 1.52, p(HEART, '#F2557C', round('#F2557C', 3)) + p('M0 6.5C-8 .5-8-6.5-4.5-6.5-2-6.5 0-5 0-3 0-5 2-6.5 4.5-6.5 8-6.5 8 .5 0 6.5Z', '#FFB0C4') + p('M0 6.5C5 3 7.5-1 7-4 5-2 1 1 0 6.5Z', '#FF8CA9') + ln('M-5.5-2.5Q-5.5-4.5-4-4.5', '#fff', 1.5))) + ln('M-3-3Q0-6 3-3', '#F2557C', 4),
  'gl-aviateur': e => flip(ln(`M30-7L${e}-7`, '#B7842A', 2.8) + p('M4-9H30C32 4 26 13.5 17 13.5 8 13.5 3 4 4-9Z', '#2B7FA8') + p('M4-9H30C30.5-4 29 0 27.5 3L5 0C4-3 3.8-6 4-9Z', '#58B7D8') + ln('M10 6L19-6M17 9L23 1', '#fff', 2.2, op(.6)) + `<path d="M4-9H30C32 4 26 13.5 17 13.5 8 13.5 3 4 4-9Z" fill="none" stroke="#FFC861" stroke-width="2.8" stroke-linejoin="round"/>`) + ln('M-5-9H5M-4-3Q0-6 4-3', '#FFC861', 2.8),
  'gl-monocle': () => ln('M28 5C36 14 32 26 38 34', '#E8A62E', 2, ' stroke-dasharray=".1 4.2"') + ci(16.5, 0, 13.5, '#fff', op(.18)) + `<circle cx="16.5" cy="0" r="13.5" fill="none" stroke="#C98A1E" stroke-width="4.6"/><circle cx="16.2" cy="-.4" r="13.5" fill="none" stroke="#FFC861" stroke-width="3"/>` + ln('M8-5Q10.5-9 15-9.5', '#fff', 2.4, op(.9)) + ci(28.5, 5, 2.8, '#FFC861'),
  'gl-plongee': e => flip(ln(`M33 0L${e}-1`, '#14204F', 8)) + p('M-26-16H26C34-16 37-10 36-1 35 9 30 14 22 14 14 14 9 8 0 8S-14 14-22 14C-30 14-35 9-36-1-37-10-34-16-26-16Z', '#FF7A6B') + p('M-25-11.5H25C30-11.5 32-7 31.5-1 31 6 27 10 21.5 10 14 10 9 4 0 4S-14 10-21.5 10C-27 10-31 6-31.5-1-32-7-30-11.5-25-11.5Z', '#D8F6FF') + 'EYES' + p('M-25-11.5H-8L-20 9C-27 10-31 6-31.5-1-32-7-30-11.5-25-11.5Z', '#fff', op(.38)) + p('M9-11.5H15L6 4.5 0 4Z', '#fff', op(.3)) + p('M22 14C30 14 35 9 36-1 36-3 36-5 35.8-7 36 4 30 10.5 22 10.5 14 10.5 10 5 0 5S-14 10.5-22 10.5C-28 10.5-33 6-35.5 1-34 9 -30 14-22 14-14 14-9 8 0 8S14 14 22 14Z', '#D9534A')
};
const crown = (f, s, h) => p('M-38 4C-41-22-24-39 0-39S41-22 38 4Q0 11-38 4Z', f) + p('M38 4C41-22 24-39 4-39 24-30 28-10 22 7Q31 6 38 4Z', s) + ln('M-29-10Q-26-25-13-31', h, 4, op(.6));
const CAP = {
  'ca-bleue': () => crown('#2F62F5', '#1F48C4', '#fff') + ln('M-6-38Q-16-18-14 6', '#1F48C4', 1.8) + p('M-14 6C6-5 44-5 60 8 63 14 57 17 50 15 30 9 6 9-12 13-19 13-19 8-14 6Z', '#23D791') + p('M-12 13C6 9 30 9 50 15 57 17 63 14 60 8 62 19 52 19 46 17 26 12 6 12-10 15Z', '#0E8F63') + ci(0, -39, 4, '#23D791') + at(4, -16, 1, p('M-6-7V7M-6 0', 'none') + ln('M-4-7V6H5', '#fff', 4)),
  'ca-envers': () => p('M20 0C40-4 62 4 66 14 62 20 50 16 34 14Z', '#D9534A') + p('M22 0C40-6 60 0 66 12 54 8 40 8 30 10Z', '#FF7A6B') + crown('#FF7A6B', '#D9534A', '#fff') + p('M-20 7C-20-12 12-12 12 8 2 9-10 9-20 7Z', '#FFF4DE') + p('M-14 5.5C-14-6 6-6 6 6.5Z', '#B54038') + ln('M-19 4Q-4 8 11 4.5', '#D9534A', 5) + ci(0, -39, 4, '#FFF4DE'),
  'ca-visiere': () => p('M-38 4C-39-6-37-13-34-17Q0-7 34-17C37-13 39-6 38 4Q0 11-38 4Z', '#fff') + p('M38 4C39-6 37-13 34-17Q28-15 22-14 25-4 22 7 31 6 38 4Z', '#CBD6FF') + ln('M-37-4Q0 4 37-4', '#23D791', 4.5) + p('M-34 5C-20-5 20-5 34 5 46 10 48 17 42 18 26 9-26 9-42 18-48 17-46 10-34 5Z', '#23D791', ' transform="translate(0 -1)"') + p('M-42 17C-26 8 26 8 42 17 47 17 47 13 45 10 48 19 44 21 40 19 24 12-24 12-40 19-44 21-48 19-45 10-47 13-47 17-42 17Z', '#0E8F63'),
  'ca-marin': () => p('M-46-20C-46-42 46-42 46-20 46-10 34-7 30-4H-30C-34-7-46-10-46-20Z', '#F7F9FF', round('#C3CFF6', 1.8)) + p('M45-20C45-11 34-8 30-5H4C24-9 36-18 34-32 41-29 45-25 45-20Z', '#C3CFF6') + p('M-36 4C-38-4-36-9-34-11Q0-4 34-11C36-9 38-4 36 4Q0 11-36 4Z', '#1B2760') + ln('M-34-2Q0 5 34-2', '#FFC861', 2.6) + at(0, -11, 1, ln('M0-7V7M-7 1Q-6 7.5 0 7.5T7 1M-3.5-3H3.5', '#E8A62E', 3) + ci(0, -9, 2.6, '#E8A62E')) + ln('M-37-26Q-26-34-14-34', '#CBD6FF', 2.5, op(.7)) + ci(0, -38, 5.5, '#FF7A6B'),
  'ca-gavroche': () => p('M-44-8C-52-34-20-44 4-42 34-41 52-26 44-8 40 0 20 6 0 6S-40 2-44-8Z', '#8B6B52') + p('M44-8C52-26 34-41 10-42 32-32 34-10 20 4 32 2 42-3 44-8Z', '#6B4F3C') + ln('M0-40C-16-30-20-12-14 4M2-40C18-30 22-12 16 4', '#6B4F3C', 1.8) + ln('M-42-18H44M-38-30H34', '#A98768', 1.6, op(.6)) + p('M-34 2C-18-7 18-7 34 2 42 8 38 14 30 13 12 7-12 7-30 13-38 14-42 8-34 2Z', '#6B4F3C') + ln('M-29 3Q0-6 29 3', '#A98768', 2, op(.8)) + ci(0, -42, 4.2, '#A98768'),
  'ca-helice': () => crown('#FFC861', '#E8A62E', '#fff') + p('M0-39C-14-28-17-8-14 7Q0 9 14 7C17-8 14-28 0-39Z', '#FF7A6B') + p('M0-39C14-28 17-8 14 7Q8 8.5 3 8.5 8-14 0-39Z', '#D9534A') + p('M-38 4C-40-14-32-28-18-35-28-22-28-6-25 6Z', '#2F62F5') + ln('M0-39V-50', '#4C5687', 4) + `<g transform="translate(0 -51)"><g class="kv-prop">${p('M0 0C-8-9-28-8-29-2-28 4-8 5 0 0Z', '#23D791') + p('M0 0C8 9 28 8 29 2 28-4 8-5 0 0Z', '#17B877')}</g>${ci(0, 0, 4, '#fff')}</g>` + p('M-38 3Q0 11 38 3V8Q0 16-38 8Z', '#2F62F5')
};
const HAT = {
  'ha-bonnet': () => p('M-38 2C-40-26-22-42 0-42S40-26 38 2Z', '#FF7A6B') + p('M38 2C40-26 22-42 6-42 24-30 28-12 24 2Z', '#D9534A') + ln('M-37-14Q0-6 37-14', '#FFF4DE', 6) + ln('M-31-21L-22-18-13-21-4-18 5-21 14-18 23-21 31-19', '#FFF4DE', 2.6) + rr(-41, -6, 82, 15, 7.5, '#FFF4DE') + p('M41 1.5C41 6 38 9 33.5 9H-33.5C-38 9-41 6-41 1.5-39 4-37 5-33 5H33C37 5 39 4 41 1.5Z', '#E3CFA8') + ln('M-28-2V5M-17-2V5M-6-2V5M5-2V5M16-2V5M27-2V5', '#E3CFA8', 2.4) + [[0, -48, 10], [-7, -45, 6], [7, -45, 6], [-3, -54, 6], [5, -53, 6]].map(q => ci(q[0], q[1], q[2], '#FFF4DE')).join('') + ln('M4-42Q9-44 9-50', '#E3CFA8', 3),
  'ha-paille': () => el(0, 3, 62, 12, '#D99A35') + el(0, 0, 62, 11.5, '#FFD27A') + p('M-34-1C-36-26-24-37 0-37S36-26 34-1Q0 8-34-1Z', '#FFDF9C') + p('M34-1C36-26 24-37 6-37 22-28 26-12 21 3Q29 1 34-1Z', '#E9B14E') + p('M-35-4Q0 6 35-4L35-14Q0-4-35-14Z', '#23D791') + p('M35-4L35-14Q28-12 23-11 24-6 22 0 30-2 35-4Z', '#0E8F63') + ln('M-54-1Q-30 9 0 9.5M-26-21Q-10-15 6-16M-22-28Q-10-24 0-25', '#E9B14E', 1.8) + p('M20-7C28-18 36-18 40-14 36-8 30-4 22-4Z', '#FF7A6B') + ci(24, -7, 4.5, '#FFF4DE'),
  'ha-chantier': () => p('M-37 2C-38-28-20-42 0-42S38-28 37 2Z', '#23D791') + p('M37 2C38-28 20-42 8-42 26-28 28-12 24 2Z', '#0FA36C') + p('M-8-45Q0-49 8-45L9 2H-9Z', '#7BF0C2') + p('M3-46.5Q6-46 8-45L9 2H4Z', '#4FE0A6') + ln('M-27-12Q-25-25-17-32', '#fff', 4, op(.6)) + rr(-46, -4, 92, 11, 5.5, '#17B877') + p('M46 1.5C46 5 43 7 40.5 7H-40.5C-43 7-46 5-46 1.5-44 3.5-42 4-40 4H40C42 4 44 3.5 46 1.5Z', '#0B7F56') + ln('M-39-1H-20', '#7BF0C2', 2.6),
  'ha-chef': () => [[-27, -34, 16], [27, -34, 16], [-9, -45, 18], [12, -44, 17]].map(q => ci(q[0], q[1], q[2] + 1, '#C3CFF6')).join('') + ci(27, -34, 16, '#DCE4FD') + ci(-27, -34, 16, '#F7F9FF') + ci(12, -44, 17, '#EEF2FF') + ci(-9, -45, 18, '#F7F9FF') + p('M-36 2V-32H36V2Q0 9-36 2Z', '#F7F9FF') + p('M36 2V-32H22C23-20 23-8 20 6Q29 4 36 2Z', '#D3DCFB') + ln('M-18-26V-12M-4-28V-12M10-26V-12', '#CBD6FF', 2.8) + p('M-37 3V-9Q0-1 37-9V3Q0 11-37 3Z', '#EEF2FF') + p('M37 3V-9Q29-7 21-6V7Q30 5 37 3Z', '#BCC8F3'),
  'ha-diplome': () => p('M-33 3C-35-10-34-20-32-25H32C34-20 35-10 33 3Q0 11-33 3Z', '#27368A') + p('M33 3C35-10 34-20 32-25H18Q23-10 19 6 27 5 33 3Z', '#1B2760') + p('M0-45L58-27 0-9-58-27Z', '#1B2760', round('#1B2760', 5)) + p('M0-47L58-29 0-12-58-29Z', '#3D50B8', round('#3D50B8', 4)) + p('M0-47L-58-29-40-24 14-43Z', '#5A6EDB', op(.6)) + ln('M0-29Q28-26 45-21V-5', '#FFC861', 3.2) + p('M41-7H49L51 9Q45 12 39 9Z', '#FFC861') + p('M46-7H49L51 9Q49 11 47 10.5Z', '#E8A62E') + el(0, -29, 5, 2.6, '#FFC861'),
  'ha-magie': () => p('M-34-1C-26-24-12-52 14-64 22-68 28-62 23-57 18-52 17-46 19-40 22-26 28-12 34-1Q0 8-34-1Z', '#6A3FE0') + p('M34-1C28-12 22-26 19-40 17-46 18-52 23-57 12-54 8-46 10-36 13-22 17-8 19 3Q26 2 34-1Z', '#4B27B0') + el(0, 4, 54, 11, '#4B27B0') + p('M-54 2C-54-4-40-7-33-5Q0 5 33-5C40-7 54-4 54 2 40 12-40 12-54 2Z', '#7A4DFF') + p('M-33-4Q0 6 33-4L30-12Q0-3-29-12Z', '#FFC861') + p('M33-4L30-12Q24-10 17-9L19 1Q27-1 33-4Z', '#E8A62E') + at(-3, -26, .95, p(STAR, '#FFE3A0', round('#FFE3A0', 2))) + at(8, -44, .45, p(SPARK, '#FFE3A0')) + at(-18, -14, .4, p(SPARK, '#FFE3A0')),
  'ha-pirate': () => p('M-30 4C-34-30-18-44 0-44S34-30 30 4Z', '#1B2760') + p('M-62-4C-46-8-38-24-26-31-12-38 12-38 26-31 38-24 46-8 62-4 58 8 34 6 0 6S-58 8-62-4Z', '#27368A') + p('M62-4C46-8 38-24 26-31 22-33 16-35 12-35 30-22 30-6 24 6.5 46 7 59 6 62-4Z', '#1B2760') + ln('M-61-5C-45-9-37-25-25-32-11-38 11-38 25-32 37-25 45-9 61-5', '#FFC861', 3) + at(0, -14, 1, ln('M-13 8L13-4M13 8L-13-4', '#D3DCFB', 4) + p('M-9-5C-9-16 9-16 9-5 9 0 6 1 5 2V6H-5V2C-6 1-9 0-9-5Z', '#fff') + ci(-3.5, -5, 2.6, NUIT) + ci(3.5, -5, 2.6, NUIT)),
  'ha-forme': () => p('M-29 0C-26-16-30-40-33-54H33C30-40 26-16 29 0Z', '#1F2C73') + p('M29 0C26-16 30-40 33-54H16C16-36 14-14 17 0Z', '#141D52') + el(0, -54, 33, 6.5, '#3546A5') + p('M-28.5-4C-27-10-28-14-28.5-18Q0-10 28.5-18C28-14 27-10 28.5-4Q0 5-28.5-4Z', '#FF7A6B') + p('M28.5-4C27-10 28-14 28.5-18Q22-16 16-15V-1.5Q24-3 28.5-4Z', '#D9534A') + ln('M-23-44Q-20-34-21-26', '#7C8AE6', 4, op(.7)) + p('M-52-1C-50-9-36-6-29-3Q0 5 29-3C36-6 50-9 52-1 50 12-50 12-52-1Z', '#27368A') + p('M52-1C50 12-50 12-52-1-50 7-24 7 0 7S50 7 52-1Z', '#141D52'),
  'ha-couronne': () => p('M-38 3L-44-32-22-18 0-44 22-18 44-32 38 3Q0 11-38 3Z', '#FFC861', round('#FFC861', 4)) + p('M38 3L44-32 24-19 20 6Q30 5 38 3Z', '#E8A62E', round('#E8A62E', 3)) + p('M0-44L-22-18-20-14Q-8-26 0-38Z', '#FFE3A0') + ci(-44, -34, 5, '#FFE3A0') + ci(0, -46, 5.5, '#FFE3A0') + ci(44, -34, 5, '#FFD27A') + ln('M-36-1Q0 7 36-1', '#E8A62E', 5) + at(0, -11, .95, p('M0-8L7 0 0 8-7 0Z', '#FF7A6B', round('#FF7A6B', 3)) + p('M0-8L-7 0H0Z', '#FFB3A8')) + ci(-22, -10, 3.8, '#2F62F5') + ci(22, -10, 3.8, '#23D791')
};
/* tenues : c/s = tissu et ombre, sl = manche 0 | 1 courte | 2 longue, lg = jambes ; d(w,h) dessiné dans le corps, o(w,h) par-dessus, b(S) derrière. Origine : milieu de l'encolure. */
const OUT = {
  'te-mariniere': { c: '#FFF8E8', s: '#DCD3C4', sl: 1, st: '#2F62F5', d: (w, h) => { let t = ''; for (let y = 8; y < h; y += 9) t += ln(`M${-w - 6} ${y - 5}Q0 ${y + 5} ${w + 6} ${y - 5}`, '#2F62F5', 3.8); return t; }, o: w => ln(`M${-w * .8}-4.5Q0 4.5 ${w * .8}-4.5`, '#2F62F5', 3.6) },
  'te-capuche': { c: '#23D791', s: '#12A56F', sl: 2, d: (w, h) => p(`M${-w * .48} ${h * .5}H${w * .48}L${w * .64} ${h * .92}H${-w * .64}Z`, '#17B877', round('#17B877', 5)) + ln(`M${-w * .48} ${h * .5}L${-w * .62} ${h * .84}M${w * .48} ${h * .5}L${w * .62} ${h * .84}`, '#0E8F63', 2.2), o: (w, h) => p(`M${-w * .92}-8C${-w * .5} 1 ${w * .5} 1 ${w * .92}-8 ${w * .9} 5 ${w * .4} 9 0 9S${-w * .9} 5 ${-w * .92}-8Z`, '#4FE0A6') + p(`M${w * .92}-8C${w * .9} 5 ${w * .4} 9 0 9 ${w * .4} 5 ${w * .7} 2 ${w * .92}-8Z`, '#12A56F') + ln(`M-8 6V${8 + h * .24}M8 6V${6 + h * .2}`, '#fff', 2.8) },
  'te-blouse': { c: '#F1F5FF', s: '#BCC9F6', sl: 2, d: (w, h) => p(`M${-w * .3}-6H${w * .3}L4 ${h + 4}H-4Z`, '#23D791') + p(`M0-6H${w * .3}L4 ${h + 4}H0Z`, '#17B877') + p(`M${-w * .3}-6L-4 ${h * .62} ${-w * .52} ${h * .2} ${-w * .42} ${h * .04} ${-w * .62}-4Z`, '#EEF2FF', round('#CBD6FF', 1.6)) + p(`M${w * .3}-6L4 ${h * .62} ${w * .52} ${h * .2} ${w * .42} ${h * .04} ${w * .62}-4Z`, '#DDE5FF', round('#B9C6F6', 1.6)) + rr(w * .36, h * .42, w * .34, h * .26, 2.5, '#EEF2FF', round('#B9C6F6', 1.6)) + ln(`M${w * .45} ${h * .42}V${h * .28}`, '#2F62F5', 3) + ln(`M${w * .58} ${h * .42}V${h * .3}`, '#FF7A6B', 3) + ci(-w * .16, h * .74, 1.9, '#B9C6F6') + ci(-w * .16, h * .9, 1.9, '#B9C6F6') },
  'te-costume': { c: '#27368A', s: '#17225E', sl: 2, lg: '#1F2C73', d: (w, h) => p(`M${-w * .42}-8H${w * .42}L0 ${h * .6}Z`, '#fff') + p(`M0-8H${w * .42}L0 ${h * .6}Z`, '#DDE5FF') + p(`M${-w * .42}-8L0 ${h * .62} ${-w * .5} ${h * .3}${-w * .7}-4Z`.replace(/(\d)(-)/g, '$1 $2'), '#3D50B8') + p(`M${w * .42}-8L0 ${h * .62} ${w * .5} ${h * .3} ${w * .7}-4Z`, '#31429F') + ln(`M0 ${h * .62}V${h}`, '#17225E', 2) + ci(5, h * .74, 2.1, '#FFC861') + p(`M${w * .44} ${h * .4}L${w * .7} ${h * .36} ${w * .66} ${h * .26} ${w * .58} ${h * .34} ${w * .5} ${h * .27}Z`, '#FF7A6B'), o: () => p('M0 4C-6-3-14-4-16-1-17 3-17 7-15 10-12 11-6 9 0 4ZM0 4C6-3 14-4 16-1 17 3 17 7 15 10 12 11 6 9 0 4Z', '#FF7A6B') + p('M0 4C6-3 14-4 16-1 17 3 17 7 15 10 15 5 8 3 0 4Z', '#D9534A') + rr(-3.6, -.2, 7.2, 8.4, 3, '#FF9C90') },
  'te-cape': { c: null, sl: 0, b: S => { const w = S.sx, y = S.sy - 9; return `<g class="kv-cape">${p(`M${-w} ${y}C${-w - 16} ${y + 26} ${-w - 24} ${S.yB - 14} ${-w - 28} ${S.yB + 2}Q${-w * .75} ${S.yB + 12} ${-w * .5} ${S.yB + 1} 0 ${S.yB + 13} ${w * .5} ${S.yB + 1} ${w * .75} ${S.yB + 12} ${w + 28} ${S.yB + 2}C${w + 24} ${S.yB - 14} ${w + 16} ${y + 26} ${w} ${y}Z`, '#FF7A6B') + p(`M${w} ${y}C${w + 16} ${y + 26} ${w + 24} ${S.yB - 14} ${w + 28} ${S.yB + 2}Q${w * .75} ${S.yB + 12} ${w * .5} ${S.yB + 1}L${w * .6} ${y}Z`, '#D9534A') + ln(`M${-w - 7} ${y + 26}Q${-w - 14} ${S.yB - 20} ${-w - 17} ${S.yB - 4}`, '#FFB3A8', 3.2, op(.75))}</g>`; }, o: (w, h) => ln(`M${-w * .86}-6Q0 7 ${w * .86}-6`, '#D9534A', 8) + ln(`M${-w * .86}-7.5Q0 5 ${w * .86}-7.5`, '#FF7A6B', 5.5) + at(0, 2.5, .85, p(STAR, '#E8A62E', round('#E8A62E', 6)) + p(STAR, '#FFE3A0', round('#FFE3A0', 2))) },
  'te-salopette': { c: '#FFC861', s: '#E09A2C', sl: 1, lg: '#30479E', d: (w, h) => p(`M${-w - 8} ${h * .56}Q0 ${h * .7} ${w + 8} ${h * .56}V${h + 9}H${-w - 8}Z`, '#30479E') + p(`M${w * .55} ${h * .6}L${w + 8} ${h * .54}V${h + 9}H${w * .3}Z`, '#22357F') + p(`M${-w * .42} ${h * .24}H${w * .42}L${w * .5} ${h * .7}H${-w * .5}Z`, '#3B57BE', round('#3B57BE', 4)) + ln(`M${-w * .4} ${h * .24}L${-w * .72}-8M${w * .4} ${h * .24}L${w * .72}-8`, '#3B57BE', 6.5) + rr(-w * .2, h * .38, w * .4, h * .25, 3, '#30479E') + ln(`M${-w * .2} ${h * .45}H${w * .2}`, '#FFC861', 1.6, ' stroke-dasharray="3 2.5" stroke-linecap="butt"') + ci(-w * .39, h * .26, 3, '#FFE3A0') + ci(w * .39, h * .26, 3, '#FFE3A0') },
  'te-cire': { c: '#FFC861', s: '#E8A62E', sl: 2, d: (w, h) => p(`M-3-6H3V${h + 6}H-3Z`, '#E8A62E') + ln(`M6 6V${h}`, '#D18F20', 1.8) + [.28, .56, .82].map(k => ln(`M-7 ${h * k}H8`, '#8A5A12', 2.2) + rr(-9, h * k - 2.3, 6.5, 4.6, 2.2, '#8A5A12')).join('') + ln(`M${-w * .66} ${h * .58}H${-w * .34}M${w * .4} ${h * .58}H${w * .7}`, '#D18F20', 3.2), o: w => p(`M${-w * .9}-8C${-w * .4} 1 ${w * .4} 1 ${w * .9}-8L${w * .72} 7Q${w * .4} 11 2 4 ${-w * .4} 12 ${-w * .72} 7Z`, '#FFDF9C') + p(`M${w * .9}-8L${w * .72} 7Q${w * .4} 11 2 4 ${w * .6} 3 ${w * .9}-8Z`, '#E8A62E') },
  'te-pull': { c: '#F0625A', s: '#C9433F', sl: 2, d: (w, h) => { const y = h * .42; let t = ''; for (let i = -4; i <= 4; i++) t += at(i * w * .26, y, 1, p(i % 2 ? 'M0-5L5 0 0 5-5 0Z' : 'M0-6.5L6 3H2V6.5H-2V3H-6Z', i % 2 ? '#FFC861' : '#fff')); return ln(`M${-w - 4} ${y - 11}H${w + 4}M${-w - 4} ${y + 11}H${w + 4}`, '#FFF4DE', 2.6) + ln(`M${-w - 4} ${y + 16.5}H${w + 4}`, '#FFF4DE', 2.6, ' stroke-dasharray=".1 6"') + t; }, o: w => p(`M${-w * .84}-11Q0-3 ${w * .84}-11V-2Q0 9 ${-w * .84}-2Z`, '#FF8A80', round('#FF8A80', 3)) + p(`M${w * .84}-11V-2Q${w * .5} 4 ${w * .28} 4.5L${w * .3}-5Q${w * .6}-6 ${w * .84}-11Z`, '#C9433F') + ln(`M${-w * .55}-5V1M${-w * .27}-2V4M0-1.5V4.5M${w * .27}-2V4M${w * .55}-5V1`, '#C9433F', 1.8, op(.7)) },
  'te-espace': { c: '#F2F5FF', s: '#B4C0EC', sl: 2, lg: '#DDE4FF', d: (w, h) => ln(`M${-w * .72}-4V${h}M${w * .72}-4V${h}`, '#FF7A6B', 4.5) + rr(-w * .42, h * .24, w * .84, h * .42, 5, '#CBD6FF') + rr(-w * .42, h * .24, w * .84, h * .38, 5, '#27368A') + rr(-w * .32, h * .32, w * .3, h * .2, 2, '#4FE6AB') + ci(w * .1, h * .43, 2.7, '#FFC861') + ci(w * .27, h * .43, 2.7, '#FF7A6B') + ln(`M${-w} ${h * .8}Q0 ${h * .9} ${w} ${h * .8}`, '#B4C0EC', 4), o: w => ln(`M${-w * .88}-7Q0 9 ${w * .88}-7`, '#7C8AC9', 9.5) + ln(`M${-w * .88}-9Q0 6 ${w * .88}-9`, '#DDE4FF', 6.5) + ln(`M${-w * .6}-5Q${-w * .4}-1.5 ${-w * .2}-1`, '#fff', 2.4) }
};
const FOOT = 'M-15 10C-18 2-11-4-3-5 5-6 10-1 10 5 10 8 9 10 6 10Z';
const SHOE = {
  'ch-baskets': () => p('M-17 7C-18 0-11-4-6-8L8-9C11-4 11 2 11 7Z', '#FF7A6B') + p('M8-9C11-4 11 2 11 7H4C6 0 5-5 3-8.5Z', '#D9534A') + p('M-17 7C-18 1-13-2-9-4-7-1-7 4-8 7Z', '#fff') + ln('M-6-5L-1-1M-2.5-7L2-3', '#fff', 2.4) + rr(-18.5, 5, 30.5, 6, 3, '#fff') + rr(-18.5, 8.5, 30.5, 2.5, 1.2, '#CBD6FF'),
  'ch-bottes': () => p('M-16 9C-18 1-11-3-8-5L-8-15H9L10 9Z', '#23D791', round('#23D791', 2)) + p('M3-15H9L10 9H1C5 2 4-6 3-15Z', '#0FA36C') + rr(-10.5, -18, 21.5, 6, 3, '#7BF0C2') + rr(-18, 7, 30, 4, 2, '#0B7F56') + ln('M-12 2Q-10 0-8-1', '#fff', 2.2, op(.7)),
  'ch-lapin': () => p('M-9-3C-19-10-20-20-15-21-10-21-7-11-5-4ZM-3-4C-6-14-4-23 1-22 5-20 4-10 1-4Z', '#fff') + p('M-10-6C-16-11-17-17-15-17.5-12-18-9-10-8-5.5ZM-1.5-6C-3-13-2-18.5 .5-18.5 2.5-17 1.5-10 .2-5.5Z', '#FFB3C4') + p('M-18 8C-20-4-10-8-2-8 8-8 12-1 11 8Q-3 13-18 8Z', '#fff') + p('M11 8C12-1 8-8 0-8 6-3 6 4 2 10Q7 9.5 11 8Z', '#D3DCFB') + ci(-12, 0, 1.7, NUIT) + ci(-4, 0, 1.7, NUIT) + el(-8.5, 3, 2, 1.5, '#FF7A9A'),
  'ch-patins': () => ci(-11, 9.5, 4, '#FF7A6B') + ci(-2, 9.5, 4, '#FF7A6B') + ci(7, 9.5, 4, '#D9534A') + rr(-16, 4.5, 28, 3.6, 1.8, '#7C8AC9') + p('M-16 5C-17-2-11-6-7-8L-7-16H9L10 5Z', '#fff', round('#fff', 1.5)) + p('M4-16H9L10 5H3C6-2 5-9 4-16Z', '#CBD6FF') + rr(-9.5, -18, 20.5, 5, 2.5, '#2F62F5') + ln('M-6-8L0-6M-6-3.5L0-1.5', '#2F62F5', 2.2),
  'ch-palmes': () => p('M-4-5C-12-3-22 3-28 8-28 12-22 12-16 11H8C12 8 12-4 6-6Z', '#FFC861') + p('M-28 8C-28 12-22 12-16 11H8C11 9 11 4 10 0 8 7-12 8-28 8Z', '#E8A62E') + ln('M-20 7L-7 0M-13 8L-3 3', '#D18F20', 2) + p('M-6-5Q1-10 8-5L9 1Q1-3-7 0Z', '#3B57BE'),
  'ch-ville': () => p('M-17 7C-18-1-10-3-5-8H9C11-3 11 3 11 7Z', '#7A4A2B') + p('M9-8C11-3 11 3 11 7H3C6 1 5-4 4-8Z', '#5A331B') + p('M-17 7C-18 0-12-2-9-4-7-1-8 4-9 7Z', '#96613C') + ln('M-13 1Q-12-.5-10-1', '#fff', 2, op(.6)) + rr(-18, 6, 30, 4.6, 2, '#3A2012') + ln('M-4-5L1-2M-1-7L4-4', '#E3CFA8', 1.9)
};
/* sacs : b(S) derrière le corps, f(S) devant ; i = dessin seul */
const strap = (S, c, s) => flip(ln(`M${S.sx - 7} ${S.ny - 7}C${S.sx - 11} ${S.ny + 6} ${S.sx - 9} ${S.ny + S.h * .4} ${wAt(S, S.ny + S.h * .55) - 3} ${S.ny + S.h * .52}`, s, 7.5) + ln(`M${S.sx - 8} ${S.ny - 8}C${S.sx - 12} ${S.ny + 5} ${S.sx - 10} ${S.ny + S.h * .4} ${wAt(S, S.ny + S.h * .55) - 4} ${S.ny + S.h * .5}`, c, 5));
const pack = (S, f) => { const w = S.w + 13, y = S.ny - 10, h = S.h + 6; return f(w, y, h); };
const BAG = {
  'sa-dos': { b: S => pack(S, (w, y, h) => rr(-w, y, 2 * w, h, 15, '#FF7A6B') + p(`M${w - 14} ${y}Q${w} ${y} ${w} ${y + 15}V${y + h - 15}Q${w} ${y + h} ${w - 14} ${y + h}H${w - 26}V${y}Z`, '#D9534A') + rr(-w - 7, y + h * .46, 14, h * .42, 5, '#FFC861') + rr(w - 7, y + h * .46, 14, h * .42, 5, '#E8A62E')), f: S => strap(S, '#FFC861', '#D18F20'),
    i: () => ln('M-10-32Q-10-44 0-44T10-32', '#D9534A', 5) + rr(-30, -34, 60, 70, 20, '#FF7A6B') + p('M10-34Q30-34 30-14V16Q30 36 10 36 22 20 22 0T10-34Z', '#D9534A') + rr(-22, 4, 44, 26, 8, '#FFC861') + p('M22 14V22Q22 30 14 30H-14Q-22 30-22 22 0 28 22 14Z', '#E8A62E') + ln('M-22-12H22', '#FFF4DE', 3) + ln('M0 4V12', '#fff', 4) + ln('M-22-20Q-20-27-13-28', '#fff', 3.5, op(.6)) },
  'sa-facteur': { b: () => '', f: S => { const x = -wAt(S, S.ny + S.h * .62), y = S.ny + S.h * .5; return ln(`M${S.sx - 8} ${S.ny - 7}Q${S.sx * .3} ${S.ny + S.h * .2} ${x + 6} ${y + 4}`, '#5A331B', 6) + ln(`M${S.sx - 9} ${S.ny - 8.5}Q${S.sx * .3 - 1} ${S.ny + S.h * .2 - 1.5} ${x + 5} ${y + 2}`, '#A06A3F', 4) + at(x + 4, y + 11, .5 + S.fs * .16, BAG['sa-facteur'].i()); },
    i: () => rr(-28, -18, 56, 42, 9, '#8B5A34') + p('M28-9V15Q28 24 19 24H4Q22 16 20-18 28-16 28-9Z', '#6B4226') + p('M-29-14Q-29-22-20-22H20Q29-22 29-14V-2Q0 16-29-2Z', '#B57A48') + p('M29-14V-2Q15 7 0 7 20-2 20-22 29-21 29-14Z', '#96613C') + rr(-6, -3, 12, 14, 3.5, '#FFC861') + ci(0, 5, 2, '#8A5A12') + ln('M-22-15H-8', '#E0AE7E', 3) },
  'sa-guitare': { b: S => `<g transform="translate(${S.fs < .9 ? 2 : 6} ${S.ny + S.h * (S.fs < .9 ? -.35 : .3)}) rotate(38) scale(${r1(.9 + S.fs * .18)})">${BAG['sa-guitare'].g()}</g>`, f: S => ln(`M${-S.sx + 8} ${S.ny - 7}Q0 ${S.ny + S.h * .3} ${wAt(S, S.ny + S.h * .7) - 4} ${S.ny + S.h * .66}`, '#3A2012', 6.5) + ln(`M${-S.sx + 8} ${S.ny - 8.5}Q0 ${S.ny + S.h * .3 - 1.5} ${wAt(S, S.ny + S.h * .7) - 4} ${S.ny + S.h * .66 - 1.5}`, '#23D791', 3.6),
    g: () => rr(-7, -88, 14, 62, 6, '#5A331B') + rr(-9, -100, 18, 24, 7, '#7A4A2B') + p('M0-46C16-46 24-34 19-24 15-16 30-10 30 8 30 26 16 36 0 36S-30 26-30 8C-30-10-15-16-19-24-24-34-16-46 0-46Z', '#7A4A2B') + p('M6-45C18-43 24-33 19-24 15-16 30-10 30 8 30 26 16 36 0 36 18 28 20 10 14-4 6-18 16-30 6-45Z', '#5A331B') + ln('M-21 0Q-24 10-18 20', '#B57A48', 3.5) + ci(-6, -94, 2, '#FFC861') + ci(-6, -84, 2, '#FFC861'),
    i: () => `<g transform="translate(-12 14) rotate(35) scale(.68)">${BAG['sa-guitare'].g()}</g>` },
  'sa-fusee': { b: S => pack(S, (w, y, h) => { const k = r1(h / 62); return flip(at(w - 7, y + h * .4, Math.max(.7, k), `<g class="kv-flm">${p('M-7 24C-9 34-3 38 0 48 3 38 9 34 7 24Z', '#FF7A6B') + p('M-3.5 24C-4 31-1 33 0 39 1 33 4 31 3.5 24Z', '#FFE3A0')}</g>` + p('M-10 20L-14 28H14L10 20Z', '#4C5687') + p('M-11-14C-11-28-4-34 0-38 4-34 11-28 11-14V22H-11Z', '#EEF2FF') + p('M3-35C7-31 11-26 11-14V22H3Z', '#B4C0EC') + p('M-9-20C-7-29-3-34 0-38 3-34 7-29 9-20Z', '#FF7A6B') + rr(-11, 4, 22, 6, 0, '#2F62F5'))) + rr(-w + 8, y + h * .3, 2 * w - 16, h * .4, 6, '#7C8AC9'); }), f: S => strap(S, '#CBD6FF', '#5F6DA8') + at(0, S.ny + S.h * .5, 1, rr(-S.w * .8, -3.5, S.w * 1.6, 7, 3.5, '#5F6DA8') + rr(-S.w * .8, -4.5, S.w * 1.6, 6, 3, '#CBD6FF') + ci(0, -1, 6.5, '#E8A62E') + ci(-.5, -1.5, 5, '#FFC861')),
    i: () => rr(-16, -14, 32, 30, 6, '#7C8AC9') + rr(-6, -8, 12, 16, 4, '#27368A') + ci(0, 0, 3, '#4FE6AB') + flip(at(20, -4, 1, p('M-7 24C-9 34-3 38 0 46 3 38 9 34 7 24Z', '#FF7A6B') + p('M-3.5 24C-4 31-1 33 0 38 1 33 4 31 3.5 24Z', '#FFE3A0') + p('M-10 20L-14 27H14L10 20Z', '#4C5687') + p('M-11-14C-11-28-4-34 0-38 4-34 11-28 11-14V22H-11Z', '#EEF2FF') + p('M3-35C7-31 11-26 11-14V22H3Z', '#B4C0EC') + p('M-9-20C-7-29-3-34 0-38 3-34 7-29 9-20Z', '#FF7A6B') + rr(-11, 4, 22, 6, 0, '#2F62F5'))) },
  'sa-tortue': { b: S => pack(S, (w, y, h) => el(0, y + h * .52, w + 5, h * .62 + 4, '#FFE3A0') + el(0, y + h * .5, w + 1, h * .6 + 1, '#17B877') + flip(p(`M${w - 14} ${y + h * .05}Q${w + 4} ${y + h * .5} ${w - 14} ${y + h * .96}L${w - 22} ${y + h * .5}Z`, '#4FE0A6') + ln(`M${w - 20} ${y + h * .3}L${w} ${y + h * .32}M${w - 20} ${y + h * .7}L${w} ${y + h * .7}`, '#0B7F56', 3)))
    , f: S => strap(S, '#7BF0C2', '#0E8F63'),
    i: () => el(0, 2, 36, 38, '#FFE3A0') + el(0, 0, 32, 34, '#17B877') + p('M12-31C40-22 40 22 12 31 24 14 24-14 12-31Z', '#0E8F63') + p('M0-18L15-9V9L0 18-15 9V-9Z', '#4FE0A6', round('#4FE0A6', 4)) + ln('M0-20V-32M17-10L28-16M17 10L28 16M0 20V32M-17-10L-28-16M-17 10L-28 16', '#0B7F56', 3.2) + ln('M-9-8L0-13', '#fff', 3, op(.7)) }
};
/* effets : particules autour du corps [x, y, échelle, retard] */
const SPOT = [[-78, 84, 1, 0], [76, 66, 1.15, -1.1], [-84, 146, .8, -2.3], [84, 128, .85, -.6], [-60, 40, .75, -1.7], [62, 24, .8, -2.9], [88, 178, .7, -3.4], [-86, 188, .7, -.9]];
const FXI = {
  'fx-bulles': () => ci(0, 0, 8, '#8FB0FF', op(.35)) + `<circle r="7.5" fill="none" stroke="#8FB0FF" stroke-width="2.2"/>` + ln('M-4-1.5Q-3.5-4-1-4.5', '#fff', 2.4),
  'fx-lucioles': () => ci(0, 0, 8, '#FFE07A', op(.32)) + ci(0, 0, 4, '#FFC861') + ci(-1, -1, 1.7, '#FFF8DC'),
  'fx-etoiles': i => p(STAR, i % 2 ? '#FF9C90' : '#FFC861', round(i % 2 ? '#FF9C90' : '#FFC861', 3)) + p('M0-9L-2.6-3.2-8.8-2.7-4.1 1.4Z', '#fff', op(.45)),
  'fx-musique': i => i % 2 ? ln('M-1 6V-8Q5-7 6-2', '#23B97F', 3.2) + el(-4, 6.5, 4.6, 3.6, '#23B97F') : ln('M-4 6V-7L7-9V4', '#7A4DFF', 3.2) + ln('M-4-6L7-8', '#7A4DFF', 5) + el(-6.5, 6.5, 4, 3.3, '#7A4DFF') + el(4.5, 4.5, 4, 3.3, '#7A4DFF'),
  'fx-flocons': () => ln('M0-9V9M-7.8-4.5L7.8 4.5M7.8-4.5L-7.8 4.5M-2.5-8L0-5.5 2.5-8M-2.5 8L0 5.5 2.5 8', '#7FB4FF', 2.5),
  'fx-petales': i => p('M0 9C-10 3-9-7-3-9L0-6 3-9C9-7 10 3 0 9Z', i % 2 ? '#FF9EBB' : '#FF7FA6') + p('M0 9C10 3 9-7 3-9L0-6Q3 2 0 9Z', i % 2 ? '#F27C9F' : '#E55F88')
};
const T = (id, slot, name, price, rank) => ({ id, slot, name, price, rank });
const ITEMS = [
  T('gl-rondes', 'glasses', 'Lunettes rondes', 60, 1), T('gl-atelier', 'glasses', 'Lunettes d’atelier', 90, 2), T('gl-soleil', 'glasses', 'Lunettes de soleil', 120, 3), T('gl-coeur', 'glasses', 'Lunettes cœur', 180, 6), T('gl-plongee', 'glasses', 'Masque de plongée', 220, 8), T('gl-aviateur', 'glasses', 'Lunettes de pilote', 280, 11), T('gl-monocle', 'glasses', 'Monocle doré', 420, 16),
  T('ca-bleue', 'cap', 'Casquette Level Up', 50, 1), T('ca-envers', 'cap', 'Casquette à l’envers', 80, 2), T('ca-visiere', 'cap', 'Visière de sport', 110, 4), T('ca-marin', 'cap', 'Bonnet de marin', 190, 7), T('ca-gavroche', 'cap', 'Casquette de Londres', 260, 10), T('ca-helice', 'cap', 'Casquette à hélice', 380, 14),
  T('ha-bonnet', 'hat', 'Bonnet à pompon', 70, 1), T('ha-paille', 'hat', 'Chapeau de paille', 130, 3), T('ha-chantier', 'hat', 'Casque de chantier', 160, 5), T('ha-chef', 'hat', 'Toque de chef', 210, 7), T('ha-pirate', 'hat', 'Chapeau de pirate', 340, 12), T('ha-diplome', 'hat', 'Coiffe de diplôme', 400, 15), T('ha-magie', 'hat', 'Chapeau de magie', 480, 18), T('ha-forme', 'hat', 'Haut-de-forme', 560, 20), T('ha-couronne', 'hat', 'Couronne royale', 900, 25),
  T('te-mariniere', 'outfit', 'Marinière', 90, 1), T('te-capuche', 'outfit', 'Sweat à capuche', 150, 3), T('te-salopette', 'outfit', 'Salopette', 200, 5), T('te-cire', 'outfit', 'Ciré jaune', 240, 7), T('te-pull', 'outfit', 'Pull d’hiver', 290, 9), T('te-blouse', 'outfit', 'Blouse de labo', 350, 12), T('te-costume', 'outfit', 'Costume chic', 500, 16), T('te-cape', 'outfit', 'Cape de héros', 620, 19), T('te-espace', 'outfit', 'Combinaison spatiale', 850, 24),
  T('ch-baskets', 'shoes', 'Baskets corail', 60, 1), T('ch-bottes', 'shoes', 'Bottes de pluie', 100, 3), T('ch-lapin', 'shoes', 'Chaussons lapin', 170, 6), T('ch-palmes', 'shoes', 'Palmes', 200, 8), T('ch-ville', 'shoes', 'Souliers vernis', 260, 11), T('ch-patins', 'shoes', 'Patins à roulettes', 360, 14),
  T('sa-dos', 'bag', 'Sac à dos', 80, 2), T('sa-facteur', 'bag', 'Sacoche en cuir', 160, 5), T('sa-tortue', 'bag', 'Carapace de tortue', 300, 10), T('sa-guitare', 'bag', 'Étui à guitare', 440, 15), T('sa-fusee', 'bag', 'Sac fusée', 750, 22),
  T('co-menthe', 'color', 'Menthe fraîche', 100, 2), T('co-peche', 'color', 'Pêche', 140, 4), T('co-lagon', 'color', 'Lagon', 180, 6), T('co-miel', 'color', 'Miel', 240, 9), T('co-framboise', 'color', 'Framboise', 320, 13), T('co-minuit', 'color', 'Minuit', 520, 18),
  T('fx-bulles', 'fx', 'Bulles', 120, 2), T('fx-petales', 'fx', 'Pétales', 230, 6), T('fx-musique', 'fx', 'Notes de musique', 310, 10), T('fx-flocons', 'fx', 'Flocons', 390, 13), T('fx-lucioles', 'fx', 'Lucioles', 540, 17), T('fx-etoiles', 'fx', 'Pluie d’étoiles', 700, 21)
];
const BYID = {}; ITEMS.forEach(i => { BYID[i.id] = i; });

/* ---------- assemblage ---------- */
const mid = o => p(`M-90-12Q0 12 90-12V130H-90Z`, o);
function garment(S, d, g, o) { // tissu : le contour du corps, un peu plus épais, coupé à l'encolure
  if (!o.c) return o.o ? at(0, S.ny, 1, o.o(S.w, S.h)) : '';
  return `<g clip-path="url(#${g}n)"><path d="${d}" fill="${o.s}" stroke="${o.s}" stroke-width="4"/><g clip-path="url(#${g}b)"><path d="${d}" fill="${o.c}" transform="translate(-7 -4)"/>${at(0, S.ny, 1, o.d(S.w, S.h))}</g></g>` + (o.o ? at(0, S.ny, 1, o.o(S.w, S.h)) : '');
}
function arm(S, c, o, side, ps, gold) {
  const w = S.aw, u = S.u, f = S.f, k = r1(w / 12.5 * 10) / 10, fs = S.f + 1;
  const sl = o && o.sl, sc = o && (o.st || o.c), ss = o && o.s;
  const hand = `<g transform="translate(0 ${f}) scale(${k})"><g class="kv-h"${ps.h ? ' data-f="1"' : ''}>` + ln('M-3.2 2L-5 8.5M0 3V10M3.2 2L5 8.5M4.5-1L9.5 3.5', c.ls, 5.2, ' transform="translate(1 1.2)"') + ln('M-3.2 2L-5 8.5M0 3V10M3.2 2L5 8.5M4.5-1L9.5 3.5', c.l, 5) + ci(0, 1, 6.8, c.l) + '</g></g>';
  const cuff = sl === 2 ? ln(`M0 0V${f - 4}`, ss, w + 4, ' transform="translate(1.3 1)"') + ln(`M0 0V${f - 4}`, o.c, w + 2.5) + ln(`M${-w * .42} ${f - 1}H${w * .42}`, ss, 3) : gold ? ln(`M${-w * .4} ${f - 4}H${w * .4}`, '#E8A62E', 5) + ln(`M${-w * .4} ${f - 5}H${w * .4}`, '#FFC861', 3) : '';
  return `<g transform="translate(${side * S.sx} ${S.sy})${side > 0 ? ' scale(-1 1)' : ''}"><g class="kv-a ${side < 0 ? 'l' : 'r'}" style="transform:${ps.t}"><g class="kv-sw">${ln(`M0 0V${u}`, sl === 2 ? ss : c.ls, w + (sl === 2 ? 2 : 0), ' transform="translate(1.3 1.4)"')}<g transform="translate(0 ${u})"><g class="kv-f" style="transform:${ps.e}"><g class="kv-fw">${ln(`M0 0V${fs}`, c.ls, w - .5, ' transform="translate(1.3 1.4)"')}${ln(`M0 0V${fs}`, c.l, w - .5)}${cuff}${hand}</g></g></g>${ln(`M0 0V${u}`, sl === 2 ? o.c : c.l, w + (sl === 2 ? 2.5 : 0))}${sl === 1 ? ln(`M0 0V${u * .5}`, ss, w + 4.5, ' transform="translate(1.3 1)"') + ln(`M0 0V${u * .5}`, o.c, w + 3.5) + (o.st ? ln(`M${-w * .5} ${u * .5 + 1}H${w * .5}`, o.st, 3) : '') : ''}</g></g></g>`;
}
function leg(S, c, o, side, shoe) {
  const w = S.aw + 1.5, col = o && o.lg || c.f, sh = o && o.lg ? o.s : c.fs;
  const foot = shoe ? shoe() : p(FOOT, c.fs) + p('M-14.5 8C-16 1-10-4-3-5 3-5.5 7-2 7.5 2 6 7-4 8-14.5 8Z', c.f) + ln('M-10 .5Q-7-2-4-2', c.h, 2.2, op(.6));
  return `<g transform="translate(${side * S.lx} ${S.hip})${side > 0 ? ' scale(-1 1)' : ''}"><g class="kv-l ${side < 0 ? 'l' : 'r'}">${ln(`M0 0V${r1(S.ll)}`, sh, w, ' transform="translate(1.2 0)"') + ln(`M0 0V${r1(S.ll)}`, col, w - 1)}<g transform="translate(0 ${r1(S.ll)}) scale(${S.fs})">${foot}</g></g></g>`;
}
const face = (S, c, g, m) => { const F = FACE[m], E = EYES[F[0]]; return [-1, 1].map(s => at(s * S.ed, S.ey, S.es, E(c, g))).join(''); };
const brow = (S, c, F, i) => at((i ? 1 : -1) * S.ed, S.ey - 15.8 * S.es, S.es, `<g class="kv-br" style="transform:translate(0px,${F[2 + 2 * i]}px) rotate(${(i ? -1 : 1) * F[3 + 2 * i]}deg)">${ln('M-6 .6Q0-2.4 6 .6', c.d, 3.6)}</g>`);
const cap1 = m => FACE[m] ? m : ({ yay: 'happy', zen: 'proud' }[m] || 'idle');

/* petites tailles : visage plus grand et cadrage serré sur les premiers stades */
const TIGHT = [0, .7, .78, .88, .93, .97, 1, 1, 1, 1, 1];
const stageOf = (n, small) => small ? { ...ST[n], es: ST[n].es * 1.16, ed: ST[n].ed * 1.06, my: ST[n].my + 1 } : ST[n];
function html(opt = {}) {
  const o = opt || {}, size = o.size || 140, n = Math.max(1, Math.min(10, Math.round(o.stage) || 1)), m = cap1(o.mood || 'idle'), W = o.worn || {}, small = size < 76, S = stageOf(n, small), g = 'kv' + (++uid);
  const c = PAL[W.color] || PAL.base, hat = HAT[W.hat] || CAP[W.cap], out = OUT[W.outfit], bag = BAG[W.bag], gl = GL[W.glasses], shoe = SHOE[W.shoes], fx = FXI[W.fx], D = DECO[n] || {};
  const d = body(S, !!hat), F = FACE[m], ps = POSE[m], shade = c.s, ks = S.ed / 16.5 * (small ? 1.07 : 1), zoom = small ? Math.min(1, TIGHT[n] + (W.hat || W.cap ? .1 : 0)) : 1, eyes = `<g class="kv-ey">${face(S, c, g, m)}</g>`;
  const big = !small, glass = gl ? gl(r1((wAt(S, S.ey) - 1) / ks)) : '';
  const glassed = glass.includes('EYES'); // masque fermé : les yeux se dessinent derrière la vitre
  const [g1, g2] = glassed ? glass.split('EYES') : ['', glass], gw = t => t ? at(0, S.ey, r1(ks * 100) / 100, t) : '';
  const parts = i => SPOT.filter((q, k) => big ? true : k < 4).map((q, k) => k % 2 === i ? at(q[0], q[1], big ? q[2] : q[2] * 1.5, `<g class="kv-p" style="--d:${q[3]}s">${fx(k)}</g>`) : '').join('');
  scan();
  return `<span class="kv${o.still ? ' still' : ''}" data-m="${m}" data-s="${n}"${small ? ' data-z="1"' : ''}${W.color && PAL[W.color] ? ` data-c="${W.color}"` : ''}${W.fx ? ` data-x="${W.fx}"` : ''} style="width:${size}px;height:${r1(size * 1.1)}px"><svg viewBox="0 0 200 220" width="${size}" height="${r1(size * 1.1)}" aria-hidden="true" focusable="false"><defs><linearGradient id="${g}g" gradientUnits="userSpaceOnUse" x1="${-S.hw}" y1="${S.hy - 30}" x2="${S.hw}" y2="${S.yB}"><stop offset="0" stop-color="${c.a}"/><stop offset=".48" stop-color="${c.b}"/><stop offset="1" stop-color="${c.c}"/></linearGradient><clipPath id="${g}b"><path d="${d}"/></clipPath><clipPath id="${g}e"><ellipse rx="9.6" ry="11.4"/></clipPath>${out && out.c ? `<clipPath id="${g}n"><path d="M-90 ${S.ny - 14}Q0 ${S.ny + 14} 90 ${S.ny - 14}V230H-90Z"/></clipPath>` : ''}</defs><g transform="translate(100 ${r1(214 - 214 / zoom)}) scale(${r1(100 / zoom) / 100})"><g class="kv-sh">${el(0, 207, n === 10 ? 34 : 24 + S.lx, 5.5, '#0A0F2E', op(.2))}</g>${fx ? parts(0) : ''}<g class="kv-all"><g class="kv-bd"><g>${D.b ? D.b(c) : ''}</g>${out && out.b ? out.b(S) : ''}${bag ? bag.b(S) : ''}</g>${leg(S, c, out, -1, shoe) + leg(S, c, out, 1, shoe)}<g class="kv-bd"><g clip-path="url(#${g}b)"><path d="${d}" fill="${shade}"/><path d="${d}" fill="url(#${g}g)" transform="translate(${S.off || "-6 -5"})"/>${el(-4, S.ny + S.h * .56, S.w * .62, S.h * .42, c.h, op(.2))}</g>${ln(`M${-S.hw + 1} ${S.ey - 3}C${-S.hw + 1} ${S.ey - 13} ${-S.hw + 4} ${S.hy + 2} ${-S.hw + 9} ${S.hy - 5}`, '#fff', 5, op(.55))}${garment(S, d, g, out || {})}${D.t && !hat ? at(0, S.hy, 1, D.t(c)) : ''}<g class="kv-fc">${flip(el(S.ed + 13, S.my - 5, 5.6, 3.8, '#FF7A9A', op(.5)))}${gw(g1)}${eyes}${brow(S, c, F, 0) + brow(S, c, F, 1)}${gw(g2)}${at(0, S.my, S.es, `<g class="kv-mo">${MOUTH[F[1]]()}</g>`)}</g>${D.f ? D.f(S, c, out, hat) : ''}${hat ? at(0, S.hy, r1(S.hw / 36 * 100) / 100, `<g class="kv-hat">${hat()}</g>`) : ''}${bag ? bag.f(S) : ''}${arm(S, c, out, -1, pose(S, ps[0]), n === 10) + arm(S, c, out, 1, pose(S, ps[1]), n === 10)}</g><g class="kv-ex">${EXTRA[m] ? EXTRA[m](S) : ''}</g></g>${fx ? parts(1) : ''}</g></svg></span>`;
}
function set(elm, mood, ms) {
  const k = elm && (elm.classList && elm.classList.contains('kv') ? elm : elm.querySelector && elm.querySelector('.kv'));
  if (!k) return null;
  const m = cap1(mood), S = stageOf(+k.dataset.s, k.dataset.z), c = PAL[k.dataset.c] || PAL.base, F = FACE[m], q = s => k.querySelector(s);
  clearTimeout(k._t);
  if (k.dataset.m !== m) {
    const g = k.querySelector('clipPath').id.slice(0, -1);
    k.dataset.m = m;
    q('.kv-ey').innerHTML = face(S, c, g, m); q('.kv-mo').innerHTML = MOUTH[F[1]](); q('.kv-ex').innerHTML = EXTRA[m] ? EXTRA[m](S) : '';
    k.querySelectorAll('.kv-br').forEach((b, i) => { b.style.transform = `translate(0px,${F[2 + 2 * i]}px) rotate(${(i ? -1 : 1) * F[3 + 2 * i]}deg)`; });
    ['l', 'r'].forEach((s, i) => { const P = pose(S, POSE[m][i]), a = q('.kv-a.' + s); a.style.transform = P.t; a.querySelector('.kv-f').style.transform = P.e; const h = a.querySelector('.kv-h'); if (P.h) h.dataset.f = 1; else delete h.dataset.f; });
  }
  if (ms) k._t = setTimeout(() => set(k, 'idle'), ms);
  return k;
}
/* Hors écran : les animations se mettent en pause */
let io, queued;
function scan() {
  if (queued || typeof document === 'undefined' || !window.IntersectionObserver) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    io = io || new IntersectionObserver(l => l.forEach(e => { if (!e.target.isConnected) io.unobserve(e.target); else e.target.classList.toggle('off', !e.isIntersecting); }), { rootMargin: '60px' });
    document.querySelectorAll('.kv:not([data-o])').forEach(k => { k.dataset.o = 1; io.observe(k); });
  });
}
/* ---------- icônes de boutique ---------- */
function icon(id, size = 64) {
  const it = BYID[id]; if (!it) return '';
  const g = 'ki' + (++uid); let vb, t;
  if (it.slot === 'glasses') { vb = [-46, -46, 92, 92]; t = at(0, 2, 1.05, GL[id](id === 'gl-monocle' ? 30 : 38).replace('EYES', '')); if (id === 'gl-monocle') vb = [-13, -20, 60, 60]; }
  else if (it.slot === 'cap') { vb = [-52, -66, 112, 112]; t = CAP[id](); }
  else if (it.slot === 'hat') { vb = [-66, -90, 132, 132]; t = HAT[id](); }
  else if (it.slot === 'shoes') { vb = [-32, -36, 64, 64]; t = at(13, -3, .9, `<g transform="scale(-1 1)">${SHOE[id]()}</g>`) + at(-9, 4, 1, SHOE[id]()); if (id === 'ch-palmes') { vb = [-40, -40, 80, 80]; } }
  else if (it.slot === 'bag') { vb = [-46, -50, 92, 92]; t = BAG[id].i(); }
  else if (it.slot === 'fx') { vb = [-30, -30, 60, 60]; t = [[-10, 4, 1.5, 0], [14, -11, 1.05, 1], [12, 16, .8, 2]].map(q => at(q[0], q[1], q[2], FXI[id](q[3]))).join(''); }
  else if (it.slot === 'color') { const c = PAL[id]; vb = [-22, -24, 44, 44]; t = at(0, -2, 1.7, p(DROP, c.s) + p('M0-9C2-4 6 0 5.5 4.5 4.5 10-7 11-7 5-7 0-2-4 0-9Z', c.c) + p('M0-9C1.5-5 4 0 2 4 0 8-7 9-7 5-7 0-2-4 0-9Z', c.b) + ln('M-4.2 5Q-4.4 2-2.5-.6', c.h, 1.9)); }
  else {
    const o = OUT[id], S = { ny: 100, h: 66, w: 40, sx: 32, sy: 108, yB: 168 }, d = 'M-22 92C-26 101-40 102-43 108L-41 160Q-41 167-34 168 0 173 34 168 41 167 41 160L43 108C40 102 26 101 22 92Z', legs = o.lg && id !== 'te-costume';
    const a = s => `<g transform="translate(${s * 37} 110)${s > 0 ? ' scale(-1 1)' : ''} rotate(${o.sl === 2 ? 17 : 34})">${ln(`M0 0V${o.sl === 2 ? 38 : 12}`, o.s, 18, ' transform="translate(1.500 1)"') + ln(`M0 0V${o.sl === 2 ? 38 : 12}`, o.c, 16) + (o.sl === 2 ? ln('M-5 41H5', o.s, 3) : '') + (o.st ? ln('M-7 15H7', o.st, 3) : '')}</g>`;
    vb = legs ? [-58, 86, 116, 116] : [-58, 76, 116, 116];
    t = `<defs><clipPath id="${g}b"><path d="${d}"/></clipPath><clipPath id="${g}n"><path d="M-90 80H-22Q0 118 22 80H90V230H-90Z"/></clipPath></defs>` + (o.b ? `<g transform="translate(0 -4)">${o.b({ ...S, sy: 104 })}</g>` + at(0, 100, 1, o.o(36, 60)) : a(-1) + a(1) + (legs ? rr(-39, 150, 36, 44, 7, o.lg) + rr(3, 150, 36, 44, 7, o.lg) + rr(27, 150, 12, 44, 6, o.s === '#E09A2C' ? '#22357F' : o.s) : '') + garment(S, d, g, { ...o, d: (w, h) => o.d(w, h), o: o.o && (() => at(0, 1, 1, o.o(id === 'te-costume' ? 40 : 27, 60))) }));
  }
  return `<svg class="kv-ic" viewBox="${vb.join(' ')}" width="${size}" height="${size}" aria-hidden="true" focusable="false">${t}</svg>`;
}
window.Kelvin = { html, set, icon, STAGES, ITEMS, MOODS, item: id => BYID[id] };

/* ================= Effets de récompense ================= */
const COL = ['#2F62F5', '#7A4DFF', '#23D791', '#FFC861', '#FF7A6B', '#8FB0FF'];
const OUTE = 'cubic-bezier(.16,1,.3,1)', INE = 'cubic-bezier(.7,0,.84,0)', SPR = 'cubic-bezier(.34,1.56,.64,1)';
const calm = () => document.documentElement.dataset.motion === 'reduce' || matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd = (a, b) => a + Math.random() * (b - a);
const wait = ms => new Promise(r => setTimeout(r, ms));
const layer = () => { const l = document.createElement('div'); l.className = 'kv-layer'; l.setAttribute('aria-hidden', 'true'); document.body.appendChild(l); return l; };
const bit = (l, x, y, w, h, css) => { const b = document.createElement('i'); b.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;${css}`; l.appendChild(b); return b; };
const done = (l, A) => Promise.all(A.map(a => a.finished.catch(() => 0))).then(() => l.remove());
const COIN = '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><circle cx="12" cy="12.5" r="11" fill="#D18F20"/><circle cx="12" cy="11.5" r="11" fill="#FFC861"/><circle cx="12" cy="11.5" r="7.8" fill="#E8A62E"/><path d="M12 6.2c1.2 2.5 4 4.2 4 7a4 4 0 0 1-8 0c0-2.8 2.8-4.5 4-7z" fill="#FFE9B5"/></svg>';
/* vol balistique : montée freinée, chute accélérée */
const fly = (b, dx, up, dy, rot, dur, delay = 0) => b.animate([
  { transform: 'translate(0,0) rotate(0) scale(.4)', opacity: 1, easing: OUTE },
  { transform: `translate(${dx * .7}px,${-up}px) rotate(${rot * .5}deg) scale(1)`, opacity: 1, offset: .38, easing: 'cubic-bezier(.5,0,.8,.6)' },
  { transform: `translate(${dx}px,${dy}px) rotate(${rot}deg) scale(1)`, opacity: 1, offset: .92 },
  { transform: `translate(${dx * 1.03}px,${dy + 30}px) rotate(${rot * 1.1}deg) scale(.9)`, opacity: 0 }], { duration: dur, delay, fill: 'both' });
const Fx = {
  confetti({ n = 70, x, y } = {}) {
    if (calm()) return Promise.resolve();
    const l = layer(), W = innerWidth, H = innerHeight, A = [];
    for (let i = 0; i < n; i++) {
      const s = i % 2 ? 1 : -1, px = x != null ? x : s > 0 ? -8 : W + 8, py = y != null ? y : H * .72, w = rnd(7, 12), k = i % 5;
      const b = bit(l, px, py, w, k === 0 ? w : w * .55, `background:${COL[i % 6]};border-radius:${k === 0 ? '50%' : k === 1 ? '50% 0 50% 50%' : '2.5px'}`);
      A.push(fly(b, (x != null ? rnd(-W * .4, W * .4) : s * rnd(W * .08, W * .75)), rnd(H * .3, H * .75), H * .4, rnd(-900, 900), rnd(1900, 3100), rnd(0, 220)));
    }
    return done(l, A);
  },
  burst(elm) {
    if (!elm || calm()) return Promise.resolve();
    const r = elm.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, l = layer(), A = [], N = 14;
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2 + .2, rx = Math.min(r.width / 2, 170), ry = r.height / 2, D = i % 2 ? 34 : 22, line = i % 2 === 0;
      const b = bit(l, cx + Math.cos(a) * rx * .8, cy + Math.sin(a) * ry * .8, line ? 12 : 8, line ? 4 : 8, `background:${['#23D791', '#FFC861', '#8FB0FF'][i % 3]};border-radius:9px`), R = `rotate(${a}rad)`;
      A.push(b.animate([{ transform: `${R} translateX(0) scale(.3)`, opacity: 1 }, { transform: `${R} translateX(${D}px) scale(1)`, opacity: 1, offset: .55 }, { transform: `${R} translateX(${D + 9}px) scale(.1)`, opacity: 0 }], { duration: 620, easing: OUTE, fill: 'both' }));
    }
    return done(l, A);
  },
  coins(from, to, n = 8) {
    if (!from || !to || calm()) { if (to && to.animate && !calm()) to.animate([{ transform: 'scale(1.15)' }, { transform: 'none' }], 300); return Promise.resolve(); }
    const a = from.getBoundingClientRect(), z = to.getBoundingClientRect(), l = layer(), A = [], x = a.left + a.width / 2, y = a.top + a.height / 2, dx = z.left + z.width / 2 - x, dy = z.top + z.height / 2 - y;
    n = Math.min(14, Math.max(1, n));
    for (let i = 0; i < n; i++) {
      const b = bit(l, x, y, 24, 24, ''), sx = rnd(-46, 46), sy = rnd(-44, 26); b.innerHTML = COIN;
      const an = b.animate([{ transform: 'translate(0,0) scale(.2)', opacity: 0, easing: OUTE }, { transform: `translate(${sx}px,${sy}px) scale(1.1)`, opacity: 1, offset: .4, easing: 'cubic-bezier(.6,0,.7,.4)' }, { transform: `translate(${dx}px,${dy}px) scale(.6)`, opacity: 1, offset: .97 }, { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: 0 }], { duration: 820, delay: i * 55, fill: 'both' });
      an.finished.then(() => to.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.16)', offset: .35 }, { transform: 'scale(1)' }], { duration: 240, easing: OUTE })).catch(() => 0);
      A.push(an);
    }
    return done(l, A);
  },
  async chest(elm, { coins = 0, item = null } = {}) {
    const it = item && (BYID[item] || BYID[item.id]), host = elm || document.body, box = document.createElement('div'), q = calm();
    box.className = 'kv-chest' + (elm ? '' : ' full'); box.setAttribute('role', 'status');
    const L = '#A9683A', LS = '#7F4826', G = '#FFC861', GS = '#E09A2C';
    box.innerHTML = `<svg viewBox="0 0 200 190" aria-hidden="true"><ellipse cx="100" cy="176" rx="74" ry="8" fill="#0A0F2E" opacity=".22"/><g class="kv-cbk"><path d="M34 98C34 62 46 48 100 48S166 62 166 98Z" fill="#5A331B"/><path d="M42 98C42 70 54 57 100 57S158 70 158 98Z" fill="#3A2012"/></g><g class="kv-cin"><ellipse cx="100" cy="99" rx="62" ry="13" fill="#E8A62E"/>${[[56, 96], [76, 90], [98, 87], [120, 90], [142, 96], [66, 101], [88, 97], [110, 97], [132, 101]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="11" fill="#D18F20"/><circle cx="${c[0] - .6}" cy="${c[1] - 1.2}" r="10.5" fill="#FFC861"/><circle cx="${c[0] - .6}" cy="${c[1] - 1.2}" r="6.5" fill="#FFE3A0"/>`).join('')}</g><g><path d="M30 98H170L162 164Q161 174 151 174H49Q39 174 38 164Z" fill="${L}"/><path d="M138 98H170L162 164Q161 174 151 174H126Q138 150 138 98Z" fill="${LS}"/><path d="M36 122H164M38 147H161" stroke="${LS}" stroke-width="2.5"/><path d="M50 98H66L68 174H56Z" fill="${G}"/><path d="M134 98H150L144 174H132Z" fill="${GS}"/><rect x="26" y="92" width="148" height="13" rx="6.5" fill="${G}"/><path d="M174 98.5Q174 105 167.5 105H32.5Q26 105 26 98.5 30 101 34 101H166Q170 101 174 98.5Z" fill="${GS}"/></g><g class="kv-clid"><path d="M30 94C30 54 44 40 100 40S170 54 170 94Z" fill="#BF7B48"/><path d="M170 94C170 54 156 40 112 40 134 52 140 70 138 94Z" fill="${LS}"/><path d="M50 94C50 62 58 48 72 42L86 40.5C74 50 66 66 66 94Z" fill="${G}"/><path d="M150 94C150 62 142 48 128 42L116 40.5C128 50 134 66 134 94Z" fill="${GS}"/><path d="M40 76Q43 60 52 54" stroke="#E3A878" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="26" y="86" width="148" height="12" rx="6" fill="${G}"/><rect x="86" y="80" width="28" height="33" rx="8" fill="${GS}"/><rect x="86" y="79" width="28" height="30" rx="8" fill="#FFE3A0"/><circle cx="100" cy="91" r="4.5" fill="#8A5A12"/><path d="M97.5 92H102.5L104 102H96Z" fill="#8A5A12"/></g></svg><div class="kv-loot">${it ? `<span class="kv-li">${icon(it.id, 92)}</span>` : ''}<p>${coins ? `<span class="kv-lc"><span>${COIN}</span>+${+coins}</span>` : ''}${it ? `<b></b>` : ''}</p></div>`;
    if (it) box.querySelector('b').textContent = it.name;
    host.appendChild(box);
    const sv = box.querySelector('svg'), lid = box.querySelector('.kv-clid'), loot = box.querySelector('.kv-loot');
    if (q) { box.classList.add('open', 'show'); await wait(900); }
    else {
      await sv.animate([{ transform: 'translateY(30px) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: SPR, fill: 'both' }).finished;
      await sv.animate([0, -4, 4, -5, 5, -3, 3, 0].map((a, i) => ({ transform: `rotate(${a}deg) scale(${1 + (i % 2) * .03})`, easing: 'ease-in-out' })), { duration: 620 }).finished;
      await sv.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1,.86)' }], { duration: 130, easing: OUTE, fill: 'forwards' }).finished;
      box.classList.add('open');
      sv.animate([{ transform: 'scale(1.1,.86)' }, { transform: 'scale(.96,1.07)', offset: .35 }, { transform: 'none' }], { duration: 520, easing: OUTE, fill: 'forwards' });
      const r = sv.getBoundingClientRect(), l = layer(), A = [];
      for (let i = 0; i < Math.min(16, coins ? 6 + Math.round(coins / 8) : 6); i++) { const b = bit(l, r.left + r.width / 2, r.top + r.height * .5, 24, 24, ''); b.innerHTML = COIN; A.push(fly(b, rnd(-r.width * .9, r.width * .9), rnd(70, r.height * .9), r.height * .42, rnd(-300, 300), rnd(900, 1300), i * 26)); }
      done(l, A); await wait(330); box.classList.add('show'); await wait(1150);
    }
    if (!elm) { await new Promise(ok => { const end = e => { if (e.type === 'keydown' && !['Escape', 'Enter', ' '].includes(e.key)) return; removeEventListener('keydown', end); ok(); }; box.addEventListener('click', end); addEventListener('keydown', end); }); box.remove(); }
    return { coins, item: it ? it.id : null, el: elm ? box : null };
  },
  levelUp({ stageBefore = 1, stageAfter = stageBefore, worn = {}, rank } = {}) {
    return new Promise(ok => {
      const back = document.activeElement, evo = stageAfter !== stageBefore, s = STAGES[stageAfter - 1] || STAGES[0], v = document.createElement('div'), q = calm(), sz = Math.min(270, innerWidth * .68, innerHeight * .32);
      v.className = 'kv-up'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-labelledby', 'kv-ut');
      v.innerHTML = `<div class="kv-uin"><div class="kv-us" style="width:${sz}px;height:${sz * 1.1}px"><svg class="kv-sun" viewBox="-100 -100 200 200" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<path d="M-7-36L-15-98Q0-103 15-98L7-36Z" transform="rotate(${i * 30})"/>`).join('')}</svg><div class="kv-u1">${html({ size: sz, stage: evo ? stageBefore : stageAfter, mood: evo ? 'wow' : 'party', worn })}</div></div><p class="kv-ur">${rank ? `Rang ${+rank}` : 'Nouveau rang'}</p><h2 id="kv-ut">${evo ? `Kelvin devient ${s.name}` : 'Tu montes de rang !'}</h2><p class="kv-ud">${evo ? s.desc : 'Continue comme ça, chaque jour compte.'}</p><button type="button" class="btn g">Continuer</button></div>`;
      document.body.appendChild(v);
      const ov = document.documentElement.style.overflow, btn = v.querySelector('button'), u = v.querySelector('.kv-u1'); document.documentElement.style.overflow = 'hidden';
      let shut = false; btn.focus({ preventScroll: true });
      const end = () => { if (shut) return; shut = true; removeEventListener('keydown', key, true); document.documentElement.style.overflow = ov; const fin = () => { v.remove(); if (back && back.isConnected && back.focus) back.focus({ preventScroll: true }); ok(); }; if (q) fin(); else v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: INE, fill: 'forwards' }).finished.then(fin, fin); };
      const key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(); } else if (e.key === 'Tab') { e.preventDefault(); btn.focus(); } };
      addEventListener('keydown', key, true); btn.addEventListener('click', end);
      const swap = () => { u.innerHTML = html({ size: sz, stage: stageAfter, mood: 'party', worn }); };
      if (q) { if (evo) swap(); v.classList.add('on'); return; }
      (async () => {
        if (evo) {
          await wait(650); if (shut) return;
          await u.animate([1, 1.08, .94, 1.14, .9, 1.2, .8].map(k => ({ transform: `scale(${k})`, easing: 'ease-in-out' })), { duration: 1100 }).finished; if (shut) return;
          v.classList.add('fl'); swap(); u.animate([{ transform: 'scale(.5)' }, { transform: 'scale(1)' }], { duration: 750, easing: SPR });
        } else { u.animate([{ transform: 'translateY(40px) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, easing: SPR }); await wait(250); if (shut) return; }
        v.classList.add('on'); Fx.confetti({ n: 80 });
        await wait(3800); if (!shut) Kelvin.set(u, evo ? 'proud' : 'happy');
      })();
    });
  }
};
window.Fx = Fx;
})();
