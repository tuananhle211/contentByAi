// Hình chương 5 "Đêm mười sáu tháng Chạp" (s25–s30) — Huýt Sáo Ban Đêm. Hồi tưởng năm 1953 (phủ cold) xen hiện tại 1999 (buồng ông, không cold).
// Lời ở video.js (KHÔNG sửa), bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay() (như tập 172/178): phụ đề cứng ở y ≈ 975–1035 của dải hình,
// nên người / đồ vật chính luôn được soi lên trên y ≈ 940 của dải hình.
// LUẬT: không ma, không máu, không cảnh bắn/đánh/trói. Lính bốt = bóng đen không mặt. Ông Út chỉ thấy từ sau lưng / trong tối / đôi bàn chân.
// s26–s27 không cho thấy cửa sổ buồng: theo lời ông, ông đứng quay lưng vào nhà nên không biết đèn đã sáng (cú lật ở s33).
import { shade, cold, quote, tag, chapter } from '/channel/nhan-gian.js';
import { muaPhun } from '/channel/nhan-gian-babi.js';
import { cached } from '/channel/nhan-gian-hd.js';
import {
  AMBER, COLD, ONG, ONG_20, UT, CU, TOI_10, BO_12,
  ch, lie, dk, aoNha, aoTre, TRE, TRE_DEN, vanCau, VAN, buongOng, BUONG, gianGiua, GIAN, GIAN_DEN,
  benDo, bangTQ, denHK, linh, sung, tayCan,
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
// Vẽ fn lên một lớp riêng (cùng phép biến đổi) rồi dán lên khung với độ đậm a: chồng hình / hoà tan mà không lộ nét bên trong.
let LOP = null;
function lop(k, a, fn) {
  if (a <= 0) return;
  const main = k.ctx, cv = main.canvas;
  if (!LOP || LOP.width !== cv.width || LOP.height !== cv.height) { LOP = document.createElement('canvas'); LOP.width = cv.width; LOP.height = cv.height; }
  const g = LOP.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, LOP.width, LOP.height); g.setTransform(main.getTransform());
  k.ctx = g;
  try { fn(); } finally { k.ctx = main; }
  main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.globalAlpha *= a; main.drawImage(LOP, 0, 0); main.restore();
}
// BÓNG ĐEN: vẽ fn lên lớp riêng rồi phủ kín màu tối lên đúng phần vừa vẽ (source-atop) → người thành bóng đen không mặt
// (giữ ~10% chi tiết). o.d độ tối 0..1 · o.alpha · o.rim [x, y, r, a0, a1]: viền sáng ấm mép đầu (ngược sáng đèn).
let SIL = null;
function sil(k, fn, o = {}) {
  const main = k.ctx, cv = main.canvas;
  if (!SIL || SIL.width !== cv.width || SIL.height !== cv.height) { SIL = document.createElement('canvas'); SIL.width = cv.width; SIL.height = cv.height; }
  const g = SIL.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, SIL.width, SIL.height); g.setTransform(main.getTransform());
  k.ctx = g;
  try { fn(); } finally { k.ctx = main; }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(9,10,14,${o.d ?? 0.9})`; g.fillRect(0, 0, SIL.width, SIL.height); g.restore();
  if (o.rim) { const [x, y, r, a0, a1] = o.rim; g.save(); g.globalCompositeOperation = 'source-atop'; g.strokeStyle = 'rgba(255,206,140,0.7)'; g.lineWidth = Math.max(3, r * 0.06); g.beginPath(); g.arc(x - r * 0.03, y, r, a0, a1); g.stroke(); g.restore(); }
  main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.globalAlpha *= o.alpha ?? 1; main.drawImage(SIL, 0, 0); main.restore();
}

// ---------- màu ----------
const hx3 = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const dkh = (c, d) => '#' + hx3(c).map((v) => Math.max(0, Math.min(255, Math.round(v * (1 - d)))).toString(16).padStart(2, '0')).join(''); // tối đi, giữ dạng #hex cho doll
const LINH_B = { kind: 'man', skin: '#2a2420', hair: 'short', hairColor: '#141210', top: '#2e3028', topStyle: 'army', pants: '#24241e', shoes: '#141210' };
// người làng năm 1953 (bến đò)
const LANG1 = { kind: 'old', skin: '#c49870', hair: 'short', hairColor: '#b8b2a8', top: '#4a4036', topStyle: 'baba', pants: '#2a2622', shoes: '#c49870', hat: 'khan', hatColor: '#2a201a' };
const LANG2 = { kind: 'woman', skin: '#c8a07a', hair: 'bun', hairColor: '#1e1610', top: '#5a4a3a', topStyle: 'baba', pants: '#1e1a16', shoes: '#c8a07a', hat: 'khan', hatColor: '#3a2c22' };

// ---------- búp bê: chân ngồi, nhìn từ sau lưng, môi chụm (chép/chỉnh từ 178/hinh-5.js) ----------
const KB = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
const KW = { man: 15.5, woman: 14, kid: 13, old: 14.5 };
// Hai chân người ngồi nhìn nghiêng (ch(..., { action: 'sit' }) không vẽ chân). Vẽ TRƯỚC thân.
// o.mode 'sit' (đùi ngang, cẳng chân thả tới o.floor) | 'squat' (ngồi bó gối) · o.flip.
function chanNgoi(k, x, y, h, Pr, o = {}) {
  const kind = Pr.kind ?? 'man', [body, r0] = KB[kind], s = h / (body + r0 * 1.9 + 2), d = o.flip ? -1 : 1, B = body * s, lw = 1.15 * s, w = KW[kind] * 0.8 * s;
  const mode = o.mode ?? 'sit', fy = o.floor ?? y, { ctx } = k;
  const hip = [x + d * 0.06 * B, y - 0.12 * B];
  const knee = mode === 'squat' ? [x + d * 0.44 * B, y - 0.46 * B] : [x + d * 0.5 * B, y - 0.1 * B];
  const foot = mode === 'squat' ? [x + d * 0.42 * B, y - 0.04 * B] : [x + d * 0.53 * B, fy - 0.04 * B];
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
// Người nhìn từ sau lưng: búp bê nhìn thẳng rồi phủ đầu (gáy, tóc) kín mặt. o.turn (−1..1) ngoái đầu: lộ má + tai một bên (không thấy mặt)
// · o.cap màu mũ lưỡi trai (nhìn từ sau) · o.soles hai gan bàn chân (đang quỳ) · o.dist pha bước khi đi ra xa (x không đổi).
function lung(k, x, y, h, Pr, o = {}) {
  const kind = Pr.kind ?? 'man', [body, r0] = KB[kind], s = h / (body + r0 * 1.9 + 2), D = Math.PI / 180;
  const act = o.action ?? 'stand', dist = o.dist ?? x / s, ph = act === 'walk' ? dist / 18 : 0;
  const info = ch(k, x, y, h, { ...Pr, topStyle: 'lung', view: 'front', face: 'calm', arms: o.arms ?? 'down', action: act, dist, lean: o.lean, hat: null, vw: 0, alpha: o.alpha, phase: o.phase, shadow: o.shadow });
  const bob = act === 'walk' ? -Math.abs(Math.sin(ph * Math.PI)) * 2.2 : Math.sin(T(k) * 1.7 + (o.phase ?? 0)) * 0.35;
  const th = (act === 'walk' ? Math.sin(ph * Math.PI) * 3 * D : 0) + (o.lean ?? 0) * D + (kind === 'old' ? 4 * D : 0);
  const cut = act === 'sit' ? body * 0.32 : act === 'kneel' ? body * 0.28 : 0, hy = -body - r0 * 0.78;
  const hx = x - s * hy * Math.sin(th), hyw = y + s * (hy * Math.cos(th) + bob + cut), r = r0 * s, lw = 1.15 * s, hc = Pr.hairColor ?? '#1e1610';
  const skinD = dkh(Pr.skin ?? '#c89a74', 0.12);
  const { ctx } = k; ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  if (o.soles) for (const sg of [-1, 1]) P(ctx, dkh(Pr.shoes ?? Pr.skin ?? '#c89a74', 0.1), lw, () => ctx.ellipse(x + sg * 0.42 * KW[kind] * s, y - 3 * s, 4.6 * s, 7.5 * s, sg * 0.15, 0, TAU));
  ctx.translate(hx, hyw); ctx.rotate(th);
  const head = () => { ctx.moveTo(-r, 0); ctx.bezierCurveTo(-r, -r * 1.32, r, -r * 1.32, r, 0); ctx.bezierCurveTo(r, r * 0.78, r * 0.55, r * 0.98, 0, r * 0.98); ctx.bezierCurveTo(-r * 0.55, r * 0.98, -r, r * 0.78, -r, 0); ctx.closePath(); };
  const sg = (o.turn ?? 0) < 0 ? -1 : 1, tu = Math.min(1, Math.abs(o.turn ?? 0));
  if (tu > 0) P(ctx, skinD, lw, () => ctx.ellipse(sg * r * (0.55 + 0.35 * tu), r * 0.32, r * 0.34, r * 0.48, sg * 0.25, 0, TAU)); // má lộ ra khi ngoái
  const ngan = Pr.hair === 'buzz' || Pr.hair === 'short';
  if (ngan) { // tóc ngắn: cả đầu màu da (che mặt), chỏm tóc phủ xuống gần gáy
    P(ctx, skinD, lw, head);
    P(ctx, hc, lw, () => { ctx.moveTo(-r * 1.01, 0.2 * r); ctx.bezierCurveTo(-r, -r * 1.32, r, -r * 1.32, r * 1.01, 0.2 * r); ctx.bezierCurveTo(r * 0.92, r * 0.62, r * 0.5, r * 0.78, 0, r * 0.8); ctx.bezierCurveTo(-r * 0.5, r * 0.78, -r * 0.92, r * 0.62, -r * 1.01, 0.2 * r); ctx.closePath(); });
  } else P(ctx, hc, lw, head);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = lw * 0.7;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * r * 0.28, -r * 0.9); ctx.quadraticCurveTo(i * r * 0.34, 0, i * r * 0.22, r * 0.5); ctx.stroke(); }
  if (tu > 0) P(ctx, skinD, lw * 0.9, () => ctx.ellipse(sg * r * 0.96, r * 0.14, r * 0.15, r * 0.21, 0, 0, TAU)); // tai
  if (o.cap) { // mũ lưỡi trai nhìn từ sau: chỏm + vành sau
    P(ctx, o.cap, lw, () => { ctx.moveTo(-r * 1.07, -r * 0.16); ctx.bezierCurveTo(-r * 1.1, -r * 1.48, r * 1.1, -r * 1.48, r * 1.07, -r * 0.16); ctx.quadraticCurveTo(0, -r * 0.02, -r * 1.07, -r * 0.16); ctx.closePath(); });
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = lw * 1.4; ctx.beginPath(); ctx.moveTo(-r * 1.0, -r * 0.3); ctx.quadraticCurveTo(0, -r * 0.16, r * 1.0, -r * 0.3); ctx.stroke();
  }
  ctx.restore();
  return info;
}
// Lính bốt nhìn từ sau lưng: bóng sẫm, mũ lưỡi trai, súng trường khoác chéo sau lưng.
function linhLung(k, x, y, h, o = {}) {
  const info = lung(k, x, y, h, LINH_B, { ...o, cap: '#22241c' });
  const s = h / 91.9;
  sung(k, x + 6 * s, y - 30 * s, h / 330, -1.22, o.alpha ?? 1);
  return info;
}
// Môi chụm huýt sáo, vẽ đè lên mặt búp bê (gọi sau ch, cùng x, y, h). o.view 'side'|'front', o.flip, o.action.
function chum(k, Pr, x, y, h, o = {}) {
  const kind = Pr.kind ?? 'man', [body, r0] = KB[kind], s = h / (body + r0 * 1.9 + 2), dir = o.flip ? -1 : 1, side = o.view === 'side';
  const cut = o.action === 'sit' ? body * 0.32 : o.action === 'kneel' ? body * 0.28 : 0, th = (kind === 'old' ? 4 : 0) * Math.PI / 180;
  const lx = side ? r0 * 0.71 : 0, ly = -body - r0 * 0.78 + r0 * 0.55;
  const rx = lx * Math.cos(th) - ly * Math.sin(th), ry = lx * Math.sin(th) + ly * Math.cos(th);
  const mx = x + dir * rx * s, my = y + (ry + cut) * s, r = r0 * s, { ctx } = k;
  P(ctx, dkh(Pr.skin, 0.04), 0, () => ctx.ellipse(mx, my, r * 0.15, r * 0.1, 0, 0, TAU));
  P(ctx, dkh(Pr.skin, 0.14), Math.max(1.5, r * 0.035), () => ctx.ellipse(mx + dir * r * (side ? 0.05 : 0), my, r * 0.085, r * 0.08, 0, 0, TAU));
  P(ctx, '#3a1a14', 0, () => ctx.ellipse(mx + dir * r * (side ? 0.06 : 0), my, r * 0.034, r * 0.032, 0, 0, TAU));
}

// ---------- đạo cụ / phông riêng của chương ----------
// Gợn nước người lội: từ a tới b, p 0..1 tiến độ, dur = số giây đi hết đường; mỗi bước một gợn, gợn cũ lan rộng và mờ dần. Không thấy người.
function loiNuoc(k, a, b, p, dur = 4, o = {}) {
  const n = o.n ?? 8, { ctx } = k, sc = (y) => 0.45 + 0.6 * cl((y - 560) / 340);
  ctx.save(); ctx.lineWidth = 2.6;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1); if (u > p + 1e-6) break;
    const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u), s = sc(y), age = (p - u) * dur;
    for (const off of [0, 0.45, 0.9]) { const g = age - off; if (g < 0) continue; const al = 0.62 * Math.max(0, 1 - g / 2.6); if (al <= 0) continue; ctx.strokeStyle = `rgba(222,230,234,${al})`; const rr = (18 + g * 80) * s; ctx.beginPath(); ctx.ellipse(x, y, rr, rr * 0.26, 0, 0, TAU); ctx.stroke(); }
  }
  if (p > 0 && p < 1) { const x = lerp(a[0], b[0], p), y = lerp(a[1], b[1], p), s = sc(y); ctx.fillStyle = 'rgba(232,238,240,0.4)'; for (let j = 0; j < 5; j++) { ctx.beginPath(); ctx.ellipse(x + (j - 2) * 10 * s, y + Math.sin(T(k) * 9 + j) * 2, 8 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); } }
  ctx.restore();
}
// Miệng hầm bí mật dưới gốc bụi tre (aoNha): lỗ tối, mép đất sạt, rễ tre vắt ngang, nắp phên tre dựng nghiêng bên cạnh.
function hamTre(k, x, y) {
  const { ctx } = k;
  P(ctx, '#3e3222', 2.5, () => ctx.ellipse(x, y, 66, 30, 0, 0, TAU));
  P(ctx, '#050404', 2, () => ctx.ellipse(x, y + 3, 50, 21, 0, 0, TAU));
  ctx.strokeStyle = '#2a2016'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const [a, b, c2, d2] of [[-80, -18, 30, -36], [-20, -30, 74, -8], [-60, 8, -30, 30]]) { ctx.beginPath(); ctx.moveTo(x + a, y + b); ctx.quadraticCurveTo(x + (a + c2) / 2, y + Math.min(b, d2) - 14, x + c2, y + d2); ctx.stroke(); }
  ctx.save(); ctx.translate(x + 98, y - 10); ctx.rotate(-0.32);
  P(ctx, '#6a5434', 2.5, () => ctx.rect(-36, -44, 72, 62));
  ctx.strokeStyle = 'rgba(40,28,16,0.6)'; ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-36 + i * 12, -44); ctx.lineTo(-36 + i * 12, 18); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-36, -44 + i * 10); ctx.lineTo(36, -44 + i * 10); ctx.stroke(); }
  ctx.restore();
}
// Mấy chùm lá tre ở gốc bụi (trước bụi tre của aoNha) khẽ rung: rung 0..1.
function laTre(k, rung = 1) {
  const { ctx } = k, t = T(k);
  const sprays = [[1060, 530, 0.5], [1130, 470, 0.9], [1340, 470, 2.5], [1400, 540, 2.8], [1235, 420, 1.7], [1000, 570, 0.3], [1290, 380, 2.1]];
  sprays.forEach(([x, y, a0], i) => {
    const w = (Math.sin(t * 9 + i * 1.7) * 0.07 + Math.sin(t * 14.3 + i) * 0.03) * rung + Math.sin(t * 1.3 + i) * 0.015;
    ctx.save(); ctx.translate(x, y); ctx.rotate(w);
    ctx.strokeStyle = '#1a2212'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0) * 80, Math.sin(a0) * 80); ctx.stroke();
    for (let j = 0; j < 7; j++) {
      const u = 0.25 + j * 0.11, px = Math.cos(a0) * 80 * u, py = Math.sin(a0) * 80 * u, a = a0 + (j % 2 ? 0.75 : -0.75) + Math.sin(t * 11 + i + j) * 0.1 * rung, L = 34 + R(k, i * 10 + j) * 18;
      ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.fillStyle = ['#1c2c14', '#24361a', '#182612'][j % 3]; ctx.beginPath(); ctx.ellipse(L / 2, 0, L / 2, 4.6, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    ctx.restore();
  });
}
// Thân tre tiền cảnh (nhìn từ trong bụi tre ra): [[x, bề ngang, nghiêng]], có đốt + chùm lá rủ phía trên.
function kheTre(k, xs, leaves = true) {
  const { ctx } = k, t = T(k);
  for (const [x, w, lean] of xs) {
    ctx.strokeStyle = '#0a0e08'; ctx.lineWidth = w; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(x - lean * 700, 1400); ctx.lineTo(x + lean * 900, -400); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,130,90,0.16)'; ctx.lineWidth = 3;
    for (let y = 1200; y > -300; y -= 160) { const xx = x + lean * (-700 + (1400 - y) * 0.889); ctx.beginPath(); ctx.moveTo(xx - w / 2, y); ctx.lineTo(xx + w / 2, y); ctx.stroke(); }
  }
  if (!leaves) return;
  for (let i = 0; i < 46; i++) { const x = 600 + R(k, i + 7400) * 760, y = -20 + R(k, i + 7500) * 230 + Math.sin(t * 0.8 + i) * 3, a = 1.25 + (R(k, i + 7600) - 0.5) * 1.3, L = 44 + R(k, i + 7700) * 40; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#0a1008'; ctx.beginPath(); ctx.ellipse(L / 2, 0, L / 2, 6.5, 0, 0, TAU); ctx.fill(); ctx.restore(); }
}

// CỬA SỔ BUỒNG NHÀ TRANH 1953, cận: vách đất trát rơm, khung gỗ, 5 song tròn, bậu gỗ. o.trong: nhìn từ trong buồng (đèn đặt trên bậu,
// trước song; ngoài kia đêm + bụi tre đen) | nhìn từ ngoài (mái rạ chìa trên đầu; đèn trong buồng, sau song). o.lit 0..1 · o.bac. Trả tâm lửa.
const CS = { x: 960, y0: 240, y1: 590, w: 380 };
function cuaSoTranh(k, o = {}) {
  const trong = !!o.trong, lit = o.lit ?? 0, x0 = CS.x - CS.w / 2, x1 = CS.x + CS.w / 2;
  cached(k, `cs181h4|${trong ? 1 : 0}|${k.W}`, () => {
    const { ctx, W } = k;
    P(ctx, trong ? '#6a563e' : '#8a7454', 0, () => ctx.rect(-300, -300, W + 600, 1700));
    for (let i = 0; i < 90; i++) { // vách trát đất: mảng loang + sợi rơm
      const x = R(k, i + 50) * W, y = R(k, i + 51) * 1080;
      ctx.fillStyle = `rgba(${trong ? '40,30,20' : '60,46,30'},0.16)`; ctx.beginPath(); ctx.ellipse(x, y, 40 + R(k, i + 52) * 70, 18 + R(k, i + 53) * 30, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(205,176,116,0.3)'; ctx.lineWidth = 2; const a = R(k, i + 54) * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(40,28,18,0.45)'; ctx.lineWidth = 2; // vết nứt
    for (const [x, y] of [[560, 700], [1380, 320], [1300, 820], [520, 260]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30, y + 40); ctx.lineTo(x + 18, y + 80); ctx.lineTo(x + 44, y + 120); ctx.stroke(); }
    if (!trong) { // mái rạ chìa ra trên đầu + bóng mái
      P(ctx, '#7a6038', 3, () => { ctx.moveTo(-300, -300); ctx.lineTo(W + 300, -300); ctx.lineTo(W + 300, 120); for (let x = W + 300; x >= -300; x -= 40) ctx.lineTo(x, 132 + Math.sin(x * 0.07) * 8 + R(k, x) * 12); ctx.closePath(); });
      ctx.strokeStyle = '#5a4428'; ctx.lineWidth = 2; for (let i = 0; i < 110; i++) { const x = -260 + i * 22; ctx.beginPath(); ctx.moveTo(x, 50 + R(k, i + 200) * 40); ctx.lineTo(x + 4, 134 + R(k, i + 300) * 12); ctx.stroke(); }
      const g = ctx.createLinearGradient(0, 130, 0, 250); g.addColorStop(0, 'rgba(0,0,0,0.42)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-300, 130, W + 600, 120);
    } else P(ctx, '#3a2a1c', 3, () => ctx.rect(-300, 40, W + 600, 34)); // xà
    P(ctx, '#3a2a1c', 4, () => ctx.rect(x0 - 34, CS.y0 - 34, CS.w + 68, CS.y1 - CS.y0 + 68)); // khung
    if (trong) { // ngoài kia: trời đêm, bụi tre đen bên kia ao, mặt ao
      const g = ctx.createLinearGradient(0, CS.y0, 0, CS.y1); g.addColorStop(0, '#0a0e18'); g.addColorStop(1, '#1a222c'); ctx.fillStyle = g; ctx.fillRect(x0, CS.y0, CS.w, CS.y1 - CS.y0);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, CS.y0, CS.w, CS.y1 - CS.y0); ctx.clip();
      P(ctx, '#0c120c', 0, () => { ctx.moveTo(x0, CS.y1 - 80); for (let x = x0; x <= x1; x += 14) ctx.lineTo(x, CS.y1 - 104 - Math.abs(Math.sin(x * 0.05)) * 26 - Math.max(0, 120 - Math.abs(x - CS.x - 50)) * 0.9); ctx.lineTo(x1, CS.y1 - 80); ctx.closePath(); });
      P(ctx, '#161e20', 0, () => ctx.rect(x0, CS.y1 - 80, CS.w, 80));
      ctx.restore();
    } else P(ctx, '#140e0a', 0, () => ctx.rect(x0, CS.y0, CS.w, CS.y1 - CS.y0));
  });
  const { ctx } = k;
  let lua = [CS.x, CS.y1 - 130];
  if (!trong) { // trong buồng: quầng ấm + đèn đặt trên bậu trong, sau song
    ctx.save(); ctx.beginPath(); ctx.rect(x0, CS.y0, CS.w, CS.y1 - CS.y0); ctx.clip();
    const g = ctx.createRadialGradient(CS.x + 20, CS.y1 - 150, 10, CS.x + 20, CS.y1 - 150, 300); g.addColorStop(0, `rgba(255,190,100,${0.55 * lit})`); g.addColorStop(1, `rgba(120,70,30,${0.25 * lit})`); ctx.fillStyle = g; ctx.fillRect(x0, CS.y0, CS.w, CS.y1 - CS.y0);
    lua = denHK(k, CS.x + 20, CS.y1 + 6, 0.92, { lit, bac: o.bac ?? 0.6 }).lua;
    const h = ctx.createRadialGradient(lua[0], lua[1], 4, lua[0], lua[1], 190); h.addColorStop(0, `rgba(255,240,200,${0.95 * lit})`); h.addColorStop(0.3, `rgba(255,206,130,${0.42 * lit})`); h.addColorStop(1, 'rgba(255,190,100,0)');
    ctx.fillStyle = h; ctx.fillRect(lua[0] - 170, lua[1] - 170, 340, 340); // quầng sáng quanh ngọn lửa
    ctx.restore();
  }
  for (let i = 1; i < 6; i++) { // song cửa
    const x = x0 + (i * CS.w) / 6;
    P(ctx, '#4a3422', 2.5, () => ctx.roundRect(x - 11, CS.y0, 22, CS.y1 - CS.y0, 10));
    ctx.strokeStyle = trong ? 'rgba(255,220,170,0.1)' : `rgba(255,200,130,${0.08 + 0.3 * lit})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 4, CS.y0 + 4); ctx.lineTo(x - 4, CS.y1 - 4); ctx.stroke();
  }
  if (trong) {
    P(ctx, '#5a4028', 3, () => { ctx.moveTo(x0 - 80, CS.y1 + 8); ctx.lineTo(x1 + 80, CS.y1 + 8); ctx.lineTo(x1 + 64, CS.y1 + 42); ctx.lineTo(x0 - 64, CS.y1 + 42); ctx.closePath(); }); // bậu
    lua = denHK(k, CS.x, CS.y1 + 14, 0.95, { lit, bac: o.bac ?? 0.6 }).lua;
  } else P(ctx, '#5a4028', 3, () => ctx.rect(x0 - 50, CS.y1 + 34, CS.w + 100, 20));
  return lua;
}

