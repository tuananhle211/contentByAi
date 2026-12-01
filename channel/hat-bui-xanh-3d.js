// Cảnh 3D cho kênh Hạt Bụi Xanh (three.js qua engine/gl3d.js). Video dùng: meta.gpu: true, meta.post: 'cosmos'.
//   const T = await earthTextures('/videos/<slug>/assets/');   // earth-day / earth-night / earth-clouds .jpg
//   three(k, 'earth', earthScene(T), earthUpdate({ spin, dist }), 0, 0, k.W, k.H);
//   three(k, 'bh', blackHoleScene(), blackHoleUpdate({ orbit, dist, tilt }));
import { THREE, texture, starfield } from '/engine/gl3d.js';

const OUT = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';

// ---------- Trái Đất ----------
export async function earthTextures(dir) {
  const [day, night, clouds] = await Promise.all(['earth-day', 'earth-night', 'earth-clouds'].map((n) => texture(`${dir}${n}.jpg`, { linear: n === 'earth-clouds' })));
  clouds.wrapS = THREE.RepeatWrapping; // mây trôi theo thời gian → phải lặp, không thì vệt sọc ở mép (lỗi lộ ra sau ~5 phút)
  return { day, night, clouds };
}
export const earthScene = (T) => () => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.1, 1000);
  scene.add(starfield(7000, 400));
  const sun = new THREE.Vector3(-1, 0.15, 0.45).normalize();
  const mat = new THREE.ShaderMaterial({
    uniforms: { dayMap: { value: T.day }, nightMap: { value: T.night }, cloudMap: { value: T.clouds }, sunDir: { value: sun }, time: { value: 0 } },
    vertexShader: `varying vec3 vN; varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D dayMap, nightMap, cloudMap; uniform vec3 sunDir; uniform float time; varying vec3 vN; varying vec2 vUv; varying vec3 vW;
      void main(){
        vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vW);
        float ndl = dot(N, sunDir); float day = smoothstep(-0.12, 0.22, ndl);
        vec3 dc = texture2D(dayMap, vUv).rgb;
        float cl = texture2D(cloudMap, vUv + vec2(time * 0.0015, 0.0)).r;
        float water = smoothstep(0.02, 0.12, dc.b - dc.r);
        vec3 lit = dc * (0.08 + 1.25 * max(ndl, 0.0));
        lit = mix(lit, vec3(1.0) * (0.06 + 1.15 * max(ndl, 0.0)), cl * 0.9);
        vec3 R = reflect(-sunDir, N); float spec = pow(max(dot(R, V), 0.0), 45.0) * water * (1.0 - cl) * day;
        vec3 night = texture2D(nightMap, vUv).rgb * vec3(1.0, 0.85, 0.6) * 2.2 * (1.0 - day) * (1.0 - cl * 0.8);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
        vec3 atm = vec3(0.3, 0.55, 1.0) * fres * (0.15 + 1.2 * smoothstep(-0.3, 0.6, ndl));
        gl_FragColor = vec4(lit * day + night + spec * vec3(1.0, 0.92, 0.75) * 1.4 + atm, 1.0);` + OUT,
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 160, 80), mat);
  earth.rotation.z = 0.41;
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.07, 96, 48), new THREE.ShaderMaterial({
    uniforms: { sunDir: { value: sun } }, side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    vertexShader: `varying vec3 vNv; varying vec3 vN; void main(){ vNv = normalize(normalMatrix * normal); vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 sunDir; varying vec3 vNv; varying vec3 vN;
      void main(){ float i = pow(clamp(0.72 - dot(vNv, vec3(0.0, 0.0, 1.0)), 0.0, 2.0), 3.2);
        float lit = 0.12 + smoothstep(-0.35, 0.55, dot(normalize(vN), sunDir));
        gl_FragColor = vec4(vec3(0.3, 0.58, 1.0) * i * lit * 1.1, 1.0);` + OUT,
  }));
  scene.add(earth, atmo);
  return { scene, camera, earth, mat };
};
// o.spin vòng quay (radian/giây), o.dist khoảng cách (hàm theo k hoặc số), o.lon kinh độ quay về phía camera lúc t = 0.
export const earthUpdate = (o = {}) => (st, k) => {
  st.mat.uniforms.time.value = k.gt;
  st.earth.rotation.y = (o.lon ?? -1.9) + k.t * (o.spin ?? 0.05);
  const d = typeof o.dist === 'function' ? o.dist(k) : o.dist ?? 4.2;
  st.camera.position.set(0, 0.1 * d / 4, d); st.camera.lookAt(o.look ?? 0, 0, 0);
};

