// Kỳ Án Phố Sương — bộ dựng nhân vật (22/11/2026).
// Phong cách: 2D kiểu anime trinh thám, đổ bóng cel 2 tông (vùng tối có cạnh sắc, ngả tím lạnh), viền màu (không viền đen),
// ánh viền (rim light) theo màu nguồn sáng cảnh, mắt nhiều lớp (tròng chuyển màu, đồng tử, 2 đốm sáng), tóc theo lọn có vệt bóng.
// Đầu xoay 3/4 bằng mô hình trụ: mắt, mũi, miệng nằm trên một hình trụ quay góc φ → mắt xa hẹp lại, cằm lệch theo hướng nhìn.
//
//   nguoi(k, x, yChân, cao, o)
//     o.body  'kid' | 'girl' | 'man' | 'woman' | 'old' | 'oldW'
//     o.turn  -1..1 (đầu quay sang phải người xem khi > 0), o.bodyTurn (mặc định turn·0.6), o.tilt (độ, nghiêng đầu)
//     o.face  calm | think | smile | happy | smirk | shock | fear | sad | cry | angry | suspicious | nervous | blank | sleep | determined | grin
//     o.talk 0..1, o.look -1..1 (liếc ngang), o.lookY, o.blush 0..1, o.tears 0..1, o.sweat 0..1, o.glint 0..1 (loé kính / mắt khi "ra rồi")
//     o.pose  stand | think | hips | cross | hold | point | wave | raise | cover | pocket | behind | watch | shrug | present | write | fists | phone | cup
//             hoặc { l: 'down', r: 'chin' } từng tay (l/r theo phía người xem); o.hold: 'watch' | 'notebook' | 'cup' | 'key' | 'letter' | 'flashlight' | 'umbrella'
//     o.walk  pha bước (radian; truyền x / 9 để chân khớp quãng đường), o.sit true (ngồi ghế, đùi rút ngắn)
//     o.light { x, y (hướng TỚI nguồn sáng), rim (màu ánh viền), rimA, amb (màu bóng) } — xem LIGHT
//     Preset trang phục: skin, eyes, hair (bob|messy|short|neat|old|clip|long|slick|bun|perm|pony|curtain|bald), hairColor,
//       layers: [{ type, color, color2, len, sleeve, neck, open }…] (từ trong ra ngoài), bottom { type, color }, legs (màu tất),
//       shoes { type, color }, scarf { color, color2 }, glasses 'round'|'square', mustache, beard, stubble, hat { type, color }, wrinkles
//   bust(k, cx, cy, cỡĐầu, o) — vẽ người sao cho tâm đầu ở (cx, cy), đầu rộng ≈ cỡĐầu (dùng cho cận mặt, thẻ nghi phạm).
import { vary, mix } from '/channel/nhan-gian-hd.js';

const D = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const T = (k) => k.gt ?? 0;

// ---------- ánh sáng mẫu ----------
// x, y: hướng tới nguồn sáng (âm = bên trái / phía trên). rim: màu ánh viền; amb: màu vùng tối (ngả tím lạnh cho sang).
export const LIGHT = {
  lamp: { x: -0.6, y: -0.7, rim: '#ffd59a', rimA: 0.55, amb: '#3d3152' },     // đèn ấm bên trái
  lampR: { x: 0.6, y: -0.7, rim: '#ffd59a', rimA: 0.55, amb: '#3d3152' },
  day: { x: -0.4, y: -0.9, rim: '#fff4e0', rimA: 0.35, amb: '#4a4a68' },      // trời sương, sáng tản
  dusk: { x: 0.7, y: -0.5, rim: '#ffb27a', rimA: 0.6, amb: '#35385e' },       // hoàng hôn sau lưng bên phải
  night: { x: -0.5, y: -0.8, rim: '#9fc4ff', rimA: 0.5, amb: '#1f2546' },     // trăng / đèn đường lạnh
  fire: { x: -0.7, y: 0.2, rim: '#ffab5a', rimA: 0.7, amb: '#2e2238' },       // lò sưởi thấp bên trái
};

