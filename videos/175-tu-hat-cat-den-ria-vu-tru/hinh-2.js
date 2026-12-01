// Hình s10–s19 (tập 175): Bước 3 con tàu Voyager · Bước 4 khoảng trống giữa các vì sao · Bước 5 Dải Ngân Hà.
// Lời ở video.js; hàm chung ở chung.js. Vật có thật = ảnh/clip; hình vẽ/3D luôn gắn chip MÔ PHỎNG / MINH HOẠ.
import { W, H, SRC, MP, lerp, clamp01, sky, T } from './chung.js';
import { P, bigNum, label, chip, chapterTag, scaleBar, countdown, motorbike, trex, comet } from '/channel/hat-bui-xanh.js';
import { three, toScreen } from '/engine/gl3d.js';
import { starSystemScene, starSystemUpdate, SOLAR } from '/channel/hat-bui-xanh-3d.js';

const TAU = Math.PI * 2;
const sm = (x) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const RED = { bg: 'rgba(229,56,59,0.92)', color: P.cream, size: 34 };
const CYAN = '#7FD8FF';
const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- hàm phụ ----------
function keys(t, kf) {
  if (t <= kf[0][0]) return kf[0][1];
  for (let i = 1; i < kf.length; i++) if (t <= kf[i][0]) { const [t0, v0] = kf[i - 1], [t1, v1] = kf[i]; return lerp(v0, v1, sm((t - t0) / Math.max(1e-6, t1 - t0))); }
  return kf[kf.length - 1][1];
}
function glow(ctx, x, y, r, rgb, a, r0 = 0) {
  if (a <= 0 || r <= 0) return;
  const g = ctx.createRadialGradient(x, y, r0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function arrow(ctx, x1, y1, x2, y2, color, lw = 5, a = 1) {
  if (a <= 0) return;
  const ang = Math.atan2(y2 - y1, x2 - x1), s = lw * 3;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(ang) * s * 0.8, y2 - Math.sin(ang) * s * 0.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(ang - 0.45) * s * 1.4, y2 - Math.sin(ang - 0.45) * s * 1.4);
  ctx.lineTo(x2 - Math.cos(ang + 0.45) * s * 1.4, y2 - Math.sin(ang + 0.45) * s * 1.4); ctx.closePath(); ctx.fill(); ctx.restore();
}
function ring(ctx, x, y, r, color, p, lw = 4, dash) {
  if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp01(p)); ctx.stroke(); ctx.restore();
}
function dash(ctx, x1, y1, x2, y2, color, lw = 3, a = 1, d = [14, 12]) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.setLineDash(d); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
}
// Ảnh hành tinh (đĩa tròn) cắt trong vòng tròn tâm (x, y) bán kính r. o.c = tâm đĩa trong ảnh (0..1), o.s = bán kính đĩa / cạnh khung.
function diskPhoto(k, name, x, y, r, o = {}) {
  if (r <= 0.5) return;
  const [cx, cy] = o.c ?? [0.5, 0.5], s = o.s ?? 0.43, z = o.zoom ?? [1.03, 1.06];
  const B = r / (s * z[0]) * 1.01;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  k.photo(name, x - B / 2, y - B / 2, B, B, { zoom: z, pan: [[cx, cy], [cx, cy]], credit: false, p: o.p, kp: o.kp });
  ctx.restore();
}
// Ảnh nền đen (tàu, hành tinh có vành) cộng sáng lên trời: nền đen của ảnh thành trong suốt.
function lightPhoto(k, name, x, y, w, h, o = {}) {
  const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'screen';
  k.photo(name, x, y, w, h, { credit: false, ...o }); ctx.restore();
}
// Voyager nhỏ (tâm thân tàu ở (x, y), rộng w).
const voyager = (k, x, y, w, a = 1) => lightPhoto(k, 'voyager', x - w * 0.32, y - w * 0.26, w, w * 0.725, { zoom: [1, 1], alpha: a });
// Dòng ghi công cho ảnh CC BY cắt tròn (credit tự động của k.photo bị vòng tròn cắt mất).
function creditLine(k, name, x, y, a = 1, align = 'center', size = 18) {
  const c = k.credits?.[name] ?? k.clipsMeta?.[name]; if (!c || a <= 0) return;
  k.text(`© ${[c.author, c.license].filter(Boolean).join(' · ')}`.slice(0, 90), x, y, { size, color: 'rgba(255,255,255,0.88)', align, p: a, fx: 'fade', outline: 'rgba(0,0,0,0.6)', outlineWidth: 4 });
}

// ---------- Dải Ngân Hà (tranh NASA/JPL-Caltech/R. Hurt): xoá chữ tiếng Anh + lưới toạ độ ngoài đĩa, một lần ----------
// Toạ độ trong ảnh gốc 2560 px: tâm thiên hà GC, Mặt Trời SUNN; 1.000 năm ánh sáng ≈ LY px (vòng lưới 5.000 năm ánh sáng = 94,17 px).
const GC = [1280, 1280], SUNN = [1280, 1770], LY = 18.84;
let GAL = null;
function cleanGalaxy(d, w, h) {
  const n = w * h, L = new Uint8Array(n), tmp = new Uint8Array(n);
  for (let i = 0; i < n; i++) L[i] = Math.min(d[i * 4], d[i * 4 + 1]);   // chữ trắng: cả R lẫn G cao
  const mm = (src, dst, r, horiz, isMin) => {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let v = isMin ? 255 : 0;
      if (horiz) { const a = Math.max(0, x - r), b = Math.min(w - 1, x + r), o = y * w; for (let q = a; q <= b; q++) { const s = src[o + q]; if (isMin ? s < v : s > v) v = s; } }
      else { const a = Math.max(0, y - r), b = Math.min(h - 1, y + r); for (let q = a; q <= b; q++) { const s = src[q * w + x]; if (isMin ? s < v : s > v) v = s; } }
      dst[y * w + x] = v;
    }
  };
  const open = (src, r) => { const e = new Uint8Array(n), o = new Uint8Array(n); mm(src, tmp, r, true, true); mm(tmp, e, r, false, true); mm(e, tmp, r, true, false); mm(tmp, o, r, false, false); return o; };
  const A = open(L, 1), B = open(A, 6);           // A: bỏ sao li ti, giữ nét chữ · B: nền (bỏ cả nét chữ)
  const mask = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (A[i] - B[i] > 22) mask[i] = 1;
  const g = new Uint8Array(n); mm(mask, tmp, 3, true, false); mm(tmp, g, 3, false, false);
  const box = (a, r) => {
    const t = new Float32Array(n);
    for (let y = 0; y < h; y++) { let s = 0; const o = y * w; for (let x = -r; x < w + r; x++) { if (x + r < w && x + r >= 0) s += a[o + x + r]; if (x - r - 1 >= 0 && x - r - 1 < w) s -= a[o + x - r - 1]; if (x >= 0 && x < w) t[o + x] = s; } }
    for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y < h + r; y++) { if (y + r < h && y + r >= 0) s += t[(y + r) * w + x]; if (y - r - 1 >= 0 && y - r - 1 < h) s -= t[(y - r - 1) * w + x]; if (y >= 0 && y < h) a[y * w + x] = s; } }
  };
  // lưới toạ độ cực quanh Mặt Trời (vòng mỗi 5.000 năm ánh sáng, tia mỗi 10°): che dải hẹp rồi vá như chữ
  const SX = w * 0.5, SY = h * 0.6914, STEP = 94.17 * w / 2560, BW = 2.3 * w / 2560;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = x - SX, dy = y - SY, r = Math.hypot(dx, dy); if (r < 14 || r > 1500 * w / 2560) continue;
    const kr = Math.round(r / STEP); let hit = kr >= 1 && Math.abs(r - kr * STEP) < BW;
    if (!hit) { const a = Math.atan2(dx, -dy), j = Math.round(a / (Math.PI / 18)); hit = Math.abs(r * Math.sin(a - j * Math.PI / 18)) < BW * 0.9; }
    if (hit) g[y * w + x] = 1;
  }
  const left = g.slice();
  for (const r of [7, 16, 40]) {     // vá bằng trung bình các điểm không bị che, bán kính lớn dần
    const wgt = new Float32Array(n), ch = [0, 1, 2].map(() => new Float32Array(n));
    for (let i = 0; i < n; i++) { const q = left[i] ? 0 : 1; wgt[i] = q; for (let c = 0; c < 3; c++) ch[c][i] = d[i * 4 + c] * q; }
    for (const a of [wgt, ...ch]) { box(a, r); box(a, r); }
    const need = (2 * r + 1) ** 4 * 0.03;
    for (let i = 0; i < n; i++) if (left[i] && wgt[i] > need) { for (let c = 0; c < 3; c++) d[i * 4 + c] = ch[c][i] / wgt[i]; left[i] = 0; }
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {   // mép ngoài tối dần (vạch độ, vòng lưới ngoài đĩa)
    const r = Math.hypot(x - w * 0.5, y - h * 0.5) / w, f = clamp01((0.465 - r) / 0.06) * clamp01((y / h - 0.055) / 0.05), i = (y * w + x) * 4;
    if (f < 1) { const e = f * f * (3 - 2 * f); d[i] *= e; d[i + 1] *= e; d[i + 2] *= e; }
  }
}
function galaxyCanvas(k) {
  if (GAL) return GAL;
  const img = k.images['ngan-ha-mh'], w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const id = x.getImageData(0, 0, w, h); cleanGalaxy(id.data, w, h); x.putImageData(id, 0, 0);
  return (GAL = c);
}
// Vẽ thiên hà: điểm F (toạ độ ảnh gốc) đặt tại màn hình S, tỉ lệ s, xoay rot → trả hàm đổi toạ độ ảnh → màn hình.
function galaxy(k, F, S, s, rot = 0, a = 1) {
  const { ctx } = k, g = galaxyCanvas(k), sc = g.width / 2560;
  if (a > 0) {
    ctx.save(); ctx.globalAlpha *= a * 0.92; ctx.globalCompositeOperation = 'screen'; ctx.imageSmoothingQuality = 'high';
    ctx.translate(S[0], S[1]); ctx.rotate(rot); ctx.scale(s / sc, s / sc); ctx.drawImage(g, -F[0] * sc, -F[1] * sc); ctx.restore();
  }
  const c = Math.cos(rot), si = Math.sin(rot);
  return (u, v) => { const dx = (u - F[0]) * s, dy = (v - F[1]) * s; return [S[0] + dx * c - dy * si, S[1] + dx * si + dy * c]; };
}
// Chấm "bạn ở đây": vòng vàng nhịp nhẹ.
function hereDot(k, x, y, a = 1, rg = 1) {
  if (a <= 0) return;
  const { ctx } = k, pul = 0.5 + 0.5 * Math.sin(k.gt * 3);
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; glow(ctx, x, y, 34 + 8 * pul, '255,211,78', 0.7); ctx.restore();
  ctx.save(); ctx.globalAlpha *= a * rg; ctx.strokeStyle = P.gold; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 16 + 4 * pul, 0, TAU); ctx.stroke(); ctx.restore();
  k.dot(x, y, 5, '#FFF6D8', a);
}

