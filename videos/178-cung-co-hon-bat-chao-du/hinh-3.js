// Hình chương 3 "Cái Ghế Đẩu Đầu Ngõ" + đầu chương 4 "Chữ Dưới Đáy Bát" (s17–s23) — Cúng Cô Hồn.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay() (như tập 165/168/172): phụ đề cứng nằm ở y ≈ 975–1035 của dải hình,
// nên người / đồ vật chính luôn được soi lên trên phần đó.
import { shade, quote, tag, chapter, dust } from '/channel/nhan-gian.js';
import { doll } from '/channel/nhan-gian-doll.js';
import {
  AMBER, COLD, BA, ME, BO, TOI_12, TOI_16, ONG_TU,
  ch, after, tayCan, batSanh, gheDau, ngo, NGO, NGO_DEN, nhaTrong, dk, lt,
} from './chung.js';

// ---------- máy quay (chép từ tập 172 hinh-1.js) ----------
const TAU = Math.PI * 2, LINE = '#2c1f17';
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
const T = (k) => k.gt ?? 0;
const R = (k, i) => k.rand(Math.abs(Math.round(i)) + 11);
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
// Tiến độ theo thời gian thật (giây trong cảnh).
const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - t0) / Math.max(0.01, dur)));
// Nhép miệng trong khoảng [t0, t1].
const noi = (k, t0, t1, a = 0.55) => (k.t > t0 && k.t < t1 ? a : 0);
const cu = (k, c) => (Array.isArray(c) ? k.cue(c[0], c[1]) : k.cue(c));
// shade() phủ tối thế giới 1920×HX để soi() hạ máy quay xuống thấp mà mép dưới không bị sáng (như tập 165).
const HX = 1700;
function shade2(k, a, lights, o) { const H = k.H; k.H = HX; try { shade(k, a, lights, o); } finally { k.H = H; } }
// Máy quay riêng trong cảnh: điểm thế giới (x, y) hiện ở giữa dải hình, phóng s.
function soi(k, x, y, s, fn) {
  const m = 540 / s, n = 450 / s;
  y = Math.max(m, Math.min(HX - m, y)); x = Math.max(n, Math.min(1920 - n, x));
  k.group({ x: 960, y: 540, s }, () => k.group({ x: -x, y: -y }, fn));
}
// Mốc máy quay: [[mốc (giây | cue | [cue, lệch]), x, y, s], …] → nội suy mượt giữa hai mốc liền nhau.
function cam(k, keys) {
  const ts = keys.map((q) => cu(k, q[0]));
  let i = 0; while (i < keys.length - 1 && k.t >= ts[i + 1]) i++;
  const a = keys[i], b = keys[i + 1];
  if (!b || k.t <= ts[i]) return a.slice(1);
  const u = k.ease.inOut(cl((k.t - ts[i]) / (ts[i + 1] - ts[i])));
  return [1, 2, 3].map((j) => lerp(a[j], b[j], u));
}
const quay = (k, keys, fn) => { const [x, y, s] = cam(k, keys); soi(k, x, y, s, fn); };

// ---------- tay búp bê với tới điểm thế giới (nhìn nghiêng) — chép từ tập 172 ----------
const KB = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
function tayToi(Pr, x, y, h, o, near, far) {
  const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), dir = o.flip ? -1 : 1;
  const cut = o.action === 'sit' ? body * 0.32 : o.action === 'kneel' ? body * 0.28 : 0;
  const th = ((o.lean ?? 0) + (Pr.kind === 'old' ? 4 : 0)) * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th), shY = -body + 6;
  const loc = ([wx, wy]) => { const dx = ((wx - x) / s) * dir, dy = (wy - y) / s - cut; return [dx * c + dy * sn, -dx * sn + dy * c]; };
  const bend = (S, H) => { const v = [H[0] - S[0], H[1] - S[1]]; return [S[0] + v[0] / 2 - 0.2 * v[1], S[1] + v[1] / 2 + 0.2 * v[0]]; };
  const out = {};
  if (near) { const H = loc(near), E = bend([1, shY], H); out.r = [[E[0] - 1, E[1] - shY], [H[0] - 1, H[1] - shY]]; }
  if (far) { const H = loc(far), E = bend([-1, shY], H); out.l = [[(E[0] + 3) / 0.8, E[1] - shY], [(H[0] + 3) / 0.8, H[1] - shY]]; }
  return out;
}
function tayNg(Pr, x, y, h, hd = [3, 25], o = {}) { const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), dir = o.flip ? -1 : 1, cut = o.action === 'sit' ? body * 0.32 : o.action === 'kneel' ? body * 0.28 : 0; return [x + dir * (1 + hd[0]) * s, y + (-body + 6 + hd[1] + cut) * s]; }
// Như tayToi nhưng kéo điểm đích về trong tầm tay (tay không bị dãn dài) → [arms, tayGần, tayXa].
function voi(Pr, x, y, h, o, near, far) {
  const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), L = 26 * s, sh = tayNg(Pr, x, y, h, [0, 0], o);
  const kep = (p) => { if (!p) return p; const dx = p[0] - sh[0], dy = p[1] - sh[1], d = Math.hypot(dx, dy); return d <= L ? p : [sh[0] + (dx / d) * L, sh[1] + (dy / d) * L]; };
  const a = kep(near), b = kep(far);
  return [tayToi(Pr, x, y, h, o, a, b), a, b];
}
// Tay cận cảnh (tayCan) đặt sao cho ĐẦU NGÓN TAY chạm đúng điểm tip; vai ở sh (thường ngoài khung).
function tayDen(k, sh, tip, o = {}) {
  const u = (o.w ?? 60) / 60, hl = ({ flat: 150, grip: 106, point: 156 })[o.pose ?? 'flat'] * u;
  const dx = tip[0] - sh[0], dy = tip[1] - sh[1], d = Math.max(1, Math.hypot(dx, dy));
  tayCan(k, sh[0], sh[1], tip[0] - (dx / d) * hl, tip[1] - (dy / d) * hl, o);
}

// ---------- ánh sáng ----------
const GX = NGO.ghe, FL = NGO.floor;           // ghế đẩu đầu ngõ (x 1500), mặt ngõ (y 900)
const NHA_FL = 884;                           // nền bếp (nhaTrong: nền gạch từ y 880)
const chang = (k, more = []) => shade2(k, 0.5, [{ x: 1450, y: 120, r: 1500 }, ...more], { vig: 0.55 });
const dem = (k, more = []) => shade2(k, 0.76, [NGO_DEN(620), { x: NGO.den.x - 70, y: NGO.den.y + 10, r: 240, warm: 1 }, ...more], { vig: 0.6 });
const sang = (k, more = []) => shade2(k, 0.24, [{ x: 1500, y: 220, r: 1600 }, ...more], { vig: 0.45 });
const ngay = (k, more = []) => shade2(k, 0.16, [{ x: 960, y: 260, r: 1800 }, ...more], { vig: 0.42 });
const trongNgay = (k, more = []) => shade2(k, 0.3, [{ x: 1510, y: 560, r: 1150 }, ...more], { vig: 0.5 });

// ---------- đạo cụ & con vật của chương ----------
// Nét tay chân tròn đầu có viền (toạ độ cục bộ).
function limb(ctx, ax, ay, bx, by, w, col, lw = 2.4) { ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.strokeStyle = LINE; ctx.lineWidth = w + lw * 2; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); }

// CON MÈO MƯỚP đi ngang ngõ (nhìn nghiêng, đầu quay phải; o.flip quay trái). (x, y) = chân trên mặt đất; dài ~110·s.
// Dáng đi chéo (chân trước gần cùng nhịp chân sau xa), pha bước lấy từ x. o.fur màu lông · o.look 0..1 ngoảnh nhìn.
function meo(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = T(k), dir = o.flip ? -1 : 1, lw = 2.2;
  const fur = o.fur ?? '#c98a48', dark = dk(fur, 0.38), belly = lt(fur, 0.55);
  const ph = o.walk ? (x * dir) / (11 * s) : 0;
  const leg = (hx, off, col) => { // chân: hông (hx, -30) → bàn chân; nhấc lên khi vung về trước
    const a = o.walk ? Math.sin(ph + off) * 0.42 : 0, lift = o.walk ? Math.max(0, Math.cos(ph + off)) * 4 : 0;
    const fx = hx + Math.sin(a) * 28, fy = -Math.cos(a) * 28 + 28 - 1 - lift;
    const kx = hx + Math.sin(a) * 13 + (hx < 0 ? -3 : 2), ky = -30 + 14;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(hx, -32); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy);
    ctx.strokeStyle = LINE; ctx.lineWidth = 7 + lw * 2; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.stroke();
    P(ctx, col === fur ? belly : dk(belly, 0.2), lw * 0.8, () => ctx.ellipse(fx + 2, fy - 1.5, 5, 3, 0, 0, TAU));
  };
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  ctx.save(); ctx.filter = 'blur(3px)'; ctx.fillStyle = 'rgba(20,14,10,0.3)'; ctx.beginPath(); ctx.ellipse(0, 1, 46, 4, 0, 0, TAU); ctx.fill(); ctx.restore();
  // đuôi dựng cong (sau thân)
  const sw = Math.sin(t * 2.3) * 4;
  ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-34, -38); ctx.bezierCurveTo(-54, -42, -60, -66 + sw, -50, -84 + sw);
  ctx.strokeStyle = LINE; ctx.lineWidth = 9 + lw * 2; ctx.stroke(); ctx.strokeStyle = fur; ctx.lineWidth = 9; ctx.stroke();
  ctx.strokeStyle = dark; ctx.lineWidth = 9; for (const u of [0.35, 0.6, 0.85]) { ctx.save(); ctx.setLineDash([3, 40]); ctx.lineDashOffset = -u * 60; ctx.stroke(); ctx.restore(); }
  // chân phía xa
  leg(-24, Math.PI, dark); leg(22, 0, dark);
  // thân
  P(ctx, fur, lw, () => { ctx.moveTo(-38, -34); ctx.bezierCurveTo(-36, -50, -14, -52, 8, -50); ctx.bezierCurveTo(24, -49, 34, -46, 38, -38); ctx.quadraticCurveTo(40, -24, 28, -22); ctx.bezierCurveTo(10, -18, -16, -18, -30, -22); ctx.quadraticCurveTo(-40, -25, -38, -34); ctx.closePath(); });
  P(ctx, belly, 0, () => ctx.ellipse(2, -22.5, 24, 4.5, 0, 0, TAU));
  ctx.strokeStyle = dark; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const x0 = -28 + i * 12; ctx.beginPath(); ctx.moveTo(x0, -49.5); ctx.quadraticCurveTo(x0 + 4, -42, x0 + 1, -35); ctx.stroke(); } // vằn mướp
  // chân phía gần
  leg(-20, 0, fur); leg(26, Math.PI, fur);
  // đầu
  ctx.save(); ctx.translate(42, -50); ctx.rotate(-0.08 + (o.look ?? 0) * 0.15);
  P(ctx, dark, lw, () => { ctx.moveTo(-11, -6); ctx.lineTo(-9, -22); ctx.lineTo(-1, -10); ctx.closePath(); }); // tai xa
  P(ctx, fur, lw, () => ctx.ellipse(0, 0, 14, 12.5, 0, 0, TAU));
  P(ctx, fur, lw, () => { ctx.moveTo(-3, -9); ctx.lineTo(3, -25); ctx.lineTo(10, -8); ctx.closePath(); }); // tai gần
  P(ctx, '#d89a8a', 0, () => { ctx.moveTo(0, -10); ctx.lineTo(3.5, -20); ctx.lineTo(7, -10); ctx.closePath(); });
  P(ctx, belly, 0, () => ctx.ellipse(10, 5, 8, 6, 0, 0, TAU)); // mõm
  P(ctx, '#c86a6a', 0, () => { ctx.moveTo(14.5, 1); ctx.lineTo(18, 1); ctx.lineTo(16.2, 3.6); ctx.closePath(); }); // mũi
  ctx.strokeStyle = LINE; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(16.2, 3.6); ctx.quadraticCurveTo(15, 7, 11.5, 6.5); ctx.stroke();
  P(ctx, '#d8c25a', 1.4, () => ctx.ellipse(6, -3, 3.6, 2.8, -0.15, 0, TAU)); // mắt
  P(ctx, '#1a120c', 0, () => ctx.ellipse(6.6, -3, 1, 2.4, 0, 0, TAU));
  ctx.strokeStyle = 'rgba(250,245,230,0.85)'; ctx.lineWidth = 0.9; for (const a of [-0.15, 0.05, 0.25]) { ctx.beginPath(); ctx.moveTo(14, 4); ctx.lineTo(14 + Math.cos(a) * 18, 4 + Math.sin(a) * 18); ctx.stroke(); } // ria
  ctx.strokeStyle = dark; ctx.lineWidth = 2.4; for (const xx of [-6, -1]) { ctx.beginPath(); ctx.moveTo(xx, -11.5); ctx.lineTo(xx + 1, -6); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}

