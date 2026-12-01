// Hạt Bụi Xanh · Short của tập 172 (Sao Betelgeuse Sắp Nổ?). Vòng: sao nổ, ban ngày có thấy không → có, sáng gần bằng Mặt Trăng → Betelgeuse, lõi sắt sụp < 1 giây
// → vài ngày sáng như trăng bán nguyệt, ban đêm cây đổ bóng; 1054 "sao khách" 23 ngày → không nguy hiểm (xa hơn ~10 lần vùng ~50 năm ánh sáng), ~100.000 năm hoặc đã nổ → vòng lại.
// Fact check: chỉ lấy từ videos/172-betelgeuse-sap-no/video.js (s14, s15, s16, s18, s20, s21). Khung 1080×1920: nội dung y 150–1300 (phụ đề y≈1420); khung đầu = thumbnail.
import { P, space, bigNum, label, chip, supernova, motorbike, thumbLine, thumbAsk } from '/channel/hat-bui-xanh.js';

const W = 1080, H = 1920, TAU = Math.PI * 2;
const lerp = (a, b, p) => a + (b - a) * p;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const span = (k, t0, t1) => clamp01((k.t - t0) / Math.max(0.01, t1 - t0));   // tiến độ tuyến tính giữa hai mốc giây
const MP = { bg: 'rgba(255,211,78,0.9)', size: 22 };       // chip MÔ PHỎNG / MINH HOẠ
const SRC = { bg: 'rgba(245,241,230,0.85)', size: 22 };    // chip nguồn ảnh thật
const OUT = '#26304A';                                     // viền nét phẳng

// ---------- màu ----------
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; };

// Chữ lớn tự thu cỡ cho vừa 980 px (Be Vietnam Pro đậm).
function fit(k, s, size, max = 980) {
  k.ctx.font = `800 ${size}px "Be Vietnam Pro"`;
  const w = k.ctx.measureText(s).width;
  return w > max ? Math.floor(size * max / w) : size;
}
// Chuỗi chữ thay nhau ở cùng một chỗ: list = [[giây bắt đầu, chữ, màu, cỡ], …]; chữ trước tắt nhanh khi chữ sau hiện.
function seq(k, list, y) {
  list.forEach(([t0, s, color, size], i) => {
    const t1 = list[i + 1]?.[0] ?? 1e9;
    const p = k.at(t0, 0.4) * (1 - k.at(t1 - 0.12, 0.15));
    if (p > 0.01) bigNum(k, s, W / 2, y, null, { size: fit(k, s, size), color: color ?? P.cream, p });
  });
}
// Phóng to quanh điểm (cx, cy) hệ số s.
const zoomAt = (k, cx, cy, s, fn) => k.group({ x: cx * (1 - s), y: cy * (1 - s), s }, fn);

