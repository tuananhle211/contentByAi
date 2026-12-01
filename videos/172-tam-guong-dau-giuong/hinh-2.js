// Tấm Gương — hình cuối chương 2 "Chỗ giữa" (s11–s13b), chương 3 "Mộ Gió" (s14–s18), đầu chương 4 "Đêm Giỗ Có Bão" (s19–s20b).
// Lời ở video.js, bộ hình chung ở chung.js. Thế giới ngang 1920×1080, doc() chiếu vào khung dọc.
// Mọi cảnh của file này đặt vx: 960 và tự cầm máy quay bằng soi() (như tập 165): điểm thế giới (x, y) hiện ở giữa dải hình,
// phóng s; người đứng chân y ≈ 960–985, soi ở y ≈ 700–740, s ≈ 1,15–1,35 để chân nằm trên phụ đề cứng.
import { shade, cold, quote, tag, chapter, well } from '/channel/nhan-gian.js';
import { mam } from '/channel/nhan-gian-babi.js';
import {
  AMBER, COLD, BA, BA_59, ONG, ONG_59, TOI, THIN, THIN_83, NHIEU,
  ch, lie, after, black, zoom, namQuay, goiEn, guong, buongBa, BUONG, langBien, moGio, bao,
} from './chung.js';

// ---------- hàm phụ ----------
const TAU = Math.PI * 2, LINE = '#2c1f17';
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
const T = (k) => k.gt ?? 0;
const R = (k, i) => k.rand(i);
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
function dk(c, d) { if (!d) return c; const n = parseInt(c.slice(1), 16), f = 1 - d; return `rgb(${Math.round((n >> 16) * f)},${Math.round(((n >> 8) & 255) * f)},${Math.round((n & 255) * f)})`; }
// mốc giữa hai cue (cảnh con khi lời không có cue riêng)
const split = (k, a, b, f) => k.cue(a) + (k.cue(b) - k.cue(a)) * f;
// tiến độ theo thời gian thật (k.at trả 1 khi xuất ảnh tĩnh của thumbnail; hàm này thì không)
const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - t0) / dur));
const mo = (k, px, fn) => { const { ctx } = k; ctx.save(); ctx.filter = `blur(${px}px)`; fn(ctx); ctx.restore(); };

// shade() phủ tối thế giới 1920×HX (thay vì 1080) để soi() hạ máy quay xuống thấp mà mép dưới không bị sáng.
const HX = 1700;
function shade2(k, a, lights, o) { const H = k.H; k.H = HX; try { shade(k, a, lights, o); } finally { k.H = H; } }
// Máy quay riêng trong cảnh (vx: 960): điểm thế giới (x, y) hiện ở giữa dải hình, phóng s. Thấy x ± 450/s, y ± 540/s.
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
const ngay = (k, a = 0.2) => shade2(k, a, [{ x: 960, y: 300, r: 1700 }], { vig: 0.45 });

// Điểm (ux, uy) tính theo đơn vị búp bê (gốc ở chân, trục dọc lên âm) → toạ độ thế giới; tính cả ngồi/quỳ, cúi (old), lean.
const KD = { man: [50, 21, 0], woman: [49, 20.5, 0], kid: [40, 22, 0], old: [48, 20, 1] };
function dp(x, y, h, o, ux, uy) {
  const [b, r, st] = KD[o.kind ?? 'man'], s = h / (b + r * 1.9 + 2), dir = o.flip ? -1 : 1;
  const cut = o.action === 'sit' ? b * 0.32 : o.action === 'kneel' ? b * 0.28 : 0;
  const a = ((o.lean ?? 0) + (st ? 4 : 0)) * Math.PI / 180;
  const rx = ux * Math.cos(a) - uy * Math.sin(a), ry = ux * Math.sin(a) + uy * Math.cos(a);
  return [x + dir * rx * s, y + (cut + ry) * s, s];
}
const dau = (o) => { const [b, r] = KD[o.kind ?? 'man']; return -b - r * 0.78; }; // tâm đầu (đơn vị)

// ---------- nhân vật riêng của phần này ----------
const KHAN_TANG = { hat: 'khan', hatColor: '#ece8dc' };
const THIN_T = { ...THIN, hat: null };                 // ông Thìn bỏ nón (trong nhà, trên đồi)
const THIN_TANG = { ...THIN, ...KHAN_TANG };           // ông Thìn để tang vợ
const BA_T = { ...BA, hat: null };                     // bà trong buồng, bỏ khăn: thấy búi tóc
const BA_XOA = { ...BA, hair: 'long', hat: null };     // tóc xoã, đang chải
const BA_XANH = { ...BA_T, top: '#a8b8c8', topStyle: 'canh' }; // áo cánh xanh nhạt ngày cưới
const XOM_A = { kind: 'old', skin: '#c8a080', hair: 'bun', hairColor: '#8a8078', top: '#5a5a6a', topStyle: 'baba', pants: '#23211f', shoes: '#4a3a2a', hat: 'khan', hatColor: '#4a3a32' };
const XOM_B = { kind: 'woman', skin: '#d0a888', hair: 'bun', hairColor: '#1e1610', top: '#7a6a52', topStyle: 'baba', pants: '#2a2a30', shoes: '#4a3a2a', hat: 'non', hatColor: '#c8b88a' };
const TANG_A = { ...XOM_B, ...KHAN_TANG };
const TANG_B = { kind: 'man', skin: '#b08060', hair: 'short', hairColor: '#1e1610', top: '#5a5a4a', topStyle: 'baba', pants: '#2a2a22', roll: true, shoes: '#b08060', ...KHAN_TANG };

