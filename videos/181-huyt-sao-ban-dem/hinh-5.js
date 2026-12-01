// Hình chương 6 "Cái đuôi láy" (s31–s39) + poster tập sau / mời đăng ký (artNext, artSub) — Huýt Sáo Ban Đêm.
// Lời ở video.js, bộ hình chung ở chung.js (không sửa). Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay() (như tập 172/178): phụ đề cứng ở y ≈ 975–1035 của dải hình,
// nên người / đồ vật chính luôn nằm trên y ≈ 940 của dải hình.
// Cận mặt: búp bê TO vẽ thẳng trên khung (can()), nền phía sau phóng mờ bằng nenSoi(); thân tràn khỏi mép dưới.
// HỒI TƯỞNG 1953 (s33–s35): vẽ màu thường rồi cold(k) sau shade. Ông Út KHÔNG BAO GIỜ hiện mặt (chỉ bàn tay trong hầm).
// s38 là khoảnh khắc "không thể" DUY NHẤT: ván lún + vệt chân trần ướt khô dần. Không vẽ người / bóng / hình mờ nào trên ván.
import { shade, cold, quote, tag, chapter } from '/channel/nhan-gian.js';
import { suong } from '/channel/nhan-gian-babi.js';
import {
  AMBER, COLD, tayCan, ch, dk, linh,
  TOI_10, TOI_38, ONG, ONG_20, ONG_CUU, CUU_16, UT,
  denHK, denPin, vetChan, gon, aoNha, AO, aoTre, TRE, vanCau, VAN, buongOng, BUONG, benDo, BEN, doNgang, dong,
} from './chung.js';

// ---------- máy quay + hàm phụ (chép từ 172/178) ----------
const TAU = Math.PI * 2, LINE = '#2c1f17', D = Math.PI / 180;
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
const T = (k) => k.gt ?? 0;
const R = (k, i) => k.rand(Math.abs(Math.round(i)) + 11);
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - t0) / Math.max(0.01, dur)));
const noi = (k, t0, t1, a = 0.55) => (k.t > t0 && k.t < t1 ? a : 0);
const cu = (k, c) => (Array.isArray(c) ? k.cue(c[0], c[1]) : k.cue(c));
// mốc giữa hai cue: f = 0 → c0, 1 → c1
const giua = (k, c0, c1, f) => k.cue(c0) + (k.cue(c1) - k.cue(c0)) * f;
// shade() phủ tối thế giới 1920×HX để soi() hạ máy quay xuống thấp mà mép dưới không bị sáng.
const HX = 1700;
function shade2(k, a, lights, o) { const H = k.H; k.H = HX; try { shade(k, a, lights, o); } finally { k.H = H; } }
// Máy quay riêng trong cảnh: điểm thế giới (x, y) hiện ở giữa dải hình, phóng s.
function soi(k, x, y, s, fn) {
  const m = 540 / s, n = 450 / s;
  y = Math.max(m, Math.min(HX - m, y)); x = Math.max(n, Math.min(1920 - n, x));
  k.group({ x: 960, y: 540, s }, () => k.group({ x: -x, y: -y }, fn));
}
// Nền phóng (cận cảnh): như soi() nhưng giữ khung trong vùng nền cached (0..1920 × 0..1080).
function nenSoi(k, x, y, s, fn) {
  const m = 540 / s, n = 450 / s;
  y = Math.max(m, Math.min(1080 - m, y)); x = Math.max(n, Math.min(1920 - n, x));
  k.group({ x: 960, y: 540, s }, () => k.group({ x: -x, y: -y }, fn));
}
function cam(k, keys) {
  const ts = keys.map((q) => cu(k, q[0]));
  let i = 0; while (i < keys.length - 1 && k.t >= ts[i + 1]) i++;
  const a = keys[i], b = keys[i + 1];
  if (!b || k.t <= ts[i]) return a.slice(1);
  const u = k.ease.inOut(cl((k.t - ts[i]) / (ts[i + 1] - ts[i])));
  return [1, 2, 3].map((j) => lerp(a[j], b[j], u));
}
const quay = (k, keys, fn) => { const [x, y, s] = cam(k, keys); soi(k, x, y, s, fn); };
const quayNen = (k, keys, fn) => { const [x, y, s] = cam(k, keys); nenSoi(k, x, y, s, fn); };

