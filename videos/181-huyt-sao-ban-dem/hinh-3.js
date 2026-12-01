// Hình chương 4 "Ông lái đò" (s19–s24) — Huýt Sáo Ban Đêm.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay() (như tập 165/172/178): phụ đề cứng nằm ở y ≈ 975–1035 của dải hình,
// nên người / đồ vật chính luôn được soi lên trên phần đó. Nền chung.js vẽ qua cached() chỉ phủ đúng thế giới 1920×1080,
// nên soi() ở đây kẹp khung nhìn trong 0..1080 (không hạ máy quay quá đáy thế giới).
import { shade, quote, tag, chapter, dust } from '/channel/nhan-gian.js';
import {
  AMBER, COLD, ONG, ONG_CUU, TOI_10, BA,
  ch, tayCan, benDo, doNgang, gianGiua, GIAN, bangTQ, buongOng, BUONG, BUONG_DEN, denHK, namQuay2, dong, gon, dk,
} from './chung.js';

// ---------- máy quay (chép từ tập 172/178, kẹp trong thế giới 1920×1080) ----------
const TAU = Math.PI * 2, LINE = '#2c1f17';
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
const T = (k) => k.gt ?? 0;
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
// Tiến độ theo thời gian thật (giây trong cảnh) — chạy cả khi chụp ảnh tĩnh.
const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - t0) / Math.max(0.01, dur)));
// Nhép miệng trong khoảng [t0, t1].
const noi = (k, t0, t1, a = 0.55) => (k.t > t0 && k.t < t1 ? a : 0);
const cu = (k, c) => (Array.isArray(c) ? k.cue(c[0], c[1]) : k.cue(c));
// Máy quay riêng trong cảnh: điểm thế giới (x, y) hiện ở giữa dải hình, phóng s (≥ 1).
function soi(k, x, y, s, fn) {
  const m = 540 / s, n = 450 / s;
  y = Math.max(m, Math.min(1080 - m, y)); x = Math.max(n, Math.min(1920 - n, x));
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

// ---------- tay búp bê với tới điểm thế giới (nhìn nghiêng) — chép từ tập 172/178 ----------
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
// Như tayToi nhưng kéo điểm đích về trong tầm tay → [arms, tayGần, tayXa].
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
const chieu = (k, more = []) => shade(k, 0.22, [{ x: 1300, y: 160, r: 1800 }, ...more], { vig: 0.45 });   // bến đò chiều đông âm u
const ngayTrong = (k, more = []) => shade(k, 0.3, [{ x: 960, y: 260, r: 1300 }, ...more], { vig: 0.5 });  // gian giữa ban ngày
const sangBuong = (k, more = []) => shade(k, 0.3, [{ x: 960, y: 420, r: 1100 }, ...more], { vig: 0.5 });  // buồng ông buổi sáng

// ---------- đạo cụ & dáng của chương ----------
const CUU_H = 330, KID_H = 228;
// Cây sào tre (như sao() của chung.js) nhưng tự chọn đoạn trên tay (up) và dưới tay (down) theo hướng ang.
function saoP(k, x, y, ang, up, down) {
  const { ctx } = k, dx = Math.cos(ang), dy = Math.sin(ang), ax = x - dx * up, ay = y - dy * up, bx = x + dx * down, by = y + dy * down;
  ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); ctx.strokeStyle = '#b8a066'; ctx.lineWidth = 8; ctx.stroke();
  ctx.strokeStyle = '#8a7444'; ctx.lineWidth = 2; const n = Math.max(2, Math.round((up + down) / 95));
  for (let i = 1; i < n; i++) { const u = i / n, px = ax + (bx - ax) * u, py = ay + (by - ay) * u; ctx.beginPath(); ctx.moveTo(px - dy * 6, py + dx * 6); ctx.lineTo(px + dy * 6, py - dx * 6); ctx.stroke(); }
}
// Sào chống đò: phần trên mặt nước rõ, phần dưới nước mờ, gợn nước nơi sào cắm. wy = mặt nước.
function saoNuoc(k, x, y, ang, up, down, wy) {
  const { ctx } = k;
  ctx.save(); ctx.beginPath(); ctx.rect(-600, -600, 3200, wy + 600); ctx.clip(); saoP(k, x, y, ang, up, down); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-600, wy, 3200, 2000); ctx.clip(); ctx.globalAlpha *= 0.28; saoP(k, x, y, ang, up, down); ctx.restore();
  const t = (wy - y) / Math.sin(ang); gon(k, x + Math.cos(ang) * t, wy + 3, { r: 44, n: 2, a: 0.35, lw: 2 });
}
// Nắm tay búp bê vẽ đè lên cán sào (cho thấy tay nắm sào).
const nam = (k, p, skin, r = 14) => P(k.ctx, skin, 2.6, () => k.ctx.ellipse(p[0], p[1], r, r * 0.92, 0, 0, TAU));
// ÔNG CỬU đứng lái, hai tay nắm sào (nhìn nghiêng; mặc định quay phải, sào cắm xuống nước sau lưng). (x, y) = chân.
// o.dung 0..1 ngừng sào (tay thôi đẩy, sào cắm yên) · o.wy mặt nước (cho sào) · o.face/look/tilt/talk/lean.
// Vẽ người trước rồi sào đè lên (sào ở phía người xem), rồi hai nắm tay đè lên sào.
function cuuChong(k, x, y, o = {}) {
  const dir = o.flip ? -1 : 1, run = 1 - (o.dung ?? 0), st = Math.sin(T(k) * 1.25) * run;
  const a0 = 1.78 + 0.06 * st, ang = dir > 0 ? a0 : Math.PI - a0;
  const hn0 = [x + dir * (40 + 12 * st), y - 100 + 6 * st];
  const hf0 = [hn0[0] - Math.cos(ang) * 48, hn0[1] - Math.sin(ang) * 48];
  const oo = { view: 'side', flip: o.flip, lean: (o.lean ?? 3) + 5 * st };
  const [arms, hn, hf] = voi(ONG_CUU, x, y, CUU_H, oo, hn0, hf0);
  const info = ch(k, x, y, CUU_H, { ...ONG_CUU, ...oo, arms, face: o.face ?? 'calm', look: o.look ?? 0, tilt: o.tilt ?? 0, talk: o.talk ?? 0 });
  saoNuoc(k, hn[0], hn[1], ang, 58, o.down ?? 430, o.wy ?? y + 46);
  nam(k, hf, dk(ONG_CUU.skin, 0.1)); nam(k, hn, ONG_CUU.skin);
  return info;
}
// Tôi (10 tuổi) ngồi trên ván đò, mặc định quay trái (về phía đuôi đò, chỗ ông Cửu). (x, y) = mặt ván ngồi.
const kidDo = (k, x, y, o = {}) => ch(k, x, y, KID_H, { ...TOI_10, view: 'side', action: 'sit', flip: o.flip ?? true, face: o.face ?? 'calm', talk: o.talk ?? 0, look: o.look ?? 0, tilt: o.tilt ?? 0, arms: o.arms ?? { r: [[4, 12], [9, 21]], l: [[4, 12], [9, 21]] } });
// Đò + người: (bx, by) tâm đò trên mặt nước; fn(bob) vẽ người giữa hai lớp đò (người nhún cùng nhịp đò).
function doCo(k, bx, by, fn, o = {}) {
  const r = o.rock ?? 1, bob = Math.sin(T(k) * 1.3 + 1) * 3 * r;
  doNgang(k, bx, by, 1, { part: 'back', rock: r });
  fn(bob);
  doNgang(k, bx, by, 1, { part: 'front', rock: r });
}
// Phản chiếu dưới mặt nước (mặt nước y = wy): vẽ fn lật ngược sang canvas phụ, dán lại mờ, gợn lăn tăn theo từng dải ngang.
let OFF = null;
function phanChieu(k, wy, a, fn) {
  const { ctx } = k, cv = ctx.canvas;
  if (!OFF || OFF.width !== cv.width || OFF.height !== cv.height) { OFF = document.createElement('canvas'); OFF.width = cv.width; OFF.height = cv.height; }
  const o = OFF.getContext('2d'), m = ctx.getTransform();
  o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, OFF.width, OFF.height);
  o.setTransform(m); o.translate(0, 2 * wy); o.scale(1, -1);
  const old = k.ctx; k.ctx = o;
  try { fn(); } finally { k.ctx = old; }
  const y0 = Math.max(0, Math.floor(m.d * wy + m.f)), t = T(k), W = cv.width;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha *= a;
  for (let y = y0; y < cv.height; y += 6) { const dx = Math.sin(y * 0.045 + t * 2.2) * (2 + (y - y0) * 0.012); ctx.drawImage(OFF, 0, y, W, 6, dx, y, W, 6); }
  ctx.restore();
}
// Gợn sáng ngang trên mặt nước (vẽ đè lên phản chiếu).
function gonNgang(k, x0, x1, y0, y1, n = 6, a = 0.22) {
  const { ctx } = k, t = T(k); ctx.save(); ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const y = y0 + ((i + 0.5) * (y1 - y0)) / n, sx = x0 + ((i * 137) % 97) / 97 * (x1 - x0) * 0.5, L = 60 + ((i * 53) % 41) * 3; ctx.strokeStyle = `rgba(225,212,180,${a})`; ctx.beginPath(); ctx.moveTo(sx + Math.sin(t * 0.8 + i) * 14, y); ctx.quadraticCurveTo(sx + L / 2, y + 3, sx + L + Math.sin(t * 0.8 + i) * 14, y); ctx.stroke(); }
  ctx.restore();
}
// GHẾ CON gỗ thấp, (x, y) = chân; cao 22·s.
function gheCon(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const lx of [-26, 20]) P(ctx, '#5a3a22', 2, () => ctx.rect(lx, -16, 6, 16)); P(ctx, '#8a6038', 2.5, () => ctx.rect(-32, -22, 64, 7)); ctx.restore(); }
// KHĂN LAU (giẻ vải bạc màu) nắm trong tay, tâm (x, y).
function khan(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#c8c0a8', 2.2, () => { ctx.moveTo(-16, -10); ctx.quadraticCurveTo(0, -18, 14, -8); ctx.lineTo(18, 12); ctx.quadraticCurveTo(2, 20, -14, 14); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(90,80,60,0.45)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(8, 10); ctx.moveTo(-4, -10); ctx.lineTo(12, 2); ctx.stroke();
  ctx.restore();
}
// TẤM BÌA các-tông sau khung (rơi bung ra ở s23): tâm (x, y), cỡ s như bangTQ, nghiêng rot.
function biaSau(k, x, y, s, rot) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  P(ctx, '#9a7a52', 2.5, () => ctx.rect(-138, -98, 276, 196));
  ctx.fillStyle = 'rgba(70,50,30,0.18)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(-90 + i * 60, -40 + (i % 2) * 70, 26, 12, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// QUẠT NAN tre: cán tre xuyên giữa mặt quạt đan. (x, y) = chỗ nắm cán; ang = hướng cán đi lên mặt quạt (−π/2 = thẳng lên); mặt quạt dài ~200·s.
