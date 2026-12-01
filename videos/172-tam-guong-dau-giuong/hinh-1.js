// Hình mở đầu + chương 1 "Tấm Gương Bốn Mươi Năm" + đầu chương 2 "Chỗ Giữa" (s01–s10, có s05b, s07b, s09b) — Tấm Gương.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay() (như tập 165/168): phụ đề cứng nằm ở y ≈ 975–1035 của dải hình,
// nên người / đồ vật chính luôn được soi lên trên y ≈ 940 của dải hình.
import { shade, cold, quote, tag, chapter, oil, broom, hearth } from '/channel/nhan-gian.js';
import { ro } from '/channel/nhan-gian-ke.js';
import { doll } from '/channel/nhan-gian-doll.js';
import {
  AMBER, COLD, PAPER, BA, BA_83, BA_59, ONG, ONG_59, TOI, NHIEU,
  ch, lie, namQuay, goiEn, guong, buongBa, guongNhin, langBien, bao, tayCan,
} from './chung.js';

// ---------- hàm phụ của chương ----------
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
// Ánh chớp: loé hai nhịp rồi tắt dần (0..1), bắt đầu ở giây t0.
const chop = (k, t0) => { const u = k.t - t0; if (u < 0 || u > 1.1) return 0; return u < 0.07 ? 1 : u < 0.14 ? 0.25 : u < 0.24 ? 0.85 : 0.85 * (1 - (u - 0.24) / 0.86); };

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
// Lệch đồng hồ hoạt hình (nhịp chớp mắt, đèn, sóng) khi vẽ fn — để búp bê không chớp mắt đúng khung đầu.
const lech = (k, dt, fn) => { const g = k.gt; k.gt = (g ?? 0) + dt; try { fn(); } finally { k.gt = g; } };
// Chữ to trong dải hình (toạ độ thế giới, vẽ NGOÀI soi): hiện rõ, viền đen (như tập 165).
const bigText = (k, txt, y, color, p = 1) => k.text(txt, 960, y, { size: 118, font: 'title', color, maxWidth: 760, outline: '#000', outlineWidth: 12, fx: 'fade', p });

// Tay búp bê với tới điểm thế giới (nhìn nghiêng) → o.arms cho ch() (chép từ tập 165/168).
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
// Như tayToi nhưng kéo điểm đích về trong tầm tay (tay không bị dãn dài) → [arms, tayGần, tayXa].
function voi(Pr, x, y, h, o, near, far) {
  const [body, r0] = KB[Pr.kind ?? 'man'], s = h / (body + r0 * 1.9 + 2), L = 26 * s, sh = tayNg(Pr, x, y, h, [0, 0], o);
  const kep = (p) => { if (!p) return p; const dx = p[0] - sh[0], dy = p[1] - sh[1], d = Math.hypot(dx, dy); return d <= L ? p : [sh[0] + (dx / d) * L, sh[1] + (dy / d) * L]; };
  const a = kep(near), b = kep(far);
  return [tayToi(Pr, x, y, h, o, a, b), a, b];
}
// Tâm đầu của người nằm vẽ bằng lie(k, x, y, h) → [x, y, bán kính đầu].
const dauNam = (Pr, x, y, h) => { const [b, r] = KB[Pr.kind ?? 'man'], s = h / (b + r * 1.9 + 2), L = (b + r * 0.78) * s; return [x - L, y - (Pr.kind === 'old' ? 0.07 * L : 0), r * s]; };
// Người nằm đầu về bên PHẢI (xoay +90°, mặt không lộn ngược): chân tại x, đầu ≈ x + h·0,68.
const lieR = (k, x, y, h, o) => k.group({ x, y, r: Math.PI / 2 }, () => doll(k, 0, 0, h, { ...o, shadow: false, arms: o.arms ?? 'down' }));

// ---------- nhân vật thêm của chương ----------
const BA_N = { ...BA, hat: null };                    // bà trong buồng (không khăn)
const BA_70 = { ...BA_83 };                           // bà hồi mẹ còn nhỏ (tóc đen)
const ME_NHO = { kind: 'kid', skin: '#e0b892', hair: 'bob', hairColor: '#1e1610', top: '#a86a6a', topStyle: 'canh', pants: '#3a3030', shoes: '#5a4a3a' };
const CU_ONG = { kind: 'old', skin: '#b89070', hair: 'short', hairColor: '#d8d2c8', top: '#3a3a36', topStyle: 'baba', pants: '#2a2a26', shoes: '#4a3a2a' }; // cụ ông trong họ
const CU_BA = { ...NHIEU, hat: 'khan', hatColor: '#2a2428', top: '#3e3a44' };                                                                          // cụ bà trong họ
const LANG_ONG = { kind: 'old', skin: '#a87850', hair: 'short', hairColor: '#c8c2b8', top: '#5a5a4a', topStyle: 'baba', pants: '#2a2a22', roll: true, shoes: '#a87850', hat: 'non', hatColor: '#a8987a' };
const NGU = { kind: 'man', skin: '#a87850', hair: 'short', hairColor: '#1e1610', top: '#4a5a5a', topStyle: 'baba', pants: '#2a2a2a', roll: true, shoes: '#a87850', hat: 'non', hatColor: '#9a8a62' };
const TRE1 = { kind: 'kid', skin: '#c89a74', hair: 'spiky', hairColor: '#1e1610', top: '#8a7a5a', topStyle: 'tee', sleeve: 'short', pants: '#3a3a30', shoes: '#5a4a3a' };
const TRE2 = { kind: 'kid', skin: '#d8ac84', hair: 'bob', hairColor: '#1e1610', top: '#9a6a6a', topStyle: 'canh', pants: '#3a3030', shoes: '#5a4a3a' };

// ---------- ánh sáng ----------
const LAMP = { x: 640, y: 612, r: 780, warm: 1, flicker: 1 };              // đèn dầu trên bàn nhỏ của buongBa
const WIN = (r = 640) => ({ x: 1090, y: 290, r });                          // ánh trời lạnh qua cửa sổ buồng
const ROT = 1.35;
const dem = (k, a = 0.68, more = []) => shade2(k, a, [LAMP, ...more], { vig: 0.6 });
const ngayTrong = (k, more = []) => shade2(k, 0.28, [{ x: 1090, y: 300, r: 1400 }, ...more], { vig: 0.5 });
const ngay = (k, a = 0.2) => shade2(k, a, [{ x: 960, y: 300, r: 1700 }], { vig: 0.45 });

// ---------- vị trí người nằm theo lệ (buongBa: tôi ngoài – chỗ giữa – bà sát vách) ----------
const TOI_N = { x: 1090, y: 760, h: 240 }; // tôi nằm chỗ ngoài: chân x 1090, đầu ≈ x 926
const BA_Q = { x: 1560, y: 792, h: 300 };  // bà nằm quay vào vách (namQuay): gáy ≈ x 1434

// Gối trơn (gối của tôi), đáy giữa (x, y), rộng ~150·s.
function goiTho(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); P(ctx, '#d8ccb4', 2.5, () => { ctx.moveTo(-74, 0); ctx.quadraticCurveTo(-78, -30, -58, -34); ctx.quadraticCurveTo(0, -30, 58, -34); ctx.quadraticCurveTo(78, -30, 74, 0); ctx.quadraticCurveTo(0, 8, -74, 0); }); ctx.restore(); }

