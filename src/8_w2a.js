// ===== WORLD 2: SANDHAVEN — art, maps, spawns, dialogue =====

// ---------- palettes ----------
Object.assign(P, {
  sam: { pal: ['#f8f0a0', SKIN, '#58b048', '#183818'], rows: { from: 9, pal: ['#f8f0a0', '#a8e070', '#58b048', '#183818'] } },
  sandy: { pal: [WHITE, '#f0b890', '#e06890', '#401828'], rows: { from: 9, pal: [WHITE, '#f8e0a0', '#a0c8e8', '#283848'] } },
  mayor: { pal: [WHITE, SKIN, '#303048', '#101018'], rows: { from: 9, pal: [WHITE, '#f8d040', '#7040a0', '#201030'] } },
  mabel: { pal: [WHITE, '#d8a070', '#f0f0f0', '#402010'], rows: { from: 9, pal: [WHITE, '#f8c0c0', '#e05050', '#401010'] } },
  grit: { pal: [WHITE, '#f0b890', '#3080c0', '#181820'], rows: { from: 9, pal: [WHITE, '#d0b080', '#806040', '#302010'] } },
  mussel: { pal: [WHITE, '#f0c0a0', '#8040c0', '#201030'], rows: { from: 9, pal: ['#f8e070', '#c080f0', '#6030a0', '#201030'] } },
  knight: ['#f8f0e0', '#f0a860', '#c04828', '#301010'],
  shieldk: [WHITE, '#f8e0b0', '#d0a060', '#504020'],
  diver: ['#f8f0c8', '#e8c070', '#a06830', '#382010'],
  baron: ['#f8e8b0', '#f0a050', '#b84020', '#381008'],
  pail: [WHITE, '#80d0f8', '#e04040', '#401010'],
  fossil: [WHITE, '#f0e8d0', '#c0b090', '#504838'],
  glass: [WHITE, '#a0f0d0', '#30a888', '#104838'],
  dragon: ['#f8f0a0', '#f8a040', '#c02828', '#301010'],
  flame: ['#ffffff', '#f8f060', '#f88020', '#c02010'],
  binoc: [WHITE, '#a0a0b0', '#404050', '#101018'],
  sub: ['#f8f0d8', '#f8d040', '#8a5a30', '#281810'],
});
const KEEPSAND = ['#f8e8c0', '#e8c888', '#c09858', '#604020'];
const KEEPWALL = ['#f0d8a0', '#d0a868', '#986838', '#402818'];
Object.assign(TILE_PAL, {
  a: ['#f8e8c0', '#e8c888', '#c09858', '#705030'], A: ['#f8ecc0', '#e8c888', '#c09858', '#705030'],
  n: ['#f8e8c0', '#e8c888', '#c09858', '#302018'], g: [WHITE, '#e8d8b8', '#a08060', '#281810'], e: ['#f8e8c0', '#c09858', '#604020', '#181008'],
  m: ['#f8ecc0', '#e8c888', '#c8a060', '#806040'], o: ['#f8ecc0', '#c8a060', '#604020', '#181008'],
  V: ['#f8ecc0', '#f0d8a0', '#c8a060', '#806040'], h: [WHITE, '#f8d8b0', '#d8a070', '#704028'],
  q: ['#f8ecc0', '#f09060', '#c05030', '#502010'], x: ['#f8f0e0', '#e0d0b8', '#b0a088', '#605040'],
  I: ['#f8ecc0', '#f8f8f0', '#d0c8b0', '#706858'],
  s: KEEPSAND, Y: KEEPWALL, U: ['#f8f0a0', '#f8a040', '#986838', '#402818'], J: KEEPWALL, j: ['#f8e8c0', '#f0c860', '#c09858', '#604020'],
});

