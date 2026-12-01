// Hình chương 2 "Thằng Bé Áo Nâu" (s09–s16) — Cúng Cô Hồn | Năm Nào Bà Tôi Cũng Nấu Dư Một Bát Cháo.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay() (như tập 165/172): phụ đề cứng nằm ở y ≈ 975–1035 của dải hình,
// nên người / đồ vật chính luôn được soi lên trên y ≈ 940 của dải hình.
// Rằm tháng Bảy 1995, ngõ chiều oi nhiều mây: mâm cúng nhà tôi ở đầu ngõ (MX), cạnh quầy cháo của bà (HC).
// Thằng bé áo nâu là một đứa trẻ BÌNH THƯỜNG (không trong suốt, không hiệu ứng ma).
import { shade, quote, tag, chapter } from '/channel/nhan-gian.js';
import {
  AMBER, COLD, BA, TOI_8, ME, BO, KID_A, KID_B, KID_C, HANG_XOM, TI,
  ch, P, dk, lt, oil, beAoNau, batSanh, batTrang, gheDau, mamCung, hangChao,
  ngo, NGO, NGO_DEN, nhaTrong, NHA, tayCan,
} from './chung.js';

// ---------- máy quay (chép từ 172/hinh-1.js) ----------
const TAU = Math.PI * 2;
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
const T = (k) => k.gt ?? 0;
const R = (k, i) => k.rand(Math.abs(Math.round(i)) + 11);
// Tiến độ theo thời gian thật (giây trong cảnh).
const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - t0) / Math.max(0.01, dur)));
// Nhép miệng trong khoảng [t0, t1].
const noi = (k, t0, t1, a = 0.55) => (k.t > t0 && k.t < t1 ? a : 0);
const cu = (k, c) => (Array.isArray(c) ? k.cue(c[0], c[1]) : k.cue(c));
// shade() phủ tối thế giới 1920×HX để soi() hạ máy quay xuống thấp mà mép dưới không bị sáng.
const HX = 1700;
function shade2(k, a, lights, o) { const H = k.H; k.H = HX; try { shade(k, a, lights, o); } finally { k.H = H; } }
// Máy quay riêng trong cảnh (vx: 960): điểm thế giới (x, y) hiện ở giữa dải hình, phóng s.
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

// ---------- bố cục ngõ chương 2 ----------
const FL = NGO.floor;          // mặt ngõ (900)
const MX = 880, MS = 1.4;      // mâm cúng nhà tôi (chân bàn giữa), mặt bàn ở FL − 118·MS ≈ 735, gầm bàn ≈ 754
const HC = 1380;               // quầy cháo của bà (nồi ở HC − 190, bàn HC ± 110)
const BX = MX - 10, BY = 930, BH = 215; // thằng bé ngồi xổm dưới gầm mâm (chân hơi ra phía trước)
const BAT_X = MX + 60, BAT_Y = FL - 128 * MS; // gói bánh in to nhất trên mâm

// Ngõ chiều oi nhiều mây + nền đất kéo dài xuống dưới (ngo() vẽ sẵn đến y 1080, máy quay hạ thấp thì lộ đáy).
function ngoChieu(k, o = {}) {
  ngo(k, { time: o.time ?? 'chieu' });
  const { ctx } = k; ctx.fillStyle = dk('#8a8478', o.d ?? 0.12); ctx.fillRect(-300, 1074, 2520, 900);
}
// Quầy cháo của bà (vẽ trước mâm). o.ba: vẽ bà đứng sau quầy.
function quayChao(k, o = {}) {
  if (o.ba) ch(k, HC + 20, FL - 14, 320, { ...BA, face: o.baFace ?? 'calm', arms: 'hold', vw: o.vw ?? 0.3 });
  hangChao(k, HC, FL, { ghe: false });
}
// Ánh sáng chiều oi (trời đục, không nắng gắt).
const chieu = (k, more = [], a = 0.24) => shade2(k, a, [{ x: 960, y: 260, r: 1900 }, ...more], { vig: 0.45 });

// ---------- đạo cụ của chương ----------
// Gói bánh in: giấy bóng đỏ gói vuông, hai đầu xoắn, nhãn vàng in hoa văn tròn. (x, y) tâm, rộng ~124·s.
// o.xe 0..1 xé đôi (hai nửa tách, ruột bánh trắng ở mép xé, vụn bột) · o.half -1|1 chỉ vẽ một nửa đã xé · o.rot · o.dk.
function banhIn(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, xe = o.xe ?? 0;
  const body = () => {
    for (const sg of [-1, 1]) P(ctx, dk('#a8281e', d), 2.5, () => { ctx.moveTo(sg * 40, -11); ctx.lineTo(sg * 62, -24); ctx.quadraticCurveTo(sg * 55, 0, sg * 62, 24); ctx.lineTo(sg * 40, 11); ctx.closePath(); });
    ctx.strokeStyle = 'rgba(60,10,10,0.35)'; ctx.lineWidth = 1.5; for (const sg of [-1, 1]) for (const yy of [-10, 0, 10]) { ctx.beginPath(); ctx.moveTo(sg * 44, yy * 0.6); ctx.lineTo(sg * 58, yy * 1.6); ctx.stroke(); }
    P(ctx, dk('#d23a2c', d), 3, () => ctx.roundRect(-44, -30, 88, 60, 12));
    P(ctx, 'rgba(255,230,210,0.35)', 0, () => ctx.ellipse(-22, -19, 15, 5, -0.15, 0, TAU));
    P(ctx, dk('#f0c850', d), 2, () => ctx.roundRect(-25, -19, 50, 38, 6));
    ctx.strokeStyle = dk('#c8382a', d); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 12, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 5, 0, TAU); ctx.stroke();
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 12, Math.sin(a) * 12); ctx.lineTo(Math.cos(a) * 18, Math.sin(a) * 15); ctx.stroke(); }
  };
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  if (xe <= 0 && !o.half) body();
  else {
    const zig = (sg) => { ctx.beginPath(); ctx.moveTo(sg * 110, -70); ctx.lineTo(0, -70); for (let i = 0; i <= 10; i++) ctx.lineTo(i % 2 ? 6 : -5, -34 + i * 6.8); ctx.lineTo(0, 70); ctx.lineTo(sg * 110, 70); ctx.closePath(); };
    for (const sg of o.half ? [o.half] : [-1, 1]) {
      ctx.save(); ctx.translate(sg * xe * 34, sg * xe * 6); ctx.rotate(sg * xe * 0.22);
      zig(sg); ctx.clip(); body();
      ctx.strokeStyle = '#f2ecdc'; ctx.lineWidth = 9; ctx.beginPath(); for (let i = 0; i <= 10; i++) { const px = i % 2 ? 6 : -5, py = -30 + i * 6; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
      ctx.restore();
    }
    if (!o.half) ctx.fillStyle = 'rgba(244,238,224,0.95)'; else ctx.fillStyle = 'rgba(0,0,0,0)';
    for (let i = 0; i < (o.half ? 0 : 14); i++) { const u = R(k, i + 40), v = R(k, i + 60); ctx.beginPath(); ctx.arc((u - 0.5) * 50 * xe, 10 + v * 70 * xe, 1.6 + u * 2.4, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
// Kẹo gói giấy xoắn hai đầu (rơi dưới đất). (x, y) tâm; i chọn màu.
function keo(k, x, y, s, i, rot = 0) {
  const { ctx } = k, col = ['#e84a6a', '#4a9ae8', '#f0c040', '#6ac86a', '#e8e0d0'][i % 5];
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const sg of [-1, 1]) P(ctx, dk(col, 0.1), 1.6, () => { ctx.moveTo(sg * 9, -3); ctx.lineTo(sg * 17, -7); ctx.lineTo(sg * 17, 7); ctx.lineTo(sg * 9, 3); ctx.closePath(); });
  P(ctx, col, 1.8, () => ctx.ellipse(0, 0, 10, 6.5, 0, 0, TAU));
  P(ctx, 'rgba(255,255,255,0.5)', 0, () => ctx.ellipse(-3, -2.5, 4, 1.6, 0, 0, TAU));
  ctx.restore();
}
// Bánh kẹo rơi vãi quanh một điểm (x, y), bán kính rx × ry.
function vai(k, x, y, rx, ry, n = 14, s = 1, seed = 0) {
  for (let i = 0; i < n; i++) {
    const a = R(k, i + seed) * TAU, r = 0.35 + 0.65 * R(k, i + seed + 30), px = x + Math.cos(a) * rx * r, py = y + Math.abs(Math.sin(a)) * ry * r - ry * 0.3;
    if (i % 5 === 4) banhIn(k, px, py, 0.32 * s, { rot: R(k, i + seed + 7) - 0.5 }); else keo(k, px, py, 1.1 * s, i, (R(k, i + seed + 9) - 0.5) * 2);
  }
}
// Bàn chân trần nhìn trước (gót giữa ở x, y), rộng ~22·s. Ngón chân ló ra phía trước.
function chanTran(k, x, y, s, skin, flip = false) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  P(ctx, dk(skin, 0.08), 1.6, () => { ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-12, -9, -4, -11); ctx.quadraticCurveTo(8, -12, 11, -4); ctx.quadraticCurveTo(12, 1, 8, 2); ctx.lineTo(-8, 2); ctx.closePath(); });
  for (let i = 0; i < 5; i++) P(ctx, skin, 1.2, () => ctx.ellipse(-8 + i * 4.2, 1.5, i === 0 ? 2.6 : 2, 2.2, 0, 0, TAU));
  ctx.restore();
}
// Thìa nhôm (như thìa trong batSanh): (x, y) tâm cán-lòng thìa, rot, s.
function thiaNhom(k, x, y, s, rot = -0.12) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  P(ctx, '#b8bec4', 2.5, () => ctx.roundRect(-74, -4, 110, 8, 4));
  P(ctx, '#c8ced4', 2.5, () => ctx.ellipse(46, 0, 18, 9, 0, 0, TAU));
  P(ctx, 'rgba(255,255,255,0.5)', 0, () => ctx.ellipse(42, -3, 7, 3, 0, 0, TAU));
  ctx.restore();
}