// CON CHÓ VÀNG nhà ông Tư (chó ta lông vàng, tai vểnh, đuôi cong). Nhìn nghiêng, đầu quay phải (o.flip quay trái).
// (x, y) = chân trên mặt đất; ngồi cao ~100·s. o.pose 'sit' (mặc định) | 'lie' (nằm ngủ, cằm gối lên hai chân trước)
// · o.sleep mắt nhắm · o.tilt ngẩng/cúi đầu (rad) · o.dk. Trả { collar } = toạ độ thế giới vòng cổ (để buộc dây).
function choVang(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, dir = o.flip ? -1 : 1, t = T(k), lw = 2.3;
  const fur = dk('#c8924a', d), lite = dk('#ecc895', d), dark = dk('#96632e', d), nose = '#1e1612', band = dk('#a83a2a', d);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.lineJoin = 'round';
  ctx.save(); ctx.filter = 'blur(3px)'; ctx.fillStyle = 'rgba(20,14,10,0.32)'; ctx.beginPath(); ctx.ellipse(0, 1, o.pose === 'lie' ? 52 : 36, 4, 0, 0, TAU); ctx.fill(); ctx.restore();
  let collar;
  if (o.pose === 'lie') {
    const br = Math.sin(t * 1.6) * 0.8; // thở
    ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-36, -8); ctx.bezierCurveTo(-52, -4, -50, 4, -30, 3); // đuôi cuộn sát đất
    ctx.strokeStyle = LINE; ctx.lineWidth = 7 + lw * 2; ctx.stroke(); ctx.strokeStyle = fur; ctx.lineWidth = 7; ctx.stroke();
    P(ctx, fur, lw, () => ctx.ellipse(-4, -14 - br, 35, 14 + br, 0, 0, TAU));
    P(ctx, lite, 0, () => ctx.ellipse(-2, -4, 26, 3.6, 0, 0, TAU));
    P(ctx, dark, 0, () => ctx.ellipse(-8, -25 - br, 22, 3, 0, 0, TAU)); // sống lưng sẫm
    P(ctx, fur, lw, () => ctx.ellipse(-26, -12, 14, 10, -0.2, 0, TAU)); // đùi sau gập
    limb(ctx, 14, -7, 40, -3, 7, dark, lw); limb(ctx, 12, -5, 42, -1.5, 7.5, fur, lw);
    P(ctx, lite, lw * 0.8, () => ctx.ellipse(44, -2, 5.5, 3.2, 0, 0, TAU));
    ctx.save(); ctx.translate(30, -15);
    P(ctx, dark, lw, () => { ctx.moveTo(-9, -6); ctx.lineTo(-14, -18); ctx.lineTo(-2, -10); ctx.closePath(); });
    P(ctx, fur, lw, () => ctx.ellipse(0, 0, 12, 10.5, 0, 0, TAU));
    P(ctx, lite, lw, () => { ctx.moveTo(6, -4); ctx.quadraticCurveTo(19, -4, 20, 1); ctx.quadraticCurveTo(19, 6, 7, 6); ctx.closePath(); });
    P(ctx, nose, 0, () => ctx.ellipse(19.5, 0, 2.6, 2.2, 0, 0, TAU));
    P(ctx, fur, lw, () => { ctx.moveTo(-6, -7); ctx.lineTo(-6, -21); ctx.lineTo(2, -9); ctx.closePath(); });
    ctx.strokeStyle = LINE; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(5, -3, 2.6, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = band; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(18, -26); ctx.quadraticCurveTo(21, -16, 18, -6); ctx.stroke();
    collar = [19, -16];
  } else {
    const wag = Math.sin(t * 4.5) * 0.12;
    ctx.save(); ctx.translate(-28, -14); ctx.rotate(wag); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-14, -4, -20, -22, -8, -30); // đuôi cong vồng
    ctx.strokeStyle = LINE; ctx.lineWidth = 7 + lw * 2; ctx.stroke(); ctx.strokeStyle = fur; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
    limb(ctx, 6, -40, 6, -3, 7.5, dark, lw); // chân trước phía xa
    P(ctx, dk(lite, 0.15), lw * 0.8, () => ctx.ellipse(9, -2.5, 5.5, 3.2, 0, 0, TAU));
    P(ctx, fur, lw, () => { ctx.moveTo(-31, -16); ctx.bezierCurveTo(-34, -42, -16, -60, 2, -66); ctx.lineTo(15, -61); ctx.bezierCurveTo(21, -47, 18, -31, 12, -20); ctx.quadraticCurveTo(0, -8, -14, -4); ctx.quadraticCurveTo(-29, -4, -31, -16); ctx.closePath(); });
    P(ctx, dark, 0, () => { ctx.moveTo(-28, -30); ctx.bezierCurveTo(-24, -48, -10, -60, 2, -64); ctx.lineTo(-2, -58); ctx.bezierCurveTo(-14, -52, -24, -42, -26, -28); ctx.closePath(); }); // sống lưng sẫm
    P(ctx, lite, 0, () => ctx.ellipse(12, -38, 5, 13, 0.12, 0, TAU)); // ngực sáng
    P(ctx, fur, lw, () => ctx.ellipse(-12, -17, 15, 13, -0.3, 0, TAU)); // đùi sau
    P(ctx, lite, lw, () => ctx.ellipse(-1, -3, 12, 4, 0, 0, TAU));    // bàn chân sau
    limb(ctx, 12, -40, 13, -3, 8, fur, lw);                          // chân trước phía gần
    P(ctx, lite, lw * 0.8, () => ctx.ellipse(16, -2.5, 6, 3.4, 0, 0, TAU));
    ctx.save(); ctx.translate(12, -76); ctx.rotate(o.tilt ?? 0);
    P(ctx, dark, lw, () => { ctx.moveTo(-10, -6); ctx.lineTo(-11, -22); ctx.lineTo(-2, -10); ctx.closePath(); }); // tai xa
    P(ctx, fur, lw, () => ctx.ellipse(0, 0, 13, 11.5, 0, 0, TAU));
    P(ctx, lite, lw, () => { ctx.moveTo(6, -5); ctx.quadraticCurveTo(22, -6, 24, 1); ctx.quadraticCurveTo(22, 7, 8, 7); ctx.closePath(); }); // mõm
    P(ctx, nose, 0, () => ctx.ellipse(23.5, -1, 3, 2.5, 0, 0, TAU));
    ctx.strokeStyle = LINE; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(21, 5); ctx.quadraticCurveTo(16, 7, 12, 5.5); ctx.stroke();
    P(ctx, fur, lw, () => { ctx.moveTo(-6, -8); ctx.lineTo(-3, -26); ctx.lineTo(5, -10); ctx.closePath(); }); // tai gần vểnh
    P(ctx, dark, 0, () => { ctx.moveTo(-3, -11); ctx.lineTo(-2, -21); ctx.lineTo(2, -11); ctx.closePath(); });
    if (o.sleep) { ctx.strokeStyle = LINE; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(7, -3, 2.6, 0.2, Math.PI - 0.2); ctx.stroke(); }
    else { P(ctx, LINE, 0, () => ctx.ellipse(7, -3, 2.3, 2.5, 0, 0, TAU)); P(ctx, '#ffffff', 0, () => ctx.arc(6.2, -4, 0.8, 0, TAU)); P(ctx, dk(lite, 0.1), 0, () => ctx.ellipse(4, -8, 2.2, 1.2, 0, 0, TAU)); }
    ctx.restore();
    ctx.strokeStyle = band; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(2, -64); ctx.quadraticCurveTo(9, -60, 16, -60.5); ctx.stroke();
    collar = [10, -61];
  }
  ctx.restore();
  return { collar: [x + dir * collar[0] * s, y + collar[1] * s] };
}
// Dây thừng buộc chó: từ cổ chó (a) võng xuống tới nút buộc ở gốc cột (b); quấn ba vòng quanh cột (bề rộng cột 14).
function day(k, a, b, sag = 18) {
  const { ctx } = k, mx = (a[0] + b[0]) / 2, my = Math.max(a[1], b[1]) + sag;
  ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]);
  ctx.strokeStyle = LINE; ctx.lineWidth = 5.5; ctx.stroke(); ctx.strokeStyle = '#b8a272'; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(b[0] - (b[0] - NGO.den.x) * 0, b[1] - 6 + i * 6, 10, 3.2, 0, 0.1, Math.PI - 0.1); ctx.strokeStyle = LINE; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = '#c8b282'; ctx.lineWidth = 2.6; ctx.stroke(); }
}