// Cửa sổ buồng: o.troi 'sao' | 'mua' | 'sang' (rạng sáng), o.flash 0..1 (chớp ngoài trời).
function cuaSo(k, o) {
  const tr = o.troi ?? (o.mua ? 'mua' : null), fl = o.flash ?? 0;
  if (!tr && !(fl > 0)) return;
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.beginPath(); ctx.rect(1000, 200, 180, 160); ctx.clip();
  if (tr === 'sao') { ctx.fillStyle = '#101a30'; ctx.fillRect(1000, 200, 180, 160); for (let i = 0; i < 16; i++) { ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 2 + i * 1.7); ctx.fillStyle = '#f0ecd8'; ctx.beginPath(); ctx.arc(1004 + R(k, i + 40) * 172, 204 + R(k, i + 60) * 152, 1.8 + R(k, i + 80) * 1.8, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
  if (tr === 'sang') { const g = ctx.createLinearGradient(0, 200, 0, 360); g.addColorStop(0, '#7a8aa0'); g.addColorStop(1, '#e0b888'); ctx.fillStyle = g; ctx.fillRect(1000, 200, 180, 160); }
  if (tr === 'mua') { ctx.fillStyle = '#10151c'; ctx.fillRect(1000, 200, 180, 160); ctx.strokeStyle = 'rgba(180,195,215,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 30; i++) { const x = 990 + ((R(k, i + 100) * 220 + t * 260) % 220), y = 180 + ((R(k, i + 130) * 220 + t * 760) % 220); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 9, y + 24); ctx.stroke(); } }
  if (fl > 0) { ctx.fillStyle = `rgba(225,235,255,${0.95 * fl})`; ctx.fillRect(1000, 200, 180, 160); }
  ctx.restore();
  ctx.strokeStyle = '#2e2014'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1090, 200); ctx.lineTo(1090, 360); ctx.moveTo(1000, 280); ctx.lineTo(1180, 280); ctx.stroke();
  ctx.lineWidth = 3; ctx.strokeStyle = LINE; ctx.strokeRect(1000, 200, 180, 160);
}

// Buồng bà (buongBa) + người nằm theo lệ. o.toi 'lie' | false (o.toiX chân, o.toiFace, o.tears) · o.ba 'quay' | false (o.baHair, o.shake)
// · o.troi / o.mua / o.flash cho cửa sổ · mọi tuỳ chọn khác chuyển thẳng cho buongBa (time, net, goi, guong, lamp).
function buong(k, o = {}, fn) {
  const night = o.time !== 'day' && o.time !== 'dawn';
  buongBa(k, { ...o, lamp: o.lamp ?? night }, () => {
    if (o.toi === 'lie') { const tx = o.toiX ?? TOI_N.x, ty = o.toiY ?? TOI_N.y, [hx] = dauNam(TOI, tx, ty, TOI_N.h); goiTho(k, hx, 806, 0.95); lie(k, tx, ty, TOI_N.h, { ...TOI, face: o.toiFace ?? 'sleep', tears: o.tears ?? 0 }); }
    if (o.ba === 'quay') namQuay(k, BA_Q.x, BA_Q.y, BA_Q.h, { hair: o.baHair ?? '#b8b2a8', top: '#4e5a66', blanket: '#6a4a4a', shake: o.shake ?? 0 });
    fn?.();
  });
  cuaSo(k, o);
}

// Cảnh phản chiếu trong lòng tấm gương nhỏ (guong o.inside; toạ độ tâm 0,0; lòng gương ~240×340).
function phanChieu(k, o = {}) {
  const { ctx } = k;
  P(ctx, o.day ? '#7a6248' : '#2e241a', 0, () => ctx.rect(-130, -180, 260, 210));
  ctx.strokeStyle = 'rgba(20,14,10,0.4)'; ctx.lineWidth = 2; for (let x = -120; x < 130; x += 30) { ctx.beginPath(); ctx.moveTo(x, -180); ctx.lineTo(x + 2, 30); ctx.stroke(); }
  P(ctx, o.day ? '#5a3e26' : '#3a2a1a', 2, () => ctx.rect(-130, 22, 260, 12));
  P(ctx, o.day ? '#a8946a' : '#5e5038', 2, () => ctx.rect(-130, 34, 260, 66));
  if (o.ba !== false) namQuay(k, 52, 62, 130, { hair: '#b8b2a8', top: '#4e5a66', blanket: '#6a4a4a' });
  goiEn(k, -56, 84, 0.42, o.goi ?? {});
  if (o.bong) { ctx.save(); ctx.globalAlpha = Math.min(0.5, o.bong); ctx.filter = 'blur(3px)'; P(ctx, '#0a0c10', 0, () => { ctx.moveTo(-104, 90); ctx.quadraticCurveTo(-80, 50, -10, 54); ctx.quadraticCurveTo(40, 58, 60, 84); ctx.quadraticCurveTo(-30, 98, -104, 90); }); ctx.restore(); }
  P(ctx, o.day ? '#6a4428' : '#3a2616', 2, () => ctx.rect(-130, 100, 260, 26));
  ctx.fillStyle = o.day ? 'rgba(255,240,210,0.08)' : 'rgba(10,12,16,0.35)'; ctx.fillRect(-130, -180, 260, 360);
}
// Vẽ thêm vào lòng gương lớn của guongNhin (cùng vùng cắt).
function trongGuong(k, fn) { const { ctx } = k; ctx.save(); ctx.beginPath(); ctx.roundRect(410, 90, 1100, 860, [140, 140, 20, 20]); ctx.clip(); fn(); ctx.restore(); }
// Ám xanh + đốm tráng thuỷ cũ của gương (cận cảnh "nhìn từ trong gương").
function kinhMo(k) {
  const { ctx, W, H } = k; ctx.fillStyle = 'rgba(80,120,120,0.16)'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.fillStyle = 'rgba(30,30,28,0.22)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.arc(R(k, i + 600) * W, R(k, i + 620) * H, 8 + R(k, i + 640) * 22, 0, TAU); ctx.fill(); }
}

// Cận người nằm nghiêng (toàn khung): chiếu + gối + người nằm mặt hướng ra người xem + chăn. Trả [x, y, r] của đầu.
// o.rot: xoay cả khung quanh đầu (ROT ≈ 77°) → mặt gần thẳng đứng, gối nằm bên trái, chăn phía dưới (máy quay nằm ngang tầm gối).
function matNam(k, Pr, o = {}) {
  const { ctx, W, H } = k, x = o.x ?? 1200, y = o.y ?? 600, h = o.h ?? 320;
  const [hx, hy, r] = dauNam(Pr, x, y, h);
  if (o.rot) { k.group({ x: hx, y: hy, r: o.rot }, () => k.group({ x: -hx, y: -hy }, () => matNam(k, Pr, { ...o, rot: 0, kinh: false }))); if (o.kinh) kinhMo(k); return [hx, hy, r]; }
  ctx.fillStyle = o.bg ?? '#241a12'; ctx.fillRect(-900, -900, W + 1800, H + 1800);
  P(ctx, o.mat ?? '#7a6a4c', 0, () => ctx.rect(-900, y - r * 1.5, W + 1800, H + 1800));
  ctx.strokeStyle = 'rgba(50,38,24,0.35)'; ctx.lineWidth = 2; for (let yy = y - r * 1.5; yy < H + 300; yy += 20) { ctx.beginPath(); ctx.moveTo(-300, yy); ctx.lineTo(W + 300, yy); ctx.stroke(); }
  if (o.goi !== false) goiTho(k, hx - r * 0.1, hy + r * 1.1, r / 46);
  lie(k, x, y, h, { ...Pr, face: o.face ?? 'calm', tears: o.tears ?? 0, talk: o.talk ?? 0, look: o.look ?? 0 });
  const x0 = hx + r * 1.15;
  P(ctx, o.blanket ?? '#6a4a4a', 3, () => { ctx.moveTo(x0, y + r * 1.0); ctx.quadraticCurveTo(x0 - r * 0.3, y - r * 0.95, x0 + r * 0.9, y - r * 1.0); ctx.lineTo(W + 300, y - r * 0.95); ctx.lineTo(W + 300, y + r * 1.0); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(44,31,23,0.35)'; ctx.lineWidth = 3; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x0 + i * r * 0.9, y - r * 0.95); ctx.quadraticCurveTo(x0 + i * r * 0.9 + 20, y, x0 + i * r * 0.9 - 10, y + r); ctx.stroke(); }
  if (o.kinh) kinhMo(k);
  return [hx, hy, r];
}

// Cận gối chim én trên chiếu (toàn khung): o.wet, o.dent, o.salt, o.drip (nước nhỏ giọt), o.chan 0..1 (mép chăn gấp phủ lên).
function matGoi(k, o = {}) {
  const { ctx, W, H } = k, t = T(k), s = o.s ?? 3, gx = 960, gy = o.y ?? 760;
  ctx.fillStyle = '#4a3828'; ctx.fillRect(-300, -300, W + 600, 720);
  ctx.strokeStyle = 'rgba(30,20,12,0.45)'; ctx.lineWidth = 4; for (let x = -300; x < W + 300; x += 74) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x + 4, 420); ctx.stroke(); }
  P(ctx, '#3e2818', 3, () => ctx.rect(-300, 400, W + 600, 40));
  P(ctx, '#ad9a6e', 0, () => ctx.rect(-300, 440, W + 600, H + 300));
  ctx.strokeStyle = 'rgba(90,70,40,0.35)'; ctx.lineWidth = 2; for (let y = 452; y < H + 300; y += 18) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  if ((o.wet ?? 0) > 0) { ctx.save(); ctx.globalAlpha = o.wet; ctx.fillStyle = 'rgba(50,46,40,0.45)'; ctx.beginPath(); ctx.ellipse(gx, gy + 40, 330, 60, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  goiEn(k, gx, gy, s, { dent: o.dent ?? 0, wet: o.wet ?? 0, salt: o.salt ?? 0 });
  if (o.drip) { ctx.save(); ctx.fillStyle = 'rgba(205,222,238,0.9)'; for (let i = 0; i < 7; i++) { const u = (t * 0.9 + R(k, i + 700)) % 1, x = gx - 240 + i * 80, y = gy + 20 + u * 90; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.ellipse(x, y, 5, 8, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
  if ((o.chan ?? 0) > 0) { ctx.save(); ctx.globalAlpha = o.chan; chanGap(k, gx, gy + 62, s * 0.7); ctx.restore(); }
}
// Mép chăn gấp vuông phủ lên nửa dưới cái gối; đáy giữa (x, y), rộng ~280·s.
function chanGap(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#7a4e4e', 3, () => { ctx.moveTo(-140, 6); ctx.lineTo(-130, -22); ctx.quadraticCurveTo(0, -30, 130, -22); ctx.lineTo(140, 6); ctx.closePath(); });
  P(ctx, '#946262', 3, () => { ctx.moveTo(-130, -22); ctx.lineTo(-124, -36); ctx.quadraticCurveTo(0, -44, 124, -36); ctx.lineTo(130, -22); ctx.quadraticCurveTo(0, -30, -130, -22); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(60,30,30,0.4)'; ctx.lineWidth = 2; for (let i = -100; i <= 100; i += 40) { ctx.beginPath(); ctx.moveTo(i, -20); ctx.lineTo(i + 4, 4); ctx.stroke(); }
  ctx.restore();
}

// Cánh tay (ống tay áo + bàn tay) từ vai (x0, y0) tới bàn tay (x1, y1). o.c màu áo, o.skin, o.w bề dày, o.bend độ cong.
// ---------- CẬN CẢNH: tay bà vỗ vỗ vào chân tôi qua lớp chăn (s07b) ----------
// Toàn khung: chiếu cói, hai chân tôi duỗi dưới chăn (bàn chân bên trái, đầu gối bên phải), cánh tay bà (tay áo bà ba)
// thò vào từ góc trên phải — không thấy người, chỉ thấy tay. pat 0..1 = độ nhấc tay (0 = áp xuống chăn).
function chanTay(k, pat = 0, o = {}) {
  const { ctx, W } = k, lw = 3.5, skin = o.skin ?? '#c89a74', sleeve = o.sleeve ?? '#4e5a66', chan = o.chan ?? '#5a4a5a';
  // chiếu cói
  P(ctx, '#7a6a4c', 0, () => ctx.rect(-300, -300, W + 600, 1700));
  for (let y = -300, i = 0; y < 1400; y += 16, i++) { ctx.fillStyle = i % 2 ? 'rgba(40,28,14,0.10)' : 'rgba(255,236,200,0.05)'; ctx.fillRect(-300, y, W + 600, 16); }
  ctx.strokeStyle = 'rgba(40,28,14,0.18)'; ctx.lineWidth = 2; for (let x = -300; x < W + 300; x += 120) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, 1400); ctx.stroke(); }
  // hai chân duỗi dưới chăn: mũi bàn chân dựng lên bên trái → cổ chân → ống chân → đầu gối → đùi (ra khỏi khung bên phải)
  const leg = () => {
    ctx.moveTo(400, 1400); ctx.lineTo(400, 640);
    ctx.bezierCurveTo(398, 560, 450, 520, 520, 528);   // mũi chân
    ctx.bezierCurveTo(580, 534, 600, 580, 660, 588);   // cổ chân
    ctx.bezierCurveTo(800, 600, 950, 586, 1080, 574);  // ống chân
    ctx.bezierCurveTo(1200, 562, 1240, 536, 1320, 538); // đầu gối
    ctx.bezierCurveTo(1450, 540, 1600, 566, 2300, 572); // đùi
    ctx.lineTo(2300, 1400); ctx.closePath();
  };
  ctx.save(); ctx.translate(220, 0); // dời chân sang phải: mũi bàn chân lọt vào khung khi máy quay soi gần bàn tay
  P(ctx, chan, lw, leg);
  ctx.save(); ctx.beginPath(); leg(); ctx.clip();
  // vỏ chăn kẻ ô
  ctx.strokeStyle = 'rgba(235,215,225,0.10)'; ctx.lineWidth = 6;
  for (let x = 380; x < 2300; x += 90) { ctx.beginPath(); ctx.moveTo(x, 500); ctx.lineTo(x + 40, 1400); ctx.stroke(); }
  for (let y = 560; y < 1400; y += 90) { ctx.beginPath(); ctx.moveTo(380, y + 20); ctx.quadraticCurveTo(1300, y - 10, 2300, y + 10); ctx.stroke(); }
  const hl = ctx.createLinearGradient(0, 520, 0, 760); hl.addColorStop(0, 'rgba(255,225,200,0.16)'); hl.addColorStop(1, 'rgba(255,225,200,0)'); ctx.fillStyle = hl; ctx.fillRect(380, 500, 1950, 300);
  ctx.strokeStyle = 'rgba(25,16,22,0.42)'; ctx.lineWidth = 3;
  for (const [x0, y0, x1, y1] of [[560, 600, 600, 760], [700, 610, 760, 820], [900, 600, 860, 800], [1180, 580, 1240, 790], [1420, 566, 1380, 760], [1650, 580, 1700, 800]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + 30, (y0 + y1) / 2, x1, y1); ctx.stroke(); }
  // đường chia hai ống chân (chân kia nằm sau, thấp hơn)
  ctx.strokeStyle = 'rgba(25,16,22,0.5)'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(470, 700); ctx.bezierCurveTo(700, 690, 1000, 700, 1300, 668); ctx.bezierCurveTo(1500, 650, 1800, 668, 2300, 676); ctx.stroke();
  ctx.restore();
  ctx.restore();
  // bóng tay đổ trên chăn (nhạt đi khi tay nhấc lên)
  ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = `rgba(15,10,12,${0.34 * (1 - 0.6 * pat)})`; ctx.beginPath(); ctx.ellipse(1000 - 6 * pat, 600 + 10 * pat, 96, 30, -0.25, 0, TAU); ctx.fill(); ctx.restore();
  // ---- cánh tay bà thò vào từ góc trên phải (tay áo bà ba), cổ tay ở (1088, 492), nhấc lên theo pat ----
  tayCan(k, 1653, -208 - 16 * pat, 1088, 492 - 16 * pat, { w: 60, skin, sleeve, cuff: 64, old: true, pose: 'flat', taper: 1.25 });
}

// Túi vải xách tay: quai tại (x, y).
function tuiVai(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-16, 14); ctx.quadraticCurveTo(0, -12, 16, 14); ctx.stroke();
  P(ctx, '#5a6a4a', 3, () => { ctx.moveTo(-42, 12); ctx.quadraticCurveTo(-50, 72, -32, 88); ctx.lineTo(32, 88); ctx.quadraticCurveTo(50, 72, 42, 12); ctx.quadraticCurveTo(0, 4, -42, 12); });
  ctx.strokeStyle = 'rgba(30,40,20,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-30, 40); ctx.lineTo(30, 40); ctx.stroke();
  ctx.restore();
}
// Đèn bão (đèn dầu có lồng kính, treo mũi thuyền): đáy (x, y).
function denBao(k, x, y, s = 1, lit = 1) {
  const { ctx } = k, f = 1 + 0.08 * Math.sin(T(k) * 13); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#3a3a36', 3, () => ctx.rect(-24, -10, 48, 10));
  P(ctx, `rgba(255,210,140,${0.25 + 0.5 * lit})`, 3, () => ctx.ellipse(0, -42, 22, 30, 0, 0, TAU));
  if (lit > 0) { ctx.globalAlpha = lit; ctx.fillStyle = '#ffb040'; ctx.beginPath(); ctx.ellipse(0, -40, 6, 13 * f, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
  P(ctx, '#3a3a36', 3, () => ctx.rect(-18, -80, 36, 10));
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -84, 14, Math.PI, 0); ctx.stroke();
  ctx.restore();
}
// Chổi lông gà: cán từ tay (x0, y0) tới chùm lông ở (x1, y1).
function choiLong(k, x0, y0, x1, y1) {
  const { ctx } = k, a = Math.atan2(y1 - y0, x1 - x0);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.strokeStyle = '#a8844a'; ctx.lineWidth = 6; ctx.stroke();
  ctx.translate(x1, y1); ctx.rotate(a);
  for (let i = 0; i < 7; i++) P(ctx, ['#8a4a32', '#b07a4a', '#5a3a2a'][i % 3], 2, () => ctx.ellipse(20 + (i % 3) * 8, (i - 3) * 9, 36, 12, (i - 3) * 0.18, 0, TAU));
  ctx.restore();
}
// Búa: tay cầm tại (x, y), đầu búa theo hướng r (0 = lên trên).
function bua(k, x, y, s = 1, r = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  P(ctx, '#8a6a42', 2.5, () => ctx.rect(-6, -74, 12, 96));
  P(ctx, '#5a5a62', 2.5, () => ctx.roundRect(-28, -96, 56, 24, 4));
  ctx.restore();
}
// Vách ván + sàn (phòng cưới năm 1959, cận cảnh đóng đinh).
function vachGo(k) {
  const { ctx, W, H } = k;
  ctx.fillStyle = '#a07e5a'; ctx.fillRect(-300, -300, W + 600, 1300);
  ctx.strokeStyle = '#7e6044'; ctx.lineWidth = 4; for (let x = -300; x < W + 300; x += 70) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x + 6, 1000); ctx.stroke(); }
  P(ctx, '#5e4430', 3, () => ctx.rect(-300, 60, W + 600, 30));
  P(ctx, '#7a5c40', 0, () => ctx.rect(-300, 960, W + 600, H + 400));
}
// Đài bán dẫn cũ: đáy giữa (x, y), rộng ~240·s. o.on 0..1 (mặt số sáng + sóng âm).
function dai(k, x, y, s = 1, o = {}) {
  const { ctx } = k, on = o.on ?? 1, t = T(k);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#a8a8a8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(80, -136); ctx.lineTo(160, -300); ctx.stroke(); P(ctx, '#c8c8c8', 2, () => ctx.arc(160, -300, 6, 0, TAU));
  ctx.strokeStyle = LINE; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-80, -138); ctx.quadraticCurveTo(-80, -178, -40, -178); ctx.lineTo(40, -178); ctx.quadraticCurveTo(80, -178, 80, -138); ctx.stroke();
  P(ctx, '#6a3e2a', 3.5, () => ctx.roundRect(-124, -142, 248, 142, 18));
  P(ctx, '#c8b890', 2.5, () => ctx.roundRect(-108, -126, 124, 110, 10));
  ctx.fillStyle = 'rgba(60,44,30,0.55)'; for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) { ctx.beginPath(); ctx.arc(-96 + i * 16.5, -114 + j * 17, 3, 0, TAU); ctx.fill(); }
  P(ctx, on > 0.05 ? `rgba(242,${180 + 40 * on},96,${0.5 + 0.5 * on})` : '#2a2420', 2.5, () => ctx.roundRect(28, -122, 82, 40, 6));
  ctx.strokeStyle = 'rgba(40,30,20,0.7)'; ctx.lineWidth = 2; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(36 + i * 11, -118); ctx.lineTo(36 + i * 11, -108); ctx.stroke(); }
  ctx.strokeStyle = '#c84a3a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(62, -122); ctx.lineTo(62, -84); ctx.stroke();
  for (const kx of [46, 92]) { P(ctx, '#3a2a20', 2.5, () => ctx.arc(kx, -46, 16, 0, TAU)); P(ctx, '#8a7a6a', 0, () => ctx.arc(kx, -46, 5, 0, TAU)); }
  ctx.restore();
  if (on > 0.05) { ctx.save(); ctx.strokeStyle = `rgba(242,220,170,${0.5 * on})`; ctx.lineWidth = 4 * s; for (let i = 0; i < 3; i++) { const u = (t * 0.8 + i / 3) % 1, rr = (60 + u * 110) * s; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc(x - 46 * s, y - 70 * s, rr, Math.PI * 0.75, Math.PI * 1.25); ctx.stroke(); } ctx.restore(); }
}
// Ba xiên cá nướng cắm quanh bếp; (x, y) chân xiên.
function caNuong(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [dx, r] of [[-80, -0.4], [0, 0], [80, 0.4]]) {
    ctx.save(); ctx.translate(dx, 0); ctx.rotate(r);
    ctx.strokeStyle = LINE; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -200); ctx.stroke(); ctx.strokeStyle = '#a8844a'; ctx.lineWidth = 5; ctx.stroke();
    P(ctx, '#9a8058', 3, () => ctx.ellipse(0, -150, 20, 46, 0, 0, TAU));
    P(ctx, '#8a7048', 2.5, () => { ctx.moveTo(-16, -206); ctx.lineTo(0, -192); ctx.lineTo(16, -206); ctx.closePath(); });
    ctx.strokeStyle = 'rgba(40,26,14,0.6)'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-14, -170 + i * 18); ctx.lineTo(14, -160 + i * 18); ctx.stroke(); }
    P(ctx, '#1e1610', 0, () => ctx.arc(-6, -118, 3, 0, TAU));
    ctx.restore();
  }
  ctx.restore();
}
// Sàn gỗ dưới gầm giường (cận): chân giường, hạt cát biển. o.swept 0..1 (đã quét từ trái sang).
function catDuoi(k, o = {}) {
  const { ctx, W, H } = k, sw = o.swept ?? 0, t = T(k);
  ctx.fillStyle = '#5a4030'; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 8; i++) P(ctx, i % 2 ? '#6a4c36' : '#614430', 2, () => ctx.rect(-300, 420 + i * 95, W + 600, 95));
  const g = ctx.createLinearGradient(0, 300, 0, 620); g.addColorStop(0, '#120c08'); g.addColorStop(1, 'rgba(18,12,8,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 920);
  P(ctx, '#4a3020', 3, () => ctx.rect(-300, -300, W + 600, 610));
  P(ctx, '#3e2818', 3, () => ctx.rect(560, 300, 64, 520));
  P(ctx, '#2a1a10', 0, () => ctx.ellipse(592, 822, 50, 10, 0, 0, TAU));
  for (let i = 0; i < 64; i++) {
    const gx = 720 + R(k, i) * 520, gy = 690 + R(k, i + 90) * 170;
    if ((gx - 720) / 520 < sw) continue;
    P(ctx, '#efe0b4', 1.5, () => ctx.arc(gx, gy, 4 + R(k, i + 180) * 4.5, 0, TAU), '#6a5a3a');
    if (i % 9 === 0) { ctx.save(); ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 3 + i); ctx.fillStyle = '#fffbe8'; ctx.beginPath(); ctx.arc(gx - 1, gy - 1, 1.6, 0, TAU); ctx.fill(); ctx.restore(); }
  }
}
// Gió lạnh lùa qua (vệt trắng mờ chạy ngang).
function gioLua(k, a = 1, y0 = 260, h = 560) {
  const { ctx } = k, t = T(k); ctx.save(); ctx.strokeStyle = `rgba(210,225,240,${0.35 * a})`; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const y = y0 + R(k, i + 200) * h, x = ((R(k, i + 220) * 2400 + t * 620) % 2400) - 300; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 80, y - 22, x + 160, y + 22, x + 270, y - 6); ctx.stroke(); }
  ctx.restore();
}
// Biển đêm có bão năm 1983: sóng lớn, mây, mưa; thuyền nhỏ có đèn bão xa dần (o.boat 0..1). Trả vị trí đèn.
function bienBao(k, o = {}) {
  const { ctx, W, H } = k, t = T(k), fl = o.flash ?? 0, hor = 600;
  const g = ctx.createLinearGradient(0, -300, 0, hor); g.addColorStop(0, '#0a0d14'); g.addColorStop(1, '#283040'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, hor + 300);
  for (let i = 0; i < 8; i++) P(ctx, 'rgba(12,14,20,0.8)', 0, () => ctx.ellipse(((i * 330 + t * 70) % (W + 600)) - 300, 120 + (i % 3) * 80, 320, 90, 0, 0, TAU));
  if (fl > 0) {
    ctx.fillStyle = `rgba(200,215,240,${0.45 * fl})`; ctx.fillRect(-300, -300, W + 600, hor + 300);
    ctx.save(); ctx.globalAlpha = fl; ctx.strokeStyle = '#eef4ff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1240, -40); ctx.lineTo(1190, 140); ctx.lineTo(1230, 170); ctx.lineTo(1160, 380); ctx.lineTo(1200, 400); ctx.lineTo(1130, hor); ctx.stroke(); ctx.restore();
  }
  P(ctx, '#151e26', 0, () => ctx.rect(-300, hor, W + 600, H + 300));
  const u = o.boat ?? 0, bx = lerp(1080, 900, u), by = lerp(820, hor + 14, u), bs = lerp(1, 0.14, u);
  const col = (j) => `rgb(${18 + j * 3},${28 + j * 4},${36 + j * 4})`;
  const song = (j) => { // một lớp sóng (j = 0 ở chân trời)
    const yy = hor + 14 + j * j * 10, amp = 5 + j * 9;
    ctx.beginPath(); ctx.moveTo(-300, H + 300); for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, yy + Math.sin(x * (0.006 - j * 0.0004) + t * (1.2 + j * 0.15) + j * 1.3) * amp); ctx.lineTo(W + 300, H + 300); ctx.closePath();
    ctx.fillStyle = col(j); ctx.fill(); ctx.strokeStyle = `rgba(200,215,225,${0.18 + j * 0.04})`; ctx.lineWidth = 2 + j * 0.4; ctx.stroke();
  };
  for (let j = 0; j < 8; j++) song(j);
  // thuyền nhỏ có đèn bão, chòng chành
  const yb = by + Math.sin(t * 2.2) * 10 * bs, rk = Math.sin(t * 1.7) * 0.16;
  ctx.save(); ctx.translate(bx, yb); ctx.rotate(rk); ctx.scale(bs, bs);
  P(ctx, '#5a7084', 3.5, () => { ctx.moveTo(-180, -40); ctx.quadraticCurveTo(-130, 16, 0, 18); ctx.quadraticCurveTo(130, 16, 190, -48); ctx.lineTo(160, -34); ctx.quadraticCurveTo(0, -18, -160, -30); ctx.closePath(); });
  P(ctx, '#b04a38', 0, () => ctx.rect(-160, -36, 320, 9));
  ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-20, -30); ctx.lineTo(-30, -190); ctx.stroke();
  denBao(k, 150, -40, 1.2, lerp(1, 0.4, u));
  ctx.restore();
  // con sóng ngay trước mạn thuyền (che đáy thuyền)
  const jb = Math.min(7, Math.sqrt(Math.max(0, by - hor - 14) / 10)), wy = yb + 6 * bs + 4;
  ctx.save(); ctx.translate(bx, wy); ctx.scale(Math.max(bs, 0.25), Math.max(bs, 0.25));
  P(ctx, col(Math.round(jb) + 1), 0, () => { ctx.moveTo(-420, 60); ctx.quadraticCurveTo(-300, 0, -150, 4 + Math.sin(t * 2) * 6); ctx.quadraticCurveTo(0, -10 + Math.sin(t * 2.4) * 8, 150, 4); ctx.quadraticCurveTo(300, 0, 420, 60); ctx.lineTo(420, 400); ctx.lineTo(-420, 400); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(215,228,236,0.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-300, 14); ctx.quadraticCurveTo(-150, 2, 0, -6 + Math.sin(t * 2.4) * 8); ctx.quadraticCurveTo(150, 2, 300, 14); ctx.stroke();
  ctx.restore();
  for (let j = 0; j < 8; j++) if (hor + 14 + j * j * 10 - (5 + j * 9) > wy + 40) song(j); // các lớp sóng nằm hẳn phía trước
  bao(k, 0.9);
  return { x: bx + 150 * bs, y: by - 80 * bs, s: bs, u };
}

// ===================== MỞ ĐẦU (skill hook-20-giay) =====================
// Khung 0: nhìn từ trong gương — cậu bé ngồi dậy, bà nằm quay lưng, bóng mờ ở chỗ giữa; chữ niềm tin hiện ngay.
// Giây ~3: "40 NĂM". Cú bẻ {d}: tia chớp, "Trong gương có hai người nằm." Mỗi 3–4 giây một hình.
const t40 = (k) => Math.min(2.8, k.cue('b'));
export const s01 = {
  vx: 960,
  sfx: [['thunder', 0.05, 0.3], ['wind', 0.4, 0.3], ['thunder', ['c', 1.3], 0.4], ['thunder', ['d', 0.05], 0.5], ['heartbeat', ['d', 0.9], 0.35], ['heartbeat', ['e', 3.0], 0.4]],
  draw(k) {
    const g40 = () => { if (k.t >= t40(k)) bigText(k, '40 NĂM', 200, AMBER, tien(k, t40(k), 0.3, 'out')); };
    if (k.t < k.cue('b')) {
      const fl = Math.max(0.07, 0.34 * (1 - tien(k, 0, 1.3, 'out')));
      quay(k, [[0, 960, 640, 0.84], ['b', 940, 640, 0.95]], () => {
        lech(k, 0.6, () => guongNhin(k, { toi: 'sit', toiFace: 'fear', bong: 0.4, flash: fl }));
        shade2(k, 0.4, [{ x: 900, y: 620, r: 860 }], { vig: 0.55 });
      });
      quote(k, 'Các cụ kiêng treo gương đối diện giường.', -1, { color: AMBER, size: 58 });
      g40();
      return;
    }
    if (k.t < k.cue('c')) {
      const bm = lerp(k.cue('b'), k.cue('c'), 0.5);
      if (k.t < bm) { // cận tấm gương khung chim én trên vách, trong gương lờ mờ cái giường
        quay(k, [['b', 360, 430, 1.55], [bm, 360, 445, 1.42]], () => {
          buong(k, { time: 'night', guong: { glint: 0.5 + 0.5 * Math.sin(T(k) * 1.5), inside: (kk) => phanChieu(kk, { bong: 0.3 }) } });
          dem(k, 0.6, [{ x: 360, y: 470, r: 420 }]);
        });
      } else { // gương treo đối diện giường: lia từ gương sang giường (tôi nằm ngoài, chỗ giữa trống, bà sát vách)
        quay(k, [[bm, 560, 660, 0.85], ['c', 1180, 660, 0.85]], () => { buong(k, { time: 'night', toi: 'lie', ba: 'quay' }); dem(k, 0.66, [{ x: 1240, y: 700, r: 420, warm: 1 }]); });
      }
      g40();
      return;
    }
    if (k.t < k.cue('d')) { // đêm bão: tôi ngồi dậy, nhìn vào gương
      const up = k.t > k.cue('c', 0.9), fl = chop(k, k.cue('c', 1.2));
      quay(k, [['c', 650, 650, 0.92], ['d', 640, 660, 1.0]], () => {
        buong(k, { time: 'storm', lamp: false, mua: true, flash: fl, ba: 'quay', toi: up ? false : 'lie', toiFace: 'sleep', guong: { glint: fl } }, () => {
          if (up) ch(k, 940, 796, 250, { ...TOI, view: 'side', flip: true, action: 'sit', face: 'fear', arms: 'chest' });
        });
        shade2(k, 0.72, [WIN(560 + 900 * fl), { x: 360, y: 470, r: 280 + 320 * fl }, { x: 940, y: 640, r: 300 }], { vig: 0.6 });
      });
      k.flash(k.cue('c', 1.2), 0.6, '220,235,255');
      return;
    }
    if (k.t < k.cue('e')) { // cú bẻ: tia chớp rọi gương — trong gương có hai người nằm
      const fl = chop(k, k.cue('d'));
      quay(k, [['d', 960, 640, 0.86], ['e', 910, 640, 1.04]], () => {
        guongNhin(k, { toi: 'sit', toiFace: 'shock', bong: 0.5, flash: Math.max(0.08, fl) });
        shade2(k, lerp(0.46, 0.15, fl), [{ x: 880, y: 640, r: 820 }], { vig: 0.55 });
      });
      k.flash(k.cue('d'), 0.7, '220,235,255');
      quote(k, 'Trong gương có hai người nằm.', 'd', { color: COLD, size: 62 });
      return;
    }
    const e2 = k.cue('e', 1.45);
    if (k.t < e2) { // cận bà nằm quay mặt vào vách (nhìn từ trong buồng: chỗ giữa trống)
      quay(k, [['e', 1500, 680, 1.6], [e2, 1490, 686, 1.7]], () => {
        buong(k, { time: 'storm', lamp: false, mua: true, ba: 'quay', flash: 0.5 * chop(k, k.cue('e', 1.6)) });
        shade2(k, 0.7, [{ x: 1430, y: 640, r: 560 }, WIN(600)], { vig: 0.6 });
      });
      quote(k, 'Trong gương có hai người nằm.', -1, { color: COLD, size: 62 });
      return;
    }
    // cận chỗ giữa trong gương: bóng mờ nằm trên gối thêu chim én
    quay(k, [[e2, 900, 640, 1.2], [['e', 3.3], 840, 690, 1.55], ['end', 810, 705, 1.9]], () => {
      guongNhin(k, { toi: 'sit', toiFace: 'shock', bong: 0.42 + 0.06 * Math.sin(T(k) * 1.7), flash: 0.06 });
      shade2(k, 0.5, [{ x: 800, y: 700, r: 560 }], { vig: 0.6 });
    });
    quote(k, 'Chỗ bà chưa bao giờ cho ai nằm.', k.cue('e', 3.35), { color: COLD, size: 58 });
  },
};

export const s02 = {
  vx: 960,
  sfx: [['whoosh', 'a', 0.25], ['drip', ['a', 2.6], 0.35], ['drip', ['a', 3.4], 0.3], ['wind', 'b', 0.2], ['heartbeat', ['q', -0.4], 0.35]],
  draw(k) {
    const a2 = k.cue('a', 2.2);
    if (k.t < a2) { // tôi quay phắt lại: chỗ giữa trống trơn
      quay(k, [['a', 1060, 650, 1.25], [a2, 1170, 660, 1.32]], () => {
        buong(k, { time: 'storm', lamp: false, mua: true, ba: 'quay', goi: { wet: 0.7 } }, () => ch(k, 940, 796, 250, { ...TOI, view: 'side', action: 'sit', face: 'shock', arms: 'chest' }));
        shade2(k, 0.72, [WIN(640), { x: 1240, y: 760, r: 380 }, { x: 940, y: 640, r: 300 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < k.cue('b')) { // cận gối chim én: ướt sũng, mặn mùi nước biển
      quay(k, [[a2, 960, 600, 1.0], ['b', 960, 640, 1.16]], () => { matGoi(k, { wet: 1, drip: true, dent: 0.5 }); shade2(k, 0.55, [{ x: 960, y: 620, r: 720 }], { vig: 0.6 }); });
      quote(k, 'Ướt sũng. Mặn chát mùi nước biển.', k.cue('a', 3.5), { color: COLD, size: 58 });
      return;
    }
    if (k.t < k.cue('c')) { // rạng sáng: lần đầu tiên bà nằm quay mặt ra phía gương
      quay(k, [['b', 960, 540, 1.0], ['c', 950, 600, 1.12]], () => {
        guongNhin(k, { toi: 'sit', toiFace: 'blank', baFace: 'calm', goi: { wet: 0.5 } });
        shade2(k, 0.3, [{ x: 640, y: 380, r: 1000, warm: 1 }], { vig: 0.5 });
      });
      tag(k, 'SÁNG HÔM SAU', 'b');
      return;
    }
    // cận mặt bà nhìn vào gương: "Ông về rồi."
    const [hx, hy] = dauNam(BA_N, 1200, 600, 330);
    quay(k, [['c', hx - 10, hy + 60, 1.75], ['end', hx - 10, hy + 40, 2.1]], () => {
      matNam(k, BA_N, { x: 1200, y: 600, h: 330, face: 'calm', tears: 0.5 * tien(k, k.cue('c'), 2.5), talk: noi(k, k.cue('q'), k.cue('q', 1.1)), kinh: true, bg: '#4a3a28', rot: ROT });
      shade2(k, 0.3, [{ x: hx, y: hy, r: 520, warm: 1 }], { vig: 0.55 });
    });
    quote(k, 'Ông về rồi.', 'q', { color: COLD, size: 66 });
  },
};

// ===================== CHƯƠNG 1: TẤM GƯƠNG BỐN MƯƠI NĂM =====================
export const s03 = {
  vx: 960,
  sfx: [['wind', 'a', 0.2], ['wind', 'c', 0.25]],
  draw(k) {
    const a2 = k.cue('a', 4.6);
    if (k.t < a2) { // làng biển ban ngày: lia từ thuyền trên cát sang nhà bà
      quay(k, [['a', 640, 540, 1.0], [a2, 1150, 560, 1.05]], () => { langBien(k, { time: 'day' }); ngay(k); });
      if (k.t < k.cue('a', 3)) chapter(k, 1, 'Tấm Gương Bốn Mươi Năm');
      tag(k, 'QUẢNG BÌNH · 1999', k.cue('a', 2.6));
      return;
    }
    if (k.t < k.cue('b')) { // tôi mười hai tuổi, xách túi về ở với bà
      const u = tien(k, a2, k.cue('b') - a2, 'linear'), x = lerp(760, 1010, u), o = { view: 'side', action: 'walk' };
      soi(k, x + 70, 660, 1.3, () => {
        langBien(k, { time: 'day' });
        ch(k, x, 905, 250, { ...TOI, ...o, face: 'calm', arms: { r: [[2, 13], [3, 24]] } });
        const hd = tayNg(TOI, x, 905, 250, [3, 24], o); tuiVai(k, hd[0], hd[1], 0.9);
        ngay(k);
      });
      tag(k, 'QUẢNG BÌNH · 1999', -1);
      return;
    }
    if (k.t < k.cue('c')) {
      const b2 = k.cue('b', 3.6);
      if (k.t < b2) quay(k, [['b', 1300, 560, 1.0], [b2, 1300, 600, 1.15]], () => { langBien(k, { time: 'day' }); ngay(k); });
      else quay(k, [[b2, 1300, 700, 1.7], ['c', 1300, 705, 1.85]], () => { langBien(k, { time: 'day' }); ch(k, 1300, 822, 120, { ...BA, face: 'calm', arms: 'chest' }); ngay(k); });
      return;
    }
    // bốn giờ sáng: bà ra bến cá
    const u = tien(k, k.cue('c'), Math.max(1, k.d - k.cue('c')), 'linear'), x = lerp(700, 960, u), o = { view: 'side', action: 'walk' };
    soi(k, x + 30, 660, 1.3, () => {
      langBien(k, { time: 'dawn' });
      for (const [nx, nh] of [[400, 160], [610, 150]]) ch(k, nx, 856, nh, { ...NGU, view: 'side', flip: nx > 500, face: 'calm', vw: 0 });
      denBao(k, 540, 778, 0.55);
      ch(k, x, 905, 300, { ...BA, ...o, face: 'calm', arms: { r: [[4, 12], [-2, 19]] } });
      const hd = tayNg(BA, x, 905, 300, [-2, 19], o); ro(k, hd[0] + 4, hd[1] + 30, 0.55);
      shade2(k, 0.45, [{ x: 1500, y: 560, r: 1100, warm: 1 }, { x: 540, y: 740, r: 220, warm: 1, flicker: 1 }], { vig: 0.55 });
    });
    tag(k, '4 GIỜ SÁNG', 'c');
  },
};

export const s04 = {
  vx: 960,
  sfx: [['chime', ['a', 0.5], 0.25], ['wind', 'b', 0.2], ['creak', 'c', 0.3]],
  draw(k) {
    const a2 = k.cue('a', 3.4);
    if (k.t < a2) { // cận tấm gương khung gỗ mít chạm đôi chim én
      quay(k, [['a', 360, 420, 2.0], [a2, 360, 470, 1.5]], () => {
        buong(k, { time: 'day', lamp: false, guong: { glint: 0.5 + 0.5 * Math.sin(T(k) * 1.4), inside: (kk) => phanChieu(kk, { day: true, ba: false }) } });
        ngayTrong(k, [{ x: 360, y: 420, r: 520 }]);
      });
      return;
    }
    if (k.t < k.cue('b')) { // gương treo trên vách, đối diện cái giường
      quay(k, [[a2, 700, 720, 0.75], ['b', 740, 720, 0.78]], () => { buong(k, { time: 'day', lamp: false, guong: { inside: (kk) => phanChieu(kk, { day: true, ba: false }) } }); ngayTrong(k); });
      return;
    }
    if (k.t < k.cue('c')) { // người già đi qua cửa, nhìn vào, lắc đầu
      const u = tien(k, k.cue('b'), 1.8, 'linear'), stop = u >= 1, sh = stop ? 9 * Math.sin(T(k) * 7) : 0;
      quay(k, [['b', 1180, 690, 1.55], ['c', 1200, 690, 1.62]], () => {
        langBien(k, { time: 'day', boats: false });
        ch(k, lerp(900, 1010, u), 846, 165, { ...NHIEU, view: 'side', action: stop ? 'stand' : 'walk', face: stop ? 'sad' : 'calm', tilt: sh, arms: 'back' });
        ch(k, lerp(1010, 1130, u), 842, 172, { ...LANG_ONG, view: 'side', action: stop ? 'stand' : 'walk', face: stop ? 'angry' : 'calm', tilt: -sh * 0.8, arms: 'back' });
        ngay(k);
      });
      return;
    }
    // bà lau tấm gương, rồi quay lại: "Gương của ông. Ông treo thì để đấy."
    const q = k.cue('q');
    quay(k, [['c', 470, 600, 1.35], ['end', 480, 610, 1.45]], () => {
      buong(k, { time: 'day', lamp: false, guong: { glint: 0.7 } });
      if (k.t < q) {
        const o = { view: 'side', flip: true }, sw = Math.sin(T(k) * 5);
        const [arms, hd] = voi(BA_N, 570, 935, 350, o, [470 + 6 * sw, 756 - 10 * sw]);
        ch(k, 570, 935, 350, { ...BA_N, ...o, face: 'calm', arms });
        choiLong(k, hd[0], hd[1], 440 + 30 * sw, 540 + 50 * Math.sin(T(k) * 2.5));
      } else ch(k, 570, 935, 350, { ...BA_N, view: 'front', face: 'calm', arms: 'chest', talk: noi(k, q, k.cue('end', -0.2)) });
      ngayTrong(k, [{ x: 470, y: 560, r: 500 }]);
    });
    quote(k, 'Gương của ông. Ông treo thì để đấy.', 'q', { color: AMBER, size: 58 });
  },
};

// Hồi tưởng 1959: ông mua gương, tự tay đóng đinh treo; các cụ trong họ bắt gỡ. 1983: biển bão, thuyền không về.
export const s05 = {
  vx: 960,
  sfx: [['knock', ['b', -1.8], 0.35], ['knock', ['b', -1.2], 0.35], ['knock', ['b', -0.6], 0.3], ['wind', 'c', 0.3], ['thunder', ['c', 1.5], 0.4]],
  draw(k) {
    const a2 = lerp(k.cue('a'), k.cue('b'), 0.7);
    if (k.t < a2) { // ông trẻ ôm tấm gương mới mua về, bà trẻ đi bên cạnh
      const u = tien(k, k.cue('a'), a2 - k.cue('a'), 'linear'), x = lerp(820, 1060, u), o = { view: 'side', action: 'walk' };
      soi(k, x - 20, 660, 1.3, () => {
        langBien(k, { time: 'day', boats: false });
        ch(k, x - 170, 905, 315, { ...BA_59, ...o, face: 'happy', arms: 'down' });
        ch(k, x, 905, 345, { ...ONG_59, ...o, face: 'happy', arms: { r: [[6, 12], [12, 18]] } });
        const hd = tayNg(ONG_59, x, 905, 345, [12, 18], o); guong(k, hd[0] + 26, hd[1] + 6, 0.42, { glint: 0.8 });
        ngay(k);
      });
      cold(k, 0.5);
      tag(k, '1959', 'a');
      return;
    }
    if (k.t < k.cue('b')) { // ông tự tay đóng đinh; bà trẻ ôm gương đứng cạnh, cười
      const ph = (k.cue('b') - k.t) / 0.6, hit = Math.abs(Math.sin(ph * Math.PI));
      soi(k, 1110, 690, 1.6, () => {
        vachGo(k);
        const o = { view: 'side', flip: true };
        const [arms, H0] = voi(ONG_59, 1080, 935, 350, o, [972, 762]);
        ch(k, 1080, 935, 350, { ...ONG_59, ...o, face: 'calm', arms });
        P(k.ctx, '#8a8a90', 1.5, () => k.ctx.arc(H0[0] - 78, H0[1] + 16, 6, 0, TAU));
        bua(k, H0[0], H0[1], 0.9, -Math.PI / 2 + 0.75 * hit);
        ch(k, 1260, 935, 320, { ...BA_59, view: 'front', face: 'happy', arms: 'hold' });
        guong(k, 1262, 858, 0.38, { glint: 0.6 });
        ngayTrong(k);
      });
      cold(k, 0.5);
      tag(k, '1959', -1);
      return;
    }
    const q = k.cue('q');
    if (k.t < q) { // các cụ trong họ chỉ tay bắt gỡ, ông chỉ cười
      soi(k, 600, 650, 1.15, () => {
        buong(k, { time: 'day', lamp: false });
        ch(k, 515, 935, 320, { ...CU_ONG, view: 'side', flip: true, face: 'angry', arms: 'point', talk: 0.5 });
        ch(k, 700, 935, 305, { ...CU_BA, view: 'side', flip: true, face: 'angry', arms: 'back' });
        ch(k, 920, 935, 345, { ...ONG_59, view: 'front', face: 'happy', arms: 'down' });
        ngayTrong(k);
      });
      cold(k, 0.5);
      return;
    }
    const c2 = k.cue('c', 2.8);
    if (k.t < k.cue('c')) { // "Treo đấy để sáng nào mở mắt, tôi cũng thấy mặt vợ tôi."
      quay(k, [['q', 1000, 650, 1.6], ['c', 1000, 655, 1.75]], () => {
        buong(k, { time: 'day', lamp: false });
        ch(k, 920, 935, 345, { ...ONG_59, view: 'front', face: 'happy', look: 0.5, talk: noi(k, q, k.cue('c', -0.2)) });
        ch(k, 1110, 935, 320, { ...BA_59, view: 'side', flip: true, face: 'happy', arms: 'chest', tilt: -6 });
        ngayTrong(k);
      });
      cold(k, 0.5);
      quote(k, 'Treo đấy để sáng nào mở mắt, tôi cũng thấy mặt vợ tôi.', 'q', { color: AMBER, size: 54 });
      return;
    }
    if (k.t < c2) { // 1983: biển bão, thuyền nhỏ dần
      const b = bienBao(k, { boat: tien(k, k.cue('c', 0.3), c2 - k.cue('c'), 'in'), flash: chop(k, k.cue('c', 1.4)) });
      shade(k, 0.4, [{ x: b.x, y: b.y, r: 90 + 260 * b.s, warm: 1, flicker: 1 }, { x: 960, y: 300, r: 900 }], { vig: 0.6 });
      cold(k, 0.55);
      k.flash(k.cue('c', 1.4), 0.6, '210,225,250');
      tag(k, '1983', 'c');
      return;
    }
    // Tấm gương vẫn ở đấy
    quay(k, [[c2, 360, 470, 1.55], ['end', 360, 470, 1.75]], () => { buong(k, { time: 'night', lamp: false, guong: { glint: 0.4 } }); shade2(k, 0.7, [{ x: 360, y: 470, r: 460 }], { vig: 0.6 }); });
  },
};

// Mẹ kể: ông bà giận nhau, bà quay vào vách; ông ngồi mép giường nhìn gương; bà bật cười (không lộ vì sao).
export const s05b = {
  vx: 960,
  sfx: [['creak', ['a', 0.6], 0.3], ['wind', 'c', 0.2]],
  draw(k) {
    if (k.t < k.cue('b')) { // bà giận, lên giường nằm quay mặt vào vách
      quay(k, [['a', 1460, 690, 1.25], ['b', 1490, 695, 1.42]], () => { buong(k, { time: 'night', ba: 'quay', baHair: '#2a2018' }); dem(k, 0.64, [{ x: 1450, y: 680, r: 440, warm: 1 }]); });
      cold(k, 0.35);
      return;
    }
    const b2 = k.cue('b', 3.3);
    if (k.t < b2) { // ông không dỗ, chỉ ngồi ở mép giường nhìn vào tấm gương
      quay(k, [['b', 790, 720, 0.76], [b2, 820, 720, 0.8]], () => {
        buong(k, { time: 'night', ba: 'quay', baHair: '#2a2018', guong: { glint: 0.6 } }, () => ch(k, 1100, 796, 330, { ...ONG, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'down' }));
        dem(k, 0.6, [{ x: 360, y: 470, r: 380 }, { x: 1240, y: 640, r: 320, warm: 1 }]);
      });
      cold(k, 0.35);
      return;
    }
    if (k.t < k.cue('c')) { // một lúc sau, tự nhiên bà bật cười (vai rung)
      const turn = k.t > b2 + 1.6;
      quay(k, [[b2, 1290, 690, 1.38], ['c', 1305, 690, 1.46]], () => {
        buong(k, { time: 'night', ba: 'quay', baHair: '#2a2018', shake: tien(k, b2 + 1.0, 0.5) }, () => ch(k, 1100, 796, 330, { ...ONG, view: 'side', flip: !turn, action: 'sit', face: turn ? 'happy' : 'calm', arms: 'down' }));
        dem(k, 0.6, [{ x: 1400, y: 680, r: 460, warm: 1 }]);
      });
      cold(k, 0.35);
      return;
    }
    const c2 = k.cue('c', 1.8);
    if (k.t < c2) { // mẹ hồi nhỏ đứng nhìn, không hiểu vì sao
      soi(k, 780, 650, 1.35, () => { buong(k, { time: 'night' }); ch(k, 800, 935, 230, { ...ME_NHO, view: 'front', face: 'calm', tilt: 8, look: 0.6, arms: 'chest' }); dem(k, 0.6, [{ x: 800, y: 700, r: 360, warm: 1 }]); });
      cold(k, 0.35);
      return;
    }
    // chưa lần nào giận nhau quá một đêm: sáng ra ông bà lại cùng nhau ra biển
    const u = tien(k, c2, Math.max(1, k.d - c2), 'linear'), x = lerp(760, 940, u), o = { view: 'side', action: 'walk' };
    soi(k, x - 60, 660, 1.35, () => {
      langBien(k, { time: 'dawn' });
      ch(k, x - 150, 905, 310, { ...BA_70, ...o, face: 'happy', look: 0.5 });
      ch(k, x, 905, 340, { ...ONG, ...o, face: 'calm', arms: 'down' });
      shade2(k, 0.35, [{ x: 1500, y: 560, r: 1200, warm: 1 }], { vig: 0.5 });
    });
    cold(k, 0.35);
  },
};

// Lệ ngủ: tôi ngoài, bà sát vách, chỗ giữa để trống có gối thêu chim én.
export const s06 = {
  vx: 960,
  sfx: [['creak', ['a', 0.3], 0.25], ['wind', 'c', 0.2]],
  draw(k) {
    if (k.t < k.cue('b')) { // lia từ chỗ tôi qua chỗ giữa tới chỗ bà
      quay(k, [['a', 1000, 670, 1.15], [['a', 2.6], 1000, 670, 1.15], [['a', 4.4], 1440, 670, 1.15], ['b', 1450, 672, 1.18]], () => { buong(k, { time: 'night', toi: 'lie', toiFace: 'calm', ba: 'quay' }); dem(k, 0.62, [{ x: 1240, y: 700, r: 520, warm: 1 }]); });
      return;
    }
    if (k.t < k.cue('c')) { // gối thêu đôi chim én — tối nào bà cũng vỗ cho phồng
      const pat = Math.max(0, Math.sin((k.t - k.cue('b')) * 7));
      quay(k, [['b', 1290, 690, 1.55], ['c', 1280, 700, 1.7]], () => {
        buong(k, { time: 'night', toi: 'lie', toiFace: 'calm', goi: { dent: 0.35 * pat } }, () => {
          const o = { view: 'side', flip: true, action: 'sit' };
          const [arms] = voi(BA_N, 1400, 796, 320, o, [1312, 752 - 24 * (1 - pat)], [1290, 758 - 18 * (1 - pat)]);
          ch(k, 1400, 796, 320, { ...BA_N, ...o, face: 'calm', arms });
        });
        dem(k, 0.6, [{ x: 1290, y: 700, r: 440, warm: 1 }]);
      });
      return;
    }
    // bà dặn: "Chỗ giữa là chỗ của ông."
    quay(k, [['c', 1225, 665, 1.3], ['end', 1230, 670, 1.4]], () => {
      buong(k, { time: 'night' }, () => {
        ch(k, 1040, 796, 250, { ...TOI, view: 'side', action: 'sit', face: 'calm', arms: 'chest' });
        ch(k, 1420, 796, 320, { ...BA_N, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'down', talk: noi(k, k.cue('q', -1.2), k.cue('end', -0.2), 0.5) });
      });
      dem(k, 0.6, [{ x: 1230, y: 640, r: 540, warm: 1 }]);
    });
    quote(k, 'Chỗ giữa là chỗ của ông.', 'q', { color: AMBER, size: 62 });
  },
};

// Bà luôn nằm quay vào vách; gương đối diện chỉ thấy lưng bà; "ngủ đi" hai lần.
export const s07 = {
  vx: 960,
  sfx: [['creak', 'a', 0.25], ['wind', 'b', 0.2], ['click', ['end', 0.1], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) { // cận bà nằm quay mặt vào vách
      quay(k, [['a', 1490, 700, 1.6], ['b', 1500, 705, 1.75]], () => { buong(k, { time: 'night', toi: 'lie', ba: 'quay' }); dem(k, 0.64, [{ x: 1460, y: 680, r: 460, warm: 1 }]); });
      return;
    }
    if (k.t < k.cue('c')) { // từ trong gương nhìn ra: chỉ thấy lưng bà
      quay(k, [['b', 960, 540, 1.0], ['c', 980, 590, 1.15]], () => { guongNhin(k, { toi: 'lie', lamp: true }); shade2(k, 0.42, [{ x: 700, y: 600, r: 900, warm: 1 }], { vig: 0.55 }); });
      return;
    }
    const c2 = k.cue('c', 3.7);
    if (k.t < c2) { // "Ngủ đi." — một lần cho tôi
      quay(k, [['c', 1010, 670, 1.15], [c2, 1030, 675, 1.22]], () => { buong(k, { time: 'night', toi: 'lie', toiFace: 'calm', ba: 'quay' }); dem(k, 0.62, [{ x: 1000, y: 700, r: 460, warm: 1 }]); });
      quote(k, 'Ngủ đi.', k.cue('c', 2.0), { color: PAPER, size: 62 });
      return;
    }
    // "Ngủ đi." — một lần cho chỗ giữa; rồi đèn tắt
    const off = tien(k, k.cue('end', 0.1), 0.5, 'out');
    quay(k, [[c2, 960, 620, 1.0], ['end', 960, 650, 1.12]], () => { matGoi(k, {}); shade2(k, lerp(0.5, 0.88, off), [{ x: 420, y: 520, r: lerp(900, 260, off), warm: 1, flicker: 1 }], { vig: 0.6 }); });
    quote(k, 'Ngủ đi.', c2, { color: COLD, size: 62 });
  },
};

// Đài bán dẫn: tối nào bà cũng nghe dự báo thời tiết; tôi khóc, bà vỗ chân tôi mà không quay sang.
export const s07b = {
  vx: 960,
  sfx: [['click', ['a', 0.2], 0.3], ['click', ['b', 0.4], 0.35], ['wind', 'c', 0.2]],
  draw(k) {
    const a2 = k.cue('a', 3.3);
    if (k.t < a2) { // cận cái đài bán dẫn cũ đang mở
      quay(k, [['a', 960, 600, 1.0], [a2, 960, 620, 1.15]], () => {
        const { ctx } = k; ctx.fillStyle = '#20160e'; ctx.fillRect(-300, -300, 2520, 1700);
        P(ctx, '#3e2818', 3, () => ctx.rect(-300, 676, 2520, 26));
        P(ctx, '#8a7650', 0, () => ctx.rect(-300, 702, 2520, 1000)); ctx.strokeStyle = 'rgba(60,44,24,0.35)'; ctx.lineWidth = 2; for (let y = 712; y < 1400; y += 18) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(2220, y); ctx.stroke(); }
        oil(k, 600, 770, 1.1);
        dai(k, 1000, 790, 1.9, { on: 1 });
        shade2(k, 0.5, [{ x: 600, y: 640, r: 760, warm: 1, flicker: 1 }, { x: 1060, y: 590, r: 260, warm: 1 }], { vig: 0.6 });
      });
      return;
    }
    if (k.t < k.cue('b')) { // bà ngồi mép giường nghe đài, ngoài cửa sổ trời trong vắt
      quay(k, [[a2, 1270, 610, 1.22], ['b', 1300, 620, 1.3]], () => {
        buong(k, { time: 'night', troi: 'sao' }, () => { dai(k, 1385, 796, 0.5, { on: 1 }); ch(k, 1510, 796, 320, { ...BA_N, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'down', look: -0.3 }); });
        dem(k, 0.62, [{ x: 1440, y: 660, r: 420, warm: 1 }, WIN(300)]);
      });
      return;
    }
    if (k.t < k.cue('c')) { // tin áp thấp: bà tắt đài, ngồi im rất lâu
      const on = 1 - tien(k, k.cue('b', 0.4), 0.3);
      quay(k, [['b', 1450, 640, 1.75], ['c', 1470, 630, 2.0]], () => {
        buong(k, { time: 'night', troi: 'sao' }, () => { dai(k, 1385, 796, 0.5, { on }); ch(k, 1510, 796, 320, { ...BA_N, view: 'side', flip: true, action: 'sit', face: on > 0.5 ? 'calm' : 'blank', arms: 'down' }); });
        dem(k, 0.66, [{ x: 1470, y: 640, r: 380, warm: 1 }]);
      });
      return;
    }
    const c2 = k.cue('c', 3.2);
    if (k.t < c2) { // tôi nhớ bố mẹ, nằm khóc
      const [hx, hy] = dauNam(TOI, 1150, 600, 260);
      quay(k, [['c', hx - 10, hy + 60, 1.8], [c2, hx - 10, hy + 50, 2.05]], () => {
        matNam(k, TOI, { x: 1150, y: 600, h: 260, face: 'cry', tears: 0.4 + 0.6 * tien(k, k.cue('c'), 1.5), blanket: '#5a4a5a', bg: '#1e1610', rot: ROT });
        shade2(k, 0.62, [{ x: hx - 200, y: hy - 100, r: 560, warm: 1, flicker: 1 }], { vig: 0.6 });
      });
      return;
    }
    // cận cảnh: bà không quay sang, chỉ đưa một tay ra sau lưng vỗ vỗ vào chân tôi (nhịp vỗ: nhấc nhanh, áp xuống, nghỉ)
    const ph = ((k.t - c2) * 1.3) % 1, pat = ph < 0.45 ? Math.sin((ph / 0.45) * Math.PI) : 0;
    quay(k, [[c2, 990, 575, 1.3], ['end', 1000, 580, 1.42]], () => {
      chanTay(k, pat, { skin: BA.skin });
      shade2(k, 0.5, [{ x: 1060, y: 520, r: 760, warm: 1, flicker: 1 }], { vig: 0.6 });
    });
  },
};

// Biến cố đầu tiên: tôi lăn vào chỗ giữa; bà bật dậy kéo ra, quát; rồi ngồi vuốt gối đến gần sáng.
export const s08 = {
  vx: 960,
  sfx: [['creak', ['a', 3.2], 0.35], ['creak', 'b', 0.4], ['heartbeat', ['b', 1.0], 0.3], ['stinger', 'q', 0.4], ['wind', 'c', 0.2]],
  draw(k) {
    if (k.t < k.cue('b')) { // đêm nóng: tôi ngủ say, lăn vào chỗ giữa
      const u = tien(k, k.cue('a', 3.1), 1.3), tx = lerp(TOI_N.x, 1380, u), ty = TOI_N.y - 16 * Math.sin(Math.PI * u);
      quay(k, [['a', 1120, 670, 1.15], [['a', 3.1], 1120, 670, 1.15], ['b', 1300, 670, 1.15]], () => {
        buong(k, { time: 'night', troi: 'sao', toi: 'lie', toiX: tx, toiY: ty, ba: 'quay' });
        dem(k, 0.64, [{ x: tx - 120, y: 720, r: 440, warm: 1 }]);
      });
      tag(k, 'ĐẦU THÁNG CHÍN ÂM LỊCH', 'a');
      return;
    }
    const q = k.cue('q');
    if (k.t < q) { // bà bật dậy, kéo tôi ra, tay run bần bật
      const u = tien(k, k.cue('b', 0.8), 1.3), tx = lerp(1380, TOI_N.x, u), jit = Math.sin(T(k) * 47) * 3;
      quay(k, [['b', 1330, 660, 1.2], [q, 1250, 660, 1.22]], () => {
        buong(k, { time: 'night', troi: 'sao', toi: 'lie', toiX: tx, toiFace: k.t > k.cue('b', 0.6) ? 'shock' : 'sleep' }, () => {
          const o = { view: 'side', flip: true, action: 'sit', lean: -6 }, bx = 1480 + jit;
          const [arms] = voi(BA_N, bx, 796, 320, o, [tx - 40, 752], [tx - 10, 760]);
          ch(k, bx, 796, 320, { ...BA_N, ...o, face: 'fear', arms });
        });
        dem(k, 0.62, [{ x: 1300, y: 680, r: 520, warm: 1 }]);
      });
      return;
    }
    if (k.t < k.cue('c')) { // cận mặt bà: "Không phải chỗ của con!"
      const jit = Math.sin(T(k) * 41) * 3;
      soi(k, 1452 + jit, 650, 2.3, () => {
        buong(k, { time: 'night' }, () => ch(k, 1450 + jit, 796, 320, { ...BA_N, view: 'front', action: 'sit', face: 'angry', arms: 'chest', talk: noi(k, q, k.cue('c', -0.2), 0.7) }));
        dem(k, 0.6, [{ x: 1450, y: 620, r: 420, warm: 1 }]);
      });
      quote(k, 'Không phải chỗ của con!', 'q', { color: COLD, size: 66 });
      return;
    }
    const c2 = k.cue('c', 3.1);
    if (k.t < c2) { // bà ngồi vuốt cái gối, như vuốt lưng một người
      const sw = Math.sin(T(k) * 1.6);
      quay(k, [['c', 1310, 690, 1.6], [c2, 1300, 700, 1.72]], () => {
        buong(k, { time: 'night', toi: 'lie', toiFace: 'sleep' }, () => {
          const o = { view: 'side', flip: true, action: 'sit' };
          const [arms] = voi(BA_N, 1400, 796, 320, o, [1296 + 30 * sw, 752], [1270 + 30 * sw, 758]);
          ch(k, 1400, 796, 320, { ...BA_N, ...o, face: 'sad', arms });
        });
        dem(k, 0.66, [{ x: 1300, y: 700, r: 400, warm: 1 }]);
      });
      return;
    }
    // đến gần sáng: cửa sổ hửng, bà vẫn ngồi vuốt gối
    const sw = Math.sin(T(k) * 1.6);
    quay(k, [[c2, 1180, 670, 1.05], ['end', 1200, 670, 1.1]], () => {
      buong(k, { time: 'dawn', troi: 'sang', lamp: true, toi: 'lie', toiFace: 'calm' }, () => {
        const o = { view: 'side', flip: true, action: 'sit' };
        const [arms] = voi(BA_N, 1400, 796, 320, o, [1296 + 30 * sw, 752], [1270 + 30 * sw, 758]);
        ch(k, 1400, 796, 320, { ...BA_N, ...o, face: 'sad', arms });
      });
      shade2(k, 0.5, [LAMP, WIN(700)], { vig: 0.55 });
    });
  },
};

// ===================== CHƯƠNG 2: CHỖ GIỮA =====================
export const s09 = {
  vx: 960,
  sfx: [['wind', 'a', 0.2], ['heartbeat', ['b', 1.4], 0.3], ['creak', 'c', 0.25]],
  draw(k) {
    if (k.t < k.cue('a', 3)) chapter(k, 2, 'Chỗ Giữa');
    if (k.t < k.cue('b')) { // sau đêm ấy, tôi để ý nhiều thứ hơn
      quay(k, [['a', 1090, 660, 1.25], ['b', 1110, 665, 1.32]], () => {
        buong(k, { time: 'dawn', troi: 'sang' }, () => ch(k, 960, 796, 250, { ...TOI, view: 'side', action: 'sit', face: 'blank', arms: 'chest', look: 0.3 }));
        shade2(k, 0.38, [WIN(900), { x: 1240, y: 740, r: 300 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // gối ở chỗ giữa lõm xuống, như có người vừa gối đầu
      quay(k, [['b', 960, 600, 1.0], ['c', 960, 640, 1.18]], () => { matGoi(k, { dent: tien(k, k.cue('b', 1.2), 1.6) }); shade2(k, 0.36, [{ x: 640, y: 300, r: 1100 }], { vig: 0.55 }); });
      return;
    }
    const c2 = k.cue('c', 4.6);
    if (k.t < c2) { // dưới chân giường: mấy hạt cát biển
      quay(k, [['c', 980, 640, 1.0], [c2, 990, 700, 1.25]], () => { catDuoi(k); shade2(k, 0.35, [{ x: 980, y: 760, r: 620 }], { vig: 0.55 }); });
      return;
    }
    // bà nhìn, rồi lặng lẽ quét đi
    const sw = Math.sin(T(k) * 4), o = { view: 'side', flip: true };
    quay(k, [[c2, 990, 700, 1.3], ['end', 1000, 700, 1.36]], () => {
      buong(k, { time: 'day', lamp: false });
      const [arms, hd, hd2] = voi(BA_N, 1020, 935, 330, o, [985, 852], [975, 832]);
      ch(k, 1020, 935, 330, { ...BA_N, ...o, face: 'blank', arms, look: 0.4 });
      broom(k, (hd[0] + hd2[0]) / 2, (hd[1] + hd2[1]) / 2, 0.58, 0.55 + 0.16 * sw);
      ngayTrong(k);
    });
  },
};

// Đêm lạnh: bà thì thầm về phía chỗ giữa; sáng ra mép chăn gấp phủ lên gối giữa.
export const s09b = {
  vx: 960,
  sfx: [['wind', 'a', 0.4], ['wind', ['a', 2.4], 0.3], ['heartbeat', ['q', -0.2], 0.3], ['wind', 'c', 0.15]],
  draw(k) {
    if (k.t < k.cue('b')) { // tỉnh giấc vì lạnh: gió biển lùa qua khe cửa
      const [hx, hy] = dauNam(TOI, 1150, 600, 260), jit = Math.sin(T(k) * 37) * 1.5;
      quay(k, [['a', hx - 10, hy + 70, 1.55], ['b', hx - 10, hy + 50, 1.8]], () => {
        k.group({ x: jit, y: 0 }, () => matNam(k, TOI, { x: 1150, y: 600, h: 260, face: k.t > k.cue('a', 0.8) ? 'fear' : 'sleep', blanket: '#5a4a5a', bg: '#141018', rot: ROT }));
        gioLua(k, 1, 300, 520);
        shade2(k, 0.72, [{ x: hx + 160, y: hy - 60, r: 520 }], { vig: 0.62 });
      });
      return;
    }
    if (k.t < k.cue('c')) { // trong bóng tối, bà thì thầm về phía chỗ giữa
      quay(k, [['b', 1380, 690, 1.7], ['c', 1360, 700, 1.9]], () => {
        buong(k, { time: 'night', lamp: false, net: 1, troi: 'sao', ba: 'quay' });
        shade2(k, 0.8, [{ x: 1330, y: 700, r: 360 }, WIN(420)], { vig: 0.62 });
      });
      quote(k, 'Ông có lạnh không.', 'q', { color: COLD, size: 62 });
      return;
    }
    const c2 = k.cue('c', 3.4);
    if (k.t < c2) { // sáng ra: mép chăn ở chỗ giữa được gấp lại gọn gàng, phủ lên gối
      quay(k, [['c', 1150, 670, 1.25], [c2, 1180, 675, 1.35]], () => {
        buong(k, { time: 'dawn', troi: 'sang' }, () => { chanGap(k, 1240, 812, 0.72); ch(k, 960, 796, 250, { ...TOI, view: 'side', action: 'sit', face: 'fear', arms: 'chest' }); });
        shade2(k, 0.36, [WIN(900), { x: 1240, y: 760, r: 320 }], { vig: 0.55 });
      });
      return;
    }
    quay(k, [[c2, 960, 620, 1.05], ['end', 960, 650, 1.2]], () => { matGoi(k, { chan: 1, dent: 0.3 }); shade2(k, 0.36, [{ x: 640, y: 300, r: 1100 }], { vig: 0.55 }); });
  },
};

// Ban ngày bà nướng cá, kể chuyện, cười to; tối vỗ gối thì mặt khác đi; nhìn ra cửa như đợi ai về muộn.
export const s10 = {
  vx: 960,
  sfx: [['wind', 'a', 0.2], ['tick', 'b', 0.2], ['wind', 'c', 0.3], ['owl', ['c', 0.5], 0.25]],
  draw(k) {
    const a2 = k.cue('a', 4.6);
    if (k.t < k.cue('b')) { // bà nướng cá cho lũ trẻ trong xóm, kể chuyện cá voi, cười rất to
      const ke = k.t >= a2, w = Math.sin(T(k) * 3);
      quay(k, ke ? [[a2, 990, 680, 1.55], ['b', 1000, 680, 1.65]] : [['a', 960, 680, 1.32], [a2, 970, 680, 1.4]], () => {
        langBien(k, { time: 'day', boats: false });
        hearth(k, 980, 905, 0.42, 1);
        caNuong(k, 980, 905, 0.5);
        ch(k, 720, 905, 230, { ...TRE2, view: 'side', action: 'sit', face: ke ? 'happy' : 'calm' });
        ch(k, 835, 905, 250, { ...TOI, view: 'side', action: 'sit', face: ke ? 'happy' : 'calm', arms: 'chest' });
        ch(k, 900, 880, 235, { ...TRE1, view: 'front', action: 'sit', face: 'happy', vw: 0.5 });
        ch(k, 1140, 905, 320, { ...BA, view: 'side', flip: true, action: 'kneel', face: 'happy', talk: ke ? 0.6 : 0, arms: ke ? (w > 0 ? 'raise' : 'wave') : 'hold' });
        ngay(k, 0.18);
      });
      return;
    }
    if (k.t < k.cue('c')) { // buổi tối bà vỗ cái gối thêu chim én, mặt khác đi
      const pat = Math.max(0, Math.sin((k.t - k.cue('b')) * 6)), sad = k.t > k.cue('b', 1.6);
      quay(k, [['b', 1330, 670, 1.6], ['c', 1370, 650, 2.0]], () => {
        buong(k, { time: 'night', goi: { dent: 0.3 * pat } }, () => {
          const o = { view: 'side', flip: true, action: 'sit' };
          const [arms] = voi(BA_N, 1400, 796, 320, o, [1312, 752 - 24 * (1 - pat)]);
          ch(k, 1400, 796, 320, { ...BA_N, ...o, face: sad ? 'sad' : 'calm', arms });
        });
        dem(k, 0.64, [{ x: 1380, y: 650, r: 400, warm: 1 }]);
      });
      return;
    }
    // như người đang đợi ai về muộn: bà đứng ở cửa nhìn ra bóng tối
    soi(k, 1300, 720, 2.0, () => {
      langBien(k, { time: 'night', boats: false });
      const { ctx } = k; P(ctx, '#d89848', 3, () => ctx.rect(1250, 690, 100, 130)); for (const wx of [1100, 1410]) P(ctx, '#b88040', 3, () => ctx.rect(wx, 670, 90, 70));
      ch(k, 1300, 822, 122, { ...BA_N, view: 'front', face: 'sad', arms: 'chest' });
      shade2(k, 0.74, [{ x: 1300, y: 740, r: 280, warm: 1, flicker: 1 }, { x: 1300, y: 300, r: 800 }], { vig: 0.6 });
    });
  },
};
