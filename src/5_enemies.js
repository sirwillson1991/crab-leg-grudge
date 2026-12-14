// ===== ENEMIES =====
const ENEMIES = {
  pincher: { hp: 2, dmg: 1, spr: 'pincher', init(e) { e.vx = Math.random() < 0.5 ? 0.5 : -0.5; e.mode = 'walk'; e.t = 0; } ,
    update(e) {
      const p = G.player;
      if (e.mode === 'walk') {
        if (!moveEnemy(e, e.vx, 0)) e.vx = -e.vx;
        if (Math.random() < 0.005) e.vx = -e.vx;
        const dx = Math.abs(p.x - e.x), dy = p.y - e.y;
        if (dx < 10 && Math.abs(dy) < 56 && e.t <= 0) { e.mode = 'lunge'; e.t = 26; e.vy = Math.sign(dy) * 2; }
        else if (Math.abs(p.y - e.y) < 8 && Math.abs(p.x - e.x) < 56 && e.t <= 0 && Math.random() < 0.03) { e.mode = 'lunge'; e.t = 22; e.vy = 0; e.vx = Math.sign(p.x - e.x) * 2; }
        e.t--;
      } else {
        if (!moveEnemy(e, e.vy ? 0 : e.vx, e.vy)) e.t = 0;
        if (--e.t <= 0) { e.mode = 'walk'; e.t = 50; e.vx = Math.sign(e.vx || 1) * 0.5; e.vy = 0; }
      }
    } },
  tosser: { hp: 2, dmg: 1, spr: 'tosser', init(e) { e.t = 60 + Math.random() * 60; e.vx = 0; e.vy = 0; e.mt = 0; },
    update(e) {
      if (--e.mt <= 0) { e.mt = 40 + Math.random() * 60; const a = Math.floor(Math.random() * 5); e.vx = [0.4, -0.4, 0, 0, 0][a]; e.vy = [0, 0, 0.4, -0.4, 0][a]; }
      moveEnemy(e, e.vx, e.vy);
      if (--e.t <= 0) { e.t = 100; shootAtPlayer(e, 1.6, 'pebble'); }
    } },
  turret: { hp: 3, dmg: 1, spr: 'turret', init(e) { e.t = 50 + Math.random() * 60; },
    update(e) { if (--e.t <= 0) { e.t = 110; shootAtPlayer(e, 1.3, 'sand'); } } },
  hopper: { hp: 1, dmg: 1, spr: 'hopper', small: true, init(e) { e.t = Math.random() * 60; e.z = 0; e.vz = 0; e.w = 8; e.h = 8; e.x += 4; e.y += 4; },
    update(e) {
      if (e.z > 0 || e.vz > 0) { e.z += e.vz; e.vz -= 0.2; moveEnemy(e, e.vx, e.vy); if (e.z <= 0) { e.z = 0; e.vz = 0; } }
      else if (--e.t <= 0) {
        e.t = 30 + Math.random() * 50; e.vz = 2.2;
        const p = G.player, toward = Math.random() < 0.5, a = toward ? Math.atan2(p.y - e.y, p.x - e.x) : Math.random() * 6.28;
        e.vx = Math.cos(a) * 1.1; e.vy = Math.sin(a) * 1.1;
      }
    } },
  snapper: { hp: 1, dmg: 1, spr: 'snapper', small: true, init(e) { e.w = 8; e.h = 8; e.x += 4; e.y += 4; e.t = 0; },
    update(e) {
      if (--e.t <= 0) { e.t = 20 + Math.random() * 40; const a = Math.random() * 6.28; e.vx = Math.cos(a) * 1.2; e.vy = Math.sin(a) * 1.2; }
      if (!moveEnemy(e, e.vx, e.vy)) e.t = 0;
    } },
  ball: { hp: 1, dmg: 1, spr: 'ball', init(e) { e.vx = 0.9; e.vy = 0.9; },
    update(e) {
      if (!moveEnemy(e, e.vx, 0)) e.vx = -e.vx;
      if (!moveEnemy(e, 0, e.vy)) e.vy = -e.vy;
    }, onDie(e) { AUDIO.sfx('clink'); } },
  snip: { hp: 6, dmg: 2, spr: 'snip', boss: true, init(e) { e.mode = 'walk'; e.t = 60; e.vx = 0.6; e.vy = 0; },
    update(e) {
      const p = G.player;
      if (e.mode === 'walk') {
        if (!moveEnemy(e, e.vx, e.vy) || Math.random() < 0.01) { const a = Math.floor(Math.random() * 4); e.vx = [0.6, -0.6, 0, 0][a]; e.vy = [0, 0, 0.6, -0.6][a]; }
        if (--e.t <= 0 && (Math.abs(p.x - e.x) < 10 || Math.abs(p.y - e.y) < 10)) {
          e.mode = 'tell'; e.t = 36; AUDIO.sfx('snip');
          if (Math.abs(p.x - e.x) < 10) { e.cvx = 0; e.cvy = Math.sign(p.y - e.y) * 3; } else { e.cvy = 0; e.cvx = Math.sign(p.x - e.x) * 3; }
        }
      } else if (e.mode === 'tell') {
        e.shake = 1;
        if (--e.t <= 0) { e.mode = 'charge'; e.shake = 0; }
      } else if (e.mode === 'charge') {
        if (!moveEnemy(e, e.cvx, e.cvy)) { e.mode = 'dizzy'; e.t = 80; G.shake = 8; AUDIO.sfx('boom'); }
      } else if (e.mode === 'dizzy') {
        if (--e.t <= 0) { e.mode = 'walk'; e.t = 40; }
      }
    },
    onDie(e) {
      e.dead = false; e.hidden = true;
      say(['SERGEANT SNIP: OW! OW! Okay, OKAY! You win this round!', 'SERGEANT SNIP: But Lord Snapsworth has a whole ARMY! This isn\'t over! SNIP SNIP!'], () => {
        poofAt(e.x, e.y); e.dead = true; STATE.flags.snip1 = true;
        G.ents.push({ kind: 'chest', x: 72, y: 48, w: 16, h: 16, solid: true, item: 'bigkey', flag: 'lh_c_bigkey', open: false });
        poofAt(72, 48); AUDIO.sfx('secret'); AUDIO.play('dungeon');
      });
    } },
  brute: { hp: 6, dmg: 2, spr: 'bucket', big: true, boss: true,
    init(e) { e.w = 28; e.h = 26; e.mode = 'bucket'; e.t = 90; e.vx = 0.4; e.vy = 0.3; e.clinks = 0; e.hops = 0; },
    hbox(e) { return { x: e.x + 2, y: e.y + 6, w: 28, h: 26 }; },
    update(e) {
      const p = G.player;
      if (e.mode === 'bucket') {
        const a = Math.atan2(p.y - e.y - 8, p.x - e.x - 8);
        if (!moveEnemy(e, Math.cos(a) * 0.45, 0)) { }
        moveEnemy(e, 0, Math.sin(a) * 0.45);
        if (--e.t <= 0) {
          e.t = 110; G.shake = 10; AUDIO.sfx('boom');
          // sand burst in 4 directions
          for (const [vx, vy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]])
            G.ents.push({ kind: 'proj', type: 'sand', x: e.x + 12, y: e.y + 14, w: 6, h: 6, vx: vx * 1.4, vy: vy * 1.4, dmg: 1 });
          if (G.ents.filter(x => x.kind === 'enemy' && x.type === 'hopper').length < 2 && Math.random() < 0.6) G.ents.push(makeEnemy('hopper', e.x + 8, e.y + 30));
        }
      } else if (e.mode === 'exposed') {
        if (--e.mt <= 0) { e.mt = 18; const a = Math.random() * 6.28; e.evx = Math.cos(a) * 1.6; e.evy = Math.sin(a) * 1.6; }
        if (!moveEnemy(e, e.evx, e.evy)) e.mt = 0;
        if (--e.t <= 0) { e.mode = 'bucket'; e.t = 80; e.spr = 'bucket'; poofAt(e.x + 8, e.y + 8); AUDIO.sfx('clink'); G.ents = G.ents.filter(x => x.kind !== 'bucketfly'); }
      }
    },
    onHit(e, dmg, src) {
      if (e.mode === 'bucket') {
        if (src === 'disc') {
          e.mode = 'exposed'; e.t = 260; e.mt = 0; e.spr = 'brute_body'; AUDIO.sfx('boom'); G.shake = 8;
          G.ents.push({ kind: 'bucketfly', x: e.x, y: e.y, vy: -3, vx: (Math.random() - 0.5) * 2, t: 40 });
          return false;
        }
        AUDIO.sfx('clink'); e.clinks++;
        if (e.clinks === 2) toast('THE BUCKET IS TOO TOUGH! TRY THE DISC (B)!');
        const p = G.player, dx = p.x - e.x - 8, dy = p.y - e.y - 8, d = Math.hypot(dx, dy) || 1;
        p.kx = dx / d * 2; p.ky = dy / d * 2; p.kt = 6;
        return false;
      }
      if (src === 'disc') { e.stun = 30; return false; }
      return true;
    },
    onDie(e) {
      e.dead = false; e.hidden = true; G.shake = 30; AUDIO.sfx('boom');
      for (let i = 0; i < 5; i++) later(i * 10, () => { poofAt(e.x + Math.random() * 20, e.y + Math.random() * 20); AUDIO.sfx('kill'); });
      later(60, () => {
        e.dead = true; STATE.flags.brute = true; AUDIO.play('');
        say(['BUCKET BRUTE: brute...', 'The Bucket Brute scuttles off to find a smaller bucket.'], () => {
          spawnPickup('book', 76, 60, { static: true, flag: 'book1', t: Infinity });
          AUDIO.sfx('secret'); poofAt(72, 56);
        });
      });
    } },
};
function makeEnemy(type, x, y) {
  const d = ENEMIES[type];
  const e = { kind: 'enemy', enemy: true, type, x, y, w: 14, h: 14, hp: d.hp, dmg: d.dmg, spr: d.spr, inv: 0, kt: 0, kx: 0, ky: 0, stun: 0, anim: Math.random() * 30 | 0 };
  if (d.init) d.init(e);
  if (d.hbox) e.hbox = () => d.hbox(e);
  if (!d.big && !d.small) { e.x += 1; e.y += 1; }
  return e;
}
function moveEnemy(e, dx, dy) {
  const box = e.hbox ? e.hbox() : e;
  const nx = box.x + dx, ny = box.y + dy;
  if (boxHitsTiles(nx, ny, box.w, box.h, true)) return false;
  for (const o of G.ents) if (o.solid && o !== e && !o.hidden && overlap({ x: nx, y: ny, w: box.w, h: box.h }, o)) return false;
  e.x += dx; e.y += dy; return true;
}
function shootAtPlayer(e, spd, type) {
  const p = G.player, dx = p.x - e.x, dy = p.y - e.y;
  let vx = 0, vy = 0;
  if (Math.abs(dx) > Math.abs(dy)) vx = Math.sign(dx) * spd; else vy = Math.sign(dy) * spd;
  G.ents.push({ kind: 'proj', type, x: e.x + 5, y: e.y + 5, w: 6, h: 6, vx, vy, dmg: 1 });
}
function hitEnemy(e, dmg, fx, fy, src) {
  if (e.inv > 0) return;
  const d = ENEMIES[e.type];
  if (src === 'disc' && d.onHit === undefined && !(e.type === 'hopper' || e.type === 'snapper' || e.type === 'ball')) {
    e.stun = 100; AUDIO.sfx('clink'); return;
  }
  if (d.onHit && d.onHit(e, dmg, src) === false) return;
  e.hp -= dmg; e.inv = 16; AUDIO.sfx('hit');
  const dx = e.x - fx, dy = e.y - fy, dist = Math.hypot(dx, dy) || 1;
  if (!d.big) { e.kx = dx / dist * 3; e.ky = dy / dist * 3; e.kt = 8; }
  if (d.boss && e.type === 'snip' && e.mode !== 'dizzy') { e.mode = 'walk'; e.t = 30; }
  if (e.hp <= 0) {
    e.dead = true; AUDIO.sfx('kill');
    poofAt(e.x, e.y);
    if (d.onDie) d.onDie(e); else randomDrop(e.x + 3, e.y + 3);
  }
}
function updateEnemy(e) {
  const d = ENEMIES[e.type];
  e.anim++;
  if (e.inv > 0) e.inv--;
  if (e.kt > 0) { e.kt--; moveEnemy(e, e.kx, 0); moveEnemy(e, 0, e.ky); }
  else if (e.stun > 0) e.stun--;
  else if (!G.msg && !G.choice) d.update(e);
  // contact damage
  if (!e.hidden && e.dmg > 0 && (!e.z || e.z < 4) && overlap(phit(G.player), e.hbox ? e.hbox() : e)) {
    if (!(e.type === 'brute' && e.mode === 'exposed' && false)) hurtPlayer(e.dmg, e.x + e.w / 2, e.y + e.h / 2);
  }
}
function updateProj(pr) {
  pr.x += pr.vx; pr.y += pr.vy;
  const cx = pr.x + 3, cy = pr.y + 3;
  if (cx < 0 || cy < 0 || cx > W || cy > PLAY_H) { pr.dead = true; return; }
  const ch = localTile(cx, cy);
  if (tileSolid(ch) && !(TILEDEF[ch] && TILEDEF[ch].water)) { pr.dead = true; poofSmall(cx, cy); return; }
  const p = G.player;
  if (overlap(phit(p), pr)) {
    // shield: blocks if facing into the projectile and not swinging
    const [fx, fy] = DIRV[p.dir];
    const facing = (fx && Math.sign(pr.vx) === -fx && Math.abs(pr.vx) > Math.abs(pr.vy)) || (fy && Math.sign(pr.vy) === -fy && Math.abs(pr.vy) >= Math.abs(pr.vx));
    if (facing && p.swing === 0 && p.kt === 0) { pr.dead = true; AUDIO.sfx('clink'); poofSmall(cx, cy); }
    else { pr.dead = true; hurtPlayer(pr.dmg, cx, cy); }
  }
}
function poofAt(x, y) {
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; G.parts.push({ x: x + 8, y: y + 8, vx: Math.cos(a) * 1.4, vy: Math.sin(a) * 1.4, t: 18, c: i % 2 ? 3 : 1, s: 3 }); }
}
function poofSmall(x, y) { for (let i = 0; i < 4; i++) G.parts.push({ x, y, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2, t: 10, c: 3 }); }
