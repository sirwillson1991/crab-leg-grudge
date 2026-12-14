// ===== GAME STATE & WORLD =====
let STATE = null;
const SAVE_KEY = 'delp_beach_save_v1';
function newState() {
  return {
    hero: 'molly', maxHp: 6, hp: 6, dollars: 0, keys: 0, bigKey: false, items: {}, book: false, potion: 0,
    flour: 0, berries: 0, baked: [], shellPieces: 0, photos: [], notes: 0, flags: {}, lowTide: false, starterFed: false,
    pos: { map: 'ow', rx: 1, ry: 0, x: 72, y: 72 }, world: 1, playFrames: 0,
  };
}
function saveGame() {
  STATE.pos = { map: G.map, rx: G.rx, ry: G.ry, x: G.player.x, y: G.player.y };
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(STATE)); } catch (e) { }
}
function loadGame() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.pos) return Object.assign(newState(), s); } catch (e) { }
  return null;
}

const G = {
  mode: 'title', map: 'ow', rx: 1, ry: 0, tiles: {}, ents: [], parts: [], player: null, frame: 0,
  msg: null, choice: null, scroll: null, cut: null, fade: 0, fadeDir: 0, fadeCb: null, shake: 0, flash: 0, toast: null,
  holdItem: null, menu: null, cuts: [], banner: null, titleSel: 0, hasSave: false, completeT: 0, gameOverSel: 0,
};

function buildTiles() {
  G.tiles = {};
  for (const id in MAPS) G.tiles[id] = MAPS[id].rows_.map(r => r.split(''));
  applyFlags();
}
function setRoomTiles(map, rx, ry, from, to) {
  const t = G.tiles[map];
  for (let y = ry * RH; y < ry * RH + RH; y++) for (let x = rx * RW; x < rx * RW + RW; x++) if (from.includes(t[y][x])) t[y][x] = to;
}
function applyFlags() {
  const f = STATE.flags;
  if (f.lh_switch) { setRoomTiles('lh', 2, 1, 'G', '_'); setRoomTiles('lh', 2, 1, 'y', '='); }
  if (f.lh_door_k) setRoomTiles('lh', 1, 1, 'k', '_');
  if (f.lh_door_z) setRoomTiles('lh', 1, 1, 'Z', '_');
  if (f.lh_torches) setRoomTiles('lh', 2, 2, 'G', '_');
  // generic: doors opened in any dungeon (flag 'open:map:rx,ry:ch' -> tile becomes that map's floor)
  for (const k in f) if (f[k] && k.startsWith('open:')) { const [, map, rr, ch] = k.split(':'); const [rx, ry] = rr.split(',').map(Number); if (G.tiles[map]) setRoomTiles(map, rx, ry, ch, floorOf(map)); }
  for (const fn of APPLY_FLAGS) fn(f);
}
const BAKE_HEAL = { cookie: 4, muffin: 8, pie: 40 }, BAKE_NAME = { pie: 'POT PIE' };
// ===== WORLD REGISTRY (new worlds plug in here) =====
// DUNGEONS[map] = { entry:[rx,ry,x,y], exitRoom:[rx,ry], exitTo:[map,rx,ry,x,y], floor:'_' }
const DUNGEONS = { lh: { entry: [1, 2, 72, 92], exitRoom: [1, 2], exitTo: ['ow', 0, 2, 32, 82], floor: '_' } };
const APPLY_FLAGS = [];          // fn(flags) run after map tiles are rebuilt
const ROOM_EVENTS = {};          // 'map:rx,ry' -> fn() run on room entry (intros, boss music...)
const WARP_TILES = { E: () => enterLighthouse() }; // tile char -> fn() when the hero steps on it
const B_ITEMS = {};              // name -> fn() use; order of insertion = menu order
// WORLDS: one entry per world, in play order. ow = overworld map id, van = [map,rx,ry,x,y] respawn/rest spot,
// arrive(): called when the van drives in (cutscene), next = name shown on the complete screen.
const WORLDS = [
  { n: 1, name: 'SUNNY SHORE', ow: 'ow', maps: ['ow', 'lh'], van: ['ow', 1, 0, 72, 72], done: 'w1done' },
];
function worldOf(map) { return WORLDS.find(w => w && w.maps.includes(map)) || WORLDS[0]; }
const MENU_ICONS = [];           // fn(state) -> sprite name or null, extra key items shown in the pause menu
const floorOf = map => (DUNGEONS[map] && DUNGEONS[map].floor) || (MAPS[map] && MAPS[map].dungeon ? '_' : '.');
function tileAt(map, gx, gy) {
  const t = G.tiles[map];
  const dg = DUNGEONS[map];
  if (dg && gy === t.length && gx >= dg.exitRoom[0] * RW + 4 && gx <= dg.exitRoom[0] * RW + 5) return dg.floor;
  if (gy < 0 || gy >= t.length || gx < 0 || gx >= t[0].length) return 'X';
  return t[gy][gx];
}
function tileSolid(ch) {
  const d = TILEDEF[ch]; if (!d) return true;
  if (d.tidal) return !STATE.lowTide;
  return d.solid;
}
const roomKey = () => G.map + ':' + G.rx + ',' + G.ry;
// world px of current room origin
const rox = () => G.rx * RW * TS, roy = () => G.ry * RH * TS;

