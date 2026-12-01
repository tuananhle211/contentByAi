// Hình chương 6 "Bát Cháo Năm Ất Dậu" + kết (s32–s41) + poster tập sau / mời đăng ký (artNext, artSub) — Cúng Cô Hồn.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay() (như tập 172): phụ đề cứng nằm ở y ≈ 975–1035 của dải hình,
// nên người / đồ vật chính luôn được soi lên trên y ≈ 940 của dải hình.
// HỒI TƯỞNG 1945 (s32–s36): vẽ màu thường rồi cold(k) sau shade. LUẬT TRẺ EM: Nhài và Tí chỉ ở xa, từ sau lưng, nhỏ,
// hoặc chỉ thấy đồ vật / bàn tay. Không người nằm, không xác, không cái chết trên hình.
import { shade, cold, quote, tag, chapter, oil, dust } from '/channel/nhan-gian.js';
import { doll } from '/channel/nhan-gian-doll.js';
import {
  AMBER, COLD, BA, BA_70, NHAI_45, TI, TOI_18, TOI_39, KID_A, KID_B, KID_C,
  ch, lie, tayCan, vaKeO, beAoNau, batSanh, batTrang, gheDau, khanKeO, mamCung, hangChao,
  duongLang45, chaoThi45, CHAO45, tuongGach45, dem45, DEM45, DEM45_DEN, buongBa, BUONG_DEN, ngo, NGO, NGO_DEN, dk,
} from './chung.js';

// ---------- máy quay + hàm phụ (chép từ 172/hinh-1.js) ----------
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

// Nền phụ: lấp phần thế giới dưới y0 (nền cached() chỉ phủ tới y 1080; soi() hạ máy quay có thể lộ mép dưới).
const nen = (k, c, y0 = 1000) => { k.ctx.fillStyle = c; k.ctx.fillRect(-300, y0, 2520, 1000); };

// ---------- búp bê: tay với, bàn tay, chân ngồi, nhìn từ sau lưng ----------
const KB = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
const KW = { man: 15.5, woman: 14, kid: 13, old: 14.5 };
// Tay búp bê nhìn nghiêng với tới điểm thế giới → o.arms cho ch() (chép từ tập 165/168/172).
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
// Hai chân người ngồi nhìn nghiêng (ch(..., { action: 'sit' | 'kneel' }) không vẽ chân). Vẽ TRƯỚC thân.
// o.mode 'sit' (đùi ngang, cẳng chân thả tới o.floor) | 'squat' (ngồi xổm / ngồi bó gối) | 'kneel' (quỳ) · o.flip.
function chanNgoi(k, x, y, h, Pr, o = {}) {
  const kind = Pr.kind ?? 'man', [body, r0] = KB[kind], s = h / (body + r0 * 1.9 + 2), d = o.flip ? -1 : 1, B = body * s, lw = 1.15 * s, w = KW[kind] * 0.8 * s;
  const mode = o.mode ?? 'sit', fy = o.floor ?? y, { ctx } = k;
  const hip = [x + d * 0.06 * B, y - 0.12 * B];
  const knee = mode === 'squat' ? [x + d * 0.44 * B, y - 0.46 * B] : mode === 'kneel' ? [x + d * 0.42 * B, y - 0.05 * B] : [x + d * 0.5 * B, y - 0.1 * B];
  const foot = mode === 'squat' ? [x + d * 0.42 * B, y - 0.04 * B] : mode === 'kneel' ? [x - d * 0.24 * B, y - 0.05 * B] : [x + d * 0.53 * B, fy - 0.04 * B];
  const pants = Pr.pants ?? '#3a3430', skin = Pr.skin ?? '#ecc8a4', shoe = Pr.shoes ?? skin;
  const leg = (off, dark) => {
    const q = (p) => [p[0] - d * off * B, p[1] - off * 0.4 * B];
    const a = q(hip), b = q(knee), c = q(foot), col = dark ? dk(pants, 0.25) : pants;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.strokeStyle = LINE; ctx.lineWidth = w + lw * 2; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
    if (Pr.roll) { const m = [lerp(b[0], c[0], 0.5), lerp(b[1], c[1], 0.5)]; ctx.beginPath(); ctx.moveTo(...m); ctx.lineTo(...c); ctx.strokeStyle = LINE; ctx.lineWidth = w * 0.8 + lw * 2; ctx.stroke(); ctx.strokeStyle = dark ? dk(skin, 0.2) : skin; ctx.lineWidth = w * 0.8; ctx.stroke(); }
    P(ctx, dark ? dk(shoe, 0.2) : shoe, lw, () => ctx.ellipse(c[0] + d * 0.07 * B, c[1] + 0.02 * B, 0.12 * B, 0.05 * B, 0, 0, TAU));
  };
  leg(0.07, true); leg(0, false);
}
// Người nhìn từ sau lưng: búp bê nhìn thẳng rồi phủ tóc kín mặt (gáy) — như lung() tập 168, tính cả nhún/lắc khi đi.
function lung(k, x, y, h, Pr, o = {}) {
  const kind = Pr.kind ?? 'man', [body, r0] = KB[kind], s = h / (body + r0 * 1.9 + 2), D = Math.PI / 180;
  const act = o.action ?? 'stand', ph = act === 'walk' ? x / s / 18 : 0;
  const info = ch(k, x, y, h, { ...Pr, topStyle: 'lung', view: 'front', face: 'calm', arms: o.arms ?? 'down', action: act, lean: o.lean, hat: null, vw: o.vw ?? 0, alpha: o.alpha, phase: o.phase, shadow: o.shadow });
  const bob = act === 'walk' ? -Math.abs(Math.sin(ph * Math.PI)) * 2.2 : Math.sin(T(k) * 1.7 + (o.phase ?? 0)) * 0.35;
  const th = (act === 'walk' ? Math.sin(ph * Math.PI) * 3 * D : 0) + (o.lean ?? 0) * D + (kind === 'old' ? 4 * D : 0);
  const cut = act === 'sit' ? body * 0.32 : act === 'kneel' ? body * 0.28 : 0, hy = -body - r0 * 0.78;
  const hx = x - s * hy * Math.sin(th), hyw = y + s * (hy * Math.cos(th) + bob + cut), r = r0 * s, lw = 1.15 * s, hc = Pr.hairColor ?? '#1e1610';
  const { ctx } = k; ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  ctx.translate(hx, hyw); ctx.rotate(th);
  const head = () => { ctx.moveTo(-r, 0); ctx.bezierCurveTo(-r, -r * 1.32, r, -r * 1.32, r, 0); ctx.bezierCurveTo(r, r * 0.78, r * 0.55, r * 0.98, 0, r * 0.98); ctx.bezierCurveTo(-r * 0.55, r * 0.98, -r, r * 0.78, -r, 0); ctx.closePath(); };
  const ngan = Pr.hair === 'buzz' || Pr.hair === 'short';
  if (ngan) { // tóc ngắn: cả đầu màu da (che mặt), chỏm tóc phủ xuống gần gáy
    P(ctx, dk(Pr.skin ?? '#c89a74', 0.12), lw, head);
    P(ctx, hc, lw, () => { ctx.moveTo(-r * 1.01, 0.2 * r); ctx.bezierCurveTo(-r, -r * 1.32, r, -r * 1.32, r * 1.01, 0.2 * r); ctx.bezierCurveTo(r * 0.92, r * 0.62, r * 0.5, r * 0.78, 0, r * 0.8); ctx.bezierCurveTo(-r * 0.5, r * 0.78, -r * 0.92, r * 0.62, -r * 1.01, 0.2 * r); ctx.closePath(); });
  } else P(ctx, hc, lw, head);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = lw * 0.7;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * r * 0.28, -r * 0.9); ctx.quadraticCurveTo(i * r * 0.34, 0, i * r * 0.22, r * 0.5); ctx.stroke(); }
  ctx.restore();
  return info;
}

