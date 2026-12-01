// Thumbnail truyện 01: vật ma là điểm nhìn (khăn len đỏ) + MỘT câu hỏi 2 dòng ≤ 9 chữ.
// A #4 tâm linh + #2 kỳ lạ (yên xe trống, anh Khánh ngoảnh lại) · B #9 bí mật + #11 (19 chiếc khăn trong hộp) · C #4 + #11 (ghế đá, bóng cô gái mờ)
import { bust, LIGHT, KHANH, PAL, FONT } from '/channel/pho-suong.js';
import { hoDem, HO, khanLen, mimosa, grade, fogBand } from '/channel/pho-suong-canh.js';
export const style = 'clean';
function panel(k) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, 1150, 0); g.addColorStop(0, 'rgba(5,7,11,0.92)'); g.addColorStop(0.7, 'rgba(5,7,11,0.5)'); g.addColorStop(1, 'rgba(5,7,11,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1150, 1080); }
function title(k, l1, l2) {
  panel(k);
  k.text('TRUYỆN MA ĐÀ LẠT', 70, 150, { size: 60, font: FONT.mono, weight: 500, align: 'left', color: PAL.amber, outline: '#000', outlineWidth: 10 });
  k.text(l1, 70, 360, { size: 124, font: FONT.serif, weight: 800, align: 'left', color: PAL.paper, outline: '#000', outlineWidth: 14 });
  k.text(l2, 70, 510, { size: 124, font: FONT.serif, weight: 800, align: 'left', color: PAL.paper, outline: '#000', outlineWidth: 14 });
}
function seat(k, x, y, s) { // yên sau xe Cub, tối, đèn đường hắt
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#16181c'; ctx.beginPath(); ctx.moveTo(-320, 40); ctx.quadraticCurveTo(-300, -60, -120, -70); ctx.lineTo(260, -60); ctx.quadraticCurveTo(330, -50, 320, 40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#26282e'; ctx.beginPath(); ctx.moveTo(-300, -10); ctx.quadraticCurveTo(-280, -58, -120, -62); ctx.lineTo(250, -52); ctx.lineTo(260, -30); ctx.lineTo(-290, -2); ctx.fill();
  ctx.fillStyle = '#3a3e44'; ctx.fillRect(-340, 40, 700, 26); ctx.restore();
}
// A: yên sau trống với khăn đỏ + mimosa, anh Khánh ngoảnh lại. "AI ĐÃ NGỒI / SAU XE ANH TÔI?"
export function a(k) {
  hoDem(k, { time: 'night' });
  k.ctx.fillStyle = 'rgba(4,6,10,0.4)'; k.ctx.fillRect(0, 0, 1920, 1080);
  seat(k, 1320, 900, 1.3); khanLen(k, 1300, 800, 1.35, { mode: 'draped', wet: true }); mimosa(k, 1560, 830, 0.9, { rot: -1.2 });
  bust(k, 1720, 380, 330, { ...KHANH, face: 'fear', turn: -0.55, look: -0.8, light: { ...LIGHT.night, rimA: 0.8 } });
  fogBand(k, 820, 0.3, '#5f7782', 3, 0);
  grade(k, 'night', [{ x: 1300, y: 760, r: 420, color: 'rgba(255,200,130,0.3)' }], { vig: 0.45 });
  title(k, 'AI ĐÃ NGỒI', 'SAU XE ANH TÔI?');
}
// B: hộp gỗ mở, 19 chiếc khăn đỏ gấp dưới đèn pin. "19 CHIẾC KHĂN / CỦA AI?"
export function b(k) {
  const { ctx } = k; ctx.fillStyle = '#120c08'; ctx.fillRect(0, 0, 1920, 1080);
  ctx.fillStyle = '#6a4a2a'; ctx.fillRect(1070, 300, 800, 640); ctx.fillStyle = '#3a2414'; ctx.fillRect(1100, 330, 740, 580);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) khanLen(k, 1230 + c * 232, 410 + r * 140, 0.95, { mode: 'folded', tag: 1978 + r * 3 + c * 5 > 1996 ? 1996 : 1978 + r * 3 + c * 5, rot: (k.rand(r * 3 + c) - 0.5) * 0.08 });
  k.darkness(0.72, [{ x: 1470, y: 600, r: 640 }], 'rgb(6,4,4)');
  grade(k, 'warm', [{ x: 1470, y: 560, r: 420 }], { vig: 0.45 });
  title(k, '19 CHIẾC KHĂN', 'CỦA AI?');
}
// C: ghế đá dưới cột đèn, khăn đỏ + mimosa, một bóng mờ khăn đỏ đứng bên. "AI QUÀNG CHIẾC KHĂN / NÀY VỀ?"
export function c(k) {
  k.group({ x: 1250, y: 760 }, () => k.group({ s: 1.35 }, () => k.group({ x: -HO.bench.x, y: -HO.bench.y }, () => {
    hoDem(k, { time: 'night' });
    khanLen(k, HO.bench.x - 40, HO.bench.y - 64, 0.9, { mode: 'folded', wet: true }); mimosa(k, HO.bench.x + 100, HO.bench.y - 58, 0.6, { rot: -1.4 });
    const { ctx } = k; ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#c8d4dc'; ctx.beginPath(); ctx.ellipse(HO.bench.x - 260, HO.bench.y - 300, 30, 36, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.moveTo(HO.bench.x - 300, HO.bench.y - 260); ctx.quadraticCurveTo(HO.bench.x - 320, HO.bench.y - 80, HO.bench.x - 300, HO.bench.y + 60); ctx.lineTo(HO.bench.x - 220, HO.bench.y + 60); ctx.quadraticCurveTo(HO.bench.x - 200, HO.bench.y - 80, HO.bench.x - 222, HO.bench.y - 260); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#b3262a'; ctx.beginPath(); ctx.roundRect(HO.bench.x - 300, HO.bench.y - 270, 80, 22, 8); ctx.fill(); ctx.beginPath(); ctx.moveTo(HO.bench.x - 240, HO.bench.y - 256); ctx.lineTo(HO.bench.x - 232, HO.bench.y - 160); ctx.lineTo(HO.bench.x - 254, HO.bench.y - 158); ctx.lineTo(HO.bench.x - 258, HO.bench.y - 250); ctx.fill();
  })));
  grade(k, 'night', [{ x: 1420, y: 380, r: 360 }], { vig: 0.45 });
  title(k, 'AI QUÀNG KHĂN', 'VỀ ĐẾN NHÀ?');
}
