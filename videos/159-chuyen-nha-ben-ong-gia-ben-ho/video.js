// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập 159 (23/11/2026): Ông già bên hồ.
// Công thức như 154: hook nghịch lý → dựng "ác" 3 nhịp + xóm phán xét → biến cố → lật bằng hệ quả → lời nhân vật ngược đời → chốt hy sinh.
// Giọng: tôi (con trai, lúc bé, người kể) minh_quan · ông default.
// Sổ dữ kiện: ông ngồi gốc bàng bên hồ làng mỗi trưa hè, 20 mùa hè · ném đá, quát trẻ con, chặt cầu tre nhảy tắm
// · gài: ông ngồi từ trưa tới chiều chẳng làm gì (s3 — thật ra canh hồ) · ông mất mùa xuân; hè ấy một đứa xóm dưới suýt đuối đúng chỗ cầu tre cũ
// · 20 năm trước con trai ông (10 tuổi) chết đuối ở hồ này · ông nói với bà tôi (s5).
// An toàn: KHÔNG vẽ cảnh đuối nước; "suýt chết đuối" chỉ bằng mặt hồ gợn + người lớn chạy ra.
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { grade, taiHien, banTho } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const ONG = { body: 'old', skin: '#c99c76', eyes: '#2a1e18', hair: 'old', hairColor: '#cfcac0', stubble: true, wrinkles: true, layers: [{ type: 'shirt', color: '#5e7c94' }], bottom: { type: 'slacks', color: '#3e3830' }, shoes: { type: 'loafers', color: '#3a2a20' }, phase: 1.3 };
const TOI = { body: 'kid', skin: '#e2b48e', eyes: '#2a1e18', hair: 'messy', hairColor: '#1a1414', layers: [{ type: 'tee', color: '#c8463a' }], bottom: { type: 'skirt', color: '#2a3e6a', len: 0.3 }, shoes: { type: 'loafers', color: '#5a4a3a' }, phase: 4.4 };
const KID2 = { body: 'kid', skin: '#d8a880', eyes: '#2a1e18', hair: 'short', hairColor: '#1e1a16', layers: [{ type: 'tee', color: '#e8c040' }], bottom: { type: 'skirt', color: '#3a5a3a', len: 0.3 }, shoes: { type: 'loafers', color: '#4a3a2a' }, phase: 2.2 };
const KID3 = { body: 'kid', skin: '#e0b08a', eyes: '#2a1e18', hair: 'bob', hairColor: '#221a16', layers: [{ type: 'tee', color: '#4a8ac0' }], bottom: { type: 'skirt', color: '#2a2a3a', len: 0.3 }, shoes: { type: 'loafers', color: '#4a3a2a' }, phase: 5.7 };
const ME = { body: 'woman', skin: '#deb090', eyes: '#2a1e18', hair: 'bun', hairColor: '#1e1816', layers: [{ type: 'blouse', color: '#8a5a86' }], bottom: { type: 'slacks', color: '#2a2a32' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 3.1 };
const BO = { body: 'man', skin: '#d0a07a', eyes: '#2a1e18', hair: 'short', hairColor: '#1a1616', layers: [{ type: 'tee', color: '#4e6a4a' }], bottom: { type: 'slacks', color: '#34343c' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 0.7 };
const BA = { body: 'oldW', skin: '#ddb898', eyes: '#2a1e18', hair: 'bun', hairColor: '#b8b4ac', wrinkles: true, layers: [{ type: 'blouse', color: '#6a5a7e' }], bottom: { type: 'slacks', color: '#24222a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 2.6 };
const CHU = { body: 'man', skin: '#c89870', eyes: '#2a1e18', hair: 'messy', hairColor: '#1a1616', layers: [{ type: 'shirt', color: '#a8b4bc' }], bottom: { type: 'slacks', color: '#3a3a44' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 6.1 };
const CO = { body: 'woman', skin: '#d8a888', eyes: '#2a1e18', hair: 'pony', hairColor: '#1e1816', layers: [{ type: 'blouse', color: '#c87a4a' }], bottom: { type: 'slacks', color: '#2e2e38' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 5.2 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// Hồ làng trưa hè: bờ tre xa, mặt hồ, bờ đất gần, cây bàng tán tầng bên trái.
// o.time 'noon' | 'late' (chiều vàng); o.bridge 'whole' | 'stump' | 'none'.
function hoLang(k, o = {}) {
  const time = o.time ?? 'noon', br = o.bridge ?? 'whole';
  cached(k, `ho159|${time}|${br}|${k.W}`, () => {
    const ctx = k.ctx, late = time === 'late';
    let g = ctx.createLinearGradient(0, 0, 0, 480); g.addColorStop(0, late ? '#d88a58' : '#7ec0e4'); g.addColorStop(1, late ? '#f4d8a0' : '#e6f0dc'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 560);
    if (late) { ctx.fillStyle = 'rgba(255,230,170,0.9)'; ctx.beginPath(); ctx.arc(1500, 330, 60, 0, Math.PI * 2); ctx.fill(); }
    // bờ xa: lũy tre + mái nhà
    ctx.fillStyle = late ? '#7a6a4a' : '#7a9a6a'; ctx.fillRect(-50, 440, 2020, 50);
    for (let i = 0; i < 4; i++) { const hx = 180 + i * 520 + k.rand(i + 90) * 80; ctx.fillStyle = late ? '#8a4a3a' : '#a85a40'; ctx.beginPath(); ctx.moveTo(hx - 70, 440); ctx.lineTo(hx, 395); ctx.lineTo(hx + 70, 440); ctx.fill(); ctx.fillStyle = late ? '#c8a880' : '#e0d4b8'; ctx.fillRect(hx - 55, 440, 110, 30); }
    for (let i = 0; i < 40; i++) { const x = -40 + i * 52 + k.rand(i) * 30, h = 70 + k.rand(i + 40) * 80; ctx.fillStyle = late ? (i % 2 ? '#5a5a34' : '#4a4a2a') : (i % 2 ? '#4a7a3a' : '#3e6a32'); ctx.beginPath(); ctx.ellipse(x, 470 - h * 0.5, 24 + k.rand(i + 7) * 18, h * 0.6, (k.rand(i + 3) - 0.5) * 0.4, 0, Math.PI * 2); ctx.fill(); }
    // mặt hồ
    g = ctx.createLinearGradient(0, 480, 0, 900); g.addColorStop(0, late ? '#c8a070' : '#7ab0b0'); g.addColorStop(1, late ? '#5a5a50' : '#3a7478'); ctx.fillStyle = g; ctx.fillRect(-50, 480, 2020, 440);
    ctx.fillStyle = late ? 'rgba(255,220,160,0.35)' : 'rgba(240,250,250,0.3)';
    for (let i = 0; i < 60; i++) { const x = k.rand(i + 200) * 1950, y = 500 + k.rand(i + 300) * 380; ctx.fillRect(x, y, 30 + k.rand(i + 400) * 90, 3); }
    // lá sen bên phải
    for (let i = 0; i < 9; i++) { const x = 1480 + k.rand(i + 500) * 420, y = 560 + k.rand(i + 520) * 200, r = 22 + k.rand(i + 540) * 18; ctx.fillStyle = late ? '#5a6a34' : '#4a8a40'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.36, 0, 0.3, Math.PI * 2); ctx.lineTo(x, y); ctx.fill(); }
    // cầu tre nhảy tắm: sàn tre chạy từ bờ gần ra giữa hồ (phối cảnh), cọc tre cắm xuống nước
    const DK = [[1130, 905], [1300, 905], [1405, 680], [1325, 680]];
    const at = (u, v) => [DK[0][0] + (DK[3][0] - DK[0][0]) * u + ((DK[1][0] + (DK[2][0] - DK[1][0]) * u) - (DK[0][0] + (DK[3][0] - DK[0][0]) * u)) * v, DK[0][1] + (DK[3][1] - DK[0][1]) * u];
    if (br === 'whole') {
      for (const u of [0.45, 0.75, 1]) for (const v of [0.05, 0.95]) { const [x, y] = at(u, v); ctx.fillStyle = '#5a4a2a'; ctx.fillRect(x - 6, y, 12, 70 - u * 30); ctx.fillStyle = 'rgba(240,250,250,0.5)'; ctx.fillRect(x - 14, y + 66 - u * 30, 28, 3); }
      ctx.fillStyle = '#b49c54'; ctx.beginPath(); DK.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.fill();
      ctx.strokeStyle = '#d8c47a'; ctx.lineWidth = 3; for (let i = 1; i < 7; i++) { const v = i / 7, A = at(0, v), B = at(1, v); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); }
      ctx.strokeStyle = '#7a6a3a'; ctx.lineWidth = 6; for (const u of [0.2, 0.5, 0.8, 0.98]) { const A = at(u, 0), B = at(u, 1); ctx.beginPath(); ctx.moveTo(A[0] - 8, A[1]); ctx.lineTo(B[0] + 8, B[1]); ctx.stroke(); }
    } else if (br === 'stump') {
      for (const u of [0.45, 0.75, 1]) for (const v of [0.05, 0.95]) { const [x, y] = at(u, v), top = y - 24 + k.rand(u * 10 + v) * 10; ctx.fillStyle = '#5a4a2a'; ctx.beginPath(); ctx.moveTo(x - 7, y + 40); ctx.lineTo(x - 7, top); ctx.lineTo(x + 7, top + 9); ctx.lineTo(x + 7, y + 40); ctx.fill(); ctx.fillStyle = '#d8c48a'; ctx.beginPath(); ctx.ellipse(x, top + 4, 8, 4, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(240,250,250,0.5)'; ctx.fillRect(x - 14, y + 36, 28, 3); }
      const A = at(0, 0), B = at(0, 1), C = at(0.12, 1), D = at(0.16, 0); ctx.fillStyle = '#b49c54'; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1] + 6); ctx.lineTo((C[0] + D[0]) / 2, C[1] - 4); ctx.lineTo(D[0], D[1] + 8); ctx.fill();
    }
    // bờ gần
    ctx.fillStyle = late ? '#9a7a4a' : '#b49660'; ctx.beginPath(); ctx.moveTo(-50, 880); ctx.quadraticCurveTo(700, 860, 1180, 890); ctx.quadraticCurveTo(1600, 920, 1980, 900); ctx.lineTo(1980, 1130); ctx.lineTo(-50, 1130); ctx.fill();
    ctx.fillStyle = late ? '#6a7a3a' : '#7aa04a'; for (let i = 0; i < 70; i++) { const x = k.rand(i + 600) * 1950, y = 900 + k.rand(i + 650) * 170; ctx.beginPath(); ctx.ellipse(x, y, 30 + k.rand(i + 700) * 40, 8, 0, 0, Math.PI * 2); ctx.fill(); }
    // cây bàng: thân cong, cành ngang, tán từng tầng
    ctx.fillStyle = 'rgba(30,40,20,0.3)'; ctx.beginPath(); ctx.ellipse(700, 975, 420, 46, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a3a2c'; ctx.beginPath(); ctx.moveTo(560, 990); ctx.quadraticCurveTo(600, 700, 570, 330); ctx.lineTo(630, 330); ctx.quadraticCurveTo(670, 700, 660, 990); ctx.fill();
    ctx.strokeStyle = '#4a3a2c'; ctx.lineCap = 'round';
    for (const [y, x1, w] of [[560, 1000, 22], [450, 230, 18], [360, 940, 16], [300, 360, 12]]) { ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(605, y + 40); ctx.quadraticCurveTo((605 + x1) / 2, y - 10, x1, y); ctx.stroke(); }
    const leaf = late ? ['#5a6a2a', '#6a7a34', '#7a7a3a'] : ['#3e7a34', '#4a8a3a', '#5a9a44'];
    for (const [cy, x0, x1] of [[540, 640, 1080], [430, 160, 600], [340, 600, 1010], [270, 280, 760], [200, 450, 820]]) for (let i = 0; i < 14; i++) { const x = x0 + (x1 - x0) * (i / 13) + (k.rand(i + cy) - 0.5) * 40, y = cy + (k.rand(i + cy + 1) - 0.5) * 40; ctx.fillStyle = leaf[i % 3]; ctx.beginPath(); ctx.ellipse(x, y, 60 + k.rand(i + cy + 2) * 30, 28 + k.rand(i + cy + 3) * 10, (k.rand(i + cy + 4) - 0.5) * 0.6, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = late ? '#b8502a' : '#c8582e'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(250 + k.rand(i + 800) * 800, 230 + k.rand(i + 810) * 320, 20, 9, k.rand(i + 820), 0, Math.PI * 2); ctx.fill(); }
  });
}
// Ghế đẩu gỗ (vẽ trước người ngồi): mặt ghế ~0.2·cao người.
function ghe(k, x, yF, h) { const { ctx } = k, sy = yF - h * 0.2, w = h * 0.3; ctx.fillStyle = '#8a5a34'; ctx.fillRect(x - w / 2, sy, w, 16); ctx.fillStyle = '#6a4226'; ctx.fillRect(x - w / 2 + 8, sy + 16, 12, yF - sy - 16); ctx.fillRect(x + w / 2 - 20, sy + 16, 12, yF - sy - 16); ctx.fillRect(x - w / 2 + 14, sy + (yF - sy) * 0.6, w - 28, 8); }
// Ông ngồi ghế đẩu dưới gốc bàng.
function ongNgoi(k, x, y, h, o = {}) { ghe(k, x, y, h); nguoi(k, x, y, h, { ...ONG, sit: true, turn: 0.45, pose: 'hold', face: 'blank', light: L.day, ...o }); }
// Hòn đá bay + vòng nước bắn.
function da(k, x0, y0, x1, y1, p) { const { ctx } = k; if (p <= 0) return; if (p < 1) { const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 160; ctx.fillStyle = '#6a6460'; ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill(); return; } gon(k, x1, y1, (p - 1) * 2); }
// Vòng gợn trên mặt nước (u = thời gian trôi, giây).
function gon(k, x, y, u, n = 3) { const { ctx } = k; ctx.save(); for (let i = 0; i < n; i++) { const r = ((u * 60 + i * 50) % 150) + 10; ctx.strokeStyle = `rgba(240,250,250,${0.75 * (1 - r / 160)})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.25, 0, 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); }
// Con dao phát cầm ở tay (tâm chuôi x, y).
function dao(k, x, y, a) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#4a3020'; ctx.fillRect(-7, -4, 14, 60); ctx.fillStyle = '#c8ccd0'; ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(-14, -110); ctx.quadraticCurveTo(10, -130, 22, -100); ctx.lineTo(10, -4); ctx.fill(); ctx.strokeStyle = '#8a9096'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
// Mảnh tre trôi trên mặt nước.
function manhTre(k) { const { ctx } = k; for (let i = 0; i < 5; i++) { const x = 1230 + i * 55 + Math.sin(k.gt * 0.8 + i) * 10, y = 740 + (i % 3) * 40; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.3 + k.rand(i + 70) * 0.6); ctx.fillStyle = '#b49c54'; ctx.fillRect(-60, -5, 120, 10); ctx.restore(); } }
// Nhà quê: tường vàng, mái ngói, sân gạch.
function nhaQue(k) {
  cached(k, `nha159|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, '#86c0e0'); g.addColorStop(1, '#e8eedc'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 600);
    for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? '#4a7a3a' : '#3e6a32'; ctx.beginPath(); ctx.ellipse(i * 180, 420, 120, 90, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#e0c88a'; ctx.fillRect(400, 330, 1120, 420); ctx.fillStyle = '#a8442e'; ctx.beginPath(); ctx.moveTo(340, 340); ctx.lineTo(560, 180); ctx.lineTo(1360, 180); ctx.lineTo(1580, 340); ctx.fill();
    ctx.strokeStyle = '#8a3422'; ctx.lineWidth = 3; for (let x = 400; x < 1540; x += 36) { ctx.beginPath(); ctx.moveTo(x, 336); ctx.lineTo(560 + (x - 400) * 0.7, 184); ctx.stroke(); }
    ctx.fillStyle = '#c8b070'; ctx.fillRect(400, 330, 1120, 20);
    for (const dx of [560, 860, 1160]) { ctx.fillStyle = '#5a3a26'; ctx.fillRect(dx, 440, 200, 310); ctx.fillStyle = '#6e4a30'; ctx.fillRect(dx + 10, 450, 85, 290); ctx.fillRect(dx + 105, 450, 85, 290); }
    ctx.fillStyle = '#a87a5a'; ctx.fillRect(-50, 750, 2020, 400);
    ctx.strokeStyle = 'rgba(80,50,30,0.35)'; ctx.lineWidth = 3; for (let r = 0; r < 8; r++) { ctx.beginPath(); ctx.moveTo(-50, 780 + r * 45); ctx.lineTo(1980, 780 + r * 45); ctx.stroke(); }
  });
}
// Ảnh cũ của cậu bé (con trai ông) — khung giấy ố.
function anhCu(k, x, y, s, p = 1) {
  const { ctx } = k; ctx.save(); ctx.globalAlpha = p; ctx.translate(x, y); ctx.rotate(-0.05);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillStyle = '#e8dcc0'; ctx.fillRect(-200 * s, -250 * s, 400 * s, 500 * s); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#8a8478'; ctx.fillRect(-170 * s, -220 * s, 340 * s, 400 * s);
  ctx.save(); ctx.beginPath(); ctx.rect(-170 * s, -220 * s, 340 * s, 400 * s); ctx.clip();
  bust(k, 0, -50 * s, 190 * s, { ...KID2, face: 'smile', turn: 0.1, light: L.day });
  ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(-200 * s, -250 * s, 400 * s, 500 * s);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,170,120,0.5)'; ctx.fillRect(-200 * s, -250 * s, 400 * s, 500 * s);
  ctx.restore(); ctx.restore();
}
// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.35)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, light: o.light ?? L.day }); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'mist', [], { vig: 0.5 });
}
const anhOng = (k, cx, cy, s) => bust(k, cx, cy - 4, s * 0.9, { ...ONG, face: 'calm', turn: 0.1, light: L.day });
const thoNen = (k) => { den(k, '#1a1210'); banTho(k, 960, 940, { watch: false, empty: true, photo: anhOng }); };

export default {
  meta: {
    title: 'Đứa trẻ nào cũng ghét ông già bên hồ #shorts',
    description: 'Trưa hè nào ông cũng ngồi dưới gốc bàng bên hồ. Đứa nào ra hồ, ông ném đá, quát chửi. Ông còn chặt cả cây cầu tre bọn tôi hay nhảy xuống tắm. Mùa hè đầu tiên không còn ông, cả xóm mới hiểu.\n\nTruyện hư cấu.',
    tags: ['chuyện làng quê', 'ông già khó tính', 'chuyện cảm động', 'tuổi thơ', 'chuyện xóm', 'chuyện éo le', 'shorts', 'chuyện nhà bên'],
    hashtags: ['chuyencamdong', 'tuoitho', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    voices: { ong: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { hoLang(k); nguoi(k, 880, 1000, 640, { ...ONG, turn: 0.4, pose: 'point', face: 'angry', talk: 0.6, light: L.day }); nguoi(k, 1290, 1000, 400, { ...TOI, turn: -0.4, pose: 'stand', face: 'fear', light: L.day }); }, 1040)(k);
    grade(k, 'mist', [], { vig: 0.45 });
    vl(k, 'ĐỨA TRẺ NÀO', 290, 0, { size: 100 }); vl(k, 'CŨNG GHÉT ÔNG', 410, 0, { size: 100, color: PAL.amber });
  },
  scenes: [
    { // hook nghịch lý: bị ghét → cả xóm mới hiểu
      say: '{a}Hồi nhỏ, đứa trẻ nào trong xóm cũng ghét ông già bên hồ. {b}Mùa hè đầu tiên không còn ông, cả xóm mới hiểu.',
      sfx: [['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) {
          V((k) => { hoLang(k); ongNgoi(k, 760, 990, 560, { face: 'angry', turn: 0.55 }); nguoi(k, 1180, 1000, 380, { ...KID2, turn: -0.5, pose: 'stand', face: 'suspicious', light: L.day }); nguoi(k, 1320, 1000, 390, { ...TOI, turn: -0.5, pose: 'cross', face: 'angry', light: L.day }); }, 1020)(k);
          grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'ÔNG GIÀ BÊN HỒ', 330, 'a', { size: 90 }); return;
        }
        V((k) => { hoLang(k, { time: 'late', bridge: 'stump' }); ghe(k, 760, 990, 560); })(k, 820);
        grade(k, 'dusk', [{ x: 760, y: 700, r: 400 }], { vig: 0.5 }); vl(k, 'CẢ XÓM MỚI HIỂU', 330, 'b', { size: 86, color: PAL.amber });
      },
    },
    { // dựng "ác": ngồi gốc bàng → ném đá → chặt cầu → bố mẹ phán
      say: '{a}Trưa nào ông cũng ngồi dưới gốc bàng. {b}Đứa nào ra hồ, ông ném đá, quát chửi. {c}Ông còn chặt cả cây cầu tre bọn tôi hay nhảy xuống tắm. {d}Bố mẹ tôi bảo: lão già khó tính, tránh xa.',
      sfx: [['whoosh', 'b', 0.3], ['snap', ['c', 1.4], 0.4], ['snap', 'd', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { hoLang(k); ongNgoi(k, 900, 990, 640, { face: 'blank', turn: 0.6, look: 0.6 }); }, 960)(k); grade(k, 'mist', [{ x: 1300, y: 300, r: 500 }], { vig: 0.45 }); vl(k, 'TRƯA NÀO CŨNG NGỒI', 330, 'a', { size: 80 }); return; }
        if (!after(k, 'c')) {
          const u = k.t - k.cue('b'), run = Math.max(0, u - 0.6) * 170;
          V((k) => {
            hoLang(k);
            nguoi(k, 860, 1000, 620, { ...ONG, turn: 0.5, pose: { l: 'down', r: 'raise' }, face: 'angry', talk: 0.7, light: L.day });
            da(k, 960, 400, 1330, 760, Math.max(0, u - 0.3) / 0.8);
            nguoi(k, 1250 + run, 1010, 370, { ...KID2, turn: 0.6, walk: u * 7, face: 'fear', light: L.day });
            nguoi(k, 1380 + run, 1010, 380, { ...TOI, turn: 0.6, walk: u * 7 + 1, face: 'fear', light: L.day });
          }, 1080)(k);
          grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'NÉM ĐÁ, QUÁT CHỬI', 330, 'b', { size: 84 }); return;
        }
        if (!after(k, 'd')) {
          const cut = after(k, 'c', 1.4), sw = Math.sin(Math.min(1, (k.t - k.cue('c')) / 1.4) * Math.PI * 2.5);
          V((k) => {
            hoLang(k, { bridge: cut ? 'stump' : 'whole' }); if (cut) manhTre(k);
            const h = 620, x = 1020; nguoi(k, x, 1000, h, { ...ONG, turn: 0.5, pose: { l: 'down', r: 'raise' }, face: 'angry', light: L.day });
            dao(k, x + 0.15 * h, 1000 - 0.98 * h, cut ? 1.9 : 0.4 + sw * 0.6);
          }, 1120)(k);
          grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'CHẶT CẢ CẦU TRE', 330, 'c', { size: 86, color: cut ? PAL.amber : PAL.paper }); return;
        }
        V((k) => { nhaQue(k); nguoi(k, 760, 1010, 600, { ...ME, turn: 0.4, pose: 'point', face: 'angry', talk: 0.6, light: L.day }); nguoi(k, 1080, 1010, 400, { ...TOI, turn: -0.4, pose: 'behind', face: 'sad', lookY: 0.3, light: L.day }); nguoi(k, 1290, 1010, 640, { ...BO, turn: -0.3, pose: 'cross', face: 'suspicious', light: L.day }); }, 1020)(k);
        grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'LÃO GIÀ KHÓ TÍNH', 330, 'd', { size: 86, color: PAL.amber });
      },
    },
    { // gài: ngồi từ trưa tới chiều, chẳng làm gì
      say: '{a}Ông ngồi đó từ trưa tới chiều, mùa hè nào cũng thế, chẳng làm gì cả.',
      draw(k) {
        if (!after(k, 'a', 2.6)) { V((k) => { hoLang(k, { bridge: 'stump' }); ongNgoi(k, 760, 990, 560, { face: 'blank', turn: 0.6, look: 0.7 }); }, 900)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'TỪ TRƯA TỚI CHIỀU', 330, 'a', { size: 82 }); return; }
        V((k) => { hoLang(k, { time: 'late', bridge: 'stump' }); ongNgoi(k, 760, 990, 560, { face: 'blank', turn: 0.65, look: 0.8, light: L.dusk }); }, 1000)(k);
        grade(k, 'dusk', [{ x: 1500, y: 330, r: 400 }], { vig: 0.5 }); vl(k, 'CHẲNG LÀM GÌ CẢ', 330, k.cue('a', 2.6), { size: 84 });
      },
    },
    { // biến cố + lật bằng hệ quả
      say: '{a}Ông mất vào mùa xuân. {b}Hè năm ấy, một đứa xóm dưới suýt chết đuối, đúng chỗ cây cầu tre năm xưa. {c}Người lớn mới kể: hai mươi năm trước, con trai ông chết đuối ở cái hồ ấy, năm mười tuổi.',
      sfx: [['heartbeat', 'b', 0.3], ['stinger', 'c', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V(thoNen)(k); grade(k, 'warm', [{ x: 960, y: 560, r: 500 }], { vig: 0.5 }); vl(k, 'MÙA XUÂN, ÔNG MẤT', 330, 'a', { size: 82 }); return; }
        if (!after(k, 'b', 2.4)) {
          const u = k.t - k.cue('b'), w = u * 120;
          V((k) => { hoLang(k, { bridge: 'stump' }); ghe(k, 760, 990, 560); nguoi(k, 700 + w, 1010, 620, { ...CHU, turn: 0.6, walk: u * 7, pose: 'stand', face: 'fear', light: L.day }); nguoi(k, 520 + w, 1010, 580, { ...CO, turn: 0.6, walk: u * 7 + 1.4, face: 'fear', light: L.day }); }, 960)(k);
          grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'HÈ NĂM ẤY', 330, 'b', { size: 90 }); return;
        }
        if (!after(k, 'c')) { V((k) => { hoLang(k, { bridge: 'stump' }); gon(k, 1365, 720, k.t, 4); }, 1280)(k); grade(k, 'mist', [{ x: 1365, y: 720, r: 300, color: 'rgba(230,240,255,0.2)' }], { vig: 0.5 }); vl(k, 'ĐÚNG CHỖ CẦU TRE', 330, k.cue('b', 2.4), { size: 84, color: PAL.amber }); return; }
        if (!after(k, 'c', 2.6)) { can(k, BA, (k) => nhaQue(k), { face: 'sad', turn: 0.2, talk: 0.6, lookY: 0.3 }); vl(k, 'NGƯỜI LỚN MỚI KỂ', 330, 'c', { size: 84 }); return; }
        den(k, '#14100c'); anhCu(k, 540, 860, 1.4, k.at(k.cue('c', 2.6), 0.8)); taiHien(k, 0.5); grade(k, 'warm', [{ x: 540, y: 860, r: 520 }], { vig: 0.5 });
        vl(k, 'HAI MƯƠI NĂM TRƯỚC', 300, k.cue('c', 2.6), { size: 80 }); vl(k, 'CON TRAI ÔNG', 410, k.cue('c', 2.6), { size: 80, color: PAL.amber });
      },
    },
    { // lời ông: lý do ngược đời
      say: [{ v: 'ong', text: '{a}Tôi không cứu được con tôi.' }, { v: 'ong', text: '{b}Chúng nó ghét tôi cũng được.' }, { v: 'ong', text: '{c}Miễn là đừng đứa nào xuống hồ.' }],
      sfx: [['heartbeat', 'c', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { can(k, ONG, (k) => hoLang(k, { time: 'late', bridge: 'stump' }), { face: 'sad', turn: 0.25, talk: 0.55, lookY: 0.4, light: L.dusk, look2: 'dusk' }); taiHien(k, 0.6); vl(k, '"KHÔNG CỨU ĐƯỢC CON"', 330, 'a', { size: 78 }); return; }
        if (!after(k, 'c')) {
          V((k) => { hoLang(k, { time: 'late', bridge: 'stump' }); ongNgoi(k, 820, 990, 560, { face: 'sad', turn: 0.4, talk: 0.55, light: L.dusk }); nguoi(k, 1130, 1000, 560, { ...BA, turn: -0.4, pose: 'hold', face: 'sad', light: L.dusk }); }, 980)(k);
          taiHien(k, 0.6); vl(k, '"GHÉT TÔI CŨNG ĐƯỢC"', 330, 'b', { size: 80 }); return;
        }
        can(k, ONG, (k) => hoLang(k, { time: 'late', bridge: 'stump' }), { face: 'cry', tears: 0.8, turn: 0.3, talk: 0.55, look: 0.5, light: L.dusk, look2: 'dusk' }); taiHien(k, 0.6);
        vl(k, '"MIỄN ĐỪNG XUỐNG HỒ"', 330, 'c', { size: 76, color: PAL.amber });
      },
    },
    { // chốt hy sinh
      say: '{a}Hai mươi mùa hè, ông ngồi canh một cái hồ, {b}để không đứa trẻ nào trong xóm phải ra đi như con ông.',
      tail: 0.8,
      draw(k) {
        if (!after(k, 'b')) { V((k) => { hoLang(k, { time: 'late', bridge: 'stump' }); ongNgoi(k, 760, 990, 560, { face: 'calm', turn: 0.7, bodyTurn: 0.6, look: 0.8, light: L.dusk }); }, 960)(k); grade(k, 'dusk', [{ x: 1500, y: 330, r: 420 }], { vig: 0.5 }); vl(k, 'HAI MƯƠI MÙA HÈ', 330, 'a', { size: 86 }); return; }
        V((k) => { hoLang(k, { time: 'late', bridge: 'stump' }); ghe(k, 760, 990, 560); nguoi(k, 1000, 1000, 380, { ...TOI, turn: -0.5, pose: 'stand', face: 'sad', light: L.dusk }); nguoi(k, 1130, 1000, 370, { ...KID2, turn: -0.5, pose: 'behind', face: 'sad', light: L.dusk }); nguoi(k, 1250, 1000, 340, { ...KID3, turn: -0.6, pose: 'hold', face: 'sad', light: L.dusk }); }, 960)(k);
        grade(k, 'dusk', [{ x: 760, y: 760, r: 360 }], { vig: 0.5 }); vl(k, 'ÔNG CANH MỘT CÁI HỒ', 330, 'b', { size: 80, color: PAL.amber });
      },
    },
  ],
};
