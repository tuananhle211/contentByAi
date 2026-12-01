// Hình mở đầu + chương 1 "Cây khế bằng tuổi bố" + chương 2 "Một gang tay" (s01–s15) — Báo Mộng | Dưới Gốc Khế.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc.
import { shade, cold, quote, tag, chapter, oil } from '/channel/nhan-gian.js';
import { nha, NHA, ro } from '/channel/nhan-gian-ke.js';
import { suong, baiMo } from '/channel/nhan-gian-babi.js';
import {
  AMBER, COLD, ONG, ONG_MO, BO, ME, TOI, CHU, ch, lie, after, black, zoom,
  sanKhe, cayKhe, vachKhe, hopSat, vongBac, phieu, gangTay, tramXa, cho, quaKhe, moNho, PAPER as PAPER_Q,
} from './chung.js';

// ---------- hàm phụ của chương ----------
const TAU = Math.PI * 2, LINE = '#2c1f17';
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
const T = (k) => k.gt ?? 0;
const R = (k, i) => k.rand(i);
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
// Tiến độ theo thời gian thật (k.at trả 1 khi xuất ảnh tĩnh, hàm này thì không).
const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - t0) / dur));

// shade() phủ tối thế giới 1920×HX (thay vì 1080) để soi() hạ máy quay xuống thấp mà mép dưới không bị sáng.
const HX = 1700;
function shade2(k, a, lights, o) { const H = k.H; k.H = HX; try { shade(k, a, lights, o); } finally { k.H = H; } }
// Máy quay riêng trong cảnh (mọi cảnh của file này đặt vx: 960): điểm thế giới (x, y) hiện ở giữa dải hình, phóng s ≥ 1.
// Khung dọc: phụ đề nằm mép dưới dải hình → nhân vật đứng (chân y ≈ 970) nên soi ở s ≈ 1,3, y ≈ 740 để chân lên trên phụ đề.
function soi(k, x, y, s, fn) {
  const m = 540 / s, n = 450 / s;
  y = Math.max(m, Math.min(HX - m, y)); x = Math.max(n, Math.min(1920 - n, x));
  k.group({ x: 960, y: 540, s }, () => k.group({ x: -x, y: -y }, fn));
}
// Mốc máy quay: [[mốc (giây | cue | [cue, lệch]), x, y, s], …] → [x, y, s] nội suy mượt.
function cam(k, keys) {
  const ts = keys.map((q) => (Array.isArray(q[0]) ? k.cue(q[0][0], q[0][1]) : k.cue(q[0])));
  let i = 0; while (i < keys.length - 1 && k.t >= ts[i + 1]) i++;
  const a = keys[i], b = keys[i + 1];
  if (!b || k.t <= ts[i]) return a.slice(1);
  const u = k.ease.inOut(cl((k.t - ts[i]) / (ts[i + 1] - ts[i])));
  return [1, 2, 3].map((j) => lerp(a[j], b[j], u));
}

const DAY = { x: 960, y: 300, r: 1700 };
const ngoai = (k, a = 0.18) => shade2(k, a, [DAY], { vig: 0.45 });
const LAMP = { x: NHA.lamp.x, y: NHA.lamp.y, r: 640, warm: 1, flicker: 1 };

// Bát cơm để phần người mất: cơm vun, quả trứng, đôi đũa cắm thẳng. Đáy bát tại (x, y).
function comPhan(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y - 14 * s); ctx.scale(s, s);
  for (const d of [-9, 9]) { ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(d, -60); ctx.lineTo(d * 1.3, -160); ctx.stroke(); ctx.strokeStyle = '#c9a46a'; ctx.lineWidth = 4.5; ctx.stroke(); }
  P(ctx, '#f2ecdc', 3, () => { ctx.moveTo(-46, -30); ctx.bezierCurveTo(-42, -82, 42, -82, 46, -30); ctx.closePath(); });
  P(ctx, '#f4e8cc', 2.5, () => ctx.ellipse(0, -84, 15, 19, 0, 0, TAU));
  P(ctx, '#e9e4d8', 3, () => { ctx.moveTo(-52, -30); ctx.quadraticCurveTo(-48, 6, 0, 8); ctx.quadraticCurveTo(48, 6, 52, -30); ctx.closePath(); });
  ctx.fillStyle = '#3f5f8a'; ctx.fillRect(-46, -20, 92, 6);
  P(ctx, '#d9d2c2', 3, () => ctx.rect(-18, 6, 36, 8));
  ctx.restore();
}
// Gian giữa ban đêm: bàn thờ ông (ảnh, hương, bát cơm để phần), đèn dầu. o.years ('' = không ghi năm), o.hop (hộp sắt trên bàn thờ).
function demNha(k, o = {}, fn) {
  nha(k, { time: 'night', incense: true, years: o.years ?? '1925 – 2003', chong: o.chong ?? true });
  if (o.com !== false) comPhan(k, 846, 560, 0.6);
  if (o.hop) hopSat(k, 812, 560, 0.27, { dk: 0.1 });
  if (o.lamp !== false) oil(k, NHA.lamp.x, 556, 0.9);
  if (fn) fn();
  shade2(k, o.a ?? 0.78, o.lights ?? [LAMP], { vig: 0.55 });
}
function ngayNha(k, o = {}, fn) {
  nha(k, { time: 'day', incense: true, years: '1925 – 2003', ...o });
  if (o.com) comPhan(k, 846, 560, 0.6);
  if (fn) fn();
  shade2(k, 0.3, [{ x: 330, y: 520, r: 900 }, { x: 960, y: 420, r: 1000 }], { vig: 0.5 });
}
// Cận mặt (như mat() tập 142).
function mat(k, Pr, o = {}) {
  black(k, o.bg ?? '#141019');
  zoom(k, 960, 430, o.z ?? 2.3, () => { const info = ch(k, 960, 860, o.h ?? 560, { ...Pr, view: o.view ?? 'front', flip: o.flip, arms: o.arms ?? 'chest', face: o.face ?? 'calm', tears: o.tears ?? 0, talk: o.talk ?? 0, look: o.look ?? 0 }); if (o.fn) o.fn(info); });
  shade(k, o.a ?? 0.45, o.lights ?? [{ x: 960, y: 450, r: 740, warm: o.warm ?? 1 }], { vig: 0.6 });
}

