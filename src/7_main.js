// ===== RENDER & MAIN LOOP =====
function drawRoom(map, rx, ry, ox, oy) {
  const t = G.tiles[map], f = G.frame >> 5;
  const bx = rx * RW, by = ry * RH;
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
    const ch = t[by + y][bx + x];
    blit(tileCanvas(ch, f), ox + x * TS, oy + y * TS, TS, TS);
  }
  // big sprites anchored at top-left of their tile groups
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
    const ch = t[by + y][bx + x];
    if (!'vLl'.includes(ch)) continue;
    const left = x > 0 ? t[by + y][bx + x - 1] : '', up = y > 0 ? t[by + y - 1][bx + x] : '';
    if (left === ch || up === ch || (ch === 'L' && up === 'L')) continue;
    if (ch === 'L' && left === 'L') continue;
    const px = ox + x * TS, py = oy + y * TS;
    if (ch === 'v') spr(ctx, 'van', px + 4, py + 2);
    if (ch === 'L') spr(ctx, 'lighthouse', px + 8, py);
    if (ch === 'l') spr(ctx, 'tower', px, py);
  }
  if (map === 'ow' && rx === 2 && ry === 1) { // shade under the boardwalk
    rect(ctx, ox, oy, W, 3, 3);
    for (let x = 0; x < W; x += 8) rect(ctx, ox + x, oy + 3, 4, 1, 3);
  }
}
function heroSprite(dir, walking, frame) {
  const h = STATE.hero === 'molly' ? 'molly' : 'jon';
  const step = walking && ((frame >> 3) % 2);
  if (dir === 'down') return [h + '_d', step];
  if (dir === 'up') return [h + '_u', step];
  return [h + (step ? '_r2' : '_r'), dir === 'left'];
}
function drawPlayer(ox = 0, oy = 0) {
  const p = G.player;
  if (p.hidden) return;
  if (p.inv > 0 && (p.inv >> 2) % 2) return;
  if (G.holdItem) {
    spr(ctx, (STATE.hero === 'molly' ? 'molly' : 'jon') + '_d', p.x + ox, p.y + oy);
    spr(ctx, G.holdItem.spr, p.x + 4 + ox, p.y - 9 + oy);
    return;
  }
  const [name, flip] = heroSprite(p.dir, p.moving || G.scroll, p.walk);
  // sword behind when facing up
  if (p.swing > 0 && p.dir === 'up') drawSword(p, ox, oy);
  spr(ctx, name, p.x + ox, p.y + oy, flip);
  if (p.swing > 0 && p.dir !== 'up') drawSword(p, ox, oy);
  // shield on side when facing sideways or down
  if (p.swing === 0) {
    if (p.dir === 'left') { rect(ctx, p.x + ox - 1, p.y + oy + 7, 3, 8, 3); rect(ctx, p.x + ox, p.y + oy + 8, 1, 6, 1); }
    if (p.dir === 'right') { rect(ctx, p.x + ox + 14, p.y + oy + 7, 3, 8, 3); rect(ctx, p.x + ox + 15, p.y + oy + 8, 1, 6, 1); }
  }
}
function drawSword(p, ox, oy) {
  const ph = p.swing > 9 ? 0 : 1; // 0 = diagonal windup, 1 = extended
  const x = p.x + ox, y = p.y + oy;
  const blade = (bx, by, w, h) => { rect(ctx, bx - 1, by - 1, w + 2, h + 2, 3); rect(ctx, bx, by, w, h, 0); };
  switch (p.dir) {
    case 'down': if (ph) { blade(x + 7, y + 14, 2, 12); rect(ctx, x + 5, y + 13, 6, 2, 3); } else { for (let i = 0; i < 9; i++) blade(x + 13 + i, y + 9 + i, 1, 1); } break;
    case 'up': if (ph) { blade(x + 7, y - 11, 2, 12); rect(ctx, x + 5, y, 6, 2, 3); } else { for (let i = 0; i < 9; i++) blade(x - 1 - i, y + 4 - i, 1, 1); } break;
    case 'right': if (ph) { blade(x + 14, y + 9, 12, 2); rect(ctx, x + 13, y + 7, 2, 6, 3); } else { for (let i = 0; i < 9; i++) blade(x + 10 + i, y - i, 1, 1); } break;
    default: if (ph) { blade(x - 10, y + 9, 12, 2); rect(ctx, x + 1, y + 7, 2, 6, 3); } else { for (let i = 0; i < 9; i++) blade(x + 5 - i, y - i, 1, 1); }
  }
}
function drawEnt(e) {
  if (e.hidden) return;
  switch (e.kind) {
    case 'npc': {
      if (e.small) { spr(ctx, e.spr, e.x + 4, e.y + 6); break; }
      const bob = e.walking && (G.frame >> 3) % 2;
      spr(ctx, e.spr, e.x, e.y, e.dir === 'left' || bob); break;
    }
    case 'deco': spr(ctx, e.spr, e.x, e.y); break;
    case 'chest': spr(ctx, e.open ? 'chest_o' : 'chest', e.x, e.y); break;
    case 'block': spr(ctx, 'cooler', e.x, e.y); break;
    case 'torch': spr(ctx, 'torch', e.x, e.y); if (e.lit) spr(ctx, 'flame', e.x + 4, e.y - 2 - ((G.frame >> 3) % 2), (G.frame >> 2) % 2); break;
    case 'pickup': {
      if (e.t < 120 && (e.t >> 2) % 2) break;
      const bob = e.static ? Math.round(Math.sin(G.frame / 10) * 1.5) : 0;
      spr(ctx, ITEM_SPR[e.item], e.x, e.y + bob);
      if (e.static && (G.frame >> 4) % 3 === 0) spr(ctx, 'sparkle', e.x + 6, e.y - 5);
      break;
    }
    case 'enemy': {
      if (e.inv > 0 && (e.inv >> 1) % 2) break;
      const d = ENEMIES[e.type];
      let x = e.x, y = e.y;
      if (!d.big && !d.small) { x -= 1; y -= 1; }
      if (e.shake) x += (G.frame % 4 < 2) ? -1 : 1;
      if (e.stun > 0) x += (G.frame % 8 < 4) ? -1 : 1;
      if (e.type === 'hopper') { rect(ctx, x + 1, y + 7, 6, 1, 2); y -= e.z; }
      let name = e.spr;
      if (e.type === 'pincher' && (e.anim >> 3) % 2) name = 'pincher2';
      const flip = !d.big && ((e.anim >> 4) % 2 === 1) && e.type !== 'pincher';
      spr(ctx, name, x, y, flip);
      if (e.stun > 0 || e.mode === 'dizzy') { const a = G.frame / 6; rect(ctx, x + 8 + Math.cos(a) * 6, y - 2 + Math.sin(a) * 2, 2, 2, 3); rect(ctx, x + 8 - Math.cos(a) * 6, y - 2 - Math.sin(a) * 2, 2, 2, 3); }
      break;
    }
    case 'proj':
      if (e.type === 'pebble') { rect(ctx, e.x + 1, e.y + 1, 4, 4, 3); rect(ctx, e.x + 2, e.y + 2, 1, 1, 0); }
      else { rect(ctx, e.x, e.y + 1, 6, 4, 3); rect(ctx, e.x + 1, e.y, 4, 6, 3); rect(ctx, e.x + 1, e.y + 1, 4, 4, 1); }
      break;
    case 'disc': spr(ctx, 'i_disc', e.x, e.y, (G.frame >> 2) % 2); break;
    case 'bucketfly': spr(ctx, 'bucket', e.x, e.y); break;
  }
}
function drawWorld() {
  const sx = G.shake > 0 ? (Math.random() * 4 - 2) | 0 : 0, sy = G.shake > 0 ? (Math.random() * 4 - 2) | 0 : 0;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, PLAY_H); ctx.clip();
  ctx.translate(sx, sy);
  if (G.scroll) {
    const s = G.scroll, pr = s.t / s.n;
    const ox = -s.dx * W * pr, oy = -s.dy * PLAY_H * pr;
    drawRoom(G.map, s.fromRx, s.fromRy, ox, oy);
    drawRoom(G.map, s.fromRx + s.dx, s.fromRy + s.dy, ox + s.dx * W, oy + s.dy * PLAY_H);
    drawPlayer();
  } else {
    drawRoom(G.map, G.rx, G.ry, 0, 0);
    const list = G.ents.filter(e => e.kind !== 'disc' && e.kind !== 'proj' && e.kind !== 'bucketfly').sort((a, b) => (a.y + (a.h || 16)) - (b.y + (b.h || 16)));
    let pDrawn = false;
    for (const e of list) {
      if (!pDrawn && e.y + (e.h || 16) > G.player.y + 16) { drawPlayer(); pDrawn = true; }
      drawEnt(e);
    }
    if (!pDrawn) drawPlayer();
    for (const e of G.ents) if (e.kind === 'disc' || e.kind === 'proj' || e.kind === 'bucketfly') drawEnt(e);
    for (const p of G.parts) rect(ctx, p.x, p.y, p.s || 2, p.s || 2, p.c);
  }
  ctx.restore();
}
function updateParts() {
  for (const p of G.parts) { p.x += p.vx; p.y += p.vy; if (p.g) p.vy += p.g; p.t--; }
  G.parts = G.parts.filter(p => p.t > 0);
}
function updatePlay() {
  STATE.playFrames++;
  for (const t of G.timers) t.t--;
  const due = G.timers.filter(t => t.t <= 0); G.timers = G.timers.filter(t => t.t > 0); due.forEach(t => t.fn());
  if (G.msg || G.choice) { updateMsg(); return; }
  if (G.menu) { updateMenu(); return; }
  if (G.scroll) { updateScroll(); return; }
  if (pressed('start')) { G.menu = { sel: 0 }; AUDIO.sfx('select'); return; }
  if (pressed('select')) { swapHero(); }
  updatePlayer();
  if (G.mode !== 'play' || G.scroll) return;
  for (const e of G.ents) {
    if (e.dead) continue;
    if (e.kind === 'enemy') updateEnemy(e);
    else if (e.kind === 'proj') updateProj(e);
    else if (e.kind === 'disc') updateDisc(e);
    else if (e.kind === 'bucketfly') { e.x += e.vx; e.y += e.vy; e.vy += 0.15; if (--e.t <= 0) e.dead = true; }
    else if (e.kind === 'pickup') {
      if (e.t !== Infinity && --e.t <= 0) e.dead = true;
      else if (overlap(phit(G.player), e)) collect(e);
    } else if (e.kind === 'npc' && e.wander) {
      if (--e.t <= 0) { e.t = 60 + Math.random() * 90; const a = Math.floor(Math.random() * 6); e.vx = [0.4, -0.4, 0, 0, 0, 0][a]; e.vy = [0, 0, 0.4, -0.4, 0, 0][a]; e.walking = !!(e.vx || e.vy); if (e.vx) e.dir = e.vx < 0 ? 'left' : 'right'; }
      if (e.walking) { e.solid = false; const ox = e.x, oy = e.y; if (!moveEnemy(e, e.vx, e.vy) || overlap(e, pbox(G.player))) { e.x = ox; e.y = oy; e.walking = false; e.vx = e.vy = 0; } e.solid = true; }
    }
  }
  G.ents = G.ents.filter(e => !e.dead);
  // room-clear chests
  for (const e of G.ents) if (e.kind === 'block') updateBlock(e);
  if (!G.ents.some(e => e.enemy)) for (const e of G.ents) if (e.kind === 'chest' && e.hidden && e.cond === 'clear') { e.hidden = false; poofAt(e.x, e.y); AUDIO.sfx('secret'); }
  updateParts();
}
function swapHero() {
  STATE.hero = STATE.hero === 'molly' ? 'jon' : 'molly';
  const p = G.player; poofAt(p.x, p.y); AUDIO.sfx('swap');
  for (let i = 0; i < 4; i++) G.parts.push({ x: p.x + 6 + i, y: p.y + 4, vx: (Math.random() - 0.5), vy: 0.4 + Math.random() * 0.3, t: 40, c: 3, s: 1 });
  toast(STATE.hero === 'molly' ? 'MOLLY HOPS OUT OF THE BAG!' : 'JONATHAN HOPS OUT OF THE BAG! (A TUFT OF CHEST HAIR DRIFTS DOWN.)');
}

