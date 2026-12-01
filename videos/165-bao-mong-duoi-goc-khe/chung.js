// Báo Mộng | Dưới Gốc Khế, Một Gang Tay — phần dùng chung cho mọi hinh-N.js (agent vẽ chỉ dùng, không sửa).
// Khung dọc 1080×1920 (từ 24/11/2026): cảnh vẫn vẽ trên thế giới ngang 1920×1080, doc() trong video.js chiếu vào khung dọc
// (độ phóng 1,2 → mỗi lúc chỉ thấy ~900px bề ngang quanh nhân vật; máy quay tự bám doll()). Xem channel/neu-ban-la-so-tay-ve.md.
import { AMBER, COLD, PAPER, shade, cold, oil } from '/channel/nhan-gian.js';
import { doll } from '/channel/nhan-gian-doll.js';
import { sanNha } from '/channel/nhan-gian-babi.js';

export { AMBER, COLD, PAPER };
const TAU = Math.PI * 2, LINE = '#2c1f17';
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const R = (k, i) => k.rand(i);

// ---------- nhân vật (búp bê, quần áo nông thôn Bắc Bộ) ----------
// 2003
export const ONG = { kind: 'old', skin: '#c49a76', hair: 'short', hairColor: '#b8b2a8', top: '#5a4a3a', topStyle: 'baba', pants: '#2a2622', shoes: '#4a3a2a' };
export const ONG_MO = { ...ONG, top: '#e8e4d8', topStyle: 'shirt', pants: '#3a3a3a' };             // trong mơ: áo blu trắng cũ của trạm xá
export const BO = { kind: 'man', skin: '#c8966e', hair: 'short', hairColor: '#1e1610', top: '#5e6a52', topStyle: 'shirt', pants: '#2e3238', shoes: '#3a2e24' };
export const ME = { kind: 'woman', skin: '#e0b892', hair: 'bun', hairColor: '#1e1610', top: '#8a6a72', topStyle: 'canh', print: 'flower', pants: '#23211f', shoes: '#5a4a3a' };
export const TOI = { kind: 'kid', skin: '#e8c09c', hair: 'buzz', hairColor: '#1e1610', top: '#6a8a9a', topStyle: 'tee', sleeve: 'short', pants: '#3a3e4a', shoes: '#6a5a4a' };
export const CHU = { kind: 'man', skin: '#c08c64', hair: 'spiky', hairColor: '#1e1610', top: '#8a5a3a', topStyle: 'tee', sleeve: 'short', pants: '#34404e', roll: true, shoes: '#3a2e24' }; // chú Toàn
export const MUI = { kind: 'old', skin: '#d0a888', hair: 'bun', hairColor: '#d8d4cc', top: '#5e5868', topStyle: 'baba', pants: '#23211f', shoes: '#4a3a2a', hat: 'khan', hatColor: '#3a3438' }; // bà Mùi 81 tuổi
export const TAO = { kind: 'old', skin: '#b88c68', hair: 'bald', hairColor: '#a8a29a', top: '#6a6a5a', topStyle: 'baba', pants: '#2a2622', shoes: '#4a3a2a' }; // cụ Tảo
export const THANH = { kind: 'old', skin: '#dcb898', hair: 'bun', hairColor: '#9a948c', top: '#ece8de', topStyle: 'shirt', pants: '#2a2a30', shoes: '#5a4a3a', hat: 'non', hatColor: '#c8b88a' }; // bà giáo 58 tuổi
// 1967–1968 (hồi tưởng, phủ cold())
export const ONG_67 = { kind: 'man', skin: '#c49a76', hair: 'short', hairColor: '#1e1610', top: '#e8e4d8', topStyle: 'shirt', pants: '#3a3a3a', shoes: '#4a3a2a' }; // y sĩ 42 tuổi, áo blu
export const BANOI_67 = { kind: 'woman', skin: '#dcb28e', hair: 'bun', hairColor: '#241a12', top: '#5e4634', topStyle: 'baba', pants: '#1e1c1a', shoes: '#4a3a2a', hat: 'moquo' };
export const MUI_67 = { kind: 'woman', skin: '#d8ae88', hair: 'bun', hairColor: '#241a12', top: '#e8e4d8', topStyle: 'shirt', pants: '#2a2a2a', shoes: '#4a3a2a' };
export const THANH_67 = { kind: 'woman', skin: '#ecc8a4', hair: 'long', hairColor: '#1e1610', top: '#9ab0c0', topStyle: 'shirt', pants: '#2a2a30', shoes: '#5a4a3a' };
// 2026
export const TOI_LON = { kind: 'man', skin: '#e0b48e', hair: 'short', hairColor: '#1e1610', top: '#3e4a5a', topStyle: 'shirt', pants: '#2a2a30', shoes: '#3a2e24' };
export const CON = { kind: 'kid', skin: '#ecc8a4', hair: 'short', hairColor: '#1e1610', top: '#c8a24a', topStyle: 'tee', sleeve: 'short', pants: '#3a3e4a', shoes: '#6a5a4a' };

