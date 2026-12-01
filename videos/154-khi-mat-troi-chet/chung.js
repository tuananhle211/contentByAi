// Dùng chung cho hinh-1..3.js của tập 154 (agent vẽ chỉ dùng, không sửa).
import { P, space, chip, countdown } from '/channel/hat-bui-xanh.js';
import { three } from '/engine/gl3d.js';
import { starSystemScene, starSystemUpdate, SOLAR, earthTextures } from '/channel/hat-bui-xanh-3d.js';

export const W = 1920, H = 1080;
export const lerp = (a, b, p) => a + (b - a) * p;
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const SRC = { bg: 'rgba(245,241,230,0.85)', size: 22 };   // chip nguồn ảnh thật
export const MP = { bg: 'rgba(255,211,78,0.9)', size: 22 };       // chip MÔ PHỎNG / MINH HOẠ / GIẢ THUYẾT
export const DIR = '/videos/154-khi-mat-troi-chet/assets/';

// Ảnh Trái Đất NASA cho 3D (nạp trước khi khung đầu vẽ).
export const T = await earthTextures(DIR);
// Hệ Mặt Trời 3D dùng chung (Thủy, Kim, Trái Đất có ảnh thật, Hoả). Cảnh cần bộ hành tinh khác → tự tạo starSystemScene với key khác.
export const SYS = starSystemScene({ planets: SOLAR, T });
export const sys3d = (k, o = {}, box = [0, 0, W, H], exp = 1.05) => three(k, 'sys', SYS, starSystemUpdate(o), ...box, { exposure: exp });
// Ngôi sao + một hành tinh khí khổng lồ (cảnh ZTF SLRN-2020: s02, s25). Bán kính quỹ đạo 'gas' đổi bằng o.a = { gas: (k) => … } (AU).
// Gợi ý: sunR 0.05, hot 0.75 (sao cam, KHÔNG phải khổng lồ đỏ), cam [0, 4, 9]; quỹ đạo co dần 0.14 → 0.05 rồi glow bùng lên khi hành tinh chạm sao.
export const EAT = starSystemScene({ planets: [{ name: 'gas', a: 0.14, r: 0.32, color: '#D9B38C', a0: 0.6 }], seed: 9 });
export const eat3d = (k, o = {}, box = [0, 0, W, H], exp = 1.05) => three(k, 'eat', EAT, starSystemUpdate(o), ...box, { exposure: exp });

// Nền sao + những đám tinh vân mờ trôi chậm (nền không bao giờ đứng yên). o.warm 0..1 nghiêng màu đỏ cam (cảnh Mặt Trời già).
export function sky(k, o = {}) {
  space(k, o);
  const { ctx } = k, t = k.gt ?? 0, warm = o.warm ?? 0;
  for (let i = 0; i < 20; i++) {
    const r = 70 + 90 * k.rand(i + 70), x = ((k.rand(i) * (W + 400) + t * (16 + 12 * k.rand(i + 3))) % (W + 400)) - 200, y = 80 + k.rand(i + 30) * 920 + 30 * Math.sin(t * 0.3 + i);
    const c = (i % 3 && k.rand(i + 90) > warm) ? '120,150,230' : '230,120,90';
    const g = ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(${c},0.2)`); g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
}
// Ảnh full khung nền đen, Ken Burns mặc định 1.0 → 1.15.
export const photo = (k, name, o = {}) => { k.ctx.fillStyle = '#000'; k.ctx.fillRect(0, 0, W, H); k.photo(name, 0, 0, W, H, { zoom: o.zoom ?? [1.0, 1.15], pan: o.pan, focus: o.focus, dim: o.dim, p: o.p, fx: o.fx, credit: o.credit }); };
// Ảnh trong khung tròn (hành tinh/ngôi sao chụp tròn): tâm (x, y), bán kính r; s = tỉ lệ đĩa trong ảnh (mặc định 0.85).
export function roundPhoto(k, name, x, y, r, s = 0.85, o = {}) {
  const R = r / s; k.ctx.save(); k.ctx.beginPath(); k.ctx.arc(x, y, r, 0, Math.PI * 2); k.ctx.clip();
  k.photo(name, x - R, y - R, R * 2, R * 2, { zoom: o.zoom ?? [1, 1.04], credit: false, p: o.p }); k.ctx.restore();
}
// Mốc thời gian tương lai (đếm xuôi): "+1 TỶ NĂM" trong hộp góc trên phải.
export const stage = (k, s, o = {}) => countdown(k, s, o);

// Trục thời gian tương lai 0 → 9 tỷ năm (hôm nay ở trái). marks = [[tỷ năm, 'NHÃN', màu, p 0..1, trên?], …]
export function future(k, marks, p = 1, o = {}) {
  const x0 = o.x0 ?? 180, x1 = o.x1 ?? 1740, y = o.y ?? 560, T9 = o.span ?? 9, t = (g) => lerp(x0, x1, g / T9);
  const { ctx } = k;
  ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.5)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, p), y); ctx.stroke(); ctx.restore();
  k.text('HÔM NAY', x0, y + 66, { size: 42, font: 'title', color: P.cream, p, outline: P.ink, outlineWidth: 6 });
  marks.forEach(([g, text, col, q, up]) => { if (q <= 0) return; k.dot(t(g), y, 18, col, q); k.text(text, t(g), up ? y - 70 : y + 130, { size: o.size ?? 44, font: 'title', color: col, p: q, outline: P.ink, outlineWidth: 8, maxWidth: 460 }); });
}
export { P, chip };
