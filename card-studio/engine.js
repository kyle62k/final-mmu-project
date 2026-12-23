/* Wajh card engine: every design is drawn from a few numbers, so it exports sharp at any size.
   A design: {f:family, c:[deep,mid,accent,line], s:seed, k:scale, m:finish, e:emblem, z:emblem size,
              n:text, b:border, h:chip, ph:photo data URL, px,py,pz:photo position and zoom} */
const W = 1536, H = 969;

const PAL = {
  onyx:   ['Onyx', 'أونيكس',    '#0b0b0d', '#2a2b31', '#a39a88', '#e4dccb'],
  silver: ['Silver', 'فضي',      '#aeb3ba', '#e9ebee', '#6b727b', '#23272d'],
  gold:   ['Gold', 'ذهبي',       '#b88a30', '#f2da94', '#7a5313', '#352205'],
  rose:   ['Rose', 'وردي',       '#d6947f', '#f6d3c4', '#8d4a3c', '#3d1a13'],
  emerald:['Emerald', 'زمردي',   '#04362a', '#0f7a5a', '#e2c887', '#f6edd6'],
  lapis:  ['Lapis', 'لازوردي',   '#0a1c56', '#2352cc', '#f4c653', '#eef2ff'],
  crimson:['Crimson', 'قرمزي',   '#56091a', '#b91f3c', '#f5b79f', '#fff0e8'],
  sand:   ['Sand', 'رملي',       '#d3b080', '#f3e3c7', '#a65a32', '#43281a'],
  sea:    ['Sea', 'بحري',        '#043e4b', '#1b9ca2', '#ff8d69', '#e9fbf7'],
  plum:   ['Plum', 'برقوقي',     '#2a0e38', '#7e3b90', '#f8a8c4', '#fdebf3'],
  citrus: ['Citrus', 'حمضي',     '#ef5620', '#ffb833', '#fff1c9', '#471103'],
  ice:    ['Ice', 'جليدي',       '#93cbe6', '#e8f7fc', '#2b6c9c', '#0d2a44'],
  pearl:  ['Pearl', 'لؤلؤي',     '#e6dfd3', '#fffdf9', '#b89f7f', '#3b342c'],
};