export const ch = (k, x, y, h, o) => doll(k, x, y, h, o);
export const lie = (k, x, y, h, o) => k.group({ x, y, r: -Math.PI / 2 }, () => doll(k, 0, 0, h, { ...o, shadow: false, arms: o.arms ?? 'down' }));

// ---------- hàm phụ ----------
export const after = (k, c, off = 0) => k.t > k.cue(c, off);
export const black = (k, c = '#07060a') => { k.ctx.fillStyle = c; k.ctx.fillRect(-300, -300, k.W + 600, k.H + 600); };
export const zoom = (k, cx, cy, s, fn) => k.group({ x: cx, y: cy, s }, () => k.group({ x: -cx, y: -cy }, fn));
// Đồ vật cận cảnh không có nhân vật: báo cho máy quay khung dọc nhìn vào (x, y thế giới). Gọi trong draw.
export const aim = (k, x, w = 1) => { if (k._vprobe) { const m = k.ctx.getTransform(); k._vprobe.push({ x: m.a * x + m.e, w }); } };

// ---------- CÂY KHẾ giữa sân (vật chứng) ----------
// Gốc tại (x, y), cao ~620·s. o.dk tối (đêm 0.3–0.5), o.fruit (true), o.fallen (số quả rụng dưới đất), o.hole 0..1 (hố đào trước gốc),
// o.box 0..1 (hộp sắt lộ trong hố), o.marks (true: hai hàng vạch khắc trên thân, nhìn xa), o.sway (lá rung).
export const KHE = { x: 1250, y: 940 };
export function cayKhe(k, x = KHE.x, y = KHE.y, s = 1, o = {}) {
  const { ctx } = k, dk = o.dk ?? 0, t = k.gt ?? 0, sw = (o.sway ?? 1) * Math.sin(t * 0.9) * 4;
  const C = (c) => (dk ? shadeHex(c, dk) : c);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // hố + đất đào
  const hole = o.hole ?? 0;
  if (hole > 0) {
    P(ctx, C('#6a4a32'), 3, () => ctx.ellipse(-150, 6, 150 * hole + 20, 26 * hole + 6, 0, 0, TAU));
    P(ctx, C('#2a1c12'), 0, () => ctx.ellipse(-130, 10, 110 * hole, 20 * hole, 0, 0, TAU));
    P(ctx, C('#7a5a3e'), 3, () => { ctx.moveTo(-330, 20); ctx.quadraticCurveTo(-300, -40 * hole, -250, 18); ctx.closePath(); });
  }
  // thân: gốc loe, rễ nổi
  P(ctx, C('#5e4430'), 3.5, () => { ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-40, -40, -36, -120); ctx.quadraticCurveTo(-46, -260, -20, -360); ctx.lineTo(24, -360); ctx.quadraticCurveTo(40, -250, 36, -120); ctx.quadraticCurveTo(42, -40, 80, 0); ctx.closePath(); });
  for (const [a, b] of [[-70, -130], [80, 140], [-20, -60]]) P(ctx, null, 7, () => { ctx.moveTo(a * 0.5, -6); ctx.quadraticCurveTo(a, 0, b, 8); }, C('#4a3424'));
  ctx.strokeStyle = C('#4a3424'); ctx.lineWidth = 2.5; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-20 + i * 8, -30 - i * 40); ctx.quadraticCurveTo(-10 + i * 6, -60 - i * 40, -18 + i * 7, -90 - i * 40); ctx.stroke(); }
  if (o.marks) { ctx.strokeStyle = C('#d8c49a'); ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-30, -60 - i * 26); ctx.lineTo(-8, -60 - i * 26); ctx.stroke(); } for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(8, -50 - i * 22); ctx.lineTo(28, -50 - i * 22); ctx.stroke(); } }
  // cành
  for (const [x2, y2, w] of [[-200, -470, 16], [190, -500, 16], [-40, -560, 14], [90, -420, 10]]) P(ctx, null, w, () => { ctx.moveTo(0, -340); ctx.quadraticCurveTo(x2 * 0.4, -430, x2, y2); }, C('#5e4430'));
  // tán lá: nhiều cụm
  ctx.save(); ctx.translate(sw, 0);
  for (let i = 0; i < 16; i++) { const a = R(k, i + 700) * TAU, rr = 80 + R(k, i + 701) * 240, cx = Math.cos(a) * rr * 1.25, cy = -500 + Math.sin(a) * rr * 0.55; P(ctx, C(i % 3 ? '#4e6a34' : '#5e7a3e'), 3, () => ctx.ellipse(cx, cy, 120 + R(k, i + 702) * 40, 70 + R(k, i + 703) * 20, 0, 0, TAU)); }
  for (let i = 0; i < 12; i++) { const a = R(k, i + 720) * TAU, rr = 60 + R(k, i + 721) * 220; P(ctx, C('#6e8a48'), 0, () => ctx.ellipse(Math.cos(a) * rr * 1.2, -520 + Math.sin(a) * rr * 0.5, 60, 30, 0.3, 0, TAU)); }
  // hoa khế tím li ti
  ctx.fillStyle = C('#a07ab0'); for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc((R(k, i + 760) - 0.5) * 560, -360 - R(k, i + 761) * 300, 3.5, 0, TAU); ctx.fill(); }
  if (o.fruit !== false) for (let i = 0; i < 11; i++) qua(k, (R(k, i + 740) - 0.5) * 520, -330 - R(k, i + 741) * 150, 0.9, C, (R(k, i + 742) - 0.5) * 0.8);
  ctx.restore();
  // quả rụng dưới đất
  for (let i = 0; i < (o.fallen ?? 0); i++) qua(k, (R(k, i + 780) - 0.5) * 700, 20 + R(k, i + 781) * 60, 0.9, C, 1.4 + R(k, i + 782), true); // khế rụng còn xanh
  // hộp sắt lộ trong hố, rễ ôm
  if ((o.box ?? 0) > 0) { ctx.save(); ctx.globalAlpha = o.box; hopSat(k, -120, 8, 0.55, { roots: 1, dk }); ctx.restore(); }
  ctx.restore();
}
// Quả khế (múi khế vàng xanh), tâm (x, y) trong hệ toạ độ hiện tại.
function qua(k, x, y, s, C, r = 0, green = false) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  P(ctx, C(green ? '#8aa848' : '#c8c050'), 2.5, () => ctx.ellipse(0, 0, 14, 30, 0, 0, TAU));
  ctx.strokeStyle = C('#8a8a2a'); ctx.lineWidth = 2; for (const dx of [-6, 6]) { ctx.beginPath(); ctx.moveTo(dx, -26); ctx.quadraticCurveTo(dx * 1.6, 0, dx, 26); ctx.stroke(); }
  ctx.restore();
}
export function quaKhe(k, x, y, s = 1, r = 0) { qua(k, x, y, s, (c) => c, r); }
function shadeHex(c, dk) { const n = parseInt(c.slice(1), 16), f = 1 - dk; return `rgb(${Math.round((n >> 16) * f)},${Math.round(((n >> 8) & 255) * f)},${Math.round((n & 255) * f)})`; }

