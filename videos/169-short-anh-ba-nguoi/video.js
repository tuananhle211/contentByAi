// Nhân Gian Chưa Kể · Short 1 của tập 168 (Ảnh Ba Người): niềm tin "chụp ảnh ba người, ai đứng giữa người ấy chết trước"
// → mẹ kiêng cả đời → dưới đáy hòm có tấm ảnh ba cô gái, mẹ đứng giữa, mẹ vẫn sống → hai cô hai bên mặt nhoè như bị nước ngấm
// → sau lưng "Chỉ còn mình em" → nhà ba người chưa từng có ảnh chung (ảnh cưới, ảnh khai giảng đều bốn người) → mẹ bảo
// "Không quen" → đêm ấy mẹ úp hai bàn tay lên hai khuôn mặt nhoè, ngồi đến sáng → câu cuối vòng về câu đầu.
// KHÔNG lộ đò lật, KHÔNG lộ bà Nhàn, KHÔNG lộ ai cứu ai. Dữ kiện chỉ lấy từ lời tập dài + Sổ dữ kiện (kich-ban.md của 168).
// Khung đầu tiên là chính tấm ảnh hai mặt nhoè. 10 giây đầu không tên người, không địa danh. Không cảnh cuối: meta.related.
import { AMBER, COLD, PAPER, shade, vframe, vline as vline0 } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { buong } from '/channel/nhan-gian-ke.js';
import { ME, ME_CA, BO, TOI, ch, after, anhBa, anhSau, hom } from '/videos/168-anh-ba-nguoi-day-hom/chung.js';

const TAU = Math.PI * 2, LINE = '#2c1f17';
const clamp = (v) => Math.max(0, Math.min(1, v));
const eo = (p) => 1 - Math.pow(1 - clamp(p), 3);
// vline tự thu cỡ chữ cho vừa MỘT dòng (≤ 960px), khỏi xuống dòng chồng lên dòng dưới.
function vline(k, text, y, cue = 0, o = {}) {
  let size = o.size ?? 84; const w = k.text(text, 0, -9999, { size, font: 'title', p: 0 }).w;
  if (w > 960) size = Math.floor(size * 960 / w);
  vline0(k, text, y, cue, { ...o, size });
}
// Máy quay: đặt điểm thế giới (tx, ty) vào (960, 640) — giữa vùng hình, dưới hai dòng chữ, trên phụ đề — phóng s lần.
const cam = (k, tx, ty, s, fn) => k.group({ x: 960, y: 640, s }, () => k.group({ x: -tx, y: -ty }, fn));
// Đẩy máy quay chậm (chống đứng hình): s đi từ s0 tới s1 trong dur giây kể từ t0.
const camT = (k, tx, ty, s0, s1, t0, dur, fn) => cam(k, tx, ty, s0 + (s1 - s0) * clamp((k.t - t0) / dur), fn);

// ---------- đồ vật & phông riêng của Short ----------
const ANH = { x: 960, y: 640, s: 1.5 };                        // tấm ảnh trên đáy hòm
const FACE = { l: ANH.x - 158 * ANH.s, r: ANH.x + 158 * ANH.s, y: ANH.y - 40 * ANH.s, mid: ANH.y - 26 * ANH.s };

