// Thumbnail Cúng Cô Hồn | Năm Nào Bà Tôi Cũng Nấu Dư Một Bát Cháo — 16:9 1920×1080, vẽ thẳng (không qua doc()).
// Từ khoá CÚNG CÔ HỒN (AMBER) + MỘT câu hỏi 2 dòng (PAPER) bên trái; nền tối, một nguồn sáng ấm, một điểm nhìn.
// Nhân vật lấy từ chung.js của tập (BA, beAoNau — thằng bé áo nâu vá vai kẻ ô xanh) cho khớp video; đạo cụ vẽ to ngay trong file
// để đọc được ở cỡ 320×180. Không vẽ ma, không lộ cú lật (Ất Dậu 1945, bát cháo của em).
// A: thằng bé áo nâu vá vai kẻ ô xanh ngồi dưới gầm mâm cúng, bưng bát cháo trắng, ngẩng lên gọi; bà đứng nhìn sững sờ — hook ("chị").
// B: đêm, đầu ngõ, bát sành mẻ miệng đầy cháo trắng bốc hơi trên ghế đẩu dưới đèn đường, thìa đặt ngang miệng bát.
// C: cận hai bát sạch trơn trên ghế đẩu, hai thìa nằm sát nhau — s41 (2026).
import { PAPER, AMBER, shade } from '/channel/nhan-gian.js';
import { doll, sepia } from '/channel/nhan-gian-doll.js';
import { BA, beAoNau } from '/videos/178-cung-co-hon-bat-chao-du/chung.js';
export const style = 'clean';
const TAU = Math.PI * 2, LINE = '#2c1f17';

// ---------- chữ ----------
function panel(k, w = 1000) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(6,6,10,0.92)'); g.addColorStop(0.65, 'rgba(6,6,10,0.55)'); g.addColorStop(1, 'rgba(6,6,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, 1080); }
function fit(k, lines, size, maxW) { const w = Math.max(...lines.map((l) => k.text(l, 0, 0, { size, font: 'title', p: 0 }).w)); return w > maxW ? Math.floor(size * maxW / w) : size; }
function title(k, l1, l2, o = {}) {
  panel(k, o.panel ?? 1000);
  const ks = fit(k, ['CÚNG CÔ HỒN'], o.kSize ?? 140, o.kW ?? 860);
  k.text('CÚNG CÔ HỒN', 60, o.kY ?? 140, { size: ks, font: 'title', align: 'left', color: AMBER, outline: '#000', outlineWidth: 14 });
  const s = fit(k, [l1, l2], o.qSize ?? 116, o.qW ?? 800), y = o.qY ?? 430;
  k.text(l1, 60, y, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 12 });
  k.text(l2, 60, y + s * 1.22, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 12 });
}

// ---------- hình phụ ----------
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const glow = (ctx, x, y, r, col, a = 1) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };

