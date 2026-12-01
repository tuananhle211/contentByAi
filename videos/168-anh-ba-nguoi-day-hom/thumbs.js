// Thumbnail Ảnh Ba Người | Tấm Ảnh Mẹ Tôi Giấu Dưới Đáy Hòm — 16:9 1920×1080, vẽ thẳng (không qua doc()).
// Từ khoá ẢNH BA NGƯỜI (AMBER) + MỘT câu hỏi 2 dòng (PAPER) bên trái; nền tối, một nguồn sáng, một vật làm điểm nhìn.
// Tấm ảnh vẽ lại to, cắt sát hơn anhBa() trong chung.js để đọc được ở cỡ 320×180: hai mặt hai bên nhoè (làm nhoè thật
// bằng blur + vết nước loang, ngấn nước, vệt chảy), mặt giữa rõ, cười tươi.
// Không lộ cú lật (đò lật, hai cô đỡ mẹ). Concept: A #4 tâm linh (kiêng ảnh ba người) + #2 kỳ lạ (mặt nhoè) + #9 bí mật ·
// B #9 + #11 cảm động + #4 · C #9 bí mật + #4 + #2. Ba câu hỏi đều được video trả lời
// (A: s26–s27 + s38 "người đứng giữa là người được hai bên giữ lại"; B: s20–s21; C: s22–s23).
import { PAPER, AMBER, shade } from '/channel/nhan-gian.js';
import { doll, sepia } from '/channel/nhan-gian-doll.js';
import { HANH, MEN, LUA } from '/videos/168-anh-ba-nguoi-day-hom/chung.js';
export const style = 'clean';
const TAU = Math.PI * 2, LINE = '#2c1f17';

// ---------- chữ ----------
function panel(k, w = 1000) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(6,6,10,0.92)'); g.addColorStop(0.65, 'rgba(6,6,10,0.55)'); g.addColorStop(1, 'rgba(6,6,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, 1080); }
// Cỡ chữ lớn nhất (≤ size) để mọi dòng vừa maxW.
function fit(k, lines, size, maxW) { const w = Math.max(...lines.map((l) => k.text(l, 0, 0, { size, font: 'title', p: 0 }).w)); return w > maxW ? Math.floor(size * maxW / w) : size; }
function title(k, l1, l2, o = {}) {
  panel(k, o.panel ?? 1000);
  const ks = fit(k, ['ẢNH BA NGƯỜI'], o.kSize ?? 150, o.kW ?? 1300);
  k.text('ẢNH BA NGƯỜI', 60, o.kY ?? 140, { size: ks, font: 'title', align: 'left', color: AMBER, outline: '#000', outlineWidth: 14 });
  const s = fit(k, [l1, l2], o.qSize ?? 112, o.qW ?? 820), y = o.qY ?? 430;
  k.text(l1, 60, y, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 12 });
  k.text(l2, 60, y + s * 1.22, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 12 });
}

// ---------- nền gỗ tối ----------
function go(k, base = '#2a1c14') {
  const { ctx } = k;
  ctx.fillStyle = base; ctx.fillRect(0, 0, 1920, 1080);
  for (let i = 0; i < 7; i++) {
    const y = i * 170 - 30;
    ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.14)' : 'rgba(255,214,170,0.035)'; ctx.fillRect(0, y, 1920, 170);
    ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1920, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 2;
  for (let i = 0; i < 46; i++) { const y = k.rand(i + 300) * 1080; ctx.beginPath(); ctx.moveTo(0, y); for (let x = 0; x <= 1920; x += 80) ctx.lineTo(x, y + Math.sin(x * 0.004 + i) * 6); ctx.stroke(); }
}

// ---------- TẤM ẢNH BA CÔ GÁI (vẽ lại to cho thumbnail) ----------
// Toạ độ ảnh: khổ 640×480 (viền trắng 24), tâm (0, 0). Ba cô đứng trước phông vẽ sông nước: Hạnh (trái), Lụa (giữa), Mến (phải).
const PW = 640, PH = 480, PB = 24, IW = PW - 2 * PB, IH = PH - 2 * PB;
const DH = 370, FOOT = 230, GAP = 200;
const HY = FOOT - DH * 0.7225, HR = DH * 0.228; // tâm đầu + bán kính đầu búp bê (KIND.woman)

