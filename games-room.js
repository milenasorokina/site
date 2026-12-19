// Night room for the Games page: a pixel-art room where the games are video tapes on a shelf.
// Hover a tape and it turns to face you; click it and it goes into the TV and the game starts there.
// Everything is drawn here in code. Loaded only when the room view is opened.

const BASE_H = 180, MIN_W = 300;            // the scene is drawn 180 px tall and scaled up
const FW = 34, FH = 56, SPW = 14;           // tape front and spine, close up
const REST_K = 28 / FH, GAP = 2;            // tapes on the shelf are drawn at this size
const LBL = { x: 3, y: 3, s: 28 };          // where the game's own label picture sits on the tape front
const LIFT = 8;                             // how far a turned tape comes forward off the shelf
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
const COLORS = {   // each tape's shell takes the main colour of its own label picture, no two alike
  'deep_lake-2': '#ff77a8', 'little_town-2': '#34479a', 'night_prints-5': '#b4b6c4', 'bitter_remedy-2': '#2fbf5a',
  'reach_the_moon-1': '#3aa0ff', 'pronto_pizza-0': '#f07a2a', 'hungry_dough-3': '#f3c9a0', 'lucky_scratch-4': '#f5c518',
  'tower_defense-0': '#e0263f', 'humbox-2': '#25232f'
};

// a 5x7 pixel font for the TV screen
const GLYPHS = {
  A: '.###.|#...#|#...#|#####|#...#|#...#|#...#', B: '####.|#...#|#...#|####.|#...#|#...#|####.',
  C: '.###.|#...#|#....|#....|#....|#...#|.###.', D: '####.|#...#|#...#|#...#|#...#|#...#|####.',
  E: '#####|#....|#....|####.|#....|#....|#####', F: '#####|#....|#....|####.|#....|#....|#....',
  G: '.###.|#...#|#....|#.###|#...#|#...#|.####', H: '#...#|#...#|#...#|#####|#...#|#...#|#...#',
  I: '.###.|..#..|..#..|..#..|..#..|..#..|.###.', J: '..###|...#.|...#.|...#.|...#.|#..#.|.##..',
  K: '#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#', L: '#....|#....|#....|#....|#....|#....|#####',
  M: '#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#', N: '#...#|#...#|##..#|#.#.#|#..##|#...#|#...#',
  O: '.###.|#...#|#...#|#...#|#...#|#...#|.###.', P: '####.|#...#|#...#|####.|#....|#....|#....',
  Q: '.###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#', R: '####.|#...#|#...#|####.|#.#..|#..#.|#...#',
  S: '.####|#....|#....|.###.|....#|....#|####.', T: '#####|..#..|..#..|..#..|..#..|..#..|..#..',
  U: '#...#|#...#|#...#|#...#|#...#|#...#|.###.', V: '#...#|#...#|#...#|#...#|#...#|.#.#.|..#..',
  W: '#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.', X: '#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#',
  Y: '#...#|#...#|.#.#.|..#..|..#..|..#..|..#..', Z: '#####|....#|...#.|..#..|.#...|#....|#####',
  '!': '..#..|..#..|..#..|..#..|..#..|.....|..#..', '.': '.....|.....|.....|.....|.....|.....|..#..',
  '-': '.....|.....|.....|.###.|.....|.....|.....', "'": '..#..|..#..|.....|.....|.....|.....|.....',
  '>': '#....|##...|###..|####.|###..|##...|#....', ' ': '.....|.....|.....|.....|.....|.....|.....'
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
  for (const ch of s.toUpperCase()) { const rows = (GLYPHS[ch] || GLYPHS[' ']).split('|'); rows.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === '#') g.fillRect(cx + i, R(y) + j, 1, 1); }); cx += 6; }
}
const tw = s => s.length * 6 - 1;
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

