// Ảnh kênh "Chuyện Nhà Bên" (id `chuyen-nha-ben`, 24/11/2026). `npm run art -- chuyen-nha-ben` → output/channel/chuyen-nha-ben/
// Ý chính: nhìn sang nhà bên — một ô cửa sáng trong đêm, sau cánh cổng là chuyện ai cũng tưởng mình biết.
// Avatar 800×800 (YouTube cắt tròn, hiện rất nhỏ) · Banner 2560×1440, vùng an toàn giữa 1546×423 (x 507–2053, y 508–931).
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { pine } from '/channel/pho-suong-canh.js';
export const style = 'clean';

const BA = { body: 'oldW', skin: '#ddb898', eyes: '#2a1e18', hair: 'old', hairColor: '#a8a29a', wrinkles: true, layers: [{ type: 'blouse', color: '#4a3e46' }], bottom: { type: 'slacks', color: '#24222a' }, shoes: { type: 'loafers', color: '#2a2020' } };
const AMBER = '#f2b24a', PAPER = '#f3ead6';

function night(k, W, H) {
  const { ctx } = k;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0c1020'); g.addColorStop(0.65, '#1e2438'); g.addColorStop(1, '#0a0b12');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
// Một ngôi nhà mái ngói, cửa sổ sáng ấm (tâm đáy x, y; s = tỉ lệ). lit 0..1, shadow: bóng người sau rèm.
function nha(k, x, y, s, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = o.wall ?? '#3a3a46'; ctx.fillRect(-200, -260, 400, 260);
  ctx.fillStyle = o.roof ?? '#5a2e26'; ctx.beginPath(); ctx.moveTo(-240, -250); ctx.lineTo(0, -400); ctx.lineTo(240, -250); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 6; i++) ctx.fillRect(-220 + i * 4, -255 + i * -24, 440 - i * 8, 4);
  const lit = o.lit ?? 1;
  const wg = ctx.createRadialGradient(0, -150, 10, 0, -150, 260); wg.addColorStop(0, `rgba(255,200,120,${0.45 * lit})`); wg.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = wg; ctx.fillRect(-300, -420, 600, 460);
  ctx.fillStyle = lit ? '#ffcf86' : '#1a1c26'; ctx.fillRect(-80, -210, 160, 120);
  if (o.shadow) { ctx.fillStyle = 'rgba(70,40,30,0.75)'; ctx.beginPath(); ctx.arc(-22, -170, 16, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-40, -154, 36, 64); ctx.beginPath(); ctx.arc(34, -164, 14, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(20, -150, 30, 60); }
  ctx.strokeStyle = '#2a1e16'; ctx.lineWidth = 8; ctx.strokeRect(-80, -210, 160, 120); ctx.beginPath(); ctx.moveTo(0, -210); ctx.lineTo(0, -90); ctx.moveTo(-80, -150); ctx.lineTo(80, -150); ctx.stroke();
  ctx.fillStyle = '#241c18'; ctx.fillRect(110, -170, 60, 170);
  ctx.restore();
}
// Tường rào gạch + cổng sắt.
function rao(k, x0, x1, y, h, gate) {
  const { ctx } = k;
  for (let r = 0; r < Math.ceil(h / 30); r++) for (let c = 0; x0 + c * 70 < x1; c++) { ctx.fillStyle = (r + c) % 3 ? '#4a3028' : '#40281e'; ctx.fillRect(x0 + c * 70 + (r % 2) * 35, y - h + r * 30, 66, 26); }
  ctx.fillStyle = '#2a2622'; ctx.fillRect(x0, y - h - 14, x1 - x0, 16);
  if (gate) { ctx.fillStyle = '#3a3632'; ctx.fillRect(gate - 150, y - h - 60, 40, h + 60); ctx.fillRect(gate + 110, y - h - 60, 40, h + 60); ctx.fillStyle = '#1e3a3a'; ctx.fillRect(gate - 110, y - h - 30, 220, h + 30); ctx.strokeStyle = '#132828'; ctx.lineWidth = 6; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(gate - 110 + i * 36.6, y - h - 30); ctx.lineTo(gate - 110 + i * 36.6, y); ctx.stroke(); } }
}

export function avatarA(k) { // ngôi nhà một ô cửa sáng, hai bóng người sau rèm
  const { ctx } = k, W = 800;
  night(k, W, W);
  ctx.fillStyle = '#e8e4d0'; ctx.beginPath(); ctx.arc(620, 170, 40, 0, Math.PI * 2); ctx.fill();
  nha(k, 400, 640, 1.45, { shadow: true });
  ctx.fillStyle = '#121218'; ctx.fillRect(0, 630, W, 170);
}
export function avatarB(k) { // bà cụ nghiêm mặt, nửa sáng nửa tối
  const { ctx } = k, W = 800;
  night(k, W, W);
  const r = ctx.createRadialGradient(560, 300, 0, 560, 300, 520); r.addColorStop(0, 'rgba(255,190,120,0.35)'); r.addColorStop(1, 'rgba(255,190,120,0)'); ctx.fillStyle = r; ctx.fillRect(0, 0, W, W);
  bust(k, 400, 330, 430, { ...BA, face: 'angry', turn: 0.15, light: { ...LIGHT.lamp, rimA: 0.8 } });
}
export function avatarC(k) { // ô cửa sáng + tên kênh
  const { ctx } = k, W = 800;
  night(k, W, W);
  nha(k, 400, 470, 0.95, { shadow: true });
  k.text('CHUYỆN', 400, 590, { size: 96, font: FONT.serif, weight: 800, color: PAPER });
  k.text('NHÀ BÊN', 400, 690, { size: 96, font: FONT.serif, weight: 800, color: AMBER });
}
export function banner(k) {
  const { ctx } = k, W = 2560, H = 1440;
  night(k, W, H);
  ctx.fillStyle = '#e8e4d0'; ctx.beginPath(); ctx.arc(2180, 300, 54, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 10; i++) pine(ctx, 80 + i * 280, 1020, 380 + (i % 3) * 90, '#10141c', i + 21);
  nha(k, 330, 1020, 1.1, { lit: 0 }); nha(k, 2380, 1020, 1.0, { lit: 0 });
  nha(k, 1790, 1010, 1.0, { shadow: true });
  rao(k, -40, 2600, 1150, 210, 1790);
  ctx.fillStyle = '#16161c'; ctx.fillRect(0, 1150, W, 290);
  const gl = ctx.createRadialGradient(360, 1100, 20, 360, 1100, 380); gl.addColorStop(0, 'rgba(255,210,140,0.35)'); gl.addColorStop(1, 'rgba(255,210,140,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 700, 1200, 740);
  nguoi(k, 360, 1180, 430, { ...BA, turn: 0.35, pose: 'behind', face: 'sad', light: LIGHT.night });
  ctx.fillStyle = 'rgba(8,9,14,0.6)'; ctx.fillRect(540, 540, 1060, 360);
  k.text('CHUYỆN NHÀ BÊN', 1070, 650, { size: 112, font: FONT.serif, weight: 800, color: PAPER });
  k.text('Người cả xóm ghét nhất, và lý do không ai biết.', 1070, 765, { size: 44, font: FONT.serif, weight: 'italic 500', color: AMBER });
  k.text('Truyện ngắn gia đình · có cú lật', 1070, 850, { size: 34, font: FONT.sans, weight: 500, color: '#c8cbd6' });
}
