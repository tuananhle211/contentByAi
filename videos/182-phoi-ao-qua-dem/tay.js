// Đồ vẽ cận cảnh tập 182: lòng bàn tay ngửa đựng cát, bùn bờ sông, cái rổ, then cổng, chậu giặt.
import { P, R, T, TAU, LINE, dk, lt, cat, TOI, AO } from './chung.js';

// long(k, x, y, s, o): LÒNG BÀN TAY NGỬA (tay phải trẻ con, nhìn từ trên), cổ tay ở dưới, ngón chụm lên trên, khum lại; (x, y) = giữa lòng bàn tay.
// o.sand 0..1 nắm cát vàng trong lòng tay · o.wet · o.grains (hạt cát lăn) · o.fn() vẽ thêm trên cát (hoa gạo) · o.skin · o.sleeve.
export function long(k, x, y, s = 1, o = {}) {
  const { ctx } = k, skin = o.skin ?? TOI.skin, sk2 = dk(skin, 0.12), lw = 3.5;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // tay áo + cổ tay từ dưới khung đi lên
  P(ctx, skin, lw, () => { ctx.moveTo(-70, 180); ctx.lineTo(-62, 470); ctx.lineTo(62, 470); ctx.lineTo(70, 180); ctx.closePath(); });
  P(ctx, o.sleeve ?? TOI.top, lw, () => { ctx.moveTo(-96, 300); ctx.quadraticCurveTo(0, 280, 96, 300); ctx.lineTo(110, 520); ctx.lineTo(-110, 520); ctx.closePath(); });
  P(ctx, 'rgba(10,12,16,0.45)', 0, () => ctx.ellipse(0, 302, 92, 14, 0, Math.PI, TAU));
  // ngón tay (khum, thấy mặt trong, đầu ngón ngả về phía người xem)
  const F = [[-78, -112, 30, 84, -0.22], [-30, -146, 32, 104, -0.06], [20, -148, 32, 106, 0.05], [66, -122, 29, 90, 0.2]];
  for (const [fx, fy, w, l, a] of F) {
    ctx.save(); ctx.translate(fx, fy + l / 2); ctx.rotate(a);
    P(ctx, skin, lw, () => ctx.roundRect(-w / 2, -l / 2, w, l, w / 2));
    ctx.strokeStyle = 'rgba(120,70,40,0.35)'; ctx.lineWidth = 2; for (const yy of [-l * 0.12, l * 0.2]) { ctx.beginPath(); ctx.moveTo(-w / 2 + 5, yy); ctx.quadraticCurveTo(0, yy + 4, w / 2 - 5, yy); ctx.stroke(); }
    P(ctx, lt(skin, 0.18), 0, () => ctx.ellipse(0, -l / 2 + 12, w * 0.32, 9, 0, 0, TAU));
    ctx.restore();
  }
  // lòng bàn tay
  P(ctx, skin, lw, () => { ctx.moveTo(-104, -40); ctx.bezierCurveTo(-112, 60, -86, 170, -54, 200); ctx.lineTo(54, 200); ctx.bezierCurveTo(90, 170, 112, 60, 100, -50); ctx.bezierCurveTo(60, -78, -60, -78, -104, -40); ctx.closePath(); });
  P(ctx, sk2, 0, () => ctx.ellipse(0, 30, 70, 90, 0, 0, TAU));
  ctx.strokeStyle = 'rgba(110,60,36,0.45)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(-90, -10); ctx.quadraticCurveTo(-10, 20, 86, -26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-92, 40); ctx.quadraticCurveTo(-20, 50, 40, 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, -30); ctx.quadraticCurveTo(-70, 80, -30, 190); ctx.stroke();
  // ngón cái (bên trái, gập vào)
  ctx.save(); ctx.translate(-112, 70); ctx.rotate(-0.65); P(ctx, skin, lw, () => ctx.roundRect(-20, -78, 40, 112, 20)); P(ctx, lt(skin, 0.18), 0, () => ctx.ellipse(0, -60, 12, 9, 0, 0, TAU)); ctx.restore();
  // cát
  const sd = o.sand ?? 0;
  if (sd > 0) {
    cat(k, 0, 70, 190 * (0.5 + sd * 0.5), { wet: o.wet, h: 120 * sd });
    if (o.grains) { ctx.fillStyle = o.wet ? '#a88438' : '#c8a454'; const t = T(k); for (let i = 0; i < 10; i++) { const ph = (t * 0.6 + R(k, i + 80)) % 1; ctx.fillRect(-80 + R(k, i + 81) * 160, 40 + ph * 140, 3, 3); } }
  }
  o.fn?.();
  ctx.restore();
}