function quatNan(k, x, y, s = 1, ang = -Math.PI / 2) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  const mat = () => { ctx.moveTo(52, 0); ctx.bezierCurveTo(56, -70, 116, -98, 172, -88); ctx.bezierCurveTo(230, -74, 254, -32, 252, 0); ctx.bezierCurveTo(254, 32, 230, 74, 172, 88); ctx.bezierCurveTo(116, 98, 56, 70, 52, 0); ctx.closePath(); };
  P(ctx, '#d4bc84', 0, mat);
  ctx.save(); ctx.beginPath(); mat(); ctx.clip();
  ctx.strokeStyle = 'rgba(120,88,40,0.42)'; ctx.lineWidth = 2;
  for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(30 + i * 17, -110); ctx.lineTo(250 + i * 17, 110); ctx.stroke(); ctx.beginPath(); ctx.moveTo(30 + i * 17, 110); ctx.lineTo(250 + i * 17, -110); ctx.stroke(); } // nan đan chéo
  ctx.fillStyle = 'rgba(255,240,200,0.14)'; ctx.fillRect(60, -100, 200, 64);
  ctx.restore();
  ctx.strokeStyle = '#7a5a2a'; ctx.lineWidth = 8; ctx.beginPath(); mat(); ctx.stroke();                 // nẹp viền tre
  ctx.strokeStyle = LINE; ctx.lineWidth = 2.5; ctx.beginPath(); mat(); ctx.stroke();
  P(ctx, '#a8884a', 2.5, () => ctx.roundRect(-50, -8, 264, 16, 8));                                     // cán tre xuyên giữa
  ctx.strokeStyle = '#7a5a2a'; ctx.lineWidth = 2; for (const xx of [6, 118]) { ctx.beginPath(); ctx.moveTo(xx, -8); ctx.lineTo(xx, 8); ctx.stroke(); } // đốt tre
  ctx.restore();
}
// Chăn gấp đắp ngang lòng ông ngồi (che phần chân búp bê), (x, y) = mép dưới giữa.
function chanDap(k, x, y, w = 200, h = 64) {
  const { ctx } = k;
  P(ctx, '#7a5a5a', 2.6, () => { ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x - w / 2 - 8, y - h * 0.7, x - w * 0.3, y - h); ctx.quadraticCurveTo(x, y - h * 1.15, x + w * 0.35, y - h * 0.9); ctx.quadraticCurveTo(x + w / 2 + 10, y - h * 0.6, x + w / 2, y); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(30,14,10,0.4)'; ctx.lineWidth = 2; for (const u of [-0.2, 0.15]) { ctx.beginPath(); ctx.moveTo(x + u * w, y - h * 0.95); ctx.quadraticCurveTo(x + u * w + 14, y - h * 0.5, x + u * w + 4, y - 4); ctx.stroke(); }
}

// ===================================================================================
// s19 — CHƯƠNG 4: {a} ông Cửu chở đò ngang sông Luộc, gầy đen, nón lá · {b} huýt câu đầu rồi NGỪNG SÀO, nhìn ra sông như đợi
//       · {c} tôi ngồi đò sang sông rồi về, đợi đò vắng khách
// ===================================================================================
const DO = { x: 1180, y: 800 };
export const s19 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['drip', ['a', 4.6], 0.25], ['wind', ['b', 3.4], 0.25], ['drip', ['c', 1.2], 0.25]],
  draw(k) {
    if (k.t < 3.2) chapter(k, 4, 'Ông lái đò');
    const a2 = k.cue('a', 3.3), b2 = k.cue('b', 3.0), wy = DO.y + 24;
    if (k.t < a2) { // toàn cảnh: đò ngang không khách trôi giữa sông, ông Cửu chống sào ở đuôi đò
      const bx = lerp(1030, 1110, tien(k, 0, a2, 'linear'));
      quay(k, [[0, bx - 40, 540, 1.04], [a2, bx - 30, 540, 1.08]], () => {
        benDo(k, { time: 'chieu' });
        doCo(k, bx, DO.y, (bob) => cuuChong(k, bx - 215, DO.y - 22 + bob, { wy }));
        chieu(k);
      });
      tag(k, 'BẾN ĐÒ SÔNG LUỘC', 3.3);
      return;
    }
    if (k.t < k.cue('b')) { // trung cảnh: gầy đen, nón lá, áo bộ đội cũ bạc màu, chân đất
      const bx = lerp(1110, 1160, tien(k, a2, k.cue('b') - a2, 'linear'));
      quay(k, [[a2, bx - 175, 600, 1.75], ['b', bx - 180, 610, 1.9]], () => {
        benDo(k, { time: 'chieu' });
        doCo(k, bx, DO.y, (bob) => cuuChong(k, bx - 215, DO.y - 22 + bob, { wy, face: 'calm' }));
        chieu(k, [{ x: bx - 200, y: 520, r: 420 }]);
      });
      tag(k, 'BẾN ĐÒ SÔNG LUỘC', 3.3);
      return;
    }
    if (k.t < b2) { // chống đò, huýt câu đầu (ngẩng nhẹ) rồi ngừng sào
      const dung = tien(k, k.cue('b', 2.2), 0.7);
      quay(k, [['b', 985, 600, 1.5], [b2, 990, 590, 1.62]], () => {
        benDo(k, { time: 'chieu' });
        doCo(k, 1180, DO.y, (bob) => cuuChong(k, 965, DO.y - 22 + bob, { wy, dung, tilt: -4, face: 'calm' }));
        chieu(k, [{ x: 980, y: 520, r: 420 }]);
      });
      return;
    }
    if (k.t < k.cue('c')) { // sào cắm yên; ông đứng nhìn ra khúc sông trống trước mũi đò, như đợi ai
      quay(k, [[b2, 1030, 560, 1.12], ['c', 1010, 560, 1.2]], () => {
        benDo(k, { time: 'chieu' });
        doCo(k, 1000, DO.y, (bob) => cuuChong(k, 785, DO.y - 22 + bob, { wy, dung: 1, tilt: -3, look: 0.5, face: 'blank' }), { rock: 0.5 });
        chieu(k, [{ x: 1400, y: 500, r: 700 }]);
      });
      return;
    }
    // tôi ngồi giữa đò sang sông rồi về; đò vắng, chỉ còn hai ông cháu
    const bx = lerp(1000, 1200, tien(k, k.cue('c'), k.d - k.cue('c'), 'linear'));
    quay(k, [['c', bx - 100, 590, 1.3], [k.d, bx - 100, 590, 1.36]], () => {
      benDo(k, { time: 'chieu' });
      doCo(k, bx, DO.y, (bob) => { cuuChong(k, bx - 215, DO.y - 22 + bob, { wy, face: 'calm' }); kidDo(k, bx, DO.y - 30 + bob, { face: 'calm', look: -0.3 }); });
      chieu(k, [{ x: bx - 100, y: 560, r: 520 }]);
    });
  },
};

