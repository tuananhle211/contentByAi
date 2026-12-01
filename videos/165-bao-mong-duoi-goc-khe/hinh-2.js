// Hình chương 3 "Ngôi mộ không tên" + chương 4 "Ngày lập thu" (s16–s29). Lời ở video.js, bộ hình chung ở chung.js.
// Khung dọc: vẽ trên thế giới ngang 1920×1080, doc() chiếu vào khung dọc (thấy ~900px bề ngang), máy quay bám ch()/lie();
// cảnh chỉ có đồ vật thì aim(). Hồi tưởng 1967–1968: cold(k) sau shade. Không ma, không máu, không em bé gặp nguy.
import { AMBER, COLD, shade, cold, quote, tag, chapter, oil, bowl } from '/channel/nhan-gian.js';
import { nha, NHA, buong, chan, mo, XOM } from '/channel/nhan-gian-ke.js';
import { gocDa, baiMo, gianNha, GIAN, boc, suong } from '/channel/nhan-gian-babi.js';
import { ngoXom } from '/channel/nhan-gian-magiau.js';
import {
  BO, ME, TOI, CHU, MUI, TAO, THANH, ONG_67, BANOI_67, MUI_67, THANH_67,
  ch, lie, after, black, zoom, aim, sanKhe, KHE, vachKhe, hopSat, vongBac, phieu, moNho, huong, tramXa, TX, demBom, cho,
} from './chung.js';

// ---------- hàm phụ (riêng chương 3–4) ----------
const TAU = Math.PI * 2, LINE = '#2c1f17';
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const R = (k, i) => k.rand(i);
// Đưa điểm thế giới (px, py) về (sx, sy) với độ phóng z; cam = đưa về giữa khung.
const place = (k, px, py, sx, sy, z, fn) => k.group({ x: sx, y: sy, s: z }, () => k.group({ x: -px, y: -py }, fn));
const cam = (k, px, py, z, fn) => place(k, px, py, 960, 540, z, fn);
const mp = (px, py, z, x, y) => [960 + (x - px) * z, 540 + (y - py) * z]; // điểm (x, y) sau cam(px, py, z)
// Vẽ phông mà máy quay không dò búp bê bên trong (ảnh cưới của gianNha, ảnh thờ của nha).
const nen = (k, fn) => { const pr = k._vprobe; k._vprobe = null; try { fn(); } finally { k._vprobe = pr; } };
const dimDay = (k, x = 960) => shade(k, 0.2, [{ x, y: 300, r: 1700 }], { vig: 0.45 });
const chieuMo = (k) => shade(k, 0.36, [{ x: 1350, y: 360, r: 1300, warm: 0.6 }], { vig: 0.5 });
// Nhân vật phụ không có trong chung.js: ông cụ đánh cờ với cụ Tảo, cháu gái bà Mùi.
const CU = { ...TAO, hair: 'short', top: '#5a5e6a', hat: 'coi', hatColor: '#8a8a6a' };
const CHAU = { ...XOM[0], hat: null };

// Tư thế tay (nhìn nghiêng, đơn vị búp bê, so với vai) + vị trí bàn tay gần để đặt đồ cầm.
const AR = { down: [[3, 13], [3, 25]], hold: [[4, 14], [-9, 22]], give: [[10, 8], [20, 10]], lamp: [[8, 10], [16, 16]] };
const HEAD = [[10, -18], [-9, -42]]; // nhìn thẳng: bàn tay phải đặt lên đỉnh đầu
const mixArm = (A, B, p) => A.map((pt, i) => pt.map((v, j) => v + (B[i][j] - v) * p));
const KD = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
function tay(x, y, h, pre, arm, o = {}) {
  const [b, r] = KD[pre.kind ?? 'man'], s = h / (b + r * 1.9 + 2), dir = o.flip ? -1 : 1;
  const cut = o.action === 'sit' ? b * 0.32 : o.action === 'kneel' ? b * 0.28 : 0;
  return [x + dir * (1 + arm[1][0]) * s, y + (-b + 6 + arm[1][1] + cut) * s];
}
// Bọc chăn em bé trong tay người bế nhìn nghiêng (cách đặt như tập 124/136).
function bocTay(k, x, y, h, o = {}) {
  const dir = o.flip ? -1 : 1, { ctx } = k;
  ctx.save(); ctx.translate(x + dir * 0.075 * h, y - 0.355 * h + (o.sit ? 0.17 * h : 0)); ctx.scale(dir, 1); boc(k, 0, 0, 0.0014 * h, { r: -0.25 }); ctx.restore();
}

