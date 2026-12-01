// Thumbnail Hồ sơ 01: vật chứng chính to + Khuê áo vàng + MỘT câu hỏi 2 dòng (≤ 9 chữ).
// A #2 kỳ lạ + #9 bí mật (đồng hồ dừng 9:12) · B #9 + #3 (4 nghi phạm, ai lấy) · C #2 + #11 (đồng hồ vàng trong ruột đồng hồ quả lắc)
import { nguoi, bust, LIGHT, KHUE, PAL, FONT } from '/channel/pho-suong.js';
import { clockFace, grandClock, dongHoVang, theNghiPham, grade } from '/channel/pho-suong-canh.js';
export const style = 'clean';
const VINH = { body: 'man', skin: '#e2bd98', hair: 'slick', hairColor: '#1b1718', mustache: true, layers: [{ type: 'shirt', color: '#efece4', tie: '#6a1f2a' }, { type: 'suit', color: '#2f3540', tie: '#6a1f2a' }] };
const LAN = { body: 'woman', skin: '#f3d6be', hair: 'long', hairColor: '#2a1a18', layers: [{ type: 'knit', color: '#d9d2c2' }, { type: 'trench', color: '#b49a74' }], scarf: { color: '#9a2f36' } };
const TUAN = { body: 'man', skin: '#dfb894', hair: 'curtain', hairColor: '#241a16', glasses: 'square', layers: [{ type: 'tee', color: '#e9e4d8' }, { type: 'knit', color: '#3e5a4a', neck: 'v' }] };
const HOA = { body: 'woman', skin: '#e2b48e', hair: 'pony', hairColor: '#1e1614', layers: [{ type: 'blouse', color: '#c9b8a0' }, { type: 'apron', color: '#5e6e7e' }] };
function bg(k) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#16303a'); g.addColorStop(1, '#0a1218'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); }
function panel(k) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, 1100, 0); g.addColorStop(0, 'rgba(6,8,12,0.92)'); g.addColorStop(0.75, 'rgba(6,8,12,0.55)'); g.addColorStop(1, 'rgba(6,8,12,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1100, 1080); }
function title(k, l1, l2) {
  panel(k);
  k.text('AI LÀ HUNG THỦ?', 70, 150, { size: 70, font: FONT.mono, weight: 500, align: 'left', color: PAL.amber, outline: '#000', outlineWidth: 10 });
  k.text(l1, 70, 360, { size: 118, font: FONT.serif, weight: 800, align: 'left', color: PAL.paper, outline: '#000', outlineWidth: 14 });
  k.text(l2, 70, 510, { size: 118, font: FONT.serif, weight: 800, align: 'left', color: PAL.paper, outline: '#000', outlineWidth: 14 });
}
// A: mặt đồng hồ dừng 9:12 + Khuê. "KHÔNG CẦN ĐIỆN / SAO NÓ DỪNG?"
export function a(k) { bg(k); clockFace(k.ctx, 1470, 560, 300, 9.2, { rim: '#8a6a3a' }); nguoi(k, 1800, 1180, 800, { ...KHUE, turn: -0.35, pose: 'watch', face: 'determined', light: { ...LIGHT.lamp, rimA: 0.8 } }); grade(k, 'warm', [{ x: 1380, y: 430, r: 420 }], { vig: 0.45 }); title(k, 'KHÔNG CẦN ĐIỆN', 'SAO NÓ DỪNG?'); }
// B: 4 polaroid nghi phạm, một người có dấu "?". "8 PHÚT TỐI / AI ĐÃ LẤY?"
export function b(k) { bg(k); [[VINH, 'Ông Vinh'], [LAN, 'Cô Lan'], [TUAN, '?'], [HOA, 'Chị Hoa']].forEach(([p, n], i) => theNghiPham(k, 1130 + (i % 2) * 380, 270 + Math.floor(i / 2) * 470, 320, p, n, '', [], { rot: (i % 2 ? 1 : -1) * 0.04, silhouette: n === '?', face: 'blank', light: LIGHT.lamp })); grade(k, 'warm', [], { vig: 0.4 }); title(k, '8 PHÚT TỐI', 'AI ĐÃ LẤY?'); }
// C: đồng hồ vàng to, Khuê cận mặt. "ĐỒNG HỒ VÀNG / GIẤU Ở ĐÂU?"
export function c(k) { bg(k); dongHoVang(k, 1300, 560, 280, { mode: 'closed' }); bust(k, 1700, 560, 380, { ...KHUE, face: 'smirk', turn: -0.3, light: { ...LIGHT.lamp, rimA: 0.8 } }); grade(k, 'warm', [{ x: 1300, y: 500, r: 420 }], { vig: 0.45 }); title(k, 'ĐỒNG HỒ VÀNG', 'GIẤU Ở ĐÂU?'); }
