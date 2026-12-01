// Tấm Gương | Bà Ngoại Tôi Không Cho Ai Gỡ Tấm Gương Đầu Giường — phần dùng chung cho hinh-N.js (agent vẽ chỉ dùng, không sửa).
// Khung dọc 1080×1920: cảnh vẽ trên thế giới ngang 1920×1080, doc() chiếu vào khung dọc (phóng 1,2 → thấy ~900px bề ngang;
// máy quay tự bám doll()). Phụ đề cứng ở y thế giới ~975–1035: vật chính đặt cao hơn (y ≤ 940) hoặc nâng cả cảnh.
// Xem channel/neu-ban-la-so-tay-ve.md. Làng biển Quảng Bình (hư cấu), năm 1959 / 1983 / 1999 / 2006 / 2026.
import { AMBER, COLD, PAPER, oil } from '/channel/nhan-gian.js';
import { doll } from '/channel/nhan-gian-doll.js';

export { AMBER, COLD, PAPER };
const TAU = Math.PI * 2, LINE = '#2c1f17';
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const R = (k, i) => k.rand(i);
function dk(c, d) { if (!d) return c; const n = parseInt(c.slice(1), 16), f = 1 - d; return `rgb(${Math.round((n >> 16) * f)},${Math.round(((n >> 8) & 255) * f)},${Math.round((n & 255) * f)})`; }

// ---------- nhân vật (búp bê, quần áo làng biển miền Trung) ----------
export const BA = { kind: 'old', skin: '#c89a74', hair: 'bun', hairColor: '#b8b2a8', top: '#4e5a66', topStyle: 'baba', pants: '#1e1c1a', shoes: '#c89a74', hat: 'khan', hatColor: '#3a3438' }; // bà ngoại 60 tuổi (1999)
export const BA_83 = { ...BA, kind: 'woman', hairColor: '#2a2018', hat: null };                                     // bà năm 1983 (44 tuổi)
export const BA_59 = { ...BA, kind: 'woman', skin: '#dcb28e', hairColor: '#1e1610', top: '#a8b8c8', topStyle: 'canh', hat: null }; // cô dâu 1959
export const ONG = { kind: 'man', skin: '#b08060', hair: 'short', hairColor: '#1e1610', top: '#5a6a6a', topStyle: 'baba', pants: '#2a2a2a', roll: true, shoes: '#b08060' }; // ông Lưu, ngư dân (1983: 48 tuổi)
export const ONG_59 = { ...ONG, top: '#e8e4d8', topStyle: 'shirt', roll: false };                                    // chú rể 1959
export const TOI = { kind: 'kid', skin: '#d8ac84', hair: 'buzz', hairColor: '#1e1610', top: '#e0d8c8', topStyle: 'tee', sleeve: 'short', pants: '#3a4a5a', shoes: '#6a5a4a' }; // tôi, con trai 12 tuổi
export const ME = { kind: 'woman', skin: '#e0b892', hair: 'bun', hairColor: '#1e1610', top: '#8a6a72', topStyle: 'canh', pants: '#23211f', shoes: '#5a4a3a' };
export const THIN = { kind: 'old', skin: '#a87850', hair: 'short', hairColor: '#c8c2b8', top: '#6a6a4a', topStyle: 'baba', pants: '#2a2a22', roll: true, shoes: '#a87850', hat: 'non', hatColor: '#9a8a62' }; // ông Thìn, bạn thuyền của ông
export const THIN_83 = { ...THIN, kind: 'man', hairColor: '#1e1610' };
export const NHIEU = { kind: 'old', skin: '#c8a080', hair: 'bun', hairColor: '#a8a29a', top: '#6a4a4a', topStyle: 'baba', pants: '#23211f', shoes: '#4a3a2a', hat: 'non', hatColor: '#c8b88a' }; // bà Nhiêu đầu xóm
export const CHU_NO = { kind: 'man', skin: '#d0a888', hair: 'short', hairColor: '#1e1610', top: '#3a3a42', topStyle: 'shirt', pants: '#2a2a2a', shoes: '#2a2420' }; // chủ nợ 1983
export const TOI_LON = { kind: 'man', skin: '#d8ac84', hair: 'short', hairColor: '#1e1610', top: '#3e4a5a', topStyle: 'shirt', pants: '#2a2a30', shoes: '#3a2e24' }; // tôi 39 tuổi (2026)
export const VO = { kind: 'woman', skin: '#ecc8a4', hair: 'long', hairColor: '#1e1610', top: '#9a6a5a', topStyle: 'canh', pants: '#2a2a30', shoes: '#5a4a3a' };

export const ch = (k, x, y, h, o) => doll(k, x, y, h, o);
export const lie = (k, x, y, h, o) => k.group({ x, y, r: -Math.PI / 2 }, () => doll(k, 0, 0, h, { ...o, shadow: false, arms: o.arms ?? 'down' }));

// ---------- hàm phụ ----------
export const after = (k, c, off = 0) => k.t > k.cue(c, off);
export const black = (k, c = '#07060a') => { k.ctx.fillStyle = c; k.ctx.fillRect(-300, -300, k.W + 600, k.H + 600); };
export const zoom = (k, cx, cy, s, fn) => k.group({ x: cx, y: cy, s }, () => k.group({ x: -cx, y: -cy }, fn));
export const aim = (k, x, w = 1) => { if (k._vprobe) { const m = k.ctx.getTransform(); k._vprobe.push({ x: m.a * x + m.e, w }); } };

