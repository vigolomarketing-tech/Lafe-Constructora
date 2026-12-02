// Visor 3D de casas premoldeadas — Lafe Constructora
// Casas armadas con formas simples (three.js local en /vendor). Sin imágenes externas.
import * as THREE from '../vendor/three.module.min.js';

const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, metalness: 0, ...o });

function stripeTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const x = c.getContext('2d');
  x.fillStyle = '#a9bdd0'; x.fillRect(0, 0, 32, 32);
  x.fillStyle = '#8aa2b8'; x.fillRect(0, 0, 7, 32);
  x.fillStyle = '#cddae6'; x.fillRect(7, 0, 3, 32);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(14, 1);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

let M;
function mats() {
  if (M) return M;
  M = {
    wall: std(0xf0ebe1), wall2: std(0xd8d0c0), dark: std(0x1c2530), white: std(0xf7f5f0),
    glass: std(0x6f93ad, { roughness: 0.25, metalness: 0.5 }), slab: std(0x7d848c),
    concrete: std(0xcfccc4), stone: std(0x9b8c7a), wood: std(0xb98756),
    metal: std(0xffffff, { map: stripeTexture(), roughness: 0.55, metalness: 0.15 }),
    tile: std(0x5f6772), grass: std(0x8bbd78), trunk: std(0x7a5a3c),
    leaf: std(0x5f9a58, { flatShading: true }), bush: std(0x4f8a4e, { flatShading: true }),
    accent: std(0xf26a21), navy: std(0x12315f),
  };
  return M;
}

function box(g, w, h, d, m, x, y, z) {
  const me = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  me.position.set(x, y, z);
  me.castShadow = me.receiveShadow = true;
  g.add(me);
  return me;
}

function windowAt(g, x, y, z, w = 1.2, h = 1.1, ry = 0) {
  const m = mats();
  const gr = new THREE.Group();
  gr.position.set(x, y, z);
  gr.rotation.y = ry;
  box(gr, w + 0.16, h + 0.16, 0.08, m.dark, 0, 0, 0);
  box(gr, w, h, 0.1, m.glass, 0, 0, 0.01);
  box(gr, 0.05, h, 0.12, m.dark, 0, 0, 0.02);
  box(gr, w + 0.3, 0.07, 0.2, m.white, 0, -h / 2 - 0.11, 0.06);
  g.add(gr);
}

function doorAt(g, x, z, ry = 0, color) {
  const m = mats();
  const gr = new THREE.Group();
  gr.position.set(x, 0, z);
  gr.rotation.y = ry;
  box(gr, 1.08, 2.2, 0.08, m.white, 0, 1.1, 0);
  box(gr, 0.92, 2.1, 0.1, color || m.dark, 0, 1.05, 0.01);
  box(gr, 0.06, 0.28, 0.14, m.concrete, 0.34, 1.0, 0.04);
  g.add(gr);
}

function gable(g, w, d, y, rise, roofMat, ov = 0.35) {
  const m = mats();
  const half = d / 2 + ov;
  const len = Math.hypot(half, rise);
  const ang = Math.atan2(rise, half);
  const front = box(g, w + ov * 2, 0.13, len, roofMat, 0, y + rise / 2, half / 2);
  front.rotation.x = ang;
  const back = box(g, w + ov * 2, 0.13, len, roofMat, 0, y + rise / 2, -half / 2);
  back.rotation.x = -ang;
  const shape = new THREE.Shape();
  shape.moveTo(-d / 2, 0); shape.lineTo(d / 2, 0); shape.lineTo(0, rise); shape.closePath();
  for (const s of [-1, 1]) {
    const tri = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: false }), m.wall);
    tri.rotation.y = Math.PI / 2;
    tri.position.set(s * (w / 2 - (s > 0 ? 0.08 : 0)), y, 0);
    tri.castShadow = true;
    g.add(tri);
  }
}

function flatRoof(g, w, d, y, x = 0, z = 0, ov = 0.28) {
  box(g, w + ov * 2, 0.16, d + ov * 2, mats().slab, x, y + 0.08, z);
}

function tree(g, x, z, s = 1) {
  const m = mats();
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.17 * s, 1.3 * s, 8), m.trunk);
  t.position.set(x, 0.65 * s, z); t.castShadow = true; g.add(t);
  const l = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95 * s, 0), m.leaf);
  l.position.set(x, 1.9 * s, z); l.castShadow = true; g.add(l);
}

function bush(g, x, z, s = 1) {
  const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45 * s, 0), mats().bush);
  b.position.set(x, 0.3 * s, z); b.castShadow = true; g.add(b);
}

const fit = (A, r) => { const W = Math.sqrt(A * r); return [W, A / W]; };

export const KINDS = ['clasica', 'minimalista', 'galeria', 'dosplantas', 'americana'];