// TRONG NHÀ TRANH 1953 (gian ngoài): vách đất, cột tre, gầm mái rạ, cửa ra vào bên phải (NT.cua, ngoài trời đêm), phản gỗ + chum ở góc trái.
const NT = { floor: 880, cua: { x0: 1150, x1: 1350, y0: 300 }, goc: 700 };
function trongNha53(k) {
  cached(k, `nt181h4|${k.W}`, () => {
    const { ctx, W } = k, c = NT.cua;
    P(ctx, '#6e5a40', 0, () => ctx.rect(-300, -300, W + 600, NT.floor + 300));
    for (let i = 0; i < 90; i++) { const x = R(k, i + 150) * W, y = 300 + R(k, i + 151) * 580; ctx.fillStyle = 'rgba(40,30,20,0.16)'; ctx.beginPath(); ctx.ellipse(x, y, 40 + R(k, i + 152) * 60, 16 + R(k, i + 153) * 24, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(200,170,110,0.25)'; ctx.lineWidth = 2; const a = R(k, i + 154) * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 24, y + Math.sin(a) * 24); ctx.stroke(); }
    P(ctx, '#4a3a24', 0, () => ctx.rect(-300, -300, W + 600, 330)); // gầm mái rạ
    ctx.strokeStyle = '#3a2c1a'; ctx.lineWidth = 2; for (let i = 0; i < 120; i++) { const x = -280 + i * 21; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 14, 26 + R(k, i + 160) * 4); ctx.stroke(); }
    for (const x of [130, 1600]) { P(ctx, '#2e2216', 3, () => { ctx.moveTo(x - 300, 30); ctx.lineTo(x, -300); ctx.lineTo(x + 20, -300); ctx.lineTo(x - 280, 30); ctx.closePath(); }); } // vì kèo
    P(ctx, '#3a2818', 3, () => ctx.rect(-300, 18, W + 600, 28)); // xà
    P(ctx, '#5a4a34', 0, () => ctx.rect(NT.goc - 6, 46, 12, NT.floor - 46)); // góc vách
    for (const x of [380, 1060, 1740]) { P(ctx, '#3a2818', 3, () => ctx.rect(x - 16, 46, 32, NT.floor - 46)); ctx.strokeStyle = 'rgba(160,140,90,0.25)'; ctx.lineWidth = 2; for (let y = 140; y < NT.floor; y += 150) { ctx.beginPath(); ctx.moveTo(x - 16, y); ctx.lineTo(x + 16, y); ctx.stroke(); } } // cột tre
    P(ctx, '#2e2016', 4, () => ctx.rect(c.x0 - 26, c.y0 - 26, c.x1 - c.x0 + 52, NT.floor - c.y0 + 26)); // cửa ra vào
    const g = ctx.createLinearGradient(0, c.y0, 0, NT.floor); g.addColorStop(0, '#121a28'); g.addColorStop(1, '#222c36'); ctx.fillStyle = g; ctx.fillRect(c.x0, c.y0, c.x1 - c.x0, NT.floor - c.y0);
    P(ctx, '#0e140e', 0, () => { ctx.moveTo(c.x0, 640); for (let x = c.x0; x <= c.x1; x += 12) ctx.lineTo(x, 610 - Math.abs(Math.sin(x * 0.06)) * 50); ctx.lineTo(c.x1, NT.floor); ctx.lineTo(c.x0, NT.floor); ctx.closePath(); }); // tre ngoài sân
    ctx.save(); ctx.translate(c.x1 + 26, c.y0 - 16); ctx.transform(1, 0.1, 0, 1, 0, 0); // cánh phên tre mở, dựng vào vách
    P(ctx, '#5e4a30', 3, () => ctx.rect(0, 0, 150, NT.floor - c.y0 + 10)); ctx.strokeStyle = 'rgba(30,20,10,0.45)'; ctx.lineWidth = 2; for (let i = 1; i < 10; i++) { ctx.beginPath(); ctx.moveTo(i * 15, 0); ctx.lineTo(i * 15, NT.floor - c.y0 + 10); ctx.stroke(); } for (let j = 1; j < 14; j++) { ctx.beginPath(); ctx.moveTo(0, j * 42); ctx.lineTo(150, j * 42); ctx.stroke(); }
    ctx.restore();
    P(ctx, '#3e3224', 0, () => ctx.rect(-300, NT.floor, W + 600, 500)); // nền đất nện
    ctx.strokeStyle = 'rgba(20,14,8,0.3)'; ctx.lineWidth = 2; for (let i = 0; i < 30; i++) { const x = R(k, i + 180) * W, y = NT.floor + 20 + R(k, i + 181) * 160; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40, y + 2); ctx.stroke(); }
    // góc trái: phản gỗ, chum sành, nồi đất, rổ treo
    P(ctx, '#5a4028', 3, () => ctx.rect(120, 690, 460, 26)); for (const x of [140, 540]) P(ctx, '#4a3420', 3, () => ctx.rect(x, 716, 22, NT.floor - 716));
    P(ctx, '#3e3428', 3, () => { ctx.moveTo(800, NT.floor); ctx.bezierCurveTo(760, 860, 760, 760, 812, 744); ctx.lineTo(888, 744); ctx.bezierCurveTo(940, 760, 940, 860, 900, NT.floor); ctx.closePath(); }); P(ctx, '#2a221a', 2.5, () => ctx.ellipse(850, 744, 40, 10, 0, 0, TAU)); // chum
    P(ctx, '#6a4a2e', 3, () => ctx.ellipse(980, 860, 44, 24, 0, 0, TAU)); // nồi đất
    ctx.strokeStyle = '#2a1e12'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(300, 46); ctx.lineTo(300, 300); ctx.stroke(); P(ctx, '#8a7040', 2.5, () => { ctx.moveTo(240, 300); ctx.quadraticCurveTo(300, 380, 360, 300); ctx.closePath(); }); // rổ treo
  });
}
const NT_DEN = (more = []) => [{ x: 240, y: 520, r: 760, warm: 0.55, flicker: 1 }, { x: 1250, y: 620, r: 380 }, ...more]; // đèn buồng bên (ngoài khung trái) + ánh đêm ở cửa

