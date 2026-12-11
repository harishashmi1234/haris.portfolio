// The 3D studio: portrait → brain → sparks → the studio constellation, driven by story beats.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; // repeatable randomness

/* ── shaders ───────────────────────────────────────────────────── */
const dotFrag = /* glsl */`
  varying vec3 vColor; varying float vAlpha;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d); a *= a; if (a < 0.01) discard; gl_FragColor = vec4(vColor, a * vAlpha); }`;

const starVert = /* glsl */`
  attribute float aSize; attribute float aPhase;
  uniform float uTime, uScale, uLevel, uFade;
  varying vec3 vColor; varying float vAlpha;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float tw = 0.6 + 0.4 * sin(uTime * (0.5 + fract(aPhase) * 1.6) + aPhase * 6.2831);
    gl_PointSize = max(1.0, aSize * uScale / -mv.z);
    vColor = color; vAlpha = tw * uFade;
    gl_Position = projectionMatrix * mv;
  }`;

// portrait: before the click it is a swarm orbiting one spark; on the click the swarm settles into the face.
// Bright points arrive first, then the rest; points that come too close to the camera are pushed aside and fade.
const faceVert = /* glsl */`
  attribute float aBright, aPhase; attribute vec3 aFrom, aAxis;
  uniform float uTime, uPx, uForm, uGone, uLevel, uPulse, uFade;
  uniform vec3 uSpark, uCam;
  varying vec3 vColor; varying float vAlpha;
  void main(){
    float k = clamp((uForm - (0.35 * (1.0 - aBright) + 0.65 * aPhase) * 0.5) * 2.0, 0.0, 1.0);
    float form = k * k * (3.0 - 2.0 * k);
    float r = length(aFrom);
    float ang = uTime * 0.75 / sqrt(r) + form * form * 5.0;
    vec3 orbit = aFrom * cos(ang) + cross(aAxis, aFrom) * sin(ang) + aAxis * dot(aAxis, aFrom) * (1.0 - cos(ang));
    vec3 cloud = uSpark + orbit * (1.0 + 0.05 * sin(uTime * 0.5 + aPhase * 6.28));
    vec3 face = position + vec3(sin(uTime * 0.6 + aPhase * 6.28), cos(uTime * 0.5 + aPhase * 5.1), sin(uTime * 0.4 + aPhase * 4.0)) * 0.018;
    face.z += uLevel * 0.18 * aBright;
    vec3 p = mix(cloud, face, form);
    p += normalize(p - vec3(0.0, 1.5, -4.0)) * uGone * (1.0 + aPhase * 5.0);
    float cloudA = 1.5 * (0.35 + 0.9 * fract(aPhase * 13.7)) * (0.55 + 0.45 * sin(uTime * 1.6 + aPhase * 50.0)) * (0.75 + 0.5 * exp(-r / 4.0));
    vec3 wp = (modelMatrix * vec4(p, 1.0)).xyz;
    float near = 1.0 - smoothstep(1.2, 8.0, length(wp - uCam));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float grow = mix(1.7, 1.0, form);
    gl_PointSize = min((0.5 + aBright) * grow * (1.0 + uPulse * 0.35 + uLevel * 0.25) * uPx / -mv.z, 7.0);
    float faceA = (0.2 + aBright * 0.8) * (0.85 + uPulse * 0.35 + uLevel * 0.2);
    vColor = vec3(0.9, 0.9, 0.92);
    vAlpha = mix(cloudA, faceA, form) * (1.0 - near) * (1.0 - uGone) * uFade;
  }`;
// soft round point, linear falloff (the face and the brain)
const softFrag = /* glsl */`
  varying vec3 vColor; varying float vAlpha;
  void main(){ float a = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5)) * vAlpha; if (a < 0.003) discard; gl_FragColor = vec4(vColor * a, a); }`;
// a light with a hard core and a soft halo (the gate spark and the star dust)
const lightVert = /* glsl */`
  attribute float aSize, aGlow; uniform float uPx, uFade, uFocus, uAperture, uMax;
  varying float vGlow, vFade, vBlur;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float coc = clamp(abs(-mv.z - uFocus) * uAperture, 0.0, 2.5);
    gl_PointSize = min(aSize * (1.0 + aGlow * 1.2) * (1.0 + coc) * uPx / -mv.z, uMax);
    vGlow = aGlow; vFade = uFade; vBlur = coc;
  }`;
const lightFrag = /* glsl */`
  uniform vec3 uTint; varying float vGlow, vFade, vBlur;
  void main(){
    vec2 c = gl_PointCoord - 0.5; float d = length(c);
    float core = smoothstep(0.12 + vBlur * 0.16, 0.0, d);
    float halo = exp(-d * d * 22.0) * (0.25 + vGlow * 0.9);
    float a = (core + halo) * vFade / (1.0 + vBlur * 1.6);
    if (a < 0.004) discard;
    gl_FragColor = vec4(uTint * a, a);
  }`;
// a faint nebula on the inside of a sphere, mostly black
const nebVert = 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const nebFrag = /* glsl */`
  uniform float uTime, uAmount; varying vec3 vDir;
  float hash(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.02; a *= 0.5; } return v; }
  void main(){
    vec3 p = vDir * 2.2 + vec3(uTime * 0.012, uTime * 0.008, 0.0);
    float n = fbm(p + fbm(p * 1.4) * 0.8);
    float wisps = pow(smoothstep(0.42, 0.9, n), 2.0);
    vec3 col = mix(vec3(0.16, 0.24, 0.85), vec3(0.42, 0.2, 0.7), smoothstep(0.3, 0.8, fbm(p * 0.7 + 3.0)));
    gl_FragColor = vec4(col * wisps * 0.016 * uAmount, 1.0);
  }`;