// ===================================================================================
// s20 — hỏi đáp trên đò: {a} tôi hỏi câu sau · {b} ông dừng sào · {q} "Cái đuôi ấy chỉ thằng Lành huýt được…"
//       · {c} tôi hỏi tối hôm giỗ; ông nhìn tôi rất lâu · {q2} "Tối ấy tao ngồi đò đến khuya. Cả bến biết."
// ===================================================================================
const CX = DO.x - 215, KX = DO.x;   // chỗ ông Cửu đứng (đuôi đò) · chỗ tôi ngồi (ván giữa) — cách nhau 215
export const s20 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['drip', ['b', 0.3], 0.3], ['wind', 'c', 0.25]],
  draw(k) {
    const wy = DO.y + 24, c2 = k.cue('c', 3.4);
    // o2 = null: cận mặt ông, bỏ tôi ra ngoài khung (khỏi bị cắt nửa mặt ở mép)
    const hai = (o1, o2) => doCo(k, DO.x, DO.y, (bob) => { cuuChong(k, CX, DO.y - 22 + bob, { wy, ...o1 }); if (o2) kidDo(k, KX, DO.y - 30 + bob, o2); }, { rock: 0.6 });
    if (k.t < k.cue('q')) { // tôi hỏi; ông nghe rồi dừng sào
      const dung = tien(k, k.cue('b', 0.1), 0.7);
      quay(k, [[0, 1075, 570, 1.3], ['b', 1072, 575, 1.38], ['q', 1060, 580, 1.46]], () => {
        benDo(k, { time: 'chieu' });
        hai({ dung, face: 'calm', look: 0.4 * dung, tilt: 3 * dung }, { face: 'calm', talk: noi(k, k.cue('a', 0.1), k.cue('b', -0.3)) });
        chieu(k, [{ x: 1075, y: 560, r: 520 }]);
      });
      return;
    }
    if (k.t < k.cue('c')) { // cận mặt ông Cửu
      quay(k, [['q', CX + 30, 575, 2.25], ['c', CX + 34, 570, 2.4]], () => {
        benDo(k, { time: 'chieu' });
        hai({ dung: 1, face: 'sad', look: 0.3, tilt: 4, talk: noi(k, k.cue('q', 0.05), k.cue('c', -0.35)) }, null);
        chieu(k, [{ x: CX + 20, y: 540, r: 360 }]);
      });
      quote(k, 'Cái đuôi ấy chỉ thằng Lành huýt được. Tao tập cả đời không ra.', 'q', { size: 54, until: 'c' });
      return;
    }
    if (k.t < c2) { // tôi hỏi tiếp, nhìn thẳng ông
      quay(k, [['c', 1090, 575, 1.4], [c2, 1100, 575, 1.5]], () => {
        benDo(k, { time: 'chieu' });
        hai({ dung: 1, face: 'calm', look: 0.4 }, { face: 'fear', tilt: -4, talk: noi(k, k.cue('c', 0.1), c2 + 0.2) });
        chieu(k, [{ x: 1090, y: 560, r: 520 }]);
      });
      return;
    }
    if (k.t < k.cue('q2')) { // ông nhìn tôi rất lâu
      quay(k, [[c2, CX + 80, 585, 1.75], ['q2', CX + 70, 580, 1.95]], () => {
        benDo(k, { time: 'chieu' });
        hai({ dung: 1, face: 'blank', look: 0.6 }, { face: 'calm' });
        chieu(k, [{ x: CX + 60, y: 540, r: 420 }]);
      });
      return;
    }
    // cận mặt ông, quay đi nhìn về phía bến: "Tối ấy tao ngồi đò đến khuya. Cả bến biết."
    quay(k, [['q2', CX + 26, 575, 2.3], [k.d, CX + 30, 570, 2.45]], () => {
      benDo(k, { time: 'chieu' });
      hai({ dung: 1, face: 'blank', look: -0.6, tilt: -2, talk: noi(k, k.cue('q2', 0.05), k.cue('end', -0.2)) }, null);
      chieu(k, [{ x: CX + 20, y: 540, r: 360 }]);
    });
    quote(k, 'Tối ấy tao ngồi đò đến khuya. Cả bến biết.', 'q2', { size: 56 });
  },
};