// ---------- tiles ----------
T('a', 1, g => { rect(g, 0, 0, 16, 16, 1); for (let y = 3; y < 16; y += 4) rect(g, 0, y, 16, 1, 2); for (let y = 0; y < 16; y += 4) for (let x = ((y >> 2) % 2) * 4; x < 16; x += 8) rect(g, x, y, 1, 3, 2); rect(g, 2, 1, 2, 1, 0); rect(g, 10, 9, 2, 1, 0); });
T('A', 1, g => { dots(g, 0, 1, 12, 4); rect(g, 0, 8, 16, 8, 1); rect(g, 1, 3, 5, 6, 1); rect(g, 10, 3, 5, 6, 1); rect(g, 1, 3, 5, 1, 0); rect(g, 10, 3, 5, 1, 0); rect(g, 0, 11, 16, 1, 2); rect(g, 0, 15, 16, 1, 2); rect(g, 6, 8, 4, 1, 2); });
T('n', 1, g => { TILEDEF.a.fn(g); rect(g, 6, 2, 4, 12, 2); rect(g, 7, 3, 2, 10, 3); rect(g, 6, 2, 4, 1, 0); });
T('g', 1, g => { TILEDEF.a.fn(g); rect(g, 1, 1, 14, 15, 3); rect(g, 3, 3, 10, 6, 1); rect(g, 4, 4, 3, 3, 3); rect(g, 9, 4, 3, 3, 3); for (let x = 2; x < 14; x += 3) { rect(g, x, 10, 2, 4, 0); rect(g, x, 14, 2, 1, 2); } rect(g, 7, 7, 2, 2, 2); });
T('e', 0, g => { rect(g, 0, 0, 16, 16, 3); rect(g, 0, 0, 1, 16, 1); rect(g, 15, 0, 1, 16, 1); for (let y = 8; y < 16; y += 3) rect(g, 2, y, 12, 1, 2); });
T('m', 1, g => {
  dots(g, 0, 1, 13, 5);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot((x - 7.5) * 0.85, (y - 10) * 1.3); if (d < 8 && y > 2) rect(g, x, y, 1, 1, d > 7 ? 3 : (x + y < 12 ? 0 : (y > 11 ? 2 : 1))); }
  rect(g, 5, 6, 1, 1, 2); rect(g, 10, 9, 1, 1, 2);
}, { scoop: true });
T('o', 1, g => { dots(g, 0, 1, 14, 3); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, (y - 8) * 1.15); if (d < 7.5) rect(g, x, y, 1, 1, d > 6.5 ? 1 : d > 5.2 ? 2 : 3); } }, { pit: true });
T('V', 1, g => { dots(g, 0, 1, 15, 3); rect(g, 2, 12, 12, 3, 2); rect(g, 4, 6, 7, 6, 1); rect(g, 9, 2, 4, 5, 1); rect(g, 11, 3, 1, 1, 3); rect(g, 1, 9, 4, 2, 1); rect(g, 5, 4, 1, 2, 2); rect(g, 7, 4, 1, 2, 2); rect(g, 4, 6, 7, 1, 0); rect(g, 9, 2, 4, 1, 0); rect(g, 5, 11, 2, 2, 2); rect(g, 9, 11, 2, 2, 2); });
T('h', 1, g => { rect(g, 0, 0, 16, 16, 1); rect(g, 3, 4, 2, 1, 2); rect(g, 11, 9, 3, 1, 2); rect(g, 6, 12, 2, 1, 2); rect(g, 0, 15, 16, 1, 2); rect(g, 1, 1, 3, 1, 0); });
T('q', 1, g => { dots(g, 0, 1, 16, 2); rect(g, 0, 4, 16, 12, 2); for (let y = 6; y < 16; y += 3) for (let x = (y % 2) * 2; x < 16; x += 4) rect(g, x, y, 3, 2, 1); rect(g, 0, 4, 16, 1, 3); rect(g, 0, 15, 16, 1, 3); });
T('x', 0, g => { rect(g, 0, 0, 16, 16, 1); for (const [x, y, w, h] of [[0, 0, 7, 7], [8, 0, 8, 5], [0, 8, 5, 8], [6, 8, 10, 8], [8, 6, 8, 2]]) { rect(g, x, y, w, 1, 0); rect(g, x, y + h - 1, w, 1, 2); } });
T('I', 1, g => { dots(g, 0, 1, 17, 3); rect(g, 2, 7, 12, 2, 1); rect(g, 2, 7, 12, 1, 3); for (let x = 3; x < 14; x += 3) { rect(g, x, 3, 2, 10, 1); rect(g, x, 3, 1, 10, 3); rect(g, x, 12, 2, 1, 2); } rect(g, 12, 5, 3, 3, 1); });
// keep (dungeon) tiles
T('s', 0, g => { rect(g, 0, 0, 16, 16, 1); rect(g, 0, 0, 16, 1, 2); rect(g, 0, 8, 16, 1, 2); rect(g, 0, 0, 1, 8, 2); rect(g, 8, 8, 1, 8, 2); rect(g, 3, 3, 1, 1, 0); rect(g, 12, 11, 1, 1, 0); rect(g, 10, 4, 1, 1, 2); });
T('Y', 1, g => { rect(g, 0, 0, 16, 16, 2); for (let y = 0; y < 16; y += 4) { rect(g, 0, y, 16, 1, 3); for (let x = ((y >> 2) % 2) * 4; x < 16; x += 8) rect(g, x, y, 1, 4, 3); } rect(g, 2, 1, 4, 1, 1); rect(g, 9, 9, 4, 1, 1); });
T('U', 1, (g, f) => { TILEDEF.Y.fn(g); rect(g, 6, 7, 4, 7, 3); rect(g, 7, f % 2 ? 2 : 3, 2, 5, 0); rect(g, 6, f % 2 ? 4 : 3, 4, 3, 1); });
T('J', 1, g => { rect(g, 0, 0, 16, 16, 1); rect(g, 2, 0, 12, 16, 2); rect(g, 3, 0, 3, 16, 1); rect(g, 2, 0, 12, 3, 3); rect(g, 2, 13, 12, 3, 3); rect(g, 4, 1, 8, 1, 0); });
T('j', 0, g => { TILEDEF.s.fn(g); rect(g, 2, 2, 12, 12, 3); rect(g, 3, 3, 10, 10, 2); rect(g, 5, 5, 6, 6, 1); rect(g, 6, 6, 4, 4, 2); });
TILEDEF.m.cutTo = null; // floor chosen per map
// tile animation: wall torches flicker
const _tileCanvasW2 = tileCanvas;
tileCanvas = function (ch, frame) { if (ch === 'U') { const k = 'U' + (frame % 2); if (!TILECACHE[k]) { const c = mkCanvas(16, 16); usePal(COLOR_MODE ? tilePal('U') : GREEN); try { TILEDEF.U.fn(c.getContext('2d'), frame); } finally { runtimePal(); } TILECACHE[k] = c; } return TILECACHE[k]; } return _tileCanvasW2(ch, frame); };

