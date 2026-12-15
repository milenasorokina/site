// Night room for the Games page: a pixel-art room where the games are video tapes on a shelf.
// Hover a tape and it turns to face you; click it and it goes into the TV and the game starts there.
// Everything is drawn here in code. Loaded only when the room view is opened.

const BASE_H = 180, MIN_W = 300;            // the scene is drawn 180 px tall and scaled up
const FW = 26, FH = 44, SPW = 11;           // tape front and spine, close up
const REST_K = 28 / FH, GAP = 2;            // tapes on the shelf are drawn at this size
const SLOT_W = 40, L = 38 / FH;             // slot in the TV, and the tape's size when it goes in
const T_INSERT = 1.5, T_BOOT = 2.1, T_EJECT = 1.3, T_OFF = 0.3, T_ZOOM = 850;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SPEED = reduce ? 4 : 1;

const P = {
  wall: '#1c1a2f', wallStripe: '#201e36', wallDark: '#161528', base: '#2a2438', baseHi: '#3a3149',
  floor: '#2b2233', floor2: '#271f2e', seam: '#1d1723',
  wood: '#553a49', woodHi: '#6c4a5c', woodDark: '#36242f', knob: '#e0b98c',
  tv: '#3b3a4c', tvHi: '#4f4e65', tvDark: '#29283a', bezel: '#111118',
  frame: '#3b3048', frameHi: '#4b3e5a', skyTop: '#090c21', skyMid: '#121638', skyLow: '#1e2352', tree: '#0a0b1b',
  cur1: '#7d3657', cur2: '#9a4569', cur3: '#62294a',
  rug: '#3a2236', rug2: '#4a2a43', rugEdge: '#8a4166', pink: '#ff91af', pinkDark: '#c45f80',
  leaf: '#3f7a55', leaf2: '#2c5a40', pot: '#7a4b3a', potHi: '#8f5a46',
  screen: '#0b1330', scan: '#091028', ink: '#15151c'
};
const BULBS = ['#ff91af', '#ffd27a', '#9fd3ff', '#ffb3c9', '#b8f2c8'];
const COLORS = {
  'deep_lake-1': '#2f8f9d', 'night_prints-5': '#b8324a', 'bitter_remedy-1': '#7a4fa3', 'reach_the_moon-1': '#3d5fc4',
  'pronto_pizza-0': '#e2733a', 'hungry_dough-2': '#e8c07a', 'lucky_scratch-2': '#e8b83a', 'tower_defense_milena_sorokina-0': '#4f9a4a'
};

// a tiny 3x5 pixel font for the TV screen
const FONT = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111',
  F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010',
  K: '101101110101101', L: '100100100100111', M: '101111101101101', N: '101111111111101', O: '010101101101010',
  P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010',
  U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010',
  Z: '111001010100111', '!': '010010010000010', ' ': '000000000000000', '>': '100110111110100', '.': '000000000000010',
  '-': '000000111000000', "'": '010010000000000', '0': '111101101101111', '1': '010110010010111', '2': '110001010100111',
  '3': '110001010001110', '4': '101101111001001', '5': '111100110001110', '6': '011100111101111', '7': '111001010010010',
  '8': '111101111101111', '9': '111101111001110'
};

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
const R = Math.round;
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function rect(g, c, x, y, w, h) { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(R(x), R(y), R(w), R(h)); }
function px(g, c, x, y) { g.fillStyle = c; g.fillRect(R(x), R(y), 1, 1); }
function dith(g, c, x, y, w, h, ph = 0) { g.fillStyle = c; for (let j = 0; j < h; j++) for (let i = (j + ph) & 1; i < w; i += 2) g.fillRect(x + i, y + j, 1, 1); }
function disc(g, c, x, y, r) { g.fillStyle = c; for (let j = -r; j <= r; j++) { const hw = Math.floor(Math.sqrt(r * r - j * j) + .35); g.fillRect(x - hw, y + j, hw * 2 + 1, 1); } }
function oval(g, c, x, y, rx, ry) { g.fillStyle = c; for (let j = -ry; j <= ry; j++) { const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / ry) ** 2))); g.fillRect(x - hw, y + j, hw * 2, 1); } }
function sprite(g, rows, pal, x, y) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c) px(g, c, x + i, y + j); } }); }
function text(g, s, x, y, c) {
  g.fillStyle = c; let cx = R(x);
  for (const ch of s.toUpperCase()) { const f = FONT[ch] || FONT[' ']; for (let k = 0; k < 15; k++) if (f[k] === '1') g.fillRect(cx + k % 3, R(y) + (k / 3 | 0), 1, 1); cx += 4; }
}
const tw = s => s.length * 4 - 1;
function wrap(s, max) {
  const out = []; let line = '';
  for (const w of s.toUpperCase().split(/\s+/)) {
    const next = line ? line + ' ' + w : w;
    if (tw(next) <= max || !line) line = next; else { out.push(line); line = w; }
  }
  if (line) out.push(line);
  return out;
}
function hexRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }

