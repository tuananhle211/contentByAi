// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · 161 (23/11/2026): Cô em chồng chụp lén.
// Công thức: channel/chuyen-nha-ben-kich-ban.md (hook nghịch lý → 3 nhịp "ác" + xóm/họ phán → biến cố → lật bằng vật chứng → lời lý do ngược đời → câu chốt).
// Giọng: tôi (chị dâu, người kể) female-capcut · em chồng review-phim.
// Sổ dữ kiện: em chồng chụp/ghi âm 3 năm · chưa đưa ai xem (gài: album ẩn có khoá) · ly hôn: chồng thuê luật sư giành 2 con, nói tôi bỏ bê con
// · hôm xử em nộp USB: ảnh tôi đưa con đi học, nấu cơm, thức đêm khi con ốm + ghi âm anh trai say xỉn chửi vợ con → hai con ở với mẹ.
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { phongAn, grade, taiHien } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const TOI = { body: 'woman', skin: '#f0cdb0', eyes: '#3a2620', hair: 'pony', hairColor: '#1e1616', layers: [{ type: 'blouse', color: '#5f86a6' }], bottom: { type: 'slacks', color: '#3a3440' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 4.4 };
const EM = { body: 'woman', skin: '#f2d2b8', eyes: '#2e2018', hair: 'bob', hairColor: '#2a1a16', layers: [{ type: 'hoodie', color: '#a8403e' }], bottom: { type: 'jeans', color: '#2f3d58' }, shoes: { type: 'sneakers', color: '#ece7dc' }, phase: 2.2 };
const CHONG = { body: 'man', skin: '#d8b08a', eyes: '#2e2420', hair: 'messy', hairColor: '#1e1a1a', stubble: true, layers: [{ type: 'tee', color: '#4a5a4a' }], bottom: { type: 'slacks', color: '#2e3038' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 1.7 };
const CHONG_TOA = { ...CHONG, layers: [{ type: 'shirt', color: '#e6e2da' }, { type: 'suit', color: '#2e3442' }] };
const MC = { body: 'oldW', skin: '#ddb898', eyes: '#2a1e18', hair: 'bun', hairColor: '#9a968e', wrinkles: true, layers: [{ type: 'blouse', color: '#6a4a5a' }], bottom: { type: 'slacks', color: '#24222a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 2.6 };
const CON1 = { body: 'kid', skin: '#f0cdb0', eyes: '#2a1e18', hair: 'short', hairColor: '#1a1414', layers: [{ type: 'tee', color: '#e0a040' }], bottom: { type: 'slacks', color: '#3a5a8a' }, shoes: { type: 'sneakers', color: '#e8e4dc' }, phase: 3.3 };
const CON2 = { body: 'girl', skin: '#f2d2b8', eyes: '#2a1e18', hair: 'pony', hairColor: '#1a1414', layers: [{ type: 'dress', color: '#c8607e' }], legs: '#f0e8e0', shoes: { type: 'loafers', color: '#8a3a3a' }, phase: 5.2 };
const THAMPHAN = { body: 'old', skin: '#d8b08a', eyes: '#2a1e18', hair: 'short', hairColor: '#6a6660', glasses: 'square', layers: [{ type: 'shirt', color: '#e8e4da' }, { type: 'suit', color: '#1e2230' }], bottom: { type: 'slacks', color: '#1e2230' }, shoes: { type: 'loafers', color: '#1a1414' }, phase: 0.6 };
const LUATSU = { body: 'man', skin: '#e0b896', eyes: '#2a1e18', hair: 'slick', hairColor: '#1a1414', glasses: 'round', layers: [{ type: 'shirt', color: '#dfe6ee' }, { type: 'suit', color: '#3a3a4c' }], bottom: { type: 'slacks', color: '#3a3a4c' }, shoes: { type: 'oxford', color: '#1a1414' }, phase: 3.9 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
// giữa hai cue (f = tỉ lệ) — để đổi hình trong một câu dài
const mid = (k, a, b, f = 0.5) => k.t > k.cue(a) + (k.cue(b) - k.cue(a)) * f;
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// ---------- đạo cụ ----------
// Điện thoại thông minh. Mặc định thấy mặt lưng (camera); o.front = thấy màn hình; o.rec = chấm đỏ nhấp nháy.
function dienThoai(k, x, y, s = 1, rot = 0, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#16181e'; ctx.beginPath(); ctx.roundRect(-24, -44, 48, 88, 9); ctx.fill(); ctx.strokeStyle = '#6a6e78'; ctx.lineWidth = 2.5; ctx.stroke();
  if (o.front) { ctx.fillStyle = '#cfe2f2'; ctx.beginPath(); ctx.roundRect(-20, -39, 40, 78, 5); ctx.fill(); }
  else { ctx.fillStyle = '#2e323c'; ctx.beginPath(); ctx.roundRect(-19, -39, 20, 26, 6); ctx.fill(); ctx.fillStyle = '#05060a'; ctx.beginPath(); ctx.arc(-13, -32, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(-13, -20, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff6d0'; ctx.beginPath(); ctx.arc(-4, -26, 2.5, 0, Math.PI * 2); ctx.fill(); }
  if (o.rec && Math.floor((k.gt ?? 0) * 2.2) % 2 === 0) { ctx.fillStyle = '#ff2a2a'; ctx.beginPath(); ctx.arc(12, -30, 6, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
// Em chồng giơ điện thoại lên ngang đầu (dir -1: nhìn sang trái). Trả về toạ độ đầu.
function emChup(k, x, y, cao, o = {}) {
  const dir = o.dir ?? -1;
  const pose = dir < 0 ? { l: 'wave', r: 'down' } : { l: 'down', r: 'wave' };
  const r = nguoi(k, x, y, cao, { ...EM, turn: 0.5 * dir, pose, face: o.face ?? 'calm', look: 0.5 * dir, lookY: 0, light: o.light ?? L.day, alpha: o.alpha });
  dienThoai(k, x + dir * 12.8 * r.s, y - 93.5 * r.s, r.s * 0.13, -dir * 0.12, { rec: o.rec });
  return r;
}
// USB nhỏ.
function usb(k, x, y, s = 1, rot = 0) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = '#c8ccd4'; ctx.fillRect(-14, -62, 28, 26); ctx.fillStyle = '#4a4e58'; ctx.fillRect(-8, -56, 6, 6); ctx.fillRect(2, -56, 6, 6); ctx.fillStyle = '#1e3a6a'; ctx.beginPath(); ctx.roundRect(-20, -38, 40, 76, 8); ctx.fill(); ctx.fillStyle = '#ffb040'; ctx.beginPath(); ctx.arc(0, 22, 4, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
// Chai rượu.
function chai(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(200,220,210,0.85)'; ctx.fillRect(-16, -80, 32, 80); ctx.fillRect(-7, -112, 14, 32); ctx.fillStyle = '#c84030'; ctx.fillRect(-8, -120, 16, 10); ctx.restore(); }
// Ghế (vẽ trước người ngồi).
function ghe(k, x, yF, h, dir) { const { ctx } = k, sy = yF - h * 0.2, w = h * 0.3; ctx.fillStyle = '#8a5a34'; ctx.fillRect(x - w / 2, sy, w, 16); ctx.fillStyle = '#6a4226'; ctx.fillRect(x - w / 2 + 6, sy + 16, 12, yF - sy - 16); ctx.fillRect(x + w / 2 - 18, sy + 16, 12, yF - sy - 16); const bx = x - dir * w * 0.45; ctx.fillRect(bx - 7, sy - h * 0.3, 14, h * 0.3 + (yF - sy)); ctx.fillStyle = '#8a5a34'; ctx.fillRect(bx - 10, sy - h * 0.3, 20, 40); }

// ---------- bối cảnh ----------
// Hành lang nhà: tường kem, cửa bếp mở (sáng) bên trái, cánh cửa gỗ phòng bên phải.
function hanhLang(k) {
  cached(k, `hanh161|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#c8b89a'; ctx.fillRect(-50, -50, 2020, 1200); ctx.fillStyle = '#b4a486'; ctx.fillRect(-50, 760, 2020, 160);
    ctx.fillStyle = '#6a4a32'; ctx.fillRect(-50, 900, 2020, 300); ctx.fillStyle = '#5a3c28'; for (let i = 0; i < 12; i++) ctx.fillRect(-50, 920 + i * 26, 2020, 2);
    // khung cửa bếp (sáng, có người nấu ở xa)
    ctx.fillStyle = '#4a3020'; ctx.fillRect(520, 260, 440, 650); ctx.fillStyle = '#f0dcb0'; ctx.fillRect(545, 285, 390, 625);
    ctx.fillStyle = '#e0cca0'; for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) ctx.fillRect(548 + c * 66, 290 + r * 46, 62, 42);
    ctx.fillStyle = '#7a5a3a'; ctx.fillRect(545, 690, 390, 220); ctx.fillStyle = '#a89070'; ctx.fillRect(545, 680, 390, 22);
    ctx.fillStyle = '#2a2a2e'; ctx.fillRect(600, 655, 120, 28); ctx.fillStyle = '#3a3a40'; ctx.beginPath(); ctx.ellipse(660, 640, 52, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(612, 600, 96, 40);
    // tranh treo
    ctx.fillStyle = '#5a4030'; ctx.fillRect(1240, 300, 200, 150); ctx.fillStyle = '#9ab0a0'; ctx.fillRect(1254, 314, 172, 122); ctx.fillStyle = '#6a8a6a'; ctx.beginPath(); ctx.moveTo(1254, 436); ctx.lineTo(1320, 360); ctx.lineTo(1380, 420); ctx.lineTo(1426, 380); ctx.lineTo(1426, 436); ctx.fill();
  });
  // hơi nước trong bếp
  const { ctx } = k; ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j < 14; j++) ctx.lineTo(640 + i * 20 + Math.sin(k.gt * 2 + j * 0.6 + i) * 8, 600 - j * 10); ctx.stroke(); } ctx.restore();
}
// Bếp ban ngày: gạch men, cửa sổ, bàn bếp + bếp ga + nồi bốc hơi, cửa ra hành lang bên phải.
function bep(k) {
  cached(k, `bep161|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#e8dcc0'; ctx.fillRect(-50, -50, 2020, 1200);
    ctx.fillStyle = '#ddd0b2'; for (let r = 0; r < 16; r++) for (let c = 0; c < 30; c++) ctx.fillRect(c * 70 - 40, r * 50, 66, 46);
    ctx.fillStyle = '#8a9a9a'; ctx.fillRect(420, 180, 300, 260); ctx.fillStyle = '#cfe6ee'; ctx.fillRect(434, 194, 272, 232); ctx.fillStyle = '#9ac08a'; ctx.beginPath(); ctx.ellipse(520, 420, 120, 50, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#8a9a9a'; ctx.fillRect(566, 194, 8, 232);
    ctx.fillStyle = '#7a5434'; ctx.fillRect(300, 700, 820, 300); ctx.fillStyle = '#b8a890'; ctx.fillRect(290, 680, 840, 26);
    ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) ctx.strokeRect(320 + i * 200, 730, 180, 250);
    ctx.fillStyle = '#2a2a2e'; ctx.fillRect(520, 652, 220, 30);
    ctx.fillStyle = '#9aa0a8'; ctx.beginPath(); ctx.moveTo(560, 560); ctx.lineTo(700, 560); ctx.lineTo(690, 652); ctx.lineTo(570, 652); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#7a8088'; ctx.fillRect(552, 550, 156, 14);
    ctx.fillStyle = '#5a6a6a'; ctx.fillRect(-50, 1000, 2020, 200);
    ctx.fillStyle = '#4a3020'; ctx.fillRect(1180, 240, 300, 770); ctx.fillStyle = '#3a3430'; ctx.fillRect(1200, 260, 260, 750); ctx.fillStyle = '#4a423c'; ctx.fillRect(1200, 860, 260, 150);
  });
  const { ctx } = k; ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j < 16; j++) ctx.lineTo(600 + i * 30 + Math.sin(k.gt * 2 + j * 0.6 + i) * 9, 545 - j * 11); ctx.stroke(); } ctx.restore();
}
// Khung cửa phòng tối (bên phải phòng ăn) để em chồng đứng ghi âm.
function cuaPhai(k) { const { ctx } = k; ctx.fillStyle = '#3a2418'; ctx.fillRect(1230, 300, 260, 620); ctx.fillStyle = '#14100e'; ctx.fillRect(1250, 320, 220, 600); }
// Phòng em chồng ban đêm: tường xanh tối, cửa sổ trăng, giường.
function phongEm(k) {
  cached(k, `phongem161|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#1e2636'; ctx.fillRect(-50, -50, 2020, 1200); ctx.fillStyle = '#161c28'; ctx.fillRect(-50, 960, 2020, 200);
    ctx.fillStyle = '#0a1020'; ctx.fillRect(1180, 200, 240, 300); ctx.fillStyle = '#d8dcc8'; ctx.beginPath(); ctx.arc(1330, 280, 32, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#3a4252'; ctx.lineWidth = 10; ctx.strokeRect(1180, 200, 240, 300); ctx.beginPath(); ctx.moveTo(1300, 200); ctx.lineTo(1300, 500); ctx.stroke();
    ctx.fillStyle = '#3a3040'; ctx.fillRect(480, 640, 80, 330);
    ctx.fillStyle = '#4a4058'; ctx.fillRect(480, 830, 900, 60); ctx.fillStyle = '#d8d4e0'; ctx.fillRect(500, 800, 860, 40); ctx.fillStyle = '#7a86a8'; ctx.fillRect(700, 800, 660, 46);
    ctx.fillStyle = '#e8e4ee'; ctx.beginPath(); ctx.ellipse(590, 790, 80, 30, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3a3040'; ctx.fillRect(500, 890, 30, 80); ctx.fillRect(1340, 890, 30, 80);
  });
}
// Phòng xử án: tường ốp gỗ, phông đỏ + huy hiệu cán cân, bục thẩm phán.
function toa(k) {
  cached(k, `toa161|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#5a3e2a'; ctx.fillRect(-50, -50, 2020, 1200);
    for (let x = -40; x < 1980; x += 120) { ctx.fillStyle = '#654632'; ctx.fillRect(x + 8, 130, 104, 500); ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(x + 8, 622, 104, 8); }
    ctx.fillStyle = '#3a2618'; ctx.fillRect(-50, 96, 2020, 34);
    ctx.fillStyle = '#8a2a22'; ctx.fillRect(700, 130, 520, 440); ctx.fillStyle = '#9a3228'; for (let i = 0; i < 8; i++) ctx.fillRect(712 + i * 64, 130, 28, 440);
    ctx.fillStyle = '#d8b04a'; ctx.beginPath(); ctx.arc(960, 250, 72, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#8a2a22'; ctx.beginPath(); ctx.arc(960, 250, 60, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#e8c45a'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(960, 205); ctx.lineTo(960, 290); ctx.moveTo(918, 222); ctx.lineTo(1002, 222); ctx.moveTo(925, 222); ctx.lineTo(912, 262); ctx.moveTo(925, 222); ctx.lineTo(938, 262); ctx.moveTo(995, 222); ctx.lineTo(982, 262); ctx.moveTo(995, 222); ctx.lineTo(1008, 262); ctx.moveTo(940, 292); ctx.lineTo(980, 292); ctx.stroke();
    ctx.fillStyle = '#e8c45a'; ctx.beginPath(); ctx.arc(925, 262, 15, 0, Math.PI); ctx.fill(); ctx.beginPath(); ctx.arc(995, 262, 15, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#4a3020'; ctx.fillRect(-50, 780, 2020, 400); ctx.fillStyle = '#3e281a'; for (let i = 0; i < 10; i++) ctx.fillRect(-50, 800 + i * 34, 2020, 2);
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(890, 330, 140, 260); ctx.fillStyle = '#3a2418'; ctx.fillRect(900, 340, 120, 240);
  });
}
// Mặt trước bàn xử (vẽ sau thẩm phán).
function banXu(k) {
  const { ctx } = k;
  ctx.fillStyle = '#6a4428'; ctx.fillRect(600, 560, 720, 230); ctx.fillStyle = '#7e5434'; ctx.fillRect(585, 546, 750, 22);
  ctx.strokeStyle = '#4e3018'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) ctx.strokeRect(625 + i * 172, 590, 150, 170);
  ctx.fillStyle = '#e8dcc0'; ctx.fillRect(880, 520, 160, 30); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(1180, 500, 14, 46); ctx.fillStyle = '#c8302a'; ctx.fillRect(1176, 492, 22, 12);
}
// Bàn hai bên (đương sự) ở tiền cảnh.
function banDuongSu(k, x, w = 360) { const { ctx } = k; ctx.fillStyle = '#7a5232'; ctx.fillRect(x - w / 2, 880, w, 26); ctx.fillStyle = '#5e3e24'; ctx.fillRect(x - w / 2 + 10, 906, w - 20, 160); ctx.strokeStyle = '#4a2e18'; ctx.lineWidth = 4; ctx.strokeRect(x - w / 2 + 26, 924, w - 52, 120); }
function thamPhan(k, o = {}) { nguoi(k, 960, 838, 600, { ...THAMPHAN, sit: true, turn: o.turn ?? 0, pose: 'hold', face: o.face ?? 'calm', look: o.look ?? 0, lookY: 0.15, light: L.lamp }); banXu(k); }
// Trước toà án: bậc thềm, cột, nắng.
function ngoaiToa(k) {
  cached(k, `ngoaitoa161|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#8fb4d0'); g.addColorStop(1, '#e8e0c8'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 700);
    ctx.fillStyle = '#e4dccb'; ctx.fillRect(420, 150, 1080, 560); ctx.fillStyle = '#cfc6b2'; ctx.beginPath(); ctx.moveTo(380, 160); ctx.lineTo(960, 40); ctx.lineTo(1540, 160); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 6; i++) { ctx.fillStyle = '#f2ece0'; ctx.fillRect(480 + i * 190, 200, 60, 500); ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(522 + i * 190, 200, 18, 500); }
    ctx.fillStyle = '#5a4a3a'; ctx.fillRect(860, 420, 200, 290);
    for (let s = 0; s < 6; s++) { ctx.fillStyle = s % 2 ? '#c8c0b0' : '#d6cebe'; ctx.fillRect(300 - s * 40, 700 + s * 34, 1320 + s * 80, 34); }
    ctx.fillStyle = '#9a9488'; ctx.fillRect(-50, 904, 2020, 300);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = '#4a6a42'; ctx.beginPath(); ctx.ellipse(i < 2 ? 160 + i * 140 : 1620 + (i - 2) * 140, 640, 110, 150, 0, 0, Math.PI * 2); ctx.fill(); }
  });
}
// Lưới ảnh trong USB (vẽ thẳng lên khung dọc). p: 0..1 lật dần 6 tấm.
const ANH = [
  ['ĐƯA CON ĐI HỌC', (k) => { const { ctx } = k; ctx.fillStyle = '#e8d08a'; ctx.fillRect(0, 0, 440, 290); ctx.fillStyle = '#b04a3a'; ctx.fillRect(0, 40, 440, 26); ctx.fillStyle = '#9a9488'; ctx.fillRect(0, 240, 440, 50); nguoi(k, 220, 270, 230, { ...TOI, turn: 0.2, walk: 1, face: 'smile', light: L.day }); nguoi(k, 120, 272, 140, { ...CON1, turn: 0.3, walk: 2, face: 'happy', light: L.day }); nguoi(k, 320, 272, 120, { ...CON2, turn: -0.2, walk: 3, face: 'happy', light: L.day }); }],
  ['NẤU CƠM', (k) => { const { ctx } = k; ctx.fillStyle = '#e8dcc0'; ctx.fillRect(0, 0, 440, 290); ctx.fillStyle = '#7a5434'; ctx.fillRect(0, 200, 440, 90); ctx.fillStyle = '#b8a890'; ctx.fillRect(0, 192, 440, 12); ctx.fillStyle = '#9aa0a8'; ctx.fillRect(70, 150, 80, 44); nguoi(k, 250, 300, 250, { ...TOI, turn: -0.5, pose: 'hold', face: 'calm', light: L.day }); }],
  ['THỨC ĐÊM', (k) => { const { ctx } = k; ctx.fillStyle = '#26304a'; ctx.fillRect(0, 0, 440, 290); ctx.fillStyle = '#d8d4e0'; ctx.fillRect(170, 190, 270, 40); ctx.fillStyle = '#7a86a8'; ctx.fillRect(250, 186, 190, 44); ctx.fillStyle = '#4a4058'; ctx.fillRect(170, 230, 270, 30); bust(k, 220, 188, 38, { ...CON1, face: 'sleep', turn: 0.4, light: L.lamp }); ctx.fillStyle = '#7a86a8'; ctx.fillRect(240, 196, 200, 40); ghe(k, 100, 290, 220, 1); nguoi(k, 100, 290, 220, { ...TOI, sit: true, turn: 0.5, pose: 'hold', face: 'sad', light: L.lamp }); const g = ctx.createRadialGradient(60, 60, 5, 60, 60, 180); g.addColorStop(0, 'rgba(255,210,140,0.5)'); g.addColorStop(1, 'rgba(255,210,140,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 440, 290); }],
  ['DẠY CON HỌC', (k) => { const { ctx } = k; ctx.fillStyle = '#c8b898'; ctx.fillRect(0, 0, 440, 290); ctx.fillStyle = '#7a5434'; ctx.fillRect(60, 200, 340, 16); ctx.fillRect(80, 216, 12, 74); ctx.fillRect(370, 216, 12, 74); ctx.fillStyle = '#f4f0e4'; ctx.fillRect(180, 190, 80, 12); nguoi(k, 300, 300, 260, { ...TOI, turn: -0.4, pose: 'point', face: 'smile', light: L.lamp }); bust(k, 150, 150, 50, { ...CON2, face: 'happy', turn: 0.3, light: L.lamp }); }],
  ['TẮM CHO CON', (k) => { const { ctx } = k; ctx.fillStyle = '#bcd4d8'; ctx.fillRect(0, 0, 440, 290); ctx.fillStyle = '#e8f0f0'; ctx.beginPath(); ctx.ellipse(220, 230, 150, 50, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#4a8ab8'; ctx.fillRect(70, 230, 300, 60); bust(k, 220, 190, 52, { ...CON1, face: 'happy', turn: 0, light: L.day }); ctx.fillStyle = '#4a8ab8'; ctx.beginPath(); ctx.ellipse(220, 235, 150, 40, 0, 0, Math.PI * 2); ctx.fill(); for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(120 + i * 28, 214 + (i % 3) * 6, 10, 0, Math.PI * 2); ctx.fill(); } }],
  ['BẾ CON NGỦ', (k) => { const { ctx } = k; ctx.fillStyle = '#3a3048'; ctx.fillRect(0, 0, 440, 290); nguoi(k, 220, 320, 280, { ...TOI, turn: 0.2, pose: 'hold', face: 'smile', lookY: 0.5, light: L.lamp }); ctx.fillStyle = '#e8dcc4'; ctx.beginPath(); ctx.ellipse(222, 188, 56, 28, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#f2d2b8'; ctx.beginPath(); ctx.arc(186, 178, 16, 0, Math.PI * 2); ctx.fill(); }],
];
function luoiAnh(k, p = 1) {
  den(k, '#120e0c');
  cached(k, `luoi161|${k.W}`, () => {
    const { ctx } = k;
    ANH.forEach(([cap, fn], i) => {
      const x = 80 + (i % 2) * 480, y = 420 + Math.floor(i / 2) * 310;
      ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#f4f0e6'; ctx.fillRect(-10, -10, 460, 310);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 440, 290); ctx.clip(); fn(k); ctx.restore();
      ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 248, 440, 42);
      k.text(cap, 220, 270, { size: 28, font: FONT.sans, weight: 800, color: '#ffe0a0' });
      ctx.restore();
    });
  });
  const { ctx } = k;
  ANH.forEach((_, i) => { const x = 80 + (i % 2) * 480, y = 420 + Math.floor(i / 2) * 310, q = Math.max(0, Math.min(1, p * 7 - i)); ctx.fillStyle = `rgba(18,14,12,${1 - q})`; ctx.fillRect(x - 12, y - 12, 464, 314); });
}
// Màn hình điện thoại: album ẩn có khoá (manh mối).
function manHinh(k) {
  den(k, '#0c0e14');
  const { ctx } = k, x = 540, y = 880;
  const g = ctx.createRadialGradient(x, y, 50, x, y, 700); g.addColorStop(0, 'rgba(120,170,230,0.25)'); g.addColorStop(1, 'rgba(120,170,230,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  ctx.fillStyle = '#16181e'; ctx.beginPath(); ctx.roundRect(x - 270, y - 500, 540, 1000, 60); ctx.fill(); ctx.strokeStyle = '#5a5e68'; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = '#1c2a3c'; ctx.beginPath(); ctx.roundRect(x - 245, y - 470, 490, 940, 40); ctx.fill();
  for (let i = 0; i < 12; i++) { const cx = x - 225 + (i % 3) * 154, cy = y - 300 + Math.floor(i / 3) * 154; ctx.fillStyle = ['#5a6a7a', '#6a5a4a', '#4a5a6a', '#7a6a5a'][i % 4]; ctx.fillRect(cx, cy, 142, 142); }
  ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = 'rgba(28,42,60,0.6)'; ctx.fillRect(x - 230, y - 310, 460, 620); ctx.restore();
  ctx.fillStyle = '#e8c45a'; ctx.beginPath(); ctx.roundRect(x - 50, y - 30, 100, 80, 12); ctx.fill(); ctx.strokeStyle = '#e8c45a'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(x, y - 30, 34, Math.PI, 0); ctx.stroke();
  k.text('ALBUM ẨN', x, y - 400, { size: 44, font: FONT.sans, weight: 800, color: '#e8eef6' });
}
// Thanh ghi âm (vẽ sau taiHien để còn màu).
function ghiAm(k, y = 1250) {
  const { ctx } = k, t = k.gt;
  ctx.fillStyle = 'rgba(10,10,14,0.8)'; ctx.beginPath(); ctx.roundRect(90, y - 70, 900, 140, 24); ctx.fill();
  ctx.fillStyle = Math.floor(t * 2.2) % 2 ? '#ff2a2a' : '#8a1a1a'; ctx.beginPath(); ctx.arc(150, y, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff6a5a'; for (let i = 0; i < 64; i++) { const h = 8 + Math.abs(Math.sin(i * 0.7 + t * 9) * Math.sin(i * 0.23 + t * 3)) * 50; ctx.fillRect(200 + i * 12, y - h / 2, 7, h); }
}
// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.4)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, blush: o.blush, light: o.light ?? L.lamp }); if (o.after) o.after(k); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
// Em chồng nấp sau cánh cửa, giơ điện thoại (cận trung).
function sauCua(k, o = {}) {
  V((k) => {
    hanhLang(k);
    const { ctx } = k;
    ctx.fillStyle = '#3a2418'; ctx.fillRect(1000, 120, 40, 900); ctx.fillStyle = '#14100e'; ctx.fillRect(1040, 120, 400, 900);
    emChup(k, 1110, 1260, 1000, { dir: -1, face: o.face ?? 'calm', light: L.lamp, rec: o.rec });
    // cánh cửa mở hé, che thân
    ctx.fillStyle = '#7a5232'; ctx.beginPath(); ctx.moveTo(1150, 120); ctx.lineTo(1440, 70); ctx.lineTo(1440, 1100); ctx.lineTo(1150, 1040); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1190, 200); ctx.lineTo(1400, 170); ctx.lineTo(1400, 520); ctx.lineTo(1190, 530); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(1190, 620); ctx.lineTo(1400, 620); ctx.lineTo(1400, 980); ctx.lineTo(1190, 960); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = '#d8b04a'; ctx.beginPath(); ctx.arc(1180, 600, 12, 0, Math.PI * 2); ctx.fill();
  }, 1000)(k);
}

export default {
  meta: {
    title: 'Ba năm em chồng chụp lén tôi #shorts',
    description: 'Ba năm, cô em chồng chụp lén tôi từng ngày: lúc nấu cơm, lúc cãi nhau với chồng, cả lúc tôi không để ý. Đến phiên toà ly hôn, tôi mới biết cô ấy chụp để làm gì.\n\nTruyện hư cấu.',
    tags: ['em chồng', 'chị dâu em chồng', 'ly hôn', 'giành quyền nuôi con', 'chuyện gia đình', 'chuyện cảm động', 'drama gia đình', 'shorts', 'chuyện nhà bên'],
    hashtags: ['emchong', 'chuyengiadinh', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    voices: { em: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    sauCua(k, { face: 'suspicious', rec: true });
    grade(k, 'warm', [{ x: 700, y: 700, r: 520 }], { vig: 0.45 });
    vl(k, 'BA NĂM EM CHỒNG', 230, 0, { size: 92 }); vl(k, 'CHỤP LÉN TÔI', 345, 0, { size: 100, color: PAL.amber });
  },
  scenes: [
    { // hook nghịch lý: chụp lén 3 năm → phiên toà ly hôn
      say: '{a}Ba năm, cô em chồng chụp lén tôi từng ngày. {b}Đến phiên toà ly hôn, tôi mới biết cô ấy chụp để làm gì.',
      sfx: [['click', 'a', 0.35], ['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) {
          V((k) => { hanhLang(k); nguoi(k, 700, 880, 380, { ...TOI, turn: -0.5, pose: 'hold', face: 'calm', light: L.day }); emChup(k, 1230, 1040, 640, { dir: -1, face: 'suspicious', light: L.day, rec: true }); }, 1000)(k);
          grade(k, 'warm', [{ x: 700, y: 600, r: 500 }], { vig: 0.5 }); vl(k, 'CHỤP LÉN TỪNG NGÀY', 330, 'a', { size: 76 }); return;
        }
        V((k) => { toa(k); thamPhan(k); banDuongSu(k, 640); banDuongSu(k, 1290); nguoi(k, 640, 1080, 640, { ...TOI, turn: 0.4, pose: 'stand', face: 'sad', light: L.lamp }); banDuongSu(k, 640); nguoi(k, 1290, 1080, 660, { ...CHONG_TOA, turn: -0.4, pose: 'cross', face: 'smirk', light: L.lamp }); banDuongSu(k, 1290); })(k);
        grade(k, 'warm', [{ x: 960, y: 300, r: 500 }], { vig: 0.5 }); vl(k, 'PHIÊN TOÀ LY HÔN', 330, 'b', { size: 84, color: PAL.amber });
      },
    },
    { // dựng "ác": nấu cơm – chụp, cãi nhau – ghi âm, sau cửa; mẹ chồng bênh
      say: '{a}Tôi nấu cơm, cô ấy chụp. {b}Tôi cãi nhau với chồng, cô ấy ghi âm. {c}Có hôm tôi bắt gặp cô ấy đứng sau cửa, điện thoại giơ lên. {d}Mẹ chồng bảo: nó giữ nhà cho anh nó thôi.',
      sfx: [['click', 'a', 0.35], ['snap', 'b', 0.3], ['heartbeat', 'c', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { bep(k); nguoi(k, 760, 1010, 620, { ...TOI, turn: -0.7, pose: 'hold', face: 'calm', look: -0.5, light: L.day }); emChup(k, 1320, 1010, 620, { dir: -1, face: 'blank', light: L.day }); }, 1000)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'NẤU CƠM: CHỤP', 330, 'a', { size: 90 }); return; }
        if (!after(k, 'c')) { V((k) => { phongAn(k, { dark: true }); cuaPhai(k); nguoi(k, 580, 1040, 660, { ...CHONG, turn: 0.4, pose: 'point', face: 'angry', talk: 0.7, light: L.lamp }); nguoi(k, 1010, 1040, 610, { ...TOI, turn: -0.4, pose: 'fists', face: 'angry', talk: 0.5, light: L.lamp }); emChup(k, 1325, 1040, 600, { dir: -1, face: 'blank', light: L.lamp, rec: true }); })(k); grade(k, 'warm', [], { vig: 0.55 }); vl(k, 'CÃI NHAU: GHI ÂM', 330, 'b', { size: 88 }); return; }
        if (!after(k, 'd')) { sauCua(k, { face: 'suspicious', rec: true }); grade(k, 'warm', [{ x: 700, y: 700, r: 520 }], { vig: 0.5 }); vl(k, 'SAU CÁNH CỬA', 330, 'c', { size: 92, color: PAL.amber }); return; }
        can(k, MC, (k) => phongAn(k, {}), { face: 'smirk', turn: 0.25, talk: 0.55, look: 0.3 });
        vl(k, '"GIỮ NHÀ CHO ANH"', 330, 'd', { size: 84 });
      },
    },
    { // gài: chưa đưa ai xem — album ẩn có khoá
      say: '{a}Lạ là, những tấm ảnh ấy, cô ấy chưa từng đưa cho ai xem.',
      sfx: [['click', ['a', 2], 0.3]],
      draw(k) {
        if (!mid(k, 'a', 'end', 0.5)) {
          V((k) => { phongEm(k); nguoi(k, 900, 1000, 620, { ...EM, sit: true, turn: 0.15, pose: 'hold', face: 'sad', lookY: 0.6, light: L.night }); dienThoai(k, 900, 1000 - 38 * 6.43 - 10, 0.85, 0, { front: true }); const { ctx } = k; const g = ctx.createRadialGradient(900, 650, 10, 900, 650, 260); g.addColorStop(0, 'rgba(170,210,255,0.35)'); g.addColorStop(1, 'rgba(170,210,255,0)'); ctx.fillStyle = g; ctx.fillRect(600, 350, 600, 600); })(k);
          grade(k, 'night', [{ x: 960, y: 700, r: 400, color: 'rgba(160,200,255,0.25)' }], { vig: 0.5 }); vl(k, 'CHƯA ĐƯA AI XEM', 330, 'a', { size: 86 }); return;
        }
        manHinh(k); grade(k, 'night', [], { vig: 0.4 });
        vl(k, 'CHƯA ĐƯA AI XEM', 330, 'a', { size: 86 });
      },
    },
    { // biến cố: ly hôn, chồng giành con → USB, ảnh, ghi âm
      say: '{a}Khi ly hôn, chồng tôi thuê luật sư giành cả hai đứa con, nói tôi bỏ bê con. {b}Hôm xử, cô em chồng nộp cho toà một chiếc USB: ba năm ảnh tôi đưa con đi học, nấu cơm, thức đêm khi con ốm. {c}Và những đoạn ghi âm anh trai cô say xỉn, chửi bới vợ con.',
      sfx: [['snap', 'a', 0.3], ['stinger', 'b', 0.3], ['sparkle', ['b', 3], 0.25], ['heartbeat', 'c', 0.3]],
      draw(k) {
        if (!after(k, 'b')) {
          if (!mid(k, 'a', 'b', 0.5)) { V((k) => { toa(k); thamPhan(k, { look: 0.4 }); nguoi(k, 1260, 1080, 680, { ...LUATSU, turn: -0.45, pose: 'point', face: 'smirk', talk: 0.6, light: L.lamp }); banDuongSu(k, 1300); nguoi(k, 700, 1080, 620, { ...TOI, turn: 0.35, pose: 'stand', face: 'shock', light: L.lamp }); banDuongSu(k, 680); })(k); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'GIÀNH CẢ HAI CON', 330, 'a', { size: 84 }); return; }
          can(k, TOI, (k) => toa(k), { face: 'cry', tears: 0.5, turn: -0.15, lookY: 0.2 }); vl(k, '"BỎ BÊ CON"', 330, 0, { size: 92, color: PAL.amber }); return;
        }
        if (!after(k, 'c')) {
          if (!after(k, 'b', 3)) { V((k) => { toa(k); thamPhan(k, { look: -0.4, face: 'suspicious' }); const r = nguoi(k, 800, 1080, 640, { ...EM, turn: 0.35, pose: { l: 'down', r: 'wave' }, face: 'determined', light: L.lamp }); usb(k, 800 + 13 * r.s, 1080 - 95 * r.s, 0.9, 0.15); })(k); grade(k, 'warm', [{ x: 1000, y: 650, r: 300 }], { vig: 0.5 }); vl(k, 'MỘT CHIẾC USB', 330, 'b', { size: 92, color: PAL.amber }); return; }
          luoiAnh(k, k.at(k.cue('b', 3), 1.3, 'linear')); grade(k, 'warm', [], { vig: 0.4 }); vl(k, 'BA NĂM ẢNH', 330, k.cue('b', 3), { size: 96 }); return;
        }
        V((k) => { phongAn(k, { dark: true }); nguoi(k, 1260, 1040, 660, { ...CHONG, turn: -0.35, pose: 'point', face: 'angry', blush: 1, tilt: -8, talk: 0.8, light: L.lamp }); chai(k, 1400, 840, 0.8); nguoi(k, 640, 1040, 380, { ...CON1, turn: 0.3, face: 'fear', light: L.lamp }); nguoi(k, 860, 1040, 340, { ...CON2, turn: 0.3, pose: 'cover', face: 'cry', light: L.lamp }); nguoi(k, 760, 1040, 620, { ...TOI, turn: 0.4, pose: 'hold', face: 'sad', light: L.lamp }); })(k);
        taiHien(k, 0.6); ghiAm(k); vl(k, 'ANH TRAI SAY XỈN', 330, 'c', { size: 84, color: PAL.amber });
      },
    },
    { // lời em chồng: lý do ngược đời
      say: [{ v: 'em', text: '{a}Anh em là ruột thịt, nhưng chị mới là người đúng.' }, { v: 'em', text: '{b}Em biết sẽ có ngày này, nên em ghi lại.' }],
      sfx: [['heartbeat', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { can(k, EM, (k) => toa(k), { face: 'sad', turn: -0.2, talk: 0.55, look: -0.3 }); vl(k, '"CHỊ MỚI ĐÚNG"', 330, 'a', { size: 92 }); return; }
        sauCua(k, { face: 'sad', rec: true }); taiHien(k, 0.6);
        vl(k, '"NÊN EM GHI LẠI"', 330, 'b', { size: 88, color: PAL.amber });
      },
    },
    { // chốt hy sinh
      say: '{a}Ba năm, cô ấy chịu làm đứa em chồng soi mói nhất nhà, {b}để ngày hôm ấy, hai đứa con tôi được ở với mẹ.',
      tail: 0.8,
      draw(k) {
        if (!after(k, 'b')) { V((k) => { toa(k); nguoi(k, 1150, 1060, 620, { ...MC, turn: -0.4, pose: 'cross', face: 'angry', look: -0.6, light: L.lamp }); nguoi(k, 1320, 1080, 680, { ...CHONG_TOA, turn: -0.5, pose: 'pocket', face: 'angry', look: -0.7, light: L.lamp }); nguoi(k, 720, 1080, 640, { ...EM, turn: 0.2, pose: 'behind', face: 'calm', lookY: 0.3, light: L.lamp }); })(k); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'EM CHỒNG SOI MÓI', 330, 'a', { size: 84 }); return; }
        const w = (k.t - k.cue('b')) * 42;
        V((k) => { ngoaiToa(k); nguoi(k, 1180, 880, 420, { ...EM, turn: -0.3, pose: 'behind', face: 'smile', light: L.day }); nguoi(k, 860 - w, 1050, 380, { ...CON1, turn: -0.5, walk: k.t * 2.6, face: 'happy', light: L.day }); nguoi(k, 980 - w, 1060, 620, { ...TOI, turn: -0.5, walk: k.t * 2.2, pose: 'hold', face: 'smile', tears: 0.4, light: L.day }); nguoi(k, 1110 - w, 1065, 340, { ...CON2, turn: -0.5, walk: k.t * 2.8, face: 'happy', light: L.day }); })(k);
        grade(k, 'mist', [], { vig: 0.45 });
        vl(k, 'CON Ở VỚI MẸ', 330, 'b', { size: 96, color: PAL.amber });
      },
    },
  ],
};
