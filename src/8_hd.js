// ===== REMASTERED STYLE: smooth 4x renderer, ambience, landscape touch layout, secret unlock =====
const HDS = 4;
let HD = false;
const HDFONT = '700 8px ui-rounded, "SF Pro Rounded", Nunito, "Trebuchet MS", "Segoe UI", system-ui, sans-serif';
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
function hdUnlocked() { return true; } // Remastered is the standard look now
function retroUnlocked() { return lsGet('delp_retro_unlocked') === '1'; } // the paperclip secret unlocks the old handheld looks

// --- pixel-art smoothing: Scale2x (EPX) three times, then downsample to 4x for soft, anti-aliased edges ---
function epx(src) {
  const w = src.width, h = src.height;
  const sd = src.getContext('2d').getImageData(0, 0, w, h).data;
  const out = mkCanvas(w * 2, h * 2), og = out.getContext('2d'), od = og.createImageData(w * 2, h * 2), o = od.data;
  const key = new Int32Array(w * h);
  for (let i = 0; i < w * h; i++) key[i] = sd[i * 4 + 3] < 128 ? 0 : ((sd[i * 4] << 16) | (sd[i * 4 + 1] << 8) | sd[i * 4 + 2]) + 1;
  const px = (x, y) => key[Math.max(0, Math.min(h - 1, y)) * w + Math.max(0, Math.min(w - 1, x))];
  const put = (x, y, k) => { const i = (y * w * 2 + x) * 4; if (!k) { o[i + 3] = 0; return; } k -= 1; o[i] = (k >> 16) & 255; o[i + 1] = (k >> 8) & 255; o[i + 2] = k & 255; o[i + 3] = 255; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const P = px(x, y), A = px(x, y - 1), B = px(x + 1, y), C = px(x - 1, y), D = px(x, y + 1);
    let e1 = P, e2 = P, e3 = P, e4 = P;
    if (C === A && C !== D && A !== B) e1 = A;
    if (A === B && A !== C && B !== D) e2 = B;
    if (D === C && D !== B && C !== A) e3 = C;
    if (B === D && B !== A && D !== C) e4 = D;
    put(2 * x, 2 * y, e1); put(2 * x + 1, 2 * y, e2); put(2 * x, 2 * y + 1, e3); put(2 * x + 1, 2 * y + 1, e4);
  }
  og.putImageData(od, 0, 0);
  return out;
}
const HDCACHE = new WeakMap();
function hdOf(img) {
  let c = HDCACHE.get(img);
  if (c) return c;
  try {
    const e8 = epx(epx(epx(img)));
    c = mkCanvas(img.width * HDS, img.height * HDS);
    const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(e8, 0, 0, c.width, c.height);
  } catch (e) { c = img; }
  HDCACHE.set(img, c);
  return c;
}
const _blit = blit;
blit = function (img, x, y, w, h) {
  if (!HD) return _blit(img, x, y, w, h);
  ctx.drawImage(hdOf(img), x, y, w || img.width, h || img.height);
};
const _spr = spr;
spr = function (c, name, x, y, flip) {
  if (!HD || c !== ctx) return _spr(c, name, x, y, flip);
  const s = SPR[flip ? name + '_f' : name];
  if (s) c.drawImage(hdOf(s), Math.round(x * 4) / 4, Math.round(y * 4) / 4, s.width, s.height);
};

// --- smooth font, mixed case ---
const _drawText = drawText, _textW = textW;
drawText = function (c, str, x, y, col = 3) {
  if (!HD || c !== ctx) return _drawText(c, str, x, y, col);
  c.fillStyle = PAL[col]; c.font = HDFONT; c.textBaseline = 'top';
  c.fillText(String(str), x, y - 0.5);
};
textW = function (s) { if (!HD) return _textW(s); ctx.font = HDFONT; return ctx.measureText(String(s)).width; };
function wrapPx(str, maxw) {
  ctx.font = HDFONT;
  const out = [];
  for (const para of String(str).split('\n')) {
    let line = '';
    for (const w of para.split(' ')) {
      const t = line ? line + ' ' + w : w;
      if (!line || ctx.measureText(t).width <= maxw) line = t; else { out.push(line); line = w; }
    }
    out.push(line);
  }
  return out;
}
const _say = say;
say = function (pages, cb) {
  if (!HD) return _say(pages, cb);
  if (G.msg || G.choice) { G.msgQueue.push([pages, cb]); return; }
  const chunks = [];
  for (const p of pages) { const ls = wrapPx(p, 144); for (let i = 0; i < ls.length; i += 4) chunks.push(ls.slice(i, i + 4)); }
  G.msg = { chunks, page: 0, chars: 0, cb };
};
const _wrap = wrap;
wrap = function (str, maxc) { return HD ? wrapPx(str, maxc * 6) : _wrap(str, maxc); };