// ---------- NGƯỜI NẰM NGHIÊNG QUAY LƯNG (dùng cho bà "nằm quay mặt vào vách") ----------
// Cùng kiểu với thumbnail (namLung trong thumbs.js): đầu nhìn từ sau (tóc chải về búi thấp sau gáy, tai trên, gáy),
// gối riêng dưới đầu, áo bà ba có bờ vai – eo – hông, chăn đắp từ eo xuống chân (mép chăn gấp sáng hơn).
// (x, y) = giữa thân trên mặt giường (y = mặt chiếu); từ đỉnh đầu (x − 0,53h) tới bàn chân (x + 0,6h).
// o.hair, o.skin, o.top (áo), o.blanket (chăn), o.pillow, o.shake 0..1 (vai rung — khóc không thành tiếng), o.flip (đầu về phải).
// Trả về { head: [x, y, R], bun: [x, y, r] } (toạ độ thế giới) để cài thêm trâm, v.v.
export function namQuay(k, x, y, h = 300, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, sh = (o.shake ?? 0) * Math.sin(t * 9) * h * 0.012, d = o.flip ? -1 : 1;
  const R = h * 0.155, kx = 0.75, lw = Math.max(2.5, R * 0.06);
  const hx = -h * 0.375, hy0 = -1.2 * R, hy = hy0 + sh;   // tâm đầu (gối nâng đầu ~0,18R)
  const X = (u) => hx + (u <= 1 ? u : 1 + (u - 1) * kx) * R;   // thân kéo sang phải, nén ngang cho vừa giường
  const Y = (v, u = 9) => hy0 + v * R + (u < 3 ? sh : 0);      // vai rung theo đầu, hông/chân đứng yên
  const top = o.top ?? '#4e5a66', hair = o.hair ?? '#b8b2a8', skin = o.skin ?? '#c89a74', bl = o.blanket ?? '#7a5a5a';
  // tóc đen (bà năm 1983): sợi tóc + búi vẽ sáng hơn nền tóc, không thì đầu thành một khối đen
  const hn = parseInt((/^#[0-9a-f]{6}$/i.test(hair) ? hair : '#b8b2a8').slice(1), 16), darkHair = (hn >> 16) * 0.3 + ((hn >> 8) & 255) * 0.59 + (hn & 255) * 0.11 < 90;
  const lift = (c, f) => { const n = parseInt(c.slice(1), 16); return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * f)).join(',')})`; };
  const strand = darkHair ? 'rgba(235,220,200,0.24)' : 'rgba(60,54,46,0.35)', curl = darkHair ? 'rgba(235,220,200,0.34)' : 'rgba(40,36,30,0.5)';
  aim(k, x, 1);
  ctx.save(); ctx.translate(x, y); ctx.scale(d, 1);
  // gối riêng dưới đầu
  P(ctx, o.pillow ?? '#d2c6ac', lw, () => { const l = hx - 1.3 * R, r = hx + 0.95 * R, tp = hy0 + 0.62 * R; ctx.moveTo(l, 0); ctx.quadraticCurveTo(l - 0.08 * R, tp, l + 0.3 * R, tp - 0.04 * R); ctx.quadraticCurveTo(hx, tp + 0.06 * R, r - 0.3 * R, tp - 0.04 * R); ctx.quadraticCurveTo(r + 0.08 * R, tp, r, 0); ctx.quadraticCurveTo(hx, 0.08 * R, l, 0); });
  // thân: áo bà ba (gáy → bờ vai → eo → hông → chân co)
  P(ctx, top, lw, () => {
    ctx.moveTo(X(0.55), 0);
    ctx.quadraticCurveTo(X(0.5), Y(0.3, 0), X(0.85), Y(-0.25, 0));
    ctx.quadraticCurveTo(X(1.15), Y(-0.9, 1), X(2.0), Y(-0.95, 2));
    ctx.quadraticCurveTo(X(3.0), Y(-1.0), X(3.6), Y(-0.72));
    ctx.quadraticCurveTo(X(4.6), Y(-1.3), X(5.5), Y(-0.95));
    ctx.quadraticCurveTo(X(6.8), Y(-0.55), X(7.5), Y(-0.1));
    ctx.quadraticCurveTo(X(7.9), Y(0.5), X(7.4), 0);
    ctx.closePath();
  });
  // đường cánh tay trên áo
  ctx.strokeStyle = 'rgba(20,24,30,0.45)'; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.moveTo(X(1.3), Y(-0.5, 1)); ctx.quadraticCurveTo(X(1.9), Y(0.1, 1), X(1.6), Y(0.95, 1)); ctx.stroke();
  // chăn đắp từ eo xuống chân + mép chăn gấp + nếp
  P(ctx, bl, lw, () => {
    ctx.moveTo(X(2.6), 0); ctx.quadraticCurveTo(X(2.4), Y(-0.2), X(2.9), Y(-0.98));
    ctx.quadraticCurveTo(X(3.4), Y(-0.9), X(3.65), Y(-0.82));
    ctx.quadraticCurveTo(X(4.6), Y(-1.42), X(5.55), Y(-1.07));
    ctx.quadraticCurveTo(X(6.9), Y(-0.65), X(7.62), Y(-0.12));
    ctx.quadraticCurveTo(X(8.05), Y(0.5), X(7.55), 0); ctx.closePath();
  });
  P(ctx, 'rgba(255,230,210,0.2)', 0, () => { ctx.moveTo(X(2.6), 0); ctx.quadraticCurveTo(X(2.4), Y(-0.2), X(2.9), Y(-0.98)); ctx.lineTo(X(3.2), Y(-0.92)); ctx.quadraticCurveTo(X(2.75), Y(-0.2), X(2.95), 0); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(30,14,10,0.42)'; ctx.lineWidth = lw * 0.8;
  for (let i = 0; i < 3; i++) { const u = 3.7 + i * 1.25; ctx.beginPath(); ctx.moveTo(X(u), Y(-0.85)); ctx.quadraticCurveTo(X(u + 0.3), Y(-0.1), X(u - 0.1), -0.1 * R); ctx.stroke(); }
  // gáy + tai trên (nằm nghiêng nên tai hướng lên) — để đầu đọc ra là đầu người nhìn từ sau
  P(ctx, skin, lw, () => ctx.ellipse(hx + 0.78 * R, hy + 0.32 * R, 0.32 * R, 0.36 * R, 0.2, 0, TAU));
  P(ctx, skin, lw, () => ctx.ellipse(hx + 0.3 * R, hy - 0.92 * R, 0.2 * R, 0.17 * R, 0.2, 0, TAU));
  // đầu nhìn từ sau: tóc sáng phía đỉnh, sẫm dần về gáy, các sợi chải về búi
  P(ctx, hair, lw, () => ctx.ellipse(hx, hy, 1.02 * R, 0.96 * R, 0, 0, TAU));
  ctx.save(); ctx.beginPath(); ctx.ellipse(hx, hy, 1.02 * R, 0.96 * R, 0, 0, TAU); ctx.clip();
  const hg = ctx.createLinearGradient(hx - R, hy - R, hx + R, hy + R); hg.addColorStop(0, 'rgba(255,255,255,0.26)'); hg.addColorStop(0.55, 'rgba(255,255,255,0)'); hg.addColorStop(1, 'rgba(40,36,30,0.3)'); ctx.fillStyle = hg; ctx.fillRect(hx - R, hy - R, 2 * R, 2 * R);
  ctx.strokeStyle = strand; ctx.lineWidth = lw * 0.7;
  for (const i of [-2, -0.7, 0.7, 2]) { ctx.beginPath(); ctx.moveTo(hx - 0.9 * R, hy + i * 0.3 * R); ctx.quadraticCurveTo(hx - 0.2 * R, hy + i * 0.26 * R, hx + 0.25 * R, hy + 0.05 * R + i * 0.08 * R); ctx.stroke(); }
  ctx.restore();
  // búi tóc thấp sau gáy (cuộn tròn)
  const bx = hx + 0.5 * R, by = hy + 0.06 * R;
  P(ctx, darkHair ? lift('#' + hn.toString(16).padStart(6, '0'), 0.14) : dk('#' + hn.toString(16).padStart(6, '0'), 0.12), lw, () => ctx.ellipse(bx, by, 0.44 * R, 0.4 * R, 0, 0, TAU));
  ctx.strokeStyle = curl; ctx.lineWidth = lw * 0.75; ctx.beginPath(); ctx.ellipse(bx, by, 0.27 * R, 0.24 * R, 0, 0.6, 5.6); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(bx + 0.02 * R, by + 0.01 * R, 0.11 * R, 0.1 * R, 0, 2.2, 7.4); ctx.stroke();
  ctx.restore();
  return { head: [x + d * hx, y + hy, R], bun: [x + d * bx, y + by, 0.44 * R] };
}

// ---------- CÁNH TAY + BÀN TAY CẬN CẢNH (vẽ kỹ — người dùng 28/11: "vẽ chỉnh chu vào, cái tay kỳ thế") ----------
// Gốc (x0, y0) — vai, thường đặt ngoài khung — tới cổ tay (x1, y1); bàn tay nối tiếp theo hướng cánh tay, nhìn mu tay.
// o.w bề ngang cẳng tay (60 → bàn tay dài ~165px; trẻ con ~50) · o.skin (hex) · o.sleeve màu tay áo (bỏ = tay trần)
// · o.sleeveLen 0..1 phần tay áo tính từ vai, hoặc o.cuff = cổ tay áo cách cổ tay bao nhiêu px (ở cỡ w 60)
// · o.pose 'flat' (xoè, úp xuống) | 'point' (duỗi ngón trỏ, ba ngón co) | 'grip' (co ngón nắm mép vật) · o.mirror (ngón cái sang bên kia)
// · o.old (gân + nếp da người già) · o.wet 0..1 (giọt nước đọng đầu ngón) · o.taper (>1: cánh tay to dần về phía vai — tay vươn từ phía người xem).
const lt = (c, f) => { const n = parseInt(c.slice(1), 16); return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * f)).join(',')})`; };
export function tayCan(k, x0, y0, x1, y1, o = {}) {
  const { ctx } = k, u = (o.w ?? 60) / 60, lw = 3.5, skin = o.skin ?? '#d8ac84', pose = o.pose ?? (o.point ? 'point' : 'flat');
  const ang = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0) / u;
  const cap = (ax, ay, bx, by, w, fill) => { ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.strokeStyle = LINE; ctx.lineWidth = w + lw * 2; ctx.stroke(); ctx.strokeStyle = fill; ctx.lineWidth = w; ctx.stroke(); };
  const nail = (x, y, a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); P(ctx, lt(skin, 0.3), 1.8, () => ctx.roundRect(-9, -6, 11, 12, 4)); ctx.restore(); };
  const crease = (x, y, a, r = 6) => { const c = Math.cos(a), s = Math.sin(a); ctx.beginPath(); ctx.moveTo(x - s * r, y + c * r - 3); ctx.quadraticCurveTo(x + 3 * c, y + 3 * s, x + s * r, y - c * r + 3); ctx.stroke(); };
  ctx.save(); ctx.translate(x1, y1); ctx.rotate(ang); ctx.scale(u, o.mirror ? -u : u);
  // cẳng tay (da) — o.taper > 1: to dần về phía vai (phối cảnh: tay vươn ra từ phía người xem)
  const tp = o.taper ?? 1, w0 = 29 * tp, wf = (x) => 29 + (w0 - 29) * Math.min(1, -x / (L + 60));
  P(ctx, skin, lw, () => { ctx.moveTo(-L - 60, -w0); ctx.lineTo(6, -29); ctx.quadraticCurveTo(14, 0, 6, 29); ctx.lineTo(-L - 60, w0); ctx.closePath(); });
  if (o.old) { ctx.strokeStyle = 'rgba(90,50,30,0.22)'; ctx.lineWidth = 2; for (const x of [-40, -24]) { ctx.beginPath(); ctx.moveTo(x, -20); ctx.quadraticCurveTo(x + 5, 0, x, 20); ctx.stroke(); } }
  // tay áo: rộng dần về phía vai, cổ tay áo có lòng tối, nếp nhăn ở khuỷu, đường may
  if (o.sleeve) {
    const e = o.cuff != null ? -o.cuff : -L * (1 - (o.sleeveLen ?? 0.8)), hw0 = w0 + 33, hw1 = wf(e) + 17;
    P(ctx, o.sleeve, lw, () => { ctx.moveTo(-L - 60, -hw0); ctx.lineTo(e, -hw1); ctx.quadraticCurveTo(e + 12, 0, e, hw1); ctx.lineTo(-L - 60, hw0); ctx.closePath(); });
    P(ctx, 'rgba(10,12,16,0.5)', 0, () => ctx.ellipse(e + 3, 0, 7, hw1 * 0.8, 0, -Math.PI / 2, Math.PI / 2));
    ctx.strokeStyle = 'rgba(10,12,16,0.38)'; ctx.lineWidth = 3;
    for (const d of [90, 140, 320, 370]) { const x = e - d; if (x > -L + 20) { ctx.beginPath(); ctx.moveTo(x, -hw1 - 4); ctx.quadraticCurveTo(x + 22, -4, x + 6, hw1 - 8); ctx.stroke(); } }
    ctx.beginPath(); ctx.moveTo(-L - 60, 18); ctx.lineTo(e - 14, 13); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-L - 40, -42); ctx.lineTo(e - 20, -32); ctx.stroke();
  }
  // ngón cái (nằm dưới mu bàn tay)
  if (pose === 'point') cap(28, 30, 60, 44, 24, skin); else if (pose === 'grip') cap(30, 30, 72, 52, 24, skin); else cap(30, 30, 66, 60, 24, skin);
  // mu bàn tay: rộng dần từ cổ tay tới hàng khớp ngón
  P(ctx, skin, lw, () => { ctx.moveTo(-4, -31); ctx.bezierCurveTo(30, -36, 70, -44, 90, -38); ctx.quadraticCurveTo(100, 0, 90, 42); ctx.bezierCurveTo(70, 46, 30, 38, -4, 31); ctx.quadraticCurveTo(-10, 0, -4, -31); });
  // ngón: [y gốc, dài, hướng] — út, áp út, giữa, trỏ (vẽ út trước để mỗi ngón có viền riêng)
  const F = pose === 'flat' ? [[-30, 50, -0.12], [-10, 64, -0.04], [10, 70, 0.04], [30, 62, 0.11]]
    : pose === 'point' ? [[-30, 24, 0.5], [-10, 28, 0.45], [10, 28, 0.4], [30, 74, 0.03]]
    : [[-30, 26, 0.3], [-10, 30, 0.25], [10, 30, 0.2], [30, 28, 0.15]];
  ctx.strokeStyle = 'rgba(90,50,30,0.45)'; ctx.lineWidth = 2;
  F.forEach(([y, len, a], i) => {
    const c = Math.cos(a), s = Math.sin(a), x1f = 84 + c * len, y1f = y + s * len;
    cap(78, y, x1f, y1f, 20, skin);
    const straight = pose === 'flat' || (pose === 'point' && i === 3);
    ctx.strokeStyle = 'rgba(90,50,30,0.45)'; ctx.lineWidth = 2;
    if (straight) { nail(84 + c * (len - 6), y + s * (len - 6), a); crease(84 + c * len * 0.45, y + s * len * 0.45, a); }
    else { crease(84 + c * len * 0.55, y + s * len * 0.55, a, 7); } // ngón co: chỉ thấy lưng đốt, nếp gập ở khớp giữa
  });
  // khớp đốt + gân trên mu bàn tay
  ctx.strokeStyle = 'rgba(90,50,30,0.4)'; ctx.lineWidth = 2.2;
  for (const y of [-28, -9, 11, 30]) { ctx.beginPath(); ctx.arc(80, y, 6, -1.2, 1.2); ctx.stroke(); }
  ctx.strokeStyle = o.old ? 'rgba(70,90,120,0.3)' : 'rgba(90,60,40,0.14)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(4, -6); ctx.bezierCurveTo(26, -10, 46, -20, 70, -18); ctx.moveTo(8, 10); ctx.bezierCurveTo(30, 8, 50, 14, 72, 10); ctx.stroke();
  if (o.old) { ctx.strokeStyle = 'rgba(90,50,30,0.25)'; ctx.lineWidth = 1.8; for (const [x, y] of [[20, -22], [40, 24], [56, -4]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 8, y + 3, x + 14, y); ctx.stroke(); } }
  // giọt nước đọng ở đầu ngón
  if (o.wet) { ctx.fillStyle = `rgba(200,225,245,${0.9 * o.wet})`; const tip = F[3]; for (const [dx, dy, r] of [[tip[1] + 10, 4, 7], [tip[1] - 14, -12, 5], [tip[1] - 30, 10, 4.5]]) { ctx.beginPath(); ctx.ellipse(84 + dx, tip[0] + dy, r, r * 1.3, 0, 0, TAU); ctx.fill(); } }
  ctx.restore();
}