// ---------- bàn tay cận cảnh cầm đồ (hệ toạ độ của tayCan: cổ tay (0, 0), dọc cánh tay là +x, đơn vị w 60) ----------
// Vẽ fn(ctx) trong hệ toạ độ bàn tay (vẽ TRƯỚC tayCan để ngón tay nắm phủ lên cán).
function trongTay(k, x0, y0, x1, y1, o, fn) { const { ctx } = k, u = (o.w ?? 60) / 60, a = Math.atan2(y1 - y0, x1 - x0); ctx.save(); ctx.translate(x1, y1); ctx.rotate(a); ctx.scale(u, o.mirror ? -u : u); fn(ctx); ctx.restore(); }
// Điểm (lx, ly) trong bàn tay → toạ độ thế giới.
function diemTay(x0, y0, x1, y1, o, lx, ly) { const u = (o.w ?? 60) / 60, a = Math.atan2(y1 - y0, x1 - x0), c = Math.cos(a), s = Math.sin(a), yy = (o.mirror ? -1 : 1) * ly * u, xx = lx * u; return [x1 + xx * c - yy * s, y1 + xx * s + yy * c]; }
// Đặt cánh tay theo góc a sao cho điểm (lx, ly) của bàn tay rơi đúng (tx, ty) → [x0, y0, x1, y1] cho tayCan (vai lùi xa L px).
function datTay(tx, ty, a, o, lx, ly, L = 700) { const u = (o.w ?? 60) / 60, c = Math.cos(a), s = Math.sin(a), yy = (o.mirror ? -1 : 1) * ly * u, xx = lx * u; const x1 = tx - (xx * c - yy * s), y1 = ty - (xx * s + yy * c); return [x1 - c * L, y1 - s * L, x1, y1]; }
// Con dao nhỏ cán gỗ (trong bàn tay nắm): lưỡi chĩa theo cánh tay, mũi ở (232, 30).
function daoTay(ctx) {
  P(ctx, '#6a4a2a', 2.5, () => ctx.roundRect(30, 10, 96, 24, 8));
  P(ctx, '#8a8e92', 2.5, () => { ctx.moveTo(118, 12); ctx.lineTo(196, 16); ctx.quadraticCurveTo(222, 22, 232, 30); ctx.quadraticCurveTo(200, 34, 118, 34); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(124, 18); ctx.lineTo(196, 20); ctx.stroke();
}
// Thìa nhôm (trong bàn tay nắm): cán dọc theo tay, lòng thìa ở (250, 24). o.chao: lòng thìa có cháo.
function thiaTay(ctx, o = {}) {
  P(ctx, '#b8bec4', 2.5, () => ctx.roundRect(46, 15, 180, 11, 5));
  P(ctx, '#c8ced4', 3, () => ctx.ellipse(252, 24, 38, 21, 0, 0, TAU));
  if (o.chao) { P(ctx, '#f2eee2', 0, () => ctx.ellipse(254, 24, 28, 14, 0, 0, TAU)); ctx.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) ctx.fillRect(240 + i * 6, 20 + (i % 2) * 6, 3, 2); }
  else P(ctx, 'rgba(255,255,255,0.45)', 0, () => ctx.ellipse(246, 18, 14, 6, 0, 0, TAU));
}
// Muôi: cán từ (sx, sy) tới chỗ nối (ex, ey); gáo nghiêng (tilt rad, âm = mép trái chúc xuống). o.kim muôi inox, o.chao.
// Trả toạ độ mép rót của gáo.
function muoi(k, sx, sy, ex, ey, o = {}) {
  const { ctx } = k, s = o.s ?? 1, tilt = o.tilt ?? 0;
  ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey);
  ctx.strokeStyle = LINE; ctx.lineWidth = 15 * s + 7; ctx.stroke(); ctx.strokeStyle = o.kim ? '#a8aeb4' : '#8a6a3a'; ctx.lineWidth = 15 * s; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(lerp(sx, ex, 0.15), lerp(sy, ey, 0.15) - 3 * s); ctx.lineTo(lerp(sx, ex, 0.9), lerp(sy, ey, 0.9) - 3 * s); ctx.stroke();
  ctx.save(); ctx.translate(ex, ey); ctx.rotate(tilt); ctx.scale(s, s);
  P(ctx, o.kim ? '#9aa0a6' : '#5a3a1e', 3, () => { ctx.moveTo(-104, 0); ctx.bezierCurveTo(-102, 66, 2, 66, 4, 0); ctx.closePath(); });
  P(ctx, 'rgba(255,255,255,0.18)', 0, () => ctx.ellipse(-70, 26, 10, 18, 0.5, 0, TAU));
  P(ctx, o.kim ? '#c8ced4' : '#7a5230', 3, () => ctx.ellipse(-50, 0, 54, 13, 0, 0, TAU));
  if (o.chao) P(ctx, '#e8e2d0', 0, () => ctx.ellipse(-50, 1, 45, 9, 0, 0, TAU));
  ctx.restore();
  const c = Math.cos(tilt), sn = Math.sin(tilt); return [ex - 104 * c * s, ey - 104 * sn * s];
}
// Dòng cháo rót từ (x0, y0) xuống (x1, y1); a độ hiện, w bề dày, o.loang (cháo loãng, trong hơn).
function dongChao(k, x0, y0, x1, y1, a = 1, w = 9, loang = false) {
  if (a <= 0) return; const { ctx } = k, t = T(k);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); for (let i = 1; i <= 12; i++) { const u = i / 12; ctx.lineTo(lerp(x0, x1, Math.sqrt(u)) + Math.sin(t * 9 + u * 7) * 1.6 * u, lerp(y0, y1, u)); }
  ctx.strokeStyle = loang ? 'rgba(224,220,204,0.8)' : 'rgba(240,236,222,0.95)'; ctx.lineWidth = w; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = w * 0.3; ctx.stroke();
  ctx.strokeStyle = 'rgba(240,236,224,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x1, y1, 16 + 5 * Math.sin(t * 8), 5, 0, 0, TAU); ctx.stroke();
  ctx.restore();
}
// Hơi nóng bốc từ (x, y), cao h; lean > 0: bị thổi dạt sang phải, < 0 sang trái.
function hoi(k, x, y, h, a = 0.45, lean = 0, n = 3) {
  if (k.still) return; const { ctx } = k, t = T(k);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(240,240,236,${a})`; ctx.lineWidth = Math.max(2.5, h * 0.035);
  for (let i = 0; i < n; i++) { ctx.beginPath(); for (let j = 0; j <= 12; j++) { const u = j / 12, yy = y - u * h, xx = x + (i - (n - 1) / 2) * h * 0.14 + Math.sin(t * 2 + u * 5 + i) * h * 0.05 + lean * u * u * h; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
}

// ---------- đồ vật riêng chương ----------
// BÁT SÀNH NHÌN CHẾCH TỪ TRÊN (cận cảnh, thấy mức cháo trong lòng bát): (x, y) = tâm miệng bát; rộng ~300·s.
// o.lv 0..1 mức cháo (1 = đầy, 0 = cạn) · o.loang cháo loãng · o.sach bát sạch · o.hot hơi nóng · o.rot nghiêng · o.dk tối.
function batNhin(k, x, y, s = 1, o = {}) {
  const { ctx } = k, lv = cl(o.lv ?? 0), d = o.dk ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  P(ctx, dk('#8a7244', d), 3, () => ctx.ellipse(0, 116, 54, 14, 0, 0, TAU));
  P(ctx, dk('#cdb47c', d), 3.5, () => { ctx.moveTo(-150, 0); ctx.bezierCurveTo(-148, 74, -86, 120, 0, 120); ctx.bezierCurveTo(86, 120, 148, 74, 150, 0); ctx.closePath(); });
  P(ctx, 'rgba(110,86,46,0.35)', 0, () => { ctx.moveTo(40, 116); ctx.bezierCurveTo(110, 98, 146, 52, 150, 0); ctx.lineTo(122, 30); ctx.bezierCurveTo(104, 76, 74, 100, 40, 116); ctx.closePath(); });
  P(ctx, 'rgba(255,240,200,0.25)', 0, () => ctx.ellipse(-96, 56, 14, 30, 0.7, 0, TAU));
  ctx.strokeStyle = dk('#8a7040', d); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-140, 42); ctx.quadraticCurveTo(0, 80, 140, 42); ctx.stroke();
  const ig = ctx.createLinearGradient(0, -78, 0, 78); ig.addColorStop(0, dk('#6e5a34', d)); ig.addColorStop(0.55, dk('#b89c62', d)); ig.addColorStop(1, dk('#d2ba84', d));
  P(ctx, ig, 0, () => ctx.ellipse(0, 0, 142, 74, 0, 0, TAU));
  P(ctx, dk('#9a845a', d), 0, () => ctx.ellipse(0, 28, 56, 24, 0, 0, TAU));
  if (lv > 0.01) {
    const f = 0.4 + 0.6 * lv, cy = 28 * (1 - lv);
    P(ctx, o.loang ? 'rgba(226,222,206,0.86)' : dk('#efe9d8', d), 0, () => ctx.ellipse(0, cy, 136 * f, 70 * f, 0, 0, TAU));
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(-16 * f, cy - 12 * f, 70 * f, 26 * f, 0, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i < 14; i++) { const a = R(k, i + 700) * TAU, r = Math.sqrt(R(k, i + 720)); ctx.fillRect(Math.cos(a) * r * 110 * f, cy + Math.sin(a) * r * 52 * f, 3, 2); }
  } else if (o.sach) { ctx.strokeStyle = 'rgba(240,234,214,0.4)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(-8, 20, 72, 28, 0.1, 0.4, 2.4); ctx.stroke(); }
  ctx.fillStyle = dk('#dcc690', d); ctx.beginPath(); ctx.ellipse(0, 0, 150, 80, 0, 0, TAU); ctx.ellipse(0, 0, 142, 74, 0, TAU, 0, true); ctx.fill('evenodd');
  ctx.strokeStyle = LINE; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(0, 0, 150, 80, 0, 0, TAU); ctx.stroke();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(44,31,23,0.6)'; ctx.beginPath(); ctx.ellipse(0, 0, 142, 74, 0, 0, TAU); ctx.stroke();
  const pt = (a, r) => [Math.cos(a) * 150 * r, Math.sin(a) * 80 * r];
  P(ctx, dk('#6e5630', d), 2.2, () => { const p = [pt(-0.9, 1.01), pt(-0.66, 1.01), pt(-0.71, 0.9), pt(-0.83, 0.9)]; ctx.moveTo(...p[0]); p.slice(1).forEach((q) => ctx.lineTo(...q)); ctx.closePath(); }); // chỗ mẻ
  ctx.restore();
  if (o.hot) hoi(k, x, y - 10 * s, 150 * s, 0.4 * o.hot);
}
// Hai bàn tay trẻ con đỡ hai bên bát (nhìn từ phía sau người bưng: thấy mu bàn tay). (bx, by) = tâm miệng batNhin cỡ s.
const TAY_NHAI = { w: 46, skin: NHAI_45.skin, sleeve: NHAI_45.top, cuff: 40, pose: 'flat', taper: 1.4 };
function tayBung(k, bx, by, s) {
  const oL = { ...TAY_NHAI }, oR = { ...TAY_NHAI, mirror: true };
  const L = datTay(bx - 112 * s, by + 70 * s, -0.78, oL, 140, 0, 520), Rr = datTay(bx + 112 * s, by + 70 * s, -Math.PI + 0.78, oR, 140, 0, 520);
  tayCan(k, ...L, oL); tayCan(k, ...Rr, oR);
}
// Đèn dầu đã tắt (bóng đèn, bấc đen, một sợi khói mảnh). (x, y) = đáy.
function denTat(k, x, y, s = 1) {
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#8a5a2a', 3, () => { ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(22, -14); ctx.lineTo(-22, -14); ctx.closePath(); });
  P(ctx, '#a8732f', 3, () => ctx.ellipse(0, -34, 40, 24, 0, 0, TAU));
  P(ctx, '#6b4420', 3, () => ctx.rect(-16, -66, 32, 10));
  P(ctx, '#1e1610', 0, () => ctx.rect(-3, -80, 6, 14));
  P(ctx, 'rgba(230,222,206,0.12)', 2.5, () => { ctx.moveTo(-14, -66); ctx.bezierCurveTo(-40, -86, -36, -120, -12, -138); ctx.lineTo(-14, -156); ctx.lineTo(14, -156); ctx.lineTo(12, -138); ctx.bezierCurveTo(36, -120, 40, -86, 14, -66); ctx.closePath(); }, 'rgba(220,214,200,0.6)');
  if (!k.still) { ctx.strokeStyle = 'rgba(210,210,210,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j <= 14; j++) { const yy = -84 - j * 12, xx = Math.sin(t * 1.2 + j * 0.45) * (2 + j * 0.9); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
}
// Guốc mộc nhìn nghiêng (đế gỗ + quai cao su cũ). (x, y) = giữa đáy.
function guoc(k, x, y, s = 1, flip = false) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s * (flip ? -1 : 1), s);
  P(ctx, 'rgba(0,0,0,0.25)', 0, () => ctx.ellipse(0, 2, 66, 6, 0, 0, TAU));
  P(ctx, '#7a5a34', 2.5, () => { ctx.moveTo(-60, 0); ctx.lineTo(-60, -12); ctx.quadraticCurveTo(-58, -20, -50, -20); ctx.lineTo(56, -20); ctx.quadraticCurveTo(66, -18, 62, -8); ctx.lineTo(58, 0); ctx.closePath(); });
  P(ctx, '#a8824e', 2.5, () => ctx.roundRect(-58, -26, 118, 8, 3));
  ctx.strokeStyle = 'rgba(40,24,10,0.4)'; ctx.lineWidth = 1.5; for (const xx of [-36, -8, 22]) { ctx.beginPath(); ctx.moveTo(xx, -18); ctx.lineTo(xx + 10, -4); ctx.stroke(); }
  ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(12, -24); ctx.bezierCurveTo(16, -54, 46, -54, 52, -24); ctx.stroke();
  ctx.strokeStyle = '#2e2620'; ctx.lineWidth = 6; ctx.stroke();
  ctx.restore();
}
// Nón lá nhìn nghiêng, (x, y) = tâm vành; rot nghiêng; o.rach chỗ rách.
function nonLa(k, x, y, s = 1, rot = 0, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const cone = () => { ctx.moveTo(-112, 0); ctx.quadraticCurveTo(-42, -40, 0, -100); ctx.quadraticCurveTo(42, -40, 112, 0); ctx.quadraticCurveTo(0, 22, -112, 0); ctx.closePath(); };
  P(ctx, '#c4b07c', 3, cone);
  ctx.save(); ctx.beginPath(); cone(); ctx.clip();
  ctx.strokeStyle = 'rgba(110,90,50,0.45)'; ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { const f = i / 6; ctx.beginPath(); ctx.moveTo(-112 * f, -100 * (1 - f) + 4); ctx.quadraticCurveTo(0, -100 * (1 - f) + 22 * f, 112 * f, -100 * (1 - f) + 4); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(110,90,50,0.3)'; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(0, -100); ctx.lineTo(i * 26, 14); ctx.stroke(); }
  if (o.rach) P(ctx, '#2a1e14', 2, () => { ctx.moveTo(30, -40); ctx.lineTo(52, -34); ctx.lineTo(46, -18); ctx.lineTo(58, -10); ctx.lineTo(32, -12); ctx.closePath(); });
  ctx.restore();
  ctx.strokeStyle = '#8a7444'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 4, 112, 12, 0, 0, Math.PI); ctx.stroke();
  ctx.restore();
}
// Nón lá treo trên vách, nhìn từ đỉnh (vòng tròn đồng tâm), quai thõng xuống. (x, y) = đỉnh nón.
function nonTreo(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(0,0,0,0.22)', 0, () => ctx.arc(8, 10, 108, 0, TAU));
  P(ctx, '#c4b07c', 3, () => ctx.arc(0, 0, 106, 0, TAU));
  ctx.strokeStyle = 'rgba(110,90,50,0.45)'; ctx.lineWidth = 2; for (const r of [88, 70, 52, 34, 16]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(110,90,50,0.3)'; for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 10, Math.sin(a) * 10); ctx.lineTo(Math.cos(a) * 104, Math.sin(a) * 104); ctx.stroke(); }
  P(ctx, '#2a1e14', 2, () => { ctx.moveTo(-60, 30); ctx.lineTo(-34, 44); ctx.lineTo(-48, 62); ctx.lineTo(-70, 52); ctx.closePath(); }); // rách
  ctx.strokeStyle = '#5a3a2a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-40, 6); ctx.quadraticCurveTo(0, 150, 40, 6); ctx.stroke(); // quai
  P(ctx, '#3a3a3a', 1.5, () => ctx.arc(0, 0, 5, 0, TAU)); // đinh
  ctx.restore();
}
// Cây trơ lá. (x, y) = gốc, cao h.
function cayTroi(k, x, y, h, seed = 0) {
  const { ctx } = k; ctx.strokeStyle = '#3a3028'; ctx.lineCap = 'round';
  ctx.lineWidth = h * 0.05; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + h * 0.04, y - h * 0.5, x + h * 0.02, y - h); ctx.stroke();
  for (let b = 0; b < 7; b++) { const t0 = 0.35 + b * 0.09, sx = x + h * 0.03, sy = y - h * t0, sg = (b + seed) % 2 ? 1 : -1, len = h * (0.34 - b * 0.03); ctx.lineWidth = h * 0.016; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + sg * len * 0.5, sy - len * 0.2, sx + sg * len, sy - len * 0.55); ctx.stroke(); ctx.lineWidth = h * 0.008; ctx.beginPath(); ctx.moveTo(sx + sg * len * 0.6, sy - len * 0.3); ctx.lineTo(sx + sg * len * 0.8, sy - len * 0.8); ctx.stroke(); }
}
// NHÀ TRANH XƠ XÁC (vách đất, mái rạ thủng, tua rua): (x, y) = giữa chân tường; rộng ~620·s.
function nhaTranh(k, x, y, s = 1) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#8a6a48', 3, () => ctx.rect(-240, -200, 480, 200));
  ctx.fillStyle = 'rgba(60,40,20,0.18)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(-220 + R(k, i + 40) * 440, -180 + R(k, i + 60) * 170, 18 + R(k, i + 80) * 26, 8 + R(k, i + 90) * 8, 0, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgba(40,26,14,0.55)'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) { const cx = -210 + R(k, i + 100) * 420, cy = -170 + R(k, i + 110) * 110; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 10, cy + 18); ctx.lineTo(cx + 4, cy + 34); ctx.lineTo(cx + 14, cy + 50); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(210,180,120,0.35)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 30; i++) { const cx = -225 + R(k, i + 130) * 450, cy = -190 + R(k, i + 170) * 180, a = R(k, i + 210) * 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 10, cy + Math.sin(a) * 10); ctx.stroke(); }
  P(ctx, '#120c08', 3, () => ctx.rect(-58, -172, 116, 172));
  for (const sx of [-64, 56]) P(ctx, '#6a5232', 2.5, () => ctx.rect(sx, -178, 8, 178));
  P(ctx, '#6a5232', 2.5, () => ctx.rect(-68, -186, 136, 10));
  P(ctx, '#140e0a', 2.5, () => ctx.rect(120, -150, 76, 56));
  ctx.strokeStyle = '#7a6038'; ctx.lineWidth = 4; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(120 + i * 15.2, -150); ctx.lineTo(120 + i * 15.2, -94); ctx.stroke(); }
  const roof = () => { ctx.moveTo(-310, -176); ctx.lineTo(-180, -340); ctx.lineTo(180, -340); ctx.lineTo(310, -176); ctx.quadraticCurveTo(0, -160, -310, -176); ctx.closePath(); };
  P(ctx, '#8a764a', 3.5, roof);
  ctx.save(); ctx.beginPath(); roof(); ctx.clip();
  ctx.strokeStyle = 'rgba(60,46,24,0.45)'; ctx.lineWidth = 2;
  for (let i = 0; i < 80; i++) { const vy = -334 + R(k, i + 320) * 150, half = 180 + ((vy + 340) / 164) * 130, sx = (R(k, i + 240) - 0.5) * 2 * half; ctx.beginPath(); ctx.moveTo(sx, vy); ctx.lineTo(sx * 1.06, vy + 24); ctx.stroke(); }
  ctx.fillStyle = 'rgba(30,22,12,0.55)'; ctx.beginPath(); ctx.ellipse(96, -278, 48, 15, 0.2, 0, TAU); ctx.fill(); // chỗ mái thủng
  ctx.fillStyle = 'rgba(30,22,12,0.3)'; ctx.beginPath(); ctx.ellipse(-150, -220, 40, 10, -0.2, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#6e5c36'; ctx.lineWidth = 3;
  for (let i = 0; i <= 46; i++) { const sx = -306 + i * 13.3, tt = (sx + 310) / 620, sy = -176 + 32 * tt * (1 - tt); ctx.beginPath(); ctx.moveTo(sx, sy - 2); ctx.lineTo(sx + (R(k, i + 400) - 0.5) * 10, sy + 8 + R(k, i + 450) * 26); ctx.stroke(); }
  P(ctx, '#5e4e30', 3, () => ctx.roundRect(-196, -352, 392, 18, 6));
  P(ctx, '#7a6448', 2.5, () => ctx.rect(-82, -8, 164, 12));
  ctx.restore();
}
// Xóm 1945: trời xám, rặng tre xa, sân đất khô nứt, nhà tranh giữa sân, hai cây trơ lá.
function xom45(k) {
  const { ctx, W } = k;
  const g = ctx.createLinearGradient(0, -300, 0, 700); g.addColorStop(0, '#7e8288'); g.addColorStop(1, '#c4beae'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1000);
  ctx.fillStyle = '#5e6658'; for (let i = 0; i < 28; i++) { const x = -260 + i * 92 + R(k, i + 500) * 30, hh = 90 + R(k, i + 530) * 90; ctx.beginPath(); ctx.ellipse(x, 640 - hh * 0.45, 64, hh * 0.6, 0, 0, TAU); ctx.fill(); }
  ctx.fillRect(-300, 620, W + 600, 50);
  P(ctx, '#9a8a68', 0, () => ctx.rect(-300, 660, W + 600, 1200));
  ctx.strokeStyle = 'rgba(70,56,36,0.5)'; ctx.lineWidth = 2; for (let i = 0; i < 36; i++) { const x = R(k, i + 560) * W, y = 700 + R(k, i + 600) * 360; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26, y + 8); ctx.lineTo(x + 46, y - 5); ctx.stroke(); }
  cayTroi(k, 540, 860, 420, 0); cayTroi(k, 1430, 830, 360, 1);
  // rào tre đổ nghiêng bên phải
  ctx.strokeStyle = '#5a4a30'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 7; i++) { const x = 1260 + i * 26; ctx.beginPath(); ctx.moveTo(x, 860); ctx.lineTo(x + 18 + i * 3, 760 + R(k, i + 640) * 30); ctx.stroke(); }
  ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1250, 820); ctx.lineTo(1450, 800); ctx.stroke();
  nhaTranh(k, 960, 840, 1.0);
}
// Cận bậc cửa nhà tranh: vách đất, lòng cửa tối, bậc đất; hai đôi guốc mộc + hai chiếc nón của bố mẹ để lại.
function cuaTranh(k) {
  const { ctx, W } = k;
  P(ctx, '#8a6a48', 0, () => ctx.rect(-300, -300, W + 600, 1200));
  ctx.fillStyle = 'rgba(60,40,20,0.16)'; for (let i = 0; i < 22; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 660) * W, 120 + R(k, i + 690) * 700, 40 + R(k, i + 720) * 50, 16 + R(k, i + 740) * 14, 0, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgba(40,26,14,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 10; i++) { const cx = 300 + R(k, i + 760) * 1300, cy = 200 + R(k, i + 780) * 500; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 16, cy + 30); ctx.lineTo(cx + 6, cy + 58); ctx.lineTo(cx + 22, cy + 84); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(210,180,120,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 60; i++) { const cx = 300 + R(k, i + 800) * 1320, cy = 150 + R(k, i + 860) * 700, a = R(k, i + 920) * 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18); ctx.stroke(); }
  // mép mái rạ trên cùng
  P(ctx, '#7e6a40', 3, () => { ctx.moveTo(-300, -300); ctx.lineTo(W + 300, -300); ctx.lineTo(W + 300, 150); ctx.quadraticCurveTo(960, 190, -300, 150); ctx.closePath(); });
  ctx.strokeStyle = '#5e4c2c'; ctx.lineWidth = 4; for (let i = 0; i < 90; i++) { const x = 300 + i * 15, y = 160 + Math.sin(i) * 4; ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x + (R(k, i + 960) - 0.5) * 12, y + 14 + R(k, i + 1000) * 40); ctx.stroke(); }
  // lòng cửa tối + khung tre
  P(ctx, '#100a06', 3, () => ctx.rect(810, 330, 300, 530));
  for (const sx of [794, 1106]) P(ctx, '#6a5232', 3, () => ctx.rect(sx, 320, 20, 540));
  P(ctx, '#6a5232', 3, () => ctx.rect(780, 306, 360, 24));
  // bậc cửa đất (mặt trên sáng hơn) + nền sân
  P(ctx, '#6e5a40', 0, () => ctx.rect(-300, 904, W + 600, 900));
  P(ctx, '#6a5438', 3, () => ctx.rect(690, 860, 540, 46));
  P(ctx, '#8a7254', 3, () => ctx.rect(690, 852, 540, 16));
  // hai chiếc nón của bố mẹ: một chiếc đặt ngửa trên bậc bên trái, một chiếc treo trên vách bên phải
  nonTreo(k, 1206, 560, 0.6);
  nonLa(k, 772, 856, 0.62, 0.06, { rach: true });
  // hai đôi guốc mộc trên bậc cửa: đôi to của bố, đôi nhỏ của mẹ
  guoc(k, 900, 862, 1.12); guoc(k, 966, 872, 1.12);
  guoc(k, 1070, 862, 0.95, true); guoc(k, 1120, 872, 0.95, true);
}
// Tấm phản gỗ (cận cảnh nhìn từ trên), ánh đèn dầu.
function banGo(k) {
  const { ctx, W } = k;
  P(ctx, '#4a3424', 0, () => ctx.rect(-300, -300, W + 600, 1900));
  for (let i = 0; i < 12; i++) { const y = -100 + i * 150; P(ctx, i % 2 ? '#523a28' : '#4a3424', 0, () => ctx.rect(-300, y, W + 600, 146)); ctx.strokeStyle = 'rgba(20,12,6,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke();
    ctx.strokeStyle = 'rgba(30,18,8,0.3)'; ctx.lineWidth = 2; for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(-300, y + 30 + j * 28); for (let x = -300; x <= W + 300; x += 120) ctx.lineTo(x, y + 30 + j * 28 + Math.sin(x * 0.01 + i + j) * 6); ctx.stroke(); } }
}
// Nền tối cho cận cảnh bát năm 1945: tường gạch nhoè phía sau, nền đất.
function nenToi45(k) {
  const { ctx, W } = k;
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#4a2e22'); g.addColorStop(0.55, '#3a2a20'); g.addColorStop(0.56, '#4e4438'); g.addColorStop(1, '#3a342c'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1900);
  ctx.strokeStyle = 'rgba(20,10,6,0.25)'; ctx.lineWidth = 3; for (let y = 0; y < 590; y += 46) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(184,160,96,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = 300 + R(k, i + 1040) * 1320, y = 640 + R(k, i + 1090) * 440; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40 * (R(k, i + 1130) - 0.5), y - 16); ctx.stroke(); }
}
// Cận cảnh khâu miếng vá kẻ ô lên vai áo nâu (chỉ thấy đôi tay trẻ con); p 0..1 tiến độ đường khâu mép trên.
function vaAo(k, p) {
  const { ctx, W } = k, t = T(k);
  P(ctx, '#6a5a40', 0, () => ctx.rect(-300, -300, W + 600, 1900)); // đất + rơm
  ctx.strokeStyle = 'rgba(190,160,96,0.4)'; ctx.lineWidth = 3; for (let i = 0; i < 50; i++) { const x = 300 + R(k, i + 1200) * 1320, y = 40 + R(k, i + 1260) * 1000; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 46 * (R(k, i + 1320) - 0.5), y - 18); ctx.stroke(); }
  // chiếc khăn kẻ ô khuyết góc (đã cắt) để bên cạnh
  khanKeO(k, 1236, 300, 0.62, { rot: 0.12 });
  // vạt áo nâu trải trên đùi: đường vai, cổ áo
  const ao = () => { ctx.moveTo(360, 1100); ctx.lineTo(420, 470); ctx.quadraticCurveTo(560, 380, 760, 400); ctx.quadraticCurveTo(980, 330, 1180, 470); ctx.lineTo(1250, 1100); ctx.closePath(); };
  P(ctx, '#6a4e34', 3.5, ao);
  ctx.save(); ctx.beginPath(); ao(); ctx.clip();
  ctx.strokeStyle = 'rgba(30,18,8,0.3)'; ctx.lineWidth = 4; for (const [x0, y0, x1, y1] of [[520, 700, 600, 1080], [1080, 640, 1000, 1080], [760, 820, 820, 1080]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + 30, (y0 + y1) / 2, x1, y1); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,240,210,0.06)'; ctx.fillRect(300, 380, 1000, 120);
  ctx.restore();
  // cổ áo + nẹp cúc (áo nâu bà ba của thằng Tí)
  P(ctx, '#2a1a10', 3, () => { ctx.moveTo(540, 430); ctx.quadraticCurveTo(630, 560, 730, 445); ctx.quadraticCurveTo(640, 485, 540, 430); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(30,18,8,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(636, 515); ctx.quadraticCurveTo(650, 800, 630, 1100); ctx.stroke();
  for (const by of [610, 740, 870]) P(ctx, '#3a2a1a', 2, () => ctx.arc(656, by, 9, 0, TAU));
  ctx.strokeStyle = 'rgba(30,18,8,0.55)'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(430, 560); ctx.quadraticCurveTo(800, 470, 1170, 560); ctx.stroke(); ctx.setLineDash([]); // đường may vai
  // chỗ rách toạc ở vai (miếng vá phủ dần)
  P(ctx, '#1e140c', 2.5, () => { ctx.moveTo(800, 600); ctx.lineTo(860, 590); ctx.lineTo(900, 612); ctx.lineTo(950, 600); ctx.lineTo(1000, 626); ctx.lineTo(960, 640); ctx.lineTo(900, 632); ctx.lineTo(850, 644); ctx.closePath(); });
  // miếng vá kẻ ô (vaKeO, phóng 10 lần)
  const px = 900, py = 618, pw = 240, ph = 180;
  ctx.save(); ctx.translate(px, py); ctx.rotate(-0.05); ctx.scale(10, 10); vaKeO(ctx, 0, 0, pw / 10, ph / 10, 0.32); ctx.restore();
  // mũi khâu chỉ xanh thẫm: trái, dưới, phải đã xong; mép trên đang khâu (p)
  const st = (x0, y0, x1, y1, n, upto = 1) => { ctx.strokeStyle = '#1e3050'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < n * upto; i++) { const u = (i + 0.2) / n, v = (i + 0.65) / n; ctx.beginPath(); ctx.moveTo(lerp(x0, x1, u), lerp(y0, y1, u)); ctx.lineTo(lerp(x0, x1, Math.min(v, upto)), lerp(y0, y1, Math.min(v, upto))); ctx.stroke(); } };
  const c = Math.cos(-0.05), s = Math.sin(-0.05), q = (lx, ly) => [px + lx * c - ly * s, py + lx * s + ly * c];
  const [a1, a2, a3, a4] = [q(-pw / 2 + 8, -ph / 2 + 8), q(pw / 2 - 8, -ph / 2 + 8), q(pw / 2 - 8, ph / 2 - 8), q(-pw / 2 + 8, ph / 2 - 8)];
  st(...a4, ...a1, 7); st(...a3, ...a4, 9); st(...a2, ...a3, 7);
  const up = 0.12 + 0.88 * p; st(...a1, ...a2, 9, up);
  // kim + chỉ: mũi kim lên xuống ở điểm khâu
  const nx = lerp(a1[0], a2[0], up), ny = lerp(a1[1], a2[1], up), pull = 0.5 + 0.5 * Math.sin(t * 5.5), tip = [nx + 10, ny - 18 - 70 * pull];
  const oR = { w: 46, skin: NHAI_45.skin, sleeve: NHAI_45.top, cuff: 40, pose: 'grip', mirror: true, taper: 1.5 };
  const [x0, y0, x1, y1] = datTay(tip[0], tip[1], -2.3, oR, 168, 22, 640);
  const eye = diemTay(x0, y0, x1, y1, oR, 104, 22);
  ctx.strokeStyle = '#a8c4e0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(nx, ny); ctx.quadraticCurveTo((nx + eye[0]) / 2 + 30, (ny + eye[1]) / 2 + 40, eye[0], eye[1]); ctx.stroke();
  trongTay(k, x0, y0, x1, y1, oR, (g) => { P(g, '#d8dce0', 1.8, () => { g.moveTo(96, 17); g.lineTo(176, 22); g.lineTo(96, 27); g.closePath(); }); });
  tayCan(k, x0, y0, x1, y1, oR);
  // tay trái giữ vạt áo phẳng
  const oL = { w: 46, skin: NHAI_45.skin, sleeve: NHAI_45.top, cuff: 40, pose: 'flat', taper: 1.5 };
  const L = datTay(760, 760, -0.55, oL, 150, 0, 600); tayCan(k, ...L, oL);
}
// Bát cơm (bát sứ trắng + cơm vun + đôi đũa) — bà ăn sau cùng. (x, y) = đáy.
function batCom(k, x, y, s = 1) {
  const { ctx } = k;
  batTrang(k, x, y, s, {});
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#f4f0e4', 2.5, () => { ctx.moveTo(-54, -62); ctx.quadraticCurveTo(-30, -104, 0, -102); ctx.quadraticCurveTo(30, -104, 54, -62); ctx.closePath(); });
  ctx.fillStyle = 'rgba(200,190,170,0.6)'; for (let i = 0; i < 12; i++) ctx.fillRect(-36 + R(k, i + 1400) * 70, -96 + R(k, i + 1420) * 30, 4, 2.5);
  ctx.strokeStyle = LINE; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (const dy of [0, 10]) { ctx.beginPath(); ctx.moveTo(-90, -88 + dy); ctx.lineTo(70, -122 + dy); ctx.stroke(); }
  ctx.strokeStyle = '#c8a060'; ctx.lineWidth = 4; for (const dy of [0, 10]) { ctx.beginPath(); ctx.moveTo(-90, -88 + dy); ctx.lineTo(70, -122 + dy); ctx.stroke(); }
  ctx.restore();
}
// Bình hoa đào ngày Tết (đặt dưới sàn). (x, y) = đáy bình.
function hoaDao(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#3a2418'; ctx.lineCap = 'round';
  const br = [[0, -120, -60, -260, 5], [-60, -260, -120, -340, 3.5], [-60, -260, -20, -350, 3], [0, -120, 50, -250, 5], [50, -250, 110, -320, 3.5], [50, -250, 30, -330, 3], [0, -120, 4, -300, 4]];
  for (const [x0, y0, x1, y1, w] of br) { ctx.lineWidth = w + 3; ctx.strokeStyle = LINE; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + 10, (y0 + y1) / 2, x1, y1); ctx.stroke(); ctx.lineWidth = w; ctx.strokeStyle = '#5a3a24'; ctx.stroke(); }
  for (let i = 0; i < 26; i++) { const b = br[i % br.length], u = 0.35 + R(k, i + 1500) * 0.65, bx = lerp(b[0], b[2], u) + (R(k, i + 1530) - 0.5) * 18, by = lerp(b[1], b[3], u) + (R(k, i + 1560) - 0.5) * 14, r = 6 + R(k, i + 1590) * 5;
    P(ctx, i % 3 ? '#f2a8b8' : '#e8789a', 1.5, () => { for (let j = 0; j < 5; j++) { const a = (j / 5) * TAU; ctx.moveTo(bx, by); ctx.arc(bx + Math.cos(a) * r * 0.6, by + Math.sin(a) * r * 0.6, r * 0.55, 0, TAU); } });
    P(ctx, '#f8e070', 0, () => ctx.arc(bx, by, 2, 0, TAU)); }
  P(ctx, '#3a5a7a', 3, () => { ctx.moveTo(-26, 0); ctx.bezierCurveTo(-58, -30, -50, -80, -22, -96); ctx.lineTo(-16, -120); ctx.lineTo(16, -120); ctx.lineTo(22, -96); ctx.bezierCurveTo(50, -80, 58, -30, 26, 0); ctx.closePath(); });
  ctx.strokeStyle = '#d8dce0'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-40, -54); ctx.quadraticCurveTo(0, -40, 40, -54); ctx.stroke();
  P(ctx, 'rgba(255,255,255,0.2)', 0, () => ctx.ellipse(-24, -60, 6, 20, 0.2, 0, TAU));
  ctx.restore();
}
// Bà nằm trên giường buongBa (đầu trên gối x ≈ 910), chăn đắp từ hông xuống.
const BN = { x: 1120, y: 760, h: 290 };
function baNam(k, o = {}) {
  lie(k, BN.x, BN.y, BN.h, { ...BA_70, face: o.face ?? 'calm', tears: o.tears ?? 0, talk: o.talk ?? 0, look: o.look ?? 0 });
  const { ctx } = k;
  P(ctx, '#6a4a4a', 3, () => { ctx.moveTo(990, 800); ctx.quadraticCurveTo(980, 716, 1012, 704); ctx.lineTo(1166, 710); ctx.quadraticCurveTo(1200, 740, 1192, 800); ctx.closePath(); });
  P(ctx, '#8a6262', 3, () => { ctx.moveTo(990, 800); ctx.quadraticCurveTo(980, 716, 1012, 704); ctx.lineTo(1036, 705); ctx.quadraticCurveTo(1010, 740, 1016, 800); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(40,20,20,0.35)'; ctx.lineWidth = 3; for (const x of [1070, 1120, 1160]) { ctx.beginPath(); ctx.moveTo(x, 708); ctx.quadraticCurveTo(x + 14, 750, x - 4, 798); ctx.stroke(); }
}
// Tôi (18 tuổi) ngồi mép giường phía chân bà, quay sang trái.
function toiGiuong(k, o = {}) {
  const x = o.x ?? 1335, y = 796, h = 250, oo = { view: 'side', flip: true, action: 'sit' };
  chanNgoi(k, x, y, h, TOI_18, { flip: true, floor: 884 });
  ch(k, x, y, h, { ...TOI_18, ...oo, face: o.face ?? 'sad', arms: o.arms ?? 'chest', talk: o.talk ?? 0, look: o.look ?? 0 });
}
// Cửa sổ nhà cao tầng sáng đèn lúc chạng vạng (ngõ năm 2026).
function denCuaSo(k) {
  const { ctx } = k, houses = [[-120, 260, 120], [140, 300, 60], [440, 220, 90], [660, 240, 300], [900, 260, 40], [1160, 300, 20]];
  houses.forEach(([x0, w, top], i) => { const fl = Math.floor((900 - top) / 150); for (let f = 1; f < fl; f++) { if (R(k, i * 7 + f + 1700) < 0.45) continue; const wy = 900 - f * 150 - 120; ctx.fillStyle = 'rgba(255,206,130,0.55)'; ctx.fillRect(x0 + w * 0.25 + 3, wy + 3, w * 0.5 - 6, 74); } });
}
// Bếp nhà bây giờ (cận): tường ốp gạch men, mặt bếp đá.
function bepMoi(k) {
  const { ctx, W } = k;
  P(ctx, '#d8dcd6', 0, () => ctx.rect(-300, -300, W + 600, 1000));
  ctx.strokeStyle = 'rgba(120,130,130,0.45)'; ctx.lineWidth = 2; for (let x = -300; x < W + 300; x += 90) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, 700); ctx.stroke(); } for (let y = -300; y < 700; y += 90) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  P(ctx, '#3e3e44', 3, () => ctx.rect(-300, 700, W + 600, 1200));
  ctx.fillStyle = 'rgba(220,220,230,0.25)'; for (let i = 0; i < 90; i++) ctx.fillRect(R(k, i + 1800) * W, 720 + R(k, i + 1900) * 340, 3, 2);
  P(ctx, '#2e2e34', 0, () => ctx.rect(-300, 690, W + 600, 14));
}
// Thằng bé năm 1995 ngồi xổm dưới gầm mâm, ngẩng lên (chớp hồi ức, cold).
function gamMam95(k) {
  nen(k, dk('#8a8478', 0.12));
  ngo(k, { time: 'chieu', nam: 1995 });
  mamCung(k, 975, 900, 1.12, { giat: 0.8, huong: 1, chao: 0 });
  batSanh(k, 1085, 902, 0.34, { sach: true, thia: true });
  chanNgoi(k, 985, 902, 150, TI, { mode: 'squat' });
  beAoNau(k, 985, 902, 150, { action: 'sit', view: 'side', face: 'calm', tilt: -14, arms: { r: [[6, 6], [11, 2]], l: [[6, 6], [11, 2]] } });
}

// ===================== CẢNH =====================

// s32 — mở chương 6: Thái Bình 1945, hai chị em trước nhà tranh; guốc + nón bố mẹ để lại; dắt tay nhau đi trên bờ đê.
export const s32 = {
  vx: 960,
  sfx: [['wind', 'a', 0.3], ['wind', 'c', 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) {
      quay(k, [[0, 970, 560, 1.0], ['b', 950, 600, 1.12]], () => {
        xom45(k);
        // hai chị em đứng trước nhà, nhìn từ sau lưng, nắm tay nhau
        lung(k, 900, 905, 150, NHAI_45, { arms: { r: [[4, 13], [7, 23]] } });
        lung(k, 959, 903, 128, TI, { arms: { l: [[4, 13], [7, 22]] }, phase: 1.3 });
        shade2(k, 0.25, [{ x: 960, y: 200, r: 1500 }], { vig: 0.55 });
        cold(k);
      });
      if (k.t < 3.2) chapter(k, 6, 'Bát Cháo Năm Ất Dậu');
      tag(k, 'THÁI BÌNH · 1945', 3.3);
      return;
    }
    if (k.t < k.cue('c')) {
      // bậc cửa trống: hai đôi guốc mộc, hai chiếc nón của bố mẹ
      quay(k, [['b', 985, 740, 1.52], ['c', 990, 760, 1.62]], () => {
        cuaTranh(k);
        shade2(k, 0.32, [{ x: 960, y: 820, r: 700 }, { x: 1250, y: 400, r: 500 }], { vig: 0.6 });
        cold(k);
      });
      return;
    }
    // hai chị em dắt tay nhau đi trên bờ đê, nhìn từ sau, nhỏ, xa dần
    const u = tien(k, k.cue('c'), k.d - k.cue('c'), 'linear');
    const hN = lerp(124, 104, u), xN = lerp(850, 990, u), yN = lerp(776, 760, u), hT = hN * 0.85;
    const sN = hN / 83.8, sT = hT / 83.8, xT = xN + 17.9 * (sN + sT), yT = yN - 11 * sN + 12 * sT;
    quay(k, [['c', 900, 640, 1.2], [k.d, 980, 630, 1.3]], () => {
      nen(k, '#9a8a6a');
      duongLang45(k);
      lung(k, xN, yN, hN, NHAI_45, { action: 'walk', arms: { r: [[4, 13], [7, 23]] } });
      lung(k, xT, yT, hT, TI, { action: 'walk', arms: { l: [[4, 13], [7, 22]] } });
      shade2(k, 0.25, [{ x: 960, y: 200, r: 1500 }], { vig: 0.55 });
      cold(k);
    });
  },
};

// s33 — cái bát khắc tên Tí; Nhài cõng em ra thị xã; vá vai áo bằng một góc chiếc khăn kẻ ô.
export const s33 = {
  vx: 960,
  sfx: [['click', ['a', 1.0], 0.25], ['click', ['a', 2.2], 0.25], ['wind', 'b', 0.25], ['click', ['c', 1.2], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // cận: bàn tay người lớn cầm mũi dao khắc chữ dưới đáy bát sành (bát úp)
      quay(k, [[0, 960, 560, 1.0], ['b', 975, 590, 1.14]], () => {
        banGo(k);
        batSanh(k, 960, 830, 2.8, { lat: true });
        const sw = 0.5 - 0.5 * Math.cos(T(k) * 4.2), tx = 960 + lerp(6, 13, sw) * 2.8, ty = 830 + (-58 + lerp(-11, -18, sw) * 0.62) * 2.8;
        const o = { w: 95, skin: '#a87e5a', sleeve: '#4a3e30', cuff: 80, pose: 'grip', taper: 1.3 };
        const [x0, y0, x1, y1] = datTay(tx, ty, 2.3, o, 232, 30, 760);
        trongTay(k, x0, y0, x1, y1, o, daoTay);
        tayCan(k, x0, y0, x1, y1, o);
        k.ctx.fillStyle = 'rgba(220,200,150,0.8)'; for (let i = 0; i < 6; i++) k.ctx.fillRect(tx - 18 + R(k, i + 2000) * 30, ty + 6 + R(k, i + 2010) * 16, 3, 2); // vụn men
        shade2(k, 0.55, [{ x: 900, y: 560, r: 760, warm: 1, flicker: 1 }], { vig: 0.6 });
        cold(k);
      });
      return;
    }
    if (k.t < k.cue('c')) {
      // Nhài cõng Tí đi trên đường đất (từ sau lưng, xa)
      const u = tien(k, k.cue('b'), k.cue('c') - k.cue('b'), 'linear');
      const x = lerp(810, 960, u), y = lerp(780, 764, u), h = lerp(150, 132, u);
      quay(k, [['b', 870, 620, 1.2], ['c', 950, 615, 1.28]], () => {
        nen(k, '#9a8a6a');
        duongLang45(k);
        coong(k, x, y, h);
        shade2(k, 0.25, [{ x: 960, y: 200, r: 1500 }], { vig: 0.55 });
        cold(k);
      });
      return;
    }
    // cận: đôi tay trẻ con khâu miếng vải kẻ ô lên vai chiếc áo nâu; chiếc khăn khuyết góc bên cạnh
    quay(k, [['c', 960, 560, 1.0], [k.d, 950, 580, 1.1]], () => {
      vaAo(k, tien(k, k.cue('c', 0.3), k.cue('end') - k.cue('c'), 'linear'));
      shade2(k, 0.18, [{ x: 900, y: 560, r: 900 }], { vig: 0.55 });
      cold(k);
    });
  },
};
// Nhài (sau lưng) cõng Tí: Tí ngồi trên lưng chị, hai chân quặp hai bên hông, đầu ló cạnh đầu chị.
function coong(k, x, y, h) {
  const { ctx } = k, sN = h / 83.8, tH = h * 0.72, sT = tH / 83.8, lw = 1.15 * sT, wy = y - 0.45 * h, tx = x + 0.17 * h;
  lung(k, x, y, h, NHAI_45, { action: 'walk', arms: { r: [[4, 12], [0, 19]], l: [[4, 12], [0, 19]] } });
  // hai chân Tí quặp hai bên hông chị (ống quần xắn, chân đất)
  for (const sg of [-1, 1]) {
    const hip = [tx + sg * 8 * sT, wy - 2 * sT], knee = [x + sg * 17 * sN, wy + 0.05 * h], foot = [x + sg * 18.5 * sN, wy + 0.2 * h];
    ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...knee); ctx.lineTo(...foot); ctx.strokeStyle = LINE; ctx.lineWidth = 9 * sT + lw * 2; ctx.stroke(); ctx.strokeStyle = TI.pants; ctx.lineWidth = 9 * sT; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(lerp(knee[0], foot[0], 0.4), lerp(knee[1], foot[1], 0.4)); ctx.lineTo(...foot); ctx.strokeStyle = LINE; ctx.lineWidth = 7 * sT + lw * 2; ctx.stroke(); ctx.strokeStyle = TI.skin; ctx.lineWidth = 7 * sT; ctx.stroke();
    P(ctx, TI.skin, lw, () => ctx.ellipse(foot[0], foot[1] + 2 * sT, 3.2 * sT, 5 * sT, 0, 0, TAU));
  }
  // thân trên Tí (búp bê đứng, cắt ở eo) áp vào lưng chị, hai tay bám vai chị
  ctx.save(); ctx.beginPath(); ctx.rect(x - 2 * h, wy - 2 * h, 4 * h, 2 * h + 3 * sT); ctx.clip();
  lung(k, tx, wy + 16 * sT, tH, TI, { arms: { r: [[5, 6], [6, 12]], l: [[8, 4], [12, 8]] }, phase: 0.8 });
  ctx.restore();
}

// s34 — nồi cháo thí gần cạn; Tí ngồi dựa tường (xa, trong tối); muôi cháo loãng đổ vào bát sành.
export const s34 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['drip', ['c', 1.0], 0.35], ['drip', ['c', 1.7], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      quay(k, [[0, 760, 600, 1.08], ['b', 1050, 610, 1.08]], () => {
        nen(k, '#6a6050');
        chaoThi45(k, { can: 0.7 });
        shade2(k, 0.32, [{ x: 960, y: 200, r: 1500 }, { x: CHAO45.noi, y: 840, r: 380, warm: 1, flicker: 1 }], { vig: 0.55 });
        cold(k);
      });
      tag(k, 'CHIỀU 14 THÁNG BA · 1945', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      // góc tường gạch: Tí ngồi bó gối dựa tường (nhỏ, trong bóng tối), Nhài (sau lưng) dặn em ngồi yên
      quay(k, [['b', 1010, 710, 1.28], ['c', 1020, 720, 1.36]], () => {
        nen(k, '#5a5044');
        tuongGach45(k);
        const o = { action: 'sit', view: 'side', flip: true, face: 'calm', arms: { r: [[6, 10], [12, 12]], l: [[6, 10], [12, 12]] } };
        chanNgoi(k, 1100, 905, 150, TI, { mode: 'squat', flip: true });
        beAoNau(k, 1100, 905, 150, o);
        lung(k, 930, 912, 205, NHAI_45, { arms: { r: [[6, 9], [13, 15]] } });
        shade2(k, 0.6, [{ x: 760, y: 300, r: 900 }], { vig: 0.62 });
        cold(k);
      });
      return;
    }
    // cận: muôi gỗ đổ cháo loãng vào cái bát sành Nhài chìa ra (tay người lớn cầm muôi, tay trẻ con bưng bát)
    const u = tien(k, k.cue('c', 0.5), 3.2, 'linear');
    quay(k, [['c', 960, 560, 1.0], [k.d, 960, 580, 1.08]], () => {
      nenToi45(k);
      const bx = 960, by = 690, s = 1.15;
      batNhin(k, bx, by, s, { lv: 0.05 + 0.32 * u, loang: true, hot: 0.4 });
      tayBung(k, bx, by, s);
      const o = { w: 84, skin: '#a87e5a', sleeve: '#4a4034', cuff: 70, pose: 'grip', taper: 1.4 };
      const [x0, y0, x1, y1] = datTay(1010, 430, 2.8, o, 220, 30, 720);
      const S = diemTay(x0, y0, x1, y1, o, 70, 24), E = diemTay(x0, y0, x1, y1, o, 230, 32);
      const lip = muoi(k, S[0], S[1], E[0], E[1], { s: 1.05, tilt: -0.55 + 0.2 * Math.sin(T(k) * 2), chao: true });
      tayCan(k, x0, y0, x1, y1, o);
      dongChao(k, lip[0], lip[1], bx - 10, by + 18 * (1 - u), cl(u * 8) * cl((1 - u) * 6), 9, true);
      shade2(k, 0.5, [{ x: 960, y: 600, r: 760, warm: 0.6, flicker: 1 }], { vig: 0.6 });
      cold(k);
    });
  },
};

// s35 — Nhài bưng bát đi; bát cạn dần từng ngụm; nồi đã úp, hàng người tản đi.
export const s35 = {
  vx: 960,
  sfx: [['heartbeat', ['b', 0.8], 0.3], ['heartbeat', ['b', 2.3], 0.3], ['heartbeat', ['b', 3.8], 0.35], ['knock', ['c', 0.4], 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // Nhài bưng bát cháo đi (nhìn nghiêng, xa vừa), hơi nóng; bước chậm, chao đảo
      const u = tien(k, 0, k.cue('b'), 'linear'), x = lerp(660, 960, u), o = { view: 'side', action: 'walk', face: 'blank', lean: 2 * Math.sin(T(k) * 2.1), arms: { r: [[7, 9], [13, 12]], l: [[7, 9], [13, 12]] } };
      soi(k, x + 50, 700, 1.35, () => {
        nen(k, '#5a5044');
        tuongGach45(k);
        ch(k, x, 905, 230, { ...NHAI_45, ...o });
        const [hx, hy] = tayNg(NHAI_45, x, 905, 230, [13, 12], o);
        batSanh(k, hx + 6, hy + 14, 0.42, { chao: 0.4, hot: 1 });
        shade2(k, 0.55, [{ x: 800, y: 300, r: 1000 }], { vig: 0.72 });
        cold(k);
      });
      return;
    }
    if (k.t < k.cue('c')) {
      // cận bát sành: mức cháo hạ dần từng ngụm tới cạn (không thấy mặt)
      const b = k.cue('b'), sips = [b + 0.8, b + 2.3, b + 3.8], bump = (t0) => { const v = (k.t - t0) / 1.0; return v > 0 && v < 1 ? Math.sin(v * Math.PI) : 0; };
      const lift = sips.reduce((m, t0) => Math.max(m, bump(t0)), 0), done = sips.filter((t0) => k.t > t0 + 0.6).length;
      const lv = [0.4, 0.24, 0.1, 0][done];
      quay(k, [['b', 960, 560, 1.0], ['c', 960, 575, 1.1]], () => {
        nenToi45(k);
        const bx = 960, by = 700 - 90 * lift, s = 1.15;
        batNhin(k, bx, by, s, { lv, loang: true, sach: lv === 0, rot: -0.12 * lift, hot: lv > 0 ? 0.25 : 0 });
        tayBung(k, bx, by, s);
        shade2(k, 0.5, [{ x: 960, y: 560, r: 700 }], { vig: 0.7 });
        cold(k);
      });
      return;
    }
    // nồi đã úp, hết cháo; hàng người tản đi; Nhài (sau lưng, nhỏ) đứng trước nồi
    const u = tien(k, k.cue('c'), k.d - k.cue('c'), 'linear');
    quay(k, [['c', 820, 600, 1.05], [k.d, 840, 610, 1.12]], () => {
      nen(k, '#6a6050');
      chaoThi45(k, { up: true, nguoi: false });
      const ng = [[980, 1, 'man', 310, 0], [1130, 1, 'old', 300, 1], [1290, 1, 'woman', 296, 2], [470, -1, 'woman', 300, 3]];
      for (const [x0, dir, kind, h, i] of ng) {
        const x = x0 + dir * (200 + 40 * i) * u;
        ch(k, x, 884, h, { kind, view: 'side', flip: dir < 0, action: 'walk', skin: '#b08a68', hair: kind === 'woman' ? 'bun' : 'short', hairColor: kind === 'old' ? '#a8a29a' : '#1e1610',
          top: ['#5a4a3a', '#4a4034', '#5e5240'][i % 3], topStyle: 'baba', pants: '#2e2a24', shoes: '#b08a68', hat: i % 2 ? 'non' : null, hatColor: '#8a7a58', arms: 'down', face: 'blank', vw: 0 });
      }
      lung(k, 800, 905, 200, NHAI_45, {});
      shade2(k, 0.45, [{ x: 700, y: 300, r: 1200 }], { vig: 0.6 });
      cold(k);
    });
  },
};

// s36 — đêm ấy: ổ rơm, đèn dầu leo lét, cái bát sành rỗng; rạng sáng: đèn tắt, bát rỗng còn đó.
export const s36 = {
  vx: 960,
  sfx: [['owl', ['a', 1.5], 0.25], ['heartbeat', ['q', -0.2], 0.35], ['wind', 'c', 0.3]],
  draw(k) {
    if (k.t < k.cue('c')) {
      quay(k, [['a', 900, 600, 1.05], [k.cue('q', -0.4), 860, 650, 1.22], ['c', 820, 700, 1.5]], () => {
        dem45(k);
        shade2(k, 0.68, [{ ...DEM45_DEN, r: 640 }, { x: 980, y: 820, r: 380 }], { vig: 0.6 });
        cold(k, 0.8);
      });
      quote(k, 'Chị ơi, em đói.', 'q', { color: COLD, size: 58, until: 'q2' });
      quote(k, 'Mai chị lấy cho.', 'q2', { size: 56 });
      return;
    }
    // rạng sáng: đèn tắt, cái bát rỗng vẫn nằm trên ổ rơm — lặng
    quay(k, [['c', 960, 640, 1.15], [k.d, 975, 700, 1.42]], () => {
      dem45(k, { sang: true });
      denTat(k, DEM45.den.x, DEM45.den.y, 0.7);
      shade2(k, 0.45, [{ x: 1000, y: 200, r: 1300 }], { vig: 0.62 });
      cold(k);
    });
    quote(k, 'Mai chị lấy cho.', 'q2', { size: 56, until: k.cue('c', 1.2) });
  },
};

// s37 — về đêm rằm 2005: bà nằm kể; hồi ức ấm: bà múc cháo cho lũ trẻ, ăn sau cùng; cận bà.
export const s37 = {
  vx: 960,
  sfx: [['creak', 'a', 0.25], ['chime', 'b', 0.25], ['tick', 'c', 0.25]],
  draw(k) {
    const b2 = k.cue('b', 2.9);
    if (k.t < k.cue('b')) {
      quay(k, [[0, 1125, 720, 1.4], ['b', 1110, 726, 1.46]], () => {
        nen(k, dk('#7a5a40', 0.45));
        buongBa(k, { time: 'dem' }, () => { baNam(k, { face: 'sad', tears: 0.7, talk: noi(k, k.cue('a'), k.cue('b', -0.2), 0.35) }); toiGiuong(k, { face: 'sad' }); });
        shade2(k, 0.72, [BUONG_DEN, { x: 960, y: 740, r: 420, warm: 0.6 }], { vig: 0.6 });
      });
      tag(k, 'ĐÊM RẰM THÁNG BẢY · 2005', 'a');
      return;
    }
    if (k.t < b2) {
      // hồi ức ấm: bà múc cháo cho trẻ con trước (sáng, ấm)
      quay(k, [['b', 980, 640, 1.15], [b2, 1010, 650, 1.2]], () => {
        nen(k, '#8a8478');
        ngo(k, { time: 'day', nam: 1995 });
        const oB = { view: 'side', flip: true, face: 'happy', arms: { r: [[8, -2], [16, -8]], l: [[6, 10], [-2, 16]] } };
        ch(k, 1180, 880, 320, { ...BA, ...oB, vw: 0 });
        hangChao(k, NGO.chao, NGO.floor, {});
        const kids = [[790, KID_C, 212, 0], [862, KID_A, 232, 1], [934, KID_B, 222, 2]];
        for (const [x, Pr, h, i] of kids) {
          const o = { view: 'side', face: 'happy', arms: { r: [[7, 8], [13, 10]], l: [[7, 8], [13, 10]] }, vw: 0, phase: i };
          ch(k, x, 884, h, { ...Pr, ...o });
          const [hx, hy] = tayNg(Pr, x, 884, h, [13, 10], o);
          batTrang(k, hx + 4, hy + 10, 0.28, { chao: i === 2 ? 1 : 0, hot: i === 2 ? 1 : 0 });
        }
        shade2(k, 0.12, [{ x: 1000, y: 300, r: 1600, warm: 0.7 }], { vig: 0.45 });
      });
      return;
    }
    if (k.t < k.cue('c')) {
      // bà ăn sau cùng, một mình, bát cơm bên quầy cháo đã vãn khách
      const o = { view: 'side', flip: true, action: 'sit', face: 'calm', look: 0.3, arms: { r: [[7, 6], [12, 2]], l: [[7, 8], [12, 4]] } };
      quay(k, [[b2, 1400, 680, 1.38], ['c', 1405, 690, 1.46]], () => {
        nen(k, dk('#8a8478', 0.12));
        ngo(k, { time: 'chieu', nam: 1995 });
        hangChao(k, NGO.chao, NGO.floor, { dk: 0.12, hot: 0 });
        chanNgoi(k, 1440, 826, 290, BA, { flip: true, floor: 884 });
        ch(k, 1440, 826, 290, { ...BA, ...o });
        const [hx, hy] = tayNg(BA, 1440, 826, 290, [12, 2], o);
        batCom(k, hx + 2, hy + 14, 0.32);
        shade2(k, 0.38, [{ x: 1500, y: 200, r: 1300, warm: 0.8 }], { vig: 0.55 });
      });
      return;
    }
    // cận bà nằm, nước mắt chảy sang thái dương
    quay(k, [['c', 915, 745, 2.0], [k.d, 910, 745, 2.3]], () => {
      nen(k, dk('#7a5a40', 0.45));
      buongBa(k, { time: 'dem' }, () => baNam(k, { face: 'sad', tears: 0.9, talk: noi(k, k.cue('c', 2.1), k.cue('end', -0.1), 0.35) }));
      shade2(k, 0.66, [BUONG_DEN, { x: 900, y: 740, r: 380, warm: 0.6 }], { vig: 0.6 });
    });
    quote(k, 'Nhận có em, thì phải kể vì sao em chết.', k.cue('c', 2.1), { size: 54 });
  },
};

// s38 — bà hỏi thằng bé đã nói gì; bà cười, nước mắt ròng ròng; "Chị ơi, em no rồi." (chớp hồi ức 1995).
export const s38 = {
  vx: 960,
  sfx: [['heartbeat', 'b', 0.3], ['chime', 'q', 0.4]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const baTalk = noi(k, k.cue('a'), k.cue('a', 2.8), 0.45), toiTalk = noi(k, k.cue('a', 3.0), k.cue('b', -0.3), 0.45);
      quay(k, [[0, 1130, 700, 1.4], ['b', 1110, 705, 1.48]], () => {
        nen(k, dk('#7a5a40', 0.45));
        buongBa(k, { time: 'dem' }, () => { baNam(k, { face: 'calm', tears: 0.4, talk: baTalk }); toiGiuong(k, { face: 'sad', talk: toiTalk, arms: 'hold' }); });
        shade2(k, 0.7, [BUONG_DEN, { x: 1100, y: 720, r: 480, warm: 0.6 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < k.cue('q')) {
      // cận bà: cười, nước mắt ròng ròng
      quay(k, [['b', 915, 745, 2.1], ['q', 910, 745, 2.35]], () => {
        nen(k, dk('#7a5a40', 0.45));
        buongBa(k, { time: 'dem' }, () => baNam(k, { face: 'happy', tears: 1 }));
        shade2(k, 0.64, [BUONG_DEN, { x: 900, y: 740, r: 400, warm: 0.7 }], { vig: 0.6 });
      });
      return;
    }
    // chớp hồi ức 1995: thằng bé dưới gầm mâm ngẩng lên
    quay(k, [['q', 1000, 760, 1.6], [k.d, 1000, 765, 1.72]], () => {
      gamMam95(k);
      shade2(k, 0.35, [{ x: 1000, y: 500, r: 1100 }], { vig: 0.6 });
      cold(k);
    });
    quote(k, 'Chị ơi, em no rồi.', 'q', { color: AMBER, size: 66, dur: 0.5 });
  },
};

// s39 — mùng hai Tết: tôi bưng bát cháo cho bà; bà ăn chậm, đặt thìa ngang miệng bát; chiều, bà đi trong giấc ngủ.
export const s39 = {
  vx: 960,
  sfx: [['chime', 'a', 0.25], ['click', ['b', 4.6], 0.35], ['wind', 'c', 0.25]],
  draw(k) {
    const b2 = k.cue('b', 4.4);
    if (k.t < k.cue('b')) {
      const oB = { view: 'side', action: 'sit', face: 'calm', arms: 'chest' }, oT = { view: 'side', flip: true, face: 'calm', arms: { r: [[7, 9], [13, 12]], l: [[7, 9], [13, 12]] } };
      quay(k, [[0, 1120, 650, 1.25], ['b', 1110, 670, 1.34]], () => {
        nen(k, '#7a5a40');
        buongBa(k, { time: 'day', lamp: false }, () => {
          chanNgoi(k, 1000, 796, 290, BA_70, { floor: 796 });
          ch(k, 1000, 796, 290, { ...BA_70, ...oB });
          const { ctx } = k; P(ctx, '#6a4a4a', 3, () => { ctx.moveTo(1030, 800); ctx.quadraticCurveTo(1036, 752, 1070, 750); ctx.lineTo(1170, 754); ctx.quadraticCurveTo(1196, 770, 1190, 800); ctx.closePath(); });
        });
        hoaDao(k, 1430, 884, 0.9);
        ch(k, 1250, 884, 330, { ...TOI_18, ...oT });
        const [hx, hy] = tayNg(TOI_18, 1250, 884, 330, [13, 12], oT);
        batSanh(k, hx - 4, hy + 14, 0.36, { chao: 1, hot: 1 });
        shade2(k, 0.28, [{ x: 1700, y: 300, r: 1300 }, { x: 1100, y: 520, r: 800, warm: 0.4 }], { vig: 0.5 });
      });
      tag(k, 'MÙNG HAI TẾT', 'a');
      return;
    }
    if (k.t < b2) {
      // cận: bàn tay già cầm thìa, thổi từng thìa; mức cháo hạ dần
      const u = (k.t - k.cue('b')) / (b2 - k.cue('b')), cyc = ((k.t - k.cue('b')) / 2.1) % 1, up = Math.sin(Math.PI * cl(cyc / 0.8)), full = cyc < 0.62;
      quay(k, [['b', 900, 560, 1.0], [b2, 905, 575, 1.08]], () => {
        chieuCan(k);
        const bx = 840, by = 740;
        batNhin(k, bx, by, 1.05, { lv: 0.85 - 0.6 * u, hot: 0.8 });
        const tx = lerp(bx + 20, 640, up), ty = lerp(by - 20, 300, up);
        const o = { w: 80, skin: BA_70.skin, sleeve: BA_70.top, cuff: 80, pose: 'grip', old: true, taper: 1.4 };
        const [x0, y0, x1, y1] = datTay(tx, ty, -2.45, o, 252, 24, 820);
        trongTay(k, x0, y0, x1, y1, o, (g) => thiaTay(g, { chao: full }));
        tayCan(k, x0, y0, x1, y1, o);
        if (full && up > 0.6) hoi(k, tx, ty - 10, 120, 0.5, -0.9, 2); // thổi: hơi dạt sang trái
        shade2(k, 0.3, [{ x: 900, y: 500, r: 900, warm: 0.5 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < k.cue('c')) {
      // cận: cái thìa đặt ngang miệng bát sành sạch trơn; tay bà rút ra
      const w = tien(k, b2, 1.3, 'inOut');
      quay(k, [[b2, 960, 600, 1.0], ['c', 960, 615, 1.12]], () => {
        chieuCan(k);
        batSanh(k, 960, 870, 2.6, { sach: true, thia: true });
        const o = { w: 80, skin: BA_70.skin, sleeve: BA_70.top, cuff: 80, pose: 'flat', old: true, taper: 1.4 };
        if (w < 1) { const [x0, y0, x1, y1] = datTay(lerp(860, 1500, w), lerp(700, 640, w), -2.75, o, 150, 0, 820); tayCan(k, x0, y0, x1, y1, o); }
        shade2(k, 0.3, [{ x: 960, y: 600, r: 900, warm: 0.5 }], { vig: 0.55 });
      });
      return;
    }
    // chiều: nắng xiên qua cửa sổ, buồng yên tĩnh, bà nằm như ngủ; cái bát sành sạch trên bàn nhỏ
    quay(k, [['c', 1080, 650, 1.15], [k.d, 1010, 700, 1.3]], () => {
      nen(k, dk('#7a5a40', 0.18));
      buongBa(k, { time: 'chieu', lamp: false }, () => baNam(k, { face: 'sleep' }));
      batSanh(k, 745, 720, 0.42, { sach: true, thia: true, dk: 0.1 });
      shade2(k, 0.4, [{ x: 1300, y: 500, r: 900, warm: 0.9 }, { x: 900, y: 740, r: 420, warm: 0.5 }], { vig: 0.55 });
      nangXien(k);
    });
  },
};
// Chiếu cói + mép chăn (nền cận cảnh trên giường).
function chieuCan(k) {
  const { ctx, W } = k;
  P(ctx, '#8a7a56', 0, () => ctx.rect(-300, -300, W + 600, 1900));
  ctx.strokeStyle = 'rgba(70,56,32,0.35)'; ctx.lineWidth = 2; for (let y = -300; y < 1500; y += 18) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(140,40,40,0.35)'; ctx.lineWidth = 6; for (const y of [120, 160]) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  P(ctx, '#6a4a4a', 3, () => { ctx.moveTo(1300, 1200); ctx.quadraticCurveTo(1260, 700, 1420, 520); ctx.lineTo(2300, 480); ctx.lineTo(2300, 1200); ctx.closePath(); });
  P(ctx, '#8a6262', 3, () => { ctx.moveTo(1300, 1200); ctx.quadraticCurveTo(1260, 700, 1420, 520); ctx.lineTo(1470, 520); ctx.quadraticCurveTo(1320, 720, 1360, 1200); ctx.closePath(); });
}
// Vệt nắng chiều xiên qua cửa sổ buồng (vẽ sau shade) + bụi bay trong nắng.
function nangXien(k) {
  const { ctx } = k;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(1700, 220, 900, 860); g.addColorStop(0, 'rgba(255,196,120,0.22)'); g.addColorStop(1, 'rgba(255,196,120,0.04)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(1600, 210); ctx.lineTo(1800, 210); ctx.lineTo(1180, 880); ctx.lineTo(820, 880); ctx.closePath(); ctx.fill();
  ctx.restore();
  dust(k, 900, 400, 600, 420, 24, 0.45);
}

// s40 — 2026: ngõ đã thành phố; nấu dư hai bát cháo; đặt cả hai lên cái ghế đẩu cũ ở đầu ngõ lúc chập tối.
export const s40 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['drip', ['b', 1.4], 0.3], ['click', ['c', 1.0], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      quay(k, [[0, 720, 560, 0.96], ['b', 1290, 600, 1.02]], () => {
        nen(k, dk('#8a8478', 0.35));
        ngo(k, { time: 'chang', nam: 2026, den: true });
        denCuaSo(k);
        gheDau(k, NGO.ghe, 900, 1.15, { dk: 0.2 });
        shade2(k, 0.5, [NGO_DEN(700), { x: 900, y: 100, r: 1400 }], { vig: 0.55 });
      });
      tag(k, '2026', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      // cận bếp: hai bát cháo, bát sành mẻ miệng và bát của bà; muôi rót vào bát thứ hai
      const u = tien(k, k.cue('b', 0.6), 2.8, 'linear');
      quay(k, [['b', 960, 560, 1.0], ['c', 965, 580, 1.1]], () => {
        bepMoi(k);
        batSanh(k, 830, 880, 1.8, { chao: 1, hot: 1 });
        batTrang(k, 1105, 880, 1.75, { chao: u > 0.45 ? 1 : 0, hot: u > 0.45 ? 1 : 0 });
        const o = { w: 84, skin: TOI_39.skin, sleeve: TOI_39.top, cuff: 60, pose: 'grip', taper: 1.4 };
        const [x0, y0, x1, y1] = datTay(1130, 545, 2.35, o, 220, 30, 720);
        const S = diemTay(x0, y0, x1, y1, o, 70, 24), E = diemTay(x0, y0, x1, y1, o, 230, 32);
        const lip = muoi(k, S[0], S[1], E[0], E[1], { s: 0.95, tilt: -0.5, kim: true, chao: u < 0.9 });
        tayCan(k, x0, y0, x1, y1, o);
        dongChao(k, lip[0], lip[1], 1105, 880 - 60 * 1.75, cl(u * 8) * cl((1 - u) * 6), 11);
        shade2(k, 0.3, [{ x: 960, y: 400, r: 1000, warm: 0.6 }], { vig: 0.55 });
      });
      return;
    }
    // chập tối, đầu ngõ: tôi (39 tuổi) quỳ đặt hai bát lên cái ghế đẩu cũ dưới cột đèn
    const w = tien(k, k.cue('c', 1.4), 1.2, 'inOut');
    quay(k, [['c', 1440, 690, 1.25], [k.d, 1460, 700, 1.32]], () => {
      nen(k, dk('#8a8478', 0.35));
      ngo(k, { time: 'chang', nam: 2026, den: true });
      denCuaSo(k);
      gheDau(k, NGO.ghe, 900, 1.15, { bat: { chao: 1, hot: 1 }, bat2: { chao: 1, hot: 1 } });
      const x = 1395, y = 900, h = 340, o = { view: 'side', action: 'kneel' };
      const [arms] = voi(TOI_39, x, y, h, o, [lerp(1520, 1452, w), lerp(780, 840, w)], [lerp(1470, 1440, w), lerp(790, 846, w)]);
      chanNgoi(k, x, y, h, TOI_39, { mode: 'kneel' });
      ch(k, x, y, h, { ...TOI_39, ...o, face: 'calm', arms, look: 0.2 });
      shade2(k, 0.55, [NGO_DEN(720), { x: 1500, y: 700, r: 360, warm: 0.6 }], { vig: 0.58 });
    });
  },
};

// s41 — sáng mười sáu: hai bát sạch trơn, hai cái thìa đặt ngang miệng bát, nằm sát vào nhau; giữ hình đến hết.
export const s41 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['chime', ['b', 2.2], 0.3], ['wind', 'c', 0.25]],
  draw(k) {
    const sang = () => {
      nen(k, dk('#8a8478', 0.15));
      ngo(k, { time: 'sang', nam: 2026 });
      gheDau(k, NGO.ghe, 900, 1.15, { bat: { sach: true, thia: true }, bat2: { sach: true, thia: true } });
      shade2(k, 0.2, [{ x: 1300, y: 300, r: 1500, warm: 0.5 }], { vig: 0.5 });
    };
    if (k.t < k.cue('b')) { quay(k, [[0, 1380, 640, 1.05], ['b', 1470, 680, 1.25]], sang); return; }
    // cận ghế đẩu: đẩy máy chậm đến hết
    quay(k, [['b', 1502, 735, 2.3], [k.d, 1502, 742, 2.95]], sang);
    quote(k, 'Bát của bà, bà có ăn không, hay lại nhường cho em?', k.cue('c', 1.6), { color: AMBER, size: 58 });
  },
};

// ===================== CUỐI VIDEO =====================
// Poster tập sau (khung 1120×600, x 400–1520, y 200–800): đêm trăng, bờ ao, bụi tre đen, một cậu bé đứng ở bờ ao nhìn từ sau lưng.
const BE_SAU = { kind: 'kid', skin: '#c89a74', hair: 'short', hairColor: '#1e1610', top: '#d8d0c0', topStyle: 'tee', sleeve: 'short', pants: '#3a3a4a', shoes: '#c89a74' };
export function artNext(k) {
  const { ctx } = k, t = T(k);
  const g = ctx.createLinearGradient(0, 180, 0, 620); g.addColorStop(0, '#0a1222'); g.addColorStop(1, '#24304a'); ctx.fillStyle = g; ctx.fillRect(380, 180, 1160, 640);
  ctx.fillStyle = '#e8e4d0'; for (let i = 0; i < 26; i++) { ctx.globalAlpha = 0.4 + 0.4 * Math.sin(t * 1.5 + i * 1.7); ctx.beginPath(); ctx.arc(400 + R(k, i + 3000) * 1120, 196 + R(k, i + 3040) * 260, 1.4 + R(k, i + 3080) * 1.6, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  const mg = ctx.createRadialGradient(760, 300, 30, 760, 300, 160); mg.addColorStop(0, 'rgba(236,230,204,0.45)'); mg.addColorStop(1, 'rgba(236,230,204,0)'); ctx.fillStyle = mg; ctx.fillRect(600, 140, 320, 320);
  P(ctx, '#ece6cc', 0, () => ctx.arc(760, 300, 44, 0, TAU));
  // rặng tre xa bên kia ao
  ctx.fillStyle = '#121a1a'; for (let i = 0; i < 20; i++) { const x = 380 + i * 62, hh = 60 + R(k, i + 3120) * 70; ctx.beginPath(); ctx.ellipse(x, 560 - hh * 0.4, 46, hh * 0.6, 0, 0, TAU); ctx.fill(); } ctx.fillRect(380, 540, 1160, 30);
  // mặt ao + bóng trăng
  P(ctx, '#121c2a', 0, () => ctx.rect(380, 566, 1160, 260));
  ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { const y = 584 + i * 7 + R(k, i + 3010) * 4, w = (34 - i * 1.6) * (0.6 + 0.5 * R(k, i + 3020)) + 6 * Math.sin(t * 1.3 + i), cx = 760 + (R(k, i + 3030) - 0.5) * 30 + Math.sin(t * 0.9 + i) * 5; ctx.strokeStyle = `rgba(236,230,204,${0.5 - i * 0.03})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx - w, y); ctx.quadraticCurveTo(cx, y - 2, cx + w, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(160,180,200,0.15)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(420 + i * 160, 640 + i * 20); ctx.lineTo(520 + i * 160, 640 + i * 20); ctx.stroke(); }
  // bờ ao (cỏ) phía trước
  P(ctx, '#1a2418', 3, () => { ctx.moveTo(380, 700); ctx.quadraticCurveTo(700, 660, 1000, 690); ctx.quadraticCurveTo(1200, 710, 1540, 680); ctx.lineTo(1540, 830); ctx.lineTo(380, 830); ctx.closePath(); });
  ctx.strokeStyle = '#2a3a26'; ctx.lineWidth = 2.5; for (let i = 0; i < 50; i++) { const x = 390 + R(k, i + 3160) * 1140, y = 700 + R(k, i + 3220) * 110; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (R(k, i + 3280) - 0.5) * 10, y - 12 - R(k, i + 3340) * 10); ctx.stroke(); }
  // bụi tre đen bên phải (thân + lá)
  // bụi tre đen bên phải: thân cong toả ra từ một gốc, ngọn rủ, tán lá dày
  ctx.lineCap = 'round';
  const tre = [];
  for (let i = 0; i < 13; i++) { const p0 = [1340 + (i - 6) * 8, 740], p2 = [1170 + i * 32 + Math.sin(t * 0.7 + i) * 6, 190 + Math.abs(i - 6) * 22], p1 = [p0[0] + (p2[0] - p0[0]) * 0.15, 470]; tre.push([p0, p1, p2]);
    ctx.strokeStyle = '#040605'; ctx.lineWidth = 9 - Math.abs(i - 6) * 0.6; ctx.beginPath(); ctx.moveTo(...p0); ctx.quadraticCurveTo(...p1, ...p2); ctx.stroke(); }
  ctx.fillStyle = '#050806';
  for (let i = 0; i < 110; i++) { const [p0, p1, p2] = tre[i % 13], u = 0.45 + R(k, i + 3400) * 0.6, v = 1 - u, x = v * v * p0[0] + 2 * v * u * p1[0] + u * u * p2[0] + (R(k, i + 3460) - 0.5) * 60, y = v * v * p0[1] + 2 * v * u * p1[1] + u * u * p2[1] + (R(k, i + 3500) - 0.3) * 50;
    ctx.save(); ctx.translate(x, y); ctx.rotate((R(k, i + 3520) - 0.5) * 1.6 + Math.sin(t * 0.8 + i) * 0.06); ctx.beginPath(); ctx.ellipse(0, 0, 40, 8, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  // cậu bé đứng ở bờ ao, nhìn từ sau lưng, nhìn ra bụi tre
  lung(k, 960, 742, 200, BE_SAU, { arms: 'down' });
  k.darkness(0.5, [{ x: 760, y: 300, r: 520 }, { x: 960, y: 650, r: 340 }]);
}
// Mời đăng ký (dưới dòng tên kênh, quanh (960, 960)): ghế đẩu có hai bát cháo dưới đèn đường ban đêm, tĩnh lặng.
export function artSub(k) {
  const { ctx } = k, x = 960;
  P(ctx, '#3a3832', 0, () => ctx.rect(x - 520, 820, 1040, 320));
  ctx.strokeStyle = 'rgba(20,18,14,0.4)'; ctx.lineWidth = 2; for (let i = 0; i < 8; i++) { const cx = x - 400 + R(k, i + 3600) * 800, cy = 1050 + R(k, i + 3620) * 60; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 40, cy + 6); ctx.lineTo(cx + 66, cy - 4); ctx.stroke(); }
  // quầng sáng hình nón của đèn đường
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const cg = ctx.createLinearGradient(0, 800, 0, 1110); cg.addColorStop(0, 'rgba(255,206,130,0.04)'); cg.addColorStop(1, 'rgba(255,206,130,0.22)');
  ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(x - 40, 800); ctx.lineTo(x + 40, 800); ctx.lineTo(x + 330, 1110); ctx.lineTo(x - 330, 1110); ctx.closePath(); ctx.fill();
  ctx.restore();
  P(ctx, 'rgba(255,214,150,0.18)', 0, () => ctx.ellipse(x, 1100, 330, 36, 0, 0, TAU));
  gheDau(k, x, 1100, 1.15, { bat: { chao: 1, hot: 1 }, bat2: { chao: 1, hot: 1 } });
  // viền tối hình elip: mép ngõ chìm hẳn vào nền của cảnh mời đăng ký
  ctx.save(); ctx.translate(x, 990); ctx.scale(1, 0.6);
  const vg = ctx.createRadialGradient(0, 0, 0, 0, 0, 440); vg.addColorStop(0.45, 'rgba(7,8,12,0)'); vg.addColorStop(0.72, 'rgba(7,8,12,0.4)'); vg.addColorStop(0.95, 'rgba(7,8,12,1)');
  ctx.fillStyle = vg; ctx.fillRect(-700, -700, 1400, 1400); ctx.restore();
  const bg = ctx.createLinearGradient(0, 1100, 0, 1140); bg.addColorStop(0, 'rgba(7,8,12,0)'); bg.addColorStop(1, 'rgba(7,8,12,1)'); ctx.fillStyle = bg; ctx.fillRect(x - 540, 1100, 1080, 60);
}
