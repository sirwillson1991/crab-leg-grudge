// ===== WORLD 2: SANDHAVEN — logic, quests, enemies, cutscenes =====
const heroN = () => STATE.hero === 'molly' ? 'MOLLY' : 'JONATHAN';
const otherN = () => STATE.hero === 'molly' ? 'JONATHAN' : 'MOLLY';
const byHero = (m, j) => STATE.hero === 'molly' ? m : j;
const inW2 = () => G.map === 'sh' || G.map === 'sk';

WORLDS.push({ n: 2, name: 'SANDHAVEN', ow: 'sh', maps: ['sh', 'sk'], van: ['sh', 0, 2, 72, 66], done: 'w2done', arrive: () => roadTripCut() });
MAPS.sh.musicFor = k => (k === 'sh:1,1' || k === 'sh:0,2') ? 'village' : 'sandhaven';
MAPS.sk.musicFor = () => 'keep';

// ---------- permanent tile changes ----------
APPLY_FLAGS.push(f => {
  if (f.gateOpen) setRoomTiles('sh', 1, 0, 'g', 'e');
  if (f.sk_torches) setRoomTiles('sk', 2, 2, 'G', 's');
  for (const k in f) if (f[k] && k.startsWith('pit:')) { const [, map, xy] = k.split(':'); const [gx, gy] = xy.split(',').map(Number); if (G.tiles[map]) G.tiles[map][gy][gx] = floorOf(map); }
});

// ---------- the keep gate ----------
WARP_TILES.e = () => {
  if (!STATE.flags.skIntro) {
    STATE.flags.skIntro = true;
    G.afterFade = () => say(['SANDCASTLE KEEP', byHero('MOLLY: It\'s beautiful. It\'s also definitely full of crabs.', 'JONATHAN: Load-bearing sand. Bold. Stupid, but bold.')]);
  }
  enterDungeon('sk');
};
const _interactW2 = interact;
interact = function () {
  const p = G.player, [vx, vy] = DIRV[p.dir];
  const ch = localTile(p.x + 8 + vx * 13, p.y + 9 + vy * 14);
  if (ch === 'g' && G.map === 'sh') {
    if (!STATE.items.fkey) { say(['A huge gate carved like a DINOSAUR SKULL. In the middle is a keyhole shaped like a big curved CLAW.', byHero('MOLLY: Sam would love this.', 'JONATHAN: That\'s a raptor claw keyhole. Or a chicken. Sam would know.')]); return true; }
    STATE.flags.gateOpen = true; applyFlags(); AUDIO.sfx('door'); AUDIO.sfx('secret'); G.shake = 30;
    say(['The RAPTOR CLAW fits! With a deep grinding roar, the dinosaur jaws swing open.', byHero('MOLLY: Sam is going to be unbearable about this.', 'JONATHAN: Sam is going to be unbearable about this.')]);
    return true;
  }
  return _interactW2();
};

// ---------- Magic Pail ----------
B_ITEMS.pail = () => usePail();
B_ICON.pail = () => STATE.pailFull ? 'i_pailF' : 'i_pail';
const BOSS_ROOMS = { 'sk:1,0': 1 };
function usePail() {
  const p = G.player, [vx, vy] = DIRV[p.dir];
  const px = p.x + 8 + vx * 13, py = p.y + 9 + vy * 14, ch = localTile(px, py), d = TILEDEF[ch] || {};
  const tx = Math.floor(px / 16), ty = Math.floor(py / 16);
  p.swing = 0; G.holdItem = { spr: STATE.pailFull ? 'i_pailF' : 'i_pail', t: 12 };
  const dust = c => { for (let i = 0; i < 8; i++) G.parts.push({ x: tx * 16 + 8, y: ty * 16 + 8, vx: (Math.random() - 0.5) * 2.4, vy: -Math.random() * 2.2, t: 22, c, g: 0.15 }); };
  if (px < 0 || py < 0 || px >= W || py >= PLAY_H) return;
  if (!STATE.pailFull) {
    if (d.scoop) {
      G.cuts.push({ x: tx * 16, y: ty * 16, ch });
      setLocalTile(px, py, floorOf(G.map)); STATE.pailFull = true; AUDIO.sfx('hit'); dust(1);
      const fz = FOSSILS.find(f => f.room === roomKey() && f.x === tx && f.y === ty);
      if (fz && !STATE.flags[fz.flag]) { spawnPickup('fossil', tx * 16 + 4, ty * 16 + 4, { static: true, flag: fz.flag, t: Infinity }); AUDIO.sfx('secret'); }
      return;
    }
    if (d.pit) toast('THE PAIL IS EMPTY. SCOOP A SAND PILE FIRST!');
    else AUDIO.sfx('clink');
    return;
  }
  if (d.pit) {
    const gx = G.rx * RW + tx, gy = G.ry * RH + ty;
    if (BOSS_ROOMS[roomKey()]) G.cuts.push({ x: tx * 16, y: ty * 16, ch });
    else STATE.flags['pit:' + G.map + ':' + gx + ',' + gy] = true;
    setLocalTile(px, py, floorOf(G.map)); STATE.pailFull = false; AUDIO.sfx('pickup'); dust(1);
    if (!STATE.flags.firstFill) { STATE.flags.firstFill = true; toast('FILLED! THE MAGIC PAIL PACKS SAND ROCK-HARD.'); }
    return;
  }
  STATE.pailFull = false; dust(1); AUDIO.sfx('swap'); toast('YOU DUMPED THE SAND OUT.');
}

// ---------- items ----------
const _getItemW2 = getItem;
getItem = function (item, src) {
  const own = { pail: 1, fossil: 1, fkey: 1, glass: 1, binoc: 1, book2: 1, note2: 1, bigkey: G.map !== 'lh' };
  if (!own[item]) return _getItemW2(item, src);
  if (src && src.flag) STATE.flags[src.flag] = true;
  G.holdItem = { spr: ITEM_SPR[item], t: 50 }; AUDIO.sfx('fanfare');
  switch (item) {
    case 'pail': STATE.items.pail = true; STATE.bItem = 'pail';
      say(['You got the MAGIC PAIL!', 'Press B facing a SAND PILE to scoop it up. Press B facing a HOLE to fill it in. Swap B items in the MENU.',
        byHero('MOLLY: I have bought eleven of these at gas stations. None of them were magic.', 'JONATHAN: Infinite-density sand compression. In a bucket. I have so many questions.')]); break;
    case 'fossil': STATE.fossils = (STATE.fossils || 0) + 1;
      say(['You found a FOSSIL! (' + STATE.fossils + ' of 3)', STATE.fossils >= 3 ? 'That\'s all three! Bring them to Sam at the van.' : 'Sam wants all three. The crabs buried them under sand piles.']); break;
    case 'fkey': STATE.items.fkey = true; break;
    case 'glass': STATE.items.glass = true; break;
    case 'binoc': STATE.items.binoc = true;
      say(['You found CHRIS\'S BINOCULARS!', 'A sticky note on them says: "CONFISCATED. NO BIRD WATCHING ON DUTY. -MGMT"', byHero('MOLLY: Chris will want these back. Desperately.', 'JONATHAN: I\'ll hold onto these. For Chris. Mostly for Chris.')]); break;
    case 'note2': STATE.notes++;
      say(['A NOTE, in kid handwriting:\n"THE CRAB IS TAKING US UNDER THE SEA IN A SUBMARINE SHAPED LIKE A SNAIL. I PACKED SNACKS. -NORA"',
        'MOLLY: Under the SEA? How are we supposed to follow them underwater?', 'JONATHAN: Give me a van, a pirate, and an afternoon.']); break;
    case 'bigkey': STATE.bigKeys = STATE.bigKeys || {}; STATE.bigKeys[G.map] = true; say(['You got the BIG KEY! It opens the giant door to the THRONE ROOM.']); break;
    case 'book2': gotBook2(); break;
  }
};
MENU_ICONS.push(s => s.items.fkey ? 'i_fkey' : null, s => s.items.binoc ? 'i_binoc' : null, s => s.items.glass ? 'i_glass' : null, s => s.book2 ? 'i_book2' : null);

