// Hình cuối chương 4 "Chữ dưới đáy bát" + chương 5 "Rằm Tháng Bảy Năm Ấy" (s24–s31) — Cúng Cô Hồn.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay() (như tập 172): phụ đề cứng nằm ở y ≈ 975–1035 của dải hình,
// nên người / đồ vật chính luôn được soi lên trên y ≈ 940 của dải hình.
// s29 là khoảnh khắc "không thể" DUY NHẤT của truyện: thằng bé áo nâu là một đứa trẻ bình thường, không hiệu ứng ma.
import { shade, cold, quote, tag, chapter } from '/channel/nhan-gian.js';
import { doll } from '/channel/nhan-gian-doll.js';
import {
  AMBER, COLD, PAPER, BA, BA_70, TOI_16, TOI_18, TOI_8, KID_A, KID_B, KID_C, HANG_XOM, BO,
  ch, lie, beAoNau, batSanh, batTrang, gheDau, mamCung, khanKeO, ruongGo, buongBa, BUONG,
  bacCua, BAC, nhaTrong, NHA, ngo, NGO, tayCan, dk,
} from './chung.js';

// ---------- bộ máy quay (chép từ 172/hinh-1.js) ----------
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
// shade() phủ tối thế giới 1920×HX để soi() hạ máy quay xuống thấp mà mép dưới không bị sáng.
const HX = 1700;
function shade2(k, a, lights, o) { const H = k.H; k.H = HX; try { shade(k, a, lights, o); } finally { k.H = H; } }
// Máy quay riêng trong cảnh (mọi cảnh của file này đặt vx: 960): điểm thế giới (x, y) hiện ở giữa dải hình, phóng s.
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

// ---------- hàm phụ của chương ----------
// Như soi() nhưng đặt điểm (x, y) ở hoành độ cx của dải hình (khung chia đôi), không kẹp mép.
const soiTai = (k, cx, x, y, s, fn) => k.group({ x: cx, y: 540, s }, () => k.group({ x: -x, y: -y }, fn));
// Cắt một ô dọc [x0, x1] của dải hình (toạ độ thế giới doc, vx 960) rồi vẽ fn trong ô.
function cat(k, x0, x1, fn) { const { ctx } = k; ctx.save(); ctx.beginPath(); ctx.rect(x0, -400, x1 - x0, 1900); ctx.clip(); try { fn(); } finally { ctx.restore(); } }

// Tay búp bê với tới điểm thế giới (nhìn nghiêng) → o.arms cho ch() (chép từ tập 165/168/172).
const KB = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
function tayToi(Pr, x, y, h, oo, near, far) {
  const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), dir = oo.flip ? -1 : 1;
  const cut = oo.action === 'sit' ? body * 0.32 : oo.action === 'kneel' ? body * 0.28 : 0;
  const th = ((oo.lean ?? 0) + (Pr.kind === 'old' ? 4 : 0)) * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th), shY = -body + 6;
  const loc = ([wx, wy]) => { const dx = ((wx - x) / s) * dir, dy = (wy - y) / s - cut; return [dx * c + dy * sn, -dx * sn + dy * c]; };
  const bend = (S, H) => { const v = [H[0] - S[0], H[1] - S[1]]; return [S[0] + v[0] / 2 - 0.2 * v[1], S[1] + v[1] / 2 + 0.2 * v[0]]; };
  const out = {};
  if (near) { const H = loc(near), E = bend([1, shY], H); out.r = [[E[0] - 1, E[1] - shY], [H[0] - 1, H[1] - shY]]; }
  if (far) { const H = loc(far), E = bend([-1, shY], H); out.l = [[(E[0] + 3) / 0.8, E[1] - shY], [(H[0] + 3) / 0.8, H[1] - shY]]; }
  return out;
}
// Bàn tay (toạ độ thế giới) của búp bê nhìn nghiêng với tư thế tay hd = [dx, dy] (đơn vị búp bê, tương đối vai).
function tayNg(Pr, x, y, h, hd = [3, 25], oo = {}) { const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), dir = oo.flip ? -1 : 1, cut = oo.action === 'sit' ? body * 0.32 : oo.action === 'kneel' ? body * 0.28 : 0; return [x + dir * (1 + hd[0]) * s, y + (-body + 6 + hd[1] + cut) * s]; }
// Như tayToi nhưng kéo điểm đích về trong tầm tay (tay không bị dãn dài) → [arms, tayGần, tayXa].
function voi(Pr, x, y, h, oo, near, far) {
  const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), L = 26 * s, sh = tayNg(Pr, x, y, h, [0, 0], oo);
  const kep = (p) => { if (!p) return p; const dx = p[0] - sh[0], dy = p[1] - sh[1], d = Math.hypot(dx, dy); return d <= L ? p : [sh[0] + (dx / d) * L, sh[1] + (dy / d) * L]; };
  const a = kep(near), b = kep(far);
  return [tayToi(Pr, x, y, h, oo, a, b), a, b];
}
// Tâm đầu của người nằm vẽ bằng lie(k, x, y, h) → [x, y, bán kính đầu].
const dauNam = (Pr, x, y, h) => { const [b, r] = KB[Pr.kind ?? 'man'], s = h / (b + r * 1.9 + 2), L = (b + r * 0.78) * s; return [x - L, y - (Pr.kind === 'old' ? 0.07 * L : 0), r * s]; };
// Gối trơn, đáy giữa (x, y), rộng ~150·s.
function goiTho(k, x, y, s = 1, c = '#d8ccb4') { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); P(ctx, c, 2.5, () => { ctx.moveTo(-74, 0); ctx.quadraticCurveTo(-78, -30, -58, -34); ctx.quadraticCurveTo(0, -30, 58, -34); ctx.quadraticCurveTo(78, -30, 74, 0); ctx.quadraticCurveTo(0, 8, -74, 0); }); ctx.restore(); }

// ---------- ánh sáng ----------
const ngay = (k, a = 0.2) => shade2(k, a, [{ x: 960, y: 300, r: 1700 }], { vig: 0.45 });
const LAMP = { x: 700, y: 630, r: 720, warm: 1, flicker: 1 };              // đèn dầu trên bàn nhỏ của buongBa
const SO = (r = 900) => ({ x: BUONG.so.x, y: BUONG.so.y + 60, r });         // ánh chiều qua cửa sổ buồng
const buongChieu = (k, more = []) => shade2(k, 0.34, [SO(1300), { x: 1000, y: 500, r: 900 }, ...more], { vig: 0.5 });
const buongDem = (k, more = []) => shade2(k, 0.7, [LAMP, ...more], { vig: 0.6 });
// Chạng vạng ngoài ngõ năm 2005: trời còn ánh tím xám, đèn đường CHƯA bật, ánh vàng hắt ra từ vài cửa nhà.
const CUA_SANG = [{ x: 760, y: 760, r: 360, warm: 1 }, { x: 1250, y: 760, r: 300, warm: 0.6 }];
const chang = (k, a = 0.5, more = []) => shade2(k, a, [{ x: 1100, y: 120, r: 1500 }, ...CUA_SANG, ...more], { vig: 0.55 });

// ---------- người & đồ ----------
const BA16 = { ...BA, hat: null };
const KID_D = { ...KID_C, top: '#c87a3a', hair: 'short' };
const KID_E = { ...KID_B, top: '#7a6aa8', hair: 'spiky' };

// Ghế nhựa con (đỏ) thấp: chân (x, y), mặt ghế ở y − 70·s.
function gheCon(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(0,0,0,0.25)', 0, () => ctx.ellipse(0, 3, 58, 8, 0, 0, TAU));
  P(ctx, '#a82a20', 3, () => { ctx.moveTo(-40, -70); ctx.lineTo(40, -70); ctx.lineTo(34, 0); ctx.lineTo(18, 0); ctx.lineTo(16, -40); ctx.lineTo(-16, -40); ctx.lineTo(-18, 0); ctx.lineTo(-34, 0); ctx.closePath(); });
  P(ctx, '#c8382a', 3, () => ctx.ellipse(0, -70, 44, 9, 0, 0, TAU));
  ctx.restore();
}
// Hai cẳng chân ngồi ghế (nhìn nghiêng): từ mép ghế (x, ySeat) xuống sàn (yFloor), bàn chân hướng dir. c màu quần, sk da/dép.
function cangChan(k, x, ySeat, yFloor, dir, w, c, sk) {
  const { ctx } = k;
  for (const [dx, sh] of [[-w * 0.25, -0.12], [w * 0.2, 0]]) {
    P(ctx, sh ? dk(c, 0.12) : c, 2.6, () => ctx.roundRect(x + dx * dir - w * 0.36, ySeat - 6, w * 0.72, yFloor - ySeat, w * 0.3));
    P(ctx, sk, 2.4, () => ctx.ellipse(x + dx * dir + dir * w * 0.3, yFloor - 4, w * 0.62, w * 0.24, 0, 0, TAU));
  }
}
// Rổ tre nhìn chếch từ trên: tâm miệng (x, y), rộng 2·rx. fill(): vẽ thứ trong rổ (đã cắt theo lòng rổ).
function roTre(k, x, y, rx, ry, fill) {
  const { ctx } = k;
  P(ctx, 'rgba(0,0,0,0.25)', 0, () => ctx.ellipse(x, y + ry * 1.5, rx * 1.02, ry * 0.7, 0, 0, TAU));
  P(ctx, '#b89458', 3, () => { ctx.moveTo(x - rx, y); ctx.bezierCurveTo(x - rx * 0.96, y + ry * 1.9, x + rx * 0.96, y + ry * 1.9, x + rx, y); ctx.closePath(); });
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - rx, y); ctx.bezierCurveTo(x - rx * 0.96, y + ry * 1.9, x + rx * 0.96, y + ry * 1.9, x + rx, y); ctx.closePath(); ctx.clip();
  ctx.strokeStyle = 'rgba(90,64,28,0.55)'; ctx.lineWidth = Math.max(1.5, rx * 0.012);
  for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(x + i * rx / 8, y); ctx.lineTo(x + i * rx / 11, y + ry * 1.8); ctx.stroke(); }
  for (let j = 1; j < 6; j++) { ctx.beginPath(); ctx.ellipse(x, y + j * ry * 0.26, rx * (1 - j * 0.05), ry * 0.5, 0, 0.1, Math.PI - 0.1); ctx.stroke(); }
  ctx.restore();
  P(ctx, '#6a4e26', 0, () => ctx.ellipse(x, y, rx * 0.94, ry * 0.86, 0, 0, TAU));
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx * 0.94, ry * 0.86, 0, 0, TAU); ctx.clip(); fill?.(); ctx.restore();
  P(ctx, null, Math.max(3, rx * 0.03), () => ctx.ellipse(x, y, rx, ry, 0, 0, TAU), '#8a6a34');
  P(ctx, null, 2.5, () => ctx.ellipse(x, y, rx * 1.02, ry * 1.04, 0, 0, TAU));
}
// Một cọng rau muống: gốc (x, y), hướng a (rad), dài L, bề thân w. Thân xanh nhạt rỗng, lá mũi tên ở nửa ngọn.
function congRau(k, x, y, a, L, w = 9, seed = 0, leaves = true) {
  const { ctx } = k, b = (R(k, seed) - 0.5) * 0.5;
  const pt = (u) => { const c = Math.cos(a + b * u), s = Math.sin(a + b * u); return [x + c * L * u, y + s * L * u]; };
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); for (let i = 1; i <= 10; i++) ctx.lineTo(...pt(i / 10));
  ctx.strokeStyle = LINE; ctx.lineWidth = w + 4; ctx.stroke(); ctx.strokeStyle = '#a8cc78'; ctx.lineWidth = w; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,230,0.35)'; ctx.lineWidth = w * 0.25; ctx.stroke();
  P(ctx, '#d8e8b8', 1.5, () => ctx.ellipse(x, y, w * 0.5, w * 0.5, 0, 0, TAU)); // gốc cắt (lỗ rỗng)
  ctx.fillStyle = '#6a8a4a'; ctx.beginPath(); ctx.arc(x, y, w * 0.22, 0, TAU); ctx.fill();
  if (!leaves) return;
  for (let j = 0; j < 4; j++) {
    const u = 0.45 + j * 0.17, [lx, ly] = pt(u), sd = j % 2 ? 1 : -1, la = a + b * u + sd * (0.5 + 0.2 * R(k, seed + j + 3)), ll = L * (0.27 + 0.08 * R(k, seed + j + 9)), lw2 = ll * 0.26;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(la);
    P(ctx, j % 2 ? '#4e7a38' : '#5a8a42', 2.2, () => { ctx.moveTo(0, 0); ctx.quadraticCurveTo(ll * 0.25, -lw2 * 1.6, ll, 0); ctx.quadraticCurveTo(ll * 0.25, lw2 * 1.6, 0, 0); ctx.closePath(); });
    ctx.strokeStyle = 'rgba(220,240,190,0.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(ll * 0.85, 0); ctx.stroke();
    ctx.restore();
  }
  const [tx, ty] = pt(1);
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(a + b); P(ctx, '#5a8a42', 2.2, () => { ctx.moveTo(-4, 0); ctx.quadraticCurveTo(L * 0.06, -L * 0.05, L * 0.16, 0); ctx.quadraticCurveTo(L * 0.06, L * 0.05, -4, 0); }); ctx.restore();
}
// Đống rau muống trong rổ: n cọng xếp chéo quanh (x, y).
function dongRau(k, x, y, s = 1, n = 14, seed = 100) {
  for (let i = 0; i < n; i++) { const a = -0.5 + (R(k, seed + i) - 0.5) * 0.9 + (i % 2 ? Math.PI : 0); const L = (200 + 80 * R(k, seed + i + 30)) * s; const ox = (R(k, seed + i + 60) - 0.5) * 260 * s, oy = (R(k, seed + i + 90) - 0.5) * 90 * s; congRau(k, x + ox - Math.cos(a) * L * 0.5, y + oy - Math.sin(a) * L * 0.5, a, L, 9 * s, seed + i * 7); }
}