// ---------- Hố đen ----------
const NOISE = `float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
  float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * vn(p); p *= 2.03; a *= 0.5; } return v; }`;
// Đĩa bồi tụ: nhiễu fbm trong toạ độ cực (kéo dài theo vòng quay) → các dải khí xoáy, không thành vòng đồng tâm đều.
const DISK_FS = NOISE + `
  uniform float time, rIn, rOut, gain, arcs; varying vec2 vP;
  void main(){
    float r = length(vP); float a = atan(vP.y, vP.x);
    float temp = clamp((rOut - r) / (rOut - rIn), 0.0, 1.0);
    float sw = a - time * 0.9 / pow(r, 1.5);
    vec2 q = vec2(cos(sw), sin(sw)) * 1.6 + vec2(log(r) * 3.5, 0.0);
    float n = fbm(vec2(sw * 2.2, log(r) * 9.0) + fbm(q * 2.0) * 1.5);
    n = 0.35 + 0.9 * smoothstep(0.25, 0.85, n);
    float dop = 1.0 + 0.8 * sin(a);
    vec3 col = mix(vec3(1.0, 0.33, 0.07), vec3(1.0, 0.85, 0.6), pow(temp, 1.8));
    float edge = smoothstep(rIn * 0.98, rIn * 1.18, r) * smoothstep(rOut, rOut * 0.55, r);
    float arc = mix(1.0, 0.15 + 0.85 * pow(abs(sin(a)), 1.5), arcs);
    float I = pow(temp, 1.4) * n * dop * edge * arc * gain;
    gl_FragColor = vec4(col * I, I);`;