// Muôi nhôm múc cháo: lòng muôi tâm (x, y), cán ngửa lên theo góc a (rad, 0 = sang phải), dài L. o.tilt nghiêng lòng muôi (đổ),
// o.chao 0..1 cháo trong lòng muôi. Trả đầu cán [x, y] (chỗ tay nắm).
function muoi(k, x, y, s, a, L, o = {}) {
  const { ctx } = k, ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L;
  ctx.lineCap = 'round'; ctx.strokeStyle = '#2c1f17'; ctx.lineWidth = 9 * s; ctx.beginPath(); ctx.moveTo(x, y - 6 * s); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.strokeStyle = '#b8bec4'; ctx.lineWidth = 5 * s; ctx.stroke();
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt ?? 0); ctx.scale(s, s);
  P(ctx, '#aab0b6', 2.5, () => { ctx.moveTo(-26, -4); ctx.bezierCurveTo(-24, 22, 24, 22, 26, -4); ctx.closePath(); });
  P(ctx, '#7a8086', 2.5, () => ctx.ellipse(0, -4, 26, 7, 0, 0, TAU));
  if (o.chao) P(ctx, '#f2eee2', 0, () => ctx.ellipse(0, -3, 22 * o.chao, 5 * o.chao, 0, 0, TAU));
  ctx.restore();
  return [ex, ey];
}
// Bát hương cận cảnh không có sẵn: dùng mamCung, nhưng trước khi bố cắm hương thì che bó nhang cũ (noHuong).
// mam(k, o): mâm cúng nhà tôi ở (MX, FL) cỡ MS + gói bánh in to nhất (mất khi đã giật). o như mamCung + o.noHuong.
function mam(k, o = {}) {
  const { ctx } = k, gi = o.giat ?? 0;
  if (o.noHuong) {
    const hx = MX - 110 * MS, top = FL - 174 * MS;
    ctx.save(); ctx.beginPath(); ctx.rect(-400, -400, 2800, 2600); ctx.rect(hx - 40 * MS, top - 150 * MS, 80 * MS, 150 * MS); ctx.clip('evenodd');
    mamCung(k, MX, FL, MS, { ...o, huong: 1 });
    ctx.restore();
    P(ctx, '#d8c8a0', 2 * MS, () => ctx.ellipse(hx, FL - 168 * MS, 22 * MS, 6 * MS, 0, 0, TAU));
  } else mamCung(k, MX, FL, MS, o);
  if (o.banh !== false && gi < 0.35) banhIn(k, BAT_X, BAT_Y - 30, 0.62, { rot: gi * 0.8 });
}
// Bàn tay cận cảnh (tayCan) đặt sao cho chỗ nắm (pose 'grip') / lòng bàn tay rơi đúng (gx, gy); cánh tay theo góc ang, dài L.
function nam(k, gx, gy, ang, L, o = {}) {
  const u = (o.w ?? 60) / 60, c = Math.cos(ang), s = Math.sin(ang), px = (o.gx ?? 74) * u, py = (o.gy ?? 22) * u * (o.mirror ? -1 : 1);
  const wx = gx - (c * px - s * py), wy = gy - (s * px + c * py);
  tayCan(k, wx - c * L, wy - s * L, wx, wy, o);
}
// Bàn tay (toạ độ thế giới) của búp bê nhìn nghiêng với tư thế tay hd = [dx, dy] (đơn vị búp bê, tương đối vai).
const KB = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
function tayNg(Pr, x, y, h, hd, o = {}) { const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), dir = o.flip ? -1 : 1, cut = o.action === 'sit' ? body * 0.32 : 0; return [x + dir * (1 + hd[0]) * s, y + (-body + 6 + hd[1] + cut) * s]; }
// Tâm đầu búp bê (nhìn trước/nghiêng), toạ độ thế giới.
function dau(Pr, x, y, h, o = {}) { const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), cut = o.action === 'sit' ? body * 0.32 : 0, dy = (-body - r0 * 0.78 + cut) * s; const st = Pr.kind === 'old' ? 4 * Math.PI / 180 * (o.flip ? -1 : 1) : 0; return [x - Math.sin(st) * dy, y + Math.cos(st) * dy]; }

// ---------- thằng bé ngồi xổm dưới gầm mâm (nhìn trước) ----------
// beAoNau 'sit' + hai bàn chân trần ló dưới gấu áo + bát trong tay. (x, y) chân, h chiều cao (đứng).
// o.bat 'trang' (bát cháo cúng) | 'sanh' (bát sành của bà) | null (tay đặt lên đầu gối) · o.chao, o.sach, o.thia, o.hot
// · o.nang 0..1 nâng bát lên miệng (húp) · o.xuc 0..1 (tay phải cầm thìa đưa lên miệng; tay trái giữ bát) · o.face, o.look, o.tilt, o.talk.
const KS = 83.8, KCUT = 12.8, KSH = -34, KHX = 10.89; // số đo búp bê trẻ con (đơn vị búp bê)
const BS = (h) => 0.185 * (h / KS);                     // cỡ bát trong tay
function beBat(x, y, h, o = {}) { // vị trí bát trong tay → [x đáy, y đáy, cỡ]
  const s = h / KS, bs = BS(h), nang = o.nang ?? 0;
  if (o.xuc != null) return [x - 4 * s, y + (KSH + 12 + KCUT) * s + 30 * bs, bs];
  return [x, y + (KSH + lerp(12, -6, nang) + KCUT) * s + 30 * bs, bs];
}
function beNgoi(k, x, y, h, o = {}) {
  const s = h / KS, nang = o.nang ?? 0, xuc = o.xuc;
  const ey = lerp(10, 2, nang), hy = lerp(12, -6, nang);
  const arms = !o.bat ? { r: [[7, 10], [4, 16]], l: [[7, 10], [4, 16]] }
    : xuc == null ? { r: [[7, ey], [1.2, hy]], l: [[7, ey], [1.2, hy]] }
      : { r: [[7, lerp(10, 2, xuc)], [lerp(-2, -8, xuc), lerp(8, -10, xuc)]], l: [[6, 10], [-3, 12]] };
  const info = beAoNau(k, x, y, h, { view: 'front', action: 'sit', arms, face: o.face ?? 'calm', look: o.look ?? 0, tilt: o.tilt ?? 0, talk: o.talk ?? 0, phase: 1.3 });
  for (const sg of [-1, 1]) chanTran(k, x + sg * 6.5 * s, y + 0.6 * s, 0.32 * s, TI.skin, sg < 0);
  if (!o.bat) return info;
  const [bx, by, bs] = beBat(x, y, h, o), bo = { chao: o.chao, sach: o.sach, thia: o.thia, hot: o.hot };
  const { ctx } = k;
  ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.3 * nang); ctx.translate(-bx, -by);
  if (o.bat === 'sanh') batSanh(k, bx, by, bs, bo); else batTrang(k, bx, by, bs, bo);
  ctx.restore();
  if (xuc != null) { // thìa trong tay phải: lòng thìa chúc vào bát (xuc 0) → kề miệng (xuc 1)
    const hx = x + (KHX + lerp(-2, -8, xuc)) * s, hy2 = y + (KSH + lerp(8, -10, xuc) + KCUT) * s, ss = 0.75 * bs, a = Math.PI + lerp(0.5, 0.15, xuc);
    thiaNhom(k, hx + Math.cos(a) * 64 * ss, hy2 + Math.sin(a) * 64 * ss, ss, a);
    if (o.thoi && xuc > 0.85) { // thổi: hơi phả ra khỏi miệng
      const mx = x, my = y + (-57.16 + 12 + KCUT) * s, t = T(k);
      ctx.save(); ctx.strokeStyle = 'rgba(240,240,236,0.55)'; ctx.lineWidth = 1.6 * s / 2.5; ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc(mx - 6 * s - u * 8 * s, my + (i - 1) * 2 * s, 2.2 * s, -0.9, 0.9); ctx.stroke(); }
      ctx.restore();
    }
  }
  return info;
}

