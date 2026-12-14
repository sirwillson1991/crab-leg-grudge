// ===== WORLD 4: GULLSPIRE — mechanics: gaps, umbrella, updrafts, wind, spin attack, enemies, puzzles =====
(function () {
  const isW4 = () => G.map === 'gs' || G.map === 'gsx';
  W4.isW4 = isW4;
  const col = W4.col;
  const fc = (x, y, w, h, d) => { ctx.fillStyle = col(d); ctx.fillRect(x, y, w, h); };
  W4.fc = fc;
  const note = (f, d, type, vol, slide) => { if (AUDIO.note) AUDIO.note(f, d, type, vol, slide); else AUDIO.sfx('select'); };
  const hiss = (d, v) => { if (AUDIO.hiss) AUDIO.hiss(d, v); else AUDIO.sfx('disc'); };
  W4.note = note; W4.hiss = hiss;
  W4.drops = []; W4.streaks = [];

  // ---------- B item: umbrella (hold B) ----------
  B_ITEMS.umbrella = () => { note(660, 0.08, 'triangle', 0.3, 300); };
  MENU_ICONS.push(s => s.items.w4bino ? 'i_bino' : null, s => s.flags.w4_feather ? 'i_feather' : null, s => s.flags.w4_cond ? 'i_conditioner' : null);

  // ---------- gaps: solid for enemies, open (and deadly) for the hero ----------
  const _tileSolid = tileSolid;
  tileSolid = function (ch) { if (ch === 'δ') return !W4.pm; return _tileSolid(ch); };
  const _tryMove = tryMovePlayer;
  tryMovePlayer = function (p, dx, dy) { W4.pm = true; try { return _tryMove(p, dx, dy); } finally { W4.pm = false; } };
  const isGap = (x, y) => { const d = TILEDEF[localTile(x, y)]; return !!(d && d.gap); };
  W4.PITDROP = { 'gsx:2,0': ['gsx', 2, 1, 64, 40], 'gsx:0,0': ['gsx', 0, 1, 72, 84], 'gsx:1,1': ['gsx', 1, 2, 72, 30] };
  W4.UPDRAFTS = { 'gs:0,1': ['gs', 0, 0, 40, 80], 'gsx:2,1': ['gsx', 2, 0, 72, 84] };
  // wind: periodic gusts (calm -> warn -> gust) or constant
  W4.WINDS = {
    'gs:2,1': { dx: -1, dy: 0, calm: 120, warn: 45, gust: 60, str: 1.3 },
    'gsx:0,2': { dx: 0, dy: 1, calm: 120, warn: 45, gust: 60, str: 1.3 },
    'gsx:0,0': { dx: 1, dy: 0, constant: true, str: 0.45 },
    'gs:3,0': { dx: 0, dy: 1, constant: true, str: 0.7, cond: s => !s.flags.w4_feast },
  };
  W4.HIDE = { w4_c_bigkey: s => !s.flags.w4_chimes };

  function windNow() {
    const k = roomKey(), w = W4.WINDS[k];
    if (W4.bossWind && W4.bossWind.t > 0) return { dx: W4.bossWind.dx, dy: 0, str: 1.15, phase: 'gust' };
    if (!w || (w.cond && !w.cond(STATE))) return null;
    if (w.constant) return Object.assign({ phase: 'gust' }, w);
    const cyc = w.calm + w.warn + w.gust, t = W4.wt % cyc;
    return Object.assign({ phase: t < w.calm ? 'calm' : t < w.calm + w.warn ? 'warn' : 'gust', start: t === w.calm + w.warn }, w);
  }
  W4.windNow = windNow;
  function addStreak(w, fast) {
    const horiz = w.dx !== 0;
    const s = { x: horiz ? (w.dx > 0 ? -20 : W + 4) : Math.random() * W, y: horiz ? Math.random() * PLAY_H : (w.dy > 0 ? -20 : PLAY_H + 4), t: 120 };
    const sp = fast ? 4 + Math.random() * 2 : 1.6 + Math.random();
    s.vx = w.dx * sp; s.vy = w.dy * sp; s.len = fast ? 12 + Math.random() * 10 : 6 + Math.random() * 4;
    W4.streaks.push(s);
  }
  function doWind(p) {
    const w = windNow(); if (!w) return;
    if (w.phase === 'warn' && G.frame % 10 === 0) addStreak(w, false);
    if (w.phase === 'gust') {
      if (w.start) { hiss(1.1, 0.25); AUDIO.sfx('swap'); }
      if (G.frame % (w.constant ? 9 : 3) === 0) addStreak(w, true);
      if (G.holdItem) return;
      const amt = w.str * (W4.umb ? 1.6 : 1) / 2;
      for (let i = 0; i < 2; i++) tryMovePlayer(p, w.dx * amt, w.dy * amt);
    }
  }

  // ---------- per-frame world logic (runs inside updatePlayer) ----------
  const _updatePlayer = updatePlayer;
  updatePlayer = function () {
    if (!isW4()) return _updatePlayer();
    const p = G.player;
    W4.wt = (W4.wt || 0) + 1;
    if (W4.bossWind && W4.bossWind.t > 0) W4.bossWind.t--;
    if (p.w4fall) {
      if (--p.w4fall <= 0) {
        const pd = W4.PITDROP[roomKey()];
        if (pd) { warpTo(pd[0], pd[1], pd[2], pd[3], pd[4], 'down'); G.afterFade = () => toast('YOU FELL TO THE FLOOR BELOW!'); }
        else { p.x = W4.safe.x; p.y = W4.safe.y; p.kt = 0; hurtPlayer(1, p.x + 8, p.y + 8); p.kt = 0; }
      }
      return;
    }
    if (p.w4lift) {
      p.w4lift--;
      if (G.frame % 4 === 0) G.parts.push({ x: p.x + 2 + Math.random() * 12, y: p.y + 16, vx: 0, vy: -1.5, t: 20, c: 0, s: 1 });
      if (p.w4lift === 0) { const u = W4.UPDRAFTS[roomKey()]; warpTo(u[0], u[1], u[2], u[3], u[4], 'down'); }
      return;
    }
    if (p.spin > 0) p.spin--;
    W4.umb = !!(STATE.items.umbrella && currentB() === 'umbrella' && KEYS.b && !p.swing && !G.holdItem);
    _updatePlayer();
    if (G.mode !== 'play' || G.scroll || G.msg || G.choice) return;
    doWind(p);
    // spin attack (Book of Winds): hold A, release
    if (STATE.flags.w4_book) {
      if (KEYS.a && p.swing === 0 && !G.holdItem && !p.kt) p.charge = (p.charge || 0) + 1;
      else if (!KEYS.a) { if ((p.charge || 0) >= 40) spinAttack(p); p.charge = 0; }
      if (p.charge === 40) note(1320, 0.08, 'square', 0.25);
    }
    const cx = p.x + 8, cy = p.y + 12;
    // updrafts
    const td = TILEDEF[localTile(cx, cy)];
    if (td && td.updraft && W4.UPDRAFTS[roomKey()]) {
      if (W4.umb) { p.w4lift = 45; AUDIO.sfx('swap'); note(440, 0.7, 'triangle', 0.3, 600); return; }
      if (!W4.updraftHint) { W4.updraftHint = 1; toast('A STRONG UPDRAFT! IF ONLY YOU HAD SOMETHING TO CATCH THE WIND...'); }
    }
    // falling
    if (isGap(cx, cy) && !W4.umb && !p.kt) { p.w4fall = 26; p.swing = 0; AUDIO.sfx('hurt'); note(700, 0.5, 'triangle', 0.3, -600); return; }
    if (![[p.x + 4, p.y + 8], [p.x + 12, p.y + 8], [p.x + 4, p.y + 15], [p.x + 12, p.y + 15]].some(([x, y]) => isGap(x, y))) W4.safe = { x: p.x, y: p.y };
  };
  function spinAttack(p) {
    p.spin = 20; p.swing = 0; AUDIO.sfx('sword'); note(500, 0.3, 'triangle', 0.3, 500);
    const cx = p.x + 8, cy = p.y + 8;
    for (const e of G.ents) {
      if (!e.enemy || e.dead || e.hidden) continue;
      const b = e.hbox ? e.hbox() : e;
      if (Math.hypot(b.x + b.w / 2 - cx, b.y + b.h / 2 - cy) < 30) hitEnemy(e, 2, cx, cy, 'spin');
    }
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; G.parts.push({ x: cx + Math.cos(a) * 14, y: cy + Math.sin(a) * 14, vx: Math.cos(a) * 1.5, vy: Math.sin(a) * 1.5, t: 16, c: 0, s: 2 }); }
  }

  // ---------- drops (eggs, lightning) ----------
  function updateDrops() {
    const p = G.player;
    for (const d of W4.drops) {
      if (--d.t > 0) continue;
      d.dead = true;
      const hit = Math.hypot(p.x + 8 - d.x, p.y + 10 - d.y) < d.r;
      if (d.type === 'zap') { AUDIO.sfx('boom'); G.flash = 3; }
      else { AUDIO.sfx('hit'); for (let i = 0; i < 6; i++) G.parts.push({ x: d.x, y: d.y, vx: (Math.random() - 0.5) * 2.5, vy: -Math.random() * 2, t: 18, c: 1, g: 0.15 }); }
      if (hit) {
        if (W4.umb) { AUDIO.sfx('clink'); for (let i = 0; i < 5; i++) G.parts.push({ x: p.x + 8, y: p.y - 6, vx: (Math.random() - 0.5) * 3, vy: -Math.random() * 2, t: 14, c: 0, g: 0.1 }); }
        else hurtPlayer(d.type === 'zap' ? 2 : 1, d.x, d.y - 4);
      }
    }
    W4.drops = W4.drops.filter(d => !d.dead);
  }
  const _updatePlay = updatePlay;
  updatePlay = function () {
    _updatePlay();
    if (!isW4() || G.mode !== 'play' || G.msg || G.choice || G.menu || G.scroll) return;
    updateDrops();
    for (const s of W4.streaks) { s.x += s.vx; s.y += s.vy; s.t--; }
    W4.streaks = W4.streaks.filter(s => s.t > 0 && s.x > -40 && s.x < W + 40 && s.y > -40 && s.y < PLAY_H + 40);
  };

  // ---------- enemies ----------
  ENEMIES.w4skycrab = Object.assign({}, ENEMIES.pincher, { spr: 'w4_skycrab', hp: 2,
    update(e) { e.spr = (e.anim >> 2) % 2 ? 'w4_skycrab2' : 'w4_skycrab'; ENEMIES.pincher.update(e); } });
  const clampRoom = e => { e.x = Math.max(0, Math.min(W - 16, e.x)); e.y = Math.max(0, Math.min(PLAY_H - 16, e.y)); };
  ENEMIES.w4storm = { hp: 2, dmg: 1, spr: 'w4_storm', fly: true,
    init(e) { e.t = 90 + Math.random() * 60; e.tell = 0; },
    update(e) {
      const p = G.player;
      e.spr = (e.anim >> 3) % 2 ? 'w4_storm2' : 'w4_storm';
      const tx = p.x, ty = p.y - 30;
      e.x += Math.sign(tx - e.x) * 0.35; e.y += Math.sign(ty - e.y) * 0.25 + Math.sin(e.anim / 20) * 0.2; clampRoom(e);
      if (e.tell > 0) { if (--e.tell === 0) W4.drops.push({ type: 'zap', x: e.mx, y: e.my, t: 1, r: 10 }); return; }
      if (--e.t <= 0) { e.t = 150; e.tell = 34; e.mx = p.x + 8; e.my = p.y + 12; W4.drops.push({ type: 'mark', x: e.mx, y: e.my, t: 34, r: 0 }); note(1800, 0.05, 'square', 0.15); }
    } };
  ENEMIES.w4diver = { hp: 1, dmg: 1, spr: 'w4_diver', fly: true,
    init(e) { e.mode = 'hover'; e.t = 60 + Math.random() * 80; e.hx = e.x; e.hy = e.y; e.vx = 0; e.vy = 0; },
    update(e) {
      const p = G.player;
      e.spr = (e.anim >> 3) % 2 ? 'w4_diver' : 'w4_diver2';
      if (e.mode === 'hover') {
        e.x = e.hx + Math.cos(e.anim / 25) * 18; e.y = e.hy + Math.sin(e.anim / 18) * 8; e.vx = -Math.sin(e.anim / 25);
        if (--e.t <= 0) { e.mode = 'aim'; e.t = 22; note(900, 0.12, 'square', 0.2, 600); }
      } else if (e.mode === 'aim') {
        e.shake = 1;
        if (--e.t <= 0) { e.shake = 0; e.mode = 'dash'; e.t = 50; const d = Math.hypot(p.x - e.x, p.y - e.y) || 1; e.vx = (p.x - e.x) / d * 2.7; e.vy = (p.y - e.y) / d * 2.7; }
      } else if (e.mode === 'dash') {
        e.x += e.vx; e.y += e.vy; clampRoom(e);
        if (--e.t <= 0) { e.mode = 'hover'; e.t = 80 + Math.random() * 60; e.hx = Math.max(20, Math.min(W - 36, e.x)); e.hy = Math.max(10, Math.min(PLAY_H - 40, e.y - 20)); }
      }
    } };
  // Sergeant Snip, now with a hang glider
  ENEMIES.w4snip = { hp: 8, dmg: 2, spr: 'snip', boss: true,
    init: ENEMIES.snip.init, update: ENEMIES.snip.update,
    onDie(e) {
      e.dead = false; e.hidden = true;
      say(['SERGEANT SNIP: NOT AGAIN! My glider! It was a RENTAL!', 'SERGEANT SNIP: I\'m reporting this to my supervisor! Which is Lord Snapsworth. Who will be... upset. SNIP...'], () => {
        poofAt(e.x, e.y); e.dead = true; STATE.flags.w4_snip = true;
        G.ents.push({ kind: 'chest', x: 72, y: 48, w: 16, h: 16, solid: true, item: 'umbrella', flag: 'w4_c_umb', open: false });
        poofAt(72, 48); AUDIO.sfx('secret'); playRoomMusic();
      });
    } };
  // Air Marshal Grizzlebeak
  ENEMIES.w4grizzle = { hp: 10, dmg: 2, spr: 'w4_grizzle', big: true, boss: true, fly: true,
    init(e) { e.w = 28; e.h = 24; e.mode = 'sky'; e.z = 44; e.t = 100; e.eggT = 60; e.gustT = 200; },
    hbox(e) { return { x: e.x + 2, y: e.y + 6, w: 28, h: 24 }; },
    update(e) {
      const p = G.player, phase2 = e.hp <= 5;
      e.dmg = e.mode === 'dive' || e.mode === 'land' ? 2 : 0;
      if (e.mode === 'sky') {
        e.x += (p.x - 8 - e.x) * 0.03; e.y += (p.y - 14 - e.y) * 0.03; e.x = Math.max(16, Math.min(W - 48, e.x)); e.y = Math.max(8, Math.min(PLAY_H - 40, e.y));
        if (phase2) {
          if (--e.eggT <= 0) { e.eggT = 55; W4.drops.push({ type: 'egg', x: p.x + 8, y: p.y + 12, t: 44, T: 44, r: 10 }); note(1200, 0.1, 'square', 0.2, -800); }
          if (--e.gustT <= 0) { e.gustT = 260; W4.bossWind = { dx: p.x < W / 2 ? -1 : 1, t: 60 }; hiss(1, 0.3); if (!W4.eggTip) { W4.eggTip = 1; toast('HE\'S FLAPPING UP A GALE! DON\'T GET BLOWN INTO THE GAPS!'); } }
        }
        if (--e.t <= 0) { e.mode = 'aim'; e.t = 36; AUDIO.sfx('snip'); }
      } else if (e.mode === 'aim') {
        if (--e.t <= 0) { e.mode = 'dive'; }
      } else if (e.mode === 'dive') {
        e.z -= 4;
        if (e.z <= 0) { e.z = 0; e.mode = 'stuck'; e.t = 120; e.hits = 0; G.shake = 14; AUDIO.sfx('boom'); poofAt(e.x + 8, e.y + 14); if (!W4.stuckTip) { W4.stuckTip = 1; toast('HIS BEAK IS STUCK! HIT HIM!'); } }
      } else if (e.mode === 'stuck') {
        if (--e.t <= 0 || e.hits >= 4) { e.mode = 'rise'; }
      } else if (e.mode === 'rise') {
        e.z += 2; if (e.z >= 44) { e.z = 44; e.mode = 'sky'; e.t = phase2 ? 80 : 110; }
      }
      if (phase2 && !W4.phase2Tip && e.mode === 'sky') { W4.phase2Tip = 1; toast('EGGS INCOMING! HOLD B TO OPEN YOUR UMBRELLA!'); }
    },
    onHit(e, dmg, src) {
      if (e.mode !== 'stuck') { AUDIO.sfx('clink'); return false; }
      e.hits = (e.hits || 0) + 1; return true;
    },
    onDie(e) {
      e.dead = false; e.hidden = true; G.shake = 30; AUDIO.play(''); W4.drops = []; W4.bossWind = null;
      for (let i = 0; i < 6; i++) later(i * 9, () => { poofAt(e.x + Math.random() * 20, e.y + Math.random() * 20); AUDIO.sfx('kill'); });
      later(70, () => { e.dead = true; W4.bossDefeated(); });
    } };
  // fliers ignore tiles for contact purposes; contact uses z so grizzle only hurts when low
  const _updateEnemy = updateEnemy;
  updateEnemy = function (e) {
    if (e.type === 'w4grizzle' || e.type === 'w4diver' || e.type === 'w4storm') {
      const d = ENEMIES[e.type]; e.anim++;
      if (e.inv > 0) e.inv--;
      if (e.kt > 0) { e.kt--; e.x += e.kx; e.y += e.ky; clampRoom(e); }
      else if (e.stun > 0) e.stun--;
      else if (!G.msg && !G.choice) d.update(e);
      if (!e.hidden && e.dmg > 0 && (!e.z || e.z < 4) && overlap(phit(G.player), e.hbox ? e.hbox() : e)) hurtPlayer(e.dmg, e.x + e.w / 2, e.y + e.h / 2);
      return;
    }
    return _updateEnemy(e);
  };

  // ---------- puzzle entities ----------
  W4.VANE_POS = [[4.5, 2.5], [7, 3.5], [4.5, 5.5], [2, 3.5]];
  W4.VANE_GOAL = [2, 3, 0, 1];
  W4.CHIME = [[1.5, 523], [3.5, 659], [5.5, 784], [7.5, 1047]];
  W4.CHIME_COL = [[2, '#ff5c5c'], [1, '#ffd23f'], [2, '#5cb8ff'], [3, '#a77bff']];
  W4.SONG = [0, 2, 1, 3, 2];
  const _spawnRoom = spawnRoom;
  spawnRoom = function () {
    W4.drops = []; W4.streaks = []; W4.wt = 0; W4.bossWind = null; W4.updraftHint = 0; W4.chimeIdx = 0;
    if (G.player) { G.player.w4fall = 0; G.player.w4lift = 0; W4.safe = { x: G.player.x, y: G.player.y }; }
    _spawnRoom();
    if (!isW4()) return;
    if (G.map === 'gs') STATE.world = 4;
    const k = roomKey(), f = STATE.flags;
    if (k === 'gs:3,0' && !f.w4_feast) G.ents.push({ kind: 'w4wall', x: 64, y: 48, w: 32, h: 16, solid: true });
    if (k === 'gsx:2,2') {
      STATE.w4vanes = STATE.w4vanes || [1, 2, 2, 3];
      W4.VANE_POS.forEach(([x, y], i) => G.ents.push({ kind: 'w4vane', id: i, x: x * 16, y: y * 16, w: 16, h: 16, solid: true }));
    }
    if (k === 'gsx:0,1') {
      W4.CHIME.forEach(([x], i) => G.ents.push({ kind: 'w4chime', id: i, x: x * 16, y: 40, w: 16, h: 16, solid: true, ring: 0 }));
      G.ents.push({ kind: 'npc', id: 'w4maestro', spr: 'w4_g_statue', x: 72, y: 96, w: 16, h: 16, solid: true, behind: true, dir: 'down', t: 0 });
    }
    for (const e of G.ents) if (e.kind === 'chest' && !e.open && W4.HIDE[e.flag] && W4.HIDE[e.flag](STATE)) e.hidden = true;
  };
  APPLY_FLAGS.push(f => { if (f.w4_vanes) setRoomTiles('gsx', 2, 2, 'Γ', 'ι'); });
  W4.reveal = flag => { for (const e of G.ents) if (e.kind === 'chest' && e.flag === flag && e.hidden) { e.hidden = false; poofAt(e.x, e.y); } };

  // our own van and sign tiles (so they sit on clouds, not sand)
  const _interact = interact;
  interact = function () {
    if (isW4()) {
      const p = G.player, [vx, vy] = DIRV[p.dir], px = p.x + 8 + vx * 13, py = p.y + 9 + vy * 14, ch = localTile(px, py);
      if (ch === 'ϋ' || ch === 'ς') {
        const hit = G.ents.some(e => (e.kind === 'npc' || e.kind === 'chest') && !e.hidden && !e.dead && overlap({ x: px - 2, y: py - 2, w: 4, h: 4 }, e));
        if (!hit) {
          if (ch === 'ϋ') { vanMenu(); return true; }
          say(SIGNS[roomKey() + ':' + Math.floor(px / 16) + ',' + Math.floor(py / 16)] || ['The sign is too cloudy to read.']); return true;
        }
      }
    }
    return _interact();
  };
  const _swordHits = swordHits;
  swordHits = function () {
    _swordHits();
    if (!isW4()) return;
    const p = G.player; if (p.swing > 11 || p.swing < 3) return;
    const sb = swordBox(p);
    for (const e of G.ents) {
      if (p.hitSet.has(e) || !overlap(sb, e)) continue;
      if (e.kind === 'w4vane') { p.hitSet.add(e); hitVane(e.id); }
      else if (e.kind === 'w4chime') { p.hitSet.add(e); hitChime(e); }
    }
  };
  function hitVane(i) {
    if (STATE.flags.w4_vanes) { AUDIO.sfx('clink'); return; }
    const v = STATE.w4vanes; v[i] = (v[i] + 1) % 4; v[(i + 1) % 4] = (v[(i + 1) % 4] + 1) % 4;
    AUDIO.sfx('door'); note(300 + i * 80, 0.1, 'square', 0.25);
    if (!STATE.flags.w4_vaneJoke) {
      STATE.flags.w4_vaneJoke = true;
      later(12, () => say(STATE.hero === 'molly'
        ? ['MOLLY: Clockwise. It turned clockwise.', 'JONATHAN (from the bag): From up here it\'s counterclockwise.', 'MOLLY: You are IN A BAG.']
        : ['JONATHAN: It rotated clockwise. Relative to the vane.', 'MOLLY (from the bag): Relative to the vane?', 'JONATHAN: The vane has feelings, Molly.']));
    }
    if (v.every((d, j) => d === W4.VANE_GOAL[j])) {
      STATE.flags.w4_vanes = true; applyFlags(); AUDIO.sfx('secret'); G.shake = 12;
      for (let j = 0; j < 16; j++) G.parts.push({ x: 72 + Math.random() * 16, y: 56 + Math.random() * 16, vx: (Math.random() - 0.5) * 3, vy: -1 - Math.random() * 2, t: 30, c: 0 });
      later(20, () => say(['The four winds meet in the middle of the room and spin into a little whirlwind...', 'With a WHOOSH, the gate to the north blows open!']));
    }
  }
  function hitChime(e) {
    if (STATE.flags.w4_chimes) { note(W4.CHIME[e.id][1], 0.6, 'triangle', 0.35); e.ring = 30; return; }
    note(W4.CHIME[e.id][1], 0.6, 'triangle', 0.35); e.ring = 30;
    if (W4.SONG[W4.chimeIdx] === e.id) {
      W4.chimeIdx++;
      if (W4.chimeIdx >= W4.SONG.length) {
        STATE.flags.w4_chimes = true; later(30, () => { AUDIO.sfx('secret'); W4.reveal('w4_c_bigkey'); say(['STATUE: ...BRAVO! BRAVISSIMO! A true musician!', 'A chest drops from the rafters!']); });
      }
    } else {
      W4.chimeIdx = 0;
      later(20, () => { AUDIO.sfx('hurt'); say(['STATUE: SKRAAAWK! Wrong note! Talk to me to hear the song again.']); });
    }
  }
  W4.playSong = () => {
    W4.chimeIdx = 0;
    W4.SONG.forEach((id, n) => later(20 + n * 28, () => { const c = G.ents.find(x => x.kind === 'w4chime' && x.id === id); if (c) c.ring = 26; note(W4.CHIME[id][1], 0.5, 'triangle', 0.35); }));
  };
  const _updatePlayChimes = updatePlay;
  updatePlay = function () { _updatePlayChimes(); for (const e of G.ents) if (e.ring > 0) e.ring--; };

  // ---------- drawing ----------
  const _drawEnt = drawEnt;
  drawEnt = function (e) {
    if (e.hidden) return _drawEnt(e);
    if (e.kind === 'w4wall') {
      for (let i = 0; i < 4; i++) {
        const a = G.frame / 6 + i * 1.6, cx = e.x + 16 + Math.cos(a) * 12, cy = e.y + 6 + Math.sin(a) * 6;
        fc(cx - 4, cy, 8, 1, [0, '#ffffff']); fc(cx - 2, cy - 1, 4, 1, [1, '#cfefff']);
      }
      fc(e.x, e.y + 14, 32, 1, [1, '#9be3ff']);
      return;
    }
    if (e.kind === 'w4vane') { spr(ctx, 'w4_vane' + (STATE.w4vanes ? STATE.w4vanes[e.id] : 0), e.x, e.y); return; }
    if (e.kind === 'w4chime') {
      const sw = e.ring > 0 ? Math.sin(e.ring / 2) * 2 : 0;
      fc(e.x + 1, e.y, 14, 2, [3, '#5a3a22']);
      for (let i = 0; i < 3; i++) { const h = 9 + i * 2, x = e.x + 3 + i * 4 + sw; fc(x, e.y + 2, 1, 2, [3, '#3b3b52']); fc(x - 1, e.y + 4, 3, h, W4.CHIME_COL[e.id]); fc(x - 1, e.y + 4, 1, h, [0, '#ffffff']); }
      if (e.ring > 0) fc(e.x + 6, e.y - 6 - (30 - e.ring) / 4, 3, 3, W4.CHIME_COL[e.id]);
      return;
    }
    if (e.kind === 'enemy' && e.type === 'w4diver') {
      if (e.inv > 0 && (e.inv >> 1) % 2) return;
      ctx.save(); ctx.globalAlpha = 0.25; fc(e.x + 4, e.y + 22, 8, 2, [3, '#202040']); ctx.restore();
      spr(ctx, e.spr, e.x + (e.shake ? (G.frame % 4 < 2 ? -1 : 1) : 0), e.y, e.vx < 0);
      return;
    }
    if (e.kind === 'enemy' && e.type === 'w4storm') {
      if (e.inv > 0 && (e.inv >> 1) % 2) return;
      spr(ctx, e.spr, e.x, e.y);
      if (e.tell > 0 && (G.frame >> 2) % 2) { fc(e.x + 3, e.y + 11, 10, 1, [1, '#ffe04a']); }
      return;
    }
    if (e.kind === 'enemy' && e.type === 'w4grizzle') {
      if (e.inv > 0 && (e.inv >> 1) % 2) return;
      const s = Math.max(0.35, 1 - e.z / 60);
      ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#101028'; ctx.beginPath(); ctx.ellipse(e.x + 16, e.y + 30, 13 * s, 4 * s, 0, 0, 6.29); ctx.fill(); ctx.restore();
      if (e.mode === 'aim' && (G.frame >> 2) % 2) { fc(e.x + 6, e.y + 28, 20, 1, [2, '#e2364b']); fc(e.x + 15, e.y + 24, 2, 9, [2, '#e2364b']); }
      const name = e.mode === 'stuck' ? 'w4_grizzle_stuck' : e.mode === 'dive' ? 'w4_grizzle2' : ((G.frame >> 3) % 2 ? 'w4_grizzle' : 'w4_grizzle2');
      spr(ctx, name, e.x, e.y - e.z);
      if (e.mode === 'stuck') { const a = G.frame / 6; fc(e.x + 16 + Math.cos(a) * 9, e.y - 2 + Math.sin(a) * 3, 2, 2, [1, '#ffd23f']); fc(e.x + 16 - Math.cos(a) * 9, e.y - 2 - Math.sin(a) * 3, 2, 2, [1, '#ffd23f']); }
      return;
    }
    if (e.kind === 'enemy' && e.type === 'w4snip' && (e.mode === 'walk' || e.mode === 'tell')) {
      _drawEnt(e);
      const x = e.x - 1, y = e.y - 9 + Math.sin(G.frame / 10);
      for (let i = 0; i < 9; i++) { fc(x + 8 - i, y + i * 0.6, 1 + i * 2, 1, i % 3 ? [1, '#ffd23f'] : [2, '#e2364b']); }
      fc(x + 7, y, 2, 9, [3, '#3b3b52']);
      return;
    }
    return _drawEnt(e);
  };
  const _drawPlayer = drawPlayer;
  drawPlayer = function (ox = 0, oy = 0) {
    const p = G.player;
    if (!isW4() || !p || p.hidden) return _drawPlayer(ox, oy);
    const name = (STATE.hero === 'molly' ? 'molly' : 'jon') + '_d';
    if (p.w4fall) {
      const s = p.w4fall / 26;
      ctx.save(); ctx.translate(p.x + 8 + ox, p.y + 10 + oy + (1 - s) * 6); ctx.scale(s, s); ctx.rotate((1 - s) * 4); spr(ctx, name, -8, -8); ctx.restore();
      return;
    }
    if (p.w4lift) {
      const up = (45 - p.w4lift) * 1.6;
      spr(ctx, name, p.x + ox, p.y + oy - up); spr(ctx, 'w4_umb', p.x - 3 + ox, p.y - 11 + oy - up);
      return;
    }
    _drawPlayer(ox, oy);
    if (W4.umb && !G.scroll) spr(ctx, 'w4_umb', p.x - 3 + ox, p.y - 11 + oy + Math.round(Math.sin(G.frame / 8)));
    if (STATE.hero === 'jon' && STATE.flags.w4_nest && p.dir === 'down' && !(p.inv > 0 && (p.inv >> 2) % 2)) {
      fc(p.x + 5 + ox, p.y + 11 + oy, 2, 2, [0, '#ffffff']); fc(p.x + 9 + ox, p.y + 11 + oy, 2, 2, [0, '#ffffff']);
      fc(p.x + 7 + ox, p.y + 12 + oy, 1, 1, [1, '#ffc93c']); fc(p.x + 11 + ox, p.y + 12 + oy, 1, 1, [1, '#ffc93c']);
    }
    if ((p.charge || 0) >= 40 && (G.frame >> 2) % 2) fc(p.x + 13 + ox, p.y + 3 + oy, 3, 3, [0, '#ffffff']);
    if (p.spin > 0) {
      const a = (20 - p.spin) / 20 * 6.4, cx = p.x + 8 + ox, cy = p.y + 9 + oy;
      for (let r = 6; r < 22; r += 1.5) fc(cx + Math.cos(a) * r - 1, cy + Math.sin(a) * r - 1, 2, 2, r > 18 ? [3, '#3b3b52'] : [0, '#ffffff']);
      ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = col([0, '#ffffff']); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 16, a - 1.5, a); ctx.stroke(); ctx.restore();
    }
  };
  // the spire facade over the plaza, gap wisps in Remastered
  procSprite('w4_spire', 128, 34, g => {
    const { px, oval } = W4.painter(g);
    px(8, 6, 112, 28, [0, '#f2efe6']);
    for (let y = 10; y < 34; y += 6) px(8, y, 112, 1, [2, '#c8c2b0']);
    for (let x = 14; x < 120; x += 18) { px(x, 12, 8, 12, [3, '#3b3b6a']); px(x + 1, 13, 6, 10, [2, '#7f8db8']); px(x + 1, 13, 6, 3, [1, '#ffe9a8']); px(x + 3, 13, 1, 10, [3, '#3b3b6a']); }
    for (let x = 0; x < 128; x++) { const h = 5 + Math.round(Math.sin(x / 3) * 2); px(x, 4 - h / 2 + 2, 1, h, (x % 4) < 2 ? [2, '#c9955a'] : [2, '#8a5a2b']); }
    px(0, 3, 128, 1, [3, '#5e3a1a']);
    px(60, 0, 2, 6, [3, '#3b3b52']); px(62, 0, 12, 5, [2, '#e2364b']); px(62, 2, 12, 1, [0, '#ffffff']);
    oval(20, 3, 3, 2, [0, '#ffffff']); oval(104, 2, 3, 2, [0, '#ffffff']); px(22, 3, 2, 1, [1, '#ffc93c']); px(106, 2, 2, 1, [1, '#ffc93c']);
  });
  const _drawRoom = drawRoom;
  drawRoom = function (map, rx, ry, ox, oy) {
    _drawRoom(map, rx, ry, ox, oy);
    if (map === 'gs' && rx === 3 && ry === 0) spr(ctx, 'w4_spire', ox + 16, oy);
    if (map === 'gs' && rx === 1 && ry === 2 && G.mode !== 'cut') spr(ctx, 'van', ox + 2 * TS + 4, oy + 2 * TS + 2);
    if (map === 'gs' || map === 'gsx') {
      // ledge lips over the gaps so they read as drops, not water
      const t = G.tiles[map], bx = rx * RW, by = ry * RH, dun = map === 'gsx';
      const isG = (x, y) => { const r = t[by + y]; return !!(r && TILEDEF[r[bx + x]] && TILEDEF[r[bx + x]].gap); };
      for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
        if (!isG(x, y)) continue;
        const X = ox + x * TS, Y = oy + y * TS;
        if (y > 0 && !isG(x, y - 1)) {
          if (dun) { W4.fc(X, Y, 16, 3, [3, '#5a3a1a']); W4.fc(X, Y + 3, 16, 2, [3, '#1f3d78']); }
          else { for (let i = 0; i < 16; i += 4) W4.fc(X + i, Y, 4, 2 + ((i >> 2) % 2), [1, '#c3cff3']); W4.fc(X, Y + 3, 16, 2, [3, '#24549f']); }
        }
        if (x > 0 && !isG(x - 1, y)) W4.fc(X, Y, 2, 16, dun ? [3, '#3d2a14'] : [1, '#dde5fb']);
        if (x < RW - 1 && !isG(x + 1, y)) W4.fc(X + 14, Y, 2, 16, dun ? [3, '#3d2a14'] : [1, '#dde5fb']);
      }
    }
    if (HD && (map === 'gs' || map === 'gsx')) {
      const t = G.tiles[map], bx = rx * RW, by = ry * RH;
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.35)';
      for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
        const ch = t[by + y][bx + x]; if (ch !== 'δ' && ch !== 'ε') continue;
        const X = ox + x * TS, Y = oy + y * TS, ph = (G.frame / 90 + (bx + x) * 0.7 + (by + y) * 1.3) % 1;
        ctx.globalAlpha = ch === 'δ' ? 0.35 : 0.2;
        ctx.beginPath(); ctx.ellipse(X + ph * 16, Y + 8 + Math.sin((bx + x) * 3) * 4, 5, 1.6, 0, 0, 6.29); ctx.fill();
      }
      ctx.restore();
    }
  };
  const _drawWorld = drawWorld;
  drawWorld = function () {
    _drawWorld();
    if (!isW4() || G.scroll) return;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, PLAY_H); ctx.clip();
    for (const d of W4.drops) {
      if (d.type === 'mark') { if ((G.frame >> 2) % 2) { fc(d.x - 5, d.y, 10, 1, [1, '#ffe04a']); fc(d.x, d.y - 5, 1, 10, [1, '#ffe04a']); } continue; }
      if (d.type === 'zap') continue;
      const pr = 1 - d.t / d.T;
      ctx.save(); ctx.globalAlpha = 0.2 + pr * 0.3; ctx.fillStyle = '#101028'; ctx.beginPath(); ctx.ellipse(d.x, d.y, 3 + pr * 6, 1 + pr * 2, 0, 0, 6.29); ctx.fill(); ctx.restore();
      const ey = d.y - d.t * 3.2;
      fc(d.x - 3, ey - 4, 6, 7, [3, '#3b3b52']); fc(d.x - 2, ey - 3, 4, 5, [0, '#fffbea']); fc(d.x - 1, ey - 2, 1, 2, [1, '#e8dcc0']);
    }
    // lightning flashes
    if (G.flash > 0 && W4.lastZap) { }
    ctx.lineCap = 'round';
    for (const s of W4.streaks) {
      ctx.strokeStyle = COLOR_MODE ? 'rgba(70,130,215,0.85)' : PAL[2]; ctx.lineWidth = HD ? 1.1 : 1;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - Math.sign(s.vx) * s.len, s.y - Math.sign(s.vy) * s.len); ctx.stroke();
    }
    if (HD && G.map === 'gs') {
      const g = ctx.createRadialGradient(W - 10, -10, 4, W - 10, -10, 120);
      g.addColorStop(0, 'rgba(255,245,210,0.35)'); g.addColorStop(1, 'rgba(255,245,210,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, PLAY_H);
      for (let i = 0; i < 4; i++) {
        const cx = ((G.frame * (0.18 + i * 0.05) + i * 80) % 260) - 50, cy = 12 + i * 34;
        const cg = ctx.createRadialGradient(cx, cy, 1, cx, cy, 26);
        cg.addColorStop(0, 'rgba(255,255,255,0.22)'); cg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(cx, cy, 34, 12, 0, 0, 6.29); ctx.fill();
      }
    }
    ctx.restore();
  };
})();