function diskMat(rIn, rOut, gain, arcs) {
  return new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, rIn: { value: rIn }, rOut: { value: rOut }, gain: { value: gain }, arcs: { value: arcs } },
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: DISK_FS + OUT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
}
export const blackHoleScene = () => () => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.1, 1000);
  scene.add(starfield(9000, 400, 11));
  const hole = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 48), new THREE.MeshBasicMaterial({ color: 0x000000 }));
  const disk = new THREE.Mesh(new THREE.RingGeometry(1.55, 6.2, 360, 24), diskMat(1.55, 6.2, 2.4, 0)); disk.rotation.x = -Math.PI / 2;
  // ảnh đĩa phía sau bị hấp dẫn bẻ cong → vòng quay mặt về camera, chủ yếu cung trên/dưới
  const lens = new THREE.Mesh(new THREE.RingGeometry(1.08, 2.9, 360, 8), diskMat(1.08, 2.9, 1.1, 1));
  const photon = new THREE.Mesh(new THREE.RingGeometry(0.96, 1.2, 256, 4), new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec2 vP; void main(){ float r = length(vP); float a = atan(vP.y, vP.x);
      float I = exp(-pow((r - 1.035) / 0.03, 2.0)) * 1.4 + exp(-pow((r - 1.06) / 0.09, 2.0)) * 0.35; I *= 0.75 + 0.45 * sin(a);
      gl_FragColor = vec4(vec3(1.0, 0.72, 0.42) * I, I);` + OUT,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  lens.renderOrder = 1; photon.renderOrder = 2; disk.renderOrder = 3;
  scene.add(hole, lens, photon, disk);
  return { scene, camera, mats: [disk.material, lens.material], lens, photon };
};
// o.orbit (radian/giây), o.dist, o.tilt (độ cao camera so với mặt đĩa, radian)
export const blackHoleUpdate = (o = {}) => (st, k) => {
  for (const m of st.mats) m.uniforms.time.value = k.gt;
  const d = typeof o.dist === 'function' ? o.dist(k) : o.dist ?? 12, a = 0.6 + k.t * (o.orbit ?? 0.04), el = o.tilt ?? 0.13;
  st.camera.position.set(Math.sin(a) * d * Math.cos(el), d * Math.sin(el), Math.cos(a) * d * Math.cos(el));
  st.camera.lookAt(0, 0, 0);
  // vòng thấu kính + vòng photon luôn quay mặt về camera, đặt hơi lùi sau tâm để hố đen che phần giữa
  const back = st.camera.position.clone().normalize().multiplyScalar(-0.02);
  for (const m of [st.lens, st.photon]) { m.quaternion.copy(st.camera.quaternion); m.position.copy(back); }
};

// ---------- Trái Đất + Mặt Trăng (tập 115) ----------
//   const M = await texture('/videos/<slug>/assets/moon-tex.jpg');
//   three(k, 'em', earthMoonScene(T, M), earthMoonUpdate({ moonDist, moonAng, cam, look, fade }));
// Bán kính Mặt Trăng = 0,273 Trái Đất; khoảng cách thật ≈ 60 bán kính Trái Đất (o.moonDist, mặc định 60).
export const earthMoonScene = (T, moonTex) => () => {
  const st = earthScene(T)();
  const sun = new THREE.Vector3(-1, 0.15, 0.45).normalize();
  const mmat = new THREE.ShaderMaterial({
    uniforms: { map: { value: moonTex }, sunDir: { value: sun }, fade: { value: 1 } },
    vertexShader: 'varying vec3 vN; varying vec2 vUv; void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D map; uniform vec3 sunDir; uniform float fade; varying vec3 vN; varying vec2 vUv;
      void main(){ float ndl = max(dot(normalize(vN), sunDir), 0.0); vec3 c = texture2D(map, vUv).rgb * (0.03 + 1.25 * ndl);
        gl_FragColor = vec4(c, fade);` + OUT,
    transparent: true,
  });
  st.moon = new THREE.Mesh(new THREE.SphereGeometry(0.273, 96, 48), mmat);
  st.mmat = mmat;
  st.scene.add(st.moon);
  return st;
};
// o.moonDist (bán kính Trái Đất), o.moonAng (radian quanh trục y, 0 = phía camera bên phải), o.cam [x,y,z] hoặc hàm(k),
// o.look [x,y,z], o.fade 0..1 (1 = còn, 0 = biến mất), o.spin, o.lon như earthUpdate.
export const earthMoonUpdate = (o = {}) => (st, k) => {
  st.mat.uniforms.time.value = k.gt;
  st.earth.rotation.y = (o.lon ?? -1.9) + k.t * (o.spin ?? 0.05);
  const v = (x) => (typeof x === 'function' ? x(k) : x);
  const d = v(o.moonDist) ?? 60, a = v(o.moonAng) ?? 0.35;
  st.moon.position.set(Math.cos(a) * d, 0, -Math.sin(a) * d);
  st.moon.rotation.y = -a + Math.PI; // mặt gần luôn quay về Trái Đất
  const f = v(o.fade) ?? 1; st.mmat.uniforms.fade.value = f; st.moon.visible = f > 0.002;
  st.earth.rotation.z = v(o.tilt) ?? 0.41; // nghiêng trục (radian), mặc định 23,4°
  const c = v(o.cam) ?? [0, 0.4, 4.4], l = v(o.look) ?? [0, 0, 0];
  st.camera.position.set(...c); st.camera.lookAt(...l);
};

