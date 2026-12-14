// ===== WORLD 3: CORAL DEEP — art, tiles, maps, spawns, dialogue =====
// Maps: 'cd' (Coral Deep overworld) and 'cdx' (Lord Snapsworth's snail-shell submarine, docked in the deep).
// Tile chars are Cyrillic letters (unique to World 3). Maps are drawn in ASCII below and translated on load.

// ---------- colors ----------
const W3C = {
  floor: ['#c4e4ea', '#94c8d4', '#6eaaa6', '#1e4a58'],
  plank: ['#d8dcc8', '#a8b0a0', '#6c7878', '#202c34'],
  hullw: ['#e8c070', '#7c8a98', '#465462', '#141c26'],
};
Object.assign(SPRITE_PAL, {
  w3_jackson: { pal: [WHITE, SKIN, '#6a4024', '#1c140c'], rows: { from: 9, pal: [WHITE, SKIN, '#e86a30', '#3a1808'] } },
  w3_splash: [WHITE, '#cfe4f4', '#6a94c4', '#1c3454'],
  w3_turtle: [WHITE, '#b8e098', '#4c9448', '#163016'],
  w3_fish: [WHITE, '#f8d860', '#f07818', '#401808'],
  w3_seahorse: [WHITE, '#f8e070', '#e09020', '#4a2c08'],
  w3_crumbs: { pal: [WHITE, '#e8e0d8', '#b0a8a0', '#383030'], rows: { from: 6, pal: [WHITE, '#f8b8a0', '#d85840', '#401410'] } },
  w3_clamantha: [WHITE, '#e8d0f8', '#9468c8', '#2c1c44'],
  w3_angler: ['#f8f880', '#8898c8', '#3c4c94', '#0c1430'],
  w3_hermit: [WHITE, '#a8d8f8', '#e05050', '#2c1010'],
  w3_clam: [WHITE, '#f8c0d8', '#c86098', '#40162c'], w3_clam_o: [WHITE, '#f8c0d8', '#c86098', '#40162c'],
  w3_tablet: [WHITE, '#d0d0d8', '#8890a0', '#283040'],
  w3_jelly: ['#fcf0ff', '#f4b0f0', '#b060d0', '#3c1450'], w3_jelly2: ['#fcf0ff', '#f4b0f0', '#b060d0', '#3c1450'],
  w3_urchin: ['#f8d8ff', '#a868c8', '#58287c', '#180828'],
  w3_puffer: ['#fcfce8', '#f8e070', '#c8a030', '#403010'], w3_puffer2: ['#fcfce8', '#f8e070', '#c8a030', '#403010'],
  w3_ink: [WHITE, '#f498c0', '#c43c7c', '#3c0c24'],
  w3_ink_helm: { pal: [WHITE, '#b8e8f8', '#d8a838', '#3c2c08'], rows: { from: 22, pal: [WHITE, '#f498c0', '#c43c7c', '#3c0c24'] } },
  w3_helmet: [WHITE, '#b8e8f8', '#d8a838', '#3c2c08'],
  w3_tentacle: [WHITE, '#f498c0', '#c43c7c', '#3c0c24'],
  w3_gary: [WHITE, '#dcdce4', '#9a9aac', '#34344a'],
  w3_snailsub: ['#fff0d8', '#f0b878', '#b86c3c', '#3a1c10'],
  w3_door: ['#f8e070', '#a06c3c', '#5a3418', '#1a0c04'],
  i_hook: [WHITE, '#c8ccd8', '#7c8498', '#242838'], i_pearl: [WHITE, '#f8f0fc', '#d0b4dc', '#4c3c5c'],
  i_salt: [WHITE, '#e0e0e8', '#6888c0', '#1c2c50'], i_tart: ['#fff4d0', '#f8c070', '#a85424', '#401808'],
  i_can: [WHITE, '#f8a0a0', '#d02030', '#401010'], i_cond: [WHITE, '#c0f0e0', '#30a890', '#0c3830'],
  i_bottle: [WHITE, '#b8f0d0', '#3ca070', '#103820'], i_bigkey3: ['#f8f8d0', '#f8e070', '#d0a020', '#504008'],
});

// ---------- sprite helper: shapes + auto outline (index 3) ----------
const w3ell = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
const w3tri = (ax, ay, bx, by, cx, cy) => (x, y) => {
  const d1 = (x - bx) * (ay - by) - (ax - bx) * (y - by), d2 = (x - cx) * (by - cy) - (bx - cx) * (y - cy), d3 = (x - ax) * (cy - ay) - (cx - ax) * (y - ay);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
};
const w3box = (x0, y0, x1, y1) => (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
function w3spr(name, w, h, layers, post, noOutline) {
  procSprite(name, w, h, g => {
    const ent = palEntry(name), rp = ent && ent.rows ? ent.rows : null, base = PAL.slice();
    const buf = new Int8Array(w * h).fill(-1);
    for (const L of layers) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const px = x + 0.5, py = y + 0.5;
      if (L.in(px, py)) { const c = typeof L.c === 'function' ? L.c(px, py) : L.c; if (c >= 0) buf[y * w + x] = c; }
    }
    const out = Int8Array.from(buf);
    if (!noOutline) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (buf[y * w + x] >= 0) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < w && ny < h && buf[ny * w + nx] >= 0) { out[y * w + x] = 3; break; } }
    }
    const col = (y, c) => (rp && y >= rp.from ? rp.pal : base)[c];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = out[y * w + x]; if (c >= 0) { g.fillStyle = col(y, c); g.fillRect(x, y, 1, 1); } }
    if (post) post((x, y, ww, hh, c) => { g.fillStyle = col(y, c); g.fillRect(x, y, ww, hh); }, g);
  });
}

// ---------- characters ----------
gridSprite('w3_jackson', [
  '................',
  '.....333333.....',
  '....32222223....',
  '...3222222223...',
  '...3300330033...',
  '...3111111113...',
  '...3131111313...',
  '...3111111113...',
  '....31133113....',
  '.....311113.....',
  '...3322222233...',
  '..312222222213..',
  '..312220022213..',
  '...3222222223...',
  '...3333333333...',
  '...333....333...']);
