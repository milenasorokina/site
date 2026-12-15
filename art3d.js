// 3D gallery for the Art page: a ring-shaped corridor you walk round.
// Loaded only when the 3D view is opened.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const OUT = 12, IN = 7.4, WALL_H = 3.6;   // outer wall, inner wall, wall height
const WALK = 9.7, EYE = 1.55;              // the path you walk along
const SLOT = 2.5 / 12;                     // angle between two pieces on the outer wall
const AHEAD = .32;                         // how far along the corridor you look
const DIR = -1;                            // walk round the ring this way (forward = scroll down / next)
const ART_Y = 1.6, ART_H = 1.45, IN_H = 1.3, MAX_W = 2.15;
const C = { bg: '#11151f', floor: '#2a2a2e', outer: '#e9e7e1', inner: '#e2e0da' };
const SET = { kicker: 'You are walking through', title: 'Psychological Disorders', sub: 'IB Visual Arts exhibition' };
const DIV_W = 2.2, DIV_H = WALL_H, DIV_Y = WALL_H / 2;   // the title wall at the start of each set, floor to top
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mod = (n, m) => ((n % m) + m) % m;

function canvasTex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

// a soft round pool of light on the wall behind each piece
function lampTexture() {
  const W = 256, H = 320, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const oval = (rx, ry) => { g.beginPath(); g.ellipse(W / 2, H / 2, rx, ry, 0, 0, Math.PI * 2); g.fill(); };
  g.filter = 'blur(22px)'; g.fillStyle = 'rgba(255,241,214,.45)'; oval(W / 2 - 34, H / 2 - 30);
  g.filter = 'blur(12px)'; g.fillStyle = '#ffffff'; oval(W / 2 - 56, H / 2 - 50);
  return canvasTex(c);
}
// pool of light on the floor in front of each piece
function poolTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,232,194,1)'); gr.addColorStop(1, 'rgba(255,232,194,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return canvasTex(c);
}
// faint shadow the piece casts on the wall
function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); g.filter = 'blur(9px)'; g.fillStyle = 'rgba(40,34,26,.6)'; g.fillRect(22, 24, 84, 86); return canvasTex(c);
}
// the small caption under each piece: text only, straight on the wall
function labelTexture(w) {
  const W = 640, H = 132, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#1b1a17'; g.font = '700 40px "Schibsted Grotesk", sans-serif'; g.fillText(w.title, 2, 44);
  g.fillStyle = '#6f6a62'; g.font = '400 31px "Schibsted Grotesk", sans-serif';
  g.fillText([w.theme, w.year].filter(Boolean).join(', '), 2, 98);
  return canvasTex(c);
}

// the dark title wall that opens a set: its number, name, what it is and its years
function dividerTexture(S) {
  const W = 760, H = Math.round(W * DIV_H / DIV_W), c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), pad = 72;
  g.fillStyle = '#1b1a17'; g.fillRect(0, 0, W, H);
  const spaced = (t, x, y, sp) => { for (const ch of t) { g.fillText(ch, x, y); x += g.measureText(ch).width + sp; } };
  // the name, wrapped to the width of the wall
  let size = 136; const words = S.title.toUpperCase().split(' '); let lines;
  for (;;) {
    g.font = '800 ' + size + 'px "Big Shoulders Display", sans-serif'; lines = [''];
    for (const w of words) { const t = (lines[lines.length - 1] + ' ' + w).trim(); if (g.measureText(t).width > W - 2 * pad && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = t; }
    if (lines.every(l => g.measureText(l).width <= W - 2 * pad) || size < 70) break; size -= 6;
  }
  // the block sits a little above eye level
  const blockH = 7 + 46 + lines.length * size * .92 + (S.sub ? 76 : 0);
  let y = Math.round(H * .4 - blockH / 2);
  g.fillStyle = 'rgba(233,231,225,.55)'; g.fillRect(pad, y, 74, 5);
  y += 46 + size * .82; g.fillStyle = '#ffffff';
  lines.forEach(l => { g.fillText(l, pad - 4, y); y += size * .92; });
  if (S.sub) { g.fillStyle = 'rgba(255,255,255,.72)'; g.font = '400 30px "Schibsted Grotesk", sans-serif'; g.fillText(S.sub, pad, y + 30); }
  g.fillStyle = 'rgba(255,255,255,.5)'; g.font = '700 24px "Schibsted Grotesk", sans-serif';
  const by = Math.round(H * .66), n = S.works.length;
  g.fillRect(pad, by - 52, W - 2 * pad, 1);
  spaced((n + (n === 1 ? ' WORK' : ' WORKS')), pad, by, 4);
  if (S.years) { g.textAlign = 'right'; g.fillText(S.years, W - pad, by); g.textAlign = 'left'; }
  return canvasTex(c);
}