// Bát sành trước mặt thằng bé (trên đất, ngay trước chân nó).
const SX = BX + 6, SY = 964, SB = 0.45;
// Thằng bé ngồi trong gầm mâm + đồ cúng rơi vãi (dùng chung nhiều cảnh).
function gamMam(k, o = {}) {
  mam(k, { huong: 1, giat: 1 });
  vai(k, BX, 958, 230, 34, 14, 1, 3);
  if (o.be !== false) beNgoi(k, BX, BY, BH, o.be ?? {});
  if (o.sanh) batSanh(k, SX, SY, SB, o.sanh);
}
const REACH = { r: [[10, -8], [22, -20]], l: [[8, -6], [18, -16]] }; // với tay giật đồ trên mâm (nhìn nghiêng)
// Cận mặt đất (cảnh chèn, không thấy người): nền đất ngõ có vết nứt, bánh kẹo rơi vãi, bát sành to ở giữa (IN).
const IN = { x: 960, y: 650, s: 1.7 };
function matDat(k, o = {}) {
  const { ctx } = k, d = 0.12;
  const g = ctx.createLinearGradient(0, 150, 0, 1150); g.addColorStop(0, dk('#5e584e', d)); g.addColorStop(1, dk('#8a8478', d));
  ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 2000);
  ctx.strokeStyle = 'rgba(40,36,30,0.35)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const cx = 420 + R(k, i + 200) * 1080, cy = 260 + R(k, i + 220) * 760; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 60, cy + 12); ctx.lineTo(cx + 110, cy - 6); ctx.lineTo(cx + 150, cy + 8); ctx.stroke(); }
  for (let i = 0; i < 13; i++) {
    const a = R(k, i + 240) * TAU, r = 300 + R(k, i + 260) * 260, px = IN.x + Math.cos(a) * r, py = IN.y - 40 + Math.sin(a) * r * 0.62;
    if (i % 4 === 3) banhIn(k, px, py, 0.9, { rot: R(k, i + 280) - 0.5 }); else keo(k, px, py, 3.0, i, (R(k, i + 290) - 0.5) * 2.4);
  }
  P(ctx, 'rgba(10,8,6,0.28)', 0, () => ctx.ellipse(IN.x, IN.y + 2, 76 * IN.s, 12 * IN.s, 0, 0, TAU));
  batSanh(k, IN.x, IN.y, IN.s, o.bat ?? { sach: true });
}

// ===================== CHƯƠNG 2: THẰNG BÉ ÁO NÂU =====================
// s09 — rằm tháng Bảy 1995: mâm cúng đầu ngõ; tôi tám tuổi dán mắt vào gói bánh in; bố cắm hương, vái bốn phương.
export const s09 = {
  vx: 960,
  sfx: [['wind', 0.2, 0.3], ['thunder', 2.2, 0.25], ['wind', 'b', 0.25], ['click', ['c', 1.15], 0.3]],
  draw(k) {
    const a2 = 3.4;
    if (k.t < a2) { // toàn cảnh đầu ngõ chiều oi: mâm cúng trước cửa nhà tôi, quầy cháo của bà bên cạnh, lũ trẻ chờ
      quay(k, [[0, 990, 560, 1.0], [a2, 985, 585, 1.06]], () => {
        ngoChieu(k);
        quayChao(k, { ba: true });
        mam(k, { noHuong: true });
        ch(k, 1300, FL + 18, 240, { ...KID_B, view: 'side', flip: true, face: 'happy', arms: 'back' });
        ch(k, 1225, FL + 24, 245, { ...KID_A, view: 'front', face: 'happy', arms: 'hold', look: -0.5 });
        ch(k, 1150, FL + 20, 250, { ...TOI_8, view: 'side', flip: true, face: 'calm', arms: 'back' });
        ch(k, 590, FL + 8, 340, { ...BO, view: 'side', face: 'calm', arms: 'hold' });
        chieu(k);
      });
      if (k.t < 3.2) chapter(k, 2, 'Thằng Bé Áo Nâu');
      return;
    }
    if (k.t < k.cue('b')) { // cận mâm: bánh in, kẹo, mía, ngô luộc, đĩa gạo muối, bát cháo trắng — nồi cháo của bà bốc hơi
      quay(k, [[a2, 905, 640, 1.6], ['b', 930, 650, 1.75]], () => {
        ngoChieu(k);
        quayChao(k, { ba: true });
        mam(k, { noHuong: true });
        chieu(k);
      });
      tag(k, 'RẰM THÁNG BẢY · 1995', a2 + 0.2);
      return;
    }
    if (k.t < k.cue('c')) { // tôi tám tuổi đứng sẵn ở mép mâm, mắt dán vào gói bánh in to nhất
      quay(k, [['b', 1060, 650, 1.75], ['c', 1075, 660, 2.0]], () => {
        ngoChieu(k);
        quayChao(k, { ba: true });
        mam(k, { noHuong: true });
        ch(k, 1150, FL + 20, 250, { ...TOI_8, view: 'side', flip: true, face: 'calm', arms: 'back', lean: -5, look: 0.3 });
        chieu(k);
      });
      return;
    }
    const c2 = k.cue('c', 1.9);
    if (k.t < c2) { // cận tay bố cắm nắm hương vào bát hương
      const p = tien(k, k.cue('c'), 1.2), hx = MX - 110 * MS;
      soi(k, hx + 10, 600, 3.0, () => {
        ngoChieu(k);
        mam(k, { noHuong: true });
        nhangTay(k, hx, FL - 166 * MS - lerp(50, 0, p));
        chieu(k, [{ x: hx, y: 600, r: 320, warm: 1 }]);
      });
      return;
    }
    // bố vái bốn phương, lẩm nhẩm mời các vong về hưởng; khói nhang bay
    const u = ((k.t - c2) / 1.2) % 1, ph = Math.floor((k.t - c2) / 1.2), bow = Math.sin(u * Math.PI);
    quay(k, [[c2, 750, 610, 1.3], ['end', 770, 620, 1.42]], () => {
      ngoChieu(k);
      quayChao(k, { ba: true });
      mam(k, { huong: 0.05 });
      ch(k, 560, FL + 8, 340, { ...BO, view: 'side', flip: ph % 2 === 1, face: 'calm', arms: 'chest', lean: 8 * bow, tilt: 10 * bow, talk: 0.18 });
      chieu(k, [{ x: MX - 154, y: 560, r: 260, warm: 1 }]);
    });
  },
};
// Cận tay bố cắm bó nhang: bó nhang đỏ cháy đầu, tay nắm giữa bó; đáy bó ở (x, y).
function nhangTay(k, x, y) {
  const { ctx } = k, t = T(k);
  for (let i = 0; i < 9; i++) {
    const dx = (i - 4) * 2.6, a = (i - 4) * 0.022, L = 100;
    ctx.save(); ctx.translate(x + dx, y); ctx.rotate(a);
    ctx.strokeStyle = '#2c1f17'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -L); ctx.stroke();
    ctx.strokeStyle = i % 2 ? '#c0462e' : '#b03a26'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, -L); ctx.stroke();
    ctx.strokeStyle = '#d8c090'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -16); ctx.stroke();
    P(ctx, 'rgba(255,140,60,0.95)', 0, () => ctx.arc(0, -L, 2.2, 0, TAU));
    ctx.restore();
  }
  ctx.save(); ctx.strokeStyle = 'rgba(225,225,230,0.35)'; ctx.lineWidth = 1.8;
  for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(x - 6 + j * 4, y - 102); for (let i = 1; i < 10; i++) ctx.lineTo(x - 6 + j * 4 + Math.sin(t * 1.4 + i * 0.7 + j) * 2 * i, y - 102 - i * 11); ctx.stroke(); }
  ctx.restore();
  nam(k, x, y - 46, -0.35, 240, { w: 24, skin: BO.skin, sleeve: BO.top, sleeveLen: 0.3, pose: 'grip', gx: 70, gy: 4 });
}