// Đáy hòm gỗ: ván, áo cưới ngả vàng gấp ở mép trên, phong bì giấy dầu buộc dây chun.
function dayHom(k, o = {}) {
  const { ctx } = k;
  for (let i = 0; i < 10; i++) { ctx.fillStyle = i % 2 ? '#3c2614' : '#452b17'; ctx.fillRect(-300, -210 + i * 150, 2520, 150); }
  ctx.strokeStyle = 'rgba(14,8,4,0.75)'; ctx.lineWidth = 5; for (let i = 0; i < 10; i++) { const y = -210 + i * 150; ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(2220, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(120,80,44,0.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 28; i++) { const y = k.rand(i + 400) * 1200 - 60, x0 = k.rand(i + 430) * 1900 - 300; ctx.beginPath(); ctx.moveTo(x0, y); ctx.bezierCurveTo(x0 + 200, y + 8, x0 + 420, y - 10, x0 + 700, y + 4); ctx.stroke(); }
  // áo cưới ngả vàng
  ctx.fillStyle = '#cdbb8e'; ctx.strokeStyle = LINE; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-300, 200); ctx.quadraticCurveTo(300, 140, 700, 250); ctx.quadraticCurveTo(1100, 330, 1500, 230); ctx.quadraticCurveTo(1900, 150, 2220, 220); ctx.lineTo(2220, -300); ctx.lineTo(-300, -300); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(140,110,60,0.6)'; for (const x of [200, 560, 980, 1380, 1760]) { ctx.beginPath(); ctx.moveTo(x, -100); ctx.quadraticCurveTo(x + 40, 90, x + 10, 220); ctx.stroke(); }
  // phong bì giấy dầu (lệch sau tấm ảnh)
  if (o.env !== false) {
    ctx.save(); ctx.translate(1060, 700); ctx.rotate(0.09);
    ctx.fillStyle = '#9a7a44'; ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.rect(-380, -270, 760, 540); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,230,170,0.12)'; ctx.fillRect(-360, -250, 300, 500);
    ctx.strokeStyle = 'rgba(60,40,20,0.55)'; ctx.beginPath(); ctx.moveTo(-380, -270); ctx.lineTo(0, 30); ctx.lineTo(380, -270); ctx.stroke();
    ctx.strokeStyle = '#7a4a3a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(250, -272); ctx.lineTo(268, 272); ctx.stroke();
    ctx.restore();
  }
}
// Lớp nhoè đè thêm lên hai mặt hai bên của anhBa (cùng x, y, s, rot): che hẳn nét mặt, vệt nước chảy xuống.
function nhoe(k, x, y, s, rot = -0.03) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const fx of [-158, 158]) {
    const rg = ctx.createRadialGradient(fx, -30, 6, fx, -30, 84);
    rg.addColorStop(0, 'rgba(92,80,62,0.96)'); rg.addColorStop(0.62, 'rgba(112,98,76,0.9)'); rg.addColorStop(1, 'rgba(132,118,94,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(fx, -30, 84, 96, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(92,80,62,0.5)'; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const dx = fx - 34 + i * 34 + (k.rand(i + fx + 900) - 0.5) * 12; ctx.lineWidth = 7 + (i % 2) * 6; ctx.beginPath(); ctx.moveTo(dx, 30); ctx.quadraticCurveTo(dx + 5, 80, dx - 3, 120 + k.rand(i + fx + 907) * 50); ctx.stroke(); }
  }
  ctx.restore();
}
// Tấm ảnh ba cô gái, hai mặt hai bên nhoè hẳn.
const anhNhoe = (k, x, y, s, rot = -0.035) => { anhBa(k, x, y, s, { stain: 1, age: 0.8, rot }); nhoe(k, x, y, s, rot); };
// Tấm ảnh nằm trên đáy hòm (khung đầu tiên + khung cuối, vòng lặp).
const anhDayHom = (k, o = {}) => { dayHom(k); anhNhoe(k, ANH.x, ANH.y, ANH.s, o.rot ?? -0.035); };
// Bàn tay gần (nhìn nghiêng) của doll ở tư thế arm = [[khuỷu], [tay]] (đơn vị doll) — info.hand của doll luôn là tay buông.
const KB = { man: [50, 21], woman: [49, 20.5], kid: [40, 22] };
function tayNghieng(x, y, h, kind, arm, flip) {
  const [body, R] = KB[kind], s = h / (body + R * 2 * 0.95 + 2), dir = flip ? -1 : 1;
  return [x + dir * (1 + arm[1][0]) * s, y + (-body + 6 + arm[1][1]) * s];
}
const lightAnh = (k, a = 0.4, x = 960, y = 560, r = 780) => shade(k, a, [{ x, y, r, warm: 1 }], { vig: 0 });