// ---------- GỐI THÊU ĐÔI CHIM ÉN (vật chứng 2) ----------
// Tâm (x, y), rộng ~200·s. o.dent 0..1 lõm như có người vừa gối đầu · o.wet 0..1 ướt sũng (vệt sẫm + giọt) · o.salt 0..1 muối khô trắng.
export function goiEn(k, x, y, s = 1, o = {}) {
  const { ctx } = k, dn = o.dent ?? 0, wet = o.wet ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, wet > 0.3 ? '#c8c0b0' : '#ece4d4', 3, () => { ctx.moveTo(-100, 0); ctx.quadraticCurveTo(-104, -40, -80, -46); ctx.quadraticCurveTo(-20, -40 + dn * 18, 0, -40 + dn * 22); ctx.quadraticCurveTo(20, -40 + dn * 18, 80, -46); ctx.quadraticCurveTo(104, -40, 100, 0); ctx.quadraticCurveTo(0, 10, -100, 0); });
  // đôi chim én thêu chỉ xanh
  ctx.strokeStyle = '#3a5a8a'; ctx.lineWidth = 3;
  for (const [bx, by, f] of [[-34, -22, 1], [30, -18, -1]]) { ctx.beginPath(); ctx.moveTo(bx - 16 * f, by + 4); ctx.quadraticCurveTo(bx - 4 * f, by - 8, bx, by); ctx.quadraticCurveTo(bx + 6 * f, by - 10, bx + 18 * f, by - 2); ctx.moveTo(bx, by); ctx.lineTo(bx + 4 * f, by + 10); ctx.stroke(); }
  if (wet > 0) { ctx.save(); ctx.globalAlpha = wet; const g = ctx.createRadialGradient(0, -22, 4, 0, -22, 80); g.addColorStop(0, 'rgba(70,80,90,0.6)'); g.addColorStop(1, 'rgba(70,80,90,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -22, 86, 28, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(200,220,235,0.9)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(-60 + i * 24, 6 + (i % 2) * 6, 3, 5, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
  if ((o.salt ?? 0) > 0) { ctx.save(); ctx.globalAlpha = o.salt; ctx.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc((R(k, i + 300) - 0.5) * 150, -10 - R(k, i + 301) * 30, 1.5 + R(k, i + 302) * 1.5, 0, TAU); ctx.fill(); } ctx.restore(); }
  ctx.restore();
}

