// Thumbnail Tấm Gương | Bà Ngoại Tôi Không Cho Ai Gỡ Tấm Gương Đầu Giường — 16:9 1920×1080, vẽ thẳng (không qua doc()).
// Từ khoá TẤM GƯƠNG (AMBER) + MỘT câu hỏi 2 dòng (PAPER) bên trái; nền tối, một nguồn sáng, một vật làm điểm nhìn.
// Đạo cụ vẽ lại to, khối rõ hơn guong()/guongNhin()/goiEn() trong chung.js để đọc được ở cỡ 320×180.
// Không lộ cú lật (cuộc cãi nhau đêm 1983, ý nghĩa tấm gương); bóng người không mặt.
// A: trong gương có hai người nằm (bà quay lưng + bóng đen ở chỗ giữa), ánh chớp — video trả lời ở hook + s20–s29 ("chỗ của ông").
// B: gối thêu chim én lõm, ướt nước mặn ở chỗ giữa — lệ "chỗ giữa là chỗ của ông".
// C: bà nằm mở mắt nhìn vách, tấm gương sau lưng — s27–s29 (bà quay vào vách đợi ông nói nốt câu).
import { PAPER, AMBER, shade } from '/channel/nhan-gian.js';
import { doll, sepia } from '/channel/nhan-gian-doll.js';
import { BA } from '/videos/172-tam-guong-dau-giuong/chung.js';
export const style = 'clean';
const TAU = Math.PI * 2, LINE = '#2c1f17';

// ---------- chữ ----------
function panel(k, w = 1000) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(6,6,10,0.92)'); g.addColorStop(0.65, 'rgba(6,6,10,0.55)'); g.addColorStop(1, 'rgba(6,6,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, 1080); }
function fit(k, lines, size, maxW) { const w = Math.max(...lines.map((l) => k.text(l, 0, 0, { size, font: 'title', p: 0 }).w)); return w > maxW ? Math.floor(size * maxW / w) : size; }
function title(k, l1, l2, o = {}) {
  panel(k, o.panel ?? 1000);
  const ks = fit(k, ['TẤM GƯƠNG'], o.kSize ?? 150, o.kW ?? 1300);
  k.text('TẤM GƯƠNG', 60, o.kY ?? 140, { size: ks, font: 'title', align: 'left', color: AMBER, outline: '#000', outlineWidth: 14 });
  const s = fit(k, [l1, l2], o.qSize ?? 112, o.qW ?? 760), y = o.qY ?? 430;
  k.text(l1, 60, y, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 12 });
  k.text(l2, 60, y + s * 1.22, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 12 });
}

// ---------- hình phụ ----------
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
// Vách ván dọc (nhà làng biển), tối.
function vach(k, base = '#2a1d14', x0 = 0, x1 = 1920, y0 = 0, y1 = 1080, step = 120) {
  const { ctx } = k;
  ctx.fillStyle = base; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  for (let x = x0, i = 0; x < x1; x += step, i++) {
    ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.16)' : 'rgba(255,214,170,0.03)'; ctx.fillRect(x, y0, step, y1 - y0);
    ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + 4, y1); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 2;
  for (let i = 0; i < 40; i++) { const x = x0 + k.rand(i + 300) * (x1 - x0); ctx.beginPath(); ctx.moveTo(x, y0); for (let y = y0; y <= y1; y += 80) ctx.lineTo(x + Math.sin(y * 0.004 + i) * 5, y); ctx.stroke(); }
}
// Chim én bay (nhìn trên xuống, quay phải; f = -1 quay trái). Tâm (x, y), rộng ~150·s: cánh lưỡi liềm cong, đuôi chẻ dài.
function en(ctx, x, y, s, f, fill, line = LINE, lw = 4) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * f, s);
  P(ctx, fill, lw / s, () => {
    ctx.moveTo(58, 0); ctx.quadraticCurveTo(58, -16, 40, -16); ctx.quadraticCurveTo(28, -16, 18, -12);
    ctx.quadraticCurveTo(6, -62, -44, -96); ctx.quadraticCurveTo(-18, -54, -10, -12);
    ctx.lineTo(-26, -8); ctx.lineTo(-108, -38); ctx.lineTo(-54, 0); ctx.lineTo(-108, 38); ctx.lineTo(-26, 8);
    ctx.lineTo(-10, 12); ctx.quadraticCurveTo(-18, 54, -44, 96); ctx.quadraticCurveTo(6, 62, 18, 12);
    ctx.quadraticCurveTo(28, 16, 40, 16); ctx.quadraticCurveTo(58, 16, 58, 0); ctx.closePath();
  }, line);
  ctx.restore();
}