// ---------- đồ vật ----------
// Đèn dầu có bóng thuỷ tinh, lit 0..1 (ngọn lửa lớn dần khi thắp). Đáy tại (x, y).
function denDau(k, x, y, s = 1, lit = 1) {
  const { ctx } = k, t = T(k), f = 1 + 0.08 * Math.sin(t * 13) + 0.05 * Math.sin(t * 31);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#8a5a2a', 3, () => { ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(22, -14); ctx.lineTo(-22, -14); ctx.closePath(); });
  P(ctx, '#a8732f', 3, () => ctx.ellipse(0, -34, 40, 24, 0, 0, TAU));
  P(ctx, '#6b4420', 3, () => ctx.rect(-16, -66, 32, 10));
  if (lit > 0.02) {
    const top = -70 - 42 * lit * f, w = 12 * Math.min(1, 0.4 + lit);
    ctx.fillStyle = '#ffa733'; ctx.beginPath(); ctx.moveTo(0, top); ctx.bezierCurveTo(w, top + (-70 - top) * 0.4, w * 0.8, -72, 0, -70); ctx.bezierCurveTo(-w * 0.8, -72, -w, top + (-70 - top) * 0.4, 0, top); ctx.fill();
    ctx.fillStyle = '#fff4c8'; ctx.beginPath(); ctx.moveTo(0, top + 14 * lit); ctx.bezierCurveTo(5, -82, 5, -74, 0, -72); ctx.bezierCurveTo(-5, -74, -5, -82, 0, top + 14 * lit); ctx.fill();
  }
  P(ctx, 'rgba(255,236,200,0.18)', 2.5, () => { ctx.moveTo(-14, -66); ctx.bezierCurveTo(-40, -86, -36, -120, -12, -138); ctx.lineTo(-14, -156); ctx.lineTo(14, -156); ctx.lineTo(12, -138); ctx.bezierCurveTo(36, -120, 40, -86, 14, -66); ctx.closePath(); }, 'rgba(255,236,200,0.7)');
  ctx.restore();
}
// Đèn bão (đèn treo mũi thuyền). Tâm bóng kính (x, y), lit 0..1.
function denBao(k, x, y, s = 1, lit = 1) {
  const { ctx } = k, t = T(k);
  if (lit > 0) { const r = 120 * s * (1 + 0.05 * Math.sin(t * 11)), g = ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(255,200,110,${0.55 * lit})`); g.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -30, 15, Math.PI, 0); ctx.stroke();
  P(ctx, '#4a4a42', 2.5, () => ctx.rect(-16, -32, 32, 9));
  P(ctx, lit > 0 ? `rgba(255,214,140,${0.35 + 0.6 * lit})` : 'rgba(120,130,130,0.5)', 2.5, () => ctx.ellipse(0, -5, 15, 19, 0, 0, TAU));
  if (lit > 0) P(ctx, '#ffb040', 0, () => ctx.ellipse(0, -4, 3.5, 8 * lit, 0, 0, TAU));
  ctx.strokeStyle = LINE; ctx.lineWidth = 2; for (const xx of [-15, 15]) { ctx.beginPath(); ctx.moveTo(xx, -23); ctx.lineTo(xx, 13); ctx.stroke(); }
  P(ctx, '#4a4a42', 2.5, () => ctx.rect(-18, 12, 36, 10));
  ctx.restore();
}
// Thuyền gỗ làng biển (nhìn ngang, mũi bên phải, có mắt thuyền). Đáy tại (x, y). o.lamp 0..1 đèn bão trên mũi, o.flip, o.dk, o.rot.
// Trả về vị trí đèn (cho shade).
function thuyen(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, f = o.flip ? -1 : 1;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s * f, s);
  if (o.lamp != null) { ctx.strokeStyle = dk('#5a4030', d); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(172, -86); ctx.lineTo(172, -150); ctx.lineTo(196, -150); ctx.stroke(); }
  if (o.mui) { P(ctx, dk('#8a7650', d), 3, () => { ctx.moveTo(-110, -72); ctx.bezierCurveTo(-100, -170, 30, -170, 40, -66); ctx.closePath(); }); ctx.strokeStyle = dk('#6a5838', d); ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { const u = i / 6; ctx.beginPath(); ctx.moveTo(lerp(-110, 40, u), -70); ctx.lineTo(lerp(-110, 40, u) + 4, -70 - 92 * Math.sin(u * Math.PI)); ctx.stroke(); } }
  P(ctx, dk('#4a6a8a', d), 3, () => { ctx.moveTo(-196, -92); ctx.quadraticCurveTo(-160, 6, 0, 14); ctx.quadraticCurveTo(156, 6, 212, -108); ctx.lineTo(176, -84); ctx.quadraticCurveTo(0, -54, -170, -74); ctx.closePath(); });
  P(ctx, dk('#2e4a62', d), 2, () => { ctx.moveTo(-170, -74); ctx.quadraticCurveTo(0, -54, 176, -84); ctx.quadraticCurveTo(0, -66, -170, -74); });
  ctx.strokeStyle = dk('#c84a3a', d); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-174, -60); ctx.quadraticCurveTo(0, -34, 180, -70); ctx.stroke();
  ctx.strokeStyle = dk('#3a5470', d); ctx.lineWidth = 2; for (const yy of [-30, -8]) { ctx.beginPath(); ctx.moveTo(-166, yy - 12); ctx.quadraticCurveTo(0, yy + 20, 176, yy - 36); ctx.stroke(); }
  P(ctx, dk('#f0ece0', d), 2, () => ctx.ellipse(150, -62, 14, 9, -0.35, 0, TAU)); P(ctx, '#1a1410', 0, () => ctx.arc(153, -62, 5, 0, TAU));
  ctx.restore();
  const lp = [x + f * 196 * s, y - 134 * s];
  if (o.lamp != null) denBao(k, lp[0], lp[1], s * 0.9, o.lamp);
  return lp;
}
// Bó lưới (vác vai / để dưới đất): tâm (x, y).
function luoi(k, x, y, s = 1, d = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, dk('#6a6a52', d), 3, () => { ctx.moveTo(-70, 10); ctx.quadraticCurveTo(-80, -40, -20, -46); ctx.quadraticCurveTo(40, -54, 72, -16); ctx.quadraticCurveTo(84, 20, 40, 30); ctx.quadraticCurveTo(-30, 40, -70, 10); });
  ctx.save(); ctx.clip(); ctx.strokeStyle = dk('#3e3e2e', d); ctx.lineWidth = 1.6; for (let i = -100; i < 100; i += 13) { ctx.beginPath(); ctx.moveTo(i, -60); ctx.lineTo(i + 60, 50); ctx.moveTo(i + 60, -60); ctx.lineTo(i, 50); ctx.stroke(); } ctx.restore();
  for (const [px, py] of [[-50, 18], [-10, 28], [32, 24]]) P(ctx, dk('#c8a040', d), 2, () => ctx.ellipse(px, py, 9, 6, 0, 0, TAU));
  ctx.restore();
}
// Mái chèo nằm (tâm x, y, góc r).
function maiCheo(k, x, y, s = 1, r = 0, d = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  P(ctx, dk('#8a6a44', d), 3, () => ctx.roundRect(-220, -7, 300, 14, 7));
  P(ctx, dk('#9a7a50', d), 3, () => { ctx.moveTo(70, -8); ctx.quadraticCurveTo(140, -30, 230, -22); ctx.quadraticCurveTo(244, 0, 230, 22); ctx.quadraticCurveTo(140, 30, 70, 8); ctx.closePath(); });
  ctx.strokeStyle = dk('#6a4e30', d); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(90, 0); ctx.lineTo(226, 0); ctx.stroke();
  ctx.restore();
}
// Nón lá nằm nghiêng trên cát (tâm x, y).
function nonNam(k, x, y, s = 1, r = 0, d = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  P(ctx, dk('#6a5636', d), 3, () => ctx.ellipse(0, 0, 130, 22, 0, 0, TAU));
  P(ctx, dk('#c8b07a', d), 3, () => { ctx.moveTo(-130, 0); ctx.quadraticCurveTo(-60, -34, 0, -84); ctx.quadraticCurveTo(60, -34, 130, 0); ctx.quadraticCurveTo(0, 18, -130, 0); ctx.closePath(); });
  ctx.strokeStyle = dk('#8a7448', d); ctx.lineWidth = 2; for (let i = 1; i < 5; i++) { const u = i / 5; ctx.beginPath(); ctx.moveTo(-130 * u, -84 * (1 - u) + 4 * u); ctx.quadraticCurveTo(0, -84 * (1 - u) + 16 * u, 130 * u, -84 * (1 - u) + 4 * u); ctx.stroke(); }
  P(ctx, dk('#8a7448', d), 2, () => { ctx.moveTo(30, -50); ctx.lineTo(52, -26); ctx.lineTo(40, -22); ctx.closePath(); }); // chỗ rách
  ctx.strokeStyle = 'rgba(60,40,20,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, 12); ctx.quadraticCurveTo(-110, 50, -170, 34); ctx.stroke(); // quai nón đứt
  ctx.restore();
}
// Bát cơm + đôi đũa đặt ngang miệng bát. Đáy (x, y).
function batCom(k, x, y, s = 1, a = 1) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#f6f1e4', 2.5, () => { ctx.moveTo(-40, -36); ctx.bezierCurveTo(-36, -70, 36, -70, 40, -36); ctx.closePath(); });
  P(ctx, '#e9e4d8', 3, () => { ctx.moveTo(-46, -36); ctx.quadraticCurveTo(-42, 0, 0, 2); ctx.quadraticCurveTo(42, 0, 46, -36); ctx.closePath(); });
  ctx.fillStyle = '#3f5f8a'; ctx.fillRect(-42, -26, 84, 5);
  P(ctx, '#d9d2c2', 2.5, () => ctx.rect(-16, 0, 32, 7));
  for (const dy of [-6, 4]) { ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-70, -44 + dy); ctx.lineTo(76, -54 + dy); ctx.stroke(); ctx.strokeStyle = '#c9a46a'; ctx.lineWidth = 4; ctx.stroke(); }
  ctx.restore();
}
// Bát hương ba nén, khói. Đáy (x, y).
function batHuong(k, x, y, s = 1) {
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = -1; i <= 1; i++) { ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(i * 10, -30); ctx.lineTo(i * 14, -110); ctx.stroke(); ctx.fillStyle = 'rgba(255,140,60,0.95)'; ctx.beginPath(); ctx.arc(i * 14, -110, 4, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(225,225,230,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(i * 14, -112); for (let j = 1; j < 10; j++) ctx.lineTo(i * 14 + Math.sin(t * 1.3 + j * 0.7 + i) * 3 * j * 0.5, -112 - j * 16); ctx.stroke(); }
  P(ctx, '#c8b48a', 3, () => { ctx.moveTo(-40, -32); ctx.quadraticCurveTo(-38, 0, 0, 2); ctx.quadraticCurveTo(38, 0, 40, -32); ctx.closePath(); });
  P(ctx, '#a8342a', 0, () => ctx.rect(-36, -22, 72, 6));
  ctx.restore();
}
// Đài bán dẫn bọc da. Tâm (x, y); on 0..1 sóng âm.
function dai(k, x, y, s = 1, on = 1) {
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#a8a8a0'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(90, -80); ctx.lineTo(210, -270); ctx.stroke();
  ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-110, -80); ctx.quadraticCurveTo(0, -170, 110, -80); ctx.stroke();
  P(ctx, '#5a4030', 4, () => ctx.roundRect(-140, -92, 280, 160, 16));
  P(ctx, '#d8ccb0', 3, () => ctx.roundRect(-122, -74, 244, 124, 8));
  ctx.fillStyle = '#4a4038'; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) if (i * i + j * j <= 17) { ctx.beginPath(); ctx.arc(-58 + i * 9, -12 + j * 9, 2.6, 0, TAU); ctx.fill(); }
  P(ctx, '#e8d8a0', 2.5, () => ctx.rect(14, -60, 92, 30)); ctx.strokeStyle = '#4a4038'; ctx.lineWidth = 1.5; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(20 + i * 10, -60); ctx.lineTo(20 + i * 10, -50); ctx.stroke(); }
  ctx.strokeStyle = '#c0302a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(62, -62); ctx.lineTo(62, -28); ctx.stroke();
  for (const kx of [36, 86]) P(ctx, '#3a3028', 2.5, () => ctx.arc(kx, 14, 14, 0, TAU));
  ctx.restore();
  if (on > 0) { ctx.save(); ctx.strokeStyle = '#f0e0b0'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; ctx.globalAlpha = on * (1 - u) * 0.8; ctx.beginPath(); ctx.arc(x - 58 * s, y - 12 * s, (90 + u * 150) * s, Math.PI * 0.75, Math.PI * 1.25); ctx.stroke(); } ctx.restore(); }
}
// Hòm gỗ. Đáy giữa (x, y), open 0..1 (nắp mở), o.ao (áo xanh nằm trong).
function hom(k, x, y, s = 1, open = 0, o = {}) {
  const { ctx } = k, d = o.dk ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (open > 0) { // nắp dựng lên phía sau
    const h = 150 * open; P(ctx, dk('#7a5232', d), 3, () => { ctx.moveTo(-156, -160); ctx.lineTo(156, -160); ctx.lineTo(146, -160 - h); ctx.lineTo(-146, -160 - h); ctx.closePath(); });
    P(ctx, dk('#2a1c12', d), 2, () => ctx.rect(-142, -168, 284, 20));
    if (o.ao) P(ctx, '#a8b8c8', 2.5, () => ctx.roundRect(-90, -176, 150, 22, 8));
  }
  P(ctx, dk('#6a4428', d), 3.5, () => ctx.rect(-150, -150, 300, 150));
  ctx.strokeStyle = dk('#4e3020', d); ctx.lineWidth = 2.5; for (const yy of [-110, -70, -30]) { ctx.beginPath(); ctx.moveTo(-148, yy); ctx.lineTo(148, yy); ctx.stroke(); }
  for (const xx of [-150, 130]) P(ctx, dk('#8a7a5a', d), 2, () => ctx.rect(xx, -150, 20, 150));
  P(ctx, dk('#c8a24a', d), 2, () => ctx.rect(-14, -146, 28, 26));
  if (open <= 0) P(ctx, dk('#7a5232', d), 3.5, () => ctx.rect(-158, -176, 316, 30));
  ctx.restore();
}
// Áo cánh xanh nhạt cầm giơ lên (cổ áo tại x, y). o.worn: vai sờn.
function aoCanh(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.r ?? 0); ctx.scale(s, s);
  P(ctx, '#a8b8c8', 3, () => { ctx.moveTo(-26, 0); ctx.lineTo(-74, 10); ctx.lineTo(-124, 96); ctx.lineTo(-94, 112); ctx.lineTo(-64, 66); ctx.lineTo(-62, 190); ctx.lineTo(62, 190); ctx.lineTo(64, 66); ctx.lineTo(94, 112); ctx.lineTo(124, 96); ctx.lineTo(74, 10); ctx.lineTo(26, 0); ctx.quadraticCurveTo(0, 22, -26, 0); ctx.closePath(); });
  ctx.strokeStyle = '#7a8a9a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, 188); ctx.stroke();
  for (let i = 0; i < 5; i++) P(ctx, '#ece8dc', 1.5, () => ctx.arc(5, 36 + i * 32, 4, 0, TAU));
  // vai sờn: mảng bạc màu, sợi chỉ xơ
  ctx.save(); ctx.globalAlpha = 0.85; for (const f of [-1, 1]) { P(ctx, '#ccd8e0', 0, () => ctx.ellipse(f * 50, 10, 24, 10, f * 0.2, 0, TAU)); ctx.strokeStyle = '#8a98a6'; ctx.lineWidth = 1.2; for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(f * (36 + j * 8), 4); ctx.lineTo(f * (38 + j * 8), 16); ctx.stroke(); } } ctx.restore();
  ctx.restore();
}
// Lược sừng (tâm x, y, góc r).
function luoc(k, x, y, s = 1, r = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  P(ctx, '#8a6a44', 2.5, () => ctx.roundRect(-30, -10, 60, 12, 4));
  ctx.strokeStyle = '#6a4e30'; ctx.lineWidth = 2.5; for (let i = -26; i <= 26; i += 6) { ctx.beginPath(); ctx.moveTo(i, 2); ctx.lineTo(i, 16); ctx.stroke(); }
  ctx.restore();
}
// Trâm bạc cài qua búi tóc, ánh lấp lánh g 0..1.
function tram(k, x, y, s = 1, r = -0.5, g = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  ctx.lineCap = 'round'; ctx.strokeStyle = '#5a5a5a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(34, 0); ctx.stroke(); ctx.strokeStyle = '#e4e8ec'; ctx.lineWidth = 4; ctx.stroke();
  P(ctx, '#e4e8ec', 2, () => { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ctx.moveTo(40, 0); ctx.ellipse(40 + Math.cos(a) * 7, Math.sin(a) * 7, 6, 4, a, 0, TAU); } }, '#6a6a6a');
  P(ctx, '#c8d0d8', 1.5, () => ctx.arc(40, 0, 4, 0, TAU), '#6a6a6a');
  if (g > 0) { ctx.save(); ctx.globalAlpha = g; ctx.fillStyle = '#ffffff'; ctx.translate(40, -4); for (const [w, h] of [[3, 26], [26, 3]]) { ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
  ctx.restore();
}
// Xô nhôm (quai tại x, y).
function xo(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 30, 34, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  P(ctx, '#a8acac', 3, () => { ctx.moveTo(-36, 26); ctx.lineTo(36, 26); ctx.lineTo(28, 92); ctx.lineTo(-28, 92); ctx.closePath(); });
  P(ctx, '#c8cccc', 2.5, () => ctx.ellipse(0, 26, 36, 8, 0, 0, TAU));
  ctx.restore();
}
// Đống lưới vá dở (đáy x, y).
function luoiDong(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#6a6a52', 3, () => { ctx.moveTo(-130, 0); ctx.quadraticCurveTo(-120, -70, -30, -64); ctx.quadraticCurveTo(60, -90, 120, -30); ctx.quadraticCurveTo(140, -6, 130, 0); ctx.closePath(); });
  ctx.save(); ctx.clip(); ctx.strokeStyle = '#3e3e2e'; ctx.lineWidth = 1.6; for (let i = -200; i < 200; i += 13) { ctx.beginPath(); ctx.moveTo(i, -100); ctx.lineTo(i + 90, 10); ctx.moveTo(i + 90, -100); ctx.lineTo(i, 10); ctx.stroke(); } ctx.restore();
  for (const [px, py] of [[-90, -12], [-30, -8], [40, -14], [96, -10]]) P(ctx, '#c8a040', 2, () => ctx.ellipse(px, py, 10, 7, 0, 0, TAU));
  ctx.restore();
}
// Cọc buộc thuyền, dây tuột (đáy x, y).
function coc(k, x, y, s = 1, d = 0) {
  const { ctx } = k, t = T(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, dk('#5a4030', d), 3, () => { ctx.moveTo(-14, 0); ctx.lineTo(-12, -150); ctx.lineTo(0, -162); ctx.lineTo(12, -150); ctx.lineTo(14, 0); ctx.closePath(); });
  ctx.strokeStyle = dk('#c8b080', d); ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(0, -110, 18, 8, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -108); ctx.quadraticCurveTo(80, -30 + Math.sin(t * 3) * 6, 160, -6); ctx.quadraticCurveTo(220, 6, 260 + Math.sin(t * 4) * 8, -4); ctx.stroke();
  ctx.lineWidth = 2; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(258, -4); ctx.lineTo(272, -4 + i * 5); ctx.stroke(); }
  ctx.restore();
}
// Chăn đắp lên người nằm (x0..x1, mặt giường y).
function chanDap(k, x0, x1, y, c = '#7a5a5a', h = 62) {
  const { ctx } = k;
  P(ctx, c, 3, () => { ctx.moveTo(x0, y); ctx.quadraticCurveTo(x0 + 4, y - h * 0.94, x0 + 44, y - h); ctx.lineTo(x1 - 30, y - h * 0.9); ctx.quadraticCurveTo(x1 + 12, y - h * 0.65, x1, y); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(44,31,23,0.35)'; ctx.lineWidth = 3; for (let x = x0 + 50; x < x1 - 20; x += 50) { ctx.beginPath(); ctx.moveTo(x, y - h * 0.92); ctx.quadraticCurveTo(x + 10, y - h * 0.5, x - 6, y - 4); ctx.stroke(); }
}
// Mưa hắt qua ô cửa sổ buồng (khung 1000..1180 × 200..360 của buongBa).
function muaCua(k, a = 1) {
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.beginPath(); ctx.rect(1000, 200, 180, 160); ctx.clip();
  ctx.strokeStyle = `rgba(190,205,225,${0.55 * a})`; ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) { const x = 990 + ((R(k, i + 900) * 260 + t * 260) % 260), y = 180 + ((R(k, i + 901) * 220 + t * 700) % 220); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 34); ctx.stroke(); }
  ctx.restore();
}
// Cát bay theo gió trong vùng (x, y, w, h).
function catBay(k, x, y, w, h, n = 30, a = 0.5) {
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.fillStyle = '#f0e0b8';
  for (let i = 0; i < n; i++) { const px = x + ((R(k, i + 820) * w + t * (120 + 80 * R(k, i + 821))) % w), py = y + R(k, i + 822) * h + Math.sin(t * 2 + i) * 6; ctx.globalAlpha = a * (0.4 + 0.6 * R(k, i + 823)); ctx.beginPath(); ctx.ellipse(px, py, 3 + R(k, i) * 3, 1.5, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Mặt trời/trăng có quầng (điềm bão).
function quang(k, x, y, night = false, a = 1) {
  const { ctx } = k, g = ctx.createRadialGradient(x, y, 10, x, y, 260);
  g.addColorStop(0, night ? `rgba(220,230,240,${0.35 * a})` : `rgba(255,220,160,${0.45 * a})`); g.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = g; ctx.fillRect(x - 260, y - 260, 520, 520);
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = night ? 'rgba(210,225,240,0.5)' : 'rgba(250,225,180,0.55)'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x, y, 130, 0, TAU); ctx.stroke(); ctx.lineWidth = 4; ctx.globalAlpha = a * 0.5; ctx.beginPath(); ctx.arc(x, y, 150, 0, TAU); ctx.stroke(); ctx.globalAlpha = a;
  P(ctx, night ? '#e4ecf0' : '#f4dca8', 0, () => ctx.arc(x, y, 36, 0, TAU)); ctx.restore();
}
// Cây phi lao: gốc (x, y), wd gió 0..1.
function phiLao(k, x, y, s = 1, wd = 0.2, d = 0) {
  const { ctx } = k, t = T(k), sh = wd * 16;
  ctx.save(); ctx.translate(x, y); ctx.rotate(wd * 0.05 + wd * 0.05 * Math.sin(t * 1.7 + x * 0.013)); ctx.scale(s, s);
  P(ctx, dk('#5a4a3a', d), 2, () => { ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-7, -170, -3, -340); ctx.lineTo(3, -340); ctx.quadraticCurveTo(7, -170, 9, 0); ctx.closePath(); });
  ctx.strokeStyle = dk('#5a4a3a', d); ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const [yy, f] of [[-110, -1], [-170, 1], [-230, -1], [-280, 1]]) { ctx.beginPath(); ctx.moveTo(0, yy); ctx.quadraticCurveTo(f * 30, yy - 22, f * 58 + sh, yy - 20); ctx.stroke(); }
  // chùm lá kim rủ: mép trên bồng, mép dưới tua rua
  const blob = (cx, cy, r) => {
    ctx.moveTo(cx - r, cy); ctx.quadraticCurveTo(cx - r, cy - r * 0.5, cx - r * 0.4, cy - r * 0.45); ctx.quadraticCurveTo(cx - r * 0.1, cy - r * 0.8, cx + r * 0.3, cy - r * 0.5); ctx.quadraticCurveTo(cx + r, cy - r * 0.55, cx + r, cy);
    for (let i = 0; i <= 10; i++) ctx.lineTo(cx + r - i * r * 0.2, cy + (i % 2 ? r * (0.42 + (i % 3) * 0.08) : r * 0.1));
    ctx.closePath();
  };
  const CL = [[2, -358, 40], [-54, -306, 46], [52, -286, 50], [-62, -226, 52], [60, -208, 48], [-44, -150, 44], [40, -134, 40]];
  for (const [i, [cx, cy, r]] of CL.entries()) {
    P(ctx, dk(i % 2 ? '#3e5a3a' : '#4a6846', d), 0, () => blob(cx + sh, cy, r));
    ctx.strokeStyle = dk('#2e462c', d); ctx.lineWidth = 2;
    for (let j = 0; j < 6; j++) { const px = cx - r * 0.7 + j * r * 0.28 + sh; ctx.beginPath(); ctx.moveTo(px, cy - r * 0.2); ctx.quadraticCurveTo(px + sh * 0.2, cy + r * 0.3, px + sh * 0.5 + (j % 2 ? 2 : -2), cy + r * (0.55 + (j % 3) * 0.1)); ctx.stroke(); }
  }
  ctx.restore();
}

// ---------- bối cảnh ----------
const G = 960; // mặt đất/sàn của bối cảnh tự vẽ
// Vách ván + sàn (gian trong).
function vach(k, d = 0, fl = G) {
  const { ctx } = k;
  ctx.fillStyle = dk('#8a6a48', d); ctx.fillRect(-300, -300, 2520, fl + 300);
  ctx.strokeStyle = dk('#6a4e34', d); ctx.lineWidth = 4; for (let x = -300; x < 2220; x += 70) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x + 6, fl); ctx.stroke(); }
  P(ctx, dk('#4e3826', d), 3, () => ctx.rect(-300, 60, 2520, 30));
  P(ctx, dk('#6a5038', d), 3, () => ctx.rect(-300, fl, 2520, HX - fl + 300));
}
// Hiên nhà nhìn từ sân: tường vôi, mái ngói, cửa sổ chấn song, cửa chính (lòng cửa o.inside), cột, nền hiên y 962, bậc, sân cát.
const HI = { d0: 1040, d1: 1260, top: 420, fl: 962 };
function hien(k, o = {}) {
  const { ctx } = k, d = o.d ?? 0;
  P(ctx, dk(o.wall ?? '#c8bca0', d), 0, () => ctx.rect(-300, -300, 2520, HI.fl + 300));
  ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#5a4a2a'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 50) * 1920, 260 + R(k, i + 51) * 640, 90 + R(k, i + 52) * 80, 40, 0, 0, TAU); ctx.fill(); } ctx.restore();
  P(ctx, dk('#7a4434', d), 3, () => ctx.rect(-300, -300, 2520, 420)); ctx.strokeStyle = dk('#5a3024', d); ctx.lineWidth = 3; for (let y = -280; y < 120; y += 26) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(2220, y); ctx.stroke(); }
  P(ctx, dk('#5a3e28', d), 3, () => ctx.rect(-300, 112, 2520, 30));
  const [w0, w1] = o.win ?? [560, 780];
  P(ctx, dk('#5a3e28', d), 3.5, () => ctx.rect(w0 - 14, 456, w1 - w0 + 28, 268)); P(ctx, dk('#2a2018', d), 2, () => ctx.rect(w0, 470, w1 - w0, 240));
  ctx.strokeStyle = dk('#6a4a30', d); ctx.lineWidth = 9; for (let x = w0 + 30; x < w1; x += 38) { ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x, 710); ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(HI.d0, HI.top, HI.d1 - HI.d0, HI.fl - HI.top); ctx.clip();
  ctx.fillStyle = dk('#2a2018', d); ctx.fillRect(HI.d0, HI.top, HI.d1 - HI.d0, HI.fl - HI.top); o.inside?.();
  ctx.restore();
  P(ctx, null, 5, () => ctx.rect(HI.d0, HI.top, HI.d1 - HI.d0, HI.fl - HI.top), dk('#4a3020', d));
  for (const [x0, x1] of [[HI.d0 - 54, HI.d0], [HI.d1, HI.d1 + 54]]) { P(ctx, dk('#6a4a30', d), 3, () => ctx.rect(x0, HI.top, x1 - x0, HI.fl - HI.top)); ctx.strokeStyle = dk('#4e3424', d); ctx.lineWidth = 2; for (let x = x0 + 18; x < x1; x += 18) { ctx.beginPath(); ctx.moveTo(x, HI.top + 6); ctx.lineTo(x, HI.fl - 6); ctx.stroke(); } }
  for (const x of o.cols ?? [330, 1640]) { P(ctx, dk('#7a5a3a', d), 3, () => ctx.rect(x - 22, 142, 44, HI.fl - 142)); P(ctx, dk('#9a9080', d), 3, () => ctx.rect(x - 34, HI.fl - 30, 68, 30)); }
  P(ctx, dk('#a89a84', d), 3, () => ctx.rect(-300, HI.fl, 2520, 44));
  P(ctx, dk('#8a7c66', d), 3, () => ctx.rect(-300, HI.fl + 44, 2520, 40));
  P(ctx, dk('#d8c49a', d), 0, () => ctx.rect(-300, HI.fl + 84, 2520, HX));
}
// Nhà ông Thìn có tang: hiên + băng vải trắng trên cửa, trong cửa là bàn thờ tạm (nến, hương, khung ảnh để tối).
function nhaTang(k) {
  const { ctx } = k;
  hien(k, { wall: '#bdb3a0', win: [520, 740], inside: () => {
    const g = ctx.createRadialGradient(1150, 700, 10, 1150, 700, 260); g.addColorStop(0, 'rgba(255,190,100,0.45)'); g.addColorStop(1, 'rgba(255,190,100,0)'); ctx.fillStyle = g; ctx.fillRect(1040, 420, 220, 560);
    P(ctx, '#3a2414', 3, () => ctx.rect(1060, 800, 180, 18)); P(ctx, '#e8e4d8', 2, () => ctx.rect(1066, 818, 168, 70));
    P(ctx, '#2a1c12', 3, () => ctx.rect(1112, 660, 76, 96)); P(ctx, '#4a4038', 0, () => ctx.rect(1122, 670, 56, 76));
    ctx.strokeStyle = '#111'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(1112, 680); ctx.lineTo(1132, 660); ctx.moveTo(1168, 660); ctx.lineTo(1188, 680); ctx.stroke();
    for (const x of [1084, 1216]) { P(ctx, '#e8e0d0', 2, () => ctx.rect(x - 6, 744, 12, 56)); P(ctx, '#ffb040', 0, () => ctx.ellipse(x, 736, 4, 9, 0, 0, TAU)); }
    batHuong(k, 1150, 800, 0.55);
  } });
  // băng vải trắng (vải tang) rủ trên cửa + hai dải buông
  P(ctx, '#efeae0', 2.5, () => { ctx.moveTo(HI.d0 - 90, 380); ctx.quadraticCurveTo(1150, 460, HI.d1 + 90, 380); ctx.lineTo(HI.d1 + 90, 404); ctx.quadraticCurveTo(1150, 488, HI.d0 - 90, 404); ctx.closePath(); }, '#b8b0a0');
  for (const x of [HI.d0 - 80, HI.d1 + 80]) P(ctx, '#efeae0', 2.5, () => { ctx.moveTo(x - 12, 384); ctx.lineTo(x + 12, 384); ctx.lineTo(x + 16, 640); ctx.lineTo(x, 626); ctx.lineTo(x - 16, 640); ctx.closePath(); }, '#b8b0a0');
}
// Tường vôi nhà hàng xóm (cho cảnh phủ gương).
function tuongVoi(k) {
  const { ctx } = k;
  ctx.fillStyle = '#c2b294'; ctx.fillRect(-300, -300, 2520, 2300);
  ctx.save(); ctx.globalAlpha = 0.1; ctx.fillStyle = '#5a4a2a'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.ellipse(500 + R(k, i + 60) * 900, 200 + R(k, i + 61) * 700, 80 + R(k, i + 62) * 60, 34, 0, 0, TAU); ctx.fill(); } ctx.restore();
  // tờ lịch treo tường
  P(ctx, '#ece6d8', 2.5, () => ctx.rect(1230, 300, 130, 170)); P(ctx, '#b83a32', 0, () => ctx.rect(1232, 302, 126, 34));
  ctx.fillStyle = '#3a3a3a'; for (let i = 0; i < 4; i++) ctx.fillRect(1250, 360 + i * 24, 90, 6);
  P(ctx, '#6a5038', 3, () => ctx.rect(-300, 960, 2520, 800));
}
// Gương thường của nhà hàng xóm (khung nhựa đỏ), cover 0..1 vải trắng buông từ trên xuống.
function guongXom(k, x, y, s = 1, cover = 0) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, -150); ctx.lineTo(0, -200); ctx.lineTo(60, -150); ctx.stroke(); P(ctx, '#6a6a6a', 2, () => ctx.arc(0, -200, 6, 0, TAU));
  P(ctx, '#a8503a', 4, () => ctx.roundRect(-110, -150, 220, 290, 14));
  const g = ctx.createLinearGradient(-90, -130, 90, 120); g.addColorStop(0, '#9aaaa8'); g.addColorStop(1, '#55625f'); P(ctx, g, 2.5, () => ctx.roundRect(-92, -132, 184, 254, 6));
  ctx.save(); ctx.globalAlpha = 0.3; P(ctx, '#eef4f4', 0, () => { ctx.moveTo(-92, -40); ctx.lineTo(-30, -132); ctx.lineTo(0, -132); ctx.lineTo(-92, 0); ctx.closePath(); }); ctx.restore();
  for (const [fx, fy] of [[-96, -136], [96, 126]]) for (let i = 0; i < 5; i++) P(ctx, '#e8c8a0', 0, () => ctx.ellipse(fx + Math.cos(i * 1.26) * 8, fy + Math.sin(i * 1.26) * 8, 6, 4, i * 1.26, 0, TAU));
  if (cover > 0) {
    const h = 330 * cover;
    P(ctx, '#efeae0', 3, () => { ctx.moveTo(-130, -168); ctx.quadraticCurveTo(0, -186, 130, -168); ctx.lineTo(134, -168 + h); for (let i = 0; i <= 8; i++) ctx.lineTo(134 - i * 33.5, -168 + h + (i % 2 ? 14 : 0)); ctx.closePath(); }, '#b8b0a0');
    ctx.strokeStyle = 'rgba(150,140,120,0.5)'; ctx.lineWidth = 2; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 46, -170); ctx.quadraticCurveTo(i * 52, -168 + h * 0.5, i * 44, -168 + h); ctx.stroke(); }
  }
  ctx.restore();
}
// Gian ngoài nhà bà (ban ngày): tường vôi, cửa ra vào bên trái (thấy cát, biển), bàn nước, hai ghế đẩu.
const GN = { l: 860, r: 1140, seat: 892, door: [380, 620] };
function gianNgoai(k, o = {}) {
  const { ctx } = k;
  P(ctx, '#bfae8a', 0, () => ctx.rect(-300, -300, 2520, G + 300));
  ctx.save(); ctx.globalAlpha = 0.1; ctx.fillStyle = '#5a4a2a'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 70) * 1920, 200 + R(k, i + 71) * 700, 100, 40, 0, 0, TAU); ctx.fill(); } ctx.restore();
  P(ctx, '#5a3e28', 3, () => ctx.rect(-300, 80, 2520, 30));
  const [d0, d1] = GN.door;
  ctx.save(); ctx.beginPath(); ctx.rect(d0, 360, d1 - d0, G - 360); ctx.clip();
  const g = ctx.createLinearGradient(0, 360, 0, 700); g.addColorStop(0, '#c8d4d0'); g.addColorStop(1, '#ece4cc'); ctx.fillStyle = g; ctx.fillRect(d0, 360, d1 - d0, 340);
  P(ctx, '#6a8a94', 0, () => ctx.rect(d0, 640, d1 - d0, 50)); P(ctx, '#e0d0a8', 0, () => ctx.rect(d0, 690, d1 - d0, 300));
  phiLao(k, d0 + 60, 700, 0.55, 0.2, 0);
  ctx.restore();
  P(ctx, null, 6, () => ctx.rect(d0, 360, d1 - d0, G - 360), '#4a3020');
  P(ctx, '#6a4a30', 3, () => ctx.rect(d1, 360, 50, G - 360));
  // ô cửa sổ nhỏ + tờ lịch
  P(ctx, '#5a3e28', 3, () => ctx.rect(1440, 300, 160, 150)); P(ctx, '#2a2018', 0, () => ctx.rect(1452, 312, 136, 126));
  P(ctx, '#ece6d8', 2.5, () => ctx.rect(1250, 280, 110, 146)); P(ctx, '#b83a32', 0, () => ctx.rect(1252, 282, 106, 30)); ctx.fillStyle = '#3a3a3a'; for (let i = 0; i < 4; i++) ctx.fillRect(1268, 330 + i * 20, 74, 5);
  P(ctx, '#7a6248', 3, () => ctx.rect(-300, G, 2520, HX));
  // bàn nước + ấm chén
  P(ctx, '#5a3e28', 3, () => ctx.rect(920, 830, 160, 16)); for (const x of [934, 1052]) P(ctx, '#4e3424', 2.5, () => ctx.rect(x, 846, 14, G - 846));
  P(ctx, '#d8d0c0', 2.5, () => ctx.ellipse(1000, 810, 24, 22, 0, 0, TAU)); P(ctx, '#d8d0c0', 2.5, () => { ctx.moveTo(1020, 806); ctx.lineTo(1046, 792); ctx.lineTo(1044, 800); ctx.lineTo(1022, 816); ctx.closePath(); }); P(ctx, '#c8c0b0', 2, () => ctx.ellipse(1000, 790, 10, 5, 0, 0, TAU));
  for (const x of [950, 1056]) P(ctx, '#ece6d8', 2, () => { ctx.moveTo(x - 11, 816); ctx.lineTo(x + 11, 816); ctx.lineTo(x + 8, 830); ctx.lineTo(x - 8, 830); ctx.closePath(); });
  // ghế đẩu
  for (const x of [GN.l, GN.r]) { P(ctx, '#7a5a3a', 3, () => ctx.rect(x - 42, GN.seat, 84, 12)); for (const lx of [x - 36, x + 26]) P(ctx, '#6a4a30', 2.5, () => ctx.rect(lx, GN.seat + 12, 10, G - GN.seat - 12)); }
  o.after?.();
}
// Giếng làng: trời, rặng phi lao xa, vách nhà bên trái, sân cát, giếng gạch có khung tre + ròng rọc.
const GI = { x: 1250, top: 820 };
function gieng(k) {
  const { ctx } = k;
  const g = ctx.createLinearGradient(0, -300, 0, 820); g.addColorStop(0, '#a8bcc4'); g.addColorStop(1, '#e4dccb'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 1120);
  for (let i = 0; i < 12; i++) phiLao(k, -100 + i * 190 + R(k, i + 90) * 60, 800, 0.55 + R(k, i + 91) * 0.15, 0.2, 0.25);
  P(ctx, '#c8bca0', 3, () => ctx.rect(-300, 380, 620, 520)); P(ctx, '#7a4434', 3, () => { ctx.moveTo(-320, 400); ctx.lineTo(-200, 300); ctx.lineTo(360, 300); ctx.lineTo(360, 400); ctx.closePath(); });
  P(ctx, '#3a2c20', 3, () => ctx.rect(120, 600, 120, 300));
  P(ctx, '#d8c49a', 0, () => ctx.rect(-300, 820, 2520, HX));
  P(ctx, '#b8a47a', 0, () => ctx.ellipse(GI.x, 965, 300, 34, 0, 0, TAU));
  // khung + ròng rọc + gàu
  for (const x of [GI.x - 150, GI.x + 150]) P(ctx, '#6a5038', 3, () => ctx.rect(x - 9, 560, 18, 300));
  P(ctx, '#6a5038', 3, () => ctx.rect(GI.x - 172, 548, 344, 18)); P(ctx, '#8a8a80', 2.5, () => ctx.arc(GI.x, 580, 16, 0, TAU));
  ctx.strokeStyle = '#c8b080'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(GI.x - 16, 580); ctx.lineTo(GI.x - 16, 700); ctx.moveTo(GI.x + 16, 580); ctx.lineTo(GI.x + 40, 840); ctx.stroke();
  P(ctx, '#8a8a80', 2.5, () => { ctx.moveTo(GI.x - 40, 700); ctx.lineTo(GI.x + 8, 700); ctx.lineTo(GI.x + 2, 748); ctx.lineTo(GI.x - 34, 748); ctx.closePath(); });
  well(k, GI.x, GI.top, 1, 0);
  // chậu nhôm + quần áo
  P(ctx, '#a8acac', 3, () => { ctx.moveTo(1440, 930); ctx.lineTo(1580, 930); ctx.lineTo(1560, 968); ctx.lineTo(1460, 968); ctx.closePath(); }); P(ctx, '#7a8aa0', 2, () => ctx.ellipse(1510, 930, 60, 10, 0, 0, TAU));
}
// Đồi cát sau làng, bãi phi lao (time day|dusk), mặt cát gần y ≈ 900–960.
const PL = [[330, 830, 1.15], [560, 800, 0.85], [800, 815, 1.0], [1480, 822, 1.2], [1700, 800, 0.9], [1900, 830, 1.1]];
function doiCat(k, o = {}) {
  const { ctx } = k, time = o.time ?? 'day', d = { day: 0, dusk: 0.2, dawn: 0.3, night: 0.6, storm: 0.45 }[time], wd = o.wind ?? 0.25;
  langBien(k, { time, house: false, boats: false, wind: wd });
  if (time === 'dusk') { const g = ctx.createRadialGradient(1500, 430, 10, 1500, 430, 700); g.addColorStop(0, 'rgba(255,190,120,0.5)'); g.addColorStop(1, 'rgba(255,190,120,0)'); ctx.fillStyle = g; ctx.fillRect(700, -300, 1600, 1100); P(ctx, '#f4c890', 0, () => ctx.arc(1500, 470, 40, 0, TAU)); }
  for (const [x, y, s] of PL) phiLao(k, x, y, s, wd, d + 0.08);
  P(ctx, dk('#e0cca0', d), 0, () => { ctx.moveTo(-300, 900); ctx.quadraticCurveTo(500, 862, 960, 888); ctx.quadraticCurveTo(1500, 916, 2220, 880); ctx.lineTo(2220, HX + 300); ctx.lineTo(-300, HX + 300); ctx.closePath(); });
  ctx.strokeStyle = dk('#c8b488', d); ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = 930 + i * 40, x0 = -200 + R(k, i + 140) * 600; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.quadraticCurveTo(x0 + 300, yy - 12, x0 + 700, yy + 4); ctx.stroke(); }
  if (o.sand) catBay(k, 400, 860, 1500, 160, 40, 0.55 * o.sand);
}
// Bãi biển trước làng (1983): trời + quầng (o.halo = [x, y]), biển, bãi cát rộng.
function bai(k, o = {}) {
  const { ctx } = k, time = o.time ?? 'dusk', d = { day: 0, dusk: 0.2, dawn: 0.3, night: 0.6, storm: 0.45 }[time];
  langBien(k, { time, house: false, boats: false, wind: o.wind });
  if (o.halo) quang(k, o.halo[0], o.halo[1], time === 'night');
  P(ctx, dk('#c8b48a', d), 0, () => { ctx.moveTo(-300, 820); ctx.quadraticCurveTo(960, 790, 2220, 820); ctx.lineTo(2220, HX + 300); ctx.lineTo(-300, HX + 300); ctx.closePath(); });
  ctx.strokeStyle = dk('#e8e4d8', d + 0.2); ctx.lineWidth = 3; const t = T(k);
  for (let i = 0; i < 2; i++) { ctx.beginPath(); for (let x = -300; x < 2240; x += 40) ctx.lineTo(x, 804 + i * 12 + Math.sin(x * 0.01 + t * 1.4 + i) * 5); ctx.stroke(); }
  if (o.wash) { // nước tràn lên bãi tới y = o.wash
    const ee = o.wash + 12 * Math.sin(t * 0.9);
    ctx.save(); ctx.globalAlpha = 0.5; P(ctx, time === 'night' ? '#24323c' : '#6a7a7e', 0, () => { ctx.moveTo(-300, 800); ctx.lineTo(2220, 800); ctx.lineTo(2220, ee); for (let x = 2220; x > -300; x -= 60) ctx.lineTo(x, ee + Math.sin(x * 0.02 + t) * 8); ctx.closePath(); }); ctx.restore();
    ctx.strokeStyle = 'rgba(230,238,240,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = -300; x < 2240; x += 30) ctx.lineTo(x, ee + Math.sin(x * 0.02 + t) * 8); ctx.stroke();
  }
}
// Bờ cát ướt buổi sớm xám (s17: vớt được mái chèo, cái nón): nước tràn lên rút xuống.
function boUot(k) {
  const { ctx } = k, t = T(k);
  const g = ctx.createLinearGradient(0, -300, 0, 560); g.addColorStop(0, '#6a7480'); g.addColorStop(1, '#b0b4b2'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 860);
  P(ctx, '#4e5e66', 0, () => ctx.rect(-300, 560, 2520, 220));
  ctx.strokeStyle = 'rgba(230,236,236,0.45)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const yy = 580 + i * 32; ctx.beginPath(); for (let x = -300; x < 2240; x += 40) ctx.lineTo(x, yy + Math.sin(x * 0.012 + t * 1.6 + i) * 7); ctx.stroke(); }
  const sg = ctx.createLinearGradient(0, 760, 0, 1200); sg.addColorStop(0, '#8a7c62'); sg.addColorStop(1, '#b4a27c'); ctx.fillStyle = sg; ctx.fillRect(-300, 760, 2520, HX);
  const e = 820 + 34 * Math.sin(t * 0.9);
  ctx.save(); ctx.globalAlpha = 0.55; P(ctx, '#6a7a7e', 0, () => { ctx.moveTo(-300, 760); ctx.lineTo(2220, 760); ctx.lineTo(2220, e); for (let x = 2220; x > -300; x -= 60) ctx.lineTo(x, e + Math.sin(x * 0.02 + t) * 10); ctx.closePath(); }); ctx.restore();
  ctx.strokeStyle = 'rgba(240,244,240,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = -300; x < 2240; x += 30) ctx.lineTo(x, e + Math.sin(x * 0.02 + t) * 10); ctx.stroke();
}
// Biển đêm, bờ chéo (s17b): cát bên trái, nước bên phải và phía sau; trăng quầng.
function bienDem(k, o = {}) {
  const { ctx } = k, t = T(k), hz = 600;
  const g = ctx.createLinearGradient(0, -300, 0, hz); g.addColorStop(0, '#070a12'); g.addColorStop(1, '#223040'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, hz + 300);
  for (let i = 0; i < 5; i++) P(ctx, 'rgba(14,18,26,0.7)', 0, () => ctx.ellipse(((i * 460 + t * 18) % 2520) - 300, 140 + (i % 3) * 70, 300, 60, 0, 0, TAU));
  quang(k, o.moon?.[0] ?? 1240, o.moon?.[1] ?? 230, true, 0.9);
  const sg = ctx.createLinearGradient(0, hz, 0, 1100); sg.addColorStop(0, '#1e2c38'); sg.addColorStop(1, '#0c141c'); ctx.fillStyle = sg; ctx.fillRect(-300, hz, 2520, HX);
  ctx.strokeStyle = 'rgba(170,190,210,0.25)'; ctx.lineWidth = 2.5; for (let i = 0; i < 12; i++) { const yy = hz + 12 + i * i * 4.2; ctx.beginPath(); for (let x = -300; x < 2240; x += 40) ctx.lineTo(x, yy + Math.sin(x * 0.01 + t * 1.2 + i) * (2 + i)); ctx.stroke(); }
  P(ctx, 'rgba(210,225,240,0.10)', 0, () => ctx.ellipse(o.moon?.[0] ?? 1240, 760, 40, 200, 0, 0, TAU));
  // bãi cát + mép nước chéo
  const shore = (u) => [lerp(780, 1220, u), lerp(830, 1240, u * u * 0.4 + u * 0.6)];
  P(ctx, '#5e5444', 0, () => { ctx.moveTo(-300, 812); ctx.lineTo(780, 830); for (let u = 0; u <= 1; u += 0.05) ctx.lineTo(...shore(u)); ctx.lineTo(1220, HX + 300); ctx.lineTo(-300, HX + 300); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(230,236,240,0.7)'; ctx.lineWidth = 4; const w = Math.sin(t * 1.1) * 14;
  ctx.beginPath(); for (let u = 0; u <= 1; u += 0.05) { const [x, y] = shore(u); ctx.lineTo(x + w + 10, y); } ctx.stroke();
}
// Mặt nước phủ lên chân người / đáy thuyền đứng trong nước (bờ chéo của bienDem): vùng x0..x1 từ mặt nước wy.
function nuocPhu(k, x0, x1, wy, a = 0.85, c = '#18242e', h = 60) {
  const { ctx } = k, t = T(k), n = parseInt(c.slice(1), 16), rgb = `${n >> 16},${(n >> 8) & 255},${n & 255}`;
  const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(0.2, `rgba(${rgb},${a})`); g.addColorStop(0.8, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  P(ctx, g, 0, () => { ctx.moveTo(x0, wy); for (let x = x0; x <= x1; x += 20) ctx.lineTo(x, wy + Math.sin(x * 0.05 + t * 2) * 4); ctx.lineTo(x1, wy + h); ctx.lineTo(x0, wy + h); ctx.closePath(); });
  ctx.save(); ctx.strokeStyle = 'rgba(200,215,230,0.45)'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let x = x0 + (x1 - x0) * 0.12; x <= x1 - (x1 - x0) * 0.12; x += 20) ctx.lineTo(x, wy + Math.sin(x * 0.05 + t * 2) * 4); ctx.stroke(); ctx.restore();
}
// Gian thờ ngày giỗ: vách, bàn thờ phủ vải đỏ (bát hương, nến, khung ảnh để tối), chiếu dưới sàn.
function gianTho(k) {
  const { ctx } = k;
  vach(k, 0.2);
  P(ctx, '#4e3020', 3, () => ctx.rect(660, 610, 600, 26)); for (const x of [680, 1220]) P(ctx, '#3e2618', 3, () => ctx.rect(x, 636, 20, G - 636));
  P(ctx, '#8a2a22', 3, () => ctx.rect(690, 636, 540, 150)); ctx.strokeStyle = '#c8a24a'; ctx.lineWidth = 4; ctx.strokeRect(704, 648, 512, 126);
  P(ctx, '#2a1c12', 3, () => ctx.rect(900, 420, 120, 150)); P(ctx, '#4a4038', 0, () => ctx.rect(912, 432, 96, 126));
  ctx.save(); ctx.globalAlpha = 0.5; P(ctx, '#2e2620', 0, () => { ctx.arc(960, 482, 26, 0, TAU); }); P(ctx, '#2e2620', 0, () => ctx.ellipse(960, 560, 44, 30, 0, Math.PI, 0)); ctx.restore();
  batHuong(k, 960, 608, 0.8);
  for (const x of [760, 1160]) { P(ctx, '#c8a24a', 2, () => ctx.rect(x - 14, 596, 28, 14)); P(ctx, '#d84a3a', 2, () => ctx.rect(x - 7, 530, 14, 66)); P(ctx, '#ffb040', 0, () => ctx.ellipse(x, 520, 5, 11, 0, 0, TAU)); }
  P(ctx, '#e8d8a0', 2, () => ctx.ellipse(1080, 600, 40, 12, 0, 0, TAU)); for (const [fx, fy] of [[1066, 588], [1092, 588], [1080, 574]]) P(ctx, '#d8a040', 2, () => ctx.arc(fx, fy, 13, 0, TAU));
  P(ctx, '#d8c08a', 3, () => { ctx.moveTo(560, 900); ctx.lineTo(1360, 900); ctx.lineTo(1440, 1040); ctx.lineTo(480, 1040); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(120,90,40,0.35)'; ctx.lineWidth = 2; for (let x = 520; x < 1420; x += 22) { ctx.beginPath(); ctx.moveTo(x + (960 - x) * 0.06, 900); ctx.lineTo(x, 1040); ctx.stroke(); }
}
// Nhà bà nhìn từ bên hông, chiều trời quầng: biển + đồi cát bên trái, cửa nhà bên phải (lòng cửa ấm ánh đèn).
const CN = { d0: 1150, d1: 1320, top: 480 };
function cuaNha(k, o = {}) {
  const { ctx } = k, t = T(k), wd = o.wind ?? 0.8;
  const g = ctx.createLinearGradient(0, -300, 0, 600); g.addColorStop(0, '#4a4a6a'); g.addColorStop(1, '#e0a070'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 900);
  quang(k, 760, 330, false, 1);
  for (let i = 0; i < 5; i++) P(ctx, 'rgba(60,56,72,0.45)', 0, () => ctx.ellipse(((i * 420 + t * 30) % 2400) - 300, 120 + (i % 2) * 70, 260, 40, 0, 0, TAU));
  P(ctx, '#4a6070', 0, () => ctx.rect(-300, 600, 2520, 120)); ctx.strokeStyle = 'rgba(230,236,236,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let x = -300; x < 2240; x += 40) ctx.lineTo(x, 616 + i * 26 + Math.sin(x * 0.012 + t * 2.4 + i) * 8); ctx.stroke(); }
  P(ctx, '#b8a27a', 0, () => { ctx.moveTo(-300, 760); ctx.quadraticCurveTo(500, 690, 1100, 760); ctx.lineTo(2220, 760); ctx.lineTo(2220, HX); ctx.lineTo(-300, HX); ctx.closePath(); });
  for (const [x, s] of [[420, 1.05], [610, 0.85]]) phiLao(k, x, 790, s, wd, 0.25);
  catBay(k, 300, 800, 900, 150, 30, 0.45);
  // nhà
  P(ctx, '#c0b498', 3, () => ctx.rect(1060, 300, 1200, G - 300));
  ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#5a4a2a'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(1150 + R(k, i + 80) * 700, 400 + R(k, i + 81) * 500, 80, 36, 0, 0, TAU); ctx.fill(); } ctx.restore();
  P(ctx, '#7a4434', 3, () => { ctx.moveTo(1000, 320); ctx.lineTo(1120, 180); ctx.lineTo(2260, 180); ctx.lineTo(2260, 320); ctx.closePath(); }); ctx.strokeStyle = '#5a3024'; ctx.lineWidth = 3; for (let y = 200; y < 316; y += 24) { ctx.beginPath(); ctx.moveTo(1000 + (320 - y) * 0.86, y); ctx.lineTo(2260, y); ctx.stroke(); }
  const ig = ctx.createLinearGradient(CN.d0, 0, CN.d1, 0); ig.addColorStop(0, '#5a3a20'); ig.addColorStop(1, '#2a1c12'); P(ctx, ig, 5, () => ctx.rect(CN.d0, CN.top, CN.d1 - CN.d0, G - CN.top), '#4a3020');
  const lg = ctx.createRadialGradient(1260, 700, 10, 1260, 700, 220); lg.addColorStop(0, 'rgba(255,190,100,0.5)'); lg.addColorStop(1, 'rgba(255,190,100,0)'); ctx.fillStyle = lg; ctx.fillRect(CN.d0, CN.top, CN.d1 - CN.d0, G - CN.top);
  P(ctx, '#6a4a30', 3, () => ctx.rect(CN.d1, CN.top, 56, G - CN.top));
  P(ctx, '#a89a84', 3, () => ctx.rect(1060, G, 1200, 40)); P(ctx, '#8a7c66', 3, () => ctx.rect(1060, G + 40, 1200, 40));
}
// Cửa nhà nhìn từ trong (đêm bão): cánh cửa gỗ hai lá rung theo gió, khe cửa hắt sáng lạnh; o.bar 0..1 then cài chèn ngang.
function cuaTrong(k, o = {}) {
  const { ctx } = k, t = T(k), sh = (o.shake ?? 1) * (Math.sin(t * 23) * 2 + Math.sin(t * 7) * 2);
  vach(k, 0.4);
  P(ctx, '#2a1c12', 4, () => ctx.rect(740, 290, 440, G - 290));
  ctx.save(); ctx.fillStyle = 'rgba(170,195,225,0.5)'; ctx.fillRect(955 + sh * 0.5, 300, 10, G - 310); ctx.fillRect(750, 292, 420, 6); ctx.restore();
  for (const [x0, f] of [[750, -1], [962, 1]]) { ctx.save(); ctx.translate(sh * f * 0.6, 0); P(ctx, '#6a4a30', 3, () => ctx.rect(x0, 300, 208, G - 310)); ctx.strokeStyle = '#4e3424'; ctx.lineWidth = 3; for (let x = x0 + 26; x < x0 + 208; x += 26) { ctx.beginPath(); ctx.moveTo(x, 306); ctx.lineTo(x, G - 16); ctx.stroke(); } for (const y of [420, 760]) P(ctx, '#5a3e28', 2.5, () => ctx.rect(x0 + 6, y, 196, 24)); ctx.restore(); }
  for (const y of [600, 690]) P(ctx, '#4a4a46', 2.5, () => ctx.rect(726, y, 26, 34));
  const b = o.bar ?? 1;
  if (b > 0) { const x1 = lerp(1340, 1210, b); P(ctx, '#7a5a3a', 3, () => ctx.rect(x1 - 520 * b, 626, 520 * b, 32)); }
}

// ---------- cận mặt (như mat() tập 142) ----------
const NEN = {
  hien: (k) => { black(k, '#bcae90'); mo(k, 18, (ctx) => { P(ctx, '#2a2018', 0, () => ctx.rect(1250, 200, 420, 1100)); P(ctx, '#7a4434', 0, () => ctx.rect(-300, -300, 2520, 380)); P(ctx, '#a89a84', 0, () => ctx.rect(-300, 980, 2520, 400)); }); },
  doi: (k) => { const { ctx } = k, g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#9ab4c0'); g.addColorStop(0.55, '#d8d4c4'); g.addColorStop(0.56, '#d8c49a'); g.addColorStop(1, '#c8b488'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 1700); mo(k, 16, (c) => { for (const x of [420, 640, 1330, 1560]) P(c, '#3e5a3a', 0, () => c.ellipse(x, 380, 90, 260, 0, 0, TAU)); P(c, '#5a7a84', 0, () => c.rect(-300, 560, 2520, 50)); }); },
  chieu: (k) => { const { ctx } = k, g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#3e3e5a'); g.addColorStop(0.6, '#d89a68'); g.addColorStop(0.61, '#4a5a68'); g.addColorStop(0.72, '#4a5a68'); g.addColorStop(0.73, '#a89070'); g.addColorStop(1, '#8a7658'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 1700); mo(k, 14, () => quang(k, 640, 330, false, 1)); },
  dem: (k) => { black(k, '#1a130d'); const { ctx } = k, g = ctx.createRadialGradient(640, 520, 20, 640, 520, 700); g.addColorStop(0, 'rgba(255,180,90,0.35)'); g.addColorStop(1, 'rgba(255,180,90,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 1700); },
};
function mat(k, pre, o = {}) {
  const bg = NEN[o.bg]; if (bg) bg(k); else black(k, o.bg ?? '#141019');
  zoom(k, 960, 430, o.z ?? 2.3, () => { const info = ch(k, 960, 860, o.h ?? 560, { ...pre, view: o.view ?? 'front', flip: o.flip, arms: o.arms ?? 'chest', face: o.face ?? 'calm', tears: o.tears ?? 0, talk: o.talk ?? 0, look: o.look ?? 0, tilt: o.tilt ?? 0, shadow: false }); o.fn?.(info); });
  shade(k, o.a ?? 0.4, o.lights ?? [{ x: 960, y: 450, r: 760, warm: o.warm ?? 0.6 }], { vig: 0.6 });
}

// ---------- buồng bà ban đêm (buongBa của chung.js + đèn dầu + trăng qua cửa sổ) ----------
const BA_NQ = { hair: '#b8b2a8', top: '#4e5a66', blanket: '#6a4a4a' };
const DEN = { x: BUONG.lamp.x, y: 640, r: 720, warm: 1, flicker: 1 };
function buongDem(k, o = {}, fn) {
  buongBa(k, { time: o.time ?? 'night', net: o.net ?? 0.25, goi: o.goi ?? {} }, fn);
  if (o.time === 'storm') muaCua(k, 1);
  shade2(k, o.a ?? 0.7, [DEN, { x: 1090, y: 300, r: 460 }, ...(o.lights ?? [])], { vig: 0.55 });
}
// Tôi nằm phía ngoài (đầu bên trái), gối riêng, chăn đắp. Tâm đầu ≈ (TN.x − 177, TN.y).
const TN = { x: 1120, y: 744, h: 260 };
function toiNam(k, o = {}) {
  goiEn(k, TN.x - 185, 802, 0.55, {});
  lie(k, TN.x, TN.y, TN.h, { ...TOI, face: o.face ?? 'sleep', talk: o.talk ?? 0, look: o.look ?? 0 });
  chanDap(k, TN.x - 128, TN.x + 34, 798, '#6a5a7a', 112);
}
const baNam = (k, o = {}) => namQuay(k, BUONG.ba, 795, 300, { ...BA_NQ, ...o });

// ---------- bà ngồi ở mép giường trước tấm gương (gương có phản chiếu) ----------
// o.pre preset · o.face · o.arms (tay thật) · o.armsR (tay trong gương) · o.after(info, so) vẽ thêm (lược, trâm…) · o.storm
const TG = { x: 800, seat: 826, h: 330, g: { x: 1100, y: 560, s: 1.05 }, lamp: { x: 1300, y: 780 } };
function truocGuong(k, o = {}) {
  const { ctx } = k, d = o.dk ?? 0.35, pre = o.pre ?? BA_T;
  vach(k, d);
  P(ctx, dk('#6a4428', d), 3.5, () => ctx.rect(-300, 832, 1150, 40)); P(ctx, dk('#5a3820', d), 3, () => ctx.rect(812, 872, 22, G - 872));
  P(ctx, dk('#c8b890', d), 2.5, () => ctx.rect(-290, 820, 1130, 14));
  goiEn(k, 430, 822, 0.8, {});
  P(ctx, dk('#5a3e28', d), 3, () => ctx.rect(TG.lamp.x - 70, TG.lamp.y, 140, 18)); for (const lx of [TG.lamp.x - 60, TG.lamp.x + 48]) P(ctx, dk('#4e3424', d), 2.5, () => ctx.rect(lx, TG.lamp.y + 18, 12, G - TG.lamp.y - 18));
  denDau(k, TG.lamp.x, TG.lamp.y, 0.8, 1);
  const inside = () => {
    ctx.fillStyle = '#2e2218'; ctx.fillRect(-140, -190, 280, 380);
    const lg = ctx.createRadialGradient(80, -20, 10, 80, -20, 200); lg.addColorStop(0, 'rgba(255,190,100,0.35)'); lg.addColorStop(1, 'rgba(255,190,100,0)'); ctx.fillStyle = lg; ctx.fillRect(-140, -190, 280, 380);
    P(ctx, '#4a3020', 2, () => ctx.rect(-140, 104, 280, 22)); P(ctx, '#8a7a58', 2, () => ctx.rect(-140, 96, 280, 10));
    goiEn(k, -78, 100, 0.34, {});
    ch(k, 30, 190, 250, { ...pre, view: 'front', action: 'sit', arms: o.armsR ?? 'hold', face: o.face ?? 'calm', tilt: 0, shadow: false });
    o.afterR?.();
  };
  guong(k, TG.g.x, TG.g.y, TG.g.s, { dk: d * 0.4, inside: o.reflect === false ? null : inside, glint: 0.3 });
  const so = { ...pre, view: 'side', action: 'sit', arms: o.arms ?? 'hold', face: o.face ?? 'calm', tilt: o.tilt ?? 0, shadow: false };
  const info = ch(k, TG.x, TG.seat, TG.h, so);
  o.after?.(info, so);
  shade2(k, o.a ?? 0.62, [{ x: TG.lamp.x, y: TG.lamp.y - 90, r: 820, warm: 1, flicker: 1 }, { x: 900, y: 560, r: 520 }], { vig: 0.55 });
}

// ======================================================================
// s11 — đám tang vợ ông Thìn; cả xóm phủ gương; riêng gương bà không phủ; bà Nhiêu sang mắng.
export const s11 = {
  vx: 960,
  sfx: [['wind', ['a', 0.3], 0.25], ['whoosh', ['b', -3.2], 0.3], ['heartbeat', ['b', 1.5], 0.3]],
  draw(k) {
    const a2 = split(k, 'a', 'b', 0.55);
    if (k.t < a2) { // nhà bên có tang
      soi(k, 1110, 720, 1.25, () => {
        nhaTang(k);
        ch(k, 880, 985, 300, { ...TANG_A, view: 'side', face: 'sad', arms: 'chest' });
        ch(k, 1150, 985, 330, { ...THIN_TANG, view: 'front', face: 'sad', arms: 'hold' });
        ch(k, 1390, 985, 320, { ...TANG_B, view: 'side', flip: true, face: 'sad', arms: 'down' });
        shade2(k, 0.38, [{ x: 1150, y: 700, r: 520, warm: 1 }, { x: 960, y: 260, r: 1500 }], { vig: 0.5 });
      });
      tag(k, 'CUỐI THÁNG CHÍN · 1999', 'a');
      return;
    }
    if (k.t < k.cue('b')) { // gương nhà hàng xóm phủ vải trắng
      soi(k, 960, 560, 1.3, () => { tuongVoi(k); guongXom(k, 960, 560, 1.35, tien(k, a2 + 0.9, 1.7)); shade2(k, 0.4, [{ x: 960, y: 500, r: 760 }], { vig: 0.55 }); });
      return;
    }
    if (k.t < k.cue('c')) { // riêng gương bà không phủ
      const s = lerp(1.45, 1.6, tien(k, k.cue('b'), 3));
      soi(k, BUONG.guong.x, 490, s, () => { buongBa(k, { time: 'day', lamp: false, guong: { glint: 0.6 + 0.4 * Math.sin(T(k) * 2.2) } }); shade2(k, 0.35, [{ x: 1090, y: 280, r: 900 }, { x: 360, y: 470, r: 420 }], { vig: 0.55 }); });
      return;
    }
    if (k.t < k.cue('q')) { // bà Nhiêu sang tận nhà mắng
      soi(k, 1285, 720, 1.3, () => {
        hien(k);
        ch(k, 1150, 985, 325, { ...BA, view: 'side', face: 'calm', arms: 'down' });
        ch(k, 1420, 985, 320, { ...NHIEU, view: 'side', flip: true, face: 'angry', arms: 'point', talk: !after(k, 'c', 2.2) ? 0.6 : 0 });
        ngay(k, 0.25);
      });
      return;
    }
    mat(k, BA, { bg: 'hien', face: 'calm', talk: 0.45, look: 0.3, a: 0.32 });
    quote(k, 'Gương này mà phủ lại, người nhà tôi về không thấy đường.', 'q', { color: AMBER, size: 54 });
  },
};

// s12 — ông Thìn sang uống nước; tôi ngồi ngoài hiên; "Bà vẫn nằm quay vào vách à?"; ông thở dài, về.
export const s12 = {
  vx: 960,
  sfx: [['click', ['a', 1.6], 0.25], ['creak', ['c', 2.4], 0.25]],
  draw(k) {
    const a2 = split(k, 'a', 'b', 0.5);
    const trong = (fn) => soi(k, 1000, 770, 1.5, () => { gianNgoai(k); fn(); shade2(k, 0.3, [{ x: 500, y: 620, r: 900 }, { x: 1000, y: 420, r: 900 }], { vig: 0.5 }); });
    if (k.t < a2) { // gian ngoài: hai người ngồi uống nước
      trong(() => {
        ch(k, GN.l, GN.seat, 330, { ...THIN_T, view: 'side', action: 'sit', arms: 'hold', face: 'calm' });
        ch(k, GN.r, GN.seat, 310, { ...BA, view: 'side', flip: true, action: 'sit', arms: 'hold', face: 'calm' });
      });
      return;
    }
    if (k.t < k.cue('b')) { // ngày xưa cùng một tổ thuyền (hồi tưởng)
      soi(k, 1060, 700, 1.25, () => {
        bai(k, { time: 'dawn', wind: 0.2 });
        ch(k, 900, 905, 335, { ...ONG, view: 'side', face: 'happy', arms: { r: [[11, 6], [22, 10]] }, lean: 8 });
        ch(k, 1230, 905, 335, { ...THIN_83, hat: null, view: 'side', flip: true, face: 'happy', arms: { r: [[11, 6], [22, 10]] }, lean: 8 });
        thuyen(k, 1065, 935, 1.3);
        shade2(k, 0.3, [{ x: 1200, y: 420, r: 1200, warm: 0.6 }], { vig: 0.5 });
      });
      cold(k, 0.8);
      return;
    }
    if (k.t < k.cue('q')) { // tôi ngồi ngoài hiên, trong cửa là hai người lớn
      soi(k, 1000, 720, 1.25, () => {
        hien(k, { inside: () => {
          const { ctx } = k; const g = ctx.createRadialGradient(1150, 760, 10, 1150, 760, 240); g.addColorStop(0, 'rgba(200,170,120,0.35)'); g.addColorStop(1, 'rgba(200,170,120,0)'); ctx.fillStyle = g; ctx.fillRect(1040, 420, 220, 560);
          P(ctx, '#3a2818', 2, () => ctx.rect(1118, 838, 64, 10));
          ch(k, 1092, 880, 190, { ...THIN_T, view: 'side', action: 'sit', arms: 'hold', face: 'calm', vw: 0 });
          ch(k, 1210, 880, 180, { ...BA, view: 'side', flip: true, action: 'sit', arms: 'hold', face: 'calm', vw: 0 });
          ctx.fillStyle = 'rgba(20,14,10,0.35)'; ctx.fillRect(1040, 420, 220, 560);
        } });
        ch(k, 840, 990, 262, { ...TOI, view: 'front', action: 'sit', face: 'calm', arms: 'hold', look: 0.9 });
        ngay(k, 0.22);
      });
      return;
    }
    // ông Thìn hỏi khẽ; bà không trả lời; ông thở dài, đứng dậy về
    const up = k.cue('c', 1.9), p = tien(k, up + 0.4, 2.6, 'linear');
    trong(() => {
      if (k.t < up) ch(k, GN.l, GN.seat, 330, { ...THIN_T, view: 'side', action: 'sit', arms: 'hold', face: 'sad', lean: 6, talk: after(k, 'q') && !after(k, 'c') ? 0.35 : 0 });
      else ch(k, lerp(GN.l - 30, 470, p), G + 4, 335, { ...THIN_T, view: 'side', flip: true, action: p > 0 && p < 1 ? 'walk' : 'stand', face: 'sad', arms: 'back' });
      ch(k, GN.r, GN.seat, 310, { ...BA, view: 'side', flip: true, action: 'sit', arms: 'hold', face: after(k, 'c') ? 'sad' : 'blank', tilt: 8 });
    });
    quote(k, 'Bà vẫn nằm quay vào vách à?', 'q', { size: 58, until: 'c' });
  },
};

// s13 — ở giếng, bà Nhiêu kể nhỏ với mấy bà trong xóm; thấy tôi, im bặt, quay đi.
export const s13 = {
  vx: 960,
  sfx: [['drip', ['a', 0.8], 0.3], ['stinger', ['c', 0.2], 0.3]],
  draw(k) {
    const xom = (o = {}) => {
      gieng(k);
      ch(k, 1190, 968, 315, { ...XOM_B, view: 'side', flip: !o.away, face: o.fb ?? 'calm', arms: 'hold' });
      ch(k, 1040, 968, 305, { ...XOM_A, view: 'side', flip: !o.away, face: o.fa ?? 'calm', arms: 'chest', lean: o.lean ?? 0 });
      ch(k, 800, 968, 320, { ...NHIEU, view: 'side', flip: !!o.nflip, face: o.fn ?? 'smug', arms: 'chest', lean: o.nlean ?? 0, talk: o.talk ?? 0 });
    };
    if (k.t < k.cue('b')) { // ra giếng
      const p = tien(k, 0.2, 3.4, 'linear'), x = lerp(400, 610, p);
      soi(k, 900, 720, 1.1, () => {
        xom({ talk: 0.4 });
        const o = { ...TOI, view: 'side', action: p > 0 && p < 1 ? 'walk' : 'stand', arms: 'down', face: 'calm' };
        ch(k, x, 972, 262, o); const [hx, hy] = dp(x, 972, 262, o, 5, -16); xo(k, hx, hy - 30, 0.7);
        ngay(k, 0.2);
      });
      return;
    }
    if (k.t < k.cue('c')) { // "Đêm ông Lưu đi, cả xóm nghe hai ông bà cãi nhau to lắm."
      soi(k, 1000, 720, 1.35, () => { xom({ talk: after(k, 'q') ? 0.6 : 0.25, nlean: 4, lean: 0, fa: after(k, 'q', 1.2) ? 'shock' : 'calm', fb: after(k, 'q', 1.6) ? 'sad' : 'calm' }); ngay(k, 0.22); });
      quote(k, 'Đêm ông Lưu đi, cả xóm nghe hai ông bà cãi nhau to lắm.', 'q', { size: 52 });
      return;
    }
    const turn = k.cue('c', 1.4);
    soi(k, 860, 720, 1.15, () => {
      if (k.t < turn) xom({ nflip: true, fn: 'shock', fa: 'shock', fb: 'shock' });
      else xom({ away: true, fn: 'blank', fa: 'blank', fb: 'blank' });
      const o = { ...TOI, view: 'side', arms: 'down', face: after(k, 'c', 1.8) ? 'sad' : 'calm' };
      ch(k, 610, 972, 262, o); const [hx, hy] = dp(610, 972, 262, o, 5, -16); xo(k, hx, hy - 30, 0.7);
      ngay(k, 0.24);
    });
  },
};

// s13b — tối, tôi hỏi bà; "Bà sợ." · "Sợ nhìn vào gương, chỉ thấy có một mình." (bà ngồi trước gương, trong gương chỉ một mình bà)
export const s13b = {
  vx: 960,
  sfx: [['heartbeat', ['q2', 0.2], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) { // tôi nằm hỏi bà
      soi(k, 1185, 710, 1.35, () => buongDem(k, {}, () => { toiNam(k, { face: 'calm', talk: 0.35, look: 0.6 }); baNam(k); }));
      return;
    }
    if (k.t < k.cue('q2')) { // bà im rất lâu, rồi nói rất nhỏ; tôi hỏi bà sợ gì
      const s = lerp(1.9, 2.3, tien(k, k.cue('b'), 3.6));
      soi(k, 1530, 720, s, () => buongDem(k, { lights: [{ x: 1480, y: 720, r: 380 }] }, () => baNam(k)));
      quote(k, 'Bà sợ.', 'q', { size: 62 });
      return;
    }
    soi(k, 990, 600, lerp(1.2, 1.32, tien(k, k.cue('q2'), 3)), () => truocGuong(k, { pre: BA_T, face: 'sad', arms: 'hold', tilt: 4 }));
    quote(k, 'Sợ nhìn vào gương, chỉ thấy có một mình.', 'q2', { color: COLD, size: 56 });
  },
};

// ======================================================================
// s14 — CHƯƠNG 3 "Mộ Gió": sang nhà ông Thìn; ra đồi cát; mộ gió giữa bãi phi lao; cận bia gỗ.
const MG = { x: 1180, y: 945, s: 1.25 };
export const s14 = {
  vx: 960,
  sfx: [['wind', ['b', 0.3], 0.35], ['wind', ['c', 2.5], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) { // ông Thìn vá lưới ngoài hiên, tôi đứng hỏi
      soi(k, 1040, 720, 1.3, () => {
        hien(k, { wall: '#b8b0a0', win: [480, 700] });
        luoiDong(k, 1280, 1000, 1.0);
        ch(k, 1150, 992, 320, { ...THIN_T, view: 'side', flip: true, action: 'sit', arms: 'hold', face: 'calm' });
        ch(k, 900, 985, 262, { ...TOI, view: 'side', arms: 'down', face: 'calm', talk: after(k, 'a', 3.2) ? 0.35 : 0 });
        ngay(k, 0.22);
      });
      if (k.t < k.cue('a', 3)) chapter(k, 3, 'Mộ Gió');
      return;
    }
    const b1 = k.cue('b', 2.4), b2 = k.cue('b', 4.95);
    if (k.t < b1) { // ông Thìn dắt tôi ra đồi cát
      const p = tien(k, k.cue('b'), b1 - k.cue('b') + 0.4, 'linear'), x = lerp(760, 1180, p);
      soi(k, x - 90, 700, 1.2, () => {
        doiCat(k, { time: 'day', wind: 0.35 });
        ch(k, x, 952, 335, { ...THIN, view: 'side', action: 'walk', arms: 'back', face: 'calm' });
        ch(k, x - 200, 958, 262, { ...TOI, view: 'side', action: 'walk', arms: 'down', face: 'calm' });
        ngay(k, 0.18);
      });
      return;
    }
    if (k.t < b2) { // giữa bãi phi lao, một nấm cát nhỏ
      soi(k, MG.x - 80, 700, 1.15, () => {
        doiCat(k, { time: 'day', wind: 0.35, sand: 0.6 });
        moGio(k, MG.x, MG.y, MG.s);
        ch(k, 900, 955, 335, { ...THIN, view: 'side', face: 'sad', arms: 'back' });
        ch(k, 780, 960, 262, { ...TOI, view: 'side', face: 'calm', arms: 'down' });
        ngay(k, 0.2);
      });
      return;
    }
    if (k.t < k.cue('c')) { // cận tấm bia gỗ đã mục
      const s = lerp(3.0, 3.3, tien(k, b2, 3));
      soi(k, MG.x, MG.y - 212 * MG.s, s, () => { doiCat(k, { time: 'day', wind: 0.35 }); moGio(k, MG.x, MG.y, MG.s); ngay(k, 0.24); });
      return;
    }
    const c2 = split(k, 'c', 'end', 0.55);
    if (k.t < c2) { // ông Thìn bảo: đó là mộ gió
      soi(k, 1000, 710, 1.15, () => {
        doiCat(k, { time: 'day', wind: 0.35 });
        moGio(k, MG.x, MG.y, MG.s);
        ch(k, 930, 955, 335, { ...THIN, view: 'side', flip: true, face: 'sad', arms: 'chest', talk: 0.5 });
        ch(k, 760, 960, 262, { ...TOI, view: 'side', face: 'calm', arms: 'down' });
        ngay(k, 0.2);
      });
      return;
    }
    // nấm cát vắng, gió thổi cát qua cái nón cũ: "gọi hồn về nằm đấy"
    const s = lerp(1.6, 1.8, tien(k, c2, 5));
    soi(k, MG.x, 810, s, () => { doiCat(k, { time: 'day', wind: 0.55, sand: 1 }); moGio(k, MG.x, MG.y, MG.s); catBay(k, 900, 880, 700, 80, 30, 0.6); ngay(k, 0.28); });
  },
};

// s15 — cận ông Thìn kể; "Ông không nằm đấy."; tối, bà nhìn lên tấm gương.
export const s15 = {
  vx: 960,
  sfx: [['tick', ['c', 0.4], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) { mat(k, THIN_T, { bg: 'doi', face: 'sad', talk: 0.5, a: 0.22, lights: [{ x: 960, y: 300, r: 1200 }] }); return; }
    const loi = () => quote(k, 'Ông không nằm đấy.', 'q', { color: AMBER, size: 60, until: k.cue('c', 1.4) });
    if (k.t < k.cue('c')) {
      mat(k, BA, { bg: 'hien', face: 'blank', talk: after(k, 'q') ? 0.45 : 0, look: -0.6, a: 0.3 });
      loi();
      return;
    }
    loi();
    // tối ấy: tôi hỏi; bà nhìn lên tấm gương, không nói gì
    const c2 = k.cue('c', 1.9);
    soi(k, 600, 600, 1.15, () => {
      buongBa(k, { time: 'night', guong: { glint: 0.5 } }, () => {
        ch(k, 905, 792, 255, { ...TOI, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'hold', talk: k.t < c2 ? 0.35 : 0 });
        ch(k, 770, 794, 300, { ...BA_T, view: 'side', flip: true, action: 'sit', face: 'sad', arms: 'hold', tilt: k.t > c2 ? -9 : 0 });
      });
      shade2(k, 0.66, [DEN, { x: 380, y: 470, r: 420 }, { x: 830, y: 640, r: 380 }], { vig: 0.55 });
    });
  },
};

// ======================================================================
// s16 — (hồi tưởng 1983) chiều trời có quầng, ba thuyền; "để mai"; gần nửa đêm ông vác lưới ra thuyền một mình.
export const s16 = {
  vx: 960,
  sfx: [['wind', ['a', 3], 0.3], ['wind', 'c', 0.3], ['creak', ['c', 3.5], 0.25]],
  draw(k) {
    const a2 = k.cue('a', 6.7);
    if (k.t < a2) { // ba thuyền nằm trên bãi
      const x = lerp(900, 1080, tien(k, 0.4, a2 - 0.4));
      soi(k, x, 740, 1.25, () => {
        bai(k, { time: 'dusk', halo: [1250, 250], wind: 0.35 });
        thuyen(k, 990, 880, 0.85, { mui: true }); thuyen(k, 700, 935, 1.05); thuyen(k, 1300, 940, 1.05, { flip: true });
        luoi(k, 640, 868, 0.55); luoi(k, 1340, 872, 0.55);
        shade2(k, 0.38, [{ x: 1250, y: 250, r: 900, warm: 0.6 }], { vig: 0.5 });
      });
      cold(k);
      tag(k, 'MƯỜI HAI THÁNG MƯỜI · 1983', 'a');
      return;
    }
    if (k.t < k.cue('b')) { // trời có quầng, gió đổi hướng
      const s = lerp(1.25, 1.4, tien(k, a2, 4));
      soi(k, 1260, 420, s, () => { bai(k, { time: 'dusk', halo: [1250, 250], wind: 0.9 }); phiLao(k, 1560, 820, 1.2, 0.9, 0.2); shade2(k, 0.4, [{ x: 1250, y: 250, r: 800, warm: 0.6 }], { vig: 0.5 }); });
      cold(k);
      return;
    }
    if (k.t < k.cue('c')) { // ông bảo ông Thìn: để mai
      soi(k, 1030, 720, 1.3, () => {
        bai(k, { time: 'dusk', halo: [1250, 250], wind: 0.6 });
        thuyen(k, 1050, 905, 0.85, { dk: 0.1 });
        ch(k, 900, 962, 335, { ...ONG, view: 'side', face: 'sad', arms: after(k, 'q') ? { r: [[14, -6], [30, -22]] } : 'down', talk: after(k, 'q') ? 0.55 : 0 });
        ch(k, 1160, 962, 335, { ...THIN_83, view: 'side', flip: true, face: 'calm', arms: 'down' });
        shade2(k, 0.42, [{ x: 1250, y: 250, r: 900, warm: 0.6 }, { x: 1030, y: 760, r: 500 }], { vig: 0.5 });
      });
      cold(k);
      quote(k, 'Trời này không đi được, để mai.', 'q', { size: 56 });
      return;
    }
    // gần nửa đêm: ông vác lưới ra thuyền một mình
    const p = tien(k, k.cue('c', 0.2), 3.8, 'linear'), x = lerp(690, 1010, p);
    soi(k, 1000, 720, 1.25, () => {
      bai(k, { time: 'night', halo: [1180, 380], wind: 0.5 });
      thuyen(k, 1270, 945, 1.0, { dk: 0.2 });
      const o = { ...ONG, view: 'side', action: p > 0 && p < 1 ? 'walk' : 'stand', arms: { r: [[8, -6], [0, -16]] }, face: 'blank' };
      const [lx, ly, s] = dp(x, 962, 335, o, -12, -40); luoi(k, lx, ly, s * 0.3, 0.2);
      ch(k, x, 962, 335, o);
      shade2(k, 0.62, [{ x: 1180, y: 380, r: 760 }, { x: 960, y: 860, r: 700 }], { vig: 0.55 });
    });
    cold(k);
  },
};

// s17 — (hồi tưởng) sáng bão vào; hai thuyền về, chỗ thuyền ông trống; vớt mái chèo + cái nón; về hiện tại: ông Thìn.
export const s17 = {
  vx: 960,
  sfx: [['thunder', ['a', 0.3], 0.4], ['wind', 'a', 0.45], ['wind', 'b', 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) { // bão vào: hai thuyền về kịp, cọc thuyền ông trống
      const [x, y, s] = cam(k, [['a', 1040, 700, 1.15], [['a', 2.4], 1040, 700, 1.15], ['b', 1300, 760, 1.5]]);
      soi(k, x, y, s, () => {
        bai(k, { time: 'storm', wind: 1, wash: 880 });
        thuyen(k, 780, 950, 1.1, { dk: 0.25, rot: -0.04, mui: true }); thuyen(k, 1060, 925, 0.95, { dk: 0.25, rot: 0.03 });
        coc(k, 1320, 955, 1.1, 0.2);
        shade2(k, 0.45, [{ x: 960, y: 300, r: 1400 }], { vig: 0.55 });
      });
      bao(k, 0.9, k.cue('a', 0.3));
      cold(k, 0.8);
      return;
    }
    if (k.t < k.cue('c')) { // ba ngày tìm: chỉ vớt được mái chèo và cái nón
      const s = lerp(1.3, 1.45, tien(k, k.cue('b'), 6));
      soi(k, 1040, 770, s, () => { boUot(k); maiCheo(k, 860, 915, 1.05, -0.1); nonNam(k, 1220, 915, 0.75, -0.12); shade2(k, 0.3, [{ x: 1000, y: 400, r: 1300 }], { vig: 0.5 }); });
      cold(k, 0.8);
      tag(k, 'BA NGÀY SAU', 'b');
      return;
    }
    mat(k, THIN_T, { bg: 'doi', face: 'sad', talk: 0.5, tilt: 4, a: 0.28, lights: [{ x: 960, y: 300, r: 1100 }] });
    quote(k, 'Ông ấy đã bảo để mai. Tôi không hiểu sao nửa đêm ông ấy lại đi.', 'q', { size: 50 });
  },
};

// s17b — (hồi tưởng) đêm 1983: ông Thìn kéo thuyền lên, ông Lưu đẩy thuyền xuống nước một mình; gọi to; ông vẫy tay;
// ngọn đèn bão trên mũi thuyền nhỏ dần rồi tắt.
export const s17b = {
  vx: 960,
  tail: 1.6,
  sfx: [['wind', 'a', 0.3], ['wind', ['c', 2.6], 0.25]],
  draw(k) {
    const DEM = { time: 'night', halo: [1340, 250], wind: 0.5 };
    const DAY = { r: [[12, 2], [24, 4]], l: [[12, 6], [24, 8]] }; // hai tay đẩy đuôi thuyền
    const sang = (lp, r = 380) => [{ x: 1340, y: 250, r: 760 }, { x: 960, y: 860, r: 700 }, { x: lp[0], y: lp[1], r, warm: 1, flicker: 1 }];
    // vẽ lại ngọn đèn sau cold(): giữ màu ấm duy nhất giữa đêm xanh
    const den = (c, lp, sc, lit) => soi(k, c[0], c[1], c[2], () => denBao(k, lp[0], lp[1], sc, lit));
    const a2 = k.cue('a', 5.8);
    if (k.t < a2) { // ông Thìn ra bến kéo thuyền mình lên cao
      soi(k, 1000, 720, 1.25, () => {
        bai(k, DEM);
        thuyen(k, 1220, 950, 1.0, { dk: 0.25, flip: true });
        const o = { ...THIN_83, view: 'side', flip: true, face: 'calm', arms: 'chest', lean: 14 };
        const [rx, ry] = dp(840, 962, 335, o, -2, -36); ctxLine(k, rx, ry, 1030, 862);
        ch(k, 840, 962, 335, o);
        shade2(k, 0.6, sang([1190, 900], 1), { vig: 0.55 });
      });
      cold(k, 0.8);
      return;
    }
    if (k.t < k.cue('b')) { // ông Lưu đẩy thuyền xuống nước, một mình
      const p = tien(k, a2, 3.6, 'linear'), bx = lerp(1080, 1150, p), C = [1000, 720, 1.25];
      let lp;
      soi(k, ...C, () => {
        bai(k, { ...DEM, wash: 935 });
        ch(k, bx - 250, 962, 335, { ...ONG, view: 'side', face: 'blank', arms: DAY, lean: 18, action: p > 0 && p < 1 ? 'walk' : 'stand' });
        lp = thuyen(k, bx, 950, 1.0, { dk: 0.2, lamp: 1 });
        nuocPhu(k, bx - 230, bx + 240, 936, 0.55, '#24323c');
        shade2(k, 0.6, sang(lp), { vig: 0.55 });
      });
      cold(k, 0.8); den(C, lp, 0.9, 1);
      return;
    }
    if (k.t < k.cue('c')) { // ông Thìn gọi to: "Trời quầng thế này, đi đâu?"
      const C = [990, 700, 1.2]; let lp;
      soi(k, ...C, () => {
        bai(k, { ...DEM, wash: 915 });
        ch(k, 1040, 880, 250, { ...ONG, view: 'side', face: 'blank', arms: DAY, lean: 16, vw: 0 });
        lp = thuyen(k, 1190, 872, 0.7, { dk: 0.25, lamp: 1 });
        nuocPhu(k, 1000, 1400, 862, 0.55, '#24323c');
        ch(k, 760, 962, 335, { ...THIN_83, view: 'side', face: 'fear', arms: { r: [[14, 0], [25, -14]] }, talk: after(k, 'q') ? 0.7 : 0 });
        shade2(k, 0.6, sang(lp, 300), { vig: 0.55 });
      });
      cold(k, 0.8); den(C, lp, 0.68, 1);
      quote(k, 'Trời quầng thế này, đi đâu?', 'q', { size: 58 });
      return;
    }
    const c2 = k.cue('c', 2.6);
    if (k.t < c2) { // ông giơ tay vẫy, trên thuyền ngoài khơi
      const p = tien(k, k.cue('c'), 3.4, 'linear'), bx = lerp(1060, 1140, p), C = [1040, 620, 1.3]; let lp;
      soi(k, ...C, () => {
        bai(k, DEM);
        ch(k, bx - 40, 690, 300, { ...ONG, view: 'side', flip: true, face: 'blank', arms: { r: [[14, -8], [27, -30]] } });
        lp = thuyen(k, bx, 728, 0.9, { dk: 0.2, lamp: 1 });
        nuocPhu(k, bx - 300, bx + 300, 716, 0.9, '#1e2a30', 40);
        shade2(k, 0.6, sang(lp), { vig: 0.55 });
      });
      cold(k, 0.8); den(C, lp, 0.81, 1);
      return;
    }
    // biển đêm rộng: ngọn đèn bão nhỏ dần, rồi tắt
    const u = tien(k, c2, Math.max(1, k.cue('end') - c2 + 0.2), 'out'), off = 1 - tien(k, k.cue('end', -0.5), 1.1, 'in');
    const C = [1000, 520, 1.1], lx = lerp(1020, 1110, u), ly = lerp(700, 584, u), sc = lerp(0.42, 0.07, u);
    soi(k, ...C, () => {
      bai(k, DEM);
      const { ctx } = k;
      ctx.save(); ctx.globalAlpha = off; P(ctx, '#0a0e14', 0, () => ctx.ellipse(lx - 10 * sc / 0.42, ly + 120 * sc, 190 * sc, 30 * sc, 0, 0, TAU)); ctx.restore();
      shade2(k, 0.62, [{ x: 1340, y: 250, r: 760 }, { x: lx, y: ly, r: 40 + 260 * off * (1 - u * 0.6), warm: 1, flicker: 1 }], { vig: 0.55 });
    });
    cold(k, 0.8);
    soi(k, ...C, () => {
      if (off <= 0) return;
      const { ctx } = k; ctx.save(); ctx.globalAlpha = 0.4 * off; P(ctx, '#ffc070', 0, () => ctx.ellipse(lx, ly + 30 + 90 * sc, 5, 46 * (1 - u * 0.6), 0, 0, TAU)); ctx.restore();
      denBao(k, lx, ly, sc, off * (0.85 + 0.15 * Math.sin(T(k) * 9)));
    });
  },
};
// dây kéo thuyền từ tay ông Thìn ra mũi thuyền
function ctxLine(k, x0, y0, x1, y1) { const { ctx } = k; ctx.strokeStyle = '#a89470'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 30, x1, y1); ctx.stroke(); }

// s18 — tôi đi về trên đồi cát lúc chiều; câu hỏi người xem trên tấm gương trong buồng tối.
export const s18 = {
  vx: 960,
  sfx: [['wind', ['a', 0.3], 0.25], ['heartbeat', ['b', 0.4], 0.3]],
  draw(k) {
    if (k.t < k.cue('a', 5.0)) { // đi về trên đồi cát, chiều
      const p = tien(k, 0.2, k.cue('a', 5.4), 'linear'), x = lerp(1280, 820, p);
      soi(k, x - 40, 710, 1.25, () => {
        doiCat(k, { time: 'dusk', wind: 0.4 });
        moGio(k, 1560, 930, 0.8, { dk: 0.2 });
        ch(k, x, 958, 265, { ...TOI, view: 'side', flip: true, action: 'walk', face: 'sad', arms: 'down' });
        shade2(k, 0.45, [{ x: 1500, y: 450, r: 1200, warm: 0.8 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < k.cue('b')) { // ông bà cãi nhau chuyện gì?
      mat(k, TOI, { bg: 'chieu', face: 'sad', tilt: 5, look: -0.4, a: 0.35, lights: [{ x: 700, y: 380, r: 900, warm: 0.8 }] });
      return;
    }
    soi(k, 960, 540, lerp(1.0, 1.18, tien(k, k.cue('b'), 6)), () => { vach(k, 0.5); guong(k, 960, 480, 1.6, { dk: 0.3, glint: 0.35 + 0.2 * Math.sin(T(k) * 1.5) }); shade2(k, 0.78, [{ x: 960, y: 500, r: 560 }], { vig: 0.6 }); });
    quote(k, 'Hỏi thẳng bà, hay để bà giữ bí mật?', 'b', { color: AMBER, size: 58 });
  },
};

// ======================================================================
// s19 — CHƯƠNG 4 "Đêm Giỗ Có Bão": mâm cơm giỗ; bát cơm + đôi đũa ở chỗ giữa; chiều trời quầng, đài báo bão; bà đứng ở cửa.
export const s19 = {
  vx: 960,
  tail: 1.5,
  sfx: [['gong', ['a', 0.5], 0.3], ['wind', ['b', 0.2], 0.35], ['click', ['b', 2.4], 0.3], ['wind', ['c', 0.4], 0.35]],
  draw(k) {
    const a2 = k.cue('a', 3.6);
    if (k.t < a2) { // mâm cơm giỗ
      soi(k, 960, 700, 1.25, () => {
        gianTho(k);
        mam(k, 1040, 965, 0.8);
        ch(k, 780, 975, 300, { ...BA, view: 'side', action: 'kneel', face: 'calm', arms: { r: [[10, 4], [20, 6]] } });
        shade2(k, 0.5, [{ x: 760, y: 520, r: 420, warm: 1, flicker: 1 }, { x: 1160, y: 520, r: 420, warm: 1, flicker: 1 }, { x: 960, y: 700, r: 800 }], { vig: 0.55 });
      });
      if (k.t < k.cue('a', 3)) chapter(k, 4, 'Đêm Giỗ Có Bão');
      tag(k, 'MƯỜI HAI THÁNG MƯỜI · 1999', k.cue('a', 3));
      return;
    }
    if (k.t < k.cue('b')) { // thêm một bát cơm, một đôi đũa ở đầu giường, ngay chỗ giữa
      const s = lerp(1.7, 1.9, tien(k, a2, 4));
      soi(k, BUONG.mid, 700, s, () => { buongBa(k, { time: 'dawn', lamp: false }, () => batCom(k, BUONG.mid + 120, 790, 0.8, tien(k, a2 + 0.3, 0.8))); shade2(k, 0.42, [{ x: 1090, y: 280, r: 800 }, { x: BUONG.mid, y: 720, r: 420 }], { vig: 0.55 }); });
      tag(k, 'MƯỜI HAI THÁNG MƯỜI · 1999', k.cue('a', 3));
      return;
    }
    const b2 = k.cue('b', 2.5);
    if (k.t < b2) { // chiều, trời có quầng, gió đổi hướng
      soi(k, 1380, 470, 1.2, () => { langBien(k, { time: 'dusk', halo: true, wind: 0.8 }); shade2(k, 0.35, [{ x: 1500, y: 200, r: 900, warm: 0.6 }], { vig: 0.5 }); });
      return;
    }
    if (k.t < k.cue('c')) { // đài báo bão vào bờ lúc nửa đêm
      soi(k, 1000, 640, 1.5, () => {
        vach(k, 0.3);
        P(k.ctx, '#5a3e28', 3, () => k.ctx.rect(760, 820, 420, 20));
        dai(k, 960, 750, 1.05, 1); denDau(k, 1120, 820, 0.7, 1);
        shade2(k, 0.6, [{ x: 1120, y: 740, r: 520, warm: 1, flicker: 1 }, { x: 960, y: 700, r: 420 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < k.cue('q')) { // bà đứng ở cửa nhìn ra biển rất lâu
      soi(k, 1000, 700, 1.2, () => { cuaNha(k); ch(k, 1235, 975, 320, { ...BA, view: 'side', flip: true, face: 'sad', arms: 'down' }); shade2(k, 0.4, [{ x: 760, y: 330, r: 900, warm: 0.6 }, { x: 1235, y: 760, r: 360, warm: 0.6 }], { vig: 0.55 }); });
      return;
    }
    mat(k, BA, { bg: 'chieu', face: 'sad', talk: 0.45, look: -0.5, a: 0.32, lights: [{ x: 700, y: 400, r: 900, warm: 0.7 }] });
    quote(k, 'Y như năm ấy.', 'q', { color: AMBER, size: 62 });
  },
};

// s20 — đêm bão: bà chèn cửa, thắp đèn, nằm quay vào vách; "ngủ đi" hai lần; tôi nằm mắt mở thao láo.
export const s20 = {
  vx: 960,
  sfx: [['wind', 'a', 0.45], ['knock', ['a', 1.6], 0.3], ['creak', ['a', 2.1], 0.3], ['wind', 'c', 0.4]],
  draw(k) {
    const a1 = k.cue('a', 2.4), a2 = k.cue('a', 3.9);
    if (k.t < a1) { // gió rít, bà chèn cửa
      const p = tien(k, k.cue('a', 1.3), 1.1);
      soi(k, 1010, 640, 1.2, () => {
        cuaTrong(k, { bar: p });
        const o = { ...BA_T, view: 'side', flip: true, face: 'calm', arms: { r: [[10, 2], [20, 0]], l: [[10, 4], [20, 2]] }, lean: 6 };
        ch(k, lerp(1330, 1250, p), G + 2, 320, o);
        shade2(k, 0.72, [{ x: 960, y: 600, r: 620 }, { x: 1400, y: 560, r: 420, warm: 0.6 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < a2) { // thắp đèn dầu
      const lit = tien(k, a1 + 0.35, 0.7), { ctx } = k;
      soi(k, 960, 620, 2.0, () => {
        vach(k, 0.5);
        P(ctx, '#5a3e28', 3, () => ctx.rect(800, 720, 320, 20));
        denDau(k, 960, 720, 1.2, lit);
        if (lit < 1) { const mx = lerp(1060, 990, tien(k, a1, 0.5)), my = 610; ctx.strokeStyle = '#d8c8a0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + 40, my + 24); ctx.stroke(); P(ctx, '#ffb040', 0, () => ctx.ellipse(mx - 2, my - 6, 5, 10, 0, 0, TAU)); }
        shade2(k, 0.84 - 0.2 * lit, [{ x: 960, y: 590, r: 120 + 420 * lit, warm: 1, flicker: 1 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // nằm quay mặt vào vách; ngủ đi — một lần cho tôi, một lần cho chỗ giữa
      const [x, y, s] = cam(k, [[a2, 1250, 690, 1.0], [['b', 0.6], 1250, 690, 1.0], [['b', 1.3], 1000, 700, 1.45], [['b', 1.9], 1000, 700, 1.45], [['b', 2.6], 1240, 740, 1.75]]);
      soi(k, x, y, s, () => buongDem(k, { time: 'storm' }, () => { toiNam(k, { face: after(k, 'b', 1.0) ? 'calm' : 'sleep', look: 0.6 }); baNam(k); }));
      quote(k, 'Ngủ đi.', k.cue('b', 1.0), { size: 58, until: 'c' });
      return;
    }
    // tôi nằm phía ngoài, mắt mở thao láo, nghe biển gầm sau đồi cát
    const s = lerp(2.3, 2.6, tien(k, k.cue('c'), 5));
    soi(k, TN.x - 150, TN.y + 10, s, () => buongDem(k, { time: 'storm', lights: [{ x: TN.x - 177, y: TN.y, r: 300 }] }, () => { toiNam(k, { face: 'fear', look: 0.8 }); baNam(k); }));
  },
};

// s20b — trước khi lên giường: bà chải tóc trước gương, búi lại, cài trâm bạc; mặc áo cánh xanh nhạt sờn vai (áo cưới).
export const s20b = {
  vx: 960,
  sfx: [['sparkle', ['a', 4.9], 0.3], ['creak', ['b', 0.3], 0.3]],
  draw(k) {
    const a2 = k.cue('a', 3.6);
    const ve = (pre, extra = {}) => truocGuong(k, { pre, face: 'calm', ...extra });
    if (k.t < a2) { // chải tóc rất lâu
      const u = (Math.sin(T(k) * 2.2) + 1) / 2, hand = [lerp(-25, -31, u), lerp(-22, 14, u)], elbow = [-12, 8];
      soi(k, 990, 600, 1.2, () => ve(BA_XOA, {
        arms: { r: [elbow, hand] }, armsR: { r: [[12, -8], [14, lerp(-26, -12, u)]] },
        after: (info, so) => { const [x, y, s] = dp(TG.x, TG.seat, TG.h, so, 1 + hand[0], -42 + hand[1]); luoc(k, x, y, s * 0.22, 1.4); },
      }));
      return;
    }
    if (k.t < k.cue('b')) { // búi lại tóc, cài trâm bạc
      const so = { ...BA_T, view: 'side', action: 'sit' }, [bx, by] = dp(TG.x, TG.seat, TG.h, so, -0.95 * 20, dau(so) + 0.62 * 20);
      const g = tien(k, k.cue('a', 4.8), 0.5) * (0.6 + 0.4 * Math.sin(T(k) * 5));
      const s = lerp(2.4, 2.7, tien(k, a2, 5));
      soi(k, bx + 40, by - 20, s, () => ve(BA_T, { arms: 'hold', after: () => tram(k, bx + 2, by - 2, 0.55, -0.6, g) }));
      return;
    }
    const b2 = k.cue('b', 2.5);
    if (k.t < b2) { // mở hòm lấy cái áo cánh xanh nhạt
      const lift = tien(k, k.cue('b', 0.8), 1.2), { ctx } = k;
      soi(k, 990, 720, 1.3, () => {
        vach(k, 0.45);
        hom(k, 1120, 975, 0.95, 1, { ao: lift < 0.2 });
        const o = { ...BA_T, view: 'side', action: 'kneel', face: 'calm', arms: { r: [[12, lerp(4, -4, lift)], [24, lerp(8, -12, lift)]] } };
        ch(k, 880, 985, 300, o);
        if (lift >= 0.2) { const [x, y, s] = dp(880, 985, 300, o, 26, lerp(-34, -54, lift)); aoCanh(k, x + 34, y - 6, s * 0.32); }
        shade2(k, 0.6, [{ x: 760, y: 600, r: 620, warm: 1, flicker: 1 }, { x: 1080, y: 760, r: 420 }], { vig: 0.55 });
        void ctx;
      });
      return;
    }
    if (k.t < k.cue('c', 1.0)) { // mặc vào: cái áo đã sờn hết vai
      const s = lerp(1.25, 1.5, tien(k, b2, 4));
      soi(k, 960, 620, s, () => ve(BA_XANH, { arms: 'chest', tilt: 6, after: (info, so) => {
        const { ctx } = k;
        for (const [ux, uy] of [[2, -44], [-6, -45]]) { const [x, y, sc] = dp(TG.x, TG.seat, TG.h, so, ux, uy); ctx.save(); ctx.globalAlpha = 0.85; P(ctx, '#ccd8e0', 0, () => ctx.ellipse(x, y, 6 * sc, 2.6 * sc, 0, 0, TAU)); ctx.strokeStyle = '#8a98a6'; ctx.lineWidth = 1.2; for (let j = -2; j <= 2; j++) { ctx.beginPath(); ctx.moveTo(x + j * 2 * sc, y - 2 * sc); ctx.lineTo(x + j * 2 * sc + 2, y + 2 * sc); ctx.stroke(); } ctx.restore(); }
      } }));
      return;
    }
    { // hồi tưởng chớp nhanh: ngày cưới 1959, cũng cái áo ấy, trước tấm gương mới treo
      soi(k, 930, 640, lerp(1.25, 1.4, tien(k, k.cue('c', 1.0), 3.5)), () => {
        vach(k, 0.1);
        guong(k, 1130, 520, 1.0, { glint: 0.7 + 0.3 * Math.sin(T(k) * 2) });
        ch(k, 770, 965, 340, { ...ONG_59, view: 'front', face: 'happy', arms: 'down' });
        ch(k, 950, 965, 320, { ...BA_59, view: 'front', face: 'happy', arms: 'hold', tilt: -6 });
        shade2(k, 0.25, [{ x: 960, y: 500, r: 1000, warm: 0.5 }], { vig: 0.5 });
      });
      cold(k, 0.6);
      tag(k, '1959', k.cue('c', 1.0));
    }
  },
};
