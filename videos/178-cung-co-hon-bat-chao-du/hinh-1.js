// Hình mở đầu + chương 1 "Hàng Cháo Đầu Ngõ" (s01–s08) — Cúng Cô Hồn | Năm Nào Bà Tôi Cũng Nấu Dư Một Bát Cháo.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay() (như tập 165/168/172): phụ đề cứng nằm ở y ≈ 975–1035 của dải hình,
// nên người / đồ vật chính luôn được soi lên trên y ≈ 940 của dải hình.
// Thằng bé áo nâu là một đứa trẻ bình thường (không trong suốt, không hiệu ứng ma). Hành động bằng tay → cận tayCan.
import { shade, quote, tag, chapter } from '/channel/nhan-gian.js';
import { mam } from '/channel/nhan-gian-babi.js';
import {
  AMBER, COLD, BA, TOI_8, ME, BO, KID_A, KID_B, KID_C, HANG_XOM,
  ch, tayCan, beAoNau, batSanh, batTrang, gheDau, mamCung, noiChao, hangChao,
  ngo, NGO, NGO_DEN, nhaTrong, NHA, bacCua, BAC, BAC_DEN,
} from './chung.js';

// ---------- máy quay + tiện ích (chép từ tập 172, hinh-1.js) ----------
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
// Máy quay riêng trong cảnh (mọi cảnh đặt vx: 960): điểm thế giới (x, y) hiện ở giữa dải hình, phóng s.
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
// Lệch đồng hồ hoạt hình (nhịp chớp mắt, khói) khi vẽ fn — để búp bê không chớp mắt đúng khung đầu.
const lech = (k, dt, fn) => { const g = k.gt; k.gt = (g ?? 0) + dt; try { fn(); } finally { k.gt = g; } };
// Chữ to trong dải hình (toạ độ thế giới, vẽ NGOÀI soi): hiện rõ, viền đen.
// Tự co cỡ chữ cho vừa MỘT dòng rộng ≤ 820px (khung chỉ thấy ~900px bề ngang).
const bigText = (k, txt, y, color, p = 1, size = 118) => {
  const w = k.text(txt, -5000, -5000, { size, font: 'title', p: 0 }).w, sz = Math.min(size, Math.floor((size * 820) / Math.max(1, w)));
  return k.text(txt, 960, y, { size: sz, font: 'title', color, outline: '#000', outlineWidth: 12, fx: 'fade', p });
};

// Tay búp bê với tới điểm thế giới (nhìn nghiêng) → o.arms cho ch() (chép từ tập 165/168/172).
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
// Bàn tay (toạ độ thế giới) của búp bê nhìn nghiêng với tư thế tay hd = [dx, dy] (đơn vị búp bê, tương đối vai).
function tayNg(Pr, x, y, h, hd = [3, 25], o = {}) { const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), dir = o.flip ? -1 : 1, cut = o.action === 'sit' ? body * 0.32 : o.action === 'kneel' ? body * 0.28 : 0; return [x + dir * (1 + hd[0]) * s, y + (-body + 6 + hd[1] + cut) * s]; }
// Như tayToi nhưng kéo điểm đích về trong tầm tay → [arms, tayGần, tayXa].
function voi(Pr, x, y, h, o, near, far) {
  const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), L = 26 * s, sh = tayNg(Pr, x, y, h, [0, 0], o);
  const kep = (p) => { if (!p) return p; const dx = p[0] - sh[0], dy = p[1] - sh[1], d = Math.hypot(dx, dy); return d <= L ? p : [sh[0] + (dx / d) * L, sh[1] + (dy / d) * L]; };
  const a = kep(near), b = kep(far);
  return [tayToi(Pr, x, y, h, o, a, b), a, b];
}

// ---------- nhân vật thêm của chương ----------
const BA_50 = { ...BA, hairColor: '#8a847a', top: '#5a4a3c' };   // bà năm 1985 (50 tuổi)
const ME_85 = { ...ME, top: '#9a6a6a', print: null };            // mẹ năm 1985 (22 tuổi)
const BO_85 = { ...BO, top: '#5a6a4a' };
const KID_D = { ...KID_A, hair: 'short', top: '#6a5aa8', pants: '#3a3a3a', skin: '#c89874' };
const KID_E = { ...KID_B, hair: 'bob', top: '#e07a3a', pants: '#2a4a6a', skin: '#d8a882' };