// ĐƯỜNG ĐẤT ĐÊM giữa hai hàng tre (dẫn ông Út đi): điểm tụ (960, 560).
function duongDem(k) {
  cached(k, `duong181h4|${k.W}`, () => {
    const { ctx, W } = k, vy = 560;
    const g = ctx.createLinearGradient(0, -300, 0, vy); g.addColorStop(0, '#0a0e18'); g.addColorStop(1, '#232b3a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, vy + 300);
    for (let i = 0; i < 7; i++) P(ctx, 'rgba(30,34,46,0.5)', 0, () => ctx.ellipse(R(k, i + 90) * W, 60 + R(k, i + 91) * 200, 280, 60, 0, 0, TAU));
    P(ctx, '#151b15', 0, () => { ctx.moveTo(-300, vy + 10); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, vy - 36 - Math.abs(Math.sin(x * 0.013)) * 46 - R(k, x + 7) * 16); ctx.lineTo(W + 300, vy + 10); ctx.closePath(); }); // luỹ tre xa
    P(ctx, '#22241a', 0, () => ctx.rect(-300, vy, W + 600, 800));
    P(ctx, '#4a4434', 2, () => { ctx.moveTo(935, vy); ctx.lineTo(985, vy); ctx.lineTo(1440, 1100); ctx.lineTo(480, 1100); ctx.closePath(); }); // đường đất
    ctx.strokeStyle = 'rgba(30,26,18,0.5)'; ctx.lineWidth = 3; for (const dx of [-0.22, 0.22]) { ctx.beginPath(); ctx.moveTo(960 + dx * 40, vy); ctx.lineTo(960 + dx * 900, 1100); ctx.stroke(); } // vệt bánh xe bò
    ctx.strokeStyle = '#2c3420'; ctx.lineWidth = 2.5; for (let i = 0; i < 60; i++) { const u = R(k, i + 95), sg = i % 2 ? 1 : -1, x = 960 + sg * (30 + u * 470), y = vy + u * 540; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sg * 4, y - 10 - u * 22); ctx.stroke(); } // cỏ mép đường
    for (const sg of [-1, 1]) for (let i = 0; i < 26; i++) { // hai hàng tre
      const u = i / 25, bx = 960 + sg * (70 + u * u * 900 + u * 140), by = vy + 6 + u * 520, hh = 120 + u * 1000, lean = sg * (0.12 + R(k, i + 300 + (sg > 0 ? 40 : 0)) * 0.2);
      ctx.strokeStyle = '#121810'; ctx.lineWidth = 3 + u * 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + lean * hh * 0.2, by - hh * 0.6, bx + lean * hh * 0.7, by - hh); ctx.stroke();
      for (let j = 0; j < 7; j++) { const s2 = 0.45 + j * 0.08, lx = bx + lean * hh * 0.7 * s2 * s2, ly = by - hh * s2, L = 14 + u * 60; ctx.fillStyle = j % 2 ? '#0e140c' : '#141c10'; ctx.beginPath(); ctx.ellipse(lx, ly, L, L * 0.32, lean + 0.4 * (j % 2 ? 1 : -1), 0, TAU); ctx.fill(); }
    }
  });
}