// ===================================================================================
// s21 — {a} tôi kể chuyện tiếng lội nước; ông Cửu ngồi thụp xuống mạn đò · {b} "ông cháu kể ông Út bị bắt ở bến đò này"
//       · {c} ông nhìn xuống nước, bóng in mặt sông · {q} "Không phải bến đò. Thằng Lành bị bắt ở bờ ao nhà mày."
// ===================================================================================
export const s21 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['creak', ['a', 3.6], 0.3], ['drip', ['c', 0.6], 0.3], ['stinger', 'q', 0.35], ['heartbeat', ['q', 1.2], 0.3]],
  draw(k) {
    const a2 = k.cue('a', 3.4), wy = DO.y + 24, CS = DO.x - 232;   // CS: ông ngồi thụp ở mép đuôi đò (cách tôi ~230)
    // ông ngồi thụp ở đuôi đò, hai tay buông trên gối; sào gác dọc mạn đò phía xa (vẽ trước người)
    const ngoi = (bob, o = {}) => {
      saoP(k, DO.x - 300, DO.y - 46 + bob, -0.035, 0, 560);
      ch(k, CS, DO.y - 30 + bob, 320, { ...ONG_CUU, view: 'side', action: 'sit', lean: o.lean ?? 3, face: o.face ?? 'blank', tilt: o.tilt ?? 8, look: o.look ?? 0, talk: o.talk ?? 0, arms: { r: [[6, 12], [12, 20]], l: [[6, 12], [12, 20]] } });
    };
    if (k.t < a2) { // tôi kể; ông đứng nghe, tay ghì sào
      quay(k, [['a', 1090, 575, 1.25], [a2, 1095, 580, 1.32]], () => {
        benDo(k, { time: 'chieu' });
        doCo(k, DO.x, DO.y, (bob) => { cuuChong(k, CX, DO.y - 22 + bob, { wy, dung: 1, face: 'sad', look: 0.4 }); kidDo(k, KX, DO.y - 30 + bob, { face: 'fear', talk: noi(k, k.cue('a', 0.1), a2) }); }, { rock: 0.6 });
        chieu(k, [{ x: 1090, y: 560, r: 520 }]);
      });
      return;
    }
    if (k.t < k.cue('b')) { // ông ngồi thụp xuống ván đuôi đò
      const sit = tien(k, a2, 0.35);
      quay(k, [[a2, 1110, 610, 1.45], ['b', 1112, 612, 1.52]], () => {
        benDo(k, { time: 'chieu' });
        doCo(k, DO.x, DO.y, (bob) => { ngoi(bob + (1 - sit) * -30, { face: 'blank', tilt: 10 }); kidDo(k, KX + 100, DO.y - 30 + bob, { face: 'fear' }); }, { rock: 0.6 });
        chieu(k, [{ x: 1100, y: 600, r: 460 }]);
      });
      return;
    }
    if (k.t < k.cue('c')) { // tôi nói tiếp, nghiêng người về phía ông
      quay(k, [['b', 1150, 612, 1.55], ['c', 1155, 614, 1.62]], () => {
        benDo(k, { time: 'chieu' });
        doCo(k, DO.x, DO.y, (bob) => { ngoi(bob, { face: 'blank', tilt: 12 }); kidDo(k, KX + 100, DO.y - 30 + bob, { face: 'calm', tilt: 4, talk: noi(k, k.cue('b', 0.1), k.cue('c', -0.3)) }); }, { rock: 0.6 });
        chieu(k, [{ x: 1120, y: 600, r: 460 }]);
      });
      return;
    }
    // ông cúi nhìn xuống mặt sông; bóng ông in dưới nước, lăn tăn. Đò đặt cao hơn để thấy cả người lẫn bóng.
    const BY = 630, BW = BY + 24, bx = 1150, cs = bx - 150;
    const ve = (bob, talk) => {
      doNgang(k, bx, BY, 1, { part: 'back', rock: 0.4 });
      saoP(k, bx - 300, BY - 46 + bob, -0.035, 0, 560);
      ch(k, cs, BY - 36 + bob, 320, { ...ONG_CUU, view: 'side', action: 'sit', shadow: false, lean: 26, face: 'sad', tilt: 18, talk, arms: { r: [[8, 10], [16, 14]], l: [[8, 10], [16, 14]] } });
      doNgang(k, bx, BY, 1, { part: 'front', rock: 0.4 });
    };
    const bob = Math.sin(T(k) * 1.3 + 1) * 3 * 0.4, talk = noi(k, k.cue('q', 0.05), k.cue('end', -0.2));
    quay(k, [['c', 1085, 640, 1.35], ['q', 1082, 680, 1.5], [k.d, 1080, 768, 1.72]], () => {
      benDo(k, { time: 'chieu' });
      phanChieu(k, BW, 0.38, () => ve(bob, talk));
      gonNgang(k, 860, 1340, BW + 30, BW + 330, 9, 0.2);
      ve(bob, talk);
      chieu(k, [{ x: 1100, y: 600, r: 520 }, { x: 1100, y: 880, r: 380 }]);
    });
    quote(k, 'Không phải bến đò. Thằng Lành bị bắt ở bờ ao nhà mày.', 'q', { color: COLD, size: 60 });
  },
};

