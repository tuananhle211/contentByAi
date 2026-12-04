// Thumbnail 16:9 tập 190 — Kỵ Tên. Nền căn phòng tập thể ban đêm; điểm nhìn: CÁI NÔI TREO (em quấn chăn hoa, không lộ mặt) + ĐỒNG HỒ 1 GIỜ (vòng đỏ).
// Bản c: trang gia phả, dòng "Đỗ Thị Nguyệt" gạch mực đỏ (vòng đỏ). Từ khoá AMBER + MỘT câu hỏi 2 dòng PAPER bên trái.
import { AMBER, PAPER, shade } from '/channel/nhan-gian.js';
import { giaPha, TAU } from './chung.js';
import { trongPhong } from './canh.js';

export const style = 'clean';
function panel(k, w = 1050) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(6,6,10,0.92)'); g.addColorStop(0.6, 'rgba(6,6,10,0.55)'); g.addColorStop(1, 'rgba(6,6,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, 1080); }
function fit(k, lines, size, maxW) { const w = Math.max(...lines.map((l) => k.text(l, 0, 0, { size, font: 'title', p: 0 }).w)); return w > maxW ? Math.floor(size * maxW / w) : size; }
function title(k, l1, l2) {
  panel(k);
  const KW = 'KỴ TÊN', ks = fit(k, [KW], 150, 1000);
  k.text(KW, 60, 140, { size: ks, font: 'title', align: 'left', color: AMBER, outline: '#000', outlineWidth: 14 });
  const s = fit(k, [l1, l2], 128, 880);
  k.text(l1, 60, 450, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 14 });
  k.text(l2, 60, 450 + s * 1.2, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 14 });
}
// Nôi + đồng hồ: phóng s quanh điểm thế giới (fx, fy), đặt tại (cx, cy) trên ảnh.
function canh(k, o = {}) {
  const { ctx } = k, s = o.s ?? 1.32, fx = 1040, fy = 440, cx = o.cx ?? 1400, cy = o.cy ?? 470;
  ctx.fillStyle = '#05060a'; ctx.fillRect(-200, -200, 2400, 1500);
  k.group({ x: cx, y: cy, s }, () => k.group({ x: -fx, y: -fy }, () => trongPhong(k, { time: 'dem', gio: [1, 0], khoc: 0, a: 0.06 })));
  const P = (x, y) => [cx + (x - fx) * s, cy + (y - fy) * s];
  const [lx, ly] = P(560, 510), [hx, hy] = P(1790, 320), [nx, ny] = P(900, 700);
  shade(k, 0.66, [{ x: lx, y: ly, r: 700 * s, warm: 0.9 }, { x: hx, y: hy, r: 500 * s, warm: 0.5 }, { x: nx, y: ny, r: 420 * s, warm: 0.4 }], { vig: 0.5 });
  const [dx, dy] = P(1200, 250);
  ctx.strokeStyle = '#d83a2a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(dx, dy, 92 * s, 0, TAU); ctx.stroke();
}
function canhGP(k, o = {}) {
  const { ctx } = k;
  ctx.fillStyle = '#2a1c14'; ctx.fillRect(-200, -200, 2400, 1500);
  const x = o.x ?? 1080, y = o.y ?? 480, s = o.s ?? 1.5;
  giaPha(k, x, y, s);
  shade(k, 0.45, [{ x: x + 240 * s, y: y + 90 * s, r: 700, warm: 0.7 }], { vig: 0.5 });
  ctx.strokeStyle = '#d83a2a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(x + 240 * s, y + 96 * s, 250 * s, 70 * s, -0.03, 0, TAU); ctx.stroke();
}
export function a(k) { canh(k); title(k, 'EM CHỈ NÍN KHI', 'GỌI TÊN AI?'); }
export function b(k) { canh(k); title(k, '1 GIỜ SÁNG,', 'EM KHÓC VÌ AI?'); }
export function c(k) { canhGP(k); title(k, 'GẠCH TÊN ĐỎ,', 'SAO KHÔNG CÓ GIỖ?'); }

// Thumbnail DỌC 1080×1920 (ảnh bìa Facebook cho video dài khung dọc, channel/thumb-doc.js).
import { khung, tieuDe } from '/channel/thumb-doc.js';
const docCanh = (k) => khung(k, { x: 960, y: 560, s: 1.8 }, () => canh(k, { cx: 1040, cy: 480, s: 0.9 }));
export const doc = {
  a(k) { docCanh(k); tieuDe(k, 'KỴ TÊN', 'EM CHỈ NÍN KHI', 'GỌI TÊN AI?', { qY: 780 }); },
  b(k) { docCanh(k); tieuDe(k, 'KỴ TÊN', '1 GIỜ SÁNG,', 'EM KHÓC VÌ AI?', { qY: 780 }); },
  c(k) { khung(k, { x: 1100, y: 560, s: 1.85 }, () => canhGP(k, { x: 860, y: 500, s: 1.1 })); tieuDe(k, 'KỴ TÊN', 'GẠCH TÊN ĐỎ,', 'SAO KHÔNG CÓ GIỖ?'); },
};
