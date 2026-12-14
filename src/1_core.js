// ===== CORE: palette, canvas, font, sprites, input, audio =====
'use strict';
const PAL = ['#e0f8d0', '#88c070', '#346856', '#081820'];
const GREEN = PAL.slice();
const UIPAL = ['#f8f8f0', '#f0c860', '#5878b8', '#181830'];
let COLOR_MODE = (() => { try { return localStorage.getItem('delp_color') === '1'; } catch (e) { return false; } })();
function usePal(p) { for (let i = 0; i < 4; i++) PAL[i] = p[i]; }
function runtimePal() { usePal(COLOR_MODE ? UIPAL : GREEN); }
const SPR_BUILD = []; let REBUILDING = false;
function palEntry(name) { return COLOR_MODE && typeof spritePal === 'function' ? spritePal(name) : null; }
function withPal(name, fn) {
  const e = palEntry(name);
  usePal(e ? (e.pal || e) : GREEN);
  try { return fn(e && e.rows ? e.rows : null); } finally { runtimePal(); }
}
function rebuildSprites() {
  REBUILDING = true;
  for (const b of SPR_BUILD) b();
  REBUILDING = false;
  for (const k in TILECACHE) delete TILECACHE[k];
}
function setColorMode(on) {
  COLOR_MODE = !!on;
  try { localStorage.setItem('delp_color', on ? '1' : '0'); } catch (e) { }
  rebuildSprites(); runtimePal();
}
const W = 160, H = 144, TS = 16, RW = 10, RH = 8, PLAY_H = 128;
const cv = document.getElementById('screen');
const ctx = cv.getContext('2d');
ctx.imageSmoothingEnabled = false;

function rect(c, x, y, w, h, col) { c.fillStyle = PAL[col]; c.fillRect(x | 0, y | 0, w, h); }

// ---------- bitmap font 5x7 ----------
const FONT_RAW = {
  A: '0E1111 1F1111 11', B: '1E11111E11111E', C: '0E111010 10110E', D: '1E1111111111 1E', E: '1F10101E10101F',
  F: '1F10101E101010', G: '0E111017 11110F', H: '1111111F111111', I: '0E04040404040E', J: '07020202 02120C',
  K: '11121418141211', L: '1010101010101F', M: '111B1515111111', N: '11111915131111', O: '0E11111111110E',
  P: '1E11111E101010', Q: '0E111111 15120D', R: '1E11111E141211', S: '0F10100E01011E', T: '1F040404040404',
  U: '1111111111110E', V: '1111111111 0A04', W: '1111111515150A', X: '11110A040A1111', Y: '11110A04040404',
  Z: '1F01020408101F', '0': '0E111315 19110E', '1': '040C040404040E', '2': '0E110102 04081F', '3': '1F020402 01110E',
  '4': '02060A121F0202', '5': '1F101E0101110E', '6': '0608101E11110E', '7': '1F010204080808', '8': '0E11110E11110E',
  '9': '0E11110F01020C', '.': '0000000000 0C0C', ',': '00000000 0C0408', '!': '04040404040004', '?': '0E110102040004',
  "'": '0C040800000000', '"': '0A0A0000000000', '-': '0000001F000000', ':': '000C0C000C0C00', '(': '02040808080402',
  ')': '08040202020408', '/': '01010204081010', '&': '0C121408151 20D', '+': '0004041F040400', '#': '0A0A1F0A1F0A0A',
  '@': '000A1F1F0E0400', '>': '08040201020408', '<': '02040810080402', ';': '000C0C000C0408', '*': '0004150E150400',
  '$': '0E11151B15110E', '=': '00001F001F0000', '%': '18190204081303', '~': '00000814020000', ' ': '00000000000000',
};
const FONT = {};
for (const k in FONT_RAW) {
  const s = FONT_RAW[k].replace(/ /g, '');
  const rows = [];
  for (let i = 0; i < 7; i++) rows.push(parseInt(s.substr(i * 2, 2), 16) || 0);
  FONT[k] = rows;
}
function drawText(c, str, x, y, col = 3) {
  str = String(str).toUpperCase();
  c.fillStyle = PAL[col];
  for (let i = 0; i < str.length; i++) {
    const g = FONT[str[i]] || FONT[' '];
    for (let r = 0; r < 7; r++) {
      const bits = g[r];
      if (!bits) continue;
      for (let b = 0; b < 5; b++) if (bits & (16 >> b)) c.fillRect(x + i * 6 + b, y + r, 1, 1);
    }
  }
}
function textW(s) { return String(s).length * 6 - 1; }
function drawTextC(c, s, y, col = 3) { drawText(c, s, ((W - textW(s)) / 2) | 0, y, col); }
function wrap(str, maxc) {
  const out = [];
  for (const para of String(str).split('\n')) {
    let line = '';
    for (const w of para.split(' ')) {
      if (!line.length) line = w;
      else if ((line + ' ' + w).length <= maxc) line += ' ' + w;
      else { out.push(line); line = w; }
    }
    out.push(line);
  }
  return out;
}