// ---------- người nằm: bà trên giường buongBa ----------
const BA_L = { x: 1140, y: 752, h: 330 };   // chân lie(); đầu ≈ x 902 trên gối của buongBa
// Bà nằm ngửa (lie, mặt hướng ra) + chăn đắp từ ngực xuống. Trả [hx, hy, r] đầu.
function baNam(k, oo = {}) {
  const { ctx } = k, { x, y, h } = BA_L, Pr = { ...BA_70, hat: null };
  const [hx, hy, r] = dauNam(Pr, x, y, h), b = BUONG.bed;
  lie(k, x, y, h, { ...Pr, face: oo.face ?? 'sleep', talk: oo.talk ?? 0, look: oo.look ?? 0, tears: 0 });
  const x0 = hx + r * 1.25;
  P(ctx, oo.blanket ?? '#6a4a4a', 3, () => { ctx.moveTo(x0, b.y + 2); ctx.quadraticCurveTo(x0 - r * 0.4, y - r * 0.55, x0 + r * 0.7, y - r * 0.8); ctx.quadraticCurveTo(x0 + r * 3, y - r * 0.95, b.x1 - 60, y - r * 0.6); ctx.quadraticCurveTo(b.x1 - 6, y - r * 0.3, b.x1 - 10, b.y + 2); ctx.closePath(); });
  P(ctx, 'rgba(255,230,210,0.16)', 0, () => { ctx.moveTo(x0, b.y + 2); ctx.quadraticCurveTo(x0 - r * 0.4, y - r * 0.55, x0 + r * 0.7, y - r * 0.8); ctx.lineTo(x0 + r * 1.0, y - r * 0.78); ctx.quadraticCurveTo(x0 - r * 0.05, y - r * 0.5, x0 + r * 0.35, b.y + 2); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(30,14,10,0.4)'; ctx.lineWidth = 3;
  for (let i = 1; i < 5; i++) { const xx = x0 + i * r * 1.3; ctx.beginPath(); ctx.moveTo(xx, y - r * 0.85); ctx.quadraticCurveTo(xx + 20, y, xx - 8, b.y); ctx.stroke(); }
  return [hx, hy, r];
}
// Cận mặt người nằm ngửa trên gối (toàn khung, máy quay nằm ngang tầm gối): xoay cả khung quanh đầu → mặt gần thẳng đứng.
// Trả [hx, hy, r]. o.tears 0..1 = nước mắt chảy ra hai bên thái dương, thấm vào gối (vẽ riêng, không dùng tears của búp bê).
const ROT = 1.35;
function matNam(k, Pr, oo = {}) {
  const { ctx, W, H } = k, x = oo.x ?? 1200, y = oo.y ?? 600, h = oo.h ?? 320;
  const [hx, hy, r] = dauNam(Pr, x, y, h);
  ctx.fillStyle = oo.bg ?? '#241a12'; ctx.fillRect(-900, -900, W + 1800, H + 1800);
  k.group({ x: hx, y: hy, r: ROT }, () => k.group({ x: -hx, y: -hy }, () => {
    P(ctx, oo.mat ?? '#7a6a4c', 0, () => ctx.rect(-900, y - r * 1.5, W + 1800, H + 1800));
    ctx.strokeStyle = 'rgba(50,38,24,0.35)'; ctx.lineWidth = 2; for (let yy = y - r * 1.5; yy < H + 600; yy += 20) { ctx.beginPath(); ctx.moveTo(-600, yy); ctx.lineTo(W + 600, yy); ctx.stroke(); }
    goiTho(k, hx - r * 0.1, hy + r * 1.1, r / 46);
    const wet = oo.tears ?? 0;
    if (wet > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, wet * 1.3); for (const sd of [-1, 1]) { const g = ctx.createRadialGradient(hx - r * 0.05, hy + sd * r * 1.05, 2, hx - r * 0.05, hy + sd * r * 1.05, r * 0.6); g.addColorStop(0, 'rgba(60,64,70,0.5)'); g.addColorStop(1, 'rgba(60,64,70,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(hx - r * 0.05, hy + sd * r * 1.05, r * 0.55, r * 0.3 * (0.4 + wet), 0, 0, TAU); ctx.fill(); } ctx.restore(); }
    lie(k, x, y, h, { ...Pr, face: oo.face ?? 'calm', tears: 0, talk: oo.talk ?? 0, look: oo.look ?? 0 });
    const x0 = hx + r * 1.15;
    P(ctx, oo.blanket ?? '#6a4a4a', 3, () => { ctx.moveTo(x0, y + r * 1.0); ctx.quadraticCurveTo(x0 - r * 0.3, y - r * 0.95, x0 + r * 0.9, y - r * 1.0); ctx.lineTo(W + 600, y - r * 0.95); ctx.lineTo(W + 600, y + r * 1.0); ctx.closePath(); });
    ctx.strokeStyle = 'rgba(44,31,23,0.35)'; ctx.lineWidth = 3; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x0 + i * r * 0.9, y - r * 0.95); ctx.quadraticCurveTo(x0 + i * r * 0.9 + 20, y, x0 + i * r * 0.9 - 10, y + r); ctx.stroke(); }
  }));
  if ((oo.tears ?? 0) > 0) nuocMat(k, hx, hy, r, ROT - Math.PI / 2 + (Pr.kind === 'old' ? 4 * Math.PI / 180 : 0), oo.tears);
  return [hx, hy, r];
}
// Nước mắt người nằm ngửa: từ khoé mắt ngoài chảy ngang ra thái dương rồi xuống gối. (hx, hy) tâm đầu, r bán kính, rot hướng mặt.
function nuocMat(k, hx, hy, r, rot, p) {
  const { ctx } = k, t = T(k);
  k.group({ x: hx, y: hy, r: rot }, () => {
    for (const sd of [-1, 1]) {
      const ex = sd * r * 0.44, ey = r * 0.2, L = cl(p * 1.4);
      const pts = []; for (let i = 0; i <= 12; i++) { const u = (i / 12) * L; pts.push([ex + sd * r * 0.52 * u, ey + r * 0.1 * u + r * 0.1 * u * u]); }
      ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(185,225,250,0.85)'; ctx.lineWidth = r * 0.07;
      ctx.beginPath(); pts.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = r * 0.018; ctx.stroke();
      P(ctx, 'rgba(190,225,245,0.9)', 0, () => ctx.ellipse(ex, ey, r * 0.05, r * 0.035, 0, 0, TAU)); // giọt đọng khoé mắt
      if (p > 0.6) { const u = (t * 0.6 + (sd > 0 ? 0.5 : 0)) % 1, [a, b] = pts[Math.min(12, Math.floor(u * 12))]; P(ctx, 'rgba(200,230,250,0.9)', 0, () => ctx.ellipse(a, b + r * 0.02, r * 0.035, r * 0.05, 0, 0, TAU)); }
    }
  });
}

// ---------- bối cảnh cận cảnh tự vẽ ----------
// Nền tối có vân ván gỗ dọc (vách buồng / lòng rương), toàn khung.
function vanGo(k, c = '#3a2a1e', y0 = -400, y1 = 1700) {
  const { ctx, W } = k;
  P(ctx, c, 0, () => ctx.rect(-400, y0, W + 800, y1 - y0));
  ctx.strokeStyle = 'rgba(15,10,6,0.45)'; ctx.lineWidth = 4; for (let x = -400; x < W + 400; x += 96) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + 6, y1); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,230,200,0.05)'; ctx.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = R(k, i + 700) * W, y = y0 + R(k, i + 720) * (y1 - y0); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 10, y + 60, x + 2, y + 130); ctx.stroke(); }
}
// Lịch bloc treo tường (tờ ngày): tâm trên (x, y), rộng ~200·s.
function lichBloc(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, 6); ctx.stroke(); P(ctx, '#3a3a3a', 2, () => ctx.arc(0, -18, 5, 0, TAU));
  P(ctx, '#8a2a22', 3, () => ctx.roundRect(-104, 4, 208, 40, 4));
  for (let i = 0; i < 4; i++) P(ctx, i ? '#e2dccc' : '#f0ebdd', 2, () => ctx.rect(-96 + i * 2, 44 + i * 3, 192, 200));
  k.text('THÁNG 8 · 2005', 0, 25, { size: 22, font: 'title', color: '#f4e4c8' });
  k.text('19', 0, 130, { size: 108, font: 'title', color: '#b8302a' });
  k.text('THỨ SÁU', 0, 200, { size: 20, font: 'title', color: '#3a3430' });
  k.text('Rằm tháng Bảy · Ất Dậu', 0, 228, { size: 15, color: '#5a4a3a', maxWidth: 176 });
  ctx.restore();
}
// Bếp than tổ ong nguội + nồi nhôm úp vung để bên cạnh (s26: bà ốm, bếp không đỏ lửa). Toàn khung, nhìn ngang.
function bepNguoi(k) {
  const { ctx, W } = k;
  P(ctx, '#a8977a', 0, () => ctx.rect(-400, -400, W + 800, 1300));
  ctx.fillStyle = 'rgba(80,64,40,0.13)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(400 + R(k, i + 30) * 1100, 100 + R(k, i + 40) * 600, 90, 40, 0, 0, TAU); ctx.fill(); }
  const sm = ctx.createRadialGradient(820, 300, 20, 820, 300, 360); sm.addColorStop(0, 'rgba(30,24,18,0.45)'); sm.addColorStop(1, 'rgba(30,24,18,0)'); ctx.fillStyle = sm; ctx.fillRect(400, -100, 900, 800); // vết ám khói cũ
  P(ctx, '#5a3e2a', 0, () => ctx.rect(-400, 890, W + 800, 800)); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-400, 890, W + 800, 12);
  ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 2; for (let x = -400; x < W + 400; x += 110) { ctx.beginPath(); ctx.moveTo(x, 890); ctx.lineTo(x - 60, 1400); ctx.stroke(); }
  // kệ gỗ + muôi treo
  P(ctx, '#6a4628', 3, () => ctx.rect(480, 250, 300, 16));
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(620, 266); ctx.lineTo(620, 280); ctx.stroke();
  P(ctx, '#9aa0a6', 3, () => ctx.roundRect(614, 278, 12, 150, 6)); P(ctx, '#b8bec4', 3, () => ctx.ellipse(620, 450, 34, 26, 0, 0, TAU)); P(ctx, '#7a8086', 0, () => ctx.ellipse(620, 444, 24, 14, 0, 0, TAU));
  lichBloc(k, 1150, 200, 0.95);
  // bếp than tổ ong: thân xô tôn, cửa gió, viên than nguội trắng tro
  const x = 820, y = 892;
  P(ctx, 'rgba(0,0,0,0.3)', 0, () => ctx.ellipse(x, y + 4, 150, 16, 0, 0, TAU));
  P(ctx, '#6e6a66', 3.5, () => ctx.roundRect(x - 120, y - 300, 240, 300, 12));
  ctx.strokeStyle = 'rgba(30,28,26,0.45)'; ctx.lineWidth = 3; for (const yy of [y - 260, y - 40]) { ctx.beginPath(); ctx.moveTo(x - 118, yy); ctx.lineTo(x + 118, yy); ctx.stroke(); }
  P(ctx, 'rgba(255,255,255,0.12)', 0, () => ctx.rect(x - 92, y - 290, 20, 280));
  P(ctx, '#2a2624', 3, () => ctx.roundRect(x - 44, y - 120, 88, 64, 6)); P(ctx, '#8a8278', 0, () => ctx.ellipse(x, y - 72, 30, 6, 0, 0, TAU)); // cửa gió + tro rơi
  P(ctx, '#3a3632', 3, () => ctx.ellipse(x, y - 300, 120, 30, 0, 0, TAU));
  P(ctx, '#cfcac0', 2.5, () => ctx.ellipse(x, y - 302, 100, 23, 0, 0, TAU)); // viên than đã cháy hết: tro trắng xám
  ctx.fillStyle = '#5a5650'; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * 64, y - 302 + Math.sin(a) * 14, 8, 3, 0, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.3; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * 32, y - 302 + Math.sin(a) * 7, 7, 2.6, 0, 0, TAU); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(x, y - 302, 7, 2.6, 0, 0, TAU); ctx.fill();
  // nồi cháo nhôm úp vung, đặt trên chiếc ghế con cạnh bếp, không hơi
  const nx = 1150, ny = 892;
  P(ctx, '#6a4628', 3, () => ctx.rect(nx - 110, ny - 120, 220, 16)); for (const lx of [nx - 100, nx + 86]) P(ctx, '#5a3a22', 3, () => ctx.rect(lx, ny - 104, 14, 104));
  P(ctx, '#a8acb0', 3.5, () => { ctx.moveTo(nx - 96, ny - 124); ctx.lineTo(nx - 88, ny - 300); ctx.lineTo(nx + 88, ny - 300); ctx.lineTo(nx + 96, ny - 124); ctx.quadraticCurveTo(nx, ny - 112, nx - 96, ny - 124); });
  P(ctx, 'rgba(255,255,255,0.2)', 0, () => ctx.rect(nx - 70, ny - 290, 16, 150));
  for (const sx of [-1, 1]) P(ctx, '#5a5a5a', 2.5, () => ctx.roundRect(nx + sx * 104 - 9, ny - 276, 18, 11, 4));
  P(ctx, '#9ea2a6', 3, () => { ctx.moveTo(nx - 96, ny - 300); ctx.quadraticCurveTo(nx, ny - 350, nx + 96, ny - 300); ctx.quadraticCurveTo(nx, ny - 290, nx - 96, ny - 300); }); // vung
  P(ctx, '#4a4a4a', 2.5, () => ctx.roundRect(nx - 16, ny - 340, 32, 14, 5));
}
// Muôi nhôm: tâm lòng muôi (x, y), cán chéo lên theo góc a; rot = độ nghiêng lòng muôi (đổ). o.chao 0..1.
function muoi(k, x, y, s = 1, a = -0.9, rot = 0, chao = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.rotate(a); P(ctx, '#9aa0a6', 3, () => ctx.roundRect(30, -7, 330, 14, 7)); P(ctx, 'rgba(255,255,255,0.35)', 0, () => ctx.rect(40, -4, 300, 3)); ctx.restore();
  ctx.rotate(rot);
  P(ctx, '#b8bec4', 3.5, () => { ctx.moveTo(-50, -6); ctx.bezierCurveTo(-48, 40, 48, 40, 50, -6); ctx.closePath(); });
  P(ctx, '#7e848a', 3, () => ctx.ellipse(0, -6, 50, 12, 0, 0, TAU));
  if (chao > 0) P(ctx, '#f2eee2', 0, () => ctx.ellipse(0, -5, 44 * chao, 9 * chao, 0, 0, TAU));
  ctx.restore();
}
// Khăn kẻ ô gấp vuông (đang gấp / đã gấp): tâm (x, y), cạnh ~110·s, gấp f 0..1 (1 = gấp gọn còn một phần tư).
function khanGap(k, x, y, s = 1, rot = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  P(ctx, '#7f9ab4', 3, () => ctx.roundRect(-58, -44, 116, 88, 6));
  P(ctx, '#a8c4dc', 3, () => ctx.roundRect(-58, -50, 116, 90, 6));
  ctx.save(); ctx.beginPath(); ctx.roundRect(-58, -50, 116, 90, 6); ctx.clip();
  ctx.strokeStyle = '#2e5a8e'; ctx.lineWidth = 4; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 20, -60); ctx.lineTo(i * 20 + 4, 50); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-70, i * 20); ctx.lineTo(70, i * 20 + 4); ctx.stroke(); }
  ctx.fillStyle = 'rgba(46,90,142,0.3)'; for (let i = -3; i < 3; i += 2) for (let j = -3; j < 3; j += 2) ctx.fillRect(i * 20, j * 20, 20, 20);
  ctx.fillStyle = 'rgba(255,250,235,0.18)'; ctx.beginPath(); ctx.ellipse(-20, -10, 30, 14, 0.4, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(20,30,50,0.4)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-56, -6); ctx.lineTo(56, -4); ctx.stroke(); // nếp gấp
  ctx.restore();
}
// Viền đứt nét màu hổ phách quanh một vùng (chỉ "cùng cỡ"): đa giác pts, tiến độ p.
function vienDut(k, pts, p = 1, col = '#e0b060') {
  if (p <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= 0.85 * p; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -T(k) * 14; ctx.lineWidth = 3.5; ctx.strokeStyle = col;
  ctx.beginPath(); pts.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.closePath(); ctx.stroke(); ctx.restore();
}
// Toạ độ góc khuyết của khanKeO(k, x, y, s, { rot }) trên thế giới (đa giác).
function gocKhuyet(x, y, s = 1, rot = -0.08) {
  const c = Math.cos(rot), sn = Math.sin(rot), w = 300, h = 270;
  return [[w / 2 + 4, h / 2 - 78], [w / 2 - 70, h / 2 - 72], [w / 2 - 76, h / 2], [w / 2 + 2, h / 2 - 2]].map(([a, b]) => [x + (a * c - b * sn) * s, y + (a * sn + b * c) * s]);
}
// Lòng rương nhìn từ trên xuống (s25 cất khăn): khung gỗ, quần áo cũ gấp, khăn kẻ ô (khanY), nắp gỗ đóng dần (lid 0..1 từ mép trên).
const RT = { x0: 560, x1: 1360, y0: 230, y1: 800 };
function ruongTren(k, lid = 0, khan = null) {
  const { ctx, W } = k, { x0, x1, y0, y1 } = RT;
  P(ctx, '#4a3424', 0, () => ctx.rect(-400, -400, W + 800, 2100)); // nền gạch buồng tối
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; for (let y = -400; y < 1700; y += 120) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(W + 400, y); ctx.stroke(); }
  P(ctx, 'rgba(0,0,0,0.4)', 0, () => ctx.rect(x0 + 16, y0 + 20, x1 - x0, y1 - y0)); // bóng rương
  P(ctx, '#6a4628', 4, () => ctx.rect(x0 - 26, y0 - 26, x1 - x0 + 52, y1 - y0 + 52)); // thành rương
  P(ctx, '#24180e', 3, () => ctx.rect(x0, y0, x1 - x0, y1 - y0)); // lòng rương
  // quần áo cũ gấp: áo nâu bà ba, tấm vải điều, bọc giấy
  P(ctx, '#5e4c3e', 3, () => ctx.roundRect(x0 + 30, y0 + 40, 300, 220, 10)); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + 40, y0 + 150); ctx.lineTo(x0 + 320, y0 + 154); ctx.stroke();
  P(ctx, '#7a3a30', 3, () => ctx.roundRect(x0 + 380, y0 + 50, 380, 180, 10));
  P(ctx, '#3e4a40', 3, () => ctx.roundRect(x0 + 40, y0 + 300, 280, 230, 10));
  P(ctx, '#c8b890', 3, () => ctx.roundRect(x0 + 420, y0 + 300, 150, 110, 6)); ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + 495, y0 + 300); ctx.lineTo(x0 + 495, y0 + 410); ctx.moveTo(x0 + 420, y0 + 355); ctx.lineTo(x0 + 570, y0 + 355); ctx.stroke();
  khan?.();
  if (lid > 0) {
    const ly = y0 - 26 + (y1 - y0 + 52) * lid;
    P(ctx, 'rgba(0,0,0,0.35)', 0, () => ctx.rect(x0 - 26, ly, x1 - x0 + 52, 40 * (1 - lid) + 6));
    P(ctx, '#7a5232', 4, () => ctx.rect(x0 - 26, y0 - 26, x1 - x0 + 52, ly - y0 + 26));
    ctx.strokeStyle = 'rgba(40,24,10,0.35)'; ctx.lineWidth = 3; for (let i = 1; i < 6; i++) { const yy = y0 - 26 + i * 100; if (yy < ly - 6) { ctx.beginPath(); ctx.moveTo(x0 - 20, yy); ctx.lineTo(x1 + 20, yy + 4); ctx.stroke(); } }
    for (const sx of [x0 + 60, x1 - 76]) P(ctx, '#3a3a3a', 2.5, () => ctx.rect(sx, y0 - 26, 16, ly - y0 + 26));
    if (lid > 0.97) P(ctx, '#b8a040', 2.5, () => ctx.roundRect((x0 + x1) / 2 - 24, ly - 40, 48, 36, 5));
  }
}
// Mặt ghế đẩu nhìn gần, chếch từ trên (s30): tấm gỗ vuông, vân gỗ, mép dày; nền ngõ chạng vạng.
function matGhe(k) {
  const { ctx, W } = k;
  P(ctx, '#6a665e', 0, () => ctx.rect(-400, -400, W + 800, 2100)); // nền ngõ bê tông
  ctx.strokeStyle = 'rgba(30,28,24,0.3)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const x = 300 + R(k, i + 60) * 1300, y = 100 + R(k, i + 61) * 300; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y + 14); ctx.lineTo(x + 110, y - 6); ctx.stroke(); }
  P(ctx, 'rgba(0,0,0,0.35)', 0, () => { ctx.moveTo(520, 900); ctx.lineTo(1420, 900); ctx.lineTo(1460, 1150); ctx.lineTo(480, 1150); ctx.closePath(); });
  for (const lx of [560, 1330]) P(ctx, '#5a3c22', 3.5, () => ctx.rect(lx, 860, 44, 500)); // chân ghế
  P(ctx, '#8a6038', 4, () => { ctx.moveTo(470, 820); ctx.lineTo(1450, 820); ctx.lineTo(1450, 880); ctx.lineTo(470, 880); ctx.closePath(); }); // mép ghế
  P(ctx, '#a87a4a', 4, () => { ctx.moveTo(470, 820); ctx.lineTo(600, 420); ctx.lineTo(1320, 420); ctx.lineTo(1450, 820); ctx.closePath(); }); // mặt ghế
  ctx.strokeStyle = 'rgba(60,34,14,0.35)'; ctx.lineWidth = 3;
  for (let i = 1; i < 7; i++) { const u = i / 7, yy = 420 + 400 * u; ctx.beginPath(); ctx.moveTo(600 - 130 * u + 10, yy); ctx.bezierCurveTo(800, yy - 8, 1100, yy + 10, 1320 + 130 * u - 10, yy - 2); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(60,34,14,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(960, 420); ctx.lineTo(960, 820); ctx.stroke(); // khe hai tấm ván
  P(ctx, 'rgba(255,230,190,0.08)', 0, () => { ctx.moveTo(600, 420); ctx.lineTo(1320, 420); ctx.lineTo(1340, 480); ctx.lineTo(580, 480); ctx.closePath(); });
}
// Hơi ấm rất nhẹ bốc lên từ mặt gỗ quanh (x, y), rộng w — vài vệt mờ lượn, alpha thấp (không phép thuật).
function hoiAm(k, x, y, w, p) {
  if (p <= 0 || k.still) return;
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.lineCap = 'round'; ctx.filter = 'blur(7px)';
  for (let i = 0; i < 5; i++) {
    const bx = x - w / 2 + (i + 0.5) * (w / 5), ph = (t * 0.35 + i * 0.23) % 1;
    ctx.globalAlpha = 0.13 * p * Math.sin(ph * Math.PI);
    ctx.strokeStyle = '#fff0d8'; ctx.lineWidth = 20;
    ctx.beginPath(); for (let j = 0; j <= 10; j++) { const yy = y - ph * 120 - j * 16, xx = bx + Math.sin(t * 1.3 + j * 0.55 + i) * 10; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
  }
  ctx.restore();
}

// ---------- s24: hiên nhà (ngõ ban ngày 2003) ----------
const HIEN = { toi: 610, ba: 905, ro: 768, y: 905 };
function hien(k, oo = {}) {
  ngo(k, { time: 'day', nam: 2005 });
  roTre(k, HIEN.ro, HIEN.y - 44, 80, 22, () => dongRau(k, HIEN.ro, HIEN.y - 40, 0.32, 10));
  gheCon(k, HIEN.ba, HIEN.y, 0.75);
  const seat = HIEN.y - 70 * 0.75, ob = { view: 'side', flip: true, action: 'sit' };
  cangChan(k, HIEN.ba - 22, seat, HIEN.y, -1, 22, BA16.pants, BA16.skin);
  const [arms] = voi(BA16, HIEN.ba, seat, 300, ob, [HIEN.ro + 40, HIEN.y - 70], [HIEN.ro + 60, HIEN.y - 64]);
  ch(k, HIEN.ba, seat, 300, { ...BA16, ...ob, face: oo.baFace ?? 'calm', talk: oo.baTalk ?? 0, arms });
  const ot = { view: 'side' };
  ch(k, HIEN.toi, HIEN.y, 330, { ...TOI_16, ...ot, face: 'calm', talk: oo.talk ?? 0, arms: { r: [[6, 10], [13, 15]], l: [[6, 10], [13, 15]] } });
  const hd = tayNg(TOI_16, HIEN.toi, HIEN.y, 330, [13, 15], ot);
  batSanh(k, hd[0] + 6, hd[1] + 4, 0.42);
}
// Cận tay bà trên rổ rau muống. tt = đồng hồ chuyển động tay (đứng yên khi tay dừng).
function canRau(k, tt) {
  const { ctx, W } = k;
  P(ctx, '#7c776c', 0, () => ctx.rect(-400, -400, W + 800, 2100));
  ctx.strokeStyle = 'rgba(30,28,24,0.25)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const x = 400 + R(k, i + 80) * 1100, y = 820 + R(k, i + 81) * 160; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 70, y + 12); ctx.lineTo(x + 120, y - 4); ctx.stroke(); }
  roTre(k, 940, 470, 480, 160, () => dongRau(k, 940, 520, 1.4, 14, 300));
  // vài ngọn già đã nhặt bỏ, rơi trên nền
  for (let i = 0; i < 4; i++) congRau(k, 640 + i * 90, 900 + (i % 2) * 16, -0.2 + i * 0.3, 70, 5, 500 + i, false);
  const mv = Math.sin(tt * 6.5), dx = mv * 12, dy = -Math.abs(Math.sin(tt * 3.25)) * 22;
  congRau(k, 760 + dx * 0.6, 760 + dy * 0.6, -0.32, 380, 12, 900);       // cọng rau trong tay
  tayCan(k, 1700, 160, 1100 + dx, 600 + dy, { w: 62, skin: BA16.skin, sleeve: BA16.top, cuff: 70, old: true, pose: 'grip', taper: 1.35 });
}
// Bà ngồi bậc cửa ban đêm, cái bát sành trong lòng, hai bàn tay úp lên miệng bát (nhìn thẳng).
function baBacCua(k) {
  bacCua(k);
  const x = BAC.x, y = BAC.y, h = 300, s = h / 88;
  for (const sd of [-1, 1]) P(k.ctx, BA16.skin, 2.5, () => k.ctx.ellipse(x + sd * 26, y + 16, 15, 7, 0, 0, TAU)); // hai bàn chân
  ch(k, x, y, h, { ...BA16, action: 'sit', face: 'sad', arms: { r: [[6, 8], [-4, 15]], l: [[6, 8], [-4, 15]] } });
  batSanh(k, x, y - 8, 0.52, { dk: 0.1 });
  const my = y - 8 - 62 * 0.52, hr = 0.27 * 14.5 * 0.95 * s;
  for (const sd of [-1, 1]) P(k.ctx, BA16.skin, 2.6, () => k.ctx.ellipse(x + sd * hr * 0.95, my - 2, hr * 1.05, hr * 0.8, 0, 0, TAU));
}
// Cận: cái bát sành trong lòng bà, hai bàn tay già úp lên miệng bát.
function lapBat(k) {
  const { ctx, W } = k;
  P(ctx, '#1e1916', 0, () => ctx.rect(-400, -400, W + 800, 2100));
  P(ctx, '#2a2420', 3, () => { ctx.moveTo(300, 1400); ctx.quadraticCurveTo(320, 760, 620, 700); ctx.quadraticCurveTo(960, 660, 1300, 700); ctx.quadraticCurveTo(1600, 760, 1620, 1400); ctx.closePath(); }); // vạt quần trên đùi
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 4; for (const [a, b] of [[520, 760], [1400, 760], [960, 700]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(a + 30, b + 200, a - 10, b + 420); ctx.stroke(); }
  P(ctx, BA16.top, 3, () => { ctx.moveTo(200, -400); ctx.lineTo(1720, -400); ctx.lineTo(1700, 560); ctx.quadraticCurveTo(960, 640, 220, 560); ctx.closePath(); }); // vạt áo nâu
  batSanh(k, 960, 790, 3.0, { dk: 0.05 });
  tayCan(k, 170, 690, 800, 596, { w: 62, skin: BA16.skin, sleeve: BA16.top, cuff: 70, old: true, pose: 'flat', taper: 1.3 });
  tayCan(k, 1750, 700, 1112, 610, { w: 62, skin: BA16.skin, sleeve: BA16.top, cuff: 70, old: true, pose: 'flat', taper: 1.3, mirror: true });
}

export const s24 = {
  vx: 960,
  sfx: [['tick', ['b', 1.3], 0.25], ['wind', 'c', 0.28]],
  draw(k) {
    const b = k.cue('b'), q = k.cue('q'), c = k.cue('c');
    if (k.t < b) { // tôi cầm cái bát sành lên hỏi bà
      quay(k, [[0, 760, 640, 1.28], [b, 770, 650, 1.36]], () => { hien(k, { talk: noi(k, 2.0, 3.3) }); ngay(k); });
      return;
    }
    if (k.t < q) { // cận: tay bà dừng lại trên bó rau
      const dung = k.cue('b', 1.35);
      quay(k, [[b, 960, 590, 1.05], [q, 950, 600, 1.14]], () => { canRau(k, Math.min(k.t, dung)); ngay(k, 0.22); });
      return;
    }
    if (k.t < c) { // bà trả lời, mắt không rời rổ rau
      quay(k, [[q, 885, 715, 2.05], [c, 885, 708, 2.2]], () => { hien(k, { baFace: 'blank', baTalk: noi(k, q, c - 0.35) }); ngay(k); });
      quote(k, 'Bát cũ, người ta khắc từ đời nào, bà biết đâu.', q, { size: 56 });
      return;
    }
    const c2 = k.cue('c', 2.6);
    if (k.t < c2) { // tối ấy: bà ngồi ở bậc cửa rất lâu
      quay(k, [[c, 900, 720, 1.6], [c2, 900, 735, 1.8]], () => { baBacCua(k); shade2(k, 0.74, [{ x: 900, y: 700, r: 520, warm: 1 }, { x: 1700, y: 200, r: 500 }], { vig: 0.6 }); });
      return;
    }
    quay(k, [[c2, 960, 600, 1.05], [k.d, 960, 610, 1.14]], () => { lapBat(k); shade2(k, 0.6, [{ x: 960, y: 300, r: 900, warm: 1 }], { vig: 0.6 }); });
  },
};

// ---------- s25: chiếc khăn kẻ ô trong rương ----------
const QUY = { x: 650, y: 905, h: 320 };   // tôi (16) quỳ trước rương, nhìn sang trái
function quyRuong(k, oo = {}) {
  buongBa(k, { time: 'chieu', lamp: false, ruong: { mo: oo.mo ?? 0 } });
  const ob = { view: 'side', flip: true, action: 'kneel' };
  const near = oo.near ?? [592, 752], far = oo.far ?? [560, 758];
  const [arms, a] = voi(TOI_16, QUY.x, QUY.y, QUY.h, ob, near, far);
  quyChan(k, QUY.x, QUY.y, -1, QUY.h / 91.9, TOI_16.pants, TOI_16.skin);
  ch(k, QUY.x, QUY.y, QUY.h, { ...TOI_16, ...ob, face: oo.face ?? 'calm', look: oo.look ?? 0, arms });
  return a;
}
// Cận chiếc khăn trải trên nắp rương (nhìn từ trên): mở dần (mo 0..1), ngón tay tôi lần theo mép cắt (u 0..1, tay 0..1 = thò vào).
function khanTrai(k, mo, u, tay) {
  const x = 940, y = 520, s = 1.75, rot = -0.05, { ctx } = k;
  vanGo(k, '#5a4030');
  ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.55 + 0.45 * mo); ctx.translate(-x, -y); khanKeO(k, x, y, s, { rot }); ctx.restore();
  const g = gocKhuyet(x, y, s, rot);
  if (tay > 0) {
    const a = g[0], b = g[1], c = g[2], v = cl(u), tip = v < 0.5 ? [lerp(a[0], b[0], v * 2), lerp(a[1], b[1], v * 2)] : [lerp(b[0], c[0], v * 2 - 1), lerp(b[1], c[1], v * 2 - 1)];
    const sh = [1760, 1380], ang = Math.atan2(tip[1] - sh[1], tip[0] - sh[0]), w = 58, q = w / 60, co = Math.cos(ang), sn = Math.sin(ang);
    const wr = [tip[0] - (158 * q * co - 32 * q * sn), tip[1] - (158 * q * sn + 32 * q * co)], back = (1 - tay) * 520;
    tayCan(k, sh[0] + back * 0.5, sh[1] + back, wr[0] + back * 0.5, wr[1] + back, { w, skin: TOI_16.skin, sleeve: TOI_16.top, sleeveLen: 0.22, pose: 'point', taper: 1.7 });
  }
  return g;
}
export const s25 = {
  vx: 960,
  sfx: [['creak', ['a', 0.3], 0.35], ['heartbeat', ['b', 2.4], 0.3], ['creak', ['c', 4.4], 0.3], ['click', ['c', 5.3], 0.3]],
  draw(k) {
    const a2 = k.cue('a', 3.1), b = k.cue('b'), b2 = k.cue('b', 2.2), c = k.cue('c'), c2 = k.cue('c', 2.7);
    if (k.t < a2) { // mở nắp rương gỗ của bà
      const mo = tien(k, 0.4, 1.6);
      quay(k, [[0, 520, 650, 1.3], [a2, 500, 640, 1.42]], () => { quyRuong(k, { mo, near: [lerp(596, 520, mo), lerp(742, 760, mo)], far: [lerp(570, 486, mo), lerp(748, 766, mo)] }); buongChieu(k); });
      return;
    }
    if (k.t < b) { // cận chiếc khăn vuông kẻ ô xanh, khuyết một góc
      const mo = tien(k, a2, 1.0, 'out'), tay = tien(k, k.cue('a', 5.4), 0.6, 'out'), u = tien(k, k.cue('a', 5.9), 1.5);
      quay(k, [[a2, 950, 560, 1.06], [b, 960, 560, 1.16]], () => { const g = khanTrai(k, mo, u, tay); shade2(k, 0.32, [{ x: 1500, y: 200, r: 1200 }, { x: 940, y: 520, r: 700 }], { vig: 0.5 }); vienDut(k, g, k.at(k.cue('a', 6.0), 0.6)); });
      return;
    }
    if (k.t < b2) { // tôi lôi chiếc khăn ra, nhìn rất lâu
      quay(k, [[b, 590, 700, 1.75], [b2, 585, 700, 1.9]], () => {
        buongBa(k, { time: 'chieu', lamp: false, ruong: { mo: 1 } });
        const ob = { view: 'side', flip: true, action: 'kneel' }, kx = 548, ky = 828;
        const [arms] = voi(TOI_16, QUY.x, QUY.y, QUY.h, ob, [kx - 30, ky - 44], [kx + 34, ky - 48]);
        quyChan(k, QUY.x, QUY.y, -1, QUY.h / 91.9, TOI_16.pants, TOI_16.skin);
        ch(k, QUY.x, QUY.y, QUY.h, { ...TOI_16, ...ob, face: 'sad', arms });
        khanKeO(k, kx, ky, 0.36, { rot: 0.04 });
        buongChieu(k);
      });
      return;
    }
    if (k.t < c) { // cùng kẻ ô xanh, cùng cỡ: khăn (trái) — miếng vá trên vai áo thằng bé năm ấy (phải, hồi ức)
      const fa = tien(k, b2, 0.6), dash = k.at(k.cue('b', 4.6), 0.6);
      cat(k, 0, 960, () => soiTai(k, 735, 960, 540, 1.0, () => {
        vanGo(k, '#2e2218'); khanKeO(k, 960, 540, 1.25, { rot: -0.05 });
        shade2(k, 0.32, [{ x: 960, y: 500, r: 800 }], { vig: 0.3 });
        vienDut(k, gocKhuyet(960, 540, 1.25, -0.05), dash);
      }));
      cat(k, 960, lerp(960, 1430, fa), () => {
        const bh = 760, bs = bh / 83.8, px = 1185, py = 560; // thằng bé áo nâu (1995), cận vai
        soiTai(k, 1185, 1185, 540, 1.0, () => {
          ngo(k, { time: 'chieu' });
          beAoNau(k, px - 13 * 0.12 * bs, py + (40 - 7.5) * bs, bh, { view: 'side', face: 'calm', arms: 'hold', vw: 0 });
          shade2(k, 0.35, [{ x: 1185, y: 400, r: 900 }], { vig: 0.3 });
        });
        cold(k, 0.85);
        const pw = 13 * 0.78 * bs, ph = 13 * 0.56 * bs;
        vienDut(k, [[px - pw / 2, py - ph / 2], [px + pw / 2, py - ph / 2], [px + pw / 2, py + ph / 2], [px - pw / 2, py + ph / 2]], dash);
      });
      if (fa < 1) P(k.ctx, '#0a0806', 0, () => k.ctx.rect(lerp(960, 1430, fa), -100, 1000, 1300));
      P(k.ctx, '#0a0806', 0, () => k.ctx.rect(955, -100, 10, 1300));
      return;
    }
    if (k.t < c2) { // "vải kẻ ô thì thiếu gì": tôi gấp chiếc khăn lại
      const g = tien(k, c, 1.6);
      quay(k, [[c, 590, 710, 1.9], [c2, 595, 712, 2.0]], () => {
        buongBa(k, { time: 'chieu', lamp: false, ruong: { mo: 1 } });
        const ob = { view: 'side', flip: true, action: 'kneel' }, kx = 556, ky = 846 + 12 * g;
        const [arms] = voi(TOI_16, QUY.x, QUY.y, QUY.h, ob, [kx - 28 + 20 * g, ky - 10], [kx + 30 - 20 * g, ky - 8]);
        quyChan(k, QUY.x, QUY.y, -1, QUY.h / 91.9, TOI_16.pants, TOI_16.skin);
        ch(k, QUY.x, QUY.y, QUY.h, { ...TOI_16, ...ob, face: 'blank', arms });
        if (g < 0.5) khanKeO(k, kx, ky + 6, 0.32, { rot: 0.04 }); else khanGap(k, kx, ky + 6, 0.5, 0.05);
        buongChieu(k);
      });
      return;
    }
    // cận: hai tay đặt chiếc khăn gấp vào chỗ cũ trong rương, rồi đóng nắp
    const rut = tien(k, k.cue('c', 4.0), 0.9), lid = tien(k, k.cue('c', 4.4), 1.1, 'in');
    quay(k, [[c2, 960, 520, 1.0], [k.d, 960, 540, 1.06]], () => {
      ruongTren(k, lid, () => khanGap(k, 1190, 640 - 30 * (1 - tien(k, c2, 1.0)), 1.7, 0.03));
      const dy = 700 * rut, sk = TOI_16.skin, sl = TOI_16.top;
      tayCan(k, 940, 1420 + dy, 1100, 800 + dy, { w: 62, skin: sk, sleeve: sl, sleeveLen: 0.3, pose: 'flat', taper: 1.8, mirror: true });
      tayCan(k, 1460, 1420 + dy, 1290, 800 + dy, { w: 62, skin: sk, sleeve: sl, sleeveLen: 0.3, pose: 'flat', taper: 1.8 });
      shade2(k, 0.4 + 0.2 * lid, [{ x: 1400, y: 100, r: 1100 }], { vig: 0.55 });
    });
  },
};

// ---------- s26: bà ốm nặng; bếp nguội; bà trao cái bát cho tôi ----------
// Cận hai bàn tay: tay già (trái, dưới) trao cái bát sành, tay trẻ (phải, trên) đỡ lấy. u 0..1 = bát dịch sang tay trẻ.
function traoBat(k, u) {
  const { ctx, W } = k;
  P(ctx, '#3a2c24', 0, () => ctx.rect(-400, -400, W + 800, 2100));
  P(ctx, '#6a4a4a', 3, () => { ctx.moveTo(-400, 760); ctx.quadraticCurveTo(700, 690, 2300, 740); ctx.lineTo(2300, 1700); ctx.lineTo(-400, 1700); ctx.closePath(); }); // mép chăn bà
  ctx.strokeStyle = 'rgba(30,14,10,0.4)'; ctx.lineWidth = 4; for (const x of [600, 1000, 1400]) { ctx.beginPath(); ctx.moveTo(x, 740); ctx.quadraticCurveTo(x + 30, 860, x - 10, 1000); ctx.stroke(); }
  const bx = lerp(900, 1000, u), by = lerp(700, 650, u);
  tayCan(k, 200, 1100, bx - 150, by + 10, { w: 70, skin: BA_70.skin, sleeve: BA_70.top, cuff: 70, old: true, pose: 'grip', taper: 1.4 });
  batSanh(k, bx, by, 1.9);
  const yu = tien(k, k.cue('c', 0.1), 0.7);
  tayCan(k, 1760, lerp(520, 560, yu), lerp(1480, bx + 196, yu), lerp(560, by - 52, yu), { w: 70, skin: TOI_18.skin, sleeve: TOI_18.top, sleeveLen: 0.22, pose: 'grip', taper: 1.4, mirror: true });
}
export const s26 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['tick', ['b', 0.4], 0.25], ['click', ['c', 0.6], 0.3]],
  draw(k) {
    const b = k.cue('b'), c = k.cue('c');
    if (k.t < b) { // hai năm sau: bà ốm nặng
      quay(k, [[0, 1010, 690, 1.42], [b, 990, 700, 1.55]], () => {
        buongBa(k, { time: 'chieu', lamp: false });
        thuoc(k, BUONG.lamp.x, 720);
        baNam(k, { face: 'sleep' });
        buongChieu(k);
      });
      tag(k, 'HAI NĂM SAU', 'a');
      return;
    }
    if (k.t < c) { // rằm tháng Bảy: bếp nguội, nồi cháo không đỏ lửa
      quay(k, [[b, 1000, 560, 1.18], [c, 980, 580, 1.28]], () => { bepNguoi(k); shade2(k, 0.42, [{ x: 1500, y: 200, r: 1200 }, { x: 900, y: 500, r: 700 }], { vig: 0.55 }); });
      return;
    }
    // bà trao cái bát sành cho tôi
    quay(k, [[c, 960, 580, 1.0], [k.d, 980, 570, 1.08]], () => { traoBat(k, tien(k, k.cue('c', 0.6), 1.2)); shade2(k, 0.45, [{ x: 960, y: 520, r: 900, warm: 1 }], { vig: 0.55 }); });
  },
};
// Cốc nước + lọ thuốc trên bàn nhỏ đầu giường (thay đèn dầu ban ngày). (x, y) = mặt bàn.
function thuoc(k, x, y) {
  const { ctx } = k;
  P(ctx, 'rgba(220,232,236,0.75)', 2.5, () => { ctx.moveTo(x - 46, y - 70); ctx.lineTo(x - 42, y); ctx.lineTo(x - 10, y); ctx.lineTo(x - 6, y - 70); ctx.closePath(); });
  P(ctx, 'rgba(170,200,220,0.5)', 0, () => ctx.rect(x - 43, y - 40, 34, 38));
  P(ctx, '#8a5a2a', 2.5, () => ctx.roundRect(x + 14, y - 56, 34, 56, 5)); P(ctx, '#e8e0d0', 2, () => ctx.rect(x + 18, y - 40, 26, 20)); P(ctx, '#3a3a3a', 2, () => ctx.rect(x + 18, y - 68, 26, 12));
}

// ---------- s27: chương 5 — bà nằm dặn từng chữ; tôi nấu cháo ----------
const QB = { x: 742, y: 905, h: 340 };   // tôi (18) quỳ cạnh đầu giường, nhìn sang phải
const nghe = (k, oo = {}) => (quyChan(k, QB.x, QB.y, 1, QB.h / 91.9, TOI_18.pants, TOI_18.skin), ch(k, QB.x, QB.y, QB.h, { ...TOI_18, view: 'side', action: 'kneel', face: oo.face ?? 'calm', tilt: oo.tilt ?? 0, look: oo.look ?? 0, arms: oo.arms ?? { r: [[4, 12], [8, 22]], l: [[4, 12], [8, 22]] }, talk: oo.talk ?? 0 }));
// Tôi (18) đứng khuấy nồi cháo trên bếp than (nhaTrong). u = nhịp khuấy.
function nauChao(k, u) {
  nhaTrong(k, { time: 'chieu' });
  const x = 660, y = 900, h = 340, ob = { view: 'side', flip: true };
  const tip = [NHA.bep + 20 + Math.sin(u * 5) * 26, 700 + Math.cos(u * 5) * 5];
  const [arms, a] = voi(TOI_18, x, y, h, ob, [578 + Math.sin(u * 5) * 10, 730], [x - 60, y - 140]);
  ch(k, x, y, h, { ...TOI_18, ...ob, face: 'calm', look: 0.4, arms });
  const { ctx } = k; ctx.strokeStyle = LINE; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0] + 10, a[1] + 6); ctx.lineTo(tip[0], tip[1] + 10); ctx.stroke(); ctx.strokeStyle = '#c8a070'; ctx.lineWidth = 7; ctx.stroke(); // đôi đũa cả
  batSanh(k, NHA.ban - 40, 742, 0.6);
}
// Cận: muôi múc cháo đổ vào cái bát sành trên bàn. u 0..1.
function mucChao(k, u) {
  const { ctx, W } = k;
  P(ctx, '#c8b894', 0, () => ctx.rect(-400, -400, W + 800, 1100));
  P(ctx, '#6a4628', 3, () => ctx.rect(-400, 700, W + 800, 30)); P(ctx, '#7a5232', 0, () => ctx.rect(-400, 730, W + 800, 1000));
  ctx.strokeStyle = 'rgba(40,24,10,0.3)'; ctx.lineWidth = 3; for (const y of [780, 840, 910]) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(W + 400, y + 6); ctx.stroke(); }
  const mx = 1010, my = 360;
  batSanh(k, 900, 830, 2.6, { chao: 0.15 + 0.85 * cl(u * 1.6 - 0.25), hot: cl(u * 2) });
  if (u > 0.2 && u < 0.75) { const a = cl((u - 0.2) * 6) * cl((0.75 - u) * 6); P(ctx, `rgba(246,242,232,${0.95 * a})`, 0, () => { ctx.moveTo(mx - 50, my + 30); ctx.quadraticCurveTo(mx - 90, my + 200, mx - 110, my + 330); ctx.lineTo(mx - 70, my + 330); ctx.quadraticCurveTo(mx - 60, my + 200, mx - 22, my + 34); ctx.closePath(); }); }
  muoi(k, mx, my, 1.7, -0.75, 0.9 * cl(u * 3), cl(1 - (u - 0.2) * 2));
  tayCan(k, 1900, -260, 1500, -10, { w: 60, skin: TOI_18.skin, sleeve: TOI_18.top, sleeveLen: 0.2, pose: 'grip', taper: 1.3 });
}
export const s27 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['heartbeat', 'q', 0.25], ['drip', ['b', 2.6], 0.3]],
  draw(k) {
    const a2 = k.cue('a', 4.9), q = k.cue('q'), b = k.cue('b'), b2 = k.cue('b', 2.2);
    if (k.t < a2) { // năm 2005, bà nằm liệt giường
      quay(k, [[0, 1000, 690, 1.35], [a2, 960, 700, 1.55]], () => { buongBa(k, { time: 'chieu', lamp: false }); thuoc(k, BUONG.lamp.x, 720); baNam(k, { face: 'sad' }); buongChieu(k); });
      if (k.t < 3.2) chapter(k, 5, 'Rằm Tháng Bảy Năm Ấy');
      tag(k, 'RẰM THÁNG BẢY · 2005', k.cue('a', 2.4));
      return;
    }
    if (k.t < q) { // rằm, bà gọi tôi lại
      quay(k, [[a2, 860, 690, 1.65], [q, 860, 690, 1.8]], () => { buongBa(k, { time: 'chieu', lamp: false }); thuoc(k, BUONG.lamp.x, 720); baNam(k, { face: 'sad', talk: noi(k, a2 + 0.3, a2 + 1.4, 0.35) }); nghe(k, { face: 'sad' }); buongChieu(k); });
      tag(k, 'RẰM THÁNG BẢY · 2005', -1);
      return;
    }
    if (k.t < b) { // bà dặn từng chữ
      const q1 = q + 1.96, q2 = q + 3.38;
      const [hx, hy] = dauNam(BA_70, 1200, 600, 330);
      quay(k, [[q, hx - 10, hy + 60, 1.75], [b, hx - 10, hy + 45, 2.05]], () => { matNam(k, BA_70, { x: 1200, y: 600, h: 330, face: 'sad', talk: noi(k, q, q1 - 0.1) || noi(k, q1 + 0.1, q2 - 0.1) || noi(k, q2 + 0.05, b - 0.2), bg: '#3a2a1e' }); shade2(k, 0.32, [{ x: hx + 200, y: hy - 300, r: 900 }, { x: hx, y: hy, r: 500 }], { vig: 0.5 }); });
      quote(k, 'Nấu cháo hoa, đừng cho muối.', q, { size: 58, until: q1 });
      quote(k, 'Đựng vào bát sành.', q1, { size: 58, until: q2 });
      quote(k, 'Đặt lên ghế đẩu trước khi người ta giựt.', q2, { size: 58, color: AMBER });
      return;
    }
    if (k.t < b2) { // tôi mười tám tuổi, nấu cháo đúng từng chữ
      quay(k, [[b, 560, 660, 1.42], [b2, 550, 660, 1.5]], () => { nauChao(k, k.t); shade2(k, 0.28, [{ x: 1500, y: 500, r: 1100 }, { x: NHA.bep, y: 640, r: 360, warm: 1, flicker: 1 }], { vig: 0.5 }); });
      return;
    }
    quay(k, [[b2, 960, 560, 1.0], [k.d, 960, 570, 1.06]], () => { mucChao(k, tien(k, b2, k.d - b2 - 0.2, 'linear')); shade2(k, 0.3, [{ x: 1300, y: 200, r: 1200 }], { vig: 0.5 }); });
  },
};