// ---------- sprites ----------
gridSprite('sam', [
  '................', '....3.3.3.......', '...3232323......', '..32222222223...', '..32111111123...', '..31101110113...', '..31111111113...',
  '..31110001113...', '...311111113....', '..332222222233..', '.32221222122233.', '.322222222222.3.', '..3222222223....', '...333333333....', '...33.....33....', '................']);
gridSprite('sandy', [
  '................', '....33333333....', '...3222222222...', '...33333333333..', '....31111113....', '....31311313....', '....31111113....',
  '....31122113....', '.....311113.....', '....32222223....', '...3122222213...', '...3122222213...', '....32222223....', '....33333333....', '....33....33....', '................']);
gridSprite('mayor', [
  '.....333333.....', '.....322223.....', '.....322223.....', '....33333333....', '....31111113....', '....31311313....', '....31111113....',
  '....30000003....', '.....300003.....', '...3322222233...', '..311222222113..', '..311222222113..', '...3222222223...', '....33333333....', '....33....33....', '................']);
gridSprite('mabel', [
  '....3333333.....', '...300000003....', '...300000003....', '....3333333.....', '....31111113....', '....31311313....', '....31111113....',
  '....31133113....', '.....311113.....', '....30000003....', '...3100000013...', '...3122222213...', '....32222223....', '....33333333....', '....33....33....', '................']);
gridSprite('grit', [
  '................', '....33333333....', '...3222222223...', '...3233333323...', '....31111113....', '....31311313....', '....31111113....',
  '....31000013....', '.....300003.....', '....32222223....', '...3122222213...', '...3122222213...', '....32211223....', '....33333333....', '....33....33....', '................']);
gridSprite('mussel', [
  '.......33.......', '......3223......', '....33222233....', '...3222222223...', '....31111113....', '....31311313....', '....31111113....',
  '....31122113....', '.....311113.....', '...3322222233...', '..322112211223..', '.32221122112223.', '.32222222222223.', '.33333333333333.', '................', '................']);