// ---------- đồng hồ / sóng / sao chổi / đám mây Oort ----------
function gauge(k, x, y, r, v, vmax, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, ang = a0 + (a1 - a0) * clamp01(v / vmax);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.fillStyle = 'rgba(6,10,18,0.72)'; ctx.beginPath(); ctx.arc(x, y, r + 28, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(245,241,230,0.22)'; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke();
  ctx.strokeStyle = P.gold; ctx.beginPath(); ctx.arc(x, y, r, a0, ang); ctx.stroke();
  for (let i = 0; i <= 20; i++) {
    const t = a0 + (a1 - a0) * i / 20, big = i % 5 === 0, r2 = r - (big ? 50 : 38);
    ctx.strokeStyle = 'rgba(245,241,230,0.7)'; ctx.lineWidth = big ? 4 : 2;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(t) * (r - 24), y + Math.sin(t) * (r - 24)); ctx.lineTo(x + Math.cos(t) * r2, y + Math.sin(t) * r2); ctx.stroke();
  }
  ctx.strokeStyle = P.cream; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * (r - 44), y + Math.sin(ang) * (r - 44)); ctx.stroke();
  ctx.fillStyle = P.gold; ctx.beginPath(); ctx.arc(x, y, 15, 0, TAU); ctx.fill();
  ctx.restore();
  for (let i = 0; i <= 20; i += 5) { const t = a0 + (a1 - a0) * i / 20; k.text(String(i), x + Math.cos(t) * (r - 84), y + Math.sin(t) * (r - 84), { size: 30, font: 'title', color: P.mute, p: a, fx: 'fade' }); }
}
// Đồng hồ 24 giờ: turns 0..2 (vòng 1 màu c1, vòng 2 màu c2).
function clock(k, x, y, r, turns, c1, c2, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, top = -Math.PI / 2;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(6,10,18,0.8)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  const wedge = (f, col) => { if (f <= 0) return; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 8, top, top + TAU * clamp01(f)); ctx.closePath(); ctx.fill(); };
  wedge(Math.min(turns, 1), c1); wedge(turns - 1, c2);
  ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  for (let i = 0; i < 24; i++) { const t = top + TAU * i / 24, q = i % 6 === 0 ? 18 : 9; ctx.lineWidth = i % 6 === 0 ? 4 : 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(t) * (r - 4), y + Math.sin(t) * (r - 4)); ctx.lineTo(x + Math.cos(t) * (r - 4 - q), y + Math.sin(t) * (r - 4 - q)); ctx.stroke(); }
  const h = top + TAU * turns;
  ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(h) * (r - 26), y + Math.sin(h) * (r - 26)); ctx.stroke();
  ctx.fillStyle = P.gold; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill();
  ctx.restore();
}
// Xung sóng radio ")))" đi theo hướng dir (+1 sang phải, -1 sang trái), đầu sóng tại (x, y).
function pulse(k, x, y, dir, color, a = 1) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save(); const base = ctx.globalAlpha * a; ctx.strokeStyle = color; ctx.lineCap = 'round';
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = base; glow(ctx, x, y, 70, color === CYAN ? '127,216,255' : '255,211,78', 0.35);
  for (let j = 0; j < 4; j++) {
    const xx = x - dir * j * 22, cx = xx - dir * 34, o = dir > 0 ? 0 : Math.PI;
    ctx.globalAlpha = base * (1 - j * 0.24); ctx.lineWidth = 7 - j * 1.4;
    ctx.beginPath(); ctx.arc(cx, y, 34 + j * 13, o - 0.6, o + 0.6); ctx.stroke();
  }
  ctx.restore();
}
// Đám mây Oort: vỏ cầu chấm băng (chiếu 2D, quay chậm quanh trục đứng). R bán kính ngoài, vỏ dày từ 0,72 R.
function oort(k, cx, cy, R, a = 1, n = 1500) {
  if (a <= 0 || R < 3) return;
  const { ctx } = k, spin = (k.gt ?? 0) * 0.03;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R * 1.04);
  g.addColorStop(0, 'rgba(120,170,220,0)'); g.addColorStop(0.78, `rgba(120,170,220,${0.12 * a})`); g.addColorStop(1, 'rgba(120,170,220,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.04, 0, TAU); ctx.fill(); ctx.restore();
  const sz = Math.max(0.9, Math.min(2.2, R / 220));
  for (let i = 0; i < n; i++) {
    const u = k.rand(i + 7000) * 2 - 1, ph = k.rand(i + 7300) * TAU + spin, rr = R * (0.72 + 0.28 * k.rand(i + 7600));
    const q = Math.sqrt(1 - u * u), x = cx + rr * q * Math.cos(ph), y = cy + rr * u * 0.95, z = q * Math.sin(ph);
    if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
    k.dot(x, y, sz * (0.7 + 0.6 * k.rand(i + 7900)) * (0.85 + 0.25 * z), '#D6ECF5', a * (0.3 + 0.35 * (z + 1) / 2 + 0.25 * k.rand(i + 8200)));
  }
}
// Quỹ đạo sao chổi rất dẹt (một tiêu điểm ở Mặt Trời (cx, cy)), viễn điểm ra tới vỏ Oort; E = vị trí trên quỹ đạo.
function cometOrbit(k, cx, cy, ra, psi, E, a = 1, hi = 0) {
  if (a <= 0) return;
  const rp = Math.max(3, ra * 0.03), A = (ra + rp) / 2, e = (ra - rp) / (ra + rp), B = A * Math.sqrt(1 - e * e);
  const c = Math.cos(psi), s = Math.sin(psi);
  const pt = (E) => { const x = A * (Math.cos(E) - e), y = B * Math.sin(E); return [cx + x * c - y * s, cy + x * s + y * c]; };
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a * (0.4 + 0.5 * hi); ctx.strokeStyle = hi > 0.5 ? P.gold : 'rgba(190,225,255,0.8)'; ctx.lineWidth = 2 + hi; ctx.setLineDash([10, 10]);
  ctx.beginPath(); for (let i = 0; i <= 90; i++) { const [x, y] = pt(i / 90 * TAU); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  const [hx, hy] = pt(E), d = Math.hypot(hx - cx, hy - cy);
  comet(k, hx, hy, 26 + 110 * (1 - clamp01(d / ra)), Math.atan2(hy - cy, hx - cx), { alpha: a });
  k.dot(hx, hy, 3.2, '#F2FBFF', a);
}
// Hạt cát vẽ (sáng như một Mặt Trời nhỏ) tâm (x, y) bán kính r; r nhỏ → thành chấm sáng.
function grain(k, x, y, r, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, rr = Math.max(r, 2.4);
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter';
  glow(ctx, x, y, rr * 3.2 + 30, '255,180,80', 0.5); glow(ctx, x, y, rr * 1.6 + 10, '255,230,160', 0.85);
  ctx.restore();
  if (r > 6) {
    ctx.save(); ctx.globalAlpha *= a; ctx.beginPath();
    for (let i = 0; i < 18; i++) { const t = i / 18 * TAU, q = r * (0.9 + 0.13 * k.rand(i + 400)); const px = x + Math.cos(t) * q, py = y + Math.sin(t) * q * 0.86; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath();
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.08, x, y, r * 1.05);
    g.addColorStop(0, '#FFFBEA'); g.addColorStop(0.45, '#FFD34E'); g.addColorStop(1, '#E2832A');
    ctx.fillStyle = g; ctx.fill(); ctx.restore();
  } else k.dot(x, y, rr, '#FFF6D8', a);
}
// Ngôi sao Betelgeuse (ảnh ALMA) trong khung tròn tâm (x, y) bán kính R, đĩa sao bán kính rs.
function starInset(k, x, y, R, rs, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, B = rs / 0.21;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.clip();
  ctx.fillStyle = '#000'; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
  k.photo('betelgeuse', x - 0.47 * B, y - 0.49 * B, B, B, { zoom: [1, 1.05], credit: false });
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = P.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.stroke(); ctx.restore();
}

// ================= s10: Sao Mộc ×11 → Sao Thổ → Sao Hải Vương 4,5 tỷ km → ánh sáng bay hơn 4 giờ =================
const PSRC = ['NASA · ESA · HUBBLE', 'NASA · CASSINI', 'NASA · VOYAGER 2'];
const ORB = [[0.39, 4, '#9C8F86', 2.2], [0.72, 5, '#E3C38B', -0.8], [1, 6, '#4DA3FF', 0.9], [1.52, 5, '#C1502E', -2.3],
  [5.2, 15, '#D9B38C', 0.5, 'SAO MỘC'], [9.54, 13, '#E3D3A0', -0.32, 'SAO THỔ'], [19.2, 10, '#9FD8E0', 0.16, 'THIÊN VƯƠNG'], [30.07, 10, '#6F8FF0', 0, 'HẢI VƯƠNG']];
export const s10 = {
  draw(k) {
    const { ctx } = k, t = k.t, ta = k.cue('a'), tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    sky(k, { n: 170, drift: 4 });
    const off = keys(t, [[0, 0], [tb - 0.15, 0], [tb + 0.85, 1], [tc - 0.15, 1], [tc + 0.85, 2]]);
    const q = k.at(td - 0.2, 0.6);
    if (q < 1) {
      ctx.save(); ctx.globalAlpha *= 1 - q;
      const bob = 6 * Math.sin(t * 0.5);
      // Sao Mộc + hàng 11 Trái Đất = bề ngang Sao Mộc
      if (off < 1) {
        const x0 = 640 - off * W, R = 310, py = 445 + R + 82, er = R / 11;
        diskPhoto(k, 'sao-moc', x0, 445 + bob, R, { c: [0.5, 0.49], s: 0.48, zoom: [1.02, 1.08], p: k.at(0, 0.6) });
        const gp = k.at(ta + 1.0, 0.6);
        dash(ctx, x0 - R, 445 + bob, x0 - R, py, 'rgba(245,241,230,0.6)', 2, gp, [6, 8]);
        dash(ctx, x0 + R, 445 + bob, x0 + R, py, 'rgba(245,241,230,0.6)', 2, gp, [6, 8]);
        for (let i = 0; i < 11; i++) { const p = k.at(ta + 1.3 + i * 0.13, 0.35, 'back'); diskPhoto(k, 'trai-dat-that', x0 - R + er + i * 2 * er, py, er * p, { s: 0.43, zoom: [1, 1] }); }
        label(k, 'SAO MỘC', x0 + 760, 300, null, { size: 76, p: k.at(ta + 0.3, 0.6) });
        bigNum(k, '× 11', x0 + 760, 470, null, { size: 170, color: P.gold, p: k.at(ta + 2.2, 0.5) });
        label(k, 'BỀ NGANG TRÁI ĐẤT', x0 + 760, 620, null, { size: 52, p: k.at(ta + 2.6, 0.6) });
        label(k, '11 TRÁI ĐẤT', x0 + 760, py, null, { size: 44, color: '#8EC8FF', p: k.at(ta + 2.9, 0.6) });
      }
      // Sao Thổ có vành
      if (off > 0 && off < 2) {
        const xs = 960 + (1 - off) * W, z = 1 + 0.05 * clamp01((t - tb) / 4);
        lightPhoto(k, 'sao-tho-vanh', xs - 780 * z, 440 - 398 * z + bob, 1560 * z, 797 * z, { zoom: [1, 1] });
        label(k, 'SAO THỔ', xs, 880, null, { size: 80, p: 1 });
        label(k, 'NHỮNG VÀNH ĐAI BĂNG', xs, 975, null, { size: 50, color: P.gold, p: 1 });
      }
      // Sao Hải Vương
      if (off > 1) {
        const xn = 640 + (2 - off) * W;
        diskPhoto(k, 'hai-vuong', xn, 470 + bob, 300, { c: [0.488, 0.5], s: 0.43, zoom: [1.02, 1.07] });
        label(k, 'SAO HẢI VƯƠNG', xn + 760, 300, null, { size: 66, p: 1 });
        label(k, 'HÀNH TINH XA NHẤT', xn + 760, 380, null, { size: 42, color: P.mute, p: 1 });
        bigNum(k, '≈ 4,5 TỶ KM', xn + 760, 530, null, { size: 120, color: P.gold, p: k.at(tc + 1.2, 0.5) });
        label(k, 'CÁCH MẶT TRỜI', xn + 760, 650, null, { size: 52, p: k.at(tc + 1.5, 0.6) });
      }
      const idx = Math.round(off);
      chip(k, PSRC[idx], 60, 1020, { ...SRC, p: clamp01(1 - 2.2 * Math.abs(off - idx)) });
      ctx.restore();
    }
    // Sơ đồ khoảng cách đúng tỉ lệ: tia sáng bò từ Mặt Trời tới Sao Hải Vương
    if (q > 0) {
      ctx.save(); ctx.globalAlpha *= q;
      const SX = 150, SY = 560, AUpx = 52;
      ctx.strokeStyle = 'rgba(245,241,230,0.28)'; ctx.lineWidth = 2;
      for (const [a] of ORB) { const R = a * AUpx, lim = R < 440 ? Math.PI : Math.asin(Math.min(1, 470 / R)); ctx.beginPath(); ctx.arc(SX, SY, R, -lim, lim); ctx.stroke(); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, SX, SY, 120, '255,200,90', 0.8); ctx.restore();
      k.dot(SX, SY, 22, '#FFE7A0', 1);
      for (const [a, r, col, th, name] of ORB) {
        const x = SX + Math.cos(th) * a * AUpx, y = SY - Math.sin(th) * a * AUpx;
        k.dot(x, y, r, col, 1);
        if (name === 'SAO THỔ') { ctx.strokeStyle = '#E3D3A0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, r * 2.1, r * 0.6, -0.2, 0, TAU); ctx.stroke(); }
        if (name) label(k, name, x, name === 'HẢI VƯƠNG' || name === 'THIÊN VƯƠNG' ? y + 50 : y - r - 30, null, { size: 38, color: P.cream, p: 1 });
      }
      label(k, 'MẶT TRỜI', SX + 10, SY + 78, null, { size: 40, color: P.gold, p: 1 });
      // tia sáng
      const pr = clamp01((t - td - 0.15) / 1.8), hx = SX + pr * 30.07 * AUpx;
      if (pr > 0) {
        const g = ctx.createLinearGradient(SX, 0, hx, 0); g.addColorStop(0, 'rgba(255,230,150,0.15)'); g.addColorStop(1, 'rgba(255,240,180,0.95)');
        ctx.strokeStyle = g; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(SX + 24, SY); ctx.lineTo(hx, SY); ctx.stroke();
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, hx, SY, 60, '255,240,190', 0.9); ctx.restore();
      }
      const m = pr * 250;
      countdown(k, `${Math.floor(m / 60)} GIỜ ${String(Math.floor(m % 60)).padStart(2, '0')} PHÚT`, { x: W - 60, y: 70, size: 48, p: k.at(td + 0.1, 0.4) });
      bigNum(k, '> 4 GIỜ', 1560, 245, null, { size: 120, color: P.gold, p: k.at(td + 2.0, 0.4) });
      label(k, 'ÁNH SÁNG TỪ MẶT TRỜI', 1560, 350, null, { size: 44, p: k.at(td + 2.2, 0.5) });
      chip(k, 'MÔ PHỎNG · KHOẢNG CÁCH ĐÚNG TỈ LỆ', 60, 1020, MP);
      ctx.restore();
    }
    chapterTag(k, 'Bước 3 · Con tàu bay xa nhất của loài người');
  },
  sfx: [['whoosh', ['b', -0.15], 0.25], ['whoosh', ['c', -0.15], 0.25], ['sparkle', ['d', 0.2], 0.15]],
};

// ================= s11: con tàu cỡ ô tô nhỏ → phóng năm 1977 → 17 km/giây → VOYAGER 1 =================
export const s11 = {
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    sky(k, { n: 170, drift: 5 });
    // A: mô hình tàu trôi chậm + clip tàu thật trong phòng lắp ráp
    const qa = 1 - k.at(tb - 0.1, 0.5);
    if (qa > 0) {
      ctx.save(); ctx.globalAlpha *= qa;
      lightPhoto(k, 'voyager', 40 + 14 * t, 150 + 4 * Math.sin(t * 0.7), 1060, 768, { zoom: [1, 1.04], p: k.at(0, 0.6) });
      k.clip('voyager-phong-sach', 1220, 150, 600, 450, { radius: 18, border: [P.cream, 4], p: k.at(0.5, 0.6) });
      chip(k, 'NASA / JPL', 1240, 185, { ...SRC, p: k.at(0.5, 0.6) });
      bigNum(k, 'CỠ MỘT CHIẾC Ô TÔ NHỎ', 960, 960, null, { size: 84, color: P.gold, p: k.at(0.9, 0.5), maxWidth: 1800 });
      ctx.restore();
    }
    // B: phóng tàu (clip NASA 1977)
    const qb = k.at(tb - 0.1, 0.5) * (1 - k.at(tc, 0.6));
    if (qb > 0) {
      ctx.save(); ctx.globalAlpha *= qb;
      k.clip('phong-voyager', 140, 190, 920, 690, { at: tb - 2.4, radius: 18, border: [P.cream, 4] });
      chip(k, 'NASA · 1977', 165, 228, SRC);
      bigNum(k, '1977', 1480, 470, null, { size: 190, color: P.gold, p: k.at(tb + 0.2, 0.5) });
      label(k, 'RỜI TRÁI ĐẤT', 1480, 625, null, { size: 62, p: k.at(tb + 0.5, 0.5) });
      ctx.restore();
    }
    // C: đang bay — sao lướt thành vệt + đồng hồ tốc độ
    const qc = k.at(tc, 0.6) * (1 - k.at(td, 0.6));
    if (qc > 0) {
      ctx.save(); const base = ctx.globalAlpha * qc; ctx.lineCap = 'round'; ctx.strokeStyle = '#CFE0FF';
      for (let i = 0; i < 80; i++) {
        const y = 40 + k.rand(i + 900) * 1000, sp = 500 + 1100 * k.rand(i + 950), len = 40 + 200 * k.rand(i + 990);
        const x = W + 250 - ((k.rand(i + 1030) * (W + 500) + (t - tc) * sp) % (W + 500));
        ctx.globalAlpha = base * (0.2 + 0.5 * k.rand(i + 1100)); ctx.lineWidth = 1 + 2.2 * k.rand(i + 1070);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
      }
      ctx.globalAlpha = base;
      gauge(k, 1490, 520, 200, 17 * k.at(tc + 0.4, 1.8, 'inOut'), 20, 1);
      bigNum(k, '17 KM / GIÂY', 1490, 850, null, { size: 88, color: P.gold, p: k.at(tc + 1.2, 0.5) });
      ctx.restore();
    }
    // C → D: một con tàu duy nhất trôi từ giữa khung lên trên, nhỏ dần (lùi xa)
    const qv = k.at(tc, 0.6), mv = k.at(td - 0.1, 1.2, 'inOut'), u = Math.max(0, t - td);
    if (qv > 0) voyager(k, lerp(620 + 10 * Math.sin(t * 0.6), 900 + 40 * u, mv), lerp(470 + 8 * Math.sin(t * 0.9), 330 - 8 * u, mv), lerp(860, 760 - 30 * u, mv), qv);
    // D: tên tàu
    const qd = k.at(td, 0.6);
    if (qd > 0) {
      ctx.save(); ctx.globalAlpha *= qd;
      bigNum(k, 'VOYAGER 1', 960, 770, null, { size: 160, p: k.at(td + 0.2, 0.6) });
      label(k, 'VẬT THỂ BAY XA NHẤT CỦA LOÀI NGƯỜI', 960, 905, null, { size: 60, color: P.gold, p: k.at(td + 0.9, 0.6), maxWidth: 1700 });
      ctx.restore();
    }
  },
  sfx: [['boom', ['b', 0.35], 0.08], ['whoosh', ['c', 0], 0.3], ['sparkle', ['d', 0.2], 0.15]],
};