// Chiếu cói trải dưới gốc đa; (x, y) = giữa mép trước.
function chieu(k, x, y, w = 420, h = 70) {
  const { ctx } = k;
  P(ctx, '#c8b07a', 2.5, () => { ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w / 2 - 50, y - h); ctx.lineTo(x - w / 2 + 50, y - h); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(120,90,40,0.4)'; ctx.lineWidth = 2;
  for (let i = 1; i < 12; i++) { const u = i / 12; ctx.beginPath(); ctx.moveTo(x - w / 2 + w * u, y); ctx.lineTo(x - w / 2 + 50 + (w - 100) * u, y - h); ctx.stroke(); }
  ctx.strokeStyle = '#8a3a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w / 2 + 10, y - 7); ctx.lineTo(x + w / 2 - 10, y - 7); ctx.stroke();
}
// Bàn cờ tướng đặt trên chiếu (nhìn chéo); (x, y) = giữa cạnh trước.
function banCo(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#8a6a3a', 3, () => ctx.rect(-112, 0, 224, 12));
  P(ctx, '#d0a868', 3, () => { ctx.moveTo(-112, 0); ctx.lineTo(112, 0); ctx.lineTo(92, -52); ctx.lineTo(-92, -52); ctx.closePath(); });
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 1.5;
  for (let i = 0; i <= 8; i++) { const u = i / 8; ctx.beginPath(); ctx.moveTo(-100 + 200 * u, -5); ctx.lineTo(-82 + 164 * u, -47); ctx.stroke(); }
  for (let j = 0; j <= 5; j++) { const v = j / 5, w = 100 - 18 * v; ctx.beginPath(); ctx.moveTo(-w, -5 - 42 * v); ctx.lineTo(w, -5 - 42 * v); ctx.stroke(); }
  for (let i = 0; i < 14; i++) { const u = R(k, i + 50), v = R(k, i + 51), px = (-88 + 176 * u) * (1 - 0.16 * v), py = -8 - 38 * v; P(ctx, '#ece0bc', 1.5, () => ctx.ellipse(px, py, 10, 6, 0, 0, TAU)); ctx.fillStyle = i % 2 ? '#a8342a' : '#2a2018'; ctx.beginPath(); ctx.arc(px, py - 1, 3.2, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Mộ ông nội (mới đắp hai tháng): đất nâu, bia gỗ tạm ghi tên.
function moOng(k, x, y, s = 1) {
  const { ctx } = k;
  P(ctx, '#8a6a48', 3, () => { ctx.moveTo(x - 150 * s, y); ctx.quadraticCurveTo(x, y - 110 * s, x + 150 * s, y); ctx.closePath(); });
  ctx.fillStyle = '#6a4e34'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(x + (R(k, i + 60) - 0.5) * 220 * s, y - 8 * s - R(k, i + 61) * 30 * s, 12 * s, 6 * s, 0, 0, TAU); ctx.fill(); }
  P(ctx, '#c8b890', 2.5, () => ctx.rect(x - 8 * s, y - 230 * s, 16 * s, 160 * s));
  P(ctx, '#e0d4b0', 2.5, () => ctx.rect(x - 64 * s, y - 264 * s, 128 * s, 96 * s));
  ctx.save(); ctx.fillStyle = '#2a1c14'; ctx.textAlign = 'center';
  ctx.font = `700 ${17 * s}px "Be Vietnam Pro"`; ctx.fillText('ĐỖ VĂN HIỂN', x, y - 226 * s);
  ctx.font = `600 ${15 * s}px "Be Vietnam Pro"`; ctx.fillText('1925 – 2003', x, y - 198 * s); ctx.restore();
}
// Nấm mộ nhỏ mới đắp (đêm năm 1967).
function namMoi(k, x, y, s = 1) {
  const { ctx } = k;
  P(ctx, '#6a4a32', 3, () => { ctx.moveTo(x - 110 * s, y); ctx.quadraticCurveTo(x, y - 76 * s, x + 110 * s, y); ctx.closePath(); });
  ctx.fillStyle = '#4e3624'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(x + (R(k, i + 70) - 0.5) * 160 * s, y - 8 * s - R(k, i + 71) * 26 * s, 10 * s, 5 * s, 0, 0, TAU); ctx.fill(); }
}
// Ngôi mộ nhỏ có quầng đất sẫm dưới chân (cho tách khỏi nền cỏ khi xem khung dọc).
function moNhoR(k, x, y, s = 1, o = {}) {
  const { ctx } = k;
  P(ctx, 'rgba(58,42,28,0.6)', 0, () => ctx.ellipse(x, y + 2 * s, 140 * s, 20 * s, 0, 0, TAU));
  moNho(k, x, y, s, o);
  ctx.save(); ctx.globalAlpha = 0.35; P(ctx, null, 3, () => { ctx.moveTo(x - 120 * s, y); ctx.quadraticCurveTo(x, y - 80 * s, x + 120 * s, y); }, '#2a1c12'); ctx.restore();
}
// Người nằm quay mặt vào vách (thấy gáy + búi tóc), chăn đắp; (x, y) = gối trên mặt giường.
function namQuay(k, x, y, s = 1, o = {}) {
  const { ctx } = k;
  P(ctx, '#e8e0cc', 2.5, () => ctx.roundRect(x - 70 * s, y - 26 * s, 140 * s, 30 * s, 12 * s));
  P(ctx, o.hair ?? '#241a12', 3, () => ctx.arc(x + 6 * s, y - 48 * s, 40 * s, 0, TAU));
  P(ctx, o.hair ?? '#241a12', 3, () => ctx.arc(x - 30 * s, y - 62 * s, 17 * s, 0, TAU));
  P(ctx, o.skin ?? '#dcb28e', 2.5, () => ctx.ellipse(x + 44 * s, y - 30 * s, 10 * s, 14 * s, 0.4, 0, TAU));
  chan(k, x + 40 * s, x + 520 * s, y + 14 * s, { color: o.color ?? '#6a5a6a' });
}
// Chỗ hố đã lấp ở gốc khế.
function lap(k, x, y) {
  const { ctx } = k;
  P(ctx, '#6a4a32', 2.5, () => ctx.ellipse(x, y, 125, 22, 0, 0, TAU));
  ctx.fillStyle = '#4e3624'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(x + (R(k, i + 80) - 0.5) * 190, y - 4 + (R(k, i + 81) - 0.5) * 18, 9, 5, 0, 0, TAU); ctx.fill(); }
}
// Nôi tre trên chân gỗ; (x, y) = chân nôi chạm sàn. o.boc (mặc định có bọc chăn).
function noi(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.lineCap = 'round';
  for (const dx of [-100, 100]) { ctx.lineWidth = 12; ctx.strokeStyle = LINE; ctx.beginPath(); ctx.moveTo(dx - 34, 0); ctx.lineTo(dx, -118); ctx.lineTo(dx + 34, 0); ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#6a4a32'; ctx.stroke(); }
  P(ctx, '#3a2a1a', 3, () => ctx.ellipse(0, -190, 140, 30, 0, 0, TAU));
  if (o.boc !== false) boc(k, 0, -198, 0.85, { r: -0.08 });
  P(ctx, '#b89a5a', 3.5, () => { ctx.moveTo(-140, -190); ctx.quadraticCurveTo(-130, -110, 0, -106); ctx.quadraticCurveTo(130, -110, 140, -190); ctx.quadraticCurveTo(0, -164, -140, -190); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(110,80,40,0.6)'; ctx.lineWidth = 2;
  for (let i = -5; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(i * 24, -174 + Math.abs(i) * 1.5); ctx.lineTo(i * 20, -112); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-132, -150); ctx.quadraticCurveTo(0, -128, 132, -150); ctx.stroke();
  ctx.restore();
}
// Sổ đỡ đẻ mở trên tay.
function soNho(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.2); ctx.scale(s, s);
  P(ctx, '#7a3a2a', 2.5, () => ctx.rect(-50, -34, 100, 60));
  P(ctx, '#e8e0c8', 2, () => { ctx.moveTo(-46, -30); ctx.lineTo(0, -24); ctx.lineTo(46, -30); ctx.lineTo(46, 20); ctx.lineTo(0, 24); ctx.lineTo(-46, 20); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(36,48,84,0.6)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-40, -16 + i * 9); ctx.lineTo(-6, -14 + i * 9); ctx.moveTo(6, -14 + i * 9); ctx.lineTo(40, -16 + i * 9); ctx.stroke(); }
  ctx.restore();
}
// Tờ giấy gấp cầm tay (tờ sổ đỡ đẻ).
function giayTay(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15); ctx.scale(s, s);
  P(ctx, '#e2d6b4', 2.5, () => ctx.rect(-36, -48, 72, 54));
  ctx.strokeStyle = 'rgba(36,48,84,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-28, -38 + i * 11); ctx.lineTo(24 - (i % 2) * 10, -38 + i * 11); ctx.stroke(); }
  ctx.restore();
}
// Cái kẹo giấy.
function keo(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const d of [-1, 1]) P(ctx, '#e8c84a', 2, () => { ctx.moveTo(d * 12, 0); ctx.lineTo(d * 26, -9); ctx.lineTo(d * 26, 9); ctx.closePath(); });
  P(ctx, '#d84a3a', 2, () => ctx.ellipse(0, 0, 15, 10, 0, 0, TAU));
  ctx.restore();
}
// Con dao nhỏ (mũi tại x, y), có nắm tay cầm cán.
function dao(k, x, y, s = 1, r = -0.5) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  P(ctx, '#c8ccd0', 2.5, () => { ctx.moveTo(0, 0); ctx.lineTo(84, -13); ctx.lineTo(90, 8); ctx.lineTo(12, 6); ctx.closePath(); });
  P(ctx, '#6a4a32', 3, () => ctx.roundRect(88, -12, 104, 26, 8));
  P(ctx, '#e8c09c', 3, () => ctx.ellipse(146, 3, 42, 32, 0, 0, TAU));
  for (let i = 0; i < 3; i++) P(ctx, '#e8c09c', 2.5, () => ctx.ellipse(122 + i * 22, 30, 11, 14, 0, 0, TAU));
  ctx.restore();
}
// Vòng sóng âm khẽ quanh (x, y) từ giây `start` (tiếng chuông leng keng), tắt sau ~3 giây.
function leng(k, x, y, start, s = 1) {
  const { ctx } = k, u0 = k.t - start; if (u0 < 0 || u0 > 3) return;
  const fade = Math.min(1, (3 - u0) / 1.2);
  ctx.save(); ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const u = (u0 * 0.9 + i / 3) % 1, r = (18 + u * 70) * s; ctx.strokeStyle = `rgba(226,232,245,${0.7 * (1 - u) * fade})`;
    ctx.beginPath(); ctx.arc(x, y, r, -0.4 * Math.PI, 0.4 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r, 0.6 * Math.PI, 1.4 * Math.PI); ctx.stroke();
  }
  ctx.restore();
}
// Giấy khai sinh của bố (năm 1967: Việt Nam Dân chủ Cộng hoà). Toàn khung, rộng 740. hi 0..1 tô dòng ngày sinh.
function khaiSinh(k, hi = 1) {
  const { ctx } = k; black(k, '#1a130d');
  ctx.save(); ctx.translate(960, 540); ctx.rotate(-0.02);
  P(ctx, '#e2d8bc', 3, () => ctx.rect(-370, -340, 740, 680));
  ctx.fillStyle = 'rgba(120,80,40,0.16)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse((R(k, i + 930) - 0.5) * 620, (R(k, i + 931) - 0.5) * 560, 70, 44, 0, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgba(90,60,40,0.5)'; ctx.lineWidth = 2; ctx.strokeRect(-344, -314, 688, 628);
  ctx.textAlign = 'center'; ctx.fillStyle = '#3a2c20';
  ctx.font = '700 24px "Be Vietnam Pro"'; ctx.fillText('VIỆT NAM DÂN CHỦ CỘNG HOÀ', 0, -268);
  ctx.font = '500 20px "Be Vietnam Pro"'; ctx.fillText('Độc lập – Tự do – Hạnh phúc', 0, -238);
  ctx.font = '800 50px "Be Vietnam Pro"'; ctx.fillText('GIẤY KHAI SINH', 0, -160);
  const rows = [['Họ và tên:', 'Đỗ Văn Hoà'], ['Sinh ngày:', '30 tháng 7 năm 1967'], ['Nơi sinh:', 'Trạm xá xã Vân Khê'], ['Họ tên cha:', 'Đỗ Văn Hiển']];
  rows.forEach(([a, b], i) => {
    const y = -66 + i * 84;
    if (i === 1 && hi > 0) { ctx.fillStyle = `rgba(232,180,80,${0.42 * hi})`; ctx.fillRect(-322, y - 42, 644, 58); }
    ctx.textAlign = 'left'; ctx.fillStyle = '#3a2c20'; ctx.font = '600 28px "Be Vietnam Pro"'; ctx.fillText(a, -312, y);
    ctx.fillStyle = 'rgba(36,48,84,0.95)'; ctx.font = 'italic 500 36px "Playfair Display"'; ctx.fillText(b, -118, y);
  });
  ctx.strokeStyle = 'rgba(176,48,40,0.7)'; ctx.lineWidth = 5; for (const r of [58, 42]) { ctx.beginPath(); ctx.arc(210, 255, r, 0, TAU); ctx.stroke(); }
  ctx.fillStyle = 'rgba(176,48,40,0.7)'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? 9 : 22; ctx.lineTo(210 + Math.cos(a) * rr, 255 + Math.sin(a) * rr); } ctx.closePath(); ctx.fill();
  ctx.restore();
}
// Bàn tay bố ngửa ra (cận), cổ tay áo từ góc dưới trái. (x, y) = gốc toạ độ bàn tay; lòng tay ở (x+10, y+150).
function tayNang(k, x, y, s = 1) {
  const { ctx } = k, sk = '#c8966e'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, BO.top, 4, () => { ctx.moveTo(-660, 340); ctx.quadraticCurveTo(-450, 190, -250, 130); ctx.lineTo(-215, 300); ctx.quadraticCurveTo(-420, 350, -600, 480); ctx.closePath(); });
  P(ctx, sk, 4, () => ctx.roundRect(-270, 120, 150, 170, 60));
  for (let i = 0; i < 4; i++) P(ctx, sk, 3.5, () => ctx.roundRect(110, 52 + i * 52, 250 - Math.abs(i - 1.2) * 34, 48, 24));
  P(ctx, sk, 4, () => ctx.ellipse(10, 156, 215, 128, 0, 0, TAU));
  ctx.save(); ctx.translate(-120, 70); ctx.rotate(-0.75); P(ctx, sk, 3.5, () => ctx.roundRect(-26, -170, 52, 180, 26)); ctx.restore();
  ctx.strokeStyle = 'rgba(90,50,30,0.4)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-140, 110); ctx.quadraticCurveTo(0, 170, 150, 120); ctx.moveTo(-120, 200); ctx.quadraticCurveTo(10, 230, 140, 190); ctx.stroke();
  ctx.restore();
}
// Đống gạch đổ + cánh tay áo blu trắng bới gạch (cận). Không máu, không người bị thương. Toàn khung.
function tayBoi(k) {
  const { ctx, W, H } = k, t = k.gt ?? 0;
  black(k, '#16110d');
  const g = ctx.createRadialGradient(1350, 180, 0, 1350, 180, 950); g.addColorStop(0, 'rgba(255,140,60,0.5)'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 70; i++) {
    const a = R(k, i + 100), b = R(k, i + 101), x = 480 + a * 960, y = 470 + b * 560 + Math.abs(a - 0.5) * 140;
    ctx.save(); ctx.translate(x, y); ctx.rotate((R(k, i + 102) - 0.5) * 1.6);
    P(ctx, ['#8a4a32', '#7a3e2a', '#9a5a3e', '#5e4e42'][i % 4], 3, () => ctx.rect(-58, -22, 116, 44));
    ctx.restore();
  }
  const lift = Math.sin(((t * 0.7) % 1) * Math.PI), hx = 930 + Math.sin(t * 1.3) * 26, hy = 600 - lift * 110, sk = '#c49a76';
  P(ctx, '#d8d4c8', 4, () => { ctx.moveTo(1560, 1250); ctx.quadraticCurveTo(1300, 860, hx + 110, hy + 60); ctx.lineTo(hx + 80, hy + 150); ctx.quadraticCurveTo(1240, 940, 1420, 1300); ctx.closePath(); });
  ctx.save(); ctx.translate(hx - 10, hy + 40); ctx.rotate(-0.25 + lift * 0.15); P(ctx, '#9a5a3e', 3, () => ctx.rect(-74, -26, 148, 52)); ctx.restore();
  P(ctx, sk, 3.5, () => ctx.ellipse(hx + 70, hy + 72, 66, 52, -0.6, 0, TAU));
  for (let i = 0; i < 4; i++) P(ctx, sk, 3, () => ctx.roundRect(hx - 40 + i * 26, hy - 10 + i * 8, 24, 66, 12));
  P(ctx, sk, 3, () => ctx.roundRect(hx + 40, hy + 80, 24, 62, 12));
  ctx.fillStyle = 'rgba(200,170,140,0.35)'; for (let i = 0; i < 24; i++) { const u = (t * 0.4 + R(k, i + 140)) % 1; ctx.beginPath(); ctx.arc(hx - 100 + R(k, i + 141) * 240, hy + 60 - u * 220, 3 + R(k, i + 142) * 4, 0, TAU); ctx.fill(); }
}
// Xe tải bộ đội mui bạt (nhìn nghiêng, đầu quay phải), đèn gầm che mờ. (x, y) = mặt đường dưới thùng xe.
function xeBoDoi(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createLinearGradient(270, -100, 760, -60); g.addColorStop(0, 'rgba(255,226,160,0.5)'); g.addColorStop(1, 'rgba(255,226,160,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(268, -110); ctx.lineTo(760, -190); ctx.lineTo(760, 10); ctx.lineTo(268, -86); ctx.closePath(); ctx.fill();
  P(ctx, '#4a5038', 4, () => { ctx.moveTo(-330, -70); ctx.lineTo(-330, -240); ctx.quadraticCurveTo(-322, -300, -250, -304); ctx.lineTo(30, -304); ctx.quadraticCurveTo(100, -300, 104, -240); ctx.lineTo(104, -70); ctx.closePath(); });
  ctx.strokeStyle = '#353a28'; ctx.lineWidth = 4; for (let i = 1; i < 5; i++) { const xx = -330 + i * 87; ctx.beginPath(); ctx.moveTo(xx, -300); ctx.lineTo(xx, -74); ctx.stroke(); }
  P(ctx, '#3e4632', 4, () => { ctx.moveTo(112, -70); ctx.lineTo(112, -230); ctx.lineTo(205, -230); ctx.lineTo(240, -150); ctx.lineTo(276, -138); ctx.lineTo(276, -70); ctx.closePath(); });
  P(ctx, '#1a2028', 3, () => { ctx.moveTo(130, -212); ctx.lineTo(196, -212); ctx.lineTo(224, -154); ctx.lineTo(130, -154); ctx.closePath(); });
  P(ctx, '#2a2a22', 3, () => ctx.rect(-345, -78, 630, 24));
  for (const wx of [-235, -125, 185]) { P(ctx, '#15150f', 3, () => ctx.arc(wx, -40, 46, 0, TAU)); P(ctx, '#55554a', 2, () => ctx.arc(wx, -40, 16, 0, TAU)); }
  P(ctx, '#ffe8b0', 2, () => ctx.ellipse(272, -98, 7, 11, 0, 0, TAU));
  ctx.fillStyle = '#b8362a'; ctx.fillRect(-346, -110, 8, 16);
  ctx.restore();
}
// Bóng máy bay nhỏ trên trời đêm.
function mayBay(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#07080c';
  ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, -4); ctx.lineTo(72, 0); ctx.lineTo(60, 4); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-26, -38); ctx.lineTo(-12, 0); ctx.lineTo(-26, 38); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-48, 0); ctx.lineTo(-64, -16); ctx.lineTo(-56, 0); ctx.lineTo(-64, 16); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// Lưỡi lửa cháy trên mái (không người); (x, y) = chân ngọn lửa.