// Tay búp bê với tới điểm thế giới (nhìn nghiêng): near = tay gần (phải), far = tay xa (trái) → o.arms cho ch().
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
// Thuổng: mũi lưỡi tại (x, y), cán chếch lên về phía sau theo góc a (so với phương ngang), dài L. dir = 1: người đứng bên trái.
function thuong(k, x, y, a, L, dir = 1) {
  const { ctx } = k, w = L * 0.05; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(-Math.sin(a), -Math.cos(a) * dir));
  P(ctx, '#8a6a42', 3, () => ctx.roundRect(L * 0.3, -w / 2, L * 0.7, w, w / 2));
  P(ctx, '#4a4a4c', 3, () => { ctx.moveTo(L * 0.23, -w * 0.95); ctx.lineTo(L * 0.34, -w * 0.62); ctx.lineTo(L * 0.34, w * 0.62); ctx.lineTo(L * 0.23, w * 0.95); ctx.closePath(); });
  P(ctx, '#7a7c80', 3, () => { ctx.moveTo(0, -w * 0.8); ctx.quadraticCurveTo(-L * 0.025, 0, 0, w * 0.8); ctx.lineTo(L * 0.24, w * 1.35); ctx.lineTo(L * 0.24, -w * 1.35); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L * 0.02, -w * 0.4); ctx.lineTo(L * 0.22, -w * 0.8); ctx.stroke();
  ctx.restore();
}
// Tia "keng" quanh điểm va (x, y), u 0..1 tắt dần.
function keng(k, x, y, u, s = 1) {
  if (u <= 0 || u >= 1) return;
  const { ctx } = k; ctx.save(); ctx.strokeStyle = `rgba(250,236,200,${0.9 * (1 - u)})`; ctx.lineWidth = 4 * s; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.3, r0 = (14 + u * 40) * s, r1 = (34 + u * 70) * s; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); }
  ctx.restore();
}
// Người đào bằng thuổng (nhìn nghiêng quay phải). Mũi thuổng chạm đất ở (o.tx, o.ty); o.hit: giây lưỡi thuổng bổ xuống (nhịp 1,3 giây).
function nguoiDao(k, x, y, h, Pr, o = {}) {
  const per = 1.3, hit = o.hit ?? 0;
  const u = ((((k.t - hit) / per + 0.5) % 1) + 1) % 1, lift = o.stop ? 0 : Math.max(0, Math.sin(u * TAU));
  const tx = o.tx ?? x + h * 0.46, ty = (o.ty ?? y + 4) - lift * h * 0.15;
  const a = 1.02 - lift * 0.28, L = h * 0.8, ux = -Math.cos(a), uy = -Math.sin(a);
  const hi = [tx + ux * L * 0.92, ty + uy * L * 0.92], lo = [tx + ux * L * 0.6, ty + uy * L * 0.6];
  const lean = 8 + lift * 6;
  const arms = tayToi(Pr, x, y, h, { lean }, lo, hi);
  ch(k, x, y, h, { ...Pr, view: 'side', lean, face: o.face ?? 'calm', arms, talk: o.talk ?? 0 });
  thuong(k, tx, ty, a, L, 1);
  if (lift > 0.15) P(k.ctx, '#5a3e28', 2, () => ctx2(k.ctx, tx, ty, a));
  P(k.ctx, Pr.skin, 2.5, () => k.ctx.arc(lo[0], lo[1], h * 0.042, 0, TAU));
  if (o.spark) keng(k, tx, ty, (k.t - o.hit) / 0.5, h / 330);
}
function ctx2(ctx, tx, ty, a) { const bx = tx - Math.cos(a) * 30, by = ty - Math.sin(a) * 30; ctx.ellipse(bx, by, 24, 12, -a, 0, TAU); }
// Con dao: cán tại (x, y), lưỡi hướng góc a.
function dao(k, x, y, a, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
  P(ctx, '#6a4a2a', 2.5, () => ctx.roundRect(-34, -8, 42, 16, 6));
  P(ctx, '#9aa0a6', 2.5, () => { ctx.moveTo(8, -9); ctx.lineTo(74, -7); ctx.quadraticCurveTo(88, 0, 74, 9); ctx.lineTo(8, 7); ctx.closePath(); });
  ctx.restore();
}
// Sổ đỏ (giấy chứng nhận quyền sử dụng đất, bìa hồng đỏ). Tâm (x, y).
function soDo(k, x, y, s = 1, a = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
  P(ctx, '#c4545a', 3, () => ctx.roundRect(-58, -80, 116, 160, 6));
  P(ctx, '#e2b864', 2, () => ctx.arc(0, -32, 22, 0, TAU)); P(ctx, '#c4545a', 0, () => { for (let i = 0; i < 5; i++) { const q = -Math.PI / 2 + (i * 4 * Math.PI) / 5; i ? ctx.lineTo(Math.cos(q) * 12, -32 + Math.sin(q) * 12) : ctx.moveTo(Math.cos(q) * 12, -32 + Math.sin(q) * 12); } ctx.closePath(); });
  ctx.fillStyle = '#f0d890'; ctx.fillRect(-42, 8, 84, 7); ctx.fillRect(-34, 24, 68, 5); ctx.fillRect(-38, 36, 76, 5);
  ctx.restore();
}
// Bàn tay trái thật của ông (da ấm, ngón trỏ cụt một đốt) — cùng dáng gangTay trong chung.js. Tâm lòng bàn tay (x, y).
function tayAm(k, x, y, s = 1, o = {}) {
  const { ctx } = k, sk = o.skin ?? '#c49a76', ln = '#4a3020';
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.r ?? 0); ctx.scale(s, s);
  P(ctx, o.sleeve ?? '#5a4a3a', 3, () => ctx.roundRect(-74, 96, 148, 520, 34));
  const g = (ang, len, w) => { ctx.save(); ctx.translate(0, -20); ctx.rotate(ang); P(ctx, sk, 3, () => ctx.roundRect(-w / 2, -len, w, len + 30, w / 2), ln); ctx.strokeStyle = 'rgba(74,48,32,0.5)'; ctx.lineWidth = 2; for (const f of [0.45, 0.72]) { if (len * f < len - 10) { ctx.beginPath(); ctx.moveTo(-w * 0.3, -len * f); ctx.lineTo(w * 0.3, -len * f); ctx.stroke(); } } ctx.restore(); };
  ctx.save(); ctx.translate(-40, 40); ctx.rotate(-1.05); P(ctx, sk, 3, () => ctx.roundRect(-17, -170, 34, 190, 17), ln); ctx.restore();
  g(-0.38, 150, 30); g(-0.12, 250, 30); g(0.14, 235, 29); g(0.42, 190, 26);
  P(ctx, sk, 3, () => ctx.roundRect(-62, -40, 124, 150, 50), ln);
  // mỏm cụt: da nhăn, sẹo nhạt
  ctx.save(); ctx.translate(0, -20); ctx.rotate(-0.38); P(ctx, '#b0866a', 2, () => ctx.ellipse(0, -148, 12, 6, 0, 0, TAU), ln); ctx.restore();
  ctx.restore();
}
// Tờ lịch bóc treo tường: "THÁNG TÁM · 8 · LẬP THU". Tâm (x, y).
function lich(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -330); ctx.lineTo(-90, -250); ctx.moveTo(0, -330); ctx.lineTo(90, -250); ctx.stroke(); P(ctx, '#6a4a2a', 2, () => ctx.arc(0, -332, 7, 0, TAU));
  P(ctx, '#8a3a2a', 3, () => ctx.rect(-180, -255, 360, 80));
  for (let i = 0; i < 4; i++) P(ctx, i ? '#e8e0cc' : '#f4eee2', 2, () => ctx.rect(-158 + i * 3, -178 + i * 4, 316, 400));
  ctx.save(); ctx.textAlign = 'center';
  ctx.fillStyle = '#2a2a2a'; ctx.font = '800 38px "Be Vietnam Pro"'; ctx.fillText('THÁNG TÁM', 0, -120);
  ctx.fillStyle = '#b8302a'; ctx.font = '800 230px "Be Vietnam Pro"'; ctx.fillText('8', 0, 100);
  ctx.fillStyle = '#b8302a'; ctx.font = '700 34px "Be Vietnam Pro"'; ctx.fillText('LẬP THU', 0, 175);
  ctx.restore();
  ctx.restore();
}
// Bức tường gian nhà nhìn gần (vôi vàng, vệt ố).
function tuong(k, c = '#c4b08a') {
  const { ctx, W, H } = k; ctx.fillStyle = c; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.save(); ctx.globalAlpha = 0.1; for (let i = 0; i < 14; i++) { ctx.fillStyle = '#5a4a2a'; ctx.beginPath(); ctx.ellipse(R(k, i + 1500) * W, R(k, i + 1501) * H, 160, 70, 0.2, 0, TAU); ctx.fill(); } ctx.restore();
}
// Gạch sân nhìn gần (toàn khung).
function gachGan(k, dk = 0) {
  const { ctx, W, H } = k; ctx.fillStyle = dk ? '#6e5240' : '#9a7458'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.strokeStyle = dk ? '#55402f' : '#7a5840'; ctx.lineWidth = 4;
  for (let r = 0, y = -80; y < H + 200; y += 74, r++) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); for (let x = -300 + (r % 2) * 80; x < W + 300; x += 160) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 74); ctx.stroke(); } }
  ctx.save(); ctx.globalAlpha = 0.14; for (let i = 0; i < 12; i++) { ctx.fillStyle = '#3a2818'; ctx.beginPath(); ctx.ellipse(R(k, i + 1520) * W, R(k, i + 1521) * H, 90, 30, 0, 0, TAU); ctx.fill(); } ctx.restore();
}
// Cận miệng hố dưới gốc khế (toàn khung, nhìn chếch từ trên; thân khế ở góc trên phải).
// o.box 0..1 hộp hiện · o.reveal 0..1 đất đã gạt khỏi hộp (0 = chỉ lộ một góc nắp) · o.root (rễ con chắn ngang) · o.cut 0..1 rễ con bị chặt đứt.
const HO = { x: 960, y: 640 };
function hoGan(k, o = {}) {
  const { ctx } = k, cx = HO.x, cy = HO.y;
  gachGan(k);
  // thân khế + rễ lớn bò vào hố
  P(ctx, '#5e4430', 4, () => { ctx.moveTo(1160, -300); ctx.lineTo(1170, 110); ctx.quadraticCurveTo(1140, 230, 1050, 300); ctx.lineTo(1520, 300); ctx.quadraticCurveTo(1430, 220, 1420, 110); ctx.lineTo(1430, -300); ctx.closePath(); });
  ctx.strokeStyle = '#4a3424'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(1200 + i * 46, -300); ctx.quadraticCurveTo(1190 + i * 48, 100, 1180 + i * 60, 280); ctx.stroke(); }
  // đất đào vun quanh miệng hố
  P(ctx, '#6e4e34', 3, () => ctx.ellipse(cx, cy, 480, 300, 0, 0, TAU));
  for (let i = 0; i < 28; i++) { const a = R(k, i + 1300) * TAU, rr = 0.86 + R(k, i + 1301) * 0.16; P(ctx, i % 2 ? '#7a5a3e' : '#5a3e2a', 0, () => ctx.ellipse(cx + Math.cos(a) * 470 * rr, cy + Math.sin(a) * 290 * rr, 26 + R(k, i + 1302) * 30, 14 + R(k, i + 1303) * 12, a, 0, TAU)); }
  // lòng hố
  const g = ctx.createRadialGradient(cx, cy + 80, 40, cx, cy, 440); g.addColorStop(0, '#120a05'); g.addColorStop(1, '#36251a');
  P(ctx, g, 3, () => ctx.ellipse(cx, cy, 410, 240, 0, 0, TAU));
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, 410, 240, 0, 0, TAU); ctx.clip();
  ctx.strokeStyle = 'rgba(20,12,6,0.45)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(cx, cy + 20 + i * 26, 400 - i * 30, 200 - i * 22, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
  // rễ lớn chui xuống hố
  for (const [x0, y0, x1, y1, x2, y2, w] of [[1080, 290, 1000, 420, 880, 640, 30], [1380, 300, 1330, 520, 1180, 760, 26], [1220, 300, 1150, 430, 1260, 900, 18]]) { P(ctx, null, w + 6, () => { ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x1, y1, x2, y2); }, '#2a1c12'); P(ctx, null, w, () => { ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x1, y1, x2, y2); }, '#5a3e2a'); }
  // hộp sắt trong hố
  if ((o.box ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= o.box; hopSat(k, cx, cy + 170, 1.2, { roots: o.roots ?? 1, open: o.open ?? 0 }); ctx.restore(); }
  // đất còn phủ (chừa chỗ đã gạt)
  const rv = o.reveal ?? 1;
  if (rv < 1) {
    ctx.beginPath(); ctx.rect(cx - 430, cy - 260, 860, 520); ctx.ellipse(cx - 130, cy - 30, 70 + 360 * rv, 34 + 170 * rv, 0, 0, TAU);
    ctx.fillStyle = '#241810'; ctx.fill('evenodd');
    for (let i = 0; i < 18; i++) { const xx = cx - 380 + R(k, i + 1340) * 760, yy = cy - 200 + R(k, i + 1341) * 420; const dx = (xx - (cx - 130)) / (70 + 360 * rv), dy = (yy - (cy - 30)) / (34 + 170 * rv); if (dx * dx + dy * dy > 1.2) P(ctx, '#33241a', 0, () => ctx.ellipse(xx, yy, 18 + R(k, i + 1342) * 20, 9, 0, 0, TAU)); }
  }
  // rễ con chắn ngang
  if (o.root) {
    const c = o.cut ?? 0, gap = 26 * c;
    for (const [s0, s1] of [[cx - 380, cx - gap], [cx + gap, cx + 380]]) {
      const droop = c * 24, left = s0 < cx;
      const f = () => { ctx.moveTo(s0, cy - 30 + (left ? 0 : droop)); ctx.quadraticCurveTo((s0 + s1) / 2, cy - 60, s1, cy - 30 + (left ? droop : 0)); };
      P(ctx, null, 26, f, '#2a1c12'); P(ctx, null, 20, f, '#6a4a32');
    }
    if (c > 0) for (const sx of [cx - gap, cx + gap]) P(ctx, '#d8c49a', 2, () => ctx.ellipse(sx, cy - 30 + c * 24, 6, 10, 0, 0, TAU));
  }
  ctx.restore();
}
// Gói vải điều bạc màu: tâm (x, y). open 0 = gói kín, 1 = trải phẳng.
function vaiDieu(k, x, y, s = 1, open = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (open < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - open;
    P(ctx, '#9a4a40', 3, () => ctx.ellipse(0, 0, 190, 110, 0, 0, TAU));
    ctx.strokeStyle = '#6e2e28'; ctx.lineWidth = 4; for (const [a, b, c, d] of [[-150, -40, 0, 20], [150, -50, 10, 16], [-60, 90, 0, 20], [70, 85, 6, 18]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, (b + d) / 2 - 20, c, d); ctx.stroke(); }
    P(ctx, '#b0605a', 2, () => ctx.ellipse(-20, -40, 60, 20, -0.2, 0, TAU));
    ctx.restore();
  }
  if (open > 0) {
    ctx.save(); ctx.globalAlpha *= open;
    const r = 170 + 230 * open, pts = [];
    for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.25, rr = r * (0.78 + R(k, i + 1610) * 0.32); pts.push([Math.cos(a) * rr, Math.sin(a) * rr * 0.6]); }
    P(ctx, '#9a4a40', 3, () => { const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const m0 = mid(pts[8], pts[0]); ctx.moveTo(...m0); for (let i = 0; i < 9; i++) { const m = mid(pts[i], pts[(i + 1) % 9]); ctx.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); } ctx.closePath(); });
    ctx.fillStyle = 'rgba(230,200,180,0.16)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse((R(k, i + 1600) - 0.5) * r, (R(k, i + 1601) - 0.5) * r * 0.6, 90, 18, 0.4, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(90,30,26,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.1); ctx.lineTo(r * 0.5, r * 0.2); ctx.moveTo(-r * 0.1, -r * 0.45); ctx.lineTo(r * 0.05, r * 0.42); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// Tờ giấy gấp tư, ố vàng. Tâm (x, y).