// Bóng đèn tròn treo dây (nhà thị trấn năm 2005).
function bong(k, x, y, on = 1) {
  const { ctx } = k;
  ctx.strokeStyle = '#1e1610'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, y - 20); ctx.stroke();
  ctx.fillStyle = '#3a3030'; ctx.fillRect(x - 9, y - 24, 18, 16);
  const g = ctx.createRadialGradient(x, y + 8, 2, x, y + 8, 110); g.addColorStop(0, `rgba(255,236,180,${0.6 * on})`); g.addColorStop(1, 'rgba(255,236,180,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y + 8, 110, 0, TAU); ctx.fill();
  ctx.fillStyle = on ? '#fff2c8' : '#d8d0c0'; ctx.strokeStyle = LINE; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y + 8, 17, 0, TAU); ctx.fill(); ctx.stroke();
}
// Cửa sổ song trên tường buồng; dawn 0..1 trời hửng.
function soCua(k, x, y, w, h, dawn = 0) {
  const { ctx } = k, c = (a, b) => Math.round(a + (b - a) * dawn);
  ctx.fillStyle = '#4a3222'; ctx.fillRect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28);
  ctx.fillStyle = `rgb(${c(16, 150)},${c(22, 172)},${c(36, 196)})`; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.strokeRect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28);
  ctx.fillStyle = '#3a2a1c'; for (let i = 1; i < 5; i++) ctx.fillRect(x - w / 2 + (w / 5) * i - 6, y - h / 2, 12, h);
}
// Ổ khoá treo ở khoá hòm. (x, y) = móc.
function oKhoa(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#6a6a64'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 8, 14, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#8a8a80'; ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-22, 8, 44, 38, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2a2420'; ctx.beginPath(); ctx.arc(0, 24, 4, 0, TAU); ctx.fill(); ctx.fillRect(-2, 24, 4, 10);
  ctx.restore();
}
// Khung ảnh treo tường (ảnh màu đã phai): tâm (x, y), cỡ w×h; people = [[preset, dx·w, cao·h, thêm], …].
function khung(k, x, y, w, h, people, o = {}) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.strokeStyle = '#3a2a1e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-w * 0.32, -h / 2 - 16); ctx.lineTo(0, -h / 2 - 46); ctx.lineTo(w * 0.32, -h / 2 - 16); ctx.stroke();
  ctx.fillStyle = '#2a2018'; ctx.beginPath(); ctx.arc(0, -h / 2 - 46, 5, 0, TAU); ctx.fill();
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 8; ctx.fillStyle = o.frame ?? '#5a3e28'; ctx.fillRect(-w / 2 - 16, -h / 2 - 16, w + 32, h + 32); ctx.restore();
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.strokeRect(-w / 2 - 16, -h / 2 - 16, w + 32, h + 32);
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip();
  ctx.filter = 'saturate(0.55) sepia(0.3)';
  const bg = ctx.createLinearGradient(0, -h / 2, 0, h / 2); bg.addColorStop(0, o.bg ?? '#a8b4b8'); bg.addColorStop(1, o.bg2 ?? '#d8d0c0'); ctx.fillStyle = bg; ctx.fillRect(-w / 2, -h / 2, w, h);
  if (o.back) o.back(w, h);
  for (const [p, dx, hh, extra] of people) ch(k, dx * w, h / 2 + h * 0.16, hh * h, { ...p, view: 'front', face: 'happy', shadow: false, vw: 0, ...(extra || {}) });
  ctx.filter = 'none';
  ctx.restore();
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}
// Người trong các ảnh cũ trên tường.
const CO_DAU = { ...ME, top: '#efe9dc', topStyle: 'canh', hair: 'bun' };
const CHU_RE = { ...BO, top: '#2e3440', topStyle: 'shirt' };
const PHU_DAU = { kind: 'woman', skin: '#e8c4a0', hair: 'long', hairColor: '#1e1610', top: '#d8a8b4', topStyle: 'canh', pants: '#2a2a30', shoes: '#4a3a2a' };
const PHU_RE = { kind: 'man', skin: '#d0a07a', hair: 'short', hairColor: '#1e1610', top: '#e8e4d8', topStyle: 'shirt', pants: '#2a2a30', shoes: '#3a2e24' };
const CO_GIAO = { kind: 'woman', skin: '#e8c4a0', hair: 'long', hairColor: '#1e1610', top: '#b05a6e', topStyle: 'canh', pants: '#efe9dc', shoes: '#4a3a2a' };
const BE = { ...TOI, top: '#f2f0ea' };                                   // tôi năm lớp một
const BAN = { kind: 'kid', skin: '#e8c09c', hair: 'short', hairColor: '#1e1610', top: '#f2f0ea', topStyle: 'shirt', pants: '#2a3a5a', shoes: '#4a3a2a' };
// Tường nhà: ảnh cưới + ảnh khai giảng (hàng trên, đều bốn người), ba ảnh hai người (hàng dưới). Sàn gạch hoa.
const WALL = { two: [690, 960, 1230], twoY: 640, cuoi: { x: 750, y: 380 }, kg: { x: 1170, y: 380 } };
function tuong(k) {
  const { ctx } = k;
  ctx.fillStyle = '#c6b898'; ctx.fillRect(-300, -300, 2520, 1680);
  ctx.save(); ctx.globalAlpha = 0.1; ctx.fillStyle = '#5a4a2a'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.ellipse(k.rand(i + 510) * 1920, k.rand(i + 511) * 900, 150, 70, 0, 0, TAU); ctx.fill(); } ctx.restore();
  ctx.fillStyle = '#7a5a40'; ctx.fillRect(-300, 900, 2520, 26);
  ctx.fillStyle = '#a89878'; ctx.fillRect(-300, 926, 2520, 600);
  ctx.strokeStyle = 'rgba(80,64,44,0.5)'; ctx.lineWidth = 2;
  for (let x = -300; x < 2300; x += 90) { ctx.beginPath(); ctx.moveTo(x, 926); ctx.lineTo(x + (x - 960) * 0.4, 1200); ctx.stroke(); }
  for (const y of [962, 1010, 1075]) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(2220, y); ctx.stroke(); }
  const pairs = [[BO, ME], [ME, BE], [BO, BE]];
  WALL.two.forEach((x, i) => khung(k, x, WALL.twoY, 220, 260, [[pairs[i][0], -0.22, pairs[i][0].kind === 'kid' ? 0.7 : 0.86], [pairs[i][1], 0.22, pairs[i][1].kind === 'kid' ? 0.7 : 0.84]], { rot: [-0.02, 0.015, -0.01][i] }));
  khung(k, WALL.cuoi.x, WALL.cuoi.y, 330, 220, [[PHU_RE, -0.36, 0.95], [CHU_RE, -0.12, 0.98], [CO_DAU, 0.12, 0.94], [PHU_DAU, 0.36, 0.92]], { bg: '#c8c0c8', bg2: '#e8e0d8', rot: 0.01 });
  khung(k, WALL.kg.x, WALL.kg.y, 330, 220, [[CO_GIAO, -0.36, 0.95], [BE, -0.12, 0.7], [BAN, 0.12, 0.7], [ME, 0.36, 0.92]], { bg: '#b8c8b0', bg2: '#d8dcc8', rot: -0.012 });
}
// Hai bàn tay mẹ trượt từ dưới lên, úp đúng hai khuôn mặt nhoè của tấm ảnh (ảnh tại x, y, cỡ s, rot 0).
// Bàn tay úp nhìn từ trên: lòng bàn tay, bốn ngón chụm hướng lên, ngón cái phía giữa ảnh.
function haiTay(k, x, y, s, p) {
  const { ctx } = k, off = (1 - eo(p)) * 640;
  for (const sg of [-1, 1]) {
    ctx.save(); ctx.translate(x + sg * 158 * s, y + (-22 + off) * s); ctx.scale(s, s); ctx.rotate(-sg * 0.2);
    ctx.fillStyle = ME.top; ctx.strokeStyle = LINE; ctx.lineWidth = 4; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-50, 70); ctx.lineTo(50, 70); ctx.lineTo(66 + sg * 60, 660); ctx.lineTo(-66 + sg * 60, 660); ctx.closePath(); ctx.fill(); ctx.stroke();
    // bóng bàn tay đổ xuống mặt ảnh (tay úp sát giấy)
    ctx.save(); ctx.fillStyle = 'rgba(30,22,14,0.35)'; ctx.beginPath(); ctx.ellipse(6, -10, 74, 100, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = ME.skin;
    for (let i = 0; i < 4; i++) { const fx = -39 + i * 26, top = -108 + Math.abs(i - 1.4) * 11; ctx.beginPath(); ctx.roundRect(fx - 14, top, 28, 96, 14); ctx.fill(); ctx.stroke(); }
    ctx.beginPath(); ctx.roundRect(-54, -36, 108, 118, [24, 24, 34, 34]); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(-sg * 48, 34); ctx.rotate(-sg * 0.38); ctx.beginPath(); ctx.roundRect(-13, -50, 26, 62, 13); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = 'rgba(44,31,23,0.35)'; ctx.lineWidth = 2.5; for (let i = 0; i < 3; i++) { const fx = -26 + i * 26; ctx.beginPath(); ctx.moveTo(fx - 5, -22); ctx.quadraticCurveTo(fx, -26, fx + 5, -22); ctx.stroke(); }
    ctx.restore();
  }
}
// Lòng mẹ (quần sẫm, mép chăn) làm nền cận tấm ảnh lúc đêm.
function longMe(k) {
  const { ctx } = k;
  ctx.fillStyle = '#26262c'; ctx.fillRect(-300, -300, 2520, 1680);
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 8; for (const [x1, x2] of [[520, 600], [1400, 1330], [960, 940]]) { ctx.beginPath(); ctx.moveTo(x1, 200); ctx.quadraticCurveTo((x1 + x2) / 2 + 40, 620, x2, 1100); ctx.stroke(); }
  ctx.fillStyle = '#8a5a5a'; ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-300, 140); ctx.quadraticCurveTo(960, 230, 2220, 150); ctx.lineTo(2220, -300); ctx.lineTo(-300, -300); ctx.closePath(); ctx.fill(); ctx.stroke();
}
// Buồng mẹ ban đêm (giường, cửa sổ, đèn treo). fn vẽ người.
const BG = { lamp: { x: 1060, y: 330 }, win: { x: 1300, y: 420 } };
function buongMe(k, o = {}, fn) {
  buong(k, { now: true, net: 0 }, () => { soCua(k, BG.win.x, BG.win.y, 200, 190, o.dawn ?? 0); if (fn) fn(); });
  bong(k, BG.lamp.x, BG.lamp.y, 1);
}

