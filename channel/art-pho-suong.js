// Ảnh kênh "Chuyện Ma Phố Sương" (id `pho-suong`; 22/11/2026 là Kỳ Án Phố Sương, đổi tên 23/11). `npm run art -- pho-suong` → output/channel/pho-suong/
// Avatar 800×800 (YouTube cắt tròn, hiện rất nhỏ): khối áo mưa vàng + mái tóc bob nổi trên nền sương lục lam.
// Banner 2560×1440: vùng an toàn giữa 1546×423.
import { bust, nguoi, KHUE, DANG, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { pine, khanLen, mimosa } from '/channel/pho-suong-canh.js';
export const style = 'clean';

function fogBg(k, W, H) {
  const { ctx } = k;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16303a'); g.addColorStop(0.6, '#2c4e58'); g.addColorStop(1, '#0d1a20');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = ctx.createRadialGradient(W * 0.5, H * 0.42, 0, W * 0.5, H * 0.42, W * 0.6); r.addColorStop(0, 'rgba(255,214,150,0.28)'); r.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
}

export function avatarA(k) { // Khuê cận mặt, đồng hồ mờ phía sau
  const { ctx } = k, W = 800;
  fogBg(k, W, W);
  ctx.save(); ctx.globalAlpha = 0.25; ctx.strokeStyle = PAL.amber; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(400, 360, 300, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  bust(k, 400, 330, 420, { ...KHUE, face: 'determined', turn: 0.2, light: { ...LIGHT.lamp, rimA: 0.75 } });
}
export function avatarB(k) { // dáng Khuê áo mưa vàng + cột đèn trong sương
  const { ctx } = k, W = 800;
  fogBg(k, W, W);
  for (let i = 0; i < 5; i++) pine(ctx, 60 + i * 170, 700, 420 + (i % 2) * 120, '#1c3438', i + 3);
  const f = ctx.createLinearGradient(0, 440, 0, 800); f.addColorStop(0, 'rgba(200,214,214,0)'); f.addColorStop(1, 'rgba(200,214,214,0.5)'); ctx.fillStyle = f; ctx.fillRect(0, 440, W, 360);
  nguoi(k, 400, 760, 620, { ...KHUE, turn: 0.25, pose: 'watch', face: 'calm', light: { ...LIGHT.lamp, rimA: 0.7 } });
}
export function avatarC(k) { // khăn len đỏ + cành mimosa + tên kênh
  const { ctx } = k, W = 800;
  fogBg(k, W, W);
  ctx.fillStyle = '#5a5852'; ctx.fillRect(140, 400, 520, 34); ctx.fillStyle = '#44423e'; ctx.fillRect(170, 434, 40, 60); ctx.fillRect(590, 434, 40, 60);
  khanLen(k, 370, 340, 1.6, { mode: 'folded', wet: true }); mimosa(k, 590, 380, 1.0, { rot: -1.2 });
  k.text('CHUYỆN MA', 400, 590, { size: 92, font: FONT.serif, weight: 800, color: PAL.paper });
  k.text('PHỐ SƯƠNG', 400, 690, { size: 72, font: FONT.serif, weight: 700, color: PAL.amber });
}
export function banner(k) {
  const { ctx } = k, W = 2560, H = 1440;
  fogBg(k, W, H);
  for (let i = 0; i < 9; i++) pine(ctx, 120 + i * 300 + (i % 2) * 60, 1180, 700 + (i % 3) * 180, i % 2 ? '#1a3034' : '#21393c', i + 11);
  const f = ctx.createLinearGradient(0, 760, 0, 1440); f.addColorStop(0, 'rgba(200,214,214,0)'); f.addColorStop(1, 'rgba(200,214,214,0.45)'); ctx.fillStyle = f; ctx.fillRect(0, 760, W, 680);
  nguoi(k, 860, 1010, 420, { ...KHUE, turn: 0.35, pose: 'watch', face: 'calm', light: LIGHT.lamp });
  nguoi(k, 690, 1020, 420, { ...DANG, turn: 0.4, face: 'smile', light: LIGHT.lamp });
  k.text('CHUYỆN MA PHỐ SƯƠNG', 1540, 650, { size: 100, font: FONT.serif, weight: 800, color: PAL.paper });
  k.text('Những đêm sương, người sống và người đã khuất đi chung một con dốc.', 1540, 760, { size: 46, font: FONT.serif, weight: 'italic 500', color: PAL.amber });
  k.text('Truyện ma Đà Lạt · 1997', 1540, 840, { size: 34, font: FONT.mono, weight: 500, color: PAL.mist });
}
