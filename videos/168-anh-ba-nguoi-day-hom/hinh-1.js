// Hình mở đầu + chương 1 "Nhà ba người" + chương 2 "Chỉ còn mình em" (s01–s14, có s12b) — Ảnh Ba Người.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/cam() (như tập 165): phụ đề cứng nằm ở y ≈ 975–1035 của dải hình,
// nên chân người / đồ vật chính luôn được soi lên trên y ≈ 940 của khung nhìn.
import { shade, cold, quote, tag, chapter, oil } from '/channel/nhan-gian.js';
import { nha, buong, BUONG, chan } from '/channel/nhan-gian-ke.js';
import { muaTo } from '/channel/nhan-gian-magiau.js';
import { dollBike } from '/channel/nhan-gian-doll.js';
import { vary } from '/channel/nhan-gian-hd.js';
import {
  AMBER, COLD, PAPER, ME, ME_CA, BO, TOI, NHAN, LUA, CON_CAT,
  ch, lie, after, black, zoom, anhBa, anhSau, hom, song, doNgang, nhaPho,
} from './chung.js';

// ---------- hàm phụ của chương ----------
const TAU = Math.PI * 2, LINE = '#2c1f17';
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
const T = (k) => k.gt ?? 0;
const R = (k, i) => k.rand(Math.abs(Math.round(i)) + 7);
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
// Tiến độ theo thời gian thật (giây trong cảnh).
const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - t0) / dur));
// Nhép miệng trong khoảng [t0, t1] (giây trong cảnh).
const noi = (k, t0, t1, a = 0.55) => (k.t > t0 && k.t < t1 ? a : 0);
const cu = (k, c) => (Array.isArray(c) ? k.cue(c[0], c[1]) : k.cue(c));

// shade() phủ tối thế giới 1920×HX để soi() hạ máy quay xuống thấp mà mép dưới không bị sáng (như tập 165).
const HX = 1700;
function shade2(k, a, lights, o) { const H = k.H; k.H = HX; try { shade(k, a, lights, o); } finally { k.H = H; } }
// Máy quay riêng trong cảnh (mọi cảnh của file này đặt vx: 960): điểm thế giới (x, y) hiện ở giữa dải hình, phóng s.
function soi(k, x, y, s, fn) {
  const m = 540 / s, n = 450 / s;
  y = Math.max(m, Math.min(HX - m, y)); x = Math.max(n, Math.min(1920 - n, x));
  k.group({ x: 960, y: 540, s }, () => k.group({ x: -x, y: -y }, fn));
}
// Mốc máy quay: [[mốc (giây | cue | [cue, lệch]), x, y, s], …] → nội suy mượt giữa hai mốc liền nhau.
function cam(k, keys) {
  const ts = keys.map((q) => cu(k, q[0]));
  let i = 0; while (i < keys.length - 1 && k.t >= ts[i + 1]) i++;
  const a = keys[i], b = keys[i + 1];
  if (!b || k.t <= ts[i]) return a.slice(1);
  const u = k.ease.inOut(cl((k.t - ts[i]) / (ts[i + 1] - ts[i])));
  return [1, 2, 3].map((j) => lerp(a[j], b[j], u));
}
const quay = (k, keys, fn) => { const [x, y, s] = cam(k, keys); soi(k, x, y, s, fn); };