// ---------- sprites from grids ----------
const SPR = {};
function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function gridSprite(name, rows, map) {
  if (!REBUILDING) SPR_BUILD.push(() => gridSprite(name, rows, map));
  return withPal(name, rowPal => {
  const h = rows.length, w = Math.max(...rows.map(r => r.length));
  const c = mkCanvas(w, h), g = c.getContext('2d');
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let ch = rows[y][x] || '.';
    if (map && map[ch] !== undefined) ch = map[ch];
    if (ch === '.' || ch === ' ') continue;
    const P = rowPal && y >= rowPal.from ? rowPal.pal : PAL;
    g.fillStyle = P[+ch]; g.fillRect(x, y, 1, 1);
  }
  SPR[name] = c;
  const f = mkCanvas(w, h), fg = f.getContext('2d');
  fg.translate(w, 0); fg.scale(-1, 1); fg.drawImage(c, 0, 0);
  SPR[name + '_f'] = f;
  return c;
  });
}
function scaleSprite(name, src, s) {
  if (!REBUILDING) SPR_BUILD.push(() => scaleSprite(name, src, s));
  const o = SPR[src];
  const c = mkCanvas(o.width * s, o.height * s), g = c.getContext('2d');
  g.imageSmoothingEnabled = false; g.drawImage(o, 0, 0, o.width * s, o.height * s);
  SPR[name] = c;
  const f = mkCanvas(c.width, c.height), fg = f.getContext('2d');
  fg.translate(c.width, 0); fg.scale(-1, 1); fg.drawImage(c, 0, 0); SPR[name + '_f'] = f;
}
function procSprite(name, w, h, fn) {
  if (!REBUILDING) SPR_BUILD.push(() => procSprite(name, w, h, fn));
  const c = mkCanvas(w, h), g = c.getContext('2d'); withPal(name, () => fn(g)); SPR[name] = c;
  const f = mkCanvas(w, h), fg = f.getContext('2d');
  fg.translate(w, 0); fg.scale(-1, 1); fg.drawImage(c, 0, 0); SPR[name + '_f'] = f;
  return c;
}
function blit(img, x, y, w, h) { ctx.drawImage(img, x, y, w || img.width, h || img.height); }
function spr(c, name, x, y, flip) {
  const s = SPR[flip ? name + '_f' : name];
  if (s) c.drawImage(s, Math.round(x), Math.round(y));
}

// ---------- input ----------
const KEYS = { up: 0, down: 0, left: 0, right: 0, a: 0, b: 0, start: 0, select: 0 };
const PREV = Object.assign({}, KEYS);
const TOUCH = Object.assign({}, KEYS);
const KB = Object.assign({}, KEYS);
const JUST = {};
const KEYMAP = {
  ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  KeyZ: 'a', KeyJ: 'a', Space: 'a', KeyX: 'b', KeyK: 'b', Enter: 'start', KeyP: 'start', ShiftLeft: 'select', ShiftRight: 'select', KeyQ: 'select', Tab: 'select',
};
addEventListener('keydown', e => {
  const k = KEYMAP[e.code];
  if (k) { if (!e.repeat) JUST[k] = 1; KB[k] = 1; e.preventDefault(); }
  if (e.code === 'KeyM') AUDIO.toggleMute();
  AUDIO.unlock();
});
addEventListener('keyup', e => { const k = KEYMAP[e.code]; if (k) { KB[k] = 0; e.preventDefault(); } });
addEventListener('blur', () => { for (const k in KB) KB[k] = 0; });
function pollInput() {
  for (const k in KEYS) { PREV[k] = KEYS[k]; KEYS[k] = KB[k] || TOUCH[k] || JUST[k] ? 1 : 0; JUST[k] = 0; }
}
function pressed(k) { return KEYS[k] && !PREV[k]; }