// ---------- đạo cụ phụ của chương ----------
// Bánh kẹo rơi lả tả từ mép mâm xuống đất (vòng lặp theo thời gian). (cx, w) vùng ngang, rơi từ y0 xuống y1.
function keoRoi(k, cx, w, y0, y1, n = 7, a = 1) {
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const per = 1.1 + R(k, i + 40) * 0.6, u = ((t + R(k, i + 41) * per) % per) / per, x = cx + (R(k, i + 42) - 0.5) * w + Math.sin(u * 5 + i) * 6;
    const y = y0 + (y1 - y0) * u * u, rot = u * 7 * (i % 2 ? 1 : -1) + i;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    const col = ['#c8382a', '#e84a6a', '#4a9ae8', '#f0c040', '#6ac86a'][i % 5];
    if (i % 3 === 0) { P(ctx, col, 2, () => ctx.roundRect(-11, -15, 22, 30, 3)); ctx.fillStyle = '#f0d070'; ctx.fillRect(-8, -5, 16, 6); } // gói bánh in giấy đỏ
    else { P(ctx, col, 1.6, () => ctx.ellipse(0, 0, 9, 5.5, 0, 0, TAU)); P(ctx, col, 1.4, () => { ctx.moveTo(-9, 0); ctx.lineTo(-15, -5); ctx.lineTo(-15, 5); ctx.closePath(); ctx.moveTo(9, 0); ctx.lineTo(15, -5); ctx.lineTo(15, 5); ctx.closePath(); }); } // kẹo xoắn hai đầu
    ctx.restore();
  }
  ctx.restore();
}
// Bát cháo hoa trên quầy: batTrang + nửa quả trứng muối, ruốc bông, hành lá. (x, y) đáy bát.
function batCao(k, x, y, s = 1, o = {}) {
  batTrang(k, x, y, s, { chao: 1, hot: o.hot ?? 1 });
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.trung !== false) { // nửa quả trứng muối: lòng trắng + lòng đỏ son
    P(ctx, '#fbf8f0', 1.6, () => ctx.ellipse(-18, -64, 17, 7.5, -0.1, 0, TAU));
    P(ctx, '#e8702a', 1.2, () => ctx.ellipse(-17, -65, 8.5, 4.2, -0.1, 0, TAU));
    P(ctx, 'rgba(255,220,170,0.6)', 0, () => ctx.ellipse(-19, -66.5, 3, 1.4, 0, 0, TAU));
  }
  if (o.ruoc !== false) { ctx.strokeStyle = '#b8743a'; ctx.lineWidth = 2; ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { const a = R(k, i + 70) * TAU, r = R(k, i + 71) * 9; ctx.beginPath(); ctx.moveTo(20 + Math.cos(a) * r, -63 + Math.sin(a) * r * 0.45); ctx.quadraticCurveTo(22 + Math.cos(a + 1) * r, -66, 20 + Math.cos(a + 2) * (r + 3), -62 + Math.sin(a + 2) * 2); ctx.stroke(); } }
  if (o.hanh) { ctx.fillStyle = '#5a9a3a'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.ellipse(-36 + R(k, i + 80) * 72, -63 + (R(k, i + 81) - 0.5) * 12, 3.4, 2, R(k, i + 82) * 3, 0, TAU); ctx.fill(); } }
  ctx.restore();
}
// Đĩa dưa cải (vàng xanh) — (x, y) tâm đĩa.
function diaDua(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#e8eae8', 2.5, () => ctx.ellipse(0, 0, 46, 12, 0, 0, TAU));
  for (let i = 0; i < 7; i++) P(ctx, ['#c8b040', '#a8a83a', '#d8c060'][i % 3], 1.4, () => ctx.ellipse(-26 + i * 9, -5 - (i % 2) * 4, 11, 5, (i - 3) * 0.3, 0, TAU));
  ctx.restore();
}
// Bát cơm (bà ăn cơm): bát sứ trắng + ụ cơm + đôi đũa. (x, y) đáy bát.
function batCom(k, x, y, s = 1, o = {}) {
  batTrang(k, x, y, s, {});
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#f8f6ee', 2, () => { ctx.moveTo(-54, -60); ctx.quadraticCurveTo(-30, -92, 0, -94); ctx.quadraticCurveTo(30, -92, 54, -60); ctx.closePath(); });
  ctx.fillStyle = 'rgba(200,196,180,0.6)'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.ellipse(-40 + R(k, i + 90) * 80, -66 - R(k, i + 91) * 22, 3, 1.6, R(k, i) * 3, 0, TAU); ctx.fill(); }
  if (o.dua !== false) { ctx.strokeStyle = LINE; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (const d of [0, 10]) { ctx.beginPath(); ctx.moveTo(30 + d, -96); ctx.lineTo(110 + d * 1.4, -176); ctx.stroke(); } ctx.strokeStyle = '#c8a46a'; ctx.lineWidth = 4; for (const d of [0, 10]) { ctx.beginPath(); ctx.moveTo(30 + d, -96); ctx.lineTo(110 + d * 1.4, -176); ctx.stroke(); } }
  ctx.restore();
}
// Muôi nhôm: cán từ (x0, y0) tới lòng muôi ở (x1, y1); o.chao lòng muôi có cháo; o.do 0..1 nghiêng đổ (dòng cháo chảy xuống).
function muoi(k, x0, y0, x1, y1, o = {}) {
  const { ctx } = k, s = o.s ?? 1;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = LINE; ctx.lineWidth = 13 * s; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1 - 22 * s); ctx.stroke();
  ctx.strokeStyle = '#b8bec4'; ctx.lineWidth = 7 * s; ctx.stroke();
  ctx.translate(x1, y1); ctx.rotate(-(o.do ?? 0) * 0.9);
  P(ctx, '#c4c8cc', 3 * s, () => { ctx.moveTo(-44 * s, -20 * s); ctx.quadraticCurveTo(-42 * s, 26 * s, 0, 28 * s); ctx.quadraticCurveTo(42 * s, 26 * s, 44 * s, -20 * s); ctx.closePath(); });
  P(ctx, o.chao ? '#f4f0e4' : '#8a8e92', 2.5 * s, () => ctx.ellipse(0, -20 * s, 44 * s, 11 * s, 0, 0, TAU));
  ctx.restore();
  if ((o.do ?? 0) > 0.3 && o.chao) { // dòng cháo trắng sánh chảy từ mép muôi
    const lx = x1 - 40 * s, ly = y1 - 4 * s, L = (o.dai ?? 120) * s, t = T(k);
    P(ctx, '#f4f0e4', 2, () => { ctx.moveTo(lx - 8 * s, ly); ctx.quadraticCurveTo(lx - 14 * s + Math.sin(t * 5) * 3, ly + L * 0.5, lx - 6 * s, ly + L); ctx.lineTo(lx + 10 * s, ly + L); ctx.quadraticCurveTo(lx + 4 * s, ly + L * 0.5, lx + 8 * s, ly); ctx.closePath(); });
  }
}
// Bóng đèn tròn treo dây (nhà Sài Gòn 1995). (x, y) bóng đèn. Trả nguồn sáng cho shade().
function bongDen(k, x, y, s = 1) {
  const { ctx } = k;
  ctx.strokeStyle = '#1a1612'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, y - 24 * s); ctx.stroke();
  P(ctx, '#3a3a36', 2, () => ctx.rect(x - 9 * s, y - 28 * s, 18 * s, 14 * s));
  const g = ctx.createRadialGradient(x, y, 2, x, y, 120 * s); g.addColorStop(0, 'rgba(255,220,150,0.7)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 120 * s, 0, TAU); ctx.fill();
  P(ctx, '#fff4cc', 2, () => ctx.ellipse(x, y, 15 * s, 19 * s, 0, 0, TAU), '#8a7a50');
  return { x, y: y + 40, r: 760 * s, warm: 1 };
}
// Bao tải dứa (dựng đứng dưới đất). (x, y) đáy.
function bao(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#d8d0b8', 3, () => { ctx.moveTo(-60, 0); ctx.quadraticCurveTo(-74, -80, -50, -150); ctx.quadraticCurveTo(-20, -168, 0, -160); ctx.lineTo(10, -186); ctx.lineTo(24, -160); ctx.quadraticCurveTo(54, -160, 58, -140); ctx.quadraticCurveTo(76, -70, 62, 0); ctx.quadraticCurveTo(0, 10, -60, 0); });
  ctx.strokeStyle = 'rgba(80,90,120,0.35)'; ctx.lineWidth = 2; for (let i = -50; i < 60; i += 12) { ctx.beginPath(); ctx.moveTo(i, -4); ctx.lineTo(i + 4, -146); ctx.stroke(); }
  ctx.strokeStyle = '#3a5a9a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-64, -58); ctx.quadraticCurveTo(0, -50, 66, -58); ctx.stroke(); // sọc xanh bao dứa
  ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-6, -162); ctx.lineTo(28, -160); ctx.stroke(); // dây buộc
  ctx.restore();
}
// Giỏ cói có quai. (x, y) quai (chỗ tay cầm).
function gio(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-30, 46); ctx.quadraticCurveTo(0, -10, 30, 46); ctx.stroke(); ctx.strokeStyle = '#b8945a'; ctx.lineWidth = 3; ctx.stroke();
  P(ctx, '#b8945a', 3, () => { ctx.moveTo(-46, 40); ctx.lineTo(46, 40); ctx.lineTo(36, 104); ctx.lineTo(-36, 104); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(90,60,20,0.5)'; ctx.lineWidth = 2; for (const yy of [56, 72, 88]) { ctx.beginPath(); ctx.moveTo(-44, yy); ctx.lineTo(44, yy); ctx.stroke(); }
  P(ctx, '#5a7a3a', 2, () => ctx.ellipse(-12, 38, 18, 8, -0.3, 0, TAU)); // bó rau thò ra
  ctx.restore();
}
// Tay nải vải (bà xách). (x, y) chỗ tay cầm nút buộc.
function tayNai(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#6a5a7a', 3, () => { ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-56, 20, -50, 70); ctx.quadraticCurveTo(0, 92, 50, 70); ctx.quadraticCurveTo(56, 20, 8, 0); ctx.closePath(); });
  P(ctx, '#7a6a8a', 2.5, () => { ctx.moveTo(-10, 2); ctx.lineTo(-22, -14); ctx.lineTo(0, -6); ctx.lineTo(22, -14); ctx.lineTo(10, 2); ctx.closePath(); });
  ctx.restore();
}
// Quạt nan (quạt bếp): cán ở (x, y), mặt quạt nghiêng góc r.
function quatNan(k, x, y, s = 1, r = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  P(ctx, '#8a6a3a', 2.5, () => ctx.roundRect(-4, -6, 8, 40, 3));
  P(ctx, '#c8a868', 3, () => { ctx.moveTo(-6, -4); ctx.quadraticCurveTo(-46, -30, -40, -78); ctx.quadraticCurveTo(0, -96, 40, -78); ctx.quadraticCurveTo(46, -30, 6, -4); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(110,80,30,0.5)'; ctx.lineWidth = 1.6; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(i * 12, -84 + Math.abs(i) * 4); ctx.stroke(); }
  ctx.restore();
}
// Gốc cây bên bờ kênh: rễ nổi, thân sần lên khỏi khung. (x, y) chân gốc.
function gocCay(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(0,0,0,0.25)', 0, () => ctx.ellipse(0, 6, 230, 22, 0, 0, TAU));
  P(ctx, '#5a4632', 3.5, () => { ctx.moveTo(-70, -900); ctx.lineTo(-62, -120); ctx.quadraticCurveTo(-90, -30, -210, 4); ctx.lineTo(-120, 8); ctx.quadraticCurveTo(-60, -14, -30, 6); ctx.lineTo(40, 6); ctx.quadraticCurveTo(80, -14, 150, 8); ctx.lineTo(220, 4); ctx.quadraticCurveTo(96, -30, 70, -120); ctx.lineTo(76, -900); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(30,20,10,0.4)'; ctx.lineWidth = 3; for (const xx of [-36, 4, 40]) { ctx.beginPath(); ctx.moveTo(xx, -880); ctx.bezierCurveTo(xx + 10, -600, xx - 12, -300, xx + 4, -40); ctx.stroke(); }
  if (o.uot) { ctx.fillStyle = 'rgba(30,24,16,0.45)'; ctx.beginPath(); ctx.ellipse(-20, 4, 110, 14, 0, 0, TAU); ctx.fill(); } // đất sẫm chỗ đã đổ cháo
  ctx.restore();
}
// Cận hai bàn tay già (vạt áo bà ba + quần đen làm nền). run 0..1 độ run.
function tayBaRun(k, run = 1) {
  const { ctx, W } = k, t = T(k);
  P(ctx, '#5e4c3e', 0, () => ctx.rect(-300, -300, W + 600, 1500));                               // vạt áo bà ba
  ctx.strokeStyle = 'rgba(20,14,10,0.35)'; ctx.lineWidth = 4; for (const [x0, x1] of [[640, 700], [1260, 1200], [880, 900]]) { ctx.beginPath(); ctx.moveTo(x0, -200); ctx.quadraticCurveTo((x0 + x1) / 2 + 20, 300, x1, 760); ctx.stroke(); } // nếp vải
  P(ctx, '#4e3e32', 3, () => ctx.rect(944, -300, 32, 1040));                                      // nẹp áo
  for (const by of [40, 260, 480]) { P(ctx, '#2a201a', 2, () => ctx.arc(960, by, 11, 0, TAU)); }  // khuy
  P(ctx, '#1f1c1a', 3, () => { ctx.moveTo(-300, 760); ctx.quadraticCurveTo(960, 730, W + 300, 760); ctx.lineTo(W + 300, 1500); ctx.lineTo(-300, 1500); ctx.closePath(); }); // quần đen
  P(ctx, '#4a3a2e', 3, () => { ctx.moveTo(-300, 700); ctx.quadraticCurveTo(960, 690, W + 300, 700); ctx.lineTo(W + 300, 770); ctx.quadraticCurveTo(960, 740, -300, 770); ctx.closePath(); }); // gấu áo
  const j = (i) => run * (Math.sin(t * 31 + i) * 3.2 + Math.sin(t * 17 + i * 2) * 2.2);
  tayCan(k, 600, -160, 800 + j(1), 600 + j(2), { w: 66, skin: BA.skin, sleeve: BA.top, cuff: 80, old: true, pose: 'flat', taper: 1.15 });
  tayCan(k, 1330, -160, 1125 + j(3), 610 + j(4), { w: 66, skin: BA.skin, sleeve: BA.top, cuff: 80, old: true, pose: 'flat', mirror: true, taper: 1.15 });
}
// Mâm cơm trên chiếu (chiếu cói + mâm). (x, y) tâm mâm.
function chieuMam(k, x, y, s = 1) {
  const { ctx } = k;
  P(ctx, '#b8a070', 3, () => { ctx.moveTo(x - 520 * s, y + 40 * s); ctx.lineTo(x - 420 * s, y - 70 * s); ctx.lineTo(x + 420 * s, y - 70 * s); ctx.lineTo(x + 520 * s, y + 40 * s); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(90,60,20,0.3)'; ctx.lineWidth = 2; for (let i = -9; i <= 9; i++) { ctx.beginPath(); ctx.moveTo(x + i * 46 * s, y - 70 * s); ctx.lineTo(x + i * 56 * s, y + 40 * s); ctx.stroke(); }
  mam(k, x, y - 10 * s, 0.9 * s);
}

// ---------- ánh sáng ----------
const ngayNgo = (k, a = 0.2) => shade2(k, a, [{ x: 1300, y: 200, r: 1700, warm: 1 }], { vig: 0.45 });
const chieuNgo = (k, a = 0.32) => shade2(k, a, [{ x: 1500, y: 260, r: 1500, warm: 1 }], { vig: 0.5 });
const NHA_CUA = { x: 1510, y: 560, r: 900 }; // ánh ngày lọt qua cửa nhà

// ===================== MỞ ĐẦU (skill hook-20-giay) =====================
// Mâm cúng cô hồn đầu ngõ (cận): bàn ở x 980, cỡ 1.7; thằng bé ngồi xổm dưới gầm mâm ở BE.x, quay phải.
const MC = { x: 980, y: 900, s: 1.4 };
const BE = { x: 1005, y: 900, h: 166 };
const BE_O = { view: 'side', action: 'sit' };
// tay bưng bát lên miệng → đặt bát xuống đất ngay trước mặt (u 0 → 1) → rút tay về gối (v 0 → 1)
const beTay = (u, v = 0) => {
  const r = [[lerp(6, 9, u), lerp(8, 14, u)], [lerp(13, 14, u), lerp(-8, 21, u)]], l = [[lerp(10, 12, u), lerp(8, 14, u)], [lerp(21, 22, u), lerp(-7, 21, u)]];
  const rest = { r: [[5, 9], [10, 11]], l: [[8, 9], [15, 11]] };
  return { r: r.map((p, i) => p.map((c, j) => lerp(c, rest.r[i][j], v))), l: l.map((p, i) => p.map((c, j) => lerp(c, rest.l[i][j], v))) };
};
function beDuoiMam(k, o = {}) {
  const u = o.ha ?? 0, v = o.rut ?? 0, arms = beTay(u, v), info = beAoNau(k, BE.x, BE.y, BE.h, { ...BE_O, arms, face: o.face ?? 'calm', tilt: o.tilt ?? 0, phase: 1.3 });
  const hd = tayNg({ kind: 'kid' }, BE.x, BE.y, BE.h, beTay(u).r[1], BE_O);
  const bx = lerp(hd[0] + 10, BE.x + 54, u), by = lerp(hd[1] + 10, BE.y + 2, u);
  if (o.bat !== false) k.group({ x: bx, y: by, r: lerp(-0.42, 0, u) }, () => batTrang(k, 0, 0, 0.37, { chao: o.chao ?? 0.6, sach: (o.chao ?? 0.6) <= 0 }));
  return info;
}
// Lũ trẻ đang giật quanh mâm (không ai để ý thằng bé).
// Vẽ TRƯỚC mâm: ba đứa đứng sau bàn, đầu nhô trên mâm, tay vươn giật; chân chúng lộ dưới gầm bàn sau lưng thằng bé.
// Hai đứa ở hai đầu bàn (gầm bàn giữa để trống cho thằng bé), một đứa đứng cạnh bàn giơ gói bánh.
function treGiat(k) {
  const t = T(k), w = (i) => 4 * Math.sin(t * 6.5 + i);
  ch(k, 832, 874, 300, { ...KID_A, view: 'side', lean: 6, face: 'happy', arms: { r: [[10, -4], [24, -12 + w(0)]], l: [[10, -2], [26, -8 + w(2)]] }, phase: 0.3, vw: 0 });
  ch(k, 1172, 872, 292, { ...KID_C, view: 'side', flip: true, lean: 6, face: 'happy', arms: { r: [[10, -4], [24, -11 + w(3)]], l: [[10, -2], [26, -7 + w(4)]] }, phase: 0.8, vw: 0 });
  ch(k, 1300, 880, 286, { ...KID_D, face: 'happy', arms: { r: [[10, -10], [16, -24 + w(1)]] }, armsL: 'down', phase: 1.1, vw: 0 });
}
// đứa quỳ nhặt kẹo dưới đất bên trái mâm (vẽ sau mâm)
const treNhat = (k) => ch(k, 690, 914, 236, { ...KID_B, view: 'side', action: 'kneel', face: 'happy', arms: { r: [[8, 10], [14, 22]] }, phase: 1.7, vw: 0 });

export const s01 = {
  vx: 960,
  sfx: [['wind', 0.05, 0.3], ['whoosh', ['b', -0.1], 0.25], ['heartbeat', ['c', 0.6], 0.35], ['stinger', 'q', 0.45], ['heartbeat', ['d', 0.7], 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) { // khung 0: thằng bé áo nâu ngồi xổm dưới gầm mâm, hai tay bưng bát cháo trắng; lũ trẻ giật phía trên
      quay(k, [[0, 1008, 792, 2.55], [1.2, 1008, 788, 2.4], ['b', 1010, 742, 1.5]], () => {
        lech(k, 0.7, () => {
          ngo(k, { time: 'chieu' });
          treGiat(k);
          mamCung(k, MC.x, MC.y, MC.s, { giat: 0.65, huong: 1 });
          beDuoiMam(k, { chao: 0.55 });
          treNhat(k);
          keoRoi(k, 860, 130, MC.y - 250, MC.y, 5); keoRoi(k, 1150, 130, MC.y - 240, MC.y, 5);
        });
        shade2(k, 0.4, [{ x: 1500, y: 260, r: 1300, warm: 1 }, { x: 1010, y: 800, r: 300, warm: 1 }], { vig: 0.55 });
      });
      quote(k, 'Có một thằng bé lạ ăn hết bát cháo cúng cô hồn.', -1, { color: AMBER });
      return;
    }
    if (k.t < k.cue('c')) { // niềm tin: cận bát cháo cúng + nhang khói
      quay(k, [['b', 915, 650, 2.4], ['c', 930, 660, 2.65]], () => {
        ngo(k, { time: 'chieu' });
        mamCung(k, MC.x, MC.y, MC.s, { huong: 0.35 });
        chieuNgo(k, 0.36);
      });
      bigText(k, 'NGƯỜI SỐNG', 120, AMBER, tien(k, k.cue('b', 0.3), 0.4, 'out'), 104);
      bigText(k, 'KHÔNG AI ĐƯỢC ĂN', 236, AMBER, tien(k, k.cue('b', 0.6), 0.4, 'out'), 104);
      return;
    }
    const d2 = k.cue('d', 0.6), d3 = k.cue('d', 2.0);
    if (k.t < d2) { // thằng bé hạ bát, ngẩng lên — "Chị."
      const ha = tien(k, k.cue('c', 0.2), 1.4), rut = tien(k, k.cue('c', 1.6), 0.6), up = tien(k, k.cue('c', 2.0), 1.0);
      quay(k, [['c', 1022, 800, 2.3], ['q', 1020, 800, 2.8], [d2, 1018, 798, 2.9]], () => {
        ngo(k, { time: 'chieu' });
        treGiat(k);
        mamCung(k, MC.x, MC.y, MC.s, { giat: 0.75, huong: 1 });
        beDuoiMam(k, { ha, rut, chao: 0, tilt: -16 * up, face: up > 0.5 ? 'sad' : 'calm' });
        treNhat(k);
        chieuNgo(k, 0.36);
      });
      quote(k, 'Chị.', 'q', { color: COLD, size: 66 });
      return;
    }
    if (k.t < d3) { // bà đứng sững
      quay(k, [[d2, 1290, 690, 2.0], [d3, 1290, 680, 2.2]], () => {
        ngo(k, { time: 'chieu' });
        ch(k, 1290, 902, 330, { ...BA, face: 'shock', arms: 'down', phase: 0.4 });
        chieuNgo(k, 0.36);
      });
      tag(k, 'SÁU MƯƠI TUỔI', d2);
      return;
    }
    // hai người nhìn nhau: bà sáu mươi, thằng bé bảy, tám tuổi
    quay(k, [[d3, 1150, 745, 1.6], ['end', 1140, 750, 1.7]], () => {
      ngo(k, { time: 'chieu' });
      mamCung(k, MC.x, MC.y, MC.s, { giat: 0.75, huong: 1 });
      beDuoiMam(k, { ha: 1, rut: 1, chao: 0, tilt: -16, face: 'sad' });
      ch(k, 1290, 904, 330, { ...BA, view: 'side', flip: true, face: 'shock', arms: 'down', phase: 0.4 });
      chieuNgo(k, 0.36);
    });
    tag(k, 'SÁU MƯƠI TUỔI', -1);
  },
};

export const s02 = {
  vx: 960,
  sfx: [['heartbeat', 'a', 0.3], ['wind', ['a', 2.4], 0.25], ['tick', ['b', 0.4], 0.25], ['owl', ['c', 0.8], 0.3]],
  draw(k) {
    const a2 = k.cue('a', 2.2);
    if (k.t < a2) { // bà đứng nhìn thằng bé rất lâu
      quay(k, [[0, 1290, 660, 2.3], [a2, 1290, 650, 2.5]], () => {
        ngo(k, { time: 'chieu' });
        ch(k, 1300, 902, 330, { ...BA, view: 'side', flip: true, face: 'sad', arms: 'down', tears: 0.2, phase: 0.4 });
        chieuNgo(k, 0.38);
      });
      return;
    }
    if (k.t < k.cue('b')) { // cận hai bàn tay già run lên
      quay(k, [[a2, 960, 650, 1.25], ['b', 960, 670, 1.38]], () => { tayBaRun(k, 1); shade2(k, 0.3, [{ x: 1300, y: 200, r: 1400, warm: 1 }], { vig: 0.55 }); });
      return;
    }
    const b2 = k.cue('b', 3.8);
    if (k.t < k.cue('c')) { // tối trong nhà: bà dặn cả nhà quanh mâm cơm
      if (k.t < b2) {
        quay(k, [['b', 1010, 700, 1.25], [b2, 1010, 700, 1.35]], () => {
          nhaTrong(k, { time: 'dem' });
          const L = bongDen(k, 1010, 380);
          ch(k, 1060, 872, 270, { ...ME, action: 'sit', face: 'calm', look: -0.6, phase: 0.2 });
          ch(k, 940, 878, 220, { ...TOI_8, action: 'sit', face: 'calm', look: -0.8, phase: 0.9 });
          ch(k, 790, 892, 320, { ...BA, view: 'side', action: 'sit', face: 'calm', talk: noi(k, k.cue('b', 0.2), b2), arms: 'hold', phase: 0.4 });
          ch(k, 1230, 892, 330, { ...BO, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'hold', phase: 1.4 });
          chieuMam(k, 1010, 930, 0.8);
          shade2(k, 0.62, [L], { vig: 0.55 });
        });
        return;
      }
      quay(k, [[b2, 800, 690, 2.2], ['c', 800, 690, 2.4]], () => {
        nhaTrong(k, { time: 'dem' });
        const L = bongDen(k, 1010, 380);
        ch(k, 790, 892, 320, { ...BA, view: 'side', action: 'sit', face: 'calm', talk: noi(k, b2, k.cue('c', -0.4)), arms: 'hold', phase: 0.4 });
        shade2(k, 0.6, [L, { x: 900, y: 640, r: 420, warm: 1 }], { vig: 0.55 });
      });
      quote(k, 'Nấu dư một bát. Không ai được ăn.', b2, { color: AMBER, size: 58 });
      return;
    }
    // bát sành có cháo + thìa ngang trên ghế đẩu đầu ngõ, ban đêm — đẩy máy chậm
    quay(k, [['c', 1500, 690, 1.6], ['end', 1500, 700, 2.05]], () => {
      ngo(k, { time: 'dem' });
      gheDau(k, NGO.ghe, 900, 1.3, { bat: { chao: 1, thia: true } });
      shade2(k, 0.66, [NGO_DEN(700), { x: 1500, y: 720, r: 300, warm: 1 }], { vig: 0.6 });
    });
  },
};

// ===================== CHƯƠNG 1: HÀNG CHÁO ĐẦU NGÕ =====================
export const s03 = {
  vx: 960,
  sfx: [['whoosh', 0.1, 0.25], ['chime', ['c', 0.4], 0.25]],
  draw(k) {
    const a2 = k.cue('a', 5.2);
    if (k.t < a2) { // toàn cảnh con hẻm ven kênh ban ngày
      quay(k, [[0, 760, 560, 1.0], [a2, 1280, 560, 1.05]], () => {
        ngo(k, { time: 'day' });
        const u = tien(k, 0, a2, 'linear');
        ch(k, lerp(1420, 1180, u), 902, 300, { ...HANG_XOM, view: 'side', flip: true, action: 'walk', face: 'calm', vw: 0 });
        ngayNgo(k);
      });
      if (k.t < 3.2) chapter(k, 1, 'Hàng Cháo Đầu Ngõ');
      tag(k, 'SÀI GÒN · 1995', k.cue('a', 2.6));
      return;
    }
    if (k.t < k.cue('b')) { // nhà tôi người Bắc: tôi tám tuổi đứng trước cửa sắt kéo, mẹ trong cửa
      quay(k, [[a2, 790, 690, 1.55], ['b', 800, 690, 1.65]], () => {
        ngo(k, { time: 'day' });
        ch(k, 840, 896, 320, { ...ME, view: 'side', flip: true, face: 'calm', arms: 'hold', phase: 0.6 });
        ch(k, 740, 904, 250, { ...TOI_8, face: 'happy', arms: 'down', phase: 0.2 });
        ngayNgo(k, 0.22);
      });
      tag(k, 'SÀI GÒN · 1995', -1);
      return;
    }
    if (k.t < k.cue('c')) { // 1985: bố mẹ trẻ vào Nam, bà theo vào sau
      const ba = tien(k, k.cue('b', 2.4), 2.6, 'linear');
      quay(k, [['b', 1330, 690, 1.5], ['c', 1350, 690, 1.55]], () => {
        ngo(k, { time: 'day' });
        bao(k, 1180, 904, 0.95);
        const bo = ch(k, 1250, 902, 340, { ...BO_85, face: 'calm', arms: 'down', phase: 0.3 });
        ch(k, 1390, 900, 320, { ...ME_85, face: 'calm', arms: 'down', phase: 0.9 });
        gio(k, 1390 + 0.31 * 320 * 0.46 + 6, 900 - 320 * 0.31, 0.8);
        if (ba > 0) { const bx = lerp(1700, 1520, ba), o = { view: 'side', flip: true, action: ba < 1 ? 'walk' : 'stand' }; ch(k, bx, 898, 320, { ...BA_50, ...o, face: 'calm', arms: { r: [[3, 12], [4, 22]] } }); const hd = tayNg(BA_50, bx, 898, 320, [4, 22], o); tayNai(k, hd[0], hd[1], 0.8); }
        void bo;
        shade2(k, 0.16, [{ x: 1300, y: 200, r: 1800, warm: 1 }], { vig: 0.4 });
      });
      tag(k, '1985', 'b');
      return;
    }
    // bà ở quầy cháo đầu ngõ buổi sáng, hơi nóng bốc
    quay(k, [['c', 1190, 650, 1.55], ['end', 1200, 640, 1.7]], () => {
      ngo(k, { time: 'sang' });
      ch(k, 1240, 880, 352, { ...BA, face: 'calm', arms: 'hold', phase: 0.4 });
      hangChao(k, NGO.chao, 905);
      shade2(k, 0.22, [{ x: 1100, y: 420, r: 1300, warm: 1 }], { vig: 0.45 });
    });
    tag(k, 'SÁNG MỘT NỒI, CHIỀU MỘT NỒI', 'c');
  },
};

export const s04 = {
  vx: 960,
  sfx: [['click', ['a', 0.6], 0.25], ['click', ['b', 2.4], 0.3], ['click', ['c', 0.8], 0.25]],
  draw(k) {
    const a2 = k.cue('a', 3.6);
    if (k.t < a2) { // cận bát cháo hoa + trứng muối, ruốc, đĩa dưa cải trên quầy
      quay(k, [[0, 960, 560, 2.3], [a2, 960, 580, 2.6]], () => {
        const { ctx, W } = k;
        P(ctx, '#3a2a1c', 0, () => ctx.rect(-300, -300, W + 600, 900));
        P(ctx, '#8a6038', 0, () => ctx.rect(-300, 600, W + 600, 900));
        ctx.strokeStyle = 'rgba(40,24,10,0.35)'; ctx.lineWidth = 3; for (const yy of [640, 690, 760]) { ctx.beginPath(); ctx.moveTo(-300, yy); ctx.lineTo(W + 300, yy + 6); ctx.stroke(); }
        diaDua(k, 1100, 660, 1.1);
        batCao(k, 930, 690, 1.2);
        P(ctx, '#e6e4dc', 2, () => ctx.ellipse(800, 676, 17, 22, 0.25, 0, TAU)); // quả trứng muối nguyên (vỏ trắng ngà, ánh xanh)
        P(ctx, 'rgba(255,255,255,0.7)', 0, () => ctx.ellipse(794, 668, 5, 8, 0.25, 0, TAU));
        shade2(k, 0.28, [{ x: 940, y: 560, r: 700, warm: 1 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < k.cue('b')) { // cả xóm ăn sáng ở quầy bà Bắc
      quay(k, [[a2, 1250, 660, 1.4], ['b', 1260, 660, 1.5]], () => {
        ngo(k, { time: 'sang' });
        ch(k, 1240, 880, 352, { ...BA, face: 'happy', arms: 'hold', phase: 0.4 });
        hangChao(k, NGO.chao, 905);
        ch(k, 1440, 905, 310, { ...HANG_XOM, view: 'side', flip: true, action: 'sit', face: 'happy', arms: 'hold', phase: 1.1 });
        batTrang(k, 1405, 905 - 150, 0.38, { chao: 1 });
        shade2(k, 0.2, [{ x: 1100, y: 420, r: 1300, warm: 1 }], { vig: 0.45 });
      });
      return;
    }
    const b2 = k.cue('b', 2.2);
    if (k.t < k.cue('c')) {
      if (k.t < b2) { // lũ trẻ nghèo sà vào quầy
        const u = tien(k, k.cue('b'), 1.6, 'out');
        quay(k, [['b', 1300, 660, 1.4], [b2, 1290, 670, 1.5]], () => {
          ngo(k, { time: 'sang' });
          ch(k, 1240, 880, 352, { ...BA, face: 'happy', arms: 'hold', phase: 0.4 });
          hangChao(k, NGO.chao, 905, { ghe: false });
          ch(k, lerp(1560, 1480, u), 904, 260, { ...KID_A, view: 'side', flip: true, action: u < 1 ? 'walk' : 'stand', face: 'happy', phase: 0.2 });
          ch(k, lerp(1620, 1550, u), 900, 250, { ...KID_C, view: 'side', flip: true, action: u < 1 ? 'walk' : 'stand', face: 'calm', phase: 0.7 });
          ch(k, lerp(1480, 1400, u), 908, 205, { ...KID_E, view: 'side', flip: true, action: u < 1 ? 'walk' : 'stand', face: 'happy', arms: { r: [[8, 4], [16, -2]] }, phase: 1.5 });
          shade2(k, 0.2, [{ x: 1200, y: 420, r: 1300, warm: 1 }], { vig: 0.45 });
        });
        return;
      }
      // cận: tay bà múc cháo vào cái bát đứa nhỏ nhất đang chìa ra
      const d = tien(k, b2 + 0.3, 1.2);
      quay(k, [[b2, 960, 620, 1.4], ['c', 960, 630, 1.5]], () => {
        const { ctx, W } = k;
        P(ctx, '#4a3a2a', 0, () => ctx.rect(-300, -300, W + 600, 1900));
        P(ctx, '#7a5634', 0, () => ctx.rect(-300, 900, W + 600, 900));
        ctx.strokeStyle = 'rgba(30,18,8,0.4)'; ctx.lineWidth = 3; for (const yy of [930, 980]) { ctx.beginPath(); ctx.moveTo(-300, yy); ctx.lineTo(W + 300, yy + 5); ctx.stroke(); }
        // hai bàn tay nhỏ chìa bát ra (vẽ trước bát: ngón tay khuất sau thành bát)
        tayCan(k, 1330, 1260, 1110, 900, { w: 46, skin: KID_E.skin, pose: 'grip', mirror: true, taper: 1.25 });
        tayCan(k, 590, 1260, 812, 900, { w: 46, skin: KID_E.skin, pose: 'grip', taper: 1.25 });
        batTrang(k, 960, 880, 1.6, { chao: lerp(0.15, 1, d) });
        // tay bà cầm muôi đổ cháo
        muoi(k, 830, 450, 995, 625, { chao: d < 0.95, do: d, s: 1.15, dai: 140 });
        tayCan(k, 470, 60, 740, 405, { w: 62, skin: BA.skin, sleeve: BA.top, cuff: 60, old: true, pose: 'grip', taper: 1.2 });
        shade2(k, 0.25, [{ x: 960, y: 620, r: 760, warm: 1 }], { vig: 0.5 });
      });
      return;
    }
    // đứa không có tiền vẫn được múc: "Ăn chậm thôi, kẻo bỏng."
    const qt = k.cue('c', 1.9);
    quay(k, [['c', 1340, 650, 1.6], ['end', 1330, 650, 1.75]], () => {
      ngo(k, { time: 'sang' });
      hangChao(k, NGO.chao, 905);
      ch(k, 1250, 902, 320, { ...BA, view: 'side', face: 'happy', arms: 'down', talk: noi(k, qt, k.cue('end')), phase: 0.4 });
      ch(k, 1440, 905, 250, { ...KID_C, view: 'side', flip: true, action: 'sit', face: 'happy', arms: 'hold', phase: 0.9 });
      batTrang(k, 1408, 905 - 112, 0.36, { chao: 1, hot: 1 });
      shade2(k, 0.2, [{ x: 1300, y: 420, r: 1300, warm: 1 }], { vig: 0.45 });
    });
    quote(k, 'Ăn chậm thôi, kẻo bỏng.', qt, { size: 58 });
  },
};

export const s05 = {
  vx: 960,
  sfx: [['tick', ['a', 0.5], 0.25], ['click', ['b', 0.6], 0.25], ['click', ['c', 2.6], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) { // cả nhà ăn sáng, liếc nhìn bà
      quay(k, [[0, 1080, 690, 1.45], ['b', 1060, 690, 1.55]], () => {
        nhaTrong(k, { time: 'day' });
        ch(k, 960, 880, 300, { ...ME, action: 'sit', face: 'calm', arms: 'hold', look: -0.7, phase: 0.2 });
        ch(k, 1090, 886, 230, { ...TOI_8, action: 'sit', face: 'calm', arms: 'hold', look: -0.8, phase: 0.9 });
        ch(k, 1230, 892, 330, { ...BO, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'hold', phase: 1.4 });
        chieuMam(k, 1080, 935, 0.7);
        shade2(k, 0.3, [NHA_CUA, { x: 1060, y: 600, r: 600 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // bà ngồi ăn bát cơm riêng cạnh nồi cháo
      quay(k, [['b', 520, 700, 1.7], ['c', 540, 700, 1.85]], () => {
        nhaTrong(k, { time: 'day' });
        const o = { view: 'side', flip: true, action: 'sit' };
        ch(k, 600, 890, 320, { ...BA, ...o, face: 'calm', arms: { r: [[8, 6], [13, -2]], l: [[10, 10], [16, 2]] }, phase: 0.4 });
        const hd = tayNg(BA, 600, 890, 320, [13, -2], o);
        batCom(k, hd[0] - 8, hd[1] + 30, 0.4);
        shade2(k, 0.32, [NHA_CUA, { x: 480, y: 620, r: 520, warm: 1 }], { vig: 0.5 });
      });
      return;
    }
    const c2 = k.cue('c', 1.9), c3 = Math.min(k.cue('q', -0.2), k.cue('c', 3.4));
    if (k.t < c2) { // mẹ bưng bát cháo hành giải cảm ra
      const u = tien(k, k.cue('c'), 1.6, 'out'), o = { view: 'side', flip: true, action: u < 1 ? 'walk' : 'stand' }, mx = lerp(1060, 880, u);
      quay(k, [['c', 760, 690, 1.45], [c2, 740, 690, 1.55]], () => {
        nhaTrong(k, { time: 'day' });
        ch(k, 620, 890, 320, { ...BA, view: 'side', action: 'sit', face: 'sad', arms: 'hold', phase: 0.4 });
        ch(k, mx, 896, 320, { ...ME, ...o, face: 'calm', arms: { r: [[8, 6], [14, 0]], l: [[10, 6], [18, 0]] }, phase: 0.6 });
        const hd = tayNg(ME, mx, 896, 320, [14, 0], o);
        batCao(k, hd[0] - 10, hd[1] + 24, 0.4, { trung: false, ruoc: false, hanh: true });
        shade2(k, 0.3, [NHA_CUA, { x: 700, y: 600, r: 600 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < c3) { // cận: tay bà gạt bát cháo hành đi
      const g = tien(k, c2 + 0.2, 0.9);
      quay(k, [[c2, 960, 640, 1.35], [c3, 970, 650, 1.45]], () => {
        const { ctx, W } = k, dx = 70 * g;
        P(ctx, '#b8a888', 0, () => ctx.rect(-300, -300, W + 600, 1900));
        P(ctx, '#8a6a52', 0, () => ctx.rect(-300, 930, W + 600, 900));
        // tay mẹ bưng bát cháo hành (vẽ trước bát: ngón khuất sau thành bát)
        tayCan(k, 1390 + dx, 1250, 1135 + dx, 880, { w: 54, skin: ME.skin, sleeve: ME.top, cuff: 40, pose: 'grip', mirror: true, taper: 1.2 });
        tayCan(k, 620 + dx, 1250, 845 + dx, 880, { w: 54, skin: ME.skin, sleeve: ME.top, cuff: 40, pose: 'grip', taper: 1.2 });
        batCao(k, 990 + dx, 860, 1.7, { trung: false, ruoc: false, hanh: true });
        // mu bàn tay bà gạt nhẹ thành bát ra
        tayCan(k, 330, 200, lerp(760, 836, g), lerp(632, 646, g), { w: 64, skin: BA.skin, sleeve: BA.top, cuff: 70, old: true, pose: 'flat', taper: 1.15 });
        shade2(k, 0.26, [{ x: 960, y: 640, r: 820, warm: 1 }], { vig: 0.5 });
      });
      return;
    }
    // "Bà ăn cơm."
    quay(k, [[c3, 640, 640, 2.4], ['end', 640, 640, 2.6]], () => {
      nhaTrong(k, { time: 'day' });
      ch(k, 620, 890, 320, { ...BA, view: 'side', action: 'sit', face: 'calm', arms: 'hold', talk: noi(k, k.cue('q'), k.cue('end')), phase: 0.4 });
      shade2(k, 0.3, [NHA_CUA, { x: 640, y: 600, r: 500, warm: 1 }], { vig: 0.5 });
    });
    quote(k, 'Bà ăn cơm.', 'q', { size: 62 });
  },
};

export const s06 = {
  vx: 960,
  sfx: [['chime', ['a', 0.4], 0.3], ['creak', ['b', 0.9], 0.3], ['tick', ['c', 0.6], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) { // cận cái bát sành mẻ miệng xoay chậm
      const r = Math.sin(T(k) * 0.7) * 0.06;
      quay(k, [[0, 980, 560, 2.2], ['b', 960, 580, 2.6]], () => {
        const { ctx, W } = k;
        P(ctx, '#1e1610', 0, () => ctx.rect(-300, -300, W + 600, 1800));
        P(ctx, '#5a3c24', 0, () => ctx.rect(-300, 700, W + 600, 900));
        ctx.strokeStyle = 'rgba(30,18,8,0.4)'; ctx.lineWidth = 3; for (const yy of [730, 790, 860]) { ctx.beginPath(); ctx.moveTo(-300, yy); ctx.lineTo(W + 300, yy - 8); ctx.stroke(); }
        P(ctx, 'rgba(0,0,0,0.4)', 0, () => ctx.ellipse(960, 712, 190, 26, 0, 0, TAU));
        batSanh(k, 960, 712, 2.6, { rot: r });
        shade2(k, 0.5, [{ x: 900, y: 480, r: 620, warm: 1 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // bà đặt bát lên nóc chạn; mẹ với tay, bà lắc đầu
      const sh = Math.sin(T(k) * 9) * 10 * tien(k, k.cue('b', 1.4), 0.4) * (1 - tien(k, k.cue('c', -0.4), 0.3));
      quay(k, [['b', 780, 640, 1.42], ['c', 780, 650, 1.52]], () => {
        nhaTrong(k, { time: 'day', batTren: true });
        ch(k, 560, 896, 320, { ...ME, view: 'side', face: 'calm', arms: { r: [[13, -5], [29, -14]] }, phase: 0.6 });
        ch(k, 970, 890, 320, { ...BA, view: 'side', flip: true, face: 'calm', arms: 'down', tilt: sh, phase: 0.4 });
        shade2(k, 0.3, [NHA_CUA, { x: 860, y: 560, r: 620, warm: 1 }], { vig: 0.5 });
      });
      return;
    }
    // cận bát sành trên nóc chạn
    quay(k, [['c', 830, 520, 2.3], ['end', 825, 520, 2.75]], () => {
      nhaTrong(k, { time: 'day', batTren: true });
      shade2(k, 0.4, [{ x: 820, y: 460, r: 420, warm: 1 }], { vig: 0.6 });
    });
    quote(k, 'Vỡ thì không mua được cái khác.', k.cue('c', 1.5), { size: 56 });
  },
};

export const s07 = {
  vx: 960,
  sfx: [['owl', ['a', 0.4], 0.3], ['wind', ['a', 3], 0.25], ['creak', ['b', 0.1], 0.3], ['tick', ['c', 0.4], 0.25]],
  draw(k) {
    const a2 = k.cue('a', 3.6);
    if (k.t < a2) { // đêm: bà ngồi ở bậc cửa đến sáng
      quay(k, [[0, 900, 640, 1.2], [a2, 900, 660, 1.35]], () => {
        bacCua(k);
        ch(k, BAC.x, BAC.y, 320, { ...BA, action: 'sit', face: 'blank', arms: 'hold', phase: 0.4 });
        shade2(k, 0.62, [BAC_DEN], { vig: 0.6 });
      });
      tag(k, 'ĐÊM 14 THÁNG BA ÂM LỊCH', 'a');
      return;
    }
    if (k.t < k.cue('b')) { // cận: không thắp hương, không khóc, không nói gì
      quay(k, [[a2, 900, 690, 2.4], ['b', 900, 690, 2.7]], () => {
        bacCua(k);
        ch(k, BAC.x, BAC.y, 320, { ...BA, action: 'sit', face: 'blank', arms: 'hold', phase: 0.4 });
        shade2(k, 0.6, [BAC_DEN, { x: 900, y: 700, r: 320, warm: 1 }], { vig: 0.6 });
      });
      tag(k, 'ĐÊM 14 THÁNG BA ÂM LỊCH', -1);
      return;
    }
    if (k.t < k.cue('c')) { // mẹ ra hỏi — "Già rồi, khó ngủ."
      quay(k, [['b', 960, 660, 1.6], ['c', 960, 670, 1.7]], () => {
        bacCua(k);
        ch(k, 1080, 880, 320, { ...ME, view: 'side', flip: true, face: 'sad', arms: 'hold', talk: noi(k, k.cue('b', 0.1), k.cue('q', -0.2)), phase: 0.6 });
        ch(k, BAC.x, BAC.y, 320, { ...BA, action: 'sit', face: 'blank', arms: 'hold', talk: noi(k, k.cue('q'), k.cue('c')), phase: 0.4 });
        shade2(k, 0.6, [BAC_DEN], { vig: 0.6 });
      });
      quote(k, 'Già rồi, khó ngủ.', 'q', { size: 62 });
      return;
    }
    // sáng ra bà vẫn nhóm bếp, nấu cháo
    quay(k, [['c', 520, 680, 1.6], ['end', 520, 670, 1.75]], () => {
      nhaTrong(k, { time: 'day' });
      const o = { view: 'side', flip: true, action: 'sit' }, fan = Math.sin(T(k) * 9);
      ch(k, 590, 890, 320, { ...BA, ...o, face: 'calm', arms: { r: [[10, 6], [17, 8 + 2 * fan]] }, phase: 0.4 });
      const hd = tayNg(BA, 590, 890, 320, [17, 8 + 2 * fan], o);
      quatNan(k, hd[0], hd[1], 0.9, -1.2 + 0.25 * fan);
      shade2(k, 0.34, [NHA_CUA, { x: 440, y: 680, r: 440, warm: 1, flicker: 1 }], { vig: 0.5 });
    });
  },
};

export const s08 = {
  vx: 960,
  sfx: [['gong', ['a', 0.3], 0.3], ['wind', ['b', 0.2], 0.25], ['whoosh', ['c', 0.3], 0.35], ['whoosh', ['c', 1.6], 0.3], ['wind', ['d', 0.5], 0.3]],
  draw(k) {
    const a2 = k.cue('a', 2.8);
    if (k.t < a2) { // rằm tháng Bảy: nhà nào cũng bày mâm cúng trước cửa
      quay(k, [[0, 900, 560, 1.0], [a2, 960, 600, 1.08]], () => {
        ngo(k, { time: 'chieu' });
        mamCung(k, 560, 905, 0.85, { huong: 0.2 });
        mamCung(k, 990, 905, 1.0, { huong: 0.2 });
        mamCung(k, 1400, 905, 0.85, { huong: 0.2 });
        chieuNgo(k, 0.3);
      });
      tag(k, 'RẰM THÁNG BẢY', 'a');
      return;
    }
    if (k.t < k.cue('b')) { // lia qua từng món trên mâm cúng
      quay(k, [[a2, 790, 640, 2.0], ['b', 1075, 650, 2.0]], () => {
        ngo(k, { time: 'chieu' });
        mamCung(k, 960, 900, 1.6, { huong: 0.25 });
        chieuNgo(k, 0.3);
      });
      tag(k, 'RẰM THÁNG BẢY', -1);
      return;
    }
    if (k.t < k.cue('c')) { // bà nấu nồi cháo to cho cả ngõ
      quay(k, [['b', 1090, 660, 1.6], ['c', 1090, 670, 1.7]], () => {
        ngo(k, { time: 'chieu' });
        // nồi to, thấp (miệng nồi dưới cằm bà): nồi nhôm trên bếp than, kéo rộng ngang
        const { ctx } = k; ctx.save(); ctx.translate(985, 905); ctx.scale(1.18, 0.72); noiChao(k, 0, 0, 1); ctx.restore();
        const sw = Math.sin(T(k) * 3), o = { view: 'side', flip: true }, [arms, hd] = voi(BA, 1185, 902, 336, o, [1100 + 6 * sw, 776]);
        ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(hd[0], hd[1]); ctx.lineTo(1030 + 16 * sw, 754); ctx.stroke(); ctx.strokeStyle = '#b8bec4'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); // cán muôi cắm vào nồi cháo
        ch(k, 1185, 902, 336, { ...BA, ...o, face: 'calm', arms, phase: 0.4 });
        chieuNgo(k, 0.3);
      });
      return;
    }
    if (k.t < k.cue('d')) { // hương tàn, lũ trẻ ùa vào giật
      const g = tien(k, k.cue('c', 1.4), 2.6, 'out'), u = tien(k, k.cue('c', 0.3), 1.8, 'linear');
      quay(k, [['c', 990, 640, 1.15], ['d', 990, 660, 1.25]], () => {
        ngo(k, { time: 'chieu' });
        ch(k, 760, 898, 340, { ...BO, view: 'side', face: 'calm', arms: k.t < k.cue('c', 1.2) ? 'raise' : 'down', talk: noi(k, k.cue('c', 0.2), k.cue('c', 1.0), 0.8), phase: 0.3 });
        mamCung(k, 990, 905, 1.0, { huong: 1, giat: g });
        const kid = (Pr, x0, x1, y, h, flip, ph) => { const x = lerp(x0, x1, u), o = { view: 'side', flip, action: u < 1 ? 'walk' : 'stand' }; ch(k, x, y, h, { ...Pr, ...o, face: 'happy', arms: u < 1 ? 'down' : { r: [[9, -4], [19, -10 + 4 * Math.sin(T(k) * 7 + ph)]] }, lean: u < 1 ? 6 : 10, phase: ph }); };
        kid(KID_A, 560, 850, 908, 255, false, 0.2);
        kid(KID_D, 470, 790, 912, 245, false, 1.1);
        kid(KID_C, 1440, 1140, 906, 250, true, 0.6);
        kid(KID_E, 1560, 1210, 912, 225, true, 1.6);
        keoRoi(k, 990, 340, 760, 905, 5, g);
        chieuNgo(k, 0.36);
      });
      return;
    }
    const d2 = k.cue('d', 3.0);
    if (k.t < d2) { // người lớn bưng bát cháo cúng ra gốc cây bờ kênh
      quay(k, [['d', 1640, 640, 1.4], [d2, 1650, 650, 1.5]], () => {
        ngo(k, { time: 'chieu' });
        gocCay(k, 1760, 905, 1.0);
        const o = { view: 'side', lean: 12 }, [arms, hd] = voi(HANG_XOM, 1580, 904, 320, o, [1680, 820]);
        ch(k, 1580, 904, 320, { ...HANG_XOM, ...o, face: 'calm', arms, phase: 0.5 });
        k.group({ x: hd[0] + 4, y: hd[1] + 20, r: 0.2 }, () => batTrang(k, 0, 0, 0.4, { chao: 1 }));
        chieuNgo(k, 0.38);
      });
      return;
    }
    // cận: bát cháo nghiêng, cháo đổ xuống gốc cây — "phần ấy là của họ"
    const n = tien(k, d2 + 0.2, 1.4);
    quay(k, [[d2, 960, 560, 1.0], ['end', 960, 590, 1.1]], () => {
      const { ctx, W } = k, t = T(k);
      P(ctx, '#4a5048', 0, () => ctx.rect(-300, -300, W + 600, 1600));
      P(ctx, '#6a5a44', 0, () => ctx.rect(-300, 800, W + 600, 900));
      gocCay(k, 1230, 870, 1.25, { uot: n > 0.5 });
      const bx = 930, by = 520, ang = lerp(0, 1.15, n), ca = Math.cos(ang), sa = Math.sin(ang);
      const lip = [bx + 87 * ca + 44 * sa, by + 87 * sa - 44 * ca], fy = 872; // mép bát thấp nhất → dòng cháo rơi xuống gốc cây
      if (n > 0.3) {
        const w0 = 14 * cl((n - 0.3) * 3);
        P(ctx, '#f2eee2', 2, () => { ctx.moveTo(lip[0] - w0, lip[1]); ctx.bezierCurveTo(lip[0] + 10 + Math.sin(t * 4) * 4, lip[1] + 90, lip[0] + 22, fy - 120, lip[0] + 26 - w0 * 0.4, fy); ctx.lineTo(lip[0] + 26 + w0 * 0.4, fy); ctx.bezierCurveTo(lip[0] + 30, fy - 120, lip[0] + 18, lip[1] + 90, lip[0] + w0, lip[1]); ctx.closePath(); });
        P(ctx, '#ece6d6', 2, () => ctx.ellipse(lip[0] + 26, fy + 2, 40 * cl(n * 1.5), 9, 0, 0, TAU)); // vũng cháo dưới gốc
      }
      tayCan(k, 120, 980, 790, 610, { w: 62, skin: HANG_XOM.skin, sleeve: HANG_XOM.top, cuff: 60, pose: 'grip', taper: 1.2 });
      k.group({ x: bx, y: by, r: ang }, () => batTrang(k, 0, 40, 1.4, { chao: lerp(1, 0.15, n) }));
      tayCan(k, 160, 60, 760, 400, { w: 62, skin: HANG_XOM.skin, sleeve: HANG_XOM.top, cuff: 60, pose: 'grip', mirror: true, taper: 1.2 });
      chieuNgo(k, 0.36);
    });
    quote(k, 'Cô hồn đói lâu rồi, phần ấy là của họ.', k.cue('d', 3.3), { color: AMBER, size: 56 });
  },
};