// ---------- ngõ chạng vạng rằm tháng Bảy 2005 (s28–s30) ----------
const G = { ghe: 1500, y: 905, be: 1405, toi: 1262 };    // ghế đẩu · chỗ thằng bé ngồi xổm · chỗ tôi đứng
const ONG_X = { kind: 'old', skin: '#b08060', hair: 'short', hairColor: '#c8c2b8', top: '#5a6a72', topStyle: 'shirt', pants: '#3a3a34', shoes: '#2a2420' };
// Ngõ đông: ba mâm cúng (hai nhà hàng xóm + nhà tôi ở NGO.mam), người lớn đứng xem, ghế đẩu đầu ngõ. oo.giat, oo.huong, oo.ghe (tuỳ chọn gheDau | false).
function ngo05(k, oo = {}) {
  ngo(k, { time: 'chang', nam: 2005, den: false });
  const hg = oo.huong ?? 0.6, gi = oo.giat ?? 0;
  ch(k, 150, 893, 320, { ...ONG_X, face: 'calm', arms: 'back', vw: 0 });
  mamCung(k, 250, 900, 0.8, { huong: hg, giat: gi * 0.8 });
  ch(k, 400, 893, 330, { ...HANG_XOM, face: 'calm', arms: 'chest', vw: 0 });
  mamCung(k, 520, 900, 0.8, { huong: hg, giat: gi * 0.6 });
  if (oo.bo !== false) ch(k, 830, 893, 340, { ...BO, view: 'side', face: 'calm', arms: 'down', vw: 0 });
  if (oo.sau) oo.sau();           // người đứng sau mâm nhà tôi
  mamCung(k, NGO.mam, 900, 1, { huong: hg, giat: gi });
  if (oo.ghe !== false) gheDau(k, G.ghe, G.y, 1, oo.ghe ?? {});
}
// Thằng bé chạy (búp bê đi nhanh, nhìn nghiêng). x đổi theo thời gian.
const chay = (k, Pr, x, y, h, flip, oo = {}) => ch(k, x, y, h, { ...Pr, view: 'side', action: 'walk', flip, face: oo.face ?? 'happy', arms: oo.arms ?? { r: [[6, 6], [12, 2]], l: [[-6, 10], [-10, 18]] }, vw: oo.vw ?? 1, lean: flip ? -8 : 8, dist: x / 9 });
// Bàn chân trần ló ra dưới người ngồi xổm/quỳ (nhìn nghiêng): (x, y) mặt đất, dir hướng mặt, w bề chân.
function chanTran(k, x, y, dir, w, sk) {
  for (const [dx, d2] of [[-0.4, 0.1], [0.5, 0]]) P(k.ctx, d2 ? dk(sk, 0.15) : sk, 2.4, () => k.ctx.ellipse(x + dir * w * dx, y - w * 0.18, w * 0.62, w * 0.25, 0, 0, TAU));
}
// Cẳng chân quỳ gập ra sau (nhìn nghiêng): đầu gối ở (x, y), dir hướng mặt.
function quyChan(k, x, y, dir, s, c, foot) {
  const { ctx } = k, L = 20 * s, w = 7 * s;
  P(ctx, dk(c, 0.1), 2.6, () => ctx.roundRect(dir > 0 ? x - L : x - w * 0.6, y - w, L + w * 0.6, w, w * 0.45));
  P(ctx, foot, 2.4, () => ctx.ellipse(x - dir * (L + w * 0.1), y - w * 0.55, w * 0.3, w * 0.5, 0, 0, TAU));
}
// Thằng bé áo nâu ngồi xổm bên ghế đẩu, hai tay bưng cái bát sành (nhìn nghiêng quay phải hoặc nhìn thẳng).
function beNgoi(k, x, oo = {}) {
  const h = 250, s = h / 83.8, y = G.y, front = oo.front;
  if (!front) chanTran(k, x + 10, y, 1, 13 * s * 0.5, '#a87a54'); else for (const sd of [-1, 1]) P(k.ctx, '#a87a54', 2.4, () => k.ctx.ellipse(x + sd * 22, y - 4, 16, 7, 0, 0, TAU));
  const arms = front ? { r: [[5, 9], [-3, 14]], l: [[5, 9], [-3, 14]] } : { r: [[5, 9], [11, 13]], l: [[5, 9], [11, 13]] };
  beAoNau(k, x, y, h, { view: front ? 'front' : 'side', action: 'sit', face: oo.face ?? 'blank', arms, look: oo.look ?? 0 });
  const bx = front ? x : x + 12 * s * 1.05, by = y - 6 * s;
  if (oo.bat !== false) {
    batSanh(k, bx, by + 4, 0.5, { chao: oo.chao ?? 0.3, dk: 0.08 });
    const hr = 0.27 * 13 * 0.95 * s;
    if (front) for (const sd of [-1, 1]) P(k.ctx, '#a87a54', 2.4, () => k.ctx.ellipse(bx + sd * 30, by - 12, hr, hr * 0.95, 0, 0, TAU));
    else P(k.ctx, '#a87a54', 2.4, () => k.ctx.ellipse(bx + 24, by - 14, hr, hr * 0.95, 0, 0, TAU));
  }
}
// Tôi (18) đứng nhìn (nhìn nghiêng), oo.flip quay trái.
const toiDung = (k, x, oo = {}) => ch(k, x, G.y, 340, { ...TOI_18, view: 'side', flip: oo.flip ?? false, face: oo.face ?? 'calm', look: oo.look ?? 0, lean: oo.lean ?? 0, arms: oo.arms ?? 'down', tilt: oo.tilt ?? 0 });