w3spr('w3_splash', 24, 16, [
  { in: w3tri(10, 5, 15, 0.6, 16.5, 5.2), c: 2 },
  { in: w3tri(19.5, 8.5, 23.8, 2.5, 23.8, 14), c: 2 },
  { in: w3ell(13, 8.6, 9.4, 4.4), c: (x, y) => y > 9.8 ? 1 : 2 },
  { in: w3ell(3.4, 9.8, 3.4, 1.5), c: (x, y) => y > 10 ? 1 : 2 },
  { in: w3tri(9.5, 11, 14, 12, 10, 15.2), c: 2 },
], R => { R(6, 7, 1, 1, 3); R(1, 10, 1, 1, 3); R(2, 11, 4, 1, 3); R(10, 5, 5, 1, 1); R(12, 6, 3, 1, 1); });
w3spr('w3_turtle', 16, 16, [
  { in: w3ell(5, 13.2, 2.6, 1.6), c: 1 }, { in: w3ell(12.4, 13.2, 2.6, 1.6), c: 1 },
  { in: w3ell(9.6, 8.6, 6, 4.8), c: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 2.5)) % 2) ? 2 : 1 },
  { in: w3ell(2.8, 9.6, 2.5, 2.2), c: 1 },
], R => { R(1, 9, 1, 1, 3); R(0, 8, 3, 1, 0); R(4, 12, 11, 1, 3); });
w3spr('w3_fish', 16, 16, [
  { in: w3tri(11.5, 8, 15.6, 3.5, 15.6, 12.5), c: 2 },
  { in: w3tri(5.5, 4.6, 9, 1.4, 10.5, 4.8), c: 2 },
  { in: w3ell(7.5, 8, 6, 4.1), c: (x) => (x > 4.4 && x < 6) || (x > 9 && x < 10.6) ? 0 : 2 },
  { in: w3tri(6, 11, 9, 14.6, 10, 11.4), c: 2 },
], R => { R(3, 6, 2, 2, 0); R(3, 7, 1, 1, 3); R(1, 9, 2, 1, 3); });
w3spr('w3_seahorse', 16, 16, [
  { in: w3tri(7.5, 0.6, 10.5, 1.6, 9, 3.4), c: 2 },
  { in: w3ell(8.4, 3.8, 3, 2.6), c: 2 }, { in: w3ell(4.4, 4.4, 2.4, 1.1), c: 2 },
  { in: w3ell(12.4, 8.4, 1.5, 2.4), c: 1 },
  { in: w3ell(9.2, 8.6, 3, 3.8), c: (x) => x < 8.2 ? 1 : 2 },
  { in: (x, y) => { const d = Math.hypot(x - 9.4, y - 13.4); return d > 1.1 && d < 2.6 && !(y < 13.4 && x < 9.4); }, c: 2 },
], R => { R(6, 2, 3, 3, 0); R(7, 3, 1, 1, 3); R(5, 7, 3, 1, 3); R(6, 6, 1, 3, 3); });
w3spr('w3_crumbs', 16, 16, [
  { in: w3ell(8, 2.4, 4, 2.4), c: 0 }, { in: w3box(5, 3.5, 11, 5.5), c: 1 },
  { in: w3ell(10.6, 11.2, 4.6, 4.2), c: (x, y) => (Math.floor(Math.hypot(x - 11, y - 11) * 1.2) % 2) ? 1 : 2 },
  { in: w3ell(6, 11.6, 3.6, 2.8), c: 1 },
  { in: w3ell(2.5, 10.4, 2.1, 1.8), c: 2 },
], R => { R(5, 6, 1, 2, 3); R(8, 6, 1, 2, 3); R(4, 6, 2, 1, 0); R(7, 6, 2, 1, 0); R(4, 14, 1, 2, 3); R(7, 14, 1, 2, 3); R(4, 12, 3, 1, 3); });
w3spr('w3_clamantha', 16, 16, [
  { in: (x, y) => w3ell(8, 11.2, 7.6, 4.2)(x, y) && y > 8.6, c: (x) => (Math.floor(x) % 3 === 0) ? 1 : 2 },
  { in: (x, y) => w3ell(8, 7.6, 7.6, 5)(x, y) && y <= 8.6, c: (x) => (Math.floor(x) % 3 === 0) ? 2 : 1 },
  { in: w3box(2, 8, 14, 9.6), c: 0 },
], R => { R(3, 5, 4, 2, 0); R(9, 5, 4, 2, 0); R(7, 5, 2, 1, 3); R(4, 5, 1, 1, 3); R(11, 5, 1, 1, 3); R(5, 9, 6, 1, 3); });
w3spr('w3_angler', 16, 16, [
  { in: w3tri(13.5, 10, 16, 5.5, 16, 14.5), c: 2 },
  { in: w3ell(9, 10.2, 6.4, 4.6), c: (x, y) => y > 11.6 ? 1 : 2 },
  { in: w3ell(3.4, 1.8, 1.7, 1.7), c: 0 },
], R => { R(6, 8, 2, 2, 0); R(7, 8, 1, 1, 3); R(3, 11, 6, 1, 3); R(3, 12, 1, 1, 0); R(5, 12, 1, 1, 0); R(7, 12, 1, 1, 0); R(4, 3, 1, 2, 3); R(5, 5, 1, 1, 3); R(6, 6, 1, 1, 3); });
w3spr('w3_hermit', 16, 16, [
  { in: w3ell(10.5, 9, 5, 5.2), c: (x, y) => (Math.floor(Math.hypot(x - 11, y - 9) * 1.1) % 2) ? 0 : 1 },
  { in: w3ell(5.6, 10.6, 3.6, 3), c: 2 },
  { in: w3ell(2.2, 11.2, 1.9, 1.7), c: 2 },
], R => { R(4, 5, 1, 3, 3); R(7, 5, 1, 3, 3); R(3, 5, 3, 1, 0); R(6, 5, 3, 1, 0); R(5, 10, 1, 3, 3); R(4, 14, 1, 2, 3); R(7, 14, 1, 2, 3); });
gridSprite('w3_tablet', ['.333333.', '30000003', '31222213', '30000003', '31221213', '30000003', '31212213', '.333333.']);
w3spr('w3_clam', 16, 16, [
  { in: w3ell(8, 10.6, 7.2, 4.6), c: (x, y) => (Math.floor(x) % 3 === 0) ? 2 : (y < 10 ? 1 : 2) },
], R => { R(1, 10, 14, 1, 3); R(6, 14, 4, 1, 3); });
w3spr('w3_clam_o', 16, 16, [
  { in: (x, y) => w3ell(8, 7, 7.2, 5)(x, y) && y < 8.4, c: (x) => (Math.floor(x) % 3 === 0) ? 2 : 1 },
  { in: (x, y) => w3ell(8, 12, 7.2, 3.4)(x, y), c: 2 },
  { in: w3box(2, 8.4, 14, 11), c: 3 },
  { in: w3ell(8, 10, 2.4, 2.2), c: 0 },
]);