function lua(k, x, y, s = 1) {
  const { ctx } = k, t = k.gt ?? 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 3; i++) {
    const h = (90 + Math.sin(t * 9 + i * 2 + x) * 18) * (1 - i * 0.25), w = 46 - i * 13;
    ctx.fillStyle = ['#ff8a2a', '#ffb347', '#ffe08a'][i]; ctx.beginPath(); ctx.moveTo(-w, 0); ctx.quadraticCurveTo(-w * 0.9, -h * 0.5, Math.sin(t * 6 + i + x) * 8, -h); ctx.quadraticCurveTo(w * 0.9, -h * 0.5, w, 0); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// Dãy nhà trọ sát đường tàu (bóng đen, mái sụt), đứng trước quầng lửa.
function dayNha(k, x, y) {
  const { ctx } = k;
  for (let i = 0; i < 4; i++) {
    const hx = x + i * 150, sag = [0, 50, 30, 0][i];
    P(ctx, '#15100c', 2, () => { ctx.moveTo(hx - 72, y); ctx.lineTo(hx - 72, y - 70); ctx.lineTo(hx - 10, y - 122 + sag); ctx.lineTo(hx + 72, y - 70 + sag * 0.6); ctx.lineTo(hx + 72, y); ctx.closePath(); }, '#0a0806');
  }
}

// ---------- phông ghép ----------
// Gian trong nhà bà Mùi (cuối làng): chiếu, bàn con + đèn dầu; ngày nhưng tối.
function nhaMui(k, fn, o = {}) {
  nen(k, () => gianNha(k, { chieu: true }));
  oil(k, GIAN.lamp.x, 680, 0.7);
  fn?.();
  shade(k, o.a ?? 0.5, [{ x: GIAN.lamp.x, y: 612, r: 620, warm: 1, flicker: 1 }, { x: 320, y: 420, r: 900 }], { vig: 0.55 });
}
// Cận mặt (như mat() tập 142); o.bg màu nền.
function matCan(k, p, o = {}) {
  black(k, o.bg ?? '#141019');
  zoom(k, 960, 430, 2.3, () => ch(k, 960, 860, o.h ?? 560, { ...p, view: 'front', arms: o.arms ?? 'chest', face: o.face ?? 'calm', tears: o.tears ?? 0, talk: o.talk ?? 0, look: o.look ?? 0, tilt: o.tilt ?? 0 }));
  shade(k, o.a ?? 0.45, [{ x: 960, y: 450, r: 740, warm: o.warm ?? 1 }], { vig: 0.6 });
}
// Trạm xá năm 1967: đêm (đèn dầu trên bàn) / ngày. Đã gồm shade + cold.
const TXL = { x: TX.lamp.x - 40, y: 555 };
function txDem(k, fn, o = {}) { tramXa(k, { night: true }); fn?.(); shade(k, o.a ?? 0.8, [{ ...TXL, r: o.r ?? 700, warm: 1, flicker: 1 }], { vig: 0.6 }); cold(k, o.cold ?? 0.85); }
function txNgay(k, fn, o = {}) {
  const z = o.z ?? 1, px = o.px ?? 960, py = o.py ?? 540;
  cam(k, px, py, z, () => { tramXa(k, { night: false, lamp: false }); fn?.(); });
  shade(k, 0.3, [{ x: 960 + (350 - px) * z, y: 400, r: 1400 }], { vig: 0.5 }); cold(k, o.cold ?? 0.85);
}
// Bàn thờ gian giữa năm 2003 (ảnh ông 1925 – 2003), hộp sắt bên trái bát hương.
const HOP = { x: 845, y: 560, s: 0.25 };
function banTho(k, o = {}) {
  nen(k, () => nha(k, { time: o.time ?? 'night', years: '1925 – 2003', incense: o.incense ?? false }));
  if (o.lamp !== false) oil(k, NHA.lamp.x, 556, 0.9);
  hopSat(k, HOP.x, HOP.y, HOP.s, { open: o.open ?? 0 });
  if (o.vong) vongBac(k, HOP.x - 6, HOP.y - 38, 17, { tarnish: 0.45 });
}
// Phần mộ họ Đỗ ngoài nghĩa địa (mộ bà nội, mộ ông mới đắp) + ngôi mộ nhỏ không bia bên cạnh.
const MO = { ba: 560, ong: 820, nho: 1130, y: 920 };
function moHoDo(k, o = {}) {
  mo(k, MO.ba, 905, 0.7, false);
  if (!o.past) moOng(k, MO.ong, MO.y, 0.85);
  if (o.ongHuong) huong(k, MO.ong, MO.y - 8, 3, o.ongBurn ?? 0.15, 0.7);
  moNhoR(k, MO.nho, MO.y + 10, 0.9, { huong: o.nhoHuong ?? 0, burn: o.nhoBurn ?? 0.1 });
}

// ===================== CHƯƠNG 3: NGÔI MỘ KHÔNG TÊN =====================
// s16 — gốc đa đầu làng: bố hỏi các cụ, cụ Tảo đánh cờ.
export const s16 = {
  sfx: [['click', ['a', 1.4], 0.3], ['wind', ['b', 0.3], 0.25], ['click', ['c', 1.2], 0.25]],
  draw(k) {
    const canh = (o = {}) => {
      gocDa(k, { time: 'day' });
      chieu(k, 1010, 950, 470, 80);
      ch(k, 890, 925, 290, { ...TAO, view: 'side', action: 'sit', arms: 'hold', face: o.tao ?? 'calm', talk: o.taoTalk ?? 0, look: o.taoLook ?? 0, tilt: o.taoTilt ?? 0 });
      ch(k, 1130, 925, 290, { ...CU, view: 'side', flip: true, action: 'sit', arms: 'hold', face: o.cu ?? 'calm', tilt: o.cuTilt ?? 0, vw: o.vwCu });
      banCo(k, 1010, 948, 0.8);
      ch(k, 1275, 955, 330, { ...BO, view: 'side', flip: true, arms: o.boArms ?? 'hold', face: o.bo ?? 'calm', talk: o.boTalk ?? 0, vw: o.vwBo });
    };
    if (k.t < k.cue('b')) {
      canh({ boTalk: 0.45 });
      dimDay(k);
      if (k.t < k.cue('a', 3)) chapter(k, 3, 'Ngôi Mộ Không Tên');
      return;
    }
    if (k.t < k.cue('c')) { // "Không ai biết": hai cụ lắc đầu, bố buồn
      const shake = Math.sin(k.t * 8) * 8 * (1 - k.at('b', 2.6, 'linear'));
      cam(k, 1080, 770, 1.35, () => canh({ cu: 'blank', cuTilt: shake, tao: 'blank', taoTilt: -shake * 0.6, bo: 'sad', boArms: 'down' }));
      dimDay(k);
      return;
    }
    cam(k, 905, 735, 1.9, () => canh({ taoTalk: after(k, 'q') ? 0.55 : 0, taoLook: 2, taoTilt: after(k, 'q') ? 0 : -5, vwCu: 0, vwBo: 0 }));
    dimDay(k);
    quote(k, 'Hỏi bà Mùi. Năm ấy bà Mùi đỡ đẻ ở trạm xá với ông mày.', 'q', { size: 56 });
  },
};

// s17 — nhà bà Mùi: cận vòng bạc (sờ chuông, đặt xuống nhanh), "Người chết rồi…".
export const s17 = {
  sfx: [['chime', ['b', 2.2], 0.3], ['click', ['b', 3.5], 0.35]],
  draw(k) {
    const { ctx } = k;
    if (k.t < k.cue('b')) {
      nhaMui(k, () => {
        ch(k, 900, 965, 320, { ...BO, view: 'side', action: 'sit', arms: 'hold', face: 'calm' });
        ch(k, 1170, 965, 290, { ...MUI, view: 'side', flip: true, action: 'sit', arms: 'hold', face: 'blank' });
      });
      return;
    }
    if (k.t < k.cue('c')) {
      black(k, '#1c140e');
      P(ctx, '#3e2c1e', 0, () => ctx.rect(-300, 640, 2520, 800));
      ctx.strokeStyle = 'rgba(20,12,8,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(-300, 680 + i * 46); ctx.lineTo(2220, 690 + i * 46 + (i % 2) * 8); ctx.stroke(); }
      const drop = k.cue('b', 3.5), down = k.t > drop, fall = k.at(drop, 0.28, 'in');
      const x = down ? 960 : k.lerp(660, 960, k.at('b', 1.2));
      const y = down ? k.lerp(470, 640, fall) : 470 + Math.sin(k.t * 2) * 4;
      const ring = down ? Math.max(0, 0.9 - (k.t - drop) * 0.45) : after(k, 'b', 2.2) ? 0.35 : 0;
      if (down) { ctx.save(); ctx.globalAlpha = 0.45 * fall; ctx.fillStyle = '#0a0604'; ctx.beginPath(); ctx.ellipse(960, 760, 220, 46, 0, 0, TAU); ctx.fill(); ctx.restore(); }
      vongBac(k, x, y, 190, { held: !down, ring, tarnish: 0.45 });
      aim(k, 960);
      shade(k, 0.45, [{ x: 1000, y: 430, r: 800, warm: 1, flicker: 1 }], { vig: 0.6 });
      return;
    }
    const Q = () => quote(k, 'Người chết rồi. Đào lên làm gì. Anh về đi.', 'q', { size: 58 });
    if (k.t < k.cue('d')) { matCan(k, MUI, { face: 'blank', talk: after(k, 'q') ? 0.5 : 0, bg: '#1c150f', look: 1 }); Q(); return; }
    nhaMui(k, () => { // bà quay đi, bố đứng dậy
      ch(k, 930, 965, 330, { ...BO, view: 'side', arms: 'hold', face: 'sad' });
      ch(k, 1180, 965, 290, { ...MUI, view: 'side', action: 'sit', arms: 'hold', face: 'blank' });
    });
    Q();
  },
};

// s18 — nghĩa địa buổi chiều: mộ ông, ngôi mộ nhỏ; {c} bà giáo sáng sớm thắp hương rồi đi (mờ, như lời kể).
export const s18 = {
  sfx: [['wind', ['a', 0.5], 0.3], ['wind', ['c', 0.4], 0.25]],
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const lit = after(k, 'a', 2.9), arm = lit ? AR.down : AR.give;
      cam(k, 880, 760, 1.2, () => {
        baiMo(k, { time: 'dusk', moon: false });
        moHoDo(k, { ongHuong: lit });
        ch(k, 600, 985, 270, { ...TOI, view: 'side', arms: 'down', face: 'calm' });
        ch(k, 705, 980, 330, { ...BO, view: 'side', arms: { r: arm }, face: 'calm' });
        if (!lit) { const [hx, hy] = tay(705, 980, 330, BO, arm); huong(k, hx, hy + 6, 3, 0, 0.5); }
      });
      chieuMo(k);
      return;
    }
    if (k.t < k.cue('c')) { // bố quỳ thắp ba nén cho ngôi mộ nhỏ
      const lit = after(k, 'b', 5.9), arm = lit ? AR.down : AR.give;
      cam(k, 1060, 800, 1.5, () => {
        baiMo(k, { time: 'dusk', moon: false });
        moHoDo(k, { ongHuong: true, nhoHuong: lit ? 3 : 0, nhoBurn: 0.02 });
        ch(k, 1000, 985, 330, { ...BO, view: 'side', action: 'kneel', arms: { r: arm }, face: 'calm' });
        if (!lit) { const [hx, hy] = tay(1000, 985, 330, BO, arm, { action: 'kneel' }); huong(k, hx, hy + 6, 3, 0, 0.5); }
        aim(k, MO.nho);
      });
      shade(k, 0.36, [{ x: 1300, y: 300, r: 1300, warm: 0.6 }], { vig: 0.5 });
      return;
    }
    const go = k.at(k.cue('c', 6.0), 3.6, 'linear');
    cam(k, 1000, 760, 1.2, () => {
      baiMo(k, { time: 'dawn', moon: false });
      moHoDo(k, { past: true, nhoHuong: 3, nhoBurn: 0.05 });
      ch(k, 975 - go * 400, 980, 320, { ...THANH, view: 'side', flip: go > 0, action: go > 0 ? 'walk' : 'stand', arms: go > 0 ? 'down' : 'chest', face: 'calm', alpha: 0.6 - go * 0.35 });
      suong(k, 0.7, 860, 320);
    });
    shade(k, 0.4, [{ x: 1000, y: 500, r: 1100 }], { vig: 0.55 });
    tag(k, 'SÁNG 14 THÁNG BẢY ÂM LỊCH', 'c');
  },
};

