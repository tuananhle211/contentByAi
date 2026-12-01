// Hình mở đầu + chương 1 "Ngọn đèn ở cửa sổ" + đầu chương 2 "Câu sau trong bụi tre" (s01–s08) — Huýt Sáo Ban Đêm.
// Lời ở video.js (KHÔNG sửa), bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay() (như tập 172/178): phụ đề cứng nằm ở y ≈ 975–1035 của dải hình,
// nên người / đồ vật chính luôn được soi lên trên y ≈ 940 của dải hình.
// Luật hình: không ma, không mặt người chết, ông Út + ông Cửu không xuất hiện. Trẻ con không bị đánh trên hình (s04 cắt từ tay bẻ
// cành tre sang lưng bố mười hai tuổi ngồi co vai). Hành động bằng tay → cận tayCan. Bụi tre ĐỨNG IM khi câu sau vang (s08: "không
// động một cành lá"), nên s01 cũng giữ bụi tre im cho khớp.
import { shade, cold, quote, tag, chapter } from '/channel/nhan-gian.js';
import { mam } from '/channel/nhan-gian-babi.js';
import { cuoc } from '/channel/nhan-gian-magiau.js';
import {
  AMBER, COLD, PAPER, TOI_10, ONG, ONG_41, BO, BO_12, ME,
  ch, P, dk, tayCan,
  aoNha, AO, AO_DEN, aoTre, TRE, TRE_DEN, buongOng, BUONG, gianGiua, GIAN, GIAN_DEN, benDo, BEN, doNgang, dong,
  denHK, bangTQ, gon, chongBat,
} from './chung.js';

// ---------- máy quay + tiện ích (chép từ tập 172, hinh-1.js) ----------
const TAU = Math.PI * 2, LINE = '#2c1f17';
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
const T = (k) => k.gt ?? 0;
const R = (k, i) => k.rand(Math.abs(Math.round(i)) + 11);
// Tiến độ theo thời gian thật (giây trong cảnh).
const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - t0) / Math.max(0.01, dur)));
// Nhép miệng trong khoảng [t0, t1].
const noi = (k, t0, t1, a = 0.55) => (k.t > t0 && k.t < t1 ? a : 0);
const cu = (k, c) => (Array.isArray(c) ? k.cue(c[0], c[1]) : k.cue(c));
// Mốc chia theo tỉ lệ giữa hai cue (lời đọc thật dài ngắn khác nhau nên chia theo tỉ lệ chữ, không theo giây cứng).
const mix = (k, c1, c2, f) => cu(k, c1) + (cu(k, c2) - cu(k, c1)) * f;
// shade() phủ tối thế giới 1920×HX để soi() hạ máy quay xuống thấp mà mép dưới không bị sáng.
const HX = 1700;
function shade2(k, a, lights, o) { const H = k.H; k.H = HX; try { shade(k, a, lights, o); } finally { k.H = H; } }
// Máy quay riêng trong cảnh (mọi cảnh đặt vx: 960): điểm thế giới (x, y) hiện ở giữa dải hình, phóng s. Thấy x ± 450/s, y ± 540/s.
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
// Nhoè (độ sâu trường ảnh) cho phông cận cảnh.
const mo = (k, px, fn) => { const { ctx } = k; ctx.save(); ctx.filter = `blur(${px}px)`; try { fn(); } finally { ctx.restore(); } };

// ---------- diễn: môi chụm huýt sáo, hơi thở trong rét ----------
const KR = { man: 21, woman: 20.5, kid: 22, old: 20 };
// chum(k, info, Pr, o): MÔI CHỤM (huýt sáo / thổi đèn) đè lên mặt búp bê vừa vẽ bằng ch(). o.view 'side' | 'front', o.flip.
// Không dùng kèm talk / tilt (đầu xoay). Trả [x, y] chỗ hơi thở đi ra.
function chum(k, info, Pr, o = {}) {
  const { ctx } = k, r = KR[Pr.kind ?? 'man'] * info.s, side = o.view === 'side', dir = o.flip ? -1 : 1, lw = 1.15 * info.s;
  const mx = info.head[0] + (side ? dir * 0.71 * r : 0), my = info.head[1] + 0.55 * r;
  P(ctx, Pr.skin, 0, () => ctx.ellipse(mx, my, 0.115 * r, 0.052 * r, 0, 0, TAU));            // xoá vạch miệng cũ
  ctx.save(); ctx.translate(mx + (side ? dir * 0.075 * r : 0), my); ctx.scale(dir, 1);
  P(ctx, '#b56656', lw, () => ctx.ellipse(0, 0, (side ? 0.058 : 0.068) * r, 0.07 * r, 0, 0, TAU));  // vành môi chu ra
  P(ctx, '#3e1812', 0, () => ctx.ellipse(side ? 0.024 * r : 0, 0, (side ? 0.018 : 0.026) * r, 0.03 * r, 0, 0, TAU)); // lỗ môi
  P(ctx, 'rgba(255,220,200,0.35)', 0, () => ctx.ellipse(-0.02 * r, -0.04 * r, 0.025 * r, 0.012 * r, 0, 0, TAU));
  ctx.restore();
  return [mx + (side ? dir * 0.15 * r : 0), my];
}
// hoi(k, x, y, dir, sc, a): HƠI THỞ TRẮNG trong khí rét tháng Chạp, phả ra từ môi về hướng dir. sc tỉ lệ (1 ≈ mặt cận cảnh).
function hoi(k, x, y, dir, sc, a) {
  if (a <= 0) return;
  const { ctx } = k, t = T(k);
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const u = (t * 0.55 + i / 7) % 1, px = x + dir * u * 300 * sc, py = y - u * 60 * sc + Math.sin(u * 5 + i) * 8 * sc, rr = (16 + u * 80) * sc;
    const g = ctx.createRadialGradient(px, py, 0, px, py, rr);
    g.addColorStop(0, `rgba(230,236,240,${0.42 * a * (1 - u) * Math.min(1, u * 6)})`); g.addColorStop(1, 'rgba(226,232,236,0)');
    ctx.fillStyle = g; ctx.fillRect(px - rr, py - rr, rr * 2, rr * 2);
  }
  ctx.restore();
}

// Bàn tay phải (toạ độ thế giới) của búp bê với tư thế tay hd = [dx, dy] (đơn vị búp bê, tương đối vai) — info.hand của doll()
// chỉ đúng cho tay buông, nên đồ cầm tay (đèn, chồng bát, cán cuốc) đặt theo hàm này. Không tính độ khom của 'old'.
const KB = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
function tay(Pr, x, y, h, hd, o = {}) {
  const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), dir = o.flip ? -1 : 1;
  const cut = o.action === 'sit' ? body * 0.32 : o.action === 'kneel' ? body * 0.28 : 0;
  return [x + dir * (1 + hd[0]) * s, y + (-body + 6 + hd[1] + cut) * s];
}