export const s28 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['whoosh', ['b', 0.5], 0.35], ['heartbeat', ['c', 1.0], 0.35]],
  draw(k) {
    const a2 = k.cue('a', 2.5), b = k.cue('b'), b2 = k.cue('b', 1.66), c = k.cue('c');
    if (k.t < a2) { // tôi bưng bát cháo ra đầu ngõ
      const u = tien(k, 0, a2 + 0.3, 'linear'), x = lerp(1040, 1380, u), ot = { view: 'side', action: 'walk' };
      soi(k, x + 30, 655, 1.32, () => {
        ngo05(k, { ghe: {} });
        ch(k, x, G.y, 340, { ...TOI_18, ...ot, face: 'calm', look: 0.3, arms: { r: [[6, 10], [13, 15]], l: [[6, 10], [13, 15]] }, dist: x / 9 });
        const hd = tayNg(TOI_18, x, G.y, 340, [13, 15], ot);
        batSanh(k, hd[0] + 8, hd[1] + 6, 0.5, { chao: 1, hot: 1 });
        chang(k, 0.46);
      });
      return;
    }
    if (k.t < b) { // ngõ bây giờ đông hơn, nhà nào cũng bày mâm
      quay(k, [[a2, 640, 610, 1.08], [b, 1300, 620, 1.08]], () => {
        ngo05(k, { ghe: { bat: { chao: 1, hot: 1 } } });
        toiDung(k, 1385, { flip: true });
        for (const [Pr, x, f] of [[KID_A, 690, false], [KID_B, 1120, true], [KID_C, 760, false]]) ch(k, x, G.y + 4, 250, { ...Pr, view: 'side', flip: f, face: 'happy', arms: 'down', vw: 0 });
        chang(k, 0.48);
      });
      return;
    }
    if (k.t < b2) { // hương tàn, lũ trẻ ùa vào giật
      const u = tien(k, b, b2 - b, 'linear'), gi = tien(k, k.cue('b', 0.7), 1.0);
      soi(k, 985, 650, 1.32, () => {
        ngo05(k, { huong: 1, giat: gi, ghe: { bat: { chao: 1, hot: 1 } }, sau: () => { chay(k, KID_B, lerp(1250, 1050, u), 885, 250, true); chay(k, KID_D, lerp(1280, 1110, u), 885, 245, true); } });
        chay(k, KID_A, lerp(640, 905, u), 915, 255, false); chay(k, KID_C, lerp(560, 840, u), 918, 240, false);
        chang(k, 0.5);
      });
      return;
    }
    if (k.t < c) { // trời chạng vạng, đèn đường chưa bật
      quay(k, [[b2, 1240, 600, 1.06], [c, 1470, 470, 1.18]], () => {
        ngo05(k, { huong: 1, giat: 1, ghe: { bat: { chao: 1, hot: 0.6 } }, sau: () => { ch(k, 1040, 885, 250, { ...KID_B, view: 'side', flip: true, face: 'happy', arms: 'raise', vw: 0 }); ch(k, 1110, 885, 245, { ...KID_D, view: 'side', flip: true, face: 'happy', arms: 'point', vw: 0 }); } });
        for (const [Pr, x, f, ar] of [[KID_A, 900, false, 'point'], [KID_C, 840, false, 'raise'], [KID_E, 1180, true, 'point']]) ch(k, x, 915, 250, { ...Pr, view: 'side', flip: f, face: 'happy', arms: ar, vw: 0 });
        toiDung(k, 1390, { flip: true });
        chang(k, 0.55);
      });
      return;
    }
    // giữa đám trẻ: thấp thoáng một vạt áo nâu (chỉ thấy một phần, sau lưng đứa khác)
    quay(k, [[c, 1080, 650, 1.45], [k.d, 1200, 655, 2.1]], () => {
      ngo05(k, { huong: 1, giat: 1, ghe: { bat: { chao: 1, hot: 0.5 } }, sau: () => {
        ch(k, 1030, 885, 250, { ...KID_B, view: 'side', flip: true, face: 'happy', arms: 'raise', vw: 0 });
      } });
      beAoNau(k, 1262, 906, 250, { view: 'side', face: 'blank', arms: 'down', vw: 0 });
      ch(k, 1200, 912, 252, { ...KID_D, view: 'side', flip: true, face: 'happy', arms: 'point', vw: 0 });
      for (const [Pr, x, f, ar] of [[KID_A, 920, false, 'point'], [KID_C, 850, false, 'raise']]) ch(k, x, 915, 250, { ...Pr, view: 'side', flip: f, face: 'happy', arms: ar, vw: 0 });
      chang(k, 0.56);
    });
  },
};