// ---------- KHUNG GƯƠNG gỗ mít chạm đôi chim én (to) ----------
// (x0, y0) góc trên trái, w × h, ar bán kính vòm. Trả về lòng gương { x, y, w, h, r }.
function khung(k, x0, y0, w, h, ar, o = {}) {
  const { ctx } = k, side = o.side ?? 66, top = o.top ?? 132;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20;
  P(ctx, '#6e4626', 6, () => ctx.roundRect(x0, y0, w, h, [ar, ar, 16, 16]), '#1a0f08'); ctx.restore();
  // vân gỗ + gờ trong
  ctx.save(); ctx.beginPath(); ctx.roundRect(x0, y0, w, h, [ar, ar, 16, 16]); ctx.clip();
  const wg = ctx.createLinearGradient(x0, 0, x0 + w, 0); wg.addColorStop(0, 'rgba(255,220,170,0.12)'); wg.addColorStop(0.5, 'rgba(0,0,0,0)'); wg.addColorStop(1, 'rgba(0,0,0,0.25)'); ctx.fillStyle = wg; ctx.fillRect(x0, y0, w, h);
  ctx.strokeStyle = 'rgba(40,20,8,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 18; i++) { const yy = y0 + 20 + i * (h / 18); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.bezierCurveTo(x0 + w * 0.3, yy + 14, x0 + w * 0.7, yy - 14, x0 + w, yy + 6); ctx.stroke(); }
  ctx.restore();
  const g = { x: x0 + side, y: y0 + top, w: w - side * 2, h: h - top - side, r: Math.max(20, ar - side * 0.6) };
  // gờ chỉ quanh lòng gương
  P(ctx, null, 10, () => ctx.roundRect(g.x - 14, g.y - 14, g.w + 28, g.h + 28, [g.r + 14, g.r + 14, 10, 10]), '#3e2414');
  P(ctx, null, 4, () => ctx.roundRect(g.x - 26, g.y - 26, g.w + 52, g.h + 52, [g.r + 26, g.r + 26, 14, 14]), 'rgba(230,180,120,0.35)');
  // hoa văn tròn chạm hai bên sườn
  for (let yy = g.y + 90; yy < y0 + h - 40; yy += 110) for (const xx of [x0 + side / 2 - 4, x0 + w - side / 2 + 4]) { P(ctx, '#5a3820', 4, () => ctx.arc(xx, yy, 17, 0, TAU), '#2a170b'); P(ctx, null, 3, () => ctx.arc(xx, yy, 7, 0, TAU), 'rgba(230,180,120,0.4)'); }
  // đôi chim én chạm nổi trên trán khung, chụm đầu vào nhau
  const cx = x0 + w / 2, cy = y0 + top * 0.5 + 6, es = o.en ?? 0.95;
  for (const f of [1, -1]) { en(ctx, cx - f * 118 * es, cy + 4, es, f, '#a8784a', '#22140a', 5); en(ctx, cx - f * 118 * es - 3, cy + 1, es * 0.9, f, 'rgba(255,220,170,0)', 'rgba(255,226,180,0.45)', 2); }
  P(ctx, '#b88a58', 4, () => ctx.arc(cx, cy + 6, 16, 0, TAU), '#22140a');
  return g;
}
// Lòng gương: clip + vẽ cảnh phản chiếu fn(), rồi tráng thuỷ cũ (đốm bạc, vệt sáng chéo).
function long(k, g, fn, o = {}) {
  const { ctx } = k;
  ctx.save(); ctx.beginPath(); ctx.roundRect(g.x, g.y, g.w, g.h, [g.r, g.r, 6, 6]); ctx.clip();
  fn();
  ctx.fillStyle = 'rgba(20,22,22,0.35)'; for (let i = 0; i < 22; i++) { const ex = k.rand(i + 900) < 0.5; ctx.beginPath(); ctx.arc(ex ? g.x + k.rand(i + 901) * 90 : g.x + g.w - k.rand(i + 901) * 90, g.y + k.rand(i + 902) * g.h, 5 + k.rand(i + 903) * 16, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = o.glint ?? 0.16; ctx.fillStyle = '#eef6f6';
  ctx.beginPath(); ctx.moveTo(g.x, g.y + g.h * 0.42); ctx.lineTo(g.x + g.w * 0.34, g.y); ctx.lineTo(g.x + g.w * 0.46, g.y); ctx.lineTo(g.x, g.y + g.h * 0.62); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.restore();
}

// ---------- NGƯỜI NẰM NGHIÊNG QUAY LƯNG (to): đầu bên trái, thân kéo sang phải, lưng hướng về người xem ----------
// (x, y) tâm đầu, R bán kính đầu. Bà: tóc bạc búi sau gáy, áo bà ba, chăn đắp từ hông. o.ghost: bóng đen một khối, không mặt, mờ nhoè.
function bodyPath(ctx, x, y, R, g) {
  const b = y + 1.02 * R;
  ctx.moveTo(x + 0.55 * R, b);
  ctx.quadraticCurveTo(x + 0.5 * R, y + 0.3 * R, x + 0.85 * R, y - 0.25 * R);                 // gáy
  ctx.quadraticCurveTo(x + 1.15 * R, y - (g ? 1.05 : 0.9) * R, x + 2.0 * R, y - (g ? 1.08 : 0.95) * R); // bờ vai
  ctx.quadraticCurveTo(x + 3.0 * R, y - 1.0 * R, x + 3.6 * R, y - 0.72 * R);                  // eo
  ctx.quadraticCurveTo(x + 4.6 * R, y - 1.3 * R, x + 5.5 * R, y - 0.95 * R);                  // hông
  ctx.quadraticCurveTo(x + 6.8 * R, y - 0.55 * R, x + 7.5 * R, y - 0.1 * R);                  // chân co
  ctx.quadraticCurveTo(x + 7.9 * R, y + 0.5 * R, x + 7.4 * R, b);
  ctx.closePath();
}
function namLung(k, x, y, R, o = {}) {
  const { ctx } = k;
  if (o.ghost) {
    ctx.save(); ctx.globalAlpha = o.alpha ?? 0.9; ctx.filter = `blur(${o.blur ?? 5}px)`; ctx.fillStyle = o.ink ?? '#06070b';
    ctx.beginPath(); bodyPath(ctx, x, y, R, true); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y, R * 0.98, R * 1.02, 0, 0, TAU); ctx.fill();
    ctx.restore();
    return;
  }
  // thân (áo bà ba)
  P(ctx, o.top ?? '#56626e', 5, () => bodyPath(ctx, x, y, R, false));
  ctx.strokeStyle = 'rgba(20,24,30,0.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 1.3 * R, y - 0.5 * R); ctx.quadraticCurveTo(x + 1.9 * R, y + 0.1 * R, x + 1.6 * R, y + 0.95 * R); ctx.stroke();
  // chăn đắp từ eo xuống chân
  P(ctx, o.blanket ?? '#7a4e48', 5, () => {
    ctx.moveTo(x + 2.6 * R, y + 1.02 * R); ctx.quadraticCurveTo(x + 2.4 * R, y - 0.2 * R, x + 2.9 * R, y - 0.98 * R);
    ctx.quadraticCurveTo(x + 3.4 * R, y - 0.9 * R, x + 3.65 * R, y - 0.82 * R);
    ctx.quadraticCurveTo(x + 4.6 * R, y - 1.42 * R, x + 5.55 * R, y - 1.07 * R);
    ctx.quadraticCurveTo(x + 6.9 * R, y - 0.65 * R, x + 7.62 * R, y - 0.12 * R);
    ctx.quadraticCurveTo(x + 8.05 * R, y + 0.5 * R, x + 7.55 * R, y + 1.02 * R); ctx.closePath();
  });
  ctx.strokeStyle = 'rgba(30,14,10,0.45)'; ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) { const bx = x + (3.6 + i * 1.3) * R; ctx.beginPath(); ctx.moveTo(bx, y - 0.9 * R); ctx.quadraticCurveTo(bx + 0.3 * R, y, bx - 0.1 * R, y + 0.95 * R); ctx.stroke(); }
  P(ctx, 'rgba(255,230,210,0.18)', 0, () => { ctx.moveTo(x + 2.6 * R, y + 1.0 * R); ctx.quadraticCurveTo(x + 2.4 * R, y - 0.2 * R, x + 2.9 * R, y - 0.98 * R); ctx.lineTo(x + 3.15 * R, y - 0.92 * R); ctx.quadraticCurveTo(x + 2.7 * R, y - 0.2 * R, x + 2.9 * R, y + 1.0 * R); ctx.closePath(); });
  // gáy
  P(ctx, o.skin ?? '#c89a74', 4, () => ctx.ellipse(x + 0.78 * R, y + 0.32 * R, 0.32 * R, 0.36 * R, 0.2, 0, TAU));
  // tai trên (bà nằm nghiêng, tai trái hướng lên) — để đầu đọc ra là đầu người nhìn từ sau
  P(ctx, o.skin ?? '#c89a74', 4, () => ctx.ellipse(x + 0.3 * R, y - 0.92 * R, 0.2 * R, 0.17 * R, 0.2, 0, TAU));
  // đầu nhìn từ sau: tóc bạc, sáng phía đỉnh, sẫm dần về gáy
  P(ctx, o.hair ?? '#c4beb3', 5, () => ctx.ellipse(x, y, 1.02 * R, 0.96 * R, 0, 0, TAU));
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, 1.02 * R, 0.96 * R, 0, 0, TAU); ctx.clip();
  const hg = ctx.createLinearGradient(x - R, y - R, x + R, y + R); hg.addColorStop(0, 'rgba(255,255,255,0.28)'); hg.addColorStop(0.55, 'rgba(255,255,255,0)'); hg.addColorStop(1, 'rgba(40,36,30,0.3)'); ctx.fillStyle = hg; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
  ctx.strokeStyle = 'rgba(90,84,76,0.32)'; ctx.lineWidth = 3;
  for (const i of [-2, -0.7, 0.7, 2]) { ctx.beginPath(); ctx.moveTo(x - 0.9 * R, y + i * 0.3 * R); ctx.quadraticCurveTo(x - 0.2 * R, y + i * 0.26 * R, x + 0.25 * R, y + 0.05 * R + i * 0.08 * R); ctx.stroke(); }
  ctx.restore();
  // búi tóc thấp sau gáy (cuộn tròn)
  const bx = x + 0.5 * R, by = y + 0.06 * R;
  P(ctx, o.bun ?? '#a29c92', 5, () => ctx.ellipse(bx, by, 0.44 * R, 0.4 * R, 0, 0, TAU));
  ctx.strokeStyle = 'rgba(50,46,40,0.5)'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(bx, by, 0.27 * R, 0.24 * R, 0, 0.6, 5.6); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(bx + 0.02 * R, by + 0.01 * R, 0.11 * R, 0.1 * R, 0, 2.2, 7.4); ctx.stroke();
}