// Cận đôi chân trần ướt (ông Út) đứng ở đầu xa tấm ván cầu ao, nhìn từ phía nhà: bàn chân hướng về máy quay, cẳng chân dựng lên ra khỏi
// mép trên khung, ống quần xắn quá gối. (x, y) = giữa hai gót; s cỡ. o.buoc 0..1: chân phải vừa nhấc từ dưới nước lên đặt xuống ván.
function chanUot(k, x, y, s, o = {}) {
  const { ctx } = k, sk = UT.skin, pants = UT.pants, b = o.buoc ?? 1, t = T(k);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(8,10,12,0.5)', 0, () => ctx.ellipse(0, 22, 128, 32, 0, 0, TAU)); // vũng nước loang trên ván
  const leg = (dx, lift, dark, seed) => {
    // vẽ theo chân TRÁI (phía trong = +x, về giữa); chân phải lật ngang
    ctx.save(); ctx.translate(dx, -lift); ctx.scale(dx < 0 ? 1 : -1, 1);
    const c = dark ? dkh(sk, 0.14) : sk, cs = dkh(c, 0.16);
    P(ctx, dark ? dkh(pants, 0.25) : pants, 3, () => { ctx.moveTo(-38, -262); ctx.lineTo(-46, -760); ctx.lineTo(46, -760); ctx.lineTo(38, -262); ctx.closePath(); }); // ống quần
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, -290); ctx.quadraticCurveTo(-4, -420, -14, -600); ctx.stroke();
    // cẳng chân: bắp phình phía trong, thon dần về cổ chân
    const shin = () => { ctx.moveTo(-24, -258); ctx.bezierCurveTo(-30, -214, -29, -160, -21, -112); ctx.bezierCurveTo(-16, -84, -15, -66, -15, -46); ctx.lineTo(15, -46); ctx.bezierCurveTo(15, -64, 15, -80, 19, -108); ctx.bezierCurveTo(31, -158, 33, -214, 24, -258); ctx.closePath(); };
    P(ctx, c, 3, shin);
    ctx.save(); ctx.beginPath(); shin(); ctx.clip(); // khối tròn: tối dần về mép ngoài, sáng ở sống ống chân
    const gs = ctx.createLinearGradient(-32, 0, 32, 0); gs.addColorStop(0, 'rgba(20,12,8,0.32)'); gs.addColorStop(0.45, 'rgba(255,240,220,0.08)'); gs.addColorStop(1, 'rgba(20,12,8,0.12)');
    ctx.fillStyle = gs; ctx.fillRect(-40, -270, 80, 230); ctx.restore();
    ctx.strokeStyle = 'rgba(90,50,30,0.22)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8, -226); ctx.quadraticCurveTo(1, -238, 10, -226); ctx.stroke(); // nếp gối
    P(ctx, dkh('#6a5a46', dark ? 0.3 : 0.1), 3, () => ctx.roundRect(-42, -284, 84, 30, 12)); // gấu xắn quá gối
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-38, -270); ctx.quadraticCurveTo(0, -264, 38, -270); ctx.stroke();
    P(ctx, c, 3, () => { ctx.moveTo(-15, -50); ctx.bezierCurveTo(-27, -26, -33, 4, -29, 20); ctx.lineTo(35, 22); ctx.bezierCurveTo(37, 4, 30, -26, 15, -50); ctx.closePath(); }); // mu bàn chân
    P(ctx, c, 2.2, () => ctx.ellipse(16, -56, 6, 8, 0, 0, TAU)); P(ctx, c, 2.2, () => ctx.ellipse(-16, -50, 5.5, 7.5, 0, 0, TAU)); // mắt cá (trong cao hơn ngoài)
    ctx.strokeStyle = 'rgba(90,50,30,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-6, -36); ctx.quadraticCurveTo(-2, -10, -6, 12); ctx.moveTo(10, -34); ctx.quadraticCurveTo(16, -8, 16, 12); ctx.stroke(); // gân mu chân
    for (const [tx, r0] of [[-23, 4.8], [-12, 5.4], [-1, 6], [10, 6.6], [24, 8.8]]) P(ctx, c, 2, () => ctx.ellipse(tx, 25 - (tx > 20 ? 1 : 0), r0, r0 * 1.12, 0, 0, TAU)); // ngón, ngón cái phía trong
    ctx.strokeStyle = 'rgba(225,238,246,0.6)'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(-17, -222); ctx.bezierCurveTo(-24, -170, -21, -112, -11, -58); ctx.stroke(); // ánh nước dọc ống chân
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-20, -30); ctx.quadraticCurveTo(-26, -6, -24, 12); ctx.stroke();
    ctx.fillStyle = 'rgba(210,228,240,0.75)'; // giọt nước nhỏ xuống
    for (let i = 0; i < 4; i++) { const u = (t * 1.3 + i * 0.29 + seed) % 1, py = -120 + u * 150 + lift * u; ctx.beginPath(); ctx.ellipse(-14 + i * 10, py, 3, 4.5, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
  };
  leg(-36, 0, true, 0.1);
  leg(36, (1 - b) * 80, false, 0.6);
  ctx.restore();
}
// Bóng lính đổ dài trên mặt ván (đèn trong nhà sau lưng máy quay): chân ở mép dưới (xb, 1180), đỉnh mũ tới (xt, yt) khi p = 1. o.sg bên khoác súng.
function bongLinh(k, xb, xt, yt, p, o = {}) {
  if (p <= 0) return;
  const { ctx } = k, yb = 1180, ex = lerp(xb, xt, p), ey = lerp(yb, yt, p), sg = o.sg ?? 1;
  const X = (f) => lerp(xb, ex, f), Y = (f) => lerp(yb, ey, f), W = (f) => lerp(220, 70, f);
  ctx.save(); ctx.fillStyle = `rgba(2,3,6,${o.a ?? 0.8})`; ctx.beginPath();
  // hai ống chân (khe giữa) → thân → vai rộng
  ctx.moveTo(X(0) - W(0) * 0.5, Y(0)); ctx.lineTo(X(0.4) - W(0.4) * 0.34, Y(0.4)); ctx.lineTo(X(0.46) - W(0.46) * 0.5, Y(0.46)); ctx.lineTo(X(0.74) - W(0.74) * 0.62, Y(0.74));
  ctx.quadraticCurveTo(X(0.79) - W(0.79) * 0.6, Y(0.79), X(0.8) - W(0.8) * 0.18, Y(0.8)); ctx.lineTo(X(0.8) + W(0.8) * 0.18, Y(0.8));
  ctx.quadraticCurveTo(X(0.79) + W(0.79) * 0.6, Y(0.79), X(0.74) + W(0.74) * 0.62, Y(0.74)); ctx.lineTo(X(0.46) + W(0.46) * 0.5, Y(0.46)); ctx.lineTo(X(0.4) + W(0.4) * 0.34, Y(0.4));
  ctx.lineTo(X(0) + W(0) * 0.5, Y(0)); ctx.lineTo(X(0) + W(0) * 0.06, Y(0)); ctx.lineTo(X(0.36), Y(0.36)); ctx.lineTo(X(0) - W(0) * 0.06, Y(0)); ctx.closePath();
  ctx.fill(); ctx.beginPath();
  const hy = Y(0.88), hr = (Y(0.8) - Y(0.96)) * 0.5;
  ctx.ellipse(X(0.88), hy, W(0.88) * 0.3, hr, 0, 0, TAU); ctx.fill(); // đầu
  ctx.beginPath(); ctx.ellipse(X(0.93), Y(0.93), W(0.93) * 0.36, hr * 0.62, 0, 0, TAU); ctx.fill(); // chỏm mũ
  ctx.beginPath(); ctx.ellipse(X(0.99), Y(0.99), W(0.99) * 0.22, hr * 0.32, 0, 0, TAU); ctx.fill(); // lưỡi trai chìa ra
  ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X(0.55) + sg * W(0.55) * 0.55, Y(0.55)); ctx.lineTo(X(1.1) + sg * W(1.0) * 0.75, Y(1.1)); ctx.stroke(); // súng khoác vai
  ctx.restore();
}