const DAY = { x: 960, y: 300, r: 1700 };
const ngay = (k, a = 0.24) => shade2(k, a, [DAY], { vig: 0.45 });
// Quầng sáng của bóng đèn (vẽ SAU shade để đèn sáng thật).
function quang(k, x, y, r = 120, a = 0.6) { const { ctx } = k, g = ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(255,236,190,${a})`); g.addColorStop(1, 'rgba(255,236,190,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }

// Tay búp bê với tới điểm thế giới (nhìn nghiêng) → o.arms cho ch() (chép từ tập 165).
const KB = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
function tayToi(Pr, x, y, h, o, near, far) {
  const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), dir = o.flip ? -1 : 1;
  const cut = o.action === 'sit' ? body * 0.32 : o.action === 'kneel' ? body * 0.28 : 0;
  const th = ((o.lean ?? 0) + (Pr.kind === 'old' ? 4 : 0)) * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th), shY = -body + 6;
  const loc = ([wx, wy]) => { const dx = ((wx - x) / s) * dir, dy = (wy - y) / s - cut; return [dx * c + dy * sn, -dx * sn + dy * c]; };
  const bend = (S, H) => { const v = [H[0] - S[0], H[1] - S[1]]; return [S[0] + v[0] / 2 - 0.2 * v[1], S[1] + v[1] / 2 + 0.2 * v[0]]; };
  const out = {};
  if (near) { const H = loc(near), E = bend([1, shY], H); out.r = [[E[0] - 1, E[1] - shY], [H[0] - 1, H[1] - shY]]; }
  if (far) { const H = loc(far), E = bend([-1, shY], H); out.l = [[(E[0] + 3) / 0.8, E[1] - shY], [(H[0] + 3) / 0.8, H[1] - shY]]; }
  return out;
}
// Bàn tay (toạ độ thế giới) của búp bê nhìn nghiêng với tư thế tay hd = [dx, dy] (đơn vị búp bê, tương đối vai).
function tayNg(Pr, x, y, h, hd = [3, 25], o = {}) { const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), dir = o.flip ? -1 : 1, cut = o.action === 'sit' ? body * 0.32 : o.action === 'kneel' ? body * 0.28 : 0; return [x + dir * (1 + hd[0]) * s, y + (-body + 6 + hd[1] + cut) * s]; }
// Người nhìn từ sau lưng: vẽ búp bê nhìn thẳng rồi phủ tóc kín mặt (gáy), búi tóc, nón lá. Trả info của ch().
const HR = { man: 21, woman: 20.5, kid: 22, old: 20 };
function lung(k, x, y, h, Pr, o = {}) {
  const info = ch(k, x, y, h, { ...Pr, view: 'front', face: 'calm', arms: o.arms ?? 'down', hat: null, vw: o.vw ?? 1, alpha: o.alpha });
  const { ctx } = k, r = HR[Pr.kind ?? 'man'] * info.s, lw = 1.15 * info.s;
  const hy = info.head[1], hx = info.head[0] + (Pr.kind === 'old' ? Math.sin(4 * Math.PI / 180) * (y - hy) : 0);
  ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  const hc = Pr.hairColor ?? '#1e1610';
  P(ctx, hc, lw, () => { ctx.moveTo(hx - r, hy); ctx.bezierCurveTo(hx - r, hy - r * 1.32, hx + r, hy - r * 1.32, hx + r, hy); ctx.bezierCurveTo(hx + r, hy + r * 0.78, hx + r * 0.55, hy + r * 0.98, hx, hy + r * 0.98); ctx.bezierCurveTo(hx - r * 0.55, hy + r * 0.98, hx - r, hy + r * 0.78, hx - r, hy); ctx.closePath(); });
  ctx.strokeStyle = vary(hc, 0.25); ctx.lineWidth = lw * 0.7; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(hx + i * r * 0.28, hy - r * 0.9); ctx.quadraticCurveTo(hx + i * r * 0.34, hy, hx + i * r * 0.22, hy + r * 0.5); ctx.stroke(); }
    if (Pr.hair === 'long') { P(ctx, hc, lw, () => ctx.roundRect(hx - r * 0.14, hy + r * 0.6, r * 0.28, r * 1.9, r * 0.14)); if (Pr.tie) P(ctx, Pr.tie, lw * 0.8, () => ctx.ellipse(hx, hy + r * 2.4, r * 0.2, r * 0.12, 0, 0, TAU)); }
  if (Pr.hat === 'non') { const y0 = hy + r * 0.05; P(ctx, Pr.hatColor ?? '#c8b88a', lw, () => { ctx.moveTo(hx - r * 2.0, y0); ctx.quadraticCurveTo(hx - r * 0.7, y0 - r * 1.0, hx, y0 - r * 1.9); ctx.quadraticCurveTo(hx + r * 0.7, y0 - r * 1.0, hx + r * 2.0, y0); ctx.quadraticCurveTo(hx, y0 + r * 0.3, hx - r * 2.0, y0); ctx.closePath(); }); ctx.strokeStyle = vary(Pr.hatColor ?? '#c8b88a', -0.3); ctx.lineWidth = lw * 0.6; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(hx - r * 2.0 * (1 - i / 4.5), y0 - r * 1.9 * (i / 4.5) + r * 0.05); ctx.quadraticCurveTo(hx, y0 - r * 1.9 * (i / 4.5) + r * 0.3 * (1 - i / 4.5), hx + r * 2.0 * (1 - i / 4.5), y0 - r * 1.9 * (i / 4.5) + r * 0.05); ctx.stroke(); } }
  ctx.restore();
  return info;
}
// Gấu quần ướt sũng đến đầu gối (người nhìn thẳng, cao h, chân tại (x, y)); u 0..1, giọt nước nhỏ xuống.
function uot(k, x, y, h, u = 1, kind = 'woman') {
  if (u <= 0) return;
  const { ctx } = k, K = { woman: [89.95, 14], man: [91.9, 15.5], kid: [83.8, 13], old: [88, 14.5] }[kind], s = h / K[0], w = K[1] * 0.92 * s, top = y - h * 0.125;
  ctx.save(); ctx.globalAlpha *= u;
  ctx.beginPath(); ctx.moveTo(x - w, y - 2 * s); ctx.lineTo(x - w, top); for (let i = 0; i <= 8; i++) ctx.lineTo(x - w + (2 * w * i) / 8, top + Math.sin(i * 1.7) * 3 * s); ctx.lineTo(x + w, y - 2 * s); ctx.closePath();
  ctx.fillStyle = 'rgba(16,20,26,0.55)'; ctx.fill();
  ctx.strokeStyle = 'rgba(200,214,226,0.35)'; ctx.lineWidth = 1.6 * s; ctx.beginPath(); ctx.moveTo(x - w * 0.7, top + 6 * s); ctx.lineTo(x - w * 0.7, y - 4 * s); ctx.moveTo(x + w * 0.5, top + 8 * s); ctx.lineTo(x + w * 0.5, y - 5 * s); ctx.stroke();
  // giọt nhỏ
  for (let i = 0; i < 4; i++) { const ph = ((T(k) * 1.4 + i * 0.27) % 1), dx = x + (i - 1.5) * w * 0.55, dy = y - 1 * s + ph * 26 * s; ctx.fillStyle = `rgba(200,214,226,${0.7 * (1 - ph)})`; ctx.beginPath(); ctx.ellipse(dx, dy, 1.6 * s, 2.4 * s, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Vũng nước loang trên nền (tâm (x, y), rộng w), u 0..1.
function vung(k, x, y, w, u = 1) {
  if (u <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= u;
  P(ctx, 'rgba(36,46,58,0.68)', 0, () => ctx.ellipse(x, y, w * u, w * 0.14 * u, 0, 0, TAU)); ctx.fillStyle = 'rgba(196,212,228,0.5)'; ctx.beginPath(); ctx.ellipse(x - w * 0.18, y - w * 0.02, w * 0.5 * u, w * 0.045 * u, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(220,232,244,0.55)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(x, y, w * u, w * 0.14 * u, 0, 0.15, Math.PI - 0.15); ctx.stroke();
  ctx.fillStyle = 'rgba(220,230,240,0.35)'; ctx.beginPath(); ctx.ellipse(x - w * 0.25, y - 2, w * 0.3 * u, w * 0.03, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

// ---------- tấm ảnh cận cảnh trên bàn ----------
// Tấm ảnh ba người nằm trên mặt bàn gỗ tối: tâm, cỡ, góc nghiêng (dùng chung cho s01, s08, s11, s12).
const AB = { x: 960, y: 500, s: 1.5, r: -0.03 };
const diem = (A, lx, ly) => { const c = Math.cos(A.r), s = Math.sin(A.r); return [A.x + A.s * (c * lx - s * ly), A.y + A.s * (s * lx + c * ly)]; };
const M_TRAI = [-158, -24], M_GIUA = [0, -26], M_PHAI = [158, -21];
const mt = (m, s, dy = 4) => { const p = diem(AB, ...m); return [p[0], p[1] + dy, s]; };
// Mặt bàn gỗ tối (nền cho đồ vật cận cảnh), phủ cả vùng soi() hạ thấp.
function banGo(k, c = '#2e1f14') {
  const { ctx } = k;
  ctx.fillStyle = c; ctx.fillRect(-400, -400, 2720, HX + 800);
  ctx.save();
  ctx.strokeStyle = 'rgba(14,8,4,0.55)'; ctx.lineWidth = 4; for (let i = 0; i < 10; i++) { const y = -160 + i * 210; ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(2320, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(110,76,48,0.22)'; ctx.lineWidth = 2; for (let i = 0; i < 46; i++) { const y = -200 + R(k, i + 70) * 1900; ctx.beginPath(); for (let x = -400; x <= 2320; x += 80) ctx.lineTo(x, y + Math.sin(x * 0.003 + i) * 9); ctx.stroke(); }
  ctx.restore();
}
// Vết nước ngấm trên mặt hai cô hai bên: lớp thuốc ảnh bị nước cuốn phủ kín nét mặt (xám bạc, lốm đốm), viền nâu loang,
// vệt nước chảy xuống, giọt nước bóng. amt 0..1: loang rộng dần (≥ 0,3 đã xoá hết nét mặt).
function loang(k, A, amt) {
  if (amt <= 0) return;
  const { ctx } = k, a = Math.min(1, 0.5 + amt);
  ctx.save(); ctx.translate(A.x, A.y); ctx.rotate(A.r); ctx.scale(A.s, A.s);
  ctx.beginPath(); ctx.rect(-240, -180, 480, 360); ctx.clip();
  for (const [fx, fy, sd] of [[-158, -22, 300], [158, -20, 500]]) {
    const r0 = 62 + 62 * amt, ring = (j, f) => { ctx.beginPath(); for (let t = 0; t <= TAU + 0.01; t += TAU / 18) { const r = r0 * f * (0.86 + R(k, Math.round(t * 10) + sd + j) * 0.3); ctx.lineTo(fx + Math.cos(t) * r, fy + Math.sin(t) * r * 1.22); } };
    const g0 = ctx.createRadialGradient(fx, fy, 6, fx, fy, r0 * 1.12); g0.addColorStop(0, `rgba(146,140,128,${0.98 * a})`); g0.addColorStop(0.6, `rgba(124,116,104,${0.92 * a})`); g0.addColorStop(1, 'rgba(124,116,104,0)');
    ctx.fillStyle = g0; ring(0, 1.12); ctx.fill();
    for (let i = 0; i < 8; i++) { const bx = fx + (R(k, i + sd + 20) - 0.5) * r0 * 1.2, by = fy + (R(k, i + sd + 21) - 0.5) * r0 * 1.3, br = 10 + R(k, i + sd + 22) * 18; ctx.fillStyle = `rgba(${i % 2 ? '70,64,56' : '190,184,170'},${0.32 * a})`; ctx.beginPath(); ctx.ellipse(bx, by, br, br * 0.8, i, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = `rgba(96,70,38,${0.7 * a})`; ctx.lineWidth = 3.5; ring(40, 1.0); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = `rgba(96,70,38,${0.4 * a})`; ctx.lineWidth = 2; ring(80, 0.68); ctx.closePath(); ctx.stroke();
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const dx = fx - 34 + i * 34 + (R(k, i + sd) - 0.5) * 16, L = (40 + R(k, i + sd + 9) * 70) * (0.4 + amt); ctx.strokeStyle = `rgba(64,58,50,${0.45 * a})`; ctx.lineWidth = 7 - i; ctx.beginPath(); ctx.moveTo(dx, fy + r0 * 1.0); ctx.quadraticCurveTo(dx + 4, fy + r0 + L * 0.5, dx + 1, fy + r0 + L); ctx.stroke(); }
    for (let i = 0; i < 5; i++) { const gx = fx + (R(k, i + sd + 40) - 0.5) * r0 * 1.3, gy = fy + (R(k, i + sd + 60) - 0.5) * r0 * 1.5, gr = 4 + R(k, i + sd + 80) * 6, tw = 0.6 + 0.4 * Math.sin(T(k) * 2.2 + i); ctx.fillStyle = `rgba(214,222,228,${0.3 * a})`; ctx.beginPath(); ctx.ellipse(gx, gy, gr, gr * 1.25, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${0.75 * a * tw})`; ctx.beginPath(); ctx.arc(gx - gr * 0.3, gy - gr * 0.45, gr * 0.32, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
// Hai bàn tay mẹ úp lên hai mặt nhoè (vẽ sau loang): cẳng tay vào từ mép dưới ảnh, lòng bàn tay, bốn ngón, ngón cái hướng vào giữa.
function tayUp(k, A, ho, arm = true) {
  if (ho <= 0) return; const { ctx } = k, sk = ME.skin;
  ctx.save(); ctx.translate(A.x, A.y); ctx.rotate(A.r); ctx.scale(A.s, A.s); ctx.globalAlpha *= ho;
  for (const fx of [-158, 158]) {
    const d = fx < 0 ? 1 : -1, dy = (1 - ho) * 60;
    ctx.save(); ctx.translate(0, dy);
    if (arm) { ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 76; ctx.beginPath(); ctx.moveTo(fx - d * 30, 330); ctx.lineTo(fx, 30); ctx.stroke(); ctx.strokeStyle = sk; ctx.lineWidth = 70; ctx.stroke(); }
    if (arm) P(ctx, ME.top, 3, () => { ctx.moveTo(fx - d * 30 - 46, 340); ctx.lineTo(fx - d * 24 - 44, 170); ctx.lineTo(fx - d * 24 + 44, 170); ctx.lineTo(fx - d * 30 + 46, 340); ctx.closePath(); });
    for (let i = 0; i < 4; i++) { const x = fx - 36 + i * 24, a0 = (i - 1.5) * 0.08; ctx.save(); ctx.translate(x, -20); ctx.rotate(a0); P(ctx, sk, 3, () => ctx.roundRect(-11, -88 + Math.abs(i - 1.5) * 10, 22, 92 - Math.abs(i - 1.5) * 10, 11)); ctx.restore(); }
    P(ctx, sk, 3, () => ctx.ellipse(fx, 0, 56, 60, 0, 0, TAU));
    ctx.save(); ctx.translate(fx + d * 46, 6); ctx.rotate(d * 0.9); P(ctx, sk, 3, () => ctx.roundRect(-12, -52, 24, 56, 12)); ctx.restore();
    ctx.strokeStyle = 'rgba(44,31,23,0.3)'; ctx.lineWidth = 2.5; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(fx - 36 + i * 24, -22, 6, 0.3, Math.PI - 0.3); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}
// Tấm ảnh ba người hai mặt nhoè (anhBa + loang) ở (x, y) cỡ s; o.rot, o.loang, o.hands (tay mẹ úp).
function anhNhoe(k, x, y, s, o = {}) { const A = { x, y, s, r: o.rot ?? -0.03 }; anhBa(k, x, y, s, { stain: 1, rot: A.r, fresh: o.fresh }); loang(k, A, o.loang ?? 0.35); tayUp(k, A, o.hands ?? 0, o.arm ?? s > 0.6); }
// Tấm ảnh trên bàn dưới đèn (vẽ trong soi).
function anhBan(k, o = {}) { banGo(k); anhNhoe(k, AB.x, AB.y, AB.s, { rot: AB.r, loang: o.loang ?? 0.35, hands: o.hands }); }
const denAnh = (k, a = 0.6, x = 960, y = 440) => shade2(k, a, [{ x, y, r: 840, warm: 1, flicker: 0.3 }], { vig: 0.62 });

// ---------- đồ vật ----------
// Tường vôi trong nhà; o.floorY (mặt sàn), o.floor = false bỏ sàn.
function tuong(k, o = {}) {
  const { ctx } = k;
  const g = ctx.createLinearGradient(0, -300, 0, 1100); g.addColorStop(0, o.c0 ?? '#c8b894'); g.addColorStop(1, o.c1 ?? '#a8987a'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 2720, HX + 800);
  ctx.save(); ctx.globalAlpha = 0.1; for (let i = 0; i < 14; i++) { ctx.fillStyle = '#5a4a2a'; ctx.beginPath(); ctx.ellipse(R(k, i + 210) * 1920, R(k, i + 211) * 900, 120 + R(k, i + 212) * 120, 50 + R(k, i + 213) * 50, 0, 0, TAU); ctx.fill(); } ctx.restore();
  if (o.floor !== false) { const fy = o.floorY ?? 900; P(ctx, '#6e6252', 0, () => ctx.rect(-400, fy - 36, 2720, 36)); P(ctx, '#7a6a58', 0, () => ctx.rect(-400, fy, 2720, HX)); ctx.strokeStyle = 'rgba(40,30,20,0.25)'; ctx.lineWidth = 2; for (let x = -400; x < 2320; x += 110) { ctx.beginPath(); ctx.moveTo(x, fy); ctx.lineTo(x + (x - 960) * 0.25, HX); ctx.stroke(); } }
}
// Khung ảnh màu (treo tường / đứng trên bàn). people = [[Preset, dx, cao, mặt], …]; tâm (x, y); o.w, o.h cỡ khung; o.stand: khung đứng.
function khung(k, x, y, s, people, o = {}) {
  const { ctx } = k, W = o.w ?? 220, H = o.h ?? 280, iw = W - 52, ih = H - 52;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  if (!o.stand) { ctx.strokeStyle = '#3a2a1e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-W * 0.28, -H / 2); ctx.lineTo(0, -H / 2 - 50); ctx.lineTo(W * 0.28, -H / 2); ctx.stroke(); P(ctx, '#8a8070', 1.5, () => ctx.arc(0, -H / 2 - 52, 5, 0, TAU)); }
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7; P(ctx, o.frame ?? '#6a4428', 3, () => ctx.rect(-W / 2, -H / 2, W, H)); ctx.restore();
  ctx.strokeStyle = 'rgba(255,230,190,0.25)'; ctx.lineWidth = 3; ctx.strokeRect(-W / 2 + 6, -H / 2 + 6, W - 12, H - 12);
  P(ctx, '#e8e0cc', 2, () => ctx.rect(-W / 2 + 16, -H / 2 + 16, W - 32, H - 32));
  ctx.save(); ctx.beginPath(); ctx.rect(-iw / 2, -ih / 2, iw, ih); ctx.clip();
  const g = ctx.createLinearGradient(0, -ih / 2, 0, ih / 2); g.addColorStop(0, o.bg?.[0] ?? '#8aa4b8'); g.addColorStop(1, o.bg?.[1] ?? '#c8d0c8'); ctx.fillStyle = g; ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
  if (o.scene) o.scene(ctx, iw, ih);
  for (const [Pr, dx, h, face] of people) ch(k, dx, ih / 2 + 38, h, { ...Pr, view: 'front', face: face ?? 'happy', arms: 'down', shadow: false, vw: 0 });
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(224,196,150,0.38)'; ctx.fillRect(-iw / 2, -ih / 2, iw, ih); ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.14; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-iw / 2, -ih * 0.1); ctx.lineTo(-iw * 0.1, -ih / 2); ctx.lineTo(iw * 0.12, -ih / 2); ctx.lineTo(-iw / 2, ih * 0.14); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();
}
// Ảnh hai người trong nhà: bố–mẹ, mẹ–tôi, bố–tôi (không chữ, không năm).
const DOI = [[[BO, -40, 236], [ME, 42, 226]], [[ME, -40, 226], [TOI, 44, 196]], [[BO, -40, 236], [TOI, 44, 196]]];
const BGS = [['#7e98b0', '#c4ccc8'], ['#a8b888', '#d8d4b0'], ['#b89a88', '#dccab0']];
function tuongAnh(k) { tuong(k, { floorY: 990 }); [700, 960, 1220].forEach((x, i) => khung(k, x, 470, 1, DOI[i], { rot: [-0.025, 0.015, -0.012][i], bg: BGS[i] })); }
// Ảnh cưới bốn người (bố, mẹ, phù dâu, phù rể) — khung to.
const CUOI = [[{ kind: 'man', skin: '#d8ac84', hair: 'short', hairColor: '#1e1610', top: '#e8e4d8', topStyle: 'shirt', pants: '#2a2a2a' }, -118, 214, 'happy'], [{ ...BO, top: '#2e3440' }, -42, 226, 'happy'], [{ ...ME, top: '#f2eee4', skirt: true, bottom: '#f2eee4', hair: 'bun' }, 36, 216, 'happy'], [{ kind: 'woman', skin: '#e8c4a0', hair: 'long', hairColor: '#1e1610', top: '#d8a0a8', topStyle: 'canh', pants: '#e8dcd0' }, 112, 210, 'happy']];
// Lịch bloc (tờ lịch xé): tâm (x, y), rộng ~200·s. o.top (dòng trên), o.n (số to), o.sub (dòng dưới), o.moon, o.flip 0..1 tờ trên cùng bay đi.
function lich(k, x, y, s, o = {}) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; P(ctx, '#6a4a30', 3, () => ctx.rect(-110, -150, 220, 300)); ctx.restore();
  P(ctx, '#f2ece0', 2, () => ctx.rect(-96, -110, 192, 250)); P(ctx, '#b03028', 0, () => ctx.rect(-96, -110, 192, 46));
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff4e0'; ctx.font = '700 24px "Be Vietnam Pro"'; ctx.fillText(o.top ?? 'THÁNG SÁU', 0, -86);
  ctx.fillStyle = '#b03028'; ctx.font = '800 104px "Be Vietnam Pro"'; ctx.fillText(String(o.n ?? 15), 0, 6);
  ctx.fillStyle = '#3a2a20'; ctx.font = '700 24px "Be Vietnam Pro"'; ctx.fillText(o.sub ?? 'ÂM LỊCH', 0, 92);
  if (o.moon) { P(ctx, '#f0d890', 2, () => ctx.arc(62, 108, 15, 0, TAU)); }
  const f = o.flip ?? 0;
  if (f > 0 && f < 1) { ctx.save(); ctx.translate(-96, -64); ctx.rotate(-f * 1.6); ctx.globalAlpha = 1 - f; P(ctx, '#f2ece0', 2, () => ctx.rect(0, 0, 192, 204)); ctx.restore(); }
  ctx.restore();
}
// Hòm gỗ nhìn từ trên xuống (s01, s07): áo cưới ngả vàng phủ trên, dưới là phong bì giấy dầu.
// o.lift 0..1 vén áo cưới sang trái · o.take 0..1 nhấc phong bì lên · o.band dây chun · o.hand tay tôi.
function trongHom(k, o = {}) {
  const { ctx } = k, X0 = 500, X1 = 1420, Y0 = 230, Y1 = 850;
  banGo(k, '#1c130c');
  P(ctx, '#7a5236', 4, () => ctx.rect(X0, Y0, X1 - X0, Y1 - Y0));
  P(ctx, '#3e2618', 2, () => ctx.rect(X0 + 24, Y0 + 24, X1 - X0 - 48, Y1 - Y0 - 48));
  P(ctx, '#4a2e1e', 2, () => { ctx.moveTo(X0 + 24, Y0 + 24); ctx.lineTo(X1 - 24, Y0 + 24); ctx.lineTo(X1 - 84, Y0 + 114); ctx.lineTo(X0 + 84, Y0 + 114); ctx.closePath(); });
  P(ctx, '#56361f', 2, () => { ctx.moveTo(X0 + 24, Y0 + 24); ctx.lineTo(X0 + 84, Y0 + 114); ctx.lineTo(X0 + 84, Y1 - 24); ctx.lineTo(X0 + 24, Y1 - 24); ctx.closePath(); });
  P(ctx, '#3a2416', 2, () => { ctx.moveTo(X1 - 24, Y0 + 24); ctx.lineTo(X1 - 84, Y0 + 114); ctx.lineTo(X1 - 84, Y1 - 24); ctx.lineTo(X1 - 24, Y1 - 24); ctx.closePath(); });
  P(ctx, '#5a3a26', 2, () => ctx.rect(X0 + 84, Y0 + 114, X1 - X0 - 168, Y1 - Y0 - 138));
  ctx.strokeStyle = 'rgba(30,18,10,0.45)'; ctx.lineWidth = 3; for (let y = Y0 + 200; y < Y1 - 30; y += 110) { ctx.beginPath(); ctx.moveTo(X0 + 86, y); ctx.lineTo(X1 - 86, y); ctx.stroke(); }
  const lift = o.lift ?? 0, take = o.take ?? 0;
  const ex = lerp(1080, 960, take), ey = lerp(620, 520, take), es = lerp(1, 1.32, take);
  const env = () => {
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(lerp(0.06, -0.04, take)); ctx.scale(es, es);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10 + 30 * take; ctx.shadowOffsetY = 4 + 22 * take;
    P(ctx, '#8a6a40', 3, () => ctx.rect(-180, -120, 360, 240)); ctx.restore();
    const g = ctx.createLinearGradient(-180, -120, 180, 120); g.addColorStop(0, 'rgba(255,240,200,0.0)'); g.addColorStop(0.45, 'rgba(255,240,200,0.28)'); g.addColorStop(0.6, 'rgba(255,240,200,0.0)'); ctx.fillStyle = g; ctx.fillRect(-180, -120, 360, 240);
    ctx.strokeStyle = 'rgba(40,24,12,0.55)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-180, -120); ctx.lineTo(0, 10); ctx.lineTo(180, -120); ctx.moveTo(-180, 120); ctx.lineTo(-40, 0); ctx.moveTo(180, 120); ctx.lineTo(40, 0); ctx.stroke();
    ctx.fillStyle = 'rgba(70,40,20,0.25)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse((R(k, i + 520) - 0.5) * 300, (R(k, i + 521) - 0.5) * 200, 26, 16, 0, 0, TAU); ctx.fill(); }
    if (o.band !== false) { ctx.strokeStyle = '#7a2a22'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-60, -122); ctx.lineTo(-52, 122); ctx.moveTo(-182, 26); ctx.lineTo(182, 18); ctx.stroke(); }
    ctx.restore();
  };
  if (take <= 0) env();
  // áo cưới ngả vàng, vén dần sang trái
  ctx.save(); ctx.translate(lerp(960, 700, lift), lerp(560, 470, lift)); ctx.rotate(-0.3 * lift); ctx.scale(lerp(1, 0.62, lift), lerp(1, 0.86, lift));
  P(ctx, '#e2d2a2', 3, () => ctx.roundRect(-340, -220, 680, 440, 40));
  ctx.strokeStyle = 'rgba(150,120,70,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-300 + i * 140, -200); ctx.quadraticCurveTo(-270 + i * 140, 0, -310 + i * 140, 200); ctx.stroke(); }
  ctx.fillStyle = '#efe4c0'; for (let i = 0; i < 17; i++) { ctx.beginPath(); ctx.arc(-320 + i * 40, 222, 20, 0, Math.PI); ctx.fill(); }
  ctx.strokeStyle = 'rgba(150,120,70,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 17; i++) { ctx.beginPath(); ctx.arc(-320 + i * 40, 222, 20, 0, Math.PI); ctx.stroke(); }
  ctx.fillStyle = 'rgba(200,170,110,0.5)'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(-300 + R(k, i + 600) * 600, -190 + R(k, i + 601) * 380, 6, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(160,120,60,0.18)'; ctx.beginPath(); ctx.ellipse(120, 60, 160, 90, 0.3, 0, TAU); ctx.fill();
  ctx.restore();
  if (take > 0) env();
  if (o.hand) {
    const hA = [lerp(1300, 760, lift), lerp(640, 500, lift)], hB = [ex + 70 * es, ey + 70 * es];
    const mv = lift >= 1 ? tien(k, o.mv0 ?? 0, 0.25) : 0, hp = take > 0 ? hB : [lerp(hA[0], hB[0], mv), lerp(hA[1], hB[1], mv)];
    const aw = o.away ?? 0; tay(k, 1640, 1280, lerp(hp[0], 1700, aw), lerp(hp[1], 1320, aw), { w: 92 });
  }
}
// Cánh tay từ ngoài khung (x0, y0) với tới bàn tay ở (x1, y1).
function tay(k, x0, y0, x1, y1, o = {}) {
  const { ctx } = k, a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), w = o.w ?? 56, skin = o.skin ?? TOI.skin;
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
  P(ctx, skin, 3, () => ctx.roundRect(0, -w * 0.38, L, w * 0.76, w * 0.38));
  P(ctx, o.sleeve ?? TOI.top, 3, () => ctx.roundRect(-60, -w * 0.56, L * (o.sl ?? 0.62) + 60, w * 1.12, 12));
  ctx.translate(L, 0);
  for (let i = 0; i < 4; i++) P(ctx, skin, 2.5, () => ctx.ellipse(w * 0.5, (i - 1.5) * w * 0.21, w * 0.24, w * 0.11, 0, 0, TAU));
  P(ctx, skin, 3, () => ctx.ellipse(0, 0, w * 0.6, w * 0.5, 0, 0, TAU));
  P(ctx, vary(skin, -0.05), 2.5, () => ctx.ellipse(w * 0.05, -w * 0.48, w * 0.26, w * 0.12, -0.5, 0, TAU));
  ctx.restore();
}
// Phong bì giấy dầu nhìn thẳng (tâm (x, y), rộng 600·s); o.photo 0..1: tấm ảnh trượt lên khỏi miệng phong bì.
function phongBi(k, x, y, s, o = {}) {
  const { ctx } = k, W = 600, H = 400;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; P(ctx, '#6e5034', 3, () => ctx.rect(-W / 2, -H / 2, W, H)); ctx.restore();
  P(ctx, '#7a5a38', 3, () => { ctx.moveTo(-W / 2, -H / 2); ctx.lineTo(0, -H / 2 - 160); ctx.lineTo(W / 2, -H / 2); ctx.closePath(); });
  ctx.restore();
  if (o.photo != null) anhNhoe(k, x, y - (o.photo * 250 - 20) * s, 0.98 * s, { rot: 0.01 });
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#8a6a42', 3, () => { ctx.moveTo(-W / 2, -H / 2 + 40); ctx.lineTo(0, 30); ctx.lineTo(W / 2, -H / 2 + 40); ctx.lineTo(W / 2, H / 2); ctx.lineTo(-W / 2, H / 2); ctx.closePath(); });
  const g = ctx.createLinearGradient(-W / 2, -H / 2, W / 2, H / 2); g.addColorStop(0.3, 'rgba(255,236,190,0)'); g.addColorStop(0.5, 'rgba(255,236,190,0.22)'); g.addColorStop(0.7, 'rgba(255,236,190,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-W / 2, -H / 2 + 40); ctx.lineTo(0, 30); ctx.lineTo(W / 2, -H / 2 + 40); ctx.lineTo(W / 2, H / 2); ctx.lineTo(-W / 2, H / 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,24,12,0.5)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-W / 2, H / 2); ctx.lineTo(-40, 60); ctx.moveTo(W / 2, H / 2); ctx.lineTo(40, 60); ctx.stroke();
  ctx.fillStyle = 'rgba(70,40,20,0.22)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse((R(k, i + 540) - 0.5) * 480, 60 + R(k, i + 541) * 120, 30, 18, 0, 0, TAU); ctx.fill(); }
  // ngón tay cái hai bên giữ phong bì
  for (const sx of [-1, 1]) P(ctx, TOI.skin, 3, () => ctx.ellipse(sx * (W / 2 - 10), 110, 26, 44, sx * 0.2, 0, TAU));
  ctx.restore();
}
// Cặp lồng nhôm ba ngăn (đáy (x, y), cao ~120·s), r góc nghiêng.
function capLong(k, x, y, s = 1, r = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  for (let i = 0; i < 3; i++) P(ctx, i % 2 ? '#a8aaa4' : '#c0c2bc', 2.5, () => ctx.roundRect(-34, -34 - i * 30, 68, 32, 6));
  ctx.strokeStyle = '#5a5c58'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-30, -60); ctx.lineTo(-30, -110); ctx.quadraticCurveTo(0, -132, 30, -110); ctx.lineTo(30, -60); ctx.stroke();
  ctx.restore();
}
// Ổ khoá đồng (tâm (x, y)); open 0..1 càng khoá hở.
function khoa(k, x, y, s = 1, open = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-20, -6 - open * 18); ctx.lineTo(-20, -36 - open * 18); ctx.arc(0, -36 - open * 18, 20, Math.PI, 0); ctx.lineTo(20, -6); ctx.stroke(); ctx.strokeStyle = '#a8a8a0'; ctx.lineWidth = 7; ctx.stroke();
  P(ctx, '#c8a050', 3, () => ctx.roundRect(-32, -10, 64, 56, 8)); P(ctx, LINE, 0, () => ctx.arc(0, 12, 6, 0, TAU)); P(ctx, LINE, 0, () => ctx.rect(-2.5, 12, 5, 16));
  ctx.restore();
}
// Đèn bàn: đế tại (x, y) trên mặt bàn, chao chúc về bên trái. Trả về điểm sáng (miệng chao).
function denBan(k, x, y, s = 1) {
  const { ctx } = k;
  P(ctx, '#34443a', 3, () => ctx.ellipse(x, y - 6 * s, 54 * s, 14 * s, 0, 0, TAU));
  ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 13 * s; ctx.beginPath(); ctx.moveTo(x, y - 10 * s); ctx.lineTo(x + 24 * s, y - 160 * s); ctx.lineTo(x - 60 * s, y - 250 * s); ctx.stroke(); ctx.strokeStyle = '#4a5a4a'; ctx.lineWidth = 7 * s; ctx.stroke();
  ctx.save(); ctx.translate(x - 60 * s, y - 250 * s); ctx.rotate(0.55); ctx.scale(s, s);
  P(ctx, '#4a6a4a', 3, () => { ctx.moveTo(-26, -12); ctx.lineTo(26, -12); ctx.lineTo(66, 62); ctx.lineTo(-66, 62); ctx.closePath(); });
  P(ctx, '#fff2c8', 2, () => ctx.ellipse(0, 62, 64, 12, 0, 0, TAU));
  ctx.restore();
  return [x - 60 * s - Math.sin(0.55) * 62 * s, y - 250 * s + Math.cos(0.55) * 62 * s];
}
// Bóng đèn tròn treo dây (đáy bóng tại (x, y)).
function bongDen(k, x, y, s = 1) {
  const { ctx } = k; ctx.strokeStyle = LINE; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, y - 160 * s); ctx.lineTo(x, y - 40 * s); ctx.stroke();
  P(ctx, '#5a5048', 2, () => ctx.rect(x - 9 * s, y - 44 * s, 18 * s, 14 * s)); P(ctx, '#fff2c8', 2, () => ctx.ellipse(x, y - 14 * s, 17 * s, 21 * s, 0, 0, TAU));
}