// ---------- A: TRONG GƯƠNG CÓ HAI NGƯỜI NẰM ----------
export function a(k) {
  const { ctx } = k;
  vach(k, '#1e150f');
  const g = khung(k, 880, 26, 1004, 1120, 280, { top: 140, en: 0.95 });
  long(k, g, () => {
    // vách phản chiếu (tối, chớp hắt từ cửa sổ)
    vach(k, '#3a3836', g.x, g.x + g.w, g.y, 520, 100);
    // cửa sổ, ngoài trời bão đen, một tia chớp trắng (nguồn sáng)
    const wx = 1600, wy = 200, ww = 170, wh = 210;
    ctx.save(); ctx.shadowColor = 'rgba(200,225,255,0.9)'; ctx.shadowBlur = 70; P(ctx, '#2a3446', 0, () => ctx.rect(wx, wy, ww, wh)); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
    const sk = ctx.createRadialGradient(wx + 90, wy + 110, 10, wx + 90, wy + 110, 160); sk.addColorStop(0, '#9fb4d8'); sk.addColorStop(1, '#2a3446'); ctx.fillStyle = sk; ctx.fillRect(wx, wy, ww, wh);
    ctx.save(); ctx.shadowColor = '#e8f2ff'; ctx.shadowBlur = 24;
    P(ctx, '#ffffff', 0, () => { ctx.moveTo(wx + 108, wy - 4); ctx.lineTo(wx + 60, wy + 98); ctx.lineTo(wx + 96, wy + 96); ctx.lineTo(wx + 46, wy + wh + 4); ctx.lineTo(wx + 126, wy + 80); ctx.lineTo(wx + 90, wy + 82); ctx.lineTo(wx + 136, wy - 4); ctx.closePath(); });
    ctx.restore(); ctx.restore();
    P(ctx, null, 10, () => { ctx.rect(wx, wy, ww, wh); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); }, '#1c1a18');
    // giường: thành sau, chiếu sáng dưới chớp, mép trước
    P(ctx, '#4a3422', 4, () => ctx.rect(g.x - 10, 500, g.w + 20, 40));
    P(ctx, '#dccca4', 4, () => ctx.rect(g.x - 10, 540, g.w + 20, 470));
    ctx.strokeStyle = 'rgba(110,90,56,0.4)'; ctx.lineWidth = 3; for (let y = 556; y < 1010; y += 24) { ctx.beginPath(); ctx.moveTo(g.x, y); ctx.lineTo(g.x + g.w, y); ctx.stroke(); }
    P(ctx, '#5e3e24', 4, () => ctx.rect(g.x - 10, 1005, g.w + 20, 120));
    // bà nằm sát vách, quay lưng
    P(ctx, '#e8e0cc', 4, () => ctx.ellipse(1150, 602, 120, 34, 0, 0, TAU));
    namLung(k, 1150, 522, 80, {});
    // gối thêu chim én ở chỗ giữa, đầu bóng người gối lên
    P(ctx, '#efe7d6', 5, () => ctx.ellipse(1090, 866, 180, 52, 0, 0, TAU));
    // bóng người ở chỗ giữa, quay về phía lưng bà — một khối đen, không mặt
    namLung(k, 1085, 766, 92, { ghost: true, alpha: 0.88, blur: 5 });
    // ánh chớp: loé lạnh từ cửa sổ phủ cả lòng gương
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const fl = ctx.createRadialGradient(1690, 300, 20, 1690, 300, 1000); fl.addColorStop(0, 'rgba(200,222,255,0.55)'); fl.addColorStop(0.45, 'rgba(160,190,240,0.2)'); fl.addColorStop(1, 'rgba(120,150,200,0.03)');
    ctx.fillStyle = fl; ctx.fillRect(g.x, g.y, g.w, g.h); ctx.restore();
    ctx.fillStyle = 'rgba(60,90,120,0.14)'; ctx.fillRect(g.x, g.y, g.w, g.h);
  }, { glint: 0.1 });
  shade(k, 0.55, [{ x: 1380, y: 600, r: 980 }], { vig: 0.4 });
  sepia(k, 0.45);
  title(k, 'AI NẰM GIỮA', 'BÀ VÀ TÔI?', { kW: 850, qW: 740 });
}

