// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · 162 (23/11/2026): Mẹ bỏ đi theo người lạ.
// Công thức: channel/chuyen-nha-ben-kich-ban.md. Giọng: tôi (con gái, người kể) female-capcut · mẹ (lá thư) mi-pham.
// Sổ dữ kiện: bố mất khi tôi 4 tuổi · mẹ đi khi tôi 6, sáng sớm lên xe khách với một người đàn ông · làng gọi mẹ lẳng lơ
// · Tết nào cũng có gói quà không tên, bà ngoại cầm lên lại khóc (gài: bà biết) · 30 năm sau bệnh viện thành phố báo mẹ mất
// · mẹ nhiễm HIV từ bố, người đàn ông là bác sĩ đưa mẹ đi điều trị · thư: ở lại thì con là con người bệnh, đi thì con chỉ là con người đàn bà hư.
// Hình: KHÔNG vẽ bệnh tật — bệnh viện chỉ là hành lang + tờ giấy. Tôi lớn dần: 6 tuổi → 10 tuổi (khăn quàng đỏ) → 15 tuổi → 36 tuổi.
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { grade, taiHien, pine, banTho } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached, bambooClump } from '/channel/nhan-gian-hd.js';

const ME = { body: 'woman', skin: '#ecc8aa', eyes: '#3a2620', hair: 'long', hairColor: '#1e1616', layers: [{ type: 'blouse', color: '#8a4a5a' }], bottom: { type: 'slacks', color: '#2e2a30' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 1.2 };
const ME_TANG = { ...ME, hair: 'bun', layers: [{ type: 'blouse', color: '#ece8dc' }] };
const BS = { body: 'man', skin: '#d8b08a', eyes: '#2a1e18', hair: 'neat', hairColor: '#1a1414', glasses: 'square', layers: [{ type: 'shirt', color: '#dfe6ee' }, { type: 'coat', color: '#4a4e5a' }], bottom: { type: 'slacks', color: '#2e3038' }, shoes: { type: 'oxford', color: '#1a1414' }, phase: 3.1 };
const BS_GIA = { ...BS, body: 'old', hair: 'old', hairColor: '#c8c4bc', wrinkles: true, layers: [{ type: 'shirt', color: '#7a90a8' }, { type: 'coat', color: '#f2f2ee' }] };
const BO = { body: 'man', skin: '#d8b08a', eyes: '#2a1e18', hair: 'short', hairColor: '#1a1414', layers: [{ type: 'shirt', color: '#e8e4da' }] };
const BA = { body: 'oldW', skin: '#ddb898', eyes: '#2a1e18', hair: 'bun', hairColor: '#a8a49c', wrinkles: true, layers: [{ type: 'blouse', color: '#5a4a3a' }], bottom: { type: 'slacks', color: '#24222a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 2.6 };
const BE6 = { body: 'girl', skin: '#f2d2b8', eyes: '#2a1e18', hair: 'bob', hairColor: '#1a1414', layers: [{ type: 'tee', color: '#e0b040' }], bottom: { type: 'slacks', color: '#4a6a8a' }, shoes: { type: 'loafers', color: '#8a3a3a' }, phase: 5.2 };
const BE10 = { body: 'girl', skin: '#f2d2b8', eyes: '#2a1e18', hair: 'pony', hairColor: '#1a1414', layers: [{ type: 'shirt', color: '#f2f2f2' }], bottom: { type: 'pleated', color: '#2a3a6a' }, legs: '#f0e8e0', shoes: { type: 'loafers', color: '#2a2020' }, scarf: { color: '#c8302a' }, phase: 5.2 };
const TEEN = { body: 'woman', skin: '#f2d2b8', eyes: '#2a1e18', hair: 'pony', hairColor: '#1a1414', layers: [{ type: 'knit', color: '#6a8aaa' }], bottom: { type: 'jeans', color: '#2f3d58' }, shoes: { type: 'sneakers', color: '#ece7dc' }, phase: 5.2 };
const TOI = { body: 'woman', skin: '#f0cdb0', eyes: '#3a2620', hair: 'clip', hairColor: '#1e1616', layers: [{ type: 'shirt', color: '#e8e2d6' }, { type: 'cardigan', color: '#3a6a6a' }], bottom: { type: 'slacks', color: '#2e2a30' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 4.4 };
const XOM1 = { body: 'woman', skin: '#d8b090', eyes: '#2a1e18', hair: 'bun', hairColor: '#2a2420', layers: [{ type: 'blouse', color: '#6a8a9a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 5.1 };
const XOM2 = { body: 'oldW', skin: '#d8b090', eyes: '#2a1e18', hair: 'old', hairColor: '#8a8680', layers: [{ type: 'blouse', color: '#8a6a4a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 6.3 };
const XOM3 = { body: 'old', skin: '#d0a882', eyes: '#2a1e18', hair: 'old', hairColor: '#9a968e', layers: [{ type: 'shirt', color: '#5a6a4a' }], bottom: { type: 'slacks', color: '#3a3430' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 0.4 };
const K1 = { body: 'kid', skin: '#e8c0a0', eyes: '#2a1e18', hair: 'short', hairColor: '#1a1414', layers: [{ type: 'shirt', color: '#f2f2f2' }], bottom: { type: 'slacks', color: '#2a3a6a' }, shoes: { type: 'sneakers', color: '#e8e4dc' }, scarf: { color: '#c8302a' }, phase: 2.1 };
const K2 = { body: 'girl', skin: '#f0cdb0', eyes: '#2a1e18', hair: 'long', hairColor: '#2a1a16', layers: [{ type: 'shirt', color: '#f2f2f2' }], bottom: { type: 'pleated', color: '#2a3a6a' }, legs: '#f0e8e0', shoes: { type: 'loafers', color: '#2a2020' }, scarf: { color: '#c8302a' }, phase: 3.7 };
const K3 = { body: 'kid', skin: '#e0b896', eyes: '#2a1e18', hair: 'short', hairColor: '#1a1414', layers: [{ type: 'tee', color: '#4a8a5a' }], bottom: { type: 'slacks', color: '#5a4a3a' }, shoes: { type: 'sneakers', color: '#e8e4dc' }, phase: 2.9 };
const K4 = { body: 'girl', skin: '#ecc8aa', eyes: '#2a1e18', hair: 'pony', hairColor: '#2a1a16', layers: [{ type: 'tee', color: '#c86a8a' }], bottom: { type: 'slacks', color: '#3a4a6a' }, shoes: { type: 'loafers', color: '#6a2a2a' }, phase: 4.1 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const mid = (k, a, b, f = 0.5) => k.t > k.cue(a) + (k.cue(b) - k.cue(a)) * f;
const L = LIGHT;
const DAWN = { x: 0.7, y: -0.4, rim: '#ffb890', rimA: 0.6, amb: '#3a3858' };
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// ---------- bối cảnh ----------
// Làng quê: trời theo giờ (dawn | day | dusk), đồng lúa, bụi tre, nhà ngói + tường gạch + cổng bên trái, đường đất.
const SKY = { dawn: ['#3a3e66', '#c8869a', '#f4c08a'], day: ['#7fa8c8', '#b9d0dc', '#efe4c8'], dusk: ['#2c2b4c', '#7a5874', '#e6a272'] };
function lang(k, time = 'day') {
  cached(k, `lang162|${time}|${k.W}`, () => {
    const ctx = k.ctx, S = SKY[time], dk = time === 'day' ? 0 : 0.25;
    const g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, S[0]); g.addColorStop(0.6, S[1]); g.addColorStop(1, S[2]); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 720);
    if (time !== 'day') { const rg = ctx.createRadialGradient(1500, 600, 0, 1500, 600, 420); rg.addColorStop(0, 'rgba(255,220,160,0.8)'); rg.addColorStop(1, 'rgba(255,200,140,0)'); ctx.fillStyle = rg; ctx.fillRect(1000, 200, 1000, 800); }
    ctx.fillStyle = time === 'day' ? '#8aa0a8' : '#6a5a78'; ctx.beginPath(); ctx.moveTo(-50, 640); for (let x = -50; x <= 1970; x += 40) ctx.lineTo(x, 590 - 40 * Math.sin(x / 260) - 20 * Math.sin(x / 90)); ctx.lineTo(1970, 640); ctx.fill();
    for (let i = 0; i < 6; i++) bambooClump(k, 1100 + i * 140, 660, 170 + (i % 3) * 40, time === 'day' ? '#4a6a42' : '#3a3a48', 40 + i * 7);
    ctx.fillStyle = time === 'day' ? '#7a9a52' : '#5a6a4a'; ctx.fillRect(-50, 640, 2020, 260);
    ctx.strokeStyle = time === 'day' ? 'rgba(60,90,40,0.5)' : 'rgba(30,40,30,0.5)'; ctx.lineWidth = 4; for (let y = 660; y < 880; y += 28) { ctx.beginPath(); ctx.moveTo(-50, y); ctx.lineTo(1970, y + 6); ctx.stroke(); }
    // nhà ngói + tường gạch thấp + cổng
    ctx.fillStyle = time === 'day' ? '#e0cfa8' : '#b8a488'; ctx.fillRect(160, 470, 500, 300);
    ctx.fillStyle = time === 'day' ? '#a8503a' : '#80402e'; ctx.beginPath(); ctx.moveTo(110, 480); ctx.lineTo(250, 330); ctx.lineTo(570, 330); ctx.lineTo(710, 480); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,20,10,0.35)'; ctx.lineWidth = 3; for (let x = 140; x < 700; x += 26) { ctx.beginPath(); ctx.moveTo(x, 480); ctx.lineTo(250 + (x - 110) * 0.53, 330); ctx.stroke(); }
    ctx.fillStyle = '#3a2a1e'; ctx.fillRect(340, 580, 140, 190); ctx.fillStyle = time === 'dawn' ? 'rgba(255,200,120,0.5)' : '#2a1e16'; ctx.fillRect(220, 580, 80, 70); ctx.fillRect(520, 580, 80, 70);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 12; c++) { ctx.fillStyle = (r + c) % 3 ? '#a8664a' : '#985a40'; ctx.fillRect(40 + c * 54 + (r % 2) * 27, 750 + r * 26, 50, 22); }
    ctx.fillStyle = '#5a5248'; ctx.fillRect(40, 736, 660, 16);
    ctx.fillStyle = '#8a8278'; ctx.fillRect(700, 620, 56, 290); ctx.fillStyle = '#7a7268'; ctx.fillRect(694, 606, 68, 20);
    // đường đất
    ctx.fillStyle = time === 'day' ? '#a08a62' : '#7a6a54'; ctx.fillRect(-50, 900, 2020, 300); ctx.fillStyle = time === 'day' ? '#b09a72' : '#8a7a62'; ctx.fillRect(-50, 900, 2020, 18);
    for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(60,40,20,0.2)'; ctx.beginPath(); ctx.ellipse((i * 137) % 1960, 940 + (i * 53) % 120, 14, 4, 0, 0, Math.PI * 2); ctx.fill(); }
    if (time === 'dawn') { ctx.fillStyle = 'rgba(230,200,210,0.22)'; ctx.fillRect(-50, 600, 2020, 120); }
  });
}
// Xe khách nhìn ngang, đầu xe bên trái. (x, y) = giữa xe, sát đất. o.door: cửa mở; o.dust: bụi.
function xeKhach(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.dust) { for (let i = 0; i < 7; i++) { ctx.fillStyle = `rgba(200,170,130,${0.35 - i * 0.04})`; ctx.beginPath(); ctx.ellipse(480 + i * 70 + ((k.gt * 90) % 70), -30 - i * 8, 60 + i * 12, 26, 0, 0, Math.PI * 2); ctx.fill(); } }
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0, 0, 470, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e2d2'; ctx.beginPath(); ctx.roundRect(-450, -330, 900, 300, [40, 20, 10, 10]); ctx.fill();
  ctx.fillStyle = '#2e6aa8'; ctx.fillRect(-450, -150, 900, 34); ctx.fillStyle = '#c84030'; ctx.fillRect(-450, -112, 900, 12);
  ctx.fillStyle = '#26323e'; ctx.beginPath(); ctx.roundRect(-440, -300, 70, 140, [30, 4, 4, 4]); ctx.fill();
  for (let i = 0; i < 6; i++) { ctx.fillStyle = '#2a3a48'; ctx.fillRect(-260 + i * 118, -300, 104, 120); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.moveTo(-250 + i * 118, -300); ctx.lineTo(-210 + i * 118, -300); ctx.lineTo(-250 + i * 118, -230); ctx.fill(); }
  if (o.face) { ctx.save(); ctx.beginPath(); ctx.rect(-260 + 118, -300, 104, 120); ctx.clip(); o.face(k, -260 + 118 + 52, -240); ctx.restore(); }
  ctx.fillStyle = o.door ? '#14100e' : '#2a3a48'; ctx.fillRect(-360, -300, 84, 270); ctx.strokeStyle = '#9a9a9a'; ctx.lineWidth = 4; ctx.strokeRect(-360, -300, 84, 270);
  ctx.fillStyle = '#5a5a5a'; ctx.fillRect(-370, -30, 104, 14);
  for (const wx of [-260, 300]) { ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(wx, -10, 52, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#8a8a8a'; ctx.beginPath(); ctx.arc(wx, -10, 20, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#ffe8a0'; ctx.fillRect(-452, -70, 14, 24);
  ctx.restore();
}
// Túi xách của mẹ.
function tui(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#6a4a32'; ctx.beginPath(); ctx.roundRect(-46, -40, 92, 70, 10); ctx.fill(); ctx.strokeStyle = '#4a3020'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -40, 30, Math.PI, 0); ctx.stroke(); ctx.restore(); }
// Gian thờ tối (bố mất).
function gianTho(k) { den(k, '#1a1210'); const { ctx } = k; ctx.fillStyle = '#2a1e18'; ctx.fillRect(-50, 940, 2020, 200); banTho(k, 960, 940, { watch: false, empty: true, photo: (k, cx, cy, s) => bust(k, cx, cy - 4, s * 0.9, { ...BO, face: 'smile', turn: 0.1, light: L.day }) }); }
// Sân trường: dãy lớp vàng, cây bàng.
function truong(k) {
  cached(k, `truong162|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, '#8ab0c8'); g.addColorStop(1, '#e8e0c8'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 600);
    ctx.fillStyle = '#e8c870'; ctx.fillRect(200, 260, 1600, 560); ctx.fillStyle = '#b05a3a'; ctx.fillRect(170, 230, 1660, 40); ctx.fillStyle = '#d8b860'; ctx.fillRect(200, 520, 1600, 20);
    for (let i = 0; i < 8; i++) { ctx.fillStyle = '#4a6a7a'; ctx.fillRect(260 + i * 200, 320, 110, 150); ctx.fillStyle = '#6a4a32'; ctx.fillRect(260 + i * 200, 600, 110, 220); }
    ctx.fillStyle = '#c8c0a8'; ctx.fillRect(-50, 820, 2020, 380); ctx.fillStyle = '#b8b098'; for (let i = 0; i < 12; i++) ctx.fillRect(-50, 840 + i * 30, 2020, 2);
    ctx.fillStyle = '#5a4030'; ctx.fillRect(1380, 420, 40, 420); ctx.fillStyle = '#4a7a42'; for (const [dx, dy, r] of [[0, -40, 150], [-120, 20, 110], [120, 20, 120], [0, 60, 100]]) { ctx.beginPath(); ctx.ellipse(1400 + dx, 420 + dy, r, r * 0.7, 0, 0, Math.PI * 2); ctx.fill(); }
  });
}
// Cặp sách đeo vai.
function cap(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#3a6aa8'; ctx.beginPath(); ctx.roundRect(-30, -40, 60, 74, 10); ctx.fill(); ctx.fillStyle = '#2a4a80'; ctx.fillRect(-30, -10, 60, 10); ctx.restore(); }
// Gói quà Tết không tên: giấy xi măng, dây đỏ, thẻ trắng để trống.
function goiQua(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, 6, 190, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b8935e'; ctx.fillRect(-170, -150, 340, 150); ctx.fillStyle = '#c8a46e'; ctx.beginPath(); ctx.moveTo(-170, -150); ctx.lineTo(-130, -190); ctx.lineTo(210, -190); ctx.lineTo(170, -150); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#9a7a4a'; ctx.beginPath(); ctx.moveTo(170, -150); ctx.lineTo(210, -190); ctx.lineTo(210, -40); ctx.lineTo(170, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,60,30,0.3)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-160 + i * 60, -150); ctx.lineTo(-140 + i * 55, 0); ctx.stroke(); }
  ctx.fillStyle = '#c8302a'; ctx.fillRect(-10, -150, 18, 150); ctx.beginPath(); ctx.moveTo(-150, -170); ctx.lineTo(190, -170); ctx.lineTo(190, -160); ctx.lineTo(-150, -160); ctx.fill(); ctx.fillRect(-170, -84, 340, 16); ctx.beginPath(); ctx.moveTo(170, -84); ctx.lineTo(210, -124); ctx.lineTo(210, -108); ctx.lineTo(170, -68); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-20, -178, 30, 14, -0.5, 0, Math.PI * 2); ctx.ellipse(26, -178, 30, 14, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(90, -40); ctx.rotate(0.15); ctx.fillStyle = '#f4f0e4'; ctx.fillRect(-50, -30, 100, 60); ctx.strokeStyle = '#9a9488'; ctx.lineWidth = 2; ctx.strokeRect(-50, -30, 100, 60); ctx.beginPath(); ctx.moveTo(-30, 8); ctx.lineTo(30, 8); ctx.stroke(); ctx.restore();
  ctx.restore();
}
// Cành đào trong lọ.
function dao(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#4a3020'; ctx.lineCap = 'round';
  for (const [a, l, w] of [[-1.9, 300, 10], [-1.4, 340, 9], [-1.1, 260, 8], [-2.3, 220, 7]]) { ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(0, -60); ctx.quadraticCurveTo(Math.cos(a) * l * 0.4 + 20, -60 + Math.sin(a) * l * 0.5, Math.cos(a) * l, -60 + Math.sin(a) * l); ctx.stroke(); }
  for (let i = 0; i < 46; i++) { const a = -2.4 + k.rand(i) * 1.5, r = 80 + k.rand(i + 9) * 260; ctx.fillStyle = k.rand(i + 3) > 0.3 ? '#f08aa8' : '#f8c0d0'; ctx.beginPath(); ctx.arc(Math.cos(a) * r, -60 + Math.sin(a) * r, 9 + k.rand(i + 5) * 6, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#3a6a8a'; ctx.beginPath(); ctx.moveTo(-40, -70); ctx.lineTo(40, -70); ctx.lineTo(50, 0); ctx.lineTo(-50, 0); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// Bàn nhà bà ngày Tết (nền cận gói quà).
function banTet(k) {
  cached(k, `bantet162|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#3a2a22'; ctx.fillRect(-50, -50, 2020, 1200);
    ctx.fillStyle = '#4a362a'; for (let x = 0; x < 1920; x += 90) ctx.fillRect(x, 0, 4, 700);
    ctx.fillStyle = '#c83a2a'; ctx.fillRect(1240, 200, 160, 300); ctx.fillStyle = '#e8c45a'; ctx.font = '700 120px serif'; ctx.textAlign = 'center'; ctx.fillText('福', 1320, 400);
    ctx.fillStyle = '#6a4428'; ctx.fillRect(-50, 700, 2020, 400); ctx.fillStyle = '#7e5434'; ctx.fillRect(-50, 690, 2020, 24);
  });
}
// Phòng khách nhà tôi (thành phố, chiều tối).
function nhaToi(k) {
  cached(k, `nhatoi162|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#c8bca8'; ctx.fillRect(-50, -50, 2020, 1200); ctx.fillStyle = '#8a7a66'; ctx.fillRect(-50, 940, 2020, 200);
    ctx.fillStyle = '#1e2440'; ctx.fillRect(1100, 180, 380, 440); const g = ctx.createLinearGradient(0, 180, 0, 620); g.addColorStop(0, '#2a3058'); g.addColorStop(1, '#c87a6a'); ctx.fillStyle = g; ctx.fillRect(1114, 194, 352, 412);
    for (let i = 0; i < 9; i++) { const bx = 1114 + i * 40, bh = 80 + (i * 37) % 160; ctx.fillStyle = '#1a1e30'; ctx.fillRect(bx, 606 - bh, 36, bh); for (let j = 0; j < 4; j++) { ctx.fillStyle = 'rgba(255,210,140,0.8)'; if ((i + j) % 2) ctx.fillRect(bx + 8, 606 - bh + 16 + j * 24, 8, 8); } }
    ctx.strokeStyle = '#e8e2d2'; ctx.lineWidth = 12; ctx.strokeRect(1100, 180, 380, 440);
    ctx.fillStyle = '#6a4a32'; ctx.fillRect(480, 560, 360, 16); ctx.fillRect(480, 400, 360, 16); for (let i = 0; i < 7; i++) { ctx.fillStyle = ['#7a3a2a', '#2a4a6a', '#5a6a3a', '#8a7a4a'][i % 4]; ctx.fillRect(500 + i * 40, 470 - (i % 2) * 10, 32, 90 + (i % 2) * 10); }
  });
}
// Hành lang bệnh viện: phối cảnh một điểm, tường xanh nhạt, cửa sổ sáng cuối hành lang, băng ghế.
function hanhLangBV(k) {
  cached(k, `bv162|${k.W}`, () => {
    const ctx = k.ctx, vx = 960, vy = 470;
    ctx.fillStyle = '#c8d8d0'; ctx.fillRect(-50, -50, 2020, 1200);
    ctx.fillStyle = '#e8ece8'; ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(1970, -50); ctx.lineTo(vx + 200, vy - 200); ctx.lineTo(vx - 200, vy - 200); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d8dcd4'; ctx.beginPath(); ctx.moveTo(-50, 1130); ctx.lineTo(1970, 1130); ctx.lineTo(vx + 200, vy + 200); ctx.lineTo(vx - 200, vy + 200); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,130,120,0.35)'; ctx.lineWidth = 3; for (let i = -10; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(vx + i * 22, vy + 200); ctx.lineTo(vx + i * 220, 1130); ctx.stroke(); }
    for (const yy of [720, 820, 960]) { const t = (yy - (vy + 200)) / (1130 - vy - 200); ctx.beginPath(); ctx.moveTo(vx - 200 - t * 1210, yy); ctx.lineTo(vx + 200 + t * 1210, yy); ctx.stroke(); }
    ctx.fillStyle = '#b4c8be'; ctx.beginPath(); ctx.moveTo(-50, 1130); ctx.lineTo(vx - 200, vy + 200); ctx.lineTo(vx - 200, vy + 120); ctx.lineTo(-50, 820); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(1970, 1130); ctx.lineTo(vx + 200, vy + 200); ctx.lineTo(vx + 200, vy + 120); ctx.lineTo(1970, 820); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f4f8f0'; ctx.fillRect(vx - 200, vy - 200, 400, 400); const gl = ctx.createRadialGradient(vx, vy, 20, vx, vy, 420); gl.addColorStop(0, 'rgba(255,255,240,0.9)'); gl.addColorStop(1, 'rgba(255,255,240,0)'); ctx.fillStyle = gl; ctx.fillRect(vx - 500, vy - 450, 1000, 900);
    ctx.strokeStyle = '#b8c0b8'; ctx.lineWidth = 8; ctx.strokeRect(vx - 120, vy - 140, 240, 250); ctx.beginPath(); ctx.moveTo(vx, vy - 140); ctx.lineTo(vx, vy + 110); ctx.stroke();
    for (const [x0, x1, side] of [[520, 680, -1], [1240, 1400, 1]]) { const t0 = Math.abs(x0 - vx) / 760, t1 = Math.abs(x1 - vx) / 760; ctx.fillStyle = '#8a9a92'; ctx.beginPath(); ctx.moveTo(x0, vy - 160 - t0 * 220); ctx.lineTo(x1, vy - 160 - t1 * 220); ctx.lineTo(x1, vy + 200 + t1 * 560); ctx.lineTo(x0, vy + 200 + t0 * 560); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#4a7a8a'; ctx.fillRect(1500, 760, 340, 26); ctx.fillRect(1520, 786, 14, 90); ctx.fillRect(1810, 786, 14, 90); ctx.fillRect(1500, 680, 340, 20);
  });
}
// Lá thư của mẹ (cận).
function thu(k, x, y, s = 1, p = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); ctx.scale(s, s); ctx.globalAlpha = p;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; ctx.fillStyle = '#efe6d0'; ctx.fillRect(-300, -400, 600, 800); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(150,170,200,0.4)'; ctx.lineWidth = 2; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(-260, -280 + i * 44); ctx.lineTo(260, -280 + i * 44); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(30,40,90,0.8)'; ctx.lineWidth = 3.5; for (let i = 1; i < 14; i++) { const w = i === 13 ? 200 : 500 - (i % 4) * 30; ctx.beginPath(); for (let xx = -250; xx < -250 + w; xx += 7) ctx.lineTo(xx, -290 + i * 44 + Math.sin(xx * 0.21 + i * 2) * 5 - Math.abs(Math.sin(xx * 0.07 + i)) * 6); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); ctx.scale(s, s); ctx.globalAlpha = p;
  k.text('Con gái của mẹ,', -60, -330, { size: 50, font: FONT.serif, weight: 'italic 600', color: '#1e2a5a' });
  ctx.restore();
}
// Ghế băng gỗ (vẽ trước người ngồi).
function ghe(k, x, yF, h, dir) { const { ctx } = k, sy = yF - h * 0.2, w = h * 0.3; ctx.fillStyle = '#8a5a34'; ctx.fillRect(x - w / 2, sy, w, 16); ctx.fillStyle = '#6a4226'; ctx.fillRect(x - w / 2 + 6, sy + 16, 12, yF - sy - 16); ctx.fillRect(x + w / 2 - 18, sy + 16, 12, yF - sy - 16); const bx = x - dir * w * 0.45; ctx.fillRect(bx - 7, sy - h * 0.3, 14, h * 0.3 + (yF - sy)); ctx.fillStyle = '#8a5a34'; ctx.fillRect(bx - 10, sy - h * 0.3, 20, 40); }
// Ghế băng dài (vẽ trước người ngồi): mặt ghế ngang hông người ngồi.
function benGhe(k, x, yF, h) { const { ctx } = k, sy = yF - h * 0.29; ctx.fillStyle = '#6a4226'; ctx.fillRect(x - 210, sy - h * 0.32, 18, h * 0.32 + 10); ctx.fillRect(x + 192, sy - h * 0.32, 18, h * 0.32 + 10); ctx.fillStyle = '#8a5a34'; ctx.fillRect(x - 220, sy - h * 0.34, 440, 22); ctx.fillRect(x - 220, sy, 440, 20); ctx.fillStyle = '#6a4226'; ctx.fillRect(x - 200, sy + 20, 16, yF - sy - 20); ctx.fillRect(x + 184, sy + 20, 16, yF - sy - 20); }
// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.4)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, light: o.light ?? L.lamp }); if (o.after) o.after(k); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
// Mẹ lên xe khách với người đàn ông lúc rạng sáng.
function lenXe(k, o = {}) {
  const w = o.w ?? 0;
  V((k) => {
    lang(k, 'dawn');
    xeKhach(k, 1500 - w, 1000, 1, { door: true, dust: w > 0 });
    if (!o.gone) {
      nguoi(k, 1130, 1000, 640, { ...BS, turn: -0.4, pose: 'stand', face: 'calm', look: -0.4, light: DAWN });
      nguoi(k, 900, 1000, 610, { ...ME, turn: o.lookBack ? -0.5 : 0.5, bodyTurn: 0.4, pose: 'stand', face: o.face ?? 'sad', tears: o.tears ?? 0, look: o.lookBack ? -0.7 : 0.3, light: DAWN }); tui(k, 965, 700, 0.75);
    }
  }, 1040)(k);
  grade(k, 'dusk', [{ x: 1300, y: 700, r: 500 }], { vig: 0.5 });
}

export default {
  meta: {
    title: 'Mẹ bỏ tôi lại, đi theo một người đàn ông lạ #shorts',
    description: 'Năm tôi lên sáu, mẹ lên chiếc xe khách với một người đàn ông lạ, không một lời từ biệt. Cả làng bảo mẹ tôi bỏ con theo trai. Ba mươi năm sau, tôi mới biết người đàn ông ấy là ai.\n\nTruyện hư cấu.',
    tags: ['mẹ bỏ con', 'chuyện gia đình', 'chuyện cảm động', 'tình mẹ', 'drama gia đình', 'chuyện éo le', 'shorts', 'chuyện nhà bên'],
    hashtags: ['tinhme', 'chuyengiadinh', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    voices: { me: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => {
      lang(k, 'dawn'); xeKhach(k, 1560, 1000, 1, { door: true });
      nguoi(k, 1200, 1000, 640, { ...BS, turn: -0.4, pose: 'stand', face: 'calm', look: -0.4, light: DAWN });
      nguoi(k, 980, 1000, 610, { ...ME, turn: -0.5, bodyTurn: 0.3, pose: 'stand', face: 'cry', tears: 0.8, look: -0.7, light: DAWN }); tui(k, 1040, 700, 0.75);
      nguoi(k, 640, 1020, 330, { ...BE6, turn: 0.5, pose: { l: 'down', r: 'point' }, face: 'cry', tears: 1, light: DAWN });
    }, 1000)(k);
    grade(k, 'dusk', [{ x: 1300, y: 700, r: 500 }], { vig: 0.45 });
    vl(k, 'MẸ BỎ TÔI', 290, 0, { size: 100 }); vl(k, 'THEO NGƯỜI LẠ', 410, 0, { size: 100, color: PAL.amber });
  },
  scenes: [
    { // hook: mẹ bỏ đi theo người lạ → 30 năm sau mới biết ông là ai
      say: '{a}Năm tôi lên sáu, mẹ bỏ tôi lại cho bà ngoại, đi theo một người đàn ông lạ. {b}Ba mươi năm sau, tôi mới biết người đàn ông ấy là ai.',
      sfx: [['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) {
          if (!mid(k, 'a', 'b', 0.5)) { V((k) => { lang(k, 'dawn'); nguoi(k, 980, 1010, 600, { ...BA, turn: 0.5, pose: 'hold', face: 'sad', look: 0.6, light: DAWN }); nguoi(k, 820, 1010, 330, { ...BE6, turn: 0.5, pose: 'stand', face: 'sad', look: 0.6, light: DAWN }); xeKhach(k, 1340, 760, 0.22, {}); })(k); grade(k, 'dusk', [{ x: 1300, y: 600, r: 400 }], { vig: 0.5 }); vl(k, 'BỎ TÔI LẠI', 330, 'a', { size: 96 }); return; }
          lenXe(k); vl(k, 'THEO NGƯỜI LẠ', 330, 0, { size: 96, color: PAL.amber }); return;
        }
        can(k, TOI, (k) => hanhLangBV(k), { face: 'sad', turn: 0.2, lookY: 0.2, light: L.day, look2: 'mist' });
        vl(k, 'ÔNG ẤY LÀ AI?', 330, 'b', { size: 96 });
      },
    },
    { // bố mất → mẹ lên xe → làng phán xét → tôi lớn lên với cái tên
      say: '{a}Bố tôi mất khi tôi lên bốn. {b}Hai năm sau, một sáng, mẹ lên chiếc xe khách với người đàn ông ấy, không một lời từ biệt. {c}Cả làng bảo mẹ tôi lẳng lơ, bỏ con theo trai. {d}Tôi lớn lên với cái tên: con của con mẹ bỏ đi.',
      sfx: [['whoosh', ['b', 2.5], 0.3], ['snap', 'c', 0.3], ['snap', 'd', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { gianTho(k); nguoi(k, 700, 1040, 620, { ...ME_TANG, turn: 0.45, pose: 'hold', face: 'cry', tears: 0.7, lookY: 0.4, light: L.lamp }); nguoi(k, 1230, 1040, 290, { ...BE6, turn: -0.5, pose: 'stand', face: 'sad', light: L.lamp }); })(k); grade(k, 'warm', [{ x: 960, y: 600, r: 500 }], { vig: 0.55 }); vl(k, 'BỐ MẤT', 330, 'a', { size: 100 }); return; }
        if (!after(k, 'c')) {
          if (!mid(k, 'b', 'c', 0.55)) { lenXe(k); vl(k, 'MỘT SÁNG', 330, 'b', { size: 96 }); return; }
          const w = (k.t - (k.cue('b') + (k.cue('c') - k.cue('b')) * 0.55)) * 260;
          lenXe(k, { w, gone: true }); vl(k, 'KHÔNG LỜI TỪ BIỆT', 330, 0, { size: 82, color: PAL.amber }); return;
        }
        if (!after(k, 'd')) { V((k) => { lang(k, 'day'); nguoi(k, 760, 1010, 600, { ...XOM1, turn: 0.5, pose: 'cover', face: 'suspicious', look: 0.7, light: L.day }); nguoi(k, 1000, 1010, 560, { ...XOM2, turn: -0.5, pose: 'cross', face: 'suspicious', look: -0.7, talk: 0.5, light: L.day }); nguoi(k, 1230, 1010, 620, { ...XOM3, turn: -0.4, pose: 'point', face: 'angry', light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'LẲNG LƠ, BỎ CON', 330, 'c', { size: 88 }); return; }
        V((k) => { truong(k); nguoi(k, 1210, 1000, 400, { ...K1, turn: -0.5, pose: 'point', face: 'smirk', light: L.day }); nguoi(k, 1340, 1000, 380, { ...K2, turn: -0.5, pose: 'cover', face: 'suspicious', look: -0.6, light: L.day }); cap(k, 760, 760, 0.9); nguoi(k, 760, 1000, 420, { ...BE10, turn: -0.2, pose: 'hold', face: 'sad', lookY: 0.5, light: L.day }); })(k);
        grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'CON MẸ BỎ ĐI', 330, 'd', { size: 96, color: PAL.amber });
      },
    },
    { // gài: quà Tết không tên, bà cầm lên lại khóc
      say: '{a}Tết nào cũng có một gói quà gửi về, không ghi tên. {b}Bà ngoại cầm lên, lại khóc.',
      sfx: [['sparkle', 'a', 0.25]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { banTet(k); dao(k, 700, 760, 1.1); goiQua(k, 1060, 800, 1.2); })(k); grade(k, 'warm', [{ x: 1060, y: 700, r: 500 }], { vig: 0.5 }); vl(k, 'QUÀ KHÔNG TÊN', 330, 'a', { size: 96 }); return; }
        V((k) => { banTet(k); dao(k, 520, 760, 0.9); benGhe(k, 900, 1040, 600); nguoi(k, 900, 1040, 600, { ...BA, sit: true, turn: 0.3, pose: 'hold', face: 'cry', tears: 1, lookY: 0.5, light: L.lamp }); goiQua(k, 920, 760, 0.42); nguoi(k, 1230, 1040, 560, { ...TEEN, turn: -0.5, pose: 'stand', face: 'sad', look: -0.5, light: L.lamp }); })(k);
        grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'BÀ LẠI KHÓC', 330, 'b', { size: 96, color: PAL.amber });
      },
    },
    { // lật: 30 năm sau, bệnh viện gọi về; người đàn ông là bác sĩ
      say: '{a}Ba mươi năm sau, một bệnh viện ở thành phố gọi về: mẹ tôi mất. {b}Mẹ nhiễm HIV từ bố tôi. Người đàn ông lạ hôm ấy, là bác sĩ đưa mẹ đi điều trị.',
      sfx: [['stinger', 'a', 0.3], ['heartbeat', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) {
          V((k) => { nhaToi(k); nguoi(k, 900, 1040, 640, { ...TOI, turn: 0.2, pose: 'phone', face: mid(k, 'a', 'b', 0.55) ? 'shock' : 'calm', light: L.lamp }); })(k);
          grade(k, 'warm', [{ x: 1290, y: 400, r: 400 }], { vig: 0.5 });
          if (!mid(k, 'a', 'b', 0.55)) vl(k, 'BA MƯƠI NĂM SAU', 330, 'a', { size: 84 }); else vl(k, 'MẸ TÔI MẤT', 330, 0, { size: 96, color: PAL.amber });
          return;
        }
        if (!mid(k, 'b', 'end', 0.4)) {
          V((k) => { hanhLangBV(k); nguoi(k, 1130, 1060, 640, { ...BS_GIA, turn: -0.4, pose: 'hold', face: 'sad', hold: 'letter', light: L.day }); const c = k.ctx; c.save(); c.translate(1118, 690); c.rotate(-0.1); c.fillStyle = '#f4f0e4'; c.fillRect(-42, -56, 84, 112); c.strokeStyle = 'rgba(40,50,90,0.6)'; c.lineWidth = 2.5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-30, -38 + i * 16); c.lineTo(30 - (i % 2) * 14, -38 + i * 16); c.stroke(); } c.restore(); nguoi(k, 780, 1060, 620, { ...TOI, turn: 0.45, pose: 'hold', face: 'shock', light: L.day }); })(k);
          grade(k, 'mist', [{ x: 960, y: 470, r: 500 }], { vig: 0.45 }); vl(k, 'LÂY TỪ BỐ TÔI', 330, 'b', { size: 92 }); return;
        }
        lenXe(k); taiHien(k, 0.6);
        vl(k, 'NGƯỜI LẠ: BÁC SĨ', 330, 0, { size: 88, color: PAL.amber });
      },
    },
    { // lời mẹ trong thư: lý do ngược đời
      say: [{ v: 'me', text: '{a}Mẹ ở lại, con sẽ là con của người bệnh.' }, { v: 'me', text: 'Không ai cho con chơi cùng.' }, { v: 'me', text: '{b}Mẹ đi, con chỉ là con của người đàn bà hư.' }, { v: 'me', text: 'Thà vậy còn hơn.' }],
      sfx: [['heartbeat', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) {
          if (!mid(k, 'a', 'b', 0.45)) { den(k, '#1a120c'); thu(k, 540, 900, 1.15, k.at('a', 0.6)); grade(k, 'warm', [{ x: 540, y: 900, r: 600 }], { vig: 0.5 }); vl(k, '"CON CỦA NGƯỜI BỆNH"', 330, 'a', { size: 76 }); return; }
          V((k) => { lang(k, 'day'); nguoi(k, 1180, 1010, 400, { ...K3, turn: 0.6, walk: k.t * 2.4, face: 'blank', light: L.day }); nguoi(k, 1320, 1010, 380, { ...K4, turn: 0.6, walk: k.t * 2.6 + 1, face: 'blank', light: L.day }); nguoi(k, 780, 1010, 330, { ...BE6, turn: 0.4, pose: 'stand', face: 'sad', tears: 0.5, look: 0.6, light: L.day }); })(k);
          taiHien(k, 0.75); vl(k, '"KHÔNG AI CHƠI CÙNG"', 330, 0, { size: 76 }); return;
        }
        can(k, ME, (k) => lang(k, 'dawn'), { face: 'cry', tears: 1, turn: -0.15, talk: 0.55, light: DAWN, look2: 'dusk' }); taiHien(k, 0.35);
        vl(k, '"THÀ VẬY CÒN HƠN"', 330, 'b', { size: 86, color: PAL.amber });
      },
    },
    { // chốt hy sinh
      say: '{a}Ba mươi năm, mẹ chọn làm người đàn bà bỏ con, {b}để con mẹ được lớn lên như mọi đứa trẻ khác.',
      tail: 0.8,
      draw(k) {
        if (!after(k, 'b')) { V((k) => { lang(k, 'dusk'); nguoi(k, 900, 1010, 640, { ...TOI, turn: 0.3, pose: 'hold', hold: 'letter', face: 'cry', tears: 1, lookY: 0.5, light: L.dusk }); })(k); grade(k, 'dusk', [{ x: 1400, y: 600, r: 500 }], { vig: 0.5 }); vl(k, 'NGƯỜI ĐÀN BÀ BỎ CON', 330, 'a', { size: 70 }); return; }
        V((k) => { lang(k, 'day'); const j = Math.abs(Math.sin(k.t * 5)) * 30; nguoi(k, 760, 1010 - j, 330, { ...BE6, turn: 0.4, pose: { l: 'down', r: 'wave' }, face: 'happy', light: L.day }); nguoi(k, 1000, 1010, 400, { ...K3, turn: -0.3, walk: k.t * 3, pose: 'wave', face: 'happy', light: L.day }); nguoi(k, 1200, 1010 - Math.abs(Math.sin(k.t * 5 + 1.5)) * 26, 380, { ...K4, turn: -0.5, pose: { l: 'wave', r: 'down' }, face: 'happy', light: L.day }); })(k);
        grade(k, 'warm', [], { vig: 0.4 });
        vl(k, 'NHƯ MỌI ĐỨA TRẺ', 330, 'b', { size: 92, color: PAL.amber });
      },
    },
  ],
};