// ---------- phông ----------
// Bàn học buổi tối nhìn thẳng: tôi ngồi sau bàn (thân dưới khuất sau mặt bàn), đèn bàn bên phải.
// o.face/look/tears · o.write (bút chạy trên giấy) · o.pen (cầm bút) · o.items() vẽ trên mặt bàn · o.chin (tay chống cằm).
const BH = { x: 900, top: 740 };
function banHoc(k, o = {}) {
  const { ctx } = k;
  tuong(k, { c0: '#9c8c70', c1: '#7c6c56', floor: false });
  P(ctx, '#4a3626', 4, () => ctx.rect(1090, 220, 290, 290)); P(ctx, '#0e1420', 0, () => ctx.rect(1104, 234, 262, 262)); ctx.strokeStyle = '#4a3626'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(1235, 234); ctx.lineTo(1235, 496); ctx.moveTo(1104, 365); ctx.lineTo(1366, 365); ctx.stroke();
  P(ctx, '#5a3e28', 3, () => ctx.rect(470, 330, 270, 16)); ['#7a3a32', '#3a5a6a', '#8a7a4a', '#4a6a4a', '#6a4a6a', '#9a6a3a'].forEach((c, i) => P(ctx, c, 2, () => ctx.rect(482 + i * 34 + (i > 3 ? 14 : 0), 252 + (i % 2) * 8, 28, 78 - (i % 2) * 8)));
  const info = ch(k, BH.x, BH.top + 80, 380, { ...TOI, face: o.face ?? 'calm', look: o.look ?? 0, tears: o.tears ?? 0, arms: 'down', tilt: o.tilt ?? 0 });
  P(ctx, '#7a5236', 3, () => { ctx.moveTo(500, BH.top); ctx.lineTo(1420, BH.top); ctx.lineTo(1470, BH.top + 46); ctx.lineTo(450, BH.top + 46); ctx.closePath(); });
  P(ctx, '#5e3e28', 3, () => ctx.rect(450, BH.top + 46, 1020, 260)); P(ctx, '#4e3220', 2.5, () => ctx.rect(560, BH.top + 80, 300, 80)); P(ctx, '#c8a050', 2, () => ctx.rect(696, BH.top + 112, 28, 12));
  if (o.items) o.items();
  // giấy + hai bàn tay trên mặt bàn
  if (o.paper !== false) P(ctx, '#f0ece0', 2, () => { ctx.moveTo(800, BH.top + 8); ctx.lineTo(1030, BH.top + 8); ctx.lineTo(1050, BH.top + 40); ctx.lineTo(780, BH.top + 40); ctx.closePath(); });
  const wx = o.write ? Math.sin(T(k) * 7) * 18 + Math.sin(T(k) * 2.3) * 30 : 0;
  for (const [hx, hy, sl] of [[810, BH.top + 26, -1], [985 + wx, BH.top + 22, 1]]) {
    P(ctx, TOI.top, 3, () => { ctx.moveTo(BH.x + sl * 50, BH.top - 4); ctx.lineTo(hx - sl * 20, hy - 16); ctx.lineTo(hx - sl * 26, hy + 12); ctx.lineTo(BH.x + sl * 46, BH.top + 12); ctx.closePath(); });
    P(ctx, TOI.skin, 3, () => ctx.ellipse(hx, hy, 24, 17, 0, 0, TAU));
  }
  if (o.pen !== false) { ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(985 + wx - 4, BH.top + 30); ctx.lineTo(1010 + wx, BH.top - 30); ctx.stroke(); ctx.strokeStyle = '#3a5a9a'; ctx.lineWidth = 4; ctx.stroke(); }
  const L = denBan(k, 1300, BH.top + 22, 1.05);
  shade2(k, o.a ?? 0.72, [{ x: L[0] - 120, y: L[1] + 120, r: 640, warm: 1, flicker: 0.2 }], { vig: 0.6 });
  quang(k, L[0], L[1], 90, 0.6);
  return info;
}
// Cầu bê tông lan can sắt qua sông, nhìn ngang (s04): mặt cầu y = 640.
const CAU = 640;
function cau(k) {
  const { ctx } = k;
  const g = ctx.createLinearGradient(0, -300, 0, 640); g.addColorStop(0, '#a8bcc8'); g.addColorStop(1, '#e0ddd0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 2720, 1100);
  P(ctx, '#7a8a5e', 0, () => { ctx.moveTo(-400, 640); for (let x = -400; x <= 2320; x += 70) ctx.lineTo(x, 600 - R(k, x + 900) * 40); ctx.lineTo(2320, 700); ctx.lineTo(-400, 700); ctx.closePath(); });
  const wg = ctx.createLinearGradient(0, 700, 0, 1200); wg.addColorStop(0, '#8a7a5a'); wg.addColorStop(1, '#5a4a36'); ctx.fillStyle = wg; ctx.fillRect(-400, 700, 2720, HX);
  ctx.strokeStyle = 'rgba(230,220,190,0.3)'; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) { const yy = 730 + i * 30, ph = T(k) + i; ctx.beginPath(); for (let x = -400; x < 2320; x += 40) ctx.lineTo(x, yy + Math.sin(x * 0.01 + ph) * 5); ctx.stroke(); }
  for (let x = -60; x < 2200; x += 520) { P(ctx, '#9a948a', 3, () => ctx.rect(x - 34, CAU + 30, 68, 600)); P(ctx, '#7a746a', 0, () => ctx.rect(x - 34, 760, 68, 14)); }
  ctx.strokeStyle = '#8a847a'; ctx.lineWidth = 3; for (let x = -60; x < 2200; x += 520) { ctx.beginPath(); ctx.moveTo(x + 34, CAU + 36); ctx.quadraticCurveTo(x + 260, CAU + 120, x + 486, CAU + 36); ctx.stroke(); }
  P(ctx, '#a8a296', 3, () => ctx.rect(-400, CAU, 2720, 34));
  ctx.strokeStyle = '#4a4e54'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-400, CAU - 96); ctx.lineTo(2320, CAU - 96); ctx.stroke();
}
function lanCan(k) { const { ctx } = k; ctx.strokeStyle = '#3e4248'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-400, CAU - 70); ctx.lineTo(2320, CAU - 70); ctx.moveTo(-400, CAU - 30); ctx.lineTo(2320, CAU - 30); ctx.stroke(); ctx.lineWidth = 5; for (let x = -400; x < 2320; x += 90) { ctx.beginPath(); ctx.moveTo(x, CAU - 74); ctx.lineTo(x, CAU + 2); ctx.stroke(); } }
// Sân trường ngày khai giảng (s05): dãy lớp hai tầng, băng rôn, cờ.
function sanTruong(k) {
  const { ctx } = k;
  const g = ctx.createLinearGradient(0, -300, 0, 700); g.addColorStop(0, '#b8ccd8'); g.addColorStop(1, '#e8e4d8'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 2720, 1200);
  P(ctx, '#d8c088', 3, () => ctx.rect(300, 220, 1320, 560)); P(ctx, '#a8683a', 3, () => { ctx.moveTo(270, 230); ctx.lineTo(380, 160); ctx.lineTo(1540, 160); ctx.lineTo(1650, 230); ctx.closePath(); });
  P(ctx, '#b8a070', 2, () => ctx.rect(300, 480, 1320, 18));
  for (let i = 0; i < 6; i++) { const x = 360 + i * 210; P(ctx, '#6a7a5a', 2.5, () => ctx.rect(x, 300, 120, 140)); P(ctx, '#7a5a3a', 2.5, () => ctx.rect(x + 20, 560, 90, 220)); }
  P(ctx, '#b03028', 3, () => ctx.rect(560, 250, 800, 70)); ctx.fillStyle = '#f4d860'; ctx.font = '800 44px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('LỄ KHAI GIẢNG', 960, 287);
  P(ctx, '#bcb4a2', 0, () => ctx.rect(-400, 780, 2720, HX)); ctx.strokeStyle = 'rgba(90,80,60,0.2)'; ctx.lineWidth = 2; for (let x = -400; x < 2320; x += 120) { ctx.beginPath(); ctx.moveTo(x, 780); ctx.lineTo(x + (x - 960) * 0.3, HX); ctx.stroke(); }
  ctx.strokeStyle = '#6a6a6a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1560, 790); ctx.lineTo(1560, 120); ctx.stroke(); P(ctx, '#c83028', 2, () => { ctx.moveTo(1563, 124); ctx.quadraticCurveTo(1640, 110 + Math.sin(T(k) * 3) * 8, 1700, 130); ctx.lineTo(1700, 200); ctx.quadraticCurveTo(1640, 182 + Math.sin(T(k) * 3) * 8, 1563, 194); ctx.closePath(); });
  for (const x of [180, 1760]) { P(ctx, '#5a3e28', 2, () => ctx.rect(x - 14, 520, 28, 270)); P(ctx, '#5e7e3e', 3, () => ctx.ellipse(x, 470, 140, 120, 0, 0, TAU)); }
}
// Xưởng dệt ban đêm (s12b, 1989): dãy máy dệt, đèn tuýp.
function xuongDet(k) {
  const { ctx } = k;
  ctx.fillStyle = '#8a8a7a'; ctx.fillRect(-400, -400, 2720, 1300); P(ctx, '#5e5e54', 0, () => ctx.rect(-400, 880, 2720, HX));
  for (let i = 0; i < 6; i++) { const x = 200 + i * 300; P(ctx, '#2a3038', 2, () => ctx.rect(x, 120, 200, 140)); ctx.strokeStyle = '#6a6a60'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 100, 120); ctx.lineTo(x + 100, 260); ctx.stroke(); }
  for (const x of [500, 1000, 1500]) { P(ctx, '#e8f0e8', 2, () => ctx.rect(x - 110, 320, 220, 14)); }
  for (const [x, y, s] of [[420, 760, 0.7], [1500, 760, 0.7], [960, 900, 1]]) mayDet(k, x, y, s);
}
function mayDet(k, x, y, s) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#5a6a62', 3, () => ctx.rect(-260, -260, 520, 40)); P(ctx, '#4a5a52', 3, () => ctx.rect(-250, -220, 36, 220)); P(ctx, '#4a5a52', 3, () => ctx.rect(214, -220, 36, 220));
  P(ctx, '#d8d4c8', 2, () => ctx.rect(-214, -200, 428, 90)); ctx.strokeStyle = 'rgba(90,90,80,0.5)'; ctx.lineWidth = 1.5; for (let i = -210; i < 214; i += 10) { ctx.beginPath(); ctx.moveTo(i, -200); ctx.lineTo(i, -110); ctx.stroke(); }
  P(ctx, '#3a4a42', 3, () => ctx.rect(-230, -110, 460, 30)); P(ctx, '#c8c0a8', 3, () => ctx.ellipse(0, -60, 210, 26, 0, 0, TAU));
  ctx.restore();
}
// Phòng ký túc xá ngày Tết (s12b, 1989): giường tầng sắt, cửa sổ, cành đào trong lọ.
function kyTucXa(k) {
  const { ctx } = k;
  tuong(k, { c0: '#b0a888', c1: '#908870', floorY: 900 });
  P(ctx, '#4a3a2a', 4, () => ctx.rect(1080, 220, 300, 320)); P(ctx, '#2a3448', 0, () => ctx.rect(1094, 234, 272, 292)); ctx.strokeStyle = '#4a3a2a'; ctx.lineWidth = 6; for (let x = 1130; x < 1366; x += 46) { ctx.beginPath(); ctx.moveTo(x, 234); ctx.lineTo(x, 526); ctx.stroke(); }
  for (const xx of [520, 1700]) { ctx.strokeStyle = '#4a5058'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(xx - 220, 900); ctx.lineTo(xx - 220, 300); ctx.moveTo(xx + 220, 900); ctx.lineTo(xx + 220, 300); ctx.stroke(); P(ctx, '#8a7a6a', 2.5, () => ctx.rect(xx - 220, 400, 440, 24)); P(ctx, '#8a7a6a', 2.5, () => ctx.rect(xx - 220, 740, 440, 24)); P(ctx, '#d8d0c0', 2, () => ctx.rect(xx - 200, 386, 400, 16)); }
  P(ctx, '#6a4a30', 3, () => ctx.rect(860, 700, 220, 24)); P(ctx, '#5a3e28', 2, () => ctx.rect(880, 724, 18, 176)); P(ctx, '#5a3e28', 2, () => ctx.rect(1042, 724, 18, 176));
  P(ctx, '#8aa0a0', 2.5, () => ctx.roundRect(940, 620, 60, 82, 10));
  ctx.strokeStyle = '#4a3020'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(970, 624); ctx.lineTo(950, 520); ctx.lineTo(910, 470); ctx.moveTo(950, 520); ctx.lineTo(990, 450); ctx.moveTo(970, 624); ctx.lineTo(1010, 540); ctx.lineTo(1050, 500); ctx.stroke();
  ctx.fillStyle = '#e8a0b0'; for (const [x, y] of [[910, 470], [930, 494], [990, 450], [980, 476], [1050, 500], [1030, 520], [960, 540], [1012, 538]]) { ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); }
}
// Hàng phô tô (s13): máy phô tô, tia sáng quét (o.scan 0..1), bản sao trượt ra (o.out 0..1).
function phoTo(k, o = {}) {
  const { ctx } = k;
  tuong(k, { c0: '#b8b0a0', c1: '#988f80', floorY: 940 });
  P(ctx, '#e8c040', 3, () => ctx.rect(780, 190, 420, 80)); ctx.fillStyle = '#2a2420'; ctx.font = '800 46px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PHÔ TÔ', 990, 232);
  P(ctx, '#d8d2c0', 3, () => ctx.rect(700, 520, 520, 380)); P(ctx, '#b8b2a0', 3, () => ctx.rect(690, 470, 540, 54)); P(ctx, '#3a3a40', 2, () => ctx.rect(1130, 540, 70, 40));
  P(ctx, '#c8c2b0', 3, () => ctx.rect(690, 440, 540, 34));
  const sc = o.scan ?? 0; if (sc > 0 && sc < 1) { ctx.save(); ctx.globalAlpha = 0.85; const g = ctx.createLinearGradient(0, 400, 0, 520); g.addColorStop(0, 'rgba(200,255,220,0)'); g.addColorStop(1, 'rgba(200,255,220,0.9)'); ctx.fillStyle = g; ctx.fillRect(700 + sc * 500, 400, 26, 120); ctx.restore(); }
  P(ctx, '#a8a290', 3, () => { ctx.moveTo(1220, 620); ctx.lineTo(1380, 600); ctx.lineTo(1380, 640); ctx.lineTo(1220, 660); ctx.closePath(); });
  const out = o.out ?? 0;
  if (out > 0) { ctx.save(); ctx.translate(lerp(1160, 1330, out), 560); ctx.rotate(-0.12); P(ctx, '#f4f2ec', 2, () => ctx.rect(-80, -56, 160, 112)); ctx.save(); ctx.beginPath(); ctx.rect(-70, -46, 140, 92); ctx.clip(); ctx.filter = 'grayscale(1) contrast(1.8) brightness(1.1)'; anhNhoe(k, 0, 0, 0.27, { rot: 0, fresh: true }); ctx.filter = 'none'; ctx.restore(); ctx.restore(); }
}
// Bưu điện (s13): mặt tiền vàng, biển "BƯU ĐIỆN", hòm thư vàng trên cột.
function buuDien(k) {
  const { ctx } = k;
  const g = ctx.createLinearGradient(0, -300, 0, 700); g.addColorStop(0, '#b0c0c8'); g.addColorStop(1, '#e0dcd0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 2720, 1200);
  P(ctx, '#e0c070', 3, () => ctx.rect(300, 200, 1300, 720)); P(ctx, '#c8a050', 3, () => ctx.rect(280, 180, 1340, 40));
  P(ctx, '#f0d040', 3, () => ctx.rect(660, 250, 600, 90)); ctx.fillStyle = '#7a2a22'; ctx.font = '800 56px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BƯU ĐIỆN', 960, 297);
  for (const x of [420, 1300]) P(ctx, '#5a6a7a', 3, () => ctx.rect(x, 420, 200, 320));
  P(ctx, '#4a3a2a', 3, () => ctx.rect(760, 420, 400, 500)); P(ctx, '#2a2a30', 0, () => ctx.rect(780, 440, 360, 480));
  P(ctx, '#a8a298', 0, () => ctx.rect(-400, 920, 2720, HX));
}
function hopThu(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#5a5a58', 3, () => ctx.rect(-12, -260, 24, 260));
  P(ctx, '#e8c020', 3.5, () => ctx.roundRect(-90, -470, 180, 230, [60, 60, 8, 8])); P(ctx, '#2a2420', 2, () => ctx.roundRect(-56, -380, 112, 18, 6));
  ctx.fillStyle = '#7a2a22'; ctx.font = '800 26px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HÒM THƯ', 0, -320);
  ctx.restore();
}
// Lá thư viết tay (s13): giấy dòng kẻ, các dòng chữ hiện theo [chữ, giây bắt đầu, giây xong].
function laThu(k, x, y, s, lines) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; P(ctx, '#f2eee2', 2, () => ctx.rect(-360, -300, 720, 600)); ctx.restore();
  ctx.strokeStyle = 'rgba(90,120,170,0.35)'; ctx.lineWidth = 2; for (let yy = -230; yy < 290; yy += 64) { ctx.beginPath(); ctx.moveTo(-330, yy); ctx.lineTo(330, yy); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(190,80,80,0.35)'; ctx.beginPath(); ctx.moveTo(-280, -300); ctx.lineTo(-280, 300); ctx.stroke();
  let tip = null;
  lines.forEach(([txt, t0, t1], i) => { const p = cl((k.t - t0) / (t1 - t0)); if (p <= 0) return; const r = k.text(txt, -262, -258 + i * 64, { size: 36, font: '"Playfair Display"', weight: 'italic 500', align: 'left', color: '#2a3460', fx: 'write', p, maxWidth: 600 }); if (p < 1) tip = [-262 + r.w * p, -258 + i * 64]; });
  if (tip) { ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(tip[0] + 4, tip[1] + 6); ctx.lineTo(tip[0] + 70, tip[1] - 150); ctx.stroke(); ctx.strokeStyle = '#3a5a9a'; ctx.lineWidth = 7; ctx.stroke(); P(ctx, TOI.skin, 3, () => ctx.ellipse(tip[0] + 64, tip[1] - 92, 34, 26, -0.6, 0, TAU)); }
  ctx.restore();
}
// Tờ khai chứng minh nhân dân (s07).
function toKhai(k, x, y, s) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; P(ctx, '#ece6d6', 2, () => ctx.rect(-330, -320, 660, 640)); ctx.restore();
  ctx.fillStyle = '#2a2420'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '800 34px "Be Vietnam Pro"'; ctx.fillText('TỜ KHAI', 0, -250); ctx.font = '700 28px "Be Vietnam Pro"'; ctx.fillText('CHỨNG MINH NHÂN DÂN', 0, -206);
  ctx.textAlign = 'left'; ctx.font = '500 26px "Be Vietnam Pro"';
  ['Họ và tên:', 'Ngày sinh:', 'Nơi sinh:', 'Giấy khai sinh số:'].forEach((t, i) => { const yy = -120 + i * 80; ctx.fillText(t, -290, yy); ctx.strokeStyle = 'rgba(40,30,20,0.4)'; ctx.setLineDash([4, 6]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-290 + ctx.measureText(t).width + 12, yy + 12); ctx.lineTo(290, yy + 12); ctx.stroke(); ctx.setLineDash([]); });
  P(ctx, '#d8cfbc', 2, () => ctx.rect(150, 170, 120, 150)); ctx.font = '500 20px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillStyle = '#6a5a4a'; ctx.fillText('Ảnh 3×4', 210, 245);
  ctx.restore();
}
// Mái ngói nhìn từ trong buồng (s14): rui, mè, mặt dưới ngói.
function maiTrong(k) {
  const { ctx } = k;
  P(ctx, '#8a5a40', 0, () => ctx.rect(-400, -400, 2720, 560));
  ctx.strokeStyle = 'rgba(60,30,20,0.6)'; ctx.lineWidth = 2; for (let y = -380; y < 160; y += 26) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(2320, y); ctx.stroke(); }
  for (let x = -380; x < 2320; x += 120) P(ctx, '#4a2e1e', 2, () => ctx.rect(x, -400, 20, 560));
  P(ctx, '#3a2418', 3, () => ctx.rect(-400, 150, 2720, 40));
}
// Thang tre (chân (x0, y0), đầu (x1, y1)).
function thang(k, x0, y0, x1, y1) {
  const { ctx } = k, a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
  for (const d of [-36, 36]) P(ctx, '#b89a5a', 3, () => ctx.rect(0, d - 6, L, 12));
  for (let i = 40; i < L; i += 70) P(ctx, '#a88a4a', 2.5, () => ctx.rect(i, -36, 10, 72));
  ctx.restore();
}

