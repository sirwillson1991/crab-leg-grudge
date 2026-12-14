// ===== UI: messages, choices, toasts, menus, cutscenes =====
gridSprite('chest', ['................', '................', '..333333333333..', '.32222222222223.', '.32333333333323.', '.32311111111323.', '.33333300333333.', '.32222200222223.', '.32222233222223.', '.32222222222223.', '.32333333333323.', '.32222222222223.', '.33333333333333.', '................', '................', '................']);
gridSprite('chest_o', ['................', '..333333333333..', '.30000000000003.', '.33333333333333.', '.32111111111123.', '.31333333333313.', '.33333333333333.', '.32222222222223.', '.32222222222223.', '.32222222222223.', '.32333333333323.', '.32222222222223.', '.33333333333333.', '................', '................', '................']);
procSprite('blanket', 48, 20, g => { for (let y = 0; y < 20; y++) for (let x = 0; x < 48; x++) { g.fillStyle = PAL[(x === 0 || y === 0 || x === 47 || y === 19) ? 3 : (((x >> 2) + (y >> 2)) % 2 ? 0 : 2)]; g.fillRect(x, y, 1, 1); } });

G.timers = []; G.msgQueue = [];
function later(n, fn) { G.timers.push({ t: n, fn }); }
function say(pages, cb) {
  if (G.msg || G.choice) { G.msgQueue.push([pages, cb]); return; }
  const lines = [];
  const chunks = [];
  for (const p of pages) {
    const ls = wrap(p, 24);
    for (let i = 0; i < ls.length; i += 4) chunks.push(ls.slice(i, i + 4));
  }
  G.msg = { chunks, page: 0, chars: 0, cb };
  void lines;
}
function choose(title, opts, cb) { G.choice = { title, opts, sel: 0, cb, t: 0 }; }
function toast(text) { G.toast = { text, t: 160 }; }
function banner(text) { G.banner = { text, t: 80 }; }
function msgActive() { return !!(G.msg || G.choice); }

function updateMsg() {
  if (G.choice) {
    const c = G.choice; c.t++;
    if (pressed('up')) { c.sel = (c.sel + c.opts.length - 1) % c.opts.length; AUDIO.sfx('select'); }
    if (pressed('down')) { c.sel = (c.sel + 1) % c.opts.length; AUDIO.sfx('select'); }
    if (c.t > 6 && pressed('a')) { G.choice = null; AUDIO.sfx('select'); c.cb(c.sel); flushQueue(); }
    else if (c.t > 6 && pressed('b')) { G.choice = null; c.cb(c.opts.length - 1); flushQueue(); }
    return;
  }
  const m = G.msg; if (!m) return;
  const total = m.chunks[m.page].join('\n').length;
  if (m.chars < total) {
    m.chars += KEYS.a || KEYS.b ? 3 : 1;
    if (G.frame % 3 === 0) AUDIO.sfx('text');
    if ((pressed('a') || pressed('b')) && m.chars > 2) m.chars = total;
  } else if (pressed('a') || pressed('b')) {
    m.page++; m.chars = 0;
    if (m.page >= m.chunks.length) { G.msg = null; G.holdItem = null; if (m.cb) m.cb(); flushQueue(); }
  }
}
function flushQueue() { if (!G.msg && !G.choice && G.msgQueue.length) { const [p, cb] = G.msgQueue.shift(); say(p, cb); } }