// ================= s12: 18/11/2026 — cách Trái Đất 1 ngày ánh sáng; lệnh đi 1 ngày, trả lời thêm 1 ngày =================
export const s12 = {
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    sky(k, { n: 180, drift: 3 });
    const EX = 300, EY = 600, ER = 170, VX = 1650, VY = 600;
    diskPhoto(k, 'trai-dat-that', EX, EY + 5 * Math.sin(t * 0.4), ER, { s: 0.43, zoom: [1.02, 1.1], p: k.at(0, 0.6) });
    label(k, 'TRÁI ĐẤT', EX, EY + ER + 52, null, { size: 46, color: '#8EC8FF', p: k.at(0.2, 0.6) });
    // Voyager nhỏ xíu ở xa, vòng đánh dấu
    const pv = k.at(0.6, 0.6);
    ctx.save(); ctx.globalAlpha *= pv; ctx.globalCompositeOperation = 'lighter'; glow(ctx, VX, VY, 90, '255,211,78', 0.25); ctx.restore();
    voyager(k, VX + 6 * Math.sin(t * 0.5), VY + 4 * Math.sin(t * 0.8), 190, pv);
    ring(ctx, VX, VY, 92, 'rgba(255,211,78,0.7)', pv, 3, [10, 8]);
    label(k, 'VOYAGER 1', VX, VY + 140, null, { size: 46, color: P.gold, p: pv });
    // đường nối (khoảng cách)
    const pl = k.at(tb - 0.2, 1.2, 'inOut');
    dash(ctx, EX + ER + 20, EY, lerp(EX + ER + 20, VX - 100, pl), EY, 'rgba(245,241,230,0.55)', 3, pl > 0 ? 1 : 0);
    // ngày + nguồn
    countdown(k, '18/11/2026', { x: 960, y: 118, size: 70, align: 'center', p: k.at(0.3, 0.5) });
    chip(k, 'NASA / JPL', 60, 70, { ...SRC, p: k.at(0.6, 0.5) });
    bigNum(k, '1 NGÀY ÁNH SÁNG', 960, 300, null, { size: 110, color: P.gold, p: k.at(tb + 0.1, 0.5) });
    label(k, '≈ 26 TỶ KM', 960, 420, null, { size: 80, p: k.at(tb + 0.8, 0.6) });
    // c: lệnh đi Trái Đất → Voyager; d: trả lời về
    const x0 = EX + ER + 30, x1 = VX - 110;
    const pc = clamp01((t - tc - 0.2) / 3.3), pd = clamp01((t - td - 0.2) / 3.0);
    if (t > tc && pc < 1) { dash(ctx, x0, EY, lerp(x0, x1, pc), EY, CYAN, 4, 0.8, [4, 10]); pulse(k, lerp(x0, x1, pc), EY, 1, CYAN, k.at(tc, 0.3)); }
    if (pc >= 1 && t < td) ring(ctx, VX, VY, 92 + 50 * clamp01((t - tc - 3.5) / 0.6), CYAN, 1 - clamp01((t - tc - 3.5) / 0.6), 4);
    if (t > td && pd < 1) { dash(ctx, x1, EY, lerp(x1, x0, pd), EY, P.gold, 4, 0.8, [4, 10]); pulse(k, lerp(x1, x0, pd), EY, -1, P.gold, k.at(td, 0.3)); }
    const turns = t < td ? pc : 1 + pd, qk = k.at(tc, 0.5);
    clock(k, 960, 850, 105, turns, 'rgba(127,216,255,0.35)', 'rgba(255,211,78,0.4)', qk);
    k.text(`${Math.round((turns > 1 ? turns - 1 : turns) * 24)} GIỜ`, 960, 850 + 140, { size: 34, font: 'title', color: P.cream, p: qk, fx: 'fade', outline: P.ink, outlineWidth: 6 });
    label(k, 'LỆNH ĐI: 1 NGÀY', 1110, 850, null, { size: 54, color: CYAN, align: 'left', p: k.at(tc + 0.3, 0.5) * (1 - k.at(td, 0.4)) });
    label(k, 'THÊM 1 NGÀY NỮA', 1110, 850, null, { size: 60, color: P.gold, align: 'left', p: k.at(td + 0.3, 0.5) });
    label(k, 'TRẢ LỜI', 810, 850, null, { size: 46, color: P.gold, align: 'right', p: k.at(td + 0.3, 0.5) });
  },
  sfx: [['chime', ['a', 0.3], 0.2], ['sparkle', ['c', 0.2], 0.12], ['sparkle', ['d', 0.2], 0.12]],
};