// s10 — hương tàn, bố hô "Giựt đi!"; cả lũ ùa vào, tôi chộp gói bánh in bị giằng mất nửa; ngẩng lên thấy thằng bé dưới gầm mâm.
export const s10 = {
  vx: 960,
  sfx: [['whoosh', ['q', -0.05], 0.35], ['whoosh', ['b', 0.1], 0.45], ['click', ['b', 2.75], 0.35], ['stinger', ['c', 1.45], 0.4], ['heartbeat', ['c', 2.6], 0.35], ['heartbeat', ['c', 4.4], 0.3]],
  draw(k) {
    if (k.t < k.cue('q')) { // cận bát hương: nhang vừa tàn
      const p = tien(k, 0, k.cue('q') - 0.2, 'linear');
      quay(k, [[0, MX - 150, 615, 2.4], ['q', MX - 148, 630, 2.7]], () => {
        ngoChieu(k);
        mam(k, { huong: lerp(0.72, 1, p) });
        chieu(k, [{ x: MX - 154, y: 600, r: 320, warm: 1 }]);
      });
      return;
    }
    if (k.t < k.cue('b')) { // bố hô: Giựt đi! — lũ trẻ chực sẵn
      quay(k, [['q', 690, 600, 1.35], ['b', 690, 600, 1.45]], () => {
        ngoChieu(k);
        ch(k, 1000, FL - 22, 245, { ...KID_C, view: 'side', flip: true, face: 'happy', arms: 'back', lean: -6 });
        mam(k, { huong: 1 });
        ch(k, 545, FL + 8, 340, { ...BO, view: 'front', face: 'happy', arms: 'wave', talk: noi(k, k.cue('q'), k.cue('b'), 0.9) });
        ch(k, 760, FL + 24, 250, { ...KID_A, view: 'side', face: 'happy', arms: 'back', lean: 8 });
        chieu(k);
      });
      quote(k, 'Giựt đi!', 'q', { size: 66 });
      return;
    }
    if (k.t < k.cue('c')) {
      const b2 = k.cue('b', 1.9);
      if (k.t < b2) { // cả lũ ùa vào giật: đồ cúng xô lệch, rơi vãi
        const u = tien(k, k.cue('b'), 1.2, 'out'), g = tien(k, k.cue('b', 0.45), 1.3), w = u < 0.97 ? 'walk' : 'stand';
        quay(k, [['b', 890, 610, 1.22], [b2, 890, 625, 1.32]], () => {
          ngoChieu(k);
          quayChao(k, { ba: true });
          mam(k, { huong: 1, giat: g });
          ch(k, lerp(330, 560, u), FL + 4, 240, { ...KID_B, view: 'side', action: w, face: 'happy', arms: REACH });
          ch(k, lerp(1500, 1215, u), FL + 6, 240, { ...KID_C, view: 'side', flip: true, action: w, face: 'happy', arms: REACH });
          ch(k, lerp(400, 660, u), FL + 16, 250, { ...KID_A, view: 'side', action: w, face: 'happy', arms: REACH });
          ch(k, lerp(1420, 1120, u), FL + 20, 250, { ...TOI_8, view: 'side', flip: true, action: w, face: 'happy', arms: REACH });
          chieu(k);
        });
        return;
      }
      // cận hai bàn tay giằng gói bánh in — rách đôi
      const p = tien(k, b2, 0.7, 'out'), xe = tien(k, b2 + 0.8, 0.45, 'out'), pull = p * 0.3 + xe * 0.7;
      const gx = MX + 70, gy = 668, bs = 0.85;
      quay(k, [[b2, gx, gy + 20, 3.0], ['c', gx, gy + 18, 3.3]], () => {
        ngoChieu(k);
        mam(k, { huong: 1, giat: 1 });
        banhIn(k, gx, gy - pull * 4, bs, { xe });
        const hx = 50 * bs + xe * 34 * bs;
        nam(k, gx - hx - pull * 8, gy + 2 - xe * 4, -0.2, 240, { w: 15, skin: TOI_8.skin, sleeve: TOI_8.top, sleeveLen: 0.2, pose: 'grip', gx: 70, gy: 12 });
        nam(k, gx + hx + pull * 8, gy - 2 + xe * 4, Math.PI + 0.2, 240, { w: 15, skin: KID_A.skin, sleeve: KID_A.top, sleeveLen: 0.2, pose: 'grip', mirror: true, gx: 70, gy: 12 });
        chieu(k, [{ x: gx, y: gy, r: 340 }]);
      });
      return;
    }
    const c2 = k.cue('c', 1.45), tx = 1135;
    if (k.t < c2) { // tôi ngẩng lên (tay còn nửa gói bánh) — sững lại
      const sh = k.t > k.cue('c', 0.55);
      quay(k, [['c', tx, 770, 2.2], [c2, tx, 765, 2.45]], () => {
        ngoChieu(k);
        quayChao(k, { ba: false });
        mam(k, { huong: 1, giat: 1 });
        ch(k, tx, FL + 20, 250, { ...TOI_8, view: 'front', face: sh ? 'shock' : 'happy', arms: 'hold', look: sh ? -0.7 : 0 });
        banhIn(k, tx, FL + 20 - 12 * 2.98 - 6, 0.42, { half: -1, rot: 0.2 });
        chieu(k);
      });
      return;
    }
    // dưới gầm mâm: một thằng bé lạ ngồi xổm, hai tay bưng bát cháo trắng, ăn — lũ trẻ vẫn giật phía sau
    const eat = 0.35 + 0.4 * Math.max(0, Math.sin((k.t - c2) * 2.1));
    quay(k, [[c2, MX - 10, 700, 1.4], ['end', BX, 778, 1.95]], () => {
      ngoChieu(k);
      gamMam(k, { be: { bat: 'trang', chao: 0.75, nang: eat } });
      ch(k, MX - 265, FL + 10, 245, { ...KID_A, view: 'side', face: 'happy', arms: REACH });
      ch(k, MX + 265, FL + 14, 250, { ...TOI_8, view: 'side', flip: true, face: 'shock', arms: 'chest' });
      chieu(k, [{ x: BX, y: 820, r: 340 }]);
    });
  },
};