gridSprite('knight', [
  '................', '..33......33....', '.3113....3113...', '.31113..31113...', '..3113..3113....', '...3333333333...', '..332222222233..',
  '.3221303303123..', '.3222222222223..', '.3211111111123..', '..322222222223..', '..333333333333..', '.3.3.3...3.3.3..', '................', '................', '................']);
gridSprite('kshield', ['..3333..', '.300003.', '3011110.', '3012210.', '3012210.', '3011110.', '.300003.', '..3333..']);
gridSprite('diver', [
  '................', '................', '.....333333.....', '....32222223....', '...3221221223...', '...3203223023...', '...3222222223...',
  '....32300323....', '....32222223....', '...332222223 3..', '..3322222222 33.', '.31111111111113.', '3110011111100113', '3333333333333333', '................', '................']);
gridSprite('diver_hide', ['................', '................', '................', '................', '................', '................', '................', '................',
  '................', '................', '.......3........', '...3..313..3....', '..313.3113313...', '.31113111111113.', '3333333333333333', '................']);
procSprite('baron', 32, 32, g => {
  const R = (x, y, w, h, c) => { g.fillStyle = PAL[c]; g.fillRect(x, y, w, h); };
  // claws
  R(0, 4, 9, 9, 3); R(1, 5, 7, 7, 2); R(1, 5, 3, 3, 1); R(23, 4, 9, 9, 3); R(24, 5, 7, 7, 2); R(28, 5, 3, 3, 1);
  R(3, 11, 4, 6, 3); R(25, 11, 4, 6, 3);
  // shell with a sandcastle on top
  R(6, 12, 20, 14, 3); R(7, 13, 18, 12, 2); R(8, 14, 16, 4, 1);
  R(9, 2, 14, 11, 3); R(10, 3, 12, 10, 0); R(10, 3, 12, 2, 1); R(10, 0, 3, 4, 3); R(15, 0, 3, 4, 3); R(19, 0, 3, 4, 3); R(11, 1, 1, 2, 0); R(16, 1, 1, 2, 0); R(20, 1, 1, 2, 0);
  R(14, 8, 4, 5, 3);
  // eyes and mustache
  R(10, 17, 4, 4, 3); R(11, 18, 2, 2, 0); R(18, 17, 4, 4, 3); R(19, 18, 2, 2, 0); R(11, 22, 10, 2, 3); R(9, 21, 3, 2, 3); R(20, 21, 3, 2, 3);
  // legs
  for (const x of [6, 10, 20, 24]) { R(x, 25, 2, 5, 3); R(x + (x < 16 ? -2 : 2), 29, 3, 2, 3); }
});
procSprite('baron_dig', 32, 32, g => {
  const R = (x, y, w, h, c) => { g.fillStyle = PAL[c]; g.fillRect(x, y, w, h); };
  R(9, 14, 14, 11, 3); R(10, 15, 12, 10, 0); R(10, 15, 12, 2, 1); R(10, 12, 3, 4, 3); R(15, 12, 3, 4, 3); R(19, 12, 3, 4, 3); R(14, 20, 4, 5, 3);
  R(2, 24, 28, 6, 2); R(4, 23, 24, 2, 1); R(0, 28, 32, 3, 3);
});
gridSprite('sandblock', ['................', '.33333333333333.', '.30000000000003.', '.30111111111123.', '.30122222222123.', '.30121111112123.', '.30121333312123.',
  '.30121300312123.', '.30121300312123.', '.30121333312123.', '.30121111112123.', '.30122222222123.', '.30111111111123.', '.32222222222223.', '.33333333333333.', '................']);