// ---------- Ngôi sao + hành tinh (tập 154: Mặt Trời chết) ----------
// Một cảnh dùng cho: Mặt Trời hôm nay, sao khổng lồ đỏ phình to nuốt hành tinh, sao lùn trắng, ngôi sao nuốt hành tinh.
//   const SYS = starSystemScene({ planets: SOLAR, T });          // T (tuỳ chọn) = earthTextures → Trái Đất có ảnh thật
//   const st = three(k, 'sys', SYS, starSystemUpdate({ sunR, hot, cam, look, earthA, burn, shells, orbits }), 0, 0, W, H);
//   const [x, y] = toScreen(st, st.planets.earth, 0, 0, W, H);  // đặt nhãn 2D
// Đơn vị: 1 AU = 10 đơn vị cảnh. sunR tính bằng AU (Mặt Trời thật 0,00465 AU — quá nhỏ, cảnh hệ hành tinh nên phóng đại ~0,03–0,05).
// hot: 0 = khổng lồ đỏ (ô đối lưu to, đỏ cam) · 1 = Mặt Trời hôm nay (hạt mịn, vàng trắng) · 2 = sao lùn trắng (trắng xanh, phẳng).
export const AU = 10;
export const SOLAR = [
  { name: 'mercury', a: 0.39, r: 0.3, color: '#9C8F86', a0: 1.2 },
  { name: 'venus', a: 0.72, r: 0.42, color: '#E3C38B', a0: 2.6 },
  { name: 'earth', a: 1.0, r: 0.45, color: '#2E86DE', a0: 0.4 },
  { name: 'mars', a: 1.52, r: 0.34, color: '#C1502E', a0: 4.0 },
];
const STAR_FS = `
  uniform float time, hot, cells, seed; varying vec3 vP; varying vec3 vN; varying vec3 vW;
  vec3 h33(vec3 p){ p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6))); return fract(sin(p) * 43758.5453); }
  vec2 cell(vec3 p, float t){ vec3 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 g = vec3(float(x), float(y), float(z)); vec3 o = h33(i + g); o = 0.5 + 0.42 * sin(t + 6.2831 * o);
      float d = length(g + o - f); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; } }
    return vec2(d1, d2); }
  float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = h33(i).x, b = h33(i + vec3(1,0,0)).x, c = h33(i + vec3(0,1,0)).x, d = h33(i + vec3(1,1,0)).x;
    float e = h33(i + vec3(0,0,1)).x, g = h33(i + vec3(1,0,1)).x, h = h33(i + vec3(0,1,1)).x, j = h33(i + vec3(1,1,1)).x;
    return mix(mix(mix(a, b, f.x), mix(c, d, f.x), f.y), mix(mix(e, g, f.x), mix(h, j, f.x), f.y), f.z); }
  void main(){
    vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vW); float mu = clamp(dot(N, V), 0.0, 1.0);
    vec3 s = normalize(vP);
    float hc = clamp(hot, 0.0, 1.0), dw = clamp(hot - 1.0, 0.0, 1.0);
    vec3 warp = vec3(n3(s * 3.0 + 1.7), n3(s * 3.0 + 9.2), n3(s * 3.0 + 4.4)) - 0.5;
    vec2 c = cell(s * cells + seed + warp * mix(1.6, 0.9, hc), time * 0.22);
    float lane = smoothstep(0.0, mix(0.55, 0.28, hc), c.y - c.x);
    float gran = mix(0.42, 1.0, lane) * (1.0 - mix(0.45, 0.25, hc) * smoothstep(0.1, 0.9, c.x));
    float big = n3(s * 2.2 + vec3(time * 0.015)) * 0.6 + n3(s * 5.0 - vec3(time * 0.02)) * 0.4;
    float I = mix(gran * (0.7 + 0.6 * big), 1.0, dw * 0.85);
    float limb = 1.0 - mix(0.75, 0.6, hc) * (1.0 - pow(mu, 0.6));
    vec3 giant = vec3(1.0, 0.26, 0.07), sun = vec3(1.0, 0.6, 0.24), dwarf = vec3(0.74, 0.84, 1.0);
    vec3 col = hot < 1.0 ? mix(giant, sun, hot) : mix(sun, dwarf, dw);
    float gain = hot < 1.0 ? mix(1.05, 1.35, hot) : mix(1.35, 2.4, dw);
    gl_FragColor = vec4(col * I * limb * gain, 1.0);` + OUT;
