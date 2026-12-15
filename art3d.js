// 3D gallery for the Art page: a ring-shaped corridor you walk round.
// Loaded only when the 3D view is opened.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const OUT = 12, IN = 7.4, WALL_H = 3.6;   // outer wall, inner wall, wall height
const WALK = 9.7, EYE = 1.55;              // the path you walk along
const SLOT = 2.5 / 12;                     // angle between two pieces on the outer wall
const AHEAD = .32;                         // how far along the corridor you look
const ART_Y = 1.6, ART_H = 1.45, IN_H = 1.3, MAX_W = 2.15;
const C = { bg: '#f0efeb', floor: '#d3d1cb', outer: '#fbfaf7', inner: '#f4f3ef' };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mod = (n, m) => ((n % m) + m) % m;

function canvasTex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

// a pale lit arch (alcove) behind each piece, with a faint warm glow
function lampTexture() {
  const W = 256, H = 320, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const arch = (pad, bottom) => { g.beginPath(); g.moveTo(pad, H - bottom); g.lineTo(pad, 128); g.arc(W / 2, 128, W / 2 - pad, Math.PI, 0); g.lineTo(W - pad, H - bottom); g.closePath(); g.fill(); };
  g.filter = 'blur(18px)'; g.fillStyle = 'rgba(255,228,186,.32)'; arch(40, 20);
  g.filter = 'blur(3px)'; g.fillStyle = '#ffffff'; arch(58, 34);
  return canvasTex(c);
}
// pool of light on the floor in front of each piece
function poolTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,236,204,1)'); gr.addColorStop(1, 'rgba(255,236,204,0)');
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
  g.fillStyle = '#7b766d'; g.font = '400 31px "Schibsted Grotesk", sans-serif';
  g.fillText([w.theme, w.year].filter(Boolean).join(', '), 2, 98);
  return canvasTex(c);
}