// ---------- búp bê: hình học ----------
const KB = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
const KW = { man: 15.5, woman: 14, kid: 13, old: 14.5 };
// Điểm (lx, ly) trên búp bê (đơn vị búp bê, gốc ở chân) → toạ độ thế giới (tính nhún, khom của người già, gật đầu khi nói).
function dpt(k, Pr, x, y, h, o, lx, ly, head = true) {
  const kind = Pr.kind ?? 'man', [body, R0] = KB[kind], s = h / (body + R0 * 1.9 + 2), dir = o.flip ? -1 : 1;
  const act = o.action ?? 'stand', cut = act === 'sit' ? body * 0.32 : act === 'kneel' ? body * 0.28 : 0;
  const ph = act === 'walk' ? (o.dist ?? x / s) / 18 : 0;
  const bob = act === 'walk' ? -Math.abs(Math.sin(ph * Math.PI)) * 2.2 : Math.sin(T(k) * 1.7 + (o.phase ?? 0)) * 0.35;
  const sway = act === 'walk' ? Math.sin(ph * Math.PI) * (o.view === 'side' ? 1.5 : 3) * D : 0;
  const th = sway + (o.lean ?? 0) * D + (kind === 'old' ? 4 * D : 0);
  let px = lx, py = ly;
  if (head) {
    const hy = -body - R0 * 0.78, pv = hy + R0 * 0.9, nod = (o.tilt ?? 0) * D + (o.talk ? Math.sin(T(k) * 6.5 + (o.phase ?? 0)) * 1.2 * D * o.talk : 0);
    const c = Math.cos(nod), sn = Math.sin(nod), dx = px, dy = py - pv; px = dx * c - dy * sn; py = pv + dx * sn + dy * c;
  }
  const c = Math.cos(th), sn = Math.sin(th);
  return [x + dir * s * (px * c - py * sn), y + s * (px * sn + py * c + bob + cut), s];
}
// Cận mặt: búp bê to, tâm đầu ở (cx, cy), bán kính đầu r px. Thân tràn khỏi mép dưới khung. Trả { x, y, h, s, o }.
function can(k, Pr, cx, cy, r, o = {}) {
  const kind = Pr.kind ?? 'man', [body, R0] = KB[kind], s = r / R0, h = s * (body + R0 * 1.9 + 2), dir = o.flip ? -1 : 1;
  const th = (o.lean ?? 0) * D + (kind === 'old' ? 4 * D : 0), up = body + R0 * 0.78;
  const x = cx - dir * Math.sin(th) * up * s, y = cy + Math.cos(th) * up * s;
  const oo = { view: 'front', ...o, shadow: false, vw: 0 };
  ch(k, x, y, h, { ...Pr, ...oo });
  return { x, y, h, s, o: oo };
}
// Miệng của búp bê (toạ độ thế giới) + bán kính đầu (px).
function mieng(k, Pr, c) {
  const kind = Pr.kind ?? 'man', [body, R0] = KB[kind], hy = -body - R0 * 0.78, side = c.o.view === 'side';
  const [mx, my, s] = dpt(k, Pr, c.x, c.y, c.h, c.o, side ? R0 * 0.71 : 0, hy + R0 * 0.55);
  return [mx, my, R0 * s];
}
// Môi chụm huýt sáo (nhìn thẳng) đè lên nét miệng cũ. amt 0..1 độ chụm · run (run run).
function moiHuyt(k, Pr, c, amt = 1) {
  const { ctx } = k, [mx, my, r] = mieng(k, Pr, c), lw = Math.max(2, r * 0.055);
  ctx.save(); ctx.translate(mx, my);
  P(ctx, Pr.skin, 0, () => ctx.ellipse(0, -r * 0.01, r * 0.17, r * 0.075, 0, 0, TAU));             // xoá nét miệng cũ
  ctx.strokeStyle = 'rgba(70,40,26,0.28)'; ctx.lineWidth = lw * 0.4; ctx.lineCap = 'round';           // nếp nhăn quanh môi (người già)
  for (const a of [-2.2, -0.95, 0.95, 2.2]) { ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.105, Math.sin(a) * r * 0.085); ctx.quadraticCurveTo(Math.cos(a) * r * 0.125, Math.sin(a) * r * 0.11, Math.cos(a) * r * 0.13, Math.sin(a) * r * 0.125); ctx.stroke(); }
  P(ctx, dk(Pr.skin, 0.22), lw, () => ctx.ellipse(0, 0, r * (0.07 + 0.035 * amt), r * 0.07, 0, 0, TAU));   // môi chụm
  P(ctx, '#2e1610', 0, () => ctx.ellipse(0, r * 0.004, r * 0.026 * (0.6 + 0.4 * amt), r * 0.022, 0, 0, TAU)); // lỗ huýt
  P(ctx, 'rgba(255,230,210,0.22)', 0, () => ctx.ellipse(-r * 0.03, -r * 0.035, r * 0.03, r * 0.012, 0, 0, TAU));
  ctx.restore();
}
// Môi mím chặt (nhìn thẳng): nét thẳng căng, hai khoé lõm.
function moiMim(k, Pr, c) {
  const { ctx } = k, [mx, my, r] = mieng(k, Pr, c), lw = Math.max(2, r * 0.05);
  ctx.save(); ctx.translate(mx, my);
  P(ctx, Pr.skin, 0, () => ctx.ellipse(0, 0, r * 0.15, r * 0.08, 0, 0, TAU));
  ctx.strokeStyle = LINE; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-r * 0.1, r * 0.006); ctx.quadraticCurveTo(0, -r * 0.006, r * 0.1, r * 0.006); ctx.stroke();
  ctx.lineWidth = lw * 0.6; ctx.strokeStyle = 'rgba(70,40,26,0.55)';
  for (const sg of [-1, 1]) { ctx.beginPath(); ctx.arc(sg * r * 0.115, 0, r * 0.022, sg > 0 ? -1.4 : Math.PI - 1.7, sg > 0 ? 1.7 : Math.PI + 1.4); ctx.stroke(); }
  ctx.restore();
}
// Hơi thở trắng (đêm rét) từ (x, y): ba làn mờ bay lên + dạt theo dir.
function hoiTho(k, x, y, r, a = 1, dir = -1) {
  if (a <= 0) return; const { ctx } = k, t = T(k);
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const u = (t * 0.55 + i / 3) % 1, px = x + dir * u * r * 0.7 + Math.sin(t * 2 + i) * r * 0.04, py = y + r * 0.05 - u * r * 0.55, rr = r * (0.08 + u * 0.32);
    const g = ctx.createRadialGradient(px, py, 0, px, py, rr); g.addColorStop(0, `rgba(226,232,238,${0.28 * a * Math.sin(u * Math.PI)})`); g.addColorStop(1, 'rgba(226,232,238,0)');
    ctx.fillStyle = g; ctx.fillRect(px - rr, py - rr, rr * 2, rr * 2);
  }
  ctx.restore();
}
// Hai chân người ngồi nhìn nghiêng (ch(..., { action: 'sit' }) không vẽ chân). Vẽ TRƯỚC thân. o.floor chỗ bàn chân · o.flip.
function chanNgoi(k, x, y, h, Pr, o = {}) {
  const kind = Pr.kind ?? 'man', [body, r0] = KB[kind], s = h / (body + r0 * 1.9 + 2), d = o.flip ? -1 : 1, B = body * s, lw = 1.15 * s, w = KW[kind] * 0.8 * s;
  const fy = o.floor ?? y, { ctx } = k;
  const hip = [x + d * 0.06 * B, y - 0.12 * B], knee = [x + d * 0.5 * B, y - 0.1 * B], foot = [x + d * 0.53 * B, fy - 0.04 * B];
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
// Người nhìn từ sau lưng (chép lung() tập 178): búp bê nhìn thẳng, phủ tóc kín mặt.
function lung(k, x, y, h, Pr, o = {}) {
  const kind = Pr.kind ?? 'man', [body, r0] = KB[kind], s = h / (body + r0 * 1.9 + 2);
  const act = o.action ?? 'stand', ph = act === 'walk' ? x / s / 18 : 0;
  const info = ch(k, x, y, h, { ...Pr, topStyle: 'lung', view: 'front', face: 'calm', arms: o.arms ?? 'down', action: act, lean: o.lean, hat: null, vw: 0, alpha: o.alpha, phase: o.phase, shadow: o.shadow });
  const bob = act === 'walk' ? -Math.abs(Math.sin(ph * Math.PI)) * 2.2 : Math.sin(T(k) * 1.7 + (o.phase ?? 0)) * 0.35;
  const th = (act === 'walk' ? Math.sin(ph * Math.PI) * 3 * D : 0) + (o.lean ?? 0) * D + (kind === 'old' ? 4 * D : 0);
  const cut = act === 'sit' ? body * 0.32 : act === 'kneel' ? body * 0.28 : 0, hy = -body - r0 * 0.78;
  const hx = x - s * hy * Math.sin(th), hyw = y + s * (hy * Math.cos(th) + bob + cut), r = r0 * s, lw = 1.15 * s, hc = Pr.hairColor ?? '#1e1610';
  const { ctx } = k; ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  ctx.translate(hx, hyw); ctx.rotate(th);
  const head = () => { ctx.moveTo(-r, 0); ctx.bezierCurveTo(-r, -r * 1.32, r, -r * 1.32, r, 0); ctx.bezierCurveTo(r, r * 0.78, r * 0.55, r * 0.98, 0, r * 0.98); ctx.bezierCurveTo(-r * 0.55, r * 0.98, -r, r * 0.78, -r, 0); ctx.closePath(); };
  P(ctx, dk(Pr.skin ?? '#c89a74', 0.12), lw, head);
  P(ctx, hc, lw, () => { ctx.moveTo(-r * 1.01, 0.2 * r); ctx.bezierCurveTo(-r, -r * 1.32, r, -r * 1.32, r * 1.01, 0.2 * r); ctx.bezierCurveTo(r * 0.92, r * 0.62, r * 0.5, r * 0.78, 0, r * 0.8); ctx.bezierCurveTo(-r * 0.5, r * 0.78, -r * 0.92, r * 0.62, -r * 1.01, 0.2 * r); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = lw * 0.7;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * r * 0.28, -r * 0.9); ctx.quadraticCurveTo(i * r * 0.34, 0, i * r * 0.22, r * 0.5); ctx.stroke(); }
  for (const sg of [-1, 1]) P(ctx, dk(Pr.skin ?? '#c89a74', 0.08), lw * 0.9, () => ctx.ellipse(sg * r * 0.98, r * 0.16, r * 0.14, r * 0.2, 0, 0, TAU)); // tai
  ctx.restore();
  return info;
}
// Cận lưng (đầu nhìn từ sau, to): như can() nhưng vẽ lung().
function canLung(k, Pr, cx, cy, r, o = {}) {
  const kind = Pr.kind ?? 'man', [body, R0] = KB[kind], s = r / R0, h = s * (body + R0 * 1.9 + 2);
  const th = (o.lean ?? 0) * D + (kind === 'old' ? 4 * D : 0), up = body + R0 * 0.78;
  lung(k, cx - Math.sin(th) * up * s, cy + Math.cos(th) * up * s, h, Pr, { ...o, shadow: false });
}

// ---------- bàn tay cận cảnh (hệ toạ độ tayCan: cổ tay (0, 0), dọc cánh tay là +x, đơn vị w 60) ----------
function trongTay(k, x0, y0, x1, y1, o, fn) { const { ctx } = k, u = (o.w ?? 60) / 60, a = Math.atan2(y1 - y0, x1 - x0); ctx.save(); ctx.translate(x1, y1); ctx.rotate(a); ctx.scale(u, o.mirror ? -u : u); fn(ctx); ctx.restore(); }
function diemTay(x0, y0, x1, y1, o, lx, ly) { const u = (o.w ?? 60) / 60, a = Math.atan2(y1 - y0, x1 - x0), c = Math.cos(a), s = Math.sin(a), yy = (o.mirror ? -1 : 1) * ly * u, xx = lx * u; return [x1 + xx * c - yy * s, y1 + xx * s + yy * c]; }
function datTay(tx, ty, a, o, lx, ly, L = 700) { const u = (o.w ?? 60) / 60, c = Math.cos(a), s = Math.sin(a), yy = (o.mirror ? -1 : 1) * ly * u, xx = lx * u; const x1 = tx - (xx * c - yy * s), y1 = ty - (xx * s + yy * c); return [x1 - c * L, y1 - s * L, x1, y1]; }

// ---------- nền phụ ----------
const DKT = { chieu: 0.1, sam: 0.38, dem: 0.58, sang: 0.12, trua: 0 };
// Lấp phần thế giới dưới y 1078 của aoNha (bờ trái + nước) khi soi() hạ máy quay.
function nenAo(k, time = 'sam') {
  const { ctx } = k, d = DKT[time] ?? 0.4;
  ctx.fillStyle = dk('#1e2a28', d); ctx.fillRect(-300, 1076, 2520, 900);
  ctx.fillStyle = dk('#4a3a28', d); ctx.beginPath(); ctx.moveTo(-300, 1076); ctx.lineTo(482, 1076); ctx.lineTo(470, 1980); ctx.lineTo(-300, 1980); ctx.closePath(); ctx.fill();
}
const nen = (k, c, y0 = 1076) => { k.ctx.fillStyle = c; k.ctx.fillRect(-300, y0, 2520, 1000); };
// Nối ba tấm ván của vanCau xuống dưới y 1080 (khi soi() hạ máy quay) + nước hai bên.
function vanNoi(k, d = 0.58) {
  const { ctx } = k;
  ctx.fillStyle = dk('#141c1a', d); ctx.fillRect(-300, 1076, 2520, 900);
  for (let i = 0; i < 3; i++) {
    const a0 = -VAN.w0 / 2 + (i * VAN.w0) / 3 + 6, a1 = a0 + VAN.w0 / 3 - 12, b0 = -VAN.w1 / 2 + (i * VAN.w1) / 3 + 3, b1 = b0 + VAN.w1 / 3 - 6;
    const X = (a, bb, y) => VAN.x + a + (bb - a) * (VAN.y0 + 140 - y) / (VAN.y0 + 140 - VAN.y1);
    P(ctx, dk(['#8a6a44', '#7a5c3a', '#94744c'][i], d), 0, () => { ctx.moveTo(X(a0, b0, 1074), 1074); ctx.lineTo(X(a1, b1, 1074), 1074); ctx.lineTo(X(a1, b1, 1500), 1500); ctx.lineTo(X(a0, b0, 1500), 1500); ctx.closePath(); });
    ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(a0, b0, 1074), 1074); ctx.lineTo(X(a0, b0, 1500), 1500); ctx.moveTo(X(a1, b1, 1074), 1074); ctx.lineTo(X(a1, b1, 1500), 1500); ctx.stroke();
  }
}
// mặt bờ ao gần (đường cong trên của bờ trái trong aoNha) tại x
function boY(x) { let best = 0, bd = 1e9; for (let i = 0; i <= 200; i++) { const t = i / 200, xx = (1 - t) ** 2 * -300 + 2 * t * (1 - t) * 200 + t * t * 500; if (Math.abs(xx - x) < bd) { bd = Math.abs(xx - x); best = t; } } const t = best; return (1 - t) ** 2 * 820 + 2 * t * (1 - t) * 830 + t * t * 900; }

// Nón lá nằm (nhìn nghiêng), (x, y) = tâm vành.
function nonLa(k, x, y, s = 1, rot = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const cone = () => { ctx.moveTo(-112, 0); ctx.quadraticCurveTo(-42, -40, 0, -100); ctx.quadraticCurveTo(42, -40, 112, 0); ctx.quadraticCurveTo(0, 22, -112, 0); ctx.closePath(); };
  P(ctx, '#c4b07c', 3, cone);
  ctx.save(); ctx.beginPath(); cone(); ctx.clip();
  ctx.strokeStyle = 'rgba(110,90,50,0.45)'; ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { const f = i / 6; ctx.beginPath(); ctx.moveTo(-112 * f, -100 * (1 - f) + 4); ctx.quadraticCurveTo(0, -100 * (1 - f) + 22 * f, 112 * f, -100 * (1 - f) + 4); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = '#8a7444'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 4, 112, 12, 0, 0, Math.PI); ctx.stroke();
  ctx.restore();
}

