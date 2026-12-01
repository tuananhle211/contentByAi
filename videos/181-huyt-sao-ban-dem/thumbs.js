// Thumbnail Huýt Sáo Ban Đêm | Ông Tôi Cấm Cả Nhà Huýt Sáo Sau Khi Trời Tối — 16:9 1920×1080, vẽ thẳng (không qua doc()).
// Từ khoá HUÝT SÁO BAN ĐÊM (AMBER) + MỘT câu hỏi 2 dòng (PAPER) bên trái; nền tối, một nguồn sáng ấm, một điểm nhìn.
// Nhân vật lấy từ chung.js của tập (TOI_10, ONG) cho khớp video; bụi tre, cầu ao, cửa sổ vẽ to ngay trong file để đọc được ở 320×180.
// Không vẽ ma / bóng người trong bụi tre; không lộ cú lật (ông bị ép huýt, ông Cửu nấp cùng).
// A: cậu bé đứng ở cầu ao, môi còn chụm huýt, mắt sợ; từ hốc tối trong bụi tre đen bên kia ao một vệt tiếng huýt trắng + 2 nốt nhạc bay về — hook (s01).
// B: nhìn từ bụi tre vào: ngọn đèn dầu Hoa Kỳ trên bậu cửa sổ song gỗ, mặt ông nội sau song cửa nhìn ra — vật chứng 1.
// C: mặt ao đêm, không người: chuỗi gợn nước đi từ gốc tre thẳng về cầu ao ba tấm ván, vệt đèn vàng trên mặt nước.
import { PAPER, AMBER, shade } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { ch, TOI_10, ONG, denHK, gon, P } from '/videos/181-huyt-sao-ban-dem/chung.js';
export const style = 'clean';
const TAU = Math.PI * 2, LINE = '#2c1f17';

// ---------- chữ ----------
function panel(k, w = 1000) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(6,6,10,0.9)'); g.addColorStop(0.6, 'rgba(6,6,10,0.5)'); g.addColorStop(1, 'rgba(6,6,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, 1080); }
function fit(k, lines, size, maxW) { const w = Math.max(...lines.map((l) => k.text(l, 0, 0, { size, font: 'title', p: 0 }).w)); return w > maxW ? Math.floor(size * maxW / w) : size; }
function title(k, l1, l2, o = {}) {
  panel(k, o.panel ?? 1000);
  const KW = 'HUÝT SÁO BAN ĐÊM';
  const ks = fit(k, [KW], o.kSize ?? 130, o.kW ?? 1000);
  k.text(KW, 60, o.kY ?? 120, { size: ks, font: 'title', align: 'left', color: AMBER, outline: '#000', outlineWidth: 14 });
  const s = fit(k, [l1, l2], o.qSize ?? 128, o.qW ?? 880), y = o.qY ?? 420;
  k.text(l1, 60, y, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 14 });
  k.text(l2, 60, y + s * 1.2, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 14 });
}

// ---------- hình phụ ----------
const glow = (ctx, x, y, r, col, a = 1) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };

