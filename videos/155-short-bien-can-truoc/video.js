// Hạt Bụi Xanh · Short 1 của tập 154 (Khi Mặt Trời Chết). Vòng: vì sao biển cạn trước khi Mặt Trời chết → không phải lúc tắt mà lúc sáng lên
// → 70% lúc Trái Đất hình thành, +10%/tỷ năm → bốc hơi ⇄ giữ nhiệt, tia cực tím tách nước, hydro thoát → 0,5–1,5 tỷ năm, Sao Kim (giả thuyết) → vòng lại.
// Fact check: xem videos/154-khi-mat-troi-chet/video.js (Kasting 1988; Leconte et al. 2013; Wolf & Toon 2015; Way et al. 2016). 10 giây đầu không tên riêng/địa danh.
import { P, space, bigNum, label, chip, thumbLine, thumbAsk } from '/channel/hat-bui-xanh.js';

const W = 1080, H = 1920, TAU = Math.PI * 2;
const lerp = (a, b, p) => a + (b - a) * p;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const SRC = { bg: 'rgba(245,241,230,0.85)', size: 22 };
const MP = { bg: 'rgba(255,211,78,0.9)', size: 22 };
const UVC = '#C9A7FF';

// Cỡ chữ lớn nhất ≤ size để dòng vừa maxW (font tiêu đề 800).
function fit(k, text, size, maxW) {
  const { ctx } = k; ctx.save(); ctx.font = `800 ${size}px "Be Vietnam Pro"`; const w = ctx.measureText(text).width; ctx.restore();
  return w > maxW ? Math.floor(size * maxW / w) : size;
}
// Dòng chữ lớn trên cùng đổi theo cue (mờ chéo): list = [[cue, chữ, màu, cỡ], …]
function topLine(k, list, y = 240) {
  list.forEach(([cue, s, color, size], i) => {
    const out = list[i + 1] ? k.at(list[i + 1][0], 0.35) : 0;
    if (out >= 1) return;
    k.ctx.save(); k.ctx.globalAlpha *= 1 - out;
    bigNum(k, s, W / 2, y, cue, { size, color });
    k.ctx.restore();
  });
}

