// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập thử 03 (23/11/2026): Mười năm bố nói đi câu cá.
// Thay 152 (người dùng: "cring quá, cuốn hút vào"). Hướng mới: kể như truyện bí ẩn — câu hỏi "bố đi đâu?" kéo người xem,
// lời thoại ít và tiết chế, không khóc lóc, không hỏi chia phe; cú lật nằm trong lời bà cụ kể, người xem tự ráp.
// Facebook Reels dọc 9:16 ~65 giây. Giọng: tôi (con gái, người kể) female-capcut · bố default (người dùng chê anh_khoi lỗi) · bà cụ nguyet_nga.
// Sổ dữ kiện: bố là đứa trẻ bị bỏ ở cổng chùa, bà nội (người nuôi) nhặt về, quấn trong một tấm khăn · bà cụ (mẹ đẻ) 19 tuổi khi bỏ con, nay ngoài 70,
// lẫn, không nhớ gì quá một ngày, gọi bố là "anh Hai" (người bà đợi năm xưa — bỏ ngỏ) · 10 năm trước bố lần ra bà nhờ tấm khăn
// · lần duy nhất bố nói "con đây", bà khóc đến tối, sáng sau lại hỏi con em ở đâu → bố chọn làm "anh Hai" · bố giấu cả nhà vì sợ bà nội buồn
// · gài: tay bố đi câu về luôn thơm mùi vỏ cam (s1) → bố bóc cam cho bà (s3).
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { grade, taiHien, pine } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const BO = { body: 'old', skin: '#d9b08c', eyes: '#3a2a22', hair: 'short', hairColor: '#8e8a84', stubble: true, layers: [{ type: 'shirt', color: '#7a8a96' }, { type: 'cardigan', color: '#4e5a4a' }], bottom: { type: 'slacks', color: '#34343a' }, shoes: { type: 'sneakers', color: '#8a8478' }, phase: 1.1 };
const BA = { body: 'oldW', skin: '#e2bea0', eyes: '#3a2a22', hair: 'old', hairColor: '#d8d4cc', wrinkles: true, layers: [{ type: 'blouse', color: '#9aa6b8' }, { type: 'cardigan', color: '#7a6a5a' }], bottom: { type: 'slacks', color: '#3a3a44' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 2.6 };
const TOI = { body: 'woman', skin: '#f2d2b8', eyes: '#3a2620', hair: 'long', hairColor: '#1e1616', layers: [{ type: 'tee', color: '#e8e2d6' }, { type: 'denim', color: '#6a8aaa', open: 1 }], bottom: { type: 'jeans', color: '#2f3d58' }, shoes: { type: 'sneakers', color: '#ece7dc' }, phase: 4.4 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.4), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// Cổng nhà: tường gạch, cổng sắt xanh, sáng sớm.
function congNha(k) {
  cached(k, `cong153|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#8aa4b8'); g.addColorStop(1, '#e8d4b0'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 800);
    for (let i = 0; i < 5; i++) pine(ctx, 200 + i * 380, 640, 300, '#4a5a50', i + 31, k);
    ctx.fillStyle = '#7a7470'; ctx.fillRect(-50, 640, 2020, 500); ctx.fillStyle = '#9a9288'; ctx.fillRect(-50, 900, 2020, 300);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 30; c++) { ctx.fillStyle = (r + c) % 3 ? '#a8664a' : '#985a40'; ctx.fillRect(c * 70 + (r % 2) * 35 - 40, 520 + r * 30, 66, 26); }
    ctx.fillStyle = '#5a5248'; ctx.fillRect(-50, 505, 2020, 18);
    ctx.fillStyle = '#8a8278'; ctx.fillRect(700, 420, 70, 480); ctx.fillRect(1150, 420, 70, 480);
    ctx.fillStyle = '#3e7a7a'; ctx.fillRect(770, 470, 60, 430); ctx.fillRect(1090, 470, 60, 430);
    ctx.fillStyle = '#5a8a5a'; ctx.beginPath(); ctx.ellipse(1600, 430, 160, 60, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(1680, 380, 150, 50, 0.6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#6a7a4a'; ctx.fillRect(1630, 420, 26, 300);
  });
}
// Phố nhỏ: dãy nhà ống, cột điện dây chằng chịt. dusk = chiều về.
function pho(k, dusk = false) {
  cached(k, `pho153|${dusk}|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, dusk ? '#3a4466' : '#9ab4c8'); g.addColorStop(1, dusk ? '#e0946a' : '#ecdcc0'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 900);
    const cols = dusk ? ['#4a4250', '#54485a', '#3e3a48'] : ['#c8b49a', '#b4a898', '#d0c0a0', '#a8b0a4'];
    let x = -40; let i = 0;
    while (x < 1980) { const w = 200 + k.rand(i + 7) * 120, h = 300 + k.rand(i + 19) * 260; ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(x, 880 - h, w - 8, h);
      ctx.fillStyle = dusk ? 'rgba(255,200,120,0.75)' : 'rgba(60,70,80,0.55)'; for (let r = 0; r < Math.floor(h / 130); r++) ctx.fillRect(x + 40, 880 - h + 50 + r * 130, w - 90, 60);
      ctx.fillStyle = dusk ? '#2e2a34' : '#7a6a5a'; ctx.fillRect(x, 880 - h + 20 + 130, w - 8, 10); x += w; i++; }
    ctx.fillStyle = dusk ? '#2a2a30' : '#8a8680'; ctx.fillRect(-50, 880, 2020, 300);
    ctx.fillStyle = dusk ? '#34343a' : '#9e9a92'; ctx.fillRect(-50, 880, 2020, 26);
    ctx.strokeStyle = dusk ? '#141418' : '#3a3a3a'; ctx.lineWidth = 3;
    for (const px of [260, 1500]) { ctx.fillStyle = dusk ? '#1e1e24' : '#5a5a5a'; ctx.fillRect(px - 10, 160, 20, 730); }
    for (let w = 0; w < 7; w++) { ctx.beginPath(); ctx.moveTo(-50, 180 + w * 14); ctx.quadraticCurveTo(260, 230 + w * 10, 260, 175 + w * 12); ctx.quadraticCurveTo(880, 300 + w * 16, 1500, 175 + w * 12); ctx.quadraticCurveTo(1760, 240 + w * 8, 1980, 190 + w * 14); ctx.stroke(); }
  });
}
// Phòng viện dưỡng lão: tường xanh nhạt, cửa sổ sáng, giường sắt.
function phongVien(k) {
  cached(k, `phong153|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#b8c8c0'; ctx.fillRect(-50, -50, 2020, 1000); ctx.fillStyle = '#9aaaa2'; ctx.fillRect(-50, 560, 2020, 340);
    ctx.fillStyle = '#7a6a58'; ctx.fillRect(-50, 900, 2020, 300);
    ctx.fillStyle = '#f4ecd4'; ctx.fillRect(1180, 160, 460, 380); ctx.fillStyle = '#d8ecf0'; ctx.fillRect(1200, 180, 420, 340);
    ctx.fillStyle = '#9ab48a'; ctx.beginPath(); ctx.ellipse(1330, 470, 140, 80, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(1520, 430, 120, 90, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4ecd4'; ctx.fillRect(1405, 160, 12, 380); ctx.fillRect(1180, 345, 460, 12);
    ctx.fillStyle = 'rgba(255,250,230,0.35)'; ctx.beginPath(); ctx.moveTo(1200, 520); ctx.lineTo(1620, 520); ctx.lineTo(1500, 900); ctx.lineTo(900, 900); ctx.fill();
    ctx.fillStyle = '#e8e8e4'; ctx.fillRect(160, 700, 620, 110); ctx.fillStyle = '#6a7a8a'; ctx.fillRect(160, 690, 620, 24); ctx.fillStyle = '#dcdcd4'; ctx.beginPath(); ctx.ellipse(250, 690, 80, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a9494'; ctx.fillRect(150, 560, 16, 340); ctx.fillRect(770, 640, 16, 260);
    ctx.fillStyle = '#c8a070'; ctx.fillRect(840, 690, 200, 14); ctx.fillRect(860, 704, 12, 196); ctx.fillRect(1008, 704, 12, 196);
  });
}
// Cần câu dựa / cầm (vẽ trước người để thân che gốc), xô nhựa rỗng.
function canCau(k, x, y, x2, y2) { const { ctx } = k; ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke(); ctx.strokeStyle = '#6a5a4a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + (x2 - x) * 0.25, y + (y2 - y) * 0.25); ctx.lineTo(x2, y2); ctx.stroke(); ctx.fillStyle = '#5a4a3a'; ctx.beginPath(); ctx.arc(x + (x2 - x) * 0.18, y + (y2 - y) * 0.18, 12, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(230,230,230,0.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 + 6, y2 + 120); ctx.stroke(); }
function xo(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#2e6aa8'; ctx.beginPath(); ctx.moveTo(-42, -60); ctx.lineTo(42, -60); ctx.lineTo(34, 0); ctx.lineTo(-34, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1e4a7a'; ctx.beginPath(); ctx.ellipse(0, -60, 42, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#d8d8d8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -60, 40, Math.PI, 0); ctx.stroke(); ctx.restore(); }
// Quả cam + dải vỏ.
function cam(k, x, y, s = 1, boc = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = boc > 0.5 ? '#f4dca0' : '#f08a24'; ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.fill();
  if (boc > 0.5) { ctx.strokeStyle = '#e8c878'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, -38); ctx.quadraticCurveTo(Math.cos(i) * 30, 0, 0, 38); ctx.stroke(); } }
  ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#f08a24'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); for (let a = 0; a < boc * 9; a += 0.2) ctx.lineTo(60 + a * 9 + Math.cos(a * 2) * 14, 30 + Math.sin(a * 2) * 14); ctx.stroke(); ctx.restore(); }
// Quán nước đầu ngõ: ghế nhựa, ấm, cần câu dựa tường.
function quanNuoc(k, rod = true) {
  const { ctx } = k;
  ctx.fillStyle = '#c8a040'; ctx.fillRect(700, 600, 520, 18); ctx.fillStyle = 'rgba(200,60,40,0.85)'; ctx.beginPath(); ctx.moveTo(660, 560); ctx.lineTo(1260, 560); ctx.lineTo(1220, 620); ctx.lineTo(700, 620); ctx.fill();
  ctx.fillStyle = '#7a5a3a'; ctx.fillRect(820, 800, 280, 16); ctx.fillRect(840, 816, 14, 70); ctx.fillRect(1066, 816, 14, 70);
  for (const [cx, c] of [[740, '#2e6aa8'], [1180, '#c84030']]) { ctx.fillStyle = c; ctx.fillRect(cx - 34, 830, 68, 12); ctx.fillRect(cx - 30, 842, 8, 46); ctx.fillRect(cx + 22, 842, 8, 46); }
  ctx.fillStyle = '#d8d0c0'; ctx.beginPath(); ctx.ellipse(900, 785, 34, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#f0e8d8'; ctx.fillRect(980, 772, 22, 26); ctx.fillRect(1020, 772, 22, 26);
  if (rod) { canCau(k, 1240, 890, 1330, 420); xo(k, 1290, 890, 0.8); }
}
// Cổng viện dưỡng lão.
function vienDuongLao(k) {
  const { ctx } = k;
  ctx.fillStyle = '#e4dccc'; ctx.fillRect(560, 380, 800, 500); ctx.fillStyle = '#c8bca8'; ctx.fillRect(560, 380, 800, 30);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(90,110,120,0.7)'; ctx.fillRect(610 + i * 190, 450, 120, 120); }
  ctx.fillStyle = '#5a6a5a'; ctx.fillRect(860, 640, 200, 240);
  ctx.fillStyle = '#2e5a8a'; ctx.fillRect(620, 300, 680, 80);
  k.text('VIỆN DƯỠNG LÃO', 960, 340, { size: 46, font: FONT.sans, weight: 800, color: '#f4ecd4' });
}
// Tấm khăn quấn trẻ sơ sinh cũ.
function khan(k, x, y, s, p = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06); ctx.scale(s, s); ctx.globalAlpha = p;
  ctx.fillStyle = '#e8dcc4'; ctx.beginPath(); ctx.moveTo(-260, -180); ctx.lineTo(250, -170); ctx.lineTo(270, 180); ctx.lineTo(-250, 170); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c8b898'; ctx.lineWidth = 3; for (let i = -240; i < 250; i += 30) { ctx.beginPath(); ctx.moveTo(i, -170); ctx.lineTo(i + 6, 170); ctx.stroke(); }
  ctx.strokeStyle = '#b3262a'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; ctx.beginPath(); ctx.ellipse(160 + Math.cos(a) * 18, 100 + Math.sin(a) * 18, 14, 7, a, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = '#e8b040'; ctx.beginPath(); ctx.arc(160, 100, 7, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
// Cận mặt trong phòng viện.
function can(k, P, o = {}) {
  vframe(k, 960, () => { phongVien(k); k.ctx.fillStyle = 'rgba(20,24,30,0.35)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, light: o.light ?? L.day }); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'mist', [], { vig: 0.45 });
}
// Ghế gỗ (vẽ trước người): mặt ghế ở ~0.2·cao trên chân, tựa sau lưng.
function ghe(k, x, yF, h, dir) { const { ctx } = k, sy = yF - h * 0.2, w = h * 0.3; ctx.fillStyle = '#8a5a34'; ctx.fillRect(x - w / 2, sy, w, 16); ctx.fillStyle = '#6a4226'; ctx.fillRect(x - w / 2 + 6, sy + 16, 12, yF - sy - 16); ctx.fillRect(x + w / 2 - 18, sy + 16, 12, yF - sy - 16); const bx = x - dir * w * 0.45; ctx.fillRect(bx - 7, sy - h * 0.3, 14, h * 0.3 + (yF - sy)); ctx.fillStyle = '#8a5a34'; ctx.fillRect(bx - 10, sy - h * 0.3, 20, 40); }
// Cảnh hai người ngồi bóc cam (dùng ở s3, s5).
function ngoi(k, o = {}) {
  V((k) => {
    phongVien(k);
    ghe(k, 760, 1000, 560, 1); ghe(k, 1150, 1000, 600, -1);
    nguoi(k, 760, 1000, 560, { ...BA, sit: true, turn: 0.45, pose: 'hold', face: o.ba ?? 'smile', talk: o.baTalk ?? 0, look: 0.3, light: L.day });
    nguoi(k, 1150, 1000, 600, { ...BO, sit: true, turn: -0.4, pose: 'hold', face: o.bo ?? 'calm', talk: o.boTalk ?? 0, light: L.day });
    cam(k, 1150, 772, 0.55, o.boc ?? 1);
    if (o.toi) nguoi(k, 1560, 1010, 600, { ...TOI, turn: -0.6, face: o.toi, pose: 'cover', light: L.day, alpha: 0.95 });
  })(k);
  grade(k, 'mist', [{ x: 960, y: 700, r: 600 }], { vig: 0.45 });
}

export default {
  meta: {
    title: 'Mười năm bố tôi nói đi câu cá, chưa mang về con cá nào. Hôm ấy tôi đi theo… #shorts',
    description: 'Mười năm, sáng chủ nhật nào bố tôi cũng xách cần đi câu, chưa một lần mang về con cá nào. Chủ nhật vừa rồi, tôi đi theo bố.\n\nTruyện hư cấu.',
    tags: ['chuyện gia đình', 'chuyện cảm động', 'bí mật của bố', 'drama gia đình', 'chuyện éo le', 'shorts', 'chuyện nhà bên'],
    hashtags: ['chuyengiadinh', 'chuyencamdong', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'female-capcut', speed: 1,
    voices: { bo: { omniVoice: 'default' }, ba: { omniVoice: 'nguyet_nga' } },
    lead: 0.15, tail: 0.35, pause: 0.3, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { congNha(k); canCau(k, 1010, 760, 1260, 260); nguoi(k, 960, 1000, 620, { ...BO, turn: 0.2, pose: 'stand', face: 'calm', light: L.day }); xo(k, 870, 830, 0.9); })(k);
    grade(k, 'mist', [], { vig: 0.45 });
    vl(k, '10 NĂM ĐI CÂU', 290, 0, { size: 90 }); vl(k, 'KHÔNG MỘT CON CÁ', 410, 0, { size: 84, color: PAL.amber });
  },
  scenes: [
    { // hook: đi câu 10 năm, không con cá nào, tay thơm mùi cam
      say: '{a}Mười năm nay, sáng chủ nhật nào bố tôi cũng xách cần đi câu. {b}Chưa một lần mang về con cá nào. Chỉ có đôi tay, lúc nào cũng thơm mùi vỏ cam. {c}Chủ nhật vừa rồi, tôi đi theo.',
      sfx: [['click', 'c', 0.3]],
      draw(k) {
        const w = k.t * 26;
        V((k) => { congNha(k); canCau(k, 1010 - w, 760, 1260 - w, 260); nguoi(k, 960 - w, 1000, 620, { ...BO, turn: -0.3, walk: k.t * 2.4, pose: 'stand', face: 'calm', light: L.day }); xo(k, 870 - w, 830 + Math.sin(k.t * 4.8) * 4, 0.9); })(k);
        grade(k, 'mist', [], { vig: 0.45 });
        vl(k, after(k, 'c') ? 'TÔI ĐI THEO' : after(k, 'b') ? 'KHÔNG MỘT CON CÁ' : '10 NĂM ĐI CÂU', 330, 0, { size: 90, color: after(k, 'b') ? PAL.amber : PAL.paper });
      },
    },
    { // bố gửi cần câu ở quán nước, rẽ vào viện dưỡng lão
      say: '{a}Bố không ra hồ. Bố gửi cần câu ở quán nước đầu ngõ, {b}rồi đi bộ vào viện dưỡng lão cuối phố.',
      sfx: [['whoosh', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { pho(k); quanNuoc(k, after(k, 'a', 1.4)); nguoi(k, 1060, 1010, 600, { ...BO, turn: 0.4, pose: after(k, 'a', 1.4) ? 'stand' : 'hold', face: 'calm', light: L.day }); }, 1020)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'BỐ KHÔNG RA HỒ', 330, 'a', { size: 86 }); return; }
        const w = (k.t - k.cue('b')) * 40;
        V((k) => { pho(k); vienDuongLao(k); nguoi(k, 1180 - w, 1010, 560, { ...BO, turn: -0.7, walk: k.t * 2.4, face: 'calm', light: L.day }); }, 960)(k);
        grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'MÀ VÀO ĐÂY', 330, 'b', { size: 86, color: PAL.amber });
      },
    },
    { // bóc cam cho bà cụ, bà gọi bố là anh Hai
      say: ['{a}Bố ngồi bóc cam cho một bà cụ tôi chưa gặp bao giờ.', { v: 'ba', text: '{b}Anh Hai, hôm nay anh đến muộn.' }, { v: 'bo', text: '{c}Ừ, anh mải câu.' }],
      draw(k) {
        ngoi(k, { boc: Math.min(1, k.t / 4), baTalk: after(k, 'b') && !after(k, 'c') ? 0.7 : 0, boTalk: after(k, 'c') ? 0.6 : 0, ba: 'happy' });
        vl(k, after(k, 'b') ? 'BÀ GỌI BỐ LÀ "ANH HAI"' : 'MỘT BÀ CỤ LẠ', 330, 0, { size: 70, color: after(k, 'b') ? PAL.amber : PAL.paper });
      },
    },
    { // bà kể chuyện bỏ con ở cổng chùa → tôi ráp lại
      say: [{ v: 'ba', text: '{a}Anh Hai, em kể anh nghe nhé. Năm em mười chín tuổi, em để con em ở cổng chùa. {b}Không biết giờ nó sống ra sao.' }, '{c}Tôi đứng sững ở cửa. {d}Bố tôi, là đứa trẻ bà nội nhặt được ở cổng chùa.'],
      sfx: [['heartbeat', 'c', 0.35], ['stinger', 'd', 0.35]],
      draw(k) {
        if (!after(k, 'c')) { can(k, BA, { face: after(k, 'b') ? 'sad' : 'calm', turn: 0.25, talk: 0.65, look: 0.3 }); vl(k, '"EM ĐỂ CON Ở CỔNG CHÙA"', 330, 'a', { size: 64 }); return; }
        if (!after(k, 'd')) { can(k, TOI, { face: 'shock', turn: -0.2 }); vl(k, 'TÔI ĐỨNG SỮNG', 330, 'c', { size: 80 }); return; }
        den(k, '#14100c'); khan(k, 540, 860, 1.4, k.at('d', 1)); taiHien(k, 0.8); grade(k, 'warm', [{ x: 540, y: 860, r: 520 }], { vig: 0.5 });
        vl(k, 'BỐ TÔI', 300, 'd', { size: 80 }); vl(k, 'ĐỨA TRẺ Ở CỔNG CHÙA', 410, 'd', { size: 72, color: PAL.amber });
      },
    },
    { // bố trả lời như kể chuyện người quen
      say: [{ v: 'bo', text: '{a}Nó sống tốt lắm. Có vợ, có một đứa con gái. {b}Nó không giận ai đâu.' }, '{c}Bố nói, như kể chuyện một người quen.'],
      draw(k) {
        if (!after(k, 'c')) { can(k, BO, { face: 'smile', turn: -0.25, talk: 0.55, lookY: 0.3 }); vl(k, '"NÓ SỐNG TỐT LẮM"', 330, 'a', { size: 76, color: PAL.amber }); return; }
        ngoi(k, { boc: 1, ba: 'smile', bo: 'smile', toi: 'sad' });
        vl(k, 'NHƯ KỂ CHUYỆN NGƯỜI QUEN', 330, 'c', { size: 60 });
      },
    },
    { // trên đường về: vì sao bố không nhận
      say: '{a}Trên đường về, bố mới kể. Mười năm trước, bố lần ra bà, nhờ tấm khăn quấn bố ngày ấy. {b}Nhưng bà không còn nhớ được gì quá một ngày. {c}Lần duy nhất bố nói "con đây", bà khóc đến tối. {d}Sáng hôm sau, bà lại hỏi anh Hai: con em đâu.',
      sfx: [['heartbeat', 'c', 0.3]],
      draw(k) {
        if (after(k, 'c') && !after(k, 'd')) { can(k, BA, { face: 'cry', turn: 0.15, tears: 1, look2: 'cold' }); taiHien(k, 0.85); vl(k, '"CON ĐÂY"', 330, 'c', { size: 96, color: PAL.amber }); return; }
        if (after(k, 'd')) { can(k, BA, { face: 'calm', turn: 0.3, look: 0.5, talk: 0.4 }); vl(k, 'SÁNG HÔM SAU, BÀ QUÊN', 330, 'd', { size: 64 }); return; }
        const w = k.t * 22;
        V((k) => { pho(k, true); canCau(k, 900 - w, 770, 1100 - w, 300); nguoi(k, 860 - w, 1010, 600, { ...BO, turn: -0.35, walk: k.t * 2.2, face: 'sad', light: L.dusk }); xo(k, 780 - w, 840, 0.85); nguoi(k, 1140 - w, 1010, 580, { ...TOI, turn: -0.5, walk: k.t * 2.2 + 1, face: 'sad', look: 0.6, light: L.dusk }); })(k);
        grade(k, 'dusk', [], { vig: 0.5 });
        vl(k, after(k, 'b') ? 'BÀ KHÔNG NHỚ QUÁ MỘT NGÀY' : 'TRÊN ĐƯỜNG VỀ', 330, 0, { size: after(k, 'b') ? 58 : 80 });
      },
    },
    { // kết: chủ nhật nào bố cũng là anh Hai (vòng về cảnh mở)
      say: '{a}Bố giấu cả nhà, vì sợ bà nội buồn. {b}Nên chủ nhật nào, bố cũng là anh Hai. {c}Và chủ nhật nào, bà cũng được nghe rằng đứa con năm ấy, sống tốt lắm.',
      tail: 0.6,
      draw(k) {
        if (!after(k, 'c')) { const w = k.t * 26; V((k) => { congNha(k); canCau(k, 1010 - w, 760, 1260 - w, 260); nguoi(k, 960 - w, 1000, 620, { ...BO, turn: -0.3, walk: k.t * 2.4, pose: 'stand', face: 'smile', light: L.day }); xo(k, 870 - w, 830, 0.9); })(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, after(k, 'b') ? 'CHỦ NHẬT NÀO CŨNG LÀ ANH HAI' : 'BỐ GIẤU CẢ NHÀ', 330, 0, { size: after(k, 'b') ? 58 : 80, color: after(k, 'b') ? PAL.amber : PAL.paper }); return; }
        ngoi(k, { boc: 1, ba: 'happy', bo: 'smile', boTalk: 0.4 });
        vl(k, '"NÓ SỐNG TỐT LẮM"', 330, 'c', { size: 76, color: PAL.amber });
      },
    },
  ],
};