// Lá tre khẽ động (đè lên tán bụi tre của aoNha): stir 0..1 (lúc có tiếng huýt).
function laTre(k, stir = 0, d = 0.58) {
  const { ctx } = k, t = T(k);
  for (let i = 0; i < 56; i++) {
    const a = R(k, i + 900) * TAU, rr = Math.sqrt(R(k, i + 960)), x = AO.tre.x + Math.cos(a) * rr * 320, y = 230 + Math.sin(a) * rr * 170;
    const sw = (0.05 + 0.2 * stir) * Math.sin(t * (1.6 + stir * 3.2) + i * 1.7);
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.9 + (R(k, i + 1020) - 0.5) * 1.4 + sw);
    for (let m = 0; m < 4; m++) { const L = 30 + R(k, i * 4 + m + 1100) * 22; ctx.save(); ctx.rotate((m - 1.5) * 0.35 + sw * 0.6); ctx.fillStyle = dk(['#3e5a2a', '#4e6a30', '#36502a', '#5a7438'][(i + m) % 4], d + 0.05); ctx.beginPath(); ctx.ellipse(L * 0.5, 0, L * 0.5, 4.2, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
}

// ---------- s31: bến đò ----------
// Cọc buộc đò (cận): cọc gỗ đứng, vỏ sần; dây thừng quấn ba vòng, một đầu căng về phía đò.
function cocCan(k, x, y0, y1, w, tug) {
  const { ctx } = k;
  P(ctx, '#5e4430', 4, () => { ctx.moveTo(x - w / 2, y1); ctx.lineTo(x - w / 2 + 6, y0); ctx.lineTo(x + w / 2 + 6, y0); ctx.lineTo(x + w / 2, y1); ctx.closePath(); });
  P(ctx, '#8a6a48', 3, () => ctx.ellipse(x + 6, y0, w / 2, 10, 0, 0, TAU));
  ctx.strokeStyle = 'rgba(30,18,10,0.45)'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = y0 + 40 + i * 92; ctx.beginPath(); ctx.moveTo(x - w / 2 + 8, yy); ctx.quadraticCurveTo(x - 4, yy + 26, x + 2, yy + 64); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,230,190,0.16)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + w / 2 - 12, y0 + 20); ctx.lineTo(x + w / 2 - 16, y1); ctx.stroke();
  // dây căng về phía đò (sang phải)
  const ry = 520, rope = (ax, ay, bx, by, cx, cy) => { ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(cx, cy, bx, by); ctx.strokeStyle = LINE; ctx.lineWidth = 22; ctx.stroke(); ctx.strokeStyle = '#b09460'; ctx.lineWidth = 15; ctx.stroke(); ctx.strokeStyle = 'rgba(90,70,40,0.6)'; ctx.lineWidth = 2; ctx.setLineDash([7, 9]); ctx.stroke(); ctx.setLineDash([]); };
  rope(x + w / 2, ry + 18, 1700, 610, 1300, 560 + 10 * tug);
  // ba vòng quấn quanh cọc
  for (let i = 0; i < 3; i++) { const yy = ry - 20 + i * 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - w / 2 - 4, yy + 8); ctx.lineTo(x + w / 2 + 4, yy - 6); ctx.strokeStyle = LINE; ctx.lineWidth = 22; ctx.stroke(); ctx.strokeStyle = i % 2 ? '#a88a56' : '#b89a64'; ctx.lineWidth = 15; ctx.stroke(); }
}
// Ruộng / bờ ruộng: hai người đi bộ (s31 c2).

export const s31 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25]],
  draw(k) {
    const b = k.cue('b'), c = k.cue('c'), c2 = k.cue('c', 1.9);
    if (k.t < b) {
      // sáng, bến đò: tôi đứng trên bậc đất kể, ông Cửu ngồi trên đò lắng nghe
      quay(k, [[0, 735, 650, 1.12], ['b', 755, 660, 1.2]], () => {
        benDo(k, { time: 'sang' });
        nen(k, dk('#5a4a34', 0.12));
        doNgang(k, 1000, 845, 0.95, { part: 'back' });
        const oC = { view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'hold', look: 0.3 };
        ch(k, 862, 812, 320, { ...ONG_CUU, ...oC });
        doNgang(k, 1000, 845, 0.95, { part: 'front', day: true });
        ch(k, 600, 796, 250, { ...TOI_10, view: 'side', face: 'sad', arms: 'down', talk: noi(k, 0.4, b - 0.3, 0.45) });
        shade2(k, 0.18, [{ x: 900, y: 300, r: 1600 }], { vig: 0.45 });
      });
      chapter(k, 6, 'Cái đuôi láy');
      tag(k, 'SÁNG HÔM SAU · BẾN ĐÒ', 3.4);
      return;
    }
    if (k.t < c) {
      // cận ông Cửu: mặt méo đi, rưng rưng
      nenSoi(k, 900, 560, 1.7, () => benDo(k, { time: 'sang' }));
      const q = k.cue('q'); can(k, ONG_CUU, 950 + Math.sin(T(k) * 17) * 1.2, 455, 212, { face: 'sad', tears: 0.4 * tien(k, q, 1.5), talk: noi(k, q, c - 0.2, 0.5), tilt: -6 + 3 * Math.sin(T(k) * 1.3), arms: 'down' });
      shade(k, 0.22, [{ x: 960, y: 420, r: 900 }], { vig: 0.55 });
      quote(k, 'Ông mày tưởng thế à? Bốn mươi lăm năm, ông mày tưởng thế à?', 'q', { size: 54 });
      return;
    }
    if (k.t < c2) {
      // cận đôi tay già buộc dây đò vào cọc (chiều)
      const tug = Math.sin(T(k) * 6.5);
      nenSoi(k, 980, 700, 2.1, () => benDo(k, { time: 'chieu' }));
      cocCan(k, 960, 170, 1120, 118, tug);
      const oL = { w: 70, skin: ONG_CUU.skin, sleeve: ONG_CUU.top, cuff: 74, pose: 'grip', old: true, taper: 1.5 };
      tayCan(k, ...datTay(930, 668, -0.12, oL, 104, 4, 760), oL);
      const oR = { w: 70, skin: ONG_CUU.skin, sleeve: ONG_CUU.top, cuff: 74, pose: 'grip', old: true, taper: 1.5, mirror: true };
      const fx = 1170 + 26 * tug, fy = 470 - 12 * tug;
      // đầu dây thừng trong nắm tay phải
      k.ctx.lineCap = 'round'; k.ctx.beginPath(); k.ctx.moveTo(1000, 512); k.ctx.quadraticCurveTo(1090, 470, fx, fy); k.ctx.strokeStyle = LINE; k.ctx.lineWidth = 20; k.ctx.stroke(); k.ctx.strokeStyle = '#b89a64'; k.ctx.lineWidth = 13; k.ctx.stroke();
      tayCan(k, ...datTay(fx, fy, Math.PI + 0.55, oR, 104, 4, 760), oR);
      shade(k, 0.24, [{ x: 960, y: 500, r: 900, warm: 0.5 }], { vig: 0.55 });
      return;
    }
    // chiều: tôi đi trước, ông Cửu đi theo trên bờ ruộng về làng
    const u = tien(k, c2, k.d - c2, 'linear'), xT = lerp(840, 1010, u), xC = xT - 200;
    quay(k, [[c2, xT - 110, 690, 1.25], [k.d, xT - 100, 690, 1.28]], () => {
      dong(k, { time: 'chieu' });
      nen(k, dk('#5a4c36', 0.1));
      ch(k, xC, 850, 330, { ...ONG_CUU, view: 'side', action: 'walk', face: 'sad', arms: 'down' });
      ch(k, xT, 852, 250, { ...TOI_10, view: 'side', action: 'walk', face: 'calm', arms: 'down' });
      shade2(k, 0.22, [{ x: 1100, y: 300, r: 1500, warm: 0.5 }], { vig: 0.5 });
    });
  },
};

// ---------- s32–s35: hai ông già ở cầu ao ----------
const CUU0 = { ...ONG_CUU, hat: null };   // ông Cửu bỏ nón
// Ông Cửu ngồi đầu gần (cạnh bờ), ông ngồi đầu xa (ngoài mặt ao); ván ở y 880.
const VY = 880, XC = 520, XO = 830, HC = 300, HO = 305;
// Hai ông già ngồi trên ván cầu ao + tôi đứng sau trên bờ. o: { oFlip, oFace, oTalk, oTears, cFace, cTalk, cTears, cArms, toi }
function haiOng(k, o = {}) {
  nonLa(k, 455, 874, 0.34, -0.12);
  const oO = { view: 'side', action: 'sit', flip: o.oFlip ?? false, face: o.oFace ?? 'sad', talk: o.oTalk ?? 0, tears: o.oTears ?? 0, arms: 'hold', look: o.oLook ?? 0 };
  const oC = { view: 'side', action: 'sit', face: o.cFace ?? 'sad', talk: o.cTalk ?? 0, tears: o.cTears ?? 0, arms: o.cArms ?? 'hold', tilt: o.cTilt ?? 0 };
  chanNgoi(k, XO, VY, HO, ONG, { floor: VY + 82, flip: oO.flip });
  ch(k, XO, VY, HO, { ...ONG, ...oO });
  chanNgoi(k, XC, VY, HC, CUU0, { floor: VY + 82 });
  ch(k, XC, VY, HC, { ...CUU0, ...oC });
  if (o.toi !== false) ch(k, 335, boY(335), 250, { ...TOI_10, view: 'side', face: o.toiFace ?? 'sad', arms: 'down' });
}