// Buồng ông hiện tại (sáng ra Giêng 1999): ông ngồi mép giường kể, tôi ngồi cạnh. o.ongFace, o.talk, o.tears, o.toiFace.
const KC = { ong: { x: 430, y: 766, h: 330 }, toi: { x: 640, y: 766, h: 250 } };
function keChuyen(k, o = {}) {
  buongOng(k, { time: 'sang' });
  chanNgoi(k, KC.ong.x, KC.ong.y, KC.ong.h, ONG, { floor: BUONG.floor });
  ch(k, KC.ong.x, KC.ong.y, KC.ong.h, { ...ONG, view: 'side', action: 'sit', face: o.ongFace ?? 'sad', talk: o.talk ?? 0, tears: o.tears ?? 0, arms: 'hold', look: o.look ?? 0, shadow: false, vw: 0, phase: 0.4 });
  chanNgoi(k, KC.toi.x, KC.toi.y, KC.toi.h, TOI_10, { floor: BUONG.floor, flip: true });
  ch(k, KC.toi.x, KC.toi.y, KC.toi.h, { ...TOI_10, view: 'side', flip: true, action: 'sit', face: o.toiFace ?? 'fear', arms: 'hold', shadow: false, vw: 0, phase: 2.6 });
}
const sangBuong = (k, more = []) => shade2(k, 0.28, [{ x: 960, y: 420, r: 1100 }, { x: 520, y: 520, r: 700 }, ...more], { vig: 0.5 });
// Ánh sáng đêm 1953 (không trăng, mây kín): sáng mờ lan từ trời, không nguồn ấm.
const dem53 = (k, more = [], a = 0.66) => shade2(k, a, [{ x: 960, y: 380, r: 1050 }, ...more], { vig: 0.55 });
// Ông 20 tuổi đứng ở cầu ao (aoNha 1953 đêm), nhìn nghiêng về phía bụi tre. o.flip (quay về phía nhà), o.face, o.tears, o.look, o.chum, o.linh (thằng đội dí súng sau lưng).
const O20 = { x: 760, y: 882, h: 330 };
function ongCauAo(k, o = {}) {
  aoNha(k, { time: 'dem', nam: 1953, beo: 0.5, suong: o.suong });
  if (o.linh) { const l = o.linh === true ? {} : o.linh; sil(k, () => linh(k, l.x ?? O20.x - 300, O20.y, 330, { sung: l.sung ?? 'chia' }), { alpha: l.alpha }); }
  ch(k, O20.x, O20.y, O20.h, { ...ONG_20, view: o.front ? 'front' : 'side', flip: o.flip, face: o.face ?? 'sad', tears: o.tears ?? 0, look: o.look ?? 0, arms: o.arms ?? 'down', vw: 0 });
  if (o.chum) chum(k, ONG_20, O20.x, O20.y, O20.h, { view: o.front ? 'front' : 'side', flip: o.flip });
}
// Mặt ông Út nằm (tôi) trên gối, nhìn thẳng từ trên xuống, mắt mở trong bóng tối (s30).
function toiNam(k) {
  const { ctx } = k;
  P(ctx, '#2e241a', 0, () => ctx.rect(-300, -300, 2520, 2000));
  P(ctx, '#a88c5a', 0, () => ctx.rect(240, 160, 1500, 820)); // chiếu cói
  ctx.strokeStyle = 'rgba(110,80,44,0.35)'; ctx.lineWidth = 2; for (let x = 250; x < 1740; x += 16) { ctx.beginPath(); ctx.moveTo(x, 160); ctx.lineTo(x, 980); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(150,40,30,0.35)'; ctx.lineWidth = 6; for (const y of [220, 920]) { ctx.beginPath(); ctx.moveTo(240, y); ctx.lineTo(1740, y); ctx.stroke(); }
  P(ctx, '#d2c6aa', 3, () => ctx.roundRect(700, 380, 360, 360, 70)); // gối
  ctx.strokeStyle = 'rgba(120,100,70,0.35)'; ctx.lineWidth = 2.5; for (const y of [430, 690]) { ctx.beginPath(); ctx.moveTo(730, y); ctx.quadraticCurveTo(880, y + 10, 1030, y); ctx.stroke(); }
  lie(k, 1300, 560, 520, { ...TOI_10, face: 'fear', look: 0.2, arms: 'down' });
  P(ctx, '#5e4a5a', 3, () => { ctx.moveTo(1072, 360); ctx.quadraticCurveTo(1400, 330, 1900, 350); ctx.lineTo(1900, 780); ctx.quadraticCurveTo(1400, 790, 1072, 760); ctx.quadraticCurveTo(1050, 560, 1072, 360); }); // chăn
  P(ctx, '#8a7484', 0, () => { ctx.moveTo(1072, 360); ctx.quadraticCurveTo(1050, 560, 1072, 760); ctx.lineTo(1120, 760); ctx.quadraticCurveTo(1100, 560, 1120, 356); ctx.closePath(); }); // mép chăn gập
  ctx.strokeStyle = 'rgba(30,16,24,0.4)'; ctx.lineWidth = 4; for (const y of [440, 560, 680]) { ctx.beginPath(); ctx.moveTo(1180, y); ctx.quadraticCurveTo(1400, y + 30, 1700, y - 10); ctx.stroke(); }
}
// Cận hai bàn tay (s30): tay già của ông (trên, từ phải) nắm lấy tay tôi (dưới, từ trái) trên tấm chăn.
function haiBanTay(k, u) {
  const { ctx } = k;
  P(ctx, '#6a5048', 0, () => ctx.rect(-300, -300, 2520, 2000)); // chăn
  ctx.fillStyle = 'rgba(160,120,90,0.25)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.ellipse(300 + (i % 4) * 400, 200 + Math.floor(i / 4) * 260, 46, 30, 0.4, 0, TAU); ctx.fill(); } // hoa văn chăn
  ctx.strokeStyle = 'rgba(30,16,12,0.4)'; ctx.lineWidth = 5; for (const [x, y] of [[400, 300], [1300, 800], [700, 900], [1500, 300]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 80, y + 40, x + 200, y + 10); ctx.stroke(); } // nếp chăn
  tayCan(k, 280, 1300, 800, 704, { w: 80, skin: TOI_10.skin, sleeve: TOI_10.top, cuff: 34, pose: 'flat', taper: 1.5 });
  const dx = (1 - u) * 260, dy = -(1 - u) * 240;
  tayCan(k, 1500 + dx, 60 + dy, 910 + dx, 600 + dy, { w: 90, skin: ONG.skin, sleeve: ONG.top, cuff: 70, old: true, pose: 'grip', taper: 1.4, mirror: true });
}

// ================= s25: mã tín hiệu năm 1953 =================
export const s25 = {
  vx: 960,
  sfx: [['wind', ['a', 0.6], 0.3], ['click', ['c', 1.3], 0.3]],
  draw(k) {
    const a = k.cue('a'), b = k.cue('b'), c = k.cue('c'), e = k.cue('end');
    const a2 = lerp(a, b, 0.5), b2 = lerp(b, c, 0.45), c2 = lerp(c, e, 0.55);
    if (k.t < a2) { // năm 1953: hai anh em đứng ở cầu ao, nhìn từ sau lưng ra phía bụi tre
      quay(k, [[0, 790, 660, 1.3], [a2, 810, 650, 1.45]], () => {
        aoNha(k, { time: 'dem', nam: 1953, beo: 0.5 });
        lung(k, 690, 882, 330, ONG_20);
        lung(k, 830, 882, 290, UT, { phase: 1.3 });
        dem53(k, [{ x: 760, y: 700, r: 420 }]);
      });
      cold(k);
      if (k.t < 3.2) chapter(k, 5, 'Đêm mười sáu tháng Chạp');
      tag(k, 'NĂM 1953', k.cue('a', 2.8));
      return;
    }
    if (k.t < b) { // ông Út (sau lưng, trong tối) quỳ ở miệng hầm bí mật dưới gốc bụi tre
      quay(k, [[a2, 1205, 470, 1.8], [b, 1212, 478, 1.95]], () => {
        aoNha(k, { time: 'dem', nam: 1953, beo: 0.5 });
        hamTre(k, 1275, 592);
        lung(k, 1148, 604, 236, UT, { action: 'kneel' });
        dem53(k, [{ x: 1180, y: 500, r: 400 }]);
      });
      cold(k);
      tag(k, 'NĂM 1953', -1);
      return;
    }
    if (k.t < b2) { // từ bụi tre nhìn qua kẽ tre: nhà yên, cửa sổ buồng TỐI, ông ra cầu ao huýt câu đầu
      quay(k, [[b, 930, 490, 1.7], [b2, 905, 500, 1.9]], () => {
        aoTre(k, { time: 'dem', nam: 1953, den: 0 });
        ch(k, 890, 618, 104, { ...ONG_20, view: 'front', face: 'calm', vw: 0 });
        chum(k, ONG_20, 890, 618, 104, { view: 'front' });
        kheTre(k, [[715, 56, -0.04], [1095, 40, 0.05]]);
        dem53(k, [{ x: 900, y: 540, r: 360 }]);
      });
      cold(k);
      return;
    }
    if (k.t < c) { // ông Út đáp câu sau rồi lội qua ao về: gợn nước tiến từ gốc tre về cầu ao
      const p = tien(k, b2 + 0.5, c - b2 - 0.2, 'linear');
      quay(k, [[b2, 900, 680, 1.3], [c, 870, 700, 1.38]], () => {
        aoNha(k, { time: 'dem', nam: 1953, beo: 0.5 });
        loiNuoc(k, [1150, 640], [930, 872], p, c - b2);
        ch(k, 720, 882, 330, { ...ONG_20, view: 'side', face: 'calm', vw: 0 });
        dem53(k);
      });
      cold(k);
      return;
    }
    if (k.t < c2) { // nhà có động: tay cụ vặn bấc, ngọn đèn sáng lên trên bậu cửa sổ buồng (nhìn từ trong)
      const lit = tien(k, k.cue('c', 1.2), 1.0, 'out'), vao = tien(k, c, 0.9, 'out');
      quay(k, [[c, 960, 470, 1.25], [c2, 960, 480, 1.36]], () => {
        const f = cuaSoTranh(k, { trong: true, lit, bac: 0.15 + 0.65 * lit });
        const off = (1 - vao) * 420;
        tayCan(k, 1430 + off * 0.6, 1080 + off, 1052 + off * 0.6, 580 + off, { w: 56, skin: CU.skin, sleeve: CU.top, cuff: 60, old: true, pose: 'grip', taper: 1.5 });
        shade2(k, 0.8, [{ x: f[0], y: f[1], r: 160 + 560 * lit, warm: lit, flicker: 1 }, { x: 960, y: 420, r: 300 }], { vig: 0.55 });
      });
      cold(k);
      return;
    }
    // thấy đèn: bóng ông Út (sau lưng, qua kẽ tre) nhìn ngọn đèn rồi lùi vào bụi tre
    const u = tien(k, lerp(c2, e, 0.45), 1.5, 'in');
    quay(k, [[c2, 1080, 520, 1.15], [k.d, 1100, 510, 1.22]], () => {
      aoTre(k, { time: 'dem', nam: 1953, den: 1 });
      kheTre(k, [[1300, 40, 0.05], [1360, 26, -0.03]]);
      shade2(k, 0.72, [TRE_DEN(), { x: 1180, y: 860, r: 280 }], { vig: 0.55 });
      const ux = 860 - 220 * u, uy = 1030 + 380 * u, hh = 560, ss = hh / 91.9;
      sil(k, () => lung(k, ux, uy, hh, UT), { d: 0.86, alpha: 1 - 0.4 * u, rim: [ux, uy - 66.4 * ss, 21 * ss, -1.25, 0.55] });
    });
    cold(k);
  },
};

// ================= s26: lính bốt phục trong nhà, ép ông ra cầu ao =================
export const s26 = {
  vx: 960,
  sfx: [['creak', ['a', 2.8], 0.35], ['heartbeat', ['q', -0.3], 0.35], ['wind', ['c', 0.4], 0.28]],
  draw(k) {
    const a = k.cue('a'), b = k.cue('b'), q = k.cue('q'), c = k.cue('c'), e = k.cue('end');
    const a2 = lerp(a, b, 0.58), b2 = lerp(b, q, 0.34), c2 = lerp(c, e, 0.72);
    if (k.t < a2) { // chập tối: bóng lính lần theo hè sau, vào nhà tranh qua cửa sau
      const u = tien(k, 0, a2, 'linear');
      quay(k, [[0, 640, 470, 1.5], [a2, 690, 470, 1.6]], () => {
        aoTre(k, { time: 'sam', nam: 1953, den: 0 });
        shade2(k, 0.5, [{ x: 700, y: 200, r: 1100 }], { vig: 0.55 });
        sil(k, () => { for (let i = 0; i < 3; i++) { const x = 430 + 330 * u - i * 95, al = cl((790 - x) / 60); if (al > 0) linh(k, x, 610, 116, { action: 'walk', alpha: al }); } }, { d: 0.88 });
      });
      cold(k);
      tag(k, 'ĐÊM 16 THÁNG CHẠP · 1953', k.cue('a', 0.6));
      return;
    }
    if (k.t < b) { // trong nhà tối: lính nấp hai bên cửa, chờ
      quay(k, [[a2, 1230, 600, 1.32], [b, 1220, 600, 1.42]], () => {
        trongNha53(k);
        shade2(k, 0.7, [{ x: 1250, y: 620, r: 480 }, { x: 900, y: 520, r: 500, warm: 0.4, flicker: 1 }], { vig: 0.55 });
        sil(k, () => { linh(k, 1040, NT.floor, 330, { flip: false, sung: 'vai' }); linh(k, 1440, NT.floor, 330, { flip: true, sung: 'vai' }); }, { d: 0.88 });
      });
      cold(k);
      tag(k, 'ĐÊM 16 THÁNG CHẠP · 1953', -1);
      return;
    }
    if (k.t < b2) { // chúng giữ cụ trong nhà: cụ ngồi co trong góc tối, bóng lính đứng ở cửa
      quay(k, [[b, 990, 600, 1.28], [b2, 985, 600, 1.36]], () => {
        trongNha53(k);
        chanNgoi(k, 760, 878, 300, CU, { mode: 'squat' });
        ch(k, 760, 878, 300, { ...CU, view: 'side', action: 'sit', face: 'fear', arms: 'chest', shadow: false, vw: 0, phase: 0.7 });
        shade2(k, 0.72, NT_DEN([{ x: 800, y: 700, r: 300, warm: 0.3 }]), { vig: 0.55 });
        sil(k, () => linh(k, 1200, NT.floor, 330, { flip: true, sung: 'vai' }), { d: 0.9 });
      });
      cold(k);
      return;
    }
    if (k.t < q) { // thằng đội dí súng sau lưng, đẩy ông ra cầu ao
      const u = tien(k, b2, q - b2 + 0.3, 'linear'), gx = (x) => (x < 470 ? 845 + (x - 150) * 0.12 : 882);
      const xo = 330 + 300 * u;
      soi(k, xo - 120, 670, 1.32, () => {
        aoNha(k, { time: 'dem', nam: 1953, beo: 0.5 });
        sil(k, () => linh(k, xo - 250, gx(xo - 250), 330, { sung: 'chia', action: 'walk' }), { d: 0.9 });
        ch(k, xo, gx(xo), 330, { ...ONG_20, view: 'side', action: 'walk', face: 'fear', vw: 0 });
        dem53(k, [{ x: xo - 60, y: 640, r: 520 }]);
      });
      cold(k);
      return;
    }
    if (k.t < c) { // "Huýt đi. Không huýt, tao đốt nhà."
      quay(k, [[q, 630, 680, 1.6], [c, 650, 676, 1.75]], () => {
        ongCauAo(k, { linh: true, face: 'fear', tears: 0.2 });
        dem53(k, [{ x: 620, y: 600, r: 480 }]);
      });
      cold(k);
      quote(k, 'Huýt đi. Không huýt, tao đốt nhà.', 'q', { color: COLD, size: 60 });
      return;
    }
    if (k.t < c2) { // ông đứng ở cầu ao rất lâu, quay lưng vào nhà, mặt hướng ra bụi tre tối
      quay(k, [[c, 860, 630, 1.1], [c2, 880, 625, 1.18]], () => {
        ongCauAo(k, { linh: { x: O20.x - 230, sung: 'vai' }, face: 'blank', suong: 0.6 });
        dem53(k, [{ x: 760, y: 620, r: 420 }, { x: 1200, y: 480, r: 380 }]);
      });
      cold(k);
      return;
    }
    // trong nhà là mẹ ông: cận cụ ngồi co trong góc tối
    quay(k, [[c2, 790, 640, 2.2], [k.d, 795, 636, 2.4]], () => {
      trongNha53(k);
      chanNgoi(k, 760, 878, 300, CU, { mode: 'squat' });
      ch(k, 760, 878, 300, { ...CU, view: 'side', action: 'sit', face: 'cry', tears: 0.8, arms: 'chest', shadow: false, vw: 0 });
      shade2(k, 0.72, NT_DEN([{ x: 790, y: 640, r: 260, warm: 0.3 }]), { vig: 0.6 });
    });
    cold(k);
  },
};

// ================= s27: ông huýt; bụi tre đáp; ông Út lội về, bị bắt =================
export const s27 = {
  vx: 960,
  sfx: [['creak', ['d', 2.4], 0.32], ['stinger', ['d', 3.4], 0.35]],
  draw(k) {
    const b = k.cue('b'), c = k.cue('c'), d = k.cue('d'), e = k.cue('e'), en = k.cue('end');
    const c2 = Math.max(c + 1.5, d - 5.1), d2 = lerp(d, e, 0.42), dS = lerp(d, e, 0.74), e2 = lerp(e, en, 0.6);
    if (k.t < b) { // cận mặt ông 20 tuổi chụm môi huýt, mắt ướt; nòng súng dí sau lưng
      quay(k, [[0, 800, 660, 2.4], [b, 806, 655, 2.6]], () => {
        ongCauAo(k, { linh: 1, face: 'sad', tears: 0.3, chum: true });
        dem53(k, [{ x: 820, y: 640, r: 320 }]);
      });
      cold(k);
      return;
    }
    if (k.t < c) { // bụi tre im rất lâu, sương trôi
      quay(k, [[b, 1160, 520, 1.5], [c, 1180, 515, 1.68]], () => {
        aoNha(k, { time: 'dem', nam: 1953, beo: 0.5, suong: 1 });
        dem53(k, [{ x: 1200, y: 460, r: 520 }]);
      });
      cold(k);
      return;
    }
    if (k.t < c2) { // câu sau vọng ra: mặt ông, nước mắt
      quay(k, [[c, 806, 655, 2.5], [c2, 810, 650, 2.7]], () => {
        ongCauAo(k, { linh: 1, face: 'sad', tears: 0.8, look: 0.4 });
        dem53(k, [{ x: 820, y: 640, r: 320 }]);
      });
      cold(k);
      return;
    }
    if (k.t < d) { // suốt tiếng huýt dài: gốc bụi tre, lá tre khẽ rung, sương
      quay(k, [[c2, 1210, 500, 1.9], [d, 1220, 500, 2.05]], () => {
        aoNha(k, { time: 'dem', nam: 1953, beo: 0.5, suong: 1 });
        laTre(k, 1);
        dem53(k, [{ x: 1220, y: 470, r: 420 }]);
      });
      cold(k);
      return;
    }
    if (k.t < d2) { // tiếng lội nước: gợn nước tiến từ gốc tre về cầu ao
      const p = tien(k, d, d2 - d + 0.6, 'linear');
      quay(k, [[d, 930, 690, 1.3], [d2, 900, 700, 1.4]], () => {
        aoNha(k, { time: 'dem', nam: 1953, beo: 0.5 });
        loiNuoc(k, [1150, 640], [915, 876], p, d2 - d + 0.6);
        ch(k, O20.x, O20.y, O20.h, { ...ONG_20, view: 'side', face: 'fear', vw: 0 });
        dem53(k, [{ x: 900, y: 720, r: 420 }]);
      });
      cold(k);
      return;
    }
    if (k.t < e) { // cận đôi chân trần ướt bước lên tấm ván; bóng lính ập ra đổ dài trên ván
      const buoc = tien(k, d2, 0.9, 'out'), p = tien(k, dS, 0.9, 'out');
      quay(k, [[d2, 960, 430, 1.65], [e, 960, 440, 1.8]], () => {
        vanCau(k, { time: 'dem', uot: 0.3 });
        chanUot(k, 960, 478, 0.82, { buoc });
        shade2(k, 0.6, [{ x: 960, y: 1200, r: 900, warm: 0.5, flicker: 1 }, { x: 960, y: 420, r: 340 }], { vig: 0.5 });
        bongLinh(k, 780, 915, 455, p, { sg: -1 });
        bongLinh(k, 1180, 1030, 470, p * 0.94, { sg: 1 });
      });
      cold(k);
      return;
    }
    if (k.t < e2) { // ông Út (sau lưng, bóng) bị dẫn đi giữa hai bóng lính, ngoái đầu lại một cái
      const u = tien(k, e, e2 - e + 0.4, 'linear'), f = lerp(1, 0.66, u), vy = 560;
      const yy = vy + (900 - vy) * f, sp = 150 * f, hh = 300 * f, dist = u * 60;
      const turn = tien(k, lerp(e, e2, 0.42), 0.6) * (1 - tien(k, e2 - 0.5, 0.5)) * 0.9;
      quay(k, [[e, 960, 600, 1.15], [e2, 960, 590, 1.2]], () => {
        duongDem(k);
        shade2(k, 0.62, [{ x: 960, y: 560, r: 760 }], { vig: 0.6 });
        sil(k, () => { linhLung(k, 960 - sp, yy, hh * 1.08, { action: 'walk', dist, phase: 0.4 }); linhLung(k, 960 + sp, yy + 2, hh * 1.08, { action: 'walk', dist: dist + 4 }); }, { d: 0.92 });
        sil(k, () => lung(k, 960, yy - 4, hh, UT, { action: 'walk', dist: dist + 9, turn: -turn }), { d: 0.8 });
      });
      cold(k);
      return;
    }
    // mặt ông 20 tuổi đờ đẫn nhìn theo
    quay(k, [[e2, 720, 655, 2.5], [k.d, 716, 652, 2.7]], () => {
      ongCauAo(k, { flip: true, face: 'blank', tears: 0.6 });
      dem53(k, [{ x: 700, y: 640, r: 320 }]);
    });
    cold(k);
  },
};

// ================= s28: ông Út không về; ông nói dối cả làng; ông thú nhận với tôi =================
export const s28 = {
  vx: 960,
  sfx: [['wind', ['a', 0.3], 0.28]],
  draw(k) {
    const a = k.cue('a'), b = k.cue('b'), c = k.cue('c'), q = k.cue('q'), e = k.cue('end');
    const a2 = lerp(a, b, 0.42), b2 = lerp(b, c, 0.5);
    if (k.t < a2) { // rạng sáng năm 1953: cầu ao trống, sương
      quay(k, [[0, 820, 590, 1.2], [a2, 760, 640, 1.34]], () => {
        aoNha(k, { time: 'sang', nam: 1953, beo: 0.5, suong: 1 });
        shade2(k, 0.2, [{ x: 960, y: 300, r: 1500 }, { x: 700, y: 860, r: 400 }], { vig: 0.45 });
      });
      cold(k);
      return;
    }
    if (k.t < b) { // ba tấm ván trống trơn trong sương
      quay(k, [[a2, 960, 560, 1.12], [b, 960, 530, 1.24]], () => {
        vanCau(k, { time: 'sang' });
        k.ctx.fillStyle = 'rgba(210,214,220,0.12)'; for (let i = 0; i < 4; i++) { k.ctx.beginPath(); k.ctx.ellipse(((i * 640 + T(k) * 20) % 2400) - 240, 420 + i * 120, 520, 60, 0, 0, TAU); k.ctx.fill(); }
        shade2(k, 0.32, [{ x: 960, y: 400, r: 1300 }], { vig: 0.5 });
      });
      cold(k);
      return;
    }
    if (k.t < b2) { // ông bảo cả làng: em bị bắt ở bến đò
      quay(k, [[b, 520, 600, 1.36], [b2, 530, 596, 1.46]], () => {
        benDo(k, { time: 'sang' });
        ch(k, 360, 697, 300, { ...LANG1, view: 'side', face: 'sad', arms: 'hold', vw: 0, phase: 0.6 });
        ch(k, 490, 742, 290, { ...LANG2, view: 'side', face: 'calm', arms: 'chest', vw: 0, phase: 1.9 });
        ch(k, 680, 830, 320, { ...ONG_20, view: 'side', flip: true, face: 'sad', arms: 'hold', talk: noi(k, b + 0.3, b2 - 0.2, 0.5), vw: 0 });
        shade2(k, 0.24, [{ x: 960, y: 300, r: 1500 }], { vig: 0.45 });
      });
      cold(k);
      return;
    }
    if (k.t < c) { // tấm bằng Tổ quốc ghi công của ông Út trên bàn thờ (hiện tại)
      quay(k, [[b2, 960, 330, 2.0], [c, 960, 320, 2.2]], () => {
        gianGiua(k, { time: 'dem', huong: 1 });
        shade2(k, 0.4, [GIAN_DEN(), { x: GIAN.bang.x, y: GIAN.bang.y, r: 460, warm: 0.4 }], { vig: 0.55 });
      });
      return;
    }
    // hiện tại, buồng ông buổi sáng: "Ông không dám nói. Chính ông huýt gọi nó về."
    const talk = noi(k, q, e - 0.2, 0.5);
    quay(k, [[c, 530, 650, 1.5], [q, 540, 640, 1.6], [k.d, 470, 610, 2.1]], () => {
      keChuyen(k, { ongFace: 'sad', talk, tears: tien(k, q, 1.5) * 0.6, toiFace: 'fear' });
      sangBuong(k);
    });
    quote(k, 'Ông không dám nói. Chính ông huýt gọi nó về.', 'q', { color: AMBER, size: 58 });
  },
};

// ================= s29: ngọn đèn đã sáng; ông tin cụ thắp muộn; 45 năm thắp đèn =================
export const s29 = {
  vx: 960,
  sfx: [['heartbeat', ['a', 3.2], 0.3], ['click', ['c', 1.2], 0.3], ['wind', ['c', 4.4], 0.25]],
  draw(k) {
    const a = k.cue('a'), b = k.cue('b'), c = k.cue('c'), e = k.cue('end');
    const a2 = lerp(a, b, 0.56), c2 = lerp(c, e, 0.34), cq = lerp(c, e, 0.79);
    if (k.t < a2) { // lính dẫn ông Út đi dọc hè; ông (sau lưng, ở cầu ao) quay lại nhìn nhà
      const u = tien(k, 0, a2, 'linear');
      quay(k, [[0, 1040, 490, 1.3], [a2, 1110, 470, 1.55]], () => {
        aoTre(k, { time: 'dem', nam: 1953, den: 1 });
        sil(k, () => {
          for (const [dx, who] of [[-80, 0], [0, 1], [80, 0]]) {
            const x = 1190 - 270 * u + dx;
            if (who) ch(k, x, 610, 90, { ...UT, view: 'side', flip: true, action: 'walk', face: 'blank', vw: 0 });
            else linh(k, x, 610, 100, { flip: true, action: 'walk' });
          }
        }, { d: 0.86 });
        lung(k, 890, 620, 104, ONG_20);
        kheTre(k, [[1340, 34, 0.04]], false);
        shade2(k, 0.7, [TRE_DEN(), { x: 880, y: 560, r: 320 }], { vig: 0.55 });
      });
      cold(k);
      return;
    }
    if (k.t < b) { // cận cửa sổ nhà tranh: ngọn đèn đã sáng sau song
      quay(k, [[a2, 960, 430, 1.2], [b, 960, 440, 1.4]], () => {
        const f = cuaSoTranh(k, { lit: 1, bac: 0.8 });
        shade2(k, 0.66, [{ x: f[0], y: f[1], r: 700, warm: 1, flicker: 1 }], { vig: 0.55 });
      });
      cold(k);
      return;
    }
    if (k.t < c) { // ông tin cụ thắp đèn muộn: cận mặt, ánh đèn hắt lên mặt, khóc
      quay(k, [[b, 760, 655, 2.3], [c, 760, 650, 2.6]], () => {
        ongCauAo(k, { front: true, face: 'cry', tears: 1 });
        shade2(k, 0.7, [{ x: 760, y: 630, r: 360, warm: 0.9, flicker: 1 }], { vig: 0.6 });
      });
      cold(k);
      return;
    }
    if (k.t < c2) { // hiện tại: bàn tay già của ông vặn bấc ngọn đèn trên bậu cửa sổ buồng
      const turn = tien(k, k.cue('c', 0.9), 1.2), vao = tien(k, c, 0.8, 'out');
      quay(k, [[c, 990, 470, 1.65], [c2, 985, 465, 1.8]], () => {
        buongOng(k, { time: 'dem' });
        const f = denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.3 + 0.6 * turn });
        const off = (1 - vao) * 420;
        tayCan(k, 1430 + off * 0.6, 1060 + off, 1055 + off * 0.6, 580 + off, { w: 56, skin: ONG.skin, sleeve: ONG.top, cuff: 60, old: true, pose: 'grip', taper: 1.5 });
        shade2(k, 0.72, [{ x: f.lua[0], y: f.lua[1], r: 420 + 200 * turn, warm: 1, flicker: 1 }], { vig: 0.55 });
      });
      return;
    }
    // mùa qua mùa: cửa sổ buồng sáng đèn mỗi tối, trông ra bụi tre (sẩm sương → mưa phùn → đêm sương)
    const span = (k.d - c2) / 3, f1 = tien(k, c2 + span - 0.5, 1.0), f2 = tien(k, c2 + 2 * span - 0.5, 1.0);
    const dem = (v) => () => {
      quay(k, [[c2, 1180, 470, 1.25], [k.d, 1180, 480, 1.45]], () => {
        aoTre(k, { time: v.time, nam: 1998, den: 1, suong: v.suong ?? 0 });
        shade2(k, v.a, [TRE_DEN(), { x: 1180, y: 760, r: 300 }], { vig: 0.55 });
      });
      if (v.mua) muaPhun(k, 0.8);
    };
    dem({ time: 'sam', a: 0.5, suong: 0.8 })();
    lop(k, f1, dem({ time: 'dem', a: 0.7, mua: 1 }));
    lop(k, f2, dem({ time: 'dem', a: 0.74, suong: 1 }));
    quote(k, 'Để không bao giờ muộn nữa.', cq, { color: AMBER, size: 62 });
  },
};