function giayGap(k, x, y, s = 1, r = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  P(ctx, 'rgba(0,0,0,0.35)', 0, () => ctx.rect(-96, -66, 200, 146));
  P(ctx, '#d8cca8', 3, () => { ctx.moveTo(-100, -74); ctx.lineTo(100, -74); ctx.lineTo(100, 70); for (let xx = 100; xx > -100; xx -= 20) ctx.lineTo(xx - 10, 70 + (xx % 40 ? 5 : -3)); ctx.lineTo(-100, 70); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(120,96,60,0.6)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, -74); ctx.lineTo(0, 70); ctx.moveTo(-100, -2); ctx.lineTo(100, -2); ctx.stroke();
  ctx.strokeStyle = 'rgba(36,48,84,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-84, -50 + i * 16); ctx.lineTo(-20 - i * 8, -52 + i * 16); ctx.stroke(); }
  ctx.fillStyle = 'rgba(120,80,40,0.2)'; ctx.beginPath(); ctx.ellipse(50, 30, 40, 26, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// Lát cắt lòng đất dưới một gốc cây, hũ vàng chôn sâu (chuyện kể dân gian "báo mộng chỉ chỗ chôn vàng").
function huVang(k) {
  const { ctx, W, H } = k, gy = 430;
  const g = ctx.createLinearGradient(0, -300, 0, gy); g.addColorStop(0, '#0c1020'); g.addColorStop(1, '#2a2a34'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, gy + 300);
  const layers = ['#4a3424', '#3e2c1e', '#4a3222', '#36261a', '#2e2016'];
  layers.forEach((c, i) => P(ctx, c, 0, () => { const y0 = gy + i * 130; ctx.moveTo(-300, y0); for (let x = -300; x <= W + 300; x += 120) ctx.lineTo(x, y0 + Math.sin(x * 0.006 + i) * 14); ctx.lineTo(W + 300, H + 300); ctx.lineTo(-300, H + 300); ctx.closePath(); }));
  for (let i = 0; i < 24; i++) P(ctx, '#5a4634', 2, () => ctx.ellipse(R(k, i + 1700) * W, gy + 60 + R(k, i + 1701) * 600, 16 + R(k, i + 1702) * 22, 10 + R(k, i + 1703) * 8, R(k, i) * 3, 0, TAU), '#2a1c12');
  cayKhe(k, 960, gy + 6, 0.55, { fruit: false, dk: 0.45, sway: 0.5 });
  for (const [x1, y1, x2, y2, w] of [[820, 560, 700, 760, 14], [1100, 600, 1220, 820, 14], [930, 640, 880, 860, 10], [1010, 560, 1080, 700, 9], [860, 520, 760, 600, 8]]) P(ctx, null, w, () => { ctx.moveTo(960, gy + 10); ctx.quadraticCurveTo(x1, y1, x2, y2); }, '#5a3e2a');
  // hũ sành + vàng
  const jx = 960, jy = 900;
  const gl = ctx.createRadialGradient(jx, jy - 60, 0, jx, jy - 60, 260); gl.addColorStop(0, 'rgba(255,200,90,0.45)'); gl.addColorStop(1, 'rgba(255,190,80,0)'); ctx.fillStyle = gl; ctx.fillRect(jx - 300, jy - 330, 600, 600);
  P(ctx, '#6a4a30', 3.5, () => { ctx.moveTo(jx - 60, jy); ctx.bezierCurveTo(jx - 150, jy - 30, jx - 150, jy - 150, jx - 70, jy - 170); ctx.lineTo(jx + 70, jy - 170); ctx.bezierCurveTo(jx + 150, jy - 150, jx + 150, jy - 30, jx + 60, jy); ctx.closePath(); });
  P(ctx, '#4a3220', 3, () => ctx.ellipse(jx, jy - 172, 74, 16, 0, 0, TAU));
  for (let i = 0; i < 9; i++) P(ctx, '#e8b84a', 2, () => ctx.ellipse(jx - 50 + (i % 5) * 26, jy - 178 - Math.floor(i / 5) * 12 - (i % 2) * 4, 16, 6, 0, 0, TAU), '#8a6020');
}
// Bóng áo blu trắng mờ (trong mơ): chỉ từ ngực trở xuống, không có mặt. Chân tại (x, y). a ≤ 0.4.
function aoBlu(k, x, y, h, a) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save();
  ctx.beginPath(); ctx.rect(x - h, y - h * 0.42, h * 2, h); ctx.clip();
  ctx.shadowColor = 'rgba(190,210,235,0.9)'; ctx.shadowBlur = 34;
  ch(k, x, y, h, { ...ONG_MO, view: 'front', arms: 'down', face: 'blank', alpha: Math.min(0.4, a), shadow: false, vw: 0 });
  ctx.restore();
}
// Giọt mồ hôi trên trán: đầu tại (x, y), bán kính đầu r.
function moHoi(k, x, y, r) {
  const { ctx } = k, t = T(k);
  for (const [dx, dy, i] of [[-0.75, -0.35, 0], [0.8, -0.2, 1], [0.55, -0.6, 2]]) {
    const yy = y + dy * r + ((t * 0.5 + i * 0.3) % 1) * r * 0.25;
    P(ctx, 'rgba(200,225,240,0.85)', 2, () => { ctx.moveTo(x + dx * r, yy - r * 0.16); ctx.quadraticCurveTo(x + dx * r + r * 0.09, yy, x + dx * r, yy + r * 0.06); ctx.quadraticCurveTo(x + dx * r - r * 0.09, yy, x + dx * r, yy - r * 0.16); }, '#5a7a9a');
  }
}
// Ánh mắt sáng lên: lấp lánh nhỏ cạnh hai mắt. head = [x, y] tâm đầu, r bán kính đầu.
function lanh(k, head, r, p = 1) {
  if (p <= 0) return;
  const { ctx } = k, t = T(k);
  for (const sg of [-1, 1]) {
    const x = head[0] + sg * r * 0.36 + r * 0.07, y = head[1] + r * 0.05, z = r * 0.09 * p * (0.8 + 0.2 * Math.sin(t * 6 + sg));
    P(ctx, `rgba(255,246,220,${0.95 * p})`, 0, () => { ctx.moveTo(x, y - z * 1.8); ctx.lineTo(x + z * 0.35, y - z * 0.35); ctx.lineTo(x + z * 1.8, y); ctx.lineTo(x + z * 0.35, y + z * 0.35); ctx.lineTo(x, y + z * 1.8); ctx.lineTo(x - z * 0.35, y + z * 0.35); ctx.lineTo(x - z * 1.8, y); ctx.lineTo(x - z * 0.35, y - z * 0.35); ctx.closePath(); });
  }
}
// Ba nén hương trên tay (que đỏ, đầu cháy, khói). Gốc nắm tại (x, y), nghiêng a.
function huongTay(k, x, y, a = -0.3, s = 1) {
  const { ctx } = k, t = T(k); ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  for (let i = -1; i <= 1; i++) { ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(i * 6 * s, 10 * s); ctx.lineTo(i * 10 * s, -150 * s); ctx.stroke(); P(ctx, '#ff9a3c', 0, () => ctx.arc(i * 10 * s, -150 * s, 4 * s, 0, TAU)); }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(220,214,200,0.3)'; ctx.lineWidth = 3; const tx = x + Math.sin(a) * 150 * s, ty = y - Math.cos(a) * 150 * s;
  ctx.beginPath(); for (let j = 0; j < 12; j++) { const yy = ty - j * 16, xx = tx + Math.sin(t * 1.3 + j * 0.7) * j * 1.6; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore();
}

// Bàn tay trái ông úp (nhìn nghiêng, ngón hướng phải, ngón trỏ cụt ở trên); cổ tay tại (x, y), ống tay áo kéo sang trái.
function tayUp(k, x, y, s = 1, o = {}) {
  const { ctx } = k, sk = o.skin ?? ONG.skin, ln = '#4a3020';
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.r ?? 0.04); ctx.scale(s, s);
  P(ctx, o.sleeve ?? ONG.top, 3, () => ctx.roundRect(-600, -42, 560, 88, 38));
  P(ctx, sk, 3, () => ctx.roundRect(-60, -30, 150, 62, 28), ln);
  for (const [dy, len, w] of [[14, 150, 24], [-2, 170, 26], [-17, 86, 24]]) P(ctx, sk, 2.5, () => ctx.roundRect(70, dy - w / 2, len, w, w / 2), ln);
  P(ctx, '#b0866a', 2, () => ctx.ellipse(152, -17, 7, 10, 0, 0, TAU), ln);
  P(ctx, sk, 2.5, () => ctx.ellipse(40, 28, 46, 14, 0.3, 0, TAU), ln);
  ctx.restore();
}
// Cận đo chiều cao: thân khế (vachKhe, vạch mới trên cùng hàng phải), nửa trên đầu tôi, gang tay ông úp lên đỉnh đầu,
// tay kia cầm dao khắc. o.put 0..1 (tay úp xuống), o.knife (hiện dao), o.mark 0..1 (vạch đang khắc).
function doDau(k, o = {}) {
  const { ctx } = k, put = o.put ?? 1, nm = o.mark ?? 0;
  vachKhe(k, { newMark: nm, hi8: 0 });
  ch(k, 1070, 1310, 700, { ...TOI, face: 'calm', look: -0.3, shadow: false });
  tayUp(k, lerp(640, 990, put), lerp(520, 646, put), 1.0);
  if (o.knife) {
    const tx = 1030 + 80 * nm + (nm > 0 && nm < 1 ? Math.sin(T(k) * 13) * 4 : 0), hx = tx - 125, hy = 598;
    P(ctx, null, 84, () => { ctx.moveTo(hx - 420, hy - 330); ctx.lineTo(hx - 10, hy - 6); }, '#2a2018'); P(ctx, null, 76, () => { ctx.moveTo(hx - 420, hy - 330); ctx.lineTo(hx - 10, hy - 6); }, ONG.top);
    dao(k, hx, hy, 0.17, 1.35);
    P(ctx, ONG.skin, 3, () => ctx.arc(hx, hy, 34, 0, TAU));
  }
}

// ---------- vị trí dùng chung ----------
const BO_DAO = { x: 930, y: 968, h: 335 };   // bố đứng đào, mũi thuổng ở miệng hố (x ≈ 1085)
const HOP_SAN = { x: 1000, y: 1004, s: 0.42 }; // hộp sắt đã nhấc lên, đặt cạnh hố


// ===================== MỞ ĐẦU (sửa 26/11 theo skill hook-20-giay) =====================
// Chữ to trong dải hình (toạ độ thế giới, vẽ ngoài soi): hiện rõ ngay, viền đen.
const bigText = (k, txt, y, color, p = 1) => k.text(txt, 960, y, { size: 118, font: 'title', color, maxWidth: 760, outline: '#000', outlineWidth: 12, fx: 'fade', p });
// Mốc "chạm" (lưỡi thuổng chạm hộp): 1,35 giây trước khi hết lời cảnh s01.
const cham = (k) => k.cue('end', -1.35); // = chữ "chạm" trong timing.json
export const s01 = {
  sfx: [['wind', 0, 0.25], ['heartbeat', 'b', 0.3], ['heartbeat', 'd', 0.35], ['stinger', 'q', 0.4], ['scratch', 'e', 0.3], ['click', ['end', -1.35], 0.45], ['stinger', ['end', -1.3], 0.35]],
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { // KHUNG 0: hộp sắt han gỉ trong rễ khế, chữ niềm tin hiện ngay; giây 3: "ĐÊM THỨ 49"
      const s = lerp(1.05, 1.28, tien(k, 0, 4.5, 'linear'));
      soi(k, 960, 640, s, () => hoGan(k, { box: 1, reveal: 0.85 }));
      shade(k, 0.34, [{ x: 960, y: 560, r: 900, warm: 1 }], { vig: 0.55 });
      quote(k, 'Người chết về báo mộng, là vì còn điều chưa nói kịp.', -1, { color: AMBER, size: 58 });
      if (k.t > 2.8) bigText(k, 'ĐÊM THỨ 49', 300, COLD, tien(k, 2.8, 0.35, 'out'));
      return;
    }
    if (k.t < k.cue('c')) { // bố ngủ trên chõng cạnh bàn thờ, đêm thứ 49 — đẩy chậm vào
      const [x, y, s] = cam(k, [['b', 800, 780, 1.12], ['c', 780, 820, 1.4]]);
      soi(k, x, y, s, () => demNha(k, { years: '', chong: true }, () => lie(k, 960, 895, 320, { ...BO, face: 'sleep' })));
      bigText(k, 'ĐÊM THỨ 49', 300, COLD);
      return;
    }
    if (k.t < k.cue('d')) { // cú bẻ: không dặn chia đất, không dặn giỗ chạp — bàn thờ, bát cơm để phần
      const [x, y, s] = cam(k, [['c', 930, 470, 1.7], ['d', 930, 520, 2.1]]);
      soi(k, x, y, s, () => demNha(k, { years: '' }));
      quote(k, 'Không dặn chia đất. Không dặn giỗ chạp.', 'c', { color: PAPER_Q, size: 58 });
      return;
    }
    if (k.t < k.cue('e')) { // trong bóng tối: bàn tay cụt một đốt xoè một gang
      black(k, '#05060a');
      const a = tien(k, k.cue('d'), 1.1, 'out'), f = Math.sin(T(k) * 1.2) * 8, { ctx } = k;
      const g = ctx.createRadialGradient(960, 520, 40, 960, 520, 560); g.addColorStop(0, 'rgba(120,140,170,0.22)'); g.addColorStop(1, 'rgba(120,140,170,0)'); ctx.fillStyle = g; ctx.fillRect(300, -100, 1320, 1280);
      gangTay(k, 960, 600 + f + (1 - a) * 90, 1.25, a);
      cold(k, 0.5);
      quote(k, 'Dưới gốc khế. Sâu một gang tay.', 'q', { color: COLD, size: 62 });
      return;
    }
    if (k.t < cham(k) + 0.15) { // sáng sớm, bố đào sát gốc khế — bổ thuổng, chạm hộp
      soi(k, 1050, 740, 1.3, () => {
        sanKhe(k, { time: 'dawn', hole: 0.35 + 0.55 * cl((k.t - k.cue('e')) / Math.max(0.5, cham(k) - k.cue('e'))) });
        nguoiDao(k, BO_DAO.x, BO_DAO.y, BO_DAO.h, BO, { hit: cham(k), spark: true });
        shade2(k, 0.3, [{ x: 1500, y: 260, r: 1500 }, { x: 1000, y: 760, r: 700 }], { vig: 0.5 });
      });
      return;
    }
    // cận hộp sắt trong rễ, vừa lộ dưới lưỡi thuổng
    const [x, y, s] = cam(k, [[['end', -1.2], 960, 600, 1.1], ['end', 960, 640, 1.3]]);
    soi(k, x, y, s, () => hoGan(k, { box: 1, reveal: 0.85 }));
    shade(k, 0.32, [{ x: 960, y: 560, r: 900, warm: 1 }], { vig: 0.55 });
    quote(k, 'Một cái hộp sắt.', k.cue('end', -1.15), { color: AMBER, size: 62 });
  },
};

export const s02 = {
  sfx: [['chime', ['a', 0.3], 0.3], ['owl', ['b', 0.6], 0.2], ['heartbeat', 'c', 0.35]],
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { // cận vòng bạc đen xỉn trên vải điều (CHƯA lộ chữ), chuông rung khẽ
      black(k, '#1c120c');
      const [x, y, s] = cam(k, [['a', 960, 560, 1.0], ['b', 960, 560, 1.2]]);
      soi(k, x, y, s, () => { vaiDieu(k, 960, 600, 1.35, 1); vongBac(k, 960, 560, 240, { tarnish: 0.95, ring: Math.max(0, 1 - (k.t - k.cue('a')) / 2.5) }); });
      shade(k, 0.5, [{ x: 960, y: 560, r: 620, warm: 1 }], { vig: 0.6 });
      quote(k, 'Một cái tên cả nhà tôi chưa ai từng nghe.', k.cue('a', 3), { color: AMBER, size: 56 });
      return;
    }
    if (k.t < k.cue('c')) { // hé trước: ngôi mộ nhỏ không tên lúc trời chưa sáng, ba nén hương đang cháy, sương
      soi(k, 960, 700, lerp(1.25, 1.45, tien(k, k.cue('b'), 4, 'linear')), () => {
        baiMo(k, { time: 'night', moon: false });
        moNho(k, 960, 900, 1.25, { huong: 3, burn: 0.45, dk: 0.3 });
        suong(k, 0.5, 820, 260);
        shade2(k, 0.8, [{ x: 960, y: 760, r: 420, warm: 1, flicker: 1 }], { vig: 0.6 });
      });
      quote(k, 'Mười ngày sau.', 'b', { color: COLD, size: 60 });
      return;
    }
    // cận mặt bố trong bóng tối
    mat(k, BO, { face: 'blank', z: lerp(2.2, 2.5, tien(k, k.cue('c'), 5.5, 'linear')), a: 0.74, lights: [{ x: 880, y: 430, r: 520, warm: 1 }], bg: '#0c0a0e' });
    quote(k, 'Người ấy, ở gần chúng tôi hơn ai hết.', k.cue('c', 0.4), { color: AMBER, size: 56 });
  },
};