// ---------- cận mặt ----------
// matNghieng(k, Pr, o): CẬN MẶT NGHIÊNG (quay phải, về phía bụi tre) — phông ao + bụi tre nhoè. o.face · o.chum (môi chụm) ·
// o.hoi 0..1 hơi thở · o.look · o.tears · o.x / o.y / o.h vị trí búp bê · o.a độ tối · o.fn(info).
function matNghieng(k, Pr, o = {}) {
  soi(k, o.bx ?? 1200, o.by ?? 470, o.bs ?? 1.45, () => mo(k, 5, () => aoNha(k, { time: o.time ?? 'sam', den: 1 })));
  const info = ch(k, o.x ?? 850, o.y ?? 1335, o.h ?? 1150, { ...Pr, view: 'side', face: o.face ?? 'calm', arms: o.arms ?? 'down', shadow: false, look: o.look ?? 0, tears: o.tears ?? 0, phase: 0.6 });
  if (o.chum) { const [hx, hy] = chum(k, info, Pr, { view: 'side' }); hoi(k, hx, hy, 1, info.s / 13.7, o.hoi ?? 0); }
  o.fn?.(info);
  shade2(k, o.a ?? 0.5, [{ x: 560, y: 330, r: 760, warm: 1, flicker: 1 }, { x: 1010, y: 640, r: 560 }], { vig: 0.62 });
  return info;
}
// matTruoc(k, Pr, o): CẬN MẶT NHÌN THẲNG — sau lưng là mặt sau nhà, ô cửa sổ buồng ông sáng đèn (nhoè). Góc nhìn từ phía bụi tre.
function matTruoc(k, Pr, o = {}) {
  soi(k, 1030, 560, 1.6, () => mo(k, 6, () => aoTre(k, { time: o.time ?? 'sam', den: 1 })));
  const info = ch(k, o.x ?? 770, o.y ?? 1240, o.h ?? 960, { ...Pr, view: 'front', face: o.face ?? 'fear', arms: o.arms ?? 'down', shadow: false, look: o.look ?? 0, tears: o.tears ?? 0, phase: 0.3 });
  shade2(k, o.a ?? 0.55, [{ x: 1200, y: 380, r: 520, warm: 1, flicker: 1 }, { x: 790, y: 560, r: 520 }], { vig: 0.62 });
  return info;
}