function boxAt(x, y, w, h) { rect(ctx, x, y, w, h, 3); rect(ctx, x + 1, y + 1, w - 2, h - 2, 0); rect(ctx, x + 2, y + 2, w - 4, h - 4, 3); rect(ctx, x + 3, y + 3, w - 6, h - 6, 0); }
function drawMsg() {
  const top = G.player && G.player.y > 70 && G.mode === 'play';
  if (G.msg) {
    const m = G.msg, y = top ? 2 : 82;
    boxAt(2, y, 156, 44);
    let left = m.chars;
    m.chunks[m.page].forEach((ln, i) => {
      const s = ln.slice(0, Math.max(0, left)); left -= ln.length + 1;
      drawText(ctx, s, 8, y + 5 + i * 9);
    });
    const total = m.chunks[m.page].join('\n').length;
    if (m.chars >= total && (G.frame >> 4) % 2) { rect(ctx, 148, y + 37, 5, 2, 3); rect(ctx, 149, y + 39, 3, 1, 3); rect(ctx, 150, y + 40, 1, 1, 3); }
  }
  if (G.choice) {
    const c = G.choice, h = 16 + c.opts.length * 10, y = top ? 2 : PLAY_H - h - 2;
    boxAt(2, y, 156, h);
    drawText(ctx, c.title, 8, y + 5, 2);
    c.opts.forEach((o, i) => {
      drawText(ctx, o, 18, y + 15 + i * 10);
      if (i === c.sel) drawText(ctx, '>', 9 + ((G.frame >> 3) % 2), y + 15 + i * 10);
    });
  }
}
function drawToast() {
  if (G.toast) {
    const t = G.toast; t.t--;
    const ls = wrap(t.text, 24), h = ls.length * 9 + 7, y = G.banner ? 20 : 4;
    if (!(t.t < 30 && (t.t >> 2) % 2)) { boxAt(2, y, 156, h + 4); ls.forEach((l, i) => drawTextC(ctx, l, y + 6 + i * 9)); }
    if (t.t <= 0) G.toast = null;
  }
  if (G.banner && !G.msg) {
    const b = G.banner; b.t--;
    const w = textW(b.text) + 12, x = (W - w) >> 1;
    rect(ctx, x, 4, w, 13, 3); drawText(ctx, b.text, x + 6, 7, 0);
    if (b.t <= 0) G.banner = null;
  }
}

// ----- HUD -----
function drawHUD() {
  const y = PLAY_H;
  rect(ctx, 0, y, W, 16, 0); rect(ctx, 0, y, W, 1, 3);
  // B / A slots
  drawText(ctx, 'B', 2, y + 5);
  rect(ctx, 9, y + 2, 13, 13, 3); rect(ctx, 10, y + 3, 11, 11, 0);
  if (STATE.items.disc) spr(ctx, 'i_disc', 12, y + 5);
  drawText(ctx, 'A', 25, y + 5);
  rect(ctx, 32, y + 2, 13, 13, 3); rect(ctx, 33, y + 3, 11, 11, 0);
  spr(ctx, 'i_sword', 35, y + 5);
  // money and keys
  spr(ctx, 'i_dollar', 49, y + 1);
  drawText(ctx, String(STATE.dollars).padStart(3, '0'), 58, y + 1);
  if (MAPS[G.map].dungeon) { const kn = G.map === 'lh' ? STATE.keys : dKeys(G.map); spr(ctx, 'i_key', 49, y + 8); drawText(ctx, 'X' + kn, 58, y + 8); if (hasBigKey(G.map)) spr(ctx, 'i_bigkey', 72, y + 8); }
  else { spr(ctx, STATE.hero === 'molly' ? 'i_book' : 'i_sword', 49, y + 8); drawText(ctx, STATE.hero === 'molly' ? 'MOLLY' : 'JON', 58, y + 8, 2); }
  // hearts
  const hearts = STATE.maxHp / 2;
  for (let i = 0; i < hearts; i++) {
    const hx = 92 + (i % 8) * 8, hy = y + 1 + Math.floor(i / 8) * 7;
    const v = STATE.hp - i * 2;
    spr(ctx, v >= 2 ? 'i_heartF' : v === 1 ? 'i_heartH' : 'i_heartE', hx, hy);
  }
  if (STATE.potion) spr(ctx, 'i_potion', 151, y + 8);
}

