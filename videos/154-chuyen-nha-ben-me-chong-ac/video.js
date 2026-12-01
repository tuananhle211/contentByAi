// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập thử 04 (23/11/2026): Bà mẹ chồng ác nhất xóm.
// Học công thức Short mẫu "Lão già keo kiệt" (Vin No Brain, 556K view, 51s) — người dùng gửi:
//   1) Hook = nghịch lý 2 câu (bị ghét → được thương), lộ kết quả nhưng giấu lý do · 2) dựng "ác" bằng 3 nhịp cụ thể + xã hội phán xét
//   3) nhân vật rời đi · 4) lật bằng hệ quả + vật chứng (sổ, thư) · 5) lời nhân vật nói lý do NGƯỢC ĐỜI (không chỉ "thật ra tốt") · 6) một câu chốt hy sinh.
// Câu ngắn, cắt cảnh ~3 giây, một người kể + một giọng nhân vật (lá thư).
// Giọng: tôi (con dâu, người kể) female-capcut · bà (mẹ chồng) nguyet_nga.
// Sổ dữ kiện: tôi làm dâu 3 năm · con trai bà (chồng tôi) say là đánh, đánh cả mẹ · bà hành tôi để tôi ghét nhà mà bỏ đi (thương thì tôi sẽ ở lại)
// · gài: chồng nhậu về bà không nói gì, chỉ mắng tôi (s2) · đêm đuổi tôi, mắt bà bầm tím, tôi tưởng bà ngã (s3) · 5 năm sau chồng cũ vào tù vì đánh vợ mới (s4)
// · bà mất: sổ tiết kiệm đứng tên tôi + thư (s5).
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { phongAn, grade, taiHien, pine, banTho } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const BA = { body: 'oldW', skin: '#ddb898', eyes: '#2a1e18', hair: 'old', hairColor: '#a8a29a', wrinkles: true, layers: [{ type: 'blouse', color: '#4a3e46' }], bottom: { type: 'slacks', color: '#24222a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 2.6 };
const TOI = { body: 'woman', skin: '#ecc8aa', eyes: '#3a2620', hair: 'pony', hairColor: '#1e1616', layers: [{ type: 'blouse', color: '#6a86a8' }], bottom: { type: 'slacks', color: '#3a3440' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 4.4 };
const CHONG = { body: 'man', skin: '#d8b08a', eyes: '#2e2420', hair: 'messy', hairColor: '#1e1a1a', stubble: true, layers: [{ type: 'tee', color: '#5a6a5a' }], bottom: { type: 'slacks', color: '#2e3038' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 1.7 };
const XOM1 = { body: 'woman', skin: '#d8b090', eyes: '#2a1e18', hair: 'bun', hairColor: '#2a2420', layers: [{ type: 'blouse', color: '#6a8a9a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 5.1 };
const XOM2 = { body: 'oldW', skin: '#d8b090', eyes: '#2a1e18', hair: 'old', hairColor: '#8a8680', layers: [{ type: 'blouse', color: '#8a6a4a' }], bottom: { type: 'slacks', color: '#2a2a30' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 6.3 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// Cổng nhà quê: tường gạch, cổng sắt xanh. night = đêm, đèn cổng.
function congNha(k, night = false) {
  cached(k, `cong154|${night}|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, night ? '#0e1424' : '#9ab0c0'); g.addColorStop(1, night ? '#2a3044' : '#e8d4b0'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 800);
    for (let i = 0; i < 5; i++) pine(ctx, 200 + i * 380, 640, 300, night ? '#141a22' : '#4a5a50', i + 31, k);
    ctx.fillStyle = night ? '#2a2a30' : '#7a7470'; ctx.fillRect(-50, 640, 2020, 500); ctx.fillStyle = night ? '#34343a' : '#9a9288'; ctx.fillRect(-50, 900, 2020, 300);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 30; c++) { ctx.fillStyle = night ? ((r + c) % 3 ? '#4a3028' : '#40281e') : ((r + c) % 3 ? '#a8664a' : '#985a40'); ctx.fillRect(c * 70 + (r % 2) * 35 - 40, 520 + r * 30, 66, 26); }
    ctx.fillStyle = '#2a2622'; ctx.fillRect(-50, 505, 2020, 18);
    ctx.fillStyle = night ? '#3a3632' : '#8a8278'; ctx.fillRect(700, 420, 70, 480); ctx.fillRect(1150, 420, 70, 480);
    ctx.fillStyle = night ? '#1e3a3a' : '#3e7a7a'; ctx.fillRect(770, 470, 60, 430); ctx.fillRect(1090, 470, 60, 430);
    if (night) { ctx.fillStyle = '#ffe0a0'; ctx.beginPath(); ctx.arc(735, 400, 16, 0, Math.PI * 2); ctx.fill(); const gl = ctx.createRadialGradient(735, 420, 10, 735, 620, 520); gl.addColorStop(0, 'rgba(255,210,140,0.45)'); gl.addColorStop(1, 'rgba(255,210,140,0)'); ctx.fillStyle = gl; ctx.fillRect(200, 380, 1100, 700); }
  });
}
// Bếp quê lúc 4 giờ sáng: tường gạch tối, bếp củi đỏ lửa, đồng hồ treo.
function bep(k) {
  cached(k, `bep154|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#2a2220'; ctx.fillRect(-50, -50, 2020, 1200);
    for (let r = 0; r < 22; r++) for (let c = 0; c < 30; c++) { ctx.fillStyle = (r + c) % 4 ? '#3a2a24' : '#34241e'; ctx.fillRect(c * 70 + (r % 2) * 35 - 40, r * 42, 66, 38); }
    ctx.fillStyle = '#1a1410'; ctx.fillRect(-50, 900, 2020, 300);
    ctx.fillStyle = '#0c1424'; ctx.fillRect(1280, 220, 300, 260); ctx.fillStyle = '#4a3a2a'; ctx.fillRect(1425, 220, 10, 260); ctx.fillRect(1280, 345, 300, 10);
    ctx.fillStyle = '#5a4a3a'; ctx.fillRect(400, 760, 420, 140); ctx.fillStyle = '#1a0e08'; ctx.fillRect(470, 800, 120, 80); ctx.fillRect(650, 800, 120, 80);
    ctx.fillStyle = '#2a2a2a'; ctx.beginPath(); ctx.ellipse(530, 760, 80, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(450, 700, 160, 60);
    ctx.fillStyle = '#e8e0d0'; ctx.beginPath(); ctx.arc(960, 260, 70, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 8; ctx.stroke();
    ctx.lineCap = 'round'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(960, 260); ctx.lineTo(960 + Math.cos(-Math.PI / 2 + (4 / 12) * Math.PI * 2) * 38, 260 + Math.sin(-Math.PI / 2 + (4 / 12) * Math.PI * 2) * 38); ctx.stroke();
    ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(960, 260); ctx.lineTo(960, 205); ctx.stroke();
  });
  const { ctx } = k, f = 0.8 + Math.sin(k.gt * 9) * 0.1 + Math.sin(k.gt * 23) * 0.06;
  ctx.fillStyle = `rgba(255,${120 + f * 40},40,${f})`; ctx.beginPath(); ctx.ellipse(530, 860, 46, 22 * f, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(710, 860, 40, 20 * f, 0, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createRadialGradient(620, 840, 20, 620, 840, 700); g.addColorStop(0, `rgba(255,150,60,${0.35 * f})`); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(-50, 200, 2020, 1000);
}
// Đường làng đêm: ruộng tối, trăng, đèn xa.
function duongLang(k) {
  cached(k, `duong154|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#0a0e1a'); g.addColorStop(1, '#283048'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 720);
    ctx.fillStyle = '#e8e4d0'; ctx.beginPath(); ctx.arc(1500, 200, 46, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 9; i++) pine(ctx, 80 + i * 240, 640, 140 + k.rand(i + 3) * 80, '#10141c', i + 50, k);
    ctx.fillStyle = '#141a20'; ctx.fillRect(-50, 640, 2020, 500); ctx.fillStyle = '#1e2a2a'; for (let r = 0; r < 6; r++) ctx.fillRect(-50, 660 + r * 40, 2020, 3);
    ctx.fillStyle = '#3a3a40'; ctx.fillRect(-50, 880, 2020, 140);
    for (const [x, y] of [[300, 600], [820, 610], [1700, 605]]) { ctx.fillStyle = 'rgba(255,200,120,0.8)'; ctx.fillRect(x, y, 10, 8); }
  });
}
// Bé quấn khăn (bế ở tay người): tâm (x, y).
function be(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#e8dcc4'; ctx.beginPath(); ctx.ellipse(0, 0, 62, 34, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#f0cdb0'; ctx.beginPath(); ctx.arc(-40, -12, 20, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#c8b898'; ctx.beginPath(); ctx.arc(-44, -20, 22, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); ctx.restore(); }
// Bát cơm đổ trên sân.
function batDo(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#f4f0e8'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.ellipse(-40 + k.rand(i) * 200, -6 + k.rand(i + 40) * 26, 6, 3, k.rand(i + 80) * 3, 0, Math.PI * 2); ctx.fill(); } ctx.rotate(1.9); ctx.fillStyle = '#e8e8f0'; ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI); ctx.fill(); ctx.strokeStyle = '#3a5a8a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 36, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.restore(); }
// Chai rượu.
function chai(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(200,220,210,0.8)'; ctx.fillRect(-16, -80, 32, 80); ctx.fillRect(-7, -112, 14, 32); ctx.fillStyle = '#c84030'; ctx.fillRect(-8, -120, 16, 10); ctx.restore(); }
// Túi quần áo vứt ở cổng.
function tuiQA(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#4a5a8a'; ctx.beginPath(); ctx.moveTo(-80, 0); ctx.quadraticCurveTo(-90, -90, -20, -100); ctx.quadraticCurveTo(70, -110, 84, -20); ctx.lineTo(80, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#c89a8a'; ctx.beginPath(); ctx.ellipse(-20, -100, 40, 16, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
// Báo: tin chồng cũ vào tù.
function bao(k, x, y, s, p = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(0.04); ctx.scale(s, s); ctx.globalAlpha = p; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = '#e8e2d2'; ctx.fillRect(-320, -230, 640, 460); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#2a2a2a'; ctx.fillRect(-290, -200, 580, 8); ctx.fillStyle = '#8a8680'; ctx.fillRect(-290, 20, 240, 170); for (let i = 0; i < 9; i++) ctx.fillRect(-20, 30 + i * 18, 300 - (i % 3) * 30, 7);
  ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.rotate(0.04); ctx.scale(s, s); ctx.globalAlpha = p;
  k.text('SAY RƯỢU, ĐÁNH VỢ', 0, -130, { size: 50, font: FONT.serif, weight: 800, color: '#1a1a1a' }); k.text('TRỌNG THƯƠNG', 0, -60, { size: 50, font: FONT.serif, weight: 800, color: '#8a1e16' }); ctx.restore(); }
// Sổ tiết kiệm + lá thư trên bàn.
function soThu(k, p = 1) {
  const { ctx } = k; ctx.save(); ctx.globalAlpha = p;
  ctx.save(); ctx.translate(380, 900); ctx.rotate(-0.12); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = '#2a6a5a'; ctx.fillRect(-170, -230, 340, 460); ctx.shadowColor = 'transparent'; ctx.restore();
  ctx.save(); ctx.translate(380, 900); ctx.rotate(-0.12); k.text('SỔ TIẾT KIỆM', 0, -120, { size: 40, font: FONT.sans, weight: 800, color: '#f0e0a0' }); k.text('Chủ sổ:', 0, 20, { size: 30, font: FONT.sans, color: '#d8e8e0' }); k.text('tên con dâu', 0, 70, { size: 34, font: FONT.serif, weight: 'italic 600', color: '#fff' }); ctx.restore();
  ctx.save(); ctx.translate(720, 960); ctx.rotate(0.08); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = '#efe6d0'; ctx.fillRect(-200, -260, 400, 520); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(40,50,90,0.75)'; ctx.lineWidth = 3; for (let i = 0; i < 11; i++) { ctx.beginPath(); for (let x = -160; x < 160 - (i === 10 ? 160 : 0); x += 8) ctx.lineTo(x, -200 + i * 40 + Math.sin(x * 0.2 + i) * 4); ctx.stroke(); } ctx.restore();
  ctx.restore();
}
// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.4)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, blush: o.blush, light: o.light ?? L.lamp }); if (o.after) o.after(k); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
const anhBa = (k, cx, cy, s) => bust(k, cx, cy - 4, s * 0.9, { ...BA, face: 'calm', turn: 0.1, light: L.day });
const thoNen = (k) => { den(k, '#1a1210'); banTho(k, 960, 940, { watch: false, empty: true, photo: anhBa }); };
const bamMat = (cx, cy) => (k) => { const { ctx } = k; ctx.save(); ctx.fillStyle = 'rgba(90,40,110,0.55)'; ctx.beginPath(); ctx.ellipse(cx, cy, 62, 44, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(60,30,90,0.35)'; ctx.beginPath(); ctx.ellipse(cx + 6, cy + 18, 54, 26, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.restore(); };

export default {
  meta: {
    title: 'Bà mẹ chồng ác nhất xóm #shorts',
    description: 'Ba năm làm dâu, bà bắt tôi dậy từ bốn giờ sáng, hắt cơm tôi nấu ra sân, không bế cháu lấy một lần. Rồi một đêm, bà ném quần áo của tôi ra cổng.\n\nTruyện hư cấu.',
    tags: ['mẹ chồng nàng dâu', 'mẹ chồng ác', 'chuyện gia đình', 'chuyện cảm động', 'drama gia đình', 'chuyện éo le', 'shorts', 'chuyện nhà bên'],
    hashtags: ['mechongnangdau', 'chuyengiadinh', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1, // người dùng 23/11: thử một giọng default cho cả video (người kể + bà)
    voices: { ba: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { congNha(k, true); tuiQA(k, 760, 960, 1); nguoi(k, 1060, 1000, 640, { ...BA, turn: -0.3, pose: 'point', face: 'angry', light: L.night }); })(k);
    grade(k, 'night', [{ x: 860, y: 600, r: 520 }], { vig: 0.45 });
    vl(k, 'MẸ CHỒNG', 290, 0, { size: 100 }); vl(k, 'ÁC NHẤT XÓM', 410, 0, { size: 100, color: PAL.amber });
  },
  scenes: [
    { // hook nghịch lý: đứa dâu bị đuổi lại khóc lâu nhất
      say: '{a}Ngày mẹ chồng tôi mất, cả xóm ngạc nhiên. {b}Người quỳ trước linh cữu lâu nhất, lại là tôi. Đứa con dâu bị chính bà đuổi khỏi nhà.',
      sfx: [['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V(thoNen)(k); grade(k, 'warm', [{ x: 960, y: 560, r: 500 }], { vig: 0.5 }); vl(k, 'ĐÁM TANG MẸ CHỒNG', 330, 'a', { size: 76 }); return; }
        can(k, TOI, thoNen, { face: 'cry', tears: 1, turn: 0.15, lookY: 0.3 });
        vl(k, 'ĐỨA DÂU BỊ ĐUỔI', 330, 'b', { size: 84, color: PAL.amber });
      },
    },
    { // dựng "ác": 3 nhịp + gài (chồng nhậu, chỉ mắng tôi)
      say: '{a}Ba năm làm dâu, bà bắt tôi dậy từ bốn giờ sáng. {b}Cơm tôi nấu, bà hắt ra sân. {c}Tôi sinh con gái, bà không bế lấy một lần. {d}Chồng tôi nhậu say về, bà không nói nửa câu. Chỉ mắng tôi.',
      sfx: [['snap', 'b', 0.35], ['snap', 'c', 0.3], ['snap', 'd', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { bep(k); nguoi(k, 1100, 1000, 600, { ...TOI, turn: -0.5, pose: 'hold', face: 'sad', light: L.fire }); })(k, 1000); grade(k, 'warm', [{ x: 620, y: 840, r: 600 }], { vig: 0.55 }); vl(k, '4 GIỜ SÁNG', 330, 'a', { size: 90 }); return; }
        if (!after(k, 'c')) { V((k) => { congNha(k); batDo(k, 820, 960, 1.2); nguoi(k, 1140, 1000, 620, { ...BA, turn: -0.4, pose: 'point', face: 'angry', talk: 0.6, light: L.day }); nguoi(k, 600, 1000, 600, { ...TOI, turn: 0.4, pose: 'stand', face: 'cry', tears: 0.6, light: L.day }); }, 880)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'HẮT CƠM RA SÂN', 330, 'b', { size: 84 }); return; }
        if (!after(k, 'd')) { V((k) => { phongAn(k, {}); nguoi(k, 760, 1040, 600, { ...TOI, turn: 0.3, pose: 'hold', face: 'sad', light: L.lamp }); be(k, 775, 805, 0.9); nguoi(k, 1200, 1040, 620, { ...BA, turn: 0.6, bodyTurn: 0.8, pose: 'behind', face: 'blank', light: L.lamp }); })(k); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'KHÔNG BẾ CHÁU', 330, 'c', { size: 84 }); return; }
        V((k) => { phongAn(k, { dark: true }); nguoi(k, 620, 1040, 640, { ...CHONG, turn: 0.2, pose: 'stand', face: 'blank', blush: 1, tilt: 10, light: L.lamp }); chai(k, 700, 820, 0.8); nguoi(k, 1050, 1040, 600, { ...BA, turn: 0.5, pose: 'point', face: 'angry', talk: 0.6, light: L.lamp }); nguoi(k, 1380, 1040, 600, { ...TOI, turn: -0.3, pose: 'cover', face: 'cry', light: L.lamp }); })(k);
        grade(k, 'warm', [], { vig: 0.55 }); vl(k, 'CHỈ MẮNG TÔI', 330, 'd', { size: 88, color: PAL.amber });
      },
    },
    { // xóm phán xét → đêm bị đuổi, mắt bà bầm tím (gài)
      say: ['{a}Cả xóm bảo: con bé ấy khổ vì bà mẹ chồng ác. {b}Rồi một đêm, bà ném túi quần áo của tôi ra cổng.', { v: 'ba', text: '{c}Bế con về nhà mày đi.' }, '{d}Dưới đèn, mắt bà bầm tím. Tôi đã nghĩ, bà ngã.'],
      sfx: [['bonk', 'b', 0.35], ['heartbeat', 'd', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { congNha(k); nguoi(k, 760, 1000, 600, { ...XOM1, turn: 0.5, pose: 'cover', face: 'suspicious', look: 0.7, light: L.day }); nguoi(k, 1120, 1000, 560, { ...XOM2, turn: -0.5, pose: 'cross', face: 'suspicious', look: -0.7, light: L.day }); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'MẸ CHỒNG ÁC', 330, 'a', { size: 90 }); return; }
        if (!after(k, 'd')) { V((k) => { congNha(k, true); tuiQA(k, 760, 990, 1); nguoi(k, 1080, 1000, 620, { ...BA, turn: -0.4, pose: 'point', face: 'angry', talk: after(k, 'c') ? 0.7 : 0, light: L.night }); nguoi(k, 560, 1000, 600, { ...TOI, turn: 0.5, pose: 'hold', face: 'cry', tears: 1, light: L.night }); be(k, 575, 765, 0.9); }, 840)(k); grade(k, 'night', [{ x: 760, y: 600, r: 560 }], { vig: 0.5 }); vl(k, after(k, 'c') ? '"VỀ NHÀ MÀY ĐI"' : 'MỘT ĐÊM', 330, 'b', { size: 84, color: after(k, 'c') ? PAL.amber : PAL.paper }); return; }
        can(k, BA, (k) => congNha(k, true), { face: 'angry', turn: -0.15, light: L.night, look2: 'night', after: bamMat(1010, 470) });
        vl(k, 'MẮT BÀ BẦM TÍM', 330, 'd', { size: 84, color: PAL.amber });
      },
    },
    { // rời đi + hệ quả: chồng cũ vào tù
      say: '{a}Tôi ôm con về ngoại, làm lại từ đầu. {b}Năm năm sau, chồng cũ của tôi vào tù. Vì say rượu, đánh người vợ mới suýt chết.',
      sfx: [['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { const w = k.t * 30; V((k) => { duongLang(k); nguoi(k, 1150 - w, 1010, 600, { ...TOI, turn: -0.5, walk: k.t * 2.2, pose: 'hold', face: 'sad', light: L.night }); be(k, 1140 - w, 775, 0.9); })(k); grade(k, 'night', [], { vig: 0.5 }); vl(k, 'VỀ NGOẠI', 330, 'a', { size: 90 }); return; }
        den(k, '#14100c'); bao(k, 540, 860, 1.4, k.at('b', 0.6)); grade(k, 'warm', [{ x: 540, y: 860, r: 600 }], { vig: 0.5 });
        vl(k, 'NĂM NĂM SAU', 330, 'b', { size: 84 });
      },
    },
    { // lật: sổ tiết kiệm + thư, lý do ngược đời
      say: ['{a}Dọn đồ của bà, người ta tìm thấy một quyển sổ tiết kiệm đứng tên tôi. Và một lá thư.', { v: 'ba', text: '{b}Con ơi, mẹ không dạy được con trai mẹ.' }, { v: 'ba', text: 'Nó say là nó đánh. Đánh cả mẹ.' }, { v: 'ba', text: '{c}Mẹ mà tử tế, con sẽ cam chịu mà ở lại.' }, { v: 'ba', text: '{e}Nên mẹ phải làm cho con ghét cái nhà này. Đủ ghét, để con dám đi.' }],
      sfx: [['sparkle', 'a', 0.25], ['heartbeat', 'c', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { den(k, '#1a120c'); soThu(k, k.at('a', 0.6)); grade(k, 'warm', [{ x: 560, y: 920, r: 600 }], { vig: 0.5 }); vl(k, 'SỔ TIẾT KIỆM TÊN TÔI', 330, 'a', { size: 66 }); return; }
        if (!after(k, 'c')) { can(k, BA, (k) => phongAn(k, { dark: true }), { face: 'sad', turn: 0.2, talk: 0.55, lookY: 0.5, after: bamMat(1010, 470) }); taiHien(k, 0.6); vl(k, '"NÓ SAY LÀ NÓ ĐÁNH"', 330, 'b', { size: 80 }); return; }
        can(k, BA, (k) => phongAn(k, { dark: true }), { face: 'cry', tears: 1, turn: 0.1, talk: 0.55 }); taiHien(k, 0.6);
        vl(k, after(k, 'e') ? '"ĐỦ GHÉT ĐỂ CON DÁM ĐI"' : '"CON SẼ CAM CHỊU"', 330, 'c', { size: after(k, 'e') ? 66 : 80, color: PAL.amber });
      },
    },
    { // chốt hy sinh: bà một mình ở cổng đêm ấy
      say: '{a}Ba năm, bà chọn làm người mẹ chồng ác nhất xóm. {b}Chỉ để tôi không phải làm người đàn bà bị đánh trong căn nhà ấy.',
      tail: 0.8,
      draw(k) {
        V((k) => { congNha(k, true); nguoi(k, 960, 1000, 620, { ...BA, turn: -0.75, bodyTurn: -0.5, pose: after(k, 'b') ? 'cover' : 'stand', face: after(k, 'b') ? 'cry' : 'sad', tears: after(k, 'b') ? 1 : 0, look: -0.8, light: L.night }); })(k);
        grade(k, 'night', [{ x: 760, y: 600, r: 560 }], { vig: 0.5 });
        vl(k, after(k, 'b') ? 'ĐỂ TÔI ĐƯỢC ĐI' : 'MẸ CHỒNG ÁC NHẤT XÓM', 330, 0, { size: after(k, 'b') ? 90 : 66, color: after(k, 'b') ? PAL.amber : PAL.paper });
      },
    },
  ],
};