const FAM = {
  sadu:    ['Sadu', 'سدو',        'crimson onyx sand sea plum citrus'],
  zellige: ['Zellige', 'زليج',    'emerald lapis pearl sea gold crimson'],
  rosette: ['Rosette', 'روزيت',   'silver onyx gold rose emerald lapis'],
  dunes:   ['Dunes', 'كثبان',     'sand citrus plum rose lapis onyx'],
  metal:   ['Metal', 'معدن',      'silver gold rose onyx ice emerald'],
  night:   ['Night', 'ليل',       'lapis onyx plum emerald sea crimson'],
  garden:  ['Garden', 'حديقة',    'pearl onyx rose emerald ice sand'],
  marble:  ['Marble', 'رخام',     'pearl onyx emerald rose lapis silver'],
  palms:   ['Palms', 'نخيل',      'citrus sea plum sand gold crimson'],
  aurora:  ['Aurora', 'شفق',      'plum sea citrus lapis ice rose'],
  blocks:  ['Blocks', 'كتل',      'citrus lapis crimson sea pearl plum'],
  contour: ['Contour', 'تضاريس',  'onyx emerald sand ice crimson lapis'],
  facet:   ['Facet', 'أوجه',      'ice rose onyx sea gold plum'],
  flow:    ['Flow', 'انسياب',     'lapis pearl crimson onyx citrus emerald'],
  carbon:  ['Carbon', 'كربون',    'onyx crimson lapis emerald silver plum'],
  sunset:  ['Sunset', 'غروب',     'plum citrus crimson lapis rose sea'],
  ripple:  ['Ripple', 'تموّج',    'sea silver onyx rose gold plum'],
  terrazzo:['Terrazzo', 'تيرازو', 'pearl ice onyx sand rose emerald'],
  dots:    ['Dots', 'نقاط',       'crimson citrus onyx lapis ice pearl'],
  maze:    ['Maze', 'متاهة',      'gold emerald onyx plum silver sea'],
};
const LOOK = { metal: { m: 'metal', b: 'engraved' }, rosette: { m: 'metal', b: 'engraved', e: 'star' }, facet: { m: 'holo' }, aurora: { m: 'holo' }, carbon: { b: 'line' }, night: { m: 'gloss' }, marble: { m: 'gloss' } };
const DESIGNS = Object.entries(FAM).flatMap(([f, v], i) => v[2].split(' ').map((p, j) => ({
  id: f + '-' + p, p,
  d: { f, c: PAL[p].slice(2), s: 11 + i * 37 + j * 101, k: 1, m: 'matte', e: 'none', z: 1, n: '', b: 'none', h: false, ...LOOK[f] },
})));

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgba = (h, a) => `rgba(${hex(h)},${a})`;
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const lum = h => { const [r, g, b] = hex(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
function noise2(r) {
  const g = Array.from({ length: 1024 }, r), at = (x, y) => g[((x & 31) + (y & 31) * 32)], s = t => t * t * (3 - 2 * t);
  return (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = s(x - i), v = s(y - j); return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v; };
}
const line = (g, pts, close) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (close) g.closePath(); };
const lin = (g, x0, y0, x1, y1, ...st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => q.addColorStop(i / (st.length - 1), c)); return q; };
const fill = (g, s) => { g.fillStyle = s; g.fillRect(0, 0, W, H); };
const disc = (g, x, y, r, s) => { g.fillStyle = s; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const star = (n, R, r, rot = 0) => Array.from({ length: n * 2 }, (_, i) => { const a = rot + i * Math.PI / n, q = i % 2 ? r : R; return [Math.cos(a) * q, Math.sin(a) * q]; });

const ART = {
  sadu(g, [d, m, a, l], r, k) {
    fill(g, d);
    let y = -20; const kinds = ['tri', 'bar', 'dia', 'bar', 'zig', 'bar', 'comb', 'bar'], o = Math.floor(r() * 8);
    for (let i = 0; y < H + 40; i++) {
      const t = kinds[(i + o) % 8], h = (t === 'bar' ? 16 + r() * 20 : 92 + r() * 46) * k, w = h * .92, n = Math.ceil(W / w) + 2, x0 = (W - n * w) / 2;
      const f1 = [m, d, m, a][i % 4], f2 = [l, a, l, d][i % 4];
      g.fillStyle = t === 'bar' ? [a, l, m][i % 3] : f1; g.fillRect(0, y, W, h);
      if (t !== 'bar') for (let j = 0; j < n; j++) {
        const x = x0 + j * w, c = x + w / 2, cy = y + h / 2; g.fillStyle = f2;
        if (t === 'tri') { line(g, [[x, y + h], [c, y + h * .1], [x + w, y + h]], 1); g.fill(); g.fillStyle = f1; line(g, [[x + w * .3, y + h], [c, y + h * .48], [x + w * .7, y + h]], 1); g.fill(); }
        if (t === 'dia') [[.5, f2], [.33, f1], [.17, i % 2 ? a : l]].forEach(([q, s]) => { g.fillStyle = s; line(g, [[c - w * q, cy], [c, cy - h * q * .94], [c + w * q, cy], [c, cy + h * q * .94]], 1); g.fill(); });
        if (t === 'zig') { g.strokeStyle = f2; g.lineWidth = h * .15; line(g, [[x, y + h * .8], [c, y + h * .2], [x + w, y + h * .8]]); g.stroke(); }
        if (t === 'comb') for (let q = 0; q < 4; q++) g.fillRect(x + q * w / 4, y + (q % 2 ? h * .1 : h * .42), w / 8, h * .48);
      }
      y += h;
    }
    g.globalAlpha = .1; g.fillStyle = '#000'; for (let x = 0; x < W; x += 6) g.fillRect(x, 0, 2, H); g.globalAlpha = .07; g.fillStyle = '#fff'; for (let q = 0; q < H; q += 6) g.fillRect(0, q, W, 2); g.globalAlpha = 1;
  },
  zellige(g, [d, m, a, l], r, k) {
    const s = 212 * k; fill(g, mix(d, m, .25)); const nx = Math.ceil(W / s / 2) + 1, ny = Math.ceil(H / s / 2) + 1;
    for (let i = -nx; i <= nx; i++) for (let j = -ny; j <= ny; j++) {
      const x = W / 2 + i * s, y = H / 2 + j * s, R = s * .5;
      g.save(); g.translate(x, y); g.lineJoin = 'round';
      const st = star(8, R, R * .765, 0); line(g, st, 1);
      g.fillStyle = (i + j) % 2 ? mix(m, '#ffffff', r() * .12) : mix(m, d, .2 + r() * .3); g.fill(); g.lineWidth = s * .028; g.strokeStyle = l; g.stroke();
      line(g, star(8, R * .66, R * .5, 0), 1); g.fillStyle = (i + j) % 2 ? d : a; g.fill();
      line(g, star(8, R * .4, R * .19, Math.PI / 8), 1); g.fillStyle = (i + j) % 2 ? a : l; g.fill();
      disc(g, 0, 0, R * .1, d); g.restore();
      g.save(); g.translate(x + s / 2, y + s / 2); line(g, star(4, s * .3, s * .1, Math.PI / 4), 1); g.fillStyle = a; g.fill(); line(g, star(4, s * .15, s * .05, Math.PI / 4), 1); g.fillStyle = l; g.fill(); g.restore();
    }
  },
  rosette(g, [d, m, a, l], r, k) {
    fill(g, lin(g, 0, 0, W, H, m, d, m, d)); const dark = lum(d) < .15;
    const curl = (cx, cy, R, n, q, col, w) => { g.strokeStyle = col; g.lineWidth = w; for (let j = 0; j < 9; j++) { g.beginPath(); for (let i = 0; i <= 720; i++) { const t = i / 720 * Math.PI * 2, b = R * (.72 + .28 * Math.cos(n * t + j * .35)) * (1 - j * q); g.lineTo(cx + Math.cos(t) * b, cy + Math.sin(t) * b); } g.stroke(); } };
    const n = 9 + Math.floor(r() * 8);
    g.globalAlpha = .55; [[0, 0], [W, 0], [0, H], [W, H]].forEach(([x, y]) => curl(x, y, 560 * k, n * 2, .06, dark ? a : l, 1.3));
    g.globalAlpha = .7; curl(W / 2, H / 2, 430 * k, n, .085, dark ? l : l, 1.6); curl(W / 2, H / 2, 430 * k, n * 3, .04, a, 1);
    g.globalAlpha = 1; disc(g, W / 2, H / 2, 178, lin(g, W / 2, 300, W / 2, 660, m, d)); g.strokeStyle = dark ? a : l; g.lineWidth = 4; g.beginPath(); g.arc(W / 2, H / 2, 178, 0, 7); g.stroke();
  },
  dunes(g, [d, m, a, l], r, k) {
    const dk = lum(d) < .15, sky = dk ? [mix(d, '#000000', .2), m, a] : [m, mix(m, a, .25), a]; fill(g, lin(g, 0, 0, 0, H * .75, ...sky));
    disc(g, W * (.62 + r() * .2), H * .3, 95 * k, dk ? l : '#fffaf0');
    for (let i = 0; i < 5; i++) {
      const y0 = H * (.44 + i * .13), A = 80 + i * 14, ph = r() * 7, f = (1.1 + r() * .9) / k, Y = x => y0 + Math.sin(x / W * Math.PI * f * 2 + ph) * A * .6 + Math.sin(x / W * Math.PI * f + ph * 2) * A;
      const c1 = mix(dk ? a : mix(a, m, .4), dk ? d : l, .12 + i * .17), pts = []; for (let x = 0; x <= W; x += 12) pts.push([x, Y(x)]);
      line(g, [...pts, [W, H], [0, H]], 1); g.fillStyle = lin(g, 0, y0 - A, 0, y0 + 330, mix(c1, '#ffffff', .16), mix(c1, '#000000', .18)); g.fill();
      g.save(); g.clip(); g.beginPath(); for (let x = 0; x <= W; x += 12) g.lineTo(x, Y(x)); for (let x = W; x >= 0; x -= 12) g.lineTo(x, Y(x) + 60 + 110 * Math.max(0, Math.sin(x / W * Math.PI * f * 2 + ph + 1))); g.closePath(); g.fillStyle = 'rgba(0,0,0,.13)'; g.fill(); g.restore();
    }
  },
  metal(g, [d, m, a, l], r) {
    fill(g, lin(g, 0, 0, W, H, d, m, mix(d, m, .35), m, d));
    for (let i = 0; i < 1500; i++) { g.fillStyle = r() < .5 ? `rgba(255,255,255,${r() * .08})` : `rgba(0,0,0,${r() * .07})`; g.fillRect(r() * W - 300, r() * H, 300 + r() * 1100, .6 + r() * 1.6); }
  },
  night(g, [d, m, a, l], r, k) {
    fill(g, lin(g, 0, 0, W * .4, H, mix(d, '#000000', .55), d, mix(d, m, .65)));
    for (let i = 0; i < 420; i++) { const b = r(); g.globalAlpha = .25 + b * .7; disc(g, r() * W, r() * H, .8 + b * b * b * 4, b > .8 ? a : l); } g.globalAlpha = 1;
    const x = W * .76, y = H * .34, R = 118 * k; for (let i = 5; i; i--) disc(g, x, y, R * (1 + i * .22), rgba(l, .035)); g.save(); g.beginPath(); g.rect(0, 0, W, H); g.arc(x - R * .42, y - R * .16, R * .86, 0, 7); g.clip('evenodd'); disc(g, x, y, R, l); g.restore();
    for (let q = 0; q < 2; q++) { const pts = []; let px = W * (.08 + q * .26), py = H * (.68 - q * .4); for (let i = 0; i < 6; i++) { pts.push([px, py]); px += 60 + r() * 100; py += (r() - .5) * 210; } g.strokeStyle = rgba(a, .55); g.lineWidth = 2; line(g, pts); g.stroke(); pts.forEach(p => { g.save(); g.translate(...p); line(g, star(4, 15, 3.4), 1); g.fillStyle = a; g.fill(); g.restore(); }); }
  },
  garden(g, [d, m, a, l], r, k) {
    const dk = lum(d) < .15; fill(g, lin(g, 0, 0, W, H, mix(d, m, .5), d));
    const leafC = dk ? ['#3f8f6d', '#6fb08a', '#2c6b57'] : ['#2f6b54', '#5c9474', '#87ab84'], petC = [a, '#e8574a', '#f2b233', '#4d79d8', '#f3a6bd', dk ? l : '#ffffff'];
    const leaf = (x, y, L, t, c) => { g.save(); g.translate(x, y); g.rotate(t); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * .5, -L * .3, L, 0); g.quadraticCurveTo(L * .5, L * .3, 0, 0); g.fillStyle = c; g.fill(); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; line(g, [[0, 0], [L * .9, 0]]); g.stroke(); g.restore(); };
    const bloom = (x, y, R, c) => { const n = 5 + Math.floor(r() * 3), o = r() * 6; for (let i = 0; i < n; i++) { g.save(); g.translate(x, y); g.rotate(o + i * 2 * Math.PI / n); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(R * .4, -R * .55, R * 1.05, -R * .4, R, 0); g.bezierCurveTo(R * 1.05, R * .4, R * .4, R * .55, 0, 0); g.fillStyle = lin(g, 0, 0, R, 0, mix(c, '#000000', .28), c); g.fill(); g.restore(); } disc(g, x, y, R * .24, '#f7c948'); disc(g, x, y, R * .12, '#8a4b12'); };
    const spots = []; for (let i = 0; i < 26; i++) { const t = r(), side = r() < .6; spots.push(side ? [W * (.62 + r() * .4), H * (t * 1.02)] : [W * (t * 1.02), H * (.74 + r() * .3)]); }
    spots.forEach(([x, y]) => { g.strokeStyle = leafC[2]; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 60, y + 90, W * .95, H * 1.08); g.stroke(); });
    spots.forEach(([x, y]) => { for (let i = 0; i < 5; i++) leaf(x, y, (70 + r() * 90) * k, r() * 7, leafC[Math.floor(r() * 3)]); });
    spots.forEach(([x, y], i) => bloom(x, y, (34 + r() * 52) * k, petC[i % 6]));
  },
  marble(g, [d, m, a, l], r, k) {
    const dk = lum(d) < .15, n = noise2(r); fill(g, lin(g, 0, 0, W, H, dk ? d : m, dk ? mix(d, m, .4) : mix(m, d, .55), dk ? d : m));
    for (let i = 0; i < 46; i++) { const x = r() * W, y = r() * H, R = 120 + r() * 300, q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, rgba(r() < .5 ? (dk ? m : d) : (dk ? d : m), .3)); q.addColorStop(1, rgba(dk ? m : d, 0)); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
    const vein = (x, y, t, w, len, c) => { for (let i = 0; i < len; i++) { t += (n(x / 90, y / 90) - .5) * .28 + (r() - .5) * .34; const X = x + Math.cos(t) * 15, Y = y + Math.sin(t) * 15, q = w * (.4 + n(x / 40, y / 40) * 1.4); g.strokeStyle = c; g.lineWidth = q; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); x = X; y = Y; if (w > 1.4 && r() < .045) vein(x, y, t + (r() < .5 ? -.8 : .8), w * .5, len * .4, c); } };
    g.lineCap = 'round'; for (let i = 0; i < 9; i++) vein(r() * W, -10, 1 + r() * .7, 2.6 / k, 100, rgba(dk ? l : l, .3)); for (let i = 0; i < 4; i++) vein(-10, H * r(), -.3 + r() * .8, 6 / k, 140, i % 2 ? a : mix(a, l, .25)); g.lineCap = 'butt';
  },
  palms(g, [d, m, a, l], r, k) {
    const dk = lum(d) < .15; fill(g, lin(g, 0, 0, 0, H, dk ? d : a, dk ? m : m, dk ? a : d)); disc(g, W * .5, H * .62, 250, rgba(dk ? l : '#ffffff', .85));
    const sil = dk ? mix(d, '#000000', .35) : l;
    const palm = (x, y, h, b, c) => { const tx = x + b * h, ty = y - h; g.strokeStyle = c; g.lineWidth = h * .035; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + b * h * .1, y - h * .6, tx, ty); g.stroke();
      for (let i = 0; i < 11; i++) { const t = -Math.PI + i * Math.PI / 10 + (r() - .5) * .2, L = h * (.42 + r() * .08), ex = tx + Math.cos(t) * L, ey = ty + Math.sin(t) * L * .55 + L * .32, cx = tx + Math.cos(t) * L * .6, cy = ty + Math.sin(t) * L * .9 - L * .1; g.lineWidth = h * .012;
        for (let q = 0; q <= 1; q += .035) { const u = 1 - q, px = u * u * tx + 2 * u * q * cx + q * q * ex, py = u * u * ty + 2 * u * q * cy + q * q * ey; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (ex - tx) * .1, py + L * .2 * Math.sin(Math.PI * (q * .8 + .15))); g.stroke(); } } };
    const n = Math.round(7 / k); for (let i = 0; i < n; i++) palm(W * (i + .5) / n + (r() - .5) * 90, H * .98, 330 + r() * 210, (r() - .5) * .3, rgba(sil, .35)); for (let i = 0; i < 4; i++) palm(W * [.08, .24, .8, .95][i], H * 1.03, (520 + r() * 220) * Math.sqrt(k), (i < 2 ? 1 : -1) * r() * .2, sil);
    g.fillStyle = sil; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 24) g.lineTo(x, H * .955 + Math.sin(x / 190) * 12); g.lineTo(W, H); g.fill();
  },
  aurora(g, [d, m, a, l], r, k) {
    fill(g, d); const cs = [m, a, l, m, a, d, m, a, l]; cs.forEach((c, i) => { const x = r() * W, y = r() * H, R = (520 + r() * 420) * k * (c === l ? .55 : 1), q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, rgba(c, .95)); q.addColorStop(.4, rgba(c, .5)); q.addColorStop(1, rgba(c, 0)); fill(g, q); });
  },
  blocks(g, [d, m, a, l], r, k) {
    const nx = Math.max(3, Math.round(6 / k)), s = W / nx, ny = Math.ceil(H / s), cs = [d, m, a, l], y0 = (H - ny * s) / 2;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i * s, y = y0 + j * s, c1 = Math.floor(r() * 4), c2 = (c1 + 1 + Math.floor(r() * 3)) % 4, t = Math.floor(r() * 6), q = Math.floor(r() * 4);
      g.save(); g.beginPath(); g.rect(x, y, s + 1, s + 1); g.clip(); g.fillStyle = cs[c1]; g.fillRect(x, y, s + 1, s + 1); g.translate(x + s / 2, y + s / 2); g.rotate(q * Math.PI / 2); g.translate(-s / 2, -s / 2); g.fillStyle = cs[c2];
      if (t < 2) disc(g, 0, 0, s, cs[c2]); else if (t === 2) { disc(g, s / 2, s / 2, s * .4, cs[c2]); disc(g, s / 2, s / 2, s * .18, cs[c1]); } else if (t === 3) { line(g, [[0, 0], [s, 0], [0, s]], 1); g.fill(); } else if (t === 4) { disc(g, 0, s / 2, s / 2, cs[c2]); disc(g, s, s / 2, s / 2, cs[(c2 + 1) % 4]); } else for (let z = 0; z < 3; z++) g.fillRect(0, s * (z * 2 + .5) / 6, s, s / 6);
      g.restore(); }
  },
  contour(g, [d, m, a, l], r, k) {
    fill(g, lin(g, 0, 0, W, H, d, mix(d, m, .5))); const n = noise2(r), F = (x, y) => n(x / 330 / k, y / 330 / k) * .75 + n(x / 140 / k + 9, y / 140 / k + 4) * .25, s = 16, nx = W / s, ny = Math.ceil(H / s), v = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) v.push(F(i * s, j * s)); const dk = lum(d) < .15;
    for (let q = 0; q < 24; q++) { const L = .1 + q * .035, big = q % 4 === 0; g.beginPath();
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const o = j * (nx + 1) + i, p = [v[o], v[o + 1], v[o + nx + 2], v[o + nx + 1]], e = []; for (let z = 0; z < 4; z++) { const A = p[z], B = p[(z + 1) % 4]; if ((A < L) !== (B < L)) { const t = (L - A) / (B - A); e.push([[i + t, j], [i + 1, j + t], [i + 1 - t, j + 1], [i, j + 1 - t]][z]); } } for (let z = 0; z + 1 < e.length; z += 2) { g.moveTo(e[z][0] * s, e[z][1] * s); g.lineTo(e[z + 1][0] * s, e[z + 1][1] * s); } }
      g.strokeStyle = big ? a : rgba(dk ? l : a, .5); g.lineWidth = big ? 4 : 1.8; g.stroke(); }
  },
  facet(g, [d, m, a, l], r, k) {
    const s = 190 * k, nx = Math.ceil(W / s) + 2, ny = Math.ceil(H / s) + 2, P = (i, j) => pts[j * (nx + 1) + i], pts = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) pts.push([(i - .8 + (r() - .5) * .75) * s, (j - .8 + (r() - .5) * .75) * s]);
    const tri = (...t) => { const cx = (t[0][0] + t[1][0] + t[2][0]) / 3 / W, cy = (t[0][1] + t[1][1] + t[2][1]) / 3 / H, u = Math.min(1, Math.max(0, (cx + cy) / 2 + (r() - .5) * .5)); let c = u < .5 ? mix(d, m, u * 2) : mix(m, a, (u - .5) * 1.3); if (r() < .1) c = mix(c, l, .5); line(g, t, 1); g.fillStyle = lin(g, ...t[0], ...t[2], mix(c, '#ffffff', .14), mix(c, '#000000', .1)); g.fill(); g.strokeStyle = rgba('#ffffff', .16); g.lineWidth = 1.5; g.stroke(); };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const A = P(i, j), B = P(i + 1, j), C = P(i + 1, j + 1), D = P(i, j + 1); if (r() < .5) { tri(A, B, C); tri(A, C, D); } else { tri(A, B, D); tri(B, C, D); } }
  },
  flow(g, [d, m, a, l], r, k) {
    fill(g, lin(g, 0, 0, W, H, d, mix(d, m, .6))); const n = noise2(r); g.lineCap = 'round';
    for (let i = 0; i < 420; i++) { let x = r() * W * 1.2 - W * .1, y = r() * H * 1.2 - H * .1; g.strokeStyle = rgba([m, m, a, l, mix(m, l, .4)][i % 5], .75); g.lineWidth = 2 + r() * r() * 16; g.beginPath(); g.moveTo(x, y); for (let q = 0; q < 34; q++) { const t = n(x / 520 / k, y / 520 / k) * 7.5; x += Math.cos(t) * 11; y += Math.sin(t) * 11; g.lineTo(x, y); } g.stroke(); } g.lineCap = 'butt';
  },
  carbon(g, [d, m], r, k) {
    const s = 27 * k; fill(g, d); for (let j = -1; j < H / s + 1; j++) for (let i = -4; i < W / s + 1; i++) { if ((((i - j) % 4) + 4) % 4 > 1) continue; g.fillStyle = lin(g, i * s, 0, (i + 1) * s, 0, mix(d, m, .15), mix(m, '#ffffff', .1), mix(d, m, .15)); g.fillRect(i * s, j * s, s, s); }
    for (let i = 0; i < W / s; i++) { g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(i * s, 0, 1.5, H); } fill(g, lin(g, 0, 0, W, H, 'rgba(255,255,255,.16)', 'rgba(255,255,255,0)', 'rgba(0,0,0,.35)'));
  },
  sunset(g, [d, m, a, l], r, k) {
    const dk = lum(d) < .15; fill(g, lin(g, 0, 0, 0, H * .8, dk ? d : l, dk ? m : d, dk ? a : m)); const cx = W * (.4 + r() * .2), cy = H * .5, R = 285 * k;
    g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); g.fillStyle = lin(g, 0, cy - R, 0, cy + R, l, a); if (!dk) g.fillStyle = lin(g, 0, cy - R, 0, cy + R, a, m); for (let i = 0, y = cy - R; y < cy + R; i++) { const h = 86 - i * 7; g.fillRect(0, y, W, Math.max(8, h)); y += Math.max(8, h) + 5 + i * 2.6; } g.restore();
    for (let q = 0; q < 3; q++) { const pts = [[0, H]]; let y = H * (.6 + q * .12); for (let x = 0; x <= W + 90; x += 70 + r() * 60) { pts.push([x, y + (r() - .5) * (170 - q * 30)]); } pts.push([W + 90, H]); line(g, pts, 1); g.fillStyle = mix(dk ? m : d, dk ? mix(d, '#000000', .4) : l, .35 + q * .32); g.fill(); }
  },
  ripple(g, [d, m, a, l], r, k) {
    fill(g, lin(g, 0, 0, W, H, m, d)); const dk = lum(d) < .15, p = [[W * r() * .5, H * r()], [W * (.55 + r() * .45), H * r()]]; p.forEach(([x, y], i) => { g.strokeStyle = rgba(i ? a : l, dk ? .6 : .45); g.lineWidth = 9; for (let R = 20; R < 1800; R += 46 * k) { g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke(); } });
  },
  terrazzo(g, [d, m, a, l], r, k) {
    const dk = lum(d) < .15; fill(g, dk ? d : m); const cs = [a, l, dk ? m : d, mix(a, m, .45), mix(a, l, .4)];
    for (let i = 0; i < 260 / k; i++) { const x = r() * W, y = r() * H, R = (8 + r() * r() * 76) * k, n = 4 + Math.floor(r() * 4), o = r() * 6; line(g, Array.from({ length: n }, (_, q) => { const t = o + q * 2 * Math.PI / n, z = R * (.6 + r() * .55); return [x + Math.cos(t) * z, y + Math.sin(t) * z]; }), 1); g.fillStyle = cs[i % 5]; g.fill(); }
  },
  dots(g, [d, m, a, l], r, k) {
    fill(g, lin(g, 0, 0, W, H, d, m)); const s = 34 * k, t = r() * 6, n = noise2(r); for (let j = 0; j < H / s / .87 + 1; j++) for (let i = 0; i < W / s + 1; i++) { const x = (i + (j % 2) / 2) * s, y = j * s * .87, u = .5 + .5 * Math.sin((x * Math.cos(t) + y * Math.sin(t)) / 300 + n(x / 260, y / 260) * 5); disc(g, x, y, s * .56 * u, n(x / 400 + 7, y / 400) > .5 ? a : l); }
  },
  maze(g, [d, m, a, l], r, k) {
    fill(g, lin(g, 0, 0, W, H, d, mix(d, m, .7), d)); const s = 74 * k, w = s / 8, dk = lum(d) < .15; g.lineWidth = w; g.lineJoin = 'miter';
    for (let j = -1; j < H / s + 1; j++) for (let i = -1; i < W / s + 1; i++) { g.save(); g.translate((i + .5) * s, (j + .5) * s); g.rotate(Math.floor(r() * 4) * Math.PI / 2); g.strokeStyle = r() < .12 ? (dk ? l : l) : (dk ? a : a); [[.5, .5], [.25, .25], [0, 0], [-.25, -.25]].forEach(([q]) => { line(g, [[-s / 2, q * s], [q * s, q * s], [q * s, -s / 2]].map(([x, y]) => [x, y])); g.stroke(); }); g.restore(); }
  },
};

