// Hình cuối chương 2 "Câu sau trong bụi tre" + chương 3 "Tiếng lội nước" (s09–s18) — Huýt Sáo Ban Đêm.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (phóng 1,2 → thấy ~900px).
// Mọi cảnh đặt vx: 960 và tự đặt máy quay bằng soi()/quay(): phụ đề cứng ở y ≈ 975–1035 của dải hình, nên người / đồ vật chính
// luôn được soi lên trên. Phông cached() chỉ rộng 1920×1080 → soi() khoá khung trong thế giới (không lộ mép).
// Luật hình: KHÔNG ma, KHÔNG bóng người trong bụi tre hay dưới nước; tiếng lội nước = chỉ có gợn nước. Ông Út không xuất hiện.
// Hành động bằng tay (đặt đũa, khum đèn, vặn bấc, nắm đèn pin) → cắt cận tayCan.
import { shade, quote, tag, chapter } from '/channel/nhan-gian.js';
import { mam } from '/channel/nhan-gian-babi.js';
import { ngoXom } from '/channel/nhan-gian-magiau.js';
import { cached } from '/channel/nhan-gian-hd.js';
import {
  AMBER, COLD, TOI_10, ONG, BO, ME, ONG_CUU,
  ch, black, zoom, P, dk, tayCan,
  aoNha, AO, AO_DEN, aoTre, TRE, TRE_DEN, buongOng, BUONG, BUONG_DEN, gianGiua, GIAN, GIAN_DEN,
  benDo, doNgang, sao, denHK, denPin, chongBat, namQuay2,
} from './chung.js';

// ---------- hàm phụ ----------
const TAU = Math.PI * 2, LINE = '#2c1f17';
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
const R = (k, i) => k.rand(Math.abs(Math.round(i)) + 11);
const cu = (k, c) => (Array.isArray(c) ? k.cue(c[0], c[1]) : k.cue(c));
// Tiến độ theo thời gian thật (giây trong cảnh).
const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - t0) / Math.max(0.01, dur)));
// Nhép miệng trong khoảng [t0, t1].
const noi = (k, t0, t1, a = 0.55) => (k.t > t0 && k.t < t1 ? a : 0);
// Mốc chia giữa hai cue (theo tỉ lệ, để khớp giọng thật dù nhanh hay chậm).
const moc = (k, c1, c2, f) => { const a = cu(k, c1), b = cu(k, c2); return a + (b - a) * f; };
const mo = (k, px, fn) => { const { ctx } = k; ctx.save(); ctx.filter = `blur(${px}px)`; fn(); ctx.restore(); };
const hx = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a, b, p) => '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * cl(p)).toString(16).padStart(2, '0')).join('');

// ---------- máy quay (theo 172/178, khoá trong thế giới 1920×1080) ----------
// soi(k, x, y, s, fn): điểm thế giới (x, y) ra giữa dải hình, phóng s ≥ 1 (thấy x ± 450/s, y ± 540/s).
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