export async function mount(stage, works, ui) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { await document.fonts.load('700 40px "Schibsted Grotesk"') } catch (e) {}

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
  // a slightly darker band where the outer wall meets the floor
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(OUT - .01, OUT - .01, .1, 160, 1, true), basic({ color: '#e3e1da', side: THREE.BackSide }));
  skirt.position.y = .05; scene.add(skirt);

  const lampTex = lampTexture(), poolTex = poolTexture(), shadowTex = shadowTexture();
  const LAMP = .9, SHADOW = .4;
  const lampMat = basic({ map: lampTex, transparent: true, opacity: LAMP, depthWrite: false, fog: false });
  const innerLampMat = basic({ map: lampTex, transparent: true, opacity: LAMP, depthWrite: false, fog: false });
  const poolMat = basic({ map: poolTex, transparent: true, opacity: .5, depthWrite: false });
  const shadowMat = basic({ map: shadowTex, transparent: true, opacity: SHADOW, depthWrite: false });
  const innerShadowMat = basic({ map: shadowTex, transparent: true, opacity: SHADOW, depthWrite: false });

  // which piece hangs where: most on the outer wall, a few on the inner wall, repeating forever
  const OUTER = works.slice(0, Math.min(9, works.length)), INNER = works.slice(OUTER.length);
  const P = OUTER.length;
  const innerAt = k => { const m = mod(k, P); return m % 2 === 0 && m / 2 < INNER.length ? INNER[m / 2] : null; };

  const loader = new THREE.TextureLoader(), maxAniso = renderer.capabilities.getMaxAnisotropy();
  let pending = works.length;
  works.forEach(w => {
    w.tex = loader.load(w.src, () => { pending--; }, undefined, () => { pending--; });
    w.tex.colorSpace = THREE.SRGBColorSpace; w.tex.anisotropy = maxAniso;
    w.label = labelTexture(w);
  });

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
    if (!isInner) {
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2), poolMat);
      pool.rotation.x = -Math.PI / 2; pool.position.set(0, .02, 1.1); g.add(pool);
    }
    scene.add(g);
    return { g, art, artMat, label, labMat, shadow, work: undefined };
  }
  function hang(s, w, maxH) {
    s.g.visible = !!w;
    if (s.work === w || !w) { s.work = w; return; }
    s.work = w;
    const ratio = w.aspect || 1.3; let h = maxH, wd = h * ratio; if (wd > MAX_W) { wd = MAX_W; h = wd / ratio; }
    s.art.scale.set(wd, h, 1); s.art.position.set(0, ART_Y, .03);
    s.shadow.scale.set(wd * 1.14, h * 1.14, 1); s.shadow.position.set(.06, ART_Y - .08, .02);
    s.artMat.map = w.tex; s.artMat.needsUpdate = true;
    s.labMat.map = w.label; s.labMat.needsUpdate = true;
    s.label.position.set(-wd / 2 + .475, ART_Y - h / 2 - .2, .03);
    s.art.userData.work = w;
  }
  const RANGE = [-4, 12];
  const outerSlots = [], innerSlots = [];
  for (let i = RANGE[0]; i <= RANGE[1]; i++) { outerSlots.push(makeSlot(false)); innerSlots.push(makeSlot(true)); }

  // walking state
  const st = { at: -.3, target: -.3, moved: 0 };
  let focusObj = null, focusWork = null;
  const intro = { phase: reduce ? 'done' : 'wait', t0: 0, from: 0, to: 0 };
  const pointer = new THREE.Vector2();
  const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3(), wantPos = new THREE.Vector3(), wantTgt = new THREE.Vector3();
  const dir = new THREE.Vector3();
  let first = true;

  // caption and hints in the page
  let shownKey = '';
  const lookingAt = a => mod(Math.round((a + AHEAD) / SLOT), P);
  function caption(a) {
    const key = focusWork ? 'f' + focusWork.title : 'w' + lookingAt(a);
    if (key === shownKey) return; shownKey = key;
    if (focusWork) { ui.caption(null); ui.hint(['Click the painting to open it', 'Esc or click away to step back']); return; }
    const w = OUTER[lookingAt(a)];
    ui.caption('You are walking past', w.title, w.theme + ' · ' + w.detail);
    ui.hint(['Scroll or drag to walk round', 'Click a painting to look closer']);
  }
  function unfocus() { if (focusObj) { focusObj = null; focusWork = null; ui.focus(false); } }
  function go(d) {
    st.moved = performance.now(); unfocus();
    const k = Math.round((st.target + .3) / SLOT) + d;
    st.target = k * SLOT - .3;
  }
  function stepBack() { if (focusObj) { unfocus(); st.moved = performance.now(); } }

  // input
  const el = renderer.domElement, ray = new THREE.Raycaster();
  el.style.cursor = 'grab'; el.style.touchAction = 'none';
  const arts = () => outerSlots.concat(innerSlots).filter(s => s.g.visible).map(s => s.art);
  function pick(e) {
    const r = el.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera);
    const hit = ray.intersectObjects(arts(), false)[0];
    if (!hit) return null;
    if (hit.object.material.transparent && hit.object.material.opacity < .5) return null;
    return hit.object;
  }
  let drag = null;
  el.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, t: st.target, lx: e.clientX, lt: e.timeStamp, v: 0, moved: 0 }; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    if (e.pointerType !== 'touch') pointer.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    if (drag) {
      const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(e.clientY - drag.y));
      if (drag.moved > 6 && !focusObj) {
        st.target = drag.t - dx * .0032; st.moved = performance.now();
        const dt = Math.max(1, e.timeStamp - drag.lt); drag.v = (e.clientX - drag.lx) / dt; drag.lx = e.clientX; drag.lt = e.timeStamp;
        el.style.cursor = 'grabbing';
      }
      ui.pill(null); return;
    }
    if (e.pointerType === 'touch' || intro.phase !== 'done') return;
    const o = pick(e);
    el.style.cursor = o ? 'pointer' : (focusObj ? 'zoom-out' : 'grab');
    ui.pill(o ? (o === focusObj ? 'Open the painting' : 'Look closer') : null, e);
  });
  el.addEventListener('pointerleave', () => { ui.pill(null); pointer.set(0, 0); });
  el.addEventListener('pointerup', e => {
    if (!drag) return; const d = drag; drag = null; el.style.cursor = 'grab';
    if (d.moved > 6) { if (!focusObj) st.target -= Math.max(-3, Math.min(3, d.v)) * .45; return; }
    if (intro.phase !== 'done') return;
    const o = pick(e);
    if (o && o === focusObj) ui.open(works.indexOf(focusWork));
    else if (o) { focusObj = o; focusWork = o.userData.work; ui.focus(true); ui.pill(null); }
    else stepBack();
  });
  el.addEventListener('wheel', e => {
    e.preventDefault();
    if (focusObj) { if (Math.abs(e.deltaY) > 20) stepBack(); return; }
    const d = e.deltaMode === 1 ? (e.deltaY + e.deltaX) * 16 : e.deltaY + e.deltaX;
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
      if (!focusObj && !reduce && now - st.moved > 4000) st.target += .03 * dt * .25;
      st.at += (st.target - st.at) * Math.min(1, 2.4 * dt);
    }

    const a = st.at, bob = reduce ? 0 : .012 * Math.sin(1.4 * now / 1000);
    const look = a + AHEAD + .25 * pointer.x;
    if (focusObj) {
      focusObj.getWorldPosition(wantTgt); focusObj.getWorldDirection(dir);
      const s = focusObj.scale, vt = Math.tan(camera.fov * Math.PI / 360), ht = vt * camera.aspect;
      const dist = Math.max(2.2, s.y * 1.3 / (2 * vt) + .4, s.x * 1.2 / (2 * ht));
      wantPos.copy(wantTgt).addScaledVector(dir, dist); wantPos.y = ART_Y + .05;
      wantTgt.y -= .32;
    } else {
      wantPos.set(Math.sin(a) * WALK, EYE + bob, Math.cos(a) * WALK);
      wantTgt.set(Math.sin(look) * WALK, 1.5 + .25 * pointer.y, Math.cos(look) * WALK);
    }
    if (first && intro.phase === 'done') { camPos.copy(wantPos); camTgt.copy(wantTgt); ui.ready(); }
    else if (intro.phase === 'wait') {
      const r0 = WALK / Math.sqrt(10), off = Math.atan(3);
      camPos.set(Math.sin(a - off) * r0, EYE, Math.cos(a - off) * r0);
      camTgt.set(Math.sin(look - off) * r0, 1.5, Math.cos(look - off) * r0);
    } else {
      const f = Math.min(1, dt * (1 + 1.8 * k * k));
      camPos.lerp(wantPos, f); camTgt.lerp(wantTgt, f);
    }
    first = false;
    camera.position.copy(camPos); camera.lookAt(camTgt);

    // the inner wall only appears once you are out in the corridor
    const op = smooth(IN + .2, IN + 1.8, Math.hypot(camPos.x, camPos.z));
    innerMat.opacity = op; innerWall.visible = op > .01;
    innerLampMat.opacity = LAMP * op; innerShadowMat.opacity = SHADOW * op;

    // hang the pieces in the slots around where you are standing
    const base = Math.floor(a / SLOT);
    for (let i = 0; i < outerSlots.length; i++) {
      const kk = base + RANGE[0] + i, o = kk * SLOT;
      const so = outerSlots[i];
      so.g.position.set(Math.sin(o) * (OUT - .03), 0, Math.cos(o) * (OUT - .03)); so.g.rotation.y = o + Math.PI;
      hang(so, OUTER[mod(kk, P)], ART_H);
      const si = innerSlots[i], wi = innerAt(kk), oi = o + .04;
      si.g.position.set(Math.sin(oi) * (IN + .03), 0, Math.cos(oi) * (IN + .03)); si.g.rotation.y = oi;
      hang(si, wi, IN_H);
      if (wi) { si.artMat.opacity = op; si.labMat.opacity = op; }
    }
    if (focusObj && !focusObj.parent.visible) unfocus();

    renderer.render(scene, camera);
    if (intro.phase !== 'wait') caption(a);
    raf = requestAnimationFrame(frame);
  }
  kick();

  return {
    go, stepBack,
    replay() {
      if (reduce) return;
      unfocus(); intro.phase = 'wait'; intro.t0 = 0; shownKey = ''; ui.caption(null); ui.veil();
    },
    destroy() {
      alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', kick);
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => m.dispose()); });
      works.forEach(w => { w.tex && w.tex.dispose(); w.label && w.label.dispose(); });
      lampTex.dispose(); poolTex.dispose(); shadowTex.dispose();
      renderer.dispose(); renderer.domElement.remove();
    }
  };
}