// ================= s13: bong bóng gió Mặt Trời → đám mây Oort (minh hoạ) → sao chổi → 300 / 30.000 năm =================
const C13 = [700, 540], OORT = 430, RB = 240, F13 = 0.11;
const COMETS = [[-0.75, 0.86, 2.6], [2.35, 0.92, 3.6], [3.6, 0.8, 2.2], [1.1, 0.88, 4.0]];
function oortScene(k, f, a = 1, o = {}) {
  const { ctx } = k, [cx, cy] = C13, rb = RB * f, R = OORT * f / F13;
  // bong bóng gió Mặt Trời
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rb); g.addColorStop(0, 'rgba(110,160,255,0.06)'); g.addColorStop(0.85, 'rgba(110,160,255,0.16)'); g.addColorStop(1, 'rgba(110,160,255,0.02)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rb, 0, TAU); ctx.fill();
  glow(ctx, cx, cy, Math.max(30, rb * 0.25), '255,210,120', 0.9);
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= a * 0.75; ctx.strokeStyle = '#8FB8FF'; ctx.lineWidth = Math.max(1.5, 3 * Math.min(1, f * 2)); ctx.beginPath(); ctx.arc(cx, cy, rb, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(245,241,230,0.3)'; ctx.lineWidth = 1.5; for (const q of [0.06, 0.11, 0.19, 0.25]) { if (rb * q > 2) { ctx.beginPath(); ctx.arc(cx, cy, rb * q, 0, TAU); ctx.stroke(); } }
  ctx.restore();
  k.dot(cx, cy, Math.max(3, rb * 0.03), '#FFF2C0', a);
  // Voyager: ngay ngoài bong bóng (≈ 1,45 lần bán kính)
  const va = -0.5, vx = cx + Math.cos(va) * rb * 1.45, vy = cy + Math.sin(va) * rb * 1.45;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = P.gold; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(vx - 9, vy + 5); ctx.lineTo(vx + 9, vy - 5); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; glow(ctx, vx, vy, 26, '255,211,78', 0.6); ctx.restore();
  // đám mây Oort + sao chổi
  oort(k, cx, cy, R, a * (o.oort ?? 1));
  const cp = (o.comets ?? 0) * a;
  if (cp > 0) COMETS.forEach(([psi, ra, e0], i) => cometOrbit(k, cx, cy, ra * R, psi, e0 + (k.gt ?? 0) * (0.09 + 0.02 * i), cp, o.hi ?? 0));
  return { vx, vy, rb, R };
}
export const s13 = {
  draw(k) {
    const t = k.t, ta = k.cue('a'), tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    sky(k, { n: 150, drift: 3 });
    const z = keys(t, [[0, 0], [tb - 0.4, 0.04], [tb + 2.8, 1]]), f = Math.exp(lerp(0, Math.log(F13), z));
    const { vx, vy, rb } = oortScene(k, f, 1, { comets: k.at(tb + 2.6, 1), hi: k.at(tc, 0.6) * (1 - k.at(td, 0.6)) });
    const [cx, cy] = C13;
    // nhãn trên hình
    const near = 1 - k.at(tb - 0.2, 0.8);
    label(k, 'GIÓ MẶT TRỜI', cx, cy + rb + 48, null, { size: 44, color: '#A9C8FF', p: k.at(ta + 0.8, 0.6) * near });
    label(k, 'VOYAGER 1', vx, vy - 52, null, { size: 48, color: P.gold, p: k.at(ta + 0.4, 0.6) * (1 - clamp01((z - 0.02) / 0.08)) });
    label(k, 'VOYAGER 1', vx + 80, vy - 40, null, { size: 36, color: P.gold, p: clamp01((z - 0.7) / 0.2) });
    label(k, 'ĐÁM MÂY OORT', cx, cy - OORT - 28, null, { size: 52, color: P.gold, p: k.at(tb + 2.4, 0.6) });
    // cột phải
    const RX = 1530;
    label(k, 'VẪN CHƯA RA KHỎI\nVÙNG ẢNH HƯỞNG\nCỦA MẶT TRỜI', RX, 560, null, { size: 60, p: k.at(ta + 1.2, 0.6) * (1 - k.at(tb, 0.5)) });
    label(k, 'VÔ SỐ KHỐI BĂNG\nBAO QUANH\nHỆ MẶT TRỜI', RX, 560, null, { size: 60, p: k.at(tb + 3.0, 0.6) * (1 - k.at(tc, 0.5)) });
    const qc = k.at(tc + 0.2, 0.6) * (1 - k.at(td, 0.5));
    bigNum(k, 'CHƯA AI\nCHỤP ĐƯỢC', RX, 420, null, { size: 76, color: P.gold, p: qc });
    label(k, 'SUY RA TỪ\nQUỸ ĐẠO SAO CHỔI', RX, 660, null, { size: 58, p: k.at(tc + 0.9, 0.6) * (1 - k.at(td, 0.5)) });
    // d: hai mũi tên từ Voyager ra mép trong / bay qua hết
    const { ctx } = k, R = OORT, pin = k.at(td + 0.2, 0.9), pout = k.at(td + 2.6, 1.1);
    const xi = cx + R * 0.72, xo = cx + R * 1.0;
    arrow(ctx, cx + 30, cy - 14, lerp(cx + 30, xi, pin), cy - 14, P.gold, 6, pin > 0 ? 1 : 0);
    arrow(ctx, cx + 30, cy + 18, lerp(cx + 30, xo + 6, pout), cy + 18, P.orange, 6, pout > 0 ? 1 : 0);
    dash(ctx, xi, cy - 14, RX - 260, 400, 'rgba(255,211,78,0.7)', 2, k.at(td + 0.9, 0.5), [6, 8]);
    dash(ctx, xo + 6, cy + 18, RX - 260, 720, 'rgba(255,122,26,0.7)', 2, k.at(td + 3.4, 0.5), [6, 8]);
    bigNum(k, '≈ 300 NĂM', RX, 360, null, { size: 84, color: P.gold, p: k.at(td + 0.8, 0.5) });
    label(k, '→ MÉP TRONG', RX, 455, null, { size: 52, p: k.at(td + 1.0, 0.5) });
    bigNum(k, '≈ 30.000 NĂM', RX, 680, null, { size: 84, color: P.orange, p: k.at(td + 3.2, 0.5) });
    label(k, '→ BAY QUA HẾT', RX, 775, null, { size: 52, p: k.at(td + 3.4, 0.5) });
    chip(k, 'MINH HOẠ · KHÔNG THEO TỈ LỆ', 60, 70, MP);
  },
  sfx: [['whoosh', ['b', -0.3], 0.3], ['sparkle', ['c', 0.2], 0.12]],
};

// ================= s14: rời đám mây Oort → khoảng trống → Proxima 4,2 năm ánh sáng → Voyager cần > 70.000 năm =================
export const s14 = {
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c');
    sky(k, { n: 140, drift: 3 });
    const pz = k.at(0.2, 2.6, 'inOut');
    const cx = lerp(C13[0], 230, pz), cy = lerp(C13[1], 560, pz), R = lerp(OORT, 105, pz);
    oort(k, cx, cy, R, 1, 1200);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, cx, cy, 30, '255,210,120', 0.9); ctx.restore();
    k.dot(cx, cy, 3, '#FFF2C0', 1);
    label(k, 'HỆ MẶT TRỜI', cx, cy + R + 44, null, { size: 40, color: P.mute, p: k.at(2.4, 0.6) });
    label(k, 'KHOẢNG TRỐNG THẬT SỰ', 900, 560, null, { size: 70, p: k.at(1.3, 0.8) * (1 - k.at(tb, 0.5)) });
    // b: Proxima Centauri
    const PX = 1600, PY = 560, pb = k.at(tb, 0.6);
    const pl = k.at(tb + 0.3, 1.0, 'inOut');
    dash(ctx, cx + R + 20, PY, lerp(cx + R + 20, PX - 190, pl), PY, 'rgba(245,241,230,0.5)', 3, pl > 0 ? 1 : 0);
    k.photo('proxima', PX - 170, PY - 170, 340, 340, { zoom: [1.0, 1.12], radius: 22, border: [P.cream, 3], p: pb });
    label(k, 'PROXIMA CENTAURI', PX, PY - 214, null, { size: 42, color: '#FF9F80', p: k.at(tb + 0.3, 0.6) });
    label(k, 'SAO GẦN NHẤT', PX, PY + 218, null, { size: 44, p: k.at(tb + 0.5, 0.6) });
    bigNum(k, '4,2 NĂM ÁNH SÁNG', 860, 300, null, { size: 96, color: P.gold, p: k.at(tb + 0.6, 0.5) });
    label(k, '≈ 40.000 TỶ KM', 860, 415, null, { size: 70, p: k.at(tb + 1.6, 0.6) });
    // c: Voyager bay thẳng tới đó — bộ đếm năm
    const pv = clamp01((t - tc - 0.3) / Math.max(1, k.d - tc - 1.2)), e = sm(pv);
    const vx0 = cx + R + 40, vx1 = PX - 270, vx = lerp(vx0, vx1, e), qv = k.at(tc, 0.5);
    if (qv > 0) {
      dash(ctx, vx0, PY, vx, PY, P.gold, 4, qv, [4, 9]);
      voyager(k, vx, PY - 4, 150, qv);
      label(k, 'VOYAGER 1', vx + 40, PY - 70, null, { size: 36, color: P.gold, align: 'right', p: qv });
    }
    countdown(k, pv >= 1 ? '> 70.000 NĂM' : `${fmt(e * 70000)} NĂM`, { x: 900, y: 850, size: 76, align: 'center', p: qv });
    label(k, 'VỚI TỐC ĐỘ 17 KM / GIÂY', 900, 960, null, { size: 40, color: P.mute, p: k.at(tc + 0.4, 0.6) });
    chapterTag(k, 'Bước 4 · Khoảng trống giữa các vì sao');
    chip(k, 'MINH HOẠ · KHÔNG THEO TỈ LỆ', 60, 1020, MP);
  },
  sfx: [['whoosh', ['a', 0.1], 0.25], ['sparkle', ['b', 0.3], 0.12], ['tick', ['c', 0.3], 0.15]],
};