// box collision with tiles; x,y are room-local px; restrict=true keeps inside room
function boxHitsTiles(x, y, w, h, restrict) {
  const gx0 = Math.floor((x + rox()) / TS), gy0 = Math.floor((y + roy()) / TS);
  const gx1 = Math.floor((x + w - 1 + rox()) / TS), gy1 = Math.floor((y + h - 1 + roy()) / TS);
  for (let gy = gy0; gy <= gy1; gy++) for (let gx = gx0; gx <= gx1; gx++) {
    if (restrict && (gx < G.rx * RW || gx >= G.rx * RW + RW || gy < G.ry * RH || gy >= G.ry * RH + RH)) return true;
    if (tileSolid(tileAt(G.map, gx, gy))) return true;
  }
  return false;
}
function overlap(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
function boxHitsSolidEnts(bx, self) {
  for (const e of G.ents) if (e !== self && e.solid && !e.hidden && overlap(bx, e.box ? e.box() : e)) return e;
  return null;
}
function localTile(px, py) { return tileAt(G.map, Math.floor((px + rox()) / TS), Math.floor((py + roy()) / TS)); }
function setLocalTile(px, py, ch) {
  const gx = Math.floor((px + rox()) / TS), gy = Math.floor((py + roy()) / TS);
  G.tiles[G.map][gy][gx] = ch;
}

// ===== PLAYER =====
function makePlayer(x, y) {
  return { x, y, dir: 'down', walk: 0, moving: false, swing: 0, inv: 0, kt: 0, kx: 0, ky: 0, hidden: false, pushT: 0 };
}
const pbox = p => ({ x: p.x + 3, y: p.y + 7, w: 10, h: 9 });
const phit = p => ({ x: p.x + 2, y: p.y + 2, w: 12, h: 13 });
const DIRV = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

function tryMovePlayer(p, dx, dy) {
  if (!dx && !dy) return true;
  const cur = pbox(p);
  const nCur = solidCount(cur);
  if (nCur > 0) { const nb = pbox(p); nb.x += dx; nb.y += dy; if (solidCount(nb) <= nCur) { p.x += dx; p.y += dy; return true; } return false; }
  const b = pbox(p); b.x += dx; b.y += dy;
  if (!boxHitsTiles(b.x, b.y, b.w, b.h, false) && !boxHitsSolidEnts(b)) { p.x += dx; p.y += dy; return true; }
  return false;
}
function solidCount(b) {
  let n = 0;
  const gx0 = Math.floor((b.x + rox()) / TS), gy0 = Math.floor((b.y + roy()) / TS);
  const gx1 = Math.floor((b.x + b.w - 1 + rox()) / TS), gy1 = Math.floor((b.y + b.h - 1 + roy()) / TS);
  for (let gy = gy0; gy <= gy1; gy++) for (let gx = gx0; gx <= gx1; gx++) if (tileSolid(tileAt(G.map, gx, gy))) n++;
  for (const e of G.ents) if (e.solid && !e.hidden && overlap(b, e.box ? e.box() : e)) n++;
  return n;
}
function isExitZone(b) { const d = DUNGEONS[G.map]; return !!d && G.rx === d.exitRoom[0] && G.ry === d.exitRoom[1] && b.y > 100; }

function updatePlayer() {
  const p = G.player;
  if (p.inv > 0) p.inv--;
  if (G.holdItem) { if (--G.holdItem.t <= 0) G.holdItem = null; return; }
  if (p.kt > 0) { p.kt--; tryMovePlayer(p, p.kx, 0); tryMovePlayer(p, 0, p.ky); checkEdges(); return; }
  if (p.swing > 0) { p.swing--; swordHits(); return; }
  let dx = (KEYS.right ? 1 : 0) - (KEYS.left ? 1 : 0), dy = (KEYS.down ? 1 : 0) - (KEYS.up ? 1 : 0);
  p.moving = !!(dx || dy);
  if (p.moving) {
    // facing: keep current if still held, else pick new
    const held = { up: dy < 0, down: dy > 0, left: dx < 0, right: dx > 0 };
    if (!held[p.dir]) p.dir = dy < 0 ? 'up' : dy > 0 ? 'down' : dx < 0 ? 'left' : 'right';
    const spd = (dx && dy) ? 0.75 : 1.05;
    p.walk++;
    let movedX = true, movedY = true;
    for (let i = 0; i < 2; i++) { // sub-steps for smoothness
      if (dx) movedX = tryMovePlayer(p, dx * spd / 2, 0) && movedX;
      if (dy) movedY = tryMovePlayer(p, 0, dy * spd / 2) && movedY;
    }
    // corner assist
    if (dx && !dy && !movedX) nudge(p, 'y', dx);
    if (dy && !dx && !movedY) nudge(p, 'x', dy);
    // pushing into locked doors
    if ((dx && !movedX) || (dy && !movedY)) { p.pushT++; if (p.pushT > 10) tryUnlock(p); if (p.pushT > 14 && !(dx && dy)) tryPushBlock(p); } else p.pushT = 0;
  } else p.pushT = 0;
  if (pressed('a')) { if (!interact()) startSwing(); }
  else if (pressed('b')) useItem();
  checkEdges();
  // warp tiles
  const fx = p.x + 8, fy = p.y + 12;
  const wch = localTile(fx, fy); if (WARP_TILES[wch]) WARP_TILES[wch]();
}
function nudge(p, axis, dirSign) {
  for (const s of [1, -1]) for (let k = 1; k <= 6; k++) {
    const b = pbox(p);
    if (axis === 'y') { b.y += s * k; b.x += dirSign; } else { b.x += s * k; b.y += dirSign; }
    if (!boxHitsTiles(b.x, b.y, b.w, b.h, false) && !boxHitsSolidEnts(b)) {
      if (axis === 'y') tryMovePlayer(p, 0, s * 0.75); else tryMovePlayer(p, s * 0.75, 0);
      return;
    }
  }
}
function tryPushBlock(p) {
  const [vx, vy] = DIRV[p.dir];
  const pt = { x: p.x + 8 + vx * 11 - 1, y: p.y + 11 + vy * 10 - 1, w: 2, h: 2 };
  const b = G.ents.find(e => e.kind === 'block' && overlap(pt, e));
  if (!b || b.fixed || b.moving) return;
  const nx = b.x + vx * 16, ny = b.y + vy * 16;
  if (boxHitsTiles(nx, ny, 16, 16, true)) return;
  if (G.ents.some(e => e !== b && e.solid && !e.hidden && overlap({ x: nx, y: ny, w: 16, h: 16 }, e))) return;
  b.moving = { tx: nx, ty: ny, vx, vy }; p.pushT = 0; AUDIO.sfx('door');
}
function updateBlock(b) {
  if (!b.moving) return;
  b.x += b.moving.vx; b.y += b.moving.vy;
  if (b.x === b.moving.tx && b.y === b.moving.ty) {
    b.moving = null;
    if (localTile(b.x + 8, b.y + 8) === 'p' && !STATE.flags.lh_plate) {
      STATE.flags.lh_plate = true; b.fixed = true; AUDIO.sfx('secret'); G.shake = 8;
      for (const e of G.ents) if (e.kind === 'chest' && e.hidden) { e.hidden = false; poofAt(e.x, e.y); }
      toast('CLICK! A CHEST APPEARS!');
    }
  }
}
function lightTorch(t) {
  if (t.lit || STATE.flags.lh_torches) return;
  const lit = G.ents.filter(e => e.kind === 'torch' && e.lit).length;
  t.lit = true; AUDIO.sfx('pickup');
  if (t.id !== lit) {
    later(20, () => {
      G.ents.forEach(e => { if (e.kind === 'torch') e.lit = false; });
      AUDIO.sfx('hurt');
      const n = STATE.flags.cwFights || 0; STATE.flags.cwFights = n + 1;
      const lines = CLOCKWISE_FIGHTS[n % CLOCKWISE_FIGHTS.length];
      say(['The torches fizzle out.'].concat(lines));
    });
  } else if (lit === 3) {
    STATE.flags.lh_torches = true; applyFlags(); AUDIO.sfx('secret'); G.shake = 10;
    later(20, () => say(['The gate rumbles open!', STATE.hero === 'molly' ? 'MOLLY: See? Clockwise.' : 'JONATHAN: See? Clockwise.',
      STATE.hero === 'molly' ? 'JONATHAN (from the bag): That\'s what I said.' : 'MOLLY (from the bag): That\'s what I said.']));
  }
}
function tryUnlock(p) {
  const [vx, vy] = DIRV[p.dir];
  const ch = localTile(p.x + 8 + vx * 10, p.y + 11 + vy * 10);
  const def = TILEDEF[ch];
  if (!def || !def.lock) return;
  p.pushT = 0;
  if (G.map !== 'lh') return tryUnlockGeneric(p, ch, def, vx, vy);
  if (def.lock === 'key') {
    if (STATE.keys > 0) { STATE.keys--; STATE.flags.lh_door_k = true; setRoomTiles(G.map, G.rx, G.ry, 'k', '_'); AUDIO.sfx('door'); poofAt(p.x + vx * 16, p.y + vy * 16); }
    else if (!G.msg) say(['It\'s locked. You need a SMALL KEY.']);
  } else if (def.lock === 'bigkey') {
    if (STATE.bigKey) { STATE.flags.lh_door_z = true; setRoomTiles(G.map, G.rx, G.ry, 'Z', '_'); AUDIO.sfx('door'); AUDIO.sfx('secret'); }
    else if (!G.msg) say(['A huge door with a big keyhole. You need the BIG KEY.']);
  }
}
// keys are per dungeon: STATE.dkeys[map], big keys STATE.bigKeys[map]
function dKeys(map) { STATE.dkeys = STATE.dkeys || {}; return STATE.dkeys[map] || 0; }
function hasBigKey(map) { return map === 'lh' ? STATE.bigKey : !!(STATE.bigKeys && STATE.bigKeys[map]); }
function tryUnlockGeneric(p, ch, def, vx, vy) {
  const flag = 'open:' + G.map + ':' + G.rx + ',' + G.ry + ':' + ch;
  if (def.lock === 'key') {
    if (dKeys(G.map) > 0) { STATE.dkeys[G.map]--; }
    else { if (!G.msg) say(['It\'s locked. You need a SMALL KEY.']); return; }
  } else if (def.lock === 'bigkey') {
    if (!hasBigKey(G.map)) { if (!G.msg) say(['A huge door with a big keyhole. You need this dungeon\'s BIG KEY.']); return; }
    AUDIO.sfx('secret');
  } else return;
  STATE.flags[flag] = true; setRoomTiles(G.map, G.rx, G.ry, ch, floorOf(G.map)); AUDIO.sfx('door'); poofAt(p.x + vx * 16, p.y + vy * 16);
}
function checkEdges() {
  const p = G.player, cx = p.x + 8, cy = p.y + 10;
  if (isExitZone(pbox(p)) && cy > PLAY_H) { exitLighthouse(); return; }
  let dx = 0, dy = 0;
  if (cx < 0) dx = -1; else if (cx >= W) dx = 1; else if (cy < 0) dy = -1; else if (cy >= PLAY_H) dy = 1;
  if (dx || dy) startScroll(dx, dy);
}
function swordBox(p) {
  switch (p.dir) {
    case 'down': return { x: p.x + 2, y: p.y + 12, w: 12, h: 15 };
    case 'up': return { x: p.x + 2, y: p.y - 11, w: 12, h: 15 };
    case 'right': return { x: p.x + 11, y: p.y + 3, w: 15, h: 12 };
    default: return { x: p.x - 10, y: p.y + 3, w: 15, h: 12 };
  }
}
function startSwing() { const p = G.player; p.swing = 14; p.hitSet = new Set(); AUDIO.sfx('sword'); cutBushes(); }
function cutBushes() {
  const p = G.player, sb = swordBox(p);
  const pts = [[sb.x + sb.w / 2, sb.y + sb.h / 2], [sb.x + 2, sb.y + 2], [sb.x + sb.w - 2, sb.y + sb.h - 2]];
  const done = new Set();
  for (const [x, y] of pts) {
    if (x < 0 || y < 0 || x >= W || y >= PLAY_H) continue;
    const ch = localTile(x, y), def = TILEDEF[ch];
    const key = Math.floor(x / 16) + ',' + Math.floor(y / 16);
    if (def && def.cut && !done.has(key)) {
      done.add(key);
      const tx = Math.floor(x / 16) * 16, ty = Math.floor(y / 16) * 16;
      G.cuts.push({ x: tx, y: ty, ch });
      setLocalTile(x, y, (TILEDEF[ch].cutTo) || (MAPS[G.map].dungeon ? floorOf(G.map) : '.'));
      for (let i = 0; i < 6; i++) G.parts.push({ x: tx + 8, y: ty + 8, vx: (Math.random() - 0.5) * 3, vy: -Math.random() * 2.5, t: 24, c: 2, g: 0.15 });
      randomDrop(tx + 4, ty + 4, 0.14, 0.22, 0.12);
    }
  }
}
function swordHits() {
  const p = G.player;
  if (p.swing > 11 || p.swing < 3) return;
  const sb = swordBox(p);
  for (const e of G.ents) if (e.kind === 'torch' && !p.hitSet.has(e) && overlap(sb, e)) { p.hitSet.add(e); lightTorch(e); }
  for (const e of G.ents) {
    if (!e.enemy || e.dead || e.hidden || p.hitSet.has(e)) continue;
    if (overlap(sb, e.hbox ? e.hbox() : e)) { p.hitSet.add(e); hitEnemy(e, 1, p.x + 8, p.y + 8, 'sword'); }
  }
}
function hurtPlayer(dmg, fx, fy) {
  const p = G.player;
  if (p.inv > 0 || G.mode !== 'play' || G.holdItem) return;
  STATE.hp -= dmg; p.inv = 60; AUDIO.sfx('hurt'); G.shake = 6;
  const dx = p.x + 8 - fx, dy = p.y + 8 - fy, d = Math.hypot(dx, dy) || 1;
  p.kx = dx / d * 2.5; p.ky = dy / d * 2.5; p.kt = 8; p.swing = 0;
  if (STATE.hp <= 0) {
    if (STATE.potion > 0) {
      STATE.potion = 0; STATE.hp = STATE.maxHp; AUDIO.sfx('heal'); G.flash = 20;
      toast('THE FIZZY POTION REVIVES YOU!');
    } else { STATE.hp = 0; G.mode = 'gameover'; G.gameOverSel = 0; AUDIO.play(''); AUDIO.sfx('boom'); }
  }
}
function heal(halves) { STATE.hp = Math.min(STATE.maxHp, STATE.hp + halves); }

// ===== ITEMS =====
function useItem() {
  if (!STATE.items.disc) return;
  if (G.ents.some(e => e.kind === 'disc')) return;
  const p = G.player, [vx, vy] = DIRV[p.dir];
  G.ents.push({ kind: 'disc', x: p.x + 4, y: p.y + 4, w: 8, h: 8, vx: vx * 3.2, vy: vy * 3.2, dist: 0, back: false, carry: [], hitSet: new Set() });
  AUDIO.sfx('disc');
}
function updateDisc(d) {
  const p = G.player;
  if (!d.back) {
    d.x += d.vx; d.y += d.vy; d.dist += 3.2;
    const cx = d.x + 4, cy = d.y + 4, ch = localTile(cx, cy);
    if (TILEDEF[ch] && TILEDEF[ch].sw) { triggerSwitch(); d.back = true; }
    else if (d.dist > 72 || cx < 0 || cy < 0 || cx > W || cy > PLAY_H || (tileSolid(ch) && !(TILEDEF[ch] && TILEDEF[ch].water))) { d.back = true; if (tileSolid(ch)) AUDIO.sfx('clink'); }
  } else {
    const tx = p.x + 4, ty = p.y + 4, dx = tx - d.x, dy = ty - d.y, dist = Math.hypot(dx, dy);
    if (dist < 6) { d.dead = true; for (const c of d.carry) collect(c); return; }
    d.x += dx / dist * 3.6; d.y += dy / dist * 3.6;
  }
  for (const e of G.ents) {
    if (e.dead || e.hidden) continue;
    if (e.enemy && !d.hitSet.has(e) && overlap(d, e.hbox ? e.hbox() : e)) {
      d.hitSet.add(e); hitEnemy(e, 1, d.x + 4, d.y + 4, 'disc'); d.back = true;
    } else if (e.kind === 'pickup' && !e.static && overlap(d, e)) { e.dead = true; d.carry.push(e); }
  }
  for (const c of d.carry) { c.x = d.x; c.y = d.y; }
}
function triggerSwitch() {
  if (STATE.flags.lh_switch) return;
  STATE.flags.lh_switch = true; applyFlags(); AUDIO.sfx('secret'); G.shake = 10;
  for (let i = 0; i < 12; i++) G.parts.push({ x: 72 + Math.random() * 16, y: 32 + Math.random() * 48, vx: 0, vy: -0.5, t: 30, c: 0 });
  toast('A BRIDGE RISES! THE GATE OPENS!');
}

// ===== PICKUPS / DROPS =====
function randomDrop(x, y, ph = 0.18, pd = 0.25, pb = 0) {
  const r = Math.random();
  if (r < ph) spawnPickup('heart', x, y);
  else if (r < ph + pd) spawnPickup(Math.random() < 0.15 ? 'dollar5' : 'dollar', x, y);
  else if (r < ph + pd + pb) spawnPickup('berry', x, y);
}
function spawnPickup(item, x, y, extra) {
  G.ents.push(Object.assign({ kind: 'pickup', item, x, y, w: 8, h: 8, t: 600 }, extra || {}));
}
const ITEM_SPR = { heart: 'i_heartF', dollar: 'i_dollar', dollar5: 'i_dollar', berry: 'i_berry', shell: 'i_shell', photo: 'i_photo', note: 'i_note', key: 'i_key', bigkey: 'i_bigkey', disc: 'i_disc', heartc: 'i_heartF', book: 'i_book', clapper: 'i_clapper', dollars20: 'i_dollar' };
function collect(e) {
  e.dead = true;
  switch (e.item) {
    case 'heart': heal(2); AUDIO.sfx('pickup'); break;
    case 'dollar': STATE.dollars = Math.min(999, STATE.dollars + 1); AUDIO.sfx('coin'); break;
    case 'dollar5': STATE.dollars = Math.min(999, STATE.dollars + 5); AUDIO.sfx('coin'); break;
    case 'berry': STATE.berries = Math.min(9, STATE.berries + 1); AUDIO.sfx('pickup'); toast('+1 BERRIES'); break;
    default: getItem(e.item, e);
  }
}
function getItem(item, src) {
  if (src && src.flag) STATE.flags[src.flag] = true;
  G.holdItem = { spr: ITEM_SPR[item], t: 50 };
  AUDIO.sfx('fanfare');
  const hero = STATE.hero === 'molly' ? 'MOLLY' : 'JONATHAN';
  switch (item) {
    case 'shell': {
      STATE.shellPieces++;
      if (STATE.shellPieces % 4 === 0) { STATE.maxHp += 2; STATE.hp = STATE.maxHp; say(['You found a HEART SHELL! That makes four!', 'Your hearts grow by one!']); }
      else say(['You found a HEART SHELL! (' + (STATE.shellPieces % 4) + ' of 4)', 'Collect four to gain a whole new heart.']);
      break;
    }
    case 'photo': {
      const ph = PHOTOS[src.photo]; STATE.photos.push(src.photo);
      say([ph[0] + '\n' + ph[1], 'Photos found: ' + STATE.photos.length + ' of ' + PHOTOS.length + '. View them from the menu.']);
      break;
    }
    case 'note':
      STATE.notes++;
      say(['A NOTE, in kid handwriting:\n"I\'M OK. I\'M HIDING IN THE CRAB\'S TREASURE PILE. THE CRAB SNORES. -NORA"',
        STATE.hero === 'molly' ? 'MOLLY: Nora went with them! Hang on, sweetheart. We\'re coming.' : 'JONATHAN: Nora\'s with them. Smart kid. Snoring crab... good to know.']);
      break;
    case 'key': if (G.map !== 'lh') { STATE.dkeys = STATE.dkeys || {}; STATE.dkeys[G.map] = dKeys(G.map) + 1; } else STATE.keys++; say(['You got a SMALL KEY! Walk into a locked door to open it.']); break;
    case 'bigkey': STATE.bigKey = true; say(['You got the BIG KEY! It opens the giant door up to the LAMP ROOM.']); break;
    case 'disc': STATE.items.disc = true; say(['You got the FLYING DISC!', 'Press B (X key) to throw it. It stuns crabs, grabs pickups, and hits switches you can\'t reach!',
      STATE.hero === 'molly' ? 'MOLLY: The boys lost three of these last summer. Finally, one comes back.' : 'JONATHAN: Aerodynamically, this is a wing. Practically, this is a weapon.']); break;
    case 'dollars20': STATE.dollars = Math.min(999, STATE.dollars + 20); say(['You found 20 SAND DOLLARS!']); break;
    case 'heartc': STATE.maxHp += 2; STATE.hp = STATE.maxHp; say(['You got a HEART CONTAINER! Your hearts grow by one!']); break;
    case 'book': gotBook(); break;
  }
}

// ===== ENTITIES / ROOM =====
function spawnRoom() {
  G.ents = []; G.parts = []; G.banner = null;
  STATE.visited = STATE.visited || {}; STATE.visited[roomKey()] = 1;
  if (G.mode === 'play') saveGame();
  const list = SPAWNS[roomKey()] || [];
  for (const s of list) {
    if (typeof s.cond === 'function' && !s.cond(STATE)) continue;
    if (s.low && !STATE.lowTide) continue;
    const x = s.x * 16, y = s.y * 16;
    if (s.t === 'npc') G.ents.push({ kind: 'npc', id: s.id, spr: s.sprite, x, y, w: 16, h: 16, solid: true, wander: s.wander, behind: s.behind, small: s.small, t: 0, dir: 'down' });
    else if (s.t === 'deco') G.ents.push({ kind: 'deco', spr: s.sprite, x, y, w: 16, h: 16 });
    else if (s.t === 'item') { if (!STATE.flags[s.flag]) spawnPickup(s.item, x + 4, y + 4, { static: true, flag: s.flag, photo: s.photo, t: Infinity }); }
    else if (s.t === 'chest') {
      const hidden = !STATE.flags[s.flag] && ((s.cond === 'clear') || (s.cond === 'plate' && !STATE.flags.lh_plate));
      G.ents.push({ kind: 'chest', x, y, w: 16, h: 16, solid: true, item: s.item, flag: s.flag, open: !!STATE.flags[s.flag], hidden, cond: s.cond });
    }
    else if (s.t === 'block') G.ents.push({ kind: 'block', x, y, w: 16, h: 16, solid: true, fixed: s.fixed, push: 0 });
    else if (s.t === 'torch') G.ents.push({ kind: 'torch', id: s.id, x, y, w: 16, h: 16, solid: true, lit: !!STATE.flags.lh_torches });
    else if (s.t === 'sign') { }
    else if (ENEMIES[s.t]) G.ents.push(makeEnemy(s.t, x, y));
  }
  // room events
  const k = roomKey();
  if (MAPS[G.map].dungeon && ROOMNAMES[k]) banner(ROOMNAMES[k]);
  if (ROOM_EVENTS[k]) { ROOM_EVENTS[k](); return; }
  if (k === 'lh:1,0' && !STATE.flags.brute) {
    AUDIO.play('boss');
    later(20, () => say(['The LAMP ROOM! A giant hermit crab glares out of an enormous sand bucket.', 'BUCKET BRUTE: BRRRRUTE!']));
  } else if (k === 'lh:2,0' && !STATE.flags.snip1) {
    AUDIO.play('boss');
    later(20, () => say(['SERGEANT SNIP: HALT! By order of LORD SNAPSWORTH, nobody passes! Especially not the CRAB-LEG EATER!',
      STATE.hero === 'jon' ? 'JONATHAN: I\'ve only eaten, like, four crabs. Total. This week.' : 'MOLLY: He\'s in the bag. Take it up with me, Sergeant.',
      'SERGEANT SNIP: SNIP SNIP! Have at you!']));
  } else playRoomMusic();
  if (k === 'lh:2,2' && !STATE.flags.lh_torches && !STATE.flags.torchIntro) {
    STATE.flags.torchIntro = true;
    later(15, () => say(['Words are carved in the floor:\n"LIGHT THE TORCHES CLOCKWISE, STARTING AT THE TOP."',
      STATE.hero === 'molly' ? 'MOLLY: Clockwise. Easy.' : 'JONATHAN: Clockwise. Easy.',
      STATE.hero === 'molly' ? 'JONATHAN (from the bag): Which clockwise, though?' : 'MOLLY (from the bag): Don\'t start.',
      'Hit the torches with your sword to light them.']));
  }
  if (k === 'lh:0,2' && !STATE.flags.lh_plate && !STATE.flags.plateIntro) {
    STATE.flags.plateIntro = true;
    later(15, () => say([STATE.hero === 'molly' ? 'MOLLY: A cooler! And a floor switch. Walk into the cooler to push it.' : 'JONATHAN: Pressure plate. And a conveniently heavy cooler. Walk into it to push.', 'If the cooler gets stuck, leave the room and come back to reset it.']));
  }
}
function playRoomMusic() {
  const k = roomKey();
  if (MAPS[G.map].musicFor) { AUDIO.play(MAPS[G.map].musicFor(k)); return; }
  if (G.map === 'lh') AUDIO.play('dungeon');
  else if (k === 'ow:2,1') AUDIO.play('under');
  else if (k === 'ow:2,0' || k === 'ow:3,0' || k === 'ow:1,0') AUDIO.play('village');
  else AUDIO.play('beach');
}
function restoreCuts() {
  for (const c of G.cuts) { const gx = G.rx * RW + c.x / 16, gy = G.ry * RH + c.y / 16; G.tiles[G.map][gy][gx] = c.ch; }
  G.cuts = [];
}
function startScroll(dx, dy) {
  const nrx = G.rx + dx, nry = G.ry + dy, m = MAPS[G.map];
  if (nrx < 0 || nry < 0 || nrx >= m.cols || nry >= m.rows) { // clamp
    const p = G.player; p.x = Math.max(-7, Math.min(W - 9, p.x)); p.y = Math.max(-9, Math.min(PLAY_H - 11, p.y)); return;
  }
  G.ents = G.ents.filter(e => e.kind === 'disc' && false);
  const p = G.player;
  // same world position, expressed in the new room's coordinates (already collision-checked)
  const bx = p.x - dx * W, by = p.y - dy * PLAY_H;
  G.scroll = { dx, dy, t: 0, n: dx ? 40 : 32, fromRx: G.rx, fromRy: G.ry, sx: p.x, sy: p.y, bx, by, ex: bx + dx * 10, ey: by + dy * 10 };
  restoreCuts();
}
function updateScroll() {
  const s = G.scroll; s.t++;
  const p = G.player, pr = Math.min(1, s.t / s.n);
  // slide the player along with the camera, then a few steps into the new room
  p.x = s.sx + (s.ex - s.sx) * pr; p.y = s.sy + (s.ey - s.sy) * pr;
  p.walk++;
  if (s.t >= s.n) {
    G.rx += s.dx; G.ry += s.dy; G.scroll = null;
    p.x = s.bx; p.y = s.by;
    spawnRoom();
    // walk inward only as far as nothing solid is in the way
    for (let i = 0; i < 10; i++) if (!tryMovePlayer(p, s.dx, s.dy)) break;
    // never start a room inside an enemy, NPC or object
    const pb = pbox(p);
    G.ents = G.ents.filter(e => !(e.enemy && overlap(pb, e.hbox ? e.hbox() : e) && !ENEMIES[e.type].boss));
    for (const e of G.ents) if (e.kind === 'npc' && overlap(pb, e)) { e.x -= s.dx * 24; e.y -= s.dy * 24; }
  }
}
function warpTo(map, rx, ry, x, y, dir) {
  G.mode = 'fade'; G.fade = 0; G.fadeDir = 1;
  G.fadeCb = () => {
    restoreCuts();
    G.map = map; G.rx = rx; G.ry = ry; G.player.x = x; G.player.y = y; G.player.dir = dir || G.player.dir;
    G.player.kt = 0; G.player.swing = 0; spawnRoom();
  };
}
function enterLighthouse() {
  if (!STATE.flags.lhIntro) { STATE.flags.lhIntro = true; G.afterFade = () => say(['THE OLD LIGHTHOUSE', STATE.hero === 'molly' ? 'MOLLY: Creepy. Smells like low tide and bad decisions.' : 'JONATHAN: Load-bearing seaweed. Classic design flaw.']); }
  warpTo('lh', 1, 2, 72, 92, 'up');
}
function exitLighthouse() { const d = DUNGEONS[G.map] || DUNGEONS.lh, t = d.exitTo; warpTo(t[0], t[1], t[2], t[3], t[4], 'down'); }
function enterDungeon(map) { const e = DUNGEONS[map].entry; warpTo(map, e[0], e[1], e[2], e[3], 'up'); }

// ===== INTERACTION =====
function interact() {
  const p = G.player, [vx, vy] = DIRV[p.dir];
  const px = p.x + 8 + vx * 13, py = p.y + 9 + vy * 14;
  const pt = { x: px - 2, y: py - 2, w: 4, h: 4 };
  for (const e of G.ents) {
    if (e.hidden || e.dead) continue;
    if ((e.kind === 'npc' || e.kind === 'chest') && overlap(pt, e)) return doInteract(e);
  }
  // across a counter
  const ch = localTile(px, py);
  if (ch === 'c') {
    const pt2 = { x: pt.x + vx * 16, y: pt.y + vy * 16, w: 4, h: 4 };
    for (const e of G.ents) if (e.kind === 'npc' && overlap(pt2, e)) return doInteract(e);
  }
  if (ch === 'S') {
    const tx = Math.floor(px / 16), ty = Math.floor(py / 16);
    say(SIGNS[roomKey() + ':' + tx + ',' + ty] || ['The sign is too sandy to read.']); return true;
  }
  if (ch === 'K') { ringBell(); return true; }
  if (ch === 'v') { vanMenu(); return true; }
  return false;
}
function doInteract(e) {
  if (e.kind === 'chest') {
    if (e.open) return false;
    e.open = true; STATE.flags[e.flag] = true; AUDIO.sfx('door');
    getItem(e.item, e);
    return true;
  }
  // face player
  const p = G.player;
  if (!e.behind && !e.small) { const dx = p.x - e.x, dy = p.y - e.y; e.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); }
  const pages = (TALK[e.id] || (() => ['...']))(STATE, e._n || 0);
  switch (e.id) {
    case 'baker': say(pages, () => { STATE.flags.bakerMet = true; bakeMenu(); }); break;
    case 'shop': say(pages, shopMenu); break;
    case 'jar': say(pages, jarMenu); break;
    case 'brooks': say(pages, () => {
      STATE.flags.brooks = true; STATE.flags.clapper = true;
      G.holdItem = { spr: 'i_clapper', t: 50 }; AUDIO.sfx('fanfare');
      say(['You got the BELL CLAPPER! Ring the TIDE BELL on the boardwalk pier to bring on low tide.'], () => {
        poofAt(e.x, e.y); e.dead = true; G.ents.forEach(x => { if (x.kind === 'deco') x.dead = true; });
      });
    }); break;
    case 'brooks_van': say(pages, () => {
      if (STATE.flags.brooksDug) return say(['BROOKS: Nothing yet. Come back after you rest!']);
      STATE.flags.brooksDug = true;
      if (Math.random() < 0.5) { STATE.dollars += 5; AUDIO.sfx('coin'); say(['BROOKS: I found 5 SAND DOLLARS! You can have them.']); }
      else { STATE.berries = Math.min(9, STATE.berries + 1); AUDIO.sfx('pickup'); say(['BROOKS: I found BERRIES! They were only a little bit sandy.']); }
    }); break;
    default: say(pages);
  }
  return true;
}
function ringBell() {
  if (!STATE.flags.clapper) return say(['The TIDE BELL. Its clapper is missing!']);
  choose(STATE.lowTide ? 'RING THE BELL? (HIGH TIDE)' : 'RING THE BELL? (LOW TIDE)', ['RING IT', 'NOT NOW'], i => {
    if (i !== 0) return;
    STATE.lowTide = !STATE.lowTide; AUDIO.sfx('bell'); G.shake = 20; G.flash = 10;
    STATE.flags.rungOnce = true;
    say([STATE.lowTide ? 'DONG! The tide rolls OUT. It\'s LOW TIDE! Sandbars and tide pools appear.' : 'DONG! The tide rolls back IN.']);
  });
}
function vanMenu() {
  choose('THE VAN', ['REST & SAVE', 'NEVERMIND'], i => {
    if (i !== 0) return;
    STATE.hp = STATE.maxHp; if (STATE.book) STATE.potion = 1; STATE.flags.brooksDug = false;
    G.fade = 0; AUDIO.sfx('heal');
    saveGame();
    say(['You rest in the van. The seats smell like sunscreen and 1985.', 'Hearts refilled' + (STATE.book ? ', potion refilled' : '') + '. GAME SAVED!']);
  });
}
function bakeMenu() {
  choose('BAKE WHAT?  FLOUR:' + STATE.flour + ' BERRY:' + STATE.berries, ['COOKIE (1 FLOUR)', 'MUFFIN (FLOUR+BERRY)', 'NEVERMIND'], i => {
    if (i === 2) return;
    if (STATE.baked.length >= (STATE.bagMax || 4)) return say(['Your basket is full of baked goods! (' + (STATE.bagMax || 4) + ' max) Eat one first.']);
    const need = i === 0 ? { flour: 1 } : { flour: 1, berries: 1 };
    for (const k in need) if (STATE[k] < need[k]) return say(['Not enough ingredients. The Shell Shop next door sells FLOUR and BERRIES.']);
    for (const k in need) STATE[k] -= need[k];
    const item = i === 0 ? 'cookie' : 'muffin';
    STATE.baked.push(item); AUDIO.sfx('bake');
    G.holdItem = { spr: 'i_' + item, t: 50 };
    const line = STATE.hero === 'molly' ? 'MOLLY: Butter, love, and a pinch of chaos.' : 'JONATHAN: Baking is just chemistry you can eat. Molly says I over-measure.';
    say([line, 'You baked a ' + item.toUpperCase() + '! Eat it from the MENU (START/ENTER) to heal ' + (i === 0 ? 2 : 4) + ' hearts.']);
  });
}
function shopMenu() {
  const opts = [['FLOUR 5$', 5, 'flour'], ['BERRIES 5$', 5, 'berries']];
  if (!STATE.flags.wig) opts.push(['HAIRY CHEST WIG 20$', 20, 'wig']);
  opts.push(['BYE', 0, null]);
  choose('SAND DOLLARS: ' + STATE.dollars, opts.map(o => o[0]), i => {
    const o = opts[i]; if (!o[2]) return say(['SHELLY: Come back soon!']);
    if (STATE.dollars < o[1]) return say(['SHELLY: Ooh, not enough sand dollars, hon. Crabs and bushes drop \'em!']);
    if ((o[2] === 'flour' && STATE.flour >= 9) || (o[2] === 'berries' && STATE.berries >= 9)) return say(['You can\'t carry any more of that.']);
    STATE.dollars -= o[1]; AUDIO.sfx('coin');
    if (o[2] === 'wig') {
      STATE.flags.wig = true; G.holdItem = { spr: 'i_wig', t: 50 }; AUDIO.sfx('fanfare');
      say(['You bought the HAIRY CHEST WIG!', 'It does absolutely nothing.', STATE.hero === 'jon' ? 'JONATHAN: Frankly, I don\'t need it.' : 'MOLLY: Jonathan is going to be so offended.']);
    }
    else { STATE[o[2]]++; say(['SHELLY: Thanks! Anything else?'], shopMenu); }
  });
}
function jarMenu() {
  if (STATE.starterFed) return;
  if (STATE.flour < 1) return say([STATE.hero === 'molly' ? 'MOLLY: It needs FLOUR. I\'ll grab some at the Shell Shop.' : 'JONATHAN: It needs FLOUR. Feeding yeast is a solved problem. I just need the inputs.']);
  choose('FEED IT 1 FLOUR?', ['YES', 'NO'], i => {
    if (i) return;
    STATE.flour--; STATE.starterFed = true; AUDIO.sfx('heal');
    say(['The starter burps happily. Olivia\'s sourdough lives on!']);
  });
}