function setupTouch() {
  const pad = document.getElementById('dpad');
  const padTouches = new Map();
  function updPad() {
    TOUCH.up = TOUCH.down = TOUCH.left = TOUCH.right = 0;
    const r = pad.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (const [, p] of padTouches) {
      const dx = p.x - cx, dy = p.y - cy, dead = r.width * 0.12;
      if (Math.hypot(dx, dy) < dead) continue;
      const ang = Math.atan2(dy, dx) * 180 / Math.PI;
      if (ang > -157.5 && ang < -22.5) TOUCH.up = 1;
      if (ang > 22.5 && ang < 157.5) TOUCH.down = 1;
      if (ang > 112.5 || ang < -112.5) TOUCH.left = 1;
      if (ang > -67.5 && ang < 67.5) TOUCH.right = 1;
    }
  }
  pad.addEventListener('pointerdown', e => { pad.setPointerCapture(e.pointerId); padTouches.set(e.pointerId, { x: e.clientX, y: e.clientY }); updPad(); AUDIO.unlock(); e.preventDefault(); });
  pad.addEventListener('pointermove', e => { if (padTouches.has(e.pointerId)) { padTouches.set(e.pointerId, { x: e.clientX, y: e.clientY }); updPad(); } });
  const end = e => { padTouches.delete(e.pointerId); updPad(); };
  pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end);
  document.querySelectorAll('[data-btn]').forEach(el => {
    const k = el.dataset.btn;
    el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); TOUCH[k] = 1; JUST[k] = 1; el.classList.add('on'); AUDIO.unlock(); e.preventDefault(); if (navigator.vibrate) navigator.vibrate(8); });
    const up = () => { TOUCH[k] = 0; el.classList.remove('on'); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
  });
  document.addEventListener('contextmenu', e => e.preventDefault());
}

