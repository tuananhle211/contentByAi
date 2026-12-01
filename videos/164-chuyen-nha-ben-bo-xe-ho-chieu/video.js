// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập 164 (23/11/2026): Bố xé hộ chiếu của tôi.
// Công thức + lời đọc: channel/chuyen-nha-ben-kich-ban.md §164 (giữ nguyên chữ; thêm vài mốc phụ {a2}{d2}… chỉ để cắt hình, không đổi lời).
// Giọng: tôi (con trai, người kể) minh_quan · bố default.
// Sổ dữ kiện: một tuần trước ngày bay đi làm việc ở nước ngoài, bố xé hộ chiếu, ném vào bếp · nhà vay 200 triệu đóng cho công ty môi giới
// · mẹ khóc, tôi đập cửa bỏ đi, xóm bảo bố điên · gài: hôm trước đó bố lên thành phố cả ngày, về hút thuốc đến sáng (s3)
// · ba tháng sau 12 người cùng đợt bị bán sang khu lừa đảo bên kia biên giới, nhà họ gom tiền chuộc.
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { phongAn, banAn, grade, taiHien, pine } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const TOI = { body: 'man', skin: '#e2bc98', eyes: '#2e2420', hair: 'curtain', hairColor: '#1a1414', layers: [{ type: 'tee', color: '#e8e2d6' }, { type: 'denim', color: '#3e6a9a', open: 1 }], bottom: { type: 'jeans', color: '#2f3d58' }, shoes: { type: 'sneakers', color: '#ece7dc' }, phase: 4.4 };
const BO = { body: 'old', skin: '#cfa07c', eyes: '#2e2420', hair: 'old', hairColor: '#7e7a74', stubble: true, wrinkles: true, layers: [{ type: 'shirt', color: '#5e6a4a' }], bottom: { type: 'slacks', color: '#2e2c28' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 1.1 };
const ME = { body: 'oldW', skin: '#ddb898', eyes: '#2a1e18', hair: 'bun', hairColor: '#3a3430', wrinkles: true, layers: [{ type: 'blouse', color: '#8a4a5a' }], bottom: { type: 'slacks', color: '#24222a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 2.6 };
const XOM1 = { body: 'woman', skin: '#d8b090', eyes: '#2a1e18', hair: 'bun', hairColor: '#2a2420', layers: [{ type: 'blouse', color: '#6a8a9a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 5.1 };
const XOM2 = { body: 'oldW', skin: '#d8b090', eyes: '#2a1e18', hair: 'old', hairColor: '#8a8680', layers: [{ type: 'blouse', color: '#8a6a4a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 6.3 };
const BA_KIA = { body: 'oldW', skin: '#d4ac8c', eyes: '#2a1e18', hair: 'bun', hairColor: '#6a6660', wrinkles: true, layers: [{ type: 'blouse', color: '#4a6a7a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 3.3 };
const ONG_KIA = { body: 'old', skin: '#c89c78', eyes: '#2a1e18', hair: 'short', hairColor: '#5a5650', layers: [{ type: 'shirt', color: '#8a8478' }], bottom: { type: 'slacks', color: '#2e2c28' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 0.7 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// Cổng nhà: tường gạch, cổng sắt xanh, ban ngày.
function congNha(k) {
  cached(k, `cong164|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#9ab0c0'); g.addColorStop(1, '#e8d4b0'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 800);
    for (let i = 0; i < 5; i++) pine(ctx, 200 + i * 380, 640, 300, '#4a5a50', i + 31, k);
    ctx.fillStyle = '#7a7470'; ctx.fillRect(-50, 640, 2020, 500); ctx.fillStyle = '#9a9288'; ctx.fillRect(-50, 900, 2020, 300);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 30; c++) { ctx.fillStyle = (r + c) % 3 ? '#a8664a' : '#985a40'; ctx.fillRect(c * 70 + (r % 2) * 35 - 40, 520 + r * 30, 66, 26); }
    ctx.fillStyle = '#2a2622'; ctx.fillRect(-50, 505, 2020, 18);
    ctx.fillStyle = '#8a8278'; ctx.fillRect(700, 420, 70, 480); ctx.fillRect(1150, 420, 70, 480);
    ctx.fillStyle = '#3e7a7a'; ctx.fillRect(770, 470, 60, 430); ctx.fillRect(1090, 470, 60, 430);
  });
}
// Bếp củi: tường gạch tối, bếp đắp đỏ lửa.
function bep(k) {
  cached(k, `bep164|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#2a2220'; ctx.fillRect(-50, -50, 2020, 1200);
    for (let r = 0; r < 22; r++) for (let c = 0; c < 30; c++) { ctx.fillStyle = (r + c) % 4 ? '#3a2a24' : '#34241e'; ctx.fillRect(c * 70 + (r % 2) * 35 - 40, r * 42, 66, 38); }
    ctx.fillStyle = '#1a1410'; ctx.fillRect(-50, 900, 2020, 300);
    ctx.fillStyle = '#5a4a3a'; ctx.fillRect(400, 760, 420, 140); ctx.fillStyle = '#1a0e08'; ctx.fillRect(470, 800, 120, 80); ctx.fillRect(650, 800, 120, 80);
    ctx.fillStyle = '#2a2a2a'; ctx.beginPath(); ctx.ellipse(530, 760, 80, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(450, 700, 160, 60);
    ctx.fillStyle = '#6a5034'; for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(880 + i * 22, 900); ctx.rotate(-0.08 * i); ctx.fillRect(0, -16, 140, 14); ctx.restore(); }
  });
  const { ctx } = k, f = 0.8 + Math.sin(k.gt * 9) * 0.1 + Math.sin(k.gt * 23) * 0.06;
  ctx.fillStyle = `rgba(255,${120 + f * 40},40,${f})`; ctx.beginPath(); ctx.ellipse(530, 860, 46, 22 * f, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(710, 860, 40, 20 * f, 0, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createRadialGradient(620, 840, 20, 620, 840, 700); g.addColorStop(0, `rgba(255,150,60,${0.35 * f})`); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(-50, 200, 2020, 1000);
}
// Lửa liếm lên (vẽ đè lên hộ chiếu trong cửa bếp).
function lua(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 5; i++) { const h = 50 + Math.sin(k.gt * (8 + i) + i) * 14, dx = -40 + i * 20; ctx.fillStyle = i % 2 ? 'rgba(255,200,70,0.9)' : 'rgba(255,120,40,0.85)'; ctx.beginPath(); ctx.moveTo(dx - 14, 0); ctx.quadraticCurveTo(dx - 10, -h * 0.6, dx + Math.sin(k.gt * 6 + i) * 6, -h); ctx.quadraticCurveTo(dx + 10, -h * 0.6, dx + 14, 0); ctx.fill(); }
  ctx.restore();
}
// Hộ chiếu bìa đỏ sẫm. tear 0..1 = xé đôi (hai nửa tách ra), burn 0..1 = cháy sém.
function hoChieu(k, x, y, s = 1, rot = 0, o = {}) {
  const { ctx } = k, p = o.tear ?? 0;
  const face = () => {
    ctx.fillStyle = '#5a1418'; ctx.beginPath(); ctx.roundRect(-90, -125, 180, 250, 10); ctx.fill();
    ctx.strokeStyle = '#3a0c10'; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = '#d8b45a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -5, 34, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#d8b45a'; ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 0.8; ctx.lineTo(Math.cos(a) * 20, -5 + Math.sin(a) * 20); } ctx.fill();
    k.text('HỘ CHIẾU', 0, -82, { size: 26, font: FONT.serif, weight: 800, color: '#d8b45a' });
    k.text('PASSPORT', 0, 72, { size: 20, font: FONT.sans, weight: 700, color: '#d8b45a' });
    if (o.burn) { ctx.fillStyle = `rgba(20,8,4,${0.85 * o.burn})`; ctx.beginPath(); ctx.ellipse(-20, 60, 110 * o.burn + 10, 80 * o.burn + 10, 0.3, 0, Math.PI * 2); ctx.fill(); }
  };
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 14;
  if (!p) { face(); ctx.restore(); return; }
  const jag = []; for (let i = 0; i <= 10; i++) jag.push([(i % 2 ? 9 : -9) + Math.sin(i * 2.1) * 5, -130 + i * 26]);
  for (const side of [-1, 1]) {
    ctx.save(); ctx.translate(side * p * 70, p * 14 * side); ctx.rotate(side * p * 0.35);
    ctx.beginPath(); ctx.moveTo(side * 100, -135); for (const q of jag) ctx.lineTo(q[0], q[1]); ctx.lineTo(side * 100, 135); ctx.closePath();
    ctx.shadowColor = 'transparent'; ctx.clip(); face();
    ctx.fillStyle = '#efe6d0'; for (const q of jag) ctx.fillRect(q[0] - 3, q[1] - 13, 6, 26);
    ctx.restore();
  }
  ctx.restore();
}
// Giấy vay tiền 200 triệu (cận, nền bàn gỗ).
function giayVay(k, p = 1) {
  const { ctx } = k;
  ctx.fillStyle = '#5a3a26'; ctx.fillRect(-50, -50, 2020, 1200); ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 14; i++) ctx.fillRect(-50, 40 + i * 80, 2020, 3);
  ctx.save(); ctx.globalAlpha = p; ctx.translate(940, 600); ctx.rotate(-0.05); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = '#f2ecdc'; ctx.fillRect(-330, -380, 660, 760); ctx.shadowColor = 'transparent';
  k.text('GIẤY VAY TIỀN', 0, -300, { size: 52, font: FONT.serif, weight: 800, color: '#1e1e22' });
  ctx.fillStyle = 'rgba(40,40,50,0.35)'; for (let i = 0; i < 4; i++) ctx.fillRect(-270, -220 + i * 40, 540 - (i % 2) * 90, 7);
  k.text('Số tiền vay:', -270, -40, { size: 34, font: FONT.sans, weight: 600, color: '#2a2a30', align: 'left' });
  k.text('200.000.000 đ', 0, 40, { size: 70, font: FONT.sans, weight: 800, color: '#a8281e' });
  ctx.fillStyle = 'rgba(40,40,50,0.35)'; for (let i = 0; i < 3; i++) ctx.fillRect(-270, 130 + i * 40, 540 - (i % 2) * 120, 7);
  ctx.strokeStyle = 'rgba(190,40,40,0.75)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(170, 280, 70, 0, Math.PI * 2); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(170, 280, 56, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(30,40,90,0.85)'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i < 30; i++) ctx.lineTo(-250 + i * 6, 290 + Math.sin(i * 0.9) * 16); ctx.stroke();
  ctx.restore();
}
// Thẻ tin tức.
function theTin(k, p = 1) {
  const { ctx } = k;
  ctx.save(); ctx.globalAlpha = p; ctx.translate(960, 560); ctx.scale(0.94 + 0.06 * p, 0.94 + 0.06 * p);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillStyle = '#f4f1ea'; ctx.fillRect(-420, -330, 840, 660); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#b3201e'; ctx.fillRect(-420, -330, 840, 70); k.text('TIN NÓNG', -390, -296, { size: 36, font: FONT.sans, weight: 800, color: '#fff', align: 'left' });
  // ảnh minh hoạ: đồi núi biên giới, hàng rào
  ctx.save(); ctx.beginPath(); ctx.rect(-390, -240, 780, 300); ctx.clip();
  const g = ctx.createLinearGradient(0, -240, 0, 60); g.addColorStop(0, '#8a98a4'); g.addColorStop(1, '#c8c0b0'); ctx.fillStyle = g; ctx.fillRect(-390, -240, 780, 300);
  ctx.fillStyle = '#4a5a4e'; ctx.beginPath(); ctx.moveTo(-390, -40); ctx.quadraticCurveTo(-200, -170, 0, -60); ctx.quadraticCurveTo(200, -190, 390, -70); ctx.lineTo(390, 60); ctx.lineTo(-390, 60); ctx.fill();
  ctx.fillStyle = '#34403a'; ctx.beginPath(); ctx.moveTo(-390, 20); ctx.quadraticCurveTo(0, -60, 390, 10); ctx.lineTo(390, 60); ctx.lineTo(-390, 60); ctx.fill();
  ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 4; for (let x = -380; x < 390; x += 60) { ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x, -10); ctx.stroke(); } for (const yy of [0, 20, 40]) { ctx.beginPath(); ctx.moveTo(-390, yy); ctx.lineTo(390, yy); ctx.stroke(); }
  ctx.restore();
  k.text('12 NGƯỜI BỊ BÁN', 0, 140, { size: 72, font: FONT.serif, weight: 800, color: '#1a1a1a' });
  k.text('QUA BIÊN GIỚI', 0, 230, { size: 72, font: FONT.serif, weight: 800, color: '#b3201e' });
  ctx.fillStyle = 'rgba(40,40,50,0.3)'; ctx.fillRect(-300, 290, 600, 7);
  ctx.restore();
}
// Sân nhà đêm: tường nhà, cửa sáng đèn, trăng, chậu cây. dawn 0..1 = trời hửng.
function sanDem(k, dawn = 0) {
  cached(k, `san164|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, '#0a0e1a'); g.addColorStop(1, '#283048'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 600);
    ctx.fillStyle = '#e8e4d0'; ctx.beginPath(); ctx.arc(1330, 250, 30, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 6; i++) pine(ctx, 100 + i * 360, 500, 160 + k.rand(i + 7) * 60, '#10141c', i + 60, k);
    ctx.fillStyle = '#4a4440'; ctx.fillRect(-50, 300, 2020, 600); ctx.fillStyle = '#3a3430'; ctx.fillRect(-50, 280, 2020, 30);
    ctx.fillStyle = '#ffd890'; ctx.fillRect(600, 420, 220, 420); ctx.fillStyle = '#5a3a26'; ctx.fillRect(590, 410, 240, 12); ctx.fillRect(590, 410, 12, 430); ctx.fillRect(818, 410, 12, 430);
    const gl = ctx.createRadialGradient(710, 700, 20, 710, 760, 600); gl.addColorStop(0, 'rgba(255,210,140,0.35)'); gl.addColorStop(1, 'rgba(255,210,140,0)'); ctx.fillStyle = gl; ctx.fillRect(100, 300, 1300, 800);
    ctx.fillStyle = '#2a2a30'; ctx.fillRect(-50, 840, 2020, 400); ctx.fillStyle = '#34343a'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 180 - 40, 840, 4, 400);
    for (const x of [1500, 1640]) { ctx.fillStyle = '#6a3a2a'; ctx.beginPath(); ctx.moveTo(x - 40, 840); ctx.lineTo(x + 40, 840); ctx.lineTo(x + 30, 780); ctx.lineTo(x - 30, 780); ctx.fill(); ctx.fillStyle = '#1e3a26'; ctx.beginPath(); ctx.arc(x, 750, 50, 0, Math.PI * 2); ctx.fill(); }
  });
  if (dawn > 0) { const { ctx } = k; ctx.save(); ctx.globalAlpha = dawn; const g = ctx.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, 'rgba(120,140,190,0.8)'); g.addColorStop(1, 'rgba(255,180,140,0.8)'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 340); ctx.restore(); }
}
// Phố thành phố ban ngày.
function thanhPho(k) {
  cached(k, `pho164|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#a8bccc'); g.addColorStop(1, '#e8e0cc'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 800);
    const cols = ['#c8b8a0', '#a8b4bc', '#d8c8a8', '#b8a898', '#9aa8a0', '#d0bca8'];
    for (let i = 0; i < 12; i++) { const x = -40 + i * 170, w = 160, h = 300 + k.rand(i + 3) * 380, top = 760 - h; ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(x, top, w, h); ctx.fillStyle = 'rgba(40,60,80,0.45)'; for (let r = 0; top + 30 + r * 60 < 700; r++) for (let c = 0; c < 3; c++) ctx.fillRect(x + 18 + c * 48, top + 30 + r * 60, 30, 36); }
    ctx.fillStyle = '#b0a898'; ctx.fillRect(-50, 760, 2020, 140); ctx.fillStyle = '#5a5a60'; ctx.fillRect(-50, 900, 2020, 300); ctx.fillStyle = '#e8e4d8'; for (let x = 0; x < 2000; x += 160) ctx.fillRect(x, 1040, 90, 10);
    for (const x of [300, 1100, 1700]) { ctx.fillStyle = '#3a3a3a'; ctx.fillRect(x, 520, 8, 380); ctx.fillRect(x - 40, 520, 48, 8); }
  });
}
// Ghế gỗ dài (vẽ trước người): mặt ghế ở ~0.2·cao trên chân.
function ghe(k, x, yF, h, w = 0.7) { const { ctx } = k, sy = yF - h * 0.27, W = h * w; ctx.fillStyle = '#6a4226'; ctx.fillRect(x - W / 2 + 14, sy + 14, 14, yF - sy - 14); ctx.fillRect(x + W / 2 - 28, sy + 14, 14, yF - sy - 14); ctx.fillStyle = '#8a5a34'; ctx.fillRect(x - W / 2, sy, W, 18); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(x - W / 2, sy + 14, W, 4); }
// Điếu thuốc ở tay (pose r: 'chin'). r = kết quả nguoi(), m = hướng quay thân.
function thuoc(k, r, m, a = 1) {
  const { ctx } = k, hx = r.head[0] + m * r.R * 0.32, hy = r.head[1] + r.R * 1.15;
  const tx = hx + m * r.R * 0.75, ty = hy - r.R * 0.05;
  ctx.save(); ctx.globalAlpha = a;
  ctx.strokeStyle = '#f2eee6'; ctx.lineWidth = r.R * 0.13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx + m * r.R * 0.2, hy); ctx.lineTo(tx, ty); ctx.stroke();
  const f = 0.7 + Math.sin(k.gt * 3) * 0.3; ctx.fillStyle = `rgba(255,${90 + f * 60},40,1)`; ctx.beginPath(); ctx.arc(tx, ty, r.R * 0.09, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createRadialGradient(tx, ty, 0, tx, ty, r.R * 0.6); g.addColorStop(0, `rgba(255,140,60,${0.35 * f})`); g.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g; ctx.fillRect(tx - r.R, ty - r.R, r.R * 2, r.R * 2);
  ctx.strokeStyle = 'rgba(210,214,224,0.35)'; ctx.lineWidth = r.R * 0.06; ctx.beginPath(); for (let j = 0; j < 18; j++) ctx.lineTo(tx + Math.sin(k.gt * 1.4 + j * 0.5) * r.R * (0.05 + j * 0.02), ty - j * r.R * 0.12); ctx.stroke();
  ctx.restore();
}
// Bố ngồi ghế hút thuốc ngoài sân. o.son = vẽ thêm tôi đứng cạnh.
function boHutThuoc(k, o = {}) {
  sanDem(k, o.dawn ?? 0);
  const x = o.x ?? 1000, P = { ...BO, sit: true, turn: o.turn ?? -0.35, pose: { l: 'down', r: 'chin' }, face: o.face ?? 'sad', talk: o.talk ?? 0, tears: o.tears, lookY: o.lookY ?? 0.2, look: o.look, light: L.night };
  ghe(k, x, 1000, 600);
  const m = (P.bodyTurn ?? P.turn * 0.6) < 0 ? -1 : 1;
  if (o.butts) { const { ctx } = k; for (let i = 0; i < o.butts; i++) { ctx.save(); ctx.translate(x - 160 + k.rand(i + 90) * 300, 1010 + k.rand(i + 91) * 30); ctx.rotate(k.rand(i + 92) * 3); ctx.fillStyle = '#e8e2d6'; ctx.fillRect(-10, -3, 20, 6); ctx.fillStyle = '#d89a50'; ctx.fillRect(4, -3, 6, 6); ctx.restore(); } }
  const r = nguoi(k, x, 1000, 600, P); thuoc(k, r, m);
  if (o.son) nguoi(k, o.sonX ?? 1300, 1010, 640, { ...TOI, turn: -0.5, pose: o.sonPose ?? 'pocket', face: o.son, look: -0.4, lookY: 0.4, light: L.night });
}
// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.4)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, blush: o.blush, light: o.light ?? L.lamp }); if (o.after) o.after(k); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
// Cửa gỗ (trên nền phongAn). shake = rung khi đập.
function cuaGo(k, x, shake = 0) {
  const { ctx } = k, dx = Math.sin(k.gt * 70) * shake * 10;
  ctx.fillStyle = '#2a1c14'; ctx.fillRect(x - 130, 300, 260, 600);
  ctx.save(); ctx.translate(dx, 0); ctx.fillStyle = '#7a4a2a'; ctx.fillRect(x - 112, 318, 224, 582);
  ctx.strokeStyle = '#5a341c'; ctx.lineWidth = 8; ctx.strokeRect(x - 86, 350, 172, 220); ctx.strokeRect(x - 86, 610, 172, 250);
  ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.arc(x - 80, 620, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  if (shake > 0.05) { ctx.save(); ctx.strokeStyle = `rgba(255,240,220,${shake})`; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { const a = -Math.PI * 0.9 + i * 0.36, r0 = 170, r1 = 230; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0 - 140, 600 + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1 - 140, 600 + Math.sin(a) * r1); ctx.stroke(); } ctx.restore(); }
}
// Tiền (cọc tiền polymer) trên bàn.
function tien(k, x, y, n = 3) { const { ctx } = k; for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(x + i * 70, y - (i % 2) * 8); ctx.rotate(-0.1 + i * 0.07); ctx.fillStyle = i % 2 ? '#3a8a9a' : '#b0604a'; ctx.fillRect(-55, -22, 110, 44); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-10, -22, 20, 44); ctx.restore(); } }

export default {
  meta: {
    title: 'Bố xé hộ chiếu của tôi một tuần trước ngày bay #shorts',
    description: 'Một tuần trước ngày tôi bay đi làm việc ở nước ngoài, bố xé hộ chiếu của tôi, ném vào bếp. Nhà tôi vừa vay hai trăm triệu. Cả xóm bảo ông ấy điên.\n\nTruyện hư cấu.',
    tags: ['bố xé hộ chiếu', 'xuất khẩu lao động', 'chuyện bố con', 'chuyện gia đình', 'chuyện cảm động', 'drama gia đình', 'chuyện éo le', 'shorts', 'chuyện nhà bên'],
    hashtags: ['chuyenbocon', 'chuyengiadinh', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    voices: { bo: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { bep(k); hoChieu(k, 620, 780, 0.75, -0.3, { tear: 0.7 }); lua(k, 710, 880, 1.2); nguoi(k, 1060, 1000, 640, { ...BO, turn: -0.5, pose: 'point', face: 'angry', light: L.fire }); }, 840)(k);
    grade(k, 'warm', [{ x: 620, y: 840, r: 600 }], { vig: 0.5 });
    vl(k, 'BỐ XÉ HỘ CHIẾU', 290, 0, { size: 100 }); vl(k, 'TRƯỚC NGÀY TÔI BAY', 410, 0, { size: 88, color: PAL.amber });
  },
  scenes: [
    { // hook nghịch lý: bố xé hộ chiếu → bố cứu mạng tôi
      say: '{a}Một tuần trước ngày tôi bay đi làm việc ở nước ngoài, {a2}bố xé hộ chiếu của tôi. {b}Ba tháng sau, tôi mới biết bố vừa cứu mạng tôi.',
      sfx: [['scratch', 'a2', 0.4], ['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'a2')) { V((k) => { phongAn(k, {}); nguoi(k, 960, 1040, 640, { ...TOI, turn: 0.2, pose: 'hold', face: 'happy', light: L.lamp }); hoChieu(k, 966, 655, 0.42, -0.1); })(k); grade(k, 'warm', [{ x: 960, y: 260, r: 420 }], { vig: 0.5 }); vl(k, 'MỘT TUẦN TRƯỚC NGÀY BAY', 330, 'a', { size: 68 }); return; }
        if (!after(k, 'b')) { V((k) => { phongAn(k, {}); nguoi(k, 960, 1040, 640, { ...BO, turn: 0.15, pose: 'hold', face: 'angry', light: L.lamp }); hoChieu(k, 962, 640, 0.5, 0, { tear: k.at('a2', 0.5) }); })(k); grade(k, 'warm', [{ x: 960, y: 260, r: 420 }], { vig: 0.5 }); vl(k, 'BỐ XÉ HỘ CHIẾU', 330, 'a2', { size: 90, color: PAL.amber }); return; }
        can(k, BO, (k) => sanDem(k), { face: 'sad', turn: -0.25, lookY: 0.3, light: L.night, look2: 'night' });
        vl(k, 'BỐ CỨU MẠNG TÔI', 330, 'b', { size: 88, color: PAL.amber });
      },
    },
    { // dựng "ác": vay 200 triệu, ném vào bếp, mẹ khóc, tôi bỏ đi, xóm phán
      say: '{a}Nhà tôi đã vay hai trăm triệu đóng tiền cho công ty môi giới. {b}Bố xé hộ chiếu, ném vào bếp. {c}Mẹ khóc, tôi đập cửa bỏ đi. {d}Cả xóm bảo: ông ấy điên, {d2}mất trắng hai trăm triệu.',
      sfx: [['cash', 'a', 0.25], ['whoosh', 'b', 0.3], ['bonk', ['c', 0.9], 0.45], ['snap', 'd', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => giayVay(k, k.at('a', 0.4)))(k); grade(k, 'warm', [{ x: 940, y: 600, r: 600 }], { vig: 0.5 }); vl(k, 'VAY 200 TRIỆU', 330, 'a', { size: 92 }); return; }
        if (!after(k, 'c')) {
          const fly = k.at('b', 0.9, 'inOut');
          V((k) => { bep(k); nguoi(k, 1060, 1000, 640, { ...BO, turn: -0.5, pose: 'point', face: 'angry', light: L.fire }); hoChieu(k, k.lerp(860, 700, fly), k.lerp(600, 850, fly) - Math.sin(fly * Math.PI) * 60, 0.4, -0.3 - fly * 2, { tear: 0.6, burn: Math.max(0, fly - 0.6) * 1.5 }); lua(k, 710, 880, 1.2 * Math.min(1, 0.6 + fly)); }, 840)(k);
          grade(k, 'warm', [{ x: 620, y: 840, r: 600 }], { vig: 0.55 }); vl(k, 'NÉM VÀO BẾP', 330, 'b', { size: 96, color: PAL.amber }); return;
        }
        if (!after(k, 'd')) {
          const sh = Math.max(0, 1 - Math.max(0, k.t - k.cue('c', 0.9)) * 2) * (after(k, 'c', 0.9) ? 1 : 0);
          V((k) => { phongAn(k, { dark: true }); cuaGo(k, 1330, sh); nguoi(k, 700, 1040, 590, { ...ME, turn: 0.3, pose: 'cover', face: 'cry', tears: 1, light: L.lamp }); if (!after(k, 'c', 0.9)) nguoi(k, 1130, 1040, 640, { ...TOI, turn: 0.7, walk: k.t * 2.4, pose: 'fists', face: 'angry', light: L.lamp }); }, 1000)(k);
          grade(k, 'warm', [], { vig: 0.55 }); vl(k, 'TÔI ĐẬP CỬA BỎ ĐI', 330, 'c', { size: 80 }); return;
        }
        if (!after(k, 'd2')) { V((k) => { congNha(k); nguoi(k, 760, 1000, 600, { ...XOM1, turn: 0.5, pose: 'cover', face: 'suspicious', look: 0.7, light: L.day }); nguoi(k, 1120, 1000, 560, { ...XOM2, turn: -0.5, pose: 'cross', face: 'suspicious', talk: 0.6, look: -0.7, light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, '"ÔNG ẤY ĐIÊN"', 330, 'd', { size: 96 }); return; }
        can(k, XOM2, (k) => congNha(k), { face: 'suspicious', turn: -0.3, talk: 0.6, look: -0.4, light: L.day, look2: 'mist' });
        vl(k, 'MẤT TRẮNG 200 TRIỆU', 330, 'd2', { size: 80, color: PAL.amber });
      },
    },
    { // gài: hôm trước đó bố lên thành phố, về hút thuốc đến sáng
      say: '{a}Hôm trước đó, bố lên thành phố cả ngày, {a2}về ngồi hút thuốc đến sáng.',
      draw(k) {
        if (!after(k, 'a2')) { const w = k.t * 30; V((k) => { thanhPho(k); nguoi(k, 1150 - w, 1010, 600, { ...BO, turn: -0.5, walk: k.t * 2.2, pose: 'stand', face: 'think', light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); taiHien(k, 0.5); vl(k, 'HÔM TRƯỚC ĐÓ', 330, 'a', { size: 92 }); return; }
        V((k) => boHutThuoc(k, { dawn: k.at('a2', 3, 'linear') * 0.8, butts: 7, face: 'sad', lookY: 0.4 }))(k);
        grade(k, 'night', [{ x: 710, y: 620, r: 520 }], { vig: 0.5 }); taiHien(k, 0.5);
        vl(k, 'HÚT THUỐC ĐẾN SÁNG', 330, 'a2', { size: 82, color: PAL.amber });
      },
    },
    { // hệ quả: 12 người cùng đợt bị bán qua biên giới
      say: '{a}Ba tháng sau, {a2}mười hai người đi cùng đợt với tôi bị bán sang một khu lừa đảo bên kia biên giới. {b}Gia đình họ phải gom tiền chuộc người.',
      sfx: [['stinger', 'a2', 0.35]],
      draw(k) {
        if (!after(k, 'a2')) { V((k) => { phongAn(k, {}); const r = nguoi(k, 960, 1040, 640, { ...TOI, turn: 0.15, pose: 'hold', face: 'shock', lookY: 0.7, light: L.lamp }); const { ctx } = k; ctx.fillStyle = '#16181e'; ctx.fillRect(940, 630, 54, 94); ctx.fillStyle = '#9ac4e8'; ctx.fillRect(946, 638, 42, 76); })(k); grade(k, 'warm', [{ x: 960, y: 680, r: 300, color: 'rgba(150,200,255,0.3)' }], { vig: 0.5 }); vl(k, 'BA THÁNG SAU', 330, 'a', { size: 92 }); return; }
        if (!after(k, 'b')) { den(k, '#14100c'); V((k) => { den(k, '#1a1612'); theTin(k, k.at('a2', 0.5)); })(k); grade(k, 'cold', [], { vig: 0.5 }); vl(k, 'CÙNG ĐỢT VỚI TÔI', 330, 'a2', { size: 84, color: PAL.amber }); return; }
        V((k) => { phongAn(k, { dark: true }); nguoi(k, 780, 1040, 600, { ...BA_KIA, turn: 0.4, pose: 'hold', face: 'cry', tears: 0.8, lookY: 0.6, light: L.lamp }); nguoi(k, 1150, 1040, 620, { ...ONG_KIA, turn: -0.4, pose: 'hold', face: 'sad', lookY: 0.6, light: L.lamp }); banAn(k, { food: false, items: (k, y) => tien(k, 860, y + 70, 4) }); })(k);
        grade(k, 'warm', [], { vig: 0.55 }); vl(k, 'GOM TIỀN CHUỘC NGƯỜI', 330, 'b', { size: 70 });
      },
    },
    { // lời bố: lý do ngược đời
      say: [{ v: 'bo', text: '{a}Bố nói thật, mày không tin.' }, { v: 'bo', text: '{a2}Bố xé, mày ghét bố.' }, { v: 'bo', text: '{b}Mày ghét bố, còn hơn bố mất mày.' }],
      sfx: [['heartbeat', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'a2')) { V((k) => boHutThuoc(k, { x: 860, turn: 0.35, talk: 0.6, face: 'calm', son: 'sad', sonX: 1240 }), 1040)(k); grade(k, 'night', [{ x: 710, y: 620, r: 520 }], { vig: 0.5 }); vl(k, '"BỐ NÓI, MÀY KHÔNG TIN"', 330, 'a', { size: 70 }); return; }
        if (!after(k, 'b')) { can(k, BO, (k) => sanDem(k), { face: 'sad', turn: 0.25, talk: 0.6, look: 0.3, light: L.night, look2: 'night' }); vl(k, '"BỐ XÉ, MÀY GHÉT BỐ"', 330, 'a2', { size: 76 }); return; }
        can(k, BO, (k) => sanDem(k), { face: 'sad', tears: 0.8, turn: 0.15, talk: 0.55, lookY: -0.2, light: L.night, look2: 'night' });
        vl(k, '"CÒN HƠN BỐ MẤT MÀY"', 330, 'b', { size: 74, color: PAL.amber });
      },
    },
    { // chốt hy sinh
      say: '{a}Bố chịu làm ông bố điên nhất xóm, {b}để con trai bố vẫn còn được đứng đây mà ghét bố.',
      tail: 0.8,
      draw(k) {
        if (!after(k, 'b')) { V((k) => { congNha(k); nguoi(k, 640, 1000, 500, { ...XOM1, turn: 0.5, pose: 'cover', face: 'suspicious', look: 0.7, light: L.day, alpha: 0.9 }); nguoi(k, 1130, 1000, 620, { ...BO, turn: -0.2, pose: 'behind', face: 'calm', light: L.day }); }, 900)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'ÔNG BỐ ĐIÊN NHẤT XÓM', 330, 'a', { size: 72 }); return; }
        V((k) => boHutThuoc(k, { x: 860, turn: 0.35, face: 'calm', look: 0.3, son: 'sad', sonX: 1240, dawn: 0.5 }), 1040)(k);
        grade(k, 'dusk', [{ x: 710, y: 620, r: 520 }], { vig: 0.5 });
        vl(k, 'ĐỂ TÔI CÒN ĐỨNG ĐÂY', 330, 'b', { size: 80, color: PAL.amber });
      },
    },
  ],
};