// the front of a tape: a sticker (the game's label picture goes on it later, sharp) and a window with reels
function makeFace(gm) {
  const c = canvas(FW, FH), g = c.getContext('2d'), [r, gg, b] = hexRgb(gm.color);
  const dark = `rgb(${r * .62 | 0},${gg * .62 | 0},${b * .62 | 0})`, hi = `rgb(${r + (255 - r) * .3 | 0},${gg + (255 - gg) * .3 | 0},${b + (255 - b) * .3 | 0})`;
  rect(g, gm.color, 0, 0, FW, FH); rect(g, hi, 0, 0, FW, 1); rect(g, hi, 0, 0, 1, FH);
  rect(g, dark, FW - 1, 0, 1, FH); rect(g, dark, 0, FH - 1, FW, 1);
  rect(g, '#efe8da', 2, 2, FW - 4, 40);
  rect(g, '#1a1a22', LBL.x, LBL.y, LBL.s, LBL.s);
  rect(g, gm.color, 3, 32, FW - 6, 3);
  rect(g, '#8c8475', 4, 37, 12, 1); rect(g, '#b9b0a0', 18, 37, 8, 1); rect(g, '#b9b0a0', 4, 39, 7, 1);
  rect(g, '#07070b', 6, 45, FW - 12, 8);
  const reel = x => { rect(g, '#3a2a20', x - 1, 48, 3, 3); [[-1, -1], [1, -1], [-2, 1], [2, 1], [-1, 3], [1, 3]].forEach(([a, b]) => px(g, '#dcd6c8', x + a, 48 + b)); px(g, '#0b0b10', x, 49); };
  reel(12); reel(22); rect(g, '#3a2a20', 14, 49, 6, 1);
  px(g, dark, 2, FH - 3); px(g, dark, FW - 3, FH - 3);
  return c;
}
// the spine, the side you see on the shelf
function makeSpine(gm) {
  const c = canvas(SPW, FH), g = c.getContext('2d'), [r, gg, b] = hexRgb(gm.color);
  const dark = `rgb(${r * .62 | 0},${gg * .62 | 0},${b * .62 | 0})`;
  rect(g, gm.color, 0, 0, SPW, FH); rect(g, dark, 0, 0, 2, FH); rect(g, dark, SPW - 2, 0, 2, FH);
  rect(g, P.ink, 0, 0, SPW, 5); rect(g, P.ink, 0, FH - 5, SPW, 5);
  rect(g, '#efe8da', 4, 10, 6, FH - 20);
  let y = 13; // little marks standing in for the title, one per letter
  for (const w of gm.title.split(/\s+/)) { for (let k = 0; k < Math.min(w.length, 9) && y < FH - 15; k++, y += 2) rect(g, '#6a6272', 6, y, 2, 1); y += 3; if (y > FH - 15) break; }
  rect(g, gm.color, 5, FH - 14, 4, 2);
  return c;
}

const PIG = ['..bbbww...', '.bbbbwwww.', 'bbbbbwwkw.', 'bbbbwwwwwp', '.bbwwwwww.', '..w....w..'];
const PIG_STEP = ['..bbbww...', '.bbbbwwww.', 'bbbbbwwkw.', 'bbbbwwwwwp', '.bbwwwwww.', '...w..w...'];
const PIG_BLINK = ['..bbbww...', '.bbbbwwww.', 'bbbbbwwww.', 'bbbbwwwwwp', '.bbwwwwww.', '..w....w..'];
const PIG_PAL = { b: '#a8744a', w: '#efe2cc', k: '#111018', p: '#ff91af' };
const flip = rows => rows.map(r => [...r].reverse().join(''));
// a little wired game pad lying on the rug
const PAD = [
  '..cccccccccccc..',
  '.chhhhhhhhhhhhc.',
  'chhdhhhhhhhhphhc',
  'chdddhhkkhhphmhc',
  'chhdhhhhhhhhmhhc',
  '.chhhhcccchhhhc.',
  '..cccc....cccc..'];
const PAD_PAL = { c: '#1c1b28', h: '#55546e', d: '#d6d5ea', k: '#8b8aa6', p: '#ff91af', m: '#7fe0b0' };

