// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập thử 158 (23/11/2026): Bố dượng không cho gọi bố.
// Công thức: channel/chuyen-nha-ben-kich-ban.md (hook nghịch lý → 3 nhịp "lạnh nhạt" + hàng xóm phán xét → gài manh mối → vật chứng/nhân chứng
// → lời ngược đời → chốt hy sinh). Giọng: tôi (con gái, người kể) female-capcut · bố dượng default.
// Sổ dữ kiện: ông lấy mẹ khi tôi lên 5 · 15 năm không cho gọi bố ("Gọi chú.") · không bế, không đưa đi học, không họp phụ huynh
// · gài: tháng nào cũng đi một buổi sáng, về quần dính đất đỏ · đám tang ông: ông cụ ở quê nội kể ông về dọn cỏ, thắp hương mộ bố đẻ tôi
// · lý do: không cướp của người đã khuất cả tiếng bố. Hình: tôi lớn dần kid (5) → girl (8, 12) → woman (20).
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { phongAn, banAn, grade, taiHien, pine, banTho } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const DUONG = { body: 'man', skin: '#d4a882', eyes: '#2e2420', hair: 'short', hairColor: '#1a1616', layers: [{ type: 'shirt', color: '#56604a' }], bottom: { type: 'slacks', color: '#2e2c30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 1.7 };
const DUONG_GIA = { ...DUONG, hairColor: '#7a7670', stubble: true, layers: [{ type: 'shirt', color: '#4a5662' }] };
const ME = { body: 'woman', skin: '#ecc8aa', eyes: '#3a2620', hair: 'bun', hairColor: '#2a1e1c', layers: [{ type: 'blouse', color: '#8a4a5a' }], bottom: { type: 'slacks', color: '#2e2a30' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 3.3 };
const TOI5 = { body: 'girl', skin: '#f2d2b8', eyes: '#3a2620', hair: 'pony', hairColor: '#1e1616', layers: [{ type: 'tee', color: '#d85a5a' }], bottom: { type: 'skirt', color: '#3a4a7a', len: 0.35 }, legs: '#f2d2b8', shoes: { type: 'sneakers', color: '#f0ece4' }, phase: 4.4 };
const TOI8 = { ...TOI5, layers: [{ type: 'shirt', color: '#f2f0ea' }], bottom: { type: 'pleated', color: '#2c3550', len: 0.35 } };
const TOI12 = { ...TOI5, hair: 'long', layers: [{ type: 'tee', color: '#4a7aa8' }], bottom: { type: 'jeans', color: '#2f3d58' } };
const TOI20 = { body: 'woman', skin: '#f2d2b8', eyes: '#3a2620', hair: 'long', hairColor: '#1e1616', layers: [{ type: 'blouse', color: '#2e3e5a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 4.4 };
const ONG_CU = { body: 'old', skin: '#cfa480', eyes: '#2a1e18', hair: 'old', hairColor: '#d8d4cc', wrinkles: true, layers: [{ type: 'shirt', color: '#5a4a3a' }], bottom: { type: 'slacks', color: '#2e2c2a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 2.2 };
const HX1 = { body: 'woman', skin: '#d8b090', eyes: '#2a1e18', hair: 'bun', hairColor: '#2a2420', layers: [{ type: 'blouse', color: '#6a8a9a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 5.1 };
const HX2 = { body: 'oldW', skin: '#d8b090', eyes: '#2a1e18', hair: 'old', hairColor: '#8a8680', layers: [{ type: 'blouse', color: '#5a6a3a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 6.3 };
const PH1 = { body: 'man', skin: '#d8b08a', eyes: '#2e2420', hair: 'short', hairColor: '#1e1a1a', layers: [{ type: 'shirt', color: '#3e5a7a' }], bottom: { type: 'slacks', color: '#2a2a30' }, phase: 0.6 };
const PH2 = { body: 'woman', skin: '#ecc8aa', eyes: '#3a2620', hair: 'clip', hairColor: '#2a1e1c', layers: [{ type: 'blouse', color: '#6a4a7a' }], bottom: { type: 'slacks', color: '#2a2a30' }, phase: 2.9 };
const TANG = { hat: { type: 'scarf', color: '#f2f0ea' } };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// Cổng nhà quê: tường gạch, cổng sắt xanh. mode: day | dusk | dawn.
function congNha(k, mode = 'day') {
  const SKY = { day: ['#9ab0c0', '#e8d4b0'], dusk: ['#3a4466', '#e0946a'], dawn: ['#6a7a9a', '#f0c0a0'] }[mode];
  const dark = mode === 'dusk';
  cached(k, `cong158|${mode}|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, SKY[0]); g.addColorStop(1, SKY[1]); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 800);
    for (let i = 0; i < 5; i++) pine(ctx, 200 + i * 380, 640, 300, dark ? '#1a2028' : '#4a5a50', i + 31, k);
    ctx.fillStyle = dark ? '#2e2e34' : '#7a7470'; ctx.fillRect(-50, 640, 2020, 500); ctx.fillStyle = dark ? '#3a3a40' : '#9a9288'; ctx.fillRect(-50, 900, 2020, 300);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 30; c++) { ctx.fillStyle = dark ? ((r + c) % 3 ? '#5a3a2e' : '#4e3226') : ((r + c) % 3 ? '#a8664a' : '#985a40'); ctx.fillRect(c * 70 + (r % 2) * 35 - 40, 520 + r * 30, 66, 26); }
    ctx.fillStyle = '#2a2622'; ctx.fillRect(-50, 505, 2020, 18);
    ctx.fillStyle = dark ? '#4a4640' : '#8a8278'; ctx.fillRect(700, 420, 70, 480); ctx.fillRect(1150, 420, 70, 480);
    ctx.fillStyle = dark ? '#24484a' : '#3e7a7a'; ctx.fillRect(770, 470, 60, 430); ctx.fillRect(1090, 470, 60, 430);
    ctx.fillStyle = dark ? '#2a3a2a' : '#5a8a5a'; ctx.beginPath(); ctx.ellipse(1600, 430, 160, 60, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(1680, 380, 150, 50, 0.6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = dark ? '#3a3a2a' : '#6a7a4a'; ctx.fillRect(1630, 420, 26, 300);
  });
}
// Cổng trường tiểu học: nhà vàng hai tầng, biển xanh, cổng sắt, cây bàng.
function truong(k) {
  cached(k, `truong158|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#8ab4d0'); g.addColorStop(1, '#e8e0c8'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 800);
    ctx.fillStyle = '#e8c870'; ctx.fillRect(300, 360, 1320, 420); ctx.fillStyle = '#b8402e'; ctx.fillRect(280, 340, 1360, 26);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) { ctx.fillStyle = '#5a7a8a'; ctx.fillRect(360 + c * 160, 400 + r * 190, 90, 120); ctx.fillStyle = '#c8a050'; ctx.fillRect(350 + c * 160, 520 + r * 190, 110, 10); }
    ctx.fillStyle = '#2e5a8a'; ctx.fillRect(660, 250, 600, 80);
    ctx.fillStyle = '#9a9288'; ctx.fillRect(-50, 780, 2020, 420); ctx.fillStyle = '#b0a898'; ctx.fillRect(-50, 900, 2020, 300);
    ctx.fillStyle = '#7a7268'; ctx.fillRect(560, 640, 50, 270); ctx.fillRect(1310, 640, 50, 270);
    ctx.strokeStyle = '#2e6a6a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(610, 680); ctx.lineTo(760, 680); ctx.moveTo(610, 880); ctx.lineTo(760, 880); for (let i = 0; i < 6; i++) { ctx.moveTo(620 + i * 28, 680); ctx.lineTo(620 + i * 28, 880); } ctx.stroke();
    ctx.fillStyle = '#5a4a3a'; ctx.fillRect(1640, 380, 30, 520); ctx.fillStyle = '#4a7a3a'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(1655 + (i - 1.5) * 90, 360 - (i % 2) * 50, 150, 50, 0, 0, Math.PI * 2); ctx.fill(); }
  });
  k.text('TRƯỜNG TIỂU HỌC', 960, 292, { size: 44, font: FONT.sans, weight: 800, color: '#f4ecd4' });
}
// Lớp học họp phụ huynh: bảng đen, bàn ghế.
function lopHoc(k) {
  cached(k, `lop158|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#e4dcc4'; ctx.fillRect(-50, -50, 2020, 1000); ctx.fillStyle = '#c8b890'; ctx.fillRect(-50, 640, 2020, 280);
    ctx.fillStyle = '#7a5a3a'; ctx.fillRect(-50, 905, 2020, 300);
    ctx.fillStyle = '#6a4a2a'; ctx.fillRect(600, 230, 720, 330); ctx.fillStyle = '#2e4a3a'; ctx.fillRect(616, 246, 688, 298);
    ctx.fillStyle = '#c8d8e8'; ctx.fillRect(160, 220, 260, 300); ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 8; ctx.strokeRect(160, 220, 260, 300); ctx.beginPath(); ctx.moveTo(290, 220); ctx.lineTo(290, 520); ctx.stroke();
  });
  k.text('HỌP PHỤ HUYNH', 960, 370, { size: 60, font: FONT.serif, weight: 800, color: '#f2f0ea' });
}
// Dãy bàn học (che nửa dưới người ngồi phía sau): mặt bàn ở y.
function banHoc(k, x0, x1, y) { const { ctx } = k; ctx.fillStyle = '#a87a4a'; ctx.fillRect(x0, y, x1 - x0, 24); ctx.fillStyle = '#8a5e36'; ctx.fillRect(x0 + 10, y + 24, x1 - x0 - 20, 905 - y + 40); ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = x0 + 200; x < x1; x += 220) ctx.fillRect(x, y + 24, 4, 905 - y + 40); }
// Nghĩa trang quê: ruộng, lũy tre, mộ cũ xi măng, mộ đất đỏ của bố đẻ ở giữa (x = 960).
function nghiaTrang(k, mode = 'day') {
  cached(k, `nt158|${mode}|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, mode === 'dawn' ? '#7a8aa8' : '#9ab8cc'); g.addColorStop(1, mode === 'dawn' ? '#f0c8a0' : '#eae0c8'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 720);
    ctx.fillStyle = '#4a6a3a'; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.ellipse(i * 70, 560 - k.rand(i + 3) * 60, 60, 90 + k.rand(i) * 40, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#7aa04a'; ctx.fillRect(-50, 600, 2020, 120); ctx.fillStyle = '#6a9040'; for (let r = 0; r < 4; r++) ctx.fillRect(-50, 612 + r * 28, 2020, 4);
    ctx.fillStyle = '#5a7a34'; ctx.fillRect(-50, 720, 2020, 500);
    for (let i = 0; i < 160; i++) { ctx.strokeStyle = k.rand(i) > 0.5 ? '#6a8a3a' : '#4a6a2a'; ctx.lineWidth = 3; const x = k.rand(i + 200) * 1920, y = 740 + k.rand(i + 400) * 340; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 6, y - 22); ctx.stroke(); }
    // mộ cũ xi măng
    for (const [x, y, s] of [[420, 760, 0.7], [1480, 770, 0.75], [620, 700, 0.5], [1300, 705, 0.5]]) { ctx.fillStyle = '#a8a49a'; ctx.fillRect(x - 110 * s, y - 60 * s, 220 * s, 70 * s); ctx.fillStyle = '#c8c4b8'; ctx.fillRect(x - 40 * s, y - 180 * s, 80 * s, 130 * s); ctx.beginPath(); ctx.arc(x, y - 180 * s, 40 * s, Math.PI, 0); ctx.fill(); }
  });
  // mộ đất đỏ: gò đất + bia nhỏ + bát hương
  const { ctx } = k;
  ctx.fillStyle = '#a0482a'; ctx.beginPath(); ctx.ellipse(960, 900, 230, 90, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#b8583a'; ctx.beginPath(); ctx.ellipse(940, 880, 170, 56, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#8a3a22'; ctx.fillRect(730, 896, 460, 14);
  ctx.fillStyle = '#c8c4b8'; ctx.fillRect(1100, 720, 70, 170); ctx.beginPath(); ctx.arc(1135, 720, 35, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#8a8478'; for (let i = 0; i < 4; i++) ctx.fillRect(1112, 740 + i * 26, 46, 6);
  ctx.fillStyle = '#d8d0c0'; ctx.beginPath(); ctx.moveTo(1040, 880); ctx.lineTo(1080, 880); ctx.quadraticCurveTo(1078, 905, 1060, 906); ctx.quadraticCurveTo(1042, 905, 1040, 880); ctx.fill();
}
// Hương đang cháy trên mộ (khói bay).
function huong(k, x = 1060, y = 880, n = 3) { const { ctx } = k, t = k.gt; for (let i = 0; i < n; i++) { const dx = (i - (n - 1) / 2) * 8; ctx.strokeStyle = '#8a3a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + dx, y); ctx.lineTo(x + dx * 1.6, y - 46); ctx.stroke(); ctx.fillStyle = '#ff9a40'; ctx.beginPath(); ctx.arc(x + dx * 1.6, y - 47, 3, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(230,230,235,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j < 18; j++) ctx.lineTo(x + dx * 1.6 + Math.sin(t * 1.5 + j * 0.6 + i) * (3 + j * 0.8), y - 50 - j * 9); ctx.stroke(); } }
// Đất đỏ dính ống quần (người đứng tại x, chân y, cao h).
function datDo(k, x, y, h) { const { ctx } = k; ctx.save(); for (let i = 0; i < 40; i++) { const u = k.rand(i + 30); ctx.fillStyle = `rgba(${130 + k.rand(i + 3) * 30},${50 + k.rand(i + 4) * 20},30,${0.55 + k.rand(i + 5) * 0.35})`; const sx = x + (k.rand(i + 7) - 0.5) * h * 0.12, sy = y - h * (0.02 + u * u * 0.26); ctx.beginPath(); ctx.ellipse(sx, sy, h * (0.004 + k.rand(i) * 0.008), h * (0.003 + k.rand(i + 50) * 0.005), k.rand(i + 9) * 3, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
// Túi vải đeo tay.
function tuiVai(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#4a3a2a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-26, -40); ctx.lineTo(0, -90); ctx.lineTo(26, -40); ctx.stroke(); ctx.fillStyle = '#6a5a3a'; ctx.beginPath(); ctx.roundRect(-46, -44, 92, 84, 12); ctx.fill(); ctx.restore(); }
// Cặp sách trẻ con.
function cap(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#e84a6a'; ctx.beginPath(); ctx.roundRect(-40, -50, 80, 100, 16); ctx.fill(); ctx.fillStyle = '#f4d040'; ctx.fillRect(-30, 0, 60, 26); ctx.restore(); }
const anhDuong = (k, cx, cy, s) => bust(k, cx, cy - 4, s * 0.9, { ...DUONG_GIA, face: 'calm', turn: 0.1, light: L.day });
const thoNen = (k) => { den(k, '#1a1210'); banTho(k, 960, 940, { watch: false, empty: true, photo: anhDuong }); };
// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.4)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, light: o.light ?? L.lamp }); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
// Bố dượng ở mộ (hồi tưởng): đứng thắp hương, ông cụ đứng xa.
function oMo(k, o = {}) {
  V((k) => { nghiaTrang(k, 'dawn'); huong(k); if (o.cu) nguoi(k, 1340, 990, 600, { ...ONG_CU, turn: -0.5, face: 'sad', look: -0.4, light: L.day }); nguoi(k, 740, 1000, 640, { ...DUONG_GIA, turn: 0.55, bodyTurn: 0.6, pose: o.pose ?? 'hold', face: o.face ?? 'sad', talk: o.talk ?? 0, lookY: 0.4, light: L.day }); datDo(k, 740, 1000, 640); })(k);
  taiHien(k, 0.6);
}

export default {
  meta: {
    title: 'Bố dượng không cho tôi gọi ông là bố #shorts',
    description: 'Mười lăm năm, bố dượng không cho tôi gọi ông một tiếng bố. Ông không bế tôi, không đưa tôi đi học, chưa dự một buổi họp phụ huynh nào. Đến đám tang ông, tôi mới hiểu vì sao.\n\nTruyện hư cấu.',
    tags: ['bố dượng', 'con riêng', 'chuyện gia đình', 'chuyện cảm động', 'drama gia đình', 'chuyện éo le', 'shorts', 'chuyện nhà bên'],
    hashtags: ['boduong', 'chuyengiadinh', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    voices: { ong: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { congNha(k, 'dusk'); nguoi(k, 1130, 1000, 650, { ...DUONG, turn: -0.75, bodyTurn: -0.6, pose: 'cross', face: 'blank', light: L.dusk }); nguoi(k, 760, 1000, 400, { ...TOI5, turn: 0.5, pose: { l: 'down', r: 'present' }, face: 'sad', lookY: -0.4, light: L.dusk }); })(k);
    grade(k, 'dusk', [], { vig: 0.45 });
    vl(k, 'BỐ DƯỢNG CẤM TÔI', 290, 0, { size: 92 }); vl(k, 'GỌI MỘT TIẾNG BỐ', 410, 0, { size: 92, color: PAL.amber });
  },
  scenes: [
    { // hook nghịch lý
      say: '{a}Mười lăm năm, bố dượng không cho tôi gọi ông một tiếng bố. {b}Đến đám tang ông, tôi mới hiểu vì sao.',
      sfx: [['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { congNha(k, 'dusk'); nguoi(k, 1130, 1000, 650, { ...DUONG, turn: -0.75, bodyTurn: -0.6, pose: 'cross', face: 'blank', light: L.dusk }); nguoi(k, 760, 1000, 400, { ...TOI5, turn: 0.5, pose: { l: 'down', r: 'present' }, face: 'sad', lookY: -0.4, light: L.dusk }); })(k); grade(k, 'dusk', [], { vig: 0.5 }); vl(k, 'KHÔNG ĐƯỢC GỌI BỐ', 330, 'a', { size: 80 }); return; }
        V((k) => { thoNen(k); nguoi(k, 640, 1010, 600, { ...TOI20, ...TANG, turn: 0.4, face: 'sad', tears: 0.7, light: L.lamp }); })(k, 860);
        grade(k, 'warm', [{ x: 960, y: 560, r: 500 }], { vig: 0.5 }); vl(k, 'ĐÁM TANG ÔNG', 330, 'b', { size: 90, color: PAL.amber });
      },
    },
    { // dựng "lạnh nhạt": 3 nhịp + "Gọi chú." + hàng xóm
      say: ['{a}Ông lấy mẹ khi tôi lên năm. {b}Ông không bế tôi, không đưa tôi đi học, không dự một buổi họp phụ huynh nào. {c}Có lần tôi gọi bố ơi, ông quát:', { v: 'ong', text: '{d}Gọi chú.' }, '{e}Hàng xóm bảo: lấy mẹ chứ có thương gì con riêng.'],
      sfx: [['snap', 'b', 0.3], ['bonk', 'd', 0.35], ['snap', 'e', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { phongAn(k, {}); nguoi(k, 1130, 1040, 650, { ...DUONG, turn: -0.3, face: 'calm', light: L.lamp }); nguoi(k, 880, 1040, 610, { ...ME, turn: 0.35, face: 'smile', light: L.lamp }); nguoi(k, 700, 1040, 360, { ...TOI5, turn: 0.4, face: 'calm', lookY: -0.3, look: 0.4, light: L.lamp }); })(k); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'TÔI LÊN NĂM', 330, 'a', { size: 90 }); return; }
        if (!after(k, 'b', 2.4)) { const w = (k.t - k.cue('b')) * 40; V((k) => { truong(k); nguoi(k, 1200 - w, 1010, 420, { ...TOI8, turn: -0.5, walk: k.t * 2.6, face: 'sad', light: L.day }); cap(k, 1225 - w, 790, 0.9); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'MỘT MÌNH ĐI HỌC', 330, 'b', { size: 82 }); return; }
        if (!after(k, 'c')) { V((k) => { lopHoc(k); nguoi(k, 1020, 1040, 640, { ...PH1, turn: -0.2, face: 'calm', light: L.day }); nguoi(k, 1260, 1040, 610, { ...PH2, turn: -0.3, face: 'calm', light: L.day }); banHoc(k, 860, 1460, 820); nguoi(k, 640, 1000, 430, { ...TOI8, turn: 0.4, face: 'sad', look: 0.6, light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'KHÔNG HỌP PHỤ HUYNH', 330, k.cue('b', 2.4), { size: 72 }); return; }
        if (!after(k, 'd')) { const w = Math.min(1, (k.t - k.cue('c')) / 1.2) * 120; V((k) => { congNha(k, 'day'); nguoi(k, 1180, 1000, 650, { ...DUONG, turn: -0.4, pose: 'stand', face: 'angry', light: L.day }); nguoi(k, 640 + w, 1000, 430, { ...TOI8, turn: 0.5, walk: k.t * 3.2, pose: { l: 'present', r: 'present' }, face: 'happy', talk: 0.5, light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, '"BỐ ƠI!"', 330, 'c', { size: 100 }); return; }
        if (!after(k, 'e')) { can(k, DUONG, (k) => congNha(k, 'day'), { face: 'angry', turn: -0.25, talk: 0.7, lookY: 0.4, look2: 'mist' }); vl(k, '"GỌI CHÚ."', 330, 'd', { size: 110, color: PAL.amber }); return; }
        V((k) => { congNha(k, 'day'); nguoi(k, 780, 1000, 600, { ...HX1, turn: 0.5, pose: 'cover', face: 'suspicious', look: 0.6, light: L.day }); nguoi(k, 1140, 1000, 560, { ...HX2, turn: -0.5, pose: 'point', face: 'suspicious', talk: 0.5, look: -0.7, light: L.day }); })(k);
        grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'THƯƠNG GÌ CON RIÊNG', 330, 'e', { size: 74, color: PAL.amber });
      },
    },
    { // gài: tháng nào cũng đi, về quần dính đất đỏ
      say: '{a}Chỉ có một điều lạ: tháng nào ông cũng đi đâu đó một buổi sáng, về quần dính đầy đất đỏ.',
      sfx: [['heartbeat', ['a', 3.6], 0.3]],
      draw(k) {
        if (!after(k, 'a', 2.9)) { const w = k.t * 34; V((k) => { congNha(k, 'dawn'); nguoi(k, 1000 - w, 1000, 640, { ...DUONG, turn: -0.5, walk: k.t * 2.4, pose: { l: 'down', r: 'hold' }, face: 'calm', light: L.day }); tuiVai(k, 1000 - w + 30, 790, 0.9); nguoi(k, 1340, 1000, 470, { ...TOI12, turn: -0.5, face: 'think', look: -0.5, light: L.day }); })(k); grade(k, 'dusk', [], { vig: 0.5 }); vl(k, 'MỖI THÁNG MỘT LẦN', 330, 'a', { size: 80 }); return; }
        vframe(k, 990, () => { congNha(k, 'dusk'); nguoi(k, 990, 1000, 640, { ...DUONG, turn: 0.2, face: 'calm', light: L.dusk }); datDo(k, 990, 1000, 640); }, { s: 2.3, y0: -1080 });
        grade(k, 'dusk', [], { vig: 0.5 }); vl(k, 'QUẦN DÍNH ĐẤT ĐỎ', 330, k.cue('a', 2.9), { size: 80, color: PAL.amber });
      },
    },
    { // lật: ông cụ ở quê nội
      say: '{a}Đám tang ông, một ông cụ ở quê nội tôi tìm đến. {b}Ông cụ kể: mười lăm năm, tháng nào bố dượng tôi cũng về dọn cỏ, thắp hương mộ bố đẻ tôi. Ông còn nói với ông cụ một câu.',
      sfx: [['stinger', ['b', 2.9], 0.3]],
      draw(k) {
        if (!after(k, 'b')) { const w = Math.min(1, k.t / 2) * 120; V((k) => { thoNen(k); nguoi(k, 640, 1010, 600, { ...TOI20, ...TANG, turn: 0.5, face: 'think', look: 0.6, light: L.lamp }); nguoi(k, 1400 - w, 1010, 610, { ...ONG_CU, turn: -0.5, walk: w / 9, face: 'sad', light: L.lamp }); })(k); grade(k, 'warm', [{ x: 960, y: 560, r: 500 }], { vig: 0.5 }); vl(k, 'ÔNG CỤ Ở QUÊ NỘI', 330, 'a', { size: 80 }); return; }
        if (!after(k, 'b', 1.4)) { can(k, ONG_CU, thoNen, { face: 'sad', turn: -0.2, talk: 0.6 }); vl(k, '"MƯỜI LĂM NĂM"', 330, 'b', { size: 92 }); return; }
        if (!after(k, 'b', 2.9)) { oMo(k, { pose: 'hold' }); vl(k, 'DỌN CỎ, THẮP HƯƠNG', 330, k.cue('b', 1.4), { size: 76 }); return; }
        if (!after(k, 'b', 4.6)) { vframe(k, 1000, () => { nghiaTrang(k, 'dawn'); huong(k); }, { s: 2, y0: -800 }); taiHien(k, 0.35); grade(k, 'warm', [], { vig: 0.45 }); vl(k, 'MỘ BỐ ĐẺ TÔI', 330, k.cue('b', 2.9), { size: 90, color: PAL.amber }); return; }
        can(k, ONG_CU, thoNen, { face: 'sad', turn: -0.15, talk: 0.6, lookY: 0.3 });
        vl(k, 'MỘT CÂU', 330, k.cue('b', 4.6), { size: 100 });
      },
    },
    { // lời bố dượng (hồi tưởng)
      say: [{ v: 'ong', text: '{a}Anh ấy chỉ để lại mỗi đứa con.' }, { v: 'ong', text: '{b}Tôi không cướp của anh ấy cả tiếng bố.' }],
      sfx: [['heartbeat', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { oMo(k, { cu: true, talk: 0.55, face: 'sad', pose: 'stand' }); vl(k, '"CHỈ CÓ MỖI ĐỨA CON"', 330, 'a', { size: 70 }); return; }
        can(k, DUONG_GIA, (k) => nghiaTrang(k, 'dawn'), { face: 'sad', tears: 0.6, turn: 0.2, talk: 0.55, lookY: 0.4, look2: 'mist', light: L.day }); taiHien(k, 0.6);
        vl(k, '"CẢ TIẾNG BỐ"', 330, 'b', { size: 104, color: PAL.amber });
      },
    },
    { // chốt hy sinh
      say: '{a}Mười lăm năm, ông chịu làm người dưng trong nhà, {b}để bố tôi vẫn còn một đứa con gọi mình là bố.',
      tail: 0.8,
      draw(k) {
        if (!after(k, 'b')) { V((k) => { phongAn(k, {}); nguoi(k, 780, 1040, 600, { ...ME, turn: 0.3, face: 'smile', light: L.lamp }); nguoi(k, 1010, 1040, 500, { ...TOI12, turn: -0.2, face: 'smile', talk: 0.4, light: L.lamp }); banAn(k, { food: true }); nguoi(k, 1350, 1040, 660, { ...DUONG_GIA, turn: -0.5, bodyTurn: -0.2, pose: 'pocket', face: 'calm', look: -0.6, light: L.lamp, alpha: 0.95 }); })(k); grade(k, 'warm', [], { vig: 0.55 }); vl(k, 'NGƯỜI DƯNG TRONG NHÀ', 330, 'a', { size: 70 }); return; }
        V((k) => { nghiaTrang(k, 'day'); huong(k); nguoi(k, 760, 1000, 600, { ...TOI20, turn: 0.55, bodyTurn: 0.6, pose: 'hold', face: 'cry', tears: 0.8, lookY: 0.4, light: L.day }); })(k);
        grade(k, 'mist', [{ x: 1060, y: 840, r: 300 }], { vig: 0.45 }); vl(k, 'GỌI MÌNH LÀ BỐ', 330, 'b', { size: 90, color: PAL.amber });
      },
    },
  ],
};