// ----- title / gameover / complete screens -----
function drawTitle() {
  rect(ctx, 0, 0, W, H, 0);
  // sun & sea
  for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) if (Math.hypot(x - 9.5, y - 9.5) < 9.5) rect(ctx, 126 + x, 52 + y, 1, 1, 1);
  rect(ctx, 0, 92, W, 52, 2);
  for (let x = 0; x < W; x += 16) { rect(ctx, x + ((G.frame >> 4) % 2) * 4, 96, 6, 1, 1); rect(ctx, x + 8 - ((G.frame >> 4) % 2) * 4, 104, 6, 1, 1); }
  rect(ctx, 0, 88, W, 6, 1);
  drawTextC(ctx, 'MOLLY & JONATHAN', 14, 3);
  rect(ctx, 20, 24, 120, 1, 3);
  drawTextC(ctx, 'THE CRAB-LEG GRUDGE', 29, 2);
  spr(ctx, 'molly_d', 52, 62); spr(ctx, 'jon_d', 92, 62);
  spr(ctx, 'snapsworth', 64 + Math.sin(G.frame / 30) * 30, 100 + Math.sin(G.frame / 15) * 2);
  const opts = (G.hasSave ? ['CONTINUE', 'NEW GAME'] : ['NEW GAME']).concat(['STYLE: ' + styleName()]);
  opts.forEach((o, i) => {
    drawTextC(ctx, o, 40 + i * 10, 3);
    if (i === G.titleSel && (G.frame >> 4) % 2) drawText(ctx, '>', ((W - textW(o)) >> 1) - 9, 40 + i * 10);
  });
  const cw = G.hasSave ? (WORLDS[(G.saveWorld || 1) - 1] || WORLDS[0]) : WORLDS[0];
  drawTextC(ctx, 'WORLD ' + cw.n + ': ' + cw.name, 132, 0);
}
function updateTitle() {
  const n = G.hasSave ? 3 : 2;
  if (pressed('down')) { G.titleSel = (G.titleSel + 1) % n; AUDIO.sfx('select'); }
  if (pressed('up')) { G.titleSel = (G.titleSel + n - 1) % n; AUDIO.sfx('select'); }
  if (pressed('a') || pressed('start')) {
    AUDIO.unlock(); AUDIO.sfx('select');
    if (G.titleSel === n - 1) { cycleStyle(); return; }
    const cont = G.hasSave && G.titleSel === 0;
    if (cont) {
      STATE = loadGame(); buildTiles();
      G.map = STATE.pos.map; G.rx = STATE.pos.rx; G.ry = STATE.pos.ry;
      G.player = makePlayer(STATE.pos.x, STATE.pos.y);
      G.mode = 'play'; spawnRoom();
      const wi = WORLDS[(STATE.world || 1) - 1];
      if (wi && STATE.flags[wi.done] && !WORLDS[wi.n]) toast('WORLD ' + wi.n + ' COMPLETE! MORE WORLDS COMING SOON...');
    } else {
      if (G.hasSave && !G.confirmNew) { G.confirmNew = true; toast('NEW GAME ERASES YOUR SAVE. PRESS A AGAIN.'); return; }
      STATE = newState(); buildTiles(); G.player = makePlayer(40, 22);
      openingCut();
    }
  }
}
function drawGameOver() {
  rect(ctx, 0, 0, W, H, 3);
  drawTextC(ctx, 'YOU FAINTED...', 40, 0);
  drawTextC(ctx, STATE.hero === 'molly' ? 'JONATHAN DRAGS YOU BACK' : 'MOLLY DRAGS YOU BACK', 58, 1);
  drawTextC(ctx, MAPS[G.map].dungeon ? 'TO THE ENTRANCE.' : 'TO THE VAN.', 68, 1);
  const o = ['CONTINUE', 'QUIT TO TITLE'];
  o.forEach((s, i) => { drawTextC(ctx, s, 92 + i * 12, 0); if (i === G.gameOverSel && (G.frame >> 4) % 2) drawText(ctx, '>', ((W - textW(s)) >> 1) - 9, 92 + i * 12, 0); });
}
function updateGameOver() {
  if (pressed('up') || pressed('down')) { G.gameOverSel ^= 1; AUDIO.sfx('select'); }
  if (pressed('a') || pressed('start')) {
    STATE.hp = STATE.maxHp; if (STATE.book) STATE.potion = 1;
    G.msg = null; G.choice = null; G.msgQueue = []; G.timers = []; G.menu = null;
    if (G.gameOverSel === 1) { saveGame(); G.mode = 'title'; G.hasSave = true; G.titleSel = 0; AUDIO.play('title'); return; }
    restoreCuts();
    if (DUNGEONS[G.map]) { const e = DUNGEONS[G.map].entry; G.rx = e[0]; G.ry = e[1]; G.player = makePlayer(e[2], e[3]); G.player.dir = 'up'; }
    else { const v = worldOf(G.map).van; G.map = v[0]; G.rx = v[1]; G.ry = v[2]; G.player = makePlayer(v[3], v[4]); }
    G.mode = 'play'; spawnRoom();
  }
}
function drawComplete() {
  rect(ctx, 0, 0, W, H, 0);
  boxAt(4, 4, W - 8, H - 8);
  const cw = WORLDS[(G.completeWorld || 1) - 1], nw = WORLDS[cw.n];
  drawTextC(ctx, 'WORLD ' + cw.n + ' COMPLETE!', 14, 3);
  drawTextC(ctx, cw.name, 26, 2);
  const s = STATE, mins = Math.floor(s.playFrames / 3600);
  const lines = ['HEARTS: ' + s.maxHp / 2, 'HEART SHELLS: ' + s.shellPieces, 'PHOTOS: ' + s.photos.length + '/' + PHOTOS.length,
    'STARTER FED: ' + ((G.completeWorld > 1 ? s['starterFed' + G.completeWorld] : s.starterFed) ? 'YES!' : 'NOT YET'), 'TIME: ' + mins + ' MIN'];
  lines.forEach((l, i) => drawText(ctx, l, 22, 42 + i * 10));
  drawTextC(ctx, 'NEXT: ' + (nw ? nw.name : '???'), 100, 3);
  drawTextC(ctx, nw ? 'ALL ABOARD THE VAN!' : '(COMING SOON)', 110, 2);
  if (G.completeT > 60 && (G.frame >> 4) % 2) drawTextC(ctx, 'PRESS A', 124, 3);
  spr(ctx, 'molly_d', 16, 104); spr(ctx, 'jon_d', 128, 104);
}
function updateComplete() {
  G.completeT++;
  if (G.completeT > 60 && (pressed('a') || pressed('start'))) {
    const cw = WORLDS[(G.completeWorld || 1) - 1], nw = WORLDS[cw.n];
    STATE.hp = STATE.maxHp;
    if (nw && nw.arrive) { nw.arrive(); return; }
    const v = cw.van; G.map = v[0]; G.rx = v[1]; G.ry = v[2]; G.player = makePlayer(v[3], v[4]);
    G.mode = 'play'; spawnRoom(); saveGame();
    say(['Back at the van. Keep exploring ' + cw.name + ': find any missing heart shells and photos!']);
  }
}