// ---------- enemies ----------
ENEMIES.knight = { hp: 3, dmg: 1, spr: 'knight', init(e) { e.face = 1; e.t = 30; e.vx = 0; e.vy = 0; },
  update(e) {
    const p = G.player;
    e.face = p.x > e.x ? 1 : -1;
    if (--e.t <= 0) { e.t = 50 + Math.random() * 40; const a = Math.atan2(p.y - e.y, p.x - e.x); const go = Math.random() < 0.75; e.vx = go ? Math.cos(a) * 0.4 : 0; e.vy = go ? Math.sin(a) * 0.4 : 0; }
    if (!moveEnemy(e, e.vx, e.vy)) e.t = 0;
  },
  onHit(e, dmg, src) {
    if (src === 'disc') { e.stun = 120; AUDIO.sfx('clink'); return false; }
    if (e.stun > 0) return true;
    const p = G.player, front = Math.sign(p.x + 8 - (e.x + 7)) === e.face && Math.abs(p.y - e.y) < 11;
    if (front) {
      AUDIO.sfx('clink'); p.kx = e.face * 2.5; p.ky = 0; p.kt = 7;
      if (!STATE.flags.knightTip) { STATE.flags.knightTip = true; toast('HIS SHELL SHIELD BLOCKS HITS FROM THE FRONT! ATTACK FROM ABOVE OR BELOW.'); }
      return false;
    }
    return true;
  } };
ENEMIES.diver = { hp: 2, dmg: 0, spr: 'diver_hide', init(e) { e.mode = 'hide'; e.t = 40 + Math.random() * 60; },
  update(e) {
    const p = G.player, dist = Math.hypot(p.x - e.x, p.y - e.y);
    if (e.mode === 'hide') {
      if (--e.t <= 0 && dist < 64) { e.mode = 'up'; e.t = 80; e.dmg = 1; e.spr = 'diver'; poofSmall(e.x + 8, e.y + 12); AUDIO.sfx('hit'); }
    } else {
      e.t--;
      if (e.t === 50 || e.t === 25) shootAtPlayer(e, 1.5, 'sand');
      if (e.t <= 0) {
        e.mode = 'hide'; e.dmg = 0; e.spr = 'diver_hide'; e.t = 90;
        for (let i = 0; i < 12; i++) { const nx = 16 + Math.random() * (W - 48), ny = 16 + Math.random() * (PLAY_H - 48); if (!boxHitsTiles(nx, ny, 14, 14, true) && Math.hypot(nx - p.x, ny - p.y) > 32) { e.x = nx; e.y = ny; break; } }
      }
    }
  },
  onHit(e, dmg, src) { if (e.mode === 'hide') return false; if (src === 'disc') { e.stun = 80; return false; } return true; } };
ENEMIES.snip2 = Object.assign({}, ENEMIES.snip, { hp: 8,
  update(e) {
    ENEMIES.snip.update(e);
    if (e.hp <= 4 && !e.called) {
      e.called = true; AUDIO.sfx('snip'); toast('SERGEANT SNIP: TROOPS! TO ME!');
      G.ents.push(makeEnemy('pincher', 24, 24), makeEnemy('pincher', 120, 90));
    }
  },
  onDie(e) {
    e.dead = false; e.hidden = true;
    say(['SERGEANT SNIP: OW! Not AGAIN! Do you two even KNOW how much paperwork this is?!', byHero('MOLLY: Maybe find a nicer boss?', 'JONATHAN: Have you considered a union?'),
      'SERGEANT SNIP: ...A union. Hm. SNIP SNIP! This isn\'t over!'], () => {
      poofAt(e.x, e.y); e.dead = true; STATE.flags.snip2 = true; G.ents = G.ents.filter(x => x.type !== 'pincher');
      G.ents.push({ kind: 'chest', x: 72, y: 48, w: 16, h: 16, solid: true, item: 'bigkey', flag: 'sk_c_bigkey', open: false });
      poofAt(72, 48); AUDIO.sfx('secret'); AUDIO.play('keep');
    });
  } });