// ===================== CHƯƠNG 1 =====================
export const s04 = {
  sfx: [['wind', 'a', 0.15]],
  vx: 960,
  draw(k) {
    if (k.t < k.cue('a', 5.4)) { // nhà ngói ba gian, sân gạch, cây khế — lia từ nhà sang cây
      soi(k, lerp(760, 1200, tien(k, k.cue('a'), 5.2)), 540, 1.0, () => { sanKhe(k, { time: 'day' }); ngoai(k); });
      if (k.t < k.cue('a', 3)) chapter(k, 1, 'Cây Khế Bằng Tuổi Bố'); tag(k, 'VÂN KHÊ · 2003', 'a');
      return;
    }
    if (k.t < k.cue('b')) { // năm 2003, tôi mười hai tuổi, đi học về
      const p = cl((k.t - k.cue('a', 5.4)) / 3.5), x = lerp(1560, 1090, p);
      soi(k, x, 740, 1.3, () => { sanKhe(k, { time: 'day' }); ch(k, x, 980, 262, { ...TOI, view: 'side', flip: true, action: p < 1 ? 'walk' : 'stand', face: 'calm' }); ngoai(k); });
      tag(k, 'VÂN KHÊ · 2003', 'a');
      return;
    }
    if (k.t < k.cue('c')) { // cả nhà: ông, bố, mẹ, tôi
      soi(k, 985, 740, 1.3, () => {
        sanKhe(k, { time: 'day' });
        ch(k, 790, 958, 330, { ...ONG, face: 'happy' });
        ch(k, 935, 966, 345, { ...BO, face: 'calm' });
        ch(k, 1065, 962, 325, { ...ME, face: 'happy' });
        ch(k, 1180, 980, 262, { ...TOI, face: 'happy' });
        ngoai(k);
      });
      tag(k, 'VÂN KHÊ · 2003', 'a');
      return;
    }
    // cây khế ngọt giữa sân
    soi(k, 1250, 700, 1.25, () => {
      sanKhe(k, { time: 'day' });
      ch(k, 1110, 962, 330, { ...ONG, view: 'side', face: 'happy', arms: 'back' });
      ch(k, 1385, 980, 262, { ...TOI, face: 'happy', arms: 'wave' });
      quaKhe(k, 1385 + 74, 980 - 180, 1.1, 0.3);
      ngoai(k);
    });
  },
};