/* Emblems are original marks on a 100 by 100 grid. */
const EMB = {
  none: ['None', 'بدون', ''],
  star: ['Star', 'نجمة', 'M50 2 61 23 84 16 77 39 98 50 77 61 84 84 61 77 50 98 39 77 16 84 23 61 2 50 23 39 16 16 39 23ZM50 30A20 20 0 1 0 50 70 20 20 0 1 0 50 30Z'],
  moon: ['Crescent', 'هلال', 'M66 8A44 44 0 1 0 94 66 36 36 0 1 1 66 8ZM78 24 82 35 94 35 84 42 88 54 78 47 68 54 72 42 62 35 74 35Z'],
  crown: ['Crown', 'تاج', 'M8 28 29 48 50 14 71 48 92 28 83 74 17 74ZM17 80H83V89H17Z'],
  palm: ['Palm', 'نخلة', 'M46 50C45 66 42 82 36 96H58C54 82 53 66 54 50ZM50 48C40 30 22 26 6 38 22 36 32 40 40 48 26 46 14 54 12 70 22 58 34 52 50 50 66 52 78 58 88 70 86 54 74 46 60 48 68 40 78 36 94 38 78 26 60 30 50 48ZM50 46C40 34 38 18 50 4 62 18 60 34 50 46Z'],
  sun: ['Sun', 'شمس', 'M50 28A22 22 0 1 0 50 72 22 22 0 1 0 50 28ZM46 4H54V20H46ZM46 80H54V96H46ZM4 46H20V54H4ZM80 46H96V54H80ZM15 21 21 15 32 26 26 32ZM68 74 74 68 85 79 79 85ZM79 15 85 21 74 32 68 26ZM26 68 32 74 21 85 15 79Z'],
  peak: ['Peak', 'قمة', 'M4 86 38 18 54 48 64 32 96 86ZM38 34 28 54 36 50 42 56 49 52Z'],
  gem: ['Gem', 'جوهرة', 'M24 14H76L96 38 50 92 4 38ZM30 22 19 35H36L44 22ZM56 22 64 35H81L70 22ZM38 42 50 74 62 42Z'],
  bolt: ['Bolt', 'برق', 'M60 2 16 56H46L38 98 84 40H54Z'],
  mono: ['Initials', 'أحرف', ''],
};
const FIN = { matte: ['Matte', 'مطفي'], gloss: ['Gloss', 'لامع'], metal: ['Metal', 'معدني'], holo: ['Holographic', 'هولوغرام'] };
const BOR = { none: ['None', 'بدون'], line: ['Line', 'خط'], engraved: ['Engraved', 'منقوش'] };

