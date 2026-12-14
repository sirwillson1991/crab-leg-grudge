// ===== WORLD 3: CORAL DEEP — logic, quests, enemies, mini-game, cutscenes =====
(function () {
const T3 = W3T;
const inW3 = () => G.map === 'cd' || G.map === 'cdx';
const hero = () => STATE.hero === 'molly' ? 'MOLLY' : 'JONATHAN';
const other = () => STATE.hero === 'molly' ? 'JONATHAN' : 'MOLLY';
const by = (m, j) => STATE.hero === 'molly' ? m : j;
const F = (hex, idx, x, y, w, h) => { ctx.fillStyle = COLOR_MODE ? hex : PAL[idx]; ctx.fillRect(x, y, w, h); };
const circ = (hex, idx, x, y, r, stroke) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); if (stroke) { ctx.strokeStyle = COLOR_MODE ? hex : PAL[idx]; ctx.lineWidth = stroke; ctx.stroke(); } else { ctx.fillStyle = COLOR_MODE ? hex : PAL[idx]; ctx.fill(); } };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const vanSpr = () => SPR.van_sub ? 'van_sub' : 'van';

// ---------- music (original) ----------
function seq(s) { return s.trim().split(/\s+/).map(t => { const [n, l] = t.split(':'); const k = +(l || 1); return [n === 'r' ? '-' : n].concat(Array(k - 1).fill(n === 'r' ? '-' : '_')).join(' '); }).join(' '); }
Object.assign(AUDIO.SONGS, {
  w3coral: [96,
    seq('E5:3 G5:3 B5:3 A5:3 G5:3 E5:3 D5:6 C5:3 E5:3 A5:3 G5:3 F#5:3 D5:3 E5:6 E5:3 G5:3 B5:3 D6:3 C6:3 B5:3 A5:6 G5:3 A5:3 B5:3 G5:3 F#5:3 A5:3 E5:6'),
    seq('E3:3 B3:3 E3:3 B3:3 C3:3 G3:3 D3:3 A3:3 A2:3 E3:3 C3:3 G3:3 D3:3 A3:3 E3:3 B3:3 E3:3 B3:3 G2:3 D3:3 A2:3 E3:3 D3:3 A3:3 C3:3 G3:3 E3:3 B3:3 D3:3 A3:3 E3:3 B3:3')],
  w3sub: [104,
    seq('D5:2 F5:2 A5:2 G#5:2 A5:4 E5:2 F5:2 D5:6 r:2 C5:2 E5:2 G5:2 F#5:2 G5:4 D5:2 E5:2 C5:6 r:2 A#4:2 D5:2 F5:2 E5:2 D5:2 C#5:2 D5:2 E5:2 F5:4 E5:2 C#5:2 D5:8 A4:4 D5:4 r:8'),
    seq('D3:4 A3:4 D3:4 A3:4 D3:4 A3:4 C3:4 G3:4 C3:4 G3:4 C3:4 G3:4 A#2:4 F3:4 A#2:4 F3:4 A2:4 E3:4 D3:4 A3:4 D3:4 A3:4 D3:4 A2:4')],
  w3dash: [150,
    seq('G5 E5 C5 E5 G5:2 C6:2 A5 F5 D5 F5 A5:2 D6:2 B5 G5 E5 G5 B5:2 D6:2 C6:2 G5:2 C6:4'),
    seq('C3 G3 C3 G3 C3 G3 C3 G3 D3 A3 D3 A3 D3 A3 D3 A3 E3 B3 E3 B3 E3 B3 E3 B3 C3 G3 C3 G3 C3:4')],
  w3rise: [120,
    seq('C5:2 E5:2 G5:2 C6:4 B5:2 G5:2 E5:2 F5:2 A5:2 C6:2 F6:4 E6:2 D6:2 C6:2'),
    seq('C3:4 G3:4 C3:4 G3:4 F2:4 C3:4 F2:4 G2:4')],
});
MAPS.cd.musicFor = k => k === 'cd:2,0' ? 'village' : k === 'cd:2,2' ? 'under' : 'w3coral';
MAPS.cdx.musicFor = () => 'w3sub';

// ---------- registry ----------
WORLDS[2] = { n: 3, name: 'CORAL DEEP', ow: 'cd', maps: ['cd', 'cdx'], van: ['cd', 1, 0, 72, 70], done: 'w3done', arrive: () => w3Arrive() };
DUNGEONS.cdx = { entry: [1, 2, 72, 92], exitRoom: [1, 2], exitTo: ['cd', 1, 2, 80, 70], floor: T3.grate };
WARP_TILES[T3.hatch] = () => {
  if (!STATE.flags.w3_subIntro) {
    STATE.flags.w3_subIntro = true;
    G.afterFade = () => say(['THE SNAIL SUB', 'Lord Snapsworth\'s submarine: one enormous, very stolen snail shell, bolted full of brass.',
      by('MOLLY: It smells like low tide and bad decisions in here.', 'JONATHAN: Rivets on a seashell. Who did his welding? A crab? ...Oh. Right.')]);
  }
  enterDungeon('cdx');
};
APPLY_FLAGS.push(f => { if (f.w3_anthem) setRoomTiles('cdx', 2, 1, T3.gate, T3.grate); });
BAKE_HEAL.tart = 24; BAKE_NAME.tart = 'SALT TART';
ITEM_SPR.w3pearl = 'i_pearl'; ITEM_SPR.w3hook = 'i_hook'; ITEM_SPR.w3bigkey = 'i_bigkey3'; ITEM_SPR.w3book = 'i_book'; ITEM_SPR.w3note = 'i_bottle';
MENU_ICONS.push(s => s.items.hook ? 'i_hook' : null, s => (s.w3pearls || 0) && !s.flags.w3_pearlsDone ? 'i_pearl' : null, s => s.flags.w3_map && !s.flags.w3_dug ? 'i_map' : null);

// ---------- props ----------
w3spr('w3_crate', 16, 16, [{ in: w3box(1.5, 2, 14.5, 15), c: (x, y) => (Math.abs(x - y) < 1.2 || Math.abs(x + y - 16) < 1.2) ? 1 : 2 }], R => { R(2, 2, 12, 2, 1); R(3, 5, 1, 1, 0); R(12, 12, 1, 1, 0); });
SPRITE_PAL.w3_crate = ['#f8e070', '#c88c48', '#7c4c24', '#24140c'];
rebuildSprites();

// ---------- enemies ----------
const LEFTY = { w3_fish: 1, w3_turtle: 1, w3_splash: 1, w3_angler: 1, w3_puffer: 1, w3_seahorse: 0 };
ENEMIES.w3_jelly = { hp: 1, dmg: 1, spr: 'w3_jelly',
  init(e) { e.t = Math.random() * 100 | 0; e.ox = e.x; e.oy = e.y; },
  update(e) {
    const p = G.player; e.t++;
    e.ox += Math.sign(p.x - e.ox) * 0.1; e.oy += Math.sign(p.y - e.oy) * 0.1;
    const tx = e.ox + Math.sin(e.t / 40) * 14, ty = e.oy + Math.sin(e.t / 23) * 6;
    moveEnemy(e, clamp((tx - e.x) * 0.06, -0.8, 0.8), 0); moveEnemy(e, 0, clamp((ty - e.y) * 0.06, -0.8, 0.8));
    e.spr = (e.t >> 4) % 2 ? 'w3_jelly2' : 'w3_jelly';
  } };
ENEMIES.w3_urchin = { hp: 2, dmg: 1, spr: 'w3_urchin',
  init(e) { e.mode = 'wait'; e.t = 40; },
  update(e) {
    const p = G.player;
    if (e.mode === 'wait') {
      if (--e.t > 0) return;
      const dx = p.x - e.x, dy = p.y - e.y;
      if (Math.abs(dx) < 10 && Math.abs(dy) < 96) { e.mode = 'roll'; e.vx = 0; e.vy = Math.sign(dy) * 1.5; }
      else if (Math.abs(dy) < 10 && Math.abs(dx) < 96) { e.mode = 'roll'; e.vy = 0; e.vx = Math.sign(dx) * 1.5; }
      else e.t = 10;
    } else if (!moveEnemy(e, e.vx, e.vy)) { e.mode = 'wait'; e.t = 60; AUDIO.sfx('clink'); }
  } };
ENEMIES.w3_puffer = { hp: 1, dmg: 1, spr: 'w3_puffer',
  init(e) { e.mode = 'swim'; e.t = 90 + Math.random() * 60; e.face = -1; },
  hbox(e) { return e.mode === 'puff' ? { x: e.x - 2, y: e.y - 2, w: 18, h: 18 } : { x: e.x, y: e.y, w: e.w, h: e.h }; },
  update(e) {
    const p = G.player;
    if (e.mode === 'swim') {
      const a = Math.atan2(p.y - e.y, p.x - e.x); moveEnemy(e, Math.cos(a) * 0.35, Math.sin(a) * 0.35); e.face = p.x < e.x ? -1 : 1;
      if (--e.t <= 0) { e.mode = 'puff'; e.t = 100; e.spr = 'w3_puffer2'; AUDIO.sfx('boom'); }
    } else if (--e.t <= 0) { e.mode = 'swim'; e.t = 120; e.spr = 'w3_puffer'; }
  },
  onHit(e) {
    if (e.mode !== 'puff') return true;
    AUDIO.sfx('clink'); const p = G.player, dx = p.x - e.x, dy = p.y - e.y, d = Math.hypot(dx, dy) || 1; p.kx = dx / d * 2.5; p.ky = dy / d * 2.5; p.kt = 8;
    return false;
  } };
ENEMIES.w3_snip = Object.assign({}, ENEMIES.snip, { hp: 8,
  onDie(e) {
    e.dead = false; e.hidden = true;
    say(['SERGEANT SNIP: GLUB! Not AGAIN! Three worlds, three losses! My snorkel is FOGGED with SHAME!', 'SERGEANT SNIP: Lord Snapsworth is going to make me polish Gary\'s statue for a MONTH. SNIP SNIP... sob.'], () => {
      poofAt(e.x, e.y); e.dead = true; STATE.flags.w3_snip = true;
      G.ents.push({ kind: 'chest', x: 72, y: 48, w: 16, h: 16, solid: true, item: 'w3bigkey', flag: 'w3_c_bigkey', open: false });
      poofAt(72, 48); AUDIO.sfx('secret'); playRoomMusic();
    });
  } });