const _hitEnemyW2 = hitEnemy;
hitEnemy = function (e, dmg, fx, fy, src) {
  // Snip shakes off hits outside his dizzy spell (like World 1), but his defeat must run snip2's own onDie
  if (e.type === 'snip2' && e.inv <= 0 && e.mode !== 'dizzy') { _hitEnemyW2(e, dmg, fx, fy, src); if (!e.dead && !e.hidden && e.inv > 0) { e.mode = 'walk'; e.t = 30; } return; }
  return _hitEnemyW2(e, dmg, fx, fy, src);
};
// Baron Burrows: hides in burrows. Fill every hole with the pail and he's stuck above ground.
function openHoles() {
  const out = [], t = G.tiles[G.map];
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) if (t[G.ry * RH + y][G.rx * RW + x] === 'o') out.push([x, y]);
  return out;
}
ENEMIES.baron = { hp: 8, dmg: 2, spr: 'baron', big: true, boss: true,
  init(e) { e.w = 28; e.h = 26; e.mode = 'under'; e.t = 70; e.hidden = true; e.dmg = 0; },
  hbox(e) { return { x: e.x + 2, y: e.y + 6, w: 28, h: 24 }; },
  update(e) {
    const p = G.player, holes = openHoles();
    const toward = (sp) => { const a = Math.atan2(p.y - e.y - 10, p.x - e.x - 8); e.x = Math.max(12, Math.min(W - 44, e.x + Math.cos(a) * sp)); e.y = Math.max(6, Math.min(PLAY_H - 40, e.y + Math.sin(a) * sp)); };
    if (e.mode === 'under') {
      e.hidden = true; e.dmg = 0;
      if (--e.t > 0) return;
      if (!holes.length) { e.x = 64; e.y = 40; return stuck(e); }
      const [hx, hy] = holes[Math.floor(Math.random() * holes.length)];
      e.x = hx * 16 - 8; e.y = hy * 16 - 12; e.hx = hx; e.hy = hy;
      e.mode = 'rise'; e.t = 36; e.hidden = false; e.spr = 'baron_dig'; e.shake = 1; AUDIO.sfx('boom'); G.shake = 6;
    } else if (e.mode === 'rise') {
      if (--e.t <= 0) {
        e.mode = 'up'; e.t = 170; e.spr = 'baron'; e.shake = 0; e.dmg = 2;
        for (const [vx, vy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]])
          G.ents.push({ kind: 'proj', type: 'sand', x: e.x + 13, y: e.y + 14, w: 6, h: 6, vx: vx * 1.3, vy: vy * 1.3, dmg: 1 });
        dropMound(e);
        if (G.ents.filter(x => x.type === 'hopper').length < 2 && Math.random() < 0.5) G.ents.push(makeEnemy('hopper', e.x + 8, e.y + 30));
      }
    } else if (e.mode === 'up') {
      toward(0.35);
      if (--e.t <= 0) {
        if (!holes.length) return stuck(e);
        // scuttle back to the nearest open burrow and dive in
        let best = null, bd = 1e9; for (const h of holes) { const d = Math.hypot(h[0] * 16 - 8 - e.x, h[1] * 16 - 12 - e.y); if (d < bd) { bd = d; best = h; } }
        e.mode = 'return'; e.hx = best[0]; e.hy = best[1];
      }
    } else if (e.mode === 'return') {
      if (G.tiles[G.map][G.ry * RH + e.hy][G.rx * RW + e.hx] !== 'o') { e.mode = 'up'; e.t = 1; return; }
      const tx = e.hx * 16 - 8, ty = e.hy * 16 - 12, dx = tx - e.x, dy = ty - e.y, d = Math.hypot(dx, dy);
      if (d > 1.2) { e.x += dx / d * 1.1; e.y += dy / d * 1.1; return; }
      e.mode = 'dig'; e.t = 30; e.spr = 'baron_dig'; e.dmg = 0; AUDIO.sfx('hit');
    } else if (e.mode === 'dig') {
      if (--e.t <= 0) { e.mode = 'under'; e.t = 60 + Math.random() * 40; poofAt(e.x + 8, e.y + 10); }
    } else if (e.mode === 'stuck') {
      e.shake = e.t > 60 ? 1 : 0;
      if (--e.t <= 0) { e.mode = 'exposed'; e.t = 0; e.shake = 0; }
    } else if (e.mode === 'exposed') {
      if (e.lunge > 0) { e.lunge--; e.x = Math.max(12, Math.min(W - 44, e.x + e.lvx)); e.y = Math.max(6, Math.min(PLAY_H - 40, e.y + e.lvy)); }
      else { toward(0.55); if (++e.t % 120 === 0) { const a = Math.atan2(p.y - e.y - 10, p.x - e.x - 8); e.lvx = Math.cos(a) * 2.6; e.lvy = Math.sin(a) * 2.6; e.lunge = 24; AUDIO.sfx('snip'); } }
    }
  },
  onHit(e, dmg, src) {
    if (e.mode === 'stuck' || e.mode === 'exposed') return true;
    if (e.mode === 'under') return false;
    AUDIO.sfx('clink');
    const p = G.player, dx = p.x - e.x - 8, dy = p.y - e.y - 8, d = Math.hypot(dx, dy) || 1; p.kx = dx / d * 2; p.ky = dy / d * 2; p.kt = 6;
    e.clinks = (e.clinks || 0) + 1;
    if (e.clinks === 2 || e.clinks % 6 === 0) toast('HIS SAND ARMOR IS TOO THICK! FILL HIS BURROWS WITH THE PAIL!');
    return false;
  },
  onDie(e) {
    e.dead = false; e.hidden = true; G.shake = 30; AUDIO.sfx('boom');
    for (let i = 0; i < 6; i++) later(i * 10, () => { poofAt(e.x + Math.random() * 20, e.y + Math.random() * 20); AUDIO.sfx('kill'); });
    later(70, () => {
      e.dead = true; STATE.flags.baron = true; AUDIO.play('');
      say(['BARON BURROWS: My... beautiful... holes...', 'BARON BURROWS: Fine! Keep the castle! It was zoned RESIDENTIAL anyway!', 'The Baron digs a very small, very sad hole and disappears into it.'], () => {
        spawnPickup('book2', 76, 60, { static: true, flag: 'book2', t: Infinity }); AUDIO.sfx('secret'); poofAt(72, 56);
      });
    });
  } };
function stuck(e) {
  e.mode = 'stuck'; e.t = 120; e.hidden = false; e.spr = 'baron'; e.dmg = 2; G.shake = 20; AUDIO.sfx('boom');
  say(['BARON BURROWS: My burrows! WHO FILLED IN MY BURROWS?!', byHero('MOLLY: Now, Jonathan! ...I mean, now, ME!', 'JONATHAN: He\'s exposed! Hit him!')]);
}
function dropMound(e) {
  const t = G.tiles[G.map], cands = [];
  for (let y = 1; y < RH - 1; y++) for (let x = 1; x < RW - 1; x++) if (t[G.ry * RH + y][G.rx * RW + x] === 's') {
    const b = { x: x * 16, y: y * 16, w: 16, h: 16 };
    if (!overlap(b, pbox(G.player)) && !overlap(b, e.hbox()) && Math.hypot(x * 16 - e.x, y * 16 - e.y) < 70) cands.push([x, y]);
  }
  if (!cands.length || openHoles().length === 0) return;
  const [x, y] = cands[Math.floor(Math.random() * cands.length)];
  G.cuts.push({ x: x * 16, y: y * 16, ch: 's' }); t[G.ry * RH + y][G.rx * RW + x] = 'm'; poofSmall(x * 16 + 8, y * 16 + 8);
}

// ---------- torches & plates in the keep ----------
const CCW_FIGHTS = [
  ['MOLLY: Counter-clockwise. The OTHER clockwise.', 'JONATHAN: There is only ONE clockwise, Molly. That\'s the whole point of clocks.'],
  ['JONATHAN: Anticlockwise, counterclockwise, widdershins. It has three names because nobody knows which way it goes.', 'MOLLY: Widdershins is not a word.', 'JONATHAN: It\'s a GREAT word.'],
  ['MOLLY: Top, then LEFT. Left is counter-clockwise.', 'JONATHAN: Left from the top. But if you start at the bottom...', 'MOLLY: We did not start at the bottom.'],
  ['JONATHAN: Our oven dial goes clockwise to get hotter.', 'MOLLY: Our oven dial is BROKEN, Jonathan.', 'JONATHAN: ...That explains so much.'],
];
const _lightTorchW2 = lightTorch;
lightTorch = function (t) {
  if (G.map !== 'sk') return _lightTorchW2(t);
  if (t.lit || STATE.flags.sk_torches) return;
  const lit = G.ents.filter(e => e.kind === 'torch' && e.lit).length;
  t.lit = true; AUDIO.sfx('pickup');
  if (t.id !== lit) {
    later(20, () => {
      G.ents.forEach(e => { if (e.kind === 'torch') e.lit = false; }); AUDIO.sfx('hurt');
      const n = STATE.flags.ccwFights || 0; STATE.flags.ccwFights = n + 1;
      say(['The lanterns fizzle out.'].concat(CCW_FIGHTS[n % CCW_FIGHTS.length]));
    });
  } else if (lit === 3) {
    STATE.flags.sk_torches = true; applyFlags(); AUDIO.sfx('secret'); G.shake = 10;
    later(20, () => say(['The gate rumbles open!', heroN() + ': Counter-clockwise. Nailed it.', otherN() + ' (from the bag): That\'s what I said.']));
  }
};
const _updateBlockW2 = updateBlock;
updateBlock = function (b) {
  const was = !!b.moving;
  _updateBlockW2(b);
  if (G.map !== 'sk' || !was || b.moving || STATE.flags.sk_plate) return;
  const t = G.tiles[G.map], plates = [];
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) if (t[G.ry * RH + y][G.rx * RW + x] === 'j') plates.push([x * 16, y * 16]);
  if (!plates.length) return;
  if (plates.every(([x, y]) => G.ents.some(e => e.kind === 'block' && e.x === x && e.y === y))) {
    STATE.flags.sk_plate = true; AUDIO.sfx('secret'); G.shake = 8;
    G.ents.forEach(e => { if (e.kind === 'block') e.fixed = true; if (e.kind === 'chest' && e.hidden) { e.hidden = false; poofAt(e.x, e.y); } });
    toast('CLICK! CLICK! A CHEST APPEARS!');
  } else if (plates.some(([x, y]) => b.x === x && b.y === y)) { AUDIO.sfx('select'); toast('CLICK! ONE MORE SWITCH...'); }
};
const _spawnRoomW2 = spawnRoom;
spawnRoom = function () {
  _spawnRoomW2();
  if (G.map === 'sk') for (const e of G.ents) {
    if (e.kind === 'torch') e.lit = !!STATE.flags.sk_torches;
    if (e.kind === 'chest' && e.cond === 'sk_plate') e.hidden = !STATE.flags[e.flag] && !STATE.flags.sk_plate;
  }
};