// s19 — hồi tưởng năm 2000 (sáng sớm, không cold): bà giáo bên mộ nhỏ, tôi chín tuổi.
export const s19 = {
  sfx: [['wind', ['a', 0.3], 0.25]],
  vx: 960,
  draw(k) {
    const sang = (fn) => cam(k, 1000, 770, 1.3, () => { baiMo(k, { time: 'dawn', moon: false }); mo(k, MO.ba, 905, 0.7, false); moNhoR(k, 1180, 930, 0.9, { huong: 3, burn: 0.3 }); fn(); suong(k, 0.4, 860, 260); });
    const light = () => shade(k, 0.28, [{ x: 1300, y: 300, r: 1300, warm: 0.5 }], { vig: 0.5 });
    if (k.t < k.cue('b')) {
      sang(() => {
        ch(k, 820, 985, 235, { ...TOI, view: 'side', arms: 'down', face: 'calm' });
        ch(k, 1030, 965, 290, { ...THANH, view: 'side', action: 'sit', arms: 'chest', face: 'calm' });
      });
      light();
      tag(k, 'NĂM 2000', 'a');
      return;
    }
    if (k.t < k.cue('c')) { // bà cho kẹo, hỏi tuổi bố
      const got = after(k, 'b', 1.4), reach = after(k, 'b', 0.6) && !after(k, 'b', 2.4);
      sang(() => {
        ch(k, 860, 985, 235, { ...TOI, view: 'side', arms: reach ? { r: AR.give } : 'down', face: 'calm', talk: after(k, 'b', 2.7) ? 0.5 : 0 });
        ch(k, 1030, 965, 290, { ...THANH, view: 'side', flip: true, action: 'sit', arms: got ? 'chest' : { r: AR.give }, face: 'calm', talk: after(k, 'q') && !after(k, 'b', 2.6) ? 0.45 : 0 });
        if (!got) { const [hx, hy] = tay(1030, 965, 290, THANH, AR.give, { flip: true, action: 'sit' }); keo(k, hx - 6, hy, 0.8); }
        else if (reach) { const [hx, hy] = tay(860, 985, 235, TOI, AR.give); keo(k, hx + 6, hy, 0.8); }
      });
      light();
      quote(k, 'Bố cháu năm nay bao nhiêu tuổi?', 'q', { size: 56 });
      return;
    }
    matCan(k, THANH, { face: 'sad', look: -1.5, talk: after(k, 'q2') ? 0.45 : 0, bg: '#2a2a2e', warm: 0.5, a: 0.35 });
    quote(k, 'Con bà mà còn, cũng bằng ngần ấy.', 'q2', { color: AMBER, size: 60 });
  },
};