// ---------- phố Việt ban ngày / ban đêm (MÔ PHỎNG) ----------
function rng(seed) { return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const R = rng(174);
const GROUND = 1190, CURB = 1245;
const HOUSE_COL = ['#E9C46A', '#A8D5BA', '#F4A6A0', '#C3B1E1', '#F1E3C4', '#9CC5E8', '#F2B880'];
const FAR = [], HOUSES = [], STARS = [], CLOUDS = [
  { x: 0, y: 240, s: 1.1, v: 16, a: 0.85 }, { x: 520, y: 470, s: 0.8, v: 11, a: 0.75 }, { x: 980, y: 780, s: 1.3, v: 8, a: 0.7 },
];
for (let x = -40; x < W + 40;) { const w = 70 + R() * 90; FAR.push({ x, w, top: 800 + R() * 130, ant: R() < 0.3 }); x += w + R() * 24; }
for (let x = -30; x < W + 30;) {
  const w = (100 + R() * 70) | 0, roof = R() < 0.35 ? 'tile' : 'flat';
  HOUSES.push({ x, w, top: 905 + R() * 115, col: HOUSE_COL[(R() * HOUSE_COL.length) | 0], roof, tank: roof === 'flat' && R() < 0.6, tx: 0.2 + R() * 0.4, lit: [R(), R(), R(), R(), R(), R()] });
  x += w;
}
for (let i = 0; i < 70; i++) STARS.push({ x: R() * W, y: R() * 880, r: 0.8 + R() * 2, f: 0.6 + R(), ph: R() * 6 });

function cloud(k, x, y, s, a) {
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#FFFFFF';
  for (const [dx, dy, r] of [[0, 0, 58], [58, -24, 72], [124, -4, 60], [66, 16, 60], [-46, 14, 40], [170, 16, 40]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Trăng bán nguyệt (nửa phải sáng). a độ đậm (ban ngày mờ).
function moon(k, x, y, r, a) {
  if (a <= 0.01) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = '#F4F3EC'; ctx.fill();
  ctx.clip(); ctx.fillStyle = 'rgba(150,160,180,0.35)';
  for (const [dx, dy, rr] of [[0.35, -0.3, 0.16], [0.55, 0.25, 0.12], [0.2, 0.45, 0.09]]) { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, rr * r, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Chấm sáng siêu tân tinh xanh trắng có tia (s cỡ, a độ đậm, rot góc tia).
function nova(k, x, y, s = 1, a = 1, rot = 0) {
  if (a <= 0.01 || s <= 0.01) return;
  const { ctx } = k, Rg = 170 * s; ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, 0, x, y, Rg);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(235,245,255,0.95)'); g.addColorStop(0.35, 'rgba(175,212,255,0.5)'); g.addColorStop(1, 'rgba(150,200,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, Rg, 0, TAU); ctx.fill();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 8; i++) {
    const L = (i % 2 ? 0.85 : 1.6) * Rg, w = (i % 2 ? 4 : 8) * s;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot + i * Math.PI / 4);
    const lg = ctx.createLinearGradient(0, 0, L, 0); lg.addColorStop(0, 'rgba(255,255,255,0.95)'); lg.addColorStop(1, 'rgba(200,225,255,0)');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(0, -w); ctx.lineTo(L, 0); ctx.lineTo(0, w); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, 15 * s, 0, TAU); ctx.fill();
  ctx.restore();
}
function tree(k, x, base, s, n) {
  const { ctx } = k, sway = Math.sin((k.gt ?? 0) * 1.1 + x) * 4 * s;
  ctx.save(); ctx.fillStyle = mix('#6B4A33', '#0E0906', 0.78 * n); ctx.strokeStyle = OUT; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(x - 11 * s, base); ctx.lineTo(x - 7 * s, base - 215 * s); ctx.lineTo(x + 7 * s, base - 215 * s); ctx.lineTo(x + 11 * s, base); ctx.closePath(); ctx.fill(); ctx.stroke();
  const crown = [[0, -255, 92], [-74, -212, 74], [74, -214, 78], [-42, -300, 70], [46, -302, 72], [0, -190, 60]];
  ctx.fillStyle = mix('#3F7F4E', '#06120A', 0.82 * n);
  for (const [dx, dy, r] of crown) { ctx.beginPath(); ctx.arc(x + dx * s + sway, base + dy * s, r * s, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = mix('#5FA36B', '#0A1C10', 0.82 * n);
  for (const [dx, dy, r] of crown.slice(0, 5)) { ctx.beginPath(); ctx.arc(x + (dx - 14) * s + sway, base + (dy - 14) * s, r * 0.55 * s, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Bóng cây do ánh sao (ở phía sau dãy nhà) đổ về phía người xem, lệch theo dir (-1..1).
function treeShadow(k, x, base, s, dir, a) {
  if (a <= 0.01) return;
  const { ctx } = k; ctx.save(); ctx.fillStyle = `rgba(3,5,12,${0.85 * a})`;
  const tx = x + dir * 60 * s, ty = base + 52 * s;
  ctx.beginPath(); ctx.moveTo(x - 11 * s, base); ctx.lineTo(x + 11 * s, base); ctx.lineTo(tx + 8 * s, ty); ctx.lineTo(tx - 8 * s, ty); ctx.closePath(); ctx.fill();
  for (const [dx, dy, rx, ry] of [[95, 78, 125, 30], [55, 62, 80, 20], [135, 88, 70, 20]]) { ctx.beginPath(); ctx.ellipse(x + dir * dx * s, base + dy * s, rx * s, ry * s, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Cả khung phố: o.night 0..1, o.star [x, y, cỡ, độ đậm], o.moon độ đậm trăng, o.shadow 0..1 (bóng cây do ánh sao), o.red 0..1 (chấm đỏ cam trước khi nổ).
function town(k, o = {}) {
  const { ctx } = k, n = o.night ?? 0, gt = k.gt ?? 0;
  const g = ctx.createLinearGradient(0, 0, 0, 1000);
  g.addColorStop(0, mix('#1B58AC', '#03061A', n)); g.addColorStop(0.6, mix('#5D9EDB', '#0A1330', n)); g.addColorStop(1, mix('#C3E2F4', '#1A2850', n));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (n > 0.01) for (const s of STARS) k.dot(s.x, s.y, s.r, '#FFFFFF', n * (0.35 + 0.45 * (0.5 + 0.5 * Math.sin(gt * s.f + s.ph))));
  const ca = 1 - n;
  if (ca > 0.01) for (const c of CLOUDS) cloud(k, ((c.x + gt * c.v) % (W + 520)) - 260, c.y, c.s, ca * c.a);
  moon(k, 830, 560, 62, o.moon ?? 0.55);
  const [sx, sy, ss, sa] = o.star ?? [380, 640, 1, 1];
  if ((o.red ?? 0) > 0.01) { k.dot(sx, sy, 22, 'rgba(255,140,60,0.35)', o.red); k.dot(sx, sy, 9, '#FF9A4A', o.red); }
  nova(k, sx, sy, ss * (1 + 0.04 * Math.sin(gt * 5)), sa, 0.05 * Math.sin(gt * 0.7));
  // dãy nhà cao phía xa
  ctx.fillStyle = mix('#9DB7D2', '#121A31', n);
  for (const f of FAR) { ctx.fillRect(f.x, f.top, f.w, GROUND - f.top); if (f.ant) ctx.fillRect(f.x + f.w * 0.5 - 2, f.top - 40, 4, 40); }
  // mặt đường + vỉa hè
  ctx.fillStyle = mix('#CFC8BB', '#3A4560', n); ctx.fillRect(0, GROUND, W, CURB - GROUND);
  ctx.fillStyle = mix('#4A505C', '#222A3D', n); ctx.fillRect(0, CURB, W, H - CURB);
  ctx.fillStyle = mix('#8E949E', '#151A28', n); ctx.fillRect(0, CURB, W, 10);
  ctx.strokeStyle = mix('#B5AE9F', '#2C3550', n); ctx.lineWidth = 2;
  for (let x = 30; x < W; x += 70) { ctx.beginPath(); ctx.moveTo(x, GROUND); ctx.lineTo(x - 14, CURB); ctx.stroke(); }
  ctx.fillStyle = `rgba(240,240,230,${0.55 * (1 - 0.6 * n)})`;
  for (let x = -40; x < W; x += 220) ctx.fillRect(x, 1560, 120, 12);
  // nhà ống
  for (const h of HOUSES) {
    const col = mix(h.col, '#0B1022', 0.78 * n);
    ctx.fillStyle = col; ctx.fillRect(h.x, h.top, h.w, GROUND - h.top);
    ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; ctx.strokeRect(h.x, h.top, h.w, GROUND - h.top);
    if (h.roof === 'tile') {
      ctx.fillStyle = mix('#B5523B', '#2A1410', 0.75 * n);
      ctx.beginPath(); ctx.moveTo(h.x - 6, h.top); ctx.lineTo(h.x + h.w + 6, h.top); ctx.lineTo(h.x + h.w - 22, h.top - 40); ctx.lineTo(h.x + 22, h.top - 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = mix(h.col, '#05070F', 0.25 + 0.65 * n); ctx.fillRect(h.x - 3, h.top - 12, h.w + 6, 14); ctx.strokeRect(h.x - 3, h.top - 12, h.w + 6, 14);
    }
    if (h.tank) {   // bồn nước inox nằm ngang trên sân thượng
      const tx = h.x + h.w * h.tx, ty = h.top - 12;
      ctx.fillStyle = mix('#D7DDE4', '#20242E', 0.8 * n);
      ctx.fillRect(tx + 6, ty - 10, 4, 10); ctx.fillRect(tx + 40, ty - 10, 4, 10);
      ctx.beginPath(); ctx.roundRect(tx, ty - 40, 50, 30, 14); ctx.fill(); ctx.stroke();
    }
    let row = 0;
    for (let fy = h.top + 24; fy + 70 < GROUND - 96; fy += 92, row++) {
      const nw = h.w > 125 ? 2 : 1;
      for (let j = 0; j < nw; j++) {
        const wx = nw === 1 ? h.x + h.w / 2 - 17 : h.x + h.w * (j ? 0.62 : 0.18), lit = h.lit[(row * 2 + j) % 6] < 0.5;
        ctx.fillStyle = mix('#3A4866', lit ? '#FFD27A' : '#070A14', n); ctx.fillRect(wx, fy, 34, 46); ctx.strokeRect(wx, fy, 34, 46);
      }
      ctx.fillStyle = mix('#2E3448', '#05070D', 0.7 * n); ctx.fillRect(h.x + 8, fy + 56, h.w - 16, 5);
      ctx.strokeStyle = mix('#2E3448', '#05070D', 0.7 * n); ctx.lineWidth = 2;
      for (let bx = h.x + 12; bx < h.x + h.w - 10; bx += 11) { ctx.beginPath(); ctx.moveTo(bx, fy + 61); ctx.lineTo(bx, fy + 76); ctx.stroke(); }
      ctx.fillRect(h.x + 8, fy + 76, h.w - 16, 3);
      ctx.strokeStyle = OUT; ctx.lineWidth = 2.5;
    }
    ctx.fillStyle = mix('#B9BFC7', '#151922', 0.8 * n); ctx.fillRect(h.x + 10, GROUND - 86, h.w - 20, 86);   // cửa cuốn tầng trệt
    ctx.strokeStyle = mix('#8C939D', '#0B0E14', 0.8 * n); ctx.lineWidth = 2;
    for (let y = GROUND - 80; y < GROUND; y += 8) { ctx.beginPath(); ctx.moveTo(h.x + 10, y); ctx.lineTo(h.x + h.w - 10, y); ctx.stroke(); }
  }
  // cột điện + dây điện chằng chịt
  const PX = 120, pc = mix('#5B6170', '#0A0C12', 0.8 * n);
  ctx.strokeStyle = pc; ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(PX, CURB + 4); ctx.lineTo(PX, 900); ctx.stroke();
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(PX - 44, 925); ctx.lineTo(PX + 44, 925); ctx.stroke();
  ctx.strokeStyle = mix('#1E2433', '#020306', n); ctx.lineWidth = 2.5;
  for (let j = 0; j < 5; j++) {
    const x0 = PX + (j % 2 ? 40 : -40), y0 = 925 + j * 5, y1 = 975 + j * 16, sag = 46 + 3 * Math.sin(gt * 1.3 + j);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + W) / 2, (y0 + y1) / 2 + sag, W + 20, y1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 / 2 - 10, y0 + 30 + sag * 0.3, -20, y0 + 20 + j * 8); ctx.stroke();
  }
  // ánh sao rọi mặt đất ban đêm + bóng cây
  if (n > 0.01) { ctx.fillStyle = `rgba(160,192,255,${0.13 * n})`; ctx.fillRect(0, GROUND, W, H - GROUND); }
  treeShadow(k, 820, 1238, 1, 1, o.shadow ?? 0);
  treeShadow(k, 300, 1238, 0.8, -0.3, o.shadow ?? 0);
  motorbike(k, 520, 1238, 150, { color: mix('#D95D39', '#1A0E0A', 0.78 * n), stroke: OUT });
  tree(k, 300, 1238, 0.8, n);
  tree(k, 820, 1238, 1, n);
}

// Thumbnail = khung đầu: phố Việt giữa trưa, Mặt Trăng mờ và MỘT chấm sáng xanh trắng (sao nổ). z = máy quay đẩy nhẹ (ảnh bìa: 1).
function thumb(k, z = 1) {
  zoomAt(k, 380, 640, z, () => town(k, { star: [380, 640, 1.2, 1] }));
  thumbLine(k, 'SAO NỔ GIỮA', W / 2, 235, 120);
  thumbAsk(k, 'BAN NGÀY THẤY KHÔNG?', W / 2, 372, 74, P.gold);
}

// Ảnh ALMA của Betelgeuse cắt tròn khớp đĩa sao (cx, cy, r) + quầng cam vẽ thêm (tránh lộ khung vuông của ảnh).
function starPhoto(k, cx, cy, r, a = 1) {
  if (a <= 0.01) return;
  const { ctx } = k, S = r / 0.18; ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 1.8);
  g.addColorStop(0, 'rgba(255,120,40,0.6)'); g.addColorStop(1, 'rgba(255,90,30,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r * 1.8, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
  k.photo('betelgeuse', cx - 0.475 * S, cy - 0.49 * S, S, S, { zoom: [1, 1], credit: false }); ctx.restore();
}
// Trái Đất ảnh thật cắt tròn.
function earthPhoto(k, x, y, r) {
  const R0 = r / 0.85; k.ctx.save(); k.ctx.beginPath(); k.ctx.arc(x, y, r, 0, TAU); k.ctx.clip();
  k.photo('trai-dat-that', x - R0, y - R0, 2 * R0, 2 * R0, { zoom: [1, 1], credit: false }); k.ctx.restore();
  k.ctx.save(); k.ctx.strokeStyle = 'rgba(150,205,255,0.7)'; k.ctx.lineWidth = 4; k.ctx.beginPath(); k.ctx.arc(x, y, r + 2, 0, TAU); k.ctx.stroke(); k.ctx.restore();
}
// Vị trí trên màn hình của điểm (px, py) 0..1 trong ảnh vuông khi k.photo phủ kín khung W×H với zoom z, điểm nhìn (fx, fy).
function photoPt(z, fx, fy, px, py, iw = 2560) {
  const s = Math.max(W / iw, H / iw) * z, sw = W / s, sh = H / s;
  const sx = Math.max(0, Math.min(iw - sw, fx * iw - sw / 2)), sy = Math.max(0, Math.min(iw - sh, fy * iw - sh / 2));
  return [(px * iw - sx) * s, (py * iw - sy) * s];
}

// Mặt cắt Betelgeuse như củ hành: hydro → heli → các-bon → ô-xy → si-lic → lõi sắt.
const LAYERS = [[380, '#C9452E'], [272, '#E36B3B'], [196, '#F09447'], [142, '#F5BD5E'], [98, '#E8D9A0']];
const BX = 400, BY = 380, EX = 400, EY = 1200, SEG = (EY - BY) / 11;   // thước: Trái Đất → Betelgeuse = 11 đoạn × ~50 năm ánh sáng

export default {
  meta: {
    title: 'Nếu Ngôi Sao Này Nổ, Ban Ngày Có Thấy Không? 💥 #shorts',
    description: 'Nếu sao Betelgeuse nổ thành siêu tân tinh, chỉ vài ngày sau nó sẽ sáng gần bằng Mặt Trăng và nhìn thấy được cả giữa ban ngày. Năm 1054, sử Trung Hoa từng ghi một "sao khách" như thế suốt 23 ngày. Vậy Trái Đất có gặp nguy hiểm không?',
    tags: ['sao betelgeuse', 'siêu tân tinh', 'betelgeuse nổ', 'chòm sao lạp hộ', 'vũ trụ', 'khoa học', 'shorts', 'hạt bụi xanh'],
    hashtags: ['shorts', 'betelgeuse', 'vutru', 'hatbuixanh'],
    categoryId: '28', lang: 'vi', format: 'short', captions: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1, omniSteps: 32,
    lead: 0.15, tail: 0.4, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.35, paper: P.space,
    gpu: true, post: 'cosmos',
    related: '172-betelgeuse-sap-no', // YouTube Studio → Video liên quan
  },
  thumbnail: thumb,
  scenes: [
    { say: '{a}Nếu ngôi sao này nổ, bạn có nhìn thấy nó giữa ban ngày không?', draw(k) { thumb(k, 1 + 0.012 * k.t); chip(k, 'MÔ PHỎNG', 40, 1320, MP); } },
    {
      say: '{a}Có. {b}Dù ở xa hàng trăm năm ánh sáng, {m}nó sẽ sáng gần bằng Mặt Trăng.',
      draw(k) {
        const z = 1.05 + 0.25 * smooth(k.t / k.d), cx = 600, cy = 620, at = (x, y) => [cx + (x - cx) * z, cy + (y - cy) * z];
        const grow = k.at('m', 1.0, 'inOut');
        zoomAt(k, cx, cy, z, () => town(k, { star: [380, 640, 1.2 + 0.2 * grow, 1], moon: 0.55 + 0.15 * grow }));
        seq(k, [[k.cue('a'), 'CÓ.', P.gold, 170], [k.cue('a', 1.0), 'XA HÀNG TRĂM NĂM ÁNH SÁNG', P.cream, 76], [k.cue('m'), 'GẦN BẰNG MẶT TRĂNG', P.gold, 80]], 250);
        const [mx, my] = at(830, 560), [sx, sy] = at(380, 640), lp = k.at(k.cue('m', 0.3), 0.5);
        label(k, 'MẶT TRĂNG', mx, my + 62 * z + 50, null, { size: 44, p: lp });
        label(k, 'SAO NỔ', sx, sy + 150, null, { size: 44, p: lp });
        bigNum(k, '≈', (mx + sx) / 2, (my + sy) / 2, null, { size: 110, color: P.gold, p: k.at(k.cue('m', 0.6), 0.4) });
        chip(k, 'MÔ PHỎNG', 40, 1320, MP);
      },
    },
    {
      say: '{a}Ngôi sao ấy là {e}Betelgeuse, sao siêu khổng lồ đỏ {v}ở vai chòm Lạp Hộ. {b}Khi lõi sắt của nó {s}sụp xuống trong chưa đầy một giây, {c}cả ngôi sao sẽ nổ tung thành siêu tân tinh.',
      sfx: [['boom', 'c', 0.3]],
      draw(k) {
        const { ctx } = k;
        if (k.t < k.cue('v')) {
          // ảnh ALMA của chính ngôi sao
          ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
          k.photo('betelgeuse', 0, 0, W, H, { zoom: [1.0, 1.12], kp: span(k, 0, k.cue('v')), credit: false });
          bigNum(k, 'BETELGEUSE', W / 2, 250, 'e', { size: 120 });
          label(k, 'SAO SIÊU KHỔNG LỒ ĐỎ', W / 2, 370, null, { size: 58, color: P.orange, p: k.at(k.cue('e', 0.7), 0.5) });
          chip(k, 'ALMA (ESO/NAOJ/NRAO)', 40, 1320, SRC);
        } else if (k.t < k.cue('b')) {
          // ảnh chòm Lạp Hộ, lùi máy quay để thấy ngôi sao ở vai
          const z = lerp(1.55, 1.12, smooth(span(k, k.cue('v'), k.cue('b')))), F = [0.394, 0.45];
          ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
          k.photo('lap-ho', 0, 0, W, H, { zoom: [z, z], pan: [F, F], credit: false });
          const [x, y] = photoPt(z, F[0], F[1], 0.394, 0.421), rp = k.at('v', 0.5);
          ctx.save(); ctx.strokeStyle = P.gold; ctx.lineWidth = 6; ctx.globalAlpha *= rp; ctx.beginPath(); ctx.arc(x, y, 70, -Math.PI / 2, -Math.PI / 2 + TAU * rp); ctx.stroke(); ctx.restore();
          bigNum(k, 'VAI CHÒM LẠP HỘ', W / 2, 250, 'v', { size: fit(k, 'VAI CHÒM LẠP HỘ', 100) });
          chip(k, 'NOIRLAB · E. SLAWIK', 40, 1320, SRC);
        } else {
          // mặt cắt "củ hành" → lõi sắt sụp → nổ
          space(k, { n: 120, drift: 10 });
          const CX = 540, CY = 760, pin = k.at('b', 0.6, 'back'), col = k.at('s', 0.5, 'in'), ex = k.at('c', 1.6, 'out');
          const tc = k.cue('c'), dt = Math.max(0, k.t - tc);
          ctx.save(); ctx.globalAlpha *= 1 - ex;
          LAYERS.forEach(([r, c], i) => { const rr = r * pin * (1 + 1.6 * ex) * (1 + 0.012 * Math.sin(k.t * 3 + i)); k.dot(CX, CY, rr, c, 1); });
          const coreR = 58 * pin * (1 - 0.86 * col);
          k.dot(CX, CY, coreR, '#8C929C', 1); ctx.strokeStyle = '#5A6068'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(CX, CY, Math.max(1, coreR), 0, TAU); ctx.stroke();
          ctx.restore();
          // mũi tên ép vào lõi
          const ap = k.at(k.cue('s', -0.2), 0.3) * (1 - k.at('c', 0.3));
          if (ap > 0.01) {
            ctx.save(); ctx.globalAlpha *= ap; ctx.strokeStyle = P.cream; ctx.fillStyle = P.cream; ctx.lineWidth = 6; ctx.lineCap = 'round';
            for (let i = 0; i < 8; i++) {
              const a = i * TAU / 8 + 0.2, r1 = 150 - 60 * col, r2 = 85 - 50 * col;
              const x1 = CX + Math.cos(a) * r1, y1 = CY + Math.sin(a) * r1, x2 = CX + Math.cos(a) * r2, y2 = CY + Math.sin(a) * r2;
              ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 + Math.cos(a + 0.5) * 18, y2 + Math.sin(a + 0.5) * 18); ctx.lineTo(x2 + Math.cos(a - 0.5) * 18, y2 + Math.sin(a - 0.5) * 18); ctx.closePath(); ctx.fill();
            }
            ctx.restore();
          }
          const lp = k.at(k.cue('b', 0.3), 0.5) * (1 - k.at('c', 0.3));
          if (lp > 0.01) {
            ctx.save(); ctx.globalAlpha *= lp; ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(CX + 40, CY + 40); ctx.lineTo(CX + 250, CY + 330); ctx.lineTo(CX + 300, CY + 330); ctx.stroke(); ctx.restore();
            label(k, 'LÕI SẮT', CX + 310, CY + 330, null, { size: 52, color: P.cream, p: lp, align: 'left' });
          }
          // vụ nổ: chớp sáng + vỏ khí văng ra
          supernova(k, CX, CY, 1100, k.at('c', 2.4, 'linear'));
          if (dt > 0) {
            for (let i = 0; i < 160; i++) {
              const a = k.rand(i) * TAU, v = 180 + 260 * k.rand(i + 40), r = 30 + v * dt * (1 - 0.08 * dt);
              k.dot(CX + Math.cos(a) * r, CY + Math.sin(a) * r, 2.5 + 4 * k.rand(i + 80), i % 3 ? '#FFB46A' : '#BFD8FF', clamp01(1 - dt / 5) * 0.9);
            }
            ctx.save(); ctx.globalAlpha *= clamp01(dt * 2) * 0.8; ctx.strokeStyle = '#FF9A55'; ctx.lineWidth = 10; ctx.shadowColor = '#FF6A1A'; ctx.shadowBlur = 30;
            ctx.beginPath(); ctx.arc(CX, CY, 60 + 230 * dt * (1 - 0.08 * dt), 0, TAU); ctx.stroke(); ctx.restore();
          }
          nova(k, CX, CY, 0.9 + 0.5 * ex, k.at('c', 0.3) * (1 - 0.3 * clamp01(dt / 4)), 0.1 * k.t);
          seq(k, [[k.cue('b'), 'BÊN TRONG NGÔI SAO', P.cream, 76], [k.cue('s', 0.4), '< 1 GIÂY', P.gold, 130], [k.cue('c', 0.2), 'SIÊU TÂN TINH', P.gold, 120]], 250);
          chip(k, 'MINH HOẠ · KHÔNG THEO TỈ LỆ', 40, 1320, MP);
        }
      },
    },
    {
      say: '{a}Chỉ vài ngày, {m}nó sáng như Mặt Trăng lúc bán nguyệt: {d}thấy được giữa trời xanh, {n}ban đêm đủ để cây đổ bóng. {b}Năm 1054, sử Trung Hoa từng ghi một "sao khách" {c}thấy được giữa ban ngày suốt 23 ngày.',
      draw(k) {
        const { ctx } = k;
        if (k.t < k.cue('b')) {
          // phố: chấm đỏ cam bùng thành chấm xanh trắng, rồi trời tối, cây đổ bóng
          const z = lerp(1.15, 1.27, smooth(k.t / k.cue('b'))), grow = smooth(span(k, k.cue('a', 0.2), k.cue('m', 0.6)));
          const night = k.at(k.cue('n', -0.2), 0.9, 'inOut');
          zoomAt(k, 640, 1300, z, () => town(k, { star: [380, 640, 0.25 + 0.95 * grow, grow], red: 1 - grow, night, moon: 0.6 * (1 - night), shadow: k.at(k.cue('n', 0.3), 0.7) }));
          seq(k, [[k.cue('a'), 'CHỈ VÀI NGÀY', P.gold, 120], [k.cue('m'), 'SÁNG NHƯ TRĂNG BÁN NGUYỆT', P.cream, 70], [k.cue('d'), 'THẤY GIỮA TRỜI XANH', P.cream, 80], [k.cue('n'), 'ĐÊM: CÂY ĐỔ BÓNG', P.gold, 90]], 240);
          chip(k, 'MÔ PHỎNG', 40, 1320, MP);
        } else if (k.t < k.cue('c')) {
          // cuộn sử "sao khách" (minh hoạ)
          space(k, { n: 120, drift: 10 });
          const p = k.at('b', 0.9, 'inOut'), CX = 540, top = 520, bot = 980, hw = 420 * p + 20;
          ctx.save();
          ctx.fillStyle = '#EAD9B0'; ctx.fillRect(CX - hw, top, 2 * hw, bot - top);
          ctx.strokeStyle = '#B79A64'; ctx.lineWidth = 3; ctx.strokeRect(CX - hw, top, 2 * hw, bot - top);
          ctx.beginPath(); ctx.rect(CX - hw, top, 2 * hw, bot - top); ctx.clip();
          ctx.strokeStyle = '#3A2414'; ctx.lineCap = 'round';
          for (let c = 0; c < 6; c++) {   // các cột chữ cổ (nét bút lông cách điệu)
            const x = CX - 360 + c * 46 + (c > 2 ? 520 : 0);
            for (let j = 0; j < 7; j++) {
              const y = top + 50 + j * 56, r1 = k.rand(c * 9 + j), r2 = k.rand(c * 9 + j + 50), r3 = k.rand(c * 9 + j + 99);
              ctx.lineWidth = 6; ctx.beginPath();
              ctx.moveTo(x - 10 - 8 * r1, y - 8 + 10 * r2); ctx.lineTo(x + 10 + 8 * r2, y - 10 + 8 * r1);
              if (r3 > 0.3) { ctx.moveTo(x - 2, y - 18); ctx.lineTo(x - 6 + 8 * r1, y + 18); }
              if (r3 < 0.6) { ctx.moveTo(x - 14, y + 14); ctx.lineTo(x + 4, y + 4 + 10 * r2); } else { ctx.moveTo(x + 6, y + 6); ctx.lineTo(x + 16, y + 18); }
              ctx.stroke();
            }
          }
          ctx.restore();
          const tp = k.at(k.cue('b', 0.6), 0.5);
          k.text('1054', CX, 690, { size: 130, font: 'title', color: '#3A2414', p: tp, fx: 'fade' });
          k.text('SAO KHÁCH', CX, 840, { size: 74, font: 'title', color: '#8E2A1C', p: k.at(k.cue('b', 1.2), 0.5), fx: 'fade' });
          // ngôi sao vẽ bút lông + dấu son
          const sp = k.at(k.cue('b', 1.6), 0.5);
          if (sp > 0.01) {
            ctx.save(); ctx.globalAlpha *= sp; ctx.strokeStyle = '#3A2414'; ctx.lineWidth = 5;
            for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(CX + Math.cos(a) * 34, 590 + Math.sin(a) * 34); ctx.lineTo(CX - Math.cos(a) * 34, 590 - Math.sin(a) * 34); ctx.stroke(); }
            ctx.fillStyle = '#B3261E'; ctx.fillRect(CX + 250, 870, 64, 64); ctx.restore();
          }
          for (const s of [-1, 1]) {   // trục cuộn gỗ
            ctx.fillStyle = '#6B3E26'; ctx.beginPath(); ctx.roundRect(CX + s * hw - 18, top - 30, 36, bot - top + 60, 14); ctx.fill();
            ctx.strokeStyle = '#3A2414'; ctx.lineWidth = 3; ctx.stroke();
          }
          seq(k, [[k.cue('b'), 'SỬ TRUNG HOA GHI LẠI', P.cream, 76]], 260);
          chip(k, 'MINH HOẠ', 40, 1320, MP);
        } else {
          // dấu vết hôm nay: tinh vân Con Cua
          ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
          k.photo('cua', 0, 0, W, H, { zoom: [1.05, 1.2], kp: span(k, k.cue('c'), k.d), dim: 0.1, credit: false });
          bigNum(k, '23 NGÀY', W / 2, 240, 'c', { size: 140, color: P.gold });
          label(k, 'THẤY GIỮA BAN NGÀY', W / 2, 370, null, { size: 60, p: k.at(k.cue('c', 0.3), 0.5) });
          label(k, 'NAY LÀ TINH VÂN CON CUA', W / 2, 1230, null, { size: 54, p: k.at(k.cue('c', 0.8), 0.5) });
          chip(k, 'NASA, ESA · HUBBLE', 40, 1320, SRC);
        }
      },
    },
    {
      say: '{a}Có nguy hiểm không? {m}Không: {x}nó ở xa hơn khoảng cách nguy hiểm hơn mười lần. {b}Bao giờ nổ? {y}Có thể một trăm nghìn năm nữa. {c}Cũng có thể nó đã nổ rồi, {z}và ánh sáng vẫn đang trên đường tới.',
      sfx: [['boom', ['c', 0.2], 0.2]],
      draw(k) {
        const { ctx } = k;
        space(k, { n: 140, drift: 12 });
        const zp = k.at('b', 1.0, 'inOut') * (1 - k.at('c', 0.8, 'inOut')), z = 1 + 0.7 * zp, tc = k.cue('c', 0.2), boom = k.at(tc, 0.4);
        zoomAt(k, 400, 330, z, () => {
          // thước khoảng cách
          ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(BX, BY); ctx.lineTo(EX, EY); ctx.stroke(); ctx.restore();
          // vùng nguy hiểm ~50 năm ánh sáng quanh Trái Đất (mờ đi khi máy quay đẩy vào Betelgeuse)
          const dz = k.at(k.cue('a', 0.3), 0.6), low = 1 - zp;
          ctx.save(); ctx.globalAlpha *= low;
          ctx.save(); ctx.globalAlpha *= dz; ctx.fillStyle = 'rgba(229,56,59,0.25)'; ctx.beginPath(); ctx.arc(EX, EY, SEG, 0, TAU); ctx.fill();
          ctx.strokeStyle = P.red; ctx.lineWidth = 4; ctx.setLineDash([12, 8]); ctx.stroke(); ctx.restore();
          ctx.restore();
          let cur = 0;
          for (let i = 1; i <= 11; i++) {
            const y = EY - i * SEG, lp = i === 1 ? dz : k.at(k.cue('x', 0.2 + (i - 2) * 0.2), 0.25);
            if (lp > 0.5) cur = i;
            ctx.save(); ctx.globalAlpha *= lp; ctx.strokeStyle = i === 1 ? P.red : P.gold; ctx.lineWidth = 8; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(BX, y + SEG - 6); ctx.lineTo(BX, y + 6); ctx.stroke();
            ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(BX - 24, y); ctx.lineTo(BX + 24, y); ctx.stroke(); ctx.restore();
          }
          if (cur >= 2) label(k, `×${cur}`, BX - 44, EY - cur * SEG, null, { size: 48, color: P.gold, p: low, align: 'right' });
          ctx.save(); ctx.globalAlpha *= low;
          earthPhoto(k, EX, EY, 44);
          label(k, 'TRÁI ĐẤT', EX - 70, EY + 10, null, { size: 40, p: k.at(0.1, 0.5), align: 'right' });
          label(k, 'VÙNG NGUY HIỂM', EX + 100, EY - 18, null, { size: 44, color: '#FF7B6B', p: dz, align: 'left' });
          label(k, '~50 NĂM ÁNH SÁNG', EX + 100, EY + 36, null, { size: 38, color: '#FF7B6B', p: dz, align: 'left' });
          ctx.restore();
          // Betelgeuse ở đầu thước → nổ
          const pulse = 1 + 0.04 * Math.sin(k.t * 4) * zp;
          starPhoto(k, BX, BY, 70 * pulse, 1 - boom);
          supernova(k, BX, BY, 700, k.at(tc, 2.4, 'linear'));
          nova(k, BX, BY, 0.8, boom, 0.1 * k.t);
          const bl = k.at(0.1, 0.5) * (1 - zp);
          label(k, 'BETELGEUSE', BX + 100, BY - 20, null, { size: 46, p: bl, align: 'left' });
          label(k, '~550–700 NĂM ÁNH SÁNG', BX + 100, BY + 34, null, { size: 34, color: P.gold, p: bl, align: 'left' });
          // ánh sáng vụ nổ đang trên đường tới
          const wp = span(k, tc + 0.3, k.d + 2.5), rr = 520 * (1 - Math.pow(1 - wp, 2));
          if (rr > 4) {
            ctx.save(); ctx.lineCap = 'round';
            for (const [w, a] of [[34, 0.12], [18, 0.3], [7, 0.95]]) { ctx.strokeStyle = `rgba(200,228,255,${a})`; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(BX, BY, rr, Math.PI / 2 - 0.5, Math.PI / 2 + 0.5); ctx.stroke(); }
            ctx.restore();
            label(k, 'ÁNH SÁNG ĐANG TỚI', BX + 0.48 * rr + 30, BY + rr * 0.9, null, { size: 44, color: '#CFE6FF', p: k.at('z', 0.5), align: 'left' });
          }
        });
        seq(k, [[k.cue('a'), 'NGUY HIỂM?', P.cream, 120], [k.cue('m'), 'KHÔNG', P.gold, 130], [k.cue('x', 0.3), 'XA HƠN 10 LẦN', P.gold, 110],
          [k.cue('b'), 'BAO GIỜ NỔ?', P.cream, 120], [k.cue('y'), 'CÓ THỂ ~100.000 NĂM NỮA', P.gold, 70], [k.cue('c'), 'CÓ THỂ ĐÃ NỔ RỒI', P.gold, 96]], 200);
        chip(k, 'MINH HOẠ', 40, 1320, MP);
      },
    },
    {
      say: '{a}Nên nếu một buổi sáng nào đó bạn thấy một ngôi sao giữa trời xanh, hãy nhớ câu hỏi này…',
      tail: 0.2,
      draw(k) { thumb(k, 1.08 - 0.08 * smooth(k.t / k.d)); chip(k, 'MÔ PHỎNG', 40, 1320, MP); },
    },
  ],
};