// ===================== MỞ ĐẦU =====================
export const s01 = {
  vx: 960,
  sfx: [['drip', 0.45, 0.35], ['creak', 'c', 0.35], ['whoosh', ['c', 2.0], 0.25], ['stinger', 'd', 0.4], ['drip', ['e', 0.7], 0.35], ['heartbeat', ['e', 1.2], 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) { // khung đầu: tấm ảnh ba cô gái, hai mặt hai bên nhoè, dưới đèn ấm — đẩy chậm vào
      quay(k, [[0, 960, 500, 1.0], ['b', 960, 488, 1.12]], () => { anhBan(k, { loang: 0.35 }); denAnh(k); });
      quote(k, 'Ai đứng giữa,\nngười ấy chết trước.', -1, { color: AMBER, size: 60, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) { // trên tường toàn ảnh hai người
      quay(k, [['b', 860, 520, 1.15], ['c', 1060, 520, 1.15]], () => { tuongAnh(k); shade2(k, 0.66, [{ x: 960, y: 360, r: 760, warm: 1 }], { vig: 0.62 }); });
      return;
    }
    if (k.t < k.cue('c', 1.9)) { // tay tôi lục đáy hòm: vén áo cưới, nhấc phong bì giấy dầu
      const t0 = k.cue('c');
      quay(k, [['c', 960, 560, 0.9], [['c', 1.9], 960, 545, 1.0]], () => {
        trongHom(k, { lift: tien(k, t0 + 0.05, 0.7), take: tien(k, t0 + 1.0, 0.8), hand: true, band: false, mv0: t0 + 0.75 });
        shade2(k, 0.5, [{ x: 980, y: 500, r: 760, warm: 1 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < k.cue('d')) { // tấm ảnh trượt ra khỏi phong bì
      const t0 = k.cue('c', 1.9);
      quay(k, [[['c', 1.9], 960, 560, 1.0], ['d', 960, 520, 1.05]], () => { banGo(k); phongBi(k, 960, 820, 1.1, { photo: tien(k, t0 + 0.05, 1.0, 'out') }); shade2(k, 0.55, [{ x: 960, y: 480, r: 820, warm: 1 }], { vig: 0.6 }); });
      return;
    }
    // đẩy mạnh vào mặt mẹ giữa ảnh, rồi lia ra hai mặt nhoè, vết nước loang rộng ra
    quay(k, [['d', 960, 500, 1.0], [['d', 0.9], ...mt(M_GIUA, 2.5)], ['e', ...mt(M_GIUA, 2.6)], [['e', 1.0], 960, 470, 1.18], ['end', 960, 468, 1.27]], () => {
      anhBan(k, { loang: 0.35 + 0.65 * tien(k, k.cue('e', 0.4), 2.4, 'out') }); denAnh(k, 0.58);
    });
    if (k.t < k.cue('e')) quote(k, 'Mẹ đứng giữa. Mẹ vẫn sống.', 'd', { color: AMBER, size: 60 });
    else quote(k, 'Như bị nước ngấm.', k.cue('e', 1.4), { color: COLD, size: 60 });
  },
};

export const s02 = {
  vx: 960,
  sfx: [['whoosh', 'a', 0.25], ['heartbeat', 'q', 0.3], ['whoosh', ['b', 1.45], 0.3], ['wind', ['c', 1.95], 0.25], ['stinger', ['c', 4.75], 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) { // lật mặt sau: "Chỉ còn mình em" hiện dần
      const f = tien(k, k.cue('a'), 0.7), sx = Math.max(0.02, Math.abs(1 - 2 * f));
      quay(k, [['a', 960, 520, 1.0], [['a', 0.8], 960, 520, 1.0], ['q', 960, 600, 1.3], ['b', 960, 610, 1.38]], () => {
        banGo(k);
        k.ctx.save(); k.ctx.translate(960, 500); k.ctx.scale(sx, 1); k.ctx.translate(-960, -500);
        if (f < 0.5) anhNhoe(k, 960, 500, 1.5, { rot: AB.r }); else anhSau(k, 960, 500, 1.5, { p: tien(k, k.cue('q', -0.4), 1.3, 'linear') });
        k.ctx.restore();
        const lo = tien(k, k.cue('b', -0.6), 0.6);
        shade2(k, lerp(0.93, 0.6, lo), lo > 0 ? [{ x: 940, y: 600, r: 820 * lo, warm: 1 }, ...[760, 940, 1120].map((x) => ({ x, y: 652, r: 190, warm: 1 }))] : [760, 940, 1120].map((x) => ({ x, y: 652, r: 190, warm: 1 })), { vig: 0.6 });
      });
      quote(k, 'Chỉ còn mình em.', 'q', { color: COLD, size: 62, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) { // mẹ giật tấm ảnh, mặt lạnh: "Không quen."
      const sn = tien(k, k.cue('b', 1.4), 0.35, 'out');
      quay(k, [['b', 980, 690, 1.5], ['c', 990, 680, 1.6]], () => {
        tuong(k, { c0: '#b8a888', c1: '#98886c', floorY: 1010 });
        ch(k, 1010, 990, 430, { ...ME_CA, face: sn > 0.5 ? 'blank' : 'calm', look: sn > 0.5 ? -0.4 : -0.8, arms: 'chest', talk: noi(k, k.cue('b', 1.85), k.cue('b', 2.4)) });
        const px = lerp(760, 1010, sn), py = lerp(760, 820, sn);
        anhNhoe(k, px, py, 0.34, { rot: lerp(-0.25, 0.04, sn) });
        if (sn < 0.98) tay(k, 520, 1060, px - 70, py + 40, { w: 50 });
        shade2(k, 0.42, [{ x: 1000, y: 660, r: 560, warm: 1 }], { vig: 0.6 });
      });
      quote(k, 'Không quen.', k.cue('b', 1.85), { color: COLD, size: 66, until: 'c' });
      return;
    }
    if (k.t < k.cue('c', 1.95)) { // tôi giấu mẹ, viết thư dưới đèn bàn
      quay(k, [['c', 950, 600, 1.32], [['c', 1.95], 950, 590, 1.4]], () => banHoc(k, { face: 'calm', look: -0.3, write: true }));
      return;
    }
    // hai tuần sau: bà cụ lạ đội nón đứng ở cổng (nhìn từ sau lưng)
    quay(k, [[['c', 1.95], 1180, 640, 1.12], ['end', 1180, 662, 1.3]], () => {
      nhaPho(k, { time: 'day' });
      const info = lung(k, 1180, 950, 340, NHAN);
      k.ctx.save(); k.ctx.translate(info.hand[0] + 4, info.hand[1] + 8); k.ctx.rotate(0.2); P(k.ctx, '#e8e0cc', 2, () => k.ctx.rect(-26, -18, 52, 36)); k.ctx.restore();
      shade2(k, 0.48, [{ x: 1180, y: 520, r: 900 }], { vig: 0.6 });
    });
    quote(k, '…một cái tên\ncả phố chưa ai từng nghe.', k.cue('c', 4.75), { color: COLD, size: 56 });
  },
};

export const s04 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['chime', ['a', 7.3], 0.25], ['wind', 'c', 0.25]],
  draw(k) {
    if (k.t < 3.8) { // thị trấn, nhà phố sát nhà máy dệt — lia từ ống khói về nhà
      quay(k, [[0, 1450, 540, 1.0], [3.8, 1000, 540, 1.0]], () => { nhaPho(k, { time: 'day' }); ngay(k); });
      tag(k, 'NAM ĐỊNH · 2005', 2.6);
      if (k.t < k.cue('a', 3)) chapter(k, 1, 'Nhà Ba Người');
      return;
    }
    if (k.t < 7.3) { // bố thợ máy, mẹ đồ ca, đi làm
      const u = tien(k, 3.8, 3.5, 'linear'), xm = lerp(620, 860, u), xb = xm + 170;
      soi(k, xm + 120, 690, 1.25, () => {
        nhaPho(k, { time: 'day' });
        ch(k, xm, 930, 330, { ...ME_CA, view: 'side', action: 'walk', face: 'calm', arms: { r: [[3, 13], [6, 22]] } });
        const hm = tayNg(ME_CA, xm, 930, 330, [6, 22]); capLong(k, hm[0], hm[1] + 56, 0.45);
        ch(k, xb, 935, 350, { ...BO, view: 'side', action: 'walk', face: 'calm', look: -0.3 });
        ngay(k);
      });
      tag(k, 'NAM ĐỊNH · 2005', 2.6);
      return;
    }
    if (k.t < k.cue('b')) { // năm 2005, tôi mười bốn tuổi, lớp tám
      soi(k, 1180, 690, 1.45, () => {
        nhaPho(k, { time: 'day' });
        const info = ch(k, 1180, 935, 290, { ...TOI, face: 'happy', arms: { r: [[3, 13], [4, 24]], l: [[3, 13], [3, 25]] } });
        P(k.ctx, '#3a5a7a', 3, () => k.ctx.roundRect(info.hand[0] - 34, info.hand[1] + 6, 68, 52, 8)); k.ctx.strokeStyle = LINE; k.ctx.lineWidth = 3; k.ctx.beginPath(); k.ctx.moveTo(info.hand[0] - 10, info.hand[1] + 6); k.ctx.lineTo(info.hand[0] - 4, info.hand[1] - 8); k.ctx.lineTo(info.hand[0] + 10, info.hand[1] + 6); k.ctx.stroke();
        ngay(k);
      });
      return;
    }
    if (k.t < k.cue('c')) { // mẹ tên Thu, không bao giờ kể quê, mồ côi
      black(k, '#141019');
      const z = lerp(2.2, 2.4, tien(k, k.cue('b'), 5.6, 'linear'));
      zoom(k, 960, 430, z, () => ch(k, 960, 860, 560, { ...ME, face: k.t < k.cue('b', 2.9) ? 'calm' : 'sad', look: k.t < k.cue('b', 2.9) ? 0.5 : -0.2, arms: 'chest' }));
      shade(k, 0.5, [{ x: 1200, y: 380, r: 760, warm: 0.6 }, { x: 960, y: 460, r: 520, warm: 1 }], { vig: 0.6 });
      return;
    }
    if (k.t < k.cue('c', 2.45)) { // không biết bơi, chưa từng ngồi đò: mẹ đứng trên bờ, nhìn con đò rồi quay đi
      const turn = after(k, 'c', 1.8);
      soi(k, 560, 600, 1.18, () => {
        song(k, { time: 'day', bank: true });
        doNgang(k, 880, 840, 0.6, {});
        ch(k, 840, 812, 300, { ...CON_CAT, hat: 'non', hatColor: '#b8a878', view: 'side', flip: true, face: 'calm', arms: 'down', vw: 0 });
        ch(k, 330, 760, 320, { ...ME, view: 'side', flip: turn, face: turn ? 'sad' : 'fear', arms: 'down' });
        ngay(k, 0.22);
      });
      return;
    }
    // đi đâu có sông cũng vòng lên cầu: mẹ đạp xe qua cầu
    const u = tien(k, k.cue('c', 2.45), 4.2, 'linear'), x = lerp(640, 1240, u);
    soi(k, x + 40, 520, 1.2, () => {
      cau(k);
      bikeMe(k, x, CAU);
      lanCan(k);
      ngay(k, 0.2);
    });
  },
};
function bikeMe(k, x, y) { dollBike(k, x, y, 300, { rider: { ...ME, face: 'calm' }, frame: 'nu', basket: true }); }

export const s05 = {
  vx: 960,
  sfx: [['click', ['b', 5.9], 0.4], ['tick', 'q', 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) { // trên tủ toàn ảnh hai người: bố với mẹ, mẹ với tôi, bố với tôi
      const xs = [700, 960, 1220];
      quay(k, [[0, 960, 520, 1.0], [2.9, 960, 515, 1.1], [3.3, 712, 520, 1.55], [3.75, 712, 520, 1.55], [4.15, 960, 520, 1.55], [4.55, 960, 520, 1.55], [4.95, 1210, 520, 1.55], ['b', 1210, 520, 1.6]], () => {
        tuong(k, { c0: '#c8b898', c1: '#a89878', floorY: 1000 });
        P(k.ctx, '#6a4830', 3, () => k.ctx.rect(480, 650, 960, 30)); P(k.ctx, '#5a3e28', 3, () => k.ctx.rect(500, 680, 920, 260));
        xs.forEach((x, i) => khung(k, x, 516, 0.92, DOI[i], { stand: true, rot: [0.02, -0.015, 0.01][i], bg: BGS[i] }));
        shade2(k, 0.32, [{ x: 960, y: 420, r: 1000, warm: 1 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // khai giảng lớp một: cô, mẹ, tôi — mẹ kéo thêm bạn tôi cho đủ bốn
      const pull = tien(k, k.cue('b', 4.0), 1.1), fx = lerp(1260, 1085, pull);
      const CO = { kind: 'woman', skin: '#e8c4a0', hair: 'long', tie: '#5a3a5a', hairColor: '#1e1610', top: '#e8dce4', topStyle: 'canh', pants: '#ece8e0', shoes: '#6a5a4a' };
      const BAN = { kind: 'kid', skin: '#e8c09c', hair: 'bob', hairColor: '#1e1610', top: '#f0ece0', topStyle: 'shirt', pants: '#2a3a5a', shoes: '#6a5a4a' };
      const meFace = k.t < k.cue('b', 3.0) ? 'happy' : k.t < k.cue('b', 3.9) ? 'blank' : 'calm';
      soi(k, 930, 650, 1.3, () => {
        sanTruong(k);
        ch(k, 760, 930, 330, { ...CO, face: 'happy' });
        ch(k, 880, 935, 320, { ...ME, face: meFace, arms: after(k, 'b', 3.9) && pull < 1 ? 'point' : 'down' });
        ch(k, 985, 930, 205, { ...TOI, face: 'happy' });
        ch(k, fx, 930, 200, { ...BAN, view: pull < 1 && pull > 0 ? 'side' : 'front', flip: true, action: pull > 0 && pull < 1 ? 'walk' : 'stand', face: 'happy' });
        ngay(k, 0.2);
      });
      cold(k, 0.4);
      k.flash(k.cue('b', 5.9), 0.6, '255,255,245');
      return;
    }
    if (k.t < k.cue('q')) { // ảnh cưới của bố mẹ: bốn người, có cô phù dâu
      quay(k, [['c', 960, 520, 1.05], ['q', 960, 500, 1.3]], () => {
        tuong(k, { c0: '#c8b898', c1: '#a89878', floorY: 1000 });
        khung(k, 960, 500, 1.55, CUOI, { w: 400, h: 300, bg: ['#c8a8a8', '#e8d8c8'] });
        shade2(k, 0.35, [{ x: 960, y: 460, r: 900, warm: 1 }], { vig: 0.55 });
      });
      return;
    }
    // mẹ bảo: ba người thì kiêng
    black(k, '#1c1612');
    zoom(k, 960, 430, 2.25, () => ch(k, 960, 860, 560, { ...ME, face: 'calm', look: -0.2, arms: 'chest', talk: noi(k, k.cue('q'), k.cue('end', 0.1)) }));
    shade(k, 0.45, [{ x: 960, y: 450, r: 760, warm: 1 }], { vig: 0.6 });
    quote(k, 'Ba người thì kiêng.\nNgười đứng giữa chết trước.', 'q', { color: AMBER, size: 58 });
  },
};

const ME_Q = { ...ME, pants: '#6a6a72' }; // s06: quần xám nhạt để thấy vệt ướt
export const s06 = {
  vx: 960,
  sfx: [['tick', 0.9, 0.25], ['tick', 1.8, 0.25], ['tick', 2.7, 0.25], ['wind', 3.9, 0.25], ['creak', 'b', 0.3], ['drip', ['b', 1.4], 0.35], ['drip', ['b', 2.2], 0.3]],
  draw(k) {
    if (k.t < 3.9) { // lịch xé: ngày lật dần đến rằm tháng Sáu
      const step = Math.min(14, Math.floor(Math.max(0, k.t - 0.5) / 0.18)), n = 1 + step, fl = n < 15 ? ((k.t - 0.5) / 0.18) % 1 : 0;
      quay(k, [[0, 960, 520, 1.1], [3.9, 960, 520, 1.25]], () => {
        tuong(k, { c0: '#b8a888', c1: '#98886c', floor: false });
        lich(k, 960, 500, 1.6, { n, sub: n === 15 ? 'RẰM' : 'ÂM LỊCH', moon: n === 15, flip: k.t > 0.5 && n < 15 ? fl : 0 });
        shade2(k, 0.38, [{ x: 960, y: 480, r: 800, warm: 1 }], { vig: 0.55 });
      });
      tag(k, 'RẰM THÁNG SÁU', 3.1);
      return;
    }
    if (k.t < k.cue('b')) { // chiều tối, mẹ đi đâu một mình
      const u = tien(k, 3.9, 3.2, 'linear'), x = lerp(1420, 1080, u);
      soi(k, x - 60, 690, 1.25, () => {
        nhaPho(k, { time: 'dusk' });
        ch(k, x, 935, 330, { ...ME_Q, view: 'side', flip: true, action: 'walk', face: 'blank' });
        shade2(k, 0.58, [{ x: 400, y: 200, r: 1200, warm: 0.6 }], { vig: 0.58 });
      });
      tag(k, 'RẰM THÁNG SÁU', 3.1);
      return;
    }
    if (k.t < k.cue('b', 1.05)) { // tối mịt mẹ mới về, qua cổng
      const u = tien(k, k.cue('b'), 1.05, 'linear'), x = lerp(1200, 1060, u);
      soi(k, x - 80, 690, 1.25, () => {
        nhaPho(k, { time: 'night', gateOpen: true });
        bongDen(k, 760, 520, 1);
        ch(k, x, 935, 330, { ...ME_Q, view: 'side', flip: true, action: 'walk', face: 'blank' });
        shade2(k, 0.78, [{ x: 760, y: 520, r: 640, warm: 1, flicker: 0.3 }], { vig: 0.6 });
        quang(k, 760, 506, 110, 0.7);
      });
      return;
    }
    if (k.t < k.cue('c')) { // gấu quần ướt sũng đến đầu gối, nước nhỏ thành vũng
      const t0 = k.cue('b', 1.05);
      soi(k, 960, 930, 2.6, () => {
        nhaPho(k, { time: 'night', gateOpen: true });
        vung(k, 962, 936, 150, 0.45 + 0.55 * tien(k, t0, 3.0, 'out'));
        ch(k, 960, 930, 330, { ...ME_Q, face: 'blank', arms: 'down' });
        uot(k, 960, 930, 330, 1);
        shade2(k, 0.66, [{ x: 960, y: 820, r: 420, warm: 1 }], { vig: 0.6 });
      });
      return;
    }
    // bố bảo tôi: mẹ có chuyện của mẹ
    soi(k, 900, 680, 1.4, () => {
      nhaPho(k, { time: 'night' });
      bongDen(k, 760, 520, 1);
      ch(k, 790, 860, 330, { ...BO, view: 'side', action: 'sit', face: 'sad', arms: 'hold', talk: noi(k, k.cue('q'), k.cue('end', 0.1)) });
      ch(k, 1040, 935, 270, { ...TOI, view: 'side', flip: true, face: 'sad', arms: 'down' });
      shade2(k, 0.76, [{ x: 790, y: 560, r: 640, warm: 1, flicker: 0.3 }], { vig: 0.6 });
      quang(k, 760, 506, 110, 0.7);
    });
    quote(k, 'Mẹ có chuyện của mẹ. Con đừng hỏi.', 'q', { size: 58 });
  },
};

export const s07 = {
  vx: 960,
  sfx: [['tick', 1.2, 0.25], ['creak', 5.6, 0.4], ['whoosh', ['b', 2.0], 0.25], ['heartbeat', ['b', 2.5], 0.3], ['whoosh', ['c', 0.25], 0.25]],
  draw(k) {
    if (k.t < 4.4) { // đủ tuổi làm chứng minh thư, cần giấy khai sinh
      quay(k, [[0, 960, 520, 1.05], [4.4, 960, 560, 1.2]], () => { banGo(k); toKhai(k, 960, 520, 1.15); shade2(k, 0.45, [{ x: 960, y: 520, r: 820, warm: 1 }], { vig: 0.6 }); });
      tag(k, 'THÁNG NĂM · 2005', 'a');
      return;
    }
    if (k.t < k.cue('b')) { // mẹ đi ca đêm, tôi tự mở cái hòm gỗ của mẹ
      const op = tien(k, 5.6, 1.0);
      soi(k, 1150, 680, 1.3, () => {
        buong(k, { now: true, net: 0.4 });
        hom(k, 1060, 892, 1.0, { open: op });
        const kx = 1390, ky = 905, kh = 280, o = { flip: true, action: 'kneel' };
        const hd = op < 0.5 ? [[1280, 700], [1270, 712]] : [[1200, 690 - op * 40], [1180, 700]];
        ch(k, kx, ky, kh, { ...TOI, view: 'side', flip: true, action: 'kneel', face: 'calm', arms: tayToi(TOI, kx, ky, kh, o, hd[0], hd[1]) });
        bongDen(k, 1150, 300, 1);
        shade2(k, 0.74, [{ x: 1150, y: 360, r: 760, warm: 1, flicker: 0.2 }], { vig: 0.6 });
        quang(k, 1150, 286, 110, 0.7);
      });
      return;
    }
    if (k.t < k.cue('c')) { // dưới áo cưới ngả vàng: phong bì giấy dầu buộc dây chun
      const t0 = k.cue('b');
      quay(k, [['b', 960, 540, 1.0], [['b', 1.9], 960, 540, 1.0], [['b', 3.0], 1000, 580, 1.15], [['b', 4.3], 1000, 580, 1.15], [['b', 5.1], 1060, 600, 1.6], ['c', 1060, 600, 1.7]], () => {
        trongHom(k, { lift: tien(k, t0 + 1.9, 0.9), hand: true, mv0: 999, away: tien(k, t0 + 3.2, 0.7) });
        shade2(k, 0.5, [{ x: 980, y: 520, r: 760, warm: 1 }], { vig: 0.6 });
      });
      return;
    }
    // trong phong bì là một tấm ảnh đen trắng
    quay(k, [['c', 960, 560, 1.0], ['end', 960, 500, 1.08]], () => { banGo(k); phongBi(k, 960, 820, 1.1, { photo: tien(k, k.cue('c', 0.2), 1.3, 'out') }); shade2(k, 0.55, [{ x: 960, y: 480, r: 820, warm: 1 }], { vig: 0.6 }); });
  },
};

// ===================== CHƯƠNG 2 · CHỈ CÒN MÌNH EM =====================
export const s08 = {
  vx: 960,
  sfx: [['heartbeat', 'c', 0.3], ['drip', ['c', 1.4], 0.3]],
  draw(k) {
    quay(k, [
      [0, 960, 500, 1.0], [4.4, 960, 495, 1.08], [5.4, ...mt(M_GIUA, 2.2)], ['b', ...mt(M_GIUA, 2.3)],
      [['b', 0.8], 960, 640, 1.55], ['c', 960, 650, 1.6],
      [['c', 0.6], ...mt(M_TRAI, 2.2)], [['c', 1.3], ...mt(M_TRAI, 2.25)], [['c', 1.65], ...mt(M_PHAI, 2.25)], [['c', 2.6], ...mt(M_PHAI, 2.3)], [['c', 3.1], ...mt(M_GIUA, 2.3)], ['end', ...mt(M_GIUA, 2.4)],
    ], () => {
      anhBan(k, { loang: 0.3 });
      const gap = after(k, 'b', 0.6) && !after(k, 'c') ? [diem(AB, -79, 114), diem(AB, 79, 114)] : [];
      shade2(k, 0.6, [{ x: 960, y: 440, r: 840, warm: 1 }, ...gap.map(([x, y]) => ({ x, y, r: 130, warm: 0.5 }))], { vig: 0.62 });
    });
    if (k.t < k.cue('a', 3)) chapter(k, 2, 'Chỉ Còn Mình Em');
    if (after(k, 'c', 2.8)) quote(k, 'Chỉ có mặt mẹ là còn nguyên.', k.cue('c', 2.8), { size: 56 });
  },
};

export const s09 = {
  vx: 960,
  sfx: [['whoosh', 'b', 0.25], ['heartbeat', 'c', 0.35]],
  draw(k) {
    const A = { x: 960, y: 520, s: 1.5, r: 0.02 }, d = (lx, ly, s) => [...diem(A, lx, ly), s];
    quay(k, [
      [0, 960, 520, 1.0], [1.3, 960, 520, 1.0], [2.2, ...d(-90, -110, 1.9)], [4.6, ...d(-90, -110, 1.95)], [5.5, ...d(-50, -12, 1.9)], ['b', ...d(-50, -12, 1.95)],
      [['b', 0.9], ...d(-20, 70, 1.3)], [['b', 3.0], ...d(-20, 70, 1.34)], [['b', 3.8], ...d(-24, 76, 1.42)], ['c', ...d(-24, 76, 1.46)], ['end', ...d(-24, 76, 1.54)],
    ], () => {
      banGo(k);
      anhSau(k, A.x, A.y, A.s, { rot: A.r, p: tien(k, k.cue('b', 1.0), 2.2, 'linear'), hi: after(k, 'c') });
      shade2(k, 0.58, [{ x: 960, y: 520, r: 860, warm: 1 }], { vig: 0.6 });
    });
    quote(k, 'Chỉ còn mình em.', 'c', { color: COLD, size: 64 });
  },
};

export const s10 = {
  vx: 960,
  sfx: [['creak', 0.5, 0.3], ['heartbeat', 3.1, 0.3], ['click', 5.0, 0.45], ['whoosh', ['b', 1.8], 0.3], ['click', ['c', 1.1], 0.45]],
  draw(k) {
    const LICH = () => lich(k, 930, 470, 0.72, { top: 'THÁNG 5', n: 15, sub: '2005' });
    if (k.t < 3.0) { // sáng, mẹ đi ca về, thấy tấm ảnh trên bàn
      const u = tien(k, 0.3, 1.8, 'linear'), x = lerp(240, 400, u);
      soi(k, 640, 640, 1.0, () => {
        nha(k, { time: 'now', door: 1, outside: 'day' }); LICH();
        anhNhoe(k, 920, 628, 0.26, { rot: 0.1 });
        ch(k, x, 870, 330, { ...ME_CA, view: 'side', action: u < 1 ? 'walk' : 'stand', face: u < 1 ? 'calm' : 'shock', arms: { r: [[3, 13], [6, 22]] } });
        const hm = tayNg(ME_CA, x, 870, 330, [6, 22]); capLong(k, hm[0], hm[1] + 56, 0.45);
        shade2(k, 0.3, [{ x: 330, y: 520, r: 900 }, { x: 960, y: 420, r: 900 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < k.cue('b')) { // mẹ đứng sững ở cửa, cặp lồng rơi
      const fall = tien(k, 4.4, 0.6, 'in');
      soi(k, 430, 600, 1.55, () => {
        nha(k, { time: 'now', door: 1, outside: 'day' });
        ch(k, 400, 870, 330, { ...ME_CA, view: 'side', face: 'shock', arms: fall > 0 ? { r: [[6, 10], [12, 18]] } : { r: [[3, 13], [6, 22]] } });
        const hm = tayNg(ME_CA, 400, 870, 330, [6, 22]); capLong(k, hm[0] + fall * 50, lerp(hm[1] + 56, 878, fall), 0.45, fall * 1.4);
        shade2(k, 0.32, [{ x: 330, y: 520, r: 900 }, { x: 600, y: 420, r: 700 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // tôi hỏi; mẹ giật lấy tấm ảnh: "Không quen."
      const sn = tien(k, k.cue('b', 1.8), 0.35, 'out');
      soi(k, 960, 640, 1.35, () => {
        nha(k, { time: 'now' }); LICH();
        const it = ch(k, 830, 875, 275, { ...TOI, view: 'side', face: sn > 0.5 ? 'fear' : 'sad', arms: sn < 0.5 ? { r: [[10, 2], [22, -2]] } : 'down' });
        ch(k, 1080, 870, 330, { ...ME_CA, view: 'side', flip: true, face: sn > 0.5 ? 'blank' : 'calm', arms: sn > 0.5 ? 'chest' : 'down', talk: noi(k, k.cue('q'), k.cue('q', 0.6)) });
        const px = lerp(it.hand[0] + 60, 1040, sn), py = lerp(it.hand[1] - 70, 690, sn);
        anhNhoe(k, px, py, 0.22, { rot: lerp(-0.1, 0.05, sn) });
        shade2(k, 0.32, [{ x: 960, y: 420, r: 900, warm: 1 }], { vig: 0.5 });
      });
      quote(k, 'Không quen.', 'q', { color: COLD, size: 66 });
      return;
    }
    if (k.t < k.cue('c', 2.0)) { // mẹ cất ảnh vào hòm, khoá lại
      const lid = tien(k, k.cue('c', 0.2), 0.6), lk = tien(k, k.cue('c', 0.9), 0.25);
      soi(k, 1140, 660, 1.45, () => {
        buong(k, { now: true, net: 0 });
        hom(k, 1060, 892, 1.0, { open: 1 - lid });
        khoa(k, 1060, 716 + 0, 0.9, 1 - lk);
        const kx = 1330, ky = 905, kh = 320;
        ch(k, kx, ky, kh, { ...ME_CA, view: 'side', flip: true, action: 'kneel', face: 'blank', arms: tayToi(ME_CA, kx, ky, kh, { flip: true, action: 'kneel' }, [1090, 720], [1070, 730]) });
        shade2(k, 0.36, [{ x: 1060, y: 520, r: 760, warm: 1 }], { vig: 0.55 });
      });
      return;
    }
    // cả ngày hôm ấy, mẹ không nói với tôi câu nào
    soi(k, 1135, 640, 1.3, () => {
      nha(k, { time: 'now' }); LICH();
      ch(k, 920, 880, 275, { ...TOI, view: 'side', face: 'sad', arms: 'down' });
      lung(k, 1360, 870, 330, ME_CA, { vw: 0 });
      shade2(k, 0.4, [{ x: 960, y: 420, r: 900, warm: 1 }], { vig: 0.55 });
    });
  },
};

export const s11 = {
  vx: 960,
  sfx: [['tick', 0.5, 0.25], ['creak', 1.6, 0.25], ['heartbeat', ['b', 2.6], 0.3], ['wind', ['c', 0.6], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) { // đêm, đèn trong buồng mẹ còn sáng: khe cửa hắt ra
      soi(k, 1110, 640, 1.35, () => {
        tuong(k, { c0: '#8a7a62', c1: '#6a5c4a', floorY: 905 });
        P(k.ctx, '#3a2618', 3, () => k.ctx.rect(1060, 260, 300, 645)); P(k.ctx, '#5a3a24', 3, () => k.ctx.rect(1080, 280, 250, 625));
        const g = k.ctx.createLinearGradient(1320, 0, 1345, 0); g.addColorStop(0, 'rgba(255,214,140,0.95)'); g.addColorStop(1, 'rgba(255,214,140,0.2)'); k.ctx.fillStyle = g; k.ctx.fillRect(1328, 280, 16, 625);
        const x = lerp(880, 960, tien(k, 0.6, 2.4, 'linear'));
        ch(k, x, 920, 275, { ...TOI, view: 'side', action: k.t < 3.0 ? 'walk' : 'stand', face: 'fear', arms: 'down' });
        shade2(k, 0.86, [{ x: 1336, y: 600, r: 300, warm: 1 }, { x: 1250, y: 905, r: 260, warm: 1 }], { vig: 0.6 });
        k.ctx.fillStyle = 'rgba(255,220,150,0.5)'; k.ctx.fillRect(1330, 290, 10, 605);
      });
      return;
    }
    if (k.t < 7.0) { // qua khe cửa: mẹ ngồi trên giường, tấm ảnh trong lòng
      soi(k, 1000, 600, 1.55, () => {
        buong(k, { now: true, net: 0 });
        ch(k, 1000, 778, 330, { ...ME, action: 'sit', face: 'blank', arms: 'hold' });
        anhNhoe(k, 1000, 742, 0.24, { rot: 0.04 });
        oil(k, 1300, 740, 0.8);
        shade2(k, 0.8, [{ x: 1300, y: 640, r: 520, warm: 1, flicker: 1 }], { vig: 0.6 });
      });
      const { ctx } = k; ctx.fillStyle = '#05040a'; ctx.fillRect(-300, -300, 1100, 1700); ctx.fillRect(1120, -300, 1200, 1700); ctx.fillStyle = '#3a2618'; ctx.fillRect(770, -300, 30, 1700); ctx.fillRect(1120, -300, 30, 1700);
      return;
    }
    if (k.t < k.cue('c')) { // hai bàn tay mẹ úp lên hai mặt nhoè
      quay(k, [[7.0, 960, 500, 1.1], ['c', 960, 490, 1.25]], () => {
        black(k, '#1a120c');
        P(k.ctx, '#5a6a7a', 0, () => k.ctx.rect(-400, -400, 2720, 2400));
        anhNhoe(k, AB.x, AB.y, AB.s, { rot: AB.r, hands: tien(k, 7.4, 1.4, 'out') });
        shade2(k, 0.66, [{ x: 960, y: 460, r: 760, warm: 1, flicker: 0.6 }], { vig: 0.62 });
      });
      return;
    }
    // mẹ không khóc, ngồi như thế đến sáng
    const dawn = tien(k, k.cue('c', 1.0), 2.6, 'linear');
    soi(k, 1000, 590, 1.35, () => {
      buong(k, { now: true, net: 0 });
      P(k.ctx, '#4a3626', 4, () => k.ctx.rect(690, 250, 200, 250)); P(k.ctx, `rgb(${lerp(14, 120, dawn)},${lerp(18, 150, dawn)},${lerp(28, 190, dawn)})`, 0, () => k.ctx.rect(704, 264, 172, 222)); k.ctx.strokeStyle = '#4a3626'; k.ctx.lineWidth = 6; k.ctx.beginPath(); k.ctx.moveTo(790, 264); k.ctx.lineTo(790, 486); k.ctx.moveTo(704, 375); k.ctx.lineTo(876, 375); k.ctx.stroke();
      ch(k, 1000, 778, 330, { ...ME, action: 'sit', face: 'blank', arms: 'hold' });
      anhNhoe(k, 1000, 742, 0.24, { rot: 0.04, hands: 1 });
      oil(k, 1300, 740, 0.8);
      shade2(k, 0.8 - 0.2 * dawn, [{ x: 1300, y: 640, r: 520 * (1 - 0.6 * dawn), warm: 1 - dawn, flicker: 1 }, { x: 790, y: 380, r: 760 * dawn + 1 }], { vig: 0.6 });
    });
    cold(k, 0.5 * dawn);
  },
};

export const s12 = {
  vx: 960,
  sfx: [['tick', 0.5, 0.25], ['tick', 1.5, 0.25], ['heartbeat', ['c', 7.0], 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) { // tôi mười bốn tuổi, ngồi nghĩ
      quay(k, [[0, 950, 600, 1.3], ['b', 940, 580, 1.45]], () => banHoc(k, { face: k.t < 1.9 ? 'calm' : 'sad', look: 0.4, pen: false, tilt: 4 }));
      return;
    }
    if (k.t < k.cue('c')) { // Thái Bình, rằm tháng Sáu — đúng cái ngày mẹ đi đâu một mình
      const A = { x: 760, y: 520, s: 1.0, r: -0.04 }, st = diem(A, -90, -110), dt = diem(A, -55, -12);
      quay(k, [['b', 960, 540, 1.0], [['b', 0.3], st[0], st[1], 1.5], [['b', 1.0], st[0], st[1] + 40, 1.5], [['b', 1.4], dt[0], dt[1], 1.5], [['b', 2.2], dt[0], dt[1], 1.5], [['b', 2.7], 1250, 520, 1.5], ['c', 1250, 520, 1.55]], () => {
        banGo(k);
        anhSau(k, A.x, A.y, A.s, { rot: A.r });
        lich(k, 1250, 500, 1.3, { n: 15, sub: 'RẰM', moon: true });
        vong(k, st[0], st[1], 160, 70, tien(k, k.cue('b', 0.35), 0.6, 'out'));
        vong(k, dt[0], dt[1], 190, 44, tien(k, k.cue('b', 1.3), 0.6, 'out'));
        vong(k, 1250, 500, 170, 210, tien(k, k.cue('b', 2.5), 0.7, 'out'));
        shade2(k, 0.5, [{ x: 1000, y: 520, r: 900, warm: 1 }], { vig: 0.6 });
      });
      tag(k, 'RẰM THÁNG SÁU', k.cue('b', 1.3));
      return;
    }
    if (k.t < k.cue('c', 5.0)) { // câu mẹ dặn
      black(k, '#141019');
      zoom(k, 960, 430, 2.3, () => ch(k, 960, 860, 560, { ...ME, face: 'calm', arms: 'chest', talk: noi(k, k.cue('c', 2.1), k.cue('c', 4.6), 0.35) }));
      shade(k, 0.5, [{ x: 960, y: 450, r: 740, warm: 1 }], { vig: 0.6 });
      cold(k, 0.55);
      quote(k, 'Ba người thì kiêng.', k.cue('c', 2.1), { color: COLD, size: 58 });
      return;
    }
    // trong ảnh, người đứng giữa là mẹ. Vậy hai người kia đâu?
    quay(k, [[['c', 5.0], ...mt(M_GIUA, 2.0)], [['c', 6.6], ...mt(M_GIUA, 2.1)], [['c', 7.6], 960, 470, 1.35], ['end', 960, 470, 1.45]], () => {
      anhBan(k, { loang: 0.4 });
      const g = diem(AB, ...M_GIUA), sides = after(k, 'c', 7.2);
      shade2(k, 0.62, sides ? [{ x: 960, y: 450, r: 840, warm: 1 }] : [{ x: g[0], y: g[1], r: 520, warm: 1 }], { vig: 0.62 });
    });
    quote(k, 'Vậy hai người kia đâu?', k.cue('c', 7.1), { color: AMBER, size: 62 });
  },
};
// Vòng mực đỏ khoanh quanh (x, y), bán kính rx, ry; p 0..1 vẽ dần.
function vong(k, x, y, rx, ry, p) { if (p <= 0) return; const { ctx } = k; ctx.save(); ctx.strokeStyle = 'rgba(190,40,34,0.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, -0.05, -1.9, -1.9 + TAU * 1.08 * p); ctx.stroke(); ctx.restore(); }

export const s12b = {
  vx: 960,
  sfx: [['wind', 3.6, 0.25], ['tick', 8.0, 0.25], ['heartbeat', 'q', 0.35]],
  draw(k) {
    if (k.t < 3.5) { // tối ấy tôi hỏi bố; bố ngồi im một lúc
      soi(k, 900, 680, 1.4, () => {
        nhaPho(k, { time: 'night' });
        bongDen(k, 760, 520, 1);
        ch(k, 790, 860, 330, { ...BO, view: 'side', action: 'sit', face: 'sad', arms: 'hold', look: 0.2 });
        ch(k, 1030, 935, 270, { ...TOI, view: 'side', flip: true, face: 'calm', arms: 'down', talk: noi(k, 0.9, 1.3) });
        shade2(k, 0.76, [{ x: 790, y: 560, r: 640, warm: 1, flicker: 0.3 }], { vig: 0.6 });
        quang(k, 760, 506, 110, 0.7);
      });
      return;
    }
    if (k.t < 7.7) { // năm 1989, nhà máy dệt, mẹ mới vào làm ca ba
      soi(k, 960, 640, 1.3, () => {
        xuongDet(k);
        ch(k, 960, 880, 320, { ...LUA, top: '#5e7a8a', topStyle: 'shirt', hat: 'cap', hatColor: '#c8c8c0', view: 'side', face: 'calm', arms: { r: [[10, 4], [20, 2]] } });
        shade2(k, 0.55, [{ x: 500, y: 330, r: 500 }, { x: 1000, y: 330, r: 600 }, { x: 1500, y: 330, r: 500 }], { vig: 0.55 });
      });
      cold(k, 0.8);
      tag(k, '1989', 4.4);
      return;
    }
    if (k.t < k.cue('b')) { // Tết cũng ở lại ký túc xá
      soi(k, 960, 640, 1.35, () => {
        kyTucXa(k);
        ch(k, 760, 760, 300, { ...LUA, top: '#8a7a6a', action: 'sit', face: 'sad', arms: 'hold', look: 0.6 });
        shade2(k, 0.6, [{ x: 1230, y: 380, r: 600 }, { x: 900, y: 560, r: 500, warm: 1 }], { vig: 0.6 });
      });
      cold(k, 0.8);
      tag(k, '1989', 4.4);
      return;
    }
    // hồi mới cưới: đêm mẹ ngủ mê, gọi to "Hạnh ơi"; mẹ tỉnh dậy, bảo không nhớ mình mơ gì
    const up = after(k, 'c', 1.6);
    soi(k, 1220, 620, 1.45, () => {
      buong(k, { now: true, net: 0.45 }, () => {
        ch(k, 1420, 768, 340, { ...BO, view: 'side', flip: true, action: 'sit', face: k.t > k.cue('q', 0.3) ? 'shock' : 'sleep', arms: 'down' });
        if (!up) { P(k.ctx, '#e8e0d0', 2.5, () => k.ctx.ellipse(1232, 748, 92, 24, 0, 0, TAU)); lie(k, 1480, 712, 330, { ...ME, face: 'sleep', talk: noi(k, k.cue('q'), k.cue('q', 0.6), 0.6) }); chan(k, 1318, 1620, 768); }
        else { chan(k, 1150, 1600, 772); ch(k, 1150, 770, 330, { ...ME, action: 'sit', face: 'blank', arms: 'hold', tilt: Math.sin(k.t * 6) * 4 * cl(4 * (k.t - k.cue('c', 1.8))) * cl(k.cue('c', 3.2) - k.t) }); }
      });
      shade2(k, 0.78, [{ x: 1250, y: 560, r: 640 }], { vig: 0.6 });
    });
    cold(k, 0.8);
    quote(k, 'Hạnh ơi.', 'q', { color: COLD, size: 66, until: 'c' });
  },
};

export const s13 = {
  vx: 960,
  sfx: [['tick', 0.6, 0.25], ['whoosh', ['c', 0.7], 0.25], ['click', ['c', 1.9], 0.3], ['click', 16.6, 0.4]],
  draw(k) {
    if (k.t < k.cue('b')) { // một việc đến giờ tôi vẫn không biết là đúng hay sai
      quay(k, [[0, 950, 600, 1.3], ['b', 950, 585, 1.42]], () => banHoc(k, { face: 'sad', look: -0.3, tilt: -3, write: false }));
      return;
    }
    if (k.t < k.cue('c')) { // chép địa chỉ trên con dấu, viết thư gửi hiệu ảnh
      quay(k, [['b', 1120, 300, 1.35], [5.7, 1120, 300, 1.4], [6.6, 840, 400, 1.25], [9.0, 840, 450, 1.25], [10.4, 880, 540, 1.25], ['c', 880, 540, 1.3]], () => {
        banGo(k);
        anhSau(k, 1190, 250, 0.62, { rot: 0.12 });
        laThu(k, 860, 600, 0.95, [['Kính gửi Hiệu ảnh Ánh Hồng,', 6.2, 7.9], ['Cháu xin hỏi, có ai còn nhớ', 8.6, 9.4], ['ba cô gái chụp ảnh ngày', 9.5, 10.6], ['rằm tháng Sáu năm 1985…', 10.8, 12.4]]);
        vong(k, ...diem({ x: 1190, y: 250, s: 0.62, r: 0.12 }, -90, -110), 100, 44, tien(k, 4.5, 0.6, 'out'));
        shade2(k, 0.5, [{ x: 960, y: 520, r: 860, warm: 1 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < 15.7) { // kẹp vào thư một bản phô tô tấm ảnh
      soi(k, 1110, 560, 1.3, () => { phoTo(k, { scan: tien(k, k.cue('c', 0.3), 1.0, 'linear'), out: tien(k, k.cue('c', 1.2), 0.7, 'out') }); ngay(k, 0.3); });
      return;
    }
    // ra bưu điện gửi đi, không nói với ai
    const drop = tien(k, 16.3, 0.4);
    soi(k, 980, 640, 1.3, () => {
      buuDien(k);
      hopThu(k, 1100, 930, 1);
      const kx = 900, ky = 930, kh = 280;
      ch(k, kx, ky, kh, { ...TOI, view: 'side', face: 'calm', arms: drop < 1 ? tayToi(TOI, kx, ky, kh, {}, [1040, lerp(600, 555, drop)], null) : 'down' });
      if (drop < 1) { const { ctx } = k; ctx.save(); ctx.translate(1050 + drop * 10, lerp(590, 556, drop)); P(ctx, '#f2eee2', 2, () => ctx.rect(-10, -34, 70, 46)); ctx.restore(); }
      ngay(k, 0.28);
    });
  },
};

export const s14 = {
  vx: 960,
  sfx: [['thunder', 0.5, 0.3], ['drip', 4.5, 0.35], ['drip', 5.2, 0.3], ['creak', 6.3, 0.3], ['drip', 9.4, 0.3], ['knock', 14.2, 0.3]],
  draw(k) {
    const PUD = (u) => { hom(k, 1060, 892, 1.0, { puddle: u }); vung(k, 1000, 918, 250, u); };
    if (k.t < 2.7) { // mấy hôm sau, trời mưa dầm
      soi(k, 900, 560, 1.05, () => { nhaPho(k, { time: 'dusk' }); shade2(k, 0.5, [{ x: 960, y: 300, r: 1500 }], { vig: 0.55 }); muaTo(k, 0.9); });
      return;
    }
    if (k.t < k.cue('b')) { // sáng nào cũng có vũng nước nhỏ dưới chân hòm
      soi(k, 1150, 680, 1.4, () => {
        buong(k, { now: true, net: 0 });
        PUD(tien(k, 3.9, 1.6, 'out'));
        ch(k, 1350, 905, 280, { ...TOI, view: 'side', flip: true, action: 'kneel', face: 'fear', arms: 'down' });
        shade2(k, 0.42, [{ x: 1100, y: 500, r: 800 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < 8.3) { // bố trèo lên xem mái, không thấy dột
      soi(k, 1200, 430, 1.3, () => {
        buong(k, { now: true, net: 0 }); maiTrong(k);
        thang(k, 1330, 905, 1250, 170);
        const kx = 1250, ky = 560, kh = 330;
        ch(k, kx, ky, kh, { ...BO, view: 'side', flip: true, face: 'calm', arms: tayToi(BO, kx, ky, kh, { flip: true }, [1150, 200], [1180, 230]), look: 0 });
        shade2(k, 0.42, [{ x: 1150, y: 300, r: 700 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // bố lau đi; sáng hôm sau lại có
      const wipe = tien(k, 8.4, 0.6), back = tien(k, 9.3, 0.8, 'out');
      soi(k, 1150, 680, 1.4, () => {
        buong(k, { now: true, net: 0 });
        PUD(back > 0 ? back : 1 - wipe);
        const kx = 1330, ky = 905, kh = 330, rag = [1180 + Math.sin(T(k) * 9) * 30, 912];
        if (k.t < 9.2) { ch(k, kx, ky, kh, { ...BO, view: 'side', flip: true, action: 'kneel', face: 'calm', arms: tayToi(BO, kx, ky, kh, { flip: true, action: 'kneel' }, rag, [rag[0] + 20, rag[1]]) }); P(k.ctx, '#8a8a80', 2, () => k.ctx.ellipse(rag[0], rag[1] + 2, 34, 10, 0, 0, TAU)); }
        shade2(k, 0.42, [{ x: 1100, y: 500, r: 800 }], { vig: 0.55 });
      });
      if (k.t > 9.0) tag(k, 'SÁNG HÔM SAU', 9.0);
      return;
    }
    if (k.t < 12.5) { // mẹ nhìn vũng nước rất lâu
      soi(k, 1180, 640, 1.4, () => {
        buong(k, { now: true, net: 0 });
        PUD(1);
        ch(k, 1380, 905, 330, { ...ME, view: 'side', flip: true, face: 'blank', arms: 'down', tilt: 8 });
        shade2(k, 0.45, [{ x: 1100, y: 500, r: 800 }], { vig: 0.55 });
      });
      return;
    }
    // từ hôm ấy, mẹ kê cái hòm lên hai viên gạch
    const lift = (50 * tien(k, 13.3, 0.5) - 6 * tien(k, 14.0, 0.35)) / 50, br = tien(k, 13.6, 0.5, 'out'), done = k.t > 14.35;
    soi(k, 1120, 660, 1.4, () => {
      buong(k, { now: true, net: 0 });
      const { ctx } = k;
      if (done) hom(k, 1060, 892, 1.0, { bricks: true, puddle: 0.6 });
      else {
        vung(k, 1030, 898, 190, 0.6);
        for (const [bx, i] of [[-150, 0], [110, 1]]) P(ctx, '#9a4a32', 3, () => ctx.rect(1060 + bx + (1 - br) * (i ? 260 : -260), 848, 70, 44));
        hom(k, 1060, 892 - lift * 50, 1.0, {});
      }
      const kx = 1350, ky = 905, kh = 320;
      ch(k, kx, ky, kh, { ...ME, view: 'side', flip: true, action: 'kneel', face: 'blank', arms: tayToi(ME, kx, ky, kh, { flip: true, action: 'kneel' }, [1275, 780 - lift * 50], [1262, 790 - lift * 50]) });
      shade2(k, 0.45, [{ x: 1100, y: 500, r: 800 }], { vig: 0.55 });
    });
  },
};