// Đĩa hành tinh/ngôi sao trong ảnh: [tâm x, tâm y, bán kính] theo tỉ lệ cạnh ảnh vuông (đo 23/11).
const DISC = { 'mat-troi': [0.5, 0.5, 0.43], 'trai-dat-that': [0.499, 0.501, 0.432], 'sao-kim': [0.476, 0.478, 0.447] };
function disc(k, name, x, y, r, o = {}) {
  const [fx, fy, fr] = DISC[name], B = r / fr, { ctx } = k;
  ctx.save();
  if (name === 'mat-troi') ctx.globalCompositeOperation = 'screen';   // nền đen của ảnh tan vào nền, giữ vành nhật hoa
  else { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.fillStyle = '#000'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); ctx.translate(-x, -y); }
  k.photo(name, x - fx * B, y - fy * B, B, B, { zoom: [1, 1], credit: false, alpha: o.alpha ?? 1 });
  ctx.restore();
}
// Quầng chói + tia xoay chậm quanh Mặt Trời (vẽ TRƯỚC đĩa).
function glow(k, x, y, r, s = 1, rgb = '255,190,80') {
  if (s <= 0) return;
  const { ctx } = k, t = k.gt ?? 0, R = r * (2.2 + s), m = Math.min(1, s);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, R);
  g.addColorStop(0, `rgba(${rgb},${0.5 * m})`); g.addColorStop(0.3, `rgba(${rgb},${0.16 * Math.min(1.6, s)})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU + t * 0.05 + k.rand(i + 40) * 0.3, L = r * (1.2 + 1.0 * k.rand(i + 50)) * (0.6 + 0.4 * Math.min(1.5, s)), wA = 0.045;
    ctx.fillStyle = `rgba(${rgb},${0.1 * m})`;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(a - wA) * r, y + Math.sin(a - wA) * r); ctx.lineTo(x + Math.cos(a) * (r + L), y + Math.sin(a) * (r + L)); ctx.lineTo(x + Math.cos(a + wA) * r, y + Math.sin(a + wA) * r); ctx.fill();
  }
  ctx.restore();
}
// Mặt Trời ảnh SDO: s độ chói quầng, o.bright 0..1 bùng sáng, o.dark 0..1 tắt dần, o.red 0..1 ngả đỏ, o.alpha.
function sun(k, x, y, r, s = 1, o = {}) {
  const { ctx } = k, a = o.alpha ?? 1;
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  glow(k, x, y, r, s);
  disc(k, 'mat-troi', x, y, r);
  if (o.red > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(255,80,50,${0.7 * o.red})`; ctx.beginPath(); ctx.arc(x, y, r * 1.12, 0, TAU); ctx.fill(); ctx.restore(); }
  if (o.bright > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 1.1);
    g.addColorStop(0, `rgba(255,236,170,${0.55 * o.bright})`); g.addColorStop(0.8, `rgba(255,200,90,${0.3 * o.bright})`); g.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.1, 0, TAU); ctx.fill(); ctx.restore();
  }
  if (o.dark > 0) { ctx.fillStyle = `rgba(6,6,14,${0.72 * o.dark})`; ctx.beginPath(); ctx.arc(x, y, r * 1.2, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Hơi nước bốc lên từ mép biển đang khô (cụm hơi mờ trôi lên, ra khỏi đĩa).
function steam(k, x, y, r, dry, s) {
  if (s <= 0) return;
  const { ctx } = k, t = k.gt ?? 0, fy = y + r - Math.max(dry, 0.3) * r * 1.1;
  ctx.save();
  for (let i = 0; i < 16; i++) {
    const ph = (t * (0.16 + 0.08 * k.rand(i + 500)) + k.rand(i + 510)) % 1;
    const bx = x + (k.rand(i + 520) - 0.5) * 1.5 * r + Math.sin(t * 0.9 + i) * r * 0.06;
    const by = fy - ph * r * 1.55, rr = r * (0.08 + 0.16 * ph), a = s * 0.34 * Math.sin(Math.PI * ph);
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, rr);
    g.addColorStop(0, `rgba(235,244,255,${a})`); g.addColorStop(1, 'rgba(235,244,255,0)');
    ctx.fillStyle = g; ctx.fillRect(bx - rr, by - rr, 2 * rr, 2 * rr);
  }
  ctx.restore();
}
// Trái Đất ảnh Apollo 17: dry 0..1 lớp đáy biển khô (nâu, nứt) dâng từ dưới lên; o.heat nhuộm cam phía (o.sx, o.sy); o.steam hơi nước.
function dryEarth(k, x, y, r, dry, o = {}) {
  const { ctx } = k, t = k.gt ?? 0;
  ctx.save();
  const ga = ctx.createRadialGradient(x, y, r * 0.95, x, y, r * 1.18);
  ga.addColorStop(0, 'rgba(120,190,255,0.35)'); ga.addColorStop(1, 'rgba(120,190,255,0)');
  ctx.fillStyle = ga; ctx.beginPath(); ctx.arc(x, y, r * 1.18, 0, TAU); ctx.fill();
  ctx.restore();
  disc(k, 'trai-dat-that', x, y, r);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  const heat = o.heat ?? 0;
  if (heat > 0) {
    const sx = o.sx ?? x, sy = o.sy ?? y - 3 * r, d = Math.hypot(sx - x, sy - y) || 1, hx = x + (sx - x) / d * r * 0.7, hy = y + (sy - y) / d * r * 0.7;
    const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, r * 1.7);
    g.addColorStop(0, `rgba(255,120,40,${0.42 * heat})`); g.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  if (dry > 0) {
    const fy = y + r - dry * r * 1.1, N = 24, front = [];
    for (let i = 0; i <= N; i++) front.push([x - r + 2 * r * i / N, fy + r * 0.045 * Math.sin(i * 1.9 + t * 0.7) + r * 0.03 * Math.sin(i * 0.7)]);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(x - r, y + r + 2); front.forEach(([a, b]) => ctx.lineTo(a, b)); ctx.lineTo(x + r, y + r + 2); ctx.closePath(); ctx.clip();
    const gb = ctx.createLinearGradient(0, fy - r * 0.1, 0, y + r);
    gb.addColorStop(0, 'rgba(200,146,86,0.92)'); gb.addColorStop(1, 'rgba(112,66,34,0.96)');
    ctx.fillStyle = gb; ctx.fillRect(x - r, fy - r * 0.12, 2 * r, y + r - fy + r * 0.12 + 4);
    for (let i = 0; i < 8; i++) {   // vệt muối
      ctx.fillStyle = 'rgba(245,236,215,0.16)'; ctx.beginPath();
      ctx.ellipse(x + (k.rand(i + 200) - 0.5) * 1.7 * r, y - 0.1 * r + k.rand(i + 210) * 1.05 * r, r * (0.08 + 0.1 * k.rand(i + 220)), r * (0.03 + 0.04 * k.rand(i + 230)), k.rand(i + 240) * 3, 0, TAU); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(52,28,12,0.62)'; ctx.lineWidth = Math.max(2, r * 0.012); ctx.lineJoin = 'round';
    for (let i = 0; i < 24; i++) {   // vết nứt
      let px = x + (k.rand(i + 300) - 0.5) * 1.9 * r, py = y - 0.2 * r + k.rand(i + 320) * 1.2 * r, a = k.rand(i + 340) * TAU;
      ctx.beginPath(); ctx.moveTo(px, py);
      for (let j = 0; j < 4; j++) { a += (k.rand(i * 7 + j + 360) - 0.5) * 1.6; const L = r * (0.06 + 0.08 * k.rand(i * 7 + j + 380)); px += Math.cos(a) * L; py += Math.sin(a) * L; ctx.lineTo(px, py); }
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,226,180,0.6)'; ctx.lineWidth = Math.max(3, r * 0.018);   // mép nước đang bốc hơi
    ctx.beginPath(); front.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.stroke();
  }
  ctx.restore();
  steam(k, x, y, r, dry, o.steam ?? 0);
}

// Khung đầu = thumbnail: Mặt Trời chói phía trên, Trái Đất bên dưới biển đang khô + hơi nước bốc lên.
function thumb(k) {
  space(k, { n: 180, drift: 20 });
  const { ctx } = k;
  sun(k, 870, 610, 185, 1.4, { bright: 0.35 });
  dryEarth(k, 410, 1030, 262, 1, { steam: 1, heat: 0.9, sx: 870, sy: 610 });
  const g = ctx.createLinearGradient(0, 110, 0, 480);
  g.addColorStop(0, 'rgba(5,8,26,0.92)'); g.addColorStop(0.7, 'rgba(5,8,26,0.8)'); g.addColorStop(1, 'rgba(5,8,26,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 110, W, 370);
  thumbLine(k, 'BIỂN SẼ CẠN', W / 2, 250, 140);
  const q = 'TRƯỚC KHI MẶT TRỜI CHẾT?';
  thumbAsk(k, q, W / 2, 410, fit(k, q, 96, W - 80 - 48), P.gold);
}

// ---- cảnh 4: vòng lặp + tia cực tím ----
function pill(k, s, x, y, color, p) {
  if (p <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= clamp01(p * 1.5);
  ctx.font = '800 44px "Be Vietnam Pro"'; const w = ctx.measureText(s).width + 56, h = 78;
  ctx.fillStyle = 'rgba(8,12,26,0.88)'; ctx.strokeStyle = color; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke(); ctx.restore();
  k.text(s, x, y, { size: 44, font: 'title', color, fx: 'pop', p });
}
function arcArrow(k, cx, cy, R, a0, a1, color, p) {
  if (p <= 0) return;
  const { ctx } = k, e = a0 + (a1 - a0) * p, hx = cx + Math.cos(e) * R, hy = cy + Math.sin(e) * R, tx = -Math.sin(e), ty = Math.cos(e), nx = Math.cos(e), ny = Math.sin(e);
  ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, R, a0, e); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hx + tx * 28, hy + ty * 28); ctx.lineTo(hx - tx * 6 + nx * 20, hy - ty * 6 + ny * 20); ctx.lineTo(hx - tx * 6 - nx * 20, hy - ty * 6 - ny * 20); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// Phân tử nước: O đỏ, hai H trắng chĩa lên; sp 0..1 đứt liên kết, fly 0..1 hydro bay lên.
function mol(k, x, y, s, rot, sp, fly) {
  const { ctx } = k, d = 46 * s, ang = 0.91;
  const hs = [-1, 1].map((sg) => {
    const aa = rot - Math.PI / 2 + sg * ang;
    return [x + Math.cos(aa) * d + sg * (30 * sp + 70 * fly), y + Math.sin(aa) * d - 40 * sp - 1000 * fly * fly, 1 - clamp01((fly - 0.65) / 0.35)];
  });
  ctx.save();
  if (sp < 0.08) { ctx.strokeStyle = 'rgba(245,241,230,0.85)'; ctx.lineWidth = 8 * s; ctx.lineCap = 'round'; hs.forEach(([hx, hy]) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(hx, hy); ctx.stroke(); }); }
  const oy = y + 50 * sp, oa = 1 - 0.4 * sp;
  ctx.globalAlpha *= oa; ctx.fillStyle = '#E5483B'; ctx.strokeStyle = P.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, oy, 28 * s, 0, TAU); ctx.fill(); ctx.stroke(); ctx.globalAlpha /= oa;
  k.text('O', x, oy, { size: 30 * s, font: 'title', color: P.cream, fx: 'fade', alpha: oa });
  hs.forEach(([hx, hy, ha]) => {
    if (ha <= 0) return;
    ctx.save(); ctx.globalAlpha *= ha;
    if (fly > 0) { const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, 40 * s); g.addColorStop(0, 'rgba(255,230,150,0.5)'); g.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = g; ctx.fillRect(hx - 40 * s, hy - 40 * s, 80 * s, 80 * s); }
    ctx.fillStyle = P.cream; ctx.strokeStyle = P.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx, hy, 18 * s, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
    k.text('H', hx, hy, { size: 22 * s, font: 'title', color: P.ink, fx: 'fade', alpha: ha });
  });
  ctx.restore();
}
// Tia cực tím zigzag từ (x0,y0) tới (x1,y1), p vẽ dần.
function uv(k, x0, y0, x1, y1, p, a = 1) {
  if (p <= 0 || a <= 0) return;
  const { ctx } = k, n = 12, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = UVC; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(170,110,255,0.9)'; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.moveTo(x0, y0);
  const m = Math.floor(n * p);
  for (let i = 1; i <= m; i++) { const f = i / n, z = i < n ? (i % 2 ? 1 : -1) * 16 : 0; ctx.lineTo(x0 + dx * f + nx * z, y0 + dy * f + ny * z); }
  ctx.stroke(); ctx.restore();
}
// Chân trời Trái Đất (ảnh Apollo 17 xoay cho biển lên trên) ở đáy khung + che vùng phụ đề.
const LIMB = { cx: W / 2, cy: 2060, R: 960 };
const limbY = (x, R = LIMB.R) => LIMB.cy - Math.sqrt(Math.max(0, R * R - (x - LIMB.cx) ** 2));
function limb(k) {
  const { ctx } = k, { cx, cy, R } = LIMB;
  ctx.save();
  const g = ctx.createRadialGradient(cx, cy, R * 0.98, cx, cy, R + 120);
  g.addColorStop(0, 'rgba(110,180,255,0.55)'); g.addColorStop(1, 'rgba(110,180,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, cy - R - 130, W, 500);
  ctx.restore();
  disc(k, 'trai-dat-that', cx, cy, R, { rot: -Math.PI / 2 + 0.01 * (k.gt ?? 0) });
  const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, P.space); bg.addColorStop(1, P.space2);
  ctx.fillStyle = bg; ctx.fillRect(0, 1330, W, H - 1330);
  const f = ctx.createLinearGradient(0, 1230, 0, 1332); f.addColorStop(0, 'rgba(21,30,64,0)'); f.addColorStop(1, 'rgba(21,30,64,1)');
  ctx.fillStyle = f; ctx.fillRect(0, 1230, W, 102);
}