// ---------- audio ----------
const AUDIO = (() => {
  let ac = null, master = null, muted = false, musicGain = null, sfxGain = null;
  let song = null, songName = '', step = 0, nextTime = 0;
  const NOTE = n => {
    const m = /^([A-G])(#?)(\d)$/.exec(n); if (!m) return 0;
    const idx = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0);
    const midi = idx + (+m[3] + 1) * 12;
    return 440 * Math.pow(2, (midi - 69) / 12);
  };
  function unlock() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(ac.destination);
      musicGain = ac.createGain(); musicGain.gain.value = 0.22; musicGain.connect(master);
      sfxGain = ac.createGain(); sfxGain.gain.value = 0.35; sfxGain.connect(master);
      setInterval(tick, 25);
      if (songName) play(songName, true);
    } catch (e) { ac = null; }
  }
  function tone(freq, t, dur, type, gainNode, vol = 1, slide = 0) {
    if (!ac || !freq) return;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.linearRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(gainNode); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(t, dur, vol = 0.5) {
    if (!ac) return;
    const len = Math.floor(ac.sampleRate * dur), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = ac.createBufferSource(), g = ac.createGain(); g.gain.value = vol;
    s.buffer = buf; s.connect(g); g.connect(sfxGain); s.start(t);
  }
  const SFX = {
    sword: t => { noise(t, 0.08, 0.3); tone(900, t, 0.06, 'square', sfxGain, 0.3, -500); },
    hit: t => { tone(300, t, 0.1, 'square', sfxGain, 0.5, -200); noise(t, 0.05, 0.4); },
    hurt: t => { tone(200, t, 0.2, 'sawtooth', sfxGain, 0.5, -120); },
    kill: t => { noise(t, 0.25, 0.5); tone(500, t, 0.2, 'square', sfxGain, 0.3, -400); },
    clink: t => { tone(1800, t, 0.06, 'square', sfxGain, 0.4); tone(2400, t + 0.03, 0.05, 'square', sfxGain, 0.3); },
    pickup: t => { tone(988, t, 0.06, 'square', sfxGain, 0.4); tone(1319, t + 0.06, 0.1, 'square', sfxGain, 0.4); },
    coin: t => { tone(1319, t, 0.05, 'square', sfxGain, 0.3); tone(1760, t + 0.05, 0.12, 'square', sfxGain, 0.3); },
    text: t => { tone(1400, t, 0.02, 'square', sfxGain, 0.12); },
    select: t => { tone(700, t, 0.05, 'square', sfxGain, 0.3); },
    swap: t => { tone(400, t, 0.08, 'triangle', sfxGain, 0.6, 400); tone(800, t + 0.08, 0.1, 'triangle', sfxGain, 0.6, 400); },
    disc: t => { tone(600, t, 0.12, 'triangle', sfxGain, 0.4, 300); },
    door: t => { tone(150, t, 0.15, 'square', sfxGain, 0.4); tone(110, t + 0.1, 0.2, 'square', sfxGain, 0.4); },
    secret: t => { [784, 740, 622, 440, 415, 659, 831, 1047].forEach((f, i) => tone(f, t + i * 0.09, 0.12, 'square', sfxGain, 0.3)); },
    bell: t => { [1047, 1319, 1568].forEach((f, i) => tone(f, t + i * 0.02, 1.2, 'triangle', sfxGain, 0.4)); },
    fanfare: t => { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, t + i * 0.12, i === 5 ? 0.5 : 0.13, 'square', sfxGain, 0.3)); },
    bake: t => { [659, 784, 880, 1047].forEach((f, i) => tone(f, t + i * 0.08, 0.1, 'triangle', sfxGain, 0.5)); },
    heal: t => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, t + i * 0.06, 0.1, 'triangle', sfxGain, 0.5)); },
    boom: t => { noise(t, 0.6, 0.7); tone(120, t, 0.5, 'sawtooth', sfxGain, 0.5, -80); },
    snip: t => { tone(1200, t, 0.04, 'square', sfxGain, 0.3); tone(1200, t + 0.08, 0.04, 'square', sfxGain, 0.3); },
  };
  function sfx(n) { if (ac && SFX[n]) SFX[n](ac.currentTime + 0.001); }
  // songs: [bpm, lead, bass]  notes separated by spaces, '-' = rest, '_' = hold
  const SONGS = {
    title: [120,
      'E5 _ G5 _ C6 _ B5 A5 G5 _ E5 _ D5 _ E5 _ F5 _ A5 _ C6 _ B5 _ G5 _ _ _ - - - - E5 _ G5 _ C6 _ D6 C6 B5 _ A5 _ G5 _ E5 _ F5 _ E5 _ D5 _ C5 _ _ _ _ _ - -',
      'C3 - G3 - C3 - G3 - A2 - E3 - A2 - E3 - F2 - C3 - F2 - C3 - G2 - D3 - G2 - D3 - C3 - G3 - C3 - G3 - A2 - E3 - A2 - E3 - F2 - C3 - G2 - D3 - C3 - G3 - C3 - - -'],
    beach: [132,
      'C5 - E5 G5 - E5 A5 G5 - E5 D5 C5 D5 - E5 - G4 - C5 E5 - C5 D5 E5 F5 - E5 D5 C5 - - - F5 - A5 C6 - A5 G5 F5 - E5 F5 G5 - - E5 - D5 - E5 F5 - E5 D5 C5 B4 - C5 D5 C5 - - -',
      'C3 G3 C3 G3 A2 E3 A2 E3 F2 C3 F2 C3 G2 D3 G2 D3 C3 G3 C3 G3 A2 E3 A2 E3 F2 C3 G2 D3 C3 G3 C3 G3 F2 C3 F2 C3 C3 G3 C3 G3 D3 A3 D3 A3 G2 D3 G2 D3 F2 C3 F2 C3 G2 D3 G2 D3 C3 G3 C3 - '],
    village: [108,
      'G4 _ C5 _ E5 D5 C5 _ A4 _ C5 _ G4 _ _ _ F4 _ A4 _ C5 B4 A4 _ G4 _ B4 _ C5 _ _ _ G4 _ C5 _ E5 D5 C5 _ A4 _ C5 _ E5 _ _ _ F5 _ E5 _ D5 C5 B4 _ C5 _ _ _ - - - -',
      'C3 _ G3 _ C3 _ G3 _ F2 _ C3 _ F2 _ C3 _ D3 _ A3 _ G2 _ D3 _ G2 _ D3 _ C3 _ G3 _ C3 _ G3 _ C3 _ G3 _ A2 _ E3 _ A2 _ E3 _ F2 _ C3 _ G2 _ D3 _ C3 _ G3 _ C3 _ - _'],
    dungeon: [100,
      'A4 - C5 - E5 - D5 C5 B4 - G#4 - A4 - - - A4 - C5 - F5 - E5 D5 C5 - B4 - A4 - - - D5 - F5 - A5 - G5 F5 E5 - C5 - D5 - E5 - - - F5 E5 D5 C5 B4 C5 D5 B4 A4 - - - - - - -',
      'A2 _ A2 _ E3 _ A2 _ G2 _ G2 _ E3 _ E2 _ F2 _ F2 _ C3 _ F2 _ E2 _ E2 _ G#2 _ E2 _ D2 _ D2 _ A2 _ D2 _ C3 _ C3 _ G3 _ C3 _ F2 _ F2 _ E2 _ E2 _ A2 _ E3 _ A2 _ - _'],
    boss: [160,
      'A4 A4 C5 A4 D#5 A4 E5 D5 A4 A4 C5 A4 G5 F5 E5 D5 A4 A4 C5 A4 D#5 A4 E5 G5 F5 E5 D5 C5 B4 C5 D5 E5',
      'A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 G2 G3 E2 E3 E2 E3'],
    under: [90,
      'E5 _ _ D5 C5 _ _ _ D5 _ E5 _ G4 _ _ _ A4 _ _ C5 B4 _ A4 _ G4 _ _ _ - - - - E5 _ _ D5 C5 _ _ _ D5 _ E5 _ G5 _ _ _ A5 _ G5 _ E5 _ D5 _ C5 _ _ _ - - - -',
      'C3 _ _ _ G2 _ _ _ A2 _ _ _ E2 _ _ _ F2 _ _ _ C3 _ _ _ G2 _ _ _ G2 _ _ _ C3 _ _ _ G2 _ _ _ A2 _ _ _ E2 _ _ _ F2 _ _ _ G2 _ _ _ C3 _ _ _ C3 _ _ _'],
    cutscene: [76,
      'A4 _ _ _ G4 _ E4 _ F4 _ _ _ E4 _ C4 _ D4 _ _ _ E4 _ G4 _ A4 _ _ _ _ _ - -',
      'A2 _ _ _ _ _ _ _ F2 _ _ _ _ _ _ _ D2 _ _ _ _ _ _ _ E2 _ _ _ _ _ _ _'],
  };
  function parse(s) { return s.trim().split(/\s+/); }
  function play(name, force) {
    if (songName === name && !force) return;
    songName = name;
    if (!ac) return;
    if (!name || !SONGS[name]) { song = null; return; }
    const [bpm, lead, bass] = SONGS[name];
    song = { dur: 60 / bpm / 2, lead: parse(lead), bass: parse(bass) };
    step = 0; nextTime = ac.currentTime + 0.05;
  }
  function tick() {
    if (!ac || !song) return;
    while (nextTime < ac.currentTime + 0.12) {
      const L = song.lead, B = song.bass, n = Math.max(L.length, B.length);
      const i = step % n;
      const hold = (arr, i) => { let k = 1; while (arr[(i + k) % arr.length] === '_' && k < 16) k++; return k; };
      const ln = L[i % L.length], bn = B[i % B.length];
      if (ln && ln !== '-' && ln !== '_') tone(NOTE(ln), nextTime, song.dur * hold(L, i % L.length) * 0.92, 'square', musicGain, 0.35);
      if (bn && bn !== '-' && bn !== '_') tone(NOTE(bn), nextTime, song.dur * hold(B, i % B.length) * 0.95, 'triangle', musicGain, 0.7);
      nextTime += song.dur; step++;
    }
  }
  function toggleMute() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.5; const b = document.getElementById('mute'); if (b) b.textContent = muted ? 'SOUND OFF' : 'SOUND ON'; }
  function note(freq, dur, type, vol, slide) { if (ac) tone(freq, ac.currentTime + 0.001, dur, type || 'square', sfxGain, vol || 0.35, slide || 0); }
  function hiss(dur, vol) { if (ac) noise(ac.currentTime + 0.001, dur, vol || 0.3); }
  return { SONGS, note, hiss, unlock, sfx, play, toggleMute, get muted() { return muted; }, stop() { song = null; songName = ''; } };
})();