// ---------- GỐI THÊU ĐÔI CHIM ÉN (to, nhìn chếch): lõm, ướt nước mặn, muối khô ----------
function goiTo(k, x, y, s = 1) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.filter = 'blur(20px)'; ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.ellipse(10, 200, 480, 60, 0, 0, TAU); ctx.fill(); ctx.restore();
  // mặt trước (độ dày gối)
  P(ctx, '#cfc3a8', 7, () => { ctx.moveTo(-455, 20); ctx.quadraticCurveTo(-470, 170, -400, 205); ctx.quadraticCurveTo(0, 228, 400, 205); ctx.quadraticCurveTo(470, 170, 455, 20); ctx.closePath(); });
  // mặt trên phồng, giữa lõm
  const top = () => { ctx.moveTo(-455, 30); ctx.quadraticCurveTo(-480, -110, -405, -160); ctx.quadraticCurveTo(-200, -150, 0, -112); ctx.quadraticCurveTo(200, -150, 405, -160); ctx.quadraticCurveTo(480, -110, 455, 30); ctx.quadraticCurveTo(460, 130, 400, 150); ctx.quadraticCurveTo(0, 172, -400, 150); ctx.quadraticCurveTo(-460, 130, -455, 30); ctx.closePath(); };
  P(ctx, '#eee5d0', 7, top);
  ctx.save(); ctx.beginPath(); top(); ctx.clip();
  const dn = ctx.createRadialGradient(10, 0, 40, 10, 0, 320); dn.addColorStop(0, 'rgba(80,60,36,0.38)'); dn.addColorStop(1, 'rgba(80,60,36,0)'); ctx.fillStyle = dn; ctx.beginPath(); ctx.ellipse(10, 0, 330, 140, 0, 0, TAU); ctx.fill();
  // viền thêu
  ctx.setLineDash([20, 12]); ctx.strokeStyle = '#3e6296'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-395, -115, 790, 240, 60); ctx.stroke(); ctx.setLineDash([]);
  // đôi chim én thêu bay về nhau
  en(ctx, -255, -6, 1.15, 1, '#2f5590', '#18294a', 5);
  en(ctx, 255, -6, 1.15, -1, '#2f5590', '#18294a', 5);
  // vết ướt loang giữa gối: mảng sẫm mềm, mép không đều như nước ngấm vải, ngấn đậm; muối khô đóng thành vảy trắng ở mép
  const blob = (rx, ry, j, cx = 0, cy = 12, sd = 40, n = 12) => { ctx.beginPath(); const pts = []; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, q = 1 - j / 2 + j * k.rand(i + sd); pts.push([cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]); } const m = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]; ctx.moveTo(...m(pts[n - 1], pts[0])); for (let i = 0; i < n; i++) ctx.quadraticCurveTo(pts[i][0], pts[i][1], ...m(pts[i], pts[(i + 1) % n])); ctx.closePath(); };
  ctx.save(); ctx.filter = 'blur(6px)';
  ctx.fillStyle = 'rgba(40,56,74,0.5)'; blob(215, 118, 0.5, 0, 14, 40); ctx.fill();
  ctx.fillStyle = 'rgba(30,44,60,0.45)'; blob(150, 80, 0.5, 10, 20, 60); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.filter = 'blur(1.5px)'; ctx.strokeStyle = 'rgba(30,40,54,0.65)'; ctx.lineWidth = 6; blob(215, 118, 0.5, 0, 14, 40); ctx.stroke(); ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (let c = 0; c < 5; c++) { const a = 0.4 + c * 1.25, cx = Math.cos(a) * 225, cy = 14 + Math.sin(a) * 124; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.arc(cx + (k.rand(c * 20 + i + 80) - 0.5) * 60, cy + (k.rand(c * 20 + i + 81) - 0.5) * 22, 2 + k.rand(c * 20 + i + 82) * 3.5, 0, TAU); ctx.fill(); } }
  // giọt nước đọng trên mặt vải + ánh bóng
  for (const [dx, dy, r] of [[-70, -20, 13], [40, -40, 10], [95, 30, 12], [-20, 55, 9], [-120, 30, 8]]) { P(ctx, 'rgba(170,200,225,0.75)', 3, () => ctx.ellipse(dx, dy, r * 1.2, r, 0, 0, TAU), 'rgba(30,44,60,0.6)'); P(ctx, '#ffffff', 0, () => ctx.arc(dx - r * 0.4, dy - r * 0.35, r * 0.35, 0, TAU)); }
  ctx.restore();
  // vệt nước chảy xuống mặt trước + giọt rơi trên chiếu
  for (const [dx, L] of [[-60, 70], [30, 95], [110, 60]]) { const gr = ctx.createLinearGradient(0, 150, 0, 150 + L); gr.addColorStop(0, 'rgba(44,58,74,0.6)'); gr.addColorStop(1, 'rgba(44,58,74,0.15)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(dx, 150 + L / 2, 12, L / 2, 0, 0, TAU); ctx.fill(); }
  for (const [dx, dy, r] of [[-90, 262, 15], [40, 278, 12], [150, 258, 13], [-230, 248, 9], [260, 250, 9]]) { P(ctx, 'rgba(160,190,215,0.9)', 3, () => ctx.ellipse(dx, dy, r * 1.7, r, 0, 0, TAU), 'rgba(40,60,80,0.6)'); P(ctx, '#ffffff', 0, () => ctx.arc(dx - r * 0.6, dy - r * 0.3, r * 0.35, 0, TAU)); }
  ctx.restore();
}
// Chiếu cói (mặt giường) nhìn chếch xuống, hai đường nẹp đỏ.
function chieu(k, y0 = 300) {
  const { ctx } = k;
  P(ctx, '#bca878', 0, () => ctx.rect(0, y0, 1920, 1080 - y0));
  ctx.strokeStyle = 'rgba(90,70,40,0.35)'; ctx.lineWidth = 3; for (let y = y0 + 10; y < 1080; y += 26) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1920, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(150,40,40,0.35)'; ctx.lineWidth = 10; for (const y of [y0 + 100, 1010]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1920, y); ctx.stroke(); }
}

// ---------- B: GỐI GIỮA ƯỚT, LÕM ----------
export function b(k) {
  const { ctx } = k;
  vach(k, '#22170f');
  P(ctx, '#3e2a1a', 5, () => ctx.rect(0, 200, 1920, 50), '#140c06'); // thành giường sát vách
  chieu(k, 250);
  // bà nằm quay lưng sát vách (cắt mép phải)
  namLung(k, 1470, 296, 92, {});
  goiTo(k, 1360, 715, 1.1);
  shade(k, 0.55, [{ x: 1360, y: 640, r: 920, warm: 1 }], { vig: 0.45 });
  sepia(k, 0.45);
  title(k, 'CHỖ GIỮA NÀY', 'LÀ CỦA AI?', { qW: 720 });
}

// ---------- C: BÀ NẰM MỞ MẮT NHÌN VÁCH, TẤM GƯƠNG SAU LƯNG ----------
export function c(k) {
  const { ctx } = k;
  vach(k, '#1c140e');
  // tấm gương treo vách đối diện, sau lưng bà; trong gương chỉ thấy gáy bà
  const g = khung(k, 1330, 20, 540, 700, 160, { side: 48, top: 104, en: 0.6 });
  long(k, g, () => {
    vach(k, '#3a3a38', g.x, g.x + g.w, g.y, g.y + g.h, 70);
    const lg = ctx.createRadialGradient(g.x + g.w * 0.3, g.y + g.h * 0.5, 10, g.x + g.w * 0.3, g.y + g.h * 0.5, 360); lg.addColorStop(0, 'rgba(255,200,120,0.4)'); lg.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = lg; ctx.fillRect(g.x, g.y, g.w, g.h);
    P(ctx, '#b8a478', 3, () => ctx.rect(g.x, g.y + g.h * 0.62, g.w, g.h));
    namLung(k, g.x + 120, g.y + g.h * 0.62, 50, { blanket: '#6a4442' });
  }, { glint: 0.26 });
  // giường, gối, bà nằm nghiêng mặt hướng về vách (về phía người xem), mắt mở
  P(ctx, '#b8a274', 4, () => ctx.rect(-10, 840, 1940, 70));
  P(ctx, '#e6dcc6', 6, () => ctx.ellipse(1070, 840, 300, 84, 0, 0, TAU));
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1920, 900); ctx.clip();
  k.group({ x: 1730, y: 880, r: -1.36 }, () => doll(k, 0, 0, 900, { ...BA, hat: null, view: 'front', face: 'sad', tears: 0.7, arms: 'chest', shadow: false, lw: 1.3 }));
  ctx.restore();
  // chăn đắp lên tới cổ
  P(ctx, '#6a4442', 6, () => { ctx.moveTo(1310, 900); ctx.quadraticCurveTo(1290, 600, 1410, 560); ctx.quadraticCurveTo(1640, 500, 1960, 560); ctx.lineTo(1960, 900); ctx.closePath(); });
  P(ctx, 'rgba(255,230,210,0.16)', 0, () => { ctx.moveTo(1310, 900); ctx.quadraticCurveTo(1290, 600, 1410, 560); ctx.lineTo(1450, 556); ctx.quadraticCurveTo(1340, 640, 1360, 900); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(30,16,12,0.45)'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { const bx = 1480 + i * 120; ctx.beginPath(); ctx.moveTo(bx, 560); ctx.quadraticCurveTo(bx + 30, 740, bx - 10, 895); ctx.stroke(); }
  P(ctx, '#4a3220', 5, () => ctx.rect(-10, 900, 1940, 200), '#140c06'); // mép giường trước
  shade(k, 0.62, [{ x: 1060, y: 660, r: 760, warm: 1 }, { x: 1560, y: 320, r: 420 }], { vig: 0.45 });
  sepia(k, 0.45);
  title(k, 'SAO BÀ KHÔNG', 'NHÌN VÀO GƯƠNG?', { qW: 760 });
}