// BÁT (nhìn chếch từ trên). (x, y) tâm miệng bát, s = 1 → miệng rộng 120px. o.view = tỉ lệ dẹt của miệng (0.3–0.45).
// o.kind 'sanh' (sành men ngả vàng, rạn men) | 'su' (sứ trắng chỉ xanh); o.chip mẻ miệng; o.fill 'chao' | 'clean'.
function bat(k, x, y, s = 1, o = {}) {
  const { ctx } = k, rx = 60 * s, ry = rx * (o.view ?? 0.36), d = 46 * s, lw = Math.max(2.5, 3.6 * s);
  const sanh = o.kind !== 'su', body = sanh ? '#c4a062' : '#ece8dc', inner = sanh ? '#d9bd84' : '#f6f3ea';
  // bóng đổ
  ctx.save(); ctx.filter = `blur(${7 * s}px)`; ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.beginPath(); ctx.ellipse(x + 10 * s, y + d + 2 * s, rx * 0.8, ry * 0.6, 0, 0, TAU); ctx.fill(); ctx.restore();
  // thân bát
  const shape = () => { ctx.moveTo(x - rx, y); ctx.bezierCurveTo(x - rx * 0.98, y + d * 0.75, x - rx * 0.5, y + d * 0.95, x - rx * 0.36, y + d * 0.97); ctx.lineTo(x - rx * 0.33, y + d * 1.1); ctx.lineTo(x + rx * 0.33, y + d * 1.1); ctx.lineTo(x + rx * 0.36, y + d * 0.97); ctx.bezierCurveTo(x + rx * 0.5, y + d * 0.95, x + rx * 0.98, y + d * 0.75, x + rx, y); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI, true); ctx.closePath(); };
  P(ctx, body, lw, shape);
  ctx.save(); ctx.beginPath(); shape(); ctx.clip();
  const bg = ctx.createLinearGradient(x - rx, 0, x + rx, 0); bg.addColorStop(0, 'rgba(255,240,210,0.3)'); bg.addColorStop(0.3, 'rgba(255,240,210,0.06)'); bg.addColorStop(1, 'rgba(20,10,0,0.45)'); ctx.fillStyle = bg; ctx.fillRect(x - rx, y - ry, rx * 2, d * 1.3 + ry);
  if (sanh) { // men chảy loang, rạn men, chân bát mộc
    ctx.fillStyle = 'rgba(130,86,30,0.22)'; for (let i = 0; i < 9; i++) { const px = x - rx * 0.9 + k.rand(i + 70) * rx * 1.8; ctx.beginPath(); ctx.ellipse(px, y + ry * 0.6 + d * (0.2 + k.rand(i + 71) * 0.35), 5 * s, 11 * s, 0, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(80,50,20,0.35)'; ctx.lineWidth = 1.2 * s; for (let i = 0; i < 14; i++) { const px = x - rx * 0.85 + k.rand(i + 90) * rx * 1.7, py = y + ry * 0.7 + k.rand(i + 91) * d * 0.6; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (k.rand(i + 92) - 0.5) * 16 * s, py + 6 * s); ctx.lineTo(px + (k.rand(i + 93) - 0.5) * 14 * s, py + 12 * s); ctx.stroke(); }
    ctx.fillStyle = '#8a6a44'; ctx.fillRect(x - rx, y + d * 0.96, rx * 2, d * 0.3);
  } else { ctx.strokeStyle = '#3e62a0'; ctx.lineWidth = 3.5 * s; ctx.beginPath(); ctx.ellipse(x, y + 5 * s, rx * 0.995, ry * 1.02, 0, 0.12, Math.PI - 0.12); ctx.stroke(); ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(x - rx * 0.36, y + d * 0.93); ctx.lineTo(x + rx * 0.36, y + d * 0.93); ctx.stroke(); }
  ctx.restore();
  // lòng bát
  P(ctx, inner, lw, () => ctx.ellipse(x, y, rx, ry, 0, 0, TAU));
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx * 0.95, ry * 0.9, 0, 0, TAU); ctx.clip();
  if (o.fill === 'chao') {
    P(ctx, '#f4f0e6', 0, () => ctx.ellipse(x, y + ry * 0.12, rx * 0.95, ry * 0.85, 0, 0, TAU));
    ctx.fillStyle = 'rgba(205,195,175,0.7)'; for (let i = 0; i < 46; i++) { const a = k.rand(i + 30) * TAU, r = Math.sqrt(k.rand(i + 31)); ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * r * rx * 0.82, y + ry * 0.12 + Math.sin(a) * r * ry * 0.7, 3.4 * s, 1.7 * s, k.rand(i + 32) * 3, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.ellipse(x - rx * 0.3, y - ry * 0.1, rx * 0.28, ry * 0.22, 0, 0, TAU); ctx.fill();
  } else { // sạch trơn: vách sau sáng, đáy lòng bát một vòng tròn, men bóng
    const ig = ctx.createLinearGradient(0, y - ry, 0, y + ry); ig.addColorStop(0, sanh ? '#f4e6c2' : '#ffffff'); ig.addColorStop(0.5, sanh ? '#e0c690' : inner); ig.addColorStop(1, sanh ? '#9a7842' : '#bdb8ac'); ctx.fillStyle = ig; ctx.fillRect(x - rx, y - ry, rx * 2, ry * 2);
    ctx.strokeStyle = sanh ? 'rgba(110,80,36,0.55)' : 'rgba(140,140,130,0.5)'; ctx.lineWidth = 2.5 * s; ctx.beginPath(); ctx.ellipse(x, y + ry * 0.3, rx * 0.36, ry * 0.36, 0, 0, TAU); ctx.stroke();
    ctx.fillStyle = sanh ? 'rgba(120,88,40,0.25)' : 'rgba(150,150,140,0.18)'; ctx.beginPath(); ctx.ellipse(x, y + ry * 0.3, rx * 0.36, ry * 0.36, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.filter = `blur(${4 * s}px)`; ctx.fillStyle = sanh ? 'rgba(90,60,24,0.3)' : 'rgba(90,90,80,0.18)'; ctx.beginPath(); ctx.ellipse(x - rx * 0.7, y + ry * 0.05, rx * 0.3, ry * 0.75, 0, 0, TAU); ctx.fill(); ctx.restore(); // vách trong khuất sáng
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.ellipse(x + rx * 0.28, y - ry * 0.45, rx * 0.2, ry * 0.12, -0.1, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + rx * 0.52, y - ry * 0.3, rx * 0.05, ry * 0.06, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // hơi nóng bốc (ba sợi khói mềm)
  if (o.steam) { ctx.save(); ctx.lineCap = 'round'; ctx.filter = `blur(${3 * s}px)`; for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(255,250,240,${0.42 - i * 0.08})`; ctx.lineWidth = 8 * s; ctx.beginPath(); const sx = x - 26 * s + i * 26 * s; ctx.moveTo(sx, y + 4 * s); ctx.bezierCurveTo(sx - 16 * s, y - 26 * s, sx + 18 * s, y - 48 * s, sx + 2 * s, y - 80 * s); ctx.stroke(); } ctx.restore(); }
  // vành miệng có độ dày
  P(ctx, null, lw, () => ctx.ellipse(x, y, rx, ry, 0, 0, TAU));
  ctx.strokeStyle = sanh ? 'rgba(120,86,40,0.6)' : 'rgba(150,150,140,0.6)'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.ellipse(x, y, rx * 0.95, ry * 0.9, 0, 0, TAU); ctx.stroke();
  // mẻ miệng: một miếng khuyết nhỏ ở vành trước bên trái — vành bị cắn mất một khấc, lộ xương sành mộc
  if (o.chip) {
    const a0 = 2.25, cx = x + Math.cos(a0) * rx, cy = y + Math.sin(a0) * ry, w = 11 * s;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.25);
    P(ctx, '#7e5e3c', lw * 0.7, () => { ctx.moveTo(-w, -2 * s); ctx.lineTo(-w * 0.4, 5 * s); ctx.lineTo(w * 0.5, 6 * s); ctx.lineTo(w, -1 * s); ctx.quadraticCurveTo(0, -5 * s, -w, -2 * s); ctx.closePath(); });
    ctx.fillStyle = 'rgba(255,230,190,0.5)'; ctx.beginPath(); ctx.moveTo(-w * 0.6, 0); ctx.lineTo(-w * 0.2, 4 * s); ctx.lineTo(w * 0.3, 4 * s); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}
// THÌA NHÔM đặt ngang miệng bát: (x0, y0) đầu cán → (x1, y1) tâm lòng thìa. s cỡ.
function thia(k, x0, y0, x1, y1, s = 1) {
  const { ctx } = k, a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
  ctx.save(); ctx.filter = `blur(${5 * s}px)`; ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(0, 6 * s, L, 10 * s, 5 * s); ctx.fill(); ctx.restore();
  P(ctx, '#b9bcbc', 3 * s, () => { ctx.moveTo(0, -5 * s); ctx.lineTo(L - 30 * s, -4 * s); ctx.lineTo(L - 30 * s, 4 * s); ctx.lineTo(0, 5 * s); ctx.quadraticCurveTo(-8 * s, 0, 0, -5 * s); });
  P(ctx, '#c9cccc', 3 * s, () => ctx.ellipse(L, 0, 34 * s, 19 * s, 0, 0, TAU));
  P(ctx, '#8e9292', 0, () => ctx.ellipse(L + 3 * s, 2 * s, 24 * s, 12 * s, 0, 0, TAU));
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.ellipse(L - 12 * s, -6 * s, 9 * s, 3.5 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(4 * s, -3 * s, L - 40 * s, 2 * s);
  ctx.restore();
}
// GHẾ ĐẨU gỗ (nhìn chếch từ trên). (x, yS) tâm mép trước mặt ghế, chân chạm sàn ở yF. s = 1 → mặt ghế rộng 300px.
// Trả về { top: [x0, y0, x1, y1] } vùng mặt ghế để đặt đồ.
function ghe(k, x, yS, yF, s = 1) {
  const { ctx } = k, w = 150 * s, dp = 84 * s, ins = 22 * s, th = 24 * s, lw = 4.5 * s, leg = 24 * s;
  const wood = '#6e4628', dark = '#3a2414', ink = '#160d06';
  // bóng ghế trên sàn
  ctx.save(); ctx.filter = `blur(${14 * s}px)`; ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.beginPath(); ctx.ellipse(x + 20 * s, yF, w * 1.25, 40 * s, 0, 0, TAU); ctx.fill(); ctx.restore();
  // chân sau (xa, tối, ngắn hơn) + giằng sau
  for (const sg of [-1, 1]) P(ctx, dark, lw, () => { const tx = x + sg * (w - ins - 34 * s); ctx.moveTo(tx - leg / 2, yS - dp + th); ctx.lineTo(tx + leg / 2, yS - dp + th); ctx.lineTo(tx + sg * 18 * s + leg / 2, yF - 50 * s); ctx.lineTo(tx + sg * 18 * s - leg / 2, yF - 50 * s); ctx.closePath(); }, ink);
  P(ctx, dark, lw * 0.8, () => ctx.rect(x - w + 60 * s, yF - (yF - yS) * 0.42 - 46 * s, w * 2 - 120 * s, 14 * s), ink);
  // chân trước choãi ra
  for (const sg of [-1, 1]) {
    const tx = x + sg * (w - 30 * s);
    P(ctx, wood, lw, () => { ctx.moveTo(tx - leg / 2, yS + th - 2 * s); ctx.lineTo(tx + leg / 2, yS + th - 2 * s); ctx.lineTo(tx + sg * 26 * s + leg / 2 + 2 * s, yF); ctx.lineTo(tx + sg * 26 * s - leg / 2 - 2 * s, yF); ctx.closePath(); }, ink);
    ctx.strokeStyle = 'rgba(255,220,170,0.16)'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(tx - leg * 0.2, yS + th + 6 * s); ctx.lineTo(tx + sg * 24 * s - leg * 0.2, yF - 8 * s); ctx.stroke();
  }
  // giằng trước
  P(ctx, wood, lw * 0.8, () => ctx.rect(x - w + 44 * s, yF - (yF - yS) * 0.42, w * 2 - 88 * s, 16 * s), ink);
  // yếm dưới mặt ghế
  P(ctx, dark, lw * 0.8, () => ctx.rect(x - w + 18 * s, yS + th - 2 * s, w * 2 - 36 * s, 22 * s), ink);
  // mặt ghế: mặt trên (hình thang) + cạnh dày
  const top = () => { ctx.moveTo(x - w, yS); ctx.lineTo(x - w + ins, yS - dp); ctx.lineTo(x + w - ins, yS - dp); ctx.lineTo(x + w, yS); ctx.closePath(); };
  P(ctx, '#8e6038', lw, top, ink);
  ctx.save(); ctx.beginPath(); top(); ctx.clip();
  const tg = ctx.createLinearGradient(0, yS - dp, 0, yS); tg.addColorStop(0, 'rgba(0,0,0,0.2)'); tg.addColorStop(1, 'rgba(255,220,170,0.12)'); ctx.fillStyle = tg; ctx.fillRect(x - w, yS - dp, w * 2, dp);
  ctx.strokeStyle = 'rgba(50,28,12,0.4)'; ctx.lineWidth = 2.2 * s; for (let i = 0; i < 7; i++) { const yy = yS - dp + 6 * s + i * dp / 7; ctx.beginPath(); ctx.moveTo(x - w, yy); ctx.bezierCurveTo(x - w * 0.3, yy + 4 * s, x + w * 0.3, yy - 4 * s, x + w, yy + 2 * s); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(30,16,6,0.6)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(x - 4 * s, yS - dp); ctx.lineTo(x + 6 * s, yS); ctx.stroke(); // khe ghép hai tấm ván
  ctx.restore();
  P(ctx, wood, lw, () => ctx.rect(x - w, yS, w * 2, th), ink);
  ctx.fillStyle = 'rgba(255,225,180,0.22)'; ctx.fillRect(x - w + 4 * s, yS + 3 * s, w * 2 - 8 * s, 4 * s);
  return { top: [x - w + ins, yS - dp, x + w - ins, yS] };
}
// ĐÈN ĐƯỜNG trong hẻm: bóng tròn dưới chao tôn, treo trên cần sắt từ cột bên phải. (x, y) bóng đèn.
function denDuong(k, x, y, s = 1, poleX = null) {
  const { ctx } = k, px = poleX ?? x + 160 * s;
  P(ctx, '#24262a', 4 * s, () => ctx.rect(px - 14 * s, y - 90 * s, 28 * s, 1400), '#08090c');
  P(ctx, '#24262a', 4 * s, () => { ctx.moveTo(px, y - 70 * s); ctx.quadraticCurveTo(x + 60 * s, y - 100 * s, x, y - 40 * s); ctx.lineTo(x + 6 * s, y - 32 * s); ctx.quadraticCurveTo(x + 60 * s, y - 80 * s, px, y - 52 * s); ctx.closePath(); }, '#08090c');
  P(ctx, '#34363a', 4 * s, () => { ctx.moveTo(x - 56 * s, y); ctx.quadraticCurveTo(x, y - 52 * s, x + 56 * s, y); ctx.closePath(); }, '#08090c');
  // quầng đèn + chùm sáng hắt xuống
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const cg = ctx.createLinearGradient(0, y, 0, y + 900 * s); cg.addColorStop(0, 'rgba(255,185,95,0.22)'); cg.addColorStop(1, 'rgba(255,185,95,0)');
  ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(x - 50 * s, y + 4 * s); ctx.lineTo(x + 50 * s, y + 4 * s); ctx.lineTo(x + 330 * s, y + 900 * s); ctx.lineTo(x - 330 * s, y + 900 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
  glow(ctx, x, y + 8 * s, 240 * s, 'rgba(255,190,100,A)', 0.6);
  P(ctx, '#fff2cc', 0, () => ctx.ellipse(x, y + 8 * s, 24 * s, 14 * s, 0, 0, TAU));
  // côn trùng bay quanh đèn
  ctx.fillStyle = 'rgba(255,230,180,0.8)'; for (let i = 0; i < 10; i++) { const a = k.rand(i + 400) * TAU, r = (40 + k.rand(i + 401) * 110) * s; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y + 20 * s + Math.sin(a) * r * 0.6, 2.2 * s, 0, TAU); ctx.fill(); }
}

// ---------- đồ cúng (to, đọc được ở cỡ nhỏ) ----------
function nhang(k, x, y, s = 1) { // bát hương + ba nén nhang cháy, khói cuộn
  const { ctx } = k;
  P(ctx, '#8a3a2a', 4, () => { ctx.moveTo(x - 46 * s, y - 50 * s); ctx.quadraticCurveTo(x - 46 * s, y, x - 30 * s, y); ctx.lineTo(x + 30 * s, y); ctx.quadraticCurveTo(x + 46 * s, y, x + 46 * s, y - 50 * s); ctx.closePath(); });
  P(ctx, '#d8c8a0', 4, () => ctx.ellipse(x, y - 50 * s, 46 * s, 10 * s, 0, 0, TAU));
  for (const [dx, ang] of [[-12, -0.14], [0, 0], [12, 0.14]]) {
    const tx = x + dx * s + Math.sin(ang) * 150 * s, ty = y - 50 * s - Math.cos(ang) * 150 * s;
    ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(x + dx * s, y - 50 * s); ctx.lineTo(tx, ty); ctx.stroke();
    P(ctx, '#ff6a2a', 0, () => ctx.arc(tx, ty, 5 * s, 0, TAU)); glow(ctx, tx, ty, 22 * s, 'rgba(255,120,60,A)', 0.8);
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(220,220,230,0.2)'; ctx.lineWidth = 7 * s; ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.bezierCurveTo(tx - 40 * s + dx * 2, ty - 80 * s, tx + 50 * s, ty - 140 * s, tx + dx * 3 * s, ty - 230 * s); ctx.bezierCurveTo(tx - 40 * s, ty - 300 * s, tx + 30 * s, ty - 350 * s, tx + 10 * s, ty - 420 * s); ctx.stroke(); ctx.restore();
  }
}
function nen(k, x, y, s = 1) { // nến đỏ
  const { ctx } = k;
  P(ctx, '#b8322a', 4, () => ctx.rect(x - 13 * s, y - 90 * s, 26 * s, 90 * s));
  ctx.fillStyle = 'rgba(255,200,160,0.25)'; ctx.fillRect(x - 9 * s, y - 88 * s, 6 * s, 84 * s);
  ctx.strokeStyle = '#1a1410'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(x, y - 90 * s); ctx.lineTo(x, y - 100 * s); ctx.stroke();
  glow(ctx, x, y - 112 * s, 130 * s, 'rgba(255,180,80,A)', 0.6);
  P(ctx, '#ffd27a', 0, () => { ctx.moveTo(x, y - 140 * s); ctx.quadraticCurveTo(x + 14 * s, y - 108 * s, x, y - 98 * s); ctx.quadraticCurveTo(x - 14 * s, y - 108 * s, x, y - 140 * s); });
  P(ctx, '#fff6d8', 0, () => ctx.ellipse(x, y - 108 * s, 5 * s, 9 * s, 0, 0, TAU));
}
function mia(k, x, y, s = 1) { // đĩa khúc mía tím, đầu cắt lộ ruột vàng nhạt, đốt mía
  const { ctx } = k;
  P(ctx, '#d8d0c0', 4, () => ctx.ellipse(x, y, 120 * s, 22 * s, 0, 0, TAU));
  for (const [dx, dy, r] of [[-62, -22, -0.1], [0, -26, 0.05], [62, -20, -0.06], [-32, -50, 0.1], [34, -52, -0.08], [0, -76, 0.02]]) {
    ctx.save(); ctx.translate(x + dx * s, y + dy * s); ctx.rotate(r);
    P(ctx, '#4a2438', 4, () => ctx.roundRect(-58 * s, -14 * s, 116 * s, 28 * s, 6 * s));
    ctx.fillStyle = 'rgba(255,200,230,0.16)'; ctx.fillRect(-54 * s, -10 * s, 108 * s, 6 * s);
    ctx.strokeStyle = '#c8b070'; ctx.lineWidth = 3 * s; for (const nx of [-18, 28]) { ctx.beginPath(); ctx.moveTo(nx * s, -14 * s); ctx.lineTo(nx * s, 14 * s); ctx.stroke(); }
    P(ctx, '#efe2b0', 3, () => ctx.ellipse(58 * s, 0, 6 * s, 13 * s, 0, 0, TAU));
    ctx.restore();
  }
}
function banhIn(k, x, y, s = 1) { // đĩa bánh in trắng hồng xếp tháp, in hoa
  const { ctx } = k;
  P(ctx, '#d8d0c0', 4, () => ctx.ellipse(x, y, 110 * s, 20 * s, 0, 0, TAU));
  [[-64, 0], [0, 0], [64, 0], [-32, -40], [32, -40], [0, -80]].forEach(([dx, dy], i) => {
    const bx = x + dx * s, by = y - 12 * s + dy * s;
    P(ctx, i % 2 ? '#f0c8d0' : '#f2ece0', 3.5, () => ctx.roundRect(bx - 30 * s, by - 36 * s, 60 * s, 38 * s, 8 * s));
    ctx.strokeStyle = 'rgba(180,90,110,0.6)'; ctx.lineWidth = 2.5 * s; ctx.beginPath(); ctx.arc(bx, by - 17 * s, 9 * s, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx - 9 * s, by - 17 * s); ctx.lineTo(bx + 9 * s, by - 17 * s); ctx.moveTo(bx, by - 26 * s); ctx.lineTo(bx, by - 8 * s); ctx.stroke();
  });
}
// Phông ngõ đêm: tường nhà ống mái tôn, cửa gỗ đóng, mặt ngõ xi măng, dây điện.
function ngo(k, o = {}) {
  const { ctx } = k, fy = o.floor ?? 960;
  const sky = ctx.createLinearGradient(0, 0, 0, 300); sky.addColorStop(0, '#0a0e18'); sky.addColorStop(1, '#1a2030'); ctx.fillStyle = sky; ctx.fillRect(0, 0, 1920, 1080);
  const walls = [[0, 160, 560, '#4a4036'], [560, 120, 520, '#40443e'], [1080, 140, 480, '#4a3e34'], [1560, 100, 400, '#3e423c']];
  for (const [x0, y0, w, c] of walls) {
    P(ctx, c, 0, () => ctx.rect(x0, y0, w, fy - y0));
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, fy - y0); ctx.clip();
    ctx.filter = 'blur(18px)'; ctx.fillStyle = 'rgba(0,0,0,0.16)'; for (let i = 0; i < 5; i++) { const sx = x0 + k.rand(x0 + i) * w; ctx.beginPath(); ctx.ellipse(sx, y0 + 70, 30 + k.rand(i) * 50, 140 + k.rand(i + 9) * 160, 0, 0, TAU); ctx.fill(); } // vệt ố mưa chảy từ mái
    ctx.filter = 'none'; ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x0, fy - 60, w, 60); // chân tường
    ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(x0 + w - 6, y0, 6, fy - y0);
    P(ctx, '#2c2e30', 4, () => { ctx.moveTo(x0 - 10, y0 + 40); ctx.lineTo(x0 + w + 10, y0 + 40); ctx.lineTo(x0 + w + 10, y0); ctx.lineTo(x0 - 10, y0 - 20); ctx.closePath(); }, '#0c0d10');
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; for (let xx = x0; xx < x0 + w; xx += 22) { ctx.beginPath(); ctx.moveTo(xx, y0 - 16); ctx.lineTo(xx, y0 + 40); ctx.stroke(); }
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(x0, y0 + 40, w, 26);
  }
  for (const [x0, w] of o.doors ?? [[700, 260]]) { P(ctx, '#2e2016', 5, () => ctx.rect(x0, fy - 520, w, 520), '#120c08'); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 + w / 2, fy - 520); ctx.lineTo(x0 + w / 2, fy); ctx.stroke(); for (const yy of [fy - 440, fy - 200]) { ctx.strokeRect(x0 + 20, yy, w / 2 - 40, 140); ctx.strokeRect(x0 + w / 2 + 20, yy, w / 2 - 40, 140); } }
  const gg = ctx.createLinearGradient(0, fy, 0, 1080); gg.addColorStop(0, '#3a3632'); gg.addColorStop(1, '#24221f'); ctx.fillStyle = gg; ctx.fillRect(0, fy, 1920, 1080 - fy);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 3; for (const yy of [fy + 30, fy + 80]) { ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(1920, yy); ctx.stroke(); }
  ctx.strokeStyle = '#08090c'; ctx.lineWidth = 3.5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-20, 40 + i * 22); ctx.quadraticCurveTo(960, 120 + i * 30 + k.rand(i) * 40, 1940, 30 + i * 26); ctx.stroke(); }
}

// ---------- A: THẰNG BÉ DƯỚI GẦM MÂM CÚNG, BÀ ĐỨNG NHÌN ----------
export function a(k) {
  const { ctx } = k;
  ngo(k, { floor: 960, doors: [[640, 250]] });
  const X0 = 920, X1 = 1570, TY = 470, FY = 1010;
  // chân sau + giằng sau của bàn cúng
  for (const lx of [X0 + 60, X1 - 90]) P(ctx, '#2e1e12', 5, () => ctx.rect(lx, TY + 20, 26, FY - TY - 70), '#120c08');
  P(ctx, '#2e1e12', 4, () => ctx.rect(X0 + 70, FY - 150, X1 - X0 - 140, 18), '#120c08');
  // thằng bé ngồi xổm dưới gầm, nhìn nghiêng quay phải, cúi vào bát
  const bx = 1205, by = 1000, bh = 505, s = bh / 83.8, cut = 40 * 0.28;
  beAoNau(k, bx, by, bh, { view: 'side', action: 'kneel', face: 'calm', tilt: -9, talk: 0.7, shadow: false, arms: { r: [[6, 9], [14, 4]], l: [[7, 9], [15, 3]] }, lw: 1.3 });
  // bàn chân trần ló dưới vạt áo (ngồi xổm)
  ctx.save(); ctx.translate(bx, by); ctx.scale(s, s);
  P(ctx, '#9a6c48', 1.2, () => { ctx.moveTo(4, -3.5); ctx.quadraticCurveTo(9, -5, 15, -3.5); ctx.quadraticCurveTo(20, -2, 19.5, 0); ctx.lineTo(4, 0); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(60,36,20,0.6)'; ctx.lineWidth = 0.5; for (const tx of [16, 17.6]) { ctx.beginPath(); ctx.moveTo(tx, -2.2); ctx.lineTo(tx + 0.4, 0); ctx.stroke(); }
  ctx.restore();
  // bát cháo trắng hai tay bưng
  bat(k, bx + 17 * s, by + (-33 + cut) * s, 1.2, { kind: 'su', fill: 'chao', view: 0.34 });
  // mặt bàn + đồ cúng
  P(ctx, '#5a3a22', 5, () => ctx.rect(X0, TY, X1 - X0, 40), '#120c08');
  P(ctx, '#6e4a2c', 5, () => { ctx.moveTo(X0, TY); ctx.lineTo(X0 + 30, TY - 40); ctx.lineTo(X1 - 30, TY - 40); ctx.lineTo(X1, TY); ctx.closePath(); }, '#120c08');
  for (const lx of [X0 + 20, X1 - 50]) P(ctx, '#4a301c', 5, () => ctx.rect(lx, TY + 40, 30, FY - TY - 40), '#120c08');
  mia(k, 1060, TY - 22, 0.78);
  nhang(k, 1250, TY - 18, 0.9);
  banhIn(k, 1430, TY - 20, 0.82);
  bat(k, 1160, TY - 52, 0.62, { kind: 'su', fill: 'chao' });
  nen(k, X0 + 40, TY - 24, 0.8); nen(k, X1 - 40, TY - 24, 0.8);
  // bà đứng nhìn, sững sờ
  doll(k, 1712, 1150, 800, { ...BA, view: 'front', face: 'shock', look: -1, arms: 'down', shadow: false, lw: 1.25 });
  shade(k, 0.58, [{ x: 1250, y: 760, r: 700, warm: 1 }, { x: 1250, y: 420, r: 520 }, { x: 1700, y: 440, r: 380 }], { vig: 0.45 });
  sepia(k, 0.4);
  title(k, 'NÓ GỌI BÀ TÔI', 'LÀ CHỊ?');
}

// ---------- B: BÁT SÀNH TRÊN GHẾ ĐẨU ĐẦU NGÕ, ĐÈN ĐƯỜNG ----------
export function b(k) {
  const { ctx } = k;
  ngo(k, { floor: 860, doors: [[620, 240]] });
  denDuong(k, 1420, 120, 1.15, 1800);
  ghe(k, 1350, 820, 1220, 2.2);
  bat(k, 1340, 572, 3.2, { kind: 'sanh', chip: true, fill: 'chao', view: 0.4, steam: true });
  thia(k, 1145, 598, 1490, 556, 1.7);
  shade(k, 0.66, [{ x: 1360, y: 600, r: 780, warm: 1 }], { vig: 0.5 });
  sepia(k, 0.4);
  title(k, 'AI ĂN BÁT CHÁO', 'MỖI RẰM?');
}

// ---------- C: CẬN HAI BÁT SẠCH TRƠN, HAI THÌA SÁT NHAU ----------
export function c(k) {
  const { ctx } = k;
  const bg = ctx.createLinearGradient(0, 0, 0, 1080); bg.addColorStop(0, '#10141c'); bg.addColorStop(1, '#262420'); ctx.fillStyle = bg; ctx.fillRect(0, 0, 1920, 1080);
  // tường ngõ mờ phía sau + quầng đèn
  ctx.fillStyle = 'rgba(70,64,56,0.5)'; ctx.fillRect(0, 0, 1920, 560);
  glow(ctx, 1700, 80, 520, 'rgba(255,185,95,A)', 0.35);
  // mặt ghế đẩu cận (to, tràn khung dưới)
  const top = () => { ctx.moveTo(700, 1000); ctx.lineTo(860, 520); ctx.lineTo(1900, 520); ctx.lineTo(2060, 1000); ctx.closePath(); };
  P(ctx, '#8e6038', 7, top, '#160d06');
  ctx.save(); ctx.beginPath(); top(); ctx.clip();
  const tg = ctx.createLinearGradient(0, 520, 0, 1000); tg.addColorStop(0, 'rgba(0,0,0,0.3)'); tg.addColorStop(1, 'rgba(255,220,170,0.1)'); ctx.fillStyle = tg; ctx.fillRect(700, 520, 1400, 480);
  ctx.strokeStyle = 'rgba(50,28,12,0.4)'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { const yy = 545 + i * 52; ctx.beginPath(); ctx.moveTo(700, yy); ctx.bezierCurveTo(1100, yy + 14, 1500, yy - 14, 2060, yy + 6); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(30,16,6,0.6)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1380, 520); ctx.lineTo(1395, 1000); ctx.stroke();
  ctx.restore();
  P(ctx, '#6e4628', 7, () => ctx.rect(700, 1000, 1400, 90), '#160d06');
  bat(k, 1150, 610, 3.4, { kind: 'sanh', chip: true, fill: 'clean', view: 0.42 });
  bat(k, 1648, 610, 3.4, { kind: 'su', fill: 'clean', view: 0.42 });
  thia(k, 945, 636, 1352, 600, 1.8);
  thia(k, 1858, 636, 1446, 592, 1.8);
  shade(k, 0.56, [{ x: 1400, y: 660, r: 860, warm: 1 }], { vig: 0.5 });
  sepia(k, 0.4);
  title(k, 'RẰM NÀO CŨNG', 'SẠCH TRƠN?');
}