// ---------- enemies ----------
const w3jellyL = squash => [
  { in: (x, y) => w3ell(8, 6.6 + squash, 6.4 + squash, 4.8 - squash)(x, y) && y < 8.6 + squash * 0.5, c: (x, y) => y < 4.6 ? 0 : 1 },
  { in: w3box(2, 8 + squash * 0.5, 13.8, 8.9 + squash * 0.5), c: 2 },
];
w3spr('w3_jelly', 16, 16, w3jellyL(0), R => { for (const [x, o] of [[4, 0], [7, 1], [10, 0], [12, 1]]) for (let y = 10; y < 16; y++) R(x + ((y + o) % 3 === 0 ? 1 : 0), y, 1, 1, 2); R(5, 4, 2, 1, 0); });
w3spr('w3_jelly2', 16, 16, w3jellyL(1), R => { for (const [x, o] of [[4, 1], [7, 0], [10, 1], [12, 0]]) for (let y = 11; y < 15; y++) R(x + ((y + o) % 3 === 0 ? -1 : 0), y, 1, 1, 2); R(5, 5, 2, 1, 0); });
w3spr('w3_urchin', 16, 16, [
  { in: (x, y) => { const d = Math.hypot(x - 8, y - 8.6), a = Math.atan2(y - 8.6, x - 8); return d < 7.8 && Math.abs(((a * 12 / 6.283) % 1 + 1) % 1 - 0.5) > 0.32; }, c: 3 },
  { in: w3ell(8, 8.6, 4.6, 4.6), c: (x, y) => (x + y < 14) ? 1 : 2 },
], R => { R(6, 8, 1, 2, 0); R(9, 8, 1, 2, 0); }, true);
w3spr('w3_puffer', 16, 16, [
  { in: w3tri(12, 9, 15.6, 6, 15.6, 12), c: 2 },
  { in: w3ell(7.6, 9, 5.4, 4.2), c: (x, y) => y > 10.4 ? 0 : 1 },
  { in: w3tri(6, 5.4, 8.5, 3, 10, 5.6), c: 2 },
], R => { R(4, 7, 2, 2, 0); R(4, 8, 1, 1, 3); R(2, 10, 2, 1, 3); });
w3spr('w3_puffer2', 16, 16, [
  { in: (x, y) => { const d = Math.hypot(x - 8, y - 8), a = Math.atan2(y - 8, x - 8); return d < 8 && d > 6 && Math.abs(((a * 10 / 6.283) % 1 + 1) % 1 - 0.5) > 0.3; }, c: 3 },
  { in: w3ell(8, 8, 6.4, 6.4), c: (x, y) => y > 10 ? 0 : 1 },
], R => { R(4, 5, 3, 3, 0); R(9, 5, 3, 3, 0); R(5, 6, 1, 1, 3); R(10, 6, 1, 1, 3); R(4, 4, 3, 1, 3); R(9, 4, 3, 1, 3); R(6, 11, 4, 1, 3); }, true);

// Captain Inkwell, the octopus sub pilot: helmeted and exposed
const w3tentacles = (y0) => ({ in: (x, y) => { if (y < y0) return false; for (let k = 0; k < 6; k++) { const bx = 5.5 + k * 4.2 + Math.sin((y - y0) * 0.6 + k * 1.3) * 1.8; if (Math.abs(x - bx) < 1.6 - (y - y0) * 0.06) return true; } return false; }, c: (x, y) => ((Math.floor(y) % 3 === 0) ? 1 : 2) });
w3spr('w3_ink_helm', 32, 32, [
  w3tentacles(21),
  { in: w3box(8, 18.5, 24, 22.5), c: 2 },
  { in: w3ell(16, 11, 10.5, 10), c: 2 },
  { in: w3ell(16, 11, 6.8, 6.4), c: 1 },
], R => {
  R(11, 7, 3, 1, 0); R(10, 8, 1, 2, 0);
  R(12, 11, 3, 3, 0); R(18, 11, 3, 3, 0); R(13, 12, 2, 2, 3); R(19, 12, 2, 2, 3);
  for (const [x, y] of [[7, 5], [24, 5], [5, 12], [26, 12], [8, 18], [23, 18]]) R(x, y, 2, 2, 0);
});
w3spr('w3_ink', 32, 32, [
  w3tentacles(20),
  { in: w3ell(16, 13, 10, 9), c: (x, y) => (x < 13 && y < 11) ? 1 : 2 },
  { in: w3box(8, 1, 24, 5.5), c: 3 }, { in: w3box(5, 5.5, 27, 7), c: 3 },
], R => { R(8, 3, 17, 1, 0); R(15, 2, 3, 2, 0); R(10, 11, 5, 5, 0); R(18, 11, 5, 5, 0); R(12, 13, 2, 2, 3); R(20, 13, 2, 2, 3); R(10, 10, 5, 1, 3); R(18, 10, 5, 1, 3); R(14, 18, 5, 1, 3); });
w3spr('w3_helmet', 24, 18, [
  { in: w3box(4, 13, 20, 17), c: 2 }, { in: w3ell(12, 9, 9, 8.4), c: 2 }, { in: w3ell(12, 9, 5.4, 5), c: 1 },
], R => { R(9, 6, 3, 1, 0); R(8, 7, 1, 2, 0); });
w3spr('w3_tentacle', 16, 32, [
  { in: (x, y) => { const cx = 8 + Math.sin(y / 5) * 1.5; return Math.abs(x - cx) < 4.8 - y / 14 || w3ell(8, 28, 5.5, 3.8)(x, y); }, c: (x, y) => (Math.floor(y) % 4 === 0 && x < 8) ? 1 : 2 },
]);