// s20 — bố đứng lặng trước mộ nhỏ, đoán cái vòng; {c} về nhà, thắp hương bàn thờ, nhẹ nhõm.
export const s20 = {
  sfx: [['wind', ['a', 0.3], 0.25]],
  vx: (k) => (k.t < k.cue('c') ? 960 : 1060),
  draw(k) {
    const truoc = (o = {}) => {
      baiMo(k, { time: 'dusk', moon: false });
      moHoDo(k, { ongHuong: true, ongBurn: 0.5 });
      ch(k, 870, 990, 270, { ...TOI, view: 'side', arms: 'down', face: 'sad', vw: o.vwToi });
      const arm = o.vong ? AR.give : AR.down;
      ch(k, 995, 985, 330, { ...BO, view: 'side', arms: { r: arm }, face: o.face ?? 'blank', talk: o.talk ?? 0 });
      if (o.vong) { const [hx, hy] = tay(995, 985, 330, BO, arm); vongBac(k, hx + 8, hy - 2, 20, { tarnish: 0.45 }); }
    };
    if (k.t < k.cue('b')) { cam(k, 985, 760, 1.25, () => truoc()); chieuMo(k); return; }
    if (k.t < k.cue('c')) {
      cam(k, 995, 720, 1.7, () => truoc({ vong: true, face: 'sad', talk: after(k, 'q') ? 0.5 : 0, vwToi: 0 }));
      chieuMo(k);
      quote(k, 'Có khi cái vòng là của đứa bé nằm dưới này.', 'q', { size: 56, until: k.cue('b', 4.5) });
      quote(k, 'Ông không cứu được nó, nên ông giữ lại.', k.cue('b', 4.5), { size: 56 });
      return;
    }
    const arm = AR.give;
    banTho(k, { time: 'day', lamp: false, incense: true });
    ch(k, 1310, NHA.floor + 40, 320, { ...ME, view: 'side', flip: true, arms: 'hold', face: 'calm' });
    ch(k, 1180, NHA.floor + 50, 340, { ...BO, view: 'side', flip: true, arms: { r: arm }, face: 'calm' });
    const [hx, hy] = tay(1180, NHA.floor + 50, 340, BO, arm, { flip: true }); huong(k, hx, hy + 6, 3, 0.05, 0.5);
    shade(k, 0.3, [{ x: 600, y: 400, r: 1400 }], { vig: 0.5 });
  },
};