// brain: shows, expands around the camera, sparks in clusters, then drifts to the studio
const brainVert = /* glsl */`
  attribute float aRidge, aPhase; attribute vec3 aTarget;
  uniform float uTime, uScale, uPx, uShow, uExpand, uSpark, uMorph, uLevel, uRise;
  uniform vec3 uCenter, uFrom;
  varying vec3 vColor; varying float vAlpha;
  void main(){
    vec3 local = position * (1.0 + uExpand * 2.4);
    local += vec3(sin(uTime*0.6 + aPhase*6.28), cos(uTime*0.5 + aPhase*5.1), sin(uTime*0.4 + aPhase*4.0)) * 0.03 * (1.0 + uExpand * 4.0);
    vec3 world = mix(uFrom, uCenter, uRise) + local * mix(0.75, 1.0, uRise);
    float m = smoothstep(aPhase * 0.6, aPhase * 0.6 + 0.4, uMorph);
    vec3 p = mix(world, aTarget, m);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float sp = step(1.0 - uSpark, fract(aPhase * 7.0)) * uSpark;
    float twinkle = 0.55 + 0.45 * sin(uTime * 2.6 + aPhase * 40.0);
    float bright = 0.2 + aRidge * 0.8;
    gl_PointSize = min((0.5 + bright + sp * 1.5) * (1.0 + uLevel * 0.3) * mix(1.0, 0.55, m) * uPx / -mv.z, 7.0);
    vColor = mix(vec3(0.36, 0.45, 0.75), vec3(0.8, 0.86, 1.0), aRidge * aRidge * 0.6 + sp);
    float near = smoothstep(1.2, 5.0, -mv.z);
    vAlpha = uShow * near * mix((0.06 + bright * 0.94) * twinkle * 1.8 * (0.9 + uLevel * 0.3) + sp * 0.8, 0.07, m) * (1.0 - uExpand * 0.8);
    gl_Position = projectionMatrix * mv;
  }`;

// dotted arcs: dots revealed along the curve, with a shimmer running outward
const arcVert = /* glsl */`
  attribute float aT;
  uniform float uTime, uScale, uReveal, uSize; uniform vec3 uColor;
  varying vec3 vColor; varying float vAlpha;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float on = smoothstep(aT - 0.05, aT, uReveal);
    float run = pow(fract(aT * 2.0 - uTime * 0.18), 10.0);
    gl_PointSize = max(1.0, uSize * (1.0 + run * 1.2) * uScale / -mv.z);
    vColor = uColor; vAlpha = on * (0.35 + run * 0.65);
    gl_Position = projectionMatrix * mv;
  }`;