// ---------- big props ----------
w3spr('w3_gary', 32, 32, [
  { in: w3box(5, 25, 26, 31), c: 2 },
  { in: (x, y) => [[4, 10], [28, 10]].some(([cx, cy]) => w3ell(cx, cy, 4.2, 4)(x, y)) && !w3tri(0, 4, 4, 10, 8, 4)(x, y) && !w3tri(24, 4, 28, 10, 32, 4)(x, y), c: 1 },
  { in: (x, y) => w3box(7, 13, 9, 18)(x, y) || w3box(23, 13, 25, 18)(x, y), c: 2 },
  { in: w3ell(16, 18, 11, 6.6), c: (x, y) => y < 16 ? 1 : 2 },
  { in: (x, y) => w3box(12, 6, 13.5, 12)(x, y) || w3box(18.5, 6, 20, 12)(x, y), c: 2 },
  { in: (x, y) => w3ell(12.8, 5.6, 1.8, 1.8)(x, y) || w3ell(19.2, 5.6, 1.8, 1.8)(x, y), c: 0 },
], R => { R(10, 27, 12, 3, 0); R(12, 28, 8, 1, 2); R(13, 18, 6, 1, 3); for (let i = 0; i < 4; i++) { R(4 + i * 2, 21 + (i % 2), 2, 1, 3); R(22 + i * 2, 21 + (i % 2), 2, 1, 3); } });
// Snapsworth's snail-shell submarine, seen from outside (sits over the hull tiles of cd:1,2)
w3spr('w3_snailsub', 112, 44, [
  { in: w3box(78, 6, 81, 18), c: 3 }, { in: w3box(78, 5, 88, 8), c: 3 },
  { in: w3ell(30, 34, 28, 9), c: (x, y) => y > 37 ? 2 : 1 },
  { in: w3ell(60, 22, 26, 21), c: (x, y) => { const d = Math.hypot(x - 64, y - 22), a = Math.atan2(y - 22, x - 64); const r = (d + a * 3.4 + 40) % 7.2; return r < 1.4 ? 3 : (r < 3.6 ? 1 : 2); } },
  { in: w3ell(98, 30, 11, 8), c: 2 },
  { in: w3box(86, 34, 110, 42), c: 2 },
], R => {
  for (const [x, y] of [[46, 30], [60, 34], [74, 30]]) { R(x, y, 6, 6, 3); R(x + 1, y + 1, 4, 4, 0); }
  R(101, 27, 3, 3, 0); R(102, 28, 1, 1, 3); R(4, 32, 6, 2, 3); R(1, 30, 2, 6, 3);
  R(87, 4, 3, 2, 0);
});
gridSprite('i_hook', ['...33...', '..3003..', '...33...', '.333333.', '...32...', '3..32..3', '32.32.23', '.333333.']);
gridSprite('i_pearl', ['........', '..333...', '.30013..', '3000013.', '3000113.', '3011113.', '.31113..', '..333...']);
gridSprite('i_salt', ['..333...', '.30303..', '.33333..', '.30003..', '.32223..', '.32223..', '.30003..', '.33333..']);
gridSprite('i_tart', ['........', '........', '.333333.', '30212103', '31111113', '32222223', '.322223.', '..3333..']);
gridSprite('i_can', ['..333...', '.30003..', '.32223..', '.32023..', '.32223..', '.32023..', '.32223..', '..333...']);
gridSprite('i_cond', ['...33...', '...33...', '..3003..', '.300003.', '.311113.', '.311113.', '.300003.', '..3333..']);
gridSprite('i_bottle', ['.....33.', '....303.', '...3003.', '..3013..', '.3013...', '3013....', '303.....', '33......']);
gridSprite('i_bigkey3', ['.33333..', '3000003.', '303.303.', '3000003.', '.33033..', '..303...', '..30333.', '..3333..']);

// ---------- tiles ----------
const W3T = {
  floor: 'а', grass: 'б', coral: 'в', fan: 'г', kelp: 'д', rock: 'е', abyss: 'ж', cu: 'з', cd: 'и', cl: 'й', cr: 'к', pad: 'л',
  van: 'м', sign: 'н', hatch: 'о', hull: 'п', shell: 'р', dark: 'с', counter: 'т', vent: 'у', geyser: 'ф', bubbles: 'х', statue: 'ц',
  grate: 'ч', wall: 'ш', port: 'щ', crate: 'ъ', lock: 'ы', big: 'ь', plate: 'э', gate: 'ю', bars: 'я', void: 'ё',
};
function w3floor(g) { dots(g, 0, 1, 13, 6); rect(g, 2, 11, 4, 1, 1); rect(g, 9, 4, 3, 1, 1); }
function w3grate(g) { rect(g, 0, 0, 16, 16, 1); for (let i = 0; i < 16; i += 4) { rect(g, i, 0, 1, 16, 2); rect(g, 0, i, 16, 1, 2); } rect(g, 2, 2, 1, 1, 0); rect(g, 10, 6, 1, 1, 0); rect(g, 6, 13, 1, 1, 0); }
function w3blob(g, circles, fill, hi) {
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const px = x + 0.5, py = y + 0.5; let inn = false, edge = false, h = false;
    for (const [cx, cy, r] of circles) { const d = Math.hypot(px - cx, py - cy); if (d <= r - 1) { inn = true; if (hi !== undefined && Math.hypot(px - cx + r * 0.35, py - cy + r * 0.35) < r * 0.42) h = true; } else if (d <= r) edge = true; }
    if (inn) rect(g, x, y, 1, 1, h ? hi : fill); else if (edge) rect(g, x, y, 1, 1, 3);
  }
}
function w3chev(g, dir, o) {
  for (const [bx, by] of [[2, 3], [10, 11]]) {
    for (const [dx, dy] of [[0, -2], [1, -1], [2, 0], [1, 1], [0, 2]]) {
      let x = (bx + o + dx) % 16, y = by + dy;
      if (dir === 'l') x = 15 - x;
      if (dir === 'u' || dir === 'd') { const t = x; x = y; y = dir === 'd' ? t : 15 - t; }
      rect(g, x, y, 1, 1, 0);
      if (dir === 'r') rect(g, (x + 15) % 16, y, 1, 1, 0); else if (dir === 'l') rect(g, (x + 1) % 16, y, 1, 1, 0); else if (dir === 'd') rect(g, x, (y + 15) % 16, 1, 1, 0); else rect(g, x, (y + 1) % 16, 1, 1, 0);
    }
  }
}
T(W3T.floor, 0, w3floor);
T(W3T.grass, 0, g => { w3floor(g); for (const [x, y] of [[3, 12], [10, 7], [12, 14], [6, 5]]) { rect(g, x, y - 4, 1, 5, 2); rect(g, x + 1, y - 6, 1, 4, 2); rect(g, x - 1, y - 2, 1, 2, 2); } });
T(W3T.coral, 1, g => { w3floor(g); rect(g, 7, 10, 2, 6, 3); w3blob(g, [[4.5, 5, 3.2], [11.5, 4.5, 3.2], [8, 9.5, 3.8], [4.5, 12, 3], [12, 12, 3]], 2, 1); for (const [x, y] of [[4, 4], [11, 4], [8, 9], [12, 12], [5, 12]]) rect(g, x, y, 1, 1, 0); });
T(W3T.fan, 1, g => {
  w3floor(g);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const px = x + 0.5, py = y + 0.5, d = Math.hypot(px - 8, py - 14.5), a = Math.atan2(py - 14.5, px - 8);
    if (py > 14.6) continue;
    if (d < 7.4) rect(g, x, y, 1, 1, (Math.floor(a * 5) % 2 === 0 || Math.floor(d) % 3 === 0) ? 2 : 1);
    else if (d < 8.4) rect(g, x, y, 1, 1, 3);
  }
  rect(g, 7, 12, 2, 4, 3);
});
T(W3T.kelp, 1, g => {
  w3floor(g);
  for (const [bx, ph] of [[3, 0], [8, 2], [12.5, 1]]) for (let y = 0; y < 16; y++) {
    const x = Math.round(bx + Math.sin((y + ph * 3) / 2.6) * 1.3);
    rect(g, x - 1, y, 1, 1, 3); rect(g, x, y, 2, 1, 2); rect(g, x + 2, y, 1, 1, 3);
    if (y % 5 === ph) rect(g, x + 2, y, 2, 1, 1);
  }
}, { cut: true, cutTo: W3T.floor });
T(W3T.rock, 1, g => { w3floor(g); w3blob(g, [[8, 9.5, 7.2], [5, 7, 4]], 2, 1); rect(g, 9, 6, 3, 1, 1); rect(g, 4, 12, 2, 1, 3); });
T(W3T.abyss, 1, (g, f) => {
  rect(g, 0, 0, 16, 16, 3);
  for (const [x, y] of [[3, 4], [11, 9], [7, 13], [13, 2], [1, 10]]) rect(g, x, (y + f * 3) % 16, 1, 1, 2);
  rect(g, (9 + f * 2) % 16, 6, 1, 1, 1);
}, { water: true, hookOver: true });
for (const [ch, dir, v] of [[W3T.cu, 'u', [0, -1]], [W3T.cd, 'd', [0, 1]], [W3T.cl, 'l', [-1, 0]], [W3T.cr, 'r', [1, 0]]])
  T(ch, 0, (g, f) => { rect(g, 0, 0, 16, 16, 1); dots(g, 1, 2, 21, 5); w3chev(g, dir, (f % 2) * 4); }, { water: true, cur: v });