// s21 — đêm: hộp sắt trên bàn thờ, chuông kêu khẽ; tôi nằm trong màn mở mắt; sáng ra nắp hộp mở, "Chắc chuột."
export const s21 = {
  sfx: [['chime', ['b', 0.8], 0.3], ['heartbeat', ['b', 3.4], 0.3], ['creak', ['c', 0.3], 0.25]],
  draw(k) {
    if (k.t < k.cue('b', 3.1)) {
      const [lx, ly] = mp(930, 480, 1.6, NHA.lamp.x, 466);
      cam(k, 930, 480, 1.6, () => { banTho(k); leng(k, HOP.x, HOP.y - 26, k.cue('b', 0.8)); });
      aim(k, 960);
      shade(k, after(k, 'b') ? 0.84 : 0.78, [{ x: lx, y: ly, r: 760, warm: 1, flicker: 1 }], { vig: 0.6 });
      return;
    }
    if (k.t < k.cue('c')) {
      cam(k, 960, 700, 1.9, () => buong(k, { net: 1 }, () => { // tôi nằm im, mắt mở (mặt ló khỏi chăn)
        lie(k, 1500, 720, 300, { ...ME, face: 'sleep', vw: 0 });
        lie(k, 1080, 744, 260, { ...TOI, face: 'fear' });
        chan(k, 985, 1600, 766);
      }));
      const [fx, fy] = mp(960, 700, 1.9, 903, 744);
      shade(k, 0.8, [{ x: fx, y: fy, r: 560 }], { vig: 0.6 });
      return;
    }
    if (k.t < k.cue('c', 3.3)) { // sáng: nắp hộp mở, cái vòng vẫn trong hộp
      cam(k, 860, 505, 2.3 + 0.25 * k.at('c', 3.3, 'linear'), () => banTho(k, { time: 'day', lamp: false, open: 0.75, vong: true }));
      aim(k, 960);
      shade(k, 0.3, [{ x: 960, y: 400, r: 1200 }], { vig: 0.55 });
      return;
    }
    banTho(k, { time: 'day', lamp: false, open: 0.75, vong: true });
    ch(k, 1180, NHA.floor + 40, 320, { ...ME, view: 'side', flip: true, arms: 'hold', face: 'calm', talk: after(k, 'q') ? 0.5 : 0 });
    aim(k, HOP.x);
    shade(k, 0.3, [{ x: 600, y: 400, r: 1400 }], { vig: 0.5 });
    quote(k, 'Chắc chuột.', 'q', { size: 60 });
  },
};

// s22 — người làng xì xào ở ngõ; bố ngồi gốc khế lúc chạng vạng; câu hỏi người xem.
export const s22 = {
  sfx: [['wind', ['b', 0.2], 0.3], ['heartbeat', ['c', 0.4], 0.25]],
  vx: (k) => (k.t < k.cue('b') ? 905 : k.t < k.cue('c') || k.t >= k.cue('c', 4.2) ? 1030 : 960),
  draw(k) {
    if (k.t < k.cue('b')) {
      ngoXom(k, { time: 'day' });
      const turn = Math.floor(Math.max(0, k.t - 0.4) / 1.7) % 3;
      ch(k, 760, 960, 320, { ...XOM[0], view: 'side', arms: 'chest', face: 'smug', talk: turn === 0 ? 0.5 : 0 });
      ch(k, 905, 965, 300, { ...XOM[2], view: 'side', flip: true, arms: 'hold', face: 'calm', talk: turn === 1 ? 0.5 : 0 });
      ch(k, 1050, 960, 340, { ...XOM[1], view: 'side', flip: true, arms: turn === 2 ? 'point' : 'down', face: 'smug', talk: turn === 2 ? 0.5 : 0 });
      const di = k.at(k.cue('a', 7.0), 2.4, 'linear'); // chú Toàn đi ngang, không rẽ vào
      if (di > 0) ch(k, 1200 + di * 320, 975, 330, { ...CHU, view: 'side', action: 'walk', arms: 'down', face: 'blank', vw: 0, alpha: Math.min(1, di * 5) });
      dimDay(k);
      return;
    }
    const gocKhe = (dk) => cam(k, 1150, 760, 1.2, () => {
      sanKhe(k, { time: 'dusk', fallen: 0, dk });
      lap(k, KHE.x - 140, KHE.y + 8);
      ch(k, 990, 965, 320, { ...BO, view: 'side', action: 'sit', arms: 'hold', face: dk > 0.2 ? 'blank' : 'sad' });
      cho(k, 1440, 975, 0.55, { flip: true, dk: 0.15 + dk * 0.5 });
    });
    if (k.t < k.cue('c')) { gocKhe(0.15); shade(k, 0.5, [{ x: 1500, y: 380, r: 1200, warm: 1 }], { vig: 0.55 }); return; }
    const Q = () => quote(k, 'Tìm người tên An đến cùng, hay chôn cái vòng xuống?', 'c', { color: AMBER, size: 58 });
    if (k.t < k.cue('c', 4.2)) {
      black(k, '#1e140c');
      cam(k, 960, 600, 1 + 0.08 * k.at('c', 4.2, 'linear'), () => { tayNang(k, 960, 560, 1); vongBac(k, 960, 600, 175, { tarnish: 0.45, text: 'LƯƠNG AN', size: 34 }); });
      aim(k, 960);
      shade(k, 0.5, [{ x: 1250, y: 380, r: 1000, warm: 1 }], { vig: 0.6 });
      Q(); return;
    }
    gocKhe(0.3);
    const [dx, dy] = mp(1150, 760, 1.2, 700, 640);
    shade(k, 0.7, [{ x: dx, y: dy, r: 460, warm: 1, flicker: 1 }, { x: 1500, y: 300, r: 700 }], { vig: 0.6 });
    Q();
  },
};

// ===================== CHƯƠNG 4: NGÀY LẬP THU =====================
// s23 — tôi một mình khắc vạch; máy quay xuống vạch thấp nhất hàng của bố; "8-8-69" sáng lên.
export const s23 = {
  sfx: [['heartbeat', ['c', 2.5], 0.3], ['stinger', ['d', 0.2], 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) {
      sanKhe(k, { time: 'day', marks: true });
      ch(k, k.lerp(860, 1130, k.at('a', 3.8, 'linear')), 960, 270, { ...TOI, view: 'side', action: 'walk', arms: 'down', face: 'calm' });
      dimDay(k);
      tag(k, 'LẬP THU · 8/8/2003', 'a');
      if (k.t < k.cue('a', 3)) chapter(k, 4, 'Ngày Lập Thu');
      return;
    }
    if (k.t < k.cue('b', 4.6)) { // đứng sát thân cây, tự đặt gang tay lên đầu
      const up = k.at(k.cue('b', 2.3), 1.0, 'inOut');
      cam(k, KHE.x, 700, 1.35, () => {
        sanKhe(k, { time: 'day', marks: true });
        ch(k, KHE.x, 952, 270, { ...TOI, view: 'front', arms: { r: mixArm(AR.down, HEAD, up), l: AR.down }, face: 'calm' });
      });
      dimDay(k);
      tag(k, 'LẬP THU · 8/8/2003', 'a');
      return;
    }
    const u = k.at('c', 4.4, 'inOut'), nm = k.at(k.cue('b', 4.7), 1.5, 'linear');
    cam(k, k.lerp(1075, 770, u), k.lerp(625, 990, u), k.lerp(1.6, 1.9, u), () => {
      vachKhe(k, { newMark: nm, hi8: k.at('d', 1.2) });
      const ka = 1 - k.at(k.cue('b', 6.4), 0.6);
      if (ka > 0) { k.ctx.save(); k.ctx.globalAlpha *= ka; dao(k, 1032 + 80 * nm, 618 - 5 * nm, 0.9, -0.55); k.ctx.restore(); }
    });
    aim(k, 960);
    shade(k, 0.28, [{ x: 960, y: 520, r: 950 }], { vig: 0.55 });
  },
};

