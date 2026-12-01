// Thumbnail Báo Mộng | Dưới Gốc Khế, Một Gang Tay — 16:9 1920×1080, vẽ thẳng (không qua doc()).
// Từ khoá BÁO MỘNG (AMBER) + MỘT câu hỏi 2 dòng (PAPER) ở panel tối bên trái; nền tối, một nguồn sáng, một vật làm điểm nhìn.
// Không lộ cú lật (bố chính là An, Hoà nằm dưới mộ). Concept: A #9 bí mật + #14 trẻ em + #4 tâm linh ·
// B #9 + #4 + #6 (vàng chôn?) · C #4 + #2 kỳ lạ + #9. Ba câu hỏi đều được video trả lời (An = bố, s23–s29; trong hộp: s13–s14; mộ: s29).
import { PAPER, AMBER, shade } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { cayKhe } from '/videos/165-bao-mong-duoi-goc-khe/chung.js';
export const style = 'clean';
const TAU = Math.PI * 2;

function panel(k) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, 1150, 0); g.addColorStop(0, 'rgba(6,6,10,0.95)'); g.addColorStop(0.7, 'rgba(6,6,10,0.6)'); g.addColorStop(1, 'rgba(6,6,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1150, 1080); }
// Cỡ chữ lớn nhất (≤ size) để cả hai dòng vừa maxW.
function fit(k, lines, size, maxW) { const w = Math.max(...lines.map((l) => k.text(l, 0, 0, { size, font: 'title', p: 0 }).w)); return w > maxW ? Math.floor(size * maxW / w) : size; }
function title(k, l1, l2) {
  panel(k);
  k.text('BÁO MỘNG', 60, 190, { size: 170, font: 'title', align: 'left', color: AMBER, outline: '#000', outlineWidth: 14 });
  const s = fit(k, [l1, l2], 108, 1000);
  k.text(l1, 60, 410, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 12 });
  k.text(l2, 60, 410 + s * 1.22, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 12 });
}

// Hộp sắt luộc kim tiêm nhìn chếch từ trên (thấy mặt nắp có chữ thập đỏ): mép trước nắp tại y, rộng w, thân cao h, nắp sâu d.
function hop3q(k, cx, y, w, h, d) {
  const { ctx } = k, L = '#2c1f17', x0 = cx - w / 2, x1 = cx + w / 2, ins = d * 0.35;
  const face = (fill, pts) => { ctx.beginPath(); pts.forEach(([x, yy], i) => (i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = L; ctx.lineJoin = 'round'; ctx.stroke(); };
  face('#7a4e36', [[x0, y], [x1, y], [x1, y + h], [x0, y + h]]);                       // mặt trước
  face('#9a6644', [[x0 + ins, y - d], [x1 - ins, y - d], [x1, y], [x0, y]]);             // mặt nắp
  ctx.strokeStyle = L; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, y + h * 0.22); ctx.lineTo(x1, y + h * 0.22); ctx.stroke(); // khe nắp
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y - d, w, d + h); ctx.clip();
  for (let i = 0; i < 26; i++) { const rx = x0 + k.rand(i + 900) * w, ry = y - d + k.rand(i + 901) * (d + h); ctx.fillStyle = i % 2 ? 'rgba(160,76,36,0.5)' : 'rgba(70,40,26,0.38)'; ctx.beginPath(); ctx.ellipse(rx, ry, 18 + k.rand(i + 902) * 34, 9 + k.rand(i + 903) * 14, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
  // chữ thập đỏ mờ trên nắp
  const my = y - d / 2, cw = w * 0.2;
  ctx.fillStyle = '#d03c2c'; ctx.fillRect(cx - cw / 2, my - cw * 0.14, cw, cw * 0.28); ctx.fillRect(cx - cw * 0.14, my - d * 0.36, cw * 0.28, d * 0.72);
}
// Rễ cây thuôn dần, viền tối: pts = [p0, c1, p1, c2, p2, …] (chuỗi đường cong bậc hai), w = bề dày ở gốc.
function re(k, pts, w) {
  const { ctx } = k, segs = [];
  for (let i = 1; i < pts.length; i += 2) { const [a, c, b] = [pts[i - 1], pts[i], pts[i + 1]]; for (let j = 0; j < 14; j++) { const q = (u) => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]]; segs.push([q(j / 14), q((j + 1) / 14)]); } }
  ctx.lineCap = 'round';
  for (const [extra, col] of [[10, '#22160e'], [0, '#5e4430']]) segs.forEach(([p0, p1], i) => { ctx.strokeStyle = col; ctx.lineWidth = w * (1 - 0.72 * i / segs.length) + extra; ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.stroke(); });
}