// ----- main loop -----
function frame() {
  runtimePal();
  pollInput();
  G.frame++;
  if (G.shake > 0) G.shake--;
  switch (G.mode) {
    case 'title': updateTitle(); drawTitle(); break;
    case 'cut': updateCut(); if (G.mode === 'cut') { drawCut(); drawMsg(); } break;
    case 'fade': {
      G.fade += G.fadeDir * 0.08;
      if (G.fade >= 1) { G.fade = 1; G.fadeDir = -1; if (G.fadeCb) { G.fadeCb(); G.fadeCb = null; } }
      if (G.fade <= 0 && G.fadeDir < 0) { G.fade = 0; G.mode = 'play'; if (G.afterFade) { const f = G.afterFade; G.afterFade = null; f(); } }
      drawWorld(); drawHUD();
      ctx.globalAlpha = Math.min(1, G.fade); rect(ctx, 0, 0, W, PLAY_H, 3); ctx.globalAlpha = 1;
      break;
    }
    case 'play':
      updatePlay();
      if (G.mode === 'play' || G.mode === 'fade') {
        if (G.menu) drawMenu();
        else { drawWorld(); drawHUD(); drawToast(); drawMsg(); }
        if (G.flash > 0) { G.flash--; if (G.flash % 4 < 2) { ctx.globalAlpha = 0.6; rect(ctx, 0, 0, W, PLAY_H, 0); ctx.globalAlpha = 1; } }
      }
      break;
    case 'gameover': updateGameOver(); drawGameOver(); break;
    case 'complete': updateComplete(); drawComplete(); break;
    case 'mini': updateMini(); if (G.mode === 'mini') drawMini(); else { drawWorld(); drawHUD(); drawMsg(); } break;
  }
  if (G.mode === 'cut' || G.mode === 'title') drawToast();
}
let last = performance.now(), acc = 0;
function loop(now) {
  acc += Math.min(100, now - last); last = now;
  const step = 1000 / 60;
  let n = 0;
  while (acc >= step && n < 4) { frame(); acc -= step; n++; }
  requestAnimationFrame(loop);
}
function boot() {
  setupTouch();
  addEventListener('keydown', e => { if (e.code === 'KeyC' && !e.repeat) cycleStyle(); });
  const sv = loadGame(); G.hasSave = !!sv; G.saveWorld = sv ? sv.world || 1 : 1;
  STATE = newState(); buildTiles();
  AUDIO.play('title');
  requestAnimationFrame(loop);
  window.__G = G;
}
