// 3D gallery room for the Art page. Loaded only when the 3D view is opened.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const R = 11;            // wall radius
const WALL_H = 5.3;      // wall height
const EYE = 2.55;        // camera height when walking
const HANG = 2.85;       // centre height of the paintings
const LOOK_AHEAD = 0.8;  // radians between the camera and the wall point it looks at
const PAPER = '#f1f0ec';

const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutBack = t => { const c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

function radial(size, stops) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function wrapLines(g, text, maxW) {
  const words = text.split(' '), lines = []; let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { lines.push(line); line = w } else line = t }
  if (line) lines.push(line); return lines;
}

function labelTexture(work) {
  const W = 640, H = 230, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#fbfaf7'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#1b1a17'; g.font = '800 64px "Big Shoulders Display", sans-serif'; g.fillText(work.title.toUpperCase(), 28, 78);
  g.fillStyle = '#1b1a17'; g.font = '700 30px "Schibsted Grotesk", sans-serif'; g.fillText(work.theme, 28, 124);
  g.fillStyle = '#6b665e'; g.font = '400 25px "Schibsted Grotesk", sans-serif';
  wrapLines(g, work.detail, W - 56).slice(0, 2).forEach((l, i) => g.fillText(l, 28, 166 + i * 32));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function titleCardTexture(count) {
  const W = 900, H = 1100, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#f4f2ed'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#1b1a17'; g.font = '800 260px "Big Shoulders Display", sans-serif'; g.fillText('ART', 70, 330);
  g.font = '800 78px "Big Shoulders Display", sans-serif';
  ['THE INSIDE OF', 'A CONDITION'].forEach((l, i) => g.fillText(l, 74, 470 + i * 84));
  g.fillStyle = '#55524c'; g.font = '400 40px "Schibsted Grotesk", sans-serif';
  ['A series for my IB Visual Arts', 'exhibition, 2023 – 2025.', 'Each piece looks at one', 'psychological condition.'].forEach((l, i) => g.fillText(l, 76, 690 + i * 56));
  g.fillStyle = '#ff91af'; g.fillRect(76, 960, 90, 10);
  g.fillStyle = '#1b1a17'; g.font = '700 38px "Schibsted Grotesk", sans-serif'; g.fillText(count + ' WORKS', 76, 1040);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export async function mount(stage, works, ui) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { await Promise.all([document.fonts.load('800 60px "Big Shoulders Display"'), document.fonts.load('700 30px "Schibsted Grotesk"')]) } catch (e) {}

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  stage.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PAPER);
  scene.fog = new THREE.Fog(PAPER, 14, 30);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 80);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d3c8, 2.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.1); sun.position.set(4, 12, 3); scene.add(sun);

  // room
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, WALL_H, 128, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xeeede8, side: THREE.BackSide }));
  wall.position.y = WALL_H / 2; scene.add(wall);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(R, 128), new THREE.MeshBasicMaterial({ color: 0xffffff, map: radial(1024, [[0, '#d6d2ca'], [.7, '#dcd8d0'], [.97, '#e6e3dc'], [1, '#cfcbc2']]) }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const rug = new THREE.Mesh(new THREE.RingGeometry(R - 1.6, R, 128), new THREE.MeshBasicMaterial({ map: radial(512, [[0, 'rgba(255,255,255,0)'], [.82, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,.55)']]), transparent: true, depthWrite: false }));
  rug.rotation.x = -Math.PI / 2; rug.position.y = .01; scene.add(rug);
  const skirting = new THREE.Mesh(new THREE.CylinderGeometry(R - .02, R - .02, .16, 128, 1, true), new THREE.MeshBasicMaterial({ color: 0xd8d4cb, side: THREE.BackSide }));
  skirting.position.y = .08; scene.add(skirting);

  const glowTex = radial(256, [[0, 'rgba(255,255,255,1)'], [.45, 'rgba(255,255,255,.85)'], [1, 'rgba(255,255,255,0)']]);
  const shadowTex = radial(256, [[0, 'rgba(40,36,30,.30)'], [.55, 'rgba(40,36,30,.12)'], [1, 'rgba(40,36,30,0)']]);
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const items = [{ card: true }, ...works];
  const step = Math.PI * 2 / items.length;
  const pickables = [];
  const groups = [];

  items.forEach((it, i) => {
    const a = i * step;
    const g = new THREE.Group();
    g.position.set(Math.cos(a) * (R - .3), HANG, Math.sin(a) * (R - .3));
    g.lookAt(0, HANG, 0);
    const holder = new THREE.Group(); g.add(holder);
    let w, h;
    if (it.card) { h = 2.9; w = h * 900 / 1100; }
    else { h = 2.3; w = h * (it.aspect || 1.3); if (w > 3.1) { w = 3.1; h = w / it.aspect } }

    const glow = new THREE.Mesh(new THREE.PlaneGeometry(w + 1.7, h + 2.1), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, opacity: .95 }));
    glow.position.z = .01; holder.add(glow);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(w + .5, h + .5), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
    shadow.position.set(.08, -.12, .02); holder.add(shadow);

    const front = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1 });
    const side = new THREE.MeshLambertMaterial({ color: 0x2a2723, transparent: true });
    const art = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), [side, side, side, side, front, side]);
    art.position.z = .06; holder.add(art);
    if (it.card) { front.map = titleCardTexture(works.length); front.needsUpdate = true; }
    else {
      front.color.set(0xe9e6df);
      loader.load(it.src, tex => { tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso; front.map = tex; front.color.set(0xffffff); front.needsUpdate = true; });
      art.userData.index = i;
      pickables.push(art);
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.35 * 230 / 640), new THREE.MeshBasicMaterial({ map: labelTexture(it), transparent: true }));
      lab.position.set(-w / 2 + .675, -h / 2 - .45, .04); holder.add(lab);
    }
    groups.push({ g, holder, w, h, a, mats: holder.children.map(m => m.material).flat() });
    scene.add(g);
  });

  // state
  let theta = -LOOK_AHEAD, thetaGoal = theta, mode = 'walk', focus = -1, lastInput = performance.now();
  let settled = false, introStart = performance.now(), introDur = reduce ? 600 : 3200;
  const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3();
  const goalPos = new THREE.Vector3(), goalTgt = new THREE.Vector3();
  const startPos = new THREE.Vector3(), startTgt = new THREE.Vector3();
  function setStart() {
    // high above the open roof, on the far side, looking across at the wall we will walk up to
    const ta = thetaGoal + LOOK_AHEAD;
    startPos.set(Math.cos(ta + Math.PI) * R * .35, 11, Math.sin(ta + Math.PI) * R * .35);
    startTgt.set(Math.cos(ta) * R * .7, 0, Math.sin(ta) * R * .7);
  }
  let rc = R * .42;

  function walkPose(th, outPos, outTgt) {
    outPos.set(Math.cos(th) * rc, EYE, Math.sin(th) * rc);
    const ta = th + LOOK_AHEAD;
    outTgt.set(Math.cos(ta) * R, HANG - .1, Math.sin(ta) * R);
  }
  function focusPose(i, outPos, outTgt) {
    const it = groups[i], d = Math.max(it.h * 1.35, it.w * 1.05 / camera.aspect * 1.35) + .9;
    outPos.set(Math.cos(it.a) * (R - .3 - d), HANG, Math.sin(it.a) * (R - .3 - d));
    outTgt.set(Math.cos(it.a) * R, HANG - .05, Math.sin(it.a) * R);
  }
  const nearest = () => { const ta = theta + LOOK_AHEAD; return ((Math.round(ta / step) % items.length) + items.length) % items.length; };

  // UI
  let shown = -2;
  function caption() {
    const i = mode === 'focus' ? focus : nearest();
    const key = i + mode;
    if (key === shown) return; shown = key;
    if (i === 0) ui.caption('You are standing in', 'Art, 2023 – 2025', works.length + ' works · drag to walk round');
    else { const w = items[i]; ui.caption(mode === 'focus' ? 'You are looking at' : 'You are walking past', w.title, w.theme + ' · ' + w.detail); }
    ui.hint(mode === 'focus' ? ['Click the painting to open it', 'Esc or click away to step back'] : ['Scroll or drag to walk round', 'Click a painting to look closer']);
  }
  function go(dir) {
    lastInput = performance.now();
    if (mode === 'focus') { focus = (focus + dir + items.length) % items.length; if (focus === 0) focus = (focus + dir + items.length) % items.length; return; }
    const cur = Math.round((thetaGoal + LOOK_AHEAD) / step);
    thetaGoal = (cur + dir) * step - LOOK_AHEAD;
  }
  function lookAt(i) { mode = 'focus'; focus = i; lastInput = performance.now(); ui.focus(true); }
  function stepBack() {
    if (mode !== 'focus') return;
    const g = groups[focus].a; const base = g - LOOK_AHEAD;
    theta = thetaGoal = theta + wrap(base - theta);
    mode = 'walk'; focus = -1; ui.focus(false); lastInput = performance.now();
  }

  // input
  const el = renderer.domElement, ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let down = null, moved = 0, hoverIdx = -1;
  function pick(e) {
    const r = el.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0];
    return hit ? hit.object.userData.index : -1;
  }
  el.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, th: thetaGoal }; moved = 0; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (down) {
      const dx = e.clientX - down.x; moved = Math.max(moved, Math.abs(dx) + Math.abs(e.clientY - down.y));
      if (moved > 6 && mode === 'walk') { thetaGoal = down.th - dx * .0045 * (900 / Math.max(500, el.clientWidth)); lastInput = performance.now(); }
      ui.pill(null); return;
    }
    if (e.pointerType === 'touch') return;
    hoverIdx = introDone() ? pick(e) : -1;
    el.style.cursor = hoverIdx > 0 ? 'pointer' : (mode === 'focus' ? 'zoom-out' : 'grab');
    ui.pill(hoverIdx > 0 ? (mode === 'focus' && hoverIdx === focus ? 'Open the painting' : 'Look closer') : null, e);
  });
  el.addEventListener('pointerleave', () => ui.pill(null));
  el.addEventListener('pointerup', e => {
    if (!down) return; const wasDrag = moved > 6; down = null;
    if (wasDrag || !introDone()) return;
    const i = pick(e);
    if (i > 0) { if (mode === 'focus' && i === focus) ui.open(i - 1); else lookAt(i); }
    else stepBack();
  });
  el.addEventListener('wheel', e => {
    e.preventDefault();
    if (mode === 'focus') { if (Math.abs(e.deltaY) > 30) stepBack(); return; }
    thetaGoal += (e.deltaY + e.deltaX) * .0011; lastInput = performance.now();
  }, { passive: false });
  const onKey = e => {
    if (!stage.isConnected || document.querySelector('dialog[open]') || document.querySelector('.fs.on')) return;
    const r = stage.getBoundingClientRect(); if (r.bottom < 80 || r.top > innerHeight - 80) return;
    if (e.key === 'ArrowRight') { go(1); e.preventDefault() }
    else if (e.key === 'ArrowLeft') { go(-1); e.preventDefault() }
    else if (e.key === 'Escape') stepBack();
    else if (e.key === 'Enter' && mode === 'focus' && document.activeElement === document.body) ui.open(focus - 1);
  };
  addEventListener('keydown', onKey);

  // size
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = camera.aspect < .8 ? 68 : camera.aspect < 1.2 ? 58 : 50;
    rc = camera.aspect < .8 ? R * .2 : R * .42;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(stage); resize();

  // loop
  let visible = true, raf = 0, last = performance.now(), alive = true;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } });
  io.observe(stage);
  const onVis = () => { if (!document.hidden && visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', onVis);
  function introDone() { return performance.now() - introStart > introDur * .8; }

  const tmpP = new THREE.Vector3(), tmpT = new THREE.Vector3();
  function frame(now) {
    raf = 0; if (!alive || !visible || document.hidden) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const t = clamp((now - introStart) / introDur, 0, 1);

    // gentle idle walk, like strolling round the room
    if (!reduce && mode === 'walk' && t >= 1 && now - lastInput > 5000) thetaGoal += dt * .035;
    theta += (thetaGoal - theta) * (1 - Math.exp(-dt * 5));

    if (mode === 'focus') focusPose(focus, goalPos, goalTgt); else walkPose(theta, goalPos, goalTgt);

    if (t < 1) {
      // entrance: drop in from above the open roof and walk up to the wall
      const k = ease(t);
      walkPose(theta, tmpP, tmpT);
      camPos.lerpVectors(startPos, tmpP, k);
      camPos.y = startPos.y + (tmpP.y - startPos.y) * (1 - Math.pow(1 - k, 2));
      camTgt.lerpVectors(startTgt, tmpT, Math.pow(k, .7));
      groups.forEach((gr, i) => {
        const d = i / items.length * .38, local = clamp((t - .1 - d) / .45, 0, 1);
        const s = reduce ? 1 : easeOutBack(local);
        gr.holder.position.z = (1 - s) * 3.2;
        gr.holder.scale.setScalar(.55 + .45 * s);
        gr.holder.rotation.y = (1 - s) * .5;
        gr.mats.forEach(m => { m.opacity = local * (m.userData.base ?? (m.userData.base = m.opacity)); });
      });
    } else {
      if (!settled) { settled = true; groups.forEach(gr => { gr.holder.position.z = 0; gr.holder.scale.setScalar(1); gr.holder.rotation.y = 0; gr.mats.forEach(m => m.opacity = m.userData.base ?? 1); }); }
      const f = 1 - Math.exp(-dt * (mode === 'focus' ? 3.2 : 6));
      camPos.lerp(goalPos, f); camTgt.lerp(goalTgt, f);
    }
    // a hovered painting leans out a little
    groups.forEach((gr, i) => { if (t >= 1) { const want = i === hoverIdx && mode === 'walk' ? .18 : 0; gr.holder.position.z += (want - gr.holder.position.z) * (1 - Math.exp(-dt * 8)); } });

    camera.position.copy(camPos); camera.lookAt(camTgt);
    renderer.render(scene, camera);
    caption();
    raf = requestAnimationFrame(frame);
  }
  setStart();
  camPos.copy(startPos); camTgt.copy(startTgt);
  raf = requestAnimationFrame(frame);
  ui.ready();

  return {
    go, stepBack,
    replay() { introStart = performance.now(); settled = false; setStart(); mode = 'walk'; focus = -1; ui.focus(false); shown = -2; },
    destroy() {
      alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis);
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const ms = o.material ? [].concat(o.material) : []; ms.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
      renderer.dispose(); renderer.domElement.remove();
    }
  };
}