T(W3T.pad, 0, g => { w3floor(g); w3blob(g, [[8, 8.6, 7]], 1, 0); for (let a = 0; a < 6.28; a += 0.2) rect(g, Math.round(8 + Math.cos(a) * 3.2 - 0.5), Math.round(8.4 + Math.sin(a) * 3.2 - 0.5), 1, 1, 3); rect(g, 7, 4, 2, 2, 2); }, { post: true });
T(W3T.van, 1, w3floor);
T(W3T.statue, 1, w3floor);
T(W3T.sign, 1, g => { w3floor(g); rect(g, 3, 2, 10, 12, 3); rect(g, 4, 3, 8, 10, 1); rect(g, 5, 5, 6, 1, 2); rect(g, 5, 7, 5, 1, 2); rect(g, 5, 9, 6, 1, 2); rect(g, 2, 13, 12, 2, 3); });
T(W3T.hull, 1, g => { rect(g, 0, 0, 16, 16, 2); dots(g, 2, 3, 4, 6); });
T(W3T.hatch, 0, g => { w3floor(g); rect(g, 3, 0, 10, 16, 3); rect(g, 4, 0, 8, 15, 2); rect(g, 5, 2, 6, 13, 3); rect(g, 7, 8, 2, 1, 0); });
T(W3T.shell, 1, g => { rect(g, 0, 0, 16, 16, 1); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const yy = y % 6, xx = (x + (Math.floor(y / 6) % 2) * 4) % 8; if (Math.hypot(xx - 4, yy - 0) > 4.6 && Math.hypot(xx - 4, yy) < 5.6) rect(g, x, y, 1, 1, 2); } rect(g, 0, 15, 16, 1, 3); rect(g, 3, 2, 1, 1, 0); rect(g, 11, 8, 1, 1, 0); });
T(W3T.dark, 1, g => { rect(g, 0, 0, 16, 16, 3); rect(g, 0, 0, 16, 2, 2); });
T(W3T.counter, 1, g => { rect(g, 0, 0, 16, 16, 3); rect(g, 0, 2, 16, 5, 0); rect(g, 0, 8, 16, 7, 2); for (let x = 2; x < 16; x += 5) rect(g, x, 9, 1, 5, 1); });
T(W3T.vent, 1, (g, f) => { w3floor(g); w3blob(g, [[8, 10.5, 6.4], [8, 6, 4]], 2); rect(g, 5, 4, 6, 3, 3); rect(g, 6, 5, 4, 1, f % 2 ? 0 : 1); rect(g, 7, 6 - f, 2, 1, 0); }, { water: true });
T(W3T.geyser, 1, (g, f) => {
  w3floor(g);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5 - 8, y + 0.5 - 9); if (d < 4.6) rect(g, x, y, 1, 1, 1); else if (d < 7) rect(g, x, y, 1, 1, 2); else if (d < 7.8) rect(g, x, y, 1, 1, 3); }
  rect(g, 6, 7 + f, 2, 2, 0); rect(g, 9, 9 - f, 2, 2, 0);
}, { water: true });
T(W3T.bubbles, 0, (g, f) => { w3floor(g); for (const [x, y, r] of [[4, 10, 1.6], [10, 5, 1.2], [12, 12, 1]]) { const yy = (y - f * 3 + 16) % 16; for (let a = 0; a < 6.28; a += 0.5) rect(g, Math.round(x + Math.cos(a) * r), Math.round(yy + Math.sin(a) * r), 1, 1, 0); } }, { water: true });
// submarine interior
T(W3T.grate, 0, w3grate);
T(W3T.wall, 1, g => { rect(g, 0, 0, 16, 16, 2); rect(g, 0, 7, 16, 1, 3); rect(g, 7, 0, 1, 7, 3); rect(g, 15, 8, 1, 8, 3); for (const [x, y] of [[2, 2], [12, 2], [4, 11], [10, 11]]) rect(g, x, y, 1, 1, 1); rect(g, 0, 15, 16, 1, 3); });
T(W3T.port, 1, g => { TILEDEF[W3T.wall].fn(g); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5 - 8, y + 0.5 - 8); if (d < 4) rect(g, x, y, 1, 1, 0); else if (d < 5.6) rect(g, x, y, 1, 1, 1); else if (d < 6.4) rect(g, x, y, 1, 1, 3); } rect(g, 6, 6, 2, 1, 1); });
T(W3T.crate, 1, g => { w3grate(g); rect(g, 1, 1, 14, 14, 3); rect(g, 2, 2, 12, 12, 2); rect(g, 2, 7, 12, 2, 1); rect(g, 7, 2, 2, 12, 1); rect(g, 4, 4, 1, 1, 0); rect(g, 11, 11, 1, 1, 0); });
T(W3T.lock, 1, g => { TILEDEF[W3T.wall].fn(g); rect(g, 3, 2, 10, 12, 3); rect(g, 4, 3, 8, 10, 0); rect(g, 7, 5, 2, 3, 3); rect(g, 6, 8, 4, 3, 3); }, { lock: 'key' });
T(W3T.big, 1, g => { TILEDEF[W3T.wall].fn(g); rect(g, 1, 1, 14, 14, 3); rect(g, 2, 2, 12, 12, 0); rect(g, 4, 4, 8, 8, 3); rect(g, 6, 5, 4, 3, 0); rect(g, 7, 8, 2, 3, 0); }, { lock: 'bigkey' });
T(W3T.plate, 0, g => { w3grate(g); rect(g, 2, 2, 12, 12, 3); rect(g, 3, 3, 10, 10, 2); rect(g, 5, 5, 6, 6, 0); rect(g, 6, 6, 4, 4, 1); });
T(W3T.gate, 1, g => { w3grate(g); for (let x = 1; x < 16; x += 4) { rect(g, x, 0, 2, 16, 3); rect(g, x, 0, 1, 16, 2); } rect(g, 0, 6, 16, 2, 3); });
T(W3T.bars, 1, g => { TILEDEF[W3T.gate].fn(g); });
T(W3T.void, 1, g => rect(g, 0, 0, 16, 16, 3));
Object.assign(TILE_PAL, {
  [W3T.floor]: W3C.floor, [W3T.grass]: ['#c4e4ea', '#94c8d4', '#3ca060', '#144c2c'],
  [W3T.coral]: ['#c4e4ea', '#fca8b8', '#e45478', '#561830'], [W3T.fan]: ['#c4e4ea', '#cca4f4', '#8454c4', '#2c164c'],
  [W3T.kelp]: ['#c4e4ea', '#a4dc64', '#3c9c44', '#103c1c'], [W3T.rock]: ['#c4e4ea', '#acbccc', '#687890', '#1e2636'],
  [W3T.abyss]: ['#4c8ccc', '#2c64b0', '#16387c', '#06142e'],
  [W3T.cu]: ['#ffffff', '#a4d4e0', '#8cc0b8', '#1e4a58'], [W3T.cd]: ['#ffffff', '#a4d4e0', '#8cc0b8', '#1e4a58'],
  [W3T.cl]: ['#ffffff', '#a4d4e0', '#8cc0b8', '#1e4a58'], [W3T.cr]: ['#ffffff', '#a4d4e0', '#8cc0b8', '#1e4a58'],
  [W3T.pad]: ['#c4e4ea', '#c8c0a4', '#e0a838', '#3a3020'], [W3T.van]: W3C.floor, [W3T.statue]: W3C.floor,
  [W3T.sign]: ['#c4e4ea', '#ccccd4', '#7c8494', '#2c3040'], [W3T.hull]: ['#c4e4ea', '#c08860', '#7c4c2c', '#2c140c'],
  [W3T.hatch]: ['#f8e070', '#a06c3c', '#5a3418', '#1a0c04'],
  [W3T.shell]: ['#fff6f2', '#fcd8d0', '#e894a8', '#603040'], [W3T.dark]: ['#f8e8e0', '#b08890', '#604050', '#201018'],
  [W3T.counter]: P.wood, [W3T.vent]: ['#fcf4a0', '#f89040', '#5c6474', '#1c2028'],
  [W3T.geyser]: ['#ffffff', '#b8e4f8', '#6c8494', '#1e2a38'], [W3T.bubbles]: ['#ffffff', '#94c8d4', '#6eaaa6', '#1e4a58'],
  [W3T.grate]: W3C.plank, [W3T.wall]: W3C.hullw, [W3T.port]: ['#b8ecfc', '#e8b848', '#465462', '#141c26'],
  [W3T.crate]: ['#f8e070', '#c88c48', '#7c4c24', '#24140c'], [W3T.lock]: W3C.hullw, [W3T.big]: W3C.hullw,
  [W3T.plate]: ['#e8e080', '#c0c4cc', '#6c7478', '#202c34'], [W3T.gate]: ['#d8dcc8', '#a8b0a0', '#505864', '#101820'],
  [W3T.bars]: ['#d8dcc8', '#a8b0a0', '#505864', '#101820'], [W3T.void]: ['#000', '#000', '#000', '#06080c'],
});

