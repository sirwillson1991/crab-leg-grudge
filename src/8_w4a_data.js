// ===== WORLD 4: GULLSPIRE (sky) — data: sprites, tiles, maps, spawns, dialogue =====
// Map ids: gs (Gullspire skies overworld 4x3), gsx (Gullspire Tower dungeon 3x3). Tile chars: Greek letters only.
// Flags are prefixed w4_. Everything shared lives on the W4 object.
const W4 = { P0: 0, wind: null, streaks: [], umb: false };
(function () {
  // ---------- helpers: multi-color sprites (full color in COLOR/REMASTERED, 4-green in CLASSIC) ----------
  const K = [3, '#2b1d2a'], W_ = [0, '#ffffff'], SK = [1, '#f8c8a0'], SKs = [2, '#dc9c78'], EY = [3, '#1c1c28'];
  function col(d) { return COLOR_MODE ? d[1] : GREEN[d[0]]; }
  W4.col = col;
  function msprite(name, rows, cmap) {
    const h = rows.length, w = Math.max(...rows.map(r => r.length));
    procSprite(name, w, h, g => {
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const ch = rows[y][x]; if (!ch || ch === '.') continue;
        const d = cmap[ch]; if (!d) continue;
        g.fillStyle = col(d); g.fillRect(x, y, 1, 1);
      }
    });
  }
  function overlay(base, top) { return base.map((r, y) => { const t = top[y]; if (!t) return r; let o = ''; for (let x = 0; x < r.length; x++) o += (t[x] && t[x] !== '.') ? t[x] : r[x]; return o; }); }
  // painter for big procedural sprites
  function painter(g) {
    const px = (x, y, w, h, d) => { g.fillStyle = col(d); g.fillRect(x | 0, y | 0, w, h); };
    const oval = (cx, cy, rx, ry, d) => { g.fillStyle = col(d); for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx + 0.3) + (y * y) / (ry * ry + 0.3) <= 1) g.fillRect(Math.round(cx + x), Math.round(cy + y), 1, 1); };
    return { px, oval };
  }
  W4.painter = painter;

  // ---------- characters ----------
  msprite('w4_calvin', [
    '....C..CC..C....',
    '....CCCCCCCC....',
    '....ccRccRcc....',
    '...KHHHHHHHHK...',
    '...KHSSSSSSHK...',
    '...KSSESSESSK...',
    '...KSrSSSSrSK...',
    '...KSSSKKSSSK...',
    '....KSSSSSSK....',
    '...KKYYYYYYKK...',
    '..KSYYYYYYYYSK..',
    '..KSYYYYYYYYSK..',
    '...KyyyyyyyyK...',
    '...KBBBBBBBBK...',
    '....KSK..KSK....',
    '....KKK..KKK....'], { K, S: SK, E: EY, r: [1, '#f4a39a'], H: [2, '#a8652f'], C: [1, '#ffd84a'], c: [2, '#e09b00'], R: [3, '#e2364b'], Y: [0, '#ffd23f'], y: [1, '#e0a800'], B: [2, '#4a6fb5'] });
  msprite('w4_puff', [
    '................',
    '.....KKKKKK.....',
    '....KbbbbbbK....',
    '...KGGbbbbGGK...',
    '...KSSSSSSSSK...',
    '...KSSESSESSK...',
    '...KSSSSSSSSK...',
    '..KWWWWSSWWWWK..',
    '...KWWKSSKWWK...',
    '....KSSSSSSK....',
    '...KJJJRRJJJK...',
    '..KJJJJRRJJJJK..',
    '..KSJJJJJJJJSK..',
    '...KJJJJJJJJK...',
    '...KPPPKKPPPK...',
    '...KKKK..KKKK...'], { K, S: SK, E: EY, W: [0, '#f4f4f4'], b: [2, '#8a5a2b'], G: [1, '#7fd3ff'], J: [2, '#2f5aa8'], R: [1, '#e2364b'], P: [2, '#6b5a40'] });
  msprite('w4_nimbus', [
    '..W..WW..WW..W..',
    '..WWWWWWWWWWWW..',
    '.WWWKKKKKKKKWWW.',
    '..WKSSSSSSSSKW..',
    '...KGGSSSSGGK...',
    '...KSSSSSSSSK...',
    '...KSSSKKSSSK...',
    '....KSSSSSSK....',
    '...KWWWTTWWWK...',
    '..KWWWWTTWWWWK..',
    '..KSWWWTTWWWSK..',
    '...KWWWWWWWWK...',
    '...KWWWWWWWWK...',
    '...KWWWKKWWWK...',
    '....KPPK.KPPK...',
    '....KKKK.KKKK...'], { K, S: SK, W: [0, '#f6f8ff'], G: [1, '#9be3ff'], T: [2, '#e24b8a'], P: [2, '#3a3f5c'] });
  // standing gull NPC + accessory variants
  const GULL = [
    '................',
    '......KKKK......',
    '.....KWWWWK.....',
    '....KWWWWWWK....',
    '....KWEWWEWK....',
    '....KWWYYWWK....',
    '.....KWYYWK.....',
    '....KWWyyWWK....',
    '...KGWWWWWWGK...',
    '..KGGWWWWWWGGK..',
    '..KGGWWWWWWGGK..',
    '..KGgWWWWWWgGK..',
    '...KGWWWWWWGK...',
    '....KWWWWWWK....',
    '.....OK..KO.....',
    '....OOO..OOO....'];
  const GM = { K: [3, '#3b3b52'], W: [0, '#fbfbff'], E: EY, Y: [1, '#ffc93c'], y: [2, '#e2364b'], G: [1, '#b8c0d8'], g: [2, '#8a93b0'], O: [2, '#ff9a3c'] };
  const gullVar = (name, top, extra) => msprite(name, overlay(GULL, top), Object.assign({}, GM, extra || {}));
  gullVar('w4_gull', []);
  gullVar('w4_g_merchant', ['.....mmmmmm.....', '....mMMMMMMm....', '...mmmmmmmmmmm..'], { m: [3, '#1f6b3a'], M: [1, '#3fbf6a'] });
  gullVar('w4_g_chef', ['....KCCCCCCK....', '....KCCCCCCK....', '.....KccccK.....'], { C: [0, '#fffdf2'], c: [1, '#e8dcc0'] });
  gullVar('w4_g_guard', ['......KKKK......', '.....KTTTTK.....', '....KTtTTtTK....', '....KTTTTTTK....'], { T: [1, '#a9b6cc'], t: [2, '#e2364b'] });
  gullVar('w4_g_fortune', ['......PPPP......', '.....PPPPPP.....', '....PPdPPdPP....', '...PP......PP...'], { P: [2, '#8a3fc2'], d: [1, '#ffd84a'] });
  gullVar('w4_g_doris', ['.........pp.p...', '..........ppp...', '.........p..p...'], { p: [1, '#ff7fb0'] });
  gullVar('w4_g_herb', ['....hhhhhhhh....', '.....hHHHHh.....'], { h: [3, '#5a3a22'], H: [2, '#8a5a2b'] });
  gullVar('w4_g_court', ['.......c........', '......ccc.......'], { c: [1, '#ffd84a'] });
  gullVar('w4_g_statue', [], { K: [3, '#4a4a58'], W: [1, '#c9ccd6'], E: [2, '#6b6e7c'], Y: [1, '#b6b9c4'], y: [2, '#8f93a0'], G: [2, '#a0a4b2'], g: [2, '#7d8190'], O: [2, '#7d8190'] });
  // perched birds for the bird log
  const BIRD = [
    '............',
    '......KKK...',
    '.....KHHHK..',
    '.....KHEHKbb',
    '..KK.KHHHK..',
    '.KTTKBBBBK..',
    '..KTBBBBBBK.',
    '...KBLLLBBK.',
    '....KBLLBK..',
    '.....KKKK...',
    '.....F..F...',
    '....FF.FF...'];
  W4.BIRDS = [
    { id: 'puffin', name: 'SUNBURNT PUFFIN', c: { H: [1, '#ff6b5a'], B: [3, '#2b2b33'], L: [0, '#ffffff'], T: [3, '#2b2b33'], b: [1, '#ff7a1a'] },
      note: 'Bright red face. Looks like it fell asleep on a beach towel at noon. Reminds you of someone.' },
    { id: 'tern', name: 'ORGANIC FREE-RANGE TERN', c: { H: [3, '#1d1d1d'], B: [1, '#cfd8e3'], L: [0, '#ffffff'], T: [2, '#9fb0c6'], b: [2, '#e8452c'] },
      note: 'Only drinks filtered rainwater. Asks every worm where it was raised.' },
    { id: 'lark', name: 'SELFIE LARK', c: { H: [2, '#c9a06a'], B: [2, '#a7834f'], L: [0, '#f3e3c2'], T: [3, '#7d6038'], b: [3, '#3a3a3a'] },
      note: 'Holds its wing out at arm\'s length and tilts its head. Has blinked in every photo since 2009.' },
    { id: 'warbler', name: 'SPECTACLED BOOKWORM WARBLER', c: { H: [1, '#ffe14d'], B: [1, '#9bcf5b'], L: [0, '#fff7b0'], T: [2, '#6aa13a'], b: [3, '#555555'] },
      note: 'Round glasses. Ignores everyone. Halfway through a very thick fantasy novel. Smells faintly of cookies.' },
    { id: 'grouse', name: 'HAIRY-CHESTED GROUSE', c: { H: [2, '#8a5a2b'], B: [2, '#6b4423'], L: [3, '#3a2412'], T: [3, '#5a3a1a'], b: [1, '#d4a017'] },
      note: 'Its chest feathers are... a lot. A small family of mites is living in there rent-free.' },
    { id: 'finch', name: 'GOLDEN SOURDOUGH FINCH', c: { H: [1, '#ffd23f'], B: [1, '#f5b700'], L: [0, '#fff1b8'], T: [2, '#c98d00'], b: [2, '#f08a5d'] },
      note: 'Bubbly. Must be fed flour daily or it gets sad. Smells wonderfully tangy.' },
  ];
  W4.BIRDS.forEach(b => msprite('w4_bird_' + b.id, BIRD, Object.assign({ K: [3, '#2a2230'], E: EY, F: [2, '#ff9a3c'] }, b.c)));

  // ---------- enemies ----------
  const CRABB = [
    '...KWKKKKKKWK...',
    '..KRRRRRRRRRRK..',
    '.KRROOOOOOORRRK.',
    '.KROOOOOOOOOORK.',
    '.KRRRRRRRRRRRRK.',
    '..KRRRRRRRRRRK..',
    '...KKKKKKKKKK...',
    '..K.K.K..K.K.K..',
    '.K..K......K..K.',
    '................'];
  const CM = { K: [3, '#401010'], R: [2, '#e0442a'], O: [1, '#ff9a6a'], W: [0, '#ffffff'], P: [1, '#5fd0ff'], B: [2, '#3d6fd8'], Y: [1, '#ffd23f'] };
  msprite('w4_skycrab', ['....PPPPPPPP....', '.......KK.......', '.....KBYBYK.....', '.KK.KBYBYBYK.KK.', 'KRRKKKKKKKKKKRRK', 'KRRK.KW..WK.KRRK'].concat(CRABB), CM);
  msprite('w4_skycrab2', ['.......PP.......', '.......KK.......', '.....KBYBYK.....', '.KK.KBYBYBYK.KK.', 'KRRKKKKKKKKKKRRK', 'KRRK.KW..WK.KRRK'].concat(CRABB), CM);
  const STORM = [
    '................',
    '.....KKKK.......',
    '...KKDDDDKKK....',
    '..KDDDDDDDDDKK..',
    '.KDDLDDDDDDDDDK.',
    'KDDLLDDDDDDDDDDK',
    'KDDDWEDDDDWEDDDK',
    'KDDDDDDDDDDDDDDK',
    'KDDDDDKKKKDDDDDK',
    '.KDDDDDDDDDDDDK.',
    '..KKDDKKKDDKKK..',
    '....KK...KK.....'];
  const SM = { K: [3, '#2c2540'], D: [2, '#7b74a6'], L: [1, '#a59ed0'], W: [0, '#ffffff'], E: [3, '#ff3b5c'], Y: [1, '#ffe04a'] };
  msprite('w4_storm', STORM.concat(['.....Y....Y.....', '....Y....Y......', '.....Y....Y.....', '................']), SM);
  msprite('w4_storm2', STORM.concat(['....Y....Y......', '.....Y....Y.....', '....Y....Y......', '................']), SM);
  // camo commando gulls (dive bombers)
  const DV1 = ['................', '................', 'KKKK........KKKK', '.KWWKKK..KKKWWK.', '..KWWWWKKWWWWWK.', '...KWWWWWWWWWK..', '....KWWWWWWWK...', '.....KKWKWKK....', '......KRRRK.....', '......KWWK......', '.......KK.......', '................'];
  const DV2 = ['................', '................', '................', '................', '......KKKK......', '...KKKWWWWKKKK..', '.KKWWWWWWWWWWWKK', 'KWWWWKKWKWKWWWWK', 'KK...KRRRKK...KK', '......KWWK......', '.......KK.......', '................'];
  const DM = { K: [3, '#33401c'], W: [1, '#a9bd72'], R: [2, '#e2364b'] };
  msprite('w4_diver', DV1, DM); msprite('w4_diver2', DV2, DM);

  // ---------- Air Marshal Grizzlebeak (32x32) ----------
  const GK = [3, '#2a2a40'], GW = [0, '#ffffff'], GG = [1, '#b8c0d8'], Gg = [2, '#7f88a8'], GN = [3, '#1f2b5c'], GD = [1, '#ffd23f'], GO = [2, '#ff9a3c'], GR = [2, '#e2364b'];
  function grizzle(g, wingUp, eyes) {
    const { px, oval } = painter(g);
    // wings
    const wy = wingUp ? 9 : 16;
    oval(5, wy + 3, 5, 9, GK); oval(26, wy + 3, 5, 9, GK);
    oval(5, wy + 3, 4, 8, GG); oval(26, wy + 3, 4, 8, GG);
    for (let i = 0; i < 4; i++) { px(1 + i, wy + 8 + i, 2, 1, Gg); px(29 - i, wy + 8 + i, 2, 1, Gg); }
    // body
    oval(16, 21, 10, 9, GK); oval(16, 21, 9, 8, GW);
    oval(16, 24, 6, 4, [0, '#eef0f8']);
    // medals (a french-fry medal, naturally)
    px(10, 18, 3, 3, GD); px(11, 21, 1, 2, GR); px(20, 18, 1, 4, GD); px(22, 17, 1, 5, GD); px(21, 19, 1, 4, GD); px(19, 21, 5, 2, GR);
    // epaulettes
    px(6, 14, 5, 2, GD); px(21, 14, 5, 2, GD); px(6, 16, 5, 1, [2, '#c98d00']); px(21, 16, 5, 1, [2, '#c98d00']);
    // head
    oval(16, 9, 7, 6, GK); oval(16, 9, 6, 5, GW);
    // cap
    px(9, 1, 14, 4, GN); px(8, 4, 16, 2, GK); px(9, 3, 14, 1, GD); px(15, 2, 2, 1, GD); px(7, 5, 6, 1, GK);
    // brows & eyes
    if (eyes === 'x') { px(11, 8, 1, 1, GK); px(13, 8, 1, 1, GK); px(12, 9, 1, 1, GK); px(11, 10, 1, 1, GK); px(13, 10, 1, 1, GK); px(19, 8, 1, 1, GK); px(21, 8, 1, 1, GK); px(20, 9, 1, 1, GK); px(19, 10, 1, 1, GK); px(21, 10, 1, 1, GK); }
    else { px(10, 7, 4, 1, GK); px(18, 7, 4, 1, GK); px(11, 9, 2, 2, GK); px(19, 9, 2, 2, GK); px(11, 9, 1, 1, [2, '#ffef9a']); px(19, 9, 1, 1, [2, '#ffef9a']); }
    // beak
    px(14, 11, 4, 2, GD); px(15, 13, 2, 2, GD); px(15, 14, 2, 1, GR);
    // feet
    px(11, 29, 3, 2, GO); px(18, 29, 3, 2, GO); px(10, 31, 5, 1, GO); px(17, 31, 5, 1, GO);
  }
  procSprite('w4_grizzle', 32, 32, g => grizzle(g, false));
  procSprite('w4_grizzle2', 32, 32, g => grizzle(g, true));
  procSprite('w4_grizzle_x', 32, 32, g => grizzle(g, false, 'x'));
  procSprite('w4_grizzle_stuck', 32, 32, g => {
    const { px, oval } = painter(g);
    oval(16, 12, 10, 8, GK); oval(16, 12, 9, 7, GW);
    oval(6, 9, 5, 4, GK); oval(26, 9, 5, 4, GK); oval(6, 9, 4, 3, GG); oval(26, 9, 4, 3, GG);
    px(13, 2, 2, 4, Gg); px(17, 1, 2, 5, Gg); px(15, 0, 2, 5, GG);
    oval(16, 22, 6, 5, GK); oval(16, 22, 5, 4, GW);
    px(10, 25, 12, 3, GN); px(11, 24, 10, 1, GD);
    px(12, 20, 2, 1, GK); px(18, 20, 2, 1, GK);
    px(14, 26, 4, 3, GD); px(15, 29, 2, 3, GD);
    px(8, 30, 16, 2, [2, '#b89c66']); px(6, 31, 20, 1, [3, '#6b4a22']);
    px(9, 3, 3, 2, GO); px(20, 3, 3, 2, GO);
  });

  // ---------- items ----------
  msprite('i_umbrella', ['..KKKK..', '.KRWRWK.', 'KRWRWRWK', 'KKKKKKKK', '...K....', '...K....', '...K.K..', '....K...'], { K: [3, '#3a2a2a'], R: [2, '#e2364b'], W: [0, '#ffffff'] });
  msprite('i_bino', ['.KK..KK.', 'KDDKKDDK', 'KDDKKDDK', 'KDDDDDDK', 'KDDKKDDK', 'KLLKKLLK', 'KLLKKLLK', '.KK..KK.'], { K: [3, '#1c1c28'], D: [2, '#4b5566'], L: [1, '#7fd3ff'] });
  msprite('i_feather', ['......KK', '.....KWK', '....KWWK', '...KWWK.', '..KWWK..', '.KWWK...', '.KKK....', 'K.......'], { K: [3, '#3b3b52'], W: [0, '#f4f6ff'] });
  msprite('i_conditioner', ['..KKKK..', '..KRRK..', '.KKKKKK.', '.KWWWWK.', '.KWPPWK.', '.KWPPWK.', '.KWWWWK.', '.KKKKKK.'], { K: [3, '#2b2b3a'], R: [2, '#e2364b'], W: [0, '#ffffff'], P: [1, '#8fd3c2'] });
  procSprite('w4_umb', 22, 12, g => {
    const { px } = painter(g);
    const cols = [[2, '#e2364b'], [0, '#ffffff'], [1, '#ffd23f'], [0, '#ffffff']];
    for (let x = 0; x < 22; x++) {
      const d = Math.abs(x - 10.5) / 11, top = Math.round(8 - Math.sqrt(Math.max(0, 1 - d * d)) * 8);
      px(x, top, 1, 1, [3, '#3a2a2a']);
      px(x, top + 1, 1, 8 - top, cols[Math.floor(x / 3) % 4]);
    }
    for (let x = 0; x < 22; x += 3) px(x, 9, 2, 1, [3, '#3a2a2a']);
    px(10, 0, 2, 1, [3, '#3a2a2a']); px(10, 9, 2, 3, [3, '#3a2a2a']);
  });
  procSprite('w4_balloon', 36, 22, g => {
    const { px, oval } = painter(g);
    oval(13, 15, 12, 6, [3, '#5a2a2a']);
    const cols = [[2, '#e2364b'], [1, '#ffd23f'], [2, '#3d6fd8'], [1, '#3fbf6a']];
    for (let x = 2; x < 25; x++) for (let y = 10; y < 21; y++) if (((x - 13) ** 2) / 121 + ((y - 15) ** 2) / 26 < 1) px(x, y, 1, 1, cols[Math.floor((x + (y >> 2)) / 4) % 4]);
    px(26, 10, 9, 11, [3, '#4a2c12']); px(27, 11, 7, 9, [2, '#b0773a']);
    for (let y = 12; y < 20; y += 3) px(27, y, 7, 1, [3, '#7a4a20']);
    px(24, 6, 1, 6, [3, '#4a2c12']); px(34, 6, 1, 6, [3, '#4a2c12']);
  });
  procSprite('w4_kite', 12, 14, g => {
    const { px } = painter(g);
    for (let y = 0; y < 12; y++) { const w = y < 5 ? y + 1 : 11 - y; px(6 - w, y, w, 1, [2, '#e2364b']); px(6, y, w, 1, [1, '#ffd23f']); }
    px(5, 0, 2, 12, [3, '#3a2a2a']); px(1, 5, 10, 1, [3, '#3a2a2a']);
    px(6, 12, 1, 2, [3, '#3a2a2a']);
  });
  // vanes: 4 directions (0 up, 1 right, 2 down, 3 left)
  for (let d = 0; d < 4; d++) procSprite('w4_vane' + d, 16, 16, g => {
    const { px, oval } = painter(g);
    oval(8, 13, 5, 2, [3, '#3b3b52']); oval(8, 13, 4, 1, [2, '#7f88a8']);
    px(7, 6, 2, 8, [3, '#3b3b52']); px(7, 5, 2, 2, [1, '#ffd23f']);
    const A = [1, '#ffd23f'], T = [2, '#e2364b'], O = [3, '#3b3b52'];
    if (d === 0) { px(7, 0, 2, 6, O); px(6, 1, 4, 1, A); px(5, 2, 6, 1, A); px(7, 0, 2, 1, A); px(6, 5, 4, 2, T); }
    if (d === 2) { px(7, 3, 2, 6, O); px(5, 9, 6, 1, A); px(6, 10, 4, 1, A); px(7, 11, 2, 1, A); px(6, 2, 4, 2, T); }
    if (d === 1) { px(3, 5, 11, 2, O); px(12, 3, 1, 6, A); px(13, 4, 1, 4, A); px(14, 5, 1, 2, A); px(2, 4, 2, 4, T); }
    if (d === 3) { px(2, 5, 11, 2, O); px(3, 3, 1, 6, A); px(2, 4, 1, 4, A); px(1, 5, 1, 2, A); px(12, 4, 2, 4, T); }
  });
  ITEM_SPR.umbrella = 'i_umbrella'; ITEM_SPR.w4bino = 'i_bino'; ITEM_SPR.w4feather = 'i_feather'; ITEM_SPR.w4book = 'i_book';
  ITEM_SPR.w4bigkey = 'i_bigkey'; ITEM_SPR.w4note = 'i_note'; ITEM_SPR.dollars50 = 'i_dollar'; ITEM_SPR.dollars30 = 'i_dollar';

  // ---------- tiles ----------
  function tp(g, x, y, w, h, d) { g.fillStyle = col(d); g.fillRect(x, y, w, h); }
  function speck(g, seed, n, d) { let s = seed; for (let i = 0; i < n; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; const x = s % 16; s = (s * 1103515245 + 12345) & 0x7fffffff; tp(g, x, s % 16, 1, 1, d); } }
  W4.tp = tp;
  const CF = [0, '#f4f7ff'], CF2 = [1, '#dde5fb'], CF3 = [1, '#c3cff3'], CFO = [2, '#93a1d6'];
  function cloudFloor(g, seed) {
    tp(g, 0, 0, 16, 16, CF);
    let s = seed;
    for (let i = 0; i < 3; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; const x = s % 12; s = (s * 1103515245 + 12345) & 0x7fffffff; const y = s % 13; tp(g, x, y + 1, 4, 1, CF2); tp(g, x + 1, y, 2, 1, CF2); }
    speck(g, seed + 3, 2, [0, '#ffffff']);
  }
  function puffs(g, base, light, line, shade) {
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const a = Math.hypot(x - 5, y - 9), b = Math.hypot(x - 11, y - 8), c = Math.hypot(x - 8, y - 5);
      const m = Math.min(a - 5, b - 5, c - 5);
      if (m < 0) tp(g, x, y, 1, 1, m > -1 ? line : (y > 10 ? shade : (x + y < 12 ? light : base)));
    }
  }
  function gapTile(g, f) {
    for (let y = 0; y < 16; y++) tp(g, 0, y, 16, 1, COLOR_MODE ? [3, ['#2f6cc4', '#2d68bf', '#2b64ba', '#2960b5'][y >> 2]] : [3]);
    const o = f % 2 ? 1 : 0;
    // tiny distant clouds far below
    tp(g, (3 + o) % 16, 5, 4, 1, [2, '#8fc2f5']); tp(g, (4 + o) % 16, 4, 2, 1, [2, '#8fc2f5']);
    tp(g, (10 + o) % 16, 12, 4, 1, [2, '#7ab3ef']); tp(g, (11 + o) % 16, 11, 2, 1, [2, '#7ab3ef']);
    tp(g, 13, 2, 1, 1, [1, '#cfe6ff']);
  }
  T('α', 0, g => cloudFloor(g, 5));
  T('β', 1, g => { tp(g, 0, 0, 16, 16, CF2); puffs(g, [0, '#ffffff'], [0, '#ffffff'], CFO, CF3); });
  T('γ', 1, g => { cloudFloor(g, 9); puffs(g, [0, '#ffeaf4'], [0, '#ffffff'], [2, '#d98fb4'], [1, '#f7c6de']); tp(g, 6, 7, 2, 1, [2, '#d98fb4']); }, { cut: true, cutTo: 'α' });
  T('δ', 0, (g, f) => gapTile(g, f), { water: true, gap: true });
  T('ε', 1, (g, f) => { for (let y = 0; y < 16; y++) tp(g, 0, y, 16, 1, COLOR_MODE ? [1, y < 8 ? '#a8dafc' : '#98d0fa'] : [1]); tp(g, 2, 5, 6, 2, [0, '#ffffff']); tp(g, 3, 4, 3, 1, [0, '#ffffff']); tp(g, 10, 12, 5, 1, [0, '#e8f5ff']); }, { water: true });
  T('ζ', 0, g => {
    const R = [[2, '#ff5c5c'], [2, '#ffa64d'], [1, '#ffe066'], [1, '#6fdc6f'], [2, '#5cb8ff'], [3, '#a77bff']];
    const cw = [3, 3, 2, 3, 2, 3]; let x = 0;
    R.forEach((c, i) => { tp(g, x, 0, cw[i], 16, COLOR_MODE ? c : [i % 2 ? 1 : 2]); x += cw[i]; });
    tp(g, 3, 4, 1, 1, [0, '#ffffff']); tp(g, 11, 11, 1, 1, [0, '#ffffff']);
  });
  T('η', 1, g => { cloudFloor(g, 2); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, y - 8.5); if (d < 7.5 && d > 2.5) tp(g, x, y, 1, 1, d > 6.6 ? [3, '#5e3a1a'] : ((x * 5 + y * 3) % 4 < 2 ? [2, '#c9955a'] : [2, '#8a5a2b'])); else if (d <= 2.5) tp(g, x, y, 1, 1, [1, '#f2ead8']); } tp(g, 6, 7, 2, 2, [0, '#ffffff']); tp(g, 8, 9, 2, 2, [0, '#e6f0ff']); });
  T('θ', 1, g => { tp(g, 0, 0, 16, 16, [3, '#6b4a22']); for (let y = 0; y < 16; y += 4) for (let x = (y >> 2) % 2 ? 0 : 4; x < 16; x += 8) { tp(g, x, y, 7, 3, [2, '#d9b26a']); tp(g, x, y, 7, 1, [1, '#f0d08e']); } });
  T('ι', 0, g => { tp(g, 0, 0, 16, 16, [0, '#f0dfb5']); for (let y = 0; y < 16; y += 4) for (let x = 0; x < 16; x += 4) tp(g, x + ((y >> 2) % 2) * 2, y + 1, 2, 2, [1, '#dcc595']); tp(g, 0, 15, 16, 1, [1, '#cdb37f']); });
  T('κ', 0, (g, f) => { cloudFloor(g, 7); const o = f % 2 ? 2 : 0; for (const x of [3, 8, 12]) { tp(g, x, 3 - o + 8, 1, 3, [2, '#5cc8ff']); tp(g, x - 1, 3 - o + 9, 3, 1, [2, '#5cc8ff']); tp(g, x, 3 - o, 1, 4, [1, '#9be3ff']); tp(g, x - 1, 4 - o, 3, 1, [1, '#9be3ff']); } }, { water: true, updraft: true });
  T('μ', 1, g => { tp(g, 0, 0, 16, 16, [3, '#4a2c12']); tp(g, 1, 1, 14, 14, [2, '#9a6a34']); for (let y = 3; y < 15; y += 4) tp(g, 1, y, 14, 1, [3, '#6b4a22']); tp(g, 6, 5, 4, 6, [3, '#2b1d14']); tp(g, 7, 6, 2, 2, [1, '#ffd23f']); tp(g, 7, 8, 2, 2, [1, '#ffd23f']); }, { lock: 'key' });
  T('ν', 1, g => { tp(g, 0, 0, 16, 16, [3, '#2b1d3a']); tp(g, 1, 1, 14, 14, [2, '#6b3fa0']); tp(g, 3, 3, 10, 10, [1, '#ffd23f']); tp(g, 4, 4, 8, 8, [2, '#8a5ac2']); tp(g, 6, 5, 4, 4, [3, '#2b1d3a']); tp(g, 7, 9, 2, 3, [3, '#2b1d3a']); }, { lock: 'bigkey' });
  T('Γ', 1, g => { tp(g, 0, 0, 16, 16, [1, '#f0dfb5']); for (let x = 1; x < 16; x += 4) tp(g, x, 0, 2, 16, [3, '#5a3a22']); tp(g, 0, 6, 16, 2, [3, '#5a3a22']); tp(g, 0, 7, 16, 1, [1, '#ffd23f']); });
  T('π', 1, g => { TILEDEF['ι'].fn(g); tp(g, 4, 1, 8, 14, [3, '#5a3a1a']); tp(g, 5, 2, 6, 12, [2, '#b98a52']); tp(g, 6, 2, 1, 12, [1, '#dcb27a']); tp(g, 4, 5, 8, 1, [3, '#e2364b']); tp(g, 4, 10, 8, 1, [3, '#e2364b']); });
  T('ξ', 0, g => { tp(g, 0, 0, 16, 16, [3, '#2b2440']); tp(g, 2, 2, 12, 14, [3, '#140f24']); tp(g, 3, 1, 10, 1, [1, '#ffd23f']); tp(g, 1, 2, 1, 14, [1, '#ffd23f']); tp(g, 14, 2, 1, 14, [1, '#ffd23f']); });
  T('ρ', 0, g => { tp(g, 0, 0, 16, 16, [1, '#e8c48a']); for (let y = 3; y < 16; y += 4) tp(g, 0, y, 16, 1, [2, '#b98a52']); tp(g, 5, 0, 1, 3, [2, '#b98a52']); tp(g, 12, 4, 1, 3, [2, '#b98a52']); tp(g, 3, 8, 1, 3, [2, '#b98a52']); tp(g, 10, 12, 1, 3, [2, '#b98a52']); });
  T('σ', 1, g => { for (let x = 0; x < 16; x++) tp(g, x, 0, 1, 16, ((x >> 2) % 2) ? [0, '#ffffff'] : [2, '#ff6b6b']); tp(g, 0, 12, 16, 4, [3, '#7a3a3a']); tp(g, 0, 12, 16, 1, [1, '#ffd23f']); for (let x = 0; x < 16; x += 4) tp(g, x + 1, 14, 2, 2, [2, '#ff9a9a']); });
  T('υ', 0, g => { tp(g, 0, 0, 16, 16, [0, '#ffe2c4']); tp(g, 2, 3, 5, 1, [1, '#ffc6d2']); tp(g, 3, 2, 3, 1, [1, '#ffc6d2']); tp(g, 9, 10, 5, 1, [1, '#ffd08a']); tp(g, 10, 9, 3, 1, [1, '#ffd08a']); speck(g, 4, 2, [0, '#fff6e8']); });
  T('φ', 1, g => { tp(g, 0, 0, 16, 16, [0, '#f2efe6']); for (let y = 0; y < 16; y += 5) { tp(g, 0, y, 16, 1, [2, '#c8c2b0']); for (let x = (y % 10) ? 3 : 8; x < 16; x += 10) tp(g, x, y, 1, 5, [2, '#c8c2b0']); } tp(g, 0, 15, 16, 1, [3, '#7f8db8']); });
  T('χ', 1, g => { tp(g, 0, 0, 16, 16, [1, '#d0d7e0']); tp(g, 0, 0, 16, 2, [2, '#8b97a8']); tp(g, 0, 10, 16, 2, [1, '#ffd23f']); for (let x = 0; x < 16; x += 4) tp(g, x, 10, 2, 2, [3, '#2b2b3a']); tp(g, 3, 4, 4, 4, [3, '#4b5566']); tp(g, 4, 5, 2, 2, [1, '#7fd3ff']); tp(g, 10, 4, 3, 1, [2, '#8b97a8']); tp(g, 0, 15, 16, 1, [3, '#4b5566']); });
  T('ο', 0, g => { tp(g, 0, 0, 16, 16, [1, '#a9a3c9']); tp(g, 1, 4, 6, 1, [2, '#8c86b0']); tp(g, 2, 3, 3, 1, [2, '#8c86b0']); tp(g, 8, 11, 6, 1, [2, '#8c86b0']); tp(g, 9, 10, 3, 1, [2, '#8c86b0']); speck(g, 11, 2, [0, '#d0cbea']); });
  T('ϋ', 1, g => cloudFloor(g, 11));
  T('ς', 1, g => { cloudFloor(g, 6); tp(g, 7, 9, 2, 7, [3, '#5a3a22']); tp(g, 2, 2, 12, 8, [3, '#5a3a22']); tp(g, 3, 3, 10, 6, [1, '#e8c48a']); tp(g, 4, 4, 8, 1, [2, '#b98a52']); tp(g, 4, 6, 6, 1, [2, '#b98a52']); });
  Object.assign(TILE_PAL, { α: [WHITE, '#dde5fb', '#93a1d6', '#4a5590'] });

  // ---------- maps ----------
  // Rooms are written one screen at a time, then stitched.
  function stitch(grid) { const out = []; for (const row of grid) for (let y = 0; y < 8; y++) out.push(row.map(r => r[y]).join('')); return out; }
  const R = {};
  R.gs00 = [ // weather station (reach by updraft, umbrella)
    'εεεεεεεεεε',
    'εχχχχααγβε',
    'εχχχχαααβε',
    'εαααααδδδα',
    'εαααααδδδα',
    'εαααααααβε',
    'εβααγαααβε',
    'εεεεεεεεεε'];
  R.gs10 = [ // Nestville market
    'βσσσββσσσβ',
    'βσασββσασβ',
    'βσcσββσcσβ',
    'αρρρρρρρρα',
    'αρρρρρρρρα',
    'βρργςρρηρβ',
    'βααααααααβ',
    'ββββααββββ'];
  R.gs20 = [ // royal nest (Calvin)
    'εεεεεεεεεε',
    'βγηηηηηηγβ',
    'βαηααααηαβ',
    'αααααααααα',
    'αααααααααα',
    'βαγααααγαβ',
    'βααααααααβ',
    'ββββααββββ'];
  R.gs30 = [ // Gullspire plaza
    'εφφφφφφφφε',
    'εφφφφφφφφε',
    'εβφφξξφφβε',
    'αααααααααε',
    'αααααααααε',
    'εβαγααγαβε',
    'εββααααββε',
    'εεεεεεεεεε'];
  R.gs01 = [ // west cloud field (updraft island)
    'εεεεεεεεεε',
    'εαακδααγαβ',
    'εαααδααααβ',
    'εαααδαααγβ',
    'εδδδδααααβ',
    'εβαααααααβ',
    'εβαααααααα',
    'εββββααβββ'];
  R.gs11 = [ // rainbow bridge
    'ββββααββββ',
    'βγααααααγβ',
    'εδδδζζδδδε',
    'εδδδζζδδδε',
    'εδδδζζδδδε',
    'εδδδζζδδδε',
    'αααααααααβ',
    'ββββααββββ'];
  R.gs21 = [ // windy pass (gusts blow west)
    'ββββααββββ',
    'εδδβαααβββ',
    'εδδδαααγββ',
    'εδδβαααααα',
    'εδδδαααααα',
    'εδδβαααγββ',
    'εδδδαααβββ',
    'ββββααββββ'];
  R.gs31 = [ // thunderhead
    'εεεεεεεεεε',
    'εοοοοοοοβε',
    'εοβοοοοοοε',
    'οοοοοοοοοε',
    'οοοοοβοοοε',
    'εοοδδδδοοε',
    'εοοδδδδοοε',
    'εββδααδββε'];
  R.gs02 = [ // balloon dock
    'εββββααβββ',
    'εβαααααγαβ',
    'εβαααααααβ',
    'εααααααααα',
    'εααααααααα',
    'εβααααααββ',
    'εββγααααβε',
    'εεββββββεε'];
  R.gs12 = [ // cloud camp (van)
    'ββββααββββ',
    'βγααααααγβ',
    'βαϋϋϋαααςβ',
    'ααϋϋϋααααα',
    'αααααααααα',
    'βαααγααααβ',
    'εβαααααββε',
    'εεεεεεεεεε'];
  R.gs22 = [ // cloud meadow
    'ββββααββββ',
    'βγαααααγαβ',
    'βαααηααααβ',
    'αααααααααα',
    'αααααααααα',
    'βααγαααγαβ',
    'βααααααααβ',
    'εββββββββε'];
  R.gs32 = [ // sunset ledge
    'εββδυυδεεε',
    'βυυδυυδυυε',
    'βυυδυυδυυε',
    'υυυυυυδδδε',
    'υυυυυυυυυε',
    'βυυγυυυυυε',
    'βυυυυυγυβε',
    'εεεεεεεεεε'];
  // tower
  R.x00 = ['θθθθθθθθθθ', 'θιιδδδδιιθ', 'θιιδδδδιιθ', 'θδδδδδδδδθ', 'θδδδδδδδδθ', 'θδδδδδδδδθ', 'θιιιιιιιιθ', 'θθθθιιθθθθ'];
  R.x10 = ['θθθθθθθθθθ', 'θιιιιιιιιθ', 'θδιιιιιιδθ', 'θδιιιιιιδθ', 'θδιιιιιιδθ', 'θδιιιιιιδθ', 'θιιιιιιιιθ', 'θθθθιιθθθθ'];
  R.x20 = ['θθθθθθθθθθ', 'θθιιιιιιθθ', 'θιιιιιιιιθ', 'θιιδδδδιιθ', 'θιιδδδδιιθ', 'θιιιιιιιιθ', 'θθιιιιιιθθ', 'θθθθθθθθθθ'];
  R.x01 = ['θθθθιιθθθθ', 'θιιιιιιιιθ', 'θιιιιιιιιθ', 'θιιιιιιιιι', 'θιιιιιιιιι', 'θιιιιιιιιθ', 'θιιιιιιιιθ', 'θθθθθθθθθθ'];
  R.x11 = ['θθθθννθθθθ', 'θιιιιιιιιθ', 'θδδδδδδδδθ', 'ιιδδιιδδιι', 'ιιδδιιδδιι', 'θδδδδδδδδθ', 'θιιιιιιιιθ', 'θθθθιιθθθθ'];
  R.x21 = ['θθθθθθθθθθ', 'θιιιιιιικθ', 'θιιιιιιιιθ', 'ιιιιιιιιιθ', 'ιιιιιιιιιθ', 'θιιιιιιιιθ', 'θιιιιιιιιθ', 'θθθθιιθθθθ'];
  R.x02 = ['θθθθθθθθθθ', 'θιιιθθθθθθ', 'θιιιιιιιιθ', 'θιιιιιιιιι', 'θδπδδπδδπι', 'θδδδδδδδδθ', 'θδδδδδδδδθ', 'θθθθθθθθθθ'];
  R.x12 = ['θθθθιιθθθθ', 'θιιιιιιιιθ', 'θιπιιιιπιθ', 'ιιιιιιιιιμ', 'ιιιιιιιιιμ', 'θιπιιιιπιθ', 'θιιιιιιιιθ', 'θθθθιιθθθθ'];
  R.x22 = ['θθθθΓΓθθθθ', 'θιιιιιιιιθ', 'θιιιιιιιιθ', 'ιιιιιιιιιθ', 'ιιιιιιιιιθ', 'θιιιιιιιιθ', 'θιιιιιιιιθ', 'θθθθθθθθθθ'];
  W4.R = R;
  MAPS.gs = { name: 'GULLSPIRE SKIES', cols: 4, rows: 3, music: 'w4sky', rows_: stitch([[R.gs00, R.gs10, R.gs20, R.gs30], [R.gs01, R.gs11, R.gs21, R.gs31], [R.gs02, R.gs12, R.gs22, R.gs32]]),
    musicFor: k => ['gs:1,0', 'gs:2,0'].includes(k) ? 'w4town' : 'w4sky' };
  MAPS.gsx = { name: 'GULLSPIRE TOWER', cols: 3, rows: 3, dungeon: true, music: 'w4tower', rows_: stitch([[R.x00, R.x10, R.x20], [R.x01, R.x11, R.x21], [R.x02, R.x12, R.x22]]),
    musicFor: () => 'w4tower' };
  DUNGEONS.gsx = { entry: [1, 2, 72, 92], exitRoom: [1, 2], exitTo: ['gs', 3, 0, 72, 52], floor: 'ι' };
  Object.assign(ROOMNAMES, {
    'gsx:1,2': '1F ROOST HALL', 'gsx:0,2': '1F GUST GALLERY', 'gsx:2,2': '1F VANE ROOM', 'gsx:2,1': '2F GLIDER HANGAR',
    'gsx:1,1': '2F THE DROP', 'gsx:0,1': '2F CHIME LOFT', 'gsx:0,0': '3F CROSSWIND', 'gsx:2,0': '3F GULL HOARD', 'gsx:1,0': 'THE CROW\'S NEST',
  });

  // ---------- photos & spawns ----------
  W4.P0 = PHOTOS.length;
  PHOTOS.push(
    ['PHOTO: "HAIR APPARENT"', 'Two seagulls nesting happily in Jonathan\'s chest hair. Jonathan looks proud. Molly looks like she needs a minute.'],
    ['PHOTO: "CLOUD NINE"', 'Molly lying on a cloud with a fantasy novel and a muffin. She does not want to be disturbed. Ever.'],
    ['PHOTO: "SELFIE AT 10,000 FEET"', 'Chris, red as a lobster, beaming. A gull is photobombing. Olivia is asking the gull if it\'s free-range.']);
  const P0 = W4.P0;
  const birdAt = (id, x, y, cond) => ({ t: 'npc', id: 'w4bird_' + id, sprite: 'w4_bird_' + id, x, y, small: true, cond });
  Object.assign(SPAWNS, {
    'gs:1,2': [
      { t: 'npc', id: 'jar', sprite: 'jar', x: 5, y: 2, small: true },
      { t: 'npc', id: 'w4calvin_van', sprite: 'w4_calvin', x: 8, y: 4, cond: s => s.flags.w4_boss },
      { t: 'gull', x: 7, y: 5, cond: s => !s.flags.w4_feast },
    ],
    'gs:0,2': [
      { t: 'npc', id: 'w4puff', sprite: 'w4_puff', x: 5, y: 2 },
      { t: 'deco', sprite: 'w4_balloon', x: 2, y: 1 },
      birdAt('tern', 8, 5),
      { t: 'w4skycrab', x: 4, y: 5 },
    ],
    'gs:2,2': [
      { t: 'npc', id: 'w4herb', sprite: 'w4_g_herb', x: 2, y: 6 },
      { t: 'npc', id: 'w4doris', sprite: 'w4_g_doris', x: 3, y: 6, cond: s => !s.flags.w4_nest },
      birdAt('puffin', 7.5, 6),
      { t: 'w4skycrab', x: 3, y: 2 }, { t: 'w4skycrab', x: 7, y: 4 }, { t: 'gull', x: 5, y: 1 },
    ],
    'gs:3,2': [
      birdAt('grouse', 8, 1),
      { t: 'item', item: 'photo', photo: P0 + 0, x: 7, y: 2, flag: 'w4_photo0' },
      { t: 'w4diver', x: 2, y: 5 }, { t: 'w4skycrab', x: 5, y: 5 },
    ],
    'gs:1,1': [
      birdAt('lark', 7, 1),
      { t: 'w4diver', x: 7, y: 6 },
    ],
    'gs:0,1': [
      { t: 'item', item: 'photo', photo: P0 + 1, x: 1, y: 2, flag: 'w4_photo1' },
      { t: 'w4skycrab', x: 6, y: 2 }, { t: 'w4storm', x: 6, y: 5, cond: s => !s.flags.w4_nimbus },
    ],
    'gs:0,0': [
      { t: 'npc', id: 'w4nimbus', sprite: 'w4_nimbus', x: 3, y: 3 },
      birdAt('finch', 7, 5),
    ],
    'gs:1,0': [
      { t: 'npc', id: 'w4shop', sprite: 'w4_g_merchant', x: 2, y: 1, behind: true },
      { t: 'npc', id: 'w4baker', sprite: 'w4_g_chef', x: 7, y: 1, behind: true },
      { t: 'npc', id: 'w4fortune', sprite: 'w4_g_fortune', x: 8, y: 6 },
      { t: 'npc', id: 'w4gossip', sprite: 'w4_gull', x: 5, y: 6, wander: true },
      { t: 'npc', id: 'w4guard', sprite: 'w4_g_guard', x: 8, y: 3, cond: s => !s.flags.w4_calvin },
      { t: 'npc', id: 'w4guard', sprite: 'w4_g_guard', x: 8, y: 4, cond: s => !s.flags.w4_calvin },
      birdAt('warbler', 1, 6),
    ],
    'gs:2,0': [
      { t: 'npc', id: 'w4calvin', sprite: 'w4_calvin', x: 4.5, y: 2, cond: s => !s.flags.w4_boss },
      { t: 'npc', id: 'w4court', sprite: 'w4_g_court', x: 3, y: 2 },
      { t: 'npc', id: 'w4court2', sprite: 'w4_g_court', x: 6, y: 2 },
    ],
    'gs:3,0': [{ t: 'w4diver', x: 7, y: 5 }],
    'gs:2,1': [{ t: 'gull', x: 6, y: 1 }],
    'gs:3,1': [
      { t: 'item', item: 'w4bino', x: 7, y: 2, flag: 'w4_bino', cond: s => s.flags.w4_cut1 },
      { t: 'w4storm', x: 3, y: 2, cond: s => !s.flags.w4_nimbus }, { t: 'w4storm', x: 6, y: 4, cond: s => !s.flags.w4_nimbus },
      { t: 'w4skycrab', x: 5, y: 1 },
    ],
    // tower
    'gsx:1,2': [{ t: 'w4skycrab', x: 3, y: 2 }, { t: 'w4skycrab', x: 6, y: 5 }],
    'gsx:0,2': [{ t: 'chest', x: 1, y: 1, item: 'key', flag: 'w4_c_key' }, { t: 'w4diver', x: 6, y: 2 }],
    'gsx:2,2': [{ t: 'w4skycrab', x: 7, y: 1 }, { t: 'w4skycrab', x: 2, y: 6 }],
    'gsx:2,1': [
      { t: 'w4snip', x: 4.5, y: 3, cond: s => !s.flags.w4_snip },
      { t: 'chest', x: 4.5, y: 3, item: 'umbrella', flag: 'w4_c_umb', cond: s => s.flags.w4_snip },
    ],
    'gsx:1,1': [{ t: 'chest', x: 4.5, y: 3.5, item: 'dollars30', flag: 'w4_c_drop' }, { t: 'w4diver', x: 2, y: 1 }],
    'gsx:0,1': [{ t: 'chest', x: 4.5, y: 4, item: 'w4bigkey', flag: 'w4_c_bigkey' }, { t: 'w4skycrab', x: 2, y: 6 }],
    'gsx:0,0': [
      { t: 'item', item: 'w4note', x: 1.5, y: 1.5, flag: 'w4_nora' },
      { t: 'item', item: 'photo', photo: P0 + 2, x: 7.5, y: 1.5, flag: 'w4_photo2' },
    ],
    'gsx:2,0': [{ t: 'chest', x: 4.5, y: 1, item: 'dollars50', flag: 'w4_c_hoard' }, { t: 'w4diver', x: 2, y: 2 }, { t: 'w4diver', x: 7, y: 5 }],
    'gsx:1,0': [{ t: 'w4grizzle', x: 4, y: 1, cond: s => !s.flags.w4_boss }],
  });
  Object.assign(SIGNS, {
    'gs:1,2:8,2': ['CLOUD CAMP\nElevation: very.\nPlease don\'t feed the gulls. They have a union now.'],
    'gs:1,0:4,5': ['NESTVILLE MARKET\nWest: THE NEST EGG (shop)\nEast: BISCOTTI\'S OVEN\nFortunes by MADAME PLUMAGE'],
  });

  // ---------- music ----------
  Object.assign(AUDIO.SONGS, {
    w4sky: [112,
      'F5 _ _ A5 C6 _ A5 _ G5 _ F5 _ E5 _ _ G5 C6 _ _ _ - - - - D5 _ _ F5 A5 _ G5 _ F5 _ D5 _ C5 _ _ E5 G5 _ F5 _ _ _ - -',
      'F2 _ C3 _ A3 _ F2 _ C3 _ A3 _ C3 _ G3 _ E3 _ C3 _ G3 _ E3 _ D3 _ A3 _ F3 _ A#2 _ F3 _ D3 _ C3 _ G3 _ E3 _ F2 _ C3 _'],
    w4town: [120,
      'G4 B4 D5 _ B4 _ G4 _ A4 C5 E5 _ C5 _ A4 _ B4 D5 G5 _ F#5 _ E5 _ D5 _ _ _ - - - - E5 _ D5 _ C5 _ B4 _ A4 _ B4 _ C5 _ A4 _ G4 _ B4 _ D5 _ G5 _ F#5 _ D5 _ G5 _ _ _',
      'G2 _ D3 _ G2 _ D3 _ A2 _ E3 _ A2 _ E3 _ G2 _ D3 _ C3 _ G3 _ D3 _ A2 _ D3 _ A2 _ C3 _ G3 _ C3 _ G3 _ D3 _ A3 _ D3 _ A3 _ G2 _ D3 _ C3 _ D3 _ G2 _ D3 _ G2 _ - _'],
    w4tower: [104,
      'D5 _ F5 _ A5 _ G5 F5 E5 _ C5 _ D5 _ _ _ D5 _ F5 _ A#5 _ A5 G5 A5 _ E5 _ F5 _ _ _ G5 _ A#5 _ D6 _ C6 A#5 A5 _ F5 _ G5 _ _ _ A5 G5 F5 E5 D5 E5 F5 C5 D5 _ _ _ - - - -',
      'D3 _ A2 _ D3 _ A2 _ C3 _ G2 _ C3 _ G2 _ A#2 _ F2 _ A#2 _ F2 _ A2 _ E2 _ A2 _ E2 _ G2 _ D3 _ G2 _ D3 _ F2 _ C3 _ F2 _ C3 _ A2 _ E3 _ A2 _ C#3 _ D3 _ A2 _ D3 _ - _'],
    w4boss: [168,
      'D5 D5 F5 D5 G#5 D5 A5 G5 D5 D5 F5 D5 C6 A#5 A5 G5 D5 D5 F5 D5 G#5 D5 A5 C6 A#5 A5 G5 F5 E5 F5 G5 A5',
      'D2 D3 D2 D3 D2 D3 D2 D3 A#1 A#2 A#1 A#2 C2 C3 C2 C3 D2 D3 D2 D3 D2 D3 D2 D3 A#1 A#2 C2 C3 A1 A2 A1 A2'],
    w4flight: [126,
      'C5 _ E5 G5 C6 _ B5 A5 G5 _ E5 _ F5 G5 A5 _ G5 _ _ _ E5 _ C5 _ D5 _ E5 F5 G5 _ A5 G5 F5 E5 D5 _ C5 _ D5 E5 C5 _ _ _ - - - -',
      'C3 G3 C3 G3 A2 E3 A2 E3 F2 C3 F2 C3 G2 D3 G2 D3 C3 G3 C3 G3 A2 E3 A2 E3 F2 C3 G2 D3 C3 G3 C3 G3 F2 C3 F2 C3 G2 D3 G2 D3 C3 G3 C3 G3 C3 _ _ _'],
  });
})();