export const s05 = {
  sfx: [['tick', 'b', 0.3], ['click', ['b', 8.2], 0.25], ['click', ['b', 8.9], 0.25]],
  vx: 960,
  draw(k) {
    if (k.t < k.cue('a', 3.6)) { // y sĩ trạm xá xã ba mươi năm
      soi(k, 1110, 700, 1.25, () => {
        tramXa(k, { night: false, lamp: false });
        ch(k, 1000, 935, 335, { ...ONG_MO, view: 'side', face: 'calm', arms: 'hold' });
        shade2(k, 0.28, [{ x: 350, y: 400, r: 900 }, { x: 1100, y: 500, r: 900 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < k.cue('b')) { // bàn tay trái, ngón trỏ cụt một đốt
      black(k, '#1e1610');
      const [x, y, s] = cam(k, [[['a', 4.2], 960, 540, 1.0], [['a', 6.0], 920, 440, 1.3]]);
      soi(k, x, y, s, () => tayAm(k, 960, 560, 1.25, { sleeve: ONG.top, r: Math.sin(T(k) * 0.6) * 0.03 }));
      shade(k, 0.42, [{ x: 940, y: 460, r: 680, warm: 1 }], { vig: 0.6 });
      return;
    }
    if (k.t < k.cue('b', 3.75)) { // mùng tám tháng Tám
      tuong(k); lich(k, 960, 560, 1.15);
      shade(k, 0.3, [{ x: 960, y: 500, r: 900, warm: 1 }], { vig: 0.5 });
      return;
    }
    if (k.t < k.cue('b', 5.5)) { // ông bắt tôi đứng sát gốc khế
      soi(k, 1170, 740, 1.35, () => {
        sanKhe(k, { time: 'day', marks: true });
        ch(k, 1250, 980, 262, { ...TOI, face: 'calm' });
        ch(k, 1075, 962, 335, { ...ONG, view: 'side', face: 'calm', arms: 'back' });
        ngoai(k);
      });
      return;
    }
    if (k.t < k.cue('c')) { // cận: gang tay úp lên đỉnh đầu, dao khắc một vạch lên thân cây
      soi(k, 1000, 640, 1.15, () => doDau(k, { put: tien(k, k.cue('b', 5.6), 0.8), knife: after(k, 'b', 7.4), mark: tien(k, k.cue('b', 8.0), 1.4, 'linear') }));
      shade(k, 0.25, [{ x: 960, y: 520, r: 900, warm: 1 }], { vig: 0.5 });
      return;
    }
    mat(k, ONG, { face: 'calm', talk: after(k, 'q') ? 0.5 : 0, bg: '#3a3026', a: 0.35, lights: [{ x: 960, y: 420, r: 800, warm: 1 }] });
    quote(k, 'Hôm ấy lập thu.', 'q', { color: AMBER, size: 64 });
  },
};

export const s06 = {
  sfx: [['heartbeat', ['c', 1.4], 0.3]],
  vx: 960,
  draw(k) {
    const [x, y, s] = cam(k, [
      ['a', 875, 600, 1.0], [['a', 1.9], 875, 600, 1.0], [['a', 2.9], 1070, 860, 1.6], [['b', -0.1], 1070, 740, 1.6],
      [['b', 0.9], 690, 900, 1.5], [['c', -0.3], 690, 330, 1.5], [['c', 0.9], 790, 990, 2.2], ['end', 790, 990, 2.45],
    ]);
    soi(k, x, y, s, () => vachKhe(k, { hi8: 0 }));
    shade(k, 0.3, [{ x: 960, y: 540, r: 820, warm: 1 }], { vig: 0.55 });
  },
};

const chuX7 = (k) => lerp(420, 690, cl((k.t - k.cue('c')) / 3.4));
export const s07 = {
  sfx: [['gong', 'a', 0.35], ['gong', ['b', 0.2], 0.25]],
  vx: 960,
  draw(k) {
    const KT = { hat: 'khan', hatColor: '#ece8de' };
    if (k.t < k.cue('b')) { // đám tang: con cháu quỳ trước bàn thờ ông
      soi(k, 790, 700, 1.25, () => ngayNha(k, {}, () => {
        ch(k, 610, 985, 315, { ...ME, ...KT, view: 'side', action: 'kneel', face: 'cry', arms: 'chest', tears: 0.7 });
        ch(k, 760, 990, 335, { ...BO, ...KT, view: 'side', action: 'kneel', face: 'sad', arms: 'chest' });
      }));
      tag(k, 'RẰM THÁNG NĂM · 2003', 'a');
      return;
    }
    if (k.t < k.cue('b', 4.25)) { // bố thắp hương, đủ bốn mươi chín ngày
      soi(k, 830, 700, 1.25, () => ngayNha(k, { com: true }, () => {
        ch(k, 660, 975, 320, { ...ME, ...KT, view: 'side', face: 'sad', arms: 'chest' });
        const ox = 800, oy = 985, oh = 340, hand = [ox + 95, oy - 205];
        ch(k, ox, oy, oh, { ...BO, ...KT, view: 'side', face: 'sad', arms: tayToi(BO, ox, oy, oh, {}, hand, [hand[0] - 8, hand[1] + 6]) });
        huongTay(k, hand[0], hand[1], 0.15, 0.9);
      }));
      return;
    }
    if (k.t < k.cue('c')) { // mẹ để phần cơm ông mỗi bữa
      const [x, y, s] = cam(k, [[['b', 4.25], 880, 470, 1.9], ['c', 860, 490, 2.2]]);
      soi(k, x, y, s, () => ngayNha(k, { com: true }));
      return;
    }
    if (k.t < k.cue('c', 3.7)) { // chú Toàn ngày nào cũng sang
      soi(k, (chuX7(k) + 960) / 2, 720, 1.25, () => ngayNha(k, { com: true, door: 1, outside: 'day' }, () => {
        const p = cl((k.t - k.cue('c')) / 3.4);
        ch(k, chuX7(k), 985, 335, { ...CHU, view: 'side', action: p < 1 ? 'walk' : 'stand', face: 'calm' });
        ch(k, 960, 980, 345, { ...BO, view: 'side', flip: true, face: 'calm', arms: 'down' });
      }));
      return;
    }
    // chú sang để hỏi chuyện sổ đỏ
    soi(k, 830, 720, 1.3, () => ngayNha(k, { com: true }, () => {
      const info = ch(k, 700, 985, 335, { ...CHU, view: 'side', face: 'smug', arms: 'hold', talk: 0.5 });
      soDo(k, info.hand[0] + 6, info.hand[1] - 6, 0.6, -0.15);
      ch(k, 960, 980, 345, { ...BO, view: 'side', flip: true, face: 'sad', arms: 'down' });
    }));
  },
};

export const s08 = {
  sfx: [['owl', ['a', 4.3], 0.3], ['heartbeat', ['b', 2.2], 0.25]],
  vx: 960,
  draw(k) {
    if (k.t < k.cue('a', 4.0)) { // trong bốn mươi chín ngày: bàn thờ, bát cơm để phần
      const [x, y, s] = cam(k, [['a', 930, 470, 1.8], [['a', 4.0], 930, 500, 1.55]]);
      soi(k, x, y, s, () => demNha(k));
      return;
    }
    const night = (fn) => { sanKhe(k, { time: 'night', sway: 0 }); fn(); shade2(k, 0.72, [{ x: 700, y: 640, r: 460, warm: 1, flicker: 1 }, { x: 1250, y: 520, r: 620 }], { vig: 0.55 }); };
    if (k.t < k.cue('b')) { // con chó vàng nằm dưới gốc khế, gọi không vào
      soi(k, 1000, 760, 1.3, () => night(() => {
        P(k.ctx, 'rgba(255,200,120,0.35)', 0, () => k.ctx.rect(610, 480, 180, 340));
        cho(k, 1140, 968, 0.85, { dk: 0.3, up: 0.15 });
        ch(k, 860, 978, 262, { ...TOI, view: 'side', face: 'calm', arms: 'wave', talk: after(k, 'a', 6.5) ? 0.5 : 0 });
      }));
      return;
    }
    if (k.t < k.cue('b', 1.95)) { // đêm thứ bốn mươi tám, lặng gió
      soi(k, 1200, 640, 1.15, () => night(() => cho(k, 1140, 968, 0.85, { dk: 0.3, sleep: true })));
      tag(k, 'ĐÊM THỨ BỐN MƯƠI TÁM', 'b');
      return;
    }
    if (k.t < k.cue('c')) { // sáng ra: khế rụng đầy sân, quả nào cũng còn xanh
      const [x, y, s] = cam(k, [[['b', 1.95], 1250, 560, 1.0], [['b', 2.6], 1250, 560, 1.0], [['b', 4.0], 1180, 900, 2.0]]);
      soi(k, x, y, s, () => { sanKhe(k, { time: 'day', fallen: 30, sway: 0 }); ngoai(k, 0.22); });
      return;
    }
    // mẹ vừa nhặt vừa bảo
    soi(k, 1110, 760, 1.35, () => {
      sanKhe(k, { time: 'day', fallen: 18, sway: 0 });
      ro(k, 1185, 1005, 0.95); for (let i = 0; i < 5; i++) quaKhe(k, 1150 + i * 17, 952 - (i % 2) * 8, 0.8, 1.2 + i * 0.3);
      const info = ch(k, 1060, 1000, 320, { ...ME, view: 'side', action: 'kneel', face: 'calm', arms: 'hold', talk: after(k, 'q') ? 0.5 : 0 });
      quaKhe(k, info.hand[0] + 8, info.hand[1] - 4, 0.9, 1.4);
      ngoai(k, 0.22);
    });
    quote(k, 'Chắc sâu đục cuống.', 'q', { size: 60 });
  },
};

// ===================== CHƯƠNG 2 =====================
export const s09 = {
  sfx: [['creak', ['a', 1.0], 0.25], ['heartbeat', 'b', 0.4], ['wind', ['b', 3.2], 0.25], ['stinger', 'q', 0.4], ['owl', ['d', 1.2], 0.25]],
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { // bố ngủ ở gian giữa, cạnh bàn thờ
      soi(k, 830, 780, 1.3, () => demNha(k, {}, () => lie(k, 960, 895, 320, { ...BO, face: 'sleep' })));
      if (k.t < k.cue('a', 3)) chapter(k, 2, 'Một Gang Tay'); tag(k, 'ĐÊM THỨ BỐN MƯƠI CHÍN', 'a');
      return;
    }
    if (k.t < k.cue('b', 3.1)) { // ba giờ sáng, choàng dậy
      soi(k, 830, 760, 1.35, () => demNha(k, {}, () => { const info = ch(k, 800, 990, 330, { ...BO, action: 'sit', face: 'fear', arms: 'chest' }); moHoi(k, info.head[0], info.head[1], 330 * 0.23); }));
      return;
    }
    if (k.t < k.cue('c')) { // trong mơ: ở chân giường, một bóng áo blu trắng
      soi(k, 900, 780, 1.25, () => {
        demNha(k, { a: 0.86, lights: [{ ...LAMP, r: 520 }] }, () => lie(k, 960, 895, 320, { ...BO, face: 'sleep' }));
        aoBlu(k, 1075, 1000, 345, 0.36 * tien(k, k.cue('b', 3.7), 1.4));
      });
      cold(k, 0.8);
      return;
    }
    if (k.t < k.cue('d')) { // bàn tay trái cụt một đốt giơ lên, xoè một gang
      black(k, '#05060a');
      const a = k.at(k.cue('c', 0.15), 1.4), y = lerp(920, 580, a) + Math.sin(T(k) * 1.2) * 6, { ctx } = k;
      const g = ctx.createRadialGradient(960, 540, 40, 960, 540, 560); g.addColorStop(0, 'rgba(120,140,170,0.2)'); g.addColorStop(1, 'rgba(120,140,170,0)'); ctx.fillStyle = g; ctx.fillRect(300, -100, 1320, 1280);
      const sg = ctx.createLinearGradient(0, y + 110, 0, y + 560); sg.addColorStop(0, 'rgba(223,228,236,1)'); sg.addColorStop(1, 'rgba(223,228,236,0)');
      ctx.save(); ctx.globalAlpha = 0.32 * a; ctx.shadowColor = 'rgba(190,210,235,0.8)'; ctx.shadowBlur = 30; P(ctx, sg, 0, () => ctx.roundRect(960 - 84, y + 110, 168, 460, 40)); ctx.restore();
      gangTay(k, 960, y, 1.25, a);
      cold(k, 0.55);
      quote(k, 'Dưới gốc khế. Sâu một gang tay.', 'q', { color: COLD, size: 62 });
      return;
    }
    // ông quay ra sân; con chó vàng rên ư ử dưới gốc khế
    soi(k, 1180, 740, 1.25, () => {
      sanKhe(k, { time: 'night', sway: 0.3 });
      cho(k, 1150, 968, 0.9, { dk: 0.3, whine: true, up: 0.45 });
      suong(k, 0.45, 860, 220);
      shade2(k, 0.74, [{ x: 1220, y: 640, r: 560 }], { vig: 0.55 });
    });
  },
};

export const s10 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { // sáng ra bố kể; mẹ: ông báo mộng thì phải nghe
      soi(k, 1030, 740, 1.3, () => {
        sanKhe(k, { time: 'day' });
        ch(k, 870, 968, 345, { ...BO, view: 'side', face: 'sad', arms: 'chest', talk: !after(k, 'q', -0.3) ? 0.5 : 0 });
        ch(k, 1075, 964, 325, { ...ME, view: 'side', flip: true, face: 'sad', arms: 'chest', talk: after(k, 'q') ? 0.5 : 0 });
        ch(k, 1195, 982, 262, { ...TOI, face: 'calm' });
        ngoai(k);
      });
      quote(k, 'Ông báo mộng thì phải nghe.', 'q', { size: 58 });
      return;
    }
    if (k.t < k.cue('q2')) { // chú Toàn sang, nghe xong thì cười
      soi(k, 1085, 740, 1.25, () => {
        sanKhe(k, { time: 'day' });
        ch(k, 870, 968, 345, { ...BO, view: 'side', face: 'calm', arms: 'chest' });
        ch(k, 1060, 964, 325, { ...ME, view: 'side', face: 'calm', arms: 'chest' });
        const p = cl((k.t - k.cue('b')) / 1.6);
        ch(k, lerp(1480, 1300, p), 970, 335, { ...CHU, view: 'side', flip: true, action: p < 1 ? 'walk' : 'stand', face: after(k, 'b', 1.3) ? 'happy' : 'calm', arms: 'hips' });
        ngoai(k);
      });
      return;
    }
    if (k.t < k.cue('c')) { // mắt sáng lên
      mat(k, CHU, { face: 'smug', talk: 0.55, bg: '#3a3026', a: 0.3, lights: [{ x: 960, y: 420, r: 820, warm: 1 }], fn: (info) => lanh(k, info.head, 21 * 560 / 91.9, k.at('q2', 0.6)) });
      quote(k, 'Ông cụ làm y sĩ ba mươi năm, có khi chôn cái gì dưới ấy thật.', 'q2', { size: 52 });
      return;
    }
    // chuyện người chết về báo mộng, chỉ chỗ chôn vàng
    huVang(k);
    shade(k, 0.45, [{ x: 960, y: 820, r: 420, warm: 1 }, { x: 960, y: 260, r: 700 }], { vig: 0.6 });
  },
};

export const s11 = {
  sfx: [['knock', ['b', 2.2], 0.3], ['knock', ['b', 2.9], 0.3], ['knock', ['b', 3.6], 0.3], ['click', ['c', 0.7], 0.45], ['stinger', ['c', 2.65], 0.35]],
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { // bố đào sát gốc khế, chú Toàn ngồi xổm cạnh
      soi(k, 1060, 750, 1.3, () => {
        sanKhe(k, { time: 'day', hole: 0.3 + 0.45 * cl((k.t - k.cue('a')) / 6) });
        nguoiDao(k, BO_DAO.x, BO_DAO.y, BO_DAO.h, BO, { hit: k.cue('a', 1.4) });
        ch(k, 1195, 1002, 330, { ...CHU, view: 'side', flip: true, action: 'kneel', face: 'smug', arms: 'chest', look: -0.6 });
        ngoai(k);
      });
      return;
    }
    if (k.t < k.cue('c')) { // vướng rễ → lấy dao chặt bớt một cái rễ con
      const chop = k.cue('b', 2.0), cut = cl((k.t - chop) / 2.2);
      hoGan(k, { box: 0, root: 1, cut: Math.floor(cut * 3.2) / 3 });
      const { ctx } = k;
      if (k.t < chop) { thuong(k, 900, 600, 1.15, 900, 1); }
      else { // tay cầm dao bổ xuống rễ, nhịp 0,7 giây
        const u = ((k.t - chop) / 0.7) % 1, lift = after(k, 'b', 4.4) ? 0.3 : Math.max(0, Math.sin(u * Math.PI * 2 + Math.PI / 2));
        const hx = 760, hy = 470 - lift * 110;
        P(ctx, null, 72, () => { ctx.moveTo(380, 1160); ctx.lineTo(hx - 20, hy + 40); }, '#2a2018'); P(ctx, null, 64, () => { ctx.moveTo(380, 1160); ctx.lineTo(hx - 20, hy + 40); }, BO.top);
        dao(k, hx, hy, 0.55 + lift * 0.4, 2.4);
        P(ctx, BO.skin, 3, () => ctx.arc(hx, hy, 40, 0, TAU));
      }
      shade(k, 0.3, [{ x: 960, y: 560, r: 900, warm: 1 }], { vig: 0.55 });
      return;
    }
    // lưỡi thuổng chạm vào một thứ gì cứng — keng
    const hit = k.cue('c', 0.7), d = cl((k.t - k.cue('c')) / 0.7);
    hoGan(k, { box: 1, reveal: k.t > hit ? 0.06 + 0.14 * tien(k, hit, 1.5) : 0, root: 1, cut: 1 });
    const tip = [820, lerp(380, 590, k.ease.in(d))];
    thuong(k, tip[0], tip[1], 1.2, 900, 1);
    keng(k, tip[0] + 10, tip[1] + 8, (k.t - hit) / 0.6, 1.8);
    keng(k, tip[0] + 10, tip[1] + 8, (k.t - k.cue('c', 2.65)) / 0.7, 2.4);
    shade(k, 0.3, [{ x: 900, y: 560, r: 880, warm: 1 }], { vig: 0.55 });
  },
};

export const s12 = {
  sfx: [['whoosh', 'b', 0.3], ['whoosh', ['b', 5.1], 0.25]],
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { // hộp sắt han gỉ, rễ ôm bốn góc như những ngón tay
      const [x, y, s] = cam(k, [['a', 960, 620, 1.05], ['b', 960, 720, 1.4]]);
      soi(k, x, y, s, () => hoGan(k, { box: 1, reveal: 1 }));
      shade(k, 0.32, [{ x: 960, y: 600, r: 880, warm: 1 }], { vig: 0.55 });
      return;
    }
    if (k.t < k.cue('b', 5.1)) { // hồi ức: trạm xá, hộp luộc kim tiêm
      soi(k, 1150, 700, 1.25, () => {
        tramXa(k, { night: false, lamp: false });
        k.steam(1250, 590, 0.7);
        ch(k, 1060, 935, 335, { ...ONG_MO, view: 'side', face: 'calm', arms: 'hold' });
        shade2(k, 0.3, [{ x: 350, y: 400, r: 900 }, { x: 1150, y: 520, r: 800 }], { vig: 0.5 });
      });
      cold(k, 0.85);
      return;
    }
    if (k.t < k.cue('c')) { // trên nắp vẫn còn vết sơn chữ thập đỏ
      black(k, '#1a130d');
      const [x, y, s] = cam(k, [[['b', 5.1], 960, 600, 1.0], ['c', 960, 520, 1.5]]);
      soi(k, x, y, s, () => { hopSat(k, 960, 800, 1.6, { roots: 0.5 }); const { ctx } = k; ctx.save(); ctx.fillStyle = 'rgba(178,44,34,0.85)'; ctx.fillRect(930, 512, 60, 18); ctx.fillRect(951, 498, 18, 46); ctx.fillStyle = 'rgba(110,60,36,0.8)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(934 + R(k, i + 1900) * 52, 502 + R(k, i + 1901) * 38, 6 + R(k, i + 1902) * 6, 4, 0, 0, TAU); ctx.fill(); } ctx.restore(); });
      shade(k, 0.38, [{ x: 960, y: 520, r: 700, warm: 1 }], { vig: 0.6 });
      return;
    }
    // nhấc hộp lên; chú Toàn giục: Mở ra đi anh
    soi(k, 1020, 780, 1.35, () => {
      sanKhe(k, { time: 'day', hole: 1 });
      hopSat(k, HOP_SAN.x, HOP_SAN.y, HOP_SAN.s, { roots: 0.3 });
      ch(k, 870, 1000, 335, { ...BO, view: 'side', action: 'kneel', face: 'blank', arms: 'hold' });
      ch(k, 1170, 1006, 330, { ...CHU, view: 'side', flip: true, action: 'kneel', face: 'smug', arms: 'point', talk: after(k, 'q') ? 0.6 : 0 });
      ngoai(k);
    });
    quote(k, 'Mở ra đi anh.', 'q', { size: 62 });
  },
};

export const s13 = {
  sfx: [['creak', ['a', 0.2], 0.3], ['chime', ['c', 0.9], 0.35], ['chime', ['c', 1.8], 0.25], ['stinger', 'q', 0.35]],
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { // mở nắp: không có vàng
      gachGan(k);
      hopSat(k, 960, 820, 1.5, { open: 0.95 * k.at(k.cue('a', 0.2), 1.3), roots: 0 });
      shade(k, 0.3, [{ x: 960, y: 560, r: 800, warm: 1 }], { vig: 0.55 });
      return;
    }
    if (k.t < k.cue('d')) {
      black(k, '#1c120c');
      const { ctx } = k;
      P(ctx, '#2a1a12', 0, () => ctx.roundRect(330, 140, 1260, 860, 30)); ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 16; i++) P(ctx, '#7a3a22', 0, () => ctx.ellipse(380 + R(k, i + 1800) * 1160, 180 + R(k, i + 1801) * 780, 40, 24, 0, 0, TAU)); ctx.restore();
      if (k.t < k.cue('c')) { // gói vải điều → mở ra: vòng bạc đen xỉn, hai quả chuông nhỏ
        const op = k.t < k.cue('b', 2.3) ? 0 : k.at(k.cue('b', 2.3), 1.2);
        vaiDieu(k, 960, 600, 1.4, op);
        ctx.save(); ctx.globalAlpha = op; vongBac(k, 960, 560, 230, { tarnish: 0.95 }); ctx.restore();
        shade(k, 0.45, [{ x: 960, y: 560, r: 640, warm: 1 }], { vig: 0.6 });
        return;
      }
      // bố cầm lên, chuông kêu leng keng rất khẽ
      vaiDieu(k, 960, 760, 1.4, 1);
      const lift = k.at('c', 0.8), ring = k.t > k.cue('c', 0.7) ? cl(1 - (k.t - k.cue('c', 0.7)) / 2.6) : 0;
      vongBac(k, 960, lerp(600, 470, lift), 230, { tarnish: 0.95, held: true, ring });
      shade(k, 0.42, [{ x: 960, y: 480, r: 640, warm: 1 }], { vig: 0.6 });
      return;
    }
    // mẹ lấy kim khều lớp đen: LƯƠNG AN
    black(k, '#1c120c');
    const tq = k.cue('q', -0.4), tn = k.t < tq ? 0.9 : 0.3;
    vongBac(k, 960, 540, 270, { tarnish: tn, text: 'LƯƠNG AN', p: k.t < tq ? 0 : tien(k, tq, 1.0, 'out'), size: 50 });
    const sc = k.t > k.cue('d', 1.5) && k.t < tq ? Math.sin(k.t * 16) * 14 : 0, { ctx } = k;
    if (k.t > k.cue('d', 1.2) && k.t < tq) { const nx = 1010 + sc, ny = 566; ctx.save(); ctx.strokeStyle = '#c8ccd2'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(nx + 330, ny - 360); ctx.stroke(); ctx.restore(); P(ctx, '#d8b090', 3, () => ctx.ellipse(nx + 300, ny - 330, 40, 28, -0.8, 0, TAU)); }
    shade(k, 0.4, [{ x: 960, y: 540, r: 640, warm: 1 }], { vig: 0.6 });
    quote(k, 'Lương An.', 'q', { color: AMBER, size: 66 });
  },
};