const GLOW_FS = `uniform vec3 col; uniform float gain, inner; varying vec2 vUv;
  void main(){ float d = length(vUv - 0.5) * 2.0; float x = max(d - inner, 0.0) / (1.0 - inner);
    float I = gain * (exp(-x * 5.0) * 0.55 + exp(-x * 16.0) * 0.9) * smoothstep(1.0, 0.8, d);
    gl_FragColor = vec4(col * I, I);` + OUT;
const PLANET_FS = NOISE + `
  uniform vec3 color; uniform float burn, useMap, time; uniform sampler2D map; varying vec3 vN; varying vec3 vW; varying vec2 vUv;
  void main(){
    vec3 L = normalize(-vW); float ndl = max(dot(normalize(vN), L), 0.0);
    vec3 base = useMap > 0.5 ? texture2D(map, vUv).rgb : color * (0.85 + 0.3 * fbm(vUv * vec2(10.0, 5.0)));
    vec3 lit = base * (0.13 + 1.1 * ndl);
    float cr = smoothstep(0.52, 0.7, fbm(vUv * vec2(14.0, 7.0) + vec2(time * 0.01, 0.0)));
    vec3 lava = mix(vec3(0.07, 0.03, 0.02) * (0.3 + ndl), vec3(1.0, 0.32, 0.04) * 2.2, cr);
    gl_FragColor = vec4(mix(lit, lava, burn), 1.0);` + OUT;
const SHELL_FS = `uniform vec3 col; uniform float a; varying vec3 vNv;
  void main(){ float f = 1.0 - abs(dot(normalize(vNv), vec3(0.0, 0.0, 1.0))); float I = a * (pow(f, 2.5) * 1.1 + 0.12);
    gl_FragColor = vec4(col * I, I);` + OUT;
const VS_W = 'varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec2 vUv; void main(){ vP = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';