gridSprite('i_pail', ['..3333..', '.3....3.', '33333333', '32222223', '.322223.', '.321123.', '.322223.', '..3333..']);
gridSprite('i_pailF', ['..3333..', '.3.11.3.', '33111133', '32222223', '.322223.', '.321123.', '.322223.', '..3333..']);
gridSprite('i_fossil', ['......33', '.....303', '....303.', '...303..', '..303...', '3303....', '3003....', '.33.....']);
gridSprite('i_fkey', ['.3......', '303.....', '3013....', '.30133..', '..301103', '...30013', '....3013', '.....33.']);
gridSprite('i_glass', ['...33...', '..3113..', '.311213.', '3112221.', '3122223.', '.312223.', '..3223..', '...33...']);
gridSprite('i_binoc', ['.33..33.', '3113311.', '3223322.', '3223322.', '3333333.', '3113311.', '3003300.', '.33..33.']);
gridSprite('i_book2', ['.333333.', '3222223.', '3201023.', '3211123.', '3210123.', '3222223.', '3000003.', '.333333.']);
gridSprite('i_pie', ['........', '..3333..', '.300003.', '30101003', '33333333', '31111113', '.311113.', '..3333..']);
gridSprite('i_bag', ['..3333..', '.3.33.3.', '.333333.', '32222223', '32211223', '32222223', '32222223', '.333333.']);
gridSprite('i_note2', ['33333333', '30000003', '30333003', '30000003', '30333303', '30000003', '30000003', '33333333']);
gridSprite('fireball', ['..3333..', '.322223.', '32111123', '32100123', '32100123', '32111123', '.322223.', '..3333..']);
// pail chest display and HUD
Object.assign(ITEM_SPR, { pail: 'i_pail', fossil: 'i_fossil', fkey: 'i_fkey', glass: 'i_glass', binoc: 'i_binoc', book2: 'i_book2', note2: 'i_note2', shellbuy: 'i_shell' });
Object.assign(SPRITE_PAL, {
  sam: P.sam, sandy: P.sandy, mayor: P.mayor, mabel: P.mabel, grit: P.grit, mussel: P.mussel, knight: P.knight, kshield: P.shieldk,
  diver: P.diver, diver_hide: P.diver, baron: P.baron, baron_dig: P.baron, sandblock: P.sand, i_pail: P.pail, i_pailF: P.pail,
  i_fossil: P.fossil, i_fkey: P.fossil, i_glass: P.glass, i_binoc: P.binoc, i_book2: P.dragon, i_pie: P.item, i_bag: P.wood, i_note2: P.dollar,
  fireball: P.flame, van_sub: P.sub, bell: P.sub,
});
procSprite('bell', 24, 22, g => {
  const R = (x, y, w, h, c) => { g.fillStyle = PAL[c]; g.fillRect(x, y, w, h); };
  R(6, 0, 12, 3, 3); R(4, 3, 16, 3, 3); R(2, 6, 20, 14, 3); R(3, 6, 18, 13, 1); R(4, 7, 4, 10, 0);
  R(8, 9, 8, 7, 3); R(9, 10, 6, 5, 0); R(10, 11, 2, 2, 1); R(0, 18, 24, 4, 3); R(1, 19, 22, 2, 2);
});

// ---------- music (original) ----------
AUDIO.SONGS.sandhaven = [116,
  'E5 _ F5 E5 G#5 _ A5 _ B5 _ A5 G#5 F5 _ E5 _ A5 _ B5 C6 B5 _ A5 G#5 A5 _ _ _ - - - - E5 _ F5 E5 G#5 _ A5 _ B5 _ C6 B5 A5 _ G#5 _ F5 _ G#5 _ F5 E5 D5 _ E5 _ _ _ _ _ - -',
  'E2 _ B2 _ E2 _ B2 _ F2 _ C3 _ F2 _ C3 _ A2 _ E3 _ A2 _ E3 _ E2 _ B2 _ E2 _ B2 _ E2 _ B2 _ E2 _ B2 _ F2 _ C3 _ F2 _ C3 _ D2 _ A2 _ G#2 _ D3 _ E2 _ B2 _ E2 _ - _'];
AUDIO.SONGS.keep = [96,
  'E4 - F4 - G#4 - B4 - A4 - G#4 - F4 - E4 - - - E4 - F4 - A4 - C5 - B4 - A4 - G#4 - - - B4 - C5 - D5 - E5 - D5 C5 B4 A4 G#4 - F4 - E4 - - - - - - -',
  'E2 _ E2 _ B2 _ E2 _ F2 _ F2 _ C3 _ F2 _ E2 _ E2 _ B2 _ E2 _ A2 _ A2 _ E3 _ A2 _ G#2 _ G#2 _ D3 _ G#2 _ F2 _ F2 _ C3 _ F2 _ E2 _ B2 _ E2 _ B2 _ E2 _ - _ - _ - _'];