// ---------- TẤM GƯƠNG khung gỗ mít chạm đôi chim én (vật chứng 1) ----------
// Khung đứng, tâm (x, y), cao ~420·s, rộng ~300·s. o.inside(k) vẽ thứ phản chiếu trong lòng gương (toạ độ tâm 0,0, khung ~240×360);
// o.cover 0..1 tấm vải trắng phủ · o.fog 0..1 mờ hơi nước (một vệt ngang tầm người nằm) · o.glint ánh loé · o.dk tối.
export const GUONG = { w: 300, h: 420 };
export function guong(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, w = 300, h = 420;
  aim(k, x, 0.6);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8;
  P(ctx, dk('#6a4428', d), 4, () => ctx.roundRect(-w / 2, -h / 2, w, h, [60, 60, 10, 10])); ctx.restore();
  // chạm khắc: đôi chim én trên đỉnh khung + hoa văn
  ctx.strokeStyle = dk('#3e2616', d); ctx.lineWidth = 4;
  for (const f of [-1, 1]) { ctx.beginPath(); ctx.moveTo(f * 18, -h / 2 + 30); ctx.quadraticCurveTo(f * 48, -h / 2 + 8, f * 82, -h / 2 + 26); ctx.moveTo(f * 48, -h / 2 + 18); ctx.lineTo(f * 70, -h / 2 + 40); ctx.stroke(); }
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-w / 2 + 14, -h / 2 + 80 + i * 52, 6, 0, TAU); ctx.arc(w / 2 - 14, -h / 2 + 80 + i * 52, 6, 0, TAU); ctx.stroke(); }
  // lòng gương
  const iw = 240, ih = 340, cy = 18;
  ctx.save(); ctx.beginPath(); ctx.roundRect(-iw / 2, cy - ih / 2, iw, ih, [44, 44, 6, 6]); ctx.clip();
  const g = ctx.createLinearGradient(-iw / 2, cy - ih / 2, iw / 2, cy + ih / 2); g.addColorStop(0, dk('#8a9a98', d)); g.addColorStop(1, dk('#4a5856', d)); ctx.fillStyle = g; ctx.fillRect(-iw / 2, cy - ih / 2, iw, ih);
  if (o.inside) { ctx.save(); ctx.translate(0, cy); o.inside(k); ctx.restore(); }
  // tráng thuỷ cũ: đốm bạc + vệt sáng
  ctx.fillStyle = 'rgba(30,30,28,0.25)'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc((R(k, i + 400) - 0.5) * iw, cy + (R(k, i + 401) - 0.5) * ih, 4 + R(k, i + 402) * 10, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 0.22 + 0.2 * (o.glint ?? 0); ctx.fillStyle = '#e8f0f0'; ctx.beginPath(); ctx.moveTo(-iw / 2, cy - 60); ctx.lineTo(-iw / 2 + 60, cy - ih / 2); ctx.lineTo(-iw / 2 + 100, cy - ih / 2); ctx.lineTo(-iw / 2, cy + 20); ctx.fill(); ctx.globalAlpha = 1;
  if ((o.fog ?? 0) > 0) { ctx.globalAlpha = o.fog; const fg = ctx.createRadialGradient(0, cy + 70, 10, 0, cy + 70, 140); fg.addColorStop(0, 'rgba(235,240,240,0.85)'); fg.addColorStop(1, 'rgba(235,240,240,0)'); ctx.fillStyle = fg; ctx.fillRect(-iw / 2, cy - ih / 2, iw, ih); ctx.globalAlpha = 1; }
  ctx.restore();
  // tấm vải trắng phủ
  const cv = o.cover ?? 0;
  if (cv > 0) { ctx.save(); ctx.globalAlpha = cv; P(ctx, '#f0ece2', 3, () => { ctx.moveTo(-w / 2 - 10, -h / 2 + 10); ctx.quadraticCurveTo(0, -h / 2 - 20, w / 2 + 10, -h / 2 + 10); ctx.lineTo(w / 2 + 20, h / 2 + 30); for (let xx = w / 2 + 20; xx > -w / 2 - 20; xx -= 40) ctx.lineTo(xx - 20, h / 2 + 30 + ((xx / 40) % 2 ? 12 : 0)); ctx.closePath(); }, '#b8b0a0'); ctx.strokeStyle = 'rgba(150,140,120,0.5)'; ctx.lineWidth = 2; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 50, -h / 2); ctx.quadraticCurveTo(i * 56, 0, i * 48, h / 2 + 20); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}