// ===================================================================================
// s22 — {a} "sao ông biết?" — ông Cửu không trả lời, chống đò sang bờ bên kia, bỏ tôi đứng trên bến
//       · {b} tôi đi về trên bờ ruộng, nghĩ mãi một câu (cận mặt)
// ===================================================================================
export const s22 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['drip', ['a', 3.0], 0.25], ['wind', 'b', 0.3]],
  draw(k) {
    const a2 = k.cue('a', 2.4), b2 = k.cue('b', 5.4), KB0 = [560, 778];   // chỗ tôi đứng trên dốc bến
    if (k.t < k.cue('b')) {
      const u = tien(k, a2 + 0.3, Math.max(2, k.cue('b') - a2 + 1.2), 'inOut');
      const bx = lerp(980, 1250, u), by = lerp(830, 610, u), sc = lerp(1, 0.4, u);
      const keys = k.t < a2 ? [['a', 700, 600, 1.3], [a2, 705, 600, 1.34]] : [[a2, 765, 590, 1.2], ['b', 850, 565, 1.12]];
      quay(k, keys, () => {
        benDo(k, { time: 'chieu' });
        k.group({ x: bx, y: by, s: sc }, () => doCo(k, 0, 0, (bob) => cuuChong(k, -215, -22 + bob, { wy: 24, dung: k.t < a2 ? 1 : 0, face: 'blank', look: 0.4 })));
        ch(k, KB0[0], KB0[1], 250, { ...TOI_10, view: 'side', face: k.t < a2 ? 'fear' : 'sad', tilt: k.t < a2 ? -5 : 4, look: 0.4, talk: noi(k, k.cue('a', 0.1), a2 - 0.3), arms: 'down' });
        chieu(k, [{ x: 800, y: 560, r: 600 }]);
      });
      return;
    }
    if (k.t < b2) { // về trên bờ ruộng chiều đông, một mình
      const x = lerp(1240, 840, tien(k, k.cue('b'), b2 - k.cue('b'), 'linear'));
      soi(k, x - 30, 640, 1.25, () => {
        dong(k, { time: 'chieu' });
        ch(k, x, 864, 250, { ...TOI_10, view: 'side', flip: true, action: 'walk', face: 'sad', tilt: 6 });
        chieu(k, [{ x, y: 700, r: 520 }]);
      });
      return;
    }
    // cận mặt tôi: nếu bị bắt ở bờ ao nhà tôi, sao ông tôi lại bảo cả làng là ở bến đò?
    quay(k, [[b2, 852, 700, 2.3], [k.d, 852, 704, 2.55]], () => {
      dong(k, { time: 'chieu' });
      ch(k, 840, 864, 250, { ...TOI_10, view: 'side', flip: true, face: 'calm', tilt: 5, look: -0.6, arms: 'down' });
      chieu(k, [{ x: 840, y: 700, r: 360 }]);
    });
  },
};

