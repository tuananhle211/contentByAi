// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập thử 06 (23/11/2026): Bà chủ trọ keo nhất phố.
// Công thức như 154: hook nghịch lý → dựng "keo" (3 nhịp + biệt danh) → manh mối (sổ riêng) → lật bằng phong bì → lời bà ngược đời → câu chốt.
// Giọng: tôi (nam sinh viên, người kể) minh_quan · bà chủ trọ mi-pham. Lời bà tách câu ≤ 12 chữ (OmniVoice đọc vội câu dài).
// Sổ dữ kiện: dãy trọ 4 phòng · bà cắt cầu dao 11 giờ đêm · tiền điện 4 nghìn/số, nhà bên 2 nghìn · nợ 1 ngày, 6 giờ sáng gõ cửa
// · biệt danh "bà Bốn Nghìn" · gài: sổ riêng mỗi đứa một trang · ra trường: phong bì "tiền điện thừa" = chênh lệch 4 năm, 12 triệu.
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { grade, taiHien } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const HAND = 'Pangolin';
const BA = { body: 'oldW', skin: '#ddb898', eyes: '#2a1e18', hair: 'bun', hairColor: '#a8a29a', wrinkles: true, glasses: 'round', glassesColor: '#6a5a4a', layers: [{ type: 'blouse', color: '#7a3e4e' }], bottom: { type: 'slacks', color: '#24222a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 2.6 };
const TOI = { body: 'man', skin: '#e2bc98', eyes: '#2e2420', hair: 'messy', hairColor: '#1e1a1a', layers: [{ type: 'tee', color: '#e8e2d6' }, { type: 'hoodie', color: '#3a5a7a' }], bottom: { type: 'jeans', color: '#2f3d58' }, shoes: { type: 'sneakers', color: '#ece7dc' }, phase: 1.7 };
const SV1 = { body: 'woman', skin: '#f0cdb0', eyes: '#2a1e18', hair: 'pony', hairColor: '#2a1e18', layers: [{ type: 'tee', color: '#d89a3a' }], bottom: { type: 'jeans', color: '#34405a' }, shoes: { type: 'sneakers', color: '#e8e4dc' }, phase: 5.1 };
const SV2 = { body: 'man', skin: '#d8b08a', eyes: '#2a1e18', hair: 'short', hairColor: '#1a1616', layers: [{ type: 'shirt', color: '#4a7a5a' }], bottom: { type: 'slacks', color: '#2e3038' }, shoes: { type: 'sneakers', color: '#d8d0c0' }, phase: 3.3 };
const SV3 = { body: 'woman', skin: '#e8c4a4', eyes: '#2a1e18', hair: 'long', hairColor: '#1e1616', layers: [{ type: 'blouse', color: '#8a5a9a' }], bottom: { type: 'slacks', color: '#2a2a34' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 4.2 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(Array.isArray(cue) ? k.cue(cue[0], cue[1]) : cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// ---------- bối cảnh ----------
// Dãy trọ: hành lang, cửa sắt sơn xanh đánh số. mode: 'day' | 'night' (đèn tuýp sáng) | 'dark' (đã cắt cầu dao).
const CUA = [180, 700, 1220, 1740], BIEN = ['P.1', 'NHÀ CHỦ', 'P.2', 'P.3'];
function dayTro(k, mode = 'day') {
  const night = mode !== 'day', dark = mode === 'dark';
  cached(k, `tro156|${mode}|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = dark ? '#1e2230' : night ? '#4a4a52' : '#d9cfb4'; ctx.fillRect(-50, -50, 2020, 1000);
    ctx.fillStyle = dark ? 'rgba(0,0,0,0.15)' : 'rgba(90,70,40,0.08)'; for (let i = 0; i < 40; i++) ctx.fillRect(k.rand(i) * 1920, k.rand(i + 40) * 860, 30 + k.rand(i + 80) * 120, 20 + k.rand(i + 9) * 60);
    ctx.fillStyle = dark ? '#181a24' : night ? '#3a3a40' : '#9a9078'; ctx.fillRect(-50, 820, 2020, 130);
    for (const cx of CUA) {
      ctx.fillStyle = dark ? '#141c26' : night ? '#24384a' : '#3e6a8a'; ctx.fillRect(cx - 130, 330, 260, 620);
      ctx.strokeStyle = dark ? '#0e141c' : night ? '#1a2a38' : '#2e5272'; ctx.lineWidth = 8; ctx.strokeRect(cx - 130, 330, 260, 620);
      ctx.lineWidth = 5; for (let y = 400; y < 940; y += 70) { ctx.beginPath(); ctx.moveTo(cx - 120, y); ctx.lineTo(cx + 120, y); ctx.stroke(); }
      ctx.fillStyle = '#c8c0a8'; ctx.fillRect(cx + 90, 620, 18, 40);
      ctx.fillStyle = dark ? '#3a3a40' : '#e8e2d0'; ctx.fillRect(cx - 80, 262, 160, 50);
      if (night && !dark) { ctx.fillStyle = 'rgba(255,210,130,0.75)'; ctx.fillRect(cx - 124, 942, 248, 8); }
    }
    // dây phơi + áo
    ctx.strokeStyle = dark ? '#2a2a30' : '#5a5040'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-50, 250); ctx.quadraticCurveTo(960, 300, 1970, 250); ctx.stroke();
    for (const [x, c] of [[440, '#c86a4a'], [980, '#5a7aa8'], [1480, '#e8d8a0']]) { ctx.fillStyle = dark ? '#22242e' : c; ctx.beginPath(); ctx.moveTo(x - 50, 270); ctx.lineTo(x + 50, 270); ctx.lineTo(x + 70, 300); ctx.lineTo(x + 45, 310); ctx.lineTo(x + 42, 390); ctx.lineTo(x - 42, 390); ctx.lineTo(x - 45, 310); ctx.lineTo(x - 70, 300); ctx.closePath(); ctx.fill(); }
    // đèn tuýp
    for (const x of [440, 1480]) { ctx.fillStyle = '#d8d8d0'; ctx.fillRect(x - 90, 170, 180, 14); if (night && !dark) { ctx.fillStyle = '#fffbe8'; ctx.fillRect(x - 86, 172, 172, 10); const g = ctx.createRadialGradient(x, 180, 10, x, 400, 520); g.addColorStop(0, 'rgba(235,245,255,0.35)'); g.addColorStop(1, 'rgba(235,245,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - 600, 100, 1200, 900); } }
    ctx.fillStyle = dark ? '#14161e' : night ? '#2e2e34' : '#7a766e'; ctx.fillRect(-50, 950, 2020, 200);
    ctx.strokeStyle = dark ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.15)'; ctx.lineWidth = 2; for (let x = -40; x < 1960; x += 160) { ctx.beginPath(); ctx.moveTo(x, 950); ctx.lineTo(x - 40, 1080); ctx.stroke(); }
    if (dark) { const g = ctx.createRadialGradient(1500, 100, 50, 1500, 300, 1200); g.addColorStop(0, 'rgba(120,150,210,0.25)'); g.addColorStop(1, 'rgba(120,150,210,0)'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 1200); }
  });
  CUA.forEach((cx, i) => k.text(BIEN[i], cx, 288, { size: i === 1 ? 30 : 36, font: FONT.sans, weight: 800, color: dark ? '#6a6a70' : '#3a3a40' }));
}
// Cửa mở (khoảng tối) tại cửa thứ i.
function cuaMo(k, i, light = false) { const { ctx } = k, cx = CUA[i]; ctx.fillStyle = light ? '#5a4a3a' : '#121218'; ctx.fillRect(cx - 126, 334, 252, 612); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(cx - 126, 334, 20, 612); }
// Cầu dao: hộp xám, cần gạt (down 0..1 = gạt xuống).
function cauDao(k, x, y, s, down = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#8a8c90'; ctx.fillRect(-75, -100, 150, 200); ctx.fillStyle = '#6a6c70'; ctx.fillRect(-75, 90, 150, 10); ctx.strokeStyle = '#4a4c50'; ctx.lineWidth = 4; ctx.strokeRect(-75, -100, 150, 200);
  ctx.fillStyle = '#2a2a2e'; ctx.fillRect(-40, -60, 80, 120);
  ctx.fillStyle = '#d8d0b8'; ctx.fillRect(-30, -12, 60, 24);
  const a = -0.9 + down * 1.8; ctx.save(); ctx.rotate(a); ctx.fillStyle = '#b8b8bc'; ctx.fillRect(-6, -62, 12, 62); ctx.fillStyle = '#c8302a'; ctx.beginPath(); ctx.roundRect(-18, -80, 36, 26, 8); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#e8c030'; ctx.beginPath(); ctx.moveTo(0, -94); ctx.lineTo(14, -70); ctx.lineTo(-14, -70); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// Đồng hồ treo tường.
function dongHo(k, x, y, r, h, m, dim = false) {
  const { ctx } = k; ctx.fillStyle = dim ? '#8a8a90' : '#f2eee2'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#2a2420'; ctx.lineWidth = r * 0.12; ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.fillStyle = '#2a2420'; ctx.fillRect(x + Math.sin(a) * r * 0.78 - 2, y - Math.cos(a) * r * 0.78 - 2, 4, 4); }
  ctx.lineCap = 'round'; const ah = ((h % 12) + m / 60) / 12 * Math.PI * 2, am = m / 60 * Math.PI * 2;
  ctx.lineWidth = r * 0.1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ah) * r * 0.5, y - Math.cos(ah) * r * 0.5); ctx.stroke();
  ctx.lineWidth = r * 0.06; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(am) * r * 0.75, y - Math.cos(am) * r * 0.75); ctx.stroke();
}
// Phòng bà: tường ấm, lịch treo, ảnh, quạt.
function phongBa(k) {
  cached(k, `pb156|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#6a5440'; ctx.fillRect(-50, -50, 2020, 1000);
    ctx.fillStyle = 'rgba(255,230,190,0.05)'; for (let x = 0; x < 1920; x += 40) ctx.fillRect(x, 0, 2, 940);
    ctx.fillStyle = '#e8e2d0'; ctx.fillRect(560, 230, 200, 280); ctx.fillStyle = '#c8302a'; ctx.fillRect(560, 230, 200, 60); ctx.fillStyle = '#c8302a'; ctx.font = '800 120px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('15', 660, 440);
    ctx.fillStyle = '#3a2a1e'; ctx.fillRect(1200, 210, 220, 170); ctx.fillStyle = '#8a8a7a'; ctx.fillRect(1214, 224, 192, 142);
    ctx.fillStyle = '#2a201a'; ctx.fillRect(-50, 940, 2020, 200);
  });
}
// Bàn (mặt trước che chân người ngồi) + đèn bàn.
function ban(k, x, yTop, w, yF, lamp = true) {
  const { ctx } = k;
  ctx.fillStyle = '#7a5434'; ctx.fillRect(x - w / 2, yTop, w, 22); ctx.fillStyle = '#5a3c24'; ctx.fillRect(x - w / 2 + 12, yTop + 22, w - 24, yF - yTop - 22);
  if (lamp) {
    const lx = x + w / 2 - 90;
    ctx.fillStyle = '#2a4a3a'; ctx.fillRect(lx - 30, yTop - 12, 60, 12); ctx.strokeStyle = '#2a4a3a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(lx, yTop - 12); ctx.lineTo(lx - 30, yTop - 150); ctx.lineTo(lx - 110, yTop - 170); ctx.stroke();
    ctx.fillStyle = '#2a5a44'; ctx.beginPath(); ctx.moveTo(lx - 150, yTop - 140); ctx.lineTo(lx - 70, yTop - 200); ctx.lineTo(lx - 50, yTop - 160); ctx.closePath(); ctx.fill();
    const g = ctx.createRadialGradient(lx - 120, yTop, 10, lx - 120, yTop, 420); g.addColorStop(0, 'rgba(255,220,150,0.4)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.fillRect(x - w, yTop - 500, w * 2, 700);
  }
}
function ghe(k, x, yF, h, dir) { const { ctx } = k, sy = yF - h * 0.2, w = h * 0.3; ctx.fillStyle = '#8a5a34'; ctx.fillRect(x - w / 2, sy, w, 16); ctx.fillStyle = '#6a4226'; ctx.fillRect(x - w / 2 + 6, sy + 16, 12, yF - sy - 16); ctx.fillRect(x + w / 2 - 18, sy + 16, 12, yF - sy - 16); const bx = x - dir * w * 0.45; ctx.fillRect(bx - 7, sy - h * 0.3, 14, h * 0.3 + (yF - sy)); ctx.fillStyle = '#8a5a34'; ctx.fillRect(bx - 10, sy - h * 0.3, 20, 40); }
// Phòng trọ mới ở thành phố: tường trắng trống, cửa sổ nhà cao tầng.
function phongMoi(k) {
  cached(k, `pm156|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#d8d4cc'; ctx.fillRect(-50, -50, 2020, 1000);
    ctx.fillStyle = '#a8c4d8'; ctx.fillRect(1160, 240, 300, 360); for (let i = 0; i < 5; i++) { ctx.fillStyle = ['#8a96a8', '#9aa4b4', '#7a8698'][i % 3]; ctx.fillRect(1170 + i * 60, 360 + (i % 2) * 60, 50, 240); }
    ctx.strokeStyle = '#f0ece4'; ctx.lineWidth = 14; ctx.strokeRect(1160, 240, 300, 360); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(1310, 240); ctx.lineTo(1310, 600); ctx.stroke();
    ctx.fillStyle = '#a89a86'; ctx.fillRect(-50, 940, 2020, 200);
    ctx.fillStyle = '#e8e2d6'; ctx.fillRect(460, 880, 380, 70); ctx.fillStyle = '#c8c0b0'; ctx.fillRect(460, 930, 380, 20);
  });
}
// ---------- đạo cụ ----------
function sao(ctx, x, y, r, fill) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); if (fill) { ctx.fillStyle = '#f2b430'; ctx.fill(); } else { ctx.strokeStyle = '#b8b8b8'; ctx.lineWidth = 3; ctx.stroke(); } }
// Điện thoại: trang đánh giá nhà trọ 1 sao.
function dienThoai(k, x, y, s, p = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.05); ctx.scale(s, s); ctx.globalAlpha *= p;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; ctx.fillStyle = '#1a1a1e'; ctx.beginPath(); ctx.roundRect(-200, -380, 400, 760, 46); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#f6f6f4'; ctx.beginPath(); ctx.roundRect(-180, -350, 360, 700, 30); ctx.fill();
  ctx.fillStyle = '#2a6ab0'; ctx.fillRect(-180, -320, 360, 70);
  k.text('Đánh giá nhà trọ', 0, -285, { size: 28, font: FONT.sans, weight: 800, color: '#fff' });
  k.text('1,0', -70, -180, { size: 76, font: FONT.sans, weight: 800, color: '#1a1a1a' });
  for (let i = 0; i < 5; i++) sao(ctx, 30 + i * 34, -180, 15, i === 0);
  const rv = [['Keo nhất phố!', 'Cắt điện lúc 11 giờ đêm.'], ['Tiền điện đắt gấp đôi.', 'Không bao giờ quay lại.'], ['Sáng nào cũng gõ cửa', 'đòi tiền phòng.']];
  rv.forEach(([a, b], i) => { const yy = -80 + i * 140; ctx.fillStyle = '#e8e8e6'; ctx.fillRect(-160, yy - 40, 320, 1); for (let j = 0; j < 5; j++) sao(ctx, -140 + j * 24, yy - 12, 10, j === 0); k.text(a, -160, yy + 22, { size: 26, font: FONT.sans, weight: 800, color: '#2a2a2a', align: 'left' }); k.text(b, -160, yy + 56, { size: 22, font: FONT.sans, weight: 500, color: '#5a5a5a', align: 'left' }); });
  ctx.restore();
}
// Giấy báo tiền điện dán tường.
function giayBao(k, x, y, s, p = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(0.03); ctx.scale(s, s); ctx.globalAlpha *= p;
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 16; ctx.fillStyle = '#f4efe0'; ctx.fillRect(-240, -230, 480, 460); ctx.shadowColor = 'transparent';
  ctx.fillStyle = 'rgba(230,220,170,0.7)'; ctx.fillRect(-60, -246, 120, 34);
  k.text('THÔNG BÁO', 0, -160, { size: 44, font: FONT.sans, weight: 800, color: '#1a1a1a' });
  k.text('Tiền điện:', 0, -70, { size: 46, font: HAND, weight: 400, color: '#2a3a8a' });
  k.text('4.000đ / 1 số', 0, 10, { size: 70, font: HAND, weight: 400, color: '#c8302a' });
  k.text('Nộp trước ngày 5.', 0, 100, { size: 36, font: HAND, weight: 400, color: '#2a3a8a' });
  k.text('Cầu dao cắt lúc 23 giờ.', 0, 160, { size: 34, font: HAND, weight: 400, color: '#2a3a8a' });
  ctx.restore();
}
// Sổ ghi tiền điện: mở hai trang, mỗi đứa một trang.
function soGhi(k, x, y, s, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.03); ctx.scale(s, s); ctx.globalAlpha *= o.p ?? 1;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = '#5a2a22'; ctx.fillRect(-430, -300, 860, 600); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#efe6cc'; ctx.fillRect(-410, -284, 400, 568); ctx.fillRect(10, -284, 400, 568);
  ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(-14, -284, 28, 568);
  ctx.strokeStyle = 'rgba(90,120,170,0.35)'; ctx.lineWidth = 2; for (let yy = -190; yy < 270; yy += 44) { ctx.beginPath(); ctx.moveTo(-400, yy); ctx.lineTo(-20, yy); ctx.moveTo(20, yy); ctx.lineTo(400, yy); ctx.stroke(); }
  const pg = o.pages ?? ['Phòng 1', 'Phòng 2'];
  pg.forEach((t, i) => { const px = i ? 210 : -210; k.text(t, px, -230, { size: 44, font: HAND, weight: 400, color: '#8a2a22' }); });
  const rows = [['T9', '120 số', '+240.000'], ['T10', '135 số', '+270.000'], ['T11', '118 số', '+236.000'], ['T12', '142 số', '+284.000'], ['T1', '126 số', '+252.000'], ['T2', '110 số', '+220.000'], ['T3', '131 số', '+262.000'], ['T4', '125 số', '+250.000'], ['T5', '138 số', '+276.000'], ['T6', '150 số', '+300.000']];
  for (const [i, px] of [[0, -390], [1, 30]]) rows.forEach((r, j) => { if (j > 9) return; const yy = -190 + j * 44 - 14 + (i ? 0 : 0); k.text(r[0], px, yy, { size: 28, font: HAND, weight: 400, color: '#2a3a8a', align: 'left' }); k.text(r[1], px + 80, yy, { size: 28, font: HAND, weight: 400, color: '#2a3a8a', align: 'left' }); k.text(r[2], px + 360, yy, { size: 28, font: HAND, weight: 400, color: '#2a6a3a', align: 'right' }); });
  if (o.total) { ctx.fillStyle = 'rgba(255,230,120,0.6)'; ctx.fillRect(40, 236, 360, 52); k.text('Cộng: 12.000.000đ', 220, 262, { size: 40, font: HAND, weight: 400, color: '#c8302a' }); }
  ctx.restore();
}
// Phong bì "tiền điện thừa".
function phongBi(k, x, y, s, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.04); ctx.scale(s, s); ctx.globalAlpha *= o.p ?? 1;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = '#c8a06a'; ctx.fillRect(-300, -180, 600, 360); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#b8905a'; ctx.beginPath(); ctx.moveTo(-300, -180); ctx.lineTo(0, -20); ctx.lineTo(300, -180); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(80,50,20,0.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-300, 180); ctx.lineTo(-40, 10); ctx.moveTo(300, 180); ctx.lineTo(40, 10); ctx.stroke();
  if (o.text !== false) { k.text('Tiền điện thừa', 0, 70, { size: 66, font: HAND, weight: 400, color: '#1e2a6a' }); k.text('Phòng 2 · 4 năm', 0, 135, { size: 34, font: HAND, weight: 400, color: '#1e2a6a' }); }
  ctx.restore();
}
// Tiền polymer xoè quạt.
function tien(k, x, y, s, p = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= p;
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.rotate(-0.5 + i * 0.16); ctx.translate(0, -120); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 10; ctx.fillStyle = i % 2 ? '#4a9aa8' : '#5aa8b4'; ctx.fillRect(-150, -70, 300, 140); ctx.shadowColor = 'transparent'; ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.arc(80, 0, 44, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#2a5a6a'; ctx.font = '800 34px "Be Vietnam Pro"'; ctx.textAlign = 'left'; ctx.fillText('500000', -136, -30); ctx.restore(); }
  ctx.restore();
}
// Vali.
function vali(k, x, y, s = 1, c = '#3a4a6a') { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-80, -220, 160, 220, 16); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; for (const xx of [-40, 0, 40]) { ctx.beginPath(); ctx.moveTo(xx, -210); ctx.lineTo(xx, -10); ctx.stroke(); } ctx.strokeStyle = '#8a8a90'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-30, -220); ctx.lineTo(-30, -280); ctx.lineTo(30, -280); ctx.lineTo(30, -220); ctx.stroke(); ctx.fillStyle = '#1a1a1e'; ctx.beginPath(); ctx.arc(-60, 4, 10, 0, Math.PI * 2); ctx.arc(60, 4, 10, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }

// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.35)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, blush: o.blush, light: o.light ?? L.lamp }); if (o.after) o.after(k); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
// Bà ở cầu dao, hành lang đêm. down 0..1.
function baCauDao(k, down, face = 'blank', o = {}) {
  dayTro(k, down > 0.5 ? 'dark' : 'night');
  dongHo(k, 1010, 410, 52, 11, 0, down > 0.5);
  cauDao(k, 1000, 620, 1, down);
  nguoi(k, 830, 1000, 600, { ...BA, turn: 0.55, pose: { l: 'down', r: 'present' }, face, talk: o.talk ?? 0, light: down > 0.5 ? L.night : L.day });
}
// Bà ngồi ghi sổ.
function baGhiSo(k) {
  phongBa(k); ghe(k, 900, 1060, 820, 1);
  nguoi(k, 900, 1060, 820, { ...BA, sit: true, turn: 0.2, pose: 'write', face: 'calm', lookY: 0.8, light: L.lamp });
  ban(k, 960, 1060 - 260, 900, 1060);
  const { ctx } = k; ctx.save(); ctx.translate(900, 790); ctx.scale(1, 0.3); ctx.fillStyle = '#efe6cc'; ctx.fillRect(-150, -100, 300, 200); ctx.fillStyle = '#5a2a22'; ctx.fillRect(-4, -100, 8, 200); ctx.restore();
}

export default {
  meta: {
    title: 'Bà chủ trọ keo nhất phố #shorts',
    description: 'Mười một giờ đêm, bà cắt cầu dao cả dãy. Tiền điện bốn nghìn một số, đắt gấp đôi nhà bên. Bọn tôi gọi bà là bà Bốn Nghìn. Cho đến ngày ra trường, bà đưa tôi một phong bì.\n\nTruyện hư cấu.',
    tags: ['bà chủ trọ', 'nhà trọ sinh viên', 'sinh viên', 'chuyện cảm động', 'tiền điện', 'chuyện đời', 'shorts', 'chuyện nhà bên'],
    hashtags: ['nhatro', 'sinhvien', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    voices: { ba: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { dayTro(k, 'night'); dongHo(k, 1010, 410, 52, 11, 0); cauDao(k, 1020, 640, 1, 0.3); nguoi(k, 820, 1000, 640, { ...BA, turn: 0.4, pose: 'point', face: 'angry', light: L.day }); })(k);
    grade(k, 'night', [{ x: 960, y: 500, r: 520 }], { vig: 0.45 });
    vl(k, 'BÀ CHỦ TRỌ', 290, 0, { size: 104 }); vl(k, 'KEO NHẤT PHỐ', 410, 0, { size: 104, color: PAL.amber });
  },
  scenes: [
    { // hook nghịch lý: 1 sao → cả dãy khóc
      say: '{a}Bà chủ trọ của tôi bị sinh viên chấm một sao, vì là người keo nhất phố. {b}Vậy mà ngày ra trường, cả dãy trọ đứng khóc trước cửa nhà bà.',
      sfx: [['pop', 'a', 0.3], ['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'a', 2.6)) { den(k, '#1a1c24'); dienThoai(k, 540, 900, 1.3, k.at('a', 0.4)); grade(k, 'night', [{ x: 540, y: 860, r: 600, color: 'rgba(200,220,255,0.25)' }], { vig: 0.5 }); vl(k, 'MỘT SAO', 330, 'a', { size: 100 }); return; }
        if (!after(k, 'b')) { V((k) => { dayTro(k); cuaMo(k, 1, true); nguoi(k, 700, 1000, 600, { ...BA, turn: 0.4, pose: 'cross', face: 'angry', light: L.day }); nguoi(k, 1180, 1000, 640, { ...SV2, turn: -0.4, walk: k.t * 3, pose: 'stand', face: 'nervous', look: -0.6, light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'KEO NHẤT PHỐ', 330, ['a', 2.6], { size: 90, color: PAL.amber }); return; }
        V((k) => { dayTro(k); cuaMo(k, 1, true); nguoi(k, 700, 1000, 580, { ...BA, turn: 0.45, pose: 'stand', face: 'sad', light: L.day }); vali(k, 1400, 1010, 0.9); nguoi(k, 1290, 1020, 620, { ...SV3, turn: -0.5, pose: 'cover', face: 'cry', tears: 0.8, light: L.day }); nguoi(k, 1110, 1010, 650, { ...SV2, turn: -0.5, pose: 'stand', face: 'sad', tears: 0.6, light: L.day }); nguoi(k, 940, 1000, 620, { ...SV1, turn: -0.4, pose: 'hold', face: 'cry', tears: 0.9, light: L.day }); })(k);
        grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'CẢ DÃY TRỌ KHÓC', 330, 'b', { size: 84 });
      },
    },
    { // dựng "keo": cầu dao 11 giờ · 4 nghìn một số · 6 giờ sáng gõ cửa · bà Bốn Nghìn
      say: '{a}Mười một giờ đêm, bà cắt cầu dao cả dãy. {b}Tiền điện bà thu bốn nghìn một số, đắt gấp đôi nhà bên. {c}Nợ tiền phòng một ngày, sáu giờ sáng bà đã đứng gõ cửa. {d}Bọn tôi gọi bà là bà Bốn Nghìn.',
      sfx: [['click', ['a', 1.4], 0.5], ['snap', 'b', 0.3], ['bonk', ['c', 1.6], 0.3], ['snap', 'd', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { const dn = k.at(k.cue('a', 1.3), 0.25); V((k) => baCauDao(k, dn))(k); grade(k, 'night', dn > 0.5 ? [] : [{ x: 960, y: 400, r: 500, color: 'rgba(230,240,255,0.2)' }], { vig: 0.5 }); vl(k, '11 GIỜ ĐÊM', 330, 'a', { size: 96 }); return; }
        if (!after(k, 'c')) { den(k, '#3a3a40'); giayBao(k, 540, 860, 1.3, k.at('b', 0.4)); grade(k, 'mist', [{ x: 540, y: 860, r: 600 }], { vig: 0.5 }); vl(k, 'GẤP ĐÔI NHÀ BÊN', 330, 'b', { size: 84, color: PAL.amber }); return; }
        if (!after(k, 'd')) { V((k) => { dayTro(k); cuaMo(k, 2); nguoi(k, 1230, 1000, 640, { ...TOI, turn: -0.4, pose: 'stand', face: 'sleep', tilt: -6, light: L.day }); nguoi(k, 900, 1000, 580, { ...BA, turn: 0.5, pose: after(k, 'c', 1.9) ? 'point' : { l: 'down', r: 'raise' }, face: 'angry', talk: after(k, 'c', 1.9) ? 0.6 : 0, light: L.day }); }, 1040)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, '6 GIỜ SÁNG', 330, 'c', { size: 96 }); return; }
        V((k) => { dayTro(k, 'night'); nguoi(k, 760, 1000, 620, { ...SV2, turn: 0.4, pose: 'cover', face: 'grin', light: L.day }); nguoi(k, 1000, 1000, 640, { ...TOI, turn: 0.1, pose: 'hips', face: 'smirk', talk: 0.6, light: L.day }); nguoi(k, 1230, 1000, 600, { ...SV1, turn: -0.4, pose: 'cover', face: 'happy', light: L.day }); })(k);
        grade(k, 'warm', [], { vig: 0.5 }); vl(k, '"BÀ BỐN NGHÌN"', 330, 'd', { size: 92, color: PAL.amber });
      },
    },
    { // gài: sổ riêng mỗi đứa một trang
      say: '{a}Chỉ có một điều lạ: bà ghi tiền điện vào một quyển sổ riêng, mỗi đứa một trang.',
      sfx: [['heartbeat', 'a', 0.25]],
      draw(k) {
        if (!after(k, 'a', 3.1)) { V(baGhiSo)(k); grade(k, 'warm', [{ x: 1200, y: 790, r: 420 }], { vig: 0.55 }); vl(k, 'MỘT QUYỂN SỔ RIÊNG', 330, 'a', { size: 76 }); return; }
        den(k, '#1e1610'); soGhi(k, 540, 880, 1.15); grade(k, 'warm', [{ x: 540, y: 880, r: 620 }], { vig: 0.5 });
        vl(k, 'MỖI ĐỨA MỘT TRANG', 330, ['a', 3.1], { size: 80, color: PAL.amber });
      },
    },
    { // lật: phong bì "tiền điện thừa" · 12 triệu
      say: '{a}Ngày tôi ra trường, bà đưa tôi một phong bì, ngoài ghi: tiền điện thừa. {b}Bên trong là toàn bộ số tiền chênh lệch bốn năm. Mười hai triệu.',
      sfx: [['sparkle', ['a', 2.4], 0.25], ['cash', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'a', 2.5)) { V((k) => { dayTro(k); cuaMo(k, 1, true); vali(k, 1350, 1010, 0.9); nguoi(k, 760, 1000, 580, { ...BA, turn: 0.45, pose: 'present', face: 'calm', light: L.day }); nguoi(k, 1150, 1000, 650, { ...TOI, turn: -0.45, pose: 'stand', face: 'shock', look: -0.4, lookY: 0.4, light: L.day }); phongBi(k, 935, 700, 0.18, { text: false, rot: -0.1 }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'NGÀY RA TRƯỜNG', 330, 'a', { size: 86 }); return; }
        if (!after(k, 'b')) { den(k, '#201810'); phongBi(k, 540, 880, 1.45, { p: k.at(k.cue('a', 2.5), 0.4) }); grade(k, 'warm', [{ x: 540, y: 880, r: 600 }], { vig: 0.5 }); vl(k, '"TIỀN ĐIỆN THỪA"', 330, ['a', 2.5], { size: 84, color: PAL.amber }); return; }
        den(k, '#201810'); soGhi(k, 540, 1000, 1.0, { total: true, rot: 0.02, pages: ['Phòng 2', 'Phòng 2 (tiếp)'] }); tien(k, 540, 760, 1.15, k.at('b', 0.5)); grade(k, 'warm', [{ x: 540, y: 860, r: 620 }], { vig: 0.5 });
        vl(k, 'MƯỜI HAI TRIỆU', 330, 'b', { size: 96, color: PAL.amber });
      },
    },
    { // lời bà: lý do ngược đời (tách câu ngắn)
      say: [{ v: 'ba', text: '{a}Đưa thẳng thì chúng mày tiêu hết.' }, { v: 'ba', text: '{b}Thu như tiền điện, chúng mày tự để dành mà không biết.' }, { v: 'ba', text: '{c}Còn cắt điện lúc mười một giờ ấy à?' }, { v: 'ba', text: '{d}Là để chúng mày đi ngủ.' }],
      sfx: [['heartbeat', 'c', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { can(k, BA, phongBa, { face: 'calm', talk: 0.55, turn: 0.2 }); vl(k, '"CHÚNG MÀY TIÊU HẾT"', 330, 'a', { size: 76 }); return; }
        if (!after(k, 'c')) { V(baGhiSo)(k); grade(k, 'warm', [{ x: 1200, y: 790, r: 420 }], { vig: 0.55 }); taiHien(k, 0.6); vl(k, '"TỰ ĐỂ DÀNH"', 330, 'b', { size: 96, color: PAL.amber }); return; }
        if (!after(k, 'd')) { V((k) => baCauDao(k, 1, 'calm'))(k); grade(k, 'night', [], { vig: 0.5 }); vl(k, '11 GIỜ ĐÊM', 330, 'c', { size: 96 }); return; }
        can(k, BA, (k) => dayTro(k, 'dark'), { face: 'smile', talk: 0.5, turn: 0.15, light: L.night, look2: 'night' });
        vl(k, '"ĐỂ CHÚNG MÀY NGỦ"', 330, 'd', { size: 80, color: PAL.amber });
      },
    },
    { // chốt hy sinh
      say: '{a}Bốn năm, bà làm bà chủ trọ keo nhất phố, {b}để đứa nào ra trường cũng có đủ tiền thuê nhà tháng đầu tiên.',
      tail: 0.8,
      draw(k) {
        if (!after(k, 'b')) { V((k) => { dayTro(k, 'night'); nguoi(k, 960, 1000, 620, { ...BA, turn: -0.6, bodyTurn: -0.4, pose: 'behind', face: 'sad', look: -0.7, light: L.day }); })(k); grade(k, 'night', [{ x: 960, y: 400, r: 500, color: 'rgba(230,240,255,0.18)' }], { vig: 0.5 }); vl(k, 'KEO NHẤT PHỐ', 330, 'a', { size: 96 }); return; }
        V((k) => { phongMoi(k); vali(k, 1240, 1000, 1); nguoi(k, 980, 1000, 660, { ...TOI, turn: 0.15, pose: 'hold', hold: 'letter', face: 'sad', tears: 0.5, lookY: 0.7, light: L.day }); phongBi(k, 980, 690, 0.16, { text: false, rot: 0.05 }); })(k);
        grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'TIỀN NHÀ THÁNG ĐẦU', 330, 'b', { size: 80, color: PAL.amber });
      },
    },
  ],
};
