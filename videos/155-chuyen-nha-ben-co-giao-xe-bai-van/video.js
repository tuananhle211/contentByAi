// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập thử 05 (23/11/2026): Cô giáo xé bài văn.
// Công thức như 154: hook nghịch lý → dựng "ác" (3 nhịp + phán xét) → biến cố → lật bằng vật chứng → lời nhân vật ngược đời → câu chốt.
// Giọng: tôi (người kể, nữ) female-capcut · cô giáo mi-pham.
// Sổ dữ kiện: tôi lớp 7, 12 tuổi · đề văn "kể về gia đình em", tôi viết 4 trang thật (mẹ làm đêm, hai chị em ở nhà, có hôm nhịn đói)
// · cô cho 2 điểm, xé đôi trên bục, "Bịa đặt. Viết lại." · phụ huynh làm đơn đòi đổi cô · tuần sau tôi được miễn học phí + suất cơm trưa (gài)
// · 20 năm sau cô mất, con gái cô đưa bài văn dán băng dính + hồ sơ xin miễn học phí chữ cô.
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { phongAn, grade, taiHien, banTho } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const HAND = 'Pangolin';
const TOI = { body: 'girl', skin: '#f0cfb2', eyes: '#3a2620', hair: 'pony', hairColor: '#1e1616', layers: [{ type: 'shirt', color: '#f4f2ec' }], bottom: { type: 'pleated', color: '#26325a', len: 0.36 }, shoes: { type: 'sneakers', color: '#e8e4dc' }, scarf: { color: '#c8302a' }, phase: 4.4 };
const TOI_LON = { body: 'woman', skin: '#ecc8aa', eyes: '#3a2620', hair: 'long', hairColor: '#1e1616', layers: [{ type: 'blouse', color: '#5a7a9a' }], bottom: { type: 'slacks', color: '#2e2a36' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 2.2 };
const CO = { body: 'woman', skin: '#e8c4a4', eyes: '#2a1e18', hair: 'clip', hairColor: '#2a2020', clipColor: '#5a2e2e', glasses: 'square', glassesColor: '#4a3a30', layers: [{ type: 'aodai', color: '#5f78b8' }], bottom: { type: 'slacks', color: '#ece8e0' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 1.3 };
const CON_CO = { body: 'woman', skin: '#e2bc9c', eyes: '#2a1e18', hair: 'bun', hairColor: '#2a2420', layers: [{ type: 'blouse', color: '#e8dcc8' }, { type: 'cardigan', color: '#7a5244' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 5.1 };
const EM = { body: 'kid', skin: '#f0cfb2', eyes: '#3a2620', hair: 'messy', hairColor: '#1e1616', layers: [{ type: 'tee', color: '#c87a4a' }], bottom: { type: 'cargo', color: '#4a5a6a' }, shoes: { type: 'sneakers', color: '#d8d0c0' }, phase: 3.3 };
const HS = (i) => ({ body: i % 2 ? 'girl' : 'kid', skin: ['#f0cfb2', '#e4bc98', '#f2d6bc', '#dcb08c'][i % 4], eyes: '#2a1e18', hair: ['short', 'bob', 'messy', 'long', 'curtain', 'pony'][i % 6], hairColor: '#1e1818', layers: [{ type: 'shirt', color: '#f4f2ec' }], bottom: { type: 'slacks', color: '#26325a' }, shoes: { type: 'sneakers', color: '#e8e4dc' }, scarf: { color: '#c8302a' }, phase: i * 1.7 });
const PH1 = { body: 'man', skin: '#d8b08a', eyes: '#2e2420', hair: 'short', hairColor: '#1e1a1a', layers: [{ type: 'shirt', color: '#4a6a8a' }], bottom: { type: 'slacks', color: '#2e3038' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 1.7 };
const PH2 = { body: 'woman', skin: '#e0b898', eyes: '#2a1e18', hair: 'perm', hairColor: '#2a2018', layers: [{ type: 'blouse', color: '#a05a5a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 2.9 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(Array.isArray(cue) ? k.cue(cue[0], cue[1]) : cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// ---------- bối cảnh ----------
// Lớp học nhìn về phía bảng: tường vàng, bảng xanh, cửa sổ trái, bục giảng.
function lopHoc(k, o = {}) {
  cached(k, `lop155|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#e4cf94'; ctx.fillRect(-50, -50, 2020, 800);
    ctx.fillStyle = 'rgba(160,120,60,0.08)'; for (let i = 0; i < 40; i++) ctx.fillRect(k.rand(i) * 1920, k.rand(i + 40) * 700, 30 + k.rand(i + 80) * 90, 20 + k.rand(i + 9) * 60);
    ctx.fillStyle = '#6f8f72'; ctx.fillRect(-50, 700, 2020, 200); ctx.fillStyle = '#5a7a5e'; ctx.fillRect(-50, 696, 2020, 8);
    // cửa sổ trái + phải
    for (const wx of [80, 1640]) { ctx.fillStyle = '#9ec4d8'; ctx.fillRect(wx, 230, 220, 380); ctx.fillStyle = '#7ab07a'; ctx.beginPath(); ctx.ellipse(wx + 110, 560, 160, 90, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#4a6a8a'; ctx.lineWidth = 12; ctx.strokeRect(wx, 230, 220, 380); ctx.lineWidth = 5; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(wx + i * 55, 230); ctx.lineTo(wx + i * 55, 610); ctx.stroke(); } }
    // bảng
    ctx.fillStyle = '#7a5a3a'; ctx.fillRect(500, 200, 920, 400); ctx.fillStyle = '#2c4a3c'; ctx.fillRect(516, 216, 888, 368);
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 12; i++) ctx.fillRect(540 + k.rand(i + 200) * 800, 240 + k.rand(i + 220) * 300, 120, 30);
    ctx.fillStyle = '#6a4a2e'; ctx.fillRect(500, 600, 920, 16);
    // bục giảng
    ctx.fillStyle = '#9a7a56'; ctx.fillRect(380, 880, 1160, 60); ctx.fillStyle = '#7a5e40'; ctx.fillRect(380, 930, 1160, 20);
    // nền gạch
    ctx.fillStyle = '#b8a88a'; ctx.fillRect(-50, 950, 2020, 200); ctx.strokeStyle = 'rgba(90,70,50,0.35)'; ctx.lineWidth = 3; for (let x = -40; x < 1960; x += 120) { ctx.beginPath(); ctx.moveTo(x, 950); ctx.lineTo(x - 60, 1080); ctx.stroke(); }
    // bàn giáo viên (phải)
    ctx.fillStyle = '#8a6440'; ctx.fillRect(1250, 760, 300, 24); ctx.fillStyle = '#6e4e30'; ctx.fillRect(1262, 784, 276, 100);
  });
  k.text('Tập làm văn', 800, 290, { size: 44, font: HAND, weight: 400, color: 'rgba(245,245,235,0.85)' });
  k.text('Đề: Kể về gia đình em', 800, 380, { size: 58, font: HAND, weight: 400, color: 'rgba(250,250,240,0.95)' });
  if (o.chalk !== false) k.text('Ngày 14 tháng 10', 1240, 250, { size: 30, font: HAND, weight: 400, color: 'rgba(245,245,235,0.6)' });
}
// Lớp nhìn từ bục xuống: tường sau, cửa sổ, đồng hồ.
function lopSau(k) {
  cached(k, `lopsau155|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#e4cf94'; ctx.fillRect(-50, -50, 2020, 1200);
    ctx.fillStyle = '#6f8f72'; ctx.fillRect(-50, 620, 2020, 300);
    for (const wx of [200, 1500]) { ctx.fillStyle = '#9ec4d8'; ctx.fillRect(wx, 190, 220, 340); ctx.strokeStyle = '#4a6a8a'; ctx.lineWidth = 12; ctx.strokeRect(wx, 190, 220, 340); }
    ctx.fillStyle = '#c9a24a'; ctx.fillRect(760, 250, 400, 220); ctx.fillStyle = '#efe7d0'; ctx.fillRect(776, 266, 368, 188);
    ctx.fillStyle = '#c8302a'; ctx.fillRect(800, 290, 140, 90); ctx.fillStyle = '#4a7ab0'; ctx.fillRect(960, 290, 160, 60); ctx.fillStyle = '#8a8a6a'; ctx.fillRect(960, 366, 160, 70); ctx.fillStyle = '#7aa06a'; ctx.fillRect(800, 396, 140, 40);
    ctx.fillStyle = '#b8a88a'; ctx.fillRect(-50, 900, 2020, 300);
  });
}
// Bàn học sinh (mặt trước che chân người ngồi). x tâm, yTop mặt bàn, w rộng, yF sàn.
function banHS(k, x, yTop, w, yF) {
  const { ctx } = k;
  ctx.fillStyle = '#9a6e44'; ctx.fillRect(x - w / 2, yTop, w, 20);
  ctx.fillStyle = '#7e5634'; ctx.fillRect(x - w / 2 + 10, yTop + 20, w - 20, (yF - yTop) * 0.62);
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x - w / 2 + 10, yTop + 20, w - 20, 10);
  ctx.fillStyle = '#5e3e24'; ctx.fillRect(x - w / 2 + 14, yTop + 20, 14, yF - yTop - 20); ctx.fillRect(x + w / 2 - 28, yTop + 20, 14, yF - yTop - 20);
}
// Ghế (từ 153).
function ghe(k, x, yF, h, dir) { const { ctx } = k, sy = yF - h * 0.2, w = h * 0.3; ctx.fillStyle = '#8a5a34'; ctx.fillRect(x - w / 2, sy, w, 16); ctx.fillStyle = '#6a4226'; ctx.fillRect(x - w / 2 + 6, sy + 16, 12, yF - sy - 16); ctx.fillRect(x + w / 2 - 18, sy + 16, 12, yF - sy - 16); const bx = x - dir * w * 0.45; ctx.fillRect(bx - 7, sy - h * 0.3, 14, h * 0.3 + (yF - sy)); ctx.fillStyle = '#8a5a34'; ctx.fillRect(bx - 10, sy - h * 0.3, 20, 40); }
// Ghế băng dài.
function bang(k, x0, x1, yF, h) { const { ctx } = k, sy = yF - h * 0.2; ctx.fillStyle = '#8a5a34'; ctx.fillRect(x0, sy, x1 - x0, 18); ctx.fillStyle = '#6a4226'; ctx.fillRect(x0 + 12, sy + 18, 14, yF - sy - 18); ctx.fillRect(x1 - 26, sy + 18, 14, yF - sy - 18); }
// Hành lang trường (phụ huynh làm đơn): tường vàng, cột, biển phòng.
function hanhLang(k) {
  cached(k, `hl155|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#e8d49a'; ctx.fillRect(-50, -50, 2020, 1000);
    ctx.fillStyle = '#c8b47a'; ctx.fillRect(-50, 760, 2020, 160);
    for (const cx of [300, 1640]) { ctx.fillStyle = '#d8c48a'; ctx.fillRect(cx - 50, 0, 100, 950); ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(cx + 30, 0, 20, 950); }
    ctx.fillStyle = '#5a3e2a'; ctx.fillRect(1080, 330, 300, 590); ctx.fillStyle = '#7a5a3a'; ctx.fillRect(1098, 348, 128, 560); ctx.fillRect(1234, 348, 128, 560);
    ctx.fillStyle = '#2a4a7a'; ctx.fillRect(1090, 230, 280, 70);
    ctx.fillStyle = '#9a9488'; ctx.fillRect(-50, 920, 2020, 200);
  });
  k.text('BAN GIÁM HIỆU', 1230, 266, { size: 30, font: FONT.sans, weight: 800, color: '#f0e6c8' });
}
// Nhà tôi ban đêm: phòng nhỏ, bóng đèn tròn, cửa sổ tối, đồng hồ khuya.
function nhaToi(k) {
  cached(k, `nha155|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#4a3e36'; ctx.fillRect(-50, -50, 2020, 1000);
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 30; i++) ctx.fillRect(k.rand(i + 5) * 1920, k.rand(i + 50) * 800, 60 + k.rand(i) * 140, 40 + k.rand(i + 3) * 80);
    ctx.fillStyle = '#0c1424'; ctx.fillRect(1220, 240, 240, 300); ctx.strokeStyle = '#2a221c'; ctx.lineWidth = 14; ctx.strokeRect(1220, 240, 240, 300); ctx.lineWidth = 6; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(1220 + i * 60, 240); ctx.lineTo(1220 + i * 60, 540); ctx.stroke(); }
    ctx.fillStyle = '#e8e0d0'; ctx.beginPath(); ctx.arc(640, 330, 56, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 7; ctx.stroke();
    ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(640, 330); ctx.lineTo(640 + 28, 330 + 14); ctx.stroke(); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(640, 330); ctx.lineTo(640, 290); ctx.stroke();
    ctx.fillStyle = '#2e2620'; ctx.fillRect(-50, 940, 2020, 200);
    ctx.strokeStyle = '#1a1410'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(960, -10); ctx.lineTo(960, 160); ctx.stroke();
  });
  const { ctx } = k;
  ctx.fillStyle = '#fff2c0'; ctx.beginPath(); ctx.arc(960, 180, 22, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createRadialGradient(960, 200, 10, 960, 400, 620); g.addColorStop(0, 'rgba(255,220,150,0.35)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.fillRect(300, 0, 1320, 1080);
}
// Phản gỗ (giường tre/gỗ thấp) cho hai chị em ngồi.
function phan(k, x0, x1, yF, h) { const { ctx } = k, sy = yF - h * 0.2; ctx.fillStyle = '#6a4a30'; ctx.fillRect(x0, sy, x1 - x0, 24); ctx.fillStyle = '#4a3220'; ctx.fillRect(x0 + 10, sy + 24, 20, yF - sy - 24); ctx.fillRect(x1 - 30, sy + 24, 20, yF - sy - 24); ctx.fillRect(x0 + 10, sy + 24, x1 - x0 - 20, 14); }
// Căng tin: tường xanh nhạt, ô cửa bán cơm.
function cangTin(k) {
  cached(k, `ct155|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#cfdcc8'; ctx.fillRect(-50, -50, 2020, 1000);
    ctx.fillStyle = '#9ab09a'; ctx.fillRect(-50, 680, 2020, 240);
    ctx.fillStyle = '#5a6a5a'; ctx.fillRect(1180, 260, 420, 260); ctx.fillStyle = '#e8e2d0'; ctx.fillRect(1196, 276, 388, 228);
    ctx.fillStyle = '#b8b8b0'; ctx.fillRect(1196, 440, 388, 64); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#8a8a84'; ctx.beginPath(); ctx.ellipse(1250 + i * 95, 446, 38, 12, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#9a9488'; ctx.fillRect(-50, 920, 2020, 200);
  });
}
// Phòng đêm của cô: tường tối, cửa sổ, đèn bàn.
function phongCo(k) {
  cached(k, `pc155|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#3a3440'; ctx.fillRect(-50, -50, 2020, 1000);
    ctx.fillStyle = '#0c1424'; ctx.fillRect(540, 200, 260, 320); ctx.strokeStyle = '#2a2430'; ctx.lineWidth = 14; ctx.strokeRect(540, 200, 260, 320); ctx.fillStyle = '#e8e4d0'; ctx.beginPath(); ctx.arc(720, 270, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a3a30'; ctx.fillRect(1240, 160, 240, 420); for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { ctx.fillStyle = ['#8a3a2a', '#3a5a7a', '#c8a24a', '#5a7a4a'][(r + i) % 4]; ctx.fillRect(1256 + i * 24, 190 + r * 100, 18, 70 + (i % 3) * 6); }
    ctx.fillStyle = '#26222a'; ctx.fillRect(-50, 940, 2020, 200);
  });
}
// Bàn làm việc (mặt trước) + đèn bàn. Vẽ SAU người ngồi.
function banLamViec(k, x, yTop, w, yF, lamp = true) {
  const { ctx } = k;
  ctx.fillStyle = '#6a4a30'; ctx.fillRect(x - w / 2, yTop, w, 22); ctx.fillStyle = '#4e3420'; ctx.fillRect(x - w / 2 + 12, yTop + 22, w - 24, yF - yTop - 22);
  if (lamp) {
    const lx = x + w / 2 - 90;
    ctx.fillStyle = '#2a4a3a'; ctx.fillRect(lx - 30, yTop - 12, 60, 12); ctx.strokeStyle = '#2a4a3a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(lx, yTop - 12); ctx.lineTo(lx - 30, yTop - 150); ctx.lineTo(lx - 110, yTop - 170); ctx.stroke();
    ctx.fillStyle = '#2a5a44'; ctx.beginPath(); ctx.moveTo(lx - 150, yTop - 140); ctx.lineTo(lx - 70, yTop - 200); ctx.lineTo(lx - 50, yTop - 160); ctx.closePath(); ctx.fill();
    const g = ctx.createRadialGradient(lx - 120, yTop, 10, lx - 120, yTop, 420); g.addColorStop(0, 'rgba(255,220,150,0.45)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.fillRect(x - w, yTop - 500, w * 2, 700);
  }
}
// ---------- đạo cụ ----------
// Trang bài văn (toạ độ cục bộ −220..220 × −290..290).
function trangVan(k, o = {}) {
  const { ctx } = k;
  ctx.fillStyle = o.old ? '#e8dcbc' : '#f6f2e6'; ctx.fillRect(-220, -290, 440, 580);
  ctx.strokeStyle = 'rgba(90,140,200,0.35)'; ctx.lineWidth = 2; for (let y = -170; y < 280; y += 34) { ctx.beginPath(); ctx.moveTo(-220, y); ctx.lineTo(220, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(200,60,60,0.5)'; ctx.beginPath(); ctx.moveTo(-150, -290); ctx.lineTo(-150, 290); ctx.stroke();
  k.text('Kể về gia đình em', 20, -220, { size: 34, font: HAND, weight: 400, color: '#1f3070' });
  const ln = ['Mẹ em đi làm đêm.', 'Hai chị em ở nhà', 'một mình. Có hôm', 'em nhịn đói, nhường', 'cơm cho em trai...'];
  ln.forEach((s, i) => k.text(s, -138, -153 + i * 34 - 12, { size: 27, font: HAND, weight: 400, color: '#24358a', align: 'left' }));
  ctx.strokeStyle = 'rgba(36,53,138,0.75)'; ctx.lineWidth = 2.5; for (let i = 5; i < 12; i++) { ctx.beginPath(); for (let x = -138; x < 200 - (i === 11 ? 150 : 0); x += 7) ctx.lineTo(x, -153 + i * 34 - 12 + Math.sin(x * 0.25 + i * 2) * 4); ctx.stroke(); }
  if (o.score !== false) { ctx.strokeStyle = '#d02a2a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-170, -235, 38, 0, Math.PI * 2); ctx.stroke(); k.text('2', -170, -232, { size: 56, font: HAND, weight: 400, color: '#d02a2a' }); }
}
// Bài văn: o.split 0..1 = hai nửa tách ra; o.tape = vết xé đã dán băng dính.
function baiVan(k, x, y, s, o = {}) {
  const { ctx } = k, sp = o.split ?? 0, torn = sp > 0 || o.tape;
  ctx.save(); ctx.translate(x, y); if (o.flat) ctx.scale(1, 0.32); ctx.rotate(o.rot ?? 0); ctx.scale(s, s); ctx.globalAlpha *= o.p ?? 1;
  if (!torn) { ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 20; ctx.fillStyle = '#f6f2e6'; ctx.fillRect(-220, -290, 440, 580); ctx.shadowColor = 'transparent'; trangVan(k, o); ctx.restore(); return; }
  const tear = []; for (let i = 0; i <= 24; i++) tear.push([((i % 2) ? 9 : -9) + Math.sin(i * 1.7) * 10, -290 + i * (580 / 24)]);
  for (const side of [-1, 1]) {
    ctx.save(); ctx.translate(side * sp * (o.spread ?? 70), sp * side * 14); ctx.rotate(side * sp * 0.12);
    const p = new Path2D(); p.moveTo(side * 222, -292); for (const [tx, ty] of tear) p.lineTo(tx, ty); p.lineTo(side * 222, 292); p.closePath();
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 18; ctx.fillStyle = '#f6f2e6'; ctx.fill(p); ctx.restore();
    ctx.save(); ctx.clip(p); trangVan(k, o); ctx.restore();
    ctx.strokeStyle = 'rgba(160,150,130,0.9)'; ctx.lineWidth = 2; ctx.beginPath(); tear.forEach(([tx, ty], i) => (i ? ctx.lineTo(tx, ty) : ctx.moveTo(tx, ty))); ctx.stroke();
    ctx.restore();
  }
  if (o.tape) { ctx.fillStyle = 'rgba(236,222,170,0.62)'; for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(0, -230 + i * 115); ctx.rotate(0.06 * (i % 2 ? 1 : -1)); ctx.fillRect(-60, -18, 120, 36); ctx.restore(); } }
  ctx.restore();
}
// Hồ sơ xin miễn học phí (chữ cô), kẹp ghim.
function donMien(k, x, y, s, p = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); ctx.scale(s, s); ctx.globalAlpha *= p;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 22; ctx.fillStyle = '#ece4d0'; ctx.fillRect(-240, -310, 480, 620); ctx.shadowColor = 'transparent';
  k.text('CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM', 0, -270, { size: 17, font: FONT.sans, weight: 800, color: '#2a2a2a' });
  k.text('ĐƠN XIN MIỄN HỌC PHÍ', 0, -205, { size: 36, font: FONT.sans, weight: 800, color: '#1a1a1a' });
  const ln = ['Kính gửi: Ban giám hiệu', 'Học sinh lớp 7A, 12 tuổi.', 'Mẹ làm ca đêm, nuôi hai', 'con nhỏ. Em thường nhịn', 'bữa trưa. Đề nghị miễn', 'học phí và cấp suất cơm.'];
  ln.forEach((t, i) => k.text(t, -205, -130 + i * 48, { size: 28, font: HAND, weight: 400, color: '#2a3a8a', align: 'left' }));
  k.text('Giáo viên chủ nhiệm', 110, 190, { size: 24, font: FONT.sans, weight: 600, color: '#2a2a2a' });
  ctx.strokeStyle = '#2a3a8a'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < 30; i++) ctx.lineTo(40 + i * 5, 245 + Math.sin(i * 0.9) * 14 - i * 0.6); ctx.stroke();
  ctx.strokeStyle = '#9a9aa0'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-200, -330); ctx.lineTo(-200, -250); ctx.arc(-185, -250, 15, Math.PI, 0, true); ctx.lineTo(-170, -320); ctx.stroke();
  ctx.restore();
}
// Thông báo dán bảng tin.
function thongBao(k, x, y, s, p = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(0.03); ctx.scale(s, s); ctx.globalAlpha *= p;
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 16; ctx.fillStyle = '#f4efe0'; ctx.fillRect(-230, -260, 460, 520); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#c8302a'; ctx.beginPath(); ctx.arc(0, -240, 12, 0, Math.PI * 2); ctx.fill();
  k.text('THÔNG BÁO', 0, -180, { size: 46, font: FONT.sans, weight: 800, color: '#a8221a' });
  k.text('Học sinh lớp 7A', 0, -90, { size: 30, font: FONT.sans, weight: 600, color: '#2a2a2a' });
  k.text('được MIỄN HỌC PHÍ', 0, -30, { size: 34, font: FONT.sans, weight: 800, color: '#1a1a1a' });
  k.text('và cấp SUẤT CƠM TRƯA', 0, 30, { size: 30, font: FONT.sans, weight: 800, color: '#1a1a1a' });
  ctx.fillStyle = 'rgba(40,40,40,0.5)'; for (let i = 0; i < 4; i++) ctx.fillRect(-180, 100 + i * 34, 360 - (i % 2) * 80, 8);
  ctx.restore();
}
// Khay cơm inox.
function khayCom(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#b8bcc0'; ctx.beginPath(); ctx.roundRect(-150, -40, 300, 80, 16); ctx.fill(); ctx.fillStyle = '#d8dce0'; ctx.beginPath(); ctx.roundRect(-140, -34, 280, 66, 12); ctx.fill();
  ctx.fillStyle = '#f8f6f0'; ctx.beginPath(); ctx.ellipse(-60, -4, 70, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c87a3a'; ctx.beginPath(); ctx.ellipse(50, -10, 40, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#5a9a4a'; ctx.beginPath(); ctx.ellipse(110, 6, 26, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// Hai nửa giấy trên tay khi xé (người đứng ở x, chân yF, cao h).
const xeTay = (k, x, yF, h, sp) => baiVan(k, x, yF - h * 0.6, h * 0.0011, { split: sp });

// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.35)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, blush: o.blush, light: o.light ?? L.lamp }); if (o.after) o.after(k); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
const anhCo = (k, cx, cy, s) => bust(k, cx, cy - 4, s * 0.9, { ...CO, face: 'smile', turn: 0.1, light: L.day });
const thoNen = (k) => { den(k, '#1a1210'); banTho(k, 960, 940, { watch: false, empty: true, photo: anhCo }); };
// Cô đứng trên bục, xé bài.
function coXe(k, sp, face = 'angry', talk = 0) {
  lopHoc(k);
  nguoi(k, 1190, 920, 720, { ...CO, turn: -0.15, pose: 'shrug', face, talk, light: L.day });
  baiVan(k, 1190, 920 - 0.6 * 720, 0.3, { split: sp, spread: 230 });
}
// Hàng học sinh ngồi nhìn lên (từ bục).
function caLop(k, face = 'grin', talk = 0.5, o = {}) {
  lopSau(k);
  const back = [[620, 0], [880, 1], [1140, 2], [1400, 3]];
  for (const [x, i] of back) { bang(k, x - 120, x + 120, 820, 420); nguoi(k, x, 820, 420, { ...HS(i), sit: true, turn: (960 - x) / 900, pose: i === 1 ? 'cover' : 'stand', face: o.face2 ?? face, talk: i % 2 ? talk : 0, light: L.day }); }
  banHS(k, 1010, 820 - 170, 1100, 820);
  const front = [[700, 4], [1220, 5]];
  for (const [x, i] of front) { bang(k, x - 140, x + 140, 1080, 560); nguoi(k, x, 1080, 560, { ...HS(i), sit: true, turn: (960 - x) / 700, pose: i === 4 ? 'point' : 'cover', face, talk, light: L.day }); }
  banHS(k, 960, 1080 - 226, 1200, 1080);
  if (o.after) o.after(k);
}

export default {
  meta: {
    title: 'Cô giáo xé bài văn của tôi trước cả lớp #shorts',
    description: 'Năm lớp bảy, tôi viết bốn trang về gia đình mình. Cô giáo cho điểm hai, xé đôi bài văn ngay trên bục giảng: "Bịa đặt. Viết lại." Hai mươi năm sau, con gái cô đưa tôi một tập giấy cũ.\n\nTruyện hư cấu.',
    tags: ['cô giáo', 'bài văn', 'chuyện cảm động', 'chuyện học trò', 'tình thầy trò', 'chuyện gia đình', 'shorts', 'chuyện nhà bên'],
    hashtags: ['cogiao', 'chuyencamdong', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    voices: { co: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { lopHoc(k); nguoi(k, 1190, 925, 600, { ...CO, turn: -0.15, pose: 'shrug', face: 'angry', light: L.day }); baiVan(k, 1190, 925 - 0.6 * 600, 0.26, { split: 0.85, spread: 230 }); nguoi(k, 720, 1060, 480, { ...TOI, turn: 0.5, pose: 'stand', face: 'sad', tears: 0.6, light: L.day }); }, 1000)(k);
    grade(k, 'mist', [], { vig: 0.45 });
    vl(k, 'CÔ GIÁO XÉ', 260, 0, { size: 104 }); vl(k, 'BÀI VĂN CỦA TÔI', 380, 0, { size: 96, color: PAL.amber });
  },
  scenes: [
    { // hook nghịch lý
      say: '{a}Năm lớp bảy, cô giáo xé bài văn của tôi trước cả lớp. {b}Hai mươi năm sau, tôi mới biết, đó là việc tốt nhất từng có người làm cho tôi.',
      sfx: [['scratch', ['a', 1.6], 0.35], ['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => coXe(k, k.at(k.cue('a', 1.5), 0.5), 'angry'), 1000)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'CÔ XÉ BÀI VĂN', 330, 'a', { size: 90 }); return; }
        if (!after(k, 'b', 1.8)) { V((k) => { phongAn(k, {}); nguoi(k, 960, 1040, 640, { ...TOI_LON, turn: 0.15, pose: 'hold', face: 'sad', lookY: 0.6, light: L.lamp }); baiVan(k, 960, 720, 0.36, { tape: true, old: true, rot: -0.05 }); })(k); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'HAI MƯƠI NĂM SAU', 330, 'b', { size: 80 }); return; }
        can(k, TOI_LON, (k) => phongAn(k, {}), { face: 'sad', tears: 0.8, turn: 0.15, lookY: 0.4 });
        vl(k, 'VIỆC TỐT NHẤT', 330, ['b', 1.8], { size: 90, color: PAL.amber });
      },
    },
    { // dựng "ác": đề văn → điểm hai, xé → "Bịa đặt" → cả lớp cười, phụ huynh làm đơn
      say: ['{a}Đề văn là: kể về gia đình em. Tôi viết bốn trang. {b}Cô cho tôi điểm hai, rồi xé đôi bài văn ngay trên bục giảng.', { v: 'co', text: '{c}Bịa đặt.' }, { v: 'co', text: 'Viết lại.' }, '{d}Cả lớp cười. Phụ huynh làm đơn lên trường, đòi đổi cô.'],
      sfx: [['scratch', ['b', 1.6], 0.35], ['snap', 'c', 0.3], ['snap', 'd', 0.3]],
      draw(k) {
        if (!after(k, 'a', 1.9)) { V((k) => lopHoc(k))(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'KỂ VỀ GIA ĐÌNH EM', 330, 'a', { size: 74 }); return; }
        if (!after(k, 'b')) { V((k) => { lopSau(k); bang(k, 760, 1160, 1080, 780); nguoi(k, 960, 1080, 780, { ...TOI, sit: true, turn: 0.1, pose: 'write', face: 'determined', lookY: 0.7, light: L.day }); banHS(k, 960, 1080 - 250, 900, 1080); baiVan(k, 700, 826, 0.4, { score: false, rot: -0.25, flat: true }); baiVan(k, 1210, 826, 0.4, { score: false, rot: 0.3, flat: true }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'BỐN TRANG', 330, ['a', 1.9], { size: 90 }); return; }
        if (!after(k, 'b', 0.9)) { den(k, '#2c4a3c'); baiVan(k, 540, 860, 1.25, { rot: -0.03 }); grade(k, 'mist', [], { vig: 0.5 }); vl(k, 'ĐIỂM HAI', 330, 'b', { size: 96, color: PAL.amber }); return; }
        if (!after(k, 'c')) { V((k) => coXe(k, k.at(k.cue('b', 1.0), 0.5), 'angry'), 1000)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'XÉ ĐÔI', 330, ['b', 0.9], { size: 100 }); return; }
        if (!after(k, 'd')) { can(k, CO, (k) => lopHoc(k), { face: 'angry', talk: 0.6, turn: 0.1, light: L.day, look2: 'mist' }); vl(k, '"BỊA ĐẶT"', 330, 'c', { size: 100, color: PAL.amber }); return; }
        if (!after(k, 'd', 0.95)) { V((k) => caLop(k, 'grin', 0.6))(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'CẢ LỚP CƯỜI', 330, 'd', { size: 90 }); return; }
        V((k) => { hanhLang(k); nguoi(k, 800, 1000, 640, { ...PH1, turn: 0.4, pose: 'present', face: 'angry', talk: 0.5, light: L.day }); nguoi(k, 1150, 1000, 600, { ...PH2, turn: 0.2, pose: 'cross', face: 'suspicious', light: L.day }); const g = k.ctx; g.save(); g.translate(960, 640); g.rotate(-0.08); g.fillStyle = '#f2eee2'; g.fillRect(-60, -80, 120, 160); g.fillStyle = 'rgba(40,40,40,0.6)'; for (let i = 0; i < 6; i++) g.fillRect(-44, -50 + i * 20, 88 - (i % 2) * 20, 6); g.restore(); k.text('ĐƠN', 960, 585, { size: 26, font: FONT.sans, weight: 800, color: '#a8221a' }); })(k);
        grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'ĐÒI ĐỔI CÔ', 330, ['d', 0.95], { size: 96, color: PAL.amber });
      },
    },
    { // gài: bài văn là thật · tuần sau được miễn học phí, có suất cơm
      say: '{a}Bài văn ấy, tôi viết thật. Chỉ là nhà tôi, không giống nhà các bạn. {b}Tuần sau đó, tôi bỗng được miễn học phí, có suất cơm trưa ở trường. Không ai nói vì sao.',
      sfx: [['heartbeat', 'a', 0.25], ['sparkle', 'b', 0.25]],
      draw(k) {
        if (!after(k, 'a', 1.7)) { V((k) => { nhaToi(k); phan(k, 680, 1260, 1000, 560); nguoi(k, 860, 1000, 560, { ...TOI, sit: true, turn: 0.35, pose: 'hold', face: 'sad', light: L.lamp }); nguoi(k, 1090, 1000, 440, { ...EM, sit: true, turn: -0.3, pose: 'stand', face: 'sad', look: -0.5, light: L.lamp }); const c = k.ctx; c.fillStyle = '#9a9a9a'; c.beginPath(); c.ellipse(960, 880, 70, 22, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = '#6a6a6a'; c.fillRect(890, 840, 140, 40); c.fillStyle = '#7a7a7a'; c.beginPath(); c.ellipse(960, 840, 70, 18, 0, 0, Math.PI * 2); c.fill(); })(k); grade(k, 'warm', [{ x: 540, y: 500, r: 520 }], { vig: 0.55 }); vl(k, 'TÔI VIẾT THẬT', 330, 'a', { size: 90 }); return; }
        if (!after(k, 'b')) { V((k) => { nhaToi(k); nguoi(k, 960, 1000, 640, { ...TOI, turn: -0.2, pose: 'stand', face: 'sad', look: -0.4, light: L.lamp }); const c = k.ctx; c.fillStyle = '#e8e0d0'; c.fillRect(1240, 820, 200, 120); k.text('Mẹ đi làm ca đêm', 1340, 870, { size: 22, font: HAND, weight: 400, color: '#2a3a8a' }); })(k); grade(k, 'warm', [{ x: 540, y: 500, r: 520 }], { vig: 0.55 }); vl(k, 'NHÀ TÔI KHÁC', 330, ['a', 1.7], { size: 90 }); return; }
        if (!after(k, 'b', 1.9)) { den(k, '#3a3022'); thongBao(k, 540, 880, 1.3, k.at('b', 0.5)); grade(k, 'warm', [{ x: 540, y: 880, r: 600 }], { vig: 0.5 }); vl(k, 'MIỄN HỌC PHÍ', 330, 'b', { size: 92, color: PAL.amber }); return; }
        V((k) => { cangTin(k); bang(k, 780, 1140, 1060, 600); nguoi(k, 960, 1060, 600, { ...TOI, sit: true, turn: 0.15, pose: 'hold', face: 'think', look: 0.4, light: L.day }); banHS(k, 960, 1060 - 236, 760, 1060); khayCom(k, 960, 812, 1); })(k);
        grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'KHÔNG AI NÓI VÌ SAO', 330, ['b', 1.9], { size: 70 });
      },
    },
    { // lật: cô mất · bài văn dán băng dính · hồ sơ chữ cô
      say: '{a}Hai mươi năm sau, cô mất. Con gái cô đưa tôi một tập giấy cũ: bài văn của tôi, được dán lại bằng băng dính. {b}Kẹp bên trong là bộ hồ sơ xin miễn học phí, chữ của cô.',
      sfx: [['stinger', 'a', 0.25], ['sparkle', 'b', 0.25]],
      draw(k) {
        if (!after(k, 'a', 1.9)) { V(thoNen)(k); grade(k, 'warm', [{ x: 960, y: 560, r: 500 }], { vig: 0.5 }); vl(k, 'CÔ MẤT', 330, 'a', { size: 100 }); return; }
        if (!after(k, 'a', 3.7)) { V((k) => { phongAn(k, {}); nguoi(k, 700, 1040, 640, { ...CON_CO, turn: 0.45, pose: 'present', face: 'sad', light: L.lamp }); nguoi(k, 1230, 1040, 640, { ...TOI_LON, turn: -0.45, pose: 'stand', face: 'blank', light: L.lamp }); const c = k.ctx; c.save(); c.translate(960, 690); c.rotate(-0.1); c.fillStyle = '#e0d4b4'; c.fillRect(-70, -50, 140, 100); c.fillStyle = '#c8b88e'; c.fillRect(-64, -44, 140, 100); c.restore(); })(k); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'MỘT TẬP GIẤY CŨ', 330, ['a', 1.9], { size: 84 }); return; }
        if (!after(k, 'b')) { den(k, '#1a140e'); baiVan(k, 540, 870, 1.25, { tape: true, old: true, rot: 0.03 }); grade(k, 'warm', [{ x: 540, y: 870, r: 600 }], { vig: 0.5 }); vl(k, 'DÁN BẰNG BĂNG DÍNH', 330, ['a', 3.7], { size: 70 }); return; }
        den(k, '#1a140e'); baiVan(k, 380, 860, 0.9, { tape: true, old: true, rot: -0.1 }); donMien(k, 600, 900, 1.12, k.at('b', 0.5)); grade(k, 'warm', [{ x: 600, y: 900, r: 600 }], { vig: 0.5 });
        vl(k, 'CHỮ CỦA CÔ', 330, 'b', { size: 96, color: PAL.amber });
      },
    },
    { // lời cô: lý do ngược đời
      say: [{ v: 'co', text: '{a}Cô mà khen, cả trường sẽ đọc bài em.' }, { v: 'co', text: '{b}Từ hôm đó, em sẽ là đứa trẻ mà ai cũng thương hại.' }, { v: 'co', text: '{c}Cô thà để em ghét cô.' }],
      sfx: [['heartbeat', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { can(k, CO, (k) => phongCo(k), { face: 'sad', talk: 0.55, turn: 0.15, lookY: 0.3 }); taiHien(k, 0.6); vl(k, '"CẢ TRƯỜNG SẼ ĐỌC"', 330, 'a', { size: 78 }); return; }
        if (!after(k, 'c')) { V((k) => caLop(k, 'sad', 0, { face2: 'sad' }))(k); grade(k, 'mist', [], { vig: 0.45 }); taiHien(k, 0.6); vl(k, 'AI CŨNG THƯƠNG HẠI', 330, 'b', { size: 74 }); return; }
        can(k, CO, (k) => phongCo(k), { face: 'cry', tears: 1, talk: 0.55, turn: 0.1 }); taiHien(k, 0.6);
        vl(k, '"THÀ EM GHÉT CÔ"', 330, 'c', { size: 84, color: PAL.amber });
      },
    },
    { // chốt hy sinh: đêm ấy cô ngồi dán lại bài văn
      say: '{a}Cô xé bài văn của tôi, {b}để không ai đọc được nỗi nghèo của một đứa trẻ mười hai tuổi.',
      tail: 0.8,
      draw(k) {
        if (!after(k, 'b')) { V((k) => coXe(k, 1, 'blank'), 1000)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'CÔ XÉ BÀI VĂN', 330, 'a', { size: 90 }); return; }
        if (after(k, 'b', 1.9)) { can(k, TOI, (k) => lopHoc(k), { face: 'sad', turn: -0.15, lookY: 0.3, light: L.day, look2: 'mist' }); vl(k, 'ĐỨA TRẺ MƯỜI HAI TUỔI', 330, ['b', 1.9], { size: 72, color: PAL.amber }); return; }
        V((k) => { phongCo(k); ghe(k, 900, 1060, 840, 1); nguoi(k, 900, 1060, 840, { ...CO, sit: true, turn: 0.15, pose: 'hold', face: 'sad', lookY: 0.8, light: L.lamp }); banLamViec(k, 960, 1060 - 270, 900, 1060); baiVan(k, 900, 790, 0.2, { tape: true, rot: -0.02, p: 0.95 }); const c = k.ctx; c.fillStyle = '#c8b070'; c.beginPath(); c.arc(1060, 778, 22, 0, Math.PI * 2); c.fill(); c.fillStyle = '#3a3440'; c.beginPath(); c.arc(1060, 778, 10, 0, Math.PI * 2); c.fill(); })(k);
        grade(k, 'warm', [{ x: 1170, y: 790, r: 420 }], { vig: 0.55 });
        vl(k, 'ĐỂ KHÔNG AI ĐỌC', 330, 'b', { size: 86, color: PAL.amber });
      },
    },
  ],
};
