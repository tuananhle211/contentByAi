// Báo Mộng — hình chương 5–7 (s30–s45) + artNext/artSub cho poster tập sau và cảnh mời đăng ký.
// Lời ở video.js, bộ hình chung (nhân vật, khế, hộp sắt, vòng, mộ nhỏ) ở chung.js. Thế giới ngang 1920×1080, doc() chiếu vào khung dọc.
import { AMBER, COLD, shade, cold, quote, tag, chapter, oil } from '/channel/nhan-gian.js';
import { nha, NHA, buong } from '/channel/nhan-gian-ke.js';
import { sanNha, SAN, congNha, boc, suong, mam, gianNha, GIAN, nonUp } from '/channel/nhan-gian-babi.js';
import { vary } from '/channel/nhan-gian-hd.js';
import { doll } from '/channel/nhan-gian-doll.js';
import {
  ONG, BO, ME, TOI, CHU, MUI, THANH, ONG_67, BANOI_67, THANH_67, TOI_LON, CON,
  ch, after, black, zoom, aim, KHE, cayKhe, sanKhe, hopSat, vongBac, moNho, huong, cho,
} from './chung.js';

const TAU = Math.PI * 2, LINE = '#2c1f17';
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const R = (k, i) => k.rand(i);
const MN = { x: 1060, y: 960, s: 1.1 };                   // ngôi mộ nhỏ
// mốc giữa hai cue (cảnh con khi lời không có cue riêng)
const split = (k, a, b, f) => k.cue(a) + (k.cue(b) - k.cue(a)) * f;
const YEARS = '1925 – 2003';
const BIA = 'ĐỖ VĂN HOÀ\n30.7 – 17.8\n1967';
const THANH_N = { ...THANH, hat: null };                 // bà Thanh đã bỏ nón
const BANOI_GIA = { ...BANOI_67, kind: 'old', hairColor: '#8a8078' };
// Phụ đề cứng nằm ở y thế giới ≈ 975–1035: cảnh đứng/ngồi trên mặt đất vẽ trong up() (nâng cả thế giới lên UP px)
// để chân người, ngôi mộ nhỏ, đồ vật dưới đất không bị phụ đề che. Đèn của shade đi qua sh() (trừ UP).
const UP = 60;
const up = (k, fn) => k.group({ y: -UP }, fn);
const sh = (k, a, ls, o) => shade(k, a, ls.map((l) => ({ ...l, y: l.y - UP })), o);
// điểm trong up() + zoom(cx, cy, z) → toạ độ thật (cho đèn/vệt sáng vẽ sau shade)
const zmap = (cx = 0, cy = 0, z = 1) => ([x, y]) => [cx + (x - cx) * z, cy + (y - cy) * z - UP];
const DAY = { x: 960, y: 300, r: 1700 };
const dimDay = (k, a = 0.2) => shade(k, a, [DAY], { vig: 0.45 });
const dawnShade = (k, a = 0.34) => sh(k, a, [{ x: 1500, y: 560, r: 1500 }, { x: 960, y: 760, r: 900 }, { x: MN.x, y: MN.y - 60, r: 360 }], { vig: 0.5 });

// ---------- tư thế tay (nhìn nghiêng): [khuỷu, bàn tay] tương đối vai ----------
const DOWN = { r: [[3, 13], [3, 25]] };
const LAN = { r: [[6, 12], [10, 12]] };                     // xách làn trước bụng
const PIN = { r: [[9, 8], [20, 10]] };                      // đèn pin chúc xuống phía trước
const PIN2 = { r: [[10, 3], [22, 2]] };                     // đèn pin rọi thẳng
const OFFER = { r: [[10, 2], [22, -2]], l: [[10, 3], [21, 1]] }; // đưa bằng hai tay
const TOUCH = { r: [[10, -10], [20, -24]] };                // chạm lên mặt người cao hơn
const HEAD = { r: [[12, -5], [23, -16]] };                  // đặt gang tay lên đầu đứa trẻ
const INC = { r: [[9, -2], [16, -14]], l: [[9, -1], [15, -12]] }; // hai tay nâng hương
const lerpArm = (a, b, p) => ({ r: a.r.map((q, i) => q.map((v, j) => v + (b.r[i][j] - v) * p)) });
// Vị trí bàn tay gần (doll nhìn nghiêng) cho tư thế arm = [khuỷu, tay].
const KD = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
function tay(x, y, h, p, arm, o = {}) {
  const [body, r] = KD[p.kind ?? 'man'], s = h / (body + r * 1.9 + 2), dir = o.flip ? -1 : 1;
  const cut = o.action === 'sit' ? body * 0.32 : o.action === 'kneel' ? body * 0.28 : 0;
  return [x + dir * (1 + arm[1][0]) * s, y + (-body + 6 + arm[1][1] + cut) * s];
}

// ---------- NGHĨA ĐỊA LÀNG: lối vào duy nhất qua bụi tre (trái), phần mộ họ Đỗ, ngôi mộ nhỏ ở MN ----------
const TRE = { x: 440, y: 930 };
const HX = [MN.x - 26, MN.x + 26], HY = MN.y - 33;        // chân hai bó hương (cũ / bố cắm thêm)
const dinh = (b, i = 0) => [HX[i], HY - 150 * MN.s * (1 - b * 0.6)]; // đầu nén giữa của bó i
const SKY = { day: ['#a9bcc2', '#e2d8bc'], dusk: ['#5c4a54', '#d09468'], dawn: ['#56627a', '#dcb690'], pre: ['#0e1422', '#2e3648'], night: ['#080c16', '#1a2434'] };
const DKT = { day: 0, dusk: -0.18, dawn: -0.2, pre: -0.5, night: -0.6 };
function bauTroi(k, time, h = 690) {
  const { ctx, W } = k, c = SKY[time] ?? SKY.day, dk = DKT[time] ?? 0, g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, c[0]); g.addColorStop(1, c[1]); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, h + 300);
  if (time === 'dawn' || time === 'pre') { const a = time === 'dawn' ? 0.5 : 0.14, gl = ctx.createRadialGradient(1560, h - 40, 0, 1560, h - 40, 900); gl.addColorStop(0, `rgba(255,196,140,${a})`); gl.addColorStop(1, 'rgba(255,196,140,0)'); ctx.fillStyle = gl; ctx.fillRect(-300, -300, W + 600, h + 300); }
  if (time === 'night' || time === 'pre') { ctx.fillStyle = 'rgba(230,230,240,0.55)'; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(R(k, i + 1500) * (W + 400) - 200, R(k, i + 1501) * 420, 1.6, 0, TAU); ctx.fill(); } }
  P(ctx, vary('#33452c', dk - 0.15), 0, () => { ctx.moveTo(-300, h); for (let i = 0; i <= 52; i++) { const x = -300 + i * 50; ctx.lineTo(x, h - 50 - R(k, 1200 + i) * 46 - Math.sin(x / 210) * 16); } ctx.lineTo(W + 300, h); ctx.closePath(); });
}
// Mộ người lớn: bia đá + nấm đất. (x, y) chân mộ.
function moLon(k, x, y, s = 1, dk = 0) {
  const { ctx } = k, lw = Math.max(1.5, 3 * s);
  P(ctx, vary('#a29e90', dk), lw, () => { ctx.moveTo(x - 50 * s, y - 40 * s); ctx.lineTo(x - 50 * s, y - 190 * s); ctx.quadraticCurveTo(x, y - 232 * s, x + 50 * s, y - 190 * s); ctx.lineTo(x + 50 * s, y - 40 * s); ctx.closePath(); });
  ctx.strokeStyle = vary('#6e6a5e', dk); ctx.lineWidth = 2.5 * s; for (let i = 0; i < 4; i++) { const yy = y - 168 * s + i * 28 * s; ctx.beginPath(); ctx.moveTo(x - 28 * s, yy); ctx.lineTo(x + 28 * s, yy); ctx.stroke(); }
  P(ctx, vary('#867a58', dk), lw, () => { ctx.moveTo(x - 160 * s, y); ctx.quadraticCurveTo(x, y - 120 * s, x + 160 * s, y); ctx.closePath(); });
}
// Bụi tre đầu nghĩa địa: thân san sát (x−150 → x+90) + lá rủ thấp → người đứng ở x+100 khuất nửa người.
function buiTre(k, x, y, s = 1, dk = 0) {
  const { ctx } = k, t = k.gt ?? 0;
  for (let i = 0; i < 22; i++) { const a = R(k, i + 1340), b = R(k, i + 1341); P(ctx, vary(i % 3 ? '#3e5a2a' : '#4e6a34', dk), 0, () => ctx.ellipse(x - 230 * s + a * 440 * s + Math.sin(t * 0.8 + i) * 4, y - 330 * s - b * 480 * s, (90 + R(k, i + 1342) * 50) * s, (36 + R(k, i + 1343) * 20) * s, (a - 0.5) * 0.9, 0, TAU)); }
  for (let i = 0; i < 16; i++) {
    const bx = x - 150 * s + i * 16 * s, hh = (560 + R(k, i + 1300) * 260) * s, ln = (i - 8) * 0.035 + Math.sin(t * 0.7 + i) * 0.008;
    ctx.lineCap = 'round'; ctx.strokeStyle = vary(i % 2 ? '#5a7a34' : '#4a6a2c', dk); ctx.lineWidth = 12 * s;
    ctx.beginPath(); ctx.moveTo(bx, y); ctx.quadraticCurveTo(bx + ln * hh * 0.3, y - hh * 0.5, bx + ln * hh, y - hh); ctx.stroke();
    ctx.strokeStyle = vary('#34501e', dk); ctx.lineWidth = 3 * s;
    for (let j = 1; j < 8; j++) { const u = j / 8, px = bx + ln * hh * u * u, py = y - hh * u; ctx.beginPath(); ctx.moveTo(px - 6 * s, py); ctx.lineTo(px + 6 * s, py); ctx.stroke(); }
  }
  for (let i = 0; i < 14; i++) P(ctx, vary(i % 2 ? '#46623a' : '#3e5830', dk), 0, () => ctx.ellipse(x - 150 * s + i * 18 * s + Math.sin(t + i) * 3, y - 90 * s - R(k, i + 1360) * 260 * s, 26 * s, 60 * s, 0.5 * (R(k, i + 1361) - 0.5), 0, TAU));
}
// o.time day|dusk|dawn|pre|night · o.bia/huong/burn/weed → moNho · o.treFn vẽ người đứng sau bụi tre · o.mo false = bỏ mộ nhỏ.
function nghiaDia(k, o = {}) {
  const { ctx, W, H } = k, time = o.time ?? 'day', dk = DKT[time] ?? 0;
  bauTroi(k, time);
  P(ctx, vary('#7a8a4e', dk), 0, () => ctx.rect(-300, 676, W + 600, 50));
  P(ctx, vary('#6c7842', dk), 3, () => { ctx.moveTo(-300, 716); ctx.quadraticCurveTo(960, 694, W + 300, 716); ctx.lineTo(W + 300, H + 300); ctx.lineTo(-300, H + 300); ctx.closePath(); });
  ctx.strokeStyle = vary('#56622f', dk); ctx.lineWidth = 3;
  for (let i = 0; i < 70; i++) { const x = R(k, i + 1220) * (W + 400) - 200, y = 740 + R(k, i + 1221) * 330; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y - 16); ctx.moveTo(x, y); ctx.lineTo(x + 6, y - 15); ctx.stroke(); }
  for (const [x, y, s] of [[230, 770, 0.42], [700, 752, 0.34], [1230, 750, 0.34], [1470, 766, 0.44], [1700, 800, 0.58], [1860, 860, 0.7]]) moLon(k, x, y, s, dk);
  P(ctx, vary('#8c7656', dk), 0, () => { ctx.moveTo(-300, 1050); ctx.quadraticCurveTo(160, 960, TRE.x - 40, 912); ctx.lineTo(TRE.x + 80, 918); ctx.quadraticCurveTo(260, 1000, -300, 1130); ctx.closePath(); });
  o.treFn?.();
  buiTre(k, TRE.x, TRE.y, 1, dk);
  moLon(k, 820, 905, 0.55, dk); moLon(k, 1340, 908, 0.6, dk);
  if (o.mo === false) return;
  ctx.fillStyle = 'rgba(30,24,14,0.35)'; ctx.beginPath(); ctx.ellipse(MN.x, MN.y + 2, 150 * MN.s, 16, 0, 0, TAU); ctx.fill();
  moNho(k, MN.x, MN.y, MN.s, { dk: Math.max(0, -dk * 0.6), huong: o.bia ? 0 : o.huong, burn: o.burn, weed: o.weed });
  if (o.bia) { biaNho(k, o.bia, dk * 0.6); if (o.huong) huong(k, MN.x + 80 * MN.s, MN.y - 30 * MN.s, o.huong, o.burn ?? 0, MN.s); }
}
// Bia nhỏ của ngôi mộ (rộng hơn bia trong chung.js để chữ "ĐỖ VĂN HOÀ" không tràn mép đá).
function biaNho(k, text, dk = 0) {
  const { ctx } = k, s = MN.s; ctx.save(); ctx.translate(MN.x, MN.y); ctx.scale(s, s);
  P(ctx, vary('#b8b0a0', dk), 3, () => ctx.roundRect(-60, -158, 120, 130, 8));
  P(ctx, null, 1.5, () => ctx.roundRect(-52, -150, 104, 114, 5), vary('#8a8270', dk));
  ctx.fillStyle = vary('#3a2c20', dk); ctx.textAlign = 'center';
  text.split('\n').forEach((l, i) => { ctx.font = `700 ${i ? 15 : 14}px "Be Vietnam Pro"`; ctx.fillText(l, 0, -122 + i * 26); });
  ctx.restore();
}
// Hai bó hương trên mộ nhỏ (b = độ cháy; null = không vẽ).
function haiBo(k, b1, b2) { if (b1 != null) huong(k, HX[0], HY, 3, b1, MN.s); if (b2 != null) huong(k, HX[1], HY, 3, b2, MN.s); }
// Chân hương đã tàn: chỉ còn cán đỏ + tàn tro, không lửa, không khói.
function chanHuong(k, x, y, n = 3, s = 1) {
  const { ctx } = k; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const dx = (i - (n - 1) / 2) * 14 * s, a = (i - (n - 1) / 2) * 0.08, ex = x + dx + Math.sin(a) * 50 * s, ey = y - 50 * s;
    ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(x + dx, y); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = '#8e8a84'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex + Math.sin(a) * 6 * s, ey - 6 * s); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(170,165,158,0.9)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(x - 22 * s + R(k, i + 1400) * 44 * s, y - 2 - R(k, i + 1401) * 4, 2.5 * s, 0, TAU); ctx.fill(); }
}
const haiChan = (k) => { chanHuong(k, HX[0], HY, 3, MN.s); chanHuong(k, HX[1], HY, 3, MN.s); };
// Lớp đất mới đắp lên mộ nhỏ.
function datMoi(k, a) {
  if (a <= 0) return; const { ctx } = k, s = MN.s; ctx.save(); ctx.globalAlpha *= a;
  P(ctx, '#6e5236', 2.5, () => { ctx.moveTo(MN.x - 114 * s, MN.y - 2); ctx.quadraticCurveTo(MN.x, MN.y - 90 * s, MN.x + 114 * s, MN.y - 2); ctx.closePath(); });
  ctx.fillStyle = '#5a422a'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(MN.x - 80 * s + R(k, i + 1420) * 160 * s, MN.y - 10 - R(k, i + 1421) * 30 * s, 4, 0, TAU); ctx.fill(); }
  ctx.restore();
}