// Sân nhà tôi có cây khế: nhà ngói ba gian (bên trái), sân gạch, cây khế ở KHE. o.time 'day'|'dusk'|'night'|'dawn', o như cayKhe.
export function sanKhe(k, o = {}) {
  sanNha(k, { time: o.time === 'dawn' ? 'dusk' : (o.time ?? 'day'), moon: o.moon ?? false, line: o.line });
  const dk = o.dk ?? ({ night: 0.45, dusk: 0.15, dawn: 0.2 }[o.time] ?? 0);
  cayKhe(k, KHE.x, KHE.y, o.s ?? 1, { ...o, dk });
}

// ---------- vạch khắc trên thân khế, nhìn gần (toàn khung) ----------
// Hai hàng vạch: trái = của bố (1969 → 1985, số năm "69"… cạnh vạch), phải = của tôi (1993 → 2002).
// Vạch thấp nhất hàng bố có thêm "8-8" (o.hi8 0..1 tô sáng). o.newMark 0..1: vạch mới năm 2003 (tôi đang khắc), o.knife.
export function vachKhe(k, o = {}) {
  const { ctx, W, H } = k;
  ctx.fillStyle = '#4a3424'; ctx.fillRect(-300, -300, W + 600, H + 600);
  // thớ vỏ cây
  P(ctx, '#5e4430', 0, () => ctx.rect(560, -300, 800, H + 600));
  ctx.strokeStyle = '#3e2c1e'; ctx.lineWidth = 5; for (let i = 0; i < 14; i++) { const x = 580 + i * 56 + R(k, i + 800) * 20; ctx.beginPath(); ctx.moveTo(x, -300); for (let y = -300; y < H + 300; y += 80) ctx.lineTo(x + Math.sin(y * 0.01 + i) * 10, y); ctx.stroke(); }
  for (let i = 0; i < 10; i++) P(ctx, 'rgba(30,20,12,0.35)', 0, () => ctx.ellipse(600 + R(k, i + 820) * 700, R(k, i + 821) * H, 60, 18, 0.2, 0, TAU));
  const mark = (x, y, w, label, hi) => {
    ctx.strokeStyle = '#2a1c12'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x + w, y - 3); ctx.stroke();
    ctx.strokeStyle = '#e0cc9e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y - 5); ctx.stroke();
    if (label) { ctx.save(); ctx.font = '700 30px "IBM Plex Mono"'; ctx.textAlign = 'left'; if (hi) { ctx.fillStyle = `rgba(242,178,74,${0.45 * hi})`; ctx.fillRect(x + w + 8, y - 26, ctx.measureText(label).width + 16, 40); } ctx.fillStyle = '#d8c49a'; ctx.fillText(label, x + w + 16, y + 6); ctx.restore(); }
  };
  // hàng của bố: 1969 (thấp nhất) → 1985, khoảng cách theo chiều cao lớn dần
  // (chỉ vạch thấp nhất có chữ số "8-8-69"; các vạch khác không ghi số)
  for (let i = 0; i < 17; i++) mark(640, 1010 - i * 48, 90, i === 0 ? '8-8-69' : null, i === 0 ? (o.hi8 ?? 0) : 0);
  // hàng của tôi: 1993 → 2002 (10 vạch)
  for (let i = 0; i < 10; i++) mark(1030, 1020 - i * 40, 80, null);
  const nm = o.newMark ?? 0; // vạch năm 2003 tôi đang khắc (trên cùng hàng phải)
  if (nm > 0) { ctx.save(); ctx.beginPath(); ctx.rect(1020, 600, 10 + 80 * nm, 40); ctx.clip(); mark(1030, 620, 80, null); ctx.restore(); }
}