// ---------- s29: thằng bé áo nâu, y như năm 1995 (khoảnh khắc "không thể" duy nhất) ----------
// Hồi ức 1995 (ô trái, phủ lạnh): tôi tám tuổi đứng nhìn thằng bé ngồi xổm bưng bát cháo trắng cạnh mâm cúng.
function hoiUc95(k) {
  ngo(k, { time: 'chieu' });
  mamCung(k, 900, 900, 1, { huong: 1, giat: 1, chao: 0 });
  ch(k, 1000, G.y, 250, { ...TOI_8, view: 'side', face: 'shock', arms: 'down' });
  const x = 1145, h = 250, s = h / 83.8;
  chanTran(k, x + 10, G.y, 1, 13 * s * 0.5, '#a87a54');
  beAoNau(k, x, G.y, h, { view: 'side', action: 'sit', face: 'blank', arms: { r: [[5, 9], [11, 13]], l: [[5, 9], [11, 13]] } });
  batTrang(k, x + 12 * s * 1.05, G.y - 6 * s + 4, 0.5, { chao: 0.3 });
}
export const s29 = {
  vx: 960,
  transition: 'cut',
  sfx: [['heartbeat', 'a', 0.3], ['wind', 'b', 0.25], ['stinger', ['c', 2.3], 0.35]],
  draw(k) {
    const a2 = k.cue('a', 1.7), b = k.cue('b'), b2 = k.cue('b', 1.2), b3 = k.cue('b', 3.9), c = k.cue('c'), c2 = k.cue('c', 2.3);
    const s = 250 / 83.8, vaX = G.be + 13 * 0.12 * s, vaY = G.y + (12.8 - 40 + 7.5) * s;
    if (k.t < b) { // một thằng bé gầy, chân đất, vai áo vá miếng vải kẻ ô xanh
      quay(k, [[0, 1450, 720, 1.6], [a2, 1440, 715, 1.75], [b, vaX - 10, vaY - 10, 2.9]], () => {
        ngo05(k, { huong: 1, giat: 1, ghe: {} });
        beNgoi(k, G.be, { face: 'blank' });
        chang(k, 0.56);
      });
      return;
    }
    if (k.t < b2) { // mười năm đã qua: tôi đứng nhìn xuống
      quay(k, [[b, 1340, 640, 1.3], [b2, 1340, 645, 1.36]], () => {
        ngo05(k, { huong: 1, giat: 1, ghe: {} });
        toiDung(k, G.toi, { face: 'shock' });
        beNgoi(k, G.be, { face: 'blank' });
        chang(k, 0.56);
      });
      return;
    }
    if (k.t < b3) { // tôi tám tuổi → thanh niên; còn nó vẫn bằng ấy tuổi (hồi ức 1995 bên trái, hiện tại bên phải)
      const sl = tien(k, b2, 0.7);
      P(k.ctx, '#0a0806', 0, () => k.ctx.rect(-100, -100, 1060, 1300));
      cat(k, lerp(960, 490, sl), 960, () => { soiTai(k, 735, 1075, 690, 1.25, () => { hoiUc95(k); shade2(k, 0.3, [{ x: 1000, y: 300, r: 1400 }], { vig: 0.3 }); }); cold(k, 0.85); });
      cat(k, 960, 1920, () => soiTai(k, 1185, 1335, 690, 1.25, () => {
        ngo05(k, { huong: 1, giat: 1, ghe: {} });
        toiDung(k, G.toi, { face: 'shock' });
        beNgoi(k, G.be, { face: 'blank' });
        chang(k, 0.56);
      }));
      P(k.ctx, '#0a0806', 0, () => k.ctx.rect(955, -100, 10, 1300));
      k.ctx.globalAlpha = sl;
      k.text('1995', 735, 150, { size: 46, font: 'title', color: '#c8d8f0', outline: '#000', outlineWidth: 8 });
      k.text('2005', 1185, 150, { size: 46, font: 'title', color: AMBER, outline: '#000', outlineWidth: 8 });
      k.ctx.globalAlpha = 1;
      return;
    }
    if (k.t < c) { // còn nó, vẫn đúng bằng ấy tuổi
      quay(k, [[b3, 1330, 690, 1.5], [c, 1395, 760, 2.1]], () => {
        ngo05(k, { huong: 1, giat: 1, ghe: {} });
        toiDung(k, G.toi, { face: 'shock' });
        beNgoi(k, G.be, { face: 'blank' });
        chang(k, 0.57);
      });
      return;
    }
    if (k.t < c2) { // nó ngồi xổm bên cái ghế đẩu, hai tay bưng bát cháo
      quay(k, [[c, 1440, 770, 2.05], [c2, 1430, 780, 2.25]], () => {
        ngo05(k, { huong: 1, giat: 1, ghe: {} });
        beNgoi(k, G.be, { front: true, face: 'blank' });
        chang(k, 0.58, [{ x: 1300, y: 700, r: 380, warm: 0.5 }]);
      });
      return;
    }
    // nó ngẩng lên nhìn tôi. Không sợ. Không cười.
    quay(k, [[c2, G.be, 790, 2.9], [k.d, G.be, 785, 3.15]], () => {
      ngo05(k, { huong: 1, giat: 1, ghe: {} });
      beNgoi(k, G.be, { front: true, face: 'calm' });
      chang(k, 0.58, [{ x: 1300, y: 700, r: 380, warm: 0.5 }]);
    });
  },
};