// ---------- ĐỒNG LÚA + BỜ RUỘNG + đường cái xa (đêm / rạng đông) ----------
function dong(k, time = 'night') {
  const { ctx, W, H } = k, dk = DKT[time] ?? 0;
  bauTroi(k, time, 660);
  P(ctx, vary('#9c8c6c', dk), 2, () => ctx.rect(-300, 640, W + 600, 22));
  P(ctx, vary('#5e7440', dk), 0, () => ctx.rect(-300, 662, W + 600, H));
  ctx.strokeStyle = vary('#4a5e32', dk); ctx.lineWidth = 2.5;
  for (let y = 676, i = 0; y < H + 40; y += 14 + i * 2.2, i++) { ctx.beginPath(); for (let x = -300; x <= W + 300; x += 60) { const yy = y + Math.sin(x / 90 + i) * 3; if (x === -300) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); } ctx.stroke(); }
  if (time === 'dawn') { ctx.fillStyle = 'rgba(255,214,170,0.2)'; for (let i = 0; i < 9; i++) ctx.fillRect(R(k, i + 1600) * W, 700 + R(k, i + 1601) * 180, 120 + R(k, i + 1602) * 160, 4); }
  P(ctx, vary('#8a7052', dk), 3, () => { ctx.moveTo(-300, 928); ctx.quadraticCurveTo(960, 906, W + 300, 928); ctx.lineTo(W + 300, 992); ctx.quadraticCurveTo(960, 976, -300, 992); ctx.closePath(); });
  ctx.strokeStyle = vary('#5e7a3e', dk); ctx.lineWidth = 3;
  for (let i = 0; i < 50; i++) { const x = -200 + i * 48 + R(k, i + 1620) * 20, y = 926 - Math.sin(((x + 300) / 2520) * Math.PI) * 10; ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x - 5, y - 10); ctx.moveTo(x, y + 6); ctx.lineTo(x + 6, y - 9); ctx.stroke(); }
}
// Xe khách (nhìn nghiêng), đầu xe quay phải; chân bánh tại y.
function xeKhach(k, x, y, s = 1, lights = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#2c1f17'; for (const wx of [-260, 250]) { ctx.beginPath(); ctx.arc(wx, -40, 52, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#c8b060'; ctx.strokeStyle = '#2c1f17'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-420, -330, 840, 290, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4e7a8a'; ctx.fillRect(-420, -150, 840, 30);
  ctx.fillStyle = '#9ab4c0'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.roundRect(-390 + i * 118, -300, 96, 110, 8); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#2c1f17'; ctx.font = '800 30px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('HÀ NỘI', 0, -66);
  if (lights > 0) { const g = ctx.createRadialGradient(420, -90, 0, 420, -90, 160); g.addColorStop(0, `rgba(255,230,160,${0.8 * lights})`); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(420, -90, 160, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Cái làn tre xách tay: (x, y) = đỉnh quai (đặt ở bàn tay), cao ~120·s.
function lan(k, x, y, s = 1, r = 0, full = true) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); ctx.translate(0, 90);
  ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, -40, 50, Math.PI, 0); ctx.stroke(); ctx.strokeStyle = '#9a7442'; ctx.lineWidth = 5; ctx.stroke();
  if (full) { P(ctx, '#d0802c', 2.5, () => ctx.arc(-26, -46, 18, 0, TAU)); P(ctx, '#d88a30', 2.5, () => ctx.arc(10, -50, 18, 0, TAU)); ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(30, -40); ctx.lineTo(54, -104); ctx.moveTo(38, -40); ctx.lineTo(60, -100); ctx.stroke(); }
  P(ctx, '#b48c52', 3.5, () => { ctx.moveTo(-70, -42); ctx.lineTo(70, -42); ctx.lineTo(56, 30); ctx.lineTo(-56, 30); ctx.closePath(); });
  ctx.strokeStyle = '#8a6636'; ctx.lineWidth = 2.5; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 20, -42); ctx.lineTo(i * 16, 30); ctx.stroke(); } for (const yy of [-18, 6]) { ctx.beginPath(); ctx.moveTo(-66, yy); ctx.lineTo(62, yy); ctx.stroke(); }
  ctx.restore();
}
const cam = (k, x, y, r = 9) => P(k.ctx, '#d0802c', 2, () => k.ctx.arc(x, y, r, 0, TAU));