// one soft round light sprite per colour, drawn on the glow layer
const lightCache = new Map();
function lightSprite(col) {
  if (lightCache.has(col)) return lightCache.get(col);
  const c = canvas(64, 64), g = c.getContext('2d'), [r, gg, b] = hexRgb(col);
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, `rgba(${r},${gg},${b},1)`); gr.addColorStop(.35, `rgba(${r},${gg},${b},.45)`); gr.addColorStop(1, `rgba(${r},${gg},${b},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); lightCache.set(col, c); return c;
}

// the front of a tape: a sticker with the game's own label art, and the little window with reels
function makeFace(gm) {
  const c = canvas(FW, FH), g = c.getContext('2d');
  rect(g, P.ink, 0, 0, FW, FH); rect(g, '#26262f', 0, 0, FW, 1); rect(g, '#26262f', 0, 0, 1, FH);
  rect(g, '#0b0b10', FW - 1, 0, 1, FH); rect(g, '#0b0b10', 0, FH - 1, FW, 1);
  rect(g, '#efe8da', 2, 2, FW - 4, 30);
  rect(g, '#1a1a22', 3, 3, 20, 20);
  if (gm.img && gm.img.naturalWidth >= 144) {
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(gm.img, 16, 24, 128, 128, 3, 3, 20, 20);
    g.imageSmoothingEnabled = false;
  }
  rect(g, gm.color, 3, 24, 20, 3);
  rect(g, '#8c8475', 4, 28, 9, 1); rect(g, '#b9b0a0', 14, 28, 6, 1); rect(g, '#b9b0a0', 4, 30, 5, 1);
  rect(g, '#07070b', 5, 34, 16, 7);
  const reel = x => { rect(g, '#3a2a20', x - 1, 36, 3, 3); px(g, '#dcd6c8', x - 1, 35); px(g, '#dcd6c8', x + 1, 35); px(g, '#dcd6c8', x - 2, 37); px(g, '#dcd6c8', x + 2, 37); px(g, '#dcd6c8', x - 1, 39); px(g, '#dcd6c8', x + 1, 39); px(g, '#0b0b10', x, 37); };
  reel(9); reel(17); rect(g, '#3a2a20', 11, 37, 4, 1);
  px(g, '#3a3a46', 2, FH - 3); px(g, '#3a3a46', FW - 3, FH - 3);
  return c;
}
// the spine, the side you see on the shelf
function makeSpine(gm) {
  const c = canvas(SPW, FH), g = c.getContext('2d'), [r, gg, b] = hexRgb(gm.color);
  const dark = `rgb(${r * .62 | 0},${gg * .62 | 0},${b * .62 | 0})`;
  rect(g, gm.color, 0, 0, SPW, FH); rect(g, dark, 0, 0, 1, FH); rect(g, dark, SPW - 1, 0, 1, FH);
  rect(g, P.ink, 0, 0, SPW, 4); rect(g, P.ink, 0, FH - 4, SPW, 4);
  rect(g, '#efe8da', 3, 8, 5, FH - 16);
  let y = 10; // little marks standing in for the title, one per letter
  for (const w of gm.title.split(/\s+/)) { for (let k = 0; k < Math.min(w.length, 8) && y < FH - 13; k++, y += 2) px(g, '#6a6272', 5, y); y += 2; if (y > FH - 13) break; }
  rect(g, gm.color, 4, FH - 11, 3, 2);
  return c;
}
// the same two pictures turned on their side, for when the tape lies down to go into the slot
function rotated(src) {
  const c = canvas(src.height, src.width), g = c.getContext('2d');
  g.translate(0, src.width); g.rotate(-Math.PI / 2); g.drawImage(src, 0, 0); return c;
}

const PIG = ['..bbbww...', '.bbbbwwww.', 'bbbbbwwkw.', 'bbbbwwwwwp', '.bbwwwwww.', '..w....w..'];
const PIG_BLINK = ['..bbbww...', '.bbbbwwww.', 'bbbbbwwww.', 'bbbbwwwwwp', '.bbwwwwww.', '..w....w..'];
const PIG_PAL = { b: '#a8744a', w: '#efe2cc', k: '#111018', p: '#ff91af' };

export async function mount(room, games, ui) {
  const stage = room.querySelector('.stage'), pxc = room.querySelector('.px'), glc = room.querySelector('.glow');
  const cap = room.querySelector('.tcap'), ctl = room.querySelector('.ctl'), list = room.querySelector('.tapes');
  const g = pxc.getContext('2d'), gl = glc.getContext('2d');
  const bg = canvas(1, 1), bgx = bg.getContext('2d');

  await Promise.all(games.map(gm => new Promise(r => { const im = new Image(); im.onload = () => { gm.img = im; r(); }; im.onerror = r; im.src = gm.src; })));
  const tapes = games.map(gm => {
    gm.color = COLORS[gm.cart] || '#ff91af';
    const face = makeFace(gm), spine = makeSpine(gm);
    return { gm, face, spine, faceL: rotated(face), spineL: rotated(spine), a: 0, x: 0, w: 0, k: REST_K, sw: 0, fw: 0 };
  });

  // keyboard: one real button per tape, read out and focusable, drawn as a ring round the tape
  list.innerHTML = '';
  tapes.forEach((t, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Play ' + t.gm.title;
    b.addEventListener('focus', () => { kb = i; hover = i; });
    b.addEventListener('blur', () => { if (kb === i) { kb = -1; hover = -1; } });
    b.addEventListener('click', () => insert(i));
    list.append(b);
  });

  // layout, worked out again whenever the room changes size
  let s = 1, W = MIN_W, H = BASE_H, cx = 150, fy = 158, oy = 0, bx = 0, by = 0, G = 1;
  let SX, SY, SW = 54, SH = 45, slotX, slotY, shelfY, shelfL, shelfR, win, stars = [], bulbs = [], lamp, pig;
  function layout() {
    const rw = room.clientWidth, rh = room.clientHeight;
    s = Math.min(rh / BASE_H, rw / MIN_W);
    W = Math.ceil(rw / s); H = Math.ceil(rh / s);
    oy = Math.floor((H - BASE_H) / 2); cx = Math.floor(W / 2); fy = oy + 158;
    bx = (rw - W * s) / 2; by = (rh - H * s) / 2;
    pxc.width = W; pxc.height = H; pxc.style.width = W * s + 'px'; pxc.style.height = H * s + 'px';
    G = Math.min(2, s / 2); glc.width = Math.ceil(W * G); glc.height = Math.ceil(H * G);
    glc.style.width = W * s + 'px'; glc.style.height = H * s + 'px';
    stage.style.width = W * s + 'px'; stage.style.height = H * s + 'px';
    SX = cx - 34; SY = fy - 84; slotX = cx - 27; slotY = fy - 35;
    shelfY = fy - 95; shelfL = cx - 62; shelfR = cx + 62;
    const wx = Math.max(6, cx - 150);
    win = { x: wx, y: fy - 128, w: 58, h: 72 };
    stars = []; let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 22; i++) stars.push({ x: win.x + 7 + R(rnd() * (win.w - 15)), y: win.y + 5 + R(rnd() * (win.h * .55)), ph: rnd() * 6.3, sp: .6 + rnd() * 1.6, big: rnd() < .18 });
    bulbs = []; const top = fy - 141, SEG = 56, SAG = 9; let n = 0;
    for (let ax = -((W / 2) % SEG) - SEG; ax < W + SEG; ax += SEG) {
      for (let u = .1; u < .95; u += .16) { const x = ax + u * SEG, y = top + SAG * 4 * u * (1 - u); bulbs.push({ x: R(x), y: R(y), c: BULBS[n % BULBS.length], ph: n * .9 }); n++; }
    }
    lamp = { x: cx - 56, y: fy - 102 };
    pig = { x: cx + 24, y: fy + 6 };
    drawStatic();
    placeStage(st === 'play' || st === 'zoom');
    if (st === 'play') placeFrame();
  }

  function drawStatic() {
    bg.width = W; bg.height = H; const b = bgx;
    // wall with soft stripes
    rect(b, P.wall, 0, 0, W, fy);
    for (let x = ((cx % 8) + 8) % 8 - 8; x < W; x += 8) rect(b, P.wallStripe, x, 0, 2, fy);
    dith(b, P.wallDark, 0, 0, W, 3);
    rect(b, P.base, 0, fy - 4, W, 4); rect(b, P.baseHi, 0, fy - 4, W, 1);
    // floor boards
    rect(b, P.floor, 0, fy, W, H - fy);
    for (let y = fy, r = 0; y < H; y += 5, r++) {
      rect(b, P.seam, 0, y, W, 1);
      for (let x = (r * 23) % 41 - 41; x < W; x += 41) { rect(b, P.seam, x, y, 1, 5); rect(b, P.floor2, x + 1, y + 1, 18, 4); }
    }
    // rug
    oval(b, P.rugEdge, cx, fy + 11, 74, 9); oval(b, P.rug, cx, fy + 11, 72, 8);
    oval(b, P.rug2, cx, fy + 11, 64, 6); oval(b, P.rug, cx, fy + 11, 62, 5);
    dith(b, P.rug2, cx - 40, fy + 9, 80, 5);
    // window, night sky, trees, sill and curtains
    const { x: wx, y: wy, w: ww, h: wh } = win;
    rect(b, P.frame, wx, wy, ww, wh);
    const ix = wx + 3, iy = wy + 3, iw = ww - 6, ih = wh - 6;
    for (let j = 0; j < ih; j++) {
      const t = j / ih, c1 = t < .5 ? P.skyTop : P.skyMid, c2 = t < .5 ? P.skyMid : P.skyLow, f = t < .5 ? t * 2 : t * 2 - 1;
      rect(b, c1, ix, iy + j, iw, 1); if (f > .5) dith(b, c2, ix, iy + j, iw, 1, j); if (f > .8) rect(b, c2, ix, iy + j, iw, 1);
    }
    disc(b, '#f3ead0', wx + ww - 16, wy + 13, 5); disc(b, P.skyTop, wx + ww - 14, wy + 11, 5);
    b.save(); b.beginPath(); b.rect(ix, iy, iw, ih); b.clip();
    for (let i = 0, x = ix; x < ix + iw; i++) { const h = 6 + ((i * 7) % 9), tx = x; for (let j = 0; j < h; j++) { const hw = Math.floor((h - j) / 2.4); rect(b, P.tree, tx + 3 - hw, iy + ih - j, 1 + 2 * hw, 1); } x += 6 + (i % 3) * 2; }
    rect(b, P.tree, ix, iy + ih - 2, iw, 2); b.restore();
    rect(b, P.frame, wx + ww / 2 - 1, wy, 2, wh); rect(b, P.frame, wx, wy + 26, ww, 2);
    rect(b, P.frameHi, wx - 3, wy + wh, ww + 6, 3); rect(b, '#2a2338', wx - 3, wy + wh + 3, ww + 6, 1);
    rect(b, '#2a2233', wx - 9, wy - 4, ww + 18, 2); px(b, P.knob, wx - 10, wy - 4); px(b, P.knob, wx + ww + 9, wy - 4);
    const curtain = (x0, flip) => {
      for (let i = 0; i < 12; i++) {
        const c = [P.cur1, P.cur2, P.cur1, P.cur3][i % 4], x = flip ? x0 + 11 - i : x0 + i;
        const bottom = wy + wh + 8 - (i > 7 ? (i - 7) : 0);
        rect(b, c, x, wy - 2, 1, bottom - wy + 2);
      }
      rect(b, P.cur3, flip ? x0 : x0, wy + 34, 12, 2);
    };
    curtain(wx - 8, false); curtain(wx + ww - 4, true);
    // a framed planet on the right wall
    const pxl = cx + 100;
    if (pxl + 36 < W - 2) {
      const py = fy - 122;
      rect(b, P.frame, pxl, py, 34, 38); rect(b, '#0f1230', pxl + 2, py + 2, 30, 34);
      [[4, 5], [26, 8], [8, 28], [24, 30], [14, 6], [28, 22]].forEach(([x, y]) => px(b, '#c8d0ff', pxl + 2 + x, py + 2 + y));
      disc(b, P.pinkDark, pxl + 17, py + 19, 8); disc(b, P.pink, pxl + 16, py + 18, 7); dith(b, P.pinkDark, pxl + 16, py + 14, 8, 10);
      for (let x = -13; x <= 13; x++) { const y = R(3 * Math.sqrt(1 - (x / 13.5) ** 2)); px(b, '#f4d6a0', pxl + 17 + x, py + 19 + y); }
      rect(b, '#2a2338', pxl, py + 38, 34, 1);
    }
    // plant on the floor
    const plx = cx + 82;
    if (plx + 16 < W) {
      const stems = [[-14, -30], [14, -28], [-10, -44], [10, -40], [0, -36], [-4, -54], [5, -50]];
      stems.forEach(([dx, dy], i) => {
        for (let k = 0; k <= 40; k++) { const t = k / 40; px(b, '#24493a', plx + 6 + dx * t * t, fy - 12 + dy * t); }
        const lx = plx + 6 + dx, ly = fy - 12 + dy, d = dx < 0 ? -1 : 1;
        oval(b, P.leaf2, lx + d, ly + 1, 6, 4); oval(b, P.leaf, lx, ly, 6, 3);
        for (let k = -4; k <= 3; k++) px(b, '#24493a', lx + k, ly + R(k * .25 * d));
        px(b, '#5aa06f', lx - 3 * d, ly - 2); px(b, '#5aa06f', lx - 2 * d, ly - 2);
      });
      for (let j = 0; j < 12; j++) rect(b, j < 2 ? P.potHi : P.pot, plx + (j < 2 ? 0 : 1 + (j > 7 ? 1 : 0)), fy - 12 + j, j < 2 ? 13 : 11 - (j > 7 ? 2 : 0), 1);
    }
    // the cabinet the TV stands on
    rect(b, P.wood, cx - 48, fy - 26, 96, 24); rect(b, P.woodHi, cx - 48, fy - 26, 96, 2); rect(b, P.woodDark, cx - 48, fy - 3, 96, 1);
    rect(b, P.woodDark, cx - 46, fy - 22, 44, 17); rect(b, P.wood, cx - 45, fy - 21, 42, 15);
    rect(b, P.woodDark, cx + 2, fy - 22, 44, 17); rect(b, P.wood, cx + 3, fy - 21, 42, 15);
    px(b, P.knob, cx - 5, fy - 14); px(b, P.knob, cx + 5, fy - 14);
    rect(b, P.woodDark, cx - 47, fy - 2, 3, 2); rect(b, P.woodDark, cx + 44, fy - 2, 3, 2);
    // the TV, with its tape slot under the screen
    const tx = cx - 38, ty = fy - 88;
    rect(b, P.tvDark, tx + 1, ty + 1, 76, 62); rect(b, P.tv, tx, ty + 1, 76, 60); rect(b, P.tv, tx + 1, ty, 74, 62);
    rect(b, P.tvHi, tx + 1, ty, 74, 1); rect(b, P.tvHi, tx, ty + 1, 1, 60); rect(b, P.tvDark, tx + 75, ty + 1, 1, 61); rect(b, P.tvDark, tx + 1, ty + 61, 74, 1);
    rect(b, P.bezel, SX - 2, SY - 2, SW + 4, SH + 4); rect(b, '#1d1d27', SX - 3, SY - 3, SW + 6, 1);
    for (let y = fy - 82; y < fy - 64; y += 2) for (let x = cx + 25; x < cx + 35; x += 2) px(b, P.tvDark, x, y);
    disc(b, P.tvDark, cx + 30, fy - 57, 3); disc(b, '#6b6a83', cx + 30, fy - 57, 2); px(b, P.tvDark, cx + 30, fy - 58);
    disc(b, P.tvDark, cx + 30, fy - 49, 3); disc(b, '#6b6a83', cx + 30, fy - 49, 2); px(b, P.tvDark, cx + 31, fy - 49);
    rect(b, '#262533', slotX - 1, slotY - 1, SLOT_W + 2, 5); rect(b, '#07070b', slotX, slotY, SLOT_W, 3);
    for (let i = 0; i < 4; i++) rect(b, '#5b5a72', slotX + i * 6, slotY + 5, 4, 1);
    rect(b, '#5b5a72', slotX + 30, slotY + 5, 10, 1);
    rect(b, P.tvDark, tx + 6, ty + 62, 8, 1); rect(b, P.tvDark, tx + 62, ty + 62, 8, 1);
    // the shelf above the TV, with a moon lamp and a cactus at the ends
    dith(b, P.wallDark, shelfL + 2, shelfY + 3, shelfR - shelfL, 3);
    rect(b, P.woodHi, shelfL, shelfY, shelfR - shelfL, 1); rect(b, P.wood, shelfL, shelfY + 1, shelfR - shelfL, 2); rect(b, '#2a1d27', shelfL, shelfY + 3, shelfR - shelfL, 1);
    [shelfL + 10, shelfR - 12].forEach(x => { rect(b, '#2a2233', x, shelfY + 4, 1, 4); rect(b, '#2a2233', x - 1, shelfY + 4, 3, 1); });
    rect(b, P.woodDark, lamp.x - 4, shelfY - 2, 9, 2);
    disc(b, '#f6e8bf', lamp.x, lamp.y, 4); px(b, '#d8c896', lamp.x - 2, lamp.y - 1); px(b, '#d8c896', lamp.x + 1, lamp.y + 1); px(b, '#d8c896', lamp.x + 2, lamp.y - 2);
    const kx = shelfR - 9;
    rect(b, '#a0583f', kx - 3, shelfY - 4, 7, 4); rect(b, '#b8694c', kx - 3, shelfY - 4, 7, 1);
    rect(b, '#5f9a5a', kx - 1, shelfY - 11, 3, 7); rect(b, '#3f7a46', kx + 1, shelfY - 11, 1, 7); rect(b, '#5f9a5a', kx + 2, shelfY - 9, 2, 1); rect(b, '#5f9a5a', kx + 3, shelfY - 11, 1, 2);
  }

  // state of the room: on the shelf, going in, booting, zooming, playing, coming back out
  let st = 'shelf', hover = -1, kb = -1, fly = -1, p = 0, q = 0, t0 = performance.now(), now = 0, raf = 0, running = false, frame = null, lastBlink = 0;

  function placeStage(zoom) {
    const rw = room.clientWidth, rh = room.clientHeight;
    if (!zoom) { stage.style.transform = `translate(${bx}px,${by}px) scale(1)`; return; }
    const navh = ui.navh(), sw = SW * s, sh = SH * s;
    const z = Math.min((rh - navh - 150) / sh, rw * .82 / sw);
    const cxT = rw / 2, cyT = navh + 18 + sh * z / 2;
    const scx = (SX + SW / 2) * s, scy = (SY + SH / 2) * s;
    stage.style.transform = `translate(${cxT - scx * z}px,${cyT - scy * z}px) scale(${z})`;
    stage._z = { z, left: cxT - sw * z / 2, top: cyT - sh * z / 2, w: sw * z, h: sh * z };
  }
  function placeFrame() {
    if (!frame || !stage._z) return;
    const { z, left, top, w, h } = stage._z, inset = s * z * .5;
    Object.assign(frame.style, { left: left + inset + 'px', top: top + inset + 'px', width: w - 2 * inset + 'px', height: h - 2 * inset + 'px' });
    ctl.style.top = top + h + s * z * 4 + 'px';
  }

  function insert(i) {
    if (st !== 'shelf') return;
    fly = i; st = 'insert'; p = 0; hover = -1; ui.playing(tapes[i].gm);
    cap.style.opacity = 0; room.classList.add('busy');
  }
  function moveStage(zoom) {
    stage.classList.add('moving'); placeStage(zoom);
    clearTimeout(stage._t); stage._t = setTimeout(() => stage.classList.remove('moving'), T_ZOOM + 50);
  }
  function zoomIn() {
    st = 'zoom'; moveStage(true);
    setTimeout(() => {
      if (st !== 'zoom') return;
      st = 'play';
      const gm = tapes[fly].gm;
      frame = document.createElement('iframe'); frame.className = 'tvf'; frame.title = gm.title; frame.allowFullscreen = true;
      frame.setAttribute('allow', 'autoplay; fullscreen; gamepad');
      frame.src = 'https://www.lexaloffle.com/bbs/widget.php?pid=' + gm.cart;
      frame.addEventListener('load', () => { if (frame) frame.focus(); });
      room.append(frame); placeFrame();
      ctl.querySelector('.lx').href = gm.bbs; ctl.querySelector('.nm').textContent = gm.title;
      room.classList.add('playing');
      requestAnimationFrame(() => { if (frame) frame.style.opacity = 1; });
    }, reduce ? 30 : T_ZOOM);
  }
  function eject() {
    if (st !== 'play' && st !== 'zoom') return;
    if (frame) { frame.remove(); frame = null; }
    room.classList.remove('playing');
    st = 'unzoom'; moveStage(false);
    setTimeout(() => { if (st === 'unzoom') { st = 'off'; q = 0; } }, reduce ? 30 : T_ZOOM);
  }
  function reset() {
    if (frame) { frame.remove(); frame = null; }
    room.classList.remove('playing', 'busy'); stage.classList.remove('moving'); ui.playing(null);
    st = 'shelf'; fly = -1; p = 0; hover = -1; tapes.forEach(t => { t.a = 0; }); placeStage(false);
  }
  ctl.querySelector('.ej').addEventListener('click', eject);
  const onKey = e => { if (e.key === 'Escape' && (st === 'play' || st === 'zoom')) eject(); };
  addEventListener('keydown', onKey);

  // pointer: find the tape under the mouse
  function toScene(e) { const r = pxc.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }
  function hit(x, y) {
    for (let i = 0; i < tapes.length; i++) {
      const t = tapes[i]; if (i === fly) continue;
      if (x >= t.x - 1 && x < t.x + t.w && y >= shelfY - FH * t.k - 3 && y <= shelfY + 3) return i;
    }
    return -1;
  }
  let ptr = 'mouse';
  room.addEventListener('pointerdown', e => { ptr = e.pointerType; });
  room.addEventListener('pointermove', e => {
    if (st !== 'shelf' || e.pointerType === 'touch') return;
    const [x, y] = toScene(e), h = hit(x, y);
    if (h !== hover) { hover = h; kb = -1; }
    room.style.cursor = h >= 0 ? 'pointer' : '';
  });
  room.addEventListener('pointerleave', () => { if (kb < 0) hover = -1; room.style.cursor = ''; });
  room.addEventListener('click', e => {
    if (st !== 'shelf' || e.target.closest('button,a,.ov')) return;
    const [x, y] = toScene(e), h = hit(x, y);
    // on a touch screen the first tap turns the tape round and the second one plays it
    if (ptr === 'touch' && h !== hover) { hover = h; kb = -1; return; }
    if (h >= 0) insert(h); else if (ptr === 'touch') hover = -1;
  });

  // drawing, every frame
  function drawShelf() {
    let total = 0;
    tapes.forEach((t, i) => {
      const a = ease(t.a), gone = i === fly ? ease(seg(p, 0, .35)) : 0;
      t.k = lerp(REST_K, 1, a); const ang = a * Math.PI / 2;
      t.sw = SPW * t.k * Math.cos(ang); t.fw = FW * t.k * Math.sin(ang);
      t.w = (t.sw + t.fw + GAP) * (1 - gone); total += t.w;
    });
    let x = cx - total / 2;
    tapes.forEach((t, i) => {
      t.x = x; x += t.w;
      if (i === fly) return;
      const h = R(FH * t.k), y = shelfY - h, sw = R(t.sw), fw = R(t.fw), x0 = R(t.x + GAP / 2);
      if (sw > 0) { g.drawImage(t.spine, x0, y, sw, h); if (t.a > .02) { g.globalAlpha = .45 * ease(t.a); rect(g, '#000', x0, y, sw, h); g.globalAlpha = 1; } }
      if (fw > 0) g.drawImage(t.face, x0 + sw, y, fw, h);
      if (i === kb) { g.fillStyle = P.pink; for (let k = 0; k < sw + fw + 2; k += 2) { g.fillRect(x0 - 1 + k, y - 2, 1, 1); g.fillRect(x0 - 1 + k, shelfY + 1, 1, 1); } for (let k = 0; k < h + 3; k += 2) { g.fillRect(x0 - 2, y - 2 + k, 1, 1); g.fillRect(x0 + sw + fw + 1, y - 2 + k, 1, 1); } }
    });
  }
  // the tape on its way between the shelf and the TV; p runs 0 to 1 going in, 1 to 0 coming out
  function drawFlyer() {
    if (fly < 0 || p <= 0 || p >= .999) return;
    const t = tapes[fly], scx = slotX + SLOT_W / 2;
    const restX = t.x + GAP / 2 + (st === 'eject' ? 0 : t.sw), startX = restX + FW / 2, startY = shelfY - FH / 2;
    const endY = slotY - FW * L / 2 - 1;
    if (p < .45) {
      const e = ease(p / .45), x = lerp(startX, scx, e), y = lerp(startY, endY, e) - 14 * Math.sin(Math.PI * e), k = lerp(1, L, e), rot = -Math.PI / 2 * e;
      g.save(); g.translate(R(x), R(y)); g.rotate(rot); g.drawImage(t.face, R(-FW * k / 2), R(-FH * k / 2), R(FW * k), R(FH * k)); g.restore();
      return;
    }
    const w = R(FH * L), x0 = R(scx - w / 2);
    if (p < .65) {
      const th = ease((p - .45) / .2) * Math.PI / 2, fh = R(FW * L * Math.cos(th)), sh = Math.max(1, R(SPW * L * Math.sin(th))), yb = slotY + 2;
      if (fh > 0) g.drawImage(t.faceL, x0, yb - sh - fh, w, fh);
      g.drawImage(t.spineL, x0, yb - sh, w, sh);
      return;
    }
    if (p < .85) {
      const c = ease((p - .65) / .2), ww = R(w * (1 - .12 * c)), hh = Math.max(1, R(lerp(SPW * L, 2, c))), xx = R(scx - ww / 2), yy = R(slotY + 1.5 - hh / 2);
      g.drawImage(t.spineL, xx, yy, ww, hh);
      g.globalAlpha = .85 * c; rect(g, '#07070b', xx, yy, ww, hh); g.globalAlpha = 1;
    }
  }
  function drawScreen(time) {
    const x = SX, y = SY, w = SW, h = SH, gm = fly >= 0 ? tapes[fly].gm : null;
    const idle = () => {
      rect(g, P.screen, x, y, w, h);
      for (let j = 1; j < h; j += 2) rect(g, P.scan, x, y + j, w, 1);
      if (!reduce) for (let k = 0; k < 6; k++) px(g, '#1b2a5e', x + Math.random() * w, y + Math.random() * h);
      const hv = hover >= 0 && st === 'shelf' && tapes[hover].a > .5 ? tapes[hover].gm : null, blink = reduce || (time % 1.1) < .75;
      if (hv) {
        const lines = wrap(hv.title, w - 6), y0 = y + 10;
        rect(g, hv.color, x + 4, y0 - 5, w - 8, 1);
        lines.forEach((l, k) => text(g, l, x + (w - tw(l)) / 2, y0 + k * 7, '#ffe3ec'));
        if (blink) { const s = '> INSERT'; text(g, s, x + (w - tw(s)) / 2, y + h - 11, P.pink); }
      } else {
        // a little tape icon, and INSERT TAPE blinking under it
        rect(g, '#5d6fb8', x + w / 2 - 6, y + 11, 13, 8); rect(g, P.screen, x + w / 2 - 4, y + 14, 9, 3); px(g, '#5d6fb8', x + w / 2 - 2, y + 15); px(g, '#5d6fb8', x + w / 2 + 2, y + 15);
        if (blink) { text(g, 'INSERT', x + (w - tw('INSERT')) / 2, y + 23, '#8ea2e8'); text(g, 'TAPE', x + (w - tw('TAPE')) / 2, y + 30, '#8ea2e8'); }
      }
    };
    const card = () => {
      rect(g, P.screen, x, y, w, h); for (let j = 1; j < h; j += 2) rect(g, P.scan, x, y + j, w, 1);
      if (!gm) return;
      rect(g, gm.color, x, y, w, 4);
      const lines = wrap(gm.title, w - 6);
      lines.forEach((l, k) => text(g, l, x + (w - tw(l)) / 2, y + 11 + k * 7, '#ffffff'));
      if (reduce || (time % .8) < .55) text(g, '> PLAY', x + (w - tw('> PLAY')) / 2, y + h - 11, P.pink);
    };
    const noise = () => { rect(g, '#111', x, y, w, h); const c = ['#2a2a2a', '#5a5a5a', '#8a8a8a', '#cfcfcf']; for (let k = 0; k < 520; k++) px(g, c[(Math.random() * 4) | 0], x + Math.random() * w, y + Math.random() * h); };
    const black = () => rect(g, '#05050a', x, y, w, h);
    const line = (fw, fh) => { black(); rect(g, '#f4f6ff', x + (w - fw) / 2, y + (h - fh) / 2, fw, fh); };
    if (st === 'shelf' || st === 'insert' || st === 'eject') idle();
    else if (st === 'boot') {
      if (q < .12) line(w * (q / .12), 1);
      else if (q < .2) line(w, Math.max(1, h * (q - .12) / .08));
      else if (q < .5) noise();
      else card();
    } else if (st === 'zoom') card();
    else if (st === 'play' || st === 'unzoom') black();
    else if (st === 'off') { if (q < .5) line(w, Math.max(1, h * (1 - q / .5))); else line(w * (1 - (q - .5) / .5), 1); }
    // rounded corners and a bit of glass shine
    [[0, 0], [1, 0], [0, 1], [w - 1, 0], [w - 2, 0], [w - 1, 1], [0, h - 1], [1, h - 1], [0, h - 2], [w - 1, h - 1], [w - 2, h - 1], [w - 1, h - 2]].forEach(([a, b]) => px(g, P.bezel, x + a, y + b));
    if (st !== 'play') { px(g, '#3b4c8c', x + 3, y + 2); px(g, '#3b4c8c', x + 4, y + 2); px(g, '#3b4c8c', x + 2, y + 3); }
  }
  function drawDynamic(time) {
    // stars in the window
    stars.forEach(sr => { const b = reduce ? .8 : .5 + .5 * Math.sin(time * sr.sp + sr.ph); if (b > .35) { px(g, b > .8 ? '#ffffff' : '#9aa6dd', sr.x, sr.y); if (sr.big && b > .85) { px(g, '#7d89c4', sr.x - 1, sr.y); px(g, '#7d89c4', sr.x + 1, sr.y); px(g, '#7d89c4', sr.x, sr.y - 1); px(g, '#7d89c4', sr.x, sr.y + 1); } } });
    // fairy lights
    const top = fy - 141, SEG = 56, SAG = 9;
    for (let ax = -((W / 2) % SEG) - SEG; ax < W + SEG; ax += SEG) for (let x = R(ax); x < ax + SEG; x++) { const u = (x - ax) / SEG; px(g, '#0d0c18', x, top + SAG * 4 * u * (1 - u)); }
    bulbs.forEach(bl => {
      bl.b = reduce ? .9 : .55 + .45 * Math.sin(time * 1.7 + bl.ph);
      const [r, gg, b] = hexRgb(bl.c), k = .45 + .55 * bl.b;
      px(g, '#0d0c18', bl.x, bl.y + 1);
      rect(g, `rgb(${r * k | 0},${gg * k | 0},${b * k | 0})`, bl.x - 1, bl.y + 2, 2, 2);
      if (bl.b > .7) px(g, '#ffffff', bl.x - 1, bl.y + 2);
    });
    // LED on the TV and the flap in the slot
    px(g, st === 'shelf' || st === 'insert' || st === 'eject' ? '#ff4d6d' : '#6dff9a', cx + 30, fy - 42);
    const inSlot = fly >= 0 && p > .63 && p < .9;
    if (!inSlot) rect(g, '#34334a', slotX + 1, slotY, SLOT_W - 2, 1);
    // guinea pig on the rug, blinking now and then
    const blink = !reduce && (time % 4.3) > 4.1;
    sprite(g, blink ? PIG_BLINK : PIG, PIG_PAL, pig.x, pig.y - ((!reduce && (time % 6) > 5.6) ? 1 : 0));
  }
  function drawGlow(time) {
    gl.setTransform(1, 0, 0, 1, 0, 0); gl.clearRect(0, 0, glc.width, glc.height); gl.globalCompositeOperation = 'lighter';
    const blob = (x, y, r, col, a) => { if (a <= 0) return; gl.globalAlpha = Math.min(1, a); gl.drawImage(lightSprite(col), (x - r) * G, (y - r) * G, 2 * r * G, 2 * r * G); };
    bulbs.forEach(bl => blob(bl.x, bl.y + 3, 11, bl.c, .42 * bl.b));
    blob(lamp.x, lamp.y, 20, '#ffe2a8', .45);
    blob(win.x + win.w - 16, win.y + 13, 14, '#fff2c8', .28); blob(win.x + win.w / 2, win.y + win.h / 2, 46, '#4b5fd0', .16);
    const scx = SX + SW / 2, scy = SY + SH / 2;
    let col = '#4f6bd8', a = .3 + (reduce ? 0 : .04 * Math.sin(time * 9));
    const hv = hover >= 0 && st === 'shelf' ? tapes[hover] : null;
    if (hv && hv.a > .3) { col = hv.gm.color; a = .36; }
    if (st === 'boot') { col = q < .5 ? '#dfe6ff' : tapes[fly].gm.color; a = q < .2 ? .7 : .45; }
    if (st === 'zoom' || st === 'play') { col = '#cfd8ff'; a = .38; }
    if (st === 'unzoom' || st === 'off') { col = '#cfd8ff'; a = .2; }
    blob(scx, scy, 44, col, a); blob(scx, fy + 8, 64, col, a * .55); blob(scx, fy - 92, 50, col, a * .35);
    if (hv) { const t = hv; blob(t.x + (t.sw + t.fw) / 2, shelfY - FH * t.k / 2, 18, t.gm.color, .3 * ease(t.a)); }
    gl.globalAlpha = 1;
  }

  function placeCaption() {
    const t = hover >= 0 ? tapes[hover] : null;
    if (!t || st !== 'shelf' || t.a < .35) { cap.style.opacity = 0; return; }
    if (cap._i !== hover) {
      cap._i = hover; cap.querySelector('b').textContent = t.gm.title; cap.querySelector('span').textContent = t.gm.desc;
      cap.style.setProperty('--c', t.gm.color);
    }
    const rw = room.clientWidth, cw = cap.offsetWidth, ch = cap.offsetHeight;
    const left = bx + shelfL * s, right = bx + shelfR * s, mid = by + (shelfY - 18) * s;
    const leftSide = t.x + t.w / 2 < cx;
    let x = leftSide ? left - 22 - cw : right + 22, y = mid - ch / 2;
    if (x < 12 || x + cw > rw - 12) { x = (rw - cw) / 2; y = by + (fy - 8) * s - ch; }
    y = Math.max(ui.navh() + 10, y);
    cap.style.transform = `translate(${R(x)}px,${R(y)}px)`; cap.style.opacity = 1;
  }

  function tick(ms) {
    if (!running) return;
    const dt = Math.min(.05, (ms - (now || ms)) / 1000); now = ms; const time = (ms - t0) / 1000;
    tapes.forEach((t, i) => { const target = (i === hover && st === 'shelf') || (i === fly && (st !== 'shelf')) ? 1 : 0; const step = dt / (reduce ? .05 : .28); t.a = t.a < target ? Math.min(target, t.a + step) : Math.max(target, t.a - step); });
    if (st === 'insert') { p = Math.min(1, p + dt * SPEED / T_INSERT); if (p >= 1) { st = 'boot'; q = 0; } }
    else if (st === 'boot') { q = Math.min(1, q + dt * SPEED / T_BOOT); if (q >= 1) zoomIn(); }
    else if (st === 'off') { q = Math.min(1, q + dt * SPEED / T_OFF); if (q >= 1) { st = 'eject'; p = 1; } }
    else if (st === 'eject') { p = Math.max(0, p - dt * SPEED / T_EJECT); if (p <= 0) { st = 'shelf'; fly = -1; room.classList.remove('busy'); ui.playing(null); } }
    g.imageSmoothingEnabled = false;
    g.drawImage(bg, 0, 0);
    drawDynamic(time); drawScreen(time); drawShelf(); drawFlyer(); drawGlow(time); placeCaption();
    raf = requestAnimationFrame(tick);
  }

  const ro = new ResizeObserver(() => layout());
  layout(); ro.observe(room);
  function start() { if (running) return; running = true; now = 0; raf = requestAnimationFrame(tick); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  start(); ui.ready();
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (room.isConnected && document.body.classList.contains('vroom')) start(); });
  return { show() { reset(); layout(); start(); }, hide() { reset(); stop(); } };
}