// ---------- maps (ASCII, translated to the tile chars above) ----------
const W3LEG_OW = { '.': W3T.floor, ',': W3T.grass, C: W3T.coral, F: W3T.fan, K: W3T.kelp, R: W3T.rock, A: W3T.abyss, '^': W3T.cu, v: W3T.cd, '<': W3T.cl, '>': W3T.cr,
  o: W3T.pad, V: W3T.van, S: W3T.sign, E: W3T.hatch, h: W3T.hull, H: W3T.shell, d: W3T.dark, Q: W3T.counter, N: W3T.vent, Y: W3T.geyser, b: W3T.bubbles, g: W3T.statue };
const W3LEG_SUB = { _: W3T.grate, '#': W3T.wall, f: W3T.port, O: W3T.crate, k: W3T.lock, Z: W3T.big, p: W3T.plate, i: W3T.gate, I: W3T.bars, A: W3T.abyss, o: W3T.pad, X: W3T.void };
const w3rows = (leg, rows) => rows.map(r => r.split('').map(c => { if (!leg[c]) throw new Error('W3 map char ' + c); return leg[c]; }).join(''));
MAPS.cd = { name: 'CORAL DEEP', cols: 4, rows: 3, music: 'w3coral', rows_: w3rows(W3LEG_OW, [
  // (0,0) kelp forest  (1,0) van-sub camp (2,0) bubble bay   (3,0) splash lagoon
  'RRRRRRRRRR' + 'RRRRRRRRRR' + 'RRRRRRRRRR' + 'RRRRRRRRRR',
  'RK.KK.K.KK' + 'R,......,R' + 'RHHHH.HHHH' + 'R....AAAAR',
  'RK.K..K...' + '....VVV...' + '.HddH.HddH' + 'R.,..AAAAR',
  'R..KK.K...' + '....VVV...' + '.HQQH.HQQN' + 'R....AAAAR',
  'RK....KK..' + '.,........' + '..........' + '.......,.R',
  'RKK.K.....' + '..S.....,.' + '.,..S...,.' + '..,......R',
  'R.K.KK.K.R' + 'R.........' + '..........' + '.........R',
  'RRRR..RRRR' + 'CC.......C' + 'CC...CCCCC' + 'CCC.....CR',
  // (0,1) clam garden  (1,1) reef         (2,1) trench       (3,1) current canyon
  'RRRR..RRRR' + 'CC.......C' + 'CC...CCCCC' + 'CCC.....CC',
  'R,..,...,R' + 'C...,..F.C' + 'C,...AAA.C' + 'C.......KC',
  'R.C....C.R' + 'F.C......F' + 'C....AAA.C' + 'C>>>>>>>>C',
  'R...,.....' + '..........' + '....oAoAoC' + 'C>>>>>>>>C',
  'R.F.......' + '....,...C.' + '.....AAA.C' + 'C........C',
  'R.....,..R' + 'C.F......C' + 'C..,.AAA.C' + 'C.K..,...C',
  'R,.C..F..R' + 'C...^^..FC' + 'C....AAA.C' + 'CK......,C',
  'RRRRRRRRRR' + 'CCCC^^CCCC' + 'CC..CAAACC' + 'CCCC..CCCC',
  // (0,2) gary reef    (1,2) sub dock     (2,2) angler grotto (3,2) deep gate
  'RRRRRRRRRR' + 'CCCC^^CCCC' + 'CC..CCCCCC' + 'CCCC..CCCC',
  'R,..gg..,R' + 'R...^^...R' + 'R........R' + 'R........R',
  'R...gg...R' + 'R.hhhhhh.R' + 'R.RR..RR.R' + 'R...YY...R',
  'R..S......' + '..hhhEhh.R' + 'R........R' + 'R...YY...R',
  'R.........' + '.........R' + 'R..,...,.R' + 'R........R',
  'R,.....,.R' + 'R.,....,.R' + 'R.R....R.R' + 'R.,....,.R',
  'R..,....,R' + 'R...,....R' + 'R........R' + 'R.....,..R',
  'RRRRRRRRRR' + 'RRRRRRRRRR' + 'RRRRRRRRRR' + 'RRRRRRRRRR',
]) };
MAPS.cdx = { name: 'THE SNAIL SUB', cols: 3, rows: 3, music: 'w3sub', dungeon: true, rows_: w3rows(W3LEG_SUB, [
  // (0,0) chart room    (1,0) bridge (boss)  (2,0) brig
  '##########' + '###f##f###' + '##########',
  '#________#' + '#________#' + '#__#__#__#',
  '#_OO_____#' + '#________#' + '#II#__#II#',
  '#____AAA_#' + '#________#' + '#________#',
  '#____AoA_#' + '#________#' + '#________#',
  '#____AAA_#' + '#________#' + '#_O____O_#',
  '#_____o__#' + '#________#' + '#________#',
  '####__####' + '####__####' + '####__####',
  // (0,1) snip's bunk   (1,1) flooded mess   (2,1) armory
  '####__####' + '####ZZ####' + '####__####',
  '#________#' + '#__A_____#' + '#O______O#',
  '#_O____O_#' + '#__A__O__#' + '#________#',
  '#_________' + '__oAo____#' + '#________#',
  '#_________' + '___A_____#' + '#________#',
  '#_O____O_#' + '#__A__O__#' + '#O______O#',
  '#________#' + '#__A_____#' + '#________#',
  '##########' + '####__####' + '####ii####',
  // (0,2) galley        (1,2) airlock        (2,2) ballast hold
  '##########' + '####kk####' + '####__####',
  '#_O____O_#' + '#________#' + '#________#',
  '#________#' + '#_O____O_#' + '#________#',
  '#__p______' + '__________' + '_________#',
  '#_________' + '__________' + '_________#',
  '#________#' + '#_O____O_#' + '#________#',
  '#_O____O_#' + '#________#' + '#________#',
  '##########' + '####__####' + '##########',
]) };
Object.assign(ROOMNAMES, {
  'cdx:1,2': 'AIRLOCK', 'cdx:0,2': 'GALLEY', 'cdx:2,2': 'BALLAST HOLD', 'cdx:1,1': 'FLOODED MESS', 'cdx:0,1': 'SNIP\'S BUNK',
  'cdx:2,1': 'ARMORY', 'cdx:0,0': 'CHART ROOM', 'cdx:2,0': 'THE BRIG', 'cdx:1,0': 'THE BRIDGE',
});
const W3NAMES = { 'cd:0,0': 'KELP FOREST', 'cd:1,0': 'VAN-SUB CAMP', 'cd:2,0': 'BUBBLE BAY', 'cd:3,0': 'SPLASH LAGOON', 'cd:0,1': 'CLAM GARDEN',
  'cd:1,1': 'RAINBOW REEF', 'cd:2,1': 'THE TRENCH', 'cd:3,1': 'CURRENT CANYON', 'cd:0,2': 'GARY MEMORIAL REEF', 'cd:1,2': 'SUB DOCK',
  'cd:2,2': 'ANGLER GROTTO', 'cd:3,2': 'THE DEEP GATE' };