// ---------- ĐÈN PIN ----------
function denPin(k, x, y, a) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  P(ctx, '#3c3c44', 2.5, () => ctx.roundRect(-30, -7, 40, 14, 4)); P(ctx, '#62626c', 2.5, () => ctx.roundRect(8, -10, 16, 20, 3));
  P(ctx, '#fff4d0', 0, () => ctx.ellipse(24, 0, 3, 8, 0, 0, TAU));
  ctx.restore();
}
// Vệt sáng đèn pin (vẽ SAU shade): nón sáng từ (x, y) tới điểm rọi (bx, by) + quầng trên đất.
function vetDen(k, x, y, bx, by, rr = 110, a = 1) {
  const { ctx } = k, ang = Math.atan2(by - y, bx - x), d = Math.hypot(bx - x, by - y);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, 0, d, 0); g.addColorStop(0, `rgba(255,236,190,${0.3 * a})`); g.addColorStop(1, `rgba(255,236,190,${0.04 * a})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(22, -7); ctx.lineTo(d, -rr * 0.7); ctx.lineTo(d, rr * 0.7); ctx.lineTo(22, 7); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const sg = ctx.createRadialGradient(bx, by, 0, bx, by, rr * 1.3); sg.addColorStop(0, `rgba(255,236,190,${0.22 * a})`); sg.addColorStop(1, 'rgba(255,236,190,0)');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.ellipse(bx, by, rr * 1.3, rr * 0.7, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

// ---------- cận mặt (theo mat() tập 142) ----------
function mat(k, p, o = {}) {
  const { ctx } = k;
  black(k, o.bg ?? '#141019');
  const g = ctx.createRadialGradient(960, 420, 0, 960, 420, 700); g.addColorStop(0, o.glow ?? 'rgba(120,96,70,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 1680);
  zoom(k, 960, 430, 2.3, () => ch(k, 960, 860, 560, { ...p, view: o.view ?? 'front', arms: o.arms ?? 'chest', face: o.face ?? 'calm', tears: o.tears ?? 0, talk: o.talk ?? 0, look: o.look ?? 0, tilt: o.tilt ?? 0 }));
  shade(k, o.a ?? 0.45, [{ x: 960, y: 450, r: 740, warm: o.warm ?? 1 }], { vig: 0.6 });
}

// ---------- LỊCH BLOC treo tường (tháng 8/2003). o.flip 0..1: tờ ngày 7 lật lên để lộ ngày 8; o.hi tô dòng âm lịch ----------
function lich(k, x, y, s = 1, o = {}) {
  const { ctx } = k, f = o.flip ?? 1, hi = o.hi ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#1a120c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-70, -340); ctx.lineTo(0, -392); ctx.lineTo(70, -340); ctx.stroke(); P(ctx, '#8a8070', 2, () => ctx.arc(0, -394, 8, 0, TAU));
  P(ctx, '#7a2a22', 3.5, () => ctx.roundRect(-210, -345, 420, 650, 10));
  k.text('THÁNG 8', 0, -296, { size: 50, font: 'title', color: '#f2e6c8' });
  k.text('2003', 0, -252, { size: 28, font: 'title', color: '#e8c46a' });
  for (let i = 4; i > 0; i--) P(ctx, '#e0d6c0', 1.5, () => ctx.rect(-180 + i, -214, 360, 470 + i * 4));
  const page = (n, thu, am, hl) => {
    P(ctx, '#f4eee0', 2.5, () => ctx.rect(-180, -214, 360, 470));
    k.text(thu, 0, -172, { size: 30, font: 'title', color: '#3a2c20' });
    k.text(String(n), 0, 0, { size: 250, font: 'title', color: '#b8322a' });
    ctx.strokeStyle = 'rgba(60,40,30,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-150, 140); ctx.lineTo(150, 140); ctx.stroke();
    if (hl > 0) { ctx.fillStyle = `rgba(242,178,74,${0.55 * hl})`; ctx.fillRect(-166, 156, 332, 54); }
    k.text(am, 0, 184, { size: 34, font: 'title', color: '#2a1c14' });
    k.text('ÂM LỊCH · QUÝ MÙI', 0, 230, { size: 20, color: '#5a4a3a' });
  };
  page(8, 'THỨ SÁU', '11 THÁNG BẢY', hi);
  if (f < 1) {
    ctx.save(); ctx.translate(0, -214);
    if (f < 0.5) { ctx.scale(1, Math.max(0.001, 1 - f * 2)); ctx.translate(0, 214); page(7, 'THỨ NĂM', '10 THÁNG BẢY', 0); }
    else { ctx.globalAlpha *= Math.max(0, 1 - (f - 0.5) * 2.2); ctx.scale(1, -(f - 0.5) * 1.2); P(ctx, '#e8e0cc', 2.5, () => ctx.rect(-180, 0, 360, 470)); }
    ctx.restore();
    // bàn tay mẹ cầm góc tờ lịch
    const hy = f < 0.5 ? -214 + 470 * (1 - f * 2) : -214 - 470 * (f - 0.5) * 1.2;
    if (f > 0.02 && f < 0.48) { P(ctx, ME.skin, 3, () => ctx.ellipse(150, hy + 10, 34, 26, -0.4, 0, TAU)); for (let i = 0; i < 3; i++) P(ctx, ME.skin, 2.5, () => ctx.ellipse(118 + i * 6, hy - 8 + i * 14, 22, 9, -0.2, 0, TAU)); }
  }
  ctx.restore();
}

// ---------- GIẤY KHAI SINH của bố (tên Hoà), toàn khung ----------
function khaiSinh(k, hi = 0) {
  const { ctx } = k; black(k, '#1a130d'); aim(k, 960);
  ctx.save(); ctx.translate(960, 540); ctx.rotate(-0.018);
  P(ctx, '#e2d8bc', 3, () => ctx.rect(-370, -420, 740, 840));
  ctx.fillStyle = 'rgba(120,80,40,0.16)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse((R(k, i + 1480) - 0.5) * 620, (R(k, i + 1481) - 0.5) * 700, 70, 44, 0, 0, TAU); ctx.fill(); }
  k.text('VIỆT NAM DÂN CHỦ CỘNG HOÀ', 0, -366, { size: 28, font: 'title', color: '#2a2a30' });
  k.text('Độc lập – Tự do – Hạnh phúc', 0, -326, { size: 24, color: '#2a2a30' });
  k.text('GIẤY KHAI SINH', 0, -246, { size: 60, font: 'title', color: '#8a2a22' });
  if (hi > 0) { ctx.fillStyle = `rgba(242,178,74,${0.5 * hi})`; ctx.fillRect(-320, -160, 640, 64); }
  const L = [['Họ và tên:', 'ĐỖ VĂN HOÀ'], ['Sinh ngày:', '30 tháng 7 năm 1967'], ['Nơi sinh:', 'Trạm xá xã Vân Khê'], ['Họ tên cha:', 'Đỗ Văn Hiển']];
  L.forEach(([a, b], i) => { const y = -128 + i * 86; k.text(a, -300, y, { size: 30, color: '#4a4038', align: 'left' }); k.text(b, -110, y, { size: i ? 34 : 40, font: i ? undefined : 'title', color: '#243054', align: 'left', maxWidth: 400 }); });
  ctx.save(); ctx.globalAlpha = 0.55; ctx.strokeStyle = '#b03028'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(200, 290, 78, 0, TAU); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(200, 290, 58, 0, TAU); ctx.stroke(); ctx.fillStyle = '#b03028'; ctx.beginPath(); ctx.arc(200, 290, 14, 0, TAU); ctx.fill(); ctx.restore();
  ctx.strokeStyle = '#243054'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(120, 300); ctx.bezierCurveTo(160, 250, 190, 330, 230, 280); ctx.bezierCurveTo(250, 260, 270, 300, 300, 290); ctx.stroke();
  ctx.restore();
}

// ---------- ẢNH THỜ (khung + người, đen trắng) ----------
function anh(k, x, y, s, p, years) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#3a2418', 4, () => ctx.rect(-80, -100, 160, 200)); P(ctx, '#9a9488', 2, () => ctx.rect(-64, -84, 128, 150));
  ctx.save(); ctx.beginPath(); ctx.rect(-64, -84, 128, 150); ctx.clip();
  doll(k, 0, 150, 300, { ...p, face: 'calm', shadow: false, view: 'front', arms: 'down', vw: 0 });
  ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(-64, -84, 128, 150);
  ctx.restore();
  P(ctx, '#e8e0c8', 0, () => ctx.rect(-64, 70, 128, 26)); ctx.fillStyle = '#2a1c14'; ctx.font = '600 15px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText(years, 0, 89);
  ctx.restore();
}
// Bàn thờ năm 2026 nhìn gần: ảnh bà nội · ông · bà Thanh, bát hương, hộp sắt mở có vòng bạc.
function banTho26(k) {
  const { ctx, W, H } = k;
  ctx.fillStyle = '#4a3428'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#1a100a'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 1460) * W, R(k, i + 1461) * 700, 160, 60, 0, 0, TAU); ctx.fill(); } ctx.restore();
  P(ctx, '#7a2a1e', 3, () => ctx.rect(600, 170, 720, 70)); ctx.save(); ctx.fillStyle = '#e8c46a'; ctx.font = '700 34px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('ĐỨC LƯU QUANG', 960, 218); ctx.restore();
  anh(k, 700, 612, 0.95, BANOI_GIA, '1930 – 1995');
  anh(k, 960, 590, 1.05, ONG, YEARS);
  anh(k, 1220, 612, 0.95, THANH_N, '1945 – 2019');
  P(ctx, '#6a2a1e', 3.5, () => ctx.rect(470, 780, 980, 30)); P(ctx, '#5a2018', 3.5, () => ctx.rect(500, 810, 920, 400));
  ctx.strokeStyle = '#7a3a28'; ctx.lineWidth = 3; ctx.strokeRect(560, 850, 800, 200);
  for (const x of [560, 1360]) { P(ctx, '#c8b070', 2.5, () => { ctx.moveTo(x - 16, 780); ctx.lineTo(x - 10, 690); ctx.lineTo(x + 10, 690); ctx.lineTo(x + 16, 780); ctx.closePath(); }); P(ctx, '#e8e0cc', 2, () => ctx.rect(x - 8, 640, 16, 50)); P(ctx, '#ffb347', 0, () => ctx.ellipse(x, 628, 6, 12, 0, 0, TAU)); }
  P(ctx, '#a08a5a', 3, () => { ctx.moveTo(906, 780); ctx.lineTo(916, 730); ctx.lineTo(1004, 730); ctx.lineTo(1014, 780); ctx.closePath(); });
  huong(k, 960, 732, 3, 0.35, 0.6);
  hopSat(k, 1180, 780, 0.36, { open: 1 }); vongBac(k, 1172, 718, 34, { tarnish: 0.35 });
}

// ---------- GIẤC MƠ CỦA BÀ THANH: cửa một căn nhà phố Hà Nội ban đêm, nhìn từ trong ra ----------
// o.fig: độ hiện của bóng áo blu ngoài cửa (≤ 0.4, không mặt), o.bow 0..1 cúi đầu.
function cuaHN(k, o = {}) {
  const { ctx, W, H } = k, x0 = 700, x1 = 1220, y0 = 150, y1 = 930;
  ctx.fillStyle = '#2e2620'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#5a4a3a'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 1700) * W, R(k, i + 1701) * 800, 150, 60, 0, 0, TAU); ctx.fill(); } ctx.restore();
  ctx.fillStyle = '#3e342c'; ctx.fillRect(-300, y1, W + 600, 400);
  ctx.strokeStyle = 'rgba(20,14,10,0.6)'; ctx.lineWidth = 2; for (let y = y1 + 34; y < H + 60; y += 44) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); } for (let x = -300; x < W + 300; x += 110) { ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x + (x - 960) * 0.25, H + 60); ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#0a0e18'); g.addColorStop(1, '#1e2430'); ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  P(ctx, '#262a30', 2, () => ctx.rect(x0 - 20, 330, 300, 500)); P(ctx, '#20242a', 2, () => ctx.rect(x0 + 280, 280, 320, 550));
  ctx.fillStyle = 'rgba(232,196,110,0.5)'; ctx.fillRect(x0 + 70, 420, 64, 84); ctx.fillStyle = 'rgba(30,34,40,1)'; ctx.fillRect(x0 + 330, 380, 70, 90); ctx.fillRect(x0 + 430, 380, 70, 90);
  ctx.strokeStyle = '#14161a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 + 280, 520); ctx.lineTo(x0 + 600, 520); ctx.stroke(); for (let x = x0 + 290; x < x0 + 600; x += 22) { ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x, 570); ctx.stroke(); }
  ctx.strokeStyle = '#101214'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(1170, 840); ctx.lineTo(1170, 270); ctx.lineTo(1120, 250); ctx.stroke();
  const lg = ctx.createRadialGradient(1118, 262, 0, 1118, 262, 220); lg.addColorStop(0, 'rgba(255,210,140,0.55)'); lg.addColorStop(1, 'rgba(255,210,140,0)'); ctx.fillStyle = lg; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  P(ctx, '#2c2e32', 0, () => ctx.rect(x0, 820, x1 - x0, 120));
  if (o.fig) bongBlu(k, 958, 905, 540, Math.min(0.4, o.fig), o.bow ?? 0);
  ctx.restore();
  P(ctx, '#3a2618', 4, () => ctx.rect(x0 - 40, y0 - 40, 40, y1 - y0 + 40)); P(ctx, '#3a2618', 4, () => ctx.rect(x1, y0 - 40, 40, y1 - y0 + 40)); P(ctx, '#3a2618', 4, () => ctx.rect(x0 - 40, y0 - 40, x1 - x0 + 80, 40));
  for (const d of [-1, 1]) {
    const e = d < 0 ? x0 - 40 : x1 + 40, f2 = e + d * 170;
    P(ctx, '#5a3e28', 3.5, () => { ctx.moveTo(e, y0 - 20); ctx.lineTo(f2, y0 + 30); ctx.lineTo(f2, y1 + 30); ctx.lineTo(e, y1); ctx.closePath(); });
    ctx.strokeStyle = '#3e2a1a'; ctx.lineWidth = 3; for (let i = 1; i < 4; i++) { const u = i / 4, xx = e + (f2 - e) * u; ctx.beginPath(); ctx.moveTo(xx, y0 - 20 + 50 * u + 20); ctx.lineTo(xx, y1 + 30 * u - 20); ctx.stroke(); }
  }
  P(ctx, '#5a4030', 3, () => ctx.rect(x0 - 40, y1 - 10, x1 - x0 + 80, 26));
}
// Bóng người áo blu trắng mờ: không mặt, không chi tiết, đầu cúi. (x, y) chân, cao h.
function bongBlu(k, x, y, h, a = 0.35, bow = 0) {
  const { ctx } = k, s = h / 100; ctx.save(); ctx.globalAlpha *= a; ctx.filter = 'blur(6px)'; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#8a94a2'; ctx.fillRect(-9, -30, 7, 30); ctx.fillRect(2, -30, 7, 30);
  ctx.fillStyle = '#e8eef4'; ctx.beginPath(); ctx.moveTo(-15, -80); ctx.lineTo(15, -80); ctx.lineTo(20, -28); ctx.lineTo(-20, -28); ctx.closePath(); ctx.fill();
  ctx.fillRect(-21, -78, 6, 38); ctx.fillRect(15, -78, 6, 38);
  ctx.fillStyle = '#aab2be'; ctx.beginPath(); ctx.ellipse(0, -90 + bow * 4, 9, 11, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// Tấm bia đá chú Toàn khuân về (chưa khắc).
function biaDa(k, x, y, s = 1, r = -0.08) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); P(ctx, '#b8b0a0', 3, () => ctx.roundRect(-46, -120, 92, 120, 8)); ctx.fillStyle = 'rgba(90,84,74,0.35)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-30 + R(k, i + 1440) * 60, -100 + R(k, i + 1441) * 90, 6, 0, TAU); ctx.fill(); } ctx.restore(); }
// Giấy tờ rơi trên sàn (nhìn xiên).
function giayTo(k, x, y, r = 0) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(1, 0.45); P(ctx, '#e2d8c0', 2, () => ctx.rect(-40, -26, 80, 52)); ctx.strokeStyle = 'rgba(60,60,90,0.5)'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-30, -14 + i * 10); ctx.lineTo(24, -14 + i * 10); ctx.stroke(); } ctx.restore(); }
// Ba nén hương cầm tay (đầu đỏ + khói), chân tại (x, y).
function nenTay(k, x, y, s = 1) {
  const { ctx } = k, t = k.gt ?? 0; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const dx = (i - 1) * 8 * s, tx = x + dx * 1.6, ty = y - 120 * s;
    ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(x + dx, y + 20 * s); ctx.lineTo(x + dx * 1.2, y - 30 * s); ctx.stroke();
    ctx.strokeStyle = '#6a4a32'; ctx.lineWidth = 3.4 * s; ctx.beginPath(); ctx.moveTo(x + dx * 1.2, y - 30 * s); ctx.lineTo(tx, ty); ctx.stroke();
    const gl = ctx.createRadialGradient(tx, ty, 0, tx, ty, 12 * s); gl.addColorStop(0, 'rgba(255,140,60,0.95)'); gl.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(tx, ty, 12 * s, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(220,220,225,0.35)'; ctx.lineWidth = 2.5 * s; ctx.beginPath(); ctx.moveTo(tx, ty); for (let j = 1; j < 10; j++) ctx.lineTo(tx + Math.sin(t * 1.3 + j * 0.7 + i) * 7 * s * j * 0.4, ty - j * 14 * s); ctx.stroke();
  }
}

// =====================================================================================
// CHƯƠNG 5 — NGƯỜI MẸ Ở NGÔI MỘ NHỎ (hồi tưởng 1968, phủ cold)
// =====================================================================================
export const s30 = {
  sfx: [['wind', 'b', 0.3], ['creak', 'c', 0.3]],
  draw(k) {
    if (k.t < k.cue('c')) {
      // cô Thanh về, đi tới cổng tre
      const p = k.at('a', 7, 'linear'), x = k.lerp(1560, 1120, p);
      up(k, () => congNha(k, { time: 'day' }, () => ch(k, x, 830, 470, { ...THANH_67, view: 'side', flip: true, action: p < 1 ? 'walk' : 'stand', face: 'sad', arms: p < 1 ? 'down' : 'chest' })));
      dimDay(k, 0.24); cold(k);
      if (k.t < k.cue('a', 3)) chapter(k, 5, 'Người Mẹ Ở Ngôi Mộ Nhỏ');
      tag(k, 'MÙA HÈ NĂM 1968', 'b');
      return;
    }
    const m = split(k, 'c', 'end', 0.55);
    if (k.t < m) {
      // bà nội ôm thằng bé một tuổi trốn trong buồng, sau màn
      zoom(k, 1000, 640, 1.3, () => buong(k, { net: 0.9 }, () => { ch(k, 1000, 800, 320, { ...BANOI_67, view: 'side', flip: true, action: 'sit', face: 'fear', arms: 'chest' }); boc(k, 985, 732, 0.6, { r: 0.2 }); }));
      shade(k, 0.72, [{ x: 980, y: 560, r: 620 }, { x: 260, y: 520, r: 380 }], { vig: 0.6 }); cold(k);
      return;
    }
    // ông ra sân tiếp cô
    const q = k.at(m, 3.5, 'linear');
    up(k, () => {
      sanNha(k, { time: 'day', gateOpen: true });
      ch(k, SAN.gate - 130, 975, 330, { ...THANH_67, view: 'side', flip: true, face: 'sad', arms: 'chest' });
      ch(k, k.lerp(990, 1230, q), 970, 340, { ...ONG_67, view: 'side', action: q < 1 ? 'walk' : 'stand', face: 'blank', arms: 'down' });
    });
    dimDay(k, 0.22); cold(k);
  },
};

export const s31 = {
  sfx: [['wind', 'c', 0.25]],
  draw(k) {
    const m1 = split(k, 'a', 'b', 0.45), m2 = split(k, 'b', 'c', 0.5), m3 = split(k, 'c', 'd', 0.5);
    if (k.t < m1) {
      up(k, () => {
        sanNha(k, { time: 'day', gateOpen: true });
        ch(k, SAN.gate - 130, 975, 330, { ...THANH_67, view: 'side', flip: true, face: 'shock', arms: 'chest' });
        ch(k, 1230, 970, 340, { ...ONG_67, view: 'side', face: 'sad', arms: 'down', talk: 0.45 });
      });
      dimDay(k, 0.22); cold(k); return;
    }
    if (k.t < k.cue('b')) {
      // ông dẫn cô ra nghĩa địa, chỉ ngôi mộ nhỏ
      up(k, () => {
        nghiaDia(k, { time: 'day' });
        ch(k, 880, 985, 310, { ...THANH_67, view: 'side', face: 'sad', arms: 'chest' });
        ch(k, 1250, 985, 340, { ...ONG_67, view: 'side', flip: true, face: 'blank', arms: 'point' });
      });
      dimDay(k); cold(k); return;
    }
    if (k.t < m2) { mat(k, THANH_67, { face: 'sad', talk: 0.5, bg: '#18202a' }); cold(k); return; }
    if (k.t < k.cue('c')) { mat(k, ONG_67, { face: 'blank', talk: 0.4, look: -0.6, bg: '#18202a' }); cold(k); return; }
    if (k.t < m3) {
      // cô ngồi bên mộ đến tối
      up(k, () => { nghiaDia(k, { time: 'dusk' }); ch(k, 900, 990, 300, { ...THANH_67, view: 'side', action: 'sit', face: 'sad', arms: 'chest' }); });
      sh(k, 0.55, [{ x: 1400, y: 620, r: 1100, warm: 1 }, { x: 980, y: 820, r: 500 }], { vig: 0.55 }); cold(k); return;
    }
    const { ctx } = k, hx = KHE.x, hy = KHE.y;
    if (k.t < k.cue('d')) {
      // sáng hôm sau: ông trồng cây khế non giữa sân, đè lên cái hộp sắt
      up(k, () => {
        sanNha(k, { time: 'day' });
        P(ctx, '#7a5a3e', 3, () => { ctx.moveTo(hx + 110, hy + 24); ctx.quadraticCurveTo(hx + 180, hy - 46, hx + 250, hy + 24); ctx.closePath(); });
        P(ctx, '#3a2a1c', 3, () => ctx.ellipse(hx, hy + 8, 116, 30, 0, 0, TAU));
        ctx.save(); ctx.beginPath(); ctx.rect(hx - 200, hy - 300, 400, 330); ctx.clip(); hopSat(k, hx, hy + 22, 0.3); ctx.restore();
        cayKhe(k, hx + 30, hy + 10, 0.27, { fruit: false });
        ch(k, hx - 150, 975, 330, { ...ONG_67, view: 'side', action: 'kneel', face: 'blank', arms: 'point' });
      });
      dimDay(k, 0.2); cold(k); return;
    }
    // 8/8/1968: cây khế non đã trồng, bà nội bế thằng bé tròn một tuổi
    up(k, () => {
      sanNha(k, { time: 'day' });
      P(ctx, '#6e5236', 3, () => { ctx.moveTo(hx - 110, hy + 14); ctx.quadraticCurveTo(hx, hy - 24, hx + 110, hy + 14); ctx.closePath(); });
      cayKhe(k, hx, hy, 0.3, { fruit: false });
      ch(k, hx - 180, 975, 340, { ...ONG_67, view: 'side', face: 'blank', arms: 'down' });
      ch(k, hx - 360, 975, 320, { ...BANOI_67, view: 'side', face: 'calm', arms: 'hold' }); boc(k, hx - 330, 860, 0.62);
    });
    dimDay(k, 0.2); cold(k);
    tag(k, '8/8/1968', 'd');
  },
};

export const s32 = {
  sfx: [['wind', 'a', 0.25]],
  draw(k) {
    const light = [{ x: 1500, y: 560, r: 1300 }, { x: MN.x, y: MN.y - 120, r: 340, warm: 0.6 }];
    if (k.t < k.cue('b')) {
      // sáng 14 tháng Bảy: cô Thanh thắp hương mộ nhỏ
      up(k, () => { nghiaDia(k, { time: 'dawn', huong: 3, burn: 0.05 }); ch(k, 930, 990, 300, { ...THANH_67, view: 'side', action: 'kneel', face: 'sad', arms: 'point' }); suong(k, 0.4, 900, 180); });
      sh(k, 0.4, light, { vig: 0.5 }); cold(k, 0.55);
      tag(k, 'MƯỜI BỐN THÁNG BẢY · NĂM NÀO CŨNG VẬY', 'a');
      return;
    }
    // ông đứng sau bụi tre đầu nghĩa địa nhìn sang; từ {c}: 35 năm sau, cả hai đã già
    const old = after(k, 'c');
    up(k, () => {
      nghiaDia(k, { time: 'dawn', huong: 3, burn: 0.1, treFn: () => ch(k, TRE.x + 105, 935, 330, { ...(old ? ONG : ONG_67), view: 'side', face: 'sad', arms: 'down', look: 0.3 }) });
      ch(k, 930, 990, 300, { ...(old ? THANH : THANH_67), view: 'side', action: 'kneel', face: 'sad', arms: 'chest' });
      suong(k, 0.4, 900, 180);
    });
    sh(k, old ? 0.36 : 0.4, light, { vig: 0.5 }); cold(k, old ? 0.25 : 0.55);
    quote(k, 'Ba mươi lăm năm. Không năm nào ông bước ra.', 'c', { color: AMBER, size: 58 });
  },
};

export const s33 = {
  sfx: [['tick', 'a', 0.25]],
  // khung cố định: giữa ông và bà Mùi · cận mặt · cảnh lục tủ lệch phải để thấy cái tủ mở
  vx: (k) => (k.t < k.cue('q2') ? 1115 : k.t < k.cue('c') ? 960 : 1180),
  draw(k) {
    // Tết 2002, đêm, nhà bà Mùi: ông và bà Mùi ngồi bên đèn dầu
    const ban = (to, tm, look = 0) => {
      up(k, () => {
        gianNha(k, { chieu: true, bed: false }); oil(k, GIAN.lamp.x, 680, 0.85);
        ch(k, 900, 975, 310, { ...ONG, view: 'side', action: 'sit', face: 'sad', arms: 'chest', talk: to, look });
        ch(k, 1330, 975, 300, { ...MUI, view: 'side', flip: true, action: 'sit', face: 'sad', arms: 'chest', talk: tm });
      });
      sh(k, 0.78, [{ x: GIAN.lamp.x, y: 590, r: 660, warm: 1, flicker: 1 }], { vig: 0.55 });
    };
    if (k.t < k.cue('q')) { ban(0, 0); tag(k, 'TẾT NĂM 2002 · NHÀ BÀ MÙI', 'a'); return; }
    if (k.t < k.cue('b')) { ban(0.5, 0); quote(k, 'Tôi chẳng sống được bao lâu nữa. Chị ấy cũng già rồi.', 'q', { size: 54 }); return; }
    if (k.t < k.cue('q2')) { ban(0, 0.5, Math.sin(k.t * 5) * 0.7 * k.at(k.cue('q2', -1.6), 0.4)); return; }
    if (k.t < k.cue('c')) { mat(k, ONG, { face: 'sad', talk: 0.45, look: -0.4, bg: '#1a1410' }); quote(k, 'Tôi không dám. Để tôi đi rồi, tôi nói.', 'q2', { color: COLD, size: 58 }); return; }
    // năm 2003: nhà tôi lục tủ của ông, không có lá thư nào
    up(k, () => {
      nha(k, { time: 'day', tu: 1, years: YEARS });
      for (const [x, y, r] of [[1120, 1000, 0.2], [1300, 1015, -0.3], [1200, 1030, 0.5], [1360, 995, 0.1]]) giayTo(k, x, y, r);
      ch(k, 1010, 985, 310, { ...ME, view: 'side', face: 'sad', arms: 'chest' });
      ch(k, 1220, 990, 330, { ...BO, view: 'side', action: 'kneel', face: 'sad', arms: 'hold' });
    });
    shade(k, 0.3, [{ x: 1200, y: 400, r: 1200 }], { vig: 0.5 });
  },
};

export const s34 = {
  sfx: [['whoosh', ['c', 0.4], 0.25]],
  draw(k) {
    // tối 8/8/2003: bố, chú Toàn, mẹ quanh đèn dầu
    const quanh = (tb, tc) => {
      up(k, () => {
        nha(k, { time: 'night', years: YEARS, incense: true }); hopSat(k, NHA.altar + 130, 560, 0.2);
        oil(k, 940, 960, 0.75);
        ch(k, 600, 985, 300, { ...ME, view: 'side', action: 'sit', face: 'sad', arms: 'chest' });
        ch(k, 780, 985, 330, { ...BO, view: 'side', action: 'sit', face: 'blank', arms: 'hold', talk: tb });
        ch(k, 1100, 985, 330, { ...CHU, view: 'side', flip: true, action: 'sit', face: 'blank', arms: 'chest', talk: tc });
      });
      sh(k, 0.8, [{ x: 940, y: 880, r: 620, warm: 1, flicker: 1 }, { x: NHA.altar, y: 470, r: 280 }], { vig: 0.55 });
    };
    if (k.t < k.cue('b')) { quanh(0.4, 0); tag(k, 'TỐI 8/8/2003', 'a'); return; }
    if (k.t < k.cue('q')) { mat(k, CHU, { face: 'blank', look: 0.3, bg: '#1a1410' }); return; }
    if (k.t < k.cue('c')) { quanh(0, 0.5); quote(k, 'Hôm nay là mười mấy âm rồi?', 'q', { size: 56 }); return; }
    // mẹ lật tờ lịch
    const { ctx } = k;
    ctx.fillStyle = '#3a2c20'; ctx.fillRect(-300, -300, 2520, 1680);
    ctx.save(); ctx.globalAlpha = 0.14; ctx.fillStyle = '#120a06'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 1720) * 1920, R(k, i + 1721) * 1080, 180, 70, 0, 0, TAU); ctx.fill(); } ctx.restore();
    aim(k, 960);
    lich(k, 960, 590, 0.92, { flip: k.at(k.cue('c', 0.3), 1.3, 'inOut'), hi: k.at(k.cue('q2', 0.3), 0.8) });
    shade(k, 0.55, [{ x: 960, y: 560, r: 720, warm: 1, flicker: 1 }], { vig: 0.6 });
    quote(k, 'Mười một. Ba hôm nữa là mười bốn tháng Bảy.', 'q2', { size: 56 });
  },
};

export const s35 = {
  sfx: [['owl', ['c', 1], 0.3]],
  draw(k) {
    const m = split(k, 'a', 'b', 0.55);
    if (k.t < k.cue('b')) {
      // bố nhổ cỏ, đắp đất ngôi mộ nhỏ, rồi ngồi đó
      const pull = k.t < m;
      up(k, () => {
        nghiaDia(k, { time: 'day', weed: pull });
        datMoi(k, k.at(m, 1.2));
        ch(k, MN.x + 160, 990, 330, { ...BO, view: 'side', flip: true, action: pull ? 'kneel' : 'sit', face: pull ? 'calm' : 'sad', arms: pull ? (Math.sin(k.t * 3) > 0 ? 'hold' : 'point') : 'chest' });
      });
      dimDay(k);
      return;
    }
    if (k.t < k.cue('c')) {
      up(k, () => {
        nghiaDia(k, { time: 'day', weed: false }); datMoi(k, 1);
        ch(k, MN.x + 160, 990, 330, { ...BO, view: 'side', flip: true, action: 'sit', face: 'sad', arms: 'chest', talk: after(k, 'q') ? 0.45 : 0 });
        ch(k, MN.x + 360, 995, 260, { ...TOI, view: 'side', flip: true, face: 'sad', arms: 'down' });
      });
      sh(k, 0.32, [{ x: 1400, y: 400, r: 1500, warm: 0.6 }], { vig: 0.5 });
      quote(k, 'Bố thắp hương cho nó ba mươi mấy cái Tết, mà không biết nó là ai.', 'q', { size: 54 });
      return;
    }
    // đêm mười ba: chó nằm yên dưới gốc khế, bố ngồi ngoài hiên không ngủ
    up(k, () => {
      sanKhe(k, { time: 'night', moon: true });
      oil(k, 700, 815, 0.6);
      ch(k, 860, 850, 300, { ...BO, view: 'side', action: 'sit', face: 'blank', arms: 'chest' });
      cho(k, KHE.x - 70, 978, 0.9, { sleep: true, dk: 0.35, flip: true });
      aim(k, KHE.x - 70);
    });
    sh(k, 0.78, [{ x: 1560, y: 150, r: 900 }, { x: 700, y: 730, r: 420, warm: 1, flicker: 1 }, { x: KHE.x - 70, y: 940, r: 300 }], { vig: 0.55 });
    tag(k, 'ĐÊM MƯỜI BA THÁNG BẢY', 'c');
  },
};

// =====================================================================================
// CHƯƠNG 6 — MƯỜI BỐN THÁNG BẢY
// =====================================================================================
export const s36 = {
  sfx: [['wind', 'a', 0.3], ['click', 'b', 0.35], ['heartbeat', ['c', 2], 0.35]],
  draw(k) {
    if (k.t < k.cue('c')) {
      // 4 giờ 30: hai bố con đi bộ qua bờ ruộng trong sương; từ {b} cận cảnh hộp sắt + đèn pin
      const xt = 420 + Math.max(0, k.t - k.cue('a')) * 62, xb = xt - 175;
      const z = after(k, 'b') ? 1.6 : 1, cx = xt - 90, cy = 800, zp = zmap(cx, cy, z);
      const hand = tay(xt, 960, 260, TOI, PIN.r), tgt = [hand[0] + 360, 966];
      up(k, () => zoom(k, cx, cy, z, () => {
        dong(k, 'night');
        const ib = ch(k, xb, 958, 340, { ...BO, view: 'side', action: 'walk', face: 'blank', arms: 'hold' });
        hopSat(k, ib.hand[0] - 6, ib.hand[1] + 26, 0.2);
        ch(k, xt, 960, 260, { ...TOI, view: 'side', action: 'walk', face: 'fear', arms: PIN });
        denPin(k, hand[0], hand[1], Math.atan2(tgt[1] - hand[1], tgt[0] - hand[0]));
        suong(k, 0.5, 900, 200);
      }));
      const h2 = zp(hand), t2 = zp(tgt), mb = zp([(xt + xb) / 2, 820]);
      shade(k, 0.8, [{ x: t2[0], y: t2[1] - 20, r: 300 * z }, { x: (h2[0] + t2[0]) / 2, y: (h2[1] + t2[1]) / 2, r: 150 * z }, { x: mb[0], y: mb[1], r: 260 * z }, { x: 1400, y: 200, r: 900 }], { vig: 0.55 });
      vetDen(k, h2[0], h2[1], t2[0], t2[1], 110 * z);
      if (k.t < k.cue('a', 3)) chapter(k, 6, 'Mười Bốn Tháng Bảy');
      tag(k, '4 GIỜ 30 · 14 THÁNG BẢY', 'a');
      return;
    }
    // ra đến nơi: tôi rọi đèn vào ngôi mộ nhỏ, đứng sững
    const sw = k.at('c', 1.8, 'inOut');
    const hand = tay(800, 988, 260, TOI, PIN2.r), tgt = [k.lerp(hand[0] + 170, MN.x, sw), k.lerp(985, MN.y - 50, sw)];
    up(k, () => {
      nghiaDia(k, { time: 'night', huong: 0 }); haiBo(k, 0.45);
      const ib = ch(k, 640, 982, 340, { ...BO, view: 'side', face: after(k, 'c', 2.2) ? 'shock' : 'blank', arms: 'hold' }); hopSat(k, ib.hand[0] - 6, ib.hand[1] + 26, 0.2);
      ch(k, 800, 988, 260, { ...TOI, view: 'side', face: after(k, 'c', 2) ? 'shock' : 'fear', arms: PIN2 });
      denPin(k, hand[0], hand[1], Math.atan2(tgt[1] - hand[1], tgt[0] - hand[0]));
      suong(k, 0.5, 900, 220);
      aim(k, MN.x);
    });
    const zp = zmap(), h2 = zp(hand), t2 = zp(tgt), tp = zp(dinh(0.45)), mb = zp([720, 820]);
    shade(k, 0.84, [{ x: t2[0], y: t2[1], r: 260 }, { x: h2[0], y: h2[1], r: 110 }, { x: tp[0], y: tp[1], r: 70, warm: 1, flicker: 1 }, { x: mb[0], y: mb[1], r: 240 }, { x: 1400, y: 200, r: 800 }], { vig: 0.6 });
    vetDen(k, h2[0], h2[1], t2[0], t2[1], 100);
  },
};

// Khoảnh khắc "không thể" duy nhất của tập: ba nén hương đã cháy non nửa, chưa ai đến. Giữ tiết chế.
export const s37 = {
  sfx: [['heartbeat', 'a', 0.3], ['wind', 'b', 0.25]],
  vx: (k) => (k.t < k.cue('b') ? MN.x : k.t < k.cue('c') ? 930 : 1200),
  draw(k) {
    const { ctx } = k;
    if (k.t < k.cue('b')) {
      // cận mộ nhỏ: mộ giữa khung, ba nén hương trong vệt đèn
      const z = 2.0 + 0.15 * k.at('a', 8, 'linear'), cx = MN.x, cy = 1020;
      zoom(k, cx, cy, z, () => { nghiaDia(k, { time: 'night', huong: 0 }); haiBo(k, 0.45); suong(k, 0.3, 950, 90); });
      const tp = dinh(0.45), t2 = [cx + (tp[0] - cx) * z, cy + (tp[1] - cy) * z], gy = cy + (MN.y - 50 - cy) * z;
      shade(k, 0.86, [{ x: cx, y: gy, r: 460 }, { x: t2[0], y: t2[1], r: 150, warm: 1, flicker: 1 }], { vig: 0.65 });
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(cx, gy, 0, cx, gy, 440); g.addColorStop(0, 'rgba(255,236,190,0.1)'); g.addColorStop(1, 'rgba(255,236,190,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, gy, 460, 250, 0, 0, TAU); ctx.fill(); ctx.restore();
      return;
    }
    if (k.t < k.cue('c')) {
      // quét đèn khắp nghĩa địa: không một bóng người
      const u = (k.t - k.cue('b')) * 0.8, tx = 780 + Math.sin(u) * 300, ty = 935 + Math.cos(u * 2) * 18;
      const hand = tay(1230, 990, 260, TOI, PIN2.r, { flip: true });
      up(k, () => {
        nghiaDia(k, { time: 'night', huong: 0 }); haiBo(k, 0.47);
        const ib = ch(k, 1350, 985, 340, { ...BO, view: 'side', flip: true, face: 'blank', arms: 'hold' }); hopSat(k, ib.hand[0] + 6, ib.hand[1] + 26, 0.2);
        ch(k, 1230, 990, 260, { ...TOI, view: 'side', flip: true, face: 'fear', arms: PIN2 });
        denPin(k, hand[0], hand[1], Math.atan2(ty - hand[1], tx - hand[0]));
        suong(k, 0.5, 900, 220);
      });
      const zp = zmap(), h2 = zp(hand), t2 = zp([tx, ty]), tp = zp(dinh(0.47)), mb = zp([1290, 820]);
      shade(k, 0.84, [{ x: t2[0], y: t2[1], r: 250 }, { x: h2[0], y: h2[1], r: 120 }, { x: tp[0], y: tp[1], r: 70, warm: 1, flicker: 1 }, { x: mb[0], y: mb[1], r: 220 }, { x: 1400, y: 200, r: 800 }], { vig: 0.6 });
      vetDen(k, h2[0], h2[1], t2[0], t2[1], 100);
      return;
    }
    // bố cắm thêm ba nén, ngồi xuống đợi
    const t1 = k.cue('c', 2.4), sit = k.t > k.cue('c', 4.6);
    const hand = tay(MN.x + 370, 992, 260, TOI, PIN2.r, { flip: true }), tgt = [MN.x + 20, MN.y - 50];
    up(k, () => {
      nghiaDia(k, { time: 'night', huong: 0 });
      haiBo(k, 0.48);
      ctx.save(); ctx.globalAlpha *= k.at(t1, 0.6); huong(k, HX[1], HY, 3, 0.02, MN.s); ctx.restore();
      hopSat(k, MN.x + 255, 997, 0.2);
      ch(k, MN.x + 160, 990, 330, { ...BO, view: 'side', flip: true, action: sit ? 'sit' : 'kneel', face: 'blank', arms: sit ? 'chest' : 'point' });
      ch(k, MN.x + 370, 992, 260, { ...TOI, view: 'side', flip: true, face: 'fear', arms: PIN2 });
      denPin(k, hand[0], hand[1], Math.atan2(tgt[1] - hand[1], tgt[0] - hand[0]));
      suong(k, 0.45, 900, 220);
    });
    const zp = zmap(), h2 = zp(hand), t2 = zp(tgt), d1 = zp(dinh(0.48)), d2 = zp(dinh(0.02, 1)), mb = zp([MN.x + 250, 820]);
    shade(k, 0.82, [{ x: t2[0], y: t2[1], r: 280 }, { x: h2[0], y: h2[1], r: 110 }, { x: d1[0], y: d1[1], r: 70, warm: 1, flicker: 1 }, { x: d2[0], y: d2[1], r: 70 * k.at(t1, 0.6), warm: 1, flicker: 1 }, { x: mb[0], y: mb[1], r: 260 }, { x: 1400, y: 200, r: 800 }], { vig: 0.6 });
    vetDen(k, h2[0], h2[1], t2[0], t2[1], 100);
  },
};

export const s38 = {
  sfx: [['whoosh', 'a', 0.25]],
  vx: (k) => (k.t < k.cue('b') ? 820 : k.t < split(k, 'c', 'end', 0.55) ? 1000 : 960),
  draw(k) {
    if (k.t < k.cue('b')) {
      // gần 6 giờ: xe khách dừng ở đầu đường, bà cụ đi chậm qua bờ ruộng
      up(k, () => {
        dong(k, 'dawn');
        xeKhach(k, k.lerp(160, 640, k.at('a', 3.2, 'out')), 652, 0.3, 1 - k.at('a', 5));
        const t1 = k.cue('a', 3.4);
        if (k.t > t1) { const x = 380 + (k.t - t1) * 44; ch(k, x, 955, 320, { ...THANH, view: 'side', action: 'walk', face: 'calm', arms: LAN }); const hd = tay(x, 955, 320, THANH, LAN.r); lan(k, hd[0], hd[1], 0.4); }
        suong(k, 0.35, 880, 160);
      });
      sh(k, 0.42, [{ x: 1550, y: 600, r: 1500 }, { x: 800, y: 780, r: 800 }], { vig: 0.5 });
      return;
    }
    const m = split(k, 'c', 'end', 0.55);
    if (k.t < m) {
      // bà dừng lại; {c} bố đứng dậy, hai người nhìn nhau qua mấy ngôi mộ
      const stand = after(k, 'c', 0.6);
      up(k, () => {
        nghiaDia(k, { time: 'dawn', huong: 0 }); haiBo(k, 0.9, 0.55);
        ch(k, 740, 975, 320, { ...THANH, view: 'side', face: 'blank', arms: LAN }); const hd = tay(740, 975, 320, THANH, LAN.r); lan(k, hd[0], hd[1], 0.4);
        hopSat(k, MN.x + 255, 997, 0.2);
        ch(k, MN.x + 160, 990, 340, { ...BO, view: 'side', flip: true, action: stand ? 'stand' : 'sit', face: 'blank', arms: stand ? 'down' : 'chest' });
        ch(k, MN.x + 340, 992, 260, { ...TOI, view: 'side', flip: true, face: 'calm', arms: 'down' });
        suong(k, 0.3, 900, 160);
      });
      dawnShade(k);
      return;
    }
    mat(k, BO, { face: 'blank', look: -0.5, bg: '#221c18' });
  },
};

export const s39 = {
  sfx: [['chime', 'b', 0.35]],
  draw(k) {
    const m1 = split(k, 'a', 'b', 0.45), m2 = split(k, 'b', 'c', 0.55);
    const nen = () => { nghiaDia(k, { time: 'dawn', huong: 0 }); haiBo(k, 0.92, 0.6); nonUp(k, 560, 992, 0.4); };
    if (k.t < k.cue('b')) {
      // bố mở hộp sắt, lấy vòng, đưa bằng hai tay
      const offer = k.t >= m1;
      up(k, () => {
        nen();
        ch(k, 680, 985, 300, { ...THANH_N, view: 'side', face: 'blank', arms: LAN }); const hd = tay(680, 985, 300, THANH_N, LAN.r); lan(k, hd[0], hd[1], 0.4);
        const ib = ch(k, 900, 985, 340, { ...BO, view: 'side', flip: true, face: 'sad', arms: offer ? OFFER : 'hold' });
        if (!offer) hopSat(k, ib.hand[0] + 2, ib.hand[1] + 30, 0.22, { open: k.at('a', 1.5) });
        else { const h = tay(900, 985, 340, BO, OFFER.r, { flip: true }); vongBac(k, h[0] - 4, h[1] - 6, 24, { tarnish: 0.4 }); }
      });
      dawnShade(k);
      return;
    }
    if (k.t < m2) {
      // cận vòng: hai quả chuông kêu leng keng
      black(k, '#1e1814'); aim(k, 960);
      vongBac(k, 960, 520, 230, { tarnish: 0.4, ring: 1, held: true });
      shade(k, 0.45, [{ x: 960, y: 520, r: 720, warm: 0.7 }], { vig: 0.6 });
      return;
    }
    if (k.t < k.cue('c')) {
      // bà đánh rơi cái làn
      const t1 = m2 + 0.3, f = k.at(t1, 0.5, 'in'), dropped = k.t > t1, roll = k.at(t1 + 0.5, 1.2);
      up(k, () => zoom(k, 790, 900, 1.35, () => {
        nen();
        ch(k, 680, 985, 300, { ...THANH_N, view: 'side', face: 'shock', arms: dropped ? 'cover' : LAN });
        const hd = tay(680, 985, 300, THANH_N, LAN.r);
        if (f >= 1) { cam(k, 725 + roll * 70, 984, 9); cam(k, 740 + roll * 140, 986, 9); }
        lan(k, hd[0] + f * 18, k.lerp(hd[1], 986 - 48, f), 0.4, f * 0.6, f < 1);
        ch(k, 900, 985, 340, { ...BO, view: 'side', flip: true, face: 'sad', arms: OFFER });
        const h = tay(900, 985, 340, BO, OFFER.r, { flip: true }); vongBac(k, h[0] - 4, h[1] - 6, 24, { tarnish: 0.4, ring: 0.5 });
      }));
      dawnShade(k);
      return;
    }
    mat(k, THANH_N, { face: 'cry', tears: 0.3 + 0.4 * k.at('c', 3), talk: after(k, 'q') ? 0.4 : 0, bg: '#221c18' });
    quote(k, 'Cái vòng này, tôi tưởng đã chôn theo con tôi rồi.', 'q', { color: AMBER, size: 56 });
  },
};

export const s40 = {
  sfx: [['wind', ['c', 1], 0.25]],
  draw(k) {
    const m = split(k, 'b', 'c', 0.5);
    if (k.t < k.cue('b')) { mat(k, BO, { face: 'sad', tears: 0.25, talk: after(k, 'q') ? 0.45 : 0, bg: '#221c18' }); quote(k, 'Con sinh ngày tám tháng Tám.', 'q', { color: AMBER, size: 60 }); return; }
    if (k.t < m) {
      // bà đưa tay chạm vào mặt bố, như người mù sờ một vật quen
      const p = k.at(k.cue('b', 0.4), 1.6, 'inOut');
      up(k, () => zoom(k, 810, 900, 1.5, () => {
        nghiaDia(k, { time: 'dawn', huong: 0 }); haiBo(k, 0.93, 0.62);
        ch(k, 720, 985, 300, { ...THANH_N, view: 'side', face: 'sad', tears: 0.4, arms: lerpArm(DOWN, TOUCH, p) });
        ch(k, 900, 985, 340, { ...BO, view: 'side', flip: true, face: 'cry', tears: 0.5, arms: 'down' });
      }));
      dawnShade(k);
      return;
    }
    if (k.t < k.cue('c')) {
      // bà ngồi thụp xuống bên mộ thằng Hoà, khóc
      up(k, () => {
        nghiaDia(k, { time: 'dawn', huong: 0 }); haiBo(k, 0.94, 0.64); nonUp(k, 560, 992, 0.4);
        ch(k, 920, 992, 300, { ...THANH_N, view: 'side', action: 'kneel', face: 'cry', tears: 1, arms: 'cover' });
        ch(k, 1220, 985, 340, { ...BO, view: 'side', flip: true, face: 'cry', tears: 0.6, arms: 'down' });
      });
      dawnShade(k, 0.3);
      return;
    }
    mat(k, THANH_N, { face: 'cry', tears: 1, bg: '#221c18' });
  },
};

export const s41 = {
  sfx: [['wind', 'b', 0.25], ['stinger', 'q2', 0.3]],
  draw(k) {
    const m = split(k, 'a', 'b', 0.3);
    const ngoi = (shake = 0, tb = 0, tt = 0) => {
      up(k, () => {
        nghiaDia(k, { time: 'day', huong: 0 }); haiChan(k); nonUp(k, 780, 994, 0.42);
        ch(k, 900, 992, 300, { ...THANH_N, view: 'side', action: 'sit', face: 'sad', arms: 'chest', talk: tt, look: shake });
        ch(k, 1220, 992, 330, { ...BO, view: 'side', flip: true, action: 'sit', face: 'sad', arms: 'chest', talk: tb });
      });
      dimDay(k, 0.2);
    };
    if (k.t < m) { ngoi(0, 0, 0.4); return; }
    if (k.t < k.cue('c')) {
      // giấc mơ: ngoài cửa nhà bà ở Hà Nội chỉ có một bóng áo blu trắng mờ, cúi đầu
      cuaHN(k, { fig: 0.36 * k.at(m, 1.5), bow: k.at('b', 2.5, 'inOut') }); aim(k, 960);
      shade(k, 0.6, [{ x: 960, y: 540, r: 560 }, { x: 1120, y: 270, r: 300, warm: 0.6 }], { vig: 0.6 }); cold(k);
      tag(k, 'HÀ NỘI · ĐÊM HÔM TRƯỚC', m);
      quote(k, 'Mai chị về sớm. Có người đợi.', 'q', { color: COLD, size: 58 });
      return;
    }
    if (k.t < k.cue('q2')) {
      // ba nén hương kia đã tàn
      zoom(k, MN.x, 1016, 2.2, () => { nghiaDia(k, { time: 'day', huong: 0 }); haiChan(k); }); aim(k, MN.x);
      dimDay(k, 0.24);
      return;
    }
    ngoi(Math.sin(k.t * 6) * 0.8 * (1 - k.at(k.cue('q2', 1.6), 0.4)), 0, after(k, 'q2') ? 0.4 : 0);
    quote(k, 'Tôi vừa xuống xe.', 'q2', { color: COLD, size: 62 });
  },
};

// =====================================================================================
// CHƯƠNG 7 — HAI CÁI TÊN
// =====================================================================================
export const s42 = {
  sfx: [],
  draw(k) {
    const m = split(k, 'b', 'c', 0.45);
    if (k.t < k.cue('b')) {
      khaiSinh(k, k.at(k.cue('a', 1.5), 1));
      shade(k, 0.38, [{ x: 960, y: 520, r: 780, warm: 1 }], { vig: 0.6 });
      if (k.t < k.cue('a', 3)) chapter(k, 7, 'Hai Cái Tên');
      return;
    }
    if (k.t < m) {
      // Tết 2004: chú Toàn khuân tấm bia đá về
      const p = k.at('b', 6, 'linear'), x = k.lerp(660, 900, p);
      up(k, () => {
        nghiaDia(k, { time: 'day' });
        const i = ch(k, x, 985, 330, { ...CHU, view: 'side', action: p < 1 ? 'walk' : 'stand', face: 'calm', arms: 'hold' });
        biaDa(k, i.hand[0] - 6, i.hand[1] + 18, 0.85);
        ch(k, 1230, 985, 340, { ...BO, view: 'side', flip: true, face: 'calm', arms: 'down' });
      });
      dimDay(k);
      tag(k, 'TẾT NĂM 2004', 'b');
      return;
    }
    if (k.t < k.cue('c')) {
      // cận tấm bia
      zoom(k, MN.x, 1024, 2.6, () => nghiaDia(k, { time: 'day', bia: BIA, huong: 3, burn: 0.15 })); aim(k, MN.x + 20);
      dimDay(k, 0.22);
      return;
    }
    up(k, () => {
      nghiaDia(k, { time: 'day', bia: BIA, huong: 3, burn: 0.25 });
      ch(k, 880, 985, 330, { ...CHU, view: 'side', face: 'sad', arms: 'down' });
      ch(k, 1260, 985, 340, { ...BO, view: 'side', flip: true, face: 'sad', arms: 'chest', talk: after(k, 'q') ? 0.45 : 0 });
    });
    dimDay(k);
    quote(k, 'Anh ấy hơn tôi chín ngày. Tôi mượn tên anh ấy cả một đời.', 'q', { color: AMBER, size: 56 });
  },
};

export const s43 = {
  sfx: [],
  // khung cố định: cảnh cận {b} (zoom 1.6) bốn người rộng hơn khung, tự bám sẽ cắt mất bố
  vx: (k) => (k.t < k.cue('b') ? 905 : k.t < k.cue('c') ? 1075 : 1060),
  draw(k) {
    // mâm cơm: bà Thanh ngồi giữa, mẹ, tôi, bố
    const bua = (bt = 0, tears = 0) => {
      nha(k, { time: 'day', years: YEARS, incense: true });
      ch(k, 960, 960, 300, { ...THANH_N, view: 'front', action: 'sit', face: tears ? 'sad' : 'calm', tears, arms: 'chest' });
      ch(k, 650, 990, 250, { ...TOI, view: 'side', action: 'sit', face: 'calm', arms: 'hold' });
      ch(k, 790, 990, 310, { ...ME, view: 'side', action: 'sit', face: 'calm', arms: 'hold' });
      ch(k, 1160, 990, 340, { ...BO, view: 'side', flip: true, action: 'sit', face: tears ? 'sad' : 'calm', arms: 'hold', talk: bt });
      mam(k, 960, 1008, 0.95);
    };
    if (k.t < k.cue('b')) { up(k, () => bua()); sh(k, 0.28, [{ x: 960, y: 420, r: 1300 }], { vig: 0.5 }); tag(k, 'MƯỜI BỐN THÁNG BẢY', 'a'); return; }
    if (k.t < k.cue('c')) {
      // bố gọi được một tiếng "mẹ"
      const call = k.t > split(k, 'b', 'c', 0.55);
      up(k, () => zoom(k, 1060, 900, 1.6, () => bua(call ? 0.5 : 0, call ? 0.5 : 0)));
      sh(k, 0.28, [{ x: 1060, y: 560, r: 1100, warm: 0.5 }], { vig: 0.5 });
      return;
    }
    // bà thắp hương cho ông tôi trên bàn thờ (lời nhắc cả thằng Hoà ngoài nghĩa địa — mộ có bia đã thấy ở s42)
    up(k, () => {
      nha(k, { time: 'day', years: YEARS, incense: true });
      ch(k, NHA.altar + 230, 985, 310, { ...THANH_N, view: 'side', flip: true, face: 'sad', arms: INC });
      const h = tay(NHA.altar + 230, 985, 310, THANH_N, INC.r, { flip: true }); nenTay(k, h[0], h[1], 0.8);
    });
    sh(k, 0.34, [{ x: NHA.altar, y: 450, r: 900, warm: 0.6 }], { vig: 0.5 });
  },
};

export const s44 = {
  sfx: [['chime', ['a', 2], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // bàn thờ 2026: hộp sắt + vòng bạc cạnh ảnh ông, bà nội, bà Thanh
      banTho26(k); aim(k, 960);
      shade(k, 0.5, [{ x: 960, y: 620, r: 780, warm: 1, flicker: 1 }], { vig: 0.6 });
      tag(k, 'NĂM 2026', 'a');
      return;
    }
    // cây khế già: tôi đặt gang tay lên đầu con trai sát gốc
    const close = after(k, 'c'), x0 = KHE.x - 82;
    const fn = () => {
      sanKhe(k, { time: 'day', s: 1.12, marks: true });
      ch(k, x0, 975, 230, { ...CON, view: 'side', flip: true, face: 'calm', arms: 'down', talk: close && !after(k, 'q') ? 0.45 : 0, look: close ? -0.4 : 0 });
      ch(k, x0 - 100, 975, 340, { ...TOI_LON, view: 'side', face: 'calm', arms: HEAD, talk: after(k, 'q') ? 0.45 : 0 });
    };
    up(k, () => (close ? zoom(k, x0 - 40, 880, 1.6, fn) : fn()));
    dimDay(k, 0.2);
    quote(k, 'Hôm ấy lập thu.', 'q', { color: AMBER, size: 62 });
  },
};

// Kết: ngôi mộ nhỏ có bia lúc trời chưa sáng, ba nén hương cháy, sương, máy quay chậm.
export const s45 = {
  sfx: [['wind', 'a', 0.3], ['owl', ['c', 2], 0.25]],
  draw(k) {
    const tips = (cx, cy, z, b) => { const s = MN.s, tx = MN.x + 80 * s, ty = MN.y - 30 * s - 150 * s * (1 - b * 0.6); return { x: cx + (tx - cx) * z, y: cy + (ty - cy) * z }; };
    if (k.t < k.cue('b')) {
      const z = 1.15 + 0.08 * k.at('a', 12, 'linear'), cx = MN.x, cy = 1150;
      zoom(k, cx, cy, z, () => { nghiaDia(k, { time: 'pre', bia: BIA, huong: 3, burn: 0.3 }); suong(k, 0.6, 900, 260); });
      aim(k, MN.x);
      const tp = tips(cx, cy, z, 0.3), gy = cy + (MN.y - 80 - cy) * z;
      shade(k, 0.8, [{ x: MN.x, y: gy, r: 440, warm: 0.4 }, { x: tp.x, y: tp.y, r: 90, warm: 1, flicker: 1 }, { x: 1550, y: 600, r: 700 }], { vig: 0.6 });
      return;
    }
    if (k.t < k.cue('c')) {
      cuaHN(k, { fig: 0.28 * k.at('b', 1.5), bow: 1 }); aim(k, 960);
      shade(k, 0.62, [{ x: 960, y: 540, r: 540 }, { x: 1120, y: 270, r: 300, warm: 0.6 }], { vig: 0.6 }); cold(k);
      return;
    }
    const z = 1.6 + 0.35 * k.at('c', 14, 'linear'), cx = MN.x + 40, cy = 1200;
    zoom(k, cx, cy, z, () => { nghiaDia(k, { time: 'pre', bia: BIA, huong: 3, burn: 0.35 }); suong(k, 0.5, 930, 160); });
    aim(k, MN.x + 40);
    const tp = tips(cx, cy, z, 0.35), gy = cy + (MN.y - 80 - cy) * z;
    shade(k, 0.84, [{ x: cx, y: gy, r: 520, warm: 0.3 }, { x: tp.x, y: tp.y, r: 150, warm: 1, flicker: 1 }], { vig: 0.65 });
    quote(k, 'Ai đã thắp ba nén hương đầu tiên?', k.cue('end', -3.5), { color: COLD, size: 60 });
  },
};

// =====================================================================================
// POSTER TẬP SAU (khung 1120×600 góc (400, 200)) & MỜI ĐĂNG KÝ
// =====================================================================================
// Đáy hòm gỗ mở, tấm ảnh đen trắng ba cô gái: cô giữa rõ, hai cô hai bên mờ.
export function artNext(k) {
  const { ctx } = k;
  ctx.fillStyle = '#140d08'; ctx.fillRect(400, 200, 1120, 600);
  for (let i = 0; i < 6; i++) P(ctx, vary('#5a3e28', -0.15 - (i % 2) * 0.08), 2, () => ctx.rect(470, 250 + i * 86, 980, 84));
  ctx.strokeStyle = 'rgba(20,12,6,0.5)'; ctx.lineWidth = 2; for (let i = 0; i < 18; i++) { const y = 260 + R(k, i + 1800) * 500, x = 480 + R(k, i + 1801) * 900; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 60, y + 6, x + 140, y); ctx.stroke(); }
  P(ctx, '#2e1e12', 0, () => { ctx.moveTo(400, 200); ctx.lineTo(1520, 200); ctx.lineTo(1450, 250); ctx.lineTo(470, 250); ctx.closePath(); });
  P(ctx, '#24170e', 0, () => { ctx.moveTo(400, 200); ctx.lineTo(470, 250); ctx.lineTo(470, 766); ctx.lineTo(400, 800); ctx.closePath(); });
  P(ctx, '#24170e', 0, () => { ctx.moveTo(1520, 200); ctx.lineTo(1450, 250); ctx.lineTo(1450, 766); ctx.lineTo(1520, 800); ctx.closePath(); });
  // vải gấp ở góc hòm
  P(ctx, '#5a4a5a', 3, () => ctx.roundRect(1150, 560, 280, 170, 18)); ctx.strokeStyle = '#463a48'; ctx.lineWidth = 3; for (let y = 590; y < 720; y += 30) { ctx.beginPath(); ctx.moveTo(1160, y); ctx.lineTo(1420, y); ctx.stroke(); }
  // tấm ảnh
  ctx.save(); ctx.translate(900, 500); ctx.rotate(-0.06);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; P(ctx, '#e8e2d4', 3, () => ctx.rect(-270, -200, 540, 400)); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-244, -174, 488, 320); ctx.clip();
  const g = ctx.createLinearGradient(0, -174, 0, 146); g.addColorStop(0, '#b0aca4'); g.addColorStop(1, '#7a766e'); ctx.fillStyle = g; ctx.fillRect(-244, -174, 488, 320);
  const co = { kind: 'woman', skin: '#e8c8a8', hairColor: '#1e1610', topStyle: 'shirt', top: '#ece8de', pants: '#2a2a30', shoes: '#4a3a2a' };
  for (const [dx, hair, sharp] of [[-150, 'long', false], [150, 'bob', false], [0, 'long', true]]) {
    ctx.save(); if (!sharp) { ctx.filter = 'blur(4px)'; ctx.globalAlpha *= 0.6; }
    doll(k, dx, 175, 310, { ...co, hair, face: sharp ? 'calm' : 'blank', view: 'front', arms: 'down', shadow: false, vw: 0 });
    ctx.restore();
  }
  ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(-244, -174, 488, 320);
  ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(120,90,50,0.18)'; ctx.fillRect(-244, -174, 488, 320);
  ctx.restore();
  ctx.fillStyle = 'rgba(140,110,60,0.25)'; ctx.beginPath(); ctx.ellipse(190, 150, 60, 30, 0.3, 0, TAU); ctx.fill();
  ctx.restore();
  k.darkness(0.55, [{ x: 900, y: 480, r: 560, warm: 1 }]);
}

// Hộp sắt mở + vòng bạc trên nền tối, có ánh đèn dầu.
export function artSub(k) {
  const { ctx } = k, x = 960, y = 1020;
  ctx.fillStyle = '#0a0806'; ctx.fillRect(-300, -300, 2520, 1680);
  P(ctx, '#3a2618', 3, () => ctx.rect(400, y - 6, 1120, 160));
  ctx.strokeStyle = 'rgba(20,12,6,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(420, y + 20 + i * 22); ctx.lineTo(1500, y + 16 + i * 22); ctx.stroke(); }
  hopSat(k, x, y, 0.8, { open: 1 });
  vongBac(k, x - 6, y - 128, 80, { tarnish: 0.35 });
  oil(k, x + 330, y, 0.8);
  k.darkness(0.62, [{ x: x + 330, y: y - 90, r: 520, warm: 1, flicker: 1 }, { x, y: y - 110, r: 340 }]);
}