// ================= s15: mô hình hạt cát — Mặt Trời = hạt cát 0,5 mm, Trái Đất cách 5 cm, sao gần nhất cách 14 km =================
const LN = Math.log;
export const s15 = {
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d'), te = k.cue('e');
    sky(k, { n: 160, drift: 3 });
    // world: đơn vị mm; hạt cát (Mặt Trời) tại 0, Trái Đất 54 mm, sao gần nhất 14,4 triệu mm
    const ppm = Math.exp(keys(t, [[tb, LN(440)], [tc + 0.2, LN(440)], [tc + 1.8, LN(26)], [td + 0.3, LN(26)], [td + 2.8, LN(1400 / 14.4e6)]]));
    const gx = keys(t, [[tb, 960], [tc + 0.2, 960], [tc + 1.8, 170], [td + 0.3, 170], [td + 2.8, 220]]), GY = 560;
    // d/e: con đường 14 km (mặt đất + đường)
    const pR = k.at(td + 2.2, 0.8);
    if (pR > 0) {
      ctx.save(); ctx.globalAlpha *= pR;
      const gg = ctx.createLinearGradient(0, 630, 0, H); gg.addColorStop(0, '#111A2C'); gg.addColorStop(1, '#05080F');
      ctx.fillStyle = gg; ctx.fillRect(0, 630, W, H - 630);
      ctx.fillStyle = '#2A3142'; ctx.fillRect(0, 582, W, 48);
      ctx.strokeStyle = '#C9C2A8'; ctx.lineWidth = 4; ctx.setLineDash([34, 30]); ctx.lineDashOffset = 0;
      ctx.beginPath(); ctx.moveTo(0, 606); ctx.lineTo(W, 606); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(245,241,230,0.5)'; ctx.lineWidth = 3;
      for (let i = 0; i <= 14; i++) { const x = gx + i * 1e6 * ppm; ctx.beginPath(); ctx.moveTo(x, 630); ctx.lineTo(x, i % 7 === 0 ? 660 : 648); ctx.stroke(); }
      ctx.restore();
    }
    // a: ảnh macro hạt cát → khoanh một hạt → hạt cát vẽ sáng như Mặt Trời
    const qa = 1 - k.at(tb + 0.1, 0.7);
    if (qa > 0) {
      ctx.save(); ctx.globalAlpha *= qa;
      k.photo('cat-gobi', 0, 0, W, H, { zoom: [1.0, 2.3], pan: [[0.5, 0.5], [0.5, 0.5]], kp: clamp01(t / (tb + 0.8)), dim: 0.6 * k.at(tb - 0.5, 0.8), credit: false });
      creditLine(k, 'cat-gobi', W - 40, H - 36, 1, 'right', 22);
      ring(ctx, 960, 540, 120, P.gold, k.at(tb - 0.9, 0.7), 5);
      label(k, 'MỘT HẠT CÁT', 960, 380, null, { size: 60, color: P.gold, p: k.at(1.0, 0.6) });
      ctx.restore();
    }
    const qg = k.at(tb + 0.15, 0.7);
    grain(k, gx, GY, 0.25 * ppm, qg);
    bigNum(k, 'MẶT TRỜI = HẠT CÁT 0,5 MM', 960, 880, null, { size: 80, color: P.gold, p: k.at(tb + 0.6, 0.5) * (1 - k.at(tc + 0.1, 0.5)), maxWidth: 1760 });
    label(k, 'MẶT TRỜI', gx, GY - 92, null, { size: 52, color: P.gold, p: k.at(tc + 1.4, 0.5) });
    // c: Trái Đất — hạt bụi không nhìn thấy, cách 5 cm
    const EX = gx + 54 * ppm, pe = k.at(tc + 1.6, 0.6) * (1 - k.at(td + 0.2, 0.5));
    if (pe > 0) {
      k.dot(EX, GY, 1, '#9FD0FF', pe * 0.8);
      ctx.save(); ctx.globalAlpha *= pe; ctx.strokeStyle = '#8EC8FF'; ctx.lineWidth = 3; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.arc(EX, GY, 34, 0, TAU); ctx.stroke(); ctx.restore();
      label(k, 'TRÁI ĐẤT', EX, GY - 92, null, { size: 52, color: '#8EC8FF', p: pe });
      label(k, '(KHÔNG NHÌN THẤY)', EX, GY + 82, null, { size: 38, color: P.mute, p: pe });
      scaleBar(k, gx, EX, 770, '≈ 5 CM', { p: pe * k.at(tc + 1.9, 0.8), size: 64, above: 52 });
    }
    // d: lùi rất xa — sao gần nhất là hạt bụi đỏ cách 14 km
    const X2 = gx + 14.4e6 * ppm, pd = k.at(td + 2.4, 0.6);
    if (X2 < W + 300) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, X2, GY, 30, '255,90,60', 0.9); ctx.restore();
      k.dot(X2, GY, 3, '#FF8A70', 1);
    }
    label(k, 'SAO GẦN NHẤT', X2, GY - 92, null, { size: 52, color: '#FF8A70', p: pd });
    label(k, 'HẠT BỤI ĐỎ', X2, GY + 150, null, { size: 40, color: '#FF8A70', p: pd * (1 - k.at(te + 1.2, 0.5)) });
    scaleBar(k, gx, X2, 330, '≈ 14 KM', { p: k.at(td + 2.7, 0.9), size: 68, above: 56 });
    // trong lúc lùi xa: bề ngang khung hình (cho thấy đang thu nhỏ hàng triệu lần)
    const fw = W / ppm, qz = k.at(td + 0.3, 0.4) * (1 - k.at(td + 2.9, 0.4));
    const fwTxt = fw < 1000 ? `${Math.round(fw / 10)} CM` : fw < 1e6 ? `${Math.round(fw / 1000)} M` : fw < 1e7 ? `${(fw / 1e6).toFixed(1).replace('.', ',')} KM` : `${Math.round(fw / 1e6)} KM`;
    label(k, `KHUNG HÌNH RỘNG ≈ ${fwTxt}`, 960, 900, null, { size: 56, p: qz });
    // e: xe máy chạy nửa tiếng; ở giữa gần như không có gì
    const pm = clamp01((t - te - 0.2) / Math.max(1, k.d - te - 0.6)), qm = k.at(te, 0.4);
    if (qm > 0) motorbike(k, lerp(gx + 30, X2 - 200, pm), 618, 190, { alpha: qm });
    countdown(k, pm >= 1 ? '≈ 30 PHÚT' : `${Math.round(pm * 30)} PHÚT`, { x: W - 60, y: 70, size: 54, p: qm });
    bigNum(k, 'GẦN NHƯ KHÔNG CÓ GÌ', 960, 860, null, { size: 96, p: k.at(te + 1.6, 0.6), maxWidth: 1760 });
    chip(k, 'MÔ PHỎNG · ĐÚNG TỈ LỆ', 60, 70, { ...MP, p: k.at(tb + 0.3, 0.5) });
  },
  sfx: [['sparkle', ['b', 0.2], 0.15], ['whoosh', ['c', 0.2], 0.2], ['whoosh', ['d', 0.3], 0.3]],
};