// ---------- s30: có đứa xô vào lưng; quay về thì không còn ai; mặt ghế còn ấm ----------
export const s30 = {
  vx: 960,
  transition: 'cut',
  sfx: [['whoosh', ['a', 0.8], 0.35], ['stinger', ['b', 0.35], 0.3], ['wind', 'c', 0.25]],
  draw(k) {
    const xo = k.cue('a', 0.88), a2 = k.cue('a', 2.24), b = k.cue('b'), b2 = k.cue('b', 2.4), c = k.cue('c');
    if (k.t < a2) { // có đứa xô mạnh vào lưng tôi
      const u = tien(k, xo, 0.6, 'out'), lean = 13 * Math.sin(Math.PI * cl((k.t - xo) / 0.55)), kx = k.t < xo + 0.12 ? lerp(930, 1195, tien(k, 0.3, xo - 0.3, 'in')) : lerp(1195, 900, tien(k, xo + 0.12, 1.2, 'linear'));
      soi(k, 1300, 650, 1.32, () => {
        ngo05(k, { huong: 1, giat: 1, ghe: {} });
        beNgoi(k, G.be, { face: 'blank', look: -1 });
        toiDung(k, G.toi + 22 * u, { face: k.t > xo ? 'shock' : 'calm', lean });
        chay(k, KID_A, kx, 915, 255, k.t >= xo + 0.12, { face: 'happy' });
        chang(k, 0.6);
      });
      return;
    }
    if (k.t < b) { // tôi quay lại, chỉ một giây
      const u = tien(k, a2, 2, 'linear');
      soi(k, 1110, 650, 1.32, () => {
        ngo05(k, { huong: 1, giat: 1, ghe: false });
        toiDung(k, G.toi + 22, { flip: true, face: 'calm' });
        chay(k, KID_A, lerp(880, 700, u), 915, 255, true); chay(k, KID_C, lerp(960, 760, u), 918, 240, true);
        chang(k, 0.6);
      });
      return;
    }
    if (k.t < b2) { // quay về: bên ghế đẩu không có ai
      quay(k, [[b, 1380, 660, 1.3], [b2, 1420, 680, 1.45]], () => {
        ngo05(k, { huong: 1, giat: 1, ghe: { bat: { sach: true, thia: true } } });
        toiDung(k, G.toi + 22, { face: 'shock' });
        chang(k, 0.62);
      });
      return;
    }
    if (k.t < c) { // bát cháo sạch trơn, thìa đặt ngang miệng bát
      quay(k, [[b2, 1010, 640, 1.3], [c, 1040, 650, 1.4]], () => { matGhe(k); batSanh(k, 1110, 730, 2.4, { sach: true, thia: true }); shade2(k, 0.55, [{ x: 1100, y: 300, r: 900 }, { x: 400, y: 200, r: 700, warm: 0.6 }], { vig: 0.55 }); });
      return;
    }
    // tôi đặt tay lên mặt ghế: mặt gỗ vẫn còn ấm
    const v = tien(k, c, 0.8, 'out');
    quay(k, [[c, 1000, 650, 1.35], [k.d, 960, 655, 1.45]], () => {
      matGhe(k); batSanh(k, 1110, 730, 2.4, { sach: true, thia: true });
      const wx = lerp(520, 700, v), wy = lerp(760, 690, v);
      k.ctx.save(); k.ctx.filter = 'blur(9px)'; k.ctx.fillStyle = `rgba(40,20,8,${0.35 * v})`; k.ctx.beginPath(); k.ctx.ellipse(wx + 110, wy + 30, 120, 30, -0.1, 0, TAU); k.ctx.fill(); k.ctx.restore();
      tayCan(k, wx - 560, wy + 150, wx, wy, { w: 74, skin: TOI_18.skin, sleeve: TOI_18.top, sleeveLen: 0.2, pose: 'flat', taper: 1.4 });
      shade2(k, 0.55, [{ x: 1100, y: 300, r: 900 }, { x: 400, y: 200, r: 700, warm: 0.6 }], { vig: 0.55 });
      hoiAm(k, 820, 650, 300, tien(k, k.cue('c', 1.2), 1.5));
    });
  },
};