AUDIO.SONGS.roadtrip = [138,
  'G4 B4 D5 G5 - D5 B4 D5 E5 _ D5 B4 A4 _ G4 _ A4 C5 E5 A5 - E5 C5 E5 F#5 _ E5 C5 D5 _ _ _ G4 B4 D5 G5 - D5 B4 D5 E5 _ G5 _ F#5 _ E5 _ D5 _ B4 _ A4 _ B4 _ G4 _ _ _ - -',
  'G2 D3 G2 D3 G2 D3 G2 D3 C3 G3 C3 G3 C3 G3 C3 G3 A2 E3 A2 E3 A2 E3 A2 E3 D3 A3 D3 A3 D3 A3 D3 A3 G2 D3 G2 D3 E2 B2 E2 B2 C3 G3 C3 G3 D3 A3 D3 A3 C3 G3 C3 G3 D3 A3 D3 A3 G2 D3 G2 D3 G2 - - -'];

// ---------- maps ----------
MAPS.sh = { name: 'SANDHAVEN', cols: 3, rows: 3, music: 'sandhaven', rows_: [
  // (0,0) fossil dunes  (1,0) the keep gate   (2,0) sculpture garden
  'RRRRRRRRRR' + 'AAAAAAAAAA' + 'RRRRRRRRRR',
  'R..I...,.R' + 'aanaaaanaa' + 'RV..V..mmR',
  'R.m...I..R' + 'aaaaaaaaaa' + 'R......m.R',
  'R...,....R' + 'anaaaaaana' + 'RV..V..mmR',
  'R.I..m...R' + 'aaaaggaaaa' + 'R........R',
  'R..,......' + '....xx....' + '..V....V.R',
  'R.m...I...' + '.,..xx..,.' + '.........R',
  'RRR....RRR' + 'RRRRxxRRRR' + 'RRRR..RRRR',
  // (0,1) west dunes     (1,1) the plaza     (2,1) sinkhole ridge
  'RRR....RRR' + 'qqqqxxqqqq' + 'RRRR..RRRR',
  'R...,....R' + 'hhhhxxhhhh' + 'R........R',
  'R.B..m...R' + 'hhhhxxhhhh' + 'R.oooo...R',
  'R....,.B.R' + 'hcchxxhcch' + 'R.o..o.T.R',
  'R.,.......' + 'xxxxxxxxxx' + '..oooo....',
  'R..B..,...' + 'xx.xxxx.xx' + '......,mmR',
  'R.........' + 'x.S.xx.,.x' + '..T......R',
  'RRR....RRR' + 'R..xxxx..R' + 'RRRR..RRRR',
  // (0,2) van camp       (1,2) south beach   (2,2) the pier
  'RRR....RRR' + 'R........R' + 'RRRR..RRRR',
  'R.T......R' + 'R..T.....R' + 'R........R',
  'R...vvv..R' + 'R...,..m.R' + 'R.m......R',
  'R...vvv...' + '..........' + '.........R',
  'R.S.......' + '..........' + '......bbbR',
  'R..,......' + '..........' + '......bb.R',
  'WWWWWWWWWW' + 'WWWWWWWWWW' + 'WWWWWWbbWW',
  'WWWWWWWWWW' + 'WWWWWWWWWW' + 'WWWWWWbbWW',
] };
MAPS.sk = { name: 'SANDCASTLE KEEP', cols: 3, rows: 3, music: 'keep', dungeon: true, rows_: [
  // (0,0) treasury   (1,0) throne room    (2,0) watchtower
  'YYYYYYYYYY' + 'YYYYYYYYYY' + 'YYYYYYYYYY',
  'YJssssssJY' + 'YmssssssmY' + 'YssssssssY',
  'YssssssssY' + 'YsossssosY' + 'YsJssssJsY',
  'YssssssssY' + 'YssssssssY' + 'YssssssssY',
  'YssssssssY' + 'YssssssssY' + 'YssssssssY',
  'YssssssssY' + 'YsossssosY' + 'YsJssssJsY',
  'YJssssssJY' + 'YmssssssmY' + 'YssssssssY',
  'YYYYssYYYY' + 'YYYYssYYYY' + 'YYYYssYYYY',
  // (0,1) armory     (1,1) great hall     (2,1) the moat
  'YYYYssYYYY' + 'YYYUZZUYYY' + 'YYYYkkYYYY',
  'YsssmmsssY' + 'YssssssssY' + 'YssssssssY',
  'YsJssssJsY' + 'YsJssssJsY' + 'YssssssssY',
  'Ysssssssss' + 'kssssssssY' + 'YooooooooY',
  'Ysssssssss' + 'kssssssssY' + 'YooooooooY',
  'YsJssssJsY' + 'YsJssssJsY' + 'YssssssssY',
  'YssssssssY' + 'YssssssssY' + 'YmssssssmY',
  'YYYYYYYYYY' + 'YYYYssYYYY' + 'YYYYssYYYY',
  // (0,2) barracks   (1,2) gatehouse      (2,2) lantern hall
  'YYYYYYYYYY' + 'YYYUssUYYY' + 'YYYYGGYYYY',
  'YssssssssY' + 'YssssssssY' + 'YssssssssY',
  'YsjssssjsY' + 'YsJssssJsY' + 'YssssssssY',
  'Ysssssssss' + 'ssssssssss' + 'sssssssssY',
  'Ysssssssss' + 'ssssssssss' + 'sssssssssY',
  'YssssssssY' + 'YsJssssJsY' + 'YssssssssY',
  'YssssssssY' + 'YssssssssY' + 'YssssssssY',
  'YYYYYYYYYY' + 'YYYYssYYYY' + 'YYYYYYYYYY',
] };
DUNGEONS.sk = { entry: [1, 2, 72, 92], exitRoom: [1, 2], exitTo: ['sh', 1, 0, 72, 82], floor: 's' };
Object.assign(ROOMNAMES, {
  'sk:1,2': 'GATEHOUSE', 'sk:0,2': 'BARRACKS', 'sk:2,2': 'LANTERN HALL', 'sk:1,1': 'GREAT HALL', 'sk:0,1': 'ARMORY',
  'sk:2,1': 'THE MOAT', 'sk:0,0': 'TREASURY', 'sk:2,0': 'WATCHTOWER', 'sk:1,0': 'THRONE ROOM',
});