export function buildHouse(kind, m2) {
  const m = mats();
  const H = 2.6;
  const h = new THREE.Group();
  let doorX = 0, doorZ = 0;

  if (kind === 'clasica') {
    const [w, d] = fit(m2, 1.45);
    box(h, w, H, d, m.wall, 0, H / 2, 0);
    box(h, w + 0.08, 0.25, d + 0.08, m.wall2, 0, 0.125, 0);
    gable(h, w, d, H, 1.15, m.metal);
    doorX = -w * 0.22; doorZ = d / 2;
    doorAt(h, doorX, doorZ);
    windowAt(h, w * 0.2, 1.5, d / 2);
    windowAt(h, w / 2, 1.5, 0, 1.0, 1.1, Math.PI / 2);
    windowAt(h, -w / 2, 1.5, 0, 1.0, 1.1, -Math.PI / 2);
    box(h, 1.7, 0.1, 0.9, m.concrete, doorX, 0.05, d / 2 + 0.45);
  } else if (kind === 'minimalista') {
    const [w1, d1] = fit(m2 * 0.65, 1.9);
    const [w2, d2] = fit(m2 * 0.35, 0.8);
    box(h, w1, H, d1, m.wall, 0, H / 2, 0);
    box(h, w1 + 0.08, 0.25, d1 + 0.08, m.wall2, 0, 0.125, 0);
    flatRoof(h, w1, d1, H);
    const wx = w1 / 2 - w2 / 2, wz = -d1 / 2 - d2 / 2 + 0.02;
    box(h, w2, H + 0.4, d2, m.wall2, wx, (H + 0.4) / 2, wz);
    flatRoof(h, w2, d2, H + 0.4, wx, wz);
    box(h, w1 * 0.22, H, 0.14, m.stone, -w1 * 0.32, H / 2, d1 / 2 + 0.05);
    doorX = -w1 * 0.08; doorZ = d1 / 2;
    doorAt(h, doorX, doorZ);
    windowAt(h, w1 * 0.27, 1.55, d1 / 2, Math.min(2.0, w1 * 0.26), 1.2);
    windowAt(h, -w1 / 2, 1.5, 0, 1.0, 1.1, -Math.PI / 2);
    windowAt(h, wx + w2 / 2, 1.6, wz, 1.0, 1.1, Math.PI / 2);
    box(h, 1.7, 0.1, 0.9, m.concrete, doorX, 0.05, d1 / 2 + 0.45);
  } else if (kind === 'galeria') {
    const [w, d] = fit(m2 * 0.78, 2.0);
    const porch = 2.1;
    box(h, w, H, d, m.wall, 0, H / 2, 0);
    box(h, w + 0.08, 0.25, d + 0.08, m.wall2, 0, 0.125, 0);
    box(h, w + 0.56, 0.16, d + porch + 0.56, m.slab, 0, H + 0.08, porch / 2);
    box(h, w + 0.2, 0.14, porch + 0.5, m.concrete, 0, 0.07, d / 2 + porch / 2);
    for (const px of [-w / 2 + 0.2, 0, w / 2 - 0.2]) box(h, 0.2, H, 0.2, m.white, px, H / 2, d / 2 + porch - 0.15);
    box(h, w * 0.26, H, 0.12, m.wood, w * 0.3, H / 2, d / 2 + 0.04);
    doorX = -w * 0.12; doorZ = d / 2;
    doorAt(h, doorX, doorZ);
    windowAt(h, -w * 0.36, 1.55, d / 2, 1.3, 1.2);
    windowAt(h, w * 0.3, 1.55, d / 2 + 0.01, 1.4, 1.2);
    windowAt(h, w / 2, 1.5, 0, 1.0, 1.1, Math.PI / 2);
  } else if (kind === 'dosplantas') {
    const [w, d] = fit(m2 / 2, 1.5);
    box(h, w, H * 2 + 0.2, d, m.wall, 0, H + 0.1, 0);
    box(h, w + 0.08, 0.25, d + 0.08, m.wall2, 0, 0.125, 0);
    box(h, w + 0.14, 0.18, d + 0.14, m.wall2, 0, H + 0.1, 0);
    gable(h, w, d, H * 2 + 0.2, 1.3, m.tile);
    doorX = -w * 0.2; doorZ = d / 2;
    doorAt(h, doorX, doorZ);
    windowAt(h, w * 0.24, 1.5, d / 2, 1.3, 1.1);
    windowAt(h, -w * 0.2, H + 1.7, d / 2, 1.2, 1.1);
    windowAt(h, w * 0.24, H + 1.7, d / 2, 1.3, 1.1);
    box(h, w * 0.42, 0.12, 0.8, m.concrete, w * 0.24, H + 0.2, d / 2 + 0.4);
    box(h, w * 0.42, 0.5, 0.05, m.dark, w * 0.24, H + 0.5, d / 2 + 0.78);
    windowAt(h, w / 2, 1.5, 0, 1.0, 1.1, Math.PI / 2);
    windowAt(h, w / 2, H + 1.7, 0, 1.0, 1.1, Math.PI / 2);
    box(h, 1.7, 0.1, 0.9, m.concrete, doorX, 0.05, d / 2 + 0.45);
  } else { // americana: techo de chapa a un agua
    const [w, d] = fit(m2, 2.4);
    const rise = 0.9;
    box(h, w, H, d, m.wall, 0, H / 2, 0);
    box(h, w + 0.08, 0.25, d + 0.08, m.wall2, 0, 0.125, 0);
    const len = Math.hypot(d + 1.1, rise);
    const roof = box(h, w + 0.7, 0.12, len, m.metal, 0, H + rise / 2 + 0.2, 0);
    roof.rotation.x = Math.atan2(rise, d + 1.1);
    doorX = -w * 0.3; doorZ = d / 2;
    doorAt(h, doorX, doorZ);
    windowAt(h, 0, 1.5, d / 2, 1.3, 1.1);
    windowAt(h, w * 0.3, 1.5, d / 2, 1.3, 1.1);
    windowAt(h, w / 2, 1.5, 0, 1.0, 1.1, Math.PI / 2);
    box(h, 1.7, 0.1, 0.9, m.concrete, doorX, 0.05, d / 2 + 0.45);
  }

  // centrar la casa y armar el terreno
  const bb = new THREE.Box3().setFromObject(h);
  const c = bb.getCenter(new THREE.Vector3());
  h.position.set(-c.x, 0, -c.z);
  const size = bb.getSize(new THREE.Vector3());
  const R = Math.max(size.x, size.z) * 0.62 + 2.6;

  const root = new THREE.Group();
  root.add(h);
  const ground = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.3, 72), m.grass);
  ground.position.y = -0.15; ground.receiveShadow = true;
  root.add(ground);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.12, R + 0.12, 0.2, 72), m.wall2);
  rim.position.y = -0.4; root.add(rim);
  const pathLen = R - size.z / 2 - 0.3;
  box(root, 1.5, 0.06, pathLen, m.concrete, doorX - c.x, 0.03, size.z / 2 + pathLen / 2 + 0.3);
  tree(root, -R * 0.62, -R * 0.38, 1.1);
  tree(root, R * 0.66, -R * 0.2, 0.9);
  bush(root, -size.x / 2 - 0.2, size.z / 2 + 0.6, 1);
  bush(root, size.x / 2 + 0.3, size.z / 2 + 0.7, 1.2);
  bush(root, doorX - c.x + 1.5, size.z / 2 + 0.9, 0.8);
  root.userData.radius = R;
  root.userData.height = size.y;
  return root;
}