ENEMIES.w3_inkwell = { hp: 6, dmg: 2, spr: 'w3_ink_helm', big: true, boss: true,
  init(e) { e.w = 32; e.h = 28; e.mode = 'helm'; e.t = 90; e.vx = 0.7; e.a = 0; e.clinks = 0; e.atk = 0; },
  hbox(e) { return { x: e.x + 3, y: e.y + 4, w: 26, h: 24 }; },
  update(e) {
    const p = G.player; e.a += 0.04;
    if (e.mode === 'helm') {
      if (!moveEnemy(e, e.vx * (e.hp <= 2 ? 1.5 : 1), 0)) e.vx = -e.vx;
      moveEnemy(e, 0, clamp((18 + Math.sin(e.a) * 10 - e.y) * 0.05, -1, 1));
      if (--e.t <= 0) {
        e.atk++; e.t = e.hp <= 2 ? 70 : 100;
        if (e.atk % 2) {
          for (const s of [-0.35, 0, 0.35]) { const a = Math.atan2(p.y - e.y - 14, p.x - e.x - 12) + s; G.ents.push({ kind: 'proj', type: 'ink', x: e.x + 13, y: e.y + 22, w: 6, h: 6, vx: Math.cos(a) * 1.5, vy: Math.sin(a) * 1.5, dmg: 1 }); }
          AUDIO.sfx('snip');
        } else { G.ents.push({ kind: 'w3slam', x: p.x - 4, y: p.y - 6, w: 24, h: 24, t: 0 }); AUDIO.sfx('door'); }
      }
    } else {
      if (--e.mt <= 0) { e.mt = 16; const a = Math.random() * 6.28; e.evx = Math.cos(a) * 1.5; e.evy = Math.sin(a) * 1.5; }
      if (!moveEnemy(e, e.evx, e.evy)) e.mt = 0;
      if (--e.t <= 0) { e.mode = 'helm'; e.spr = 'w3_ink_helm'; e.t = 60; poofAt(e.x + 8, e.y + 4); AUDIO.sfx('clink'); G.ents = G.ents.filter(x => !x.w3helm); }
    }
  },
  onHit(e, dmg, src) {
    if (e.mode === 'helm') {
      if (src === 'hook') {
        e.mode = 'exposed'; e.t = 240; e.mt = 0; e.spr = 'w3_ink'; G.shake = 8; AUDIO.sfx('boom');
        G.ents.push({ kind: 'bucketfly', w3helm: true, x: e.x + 4, y: e.y, vx: (Math.random() - 0.5) * 2, vy: -3, t: 40 });
        if (!STATE.flags.w3_inkHint2) { STATE.flags.w3_inkHint2 = true; toast('HIS HELMET IS OFF! SWORD HIM!'); }
        return false;
      }
      AUDIO.sfx('clink'); e.clinks++;
      if (e.clinks === 3) toast('THAT DIVING HELMET IS TOO TOUGH! YANK IT OFF WITH THE ANCHOR HOOK (B)!');
      const p = G.player, dx = p.x - e.x - 12, dy = p.y - e.y - 12, d = Math.hypot(dx, dy) || 1; p.kx = dx / d * 2; p.ky = dy / d * 2; p.kt = 6;
      return false;
    }
    if (src === 'disc' || src === 'hook') { e.stun = 24; return false; }
    if (e.hp === 3) later(30, () => say(['CAPTAIN INKWELL: Ow! OW! Do you know how hard it is to find a helmet that fits EIGHT ARMS?', by('MOLLY: It only goes on your head.', 'JONATHAN: Technically it only needs to fit one head.')]));
    return true;
  },
  onDie(e) {
    e.dead = false; e.hidden = true; G.shake = 30; AUDIO.sfx('boom');
    G.ents = G.ents.filter(x => x.kind !== 'w3slam' && !(x.kind === 'proj' && x.type === 'ink'));
    for (let i = 0; i < 5; i++) later(i * 10, () => { poofAt(e.x + Math.random() * 20, e.y + Math.random() * 20); AUDIO.sfx('kill'); });
    later(60, () => {
      e.dead = true; STATE.flags.w3_boss = true; AUDIO.play('');
      say(['CAPTAIN INKWELL: Blub... okay! OKAY! I surrender! Snapsworth only paid me in BOTTLE CAPS anyway.', 'CAPTAIN INKWELL: I\'m going back to my old job. Writing angry letters. With my own ink.',
        'Captain Inkwell squirts out of a porthole in a puff of very embarrassed ink.'], () => {
        spawnPickup('w3book', 76, 60, { static: true, flag: 'w3_book', t: Infinity }); AUDIO.sfx('secret'); poofAt(72, 56);
      });
    });
  } };

// ---------- anchor hook (B item) ----------
B_ITEMS.hook = () => fireHook();
function hookMax() { return STATE.flags.w3book ? 120 : 88; }
function fireHook() {
  if (G.ents.some(e => e.kind === 'w3hook')) return;
  const p = G.player, [vx, vy] = DIRV[p.dir];
  G.ents.push({ kind: 'w3hook', x: p.x + 8 + vx * 6, y: p.y + 9 + vy * 6, vx, vy, dist: 0, state: 'out', carry: [], hit: new Set(), w: 0, h: 0 });
  p.swing = 0; AUDIO.sfx('disc');
}
function updateHook(h) {
  const p = G.player;
  if (h.state === 'out') {
    for (let i = 0; i < 4 && h.state === 'out'; i++) {
      h.x += h.vx; h.y += h.vy; h.dist++;
      if (h.x < 0 || h.y < 0 || h.x >= W || h.y >= PLAY_H || h.dist >= hookMax()) { h.state = 'back'; break; }
      const ch = localTile(h.x, h.y), d = TILEDEF[ch] || {};
      const tx = Math.floor(h.x / 16), ty = Math.floor(h.y / 16);
      if (d.post && !(tx === Math.floor((p.x + 8) / 16) && ty === Math.floor((p.y + 12) / 16))) {
        h.state = 'pull'; h.tx = tx * 16; h.ty = ty * 16 - 6; h.x = tx * 16 + 8; h.y = ty * 16 + 8; AUDIO.sfx('clink'); break;
      }
      if (tileSolid(ch) && !d.hookOver && !d.water) { h.state = 'back'; AUDIO.sfx('clink'); poofSmall(h.x, h.y); break; }
      const hb = { x: h.x - 3, y: h.y - 3, w: 6, h: 6 };
      for (const e of G.ents) {
        if (e.dead || e.hidden || e === h) continue;
        if (e.enemy && !h.hit.has(e) && overlap(hb, e.hbox ? e.hbox() : e)) { h.hit.add(e); hitEnemy(e, 1, h.x, h.y, 'hook'); h.state = 'back'; break; }
        if (e.kind === 'pickup' && overlap(hb, e)) { e.dead = true; h.carry.push(e); continue; }
        if (e.solid && overlap(hb, e)) { h.state = 'back'; AUDIO.sfx('clink'); break; }
      }
    }
  } else if (h.state === 'back') {
    const tx = p.x + 8, ty = p.y + 9, dx = tx - h.x, dy = ty - h.y, d = Math.hypot(dx, dy);
    if (d < 6) { h.dead = true; for (const c of h.carry) collect(c); return; }
    h.x += dx / d * 5; h.y += dy / d * 5;
  } else {
    const dx = h.tx - p.x, dy = h.ty - p.y, d = Math.hypot(dx, dy);
    if (d <= 4) { p.x = h.tx; p.y = h.ty; h.dead = true; return; }
    p.x += dx / d * 4; p.y += dy / d * 4; p.walk++;
  }
  for (const c of h.carry) { c.x = h.x - 4; c.y = h.y - 4; }
}
const hookOut = () => G.ents.some(e => e.kind === 'w3hook' && !e.dead);

// ---------- player: hook freeze, currents, helmet bubbles ----------
const _updatePlayer3 = updatePlayer;
updatePlayer = function () {
  if (hookOut()) return;
  _updatePlayer3();
  if (!inW3() || G.scroll || G.mode !== 'play' || G.holdItem) return;
  const p = G.player;
  if (p.kt > 0) return;
  const d = TILEDEF[localTile(p.x + 8, p.y + 12)];
  if (d && d.cur) {
    tryMovePlayer(p, d.cur[0] * 1.35, 0); tryMovePlayer(p, 0, d.cur[1] * 1.35);
    if (roomKey() === 'cd:1,1' && KEYS.down && !G.w3rip) {
      G.w3rip = true;
      toast(STATE.flags.w3_splash ? 'THE RIPTIDE! TOO STRONG TO SWIM. ASK SPLASH FOR A RIDE!' : 'THE RIPTIDE IS TOO STRONG TO SWIM AGAINST!');
    }
    checkEdges();
  }
  if (G.frame % 110 === 0) G.parts.push({ x: p.x + 9, y: p.y - 2, vx: 0, vy: -0.45, t: 70, c: 0, s: 2 });
};
const _updatePlay3 = updatePlay;
updatePlay = function () {
  _updatePlay3();
  if (G.mode !== 'play' || G.msg || G.choice || G.scroll || G.menu) return;
  const p = G.player;
  for (const e of G.ents) {
    if (e.dead) continue;
    if (e.kind === 'w3hook') updateHook(e);
    else if (e.kind === 'w3slam') {
      e.t++;
      if (e.t === 44) { G.shake = 8; AUDIO.sfx('boom'); }
      if (e.t >= 44 && e.t < 52 && overlap(phit(p), { x: e.x + 3, y: e.y + 4, w: 18, h: 18 })) hurtPlayer(1, e.x + 12, e.y + 12);
      if (e.t > 64) e.dead = true;
    }
  }
  G.ents = G.ents.filter(e => !e.dead);
};
const _updateProj3 = updateProj;
updateProj = function (pr) {
  const was = pr.dead, inv = G.player.inv;
  _updateProj3(pr);
  if (pr.type === 'ink' && pr.dead && !was && G.player.inv === 60 && inv !== 60) G.w3ink = 110;
};

// ---------- sword: puzzle clams and Splash's net ----------
const _swordHits3 = swordHits;
swordHits = function () {
  _swordHits3();
  const p = G.player;
  if (!inW3() || p.swing > 11 || p.swing < 3) return;
  const sb = swordBox(p);
  for (const e of G.ents) {
    if (p.hitSet.has(e) || e.dead) continue;
    if (e.kind === 'w3clam' && overlap(sb, e)) { p.hitSet.add(e); hitClam(e); }
    if (e.kind === 'npc' && e.id === 'w3_splash' && !STATE.flags.w3_splash && overlap(sb, { x: e.x, y: e.y, w: 24, h: 16 })) { p.hitSet.add(e); cutNet(e); }
  }
};
function hitClam(c) {
  if (STATE.flags.w3_anthem || c.open) return;
  G.w3seq = G.w3seq || [];
  c.open = true; AUDIO.sfx('pickup');
  if (c.n !== G.w3seq.length + 1) {
    later(24, () => {
      G.ents.forEach(e => { if (e.kind === 'w3clam') e.open = false; }); G.w3seq = []; AUDIO.sfx('hurt');
      const k = STATE.flags.w3_fights || 0; STATE.flags.w3_fights = k + 1;
      say(['The clams snap shut.'].concat(W3ANTHEM_FIGHTS[k % W3ANTHEM_FIGHTS.length]));
    });
    return;
  }
  G.w3seq.push(c.n);
  if (G.w3seq.length === 4) {
    STATE.flags.w3_anthem = true; applyFlags(); AUDIO.sfx('secret'); G.shake = 12;
    later(20, () => say(['FWOOSH! The ballast tanks blow. Somewhere above, a gate clanks open!', by('MOLLY: One for the king, two for the claw, three for the shiny, four for Gary.', 'JONATHAN: Four for Gary. They really built a whole culture around Gary.'),
      other() + ' (from the bag): Can we sing it?', hero() + ': No.']));
  }
}
function cutNet(e) {
  STATE.flags.w3_splash = true; AUDIO.sfx('secret'); poofAt(e.x + 4, e.y); G.shake = 6;
  for (let i = 0; i < 10; i++) G.parts.push({ x: e.x + 12, y: e.y + 8, vx: (Math.random() - 0.5) * 3, vy: -Math.random() * 2, t: 30, c: 3, s: 1, g: 0.05 });
  later(15, () => say(['SNIP! The net falls away.', 'SPLASH: EEEE-EE-EEEEE!', 'Splash is free! She does a happy flip and splashes everyone. Somehow. Underwater.',
    'JACKSON: You did it! Splash says thank you. I mean, I THINK she does. She also might want a fish.',
    'JACKSON: The crab patrol came from the SUB DOCK, south of the reef. Past the RIPTIDE. Nobody can swim that... except Splash.', 'Talk to Splash for a ride!'], () => {
    for (const x of G.ents) if (x.kind === 'pickup' && x.photo === W3P + 1) x.hidden = false;
  }));
  if (!STATE.flags.w3_photo1) spawnPickup('photo', 20, 100, { static: true, flag: 'w3_photo1', photo: W3P + 1, t: Infinity });
}