// --- rounded boxes ---
const _boxAt = boxAt;
boxAt = function (x, y, w, h) {
  if (!HD) return _boxAt(x, y, w, h);
  ctx.save();
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x + 1, y + 1, w - 2, h - 2, 4); else ctx.rect(x + 1, y + 1, w - 2, h - 2);
  ctx.fillStyle = PAL[0]; ctx.globalAlpha = 0.95; ctx.fill(); ctx.globalAlpha = 1;
  ctx.lineWidth = 1.4; ctx.strokeStyle = PAL[3]; ctx.stroke();
  ctx.restore();
};

// --- ambience: shadows, waves, clouds, light ---
function softShadow(cx, cy, rx, ry, a) {
  ctx.save(); ctx.fillStyle = 'rgba(20,20,40,' + (a || 0.2) + ')';
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
const _drawEntHD = drawEnt;
drawEnt = function (e) {
  if (HD && !e.hidden) {
    if (e.kind === 'enemy' && e.type !== 'gull' && e.type !== 'brute') softShadow(e.x + (e.w || 14) / 2, e.y + (e.h || 14) - 0.5, (e.w || 14) * 0.45, 2.2);
    else if (e.kind === 'enemy' && e.type === 'brute') softShadow(e.x + 16, e.y + 31, 14, 3.5);
    else if (e.kind === 'npc' && !e.small) softShadow(e.x + 8, e.y + 15.5, 6, 2);
    else if (e.kind === 'chest' || e.kind === 'block' || e.kind === 'torch') softShadow(e.x + 8, e.y + 14.5, 7, 2);
    else if (e.kind === 'pickup') softShadow(e.x + 4, e.y + 8.5, 3, 1.2, 0.15);
  }
  return _drawEntHD(e);
};
const _drawPlayerHD = drawPlayer;
drawPlayer = function (ox = 0, oy = 0) {
  const p = G.player;
  if (HD && p && !p.hidden) softShadow(p.x + 8 + ox, p.y + 15.5 + oy, 6, 2.2);
  return _drawPlayerHD(ox, oy);
};
const _drawRoomHD = drawRoom;
drawRoom = function (map, rx, ry, ox, oy) {
  _drawRoomHD(map, rx, ry, ox, oy);
  if (!HD) return;
  const t = G.tiles[map], bx = rx * RW, by = ry * RH, fr = G.frame;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 0.6; ctx.lineCap = 'round';
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
    const ch = t[by + y][bx + x];
    const water = ch === 'W' || ch === 'y' || (ch === 'w' && !STATE.lowTide);
    if (!water) continue;
    const X = ox + x * TS, Y = oy + y * TS, gx = (bx + x) * 16, gy = (by + y) * 16;
    for (const row of [4, 11]) {
      ctx.beginPath();
      for (let i = 0; i <= 16; i += 2) {
        const yy = Y + row + Math.sin((gx + i) / 5 + fr / 18 + gy) * 1.1;
        if (i === 0) ctx.moveTo(X + i, yy); else ctx.lineTo(X + i, yy);
      }
      ctx.globalAlpha = 0.5 + 0.5 * Math.sin(fr / 30 + gx / 40 + row);
      ctx.stroke();
    }
  }
  ctx.restore();
};
const _drawWorldHD = drawWorld;
drawWorld = function () {
  _drawWorldHD();
  if (!HD) return;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, PLAY_H); ctx.clip();
  if (!MAPS[G.map].dungeon) {
    // drifting cloud shadows
    for (let i = 0; i < 3; i++) {
      const cx = ((G.frame * (0.12 + i * 0.03) + i * 110) % 300) - 70, cy = 20 + i * 42 + Math.sin(G.frame / 200 + i) * 6;
      const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 34);
      g.addColorStop(0, 'rgba(30,40,80,0.13)'); g.addColorStop(1, 'rgba(30,40,80,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, 40, 20, 0, 0, Math.PI * 2); ctx.fill();
    }
    // warm sunlight from the top left
    const s = ctx.createLinearGradient(0, 0, W, PLAY_H);
    s.addColorStop(0, 'rgba(255,240,200,0.14)'); s.addColorStop(0.6, 'rgba(255,240,200,0)'); s.addColorStop(1, 'rgba(20,30,80,0.10)');
    ctx.fillStyle = s; ctx.fillRect(0, 0, W, PLAY_H);
  } else {
    // dungeon: lantern-light vignette around the hero
    const p = G.player, g = ctx.createRadialGradient(p.x + 8, p.y + 8, 20, p.x + 8, p.y + 8, 130);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,10,30,0.42)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, PLAY_H);
  }
  ctx.restore();
};