// ---------- s31: tôi chạy vào buồng; "Nó ăn chưa?"; bà khóc ----------
// Cận bàn tay già vỗ nhẹ xuống chiếu cạnh mình (gọi tôi ngồi xuống). pat 0..1 độ nhấc tay.
function voChieu(k, pat) {
  const { ctx, W } = k;
  P(ctx, '#8a7a58', 0, () => ctx.rect(-400, -400, W + 800, 2100));
  for (let y = -400, i = 0; y < 1700; y += 18, i++) { ctx.fillStyle = i % 2 ? 'rgba(40,28,14,0.12)' : 'rgba(255,236,200,0.05)'; ctx.fillRect(-400, y, W + 800, 18); }
  P(ctx, '#6a4a4a', 3.5, () => { ctx.moveTo(1500, -400); ctx.quadraticCurveTo(1380, 300, 1460, 1500); ctx.lineTo(2400, 1500); ctx.lineTo(2400, -400); ctx.closePath(); }); // mép chăn bà
  ctx.strokeStyle = 'rgba(30,14,10,0.4)'; ctx.lineWidth = 4; for (const y of [200, 520, 840]) { ctx.beginPath(); ctx.moveTo(1440, y); ctx.quadraticCurveTo(1600, y + 40, 1800, y - 10); ctx.stroke(); }
  ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = `rgba(15,10,12,${0.32 * (1 - 0.6 * pat)})`; ctx.beginPath(); ctx.ellipse(860 - 8 * pat, 600 + 14 * pat, 110, 34, -0.2, 0, TAU); ctx.fill(); ctx.restore();
  tayCan(k, 1520, 260 - 20 * pat, 1010, 540 - 26 * pat, { w: 66, skin: BA_70.skin, sleeve: BA_70.top, cuff: 66, old: true, pose: 'flat', taper: 1.5 });
}
export const s31 = {
  vx: 960,
  sfx: [['creak', 'a', 0.3], ['heartbeat', 'q', 0.3], ['drip', ['c', 1.4], 0.25], ['drip', ['c', 2.6], 0.25]],
  draw(k) {
    const a2 = k.cue('a', 1.52), b = k.cue('b'), q2 = k.cue('q2'), c = k.cue('c'), c2 = k.cue('c', 3.4), c3 = k.cue('c', 4.9);
    if (k.t < a2) { // tôi chạy vào buồng
      const u = tien(k, 0, a2 + 0.2, 'linear'), x = lerp(360, 700, u), ot = { view: 'side', action: 'walk' };
      soi(k, lerp(600, 800, u), 680, 1.3, () => {
        buongBa(k, { time: 'dem' });
        baNam(k, { face: 'sleep' });
        ch(k, x, G.y, 340, { ...TOI_18, ...ot, face: 'fear', lean: 8, arms: { r: [[6, 6], [12, 2]], l: [[-6, 10], [-10, 18]] }, dist: x / 8 });
        buongDem(k);
      });
      return;
    }
    if (k.t < b) { // bà mở mắt, hỏi ngay: Nó ăn chưa?
      const [hx, hy] = dauNam(BA_70, 1200, 600, 330);
      quay(k, [[a2, hx - 10, hy + 60, 1.8], [b, hx - 10, hy + 50, 2.0]], () => {
        matNam(k, BA_70, { x: 1200, y: 600, h: 330, face: k.t < k.cue('a', 2.0) ? 'sleep' : 'sad', talk: noi(k, k.cue('q'), b - 0.1), bg: '#1e1610' });
        shade2(k, 0.62, [{ x: hx - 220, y: hy - 120, r: 600, warm: 1, flicker: 1 }], { vig: 0.6 });
      });
      quote(k, 'Nó ăn chưa?', 'q', { size: 64, color: PAPER });
      return;
    }
    if (k.t < c) { // tôi gật đầu; "Nó có nói gì không?"; tôi lắc đầu
      const gat = k.t < k.cue('b', 0.9) ? 10 * Math.max(0, Math.sin((k.t - b) * 10)) : 0;
      const lac = k.t > k.cue('q2', 1.35) ? Math.sin((k.t - q2) * 16) : 0;
      quay(k, [[b, 850, 690, 1.75], [c, 870, 680, 1.9]], () => {
        buongBa(k, { time: 'dem' });
        baNam(k, { face: 'sad', talk: noi(k, q2, q2 + 1.3) });
        nghe(k, { face: 'sad', tilt: gat + lac * 5, look: lac * 0.8 });
        buongDem(k);
      });
      quote(k, 'Nó ăn chưa?', 'q', { size: 64, until: q2 - 0.2 });
      quote(k, 'Nó có nói gì không?', 'q2', { size: 64 });
      return;
    }
    if (k.t < c2) { // bà nhắm mắt; nước mắt chảy ra hai bên thái dương, thấm vào gối
      const [hx, hy] = dauNam(BA_70, 1200, 600, 330);
      quay(k, [[c, hx - 10, hy + 50, 2.0], [c2, hx - 10, hy + 40, 2.3]], () => {
        matNam(k, BA_70, { x: 1200, y: 600, h: 330, face: 'sleep', tears: tien(k, k.cue('c', 0.6), 2.4, 'linear'), bg: '#1e1610' });
        shade2(k, 0.64, [{ x: hx - 220, y: hy - 120, r: 600, warm: 1, flicker: 1 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < c3) { // bà vỗ tay xuống chiếu: ngồi xuống đây
      const pat = Math.max(0, Math.sin((k.t - c2) * 7));
      soi(k, 1000, 580, 1.12, () => { voChieu(k, pat); shade2(k, 0.6, [{ x: 600, y: 300, r: 900, warm: 1, flicker: 1 }], { vig: 0.6 }); });
      return;
    }
    // tôi ngồi xuống mép giường, cạnh bà
    quay(k, [[c3, 1010, 680, 1.6], [k.d, 1000, 680, 1.72]], () => {
      buongBa(k, { time: 'dem' });
      baNam(k, { face: 'sad', talk: noi(k, k.cue('c', 5.2), k.d, 0.4) });
      const sx = 1150, seat = BUONG.bed.y + 10, ob = { view: 'side', flip: true, action: 'sit' };
      cangChan(k, sx - 26, seat, 905, -1, 30, TOI_18.pants, TOI_18.skin);
      ch(k, sx, seat, 340, { ...TOI_18, ...ob, face: 'sad', tilt: 6, arms: { r: [[6, 12], [12, 20]], l: [[6, 12], [10, 21]] } });
      buongDem(k);
    });
  },
};