// BỤI TRE GAI (bóng tối, to): gò gốc, ~26 cây cong toả ra, chùm lá thõng; o.rim = viền sáng ấm phía trái (đèn), o.hollow = hốc đen ở gốc.
function tre(k, cx, by, w, h, o = {}) {
  const { ctx } = k, r = (i) => k.rand((o.seed ?? 0) + i), rim = o.rim ?? 0;
  const culms = [];
  for (let i = 0; i < 26; i++) {
    const u = (i + 0.5) / 26 - 0.5, x0 = cx + u * w * 0.55 + (r(i) - 0.5) * 20, lean = u * 1.6 + (r(i + 40) - 0.5) * 0.4;
    const hh = h * (0.75 + r(i + 80) * 0.3) * (1 - Math.abs(u) * 0.4);
    culms.push({ x0, y0: by - 30 - r(i + 120) * 40, x1: x0 + lean * h * 0.55, y1: by - hh, cxp: x0 + lean * h * 0.06, cyp: by - hh * 0.55, w0: 16 + r(i + 160) * 9, c: i });
  }
  culms.sort((a, b) => a.w0 - b.w0);
  const qp = (c, s) => [(1 - s) ** 2 * c.x0 + 2 * (1 - s) * s * c.cxp + s * s * c.x1, (1 - s) ** 2 * c.y0 + 2 * (1 - s) * s * c.cyp + s * s * c.y1];
  // lá phía sau (tối hơn) để khối tre đặc
  for (const c of culms) for (let j = 0; j < 10; j++) { const s = 0.35 + j * 0.065, [lx, ly] = qp(c, s); for (let m = 0; m < 6; m++) { const a = (c.x1 > c.x0 ? 0.6 : Math.PI - 0.6) + (r(c.c * 61 + j * 6 + m) - 0.5) * 2.2, L = 40 + r(c.c * 61 + j * 6 + m + 9) * 34; ctx.save(); ctx.translate(lx, ly); ctx.rotate(a); ctx.fillStyle = ['#0e140c', '#121a0e', '#0b100a'][(j + m) % 3]; ctx.beginPath(); ctx.ellipse(L * 0.5, 0, L * 0.5, 7, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
  // gò gốc
  P(ctx, '#140f0a', 3, () => { ctx.moveTo(cx - w * 0.45, by + 10); ctx.bezierCurveTo(cx - w * 0.4, by - 70, cx - w * 0.15, by - 110, cx, by - 112); ctx.bezierCurveTo(cx + w * 0.18, by - 110, cx + w * 0.42, by - 68, cx + w * 0.47, by + 10); ctx.closePath(); }, '#050403');
  culms.forEach((c, i) => {
    const col = ['#26301a', '#2c361e', '#222a16', '#303a20'][i % 4];
    for (let s = 0; s < 1; s += 0.08) { const [ax, ay] = qp(c, s), [bx, by2] = qp(c, s + 0.08), wd = c.w0 * (1 - s * 0.75);
      ctx.lineCap = 'round'; ctx.strokeStyle = '#050403'; ctx.lineWidth = wd + 4; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by2); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.stroke();
      if (rim && c.x0 < cx) { ctx.strokeStyle = `rgba(255,190,110,${0.22 * rim})`; ctx.lineWidth = wd * 0.3; ctx.beginPath(); ctx.moveTo(ax - wd * 0.3, ay); ctx.lineTo(bx - wd * 0.3, by2); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(150,150,100,0.35)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx - wd * 0.5, by2); ctx.lineTo(bx + wd * 0.5, by2); ctx.stroke(); }
  });
  // gai tăm rối quanh gốc
  ctx.strokeStyle = '#0a0806'; ctx.lineWidth = 3;
  for (let i = 0; i < 110; i++) { const x = cx + (r(i + 300) - 0.5) * w * 0.85, y = by - 20 - r(i + 400) * 200, a = r(i + 500) * TAU, l = 20 + r(i + 600) * 34; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.lineTo(x + Math.cos(a + 0.6) * l * 1.5, y + Math.sin(a + 0.6) * l * 1.5); ctx.stroke(); }
  // lá phía trước
  culms.forEach((c, i) => { for (let j = 0; j < 8; j++) { const s = 0.45 + j * 0.07, [lx, ly] = qp(c, s); for (let m = 0; m < 4; m++) { const a = (c.x1 > c.x0 ? 0.5 : Math.PI - 0.5) + (r(i * 50 + j * 5 + m + 2000) - 0.5) * 1.6, L = 34 + r(i * 50 + j * 5 + m + 2007) * 28; ctx.save(); ctx.translate(lx, ly); ctx.rotate(a); ctx.fillStyle = ['#1e2c16', '#24341a', '#1a2612', '#2a3a1e'][(i + j + m) % 4]; ctx.beginPath(); ctx.ellipse(L * 0.5, 0, L * 0.5, 5.5, 0, 0, TAU); ctx.fill(); ctx.restore(); } } });
  if (o.hollow) { // hốc tối giữa các gốc tre (chỗ tiếng huýt vọng ra) — chỉ là bóng tối, không có hình người
    ctx.save(); ctx.filter = 'blur(26px)'; ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.beginPath(); ctx.ellipse(o.hollow[0], o.hollow[1], o.hollow[2], o.hollow[3], 0, 0, TAU); ctx.fill(); ctx.restore();
  }
}

// TIẾNG HUÝT: vệt sóng trắng mảnh phát sáng đi theo đường cong bezier từ (x0,y0) → (x3,y3); biên độ nhỏ dần về cuối; o.curl = đuôi láy vút lên ở đầu nguồn.
function tieng(k, pts, o = {}) {
  const { ctx } = k, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = pts, n = 160, amp = o.amp ?? 22, len = o.len ?? 9;
  const B = (t) => { const u = 1 - t; return [u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3, u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3]; };
  const line = [];
  for (let i = 0; i <= n; i++) { const t = i / n, [x, y] = B(t), [xa, ya] = B(Math.min(1, t + 0.01)), [xb, yb] = B(Math.max(0, t - 0.01)); const dx = xa - xb, dy = ya - yb, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; const a = amp * (o.grow ? t : 1 - t * 0.65) * Math.sin(t * TAU * len); line.push([x + nx * a, y + ny * a]); }
  const stroke = (w, col, blur) => { ctx.save(); if (blur) ctx.filter = `blur(${blur}px)`; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = 1; i < line.length; i++) { ctx.globalAlpha = o.fade ? 1 - (i / n) * o.fade : 1; ctx.beginPath(); ctx.moveTo(...line[i - 1]); ctx.lineTo(...line[i]); ctx.stroke(); } ctx.restore(); };
  const c = o.color ?? '235,242,255';
  stroke((o.w ?? 7) * 4, `rgba(${c},0.25)`, 14);
  stroke((o.w ?? 7) * 1.8, `rgba(${c},0.45)`, 4);
  stroke(o.w ?? 7, `rgba(${c},0.95)`, 0);
}
// NỐT NHẠC nhỏ (móc đơn) trắng phát sáng.
function not(k, x, y, s = 1, rot = 0, a = 1, col = '235,242,255') {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a;
  ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = `rgba(${col},0.45)`; ctx.beginPath(); ctx.ellipse(0, -30 * s, 34 * s, 50 * s, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.ellipse(0, 0, 17 * s, 12 * s, -0.4, 0, TAU); ctx.fill();
  ctx.fillRect(13 * s, -70 * s, 6 * s, 70 * s);
  ctx.beginPath(); ctx.moveTo(19 * s, -70 * s); ctx.bezierCurveTo(36 * s, -58 * s, 44 * s, -44 * s, 34 * s, -24 * s); ctx.bezierCurveTo(38 * s, -42 * s, 30 * s, -50 * s, 19 * s, -54 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// Môi chụm huýt sáo cho búp bê nhìn nghiêng quay phải: xoá miệng cũ (mảng da) rồi vẽ đôi môi tròn nhô ra mép mặt.
// c = kết quả ch(); R0 = bán kính đầu (đơn vị búp bê); skin = màu da.
function chum(k, c, x, R0, skin) {
  const { ctx } = k, R = R0 * c.s, hy = c.head[1], my = hy + R * 0.55;
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(x + R * 0.71, my, R * 0.12, R * 0.09, 0, 0, TAU); ctx.fill();
  P(ctx, '#b4705a', 2.4, () => ctx.ellipse(x + R * 0.88, my - R * 0.01, R * 0.075, R * 0.085, 0, 0, TAU));
  P(ctx, '#3a160e', 0, () => ctx.ellipse(x + R * 0.91, my - R * 0.01, R * 0.03, R * 0.04, 0, 0, TAU));
}
// Nếp nhăn tuổi già (mặt nhìn thẳng): trán, đuôi mắt, rãnh mũi má. (hx, hy) tâm đầu, R bán kính (px).
function nhan(k, hx, hy, R) {
  const { ctx } = k; ctx.save(); ctx.strokeStyle = 'rgba(70,40,24,0.55)'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, R * 0.028);
  for (const [dy, w] of [[-0.42, 0.42], [-0.32, 0.5]]) { ctx.beginPath(); ctx.moveTo(hx - R * w, hy + R * dy); ctx.quadraticCurveTo(hx, hy + R * (dy - 0.06), hx + R * w, hy + R * dy); ctx.stroke(); }
  for (const sg of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(hx + sg * R * 0.2, hy + R * 0.38); ctx.quadraticCurveTo(hx + sg * R * 0.3, hy + R * 0.55, hx + sg * R * 0.24, hy + R * 0.7); ctx.stroke(); // rãnh mũi má
    for (const a of [-0.2, 0.12]) { ctx.beginPath(); ctx.moveTo(hx + sg * R * 0.56, hy + R * (0.1 + a * 0.5)); ctx.lineTo(hx + sg * R * 0.68, hy + R * (0.1 + a)); ctx.stroke(); } // vết chân chim
    ctx.beginPath(); ctx.moveTo(hx + sg * R * 0.26, hy + R * 0.3); ctx.quadraticCurveTo(hx + sg * R * 0.36, hy + R * 0.35, hx + sg * R * 0.46, hy + R * 0.3); ctx.stroke(); // bọng mắt
  }
  ctx.restore();
}
// Trời sẩm/đêm + luỹ tre xa + nước ao. Trả mặt bờ xa BO.
function aoNen(k, BO, top, hor, seedX = 0) {
  const { ctx } = k;
  const sky = ctx.createLinearGradient(0, 0, 0, BO); sky.addColorStop(0, top); sky.addColorStop(1, hor); ctx.fillStyle = sky; ctx.fillRect(0, 0, 1920, 1080);
  for (let i = 0; i < 7; i++) P(ctx, 'rgba(20,22,32,0.45)', 0, () => ctx.ellipse(k.rand(i + 50 + seedX) * 1920, 50 + k.rand(i + 51 + seedX) * (BO - 200), 320, 56, 0, 0, TAU));
  P(ctx, '#101510', 0, () => { ctx.moveTo(0, BO); for (let x = 0; x <= 1960; x += 40) ctx.lineTo(x, BO - 44 - Math.abs(Math.sin(x * 0.012 + seedX)) * 46 - k.rand(x + seedX) * 16); ctx.lineTo(1960, BO); ctx.closePath(); });
  P(ctx, '#1a1610', 0, () => ctx.rect(0, BO - 8, 1920, 20));
  const gw = ctx.createLinearGradient(0, BO, 0, 1080); gw.addColorStop(0, '#24302e'); gw.addColorStop(1, '#0a1210'); ctx.fillStyle = gw; ctx.fillRect(0, BO + 12, 1920, 1080);
}
const vetDen = (k, x, y0, y1, a = 1) => { const { ctx } = k; for (let i = 0; i < 20; i++) { const u = i / 19, y = y0 + u * (y1 - y0), w = 18 + u * 90, sx = Math.sin(i * 1.7) * 12; ctx.fillStyle = `rgba(255,190,100,${(0.08 + 0.32 * u) * a})`; ctx.beginPath(); ctx.ellipse(x + sx, y, w, 3 + u * 4, 0, 0, TAU); ctx.fill(); } };
const beo = (k, BO, n, skip) => { const { ctx } = k; for (let i = 0; i < n; i++) { const x = k.rand(i + 2000) * 1920, yy = BO + 26 + k.rand(i + 3000) ** 0.6 * (1080 - BO); if (skip && skip(x, yy)) continue; ctx.fillStyle = ['#3a4a22', '#465828', '#34441e'][i % 3]; ctx.beginPath(); ctx.ellipse(x, yy, 3 + (yy - BO) * 0.009, 1.3 + (yy - BO) * 0.0035, 0, 0, TAU); ctx.fill(); } };
const gonMat = (k, BO) => { const { ctx } = k; ctx.strokeStyle = 'rgba(190,206,206,0.12)'; ctx.lineWidth = 2.5; for (let i = 0; i < 7; i++) { const yy = BO + 60 + i * 64; ctx.beginPath(); for (let x = 0; x <= 1960; x += 40) { const y = yy + Math.sin(x * 0.017 + i * 1.3) * 3; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } };

// ---------- A: CẬU BÉ Ở CẦU AO, TIẾNG HUÝT ĐÁP TỪ BỤI TRE ----------
function sceneA(k, face = 'fear') {
  const { ctx } = k, BO = 600, TX = 1720, TY = 700;
  aoNen(k, BO, '#181c2c', '#5a5066');
  ctx.save(); ctx.translate(0, 2 * TY + 24); ctx.scale(1, -0.5); ctx.globalAlpha = 0.32; tre(k, TX, TY, 960, 920, { seed: 7 }); ctx.restore(); // bóng tre dưới nước
  beo(k, BO, 700, (x, y) => x > 950 && x < 1450 && y < 900);
  gonMat(k, BO);
  tre(k, TX, TY, 960, 920, { seed: 7, rim: 1, hollow: [1640, 610, 180, 110] });
  vetDen(k, 1030, 680, 1040);
  // cầu ao ba tấm ván + cọc
  const X0 = 720, X1 = 1460, Y = 1036;
  for (const cx of [X0 + 160, X0 + 420, X1 - 30]) P(ctx, '#2a1e12', 3, () => ctx.rect(cx - 10, Y + 10, 20, 120), '#0a0604');
  for (let i = 0; i < 3; i++) P(ctx, ['#7a5a38', '#6a4c30', '#846240'][i], 3.5, () => ctx.rect(X0 + i * 6, Y - 10 + i * 10, X1 - X0 - i * 12, 11), '#140c06');
  // CẬU BÉ đứng mép cầu ao, nhìn nghiêng về bụi tre, môi còn chụm, sững người
  const bx = 1185, c = ch(k, bx, Y - 6, 700, { ...TOI_10, view: 'side', face, look: 1, arms: 'down', shadow: false, lw: 1.4 });
  chum(k, c, bx, 22, '#e0b48c');
  shade(k, 0.5, [{ x: 1170, y: 600, r: 640, warm: 1 }, { x: 1030, y: 920, r: 380 }, { x: 1680, y: 360, r: 520 }], { vig: 0.4 });
  sepia(k, 0.35);
  // tiếng huýt đáp: từ hốc tối giữa các gốc tre bay về phía cậu bé (vẽ sau shade cho sáng; đậm ở nguồn, nhạt dần về phía cậu bé)
  glow(ctx, 1680, 610, 160, 'rgba(190,210,255,A)', 0.25);
  tieng(k, [[1700, 600], [1620, 520], [1570, 670], [1475, 600]], { amp: 24, len: 5, w: 9, fade: 0.6 });
  not(k, 1680, 470, 1.15, 0.15, 0.95); not(k, 1560, 510, 0.85, -0.12, 0.85);
  title(k, 'AI HUÝT ĐÁP', 'TRONG BỤI TRE?', { qSize: 132, qW: 880 });
}
export const a = (k) => sceneA(k, 'fear');

// ---------- B: NHÌN TỪ BỤI TRE VÀO: ĐÈN DẦU TRÊN BẬU CỬA SỔ, MẶT ÔNG SAU SONG GỖ ----------
export function b(k) {
  const { ctx } = k;
  const W0 = 980, W1 = 1990, T0 = 160, SILL = 830; // cửa sổ (tràn mép phải)
  P(ctx, '#3a3428', 0, () => ctx.rect(0, 0, 1920, 1080)); // tường vôi mặt sau nhà
  ctx.fillStyle = 'rgba(20,16,10,0.25)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(k.rand(i + 900) * 1920, 80 + k.rand(i + 901) * 900, 110, 50, 0, 0, TAU); ctx.fill(); }
  P(ctx, '#1a120c', 0, () => ctx.rect(W0, T0, W1 - W0, SILL - T0)); // trong buồng
  // ÔNG NỘI sau cửa sổ (đầu + vai), mặt hướng ra bụi tre
  const ox = 1610, oy = 1105, oh = 875;
  ctx.save(); ctx.beginPath(); ctx.rect(W0, T0, W1 - W0, SILL - T0); ctx.clip();
  const o = ch(k, ox, oy, oh, { ...ONG, kind: 'man', view: 'front', face: 'sad', arms: 'down', shadow: false, lw: 1.4 });
  nhan(k, ox, o.head[1], 21 * o.s);
  ctx.restore();
  const den = denHK(k, 1110, SILL - 4, 1.45, { lit: 1, bac: 0.7 }); // ĐÈN DẦU HOA KỲ trên bậu
  for (const x of [1250, 1470, 1765]) { P(ctx, '#4a3220', 3, () => ctx.roundRect(x - 13, T0, 26, SILL - T0, 10), '#120a04'); for (let j = 1; j < 5; j++) P(ctx, '#5a3e26', 2.5, () => ctx.ellipse(x, T0 + j * (SILL - T0) / 5, 17, 9, 0, 0, TAU), '#120a04'); } // song gỗ tiện
  ctx.lineWidth = 34; ctx.strokeStyle = '#2a1c10'; ctx.strokeRect(W0 - 17, T0 - 17, W1 - W0 + 34, SILL - T0 + 34);
  P(ctx, '#4a3424', 4, () => { ctx.moveTo(W0 - 70, SILL); ctx.lineTo(W1 + 70, SILL); ctx.lineTo(W1 + 50, SILL + 40); ctx.lineTo(W0 - 50, SILL + 40); ctx.closePath(); }, '#0e0804');
  // lá tre tiền cảnh (đứng trong bụi tre nhìn vào)
  for (let i = 0; i < 80; i++) { const x = 860 + k.rand(i + 7000) * 1150, y = -50 + k.rand(i + 7100) * 150, a = 1.0 + (k.rand(i + 7200) - 0.5) * 1.4, L = 60 + k.rand(i + 7300) * 60; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#070a06'; ctx.beginPath(); ctx.ellipse(L / 2, 0, L / 2, 10, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  shade(k, 0.7, [{ x: den.lua[0], y: den.lua[1], r: 760, warm: 1.2 }, { x: 1580, y: 480, r: 440 }], { vig: 0.5 });
  glow(ctx, den.lua[0], den.lua[1], 230, 'rgba(255,190,100,A)', 0.55);
  sepia(k, 0.35);
  title(k, '45 NĂM THẮP ĐÈN', 'VÌ AI?', { panel: 980, qSize: 132, qW: 880 });
}

// ---------- C: MẶT AO ĐÊM, GỢN NƯỚC ĐI VỀ CẦU AO, KHÔNG NGƯỜI ----------
export function c(k) {
  const { ctx } = k, BO = 470, TX = 1530, TY = 520;
  aoNen(k, BO, '#121626', '#463e50', 3);
  ctx.save(); ctx.translate(0, 2 * TY + 16); ctx.scale(1, -0.45); ctx.globalAlpha = 0.3; tre(k, TX, TY, 800, 640, { seed: 21 }); ctx.restore();
  // đường lội: từ gốc tre về mép cầu ao (cong nhẹ), bèo rẽ hai bên
  const B = (t) => { const p = [[1440, 560], [1250, 640], [1150, 760], [960, 905]], u = 1 - t; return [0, 1].map((j) => u ** 3 * p[0][j] + 3 * u * u * t * p[1][j] + 3 * u * t * t * p[2][j] + t ** 3 * p[3][j]); };
  const near = (x, y) => { for (let t = 0; t <= 1; t += 0.05) { const [px, py] = B(t); if (Math.abs(x - px) < 40 + t * 90 && Math.abs(y - py) < 24 + t * 30) return true; } return false; };
  beo(k, BO, 1100, near);
  gonMat(k, BO);
  tre(k, TX, TY, 800, 640, { seed: 21, rim: 0.6 });
  vetDen(k, 1000, 560, 1000, 0.9);
  // chuỗi gợn: lớn dần khi lại gần cầu ao
  [0.12, 0.34, 0.56, 0.78, 0.97].forEach((t, i) => { const [x, y] = B(t); gon(k, x, y, { p: 0.2 + i * 0.1, n: 3, r: 70 + i * 50, a: 0.6 + i * 0.08, lw: 3 + i }); });
  // cầu ao ba tấm ván (tiền cảnh, phối cảnh chạy ra ao)
  const v = [[500, 1100], [760, 905], [1060, 905], [1140, 1100]], L = (a, b, u) => a + (b - a) * u;
  for (let i = 0; i < 3; i++) { const u0 = i / 3, u1 = (i + 1) / 3; P(ctx, ['#6a4c30', '#5c422a', '#74563a'][i], 3.5, () => { ctx.moveTo(L(v[0][0], v[3][0], u0) + 4, 1100); ctx.lineTo(L(v[1][0], v[2][0], u0) + 2, 905); ctx.lineTo(L(v[1][0], v[2][0], u1) - 2, 905); ctx.lineTo(L(v[0][0], v[3][0], u1) - 4, 1100); ctx.closePath(); }, '#120a04'); }
  P(ctx, '#2a1e12', 3, () => ctx.rect(760, 905, 300, 14), '#0a0604');
  ctx.fillStyle = 'rgba(14,18,18,0.55)'; ctx.beginPath(); ctx.ellipse(930, 930, 120, 20, 0, 0, TAU); ctx.fill(); // mép ván ướt
  shade(k, 0.58, [{ x: 1080, y: 800, r: 660, warm: 1 }], { vig: 0.5 });
  sepia(k, 0.35);
  title(k, 'AI ĐANG LỘI', 'VỀ CẦU AO?', { qSize: 132, qW: 880 });
}