// ---------- room events ----------
Object.assign(ROOM_EVENTS, {
  'sh:0,0': () => {
    playRoomMusic();
    if (!STATE.flags.samFree && !STATE.flags.samIntro) { STATE.flags.samIntro = true; later(15, () => say(['SAM: MOM! DAD! Over here! These crabs say my fossil belongs to LORD SNAPSWORTH!', byHero('MOLLY: SAM! Hang on, baby!', 'JONATHAN: Nobody takes my son\'s fossil. Hang on, buddy!'), 'Defeat the crab soldiers to free Sam!'])); }
  },
  'sh:1,0': () => { playRoomMusic(); if (!STATE.flags.keepSeen) { STATE.flags.keepSeen = true; later(15, () => say(['The old TOWN HALL of Sandhaven... now a sandcastle fortress flying a CRAB FLAG.', byHero('MOLLY: Chris and Olivia have to be in there.', 'JONATHAN: Our friends are in there. And probably a lot of sand.')])); } },
  'sk:0,2': () => { playRoomMusic(); if (!STATE.flags.sk_plate && !STATE.flags.skPlateIntro) { STATE.flags.skPlateIntro = true; later(15, () => say([byHero('MOLLY: Two floor switches and two sand blocks. Push them on!', 'JONATHAN: Two plates, two blocks. Even I can do this math.'), 'If a block gets stuck, leave the room and come back to reset it.'])); } },
  'sk:2,2': () => { playRoomMusic(); if (!STATE.flags.sk_torches && !STATE.flags.skTorchIntro) { STATE.flags.skTorchIntro = true; later(15, () => say(['Words are carved in the floor:\n"LIGHT THE LANTERNS COUNTER-CLOCKWISE, STARTING AT THE TOP."', heroN() + ': Counter-clockwise. Easy.', otherN() + ' (from the bag): Oh no. Not again.'])); } },
  'sk:2,1': () => { playRoomMusic(); if (!STATE.flags.skMoatIntro) { STATE.flags.skMoatIntro = true; later(15, () => say([STATE.items.pail ? byHero('MOLLY: Holes everywhere. Scoop a sand pile, then fill a hole. One pail at a time.', 'JONATHAN: Holes and sand piles. The pail solves this. One scoop per hole.') : byHero('MOLLY: Big holes. We need something to fill them with.', 'JONATHAN: We need a way to move sand. A bucket. A magic bucket, ideally.')])); } },
  'sk:2,0': () => {
    if (STATE.flags.snip2) return playRoomMusic();
    AUDIO.play('boss');
    later(20, () => say(['SERGEANT SNIP: YOU AGAIN! I got DEMOTED because of you two! I\'m on SANDCASTLE DUTY now!', byHero('MOLLY: Isn\'t it the same rank?', 'JONATHAN: It\'s literally the same rank.'), 'SERGEANT SNIP: It\'s a LATERAL MOVE and it STINGS! SNIP SNIP!']));
  },
  'sk:1,0': () => {
    if (STATE.flags.baron) return playRoomMusic();
    AUDIO.play('boss');
    later(20, () => say(['BARON BURROWS: Who tracks SAND into MY throne room?! ...Oh. It\'s YOU two. The crab-leg eaters.',
      'BARON BURROWS: Lord Snapsworth gave me this whole castle for my EXCELLENT DIGGING. Underground, I am UNSTOPPABLE!',
      byHero('MOLLY: Then we\'ll just have to fill in your holes.', 'JONATHAN: So the solution is fewer holes. Got it.')]));
  },
});

// ---------- Sam's rescue ----------
const _updatePlayW2 = updatePlay;
updatePlay = function () {
  _updatePlayW2();
  if (G.mode !== 'play' || G.msg || G.choice || G.scroll || G.menu) return;
  for (const f of G.ents) if (f.kind === 'fire' && !f.dead) updateFire(f);
  G.ents = G.ents.filter(e => !e.dead);
  if (roomKey() === 'sh:0,0' && !STATE.flags.samFree && !G.ents.some(e => e.enemy)) samFreed();
};
function samFreed() {
  STATE.flags.samFree = true; AUDIO.play('village');
  const sam = G.ents.find(e => e.id === 'sam');
  say(['SAM: You did it! Did you SEE that?! That crab had a SHIELD!', byHero('MOLLY: Samuel. You cannot just ride off on a sand sculpture cart!', 'JONATHAN: Buddy. We talked about stowing away on vehicles.'),
    'SAM: But Sandhaven has REAL DINOSAUR BONES! The crabs keep burying them under sand piles.',
    'SAM: Look what I dug up! It\'s a RAPTOR CLAW. ...Or a really big chicken.'], () => {
    G.holdItem = { spr: 'i_fkey', t: 50 }; AUDIO.sfx('fanfare'); STATE.items.fkey = true;
    say(['You got the RAPTOR CLAW!', 'SAM: The castle gate has a dinosaur skull with a claw-shaped hole. I bet it fits!',
      'SAM: I\'ll wait at the van with Brooks. If you find more FOSSILS, bring them to me! There are three buried around town.'], () => {
      if (sam) { poofAt(sam.x, sam.y); sam.dead = true; }
      saveGame();
    });
  });
}

// ---------- Dragon Book: fireballs at full health ----------
const _startSwingW2 = startSwing;
startSwing = function () {
  _startSwingW2();
  if (!STATE.book2 || STATE.hp < STATE.maxHp || G.ents.some(e => e.kind === 'fire')) return;
  const p = G.player, [vx, vy] = DIRV[p.dir];
  G.ents.push({ kind: 'fire', x: p.x + 4 + vx * 10, y: p.y + 5 + vy * 10, w: 8, h: 8, vx: vx * 2.6, vy: vy * 2.6, hit: new Set() });
  AUDIO.sfx('disc');
};
function updateFire(f) {
  f.x += f.vx; f.y += f.vy;
  if (G.frame % 3 === 0) G.parts.push({ x: f.x + 3, y: f.y + 3, vx: (Math.random() - 0.5) * 0.5, vy: -0.3, t: 12, c: 1, s: 2 });
  const cx = f.x + 4, cy = f.y + 4, ch = localTile(cx, cy), d = TILEDEF[ch] || {};
  if (cx < 0 || cy < 0 || cx > W || cy > PLAY_H || (tileSolid(ch) && !d.water && !d.pit)) { f.dead = true; poofSmall(cx, cy); return; }
  for (const e of G.ents) {
    if (e.dead || e.hidden) continue;
    if (e.kind === 'torch' && overlap(f, e)) { lightTorch(e); f.dead = true; return; }
    if (e.enemy && overlap(f, e.hbox ? e.hbox() : e)) { hitEnemy(e, 1, cx, cy, 'fire'); f.dead = true; poofSmall(cx, cy); return; }
  }
}
const _drawEntW2 = drawEnt;
drawEnt = function (e) {
  if (e.kind === 'fire') { spr(ctx, 'fireball', e.x, e.y, (G.frame >> 2) % 2); return; }
  if (e.kind === 'block' && G.map === 'sk' && !e.hidden) { if (HD) softShadow(e.x + 8, e.y + 14.5, 7, 2); spr(ctx, 'sandblock', e.x, e.y); return; }
  if (e.kind === 'enemy' && e.type === 'knight' && !e.hidden) {
    _drawEntW2(e);
    if (!(e.inv > 0 && (e.inv >> 1) % 2)) spr(ctx, 'kshield', e.x + (e.face > 0 ? 10 : -3), e.y + 4 + (e.stun > 0 ? 3 : 0));
    return;
  }
  if (e.kind === 'npc' && e.id === 'jar2' && STATE.starterFed2) { spr(ctx, 'jar_happy', e.x + 4, e.y + 6); return; }
  return _drawEntW2(e);
};