export async function mount(room, games, ui) {
  const stage = room.querySelector('.stage'), pxc = room.querySelector('.px'), glc = room.querySelector('.glow'), hic = room.querySelector('.hi');
  const cap = room.querySelector('.tcap'), ctl = room.querySelector('.ctl'), list = room.querySelector('.tapes');
  const g = pxc.getContext('2d'), gl = glc.getContext('2d'), h2 = hic.getContext('2d');
  const bg = canvas(1, 1), bgx = bg.getContext('2d');

  await Promise.all(games.map(gm => new Promise(r => { const im = new Image(); im.onload = () => { gm.img = im; r(); }; im.onerror = r; im.src = gm.src; })));
  const tapes = games.map(gm => {
    gm.color = COLORS[gm.cart] || '#ff91af';
    return { gm, face: makeFace(gm), spine: makeSpine(gm), a: 0, x: 0, w: 0, k: REST_K, sw: 0, fw: 0 };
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
  let HS = 1, s = 1, W = MIN_W, H = BASE_H, cx = 150, fy = 158, oy = 0, bx = 0, by = 0, G = 1;
  let SX, SY, SW = 54, SH = 45, slotX, slotY, shelfY, shelfL, shelfR, win, stars = [], bulbs = [], lamp, pig = null, pad, cage;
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
    // the tapes are drawn on their own sharper layer, so the label pictures stay crisp
    const dpr = Math.min(2, devicePixelRatio || 1); HS = s * dpr;
    hic.width = Math.ceil(W * HS); hic.height = Math.ceil(H * HS); hic.style.width = W * s + 'px'; hic.style.height = H * s + 'px';
    SX = cx - 34; SY = fy - 84; slotX = cx - 27; slotY = fy - 35;
    shelfY = fy - 95; shelfL = cx - 72; shelfR = cx + 72;
    const wx = Math.max(6, cx - 150);
    win = { x: wx, y: fy - 128, w: 58, h: 72 };
    stars = []; let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 22; i++) stars.push({ x: win.x + 7 + R(rnd() * (win.w - 15)), y: win.y + 5 + R(rnd() * (win.h * .55)), ph: rnd() * 6.3, sp: .6 + rnd() * 1.6, big: rnd() < .18 });
    bulbs = []; const top = fy - 141, SEG = 56, SAG = 9; let n = 0;
    for (let ax = -((W / 2) % SEG) - SEG; ax < W + SEG; ax += SEG) {
      for (let u = .1; u < .95; u += .16) { const x = ax + u * SEG, y = top + SAG * 4 * u * (1 - u); bulbs.push({ x: R(x), y: R(y), c: BULBS[n % BULBS.length], ph: n * .9 }); n++; }
    }
    lamp = { x: cx - 64, y: fy - 102 };
    pad = { x: cx - 62, y: fy + 6 };
    cage = { x: win.x - 2, y: fy - 17, w: 56, h: 25 }; cage.wx = cage.x + cage.w - 14; cage.wy = fy - 6; cage.door = cage.x + cage.w + 1; cage.ang = 0;
    if (!pig) pig = { x: cx + 24, y: fy + 6, dir: 1, mode: 'sit', until: 4, tx: 0, ty: 0, trips: 0, t: 0 };
    if (pig.mode === 'walk' || pig.mode === 'sit') { pig.x = clamp(pig.x, 6, W - 16); pig.y = clamp(pig.y, fy + 3, fy + 14); pig.mode = 'sit'; }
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
    // the pad's wire: out of the side of the TV, a loop down the wall, over the floor to the pad on the rug
    const wire = [[cx - 46, fy - 26], [cx - 50, fy - 25], [cx - 60, fy - 21], [cx - 62, fy - 13], [cx - 53, fy - 7], [cx - 51, fy - 1], [cx - 57, fy + 4], [cx - 50, fy + 8], [cx - 47, fy + 9]];
    for (let k = 0; k < wire.length - 1; k++) {
      const p0 = wire[Math.max(0, k - 1)], p1 = wire[k], p2 = wire[k + 1], p3 = wire[Math.min(wire.length - 1, k + 2)];
      for (let u = 0; u < 1; u += .04) {
        const u2 = u * u, u3 = u2 * u, cr = (a, b, c, d) => .5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
        const x = cr(p0[0], p1[0], p2[0], p3[0]), y = cr(p0[1], p1[1], p2[1], p3[1]);
        px(b, '#08070f', x, y); px(b, '#08070f', x + 1, y); px(b, '#5b5975', x, y - 1);
      }
    }
    b.globalAlpha = .35; oval(b, '#000', pad.x + 8, pad.y + 7, 8, 1); b.globalAlpha = 1;
    sprite(b, PAD, PAD_PAL, pad.x, pad.y);
    // the guinea pig's cage under the window: back, bedding and a little wooden house (bars and wheel are drawn live)
    { const { x, y, w, h } = cage;
      rect(b, '#1b1930', x + 1, y + 1, w - 2, h - 6); dith(b, '#252244', x + 1, y + 1, w - 2, h - 6);
      rect(b, '#c9a96a', x + 1, fy + 1, w - 2, 2); dith(b, '#a88a52', x + 1, fy + 1, w - 2, 2);
      rect(b, '#7a5038', x + 4, fy - 7, 13, 8); rect(b, '#9a6a48', x + 3, fy - 9, 15, 2); rect(b, '#2a1a14', x + 8, fy - 4, 5, 5);
      rect(b, '#5fb4ff', x + 21, fy - 1, 6, 2); rect(b, '#3d86c4', x + 21, fy + 1, 6, 1);
      rect(b, '#3f8f7c', x, fy + 3, w, 5); rect(b, '#5fb4a0', x, fy + 3, w, 1); rect(b, '#2c6a5c', x, fy + 7, w, 1);
    }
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
    const zb = zoomBox(), scx = (SX + SW / 2) * s, scy = (SY + SH / 2) * s;
    stage.style.transform = `translate(${rw / 2 - scx * zb.z}px,${zb.top + zb.h / 2 - scy * zb.z}px) scale(${zb.z})`;
    stage._z = zb;
  }
  // where the TV screen sits when the camera is on it
  function zoomBox() {
    const rw = room.clientWidth, rh = room.clientHeight, navh = ui.navh(), sw = SW * s, sh = SH * s;
    const z = Math.min((rh - navh - 150) / sh, rw * .82 / sw);
    return { z, left: rw / 2 - sw * z / 2, top: navh + 18, w: sw * z, h: sh * z };
  }
  function placeFrame() {
    if (!frame || !stage._z) return;
    const { z, left, top, w, h } = stage._z, inset = s * z * .5;
    // the game's own embed is made for 621 x 513, so it is kept at that size and scaled to fill the screen: no scroll bar
    const fw = w - 2 * inset, fh = h - 2 * inset, k = Math.min(fw / 621, fh / 513);
    Object.assign(frame.style, { left: left + inset + (fw - 621 * k) / 2 + 'px', top: top + inset + (fh - 513 * k) / 2 + 'px', width: '621px', height: '513px', transformOrigin: '0 0', transform: `scale(${k})` });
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
      frame = document.createElement('iframe'); frame.className = 'tvf'; frame.setAttribute('scrolling', 'no'); frame.title = gm.title; frame.allowFullscreen = true;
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
      const lift = LIFT * ease(t.a); if (x >= t.x - 1 && x < t.x + t.w && y >= shelfY + lift - FH * t.k - 3 && y <= shelfY + lift + 3) return i;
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
  // a tape front on the sharp layer: the pixel case, then the game's label picture on top, as it is
  function face(t, x, y, w, h) {
    h2.drawImage(t.face, x, y, w, h);
    if (t.gm.img && t.gm.img.naturalWidth >= 144) { const sx = w / FW, sy = h / FH; h2.drawImage(t.gm.img, 16, 24, 128, 128, x + LBL.x * sx, y + LBL.y * sy, LBL.s * sx, LBL.s * sy); }
  }
  // draw something turned a quarter left (lying down), centred on cx, cy; w and h are its size on screen
  function lying(cx, cy, w, h, fn) { h2.save(); h2.translate(cx, cy); h2.rotate(-Math.PI / 2); fn(-h / 2, -w / 2, h, w); h2.restore(); }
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
      const h = R(FH * t.k), y = shelfY + R(LIFT * ease(t.a)) - h, sw = R(t.sw), fw = R(t.fw), x0 = R(t.x + GAP / 2);
      if (t.a > .02) { h2.globalAlpha = .35 * ease(t.a); h2.fillStyle = '#000'; h2.fillRect(x0 + 2, y + 3, sw + fw, h); h2.globalAlpha = 1; }
      if (sw > 0) { h2.drawImage(t.spine, x0, y, sw, h); if (t.a > .02) { h2.globalAlpha = .45 * ease(t.a); h2.fillStyle = '#000'; h2.fillRect(x0, y, sw, h); h2.globalAlpha = 1; } }
      if (fw > 0) face(t, x0 + sw, y, fw, h);
      if (i === kb) { h2.fillStyle = P.pink; const ww = sw + fw; for (let k = 0; k < ww + 3; k += 2) { h2.fillRect(x0 - 2 + k, y - 2, 1, 1); h2.fillRect(x0 - 2 + k, y + h + 1, 1, 1); } for (let k = 0; k < h + 3; k += 2) { h2.fillRect(x0 - 2, y - 2 + k, 1, 1); h2.fillRect(x0 + ww + 1, y - 2 + k, 1, 1); } }
    });
  }
  // the tape on its way between the shelf and the TV; p runs 0 to 1 going in, 1 to 0 coming out
  function drawFlyer() {
    if (fly < 0 || p <= 0 || p >= .999) return;
    const t = tapes[fly], scx = slotX + SLOT_W / 2;
    const restX = t.x + GAP / 2 + (st === 'eject' ? 0 : t.sw), startX = restX + FW / 2, startY = shelfY + LIFT - FH / 2;
    const endY = slotY - FW * L / 2 - 1;
    if (p < .45) {
      const e = ease(p / .45), x = lerp(startX, scx, e), y = lerp(startY, endY, e) - 14 * Math.sin(Math.PI * e), k = lerp(1, L, e), rot = -Math.PI / 2 * e;
      h2.save(); h2.translate(R(x), R(y)); h2.rotate(rot); face(t, R(-FW * k / 2), R(-FH * k / 2), R(FW * k), R(FH * k)); h2.restore();
      return;
    }
    const w = R(FH * L), x0 = R(scx - w / 2);
    if (p < .65) {
      const th = ease((p - .45) / .2) * Math.PI / 2, fh = R(FW * L * Math.cos(th)), sh = Math.max(1, R(SPW * L * Math.sin(th))), yb = slotY + 2;
      if (fh > 0) lying(x0 + w / 2, yb - sh - fh / 2, w, fh, (a, b, c, d) => face(t, a, b, c, d));
      lying(x0 + w / 2, yb - sh / 2, w, sh, (a, b, c, d) => h2.drawImage(t.spine, a, b, c, d));
      return;
    }
    if (p < .85) {
      const c = ease((p - .65) / .2), ww = R(w * (1 - .12 * c)), hh = Math.max(1, R(lerp(SPW * L, 2, c)));
      lying(scx, slotY + 1.5, ww, hh, (a, b, cc, d) => h2.drawImage(t.spine, a, b, cc, d));
      h2.globalAlpha = .85 * c; h2.fillStyle = '#07070b'; h2.fillRect(R(scx - ww / 2), R(slotY + 1.5 - hh / 2), ww, hh); h2.globalAlpha = 1;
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
        const lines = wrap(hv.title, w - 4).slice(0, 3), y0 = y + 7 + (3 - lines.length) * 4;
        rect(g, hv.color, x + 4, y + 3, w - 8, 1);
        lines.forEach((l, k) => text(g, l, x + (w - tw(l)) / 2, y0 + k * 9, '#ffe3ec'));
        if (blink) { const s = '> INSERT'; text(g, s, x + (w - tw(s)) / 2, y + h - 10, P.pink); }
      } else {
        // a little tape icon, and INSERT TAPE blinking under it
        rect(g, '#5d6fb8', x + w / 2 - 6, y + 8, 13, 8); rect(g, P.screen, x + w / 2 - 4, y + 11, 9, 3); px(g, '#5d6fb8', x + w / 2 - 2, y + 12); px(g, '#5d6fb8', x + w / 2 + 2, y + 12);
        if (blink) { text(g, 'INSERT', x + (w - tw('INSERT')) / 2, y + 23, '#8ea2e8'); text(g, 'TAPE', x + (w - tw('TAPE')) / 2, y + 33, '#8ea2e8'); }
      }
    };
    const card = () => {
      rect(g, P.screen, x, y, w, h); for (let j = 1; j < h; j += 2) rect(g, P.scan, x, y + j, w, 1);
      if (!gm) return;
      rect(g, gm.color, x, y, w, 4);
      const lines = wrap(gm.title, w - 4).slice(0, 3);
      lines.forEach((l, k) => text(g, l, x + (w - tw(l)) / 2, y + 7 + (3 - lines.length) * 4 + k * 9, '#ffffff'));
      if (reduce || (time % .8) < .55) text(g, '> PLAY', x + (w - tw('> PLAY')) / 2, y + h - 10, P.pink);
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
  function drawDynamic(time, dt) {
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
    // the guinea pig: sits and bobs, wanders about the floor, and now and then hops into the wheel in its cage for a quick run
    const inWheel = pig.mode === 'wheel' || pig.mode === 'in' || pig.mode === 'out';
    if (!reduce) {
      const go = (tx, ty, next) => Object.assign(pig, { mode: 'walk', tx, ty, next, dir: tx > pig.x ? 1 : -1 });
      if (pig.mode === 'sit' && time > pig.until) {
        if (pig.trips < 1 || Math.random() < .35) go(cage.door, fy + 3, 'in');
        else {
          let tx; do { tx = 8 + Math.random() * (W - 26); } while (Math.abs(tx - pig.x) < 30);
          go(tx, tx < cage.door + 4 ? fy + 10 + Math.random() * 4 : fy + 3 + Math.random() * 11, 'sit');
        }
      } else if (pig.mode === 'walk') {
        const dx = pig.tx - pig.x, dy = pig.ty - pig.y, d = Math.hypot(dx, dy), v = 13 * dt;
        if (d > v) { pig.x += dx / d * v; pig.y += dy / d * v; }
        else if (pig.next === 'in') Object.assign(pig, { x: pig.tx, y: pig.ty, mode: 'in', t: 0, dir: -1, trips: pig.trips + 1 });
        else Object.assign(pig, { x: pig.tx, y: pig.ty, mode: 'sit', until: time + 3 + Math.random() * 5 });
      } else if (pig.mode === 'in' || pig.mode === 'out') {
        pig.t += dt / .55;
        if (pig.t >= 1) { if (pig.mode === 'in') Object.assign(pig, { mode: 'wheel', until: time + 2.5 + Math.random() * 2 }); else Object.assign(pig, { mode: 'sit', x: cage.door, y: fy + 3, dir: 1, until: time + 1.5 + Math.random() * 2 }); }
      } else if (pig.mode === 'wheel' && time > pig.until) Object.assign(pig, { mode: 'out', t: 0, dir: 1 });
    }
    // the wheel: rim, spokes turning while she runs, and its stand
    const { wx: wcx, wy: wcy } = cage, WR = 9;
    if (pig.mode === 'wheel') cage.ang -= dt * 9;
    rect(g, '#8d8ca8', wcx - 1, wcy, 2, fy + 2 - wcy); rect(g, '#8d8ca8', wcx - 4, fy + 2, 9, 1);
    for (let a = 0; a < 6.283; a += .06) { px(g, '#ff91af', wcx + Math.cos(a) * WR, wcy + Math.sin(a) * WR); }
    for (let k = 0; k < 4; k++) { const a = cage.ang + k * Math.PI / 4; for (let r = -WR + 1; r < WR; r += 1) px(g, '#b35a78', wcx + Math.cos(a) * r, wcy + Math.sin(a) * r); }
    for (let a = 0; a < 6.283; a += .5) px(g, '#ffc2d4', wcx + Math.cos(a + cage.ang) * WR, wcy + Math.sin(a + cage.ang) * WR);
    const drawPig = () => {
      const walking = pig.mode === 'walk' || pig.mode === 'wheel' || pig.mode === 'in' || pig.mode === 'out';
      const fps = pig.mode === 'wheel' ? 14 : 7, blink = !reduce && !walking && (time % 4.3) > 4.1;
      let rows = walking ? (Math.floor(time * fps) % 2 ? PIG_STEP : PIG) : blink ? PIG_BLINK : PIG;
      if (pig.dir < 0) rows = flip(rows);
      let x = pig.x, y = pig.y;
      const ix = wcx - 5, iy = wcy + WR - 7;
      if (pig.mode === 'wheel') { x = ix; y = iy; }
      else if (pig.mode === 'in' || pig.mode === 'out') { const u = pig.mode === 'in' ? pig.t : 1 - pig.t; x = lerp(cage.door, ix, u); y = lerp(fy + 3, iy, u) - 7 * Math.sin(Math.PI * Math.min(1, pig.t * 1.4)); }
      const bob = reduce ? 0 : walking ? (Math.floor(time * fps) % 2) : (Math.floor(time * 2.2) % 2);
      sprite(g, rows, PIG_PAL, x, y - bob);
    };
    if (inWheel) drawPig();
    // cage bars in front
    { const { x, y, w } = cage;
      g.globalAlpha = .6; for (let bx2 = x + 3; bx2 < x + w - 3; bx2 += 3) rect(g, '#8d8ca8', bx2, y + 2, 1, fy + 3 - y - 2); g.globalAlpha = 1;
      rect(g, '#b9b8d0', x, y, w, 1); rect(g, '#8d8ca8', x, y + 1, w, 1);
      rect(g, '#b9b8d0', x, y + 2, 1, fy + 1 - y);
      rect(g, '#b9b8d0', x + w - 1, y, 1, fy + 3 - y);
    }
    if (!inWheel) drawPig();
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
    if (hv) { const t = hv; blob(t.x + (t.sw + t.fw) / 2, shelfY + LIFT - FH * t.k / 2, 22, t.gm.color, .3 * ease(t.a)); }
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
    drawDynamic(time, dt); drawScreen(time);
    h2.setTransform(1, 0, 0, 1, 0, 0); h2.clearRect(0, 0, hic.width, hic.height); h2.setTransform(HS, 0, 0, HS, 0, 0); h2.imageSmoothingEnabled = false;
    drawShelf(); drawFlyer(); drawGlow(time); placeCaption();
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