function phong(k) {
  const { ctx } = k, L = -IW / 2, T = -IH / 2;
  const g = ctx.createLinearGradient(0, T, 0, IH / 2); g.addColorStop(0, '#dcdcd4'); g.addColorStop(0.5, '#b6b6ae'); g.addColorStop(1, '#8a8a84');
  ctx.fillStyle = g; ctx.fillRect(L, T, IW, IH);
  // núi xa + mây vẽ
  ctx.fillStyle = '#a4a49c'; ctx.beginPath(); ctx.moveTo(L, 10); ctx.quadraticCurveTo(-200, -110, -60, -20); ctx.quadraticCurveTo(70, -130, 190, -30); ctx.quadraticCurveTo(250, -80, -L, -10); ctx.lineTo(-L, 50); ctx.lineTo(L, 50); ctx.fill();
  ctx.fillStyle = 'rgba(240,240,236,0.7)'; for (const [cx, cy] of [[-230, -170], [60, -185], [250, -150]]) { ctx.beginPath(); ctx.ellipse(cx, cy, 70, 18, 0, 0, TAU); ctx.fill(); }
  // sông vẽ
  ctx.fillStyle = '#c8c8c0'; ctx.fillRect(L, 40, IW, 80);
  ctx.strokeStyle = '#a8a8a0'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(L + 20, 54 + i * 18); ctx.quadraticCurveTo(0, 48 + i * 18, -L - 20, 54 + i * 18); ctx.stroke(); }
  // thuyền buồm nhỏ giữa hai cô
  ctx.fillStyle = '#6e6e68'; ctx.beginPath(); ctx.moveTo(-120, 40); ctx.lineTo(-74, 40); ctx.lineTo(-84, 52); ctx.lineTo(-110, 52); ctx.fill();
  ctx.fillStyle = '#7a7a74'; ctx.beginPath(); ctx.moveTo(-98, 40); ctx.lineTo(-98, -14); ctx.lineTo(-74, 32); ctx.closePath(); ctx.fill();
  // sàn hiệu ảnh
  ctx.fillStyle = '#6a6a64'; ctx.fillRect(L, 130, IW, IH / 2 - 130);
}
// Mặt nhoè vì ngấm nước: làm nhoè thật phần đã vẽ (blur ảnh canvas trong vùng loang), rồi vết loang sáng, ngấn nước, vệt chảy.
function nhoe(k, fx, fy, r, sd) {
  const { ctx } = k;
  // vùng loang mềm (đường cong trơn qua các điểm lệch ngẫu nhiên), tâm hơi thấp hơn tâm đầu để còn thấy đỉnh tóc
  const blob = (rr, sx = 0, sy = 0, j = 0.22, n = 9) => {
    const pts = []; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + k.rand(sd + 200) * 0.6, q = rr * (1 - j / 2 + j * k.rand(sd + i * 7 + Math.round(rr))); pts.push([fx + sx + Math.cos(a) * q, fy + sy + Math.sin(a) * q * 1.1]); }
    ctx.beginPath(); const m = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]; ctx.moveTo(...m(pts[n - 1], pts[0]));
    for (let i = 0; i < n; i++) { const c = pts[i], nx = pts[(i + 1) % n]; ctx.quadraticCurveTo(c[0], c[1], ...m(c, nx)); } ctx.closePath();
  };
  const cy = r * 0.18;
  for (const [rr, b] of [[r * 1.12, 8], [r * 0.95, 18], [r * 0.78, 28]]) {
    ctx.save(); blob(rr, 0, cy); ctx.clip(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = `blur(${b}px)`; ctx.drawImage(ctx.canvas, 0, 0); ctx.restore();
  }
  // lớp thuốc ảnh bong: mảng sáng loang lổ + mảng xám đọng nước
  ctx.save(); ctx.filter = 'blur(6px)';
  ctx.fillStyle = 'rgba(214,208,196,0.6)'; blob(r * 0.66, -r * 0.1, cy + r * 0.05, 0.4); ctx.fill();
  ctx.fillStyle = 'rgba(110,104,94,0.4)'; blob(r * 0.34, r * 0.28, cy - r * 0.25, 0.5); ctx.fill();
  ctx.restore();
  // đốm mốc nhỏ
  for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 3 ? 'rgba(70,60,48,0.32)' : 'rgba(240,236,226,0.5)'; ctx.beginPath(); ctx.arc(fx + (k.rand(sd + 40 + i) - 0.5) * r * 1.5, fy + cy + (k.rand(sd + 60 + i) - 0.5) * r * 1.6, 2 + k.rand(sd + 80 + i) * 5, 0, TAU); ctx.fill(); }
  // vệt nước chảy xuống áo
  for (let i = 0; i < 4; i++) {
    const x = fx + (k.rand(sd + 100 + i) - 0.5) * r * 1.2, y0 = fy + cy + r * 0.75, L = r * (0.8 + k.rand(sd + 110 + i) * 1.1), w = 9 + k.rand(sd + 120 + i) * 10;
    const g = ctx.createLinearGradient(0, y0, 0, y0 + L); g.addColorStop(0, 'rgba(206,198,182,0.5)'); g.addColorStop(1, 'rgba(206,198,182,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y0 + L / 2, w / 2, L / 2, 0, 0, TAU); ctx.fill();
  }
  // vết nước: lòng loang ngả nâu, mép đậm hơn (ngấn), vài cung ngấn đứt quãng — không khép tròn như quả cầu
  ctx.save(); ctx.filter = 'blur(2px)';
  const sg = ctx.createRadialGradient(fx, fy + cy, r * 0.3, fx, fy + cy, r * 1.15); sg.addColorStop(0, 'rgba(150,120,80,0.06)'); sg.addColorStop(0.8, 'rgba(130,100,60,0.3)'); sg.addColorStop(1, 'rgba(110,80,44,0.5)');
  ctx.fillStyle = sg; blob(r * 1.1, 0, cy, 0.42, 7); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.filter = 'blur(1.2px)'; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(96,70,38,0.6)'; ctx.lineWidth = 3.5;
  ctx.setLineDash([r * 0.9, r * 0.25, r * 0.5, r * 0.35]); blob(r * 1.1, 0, cy, 0.42, 7); ctx.stroke();
  ctx.strokeStyle = 'rgba(96,70,38,0.32)'; ctx.lineWidth = 2.5; ctx.setLineDash([r * 0.6, r * 0.4]); blob(r * 0.8, r * 0.12, cy + r * 0.15, 0.5, 6); ctx.stroke();
  ctx.restore();
}
// o.stain: làm nhoè hai mặt hai bên · o.rot · o.age 0..1 ố vàng
function anh(k, x, y, s, o = {}) {
  const { ctx } = k, age = o.age ?? 0.75;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.035); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 46; ctx.shadowOffsetY = 18; ctx.fillStyle = '#ece2c8'; ctx.fillRect(-PW / 2, -PH / 2, PW, PH); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-IW / 2, -IH / 2, IW, IH); ctx.clip();
  ctx.filter = 'grayscale(1) contrast(1.1)';
  phong(k);
  const lw = 1.75;
  doll(k, -GAP, FOOT, DH, { ...HANH, view: 'front', face: 'calm', arms: 'down', shadow: false, lw });
  doll(k, GAP, FOOT, DH, { ...MEN, view: 'front', face: 'happy', arms: 'down', shadow: false, lw });
  doll(k, 0, FOOT, DH, { ...LUA, view: 'front', face: 'happy', arms: 'down', shadow: false, lw });
  // Lụa cười tươi: mắt cười đậm + miệng mở thấy răng (đọc được ở cỡ nhỏ)
  const R = HR;
  ctx.strokeStyle = LINE; ctx.lineCap = 'round'; ctx.lineWidth = 7;
  for (const ex of [-R * 0.36, R * 0.36]) { ctx.beginPath(); ctx.moveTo(ex - R * 0.12, HY + R * 0.15); ctx.quadraticCurveTo(ex, HY - R * 0.02, ex + R * 0.12, HY + R * 0.15); ctx.stroke(); }
  ctx.fillStyle = '#3a2220'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-R * 0.24, HY + R * 0.5); ctx.quadraticCurveTo(0, HY + R * 0.92, R * 0.24, HY + R * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f4f2ee'; ctx.beginPath(); ctx.moveTo(-R * 0.2, HY + R * 0.53); ctx.lineTo(R * 0.2, HY + R * 0.53); ctx.lineTo(R * 0.15, HY + R * 0.62); ctx.lineTo(-R * 0.15, HY + R * 0.62); ctx.closePath(); ctx.fill();
  ctx.filter = 'none';
  ctx.restore();
  if (o.stain !== false) { nhoe(k, -GAP, HY + 4, HR, 500); nhoe(k, GAP, HY + 4, HR, 700); }
  // ố vàng + tối mép trong ảnh
  ctx.save(); ctx.beginPath(); ctx.rect(-IW / 2, -IH / 2, IW, IH); ctx.clip();
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(206,174,116,${0.42 * age})`; ctx.fillRect(-IW / 2, -IH / 2, IW, IH);
  const vg = ctx.createRadialGradient(0, 0, IH * 0.4, 0, 0, IW * 0.62); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(60,44,24,0.45)'); ctx.fillStyle = vg; ctx.fillRect(-IW / 2, -IH / 2, IW, IH);
  ctx.restore();
  // nếp gấp chéo góc trên phải + mép viền ố
  ctx.strokeStyle = 'rgba(255,250,236,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(PW / 2 - 150, -PH / 2); ctx.lineTo(PW / 2, -PH / 2 + 120); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,96,60,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(PW / 2 - 148, -PH / 2); ctx.lineTo(PW / 2, -PH / 2 + 118); ctx.stroke();
  ctx.strokeStyle = 'rgba(140,110,60,0.35)'; ctx.lineWidth = 10; ctx.strokeRect(-PW / 2 + 5, -PH / 2 + 5, PW - 10, PH - 10);
  ctx.restore();
}

// A (mẫu chính): tấm ảnh ba cô gái dưới một ngọn đèn, hai mặt hai bên nhoè, mặt giữa (mẹ) rõ và cười.
export function a(k) {
  go(k);
  anh(k, 1420, 600, 1.5, { rot: -0.035 });
  shade(k, 0.5, [{ x: 1400, y: 540, r: 900, warm: 1 }], { vig: 0.4 });
  sepia(k, 0.45);
  title(k, 'MẸ ĐỨNG GIỮA,', 'SAO VẪN SỐNG?', { qW: 840 });
}

// ---------- MẶT SAU TẤM ẢNH ----------
// Giấy ố, con dấu tím hiệu ảnh, chữ mẹ "Chỉ còn mình em" nghiêng hẳn sang trái; góc trên phải quăn lên lộ mặt ảnh bóng.
function anhSauTo(k, x, y, s, o = {}) {
  const { ctx } = k, W = PW, H = PH;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.03); ctx.scale(s, s);
  const C = 120; // góc quăn
  const outline = () => { ctx.beginPath(); ctx.moveTo(-W / 2, -H / 2); ctx.lineTo(W / 2 - C, -H / 2); ctx.lineTo(W / 2, -H / 2 + C); ctx.lineTo(W / 2, H / 2); ctx.lineTo(-W / 2, H / 2); ctx.closePath(); };
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 46; ctx.shadowOffsetY = 18; ctx.fillStyle = '#e8dcc0'; outline(); ctx.fill(); ctx.restore();
  ctx.save(); outline(); ctx.clip();
  // ố + ngấn nước một góc
  for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(160,124,70,0.16)'; ctx.beginPath(); ctx.ellipse((k.rand(i + 50) - 0.5) * 520, (k.rand(i + 51) - 0.5) * 380, 70 + k.rand(i + 52) * 60, 40 + k.rand(i + 53) * 40, 0, 0, TAU); ctx.fill(); }
  // vết nước loang góc dưới trái: lòng nhạt, mép nâu đậm hơn
  const wg = ctx.createRadialGradient(-250, 210, 40, -250, 210, 190); wg.addColorStop(0, 'rgba(150,118,70,0.08)'); wg.addColorStop(0.85, 'rgba(140,106,60,0.26)'); wg.addColorStop(1, 'rgba(120,88,46,0)');
  ctx.fillStyle = wg; ctx.beginPath(); ctx.ellipse(-250, 210, 190, 150, 0.2, 0, TAU); ctx.fill();
  const vg = ctx.createRadialGradient(0, 0, H * 0.35, 0, 0, W * 0.62); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(110,80,40,0.35)'); ctx.fillStyle = vg; ctx.fillRect(-W / 2, -H / 2, W, H);
  ctx.restore();
  // con dấu tím đã mờ
  ctx.save(); ctx.globalAlpha = 0.45; ctx.translate(-150, -150); ctx.rotate(-0.08); ctx.scale(0.8, 0.8);
  ctx.strokeStyle = '#6a4a8a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 160, 66, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, 148, 56, 0, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#6a4a8a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '800 27px "Be Vietnam Pro"'; ctx.fillText('HIỆU ẢNH ÁNH HỒNG', 0, -12); ctx.font = '500 22px "Be Vietnam Pro"'; ctx.fillText('THÁI BÌNH', 0, 20);
  ctx.restore();
  // chữ mẹ (hai dòng to): nghiêng hẳn sang trái, mực bút bi hơi loang
  ctx.save(); ctx.translate(10, 70); ctx.rotate(-0.05); ctx.transform(1, 0, 0.3, 1, 0, 0);
  ctx.font = '132px "Patrick Hand"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const [line, ly] of [['Chỉ còn', -62], ['mình em', 72]]) {
    ctx.save(); ctx.filter = 'blur(3px)'; ctx.fillStyle = 'rgba(40,50,110,0.35)'; ctx.fillText(line, 0, ly); ctx.restore();
    ctx.fillStyle = 'rgba(24,30,78,0.95)'; ctx.fillText(line, 0, ly);
    ctx.lineWidth = 2.2; ctx.strokeStyle = 'rgba(24,30,78,0.9)'; ctx.strokeText(line, 0, ly);
  }
  ctx.restore();
  // góc quăn: mặt ảnh bóng (xám đen) lật lên
  ctx.save();
  ctx.beginPath(); ctx.moveTo(W / 2 - C, -H / 2); ctx.lineTo(W / 2, -H / 2 + C); ctx.lineTo(W / 2 - C * 0.92, -H / 2 + C * 0.92); ctx.closePath();
  const gg = ctx.createLinearGradient(W / 2 - C, -H / 2 + C, W / 2 - C * 0.5, -H / 2 + C * 0.5); gg.addColorStop(0, '#2e2e2c'); gg.addColorStop(0.6, '#6a6a66'); gg.addColorStop(1, '#a8a8a2');
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16; ctx.shadowOffsetX = -6; ctx.shadowOffsetY = 8; ctx.fillStyle = gg; ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#ece2c8'; ctx.lineWidth = 6; ctx.stroke();
  ctx.restore();
  ctx.restore();
}

// B: mặt sau tấm ảnh, chữ mẹ "Chỉ còn mình em".
export function b(k) {
  go(k, '#24180f');
  anhSauTo(k, 1390, 600, 1.5, { rot: 0.035 });
  shade(k, 0.5, [{ x: 1390, y: 560, r: 900, warm: 1 }], { vig: 0.4 });
  sepia(k, 0.45);
  title(k, 'HAI NGƯỜI KIA', 'ĐI ĐÂU RỒI?');
}

// ---------- HÒM GỖ MỞ (nhìn chếch, thấy mặt trước + lòng hòm) ----------
// Vẽ hai lớp: homSau (nắp mở + lòng hòm) trước tấm ảnh, homTruoc (vành + mặt trước + khoá đồng) sau tấm ảnh để ảnh nằm trong hòm.
const HM = { l: 860, r: 1900, back: 560, front: 720, bottom: 1080 };
const poly = (ctx, fill, pts, lw = 6, st = '#1a0f08') => { ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = st; ctx.lineJoin = 'round'; ctx.stroke(); } };
function vanGo(ctx, x0, x1, ys, a = 0.4) { ctx.strokeStyle = `rgba(30,16,8,${a})`; ctx.lineWidth = 4; for (const yy of ys) { ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); } }
function homSau(k) {
  const { ctx } = k, { l, r, back, front } = HM, d = 40;
  // nắp mở ngả ra sau: thấy mặt trong nắp
  poly(ctx, '#7a5236', [[l + 50, 215], [r - 50, 215], [r - d, back], [l + d, back]]);
  vanGo(ctx, l + 60, r - 60, [300, 380, 460, 520]);
  poly(ctx, '#5e3e28', [[l + 50, 215], [r - 50, 215], [r - 47, 245], [l + 47, 245]], 4);
  // lòng hòm tối + áo cưới ngả vàng gấp dưới đáy
  poly(ctx, '#160e09', [[l + d, back], [r - d, back], [r, front], [l, front]], 5);
  poly(ctx, '#cfc2a4', [[l + d + 20, back + 40], [r - d - 20, back + 40], [r - 16, front], [l + 16, front]], 0);
  ctx.strokeStyle = 'rgba(120,100,70,0.5)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const [x1, x2] of [[l + 70, r - 70], [l + 40, r - 40]]) { ctx.beginPath(); ctx.moveTo(x1, back + 80); ctx.quadraticCurveTo((x1 + x2) / 2, back + 110, x2, back + 76); ctx.stroke(); }
}
function homTruoc(k) {
  const { ctx } = k, { l, r, front, bottom } = HM;
  poly(ctx, '#9a6a44', [[l - 10, front - 26], [r + 10, front - 26], [r + 10, front + 10], [l - 10, front + 10]], 5); // vành trước
  poly(ctx, '#6a4630', [[l - 10, front + 10], [r + 10, front + 10], [r + 10, bottom + 20], [l - 10, bottom + 20]], 6);
  vanGo(ctx, l, r, [front + 90, front + 180, front + 270], 0.45);
  // nẹp sắt góc + khoá đồng
  for (const x of [l - 10, r - 90]) poly(ctx, '#3a3430', [[x, front + 10], [x + 100, front + 10], [x + 100, front + 60], [x + 50, front + 60], [x + 50, bottom + 20], [x, bottom + 20]], 4);
  const cx = (l + r) / 2;
  poly(ctx, '#c8a050', [[cx - 50, front - 20], [cx + 50, front - 20], [cx + 50, front + 90], [cx - 50, front + 90]], 5);
  ctx.fillStyle = '#1a0f08'; ctx.beginPath(); ctx.arc(cx, front + 40, 11, 0, TAU); ctx.fill(); ctx.fillRect(cx - 5, front + 40, 10, 30);
}

// C: hòm gỗ của mẹ mở dưới ngọn đèn, tấm ảnh dựng trong lòng hòm.
export function c(k) {
  go(k, '#1e140e');
  homSau(k);
  anh(k, 1380, 500, 1.02, { rot: 0.05 });
  homTruoc(k);
  shade(k, 0.58, [{ x: 1380, y: 480, r: 820, warm: 1 }], { vig: 0.45 });
  sepia(k, 0.45);
  title(k, 'SAO MẸ GIẤU', 'TẤM ẢNH NÀY?', { qW: 800 });
}