// ---------- people of Sandhaven ----------
Object.assign(TALK, {
  sam: s => ['SAM: Help! These crabs are SO rude. One of them called my fossil "just a rock."'],
  sam_van: (s, n) => {
    const f = s.fossils || 0;
    if (f >= 3 && !s.flags.fossilsDone) return ['SAM: ALL THREE FOSSILS! A tail bone, a tooth, and... a SKULL!', 'SAM: Put together, it\'s a... it\'s a... CHICKEN.', 'SAM: Dinosaurs ARE chickens, basically. This is the best day of my life. Here, you can have my lucky shell!'];
    if (s.flags.fossilsDone) return rot(n, ['SAM: Did you know a T-Rex couldn\'t clap? Its arms were too short. It just had to say "yay."'], ['SAM: When I grow up I\'m gonna be a paleontologist. Or a dinosaur.'], ['SAM: Brooks says his sand pile is bigger than a brontosaurus. It is not.']);
    return rot(n, ['SAM: The crabs buried my fossils under SAND PILES. You need something to scoop them up. (' + f + ' of 3 found)'],
      ['SAM: Did you know the castle used to be the town hall? Now it\'s a crab castle. That\'s a downgrade.'],
      [byHero('SAM: Mom, did you know some dinosaurs had feathers? So technically you could BAKE a dinosaur.', 'SAM: Dad, if a raptor and you had a hair contest, who would win?'), byHero('MOLLY: Please don\'t say that around your father.', 'JONATHAN: Me. Easily.')]);
  },
  brooks_sh: s => byHero(['BROOKS: Mom! I\'m digging to find Sam a dinosaur.'], ['BROOKS: Dad! Sam says dinosaurs were chickens. Can we have one?']),
  jar2: s => s.starterFed2 ? ['The starter has doubled in size. It has developed a small crust mustache. Olivia would be so proud.'] : ['Olivia\'s sourdough starter rode along in the van. It looks... hungry again.'],
  sandy: (s, n) => {
    if (s.items.glass && !s.flags.sandyDone) return ['SANDY: Is that SEA GLASS? The perfect green! Exactly the color of a T-Rex eye!', 'SANDY: My masterpiece is COMPLETE! Please, take this. You\'ve earned it.'];
    if (s.flags.sandyDone) return rot(n, ['SANDY: The T-Rex is entered in the Sandhaven Cup. I\'ve won eleven times. The tide has won twelve.'], ['SANDY: Your husband\'s chest hair has the most MARVELOUS texture. For reference purposes.', byHero('MOLLY: I\'ll... tell him.', 'JONATHAN: Thank you. I\'ve been working on it my whole life.')]);
    return rot(n, ['SANDY: Welcome to my sculpture garden! I\'m SANDY. I was a dental hygienist for thirty years. Now I sculpt teeth. Big ones. On dinosaurs.',
      'SANDY: My T-Rex is missing an EYE. It needs something green and shiny. Sea glass, ideally.', 'SANDY: The pirates at the pier find all sorts of things in the water...'],
      ['SANDY: Your little dino fan helped me with the T-Rex. He insisted it needs FEATHERS. I said "Sam, it\'s sand."'],
      ['SANDY: Those crabs knocked over my brachiosaurus. Twice. I sculpted it to look ANGRY now.']);
  },
  grit: (s, n) => rot(n, ['GRIT: Welcome to Grit\'s General! I used to cook on Captain Bess\'s ship till she put sand dollars in the soup. "For texture."'],
    ['GRIT: Got a fresh shipment of CHICKEN in. Mabel says only one person in town can bake a real CHICKEN POT PIE... and she just walked in.'],
    ['GRIT: The Mayor keeps asking me to sell "I SURVIVED THE CRAB" shirts. We have not survived the crab yet.']),
  mabel: (s, n) => rot(n, ['MABEL: Welcome to the community oven, sugar! Sand gets in everything here. We call it "texture."'],
    ['MABEL: You\'re the famous Molly? Of the LEGENDARY CHICKEN POT PIE? Oh, the oven is honored.', 'MABEL: A pot pie needs FLOUR and CHICKEN. Grit sells both, next door.'],
    ['MABEL: I baked a pie for Baron Burrows once. He buried it. To "save it for later." It\'s been two years.']),
  mayor: (s, n) => rot(n, ['MAYOR DUNSWORTH: Welcome to Sandhaven! I\'d give you the key to the city, but Snapsworth\'s Baron changed the locks.'],
    ['MAYOR DUNSWORTH: That castle is the TOWN HALL. It\'s zoned RESIDENTIAL. I have FILED A COMPLAINT.', 'MAYOR DUNSWORTH: The complaint was buried. By the Baron. He buries everything.'],
    ['MAYOR DUNSWORTH: A giant crab marched through here with two prisoners. One was taking selfies. The other asked if our tap water was filtered.', byHero('MOLLY: That\'s them!', 'JONATHAN: That\'s them.')],
    s.flags.baron ? ['MAYOR DUNSWORTH: My town hall! Returned! You two are getting a statue. Made of sand. It\'ll last about a week.'] : ['MAYOR DUNSWORTH: Snapsworth\'s Baron digs tunnels under the castle. Fill in a crab\'s burrows and he\'s just a sad crab with nowhere to go.']),
  mussel: (s, n) => ['MADAME MUSSEL: Welcome, travelers... I see your future... in a shell. Five sand dollars, and the shells will speak.'],
  bess2: (s, n) => rot(n, ['CAPTAIN BESS: Ahoy! We followed ye down the coast. Retired pirates need a hobby. Ours is "following people."'],
    ['CAPTAIN BESS: The Soggy Biscuit\'s got an old DIVING BELL on deck. We use it to fish up treasure. And Pickles, when he falls in.'],
    ['CAPTAIN BESS: Saw a SUBMARINE shaped like a giant snail shell off the reef last night. Crab-built. Ugly as sin.']),
  pickles2: (s, n) => {
    if (s.flags.picklesDone) return rot(n, ['PICKLES: That was the best snack of my life. I\'m only a little seasick now. On land. Where I am.'], ['PICKLES: The Captain says I\'m the crew\'s "morale officer." I think it\'s because I cry a lot.']);
    return rot(n, ['PICKLES: Ugh... I\'m seasick. We\'re on a DOCK. It\'s still happening.', 'PICKLES: Ship biscuits are 40% weevil. I\'d trade ANYTHING for a real baked good. Even my lucky SEA GLASS.'],
      ['PICKLES: Do you have any snacks? A cookie? A muffin? A whole pie? I\'d trade my lucky SEA GLASS.']);
  },
});
const _doInteractW2 = doInteract;
doInteract = function (e) {
  if (e.kind !== 'npc') return _doInteractW2(e);
  const id = e.id, special = { sam_van: 1, brooks_sh: 1, jar2: 1, sandy: 1, grit: 1, mabel: 1, mussel: 1, pickles2: 1 };
  if (!special[id]) return _doInteractW2(e);
  STATE.talks = STATE.talks || {}; const n = STATE.talks[id] || 0; STATE.talks[id] = n + 1;
  const p = G.player; if (!e.behind && !e.small) { const dx = p.x - e.x, dy = p.y - e.y; e.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); }
  const pages = TALK[id](STATE, n), s = STATE;
  switch (id) {
    case 'sam_van': say(pages, () => { if ((s.fossils || 0) >= 3 && !s.flags.fossilsDone) { s.flags.fossilsDone = true; getItem('shell'); } }); break;
    case 'brooks_sh': say(pages, () => {
      if (s.flags.brooksDug) return say(['BROOKS: Nothing yet. Come back after you rest!']);
      s.flags.brooksDug = true;
      if (Math.random() < 0.5) { s.dollars += 10; AUDIO.sfx('coin'); say(['BROOKS: I found 10 SAND DOLLARS! You can have them.']); }
      else { s.flour = Math.min(9, s.flour + 1); AUDIO.sfx('pickup'); say(['BROOKS: I found a bag of FLOUR! It was only a little bit buried.']); }
    }); break;
    case 'jar2': say(pages, () => {
      if (s.starterFed2) return;
      if (s.flour < 1) return say([byHero('MOLLY: It needs FLOUR. Grit\'s General sells it.', 'JONATHAN: It needs FLOUR. I\'m starting to think this starter is smarter than me.')]);
      choose('FEED IT 1 FLOUR?', ['YES', 'NO'], i => { if (i) return; s.flour--; s.starterFed2 = true; AUDIO.sfx('heal'); say(['The starter burps, wiggles, and grows a tiny crust mustache. Olivia\'s sourdough is THRIVING.']); });
    }); break;
    case 'sandy': say(pages, () => { if (s.items.glass && !s.flags.sandyDone) { s.flags.sandyDone = true; s.items.glass = false; getItem('shell'); } }); break;
    case 'grit': say(pages, gritShop); break;
    case 'mabel': say(pages, mabelOven); break;
    case 'mussel': say(pages, musselFortune); break;
    case 'pickles2': say(pages, () => {
      if (s.flags.picklesDone) return;
      if (!s.baked.length) return say([byHero('MOLLY: I could bake him something at Mabel\'s oven in the plaza.', 'JONATHAN: Molly could bake him something. Mabel\'s oven, in the plaza.')]);
      const b = s.baked[0];
      choose('GIVE PICKLES A ' + (BAKE_NAME[b] || b.toUpperCase()) + '?', ['YES', 'NO'], i => {
        if (i) return;
        s.baked.shift(); s.flags.picklesDone = true;
        say(['PICKLES: *munch* ...Oh. Oh, that\'s GOOD. I can feel my legs again.', 'PICKLES: A deal\'s a deal. Here\'s my lucky SEA GLASS!'], () => {
          G.holdItem = { spr: 'i_glass', t: 50 }; AUDIO.sfx('fanfare'); s.items.glass = true;
          say(['You got the SEA GLASS! It\'s green, smooth, and shiny.', 'Maybe somebody in town needs something green and shiny...']);
        });
      });
    }); break;
  }
  return true;
};
function gritShop() {
  const s = STATE, opts = [['FLOUR 5$', 5, 'flour'], ['BERRIES 5$', 5, 'berries'], ['CHICKEN 10$', 10, 'chicken']];
  if (!s.flags.gritShell) opts.push(['HEART SHELL 60$', 60, 'shell']);
  if (!s.bagMax) opts.push(['BIG BASKET 40$', 40, 'bag']);
  if (!s.flags.spoon) opts.push(['TOWN HALL SPOON 15$', 15, 'spoon']);
  opts.push(['BYE', 0, null]);
  choose('SAND DOLLARS: ' + s.dollars, opts.map(o => o[0]), i => {
    const o = opts[i]; if (!o[2]) return say(['GRIT: Sail safe!']);
    if (s.dollars < o[1]) return say(['GRIT: Not enough sand dollars, friend. Bushes and crabs, that\'s where the money is.']);
    if (['flour', 'berries', 'chicken'].includes(o[2]) && (s[o[2]] || 0) >= 9) return say(['You can\'t carry any more of that.']);
    s.dollars -= o[1]; AUDIO.sfx('coin');
    if (o[2] === 'shell') { s.flags.gritShell = true; return getItem('shell'); }
    if (o[2] === 'bag') { s.bagMax = 6; return giveKeyItem('i_bag', ['You bought the BIG BASKET! You can carry 6 baked goods now.', byHero('MOLLY: More room for pie.', 'JONATHAN: More room for pie.')]); }
    if (o[2] === 'spoon') { s.flags.spoon = true; return giveKeyItem('i_dollar', ['You bought a commemorative TOWN HALL SPOON!', 'It is a regular spoon with a sticker on it.', byHero('MOLLY: It\'s for the kitchen. It\'s a SOUVENIR spoon. It\'s different.', 'JONATHAN: I will eat crab with this spoon. Out of spite.')]); }
    s[o[2]] = (s[o[2]] || 0) + 1; say(['GRIT: Pleasure doing business!'], gritShop);
  });
}
function mabelOven() {
  const s = STATE;
  choose('BAKE?  FLOUR:' + s.flour + ' BERRY:' + s.berries + ' CHKN:' + (s.chicken || 0), ['COOKIE (FLOUR)', 'MUFFIN (FLOUR+BERRY)', 'POT PIE (FLOUR+CHICKEN)', 'NEVERMIND'], i => {
    if (i === 3) return;
    if (s.baked.length >= (s.bagMax || 4)) return say(['Your basket is full! (' + (s.bagMax || 4) + ' max) Eat something first.']);
    if (i === 2 && s.hero !== 'molly') return say(['JONATHAN: I am not cleared for that recipe. Molly has to bake it. (Press SELECT to swap.)']);
    const need = [{ flour: 1 }, { flour: 1, berries: 1 }, { flour: 1, chicken: 1 }][i];
    for (const k in need) if ((s[k] || 0) < need[k]) return say(['Not enough ingredients. Grit\'s General, right next door, sells FLOUR, BERRIES and CHICKEN.']);
    for (const k in need) s[k] -= need[k];
    const item = ['cookie', 'muffin', 'pie'][i];
    s.baked.push(item); AUDIO.sfx('bake'); G.holdItem = { spr: 'i_' + item, t: 50 };
    if (item === 'pie') say(['MOLLY: Flaky crust. Creamy filling. A pinch of something I will take to my grave.', 'You baked the LEGENDARY CHICKEN POT PIE! It restores ALL your hearts.', 'MABEL: I... I need a moment.']);
    else say([byHero('MOLLY: Butter, love, and a pinch of sand. For texture.', 'JONATHAN: I measured to the gram. Mabel says that\'s "not the spirit of the thing."'), 'You baked a ' + item.toUpperCase() + '!']);
  });
}
const FORTUNES = [
  'You will argue about which way is clockwise. You will both be wrong.',
  'A man with a very hairy chest will save the day. Or clog a drain. The shells are unclear.',
  'Someone you love is taking a selfie RIGHT NOW.',
  'Your sourdough will outlive us all.',
  'Beware the crab who holds a grudge. Also, all crabs hold grudges.',
  'You will eat a chicken pot pie and feel feelings.',
  'A child will tell you a fact about dinosaurs. It will be mostly true.',
  'The water is not filtered. The water is never filtered.',
];
function musselFortune() {
  choose('A FORTUNE? (5$)', ['YES', 'NO THANKS'], i => {
    if (i) return;
    if (STATE.dollars < 5) return say(['MADAME MUSSEL: The shells... do not work for free. Five sand dollars.']);
    STATE.dollars -= 5; AUDIO.sfx('coin');
    const n = STATE.flags.fortunes = (STATE.flags.fortunes || 0) + 1;
    say(['MADAME MUSSEL: Ooooh... the shells say:\n"' + currentGoal() + '"', 'MADAME MUSSEL: And also... "' + FORTUNES[(n - 1) % FORTUNES.length] + '"']);
  });
}