// ----- pause menu -----
function menuEntries() {
  const e = [];
  STATE.baked.forEach((b, i) => e.push({ label: 'EAT ' + b.toUpperCase() + ' (+' + (b === 'cookie' ? 2 : 4) + '@)', act: () => {
    STATE.baked.splice(i, 1); heal(b === 'cookie' ? 4 : 8); AUDIO.sfx('heal'); G.menu = null;
    say([STATE.hero === 'molly' ? 'MOLLY: Mmm. Still warm.' : 'JONATHAN: Crumb structure: excellent. Hearts: restored.']);
  } }));
  e.push({ label: 'PHOTOS (' + STATE.photos.length + '/' + PHOTOS.length + ')', act: () => {
    G.menu = null;
    if (!STATE.photos.length) return say(['No photos yet. There are 3 hidden somewhere in Sunny Shore!']);
    say(STATE.photos.slice().sort().map(i => PHOTOS[i][0] + '\n' + PHOTOS[i][1]));
  } });
  e.push({ label: AUDIO.muted ? 'SOUND: OFF' : 'SOUND: ON', act: () => { AUDIO.toggleMute(); } });
  e.push({ label: 'CONTROLS', act: () => { G.menu = null; say(['MOVE: ARROWS/WASD or D-PAD\nA: SWORD & TALK (Z/SPACE)\nB: ITEM (X)\nSTART: MENU (ENTER)', 'SELECT (SHIFT): SWAP MOLLY & JONATHAN\nM: MUTE\nShield blocks shots from the front automatically.']); } });
  e.push({ label: 'BACK', act: () => { G.menu = null; } });
  return e;
}
function updateMenu() {
  const m = G.menu, ent = menuEntries();
  if (pressed('up')) { m.sel = (m.sel + ent.length - 1) % ent.length; AUDIO.sfx('select'); }
  if (pressed('down')) { m.sel = (m.sel + 1) % ent.length; AUDIO.sfx('select'); }
  m.sel = Math.min(m.sel, ent.length - 1);
  if (pressed('a')) { AUDIO.sfx('select'); ent[m.sel].act(); }
  else if (pressed('start') || pressed('b')) G.menu = null;
}
function drawMenu() {
  rect(ctx, 0, 0, W, H, 0);
  boxAt(0, 0, W, H);
  drawTextC(ctx, MAPS[G.map].name, 6, 2);
  const s = STATE;
  // items row
  const items = [['i_sword', 'SWORD'], ['i_shell', 'SHIELD']];
  if (s.items.disc) items.push(['i_disc', 'DISC']);
  if (s.flags.clapper) items.push(['i_clapper', 'BELL']);
  if (s.book) items.push(['i_book', 'BOOK 1']);
  if (s.potion) items.push(['i_potion', 'POTION']);
  items.forEach(([sp], i) => { const x = 8 + i * 24; rect(ctx, x, 16, 14, 14, 3); rect(ctx, x + 1, 17, 12, 12, 0); spr(ctx, sp, x + 3, 19); });
  drawText(ctx, 'FLOUR ' + s.flour + '  BERRY ' + s.berries + '  $' + s.dollars, 8, 34);
  drawText(ctx, 'SHELLS ' + (s.shellPieces % 4) + '/4  FED STARTER: ' + (s.starterFed ? 'Y' : 'N'), 8, 44);
  drawText(ctx, 'BAKED: ' + (s.baked.length ? s.baked.map(b => b === 'cookie' ? 'COOKIE' : 'MUFFIN').join(',').slice(0, 17) : 'NONE'), 8, 54);
  rect(ctx, 6, 64, W - 12, 1, 3);
  const ent = menuEntries();
  ent.forEach((e, i) => {
    drawText(ctx, e.label, 18, 70 + i * 10);
    if (i === G.menu.sel) drawText(ctx, '>', 9 + ((G.frame >> 3) % 2), 70 + i * 10);
  });
}