const photos = new Map();
const loadPhoto = u => photos.has(u) ? photos.get(u) : (photos.set(u, new Promise((ok, no) => { const i = new Image(); i.onload = () => { i.ready = true; ok(i); }; i.onerror = no; i.src = u; })), photos.get(u));

let grain;
function grainTile() { if (grain) return grain; grain = document.createElement('canvas'); grain.width = grain.height = 256; const g = grain.getContext('2d'), im = g.createImageData(256, 256), r = rng(5); for (let i = 0; i < im.data.length; i += 4) { im.data[i] = im.data[i + 1] = im.data[i + 2] = r() * 255; im.data[i + 3] = 14; } g.putImageData(im, 0, 0); return grain; }

/* Draws design d on canvas cv at the given pixel width. Resolves once any photo is in. */
async function paint(cv, d, width) {
  const job = cv.job = (cv.job || 0) + 1, img = d.ph ? await loadPhoto(d.ph).catch(() => null) : null; if (cv.job !== job) return;
  const h = width === W ? H : Math.round(width * H / W); cv.width = width; cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true }); g.setTransform(width / W, 0, 0, h / H, 0, 0); g.save();
  if (img) { const s = Math.max(W / img.width, H / img.height) * (d.pz || 1), w = img.width * s, q = img.height * s; g.drawImage(img, (W - w) * (d.px ?? .5), (H - q) * (d.py ?? .5), w, q); }
  else (ART[d.f] || ART.metal)(g, d.c, rng(d.s), d.k || 1);
  g.restore(); g.globalAlpha = 1; g.lineJoin = 'miter'; g.lineCap = 'butt';
  g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, 0, W, H);
  if (d.m === 'gloss') { g.fillStyle = lin(g, 0, 0, W * .5, H, 'rgba(255,255,255,.3)', 'rgba(255,255,255,.04)'); g.beginPath(); g.moveTo(0, 0); g.lineTo(W * .74, 0); g.quadraticCurveTo(W * .4, H * .5, 0, H * .62); g.fill(); }
  if (d.m === 'metal') fill(g, lin(g, 0, H * .1, W, H * .9, 'rgba(255,255,255,0)', 'rgba(255,255,255,.26)', 'rgba(0,0,0,.12)', 'rgba(255,255,255,.2)', 'rgba(0,0,0,.14)'));
  if (d.m === 'holo') { g.globalCompositeOperation = 'soft-light'; fill(g, lin(g, 0, 0, W, H, '#ff5fa2', '#ffd35f', '#5fffb0', '#5fb8ff', '#c98bff', '#ff5fa2')); g.globalCompositeOperation = 'source-over'; }

  const [dark, light] = [...d.c].sort((a, b) => lum(a) - lum(b)).filter((_, i, a) => i === 0 || i === a.length - 1);
  const inkAt = (x, y, w, q) => { const s = width / W, px = g.getImageData(Math.max(0, x * s) | 0, Math.max(0, y * s) | 0, Math.max(1, w * s | 0), Math.max(1, q * s | 0)).data; let t = 0, n = 0; for (let i = 0; i < px.length; i += 16) { t += px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11; n++; } return t / n > 135 ? [mix(dark, '#000000', .35), '#ffffff'] : [mix(light, '#ffffff', .35), '#000000']; };
  if (d.b !== 'none' && d.b) {
    const c = inkAt(30, 30, W - 60, 40)[0]; g.strokeStyle = c;
    if (d.b === 'line') { g.lineWidth = 5; rr(g, 38, 38, W - 76, H - 76, 46); g.stroke(); }
    else { g.lineWidth = 3; [26, 74].forEach((o, i) => { rr(g, o, o, W - o * 2, H - o * 2, 52 - i * 30); g.stroke(); }); g.lineWidth = 2; const s = 24, unit = (x, y) => { g.beginPath(); g.arc(x, y, 15, 0, 7); g.moveTo(x + 7, y); g.arc(x, y, 7, 0, 7); g.stroke(); }; const nx = Math.round((W - 150) / s), ny = Math.round((H - 150) / s); for (let i = 0; i <= nx; i++) { const x = 75 + i * (W - 150) / nx; unit(x, 50); unit(x, H - 50); } for (let i = 1; i < ny; i++) { const y = 75 + i * (H - 150) / ny; unit(50, y); unit(W - 50, y); } }
  }
  const pad = d.b === 'engraved' ? 118 : 88;
  if (d.h) { const x = pad, y = H * .37, w = 190, q = 146; g.save(); rr(g, x, y, w, q, 28); g.fillStyle = lin(g, x, y, x + w, y + q, '#fbe9b2', '#d9ae55', '#f6dd9b'); g.fill(); g.strokeStyle = 'rgba(70,40,0,.55)'; g.lineWidth = 3; g.stroke(); [[[x, y + q / 3], [x + 62, y + q / 3], [x + 62, y + q * 2 / 3], [x, y + q * 2 / 3]], [[x + w, y + q / 3], [x + w - 62, y + q / 3], [x + w - 62, y + q * 2 / 3], [x + w, y + q * 2 / 3]], [[x + 62, y + q / 3], [x + 80, y]], [[x + 62, y + q * 2 / 3], [x + 80, y + q]], [[x + w - 62, y + q / 3], [x + w - 80, y]], [[x + w - 62, y + q * 2 / 3], [x + w - 80, y + q]]].forEach(p => { line(g, p); g.stroke(); }); g.restore(); }
  const mono = (d.n || 'W').trim().split(/\s+/).map(w => [...w][0]).slice(0, 2).join(' ').toUpperCase();
  if (d.e && d.e !== 'none') {
    const s = 250 * (d.z || 1), x = W / 2, y = H / 2, [ink, sh] = inkAt(x - s / 2, y - s / 2, s, s); g.save(); g.translate(x, y); g.shadowColor = rgba(sh, .35); g.shadowBlur = 26 * width / W; g.fillStyle = ink;
    if (d.e === 'mono') { g.font = `700 ${s * .95}px Alexandria, system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(mono, 0, s * .04); }
    else { g.scale(s / 100, s / 100); g.translate(-50, -50); g.fill(new Path2D(EMB[d.e]?.[2] || ''), 'evenodd'); } g.restore();
  }
  if (d.n) { const rtl = /[\u0600-\u06ff]/.test(d.n); g.font = '600 76px Alexandria, system-ui, sans-serif'; const w = Math.min(g.measureText(d.n).width, W - pad * 2), [ink, sh] = inkAt(rtl ? W - pad - w : pad, pad, w, 90); g.save(); g.fillStyle = ink; g.shadowColor = rgba(sh, .5); g.shadowBlur = 20 * width / W; g.direction = rtl ? 'rtl' : 'ltr'; g.textAlign = rtl ? 'right' : 'left'; g.textBaseline = 'top'; g.fillText(d.n, rtl ? W - pad : pad, pad, W - pad * 2); g.restore(); }
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