// ---------- the van: rest, save, and travel ----------
vanMenu = function () {
  const s = STATE, here = worldOf(G.map);
  const trips = WORLDS.filter(w => w && w !== here && (w.n === 1 || (WORLDS[w.n - 2] && s.flags[WORLDS[w.n - 2].done])));
  const opts = ['REST & SAVE'].concat(trips.map(w => 'DRIVE TO ' + w.name), ['NEVERMIND']);
  choose('THE VAN', opts, i => {
    if (i === 0) {
      s.hp = s.maxHp; if (s.book) s.potion = 1; s.flags.brooksDug = false; AUDIO.sfx('heal'); saveGame();
      return say(['You rest in the van. The seats smell like sunscreen and 1985.', 'Hearts refilled' + (s.book ? ', potion refilled' : '') + '. GAME SAVED!']);
    }
    const w = trips[i - 1]; if (!w) return;
    if (!s.flags['reached' + w.n] && w.arrive) return w.arrive();
    s.world = w.n; G.saveWorld = w.n;
    const v = w.van; AUDIO.sfx('swap'); warpTo(v[0], v[1], v[2], v[3], v[4], 'down');
    G.afterFade = () => toast('THE VAN PUTTERS INTO ' + w.name + '.');
  });
};
WORLDS[0].arrive = null;