// ---------- BUỒNG BÀ (toàn khung, nhìn ngang): vách ván, giường gỗ kê sát vách phải, màn, đèn dầu, tấm gương treo ở vách trái đối diện giường ----------
// BUONG.bed = { x0, x1, y } mặt giường; BUONG.mid = x chỗ giữa; BUONG.ba / BUONG.toi = x chỗ bà / chỗ tôi; BUONG.guong = vị trí gương.
// o.time 'night'|'day'|'dawn'|'storm' · o.net 0..1 màn · o.lamp (đèn dầu sáng) · o.guong (tuỳ chọn truyền cho guong(): fog, cover…) · o.goi (tuỳ chọn gối giữa: dent, wet, salt) · o.goi2 (thêm gối thứ hai ở giữa — năm 2026)
export const BUONG = { bed: { x0: 760, x1: 1740, y: 800 }, mid: 1240, ba: 1560, toi: 930, guong: { x: 360, y: 470, s: 0.95 }, lamp: { x: 640, y: 690 } };
export function buongBa(k, o = {}, fn) {
  const { ctx, W, H } = k, time = o.time ?? 'night', d = { day: 0, dawn: 0.25, night: 0.45, storm: 0.55 }[time];
  ctx.fillStyle = dk('#8a6a48', d); ctx.fillRect(-300, -300, W + 600, 1300);
  ctx.strokeStyle = dk('#6a4e34', d); ctx.lineWidth = 4; for (let x = -300; x < W + 300; x += 70) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x + 6, 1000); ctx.stroke(); }
  P(ctx, dk('#4e3826', d), 3, () => ctx.rect(-300, 60, W + 600, 30));
  P(ctx, dk('#6a5038', d), 0, () => ctx.rect(-300, 900, W + 600, H + 300));
  // cửa sổ nhỏ (chớp sáng khi bão)
  P(ctx, time === 'day' ? '#a8c4cc' : '#141a22', 3, () => ctx.rect(1000, 200, 180, 160)); ctx.strokeStyle = dk('#4e3826', d); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1090, 200); ctx.lineTo(1090, 360); ctx.moveTo(1000, 280); ctx.lineTo(1180, 280); ctx.stroke();
  // tấm gương
  const G = BUONG.guong; guong(k, G.x, G.y, G.s, { dk: d * 0.6, ...(o.guong ?? {}) });
  // bàn nhỏ + đèn dầu
  P(ctx, dk('#5a3e28', d), 3, () => ctx.rect(560, 700, 170, 22)); for (const lx of [572, 712]) P(ctx, dk('#4e3424', d), 2.5, () => ctx.rect(lx, 722, 12, 178));
  if (o.lamp !== false) oil(k, BUONG.lamp.x, 700, 0.8);
  // giường gỗ
  const b = BUONG.bed;
  P(ctx, dk('#6a4428', d), 3.5, () => ctx.rect(b.x0, b.y, b.x1 - b.x0, 40)); for (const lx of [b.x0 + 10, b.x1 - 30]) P(ctx, dk('#5a3820', d), 3, () => ctx.rect(lx, b.y + 40, 20, 900 - b.y - 40));
  P(ctx, dk('#c8b890', d), 2.5, () => ctx.rect(b.x0 + 6, b.y - 12, b.x1 - b.x0 - 12, 14)); // chiếu
  P(ctx, dk('#6a4428', d), 3, () => ctx.rect(b.x1 - 20, b.y - 160, 26, 200));
  // gối giữa thêu chim én (+ gối thứ hai năm 2026)
  goiEn(k, BUONG.mid, b.y - 10, 0.9, o.goi ?? {});
  if (o.goi2) goiEn(k, BUONG.mid + 150, b.y - 10, 0.9, {});
  if (fn) fn();
  // màn
  const net = o.net ?? 0;
  if (net > 0) { ctx.save(); ctx.globalAlpha = 0.18 * net; ctx.fillStyle = '#e8e8e0'; ctx.fillRect(b.x0 - 10, 120, b.x1 - b.x0 + 20, b.y - 100); ctx.globalAlpha = 0.35 * net; ctx.strokeStyle = '#e8e8e0'; ctx.lineWidth = 2; for (let x = b.x0; x < b.x1; x += 22) { ctx.beginPath(); ctx.moveTo(x, 120); ctx.lineTo(x, b.y + 20); ctx.stroke(); } ctx.restore(); }
}