// ----- cutscenes -----
function startCut(def) {
  G.cut = Object.assign({ i: 0, w: 0, actors: {}, flashT: 0 }, def);
  for (const k in G.cut.actors) G.cut.actors[k] = Object.assign({ flip: false, hidden: false }, G.cut.actors[k]);
  G.mode = 'cut';
}
function updateCut() {
  const c = G.cut;
  for (const k in c.actors) { const a = c.actors[k]; if (a.follow) { const f = c.actors[a.follow]; a.x = f.x + a.ox; a.y = f.y + a.oy; } }
  if (G.msg || G.choice) { updateMsg(); return; }
  while (c.i < c.steps.length) {
    const s = c.steps[c.i];
    if (s.say) {
      if (!s._st) { s._st = 1; say(s.say, () => { s._done = 1; }); return; }
      if (!s._done) return;
    } else if (s.wait) {
      if ((s._w = (s._w || 0) + 1) < s.wait) return;
    } else if (s.move) {
      const a = c.actors[s.move], dx = s.x - a.x, dy = s.y - a.y, d = Math.hypot(dx, dy), sp = s.spd || 1;
      a.walking = true;
      if (d > sp) { a.x += dx / d * sp; a.y += dy / d * sp; if (dx) a.flip = dx < 0; return; }
      a.x = s.x; a.y = s.y; a.walking = false;
    } else if (s.run) s.run(c);
    c.i++;
  }
  // done
  const end = c.onEnd; G.cut = null; if (end) end();
}
function drawCut() {
  const c = G.cut;
  if (c.bg) c.bg(); else drawRoom(c.map, c.rx, c.ry, 0, 0);
  const acts = Object.values(c.actors).filter(a => !a.hidden).sort((a, b) => (a.z || 0) - (b.z || 0) || a.y - b.y);
  for (const a of acts) {
    let name = a.spr, flip = a.flip;
    if (a.walking && (G.frame >> 3) % 2) { if (name.endsWith('_d') || name.endsWith('_u') || ['pincher', 'chris', 'olivia', 'villager'].includes(name)) flip = !flip; }
    spr(ctx, name, a.x + (a.shake ? ((G.frame >> 1) % 2) * 2 - 1 : 0), a.y, flip);
  }
  if (c.fg) c.fg();
  if (c.flashT > 0) { c.flashT--; rect(ctx, 0, 0, W, PLAY_H, 0); }
  rect(ctx, 0, PLAY_H, W, 16, 3);
  if (c.caption) drawTextC(ctx, c.caption, PLAY_H + 5, 0);
}

function openingCut() {
  AUDIO.play('village');
  startCut({
    map: 'ow', rx: 1, ry: 2, caption: 'SUNNY SHORE',
    actors: {
      blanket: { spr: 'blanket', x: 46, y: 30, z: -1 },
      molly: { spr: 'molly_d', x: 40, y: 22 }, jon: { spr: 'jon_d', x: 56, y: 22 },
      chris: { spr: 'chris', x: 80, y: 22 }, olivia: { spr: 'olivia', x: 96, y: 22 },
      crab: { spr: 'snapsworth', x: 64, y: 140 },
    },
    steps: [
      { wait: 40 },
      { say: ['A perfect beach day. The kids are off building sandcastles by the boardwalk...'] },
      { say: ['OLIVIA: Is this lemonade organic? It tastes organic.', 'CHRIS: Everybody squeeze in! SELFIE!'] },
      { run: c => { c.actors.chris.spr = 'chris_selfie'; c.flashT = 4; AUDIO.sfx('coin'); } },
      { wait: 30 },
      { say: ['CHRIS: Perfect. Nobody blinked. Except everybody.', 'JONATHAN: Pass the crab legs, please.'] },
      { run: c => { c.actors.chris.spr = 'chris'; AUDIO.play(''); AUDIO.sfx('boom'); G.shake = 50; } },
      { wait: 50 },
      { say: ['...!?'] },
      { run: () => AUDIO.play('boss') },
      { move: 'crab', x: 64, y: 62, spd: 0.6 },
      { say: ['???: WHO DARES picnic on MY beach?', '???: ...YOU. The CRAB-LEG EATER!', 'LORD SNAPSWORTH: I am LORD SNAPSWORTH, King of the Crabs! You ate my cousin GARY!',
        'JONATHAN: In my defense... Gary was delicious.', 'MOLLY: JONATHAN!', 'LORD SNAPSWORTH: For this insult, I shall take your SHINIEST friends!'] },
      { move: 'crab', x: 84, y: 34, spd: 1.2 },
      { run: c => { const a = c.actors; a.chris.follow = 'crab'; a.chris.ox = -4; a.chris.oy = -8; a.olivia.follow = 'crab'; a.olivia.ox = 16; a.olivia.oy = -8; AUDIO.sfx('snip'); G.shake = 10; } },
      { wait: 20 },
      { say: ['CHRIS: Whoa! Olivia, is that a ruddy turnstone?!', 'OLIVIA: My SOURDOUGH STARTER is in the van! Who\'s going to feed it?!', 'LORD SNAPSWORTH: MWA HA HA! To the OLD LIGHTHOUSE!'] },
      { move: 'crab', x: -60, y: 40, spd: 1.6 },
      { run: c => { AUDIO.play('cutscene'); c.actors.molly.spr = 'molly_r'; c.actors.jon.spr = 'jon_r'; c.actors.jon.flip = true; } },
      { wait: 30 },
      { say: ['MOLLY: ...This is all your fault.', 'JONATHAN: It is, statistically, mostly my fault.',
        'MOLLY: The boys were playing by the boardwalk. Let\'s find them, then get our friends back.',
        'JONATHAN: Agreed. I\'ll ride in the magic bag. Tap me in when you need an engineer.'] },
      { run: c => { poofAt(c.actors.jon.x, c.actors.jon.y); c.actors.jon.hidden = true; AUDIO.sfx('swap'); } },
      { wait: 30 },
    ],
    onEnd: () => {
      G.mode = 'play';
      G.map = 'ow'; G.rx = 1; G.ry = 2; G.player = makePlayer(40, 22); G.player.dir = 'down';
      spawnRoom();
      say(['You have a driftwood SWORD and a boogie board SHIELD. Your shield blocks shots from the front.',
        'Press SELECT (SHIFT) anytime to swap Molly and Jonathan. Press START (ENTER) for the menu.',
        'Find the boys near the BOARDWALK, north of here. Then chase that crab!']);
      saveGame();
    },
  });
}

