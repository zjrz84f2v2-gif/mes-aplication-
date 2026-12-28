/* Level Up English — les 14 personnages (window.People).
   Une seule « marionnette » articulée sert aux médaillons, aux images à décrire et aux mini-films.
   Repère d'un personnage : pieds en (0,0), tourné vers la droite, environ 215 de haut. */
(function () {
'use strict';
const INK = '#14204F';
let uid = 0;
const n = v => Math.round(v * 10) / 10;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const dk = (c, t = .2) => mix(c, rgb(c).reduce((a, b) => a + b) < 190 ? '#0E0C22' : '#1B1F52', t), lt = (c, t = .25) => mix(c, '#FFF6E6', t);
const p = (d, f, x = '') => `<path d="${d}" fill="${f}"${x}/>`;
const l = (d, s, w = 2, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const el = (x, y, rx, ry, f, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${o}/>`;
const ci = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o}/>`;
const re = (x, y, w, h, r, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${o}/>`;
const dots = (a, f) => a.map(([x, y, r]) => ci(x, y, r, f)).join('');

/* ───── Coiffures : b = derrière le corps, f = devant le visage (repère de la tête) ───── */
const HAIR = {
  wavy: c => ({
    b: p('M-30-8C-34-46 34-48 31-6C35 8 30 15 34 26C37 38 26 44 15 39L-16 39C-28 45-38 36-33 25C-29 14-34 6-30-8Z', dk(c, .22)),
    f: p('M-27 8C-33-22-23-43 3-42C26-42 33-20 28 9C27-3 21-13 9-20C-2-11-20-10-27 8Z', c) + l('M-19-22C-14-32-5-36 5-35M-15-17C-9-24-3-27 3-28', lt(c, .35), 2.4) + p('M9-20C21-13 27-3 28 9C32-8 29-22 21-31C22-25 17-20 9-20Z', dk(c, .14))
  }),
  quiff: c => ({
    b: '', f: p('M-26 0C-29-12-28-20-25-27C-29-42-8-52 7-46C22-49 34-34 27-20L26 0C24-6 23-13 21-18C9-16-9-18-17-24C-20-17-23-9-26 0Z', c) + p('M21-18C23-13 24-6 26 0L27-20C31-29 27-39 20-43C24-34 19-23 21-18Z', dk(c)) + l('M-18-32C-13-40-3-43 6-40M-10-28C-4-33 4-34 10-33', lt(c, .28), 2.4)
  }),
  long: c => ({
    b: p('M-30-8C-34-47 34-49 31-6C36 12 31 26 37 44C41 60 30 72 18 66L-18 66C-32 73-42 60-37 43C-31 26-35 10-30-8Z', dk(c, .16)) + l('M-30 20C-33 36-31 48-25 58M30 18C34 36 32 48 27 58', lt(c, .18), 2.2),
    f: p('M-27 12C-34-20-24-43 0-43C24-43 34-20 28 12C27-4 19-20 1-29C-14-21-25-6-27 12Z', c) + l('M-20-18C-16-28-9-34-3-36M9-35C15-32 20-26 23-18', lt(c, .28), 2.4)
  }),
  curls: c => ({
    b: '', f: p('M-26-4C-29-30-16-42 1-42C20-42 30-29 26-4C24-12 20-18 14-20L-14-21C-20-18-24-12-26-4Z', c) + dots([[-23, -18, 6], [-19, -29, 7], [-9, -37, 7.5], [3, -39, 7.5], [14, -35, 7.5], [22, -26, 7], [25, -15, 5]], c) + dots([[17, -31, 4], [23, -20, 3.6], [8, -36, 3.6]], dk(c, .3)) + dots([[-17, -28, 2.6], [-8, -35, 2.8]], lt(c, .2))
  }),
  afro: c => ({
    b: dots([[-29, -14, 15], [-24, -34, 16], [-8, -46, 16], [11, -46, 16], [26, -33, 16], [30, -13, 15], [-28, 2, 11], [29, 2, 11], [0, -22, 32]], c) + dots([[27, -33, 9], [32, -14, 9], [16, -47, 8]], dk(c, .3)),
    f: p('M-26 0C-30-26-16-38 0-38C17-38 30-26 26 0C24-12 17-22 0-23C-16-22-24-12-26 0Z', c) + dots([[-26, -30, 4], [-14, -45, 4.500], [0, -50, 3.500]], lt(c, .16))
  }),
  mop: c => ({
    b: dots([[-26, 2, 8], [27, 2, 7]], dk(c, .2)), f: p('M-27-2C-32-32-18-44 1-44C21-44 33-30 27-2C22-8 18-14 12-15C4-10-14-10-20-15C-23-12-25-7-27-2Z', c) + dots([[-25, -12, 8], [-22, -27, 9], [-10, -38, 9.500], [5, -41, 9.500], [19, -34, 9.500], [26, -20, 8.500], [-13, -16, 7], [0, -14, 7.500], [12, -17, 7]], c) + dots([[21, -31, 5], [27, -17, 5], [13, -15, 4]], dk(c, .16)) + dots([[-19, -27, 3.600], [-8, -37, 4], [-2, -16, 3]], lt(c, .4))
  }),
  bob: c => ({
    b: p('M-31-8C-35-46 35-48 32-6L34 24C34 31 26 32 18 31L-18 31C-27 32-34 31-34 24Z', dk(c, .1)),
    f: p('M-28 12C-36-24-22-43 1-43C24-43 36-24 29 12L26 12C25 0 25-6 24-10C10-6-12-6-23-10C-24-6-25 0-25 12Z', c) + l('M-20-24C-14-32-6-35 3-35M-10-14C-9-19-8-22-6-25M6-14C7-19 7-22 6-25', lt(c, .24), 2.2)
  }),
  part: c => ({
    b: '', f: p('M-26 2C-30-14-29-24-23-31C-16-44 14-46 24-33C30-25 29-12 26 2C24-6 23-12 21-17C10-19 1-24-6-31C-10-23-18-19-22-15C-24-9-25-4-26 2Z', c) + p('M21-17C23-12 24-6 26 2C29-12 30-25 24-33C24-27 19-22 21-17Z', dk(c, .16)) + l('M0-34C8-29 14-27 20-27M-20-25C-17-30-14-33-10-34', lt(c, .45), 2.2)
  }),
  locs: c => ({
    b: '', f: p('M-26-4C-28-28-16-37 0-37C17-37 28-28 26-4C24-12 20-17 13-19L-13-19C-20-17-24-12-26-4Z', c) + [[-22, -30, -48], [-15, -37, -26], [-5, -41, -10], [6, -42, 6], [16, -38, 22], [23, -30, 46]].map(([x, y, a], i) => `<g transform="translate(${x} ${y}) rotate(${a})">${re(-5, -11, 10, 18, 5, i > 3 ? dk(c, .25) : c)}${l('M-2-6h4M-2-1h4', lt(c, .22), 1.4)}</g>`).join('')
  }),
  braid: c => ({
    b: p('M-29-6C-33-44 33-46 30-4L29 20L-29 20Z', dk(c, .16)), over: dots([[-22, 22, 8], [-24, 33, 7.500], [-25, 44, 7], [-24, 54, 6.500]], c) + l('M-27 26l8-4M-29 37l8-4M-29 48l8-4', lt(c, .25), 1.8) + re(-28, 58, 8, 4.500, 2, '#FFC861') + p('M-28 62h8l-2 9q-2 3-4 0z', c),
    f: p('M-27 14C-34-20-23-42 0-42C23-42 33-20 28 14C27-2 20-18 1-30C-15-19-26-4-27 14Z', c) + l('M-20-16C-16-26-10-32-4-35M10-34C16-30 20-24 23-17', lt(c, .28), 2.2)
  }),
  pixie: c => ({
    b: p('M-29-4C-33-42 34-46 31-4L29 13L-28 13Z', dk(c, .22)), f: p('M-28 10C-33-20-24-44 3-44C28-44 34-20 28 10C27-2 25-10 21-16C6-13-10-17-17-26C-15-16-23-8-28 10Z', c) + p('M21-16C25-10 27-2 28 10C32-8 31-24 23-34C25-26 24-19 21-16Z', dk(c, .16)) + l('M-9-29C-1-22 10-20 19-22M-18-28C-14-35-6-38 2-38', lt(c, .6), 2.2)
  }),
  bun: c => ({
    b: ci(-10, -44, 13, c) + ci(-7, -42, 8, dk(c, .14)), f: p('M-26 4C-32-22-20-41 1-41C22-41 32-22 27 4C25-8 20-18 7-25C-8-24-22-14-26 4Z', c) + l('M-18-22C-13-30-6-34 1-34', lt(c, .3), 2.2)
  }),
  bald: c => ({ b: '', f: l('M-14-27C-9-32-3-34 3-34', '#FFF4DE', 3, ' opacity=".28"') }),
  crop: c => ({
    b: '', f: p('M-26-2C-29-26-17-38 0-38C18-38 29-26 26-2C24-9 22-14 20-19C9-23-9-23-20-19C-22-14-24-9-26-2Z', c) + l('M-15-28C-9-32-4-33 2-33', lt(c, .25), 2.2)
  }),
  tail: c => ({
    b: p('M-24-24C-46-30-48-4-40 14C-34 8-30-2-24-8Z', dk(c, .14)), f: p('M-26 4C-32-22-20-41 1-41C22-41 32-22 27 4C25-8 20-18 7-25C-8-24-22-14-26 4Z', c) + l('M-18-22C-13-30-6-34 1-34', lt(c, .3), 2.2)
  })
};
const HAT = {
  flat: c => p('M-33-20C-34-41-12-48 6-46C27-45 34-33 33-22C38-20 41-16 38-13C24-19-12-20-33-20Z', c) + p('M33-22C38-20 41-16 38-13C24-19-12-20-33-20C-10-25 18-26 33-22Z', dk(c, .28)) + l('M-24-32l40-4M-14-42l8 18M8-44l5 18', lt(c, .22), 1.300, ' opacity=".7"'),
  hard: c => p('M-31-17C-31-45 31-47 32-17Z', c) + p('M8-39C24-37 32-29 32-17L20-17C20-27 16-34 8-39Z', dk(c, .16)) + re(-6, -43, 11, 25, 5, lt(c, .4)) + re(-34, -21, 74, 7, 3.500, dk(c, .1)),
  sun: c => el(2, -21, 47, 9, dk(c, .12)) + p('M-25-22C-25-48 27-50 28-22Q2-15-25-22Z', c) + p('M-25-27Q2-19 28-27L28-21Q2-13-25-21Z', '#FF7A6B'),
  cap: c => p('M-29-17C-30-44 29-46 29-17Q0-23-29-17Z', c) + p('M8-20C26-25 44-20 46-13C34-16 20-15 8-15Z', dk(c, .22)) + ci(0, -38, 2.400, dk(c, .2)),
  toque: c => p('M-26-16L-28-34C-44-40-34-62-16-56C-10-70 14-70 18-57C36-62 44-42 29-34L27-16Q0-22-26-16Z', c) + p('M-26-16L-27-26Q0-32 28-26L27-16Q0-22-26-16Z', dk(c, .12)),
  phones: c => l('M-28 0C-32-54 32-54 29 0', c, 5) + re(-34, -8, 11, 20, 5, dk(c, .2)) + re(24, -8, 11, 20, 5, dk(c, .2)),
  band: c => p('M-27-13C-14-22 14-22 27-13L27-21C14-30-14-30-27-21Z', c) + p('M10-26C18-24 24-22 27-21L27-13C22-16 16-18 10-19Z', dk(c, .2))
};

/* ───── Visage ───── */
function face(s, mood, look) {
  const k = s.skin, sh = dk(k, .24), d = look, w = s.w || 25, j = s.j || 19, c = s.c || 30, hc = s.brow || s.hair || '#3A2A3A', m = mood;
  const up = m === 'surprised' ? -4 : 0, gx = d * .22 + (m === 'think' ? 1.2 : 0), gy = m === 'think' ? -1.8 : 0;
  let o = '';
  if (s.beard) o += p(`M${-w} 0L${-w} 5C${-w} 18 ${-j - 2} ${c + (s.long || 3)} 0 ${c + (s.long || 3)}C${j + 2} ${c + (s.long || 3)} ${w} 18 ${w} 5L${w} 0C${w - 3} 8 ${d + 15} 9.500 ${d + 9} 9.500L${d - 9} 9.500C${d - 15} 9.500 ${-w + 3} 8 ${-w} 0Z`, s.beard) + p(`M${w} 0L${w} 5C${w} 18 ${j + 2} ${c + (s.long || 3)} 2 ${c + (s.long || 3)}C${j - 2} ${c - 2} ${w - 8} 16 ${w - 7} 6Z`, dk(s.beard, .16));
  if (s.stub) o += p(`M${-w} 3C${-w} 17 ${-j} ${c} 0 ${c}C${j} ${c} ${w} 17 ${w} 3C${w - 4} 9 14 9 0 9C-14 9 ${-w + 4} 9 ${-w} 3Z`, s.hair, ' opacity=".2"');
  o += el(d - 15.500, 10, 5, 3.400, s.blush || '#FF7A6B', ' opacity=".3"') + el(d + 14.500, 10, 4.400, 3.400, s.blush || '#FF7A6B', ' opacity=".3"');
  if (s.freck) o += dots([[d - 16, 7.500, .9], [d - 12.500, 9, .9], [d - 14.500, 11.500, .9], [d + 12, 7.500, .9], [d + 15, 9.300, .9], [d + 12, 11.500, .9]], dk(k, .38));
  if (s.lines) o += l(`M${d - 18} 6.500q2 2.500 5 2.600M${d + 17} 6.500q-2 2.500-5 2.600`, sh, 1.300);
  // yeux
  const ex = s.eye || '#4A3324', shut = m === 'laugh' || m === 'sleep', r = m === 'surprised' ? 1.14 : 1;
  let e = '';
  for (const x of [d - 10, d + 9.500]) {
    if (shut) { e += l(m === 'laugh' ? `M${n(x - 5)} 2Q${n(x)}-4.500 ${n(x + 5)} 2` : `M${n(x - 5)}-.500Q${n(x)} 4.500 ${n(x + 5)}-.500`, INK, 2.200); continue; }
    e += el(n(x), 0, 5 * r, 5.900 * r, '#FFFFFF') + ci(n(x + gx), n(.4 + gy), 3.900, ex) + ci(n(x + gx), n(.6 + gy), 2.300, INK) + ci(n(x + gx - 1.300), n(-1.200 + gy), 1.200, '#FFFFFF')
      + l(`M${n(x - 5.600)}${n(-1.800 + up * .3)}Q${n(x)} ${n(-8 * r)} ${n(x + 5.600)} ${n(-1.800 + up * .3)}`, INK, s.lash ? 2.100 : 1.600) + (s.lash ? l(x < d ? `M${n(x - 5.400)}-2.200l-2.400-1.600` : `M${n(x + 5.400)}-2.200l2.400-1.600`, INK, 1.600) : '');
  }
  o += `<g class="pp-eyes">${e}</g>`;
  // sourcils
  const by = -11.500 + up, bw = s.bw || 2.400;
  const [a, b] = m === 'think' ? [0, -4] : m === 'sad' ? [-2.500, -2.500] : [0, 0], tl = m === 'sad' ? 3 : m === 'cross' ? -3 : 0;
  o += l(`M${n(d - 15.500)} ${n(by + 1.500 + a + tl)}Q${n(d - 11)} ${n(by - 2.300 + a)} ${n(d - 5.500)} ${n(by + .5 + a - tl * .5)}M${n(d + 5)} ${n(by + .5 + b - tl * .5)}Q${n(d + 10.500)} ${n(by - 2.300 + b)} ${n(d + 15)} ${n(by + 1.500 + b + tl)}`, dk(hc, s.white ? .1 : .16), bw);
  o += l(`M${n(d + 1.500)} 3.500C${n(d + 5)} 7 ${n(d + 4.500)} 9.800 ${n(d)} 9.800`, dk(k, .3), 2);
  // bouche
  const y = 17, lip = s.lip || dk(mix(k, '#C2413F', .45), .12), dark = '#6B1F34';
  if (m === 'talk') o += `<g transform="translate(${n(d)} ${y})"><g class="pp-talk">${p('M-7-2.500Q0-4.500 7-2.500Q7 6.500 0 6.500Q-7 6.500-7-2.500Z', dark) + p('M-5.500-2.600Q0-4 5.500-2.600L5-.400Q0 .600-5-.400Z', '#FFFFFF') + el(0, 4.700, 3.600, 1.700, '#F0777A')}</g></g>`;
  else if (m === 'smile' || m === 'laugh') o += p(`M${n(d - 9)} ${y - 3}Q${n(d)} ${y - .5} ${n(d + 9)} ${y - 3}Q${n(d + 7)} ${y + 7.500} ${n(d)} ${y + 7.500}Q${n(d - 7)} ${y + 7.500} ${n(d - 9)} ${y - 3}Z`, dark) + p(`M${n(d - 7.800)} ${y - 2.500}Q${n(d)} ${y - .300} ${n(d + 7.800)} ${y - 2.500}L${n(d + 6.600)} ${y + 1}Q${n(d)} ${y + 2.800} ${n(d - 6.600)} ${y + 1}Z`, '#FFFFFF') + el(n(d), y + 5.600, 3.800, 1.700, '#F0777A');
  else if (m === 'surprised') o += el(n(d), y + 1.500, 4.200, 5.200, dark) + el(n(d), y + 4.300, 2.600, 1.800, '#F0777A');
  else if (m === 'think') o += l(`M${n(d - 3)} ${y + 1}Q${n(d + 2)} ${y - 1.500} ${n(d + 7)} ${y - .5}`, lip, 2.500);
  else if (m === 'sad') o += l(`M${n(d - 6)} ${y + 3}Q${n(d)} ${y - 2.500} ${n(d + 6)} ${y + 3}`, lip, 2.500);
  else if (m === 'sleep') o += el(n(d + 1), y + 1, 2.800, 2.200, dark);
  else o += l(`M${n(d - 6.500)} ${y}Q${n(d)} ${y + 4} ${n(d + 6.500)} ${y - .5}`, lip, 2.500);
  if (s.mous) o += p(`M${n(d)} 11C${n(d - 6)} 8.500 ${n(d - 12)} 12 ${n(d - 13)} 17C${n(d - 7)} 17.500 ${n(d - 2)} 16 ${n(d)} 14C${n(d + 2)} 16 ${n(d + 7)} 17.500 ${n(d + 13)} 17C${n(d + 12)} 12 ${n(d + 6)} 8.500 ${n(d)} 11Z`, s.mous);
  if (s.gl) {
    const g = s.gl, f = 'none" stroke="' + g.c + '" stroke-width="2.3';
    if (g.t === 'round') o += ci(n(d - 10), .5, 8.700, f) + ci(n(d + 9.500), .5, 8.700, f);
    else if (g.t === 'cat') o += l(`M${n(d - 21)}-7L${n(d - 2.500)}-5Q${n(d - 2)} 8 ${n(d - 10)} 8Q${n(d - 18)} 8 ${n(d - 21)}-7ZM${n(d + 20.500)}-7L${n(d + 2)}-5Q${n(d + 1.500)} 8 ${n(d + 9.500)} 8Q${n(d + 17.500)} 8 ${n(d + 20.500)}-7Z`, g.c, 2.600);
    else if (g.t === 'safe') o += p(`M${n(d - 21)}-6Q${n(d)}-10 ${n(d + 20)}-6L${n(d + 18)} 7Q${n(d + 9)} 10 ${n(d + 1.500)} 4L${n(d - 2)} 4Q${n(d - 10)} 10 ${n(d - 19)} 7Z`, '#BFE4FF', ` opacity=".45"`) + l(`M${n(d - 21)}-6Q${n(d)}-10 ${n(d + 20)}-6L${n(d + 18)} 7Q${n(d + 9)} 10 ${n(d + 1.500)} 4L${n(d - 2)} 4Q${n(d - 10)} 10 ${n(d - 19)} 7Z`, g.c, 2.200);
    else o += re(n(d - 19), -7, 17, 14, 4, f) + re(n(d + 1.500), -7, 17, 14, 4, f);
    o += l(`M${n(d - 2)}-1.500h3.500M${n(d - 20)}-2L${-w}-3M${n(d + 19)}-2L${w}-3`, g.c, 2);
  }
  return o;
}
function headShape(s) {
  const k = s.skin, w = s.w || 25, j = s.j || 19, c = s.c || 30;
  return el(-w, 3, 5.500, 7, dk(k, .1)) + el(w - 1, 3, 4.500, 6.500, dk(k, .24)) + l(`M${-w - 1.500} 1q-1.500 3 1 5`, dk(k, .28), 1.500)
    + p(`M${-w} -8C${-w} -42 ${w} -42 ${w} -8L${w} 4C${w} 17 ${j} ${c} 0 ${c}C${-j} ${c} ${-w} 17 ${-w} 4Z`, k)
    + p(`M${w} -10L${w} 4C${w} 17 ${j} ${c} 0 ${c}C${j - 4} ${c - 4} ${w - 6} 14 ${w - 6} 2C${w - 6} -3 ${w - 3} -8 ${w} -10Z`, dk(k, .13));
}
const jewel = s => !s.ear ? '' : s.ear === 'hoop' ? `<g fill="none" stroke="#FFC861" stroke-width="2.200"><circle cx="-26" cy="16" r="6"/><circle cx="26" cy="16" r="5.500"/></g>` : ci(-26, 12, 2.800, s.ear) + ci(25, 12, 2.400, s.ear);

/* ───── Vêtements ───── */
const LEG = 40, UP = 29, FO = 25;
function cap(a, b, h, c) {
  return p(`M${-a} 0A${a} ${a} 0 0 1 ${a} 0L${b} ${h}A${b} ${b} 0 0 1 ${-b} ${h}Z`, c) + p(`M${n(a * .35)} ${n(-a * .9)}A${a} ${a} 0 0 1 ${a} 0L${b} ${h}A${b} ${b} 0 0 1 ${n(b * .1)} ${n(h + b)}Q${n(b * .7)} ${n(h * .5)} ${n(a * .35)} ${n(-a * .9)}Z`, dk(c, .15));
}
const hand = k => p('M-5.500-3L5.500-3C7.500 0 8 3 7 6.500C6 11-3 12-5 8C-6.500 5-6.500 1-5.500-3Z', k) + p('M3-1C8 0 10 4 8.500 8C7 9 5.500 7 5 4Z', dk(k, .1));
function arm(s, id, pose, far) {
  const [a, b] = pose, c = far ? dk(s.sleeve || s.top, .14) : (s.sleeve || s.top), short = s.cut === 'tee' || s.short, k = far ? dk(s.skin, .1) : s.skin, w = s.arm || 8.500;
  const fore = short ? cap(5.800, 4.800, FO, k) : cap(w - 1.500, w - 2.500, FO - 2, c) + re(-w + 2, FO - 4, 2 * w - 4, 4.500, 2, dk(c, .22));
  return `<g transform="translate(${far ? (s.sw || 25) - 6 : -(s.sw || 25) + 5} -130)${s.reach && !far ? ` scale(1 ${s.reach})` : ''}"><g class="pp-j" data-j="${id}1" style="transform:rotate(${-a}deg)">${short ? cap(6, 5.800, UP, k) + cap(w + .5, w + .5, 13, c) : cap(w, w - 1.500, UP, c)}<g transform="translate(0 ${UP})"><g class="pp-j" data-j="${id}2" style="transform:rotate(${-b}deg)">${fore}<g transform="translate(0 ${FO + 2})"><g class="pp-hold" data-j="${id}3" style="transform:rotate(${a + b}deg)">${pose.hold || ''}</g>${hand(s.glove || k)}</g></g></g></g></g>`;
}
function leg(s, id, pose, far) {
  const [a, b] = pose, sk = s.skirt || s.shorts, c0 = sk ? s.tights || s.skin : s.leg, c = far ? dk(c0, .16) : c0, sh = far ? dk(s.shoe, .14) : s.shoe;
  return `<g transform="translate(${far ? 9 : -8} -82)"><g class="pp-j" data-j="${id}1" style="transform:rotate(${-a}deg)">${cap(sk ? 7.500 : 10.500, sk ? 6 : 8.500, LEG, c)}${s.shorts ? cap(10.500, 10.500, 22, far ? dk(s.shorts, .16) : s.shorts) : ''}<g transform="translate(0 ${LEG})"><g class="pp-j" data-j="${id}2" style="transform:rotate(${-b}deg)">`
    + `${p('M-7 31L6 31C8 35 18 35 19 42L-8 42C-9 38-8 34-7 31Z', sh) + p('M-8.500 39.500L19 39.500L19 42.500L-8.500 42.500Z', dk(sh, .4))}${cap(sk ? 6 : 8.500, sk ? 5 : 7.500, 30, c)}</g></g></g></g>`;
}
function torsoPath(s, gy = 0) {
  const a = s.sw || 25, b = s.ww || 21, c = s.hw || 22;
  return `M-11-146C-18-143 ${-a}-142 ${-a}-128L${-b}-102L${-c} ${-77 + gy}Q0 ${-71 + gy} ${c} ${-77 + gy}L${b}-102L${a}-128C${a}-142 18-143 11-146Q0-137-11-146Z`;
}
function torso(s) {
  const c = s.top, D = dk(c, .16), a = s.sw || 25, b = s.ww || 21, h = s.hw || 22, i = s.in || '#FFFFFF';
  const side = p(`M${a}-128L${b}-102L${h}-77Q${h - 6}-74 ${h - 11}-73.500Q${b - 9}-102 ${a - 10}-126Z`, D);
  const neck = re(-8.500, -156, 17, 17, 6, s.skin) + p('M-8.500-149Q0-141 8.500-149L8.500-143Q0-134-8.500-143Z', dk(s.skin, .22));
  const V = (col, q = 24) => p(`M-10-146Q0-138 10-146L0 ${-146 + q}Z`, col);
  let o = p(torsoPath(s), c) + side;
  const t = s.cut;
  if (t === 'tee') o += neck + l('M-10.500-145Q0-134 10.500-145', D, 3) + (s.stripe ? [-124, -112, -100, -88].map(y => p(`M${-b - 1.500} ${y}Q0 ${y + 5} ${b + 1.500} ${y}L${b + 1.200} ${y + 4.500}Q0 ${y + 9.500} ${-b - 1.200} ${y + 4.500}Z`, s.stripe)).join('') : '');
  else if (t === 'jumper') o += neck + l('M-10.500-146Q0-134 10.500-146', dk(c, .1), 6) + l('M-10.500-147.500Q0-136 10.500-147.500', lt(c, .2), 1.800) + p(`M${-h}-83Q0-77 ${h}-83L${h}-77Q0-71 ${-h}-77Z`, D) + (s.knit ? l('M-15-118l5 5 5-5 5 5 5-5 5 5 5-5', s.knit, 2.600) : '');
  else if (t === 'hoodie') o = p('M-17-147C-24-138-14-130 0-130C14-130 24-138 17-147C10-152-10-152-17-147Z', D) + o + neck + p('M-14-148C-16-138-7-131 0-129C7-131 16-138 14-148C10-140 5-138 0-138C-5-138-10-140-14-148Z', lt(c, .14)) + l('M-5-132v11M5-132v9', '#FFF4DE', 2) + p('M-13-97L13-97L16-81Q0-77-16-81Z', D);
  else if (t === 'shirt') o += neck + p('M-10-147L0-138L-7-129L-14-142Z', lt(c, .4)) + p('M10-147L0-138L7-129L14-142Z', lt(c, .25)) + (s.tie ? p('M-3.500-139L3.500-139L2.500-133L5-108L0-102L-5-108L-2.500-133Z', s.tie) : l('M0-136L0-78', D, 1.500) + dots([[0, -126, 1.500], [0, -112, 1.500], [0, -98, 1.500], [0, -86, 1.500]], lt(c, .5))) + (s.pocket ? re(7, -122, 10, 10, 2, D) : '');
  else if (t === 'blazer' || t === 'lab' || t === 'coat') {
    const L = t === 'lab' ? dk(c, .1) : lt(c, .16);
    o += p('M-10-146Q0-138 10-146L2-106L-2-106Z', i) + neck + (s.tie ? p('M-3-139L3-139L2-133L3.500-116L0-108L-3.500-116L-2-133Z', s.tie) : '') + p('M-10-147L-18-140L-13-127L-16-124L-1-104L-9-138Z', L) + p('M10-147L18-140L13-127L16-124L1-104L9-138Z', dk(L, .08)) + l('M0-104L0-77', D, 1.600) + dots([[0, -98, 1.700], [0, -87, 1.700]], t === 'lab' ? '#9AA6D6' : lt(c, .5)) + (t === 'lab' ? re(8, -121, 10, 11, 2, D) + l('M11-124v8M14-124v6', '#2F62F5', 1.800) : '');
  } else if (t === 'vest') o += V(i, 18) + neck + p('M-10-147L-17-141L-4-118L0-127L4-118L17-141L10-147L0-129Z', i) + (s.tie ? p('M-3-138L3-138L2-132L3.500-122L0-117L-3.500-122L-2-132Z', s.tie) : '') + l('M0-116L0-77', D, 1.600) + dots([[-3, -108, 1.600], [-3, -98, 1.600], [-3, -88, 1.600]], lt(c, .5));
  else o += neck + V(s.skin, 16) + l('M-10-146L0-130L10-146', D, 2.200);
  if (s.hivis) o += p(`M-13-146L${-a + 1}-137L${-b - .5}-102L${-h}-77Q-10-73-3-72.500L-4-120Z`, s.hivis) + p(`M13-146L${a - 1}-137L${b + .5}-102L${h}-77Q10-73 3-72.500L4-120Z`, dk(s.hivis, .12)) + l(`M${-b} -98Q-12-95-4-94.500M4-94.500Q12-95 ${b}-98M-15-143L-12-98M15-143L12-98`, '#F4F6D8', 4);
  if (s.apron) o += p(`M-13-128Q0-124 13-128L${h - 2}-100L${h - 2}-75Q0-70 ${-h + 2}-75L${-h + 2}-100Z`, s.apron) + l('M-12-127L-9-146M12-127L9-146', s.apron, 3) + p(`M${h - 2}-100L${h - 2}-75Q10-71 6-71.500Q10-90 13-128Z`, dk(s.apron, .14)) + p('M-10-96L10-96L8-84L-8-84Z', dk(s.apron, .16));
  if (s.badge) o += re(-17, -121, 9, 11, 2, '#FFFFFF') + ci(-12.500, -117, 2, '#8FB0FF') + l('M-15-112.500h5', INK, 1.200);
  if (s.scarf) o += l('M-12-146Q0-132 12-146', s.scarf, 9) + p('M4-140L13-141L15-108L6-106Z', dk(s.scarf, .1));
  if (s.neck) o += l('M-9-145Q0-128 9-145', '#FFC861', 1.800) + ci(0, -135.500, 2.300, '#FFC861');
  return o;
}
function lower(s) { // jupe, robe, blouse longue, tablier : devant les jambes debout
  const h = s.hw || 22;
  const f = (c, len, w) => p(`M${-h}-84L${h}-84L${w} ${-82 + len}Q0 ${-77 + len} ${-w} ${-82 + len}Z`, c) + p(`M${h}-84L${w} ${-82 + len}Q${w - 8} ${-79 + len} ${w - 12} ${-79 + len}Q${h - 6}-60 ${h - 9}-84Z`, dk(c, .16));
  return (s.skirt ? f(s.skirt, s.slen || 36, h + 7) : '') + (s.cut === 'lab' || s.cut === 'coat' ? f(s.top, 34, h + 4) + l(`M0-84L0-46`, dk(s.top, .18), 1.800) : '') + (s.apron ? p(`M${-h + 2}-82L${h - 2}-82L${h} -46Q0-41 ${-h}-46Z`, s.apron) + p(`M${h - 2}-82L${h}-46L${h - 9}-44.500Q${h - 6}-62 ${h - 8}-82Z`, dk(s.apron, .14)) : '');
}
const HIJAB = s => ({
  b: p('M-30-6C-35-48 36-48 32-4C34 16 36 30 30 42L-28 42C-36 30-32 12-30-6Z', dk(s.hijab, .2)),
  f: `<path fill-rule="evenodd" fill="${s.hijab}" d="M-30-4C-36-50 37-50 32-3C34 12 31 24 22 32C32 38 34 48 28 58C12 66-14 66-28 57C-34 46-30 37-20 31C-29 24-33 10-30-4ZM-22 0C-22 14-15 29 1 29C17 29 24 14 24 0C24-20 14-27 1-27C-13-27-22-19-22 0Z"/>` + p('M22 32C31 24 34 12 32-3C31-18 26-28 18-34C27-20 28 14 12 31C20 38 24 50 18 61C22 60 26 59 28 58C34 48 32 38 22 32Z', dk(s.hijab, .16)) + l('M-24-14C-22-28-12-36-1-37M-20 38C-10 46 6 46 18 37M-22 48C-8 54 6 54 16 49', lt(s.hijab, .3), 2.200)
});

/* ───── Poses : bras n (proche) et f (éloigné), jambes n/f : [haut, bas] en degrés, positif = vers l'avant ───── */
const POSES = {
  stand: { an: [-7, 12], af: [9, 10], ln: [-1, 0], lf: [2, 0] },
  relax: { an: [-14, 62], af: [6, 14], ln: [-1, 0], lf: [2, 0] },
  talk: { an: [18, 70], af: [30, 58], ln: [-1, 0], lf: [2, 0] },
  explain: { an: [6, 26], af: [48, 62], ln: [-1, 0], lf: [2, 0] },
  wave: { an: [-7, 12], af: [128, 34], ln: [-1, 0], lf: [2, 0] },
  point: { an: [-7, 16], af: [84, 4], ln: [-1, 0], lf: [2, 0] },
  pointUp: { an: [-7, 16], af: [124, 8], ln: [-1, 0], lf: [2, 0] },
  give: { an: [-6, 14], af: [60, 26], ln: [-1, 0], lf: [2, 0], lean: 3 },
  hold: { an: [16, 82], af: [22, 88], ln: [-1, 0], lf: [2, 0] },
  carry: { an: [22, 66], af: [30, 60], ln: [-1, 0], lf: [2, 0] },
  phone: { an: [28, 108], af: [8, 14], ln: [-1, 0], lf: [2, 0], tilt: 6 },
  call: { an: [38, 134], af: [8, 14], ln: [-1, 0], lf: [2, 0] },
  think: { an: [10, 78], af: [38, 124], ln: [-1, 0], lf: [2, 0], tilt: -4 },
  shrug: { an: [24, 104], af: [58, 74], ln: [-1, 0], lf: [2, 0], tilt: 5 },
  shock: { an: [44, 116], af: [62, 104], ln: [-3, 0], lf: [5, 0], lean: -5 },
  cheer: { an: [-150, -14], af: [152, 14], ln: [-3, 0], lf: [4, 0] },
  bow: { an: [38, 24], af: [52, 14], ln: [4, -8], lf: [8, -10], lean: 26, tilt: 6 },
  crouch: { an: [44, 34], af: [62, 20], ln: [96, -118], lf: [62, -128], lean: 20, dy: 33 },
  kneel: { an: [40, 52], af: [62, 32], ln: [88, -88], lf: [4, -92], lean: 14, dy: 36 },
  sit: { an: [14, 62], af: [22, 58], ln: [88, -88], lf: [80, -80], dy: 38 },
  sitTable: { an: [34, 64], af: [44, 52], ln: [88, -88], lf: [80, -80], dy: 38, lean: 4 },
  run: { an: [-52, 88], af: [46, 92], ln: [54, -46], lf: [-32, -52], lean: 11, dy: -3 },
  walk: { an: [-24, 22], af: [26, 24], ln: [22, -8], lf: [-20, -12], lean: 2 },
  push: { an: [54, 28], af: [60, 22], ln: [-24, -6], lf: [24, -14], lean: 14 },
  search: { an: [30, 104], af: [62, 40], ln: [-3, 0], lf: [5, 0], lean: 12, tilt: 8 }
};
const poseOf = q => typeof q === 'string' ? POSES[q] || POSES.stand : Object.assign({}, POSES[q && q.base || 'stand'], q);

/* fig(id ou fiche, options) → <g> à placer dans un SVG.
   o : x, y, s (échelle), flip, pose (nom ou objet), mood, look (décalage du regard), holdN/holdF (objet tenu), shadow, wear (surcharge de tenue), cls, key */
function fig(who, o = {}) {
  const base = typeof who === 'string' ? BY[who] && BY[who].art : who;
  const s = Object.assign({ skin: '#F2C7A4', top: '#2F62F5', leg: '#33406F', shoe: '#2A3160', cut: 'jumper' }, base, o.wear);
  const q = poseOf(o.pose), look = o.look == null ? 4 : o.look, mood = o.mood || 'neutral';
  const H = s.hijab ? HIJAB(s) : (HAIR[s.style] || HAIR.crop)(s.hair || '#3A2A3A');
  const hs = s.hs || 1, th = `translate(0 -176)${hs !== 1 ? ` translate(0 30) scale(${hs}) translate(0 -30)` : ''}`;
  const tilt = q.tilt || 0, lean = q.lean || 0;
  const an = q.an.slice(), af = q.af.slice(); an.hold = o.holdN || ''; af.hold = o.holdF || '';
  const hat = s.hat ? HAT[s.hat[0]](s.hat[1]) : '';
  const headJ = x => `<g transform="${th}"><g transform="translate(0 30)"><g class="pp-j" data-j="hd" style="transform:rotate(${tilt}deg)"><g transform="translate(0 -30)">${x}</g></g></g></g>`;
  const sit = Math.abs(q.ln[0]) > 60;
  return `<g class="pp-f${o.cls ? ' ' + o.cls : ''}"${o.key ? ` data-k="${o.key}"` : ''} data-look="${look}" transform="translate(${n(o.x || 0)} ${n(o.y || 0)}) scale(${n((o.s || 1) * (o.flip ? -100 : 100)) / 100} ${o.s || 1})">`
    + (o.shadow === false ? '' : `<ellipse class="pp-sh" cx="3" cy="1" rx="${sit ? 34 : 29}" ry="5" fill="${INK}" opacity=".16"/>`)
    + `<g class="pp-j" data-j="bd" style="transform:translateY(${q.dy || 0}px)">`
    + (H.b ? `<g transform="translate(0 -82)"><g class="pp-j" data-j="ub" style="transform:rotate(${lean}deg)"><g transform="translate(0 82)">${headJ(H.b)}</g></g></g>` : '')
    + `${s.legs === false ? '' : leg(s, 'lf', q.lf, 1) + leg(s, 'ln', q.ln) + (sit ? '' : lower(s))}`
    + `<g transform="translate(0 -82)"><g class="pp-j" data-j="up" style="transform:rotate(${lean}deg)"><g transform="translate(0 82)"><g class="pp-br">`
    + arm(s, 'af', af, 1) + torso(s) + headJ(headShape(s) + `<g class="pp-face">${face(s, mood, look)}</g>` + H.f + jewel(s) + hat) + (H.over ? `<g transform="${th}">${H.over}</g>` : '') + arm(s, 'an', an) + '</g></g></g></g></g></g>';
}
/* Changer la pose ou l'humeur d'une marionnette déjà affichée (mini-films). */
function pose(g, name) {
  const q = poseOf(name), set = (k, v) => g.querySelectorAll(`[data-j="${k}"]`).forEach(e => { e.style.transform = v; });
  for (const k of ['an', 'af', 'ln', 'lf']) { set(k + '1', `rotate(${-q[k][0]}deg)`); set(k + '2', `rotate(${-q[k][1]}deg)`); if (k[0] === 'a') set(k + '3', `rotate(${q[k][0] + q[k][1]}deg)`); }
  set('hd', `rotate(${q.tilt || 0}deg)`); set('up', `rotate(${q.lean || 0}deg)`); set('ub', `rotate(${q.lean || 0}deg)`); set('bd', `translateY(${q.dy || 0}px)`);
}
function mood(g, id, m, wear) {
  const f = g.querySelector('.pp-face'); if (!f) return;
  f.innerHTML = face(Object.assign({}, BY[id].art, wear), m, +g.dataset.look);
}

/* ───── Les 14 ───── */
const P = (id, name, age, job, place, accent, trait, hello, bg, art) => ({ id, name, age, job, place, accent, trait, hello, bg, art });
const LIST = [
  P('emma', 'Emma', 26, 'libraire', 'York, Angleterre', 'gb', 'Elle a toujours un roman dans son sac.', "Hello! I'm Emma. Do you like books?", '#CFEBDD', { skin: '#FBD9C0', hair: '#D2622F', style: 'wavy', eye: '#3E8E62', lash: 1, freck: 1, top: '#1F9A74', knit: '#FFF4DE', cut: 'jumper', skirt: '#33406F', slen: 40, tights: '#5A4B8C', shoe: '#8A4B32', sw: 23, ww: 19, hw: 22, arm: 8, w: 24, j: 17 }),
  P('jack', 'Jack', 31, 'cuisinier', 'Manchester, Angleterre', 'gb', 'Il cuisine très bien, mais il perd tout.', "Hi, I'm Jack. Are you hungry?", '#FFE3B0', { skin: '#EFC09B', hair: '#5B3A29', style: 'quiff', eye: '#3F6FA8', stub: 1, top: '#F1EFFA', cut: 'shirt', apron: '#2F62F5', leg: '#3B3F63', shoe: '#FF7A6B', j: 22, bw: 3 }),
  P('sofia', 'Sofia', 24, 'photographe', 'Miami, États-Unis', 'us', 'Elle est curieuse et toujours en retard.', "Hey! I'm Sofia. Can I take your picture?", '#FFD3C6', { skin: '#D79A6D', hair: '#3B2230', style: 'long', eye: '#5C3820', lash: 1, ear: 'hoop', lip: '#B8353F', top: '#FF7A6B', cut: 'tee', leg: '#4C6FC9', shoe: '#FFF4DE', sw: 23, ww: 18, hw: 22, arm: 8, w: 24, j: 17 }),
  P('omar', 'Omar', 38, 'conducteur de train', 'Birmingham, Angleterre', 'gb', "Il est très calme, même quand tout le monde court.", "Good morning, I'm Omar. Where are you going?", '#C9D8FF', { skin: '#B97F56', hair: '#231B2B', style: 'curls', beard: '#2B2130', eye: '#3A2418', top: '#2B3F8F', in: '#EAF0FF', tie: '#FFC861', cut: 'blazer', badge: 1, leg: '#232E66', shoe: '#1C2350', sw: 27, ww: 24, hw: 24, w: 25, j: 21, bw: 3.200 }),
  P('grace', 'Grace', 45, 'médecin', 'Londres, Angleterre', 'gb', 'Elle écoute vraiment, et elle rit fort.', "Hello, I'm Grace. How are you feeling today?", '#FFE9A8', { skin: '#7B4A34', hair: '#2A1A26', style: 'afro', eye: '#2B1712', lash: 1, ear: '#FFC861', lip: '#A8323F', blush: '#D9534A', top: '#FFB938', in: '#FFF4DE', cut: 'blazer', neck: 1, leg: '#3A2C6E', shoe: '#7A4DFF', sw: 25, ww: 22, hw: 25, w: 24, j: 19 }),
  P('liam', 'Liam', 19, 'étudiant', 'Belfast, Irlande du Nord', 'gb', 'Il parle vite quand il est stressé.', "Hiya, I'm Liam. Is this seat free?", '#DCCFFF', { skin: '#FAD3B6', hair: '#E6B04A', style: 'mop', brow: '#B57F2C', eye: '#4C8FC9', freck: 1, top: '#7A4DFF', cut: 'hoodie', leg: '#5B6B9E', shoe: '#23D791', sw: 23, ww: 20, hw: 20, w: 23, j: 16, c: 31 }),
  P('mei', 'Mei', 29, 'développeuse web', 'San Francisco, États-Unis', 'us', 'Elle est gourmande et très directe.', "Hi, I'm Mei. Do you want some cake?", '#BFEAF0', { skin: '#F5D0A9', hair: '#1D1A33', style: 'bob', eye: '#33211C', lash: 1, gl: { t: 'round', c: '#C98A1B' }, top: '#18A5B8', cut: 'jumper', leg: '#2B2F5C', shoe: '#FFC861', sw: 22, ww: 18, hw: 20, arm: 7.800, w: 24, j: 17, c: 28 }),
  P('david', 'David', 52, 'ingénieur de maintenance', 'Glasgow, Écosse', 'gb', "Il répare tout, et il raconte des blagues.", "Morning! I'm David. What's the problem?", '#D5DDEA', { skin: '#EBB594', hair: '#9AA0B8', style: 'part', mous: '#868CA8', eye: '#4B7396', lines: 1, top: '#4C6A9C', cut: 'shirt', pocket: 1, hivis: '#FF8A3D', leg: '#2E3A66', shoe: '#6B4A35', sw: 28, ww: 26, hw: 25, arm: 9.500, w: 26, j: 23, bw: 3.400 }),
  P('nora', 'Nora', 34, 'chimiste', 'Bristol, Angleterre', 'gb', 'Elle est précise, et elle adore les surprises.', "Hello, I'm Nora. Are you ready to try?", '#E9CFEA', { skin: '#DDA57C', hijab: '#8E3F86', hair: '#2B1C2B', eye: '#4C3018', lash: 1, top: '#FBFCFF', in: '#8FB0FF', cut: 'lab', leg: '#4A4376', shoe: '#5C2F5C', sw: 24, ww: 21, hw: 23, w: 24, j: 17 }),
  P('sam', 'Sam', 22, 'barista', 'Chicago, États-Unis', 'us', 'Il joue de la basse, et il adore plaisanter.', "What's up? I'm Sam. Coffee or tea?", '#C5F0DB', { skin: '#8F5A3C', hair: '#2C1C26', style: 'locs', hat: ['band', '#FFC861'], eye: '#2E1A12', top: '#FFF4DE', stripe: '#23B47C', cut: 'tee', apron: '#3A2C6E', leg: '#2E3A66', shoe: '#FF7A6B', sw: 25, ww: 21, hw: 21, w: 24, j: 19 }),
  P('priya', 'Priya', 41, 'professeure des écoles', 'Leicester, Angleterre', 'gb', 'Elle est patiente, sauf avec les trains.', "Hello everyone! I'm Priya. Shall we start?", '#FFD9A0', { skin: '#A86F48', hair: '#241A2B', style: 'braid', eye: '#2E1A12', lash: 1, ear: '#FFC861', lip: '#A33B4A', top: '#E0457B', knit: '#FFC861', cut: 'jumper', leg: '#3B3570', shoe: '#C98A1B', sw: 23, ww: 20, hw: 23, w: 24, j: 18 }),
  P('tom', 'Tom', 68, 'jardinier à la retraite', 'Cardiff, pays de Galles', 'gb', 'Il oublie ses lunettes, jamais ses amis.', "Hello there! I'm Tom. Lovely weather, isn't it?", '#DDE8BE', { skin: '#F3BFA2', hair: '#EEF0F7', style: 'crop', white: 1, brow: '#D5D9E8', hat: ['flat', '#7A6B52'], beard: '#F2F3F9', long: 9, lines: 1, blush: '#F0604F', eye: '#4F86B8', top: '#4E7A46', cut: 'jumper', leg: '#7A5B45', shoe: '#4A3428', sw: 26, ww: 25, hw: 25, w: 25, j: 20, bw: 4 }),
  P('olsen', 'Mme Olsen', 58, 'directrice commerciale', 'Oslo, Norvège', 'gb', "Elle a l'air sévère, mais elle est très juste.", "Good afternoon. I'm Mrs Olsen. Nice to meet you.", '#D3D9F7', { skin: '#F6D3BE', hair: '#D3D7E6', style: 'pixie', brow: '#8F95AE', eye: '#5B7FA6', lash: 1, lines: 1, gl: { t: 'cat', c: '#D93A4E' }, ear: '#FFFFFF', lip: '#C23247', top: '#28367F', in: '#FFFFFF', cut: 'blazer', skirt: '#28367F', slen: 42, tights: '#3E4672', shoe: '#D93A4E', sw: 23, ww: 20, hw: 22, arm: 8, w: 23, j: 17, c: 31 }),
  P('hughes', 'M. Hughes', 47, 'recruteur et examinateur', 'Liverpool, Angleterre', 'gb', 'Il pose des questions simples et il sourit souvent.', "Good morning. I'm Mr Hughes. Tell me about yourself.", '#CFE3D6', { skin: '#6E422E', hair: '#3A3440', style: 'bald', beard: '#4B4552', eye: '#2B1712', gl: { t: 'square', c: '#E9E2D0' }, brow: '#2A1D24', blush: '#C8483E', top: '#2F6B5B', in: '#FFFFFF', sleeve: '#F4F6FF', tie: '#FF7A6B', cut: 'vest', leg: '#39405F', shoe: '#4A3428', sw: 26, ww: 23, hw: 23, w: 25, j: 20, bw: 3 })
];
const BY = {}; LIST.forEach(x => { BY[x.id] = x; });

function svg(id, o = {}) {
  const c = BY[id]; if (!c) return '';
  const size = o.size || 96, m = o.mood || 'neutral', u = 'pp' + (++uid), delay = `--pd:${-(LIST.indexOf(c) * 1.370 % 5).toFixed(2)}s`;
  const lab = `role="img" aria-label="${c.name}"`, live = o.still ? ' pp-still' : '';
  if (o.bust === false) return `<svg class="pp${live}" ${lab} style="${delay}" width="${Math.round(size * .55)}" height="${size}" viewBox="0 0 132 240">${fig(id, { x: 64, y: 232, look: 3, mood: m, pose: o.pose || (m === 'think' ? 'think' : m === 'talk' ? 'explain' : m === 'surprised' ? 'shock' : 'stand') })}</svg>`;
  return `<svg class="pp${live}" ${lab} style="${delay}" width="${size}" height="${size}" viewBox="0 0 120 120"><defs><clipPath id="${u}"><circle cx="60" cy="60" r="60"/></clipPath></defs><g clip-path="url(#${u})">${ci(60, 60, 60, c.bg)}${p('M0 60C10 96 50 118 104 101C92 116 76 120 60 120C27 120 0 93 0 60Z', dk(c.bg, .08))}${fig(id, { x: 60, y: 240, s: 1, look: 3, mood: m, shadow: false, wear: { legs: false } })}</g></svg>`;
}
window.People = { LIST, POSES, get: id => BY[id] || null, svg, fig, pose, mood, art: { INK, mix, dk, lt, p, l, el, ci, re, dots, n } };
})();