export const s14 = {
  sfx: [['heartbeat', 'c', 0.3]],
  vx: 960,
  draw(k) {
    const P5 = (n, o) => soi(k, 990, 480, 1.25, () => phieu(k, n, o));
    if (k.t < k.cue('a', 3.2)) { // tờ giấy gấp tư dưới gói vải
      black(k, '#1c120c');
      vaiDieu(k, 820, 700, 1.2, 1);
      giayGap(k, 1000, 560, 1.9, -0.08);
      shade(k, 0.42, [{ x: 960, y: 560, r: 640, warm: 1 }], { vig: 0.6 });
      return;
    }
    if (k.t < k.cue('b')) { P5(1); shade(k, 0.3, [{ x: 960, y: 540, r: 900, warm: 1 }], { vig: 0.5 }); return; }
    if (k.t < k.cue('c')) { // đọc từng dòng
      const L = [k.cue('b', 2.4), k.cue('b', 5.5), k.cue('b', 7.1), k.cue('b', 7.8)], n = 1 + L.filter((t) => k.t >= t).length;
      P5(n, { hi: Math.min(3, n - 1) });
      shade(k, 0.3, [{ x: 960, y: 540, r: 900, warm: 1 }], { vig: 0.5 });
      return;
    }
    const lang = k.cue('c', 2.35);
    P5(5, { hi: k.t < lang ? [0, 3] : [1] });
    shade(k, 0.3, [{ x: 960, y: 540, r: 900, warm: 1 }], { vig: 0.5 });
    quote(k, 'Cả họ Đỗ, không ai tên An.', 'c', { color: AMBER, size: 58, until: lang });
    quote(k, 'Cả làng, không ai tên Ngô Thị Thanh.', lang, { color: AMBER, size: 58 });
  },
};