// s11 — cận thằng bé: gầy, đen nhẻm, chân đất, áo nâu rộng, miếng vá kẻ ô xanh trên vai; mặt tôi; bánh kẹo rơi quanh chân, nó không nhặt.
export const s11 = {
  vx: 960,
  sfx: [['heartbeat', 0.5, 0.3], ['heartbeat', ['a', 4.3], 0.35], ['whoosh', 'b', 0.25], ['wind', 'c', 0.3]],
  draw(k) {
    const sb = BH / KS, vx = BX - 6.76 * sb, vy = BY - 19.7 * sb, a2 = k.cue('a', 3.8);
    if (k.t < k.cue('b')) { // cận thằng bé → máy quay soi vào miếng vá kẻ ô xanh trên vai áo
      const eat = k.t < a2 ? 0.3 + 0.35 * Math.max(0, Math.sin(k.t * 1.9)) * (1 - tien(k, a2 - 0.9, 0.9)) : lerp(0.3, -0.45, tien(k, a2, 0.9)); // hạ bát xuống lòng cho lộ miếng vá
      quay(k, [[0, BX, 825, 2.3], [a2, BX, 832, 2.6], [['a', 5.2], vx + 3, vy - 3, 6.4], ['b', vx + 3, vy - 3, 7.0]], () => {
        ngoChieu(k);
        gamMam(k, { be: { bat: 'trang', chao: 0.55, nang: eat } });
        chieu(k, [{ x: BX, y: 840, r: 280 }]);
      });
      return;
    }
    if (k.t < k.cue('c')) { // trẻ con trong ngõ đứa nào tôi cũng biết mặt — lia qua lũ trẻ quen, dừng ở mặt tôi
      const b2 = k.cue('b', 1.6);
      quay(k, [['b', 1360, 770, 2.0], [b2, 1300, 770, 2.0], ['c', 1150, 775, 2.45]], () => {
        ngoChieu(k);
        quayChao(k, { ba: false });
        for (const [P0, x, lk] of [[KID_B, 1420, -0.4], [KID_A, 1300, -0.6]]) {
          ch(k, x, FL + 16, 245, { ...P0, view: 'front', face: 'happy', arms: 'hold', look: lk });
          for (let i = 0; i < 3; i++) keo(k, x - 8 + i * 9, FL + 16 - 12 * 2.92 - 4 - (i % 2) * 6, 1.1, i + (x % 3), (i - 1) * 0.6);
        }
        ch(k, 1150, FL + 20, 250, { ...TOI_8, view: 'front', face: k.t < b2 ? 'calm' : 'shock', arms: 'hold', look: -0.75 });
        banhIn(k, 1150, FL + 20 - 12 * 2.98 - 6, 0.42, { half: -1, rot: 0.2 });
        chieu(k);
      });
      return;
    }
    // cận mặt đất: bánh kẹo rơi đầy quanh chân nó, nó không nhặt; tay một đứa khác thò vào nhặt
    const c1 = k.cue('c'), g = Math.sin(cl((k.t - c1 - 0.7) / 1.8) * Math.PI);
    quay(k, [['c', BX + 20, 895, 2.9], ['end', BX + 20, 900, 3.25]], () => {
      ngoChieu(k);
      gamMam(k, { be: { bat: 'trang', chao: 0.35, nang: 0.3 } });
      vai(k, BX + 40, 968, 120, 22, 10, 1.15, 41);
      nam(k, lerp(BX + 280, BX + 110, g), lerp(890, 966, g), Math.PI - 0.55, 260, { w: 18, skin: KID_C.skin, sleeve: KID_C.top, sleeveLen: 0.2, pose: g > 0.85 ? 'grip' : 'flat', mirror: true });
      chieu(k, [{ x: BX, y: 900, r: 320 }]);
    });
  },
};

// s12 — nó húp sạch bát cháo cúng; lũ trẻ dạt ra, một đứa chỉ tay hét; cả ngõ im, người lớn nhìn nhau, bà hàng xóm kéo con vào nhà.
const HX_NHA = 550; // cửa nhà bà hàng xóm (nhà thứ hai bên trái, cửa x 480–620)
export const s12 = {
  vx: 960,
  sfx: [['stinger', ['q', -0.1], 0.4], ['wind', ['b', 0.2], 0.3], ['creak', ['b', 3.3], 0.35]],
  draw(k) {
    const a2 = k.cue('a', 2.9);
    if (k.t < a2) { // nó húp bát cháo cúng sạch đến hạt cuối cùng
      const p = tien(k, 0.2, 1.9, 'linear'), dn = tien(k, 2.1, 0.6);
      quay(k, [[0, BX, 805, 2.6], [a2, BX, 800, 3.0]], () => {
        ngoChieu(k);
        gamMam(k, { be: { bat: 'trang', chao: Math.max(0, 0.5 - p), sach: p > 0.95, nang: lerp(0.95 + 0.05 * Math.sin(k.t * 6), 0.1, dn) } });
        chieu(k, [{ x: BX, y: 830, r: 260 }]);
      });
      return;
    }
    if (k.t < k.cue('b')) { // lũ trẻ đứng dạt ra; một đứa chỉ tay hét
      const u = tien(k, a2, 0.9, 'out'), sh = k.t > k.cue('q', -0.1);
      quay(k, [[a2, 890, 640, 1.25], ['b', 875, 650, 1.35]], () => {
        ngoChieu(k);
        quayChao(k, { ba: false });
        ch(k, lerp(1010, 1080, u), FL - 24, 240, { ...KID_C, view: 'side', flip: true, face: 'fear', arms: 'chest' });
        gamMam(k, { be: { bat: 'trang', sach: true, nang: 0.1, look: 0 } });
        ch(k, lerp(690, 610, u), FL + 14, 250, { ...KID_A, view: 'side', face: sh ? 'shock' : 'fear', arms: sh ? { r: [[10, 6], [22, 13]], l: [[3, 13], [3, 25]] } : 'chest', talk: noi(k, k.cue('q'), k.cue('b'), 0.85) });
        ch(k, lerp(1135, 1200, u), FL + 20, 250, { ...TOI_8, view: 'side', flip: true, face: 'fear', arms: 'chest' });
        chieu(k);
      });
      quote(k, 'Nó ăn cháo cô hồn kìa!', 'q', { size: 62 });
      return;
    }
    const b2 = k.cue('b', 2.1);
    if (k.t < b2) { // cả ngõ im phăng phắc — người lớn nhìn nhau
      const lk = Math.sin((k.t - k.cue('b')) * 2.2);
      quay(k, [['b', 560, 600, 1.45], [b2, 565, 610, 1.55]], () => {
        ngoChieu(k);
        ch(k, 400, FL + 4, 340, { ...BO, view: 'side', face: 'fear', arms: 'down' });
        ch(k, 720, FL + 2, 320, { ...HANG_XOM, view: 'side', flip: true, face: 'fear', arms: 'chest' });
        ch(k, 560, FL + 10, 320, { ...ME, view: 'front', face: 'fear', arms: 'chest', look: lk });
        ch(k, 650, FL + 22, 240, { ...KID_B, view: 'front', face: 'fear', arms: 'chest', look: 0.6 });
        chieu(k);
      });
      return;
    }
    // bà hàng xóm vội kéo con vào nhà
    const u = tien(k, b2, k.cue('end') - b2 + 0.3, 'linear'), w = u < 0.99 ? 'walk' : 'stand';
    const hx = lerp(760, HX_NHA + 70, u), kx = hx - 70;
    quay(k, [[b2, 680, 610, 1.4], ['end', 600, 615, 1.45]], () => {
      ngoChieu(k);
      ch(k, 380, FL + 4, 340, { ...BO, view: 'side', face: 'fear', arms: 'down' });
      ch(k, kx, FL + 16, 240, { ...KID_B, view: 'side', flip: true, action: w, face: 'fear', arms: 'chest' });
      ch(k, hx, FL + 10, 320, { ...HANG_XOM, view: 'side', flip: true, action: w, face: 'fear', arms: { r: [[10, 8], [18.5, 15]], l: [[3, 13], [3, 25]] } });
      chieu(k);
    });
  },
};