export function createViewer(canvas, { kind = 'minimalista', m2 = 46, yaw = -0.55, preserve = false } = {}) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: preserve, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 300);
  scene.add(new THREE.HemisphereLight(0xf2f7ff, 0xb5c9a2, 1.9));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.2);
  sun.position.set(9, 14, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.bias = -0.0006;
  scene.add(sun);

  let house = null, radius = 8, hgt = 3.5, elev = 0.42, curYaw = yaw, dragging = false, auto = !reduced;
  let visible = true, raf = 0, last = performance.now(), pop = 0, lx = 0, ly = 0;

  function place() {
    const w = canvas.clientWidth || 600, h = canvas.clientHeight || 450;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const vf = (camera.fov * Math.PI) / 360;
    const hf = Math.atan(Math.tan(vf) * camera.aspect);
    const rv = radius * Math.sin(elev) * 1.25 + hgt * 0.55 + 0.5, rh = radius * 1.09;
    const dist = Math.max(rv / Math.tan(vf), rh / Math.tan(hf));
    camera.position.set(0, dist * Math.sin(elev), dist * Math.cos(elev));
    camera.lookAt(0, hgt * 0.42, 0);
    camera.updateProjectionMatrix();
  }

  function setModel(k, area) {
    if (house) {
      scene.remove(house);
      house.traverse((o) => o.geometry && o.geometry.dispose());
    }
    house = buildHouse(k, area);
    radius = house.userData.radius;
    hgt = house.userData.height;
    const sc = sun.shadow.camera;
    sc.left = sc.bottom = -radius - 2; sc.right = sc.top = radius + 2; sc.near = 1; sc.far = 60;
    sc.updateProjectionMatrix();
    scene.add(house);
    pop = 0;
    place();
    draw();
  }

  function draw() {
    if (!house) return;
    house.rotation.y = curYaw;
    const s = 0.9 + 0.1 * pop;
    house.scale.setScalar(s);
    renderer.render(scene, camera);
  }

  function frame(t) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((t - last) / 1000, 0.05);
    last = t;
    if (auto && !dragging) curYaw += dt * 0.3;
    pop += (1 - pop) * Math.min(dt * 6, 1);
    draw();
  }
  const start = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }, { threshold: 0.05 }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  new ResizeObserver(() => { place(); draw(); }).observe(canvas);

  canvas.addEventListener('pointerdown', (e) => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    curYaw += (e.clientX - lx) * 0.012;
    elev = Math.min(0.75, Math.max(0.2, elev + (e.clientY - ly) * 0.004));
    lx = e.clientX; ly = e.clientY;
    place(); draw();
  });
  const up = () => { dragging = false; };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);

  setModel(kind, m2);
  pop = reduced ? 1 : 0;
  start();
  return { setModel, renderOnce: () => { pop = 1; place(); draw(); }, setYaw: (y) => { curYaw = y; }, setAuto: (v) => { auto = v && !reduced; } };
}