// ===================================================================================
// s23 — 27 Tết: {a} bà lau bàn thờ; tôi nhấc tấm bằng xuống, tấm bìa sau khung bung ra · {b} cận mặt sau: dòng bút chì hiện dần
//       · {q} "Anh gọi em về." · {c} bà mắt kém nheo nhìn, bảo cài lại cho khéo kẻo ông biết
// ===================================================================================
export const s23 = {
  vx: 960,
  sfx: [['click', ['b', -1.5], 0.35], ['knock', ['b', -1.1], 0.25], ['heartbeat', ['q', 0.1], 0.35]],
  draw(k) {
    const a2 = k.cue('a', 3.2), tp = k.cue('b', -1.5);
    if (k.t < a2) { // gian giữa ban ngày: bà lau mặt trước bàn thờ, tôi đứng ngước nhìn tấm bằng
      const j = Math.sin(T(k) * 4.2), o = { view: 'side', flip: true, lean: 6 };
      const tgt = [1204 + 10 * j, 792 + 8 * Math.cos(T(k) * 4.2)];
      const [arms, nh] = voi(BA, 1300, GIAN.floor, 310, o, tgt, [1214, 810]);
      soi(k, 1090, 560, 1.04, () => {
        gianGiua(k, { time: 'ngay', bang: 1 });
        ch(k, 880, GIAN.floor, 250, { ...TOI_10, view: 'side', face: 'calm', tilt: -10, arms: 'down' });
        ch(k, 1300, GIAN.floor, 310, { ...BA, ...o, face: 'calm', arms });
        khan(k, nh[0] - 6, nh[1], 1.3);
        ngayTrong(k, [{ x: 960, y: 360, r: 520 }]);
      });
      tag(k, 'HAI MƯƠI BẢY TẾT', 'a');
      return;
    }
    if (k.t < k.cue('b')) { // cận hai tay nhấc tấm bằng khỏi tường; tấm bìa sau khung bung ra, rơi xuống
      const u = tien(k, a2 + 0.1, 1.5), pop = tien(k, tp, 0.8, 'in'), jolt = Math.sin(Math.max(0, k.t - tp) * 20) * Math.exp(-Math.max(0, k.t - tp) * 5) * (k.t > tp ? 1 : 0);
      const fx = 960, fy = lerp(300, 430, u), fr = 0.035 * jolt;
      soi(k, 960, 410, 1.55, () => {
        gianGiua(k, { time: 'ngay', bang: 0 });
        if (k.t > tp) biaSau(k, fx + 30 * pop, fy + 330 * pop, 1, fr + 0.45 * pop);
        bangTQ(k, fx, fy, 1, { rot: fr });
        const sk = { w: 40, skin: TOI_10.skin, sleeve: TOI_10.top, cuff: 34, pose: 'grip', taper: 1.5 };
        tayDen(k, [fx - 330, fy + 560], [fx - 136, fy + 66], { ...sk, mirror: true });
        tayDen(k, [fx + 330, fy + 560], [fx + 136, fy + 66], sk);
        ngayTrong(k, [{ x: 960, y: 420, r: 520 }]);
      });
      return;
    }
    if (k.t < k.cue('c')) { // cận mặt sau: dòng bút chì run run hiện ra
      const s = lerp(1.0, 1.07, tien(k, k.cue('b'), k.cue('c') - k.cue('b'), 'linear'));
      soi(k, 960, 520, s, () => {
        gianGiua(k, { time: 'ngay', bang: 0 });
        const { ctx } = k; ctx.fillStyle = 'rgba(18,12,8,0.5)'; ctx.fillRect(-300, -300, 2520, 1700);
        bangTQ(k, 960, 470, 2.6, { back: true, chu: k.at(k.cue('b', 0.4), 2.5, 'linear') });
        const sk = { w: 62, skin: TOI_10.skin, sleeve: TOI_10.top, cuff: 52, pose: 'grip', taper: 1.4 };
        tayDen(k, [600, 1260], [700, 742], { ...sk, mirror: true });
        tayDen(k, [1320, 1260], [1220, 742], sk);
        shade(k, 0.32, [{ x: 960, y: 470, r: 620 }], { vig: 0.6 });
        dust(k, 620, 180, 680, 520, 18, 0.35);
      });
      quote(k, 'Anh gọi em về.', 'q', { color: AMBER, size: 64 });
      return;
    }
    // bà ghé sát, nheo mắt nhìn; bảo cài lại cho khéo, kẻo ông biết
    const o = { view: 'side', flip: true };
    const hp = [1080, 792];
    const [arms] = voi(TOI_10, 1160, GIAN.floor, 250, o, [hp[0] + 30, hp[1] + 14], [hp[0] + 40, hp[1] + 8]);
    quay(k, [['c', 1025, 640, 1.58], [k.d, 1028, 640, 1.68]], () => {
      gianGiua(k, { time: 'ngay', bang: 0 });
      ch(k, 900, GIAN.floor, 310, { ...BA, view: 'side', lean: 12, face: 'blank', tilt: 10, talk: noi(k, k.cue('c', 0.3), k.cue('end', -0.2)), arms: 'chest' });
      ch(k, 1160, GIAN.floor, 250, { ...TOI_10, ...o, face: 'fear', tilt: 4, arms });
      bangTQ(k, hp[0], hp[1], 0.42, { back: true });
      ngayTrong(k, [{ x: 1020, y: 600, r: 520 }]);
    });
  },
};