// B: cận gốc khế, rễ ôm cái hộp sắt han gỉ (chữ thập đỏ trên nắp) trong hố vừa đào.
export function b(k) {
  const { ctx } = k;
  ctx.fillStyle = '#0c0a0b'; ctx.fillRect(0, 0, 1920, 1080);
  ctx.fillStyle = '#3a2a1c'; ctx.fillRect(0, 520, 1920, 560);
  cayKhe(k, 1790, 560, 3, { sway: 0, fruit: false });
  // hố đào: viền đất xới + lòng hố tối
  ctx.fillStyle = '#56402a'; ctx.beginPath(); ctx.ellipse(1340, 770, 580, 200, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#120c08'; ctx.beginPath(); ctx.ellipse(1340, 780, 490, 160, 0, 0, TAU); ctx.fill();
  hop3q(k, 1340, 750, 640, 210, 180);
  // mép đất phía trước che chân hộp
  ctx.fillStyle = '#4a3624'; ctx.beginPath(); ctx.moveTo(740, 1080); ctx.lineTo(740, 895); ctx.quadraticCurveTo(1340, 975, 1920, 880); ctx.lineTo(1920, 1080); ctx.closePath(); ctx.fill();
  // rễ khế từ gốc bò qua nắp, ôm các góc hộp như ngón tay
  re(k, [[1760, 600], [1330, 450], [1050, 700], [1000, 790], [1040, 930]], 44);
  re(k, [[1780, 640], [1560, 560], [1450, 760], [1430, 840], [1460, 940]], 36);
  re(k, [[1790, 680], [1700, 700], [1680, 800], [1670, 870], [1710, 930]], 34);
  re(k, [[1560, 545], [1290, 535], [1160, 620], [1110, 680], [1100, 790]], 20);
  
  shade(k, 0.5, [{ x: 1340, y: 660, r: 760, warm: 1 }], { vig: 0.38 });
  sepia(k, 0.45);
  title(k, 'ÔNG GIẤU GÌ', 'TRONG HỘP SẮT?');
}

// Vòng bạc trẻ con nhìn chếch: dày, bóng, hai quả chuông to ở dưới. Tâm (x, y), bán kính ngang r.
function vong(k, x, y, r) {
  const { ctx } = k, ry = r * 0.58, bw = r * 0.15;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.08);
  ctx.save(); ctx.filter = 'blur(18px)'; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = bw * 1.3; ctx.beginPath(); ctx.ellipse(24, 46, r, ry, 0, 0, TAU); ctx.stroke(); ctx.restore();
  // bề dày (mặt trong phía xa)
  ctx.strokeStyle = '#1a1612'; ctx.lineWidth = bw + 10; ctx.beginPath(); ctx.ellipse(0, bw * 0.55, r, ry, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#7a7e86'; ctx.lineWidth = bw; ctx.stroke();
  // mặt trên
  const g = ctx.createLinearGradient(-r, -ry, r, ry); g.addColorStop(0, '#f4f6f8'); g.addColorStop(0.45, '#b4bac2'); g.addColorStop(0.7, '#8e949c'); g.addColorStop(1, '#e6eaee');
  ctx.strokeStyle = '#1a1612'; ctx.lineWidth = bw + 10; ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = g; ctx.lineWidth = bw; ctx.stroke();
  // vết xỉn đen còn sót + hoa văn chấm + vệt bóng
  ctx.save(); ctx.lineWidth = bw * 0.7; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(40,38,36,0.55)';
  for (const [a0, a1] of [[0.15, 0.5], [2.6, 2.95], [3.9, 4.15]]) { ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, a0, a1); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = 'rgba(60,62,66,0.7)'; for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * ry, bw * 0.12, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = bw * 0.22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(0, 0, r - bw * 0.15, ry - bw * 0.15, 0, 3.6, 4.5); ctx.stroke();
  // hai quả chuông
  for (const a of [Math.PI * 0.4, Math.PI * 0.6]) {
    const bx = Math.cos(a) * r, by = Math.sin(a) * ry + bw * 0.5, br = r * 0.12;
    ctx.strokeStyle = '#1a1612'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(bx, by + br * 0.35, br * 0.28, br * 0.4, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = '#c8ccd2'; ctx.lineWidth = 4; ctx.stroke();
    const cy = by + br * 1.45, gb = ctx.createRadialGradient(bx - br * 0.35, cy - br * 0.4, br * 0.1, bx, cy, br);
    gb.addColorStop(0, '#ffffff'); gb.addColorStop(0.5, '#c4c9d0'); gb.addColorStop(1, '#7e848c');
    ctx.fillStyle = gb; ctx.strokeStyle = '#1a1612'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(bx, cy, br, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx - br * 0.6, cy + br * 0.2); ctx.lineTo(bx + br * 0.6, cy + br * 0.2); ctx.stroke();
    ctx.fillStyle = '#1a1612'; ctx.beginPath(); ctx.arc(bx, cy + br * 0.55, br * 0.14, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

// A (mẫu chính): chiếc vòng bạc trẻ con hai quả chuông trên gói vải điều bạc màu, mặt trong khắc "LƯƠNG AN".
export function a(k) {
  const { ctx } = k;
  ctx.fillStyle = '#5a201a'; ctx.fillRect(0, 0, 1920, 1080);
  // nếp vải: dải sáng tối mềm
  for (const [x1, y1, x2, y2, dark] of [[900, 0, 1180, 1080, 1], [1500, 0, 1380, 1080, 0], [1700, 0, 1900, 1080, 1], [1200, 0, 1000, 1080, 0]]) {
    ctx.strokeStyle = dark ? 'rgba(40,10,8,0.55)' : 'rgba(170,80,60,0.35)'; ctx.lineWidth = dark ? 46 : 30; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.bezierCurveTo(x1 + 120, 360, x2 - 120, 720, x2, y2); ctx.stroke();
  }
  vong(k, 1390, 440, 400);
  shade(k, 0.6, [{ x: 1390, y: 520, r: 720, warm: 1 }], { vig: 0.45 });
  k.text('LƯƠNG AN', 1390, 430, { size: 104, font: 'title', color: '#eef0f2', outline: '#1a1612', outlineWidth: 10 });
  sepia(k, 0.45);
  title(k, 'CÁI TÊN NÀY', 'LÀ CỦA AI?');
}

// Ngôi mộ đất nhỏ không bia: chân tại (x, y), rộng w, cao h. Có mấy chân hương cũ và cỏ mọc quanh chân.
function moDat(k, x, y, w, h) {
  const { ctx } = k, L = '#22180f';
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.ellipse(x, y + 6, w * 0.56, h * 0.18, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.bezierCurveTo(x - w * 0.4, y - h * 1.3, x + w * 0.4, y - h * 1.3, x + w / 2, y); ctx.closePath();
  ctx.fillStyle = '#5e4c34'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = L; ctx.stroke();
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(150,124,84,0.55)'; ctx.beginPath(); ctx.ellipse(x - w * 0.06, y - h * 0.95, w * 0.34, h * 0.32, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(40,30,20,0.4)'; ctx.beginPath(); ctx.ellipse(x + (k.rand(i + 970) - 0.5) * w * 0.8, y - k.rand(i + 971) * h * 0.8, 14, 7, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
  // cỏ mọc thành khóm quanh chân mộ
  ctx.lineCap = 'round';
  for (let j = 0; j < 9; j++) {
    const gx = x - w * 0.5 + (j + 0.3) * w / 9, gy = y - Math.sin(Math.PI * (j + 0.3) / 9) * h * 0.25 + 4;
    for (let i = 0; i < 5; i++) { const dx = (i - 2) * 7, hh = 26 + k.rand(j * 7 + i + 980) * 26; ctx.strokeStyle = '#1e2414'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(gx + dx, gy); ctx.quadraticCurveTo(gx + dx * 1.6, gy - hh * 0.6, gx + dx * 2.4, gy - hh); ctx.stroke(); ctx.strokeStyle = '#56683a'; ctx.lineWidth = 4; ctx.stroke(); }
  }
  // chân hương cũ cắm lổn nhổn
  ctx.strokeStyle = '#8a3a30'; ctx.lineWidth = 5; for (const dx of [-110, -96, 92, 104, 118]) { ctx.beginPath(); ctx.moveTo(x + dx, y - h * 0.9); ctx.lineTo(x + dx + (dx > 0 ? 6 : -6), y - h * 0.9 - 40); ctx.stroke(); }
}
// Ba nén hương mới cháy non nửa: chân tại (x, y), đầu đỏ rực là nguồn sáng, khói mềm bay lên.
function huong3(k, x, y) {
  const { ctx } = k, t = k.gt ?? 0, tips = [];
  [-32, 0, 32].forEach((dx, i) => {
    const a = dx * 0.0035, hx = x + dx, L1 = 120, L2 = 210;
    const mx = hx + Math.sin(a) * L1, my = y - L1, tx = hx + Math.sin(a) * (L1 + L2), ty = y - L1 - L2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1a0e0a'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(hx, y); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(hx, y); ctx.lineTo(mx, my); ctx.stroke();
    ctx.strokeStyle = '#7a5a3e'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(tx, ty); ctx.stroke();
    tips.push([tx, ty, i]);
  });
  // khói
  for (const [tx, ty, i] of tips) for (const [lw, col] of [[16, 'rgba(210,214,224,0.10)'], [4, 'rgba(225,228,236,0.38)']]) {
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(tx, ty);
    for (let j = 1; j < 16; j++) ctx.lineTo(tx + Math.sin(t * 1.3 + j * 0.55 + i * 1.7) * 6 * j * 0.6 + (i - 1) * j * 4, ty - j * 26);
    ctx.stroke();
  }
  // đầu hương đỏ rực
  for (const [tx, ty] of tips) {
    const gl = ctx.createRadialGradient(tx, ty, 0, tx, ty, 120); gl.addColorStop(0, 'rgba(255,160,70,0.95)'); gl.addColorStop(0.3, 'rgba(255,120,40,0.4)'); gl.addColorStop(1, 'rgba(255,100,40,0)');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(tx, ty, 120, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff1c8'; ctx.beginPath(); ctx.arc(tx, ty, 11, 0, TAU); ctx.fill();
  }
}

// C: ngôi mộ nhỏ không bia lúc trời chưa sáng, ba nén hương đã cháy non nửa (đầu hương là nguồn sáng duy nhất).
export function c(k) {
  const { ctx } = k;
  const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#05070c'); g.addColorStop(0.55, '#0e1420'); g.addColorStop(1, '#34405a'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  // bụi tre đầu nghĩa địa (bóng đen bên phải)
  ctx.strokeStyle = '#0a0c10'; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const x = 1720 + i * 24; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x, 700); ctx.quadraticCurveTo(x - 20 + i * 4, 420, x - 120 + i * 26, 180 + k.rand(i + 50) * 120); ctx.stroke(); }
  ctx.fillStyle = '#0a0c10'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.ellipse(1600 + k.rand(i + 60) * 340, 200 + k.rand(i + 61) * 460, 46, 14, -0.6 + k.rand(i + 62), 0, TAU); ctx.fill(); }
  // mộ xây họ Đỗ phía sau (bóng)
  ctx.fillStyle = '#0b0c10';
  for (const [x, w, h] of [[860, 240, 70], [1560, 200, 60]]) { ctx.fillRect(x, 690 - h, w, h); ctx.fillRect(x - 12, 690 - h - 12, w + 24, 16); const sx = x + w / 2; ctx.beginPath(); ctx.moveTo(sx - 40, 690 - h); ctx.lineTo(sx - 40, 690 - h - 70); ctx.quadraticCurveTo(sx, 690 - h - 110, sx + 40, 690 - h - 70); ctx.lineTo(sx + 40, 690 - h); ctx.closePath(); ctx.fill(); }
  // đất nghĩa địa
  ctx.fillStyle = '#1a1610'; ctx.beginPath(); ctx.moveTo(0, 690); ctx.quadraticCurveTo(960, 660, 1920, 695); ctx.lineTo(1920, 1080); ctx.lineTo(0, 1080); ctx.closePath(); ctx.fill();
  moDat(k, 1350, 990, 780, 210);
  huong3(k, 1350, 800);
  k.fog({ y: 960, alpha: 0.12 });
  shade(k, 0.45, [{ x: 1350, y: 600, r: 760, warm: 1 }], { vig: 0.4 });
  sepia(k, 0.45);
  title(k, 'AI NẰM DƯỚI', 'MỘ KHÔNG TÊN?');
}