// ---------- goals & quest log ----------
const _currentGoalW2 = currentGoal;
currentGoal = function () {
  if (!inW2()) { const g = _currentGoalW2(); return STATE.flags.w1done && g.includes('Sandhaven soon') ? 'Drive the van to Sandhaven!' : g; }
  const f = STATE.flags;
  if (!f.samFree) return 'Find Sam in the Fossil Dunes, north of the van.';
  if (!f.gateOpen) return 'Use the raptor claw on the castle gate, north of the plaza.';
  if (!STATE.items.pail) return 'Explore the Keep. Solve the switches in the Barracks.';
  if (!f.snip2) return 'Scoop sand piles and fill holes with the pail. Climb the Watchtower.';
  if (!f.baron) return 'Open the Throne Room. Fill the Baron\'s burrows!';
  return 'Help the people of Sandhaven!';
};
const _questLogW2 = questLog;
questLog = function () {
  if (!inW2()) return _questLogW2();
  const s = STATE, f = s.flags, q = [];
  q.push('SAM\'S FOSSILS: ' + (f.fossilsDone ? 'DONE!' : (s.fossils || 0) + '/3 (under sand piles)'));
  q.push('PICKLES\' SNACK: ' + (f.picklesDone ? 'FED! Got sea glass.' : 'He wants a baked good.'));
  q.push('SANDY\'S T-REX: ' + (f.sandyDone ? 'FINISHED!' : s.items.glass ? 'Bring the sea glass to Sandy.' : 'It needs a green eye.'));
  q.push('SOURDOUGH STARTER: ' + (s.starterFed2 ? 'THRIVING!' : 'Hungry again (van).'));
  q.push('POT PIE: ' + (s.baked.includes('pie') || f.pieBaked ? 'BAKED!' : 'Molly can bake one at Mabel\'s.'));
  q.push('PHOTOS: ' + s.photos.length + '/' + PHOTOS.length);
  return [q.slice(0, 3).join('\n'), q.slice(3).join('\n')];
};

// ---------- book #2 and the trip to Coral Deep ----------
function gotBook2() {
  STATE.book2 = true; STATE.maxHp += 2; STATE.hp = STATE.maxHp;
  say(['You got BOOK #2: THE DRAGON BOOK! And your hearts grow by one!',
    byHero('MOLLY: A dragon who bakes bread with her own breath. Best series ever. I cried at book three.', 'JONATHAN: Dragons are just flying chemistry sets. Molly cried at book three.'),
    'It teaches DRAGON BREATH: when your hearts are FULL, your sword shoots a FIREBALL!', 'Fireballs fly far, and can light torches from across the room.',
    'From the throne room window, you spot a huge SNAIL-SHELL SUBMARINE slipping out to sea...'], () => later(30, cutawayW2));
}
function seaBg(dark) {
  const c = COLOR_MODE;
  const fill = (col, idx, x, y, w, h) => { ctx.fillStyle = c ? col : PAL[idx]; ctx.fillRect(x, y, w, h); };
  fill(dark ? '#103060' : '#3878c8', 2, 0, 0, W, PLAY_H);
  for (let i = 0; i < 9; i++) { const x = (i * 37 + G.frame * 0.3) % (W + 20) - 10, y = PLAY_H - ((G.frame * 0.6 + i * 41) % PLAY_H); fill('#a0d8f8', 0, x, y, 2, 2); }
  fill(dark ? '#081830' : '#204880', 3, 0, PLAY_H - 18, W, 18);
}
function cutawayW2() {
  AUDIO.play('cutscene');
  startCut({
    bg: () => { seaBg(true); boxAt(26, 16, 108, 84); ctx.fillStyle = COLOR_MODE ? '#d8c8a8' : PAL[1]; ctx.fillRect(30, 20, 100, 76); },
    fg: () => { for (let x = 34; x < 128; x += 24) { ctx.fillStyle = COLOR_MODE ? '#604830' : PAL[3]; ctx.fillRect(x, 20, 3, 76); } },
    caption: 'MEANWHILE, UNDER THE SEA...',
    actors: { chris: { spr: 'chris', x: 50, y: 50 }, olivia: { spr: 'olivia', x: 92, y: 50 }, guard: { spr: 'pincher', x: 72, y: 76 } },
    steps: [
      { wait: 30 },
      { say: ['Meanwhile, aboard Lord Snapsworth\'s snail-shell submarine...'] },
      { say: ['OLIVIA: Excuse me. Is the air in this submarine FILTERED?', 'PINCHER: It\'s... submarine air?', 'OLIVIA: I KNEW it.'] },
      { say: ['CHRIS: Whoa, whoa. Was that a PUFFIN? Underwater? Somebody get my binoculars.', 'PINCHER: They were confiscated, sir.', 'CHRIS: Then SELFIE! Everybody in!'] },
      { run: c => { c.actors.chris.spr = 'chris_selfie'; c.flashT = 4; AUDIO.sfx('coin'); } },
      { wait: 25 },
      { run: c => { c.actors.chris.spr = 'chris'; G.shake = 20; AUDIO.sfx('boom'); } },
      { say: ['LORD SNAPSWORTH (far off): Baron Burrows has FALLEN?! Fine! To CORAL DEEP! Let the crab-leg eaters try to follow us UNDERWATER!', 'LORD SNAPSWORTH: Humans can\'t breathe underwater! Checkmate!', 'CHRIS: Huh. That\'s actually a fair point.'] },
    ],
    onEnd: () => subVanCut(),
  });
}
function subVanCut() {
  AUDIO.play('village');
  startCut({
    map: 'sh', rx: 2, ry: 2, caption: 'THE PIER, SANDHAVEN',
    actors: {
      van: { spr: 'van', x: 22, y: 36, z: -1 }, bell: { spr: 'bell', x: 30, y: -40, z: 2 },
      molly: { spr: 'molly_d', x: 70, y: 40 }, jon: { spr: 'jon_d', x: 86, y: 40 }, bess: { spr: 'pirate', x: 104, y: 30 }, pickles: { spr: 'pirate2', x: 112, y: 76 },
      sam: { spr: 'sam', x: 66, y: 64 }, brooks: { spr: 'brooks', x: 82, y: 66 },
    },
    steps: [
      { wait: 20 },
      { say: ['Back at the pier, the whole crew gathers around the van.', 'CAPTAIN BESS: Snail-sub went down off the reef, headed for CORAL DEEP. Ye\'ll never follow it in a VAN.', 'JONATHAN: Challenge accepted.'] },
      { say: ['JONATHAN: Bess. That diving bell on your ship. How attached are you to it?', 'CAPTAIN BESS: Emotionally? Very. Physically? Six rusty bolts.', 'JONATHAN: Perfect.'] },
      { say: ['MOLLY: Jonathan. Is this safe?', 'JONATHAN: Define "safe."', 'PICKLES: I can\'t watch. I get seasick WATCHING.'] },
      { move: 'bell', x: 30, y: 26, spd: 1.2 },
      { run: c => { G.shake = 30; AUDIO.sfx('boom'); c.actors.bell.hidden = true; c.actors.van.spr = 'van_sub'; c.actors.van.y = 24; poofAt(c.actors.van.x + 12, c.actors.van.y + 10); } },
      { wait: 30 },
      { say: ['CLANG! The 1985 brown van is now... a SUBMARINE.', 'JONATHAN: It was basically a submarine already. It just didn\'t know it yet.', 'SAM: Can I drive?', 'BROOKS: I call the window!', 'MOLLY: Seatbelts. Everyone. Including the sourdough.'] },
      { run: c => { for (const k of ['molly', 'jon', 'sam', 'brooks']) { poofAt(c.actors[k].x, c.actors[k].y); c.actors[k].hidden = true; } AUDIO.sfx('swap'); } },
      { wait: 20 },
      { say: ['CAPTAIN BESS: Fair winds and following seas, ye magnificent idiots!'] },
      { run: () => AUDIO.play('roadtrip') },
      { move: 'van', x: 70, y: 70, spd: 0.8 },
      { run: c => { c.actors.van.z = 3; } },
      { move: 'van', x: 70, y: 150, spd: 0.6 },
      { run: c => { c.caption = 'NEXT STOP: CORAL DEEP'; } },
      { wait: 70 },
    ],
    onEnd: () => {
      STATE.flags.w2done = true; STATE.flags.vanSub = true; saveGame();
      G.completeWorld = 2; G.mode = 'complete'; G.completeT = 0; AUDIO.play('title'); AUDIO.sfx('fanfare');
    },
  });
}
procSprite('van_sub', 40, 40, g => {
  if (SPR.van) g.drawImage(SPR.van, 0, 12);
  if (SPR.bell) g.drawImage(SPR.bell, 8, 0);
  g.fillStyle = PAL[3]; g.fillRect(30, 2, 2, 12); g.fillRect(30, 2, 6, 2);
  g.fillStyle = PAL[1]; g.fillRect(34, 2, 2, 2);
});