// s24 — bố so vạch "8-8-69" với tờ giấy 8/8/1967; giấy khai sinh 30/7; cột vạch năm nào cũng đo; bố cầm vòng đi.
export const s24 = {
  sfx: [['heartbeat', ['a', 5.6], 0.3], ['wind', ['c', 0.2], 0.25]],
  draw(k) {
    const { ctx } = k;
    if (k.t < k.cue('a', 5.4)) {
      sanKhe(k, { time: 'day', marks: true });
      const arm = AR.give;
      ch(k, 1100, 965, 340, { ...BO, view: 'side', arms: { r: arm }, face: 'blank' });
      const [hx, hy] = tay(1100, 965, 340, BO, arm); giayTay(k, hx + 8, hy - 4, 0.9);
      ch(k, 1400, 970, 270, { ...TOI, view: 'side', flip: true, arms: 'point', face: 'shock' });
      dimDay(k);
      return;
    }
    if (k.t < k.cue('b', 2.1)) { // ghép: vạch "8-8-69" (trên) và dòng "Ngày 8 tháng 8 năm 1967" (dưới)
      black(k, '#120d09');
      ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 2520, 832); ctx.clip();
      place(k, 775, 995, 960, 300, 1.6 + 0.12 * k.at(k.cue('a', 5.4), 4.4, 'linear'), () => vachKhe(k, { hi8: k.at(k.cue('a', 5.6), 1), newMark: 1 }));
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(-300, 548, 2520, 900); ctx.clip();
      place(k, 960, 340, 960, 740, 1 + 0.06 * k.at(k.cue('a', 5.4), 4.4, 'linear'), () => phieu(k, 5, { hi: after(k, 'a', 6.2) ? 0 : -1 }));
      ctx.restore();
      P(ctx, null, 4, () => { ctx.moveTo(-300, 540); ctx.lineTo(2220, 540); }, '#6a5440');
      aim(k, 960);
      shade(k, 0.25, [{ x: 960, y: 540, r: 1000 }], { vig: 0.55 });
      return;
    }
    if (k.t < k.cue('b', 5.1)) { cam(k, 960, 500, 1 + 0.07 * k.at(k.cue('b', 2.1), 3, 'linear'), () => khaiSinh(k, k.at(k.cue('b', 2.6), 0.8))); aim(k, 960); shade(k, 0.3, [{ x: 960, y: 540, r: 1000, warm: 0.5 }], { vig: 0.55 }); return; }
    if (k.t < k.cue('c')) { // cột vạch của bố: năm nào cũng đo vào 8/8
      const u = k.at(k.cue('b', 5.1), 4.6, 'inOut');
      cam(k, 760, k.lerp(960, 330, u), 1.3, () => vachKhe(k, { hi8: 1, newMark: 1 }));
      aim(k, 960);
      shade(k, 0.3, [{ x: 960, y: 540, r: 950 }], { vig: 0.55 });
      return;
    }
    ngoXom(k, { time: 'day' });
    const x = k.lerp(620, 1260, k.at('c', 4.4, 'linear')), arm = AR.give;
    ch(k, x, 975, 340, { ...BO, view: 'side', action: 'walk', arms: { r: arm }, face: 'blank' });
    const [hx, hy] = tay(x, 975, 340, BO, arm); vongBac(k, hx + 8, hy + 2, 20, { tarnish: 0.45 });
    dimDay(k);
  },
};

// s25 — nhà bà Mùi đóng cổng; hồi tưởng 1967 (cold): trạm xá, hai cái nôi; bà nội bế Hoà, cô Thanh bế An.
export const s25 = {
  sfx: [['creak', ['a', 3.0], 0.35], ['whoosh', ['b', 0], 0.25]],
  vx: (k) => (k.t < k.cue('b') ? 1035 : 960),
  draw(k) {
    if (k.t < k.cue('b')) {
      nhaMui(k, () => {
        const w = k.at(k.cue('a', 1.8), 3.0, 'linear'); // cháu gái ra đóng cổng
        if (w < 1) ch(k, k.lerp(1300, 1720, w), 935, 310, { ...CHAU, view: 'side', action: w > 0 ? 'walk' : 'stand', arms: 'down', face: 'calm', vw: 0 });
        ch(k, 900, 965, 320, { ...BO, view: 'side', action: 'sit', arms: 'hold', face: 'sad' });
        ch(k, 1170, 965, 290, { ...MUI, view: 'side', flip: true, action: 'sit', arms: 'hold', face: 'blank', talk: after(k, 'a', 2.1) && !after(k, 'a', 2.9) ? 0.35 : 0 });
      });
      return;
    }
    if (k.t < k.cue('c')) {
      txNgay(k, () => {
        noi(k, 650, 905, 0.72); noi(k, 850, 905, 0.72);
        ch(k, 1010, 905, 320, { ...MUI_67, view: 'side', flip: true, arms: 'hold', face: 'calm' });
        const arm = AR.give;
        ch(k, 1160, 905, 340, { ...ONG_67, view: 'side', flip: true, arms: { r: arm }, face: 'calm' });
        const [hx, hy] = tay(1160, 905, 340, ONG_67, arm, { flip: true }); soNho(k, hx - 8, hy, 0.8);
      }, { px: 880, py: 690, z: 1.15 });
      tag(k, 'MÙA HÈ 1967', 'b');
      return;
    }
    const BN = (x, o = {}) => { ch(k, x, 905, 330, { ...BANOI_67, view: 'side', arms: 'hold', face: 'calm', ...o }); bocTay(k, x, 905, 330); };
    const TH = (x, a, o = {}) => { k.ctx.save(); k.ctx.globalAlpha *= a; ch(k, x, 905, 330, { ...THANH_67, view: 'side', flip: true, arms: 'hold', face: 'calm', ...o }); bocTay(k, x, 905, 330, { flip: true }); k.ctx.restore(); };
    if (k.t < k.cue('c', 3.1)) { txNgay(k, () => BN(900), { px: 900, py: 700, z: 1.3 }); return; }
    if (k.t < k.cue('c', 8.4)) { txNgay(k, () => { BN(820); TH(1110, k.at(k.cue('c', 3.1), 0.9)); }); return; }
    txNgay(k, () => { BN(820, { vw: 0 }); TH(1110, 1); }, { px: 1110, py: 700, z: 1.7 });
  },
};

// s26 — hồi tưởng (cold): ông thức bên đèn dầu; chôn con trong đêm; bà nội nằm quay vào vách; đêm bom bắt đầu.
export const s26 = {
  sfx: [['owl', ['b', 0.4], 0.3], ['thunder', ['c', 2.2], 0.45]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const lost = after(k, 'a', 5.0);
      txDem(k, () => {
        noi(k, 850, 905, 0.72);
        ch(k, 1040, 905, 330, { ...ONG_67, view: 'side', flip: true, action: 'sit', arms: lost ? 'cover' : 'chest', face: lost ? 'cry' : 'sad', tears: lost ? 0.5 : 0, tilt: lost ? 8 : 4 });
      });
      return;
    }
    if (k.t < k.cue('b', 3.2)) { // ông cầm đèn ra góc nghĩa địa, nấm mộ nhỏ mới đắp
      const x = k.lerp(780, 1010, k.at('b', 3.2, 'linear')), arm = AR.lamp, [hx, hy] = tay(x, 975, 330, ONG_67, arm);
      cam(k, 1020, 800, 1.3, () => {
        baiMo(k, { time: 'night', moon: false });
        namMoi(k, 1230, 925, 0.85);
        ch(k, x, 975, 330, { ...ONG_67, view: 'side', action: 'walk', arms: { r: arm }, face: 'sad' });
        oil(k, hx + 4, hy + 16, 0.45);
        aim(k, 1230, 0.6);
      });
      const [lx, ly] = mp(1020, 800, 1.3, hx + 4, hy - 20), [mx, my] = mp(1020, 800, 1.3, 1230, 890);
      shade(k, 0.84, [{ x: lx, y: ly, r: 560, warm: 1, flicker: 1 }, { x: mx, y: my, r: 360 }], { vig: 0.6 });
      cold(k);
      return;
    }
    if (k.t < k.cue('c')) { // bà nội nằm quay mặt vào vách
      cam(k, 900, 700, 1.6, () => { buong(k, { net: 0.5 }, () => namQuay(k, 760, 748, 1, { hair: BANOI_67.hairColor, skin: BANOI_67.skin })); oil(k, 560, 905, 0.7); });
      aim(k, 960);
      const [lx, ly] = mp(900, 700, 1.6, 560, 835);
      shade(k, 0.82, [{ x: lx, y: ly, r: 700, warm: 1, flicker: 1 }, { x: 960, y: 600, r: 420 }], { vig: 0.6 });
      cold(k);
      return;
    }
    demBom(k, k.at('c', 2.4), { x: 1300 });
    for (let i = 0; i < 2; i++) mayBay(k, k.lerp(300 + i * 170, 1750 + i * 170, k.at('c', 3.4, 'linear')), 170 + i * 55, 0.8);
    aim(k, 1150);
    shade(k, 0.5, [{ x: 1300, y: 690, r: 900, warm: 1 }], { vig: 0.55 });
    cold(k, 0.5);
    k.flash(k.cue('c', 2.2), 0.7, '255,220,170');
    tag(k, 'ĐÊM 14 THÁNG BẢY ÂM LỊCH · 1967', 'c');
  },
};