// ---------- ảnh bìa dọc: tấm ảnh hai mặt nhoè trên đáy hòm, phủ kín 1080×1920 ----------
function thumb(k) {
  vframe(k, 960, () => {
    cam(k, 960, 680, 0.7, () => anhDayHom(k));
    lightAnh(k, 0.5, 960, 640, 560);
  }, { s: 1.78, y0: 0 });
  vline(k, 'MẸ ĐỨNG GIỮA,', 262, -1, { size: 108 });
  vline(k, 'HAI NGƯỜI KIA ĐÂU?', 390, -1, { size: 108, color: AMBER });
}
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Mẹ tôi kiêng chụp ảnh ba người cả đời. Dưới đáy hòm của mẹ lại có một tấm… #shorts',
    description: 'Các cụ kiêng chụp ảnh ba người, vì ai đứng giữa, người ấy chết trước. Mẹ tôi kiêng cả đời. Vậy mà dưới đáy hòm của mẹ có một tấm ảnh ba cô gái: mẹ đứng giữa, còn hai cô hai bên mặt nhoè hết, như bị nước ngấm. Sau lưng ảnh chỉ có bốn chữ: chỉ còn mình em.\n\nBản đầy đủ: Ảnh Ba Người | Tấm Ảnh Mẹ Tôi Giấu Dưới Đáy Hòm, trên kênh Nhân Gian Chưa Kể. Truyện hư cấu dựa trên điều kiêng chụp ảnh ba người trong dân gian Việt.',
    links: [['▶ Bản đầy đủ: Ảnh Ba Người', '168-anh-ba-nguoi-day-hom']],
    tags: ['chụp ảnh ba người', 'kiêng chụp ảnh 3 người', 'chụp ảnh 3 người có sao không', 'người đứng giữa', 'bí mật của mẹ', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'anhbanguoi'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    lead: 0.15, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#05060a', privacy: 'private',
    related: '168-anh-ba-nguoi-day-hom',
  },
  thumbnail: thumb,
  scenes: [
    {
      // 0–11 giây: niềm tin quen thuộc → mẹ kiêng cả đời → vậy mà dưới đáy hòm có ảnh ba cô gái → mẹ đứng giữa, mẹ vẫn sống.
      // Khung đầu = tấm ảnh hai mặt nhoè, chữ hiện sẵn. Không tên, không địa danh.
      say: '{a}Các cụ kiêng chụp ảnh ba người: ai đứng giữa, người ấy chết trước. {b}Mẹ tôi kiêng cả đời. {c}Vậy mà dưới đáy hòm của mẹ, {e}có một tấm ảnh ba cô gái. {d}Mẹ đứng giữa. {v}Mẹ vẫn sống.',
      sfx: [['wind', 0, 0.25], ['creak', ['c', 0.2], 0.35], ['stinger', 'd', 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) {
          vframe(k, 960, () => { camT(k, 960, 640, 1, 1.07, 0, 4.5, () => anhDayHom(k)); lightAnh(k); });
          vline(k, 'AI ĐỨNG GIỮA', 262, -1, { size: 104 });
          vline(k, 'NGƯỜI ẤY CHẾT TRƯỚC', 384, -1, { size: 100, color: AMBER });
          return;
        }
        if (k.t < k.cue('c')) {
          // mẹ, cận mặt
          vframe(k, 960, () => {
            k.ctx.fillStyle = '#4a3e30'; k.ctx.fillRect(-300, -300, 2520, 1680);
            camT(k, 960, 470, 2.0, 2.12, k.cue('b'), 2, () => ch(k, 960, 900, 560, { ...ME, view: 'front', face: 'calm', arms: 'chest' }));
            shade(k, 0.5, [{ x: 900, y: 520, r: 760, warm: 1 }], { vig: 0 });
          });
          vline(k, 'MẸ TÔI KIÊNG CẢ ĐỜI', 262, 'b', { size: 96 });
          return;
        }
        if (k.t < k.cue('e')) {
          // tôi mở hòm của mẹ, đêm
          vframe(k, 960, () => {
            camT(k, 975, 800, 1.22, 1.3, k.cue('c'), 2.5, () => {
              buongMe(k);
              hom(k, 840, 1000, 1.05, { open: k.at('c', 0.9, 'inOut') });
              ch(k, 1140, 1010, 310, { ...TOI, view: 'side', flip: true, action: 'kneel', face: 'calm', arms: { r: [[8, 8], [16, 6]] } });
            });
            shade(k, 0.64, [{ x: 1000, y: 420, r: 900, warm: 1 }], { vig: 0 });
          });
          vline(k, 'VẬY MÀ DƯỚI ĐÁY HÒM', 262, 'c', { size: 96 });
          return;
        }
        if (k.t < k.cue('d')) {
          // tấm ảnh được nhấc lên khỏi phong bì
          const lift = k.at('e', 0.9);
          vframe(k, 960, () => {
            cam(k, 960, 640, 0.9 + 0.1 * lift, () => { dayHom(k); anhNhoe(k, ANH.x, ANH.y + (1 - lift) * 160, ANH.s, -0.14 + 0.1 * lift); });
            lightAnh(k, 0.42);
          });
          vline(k, 'MỘT TẤM ẢNH BA CÔ GÁI', 262, 'e', { size: 92, color: AMBER });
          return;
        }
        // phóng vào mặt người đứng giữa: mặt duy nhất còn nguyên
        vframe(k, 960, () => { camT(k, 960, FACE.mid + 20, 1.9, 2.1, k.cue('d'), 3, () => anhDayHom(k, { rot: 0 })); lightAnh(k, 0.36, 960, 620, 560); });
        vline(k, 'MẸ ĐỨNG GIỮA', 262, 'd', { size: 104 });
        vline(k, 'MẸ VẪN SỐNG', 384, 'v', { size: 104, color: AMBER });
      },
    },
    {
      say: '{a}Còn hai cô hai bên, mặt nhoè hết, {w}như bị nước ngấm. {b}Sau lưng ảnh, chữ mẹ tôi, chỉ bốn chữ: {q}Chỉ còn mình em.',
      tail: 0.9, // để dòng chữ "Chỉ còn mình em" viết xong còn đọng lại
      sfx: [['drip', 'w', 0.35], ['heartbeat', 'q', 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) {
          // lia từ mặt nhoè bên trái sang mặt nhoè bên phải
          const u = clamp((k.t - 0.2) / Math.max(1, k.cue('b') - 0.5));
          const fx = FACE.l + (FACE.r - FACE.l) * (u < 0.5 ? 0 : eo((u - 0.5) / 0.5));
          vframe(k, 960, () => { cam(k, fx, FACE.y + 30, 2.2 + 0.1 * u, () => anhDayHom(k, { rot: 0 })); lightAnh(k, 0.4, 960, 600, 560); });
          vline(k, 'HAI CÔ HAI BÊN', 262, 'a', { size: 100 });
          vline(k, 'NHƯ BỊ NƯỚC NGẤM', 384, 'w', { size: 100, color: COLD });
          return;
        }
        // mặt sau tấm ảnh: chữ mẹ hiện dần
        const q = after(k, 'q');
        vframe(k, 960, () => {
          camT(k, 960, 650, 1.0, 1.08, k.cue('b'), 4, () => { dayHom(k); anhSau(k, 960, 660, 1.5, { p: k.at(k.cue('q', -0.2), 1.0, 'linear'), hi: after(k, 'q', 1.0), rot: 0.02 }); });
          lightAnh(k, 0.4, 960, 640, 760);
        });
        vline(k, q ? 'CHỈ CÒN MÌNH EM' : 'SAU LƯNG ẢNH: CHỮ CỦA MẸ', 300, q ? 'q' : 'b', { size: q ? 112 : 88, color: q ? AMBER : PAPER });
      },
    },
    {
      say: '{a}Nhà tôi ba người, chưa từng có một tấm ảnh chung. {b}Ảnh cưới bố mẹ, bốn người. {c}Ảnh khai giảng của tôi, cũng bốn người. {d}Tôi hỏi hai cô trong ảnh là ai. Mẹ giật lấy tấm ảnh: {q}Không quen.',
      sfx: [['click', ['q', -0.6], 0.3], ['heartbeat', ['q', 0.3], 0.3]],
      draw(k) {
        const light = (a = 0.28) => shade(k, a, [{ x: 1000, y: 380, r: 1100, warm: 1 }], { vig: 0 });
        if (k.t < k.cue('b')) {
          vframe(k, 960, () => { camT(k, 960, 560, 1.0, 1.1, 0, Math.max(1, k.cue('b')), () => tuong(k)); light(); });
          vline(k, 'NHÀ BA NGƯỜI', 262, 'a', { size: 100 });
          vline(k, 'KHÔNG MỘT ẢNH CHUNG', 384, 'a', { size: 100, color: AMBER });
          return;
        }
        if (k.t < k.cue('d')) {
          const kg = after(k, 'c'), p = kg ? WALL.kg : WALL.cuoi, t0 = k.cue(kg ? 'c' : 'b');
          vframe(k, 960, () => { camT(k, p.x, p.y + 10, 2.2, 2.35, t0, 2.5, () => tuong(k)); light(0.25); });
          vline(k, kg ? 'ẢNH KHAI GIẢNG' : 'ẢNH CƯỚI', 262, kg ? 'c' : 'b', { size: 100 });
          vline(k, 'BỐN NGƯỜI', 384, kg ? 'c' : 'b', { size: 104, color: AMBER });
          return;
        }
        // sáng mẹ đi ca về: tôi chìa tấm ảnh ra hỏi → mẹ giật lấy, ôm vào ngực
        const q = after(k, 'q'), g0 = k.cue('q', -0.85), grab = clamp((k.t - g0) / 0.35), held = k.t > g0 + 0.5;
        const A_TOI = [[8, 8], [17, 8]], A_REACH = [[9, 8], [19, 10]], A_CHEST = [[5, 12], [-6, 9]];
        vframe(k, 960, () => {
          camT(k, 960, 720, 1.2, 1.28, k.cue('d'), 3, () => {
            tuong(k);
            const meArm = held ? A_CHEST : grab > 0 ? A_REACH : null;
            ch(k, 815, 1030, 330, { ...TOI, view: 'side', face: held ? 'fear' : 'calm', arms: grab > 0 ? 'down' : { r: A_TOI }, look: 0.2 });
            ch(k, 1100, 1030, 400, { ...ME_CA, view: 'side', flip: true, face: held ? 'blank' : 'shock', arms: meArm ? { r: meArm } : 'down', talk: q && !after(k, 'q', 1.0) ? 0.5 : 0 });
            const pT = tayNghieng(815, 1030, 330, 'kid', A_TOI, false), pR = tayNghieng(1100, 1030, 400, 'woman', A_REACH, true), pC = tayNghieng(1100, 1030, 400, 'woman', A_CHEST, true);
            const [hx, hy] = held ? pC : grab > 0 ? [pT[0] + (pR[0] - pT[0]) * grab, pT[1] + (pR[1] - pT[1]) * grab] : pT;
            anhBa(k, hx, hy - 6, 0.15, { stain: 1, age: 0.8, rot: held ? 0.3 : -0.06 });
          });
          light(0.3);
        });
        vline(k, q ? '"KHÔNG QUEN."' : 'HAI CÔ ẤY LÀ AI?', 300, q ? 'q' : 'd', { size: q ? 116 : 96, color: q ? COLD : PAPER });
      },
    },
    {
      say: '{a}Đêm ấy, đèn buồng mẹ sáng mãi. {b}Mẹ ngồi trên giường, tấm ảnh đặt trong lòng. {h}Hai bàn tay úp lên đúng hai khuôn mặt nhoè, {n}như che cho họ khỏi lạnh. {c}Mẹ không khóc. Mẹ ngồi như thế, đến sáng.',
      sfx: [['tick', 'a', 0.25], ['heartbeat', ['h', 0.4], 0.3], ['tick', 'c', 0.25]],
      draw(k) {
        // mẹ ngồi chết lặng, không khóc (face 'blank', không nước mắt)
        const me = (dawn) => buongMe(k, { dawn }, () => {
          const i = ch(k, 1000, 830, 340, { ...ME, view: 'front', action: 'sit', face: 'blank', arms: 'hold', tears: 0 });
          anhNhoe(k, 1000, i.hand[1] - 6, 0.2, 0);
        });
        const night = [{ x: BG.lamp.x, y: BG.lamp.y + 60, r: 620, warm: 1, flicker: 0 }];
        if (k.t < k.cue('h')) {
          const s = after(k, 'b') ? 1.2 + 0.5 * eo((k.t - k.cue('b')) / Math.max(1, k.cue('h') - k.cue('b'))) : 1.12 + 0.08 * clamp(k.t / Math.max(1, k.cue('b')));
          vframe(k, 960, () => { cam(k, 1000, 660, s, () => me(0)); shade(k, 0.76, night, { vig: 0 }); });
          vline(k, after(k, 'b') ? 'TẤM ẢNH TRONG LÒNG' : 'ĐÊM ẤY', 262, after(k, 'b') ? 'b' : 'a', { size: 100, color: PAPER });
          return;
        }
        if (k.t < k.cue('c')) {
          // cận: hai bàn tay mẹ úp lên hai mặt nhoè
          vframe(k, 960, () => {
            camT(k, 960, 600, 1.0, 1.08, k.cue('h'), 4, () => { longMe(k); anhNhoe(k, 960, 620, 1.45, 0); haiTay(k, 960, 620, 1.45, k.at('h', 1.4)); });
            shade(k, 0.55, [{ x: 960, y: 520, r: 700, warm: 1 }], { vig: 0 });
          });
          if (!after(k, 'n')) vline(k, 'ÚP LÊN HAI MẶT NHOÈ', 300, 'h', { size: 100 });
          else { vline(k, 'NHƯ CHE CHO HỌ', 262, 'n', { size: 100 }); vline(k, 'KHỎI LẠNH', 384, 'n', { size: 108, color: AMBER }); }
          return;
        }
        // trời hửng: mẹ vẫn ngồi nguyên như thế
        const dawn = k.at('c', 2.6, 'linear');
        vframe(k, 960, () => { camT(k, 1000, 660, 1.4, 1.2, k.cue('c'), 3.5, () => me(dawn)); shade(k, 0.76 - 0.24 * dawn, [{ ...night[0], r: 620 - 120 * dawn }, { x: BG.win.x, y: BG.win.y + 200, r: 300 + 500 * dawn, warm: 0 }], { vig: 0 }); });
        vline(k, 'MẸ NGỒI NHƯ THẾ', 262, 'c', { size: 100 });
        vline(k, 'ĐẾN SÁNG', 384, k.cue('c', 1.2), { size: 112, color: AMBER });
      },
    },
    {
      // Vòng về câu đầu: khung cuối = khung đầu (tấm ảnh hai mặt nhoè, máy quay lùi về đúng cỡ khung đầu).
      say: '{a}Không ai giấu kỹ như thế ảnh của người không quen. {b}Vậy người đứng giữa, rốt cuộc là người chết trước, {c}hay người ở lại?',
      tail: 0.2,
      sfx: [['creak', ['a', 0.3], 0.25], ['stinger', 'c', 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) {
          // hòm gỗ khoá lại, kê ở góc buồng
          vframe(k, 960, () => {
            camT(k, 960, 820, 1.25, 1.35, 0, 3, () => {
              buongMe(k, { dawn: 1 });
              hom(k, 960, 1000, 1.4, { open: 0 });
              oKhoa(k, 960, 1000 - 160 * 1.4, 1.3);
            });
            shade(k, 0.42, [{ x: 960, y: 760, r: 700, warm: 1 }, { x: BG.win.x, y: BG.win.y + 200, r: 700 }], { vig: 0 });
          });
          vline(k, 'NGƯỜI KHÔNG QUEN', 262, 'a', { size: 100 });
          vline(k, 'SAO GIẤU KỸ THẾ?', 384, 'a', { size: 104, color: AMBER });
          return;
        }
        vframe(k, 960, () => { camT(k, 960, 640, 1.08, 1.0, k.cue('b'), Math.max(1, k.d - k.cue('b') - 0.3), () => anhDayHom(k)); lightAnh(k); });
        vline(k, 'NGƯỜI CHẾT TRƯỚC,', 262, 'b', { size: 100 });
        vline(k, 'HAY NGƯỜI Ở LẠI?', 384, 'c', { size: 104, color: AMBER });
      },
    },
  ],
};
video.scenes = video.scenes.map(grain);
export default video;