// ---------- hình học ----------
// Đường khép kín qua các đỉnh: [x, y] = đỉnh mềm (cong qua trung điểm), [x, y, 1] = đỉnh sắc.
export function shapeP(pts, closed = true) {
  const p = new Path2D(), n = pts.length;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (!closed) {
    p.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < n - 1; i++) { const a = pts[i], m = mid(a, pts[i + 1]); if (a[2]) { p.lineTo(a[0], a[1]); p.lineTo(m[0], m[1]); } else p.quadraticCurveTo(a[0], a[1], m[0], m[1]); }
    p.lineTo(pts[n - 1][0], pts[n - 1][1]);
    return p;
  }
  const s0 = pts[0][2] ? pts[0] : mid(pts[n - 1], pts[0]);
  p.moveTo(s0[0], s0[1]);
  for (let i = 0; i < n; i++) {
    const a = pts[i], m = mid(a, pts[(i + 1) % n]);
    if (i === 0 && a[2]) { p.lineTo(m[0], m[1]); continue; }
    if (a[2]) { p.lineTo(a[0], a[1]); p.lineTo(m[0], m[1]); } else p.quadraticCurveTo(a[0], a[1], m[0], m[1]);
  }
  p.closePath();
  return p;
}
const ell = (cx, cy, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, Math.abs(rx), Math.abs(ry), rot, 0, Math.PI * 2); return p; };
// Đoạn chi thuôn: tròn hai đầu, bán kính r1 → r2.
function limbP(p1, p2, r1, r2) {
  const ang = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);
  const p = new Path2D();
  p.arc(p1[0], p1[1], r1, ang + Math.PI / 2, ang - Math.PI / 2);
  p.arc(p2[0], p2[1], r2, ang - Math.PI / 2, ang + Math.PI / 2);
  p.closePath();
  return p;
}
// Chi ba khớp (vai → khuỷu → cổ tay) liền một khối, mềm ở khuỷu.
function limb3(a, b, c, ra, rb, rc) {
  const n1 = norm(b[0] - a[0], b[1] - a[1]), n2 = norm(c[0] - b[0], c[1] - b[1]);
  const nb = norm(n1[0] + n2[0], n1[1] + n2[1]);
  const L = (p, n, r, s) => [p[0] - n[1] * r * s, p[1] + n[0] * r * s];
  return shapeP([[...L(a, n1, ra, 1), 1], L(b, nb, rb, 1), [...L(c, n2, rc, 1), 1], [c[0] + n2[0] * rc * 0.7, c[1] + n2[1] * rc * 0.7], [...L(c, n2, rc, -1), 1], L(b, nb, rb, -1), [...L(a, n1, ra, -1), 1], [a[0] - n1[0] * ra * 0.9, a[1] - n1[1] * ra * 0.9]]);
}
function norm(x, y) { const d = Math.hypot(x, y) || 1; return [x / d, y / d]; }
const BIG = (() => { const p = new Path2D(); p.rect(-9999, -9999, 19998, 19998); return p; })();
function shifted(path, dx, dy) { const p = new Path2D(); p.addPath(BIG); p.addPath(path, new DOMMatrix([1, 0, 0, 1, dx, dy])); return p; }
function lum(c) { const m = (c.match(/[\d.]+/g) && c[0] !== '#') ? c.match(/[\d.]+/g).map(Number) : [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; return (0.3 * m[0] + 0.59 * m[1] + 0.11 * m[2]) / 255; }
const shadowOf = (c, st) => mix(vary(c, -0.24), st.amb, 0.4 * clamp(lum(c) * 2.2, 0.05, 1));
const skinShade = (c, st) => mix(mix(vary(c, -0.1), '#c97a82', 0.3), st.amb, 0.12);
const lineOf = (c) => mix(vary(c, -0.66), '#1b1118', 0.35);
// Tô một mảng có đổ bóng cel: nền → vệt tối cạnh sắc phía khuất sáng → ánh viền phía nguồn sáng → viền màu.
function cel(ctx, path, base, st, o = {}) {
  ctx.fillStyle = base; ctx.fill(path);
  const d = o.d ?? st.d;
  ctx.save(); ctx.clip(path);
  if (o.grad) { const g = ctx.createLinearGradient(0, o.grad[0], 0, o.grad[1]); g.addColorStop(0, 'rgba(255,255,255,0.07)'); g.addColorStop(1, 'rgba(0,0,0,0.12)'); ctx.fillStyle = g; ctx.fill(path); }
  if (d > 0) { ctx.fillStyle = o.shadow ?? shadowOf(base, st); ctx.fill(shifted(path, st.L[0] * d, st.L[1] * d), 'evenodd'); }
  if (st.rimA > 0 && o.rim !== false) { ctx.globalAlpha *= st.rimA * (o.rimK ?? 1); ctx.fillStyle = st.rim; ctx.fill(shifted(path, -st.L[0] * (o.rd ?? st.rd), -st.L[1] * (o.rd ?? st.rd)), 'evenodd'); }
  ctx.restore();
  if (o.lw !== 0) { ctx.lineWidth = o.lw ?? st.lw; ctx.strokeStyle = o.line ?? lineOf(base); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(path); }
}
function stroke(ctx, path, color, lw, alpha = 1) { ctx.save(); ctx.globalAlpha *= alpha; ctx.lineWidth = lw; ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(path); ctx.restore(); }
function line(ctx, pts, color, lw, alpha = 1, dash = null) { const p = shapeP(pts, false); ctx.save(); if (dash) ctx.setLineDash(dash); stroke(ctx, p, color, lw, alpha); ctx.restore(); }

// IK hai đoạn; chọn phía khuỷu theo điểm số (ra ngoài thân + chúc xuống).
function ik(root, target, l1, l2, side) {
  let dx = target[0] - root[0], dy = target[1] - root[1], d = Math.hypot(dx, dy);
  const mx = (l1 + l2) * 0.995, mn = Math.abs(l1 - l2) + 0.01;
  if (d > mx) { dx *= mx / d; dy *= mx / d; d = mx; }
  if (d < mn) d = mn;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const ux = dx / d, uy = dy / d, px = root[0] + ux * a, py = root[1] + uy * a;
  const c1 = [px - uy * h, py + ux * h], c2 = [px + uy * h, py - ux * h];
  const sc = (c) => (c[0] - root[0]) * side * 1.0 + (c[1] - root[1]) * 0.55;
  return { elbow: sc(c1) >= sc(c2) ? c1 : c2, hand: [root[0] + dx, root[1] + dy] };
}

// ---------- tỉ lệ cơ thể (đơn vị; gốc ở chân, y âm là lên trên) ----------
const BODY = {
  // sh = mép ngoài vai (gồm cả tay), chest/waist/hip = nửa bề ngang THÂN dưới nách (tay treo ngoài thân)
  kid: { R: 8.6, neck: 2.2, neckW: 1.5, sh: 8.4, chest: 5.7, waist: 5.4, hip: 6.0, torso: 23.5, leg: 42, armU: 12, armF: 11.2, armW: 1.75, hand: 2.6, legW: 2.85, foot: 5.4, eyeY: 0.37, eyeW: 0.26, eyeH: 0.27, kid: 1, boy: 1, chinY: 1.05 },
  girl: { R: 8.6, neck: 2.3, neckW: 1.4, sh: 8.0, chest: 5.4, waist: 5.0, hip: 5.9, torso: 23, leg: 43, armU: 12, armF: 11, armW: 1.62, hand: 2.5, legW: 2.75, foot: 5.1, eyeY: 0.37, eyeW: 0.275, eyeH: 0.29, kid: 1, fem: 1, chinY: 1.05 },
  man: { R: 7.4, neck: 2.9, neckW: 1.95, sh: 12.2, chest: 8.7, waist: 7.7, hip: 8.0, torso: 29, leg: 48, armU: 16, armF: 14.8, armW: 2.35, hand: 3.4, legW: 4.0, foot: 7.2, eyeY: 0.2, eyeW: 0.22, eyeH: 0.16, male: 1, chinY: 1.1 },
  woman: { R: 7.1, neck: 3.1, neckW: 1.45, sh: 9.9, chest: 7.2, waist: 5.9, hip: 8.3, torso: 27.5, leg: 49.5, armU: 15.2, armF: 14, armW: 1.85, hand: 2.9, legW: 3.6, foot: 6.0, eyeY: 0.22, eyeW: 0.245, eyeH: 0.21, fem: 1, chinY: 1.12 },
  old: { R: 7.4, neck: 1.9, neckW: 1.9, sh: 11.6, chest: 8.6, waist: 8.5, hip: 8.2, torso: 28.5, leg: 46.5, armU: 15.6, armF: 14.4, armW: 2.2, hand: 3.3, legW: 3.8, foot: 7.0, eyeY: 0.2, eyeW: 0.21, eyeH: 0.13, male: 1, old: 1, stoop: 1, chinY: 1.1 },
  oldW: { R: 7.0, neck: 2.8, neckW: 1.5, sh: 9.6, chest: 7.4, waist: 7.0, hip: 8.4, torso: 27, leg: 47.5, armU: 15, armF: 13.6, armW: 1.85, hand: 2.9, legW: 3.5, foot: 6.0, eyeY: 0.22, eyeW: 0.23, eyeH: 0.16, fem: 1, old: 1, stoop: 0.6, chinY: 1.1 },
};
const natural = (B) => B.leg + B.torso + B.neck + B.R * 2.3;

// ---------- ĐẦU (đơn vị đầu: bán kính sọ = 1, tâm sọ ở gốc; vẽ cho hướng nhìn sang phải, quay trái thì lật) ----------
function facePath(B, a) {
  const jw = B.kid ? 0.7 : B.male ? 0.76 : 0.64, jy = B.kid ? 0.68 : 0.74, cy = B.chinY;
  const pts = [[-1.0, -0.08], [-0.93, -0.5], [-0.7, -0.84], [-0.36, -1.03], [0, -1.08], [0.36, -1.03], [0.7, -0.84], [0.93, -0.5], [1.0 - 0.02 * a, -0.08],
    [0.97 + 0.04 * a, 0.3], [lerp(jw, jw + 0.14, a), jy]];
  if (B.male) pts.push([0.5 * a + 0.22 * (1 - 0.4 * a), cy - 0.03], [0.5 * a - 0.24 * (1 - 0.2 * a), cy - 0.02]);
  else pts.push([0.52 * a, cy + 0.03, 0]);
  pts.push([lerp(-jw, -jw + 0.06, a), jy], [-0.97, 0.3]);
  return shapeP(pts);
}

// Tóc: trả { back (vẽ trước mặt), front (đè lên mặt), long (khối tóc dài vẽ sau thân), ears, hl: [y, x0, x1] vệt bóng }.
function hairShapes(style, a, B) {
  const s = a; // độ quay 0..1
  switch (style) {
    case 'bob': return { // bob chữ A ôm đầu, mái bằng tỉa lọn, đuôi cụp vào (Khuê)
      back: shapeP([[-1.16, -0.3], [-1.2, 0.42], [-1.0, 0.86, 1], [-0.4, 0.88], [0.4, 0.88], [0.98 - 0.1 * s, 0.98, 1], [1.14 - 0.08 * s, 0.45], [1.1 - 0.05 * s, -0.4], [0.2, -1.24], [-0.8, -1.02]]),
      front: shapeP([
        [-1.1, 0.5], [-1.2, -0.1], [-1.13, -0.62], [-0.82, -1.02], [-0.3, -1.22], [0.25 + 0.15 * s, -1.22], [0.8, -1.0], [1.1 - 0.03 * s, -0.55], [1.15 - 0.05 * s, 0.05], [1.11 - 0.05 * s, 0.6],
        [1.0 - 0.05 * s, 1.02, 1], [0.94 + 0.06 * s, 0.6], [0.92 + 0.09 * s, 0.05],
        [0.8 + 0.18 * s, -0.12, 1], [0.7 + 0.23 * s, -0.24], [0.6 + 0.26 * s, -0.06, 1], [0.44 + 0.3 * s, -0.22], [0.27 + 0.32 * s, -0.08, 1], [0.1 + 0.34 * s, -0.24],
        [-0.08 + 0.35 * s, -0.05, 1], [-0.26 + 0.36 * s, -0.22], [-0.43 + 0.36 * s, -0.09, 1], [-0.57 + 0.36 * s, -0.21], [-0.68 + 0.34 * s, -0.06, 1],
        [-0.8 + 0.32 * s, 0.3], [-0.8 + 0.3 * s, 0.74], [-0.82 + 0.28 * s, 1.04, 1], [-1.0 + 0.1 * s, 0.84, 1],
      ]),
      ears: false, hl: [-0.74, -0.7 + 0.3 * s, 0.72 + 0.15 * s],
    };
    case 'messy': return { // tóc bù xù hất chéo (Đăng)
      front: shapeP([
        [-1.08, 0.2], [-1.16, -0.4], [-1.08, -0.8], [-0.8, -1.12], [-0.52, -1.24], [-0.34, -1.44, 1], [-0.1, -1.28], [0.22, -1.48, 1], [0.38, -1.26], [0.78, -1.3, 1], [0.84, -1.06], [1.18, -0.92, 1], [1.08, -0.7], [1.22, -0.42, 1], [1.06, -0.34],
        [1.0 + 0.04 * s, -0.1, 1], [0.84 + 0.1 * s, -0.3], [0.7 + 0.15 * s, -0.04, 1], [0.54 + 0.18 * s, -0.3], [0.34 + 0.22 * s, -0.02, 1], [0.14 + 0.25 * s, -0.32], [-0.08 + 0.28 * s, -0.1, 1], [-0.26 + 0.3 * s, -0.36],
        [-0.5 + 0.32 * s, -0.18, 1], [-0.66 + 0.32 * s, -0.36], [-0.82 + 0.3 * s, -0.1, 1], [-0.84 + 0.3 * s, 0.18, 1], [-0.98, 0.1],
      ]),
      ears: true, hl: [-0.82, -0.7 + 0.3 * s, 0.7 + 0.15 * s],
    };
    case 'short': case 'neat': return { // ngắn, mái hất chéo (Khánh)
      front: shapeP([
        [-1.08, 0.08], [-1.15, -0.5], [-0.9, -1.02], [-0.3, -1.3], [0.3, -1.32], [0.86, -1.1], [1.12, -0.58], [1.06 - 0.02 * s, -0.2, 1],
        [0.92 + 0.1 * s, -0.36], [0.82 + 0.14 * s, -0.22, 1], [0.62 + 0.2 * s, -0.46], [0.42 + 0.24 * s, -0.3, 1], [0.18 + 0.26 * s, -0.56], [-0.1 + 0.28 * s, -0.44, 1],
        [-0.38 + 0.3 * s, -0.62], [-0.66 + 0.3 * s, -0.42], [-0.8 + 0.3 * s, -0.14], [-0.86 + 0.3 * s, 0.14, 1], [-1.0, 0.1],
      ]),
      ears: true, hl: [-0.9, -0.62 + 0.3 * s, 0.72 + 0.1 * s],
    };
    case 'curtain': return { // rẽ ngôi giữa kiểu 9x
      front: shapeP([
        [-1.08, 0.2], [-1.16, -0.52], [-0.84, -1.08], [0.04 + 0.2 * s, -1.3], [0.88, -1.06], [1.12, -0.48], [1.04 - 0.02 * s, 0.05, 1],
        [0.86 + 0.12 * s, -0.3], [0.5 + 0.25 * s, -0.66], [0.22 + 0.32 * s, -0.9, 1], [-0.08 + 0.32 * s, -0.66], [-0.5 + 0.32 * s, -0.36], [-0.8 + 0.3 * s, 0.1], [-0.86 + 0.3 * s, 0.22, 1], [-1.0, 0.18],
      ]),
      ears: true, hl: [-0.9, -0.6 + 0.3 * s, 0.7 + 0.1 * s],
    };
    case 'old': return { // tóc bạc cắt ngắn, trán cao (ông Tư)
      front: shapeP([
        [-1.06, 0.12], [-1.12, -0.5], [-0.86, -0.98], [-0.3, -1.18], [0.4, -1.16], [0.9, -0.92], [1.08, -0.48], [1.0 - 0.02 * s, -0.24, 1],
        [0.78 + 0.12 * s, -0.66], [0.3 + 0.22 * s, -0.86], [-0.2 + 0.28 * s, -0.84], [-0.62 + 0.3 * s, -0.66], [-0.82 + 0.3 * s, -0.2], [-0.86 + 0.3 * s, 0.12, 1], [-1.0, 0.12],
      ]),
      ears: true, hl: [-0.98, -0.5 + 0.3 * s, 0.6 + 0.1 * s],
    };
    case 'bald': return {
      front: shapeP([[-1.06, 0.12], [-1.1, -0.36], [-0.94, -0.6, 1], [-0.82, -0.3], [-0.86 + 0.3 * s, 0.12, 1], [-1.0, 0.14]]),
      ears: true, hl: null,
    };
    case 'slick': return { // vuốt ngược bóng (doanh nhân)
      front: shapeP([[-1.08, 0.08], [-1.14, -0.56], [-0.86, -1.1], [0.0, -1.32], [0.86, -1.1], [1.1, -0.6], [1.02, -0.36, 1], [0.7 + 0.16 * s, -0.7], [0.2 + 0.25 * s, -0.8], [-0.4 + 0.3 * s, -0.74], [-0.8 + 0.3 * s, -0.3], [-0.86 + 0.3 * s, 0.1, 1], [-1.0, 0.1]]),
      ears: true, hl: [-0.95, -0.5 + 0.3 * s, 0.6 + 0.1 * s], comb: true,
    };
    case 'clip': return { // búi kẹp sau gáy, vài sợi mai (cô Hạnh)
      back: shapeP([[-1.12, -0.6], [-1.62, -0.58], [-1.74, -0.1], [-1.5, 0.28], [-1.08, 0.12]]),
      front: shapeP([
        [-1.08, 0.3], [-1.16, -0.46], [-0.86, -1.04], [0.04 + 0.22 * s, -1.26], [0.88, -1.04], [1.12, -0.46], [1.06 - 0.02 * s, 0.1],
        [0.98 + 0.04 * s, 0.62, 1], [0.92 + 0.06 * s, 0.1], [0.78 + 0.12 * s, -0.44], [0.4 + 0.24 * s, -0.72], [0.12 + 0.3 * s, -0.8, 1],
        [-0.2 + 0.32 * s, -0.7], [-0.6 + 0.32 * s, -0.42], [-0.78 + 0.3 * s, 0.0], [-0.76 + 0.28 * s, 0.6, 1], [-0.92 + 0.2 * s, 0.2],
      ]),
      ears: true, hl: [-0.85, -0.6 + 0.3 * s, 0.7 + 0.1 * s], clip: true,
    };
    case 'bun': return { // búi tó (bà, cô lớn tuổi)
      back: ell(-0.55, -1.02, 0.5, 0.42, -0.4),
      front: shapeP([[-1.08, 0.12], [-1.14, -0.52], [-0.84, -1.04], [0.04 + 0.2 * s, -1.2], [0.88, -1.02], [1.1, -0.48], [1.02 - 0.02 * s, 0.0, 1], [0.8 + 0.12 * s, -0.52], [0.4 + 0.22 * s, -0.78], [0.1 + 0.3 * s, -0.84, 1], [-0.24 + 0.3 * s, -0.76], [-0.62 + 0.3 * s, -0.5], [-0.84 + 0.3 * s, -0.04], [-0.86 + 0.3 * s, 0.14, 1], [-1.0, 0.14]]),
      ears: true, hl: [-0.86, -0.6 + 0.3 * s, 0.6 + 0.1 * s],
    };
    case 'pony': return { // buộc đuôi ngựa
      back: shapeP([[-0.9, -0.6], [-1.5, -0.4], [-1.7, 0.4], [-1.55, 1.5, 1], [-1.3, 0.5], [-1.0, 0.0]]),
      front: shapeP([[-1.08, 0.16], [-1.14, -0.52], [-0.84, -1.06], [0.04 + 0.2 * s, -1.26], [0.88, -1.04], [1.12, -0.46], [1.04 - 0.02 * s, 0.08, 1], [0.86 + 0.12 * s, -0.24], [0.58 + 0.22 * s, -0.1, 1], [0.4 + 0.26 * s, -0.36], [0.14 + 0.3 * s, -0.14, 1], [-0.1 + 0.32 * s, -0.4], [-0.44 + 0.32 * s, -0.24, 1], [-0.7 + 0.3 * s, -0.36], [-0.84 + 0.3 * s, 0.1], [-0.86 + 0.3 * s, 0.2, 1], [-1.0, 0.18]]),
      ears: true, hl: [-0.82, -0.62 + 0.3 * s, 0.72 + 0.12 * s],
    };
    case 'perm': return { // uốn xù kiểu 9x
      front: shapeP([
        [-1.24, 0.64, 1], [-1.36, 0.2], [-1.3, -0.3], [-1.32, -0.74], [-1.0, -1.08], [-0.6, -1.36], [-0.1, -1.42], [0.4, -1.36], [0.86, -1.14], [1.2, -0.76], [1.3, -0.3], [1.26, 0.2], [1.12 - 0.04 * s, 0.62, 1],
        [0.96 + 0.06 * s, 0.2], [0.86 + 0.12 * s, -0.2], [0.6 + 0.2 * s, -0.42, 1], [0.32 + 0.28 * s, -0.3], [0.04 + 0.3 * s, -0.5, 1], [-0.24 + 0.32 * s, -0.32], [-0.56 + 0.32 * s, -0.46, 1], [-0.8 + 0.3 * s, -0.12], [-0.84 + 0.28 * s, 0.3], [-0.98 + 0.1 * s, 0.64, 1],
      ]),
      ears: false, hl: [-0.9, -0.7 + 0.3 * s, 0.8 + 0.1 * s], curls: true,
    };
    case 'long': default: return { // dài thẳng rẽ ngôi giữa
      long: true,
      back: shapeP([[-1.16, -0.5], [-1.3, 0.6], [-1.32, 2.6, 1], [1.2 - 0.12 * s, 2.6, 1], [1.2 - 0.1 * s, 0.6], [1.1, -0.5], [0, -1.28]]),
      front: shapeP([
        [-1.14, 0.4], [-1.2, -0.44], [-0.86, -1.04], [0.04 + 0.22 * s, -1.26], [0.88, -1.04], [1.14 - 0.04 * s, -0.42], [1.12 - 0.04 * s, 0.6],
        [1.06 - 0.02 * s, 1.7, 1], [0.9 + 0.1 * s, 0.9], [0.88 + 0.1 * s, 0.1], [0.72 + 0.16 * s, -0.42], [0.36 + 0.26 * s, -0.76], [0.1 + 0.32 * s, -0.86, 1],
        [-0.18 + 0.33 * s, -0.74], [-0.56 + 0.34 * s, -0.42], [-0.76 + 0.32 * s, 0.1], [-0.74 + 0.3 * s, 0.9], [-0.86 + 0.26 * s, 1.75, 1], [-1.08 + 0.1 * s, 1.0],
      ]),
      ears: false, hl: [-0.84, -0.66 + 0.3 * s, 0.74 + 0.14 * s],
    };
  }
}

const MOOD = {
  // lid: mí trên sụp (0..0.8), tilt: + = góc trong cụp xuống (giận), − = buồn; low: mí dưới nâng; iris: cỡ tròng; brow: nâng mày; bt: nghiêng mày
  calm: { lid: 0.06, tilt: 0, low: 0, iris: 1, brow: 0, bt: 0, mouth: 'calm' },
  think: { lid: 0.34, tilt: 0.1, low: 0.12, iris: 1, brow: 0, bt: 0.35, mouth: 'flat', look: 0.5, lookY: -0.4 },
  smile: { lid: 0.12, tilt: -0.1, low: 0.22, iris: 1, brow: 0.02, bt: -0.1, mouth: 'smile' },
  happy: { closed: 'happy', brow: 0.06, bt: -0.25, mouth: 'grin' },
  grin: { lid: 0.1, tilt: 0, low: 0.25, iris: 1, brow: 0.04, bt: 0, mouth: 'grin' },
  smirk: { lid: 0.3, tilt: 0.12, low: 0.18, iris: 1, brow: 0.02, bt: 0.25, mouth: 'smirk' },
  determined: { lid: 0.2, tilt: 0.18, low: 0.06, iris: 1, brow: -0.02, bt: 0.45, mouth: 'flat' },
  shock: { lid: -0.08, tilt: 0, low: 0, iris: 0.62, brow: 0.12, bt: -0.15, mouth: 'o', shine: 0.4 },
  fear: { lid: 0.0, tilt: -0.25, low: 0.05, iris: 0.6, brow: 0.08, bt: -0.6, mouth: 'fear', shine: 0.5 },
  sad: { lid: 0.3, tilt: -0.35, low: 0.08, iris: 1, brow: 0.02, bt: -0.65, mouth: 'sad' },
  cry: { lid: 0.32, tilt: -0.4, low: 0.15, iris: 1, brow: 0.04, bt: -0.75, mouth: 'cry', tears: 1 },
  angry: { lid: 0.28, tilt: 0.5, low: 0.1, iris: 0.8, brow: -0.06, bt: 0.9, mouth: 'angry' },
  suspicious: { lid: 0.42, tilt: 0.2, low: 0.2, iris: 0.9, brow: 0, bt: 0.5, mouth: 'flat', look: 0.6 },
  nervous: { lid: 0.08, tilt: -0.2, low: 0.05, iris: 0.8, brow: 0.06, bt: -0.5, mouth: 'wobble', sweat: 1, look: -0.5 },
  blank: { lid: 0.32, tilt: 0, low: 0.05, iris: 0.95, brow: 0, bt: 0, mouth: 'flat', dull: 1 },
  sleep: { closed: 'sleep', brow: 0, bt: -0.1, mouth: 'calm' },
};

function drawEye(ctx, ex, ey, w, h, out, E, P, B, lw, gt) {
  const ink = '#1d1215';
  if (E.closed) {
    const up = E.closed === 'happy';
    const p = new Path2D(); p.moveTo(ex - out * w, ey + (up ? h * 0.2 : 0)); p.quadraticCurveTo(ex, ey + (up ? -h * 0.9 : h * 0.55), ex + out * w, ey + (up ? h * 0.2 : -h * 0.05));
    stroke(ctx, p, ink, lw * (B.male ? 1.6 : 2.2));
    return;
  }
  const lid = E.lid ?? 0, tilt = E.tilt ?? 0, low = E.low ?? 0;
  const cat = B.male ? 0 : 0.14;
  const inner = [ex - out * w, ey + h * (0.1 + cat * 0.5) + tilt * h * 0.55];
  const outer = [ex + out * w, ey - h * cat - tilt * h * 0.1];
  const upC = [ex - out * w * 0.08, ey - h * 1.38 + lid * h * 2.3];
  const loC = [ex + out * w * 0.05, ey + h * 1.08 - low * h * 1.5];
  const eye = new Path2D(); eye.moveTo(...inner); eye.quadraticCurveTo(...upC, ...outer); eye.quadraticCurveTo(...loC, ...inner); eye.closePath();
  ctx.fillStyle = '#fbf7f2'; ctx.fill(eye);
  ctx.save(); ctx.clip(eye);
  // tròng
  const irS = E.iris ?? 1;
  const ix = ex + (E.look ?? 0) * w * 0.38, iy = ey + h * 0.12 + (E.lookY ?? 0) * h * 0.3;
  const rx = w * (B.male ? 0.46 : 0.54) * irS, ry = (B.male ? rx * 1.18 : h * 0.98 * irS);
  const ic = P.eyes ?? '#6a4630';
  const g = ctx.createLinearGradient(0, iy - ry, 0, iy + ry);
  g.addColorStop(0, '#120a09'); g.addColorStop(0.42, vary(ic, -0.35)); g.addColorStop(0.85, ic); g.addColorStop(1, vary(ic, 0.25));
  ctx.fillStyle = g; ctx.fill(ell(ix, iy, rx, ry));
  ctx.fillStyle = '#0c0607'; ctx.fill(ell(ix, iy + ry * 0.06, rx * 0.46, ry * 0.5));
  if (!E.dull) { // phản quang dưới tròng
    ctx.save(); ctx.globalAlpha *= 0.5; ctx.fillStyle = vary(ic, 0.45); ctx.fill(ell(ix, iy + ry * 0.62, rx * 0.6, ry * 0.22)); ctx.restore();
  }
  if (!E.dull) { ctx.save(); ctx.globalAlpha *= 0.25; for (let i = 0; i < 10; i++) { const an = i / 10 * Math.PI * 2; line(ctx, [[ix + Math.cos(an) * rx * 0.5, iy + Math.sin(an) * ry * 0.5], [ix + Math.cos(an) * rx * 0.9, iy + Math.sin(an) * ry * 0.9]], vary(ic, 0.5), lw * 0.4); } ctx.restore(); }
  stroke(ctx, ell(ix, iy, rx, ry), '#120a0a', lw * 0.55, 0.9);
  // bóng mí trên đổ xuống lòng trắng + tròng
  const sg = ctx.createLinearGradient(0, ey - h * 1.1 + lid * h * 2, 0, ey - h * 0.1 + lid * h * 2);
  sg.addColorStop(0, 'rgba(70,40,50,0.45)'); sg.addColorStop(1, 'rgba(70,40,50,0)');
  ctx.fillStyle = sg; ctx.fill(eye);
  if (!E.dull) {
    const sh = 1 - (E.shine ?? 0) * 0.5;
    ctx.fillStyle = '#ffffff'; ctx.fill(ell(ix - rx * 0.34, iy - ry * 0.4, rx * 0.34 * sh, rx * 0.3 * sh, -0.4));
    ctx.globalAlpha *= 0.85; ctx.fill(ell(ix + rx * 0.4, iy + ry * 0.32, rx * 0.13, rx * 0.13));
    if (E.glint) { ctx.globalAlpha = E.glint; ctx.fill(ell(ix - rx * 0.1, iy - ry * 0.1, rx * 0.2, rx * 0.2)); }
  }
  ctx.restore();
  // mi trên dày + đuôi mắt hất
  const up = new Path2D(); up.moveTo(...inner); up.quadraticCurveTo(...upC, ...outer);
  stroke(ctx, up, ink, lw * (B.male ? 1.5 : B.fem ? 2.5 : 2.1));
  if (B.fem) {
    const f = new Path2D(); f.moveTo(outer[0] - out * w * 0.18, outer[1] + h * 0.02); f.lineTo(outer[0] + out * w * 0.26, outer[1] - h * 0.24); f.lineTo(outer[0] + out * w * 0.02, outer[1] + h * 0.18); f.closePath();
    ctx.fillStyle = ink; ctx.fill(f);
  }
  // mi dưới (nét mảnh phía đuôi)
  const lo = new Path2D(); const t0 = 0.55;
  const qp = (t) => [(1 - t) ** 2 * outer[0] + 2 * (1 - t) * t * loC[0] + t * t * inner[0], (1 - t) ** 2 * outer[1] + 2 * (1 - t) * t * loC[1] + t * t * inner[1]];
  lo.moveTo(...qp(0.08)); for (let t = 0.15; t <= t0; t += 0.08) lo.lineTo(...qp(t));
  stroke(ctx, lo, ink, lw * 0.75, 0.75);
  // nếp mí
  if ((B.fem && !B.kid) || B.old) { const c = new Path2D(); c.moveTo(inner[0] + out * w * 0.35, inner[1] - h * 0.42); c.quadraticCurveTo(upC[0], upC[1] - h * 0.12, outer[0] - out * w * 0.15, outer[1] - h * 0.35); stroke(ctx, c, ink, lw * 0.55, 0.35); }
  if (B.fem) for (const [u, dx, dy] of [[0.9, 0.24, -0.16], [0.76, 0.14, -0.2]]) { const q = [(1 - u) ** 2 * inner[0] + 2 * (1 - u) * u * upC[0] + u * u * outer[0], (1 - u) ** 2 * inner[1] + 2 * (1 - u) * u * upC[1] + u * u * outer[1]]; line(ctx, [q, [q[0] + out * w * dx, q[1] + h * dy]], ink, lw * 0.9, 0.9); }
  if (B.old) { const c = new Path2D(); c.moveTo(ex - out * w * 0.6, ey + h * 1.5); c.quadraticCurveTo(ex, ey + h * 2.1, ex + out * w * 0.7, ey + h * 1.3); stroke(ctx, c, '#6a4a40', lw * 0.6, 0.55); }
}

function drawHead(ctx, k, B, o, st, part) {
  const gt = T(k), P = o;
  const turn = clamp(o.turn ?? 0, -0.9, 0.9), m = turn < 0 ? -1 : 1;
  const phi = Math.abs(turn), a = Math.sin(phi);
  const lw = st.lw / B.R;
  const Lh = [st.L[0] * m, st.L[1]];
  const sth = { ...st, L: Lh, lw, d: 0.13, rd: 0.05 };
  const skin = P.skin ?? '#f2d2b6', hc = P.hairColor ?? '#1d1616';
  const H = hairShapes(P.hair ?? 'short', a, B);
  ctx.save(); ctx.scale(m, 1);
  if (part === 'long') { // tóc sau: vẽ TRƯỚC cổ và thân để cổ/áo che phần dưới
    if (H.back) cel(ctx, H.back, vary(hc, -0.18), sth, { d: 0.22 });
    if (H.clip) cel(ctx, shapeP([[-1.58, -0.62, 1], [-1.3, -0.72], [-1.3, -0.1], [-1.6, 0.0, 1], [-1.48, -0.32]]), P.clipColor ?? '#9a3a3a', sth, { d: 0.08 });
    ctx.restore(); return;
  }
  // ---- tai sau (nhìn thẳng) ----
  const earP = (x) => ell(x, 0.3, 0.14, 0.22);
  if (H.ears && a < 0.28) for (const x of [-0.97, 0.97]) cel(ctx, earP(x), vary(skin, -0.04), sth, { d: 0.05 });
  // ---- mặt ----
  const face = facePath(B, a);
  cel(ctx, face, skin, sth, { d: 0.11, rimK: 0.7, shadow: skinShade(skin, st) });
  // bóng tóc mái đổ xuống trán
  ctx.save(); ctx.clip(face);
  ctx.fillStyle = skinShade(skin, st); ctx.globalAlpha = 0.45;
  const cast = new Path2D(); cast.addPath(H.front, new DOMMatrix([1, 0, 0, 1, -Lh[0] * 0.03, 0.07])); ctx.fill(cast);
  ctx.restore();
  // ---- tai gần (nghiêng 3/4) ----
  if (H.ears && a >= 0.28) { const ex = lerp(-0.95, -0.56, a); cel(ctx, earP(ex), vary(skin, -0.02), sth, { d: 0.05 }); const c = new Path2D(); c.arc(ex + 0.03, 0.28, 0.09, -1.2, 1.6); stroke(ctx, c, lineOf(skin), lw * 0.7, 0.7); }
  // ---- nét mặt ----
  const mood = MOOD[o.face ?? 'calm'] ?? MOOD.calm;
  const blink = !mood.closed && ((gt * 0.29 + (o.phase ?? 0) * 0.37) % 1 < 0.03) && !k.still;
  const E = { ...mood, look: o.look ?? mood.look ?? 0, lookY: o.lookY ?? mood.lookY ?? 0, glint: o.glint ?? 0 };
  if (blink) E.closed = 'sleep';
  const ey = B.eyeY, w0 = B.eyeW, h0 = B.eyeH * (1 + Math.min(0, mood.lid ?? 0) * -1.5);
  const eyes = [];
  for (const th of [-0.5, 0.5]) {
    const ang = th + phi;
    if (ang > 1.32) continue;
    const ws = Math.max(0.22, Math.cos(ang) ** 0.75);
    eyes.push({ x: 0.9 * Math.sin(ang), w: w0 * ws, out: th < 0 ? -1 : 1 });
  }
  // má hồng
  const blush = o.blush ?? (B.kid || B.fem ? 0.55 : 0);
  if (blush > 0) for (const e of eyes) {
    ctx.save(); ctx.globalAlpha *= 0.3 * blush;
    const g = ctx.createRadialGradient(e.x, ey + h0 + 0.22, 0, e.x, ey + h0 + 0.22, 0.22);
    g.addColorStop(0, '#ef7d78'); g.addColorStop(1, 'rgba(239,125,120,0)'); ctx.fillStyle = g; ctx.fill(ell(e.x, ey + h0 + 0.22, 0.24 * e.w / w0, 0.12));
    ctx.restore();
    if (B.kid && blush > 0.5 && (e.out < 0 || a < 0.2)) for (let i = 0; i < 3; i++) line(ctx, [[e.x - 0.07 + i * 0.065, ey + h0 + 0.26], [e.x - 0.095 + i * 0.065, ey + h0 + 0.31]], '#e07a76', lw * 0.5, 0.3 * blush);
  }
  if (!B.male && !B.old) { ctx.save(); ctx.globalAlpha *= 0.22; ctx.fillStyle = '#ffffff'; const e = eyes[0]; ctx.fill(ell(e.x + Lh[0] * 0.08, ey + h0 + 0.12, 0.07, 0.03, -0.3)); ctx.restore(); }
  for (const e of eyes) drawEye(ctx, e.x, ey, e.w, h0, e.out, E, P, B, lw, gt);
  // mũi
  const nx = 0.94 * Math.sin(phi), ny = B.kid ? 0.56 : 0.52;
  if (a < 0.22) { line(ctx, [[nx - Lh[0] * 0.03, ny - 0.05], [nx - Lh[0] * 0.045, ny + 0.03]], lineOf(skin), lw * 0.9, 0.75); }
  else {
    const p = new Path2D(); p.moveTo(nx - 0.03, ny - 0.16); p.quadraticCurveTo(nx + 0.04, ny - 0.06, nx + 0.06 + 0.04 * a, ny + 0.02); p.quadraticCurveTo(nx + 0.03, ny + 0.06, nx - 0.02, ny + 0.04);
    stroke(ctx, p, lineOf(skin), lw * 0.85, 0.75);
  }
  // nếp già
  if (B.old || o.wrinkles) {
    line(ctx, [[nx - 0.12, ny + 0.05], [nx - 0.2, ny + 0.2], [nx - 0.2, ny + 0.32]], '#7a5446', lw * 0.6, 0.45);
    line(ctx, [[nx + 0.12 - 0.05 * a, ny + 0.06], [nx + 0.18, ny + 0.22]], '#7a5446', lw * 0.6, 0.35);
    line(ctx, [[-0.32 + 0.3 * a, -0.5], [0.0 + 0.3 * a, -0.55], [0.28 + 0.3 * a, -0.5]], '#7a5446', lw * 0.55, 0.3);
  }
  // miệng
  const talk = o.talk ?? 0;
  let open = talk > 0 ? talk * (0.2 + 0.8 * Math.abs(Math.sin(gt * 8.7 + (o.phase ?? 0) * 3))) * (0.55 + 0.45 * Math.abs(Math.sin(gt * 3.1))) : 0;
  const mx = 0.84 * Math.sin(phi), my = B.kid ? 0.76 : 0.8, mw = (B.kid ? 0.12 : 0.14) * (0.55 + 0.45 * Math.cos(phi));
  const mt = mood.mouth ?? 'calm';
  if (mt === 'o') open = Math.max(open, 0.75);
  if (mt === 'fear' || mt === 'cry') open = Math.max(open, 0.32);
  if (mt === 'grin') open = Math.max(open, 0.5);
  if (mt === 'angry' && talk > 0) open = Math.max(open, 0.45);
  const mline = '#5a2a2e';
  if (B.stubble || o.stubble) { ctx.save(); ctx.clip(face); ctx.globalAlpha = 0.18; ctx.fillStyle = '#3a3036'; ctx.fill(ell(mx - 0.08, my + 0.12, 0.62, 0.38)); ctx.restore(); }
  if (open > 0.08) {
    const ww = mt === 'o' ? mw * 0.75 : mt === 'grin' ? mw * 1.45 : mw * 1.1;
    const top = mt === 'grin' ? my - 0.03 : my - 0.015, bot = my + open * (mt === 'grin' ? 0.2 : 0.26);
    const p = new Path2D();
    if (mt === 'grin') { p.moveTo(mx - ww, top); p.quadraticCurveTo(mx, top + 0.02, mx + ww, top - 0.03); p.quadraticCurveTo(mx + ww * 0.6, bot + 0.04, mx, bot + 0.04); p.quadraticCurveTo(mx - ww * 0.7, bot, mx - ww, top); }
    else { p.moveTo(mx - ww, my); p.quadraticCurveTo(mx, top - 0.02, mx + ww, my); p.quadraticCurveTo(mx + ww * 0.9, bot, mx, bot); p.quadraticCurveTo(mx - ww * 0.9, bot, mx - ww, my); }
    p.closePath();
    ctx.fillStyle = '#4a1a22'; ctx.fill(p);
    ctx.save(); ctx.clip(p);
    ctx.fillStyle = '#c95f6a'; ctx.fill(ell(mx, bot, ww * 0.62, (bot - top) * 0.35));
    if (open > 0.35 || mt === 'grin') { ctx.fillStyle = '#fbf6f2'; ctx.fillRect(mx - ww, top - 0.05, ww * 2, 0.07); }
    ctx.restore();
    stroke(ctx, p, mline, lw * 0.8);
  } else {
    const c = { calm: 0.02, smile: 0.07, smirk: 0, flat: 0, sad: -0.05, angry: -0.05, wobble: 0 }[mt] ?? 0.02;
    const p = new Path2D();
    if (mt === 'smirk') { p.moveTo(mx - mw * 0.9, my + 0.01); p.quadraticCurveTo(mx + mw * 0.2, my + 0.04, mx + mw * 1.15, my - 0.06); }
    else if (mt === 'wobble') { p.moveTo(mx - mw, my); p.quadraticCurveTo(mx - mw * 0.5, my - 0.03, mx, my); p.quadraticCurveTo(mx + mw * 0.5, my + 0.03, mx + mw, my); }
    else { p.moveTo(mx - mw, my - c * 0.4); p.quadraticCurveTo(mx, my + c, mx + mw, my - c * 0.4); }
    stroke(ctx, p, mline, lw * 1.05);
    if (mt === 'smile' || mt === 'calm') line(ctx, [[mx - mw * 0.35, my + 0.1], [mx + mw * 0.35, my + 0.1]], vary(skin, -0.25), lw * 0.7, 0.35);
  }
  // râu
  if (P.mustache) { const p = shapeP([[mx - mw * 1.5, my - 0.04, 1], [mx - mw * 0.4, my - 0.14], [mx, my - 0.1, 1], [mx + mw * 0.4, my - 0.14], [mx + mw * 1.5, my - 0.04, 1], [mx, my - 0.05]]); cel(ctx, p, P.beardColor ?? mix(hc, '#ffffff', 0.15), sth, { d: 0.03 }); }
  if (P.beard) { const p = shapeP([[mx - 0.5, my - 0.06], [mx - 0.42, my + 0.28], [mx, my + 0.44, 1], [mx + 0.42, my + 0.28], [mx + 0.5, my - 0.06], [mx + 0.2, my + 0.12], [mx - 0.2, my + 0.12]]); ctx.save(); ctx.clip(face); cel(ctx, p, P.beardColor ?? hc, sth, { d: 0.05 }); ctx.restore(); }
  // nước mắt / mồ hôi
  const tears = o.tears ?? mood.tears ?? 0;
  if (tears > 0) for (const e of eyes) {
    ctx.save(); ctx.globalAlpha *= 0.75 * tears; const u = (gt * 0.6 + e.x) % 1;
    line(ctx, [[e.x + e.out * e.w * 0.3, ey + h0 * 0.8], [e.x + e.out * e.w * 0.36, ey + h0 * 0.8 + 0.35 * tears]], '#a9d4f0', lw * 1.6, 0.8);
    ctx.fillStyle = '#cfe8f8'; ctx.fill(ell(e.x + e.out * e.w * 0.36, ey + h0 + 0.1 + u * 0.4 * tears, 0.035, 0.05)); ctx.restore();
  }
  const sweat = o.sweat ?? mood.sweat ?? 0;
  if (sweat > 0) { const p = shapeP([[0.96, -0.42, 1], [1.04, -0.2], [0.96, -0.12], [0.88, -0.2]]); ctx.save(); ctx.globalAlpha *= sweat; cel(ctx, p, '#bfe3f6', sth, { d: 0.02, line: '#5a8aa8' }); ctx.restore(); }
  // ---- tóc trước ----
  const hairC = hc;
  cel(ctx, H.front, hairC, sth, { d: 0.18, rimK: 1.1 });
  ctx.save(); ctx.clip(H.front);
  // sợi tóc (nét mảnh theo lọn)
  const strand = lum(hc) < 0.25 ? vary(hc, 0.28) : vary(hc, -0.35);
  for (let i = 0; i < 9; i++) { const x0 = -0.92 + i * 0.23 + 0.3 * a; line(ctx, [[x0 * 0.55, -1.18], [x0 * 0.95, -0.62], [x0 + 0.04, -0.2]], strand, lw * 0.5, 0.2); }
  ctx.globalAlpha = 1;
  if (H.hl) { // vệt bóng "vầng sáng" trên đỉnh tóc, mép dưới răng cưa
    // vệt bóng: 4 mảnh cong ngắn đứt quãng theo vòng sọ (kiểu anime), mảnh phía nguồn sáng đậm hơn
    const [hy, x0, x1] = H.hl, hlc = lum(hc) < 0.25 ? mix(mix(vary(hc, 0.45), '#a9c0dc', 0.4), st.rim, 0.2) : mix(vary(hc, 0.5), st.rim, 0.35);
    ctx.fillStyle = hlc;
    const segs = [[0.08, 0.27], [0.31, 0.47], [0.52, 0.69], [0.74, 0.9]];
    for (const [u0, u1] of segs) {
      const pts = [], m0 = (u0 + u1) / 2, th = 0.045 + 0.02 * Math.sin(m0 * Math.PI);
      for (let i = 0; i <= 4; i++) { const u = lerp(u0, u1, i / 4), x = lerp(x0, x1, u); pts.push([x, hy - Math.sin(u * Math.PI) * 0.12 - th * Math.sin((i / 4) * Math.PI)]); }
      for (let i = 4; i >= 0; i--) { const u = lerp(u0, u1, i / 4), x = lerp(x0, x1, u); pts.push([x, hy - Math.sin(u * Math.PI) * 0.12 + th * 0.7 * Math.sin((i / 4) * Math.PI)]); }
      ctx.globalAlpha = clamp(0.38 - Lh[0] * (m0 - 0.5) * 0.7, 0.08, 0.55);
      ctx.fill(shapeP(pts));
    }
  }
  if (H.curls) { ctx.globalAlpha = 0.4; for (let i = 0; i < 14; i++) { const c = new Path2D(); c.arc(-1.0 + (i % 7) * 0.33 + 0.2 * a, -0.95 + Math.floor(i / 7) * 0.45, 0.12, 0.3, 2.6); stroke(ctx, c, vary(hc, -0.4), lw * 0.7); } }
  ctx.restore();
  // mày
  const bh = B.male ? 2.6 : B.boy ? 1.9 : 1.5, bc = lum(hc) < 0.2 ? mix(hc, '#7a5a5a', 0.45) : mix(hc, '#24161a', 0.4);
  for (const e of eyes) {
    const by = ey - h0 * 1.45 - (B.kid ? 0.05 : 0.12) - (mood.brow ?? 0) * 1.2;
    const bt = mood.bt ?? 0;
    const p = new Path2D();
    p.moveTo(e.x - e.out * e.w * 0.85, by + bt * 0.1); p.quadraticCurveTo(e.x + e.out * e.w * 0.05, by - 0.09 - (bt < 0 ? bt * 0.04 : 0), e.x + e.out * e.w * 1.05, by + 0.04 - bt * 0.02);
    stroke(ctx, p, bc, lw * bh, H.front && (P.hair === 'bob' || P.hair === 'messy' || P.hair === 'pony' || P.hair === 'perm') ? 0.8 : 1);
  }
  // ---- kính ----
  if (P.glasses) {
    const gc = P.glassesColor ?? '#3b2e2e';
    for (const e of eyes) {
      const rx = e.w * 1.42, ry = P.glasses === 'square' ? h0 * 1.35 + 0.04 : h0 * 1.5 + 0.06;
      const lens = P.glasses === 'square' ? (() => { const p = new Path2D(); p.roundRect(e.x - rx, ey - ry * 0.95, rx * 2, ry * 1.9, 0.06); return p; })() : ell(e.x, ey + 0.02, rx, ry);
      ctx.save(); ctx.fillStyle = 'rgba(210,228,245,0.12)'; ctx.fill(lens);
      ctx.clip(lens); ctx.globalAlpha = 0.35 + (o.glint ?? 0) * 0.6; ctx.fillStyle = '#ffffff';
      const gx = e.x - rx + ((o.glint ?? 0) * 2.4 * rx);
      ctx.beginPath(); ctx.moveTo(gx - 0.1, ey - ry); ctx.lineTo(gx + 0.05, ey - ry); ctx.lineTo(gx - 0.2, ey + ry); ctx.lineTo(gx - 0.35, ey + ry); ctx.fill();
      ctx.restore();
      stroke(ctx, lens, gc, lw * 1.25);
    }
    if (eyes.length === 2) { const [e1, e2] = eyes; line(ctx, [[e1.x + e1.w * 1.4 * (e2.x > e1.x ? 1 : -1), ey - 0.02], [(e1.x + e2.x) / 2, ey - 0.06], [e2.x - e2.w * 1.4 * (e2.x > e1.x ? 1 : -1), ey - 0.02]], gc, lw * 1.1); }
    const ne = eyes[0]; if (a > 0.2) line(ctx, [[ne.x - ne.w * 1.42, ey - 0.04], [lerp(-0.97, -0.5, a) + 0.1, 0.12]], gc, lw * 1.1);
  }
  // ---- mũ ----
  if (P.hat) drawHat(ctx, P.hat, a, sth, lw);
  ctx.restore();
}

function drawHat(ctx, H, a, st, lw) {
  const c = H.color ?? '#3a3040';
  if (H.type === 'beret') { // mũ nồi lệch
    const p = shapeP([[-1.12, -0.66, 1], [-1.06, -1.12], [-0.4, -1.44], [0.5, -1.4], [1.18, -1.0], [1.2, -0.7, 1], [0.4, -0.86], [-0.4, -0.84]]);
    cel(ctx, p, c, st, { d: 0.12 }); line(ctx, [[0.1, -1.42], [0.16, -1.58]], lineOf(c), lw * 2.2);
  } else if (H.type === 'beanie') { // mũ len
    const p = shapeP([[-1.12, -0.5, 1], [-1.08, -1.0], [-0.6, -1.36], [0.1, -1.46], [0.8, -1.3], [1.14, -0.9], [1.14, -0.5, 1]]);
    cel(ctx, p, c, st, { d: 0.12 });
    const band = shapeP([[-1.16, -0.32, 1], [-1.14, -0.68, 1], [1.16, -0.68, 1], [1.18, -0.32, 1]]); cel(ctx, band, vary(c, -0.08), st, { d: 0.06 });
    ctx.save(); ctx.clip(band); for (let i = -12; i <= 12; i++) line(ctx, [[i * 0.1 + 0.2 * a, -0.7], [i * 0.1 + 0.2 * a, -0.3]], lineOf(c), lw * 0.6, 0.4); ctx.restore();
    if (H.pom) cel(ctx, ell(0.1 + 0.2 * a, -1.5, 0.3, 0.26), H.pom, st, { d: 0.08 });
  } else if (H.type === 'cap' || H.type === 'police') { // mũ kê-pi
    const crown = shapeP([[-1.1, -0.56, 1], [-1.2, -1.2], [0.0 + 0.25 * a, -1.62], [1.2, -1.24], [1.12, -0.56, 1]]);
    cel(ctx, crown, c, st, { d: 0.12 });
    const band = shapeP([[-1.1, -0.42, 1], [-1.1, -0.66, 1], [1.12, -0.66, 1], [1.12, -0.42, 1]]); cel(ctx, band, H.band ?? '#b8322a', st, { d: 0.04 });
    const visor = shapeP([[-0.7 + 0.4 * a, -0.44, 1], [1.2 + 0.1 * a, -0.44, 1], [0.9 + 0.3 * a, -0.18], [-0.4 + 0.4 * a, -0.2]]); cel(ctx, visor, '#1e1a1c', st, { d: 0.04 });
    cel(ctx, ell(0.0 + 0.4 * a, -1.0, 0.16, 0.18), '#e0b84a', st, { d: 0.03 });
  } else if (H.type === 'fedora') {
    const brim = shapeP([[-1.6, -0.6, 1], [-0.6, -0.82], [0.6, -0.84], [1.62, -0.62, 1], [0.8, -0.46], [-0.8, -0.46]]); cel(ctx, brim, vary(c, -0.06), st, { d: 0.06 });
    const crown = shapeP([[-0.96, -0.76, 1], [-1.0, -1.3], [-0.5, -1.62], [0.0, -1.46, 1], [0.5, -1.64], [1.0, -1.32], [0.98, -0.76, 1]]); cel(ctx, crown, c, st, { d: 0.12 });
    const band = shapeP([[-0.98, -0.76, 1], [-0.98, -0.96, 1], [0.98, -0.96, 1], [0.98, -0.76, 1]]); cel(ctx, band, H.band ?? '#2a2224', st, { d: 0.02 });
  } else if (H.type === 'scarf') { // khăn len trùm đầu
    const p = shapeP([[-1.24, 0.8, 1], [-1.3, -0.4], [-0.9, -1.12], [0.1, -1.36], [0.96, -1.1], [1.26, -0.4], [1.2, 0.8, 1], [0.96, 0.2], [0.8, -0.58], [0.1, -0.86], [-0.7, -0.6], [-0.96, 0.2]]);
    cel(ctx, p, c, st, { d: 0.14 });
  }
}

// ---------- THÂN ----------
const TOPS = {
  raincoat: { len: 'knee', sleeve: 'long', neck: 'hood', flare: 1.42, ease: 1.0, buttons: 4, toggles: true, pockets: 'flapHip', thick: 0.5, shine: true },
  sweater: { len: 'hip', sleeve: 'long', neck: 'turtle', ease: 0.5, rib: true, cable: true },
  knit: { len: 'hip', sleeve: 'long', neck: 'crew', ease: 0.5, rib: true },
  tee: { len: 'hip', sleeve: 'short', neck: 'crew', ease: 0.3 },
  hoodie: { len: 'hip', sleeve: 'long', neck: 'hood', ease: 0.7, rib: true, pocket: 'kanga' },
  shirt: { len: 'hip', sleeve: 'long', neck: 'shirt', ease: 0.3, buttons: 5 },
  blouse: { len: 'hip', sleeve: 'long', neck: 'round', ease: 0.3, buttons: 3 },
  denim: { len: 'hip', sleeve: 'long', neck: 'collar', ease: 0.9, buttons: 4, pockets: 'chestFlap', stitch: '#d9934a', yoke: true },
  leather: { len: 'hip', sleeve: 'long', neck: 'lapel', ease: 0.9, zip: true, shine: true, pockets: 'zipHip' },
  cardigan: { len: 'thigh', sleeve: 'long', neck: 'v', open: 1, ease: 0.7, buttons: 4, rib: true, pockets: 'patchHip' },
  vest: { len: 'hip', sleeve: 'none', neck: 'v', ease: 0.25, buttons: 4 },
  coat: { len: 'knee', sleeve: 'long', neck: 'lapel', flare: 1.22, ease: 1.1, buttons: 3, pockets: 'flapHip' },
  trench: { len: 'knee', sleeve: 'long', neck: 'lapel', flare: 1.28, ease: 1.1, buttons: 3, double: true, belt: true, pockets: 'flapHip' },
  suit: { len: 'hip+', sleeve: 'long', neck: 'lapel', ease: 0.6, buttons: 2, tie: true, pockets: 'flapHip' },
  uniform: { len: 'hip', sleeve: 'long', neck: 'shirt', ease: 0.45, buttons: 5, pockets: 'chestFlap', epaulet: true, tabs: '#b8322a', belt: true },
  aodai: { len: 'ankle', sleeve: 'long', neck: 'mandarin', ease: 0.15, panels: true },
  dress: { len: 'calf', sleeve: 'long', neck: 'round', flare: 1.7, ease: 0.3, waist: true },
  apron: { overlay: true },
};

// Khung thân theo độ xoay bt (−1..1): phía gần rộng ra, phía xa hẹp lại, đường giữa lệch theo hướng nhìn.
function frame(B, bt, ySh, yHip) {
  const a = Math.abs(bt), m = bt < 0 ? -1 : 1;
  const kNear = 1 + 0.05 * a, kFar = 1 - 0.2 * a;
  const kL = m > 0 ? kNear : kFar, kR = m > 0 ? kFar : kNear;
  const c = bt * B.chest * 0.3;
  return { c, kL, kR, m, a, ySh, yHip, x: (side, w, cc = 0.4) => (side < 0 ? -w * kL : w * kR) + c * cc };
}
function topOutline(F, B, L, ease) {
  const { ySh, yHip } = F, ty = yHip - ySh;
  const def = TOPS[L.type] ?? TOPS.shirt;
  const len = L.len ?? def.len, flare = L.flare ?? def.flare ?? 1.06;
  const hemY = { hip: yHip + 1.6, 'hip+': yHip + 4.5, thigh: yHip + B.leg * 0.24, knee: yHip + B.leg * 0.47, calf: yHip + B.leg * 0.7, ankle: yHip + B.leg * 0.93 }[len] ?? yHip + 1.6;
  const e = ease;
  const hw = B.hip * flare + e;
  const pts = [
    [F.c - B.neckW * 1.25, ySh - 0.5], [F.x(-1, B.sh - B.armW * 0.85 + e * 0.4, 0.3), ySh + 1.4], [F.x(-1, B.chest + e, 0.3), ySh + ty * 0.3],
    [F.x(-1, B.waist + e * (def.waist ? 0 : 1) + (flare > 1.15 ? 0.4 : 0), 0.3), ySh + ty * 0.66],
  ];
  if (len === 'knee' || len === 'calf' || len === 'ankle') pts.push([F.x(-1, B.hip + e, 0.25), yHip]);
  pts.push([F.x(-1, hw, 0.2), hemY, 1], [F.c * 0.2, hemY + 0.6 + (flare > 1.15 ? 0.6 : 0)], [F.x(1, hw, 0.2), hemY, 1]);
  if (len === 'knee' || len === 'calf' || len === 'ankle') pts.push([F.x(1, B.hip + e, 0.25), yHip]);
  pts.push([F.x(1, B.waist + e * (def.waist ? 0 : 1) + (flare > 1.15 ? 0.4 : 0), 0.3), ySh + ty * 0.66], [F.x(1, B.chest + e, 0.3), ySh + ty * 0.3], [F.x(1, B.sh - B.armW * 0.85 + e * 0.4, 0.3), ySh + 1.4], [F.c + B.neckW * 1.25, ySh - 0.5]);
  return { path: shapeP(pts), hemY, hw };
}

function drawTop(ctx, F, B, L, st, lw, inner) {
  const def = TOPS[L.type] ?? TOPS.shirt, col = L.color ?? '#5a6a7a', ease = (L.ease ?? def.ease ?? 0.4);
  const { ySh, yHip } = F, ty = yHip - ySh, c = F.c;
  if (def.overlay) { // tạp dề
    const p = shapeP([[c - B.chest * 0.62, ySh + ty * 0.22, 1], [c + B.chest * 0.62, ySh + ty * 0.22, 1], [c + B.hip * 0.95, yHip + B.leg * 0.4, 1], [c - B.hip * 0.95, yHip + B.leg * 0.4, 1]]);
    cel(ctx, p, col, st, { d: 0.8 }); line(ctx, [[c - B.waist * 1.1, ySh + ty * 0.62], [c + B.waist * 1.1, ySh + ty * 0.62]], vary(col, -0.3), lw * 1.6);
    return;
  }
  const O = topOutline(F, B, L, ease);
  if (def.panels) return drawAodai(ctx, F, B, L, st, lw);
  cel(ctx, O.path, col, st, { d: 2.6, grad: [ySh, O.hemY] });
  ctx.save(); ctx.clip(O.path);
  const dk = lineOf(col);
  // nếp gấp dưới nách + eo
  line(ctx, [[F.x(-1, B.chest * 0.75, 0.3), ySh + ty * 0.36], [F.x(-1, B.chest * 0.55, 0.3), ySh + ty * 0.5]], dk, lw * 0.8, 0.35);
  line(ctx, [[F.x(1, B.chest * 0.75, 0.3), ySh + ty * 0.38], [F.x(1, B.chest * 0.55, 0.3), ySh + ty * 0.52]], dk, lw * 0.8, 0.35);
  if (def.shine) { ctx.globalAlpha = 0.18; ctx.fillStyle = '#ffffff'; for (const dx of [-0.55, 0.35]) { const x = c + dx * B.chest; ctx.fill(shapeP([[x, ySh + 3], [x + 0.9, ySh + 3], [x + 1.6, O.hemY - 2], [x + 0.6, O.hemY - 2]])); } ctx.globalAlpha = 1; }
  if (def.cable || L.cable) for (const dx of [-0.42, 0.42]) { // vặn thừng len
    const x0 = c + dx * B.chest * (dx < 0 ? F.kL : F.kR);
    for (let y = ySh + 3; y < O.hemY - 2; y += 2.2) { const p = new Path2D(); p.moveTo(x0 - 0.7, y); p.bezierCurveTo(x0 - 0.7, y + 1.2, x0 + 0.7, y + 0.9, x0 + 0.7, y + 2.2); stroke(ctx, p, dk, lw * 0.7, 0.45); const q = new Path2D(); q.moveTo(x0 + 0.7, y); q.bezierCurveTo(x0 + 0.7, y + 0.6, x0 + 0.2, y + 0.9, x0 + 0.05, y + 1.0); stroke(ctx, q, dk, lw * 0.7, 0.45); }
    line(ctx, [[x0 - 1.4, ySh + 2], [x0 - 1.4, O.hemY]], dk, lw * 0.5, 0.25); line(ctx, [[x0 + 1.4, ySh + 2], [x0 + 1.4, O.hemY]], dk, lw * 0.5, 0.25);
  }
  if (def.rib) { const y0 = O.hemY - 2.2; line(ctx, [[c - O.hw - 1, y0], [c + O.hw + 1, y0]], dk, lw * 0.8, 0.5); for (let x = c - O.hw; x < c + O.hw; x += 0.7) line(ctx, [[x, y0 + 0.3], [x, O.hemY + 1]], dk, lw * 0.5, 0.3); }
  if (def.yoke) { line(ctx, [[F.x(-1, B.chest + ease, 0.3), ySh + ty * 0.2], [c - 1, ySh + ty * 0.24], [c + 1, ySh + ty * 0.24], [F.x(1, B.chest + ease, 0.3), ySh + ty * 0.2]], def.stitch ?? dk, lw * 0.7, 0.8, [0.6, 0.5]); }
  if (def.stitch) { line(ctx, [[c - O.hw, O.hemY - 2.6], [c + O.hw, O.hemY - 2.6]], def.stitch, lw * 0.7, 0.8, [0.6, 0.5]); line(ctx, [[c - O.hw, O.hemY - 2.9], [c + O.hw, O.hemY - 2.9]], dk, lw * 0.8, 0.6); }
  // túi
  const pk = def.pockets;
  if (pk === 'chestFlap') for (const sd of [-1, 1]) {
    const x = c + sd * B.chest * 0.48 * (sd < 0 ? F.kL : F.kR), y = ySh + ty * 0.26, w = B.chest * 0.32 * (sd < 0 ? F.kL : F.kR);
    const box = shapeP([[x - w, y, 1], [x + w, y, 1], [x + w, y + w * 1.5, 1], [x, y + w * 1.75, 1], [x - w, y + w * 1.5, 1]]); stroke(ctx, box, dk, lw * 0.8, 0.7);
    const flap = shapeP([[x - w - 0.2, y - 0.3, 1], [x + w + 0.2, y - 0.3, 1], [x + w, y + w * 0.65, 1], [x, y + w * 0.85, 1], [x - w, y + w * 0.65, 1]]); cel(ctx, flap, vary(col, -0.05), st, { d: 0.3, lw: lw * 0.8 });
    if (def.stitch) stroke(ctx, box, def.stitch, lw * 0.5, 0.7);
    ctx.fillStyle = '#c8a46a'; ctx.fill(ell(x, y + w * 0.6, 0.35, 0.35));
  }
  if (pk === 'flapHip' || pk === 'patchHip' || pk === 'zipHip') for (const sd of [-1, 1]) {
    const k = sd < 0 ? F.kL : F.kR, x = c + sd * B.hip * 0.55 * k, y = Math.min(yHip - ty * 0.02, O.hemY - 6), w = B.hip * 0.34 * k;
    if (pk === 'patchHip') stroke(ctx, shapeP([[x - w, y, 1], [x + w, y, 1], [x + w, y + w * 1.3, 1], [x - w, y + w * 1.3, 1]]), dk, lw * 0.8, 0.7);
    else if (pk === 'zipHip') line(ctx, [[x - w * 0.7, y - w], [x + w * 0.5, y + w * 0.4]], dk, lw * 1.1, 0.8);
    else { const flap = shapeP([[x - w - 0.2, y, 1], [x + w + 0.2, y - 0.2, 1], [x + w, y + w * 0.55, 1], [x - w, y + w * 0.6, 1]]); cel(ctx, flap, vary(col, -0.04), st, { d: 0.3, lw: lw * 0.8 }); }
  }
  if (def.pocket === 'kanga') { const p = shapeP([[c - B.waist * 0.7, yHip - ty * 0.18, 1], [c + B.waist * 0.7, yHip - ty * 0.18, 1], [c + B.waist * 0.95, yHip, 1], [c - B.waist * 0.95, yHip, 1]]); stroke(ctx, p, dk, lw * 0.8, 0.6); }
  // nẹp giữa, cúc, khoá kéo
  const open = L.open ?? def.open ?? 0;
  if (!open && (def.buttons || def.zip) && def.neck !== 'turtle' && def.neck !== 'crew') {
    const zx = def.zip ? c + B.chest * 0.2 : c;
    line(ctx, [[zx, ySh + (def.neck === 'lapel' ? ty * 0.42 : 0.5)], [zx + (def.zip ? -0.4 : 0), O.hemY]], dk, lw * (def.zip ? 1.1 : 0.9), 0.85);
    if (def.zip) for (let y = ySh + ty * 0.45; y < O.hemY; y += 0.9) line(ctx, [[zx - 0.35, y], [zx + 0.35, y]], dk, lw * 0.4, 0.4);
    const nb = def.buttons ?? 0, y0 = def.neck === 'lapel' ? ySh + ty * 0.5 : ySh + 2.2, y1 = def.len === 'knee' || def.len === 'calf' ? yHip + 2 : O.hemY - 3;
    for (let i = 0; i < nb; i++) {
      const y = lerp(y0, y1, nb > 1 ? i / (nb - 1) : 0.2);
      for (const dx of def.double ? [-B.chest * 0.32, B.chest * 0.32] : [0]) {
        const bx = c + dx + (def.toggles ? 0 : 0.0);
        if (def.toggles) { // khuy sừng của áo mưa
          cel(ctx, limbP([bx - 1.0, y], [bx + 1.0, y], 0.42, 0.42), L.toggle ?? '#6a4a32', st, { d: 0.15, lw: lw * 0.7 });
          line(ctx, [[bx - 1.7, y - 0.3], [bx - 1.0, y]], dk, lw * 0.7, 0.8); line(ctx, [[bx + 1.7, y - 0.3], [bx + 1.0, y]], dk, lw * 0.7, 0.8);
        } else cel(ctx, ell(bx + 0.6, y, 0.45, 0.45), L.button ?? vary(col, -0.3), st, { d: 0.12, lw: lw * 0.6 });
      }
    }
  }
  if (def.belt || L.belt) {
    const by = ySh + ty * 0.72;
    const belt = shapeP([[c - O.hw * 0.72 - 1, by - 0.9, 1], [c + O.hw * 0.72 + 1, by - 0.9, 1], [c + O.hw * 0.72 + 1, by + 0.9, 1], [c - O.hw * 0.72 - 1, by + 0.9, 1]]);
    cel(ctx, belt, def.type === 'uniform' || L.type === 'uniform' ? '#3a2a22' : vary(col, -0.1), st, { d: 0.3, lw: lw * 0.8 });
    stroke(ctx, (() => { const p = new Path2D(); p.roundRect(c - 1.1, by - 1.1, 2.2, 2.2, 0.3); return p; })(), '#c9a050', lw * 1.0);
  }
  ctx.restore();
  // mở cúc trên: lộ lớp trong (cổ chữ V)
  if (open || def.neck === 'v' || def.neck === 'lapel' || L.openTop) {
    const depth = def.neck === 'lapel' ? ty * 0.48 : def.neck === 'v' ? ty * 0.42 : ty * 0.3 * (L.openTop ?? 1);
    const vw = def.neck === 'lapel' ? B.neckW * 1.9 : B.neckW * 1.35;
    const wedge = shapeP([[c - vw, ySh - 0.4, 1], [c + vw, ySh - 0.4, 1], [c + 0.2, ySh + depth, 1]]);
    if (inner) { ctx.save(); ctx.clip(wedge); drawInnerVisible(ctx, F, B, inner, st, lw); ctx.restore(); }
    else { ctx.fillStyle = vary(col, -0.35); ctx.fill(wedge); }
    if (def.neck === 'lapel') for (const sd of [-1, 1]) { // ve áo
      const lp = shapeP([[c + sd * vw, ySh - 0.4, 1], [c + sd * (vw + 2.4), ySh + 2.2, 1], [c + sd * (vw + 1.2), ySh + 3.2, 1], [c + sd * (vw + 2.2), ySh + 4.2, 1], [c + 0.2, ySh + depth + 0.4, 1], [c + sd * 0.8, ySh + depth * 0.6]]);
      cel(ctx, lp, vary(col, 0.04), st, { d: 0.5, lw: lw * 0.9 });
    } else stroke(ctx, wedge, lineOf(col), lw);
    if (open && def.neck !== 'lapel') { line(ctx, [[c - 0.2, ySh + depth], [c - 0.5, O.hemY]], lineOf(col), lw * 0.9); }
  }
  // cổ áo
  const neck = L.neck ?? def.neck;
  if (neck === 'shirt' || neck === 'collar') for (const sd of [-1, 1]) {
    const big = neck === 'collar' ? 1.2 : 1;
    const cp = shapeP([[c + sd * B.neckW * 0.9, ySh - 1.3 * big, 1], [c + sd * (B.neckW * 1.35 + 1.4 * big), ySh - 0.2, 1], [c + sd * (B.neckW * 1.1 + 1.9 * big), ySh + 1.6 * big, 1], [c + sd * 0.35, ySh + 2.1 * big, 1], [c + sd * B.neckW * 0.7, ySh + 0.2]]);
    cel(ctx, cp, L.collarColor ?? vary(col, 0.06), st, { d: 0.3, lw: lw * 0.9 });
  }
  if (def.tabs) for (const sd of [-1, 1]) cel(ctx, shapeP([[c + sd * (B.neckW * 1.2 + 1.0), ySh + 0.2, 1], [c + sd * (B.neckW * 1.2 + 2.2), ySh + 1.2, 1], [c + sd * (B.neckW * 1.0 + 1.6), ySh + 2.2, 1]]), def.tabs, st, { d: 0.1, lw: lw * 0.7 });
  if (def.epaulet) for (const sd of [-1, 1]) { const x = F.x(sd, B.sh * 0.72, 0.3); cel(ctx, shapeP([[x - 2.2 * sd, ySh + 0.2, 1], [x + 1.2 * sd, ySh + 1.0, 1], [x + 1.0 * sd, ySh + 2.2, 1], [x - 2.3 * sd, ySh + 1.4, 1]]), vary(col, -0.06), st, { d: 0.2, lw: lw * 0.7 }); }
  if (neck === 'mandarin') { const p = shapeP([[c - B.neckW * 1.15, ySh - 2.4, 1], [c + B.neckW * 1.15, ySh - 2.4, 1], [c + B.neckW * 1.3, ySh + 0.2, 1], [c - B.neckW * 1.3, ySh + 0.2, 1]]); cel(ctx, p, col, st, { d: 0.2 }); }
  if (def.tie || L.tie) { const tc = L.tie ?? '#7a2a30'; const tie = shapeP([[c - 0.7, ySh + 0.6, 1], [c + 0.7, ySh + 0.6, 1], [c + 1.2, ySh + ty * 0.45], [c, ySh + ty * 0.52, 1], [c - 1.2, ySh + ty * 0.45]]); cel(ctx, tie, tc, st, { d: 0.3, lw: lw * 0.8 }); cel(ctx, shapeP([[c - 0.9, ySh - 0.3, 1], [c + 0.9, ySh - 0.3, 1], [c + 0.6, ySh + 1.0, 1], [c - 0.6, ySh + 1.0, 1]]), vary(tc, -0.08), st, { d: 0.1, lw: lw * 0.7 }); }
}
// Lớp trong lộ ra ở cổ V: tô màu + chi tiết đơn giản (len thừng, cúc áo sơ mi, cà vạt).
function drawInnerVisible(ctx, F, B, L, st, lw) {
  const def = TOPS[L.type] ?? TOPS.shirt, col = L.color ?? '#e8e2d4', c = F.c, ySh = F.ySh, ty = F.yHip - ySh;
  ctx.fillStyle = col; ctx.fillRect(c - 20, ySh - 4, 40, ty);
  const dk = lineOf(col);
  if (def.cable || def.rib) for (const dx of [-1.2, 1.2]) for (let y = ySh; y < ySh + ty * 0.6; y += 2.2) { const p = new Path2D(); p.moveTo(c + dx - 0.6, y); p.bezierCurveTo(c + dx - 0.6, y + 1.2, c + dx + 0.6, y + 0.9, c + dx + 0.6, y + 2.2); stroke(ctx, p, dk, lw * 0.7, 0.45); }
  if (def.buttons && !def.rib) { line(ctx, [[c, ySh], [c, ySh + ty]], dk, lw * 0.7, 0.6); for (let i = 0; i < 3; i++) ctx.fill(ell(c + 0.5, ySh + 2 + i * 3, 0.35, 0.35)); }
  if (L.tie) { const tie = shapeP([[c - 0.7, ySh, 1], [c + 0.7, ySh, 1], [c + 1.2, ySh + ty * 0.45], [c, ySh + ty * 0.52, 1], [c - 1.2, ySh + ty * 0.45]]); cel(ctx, tie, L.tie, st, { d: 0.3, lw: lw * 0.8 }); }
  ctx.fillStyle = 'rgba(30,20,30,0.25)'; ctx.fillRect(c - 20, ySh - 4, 40, 2.5);
}
function drawAodai(ctx, F, B, L, st, lw) {
  const col = L.color ?? '#e8e0f0', c = F.c, { ySh, yHip } = F, ty = yHip - ySh;
  const wy = ySh + ty * 0.7, hem = yHip + B.leg * 0.9;
  const bod = shapeP([[c - B.neckW * 1.2, ySh - 0.4], [F.x(-1, B.sh + 0.3, 0.3), ySh + 1.4], [F.x(-1, B.chest + 0.3, 0.3), ySh + ty * 0.3], [F.x(-1, B.waist + 0.1, 0.3), wy, 1], [F.x(-1, B.waist * 0.95, 0.2), hem, 1], [F.x(1, B.waist * 0.95, 0.2), hem, 1], [F.x(1, B.waist + 0.1, 0.3), wy, 1], [F.x(1, B.chest + 0.3, 0.3), ySh + ty * 0.3], [F.x(1, B.sh + 0.3, 0.3), ySh + 1.4], [c + B.neckW * 1.2, ySh - 0.4]]);
  cel(ctx, bod, col, st, { d: 1.2, grad: [ySh, hem] });
  ctx.save(); ctx.clip(bod);
  if (L.color2) { ctx.globalAlpha = 0.55; for (let i = 0; i < 6; i++) { const x = c - B.waist * 0.6 + (i % 3) * B.waist * 0.6, y = wy + 3 + i * 4.2; ctx.fillStyle = L.color2; ctx.fill(ell(x, y, 1.3, 0.9, 0.5)); ctx.fill(ell(x + 1.2, y - 0.6, 0.9, 0.7, -0.4)); } ctx.globalAlpha = 1; }
  line(ctx, [[c + B.neckW * 1.1, ySh], [F.x(1, B.chest * 0.6, 0.3), ySh + ty * 0.25], [F.x(1, B.chest * 0.75, 0.3), ySh + ty * 0.5]], lineOf(col), lw * 0.8, 0.6);
  ctx.restore();
  const p = shapeP([[c - B.neckW * 1.15, ySh - 2.4, 1], [c + B.neckW * 1.15, ySh - 2.4, 1], [c + B.neckW * 1.3, ySh + 0.2, 1], [c - B.neckW * 1.3, ySh + 0.2, 1]]); cel(ctx, p, col, st, { d: 0.2 });
}

// ---------- tay ----------
const POSES = {
  stand: { l: 'down', r: 'down' }, think: { l: 'under', r: 'chin' }, hips: { l: 'hips', r: 'hips' }, cross: { l: 'cross', r: 'cross' },
  hold: { l: 'hold', r: 'hold' }, point: { l: 'down', r: 'point' }, wave: { l: 'down', r: 'wave' }, raise: { l: 'raise', r: 'raise' },
  cover: { l: 'cover', r: 'cover' }, pocket: { l: 'pocket', r: 'pocket' }, behind: { l: 'behind', r: 'behind' }, watch: { l: 'watch', r: 'down' },
  shrug: { l: 'shrug', r: 'shrug' }, present: { l: 'down', r: 'present' }, write: { l: 'note', r: 'pencil' }, fists: { l: 'fist', r: 'fist' },
  phone: { l: 'phone', r: 'down' }, cup: { l: 'down', r: 'cup' }, onepocket: { l: 'pocket', r: 'down' },
};
function armTarget(name, side, F, B, sh, head) {
  const len = B.armU + B.armF, { ySh, yHip, c } = F, ty = yHip - ySh, m = F.m;
  switch (name) {
    case 'hips': return { hand: [F.x(side, B.waist + 0.8, 0.3), ySh + ty * 0.8], shape: 'fist', out: 1.4 };
    case 'chin': return { hand: [head[0] + m * B.R * 0.32, head[1] + B.R * 1.15], shape: 'chin', front: 'head' };
    case 'under': return { hand: [c - side * B.chest * 0.15, ySh + ty * 0.5], shape: 'fist' };
    case 'cross': return { hand: [c - side * B.chest * 0.62, ySh + ty * 0.34], shape: 'hidden', cross: true };
    case 'hold': return { hand: [c + side * 1.9, ySh + ty * 0.66], shape: 'hold' };
    case 'point': return { hand: [sh[0] + side * len * 0.92, sh[1] + 0.5], shape: 'point' };
    case 'wave': return { hand: [sh[0] + side * 5, sh[1] - len * 0.62], shape: 'open' };
    case 'raise': return { hand: [sh[0] + side * 4, sh[1] - len * 0.75], shape: 'open' };
    case 'cover': return { hand: [head[0] + side * B.R * 0.22 + m * B.R * 0.3, head[1] + B.R * 1.25], shape: 'open', front: 'head' };
    case 'pocket': return { hand: [F.x(side, B.hip * 0.72, 0.2), yHip + 1.2], shape: 'hidden' };
    case 'behind': return { hand: [c + side * B.hip * 0.3, yHip - 0.5], shape: 'hidden', back: true };
    case 'watch': return { hand: [c + side * 0.8, ySh + ty * 0.36], shape: 'hold', prop: 'watch' };
    case 'shrug': return { hand: [sh[0] + side * 7.5, ySh + ty * 0.58], shape: 'open' };
    case 'present': return { hand: [sh[0] + side * 8.5, ySh + ty * 0.48], shape: 'open' };
    case 'note': return { hand: [c - 2.0, ySh + ty * 0.56], shape: 'hold', prop: 'notebook' };
    case 'pencil': return { hand: [c + 1.6, ySh + ty * 0.5], shape: 'fist', prop: 'pencil' };
    case 'fist': return { hand: [sh[0] + side * 1.6, sh[1] + len * 0.9], shape: 'fist' };
    case 'phone': return { hand: [head[0] - m * B.R * 0.55, head[1] + B.R * 0.35], shape: 'fist', prop: 'receiver', front: 'head' };
    case 'cup': return { hand: [c + side * 3, ySh + ty * 0.55], shape: 'hold', prop: 'cup' };
    case 'down': default: return { hand: [sh[0] + side * 0.4, sh[1] + len * 0.95], shape: 'relaxed', out: 1.6 };
  }
}
function drawHand(ctx, p, ang, B, skin, shape, st, lw, side) {
  if (shape === 'hidden') return;
  const r = B.hand, d = [Math.cos(ang), Math.sin(ang)], n = [-d[1], d[0]];
  const at = (u, v) => [p[0] + d[0] * u * r + n[0] * v * r, p[1] + d[1] * u * r + n[1] * v * r];
  const sk = vary(skin, -0.03), lc = lineOf(skin);
  if (shape === 'point') {
    cel(ctx, shapeP([at(-0.1, -0.5), at(0.7, -0.55), at(0.95, -0.1), at(0.7, 0.5), at(0.0, 0.55)]), sk, st, { d: 0.3, lw: lw * 0.8, line: lc });
    cel(ctx, limbP(at(0.7, -0.25), at(1.75, -0.3), 0.2 * r, 0.17 * r), sk, st, { d: 0.12, lw: lw * 0.75, line: lc });
    return;
  }
  if (shape === 'open') {
    cel(ctx, shapeP([at(-0.1, -0.5), at(0.6, -0.6), at(1.25, -0.42), at(1.4, 0.0), at(1.25, 0.42), at(0.6, 0.6), at(0.0, 0.55)]), sk, st, { d: 0.3, lw: lw * 0.8, line: lc });
    cel(ctx, limbP(at(0.3, -0.5 * side), at(0.75, -0.95 * side), 0.2 * r, 0.17 * r), sk, st, { d: 0.1, lw: lw * 0.7, line: lc });
    for (const v of [-0.2, 0.08, 0.32]) line(ctx, [at(0.85, v), at(1.22, v * 1.1)], lc, lw * 0.6, 0.55);
    return;
  }
  // nắm / cầm / thả lỏng / chống cằm: khối tay tròn + ngón cái
  const L = shape === 'relaxed' ? 1.15 : 0.9;
  cel(ctx, shapeP([at(-0.1, -0.52), at(0.55, -0.62), at(L, -0.4), at(L + 0.08, 0.05), at(L - 0.1, 0.45), at(0.5, 0.6), at(0.0, 0.55)]), sk, st, { d: 0.3, lw: lw * 0.8, line: lc });
  if (shape !== 'relaxed') for (const v of [-0.25, 0.05, 0.32]) line(ctx, [at(L - 0.32, v), at(L - 0.02, v + 0.05)], lc, lw * 0.6, 0.5);
  else line(ctx, [at(0.55, -0.2), at(0.95, -0.15)], lc, lw * 0.6, 0.45);
  cel(ctx, limbP(at(0.2, -0.5 * side), at(0.62, -0.62 * side), 0.21 * r, 0.18 * r), sk, st, { d: 0.1, lw: lw * 0.7, line: lc });
}
function drawArm(ctx, F, B, o, st, lw, side, spec, sleeve, skin, gt) {
  const thk = sleeve.thick ?? 0.35, shx = F.x(side, B.sh - B.armW - thk * 0.4, 0.35), sh = [shx, F.ySh + 1.3 + (B.armW + thk) * 0.9];
  let tgt = spec.hand;
  if (o.walk != null && spec.shape === 'relaxed') tgt = [tgt[0] + Math.sin(o.walk + (side > 0 ? Math.PI : 0)) * 2.2 * (F.m || 1), tgt[1] - Math.abs(Math.sin(o.walk)) * 0.4];
  if (spec.shape === 'relaxed') tgt = [tgt[0], tgt[1] + Math.sin(gt * 2 + side) * 0.15];
  const { elbow, hand } = ik(sh, tgt, B.armU, B.armF, side * (spec.out ?? 1));
  const sc = sleeve.color, sl = sleeve.sleeve ?? 'long', thick = sleeve.thick ?? 0.35;
  const w1 = B.armW + thick, w2 = B.armW * 0.92 + thick * 0.8, w3 = B.armW * 0.78;
  const ang = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
  const wrist = [hand[0] - Math.cos(ang) * B.hand * 0.2, hand[1] - Math.sin(ang) * B.hand * 0.2];
  if (sl === 'none' || sl === 'short') {
    cel(ctx, limb3(sh, elbow, wrist, B.armW * 0.95, B.armW * 0.75, w3 * 0.9), skin, st, { d: 0.5, lw: lw * 0.9 });
    if (sl === 'short') { const mid = [lerp(sh[0], elbow[0], 0.55), lerp(sh[1], elbow[1], 0.55)]; cel(ctx, limbP(sh, mid, w1 + 0.2, w1 + 0.3), sc, st, { d: 0.5 }); }
  } else {
    cel(ctx, limb3(sh, elbow, wrist, w1, w2, w2 * 0.95), sc, st, { d: 1.2, lw: lw });
    const cuffA = [lerp(elbow[0], wrist[0], 0.86), lerp(elbow[1], wrist[1], 0.86)];
    line(ctx, [[cuffA[0] - Math.sin(ang) * w2, cuffA[1] + Math.cos(ang) * w2], [cuffA[0] + Math.sin(ang) * w2, cuffA[1] - Math.cos(ang) * w2]], lineOf(sc), lw * 0.8, 0.7);
    line(ctx, [[lerp(sh[0], elbow[0], 0.75) + 0.3, lerp(sh[1], elbow[1], 0.75)], [elbow[0] + 0.6 * side, elbow[1] + 0.4]], lineOf(sc), lw * 0.7, 0.35);
  }
  const prop = spec.prop ?? (spec.shape === 'hold' && side === -1 * (F.m || 1) ? o.hold : null) ?? null;
  if (prop && prop !== 'pencil') drawProp(ctx, prop, hand, ang, B, st, lw, o, gt);
  drawHand(ctx, hand, ang, B, skin, spec.shape, st, lw, side);
  if (prop === 'pencil') { const d = [Math.cos(ang - 0.9), Math.sin(ang - 0.9)]; cel(ctx, limbP([hand[0] - d[0] * 1.2, hand[1] - d[1] * 1.2], [hand[0] + d[0] * 3.6, hand[1] + d[1] * 3.6], 0.28, 0.18), '#d9a33a', st, { d: 0.08, lw: lw * 0.6 }); }
  return hand;
}
function drawProp(ctx, prop, p, ang, B, st, lw, o, gt) {
  const u = B.kid ? 1 : 1.25;
  if (prop === 'watch') { // đồng hồ quả quýt bạc, nắp bật
    const cx = p[0] + 0.2, cy = p[1] - 1.3 * u, r = 1.75 * u;
    line(ctx, [[p[0] + 0.5, p[1] + 0.6], [p[0] + 2.4, p[1] + 2.8], [p[0] + 1.2, p[1] + 4.2]], '#c9c9cf', lw * 0.8, 0.9, [0.4, 0.25]);
    if (o.watchOpen !== false) cel(ctx, ell(cx - r * 0.2, cy - r * 1.55, r * 0.95, r * 0.55), '#b8bcc6', st, { d: 0.2, lw: lw * 0.8 });
    cel(ctx, ell(cx, cy, r, r), '#c6cad3', st, { d: 0.3, lw: lw * 0.9 });
    ctx.fillStyle = '#f6f1e4'; ctx.fill(ell(cx, cy, r * 0.78, r * 0.78));
    const tm = o.watchTime ?? (gt / 60 + 9.2); // giờ
    for (const [len, aa, w] of [[0.45, (tm % 12) / 12 * Math.PI * 2, 0.9], [0.66, (tm % 1) * Math.PI * 2, 0.6]]) line(ctx, [[cx, cy], [cx + Math.sin(aa) * r * len, cy - Math.cos(aa) * r * len]], '#2a2226', lw * w);
    cel(ctx, ell(cx, cy - r - 0.35, 0.45, 0.4), '#c6cad3', st, { d: 0.1, lw: lw * 0.6 });
    ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff'; ctx.fill(ell(cx - r * 0.35, cy - r * 0.35, r * 0.25, r * 0.14, -0.7)); ctx.restore();
  } else if (prop === 'notebook') { // sổ tay bìa đỏ
    const w = 3.4 * u, h = 4.6 * u, x = p[0] - w * 0.55, y = p[1] - h * 0.75;
    const book = shapeP([[x, y, 1], [x + w, y - 0.4, 1], [x + w + 0.2, y + h - 0.3, 1], [x + 0.1, y + h, 1]]);
    cel(ctx, book, o.noteColor ?? '#a3322e', st, { d: 0.4, lw: lw * 0.8 });
    line(ctx, [[x + 0.5, y], [x + 0.6, y + h]], '#e8dcc0', lw * 0.8, 0.8);
  } else if (prop === 'cup') {
    const x = p[0] + 0.4, y = p[1] - 1.6 * u;
    cel(ctx, shapeP([[x - 1.4 * u, y - 1.5 * u, 1], [x + 1.4 * u, y - 1.5 * u, 1], [x + 1.1 * u, y + 1.4 * u, 1], [x - 1.1 * u, y + 1.4 * u, 1]]), '#efe8dc', st, { d: 0.3, lw: lw * 0.8 });
    ctx.save(); ctx.globalAlpha = 0.35; for (let i = 0; i < 2; i++) line(ctx, [[x - 0.4 + i * 0.8, y - 2 * u], [x - 0.8 + i * 0.8 + Math.sin(gt * 2 + i) * 0.3, y - 3.4 * u], [x - 0.2 + i * 0.8, y - 4.8 * u]], '#ffffff', lw * 0.8); ctx.restore();
  } else if (prop === 'receiver') { // ống nghe điện thoại bàn
    const d = [Math.cos(ang - 1.4), Math.sin(ang - 1.4)];
    cel(ctx, limbP([p[0] - d[0] * 2.5, p[1] - d[1] * 2.5], [p[0] + d[0] * 2.5, p[1] + d[1] * 2.5], 0.8, 0.8), '#2a2628', st, { d: 0.2, lw: lw * 0.7 });
  } else if (prop === 'letter') {
    cel(ctx, shapeP([[p[0] - 2.4, p[1] - 3.6, 1], [p[0] + 2.4, p[1] - 3.9, 1], [p[0] + 2.6, p[1] + 0.4, 1], [p[0] - 2.2, p[1] + 0.6, 1]]), '#f2ead6', st, { d: 0.2, lw: lw * 0.7 });
  } else if (prop === 'key') {
    cel(ctx, ell(p[0] + 0.6, p[1] - 1.4, 0.9, 0.9), '#c9a24a', st, { d: 0.15, lw: lw * 0.6 }); line(ctx, [[p[0] + 0.6, p[1] - 0.5], [p[0] + 0.6, p[1] + 2.2], [p[0] + 1.3, p[1] + 2.2]], '#a8832e', lw * 1.4);
  } else if (prop === 'flashlight') {
    const d = [Math.cos(ang), Math.sin(ang)];
    cel(ctx, limbP([p[0] - d[0] * 1.5, p[1] - d[1] * 1.5], [p[0] + d[0] * 3, p[1] + d[1] * 3], 0.7, 0.95), '#3a3a40', st, { d: 0.2, lw: lw * 0.7 });
  }
}

// ---------- chân ----------
function drawLegs(ctx, F, B, o, st, lw, skin) {
  const bot = o.bottom ?? { type: 'pants', color: '#3a3a44' };
  const pants = ['pants', 'jeans', 'wide', 'cargo', 'slacks'].includes(bot.type);
  const legCol = pants ? bot.color : (o.legs ?? skin);
  const ph = o.walk;
  const out = [];
  for (const side of [-1, 1]) {
    const hip = [F.c * 0.3 + side * B.hip * 0.48 * (side < 0 ? F.kL : F.kR), F.yHip - 1];
    let foot = [F.c * 0.15 + side * B.hip * 0.52 * (side < 0 ? F.kL : F.kR), -B.foot * 0.12];
    let lift = 0;
    if (ph != null) { const u = Math.sin(ph + (side > 0 ? Math.PI : 0)); lift = Math.max(0, u) * 2.6; foot = [foot[0] + u * 1.4 * (F.m || 1), foot[1] - lift]; }
    if (o.sit) foot = [foot[0] + side * 0.6, foot[1]];
    const knee = o.sit ? [lerp(hip[0], foot[0], 0.5) + side * 0.5, F.yHip + 2.5] : [lerp(hip[0], foot[0], 0.5) + side * 0.15, lerp(hip[1], foot[1], 0.5) + lift * 0.3];
    const wide = bot.type === 'wide' ? 1.6 : bot.type === 'cargo' ? 1.0 : 0.55;
    const w1 = B.legW * 1.25 + (pants ? wide : 0), w2 = B.legW * 0.95 + (pants ? wide * 0.8 : 0), w3 = B.legW * 0.66 + (pants ? wide * 0.9 : 0);
    out.push({ side, hip, knee, foot, w1, w2, w3, lift });
  }
  // thứ tự: chân xa trước
  const order = (F.m || 1) > 0 ? [1, 0] : [0, 1];
  for (const i of order) {
    const L = out[i];
    cel(ctx, limb3(L.hip, L.knee, [L.foot[0], L.foot[1] - B.foot * 0.25], L.w1, L.w2, L.w3), legCol, st, { d: 1.3, lw });
    if (pants) {
      const dk = lineOf(legCol);
      line(ctx, [[L.knee[0] - L.side * 0.4, L.knee[1] - 2], [L.knee[0] + L.side * 0.5, L.knee[1] + 1.5]], dk, lw * 0.7, 0.35);
      if (bot.type === 'jeans') line(ctx, [[L.hip[0] + L.side * L.w1 * 0.8, L.hip[1] + 2], [L.foot[0] + L.side * L.w3 * 0.9, L.foot[1] - B.foot * 0.4]], '#d9934a', lw * 0.6, 0.7, [0.6, 0.5]);
      if (bot.type === 'cargo') stroke(ctx, shapeP([[L.knee[0] + L.side * 0.3 - 1.5, L.knee[1] - 5, 1], [L.knee[0] + L.side * 0.3 + 1.5, L.knee[1] - 5, 1], [L.knee[0] + L.side * 0.3 + 1.5, L.knee[1] - 1, 1], [L.knee[0] + L.side * 0.3 - 1.5, L.knee[1] - 1, 1]]), dk, lw * 0.7, 0.6);
    }
    drawShoe(ctx, L.foot, B, o.shoes ?? { type: 'sneakers', color: '#e8e4dc' }, st, lw, F.m || 1, L.side);
  }
  if (pants) { // đũng
    const p = shapeP([[out[0].hip[0] - out[0].w1 * 0.6, F.yHip - 2.5, 1], [out[1].hip[0] + out[1].w1 * 0.6, F.yHip - 2.5, 1], [out[1].hip[0], F.yHip + 2], [F.c * 0.3, F.yHip + 3.6, 1], [out[0].hip[0], F.yHip + 2]]);
    cel(ctx, p, legCol, st, { d: 0.6, lw: 0 });
  }
  if (bot.type === 'skirt' || bot.type === 'pleated') {
    const top = F.yHip - 3.5, hem = F.yHip + (bot.len ?? 0.32) * B.leg, w0 = B.hip * 1.05, w1 = B.hip * (bot.type === 'pleated' ? 1.45 : 1.3);
    const p = shapeP([[F.c * 0.3 - w0, top, 1], [F.c * 0.3 + w0, top, 1], [F.c * 0.2 + w1, hem, 1], [F.c * 0.2, hem + 0.6], [F.c * 0.2 - w1, hem, 1]]);
    cel(ctx, p, bot.color, st, { d: 1.0, grad: [top, hem] });
    if (bot.type === 'pleated') { ctx.save(); ctx.clip(p); for (let i = -4; i <= 4; i++) line(ctx, [[F.c * 0.3 + i * w0 / 4.5, top + 1], [F.c * 0.2 + i * w1 / 4.5, hem + 1]], lineOf(bot.color), lw * 0.7, 0.45); ctx.restore(); }
  }
  return out;
}
function drawShoe(ctx, f, B, S, st, lw, m, side) {
  const L = B.foot, c = S.color ?? '#3a2a22', toe = m * L * 0.42;
  if (S.type === 'rainboots' || S.type === 'boots') {
    const hgt = S.type === 'rainboots' ? L * 1.7 : L * 1.0, w = B.legW * 0.9 + 0.5;
    const shaft = shapeP([[f[0] - w, f[1] - hgt, 1], [f[0] + w, f[1] - hgt, 1], [f[0] + w * 0.92, f[1] - L * 0.3], [f[0] - w * 0.92, f[1] - L * 0.3]]);
    cel(ctx, shaft, c, st, { d: 0.5, lw });
    if (S.type === 'rainboots') { ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#fff'; ctx.fill(shapeP([[f[0] - w * 0.55, f[1] - hgt + 0.8], [f[0] - w * 0.25, f[1] - hgt + 0.8], [f[0] - w * 0.3, f[1] - L * 0.5], [f[0] - w * 0.55, f[1] - L * 0.5]])); ctx.restore(); line(ctx, [[f[0] - w, f[1] - hgt + 0.7], [f[0] + w, f[1] - hgt + 0.7]], lineOf(c), lw * 0.7, 0.6); }
  }
  const sole = S.sole ?? (S.type === 'sneakers' ? '#f4f0e8' : vary(c, -0.4));
  const body = shapeP([[f[0] - L * 0.42 + toe * 0.2, f[1] - L * 0.55], [f[0] + toe * 0.5, f[1] - L * 0.62], [f[0] + toe * 1.05 + m * L * 0.1, f[1] - L * 0.2], [f[0] + toe * 1.0 + m * L * 0.08, f[1] + 0.25, 1], [f[0] - L * 0.42, f[1] + 0.25, 1]]);
  cel(ctx, body, c, st, { d: 0.4, lw });
  line(ctx, [[f[0] - L * 0.42, f[1] - 0.2], [f[0] + toe * 1.02 + m * L * 0.08, f[1] - 0.2]], sole, lw * 1.6);
  if (S.type === 'sneakers') for (let i = 0; i < 3; i++) line(ctx, [[f[0] + toe * 0.15 - 0.6 + i * 0.5 * m, f[1] - L * 0.5 + i * 0.2], [f[0] + toe * 0.15 + 0.6 + i * 0.5 * m, f[1] - L * 0.45 + i * 0.2]], lineOf(c), lw * 0.6, 0.7);
  if (S.type === 'loafers' || S.type === 'oxford') { ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = '#fff'; ctx.fill(ell(f[0] + toe * 0.7, f[1] - L * 0.35, L * 0.14, L * 0.06, -0.3)); ctx.restore(); }
}

// ---------- người ----------
export function nguoi(k, x, y, h, o = {}) {
  const { ctx } = k, gt = T(k);
  const B = BODY[o.body ?? 'man'] ?? BODY.man;
  const s = h / natural(B);
  const L0 = { ...(LIGHT.lamp), ...(o.light ?? {}) };
  const n = Math.hypot(L0.x, L0.y) || 1;
  const st = { L: [L0.x / n, L0.y / n], amb: L0.amb, rim: L0.rim, rimA: L0.rimA ?? 0.45, lw: o.lw ?? 0.3, d: 1.0, rd: 0.4 };
  const lw = st.lw;
  const turn = clamp(o.turn ?? 0, -0.9, 0.9);
  const bt = clamp(o.bodyTurn ?? turn * 0.6, -0.85, 0.85);
  const skin = o.skin ?? '#f2d2b6';
  // bóng đổ dưới chân
  if (o.shadow !== false) { ctx.save(); ctx.globalAlpha *= 0.32 * (o.alpha ?? 1); const g = ctx.createRadialGradient(x, y, 0, x, y, h * 0.2); g.addColorStop(0, 'rgba(10,8,16,0.9)'); g.addColorStop(1, 'rgba(10,8,16,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y + 2, h * 0.2, h * 0.035, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  if (o.lean) ctx.rotate(o.lean * D);
  const breath = Math.sin(gt * 2.1 + (o.phase ?? 0)) * 0.22;
  const bob = o.walk != null ? -Math.abs(Math.cos(o.walk)) * 0.9 : 0;
  const sitDrop = o.sit ? B.leg * 0.42 : 0;
  const yHip = -B.leg + bob + sitDrop;
  const ySh = yHip - B.torso + breath * 0.5;
  const F = frame(B, bt, ySh, yHip);
  const stoop = (B.stoop ?? 0) * (F.m || 1);
  const hx = F.c * 0.55 + stoop * B.R * 0.3 + Math.sin(gt * 1.3 + (o.phase ?? 0)) * 0.12, hy = ySh - B.neck - B.R * 0.98 + breath * 0.25 + (B.stoop ?? 0) * 0.8;
  const head = [hx, hy];
  const layers = o.layers ?? [{ type: 'shirt', color: '#6a7a8a' }];
  const outer = layers[layers.length - 1];
  const sleeveL = [...layers].reverse().find((l) => (l.sleeve ?? (TOPS[l.type] ?? {}).sleeve) !== 'none' && !(TOPS[l.type] ?? {}).overlay) ?? outer;
  const sleeve = { color: sleeveL.color, sleeve: sleeveL.sleeve ?? (TOPS[sleeveL.type] ?? {}).sleeve ?? 'long', thick: (TOPS[sleeveL.type] ?? {}).thick ?? (sleeveL.type === 'coat' || sleeveL.type === 'trench' ? 0.6 : 0.35) };
  const poseName = typeof o.pose === 'string' ? o.pose : 'stand';
  let pose = typeof o.pose === 'object' && o.pose ? o.pose : (POSES[poseName] ?? POSES.stand);
  if ((F.m || 1) < 0 && typeof o.pose !== 'object') pose = { l: pose.r, r: pose.l };
  const specs = { '-1': null, '1': null };
  for (const side of [-1, 1]) { const shx = F.x(side, B.sh - B.armW, 0.35); specs[side] = armTarget(side < 0 ? pose.l : pose.r, side, F, B, [shx, ySh + 1.3 + B.armW * 1.1], head); }
  const withHead = (part) => { ctx.save(); ctx.translate(hx, hy); if (o.tilt) ctx.rotate(o.tilt * D); ctx.scale(B.R, B.R); drawHead(ctx, k, B, o, st, part); ctx.restore(); };
  // 1. tóc dài + tay sau lưng
  withHead('long');
  for (const side of [-1, 1]) if (specs[side].back) drawArm(ctx, F, B, o, st, lw, side, specs[side], sleeve, skin, gt);
  // mũ trùm áo mưa / áo hoodie (sau cổ)
  if ((TOPS[outer.type] ?? {}).neck === 'hood' || outer.neck === 'hood') {
    const hc = outer.color, c = F.c;
    const hood = shapeP([[c - B.sh * 0.7, ySh + 2.2], [c - B.sh * 0.72, ySh - 1.0], [c - B.neckW * 1.4, ySh - 3.2], [c + B.neckW * 1.4, ySh - 3.2], [c + B.sh * 0.72, ySh - 1.0], [c + B.sh * 0.7, ySh + 2.2]]);
    cel(ctx, hood, vary(hc, -0.12), st, { d: 0.8 });
  }
  // 2. chân, váy
  drawLegs(ctx, F, B, o, st, lw, skin);
  // 3. cổ
  const neck = shapeP([[hx - B.neckW, hy + B.R * 0.6, 1], [hx + B.neckW, hy + B.R * 0.6, 1], [F.c + B.neckW * 1.1, ySh + 0.8, 1], [F.c - B.neckW * 1.1, ySh + 0.8, 1]]);
  cel(ctx, neck, skin, st, { d: 0.6, shadow: skinShade(skin, st) });
  ctx.save(); ctx.clip(neck); ctx.fillStyle = skinShade(skin, st); ctx.fill(ell(hx + 0.3 * (F.m || 1), hy + B.R * 0.95, B.neckW * 1.7, B.R * 0.3)); ctx.restore();
  // 4. áo, từ trong ra ngoài (lớp trong chỉ lộ ở cổ / khe mở)
  const outerDef = TOPS[outer.type] ?? {};
  const innerL = layers.length > 1 ? layers[layers.length - 2] : null;
  if (layers.length > 1 && outerDef.overlay) { drawTop(ctx, F, B, layers[0], st, lw, null); drawTop(ctx, F, B, outer, st, lw, null); }
  else drawTop(ctx, F, B, outer, st, lw, innerL);
  // cổ lọ của áo len trong
  const turtle = layers.find((l) => (l.neck ?? (TOPS[l.type] ?? {}).neck) === 'turtle');
  if (turtle) {
    const tp = shapeP([[hx - B.neckW * 1.25, ySh - B.neck * 0.75, 1], [hx + B.neckW * 1.25, ySh - B.neck * 0.75, 1], [F.c + B.neckW * 1.6, ySh + 0.9, 1], [F.c - B.neckW * 1.6, ySh + 0.9, 1]]);
    cel(ctx, tp, turtle.color, st, { d: 0.4 });
    ctx.save(); ctx.clip(tp); for (let i = -6; i <= 6; i++) line(ctx, [[hx + i * B.neckW * 0.28, ySh - B.neck], [F.c + i * B.neckW * 0.34, ySh + 1]], lineOf(turtle.color), lw * 0.5, 0.35); ctx.restore();
  }
  if (outerDef.neck === 'hood' || outer.neck === 'hood') { // vành mũ trùm ôm cổ
    const c = F.c;
    const rimP = shapeP([[c - B.neckW * 1.55, ySh - 1.4, 1], [c - B.neckW * 2.1, ySh + 0.9, 1], [c - B.neckW * 0.6, ySh + 1.6], [c + B.neckW * 0.6, ySh + 1.6], [c + B.neckW * 2.1, ySh + 0.9, 1], [c + B.neckW * 1.55, ySh - 1.4, 1], [c, ySh - 0.6]]);
    cel(ctx, rimP, vary(outer.color, -0.06), st, { d: 0.4, lw: lw * 0.9 });
  }
  // khăn quàng
  if (o.scarf) {
    const sc = o.scarf.color ?? '#9a2f32', c = F.c;
    const wrap = shapeP([[hx - B.neckW * 1.6, ySh - B.neck * 0.7], [hx + B.neckW * 1.6, ySh - B.neck * 0.7], [c + B.neckW * 2.4, ySh + 1.4], [c, ySh + 2.4], [c - B.neckW * 2.4, ySh + 1.4]]);
    const tail = shapeP([[c + B.neckW * 0.5, ySh + 1.2, 1], [c + B.neckW * 2.0, ySh + 1.4, 1], [c + B.neckW * 2.2, ySh + (F.yHip - ySh) * 0.62, 1], [c + B.neckW * 0.6, ySh + (F.yHip - ySh) * 0.6, 1]]);
    cel(ctx, tail, vary(sc, -0.06), st, { d: 0.5 }); cel(ctx, wrap, sc, st, { d: 0.5 });
    if (o.scarf.color2) { ctx.save(); ctx.clip(tail); for (let i = 0; i < 5; i++) { ctx.fillStyle = o.scarf.color2; ctx.fillRect(c - 5, ySh + 4 + i * 3.2, 12, 1.1); } ctx.restore(); }
  }
  // 5. tay sau đầu? không — tay trước thân, đầu, rồi tay trước mặt
  const later = [];
  for (const side of (F.m || 1) > 0 ? [1, -1] : [-1, 1]) { const sp = specs[side]; if (sp.back) continue; if (sp.front === 'head' || sp.cross) later.push(side); else drawArm(ctx, F, B, o, st, lw, side, sp, sleeve, skin, gt); }
  withHead('front');
  for (const side of later) drawArm(ctx, F, B, o, st, lw, side, specs[side], sleeve, skin, gt);
  ctx.restore();
  return { head: [x + hx * s, y + hy * s], s, R: B.R * s };
}

// Cận mặt: tâm đầu ở (cx, cy), đầu rộng ≈ size px.
export function bust(k, cx, cy, size, o = {}) {
  const B = BODY[o.body ?? 'man'] ?? BODY.man;
  const s = size / (B.R * 2.3), h = natural(B) * s;
  const headFromFoot = B.leg + B.torso + B.neck + B.R * 0.98;
  return nguoi(k, cx, cy + headFromFoot * s, h, { shadow: false, lw: o.lw ?? 0.22, ...o });
}