export const s32 = {
  vx: 960,
  sfx: [['wind', 'a', 0.22], ['stinger', 'c', 0.3]],
  draw(k) {
    const a2 = giua(k, 'a', 'b', 0.5), b = k.cue('b'), c = k.cue('c');
    if (k.t < a2) {
      quay(k, [[0, 640, 760, 1.08], [a2, 660, 770, 1.14]], () => {
        aoNha(k, { time: 'sam', den: 1, beo: 0.5 });
        nenAo(k, 'sam');
        haiOng(k, {});
        shade2(k, 0.48, [{ x: 760, y: 380, r: 900, warm: 1, flicker: 1 }, { x: 700, y: 820, r: 520 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < b) {
      // nhìn từ bên kia ao: cầu ao nhỏ, hai ông già, cửa sổ buồng ông đã sáng đèn
      quay(k, [[a2, 1010, 560, 1.62], [b, 1030, 555, 1.72]], () => {
        aoTre(k, { time: 'sam', den: 1 });
        ch(k, 835, 624, 92, { ...CUU0, view: 'front', action: 'sit', face: 'sad', arms: 'hold' });
        ch(k, 940, 624, 94, { ...ONG, view: 'front', action: 'sit', face: 'sad', arms: 'hold' });
        ch(k, 772, 612, 78, { ...TOI_10, view: 'front', face: 'sad' });
        shade2(k, 0.5, [{ x: TRE.cua.x, y: TRE.cua.y + 30, r: 520, warm: 1, flicker: 1 }, { x: 880, y: 600, r: 380 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < c) {
      // ông Cửu nói với lưng ông
      quay(k, [[b, 690, 790, 1.42], [c, 700, 795, 1.5]], () => {
        aoNha(k, { time: 'sam', den: 1, beo: 0.5 });
        nenAo(k, 'sam');
        haiOng(k, { cTalk: noi(k, k.cue('q'), c - 0.2, 0.5), cFace: 'sad', oFace: 'blank', toi: false });
        shade2(k, 0.5, [{ x: 760, y: 380, r: 900, warm: 1, flicker: 1 }, { x: 680, y: 780, r: 480 }], { vig: 0.55 });
      });
      quote(k, 'Đêm ấy, tôi nấp cùng thằng Lành dưới hầm.', 'q', { color: COLD, size: 56 });
      return;
    }
    // cận ông: quay phắt lại, sững người
    const turned = k.t > c + 0.22, jolt = turned ? Math.exp(-(k.t - c - 0.22) * 6) * Math.sin((k.t - c) * 40) * 8 : 0;
    nenSoi(k, 700, 640, 1.8, () => { aoNha(k, { time: 'sam', den: 1, beo: 0.5 }); });
    can(k, ONG, 960 + jolt, 450, 190, { view: 'side', flip: turned, face: !turned ? 'blank' : k.t < c + 2 ? 'shock' : 'sad', arms: 'down', tilt: turned ? -3 : 4 });
    shade(k, 0.42, [{ x: 760, y: 360, r: 900, warm: 1, flicker: 1 }, { x: 960, y: 450, r: 520 }], { vig: 0.6 });
  },
};

// ---------- hồi tưởng 1953 ----------
// Nhìn từ trong bụi tre (qua kẽ tre) về nhà tranh năm 1953: cửa sổ buồng sáng đèn. o.ong: ông (20 tuổi) đứng ở cầu ao, lính sau lưng.
function nhin53(k, o = {}) {
  aoTre(k, { time: 'dem', nam: 1953, den: 1, khung: 1 });
  if (o.linhNha) linh(k, 792, 612, 96, { flip: false, alpha: 0.95 });
  if (o.ong) {
    linh(k, 846, 614, 98, { flip: false, sung: 'chia' });
    ch(k, 905, 628, 98, { ...ONG_20, view: 'front', face: 'blank', arms: 'down', vw: 0 });
  }
}
// Hầm dưới gốc tre (cận, tối): vách đất, rễ tre, khe sáng mờ phía trên.
function hamDat(k) {
  const { ctx, W } = k;
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#2a2016'); g.addColorStop(1, '#16110c'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1700);
  ctx.strokeStyle = 'rgba(70,52,34,0.6)'; ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const x = 300 + R(k, i + 1300) * 1320, y = -40 + R(k, i + 1330) * 420, l = 120 + R(k, i + 1360) * 260; ctx.lineWidth = 4 + R(k, i + 1390) * 7; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 40, y + l * 0.3, x - 30, y + l * 0.6, x + 20 * (R(k, i) - 0.5), y + l); ctx.stroke(); }
  ctx.fillStyle = 'rgba(90,70,48,0.28)'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.ellipse(300 + R(k, i + 1420) * 1320, 500 + R(k, i + 1460) * 600, 20 + R(k, i + 1500) * 40, 8 + R(k, i + 1540) * 10, 0, 0, TAU); ctx.fill(); }
  const lg = ctx.createRadialGradient(1180, 60, 10, 1180, 60, 520); lg.addColorStop(0, 'rgba(255,196,110,0.32)'); lg.addColorStop(1, 'rgba(255,196,110,0)'); ctx.fillStyle = lg; ctx.fillRect(600, -300, 1200, 900); // ánh đèn xa lọt qua khe
}

export const s33 = {
  vx: 960,
  sfx: [['heartbeat', ['c', 0.3], 0.3], ['heartbeat', ['c', 1.4], 0.3]],
  draw(k) {
    const a2 = giua(k, 'a', 'b', 0.45), b = k.cue('b'), c = k.cue('c');
    if (k.t < a2) {
      // hiện tại: ông Cửu kể, ông quay sang nghe
      quay(k, [[0, 680, 790, 1.4], [a2, 690, 795, 1.46]], () => {
        aoNha(k, { time: 'sam', den: 1, beo: 0.5 });
        nenAo(k, 'sam');
        haiOng(k, { oFlip: true, oFace: 'sad', cTalk: noi(k, 0.4, a2, 0.5), cFace: 'sad', toi: false });
        shade2(k, 0.55, [{ x: 760, y: 380, r: 900, warm: 1, flicker: 1 }, { x: 680, y: 780, r: 480 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < b) {
      // 1953: nhìn qua kẽ tre — cửa sổ nhà tranh đã sáng đèn từ lúc lính vừa vào nhà
      quay(k, [[a2, 1000, 520, 1.25], [b, 1060, 505, 1.4]], () => {
        nhin53(k, { linhNha: true });
        shade2(k, 0.62, [{ x: TRE.cua.x, y: TRE.cua.y + 30, r: 480, warm: 1, flicker: 1 }], { vig: 0.6 });
        cold(k);
      });
      tag(k, 'ĐÊM 16 THÁNG CHẠP · 1953', a2 + 0.2);
      return;
    }
    if (k.t < c) {
      // ông (20 tuổi) bị dí súng ra cầu ao, huýt — từ trong bụi tre nhìn ra
      quay(k, [[b, 980, 540, 1.6], [c, 960, 560, 1.85]], () => {
        nhin53(k, { ong: true });
        shade2(k, 0.62, [{ x: TRE.cua.x, y: TRE.cua.y + 30, r: 480, warm: 1, flicker: 1 }, { x: 900, y: 600, r: 260 }], { vig: 0.6 });
        cold(k);
      });
      return;
    }
    // cận hầm: bàn tay ông Út (16 tuổi) nắm chặt tay ông Cửu trong tối
    const g = tien(k, c, 0.9), q = k.cue('q');
    hamDat(k);
    const oC = { w: 62, skin: CUU_16.skin, sleeve: CUU_16.top, cuff: 56, pose: 'flat', taper: 1.5, mirror: true };
    tayCan(k, ...datTay(1010, 590, Math.PI + 0.62, oC, 60, 0, 760), oC);
    const oU = { w: 64, skin: UT.skin, sleeve: UT.top, cuff: 56, pose: g > 0.55 ? 'grip' : 'flat', taper: 1.5 };
    tayCan(k, ...datTay(lerp(880, 975, g), lerp(640, 585, g), -0.62 + 0.05 * Math.sin(T(k) * 9) * (k.t > q ? 1 : 0), oU, 104, 6, 760), oU);
    shade(k, 0.55, [{ x: 980, y: 560, r: 560 }, { x: 1180, y: 60, r: 400, warm: 0.6 }], { vig: 0.62 });
    cold(k);
    quote(k, 'Anh tao bị ép rồi. Tao không ra, chúng nó đốt nhà. Mày bò ra lối sau mà chạy.', 'q', { color: COLD, size: 52 });
  },
};

// Sau bụi tre (máy quay sát đất): gốc tre đen bên trái, đồng tối, trời mây đêm sáng hơn đất một chút — bóng bò in lên nền trời.
function sauTre(k) {
  const { ctx, W } = k, hz = 700;
  const g = ctx.createLinearGradient(0, -300, 0, hz); g.addColorStop(0, '#141a26'); g.addColorStop(1, '#3a4452'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, hz + 300);
  for (let i = 0; i < 6; i++) P(ctx, 'rgba(26,30,42,0.55)', 0, () => ctx.ellipse(R(k, i + 1600) * W, 80 + R(k, i + 1610) * 300, 300, 60, 0, 0, TAU));
  P(ctx, '#1c2018', 0, () => { ctx.moveTo(-300, hz + 10); for (let x = -300; x <= W + 300; x += 50) ctx.lineTo(x, hz - 18 - Math.abs(Math.sin(x * 0.01 + 1)) * 26 - R(k, x + 7) * 10); ctx.lineTo(W + 300, hz + 10); ctx.closePath(); }); // luỹ tre làng xa
  const gg = ctx.createLinearGradient(0, hz, 0, 1100); gg.addColorStop(0, '#22221a'); gg.addColorStop(1, '#100f0b'); ctx.fillStyle = gg; ctx.fillRect(-300, hz, W + 600, 1400); // đồng
  ctx.strokeStyle = '#0c0c08'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const x = 300 + R(k, i + 1650) * 1400, y = 760 + R(k, i + 1720) * 340; for (let j = -2; j <= 2; j++) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + j * 6, y - 18 - R(k, i + j) * 18); ctx.stroke(); } } // cỏ
  // gốc tre: gò đất + thân tre đen chĩa lên, gai rối
  P(ctx, '#15120c', 0, () => { ctx.moveTo(-300, 900); ctx.quadraticCurveTo(300, 560, 760, 790); ctx.lineTo(800, 1100); ctx.lineTo(-300, 1100); ctx.closePath(); });
  for (let i = 0; i < 12; i++) { const x0 = 300 + i * 40, lean = -0.25 + i * 0.04; ctx.strokeStyle = '#0a0c08'; ctx.lineWidth = 34 - i * 1.2; ctx.beginPath(); ctx.moveTo(x0, 840); ctx.quadraticCurveTo(x0 + lean * 200, 300, x0 + lean * 700, -300); ctx.stroke(); ctx.strokeStyle = 'rgba(120,140,110,0.12)'; ctx.lineWidth = 3; for (let y = 760; y > -250; y -= 120) { const u = (840 - y) / 1140, xx = x0 + lean * 700 * u * u + lean * 200 * 2 * u * (1 - u); ctx.beginPath(); ctx.moveTo(xx - 14, y); ctx.lineTo(xx + 14, y); ctx.stroke(); } }
  ctx.strokeStyle = '#0a0c08'; ctx.lineWidth = 3; for (let i = 0; i < 60; i++) { const x = 380 + R(k, i + 1800) * 420, y = 560 + R(k, i + 1870) * 300, a = R(k, i + 1940) * TAU, l = 20 + R(k, i + 2010) * 34; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.lineTo(x + Math.cos(a + 0.6) * l * 1.5, y + Math.sin(a + 0.6) * l * 1.5); ctx.stroke(); }
}
// Bóng thiếu niên đang bò (nhìn nghiêng, quay phải), sẫm như bóng đen + viền sáng lạnh mép trên. (x, y) = điểm giữa hai đầu gối trên mặt đất; s cỡ.
function boBo(k, x, y, s, ph) {
  const { ctx } = k, sn = Math.sin(ph), cs = Math.cos(ph), body = '#0b0d10';
  const limb = (pts, w, col) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); };
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sh = [40, -44 + 1.5 * cs], hip = [-26, -40 - 1.5 * cs];
  // tay, chân phía xa (tối hơn, lệch pha)
  limb([[sh[0] - 4, sh[1] + 2], [sh[0] + 4 - 6 * sn, -20], [sh[0] + 14 - 12 * sn, -2]], 11, '#07080a');
  limb([[hip[0] + 4, hip[1] + 2], [hip[0] + 8 + 8 * sn, -3], [hip[0] - 34, -5]], 14, '#07080a');
  // thân: lưng cong từ hông lên vai
  P(ctx, body, 0, () => { ctx.moveTo(hip[0] - 12, hip[1] + 6); ctx.quadraticCurveTo(hip[0] - 8, hip[1] - 16, 4, -58); ctx.quadraticCurveTo(sh[0] - 2, sh[1] - 20, sh[0] + 10, sh[1] - 4); ctx.lineTo(sh[0] + 8, sh[1] + 12); ctx.quadraticCurveTo(6, -26, hip[0] + 6, hip[1] + 14); ctx.closePath(); });
  // đầu (tóc ngắn), cúi về phía trước
  P(ctx, body, 0, () => ctx.ellipse(sh[0] + 20, sh[1] - 10, 12, 11, 0.3, 0, TAU));
  // tay, chân phía gần
  limb([[sh[0], sh[1]], [sh[0] + 6 + 6 * sn, -20], [sh[0] + 16 + 12 * sn, -2]], 12, body);
  limb([[hip[0], hip[1]], [hip[0] + 6 - 8 * sn, -3], [hip[0] - 36, -6], [hip[0] - 44, -12]], 15, body);
  // viền sáng lạnh mép trên (trời mây hắt)
  ctx.strokeStyle = 'rgba(150,170,200,0.35)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(hip[0] - 10, hip[1] - 6); ctx.quadraticCurveTo(hip[0] - 6, hip[1] - 18, 4, -58); ctx.quadraticCurveTo(sh[0] - 2, sh[1] - 20, sh[0] + 12, sh[1] - 14); ctx.stroke();
  ctx.beginPath(); ctx.arc(sh[0] + 20, sh[1] - 10, 11.5, -2.6, -0.6); ctx.stroke();
  ctx.restore();
}

export const s34 = {
  vx: 960,
  sfx: [['wind', 'b', 0.22]],
  draw(k) {
    const b = k.cue('b'), c = k.cue('c');
    if (k.t < b) {
      // 1953: bụi tre trong đêm, câu sau ngân dài; đèn của cụ hắt trên mặt ao
      quay(k, [[0, 1080, 560, 1.12], [b, 1200, 500, 1.45]], () => {
        aoNha(k, { time: 'dem', nam: 1953, den: 1, beo: 0.5 });
        laTre(k, 0.6);
        shade2(k, 0.46, [{ x: 760, y: 380, r: 900, warm: 1, flicker: 1 }, { x: 1240, y: 320, r: 820 }], { vig: 0.55 });
        cold(k);
      });
      return;
    }
    if (k.t < c) {
      // sau bụi tre: bóng thằng bé (ông Cửu 16 tuổi) bò ra khỏi gốc tre, về phía đồng tối
      const u = tien(k, b, c - b, 'linear');
      quay(k, [[b, 900, 560, 1.0], [c, 980, 560, 1.06]], () => {
        sauTre(k);
        boBo(k, lerp(700, 1110, u), 800, 1.9, (k.t - b) * 4.2);
        shade2(k, 0.5, [{ x: 1100, y: 640, r: 760 }], { vig: 0.62 });
        cold(k);
      });
      return;
    }
    // hiện tại: ông Cửu ôm mặt khóc
    const q = k.cue('q');
    nenSoi(k, 640, 700, 1.7, () => { aoNha(k, { time: 'sam', den: 1, beo: 0.5 }); });
    can(k, CUU0, 960, 470, 180, { view: 'front', face: 'cry', arms: 'cover', tilt: 8 + 2 * Math.sin(T(k) * 5), talk: noi(k, q, k.cue('end'), 0.35) });
    shade(k, 0.45, [{ x: 760, y: 360, r: 900, warm: 1, flicker: 1 }, { x: 960, y: 470, r: 520 }], { vig: 0.6 });
    quote(k, 'Tôi chạy. Bốn mươi lăm năm tôi không dám nói, vì tôi chạy…', 'q', { size: 54 });
  },
};

// 1953 (hồi tưởng): gợn lội nước từ gốc tre qua vệt đèn tới cầu ao; ông 20 tuổi đứng ở cầu ao, lính sau lưng.
function loiGon(k, t0, pts, dt = 0.85, rs = 1) {
  for (let i = 0; i < pts.length; i++) {
    const ts = t0 + i * dt; if (k.t < ts) break;
    const [x, y] = pts[i], p = (k.t - ts) / 2.4;
    if (p < 1) gon(k, x, y, { p, n: 2, r: (60 + (y - 560) * 0.45) * rs, a: 0.55 });
  }
}
const duongLoi = (n, x0, y0, x1, y1, xm, ym) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1); return [(1 - t) ** 2 * x0 + 2 * t * (1 - t) * xm + t * t * x1, (1 - t) ** 2 * y0 + 2 * t * (1 - t) * ym + t * t * y1]; });

export const s35 = {
  vx: 960,
  sfx: [['chime', ['c', 0.2], 0.25]],
  draw(k) {
    const q = k.cue('q'), b = k.cue('b'), b2 = giua(k, 'b', 'c', 0.45), c = k.cue('c');
    if (k.t < b) {
      // ông ngồi im rất lâu, rồi nói như nói với chính mình
      quay(k, [[0, 690, 790, 1.4], [b, 705, 795, 1.52]], () => {
        aoNha(k, { time: 'sam', den: 1, beo: 0.5 });
        nenAo(k, 'sam');
        haiOng(k, { oFlip: false, oFace: k.t < q ? 'blank' : 'sad', oTalk: noi(k, q, b - 0.2, 0.4), cFace: 'sad', cTears: 0.6, toi: false });
        shade2(k, 0.55, [{ x: 760, y: 380, r: 900, warm: 1, flicker: 1 }, { x: 820, y: 760, r: 420 }], { vig: 0.55 });
      });
      quote(k, 'Nó thấy đèn. Nó biết.', 'q', { color: AMBER, size: 62 });
      return;
    }
    if (k.t < b2) {
      // cận ông: nước mắt
      nenSoi(k, 1100, 560, 1.6, () => { aoNha(k, { time: 'sam', den: 1, beo: 0.5 }); });
      can(k, ONG, 960, 455, 190, { view: 'front', face: 'cry', tears: tien(k, b, 2.5), arms: 'down', tilt: -4 + 2 * Math.sin(T(k) * 0.9) });
      shade(k, 0.42, [{ x: 760, y: 360, r: 900, warm: 1, flicker: 1 }, { x: 960, y: 450, r: 520, warm: 0.4 }], { vig: 0.6 });
      return;
    }
    if (k.t < c) {
      // 1953: ông Út thấy đèn, vẫn lội về — gợn nước đi qua vệt đèn tới cầu ao (không thấy người)
      quay(k, [[b2, 1000, 720, 1.0], [c, 960, 740, 1.08]], () => {
        aoNha(k, { time: 'dem', nam: 1953, den: 1, beo: 0.5 });
        nenAo(k, 'dem');
        loiGon(k, b2 + 0.3, duongLoi(7, AO.tre.x - 70, AO.tre.y + 40, 905, 878, AO.den.x + 40, 720), (c - b2 - 1.2) / 6);
        linh(k, 640, 886, 300, { flip: false, sung: 'chia' });
        ch(k, 830, 884, 300, { ...ONG_20, view: 'side', face: 'blank', arms: 'down', vw: 0 });
        shade2(k, 0.66, [{ x: 760, y: 380, r: 820, warm: 1, flicker: 1 }, { x: 960, y: 760, r: 420 }], { vig: 0.6 });
        cold(k);
      });
      return;
    }
    // cầu ao trong ánh sẩm ấm hơn: hai ông già ngồi, vệt đèn lung linh trên mặt ao
    quay(k, [[c, 760, 720, 1.18], [k.d, 780, 700, 1.05]], () => {
      aoNha(k, { time: 'sam', den: 1, beo: 0.5 });
      nenAo(k, 'sam');
      haiOng(k, { oFlip: true, oFace: 'sad', oTears: 0.5, cFace: 'sad', toi: false });
      shade2(k, 0.36, [{ x: 760, y: 380, r: 1000, warm: 1, flicker: 1 }, { x: 930, y: 760, r: 520, warm: 0.6 }], { vig: 0.5 });
    });
  },
};

// ---------- s36: thổi tắt đèn, ra cầu ao, huýt câu đầu ----------
// Ông đứng ở đầu cầu ao (mặt về bụi tre), ông Cửu (phía xa) và tôi (phía gần, cầm đèn pin) đứng sau hai bên.
function baNguoi(k, o = {}) {
  ch(k, 708, 874, 302, { ...CUU0, view: 'side', face: o.cFace ?? 'sad', arms: 'down' });
  ch(k, 850, 880, 308, { ...ONG, view: 'side', face: o.oFace ?? 'sad', arms: 'down' });
  const oT = { view: 'side', face: o.tFace ?? 'fear', arms: { r: [[6, 10], [12, 14]] } }, iT = ch(k, 742, 892, 248, { ...TOI_10, ...oT });
  denPin(k, iT.hand[0] + 6, iT.hand[1] + 2, 0.55, { on: false, ang: 0.35 });
}
export const s36 = {
  vx: 960,
  sfx: [['whoosh', ['b', -1.25], 0.22]],
  draw(k) {
    const a2 = giua(k, 'a', 'b', 0.38), b = k.cue('b'), c = k.cue('c'), tb = b - 1.2, end = k.cue('end');
    if (k.t < a2) {
      // ông đứng bên cửa sổ, nhìn ngọn đèn lần cuối
      quay(k, [[0, 900, 520, 1.25], [a2, 920, 500, 1.35]], () => {
        buongOng(k, { time: 'dem' });
        nen(k, dk('#8a4a34', 0.35));
        const L = denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.5 });
        ch(k, 740, 905, 560, { ...ONG, view: 'side', face: 'sad', arms: 'down' });
        shade2(k, 0.66, [{ x: L.lua[0], y: L.lua[1], r: 560, warm: 1, flicker: 1 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < b) {
      // cận: bàn tay già vặn bấc xuống, rồi ngọn lửa tắt hẳn — khói bấc bay lên
      const down = tien(k, a2 + 0.3, Math.max(0.6, tb - a2 - 0.8)), lit = 1 - tien(k, tb, 0.35, 'in');
      const L = [1000, 760, 1.55];
      quayNen(k, [[a2, 960, 470, 1.7], [b, 960, 460, 1.75]], () => buongOng(k, { time: 'dem' }));
      const r = denHK(k, L[0], L[1], L[2], { lit, bac: lerp(0.5, 0.04, down), muoi: lit < 0.5 });
      // khói bấc
      if (lit < 1) { const { ctx } = k, t = T(k), sa = cl((k.t - tb) / 0.6) * (1 - cl((k.t - tb - 3) / 2)); ctx.strokeStyle = `rgba(210,210,214,${0.45 * sa})`; ctx.lineWidth = 4; ctx.beginPath(); for (let j = 0; j <= 18; j++) { const yy = L[1] - 120 * L[2] - j * 22, xx = L[0] + Math.sin(t * 1.3 + j * 0.45) * (2 + j * 1.6); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
      const o = { w: 74, skin: ONG.skin, sleeve: ONG.top, cuff: 78, pose: 'grip', old: true, taper: 1.5, mirror: true };
      const kx = L[0] + 40 * L[2], ky = L[1] - 100 * L[2], tw = 0.25 * down;
      tayCan(k, ...datTay(kx + 4, ky + 6, Math.PI - 0.35 + tw, o, 100, 6, 760), o);
      shade(k, lerp(0.86, 0.62, lit), [{ x: r.lua[0], y: r.lua[1], r: 60 + 560 * lit * (0.55 + 0.45 * (1 - down)), warm: lit, flicker: 1 }, { x: 960, y: 300, r: 300 }], { vig: 0.6 });
      return;
    }
    if (k.t < c) {
      // ra cầu ao: ba người đứng trong đêm tối, không còn ngọn đèn nào
      quay(k, [[b, 790, 760, 1.25], [c, 800, 770, 1.32]], () => {
        aoNha(k, { time: 'dem', den: 0, beo: 0.5 });
        nenAo(k, 'dem');
        baNguoi(k, {});
        shade2(k, 0.62, [{ x: 800, y: 760, r: 560 }, { x: 1240, y: 260, r: 700 }], { vig: 0.55 });
      });
      return;
    }
    // cận ông huýt câu đầu: môi chụm, run run (nhìn từ phía ao: sau lưng ông là nhà, cửa sổ đã tối)
    const run = Math.sin(T(k) * 23) * 2 + Math.sin(T(k) * 31) * 1.4, wh = cl((k.t - end - 0.3) / 0.3) * (1 - cl((k.t - end - 3.1) / 0.4));
    nenSoi(k, 1060, 500, 1.9, () => aoTre(k, { time: 'dem', den: 0 }));
    const m = can(k, ONG, 960 + run, 440, 232, { face: 'blank', arms: 'down', tilt: -2 + Math.sin(T(k) * 2.2) });
    moiHuyt(k, ONG, m, 0.6 + 0.4 * tien(k, c, 0.8));
    const [mx, my, rr] = mieng(k, ONG, m);
    shade(k, 0.55, [{ x: 860, y: 360, r: 640 }, { x: 960, y: 520, r: 380 }], { vig: 0.62 });
    hoiTho(k, mx, my, rr * 1.6, wh * 0.8, -1);
  },
};

// ---------- s37: câu sau vọng ra, tiếng lội nước đi thẳng về cầu ao ----------
export const s37 = {
  vx: 960,
  sfx: [],
  draw(k) {
    const b = k.cue('b'), c = k.cue('c');
    if (k.t < b) {
      // cận hai người: ông Cửu sát cạnh tôi, môi mím chặt (không phải ông huýt)
      nenSoi(k, 1060, 500, 1.9, () => aoTre(k, { time: 'dem', den: 0 }));
      const mC = can(k, CUU0, 760, 440, 190, { face: 'sad', arms: 'down', tilt: 2 });
      moiMim(k, CUU0, mC);
      can(k, TOI_10, 1180, 590, 170, { face: 'sad', arms: 'down', look: -0.4, tilt: -3 });
      shade(k, 0.55, [{ x: 860, y: 380, r: 700 }, { x: 1180, y: 560, r: 420 }], { vig: 0.6 });
      return;
    }
    if (k.t < c) {
      // bụi tre tối, mặt ao không còn vệt đèn — câu sau vọng ra
      const st = cl((k.t - (c - 3.65)) / 0.4) * (1 - cl((k.t - c + 0.1) / 0.5));
      quay(k, [[b, 1120, 560, 1.15], [c, 1220, 520, 1.42]], () => {
        aoNha(k, { time: 'dem', den: 0, beo: 0.5 });
        laTre(k, st);
        shade2(k, 0.46, [{ x: 1240, y: 320, r: 860 }, { x: 960, y: 760, r: 600 }], { vig: 0.55 });
      });
      return;
    }
    // tiếng lội nước: gợn đi thẳng từ gốc tre, qua giữa ao, tới tận cầu ao — không dừng
    const pts = duongLoi(9, AO.tre.x - 60, AO.tre.y + 40, 912, 884, 1060, 740), t0 = c + 0.4, dt = (k.cue('end') - t0 - 0.6) / 8;
    quay(k, [[c, 1080, 680, 1.08], [k.cue('end', -1.5), 900, 770, 1.22]], () => {
      aoNha(k, { time: 'dem', den: 0, beo: 0.5 });
      nenAo(k, 'dem');
      loiGon(k, t0, pts, dt, 1.1);
      baNguoi(k, { tFace: 'fear' });
      shade2(k, 0.6, [{ x: 1080, y: 700, r: 640 }, { x: 800, y: 780, r: 420 }], { vig: 0.58 });
    });
  },
};

// ---------- s38: ván lún, "Về rồi à. Vào nhà đi em.", đèn pin, vệt chân ướt ----------
// Cẳng chân + bàn chân nhìn chếch từ trên, từ sau lưng (người đứng quay về phía bụi tre): mũi chân hướng lên khung, cẳng chân toả về phía máy quay.
// (x, y) = giữa hai gót; s cỡ; o.pants · o.skin · o.shoe (null = chân trần) · o.roll (xắn ống, để trần bắp chân).
function chanSau(k, x, y, s, o) {
  const { ctx } = k, nad = [960, 1700];
  for (const sg of [1, -1]) {
    const hx = x + sg * 30 * s, hy = y + (sg > 0 ? 6 : 0) * s;
    // bàn chân (mũi hướng lên)
    if (o.shoe) { P(ctx, dk(o.shoe, 0.1), 3, () => ctx.roundRect(hx - 22 * s, hy - 76 * s, 44 * s, 86 * s, 18 * s)); }
    P(ctx, o.skin, 3, () => { ctx.moveTo(hx - 15 * s, hy); ctx.bezierCurveTo(hx - 21 * s, hy - 30 * s, hx - 18 * s, hy - 62 * s, hx - 6 * s, hy - 70 * s); ctx.quadraticCurveTo(hx + 8 * s, hy - 76 * s, hx + 16 * s, hy - 62 * s); ctx.bezierCurveTo(hx + 20 * s, hy - 34 * s, hx + 16 * s, hy - 8 * s, hx + 15 * s, hy); ctx.closePath(); });
    if (!o.shoe) for (const [tx, ty, r] of [[-9, -70, 6], [-1, -73, 5], [6, -71, 4.4], [11, -67, 4], [15, -61, 3.6]]) P(ctx, lerpC(o.skin), 2, () => ctx.ellipse(hx + tx * s, hy + ty * s, r * s, r * 1.2 * s, 0, 0, TAU));
    else P(ctx, dk(o.shoe, 0.25), 2.5, () => ctx.roundRect(hx - 18 * s, hy - 46 * s, 36 * s, 12 * s, 5 * s)); // quai dép
    // cẳng chân: từ cổ chân toả xuống phía máy quay
    const dx = nad[0] - hx, dy = nad[1] - hy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const leg = (w0, w1, l0, l1, col, lw = 3) => P(ctx, col, lw, () => { ctx.moveTo(hx + ux * l0 + nx * w0, hy + uy * l0 + ny * w0); ctx.quadraticCurveTo(hx + ux * (l0 + l1) / 2 + nx * (w0 + w1) * 0.62, hy + uy * (l0 + l1) / 2 + ny * (w0 + w1) * 0.62, hx + ux * l1 + nx * w1, hy + uy * l1 + ny * w1); ctx.lineTo(hx + ux * l1 - nx * w1, hy + uy * l1 - ny * w1); ctx.quadraticCurveTo(hx + ux * (l0 + l1) / 2 - nx * (w0 + w1) * 0.62, hy + uy * (l0 + l1) / 2 - ny * (w0 + w1) * 0.62, hx + ux * l0 - nx * w0, hy + uy * l0 - ny * w0); ctx.closePath(); });
    if (o.roll) { leg(16 * s, 40 * s, -4 * s, 190 * s, o.skin); leg(42 * s, 52 * s, 170 * s, 214 * s, dk(o.pants, -0.1)); leg(50 * s, 70 * s, 206 * s, 520 * s, o.pants); }
    else { leg(22 * s, 34 * s, -6 * s, 70 * s, o.pants); leg(30 * s, 66 * s, 60 * s, 520 * s, o.pants); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx + ux * 20 * s + nx * 8 * s, hy + uy * 20 * s + ny * 8 * s); ctx.lineTo(hx + ux * 300 * s + nx * 18 * s, hy + uy * 300 * s + ny * 18 * s); ctx.stroke(); }
  }
}
const lerpC = (c) => dk(c, 0.04);

export const s38 = {
  vx: 960,
  sfx: [['heartbeat', ['a', 1.8], 0.35], ['heartbeat', ['a', 2.9], 0.3], ['click', ['c', 3.0], 0.4], ['drip', ['d', 1.6], 0.3], ['drip', ['d', 3.4], 0.25]],
  draw(k) {
    const b = k.cue('b'), q = k.cue('q'), c = k.cue('c'), c2 = k.cue('c', 2.6), on = k.cue('c', 3.0), d = k.cue('d');
    if (k.t < b) {
      // ván cầu ao lún xuống một cái, như có người vừa bước lên; chân ba người trên ván
      const t1 = k.cue('a', 0.6), lun = k.t < t1 ? 0 : k.t < t1 + 0.18 ? (k.t - t1) / 0.18 : Math.max(0.12, Math.exp(-(k.t - t1 - 0.18) * 1.6));
      const sk = k.t > t1 && k.t < t1 + 0.6 ? Math.sin((k.t - t1) * 60) * 5 * (1 - (k.t - t1) / 0.6) : 0;
      quay(k, [[0, 960, 770, 1.3], [b, 960, 780, 1.36]], () => {
        k.group({ x: 0, y: 14 * lun + sk }, () => {
          vanCau(k, { time: 'dem', lun, uot: 0.25 * lun });
          vanNoi(k);
          chanSau(k, 960, 742, 1.3, { pants: ONG.pants, skin: ONG.skin, shoe: ONG.shoes });
          chanSau(k, 772, 868, 1.45, { pants: CUU0.pants, skin: CUU0.skin, roll: true });
          chanSau(k, 1150, 872, 1.2, { pants: TOI_10.pants, skin: TOI_10.skin, shoe: TOI_10.shoes });
        });
        shade2(k, 0.5, [{ x: 960, y: 560, r: 700 }, { x: 960, y: 860, r: 560 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < c) {
      // cận ông: nhắm mắt, nói rất bình thường
      nenSoi(k, 1060, 500, 1.9, () => aoTre(k, { time: 'dem', den: 0 }));
      can(k, ONG, 960, 455, 200, { face: 'sleep', arms: 'down', talk: noi(k, q, c - 0.2, 0.35), tilt: -2 });
      shade(k, 0.55, [{ x: 860, y: 360, r: 640 }, { x: 960, y: 520, r: 380, warm: 0.3 }], { vig: 0.62 });
      quote(k, 'Về rồi à. Vào nhà đi em.', 'q', { color: AMBER, size: 62 });
      return;
    }
    if (k.t < c2) {
      // ông Cửu quay mặt đi, ông nhắm mắt
      nenSoi(k, 1060, 500, 1.9, () => aoTre(k, { time: 'dem', den: 0 }));
      can(k, ONG, 800, 450, 185, { face: 'sleep', arms: 'down', tilt: -3 });
      canLung(k, CUU0, 1190, 470, 180, {});
      shade(k, 0.58, [{ x: 860, y: 360, r: 640 }, { x: 900, y: 480, r: 380 }], { vig: 0.62 });
      return;
    }
    // đèn pin (tay phải tôi, góc dưới phải) bật lên, quét trên ván: đầu ván không có ai; rồi soi xuống vệt chân trần ướt đang khô dần
    const isOn = k.t > on, sweep = tien(k, on, 1.2), down = tien(k, d, 1.5), push = tien(k, d, k.d - d, 'linear');
    const FP = [872, 700], tx = lerp(lerp(1110, 1010, sweep), FP[0], down), ty = lerp(lerp(560, 455, sweep), FP[1] + 10, down);
    quay(k, [[c2, 990, 760, 1.3], [d, 990, 760, 1.3], [k.d, 930, 735, 1.52]], () => {
      vanCau(k, { time: 'dem', uot: 0.35 });
      vanNoi(k);
      const { ctx } = k;
      for (const [xx, yy, ph] of [[905, 470, 0.2], [1030, 452, 0.65]]) gon(k, xx, yy, { p: (T(k) * 0.3 + ph) % 1, n: 1, r: 120, a: 0.3 * (1 - push * 0.6) });
      ctx.save(); ctx.globalAlpha *= lerp(0.1, 1, down); ctx.translate(FP[0], FP[1]); ctx.scale(1, 0.66); vetChan(k, 0, 0, 1.18, { n: 3, dry: 0.8 * push, rot: Math.PI / 2 }); ctx.restore(); // vệt ướt chỉ loá lên khi đèn pin soi tới
      const W = [1176, 1092], ang = Math.atan2(ty - W[1], tx - W[0]);
      const o = { w: 48, skin: TOI_10.skin, sleeve: TOI_10.top, cuff: 50, pose: 'grip', taper: 1.6, mirror: true };
      const x0 = W[0] - Math.cos(ang) * 720, y0 = W[1] - Math.sin(ang) * 720, [fx, fy] = diemTay(x0, y0, W[0], W[1], o, 112, 0);
      denPin(k, fx, fy, 1.05, { on: isOn, ang, len: 900 });
      tayCan(k, x0, y0, W[0], W[1], o);
      const lights = isOn ? [{ x: tx, y: ty, r: 250 }, { x: lerp(fx, tx, 0.5), y: lerp(fy, ty, 0.5), r: 170 }] : [{ x: 990, y: 700, r: 200 }];
      shade2(k, isOn ? 0.84 : 0.72, lights, { vig: 0.62 });
    });
  },
};

// ---------- s39: kết ----------
export const s39 = {
  vx: 960,
  sfx: [['wind', 'a', 0.22], ['wind', 'd', 0.22]],
  draw(k) {
    const a2 = k.cue('a', 4.2), b = k.cue('b'), c = k.cue('c'), c2 = giua(k, 'c', 'd', 0.45), d = k.cue('d'), end = k.cue('end');
    if (k.t < a2) {
      // buồng ông trống, giường không người; ngọn đèn trên bậu cửa không còn thắp
      quay(k, [[0, 820, 560, 1.18], [a2, 860, 560, 1.24]], () => {
        buongOng(k, { time: 'sang' });
        nen(k, dk('#8a4a34', 0.05));
        denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 0, muoi: true });
        shade2(k, 0.24, [{ x: 960, y: 420, r: 1100 }], { vig: 0.5 });
      });
      tag(k, 'MÙA ĐÔNG NĂM 2001', 'a');
      return;
    }
    if (k.t < b) {
      quay(k, [[a2, 960, 470, 1.9], [b, 960, 460, 2.05]], () => {
        buongOng(k, { time: 'sang' });
        denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 0, muoi: true });
        shade2(k, 0.26, [{ x: 960, y: 420, r: 800 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < c) {
      // bây giờ: tôi 38 tuổi đi qua bờ ao ban đêm
      const u = tien(k, b, c - b + 1.2, 'linear'), x = lerp(150, 360, u);
      quay(k, [[b, x + 90, 650, 1.15], [c, x + 90, 650, 1.15]], () => {
        aoNha(k, { time: 'dem', den: 0, beo: 0.4, suong: 0.6 });
        nenAo(k, 'dem');
        ch(k, x, boY(x) + 2, 340, { ...TOI_38, view: 'side', action: 'walk', face: 'calm', arms: 'down' });
        shade2(k, 0.5, [{ x: 120, y: 360, r: 1000 }, { x: x, y: 680, r: 460 }], { vig: 0.55 });
      });
      tag(k, '2026', 'b');
      return;
    }
    if (k.t < c2) {
      // dừng lại ở bờ ao, nhìn sang bụi tre
      quay(k, [[c, 690, 640, 1.0], [c2, 720, 630, 1.04]], () => {
        aoNha(k, { time: 'dem', den: 0, beo: 0.4, suong: 0.6 });
        nenAo(k, 'dem');
        ch(k, 420, boY(420) + 2, 340, { ...TOI_38, view: 'side', face: 'sad', arms: 'down', look: 0.3 });
        shade2(k, 0.6, [{ x: 160, y: 360, r: 900 }, { x: 420, y: 700, r: 380 }, { x: 1240, y: 320, r: 560 }], { vig: 0.55 });
      });
      return;
    }
    // bụi tre đêm: không ai, chỉ lá tre khẽ động lúc hai tiếng huýt vang; sương trôi, mặt ao gợn nhẹ
    const w1 = cl((k.t - end - 0.6) / 0.4) * (1 - cl((k.t - end - 3.4) / 0.6)), w2 = cl((k.t - end - 3.6) / 0.4) * (1 - cl((k.t - end - 7.2) / 0.6));
    const keys = k.t < d ? [[c2, 1120, 560, 1.15], [d, 1170, 540, 1.3]] : [[d, 1200, 520, 1.38], [k.d, 1240, 470, 1.78]];
    quay(k, keys, () => {
      aoNha(k, { time: 'dem', den: 0, beo: 0.4, suong: 1 });
      laTre(k, Math.max(w1 * 0.7, w2));
      suong(k, 0.35, 580, 160);
      shade2(k, 0.6, [{ x: 1240, y: 300, r: 720 }, { x: 1100, y: 720, r: 520 }], { vig: 0.6 });
    });
    quote(k, 'Một câu đầu run run, hụt hơi. Một câu sau, có cái đuôi láy rất dài.', 'end', { color: COLD, size: 50 });
  },
};

// ===================== CUỐI VIDEO =====================
// Áo sơ mi đàn ông treo trên móc, ướt sũng (s cỡ; (x, y) = móc treo trên dây phơi). Trả các điểm nhỏ giọt.
function aoSoMi(k, x, y, s = 1) {
  const { ctx } = k, col = '#6e7e8c', wet = '#4e5e6c';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#8a8e92'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-12, -8, -6, -20); ctx.quadraticCurveTo(4, -26, 8, -16); ctx.moveTo(0, 0); ctx.lineTo(0, 14); ctx.stroke(); // móc
  // tay áo dài thõng thẳng xuống (ướt nặng)
  for (const sg of [-1, 1]) P(ctx, wet, 3, () => { ctx.moveTo(sg * 84, 40); ctx.lineTo(sg * 112, 52); ctx.quadraticCurveTo(sg * 128, 170, sg * 122, 300); ctx.lineTo(sg * 84, 304); ctx.quadraticCurveTo(sg * 90, 170, sg * 84, 40); ctx.closePath(); });
  for (const sg of [-1, 1]) P(ctx, dk(wet, 0.12), 2.5, () => ctx.rect(sg > 0 ? 84 : -122, 290, 38, 18)); // măng sét
  // thân áo
  P(ctx, col, 3, () => { ctx.moveTo(-28, 14); ctx.lineTo(-96, 36); ctx.quadraticCurveTo(-104, 200, -92, 352); ctx.quadraticCurveTo(0, 366, 92, 352); ctx.quadraticCurveTo(104, 200, 96, 36); ctx.lineTo(28, 14); ctx.closePath(); });
  // ướt sẫm dồn xuống gấu
  ctx.save(); ctx.beginPath(); ctx.moveTo(-96, 36); ctx.quadraticCurveTo(-104, 200, -92, 352); ctx.quadraticCurveTo(0, 366, 92, 352); ctx.quadraticCurveTo(104, 200, 96, 36); ctx.closePath(); ctx.clip();
  const g = ctx.createLinearGradient(0, 40, 0, 360); g.addColorStop(0, 'rgba(30,40,50,0.1)'); g.addColorStop(1, 'rgba(30,40,50,0.55)'); ctx.fillStyle = g; ctx.fillRect(-110, 30, 220, 340);
  ctx.strokeStyle = 'rgba(30,40,50,0.35)'; ctx.lineWidth = 3; for (const xx of [-60, -30, 40, 70]) { ctx.beginPath(); ctx.moveTo(xx, 60); ctx.quadraticCurveTo(xx + 6, 200, xx - 4, 350); ctx.stroke(); } // nếp vải dính
  ctx.restore();
  // cổ áo + nẹp cúc + túi ngực
  P(ctx, dk(col, 0.08), 3, () => { ctx.moveTo(-30, 12); ctx.lineTo(-4, 52); ctx.lineTo(-40, 40); ctx.closePath(); });
  P(ctx, dk(col, 0.08), 3, () => { ctx.moveTo(30, 12); ctx.lineTo(4, 52); ctx.lineTo(40, 40); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(30,40,50,0.6)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-6, 52); ctx.lineTo(-6, 356); ctx.moveTo(6, 52); ctx.lineTo(6, 356); ctx.stroke();
  for (let i = 0; i < 6; i++) P(ctx, '#d8d8d0', 1.5, () => ctx.arc(0, 76 + i * 48, 4.5, 0, TAU));
  ctx.strokeStyle = 'rgba(30,40,50,0.5)'; ctx.lineWidth = 2.5; ctx.strokeRect(-76, 92, 40, 46);
  ctx.restore();
  return [[-90, 356], [-40, 362], [10, 364], [60, 360], [92, 352], [-103, 308], [103, 308]].map(([px, py]) => [x + px * s, y + py * s]);
}
// Poster tập sau (khung 1120×600, x 400–1520, y 200–800): sân đêm, dây phơi, một cái áo sơ mi đàn ông treo một mình, ướt sũng nhỏ giọt, sương. Không người.
export function artNext(k) {
  const { ctx } = k, t = T(k);
  const g = ctx.createLinearGradient(0, 180, 0, 640); g.addColorStop(0, '#0a0e18'); g.addColorStop(1, '#222a38'); ctx.fillStyle = g; ctx.fillRect(380, 180, 1160, 640);
  for (let i = 0; i < 7; i++) P(ctx, 'rgba(36,42,56,0.6)', 0, () => ctx.ellipse(420 + R(k, i + 3000) * 1080, 220 + R(k, i + 3010) * 160, 220, 40, 0, 0, TAU)); // mây kín
  // luỹ tre xa + mái nhà bên trái
  ctx.fillStyle = '#10140f'; for (let i = 0; i < 22; i++) { const x = 380 + i * 56, hh = 50 + R(k, i + 3020) * 60; ctx.beginPath(); ctx.ellipse(x, 600 - hh * 0.4, 42, hh * 0.6, 0, 0, TAU); ctx.fill(); } ctx.fillRect(380, 585, 1160, 40);
  P(ctx, '#3a2a22', 3, () => { ctx.moveTo(380, 330); ctx.lineTo(560, 300); ctx.lineTo(600, 330); ctx.lineTo(600, 660); ctx.lineTo(380, 660); ctx.closePath(); }); // góc nhà
  P(ctx, '#5a2a22', 3, () => { ctx.moveTo(370, 300); ctx.lineTo(580, 262); ctx.lineTo(640, 300); ctx.lineTo(370, 350); ctx.closePath(); });
  P(ctx, '#0c0a0a', 2.5, () => ctx.rect(440, 450, 100, 210)); // cửa tối
  // sân gạch
  P(ctx, '#3a2a24', 0, () => ctx.rect(380, 620, 1160, 200));
  ctx.strokeStyle = 'rgba(20,12,10,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { const y = 630 + i * i * 6; ctx.beginPath(); ctx.moveTo(380, y); ctx.lineTo(1540, y); ctx.stroke(); } for (let i = -10; i < 22; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 40, 620); ctx.lineTo(960 + i * 120, 820); ctx.stroke(); }
  // cột tre + dây phơi võng xuống
  for (const [x, top] of [[640, 300], [1400, 310]]) { ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x, 700); ctx.lineTo(x + 6, top); ctx.stroke(); ctx.strokeStyle = '#6a6238'; ctx.lineWidth = 11; ctx.stroke(); }
  ctx.strokeStyle = '#9aa0a4'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(646, 330); ctx.quadraticCurveTo(1020, 392, 1406, 338); ctx.stroke();
  // vũng nước dưới áo
  P(ctx, 'rgba(120,140,160,0.35)', 0, () => ctx.ellipse(966, 756, 150, 22, 0, 0, TAU));
  for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3) % 1); ctx.strokeStyle = `rgba(190,206,220,${0.4 * (1 - u)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(950 + i * 20, 756, 14 + u * 80, (14 + u * 80) * 0.18, 0, 0, TAU); ctx.stroke(); }
  // cái áo
  const drops = aoSoMi(k, 1000, 360, 0.98);
  ctx.fillStyle = 'rgba(200,216,230,0.85)';
  drops.forEach(([dx, dy], i) => { const u = ((t * 0.9 + R(k, i + 3040)) % 1); P(ctx, 'rgba(200,216,230,0.8)', 0, () => ctx.ellipse(dx, dy + 4, 3, 5, 0, 0, TAU)); if (u < 0.8) { const yy = dy + 8 + (u / 0.8) ** 2 * (752 - dy); P(ctx, 'rgba(200,216,230,0.75)', 0, () => ctx.ellipse(dx, yy, 2.4, 6, 0, 0, TAU)); } });
  // sương sát đất
  for (let i = 0; i < 5; i++) { const x = ((R(k, i + 3060) * 1300 + t * 20) % 1300) + 320, y = 640 + i * 26; const sg = ctx.createRadialGradient(x, y, 0, x, y, 260); sg.addColorStop(0, 'rgba(200,210,220,0.16)'); sg.addColorStop(1, 'rgba(200,210,220,0)'); ctx.fillStyle = sg; ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.3); ctx.translate(-x, -y); ctx.fillRect(x - 260, y - 260, 520, 520); ctx.restore(); }
  k.darkness(0.45, [{ x: 1000, y: 520, r: 460 }]);
}
// Mời đăng ký (dưới dòng tên kênh, quanh y 830–1180 của khung art): cầu ao + bụi tre trong đêm; ngọn đèn dầu đã tắt trên bậu cửa sổ; tĩnh.
export function artSub(k) {
  const { ctx } = k, t = T(k), x = 960;
  // trời đêm + mặt ao
  const g = ctx.createLinearGradient(0, 820, 0, 1180); g.addColorStop(0, '#121826'); g.addColorStop(0.42, '#2a3242'); g.addColorStop(0.43, '#141e1c'); g.addColorStop(1, '#0a100e'); ctx.fillStyle = g; ctx.fillRect(x - 540, 820, 1080, 360);
  // bụi tre bên kia ao (bóng đen) + bóng dưới nước
  ctx.lineCap = 'round';
  const tre = (flipY) => { for (let i = 0; i < 12; i++) { const p0 = [1240 + (i - 6) * 7, 972], p2 = [1110 + i * 26, flipY ? 1080 - Math.abs(i - 6) * 6 : 846 + Math.abs(i - 6) * 9], p1 = [p0[0] + (p2[0] - p0[0]) * 0.15, flipY ? 1030 : 900]; ctx.strokeStyle = flipY ? 'rgba(4,6,5,0.35)' : '#040605'; ctx.lineWidth = 6 - Math.abs(i - 6) * 0.35; ctx.beginPath(); ctx.moveTo(...p0); ctx.quadraticCurveTo(...p1, ...p2); ctx.stroke(); } };
  tre(false); tre(true);
  ctx.fillStyle = '#050806'; for (let i = 0; i < 70; i++) { const xx = 1110 + R(k, i + 3200) * 280, yy = 850 + R(k, i + 3260) * 90; ctx.save(); ctx.translate(xx, yy); ctx.rotate((R(k, i + 3320) - 0.5) * 1.6 + Math.sin(t * 0.7 + i) * 0.04); ctx.beginPath(); ctx.ellipse(0, 0, 22, 5, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  P(ctx, '#0a0c0a', 0, () => ctx.rect(x - 540, 966, 1080, 10)); // bờ xa
  // gợn mặt ao
  ctx.strokeStyle = 'rgba(150,170,180,0.14)'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { const yy = 1000 + i * 30; ctx.beginPath(); for (let xx = x - 540; xx <= x + 540; xx += 30) { const y = yy + Math.sin(xx * 0.02 + t * 0.6 + i) * 2; xx === x - 540 ? ctx.moveTo(xx, y) : ctx.lineTo(xx, y); } ctx.stroke(); }
  // cầu ao ba tấm ván (giữa)
  for (let i = 0; i < 3; i++) P(ctx, ['#3a2c1e', '#33271a', '#3e3022'][i], 2, () => ctx.rect(760 + i * 3, 1060 + i * 6, 300 - i * 6, 7), '#120c08');
  for (const cx of [820, 920, 1050]) P(ctx, '#1a140e', 0, () => ctx.rect(cx - 5, 1080, 10, 60));
  // bậu cửa sổ (tiền cảnh trái) + song cửa + ngọn đèn đã tắt
  P(ctx, '#2a1e14', 3, () => { ctx.moveTo(x - 540, 1120); ctx.lineTo(760, 1120); ctx.lineTo(748, 1150); ctx.lineTo(x - 540, 1150); ctx.closePath(); });
  P(ctx, '#1e150e', 0, () => ctx.rect(x - 540, 1150, 330, 40));
  P(ctx, '#2a1e14', 3, () => ctx.rect(520, 820, 26, 300));
  denHK(k, 680, 1122, 0.84, { lit: 0, muoi: true, dk: 0.3 });
  // khói mảnh từ bấc vừa tắt
  ctx.strokeStyle = 'rgba(200,200,206,0.25)'; ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j <= 12; j++) { const yy = 1122 - 100 - j * 12, xx = 680 + Math.sin(t * 1.1 + j * 0.5) * (1 + j * 0.9); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
  // viền tối hình elip: hoà vào nền cảnh mời đăng ký
  ctx.save(); ctx.translate(x, 1000); ctx.scale(1, 0.42);
  const vg = ctx.createRadialGradient(0, 0, 0, 0, 0, 560); vg.addColorStop(0.5, 'rgba(7,8,12,0)'); vg.addColorStop(0.8, 'rgba(7,8,12,0.55)'); vg.addColorStop(1, 'rgba(7,8,12,1)');
  ctx.fillStyle = vg; ctx.fillRect(-700, -700, 1400, 1400); ctx.restore();
  const bg = ctx.createLinearGradient(0, 1140, 0, 1180); bg.addColorStop(0, 'rgba(7,8,12,0)'); bg.addColorStop(1, 'rgba(7,8,12,1)'); ctx.fillStyle = bg; ctx.fillRect(x - 540, 1140, 1080, 60);
  const tg = ctx.createLinearGradient(0, 820, 0, 860); tg.addColorStop(0, 'rgba(7,8,12,1)'); tg.addColorStop(1, 'rgba(7,8,12,0)'); ctx.fillStyle = tg; ctx.fillRect(x - 540, 815, 1080, 50);
}
