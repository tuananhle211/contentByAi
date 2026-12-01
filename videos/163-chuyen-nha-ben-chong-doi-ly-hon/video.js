// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập 163 (23/11/2026): Chồng đòi ly hôn khi tôi mang bầu.
// Công thức + lời đọc: channel/chuyen-nha-ben-kich-ban.md §163 (giữ nguyên chữ; thêm vài mốc phụ {a2}{c2}… chỉ để cắt hình, không đổi lời).
// Giọng: tôi (vợ, người kể) female-capcut · chồng (lá thư) default.
// Sổ dữ kiện: tôi mang bầu tháng 7 · chồng đòi ly hôn "để đến với người khác" · dọn đi trong một đêm, không hỏi về con
// · gài: để lại cả nhà + toàn bộ tiết kiệm, không tranh một đồng (s3) · con đầy tháng, "người khác" = cô y tá khoa ung bướu, anh mất được một tuần
// · thư: không muốn con chào đời ở khoa ung bướu.
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { phongAn, banAn, grade, taiHien, pine } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached, mix, vary } from '/channel/nhan-gian-hd.js';

const TOI = { body: 'woman', skin: '#ecc8aa', eyes: '#3a2620', hair: 'long', hairColor: '#1e1616', layers: [{ type: 'dress', color: '#7a8cb0' }], bottom: { type: 'slacks', color: '#3a3440' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 4.4 };
const TOI_BE = { ...TOI, layers: [{ type: 'blouse', color: '#7a8cb0' }], bottom: { type: 'slacks', color: '#3a3a48' } };
const CHONG = { body: 'man', skin: '#d8b08a', eyes: '#2e2420', hair: 'short', hairColor: '#1e1a1a', layers: [{ type: 'shirt', color: '#e6e2d8' }, { type: 'leather', color: '#3a3430' }], bottom: { type: 'slacks', color: '#2e3038' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 1.7 };
const ME = { body: 'oldW', skin: '#ddb898', eyes: '#2a1e18', hair: 'bun', hairColor: '#8a8680', wrinkles: true, layers: [{ type: 'blouse', color: '#8a4a3e' }], bottom: { type: 'slacks', color: '#24222a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 2.6 };
const YTA = { body: 'woman', skin: '#efcdb2', eyes: '#2a2020', hair: 'clip', hairColor: '#241a16', layers: [{ type: 'blouse', color: '#e4eef2' }], bottom: { type: 'slacks', color: '#d6e4ec' }, shoes: { type: 'sneakers', color: '#f0ece4' }, phase: 5.1 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 80, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.3), outline: '#000', outlineWidth: 12 });
const V = (fn, cx = 960) => (k) => vframe(k, cx, () => fn(k), { s: 1.15, y0: 150 });

// Cổng nhà: tường gạch, cổng sắt xanh. night = đêm, đèn cổng.
function congNha(k, night = false) {
  cached(k, `cong163|${night}|${k.W}`, () => {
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
// Bụng bầu: vẽ SAU nguoi(), r = kết quả nguoi(). Khối bụng cùng màu váy, lồi về phía người quay mặt.
function bung(k, x, y, r, o, color, hand = false) {
  const { ctx } = k, s = r.s, bt = o.bodyTurn ?? (o.turn ?? 0) * 0.6, m = bt < 0 ? -1 : 1;
  const cx = x + (bt * 2.2 + m * 3.2) * s, cy = y - (o.sit ? 33 : 52.5) * s, rx = 6.2 * s, ry = 9 * s;
  ctx.save();
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, m * 0.15, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = mix(vary(color, -0.22), '#3d3152', 0.3); ctx.beginPath(); ctx.ellipse(cx - m * rx * 0.1, cy + ry * 0.55, rx * 1.1, ry * 0.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(cx - m * rx * 0.25, cy - ry * 0.05, rx * 0.95, ry * 0.88, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,220,0.16)'; ctx.beginPath(); ctx.ellipse(cx + m * rx * 0.45, cy - ry * 0.35, rx * 0.25, ry * 0.35, m * 0.3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.strokeStyle = mix(vary(color, -0.6), '#1b1118', 0.35); ctx.lineWidth = 0.3 * s; ctx.beginPath();
  if (m > 0) ctx.ellipse(cx, cy, rx, ry, 0.15, -1.9, 1.75); else ctx.ellipse(cx, cy, rx, ry, -0.15, Math.PI - 1.75, Math.PI + 1.9);
  ctx.stroke();
  ctx.restore();
}
// Vợ bầu đứng.
function voBau(k, x, y, h, o = {}) { const P = { ...TOI, ...o }; const r = nguoi(k, x, y, h, P); bung(k, x, y, r, P, TOI.layers[0].color, o.handBelly); return r; }
// Bé quấn khăn (bế ở tay người): tâm (x, y).
function be(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#e8dcc4'; ctx.beginPath(); ctx.ellipse(0, 0, 62, 34, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#f0cdb0'; ctx.beginPath(); ctx.arc(-40, -12, 20, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#c8b898'; ctx.beginPath(); ctx.arc(-44, -20, 22, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); ctx.restore(); }
// Va li kéo: chân (x, y), cán kéo cao tới tay.
function vali(k, x, y, s = 1, handleTo = null) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#1a1a1e'; ctx.beginPath(); ctx.arc(-38, -8, 9, 0, Math.PI * 2); ctx.arc(38, -8, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3e4a5e'; ctx.beginPath(); ctx.roundRect(-62, -200, 124, 186, 14); ctx.fill();
  ctx.fillStyle = '#2e3848'; for (const dx of [-30, 0, 30]) ctx.fillRect(dx - 3, -192, 6, 170);
  ctx.strokeStyle = '#1a2028'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-62, -200, 124, 186, 14); ctx.stroke();
  ctx.restore();
  if (handleTo) { ctx.save(); ctx.strokeStyle = '#8a8e96'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y - 200 * s); ctx.lineTo(handleTo[0], handleTo[1]); ctx.stroke(); ctx.restore(); }
}
// Ảnh cưới trong khung, p = mức bị xé (0 = nguyên, 1 = hai nửa văng ra).
function anhCuoi(k, x, y, s = 1, p = 0) {
  const { ctx } = k;
  const photo = () => {
    ctx.fillStyle = '#efe6d2'; ctx.fillRect(-230, -300, 460, 600);
    ctx.fillStyle = '#c8d4dc'; ctx.fillRect(-200, -270, 400, 540);
    ctx.save(); ctx.beginPath(); ctx.rect(-200, -270, 400, 540); ctx.clip();
    bust(k, 90, -90, 120, { ...CHONG, layers: [{ type: 'shirt', color: '#f2efe8' }, { type: 'suit', color: '#22242c' }], face: 'smile', turn: -0.2, light: L.day });
    bust(k, -80, -60, 116, { ...TOI, hair: 'bun', layers: [{ type: 'aodai', color: '#f6f2ec' }], face: 'happy', turn: 0.2, light: L.day });
    ctx.restore();
  };
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24;
  const jag = []; for (let i = 0; i <= 12; i++) jag.push([10 + (i % 2 ? 14 : -14) + Math.sin(i * 1.7) * 8, -300 + i * 50]);
  for (const side of [-1, 1]) {
    ctx.save(); ctx.translate(side * p * 90, p * 30); ctx.rotate(side * p * 0.18);
    ctx.beginPath(); if (side < 0) { ctx.moveTo(-240, -310); for (const q of jag) ctx.lineTo(q[0], q[1]); ctx.lineTo(-240, 310); } else { ctx.moveTo(240, -310); for (const q of jag) ctx.lineTo(q[0], q[1]); ctx.lineTo(240, 310); } ctx.closePath();
    ctx.fillStyle = '#efe6d2'; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.clip(); photo();
    ctx.restore();
  }
  ctx.restore();
}
// Mặt bàn nhìn từ trên: sổ hồng + chìa khoá + sổ tiết kiệm.
function giayTo(k, p = 1, save = 1) {
  const { ctx } = k;
  ctx.fillStyle = '#5a3a26'; ctx.fillRect(-50, -50, 2020, 1200); ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 14; i++) ctx.fillRect(-50, 40 + i * 80, 2020, 3);
  ctx.save(); ctx.globalAlpha = p;
  ctx.save(); ctx.translate(820, 560); ctx.rotate(-0.07); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = '#f2c6c4'; ctx.fillRect(-250, -330, 500, 660); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#c0504a'; ctx.lineWidth = 6; ctx.strokeRect(-225, -305, 450, 610); ctx.lineWidth = 2; ctx.strokeRect(-212, -292, 424, 584);
  ctx.fillStyle = '#c8433a'; ctx.beginPath(); ctx.arc(0, -200, 46, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#f2c230'; ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 0.8; ctx.lineTo(Math.cos(a) * 26, -200 + Math.sin(a) * 26); } ctx.fill();
  k.text('GIẤY CHỨNG NHẬN', 0, -100, { size: 40, font: FONT.serif, weight: 800, color: '#a8281e' });
  k.text('QUYỀN SỬ DỤNG ĐẤT', 0, -50, { size: 30, font: FONT.sans, weight: 700, color: '#a8281e' });
  k.text('QUYỀN SỞ HỮU NHÀ Ở', 0, -10, { size: 30, font: FONT.sans, weight: 700, color: '#a8281e' });
  ctx.fillStyle = 'rgba(120,40,40,0.35)'; for (let i = 0; i < 5; i++) ctx.fillRect(-170, 60 + i * 36, 340 - (i % 2) * 60, 6);
  ctx.restore();
  // chìa khoá
  ctx.save(); ctx.translate(1100, 300); ctx.rotate(0.5); ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = '#c9a24a'; ctx.fillRect(30, -8, 130, 16); ctx.fillRect(130, 8, 12, 24); ctx.fillRect(150, 8, 10, 18); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = save; ctx.translate(1180, 700); ctx.rotate(0.12); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = '#2a6a5a'; ctx.fillRect(-150, -210, 300, 420); ctx.shadowColor = 'transparent';
  k.text('SỔ TIẾT KIỆM', 0, -110, { size: 38, font: FONT.sans, weight: 800, color: '#f0e0a0' }); ctx.fillStyle = 'rgba(240,224,160,0.6)'; ctx.fillRect(-100, -40, 200, 4); ctx.fillRect(-100, 20, 200, 4);
  ctx.restore();
}
// Lá thư viết tay (nền tối), p = hiện dần.
function thu(k, x, y, s = 1, p = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); ctx.scale(s, s); ctx.globalAlpha = p;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = '#efe6d0'; ctx.fillRect(-300, -380, 600, 760); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(120,140,170,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 15; i++) { ctx.beginPath(); ctx.moveTo(-260, -270 + i * 44); ctx.lineTo(260, -270 + i * 44); ctx.stroke(); }
  k.text('Em,', -240, -300, { size: 48, font: FONT.serif, weight: 'italic 600', color: '#22305a', align: 'left' });
  ctx.strokeStyle = 'rgba(34,48,90,0.8)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 1; i < 13; i++) { const w = i === 12 ? 220 : 480 - (i % 4) * 40; ctx.beginPath(); for (let xx = -240; xx < -240 + w; xx += 8) ctx.lineTo(xx, -278 + i * 44 + Math.sin(xx * 0.18 + i * 2) * 5); ctx.stroke(); }
  ctx.restore();
}
// Cận mặt.
function can(k, P, bg, o = {}) {
  vframe(k, 960, () => { bg(k); k.ctx.fillStyle = 'rgba(10,8,12,0.4)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 470, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, blush: o.blush, light: o.light ?? L.lamp }); if (o.after) o.after(k); }, { s: 1.15, y0: 150 });
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
// Người đứng ngược sáng ở cổng (bóng đen).
function bong(k, x, y, h, P) { const { ctx } = k; ctx.save(); ctx.filter = 'brightness(0.12)'; nguoi(k, x, y, h, P); ctx.restore(); }

// Chồng kéo va li ra cổng đêm (s2a, s6a). back = ngoái lại nhìn nhà.
function roiDi(k, back = false) {
  const w = back ? 0 : k.t * 28;
  V((k) => {
    congNha(k, true);
    const x = 1060 - w, P = { ...CHONG, turn: back ? 0.55 : -0.6, walk: back ? undefined : k.t * 2.2, pose: { l: 'down', r: 'down' }, face: back ? 'sad' : 'blank', light: L.night };
    vali(k, x - 150, 1010, 0.95, [x - 75, 1010 - 290]);
    nguoi(k, x, 1010, 620, P);
  }, 900)(k);
  grade(k, 'night', [{ x: 760, y: 600, r: 560 }], { vig: 0.5 });
}

export default {
  meta: {
    title: 'Chồng đòi ly hôn khi tôi mang bầu tháng thứ bảy #shorts',
    description: 'Tôi mang bầu tháng thứ bảy, chồng tôi đòi ly hôn để đến với người khác. Anh dọn đi trong một đêm, để lại cho tôi cả căn nhà. Ngày con đầy tháng, cô gái ấy đến tìm tôi.\n\nTruyện hư cấu.',
    tags: ['chồng đòi ly hôn', 'mang bầu bị bỏ', 'chuyện vợ chồng', 'chuyện gia đình', 'chuyện cảm động', 'drama gia đình', 'chuyện éo le', 'shorts', 'chuyện nhà bên'],
    hashtags: ['chuyenvochong', 'chuyengiadinh', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    voices: { chong: { omniVoice: 'default' } },
    lead: 0.1, tail: 0.3, pause: 0.25, transition: 'cut', camera: 0.04,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { congNha(k, true); vali(k, 1210, 1010, 0.95, [1285, 720]); nguoi(k, 1360, 1010, 620, { ...CHONG, turn: -0.6, pose: 'stand', face: 'blank', light: L.night }); voBau(k, 780, 1000, 600, { turn: 0.5, face: 'cry', tears: 1, light: L.night, handBelly: true }); }, 1060)(k);
    grade(k, 'night', [{ x: 760, y: 600, r: 560 }], { vig: 0.45 });
    vl(k, 'MANG BẦU THÁNG 7', 290, 0, { size: 96 }); vl(k, 'CHỒNG ĐÒI LY HÔN', 410, 0, { size: 96, color: PAL.amber });
  },
  scenes: [
    { // hook nghịch lý: bị bỏ lúc bầu 7 tháng → "người khác ấy là ai"
      say: '{a}Tôi mang bầu tháng thứ bảy, {a2}chồng tôi đòi ly hôn để đến với người khác. {b}Ngày con đầy tháng, tôi mới biết người khác ấy là ai.',
      sfx: [['stinger', 'a2', 0.3], ['heartbeat', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'a2')) { V((k) => { phongAn(k, {}); voBau(k, 960, 1040, 620, { turn: 0.35, pose: 'stand', face: 'smile', light: L.lamp, handBelly: true }); })(k); grade(k, 'warm', [{ x: 960, y: 260, r: 400 }], { vig: 0.5 }); vl(k, 'MANG BẦU THÁNG 7', 330, 'a', { size: 88 }); return; }
        if (!after(k, 'b')) { V((k) => { phongAn(k, { dark: true }); nguoi(k, 1180, 1040, 640, { ...CHONG, turn: 0.5, bodyTurn: 0.7, pose: 'pocket', face: 'blank', light: L.lamp }); voBau(k, 740, 1040, 610, { turn: 0.45, pose: 'stand', face: 'shock', light: L.lamp, handBelly: true }); })(k); grade(k, 'warm', [], { vig: 0.55 }); vl(k, 'CHỒNG ĐÒI LY HÔN', 330, 'a2', { size: 86, color: PAL.amber }); return; }
        V((k) => { congNha(k); bong(k, 1110, 1000, 600, { ...YTA, turn: -0.3, pose: 'stand', face: 'calm' }); nguoi(k, 760, 1000, 600, { ...TOI_BE, turn: 0.45, pose: 'hold', face: 'think', light: L.day }); be(k, 772, 650, 0.85); }, 930)(k);
        grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'NGƯỜI ẤY LÀ AI?', 330, 'b', { size: 86, color: PAL.amber });
      },
    },
    { // dựng "ác": dọn đi trong đêm, không hỏi về con, mẹ chửi, xé ảnh cưới
      say: '{a}Anh dọn đi trong một đêm. {b}Anh không hỏi lấy một câu về con. {c}Mẹ tôi chửi anh là đồ bạc tình. {c2}Tôi xé hết ảnh cưới.',
      sfx: [['whoosh', 'a', 0.25], ['snap', 'c', 0.3], ['scratch', 'c2', 0.35]],
      draw(k) {
        if (!after(k, 'b')) { roiDi(k); vl(k, 'DỌN ĐI TRONG ĐÊM', 330, 'a', { size: 86 }); return; }
        if (!after(k, 'c')) { can(k, CHONG, (k) => congNha(k, true), { face: 'blank', turn: -0.45, look: -0.6, light: L.night, look2: 'night' }); vl(k, 'KHÔNG HỎI VỀ CON', 330, 'b', { size: 84 }); return; }
        if (!after(k, 'c2')) { V((k) => { congNha(k, true); nguoi(k, 1120, 1000, 590, { ...ME, turn: 0.45, pose: 'point', face: 'angry', talk: 0.7, light: L.night }); voBau(k, 780, 1000, 600, { turn: 0.4, pose: 'stand', face: 'cry', tears: 0.8, light: L.night, handBelly: true }); }, 960)(k); grade(k, 'night', [{ x: 760, y: 600, r: 560 }], { vig: 0.5 }); vl(k, '"ĐỒ BẠC TÌNH"', 330, 'c', { size: 92, color: PAL.amber }); return; }
        den(k, '#1a120c'); V((k) => { den(k, '#24180f'); anhCuoi(k, 960, 600, 1.0, k.at('c2', 0.5)); })(k); grade(k, 'warm', [{ x: 960, y: 900, r: 600 }], { vig: 0.5 });
        vl(k, 'XÉ HẾT ẢNH CƯỚI', 330, 'c2', { size: 86 });
      },
    },
    { // gài: để lại cả nhà + tiết kiệm, không tranh một đồng
      say: '{a}Chỉ có một điều lạ: {a2}anh để lại cho tôi cả căn nhà và toàn bộ tiền tiết kiệm. {a3}Không tranh một đồng.',
      sfx: [['click', 'a2', 0.3], ['sparkle', 'a3', 0.25]],
      draw(k) {
        if (!after(k, 'a2')) { V((k) => { phongAn(k, {}); voBau(k, 960, 1040, 620, { turn: 0.15, pose: 'stand', face: 'think', lookY: 0.6, light: L.lamp, handBelly: true }); banAn(k, { food: false, items: (k, y) => { const { ctx } = k; ctx.fillStyle = '#f2c6c4'; ctx.save(); ctx.translate(820, y + 70); ctx.rotate(-0.06); ctx.fillRect(-90, -30, 180, 60); ctx.restore(); ctx.fillStyle = '#2a6a5a'; ctx.save(); ctx.translate(1080, y + 80); ctx.rotate(0.1); ctx.fillRect(-60, -24, 120, 48); ctx.restore(); } }); })(k); grade(k, 'warm', [{ x: 960, y: 260, r: 400 }], { vig: 0.5 }); vl(k, 'MỘT ĐIỀU LẠ', 330, 'a', { size: 92 }); return; }
        if (!after(k, 'a3')) { V((k) => giayTo(k, k.at('a2', 0.4), k.at(k.cue('a2', 1.8), 0.4)))(k); grade(k, 'warm', [{ x: 900, y: 600, r: 600 }], { vig: 0.5 }); vl(k, 'ĐỂ LẠI CẢ CĂN NHÀ', 330, 'a2', { size: 84 }); return; }
        V((k) => giayTo(k, 1, 1))(k); grade(k, 'warm', [{ x: 1100, y: 700, r: 600 }], { vig: 0.5 });
        vl(k, 'KHÔNG TRANH MỘT ĐỒNG', 330, 'a3', { size: 66, color: PAL.amber });
      },
    },
    { // biến cố: cô gái ấy là y tá khoa ung bướu, anh mất được một tuần
      say: '{a}Con đầy tháng, cô gái ấy đến tìm tôi. {b}Cô là y tá khoa ung bướu. {b2}Anh mất được một tuần.',
      sfx: [['click', 'a', 0.25], ['stinger', 'b2', 0.35]],
      draw(k) {
        if (!after(k, 'b')) { V((k) => { congNha(k); nguoi(k, 1130, 1000, 600, { ...YTA, turn: -0.4, pose: 'hold', hold: 'letter', face: 'sad', light: L.day }); nguoi(k, 760, 1000, 600, { ...TOI_BE, turn: 0.45, pose: 'hold', face: 'think', light: L.day }); be(k, 772, 650, 0.85); }, 940)(k); grade(k, 'mist', [], { vig: 0.45 }); vl(k, 'CÔ GÁI ẤY', 330, 'a', { size: 96 }); return; }
        if (!after(k, 'b2')) { can(k, YTA, (k) => congNha(k), { face: 'sad', turn: -0.2, lookY: 0.3, light: L.day, look2: 'mist' }); vl(k, 'Y TÁ KHOA UNG BƯỚU', 330, 'b', { size: 80 }); return; }
        can(k, TOI_BE, (k) => congNha(k), { face: 'shock', tears: 0.7, turn: 0.2, light: L.day, look2: 'cold' });
        vl(k, 'ANH ĐÃ MẤT', 330, 'b2', { size: 100, color: PAL.amber });
      },
    },
    { // lời chồng (lá thư): lý do ngược đời
      say: [{ v: 'chong', text: '{a}Em giận anh, em sẽ sống tiếp mà nuôi con.' }, { v: 'chong', text: '{b}Em thương anh, em sẽ ngồi cạnh giường bệnh của anh.' }, { v: 'chong', text: '{b2}Suốt những tháng cuối thai kỳ.' }, { v: 'chong', text: '{c}Anh không muốn con mình chào đời ở khoa ung bướu.' }],
      sfx: [['sparkle', 'a', 0.2], ['heartbeat', 'c', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { den(k, '#1a120c'); V((k) => { den(k, '#22170e'); thu(k, 960, 640, 1.05, k.at('a', 0.5)); })(k); grade(k, 'warm', [{ x: 960, y: 800, r: 600 }], { vig: 0.5 }); vl(k, '"EM SẼ SỐNG TIẾP"', 330, 'a', { size: 88 }); return; }
        if (!after(k, 'b2')) { can(k, CHONG, (k) => phongAn(k, { dark: true }), { face: 'sad', turn: 0.2, talk: 0.55, lookY: 0.4 }); taiHien(k, 0.6); vl(k, '"EM THƯƠNG ANH"', 330, 'b', { size: 92 }); return; }
        if (!after(k, 'c')) { V((k) => { phongAn(k, { dark: true }); voBau(k, 960, 1040, 620, { turn: -0.3, pose: 'stand', face: 'sad', lookY: 0.6, light: L.lamp }); })(k); grade(k, 'warm', [], { vig: 0.55 }); taiHien(k, 0.6); vl(k, '"THÁNG CUỐI THAI KỲ"', 330, 'b2', { size: 80 }); return; }
        roiDi(k, true); taiHien(k, 0.6);
        vl(k, '"KHÔNG CHÀO ĐỜI Ở ĐÓ"', 330, 'c', { size: 76, color: PAL.amber });
      },
    },
    { // chốt hy sinh
      say: '{a}Anh chọn làm người chồng tệ nhất đời tôi, {b}để mẹ con tôi không phải ngồi bên giường bệnh của anh.',
      tail: 0.8,
      draw(k) {
        if (!after(k, 'b')) { const w = k.t * 26; V((k) => { congNha(k, true); const x = 1000 - w; vali(k, x - 150, 1010, 0.95, [x - 75, 720]); nguoi(k, x, 1010, 620, { ...CHONG, turn: -0.6, walk: k.t * 2.2, pose: 'stand', face: 'sad', light: L.night }); }, 880)(k); grade(k, 'night', [{ x: 760, y: 600, r: 560 }], { vig: 0.5 }); vl(k, 'NGƯỜI CHỒNG TỆ NHẤT', 330, 0, { size: 76 }); return; }
        V((k) => { phongAn(k, {}); nguoi(k, 960, 1040, 620, { ...TOI_BE, turn: -0.3, pose: 'hold', face: 'sad', tears: 0.6, lookY: 0.5, light: L.lamp }); be(k, 972, 676, 0.88); })(k);
        grade(k, 'warm', [{ x: 960, y: 260, r: 420 }], { vig: 0.5 });
        vl(k, 'VÌ MẸ CON TÔI', 330, 'b', { size: 96, color: PAL.amber });
      },
    },
  ],
};