// ---------- đạo cụ phụ của chương ----------
// lungNgoi(k, x, y, h, Pr, o): NGƯỜI NGỒI QUAY LƯNG (nhìn từ sau), co vai, cúi đầu — bố mười hai tuổi sau trận roi (s04).
// (x, y) = chỗ ngồi trên mặt ván; h = cao khi ngồi. o.sob 0..1 vai nấc · o.bow 0..1 cúi đầu. Không thấy mặt.
function lungNgoi(k, x, y, h, Pr, o = {}) {
  const { ctx } = k, s = h / 80, t = T(k), sob = (o.sob ?? 0) * Math.max(0, Math.sin(t * 6.2)) * 1.3, bow = o.bow ?? 0.7, lw = 1.15;
  ctx.save(); ctx.filter = 'blur(3px)'; ctx.globalAlpha = 0.32; ctx.fillStyle = '#1a120c'; ctx.beginPath(); ctx.ellipse(x, y + 2, 26 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sh = -33 - sob;                                                                     // đỉnh vai (co lên)
  for (const sg of [-1, 1]) P(ctx, dk(Pr.top, 0.14), lw, () => ctx.ellipse(sg * 19.5, -12 - sob * 0.5, 5.4, 8.5, sg * 0.3, 0, TAU)); // khuỷu tay ôm gối thò hai bên
  P(ctx, Pr.top, lw, () => {                                                                 // lưng áo
    ctx.moveTo(-17.5, 0); ctx.quadraticCurveTo(-21.5, -15, -17, sh + 5); ctx.quadraticCurveTo(-14, sh - 1, -6, sh - 1);
    ctx.lineTo(6, sh - 1); ctx.quadraticCurveTo(14, sh - 1, 17, sh + 5); ctx.quadraticCurveTo(21.5, -15, 17.5, 0); ctx.closePath();
  });
  ctx.strokeStyle = 'rgba(40,28,20,0.4)'; ctx.lineWidth = 0.8;                              // sống lưng + nếp áo co
  ctx.beginPath(); ctx.moveTo(0, sh + 4); ctx.quadraticCurveTo(1.2, -16, 0, -2); ctx.stroke();
  for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sg * 12, sh + 4); ctx.quadraticCurveTo(sg * 8, -22, sg * 12, -11); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sg * 16, -6); ctx.quadraticCurveTo(sg * 12, -4, sg * 9, -6); ctx.stroke(); }
  const hy = sh - 15 + bow * 6;                                                             // tâm đầu (cúi: thụt xuống giữa hai vai)
  P(ctx, Pr.skin, lw, () => ctx.rect(-6.5, sh - 8 + bow * 3, 13, 10));                       // gáy
  for (const sg of [-1, 1]) P(ctx, dk(Pr.skin, 0.08), lw, () => ctx.ellipse(sg * 20.3, hy + 2, 3.6, 5.6, 0, 0, TAU)); // tai
  const r = 20.5;
  P(ctx, Pr.skin, lw, () => ctx.ellipse(0, hy, r, r * 1.02, 0, 0, TAU));
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, hy, r, r * 1.02, 0, 0, TAU); ctx.clip();          // tóc húi cua nhìn từ sau, chừa gáy
  const g = ctx.createLinearGradient(0, hy - r, 0, hy + r); g.addColorStop(0, '#4a3e34'); g.addColorStop(1, Pr.hairColor);
  P(ctx, g, 0, () => { ctx.moveTo(-r - 2, hy + r * (0.42 - bow * 0.22)); ctx.quadraticCurveTo(0, hy + r * (0.7 - bow * 0.28), r + 2, hy + r * (0.42 - bow * 0.22)); ctx.lineTo(r + 2, hy - r - 2); ctx.lineTo(-r - 2, hy - r - 2); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(200,190,176,0.12)'; ctx.lineWidth = 0.5; for (let i = 0; i < 16; i++) { const a = -2.6 + i * 0.14; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.9, hy + Math.sin(a) * r * 0.9); ctx.lineTo(Math.cos(a) * r * 0.55, hy + Math.sin(a) * r * 0.5 + 4); ctx.stroke(); }
  ctx.restore();
  P(ctx, null, lw, () => ctx.ellipse(0, hy, r, r * 1.02, 0, 0, TAU));
  ctx.restore();
}
// canhTre(k, ax, ay, bx, by, o): CÀNH TRE GAI (đoạn thẳng A→B): thân có đốt, cành tăm có gai ở mỗi đốt, o.la chùm lá ở đầu B · o.w · o.dk.
function canhTre(k, ax, ay, bx, by, o = {}) {
  const { ctx } = k, w = o.w ?? 14, L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax), d = o.dk ?? 0, sd = o.seed ?? 0;
  ctx.save(); ctx.translate(ax, ay); ctx.rotate(a); ctx.lineCap = 'round';
  for (let x = (o.n0 ?? 70); x < L - 20; x += 120) { // cành tăm gai mọc ở đốt
    const up = (Math.round(x / 120) + sd) % 2 ? -1 : 1, l = 46 + R(k, x + sd) * 30;
    ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + l * 0.6, up * l * 0.8); ctx.stroke();
    ctx.strokeStyle = dk('#6a7034', d); ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = dk('#3a3420', d); ctx.lineWidth = 2.2; for (let j = 1; j < 4; j++) { const px = x + l * 0.6 * j / 4, py = up * l * 0.8 * j / 4; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (j % 2 ? 12 : -8), py + up * (j % 2 ? -6 : 10)); ctx.stroke(); }
  }
  ctx.strokeStyle = LINE; ctx.lineWidth = w + 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L, 0); ctx.stroke();
  ctx.strokeStyle = dk(o.color ?? '#7e8a46', d); ctx.lineWidth = w; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,220,0.22)'; ctx.lineWidth = w * 0.25; ctx.beginPath(); ctx.moveTo(4, -w * 0.22); ctx.lineTo(L - 4, -w * 0.22); ctx.stroke();
  for (let x = (o.n0 ?? 70); x < L - 10; x += 120) { ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, -w / 2 - 2); ctx.lineTo(x, w / 2 + 2); ctx.stroke(); ctx.strokeStyle = dk('#a8a870', d); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 4, -w / 2); ctx.lineTo(x + 4, w / 2); ctx.stroke(); }
  if (o.la) for (let i = 0; i < 9; i++) { const ang = -0.9 + i * 0.22 + (R(k, i + sd + 20) - 0.5) * 0.3, l = 50 + R(k, i + sd + 30) * 30; ctx.save(); ctx.translate(L - 10 - i * 6, 0); ctx.rotate(ang); P(ctx, dk(['#4e6a30', '#5a7438', '#3e5a2a'][i % 3], d), 1.6, () => ctx.ellipse(l / 2, 0, l / 2, 6, 0, 0, TAU)); ctx.restore(); }
  if (o.dam) { ctx.strokeStyle = dk('#d8d0a0', d); ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(L, (i - 2.5) * 2.6); ctx.lineTo(L + o.dam * (10 + i * 4), (i - 2.5) * 5); ctx.stroke(); } } // dằm tre ở chỗ gãy
  ctx.restore();
}
// bat(k, x, y, s, o): MỘT CÁI BÁT sứ trắng viền xanh (x, y = đáy). o.rot nghiêng · o.nuoc 0..1 ngập nước (nửa dưới chìm, sẫm) · o.dk.
function bat(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  P(ctx, dk('#eeeee8', d), 2.5, () => { ctx.moveTo(-50, -30); ctx.bezierCurveTo(-48, -6, -24, 0, 0, 0); ctx.bezierCurveTo(24, 0, 48, -6, 50, -30); ctx.closePath(); });
  ctx.strokeStyle = dk('#4a6a9a', d); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-46, -22); ctx.quadraticCurveTo(0, -14, 46, -22); ctx.stroke();
  P(ctx, dk('#d8d8d0', d), 2.5, () => ctx.ellipse(0, -30, 50, 11, 0, 0, TAU));
  P(ctx, dk('#bcc4c4', d), 0, () => ctx.ellipse(0, -28, 42, 7, 0, 0, TAU));
  if (o.nuoc) { ctx.fillStyle = `rgba(30,44,42,${0.55 * o.nuoc})`; ctx.fillRect(-60, -12, 120, 20); }
  ctx.restore();
}
// nhang(k, x, y, s): BA NÉN HƯƠNG cắm bát hương (x, y = mặt tro), đầu đỏ cháy.
function nhang(k, x, y, s = 1) {
  const { ctx } = k, t = T(k);
  for (let i = 0; i < 3; i++) {
    const bx = x + (i - 1) * 9 * s, tx = bx + (i - 1) * 5 * s, ty = y - 74 * s;
    ctx.lineCap = 'round'; ctx.strokeStyle = '#7a2a1e'; ctx.lineWidth = 3.5 * s; ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + (tx - bx) * 0.3, y - 22 * s); ctx.stroke();
    ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 2.4 * s; ctx.beginPath(); ctx.moveTo(bx + (tx - bx) * 0.3, y - 22 * s); ctx.lineTo(tx, ty); ctx.stroke();
    const fl = 0.75 + 0.25 * Math.sin(t * 7 + i * 2);
    const g = ctx.createRadialGradient(tx, ty, 0, tx, ty, 10 * s); g.addColorStop(0, `rgba(255,120,60,${0.9 * fl})`); g.addColorStop(1, 'rgba(255,120,60,0)'); ctx.fillStyle = g; ctx.fillRect(tx - 10 * s, ty - 10 * s, 20 * s, 20 * s);
    P(ctx, '#ff7a3a', 0, () => ctx.ellipse(tx, ty, 2.4 * s, 3.4 * s, 0, 0, TAU));
  }
}
// ruou(k, x, y, s): CHAI RƯỢU thuỷ tinh + CHÉN hạt mít (s07: ông uống mấy chén rượu). (x, y) = đáy chai; chén bên phải.
function ruou(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(210,220,210,0.55)', 2.5, () => { ctx.moveTo(-18, 0); ctx.lineTo(-18, -62); ctx.quadraticCurveTo(-18, -78, -7, -86); ctx.lineTo(-7, -112); ctx.lineTo(7, -112); ctx.lineTo(7, -86); ctx.quadraticCurveTo(18, -78, 18, -62); ctx.lineTo(18, 0); ctx.closePath(); });
  P(ctx, 'rgba(240,232,200,0.5)', 0, () => ctx.rect(-16, -30, 32, 29));
  P(ctx, '#a8865a', 2, () => ctx.rect(-8, -120, 16, 10));                                   // nút lá chuối khô
  P(ctx, 'rgba(255,255,255,0.4)', 0, () => ctx.ellipse(-10, -44, 3, 14, 0, 0, TAU));
  P(ctx, '#eeeae0', 2.2, () => { ctx.moveTo(34, -22); ctx.lineTo(62, -22); ctx.lineTo(56, 0); ctx.lineTo(40, 0); ctx.closePath(); }); // chén
  P(ctx, '#d8d0c0', 2, () => ctx.ellipse(48, -22, 14, 4, 0, 0, TAU));
  ctx.restore();
}
// dua(k, ax, ay, bx, by): MỘT ĐÔI ĐŨA tre (đầu to A → đầu nhỏ B).
function dua(k, ax, ay, bx, by, w = 6) {
  const { ctx } = k, nx = -(by - ay), ny = bx - ax, l = Math.hypot(nx, ny), ox = (nx / l) * w * 1.3, oy = (ny / l) * w * 1.3;
  ctx.lineCap = 'round';
  for (const j of [0, 1]) { const dx = ox * j, dy = oy * j; ctx.strokeStyle = LINE; ctx.lineWidth = w + 3; ctx.beginPath(); ctx.moveTo(ax + dx, ay + dy); ctx.lineTo(bx + dx * 0.6, by + dy * 0.6); ctx.stroke(); ctx.strokeStyle = '#d0aa6c'; ctx.lineWidth = w; ctx.stroke(); }
}
// khoi(k, x, y, a): LÀN KHÓI MẢNH bốc lên từ (x, y) (đèn vừa thổi tắt).
function khoi(k, x, y, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) { ctx.strokeStyle = `rgba(210,206,200,${0.4 * a * (1 - i * 0.4)})`; ctx.lineWidth = 4 - i * 1.5; ctx.beginPath(); for (let j = 0; j <= 16; j++) { const yy = y - j * 14, xx = x + Math.sin(t * 2.2 + j * 0.45 + i) * (2 + j * 1.3) + i * 6; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
}
const after2 = (k, c, off) => k.t > k.cue(c, off);
// vanSang(k): ba tấm ván cầu ao vẽ lại sáng hơn (hồi tưởng phủ lạnh làm ván trong aoNha chìm mất).
function vanSang(k, d = 0.1) {
  const { ctx } = k;
  for (let i = 0; i < 3; i++) P(ctx, dk(['#8a6a44', '#7a5c3a', '#94744c'][i], d), 3, () => ctx.rect(AO.cau.x0 + i * 4, AO.cau.y - 6 + i * 7, AO.cau.x1 - AO.cau.x0 - i * 8, 8));
  ctx.strokeStyle = 'rgba(255,240,210,0.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(AO.cau.x0, AO.cau.y - 6); ctx.lineTo(AO.cau.x1, AO.cau.y - 6); ctx.stroke();
}
// Ánh đèn hắt vệt vàng trên mặt ao (để khoét bóng tối ở đó).
const VET = { x: AO.den.x, y: 770, r: 300, warm: 0.6 };

// ===================== MỞ ĐẦU =====================
export const s01 = {
  vx: 960,
  sfx: [['wind', 0.05, 0.3], ['heartbeat', ['d', 0.25], 0.35], ['stinger', ['e', -0.05], 0.4]],
  draw(k) {
    // chữ trên hình: hiện ngay từ khung 0 (người xem tắt tiếng vẫn hiểu)
    quote(k, 'Tôi huýt một câu. Trong bụi tre có người huýt tiếp.', -1, { color: AMBER, size: 60, until: 'd' });
    quote(k, 'Câu sau ấy, cả làng chỉ một người huýt được.', 'd', { size: 58, until: 'e' });
    quote(k, 'Người ấy đã chết bốn mươi lăm năm.', k.cue('e', 0.05), { color: COLD, size: 62 });
    if (k.t < k.cue('b')) { // KHUNG 0: cậu bé đứng ở cầu ao lúc sẩm tối, bên kia bụi tre đen; vệt đèn vàng trên mặt ao
      quay(k, [[0, 965, 640, 1.36], ['b', 980, 640, 1.44]], () => {
        aoNha(k, { time: 'sam', den: 1, suong: 0.7 });
        chongBat(k, 690, AO.cau.y - 4, 0.5);
        ch(k, 790, AO.cau.y, 250, { ...TOI_10, view: 'side', face: 'fear', arms: 'down', phase: 0.4 });
        shade2(k, 0.56, [AO_DEN(), VET, { x: 790, y: 760, r: 260 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // "Tôi huýt một câu," — cận môi chụm huýt, hơi thở trắng trong rét
      const h0 = k.cue('c', -2.55);
      matNghieng(k, TOI_10, { face: 'calm', chum: true, hoi: tien(k, h0, 0.4) * (1 - tien(k, k.cue('c', -0.35), 0.35)), look: 0.4 });
      return;
    }
    const d0 = k.cue('d', -3.65);
    if (k.t < d0) { // "và trong bụi tre, có người huýt tiếp câu sau." — bụi tre đen, đứng im
      quay(k, [['c', 1240, 400, 1.42], [d0, 1240, 420, 1.58]], () => {
        aoNha(k, { time: 'sam', den: 1, suong: 0.7 });
        shade2(k, 0.64, [VET, { x: 1240, y: 200, r: 500 }], { vig: 0.7 });
      });
      return;
    }
    if (k.t < k.cue('d')) { // câu sau vọng ra: nhìn từ trong bụi tre về phía nhà — cậu bé nhỏ xíu trên cầu ao, cửa sổ sáng đèn
      quay(k, [[d0, 1010, 500, 1.24], ['d', 1000, 505, 1.36]], () => {
        aoTre(k, { time: 'sam', den: 1, khung: 1 });
        ch(k, 885, TRE.cau.y - 9, 74, { ...TOI_10, view: 'front', face: 'fear', arms: 'down', shadow: false });
        shade2(k, 0.6, [TRE_DEN(), { x: 885, y: 590, r: 160 }], { vig: 0.65 });
      });
      return;
    }
    if (k.t < k.cue('e')) { // "Câu sau ấy, cả làng chỉ một người huýt được." — mặt cậu bé chết lặng, ô cửa sổ sáng sau lưng
      matTruoc(k, TOI_10, { face: 'fear', look: 0.5 });
      return;
    }
    // "Người ấy đã chết bốn mươi lăm năm." — tấm bằng trên bàn thờ trong bóng tối, khói hương vắt ngang (chữ nhỏ nhoè, không đọc tên)
    quay(k, [['e', 960, 330, 2.25], ['end', 960, 320, 2.45]], () => {
      gianGiua(k, { time: 'dem', bang: 0 });                                   // tấm bằng vẽ lại riêng, nhoè (hook: không cho đọc tên, năm, quê)
      mo(k, 2.6, () => bangTQ(k, GIAN.bang.x, GIAN.bang.y, 1, { dk: 0.4 }));
      const { ctx } = k, g = ctx.createLinearGradient(0, 298, 0, 328);         // nửa dưới tấm bằng chìm trong tối
      g.addColorStop(0, 'rgba(8,6,4,0)'); g.addColorStop(1, 'rgba(8,6,4,0.93)'); ctx.fillStyle = g; ctx.fillRect(GIAN.bang.x - 160, 292, 320, 140);
      khoi(k, GIAN.tho - 4, 470, 0.7);                                         // khói hương vắt ngang tấm bằng
      shade2(k, 0.86, [{ x: 930, y: 250, r: 200, warm: 1, flicker: 1 }], { vig: 0.72 });
    });
  },
};

export const s02 = {
  vx: 960,
  sfx: [['click', ['q', -1.3], 0.4], ['wind', ['c', 0.3], 0.3]],
  draw(k) {
    // cue {c} của giọng thật đặt sớm ~1,3 s ("Huýt lại cho ông nghe" còn đọc tới c + 0,8) → cq = chỗ thật bắt đầu "Phải rất lâu sau".
    const bo = mix(k, 'a', 'b', 0.38), kd = mix(k, 'b', 'q', 0.55), roi = k.cue('q', -1.35), cq = k.cue('c', 1.3);
    const nha = (o = {}) => { // gian giữa tối giỗ: cả nhà quanh mâm cơm, tấm bằng trên tường
      gianGiua(k, { time: 'dem', huong: 1 });
      ch(k, 1000, 862, 330, { ...BO, action: 'sit', face: o.boFace ?? 'calm', look: o.boLook ?? 0, phase: 1.1 });
      ch(k, 1135, 866, 300, { ...ME, action: 'sit', face: 'calm', look: -0.4, phase: 2.0 });
      mam(k, GIAN.mam.x, 905, 0.85);
      ch(k, 820, 908, 320, { ...ONG, view: 'side', action: 'sit', face: o.ongFace ?? 'blank', arms: 'hold', phase: 0.3 });
      ch(k, 1290, 910, 250, { ...TOI_10, view: 'side', flip: true, action: 'sit', face: o.toiFace ?? 'calm', arms: 'hold', talk: o.toiTalk ?? 0, phase: 0.8 });
      shade2(k, 0.5, [GIAN_DEN(), { x: 1060, y: 760, r: 520, warm: 0.5 }], { vig: 0.58 });
    };
    if (k.t < bo) { // "Ông tôi cấm cả nhà huýt sáo sau khi trời tối."
      quay(k, [[0, 1060, 690, 1.15], [bo, 1050, 700, 1.24]], () => nha());
      return;
    }
    if (k.t < k.cue('b')) { // "Cả đời ông chỉ đánh con đúng một lần: đánh bố tôi" — bố cúi mặt
      quay(k, [[bo, 1000, 690, 2.0], ['b', 1000, 700, 2.15]], () => nha({ boFace: 'sad', boLook: -0.6 }));
      return;
    }
    if (k.t < kd) { // "Vậy mà tối ấy nghe tôi kể, ông không đánh tôi." — tôi kể, mặt còn sợ
      quay(k, [['b', 1180, 720, 1.75], [kd, 1160, 720, 1.85]], () => nha({ toiFace: 'fear', toiTalk: 0.5, ongFace: 'blank' }));
      return;
    }
    if (k.t < k.cue('q')) { // cận tay ông buông đôi đũa xuống mâm
      quay(k, [[kd, 1060, 860, 2.15], ['q', 1060, 856, 2.3]], () => {
        mo(k, 1.2, () => gianGiua(k, { time: 'dem' }));
        mam(k, GIAN.mam.x, 905, 0.85);
        const f = tien(k, roi, 0.22, 'in'), nay = Math.sin(cl((k.t - roi - 0.22) / 0.3) * Math.PI) * (k.t > roi + 0.22 ? 1 : 0);
        const wx = 948 - f * 6, wy = 790 - f * 10;
        // đũa: trong tay → rơi nằm ngang trên mâm
        const held = [[wx + 26, wy + 8], [wx + 92, wy + 66]], rest = [[982, 896 - nay * 6], [1092, 884 - nay * 4]];
        const A = [lerp(held[0][0], rest[0][0], f), lerp(held[0][1], rest[0][1], f)], B = [lerp(held[1][0], rest[1][0], f), lerp(held[1][1], rest[1][1], f)];
        if (f >= 1) dua(k, A[0], A[1], B[0], B[1], 2.6);
        tayCan(k, 770, 690, wx, wy, { w: 30, skin: ONG.skin, sleeve: ONG.top, cuff: 60, old: true, pose: f > 0.3 ? 'flat' : 'grip', taper: 1.15 });
        if (f < 1) dua(k, A[0], A[1], B[0], B[1], 2.6);
        shade2(k, 0.48, [{ x: 1040, y: 820, r: 420, warm: 0.6 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < cq) { // "Nó huýt thế nào? Huýt lại cho ông nghe." — ông hỏi rất khẽ
      soi(k, 1060, 330, 1.55, () => mo(k, 6, () => gianGiua(k, { time: 'dem', huong: 1 })));
      ch(k, 830, 1335, 1150, { ...ONG, view: 'side', face: 'sad', arms: 'down', shadow: false, talk: noi(k, k.cue('q', 0.1), cq - 0.4, 0.35), phase: 0.2 });
      shade2(k, 0.5, [{ x: 1060, y: 250, r: 760, warm: 0.7 }, { x: 900, y: 560, r: 480 }], { vig: 0.62 });
      quote(k, 'Nó huýt thế nào? Huýt lại cho ông nghe.', 'q', { color: AMBER, size: 58 });
      return;
    }
    const c2 = mix(k, cq, 'end', 0.36);
    if (k.t < c2) { // "Phải rất lâu sau, tôi mới hiểu vì sao bốn mươi lăm năm," — ô cửa sổ sáng nhìn từ bụi tre, đêm
      quay(k, [[cq, 1110, 500, 1.3], [c2, 1140, 490, 1.48]], () => {
        aoTre(k, { time: 'dem', den: 1, khung: 1, suong: 0.6 });
        shade2(k, 0.7, [TRE_DEN()], { vig: 0.62 });
      });
      return;
    }
    // "tối nào ông cũng thắp một ngọn đèn dầu ở cửa sổ, trông ra bụi tre." — cận ngọn đèn trên bậu, lùi dần thấy bụi tre ngoài song cửa
    quay(k, [[c2, 960, 440, 2.0], [k.d, 975, 460, 1.4]], () => {
      buongOng(k, { time: 'dem' });
      const { lua } = denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.5 });
      shade2(k, 0.74, [{ x: lua[0], y: lua[1], r: 600, warm: 1, flicker: 1 }], { vig: 0.6 });
    });
  },
};

// ===================== CHƯƠNG 1: NGỌN ĐÈN Ở CỬA SỔ =====================
export const s03 = {
  vx: 960,
  sfx: [['wind', 0.3, 0.3], ['owl', ['c', 0.5], 0.3]],
  draw(k) {
    if (k.t < 3.3) chapter(k, 1, 'Ngọn đèn ở cửa sổ');
    tag(k, 'THÁNG CHẠP NĂM 1998', k.cue('a', 2.9));
    const a1 = mix(k, 'a', 'b', 0.57), b1 = mix(k, 'b', 'c', 0.27), b2 = mix(k, 'b', 'c', 0.6);
    if (k.t < a1) { // "Tháng Chạp năm 1998, tôi mười tuổi. Nhà tôi ở một làng ven sông Luộc, Hưng Yên." — bến sông chiều đông
      quay(k, [[0, 960, 520, 1.0], [a1, 1010, 540, 1.1]], () => {
        benDo(k, { time: 'chieu' });
        doNgang(k, BEN.do.x, BEN.do.y, 0.9, { part: 'back' });
        doNgang(k, BEN.do.x, BEN.do.y, 0.9, { part: 'front', day: true });
        shade2(k, 0.22, [{ x: 960, y: 300, r: 1500 }], { vig: 0.45 });
      });
      return;
    }
    if (k.t < k.cue('b')) { // "Sau nhà là cái ao, đầu ao có một bụi tre gai rất to." — lia từ cầu ao sang bụi tre
      quay(k, [[a1, 760, 560, 1.05], ['b', 1180, 470, 1.15]], () => {
        aoNha(k, { time: 'chieu' });
        shade2(k, 0.2, [{ x: 960, y: 300, r: 1500 }], { vig: 0.45 });
      });
      return;
    }
    if (k.t < b1) { // "Ông tôi hiền, ít nói," — ông đứng chắp tay sau lưng bên bờ ao
      quay(k, [['b', 720, 660, 1.55], [b1, 720, 655, 1.68]], () => {
        aoNha(k, { time: 'chieu' });
        ch(k, 660, AO.cau.y, 330, { ...ONG, view: 'side', face: 'calm', arms: 'back', phase: 0.5 });
        shade2(k, 0.22, [{ x: 900, y: 300, r: 1500 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // "nhưng có một luật không ai được phạm: trời tối rồi, không ai được huýt sáo." — ông quay lại, nghiêm
      quay(k, [[b1, 660, 640, 1.85], ['c', 660, 630, 2.0]], () => {
        aoNha(k, { time: 'sam', den: 1 });
        ch(k, 660, AO.cau.y, 330, { ...ONG, view: 'front', face: 'blank', arms: 'down', phase: 0.5 });
        shade2(k, 0.52, [AO_DEN(), { x: 660, y: 640, r: 380 }], { vig: 0.6 });
      });
      quote(k, 'Trời tối rồi, không ai được huýt sáo.', b2, { color: AMBER, size: 58, until: 'c' });
      return;
    }
    // "Ông bảo, các cụ dạy thế. Huýt sáo ban đêm là gọi ma về." — ao đêm, bụi tre đen, sương
    quay(k, [['c', 1080, 520, 1.15], [k.d, 1200, 470, 1.38]], () => {
      aoNha(k, { time: 'dem', den: 1, suong: 1 });
      shade2(k, 0.64, [AO_DEN(), VET, { x: 1240, y: 300, r: 520 }], { vig: 0.64 });
    });
    quote(k, 'Huýt sáo ban đêm là gọi ma về.', k.cue('c', 1.2), { color: COLD, size: 62 });
  },
};

export const s04 = {
  vx: 960,
  sfx: [['creak', ['b', -2.8], 0.35], ['wind', ['b', 0.3], 0.3]],
  draw(k) {
    const a1 = mix(k, 'a', 'b', 0.55), a2 = mix(k, 'a', 'b', 0.81), c1 = mix(k, 'c', 'end', 0.55);
    if (k.t < a1) { // 1974: bố mười hai tuổi ngồi cầu ao huýt sáo lúc nhá nhem
      quay(k, [[0, 840, 720, 1.55], [a1, 845, 715, 1.7]], () => {
        aoNha(k, { time: 'sam', nam: 1974, den: 0.7 });
        vanSang(k);
        const info = ch(k, 760, AO.cau.y - 4, 240, { ...BO_12, view: 'side', action: 'sit', face: 'calm', arms: 'hold', phase: 0.2 });
        chum(k, info, BO_12, { view: 'side' });
        shade2(k, 0.46, [AO_DEN(), { x: 760, y: 780, r: 380 }], { vig: 0.6 });
      });
      cold(k, 0.8);
      tag(k, 'NĂM 1974', 'a');
      return;
    }
    if (k.t < a2) { // "Ông tôi lao ra, bẻ một cành tre," — cận hai bàn tay bẻ gãy cành tre gai
      const p = tien(k, a1 + 0.15, Math.max(0.6, (a2 - a1) * 0.55), 'in'), gay = p > 0.72 ? 1 : 0;
      soi(k, 1180, 380, 1.5, () => mo(k, 7, () => aoNha(k, { time: 'sam', nam: 1974, den: 0.7 })));
      const A = [560, 760], B = [1000, 580], th = (gay ? 0.95 : p * 0.5) * 1, L2 = 470;
      const C = [B[0] + Math.cos(-0.39 + th) * L2, B[1] + Math.sin(-0.39 + th) * L2];
      canhTre(k, A[0], A[1], B[0] + (gay ? 0 : 3), B[1], { w: 15, dam: gay, seed: 1 });
      canhTre(k, B[0], B[1], C[0], C[1], { w: 13, la: true, seed: 2, n0: 60 });
      if (gay) { const { ctx } = k; ctx.save(); ctx.translate(B[0], B[1]); ctx.rotate(-0.39 + th); ctx.strokeStyle = '#d8d0a0'; ctx.lineWidth = 2.5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(0, (i - 2) * 3); ctx.lineTo(-14 - i * 3, (i - 2) * 4.5); ctx.stroke(); } ctx.restore(); }
      // tay trái giữ gốc cành, tay phải bẻ đầu cành xuống (tay ông năm bốn mươi mốt tuổi)
      tayCan(k, 640, 1240, 838, 728, { w: 58, skin: ONG_41.skin, sleeve: ONG_41.top, cuff: 70, pose: 'grip', taper: 1.3 });
      const hx = B[0] + Math.cos(-0.39 + th) * 150, hy = B[1] + Math.sin(-0.39 + th) * 150;
      tayCan(k, hx + 260, hy + 520, hx + 34, hy + 96, { w: 58, skin: ONG_41.skin, sleeve: ONG_41.top, cuff: 70, pose: 'grip', mirror: true, taper: 1.3 });
      shade2(k, 0.42, [{ x: 900, y: 600, r: 700 }], { vig: 0.62 });
      cold(k, 0.8);
      return;
    }
    if (k.t < k.cue('b')) { // "quất ba roi." — sau đó: bố ngồi quay lưng co vai trên cầu ao, cành tre gãy nằm trên ván
      quay(k, [[a2, 740, 760, 1.75], ['b', 745, 760, 1.9]], () => {
        aoNha(k, { time: 'sam', nam: 1974, den: 0.7 });
        vanSang(k);
        canhTre(k, 520, AO.cau.y - 8, 640, AO.cau.y - 13, { w: 6, seed: 3, n0: 40 });
        canhTre(k, 644, AO.cau.y - 11, 700, AO.cau.y - 2, { w: 5, la: true, seed: 4, n0: 30 });
        lungNgoi(k, 780, AO.cau.y - 4, 205, BO_12, { sob: 1, bow: 0.8 });
        shade2(k, 0.46, [AO_DEN(), { x: 720, y: 820, r: 380 }], { vig: 0.62 });
      });
      cold(k, 0.8);
      return;
    }
    const bua = (o = {}) => { // bố (1998) chống cuốc giữa ruộng ải, huýt sáo xa nhà
      dong(k, { time: 'chieu' });
      if (o.toi) ch(k, 780, 942, 240, { ...TOI_10, view: 'side', face: o.toiFace ?? 'calm', arms: 'down', phase: 0.9 });
      const bx = 1010, by = 944, hd = [15, 9], o2 = { view: 'side' };
      const [hx, hy] = tay(BO, bx, by, 330, hd, o2), gx = bx + 118, gy = 950, ang = Math.atan2(hx - gx, gy - hy), len = Math.hypot(hx - gx, gy - hy);
      cuoc(k, gx, gy, (len / 300) * 1.3, ang);                                  // chống cuốc: lưỡi cắm đất, cán tựa vào hai tay
      const info = ch(k, bx, by, 330, { ...BO, ...o2, face: 'calm', arms: { r: [[8, 11], hd], l: [[8, 12], [15, 10]] }, phase: 0.2 });
      if (o.chum) chum(k, info, BO, { view: 'side' });
      shade2(k, 0.2, [{ x: 960, y: 300, r: 1500 }], { vig: 0.45 });
    };
    if (k.t < k.cue('c')) { // "Từ đấy, bố chỉ dám huýt ngoài đồng, xa nhà, …học lỏm của ông Cửu lái đò."
      quay(k, [['b', 1040, 690, 1.35], ['c', 1030, 700, 1.5]], () => bua({ chum: after2(k, 'b', 1.2) }));
      return;
    }
    if (k.t < c1) { // "Bố bảo câu ấy còn một câu sau, nhưng không ai huýt được." — tôi đứng nghe
      quay(k, [['c', 900, 720, 1.4], [c1, 900, 725, 1.5]], () => bua({ toi: true, chum: true }));
      quote(k, 'Câu ấy còn một câu sau. Không ai huýt được.', k.cue('c', 0.3), { size: 56 });
      return;
    }
    // "Tôi theo bố ra đồng, nghe mãi, thuộc lúc nào không biết." — cận tôi chụm môi tập huýt theo
    soi(k, 1000, 420, 1.2, () => mo(k, 6, () => dong(k, { time: 'chieu' })));
    const info = ch(k, 850, 1335, 1150, { ...TOI_10, view: 'side', face: 'calm', arms: 'down', shadow: false, look: 0.3, phase: 0.6 });
    chum(k, info, TOI_10, { view: 'side' });
    shade2(k, 0.22, [{ x: 960, y: 300, r: 1400 }], { vig: 0.5 });
  },
};
export const s05 = {
  vx: 960,
  sfx: [['whoosh', ['c', 1.15], 0.3], ['creak', ['c', 3.2], 0.3]],
  draw(k) {
    const a1 = mix(k, 'a', 'b', 0.56), a2 = mix(k, 'a', 'b', 0.75), c1 = mix(k, 'c', 'end', 0.4);
    if (k.t < a1) { // "Trời vừa sẩm, ông thắp ngọn đèn dầu," — ông cầm ngọn đèn đi tới cửa sổ
      let lua = [0, 0];
      quay(k, [[0, 720, 640, 1.45], [a1, 770, 630, 1.55]], () => {
        buongOng(k, { time: 'dem' });
        const x = lerp(620, 720, tien(k, 0, a1, 'linear')), hd = [13, 12];
        const [hx, hy] = tay(ONG, x, BUONG.floor, 330, hd, {});
        ch(k, x, BUONG.floor, 330, { ...ONG, view: 'side', action: 'walk', face: 'calm', arms: { r: [[7, 13], hd], l: [[6, 13], [12, 13]] }, phase: 0.3 });
        ({ lua } = denHK(k, hx + 22, hy + 4, 0.5, { lit: 1, bac: 0.45 }));
        shade2(k, 0.74, [{ x: lua[0], y: lua[1], r: 560, warm: 1, flicker: 1 }, { x: 960, y: 420, r: 260 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < a2) { // "đặt lên bậu cửa sổ buồng," — cận bàn tay già đặt đèn lên bậu
      quay(k, [[a1, 960, 470, 1.75], [a2, 960, 462, 1.9]], () => {
        buongOng(k, { time: 'dem' });
        const { lua } = denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.5 });
        const rut = tien(k, a2 - 0.9, 0.8);
        tayCan(k, 560 - rut * 200, 860 + rut * 120, 860 - rut * 230, 596 + rut * 110, { w: 34, skin: ONG.skin, sleeve: ONG.top, cuff: 40, old: true, pose: 'grip', taper: 1.2 });
        shade2(k, 0.72, [{ x: lua[0], y: lua[1], r: 520, warm: 1, flicker: 1 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < k.cue('b')) { // "trông thẳng ra bụi tre đầu ao." — từ bụi tre nhìn về: ô cửa sổ sáng
      quay(k, [[a2, 1170, 480, 1.7], ['b', 1140, 500, 1.4]], () => {
        aoTre(k, { time: 'sam', den: 1, khung: 0.7 });
        shade2(k, 0.6, [TRE_DEN()], { vig: 0.6 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // "Nhà có điện rồi, ông vẫn thắp, đèn cháy đến sáng." — rạng sáng, sương, cửa sổ vẫn còn ánh đèn
      quay(k, [['b', 1120, 520, 1.22], ['c', 1130, 515, 1.3]], () => {
        aoTre(k, { time: 'sang', den: 0.55, suong: 1 });
        shade2(k, 0.2, [{ x: 1180, y: 470, r: 700 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < c1) { // "Có lần mẹ tôi tiện tay thổi tắt." — cận mẹ chụm môi thổi, ngọn đèn tắt, khói bốc
      const tat = k.cue('c', 1.25), lit = 1 - tien(k, tat, 0.2, 'in');
      soi(k, 960, 470, 1.5, () => mo(k, 5, () => buongOng(k, { time: 'dem' })));
      const info = ch(k, 650, 1335, 1150, { ...ME, view: 'side', face: 'calm', arms: 'down', shadow: false, phase: 0.4 });
      const [hx, hy] = chum(k, info, ME, { view: 'side' });
      hoi(k, hx, hy, 1, 0.7, tien(k, k.cue('c', 0.6), 0.3) * (1 - tien(k, tat + 0.3, 0.5)));
      const { lua } = denHK(k, 1150, 860, 1.25, { lit, bac: 0.5 });
      khoi(k, 1150, 860 - 262 * 1.25, tien(k, tat, 0.4) * (1 - tien(k, c1 - 0.6, 0.6)));
      shade2(k, lerp(0.86, 0.62, lit), [{ x: lua[0], y: lua[1], r: 620 * Math.max(0.15, lit), warm: lit, flicker: 1 }, { x: 960, y: 300, r: 380 }], { vig: 0.62 });
      return;
    }
    // "Ông dậy thắp lại, rồi ngồi canh ngọn đèn ấy đến sáng." — ông ngồi ghế đẩu cạnh cửa sổ, đèn sáng lại; trời ngoài cửa sổ rạng dần
    const sang = tien(k, k.d - 2.6, 2.4);
    quay(k, [[c1, 1100, 520, 1.5], [k.d, 1110, 510, 1.62]], () => {
      buongOng(k, { time: 'dem' });
      if (sang > 0) { k.ctx.save(); k.ctx.globalAlpha = sang * 0.55; buongOng(k, { time: 'sang' }); k.ctx.restore(); }
      const { lua } = denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.5 });
      ch(k, BUONG.ghe.x, BUONG.ghe.y - 108, 330, { ...ONG, view: 'side', flip: true, action: 'sit', face: 'blank', arms: 'chest', look: 0.2, phase: 0.7 });
      shade2(k, lerp(0.74, 0.5, sang), [{ x: lua[0], y: lua[1], r: 640, warm: 1, flicker: 1 }, { x: 960, y: 420, r: 300 * sang + 1 }], { vig: 0.6 });
    });
  },
};

export const s06 = {
  vx: 960,
  sfx: [['chime', ['a', 0.3], 0.3], ['gong', ['c', 0.2], 0.3]],
  draw(k) {
    const a1 = mix(k, 'a', 'b', 0.38), b1 = mix(k, 'b', 'c', 0.78), c1 = mix(k, 'c', 'end', 0.45);
    if (k.t < a1) { // "Trên bàn thờ nhà tôi có tấm bằng Tổ quốc ghi công" — bàn thờ gian giữa
      quay(k, [[0, 960, 500, 1.08], [a1, 960, 430, 1.4]], () => {
        gianGiua(k, { time: 'ngay', huong: 1 });
        nhang(k, GIAN.tho, 486, 1);
        shade2(k, 0.3, [GIAN_DEN(), { x: 960, y: 360, r: 600 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < k.cue('b')) { // "của ông Út Lành, em ruột ông tôi." — cận tấm bằng đọc được tên
      quay(k, [[a1, 960, 300, 2.4], ['b', 960, 302, 2.55]], () => {
        gianGiua(k, { time: 'ngay', huong: 1 });
        shade2(k, 0.26, [{ x: 960, y: 300, r: 520, warm: 0.5 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < b1) { // "Ông Út làm liên lạc… bị lính bốt bắt ở bến đò, rồi không về nữa." — bến đò vắng, chuyện cũ (phủ lạnh)
      quay(k, [['b', 880, 640, 1.3], [b1, 940, 650, 1.4]], () => {
        benDo(k, { time: 'chieu' });
        doNgang(k, BEN.do.x, BEN.do.y, 0.9, { part: 'back' });
        doNgang(k, BEN.do.x, BEN.do.y, 0.9, { part: 'front', day: true });
        shade2(k, 0.3, [{ x: 960, y: 400, r: 1300 }], { vig: 0.6 });
      });
      cold(k, 0.65);
      return;
    }
    if (k.t < k.cue('c')) { // "Ông tôi chỉ kể có thế." — ông đứng lặng trước bàn thờ
      soi(k, 960, 420, 1.5, () => mo(k, 6, () => gianGiua(k, { time: 'ngay', huong: 1 })));
      ch(k, 760, 1335, 1150, { ...ONG, view: 'side', face: 'sad', arms: 'down', shadow: false, look: 0.2, phase: 0.5 });
      shade2(k, 0.34, [{ x: 1000, y: 300, r: 800, warm: 0.6 }], { vig: 0.6 });
      return;
    }
    if (k.t < c1) { // "Giỗ ông Út là ngày mười sáu tháng Chạp." — hương thắp trên bàn thờ, mâm cỗ
      quay(k, [['c', 960, 430, 2.05], [c1, 960, 410, 2.25]], () => {
        gianGiua(k, { time: 'dem', huong: 1 });
        nhang(k, GIAN.tho, 486, 1);
        shade2(k, 0.55, [{ x: 960, y: 420, r: 420, warm: 1, flicker: 1 }, GIAN_DEN()], { vig: 0.6 });
      });
      tag(k, 'GIỖ ÔNG ÚT · 16 THÁNG CHẠP', 'c');
      return;
    }
    // "Và đúng tối giỗ năm ấy, tôi đã huýt câu sáo của bố." — cầu ao vắng lúc sẩm, bụi tre đen bên kia
    quay(k, [[c1, 820, 620, 1.3], [k.d, 900, 600, 1.45]], () => {
      aoNha(k, { time: 'sam', den: 1, suong: 0.6 });
      shade2(k, 0.6, [AO_DEN(), VET], { vig: 0.62 });
    });
    tag(k, 'GIỖ ÔNG ÚT · 16 THÁNG CHẠP', -1);
  },
};

// ===================== CHƯƠNG 2: CÂU SAU TRONG BỤI TRE =====================
export const s07 = {
  vx: 960,
  sfx: [['drip', ['c', -1.8], 0.3], ['owl', ['c', 0.6], 0.3], ['heartbeat', ['end', -1.6], 0.3]],
  draw(k) {
    if (k.t < 3.3) chapter(k, 2, 'Câu sau trong bụi tre');
    const b1 = mix(k, 'b', 'c', 0.52), b2 = mix(k, 'b', 'c', 0.73), c1 = mix(k, 'c', 'end', 0.26), c2 = mix(k, 'c', 'end', 0.54);
    if (k.t < k.cue('b')) { // "Chiều giỗ, khách về hết. Ông tôi uống mấy chén rượu, ngồi lặng bên mâm."
      quay(k, [[0, 930, 720, 1.55], ['b', 915, 725, 1.72]], () => {
        gianGiua(k, { time: 'dem', huong: 1 });
        mam(k, GIAN.mam.x, 905, 0.85);
        ruou(k, 965, 902, 0.62);
        ch(k, 840, 908, 320, { ...ONG, view: 'side', action: 'sit', face: 'blank', arms: 'chest', look: 0.3, phase: 0.3 });
        shade2(k, 0.55, [GIAN_DEN(), { x: 900, y: 760, r: 380, warm: 0.5 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < b1) { // "Mẹ sai tôi bưng chồng bát ra cầu ao rửa. Trời đã sẩm hẳn." — tôi bưng chồng bát đi ra cầu ao
      const x = lerp(500, 700, tien(k, k.cue('b'), b1 - k.cue('b'), 'linear'));
      soi(k, x + 170, 640, 1.38, () => {
        aoNha(k, { time: 'sam', den: 1 });
        const hd = [12, 13], [hx, hy] = tay(TOI_10, x, AO.cau.y, 250, hd, {});
        ch(k, x, AO.cau.y, 250, { ...TOI_10, view: 'side', action: 'walk', face: 'fear', arms: { r: [[7, 12], hd], l: [[6, 12], [11, 14]] }, phase: 0.4 });
        chongBat(k, hx + 4, hy + 16, 0.5, { n: 6 });
        shade2(k, 0.6, [AO_DEN(), VET, { x, y: 740, r: 280 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < b2) { // "Ngọn đèn của ông đã thắp trên cửa sổ," — cận ngọn đèn trên bậu
      quay(k, [[b1, 960, 440, 2.0], [b2, 960, 432, 2.18]], () => {
        buongOng(k, { time: 'dem' });
        const { lua } = denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.55 });
        shade2(k, 0.78, [{ x: lua[0], y: lua[1], r: 480, warm: 1, flicker: 1 }], { vig: 0.62 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // "hắt một vệt vàng xuống mặt ao." — tôi ngồi rửa bát ở đầu cầu ao, vệt đèn trên nước
      quay(k, [[b2, 920, 680, 1.32], ['c', 930, 690, 1.42]], () => {
        aoNha(k, { time: 'sam', den: 1 });
        chongBat(k, 720, AO.cau.y - 4, 0.45, { n: 5 });
        const hd = [15, 23], o2 = { view: 'side', action: 'kneel' }, [hx, hy] = tay(TOI_10, 830, AO.cau.y, 250, hd, o2);
        ch(k, 830, AO.cau.y, 250, { ...TOI_10, ...o2, face: 'calm', arms: { r: [[9, 13], hd], l: [[8, 14], [14, 24]] }, phase: 0.4 });
        bat(k, hx + 10, hy + 12, 0.4, { rot: 0.1 });
        gon(k, hx + 30, AO.cau.y + 30, { n: 2, r: 90, a: 0.4 });
        shade2(k, 0.62, [AO_DEN(), VET, { x: 830, y: 740, r: 260 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < c1) { // "Bên kia, bụi tre đen sì."
      quay(k, [['c', 1250, 380, 1.4], [c1, 1245, 400, 1.52]], () => {
        aoNha(k, { time: 'sam', den: 1, suong: 0.5 });
        shade2(k, 0.64, [VET, { x: 1250, y: 260, r: 460 }], { vig: 0.7 });
      });
      return;
    }
    if (k.t < c2) { // "Tôi sợ." — tôi quỳ trên cầu ao, ngước nhìn sang bụi tre
      quay(k, [[c1, 860, 740, 2.0], [c2, 860, 735, 2.15]], () => {
        aoNha(k, { time: 'sam', den: 1 });
        chongBat(k, 720, AO.cau.y - 4, 0.45, { n: 5 });
        const info = ch(k, 830, AO.cau.y, 250, { ...TOI_10, view: 'side', action: 'kneel', face: 'fear', arms: 'chest', look: 0.6, phase: 0.4 });
        shade2(k, 0.62, [AO_DEN(), { x: 830, y: 760, r: 260 }], { vig: 0.62 });
        void info;
      });
      return;
    }
    // "Và cho đỡ sợ, tôi làm đúng cái việc ông cấm." + tiếng huýt (đuôi cảnh): cận môi chụm, hơi thở trắng
    const h0 = k.cue('end', 0.3);
    matNghieng(k, TOI_10, { face: 'calm', chum: k.t > k.cue('end', -0.4), hoi: tien(k, h0, 0.4) * (1 - tien(k, h0 + 2.6, 0.4)), look: 0.4 });
  },
};

export const s08 = {
  vx: 960,
  sfx: [['drip', ['a', 0.5], 0.3], ['drip', ['a', 1.4], 0.25], ['heartbeat', ['d', 0.2], 0.35]],
  draw(k) {
    const h0 = k.cue('c', -3.65), c1 = mix(k, 'c', 'd', 0.72), d1 = mix(k, 'd', 'end', 0.47);
    if (k.t < k.cue('b')) { // "Huýt xong, tôi cúi xuống rửa tiếp." — cận hai bàn tay nhỏ rửa bát dưới nước ao, vệt đèn vàng
      quay(k, [[0, 960, 860, 2.3], ['b', 965, 866, 2.42]], () => {
        aoNha(k, { time: 'sam', den: 1 });
        // tay trái giữ mép bát (bát chìm nửa dưới nước), tay phải xoa lòng bát
        const t = T(k), kx = Math.sin(t * 5.2) * 9, ky = Math.cos(t * 5.2) * 3;
        gon(k, 975, 903, { n: 3, r: 150, a: 0.45 });
        bat(k, 975, 905, 0.95, { rot: -0.04, nuoc: 0.7 });
        tayCan(k, 760, 1150, 905, 932, { w: 26, skin: TOI_10.skin, sleeve: TOI_10.top, cuff: 40, pose: 'grip', taper: 1.3, wet: 1 });
        tayCan(k, 1210, 1150, 1012 + kx, 908 + ky, { w: 26, skin: TOI_10.skin, sleeve: TOI_10.top, cuff: 40, pose: 'flat', mirror: true, taper: 1.3, wet: 1 });
        shade2(k, 0.55, [{ x: 960, y: 820, r: 380, warm: 0.7 }], { vig: 0.62 });
      });
      return;
    }
    if (k.t < h0) { // "Bên kia ao, trong bụi tre, có tiếng huýt sáo vọng ra. Không phải câu đầu. Là câu sau."
      quay(k, [['b', 1020, 600, 1.16], [h0, 1040, 590, 1.22]], () => {
        aoNha(k, { time: 'sam', den: 1, suong: 0.5 });
        chongBat(k, 720, AO.cau.y - 4, 0.45, { n: 5 });
        ch(k, 830, AO.cau.y, 250, { ...TOI_10, view: 'side', action: 'kneel', face: k.t < k.cue('b', 0.8) ? 'calm' : 'shock', arms: 'hold', look: 0.6, phase: 0.4 });
        shade2(k, 0.6, [AO_DEN(), VET, { x: 830, y: 760, r: 260 }], { vig: 0.62 });
      });
      quote(k, 'Là câu sau.', k.cue('c', -4.5), { color: COLD, size: 66, until: 'c' });
      return;
    }
    if (k.t < k.cue('c')) { // tiếng câu sau vọng ra: bụi tre đen, không một cành lá động
      quay(k, [[h0, 1240, 410, 1.5], ['c', 1240, 420, 1.62]], () => {
        aoNha(k, { time: 'sam', den: 1, suong: 0.6 });
        shade2(k, 0.68, [VET, { x: 1240, y: 220, r: 460 }], { vig: 0.72 });
      });
      quote(k, 'Là câu sau.', -1, { color: COLD, size: 66 });
      return;
    }
    if (k.t < c1) { // "Năm nốt đi xuống, rồi một cái đuôi láy rất dài, vút lên như tiếng chim." — mặt tôi, mắt mở to
      matNghieng(k, TOI_10, { face: 'fear', look: 0.6, a: 0.56 });
      return;
    }
    if (k.t < k.cue('d')) { // "Tôi chưa nghe ai huýt như thế bao giờ." — mặt ao, sương lên, đẩy dần về bụi tre
      quay(k, [[c1, 980, 560, 1.06], ['d', 1120, 500, 1.24]], () => {
        aoNha(k, { time: 'sam', den: 1, suong: 1 });
        shade2(k, 0.64, [AO_DEN(), VET], { vig: 0.66 });
      });
      return;
    }
    if (k.t < d1) { // "Tôi đứng chết trân." — đứng dậy, bất động trên cầu ao
      quay(k, [['d', 860, 690, 1.7], [d1, 860, 690, 1.78]], () => {
        aoNha(k, { time: 'sam', den: 1, suong: 0.6 });
        chongBat(k, 720, AO.cau.y - 4, 0.45, { n: 5 });
        bat(k, 760, AO.cau.y - 4, 0.36);
        ch(k, 840, AO.cau.y, 250, { ...TOI_10, view: 'side', face: 'fear', arms: 'down', look: 0.6, phase: 0.4 });
        shade2(k, 0.62, [AO_DEN(), { x: 840, y: 740, r: 280 }], { vig: 0.64 });
      });
      return;
    }
    // "Bụi tre không động một cành lá." — bụi tre và bóng nó dưới nước, đứng im tuyệt đối
    quay(k, [[d1, 1230, 560, 1.3], [k.d, 1235, 540, 1.38]], () => {
      aoNha(k, { time: 'sam', den: 1, suong: 0.8 });
      shade2(k, 0.7, [VET, { x: 1240, y: 300, r: 520 }], { vig: 0.72 });
    });
    quote(k, 'Bụi tre không động một cành lá.', d1 + 0.1, { color: COLD, size: 58 });
  },
};