// bun(k, cx, cy): BÙN PHÙ SA BỜ SÔNG BÊN NÀY (cận, toàn khung) — đen nhẫy, vết chân lún sâu đọng nước.
export function bun(k, cx = 960, cy = 560) {
  const { ctx } = k, t = T(k);
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#3a2e22'); g.addColorStop(1, '#1e1812'); ctx.fillStyle = g; ctx.fillRect(-600, -600, k.W + 1200, k.H + 1400);
  ctx.strokeStyle = 'rgba(160,140,110,0.14)'; ctx.lineWidth = 3; for (let i = 0; i < 30; i++) { const x = 500 + R(k, i + 300) * 920, y = 60 + R(k, i + 301) * 900; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 40, y + 6, x + 80, y); ctx.stroke(); }
  for (const [x, y, a] of [[820, 340, -0.2], [1040, 520, 0.15], [860, 720, -0.1]]) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    P(ctx, '#140e0a', 3, () => ctx.ellipse(0, 0, 56, 110, 0, 0, TAU), '#4a3a2a');
    P(ctx, 'rgba(120,140,150,0.35)', 0, () => ctx.ellipse(0, 20, 40, 70, 0, 0, TAU));
    ctx.fillStyle = 'rgba(200,214,220,0.25)'; ctx.beginPath(); ctx.ellipse(-12, 10 + Math.sin(t) * 2, 12, 30, 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 5; i++) P(ctx, '#140e0a', 2, () => ctx.ellipse(-36 + i * 18, -118 + Math.abs(i - 2) * 6, 11, 14, 0, 0, TAU), '#4a3a2a');
    ctx.restore();
  }
}

// ro(k, x, y, s, o): CÁI RỔ TRE đựng rau (x, y = đáy giữa). o.rot nghiêng · o.roi 0..1 rau văng ra (rổ rơi xuống sân).
export function ro(k, x, y, s = 1, o = {}) {
  const { ctx } = k, roi = o.roi ?? 0;
  if (roi > 0) for (let i = 0; i < 9; i++) { const a = -2.8 + i * 0.32, d = roi * (60 + R(k, i + 40) * 120) * s; ctx.save(); ctx.translate(x + Math.cos(a) * d * 1.6, y - 6 + Math.sin(a) * d * 0.2 + roi * 8); ctx.rotate(a); P(ctx, '#4e7a34', 2, () => ctx.ellipse(0, 0, 28 * s, 8 * s, 0, 0, TAU)); ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  P(ctx, '#5e8a3a', 2, () => ctx.ellipse(0, -62, 64, 20, 0, 0, TAU));
  for (let i = 0; i < 6; i++) P(ctx, '#4e7a30', 1.5, () => ctx.ellipse(-44 + i * 18, -70 - (i % 2) * 8, 16, 7, i * 0.4, 0, TAU));
  P(ctx, '#b8965a', 3, () => { ctx.moveTo(-74, -64); ctx.quadraticCurveTo(-64, 0, 0, 0); ctx.quadraticCurveTo(64, 0, 74, -64); ctx.closePath(); });
  ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 2; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 20, -62); ctx.quadraticCurveTo(i * 16, -20, i * 10, -2); ctx.stroke(); } for (const yy of [-46, -26]) { ctx.beginPath(); ctx.moveTo(-70, yy); ctx.quadraticCurveTo(0, yy + 18, 70, yy); ctx.stroke(); }
  P(ctx, '#a8864a', 3, () => ctx.ellipse(0, -64, 74, 12, 0, 0, TAU), LINE);
  ctx.restore();
}