function gotBook() {
  STATE.book = true; STATE.potion = 1; STATE.maxHp += 2; STATE.hp = STATE.maxHp;
  say(['You got BOOK #1: THE POTIONS BOOK! And your hearts grow by one!',
    STATE.hero === 'molly' ? 'MOLLY: Oh, I\'ve read this one four times. The good part is chapter nine.' : 'JONATHAN: Chapter three is just chemistry with extra steps. I love it.',
    'It teaches POTION BREWING. You now carry a FIZZY POTION (shown by your hearts).',
    'If your hearts run out, it revives you with full hearts! Rest at the van to brew a new one.',
    'On the lamp room wall hangs an old sea chart. A giant SANDCASTLE is marked down the coast...'], () => later(30, cutawayW1));
}
function cutawayW1() {
  AUDIO.play('cutscene');
  startCut({
    bg: () => {
      rect(ctx, 0, 0, W, PLAY_H, 1);
      for (let y = 0; y < PLAY_H; y += 16) for (let x = 0; x < W; x += 16) blit(tileCanvas('.', 0), x, y, 16, 16);
      rect(ctx, 30, 30, 100, 42, 1);
    },
    fg: () => {
      rect(ctx, 30, 12, 100, 4, 3);
      for (let x = 32; x <= 128; x += 12) { rect(ctx, x, 12, 4, 60, 3); rect(ctx, x + 1, 13, 1, 58, 2); }
      rect(ctx, 30, 70, 100, 4, 3);
    },
    caption: 'MEANWHILE...',
    actors: { chris: { spr: 'chris', x: 56, y: 40 }, olivia: { spr: 'olivia', x: 84, y: 40 }, guard: { spr: 'pincher', x: 70, y: 84 } },
    steps: [
      { wait: 30 },
      { say: ['Meanwhile, in Lord Snapsworth\'s driftwood cage...'] },
      { say: ['CHRIS: Hey buddy! Selfie? Big smile. Bigger. ...Do crabs smile?'] },
      { run: c => { c.actors.chris.spr = 'chris_selfie'; c.flashT = 4; AUDIO.sfx('coin'); } },
      { wait: 20 },
      { say: ['PINCHER: I... do not know how to pose.', 'OLIVIA: Excuse me. Is this seaweed ORGANIC? And is the water filtered?', 'PINCHER: It\'s... sea water?', 'OLIVIA: I KNEW it.'] },
      { run: () => { G.shake = 20; AUDIO.sfx('boom'); } },
      { say: ['LORD SNAPSWORTH (far off): The Bucket Brute has FALLEN?! To SANDHAVEN! Move the prisoners!', 'CHRIS: Ooh, road trip. Is that a sandpiper?'] },
    ],
    onEnd: () => {
      STATE.flags.w1done = true; saveGame();
      G.completeWorld = 1; G.mode = 'complete'; G.completeT = 0; AUDIO.play('title'); AUDIO.sfx('fanfare');
    },
  });
}