// ---------- NHÌN TỪ PHÍA GƯƠNG (toàn khung): khung gương chim én bao quanh, trong lòng là cái giường nhìn từ phía gương ----------
// Gần gương = chỗ tôi (phía ngoài); giữa = chỗ để trống có gối chim én; xa nhất = bà nằm sát vách, quay lưng về phía gương.
// o.toi: 'lie' | 'sit' | false · o.bong 0..1 bóng một người nằm nghiêng ở chỗ giữa, quay về phía lưng bà (mờ, KHÔNG rõ mặt; ≤ 0.5)
// o.goi (dent, wet) · o.ba false ẩn bà · o.baFace (bà quay ra phía gương, sáng hôm sau: vẽ bằng lie mặt nhìn gương) · o.lamp · o.flash 0..1 ánh chớp.
export function guongNhin(k, o = {}) {
  const { ctx, W, H } = k, fl = o.flash ?? 0;
  ctx.fillStyle = '#1a1410'; ctx.fillRect(-300, -300, W + 600, H + 600);
  // lòng gương (cảnh phản chiếu) — khung 1100×860 tâm (960, 520)
  ctx.save(); ctx.beginPath(); ctx.roundRect(410, 90, 1100, 860, [140, 140, 20, 20]); ctx.clip();
  const g = ctx.createLinearGradient(0, 90, 0, 950); g.addColorStop(0, '#2a3634'); g.addColorStop(1, '#1a2220'); ctx.fillStyle = g; ctx.fillRect(400, 80, 1120, 880);
  // vách xa (vách bà quay mặt vào)
  P(ctx, '#4a3a2a', 0, () => ctx.rect(400, 80, 1120, 470)); ctx.strokeStyle = 'rgba(30,22,16,0.6)'; ctx.lineWidth = 4; for (let x = 420; x < 1520; x += 64) { ctx.beginPath(); ctx.moveTo(x, 80); ctx.lineTo(x + 4, 550); ctx.stroke(); }
  // giường nhìn từ đầu/chân: ba lớp từ xa tới gần
  P(ctx, '#5a3e26', 3, () => ctx.rect(430, 540, 1060, 30));
  // mặt chiếu (sáng hơn nền) để bóng người ở chỗ giữa nổi lên
  P(ctx, '#8a7a58', 2.5, () => { ctx.moveTo(440, 570); ctx.lineTo(1480, 570); ctx.lineTo(1510, 805); ctx.lineTo(410, 805); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(60,48,30,0.35)'; ctx.lineWidth = 2; for (let y = 590; y < 800; y += 18) { ctx.beginPath(); ctx.moveTo(430, y); ctx.lineTo(1500, y); ctx.stroke(); }
  if (o.ba !== false) { if (o.baFace) lie(k, 1180, 640, 330, { ...BA, hat: null, face: o.baFace === true ? 'calm' : o.baFace, tears: o.tears ?? 0, vw: 1 }); else namQuay(k, 1000, 640, 420, { hair: '#b8b2a8', top: '#4e5a66', blanket: '#6a4a4a', shake: o.shake ?? 0 }); }
  goiEn(k, 780, 735, 1.1, o.goi ?? {});
  // bóng người ở chỗ giữa (rất mờ, không mặt)
  const bg = Math.min(0.5, o.bong ?? 0);
  if (bg > 0) { ctx.save(); ctx.globalAlpha = bg; ctx.filter = 'blur(4px)'; P(ctx, '#0a0c10', 0, () => { ctx.moveTo(700, 760); ctx.quadraticCurveTo(760, 660, 960, 668); ctx.quadraticCurveTo(1200, 676, 1320, 748); ctx.quadraticCurveTo(1040, 786, 700, 760); }); P(ctx, '#0a0c10', 0, () => ctx.arc(800, 690, 50, 0, TAU)); ctx.restore(); }
  // gần nhất: mép giường phía ngoài + tôi
  P(ctx, '#6a4428', 3.5, () => ctx.rect(410, 800, 1100, 60));
  if (o.toi === 'lie') lie(k, 1180, 790, 260, { ...TOI, face: o.toiFace ?? 'sleep' });
  if (o.toi === 'sit') ch(k, 1250, 960, 300, { ...TOI, view: 'front', action: 'sit', face: o.toiFace ?? 'fear', arms: 'chest' });
  if (o.lamp) { const lg = ctx.createRadialGradient(560, 600, 10, 560, 600, 420); lg.addColorStop(0, 'rgba(255,190,100,0.35)'); lg.addColorStop(1, 'rgba(255,190,100,0)'); ctx.fillStyle = lg; ctx.fillRect(400, 80, 1120, 880); }
  // ám xanh gương cũ + chớp
  ctx.fillStyle = 'rgba(80,120,120,0.18)'; ctx.fillRect(400, 80, 1120, 880);
  if (fl > 0) { ctx.fillStyle = `rgba(220,235,255,${0.55 * fl})`; ctx.fillRect(400, 80, 1120, 880); }
  ctx.fillStyle = 'rgba(30,30,28,0.25)'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(420 + R(k, i + 500) * 1080, 100 + R(k, i + 501) * 840, 6 + R(k, i + 502) * 16, 0, TAU); ctx.fill(); }
  ctx.restore();
  // khung gỗ chạm chim én
  ctx.save(); ctx.lineWidth = 56; ctx.strokeStyle = '#5e3c22'; ctx.beginPath(); ctx.roundRect(410, 90, 1100, 860, [140, 140, 20, 20]); ctx.stroke();
  ctx.lineWidth = 4; ctx.strokeStyle = '#2e1c10'; ctx.beginPath(); ctx.roundRect(382, 62, 1156, 916, [160, 160, 30, 30]); ctx.stroke(); ctx.beginPath(); ctx.roundRect(438, 118, 1044, 804, [120, 120, 12, 12]); ctx.stroke();
  for (const f of [-1, 1]) { ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(960 + f * 40, 80); ctx.quadraticCurveTo(960 + f * 120, 40, 960 + f * 200, 74); ctx.moveTo(960 + f * 120, 56); ctx.lineTo(960 + f * 170, 104); ctx.stroke(); }
  ctx.restore();
  aim(k, 960, 0.5);
}

// ---------- LÀNG BIỂN (toàn khung): đồi cát, rặng phi lao, biển xa, nhà ngói thấp, thuyền nằm trên cát ----------
// o.time 'day'|'dusk'|'storm'|'night'|'dawn' · o.halo (quầng quanh mặt trời/trăng — điềm bão) · o.wind 0..1 phi lao nghiêng · o.house (vẽ nhà bà, x 1300) · o.boats
export const LANG = { sand: 860, sea: 560, house: 1300 };
export function langBien(k, o = {}) {
  const { ctx, W, H } = k, t = k.gt ?? 0, time = o.time ?? 'day', wd = o.wind ?? (time === 'storm' ? 1 : 0.15);
  const SK = { day: ['#9ec0d0', '#e8e4d8'], dusk: ['#5a5a7a', '#e0a070'], storm: ['#262a32', '#4a4e56'], night: ['#0a0e16', '#1a2230'], dawn: ['#4a5a70', '#d0b090'] }[time];
  const d = { day: 0, dusk: 0.2, storm: 0.45, night: 0.6, dawn: 0.3 }[time];
  const g = ctx.createLinearGradient(0, -300, 0, LANG.sea); g.addColorStop(0, SK[0]); g.addColorStop(1, SK[1]); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, LANG.sea + 300);
  if (o.halo) { ctx.save(); ctx.strokeStyle = 'rgba(240,220,180,0.45)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(1500, 200, 120, 0, TAU); ctx.stroke(); P(ctx, '#f0e0b0', 0, () => ctx.arc(1500, 200, 34, 0, TAU)); ctx.restore(); }
  if (time === 'storm') for (let i = 0; i < 8; i++) P(ctx, 'rgba(20,22,28,0.7)', 0, () => ctx.ellipse(((i * 300 + t * 40) % (W + 600)) - 300, 100 + (i % 3) * 60, 280, 80, 0, 0, TAU));
  // biển
  P(ctx, dk('#4a6a78', d), 0, () => ctx.rect(-300, LANG.sea, W + 600, 200)); ctx.strokeStyle = `rgba(230,240,240,${0.3 + 0.3 * wd})`; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const yy = LANG.sea + 16 + i * 26; ctx.beginPath(); for (let x = -300; x < W + 300; x += 40) ctx.lineTo(x, yy + Math.sin(x * 0.012 + t * (1 + wd * 2) + i) * (3 + 10 * wd)); ctx.stroke(); }
  // đồi cát
  P(ctx, dk('#d8c49a', d), 0, () => { ctx.moveTo(-300, 760); ctx.quadraticCurveTo(300, 660, 800, 740); ctx.quadraticCurveTo(1300, 690, W + 300, 760); ctx.lineTo(W + 300, H + 300); ctx.lineTo(-300, H + 300); });
  // phi lao
  for (const [x, s] of [[80, 1], [260, 0.8], [1720, 1.1], [1860, 0.85]]) { ctx.save(); ctx.translate(x, 760); ctx.rotate(wd * 0.12 * Math.sin(t * 2 + x)); ctx.scale(s, s); P(ctx, dk('#5a4a3a', d), 2, () => ctx.rect(-8, -300, 16, 300)); for (let j = 0; j < 7; j++) P(ctx, dk('#3e5a3a', d), 0, () => ctx.ellipse(wd * 20, -300 + j * 36, 70 - j * 4, 26, 0, 0, TAU)); ctx.restore(); }
  // nhà bà
  if (o.house !== false) { const hx = LANG.house; P(ctx, dk('#d8ccb0', d), 3, () => ctx.rect(hx - 260, 600, 520, 220)); P(ctx, dk('#8a4a3a', d), 3, () => { ctx.moveTo(hx - 300, 610); ctx.lineTo(hx - 220, 520); ctx.lineTo(hx + 220, 520); ctx.lineTo(hx + 300, 610); ctx.closePath(); }); P(ctx, dk('#3a2c20', d), 3, () => ctx.rect(hx - 50, 690, 100, 130)); P(ctx, dk('#6a8a9a', d), 3, () => ctx.rect(hx - 200, 670, 90, 70)); P(ctx, dk('#6a8a9a', d), 3, () => ctx.rect(hx + 110, 670, 90, 70)); }
  // thuyền nằm trên cát
  if (o.boats !== false) for (const [bx, s] of [[520, 1], [860, 0.8]]) { ctx.save(); ctx.translate(bx, 830); ctx.scale(s, s); P(ctx, dk('#4a6a8a', d), 3, () => { ctx.moveTo(-170, -50); ctx.quadraticCurveTo(-120, 10, 0, 12); ctx.quadraticCurveTo(120, 10, 180, -56); ctx.lineTo(150, -40); ctx.quadraticCurveTo(0, -20, -150, -36); ctx.closePath(); }); P(ctx, dk('#c84a3a', d), 0, () => ctx.rect(-150, -42, 300, 8)); ctx.restore(); }
}