export async function mount(stage, works, ui, setsIn) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { await Promise.all([document.fonts.load('700 40px "Schibsted Grotesk"'), document.fonts.load('800 100px "Big Shoulders Display"')]) } catch (e) {}

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  stage.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(C.bg);
  scene.fog = new THREE.Fog(C.bg, 8, 24);
  const camera = new THREE.PerspectiveCamera(62, 1, .1, 60);

  const basic = o => new THREE.MeshBasicMaterial(o);
  const floor = new THREE.Mesh(new THREE.RingGeometry(IN - .2, OUT + .2, 160), basic({ color: C.floor }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const outerWall = new THREE.Mesh(new THREE.CylinderGeometry(OUT, OUT, WALL_H, 160, 1, true), basic({ color: C.outer, side: THREE.BackSide }));
  outerWall.position.y = WALL_H / 2; scene.add(outerWall);
  const innerMat = basic({ color: C.inner, side: THREE.FrontSide, transparent: true });
  const innerWall = new THREE.Mesh(new THREE.CylinderGeometry(IN, IN, WALL_H, 120, 1, true), innerMat);
  innerWall.position.y = WALL_H / 2; scene.add(innerWall);

  const lampTex = lampTexture(), poolTex = poolTexture(), shadowTex = shadowTexture();
  const LAMP = .9, SHADOW = .35;
  const lampMat = basic({ map: lampTex, transparent: true, opacity: LAMP, depthWrite: false });
  const innerLampMat = basic({ map: lampTex, transparent: true, opacity: LAMP, depthWrite: false });
  const poolMat = basic({ map: poolTex, transparent: true, opacity: .16, depthWrite: false });
  const shadowMat = basic({ map: shadowTex, transparent: true, opacity: SHADOW, depthWrite: false });
  const innerShadowMat = basic({ map: shadowTex, transparent: true, opacity: SHADOW, depthWrite: false });

  // which piece hangs where. One lap of the corridor: each set opens with a dark title wall,
  // then its pieces, most on the outer wall and every third on the inner wall; the lap repeats forever
  const yearsOf = ws => { const y = ws.map(w => +w.year).filter(Boolean); if (!y.length) return ''; const a = Math.min(...y), b = Math.max(...y); return a === b ? '' + a : a + '–' + b; };
  const sets = (setsIn && setsIn.length ? setsIn : [SET]).map((S, i) => ({ ...S, works: works.filter(w => (w.set || 0) === i) })).filter(S => S.works.length);
  const outerSeq = [], innerSeq = [], slotSet = [];
  sets.forEach((S, si) => {
    S.years = yearsOf(S.works);
    const nIn = Math.floor(S.works.length / 3), outs = S.works.slice(0, S.works.length - nIn), ins = S.works.slice(S.works.length - nIn);
    if (sets.length > 1) { outerSeq.push({ div: si }); innerSeq.push(null); slotSet.push(si); }
    outs.forEach((w, j) => { outerSeq.push({ work: w }); innerSeq.push(j % 2 === 0 && j / 2 < ins.length ? ins[j / 2] : null); slotSet.push(si); });
  });
  const P = outerSeq.length;
  const workAt = (k, inner) => inner ? innerSeq[mod(k, P)] : (outerSeq[mod(k, P)].work || null);
  const divTex = sets.map(S => dividerTexture(S));

  const loader = new THREE.TextureLoader(), maxAniso = renderer.capabilities.getMaxAnisotropy();
  let pending = works.length;
  works.forEach(w => {
    w.tex = loader.load(w.src, () => { pending--; }, undefined, () => { pending--; });
    w.tex.colorSpace = THREE.SRGBColorSpace; w.tex.anisotropy = maxAniso; w.alpha = /\.(webp|png)(\?|$)/i.test(w.src);
    w.label = labelTexture(w);
  });
  const sizeOf = (w, maxH) => { const ratio = w.aspect || 1.3; let h = maxH, wd = h * ratio; if (wd > MAX_W) { wd = MAX_W; h = wd / ratio; } return [wd, h]; };
  // where a slot sits on its wall, and which way it faces
  const slotAngle = (k, inner) => DIR * (k * SLOT + (inner ? .04 : 0));
  const slotRadius = inner => inner ? IN + .03 : OUT - .03;

  function makeSlot(isInner) {
    const g = new THREE.Group();
    const lamp = new THREE.Mesh(new THREE.PlaneGeometry(isInner ? 2.3 : 2.5, isInner ? 2.8 : 3), isInner ? innerLampMat : lampMat);
    lamp.position.set(0, 1.8, .01); lamp.renderOrder = 1; g.add(lamp);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), isInner ? innerShadowMat : shadowMat);
    shadow.renderOrder = 2; g.add(shadow);
    const artMat = basic({ color: 0xffffff, transparent: isInner });
    const art = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), artMat);
    art.renderOrder = 3; g.add(art);
    const labMat = basic({ transparent: true, depthWrite: false });
    const label = new THREE.Mesh(new THREE.PlaneGeometry(.95, .95 * 132 / 640), labMat);
    label.renderOrder = 3; g.add(label);
    let div = null, divMat = null;
    if (!isInner) {
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2), poolMat);
      pool.rotation.x = -Math.PI / 2; pool.position.set(0, .02, 1.1); g.add(pool);
      divMat = basic({ color: 0xffffff });
      const dg = new THREE.PlaneGeometry(DIV_W, DIV_H, 24, 1), dp = dg.attributes.position;
      for (let v = 0; v < dp.count; v++) { const x = dp.getX(v); dp.setZ(v, OUT - Math.sqrt(OUT * OUT - x * x)); } // follow the curve of the wall
      div = new THREE.Mesh(dg, divMat);
      div.position.set(0, DIV_Y, .03); div.renderOrder = 3; div.visible = false; g.add(div);
    }
    scene.add(g);
    return { g, art, artMat, label, labMat, shadow, div, divMat, work: undefined, key: undefined, inner: isInner };
  }
  function hang(s, k, maxH) {
    const e = s.inner ? innerSeq[mod(k, P)] : outerSeq[mod(k, P)];
    const w = s.inner ? e : e.work || null, isDiv = !s.inner && e.div !== undefined;
    s.g.visible = !!(w || isDiv); s.art.userData.k = k; s.art.userData.inner = s.inner;
    if (s.key === e || !e) return;
    s.key = e; s.work = w;
    s.art.visible = s.label.visible = !!w; if (s.div) s.div.visible = isDiv;
    if (isDiv) {
      s.divMat.map = divTex[e.div]; s.divMat.needsUpdate = true;
      s.shadow.visible = false;
      return;
    }
    const [wd, h] = sizeOf(w, maxH);
    s.art.scale.set(wd, h, 1); s.art.position.set(0, ART_Y, .03);
    s.shadow.scale.set(wd * 1.14, h * 1.14, 1); s.shadow.position.set(.06, ART_Y - .08, .02);
    s.artMat.map = w.tex; s.artMat.transparent = s.inner || !!w.alpha; s.artMat.needsUpdate = true;
    s.shadow.visible = !w.alpha;
    s.labMat.map = w.label; s.labMat.needsUpdate = true;
    s.label.position.set(-wd / 2 + .475, ART_Y - h / 2 - .2, .03);
    s.art.userData.work = w;
  }
  const RANGE = [-4, 12];
  const outerSlots = [], innerSlots = [];
  for (let i = RANGE[0]; i <= RANGE[1]; i++) { outerSlots.push(makeSlot(false)); innerSlots.push(makeSlot(true)); }

  // walking state: s grows as you walk forward
  const st = { at: -.3, target: -.3, moved: 0 };
  let focus = null; // { k, inner, work } while looking closer at one piece
  const intro = { phase: reduce ? 'done' : 'wait', t0: 0, from: 0, to: 0 };
  const pointer = new THREE.Vector2();
  const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3(), wantPos = new THREE.Vector3(), wantTgt = new THREE.Vector3();
  let first = true;

  // caption and hints in the page: the name of the set you are in, hidden while looking closer
  let shownKey = '';
  function caption() {
    const S = sets[slotSet[mod(Math.round((st.at + .3) / SLOT), P)]] || sets[0];
    const key = focus ? 'f' : 'w' + sets.indexOf(S);
    if (key === shownKey) return; shownKey = key;
    if (focus) { ui.caption(null); ui.hint(['Arrows move along the wall', 'Click the painting to open it', 'Esc or click away to step back']); return; }
    ui.caption(S.kicker || SET.kicker, S.title, [S.sub, S.years].filter(Boolean).join(' · '));
    ui.hint(['Scroll or drag to walk round', 'Click a painting to look closer']);
  }
  function setFocus(f) {
    const was = !!focus; focus = f;
    if (f) { st.target = f.k * SLOT - (f.inner ? .5 : .3); st.moved = performance.now(); }
    if (was !== !!f) ui.focus(!!f);
  }
  function go(d) {
    st.moved = performance.now();
    if (focus) {
      // slide along the same wall to the next piece that hangs there
      for (let j = 1; j <= P * 2; j++) {
        const k = focus.k + d * j, w = workAt(k, focus.inner);
        if (w) { setFocus({ k, inner: focus.inner, work: w }); return; }
      }
      return;
    }
    const k = Math.round((st.target + .3) / SLOT) + d;
    st.target = k * SLOT - .3;
  }
  function stepBack() { if (focus) { setFocus(null); st.moved = performance.now(); } }

  // input
  const el = renderer.domElement, ray = new THREE.Raycaster();
  el.style.cursor = 'grab'; el.style.touchAction = 'none';
  const arts = () => outerSlots.concat(innerSlots).filter(s => s.g.visible && s.art.visible && s.work).map(s => s.art);
  function pick(e) {
    const r = el.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera);
    const hit = ray.intersectObjects(arts(), false)[0];
    if (!hit) return null;
    if (hit.object.material.transparent && hit.object.material.opacity < .5) return null;
    const u = hit.object.userData; return { k: u.k, inner: u.inner, work: u.work };
  }
  const same = (a, b) => a && b && a.k === b.k && a.inner === b.inner;
  let drag = null;
  el.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, t: st.target, lx: e.clientX, lt: e.timeStamp, v: 0, moved: 0 }; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    if (e.pointerType !== 'touch') pointer.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    if (drag) {
      const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(e.clientY - drag.y));
      if (drag.moved > 6 && !focus) {
        st.target = drag.t - dx * .0032; st.moved = performance.now();
        const dt = Math.max(1, e.timeStamp - drag.lt); drag.v = (e.clientX - drag.lx) / dt; drag.lx = e.clientX; drag.lt = e.timeStamp;
        el.style.cursor = 'grabbing';
      }
      ui.pill(null); return;
    }
    if (e.pointerType === 'touch' || intro.phase !== 'done') return;
    const o = pick(e);
    el.style.cursor = o ? 'pointer' : (focus ? 'zoom-out' : 'grab');
    ui.pill(o ? (same(o, focus) ? 'Open the painting' : 'Look closer') : null, e);
  });
  el.addEventListener('pointerleave', () => { ui.pill(null); pointer.set(0, 0); });
  el.addEventListener('pointerup', e => {
    if (!drag) return; const d = drag; drag = null; el.style.cursor = 'grab';
    if (d.moved > 6) {
      if (focus) { if (Math.abs(e.clientX - d.x) > 40) go(e.clientX < d.x ? 1 : -1); }
      else st.target -= Math.max(-3, Math.min(3, d.v)) * .45;
      return;
    }
    if (intro.phase !== 'done') return;
    const o = pick(e);
    if (o && same(o, focus)) ui.open(works.indexOf(focus.work));
    else if (o) { setFocus(o); ui.pill(null); }
    else stepBack();
  });
  let wheelLock = 0;
  el.addEventListener('wheel', e => {
    e.preventDefault();
    const d = e.deltaMode === 1 ? (e.deltaY + e.deltaX) * 16 : e.deltaY + e.deltaX;
    if (focus) { const now = performance.now(); if (Math.abs(d) > 20 && now > wheelLock) { go(d > 0 ? 1 : -1); wheelLock = now + 650; } return; }
    st.target += 9e-4 * Math.max(-120, Math.min(120, d)); st.moved = performance.now();
  }, { passive: false });
  const onKey = e => {
    if (!stage.isConnected || document.querySelector('dialog[open]')) return;
    const r = stage.getBoundingClientRect(); if (!r.height || r.bottom < 80 || r.top > innerHeight - 80) return;
    if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
    else if (e.key === 'Escape') stepBack();
  };
  addEventListener('keydown', onKey);

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = camera.aspect < .8 ? 74 : 62; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(stage); resize();

  let visible = true, raf = 0, last = performance.now(), alive = true;
  const kick = () => { if (alive && visible && !document.hidden && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }); io.observe(stage);
  document.addEventListener('visibilitychange', kick);

  const ang = s => DIR * s;
  function frame(now) {
    raf = 0; if (!alive || !visible || document.hidden) return;
    const dt = Math.min(1 / 30, (now - last) / 1000); last = now;

    // entrance: start in the middle of the round room, then glide out into the corridor
    let k = 1;
    if (intro.phase === 'wait') {
      if (!intro.t0) { intro.t0 = now; intro.to = st.target; intro.from = intro.to - 5; }
      st.at = intro.from; k = 0;
      if (pending <= 0 || now - intro.t0 > 6000) { intro.phase = 'run'; intro.t0 = now; ui.ready(); }
    } else if (intro.phase === 'run') {
      k = Math.min(1, (now - intro.t0) / 5000);
      st.at = intro.from + (intro.to - intro.from) * (1 - (1 - k) ** 3);
      if (st.moved > intro.t0) { st.target = st.at + (st.target - intro.to); intro.phase = 'done'; }
      else if (k >= 1) intro.phase = 'done';
    } else {
      if (!focus && !reduce && now - st.moved > 4000) st.target += .06 * dt * .25;
      st.at += (st.target - st.at) * Math.min(1, (focus ? 3.2 : 2.4) * dt);
    }

    const s = st.at, bob = reduce ? 0 : .012 * Math.sin(1.4 * now / 1000);
    const a = ang(s), look = ang(s + AHEAD) + .25 * pointer.x;
    if (focus) {
      // stand in front of the piece; when it changes the camera slides along the wall
      const o = slotAngle(focus.k, focus.inner), r = slotRadius(focus.inner), n = focus.inner ? 1 : -1;
      const [wd, h] = sizeOf(focus.work, focus.inner ? IN_H : ART_H);
      const vt = Math.tan(camera.fov * Math.PI / 360), ht = vt * camera.aspect;
      const dist = Math.max(2.2, h * 1.3 / (2 * vt) + .4, wd * 1.2 / (2 * ht));
      wantTgt.set(Math.sin(o) * r, ART_Y - .12, Math.cos(o) * r);
      wantPos.set(Math.sin(o) * (r + n * dist), ART_Y + .05, Math.cos(o) * (r + n * dist));
    } else {
      wantPos.set(Math.sin(a) * WALK, EYE + bob, Math.cos(a) * WALK);
      wantTgt.set(Math.sin(look) * WALK, 1.5 + .25 * pointer.y, Math.cos(look) * WALK);
    }
    if (first && intro.phase === 'done') { camPos.copy(wantPos); camTgt.copy(wantTgt); ui.ready(); }
    else if (intro.phase === 'wait') {
      const r0 = WALK / Math.sqrt(10), off = DIR * Math.atan(3);
      camPos.set(Math.sin(a - off) * r0, EYE, Math.cos(a - off) * r0);
      camTgt.set(Math.sin(look - off) * r0, 1.5, Math.cos(look - off) * r0);
    } else {
      const f = Math.min(1, dt * (focus ? 3 : 1 + 1.8 * k * k));
      camPos.lerp(wantPos, f); camTgt.lerp(wantTgt, f);
      // keep the camera on its circle while it slides, so it doesn't cut through the corridor
      if (!focus) { const rr = Math.hypot(camPos.x, camPos.z); if (intro.phase === 'done' && rr > 1) { const want = Math.hypot(wantPos.x, wantPos.z); camPos.x *= want / rr; camPos.z *= want / rr; } }
    }
    first = false;
    camera.position.copy(camPos); camera.lookAt(camTgt);

    // the inner wall only appears once you are out in the corridor
    const op = smooth(IN + .2, IN + 1.8, Math.hypot(camPos.x, camPos.z));
    innerMat.opacity = op; innerWall.visible = op > .01;
    innerLampMat.opacity = LAMP * op; innerShadowMat.opacity = SHADOW * op;

    // hang the pieces in the slots around where you are standing
    const base = Math.floor(s / SLOT);
    for (let i = 0; i < outerSlots.length; i++) {
      const kk = base + RANGE[0] + i;
      const so = outerSlots[i], o = slotAngle(kk, false);
      so.g.position.set(Math.sin(o) * slotRadius(false), 0, Math.cos(o) * slotRadius(false)); so.g.rotation.y = o + Math.PI;
      hang(so, kk, ART_H);
      const si = innerSlots[i], oi = slotAngle(kk, true);
      si.g.position.set(Math.sin(oi) * slotRadius(true), 0, Math.cos(oi) * slotRadius(true)); si.g.rotation.y = oi;
      hang(si, kk, IN_H);
      if (si.work) { si.artMat.opacity = op; si.labMat.opacity = op; }
    }

    renderer.render(scene, camera);
    if (intro.phase !== 'wait') caption();
    raf = requestAnimationFrame(frame);
  }
  kick();

  return {
    go, stepBack,
    replay() {
      if (reduce) return;
      setFocus(null); intro.phase = 'wait'; intro.t0 = 0; shownKey = ''; ui.caption(null); ui.veil();
    },
    destroy() {
      alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', kick);
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => m.dispose()); });
      works.forEach(w => { w.tex && w.tex.dispose(); w.label && w.label.dispose(); }); divTex.forEach(t => t.dispose());
      lampTex.dispose(); poolTex.dispose(); shadowTex.dispose();
      renderer.dispose(); renderer.domElement.remove();
    }
  };
}
