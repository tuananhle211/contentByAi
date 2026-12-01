// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập thử 157 (23/11/2026): Anh cả giành đất.
// Công thức: channel/chuyen-nha-ben-kich-ban.md (hook nghịch lý → 3 nhịp "ác" + họ hàng phán xét → gài manh mối → vật chứng → lời ngược đời → chốt hy sinh).
// Giọng: tôi (em trai, người kể) minh_quan · anh cả default.
// Sổ dữ kiện: bố mẹ mất chưa đầy tháng · anh đuổi tôi, bắt ký giấy từ chối thừa kế, ném đồ ra ngõ, không đến đám cưới
// · gài: nhà anh mỗi năm một nghèo (bán xe máy, chị dâu đi làm thuê) · 10 năm sau: giấy ngân hàng "đã tất toán khoản vay"
// · bố thế chấp đất từ trước, vay 800 triệu chữa bệnh cho mẹ · anh gánh nợ một mình để em mới ra trường không nợ ai.
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { phongAn, banAn, grade, taiHien, pine, banTho } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const ANH = { body: 'man', skin: '#d8b08a', eyes: '#2e2420', hair: 'short', hairColor: '#1a1616', layers: [{ type: 'shirt', color: '#3e5a7a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 1.7 };
const ANH10 = { ...ANH, hairColor: '#3a3634', stubble: true, layers: [{ type: 'tee', color: '#6a7480' }, { type: 'shirt', color: '#4a5a4e', open: 1 }], bottom: { type: 'slacks', color: '#2e2c30' } };
const TOI = { body: 'man', skin: '#ecc8a6', eyes: '#3a2620', hair: 'messy', hairColor: '#1e1616', layers: [{ type: 'tee', color: '#e8e4dc' }, { type: 'denim', color: '#4a6a8a', open: 1 }], bottom: { type: 'jeans', color: '#2f3d58' }, shoes: { type: 'sneakers', color: '#ece7dc' }, phase: 4.4 };
const TOI10 = { ...TOI, hair: 'neat', layers: [{ type: 'shirt', color: '#2e3e5a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' } };
const CHU_RE = { ...TOI, hair: 'neat', layers: [{ type: 'shirt', color: '#f0ece4' }, { type: 'suit', color: '#252a36' }], bottom: { type: 'slacks', color: '#252a36' }, shoes: { type: 'oxford', color: '#1a1414' } };
const CO_DAU = { body: 'woman', skin: '#f0cdb1', eyes: '#3a2620', hair: 'bun', hairColor: '#1e1616', layers: [{ type: 'aodai', color: '#b8302a' }], bottom: { type: 'wide', color: '#f0e8dc' }, shoes: { type: 'loafers', color: '#c8a040' }, phase: 2.2 };
const CHI_DAU = { body: 'woman', skin: '#e0b896', eyes: '#2a1e18', hair: 'bun', hairColor: '#241c1a', layers: [{ type: 'blouse', color: '#7a4a6a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 3.1 };
const HO1 = { body: 'old', skin: '#d8b090', eyes: '#2a1e18', hair: 'short', hairColor: '#8a8680', layers: [{ type: 'shirt', color: '#4a5a4a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 5.1 };
const HO2 = { body: 'oldW', skin: '#d8b090', eyes: '#2a1e18', hair: 'bun', hairColor: '#6a6460', layers: [{ type: 'blouse', color: '#6a3a3a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 6.3 };
const BO = { body: 'old', skin: '#d9b08c', eyes: '#3a2a22', hair: 'old', hairColor: '#b8b4ae', layers: [{ type: 'shirt', color: '#5a6a7a' }], bottom: { type: 'slacks', color: '#34343a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 1.1 };
const ME = { body: 'oldW', skin: '#e2bea0', eyes: '#3a2a22', hair: 'bun', hairColor: '#9a968e', layers: [{ type: 'blouse', color: '#5a4a6a' }], phase: 2.6 };
const NV = { body: 'woman', skin: '#f0cdb1', eyes: '#3a2620', hair: 'clip', hairColor: '#1e1616', layers: [{ type: 'shirt', color: '#f2f0ea' }, { type: 'vest', color: '#1e4a8a' }], bottom: { type: 'slacks', color: '#1e2a40' }, phase: 0.8 };
const KHACH = { body: 'man', skin: '#d4a882', eyes: '#2e2420', hair: 'short', hairColor: '#1e1a1a', layers: [{ type: 'tee', color: '#3a7a4a' }], bottom: { type: 'jeans', color: '#2f3d58' }, shoes: { type: 'sneakers', color: '#d8d4cc' }, phase: 0.4 };
const TANG = { hat: { type: 'scarf', color: '#f2f0ea' } };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// Cổng nhà quê: tường gạch, cổng sắt xanh, ngõ xi măng. mode: day | dusk | night | dawn.
function congNha(k, mode = 'day') {
  const SKY = { day: ['#9ab0c0', '#e8d4b0'], dusk: ['#3a4466', '#e0946a'], night: ['#0e1424', '#2a3044'], dawn: ['#6a7a9a', '#f0c0a0'] }[mode];
  const dark = mode === 'night' || mode === 'dusk';
  cached(k, `cong157|${mode}|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, SKY[0]); g.addColorStop(1, SKY[1]); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 800);
    for (let i = 0; i < 5; i++) pine(ctx, 200 + i * 380, 640, 300, dark ? '#1a2028' : '#4a5a50', i + 31, k);
    ctx.fillStyle = dark ? '#2e2e34' : '#7a7470'; ctx.fillRect(-50, 640, 2020, 500); ctx.fillStyle = dark ? '#3a3a40' : '#9a9288'; ctx.fillRect(-50, 900, 2020, 300);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 30; c++) { ctx.fillStyle = dark ? ((r + c) % 3 ? '#5a3a2e' : '#4e3226') : ((r + c) % 3 ? '#a8664a' : '#985a40'); ctx.fillRect(c * 70 + (r % 2) * 35 - 40, 520 + r * 30, 66, 26); }
    ctx.fillStyle = '#2a2622'; ctx.fillRect(-50, 505, 2020, 18);
    ctx.fillStyle = dark ? '#4a4640' : '#8a8278'; ctx.fillRect(700, 420, 70, 480); ctx.fillRect(1150, 420, 70, 480);
    ctx.fillStyle = dark ? '#24484a' : '#3e7a7a'; ctx.fillRect(770, 470, 60, 430); ctx.fillRect(1090, 470, 60, 430);
    ctx.fillStyle = dark ? '#2a3a2a' : '#5a8a5a'; ctx.beginPath(); ctx.ellipse(1600, 430, 160, 60, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(1680, 380, 150, 50, 0.6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = dark ? '#3a3a2a' : '#6a7a4a'; ctx.fillRect(1630, 420, 26, 300);
    if (mode === 'night') { ctx.fillStyle = '#ffe0a0'; ctx.beginPath(); ctx.arc(735, 400, 16, 0, Math.PI * 2); ctx.fill(); const gl = ctx.createRadialGradient(735, 420, 10, 735, 620, 520); gl.addColorStop(0, 'rgba(255,210,140,0.45)'); gl.addColorStop(1, 'rgba(255,210,140,0)'); ctx.fillStyle = gl; ctx.fillRect(200, 380, 1100, 700); }
  });
}
// Nhà anh mười năm sau: tường vôi bong, vệt sáng chỗ treo ti vi cũ (đã bán), lịch treo, bóng đèn trần.
function nhaNgheo(k) {
  cached(k, `nhangheo157|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#a89a84'; ctx.fillRect(-50, -50, 2020, 1000);
    for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(80,70,50,${0.08 + k.rand(i + 5) * 0.1})`; ctx.beginPath(); ctx.ellipse(k.rand(i) * 1920, 100 + k.rand(i + 30) * 700, 40 + k.rand(i + 60) * 120, 20 + k.rand(i + 90) * 60, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#7a6e5e'; ctx.fillRect(-50, 700, 2020, 210); ctx.fillStyle = '#4a4036'; ctx.fillRect(-50, 905, 2020, 300);
    for (let x = 0; x < 1920; x += 120) { ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x, 905, 3, 200); }
    // vệt ti vi đã bán + giá treo trơ
    ctx.fillStyle = '#c2b49c'; ctx.fillRect(1060, 300, 340, 210); ctx.fillStyle = '#3a3a3a'; ctx.fillRect(1200, 380, 60, 14); ctx.strokeStyle = '#222'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(1230, 394); ctx.quadraticCurveTo(1250, 560, 1210, 700); ctx.stroke();
    // lịch treo
    ctx.fillStyle = '#f2ede2'; ctx.fillRect(560, 260, 150, 200); ctx.fillStyle = '#b8302a'; ctx.fillRect(560, 260, 150, 50); ctx.fillStyle = '#3a3a3a'; for (let i = 0; i < 5; i++) ctx.fillRect(580, 330 + i * 24, 110, 8);
    // cửa sổ song sắt
    ctx.fillStyle = '#2a3a4a'; ctx.fillRect(140, 220, 260, 320); ctx.strokeStyle = '#5a5248'; ctx.lineWidth = 8; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(140 + i * 52, 220); ctx.lineTo(140 + i * 52, 540); ctx.stroke(); }
    ctx.strokeStyle = '#1a1612'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(900, -10); ctx.lineTo(900, 150); ctx.stroke(); ctx.fillStyle = '#ffe8b0'; ctx.beginPath(); ctx.arc(900, 168, 20, 0, Math.PI * 2); ctx.fill();
    const gl = ctx.createRadialGradient(900, 170, 10, 900, 400, 700); gl.addColorStop(0, 'rgba(255,220,150,0.35)'); gl.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = gl; ctx.fillRect(-50, -50, 2020, 1200);
  });
}
// Bàn gỗ nhỏ (mặt bàn ở y).
function banGo(k, x, y, w = 420) { const { ctx } = k; ctx.fillStyle = '#6a4a30'; ctx.fillRect(x - w / 2, y, w, 22); ctx.fillStyle = '#4a3220'; ctx.fillRect(x - w / 2 + 20, y + 22, 18, 905 - y + 70); ctx.fillRect(x + w / 2 - 38, y + 22, 18, 905 - y + 70); }
// Ghế dài gỗ (vẽ trước người ngồi): mặt ghế ở ~0.2·cao trên chân.
function gheDai(k, x, yF, h, w) { const { ctx } = k, sy = yF - h * 0.2; ctx.fillStyle = '#6a4226'; ctx.fillRect(x - w / 2 + 20, sy + 16, 16, yF - sy - 16); ctx.fillRect(x + w / 2 - 36, sy + 16, 16, yF - sy - 16); ctx.fillStyle = '#8a5a34'; ctx.fillRect(x - w / 2, sy, w, 18); }
// Giấy tờ (đặt tâm x, y, cỡ s, góc r): title nhiều dòng, dòng chữ giả, dấu đỏ.
function giay(k, x, y, s, r, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); ctx.globalAlpha = o.p ?? 1;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = o.paper ?? '#f2ecdc'; ctx.fillRect(-300, -400, 600, 800); ctx.shadowColor = 'transparent';
  if (o.bank) { ctx.fillStyle = '#1e4a8a'; ctx.fillRect(-300, -400, 600, 90); }
  ctx.fillStyle = 'rgba(40,40,60,0.55)'; const y0 = o.linesY ?? 40; for (let i = 0; i < (o.n ?? 8); i++) ctx.fillRect(-240, y0 + i * 34, 480 - (i % 3) * 70, 8);
  if (o.stamp) { ctx.strokeStyle = 'rgba(190,30,30,0.85)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(150, 300, 70, 0, Math.PI * 2); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(150, 300, 54, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); ctx.globalAlpha = o.p ?? 1;
  if (o.bank) k.text('NGÂN HÀNG', 0, -355, { size: 40, font: FONT.sans, weight: 800, color: '#f2ecdc' });
  (o.title ?? []).forEach((t, i) => k.text(t, 0, (o.titleY ?? -250) + i * 62, { size: o.tsize ?? 50, font: FONT.serif, weight: 800, color: o.tcolor?.[i] ?? '#1a1a1a' }));
  (o.lines ?? []).forEach((t, i) => k.text(t, -250, (o.linesY0 ?? -90) + i * 52, { size: 32, font: FONT.sans, weight: 600, color: '#2a2a3a', align: 'left' }));
  ctx.restore();
}
// Sổ đỏ (giấy chứng nhận quyền sử dụng đất).
function soDo(k, x, y, s, r) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = '#c8484a'; ctx.fillRect(-220, -300, 440, 600); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#e8c070'; ctx.lineWidth = 5; ctx.strokeRect(-195, -275, 390, 550); ctx.fillStyle = '#e8c070'; ctx.beginPath(); ctx.arc(0, -150, 60, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#c8484a'; ctx.beginPath(); ctx.arc(0, -150, 44, 0, Math.PI * 2); ctx.fill();
  k.text('GIẤY CHỨNG NHẬN', 0, 0, { size: 36, font: FONT.sans, weight: 800, color: '#f4e0a0' }); k.text('QUYỀN SỬ DỤNG ĐẤT', 0, 54, { size: 32, font: FONT.sans, weight: 800, color: '#f4e0a0' });
  ctx.restore();
}
// Xe máy số (nhìn ngang), y = mặt đất, đầu xe sang phải (flip = sang trái).
function xeMay(k, x, y, s = 1, flip = false) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  const banh = (cx) => { ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(cx, -62, 62, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#8a8a8a'; ctx.beginPath(); ctx.arc(cx, -62, 34, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#3a3a3a'; ctx.beginPath(); ctx.arc(cx, -62, 12, 0, Math.PI * 2); ctx.fill(); };
  banh(-170); banh(170);
  ctx.fillStyle = '#2a2a2a'; ctx.beginPath(); ctx.moveTo(-200, -70); ctx.lineTo(-40, -90); ctx.lineTo(-20, -60); ctx.lineTo(-180, -50); ctx.fill();
  ctx.fillStyle = '#8a1e1e'; ctx.beginPath(); ctx.moveTo(-230, -150); ctx.quadraticCurveTo(-120, -170, -30, -150); ctx.lineTo(10, -90); ctx.lineTo(-180, -80); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.ellipse(-130, -168, 110, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a1e1e'; ctx.beginPath(); ctx.moveTo(40, -100); ctx.quadraticCurveTo(80, -230, 120, -250); ctx.lineTo(150, -240); ctx.quadraticCurveTo(110, -170, 90, -90); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#9a9a9a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(140, -250); ctx.lineTo(170, -62); ctx.stroke();
  ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(100, -275); ctx.lineTo(170, -265); ctx.stroke();
  ctx.fillStyle = '#d8d8d0'; ctx.beginPath(); ctx.ellipse(160, -250, 22, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#ffe8a0'; ctx.beginPath(); ctx.arc(170, -250, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a8a8a8'; ctx.beginPath(); ctx.moveTo(-60, -40); ctx.lineTo(-250, -50); ctx.lineTo(-250, -34); ctx.lineTo(-60, -26); ctx.fill();
  ctx.restore();
}
// Túi du lịch (cầm trước bụng).
function tui(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#2a3a5a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -46, 34, Math.PI, 0); ctx.stroke(); ctx.fillStyle = '#4a5a8a'; ctx.beginPath(); ctx.roundRect(-80, -46, 160, 96, 22); ctx.fill(); ctx.fillStyle = '#3a4a72'; ctx.fillRect(-80, -10, 160, 10); ctx.restore(); }
// Cái áo đang bay (ném ra), p = tiến độ bay.
function bay(k, x, y, p) { if (p <= 0 || p >= 1) return; const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(p * 2.5); ctx.fillStyle = '#c84a3a'; ctx.beginPath(); ctx.moveTo(-50, -30); ctx.lineTo(50, -30); ctx.lineTo(70, 0); ctx.lineTo(40, 10); ctx.lineTo(36, 40); ctx.lineTo(-36, 40); ctx.lineTo(-40, 10); ctx.lineTo(-70, 0); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x + 70, y - 30 + i * 22); ctx.lineTo(x + 150, y - 60 + i * 22); ctx.stroke(); } }
// Đồ đạc bị ném ra ngõ: túi, sách, áo, thùng các-tông.
function doDac(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#b08a5a'; ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(240, 0); ctx.lineTo(250, -120); ctx.lineTo(70, -130); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#c8a070'; ctx.beginPath(); ctx.moveTo(70, -130); ctx.lineTo(250, -120); ctx.lineTo(290, -170); ctx.lineTo(110, -175); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a5a8a'; ctx.beginPath(); ctx.moveTo(-200, 0); ctx.quadraticCurveTo(-210, -90, -140, -100); ctx.quadraticCurveTo(-50, -110, -36, -20); ctx.lineTo(-40, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#2a3a5a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(-120, -96, 30, Math.PI, 0); ctx.stroke();
  const sach = [[-10, -6, -0.3, '#c84a3a'], [30, -14, 0.5, '#3a6a8a'], [-80, 10, 0.2, '#e0b040'], [290, 6, -0.6, '#5a8a5a'], [330, -4, 0.3, '#8a4a7a']];
  for (const [bx, by, r, c] of sach) { ctx.save(); ctx.translate(bx, by); ctx.rotate(r); ctx.fillStyle = c; ctx.fillRect(-46, -14, 92, 28); ctx.fillStyle = '#f0e8d8'; ctx.fillRect(-42, 8, 84, 6); ctx.restore(); }
  ctx.fillStyle = '#e8e4dc'; ctx.beginPath(); ctx.moveTo(-320, 10); ctx.quadraticCurveTo(-300, -40, -240, -30); ctx.quadraticCurveTo(-200, -10, -230, 16); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a3a3a'; ctx.beginPath(); ctx.moveTo(150, 14); ctx.quadraticCurveTo(170, -30, 230, -20); ctx.quadraticCurveTo(260, 0, 240, 18); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// Lễ cưới: phông đỏ, chữ vàng, hoa hai bên, ghế trống phủ khăn đỏ.
function damCuoi(k) {
  cached(k, `cuoi157|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#5a0e12'); g.addColorStop(1, '#8a1a1e'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 1000);
    ctx.strokeStyle = '#d8a84a'; ctx.lineWidth = 8; ctx.strokeRect(560, 230, 800, 490); ctx.lineWidth = 3; ctx.strokeRect(585, 255, 750, 440);
    for (const fx of [480, 1440]) { ctx.fillStyle = '#c8a040'; ctx.fillRect(fx - 8, 600, 16, 300); for (let i = 0; i < 14; i++) { ctx.fillStyle = i % 2 ? '#f4f0ea' : '#e88a9a'; ctx.beginPath(); ctx.arc(fx + (k.rand(i + fx) - 0.5) * 140, 560 + (k.rand(i + fx + 9) - 0.5) * 120, 26, 0, Math.PI * 2); ctx.fill(); } }
    ctx.fillStyle = '#3a2224'; ctx.fillRect(-50, 900, 2020, 300);
  });
  k.text('LỄ THÀNH HÔN', 960, 310, { size: 64, font: FONT.serif, weight: 800, color: '#f0c860' });
}
// Ghế tựa phủ khăn đỏ (trống).
function gheTrong(k, x, yF, h) { const { ctx } = k, sy = yF - h * 0.45, w = h * 0.5; ctx.fillStyle = '#c8c0b0'; ctx.fillRect(x - w / 2 + 6, sy, 12, yF - sy); ctx.fillRect(x + w / 2 - 18, sy, 12, yF - sy); ctx.fillStyle = '#b8302a'; ctx.beginPath(); ctx.roundRect(x - w / 2, sy - h * 0.55, w, h * 0.55, 14); ctx.fill(); ctx.fillStyle = '#d8a84a'; ctx.fillRect(x - w / 2, sy - h * 0.2, w, 16); ctx.fillStyle = '#9a2420'; ctx.fillRect(x - w / 2 - 8, sy - 6, w + 16, 24); }
// Ngân hàng: tường sáng, biển xanh, quầy gỗ + kính.
function nganHang(k) {
  cached(k, `nh157|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#d8dee2'; ctx.fillRect(-50, -50, 2020, 1000); ctx.fillStyle = '#1e4a8a'; ctx.fillRect(-50, 300, 2020, 100);
    ctx.fillStyle = '#b8c4cc'; ctx.fillRect(-50, 905, 2020, 300);
    for (let x = 0; x < 1920; x += 160) { ctx.fillStyle = 'rgba(0,0,0,0.06)'; ctx.fillRect(x, 905, 3, 200); }
  });
  k.text('NGÂN HÀNG', 960, 350, { size: 60, font: FONT.sans, weight: 800, color: '#f2f0ea' });
}
function quay(k) { const { ctx } = k; ctx.fillStyle = 'rgba(200,225,240,0.35)'; ctx.fillRect(500, 470, 1000, 260); ctx.strokeStyle = '#8a9aa4'; ctx.lineWidth = 6; ctx.strokeRect(500, 470, 1000, 260); ctx.fillStyle = '#c8b8a0'; ctx.fillRect(470, 730, 1060, 26); ctx.fillStyle = '#8a6a4a'; ctx.fillRect(490, 756, 1020, 160); }
// Xô nhựa (chị dâu đi làm thuê).
function xo(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#2e6aa8'; ctx.beginPath(); ctx.moveTo(-42, -60); ctx.lineTo(42, -60); ctx.lineTo(34, 0); ctx.lineTo(-34, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1e4a7a'; ctx.beginPath(); ctx.ellipse(0, -60, 42, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#d8d8d8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -60, 40, Math.PI, 0); ctx.stroke(); ctx.restore(); }
// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.4)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, light: o.light ?? L.lamp }); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
const anhBoMe = (k, cx, cy) => { bust(k, cx - 24, cy + 4, 34, { ...BO, face: 'calm', turn: 0.15, light: L.day }); bust(k, cx + 24, cy + 6, 32, { ...ME, face: 'calm', turn: -0.15, light: L.day }); };
// Cảnh quỳ: anh đứng, tôi quỳ (khuất nửa dưới khung) trong nhà anh.
function quy(k, o = {}) {
  V((k) => { nhaNgheo(k); nguoi(k, 1180, 1000, 640, { ...ANH10, turn: -0.45, pose: o.anhPose ?? 'stand', face: o.anh ?? 'sad', talk: o.talk ?? 0, lookY: 0.45, light: L.lamp }); nguoi(k, 740, 1200, 780, { ...TOI10, sit: true, turn: 0.5, pose: 'stand', face: o.toi ?? 'cry', tears: o.tears ?? 0.8, lookY: -0.4, light: L.lamp }); })(k);
  grade(k, 'warm', [{ x: 900, y: 300, r: 500 }], { vig: 0.5 });
}

export default {
  meta: {
    title: 'Anh cả đuổi tôi ra khỏi nhà để giành đất #shorts',
    description: 'Bố mẹ mất chưa đầy tháng, anh cả gọi cả họ đến bắt tôi ký giấy từ chối thừa kế, ném đồ của tôi ra ngõ. Mười năm sau, tôi quỳ trước mặt anh.\n\nTruyện hư cấu.',
    tags: ['anh em tranh đất', 'chuyện gia đình', 'chuyện cảm động', 'tình anh em', 'drama gia đình', 'chuyện éo le', 'shorts', 'chuyện nhà bên'],
    hashtags: ['chuyengiadinh', 'tinhanhem', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    voices: { anh: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { congNha(k, 'night'); doDac(k, 700, 990, 0.9); nguoi(k, 1130, 1000, 640, { ...ANH, turn: -0.4, pose: 'point', face: 'angry', light: L.night }); nguoi(k, 640, 1000, 600, { ...TOI, turn: 0.45, pose: 'stand', face: 'sad', light: L.night }); })(k);
    grade(k, 'night', [{ x: 860, y: 600, r: 520 }], { vig: 0.45 });
    vl(k, 'ANH CẢ ĐUỔI TÔI', 290, 0, { size: 96 }); vl(k, 'VÌ MẢNH ĐẤT?', 410, 0, { size: 100, color: PAL.amber });
  },
  scenes: [
    { // hook nghịch lý
      say: '{a}Bố mẹ mất chưa đầy tháng, anh cả đuổi tôi ra khỏi nhà để giữ trọn mảnh đất. {b}Mười năm sau, tôi quỳ trước mặt anh.',
      sfx: [['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'a', 2.2)) { V((k) => { den(k, '#1a1210'); banTho(k, 960, 940, { watch: false, empty: true, photo: anhBoMe }); nguoi(k, 640, 1010, 620, { ...ANH, ...TANG, turn: 0.35, face: 'blank', light: L.lamp }); nguoi(k, 1280, 1010, 600, { ...TOI, ...TANG, turn: -0.35, face: 'sad', light: L.lamp }); })(k); grade(k, 'warm', [{ x: 960, y: 560, r: 500 }], { vig: 0.5 }); vl(k, 'BỐ MẸ VỪA MẤT', 330, 'a', { size: 86 }); return; }
        if (!after(k, 'b')) { V((k) => { congNha(k, 'dusk'); nguoi(k, 1150, 1000, 640, { ...ANH, turn: -0.45, pose: 'point', face: 'angry', talk: 0.5, light: L.dusk }); nguoi(k, 720, 1000, 600, { ...TOI, turn: 0.4, pose: 'hold', face: 'shock', light: L.dusk }); tui(k, 735, 830, 0.8); })(k); grade(k, 'dusk', [], { vig: 0.5 }); vl(k, 'ANH ĐUỔI TÔI ĐI', 330, k.cue('a', 2.2), { size: 86, color: PAL.amber }); return; }
        quy(k, { anh: 'sad', toi: 'cry' });
        vl(k, 'MƯỜI NĂM SAU', 330, 'b', { size: 90 });
      },
    },
    { // dựng "ác": 3 nhịp + họ hàng phán xét
      say: '{a}Anh gọi cả họ đến, bắt tôi ký giấy từ chối thừa kế. {b}Tôi không ký, anh ném đồ của tôi ra ngõ. {c}Ngày tôi cưới vợ, anh không đến. {d}Họ hàng bảo: thằng anh tham, vì đất mà bỏ cả em.',
      sfx: [['snap', 'b', 0.35], ['snap', 'c', 0.3], ['snap', 'd', 0.3]],
      draw(k) {
        if (!after(k, 'a', 2.3)) { V((k) => { phongAn(k, {}); nguoi(k, 620, 1040, 560, { ...HO2, turn: 0.3, face: 'suspicious', light: L.lamp }); nguoi(k, 800, 1040, 600, { ...HO1, turn: 0.35, pose: 'cross', face: 'calm', light: L.lamp }); nguoi(k, 1050, 1040, 640, { ...ANH, turn: 0.45, pose: 'point', face: 'angry', talk: 0.5, light: L.lamp }); nguoi(k, 1320, 1040, 600, { ...TOI, turn: -0.4, pose: 'stand', face: 'shock', light: L.lamp }); banAn(k, { food: false, items: (k, y) => giay(k, 1000, y + 70, 0.16, -0.1, { title: ['GIẤY TỪ CHỐI', 'THỪA KẾ'] }) }); })(k); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'GỌI CẢ HỌ ĐẾN', 330, 'a', { size: 86 }); return; }
        if (!after(k, 'b')) { den(k, '#1a120c'); V((k) => { k.ctx.fillStyle = '#6a4a30'; k.ctx.fillRect(0, 0, 1920, 1080); giay(k, 960, 600, 0.95, -0.05, { title: ['GIẤY TỪ CHỐI', 'THỪA KẾ'], tsize: 64, n: 6, linesY: 60 }); k.ctx.strokeStyle = '#1a1a1a'; k.ctx.lineWidth = 14; k.ctx.lineCap = 'round'; k.ctx.beginPath(); k.ctx.moveTo(1120, 860); k.ctx.lineTo(1320, 760); k.ctx.stroke(); })(k); grade(k, 'warm', [{ x: 960, y: 700, r: 500 }], { vig: 0.5 }); vl(k, 'BẮT TÔI KÝ', 330, k.cue('a', 2.3), { size: 96, color: PAL.amber }); return; }
        if (!after(k, 'c')) { V((k) => { congNha(k, 'day'); doDac(k, 700, 995, 1); nguoi(k, 1130, 1000, 640, { ...ANH, turn: -0.4, pose: { l: 'down', r: 'point' }, face: 'angry', talk: 0.4, light: L.day }); bay(k, 940 - k.at('b', 0.7, 'linear') * 160, 640 + k.at('b', 0.7, 'in') * 300, k.at('b', 0.7, 'linear')); nguoi(k, 560, 1000, 600, { ...TOI, turn: 0.5, pose: 'stand', face: 'shock', light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'NÉM ĐỒ RA NGÕ', 330, 'b', { size: 86 }); return; }
        if (!after(k, 'd')) { V((k) => { damCuoi(k); gheTrong(k, 640, 1000, 300); nguoi(k, 1000, 1010, 640, { ...CHU_RE, turn: -0.5, face: 'sad', look: -0.6, light: L.lamp }); nguoi(k, 1230, 1010, 600, { ...CO_DAU, turn: -0.3, face: 'calm', light: L.lamp }); })(k); grade(k, 'warm', [{ x: 960, y: 330, r: 300 }], { vig: 0.5 }); vl(k, 'ANH KHÔNG ĐẾN', 330, 'c', { size: 90 }); return; }
        V((k) => { congNha(k, 'day'); nguoi(k, 780, 1000, 600, { ...HO1, turn: 0.5, pose: 'point', face: 'suspicious', talk: 0.5, look: 0.6, light: L.day }); nguoi(k, 1140, 1000, 560, { ...HO2, turn: -0.5, pose: 'cover', face: 'suspicious', look: -0.7, light: L.day }); })(k);
        grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'THẰNG ANH THAM', 330, 'd', { size: 90, color: PAL.amber });
      },
    },
    { // gài manh mối: nhà anh nghèo đi
      say: '{a}Lạ là, từ ngày ấy, nhà anh mỗi năm một nghèo đi. {b}Anh bán xe máy, chị dâu đi làm thuê.',
      sfx: [['heartbeat', 'a', 0.25]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { nhaNgheo(k); nguoi(k, 880, 1010, 640, { ...ANH10, turn: 0.5, bodyTurn: 0.6, pose: 'pocket', face: 'sad', lookY: -0.2, light: L.lamp }); }, 1060)(k); grade(k, 'warm', [], { vig: 0.55 }); vl(k, 'MỖI NĂM MỘT NGHÈO', 330, 'a', { size: 76 }); return; }
        if (!after(k, 'b', 0.8)) { V((k) => { congNha(k, 'day'); xeMay(k, 960, 1000, 0.95); nguoi(k, 1290, 1005, 640, { ...KHACH, turn: -0.5, pose: 'present', face: 'calm', light: L.day }); nguoi(k, 640, 1005, 640, { ...ANH10, turn: 0.5, pose: 'hold', hold: 'key', face: 'sad', look: 0.5, light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'ANH BÁN XE MÁY', 330, 'b', { size: 86 }); return; }
        const w = (k.t - k.cue('b', 0.8)) * 40;
        V((k) => { congNha(k, 'dawn'); nguoi(k, 1180 - w, 1005, 600, { ...CHI_DAU, turn: -0.5, walk: (k.t) * 2.4, pose: { l: 'down', r: 'hold' }, face: 'calm', light: L.day }); xo(k, 1120 - w, 900, 0.9); })(k);
        grade(k, 'dusk', [], { vig: 0.5 }); vl(k, 'CHỊ DÂU LÀM THUÊ', 330, k.cue('b', 0.8), { size: 80 });
      },
    },
    { // lật: giấy ngân hàng, thế chấp từ trước
      say: '{a}Mười năm sau, tôi thấy trên bàn nhà anh một tờ giấy ngân hàng: đã tất toán khoản vay. {b}Mảnh đất ấy, bố đã thế chấp từ trước, vay tám trăm triệu chữa bệnh cho mẹ.',
      sfx: [['sparkle', ['a', 2.6], 0.25], ['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'a', 2.6)) { V((k) => { nhaNgheo(k); banGo(k, 760, 800, 400); giay(k, 740, 790, 0.14, 0, { bank: true, paper: '#f4f0e6' }); nguoi(k, 1130, 1010, 630, { ...TOI10, turn: -0.5, face: 'think', lookY: 0.5, light: L.lamp }); })(k); grade(k, 'warm', [{ x: 760, y: 700, r: 300 }], { vig: 0.5 }); vl(k, 'TRÊN BÀN NHÀ ANH', 330, 'a', { size: 80 }); return; }
        if (!after(k, 'b')) { den(k, '#1a120c'); V((k) => { k.ctx.fillStyle = '#6a4a30'; k.ctx.fillRect(0, 0, 1920, 1080); giay(k, 960, 600, 0.95, 0.04, { bank: true, title: ['THÔNG BÁO', 'ĐÃ TẤT TOÁN', 'KHOẢN VAY'], tcolor: ['#1a1a1a', '#b8201e', '#b8201e'], tsize: 58, titleY: -230, linesY: 40, n: 6, stamp: true, p: k.at(k.cue('a', 2.6), 0.5) }); })(k); grade(k, 'warm', [{ x: 960, y: 700, r: 500 }], { vig: 0.5 }); vl(k, 'ĐÃ TẤT TOÁN', 330, k.cue('a', 2.6), { size: 100, color: PAL.amber }); return; }
        if (!after(k, 'b', 1.2)) { den(k, '#14100c'); V((k) => { k.ctx.fillStyle = '#4a3828'; k.ctx.fillRect(0, 0, 1920, 1080); soDo(k, 700, 640, 0.9, -0.12); giay(k, 1150, 600, 0.85, 0.06, { title: ['HỢP ĐỒNG', 'THẾ CHẤP'], tsize: 58, lines: ['Tài sản: quyền sử dụng đất', 'Số tiền vay:'], linesY0: -60, linesY: 150, n: 5 }); k.text('800.000.000 đ', 1150, 610, { size: 66, font: FONT.serif, weight: 800, color: '#b8201e' }); })(k);
          grade(k, 'warm', [{ x: 960, y: 700, r: 500 }], { vig: 0.5 }); vl(k, 'BỐ ĐÃ THẾ CHẤP', 330, 'b', { size: 86 }); return; }
        V((k) => { nganHang(k); nguoi(k, 1180, 1000, 600, { ...NV, turn: -0.4, pose: 'hold', face: 'calm', light: L.day }); quay(k); nguoi(k, 760, 1010, 640, { ...BO, turn: 0.6, bodyTurn: 0.7, pose: 'write', face: 'sad', lookY: 0.4, light: L.day }); })(k);
        taiHien(k, 0.6); vl(k, 'VAY TÁM TRĂM TRIỆU', 330, k.cue('b', 1.2), { size: 76, color: PAL.amber });
      },
    },
    { // lời anh: lý do ngược đời
      say: [{ v: 'anh', text: '{a}Nhận đất là nhận nợ.' }, { v: 'anh', text: '{a2}Anh nói thật, thì mày sẽ đòi gánh cùng.' }, { v: 'anh', text: '{b}Mày mới ra trường, để anh.' }],
      sfx: [['heartbeat', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'a2')) { can(k, ANH10, nhaNgheo, { face: 'sad', turn: -0.2, talk: 0.55, lookY: 0.4 }); vl(k, '"NHẬN ĐẤT LÀ NHẬN NỢ"', 330, 'a', { size: 70, color: PAL.amber }); return; }
        if (!after(k, 'b')) { quy(k, { anh: 'sad', talk: 0.55, toi: 'cry' }); vl(k, '"MÀY SẼ ĐÒI GÁNH CÙNG"', 330, 'a2', { size: 66 }); return; }
        V((k) => { congNha(k, 'night'); nguoi(k, 1100, 1000, 640, { ...ANH, turn: -0.5, bodyTurn: -0.3, pose: 'stand', face: 'cry', tears: 0.8, look: -0.6, light: L.night }); nguoi(k, 600 - (k.t - k.cue('b')) * 30, 1000, 560, { ...TOI, turn: -0.7, walk: k.t * 2.2, pose: 'hold', face: 'sad', light: L.night }); tui(k, 590 - (k.t - k.cue('b')) * 30, 840, 0.75); })(k);
        taiHien(k, 0.6); vl(k, '"ĐỂ ANH"', 330, 'b', { size: 110, color: PAL.amber });
      },
    },
    { // chốt hy sinh
      say: '{a}Mười năm, anh chịu làm thằng anh tham nhất họ, {b}để em trai anh bắt đầu cuộc đời mà không nợ ai một đồng.',
      tail: 0.8,
      draw(k) {
        if (!after(k, 'b')) { V((k) => { congNha(k, 'dusk'); nguoi(k, 960, 1000, 640, { ...ANH10, turn: -0.6, bodyTurn: -0.4, pose: 'pocket', face: 'sad', look: -0.6, light: L.dusk }); })(k); grade(k, 'dusk', [], { vig: 0.5 }); vl(k, 'THẰNG ANH THAM NHẤT HỌ', 330, 'a', { size: 64 }); return; }
        V((k) => { congNha(k, 'dusk'); gheDai(k, 960, 1000, 620, 560); nguoi(k, 800, 1000, 620, { ...ANH10, sit: true, turn: 0.45, pose: 'stand', face: 'smile', light: L.dusk }); nguoi(k, 1120, 1000, 610, { ...TOI10, sit: true, turn: -0.45, pose: 'stand', face: 'cry', tears: 0.7, light: L.dusk }); })(k);
        grade(k, 'dusk', [], { vig: 0.5 }); vl(k, 'KHÔNG NỢ AI MỘT ĐỒNG', 330, 'b', { size: 70, color: PAL.amber });
      },
    },
  ],
};