// finish: a touch of colour fringe only near the edges, a soft vignette and very fine grain
const PostShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uAspect: { value: 1 }, uGrain: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float uTime, uAspect, uGrain; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 q = vUv - 0.5; float r = length(q * vec2(uAspect, 1.0));
      vec2 fringe = q * 0.004 * smoothstep(0.3, 0.95, r);
      vec3 col = vec3(texture2D(tDiffuse, vUv + fringe).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - fringe).b);
      col *= 1.0 - smoothstep(0.6, 1.25, r) * 0.3;
      col += (hash(vUv * 1000.0 + fract(uTime * 13.0) * 97.0) - 0.5) * 0.028 * uGrain;
      gl_FragColor = vec4(col, 1.0);
    }`,
};

/* ── helpers ───────────────────────────────────────────────────── */
function glowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(200,210,235,.3)') {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, inner); r.addColorStop(0.16, mid); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function cloudTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  for (let i = 0; i < 14; i++) {
    const x = 128 + (Math.random() - 0.5) * 90, y = 128 + (Math.random() - 0.5) * 90, r = 50 + Math.random() * 70;
    const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const circlePts = (r, n = 64, sy = 1) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return V3(Math.cos(a) * r, Math.sin(a) * r * sy, 0); });
function makeShape(kind, mat) {
  const g = new THREE.Group();
  const edges = (geo) => g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), mat));
  const loop = (pts) => g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
  switch (kind) {
    case 'rings': [0.3, 0.55, 0.8].forEach((r) => loop(circlePts(r))); break;
    case 'ico': edges(new THREE.IcosahedronGeometry(0.72, 0)); edges(new THREE.IcosahedronGeometry(0.4, 0)); break;
    case 'torus': loop(circlePts(0.62)); loop(circlePts(1.0, 64, 0.22)); break;
    case 'octa': { edges(new THREE.OctahedronGeometry(0.72)); const m = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.42)), mat); m.rotation.y = Math.PI / 4; g.add(m); break; }
    case 'box': edges(new THREE.BoxGeometry(0.95, 0.95, 0.95)); edges(new THREE.BoxGeometry(0.5, 0.5, 0.5)); break;
    case 'frames': [0, 1, 2].forEach((i) => { const m = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1.1 - i * 0.12, 0.8 - i * 0.08)), mat); m.position.set(i * 0.12, i * 0.1, i * 0.22 - 0.22); g.add(m); }); break;
    case 'dodeca': edges(new THREE.DodecahedronGeometry(0.66, 0)); break;
    case 'tetra': edges(new THREE.TetrahedronGeometry(0.75)); loop(circlePts(0.9)); break;
    default: break;
  }
  return g;
}

// fallback portrait when no face.bin exists yet: a head-and-shoulders form
function proceduralFace(count, R) {
  const pos = [], bright = [];
  const gauss = (x, y, sx, sy) => Math.exp(-((x * x) / (2 * sx * sx) + (y * y) / (2 * sy * sy)));
  while (pos.length < count * 3) {
    const r = R();
    if (r < 0.62) { // head
      const u = R() * 2 - 1, a = R() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      let x = s * Math.cos(a) * 0.78, y = u * 1.04, z = s * Math.sin(a) * 0.9;
      if (y < -0.15) { const k = (-0.15 - y) / 0.9; x *= 1 - 0.42 * k; z *= 1 - 0.2 * k; }
      if (z > 0) { z += 0.3 * gauss(x, y + 0.08, 0.07, 0.17) * (y < 0.25 ? 1 : 0); z -= 0.14 * (gauss(x - 0.27, y - 0.17, 0.11, 0.07) + gauss(x + 0.27, y - 0.17, 0.11, 0.07)); }
      if (z < 0 && R() < 0.7) continue;
      pos.push(x * 2.3, 2.4 + y * 2.3, z * 2.3); bright.push(Math.max(0.05, z * 0.9 + 0.2 - (Math.abs(x) > 0.6 ? 0.2 : 0)) * (0.6 + R() * 0.4));
    } else if (r < 0.7) { const a = R() * Math.PI * 2, y = -R() * 1.6; pos.push(Math.cos(a) * 0.95, y, Math.sin(a) * 0.8); bright.push(0.15 + R() * 0.25); }
    else { // shoulders and chest
      const x = (R() * 2 - 1) * 5.2, y = -1.5 - R() * 4.5 + Math.abs(x) * -0.18 * (Math.abs(x) > 1.2 ? 1 : 0);
      if (Math.abs(x) > 4.8 - (y + 1.5) * -0.2) continue;
      pos.push(x, y + Math.max(0, 1.5 - Math.abs(x)) * 0.25, 0.6 - (x * x) * 0.05); bright.push((Math.abs(x) > 3.6 && y > -2.6 ? 0.55 : 0.1) * (0.5 + R() * 0.5));
    }
  }
  return { pos: new Float32Array(pos), bright: new Float32Array(bright) };
}

/* ── the scene ─────────────────────────────────────────────────── */
export function initGL(o) {
  const { NODES, byId, sound, tall, still, small, onPick, isStory, getCurrent, body } = o;
  const canvas = document.querySelector('#gl');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, powerPreference: 'high-performance' }); } catch { return null; }
  if (!renderer.getContext()) return null;
  const DPR = Math.min(devicePixelRatio, small ? 1.5 : 2);
  renderer.setPixelRatio(DPR); renderer.setClearColor(0x000000, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.006);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 600);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.06, enablePan: false, rotateSpeed: 0.5, zoomSpeed: 0.8, minDistance: 3, maxDistance: 90, autoRotate: false, autoRotateSpeed: 0.16 });

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.85, 0.55, 0.08);
  composer.addPass(bloom);
  const post = new ShaderPass(PostShader); composer.addPass(post);
  composer.addPass(new OutputPass());

  const glow = glowTexture(), blueGlow = glowTexture('rgba(170,190,255,1)', 'rgba(80,110,255,.45)');
  const uScale = { value: 1 }, uPx = { value: 25 }, uLight = { value: 300 }, uTime = { value: 0 }, uLevel = { value: 0 };
  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
  const R = rnd(7);

  /* background stars */
  const N = small ? 900 : 1600, sp = new Float32Array(N * 3), sc = new Float32Array(N * 3), ss = new Float32Array(N), sph = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const r = 25 + R() ** 0.6 * 180, u = R() * 2 - 1, a = R() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    sp.set([r * s * Math.cos(a), r * u, r * s * Math.sin(a)], i * 3);
    const b = 0.35 + R() * 0.4; sc.set([b, b, b * 1.04], i * 3);
    ss[i] = 0.06 + R() ** 5 * 0.4; sph[i] = R() * 10;
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('color', new THREE.BufferAttribute(sc, 3));
  sg.setAttribute('aSize', new THREE.BufferAttribute(ss, 1)); sg.setAttribute('aPhase', new THREE.BufferAttribute(sph, 1));
  const starU = { uTime, uScale, uLevel, uFade: { value: 0 } };
  const stars = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: starU, vertexShader: starVert, fragmentShader: dotFrag, vertexColors: true, ...additive }));
  scene.add(stars);

  /* a faint nebula, and star dust with a little depth of field */
  const nebU = { uTime, uAmount: { value: 0.25 } };
  const neb = new THREE.Mesh(new THREE.SphereGeometry(180, 48, 32), new THREE.ShaderMaterial({ uniforms: nebU, vertexShader: nebVert, fragmentShader: nebFrag, side: THREE.BackSide, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, transparent: true }));
  neb.renderOrder = -1; neb.frustumCulled = false; scene.add(neb);
  const DN = 260, dp = new Float32Array(DN * 3), dsz = new Float32Array(DN), dgl = new Float32Array(DN);
  for (let i = 0; i < DN; i++) {
    const t = R() * 6.283, ph = Math.acos(2 * R() - 1), r = 6 + R() ** 0.6 * 24;
    dp.set([Math.sin(ph) * Math.cos(t) * r * 1.25, Math.cos(ph) * r * 0.7, Math.sin(ph) * Math.sin(t) * r], i * 3); dsz[i] = 0.3 + R() * 0.4; dgl[i] = R() * 0.6;
  }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dg.setAttribute('aSize', new THREE.BufferAttribute(dsz, 1)); dg.setAttribute('aGlow', new THREE.BufferAttribute(dgl, 1));
  const dustU = { uPx: uLight, uFade: { value: 0 }, uFocus: { value: 20 }, uAperture: { value: 0.035 }, uMax: { value: 60 }, uTint: { value: new THREE.Color(0xf4f4f5).multiplyScalar(0.5) } };
  const dust = new THREE.Points(dg, new THREE.ShaderMaterial({ uniforms: dustU, vertexShader: lightVert, fragmentShader: lightFrag, ...additive })); dust.frustumCulled = false; scene.add(dust);
  const vals = { warp: 0, streak: 0, bloom: 0.85, radius: 0.55, thresh: 0.08, dust: 0 };
  const drawStreaks = () => {};

  /* portrait */
  const SPARK = V3(0, 4.5, -6); // where the gate spark floats before the click
  const faceU = { uTime, uPx, uLevel, uForm: { value: 0 }, uGone: { value: 0 }, uPulse: { value: 0 }, uFade: { value: 0 }, uSpark: { value: SPARK.clone() }, uCam: { value: V3() } };
  const faceGroup = new THREE.Group(); scene.add(faceGroup);
  function buildFace(pos, bright) {
    const n = bright.length, from = new Float32Array(n * 3), axis = new Float32Array(n * 3), phase = new Float32Array(n);
    const axes = [[0.2, 1, 0.35], [-0.8, 0.5, 0.3], [0.7, 0.45, -0.5], [0.1, -0.3, 1], [-0.4, 0.9, -0.6]].map((a) => V3(...a).normalize());
    for (let i = 0; i < n; i++) {
      const ring = R() < 0.45, ax = ring ? axes[i % axes.length].clone().add(V3().randomDirection().multiplyScalar(0.06)).normalize() : V3().randomDirection();
      const rad = (ring ? 6 + (i % axes.length) * 2.7 + (R() - 0.5) * 1.8 : 3.5 + 17 * R() ** 1.15) * 0.42;
      const f = V3().crossVectors(ax, V3().randomDirection()).normalize().multiplyScalar(rad);
      from.set([f.x, f.y, f.z], i * 3); axis.set([ax.x, ax.y, ax.z], i * 3); phase[i] = R();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aBright', new THREE.BufferAttribute(bright, 1));
    g.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1)); g.setAttribute('aFrom', new THREE.BufferAttribute(from, 3)); g.setAttribute('aAxis', new THREE.BufferAttribute(axis, 3));
    const pts = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: faceU, vertexShader: faceVert, fragmentShader: softFrag, ...additive }));
    pts.frustumCulled = false; faceGroup.clear(); faceGroup.add(pts);
  }
  { const f = proceduralFace(small ? 7000 : 11000, R); buildFace(f.pos, f.bright); }
  fetch('mind/face.json').then((r) => (r.ok ? r.json() : null)).then((j) => { if (!j?.data) return null; const s = atob(j.data), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; }).then((buf) => {
    if (!buf || buf.byteLength < 800 || buf.byteLength % 8) return;
    const dv = new DataView(buf), n = Math.floor(buf.byteLength / 8), step = small && n > 8000 ? 2 : 1, m = Math.ceil(n / step);
    const pos = new Float32Array(m * 3), bright = new Float32Array(m);
    for (let i = 0, j = 0; i < n; i += step, j++) { const k = i * 8; pos.set([dv.getInt16(k, true) / 100, dv.getInt16(k + 2, true) / 100, dv.getInt16(k + 4, true) / 100], j * 3); bright[j] = dv.getUint8(k + 6) / 255; }
    buildFace(pos, bright);
  }).catch(() => {});
  const HEAD = V3(0, 2.3, 0);
  const sparkG = new THREE.BufferGeometry(); sparkG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3), 3));
  sparkG.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array([4.2]), 1)); sparkG.setAttribute('aGlow', new THREE.BufferAttribute(new Float32Array([0.6]), 1));
  const sparkU = { uPx: uLight, uFade: { value: 0 }, uFocus: { value: 30 }, uAperture: { value: 0 }, uMax: { value: 420 }, uTint: { value: new THREE.Color(0xf4f4f5).lerp(new THREE.Color(0x6b8cff), 0.18) } };
  const sparkMat = new THREE.ShaderMaterial({ uniforms: sparkU, vertexShader: lightVert, fragmentShader: lightFrag, ...additive });
  const gateSpark = new THREE.Points(sparkG, sparkMat); gateSpark.frustumCulled = false; scene.add(gateSpark);
  const gateV = { form: 0, formAt: 0, formDur: 1, flare: 0, gaze: false, gx: 0, gy: 0, tx: 0, ty: 0, fade: 0, gone: 0 };
  const smooth = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  addEventListener('pointermove', (e) => { gateV.tx = (e.clientX / innerWidth) * 2 - 1; gateV.ty = (e.clientY / innerHeight) * 2 - 1; });

  /* the studio layout (built before the brain so the brain can drift into it) */
  const core = V3();
  const satellites = [], lineMatBase = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
  const hits = [], labels = document.querySelector('#labels');
  for (const n of NODES) {
    const grp = new THREE.Group(); grp.position.set(...n.pos);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, ...additive, opacity: 0 }));
    halo.scale.setScalar(n.big ? 2.6 : 2.4); grp.add(halo);
    const shape = n.big ? new THREE.Group() : makeShape(n.shape, lineMatBase.clone()); grp.add(shape);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(1.2, 8, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.userData.id = n.id; grp.add(hit); hits.push(hit);
    // a small family of satellite stars on fine lines
    const sat = new THREE.Group(), sCount = n.big ? 0 : 4 + Math.floor(R() * 4), sPos = [];
    for (let i = 0; i < sCount; i++) { const d = V3().randomDirection().multiplyScalar(1.6 + R() * 2.2); sPos.push(d); const st = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, ...additive, opacity: 0 })); st.position.copy(d); st.scale.setScalar(0.5 + R() * 0.5); sat.add(st); }
    const sl = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(sPos.flatMap((p) => [V3(), p])), new THREE.LineBasicMaterial({ color: 0xc8ccd6, transparent: true, opacity: 0, depthWrite: false }));
    sat.add(sl); grp.add(sat); satellites.push(sat);
    scene.add(grp);
    const lbl = document.createElement('button');
    lbl.type = 'button'; lbl.className = 'lbl' + (n.big ? ' big' : ''); lbl.dataset.node = n.id; lbl.textContent = n.title; lbl.tabIndex = -1;
    lbl.addEventListener('click', () => { if (!isStory()) onPick(n.id); });
    lbl.addEventListener('pointerenter', () => sound.touch(880));
    labels.appendChild(lbl);
    Object.assign(n, { grp, shape, halo, lbl, sat, sl, lit: 0, litTo: 0, flash: 0, spin: 0.12 + R() * 0.25, ph: R() * 6 });
  }

  /* dotted arcs */
  const arcs = [];
  function makeArc(a, b, color = 0xd9dce4, lift = 0.25, size = 0.05, spacing = 0.32) {
    const mid = a.clone().add(b).multiplyScalar(0.5), d = a.distanceTo(b);
    mid.add(V3(0, 1, 0).multiplyScalar(d * lift)).add(V3(-(b.z - a.z), 0, b.x - a.x).normalize().multiplyScalar(d * lift * 0.5));
    const c = new THREE.QuadraticBezierCurve3(a, mid, b), n = Math.max(8, Math.round(c.getLength() / spacing));
    const pts = c.getSpacedPoints(n), pos = new Float32Array(pts.length * 3), ts = new Float32Array(pts.length);
    pts.forEach((p, i) => { pos.set([p.x, p.y, p.z], i * 3); ts[i] = i / (pts.length - 1); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aT', new THREE.BufferAttribute(ts, 1));
    const u = { uTime, uScale, uReveal: { value: 0 }, uSize: { value: size }, uColor: { value: new THREE.Color(color) } };
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: u, vertexShader: arcVert, fragmentShader: dotFrag, ...additive }));
    m.frustumCulled = false; scene.add(m);
    const arc = { m, u, to: 0, curve: c }; arcs.push(arc); return arc;
  }
  for (const n of NODES) if (!n.big) n.arc = makeArc(core, V3(...n.pos));
  const others = NODES.filter((n) => !n.big);
  for (let i = 0; i < others.length; i += 2) { const a = others[i], b = others[(i + 3) % others.length]; a.arc2 = makeArc(V3(...a.pos), V3(...b.pos), 0xc0c4ce, 0.12, 0.04); }

  /* the mind ring around the core */
  const RING = 44, ringPos = new Float32Array(RING * 3), ringSize = new Float32Array(RING), ringPh = new Float32Array(RING), ringCol = new Float32Array(RING * 3);
  for (let i = 0; i < RING; i++) {
    const a = (i / RING) * Math.PI * 2 + R() * 0.2, r = 1.8 + R() * 1.1, y = (R() - 0.5) * 2.4;
    ringPos.set([Math.cos(a) * r, y, Math.sin(a) * r * 0.9], i * 3); ringSize[i] = 0.18 + R() ** 2 * 0.35; ringPh[i] = R() * 10; ringCol.set([1, 1, 1], i * 3);
  }
  const rg = new THREE.BufferGeometry();
  rg.setAttribute('position', new THREE.BufferAttribute(ringPos, 3)); rg.setAttribute('aSize', new THREE.BufferAttribute(ringSize, 1)); rg.setAttribute('aPhase', new THREE.BufferAttribute(ringPh, 1)); rg.setAttribute('color', new THREE.BufferAttribute(ringCol, 3));
  const ringU = { uTime, uScale, uLevel, uFade: { value: 0 } };
  const ring = new THREE.Points(rg, new THREE.ShaderMaterial({ uniforms: ringU, vertexShader: starVert, fragmentShader: dotFrag, vertexColors: true, ...additive }));
  scene.add(ring);

  /* brain */
  const BN = small ? 3600 : 5600, bp = new Float32Array(BN * 3), br = new Float32Array(BN), bph = new Float32Array(BN), bt = new Float32Array(BN * 3);
  const targets = NODES.filter((n) => !n.big);
  for (let i = 0; i < BN; i++) {
    let d, g = 0;
    for (let k = 0; k < 14; k++) {
      d = V3().randomDirection();
      g = Math.sin(d.x * 9 + 4 * Math.sin(d.y * 5)) * Math.cos(d.y * 8 + 3 * d.z) + 0.45 * Math.sin(d.z * 12 + d.x * 6);
      if (R() < (0.5 + 0.5 * Math.tanh(g * 2.2)) ** 2.4) break;
    }
    const shrink = 1 - R() ** 6 * 0.25, k = (1 + 0.06 * g) * shrink;
    let x = d.x * 2.4 * k, y = d.y * 1.75 * k, z = d.z * 1.9 * k;
    if (y < -0.9) y = -0.9 + (y + 0.9) * 0.4;
    z += Math.sign(d.z || 1) * 0.18; // the two hemispheres
    if (i < BN * 0.035) { x = -0.9 + (R() - 0.5) * 0.5; y = -1.1 - R() * 1.4; z = (R() - 0.5) * 0.5; } // stem
    bp.set([x, y, z], i * 3); br[i] = 0.2 + (0.5 + 0.5 * Math.tanh(g * 1.5)) * 0.6 + R() * 0.2; bph[i] = R();
    // where each brain particle settles in the studio
    const r = R(), n = targets[i % targets.length]; let p;
    if (r < 0.4) p = V3(...n.pos).add(V3().randomDirection().multiplyScalar(1.3 + R() ** 1.5 * 2.6));
    else if (r < 0.75) p = V3(...n.pos).multiplyScalar(R()).add(V3().randomDirection().multiplyScalar(0.2 + R() * 0.4));
    else if (r < 0.88) p = V3().randomDirection().multiplyScalar(1.2 + R() * 1.6);
    else p = V3((R() - 0.5) * 36, (R() - 0.5) * 24, (R() - 0.5) * 26);
    bt.set([p.x, p.y, p.z], i * 3);
  }
  const bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.BufferAttribute(bp, 3)); bg.setAttribute('aRidge', new THREE.BufferAttribute(br, 1)); bg.setAttribute('aPhase', new THREE.BufferAttribute(bph, 1)); bg.setAttribute('aTarget', new THREE.BufferAttribute(bt, 3));
  const brainU = { uTime, uScale, uPx, uLevel, uShow: { value: 0 }, uExpand: { value: 0 }, uSpark: { value: 0 }, uMorph: { value: 0 }, uRise: { value: 0 }, uCenter: { value: HEAD.clone() }, uFrom: { value: V3(0, 2.6, -0.6) } };
  const brain = new THREE.Points(bg, new THREE.ShaderMaterial({ uniforms: brainU, vertexShader: brainVert, fragmentShader: softFrag, ...additive }));
  brain.frustumCulled = false; scene.add(brain);

  /* sparks inside the brain, and the links between them */
  const SK = 14, sparks = [];
  for (let i = 0; i < SK; i++) {
    const p = HEAD.clone().add(V3((R() - 0.5) * 9, (R() - 0.5) * 6, (R() - 0.5) * 5 - 2));
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, ...additive, opacity: 0 })); s.position.copy(p); s.scale.setScalar(0.001); scene.add(s);
    sparks.push({ s, p, on: 0, to: 0 });
  }
  const sparkArcs = [];
  for (let i = 0; i < SK; i++) {
    const near = sparks.map((s, j) => [j, s.p.distanceTo(sparks[i].p)]).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, 2);
    for (const [j] of near) if (!sparkArcs.some((a) => a.ij === `${j}-${i}`)) { const a = makeArc(sparks[i].p, sparks[j].p, 0xe6e9f2, 0.1, 0.06, 0.2); a.ij = `${i}-${j}`; sparkArcs.push(a); }
  }

  /* you */
  // you: a smaller blue light in open space beside “Start a project”, not on top of it
  const youPos = V3(...(tall() ? [3.6, -11.8, 1] : [-6.6, -6.9, 0]));
  const you = new THREE.Sprite(new THREE.SpriteMaterial({ map: blueGlow, ...additive, opacity: 0 })); you.position.copy(youPos); you.scale.setScalar(2); scene.add(you);
  const youArc = makeArc(youPos, core, 0x6f86ff, 0.3, 0.07, 0.36);
  const youLbl = document.createElement('span'); youLbl.className = 'lbl you'; youLbl.textContent = 'You'; labels.appendChild(youLbl);
  const youV = { on: 0, to: 0, flash: 0 };

  /* other constellations, far out */
  const galaxies = new THREE.Group(); scene.add(galaxies);
  const galMats = [];
  for (let gi = 0; gi < 7; gi++) {
    const c = V3().randomDirection().multiplyScalar(38 + R() * 22); c.y *= 0.5;
    const pts = [c.clone()]; for (let i = 0; i < 10; i++) pts.push(c.clone().add(V3().randomDirection().multiplyScalar(1.5 + R() * 4.5)));
    pts.forEach((p, i) => { const m = new THREE.SpriteMaterial({ map: i ? glow : blueGlow, ...additive, opacity: 0 }); const s = new THREE.Sprite(m); s.position.copy(p); s.scale.setScalar(i ? 0.8 + R() : 2.2); galaxies.add(s); galMats.push([m, i ? 0.8 : 0.9]); });
    const lm = new THREE.LineBasicMaterial({ color: 0xaab0c0, transparent: true, opacity: 0, depthWrite: false });
    galaxies.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts.slice(1).flatMap((p) => [pts[0], p])), lm)); galMats.push([lm, 0.18]);
  }
  const galV = { on: 0, to: 0 };

  /* camera */
  const homeDist = () => { const a = innerWidth / innerHeight; return a < 0.8 ? 40 : a < 1.2 ? 30 : 27; };
  const homeTarget = () => V3(0, tall() ? -2.2 : 0, 0);
  const homePos = () => V3(0, 3, homeDist()).add(homeTarget());
  let anim = null;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
  function tween(toPos, toTarget, dur = 1600) {
    if (still) dur = 0;
    anim = { fp: camera.position.clone(), ft: controls.target.clone(), tp: toPos, tt: toTarget, t0: performance.now(), dur };
    body.classList.add('flying');
  }
  function nodeView(id, dist) {
    const n = byId[id], p = V3(...n.pos);
    const dir = id === 'me' ? V3(0.15, 0.2, 1) : p.clone().normalize().add(V3(0, 0.25, 0.9));
    const cam = p.clone().add(dir.normalize().multiplyScalar(dist));
    return { p, cam };
  }
  function flyTo(id) {
    const { p, cam } = nodeView(id, innerWidth < 760 ? 7 : 6.2);
    const f = p.clone().sub(cam).normalize(), r = V3().crossVectors(f, camera.up).normalize(), u = V3().crossVectors(r, f).normalize();
    const shift = innerWidth < 760 ? u.multiplyScalar(-1.9) : r.multiplyScalar(2.1);
    controls.autoRotate = false; sound.whoosh(1.8);
    tween(cam.add(shift), p.clone().add(shift));
  }
  function home(d = 1800) { controls.autoRotate = !still; tween(homePos(), homeTarget(), d); }

  /* tweens and timers */
  const tweens = [], timers = [];
  const to = (obj, key, val, dur) => {
    for (let i = tweens.length - 1; i >= 0; i--) if (tweens[i].obj === obj && tweens[i].key === key) tweens.splice(i, 1);
    if (still || !dur) { obj[key] = val; return; } tweens.push({ obj, key, from: obj[key], val, t0: performance.now(), dur });
  };
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  let focus = null;

  const toLook = (b, r, th, d) => { to(vals, 'bloom', b, d); to(vals, 'radius', r, d); to(vals, 'thresh', th, d); };
  function gatePos() { return tall() ? V3(0, -6, 62) : V3(0, -4, 40); }
  function gateLook() { return tall() ? V3(0, -7.5, -6) : V3(0, -4.5, -6); }
  function setFinal(fast) {
    tweens.length = 0; timers.forEach(clearTimeout); timers.length = 0;
    const d = fast ? 1200 : 2200;
    to(faceU.uForm, 'value', 1, d); to(faceU.uGone, 'value', 1, d);
    to(brainU.uShow, 'value', 1, d); to(brainU.uMorph, 'value', 1, d); to(brainU.uExpand, 'value', 0, d); to(brainU.uSpark, 'value', 0, d);
    to(ringU.uFade, 'value', 1, d); toLook(0.52, 0.3, 0.14, d); to(vals, 'dust', 1, d); to(starU.uFade, 'value', 1, d); to(brainU.uRise, 'value', 1, d);
    gateV.gaze = false; gateV.formAt = performance.now() - 1e6; gateV.formDur = 1; gateV.gone = 1;
    NODES.forEach((n) => { n.litTo = 1; }); arcs.forEach((a) => { a.to = sparkArcs.includes(a) ? 0 : 1; }); sparkArcs.forEach((a) => { a.u.uReveal.value = 0; });
    sparks.forEach((s) => { s.to = 0; }); youV.to = 1; galV.to = 0; focus = null;
    home(fast ? 1600 : 2400);
  }
  function reset() {
    tweens.length = 0; anim = null; timers.forEach(clearTimeout); timers.length = 0;
    faceU.uForm.value = 0; faceU.uGone.value = 0;
    Object.assign(brainU.uShow, { value: 0 }); brainU.uExpand.value = 0; brainU.uSpark.value = 0; brainU.uMorph.value = 0;
    ringU.uFade.value = 0; brainU.uRise.value = 0; starU.uFade.value = 0; Object.assign(vals, { bloom: 0.85, radius: 0.55, thresh: 0.08, dust: 0 });
    Object.assign(gateV, { form: 0, formAt: 0, formDur: 1, flare: 0, gaze: false, gone: 0 });
    NODES.forEach((n) => { n.lit = n.litTo = 0; }); arcs.forEach((a) => { a.to = 0; a.u.uReveal.value = 0; });
    sparks.forEach((s) => { s.on = s.to = 0; }); youV.on = youV.to = 0; galV.on = galV.to = 0; focus = null;
    camera.position.copy(gatePos()); controls.target.copy(gateLook()); controls.autoRotate = false;
  }

  function beat(kind) {
    const [name, arg] = kind.split(':');
    focus = null;
    switch (name) {
      case 'gate': // before the click: a swarm circles one spark, and the camera follows the pointer a little
        anim = null; camera.position.copy(gatePos()); controls.target.copy(gateLook()); gateV.gaze = !still; break;
      case 'face': // the click: the spark flares and the swarm settles into the face while the camera slowly closes in
        gateV.gaze = false; gateV.formAt = performance.now(); gateV.formDur = still ? 1 : 1800; gateV.flare = 1; sound.gather(4.4);
        tween(V3(-0.4, 0.2, tall() ? 24 : 17), V3(-0.3, -0.4, 0), 2600);
        later(() => tween(V3(-0.7, 0.4, tall() ? 18 : 12.5), V3(-0.3, -0.2, 0), 9500), 2600); break;
      case 'think': // on "let me show you how I think" the mind lights up inside the head and the face fades around it
        later(() => {
          sound.whoosh(2.4); to(brainU.uShow, 'value', 1, 1300); to(brainU.uRise, 'value', 1, 2600); to(gateV, 'gone', 1, 1700);
          tween(V3(0, 2.6, tall() ? 12.5 : 8.4), HEAD.clone().add(V3(0, 0.1, 0)), 2600);
        }, 1700); break;
      case 'brain': // the mind turns slowly; near the end of the line it bursts into sparks
        brainU.uShow.value = Math.max(brainU.uShow.value, 0.6); to(brainU.uShow, 'value', 1, 800); to(brainU.uRise, 'value', 1, 800); to(gateV, 'gone', 1, 800);
        tween(V3(1.8, 2.9, tall() ? 12 : 8), HEAD.clone(), 5000);
        later(() => {
          sound.whoosh(2.2); to(brainU.uExpand, 'value', 1, 1500); to(brainU.uSpark, 'value', 0.4, 1500); to(vals, 'dust', 1, 2500); toLook(0.7, 0.42, 0.11, 2000);
          tween(V3(-1.2, 3, tall() ? 9 : 6.2), HEAD.clone().add(V3(0, 0, -2)), 2800);
          sparks.forEach((s, i) => later(() => { s.to = 1; if (i % 3 === 0) sound.spark(); }, 300 + i * 120));
        }, 5200); break;
      case 'sparks': // a field of sparks
        to(brainU.uExpand, 'value', 1, 600); to(vals, 'dust', 1, 600); sparks.forEach((s) => { s.to = 1; });
        tween(V3(1.4, 3.3, tall() ? 10 : 7.2), HEAD.clone().add(V3(0, 0, -2.5)), 5200);
        sparkArcs.slice(0, Math.ceil(sparkArcs.length / 3)).forEach((a, i) => later(() => { a.to = 1; }, 1800 + i * 200)); break;
      case 'connect':
        sparkArcs.forEach((a, i) => later(() => { a.to = 1; if (i % 4 === 0) sound.touch(660 + i * 30); }, i * 110));
        tween(V3(-1.6, 3, tall() ? 11 : 8), HEAD.clone().add(V3(0, 0, -2)), 4200); break;
      case 'mind':
        sound.gather(2.2); sparks.forEach((s) => { s.to = 0; }); sparkArcs.forEach((a) => { a.to = 0; });
        to(brainU.uMorph, 'value', 1, 3200); to(brainU.uSpark, 'value', 0, 1500); later(() => to(brainU.uExpand, 'value', 0, 600), 3300);
        to(ringU.uFade, 'value', 1, 2200); toLook(0.52, 0.3, 0.14, 2500); to(starU.uFade, 'value', 1, 3000); to(vals, 'dust', 1, 1500); byId.me.litTo = 1; byId.me.flash = 1;
        later(() => NODES.forEach((n) => { if (n.arc) n.arc.to = 1; }), 900);
        tween(V3(1.5, 1.2, tall() ? 16 : 10), V3(0, 0, 0), 3200); break;
      case 'node': {
        const n = byId[arg]; if (!n) break; n.litTo = 1; n.flash = 1; sound.ignite(); focus = arg;
        const { p, cam } = nodeView(arg, tall() ? 8 : 5.5); tween(cam, p, 2400); break;
      }
      case 'you': {
        NODES.forEach((n) => { n.litTo = 1; if (n.arc2) n.arc2.to = 1; }); youV.to = 1; youArc.to = 1;
        const mid = youPos.clone().multiplyScalar(0.5); tween(mid.clone().add(V3(2, 3, tall() ? 26 : 17)), mid, 2600); break;
      }
      case 'spark': youV.flash = 1; sound.spark(); break;
      case 'galaxies': galV.to = 1; sound.gather(3); tween(V3(0, 14, tall() ? 95 : 72), V3(0, 0, 0), 4400); break;
      case 'invite': galV.to = 0.35; home(3000); break;
      case 'look': controls.autoRotate = !still; break;
      default: break;
    }
  }

  /* picking */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let down = null, hover = null;
  const pick = (e) => { const b = canvas.getBoundingClientRect(); ptr.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(ptr, camera); const h = ray.intersectObjects(hits)[0]; return h && byId[h.object.userData.id].lit > 0.5 ? h.object.userData.id : null; };
  canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; o.onDown?.(); });
  canvas.addEventListener('pointerup', (e) => {
    if (isStory() || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const id = pick(e); if (id) onPick(id); else if (getCurrent() && innerWidth >= 760) o.onEmpty?.();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || isStory()) return; const h = pick(e);
    if (h && h !== hover) sound.touch(880); hover = h; canvas.style.cursor = hover ? 'pointer' : 'grab';
  });
  controls.addEventListener('start', () => { if (isStory()) return; anim = null; body.classList.remove('flying'); controls.autoRotate = false; });

  /* resize + loop */
  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false); composer.setPixelRatio(DPR); composer.setSize(w, h);
    bloom.resolution.set(w * (small ? 0.5 : 1), h * (small ? 0.5 : 1));
    camera.aspect = w / h; camera.updateProjectionMatrix();
    uScale.value = (h * DPR * 0.5) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const L = Math.min(h, w * 1.6); // light size follows the shorter side, so phones and desktops glow alike
    uPx.value = L * DPR * 0.032; uLight.value = L * DPR * 0.45; sparkU.uPx = { value: L * DPR * 0.24 }; sparkMat.uniforms.uPx = sparkU.uPx; post.uniforms.uAspect.value = w / h;
  }
  addEventListener('resize', resize); resize();
  // half-resolution bloom on phones spreads wider, so it runs a little softer there
  const bloomK = small ? 0.78 : 1; post.uniforms.uGrain.value = small ? 0.55 : 1;
  camera.position.copy(homePos());

  let level = 0, levelTo = 0, pulse = 0;
  const v = new THREE.Vector3(), clock = new THREE.Clock();
  function place(el, pos, dx, dy, center, vis) {
    v.copy(pos).project(camera);
    if (vis < 0.02 || v.z > 1 || Math.abs(v.x) > 1.2 || Math.abs(v.y) > 1.2) { el.style.opacity = 0; el.style.visibility = 'hidden'; return; }
    el.style.visibility = 'visible';
    const x = (v.x * 0.5 + 0.5) * innerWidth, y = (-v.y * 0.5 + 0.5) * innerHeight, d = camera.position.distanceTo(pos);
    el.style.opacity = (Math.max(0.15, Math.min(1, 40 / d - 0.1)) * vis).toFixed(2);
    const flip = !center && x + dx + el.offsetWidth > innerWidth - 8;
    el.style.transform = center ? `translate(${x}px,${y + dy}px) translate(-50%,0)` : flip ? `translate(${x - dx}px,${y}px) translate(-100%,-50%)` : `translate(${x + dx}px,${y}px) translate(0,-50%)`;
  }
  function frame() {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime, now = performance.now();
    uTime.value = t; post.uniforms.uTime.value = t;
    for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i], k = Math.min(1, (now - w.t0) / w.dur); w.obj[w.key] = w.from + (w.val - w.from) * ease(k); if (k >= 1) tweens.splice(i, 1); }
    if (anim) {
      const k = anim.dur ? Math.min(1, (now - anim.t0) / anim.dur) : 1, e = ease(k);
      camera.position.lerpVectors(anim.fp, anim.tp, e); controls.target.lerpVectors(anim.ft, anim.tt, e);
      if (k >= 1) { anim = null; body.classList.remove('flying'); }
    }
    controls.update();
    level += (levelTo - level) * 0.25; pulse *= 0.9; uLevel.value = level; faceU.uPulse.value = pulse;
    const kk = Math.min(1, dt * 2);
    bloom.strength += ((vals.bloom + level * 0.2) * bloomK - bloom.strength) * kk; bloom.radius += (vals.radius - bloom.radius) * kk; bloom.threshold += (vals.thresh - bloom.threshold) * kk;
    // the gate: fade in, the click's flare, the swarm forming, the spark travelling into the face
    gateV.fade = Math.min(1, gateV.fade + dt * 0.35);
    if (gateV.formAt) gateV.form = Math.min(1, (now - gateV.formAt) / gateV.formDur);
    gateV.flare *= Math.exp(-dt * 1.4);
    faceU.uForm.value = gateV.form; faceU.uFade.value = gateV.fade; faceU.uGone.value = gateV.gone; faceU.uCam.value.copy(camera.position);
    { const i = smooth(gateV.form, 0.05, 0.6), sp = SPARK.clone().lerp(V3(-0.2, 0.9, 0.6), i);
      sparkG.attributes.position.setXYZ(0, sp.x, sp.y, sp.z); sparkG.attributes.aSize.setX(0, 4.2 * (1 - i * 0.5));
      sparkG.attributes.aGlow.setX(0, (still ? 0.6 : 0.55 + 0.35 * Math.sin(t * 1.1)) + gateV.flare * 1.8);
      sparkG.attributes.position.needsUpdate = sparkG.attributes.aSize.needsUpdate = sparkG.attributes.aGlow.needsUpdate = true;
      sparkU.uFade.value = gateV.fade * (1 - smooth(gateV.form, 0.45, 0.85)) * (1 - gateV.gone); }
    if (gateV.gaze && !anim) {
      gateV.gx += (gateV.tx - gateV.gx) * Math.min(1, dt * 1.6); gateV.gy += (gateV.ty - gateV.gy) * Math.min(1, dt * 1.6);
      camera.position.copy(gatePos()).add(V3(gateV.gx * 4 + Math.sin(t * 0.25) * 0.7, -gateV.gy * 2.2 + Math.sin(t * 0.19) * 0.4, 0)); controls.target.copy(gateLook());
    }
    dustU.uFade.value = vals.dust; nebU.uAmount.value = 0.25 + 0.75 * vals.dust; dustU.uFocus.value = camera.position.distanceTo(controls.target);
    if (!still) {
      stars.rotation.y += dt * 0.003; dust.rotation.y += dt * 0.004;
      faceGroup.rotation.y = Math.sin(t * 0.25) * 0.08 * gateV.form;
      for (const n of NODES) { n.shape.rotation.y += dt * n.spin; n.shape.rotation.x = Math.sin(t * 0.3 + n.ph) * 0.3; n.sat.rotation.y += dt * 0.04; }
    }
    for (const a of arcs) a.u.uReveal.value += ((a.to ? 1.05 : 0) - a.u.uReveal.value) * (a.to ? 0.025 : 0.08);
    for (const s of sparks) { s.on += (s.to - s.on) * 0.07; s.s.material.opacity = s.on * (0.75 + 0.25 * Math.sin(t * 3 + s.p.x)); s.s.scale.setScalar(0.001 + s.on * Math.min(0.9, camera.position.distanceTo(s.p) * 0.12) * (1 + level * 0.4)); }
    youV.on += (youV.to - youV.on) * 0.04; youV.flash *= 0.95;
    you.material.opacity = 0.88 * youV.on; you.scale.setScalar(2 * (1 + youV.flash * 0.8));
    galV.on += (galV.to - galV.on) * 0.03; for (const [m, max] of galMats) m.opacity = max * galV.on;
    const story = isStory(), current = getCurrent();
    for (const n of NODES) {
      n.lit += (n.litTo - n.lit) * 0.06; n.flash *= 0.95;
      const on = n.id === current || n.id === hover || n.id === focus;
      const haloTo = n.lit * (on ? 0.55 : n.big ? 0.7 : 0.32) + n.flash * 0.45 + (n.big ? level * 0.4 : 0);
      n.halo.material.opacity += (haloTo - n.halo.material.opacity) * 0.15;
      n.halo.scale.setScalar((n.big ? 2.6 : 2.4) * (1 + n.flash * 0.9));
      n.shape.scale.setScalar(Math.max(0.0001, n.lit * (on ? 1.2 : 1) * (1 + n.flash * 0.25)));
      n.sat.children.forEach((c) => { if (c.isSprite) c.material.opacity = 0.6 * n.lit; }); n.sl.material.opacity = 0.16 * n.lit;
      n.lbl.classList.toggle('on', on); n.lbl.classList.toggle('pill', on && (story || !!current));
      place(n.lbl, n.grp.position, innerWidth < 760 ? 26 : 34, n.big && tall() ? 30 : 46, n.big, story ? (n.id === focus ? n.lit : 0) : n.lit);
    }
    youLbl.classList.toggle('pill', story);
    place(youLbl, youPos, 26, 0, false, youV.on);
    composer.render();
  }
  requestAnimationFrame(frame);
  return { flyTo, home, beat, reset, setFinal, setLevel(x) { levelTo = x; }, pulse(x) { pulse = Math.max(pulse, x); } };
}