export const s15 = {
  sfx: [['heartbeat', 'q', 0.3], ['whoosh', ['b', 0.3], 0.3], ['creak', ['d', 3.2], 0.25]],
  vx: 960,
  draw(k) {
    const san = (cx, fn) => soi(k, cx, 750, 1.3, () => { sanKhe(k, { time: 'day', hole: 1 }); hopSat(k, HOP_SAN.x, HOP_SAN.y, HOP_SAN.s, { open: 0.9, roots: 0.3 }); fn(); ngoai(k, 0.24); });
    const chuGiay = (face, talk, arms = 'hold') => { const info = ch(k, 1170, 970, 335, { ...CHU, view: 'side', flip: true, face, arms, talk }); if (arms === 'hold') giayGap(k, info.hand[0] - 8, info.hand[1] - 10, 0.45, 0.2); };
    if (k.t < k.cue('b')) { // chú nhìn tờ giấy, rồi nhìn bố: con rơi của ông cụ à?
      san(1025, () => {
        ch(k, 880, 1012, 345, { ...BO, view: 'side', action: 'sit', face: 'blank', arms: 'hold' });
        chuGiay(after(k, 'q') ? 'smug' : 'blank', after(k, 'q') ? 0.6 : 0);
      });
      quote(k, 'Con rơi của ông cụ à?', 'q', { size: 62, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) { // bố đứng bật dậy
      const up = after(k, 'b', 0.3);
      san(950, () => {
        ch(k, 730, 975, 320, { ...ME, view: 'side', face: 'fear', arms: 'cover' });
        const hop = up ? Math.sin(cl((k.t - k.cue('b', 0.3)) / 0.35) * Math.PI) * 26 : 0;
        ch(k, 900, up ? 975 - hop : 1012, 345, { ...BO, view: 'side', action: up ? 'stand' : 'sit', lean: up ? 6 : 0, face: 'angry', arms: up ? 'point' : 'hold', talk: after(k, 'b', 0.6) ? 0.8 : 0 });
        chuGiay('shock', 0);
      });
      return;
    }
    if (k.t < k.cue('q2')) { // chú Toàn cũng không vừa
      san(950, () => {
        ch(k, 730, 975, 320, { ...ME, view: 'side', face: 'fear', arms: 'chest' });
        ch(k, 900, 975, 345, { ...BO, view: 'side', face: 'angry', arms: 'down' });
        chuGiay('angry', 0, 'point');
      });
      return;
    }
    if (k.t < k.cue('d')) { // "Thế anh bảo ông chôn cái vòng con nhà ai…"
      mat(k, CHU, { face: 'angry', talk: 0.7, arms: 'point', view: 'side', flip: true, bg: '#3a3026', a: 0.3, lights: [{ x: 960, y: 420, r: 820, warm: 1 }] });
      quote(k, 'Thế anh bảo ông chôn cái vòng con nhà ai dưới gốc cây nhà mình, ba mươi mấy năm?', 'q2', { size: 50 });
      return;
    }
    if (k.t < k.cue('d', 3.2)) { // mẹ kéo bố vào nhà; chú Toàn về, không chào ai
      const p = cl((k.t - k.cue('d')) / 3.0);
      san(lerp(900, 700, p), () => {
        ch(k, lerp(1170, 1560, p), 970, 335, { ...CHU, view: 'side', action: 'walk', face: 'angry' });
        ch(k, lerp(940, 700, p), 975, 345, { ...BO, view: 'side', flip: true, action: 'walk', face: 'angry' });
        ch(k, lerp(800, 560, p), 975, 320, { ...ME, view: 'side', flip: true, action: 'walk', face: 'sad', arms: 'back' });
      });
      return;
    }
    // cái hộp sắt nằm trên bàn thờ, cạnh ảnh ông
    const [x, y, s] = cam(k, [[['d', 3.2], 900, 470, 1.6], ['end', 880, 480, 1.9]]);
    soi(k, x, y, s, () => demNha(k, { com: false, hop: true }));
  },
};