// XE CUB CŨ (Honda Super Cub, nhìn ngang, đầu xe sang phải; o.flip sang trái). (x, y) = giữa hai bánh trên mặt đất; s = đơn vị.
// Bánh r 15, yên cao ~41 đơn vị. o.stand chân chống (mặc định true) · o.smoke 0..1 khói ống xả · o.color · o.dk.
// Trả toạ độ thế giới: seat (chỗ ngồi), peg (để chân), grip (tay nắm phía gần), pipe (miệng ống xả).
function cub(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, dir = o.flip ? -1 : 1, lw = 1.05;
  const body = dk(o.color ?? '#4e7480', d), shield = dk('#d6cbb0', d), chrome = dk('#b8bcbc', d), tire = '#1e1c1a';
  const W = (u, v) => [x + dir * u * s, y + v * s];
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.save(); ctx.filter = 'blur(3px)'; ctx.fillStyle = 'rgba(20,14,10,0.32)'; ctx.beginPath(); ctx.ellipse(0, 0.6, 58, 3, 0, 0, TAU); ctx.fill(); ctx.restore();
  const wheel = (cx) => {
    P(ctx, tire, lw, () => ctx.arc(cx, -15, 15, 0, TAU));
    P(ctx, dk('#3a3836', d), 0, () => ctx.arc(cx, -15, 11.6, 0, TAU));
    P(ctx, chrome, lw * 0.7, () => ctx.arc(cx, -15, 10.6, 0, TAU));
    P(ctx, dk('#2a2826', d), 0, () => ctx.arc(cx, -15, 9.4, 0, TAU));
    ctx.strokeStyle = chrome; ctx.lineWidth = 0.45;
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 3, -15 + Math.sin(a) * 3); ctx.lineTo(cx + Math.cos(a + 0.45) * 9.4, -15 + Math.sin(a + 0.45) * 9.4); ctx.stroke(); }
    P(ctx, chrome, lw * 0.6, () => ctx.arc(cx, -15, 4.4, 0, TAU)); // trống phanh
    P(ctx, dk('#7a7c7c', d), 0, () => ctx.arc(cx, -15, 1.6, 0, TAU));
  };
  wheel(-33); wheel(33);
  P(ctx, dk('#2a2826', d), lw, () => ctx.roundRect(-37, -20.5, 35, 8, 4)); // hộp xích
  ctx.strokeStyle = LINE; ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(15, -14); ctx.quadraticCurveTo(15, -6, 6, -6.5); ctx.lineTo(-16, -8); ctx.stroke(); ctx.strokeStyle = chrome; ctx.lineWidth = 2.6; ctx.stroke(); // cổ pô
  P(ctx, chrome, lw, () => ctx.roundRect(-51, -13.5, 36, 7.5, 3.7)); // bô
  P(ctx, dk('#7e8282', d), 0, () => ctx.roundRect(-44, -12.5, 20, 2.4, 1.2));
  P(ctx, dk('#6e6c68', d), lw, () => ctx.roundRect(-11, -25, 20, 15, 3.5)); // lốc máy
  P(ctx, dk('#8a8884', d), lw, () => ctx.roundRect(6, -23, 12, 10, 2));    // xi-lanh nằm ngang
  ctx.strokeStyle = 'rgba(30,26,22,0.6)'; ctx.lineWidth = 0.7; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(8 + i * 2.2, -22.5); ctx.lineTo(8 + i * 2.2, -13.5); ctx.stroke(); }
  if (o.stand !== false) { ctx.strokeStyle = LINE; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(-9, -11); ctx.lineTo(-14, -0.5); ctx.stroke(); ctx.strokeStyle = dk('#3a3a38', d); ctx.lineWidth = 1.4; ctx.stroke(); }
  P(ctx, dk('#1e1c1a', d), lw * 0.7, () => ctx.roundRect(-6, -11.8, 9, 2.8, 1.2)); // để chân
  // vỏ ốp thân sau (ôm bánh sau)
  P(ctx, body, lw, () => { ctx.moveTo(-6, -24); ctx.bezierCurveTo(-8, -34, -16, -36, -26, -36); ctx.lineTo(-47, -36); ctx.quadraticCurveTo(-56, -35, -57, -27); ctx.lineTo(-52, -23); ctx.bezierCurveTo(-50, -33, -20, -36, -16, -21); ctx.closePath(); });
  ctx.strokeStyle = dk('#e8dcc0', d); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(-53, -31); ctx.quadraticCurveTo(-30, -34.5, -11, -27); ctx.stroke(); // chỉ viền
  P(ctx, 'rgba(255,255,255,0.16)', 0, () => ctx.ellipse(-36, -34, 10, 1.1, 0, 0, TAU));
  P(ctx, dk('#b8342a', d), lw * 0.7, () => ctx.roundRect(-60.5, -34, 4.5, 4, 1)); // đèn hậu
  ctx.strokeStyle = LINE; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-42, -40); ctx.lineTo(-60, -40); ctx.moveTo(-58, -40); ctx.lineTo(-55, -34); ctx.stroke(); ctx.strokeStyle = chrome; ctx.lineWidth = 1.1; ctx.stroke(); // baga
  P(ctx, dk('#2a2622', d), lw, () => { ctx.moveTo(-43, -36); ctx.quadraticCurveTo(-42, -41.5, -34, -41.5); ctx.lineTo(-15, -40.5); ctx.quadraticCurveTo(-8, -40, -8, -35.5); ctx.lineTo(-43, -35.5); ctx.closePath(); }); // yên
  P(ctx, 'rgba(255,255,255,0.14)', 0, () => ctx.ellipse(-27, -40, 9, 0.9, 0, 0, TAU));
  ctx.strokeStyle = LINE; ctx.lineWidth = 4.4; ctx.beginPath(); ctx.moveTo(24, -48); ctx.lineTo(33, -15); ctx.stroke(); ctx.strokeStyle = chrome; ctx.lineWidth = 2.4; ctx.stroke(); // phuộc
  P(ctx, body, lw, () => { ctx.moveTo(19, -25); ctx.quadraticCurveTo(31, -37, 47, -26); ctx.lineTo(47, -23); ctx.quadraticCurveTo(32, -32, 21, -22); ctx.closePath(); }); // dè trước
  P(ctx, shield, lw, () => { ctx.moveTo(15, -51); ctx.quadraticCurveTo(7, -41, 7, -27); ctx.quadraticCurveTo(7, -18, 13, -16); ctx.lineTo(21, -17); ctx.quadraticCurveTo(17, -31, 24, -48); ctx.closePath(); }); // yếm
  P(ctx, 'rgba(0,0,0,0.1)', 0, () => { ctx.moveTo(10, -40); ctx.quadraticCurveTo(9, -28, 13, -18); ctx.lineTo(15, -18); ctx.quadraticCurveTo(11, -28, 13, -40); ctx.closePath(); });
  ctx.strokeStyle = LINE; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(20, -58); ctx.lineTo(17, -67); ctx.stroke(); // gương
  P(ctx, chrome, lw * 0.7, () => ctx.ellipse(16.5, -68, 3.4, 2.2, -0.2, 0, TAU));
  P(ctx, body, lw, () => { ctx.moveTo(13, -55); ctx.lineTo(29, -59); ctx.quadraticCurveTo(37, -58, 37, -52); ctx.lineTo(23, -48.5); ctx.quadraticCurveTo(16, -49, 13, -55); ctx.closePath(); }); // ốp đầu
  P(ctx, dk('#f2ead0', d), lw * 0.7, () => ctx.ellipse(36, -53.5, 1.8, 3.6, 0, 0, TAU)); // đèn pha
  ctx.strokeStyle = LINE; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(15, -55.5); ctx.lineTo(8, -56.5); ctx.stroke(); ctx.strokeStyle = '#2a2826'; ctx.lineWidth = 2.1; ctx.stroke(); // tay nắm
  ctx.restore();
  const pipe = W(-51, -9.8);
  if ((o.smoke ?? 0) > 0) khoi(k, pipe[0], pipe[1], s, o.smoke, -dir);
  return { seat: W(-22, -40.5), peg: W(-1.5, -10.8), grip: W(9, -56), pipe };
}
// Khói ống xả: từng cụm tròn phồng dần, trôi về phía dirx rồi tan.
function khoi(k, x, y, s, a, dirx = -1) {
  if (k.still) return;
  const { ctx } = k, t = T(k);
  for (let i = 0; i < 8; i++) {
    const u = (t * 1.2 + i / 8) % 1, r = (2 + u * 10) * s;
    ctx.fillStyle = `rgba(214,212,206,${a * 0.5 * (1 - u) ** 1.3})`;
    ctx.beginPath(); ctx.arc(x + dirx * u * 34 * s, y - u * 16 * s + Math.sin(i * 2.1) * 2 * s, r, 0, TAU); ctx.fill();
  }
}
// Chân người ngồi (búp bê không vẽ chân khi ngồi): hông → gối (tự gập về phía trước, dir) → bàn chân. Toạ độ thế giới.
function chanNgoi(k, hip, foot, l1, l2, w, pants, shoe, dir = 1) {
  const { ctx } = k;
  let dx = foot[0] - hip[0], dy = foot[1] - hip[1], d = Math.hypot(dx, dy);
  const mx = (l1 + l2) * 0.999; if (d > mx) { dx *= mx / d; dy *= mx / d; d = mx; foot = [hip[0] + dx, hip[1] + dy]; }
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), ux = dx / d, uy = dy / d;
  const k1 = [hip[0] + ux * a - uy * h, hip[1] + uy * a + ux * h], k2 = [hip[0] + ux * a + uy * h, hip[1] + uy * a - ux * h];
  const knee = (k1[0] - k2[0]) * dir > 0 ? k1 : k2;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...knee); ctx.lineTo(...foot);
  ctx.strokeStyle = LINE; ctx.lineWidth = w + 6; ctx.stroke(); ctx.strokeStyle = pants; ctx.lineWidth = w; ctx.stroke();
  P(ctx, shoe, 2.6, () => ctx.ellipse(foot[0] + dir * w * 0.35, foot[1] + w * 0.12, w * 0.75, w * 0.32, 0, 0, TAU));
}

