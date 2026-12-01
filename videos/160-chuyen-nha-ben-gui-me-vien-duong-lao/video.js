// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập 160 (23/11/2026): Anh tôi gửi mẹ vào viện dưỡng lão.
// Công thức như 154: hook nghịch lý → dựng "ác" 3 nhịp + họ hàng phán xét → gài → lật bằng hệ quả + vật chứng (hợp đồng 10 năm) → lời anh (thư) → chốt hy sinh.
// Giọng: tôi (em gái, người kể) female-capcut · anh minh_quan.
// Sổ dữ kiện: anh là con trai duy nhất, nhà rộng, có tiền · một sáng xếp đồ mẹ vào va li, chở mẹ vào viện dưỡng lão, mẹ khóc, anh không quay lại
// · gài: anh gầy rộc, tôi tưởng làm ăn thua lỗ (s3) · ba tháng sau anh mất (ung thư gan giai đoạn cuối, biết từ trước Tết) · hợp đồng viện đóng trước 10 năm
// · thư: mẹ đã tiễn bố, anh không muốn mẹ tiễn thêm con. Không vẽ hình ảnh bệnh tật.
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { phongAn, grade, taiHien, banTho, pine } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const ANH = { body: 'man', skin: '#d4a882', eyes: '#2a1e18', hair: 'neat', hairColor: '#1a1616', layers: [{ type: 'shirt', color: '#3e5a7a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 1.1 };
const ANH_GAY = { ...ANH, stubble: true };
const ME = { body: 'oldW', skin: '#e0bc9c', eyes: '#2a1e18', hair: 'bun', hairColor: '#c8c4bc', wrinkles: true, layers: [{ type: 'blouse', color: '#7a3e4e' }], bottom: { type: 'slacks', color: '#2e2a30' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 2.6 };
const HO1 = { body: 'old', skin: '#c99c76', eyes: '#2a1e18', hair: 'old', hairColor: '#9a968e', wrinkles: true, layers: [{ type: 'shirt', color: '#7a6a48' }], bottom: { type: 'slacks', color: '#34302a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 3.3 };
const HO2 = { body: 'woman', skin: '#d8b090', eyes: '#2a1e18', hair: 'bun', hairColor: '#2a2420', layers: [{ type: 'blouse', color: '#5a7a9a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 5.1 };
const HO3 = { body: 'oldW', skin: '#d8b090', eyes: '#2a1e18', hair: 'old', hairColor: '#8a8680', layers: [{ type: 'blouse', color: '#4a6a4a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 6.3 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// Nhà to 3 tầng: tường kem, ban công kính, cổng sắt, sân lát gạch.
function nhaTo(k) {
  cached(k, `nhato160|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#8ab8d8'); g.addColorStop(1, '#eae6d8'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 800);
    for (let i = 0; i < 6; i++) pine(ctx, 120 + i * 340, 760, 260, '#4a6a50', i + 11, k);
    ctx.fillStyle = '#ece4d2'; ctx.fillRect(560, 160, 800, 640); ctx.fillStyle = '#d8ceb8'; ctx.fillRect(540, 140, 840, 30);
    for (let f = 0; f < 3; f++) { const y = 200 + f * 200;
      ctx.fillStyle = '#d2c8b2'; ctx.fillRect(560, y + 170, 800, 14);
      for (const wx of [620, 880, 1140]) { ctx.fillStyle = '#5a7a8e'; ctx.fillRect(wx, y + 10, 180, 140); ctx.fillStyle = 'rgba(220,240,250,0.35)'; ctx.beginPath(); ctx.moveTo(wx, y + 10); ctx.lineTo(wx + 80, y + 10); ctx.lineTo(wx, y + 100); ctx.fill(); ctx.strokeStyle = '#f4f0e4'; ctx.lineWidth = 6; ctx.strokeRect(wx, y + 10, 180, 140); }
      if (f < 2) { ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(600, y + 150); ctx.lineTo(1320, y + 150); ctx.stroke(); for (let x = 600; x <= 1320; x += 24) { ctx.beginPath(); ctx.moveTo(x, y + 150); ctx.lineTo(x, y + 184); ctx.stroke(); } } }
    ctx.fillStyle = '#8a8478'; ctx.fillRect(-50, 800, 2020, 400); ctx.fillStyle = '#a49e92'; for (let r = 0; r < 6; r++) for (let c = 0; c < 26; c++) ctx.fillRect(c * 80 + (r % 2) * 40 - 40, 810 + r * 50, 76, 46);
    // tường rào + cổng sắt
    ctx.fillStyle = '#d8d0bc'; ctx.fillRect(-50, 690, 650, 130); ctx.fillRect(1320, 690, 700, 130);
    ctx.fillStyle = '#c8bea8'; ctx.fillRect(560, 620, 60, 200); ctx.fillRect(1300, 620, 60, 200);
    ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 6; for (let x = 630; x < 1300; x += 30) { ctx.beginPath(); ctx.moveTo(x, 650); ctx.lineTo(x, 820); ctx.stroke(); } ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(620, 660); ctx.lineTo(1300, 660); ctx.moveTo(620, 800); ctx.lineTo(1300, 800); ctx.stroke();
    for (const px of [480, 1440]) { ctx.fillStyle = '#7a4a2e'; ctx.fillRect(px - 40, 760, 80, 60); ctx.fillStyle = '#4a7a3a'; ctx.beginPath(); ctx.ellipse(px, 730, 70, 50, 0, 0, Math.PI * 2); ctx.fill(); }
  });
}
// Phòng ngủ của mẹ: tường kem, cửa sổ, tủ gỗ, giường (mặt giường y ≈ 885).
function phongNgu(k) {
  cached(k, `phongngu160|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#d4c4a8'; ctx.fillRect(-50, -50, 2020, 900); ctx.fillStyle = '#8a6a4a'; ctx.fillRect(-50, 830, 2020, 300);
    ctx.fillStyle = '#7a5a3a'; for (let x = 0; x < 2000; x += 120) ctx.fillRect(x, 830, 3, 300);
    ctx.fillStyle = '#f4ecd8'; ctx.fillRect(560, 200, 360, 320); ctx.fillStyle = '#bcdcec'; ctx.fillRect(578, 218, 324, 284); ctx.fillStyle = '#f4ecd8'; ctx.fillRect(734, 218, 12, 284);
    ctx.fillStyle = 'rgba(255,250,230,0.25)'; ctx.beginPath(); ctx.moveTo(578, 502); ctx.lineTo(902, 502); ctx.lineTo(1100, 900); ctx.lineTo(500, 900); ctx.fill();
    ctx.fillStyle = '#6a4a2e'; ctx.fillRect(1320, 180, 360, 650); ctx.fillStyle = '#7a5838'; ctx.fillRect(1335, 195, 160, 620); ctx.fillRect(1505, 195, 160, 620); ctx.fillStyle = '#c9a24a'; ctx.fillRect(1480, 480, 8, 50); ctx.fillRect(1512, 480, 8, 50);
    // giường
    ctx.fillStyle = '#6a4a2e'; ctx.fillRect(160, 640, 30, 360); ctx.fillStyle = '#e8e0d0'; ctx.fillRect(180, 860, 700, 50); ctx.fillStyle = '#9a6a8a'; ctx.fillRect(180, 870, 700, 60); ctx.fillStyle = '#5a3e26'; ctx.fillRect(180, 930, 700, 70);
    ctx.fillStyle = '#f0ece4'; ctx.beginPath(); ctx.ellipse(280, 850, 90, 30, 0, 0, Math.PI * 2); ctx.fill();
  });
}
// Va li: đứng (open=0) hoặc nằm mở có quần áo (open=1). (x, y) = đáy giữa.
function vali(k, x, y, s = 1, open = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (open) {
    ctx.fillStyle = '#2a3a4a'; ctx.fillRect(-170, -60, 340, 60); ctx.fillStyle = '#3a5068'; ctx.beginPath(); ctx.moveTo(-170, -60); ctx.lineTo(-150, -200); ctx.lineTo(150, -200); ctx.lineTo(170, -60); ctx.fill();
    for (const [cx, c] of [[-90, '#c8a050'], [0, '#7a3e4e'], [90, '#e8e2d6']]) { ctx.fillStyle = c; ctx.fillRect(cx - 60, -80, 110, 30); }
  } else {
    ctx.fillStyle = '#3a5068'; ctx.beginPath(); ctx.roundRect(-80, -220, 160, 220, 16); ctx.fill(); ctx.strokeStyle = '#2a3a4a'; ctx.lineWidth = 4; for (const dx of [-40, 0, 40]) { ctx.beginPath(); ctx.moveTo(dx, -210); ctx.lineTo(dx, -10); ctx.stroke(); }
    ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-30, -250, 60, 12); ctx.fillRect(-30, -250, 8, 32); ctx.fillRect(22, -250, 8, 32);
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-55, 4, 10, 0, Math.PI * 2); ctx.arc(55, 4, 10, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
// Đường quê ra ngoại thành: ruộng, hàng cây, đường nhựa.
function duong(k) {
  cached(k, `duong160|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#90bcd8'); g.addColorStop(1, '#eef0e0'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 720);
    for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? '#5a8a4a' : '#4a7a40'; ctx.beginPath(); ctx.ellipse(i * 180 + 40, 610, 110, 80, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#9ab860'; ctx.fillRect(-50, 640, 2020, 220); ctx.fillStyle = '#8aa850'; for (let r = 0; r < 5; r++) ctx.fillRect(-50, 670 + r * 40, 2020, 4);
    ctx.fillStyle = '#4a4a50'; ctx.fillRect(-50, 860, 2020, 160); ctx.fillStyle = '#e8e4d0'; for (let x = 0; x < 2000; x += 160) ctx.fillRect(x, 935, 90, 8);
    ctx.fillStyle = '#7a9a50'; ctx.fillRect(-50, 1020, 2020, 100);
  });
}
// Ô tô con (nhìn ngang, đầu xe bên trái). (x, y) = mặt đường giữa xe.
function oto(k, x, y, s = 1, spin = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0, 0, 240, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e8ec'; ctx.beginPath(); ctx.moveTo(-250, -30); ctx.quadraticCurveTo(-250, -100, -200, -104); ctx.lineTo(-120, -110); ctx.lineTo(-60, -170); ctx.lineTo(110, -170); ctx.lineTo(170, -110); ctx.lineTo(235, -100); ctx.quadraticCurveTo(250, -60, 245, -30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a5a6a'; ctx.beginPath(); ctx.moveTo(-100, -112); ctx.lineTo(-50, -158); ctx.lineTo(20, -158); ctx.lineTo(20, -112); ctx.fill(); ctx.beginPath(); ctx.moveTo(34, -112); ctx.lineTo(34, -158); ctx.lineTo(100, -158); ctx.lineTo(150, -112); ctx.fill();
  ctx.fillStyle = '#c8c8cc'; ctx.fillRect(-240, -62, 480, 6); ctx.fillStyle = '#f4d070'; ctx.fillRect(-250, -86, 18, 14); ctx.fillStyle = '#c84030'; ctx.fillRect(234, -86, 14, 14);
  for (const wx of [-150, 150]) { ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(wx, -30, 42, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#8a8a90'; ctx.beginPath(); ctx.arc(wx, -30, 20, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#4a4a50'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { const a = spin + i * 2.1; ctx.beginPath(); ctx.moveTo(wx, -30); ctx.lineTo(wx + Math.cos(a) * 20, -30 + Math.sin(a) * 20); ctx.stroke(); } }
  ctx.restore();
}
// Viện dưỡng lão nhìn từ ngoài: nhà 2 tầng, biển xanh, cổng, cây. dusk = chiều tối.
function vienNgoai(k, dusk = false, sign = true) {
  cached(k, `vien160|${dusk}|${sign}|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, dusk ? '#4a4a70' : '#9abcd0'); g.addColorStop(1, dusk ? '#e8a070' : '#eee6d4'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 800);
    for (let i = 0; i < 6; i++) pine(ctx, 100 + i * 360, 720, 280, dusk ? '#2a3030' : '#4a6a50', i + 41, k);
    ctx.fillStyle = dusk ? '#b8a890' : '#e4dccc'; ctx.fillRect(520, 300, 900, 500); ctx.fillStyle = dusk ? '#9a8a74' : '#c8bca8'; ctx.fillRect(500, 280, 940, 30); ctx.fillRect(520, 540, 900, 14);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { ctx.fillStyle = dusk ? (i === 3 && r === 0 ? '#f4c878' : 'rgba(60,70,90,0.8)') : 'rgba(90,110,120,0.7)'; ctx.fillRect(570 + i * 170, 350 + r * 240, 110, 130); }
    if (sign) ctx.fillStyle = '#2e5a8a', ctx.fillRect(700, 200, 540, 76), k.text('VIỆN DƯỠNG LÃO', 970, 238, { size: 44, font: FONT.sans, weight: 800, color: '#f4ecd4' });
    ctx.fillStyle = dusk ? '#6a6a6a' : '#9a9690'; ctx.fillRect(-50, 800, 2020, 400); ctx.fillStyle = dusk ? '#7a7670' : '#b4aea4'; ctx.fillRect(840, 800, 240, 400);
    ctx.fillStyle = dusk ? '#8a7a68' : '#c8bea8'; ctx.fillRect(760, 640, 60, 200); ctx.fillRect(1100, 640, 60, 200); ctx.fillRect(-50, 740, 810, 100); ctx.fillRect(1160, 740, 900, 100);
  });
}
// Phòng viện dưỡng lão (như 153): tường xanh nhạt, cửa sổ, giường sắt.
function phongVien(k, dusk = false) {
  cached(k, `phongvien160|${dusk}|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#b8c8c0'; ctx.fillRect(-50, -50, 2020, 1000); ctx.fillStyle = '#9aaaa2'; ctx.fillRect(-50, 560, 2020, 340);
    ctx.fillStyle = '#7a6a58'; ctx.fillRect(-50, 900, 2020, 300);
    ctx.fillStyle = '#f4ecd4'; ctx.fillRect(1180, 160, 460, 380); ctx.fillStyle = dusk ? '#e8b080' : '#d8ecf0'; ctx.fillRect(1200, 180, 420, 340);
    ctx.fillStyle = dusk ? '#6a6a4a' : '#9ab48a'; ctx.beginPath(); ctx.ellipse(1330, 470, 140, 80, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(1520, 430, 120, 90, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4ecd4'; ctx.fillRect(1405, 160, 12, 380); ctx.fillRect(1180, 345, 460, 12);
    ctx.fillStyle = dusk ? 'rgba(255,200,140,0.3)' : 'rgba(255,250,230,0.35)'; ctx.beginPath(); ctx.moveTo(1200, 520); ctx.lineTo(1620, 520); ctx.lineTo(1500, 900); ctx.lineTo(900, 900); ctx.fill();
    ctx.fillStyle = '#e8e8e4'; ctx.fillRect(160, 700, 620, 110); ctx.fillStyle = '#6a7a8a'; ctx.fillRect(160, 690, 620, 24); ctx.fillStyle = '#dcdcd4'; ctx.beginPath(); ctx.ellipse(250, 690, 80, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a9494'; ctx.fillRect(150, 560, 16, 340); ctx.fillRect(770, 640, 16, 260);
  });
}
// Phòng làm việc ban đêm: tường tối, cửa sổ đêm, đèn bàn.
function phongDem(k) {
  cached(k, `phongdem160|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#2a2a34'; ctx.fillRect(-50, -50, 2020, 900); ctx.fillStyle = '#1e1a18'; ctx.fillRect(-50, 850, 2020, 300);
    ctx.fillStyle = '#0c1424'; ctx.fillRect(1260, 180, 320, 300); ctx.fillStyle = '#3a3a44'; ctx.fillRect(1412, 180, 10, 300); ctx.fillRect(1260, 325, 320, 10);
    ctx.fillStyle = '#e8e4d0'; ctx.beginPath(); ctx.arc(1480, 240, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a3a2a'; for (let i = 0; i < 4; i++) ctx.fillRect(300, 200 + i * 120, 360, 14);
    for (let i = 0; i < 18; i++) { ctx.fillStyle = ['#8a4a3a', '#3a5a6a', '#6a6a4a', '#5a3a5a'][i % 4]; ctx.fillRect(310 + (i % 6) * 56, 130 + Math.floor(i / 6) * 120, 40, 70); }
  });
  const { ctx } = k, g = ctx.createRadialGradient(760, 700, 20, 760, 700, 700); g.addColorStop(0, 'rgba(255,200,120,0.45)'); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 1200);
}
// Bàn làm việc + đèn bàn + giấy tờ (vẽ SAU người ngồi để mặt bàn che chân).
function banLamViec(k) {
  const { ctx } = k;
  ctx.fillStyle = '#5a3e26'; ctx.fillRect(560, 780, 760, 26); ctx.fillStyle = '#4a321e'; ctx.fillRect(580, 806, 26, 200); ctx.fillRect(1274, 806, 26, 200); ctx.fillRect(606, 806, 668, 90);
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(820 + i * 70, 772); ctx.rotate(-0.1 + i * 0.07); ctx.fillStyle = '#ece6d6'; ctx.fillRect(-60, -10, 120, 12); ctx.restore(); }
  ctx.fillStyle = '#2a2a2a'; ctx.fillRect(660, 700, 12, 80); ctx.fillRect(630, 772, 70, 10); ctx.fillStyle = '#c8a040'; ctx.beginPath(); ctx.moveTo(620, 700); ctx.lineTo(720, 700); ctx.lineTo(690, 650); ctx.lineTo(650, 650); ctx.fill();
}
// Ghế tựa (vẽ trước người): mặt ghế ~0.2·cao.
function ghe(k, x, yF, h, dir) { const { ctx } = k, sy = yF - h * 0.2, w = h * 0.3; ctx.fillStyle = '#8a5a34'; ctx.fillRect(x - w / 2, sy, w, 16); ctx.fillStyle = '#6a4226'; ctx.fillRect(x - w / 2 + 6, sy + 16, 12, yF - sy - 16); ctx.fillRect(x + w / 2 - 18, sy + 16, 12, yF - sy - 16); const bx = x - dir * w * 0.45; ctx.fillRect(bx - 7, sy - h * 0.3, 14, h * 0.3 + (yF - sy)); ctx.fillStyle = '#8a5a34'; ctx.fillRect(bx - 10, sy - h * 0.3, 20, 40); }
// Lịch bloc tờ Mùng 1 Tết.
function lich(k, x, y, s, p = 1) {
  const { ctx } = k; ctx.save(); ctx.globalAlpha = p; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = '#f4efe2'; ctx.fillRect(-220, -280, 440, 560); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#b8261e'; ctx.fillRect(-220, -280, 440, 110); ctx.fillStyle = '#e8c048'; ctx.fillRect(-220, -176, 440, 6);
  ctx.restore(); ctx.save(); ctx.globalAlpha = p; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.03);
  k.text('THÁNG GIÊNG', 0, -225, { size: 44, font: FONT.sans, weight: 800, color: '#f8e8b0' });
  k.text('1', 0, 10, { size: 260, font: FONT.serif, weight: 800, color: '#b8261e' });
  k.text('MÙNG MỘT TẾT', 0, 200, { size: 46, font: FONT.sans, weight: 800, color: '#3a2a20' });
  ctx.restore();
}
// Hợp đồng viện dưỡng lão 10 năm: giấy A4, dấu đỏ, chữ ký.
function hopDong(k, x, y, s, p = 1) {
  const { ctx } = k; ctx.save(); ctx.globalAlpha = p; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = '#f2eee4'; ctx.fillRect(-300, -380, 600, 760); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#8a8680'; for (let i = 0; i < 10; i++) ctx.fillRect(-240, -130 + i * 34, 480 - (i % 3) * 60, 8);
  ctx.strokeStyle = 'rgba(190,30,30,0.85)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(150, 280, 70, 0, Math.PI * 2); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(150, 280, 54, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#1e2a6a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-220, 290); ctx.bezierCurveTo(-180, 230, -150, 330, -110, 270); ctx.bezierCurveTo(-80, 230, -60, 300, -20, 280); ctx.stroke();
  ctx.restore(); ctx.save(); ctx.globalAlpha = p; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.03);
  k.text('HỢP ĐỒNG', 0, -300, { size: 64, font: FONT.serif, weight: 800, color: '#1a1a1a' });
  k.text('10 NĂM', 0, -215, { size: 70, font: FONT.serif, weight: 800, color: '#b8261e' });
  ctx.restore();
}
// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.4)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, light: o.light ?? L.lamp }); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
const anhThoAnh = (k, cx, cy, s) => bust(k, cx, cy - 4, s * 0.9, { ...ANH, face: 'calm', turn: 0.1, light: L.day });
const thoNen = (k) => { den(k, '#1a1210'); banTho(k, 960, 940, { watch: false, empty: true, photo: anhThoAnh }); };

export default {
  meta: {
    title: 'Cả họ chửi anh tôi bất hiếu #shorts',
    description: 'Anh là con trai duy nhất, nhà rộng, có tiền. Vậy mà một sáng, anh xếp đồ của mẹ vào va li, chở mẹ vào viện dưỡng lão. Mẹ khóc, anh không quay lại. Ba tháng sau, chính những người chửi anh đến thắp hương cho anh.\n\nTruyện hư cấu.',
    tags: ['viện dưỡng lão', 'con bất hiếu', 'chuyện gia đình', 'chuyện cảm động', 'drama gia đình', 'chuyện éo le', 'shorts', 'chuyện nhà bên'],
    hashtags: ['chuyengiadinh', 'chuyencamdong', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    voices: { anh: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { vienNgoai(k, false, false); nguoi(k, 1150, 980, 520, { ...ME, turn: -0.4, pose: 'cover', face: 'cry', tears: 1, light: L.day }); vali(k, 1290, 990, 0.7); nguoi(k, 760, 1050, 680, { ...ANH, turn: -0.5, bodyTurn: -0.6, face: 'blank', light: L.day }); }, 980)(k);
    grade(k, 'mist', [], { vig: 0.45 });
    vl(k, 'CẢ HỌ CHỬI', 290, 0, { size: 100 }); vl(k, 'ANH TÔI BẤT HIẾU', 410, 0, { size: 92, color: PAL.amber });
  },
  scenes: [
    { // hook nghịch lý: bị chửi bất hiếu → được thắp hương
      say: '{a}Cả họ chửi anh tôi bất hiếu, vì gửi mẹ vào viện dưỡng lão. {b}Ba tháng sau, chính những người ấy đến thắp hương cho anh.',
      sfx: [['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) {
          V((k) => { phongAn(k, {}); nguoi(k, 640, 1040, 600, { ...HO1, turn: 0.4, pose: 'point', face: 'angry', talk: 0.7, light: L.lamp }); nguoi(k, 980, 1040, 600, { ...HO2, turn: 0.2, pose: 'cross', face: 'suspicious', light: L.lamp }); nguoi(k, 1300, 1040, 570, { ...HO3, turn: -0.3, pose: 'hold', face: 'angry', talk: 0.5, light: L.lamp }); })(k);
          grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'ĐỨA CON BẤT HIẾU', 330, 'a', { size: 86 }); return;
        }
        V((k) => { den(k, '#1a1210'); banTho(k, 960, 940, { watch: false, empty: true, photo: anhThoAnh }); nguoi(k, 640, 1050, 600, { ...HO1, turn: 0.6, bodyTurn: 0.5, pose: 'hold', face: 'sad', lookY: -0.2, light: L.lamp }); nguoi(k, 1290, 1050, 590, { ...HO2, turn: -0.6, bodyTurn: -0.5, pose: 'hold', face: 'sad', light: L.lamp }); })(k);
        grade(k, 'warm', [{ x: 960, y: 560, r: 500 }], { vig: 0.5 }); vl(k, 'THẮP HƯƠNG CHO ANH', 330, 'b', { size: 80, color: PAL.amber });
      },
    },
    { // dựng "ác": nhà rộng → va li → chở đi → mẹ khóc → họ hàng phán
      say: '{a}Anh là con trai duy nhất, nhà rộng, có tiền. {b}Vậy mà một sáng, anh xếp đồ của mẹ vào va li, chở mẹ đi. {c}Mẹ khóc, anh không quay lại. {d}Họ hàng nói: nuôi con trai để làm gì.',
      sfx: [['click', 'b', 0.3], ['whoosh', ['b', 2.2], 0.3], ['snap', 'd', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { nhaTo(k); nguoi(k, 960, 1010, 620, { ...ANH, turn: 0.2, pose: 'pocket', face: 'calm', light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'NHÀ RỘNG, CÓ TIỀN', 330, 'a', { size: 86 }); return; }
        if (!after(k, 'b', 2.2)) { V((k) => { phongNgu(k); nguoi(k, 720, 1000, 560, { ...ME, sit: true, turn: 0.5, pose: 'hold', face: 'sad', look: 0.4, light: L.day }); vali(k, 1030, 1000, 1, 1); nguoi(k, 1260, 1010, 620, { ...ANH, turn: -0.45, pose: 'hold', face: 'blank', lookY: 0.5, light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'XẾP ĐỒ VÀO VA LI', 330, 'b', { size: 86 }); return; }
        if (!after(k, 'c')) { const u = k.t - k.cue('b', 2.2); V((k) => { duong(k); oto(k, 1340 - u * 220, 960, 1.1, -u * 12); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'CHỞ MẸ ĐI', 330, k.cue('b', 2.2), { size: 92 }); return; }
        if (!after(k, 'd')) { const u = k.t - k.cue('c'); V((k) => { vienNgoai(k); nguoi(k, 1180, 980, 520, { ...ME, turn: -0.4, pose: 'cover', face: 'cry', tears: 1, light: L.day }); nguoi(k, 860 - u * 60, 1050, 680, { ...ANH, turn: -0.6, walk: u * 5, face: 'blank', light: L.day }); }, 960)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'ANH KHÔNG QUAY LẠI', 330, 'c', { size: 82, color: PAL.amber }); return; }
        V((k) => { phongAn(k, {}); nguoi(k, 760, 1040, 600, { ...HO2, turn: 0.5, pose: 'cover', face: 'suspicious', look: 0.7, talk: 0.6, light: L.lamp }); nguoi(k, 1150, 1040, 570, { ...HO3, turn: -0.5, pose: 'cross', face: 'angry', look: -0.6, light: L.lamp }); })(k);
        grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'NUÔI CON TRAI LÀM GÌ', 330, 'd', { size: 76 });
      },
    },
    { // gài: anh gầy rộc
      say: '{a}Dạo ấy anh gầy rộc đi. Tôi tưởng vì làm ăn thua lỗ.',
      draw(k) {
        if (!after(k, 'a', 1.8)) { can(k, ANH_GAY, phongDem, { face: 'blank', turn: 0.2, lookY: 0.3, light: L.lamp }); vl(k, 'ANH GẦY RỘC ĐI', 330, 'a', { size: 86 }); return; }
        V((k) => { phongDem(k); ghe(k, 940, 1000, 600, -1); nguoi(k, 940, 1000, 600, { ...ANH_GAY, sit: true, turn: -0.2, pose: 'think', face: 'sad', lookY: 0.5, light: L.lamp }); banLamViec(k); })(k);
        grade(k, 'warm', [{ x: 670, y: 700, r: 420 }], { vig: 0.55 }); vl(k, 'TƯỞNG LÀM ĂN THUA LỖ', 330, k.cue('a', 1.8), { size: 76 });
      },
    },
    { // lật bằng hệ quả + vật chứng
      say: '{a}Ba tháng sau, anh mất. Ung thư gan, giai đoạn cuối. Anh biết từ trước Tết. {b}Hợp đồng viện dưỡng lão của mẹ, anh đã đóng trước mười năm.',
      sfx: [['heartbeat', 'a', 0.3], ['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'a', 3.4)) { V(thoNen)(k); grade(k, 'warm', [{ x: 960, y: 560, r: 500 }], { vig: 0.5 }); vl(k, 'BA THÁNG SAU, ANH MẤT', 330, 'a', { size: 76 }); return; }
        if (!after(k, 'b')) { den(k, '#16100c'); lich(k, 540, 880, 1.3, k.at(k.cue('a', 3.4), 0.5)); grade(k, 'warm', [{ x: 540, y: 860, r: 600 }], { vig: 0.5 }); vl(k, 'ANH BIẾT TỪ TRƯỚC TẾT', 330, k.cue('a', 3.4), { size: 76 }); return; }
        den(k, '#16100c'); hopDong(k, 540, 880, 1.15, k.at('b', 0.6)); grade(k, 'warm', [{ x: 540, y: 860, r: 600 }], { vig: 0.5 });
        vl(k, 'ĐÓNG TRƯỚC MƯỜI NĂM', 330, 'b', { size: 80, color: PAL.amber });
      },
    },
    { // lời anh (thư): lý do ngược đời
      say: [{ v: 'anh', text: '{a}Mẹ đã tiễn bố rồi.' }, { v: 'anh', text: '{b}Con không muốn mẹ phải nhìn con nằm một chỗ.' }, { v: 'anh', text: '{c}Rồi lại tiễn thêm con nữa.' }],
      sfx: [['heartbeat', 'c', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { can(k, ANH_GAY, phongDem, { face: 'sad', turn: 0.2, talk: 0.55, lookY: 0.4 }); taiHien(k, 0.6); vl(k, '"MẸ ĐÃ TIỄN BỐ RỒI"', 330, 'a', { size: 80 }); return; }
        if (!after(k, 'c')) { V((k) => { phongVien(k); ghe(k, 1150, 1000, 560, -1); nguoi(k, 1150, 1000, 560, { ...ME, sit: true, turn: 0.6, pose: 'hold', face: 'sad', look: 0.5, light: L.day }); }, 1150)(k); taiHien(k, 0.6); vl(k, '"KHÔNG MUỐN MẸ NHÌN"', 330, 'b', { size: 70 }); return; }
        can(k, ANH_GAY, phongDem, { face: 'cry', tears: 0.9, turn: 0.1, talk: 0.55 }); taiHien(k, 0.6);
        vl(k, '"TIỄN THÊM CON NỮA"', 330, 'c', { size: 82, color: PAL.amber });
      },
    },
    { // chốt hy sinh
      say: '{a}Anh chọn làm đứa con bất hiếu trong mắt cả họ, {b}để mẹ không phải nhìn đứa con trai duy nhất của mình ra đi.',
      tail: 0.8,
      draw(k) {
        if (!after(k, 'b')) { V((k) => { vienNgoai(k, true); nguoi(k, 900, 1050, 660, { ...ANH_GAY, turn: 0.6, bodyTurn: 0.3, pose: 'pocket', face: 'sad', lookY: -0.3, light: L.dusk }); }, 1000)(k); grade(k, 'dusk', [{ x: 1080, y: 420, r: 260 }], { vig: 0.5 }); vl(k, 'ĐỨA CON BẤT HIẾU', 330, 'a', { size: 86 }); return; }
        V((k) => { phongVien(k, true); ghe(k, 1150, 1000, 560, -1); nguoi(k, 1150, 1000, 560, { ...ME, sit: true, turn: 0.7, pose: 'hold', face: 'calm', look: 0.6, lookY: -0.2, light: L.dusk }); }, 1150)(k);
        grade(k, 'dusk', [{ x: 1410, y: 350, r: 420 }], { vig: 0.5 }); vl(k, 'ĐỂ MẸ KHÔNG PHẢI TIỄN', 330, 'b', { size: 76, color: PAL.amber });
      },
    },
  ],
};