// ================= s30: lệnh cấm huýt sáo; ông nắm tay tôi; đêm tôi không ngủ =================
export const s30 = {
  vx: 960,
  sfx: [['heartbeat', ['q', 0.2], 0.3], ['owl', ['c', 1.2], 0.3]],
  draw(k) {
    const a = k.cue('a'), b = k.cue('b'), q = k.cue('q'), c = k.cue('c'), e = k.cue('end');
    const a2 = lerp(a, b, 0.33), b2 = lerp(q, c, 0.3), c2 = lerp(c, e, 0.36);
    if (k.t < a2) { // hiện tại: ông kể tiếp
      quay(k, [[0, 530, 650, 1.45], [a2, 520, 645, 1.55]], () => {
        keChuyen(k, { ongFace: 'sad', talk: noi(k, 0.6, a2 - 0.2, 0.35), toiFace: 'sad' });
        sangBuong(k);
      });
      return;
    }
    if (k.t < b) { // hai hình chồng mờ: bố 12 tuổi huýt ở cầu ao (1974) — ông 20 tuổi đứng đúng chỗ ấy (1953)
      const mo = tien(k, a2 + 0.8, 2.2);
      quay(k, [[a2, 800, 690, 1.45], [b, 790, 680, 1.62]], () => {
        aoNha(k, { time: 'sam', nam: 1974, beo: 0.5 });
        chanNgoi(k, 820, 878, 250, BO_12, { floor: 960 });
        ch(k, 820, 878, 250, { ...BO_12, view: 'side', action: 'sit', face: 'calm', arms: 'hold', shadow: false, vw: 0 });
        chum(k, BO_12, 820, 878, 250, { view: 'side', action: 'sit' });
        shade2(k, 0.5, [{ x: 1000, y: 300, r: 1200 }, { x: 820, y: 760, r: 420 }], { vig: 0.5 });
        lop(k, 0.72 * mo, () => {
          aoNha(k, { time: 'dem', nam: 1953, beo: 0.5 });
          ch(k, 800, 882, 330, { ...ONG_20, view: 'side', face: 'sad', tears: 0.4, vw: 0 });
          chum(k, ONG_20, 800, 882, 330, { view: 'side' });
          dem53(k, [{ x: 800, y: 700, r: 400 }]);
          cold(k);
        });
      });
      return;
    }
    if (k.t < b2) { // cận: bàn tay già lạnh ngắt của ông nắm lấy tay tôi
      const u = tien(k, b + 0.2, 1.0, 'out');
      quay(k, [[b, 880, 640, 1.45], [b2, 870, 650, 1.6]], () => {
        haiBanTay(k, u);
        shade2(k, 0.3, [{ x: 900, y: 300, r: 1100 }], { vig: 0.5 });
      });
      quote(k, 'Mày huýt, nó trả lời mày. Bốn mươi lăm năm rồi, nó vẫn nghe tiếng gọi là về.', 'q', { color: COLD, size: 54 });
      return;
    }
    if (k.t < c) { // mặt ông nói rất khẽ
      quay(k, [[b2, 470, 600, 2.3], [c, 468, 598, 2.5]], () => {
        keChuyen(k, { ongFace: 'sad', talk: noi(k, b2, c - 0.3, 0.45), tears: 0.4, look: 0.3 });
        sangBuong(k, [{ x: 470, y: 590, r: 300 }]);
      });
      quote(k, 'Mày huýt, nó trả lời mày. Bốn mươi lăm năm rồi, nó vẫn nghe tiếng gọi là về.', 'q', { color: COLD, size: 54 });
      return;
    }
    if (k.t < c2) { // đêm ấy tôi nằm mãi không ngủ: mặt trên gối, mắt mở
      quay(k, [[c, 960, 560, 1.75], [c2, 955, 560, 1.95]], () => {
        toiNam(k);
        shade2(k, 0.68, [{ x: 640, y: 300, r: 900, warm: 0.6, flicker: 1 }], { vig: 0.6 });
      });
      return;
    }
    // ngọn đèn của ông trên bậu cửa sổ, ngoài kia bụi tre đen: câu hỏi chưa ai trả lời
    quay(k, [[c2, 960, 480, 1.3], [k.d, 960, 430, 1.6]], () => {
      buongOng(k, { time: 'dem' });
      const f = denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.6 });
      shade2(k, 0.74, [{ x: f.lua[0], y: f.lua[1], r: 520, warm: 1, flicker: 1 }], { vig: 0.6 });
    });
  },
};