// ---------- pushable crate & plate ----------
const _updateBlock3 = updateBlock;
updateBlock = function (b) {
  const was = !!b.moving;
  _updateBlock3(b);
  if (G.map !== 'cdx' || !was || b.moving || STATE.flags.w3_plate) return;
  if (localTile(b.x + 8, b.y + 8) === T3.plate) {
    STATE.flags.w3_plate = true; b.fixed = true; AUDIO.sfx('secret'); G.shake = 8;
    for (const e of G.ents) if (e.kind === 'chest' && e.hidden) { e.hidden = false; poofAt(e.x, e.y); }
    toast('CLUNK! A CHEST APPEARS!');
  }
};

// ---------- rooms ----------
const _spawnRoom3 = spawnRoom;
spawnRoom = function () {
  const k = roomKey(), first = !(STATE.visited && STATE.visited[k]);
  _spawnRoom3();
  G.w3seq = []; G.w3rip = false;
  if (!inW3()) return;
  for (const e of G.ents) {
    if (e.kind === 'chest' && e.cond === 'w3plate') e.hidden = !STATE.flags[e.flag] && !STATE.flags.w3_plate;
    if (e.kind === 'block') e.w3 = true;
  }
  if (k === 'cdx:2,2') for (const [x, y, n] of W3CLAMS) G.ents.push({ kind: 'w3clam', x: x * 16, y: y * 16, w: 16, h: 16, solid: true, n, open: !!STATE.flags.w3_anthem });
  if (k === 'cd:0,2' && STATE.flags.w3_map && !STATE.flags.w3_dug) G.ents.push({ kind: 'deco', spr: 'xmark', x: 6 * 16 + 4, y: 6 * 16 + 4, w: 8, h: 8 });
  if (k === 'cd:3,2' && STATE.flags.w3_boss) G.ents.push({ kind: 'deco', spr: vanSpr(), x: 104, y: 56, w: 40, h: 40, w3van: true });
  if (G.map === 'cd' && first && W3NAMES[k]) banner(W3NAMES[k]);
};
const once = (flag, fn) => { if (!STATE.flags[flag]) { STATE.flags[flag] = true; later(15, fn); } };
Object.assign(ROOM_EVENTS, {
  'cd:2,0': () => { playRoomMusic(); once('w3_bayIntro', () => say(['BUBBLE BAY. A tiny town of shell houses, glowing vents and gossiping fish.', by('MOLLY: Somebody here has seen Jackson. Moms know these things.', 'JONATHAN: A town! Towns have shops. And bakeries. And gossip.')])); },
  'cd:0,1': () => { playRoomMusic(); once('w3_clamIntro', () => say(['GRANDMA CLAMANTHA: Yoo-hoo! Dearies! Over here! I\'m the clam. Obviously.'])); },
  'cd:0,2': () => { playRoomMusic(); once('w3_garyIntro', () => say(['A giant stone crab looms over a little reef garden, surrounded by flowers and very sad crab guards.', by('JONATHAN (from the bag): ...They built him a STATUE.', 'JONATHAN: ...They built him a statue.'), 'MOLLY: Jonathan.', 'JONATHAN: In my defense, the butter was REALLY good.', 'MOLLY: That\'s not a defense. That\'s a confession.'])); },
  'cd:1,2': () => { playRoomMusic(); once('w3_dockIntro', () => say(['There it is. Lord Snapsworth\'s SNAIL-SHELL SUBMARINE, moored at a crab-built dock.', by('MOLLY: Chris and Olivia have to be in there.', 'JONATHAN: Giant snail shell, brass rivets, one periscope. I\'d be impressed if I wasn\'t so mad.'), 'The hatch is on the front. Walk into it to go inside.'])); },
  'cd:2,1': () => { playRoomMusic(); once('w3_trenchIntro', () => say(['A deep, dark trench. Little stone mooring posts poke out of the water, each with an iron ring.', STATE.items.hook ? 'Hook the rings with the ANCHOR HOOK (B) to zip across!' : by('MOLLY: If only we had a rope. Or a grappling hook.', 'JONATHAN: A grappling hook would solve this. A grappling hook solves most things.')])); },
  'cdx:0,2': () => { playRoomMusic(); once('w3_crateIntro', () => say([by('MOLLY: A crate full of stolen BOTTLE CAPS. And a floor plate. Push the crate onto it!', 'JONATHAN: Pressure plate. Heavy crate of bottle caps. This is a textbook problem.'), 'If the crate gets stuck, leave the room and come back to reset it.'])); },
  'cdx:2,2': () => { playRoomMusic(); if (!STATE.flags.w3_anthem) once('w3_anthemIntro', () => say(['Four giant clams are wired to the ballast tanks. Each one puffs out a different number of bubbles.', 'A brass plaque says: "HIT THE CLAMS IN ORDER OF THE CRAB ANTHEM." Read the plaque for the words.'])); },
  'cdx:1,1': () => { playRoomMusic(); if (!STATE.items.hook) once('w3_messIntro', () => say(['The mess hall is half flooded. Iron rings poke out on both sides of the water.', by('MOLLY: We need a way to pull ourselves across.', 'JONATHAN: We need a hook. And a rope. And ideally a hook ON a rope.')])); },
  'cdx:0,1': () => {
    if (STATE.flags.w3_snip) return playRoomMusic();
    AUDIO.play('boss');
    later(20, () => say(['SERGEANT SNIP (in a tiny snorkel): HALT! Snip snip! You beat me TWICE, Crab-Leg Eater, but now I\'ve trained... UNDERWATER!',
      by('MOLLY: You live underwater. You\'re a crab.', 'JONATHAN: You live underwater. You\'re a crab.'), 'SERGEANT SNIP: ...I\'ve trained HARDER underwater! SNIP SNIP!']));
  },
  'cdx:1,0': () => {
    if (STATE.flags.w3_boss) return playRoomMusic();
    AUDIO.play('boss');
    later(20, () => say(['THE BRIDGE. At the wheel, an octopus in a captain\'s hat and a brass diving helmet.',
      'CAPTAIN INKWELL: Ahoy, landlubbers! Captain Inkwell, octopus for hire. Eight arms, zero morals, very reasonable rates!',
      'CAPTAIN INKWELL: Lord Snapsworth paid me a whole PILE of bottle caps to sink you. Do you know how many bottle caps that is?',
      by('MOLLY: ...Eight?', 'JONATHAN: Eight.'), 'CAPTAIN INKWELL: ...It\'s eight. FIRE THE INK!']));
  },
});