// ===================================================================================
// s24 — {a} ra Giêng ông ốm, sốt li bì (buồng đêm, đèn vẫn thắp) · {b} tôi ngồi quạt cho ông (cận tay cầm quạt nan)
//       · {q} nói mê "Đừng về. Có đèn. Đừng về." · {c} sáng ông tỉnh, ngồi dậy · {q2} "Mày đi hỏi ông Cửu rồi phải không? Ngồi xuống đây."
// ===================================================================================
const GX = 430, GY = BUONG.giuong.y - 8;   // ông nằm nghiêng quay lưng, đầu về phía cửa sổ (flip)
export const s24 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['tick', ['b', 0.6], 0.25], ['heartbeat', 'q', 0.35], ['creak', ['c', 0.4], 0.3]],
  draw(k) {
    const t = T(k), dem = (more = []) => shade(k, 0.78, [BUONG_DEN(), { x: BUONG.den.x, y: BUONG.den.y - 126, r: 300, warm: 1, flicker: 1 }, ...more], { vig: 0.6 });
    const ong = (shake) => namQuay2(k, GX, GY, 380, { bun: false, hair: '#e2ded6', top: '#5c5046', skin: ONG.skin, shake, flip: true });
    const den = () => denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.5 });
    if (k.t < k.cue('b')) { // buồng đêm: ông nằm quay lưng sốt run, đèn dầu thắp trên bậu cửa sổ, tôi ngồi ghế con quạt
      const sw = Math.sin(t * 5.5);
      soi(k, 700, 560, 1.15, () => {
        buongOng(k, { time: 'dem', man: 0.55 }, () => ong(0.35));
        den();
        gheCon(k, 790, 900, 1.3);
        const ko = { view: 'side', action: 'sit', flip: true }, hd = [22, 12 + sw * 2];
        ch(k, 790, 872, 236, { ...TOI_10, ...ko, face: 'sad', tilt: 6, arms: { r: [[10, 14], hd], l: [[4, 12], [8, 20]] } });
        const hp = tayNg(TOI_10, 790, 872, 236, hd, ko);
        quatNan(k, hp[0], hp[1], 0.36, -Math.PI + 0.42 + 0.28 * sw);
        nam(k, hp, TOI_10.skin, 9);
        dem([{ x: 760, y: 720, r: 260, warm: 1, a: 0.5 }, { x: 470, y: 690, r: 330, warm: 1, a: 0.45 }]);
      });
      tag(k, 'RA GIÊNG', 'a');
      return;
    }
    if (k.t < k.cue('q')) { // cận: bàn tay tôi cầm quạt nan quạt đều cho ông
      const sw = Math.sin(t * 5.5), wr = [742 + 10 * sw, 610 + 6 * sw];
      soi(k, 600, 640, 1.85, () => {
        buongOng(k, { time: 'dem' }, () => ong(0.35));
        den();
        quatNan(k, wr[0] - 52, wr[1] + 6, 0.62, -Math.PI / 2 + 0.38 * sw);
        tayCan(k, 920, 690, wr[0], wr[1], { w: 38, skin: TOI_10.skin, sleeve: TOI_10.top, cuff: 40, pose: 'grip', taper: 1.3 });
        dem([{ x: 640, y: 640, r: 340, warm: 1, a: 0.6 }]);
      });
      return;
    }
    if (k.t < k.cue('c')) { // ông nói mê, đầu run run; sau lưng ông ngọn đèn vẫn cháy
      quay(k, [['q', 742, 600, 1.45], ['c', 748, 596, 1.55]], () => {
        buongOng(k, { time: 'dem' }, () => ong(0.6));
        den();
        dem([{ x: 580, y: 660, r: 260, warm: 1, a: 0.5 }]);
      });
      quote(k, 'Đừng về. Có đèn. Đừng về.', 'q', { color: COLD, size: 62 });
      return;
    }
    // sáng hôm sau: ông tỉnh, ngồi dậy trên giường, gọi tôi lại; đèn đã tắt, bóng đèn ám muội
    const ongNgoi = (talk, face) => {
      ch(k, 520, 766, 320, { ...ONG, view: 'side', action: 'sit', lean: -4, face, talk, look: 0.3, arms: { r: [[6, 12], [14, 22]], l: [[6, 12], [14, 22]] } });
      chanDap(k, 470, 772, 220, 70);
    };
    if (k.t < k.cue('q2')) {
      quay(k, [['c', 690, 600, 1.35], ['q2', 700, 600, 1.45]], () => {
        buongOng(k, { time: 'sang' });
        denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 0 });
        ongNgoi(noi(k, k.cue('c', 1.6), k.cue('q2', -0.2)), 'calm');
        ch(k, 830, BUONG.floor, 250, { ...TOI_10, view: 'side', flip: true, face: 'fear', arms: 'down' });
        sangBuong(k, [{ x: 640, y: 620, r: 460 }]);
      });
      tag(k, 'SÁNG HÔM SAU', 'c');
      return;
    }
    quay(k, [['q2', 548, 560, 2.2], [k.d, 552, 560, 2.35]], () => {
      buongOng(k, { time: 'sang' });
      denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 0 });
      ongNgoi(noi(k, k.cue('q2', 0.05), k.cue('end', -0.2)), 'sad');
      sangBuong(k, [{ x: 540, y: 560, r: 380 }]);
    });
    quote(k, 'Mày đi hỏi ông Cửu rồi phải không? Ngồi xuống đây.', 'q2', { size: 58 });
  },
};
