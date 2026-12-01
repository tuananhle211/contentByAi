// Thumbnail tập 175 — một hình chính + MỘT câu hỏi (skill thumbnail, kênh Hạt Bụi Xanh).
// Tiêu đề: "Từ Hạt Cát Đến Rìa Vũ Trụ: So Sánh Kích Thước Vũ Trụ" → ảnh bổ sung: hạt cát che thiên hà / 7 hành tinh lọt khe / vũ trụ có rìa?
import { P, fill, thumbLine, thumbAsk } from '/channel/hat-bui-xanh.js';
export const style = 'clean';
const W = 1920, H = 1080;

function round(k, name, x, y, r, s = 0.9) {
  const R = r / s; k.ctx.save(); k.ctx.beginPath(); k.ctx.arc(x, y, r, 0, Math.PI * 2); k.ctx.clip();
  k.photo(name, x - R, y - R, R * 2, R * 2, { credit: false }); k.ctx.restore();
}
// Đầu ngón tay bóng tối có viền sáng, chĩa lên từ đáy khung.
function finger(k, x, y) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.18);
  ctx.fillStyle = '#0A0F1C'; ctx.strokeStyle = 'rgba(255,200,140,0.55)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-70, 400); ctx.lineTo(-70, 20); ctx.quadraticCurveTo(-70, -55, 0, -58); ctx.quadraticCurveTo(70, -55, 70, 20); ctx.lineTo(70, 400); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// Hạt cát vẽ: đa giác méo, đổ màu ấm, có điểm sáng.
function grain(k, x, y, r) {
  const { ctx } = k, n = 11, pts = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, rr = r * (0.82 + 0.22 * k.rand(i + 40)); pts.push([x + Math.cos(a) * rr * 1.12, y + Math.sin(a) * rr * 0.9]); }
  ctx.save();
  ctx.shadowColor = 'rgba(255,200,110,0.55)'; ctx.shadowBlur = r * 0.9;
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.2);
  g.addColorStop(0, '#FFE6A8'); g.addColorStop(0.45, '#E2A24A'); g.addColorStop(1, '#7A4A1A');
  ctx.fillStyle = g; ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.38, r * 0.22, r * 0.12, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// b: hạt cát trên đầu ngón tay trước ảnh Webb Deep Field — "HẠT CÁT NÀY CHE / BAO NHIÊU THIÊN HÀ?"
export function b(k) {
  const { ctx } = k;
  fill(k, '#000');
  k.photo('deep-field', 700, -180, 1300, 1330, { zoom: [1.15, 1.15], pan: [[0.5, 0.45], [0.5, 0.45]], credit: false });
  const g = ctx.createLinearGradient(640, 0, 1100, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 660, H); ctx.fillStyle = g; ctx.fillRect(640, 0, 460, H);
  // vòng khoanh mảnh trời sau hạt cát
  ctx.save(); ctx.strokeStyle = P.gold; ctx.lineWidth = 8; ctx.setLineDash([22, 14]);
  ctx.beginPath(); ctx.arc(1380, 470, 250, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,211,78,0.55)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(1180, 845); ctx.lineTo(1215, 655); ctx.moveTo(1290, 840); ctx.lineTo(1560, 650); ctx.stroke(); ctx.restore();
  finger(k, 1235, 905);
  grain(k, 1235, 860, 64);
  thumbLine(k, 'HẠT CÁT NÀY CHE', 560, 400, 92);
  thumbAsk(k, 'BAO NHIÊU THIÊN HÀ?', 560, 560, 84, P.gold);
}

// a (chính): 7 hành tinh xếp hàng lọt khe Trái Đất – Mặt Trăng lúc Mặt Trăng ở xa nhất (~405.500 km tâm–tâm), đường kính xích đạo,
// đúng tỉ lệ — "7 HÀNH TINH LỌT VỪA / GIỮA ĐẤT VÀ TRĂNG?" (video trả lời: lọt, lúc Mặt Trăng ở xa nhất, dư ~9.500 km).
export function a(k) {
  const { ctx } = k;
  fill(k, '#03060F');
  for (let i = 0; i < 140; i++) k.dot(k.rand(i) * W, k.rand(i + 300) * H, 1 + 1.6 * k.rand(i + 600), '#FFFFFF', 0.25 + 0.5 * k.rand(i + 900));
  const E = 12742, M = 3474, D = 405500, s = 1740 / D, y = 740, x0 = 90;   // px/km
  const list = [['sao-thuy', 4879], ['sao-kim', 12104], ['sao-hoa', 6792], ['sao-moc', 142984], ['sao-tho', 120536], ['thien-vuong', 51118], ['hai-vuong', 49528]];
  const eR = E * s / 2, mR = M * s / 2, xE = x0 + eR, xM = xE + D * s;
  let x = xE + eR;
  for (const [n, km] of list) { const r = km * s / 2; round(k, n, x + r, y, r, n === 'sao-tho' ? 0.42 : 0.92); x += 2 * r; }
  for (const [gx, gr] of [[xE, eR], [xM, mR]]) { const gg = ctx.createRadialGradient(gx, y, gr, gx, y, gr + 34); gg.addColorStop(0, 'rgba(140,200,255,0.55)'); gg.addColorStop(1, 'rgba(140,200,255,0)'); ctx.fillStyle = gg; ctx.fillRect(gx - gr - 40, y - gr - 40, 2 * gr + 80, 2 * gr + 80); }
  round(k, 'trai-dat-that', xE, y, eR, 0.98); k.dot(xM, y, mR + 2, '#E9E6DF', 1); round(k, 'trang-ram', xM, y, mR + 2, 0.8);
  ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.8)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(xE, 1010); ctx.lineTo(xM, 1010); ctx.moveTo(xE, 990); ctx.lineTo(xE, 1030); ctx.moveTo(xM, 990); ctx.lineTo(xM, 1030); ctx.stroke(); ctx.restore();
  thumbLine(k, '7 HÀNH TINH LỌT VỪA', 960, 150, 96);
  thumbAsk(k, 'GIỮA ĐẤT VÀ TRĂNG?', 960, 300, 96, P.gold);
}

// c: vũ trụ quan sát được (minh hoạ logarit) — "VŨ TRỤ / CÓ RÌA KHÔNG?"
export function c(k) {
  const { ctx } = k;
  fill(k, '#000');
  round(k, 'vu-tru-log', 1400, 540, 500, 0.98);
  const g = ctx.createRadialGradient(1400, 540, 450, 1400, 540, 580); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.9)');
  ctx.fillStyle = g; ctx.fillRect(700, 0, 1220, H);
  // mũi tên "rìa"
  ctx.save(); ctx.strokeStyle = P.gold; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(720, 760); ctx.quadraticCurveTo(800, 880, 930, 870); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(930, 870); ctx.lineTo(895, 840); ctx.moveTo(930, 870); ctx.lineTo(892, 902); ctx.stroke(); ctx.restore();
  thumbLine(k, 'VŨ TRỤ', 450, 400, 130);
  thumbAsk(k, 'CÓ RÌA KHÔNG?', 450, 580, 96, P.gold);
}