// s27 — hồi tưởng (cold 0.5): cô Thanh gửi con; bom, ông chạy về phía lửa; cận tay bới gạch; xe bộ đội chở cô đi.
export const s27 = {
  sfx: [['thunder', ['a', 4.6], 0.45], ['wind', ['b', 0.3], 0.3], ['wind', ['c', 0.2], 0.3]],
  // máy quay: trao con (giữa hai người) → ông chạy vào khung, thấy quầng lửa → tay bới gạch → theo xe → ông bế con
  vx: (k) => (k.t < k.cue('a', 4.6) ? 1000 : k.t < k.cue('b') ? 1060 : k.t < k.cue('c') ? 960 : k.t < k.cue('c', 2.5) ? k.lerp(560, 1360, k.at('c', 2.5, 'linear')) : 1000),
  draw(k) {
    if (k.t < k.cue('a', 4.6)) {
      const g = k.at(k.cue('a', 2.6), 1.4, 'inOut');
      txDem(k, () => {
        ch(k, 880, 905, 320, { ...THANH_67, view: 'side', arms: g < 1 ? 'hold' : 'down', face: 'sad' });
        ch(k, 1120, 905, 340, { ...ONG_67, view: 'side', flip: true, arms: g > 0 ? 'hold' : 'down', face: 'calm' });
        const A = [880 + 0.075 * 320, 905 - 0.355 * 320], B = [1120 - 0.075 * 340, 905 - 0.355 * 340];
        boc(k, k.lerp(A[0], B[0], g), k.lerp(A[1], B[1], g) - Math.sin(g * Math.PI) * 20, k.lerp(0.45, 0.48, g));
      }, { cold: 0.5 });
      return;
    }
    if (k.t < k.cue('b')) {
      const x = k.lerp(700, 1040, k.at(k.cue('a', 4.8), 2.6, 'linear'));
      cam(k, 960, 740, 1.2, () => {
        demBom(k, 1, { x: 1250 });
        dayNha(k, 1080, 765);
        lua(k, 1100, 680, 0.8); lua(k, 1235, 650, 1.0); lua(k, 1385, 690, 0.75);
        ch(k, x, 975, 320, { ...ONG_67, view: 'side', action: 'walk', arms: 'down', face: 'fear', lean: 8 });
      });
      const [fx, fy] = mp(960, 740, 1.2, 1250, 690), [ox, oy] = mp(960, 740, 1.2, x, 820);
      shade(k, 0.35, [{ x: fx, y: fy, r: 1000, warm: 1 }, { x: ox, y: oy, r: 320 }], { vig: 0.55 });
      cold(k, 0.5);
      k.flash(k.cue('a', 4.6), 0.7, '255,220,170');
      return;
    }
    if (k.t < k.cue('c')) { tayBoi(k); aim(k, 960); shade(k, 0.45, [{ x: 1250, y: 300, r: 1000, warm: 1, flicker: 1 }], { vig: 0.6 }); cold(k, 0.5); return; }
    if (k.t < k.cue('c', 2.5)) {
      const x = k.lerp(560, 1360, k.at('c', 2.5, 'linear'));
      demBom(k, 0.3, { x: 250 });
      xeBoDoi(k, x, 985, 0.9);
      aim(k, x);
      shade(k, 0.72, [{ x: x + 520, y: 920, r: 380, warm: 0.6 }, { x: 250, y: 690, r: 700, warm: 1 }, { x, y: 820, r: 420 }], { vig: 0.6 });
      cold(k, 0.5);
      return;
    }
    txDem(k, () => { ch(k, 1000, 905, 340, { ...ONG_67, view: 'side', arms: 'hold', face: 'sad', tilt: 6 }); bocTay(k, 1000, 905, 340); }, { cold: 0.5 });
  },
};

// s28 — hồi tưởng (cold): ông đặt thằng bé vào tay bà nội; bát cháo; làng tưởng Hoà khỏi bệnh; cái nôi.
export const s28 = {
  sfx: [['wind', ['c', 0.3], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const g = k.at(k.cue('a', 1.8), 1.0, 'inOut');
      buong(k, { net: 0.3 }, () => ch(k, 980, 790, 300, { ...BANOI_67, view: 'side', action: 'sit', arms: g > 0.5 ? 'hold' : 'down', face: 'blank' }));
      oil(k, 760, 905, 0.75);
      ch(k, 1220, 960, 340, { ...ONG_67, view: 'side', flip: true, arms: g < 0.5 ? 'hold' : 'down', face: 'sad' });
      const A = [1220 - 0.075 * 340, 960 - 0.355 * 340], B = [980 + 0.075 * 300, 790 - 0.355 * 300 + 0.17 * 300];
      boc(k, k.lerp(A[0], B[0], g), k.lerp(A[1], B[1], g), 0.44);
      shade(k, 0.8, [{ x: 760, y: 830, r: 620, warm: 1, flicker: 1 }], { vig: 0.6 });
      cold(k);
      return;
    }
    if (k.t < k.cue('c')) {
      cam(k, 1090, 720, 1.4, () => {
        buong(k, { net: 0.3 }, () => { ch(k, 980, 790, 300, { ...BANOI_67, view: 'side', action: 'sit', arms: 'hold', face: 'cry', tears: k.at('q', 1.5) * 0.7 }); bocTay(k, 980, 790, 300, { sit: true }); });
        oil(k, 760, 905, 0.75);
        const arm = AR.give;
        ch(k, 1200, 960, 340, { ...ONG_67, view: 'side', flip: true, arms: { r: arm }, face: 'sad' });
        const [hx, hy] = tay(1200, 960, 340, ONG_67, arm, { flip: true }); bowl(k, hx - 6, hy + 24, 0.55, { full: true });
      });
      const [lx, ly] = mp(1090, 720, 1.4, 760, 830);
      shade(k, 0.78, [{ x: lx, y: ly, r: 700, warm: 1, flicker: 1 }, { x: 1000, y: 600, r: 500 }], { vig: 0.6 });
      cold(k);
      quote(k, 'Bà mày ôm nó vào lòng, mới ăn được bát cháo đầu tiên.', 'q', { size: 56 });
      return;
    }
    if (k.t < k.cue('c', 3.1)) { // làng chỉ biết thằng Hoà ốm rồi khỏi
      gocDa(k, { time: 'day' });
      ch(k, 1150, 905, 320, { ...XOM[0], view: 'side', arms: 'chest', face: 'happy', talk: 0.4 });
      ch(k, 1300, 905, 300, { ...XOM[2], view: 'side', flip: true, arms: 'hold', face: 'happy' });
      ch(k, 1440, 905, 340, { ...XOM[1], view: 'side', flip: true, arms: 'down', face: 'calm', talk: after(k, 'c', 1.5) ? 0.4 : 0 });
      dimDay(k); cold(k);
      return;
    }
    cam(k, 960, 800, 1.7 + 0.2 * k.at(k.cue('c', 3.1), 3.7, 'linear'), () => { buong(k, { net: 0 }); noi(k, 960, 960, 0.8); oil(k, 1120, 960, 0.75); });
    aim(k, 960);
    const [lx, ly] = mp(960, 800, 1.8, 1120, 885);
    shade(k, 0.8, [{ x: lx, y: ly, r: 650, warm: 1, flicker: 1 }], { vig: 0.6 });
    cold(k);
  },
};

// s29 — về 2003, nhà bà Mùi: bố ôm đầu, hỏi; bà Mùi: "Là thằng Hoà…"; giữ lại ngôi mộ nhỏ trong đêm.
export const s29 = {
  tail: 2.4,
  sfx: [['heartbeat', ['c', 0.3], 0.3], ['stinger', ['q2', 0.3], 0.35], ['wind', ['end', 0.4], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      nhaMui(k, () => {
        ch(k, 900, 965, 320, { ...BO, view: 'side', action: 'sit', arms: 'cover', face: 'sad', tilt: 6 });
        ch(k, 1170, 965, 290, { ...MUI, view: 'side', flip: true, action: 'sit', arms: 'hold', face: 'sad' });
      });
      return;
    }
    if (k.t < k.cue('c')) {
      matCan(k, BO, { arms: after(k, 'q') ? 'chest' : 'cover', face: 'shock', talk: after(k, 'q') ? 0.5 : 0, bg: '#1c150f' });
      quote(k, 'Thế ngôi mộ nhỏ ngoài nghĩa địa là ai?', 'q', { size: 58 });
      return;
    }
    const Q = () => quote(k, 'Là thằng Hoà. Đứa mà anh mang tên nó ba mươi sáu năm nay.', 'q2', { color: COLD, size: 58 });
    if (k.t < k.cue('end', 0.3)) { matCan(k, MUI, { face: 'sad', look: -1, talk: after(k, 'q2') ? 0.45 : 0, bg: '#1c150f' }); Q(); return; }
    cam(k, 1250, 860, 2.0, () => { baiMo(k, { time: 'night', moon: false }); moNhoR(k, 1250, 930, 1.1, {}); suong(k, 0.6, 880, 260); });
    aim(k, 960);
    shade(k, 0.7, [{ x: 960, y: 760, r: 620 }, { x: 1300, y: 150, r: 700 }], { vig: 0.6 });
    Q();
  },
};