// then(k, cx, cy, o): CÁNH CỔNG TRE + THEN GỖ (cận, toàn khung, ban đêm đèn dầu bên trái). o.slide 0..1 then cài sang · o.lay lắc cổng (px).
export function then(k, cx = 960, cy = 560, o = {}) {
  const { ctx } = k, lay = o.lay ?? 0;
  ctx.fillStyle = '#0e0c0a'; ctx.fillRect(-600, -600, k.W + 1200, k.H + 1400);
  ctx.save(); ctx.translate(lay * 0.6, 0);
  for (let i = -6; i <= 6; i++) { const x = cx + i * 74; P(ctx, i % 2 ? '#7a6238' : '#86703f', 3, () => ctx.roundRect(x - 32, -100, 64, 1300, 10)); ctx.strokeStyle = 'rgba(40,30,16,0.4)'; ctx.lineWidth = 2; for (let j = 0; j < 6; j++) { ctx.beginPath(); ctx.moveTo(x - 20, 60 + j * 170); ctx.lineTo(x + 20, 64 + j * 170); ctx.stroke(); } }
  P(ctx, '#5e4a2a', 3, () => ctx.rect(cx - 600, cy - 120, 1200, 34)); P(ctx, '#5e4a2a', 3, () => ctx.rect(cx - 600, cy + 200, 1200, 34));
  ctx.restore();
  // khâu sắt trên cột (cố định) + then gỗ trượt
  P(ctx, '#2e2a26', 3, () => ctx.rect(cx - 230, cy - 6, 40, 70));
  const sx = cx + 120 - (o.slide ?? 0) * 260 + lay;
  P(ctx, '#8a6a42', 3.5, () => ctx.roundRect(sx - 220, cy + 6, 440, 46, 12));
  ctx.strokeStyle = 'rgba(40,28,14,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx - 200, cy + 30); ctx.lineTo(sx + 200, cy + 28); ctx.stroke();
  P(ctx, '#2e2a26', 3, () => ctx.rect(cx + 150 + lay, cy - 6, 40, 70));
  const g = ctx.createRadialGradient(cx - 520, cy - 80, 20, cx - 520, cy - 80, 900); g.addColorStop(0, 'rgba(255,190,110,0.32)'); g.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = g; ctx.fillRect(-600, -600, k.W + 1200, k.H + 1400);
}

// chau(k, x, y, s, o): CHẬU NHÔM GIẶT ĐỒ (x, y = đáy giữa) có nước xà phòng; o.ao (cái áo xanh trong chậu) · o.rub (thời gian vò → gợn).
export function chau(k, x, y, s = 1, o = {}) {
  const { ctx } = k, r = o.rub ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#9aa0a2', 3, () => { ctx.moveTo(-110, -60); ctx.lineTo(-90, 0); ctx.lineTo(90, 0); ctx.lineTo(110, -60); ctx.closePath(); });
  P(ctx, '#b8bec0', 3, () => ctx.ellipse(0, -60, 110, 24, 0, 0, TAU));
  P(ctx, 'rgba(200,214,220,0.85)', 0, () => ctx.ellipse(0, -58, 98, 18, 0, 0, TAU));
  if (o.ao) { P(ctx, dk(AO, 0.25), 2, () => { ctx.moveTo(-70, -56); ctx.quadraticCurveTo(-30, -74 + Math.sin(r * 5) * 4, 10, -60); ctx.quadraticCurveTo(50, -70, 72, -54); ctx.quadraticCurveTo(0, -46, -70, -56); }); }
  ctx.fillStyle = 'rgba(250,250,250,0.7)'; for (let i = 0; i < 8; i++) { const a = R(k, i + 20) * TAU; ctx.beginPath(); ctx.arc(Math.cos(a) * 70 * R(k, i + 21), -62 + Math.sin(a) * 10, 4 + R(k, i + 22) * 4 + Math.sin(r * 3 + i) * 1.5, 0, TAU); ctx.fill(); }
  ctx.restore();
}