// ---------- photos ----------
const W3P = PHOTOS.length;
PHOTOS.push(
  ['PHOTO: "SNORKEL FACE"', 'Jonathan in a fogged-up fishbowl helmet, chest hair floating like a kelp forest. A small fish has clearly moved in.'],
  ['PHOTO: "NOT HAVING FUN"', 'Jackson riding Splash, trying VERY hard to look bored. He is grinning so hard.'],
  ['PHOTO: "WANTED"', 'A crab-drawn poster: "WANTED: THE CRAB-LEG EATER. REWARD: ONE (1) SHINY." The sketch is mostly chest hair.'],
);

// ---------- spawns ----------
Object.assign(SPAWNS, {
  'cd:0,0': [{ t: 'w3_jelly', x: 4, y: 4 }, { t: 'w3_jelly', x: 7, y: 2 }, { t: 'item', item: 'w3pearl', x: 8, y: 1, flag: 'w3_pearl0' },
    { t: 'item', item: 'photo', photo: W3P, x: 1, y: 6, flag: 'w3_photo0' }],
  'cd:1,0': [{ t: 'npc', id: 'w3_sam', sprite: 'sam', x: 2, y: 3, cond: s => !!SPR.sam }, { t: 'npc', id: 'w3_brooks', sprite: 'brooks', x: 7.5, y: 4.5 }],
  'cd:2,0': [{ t: 'npc', id: 'w3_shop', sprite: 'w3_seahorse', x: 2.5, y: 2, behind: true }, { t: 'npc', id: 'w3_crumbs', sprite: 'w3_crumbs', x: 7.5, y: 2, behind: true },
    { t: 'npc', id: 'w3_shelby', sprite: 'w3_turtle', x: 6, y: 5, wander: true }, { t: 'npc', id: 'w3_gill', sprite: 'w3_fish', x: 2, y: 6, wander: true }],
  'cd:3,0': [{ t: 'npc', id: 'w3_jackson', sprite: 'w3_jackson', x: 3, y: 5, cond: s => !s.flags.w3_boss }, { t: 'npc', id: 'w3_splash', sprite: 'w3_splash', x: 6, y: 3, cond: s => !s.flags.w3_boss },
    { t: 'item', item: 'photo', photo: W3P + 1, x: 1, y: 6, flag: 'w3_photo1', cond: s => s.flags.w3_splash }],
  'cd:0,1': [{ t: 'npc', id: 'w3_clamantha', sprite: 'w3_clamantha', x: 4.5, y: 3 }, { t: 'w3_urchin', x: 6, y: 5 }, { t: 'w3_urchin', x: 2, y: 1 }],
  'cd:1,1': [{ t: 'pincher', x: 3, y: 2 }, { t: 'pincher', x: 6, y: 4 }, { t: 'w3_puffer', x: 6, y: 2 }],
  'cd:2,1': [{ t: 'w3_jelly', x: 2, y: 5 }, { t: 'item', item: 'shell', x: 8, y: 5, flag: 'w3_hs_trench' }, { t: 'item', item: 'w3pearl', x: 8, y: 1, flag: 'w3_pearl1' }],
  'cd:3,1': [{ t: 'w3_puffer', x: 3, y: 5 }, { t: 'w3_puffer', x: 6, y: 4 }, { t: 'w3_urchin', x: 7, y: 6 }, { t: 'item', item: 'w3pearl', x: 4, y: 2, flag: 'w3_pearl2' }],
  'cd:0,2': [{ t: 'pincher', x: 2, y: 5 }, { t: 'pincher', x: 7, y: 5 }, { t: 'item', item: 'photo', photo: W3P + 2, x: 7, y: 2, flag: 'w3_photo2' }],
  'cd:1,2': [{ t: 'pincher', x: 2, y: 5 }, { t: 'w3_jelly', x: 7, y: 5 }],
  'cd:2,2': [{ t: 'npc', id: 'w3_lumen', sprite: 'w3_angler', x: 5, y: 3 }, { t: 'npc', id: 'w3_shelldon', sprite: 'w3_hermit', x: 7, y: 6 },
    { t: 'item', item: 'w3pearl', x: 8, y: 1, flag: 'w3_pearl3' }, { t: 'w3_urchin', x: 3, y: 4 }],
  'cd:3,2': [{ t: 'item', item: 'w3pearl', x: 1, y: 6, flag: 'w3_pearl4' }, { t: 'w3_jelly', x: 7, y: 5, cond: s => !s.flags.w3_boss },
    { t: 'npc', id: 'w3_jackson', sprite: 'w3_jackson', x: 2, y: 4, cond: s => s.flags.w3_boss }, { t: 'npc', id: 'w3_splash', sprite: 'w3_splash', x: 6.5, y: 4.5, cond: s => s.flags.w3_boss }],
  // the snail sub
  'cdx:1,2': [{ t: 'pincher', x: 3, y: 1 }, { t: 'pincher', x: 6, y: 6 }],
  'cdx:0,2': [{ t: 'block', x: 5, y: 5, cond: s => !s.flags.w3_plate }, { t: 'block', x: 3, y: 3, cond: s => s.flags.w3_plate, fixed: true },
    { t: 'chest', x: 5, y: 2, item: 'key', flag: 'w3_c_key', cond: 'w3plate' }, { t: 'w3_jelly', x: 7, y: 2 }, { t: 'pincher', x: 2, y: 5 }],
  'cdx:2,2': [{ t: 'npc', id: 'w3_tablet', sprite: 'w3_tablet', x: 2.5, y: 1, small: true }],
  'cdx:2,1': [{ t: 'chest', x: 4.5, y: 3.5, item: 'w3hook', flag: 'w3_c_hook', cond: 'clear' }, { t: 'pincher', x: 2, y: 2 }, { t: 'pincher', x: 7, y: 5 },
    { t: 'tosser', x: 5, y: 1 }, { t: 'w3_puffer', x: 2, y: 5 }],
  'cdx:1,1': [{ t: 'pincher', x: 7, y: 4 }, { t: 'w3_jelly', x: 5, y: 5 }],
  'cdx:0,1': [{ t: 'w3_snip', x: 4.5, y: 2, cond: s => !s.flags.w3_snip }, { t: 'chest', x: 4.5, y: 3, item: 'w3bigkey', flag: 'w3_c_bigkey', cond: s => s.flags.w3_snip }],
  'cdx:0,0': [{ t: 'item', item: 'shell', x: 6, y: 4, flag: 'w3_hs_chart' }, { t: 'tosser', x: 2, y: 5 }, { t: 'w3_jelly', x: 2, y: 1 }],
  'cdx:2,0': [{ t: 'item', item: 'w3note', x: 4.5, y: 1, flag: 'w3_note' }, { t: 'pincher', x: 2, y: 4 }, { t: 'pincher', x: 7, y: 4 }],
  'cdx:1,0': [{ t: 'w3_inkwell', x: 3.5, y: 1, cond: s => !s.flags.w3_boss }],
});
// clams in the ballast hold: [x, y, bubbles]
const W3CLAMS = [[2, 2, 3], [7, 2, 1], [2, 5, 4], [7, 5, 2]];