export default {
  meta: {
    title: 'Vì Sao Biển Sẽ Cạn Trước Khi Mặt Trời Chết? ☀️ #shorts',
    description: 'Mặt Trời còn khoảng năm tỷ năm nữa mới bắt đầu chết, nhưng biển trên Trái Đất có thể cạn sớm hơn thế hàng tỷ năm. Thủ phạm không phải lúc Mặt Trời tắt, mà là lúc nó sáng lên. Đây là cách biển cả biến mất, từng phân tử nước một.',
    tags: ['mặt trời chết', 'biển cạn', 'hiệu ứng nhà kính', 'tương lai trái đất', 'mặt trời sáng dần', 'sao kim', 'vũ trụ', 'khoa học', 'shorts', 'hạt bụi xanh'],
    hashtags: ['shorts', 'mattroi', 'vutru', 'hatbuixanh'],
    categoryId: '28', lang: 'vi', format: 'short', captions: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1, omniSteps: 32,
    lead: 0.15, tail: 0.4, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.35, paper: P.space,
    gpu: true, post: 'cosmos',
    related: '154-khi-mat-troi-chet', // YouTube Studio → Video liên quan
  },
  thumbnail: thumb,
  scenes: [
    { say: '{a}Vì sao biển trên Trái Đất sẽ cạn từ rất lâu trước khi Mặt Trời chết?', draw(k) { thumb(k); } },
    {
      say: '{a}Thứ lấy đi biển cả không phải lúc Mặt Trời tắt. {b}Mà là lúc nó sáng lên.',
      draw(k) {
        space(k, { n: 160, drift: 24 });
        const off = k.at(k.cue('a', 0.5), 1.6) * (1 - k.at('b', 0.5)), on = k.at('b', 1.4);
        const r = lerp(280, 312, k.t / k.d) + 26 * on;
        sun(k, W / 2, 790, r, lerp(1, 0.25, off) + 0.9 * on, { dark: off, bright: on });
        chip(k, 'NASA · SDO', 40, 350, SRC);
        k.ctx.save(); k.ctx.globalAlpha *= 1 - 0.5 * on;
        bigNum(k, 'KHÔNG PHẢI LÚC TẮT', W / 2, 240, 'a', { size: 84, color: P.cream });
        k.ctx.restore();
        bigNum(k, 'MÀ LÀ LÚC SÁNG LÊN', W / 2, 1230, 'b', { size: 84, color: P.gold });
      },
    },
    {
      say: '{a}Mặt Trời đang sáng dần. {b}Khi Trái Đất mới hình thành, nó chỉ sáng bằng khoảng {c}bảy mươi phần trăm hôm nay. {d}Cứ mỗi tỷ năm, nó sáng thêm chừng mười phần trăm.',
      draw(k) {
        space(k, { n: 150, drift: 24 });
        const { ctx } = k, X0 = 140, X1 = 960, YB = 1060, YT = 470;
        const gx = (g) => lerp(X0, X1, (g + 4.6) / 5.6), ly = (L) => lerp(YB, YT, (L - 0.6) / 0.6);
        const lum = (g) => (g <= 0 ? 0.7 + 0.3 * Math.pow((g + 4.6) / 4.6, 1.35) : 1 + 0.1 * g);
        const ax = k.at('a', 0.8), pb = k.at(k.cue('c', 0.9), 0.5);
        ctx.save(); ctx.strokeStyle = `rgba(245,241,230,${0.6 * ax})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(X0, YT - 10); ctx.lineTo(X0, YB); ctx.lineTo(X1 + 50, YB); ctx.stroke();
        ctx.setLineDash([14, 12]); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(245,241,230,${0.35 * pb})`;
        ctx.beginPath(); ctx.moveTo(X0, ly(1)); ctx.lineTo(X1 + 50, ly(1)); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = `rgba(245,241,230,${0.6 * pb})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(gx(0), YB - 14); ctx.lineTo(gx(0), YB + 14); ctx.stroke();
        ctx.restore();
        label(k, 'ĐỘ SÁNG', X0 + 16, YT - 30, 'a', { size: 34, color: P.mute, align: 'left' });
        // đường độ sáng: quá khứ → hôm nay (b…c), rồi tương lai (d)
        const p1 = clamp01((k.t - k.cue('b')) / Math.max(1, k.cue('c') - k.cue('b') + 0.9)), p2 = k.at('d', 1.8, 'inOut');
        const head = p2 > 0 ? p2 : -4.6 + 4.6 * p1;
        ctx.save(); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.strokeStyle = P.gold; ctx.beginPath();
        for (let g = -4.6; g <= Math.min(0, head) + 1e-6; g += 0.05) ctx.lineTo(gx(g), ly(lum(g)));
        ctx.lineTo(gx(Math.min(0, head)), ly(lum(Math.min(0, head)))); ctx.stroke();
        if (head > 0) { ctx.strokeStyle = P.orange; ctx.beginPath(); ctx.moveTo(gx(0), ly(1)); ctx.lineTo(gx(head), ly(lum(head))); ctx.stroke(); }
        ctx.restore();
        const pa = k.at('b', 0.5);
        k.dot(gx(-4.6), ly(0.7), 12, P.gold, pa);
        k.dot(gx(0), ly(1), 12, P.cream, pb);
        k.dot(gx(1), ly(1.1), 12, P.orange, k.at(k.cue('d', 1.7), 0.4));
        label(k, 'TRÁI ĐẤT RA ĐỜI', X0, YB + 50, 'b', { size: 34, color: P.cream, align: 'left' });
        label(k, 'HÔM NAY', gx(0), YB + 50, 'c', { size: 34, color: P.cream, p: pb });
        bigNum(k, '70%', gx(-4.6) + 50, ly(0.7) - 80, 'c', { size: 72, color: P.gold, align: 'left' });
        bigNum(k, '100%', gx(0) - 80, ly(1) - 62, 'c', { size: 60, color: P.cream, align: 'right', p: k.at(k.cue('c', 0.9), 0.5) });
        bigNum(k, '+10%', gx(1) - 110, ly(1.1) - 30, 'd', { size: 64, color: P.orange, align: 'right', p: k.at(k.cue('d', 1.4), 0.5) });
        // Mặt Trời trượt theo đầu đường, to và chói dần
        const L = lum(head), f = (L - 0.7) / 0.4;
        sun(k, gx(head), ly(L), 28 + 50 * f, 0.35 + 1.0 * f, { bright: 0.5 * f, alpha: k.at('a', 0.6) });
        chip(k, 'MINH HOẠ', 40, 350, MP);
        bigNum(k, 'MẶT TRỜI SÁNG DẦN', W / 2, 240, 'a', { size: 86, color: P.cream });
        bigNum(k, '+10% MỖI TỶ NĂM', W / 2, 1230, 'd', { size: 90, color: P.gold });
      },
    },
    {
      say: '{a}Nóng hơn thì biển bốc hơi nhiều hơn. {b}Hơi nước giữ nhiệt, {c}Trái Đất lại nóng hơn nữa. {d}Trên tầng cao, {e}tia cực tím bẻ gãy phân tử nước, {f}và hydro thoát dần ra vũ trụ.',
      draw(k) {
        space(k, { n: 150, drift: 24 });
        const { ctx } = k, q = k.at('d', 0.6);
        // --- phần 1: vòng lặp nóng → bốc hơi → giữ nhiệt ---
        if (q < 1) {
          ctx.save(); ctx.globalAlpha *= 1 - q;
          const cx = W / 2, cy = 800, R = 330, gap = 0.45;
          const A1 = -Math.PI / 2, A2 = Math.PI / 6, A3 = 5 * Math.PI / 6, A4 = 3 * Math.PI / 2;
          const p12 = k.at(k.cue('a', 0.8), 0.8), p23 = k.at('b', 0.8), p31 = k.at('c', 0.8);
          const heat = 0.25 + 0.75 * k.at('c', 1.5);
          dryEarth(k, cx, cy, 165, 0, { steam: 0.4 + 0.6 * p12, heat, sx: cx, sy: 0 });
          ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.12)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke(); ctx.restore();
          arcArrow(k, cx, cy, R, A1 + gap, A2 - gap, P.orange, p12);
          arcArrow(k, cx, cy, R, A2 + gap, A3 - gap, P.cream, p23);
          arcArrow(k, cx, cy, R, A3 + gap, A4 - gap, P.gold, p31);
          const pd = k.at(k.cue('c', 0.4), 0.6), tt = Math.max(0, k.t - k.cue('c')), ph = 0.5 * k.t + 0.3 * tt * tt;
          for (let i = 0; i < 12; i++) k.dot(cx + Math.cos(ph + i * TAU / 12) * R, cy + Math.sin(ph + i * TAU / 12) * R, 7, P.orange, pd * 0.9);
          pill(k, 'NÓNG HƠN', cx + Math.cos(A1) * R, cy + Math.sin(A1) * R, P.orange, k.at('a', 0.5));
          pill(k, 'BỐC HƠI', cx + Math.cos(A2) * R, cy + Math.sin(A2) * R, P.cream, k.at(k.cue('a', 1.1), 0.5));
          pill(k, 'GIỮ NHIỆT', cx + Math.cos(A3) * R, cy + Math.sin(A3) * R, P.gold, k.at('b', 0.5));
          bigNum(k, 'NÓNG HƠN NỮA', W / 2, 1230, 'c', { size: 96, color: P.orange });
          ctx.restore();
        }
        // --- phần 2: tầng cao khí quyển, tia cực tím tách phân tử nước, hydro bay đi ---
        if (q > 0) {
          ctx.save(); ctx.globalAlpha *= q;
          limb(k);
          const RR = LIMB.R + 380, la = k.at(k.cue('d', 0.3), 0.6);
          ctx.save(); ctx.setLineDash([16, 14]); ctx.strokeStyle = `rgba(245,241,230,${0.45 * la})`; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(LIMB.cx, LIMB.cy, RR, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.restore();
          label(k, 'TẦNG CAO', 40, 860, 'd', { size: 36, color: P.cream, align: 'left', p: la });
          const xs = [300, 450, 600, 750, 900], de = Math.max(0.9, k.cue('e') - k.cue('d'));
          xs.forEach((x, i) => {
            const y0 = limbY(x) - 70, y1 = limbY(x, RR);
            const rise = k.at(k.cue('d', -0.1 + i * 0.08), de + 0.2, 'inOut');
            const y = lerp(y0, y1, rise) + 6 * Math.sin(k.gt * 2 + i);
            const hit = k.cue('e', 0.15 + i * 0.16);
            const pu = k.at(hit, 0.3), fa = 1 - k.at(hit + 0.6, 0.5);
            uv(k, x + 170, y1 - 330, x + 8, y - 8, pu, fa);
            const fl = k.at(hit + 0.3, 0.12) * (1 - k.at(hit + 0.42, 0.5));
            if (fl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, 80); g.addColorStop(0, `rgba(230,210,255,${0.8 * fl})`); g.addColorStop(1, 'rgba(200,150,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - 80, y - 80, 160, 160); ctx.restore(); }
            const sp = k.at(hit + 0.35, 0.4);
            const fly = clamp01((k.t - hit - 0.55) / 2.8) ** 1.2;
            mol(k, x, y, 1, 0.25 * Math.sin(k.gt * 0.8 + i * 1.7), sp, fly);
          });
          ctx.restore();
        }
        chip(k, 'MINH HOẠ', 40, 350, MP);
        topLine(k, [['a', 'VÒNG LẶP NÓNG LÊN', P.cream, 84], ['d', 'TRÊN TẦNG CAO', P.cream, 96], ['e', 'TIA CỰC TÍM TÁCH NƯỚC', UVC, 72], ['f', 'HYDRO BAY RA VŨ TRỤ', P.gold, 80]]);
      },
    },
    {
      say: '{a}Các mô hình cho rằng biển sẽ bắt đầu cạn trong khoảng {b}nửa tỷ đến một tỷ rưỡi năm nữa, {c}sớm hơn cái chết của Mặt Trời hàng tỷ năm. {d}Sao Kim có thể đã đi con đường ấy. {e}Đó vẫn là giả thuyết.',
      draw(k) {
        space(k, { n: 150, drift: 24 });
        const { ctx } = k, q = k.at('d', 0.6);
        // --- phần 1: trục thời gian tương lai ---
        if (q < 1) {
          ctx.save(); ctx.globalAlpha *= 1 - q;
          const X0 = 120, TY = 830, gx = (g) => X0 + g * 840 / 5.4, ax = k.at('a', 0.8);
          ctx.save(); ctx.strokeStyle = `rgba(245,241,230,${0.6 * ax})`; ctx.lineWidth = 6; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(X0, TY); ctx.lineTo(lerp(X0, gx(5.4), ax), TY); ctx.stroke();
          for (let g = 1; g <= 5; g++) { ctx.beginPath(); ctx.moveTo(gx(g), TY - 12); ctx.lineTo(gx(g), TY + 12); ctx.stroke(); }
          ctx.restore();
          const pb = k.at('b', 0.7);
          if (pb > 0) {
            ctx.save(); ctx.fillStyle = 'rgba(255,122,26,0.35)'; ctx.strokeStyle = P.orange; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.roundRect(gx(0.5), TY - 44, (gx(1.5) - gx(0.5)) * pb, 88, 14); ctx.fill(); ctx.stroke(); ctx.restore();
          }
          label(k, 'BIỂN CẠN', gx(1), TY - 125, 'b', { size: 44, color: P.orange });
          label(k, 'HÔM NAY', X0 - 10, TY + 110, 'a', { size: 34, color: P.cream, align: 'left' });
          label(k, '~5 TỶ NĂM', gx(5), TY + 110, 'a', { size: 34, color: P.cream });
          // Mặt Trời ở cuối trục, ngả đỏ khi nhắc tới cái chết của nó
          const pc = k.at('c', 1.0);
          sun(k, gx(5), TY, 72, 0.7 + 0.3 * pc, { red: pc, alpha: k.at('a', 0.8) });
          label(k, 'MẶT TRỜI CHẾT', 1040, TY - 130, 'c', { size: 44, color: '#FF6A4D', align: 'right' });
          // Trái Đất trôi dọc trục, khô dần khi vào vùng biển cạn
          const ge = lerp(0, 1.0, k.at('a', Math.max(1.5, k.cue('c') - k.cue('a') + 0.4), 'inOut')), dry = clamp01((ge - 0.35) / 0.65);
          dryEarth(k, gx(ge), TY, 66, dry, { steam: dry, heat: dry, sx: gx(5), sy: TY });
          // khoảng cách "hàng tỷ năm"
          const pa = k.at(k.cue('c', 0.3), 0.8);
          if (pa > 0) {
            const x0 = gx(1.5) + 6, x1 = lerp(x0, gx(5) - 6, pa), y = TY + 180;
            ctx.save(); ctx.strokeStyle = P.cream; ctx.fillStyle = P.cream; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
            [[x0, 1], [x1, -1]].forEach(([xx, d]) => { ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx + 22 * d, y - 13); ctx.lineTo(xx + 22 * d, y + 13); ctx.closePath(); ctx.fill(); });
            ctx.restore();
          }
          bigNum(k, 'SỚM HƠN HÀNG TỶ NĂM', W / 2, 1140, 'c', { size: 76, color: P.cream, p: k.at(k.cue('c', 0.3), 0.5) });
          chip(k, 'MINH HOẠ', 40, 350, MP);
          ctx.restore();
        }
        // --- phần 2: Sao Kim (ảnh Mariner 10), lớp xanh "biển xưa" phai đi — giả thuyết ---
        if (q > 0) {
          ctx.save(); ctx.globalAlpha *= q;
          const x = W / 2, y = 780, u = clamp01((k.t - k.cue('d')) / Math.max(1, k.d - k.cue('d'))), r = lerp(268, 300, u);
          const g = ctx.createRadialGradient(x, y, r * 0.95, x, y, r * 1.25);
          g.addColorStop(0, 'rgba(255,236,190,0.3)'); g.addColorStop(1, 'rgba(255,236,190,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.25, 0, TAU); ctx.fill();
          disc(k, 'sao-kim', x, y, r);
          const blue = 1 - k.at(k.cue('d', 0.5), 2.4, 'inOut');
          if (blue > 0) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = `rgba(46,134,222,${0.85 * blue})`; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
          chip(k, 'NASA · MARINER 10', 40, 350, SRC);
          chip(k, 'GIẢ THUYẾT', 40, 400, MP);
          bigNum(k, 'VẪN LÀ GIẢ THUYẾT', W / 2, 1220, 'e', { size: 84, color: P.gold });
          ctx.restore();
        }
        topLine(k, [['a', 'THEO CÁC MÔ HÌNH', P.cream, 80], ['b', '0,5 – 1,5 TỶ NĂM NỮA', P.gold, 84], ['d', 'SAO KIM: TỪNG CÓ BIỂN?', P.cream, 72]]);
      },
    },
    {
      say: '{a}Nên điều đáng hỏi không phải khi nào Mặt Trời tắt, mà là…',
      tail: 0.2,
      draw(k) { thumb(k); },
    },
  ],
};