// ---------- spawns ----------
Object.assign(SPAWNS, {
  'sh:0,0': [
    { t: 'npc', id: 'sam', sprite: 'sam', x: 5, y: 3, cond: s => !s.flags.samFree },
    { t: 'pincher', x: 3, y: 2, cond: s => !s.flags.samFree }, { t: 'pincher', x: 7, y: 5, cond: s => !s.flags.samFree },
    { t: 'knight', x: 6, y: 2, cond: s => !s.flags.samFree }, { t: 'hopper', x: 3, y: 5, cond: s => !s.flags.samFree },
    { t: 'diver', x: 7, y: 2, cond: s => s.flags.samFree }, { t: 'hopper', x: 4, y: 5, cond: s => s.flags.samFree },
  ],
  'sh:1,0': [{ t: 'pincher', x: 2, y: 6 }, { t: 'pincher', x: 7, y: 6 }],
  'sh:2,0': [
    { t: 'npc', id: 'sandy', sprite: 'sandy', x: 3, y: 4 },
    { t: 'item', item: 'photo', photo: 3, x: 8, y: 2, flag: 'ph_sh_garden' },
    { t: 'diver', x: 6, y: 6 },
  ],
  'sh:0,1': [{ t: 'tosser', x: 6, y: 3 }, { t: 'diver', x: 3, y: 5 }, { t: 'hopper', x: 7, y: 5 }],
  'sh:1,1': [
    { t: 'npc', id: 'grit', sprite: 'grit', x: 1.5, y: 2, behind: true },
    { t: 'npc', id: 'mabel', sprite: 'mabel', x: 7.5, y: 2, behind: true },
    { t: 'npc', id: 'mayor', sprite: 'mayor', x: 3, y: 5, wander: true },
    { t: 'npc', id: 'mussel', sprite: 'mussel', x: 8, y: 5 },
  ],
  'sh:2,1': [{ t: 'item', item: 'photo', photo: 4, x: 3, y: 3, flag: 'ph_sh_sink' }, { t: 'knight', x: 7, y: 2 }, { t: 'diver', x: 4, y: 6 }],
  'sh:0,2': [
    { t: 'npc', id: 'jar2', sprite: 'jar', x: 7, y: 4, small: true },
    { t: 'npc', id: 'sam_van', sprite: 'sam', x: 2, y: 2, cond: s => s.flags.samFree },
    { t: 'npc', id: 'brooks_sh', sprite: 'brooks', x: 7, y: 2 },
  ],
  'sh:1,2': [{ t: 'hopper', x: 3, y: 4 }, { t: 'pincher', x: 6, y: 3 }],
  'sh:2,2': [
    { t: 'npc', id: 'bess2', sprite: 'pirate', x: 3, y: 3 },
    { t: 'npc', id: 'pickles2', sprite: 'pirate2', x: 7, y: 5 },
    { t: 'deco', sprite: 'boat', x: 8, y: 6 },
  ],
  // the keep
  'sk:1,2': [{ t: 'pincher', x: 3, y: 2 }, { t: 'pincher', x: 6, y: 5 }, { t: 'hopper', x: 4, y: 3 }],
  'sk:0,2': [
    { t: 'block', x: 3, y: 4 }, { t: 'block', x: 6, y: 5 },
    { t: 'chest', item: 'key', x: 4.5, y: 1, flag: 'sk_c_key1', cond: 'sk_plate' },
    { t: 'pincher', x: 6, y: 2 },
  ],
  'sk:2,2': [
    { t: 'torch', id: 0, x: 4.5, y: 2.5 }, { t: 'torch', id: 1, x: 2, y: 3.5 }, { t: 'torch', id: 2, x: 4.5, y: 6 }, { t: 'torch', id: 3, x: 7, y: 3.5 },
    { t: 'tosser', x: 6, y: 6 },
  ],
  'sk:1,1': [{ t: 'knight', x: 3, y: 3 }, { t: 'knight', x: 6, y: 4 }],
  'sk:0,1': [
    { t: 'chest', item: 'pail', x: 4.5, y: 3.5, flag: 'sk_c_pail', cond: 'clear' },
    { t: 'pincher', x: 3, y: 2 }, { t: 'pincher', x: 6, y: 5 }, { t: 'knight', x: 6, y: 2 },
  ],
  'sk:0,0': [
    { t: 'chest', item: 'shell', x: 2, y: 2, flag: 'sk_c_shell' },
    { t: 'chest', item: 'binoc', x: 7, y: 2, flag: 'sk_c_binoc' },
    { t: 'item', item: 'note2', x: 4.5, y: 4, flag: 'sk_note' },
    { t: 'hopper', x: 3, y: 5 }, { t: 'tosser', x: 6, y: 5 },
  ],
  'sk:2,1': [{ t: 'chest', item: 'key', x: 1, y: 1, flag: 'sk_c_key2' }, { t: 'turret', x: 7, y: 1 }],
  'sk:2,0': [{ t: 'snip2', x: 4, y: 2, cond: s => !s.flags.snip2 }, { t: 'chest', item: 'bigkey', x: 4.5, y: 3, flag: 'sk_c_bigkey', cond: s => s.flags.snip2 }],
  'sk:1,0': [{ t: 'baron', x: 4, y: 3, cond: s => !s.flags.baron }, { t: 'item', item: 'book2', x: 4.5, y: 3, flag: 'book2', cond: s => s.flags.baron }],
});
// fossils hidden under sand mounds (scoop them with the Magic Pail)
const FOSSILS = [{ room: 'sh:0,1', x: 5, y: 2, flag: 'fos1' }, { room: 'sh:1,2', x: 7, y: 2, flag: 'fos2' }, { room: 'sh:2,2', x: 2, y: 2, flag: 'fos3' }];

PHOTOS.push(
  ['PHOTO: "SELFIE WITH GUARD"', 'Chris and a very confused crab soldier, cheek to cheek. Chris dropped this so you\'d know they passed through.'],
  ['PHOTO: "FILTERED?"', 'Olivia holding a cup of sea water up to the light, squinting. Caption on the back: "NOT FILTERED. -O"'],
);
Object.assign(SIGNS, {
  'sh:0,2:2,4': ['SANDHAVEN VAN CAMP\nNorth: Sandhaven Plaza\nPlease keep your sand in the sandbox.'],
  'sh:1,1:2,6': ['SANDHAVEN PLAZA\nWest: Grit\'s General\nEast: Mabel\'s Oven\nNorth: TOWN HALL (now "SNAPSWORTH KEEP")'],
});