// --- canvas resolution & page layout ---
function applyHD() {
  cv.width = HD ? W * HDS : W; cv.height = HD ? H * HDS : H;
  ctx.setTransform(HD ? HDS : 1, 0, 0, HD ? HDS : 1, 0, 0);
  ctx.imageSmoothingEnabled = HD; if (HD) ctx.imageSmoothingQuality = 'high';
  document.documentElement.classList.toggle('hd', HD);
  if (window.__fit) window.__fit();
}
function styleName() { return HD ? 'REMASTERED' : COLOR_MODE ? 'COLOR' : 'CLASSIC'; }
function setStyle(st) {
  if (st !== 'remastered' && !retroUnlocked()) st = 'remastered';
  HD = st === 'remastered';
  setColorMode(st !== 'classic');
  lsSet('delp_style', st);
  applyHD();
}
function cycleStyle() {
  if (!retroUnlocked()) { toast('RUMOR HAS IT A BROKEN ARCADE CABINET HIDES A SECRET RETRO LOOK...'); return; }
  const order = ['remastered', 'color', 'classic'];
  const cur = HD ? 'remastered' : COLOR_MODE ? 'color' : 'classic';
  setStyle(order[(order.indexOf(cur) + 1) % order.length]);
  toast('STYLE: ' + styleName());
}
// restore saved style at load
(function () {
  const st = lsGet('delp_style');
  const pick = retroUnlocked() && (st === 'classic' || st === 'color') ? st : 'remastered';
  HD = pick === 'remastered';
  const wantColor = pick !== 'classic';
  if (COLOR_MODE !== wantColor) { COLOR_MODE = wantColor; rebuildSprites(); }
  applyHD();
})();
// pause while a phone is upright in remastered mode
function rotatePause() { const r = document.documentElement; return HD && r.classList.contains('touch') && r.classList.contains('portrait'); }
const _frameHD = frame;
frame = function () { if (rotatePause()) return; _frameHD(); };

// --- secret unlock: Jonathan fixes the arcade's broken cabinet with a paperclip ---
gridSprite('i_clip', ['..3333..', '.3....3.', '.3.33.3.', '.3.3..3.', '.3.3..3.', '.3.3..3.', '.3.333..', '.3......']);
SPRITE_PAL.i_clip = P.grey;
const _talkArcade = TALK.arcade;
TALK.arcade = (s, n) => {
  if (s.items.paperclip && !retroUnlocked()) return s.hero === 'jon'
    ? ['KID: Whoa, is that a PAPERCLIP? The old cabinet in the back has been broken FOREVER.', 'JONATHAN: Paperclip in. Bend it here. Bridge the fuse. Tell no one I did this.', 'KID: It\'s turning on! The screen says... "DELP BOY CLASSIC"?!']
    : ['KID: Is that a paperclip? The old cabinet in the back has been broken forever.', 'MOLLY: Jonathan says he can fix anything with one of these. Let me get him out of the bag. (Press SELECT to swap.)'];
  return _talkArcade(s, n);
};
const _afterTalkHD = afterTalk;
afterTalk = function (id) {
  if (id === 'arcade' && STATE.items.paperclip && !retroUnlocked()) {
    if (STATE.hero !== 'jon') return;
    lsSet('delp_retro_unlocked', '1'); STATE.flags.hdFixed = true; STATE.items.paperclip = false;
    AUDIO.sfx('secret'); G.flash = 40; G.shake = 30;
    later(30, () => { AUDIO.sfx('fanfare'); setStyle('classic');
      say(['The cabinet hums. A wave of pixels rolls out over the boardwalk...', 'Everything turns... green? And very, very square?',
        'SECRET RETRO LOOKS UNLOCKED! The old handheld look (CLASSIC) and its COLOR edition.', 'Switch between REMASTERED, COLOR and CLASSIC anytime from the MENU or the title screen (or the C key).']); });
    return;
  }
  return _afterTalkHD(id);
};