// ---------- MỘ GIÓ trên đồi cát (vật chứng 3): nấm cát, cọc + tấm bia gỗ mục "HỒ VĂN LƯU / 1935 – 1983", cái nón cũ ----------
// Tâm chân mộ (x, y). o.huong (số nén), o.burn, o.fresh (cát mới vun) · o.dk
export function moGio(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0;
  aim(k, x, 0.8);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, dk(o.fresh ? '#e0cc9e' : '#cdb88c', d), 3, () => { ctx.moveTo(-170, 0); ctx.quadraticCurveTo(0, -110, 170, 0); ctx.closePath(); });
  P(ctx, dk('#7a6448', d), 3, () => ctx.rect(-10, -230, 20, 180));
  P(ctx, dk('#9a8462', d), 3, () => ctx.roundRect(-70, -260, 140, 96, 6));
  ctx.save(); ctx.fillStyle = dk('#2e2418', d); ctx.font = '800 20px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('HỒ VĂN LƯU', 0, -218); ctx.font = '700 18px "Be Vietnam Pro"'; ctx.fillText('1935 – 1983', 0, -188); ctx.restore();
  // nón cũ úp nghiêng trên mộ
  P(ctx, dk('#b8a070', d), 2.5, () => { ctx.moveTo(40, -40); ctx.lineTo(110, -86); ctx.lineTo(150, -18); ctx.closePath(); });
  ctx.restore();
  if (o.huong) { // nén hương cắm trước mộ
    const t = k.gt ?? 0;
    for (let i = 0; i < o.huong; i++) { const hx = x - 60 * s + i * 12 * s, top = y - (120 - (o.burn ?? 0) * 60) * s; ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(hx, y - 10 * s); ctx.lineTo(hx, top); ctx.stroke(); ctx.fillStyle = 'rgba(255,140,60,0.95)'; ctx.beginPath(); ctx.arc(hx, top, 5 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(220,220,225,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx, top); for (let j = 1; j < 10; j++) ctx.lineTo(hx + Math.sin(t * 1.4 + j * 0.7 + i) * 6 * j * 0.4, top - j * 14 * s); ctx.stroke(); }
  }
}

// ---------- BÃO ĐÊM (phủ lên cảnh): mưa xiên + chớp (k.flash) — gọi sau shade ----------
export function bao(k, a = 1, flashCue = null) {
  const { ctx, W, H } = k, t = k.gt ?? 0;
  ctx.save(); ctx.strokeStyle = `rgba(200,210,225,${0.35 * a})`; ctx.lineWidth = 2;
  for (let i = 0; i < 160; i++) { const x = ((R(k, i + 700) * (W + 600) + t * 900) % (W + 600)) - 300, y = ((R(k, i + 701) * (H + 400) + t * 1400) % (H + 400)) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 30, y + 60); ctx.stroke(); }
  ctx.restore();
  if (flashCue != null) k.flash(flashCue, 0.7, '220,235,255');
}