// ---------- drawing ----------
const _drawRoom3 = drawRoom;
drawRoom = function (map, rx, ry, ox, oy) {
  _drawRoom3(map, rx, ry, ox, oy);
  if (map !== 'cd') return;
  const t = G.tiles[map], bx = rx * RW, by0 = ry * RH;
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
    const ch = t[by0 + y][bx + x];
    const left = x > 0 ? t[by0 + y][bx + x - 1] : '', up = y > 0 ? t[by0 + y - 1][bx + x] : '';
    if (left === ch || up === ch) continue;
    const px = ox + x * TS, py = oy + y * TS;
    if (ch === T3.van && !G.w3hideVan) spr(ctx, vanSpr(), px + 4, py - 8);
    if (ch === T3.statue) spr(ctx, 'w3_gary', px, py - 12);
    if (ch === T3.geyser) for (let i = 0; i < 6; i++) { const ph = (G.frame * 0.7 + i * 23) % 70; circ('rgba(255,255,255,0.8)', 0, px + 16 + Math.sin((G.frame + i * 40) / 12) * 4, py + 20 - ph, 1 + (i % 3) * 0.6, 0.6); }
  }
  if (rx === 1 && ry === 2) { spr(ctx, 'w3_snailsub', ox + 26, oy + 20); blit(tileCanvas(T3.hatch, G.frame >> 5), ox + 80, oy + 48, 16, 16); }
};
const _drawEnt3 = drawEnt;
drawEnt = function (e) {
  if (e.hidden) return _drawEnt3(e);
  if (e.kind === 'w3hook') {
    const p = G.player, sx = p.x + 8, sy = p.y + 9, d = Math.hypot(e.x - sx, e.y - sy);
    for (let i = 4; i < d; i += 4) { const x = sx + (e.x - sx) * i / d, y = sy + (e.y - sy) * i / d; F('#9098a8', 3, x - 1, y - 1, 2, 2); F('#e8ecf4', 0, x - 0.5, y - 0.5, 1, 1); }
    spr(ctx, 'i_hook', e.x - 4, e.y - 4); return;
  }
  if (e.kind === 'w3clam') {
    spr(ctx, e.open ? 'w3_clam_o' : 'w3_clam', e.x, e.y);
    if (!e.open) for (let i = 0; i < e.n; i++) { const ph = (G.frame * 0.5 + i * 14) % 40; circ('rgba(255,255,255,0.85)', 0, e.x + 5 + i * 2.2, e.y + 4 - ph * 0.6, 1.2, 0.7); }
    return;
  }
  if (e.kind === 'w3slam') {
    if (e.t < 44) { const r = 4 + e.t / 5; ctx.save(); ctx.globalAlpha = 0.35; circ('#401030', 3, e.x + 12, e.y + 18, r); ctx.restore(); spr(ctx, 'w3_tentacle', e.x + 4, e.y - 40 + e.t * 0.6); }
    else spr(ctx, 'w3_tentacle', e.x + 4, e.y - 10 + Math.min(4, (e.t - 44)));
    return;
  }
  if (e.kind === 'proj' && e.type === 'ink') { circ('#2c1030', 3, e.x + 3, e.y + 3, 3.2); circ('#a05090', 2, e.x + 2, e.y + 2, 1); return; }
  if (e.kind === 'bucketfly' && e.w3helm) { spr(ctx, 'w3_helmet', e.x, e.y); return; }
  if (e.kind === 'block' && e.w3) { spr(ctx, 'w3_crate', e.x, e.y); return; }
  if (e.kind === 'deco' && e.w3van) { spr(ctx, e.spr, e.x, e.y - 24); return; }
  if (e.kind === 'npc' && (e.spr in LEFTY)) {
    const bob = e.id === 'w3_splash' ? Math.round(Math.sin(G.frame / 14) * 1.5) : 0;
    spr(ctx, e.spr, e.x, e.y + bob, LEFTY[e.spr] ? e.dir === 'right' : e.dir === 'left');
    if (e.id === 'w3_splash' && !STATE.flags.w3_splash) for (let i = 0; i <= 24; i += 4) { F('#40382c', 3, e.x + i, e.y - 1 + bob, 1, 18); F('#40382c', 3, e.x - 1, e.y + (i * 0.66 | 0) + bob, 26, 1); }
    return;
  }
  if (e.kind === 'enemy' && e.type.startsWith('w3_') && ENEMIES[e.type].spr) {
    if (e.inv > 0 && (e.inv >> 1) % 2) return;
    const big = ENEMIES[e.type].big;
    let x = e.x - (big ? 0 : 1), y = e.y - (big ? 0 : 1);
    if (e.stun > 0) x += (G.frame % 8 < 4) ? -1 : 1;
    if (e.type === 'w3_urchin' && e.mode === 'roll') y += (G.frame >> 2) % 2;
    const flip = e.type === 'w3_puffer' ? e.face > 0 : false;
    spr(ctx, e.spr, x, y, flip);
    if (e.stun > 0) { const a = G.frame / 6; rect(ctx, x + 8 + Math.cos(a) * 6, y - 2 + Math.sin(a) * 2, 2, 2, 3); }
    return;
  }
  return _drawEnt3(e);
};
const _drawPlayer3 = drawPlayer;
drawPlayer = function (ox = 0, oy = 0) {
  _drawPlayer3(ox, oy);
  const p = G.player;
  if (!inW3() || !p || p.hidden || (p.inv > 0 && (p.inv >> 2) % 2)) return;
  const cx = p.x + 8 + ox, cy = p.y + 5 + oy;
  if (HD) {
    ctx.save(); ctx.fillStyle = 'rgba(190,230,255,0.16)'; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 0.6;
    ctx.beginPath(); ctx.arc(cx, cy, 7.6, 0, 6.2832); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(cx - 3.6, cy - 3.8, 1.8, 0.9, -0.7, 0, 6.2832); ctx.fill(); ctx.restore();
  } else {
    for (let a = 0; a < 40; a++) { const t = a / 40 * 6.2832; if (t > 0.95 && t < 2.2) continue; rect(ctx, Math.round(cx + Math.cos(t) * 7.6 - 0.5), Math.round(cy + Math.sin(t) * 7.6 - 0.5), 1, 1, 0); }
    rect(ctx, cx - 5, cy - 4, 1, 1, 0); rect(ctx, cx - 4, cy - 5, 1, 1, 0);
  }
};
const _drawWorld3 = drawWorld;
drawWorld = function () {
  _drawWorld3();
  if (!inW3() || G.scroll) return;
  const fr = G.frame, k = roomKey();
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, PLAY_H); ctx.clip();
  if (COLOR_MODE) { ctx.fillStyle = G.map === 'cd' ? 'rgba(30,110,200,0.10)' : 'rgba(10,40,80,0.12)'; ctx.fillRect(0, 0, W, PLAY_H); }
  if (HD && G.map === 'cd' && k !== 'cd:2,2') {
    for (let i = 0; i < 4; i++) {
      const x0 = ((i * 57 + fr * 0.12) % 230) - 50, sway = Math.sin(fr / 90 + i) * 8;
      const g = ctx.createLinearGradient(0, 0, 0, PLAY_H); g.addColorStop(0, 'rgba(255,255,225,0.17)'); g.addColorStop(1, 'rgba(255,255,225,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0 + 14, 0); ctx.lineTo(x0 + 42 + sway, PLAY_H); ctx.lineTo(x0 + 20 + sway, PLAY_H); ctx.closePath(); ctx.fill();
    }
  }
  G.w3bub = G.w3bub || [];
  if (G.w3bub.length < (HD ? 14 : 7) && Math.random() < 0.05) G.w3bub.push({ x: Math.random() * W, y: PLAY_H + 4, r: 0.8 + Math.random() * 1.8, s: 0.25 + Math.random() * 0.4, ph: Math.random() * 6 });
  for (const b of G.w3bub) {
    b.y -= b.s; b.x += Math.sin((fr + b.ph * 40) / 25) * 0.2;
    if (HD) { ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.2832); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(b.x - b.r * 0.45, b.y - b.r * 0.55, 0.6, 0.6); }
    else rect(ctx, b.x | 0, b.y | 0, b.r > 1.6 ? 2 : 1, b.r > 1.6 ? 2 : 1, 0);
  }
  G.w3bub = G.w3bub.filter(b => b.y > -4);
  if (k === 'cd:2,2') {
    const p = G.player, lum = G.ents.find(e => e.id === 'w3_lumen');
    const dark = ctx.createRadialGradient(p.x + 8, p.y + 8, 18, p.x + 8, p.y + 8, 80);
    dark.addColorStop(0, 'rgba(0,6,24,0)'); dark.addColorStop(1, 'rgba(0,6,24,0.78)');
    ctx.fillStyle = dark; ctx.fillRect(0, 0, W, PLAY_H);
    if (lum) { const g = ctx.createRadialGradient(lum.x + 4, lum.y + 2, 1, lum.x + 4, lum.y + 2, 30); g.addColorStop(0, 'rgba(255,250,150,0.45)'); g.addColorStop(1, 'rgba(255,250,150,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, PLAY_H); }
  }
  if (G.w3ink > 0) {
    G.w3ink--; ctx.globalAlpha = Math.min(1, G.w3ink / 40) * 0.72;
    for (const [x, y, r] of [[30, 30, 15], [112, 46, 18], [62, 98, 16], [140, 110, 12], [20, 100, 11]]) circ('#1c0c24', 3, x, y, r);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
};
const _drawMenu3 = drawMenu;
drawMenu = function () {
  _drawMenu3();
  if (!inW3()) return;
  rect(ctx, 7, 66, 86, 10, 0);
  drawText(ctx, 'PEARLS ' + (STATE.w3pearls || 0) + '/5', 8, 68);
};

// ---------- interactions ----------
const _interact3 = interact;
interact = function () {
  if (!inW3()) return _interact3();
  const p = G.player, [vx, vy] = DIRV[p.dir], px = p.x + 8 + vx * 13, py = p.y + 9 + vy * 14;
  const pt = { x: px - 2, y: py - 2, w: 4, h: 4 };
  if (G.ents.some(e => !e.hidden && !e.dead && (e.kind === 'npc' || e.kind === 'chest') && overlap(pt, e))) return _interact3();
  const ch = localTile(px, py);
  if (ch === T3.sign) { say(W3SIGNS[roomKey() + ':' + Math.floor(px / 16) + ',' + Math.floor(py / 16)] || ['The writing is covered in barnacles.']); return true; }
  if (ch === T3.counter) { const pt2 = { x: pt.x + vx * 16, y: pt.y + vy * 16, w: 4, h: 4 }; const e = G.ents.find(e => e.kind === 'npc' && overlap(pt2, e)); if (e) return doInteract(e); }
  if (ch === T3.van) { vanMenu(); return true; }
  if (ch === T3.vent) { w3Bake(); return true; }
  if (ch === T3.geyser) { geyserTalk(); return true; }
  if (ch === T3.statue) { say(['GARY. Carved in stone. He looks... delicious. You feel terrible for thinking that.']); return true; }
  return _interact3();
};
function geyserTalk() {
  if (!STATE.flags.w3_boss) return say(['OLD FACEFUL. Every few seconds, scalding water roars up out of the vent and straight up toward the surface.',
    'A plaque: "DO NOT PLUG. LAST PLUGGED 1622. RESULTS: UPSETTING."']);
  choose('PLUG OLD FACEFUL WITH THE VAN?', ['LAUNCH!', 'NOT YET'], i => { if (i === 0) w3Farewell(); });
}
const _shovel3 = B_ITEMS.shovel;
B_ITEMS.shovel = () => inW3() ? w3Dig() : _shovel3();
function w3Dig() {
  const p = G.player, [vx, vy] = DIRV[p.dir], px = p.x + 8 + vx * 13, py = p.y + 9 + vy * 14, ch = localTile(px, py);
  p.swing = 0; G.holdItem = { spr: 'i_shovel', t: 14 };
  if (![T3.floor, T3.grass, T3.bubbles].includes(ch)) { AUDIO.sfx('clink'); return; }
  AUDIO.sfx('hit');
  const tx = Math.floor(px / 16), ty = Math.floor(py / 16);
  for (let i = 0; i < 6; i++) G.parts.push({ x: tx * 16 + 8, y: ty * 16 + 8, vx: (Math.random() - 0.5) * 2, vy: -Math.random() * 2, t: 20, c: 1, g: 0.15 });
  if (roomKey() === 'cd:0,2' && tx === 6 && ty === 6 && STATE.flags.w3_map && !STATE.flags.w3_dug) {
    STATE.flags.w3_dug = true; STATE.dollars = Math.min(999, STATE.dollars + 30); G.ents = G.ents.filter(e => e.spr !== 'xmark'); AUDIO.sfx('secret');
    later(10, () => say(['You dug up NEIGHBERT\'S TREASURE! A rusty tin with 30 SAND DOLLARS...', '...and a note: "IF FOUND, I HAVE MOVED ON TO BIGGER TREASURE. -GARY"', by('MOLLY: Gary had a treasure stash?', 'JONATHAN: Gary had a savings plan. I feel worse now.')], () => getItem('shell')));
    return;
  }
  const r = Math.random();
  if (r < 0.12) spawnPickup('dollar', tx * 16 + 4, ty * 16 + 4); else if (r < 0.15) spawnPickup('berry', tx * 16 + 4, ty * 16 + 4);
}

// ---------- items ----------
const _getItem3 = getItem;
getItem = function (item, src) {
  const take = () => { if (src && src.flag) STATE.flags[src.flag] = true; };
  const hold = (s) => { G.holdItem = { spr: s, t: 50 }; AUDIO.sfx('fanfare'); };
  switch (item) {
    case 'w3pearl': {
      take(); const n = STATE.w3pearls = (STATE.w3pearls || 0) + 1; hold('i_pearl');
      return say(['You found a PEARL! (' + n + ' of 5)', n >= 5 ? 'That\'s all five! Bring them to Grandma Clamantha in the CLAM GARDEN.' : 'Grandma Clamantha in the CLAM GARDEN lost five of these.']);
    }
    case 'w3hook': take(); STATE.items.hook = true; STATE.bItem = 'hook'; hold('i_hook');
      return say(['You got the ANCHOR HOOK!', 'Press B to fire it. It grabs iron RINGS and zips you across water, snags far-off items, and yanks things off of enemies.',
        'Switch B items from the MENU.', by('MOLLY: A tiny anchor on a chain. Very nautical. Very practical.', 'JONATHAN: It\'s a grappling hook. I have wanted a grappling hook my ENTIRE life.')]);
    case 'w3bigkey': take(); STATE.bigKeys = STATE.bigKeys || {}; STATE.bigKeys.cdx = true; hold('i_bigkey3');
      return say(['You got the BIG KEY! It opens the bridge door, north of the flooded mess.']);
    case 'w3note': take(); STATE.notes = (STATE.notes || 0) + 1; hold('i_bottle');
      return say(['A MESSAGE IN A BOTTLE, in kid handwriting:\n"STILL OK! THE CRAB THINKS I\'M A VERY SHINY DOLL. HE KEEPS ME IN HIS TREASURE PILE. -NORA"',
        '"P.S. HE SAYS WE\'RE GOING UP NEXT. NOT DOWN. UP. CRABS CAN\'T FLY. RIGHT?"',
        by('MOLLY: Up? Nora, sweetheart, hang on. We\'re coming.', 'JONATHAN: Up. Crabs can\'t fly. ...Can crabs fly?')], () => later(20, w3CutawayMid));
    case 'w3book': take(); return gotBook3();
  }
  return _getItem3(item, src);
};
function gotBook3() {
  STATE.flags.w3book = true; STATE.maxHp += 2; STATE.hp = STATE.maxHp; G.holdItem = { spr: 'i_book', t: 50 }; AUDIO.sfx('fanfare');
  say(['You got BOOK #3: THE DEEP-SEA BESTIARY! And your hearts grow by one!',
    by('MOLLY: Oh, I love this one. The kraken chapter. I read it to the boys once and Brooks slept in our bed for a week.', 'JONATHAN: Chapter seven proves octopuses can open jars. That explains a LOT about Inkwell.'),
    'Chapter twelve, "Knots of the Deep," teaches the ANCHOR HOOK new tricks: it now reaches much farther!',
    'Through the bridge window, you see Snapsworth\'s crab army swimming UP... straight up... into a column of roaring hot water...'], () => later(30, w3CutawayBoss));
}

// ---------- NPCs ----------
const rot = (n, ...c) => c[n % c.length];
Object.assign(TALK, {
  w3_sam: (s, n) => rot(n, ['SAM: Did you know sharks are older than DINOSAURS? And Old Shelby the turtle is probably older than sharks.'],
    ['SAM: I\'m guarding the van. Brooks is licking the window. From the inside. I think.'], ['SAM: Jackson rode off on a DOLPHIN. A DOLPHIN, Mom. Dad. Whoever\'s out of the bag.']),
  w3_brooks: (s, n) => rot(n, ['BROOKS: I\'m digging for underwater treasure! It\'s SO slow. The sand keeps floating back.'], ['BROOKS: Is that fish wearing a TIE? I want a tie.']),
  w3_jackson: (s, n) => {
    if (s.flags.w3_boss) return roomKey() === 'cd:3,2'
      ? ['JACKSON: Splash says the crabs shot straight up OLD FACEFUL. All the way to the sky.', 'JACKSON: Sam and Brooks are already buckled in. Brooks is licking the window again.', 'JACKSON: Ready when you are. Check the geyser.']
      : ['JACKSON: Splash says hi. Probably. Her "hi" and her "fish, please" sound the same.'];
    if (!s.flags.w3_splash) return n === 0 ? [
      by('JACKSON: Mom! Don\'t freak out. I\'m fine.', 'JACKSON: Dad! Finally.'),
      by('MOLLY: You swam off ALONE into the OCEAN?!', 'JONATHAN: You rode a DOLPHIN, alone, into the OCEAN?'),
      'JACKSON: I\'m the oldest. Somebody had to scout. Anyway, a crab patrol threw a NET on my dolphin. Her name\'s Splash. I named her.',
      'JACKSON: Can you cut her free? Just swing your sword at the net.',
      by('MOLLY: We are TALKING about this later, mister.', 'JONATHAN: Swam ahead, made a friend, made a plan. ...Honestly? Proud.'),
      by('JACKSON: Mom. Please don\'t call me "mister" in front of the dolphin.', 'JACKSON: Your chest hair is creating drag, by the way. I could see it from over there.')]
      : ['JACKSON: Swing your sword at the net. Splash is getting grumpy. That\'s her grumpy squeak.'];
    return rot(n, ['JACKSON: Splash can take you past the RIPTIDE to the sub dock. Just talk to her.'],
      ['JACKSON: Splash can also do the RING DASH. Five sand dollars, I hold the stopwatch. Get 20 rings for a prize!'],
      by(['JACKSON: Mom, you\'re doing the worried face.', 'MOLLY: I always do the worried face.', 'JACKSON: Fair.'], ['JACKSON: Dad, why are you like this?', 'JONATHAN: Genetics. You\'re next.', 'JACKSON: ...Please no.']));
  },
  w3_splash: (s, n) => s.flags.w3_splash ? ['SPLASH: Eee-ee-EEE!', 'Splash nudges you with her nose. She wants to help!'] : ['A DOLPHIN, tangled in a crab net! She squeaks sadly.', 'Swing your sword at the net to cut her free.'],
  w3_shop: (s, n) => rot(n, ['SIR NEIGHBERT: Welcome to SUNKEN SUNDRIES! Established 1622. Under new management since 1623.'],
    ['SIR NEIGHBERT: Seahorse dads carry the babies, you know. I have four hundred children. I am SO tired.', by('MOLLY: Three boys. I hear you.', 'JONATHAN: Three boys. ...Respect.')],
    ['SIR NEIGHBERT: The monocle? Purely decorative. I can\'t see out of it. I can\'t see out of the other eye either. Fish problems.']),
  w3_crumbs: (s, n) => !s.flags.w3_crumbsMet ? ['CRUMBS: Don\'t scream! I\'m a crab, but I QUIT the army. Turns out I\'d rather BAKE than PINCH.',
    'CRUMBS: That vent is four hundred degrees. Perfect for tarts. FLOUR, BERRIES and SEA SALT make my famous SEA SALT TART. Heals almost everything.',
    'CRUMBS: The army used to whisper about a legendary CHICKEN POT PIE up on land...', by('MOLLY: ...I have no idea what you\'re talking about.', 'JONATHAN: I am contractually not allowed to discuss the pie.')]
    : rot(n, ['CRUMBS: Lord Snapsworth makes the whole army salute a portrait of Gary every morning. Twice on Gary\'s birthday.'],
      ['CRUMBS: Your friends? Snapsworth keeps them in his SNAIL SUB at the dock, south past the riptide. Nobody swims the riptide. Except dolphins.'],
      ['CRUMBS: Oven\'s hot! Want to bake?']),
  w3_shelby: (s, n) => rot(n, ['OLD SHELBY: Back in my day we didn\'t have crab KINGS. We had crab MAYORS. Elected. Term limits.'],
    ['OLD SHELBY: OLD FACEFUL, down at the Deep Gate, shoots water clear up to the clouds. Saw a van ride it once.', 'OLD SHELBY: ...No, wait. That hasn\'t happened yet. I\'m a hundred and fifty. Time is soup.'],
    ['OLD SHELBY: The trench to the south has iron mooring rings. Pirates used them. Or was it crabs? Or was it Tuesday?']),
  w3_gill: (s, n) => rot(n, by(['GILL: Ma\'am, there\'s a whole kelp forest growing on your husband.', 'MOLLY: That\'s just Jonathan.'], ['GILL: Sir, can I live in your chest hair? The rent down here is OUTRAGEOUS.', 'JONATHAN: ...I\'ll allow it. No parties.']),
    ['GILL: Did you hear? A man with a GLOWING sunburn went by with the crab army. The anglerfish thought he was their mom.'],
    ['GILL: Grandma Clamantha lost all her pearls. FIVE of them! The crabs knocked them loose and they rolled EVERYWHERE.']),
  w3_lumen: (s, n) => rot(n, ['LUMEN: Don\'t mind the light. It\'s not a lure. I\'m just friendly. Mostly.'],
    ['LUMEN: A man went by with the crab army, and his SUNBURN was glowing brighter than me! I\'ve never felt so insecure.', 'LUMEN: He kept pointing at fish and yelling bird names. Lovely man.'],
    ['LUMEN: The pearls Clamantha lost? One rolled into the trench, one into the current canyon, one by the Deep Gate... and one is right over there in the dark.']),
  w3_shelldon: (s, n) => rot(n, ['SHELLDON: Shelldon Shellington, SHELL ESTATES! Every hermit crab needs a home. Location, location, low tide!'],
    ['SHELLDON: I sold Lord Snapsworth that snail shell, you know. Biggest commission of my life. No regrets. Some regrets.']),
  w3_clamantha: (s, n) => {
    const c = s.w3pearls || 0;
    if (s.flags.w3_pearlsDone) return rot(n, ['GRANDMA CLAMANTHA: My pearls, home where they belong! I could just clap. If I had hands.'], ['GRANDMA CLAMANTHA: Pearl of wisdom, dearie: never eat a crab in front of its cousin.']);
    if (c >= 5) return ['GRANDMA CLAMANTHA: All FIVE of my pearls! Oh, you sweet things. Come here. No, closer. I\'m a clam, I can\'t move.', 'GRANDMA CLAMANTHA: Take this. I\'ve been saving it for someone special. And a pearl of wisdom, free:',
      'GRANDMA CLAMANTHA: Never eat a crab in front of its cousin.', by('MOLLY: ...Noted.', 'JONATHAN: That is shockingly specific advice.')];
    return n === 0 ? ['GRANDMA CLAMANTHA: Dearies! Those crab hooligans knocked my pearls loose. FIVE of them, scattered all over Coral Deep.', 'GRANDMA CLAMANTHA: Bring them back and there\'s something nice in it for you. You have ' + c + '.']
      : ['GRANDMA CLAMANTHA: Pearls found: ' + c + ' of 5. My hinge creaks just thinking about them.'];
  },
  w3_tablet: () => ['THE CRAB ARMY ANTHEM (VERSE 1):\n"ONE for the KING, and TWO for the CLAW,\nTHREE for the SHINY... and FOUR for GARY." (salute)', 'Each clam puffs out a number of bubbles. Hit them in the anthem\'s order.'],
});
const W3NPC = { w3_sam: 1, w3_brooks: 1, w3_jackson: 1, w3_splash: 1, w3_shop: 1, w3_crumbs: 1, w3_shelby: 1, w3_gill: 1, w3_lumen: 1, w3_shelldon: 1, w3_clamantha: 1, w3_tablet: 1 };
const _doInteract3 = doInteract;
doInteract = function (e) {
  if (e.kind !== 'npc' || !W3NPC[e.id]) return _doInteract3(e);
  const id = e.id, s = STATE;
  STATE.talks = STATE.talks || {}; const n = STATE.talks[id] || 0; STATE.talks[id] = n + 1;
  const p = G.player; if (!e.behind && !e.small && id !== 'w3_splash') { const dx = p.x - e.x, dy = p.y - e.y; e.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); }
  const pages = TALK[id](s, n);
  say(pages, () => {
    if (id === 'w3_shop') w3Shop();
    else if (id === 'w3_crumbs') { s.flags.w3_crumbsMet = true; w3Bake(); }
    else if (id === 'w3_shelldon') w3Realty();
    else if (id === 'w3_splash' && s.flags.w3_splash) splashMenu();
    else if (id === 'w3_jackson' && s.flags.w3_boss && roomKey() === 'cd:3,2') geyserTalk();
    else if (id === 'w3_clamantha' && (s.w3pearls || 0) >= 5 && !s.flags.w3_pearlsDone) { s.flags.w3_pearlsDone = true; getItem('shell'); }
    else if (id === 'w3_brooks' && !s.flags.brooksDug) { s.flags.brooksDug = true; s.dollars = Math.min(999, s.dollars + 5); AUDIO.sfx('coin'); say(['BROOKS: I found 5 SAND DOLLARS! They were floating. You can have them.']); }
  });
  return true;
};
function splashMenu() {
  const opts = STATE.flags.w3_boss ? ['RIDE TO THE DEEP GATE', 'RING DASH (5$)', 'BYE'] : ['RIDE TO THE SUB DOCK', 'RING DASH (5$)', 'BYE'];
  choose('SPLASH', opts, i => {
    if (i === 0) w3Ride(STATE.flags.w3_boss ? 'gate' : 'dock');
    else if (i === 1) { if (STATE.dollars < 5) return say(['JACKSON: It\'s 5 sand dollars. Bop some crabs, cut some kelp.']); STATE.dollars -= 5; startDash(); }
  });
}
function w3Shop() {
  const f = STATE.flags, o = [['FLOUR 5$', 5, 'flour'], ['BERRIES 5$', 5, 'berries'], ['SEA SALT 5$', 5, 'salt']];
  if (!f.w3_shopShell) o.push(['HEART SHELL 80$', 80, 'shell']);
  if (!f.w3_map) o.push(['TREASURE MAP 25$', 25, 'map']);
  if (!f.w3_cond) o.push(['HAIR CONDITIONER 30$', 30, 'cond']);
  o.push(['BYE', 0, null]);
  choose('SAND DOLLARS: ' + STATE.dollars, o.map(x => x[0]), i => {
    const it = o[i]; if (!it[2]) return say(['SIR NEIGHBERT: Do come again! Mind the riptide. And the crabs. And the jellies. Mostly mind everything.']);
    if (STATE.dollars < it[1]) return say(['SIR NEIGHBERT: Ah. Not quite enough sand dollars, I\'m afraid. Crabs and kelp drop them!']);
    const k = it[2] === 'salt' ? 'w3salt' : it[2];
    if (['flour', 'berries', 'w3salt'].includes(k) && (STATE[k] || 0) >= 9) return say(['You can\'t carry any more of that.']);
    STATE.dollars -= it[1]; AUDIO.sfx('coin');
    if (k === 'shell') { f.w3_shopShell = true; return say(['SIR NEIGHBERT: A HEART SHELL! A fine choice. My children used it as a pacifier. I\'ve washed it. Twice.'], () => getItem('shell')); }
    if (k === 'map') { f.w3_map = true; G.holdItem = { spr: 'i_map', t: 50 }; AUDIO.sfx('fanfare'); return say(['You bought NEIGHBERT\'S TREASURE MAP!', 'An X is drawn just southeast of the big statue in the GARY MEMORIAL REEF. You\'ll need a SHOVEL.']); }
    if (k === 'cond') { f.w3_cond = true; G.holdItem = { spr: 'i_cond', t: 50 }; AUDIO.sfx('fanfare'); return say(['You bought CHEST HAIR CONDITIONER! Extra hold. Salt-water safe. Smells like coconut.', 'It does absolutely nothing for your stats.', by('MOLLY: I am not buying this for him. ...I already bought it.', 'JONATHAN: FINALLY. Someone who gets it.')]); }
    STATE[k] = (STATE[k] || 0) + 1; say(['SIR NEIGHBERT: Splendid! Anything else?'], w3Shop);
  });
}
function w3Bake() {
  const s = STATE; s.w3salt = s.w3salt || 0;
  choose('FLOUR ' + s.flour + ' BERRY ' + s.berries + ' SALT ' + s.w3salt, ['COOKIE (1 FLOUR)', 'MUFFIN (FLOUR+BERRY)', 'SALT TART (ALL 3)', 'NEVERMIND'], i => {
    if (i === 3) return;
    const max = s.bagMax || 4;
    if (s.baked.length >= max) return say(['CRUMBS: Your basket\'s stuffed, hon. Eat something first! (' + max + ' max)']);
    const need = [{ flour: 1 }, { flour: 1, berries: 1 }, { flour: 1, berries: 1, w3salt: 1 }][i];
    for (const k in need) if ((s[k] || 0) < need[k]) return say(['CRUMBS: Not enough ingredients. Sir Neighbert, next door, sells FLOUR, BERRIES and SEA SALT.']);
    for (const k in need) s[k] -= need[k];
    const item = ['cookie', 'muffin', 'tart'][i]; s.baked.push(item); AUDIO.sfx('bake'); G.holdItem = { spr: 'i_' + item, t: 50 };
    if (item === 'tart') say([by('MOLLY: Sea salt caramel. On a hydrothermal vent. This is the best day of my life.', 'JONATHAN: Salt, sugar, butter, volcano. Molly says I over-stirred. Molly is right.'), 'You baked a SEA SALT TART! Eat it from the MENU to heal 12 hearts.']);
    else say([by('MOLLY: Butter, love, and a little bit of volcano.', 'JONATHAN: Baking on a volcanic vent. Somewhere, my chemistry teacher is crying.'), 'You baked a ' + item.toUpperCase() + '! Eat it from the MENU.']);
  });
}
function w3Realty() {
  const f = STATE.flags, o = [];
  if (!f.w3_can) o.push(['SODA CAN HOME 10$', 10, 'can']);
  if (!f.w3_conch) o.push(['OCEAN-VIEW CONCH 45$', 45, 'conch']);
  o.push(['JUST BROWSING', 0, null]);
  choose('SAND DOLLARS: ' + STATE.dollars, o.map(x => x[0]), i => {
    const it = o[i]; if (!it[2]) return say(['SHELLDON: No pressure! Except the water pressure. That\'s a lot of pressure.']);
    if (STATE.dollars < it[1]) return say(['SHELLDON: Ooh. Your budget is more... "studio apartment." Come back with more sand dollars!']);
    STATE.dollars -= it[1]; AUDIO.sfx('coin');
    if (it[2] === 'can') { f.w3_can = true; G.holdItem = { spr: 'i_can', t: 50 }; AUDIO.sfx('fanfare'); return say(['You bought a SODA CAN "FIXER-UPPER"!', 'A tiny crab is already living in it. He says he has squatter\'s rights. He also says he is NOT with Snapsworth. He just likes the can.']); }
    f.w3_conch = true; say(['You bought an OCEAN-VIEW CONCH!', 'SHELLDON: Every view is an ocean view down here. Don\'t think about it too hard.', 'Something rattles inside...'], () => getItem('shell'));
  });
}

// ---------- goals, quests ----------
const _goal3 = currentGoal;
currentGoal = function () {
  if (!inW3()) return _goal3();
  const f = STATE.flags;
  if (!f.w3_splash) return STATE.talks && STATE.talks.w3_jackson ? 'Cut Splash free from the crab net.' : 'Find Jackson. Ask around Bubble Bay, east.';
  if (!f.w3_subIntro) return 'Ride Splash past the riptide to the sub dock.';
  if (!STATE.items.hook) return 'Explore the Snail Sub. Learn the crab anthem.';
  if (!f.w3_snip) return 'Hook across the flooded mess. Find Sergeant Snip.';
  if (!f.w3_boss) return 'Open the bridge with the Big Key. Beat the captain!';
  if (!f.w3done) return 'Meet Jackson at Old Faceful, the Deep Gate.';
  return 'Finish side quests, or ride the van onward!';
};
const _quests3 = questLog;
questLog = function () {
  if (!inW3()) return _quests3();
  const s = STATE, f = s.flags, q = [];
  q.push('CLAMANTHA\'S PEARLS: ' + (f.w3_pearlsDone ? 'RETURNED!' : (s.w3pearls || 0) + '/5'));
  q.push('RING DASH: ' + (f.w3_dashWin ? 'PRIZE WON! ' : 'Get 20 rings. ') + 'Best ' + (s.w3dashBest || 0));
  q.push('NEIGHBERT\'S MAP: ' + (f.w3_dug ? 'FOUND!' : f.w3_map ? 'Dig southeast of Gary\'s statue.' : 'Sold at Sunken Sundries.'));
  q.push('SHELL ESTATES: ' + (f.w3_conch ? 'Conch bought!' : 'Shelldon has a deal (grotto).'));
  q.push('SALT TART: ' + (s.baked.includes('tart') || f.w3_tartAte ? 'BAKED!' : 'Flour, berries, sea salt.'));
  q.push('NORA\'S NOTES: ' + (s.notes || 0) + ' found');
  q.push('PHOTOS: ' + s.photos.length + '/' + PHOTOS.length);
  return [q.slice(0, 3).join('\n'), q.slice(3, 5).join('\n'), q.slice(5).join('\n')];
};

// ---------- RING DASH mini-game ----------
function startDash() { G.mini = { type: 'w3dash', phase: 'ready', t: 0, y: 64, rings: [], jel: [], got: 0, passed: 0, total: 24, spawned: 0, next: 30, flash: 0, ly: 64 }; G.mode = 'mini'; AUDIO.play('w3dash'); }
function endDash(m) {
  G.mode = 'play'; G.mini = null; playRoomMusic();
  STATE.w3dashBest = Math.max(STATE.w3dashBest || 0, m.got); STATE.dollars = Math.min(999, STATE.dollars + m.got);
  if (m.got >= 20 && !STATE.flags.w3_dashWin) { STATE.flags.w3_dashWin = true; say(['JACKSON: ' + m.got + ' RINGS?! That\'s a new record! Splash is doing flips!', 'JACKSON: Here. Splash found this on the sea floor. She wants you to have it.'], () => getItem('shell')); }
  else say(['RINGS: ' + m.got + '/' + m.total + '. You win ' + m.got + ' sand dollars!', STATE.flags.w3_dashWin ? 'JACKSON: Not bad. Not RECORD, but not bad.' : 'JACKSON: Get 20 rings for the prize. Up and down, follow the rings!']);
}
function updateDash(m) {
  m.t++;
  if (m.phase === 'ready') { if (pressed('a')) { m.phase = 'play'; m.t = 0; } else if (pressed('b')) { m.got = 0; G.mode = 'play'; G.mini = null; STATE.dollars += 5; playRoomMusic(); } return; }
  if (m.phase === 'done') { if (m.t > 40 && pressed('a')) endDash(m); return; }
  const sp = 1.5 + m.spawned * 0.035;
  if (KEYS.up) m.y -= 1.8; if (KEYS.down) m.y += 1.8; m.y = clamp(m.y, 22, 110);
  if (--m.next <= 0 && m.spawned < m.total) {
    const ny = clamp(m.ly + (Math.random() - 0.5) * 70, 28, 106); m.ly = ny;
    m.rings.push({ x: W + 8, y: ny }); m.spawned++; m.next = 44 - Math.min(16, m.spawned);
    if (m.spawned > 4 && Math.random() < 0.55) m.jel.push({ x: W + 34, y: clamp(ny + (Math.random() < 0.5 ? -30 : 30), 22, 110), ph: Math.random() * 6 });
  }
  for (const r of m.rings) { r.x -= sp; if (!r.done && r.x < 42) { r.done = true; m.passed++; if (Math.abs(r.y - m.y) < 11) { m.got++; r.hit = 12; AUDIO.sfx('coin'); } } if (r.hit) r.hit--; }
  for (const j of m.jel) { j.x -= sp * 0.8; j.y += Math.sin((m.t + j.ph * 20) / 15) * 0.4; if (!j.hit && Math.abs(j.x - 38) < 11 && Math.abs(j.y - m.y) < 10) { j.hit = true; m.got = Math.max(0, m.got - 2); m.flash = 24; AUDIO.sfx('hurt'); } }
  m.rings = m.rings.filter(r => r.x > -20); m.jel = m.jel.filter(j => j.x > -20);
  if (m.flash > 0) m.flash--;
  if (m.passed >= m.total) { m.phase = 'done'; m.t = 0; AUDIO.sfx('fanfare'); }
}
function seaSide(scroll, rip) {
  const g = COLOR_MODE ? ctx.createLinearGradient(0, 0, 0, H) : null;
  if (g) { g.addColorStop(0, '#5cb8f0'); g.addColorStop(0.55, '#2870c0'); g.addColorStop(1, '#103870'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } else F('', 2, 0, 0, W, H);
  if (HD) for (let i = 0; i < 4; i++) { const x0 = ((i * 50 - scroll * 0.2) % 240 + 240) % 240 - 40; ctx.fillStyle = 'rgba(255,255,230,0.10)'; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0 + 12, 0); ctx.lineTo(x0 + 40, H); ctx.lineTo(x0 + 22, H); ctx.fill(); }
  for (let i = 0; i < 14; i++) { const x = ((i * 37 - scroll * 0.6) % 200 + 200) % 200 - 20, y = (i * 29 + G.frame * 0.4) % 120; if (HD) circ('rgba(255,255,255,0.5)', 0, x, 120 - y, 1 + (i % 3) * 0.5, 0.5); else F('#c0e8ff', 0, x, 120 - y, 1, 1); }
  if (rip) for (let i = 0; i < 18; i++) { const x = ((i * 41 - G.frame * 5) % 220 + 220) % 220 - 30, y = 14 + (i * 13) % 100; F('#e8f8ff', 0, x, y, 18 + (i % 3) * 8, 1); }
  for (let x = -16; x < W + 16; x += 16) { const xx = ((x - scroll) % (W + 32) + W + 32) % (W + 32) - 16; blit(tileCanvas(W3T.floor, 0), xx, H - 16, 16, 16); }
  for (let i = 0; i < 5; i++) { const x = ((i * 47 - scroll * 1.0) % 240 + 240) % 240 - 30; blit(tileCanvas(i % 2 ? W3T.coral : W3T.kelp, 0), x, H - 30, 16, 16); }
}
function drawRider(x, y) {
  spr(ctx, 'w3_splash', x, y, true);
  spr(ctx, STATE.hero === 'molly' ? 'molly_r' : 'jon_r', x + 4, y - 11);
}
function drawDash(m) {
  seaSide(m.t * 1.6, false);
  for (const r of m.rings) { ctx.save(); ctx.strokeStyle = COLOR_MODE ? (r.hit ? '#ffffff' : '#f8c838') : PAL[r.hit ? 0 : 1]; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(r.x, r.y, 4, 11, 0, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke(); ctx.restore(); }
  for (const j of m.jel) if (!j.hit) spr(ctx, (G.frame >> 4) % 2 ? 'w3_jelly2' : 'w3_jelly', j.x - 8, j.y - 8);
  if (!(m.flash && (m.flash >> 2) % 2)) drawRider(28, m.y - 8 + Math.sin(G.frame / 8));
  for (const r of m.rings) { ctx.save(); ctx.strokeStyle = COLOR_MODE ? (r.hit ? '#ffffff' : '#f8e070') : PAL[r.hit ? 0 : 1]; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(r.x, r.y, 4, 11, 0, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke(); ctx.restore(); }
  boxAt(2, 2, 156, 15); drawText(ctx, 'RINGS ' + m.got, 8, 6); drawText(ctx, 'LEFT ' + (m.total - m.passed), 104, 6);
  if (m.phase === 'ready') { boxAt(14, 34, 132, 64); drawTextC(ctx, 'SPLASH\'S RING DASH', 42, 3); drawTextC(ctx, 'UP/DOWN TO STEER', 58, 2); drawTextC(ctx, 'SWIM THROUGH RINGS', 68, 2); drawTextC(ctx, 'DODGE JELLIES!', 78, 2); if ((G.frame >> 4) % 2) drawTextC(ctx, 'PRESS A', 88, 3); }
  if (m.phase === 'done') { boxAt(20, 44, 120, 40); drawTextC(ctx, 'RINGS: ' + m.got + '/' + m.total, 54, 3); if ((G.frame >> 4) % 2) drawTextC(ctx, 'PRESS A', 68, 2); }
}
const _updateMini3 = updateMini, _drawMini3 = drawMini;
updateMini = function () { const m = G.mini; if (m && m.type === 'w3dash') return updateDash(m); return _updateMini3(); };
drawMini = function () { const m = G.mini; if (m && m.type === 'w3dash') return drawDash(m); return _drawMini3(); };

// ---------- cutscenes ----------
function w3Arrive() {
  STATE.world = 3; G.saveWorld = 3; STATE.flags.reached3 = true;
  G.w3hideVan = true; AUDIO.play('w3coral');
  startCut({
    map: 'cd', rx: 1, ry: 0, caption: 'CORAL DEEP',
    actors: {
      van: { spr: vanSpr(), x: 68, y: -44 },
      molly: { spr: 'molly_d', x: 56, y: 76, hidden: true }, jon: { spr: 'jon_d', x: 88, y: 76, hidden: true },
      sam: { spr: SPR.sam ? 'sam' : 'brooks', x: 40, y: 60, hidden: true }, brooks: { spr: 'brooks', x: 112, y: 68, hidden: true },
    },
    fg: () => { const v = G.cut && G.cut.actors.van; if (v && v.y < 26) for (let i = 0; i < 6; i++) circ('rgba(255,255,255,0.7)', 0, v.x + 6 + i * 6, v.y + 44 + ((G.frame * 1.5 + i * 9) % 20), 1.2, 0.6); },
    steps: [
      { wait: 30 },
      { move: 'van', x: 68, y: 26, spd: 0.5 },
      { run: () => { G.shake = 16; AUDIO.sfx('boom'); } },
      { wait: 30 },
      { say: ['The van-sub settles onto the sea floor. Bubbles. A clunk. A second, more worrying clunk.'] },
      { run: c => { for (const k of ['molly', 'jon', 'sam', 'brooks']) { c.actors[k].hidden = false; poofAt(c.actors[k].x, c.actors[k].y); } AUDIO.sfx('swap'); } },
      { wait: 20 },
      { say: ['JONATHAN: Ladies and gentlemen... CORAL DEEP. And our 1985 van, now roughly forty percent submarine.', 'MOLLY: And the other sixty percent?', 'JONATHAN: Hope. And caulk.'] },
      { say: ['MOLLY: Explain the fishbowls on our heads one more time.', 'JONATHAN: Bubble helmets. Infinite air, as long as nobody thinks about it too hard.', 'MOLLY: I\'m thinking about it.', 'JONATHAN: Don\'t.'] },
      { say: ['MOLLY: Okay. Headcount. Sam, Brooks...', 'BROOKS: Jackson rode off on a DOLPHIN. He said he\'d scout ahead and find the crab first.', 'MOLLY: He did WHAT?', 'JONATHAN: That\'s... honestly a pretty solid plan.', 'MOLLY: Jonathan.'] },
      { say: ['A trail of crab bubbles leads EAST, toward a little underwater town.'] },
      { run: c => { poofAt(c.actors.jon.x, c.actors.jon.y); c.actors.jon.hidden = true; AUDIO.sfx('swap'); } },
      { wait: 20 },
    ],
    onEnd: () => {
      G.w3hideVan = false; G.mode = 'play'; STATE.hero = 'molly';
      G.map = 'cd'; G.rx = 1; G.ry = 0; G.player = makePlayer(56, 76); G.player.dir = 'down';
      spawnRoom(); saveGame();
      say(['Welcome to CORAL DEEP! The van-sub is still your rest & save spot.', 'Cut KELP with your sword. Jellyfish sting, so keep your distance!', 'Jackson went EAST. Bubble Bay is the next screen over.']);
    },
  });
}
function w3Ride(dest) {
  AUDIO.play('w3dash');
  const gate = dest === 'gate';
  startCut({
    bg: () => { const c = G.cut; c.T = (c.T || 0) + 1; seaSide(c.T * 2.2, c.rip); drawRider(56 + Math.sin(c.T / 30) * 10, 56 + Math.sin(c.T / 11) * 4); },
    caption: gate ? 'TO THE DEEP GATE!' : 'THROUGH THE RIPTIDE!',
    actors: {},
    steps: gate ? [
      { wait: 30 }, { say: ['SPLASH: EEE-EE! (Hold on tight!)'] }, { wait: 60 },
      { say: ['Splash rockets past the reef, the canyon and the jellies, straight to the Deep Gate.'] }, { wait: 30 },
    ] : [
      { wait: 30 }, { say: ['SPLASH: EEE-EE! (Hold on tight!)'] }, { wait: 20 },
      { run: c => { c.rip = true; G.shake = 30; AUDIO.sfx('boom'); } },
      { say: ['The RIPTIDE roars past... but Splash slices right through it!', by('MOLLY: WHEEEEE! ...I mean. This is very safe and responsible.', 'JONATHAN (from the bag): I can feel my chest hair being styled by the current.')] },
      { wait: 40 }, { run: c => { c.rip = false; } }, { wait: 30 },
    ],
    onEnd: () => {
      G.mode = 'play'; G.map = 'cd';
      if (gate) { G.rx = 3; G.ry = 2; G.player = makePlayer(40, 66); } else { G.rx = 1; G.ry = 2; G.player = makePlayer(24, 82); }
      G.player.dir = 'right'; spawnRoom();
      if (!gate && !STATE.flags.w3_rode) { STATE.flags.w3_rode = true; say(['SPLASH: Eee! (Splash zips back to the lagoon. The riptide only flows north, so you can swim back up anytime.)']); }
    },
  });
}
function prisonBg(c) {
  const g = COLOR_MODE ? ctx.createLinearGradient(0, 0, 0, PLAY_H) : null;
  if (g) { g.addColorStop(0, '#16284c'); g.addColorStop(1, '#081022'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, PLAY_H); } else F('', 3, 0, 0, W, PLAY_H);
  for (let x = 0; x < W; x += 16) blit(tileCanvas(W3T.rock, 0), x, PLAY_H - 16, 16, 16);
  for (let i = 0; i < 4; i++) blit(tileCanvas(W3T.coral, 0), 8 + i * 44, PLAY_H - 30, 16, 16);
  for (let i = 0; i < 8; i++) F('#405c90', 1, (i * 23 + G.frame * 0.2) % W, (i * 31 - G.frame * 0.4 + 400) % PLAY_H, 1, 1);
}
function prisonBubble(c) {
  const a = c.actors.chris, b = c.actors.olivia, x = (a.x + b.x) / 2 + 8, y = (a.y + b.y) / 2 + 8;
  ctx.save(); ctx.globalAlpha = HD ? 1 : 0.9;
  circ(HD ? 'rgba(200,240,255,0.14)' : '#a0d8f0', 0, x, y, 26, 0); ctx.restore();
  circ(HD ? 'rgba(255,255,255,0.8)' : '#ffffff', 0, x, y, 26, 1);
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.ellipse(x - 13, y - 15, 5, 2, -0.6, 0, 6.2832); ctx.fill();
  if (c.glow) { ctx.save(); const gg = ctx.createRadialGradient(a.x + 8, a.y + 6, 1, a.x + 8, a.y + 6, 16); gg.addColorStop(0, 'rgba(255,120,80,0.5)'); gg.addColorStop(1, 'rgba(255,120,80,0)'); ctx.fillStyle = gg; ctx.fillRect(a.x - 10, a.y - 10, 36, 36); ctx.restore(); }
}
function w3CutawayMid() {
  AUDIO.play('cutscene');
  const starter = STATE.starterFed || STATE.starterFed2;
  startCut({
    bg: () => prisonBg(G.cut), fg: () => prisonBubble(G.cut), caption: 'MEANWHILE...',
    actors: { chris: { spr: 'chris', x: 60, y: 54 }, olivia: { spr: 'olivia', x: 80, y: 54 }, guard: { spr: 'pincher', x: 24, y: 96 }, fish: { spr: 'w3_fish', x: 140, y: 40 }, crab: { spr: 'snapsworth', x: 200, y: 80 } },
    steps: [
      { wait: 30 },
      { say: ['Meanwhile, in a giant air bubble in Lord Snapsworth\'s private grotto...'] },
      { run: c => { c.glow = true; } },
      { say: ['CHRIS: Olivia. My sunburn is so bad it\'s GLOWING. The anglerfish keep following me. I think they think I\'m their mom.'] },
      { say: ['OLIVIA: Excuse me. Is this bubble FILTERED? I can taste the unfiltered.', 'PINCHER: It\'s... a bubble, ma\'am.', 'OLIVIA: Exactly.'] },
      { move: 'fish', x: 104, y: 46, spd: 0.6 },
      { say: ['CHRIS: Wait. WAIT. Olivia. Is that a... BLUE-FOOTED BOOBY?!', 'OLIVIA: It\'s a fish, Chris.', 'CHRIS: ...It\'s a very birdlike fish. Selfie with the bird-fish! Everybody say "ORGANIC"!'] },
      { run: c => { c.actors.chris.spr = 'chris_selfie'; c.flashT = 4; AUDIO.sfx('coin'); } },
      { wait: 25 },
      { run: c => { c.actors.chris.spr = 'chris'; c.actors.fish.flip = true; } },
      { move: 'fish', x: 190, y: 30, spd: 1.4 },
      { say: [starter ? 'OLIVIA: ...Wait. I can feel it. Somewhere up on land, someone fed my starter. My sourdough is HAPPY.' : 'OLIVIA: Do you think anyone is feeding my sourdough starter? It\'s probably a sad puddle by now.'] },
      { run: () => { AUDIO.play('boss'); G.shake = 20; AUDIO.sfx('boom'); } },
      { move: 'crab', x: 116, y: 74, spd: 1.2 },
      { say: ['LORD SNAPSWORTH: SILENCE! Have you SEEN the Gary Memorial Reef? Of course you have. It\'s GORGEOUS.', 'LORD SNAPSWORTH: I had it built. Of GARY. Because SOMEONE ate the original.',
        'CHRIS: Did Jonathan at least dip him in butter?', 'LORD SNAPSWORTH: WITH GARLIC!'] },
      { run: () => { G.shake = 20; AUDIO.sfx('snip'); } },
      { say: ['LORD SNAPSWORTH: When Captain Inkwell sinks those two, I\'ll add a statue of ME. Standing on a crab leg. Triumphantly.', 'OLIVIA: Is the statue organic?', 'LORD SNAPSWORTH: IT\'S A ROCK.'] },
      { move: 'crab', x: 200, y: 80, spd: 1.6 },
    ],
    onEnd: () => { G.mode = 'play'; playRoomMusic(); saveGame(); },
  });
}
function w3CutawayBoss() {
  AUDIO.play('cutscene');
  startCut({
    bg: () => prisonBg(G.cut), fg: () => prisonBubble(G.cut), caption: 'MEANWHILE...',
    actors: { chris: { spr: 'chris', x: 60, y: 54 }, olivia: { spr: 'olivia', x: 80, y: 54 }, crab: { spr: 'snapsworth', x: 116, y: 74 }, guard: { spr: 'pincher', x: 24, y: 96 } },
    steps: [
      { wait: 30 },
      { run: () => { G.shake = 30; AUDIO.sfx('boom'); } },
      { say: ['LORD SNAPSWORTH: Inkwell LOST?! He had EIGHT ARMS and ONE JOB!', 'LORD SNAPSWORTH: Fine. FINE! We go UP! Up OLD FACEFUL, to GULLSPIRE! The gulls owe me a favor for the Great French Fry Heist.'] },
      { say: ['CHRIS: GULLS?! Herring gulls? Laughing gulls? Oh, PLEASE let there be a kittiwake.', 'OLIVIA: Are the clouds up there organic?', 'LORD SNAPSWORTH: EVERYONE INTO THE BUBBLE! And bring the SHINY DOLL!', 'A SMALL VOICE (from the treasure pile): ...I\'m not a doll.'] },
      { run: c => { c.actors.chris.spr = 'chris_selfie'; c.flashT = 4; AUDIO.sfx('coin'); } },
      { wait: 20 },
      { say: ['LORD SNAPSWORTH: AAH! MY EYES! ...Send me that.'] },
      { run: c => { c.actors.chris.spr = 'chris'; c.actors.chris.follow = 'crab'; c.actors.chris.ox = -56; c.actors.chris.oy = -20; c.actors.olivia.follow = 'crab'; c.actors.olivia.ox = -36; c.actors.olivia.oy = -20; AUDIO.play('w3rise'); } },
      { move: 'crab', x: 116, y: -80, spd: 1.2 },
      { wait: 20 },
    ],
    onEnd: () => {
      G.mode = 'play'; G.map = 'cd'; G.rx = 1; G.ry = 2; G.player = makePlayer(80, 70); G.player.dir = 'down'; spawnRoom(); saveGame();
      say(['A stream of bubbles zooms up. It\'s SPLASH, with JACKSON riding on her back!',
        'JACKSON: Mom! Dad! The whole crab army just shot UP out of OLD FACEFUL, at the DEEP GATE! Way up! Into the SKY!',
        'JACKSON: Splash already towed the van-sub over there. Dolphins are really strong. Sam and Brooks are inside, buckled up.',
        by('MOLLY: You did all that while we were fighting an octopus?', 'JONATHAN: You coordinated a vehicle relocation with a dolphin. That\'s my boy.'), 'JACKSON: Somebody had to.'], () =>
        choose('RIDE SPLASH TO THE DEEP GATE?', ['LET\'S GO', 'LATER'], i => { if (i === 0) w3Ride('gate'); else say(['JACKSON: Okay. We\'ll wait at the Deep Gate, southeast. Splash can take you from the lagoon too.']); }));
    },
  });
}
function w3Farewell() {
  AUDIO.play('cutscene');
  startCut({
    map: 'cd', rx: 3, ry: 2, caption: 'THE DEEP GATE',
    actors: {
      van: { spr: vanSpr(), x: 104, y: 32, z: 2 }, splash: { spr: 'w3_splash', x: 100, y: 86, flip: false },
      jackson: { spr: 'w3_jackson', x: 30, y: 64 }, molly: { spr: 'molly_d', x: 48, y: 78 }, jon: { spr: 'jon_d', x: 64, y: 78 },
    },
    fg: () => {
      const c = G.cut; if (!c.erupt) return;
      const t = (c.T = (c.T || 0) + 1), x0 = 64 + 16, top = -20, h = 72 - top;
      ctx.save();
      if (HD || COLOR_MODE) { const g = ctx.createLinearGradient(x0 - 14, 0, x0 + 14, 0); g.addColorStop(0, 'rgba(200,240,255,0)'); g.addColorStop(0.5, 'rgba(240,252,255,0.85)'); g.addColorStop(1, 'rgba(200,240,255,0)'); ctx.fillStyle = g; ctx.fillRect(x0 - 14 - Math.sin(t / 3) * 2, top, 28 + Math.sin(t / 3) * 4, h); }
      else F('', 0, x0 - 10, top, 20, h);
      for (let i = 0; i < 16; i++) circ('rgba(255,255,255,0.9)', 0, x0 + Math.sin(i * 7 + t / 5) * 10, 72 - ((t * 4 + i * 13) % 100), 1 + (i % 3), 0.6);
      ctx.restore();
    },
    steps: [
      { wait: 20 },
      { say: ['JACKSON: Splash says Old Faceful goes straight up to the surface. Hard. If something big enough rode it...', 'JONATHAN: Something big. Something brown. Something from 1985.', 'MOLLY: Jonathan, no.', 'JONATHAN: Jonathan, YES.'] },
      { move: 'splash', x: 40, y: 92, spd: 0.8 },
      { say: ['JACKSON: Bye, Splash. I\'ll... miss you. Don\'t tell Sam I said that.', 'SPLASH: EEE-EE! (Splash bumps Jackson\'s helmet with her nose.)', by('MOLLY: Oh, sweetie.', 'JONATHAN: Buddy.'), 'JACKSON: Mom. Dad. Not in front of the dolphin.'] },
      { say: ['SPLASH: Ee-ee! (She bumps Molly. Then Jonathan. Then gets a little lost in Jonathan\'s chest hair for a second.)', 'JONATHAN: It happens.'] },
      { run: c => { for (const k of ['jackson', 'molly', 'jon']) { poofAt(c.actors[k].x, c.actors[k].y); c.actors[k].hidden = true; } AUDIO.sfx('swap'); } },
      { wait: 20 },
      { say: ['Everyone piles into the van-sub. Seatbelts. Fishbowls. The sourdough starter gets its own seat.'] },
      { move: 'van', x: 60, y: 6, spd: 0.7 },
      { run: () => { G.shake = 60; AUDIO.sfx('boom'); AUDIO.play('w3rise'); } },
      { wait: 40 },
      { run: c => { c.erupt = true; AUDIO.sfx('boom'); G.shake = 40; } },
      { say: ['RUMBLE... RUMBLE... OLD FACEFUL ERUPTS!', 'JONATHAN (inside): HOLD ONTO SOMETHING!', 'MOLLY (inside): I AM holding onto something! It\'s YOU!'] },
      { move: 'van', x: 60, y: -70, spd: 3 },
      { move: 'splash', x: 72, y: 60, spd: 1.6 },
      { say: ['SPLASH: EEEEEEE! (Splash leaps after the van, as high as a dolphin can leap.)'] },
      { wait: 40 },
    ],
    onEnd: () => {
      STATE.flags.w3done = true; STATE.flags.w3launched = true;
      G.map = 'cd'; G.rx = 3; G.ry = 2; G.player = makePlayer(40, 66); saveGame();
      G.completeWorld = 3; G.mode = 'complete'; G.completeT = 0; AUDIO.play('title'); AUDIO.sfx('fanfare');
    },
  });
}

// ---------- debug hooks for testing ----------
window.W3 = { arrive: w3Arrive, ride: w3Ride, farewell: w3Farewell, mid: w3CutawayMid, boss: w3CutawayBoss, dash: startDash,
  warp(map, rx, ry, x, y) { G.mode = 'play'; G.map = map; G.rx = rx; G.ry = ry; G.player = makePlayer(x == null ? 72 : x, y == null ? 70 : y); spawnRoom(); } };
})();
