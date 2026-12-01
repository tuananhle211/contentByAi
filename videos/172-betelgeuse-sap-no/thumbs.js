// Thumbnail tập 172 — một hình chính + MỘT câu hỏi (skill thumbnail, kênh Hạt Bụi Xanh).
// Tiêu đề: "Sao Betelgeuse Sắp Nổ? Điều Gì Sẽ Xảy Ra Với Trái Đất" → ảnh bổ sung quy mô / đợt mờ / ban ngày.
import { P, fill, space, thumbLine, thumbAsk } from '/channel/hat-bui-xanh.js';
export const style = 'clean';
const W = 1920, H = 1080;

// a: ảnh thật Betelgeuse (ALMA) to bên phải — "TO HƠN QUỸ ĐẠO SAO HỎA / SẮP NỔ THẬT?"
export function a(k) {
  fill(k, '#000');
  space(k, { n: 90 });
  k.photo('betelgeuse', 760, -60, 1200, 1200, { zoom: [1.9, 1.9], pan: [[0.5, 0.5], [0.5, 0.5]], credit: false });
  k.ctx.fillStyle = '#000'; k.ctx.fillRect(0, 0, 760, H);
  const g = k.ctx.createLinearGradient(740, 0, 1060, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); k.ctx.fillStyle = g; k.ctx.fillRect(740, 0, 320, H);
  thumbLine(k, 'TO HƠN QUỸ ĐẠO', 520, 340, 86);
  thumbLine(k, 'SAO HỎA', 520, 455, 86);
  thumbAsk(k, 'SẮP NỔ THẬT?', 520, 620, 96, P.gold);
}
// b: 2 khung ESO (bình thường / khi mờ) — "NÓ BỖNG MỜ ĐI / SẮP NỔ?"
export function b(k) {
  fill(k, '#000');
  // ảnh mo-di 1280×602 gồm 4 ô: lấy ô 1 (bình thường) và ô 3 (đang mờ)
  const cell = (i, x) => { k.ctx.save(); k.ctx.beginPath(); k.ctx.rect(x, 140, 600, 800); k.ctx.clip(); k.photo('mo-di', x - i * 600 * 1.0 - 60, 140 - 90, 600 * 4 + 120, 980, { zoom: [1, 1], credit: false }); k.ctx.restore(); };
  cell(0, 700); cell(2, 1300);
  k.ctx.fillStyle = '#000'; k.ctx.fillRect(1296, 140, 8, 800);
  k.text('BÌNH THƯỜNG', 1000, 1000, { size: 40, font: 'title', color: P.cream, align: 'center', outline: P.ink, outlineWidth: 8 });
  k.text('KHI MỜ ĐI', 1600, 1000, { size: 40, font: 'title', color: P.gold, align: 'center', outline: P.ink, outlineWidth: 8 });
  thumbLine(k, 'NÓ BỖNG MỜ ĐI', 370, 420, 72);
  thumbAsk(k, 'SẮP NỔ?', 370, 580, 104, P.gold);
}
// c: bầu trời ban ngày có Mặt Trăng và một ngôi sao chói ngang nó — "SÁNG NHƯ MẶT TRĂNG / GIỮA BAN NGÀY?"
export function c(k) {
  const { ctx } = k;
  const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#2F6FB5'); sky.addColorStop(1, '#9CC9E0'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  // Mặt Trăng bán nguyệt mờ
  ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#EEF2F6'; ctx.beginPath(); ctx.arc(1180, 300, 90, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.restore();
  // ngôi sao nổ: chấm chói + tia chữ thập + quầng
  const x = 1560, y = 380; const g = ctx.createRadialGradient(x, y, 4, x, y, 260); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(220,240,255,0.95)'); g.addColorStop(0.4, 'rgba(180,215,255,0.35)'); g.addColorStop(1, 'rgba(180,215,255,0)');
  ctx.fillStyle = g; ctx.fillRect(x - 260, y - 260, 520, 520);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineCap = 'round'; for (const [dx, dy, l] of [[1, 0, 230], [0, 1, 230], [0.7, 0.7, 120], [0.7, -0.7, 120]]) { ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - dx * l, y - dy * l); ctx.lineTo(x + dx * l, y + dy * l); ctx.stroke(); } ctx.restore();
  // hàng cây + mái nhà
  ctx.fillStyle = '#16324A'; ctx.beginPath(); ctx.moveTo(0, H);
  for (let i = 0; i <= 48; i++) { const xx = i * 40, hh = 820 + 50 * Math.sin(i * 1.7) + 40 * k.rand(i); ctx.lineTo(xx, hh); }
  ctx.lineTo(W, H); ctx.fill();
  ctx.fillStyle = '#0E2234'; for (let i = 0; i < 7; i++) { const bx = 900 + i * 150, bh = 140 + 60 * k.rand(i + 20); ctx.fillRect(bx, H - bh, 120, bh); ctx.beginPath(); ctx.moveTo(bx - 10, H - bh); ctx.lineTo(bx + 60, H - bh - 50); ctx.lineTo(bx + 130, H - bh); ctx.fill(); }
  thumbLine(k, 'SÁNG NHƯ MẶT TRĂNG', 540, 360, 84);
  thumbAsk(k, 'GIỮA BAN NGÀY?', 540, 520, 96, P.gold);
}