// ---------- cận mặt (theo mat() tập 142/172) ----------
const KR = { man: 21, woman: 20.5, kid: 22, old: 20 };
// mat(k, preset, o): o.bg(k) phông (vẽ nhoè), o.view/flip/face/look/talk/tilt/tears, o.dx lệch ngang, o.z độ phóng, o.cy tâm phóng,
// o.chum môi chụm huýt sáo, o.hoi hơi thở trắng (ngoài trời rét), o.a / o.lights ánh sáng.
function mat(k, pre, o = {}) {
  if (o.bg) mo(k, o.blur ?? 9, () => o.bg(k)); else black(k, '#141019');
  if (o.dim) { k.ctx.fillStyle = `rgba(8,8,12,${o.dim})`; k.ctx.fillRect(-300, -300, 2520, 1680); }
  let info;
  zoom(k, 960, o.cy ?? 430, o.z ?? 2.3, () => {
    info = ch(k, 960 + (o.dx ?? 0), 860, 560, { ...pre, view: o.view ?? 'front', flip: o.flip, arms: o.arms ?? 'chest', face: o.face ?? 'calm', tears: o.tears ?? 0, talk: o.talk ?? 0, look: o.look ?? 0, tilt: o.tilt ?? 0, shadow: false });
    if (o.chum) chum(k, info, pre, o);
  });
  shade(k, o.a ?? 0.45, o.lights ?? [{ x: 960, y: 450, r: 760, warm: o.warm ?? 1, flicker: o.flicker ?? 0 }], { vig: 0.6 });
  return info;
}
// Môi chụm huýt sáo (vẽ đè lên miệng búp bê, trong cùng khung phóng với ch()). + hơi thở trắng bay ra nếu o.hoi.
function chum(k, info, pre, o) {
  const { ctx } = k, Rr = KR[pre.kind ?? 'man'] * info.s, side = o.view === 'side', dir = o.flip ? -1 : 1, lw = 1.15 * info.s;
  const [hx0, hy0] = info.head, mx = side ? hx0 + dir * Rr * 0.71 : hx0, my = hy0 + Rr * 0.55;
  const sk = hx(pre.skin ?? '#ecc8a4').map((v) => Math.round(v * (side ? 0.97 : 0.99)));
  const g = ctx.createRadialGradient(mx, my, 0, mx, my, Rr * 0.19);
  g.addColorStop(0, `rgb(${sk.join(',')})`); g.addColorStop(0.62, `rgb(${sk.join(',')})`); g.addColorStop(1, `rgba(${sk.join(',')},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, Rr * 0.19, 0, TAU); ctx.fill(); // xoá nét miệng cũ
  if (side) {
    P(ctx, '#b06a5c', lw, () => ctx.ellipse(mx + dir * Rr * 0.05, my, Rr * 0.07, Rr * 0.085, 0, 0, TAU), LINE);
    P(ctx, '#3a1612', 0, () => ctx.ellipse(mx + dir * Rr * 0.1, my + Rr * 0.004, Rr * 0.016, Rr * 0.03, 0, 0, TAU));
  } else {
    P(ctx, '#b06a5c', lw, () => ctx.ellipse(mx, my, Rr * 0.088, Rr * 0.078, 0, 0, TAU), LINE);
    P(ctx, '#3a1612', 0, () => ctx.ellipse(mx, my + Rr * 0.006, Rr * 0.034, Rr * 0.03, 0, 0, TAU));
    P(ctx, 'rgba(255,230,220,0.35)', 0, () => ctx.ellipse(mx - Rr * 0.03, my - Rr * 0.045, Rr * 0.03, Rr * 0.012, 0, 0, TAU));
  }
  if (o.hoi) hoi(k, mx + dir * Rr * (side ? 0.14 : 0), my, info.s / 6.7, side ? dir : 0, o.hoi);
}
// Hơi thở trắng trong đêm rét: các cụm hơi bay ra từ (x, y) theo hướng dir (0 = bay thẳng về phía người xem, toả lên).
function hoi(k, x, y, s, dir, a = 1) {
  const { ctx } = k, t = k.gt ?? 0;
  ctx.save();
  for (let i = 0; i < 5; i++) {
    const u = (t * 0.45 + i / 5) % 1, r = (6 + u * 34) * s;
    const px = x + (dir ? dir * (8 + u * 170) : Math.sin(i * 2.1) * u * 60) * s, py = y - u * (dir ? 46 : 120) * s + Math.sin(t * 1.7 + i * 2) * 5 * s;
    ctx.fillStyle = `rgba(228,234,240,${0.11 * a * Math.sin(u * Math.PI)})`;
    ctx.beginPath(); ctx.ellipse(px, py, r * 1.35, r * 0.75, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

// ---------- bàn tay ----------
// tayGrip: bàn tay nắm, điểm nắm tại (gx, gy) (o.gp = toạ độ điểm nắm trong khung bàn tay, mặc định giữa ngón cái và ngón trỏ),
// hướng ang (rad), cẳng tay dài len. Trả cổ tay [x, y].
function tayGrip(k, gx, gy, ang, len, o = {}) {
  const u = (o.w ?? 60) / 60, c = Math.cos(ang), s = Math.sin(ang), [lx, ly0] = o.gp ?? [95, 42], ly = o.mirror ? -ly0 : ly0;
  const wx = gx - (lx * c - ly * s) * u, wy = gy - (lx * s + ly * c) * u;
  tayCan(k, wx - c * len, wy - s * len, wx, wy, { ...o, pose: o.pose ?? 'grip' });
  return [wx, wy];
}
// Bàn tay già khum một bên bóng đèn (side −1 trái, 1 phải). (lx, ly) đáy đèn, s cỡ đèn.
function khum(k, lx, ly, s, side, run = 0) {
  const ang = side < 0 ? -1.13 : Math.PI + 1.13, j = run * Math.sin((k.gt ?? 0) * 29 + side * 2) * 1.6;
  const wx = lx + side * 112 * s + j, wy = ly - 66 * s, L = 560 * s;
  tayCan(k, wx - Math.cos(ang) * L, wy - Math.sin(ang) * L, wx, wy, { w: 50 * s, skin: ONG.skin, sleeve: ONG.top, cuff: 62, old: true, pose: 'flat', mirror: side > 0, taper: 1.3 });
}
// Bàn tay phải vặn núm bấc (núm ở x + 40·s, y − 100·s). p 0..1 tiến độ vặn (cổ tay xoay nhẹ).
function vanBac(k, lx, ly, s, p) {
  const ang = -2.95 + 0.08 * Math.sin(p * Math.PI * 3) * (p < 1 ? 1 : 0), kx = lx + 40 * s, ky = ly - 100 * s, { ctx } = k;
  tayGrip(k, kx + 8 * s, ky, ang, 560 * s, { w: 46 * s, skin: ONG.skin, sleeve: ONG.top, cuff: 62, old: true, gp: [118, 22], taper: 1.25 });
  P(ctx, '#c49a48', 2.2 * s, () => ctx.ellipse(kx, ky, 11 * s, 11 * s, 0, 0, TAU)); // núm vặn bấc (xoay theo tay)
  const ra = p * 4; ctx.strokeStyle = '#5a4020'; ctx.lineWidth = 2.5 * s; ctx.beginPath(); ctx.moveTo(kx - Math.cos(ra) * 8 * s, ky - Math.sin(ra) * 8 * s); ctx.lineTo(kx + Math.cos(ra) * 8 * s, ky + Math.sin(ra) * 8 * s); ctx.stroke();
}
// Cận ngọn đèn trên bậu cửa sổ buồng ông (nhìn từ sau lưng ông ra cửa sổ) + hai bàn tay khum quanh bóng đèn.
// o.bac độ cao bấc · o.van (0..1) tay phải đang vặn núm thay cho khum · o.cam [x, y, s] · o.a · o.run run tay.
function denCan(k, o = {}) {
  const L = BUONG.den, s = 0.9, bac = o.bac ?? 0.45, [cx, cy, cs] = o.cam ?? [960, 455, 2.0];
  soi(k, cx, cy, cs, () => {
    buongOng(k, { time: 'dem' });
    const lamp = denHK(k, L.x, L.y, s, { lit: 1, bac, glow: 0.8 + 0.6 * bac });
    khum(k, L.x, L.y, s, -1, o.run ?? 0);
    if (o.van != null) vanBac(k, L.x, L.y, s, o.van); else khum(k, L.x, L.y, s, 1, o.run ?? 0);
    shade(k, o.a ?? 0.62, [{ x: lamp.lua[0], y: lamp.lua[1], r: 300 + 170 * bac, warm: 1, flicker: 1 }], { vig: 0.55 });
  });
}
// Cận bàn tay thằng bé nắm cái đèn pin (TẮT), công tắc đỏ ló ra cạnh ngón tay. (x, y) tâm thân đèn, s cỡ. o.run run rẩy.
function tayDen(k, x, y, s, o = {}) {
  const t = k.gt ?? 0, r = o.run ?? 0, jx = r * (Math.sin(t * 37) * 3 + Math.sin(t * 23) * 2), jy = r * (Math.sin(t * 41) * 2.5 + Math.sin(t * 17));
  const fa = 0.32; // đèn chúc xuống phía trước
  denPin(k, x + jx, y + jy, s, { ang: fa });
  tayGrip(k, x + jx - Math.cos(fa) * 28 * s, y + jy - Math.sin(fa) * 28 * s, fa - Math.PI / 2, 700, { w: 27 * s, skin: TOI_10.skin, sleeve: TOI_10.top, cuff: 66, gp: [104, 4], taper: 1.35 });
}
// Đôi đũa tre (thuôn đầu).
function dua(k, x1, y1, x2, y2, w = 9) {
  const { ctx } = k, a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  for (const off of [0, w * 1.5]) {
    ctx.save(); ctx.translate(x1 - Math.sin(a) * off, y1 + Math.cos(a) * off); ctx.rotate(a);
    P(ctx, '#d8b878', 2.5, () => { ctx.moveTo(0, -w / 2); ctx.lineTo(L, -w * 0.28); ctx.lineTo(L, w * 0.28); ctx.lineTo(0, w / 2); ctx.closePath(); });
    ctx.restore();
  }
}

// ---------- bữa cơm giỗ trên chiếu gian giữa ----------
// Ông ngồi sau mâm (giữa), bố bên trái, mẹ bên phải, tôi đứng bên trái (vừa chạy vào). Cụm 690–1280.
const BUA = { mam: { x: 1060, y: 905, s: 0.85 }, ong: 1060, bo: 845, me: 1280, toi: 690, y: 905 };
function bua(k, o = {}) {
  const og = o.ong ?? {}, bo = o.bo ?? {}, me = o.me ?? {}, toi = o.toi;
  const skin = og.skin ?? ONG.skin;
  if (og.stand) ch(k, og.x, 880, 330, { ...ONG, skin, view: 'side', action: og.walk ? 'walk' : 'stand', face: og.face ?? 'blank', arms: 'down' });
  else ch(k, BUA.ong, 878, 330, { ...ONG, skin, view: 'front', action: 'sit', face: og.face ?? 'calm', look: og.look ?? 0, arms: 'hold', talk: og.talk ?? 0 });
  mam(k, BUA.mam.x, BUA.mam.y, BUA.mam.s);
  ch(k, BUA.bo, BUA.y, 330, { ...BO, view: 'side', action: 'sit', face: bo.face ?? 'calm', look: bo.look ?? 0, arms: 'hold', talk: bo.talk ?? 0 });
  ch(k, BUA.me, BUA.y, 312, { ...ME, view: 'side', flip: true, action: 'sit', face: me.face ?? 'calm', look: me.look ?? 0, arms: 'hold', talk: me.talk ?? 0 });
  if (toi) ch(k, toi.x ?? BUA.toi, BUA.y, 255, { ...TOI_10, view: 'side', action: toi.walk ? 'walk' : 'stand', face: toi.face ?? 'fear', arms: toi.arms ?? 'down', talk: toi.talk ?? 0, look: toi.look ?? 0 });
}
const buaSang = (k, a = 0.42) => shade(k, a, [GIAN_DEN(), { x: 1060, y: 760, r: 520, warm: 0.4 }], { vig: 0.5 });

// ---------- ao đêm: vệt đèn, bước lội (chỉ có gợn nước) ----------
// Vệt ánh đèn của ông trên mặt ao — đầu vệt (phía bụi tre) đúng ở giữa ao AO.giua, đuôi vệt về phía cầu ao.
const DEN0 = [AO.giua.x, AO.giua.y], DEN1 = [AO.giua.x - 30, 912];
function vetDen(k, a = 1) {
  const { ctx } = k, t = k.gt ?? 0;
  const g = ctx.createRadialGradient(DEN0[0] - 20, DEN0[1] + 80, 10, DEN0[0] - 20, DEN0[1] + 80, 220);
  g.addColorStop(0, `rgba(255,190,100,${0.14 * a})`); g.addColorStop(1, 'rgba(255,190,100,0)'); ctx.fillStyle = g; ctx.fillRect(DEN0[0] - 300, DEN0[1] - 160, 560, 460);
  for (let i = 0; i < 30; i++) { // ánh đèn vỡ thành từng vạch ngắn trên mặt nước, lung linh
    const u = i / 29, y = lerp(DEN0[1], DEN1[1], u) + (R(k, i + 70) - 0.5) * 4, xc = lerp(DEN0[0], DEN1[0], u), w0 = 12 + u * 44;
    const w = w0 * (0.35 + 0.75 * R(k, i + 90)), sx = (R(k, i + 110) - 0.5) * w0 * 0.8 + Math.sin(t * 2.1 + i * 1.7) * (3 + u * 6);
    ctx.fillStyle = `rgba(255,198,112,${a * (0.3 + 0.32 * u) * (0.62 + 0.38 * Math.sin(t * 4.3 + i * 2.1))})`;
    ctx.beginPath(); ctx.ellipse(xc + sx, y, w, 1.8 + u * 2.2, 0, 0, TAU); ctx.fill();
  }
}
const DEN_SANG = (a = 0.7) => ({ x: DEN0[0] - 50, y: DEN0[1] + 70, r: 280, warm: 0.5 * a, flicker: 1 });
// Đường lội: gốc tre → giữa ao (u 0..1, dừng đúng đầu vệt đèn) rồi vòng hẹp lệch phải, về gốc tre (u 1..2).
// Dùng chung cho gợn nước đêm (s14, s15) và vệt bèo rẽ sáng hôm sau (s17) — không dùng vetBeo của aoNha (nét đều như chữ D).
const G0 = [AO.tre.x - 90, AO.tre.y + 22], G1 = [AO.giua.x, AO.giua.y], G2 = [AO.tre.x - 52, AO.tre.y + 26];
const duong = (u) => {
  if (u <= 1) return [lerp(G0[0], G1[0], u) + Math.sin(u * Math.PI * 2) * 7, lerp(G0[1], G1[1], u)];
  const v = u - 1; return [lerp(G1[0], G2[0], v) + Math.sin(v * Math.PI) * 58, lerp(G1[1], G2[1], v)];
};
// Lớp bèo tấm phủ kín mặt ao (sáng hôm sau, s17): phủ lên aoNha, chừa cầu ao + bờ gần.
function matBeo(k) {
  cached(k, `beo181mat|${k.W}`, () => {
    const { ctx } = k;
    ctx.save(); ctx.beginPath(); ctx.moveTo(-300, 602); ctx.lineTo(2220, 602); ctx.lineTo(2220, 1100); ctx.lineTo(480, 1100); ctx.lineTo(AO.cau.x0 + 30, 900); ctx.quadraticCurveTo(200, 830, -300, 820); ctx.closePath(); ctx.clip();
    const g = ctx.createLinearGradient(0, 600, 0, 1080); g.addColorStop(0, '#526c38'); g.addColorStop(1, '#48622e'); ctx.fillStyle = g; ctx.fillRect(-300, 590, 2520, 520);
    for (let i = 0; i < 5200; i++) { const x = -300 + R(k, i + 9000) * 2520, y = 600 + R(k, i + 9600) ** 0.8 * 500, r = 1.8 + (y - 600) * 0.008; ctx.fillStyle = ['#6a883e', '#7a9848', '#3e5626', '#5e7c38'][i % 4]; ctx.beginPath(); ctx.ellipse(x, y, r * 1.6, r * 0.65, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
    const d = 0.12; // vẽ lại cầu ao ba tấm ván (như aoNha) nổi trên lớp bèo
    for (const cx of [AO.cau.x0 + 120, AO.cau.x0 + 260, AO.cau.x1 - 20]) P(ctx, dk('#3a2a1a', d), 2.5, () => ctx.rect(cx - 7, AO.cau.y + 6, 14, 90));
    for (let i = 0; i < 3; i++) P(ctx, dk(['#8a6a44', '#7a5c3a', '#94744c'][i], d), 3, () => ctx.rect(AO.cau.x0 + i * 4, AO.cau.y - 6 + i * 7, AO.cau.x1 - AO.cau.x0 - i * 8, 8));
    ctx.strokeStyle = dk('#5a4228', d); ctx.lineWidth = 1.5; for (let i = 0; i < 6; i++) { const x = AO.cau.x0 + 40 + i * 64; ctx.beginPath(); ctx.moveTo(x, AO.cau.y - 4); ctx.lineTo(x + 30, AO.cau.y - 3); ctx.stroke(); }
  });
}
// Vệt bèo rẽ (sáng hôm sau): dải nước sẫm lộ ra giữa lớp bèo, mép bèo thưa. p 0..1 phần đường.
function vetBeo(k, p = 1) {
  const { ctx } = k, n = 80, m = Math.max(2, Math.round(n * cl(p))), pts = [];
  for (let i = 0; i <= n; i++) pts.push(duong((i / n) * 2));
  const wd = (y) => 11 + (y - 560) * 0.085;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [f, col] of [[1.55, '#3e5430'], [1.0, '#25322e']]) { // mép bèo thưa rồi lòng nước sẫm (màu đặc → không lộ khớp)
    ctx.strokeStyle = col;
    for (let i = 1; i <= m; i++) { ctx.lineWidth = wd(pts[i][1]) * f; ctx.beginPath(); ctx.moveTo(...pts[i - 1]); ctx.lineTo(...pts[i]); ctx.stroke(); }
  }
  ctx.strokeStyle = 'rgba(200,210,214,0.16)'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= m; i++) { const [x, y] = pts[i]; i ? ctx.lineTo(x - 2, y - 2) : ctx.moveTo(x - 2, y - 2); } ctx.stroke(); // ánh trời trên nước lộ
  for (let i = 1; i <= m; i += 2) { // vài cụm bèo trôi lẻ trong vệt + mép xé
    const [x, y] = pts[i], w = wd(y), r = 2 + (y - 560) * 0.007;
    for (let j = 0; j < 3; j++) { const ox = (R(k, i * 7 + j) - 0.5) * w * (j ? 1.6 : 0.6), oy = (R(k, i * 7 + j + 3) - 0.5) * w * 0.5; ctx.fillStyle = ['#5e7c38', '#6a883e', '#526c38'][j]; ctx.beginPath(); ctx.ellipse(x + ox, y + oy, r * 1.6, r * 0.65, 0, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
const ps = (y) => 0.45 + ((y - 560) / 520) * 0.9; // cỡ theo phối cảnh mặt ao
const LOI = [0, 0.95, 1.95, 2.9, 3.9]; // nhịp 5 bước của sfx 'loi'
const DI = [0.12, 0.34, 0.56, 0.78, 1.0], VE = [1.2, 1.4, 1.6, 1.8, 2.0];
// Một bước lội: vòng gợn lan ra từ (x, y) bắt đầu ở giây t0 (giây trong cảnh) + vài giọt nước bắn. Không có người.
function buoc(k, x, y, t0, sc = 1, o = {}) {
  const age = k.t - t0; if (age < 0) return;
  const { ctx } = k, life = o.life ?? 3.4, a0 = o.a ?? 0.62;
  ctx.save(); ctx.lineWidth = 2.6 * sc;
  for (let j = 0; j < 3; j++) {
    const u = (age - j * 0.34) / life; if (u < 0 || u > 1) continue;
    const r = (12 + u * 160) * sc;
    ctx.strokeStyle = `rgba(222,230,232,${a0 * (1 - u) ** 1.3})`;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.28, 0, 0, TAU); ctx.stroke();
  }
  if (age < 0.55) { // nước rẽ: giọt bắn lên rồi rơi
    ctx.fillStyle = `rgba(226,232,234,${0.7 * (1 - age / 0.55)})`;
    for (let i = 0; i < 7; i++) { const an = -Math.PI * (0.12 + 0.76 * R(k, i + t0 * 7)), d = (8 + age * 110) * sc; ctx.beginPath(); ctx.arc(x + Math.cos(an) * d * 1.5, y + Math.sin(an) * d * 0.7 + age * age * 160 * sc, 2.4 * sc, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
const buocs = (k, us, t0, o) => us.forEach((u, i) => { const [x, y] = duong(u); buoc(k, x, y, t0 + LOI[i], ps(y), o); });
// Một vòng gợn lặng lẽ, rất chậm, ở chỗ dừng (x, y).
function lang(k, x, y, sc = 1, a = 0.42) {
  const { ctx } = k, t = k.gt ?? 0;
  ctx.save(); ctx.lineWidth = 2.2 * sc;
  for (let j = 0; j < 2; j++) { const u = (t / 4.2 + j / 2) % 1, r = (16 + u * 120) * sc; ctx.strokeStyle = `rgba(222,230,232,${a * (1 - u) ** 1.5})`; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.28, 0, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
// Ao đêm (từ phía nhà): aoNha 'dem' + vệt đèn của ông.
function aoDem(k, o = {}) { aoNha(k, { time: o.time ?? 'dem', den: 0, beo: o.beo ?? 0.6 }); vetDen(k, o.den ?? 1); }
const aoToi = (k, a = 0.8, more = []) => shade(k, a, [AO_DEN(0.9), DEN_SANG(), ...more], { vig: 0.55 });

// ---------- đạo cụ riêng của chương ----------
// Mũ ông Công bằng giấy bồi: (x, y) đáy mũ, cao ~90·s. o.ba mũ bà (không cánh chuồn, chóp hoa) · o.col màu thân.
function muCong(k, x, y, s = 1, o = {}) {
  const { ctx } = k, col = o.col ?? '#2a3458';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!o.ba) for (const f of [-1, 1]) { // cánh chuồn
    ctx.save(); ctx.translate(f * 28, -60); ctx.rotate(f * -0.3);
    P(ctx, '#2a2420', 2, () => ctx.rect(f > 0 ? 0 : -22, -3, 22, 6));
    P(ctx, '#e2b640', 2.2, () => ctx.ellipse(f * 48, 0, 30, 11, 0, 0, TAU));
    P(ctx, '#c8382a', 0, () => ctx.ellipse(f * 48, 0, 16, 4.5, 0, 0, TAU));
    ctx.restore();
  }
  P(ctx, col, 2.5, () => { ctx.moveTo(-40, 0); ctx.lineTo(-36, -54); ctx.quadraticCurveTo(-30, -86, 0, -88); ctx.quadraticCurveTo(30, -86, 36, -54); ctx.lineTo(40, 0); ctx.closePath(); });
  P(ctx, '#e2b640', 2, () => ctx.rect(-42, -18, 84, 18));
  ctx.strokeStyle = '#e2b640'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-34, -52); ctx.quadraticCurveTo(0, -62, 34, -52); ctx.stroke();
  P(ctx, '#c8382a', 1.5, () => ctx.ellipse(0, -36, 9, 9, 0, 0, TAU));
  for (const f of [-1, 1]) P(ctx, '#e2b640', 0, () => ctx.ellipse(f * 22, -34, 6, 4, 0, 0, TAU));
  ctx.strokeStyle = 'rgba(200,56,42,0.8)'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-32 + i * 16, -9, 5, Math.PI, TAU); ctx.stroke(); }
  if (o.ba) { P(ctx, '#e2b640', 2, () => ctx.ellipse(0, -90, 13, 7, 0, 0, TAU)); for (const f of [-1, 0, 1]) P(ctx, '#d84a5a', 1.5, () => ctx.ellipse(f * 15, -97 - (f ? 0 : 6), 7, 7, 0, 0, TAU)); }
  ctx.restore();
}
// Chậu nhôm nước + con cá chép đỏ (cá chép đưa ông Táo). (x, y) tâm miệng chậu, rộng ~244·s.
function chauCa(k, x, y, s = 1) {
  const { ctx } = k, t = k.gt ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#8a8e92', 3, () => { ctx.moveTo(-122, 0); ctx.lineTo(-94, 66); ctx.quadraticCurveTo(0, 84, 94, 66); ctx.lineTo(122, 0); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-96, 14); ctx.lineTo(-78, 58); ctx.stroke();
  P(ctx, '#c4c8cc', 3, () => ctx.ellipse(0, 0, 124, 30, 0, 0, TAU));
  P(ctx, '#3e5a5e', 0, () => ctx.ellipse(0, 3, 111, 23, 0, 0, TAU));
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 3, 111, 23, 0, 0, TAU); ctx.clip();
  const sw = Math.sin(t * 2.6) * 0.16, fx = Math.sin(t * 0.55) * 22;
  ctx.translate(fx, 5); ctx.rotate(-0.12 + sw * 0.25); ctx.scale(1, 0.4);
  ctx.save(); ctx.translate(-52, 0); ctx.rotate(sw * 1.4); P(ctx, '#d8502a', 2.2, () => { ctx.moveTo(0, 0); ctx.lineTo(-34, -26); ctx.quadraticCurveTo(-24, 0, -34, 26); ctx.closePath(); }); ctx.restore();
  for (const f of [-1, 1]) P(ctx, '#d8502a', 2, () => ctx.ellipse(10, f * 22, 14, 8, f * 0.6, 0, TAU));
  P(ctx, '#e8702e', 2.2, () => { ctx.moveTo(58, 0); ctx.quadraticCurveTo(32, -28, -20, -18); ctx.quadraticCurveTo(-46, -10, -54, 0); ctx.quadraticCurveTo(-46, 10, -20, 18); ctx.quadraticCurveTo(32, 28, 58, 0); });
  ctx.strokeStyle = 'rgba(150,50,20,0.5)'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-10 + i * 14, 0, 9, -1.2, 1.2); ctx.stroke(); }
  P(ctx, '#f0d0a0', 0, () => ctx.ellipse(40, -7, 4, 4, 0, 0, TAU)); P(ctx, '#1a1410', 0, () => ctx.ellipse(41, -7, 2, 2, 0, 0, TAU));
  ctx.restore();
  ctx.strokeStyle = 'rgba(220,232,234,0.3)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(-30, -2, 40, 7, 0, Math.PI * 1.1, Math.PI * 1.8); ctx.stroke();
  ctx.restore();
}
// Đĩa ngũ quả nhỏ (chuối, quýt). (x, y) tâm đĩa.
function diaQua(k, x, y, s = 1) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#e8e4da', 2.5, () => ctx.ellipse(0, 0, 90, 22, 0, 0, TAU));
  for (const [dx, dy] of [[-30, -18], [8, -22], [40, -14], [-6, -42]]) P(ctx, '#e8902a', 2.2, () => ctx.ellipse(dx, dy, 22, 20, 0, 0, TAU));
  for (let i = 0; i < 4; i++) P(ctx, '#e8c848', 2, () => { ctx.moveTo(-70 + i * 12, -24); ctx.quadraticCurveTo(-40 + i * 12, -78, 10 + i * 10, -60); ctx.quadraticCurveTo(-34 + i * 12, -60, -58 + i * 12, -20); ctx.closePath(); });
  ctx.restore();
}
// Mâm cúng ông Công ông Táo trên bàn thờ (cận). Mặt bàn y ≥ 660.
function mamTao(k) {
  const { ctx } = k, t = k.gt ?? 0;
  const g = ctx.createLinearGradient(0, 640, 0, 1080); g.addColorStop(0, '#5a2e1e'); g.addColorStop(1, '#2e160e'); ctx.fillStyle = g; ctx.fillRect(-300, 650, 2520, 800);
  P(ctx, '#6a3a24', 3, () => ctx.rect(-300, 640, 2520, 22));
  ctx.strokeStyle = 'rgba(230,226,220,0.28)'; ctx.lineWidth = 3; // khói hương từ bát hương sau mâm
  for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j <= 16; j++) { const y = 600 - j * 30, x = 960 - 12 + i * 12 + Math.sin(t * 1.3 + j * 0.5 + i) * (4 + j * 2); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  P(ctx, '#a8282a', 3, () => ctx.ellipse(960, 772, 500, 112, 0, 0, TAU)); // giấy đỏ lót
  P(ctx, '#b8323a', 0, () => ctx.ellipse(960, 764, 470, 94, 0, 0, TAU));
  muCong(k, 670, 735, 1.5, { col: '#24305a' });
  muCong(k, 1250, 735, 1.45, { ba: true, col: '#a8283a' });
  muCong(k, 960, 715, 1.62, { col: '#2a2a32' });
  diaQua(k, 700, 872, 1.3);
  chauCa(k, 1090, 858, 1.32);
}
// Chim chích chòe đậu cành tre buổi sáng: (x, y) chân chim, quay phải. o.hot 0..1 hót (mỏ há, đầu ngửa), o.flip.
function chim(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, hot = o.hot ?? 0, op = hot * (0.4 + 0.6 * Math.abs(Math.sin(t * 15)));
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  ctx.strokeStyle = '#4a3a2a'; ctx.lineWidth = 3; for (const dx of [-4, 6]) { ctx.beginPath(); ctx.moveTo(dx, -14); ctx.lineTo(dx - 2, 0); ctx.stroke(); }
  P(ctx, '#1e1e24', 2.5, () => { ctx.moveTo(-22, -26); ctx.lineTo(-66, -74); ctx.lineTo(-54, -82); ctx.lineTo(-10, -36); ctx.closePath(); }); // đuôi vểnh
  P(ctx, '#f0ece2', 2.5, () => ctx.ellipse(0, -30, 30, 19, -0.2, 0, TAU)); // bụng trắng
  P(ctx, '#24242c', 2.5, () => { ctx.moveTo(-28, -28); ctx.quadraticCurveTo(-20, -52, 10, -50); ctx.quadraticCurveTo(24, -48, 26, -40); ctx.quadraticCurveTo(4, -38, -28, -28); });
  P(ctx, '#24242c', 2, () => ctx.ellipse(-6, -38, 20, 9, -0.25, 0, TAU)); // cánh
  P(ctx, '#f0ece2', 0, () => ctx.ellipse(-4, -37, 12, 3.2, -0.25, 0, TAU)); // vệt trắng trên cánh
  ctx.save(); ctx.translate(22, -50); ctx.rotate(-0.3 * hot);
  P(ctx, '#24242c', 2.5, () => ctx.arc(0, 0, 14, 0, TAU));
  P(ctx, '#3a3020', 1.6, () => { ctx.moveTo(11, -4); ctx.lineTo(30, -3 - op * 5); ctx.lineTo(12, 1); ctx.closePath(); });
  P(ctx, '#3a3020', 1.6, () => { ctx.moveTo(11, 3); ctx.lineTo(27, 4 + op * 8); ctx.lineTo(11, 6); ctx.closePath(); });
  P(ctx, '#f4f0e8', 0, () => ctx.arc(4, -4, 2.6, 0, TAU)); P(ctx, '#0a0a0a', 0, () => ctx.arc(4.6, -4, 1.5, 0, TAU));
  ctx.restore();
  ctx.restore();
}
// Cành tre tiền cảnh (chéo khung) + chùm lá: từ (x1, y1) đến (x2, y2).
function canhTre(k, x1, y1, x2, y2, seed = 0) {
  const { ctx } = k, t = k.gt ?? 0;
  ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = '#6a7036'; ctx.lineWidth = 10; ctx.stroke();
  ctx.strokeStyle = '#a8a870'; ctx.lineWidth = 2; for (let i = 1; i < 5; i++) { const u = i / 5, x = lerp(x1, x2, u), y = lerp(y1, y2, u); ctx.beginPath(); ctx.moveTo(x - 4, y - 7); ctx.lineTo(x + 4, y + 7); ctx.stroke(); }
  for (let i = 0; i < 16; i++) {
    const u = 0.15 + R(k, i + seed) * 0.85, x = lerp(x1, x2, u), y = lerp(y1, y2, u), a = 0.9 + (R(k, i + seed + 30) - 0.5) * 1.5 + Math.sin(t * 0.9 + i) * 0.04, L = 50 + R(k, i + seed + 60) * 40;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = ['#4e6a30', '#5a7438', '#3e5a2a'][i % 3]; ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(L / 2, 0, L / 2, 6.5, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
  }
}

// ============================== CẢNH ==============================

// s09: tôi bỏ chồng bát chạy vào nhà kể; bố quát, mẹ bảo chim kêu; {b} ông đặt đũa, {q} "Nó huýt thế nào?"
export const s09 = {
  vx: 960,
  sfx: [['click', ['q', -1.5], 0.3]],
  draw(k) {
    const a = k.cue('a'), b = k.cue('b'), q = k.cue('q');
    const t1 = Math.min(2.8, moc(k, 'a', 'b', 0.24)), bq = moc(k, 'a', 'b', 0.42), mq = moc(k, 'a', 'b', 0.68);
    if (k.t < t1) { // chồng bát bỏ lại trên cầu ao, bát đổ nghiêng
      quay(k, [[0, 760, 720, 2.0], [t1, 745, 728, 2.15]], () => {
        aoNha(k, { time: 'sam', den: 1, beo: 0.6 });
        chongBat(k, 820, AO.cau.y - 4, 0.62, { n: 3 });
        chongBat(k, 650, AO.cau.y - 4, 0.75, { do: true });
        shade(k, 0.62, [AO_DEN(), { x: 760, y: 840, r: 360, warm: 0.4 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < b) { // gian giữa, mâm cơm giỗ: tôi chạy vào kể một hơi; bố quát; mẹ bảo chim kêu
      const pw = tien(k, t1, 1.4, 'out');
      quay(k, [[t1, 960, 600, 1.15], [bq, 975, 600, 1.18], [b, 990, 600, 1.2]], () => {
        gianGiua(k, { time: 'dem', huong: 1 });
        bua(k, {
          toi: { x: lerp(460, BUA.toi, pw), walk: pw < 0.98, face: 'fear', talk: noi(k, t1 + 0.4, bq - 0.2, 0.5) },
          bo: { face: k.t > bq ? 'angry' : 'calm', look: -0.5, talk: noi(k, bq, mq - 0.15, 0.65) },
          me: { face: 'calm', look: 0.4, talk: noi(k, mq, b - 0.3, 0.45) },
          ong: { face: 'blank', look: -0.6 },
        });
        buaSang(k);
      });
      return;
    }
    const bS = moc(k, 'b', 'q', 0.38), d1 = moc(k, 'b', 'q', 0.74);
    if (k.t < bS) { // chỉ có ông là không nói gì — cả nhà quay sang nhìn ông
      quay(k, [[b, 1050, 610, 1.5], [bS, 1055, 600, 1.62]], () => {
        gianGiua(k, { time: 'dem', huong: 1 });
        bua(k, { toi: { face: 'fear', look: 0.4 }, bo: { face: 'calm', look: 0.6 }, me: { face: 'calm', look: -0.4 }, ong: { face: 'blank', look: -0.5 } });
        buaSang(k);
      });
      return;
    }
    if (k.t < d1) { // cận tay ông đặt đôi đũa xuống mâm
      const p = tien(k, bS + 0.1, 0.9), rl = tien(k, bS + 1.05, 0.55);
      mo(k, 8, () => soi(k, 1060, 620, 1.6, () => gianGiua(k, { time: 'dem' })));
      mam(k, 960, 800, 2.4);
      const gx = 1200, gy = lerp(610, 800, p), da = lerp(-0.34, -0.22, p);
      dua(k, gx - Math.cos(da) * 330, gy - Math.sin(da) * 330 + (1 - p) * 10, gx + Math.cos(da) * 170, gy + Math.sin(da) * 170, 15);
      tayGrip(k, gx + rl * 40, gy - rl * 150, 1.95 + rl * 0.1, 900, { w: 88, skin: ONG.skin, sleeve: ONG.top, cuff: 70, old: true, pose: rl > 0.4 ? 'flat' : 'grip', gp: [96, 30], mirror: true, taper: 1.2 });
      shade(k, 0.4, [{ x: 1060, y: 500, r: 900, warm: 0.6 }], { vig: 0.55 });
      return;
    }
    // cận mặt ông: nhìn tôi, hỏi rất nhỏ
    mat(k, ONG, {
      bg: (k) => soi(k, 1020, 470, 1.35, () => gianGiua(k, { time: 'dem' })),
      face: 'calm', look: -0.55, tilt: -3, talk: noi(k, q, k.cue('end') - 0.2, 0.32), a: 0.42,
      lights: [{ x: 1150, y: 260, r: 820, warm: 0.7 }],
    });
    quote(k, 'Nó huýt thế nào? Huýt lại cho ông nghe.', 'q', { color: AMBER, size: 56 });
  },
};

// s10: tôi huýt lại câu sau (cận môi chụm, huytbe); {b} ông mặt trắng ra, đi vào buồng; {c} đêm: hai tay khum quanh ngọn đèn, mắt nhìn ra bụi tre đến sáng.
export const s10 = {
  vx: 960,
  sfx: [['wind', ['c', 0.4], 0.25]],
  draw(k) {
    const b = k.cue('b'), c = k.cue('c'), e = k.cue('end');
    const w0 = b - 2.5; // tiếng huýt (huytbe) bắt đầu ở b − 2,15
    if (k.t < w0) { // tôi đứng trước mâm; cả nhà nhìn; ông nhìn tôi không chớp
      quay(k, [[0, 860, 600, 1.42], [w0, 850, 610, 1.52]], () => {
        gianGiua(k, { time: 'dem', huong: 1 });
        bua(k, { toi: { face: 'sad', look: 0.3 }, bo: { face: 'calm', look: -0.5 }, me: { look: -0.3 }, ong: { face: 'blank', look: -0.7 } });
        buaSang(k);
      });
      return;
    }
    if (k.t < b) { // cận môi chụm: huýt lại câu sau (được mấy nốt đầu)
      mat(k, TOI_10, {
        bg: (k) => soi(k, 1100, 520, 1.4, () => gianGiua(k, { time: 'dem' })),
        face: 'calm', look: 0.45, chum: k.t > b - 2.3, z: 3.0, cy: 560, a: 0.38,
        lights: [{ x: 1150, y: 200, r: 900, warm: 0.6 }],
      });
      return;
    }
    const b1 = moc(k, 'b', 'c', 0.45);
    const pale = tien(k, b + 0.3, 1.5), skin = mix(ONG.skin, '#ddd6cc', 0.78 * pale);
    if (k.t < b1) { // ông nghe hết, mặt trắng ra
      mat(k, { ...ONG, skin }, {
        bg: (k) => soi(k, 1020, 470, 1.35, () => gianGiua(k, { time: 'dem' })),
        face: pale > 0.45 ? 'fear' : 'blank', look: -0.4, a: 0.45, lights: [{ x: 1150, y: 260, r: 820, warm: 0.5 }],
      });
      return;
    }
    if (k.t < c) { // ông đứng dậy, đi thẳng vào buồng
      const pw = tien(k, b1 + 0.15, Math.max(0.5, c - b1 - 0.15), 'linear');
      quay(k, [[b1, 1020, 600, 1.25], [c, 1330, 600, 1.25]], () => {
        gianGiua(k, { time: 'dem', huong: 1 });
        bua(k, { ong: { stand: true, x: lerp(1060, 1600, pw), walk: pw > 0 && pw < 1, face: 'blank', skin }, toi: { face: 'fear', look: 0.6 }, bo: { look: 0.7 }, me: { look: 0.6, face: 'sad' } });
        buaSang(k);
      });
      return;
    }
    const c1 = moc(k, 'c', 'end', 0.3), c2 = moc(k, 'c', 'end', 0.66), c3 = e - 1.1;
    if (k.t < c1) { // đêm: ông ngồi bên cửa sổ buồng, ngọn đèn trên bậu
      quay(k, [[c, 1030, 560, 1.15], [c1, 1050, 560, 1.22]], () => {
        buongOng(k, { time: 'dem', man: 1 });
        denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.5 });
        ch(k, 1250, BUONG.floor, 330, { ...ONG, view: 'side', action: 'sit', flip: true, face: 'sad', arms: 'hold' });
        shade(k, 0.74, [BUONG_DEN()], { vig: 0.55 });
      });
      return;
    }
    if (k.t < c2) { denCan(k, { bac: 0.5, cam: [960, 470, lerp(1.95, 2.1, tien(k, c1, c2 - c1))] }); return; } // hai tay khum quanh ngọn đèn
    if (k.t < c3) { // cận mặt ông nghiêng, mắt nhìn ra bụi tre
      mat(k, ONG, {
        bg: (k) => soi(k, 930, 420, 1.55, () => { buongOng(k, { time: 'dem' }); denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.5 }); }),
        view: 'side', flip: true, face: 'sad', dx: 70, a: 0.55, lights: [{ x: 560, y: 440, r: 820, warm: 1, flicker: 1 }],
      });
      return;
    }
    soi(k, 1050, 560, 1.18, () => { // đến sáng: cửa sổ đã hửng, ông vẫn ngồi đó, đèn vẫn cháy
      buongOng(k, { time: 'sang', man: 1 });
      denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 0.8, bac: 0.5, glow: 0.4 });
      ch(k, 1250, BUONG.floor, 330, { ...ONG, view: 'side', action: 'sit', flip: true, face: 'sad', arms: 'hold' });
      shade(k, 0.28, [{ x: 960, y: 420, r: 900 }], { vig: 0.5 });
    });
  },
};

// s11: sáng hôm sau ngoài ngõ, bố hỏi từng nốt; {b} ông Út huýt hay nhất làng (con chim trên cành tre, tấm bằng); {c} bố nói khẽ.
export const s11 = {
  vx: 960,
  draw(k) {
    const a = k.cue('a'), b = k.cue('b'), c = k.cue('c');
    if (k.t < b) { // ngõ buổi sáng: bố quỳ xuống ngang tầm, hỏi lại từng nốt; tôi huýt khẽ đáp
      const r1 = moc(k, 'a', 'b', 0.36), r2 = moc(k, 'a', 'b', 0.55);
      quay(k, [[0, 960, 560, 1.15], [b, 965, 590, 1.32]], () => {
        ngoXom(k, { time: 'day' });
        ch(k, 1080, 905, 255, { ...TOI_10, view: 'side', flip: true, face: 'calm', arms: 'back', talk: noi(k, r1, r2, 0.4) });
        ch(k, 865, 905, 340, { ...BO, view: 'side', action: 'kneel', face: k.t > r2 ? 'sad' : 'calm', arms: 'hold', talk: noi(k, a, r1, 0.5) || noi(k, r2 + 0.1, b - 0.2, 0.5) });
        shade(k, 0.24, [{ x: 960, y: 200, r: 1800 }], { vig: 0.45 });
      });
      return;
    }
    const b1 = moc(k, 'b', 'c', 0.48);
    if (k.t < b1) { // ngày xưa ông Út nhại được cả tiếng chim: chim chích chòe hót trên cành tre
      mo(k, 7, () => soi(k, 1250, 330, 1.35, () => aoNha(k, { time: 'sang', beo: 0.5, suong: 1 })));
      shade(k, 0.12, [{ x: 960, y: 300, r: 1500 }], { vig: 0.4 });
      canhTre(k, 1560, 380, 560, 660, 40);
      chim(k, 1000, 532, 2.5, { hot: 1 });
      return;
    }
    if (k.t < c) { // tấm bằng Tổ quốc ghi công của ông Út trên tường gian giữa
      quay(k, [[b1, 960, 330, 1.95], [c, 960, 320, 2.15]], () => {
        gianGiua(k, { time: 'ngay', huong: 1 });
        shade(k, 0.32, [{ x: 960, y: 300, r: 620, warm: 0.3 }], { vig: 0.55 });
      });
      return;
    }
    const c1 = moc(k, 'c', 'end', 0.55);
    if (k.t < c1) { // cận mặt bố, nói rất khẽ
      mat(k, BO, {
        bg: (k) => soi(k, 700, 520, 1.3, () => ngoXom(k, { time: 'day' })),
        view: 'side', face: 'sad', look: 0.3, dx: -60, talk: noi(k, c + 0.4, k.cue('end') - 0.2, 0.3), a: 0.22,
        lights: [{ x: 960, y: 260, r: 1200 }],
      });
      return;
    }
    quay(k, [[c1, 800, 725, 1.45], ['end', 830, 730, 1.55]], () => { // cầu ao buổi sáng, chỗ năm xưa bố huýt câu đầu
      aoNha(k, { time: 'sang', beo: 0.6, suong: 1 });
      shade(k, 0.2, [{ x: 960, y: 300, r: 1600 }], { vig: 0.5 });
    });
  },
};

// s12: suy nghĩ: mẹ bảo chim, bố bảo trẻ con trêu; {b}{c} câu hỏi "Nó huýt thế nào?"; {d} tôi quyết huýt thêm lần nữa.
export const s12 = {
  vx: 960,
  draw(k) {
    const b = k.cue('b'), c = k.cue('c'), d = k.cue('d');
    const a1 = moc(k, 'a', 'b', 0.45), m1 = moc(k, 'a', 'b', 0.17);
    if (k.t < a1) { // mẹ bảo chim; bố bảo chắc đứa trẻ nào trêu
      quay(k, [[0, 1000, 600, 1.45], [a1, 1000, 605, 1.52]], () => {
        gianGiua(k, { time: 'ngay' });
        ch(k, 1125, 905, 315, { ...ME, view: 'side', flip: true, face: 'calm', arms: 'hold', talk: noi(k, 0.35, m1, 0.45) });
        ch(k, 880, 905, 340, { ...BO, view: 'side', face: 'smug', arms: 'hips', talk: noi(k, m1 + 0.15, a1 - 0.1, 0.5) });
        shade(k, 0.28, [{ x: 960, y: 300, r: 1500 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < b) { // bụi tre gai ban ngày: đứa trẻ nào chui được vào đấy?
      quay(k, [[a1, 1240, 430, 1.5], [b, 1240, 470, 1.7]], () => {
        aoNha(k, { time: 'trua', beo: 0.6 });
        shade(k, 0.16, [{ x: 1240, y: 300, r: 1400 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < c) { // tôi ngồi ở cầu ao buổi chiều, nhìn sang bụi tre, nghĩ
      quay(k, [[b, 900, 620, 1.3], [c, 930, 630, 1.42]], () => {
        aoNha(k, { time: 'chieu', beo: 0.6 });
        ch(k, 780, AO.cau.y - 2, 255, { ...TOI_10, view: 'side', action: 'sit', face: 'sad', arms: 'hold', look: 0.3 });
        shade(k, 0.3, [{ x: 1100, y: 300, r: 1500 }], { vig: 0.5 });
      });
      return;
    }
    if (k.t < d) { // nhớ lại: ông hỏi "nó huýt thế nào", như thể ông biết người huýt là ai
      mat(k, ONG, {
        bg: (k) => soi(k, 1020, 470, 1.35, () => gianGiua(k, { time: 'dem' })), dim: 0.25,
        face: 'calm', look: -0.55, tilt: -3, a: 0.55, lights: [{ x: 1150, y: 260, r: 760, warm: 0.6 }],
      });
      quote(k, 'Nó huýt thế nào?', 'c', { color: AMBER, size: 62, until: 'd' });
      return;
    }
    // tôi quyết định huýt thêm một lần nữa (cận mặt, nhìn ra ao lúc sẩm tối)
    mat(k, TOI_10, {
      bg: (k) => soi(k, 1180, 520, 1.3, () => aoNha(k, { time: 'sam', den: 1 })),
      view: 'side', face: 'angry', look: 0.3, dx: -70, a: 0.5, lights: [{ x: 1300, y: 420, r: 900, warm: 0.3 }],
    });
  },
};

// s13 (chương 3): tối 23 tháng Chạp, mâm cúng ông Công ông Táo; ông đi nằm sớm; {b} tôi lẻn ra cầu ao, cầm đèn pin không bật,
// đèn ông vẫn sáng; {c} hít một hơi, huýt câu đầu (tiếng huýt chạy trong tail).
export const s13 = {
  vx: 960,
  sfx: [['wind', ['b', 0.3], 0.25]],
  draw(k) {
    const b = k.cue('b'), c = k.cue('c'), e = k.cue('end');
    const a1 = Math.min(3.3, b - 0.6);
    if (k.t < a1) { // mâm cúng ông Công ông Táo trên bàn thờ
      quay(k, [[0, 960, 650, 1.24], [a1, 960, 660, 1.3]], () => {
        mo(k, 9, () => soi(k, 960, 380, 1.5, () => gianGiua(k, { time: 'dem', huong: 1 })));
        mamTao(k);
        shade(k, 0.38, [{ x: 960, y: 640, r: 860, warm: 0.8, flicker: 1 }], { vig: 0.55 });
      });
      if (k.t < 3.2) chapter(k, 3, 'Tiếng lội nước');
      tag(k, 'HAI MƯƠI BA THÁNG CHẠP', 3.0);
      return;
    }
    if (k.t < b + 0.15) { // ông đi nằm sớm, ngọn đèn vẫn thắp trên bậu cửa sổ
      quay(k, [[a1, 600, 540, 1.04], [b, 615, 545, 1.1]], () => {
        buongOng(k, { time: 'dem', man: 1 }, (k) => namQuay2(k, 520, BUONG.giuong.y - 8, 380, { bun: false, hair: ONG.hairColor, top: ONG.top, skin: ONG.skin, blanket: '#6a4a4a' }));
        denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.45 });
        shade(k, 0.74, [BUONG_DEN()], { vig: 0.55 });
      });
      tag(k, 'HAI MƯƠI BA THÁNG CHẠP', 0);
      return;
    }
    const b1 = moc(k, 'b', 'c', 0.3), b2 = moc(k, 'b', 'c', 0.665);
    if (k.t < b1) { // tôi lẻn ra cầu ao, tay cầm đèn pin của bố (tắt)
      const pw = tien(k, b, Math.max(0.6, b1 - b - 0.1), 'linear'), x = lerp(430, AO.ngoi.x, pw);
      soi(k, x + 140, 610, 1.3, () => {
        aoDem(k);
        const i = ch(k, x, AO.cau.y, 255, { ...TOI_10, view: 'side', action: pw > 0 && pw < 1 ? 'walk' : 'stand', face: 'fear', arms: 'hold' });
        denPin(k, i.hand[0] + 4, i.hand[1] + 2, 0.5, { ang: 0.5 });
        aoToi(k, 0.8, [{ x, y: 760, r: 260 }]);
      });
      return;
    }
    if (k.t < b2) { // cận tay nắm cái đèn pin, ngón cái không dám chạm công tắc
      mo(k, 9, () => soi(k, 900, 740, 1.6, () => aoDem(k)));
      tayDen(k, 960, 560, 3.0);
      shade(k, 0.62, [{ x: 700, y: 200, r: 900, warm: 0.6 }, { x: 960, y: 560, r: 420 }], { vig: 0.55 });
      return;
    }
    if (k.t < c) { // tôi đứng ở cầu ao; ngọn đèn của ông hắt một vệt vàng xuống mặt ao
      quay(k, [[b2, 900, 640, 1.25], [c, 930, 630, 1.32]], () => {
        aoDem(k);
        const i = ch(k, AO.ngoi.x, AO.cau.y, 255, { ...TOI_10, view: 'side', face: 'fear', arms: 'hold' });
        denPin(k, i.hand[0] + 4, i.hand[1] + 2, 0.5, { ang: 0.5 });
        aoToi(k, 0.8, [{ x: AO.ngoi.x, y: 760, r: 240 }]);
      });
      return;
    }
    const c1 = c + Math.min(1.6, (e - c) * 0.55);
    const aoBg = (k) => soi(k, 1180, 500, 1.35, () => { aoDem(k); });
    if (k.t < c1) { // nhìn sang bụi tre, hít một hơi
      mat(k, TOI_10, { bg: aoBg, view: 'side', face: 'fear', look: 0.3, tilt: -3 * tien(k, c, 1.2), dx: -80, a: 0.68, lights: [{ x: 700, y: 240, r: 900, warm: 0.6 }] });
      return;
    }
    if (k.t < e + 1.3) { // môi chụm, hơi thở trắng — huýt câu đầu
      mat(k, TOI_10, { bg: aoBg, view: 'side', face: 'calm', look: 0.2, dx: -80, chum: true, hoi: 1, z: 2.6, cy: 520, a: 0.66, lights: [{ x: 700, y: 240, r: 900, warm: 0.6 }] });
      return;
    }
    quay(k, [[e + 1.3, 1000, 540, 1.0], [k.d, 1040, 540, 1.08]], () => { // tiếng huýt vang qua mặt ao tối
      aoDem(k);
      ch(k, AO.ngoi.x, AO.cau.y, 255, { ...TOI_10, view: 'side', face: 'calm', arms: 'hold' });
      aoToi(k, 0.8);
    });
  },
};

// s14: bụi tre trả lời câu sau (huyt2); {b} tiếng lội nước (loi): gợn nước từng bước từ gốc tre ra, KHÔNG có người; {c} tôi đứng cứng, đèn pin không bật.
export const s14 = {
  vx: 960,
  sfx: [['heartbeat', ['c', 0.3], 0.35]],
  draw(k) {
    const b = k.cue('b'), c = k.cue('c');
    const w0 = b - 3.9, L0 = b + 2.2; // huyt2 từ b − 3,65 · loi từ b + 2,2
    if (k.t < w0) { // tôi đứng ở cầu ao đợi; bụi tre đen bên kia
      quay(k, [[0, 1000, 560, 1.05], [w0, 1040, 560, 1.1]], () => {
        aoDem(k);
        const i = ch(k, AO.ngoi.x, AO.cau.y, 255, { ...TOI_10, view: 'side', face: 'fear', arms: 'hold' });
        denPin(k, i.hand[0] + 4, i.hand[1] + 2, 0.5, { ang: 0.5 });
        aoToi(k, 0.8, [{ x: AO.tre.x, y: 420, r: 420 }]);
      });
      return;
    }
    if (k.t < b) { // câu sau vọng ra từ bụi tre — không thấy ai, không một cành lá động
      quay(k, [[w0, 1180, 470, 1.35], [b, 1235, 430, 1.75]], () => {
        aoDem(k);
        aoToi(k, 0.7, [{ x: AO.tre.x, y: 400, r: 560 }]);
      });
      return;
    }
    const b1 = b + Math.min(2.1, (c - b) * 0.3);
    if (k.t < b1) { // cận mặt: nghe một tiếng khác
      mat(k, TOI_10, { bg: (k) => soi(k, 1180, 500, 1.35, () => aoDem(k)), view: 'side', face: 'fear', look: 0.5, dx: -80, a: 0.68, lights: [{ x: 700, y: 240, r: 900, warm: 0.6 }] });
      return;
    }
    if (k.t < c) { // tiếng lội nước: từng vòng gợn tiến từ gốc tre ra phía cầu ao. Không có ai.
      quay(k, [[b1, 1120, 640, 1.45], [c, 1090, 680, 1.6]], () => {
        aoDem(k);
        buocs(k, DI, L0);
        aoToi(k, 0.78, [{ x: 1100, y: 680, r: 330 }]);
      });
      return;
    }
    const c0 = moc(k, 'c', 'end', 0.3), c1 = moc(k, 'c', 'end', 0.66);
    if (k.t < c0) { // mặt ao gợn lên từng vòng
      quay(k, [[c, 1070, 700, 1.9], [c0, 1060, 705, 2.0]], () => {
        aoDem(k);
        buocs(k, DI, L0);
        lang(k, ...duong(1), ps(AO.giua.y), 0.45);
        aoToi(k, 0.76, [{ x: 1060, y: 700, r: 300 }]);
      });
      return;
    }
    if (k.t < c1) { // tôi đứng cứng người
      quay(k, [[c0, 930, 650, 1.35], [c1, 940, 655, 1.42]], () => {
        aoDem(k);
        buocs(k, DI, L0);
        lang(k, ...duong(1), ps(AO.giua.y), 0.38);
        const i = ch(k, AO.ngoi.x, AO.cau.y, 255, { ...TOI_10, view: 'side', face: 'fear', arms: 'chest' });
        denPin(k, i.hand[0] - 6, i.hand[1] - 6, 0.5, { ang: 0.9 });
        aoToi(k, 0.8, [{ x: AO.ngoi.x, y: 760, r: 240 }]);
      });
      return;
    }
    // cận tay run run nắm đèn pin, không bật nổi
    mo(k, 9, () => soi(k, 900, 740, 1.6, () => aoDem(k)));
    tayDen(k, 960, 560, 3.0, { run: 1 });
    shade(k, 0.64, [{ x: 700, y: 200, r: 900, warm: 0.6 }, { x: 960, y: 560, r: 420 }], { vig: 0.55 });
  },
};

// s15: gợn nước dừng giữa ao, đúng đầu vệt ánh đèn, rất lâu; {b} quay ngược về bụi tre (loi), im hẳn; {c} nhìn từ phía bụi tre: chỗ dừng là đầu vệt sáng.
export const s15 = {
  vx: 960,
  sfx: [['drip', ['a', 1.6], 0.28]],
  draw(k) {
    const b = k.cue('b'), c = k.cue('c');
    const [gx, gy] = duong(1);
    if (k.t < b) { // dừng ở giữa ao, ngay đầu vệt đèn — một vòng gợn lặng, rất lâu
      quay(k, [[0, 1060, 720, 1.7], [b, 1055, 725, 1.95]], () => {
        aoDem(k);
        lang(k, gx, gy, ps(gy), 0.5);
        aoToi(k, 0.78, [{ x: gx, y: gy, r: 300 }]);
      });
      return;
    }
    if (k.t < c) { // từng bước, lội ngược về phía bụi tre, rồi im hẳn
      quay(k, [[b, 1080, 680, 1.5], [c, 1140, 640, 1.42]], () => {
        aoDem(k);
        buocs(k, VE, b, { a: 0.55 });
        aoToi(k, 0.78, [{ x: 1120, y: 660, r: 330 }]);
      });
      return;
    }
    // nhìn từ phía bụi tre về nhà: cửa sổ sáng đèn in một vệt xuống ao; chỗ dừng là đầu vệt sáng ấy
    quay(k, [[c, 1180, 560, 1.12], ['end', 1180, 580, 1.25]], () => {
      aoTre(k, { time: 'dem', den: 1, khung: 1 });
      lang(k, TRE.cua.x, TRE.giua.y, 0.95, 0.75 * (1 - tien(k, c + 2.0, 3)));
      shade(k, 0.74, [TRE_DEN(), { x: TRE.cua.x, y: TRE.giua.y, r: 260, warm: 0.4 }], { vig: 0.55 });
    });
  },
};

// s16: tôi chạy vào; ông đứng ở cửa sổ, hai tay khum quanh đèn, vặn bấc lên thật cao (cận tayCan); {q} "Mày còn huýt nữa thì nó lại về."; {c} ông canh đèn đến sáng.
export const s16 = {
  vx: 960,
  sfx: [['tick', ['b', -1.5], 0.3]],
  draw(k) {
    const b = k.cue('b'), q = k.cue('q'), c = k.cue('c'), e = k.cue('end');
    const s1 = moc(k, 'a', 'b', 0.42);
    const ongDung = (o = {}) => ch(k, 1140, BUONG.floor, 335, { ...ONG, view: 'side', flip: true, face: o.face ?? 'blank', arms: 'chest', talk: o.talk ?? 0 });
    if (k.t < s1) { // tôi chạy vào buồng; ông đứng ở cửa sổ, không ngủ
      const pw = tien(k, 0.2, Math.max(0.8, s1 - 0.6), 'out');
      quay(k, [[0, 1240, 560, 1.15], [s1, 1200, 560, 1.22]], () => {
        buongOng(k, { time: 'dem', man: 0.6 });
        denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.45 });
        ongDung();
        ch(k, lerp(1700, 1430, pw), BUONG.floor, 255, { ...TOI_10, view: 'side', flip: true, action: pw < 0.98 ? 'walk' : 'stand', face: 'fear', arms: 'down' });
        shade(k, 0.74, [BUONG_DEN()], { vig: 0.55 });
      });
      return;
    }
    if (k.t < b) { // cận: hai tay khum quanh đèn, vặn bấc lên thật cao
      const v0 = moc(k, 'a', 'b', 0.7), p = tien(k, v0, Math.max(0.6, b - v0 - 0.3));
      denCan(k, { bac: lerp(0.4, 1, p), van: p, cam: [975, 470, lerp(2.0, 2.15, tien(k, s1, b - s1))] });
      return;
    }
    if (k.t < q) { // ông không quay lại
      quay(k, [[b, 1250, 560, 1.28], [q, 1240, 560, 1.32]], () => {
        buongOng(k, { time: 'dem', man: 0.6 });
        denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 1 });
        ongDung();
        ch(k, 1430, BUONG.floor, 255, { ...TOI_10, view: 'side', flip: true, face: 'fear', arms: 'down' });
        shade(k, 0.7, [{ ...BUONG_DEN(), r: 680 }], { vig: 0.55 });
      });
      return;
    }
    if (k.t < c) { // cận mặt ông nghiêng, vẫn nhìn ra cửa sổ: "Mày còn huýt nữa thì nó lại về."
      mat(k, ONG, {
        bg: (k) => soi(k, 930, 420, 1.55, () => { buongOng(k, { time: 'dem' }); denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 1 }); }),
        view: 'side', flip: true, face: 'calm', dx: 70, talk: noi(k, q + 0.1, c - 0.2, 0.45), a: 0.55,
        lights: [{ x: 560, y: 440, r: 860, warm: 1, flicker: 1 }],
      });
      quote(k, 'Mày còn huýt nữa thì nó lại về.', 'q', { color: COLD, size: 58 });
      return;
    }
    const c1 = moc(k, 'c', 'end', 0.36);
    if (k.t < c1) { // tôi hỏi: nó là ai hả ông?
      mat(k, TOI_10, {
        bg: (k) => soi(k, 1300, 480, 1.3, () => buongOng(k, { time: 'dem' })),
        view: 'side', flip: true, face: 'fear', dx: 40, talk: noi(k, c + 0.3, c1 - 0.2, 0.5), a: 0.62,
        lights: [{ x: 500, y: 400, r: 900, warm: 0.8, flicker: 1 }],
      });
      return;
    }
    // ông đứng canh ngọn đèn đến sáng (đêm hửng dần thành sáng)
    const day = tien(k, moc(k, 'c', 'end', 0.62), Math.max(0.8, e + 0.4 - moc(k, 'c', 'end', 0.62)));
    const canh = (time) => {
      buongOng(k, { time, man: 0.6 });
      denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: time === 'dem' ? 1 : 0.8, bac: 1, glow: time === 'dem' ? 1 : 0.4 });
      ongDung({ face: 'sad' });
    };
    quay(k, [[c1, 1100, 560, 1.18], ['end', 1080, 560, 1.25]], () => {
      canh('dem'); shade(k, 0.72, [{ ...BUONG_DEN(), r: 680 }], { vig: 0.55 });
      if (day > 0) { const { ctx } = k; ctx.save(); ctx.globalAlpha = day; canh('sang'); shade(k, 0.26, [{ x: 960, y: 420, r: 900 }], { vig: 0.5 }); ctx.restore(); }
    });
  },
};

// s17: sáng ra bờ ao: vệt bèo rẽ từ gốc tre ra giữa ao; {b} dừng rồi vòng ngược về gốc tre; {c} bố bảo con rái cá.
// Vệt bèo đã có sẵn từ đêm (không tự vẽ ra giữa ban ngày): máy quay lần theo vệt.
export const s17 = {
  vx: 960,
  draw(k) {
    const b = k.cue('b'), c = k.cue('c');
    const a1 = moc(k, 'a', 'b', 0.3);
    const ao = () => { aoNha(k, { time: 'sang', beo: 1 }); matBeo(k); vetBeo(k, 1); };
    const sang = () => shade(k, 0.18, [{ x: 960, y: 300, r: 1600 }], { vig: 0.5 });
    if (k.t < a1) { // sáng ra, tôi ra bờ ao
      const pw = tien(k, 0.2, a1 - 0.4, 'linear');
      quay(k, [[0, 860, 600, 1.12], [a1, 900, 600, 1.15]], () => {
        ao();
        ch(k, lerp(420, 760, pw), AO.cau.y, 255, { ...TOI_10, view: 'side', action: pw > 0 && pw < 1 ? 'walk' : 'stand', face: 'calm', arms: 'down' });
        sang();
      });
      return;
    }
    if (k.t < b) { // lớp bèo bị rẽ một vệt, từ gốc tre thẳng ra giữa ao
      quay(k, [[a1, 1160, 600, 1.75], [b, 1070, 700, 1.75]], () => { ao(); sang(); });
      return;
    }
    if (k.t < c) { // đến giữa ao, vệt bèo dừng lại, rồi vòng ngược về gốc tre
      quay(k, [[b, 1070, 700, 1.75], [c, 1150, 620, 1.6]], () => { ao(); sang(); });
      return;
    }
    const c1 = moc(k, 'c', 'end', 0.4);
    if (k.t < c1) { // bố bảo: chắc con rái cá
      quay(k, [[c, 850, 640, 1.18], [c1, 860, 645, 1.22]], () => {
        ao();
        ch(k, 600, AO.cau.y, 340, { ...BO, view: 'side', face: 'calm', arms: 'hips', talk: noi(k, c + 0.3, c1 - 0.1, 0.5) });
        ch(k, 820, AO.cau.y, 255, { ...TOI_10, view: 'side', face: 'sad', arms: 'down' });
        sang();
      });
      return;
    }
    // làng mấy chục năm nay chưa ai thấy con rái cá nào — tôi nhìn vệt bèo
    mat(k, TOI_10, {
      bg: (k) => soi(k, 1150, 560, 1.4, () => { aoNha(k, { time: 'sang', beo: 1 }); matBeo(k); vetBeo(k, 1); }),
      view: 'side', face: 'blank', look: 0.4, dx: -80, a: 0.2, lights: [{ x: 960, y: 260, r: 1300 }],
    });
  },
};

// s18: câu hỏi người xem — cầu ao trống trong đêm, bụi tre đen; {b} bến đò sông Luộc, ông Cửu đứng lái xa xa.
export const s18 = {
  vx: 960,
  sfx: [['wind', ['a', 0.5], 0.25]],
  draw(k) {
    const b = k.cue('b');
    if (k.t < b) {
      quay(k, [[0, 860, 560, 1.05], [b, 960, 560, 1.22]], () => {
        aoDem(k, { den: 0.85 });
        aoToi(k, 0.8);
      });
      quote(k, 'Bạn có dám huýt thêm lần nữa không?', k.cue('a', 0.8), { color: AMBER, size: 60, until: 'b' });
      return;
    }
    const b1 = moc(k, 'b', 'end', 0.33);
    if (k.t < b1) { // còn tôi, tôi không dám huýt nữa (mím môi)
      mat(k, TOI_10, {
        bg: (k) => soi(k, 860, 560, 1.3, () => aoNha(k, { time: 'sang', beo: 0.8, suong: 1 })),
        view: 'side', face: 'sad', look: 0.2, dx: -70, a: 0.22, lights: [{ x: 960, y: 260, r: 1300 }],
      });
      return;
    }
    quay(k, [[b1, 910, 560, 1.04], [k.d, 935, 560, 1.08]], () => { // bến đò sông Luộc buổi sáng, ông Cửu chống đò xa xa
      benDo(k, { time: 'sang' });
      const dx = 1100, dy = 700, ds = 0.58;
      doNgang(k, dx, dy, ds, { part: 'back' });
      const i = ch(k, dx + 190 * ds, dy - 26 * ds, 330 * ds, { ...ONG_CUU, view: 'side', flip: true, arms: 'hold', face: 'calm' });
      sao(k, i.hand[0], i.hand[1], 1.28, 600 * ds);
      doNgang(k, dx, dy, ds, { part: 'front' });
      ch(k, 655, 794, 255, { ...TOI_10, view: 'side', face: 'calm', arms: 'down' });
      shade(k, 0.18, [{ x: 960, y: 300, r: 1600 }], { vig: 0.45 });
    });
  },
};