// ---------- HỘP SẮT (vật chứng 1): hộp luộc kim tiêm của trạm xá, han gỉ, nắp có chữ thập đỏ mờ ----------
// Tâm đáy (x, y), rộng ~360·s. o.open 0..1 (nắp mở hé lên), o.roots 0..1 (rễ khế ôm bốn góc), o.dk, o.inside (gói vải điều + vòng khi mở).
export function hopSat(k, x, y, s = 1, o = {}) {
  const { ctx } = k, op = o.open ?? 0, C = (c) => (o.dk ? shadeHex(c, o.dk) : c);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, C('#6e4a34'), 4, () => ctx.roundRect(-180, -150, 360, 150, 14));
  for (let i = 0; i < 18; i++) P(ctx, C(i % 2 ? '#8a4a2a' : '#5a3424'), 0, () => ctx.ellipse(-160 + R(k, i + 860) * 320, -140 + R(k, i + 861) * 130, 12 + R(k, i + 862) * 18, 8 + R(k, i + 863) * 10, 0, 0, TAU));
  if (op > 0 && o.inside !== false) { P(ctx, C('#2a1a12'), 0, () => ctx.roundRect(-166, -150, 332, 30, 8)); P(ctx, C('#9a3a2e'), 3, () => ctx.ellipse(-20, -150, 110, 24, 0, Math.PI, TAU)); }
  ctx.save(); ctx.translate(-180, -150); ctx.rotate(-op * 1.1);
  P(ctx, C('#7a5038'), 4, () => ctx.roundRect(0, -36, 360, 40, 12));
  for (let i = 0; i < 8; i++) P(ctx, C('#8e4e2c'), 0, () => ctx.ellipse(20 + R(k, i + 880) * 320, -20 + R(k, i + 881) * 16, 14, 6, 0, 0, TAU));
  ctx.fillStyle = C('rgba(170,50,40,0.55)'); ctx.fillRect(162, -30, 36, 12); ctx.fillRect(174, -34, 12, 22);
  ctx.restore();
  if ((o.roots ?? 0) > 0) { ctx.globalAlpha *= o.roots; for (const [a, b, c2, d] of [[-230, -170, -150, 10], [230, -180, 150, 6], [-60, -220, 40, -120], [-240, -40, -120, -150], [250, -30, 120, -150]]) P(ctx, null, 13, () => { ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c2) / 2, (b + d) / 2 - 30, c2, d); }, C('#5a3e2a')); }
  ctx.restore();
}