// ================= s16: Mặt Trời → Betelgeuse (≈ 760 ×, 3,5 AU) → sao lớn nhất (≈ 2.000 ×, ≈ 10 AU, gần quỹ đạo Sao Thổ) =================
const GIANT = starSystemScene({ planets: [...SOLAR, { name: 'jupiter', a: 5.2, r: 2.2, color: '#D9B38C', a0: -1.55 }, { name: 'saturn', a: 9.54, r: 1.9, color: '#E8D8A8', a0: 2.79 }], T, seed: 13 });
const GNAMES = [['earth', 'TRÁI ĐẤT', 1.0, '#8EC8FF'], ['mars', 'SAO HỎA', 1.52, '#F0A080'], ['jupiter', 'SAO MỘC', 5.2, P.cream], ['saturn', 'SAO THỔ', 9.54, P.gold]];
// Vòng quỹ đạo nét đứt (bán kính R đơn vị cảnh); o.occ = [sx, sy, sr] đĩa sao trên màn hình → phần vòng nằm sau sao bị che.
function ring3d(k, st, R, o = {}) {
  const { ctx } = k, n = 220, cp = st.camera.position, cd = Math.hypot(cp.x, cp.y, cp.z), occ = o.occ;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.color ?? P.cream; ctx.lineWidth = o.lw ?? 3; ctx.setLineDash(o.dash ?? [14, 12]);
  ctx.beginPath(); let pen = false;
  for (let i = 0; i <= n; i++) {
    const t = i / n * TAU, P3 = [Math.cos(t) * R, 0, -Math.sin(t) * R], [x, y] = toScreen(st, P3, 0, 0, W, H);
    if (occ && Math.hypot(P3[0] - cp.x, P3[1] - cp.y, P3[2] - cp.z) > cd && Math.hypot(x - occ[0], y - occ[1]) < occ[2]) { pen = false; continue; }
    pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true;
  }
  ctx.stroke(); ctx.restore();
}
// Tâm + bán kính đĩa sao (R đơn vị cảnh, tâm gốc toạ độ) trên màn hình.
function starRadius(st, R) {
  const e = st.camera.matrixWorld.elements;
  const [sx, sy] = toScreen(st, [0, 0, 0], 0, 0, W, H), [rx, ry] = toScreen(st, [e[0] * R, e[1] * R, e[2] * R], 0, 0, W, H);
  return [sx, sy, Math.hypot(rx - sx, ry - sy) * 1.02];
}
export const s16 = {
  draw(k) {
    const t = k.t, ta = k.cue('a'), tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    const sunR = keys(t, [[0, 0.05], [ta + 0.6, 0.05], [ta + 4.2, 3.5], [tb + 0.2, 3.55], [tb + 3.6, 9.3], [k.d, 9.4]]);
    const hot = keys(t, [[ta + 0.6, 1], [ta + 2.8, 0]]);
    const d = keys(t, [[0, 46], [ta + 0.6, 48], [ta + 4.2, 150], [tb + 0.2, 165], [tb + 3.6, 335], [k.d, 350]]);
    const vis = clamp01((d - 100) / 40);
    const st = three(k, 'giant', GIANT, starSystemUpdate({ sunR, hot, glow: 0.7, orbits: 0.9, speed: 0.25, camDist: d, camTilt: 0.5, camOrbit: 0.012, show: { jupiter: vis, saturn: vis } }), 0, 0, W, H, { exposure: 1.0 });
    // nhãn hành tinh (tắt khi bị nuốt)
    GNAMES.forEach(([n, s, a, col], i) => {
      const [x, y] = toScreen(st, st.planets[n], 0, 0, W, H);
      const inner = i < 2 ? clamp01((130 - d) / 30) : vis;
      label(k, s, Math.min(Math.max(x, 160), W - 160), y - 44, null, { size: 40, color: col, p: k.at(ta + 0.2 + i * 0.2, 0.5) * clamp01((a - sunR) / 0.2) * inner });
    });
    const [sx, sy] = toScreen(st, [0, 0, 0], 0, 0, W, H);
    label(k, 'MẶT TRỜI', sx, sy + 70, null, { size: 44, color: P.gold, p: k.at(0.1, 0.5) * (1 - k.at(ta + 0.9, 0.4)) });
    // quỹ đạo Sao Thổ
    const qs = k.at(tc - 0.2, 0.7);
    if (qs > 0) {
      ring3d(k, st, 95.4, { a: 0.9 * qs, color: P.gold, lw: 4, occ: starRadius(st, sunR * 10) });
      const cp = st.camera.position, az = Math.atan2(cp.x, cp.z), [lx, ly] = toScreen(st, [Math.sin(az) * 95.4, 0, Math.cos(az) * 95.4], 0, 0, W, H);
      label(k, 'QUỸ ĐẠO SAO THỔ', Math.min(Math.max(lx, 300), W - 300), Math.min(Math.max(ly - 58, 200), 860), null, { size: 50, color: P.gold, p: qs });
    }
    bigNum(k, 'BETELGEUSE ≈ 760 LẦN MẶT TRỜI', 960, 990, null, { size: 80, maxWidth: 1800, color: P.gold, p: k.at(ta + 3.0, 0.5) * (1 - k.at(tb, 0.4)) });
    bigNum(k, 'SAO LỚN NHẤT ĐÃ ĐO ≈ 2.000 LẦN', 960, 990, null, { size: 80, color: P.cream, p: k.at(tb + 0.5, 0.5), maxWidth: 1800 });
    chip(k, 'MÔ PHỎNG · KHÔNG THEO TỈ LỆ', 60, 70, MP);
    chip(k, 'CÒN TRANH CÃI', W - 60, 70, { ...RED, align: 'right', p: k.at(td + 0.2, 0.5) });
  },
  sfx: [['boom', ['a', 1.2], 0.08], ['boom', ['b', 0.5], 0.1]],
};