export const starSystemScene = (o = {}) => () => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(o.fov ?? 34, 16 / 9, 0.05, 2000);
  scene.add(starfield(8000, 900, o.seed ?? 5));
  const smat = new THREE.ShaderMaterial({ uniforms: { time: { value: 0 }, hot: { value: 1 }, cells: { value: 30 }, seed: { value: 3.1 } }, vertexShader: VS_W, fragmentShader: STAR_FS });
  const star = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 64), smat);
  const gmat = new THREE.ShaderMaterial({ uniforms: { col: { value: new THREE.Color(1, 0.7, 0.4) }, gain: { value: 1 }, inner: { value: 0.3 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: GLOW_FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), gmat); glow.renderOrder = 2;
  scene.add(star, glow);
  const planets = {}, orbits = {};
  for (const p of o.planets ?? SOLAR) {
    const useMap = p.name === 'earth' && o.T ? 1 : 0;
    const m = new THREE.ShaderMaterial({ uniforms: { color: { value: new THREE.Color(p.color) }, burn: { value: 0 }, useMap: { value: useMap }, map: { value: useMap ? o.T.day : null }, time: { value: 0 } }, vertexShader: VS_W, fragmentShader: PLANET_FS });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.r, 64, 32), m); mesh.userData = p; planets[p.name] = mesh;
    const ring = new THREE.Mesh(new THREE.RingGeometry(1 - 0.0025, 1 + 0.0025, 360, 1), new THREE.MeshBasicMaterial({ color: 0xF5F1E6, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; orbits[p.name] = ring;
    scene.add(mesh, ring);
  }
  const shells = [0, 1, 2].map((i) => {
    const m = new THREE.ShaderMaterial({ uniforms: { col: { value: new THREE.Color(['#7FD3C8', '#E5583B', '#6FA8FF'][i]) }, a: { value: 0 } },
      vertexShader: 'varying vec3 vNv; void main(){ vNv = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: SHELL_FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const s = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 48), m); s.renderOrder = 3; s.visible = false; scene.add(s); return s;
  });
  return { scene, camera, star, smat, glow, gmat, planets, orbits, shells };
};
// Mọi tham số nhận số hoặc hàm (k) => số. o.sunR (AU) · o.hot (0..2) · o.glow (độ sáng quầng, mặc định 1)
// o.cam [x,y,z] (đơn vị cảnh) hoặc o.camDist + o.camTilt (radian) + o.camOrbit (radian/giây) · o.look [x,y,z]
// o.speed (tốc độ quay quanh, mặc định 1; 0 = đứng yên) · o.a { earth: 1.5 } đổi bán kính quỹ đạo (AU) từng hành tinh
// o.show { mercury: 0 } ẩn hành tinh · o.burn { earth: 0..1 } bề mặt thành dung nham · o.orbits 0..1 độ rõ vòng quỹ đạo
// o.shells 0..1 lớp vỏ khí (tinh vân) nở ra quanh sao · o.shellR bán kính tối đa (AU, mặc định 0,6)
// Hành tinh tự biến mất khi bị sao nuốt (sunR ≥ quỹ đạo).
export const starSystemUpdate = (o = {}) => (st, k) => {
  const v = (x, d) => { const r = typeof x === 'function' ? x(k) : x; return r ?? d; };
  const R = v(o.sunR, 0.04) * AU, hot = v(o.hot, 1);
  st.smat.uniforms.time.value = k.gt; st.smat.uniforms.hot.value = hot;
  st.smat.uniforms.cells.value = hot < 1 ? 4.5 + 30 * Math.pow(hot, 2) : 34.5 + 20 * (hot - 1);
  st.star.scale.setScalar(R);
  const gc = hot < 1 ? [1, 0.32 + 0.38 * hot, 0.12 + 0.26 * hot] : [1 - 0.3 * (hot - 1), 0.7 + 0.15 * (hot - 1), 0.38 + 0.62 * (hot - 1)];
  st.gmat.uniforms.col.value.setRGB(...gc); st.gmat.uniforms.gain.value = v(o.glow, 1);
  st.glow.scale.setScalar(2 * R / 0.3);
  const sp = v(o.speed, 1), A = o.a ?? {}, S = o.show ?? {}, B = o.burn ?? {}, ob = v(o.orbits, 1);
  for (const [n, m] of Object.entries(st.planets)) {
    const p = m.userData, a = v(A[n], p.a), ang = p.a0 + k.gt * sp * 0.35 / Math.pow(Math.max(p.a, 0.05), 1.5);
    m.position.set(Math.cos(ang) * a * AU, 0, -Math.sin(ang) * a * AU);
    m.rotation.y = k.gt * 0.3;
    m.material.uniforms.burn.value = v(B[n], 0); m.material.uniforms.time.value = k.gt;
    const vis = v(S[n], 1); m.visible = vis > 0.01 && R < a * AU - p.r * 0.2;
    const ring = st.orbits[n]; ring.scale.setScalar(a * AU); ring.material.opacity = 0.32 * ob * vis; ring.visible = ob * vis > 0.01;
  }
  const sh = v(o.shells, 0), sr = v(o.shellR, 0.6) * AU;
  st.shells.forEach((s, i) => { const q = Math.max(0, Math.min(1, sh * 1.4 - i * 0.2)); s.visible = q > 0.001; s.scale.setScalar(R * 1.05 + (sr - R) * q * (0.55 + 0.22 * i)); s.material.uniforms.a.value = 0.7 * Math.sin(Math.PI * Math.min(q, 0.999)) ** 0.6; });
  const cam = v(o.cam);
  if (cam) st.camera.position.set(...cam);
  else { const d = v(o.camDist, 30), el = v(o.camTilt, 0.35), az = 0.4 + k.t * v(o.camOrbit, 0.02); st.camera.position.set(Math.sin(az) * d * Math.cos(el), d * Math.sin(el), Math.cos(az) * d * Math.cos(el)); }
  st.camera.lookAt(...(v(o.look) ?? [0, 0, 0]));
  st.glow.quaternion.copy(st.camera.quaternion);
};