// ---------- the road trip from Sunny Shore ----------
function roadTripCut() {
  AUDIO.play('roadtrip');
  const c = COLOR_MODE;
  const fill = (col, idx, x, y, w, h) => { ctx.fillStyle = COLOR_MODE ? col : PAL[idx]; ctx.fillRect(x, y, w, h); };
  startCut({
    bg: () => {
      const f = G.frame;
      fill('#a8e0f8', 0, 0, 0, W, 30);
      ctx.fillStyle = COLOR_MODE ? '#fff4c0' : PAL[0]; ctx.beginPath(); ctx.arc(128, 12, 7, 0, 6.3); ctx.fill();
      for (let i = 0; i < 3; i++) { const x = ((i * 70 - f * 0.15) % 220 + 220) % 220 - 40; fill('#ffffff', 0, x, 6 + i * 7, 22, 4); fill('#ffffff', 0, x + 5, 4 + i * 7, 11, 3); }
      fill('#3880d0', 2, 0, 30, W, 14);
      for (let i = 0; i < 10; i++) { const x = ((i * 23 - f * 0.5) % 230 + 230) % 230 - 30; fill('#a8e0f8', 0, x, 33 + (i % 3) * 4, 6, 1); }
      fill('#f0d898', 1, 0, 44, W, 8);
      fill('#585868', 3, 0, 52, W, 28);
      for (let i = 0; i < 8; i++) { const x = ((i * 32 - f * 2.2) % 256 + 256) % 256 - 40; fill('#f8e060', 0, x, 65, 14, 2); }
      fill('#f0d898', 1, 0, 80, W, PLAY_H - 80);
      const palm = (x, y) => { fill('#7a4a20', 3, x + 6, y + 4, 3, 16); fill('#48a030', 2, x, y + 2, 15, 3); fill('#48a030', 2, x + 3, y, 9, 2); fill('#48a030', 2, x - 2, y + 5, 4, 2); fill('#48a030', 2, x + 13, y + 5, 4, 2); };
      for (let i = 0; i < 4; i++) { const x = ((i * 60 - f * 1.0) % 240 + 240) % 240 - 40; palm(x, 26); const x2 = ((i * 60 + 30 - f * 2.6) % 240 + 240) % 240 - 40; palm(x2, 80); }
    },
    fg: () => {},
    caption: 'THE COAST ROAD',
    actors: { van: { spr: 'van', x: 56, y: 40 } },
    steps: [
      { run: cc => { cc.bob = true; } },
      { wait: 40 },
      { say: ['The old brown van rattles down the coast road, following the sea chart from the lighthouse.'] },
      { say: ['BROOKS: Are we there yet?', 'JONATHAN: We are 41% of the way there.', 'BROOKS: Are we there yet?', 'JONATHAN: 42%.'] },
      { say: ['MOLLY: Wait. Where\'s SAM?', 'BROOKS: Sam went to SANDHAVEN yesterday! He rode on the sand sculpture lady\'s cart. He said they have REAL DINOSAUR BONES.', 'MOLLY: He WHAT?!', 'JONATHAN: In fairness, that\'s where we\'re going anyway. He\'s just... early.'] },
      { wait: 30 },
      { say: ['A crab soldier in a tiny helmet waves the van through a checkpoint. It did not seem to recognize anyone.', 'JONATHAN: Our disguise is working.', 'MOLLY: We aren\'t wearing a disguise.', 'JONATHAN: Exactly. Genius.'] },
      { wait: 40 },
      { run: cc => { cc.caption = 'SANDHAVEN'; AUDIO.sfx('bell'); } },
      { wait: 40 },
    ],
    onEnd: () => {
      STATE.world = 2; G.saveWorld = 2; STATE.flags.reached2 = true;
      G.mode = 'play'; restoreCuts(); G.map = 'sh'; G.rx = 0; G.ry = 2; G.player = makePlayer(72, 66); G.player.dir = 'down';
      spawnRoom();
      say(['SANDHAVEN! A seaside town of sand sculptors... and towering over it, the old TOWN HALL, now a SANDCASTLE flying a crab flag.',
        byHero('MOLLY: First we find Sam. Then we storm a sandcastle. Normal Tuesday.', 'JONATHAN: Priorities: find Sam, storm the castle, then maybe a snack.'),
        'Sam went looking for dinosaur bones in the FOSSIL DUNES, north of the van camp.']);
      saveGame();
    },
  });
}
// bob the van while it drives
const _drawCutW2 = drawCut;
drawCut = function () {
  const c = G.cut;
  if (c && c.bob && c.actors.van) c.actors.van.y = 40 + ((G.frame >> 3) % 2);
  _drawCutW2();
};
// a W1 save that already beat the lighthouse can drive to Sandhaven from the van