// ================= s17: Dải Ngân Hà (tranh minh hoạ) quay chậm → 100.000 năm ánh sáng, 100–400 tỷ sao → sông Ngân thật =================
export const s17 = {
  draw(k) {
    const { ctx } = k, t = k.t, ta = k.cue('a'), tb = k.cue('b'), tc = k.cue('c');
    const qc = k.at(tc - 0.3, 0.9);
    if (qc < 1) {
      sky(k, { n: 160, drift: 3 });
      const s = Math.exp(keys(t, [[0, LN(1.1)], [ta + 4.2, LN(0.36)]])), rot = -0.2 + 0.011 * t, CX = 800, CY = 540;
      galaxy(k, GC, [CX, CY], s, rot, k.at(0, 0.8));
      bigNum(k, 'DẢI NGÂN HÀ', 1570, 220, null, { size: 84, color: P.gold, p: k.at(ta + 2.4, 0.5), maxWidth: 620 });
      const pr = k.at(tb + 0.2, 1.0);
      scaleBar(k, CX - 50 * LY * s, CX + 50 * LY * s, 1010, '', { p: pr, width: 5 });
      bigNum(k, '≈ 100.000', 1570, 420, null, { size: 104, color: P.gold, p: k.at(tb + 0.6, 0.5) });
      label(k, 'NĂM ÁNH SÁNG', 1570, 520, null, { size: 56, p: k.at(tb + 0.9, 0.5) });
      label(k, '100–400 TỶ', 1570, 690, null, { size: 76, color: P.cream, p: k.at(tb + 2.6, 0.5) });
      label(k, 'NGÔI SAO', 1570, 780, null, { size: 56, p: k.at(tb + 2.9, 0.5) });
      chip(k, 'MINH HOẠ', 60, 1020, MP);
      chapterTag(k, 'Bước 5 · Dải Ngân Hà, ngôi nhà của ta');
    }
    if (qc > 0) {
      ctx.save(); ctx.globalAlpha *= qc;
      k.clip('ngan-ha', 0, 0, W, H, { at: tc - 10, zoom: [1, 1.04], credit: false });
      creditLine(k, 'ngan-ha', W - 40, H - 36, 1, 'right', 22);
      ctx.restore();
      bigNum(k, 'SÔNG NGÂN', 470, 890, null, { size: 120, color: P.gold, p: k.at(tc + 0.8, 0.5) });
      label(k, 'CÁI ĐĨA ẤY, NHÌN TỪ BÊN TRONG', 470, 1000, null, { size: 44, p: k.at(tc + 2.5, 0.6), maxWidth: 820 });
    }
  },
  sfx: [['whoosh', ['a', 0], 0.3], ['sparkle', ['b', 0.3], 0.12], ['whoosh', ['c', -0.2], 0.2]],
};