// ---------- VÒNG BẠC (vật chứng 2): vòng trẻ con, hai quả chuông nhỏ ----------
// Cận cảnh tâm (x, y), bán kính r. o.tarnish 0..1 (đen xỉn → khều sạch), o.text khắc mặt trong ('LƯƠNG AN'), o.p (chữ hiện dần),
// o.ring 0..1 (chuông rung: lắc + vòng âm thanh), o.held (true: hai ngón tay cầm phía trên).
export function vongBac(k, x, y, r = 220, o = {}) {
  const { ctx } = k, tn = o.tarnish ?? 0.7, ring = o.ring ?? 0, t = k.gt ?? 0;
  const sh = ring * Math.sin(t * 40) * 0.05;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.1 + sh);
  ctx.lineWidth = r * 0.16 + 8; ctx.strokeStyle = '#1a1612'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.6, 0, 0, TAU); ctx.stroke();
  const g = ctx.createLinearGradient(-r, -r, r, r);
  const L = (a, b) => (tn > 0.5 ? a : b);
  g.addColorStop(0, L('#7a7872', '#eef1f5')); g.addColorStop(0.5, L('#45433f', '#a3aab3')); g.addColorStop(1, L('#86837c', '#e2e6eb'));
  ctx.lineWidth = r * 0.16; ctx.strokeStyle = g; ctx.stroke();
  // hoa văn chấm
  ctx.fillStyle = L('#5a5852', '#c8ced6'); for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r * 0.6, r * 0.018, 0, TAU); ctx.fill(); }
  // hai quả chuông
  for (const [a, dx] of [[Math.PI * 0.42, -1], [Math.PI * 0.58, 1]]) {
    const bx = Math.cos(a) * r, by = Math.sin(a) * r * 0.6, sw = ring * Math.sin(t * 34 + dx) * 0.4;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(sw);
    ctx.strokeStyle = '#1a1612'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, r * 0.1); ctx.stroke();
    P(ctx, L('#6a6862', '#d8dde3'), 3, () => ctx.arc(0, r * 0.18, r * 0.085, 0, TAU), '#1a1612');
    ctx.fillStyle = '#1a1612'; ctx.fillRect(-r * 0.05, r * 0.2, r * 0.1, r * 0.012);
    ctx.restore();
  }
  if (ring > 0) for (let i = 0; i < 2; i++) { const u = ((t * 1.6 + i * 0.5) % 1); ctx.strokeStyle = `rgba(230,235,245,${0.5 * ring * (1 - u)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, r * 0.75, r * (0.15 + u * 0.4), Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
  if (o.held) { P(ctx, '#d8b090', 3, () => ctx.ellipse(-r * 0.1, -r * 0.62, r * 0.12, r * 0.07, -0.4, 0, TAU)); P(ctx, '#d8b090', 3, () => ctx.ellipse(r * 0.08, -r * 0.7, r * 0.1, r * 0.06, 0.3, 0, TAU)); }
  ctx.restore();
  if (o.text) k.text(o.text, x, y + 4, { size: o.size ?? r * 0.2, font: 'title', color: tn > 0.5 ? '#cfc9bc' : '#f2f4f7', outline: '#000', outlineWidth: 6, p: o.p ?? 1, fx: 'write' });
}

// ---------- TỜ GIẤY XÉ TỪ SỔ ĐỠ ĐẺ (vật chứng 3), chữ viết tay của ông. Toàn khung. ----------
// n: số dòng đã hiện, o.hi: chỉ số dòng tô vàng.
export const PHIEU = ['Ngày 8 tháng 8 năm 1967', 'Sản phụ: Ngô Thị Thanh, 22 tuổi', 'Con trai. Nặng 2 cân 9', 'Tên con: An', 'Y sĩ đỡ: Đỗ Văn Hiển'];
export function phieu(k, n = PHIEU.length, o = {}) {
  const { ctx, W, H } = k; ctx.fillStyle = o.bg ?? '#1a130d'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.save(); ctx.translate(960, 540); ctx.rotate(0.025);
  P(ctx, '#d8cca8', 3, () => { ctx.moveTo(-400, -300); ctx.lineTo(400, -300); ctx.lineTo(400, 300); for (let x = 400; x > -400; x -= 40) ctx.lineTo(x - 20, 300 + (x % 80 ? 10 : -6)); ctx.lineTo(-400, 300); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(90,110,150,0.35)'; ctx.lineWidth = 2; for (let y = -210; y < 280; y += 80) { ctx.beginPath(); ctx.moveTo(-370, y + 20); ctx.lineTo(370, y + 20); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(160,60,50,0.4)'; ctx.beginPath(); ctx.moveTo(-300, -300); ctx.lineTo(-300, 300); ctx.stroke();
  ctx.fillStyle = 'rgba(120,80,40,0.18)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse((R(k, i + 900) - 0.5) * 700, (R(k, i + 901) - 0.5) * 500, 60, 40, 0, 0, TAU); ctx.fill(); }
  ctx.font = 'italic 500 40px "Playfair Display"'; ctx.textAlign = 'left';
  PHIEU.slice(0, n).forEach((l, i) => { const y = -200 + i * 80; if (o.hi === i || (Array.isArray(o.hi) && o.hi.includes(i))) { ctx.fillStyle = 'rgba(232,180,80,0.35)'; ctx.fillRect(-290, y - 40, 660, 56); } ctx.fillStyle = 'rgba(36,48,84,0.95)'; ctx.fillText(l, -280, y); });
  ctx.restore();
}

// ---------- NGÔI MỘ NHỎ không bia (ở góc nghĩa địa, cạnh phần mộ họ Đỗ) ----------
// Tâm chân mộ (x, y). o.bia: chữ trên tấm bia nhỏ (cảnh kết: 'ĐỖ VĂN HOÀ'), o.huong: số nén hương cắm, o.burn 0..1 (đã cháy),
// o.weed (cỏ mọc), o.dk.
export function moNho(k, x, y, s = 1, o = {}) {
  const { ctx } = k, C = (c) => (o.dk ? shadeHex(c, o.dk) : c);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, C('#7a7050'), 3, () => { ctx.moveTo(-120, 0); ctx.quadraticCurveTo(0, -80, 120, 0); ctx.closePath(); });
  if (o.weed !== false) { ctx.strokeStyle = C('#5e7a3e'); ctx.lineWidth = 3; for (let i = 0; i < 14; i++) { const gx = -110 + i * 16; ctx.beginPath(); ctx.moveTo(gx, -4); ctx.lineTo(gx + 4, -24 - (i % 3) * 8); ctx.stroke(); } }
  if (o.bia) { P(ctx, C('#b8b0a0'), 3, () => ctx.roundRect(-46, -150, 92, 120, 8)); ctx.save(); ctx.fillStyle = C('#3a2c20'); ctx.font = '700 15px "Be Vietnam Pro"'; ctx.textAlign = 'center'; o.bia.split('\n').forEach((l, i) => ctx.fillText(l, 0, -118 + i * 22)); ctx.restore(); }
  ctx.restore();
  if (o.huong) huong(k, x + (o.bia ? 70 : 0) * s, y - 30 * s, o.huong, o.burn ?? 0, s);
}
// Bó nén hương cắm đất: chân tại (x, y), n nén, burn 0..1 (cháy bao nhiêu), đầu đỏ + khói.
export function huong(k, x, y, n = 3, burn = 0, s = 1) {
  const { ctx } = k, t = k.gt ?? 0, L = 150 * s * (1 - burn * 0.6);
  for (let i = 0; i < n; i++) {
    const dx = (i - (n - 1) / 2) * 14 * s, a = (i - (n - 1) / 2) * 0.08;
    const tx = x + dx + Math.sin(a) * L, ty = y - Math.cos(a) * L;
    ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(x + dx, y); ctx.lineTo(x + dx + Math.sin(a) * 50 * s, y - 50 * s); ctx.stroke();
    ctx.strokeStyle = '#6a4a32'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(x + dx + Math.sin(a) * 50 * s, y - 50 * s); ctx.lineTo(tx, ty); ctx.stroke();
    const gl = ctx.createRadialGradient(tx, ty, 0, tx, ty, 16 * s); gl.addColorStop(0, 'rgba(255,140,60,0.95)'); gl.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(tx, ty, 16 * s, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(220,220,225,0.35)'; ctx.lineWidth = 2.5 * s; ctx.beginPath(); ctx.moveTo(tx, ty); for (let j = 1; j < 12; j++) ctx.lineTo(tx + Math.sin(t * 1.3 + j * 0.7 + i) * 8 * s * j * 0.4, ty - j * 16 * s); ctx.stroke();
  }
}

// ---------- BÀN TAY ÔNG (trong mơ): bàn tay trái xoè một gang, ngón trỏ cụt một đốt, mờ lạnh ----------
// Tâm lòng bàn tay (x, y), cao ~300·s. a 0..1 độ hiện. Không vẽ mặt người chết — chỉ bàn tay.
export function gangTay(k, x, y, s = 1, a = 1) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a * 0.85; ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(180,200,230,0.6)'; ctx.shadowBlur = 30;
  const f = (ang, len, w) => { ctx.save(); ctx.rotate(ang); P(ctx, '#c8d0dc', 3, () => ctx.roundRect(-w / 2, -len, w, len, w / 2), '#5a6a80'); ctx.restore(); };
  const g = (ang, len, w) => { ctx.save(); ctx.translate(0, -20); ctx.rotate(ang); P(ctx, '#c8d0dc', 3, () => ctx.roundRect(-w / 2, -len, w, len + 30, w / 2), '#5a6a80'); ctx.restore(); };
  ctx.save(); ctx.translate(-40, 40); ctx.rotate(-1.05); P(ctx, '#c8d0dc', 3, () => ctx.roundRect(-17, -170, 34, 190, 17), '#5a6a80'); ctx.restore(); // ngón cái
  g(-0.38, 150, 30);      // ngón trỏ cụt một đốt (ngắn hẳn)
  g(-0.12, 250, 30); g(0.14, 235, 29); g(0.42, 190, 26);
  P(ctx, '#c8d0dc', 3, () => ctx.roundRect(-62, -40, 124, 150, 50), '#5a6a80');
  ctx.restore();
  // vạch đo một gang: từ đầu ngón cái tới đầu ngón út
  ctx.save(); ctx.globalAlpha *= a * 0.6; ctx.strokeStyle = '#9fb4d0'; ctx.setLineDash([10, 10]); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + Math.sin(-1.25) * 150 * s, y - Math.cos(-1.25) * 150 * s); ctx.lineTo(x + Math.sin(0.55) * 150 * s, y - Math.cos(0.55) * 150 * s); ctx.stroke(); ctx.restore();
}

// ---------- TRẠM XÁ XÃ năm 1967 (hồi tưởng — gọi cold(k) sau shade) ----------
// Gian trạm xá: tường quét vôi, biển "TRẠM XÁ", giường gỗ, tủ thuốc, đèn dầu trên bàn. TX.lamp, TX.bed.
export const TX = { lamp: { x: 1180, y: 560 }, bed: { x: 760, y: 760 }, floor: 880 };
export function tramXa(k, o = {}) {
  const { ctx, W, H } = k;
  ctx.fillStyle = '#d8d0b8'; ctx.fillRect(-300, -300, W + 600, TX.floor + 300);
  ctx.save(); ctx.globalAlpha = 0.1; for (let i = 0; i < 10; i++) { ctx.fillStyle = '#6a5a3a'; ctx.beginPath(); ctx.ellipse(R(k, i + 940) * W, 100 + R(k, i + 941) * 600, 150, 60, 0, 0, TAU); ctx.fill(); } ctx.restore();
  P(ctx, '#8a7458', 0, () => ctx.rect(-300, TX.floor, W + 600, H + 300));
  P(ctx, '#7a5a40', 3, () => ctx.rect(-300, 60, W + 600, 36));
  // biển
  P(ctx, '#f0ece0', 3, () => ctx.rect(760, 140, 400, 90)); ctx.fillStyle = '#c0392b'; ctx.fillRect(790, 165, 40, 14); ctx.fillRect(803, 152, 14, 40);
  ctx.save(); ctx.fillStyle = '#2a2a2a'; ctx.font = '800 40px "Be Vietnam Pro"'; ctx.textAlign = 'left'; ctx.fillText('TRẠM XÁ', 860, 200); ctx.restore();
  // cửa sổ song (đêm: tối)
  P(ctx, o.night === false ? '#a8c0c8' : '#141820', 3, () => ctx.rect(220, 260, 260, 280)); ctx.strokeStyle = '#5a4430'; ctx.lineWidth = 8; for (let x = 260; x < 480; x += 44) { ctx.beginPath(); ctx.moveTo(x, 260); ctx.lineTo(x, 540); ctx.stroke(); }
  // giường gỗ
  P(ctx, '#7a5a3e', 3, () => ctx.rect(TX.bed.x - 300, TX.bed.y, 600, 34)); for (const dx of [-290, 270]) P(ctx, '#6a4a32', 3, () => ctx.rect(TX.bed.x + dx, TX.bed.y + 34, 22, TX.floor - TX.bed.y - 34));
  P(ctx, '#e8e4d8', 2.5, () => ctx.rect(TX.bed.x - 290, TX.bed.y - 14, 580, 16));
  // tủ thuốc kính
  P(ctx, '#8a6a4a', 3, () => ctx.rect(1420, 300, 300, TX.floor - 300)); P(ctx, '#b8c8c8', 3, () => ctx.rect(1440, 320, 260, 260));
  for (let i = 0; i < 8; i++) P(ctx, i % 2 ? '#e8e0c8' : '#a85a3a', 2, () => ctx.rect(1460 + (i % 4) * 60, 350 + Math.floor(i / 4) * 110, 36, 70));
  // bàn + đèn dầu + hộp luộc kim
  P(ctx, '#6a4a32', 3, () => ctx.rect(1060, 640, 260, 26)); for (const dx of [1070, 1296]) P(ctx, '#5a3e2a', 3, () => ctx.rect(dx, 666, 16, TX.floor - 666));
  hopSat(k, 1250, 640, 0.25, { roots: 0, dk: 0 });
  if (o.lamp !== false) oil(k, TX.lamp.x - 40, 640, 0.9);
}

// ---------- ĐÊM BOM tháng Bảy 1967: đường tàu xa, quầng lửa chân trời, chớp sáng (không vẽ người bị thương) ----------
// p 0..1 cường độ quầng lửa, o.flash (cue chớp). Gọi cold(k, 0.5) sau cho đúng tông hồi tưởng.
export function demBom(k, p = 1, o = {}) {
  const { ctx, W, H } = k;
  const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#0a0c14'); g.addColorStop(1, '#3a2418'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1000);
  const fx = o.x ?? 1300, gl = ctx.createRadialGradient(fx, 690, 0, fx, 690, 700); gl.addColorStop(0, `rgba(255,140,60,${0.75 * p})`); gl.addColorStop(1, 'rgba(255,100,40,0)'); ctx.fillStyle = gl; ctx.fillRect(-300, -300, W + 600, 1400);
  P(ctx, '#16120e', 0, () => { ctx.moveTo(-300, 700); for (let x = -300; x < W + 300; x += 80) ctx.lineTo(x, 690 - (R(k, x + 990) * 40)); ctx.lineTo(W + 300, 1400); ctx.lineTo(-300, 1400); ctx.closePath(); });
  // đường tàu + cột điện
  ctx.strokeStyle = '#2a221c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-300, 760); ctx.lineTo(W + 300, 740); ctx.stroke();
  for (let x = -200; x < W + 300; x += 260) { ctx.beginPath(); ctx.moveTo(x, 750); ctx.lineTo(x, 560); ctx.stroke(); }
  // khói
  for (let i = 0; i < 7; i++) P(ctx, `rgba(40,30,28,${0.5 * p})`, 0, () => ctx.ellipse(fx - 200 + i * 70, 560 - i * 40 - ((k.gt ?? 0) * 8 % 40), 140, 70, 0, 0, TAU));
  if (o.flash != null) k.flash(o.flash, 0.7, '255,220,170');
}

// ---------- CON CHÓ VÀNG nằm (nhìn nghiêng, đầu quay phải; o.flip quay trái) ----------
// Chân (bụng) tại (x, y), dài ~260·s. o.up 0..1 ngẩng đầu, o.whine (tai giật, đuôi cụp), o.sleep (mắt nhắm), o.dk.
export function cho(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, up = o.up ?? 0, C = (c) => (o.dk ? shadeHex(c, o.dk) : c);
  const tw = o.whine ? Math.sin(t * 9) * 0.12 : 0;
  ctx.save(); ctx.translate(x, y); ctx.scale((o.flip ? -1 : 1) * s, s);
  P(ctx, C('#b8823e'), 3, () => { ctx.moveTo(-120, -30); ctx.quadraticCurveTo(-150, -10, -170 - (o.whine ? 0 : 20), o.whine ? 0 : -40); }, C('#8a5e2a'));
  P(ctx, C('#c8924a'), 3.5, () => ctx.ellipse(-20, -40, 120, 42, 0, 0, TAU));
  P(ctx, C('#c8924a'), 3, () => ctx.ellipse(60, -8, 60, 14, 0, 0, TAU)); P(ctx, C('#c8924a'), 3, () => ctx.ellipse(-90, -6, 50, 12, 0, 0, TAU));
  ctx.save(); ctx.translate(90, -60 - up * 40); ctx.rotate(-up * 0.35);
  P(ctx, C('#c8924a'), 3.5, () => ctx.ellipse(0, 0, 44, 36, 0, 0, TAU));
  P(ctx, C('#d8a462'), 3, () => ctx.ellipse(40, 10, 30, 18, 0.1, 0, TAU));
  P(ctx, C('#2a1c14'), 0, () => ctx.ellipse(66, 6, 7, 6, 0, 0, TAU));
  ctx.save(); ctx.translate(-18, -26); ctx.rotate(-0.5 + tw); P(ctx, C('#9a6a32'), 3, () => { ctx.moveTo(-14, 0); ctx.lineTo(0, -40); ctx.lineTo(14, 0); ctx.closePath(); }); ctx.restore();
  if (o.sleep) { ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(16, -4, 7, 0.2, Math.PI - 0.2); ctx.stroke(); } else P(ctx, '#1a120c', 0, () => ctx.arc(16, -6, 5, 0, TAU));
  ctx.restore();
  ctx.restore();
}