// s13 — bà từ trong nhà đi ra; bà lấy cái bát sành trên nóc chạn, múc cháo nóng, mang ra đặt trước mặt nó.
const BAX = 1165; // chỗ bà đứng bên phải mâm (s13–s15)
const TOIX = 1295; // chỗ tôi đứng (s13–s15)
const CARRY = { r: [[8, 12], [15, 11]], l: [[8, 12], [15, 11]] }; // bưng bát bằng hai tay (nhìn nghiêng)
export const s13 = {
  vx: 960,
  sfx: [['creak', 0.4, 0.3], ['whoosh', ['b', 1.3], 0.25], ['click', ['b', 2.5], 0.3], ['drip', ['b', 3.9], 0.3], ['click', ['c', 0.55], 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) { // bà từ trong nhà đi ra — tôi tưởng bà sẽ đuổi nó
      const u = tien(k, 0.3, 2.9, 'linear'), x = lerp(780, BAX, u);
      quay(k, [[0, 930, 620, 1.18], ['b', 1000, 630, 1.22]], () => {
        ngoChieu(k);
        quayChao(k, { ba: false });
        ch(k, x, FL - 4 + 8 * cl((x - 1080) / 80), 320, { ...BA, view: 'side', action: u < 0.99 ? 'walk' : 'stand', face: 'blank', arms: 'down' });
        gamMam(k, { be: { bat: null, look: 0.5 } });
        ch(k, TOIX, FL + 20, 250, { ...TOI_8, view: 'side', flip: true, face: 'fear', arms: 'chest' });
        chieu(k);
      });
      return;
    }
    const b1 = k.cue('b', 1.4), b2 = k.cue('b', 3.2), b3 = k.cue('b', 5.1);
    if (k.t < b1) { // bà không đuổi — đứng nhìn nó
      quay(k, [['b', 1010, 700, 1.5], [b1, 1015, 705, 1.58]], () => {
        ngoChieu(k);
        quayChao(k, { ba: false });
        ch(k, BAX, FL + 4, 320, { ...BA, view: 'side', flip: true, face: 'sad', arms: 'down' });
        gamMam(k, { be: { bat: null, look: 0.7 } });
        chieu(k);
      });
      return;
    }
    if (k.t < b2) { // trong nhà: tay bà nhấc cái bát sành mẻ miệng trên nóc chạn
      const lf = tien(k, b1 + 0.7, 0.9), bx = NHA.chan + 60 - lf * 40, by = FL - 342 + 2 - lf * 70 + (NHA.floor - FL);
      soi(k, NHA.chan + 40, 520, 2.5, () => {
        nhaTrong(k, { time: 'chieu' });
        batSanh(k, bx, by, 0.7);
        const r = tien(k, b1, 0.7, 'out');
        nam(k, bx - 50 + lerp(-120, 0, r), by - 18 + lerp(90, 0, r), -0.55, 300, { w: 26, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.8, old: true, pose: 'grip', gx: 70, gy: 26 });
        shade2(k, 0.3, [{ x: 1400, y: 500, r: 1300 }, { x: bx, y: by, r: 320 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < b3) { // múc đầy cháo nóng từ nồi ở quầy cháo vào cái bát sành
      const p = tien(k, b2 + 0.3, 1.2), lv = tien(k, b2 + 0.6, 1.1, 'linear');
      const nx = HC - 190, bx = HC - 62, by = FL - 150 - 14 + 14;
      soi(k, HC - 120, 650, 2.6, () => {
        ngoChieu(k);
        hangChao(k, HC, FL, { ghe: false });
        batSanh(k, bx, by - 14, 0.62, { chao: lv, hot: lv });
        const cx = lerp(nx + 10, bx - 6, p), cy = lerp(FL - 214, by - 120, p);
        const [ex, ey] = muoi(k, cx, cy, 0.9, -1.15, 130, { tilt: lerp(0, -0.9, cl((p - 0.6) / 0.4)), chao: 1 - lv * 0.9 });
        if (p > 0.6 && lv < 1) { const { ctx } = k; ctx.strokeStyle = '#f2eee2'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 16, cy + 8); ctx.quadraticCurveTo(cx - 14, cy + 40, bx - 4, by - 60); ctx.stroke(); }
        nam(k, ex, ey, Math.PI - 0.75, 300, { w: 24, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.85, old: true, pose: 'grip', gx: 66, gy: 14 });
        chieu(k, [{ x: bx, y: by - 80, r: 300, warm: 1 }]);
      });
      return;
    }
    if (k.t < k.cue('c')) { // bà bưng bát cháo bốc hơi đi ra phía mâm
      const u = tien(k, b3, k.cue('c') - b3, 'linear'), x = lerp(1400, BAX + 10, u), w = u < 0.99 ? 'walk' : 'stand';
      quay(k, [[b3, 1300, 680, 1.5], ['c', 1200, 690, 1.55]], () => {
        ngoChieu(k);
        quayChao(k, { ba: false });
        gamMam(k, { be: { bat: null, look: 0.7 } });
        ch(k, x, FL + 6, 320, { ...BA, view: 'side', flip: true, action: w, face: 'calm', arms: CARRY });
        const [hx, hy] = tayNg(BA, x, FL + 6, 320, CARRY.r[1], { flip: true });
        batSanh(k, hx - 4, hy + 18, 0.5, { chao: 1, hot: 1 });
        chieu(k);
      });
      return;
    }
    // cận: bát sành đầy cháo bốc hơi đặt trước mặt thằng bé — tay bà rút ra
    const d = tien(k, k.cue('c'), 0.6, 'out'), r = tien(k, k.cue('c', 0.9), 0.9);
    quay(k, [['c', SX + 10, 895, 3.0], ['end', SX + 10, 900, 3.4]], () => {
      ngoChieu(k);
      gamMam(k, { be: { bat: null, look: 0.2 } });
      batSanh(k, SX, SY - (1 - d) * 26, SB, { chao: 1, hot: 1 });
      nam(k, SX + 46 + r * 60, SY - 26 - (1 - d) * 26 - r * 70, Math.PI + 0.75, 300, { w: 20, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.85, old: true, pose: r > 0.1 ? 'flat' : 'grip', mirror: true, gx: 66, gy: 16 });
      chieu(k, [{ x: SX, y: 900, r: 320, warm: 1 }]);
    });
  },
};

// s14 — nó ăn chậm, thổi từng thìa, đặt thìa ngang miệng bát; ngẩng lên nhìn bà: "Chị ơi…"; câu sau bị lũ trẻ la ó át đi.
export const s14 = {
  vx: 960,
  sfx: [['click', ['a', 5.85], 0.35], ['heartbeat', ['q', -0.25], 0.35], ['whoosh', ['c', 0.05], 0.3], ['click', ['c', 0.5], 0.25], ['click', ['c', 0.85], 0.25]],
  draw(k) {
    const a2 = k.cue('a', 2.9), a3 = k.cue('a', 4.6);
    if (k.t < a2) { // nó ăn chậm, thổi từng thìa
      const ph = ((k.t + 0.6) / 2.3) % 1, xuc = ph < 0.35 ? k.ease.inOut(ph / 0.35) : ph < 0.7 ? 1 : 1 - k.ease.inOut((ph - 0.7) / 0.3);
      quay(k, [[0, BX, 815, 2.5], [a2, BX, 812, 2.75]], () => {
        ngoChieu(k);
        gamMam(k, { be: { bat: 'sanh', chao: lerp(0.9, 0.55, k.t / a2), hot: 1, xuc, thoi: true, talk: xuc > 0.85 ? 0.25 : 0 } });
        chieu(k, [{ x: BX, y: 830, r: 260, warm: 1 }]);
      });
      return;
    }
    if (k.t < a3) { // cận lòng bát: ăn đến hạt cuối cùng
      const p = tien(k, a2, a3 - a2 - 0.3, 'linear'), [bx, by, bs] = beBat(BX, BY, BH, { xuc: 0 });
      quay(k, [[a2, bx, by - 30, 4.6], [a3, bx, by - 30, 5.0]], () => {
        ngoChieu(k);
        gamMam(k, { be: { bat: 'sanh', chao: Math.max(0, 0.45 * (1 - p)), sach: p > 0.97, xuc: 0.04 * Math.abs(Math.sin(k.t * 3)) } });
        chieu(k, [{ x: bx, y: by, r: 220, warm: 1 }]);
      });
      return;
    }
    if (k.t < k.cue('b')) { // cận tay nó đặt cái thìa ngang miệng bát, cẩn thận như người lớn (cảnh chèn mặt đất)
      const dn = tien(k, a3, 1.2), op = tien(k, a3 + 1.3, 0.3), up = tien(k, a3 + 1.7, 0.9), S = IN.s;
      const lift = (1 - dn) * 70, rot = -0.12 + (1 - dn) * 0.25, cx = IN.x, cy = IN.y - 68 * S - lift;
      const gx = cx - 62 * S * Math.cos(rot), gy = cy - 62 * S * Math.sin(rot);
      quay(k, [[a3, 960, 590, 1.7], ['b', 960, 595, 1.85]], () => {
        matDat(k, { bat: { sach: true } });
        thiaNhom(k, cx, cy, S, rot);
        nam(k, gx - up * 120, gy - 6 - up * 170, 1.15, 420, { w: 50, skin: TI.skin, sleeve: TI.top, sleeveLen: 0.8, pose: op > 0.5 ? 'flat' : 'grip', gx: 70, gy: 14 });
        chieu(k, [{ x: 960, y: 560, r: 700, warm: 1 }]);
      });
      return;
    }
    const b2 = k.cue('b', 3.2), q0 = k.cue('q', -1.0);
    if (k.t < b2) { // nó ngẩng lên nhìn bà (bà đứng, nó ngồi xổm dưới gầm mâm)
      const up = tien(k, k.cue('b'), 0.9);
      quay(k, [['b', 1010, 705, 1.45], [b2, 1000, 715, 1.6]], () => {
        ngoChieu(k);
        quayChao(k, { ba: false });
        ch(k, BAX, FL + 4, 320, { ...BA, view: 'side', flip: true, face: 'calm', arms: 'down' });
        gamMam(k, { be: { bat: null, look: lerp(0, 0.85, up), tilt: lerp(0, 7, up) }, sanh: { sach: true, thia: true } });
        chieu(k);
      });
      return;
    }
    if (k.t < q0) { // cận mặt bà: nghe giọng quê đặc sệt
      const [hx, hy] = dau(BA, BAX, FL + 4, 320, { flip: true });
      quay(k, [[b2, hx - 30, hy + 40, 3.2], [q0, hx - 30, hy + 38, 3.5]], () => {
        ngoChieu(k);
        quayChao(k, { ba: false });
        ch(k, BAX, FL + 4, 320, { ...BA, view: 'side', flip: true, face: 'calm', arms: 'down' });
        chieu(k);
      });
      return;
    }
    if (k.t < k.cue('c')) { // cận mặt thằng bé ngẩng lên: "Chị ơi…"
      const [hx, hy] = dau(TI, BX, BY, BH, { action: 'sit' });
      quay(k, [[q0, hx + 8, hy + 22, 4.0], ['c', hx + 8, hy + 20, 4.4]], () => {
        ngoChieu(k);
        gamMam(k, { be: { bat: null, look: 0.85, tilt: 7, talk: noi(k, k.cue('q'), k.cue('c', 0.2), 0.45) }, sanh: { sach: true, thia: true } });
        chieu(k, [{ x: hx, y: hy, r: 240, warm: 1 }]);
      });
      quote(k, 'Chị ơi…', 'q', { color: COLD, size: 66 });
      return;
    }
    // lũ trẻ la ó át đi — tôi cố nghe mà không nghe rõ
    const sh = (i) => 0.75 + 0.25 * Math.sin(T(k) * 7 + i);
    quay(k, [['c', TOIX - 40, 760, 2.0], ['end', TOIX - 30, 765, 2.25]], () => {
      ngoChieu(k);
      quayChao(k, { ba: false });
      ch(k, TOIX - 150, FL - 16, 240, { ...KID_C, view: 'front', face: 'angry', arms: 'wave', talk: sh(1) });
      ch(k, TOIX + 120, FL - 12, 245, { ...KID_A, view: 'side', flip: true, face: 'angry', arms: 'wave', talk: sh(2) });
      ch(k, TOIX, FL + 20, 250, { ...TOI_8, view: 'front', face: 'fear', arms: 'chest', tilt: -9, look: -0.8 });
      chieu(k);
    });
    if (k.t < k.cue('c', 1.1)) quote(k, 'Chị ơi…', 'q', { color: COLD, size: 66 });
  },
};

// s15 — mặt bà trắng bệch, môi run; quay lại: dưới gầm mâm chỉ còn cái bát sành sạch trơn, thìa ngang miệng bát; cả ngõ không ai thấy nó.
export const s15 = {
  vx: 960,
  sfx: [['whoosh', ['a', 0.6], 0.25], ['heartbeat', ['a', 1.5], 0.4], ['whoosh', ['b', 0.05], 0.35], ['stinger', ['b', 2.2], 0.4], ['wind', ['c', 0.1], 0.35]],
  draw(k) {
    const a2 = k.cue('a', 1.4);
    if (k.t < a2) { // tôi quay sang nhìn bà
      const tr = k.t > k.cue('a', 0.6);
      quay(k, [[0, TOIX - 60, 770, 2.1], [a2, TOIX - 70, 770, 2.2]], () => {
        ngoChieu(k);
        quayChao(k, { ba: false });
        ch(k, TOIX, FL + 20, 250, { ...TOI_8, view: tr ? 'side' : 'front', flip: true, face: 'fear', arms: 'chest', look: tr ? 0 : -0.8 });
        chieu(k);
      });
      return;
    }
    if (k.t < k.cue('b')) { // cận mặt bà: chết lặng, mặt trắng bệch, môi run run
      const [hx, hy] = dau(BA, BAX, FL + 4, 320, { flip: true });
      quay(k, [[a2, hx - 20, hy + 30, 3.3], ['b', hx - 18, hy + 22, 3.9]], () => {
        ngoChieu(k);
        quayChao(k, { ba: false });
        ch(k, BAX, FL + 4, 320, { ...BA, skin: lt(BA.skin, 0.42), view: 'side', flip: true, face: 'fear', arms: 'down', talk: 0.58 });
        chieu(k, [], 0.3);
      });
      return;
    }
    const b2 = k.cue('b', 2.2);
    if (k.t < b2) { // tôi quay lại: dưới gầm mâm trống trơn, chỉ còn cái bát sành
      quay(k, [['b', BX, 790, 1.9], [b2, BX, 815, 2.3]], () => {
        ngoChieu(k);
        gamMam(k, { be: false, sanh: { sach: true, thia: true } });
        chieu(k, [{ x: SX, y: 880, r: 300 }]);
      });
      return;
    }
    if (k.t < k.cue('c')) { // cận bát sành sạch trơn, cái thìa nằm ngang miệng bát (cảnh chèn mặt đất)
      quay(k, [[b2, IN.x, IN.y - 120, 1.25], ['c', IN.x, IN.y - 110, 1.5]], () => {
        matDat(k, { bat: { sach: true, thia: true } });
        chieu(k, [{ x: IN.x, y: IN.y - 80, r: 420 }], 0.3);
      });
      return;
    }
    // cả ngõ nhìn quanh: thằng bé đi đâu, không ai thấy
    const lk = (i, per) => Math.floor((k.t + i * 0.37) / per) % 2 === 1;
    quay(k, [['c', 860, 620, 1.22], ['end', 1130, 625, 1.25]], () => {
      ngoChieu(k);
      quayChao(k, { ba: false });
      ch(k, 1030, FL - 20, 240, { ...KID_C, view: 'side', flip: lk(1, 0.8), face: 'fear', arms: 'chest' });
      gamMam(k, { be: false, sanh: { sach: true, thia: true } });
      ch(k, 430, FL + 4, 340, { ...BO, view: 'side', flip: lk(2, 0.9), face: 'fear', arms: 'down' });
      ch(k, 620, FL + 14, 250, { ...KID_A, view: 'side', flip: lk(3, 0.7), face: 'fear', arms: 'chest' });
      ch(k, BAX, FL + 4, 320, { ...BA, skin: lt(BA.skin, 0.3), view: 'front', face: 'blank', arms: 'chest' });
      ch(k, TOIX, FL + 20, 250, { ...TOI_8, view: 'side', flip: lk(4, 0.75), face: 'fear', arms: 'chest' });
      chieu(k);
    });
  },
};

// s16 — tối ấy trong nhà, bà dặn cả nhà; mẹ hỏi "Để cho ai hả bà?"; bà nhìn ra đầu ngõ: "Cho đứa nó đói." — cận ghế đẩu đầu ngõ trong đêm.
const BAN = { x: 1070, top: 772, y0: 846 }; // bàn ăn tối (vẽ đè trước người ngồi): mặt bàn top, mép dưới y0
const LAMP = { x: 1200, y: BAN.top };     // đèn dầu trên bàn
function banToi(k) {
  const { ctx } = k, x0 = BAN.x - 230, x1 = BAN.x + 230;
  P(ctx, dk('#6a4628', 0.45), 3, () => { ctx.moveTo(x0, BAN.top); ctx.lineTo(x0 + 18, BAN.top - 16); ctx.lineTo(x1 - 18, BAN.top - 16); ctx.lineTo(x1, BAN.top); ctx.closePath(); });
  P(ctx, dk('#5a3a22', 0.45), 3, () => ctx.rect(x0, BAN.top, x1 - x0, BAN.y0 - BAN.top));
  ctx.strokeStyle = 'rgba(20,10,4,0.4)'; ctx.lineWidth = 2; for (const yy of [BAN.top + 22, BAN.top + 48]) { ctx.beginPath(); ctx.moveTo(x0 + 8, yy); ctx.lineTo(x1 - 8, yy); ctx.stroke(); }
  for (const lx of [x0 + 12, x1 - 28]) P(ctx, dk('#4a3018', 0.45), 3, () => ctx.rect(lx, BAN.y0, 16, NHA.floor - BAN.y0));
}
const NHA_DEN = (r = 560) => ({ x: LAMP.x, y: LAMP.y - 100 * 0.7, r, warm: 1, flicker: 1 });
// Gian nhà trong đêm: cả nhà quây quanh bàn, đèn dầu. o.ba {…}, o.me {…}
function toiNha(k, o = {}) {
  nhaTrong(k, { time: 'dem' });
  { const { ctx } = k; ctx.fillStyle = dk('#9a6a4a', 0.5); ctx.fillRect(-300, 1074, 2520, 900); }
  const sit = { action: 'sit' };
  ch(k, BAN.x - 150, BAN.y0, 320, { ...ME, view: 'side', face: 'calm', arms: 'chest', ...sit, ...(o.me ?? {}) });
  if (o.bo !== false) ch(k, BAN.x + 175, BAN.y0, 340, { ...BO, view: 'side', flip: true, face: 'calm', arms: 'chest', ...sit, ...(o.bo ?? {}) });
  ch(k, BAN.x + 10, BAN.y0, 320, { ...BA, view: 'front', face: 'calm', arms: 'chest', ...sit, ...(o.ba ?? {}) });
  banToi(k);
  batSanh(k, BAN.x - 60, BAN.top - 6, 0.5, { sach: true });
  oil(k, LAMP.x, LAMP.y - 6, 0.7);
  ch(k, BAN.x - 300, NHA.floor + 10, 250, { ...TOI_8, view: 'side', face: 'calm', arms: 'down', ...(o.toi ?? {}) });
}
// Cận mặt bàn trong đêm (cảnh chèn): vách tối, mặt bàn gỗ, bát sành to (bx, by), đèn dầu ló ở mép phải.
function matBan(k, bx, by) {
  const { ctx } = k, d = 0.45;
  ctx.fillStyle = dk('#a89474', 0.6); ctx.fillRect(-300, -300, 2520, 2000);
  P(ctx, dk('#6a4628', d), 0, () => ctx.rect(-300, 560, 2520, 1500));
  P(ctx, dk('#7a5232', d), 0, () => ctx.rect(-300, 556, 2520, 10));
  ctx.strokeStyle = 'rgba(20,10,4,0.45)'; ctx.lineWidth = 3; for (const yy of [650, 780, 940]) { ctx.beginPath(); ctx.moveTo(-300, yy); ctx.lineTo(2220, yy + 6); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(20,10,4,0.18)'; ctx.lineWidth = 2; for (let i = 0; i < 14; i++) { const y0 = 590 + R(k, i + 500) * 420, x0 = R(k, i + 520) * 1900; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + 120, y0 - 6, x0 + 260, y0 + 3); ctx.stroke(); }
  P(ctx, 'rgba(10,8,6,0.35)', 0, () => ctx.ellipse(bx, by + 2, 76 * 1.6, 12 * 1.6, 0, 0, TAU));
  batSanh(k, bx, by, 1.6, { sach: true });
  oil(k, 1330, 700, 1.5);
}
export const s16 = {
  vx: 960,
  sfx: [['wind', 0.3, 0.25], ['tick', 1.2, 0.25], ['tick', ['b', -0.6], 0.25], ['wind', ['q', 0.0], 0.3], ['gong', ['q', 0.35], 0.3]],
  draw(k) {
    const a2 = k.cue('a', 3.4), a3 = k.cue('a', 6.4);
    if (k.t < a2) { // tối ấy: cả nhà quanh mâm cơm dưới đèn dầu, bà dặn
      quay(k, [[0, 1000, 690, 1.55], [a2, 1010, 695, 1.66]], () => {
        toiNha(k, { ba: { talk: 0.45 }, me: { look: 0.4 } });
        shade2(k, 0.74, [NHA_DEN(620)], { vig: 0.6 });
      });
      tag(k, 'TỐI HÔM ẤY', 0.5);
      return;
    }
    if (k.t < a3) { // cận cái bát sành trên mặt bàn dưới đèn dầu, bàn tay già của bà đặt lên (cảnh chèn)
      const r = tien(k, a2 + 0.2, 1.0, 'out'), bx = 900, by = 690;
      quay(k, [[a2, 960, 590, 1.25], [a3, 950, 600, 1.38]], () => {
        matBan(k, bx, by);
        nam(k, bx + 64 + (1 - r) * 120, by - 92 - (1 - r) * 150, 2.25, 420, { w: 52, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.85, old: true, pose: 'flat', gx: 108, gy: 2 });
        shade2(k, 0.6, [{ x: 1330, y: 560, r: 760, warm: 1, flicker: 1 }, { x: bx, y: by - 60, r: 380, warm: 1 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < k.cue('b')) { // cận bà: "Không cúng ai. Không ai được ăn."
      const [hx, hy] = dau(BA, BAN.x + 10, BAN.y0, 320, { action: 'sit' });
      quay(k, [[a3, hx + 20, hy + 40, 2.9], ['b', hx + 20, hy + 36, 3.3]], () => {
        toiNha(k, { ba: { talk: 0.5, face: 'calm' } });
        shade2(k, 0.7, [NHA_DEN(560)], { vig: 0.6 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // mẹ hỏi: để cho ai hả bà?
      const [hx, hy] = dau(ME, BAN.x - 150, BAN.y0, 320, { action: 'sit' });
      quay(k, [['b', hx + 30, hy + 40, 2.9], ['c', hx + 30, hy + 38, 3.2]], () => {
        toiNha(k, { me: { talk: noi(k, k.cue('b', 0.6), k.cue('c', -0.1), 0.5), look: 0.3 } });
        shade2(k, 0.7, [NHA_DEN(620)], { vig: 0.6 });
      });
      quote(k, 'Để cho ai hả bà?', k.cue('b', 0.6), { size: 60 });
      return;
    }
    if (k.t < k.cue('q')) { // bà quay ra nhìn ra đầu ngõ (cửa sắt mở ra ngõ tối, đèn đường xa)
      quay(k, [['c', 1250, 650, 1.85], ['q', 1268, 650, 1.98]], () => {
        toiNha(k, { ba: { view: 'side', face: 'sad' }, bo: false });
        denXa(k);
        shade2(k, 0.72, [NHA_DEN(560), { x: 1420, y: 440, r: 200, warm: 1 }], { vig: 0.6 });
      });
      return;
    }
    // kết chương: cái ghế đẩu ở đầu ngõ trong đêm, bát cháo trên mặt ghế, dưới đèn đường
    quay(k, [['q', NGO.ghe, 735, 2.0], ['end', NGO.ghe, 742, 2.25]], () => {
      ngo(k, { time: 'dem' });
      { const { ctx } = k; ctx.fillStyle = dk('#8a8478', 0.55); ctx.fillRect(-300, 1074, 2520, 900); }
      gheDau(k, NGO.ghe, FL, 1.5, { bat: { chao: 1, hot: 1 } });
      shade2(k, 0.8, [NGO_DEN(560), { x: NGO.ghe, y: FL - 190, r: 260, warm: 1 }], { vig: 0.6 });
    });
    quote(k, 'Cho đứa nó đói.', 'q', { color: AMBER, size: 64 });
  },
};
// Ánh đèn đường xa ngoài khung cửa (nhaTrong, cửa x 1330–1690).
function denXa(k) {
  const { ctx } = k;
  ctx.save(); ctx.beginPath(); ctx.rect(1330, 270, 360, 550); ctx.clip();
  const g = ctx.createRadialGradient(1430, 420, 2, 1430, 420, 120); g.addColorStop(0, 'rgba(255,214,140,0.9)'); g.addColorStop(0.3, 'rgba(255,214,140,0.35)'); g.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = g; ctx.fillRect(1330, 270, 360, 550);
  ctx.fillStyle = 'rgba(20,22,30,0.9)'; ctx.fillRect(1426, 428, 7, 420); ctx.fillRect(1400, 418, 34, 6);
  P(ctx, '#fff2c8', 0, () => ctx.ellipse(1404, 424, 9, 4, 0, 0, TAU));
  ctx.restore();
}