// ĐÈN PIN (vỏ nhựa sẫm, đầu loe): (x, y) = chỗ cầm, quay góc a; s cỡ; on bật (mặt kính sáng). Trả toạ độ mặt kính.
function denPin(k, x, y, a, s = 1, on = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
  P(ctx, '#2e3436', 2.5, () => ctx.roundRect(-26, -8, 40, 16, 5));
  P(ctx, '#4a5254', 2.5, () => { ctx.moveTo(12, -9); ctx.lineTo(26, -13); ctx.lineTo(26, 13); ctx.lineTo(12, 9); ctx.closePath(); });
  P(ctx, on ? '#fff6d8' : '#8e9696', 2, () => ctx.ellipse(26, 0, 3.4, 12, 0, 0, TAU));
  P(ctx, '#b84a3a', 1.5, () => ctx.roundRect(-6, -11.5, 9, 4, 1.5)); // nút gạt
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-22, -4); ctx.lineTo(8, -4); ctx.stroke();
  ctx.restore();
  return [x + Math.cos(a) * 27 * s, y + Math.sin(a) * 27 * s];
}
// Chùm sáng đèn pin (vẽ SAU shade, cộng sáng): từ mặt kính (x, y) tới điểm rọi (tx, ty) + quầng sáng ở đó.
function chum(k, x, y, tx, ty, a = 1, rr = 0) {
  const { ctx } = k, L = Math.hypot(tx - x, ty - y), ang = Math.atan2(ty - y, tx - x), r = rr || Math.max(60, L * 0.2);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(x, y); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, `rgba(255,236,190,${0.42 * a})`); g.addColorStop(1, `rgba(255,236,190,${0.08 * a})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(L, -r * 0.8); ctx.lineTo(L, r * 0.8); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const rg = ctx.createRadialGradient(tx, ty, 0, tx, ty, r); rg.addColorStop(0, `rgba(255,236,190,${0.4 * a})`); rg.addColorStop(1, 'rgba(255,236,190,0)');
  ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(tx, ty, r, r * 0.75, 0, 0, TAU); ctx.fill(); ctx.restore();
}

// CỬA SẮT KÉO (cửa xếp) đóng, nhìn từ trong nhà: song dẹt dọc + thanh xếp chéo hình thoi + ray trên/dưới + ổ khoá.
function cuaXep(k, x0, x1, y0, y1, o = {}) {
  const { ctx } = k, n = Math.round((x1 - x0) / 54), w = (x1 - x0) / n, col = o.col ?? '#46645a', hi = lt(col, 0.3), tiers = 3, th = (y1 - y0 - 30) / tiers;
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) for (let j = 0; j < tiers; j++) { // thanh xếp chéo
    const ax = x0 + i * w, bx = ax + w, ay = y0 + 14 + j * th, by = ay + th;
    for (const [p, q] of [[[ax, ay], [bx, by]], [[bx, ay], [ax, by]]]) { ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 3.2; ctx.stroke(); }
  }
  for (let i = 0; i <= n; i++) { const bx = x0 + i * w; P(ctx, col, 2, () => ctx.rect(bx - 4, y0, 8, y1 - y0)); ctx.strokeStyle = hi; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx - 2, y0 + 4); ctx.lineTo(bx - 2, y1 - 4); ctx.stroke(); } // song dọc dẹt
  ctx.fillStyle = dk(col, 0.4); for (let i = 0; i <= n; i++) for (let j = 0; j <= tiers; j++) { ctx.beginPath(); ctx.arc(x0 + i * w, y0 + 14 + j * th, 3, 0, TAU); ctx.fill(); } // đinh tán
  P(ctx, dk(col, 0.25), 2.5, () => ctx.rect(x0 - 12, y0 - 18, x1 - x0 + 24, 18)); // ray trên
  P(ctx, dk(col, 0.25), 2.5, () => ctx.rect(x0 - 12, y1 - 6, x1 - x0 + 24, 10));  // ray dưới
  if (o.lock !== false) { const lx = x0 + Math.round(n / 2) * w, ly = (y0 + y1) / 2 + 30; ctx.strokeStyle = '#8a8a84'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(lx - 16 + i * 10, ly, 6, 4, 0, 0, TAU); ctx.stroke(); } P(ctx, '#a88a3a', 2, () => ctx.roundRect(lx + 20, ly - 2, 22, 26, 4)); ctx.strokeStyle = '#8a8a84'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lx + 31, ly - 2, 7, Math.PI, TAU); ctx.stroke(); }
}
// ĐỒNG HỒ TREO TƯỜNG (tròn, vỏ gỗ): tâm (x, y), bán kính r, chỉ h giờ m phút.
function dongHo(k, x, y, r, h, m) {
  const { ctx } = k;
  P(ctx, '#6a4628', 3, () => ctx.arc(x, y, r, 0, TAU)); P(ctx, '#ece6d6', 2, () => ctx.arc(x, y, r * 0.82, 0, TAU));
  ctx.strokeStyle = LINE; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; ctx.lineWidth = i % 3 ? 1.5 : 3; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7); ctx.lineTo(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78); ctx.stroke(); }
  const ah = (((h % 12) + m / 60) / 12) * TAU - Math.PI / 2, am = (m / 60) * TAU - Math.PI / 2;
  ctx.lineCap = 'round'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ah) * r * 0.42, y + Math.sin(ah) * r * 0.42); ctx.stroke();
  ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(am) * r * 0.64, y + Math.sin(am) * r * 0.64); ctx.stroke();
  P(ctx, '#a83a2a', 0, () => ctx.arc(x, y, 3, 0, TAU));
}
// CỘT ĐÈN ĐƯỜNG (phần thân + chân bê tông) vẽ đè lên ngo() cho rõ trong đêm: mép trái hắt ánh đèn. o.dk tối.
function cotDen(k, o = {}) {
  const { ctx } = k, x = NGO.den.x, d = o.dk ?? 0.25;
  P(ctx, dk('#5e646a', d), 2.5, () => ctx.rect(x - 7, NGO.den.y + 20, 14, FL - NGO.den.y - 20));
  ctx.strokeStyle = 'rgba(255,226,170,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 4, NGO.den.y + 40); ctx.lineTo(x - 4, FL - 34); ctx.stroke();
  P(ctx, dk('#8a8478', d), 2.5, () => ctx.rect(x - 14, FL - 32, 28, 32)); // chân cột bê tông
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(x + 4, FL - 30, 8, 28);
}
// RỔ TRE ÚP + HÒN GẠCH (vẽ riêng để hạ xuống / nhấc lên được). (x, y) = mép dưới rổ khi úp trên mặt ghế (s như gheDau).
// Rổ to hơn rổ của gheDau (q = 1,1·s) để trùm kín cái bát sành 0,7·s.
// o.dy, o.dx, o.rot dời/xoay rổ · o.gach (mặc định true) gạch trên đỉnh rổ · o.gx, o.gy dời riêng hòn gạch (gạch rời tay) · o.dk.
function roGach(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, q = 1.1 * s;
  ctx.save(); ctx.translate(x + (o.dx ?? 0), y + (o.dy ?? 0)); ctx.rotate(o.rot ?? 0); ctx.scale(q, q);
  P(ctx, dk('#b89a5a', d), 3, () => { ctx.moveTo(-74, 0); ctx.bezierCurveTo(-74, -78, 74, -78, 74, 0); ctx.closePath(); });
  ctx.strokeStyle = dk('#7a6030', d); ctx.lineWidth = 2; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 16, -2); ctx.quadraticCurveTo(i * 12, -50, i * 5, -58); ctx.stroke(); }
  for (const yy of [-18, -36, -50]) { ctx.beginPath(); ctx.ellipse(0, yy, 70 - (-yy) * 0.6, 6, 0, Math.PI, TAU); ctx.stroke(); }
  P(ctx, dk('#a8884a', d), 2.5, () => ctx.ellipse(0, -1, 74, 5, 0, 0, Math.PI)); // vành rổ
  if (o.gach !== false) { ctx.save(); ctx.translate((o.gx ?? 0) / q, (o.gy ?? 0) / q); P(ctx, dk('#a8523a', d), 3, () => ctx.rect(-34, -82, 68, 24)); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-34, -64, 68, 6); ctx.fillStyle = 'rgba(255,220,190,0.15)'; ctx.fillRect(-30, -80, 30, 4); ctx.restore(); }
  ctx.restore();
}
// BẢY HẠT CƠM xếp một hàng thẳng tắp (cận cảnh: từng hạt có bóng, có ánh). (x, y) = tâm hàng; s cỡ.
function hatCom(k, x, y, s = 1, n = 7, gap = 12.5) {
  const { ctx } = k;
  for (let i = 0; i < n; i++) {
    const cx = x + (i - (n - 1) / 2) * gap * s, r = (R(k, i + 70) - 0.5) * 0.12;
    ctx.save(); ctx.translate(cx, y); ctx.rotate(r); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(40,24,10,0.38)'; ctx.beginPath(); ctx.ellipse(0.5, 1.2, 4.9, 1.3, 0, 0, TAU); ctx.fill(); // bóng hạt trên mặt gỗ
    P(ctx, '#f4f0e2', 0.6, () => { ctx.moveTo(-5.2, 0.1); ctx.bezierCurveTo(-4.6, -2.6, 3.8, -2.8, 5.2, -0.4); ctx.bezierCurveTo(4.4, 2.0, -4, 2.3, -5.2, 0.1); ctx.closePath(); }, 'rgba(110,86,50,0.75)'); // hạt dài, hai đầu thon
    P(ctx, 'rgba(255,255,255,0.9)', 0, () => ctx.ellipse(-0.6, -0.8, 2.8, 0.45, -0.03, 0, TAU)); // ánh
    ctx.strokeStyle = 'rgba(190,176,146,0.8)'; ctx.lineWidth = 0.3; ctx.beginPath(); ctx.moveTo(-4.2, 0.5); ctx.quadraticCurveTo(0, 1.1, 4.3, 0.1); ctx.stroke(); // rãnh dọc hạt
    P(ctx, 'rgba(236,222,190,0.9)', 0, () => ctx.ellipse(-4.4, 0.25, 0.6, 0.5, 0, 0, TAU)); // mầm hạt
    ctx.restore();
  }
}
// CHẬU NHÔM rửa bát (nước, bọt, bát ngâm). (x, y) = đáy giữa; miệng rộng ~264·s, cao ~70·s. o.bat số bát ngâm.
function chau(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.filter = 'blur(3px)'; ctx.fillStyle = 'rgba(20,14,10,0.3)'; ctx.beginPath(); ctx.ellipse(0, 2, 124, 8, 0, 0, TAU); ctx.fill(); ctx.restore();
  const g = ctx.createLinearGradient(-130, 0, 130, 0); g.addColorStop(0, '#8e9498'); g.addColorStop(0.35, '#d4d8da'); g.addColorStop(1, '#9aa0a4');
  P(ctx, g, 3, () => { ctx.moveTo(-132, -70); ctx.lineTo(-108, 0); ctx.quadraticCurveTo(0, 12, 108, 0); ctx.lineTo(132, -70); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(60,60,60,0.25)'; ctx.lineWidth = 2; for (const yy of [-50, -22]) { ctx.beginPath(); ctx.moveTo(-125 + (yy + 70) * 0.3, yy); ctx.quadraticCurveTo(0, yy + 9, 125 - (yy + 70) * 0.3, yy); ctx.stroke(); }
  P(ctx, '#7e98a4', 0, () => ctx.ellipse(0, -70, 126, 20, 0, 0, TAU)); // mặt nước
  for (let i = 0; i < (o.bat ?? 3); i++) { const bx = -70 + i * 62, by = -68 + (i % 2) * 4; P(ctx, '#eef0ee', 2, () => ctx.ellipse(bx, by, 30, 7, 0, Math.PI, TAU)); P(ctx, '#c8d4d8', 0, () => ctx.ellipse(bx, by, 26, 4, 0, Math.PI, TAU)); } // vành bát ngâm
  ctx.fillStyle = 'rgba(250,250,248,0.75)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.arc(-100 + R(k, i + 120) * 200, -76 + R(k, i + 140) * 14, 2 + R(k, i + 160) * 4, 0, TAU); ctx.fill(); } // bọt
  ctx.strokeStyle = 'rgba(230,240,245,0.5)'; ctx.lineWidth = 1.5; for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.ellipse(30, -70, 10 + u * 60, 2 + u * 10, 0, 0, TAU); ctx.stroke(); } ctx.globalAlpha = 1;
  P(ctx, null, 4.5, () => ctx.ellipse(0, -70, 132, 22, 0, 0, TAU), '#e2e6e8'); ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, -70, 135, 24, 0, 0, TAU); ctx.stroke();
  ctx.restore();
}
// Chồng bát sứ đã rửa (úp), (x, y) = đáy; n cái.
function chongBat(k, x, y, s = 1, n = 4) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < n; i++) { const yy = -i * 13; P(ctx, '#eef0ee', 2.5, () => { ctx.moveTo(-50, yy); ctx.bezierCurveTo(-46, yy - 26, 46, yy - 26, 50, yy); ctx.closePath(); }); ctx.strokeStyle = '#4a6a9a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-44, yy - 8); ctx.quadraticCurveTo(0, yy - 15, 44, yy - 8); ctx.stroke(); } ctx.restore(); }
// RỔ RAU MUỐNG (rổ tre tròn), (x, y) = đáy giữa; rộng ~150·s.
function roRau(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 26; i++) { // ngọn rau thò lên khỏi miệng rổ
    const bx = -58 + R(k, i + 200) * 116, a = -Math.PI / 2 + (R(k, i + 230) - 0.5) * 1.6, L = 30 + R(k, i + 260) * 34, ex = bx + Math.cos(a) * L, ey = -30 + Math.sin(a) * L;
    ctx.strokeStyle = '#6a8a3a'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx, -26); ctx.lineTo(ex, ey); ctx.stroke();
    P(ctx, i % 3 ? '#4f7a32' : '#6a9a44', 1.4, () => ctx.ellipse(ex, ey, 9, 4, a + 0.4, 0, TAU));
  }
  P(ctx, '#b89a5a', 2.5, () => { ctx.moveTo(-75, -34); ctx.quadraticCurveTo(-70, 4, 0, 4); ctx.quadraticCurveTo(70, 4, 75, -34); ctx.closePath(); });
  ctx.strokeStyle = '#7a6030'; ctx.lineWidth = 1.6; for (let i = -5; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(i * 13, -32); ctx.lineTo(i * 11, 2); ctx.stroke(); } for (const yy of [-22, -10]) { ctx.beginPath(); ctx.moveTo(-72, yy); ctx.quadraticCurveTo(0, yy + 14, 72, yy); ctx.stroke(); }
  P(ctx, '#a8884a', 2.5, () => ctx.ellipse(0, -34, 75, 10, 0, 0, TAU));
  ctx.restore();
}
// GHẾ CON gỗ thấp (bà ngồi nhặt rau), (x, y) = chân; cao 22·s.
function gheCon(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const lx of [-26, 20]) P(ctx, '#5a3a22', 2, () => ctx.rect(lx, -16, 6, 16)); P(ctx, '#8a6038', 2.5, () => ctx.rect(-32, -22, 64, 7)); ctx.restore(); }
// Mảnh rau nhặt rơi (ngọn già, lá úa) trên đất.
function rauVun(k, x, y, s = 1) { const { ctx } = k; for (let i = 0; i < 9; i++) { const a = R(k, i + 300) * Math.PI, px = x + (R(k, i + 320) - 0.5) * 60 * s, py = y - R(k, i + 340) * 6 * s; ctx.strokeStyle = i % 2 ? '#7a8a4a' : '#8a7a4a'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a) * 22 * s, py - Math.sin(a) * 5 * s); ctx.stroke(); } }

// GÓC RỬA BÁT (cận cảnh dưới đất trong bếp, trưa): chân tường vôi + nền gạch bông ướt, vũng nước. Toàn thế giới 1920×1400.
function gocRua(k) {
  const { ctx } = k;
  P(ctx, '#c8b894', 0, () => ctx.rect(-300, -300, 2520, 820));
  ctx.fillStyle = 'rgba(90,70,40,0.14)'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 400) * 1920, 120 + R(k, i + 410) * 340, 90, 40, 0, 0, TAU); ctx.fill(); }
  P(ctx, '#6a5a48', 0, () => ctx.rect(-300, 490, 2520, 30)); // chân tường
  let y = 520, h = 44;
  while (y < 1500) { // nền gạch bông, hàng gạch to dần về phía người xem
    P(ctx, '#9a6a4a', 0, () => ctx.rect(-300, y, 2520, h));
    const w = h * 1.9;
    for (let x = -300 + ((y / 7) % w); x < 2220; x += w) {
      ctx.fillStyle = '#b88a5a'; ctx.beginPath(); ctx.moveTo(x + w / 2, y + h * 0.12); ctx.lineTo(x + w * 0.85, y + h / 2); ctx.lineTo(x + w / 2, y + h * 0.88); ctx.lineTo(x + w * 0.15, y + h / 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#7a4e36'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w * 0.1, h * 0.12, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(40,24,14,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
    }
    y += h; h *= 1.22;
  }
  ctx.fillStyle = 'rgba(200,220,230,0.16)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(500 + R(k, i + 430) * 900, 640 + R(k, i + 440) * 300, 90 + R(k, i + 450) * 80, 16 + R(k, i + 460) * 14, 0, 0, TAU); ctx.fill(); } // vũng nước
}
// Giọt nước rơi từ (x, y) xuống tới yDay (lặp), toạ độ thế giới.
function giot(k, x, y, yDay, n = 3, s = 1) { if (k.still) return; const { ctx } = k, t = T(k); for (let i = 0; i < n; i++) { const u = (t * 0.9 + i / n) % 1, py = y + u * u * (yDay - y); ctx.fillStyle = `rgba(210,232,245,${0.85 * (1 - u * 0.4)})`; ctx.beginPath(); ctx.ellipse(x + (i - 1) * 14 * s, py, 3.5 * s, 5 * s, 0, 0, TAU); ctx.fill(); } }

// Trộn hai tư thế tay ({r, l} hoặc tên ARMS) theo p.
const ARM = { down: [[3, 13], [3, 25]], chest: [[5, 12], [-6, 9]], hold: [[4, 14], [-9, 22]] };
const tron = (a, b, p) => [[lerp(a[0][0], b[0][0], p), lerp(a[0][1], b[0][1], p)], [lerp(a[1][0], b[1][0], p), lerp(a[1][1], b[1][1], p)]];
const NHUN = [[9, 10], [18, 1]]; // nhún vai: khuỷu dạt ra, bàn tay ngửa lên ngang hông

// ---------- s19: trong nhà nhìn ra ngõ qua cửa sắt kéo đóng ----------
const KC = { x0: 760, x1: 1360, y0: 300, y1: 880 };          // khuôn cửa (toạ độ thế giới)
const NG = { x: -10, y: 200, s: 0.72 };                        // ngõ bên ngoài thu nhỏ: điểm ngõ (X, Y) → thế giới (NG.x + NG.s·X, NG.y + NG.s·Y)
const ngoai = (X, Y) => [NG.x + NG.s * X, NG.y + NG.s * Y];
const NG_GHE = ngoai(GX, FL), NG_BAT = ngoai(GX, FL - 118 * 0.9 - 30), NG_DEN = ngoai(NGO.den.x - 70, NGO.den.y);
function trongCua(k, o = {}) {
  const { ctx } = k;
  ctx.save(); ctx.beginPath(); ctx.rect(KC.x0, KC.y0, KC.x1 - KC.x0, KC.y1 - KC.y0); ctx.clip();
  k.group({ x: NG.x, y: NG.y, s: NG.s }, () => { ngo(k, { time: 'dem' }); gheDau(k, GX, FL, 0.9, { bat: { chao: 1 } }); });
  ctx.restore();
  // tường trong nhà quanh khuôn cửa
  ctx.fillStyle = '#5e5240'; ctx.beginPath(); ctx.rect(-300, -300, 2520, 2000); ctx.rect(KC.x0 - 26, KC.y0 - 30, KC.x1 - KC.x0 + 52, KC.y1 - KC.y0 + 30); ctx.fill('evenodd');
  ctx.fillStyle = 'rgba(30,22,14,0.18)'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 500) * 1920, 100 + R(k, i + 510) * 600, 90, 40, 0, 0, TAU); ctx.fill(); }
  P(ctx, '#3a2e22', 3, () => { ctx.rect(KC.x0 - 26, KC.y0 - 30, KC.x1 - KC.x0 + 52, 30); }); // lanh tô
  for (const sx of [KC.x0 - 26, KC.x1]) P(ctx, '#3a2e22', 3, () => ctx.rect(sx, KC.y0, 26, KC.y1 - KC.y0)); // khung cửa
  // nền gạch bông trong nhà
  P(ctx, '#6a4a34', 0, () => ctx.rect(-300, KC.y1, 2520, 900));
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; for (let x = -300; x < 2220; x += 90) { ctx.beginPath(); ctx.moveTo(x, KC.y1); ctx.lineTo(x - 70, 1500); ctx.stroke(); } for (let y = KC.y1 + 40; y < 1500; y += 60) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(2220, y); ctx.stroke(); }
  P(ctx, '#4a3e32', 3, () => ctx.rect(KC.x0 - 30, KC.y1 - 4, KC.x1 - KC.x0 + 60, 14)); // ngưỡng cửa
  cuaXep(k, KC.x0, KC.x1, KC.y0, KC.y1);
  dongHo(k, 560, 420, 40, o.h ?? 11, o.m ?? 40);
  // phích nước + chiếc ghế nhựa trong góc
  P(ctx, '#7a3a3a', 2.5, () => ctx.roundRect(440, 790, 44, 90, 8)); P(ctx, '#c8c0a8', 2, () => ctx.roundRect(446, 776, 32, 16, 4));
}

// ---------- s23: khuôn cửa trong nhà (nhaTrong) vẽ lại thành ngõ ban ngày thu nhỏ ----------
function cuaNhinNgo(k) {
  const { ctx } = k, X0 = 1330, Y0 = 270, Wd = 360, Hd = 610, g = { x: 810, y: 400, s: 0.5 };
  ctx.save(); ctx.beginPath(); ctx.rect(X0, Y0, Wd, Hd); ctx.clip();
  ctx.fillStyle = '#a8c8d8'; ctx.fillRect(X0, Y0, Wd, Hd);
  k.group(g, () => { ngo(k, { time: 'day' }); gheDau(k, GX, FL, 0.9); });
  ctx.restore();
  ctx.strokeStyle = '#3a5a6a'; ctx.lineWidth = 5; for (let b = 0; b < 6; b++) { ctx.beginPath(); ctx.moveTo(1330 + b * 14, 270); ctx.lineTo(1330 + b * 14, 880); ctx.stroke(); } // cửa sắt kéo xếp gọn
}

// ===================================================================================
// s17 — {a} rằm, chập tối: bà đặt bát cháo lên ghế đẩu · {b} sáng mười sáu: bát sạch, thìa ngang miệng · {c} bố: chó mèo nó ăn
// ===================================================================================
export const s17 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['click', ['a', 3.9], 0.3], ['wind', 'b', 0.25], ['tick', ['b', 2.5], 0.25]],
  draw(k) {
    if (k.t < 3.2) chapter(k, 3, 'Cái Ghế Đẩu Đầu Ngõ');
    if (k.t < k.cue('b')) { // chập tối: bà đặt bát cháo lên ghế đẩu
      const u = tien(k, k.cue('a', 1.9), 1.9), back = tien(k, k.cue('a', 4.1), 1.0), gs = 0.85, top = FL - 118 * gs;
      const bx = lerp(1462, GX, u), by = lerp(top - 34, top, u), bs = 0.54;
      const lean = 8 * Math.sin(Math.PI * Math.min(1, u * 0.5 + back * 0.5)) * (1 - back * 0.6) + 3;
      const o = { view: 'side', lean };
      const [arms] = voi(BA, 1382, FL, 300, o, [bx - 40 * bs - 4, by - 30 * bs], [bx + 30 * bs, by - 38 * bs]);
      const armsFin = { r: tron([[4, 14], [-9, 22]], arms.r ?? ARM.hold, 1 - back), l: tron([[4, 14], [-9, 22]], arms.l ?? ARM.hold, 1 - back) };
      quay(k, [['a', 1440, 655, 1.35], ['b', 1470, 690, 1.75]], () => {
        ngo(k, { time: 'chang' });
        gheDau(k, GX, FL, gs);
        batSanh(k, bx, by, bs, { chao: 1, hot: 1 });
        ch(k, 1382, FL, 300, { ...BA, ...o, face: back > 0.5 ? 'blank' : 'calm', tilt: 6, arms: armsFin });
        chang(k, [{ x: 1460, y: 720, r: 520, warm: 0.6 }, { x: NGO.cua, y: 760, r: 420, warm: 1 }]);
      });
      tag(k, 'RẰM THÁNG BẢY', k.cue('a', 2.8));
      return;
    }
    if (k.t < k.cue('c')) { // sáng mười sáu: cận bát sạch trơn, thìa ngang miệng bát
      quay(k, [['b', 1500, 735, 2.2], ['c', 1500, 748, 2.7]], () => {
        ngo(k, { time: 'sang' });
        gheDau(k, GX, FL, 1, { bat: { sach: true, thia: true } });
        sang(k, [{ x: 1500, y: 740, r: 380 }]);
      });
      tag(k, 'SÁNG MƯỜI SÁU', 'b');
      return;
    }
    // bố nhún vai: "chó mèo trong ngõ nó ăn" — một con mèo mướp thong thả đi ngang, chẳng buồn nhìn cái bát
    const c0 = k.cue('c'), uc = tien(k, c0 + 0.1, k.d - c0, 'linear'), sh = tien(k, c0 + 0.9, 0.5) * (1 - tien(k, c0 + 2.6, 0.6));
    const arms = tron(ARM.down, NHUN, sh);
    quay(k, [['c', 1395, 668, 1.45], [k.d, 1405, 674, 1.55]], () => {
      ngo(k, { time: 'sang' });
      gheDau(k, GX, FL, 0.85, { bat: { sach: true, thia: true } });
      ch(k, 1290, FL, 330, { ...BO, view: 'front', face: sh > 0.3 ? 'smug' : 'calm', tilt: 7 * sh, arms: { r: arms, l: arms }, talk: noi(k, c0 + 0.6, k.cue('end')) });
      meo(k, lerp(1730, 1140, uc), FL + 22, 1.12, { flip: true, walk: true });
      sang(k);
    });
  },
};

// ===================================================================================
// s18 — 1997: {a} mẹ buộc chó ông Tư vào gốc cột, úp rổ, chèn gạch · {b} sáng: gạch nguyên chỗ, rổ vẫn úp · {c} mẹ nhấc rổ → bát sạch
// ===================================================================================
export const s18 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['creak', ['a', 4.4], 0.25], ['click', ['a', 7.6], 0.3], ['knock', ['a', 8.75], 0.35], ['wind', 'b', 0.25], ['creak', ['c', 0.2], 0.3], ['heartbeat', ['c', 1.0], 0.3]],
  draw(k) {
    const a2 = k.cue('a', 3.8), a3 = k.cue('a', 5.9), top = FL - 118, KNOT = [NGO.den.x, 868], BS = 0.7;
    if (k.t < a2) { // đêm: mẹ chống nạnh nhìn bát cháo, quyết làm cho ra nhẽ; con chó vàng nhà ông Tư ngồi bên cột đèn
      quay(k, [['a', 1530, 650, 1.3], [a2, 1535, 665, 1.42]], () => {
        ngo(k, { time: 'dem' });
        cotDen(k);
        gheDau(k, GX, FL, 0.85, { bat: { chao: 1, hot: 0.7 } });
        choVang(k, 1710, FL + 4, 1.15, { flip: true, tilt: 0.12 });
        ch(k, 1385, FL, 330, { ...ME, view: 'side', face: 'angry', arms: 'hips' });
        dem(k, [{ x: 1450, y: 720, r: 360 }]);
      });
      tag(k, '1997', 'a');
      return;
    }
    if (k.t < a3) { // mẹ quỳ buộc dây con chó vào gốc cột đèn
      const j = Math.sin(T(k) * 9);
      const o = { view: 'side', action: 'kneel', flip: true, lean: 12 };
      const [arms] = voi(ME, 1712, FL, 330, o, [KNOT[0] + 16 + 6 * j, KNOT[1] - 8 + 4 * Math.cos(T(k) * 9)], [KNOT[0] + 12 - 5 * j, KNOT[1] + 4]);
      quay(k, [[a2, 1665, 700, 1.62], [a3, 1655, 705, 1.72]], () => {
        ngo(k, { time: 'dem' });
        cotDen(k);
        gheDau(k, GX, FL, 0.85, { bat: { chao: 1, hot: 0.7 } });
        const { collar } = choVang(k, 1830, FL + 4, 1.15, { flip: true, tilt: -0.1 });
        day(k, collar, KNOT, 26);
        ch(k, 1712, FL, 330, { ...ME, ...o, face: 'angry', arms });
        dem(k, [{ x: 1650, y: 800, r: 340 }]);
      });
      tag(k, '1997', -1);
      return;
    }
    if (k.t < k.cue('b')) { // cận: hai tay úp rổ lên bát cháo, rồi chèn hòn gạch
      const u1 = tien(k, a3 + 0.15, 1.5), off = tien(k, a3 + 1.9, 0.6), u2 = tien(k, k.cue('a', 7.7), 1.0), off2 = tien(k, k.cue('a', 8.9), 0.6);
      const lift = (1 - u1) * 200, ry = top + 2 - lift, rimL = [GX - 78, ry - 4], rimR = [GX + 78, ry - 4];
      const gx = (1 - u2) * 150, gy = -(1 - u2) * 200;
      quay(k, [[a3, 1500, 712, 2.0], ['b', 1500, 730, 2.3]], () => {
        ngo(k, { time: 'dem' });
        cotDen(k);
        gheDau(k, GX, FL, 1);
        batSanh(k, GX, top, BS, { chao: 1, hot: 0.7 * (1 - u1) });
        roGach(k, GX, top + 2, 1, { dy: -lift, gach: u2 > 0, gx, gy });
        const sk = { w: 30, skin: ME.skin, sleeve: ME.top, cuff: 40, pose: 'grip' };
        tayDen(k, [GX - 360, ry - 520 - off * 300], [rimL[0] + 6, rimL[1] - off * 300], { ...sk, mirror: true });
        tayDen(k, [GX + 360, ry - 520 - off * 300], [rimR[0] - 6, rimR[1] - off * 300], sk);
        if (u2 > 0) tayDen(k, [GX + 420, top - 580 + gy - off2 * 260], [GX + 26 + gx, top - 86 + gy - off2 * 260], { ...sk, pose: 'flat', w: 28 });
        dem(k, [{ x: 1500, y: 700, r: 440 }]);
      });
      tag(k, '1997', -1);
      return;
    }
    if (k.t < k.cue('c')) { // sáng: hòn gạch vẫn nằm nguyên chỗ cũ, cái rổ vẫn úp; con chó còn ngủ bên gốc cột
      quay(k, [['b', 1600, 700, 1.5], ['c', 1505, 735, 2.3]], () => {
        ngo(k, { time: 'sang' });
        cotDen(k, { dk: 0 });
        gheDau(k, GX, FL, 1);
        roGach(k, GX, top + 2, 1);
        const { collar } = choVang(k, 1712, FL + 6, 1.15, { flip: true, pose: 'lie' });
        day(k, collar, KNOT, 8);
        sang(k, [{ x: 1500, y: 720, r: 420 }]);
      });
      tag(k, 'SÁNG HÔM SAU', 'b');
      return;
    }
    const c2 = k.cue('c', 1.95);
    if (k.t < c2) { // cận: tay mẹ nhấc cả rổ lẫn gạch lên → bát sạch trơn, thìa ngang miệng
      const e = tien(k, k.cue('c', 0.1), 1.0), rot = -0.32 * e, dx = -70 * e, dy = -270 * e;
      const lp = [-80, -3], c = Math.cos(rot), sn = Math.sin(rot);
      const tip = [GX + dx + lp[0] * c - lp[1] * sn + 8, top + 2 + dy + lp[0] * sn + lp[1] * c];
      quay(k, [['c', 1500, 735, 2.3], [c2, 1500, 742, 2.45]], () => {
        ngo(k, { time: 'sang' });
        cotDen(k, { dk: 0 });
        gheDau(k, GX, FL, 1);
        batSanh(k, GX, top, BS, { sach: true, thia: true });
        roGach(k, GX, top + 2, 1, { dx, dy, rot });
        tayDen(k, [GX - 420, top - 520 + dy * 0.6], tip, { w: 30, skin: ME.skin, sleeve: ME.top, cuff: 40, pose: 'grip', mirror: true });
        sang(k, [{ x: 1500, y: 740, r: 380 }]);
      });
      return;
    }
    // mặt mẹ lặng đi
    soi(k, 1408, 650, 2.6, () => {
      ngo(k, { time: 'sang' });
      cotDen(k, { dk: 0 });
      gheDau(k, GX, FL, 0.85);
      batSanh(k, GX, FL - 118 * 0.85, BS * 0.85, { sach: true, thia: true });
      ch(k, 1385, FL, 330, { ...ME, view: 'side', face: 'blank', tilt: 6, arms: 'down' });
      sang(k, [{ x: 1420, y: 640, r: 360 }]);
    });
  },
};

// ===================================================================================
// s19 — 1999: {a} tôi 12 tuổi ngồi sau cửa sắt canh, cầm đèn pin · {b} 2 giờ bát vẫn đầy, 3 giờ ngủ gục · {c} 5 giờ: bát sạch, bảy hạt cơm
// ===================================================================================
export const s19 = {
  vx: 960,
  sfx: [['tick', ['a', 1.0], 0.25], ['owl', ['a', 4.2], 0.25], ['click', ['b', 0.25], 0.35], ['tick', ['b', 2.0], 0.25], ['whoosh', 'c', 0.25], ['stinger', ['c', 3.4], 0.3], ['heartbeat', ['c', 4.4], 0.3]],
  draw(k) {
    const b2 = k.cue('b', 1.95), c2 = k.cue('c', 2.35), x0 = 718, y0 = 882, h = 250;
    const o = { view: 'side', action: 'sit' };
    const kid = (face, on, extra = {}) => { // tôi ngồi bệt sau cửa sắt, tay cầm đèn pin chĩa ra ngõ
      const [arms, nh] = voi(TOI_12, x0, y0, h, o, [778, 828], [772, 836]);
      ch(k, x0, y0, h, { ...TOI_12, ...o, face, look: 0.6, arms, ...extra });
      return denPin(k, nh[0] - 6, nh[1], -0.12, 0.9, on);
    };
    const toi = (more = [], spill = 0.6) => shade2(k, 0.8, [{ x: NG_DEN[0], y: NG_DEN[1] + 150, r: 330 }, { x: 900, y: 700, r: 520 * spill }, ...more], { vig: 0.62 });
    if (k.t < k.cue('b')) { // đêm: ngồi sau cánh cửa sắt kéo, nhìn qua khe ra ghế đẩu dưới đèn đường
      const a2 = k.cue('a', 4.1);
      if (k.t < a2) quay(k, [['a', 930, 660, 1.3], [a2, 940, 672, 1.42]], () => { trongCua(k, { h: 11, m: 40 }); kid('calm', 0); toi(); });
      else quay(k, [[a2, 895, 712, 1.58], ['b', 905, 716, 1.68]], () => { trongCua(k, { h: 11, m: 50 }); kid('calm', 0); toi(); });
      tag(k, '1999', 'a');
      return;
    }
    if (k.t < b2) { // 2 giờ sáng: bật đèn pin rọi qua khe — bát vẫn đầy
      const on = tien(k, k.cue('b', 0.2), 0.15, 'linear');
      quay(k, [['b', 920, 718, 1.7], [b2, 1040, 748, 2.6]], () => {
        trongCua(k, { h: 2, m: 0 });
        const lens = kid('blank', on > 0.5);
        toi([{ x: NG_BAT[0], y: NG_BAT[1], r: 150 * on }]);
        if (on > 0) chum(k, lens[0], lens[1], NG_BAT[0], NG_BAT[1] + 6, on, 70);
      });
      tag(k, '2 GIỜ SÁNG', 'b');
      return;
    }
    if (k.t < k.cue('c')) { // 3 giờ: gục xuống ngủ lúc nào không biết; đèn pin rơi lăn dưới nền, vẫn sáng
      quay(k, [[b2, 760, 690, 1.55], ['c', 765, 696, 1.65]], () => {
        trongCua(k, { h: 3, m: 5 });
        ch(k, x0, y0, h, { ...TOI_12, ...o, face: 'sleep', lean: 14, tilt: 12, arms: { r: [[3, 14], [-2, 24]], l: [[3, 14], [-2, 24]] } });
        const lens = denPin(k, 812, 870, 0.15, 0.9, 1);
        toi([{ x: 920, y: 880, r: 160 }], 0.5);
        chum(k, lens[0], lens[1], 985, 885, 0.7, 50);
      });
      tag(k, '3 GIỜ', b2);
      return;
    }
    // 5 giờ rạng sáng: chạy ra ghế đẩu → bát sạch → bảy hạt cơm xếp thành một hàng thẳng tắp
    const ghe = () => { gheDau(k, GX, FL, 0.9); batSanh(k, GX, FL - 127 * 0.9, 0.56 * 0.9, { sach: true, thia: true }); hatCom(k, GX, FL - 115.5 * 0.9, 0.9); };
    if (k.t < c2) {
      const u = tien(k, k.cue('c', 0.15), 2.1, 'linear'), x = lerp(1060, 1395, u), run = u < 1;
      soi(k, x + 95, 652, 1.45, () => {
        ngo(k, { time: 'sang' });
        ghe();
        ch(k, x, FL, 255, { ...TOI_12, view: 'side', action: run ? 'walk' : 'stand', lean: run ? 9 : 4, face: run ? 'fear' : 'shock', arms: run ? undefined : 'down' });
        sang(k, [{ x: 1450, y: 760, r: 420 }]);
      });
      tag(k, '5 GIỜ', 'c');
      return;
    }
    quay(k, [[c2, 1500, 752, 2.25], [k.cue('c', 3.3), 1500, 768, 2.6], [k.cue('c', 4.6), 1499, 790, 4.6], [k.d, 1499, 795, 6.2]], () => {
      ngo(k, { time: 'sang' });
      ghe();
      sang(k, [{ x: 1500, y: 780, r: 300 }]);
    });
    tag(k, '5 GIỜ', -1);
  },
};

// ===================================================================================
// s20 — ông Tư xe ôm (Nam Định) ngồi xe Cub đầu ngõ, gọi tôi lại · {b}{q} "Năm Ất Dậu…" · {c} ông lảng đi, nổ máy
// ===================================================================================
const XE = { x: 1740, y: FL, s: 0.85 * 3.4 };     // xe Cub đỗ ở đầu ngõ, sát lan can bờ kênh
const TU_H = 88 * 3.4;                             // ông Tư (búp bê 'old' cao 88 đơn vị, s = 3,4)
function ongTuNgoi(k, o = {}) { // ông Tư ngồi vắt ngang yên xe (nhìn thẳng), hai chân thõng
  const xe = cub(k, XE.x, XE.y, XE.s, { smoke: o.smoke });
  const sx = xe.seat[0] - 6, sy = xe.seat[1] + 4;
  for (const dx of [-17, 17]) chanNgoi(k, [sx + dx, sy - 4], [sx + dx * 1.2, FL - 2], 70, 70, 26, ONG_TU.pants, ONG_TU.shoes, dx > 0 ? 1 : -1);
  ch(k, sx, sy, TU_H, { ...ONG_TU, view: 'front', action: 'sit', ...o.ch });
  return [sx, sy];
}
export const s20 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['wind', ['q', 1.6], 0.25], ['click', ['c', 0.3], 0.35], ['whoosh', ['c', 0.9], 0.25]],
  draw(k) {
    const a2 = k.cue('a', 5.5), q2 = k.cue('q', 1.6), c0 = k.cue('c');
    if (k.t < a2) { // ông Tư ngồi vắt vẻo trên chiếc Cub cũ đầu ngõ; tôi hì hục soi cái ghế đẩu
      quay(k, [['a', 1590, 650, 1.38], [a2, 1600, 660, 1.5]], () => {
        ngo(k, { time: 'day' });
        gheDau(k, GX, FL, 0.85);
        ongTuNgoi(k, { ch: { face: 'calm', arms: 'chest', look: -0.6 } });
        ch(k, 1418, FL, 255, { ...TOI_12, view: 'side', action: 'kneel', lean: 14, face: 'calm', arms: { r: [[8, 10], [16, 16]], l: [[8, 10], [16, 18]] } });
        ngay(k);
      });
      tag(k, 'ÔNG TƯ XE ÔM · QUÊ NAM ĐỊNH', k.cue('a', 0.3));
      return;
    }
    if (k.t < k.cue('b')) { // ông vẫy tay gọi tôi lại
      const st = after(k, a2 + 1.4), vay = tien(k, a2 + 0.2, 0.4) * (1 - tien(k, a2 + 1.9, 0.4)), bob = Math.sin(T(k) * 9) * 4 * vay;
      const goi = { l: tron(ARM.down, [[11, 4], [21, -5 + bob]], vay) };
      quay(k, [[a2, 1580, 655, 1.55], ['b', 1585, 660, 1.62]], () => {
        ngo(k, { time: 'day' });
        gheDau(k, GX, FL, 0.85);
        ongTuNgoi(k, { ch: { face: 'calm', arms: goi, look: -0.8, talk: noi(k, a2 + 0.5, a2 + 1.7, 0.45) } });
        ch(k, 1418, FL, 255, st ? { ...TOI_12, view: 'side', face: 'calm', arms: 'down' } : { ...TOI_12, view: 'side', action: 'kneel', lean: 14, face: 'calm', arms: { r: [[8, 10], [16, 16]], l: [[8, 10], [16, 18]] } });
        ngay(k);
      });
      return;
    }
    if (k.t < q2) { // "Bà mày nấu cho người quê đấy."
      quay(k, [['b', 1575, 645, 1.72], [q2, 1585, 640, 1.8]], () => {
        ngo(k, { time: 'day' });
        gheDau(k, GX, FL, 0.85);
        ongTuNgoi(k, { ch: { face: 'calm', arms: 'down', look: -0.8, talk: noi(k, k.cue('q'), q2, 0.5) } });
        ch(k, 1440, FL, 255, { ...TOI_12, view: 'side', face: 'calm', arms: 'down' });
        ngay(k);
      });
      quote(k, 'Bà mày nấu cho người quê đấy.', 'q');
      return;
    }
    if (k.t < c0) { // cận mặt ông Tư: "Năm Ất Dậu, ngoài ấy chết đói đầy đường, có ai cúng cho đâu."
      quay(k, [[q2, 1655, 652, 2.6], [c0, 1660, 640, 2.85]], () => {
        ngo(k, { time: 'day' });
        gheDau(k, GX, FL, 0.85);
        ongTuNgoi(k, { ch: { face: 'sad', arms: 'down', look: -0.3, talk: noi(k, q2 - 0.1, c0 - 0.6, 0.5) } });
        ngay(k, [{ x: 1660, y: 620, r: 360 }]);
      });
      quote(k, 'Năm Ất Dậu, ngoài ấy chết đói đầy đường, có ai cúng cho đâu.', q2);
      return;
    }
    // ông lảng sang chuyện khác: quay người ngồi thẳng lên xe, tay nắm ghi-đông, nổ máy; khói xả
    const xeO = { smoke: tien(k, c0 + 0.4, 0.6) };
    quay(k, [['c', 1585, 655, 1.58], [k.d, 1590, 660, 1.66]], () => {
      ngo(k, { time: 'day' });
      gheDau(k, GX, FL, 0.85);
      ch(k, 1440, FL, 255, { ...TOI_12, view: 'side', face: 'sad', arms: 'down' });
      const xe = cub(k, XE.x, XE.y, XE.s, xeO);
      const hip = [xe.seat[0] + 4, xe.seat[1] + 3], oo = { view: 'side', action: 'sit', lean: 8 };
      const [arms] = voi(ONG_TU, hip[0], hip[1], TU_H, oo, xe.grip, [xe.grip[0] - 8, xe.grip[1] - 6]);
      ch(k, hip[0], hip[1], TU_H, { ...ONG_TU, ...oo, face: 'blank', arms, talk: noi(k, c0 + 0.2, c0 + 1.3, 0.35) });
      chanNgoi(k, [hip[0] + 8, hip[1] - 6], xe.peg, 60, 60, 26, ONG_TU.pants, ONG_TU.shoes, 1);
      ngay(k);
    });
  },
};

// ===================================================================================
// s21 — câu hỏi người xem: đêm, ghế đẩu + bát cháo dưới đèn đường · {c} tay tôi năm 16 tuổi với tới lật cái bát sành
// ===================================================================================
export const s21 = {
  vx: 960,
  sfx: [['wind', 'a', 0.3], ['wind', 'b', 0.25], ['heartbeat', ['c', 1.4], 0.3], ['creak', ['c', 2.4], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) { // đêm: ghế đẩu + bát cháo nóng dưới đèn đường, đẩy máy chậm
      quay(k, [['a', 1500, 630, 1.3], ['b', 1500, 690, 1.75]], () => {
        ngo(k, { time: 'dem' });
        cotDen(k);
        gheDau(k, GX, FL, 1, { bat: { chao: 1, hot: 1 } });
        dem(k, [{ x: 1500, y: 740, r: 300 }]);
        dust(k, 1380, 360, 300, 380, 22, 0.55);
      });
      quote(k, 'Bạn có dám ăn một thìa cháo cúng cô hồn?', 'a', { color: AMBER, size: 58, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) { // cận bát cháo bốc hơi dưới quầng đèn
      quay(k, [['b', 1500, 742, 2.25], ['c', 1500, 754, 2.85]], () => {
        ngo(k, { time: 'dem' });
        cotDen(k);
        gheDau(k, GX, FL, 1, { bat: { chao: 1, hot: 1 } });
        dem(k, [{ x: 1500, y: 740, r: 320 }]);
        dust(k, 1380, 560, 240, 200, 16, 0.5);
      });
      quote(k, 'Hay có những bát cháo phải để nguyên, cho những người không còn ai nấu cho?', k.cue('b', 0.2), { size: 52 });
      return;
    }
    // tay tôi (16 tuổi) với tới cái bát sành ở góc rửa bát, nắm lấy, nhấc lên nghiêng dần
    const c0 = k.cue('c'), reach = tien(k, c0 + 0.3, 1.7), lift = tien(k, k.cue('c', 2.3), 1.9);
    const bx = 1010 - 40 * lift, by = 820 - 150 * lift, rot = -0.85 * lift, s = 1.5;
    const rim = [bx + (64 * Math.cos(rot) - (-62) * Math.sin(rot)) * s, by + (64 * Math.sin(rot) + (-62) * Math.cos(rot)) * s];
    const sh = [1560, 300], far = [1320, 560];
    quay(k, [['c', 990, 650, 1.38], [k.d, 975, 640, 1.5]], () => {
      gocRua(k);
      chau(k, 640, 880, 1.45, { bat: 3 });
      batSanh(k, bx, by, s, { sach: true, rot });
      tayDen(k, sh, [lerp(far[0], rim[0] - 6, reach), lerp(far[1], rim[1] + 18, reach)], { w: 78, skin: TOI_16.skin, sleeve: TOI_16.top, sleeveLen: 0.22, pose: reach > 0.85 ? 'grip' : 'flat', taper: 1.35, wet: 0.6 });
      trongNgay(k, [{ x: 1000, y: 700, r: 560 }]);
    });
  },
};

// ===================================================================================
// s22 — CHƯƠNG 4: 2003, trưa rửa bát cho bà, lật cái bát sành xem chỗ mẻ · {b} đáy bát: chữ "Tí" khắc mũi dao · {q} "Tí."
// ===================================================================================
export const s22 = {
  vx: 960,
  sfx: [['drip', ['a', 1.2], 0.3], ['drip', ['a', 2.6], 0.25], ['chime', 'b', 0.25], ['drip', ['b', 1.6], 0.25], ['stinger', 'q', 0.35]],
  draw(k) {
    if (k.t < 3.2) chapter(k, 4, 'Chữ Dưới Đáy Bát');
    if (k.t < k.cue('b')) { // trưa: tôi ngồi xổm rửa bát bên chậu nước, nhấc cái bát sành lên xem chỗ mẻ
      const up = tien(k, k.cue('a', 2.75), 1.3), j = up > 0 ? 0 : Math.sin(T(k) * 8) * 6;
      const bx = lerp(1128, 1092, up), by = lerp(852, 742, up), rot = lerp(0, 0.55, up), bs = 0.5;
      const o = { view: 'side', action: 'kneel', lean: 10 - 6 * up };
      const [arms] = voi(TOI_16, 1000, NHA_FL, 320, o, [bx - 30 + j, by - 14], [bx + 26 - j, by - 20]);
      quay(k, [['a', 1110, 690, 1.5], ['b', 1095, 676, 1.78]], () => {
        nhaTrong(k, { time: 'day' });
        chongBat(k, 1290, NHA_FL + 2, 0.7, 4);
        chau(k, 1150, NHA_FL + 4, 0.72, { bat: 2 });
        if (up > 0) batSanh(k, bx, by, bs, { sach: true, rot });
        ch(k, 1000, NHA_FL, 320, { ...TOI_16, ...o, face: 'calm', look: 0.4, arms });
        if (up > 0.6) giot(k, bx + 10, by + 4, NHA_FL - 40, 2, 0.7);
        trongNgay(k, [{ x: 1100, y: 740, r: 520 }]);
      });
      tag(k, '2003', k.cue('a', 2.8));
      return;
    }
    // cận đáy bát lật úp trong hai bàn tay ướt: chữ "Tí" khắc mũi dao, nét to, vụng, đã mòn
    const q = k.cue('q'), gl = k.t > q ? Math.max(0, 1 - (k.t - q) / 1.2) : 0, bob = Math.sin(T(k) * 1.3) * 3;
    const bx = 960, by = 655 + bob, s = 3.1;
    quay(k, [['b', 960, 560, 1.0], ['q', 960, 550, 1.12], [k.d, 960, 520, 1.32]], () => {
      gocRua(k);
      chau(k, 960, 1180, 2.4, { bat: 3 });
      batSanh(k, bx, by, s, { lat: true });
      if (gl > 0) { const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(bx, by - 58 * s, 10, bx, by - 58 * s, 150); g.addColorStop(0, `rgba(255,236,200,${0.45 * gl})`); g.addColorStop(1, 'rgba(255,236,200,0)'); ctx.fillStyle = g; ctx.fillRect(bx - 160, by - 58 * s - 160, 320, 320); ctx.restore(); }
      const sk = { w: 92, skin: TOI_16.skin, sleeve: TOI_16.top, sleeveLen: 0.3, pose: 'grip', wet: 1, taper: 1.3 };
      tayDen(k, [380, 1420], [bx - 50 * s, by - 26 * s], { ...sk, mirror: true });
      tayDen(k, [1540, 1420], [bx + 50 * s, by - 26 * s], sk);
      giot(k, bx - 60 * s, by + 4, 1000, 3, 1.2);
      shade2(k, 0.42, [{ x: 960, y: 500, r: 560 }, { x: 1400, y: 300, r: 900 }], { vig: 0.62 });
    });
    quote(k, 'Tí.', 'q', { color: COLD, size: 66 });
  },
};

// ===================================================================================
// s23 — {a} bà tôi tên Nhài (nhặt rau ở hiên) · {b} mẹ kể: bà con một, Ất Dậu mồ côi · {c} bà một mình nhìn ra ngõ
// ===================================================================================
export const s23 = {
  vx: 960,
  sfx: [['wind', ['c', 0.2], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) { // bà ngồi ghế con trước cửa, nhặt rau muống
      const j = Math.sin(T(k) * 3.2), o = { view: 'side', action: 'sit', lean: 9 };
      const [arms] = voi(BA, 792, 880, 290, o, [850 + 6 * j, 864 - 4 * Math.abs(j)], [862, 858]);
      soi(k, 850, 690, 1.75, () => {
        ngo(k, { time: 'day' });
        gheCon(k, 792, 902, 1);
        roRau(k, 878, 902, 0.82);
        rauVun(k, 960, 906, 1);
        ch(k, 792, 880, 290, { ...BA, ...o, face: 'calm', tilt: 8, arms });
        ngay(k, [{ x: 840, y: 760, r: 420 }]);
      });
      quote(k, 'Bà tôi tên Nhài.', k.cue('a', 1.6), { size: 56, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) { // trong bếp: mẹ kể, tôi cầm cái bát sành đứng nghe
      const b0 = k.cue('b');
      quay(k, [['b', 1115, 655, 1.55], [k.cue('b', 3.3), 1105, 660, 1.62], ['c', 1075, 648, 1.9]], () => {
        nhaTrong(k, { time: 'day' });
        ch(k, 990, NHA_FL, 330, { ...ME, view: 'side', face: 'sad', arms: 'chest', talk: noi(k, b0 + 0.1, k.cue('c', -0.2)) });
        const oo = { view: 'side', flip: true }, bp = [1170, 774];
        const [arms] = voi(TOI_16, 1235, NHA_FL, 330, oo, [bp[0] + 18, bp[1] + 2], [bp[0] - 18, bp[1] - 2]);
        ch(k, 1235, NHA_FL, 330, { ...TOI_16, ...oo, face: 'calm', arms });
        batSanh(k, bp[0], bp[1], 0.5, { sach: true });
        trongNgay(k, [{ x: 1100, y: 700, r: 520 }]);
      });
      return;
    }
    // bà ngồi một mình trên bậc cửa, nhìn ra đầu ngõ
    quay(k, [['c', 1475, 640, 1.6], [k.d, 1488, 650, 1.75]], () => {
      nhaTrong(k, { time: 'day' });
      cuaNhinNgo(k);
      roRau(k, 1330, 892, 0.6);
      ch(k, 1440, 878, 290, { ...BA, view: 'side', action: 'sit', face: 'sad', look: 0.3, arms: 'chest' });
      shade2(k, 0.42, [{ x: 1540, y: 560, r: 640 }, { x: 1440, y: 740, r: 300 }], { vig: 0.62 });
    });
  },
};