const W3SIGNS = {
  'cd:1,0:2,5': ['THE VAN-SUB. Rest here to heal and save.\n(Parking: 2 hours. Tide: permanent.)'],
  'cd:2,0:4,5': ['BUBBLE BAY\nSunken Sundries (west)\nCrumbs\' Vent Bakery (east)\nDolphins: far east'],
  'cd:0,2:3,3': ['THE GARY MEMORIAL REEF\n"Here lies GARY. Beloved cousin. Delicious, allegedly."',
    '"Taken before his time by THE CRAB-LEG EATER." Someone has drawn a very hairy stick figure underneath.'],
};

// "Which line comes next?" arguments, for wrong clam orders in the ballast hold
const W3ANTHEM_FIGHTS = [
  ['MOLLY: It\'s TWO for the CLAW. You hit the one for Gary.', 'JONATHAN: In my defense, Gary is the most memorable part.'],
  ['JONATHAN: I counted the bubbles. Twice. In binary.', 'MOLLY: Count them in English.'],
  ['MOLLY: Let me read it again. Slowly. Like I read to the boys.', 'JONATHAN: Do the voices.', 'MOLLY: ...ONE for the KING...', 'JONATHAN: Better.'],
  ['JONATHAN: Crabs walk sideways. Maybe the anthem goes sideways too.', 'MOLLY: That is not how songs work.', 'JONATHAN: That\'s not how CRABS work either, and yet.'],
  ['MOLLY: Start at one. Go up. Like a clock.', 'JONATHAN: Clockwise?', 'MOLLY: Don\'t.'],
];