// ================= s18: Mặt Trời cách tâm 26.000 năm ánh sáng · 1 vòng 230 triệu năm · khủng long đầu tiên · chạy đúng 1 vòng =================
const CX18 = 700, CY18 = 540, S18 = 0.4;
export const s18 = {
  draw(k) {
    const { ctx } = k, t = k.t, ta = k.cue('a'), tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    sky(k, { n: 160, drift: 3 });
    const rot = 0.01 + 0.003 * t, map = galaxy(k, GC, [CX18, CY18], S18, rot, 1);
    const [gx, gy] = map(...GC), [sx, sy] = map(...SUNN), R = Math.hypot(sx - gx, sy - gy), a0 = Math.atan2(sy - gy, sx - gx);
    // a: bạn ở đây + khoảng cách tới tâm
    const pa = k.at(ta + 0.2, 0.6);
    dash(ctx, sx, sy, lerp(sx, gx, k.at(ta + 1.0, 0.9)), lerp(sy, gy, k.at(ta + 1.0, 0.9)), P.gold, 3, pa, [8, 8]);
    k.dot(gx, gy, 6, '#FFF6D8', k.at(ta + 1.6, 0.5));
    label(k, 'TÂM', gx + 40, gy - 30, null, { size: 36, color: P.cream, align: 'left', p: k.at(ta + 1.7, 0.5) });
    // b: vòng quanh tâm (chiều kim đồng hồ khi nhìn từ "trên")
    const pb = k.at(tb + 0.1, 2.2, 'inOut');
    if (pb > 0) {
      ctx.save(); ctx.strokeStyle = 'rgba(255,211,78,0.85)'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]);
      ctx.beginPath(); ctx.arc(gx, gy, R, a0, a0 + TAU * 0.93 * pb); ctx.stroke(); ctx.restore();
      const ae = a0 + TAU * 0.93 * pb;
      arrow(ctx, gx + Math.cos(ae - 0.05) * R, gy + Math.sin(ae - 0.05) * R, gx + Math.cos(ae) * R, gy + Math.sin(ae) * R, P.gold, 5, pb > 0.05 ? 1 : 0);
    }
    // d: Mặt Trời chạy hết đúng một vòng (vệt sáng phía sau)
    const pd = k.at(td + 0.3, 3.0, 'inOut');
    if (pd > 0) {
      ctx.save(); ctx.strokeStyle = 'rgba(255,240,190,0.9)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(gx, gy, R, a0, a0 + TAU * pd); ctx.stroke(); ctx.restore();
      const ax = gx + Math.cos(a0 + TAU * pd) * R, ay = gy + Math.sin(a0 + TAU * pd) * R;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, ax, ay, 40, '255,220,140', 0.9); ctx.restore();
      k.dot(ax, ay, 7, '#FFF6D8', 1);
    }
    hereDot(k, sx, sy, pa);
    label(k, 'BẠN Ở ĐÂY', sx, sy + 56, null, { size: 44, color: P.gold, p: pa });
    // c: khủng long đầu tiên — ô tròn cạnh điểm xuất phát
    const pc = k.at(tc + 0.2, 0.6), IX = 360, IY = 850, IR = 125;
    if (pc > 0) {
      dash(ctx, sx - 16, sy + 12, IX + IR * 0.8, IY - IR * 0.6, P.cream, 2, pc, [6, 7]);
      ctx.save(); ctx.globalAlpha *= pc; ctx.fillStyle = 'rgba(6,10,18,0.9)'; ctx.beginPath(); ctx.arc(IX, IY, IR, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(IX, IY, IR, 0, TAU); ctx.clip();
      ctx.fillStyle = 'rgba(255,150,80,0.18)'; ctx.fillRect(IX - IR, IY + 34, 2 * IR, IR);
      ctx.restore();
      trex(k, IX - 100, IY + 46, 200, { alpha: pc, color: '#B9A77E' });
      ctx.save(); ctx.globalAlpha *= pc; ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(IX, IY, IR, 0, TAU); ctx.stroke(); ctx.restore();
    }
    // cột phải
    const RX = 1520;
    label(k, 'CÁCH TÂM ≈ 26.000\nNĂM ÁNH SÁNG', RX, 230, null, { size: 54, p: k.at(ta + 1.3, 0.6) });
    bigNum(k, '1 VÒNG', RX, 410, null, { size: 84, color: P.gold, p: k.at(tb + 0.4, 0.5) });
    label(k, '≈ 230 TRIỆU NĂM', RX, 500, null, { size: 60, color: P.gold, p: k.at(tb + 0.7, 0.5) });
    label(k, 'LẦN TRƯỚC Ở ĐÂY:\nKHỦNG LONG ĐẦU TIÊN', RX, 680, null, { size: 54, color: '#E8C99A', p: k.at(tc + 0.6, 0.6) });
    label(k, 'TỪ ĐÓ ĐẾN NAY:\nĐÚNG 1 VÒNG', RX, 880, null, { size: 54, p: k.at(td + 0.4, 0.6) });
    countdown(k, pd >= 1 ? '230 TRIỆU NĂM' : `${Math.round(pd * 230)} TRIỆU NĂM`, { x: W - 60, y: 70, size: 46, p: k.at(td + 0.2, 0.4) });
    chip(k, 'MINH HOẠ', 60, 70, MP);
  },
  sfx: [['whoosh', ['b', 0.1], 0.18], ['whoosh', ['d', 0.3], 0.2]],
};

// ================= s19: phóng vào quanh "bạn ở đây" — Betelgeuse 550 năm ánh sáng · hàng xóm sát vách · bong bóng sao mắt thường =================
export const s19 = {
  draw(k) {
    const { ctx } = k, t = k.t, ta = k.cue('a'), tb = k.cue('b'), tc = k.cue('c');
    sky(k, { n: 160, drift: 3 });
    const zin = k.at(ta - 0.2, 2.6, 'inOut'), zout = k.at(tc - 0.1, 2.2, 'inOut'), z = zin * (1 - zout);
    const s = Math.exp(lerp(LN(S18), LN(2.2), z)), rot = 0.01 + 0.003 * (16.8 + t);
    const F = [lerp(GC[0], SUNN[0], z), lerp(GC[1], SUNN[1], z)], S = [lerp(CX18, 700, z), lerp(CY18, 720, z)];
    const map = galaxy(k, F, S, s, rot, 1), [sx, sy] = map(...SUNN);
    ctx.fillStyle = `rgba(4,8,20,${0.4 * z})`; ctx.fillRect(0, 0, W, H);   // hạ sáng khi phóng to để vòng/nhãn nổi
    // a: vòng 550 năm ánh sáng + Betelgeuse
    const pa = k.at(ta + 2.0, 0.6) * (1 - k.at(tc - 0.2, 0.5)), r550 = 0.55 * LY * s;
    if (pa > 0) {
      ctx.save(); ctx.globalAlpha *= pa; ctx.globalCompositeOperation = 'lighter'; glow(ctx, sx, sy, r550 * 2.4, '255,211,78', 0.25); ctx.restore();
      ctx.save(); ctx.globalAlpha *= pa; ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(6,10,18,0.8)'; ctx.beginPath(); ctx.arc(sx, sy, r550, 0, TAU); ctx.stroke();
      ctx.lineWidth = 4; ctx.strokeStyle = P.gold; ctx.stroke(); ctx.restore();
      const bx = sx + Math.cos(-0.9) * r550, by = sy + Math.sin(-0.9) * r550;
      const IX = 1180, IY = 330, IR = 118;
      dash(ctx, bx, by, IX - IR * 0.8, IY + IR * 0.55, 'rgba(6,10,18,0.8)', 7, pa, []);
      dash(ctx, bx, by, IX - IR * 0.8, IY + IR * 0.55, '#FF9F70', 3, pa, []);
      k.dot(bx, by, 9, P.ink, pa); k.dot(bx, by, 7, '#FF8A50', pa);
      starInset(k, IX, IY, IR, 62, pa);
      creditLine(k, 'betelgeuse', IX, IY + IR + 24, pa);
      label(k, 'BETELGEUSE', IX + IR + 40, IY - 40, null, { size: 56, color: '#FF9F70', align: 'left', p: pa });
      label(k, '≈ 550 NĂM ÁNH SÁNG', IX + IR + 40, IY + 40, null, { size: 48, align: 'left', p: pa });
      bigNum(k, 'HÀNG XÓM\nSÁT VÁCH', 1420, 800, null, { size: 100, color: P.gold, p: k.at(tb + 0.2, 0.5) * (1 - k.at(tc - 0.2, 0.5)), maxWidth: 1000 });
    }
    hereDot(k, sx, sy, 1, 1 - pa);
    label(k, 'BẠN Ở ĐÂY', sx, sy + 56, null, { size: 44, color: P.gold, p: 1 - k.at(tc + 1.8, 0.4) });
    // c: bong bóng mọi sao thấy bằng mắt thường (vài nghìn năm ánh sáng) so với cả thiên hà
    const pc = k.at(tc + 2.0, 0.7);
    if (pc > 0) {
      const rb = 2.5 * LY * s;
      ctx.save(); ctx.globalAlpha *= pc; ctx.globalCompositeOperation = 'lighter'; glow(ctx, sx, sy, rb * 2.2, '140,220,255', 0.55); ctx.restore();
      ctx.save(); ctx.globalAlpha *= pc; ctx.strokeStyle = CYAN; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sx, sy, rb, 0, TAU); ctx.stroke(); ctx.restore();
      dash(ctx, sx + rb + 6, sy, 1200, 400, CYAN, 3, pc, [6, 7]);
    }
    label(k, 'MỌI NGÔI SAO\nBẠN THẤY\nBẰNG MẮT THƯỜNG', 1520, 380, null, { size: 56, color: CYAN, p: pc });
    label(k, 'CHỈ Ở TRONG\nGÓC NHỎ NÀY', 1520, 640, null, { size: 56, color: P.cream, p: k.at(tc + 2.6, 0.6) });
    chip(k, 'MINH HOẠ', 60, 70, MP);
  },
  sfx: [['whoosh', ['a', 0.1], 0.22], ['sparkle', ['a', 2.1], 0.12], ['whoosh', ['c', 0], 0.2]],
};
