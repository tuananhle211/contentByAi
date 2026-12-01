// Hình phần 3 — s20…s31 (vòng mở Voyager, Bước 6 thiên hà hàng xóm, Bước 7 rìa vũ trụ, Kết). Lời ở video.js (chế độ song song).
import { W, H, SRC, MP, sky, roundPhoto, lerp, clamp01 } from './chung.js';
import { P, chip, bigNum, label, chapterTag, scaleBar, balance, human } from '/channel/hat-bui-xanh.js';

const TAU = Math.PI * 2;
const easeIO = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = (x) => 1 - Math.pow(1 - clamp01(x), 3);
// RNG cố định cho dữ liệu tính sẵn ở mức module (thiên hà, dòng chảy Laniakea).
function rng(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------- hàm phụ ----------
function alpha(k, a, fn) { if (a <= 0.002) return; k.ctx.save(); k.ctx.globalAlpha *= Math.min(1, a); fn(); k.ctx.restore(); }
function glow(k, x, y, r, rgb, a = 1, add = true) {
  if (a <= 0.002 || r <= 0) return; const { ctx } = k; const A = Math.min(1, a);
  ctx.save(); if (add) ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${A})`); g.addColorStop(0.3, `rgba(${rgb},${0.4 * A})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}
function ring(k, x, y, r, o = {}) {
  const p = o.p ?? 1; if (p <= 0 || r <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.lineCap = 'round'; if (o.dash) ctx.setLineDash(o.dash);
  const a0 = -Math.PI / 2, a1 = a0 + TAU * Math.min(1, p);
  if (o.halo !== false) { ctx.strokeStyle = 'rgba(8,12,24,0.6)'; ctx.lineWidth = (o.width ?? 4) + 4; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); }
  ctx.strokeStyle = o.color ?? P.gold; ctx.lineWidth = o.width ?? 4; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke();
  ctx.restore();
}
function leader(k, x1, y1, x2, y2, p, color = 'rgba(245,241,230,0.85)') {
  if (p <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= Math.min(1, p * 1.5); ctx.strokeStyle = color; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, p), lerp(y1, y2, p)); ctx.stroke(); ctx.restore();
}
function cross(k, x, y, s, p) {
  if (p <= 0) return; const { ctx } = k, h = s / 2, p1 = clamp01(p * 2), p2 = clamp01(p * 2 - 1);
  ctx.save(); ctx.lineCap = 'round';
  for (const [c, w] of [['rgba(14,26,43,0.8)', 20], [P.red, 11]]) {
    ctx.strokeStyle = c; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x - h, y - h); ctx.lineTo(x - h + s * p1, y - h + s * p1); ctx.stroke();
    if (p2 > 0) { ctx.beginPath(); ctx.moveTo(x + h, y - h); ctx.lineTo(x + h - s * p2, y - h + s * p2); ctx.stroke(); }
  }
  ctx.restore();
}
// Chip căn giữa tại x.
function chipC(k, s, x, y, o = {}) {
  const size = o.size ?? 28; k.ctx.save(); k.ctx.font = `800 ${size}px "Be Vietnam Pro"`;
  const w = k.ctx.measureText(s).width + size * 1.2; k.ctx.restore();
  chip(k, s, x - w / 2, y, o);
}
// Phóng: điểm (fx, fy) của hình vẽ trong fn được đặt tại (tx, ty), tỉ lệ s.
function zoomTo(k, fx, fy, tx, ty, s, fn) { const { ctx } = k; ctx.save(); ctx.translate(tx, ty); ctx.scale(s, s); ctx.translate(-fx, -fy); fn(); ctx.restore(); }
// Tiến độ 0..1 từ cue tới mốc `end` (giây trong cảnh, mặc định hết cảnh) — dùng cho Ken Burns chỉ chạy khi ảnh đang hiện.
const kpFrom = (k, cue, end) => clamp01((k.t - k.cue(cue)) / Math.max(0.5, (end ?? k.d) - k.cue(cue)));
// Toạ độ màn hình của điểm (ix, iy) px trong ảnh khi vẽ bằng k.photo(name, x, y, w, h, o) — chép đúng phép cắt + Ken Burns của engine.
function photoPt(k, name, [x, y, w, h], o, ix, iy) {
  const img = k.images[name], iw = img.naturalWidth, ih = img.naturalHeight;
  const e = easeIO(clamp01(o.kp ?? k.p)), [z0, z1] = o.zoom ?? [1, 1.06];
  const f0 = o.pan?.[0] ?? o.focus ?? [0.5, 0.5], f1 = o.pan?.[1] ?? f0;
  const z = z0 + (z1 - z0) * e, fx = lerp(f0[0], f1[0], e), fy = lerp(f0[1], f1[1], e);
  const s = Math.max(w / iw, h / ih) * z, sw = w / s, sh = h / s;
  const sx = Math.min(Math.max(fx * iw - sw / 2, 0), iw - sw), sy = Math.min(Math.max(fy * ih - sh / 2, 0), ih - sh);
  return [x + (ix - sx) * s, y + (iy - sy) * s, s];
}
// Dòng ghi công (giống engine) cho ảnh vẽ trong khung tròn/xoay/trượt mà credit mặc định bị cắt mất.
function credit(k, name, a = 1, xr = W - 24, yb = H - 18, size = 22) {
  const cr = k.credits?.[name]; if (a <= 0.002 || !cr || !/BY/i.test(cr.license ?? '')) return;
  const { ctx } = k, txt = `📷 ${[cr.author, cr.license].filter(Boolean).join(' · ')}`.slice(0, 90);
  ctx.save(); ctx.globalAlpha *= a; ctx.font = `500 ${size}px "Be Vietnam Pro"`; const tw = ctx.measureText(txt).width;
  const bx = xr - tw - size, by = yb - size * 1.5;
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(bx, by, tw + size, size * 1.5, size * 0.4); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(txt, bx + size * 0.5, by + size * 0.76);
  ctx.restore();
}
// Dải tối phía dưới để chữ nổi trên ảnh/hình nhiều chi tiết.
function band(k, y0, a = 0.7, y1 = H) {
  if (a <= 0.002) return; const { ctx } = k, g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, 'rgba(4,6,14,0)'); g.addColorStop(0.45, `rgba(4,6,14,${a})`); g.addColorStop(1, `rgba(4,6,14,${a})`);
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); ctx.restore();
}
function bandTop(k, y1, a = 0.7) {
  if (a <= 0.002) return; const { ctx } = k, g = ctx.createLinearGradient(0, 0, 0, y1);
  g.addColorStop(0, `rgba(4,6,14,${a})`); g.addColorStop(0.55, `rgba(4,6,14,${a})`); g.addColorStop(1, 'rgba(4,6,14,0)');
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, W, y1); ctx.restore();
}

// Tranh Ngân Hà NASA/JPL-Caltech (PD, có chữ chú thích tiếng Anh + lưới toạ độ) → làm mờ cho chữ/lưới tan, nền đen hoà vào trời (screen).
// Tâm ảnh ≈ tâm thiên hà; Mặt Trời ở (0.5, 0.688) của ảnh (tâm các vòng 15.000/30.000 năm ánh sáng).
function milkyWay(k, cx, cy, size, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0.002 || size < 2) return;
  const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.globalCompositeOperation = 'screen';
  ctx.filter = `blur(${Math.max(1.5, size * (o.blur ?? 0.0065)).toFixed(1)}px)`;
  ctx.translate(cx, cy); ctx.scale(1, o.tilt ?? 1); ctx.rotate(o.rot ?? 0);
  k.photo('ngan-ha-mh', -size / 2, -size / 2, size, size, { zoom: [o.zoom ?? 1, o.zoom ?? 1], focus: [0.5, 0.5], credit: false, kp: 0 });
  ctx.restore();
}
const MW_SUN = 0.188;   // Mặt Trời cách tâm ảnh 0,188 cạnh ảnh (theo phương dọc xuống)
// Ảnh mô hình Voyager (nền đen) hoà vào trời bằng 'screen'. (x, y) tâm, w rộng; o.sx −1..1 (xoay quanh trục đứng), o.rot.
function voyager(k, x, y, w, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0.002 || w < 2) return; const { ctx } = k, h = w * 928 / 1280;
  const sx = o.sx ?? 1, s = Math.sign(sx || 1) * Math.max(0.035, Math.abs(sx));
  ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.globalCompositeOperation = 'screen';
  ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, 1);
  k.photo('voyager', -w / 2, -h / 2, w, h, { zoom: [1, 1], credit: false, kp: 0 });
  ctx.restore();
}
// Thiên hà xoắn vẽ bằng chấm (dùng cho hình MÔ PHỎNG/MINH HOẠ). Dữ liệu chấm tính sẵn.
function makeGal(n, seed, arms = 2, wind = 4.6) {
  const R = rng(seed), out = [];
  for (let i = 0; i < n; i++) {
    const d = Math.pow(R(), 0.75), arm = i % arms;
    out.push([d, arm * TAU / arms + d * wind + (R() - 0.5) * (0.45 + 0.8 * (1 - d)), 0.3 + 0.6 * R(), R() < 0.25 ? '#BFD4FF' : '#FFF1DC', 0.6 + 1.6 * R()]);
  }
  return out;
}
const G_MW = makeGal(800, 11), G_M31 = makeGal(950, 23, 2, 5.2), G_SM = makeGal(240, 37, 2, 3.6);
function galaxy(k, x, y, r, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0.002 || r < 1) return;
  const { ctx } = k, tilt = o.tilt ?? 0.45, pts = o.pts ?? G_MW, spin = o.spin ?? 0, sz = Math.max(0.55, r / 320) * (o.dot ?? 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.globalCompositeOperation = 'lighter';
  const base = ctx.globalAlpha, warm = o.warm ?? '255,228,190';
  ctx.save(); ctx.scale(1, tilt);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, `rgba(${warm},${0.5 * a})`); g.addColorStop(0.25, `rgba(190,180,235,${0.2 * a})`); g.addColorStop(1, 'rgba(110,130,220,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.restore();
  for (const [d, an, al, col, rr] of pts) {
    const A = an + spin, dd = d * r;
    ctx.globalAlpha = base * a * al; ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(Math.cos(A) * dd, Math.sin(A) * dd * tilt, rr * sz, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = base;
  ctx.save(); ctx.scale(1, Math.max(tilt, 0.6));
  const c = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.2); c.addColorStop(0, `rgba(255,240,210,${0.95 * a})`); c.addColorStop(1, 'rgba(255,220,180,0)');
  ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, TAU); ctx.fill(); ctx.restore();
  ctx.restore();
}
// Vệt sao lao qua (nhảy vọt / phóng to): v 0..1 tốc độ, travel quãng đã đi (tăng dần).
function warp(k, cx, cy, v, travel, o = {}) {
  if (v <= 0.01) return; const { ctx } = k, dir = o.dir ?? 1;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < 170; i++) {
    const th = k.rand(i + 8100) * TAU, sp = 0.5 + k.rand(i + 8300);
    let d = ((k.rand(i + 8500) * 1250 + travel * 900 * sp) % 1250);
    if (dir < 0) d = 1250 - d;
    d += 30;
    const len = (20 + 300 * v * sp) * (d / 1250);
    ctx.strokeStyle = `rgba(210,225,255,${0.7 * v * Math.min(1, d / 320)})`; ctx.lineWidth = 1.2 + 2.4 * sp * v;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(th) * d, cy + Math.sin(th) * d); ctx.lineTo(cx + Math.cos(th) * (d + len), cy + Math.sin(th) * (d + len)); ctx.stroke();
  }
  ctx.restore();
}
// Hạt cát vàng (đa giác méo + bóng sáng) tâm (x, y), bán kính r; o.red = hạt bụi đỏ (sao lùn đỏ).
function grain(k, x, y, r, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0.002 || r <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= Math.min(1, a);
  glow(k, x, y, r * 3.2, o.red ? '255,110,80' : '255,211,78', 0.35 * (o.glow ?? 1));
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const an = i / 10 * TAU + 0.3, rr = r * (0.82 + 0.28 * k.rand((o.seed ?? 7) * 31 + i)); const px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr * 0.86; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.closePath();
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r * 1.1);
  if (o.red) { g.addColorStop(0, '#FFC0A0'); g.addColorStop(0.6, '#E0553A'); g.addColorStop(1, '#7A2416'); }
  else { g.addColorStop(0, '#FFF0B8'); g.addColorStop(0.6, '#E8B04A'); g.addColorStop(1, '#9A6A22'); }
  ctx.fillStyle = g; ctx.fill(); ctx.restore();
}
// ---------- chép NGUYÊN từ hinh-1.js (s01, hook) để cú quay lại hạt cát ở s27 khớp hẳn khung mở đầu — sửa ở hinh-1 thì chép lại ----------
function glow1(ctx, x, y, r, rgb, a, r0 = 0) {
  if (a <= 0 || r <= 0) return;
  const g = ctx.createRadialGradient(x, y, r0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// Sao nền nhiều lớp (warp của s01; Z = 1 là khung đầu).
function warp1(k, cx, cy, Z, a = 1, n = 240, col = false) {
  if (a <= 0) return;
  const L = Math.log(Math.max(1, Z)) / Math.log(4), base = Math.floor(L), fr = L - base, gt = k.gt ?? 0;
  const COL = ['#FFFFFF', '#FFFFFF', '#CFE0FF', '#FFE3A6', '#FFC58A', '#FF9C7A'];
  for (let j = 0; j < 3; j++) {
    const sc = Math.pow(4, fr + j - 1), id = base - j, fade = clamp01((sc - 0.25) / 0.6);
    if (fade <= 0) continue;
    for (let i = 0; i < n; i++) {
      const sd = (((id % 97) + 97) % 97) * 1000 + i;
      const x = cx + (k.rand(sd) - 0.5) * W * 1.2 * sc, y = cy + (k.rand(sd + 500) - 0.5) * H * 1.4 * sc;
      if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
      const big = Math.pow(k.rand(sd + 777), col ? 5 : 3);
      const r = (0.9 + (col ? 4.2 : 2.2) * big) * Math.min(2.2, 0.75 + 0.35 * sc);
      const tw = 0.75 + 0.25 * Math.sin(gt * (0.9 + k.rand(sd + 9)) + i);
      k.dot(x, y, r, col ? COL[i % 6] : (i % 7 ? '#FFFFFF' : '#FFE3A6'), Math.min(1, a * fade * tw * (0.55 + 0.5 * k.rand(sd + 33))));
    }
  }
}
// Hạt cát của s01 (tâm x, y, bán kính r) — vàng ấm, có quầng sáng.
function grain1(k, x, y, r, a = 1, halo = 1) {
  if (a <= 0 || r <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a;
  glow1(ctx, x, y, r * 4.2, '255,200,110', 0.32 * halo);
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const ang = i / 40 * TAU, rr = r * (1 + 0.09 * Math.sin(2 * ang + 0.7) + 0.06 * Math.sin(3 * ang + 2.1) + 0.035 * Math.sin(5 * ang + 0.3));
    const px = x + Math.cos(ang) * rr * 1.08, py = y + Math.sin(ang) * rr * 0.9;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath();
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.2);
  g.addColorStop(0, '#FFF0C2'); g.addColorStop(0.45, '#E9B256'); g.addColorStop(1, '#94591F');
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(70,40,12,0.7)'; ctx.lineWidth = Math.max(1, r * 0.08); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x - r * 0.33, y - r * 0.38, r * 0.26, r * 0.16, -0.5, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
  ctx.restore();
}
// Bàn tay bóng tối kẹp hạt cát của s01: (x, y) = điểm kẹp, s tỉ lệ (1 ≈ tay chiếm nửa dưới khung).
function handShape1(ctx, color, s, dx, dy) {
  ctx.save(); ctx.translate(dx, dy); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const L = (pts, w) => { ctx.lineWidth = w * s; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * s, y * s) : ctx.moveTo(x * s, y * s))); ctx.stroke(); };
  L([[-20, 260], [-190, 980]], 150);
  ctx.beginPath(); ctx.ellipse(-12 * s, 205 * s, 96 * s, 114 * s, 0.2, 0, TAU); ctx.fill();
  [[58, 160, 36], [70, 214, 34], [66, 264, 30]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x * s, y * s, r * s, 0, TAU); ctx.fill(); });
  L([[30, 132], [32, 70], [15, 16]], 40);
  L([[-86, 152], [-50, 72], [-15, 18]], 46);
  ctx.restore();
}
function hand1(k, x, y, s, a = 1) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
  handShape1(ctx, 'rgba(150,178,240,0.55)', s, -3 * s, -3 * s);
  handShape1(ctx, '#04060C', s, 0, 0);
  ctx.restore();
}
// Trời đêm của khung 0 s01: nền + sao + clip Ngân Hà thật làm tối + vùng tối phía trên (a = độ hiện của clip).
const G0 = [800, 610];
function s01Sky(k, a = 1) {
  const { ctx } = k;
  sky(k, { n: 0, top: '#070B1C', bottom: '#111A3A' });
  warp1(k, G0[0], G0[1], 1, 1, 560);
  if (a > 0.002) {
    k.clip('ngan-ha', 0, 0, W, H, { at: -8, dim: 0.38, alpha: a, zoom: [1.02, 1.05], pan: [[0.42, 0.5], [0.45, 0.5]], credit: false });
    const cr = k.clipsMeta?.['ngan-ha'];
    if (cr && /BY/i.test(cr.license ?? '')) {   // ghi công như autoCredit của hinh-1
      const size = 18, txt = `📷 ${[cr.author, cr.license].filter(Boolean).join(' · ')}`.slice(0, 90);
      ctx.save(); ctx.globalAlpha *= a; ctx.font = `500 ${size}px "Be Vietnam Pro"`;
      const tw = ctx.measureText(txt).width, bx = W - tw - 66, by = H - 66;
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(bx, by, tw + 18, 27, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(txt, bx + 9, by + 14);
      ctx.restore();
    }
  }
  const g = ctx.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 440);
}
// Người tiền sử (đứng thẳng, vạm vỡ, tóc rối, cầm giáo cao hơn đầu) nhìn ngang, chân tại (x, yF), cao h.
function ancestor(k, x, yF, h, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0.002) return; const { ctx } = k, u = h / 200;
  ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.translate(x, yF); ctx.scale(u, u); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const draw = (extra, col) => {
    ctx.strokeStyle = ctx.fillStyle = col;
    const L = (w, pts) => { ctx.lineWidth = w + extra; ctx.beginPath(); ctx.moveTo(...pts[0]); pts.slice(1).forEach((p) => ctx.lineTo(...p)); ctx.stroke(); };
    const E = (cx, cy, rx, ry, r = 0) => { ctx.beginPath(); ctx.ellipse(cx, cy, rx + extra / 2, ry + extra / 2, r, 0, TAU); ctx.fill(); };
    L(6, [[70, -2], [52, -262]]);                                   // cán giáo
    ctx.beginPath(); ctx.moveTo(52 - extra, -258); ctx.lineTo(44 - extra, -276); ctx.lineTo(50, -302 - extra); ctx.lineTo(60 + extra, -276); ctx.closePath(); ctx.fill();   // mũi đá
    L(22, [[-6, -92], [-14, -48], [-18, -2], [0, -2]]);
    L(24, [[6, -92], [16, -48], [14, -2], [34, -2]]);
    L(52, [[0, -90], [6, -148]]);
    L(24, [[-20, -150], [28, -152]]);
    L(16, [[-16, -148], [-24, -110], [-22, -78]]);
    L(16, [[24, -150], [42, -112], [60, -122]]);
    E(12, -176, 19, 21); E(27, -181, 10, 6, -0.1); E(26, -164, 9, 9);
    E(0, -193, 11, 10); E(13, -198, 11, 9); E(-6, -180, 10, 11); E(-8, -164, 8, 10);
  };
  draw(6, o.rim ?? 'rgba(150,175,230,0.42)'); draw(0, o.color ?? '#04060B');
  ctx.restore();
}
// Đống củi chưa đốt: đáy giữa tại (x, y), tỉ lệ s.
function woodpile(k, x, y, s = 1, a = 1) {
  if (a <= 0.002) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  const logs = [[-58, 0, 8, -84], [56, 0, -10, -86], [-66, -10, 62, -26], [-40, -4, 30, -70], [44, -4, -26, -72]];
  for (const [c, w] of [['#0B0F18', 20], ['#6B4A2E', 13]]) { ctx.strokeStyle = c; ctx.lineWidth = w * s; for (const [x1, y1, x2, y2] of logs) { ctx.beginPath(); ctx.moveTo(x + x1 * s, y + y1 * s); ctx.lineTo(x + x2 * s, y + y2 * s); ctx.stroke(); } }
  for (let i = 0; i < 7; i++) { ctx.fillStyle = '#3A3F4A'; ctx.beginPath(); ctx.ellipse(x + (i - 3) * 22 * s, y + 4 * s, 13 * s, 8 * s, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Vệt mờ Tiên Nữ trên trời đêm (nhìn bằng mắt thường).
function smudge(k, x, y, s = 1, a = 1) {
  if (a <= 0.002) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y); ctx.rotate(-0.55); ctx.scale(1, 0.33);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 62 * s);
  g.addColorStop(0, 'rgba(255,240,220,0.95)'); g.addColorStop(0.22, 'rgba(225,215,240,0.4)'); g.addColorStop(1, 'rgba(180,180,230,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 62 * s, 0, TAU); ctx.fill(); ctx.restore();
  k.dot(x, y, 2.2 * s, '#FFF6E6', a);
}
// Đồi đêm (bóng tối) dưới đáy khung.
function hills(k, a = 1) {
  if (a <= 0.002) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(0, 905);
  ctx.bezierCurveTo(300, 860, 520, 872, 760, 893); ctx.bezierCurveTo(1000, 914, 1300, 850, 1600, 868); ctx.bezierCurveTo(1750, 878, 1850, 888, 1920, 884);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fillStyle = '#04060B'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,150,210,0.28)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
}
// Đồng xu đang lật (pha ph), tâm (x, y), bán kính r.
function coin(k, x, y, r, ph, a = 1) {
  if (a <= 0.002) return; const { ctx } = k, c = Math.cos(ph), hh = Math.max(0.07, Math.abs(c)) * r;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#8A6512'; ctx.beginPath(); ctx.ellipse(x, y + 7, r, hh, 0, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(x - r, y - hh, x + r, y + hh);
  if (c > 0) { g.addColorStop(0, '#FFE58A'); g.addColorStop(0.5, '#F2BE3A'); g.addColorStop(1, '#B9861C'); } else { g.addColorStop(0, '#E6C25A'); g.addColorStop(1, '#8F6614'); }
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, hh, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#7A5810'; ctx.lineWidth = 5; ctx.stroke();
  if (Math.abs(c) > 0.25) {
    ctx.strokeStyle = 'rgba(122,88,16,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, r * 0.78, hh * 0.78, 0, 0, TAU); ctx.stroke();
    ctx.fillStyle = 'rgba(122,88,16,0.85)'; ctx.beginPath();
    for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, rr = (i % 2 ? 0.2 : 0.46) * r; const px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr * (hh / r); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// Đường nét đứt có cung (bezier bậc 2) — quỹ đạo khả dĩ; p vẽ dần.
function dashCurve(k, x1, y1, cx, cy, x2, y2, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.strokeStyle = o.color ?? P.cream; ctx.lineWidth = o.width ?? 3; ctx.lineCap = 'round';
  ctx.setLineDash(o.dash ?? [12, 12]); ctx.lineDashOffset = -(k.gt ?? 0) * 30;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  const N = 40; for (let i = 1; i <= Math.round(N * p); i++) { const u = i / N, v = 1 - u; ctx.lineTo(v * v * x1 + 2 * v * u * cx + u * u * x2, v * v * y1 + 2 * v * u * cy + u * u * y2); }
  ctx.stroke(); ctx.restore();
}

// ================= s20: Voyager bị bỏ lại — rồi quay máy ảnh về nhà =================
export const s20 = {
  sfx: [['whoosh', 'b', 0.18], ['whoosh', ['c', 0.2], 0.1], ['sparkle', 'd', 0.18]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 150 });
    const pb = k.at('b', 0.9), pc = k.at('c', 0.8), pd = k.at('d', 0.8);
    // {a} Ngân Hà lùi xa, chấm Voyager mờ dần
    const ra = easeOut(clamp01(k.t / Math.max(2, k.cue('b') + 0.8)));
    const size = lerp(1500, 920, ra), gx = 960, gy = 470, rot = 0.25 + 0.012 * k.t;
    const sunX = gx - Math.sin(rot) * MW_SUN * size, sunY = gy + Math.cos(rot) * MW_SUN * size;
    const va = k.at('a', 0.6) * (1 - k.at(k.cue('a', 2.4), Math.max(1, k.cue('b') - k.cue('a', 2.6))));
    alpha(k, 1 - pb, () => {
      milkyWay(k, gx, gy, size, { rot });
      glow(k, sunX, sunY, 26, '255,225,150', 0.9 * va);
      k.dot(sunX, sunY, 3.5, '#FFF3C4', va);
      ring(k, sunX, sunY, 30, { p: k.at('a', 0.8), alpha: va, width: 3 });
      leader(k, sunX + 24, sunY - 22, sunX + 150, sunY - 128, k.at('a', 0.7) * va);
      alpha(k, va, () => label(k, 'VOYAGER 1', sunX + 160, sunY - 160, null, { p: k.at(k.cue('a', 0.2), 0.6), size: 52, align: 'left' }));
    });
    // {b} con tàu · 1990 — {c} quay đầu về phía Mặt Trời — {d} khung ảnh bí ẩn
    const vq = k.at('c', 1.8, 'inOut');
    const vx = lerp(900, 1330, vq), vy = 540, vw = lerp(1050, 720, vq) * (0.93 + 0.07 * pb) * (1 + 0.006 * k.t);
    voyager(k, vx, vy, vw, { alpha: pb * (1 - 0.6 * pd), sx: Math.cos(Math.PI * vq), rot: -0.03 + 0.012 * Math.sin(k.t * 0.4) });
    alpha(k, pb * (1 - pc), () => {
      bigNum(k, '1990', 1590, 250, null, { p: k.at(k.cue('b', 1.6), 0.5), size: 120, color: P.gold });
      label(k, 'VOYAGER 1', 1590, 370, null, { p: k.at(k.cue('b', 0.3), 0.6), size: 52 });
    });
    // Mặt Trời nhỏ xíu + khung ngắm
    const sx0 = 300, sy0 = 500, fq = k.at(k.cue('c', 1.0), 1.0, 'inOut'), fa = pc * (1 - 0.5 * pd);
    glow(k, sx0, sy0, 44, '255,230,160', 0.95 * fa);
    k.dot(sx0, sy0, 4, '#FFF6D8', fa);
    alpha(k, fa * k.at(k.cue('c', 0.8), 0.6), () => {
      const hs = lerp(240, 78, fq), L = 26;
      ctx.save(); ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.lineCap = 'round';
      for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ctx.beginPath(); ctx.moveTo(sx0 + dx * hs, sy0 + dy * (hs - L)); ctx.lineTo(sx0 + dx * hs, sy0 + dy * hs); ctx.lineTo(sx0 + dx * (hs - L), sy0 + dy * hs); ctx.stroke(); }
      ctx.lineWidth = 2; ctx.globalAlpha *= 0.7; ctx.beginPath(); ctx.moveTo(sx0 - 22, sy0); ctx.lineTo(sx0 - 9, sy0); ctx.moveTo(sx0 + 9, sy0); ctx.lineTo(sx0 + 22, sy0);
      ctx.moveTo(sx0, sy0 - 22); ctx.lineTo(sx0, sy0 - 9); ctx.moveTo(sx0, sy0 + 9); ctx.lineTo(sx0, sy0 + 22); ctx.stroke(); ctx.restore();
      label(k, 'MẶT TRỜI', sx0, sy0 + hs + 50, null, { p: fq, size: 40, color: P.gold });
    });
    // đường ngắm nét đứt từ con tàu về Mặt Trời
    alpha(k, k.at(k.cue('c', 1.6), 0.6) * (1 - 0.6 * pd), () => {
      ctx.save(); ctx.strokeStyle = 'rgba(255,211,78,0.9)'; ctx.lineWidth = 4; ctx.setLineDash([16, 12]); ctx.lineDashOffset = k.t * 40;
      ctx.beginPath(); ctx.moveTo(vx - vw * 0.3, vy - 50); ctx.lineTo(sx0 + 90, sy0); ctx.stroke(); ctx.restore();
    });
    // {d} tấm ảnh bị che: nhiễu + dấu hỏi
    const cq = easeOut(pd), cw = 620 * lerp(0.12, 1, cq), ch = 440 * lerp(0.12, 1, cq), cx = lerp(vx - vw * 0.3, 760, cq), cy = lerp(vy - 50, 470, cq);
    alpha(k, pd, () => {
      ctx.save();
      ctx.fillStyle = '#E9E2D2'; ctx.beginPath(); ctx.roundRect(cx - cw / 2 - 16, cy - ch / 2 - 16, cw + 32, ch + 32, 10); ctx.fill();
      ctx.beginPath(); ctx.rect(cx - cw / 2, cy - ch / 2, cw, ch); ctx.clip();
      ctx.fillStyle = '#10131C'; ctx.fillRect(cx - cw / 2, cy - ch / 2, cw, ch);
      for (let i = 0; i < 3; i++) {
        const bx = cx + (i - 1) * cw * 0.28 + 20 * Math.sin(k.t * 0.5 + i), g = ctx.createLinearGradient(bx - 60, 0, bx + 60, 0);
        g.addColorStop(0, 'rgba(160,120,110,0)'); g.addColorStop(0.5, `rgba(${i === 2 ? '190,150,120' : '120,130,160'},0.22)`); g.addColorStop(1, 'rgba(160,120,110,0)');
        ctx.fillStyle = g; ctx.fillRect(bx - 60, cy - ch / 2, 120, ch);
      }
      const fr = Math.floor(k.t * 12);
      for (let i = 0; i < 260; i++) {
        const nx = cx - cw / 2 + k.rand(i * 7 + fr * 977) * cw, ny = cy - ch / 2 + k.rand(i * 13 + fr * 331) * ch, g = Math.floor(60 + 120 * k.rand(i * 3 + fr * 71));
        ctx.fillStyle = `rgba(${g},${g},${g + 10},0.5)`; ctx.fillRect(nx, ny, 4 * cq + 1, 4 * cq + 1);
      }
      ctx.restore();
      k.text('?', cx, cy + 6, { size: 230 * cq, font: 'title', color: P.cream, fx: 'pop', p: k.at(k.cue('d', 0.4), 0.5), outline: P.ink, outlineWidth: 12 });
    });
    bigNum(k, 'XEM Ở CUỐI VIDEO', 760, 860, null, { p: k.at(k.cue('d', 0.7), 0.5), size: 72, color: P.gold });
    chip(k, 'MINH HOẠ', 60, 70, { ...MP, p: Math.max(1 - pb, pc) });
    chip(k, 'NASA/JPL', 60, 70, { ...SRC, p: pb * (1 - pc) });
  },
};

// ================= s21: nhảy vọt tới Tiên Nữ =================
export const s21 = {
  sfx: [['whoosh', 'a', 0.25], ['sparkle', 'c', 0.12]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 160 });
    const tb = k.cue('b'), pb = k.at('b', 0.9), pc = k.at('c', 0.9), pd = k.at('d', 0.9);
    // {a} rời Ngân Hà: Ngân Hà thu nhỏ vụt lại, sao vụt qua
    alpha(k, 1 - pb, () => {
      const q = clamp01((k.t - 0.1) / Math.max(1.2, tb - 0.1)), v = Math.sin(Math.PI * Math.min(1, q * 1.05));
      warp(k, 960, 540, v, k.t * 0.25 + 2.2 * easeIO(q), { dir: -1 });
      milkyWay(k, 960, 540, 1250 * Math.pow(0.05, easeIO(q)), { rot: 0.4 * q, blur: 0.007 });
    });
    // {b} Tiên Nữ
    alpha(k, pb * (1 - pc), () => {
      k.photo('tien-nu', 0, 0, W, H, { zoom: [1.0, 1.14], pan: [[0.47, 0.5], [0.53, 0.47]], kp: kpFrom(k, 'b', k.cue('c') + 0.9) });
      bandTop(k, 300, 0.55);
      label(k, 'THIÊN HÀ TIÊN NỮ', 960, 110, null, { p: k.at(k.cue('b', 0.2), 0.6), size: 48 });
      bigNum(k, '2,5 TRIỆU NĂM ÁNH SÁNG', 960, 200, null, { p: k.at(k.cue('b', 1.3), 0.5), size: 84, color: P.gold, maxWidth: 1700 });
      bigNum(k, '≈ 1.000 TỶ NGÔI SAO', 960, 945, null, { p: k.at(k.cue('b', 3.4), 0.5), size: 76 });
    });
    // {c} trời đêm tối: một vệt mờ nhỏ — {d} ánh sáng rời đi khi tổ tiên chưa biết dùng lửa
    const SX = 1500, SY = 430;
    alpha(k, pc, () => {
      ctx.fillStyle = 'rgba(3,5,12,0.35)'; ctx.fillRect(0, 0, W, H);
      smudge(k, SX, SY, 1 + 0.04 * Math.sin(k.t * 0.8));
      ring(k, SX, SY, 82, { p: k.at(k.cue('c', 0.9), 0.8), width: 3 });
      hills(k);
      human(k, 560, 882, 170, { color: '#04060B', stroke: 'rgba(140,170,230,0.45)', lw: 4, alpha: 1 - pd });
      ancestor(k, 560, 884, 210, { alpha: pd });
      woodpile(k, 800, 897, 1.25, pd);
      cross(k, 800, 755, 76, k.at(k.cue('d', 1.4), 0.6));
    });
    alpha(k, pc * (1 - pd), () => label(k, 'THẤY ĐƯỢC BẰNG MẮT THƯỜNG', 1380, 565, null, { p: k.at(k.cue('c', 1.2), 0.6), size: 56, maxWidth: 1000 }));
    label(k, 'ÁNH SÁNG RỜI ĐI:', 840, 150, null, { p: k.at(k.cue('d', 0.3), 0.6), size: 52 });
    bigNum(k, 'TỔ TIÊN TA CHƯA BIẾT DÙNG LỬA', 840, 240, null, { p: k.at(k.cue('d', 1.6), 0.5), size: 74, color: P.gold, maxWidth: 1500 });
    chapterTag(k, 'Bước 6: thiên hà hàng xóm và hơn thế');
    chip(k, 'MINH HOẠ', 60, 118, { ...MP, p: Math.max(1 - pb, pc) });
  },
};

// ================= s22: va chạm? 50% — sao không chạm nhau =================
export const s22 = {
  sfx: [['whoosh', 'a', 0.15], ['chime', 'b', 0.15], ['click', 'c', 0.25], ['whoosh', 'd', 0.15]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 150 });
    const pa = k.at('a', 0.9), pb = k.at('b', 0.8), pc = k.at('c', 0.4), pd = k.at('d', 0.8);
    const appr = easeIO(clamp01(k.t / Math.max(2, k.cue('b'))));
    const thru = k.at('d', 6.5, 'inOut');
    const mwX = lerp(600, 1110, thru), mwY = 590, m31X = lerp(lerp(1560, 1320, appr), 820, thru), m31Y = 570;
    const dimC = 1 - 0.65 * pc * (1 - pd);
    alpha(k, pa * dimC, () => {
      galaxy(k, mwX, mwY, 270, { tilt: 0.55, rot: 0.1, spin: 0.03 * k.t, pts: G_MW });
      galaxy(k, m31X, m31Y, 320, { tilt: 0.36, rot: -0.42, spin: -0.025 * k.t, pts: G_M31, warm: '255,215,170' });
    });
    alpha(k, pa * (1 - pd), () => {
      label(k, 'NGÂN HÀ', 600, 820, null, { p: k.at('a', 0.8), size: 48 });
      label(k, 'TIÊN NỮ', lerp(1560, 1320, appr), 820, null, { p: k.at('a', 0.8), size: 48 });
    });
    // {a} dự đoán cũ: lao vào nhau sau ~4,5 tỷ năm
    alpha(k, (1 - pb) * pa, () => {
      dashCurve(k, m31X - 200, m31Y + 10, (m31X + 780) / 2, 520, 800, 585, { p: k.at(k.cue('a', 1.2), 1.2), color: P.orange, width: 4 });
      label(k, 'DỰ ĐOÁN CŨ', 960, 80, null, { p: k.at(k.cue('a', 0.6), 0.6), size: 42, color: P.mute });
      bigNum(k, '≈ 4,5 TỶ NĂM?', 960, 170, null, { p: k.at(k.cue('a', 3.2), 0.5), size: 104, color: P.gold });
    });
    // {b} 2025: chỉ ~50% trong 10 tỷ năm — chùm quỹ đạo khả dĩ, nửa trúng nửa trượt
    alpha(k, pb * (1 - pd), () => {
      const offs = [-330, -240, -150, -75, 0, 75, 150, 240, 330];
      offs.forEach((off, i) => {
        const hit = Math.abs(off) < 160, p = k.at(k.cue('b', 0.8 + i * 0.25), 1.4);
        const ex = hit ? 640 : 260, ey = 590 + off * (hit ? 0.55 : 1.15);
        dashCurve(k, m31X - 180, m31Y, 1000, 575 + off * 0.35, ex, ey, { p, color: hit ? P.orange : 'rgba(170,200,255,0.85)', width: 3.5, dash: [10, 12] });
      });
      bigNum(k, '≈ 50%', 960, 150, null, { p: k.at(k.cue('b', 4.2), 0.5), size: 130, color: P.gold });
      label(k, 'TRONG 10 TỶ NĂM TỚI', 960, 262, null, { p: k.at(k.cue('b', 5.2), 0.6), size: 56 });
    });
    chipC(k, 'NGHIÊN CỨU 2025 · HUBBLE + GAIA', 960, 1000, { ...SRC, size: 30, p: k.at(k.cue('b', 0.6), 0.6) * (1 - pd) });
    // {c} tung đồng xu
    const tc = k.t - k.cue('c'), ca = pc * (1 - k.at(k.cue('d', 0.6), 0.5));
    coin(k, 960, 660 - 250 * Math.sin(Math.PI * clamp01(tc / 2.1)), 105, Math.max(0, tc) * 15, ca);
    // {d} xuyên qua nhau — sao gần như không chạm; nhớ hai hạt cát cách 14 km
    label(k, 'CÁC NGÔI SAO GẦN NHƯ KHÔNG CHẠM NHAU', 960, 130, null, { p: k.at(k.cue('d', 0.8), 0.7), size: 58, maxWidth: 1600 });
    const ps = k.at(k.cue('d', 4.2), 0.8);
    band(k, 760, 0.8 * ps);
    grain(k, 300, 925, 11, { alpha: ps, seed: 3 });
    grain(k, 1620, 925, 6, { alpha: ps, seed: 5, red: true });
    scaleBar(k, 330, 1600, 925, '≈ 14 KM', { p: k.at(k.cue('d', 4.6), 1.2), size: 60, above: 52 });
    label(k, 'MẶT TRỜI', 300, 990, null, { p: ps, size: 36, color: P.gold });
    label(k, 'SAO GẦN NHẤT', 1620, 990, null, { p: ps, size: 36, color: '#FF9A80' });
    chip(k, 'MÔ PHỎNG', 60, 70, MP);
  },
};

// ================= s23: Nhóm Địa Phương → siêu đám Laniakea =================
const LG = (() => {
  const R = rng(77), out = [];
  const around = (cx, cy, r0, r1, n) => { for (let i = 0; i < n; i++) { const th = R() * TAU, d = r0 + (r1 - r0) * Math.sqrt(R()); out.push([cx + Math.cos(th) * d * 1.3, Math.min(840, Math.max(200, cy + Math.sin(th) * d * 0.78)), 3.5 + 5 * R(), 0.55 + 0.45 * R(), R()]); } };
  around(700, 600, 160, 340, 34); around(1240, 470, 230, 390, 34); around(980, 540, 420, 700, 13);
  return out.sort((a, b) => a[4] - b[4]);
})();
const LAN = (() => {
  const R = rng(175), cx = 960, cy = 560, A = [1020, 520];
  const rb = (th) => 380 * (1 + 0.17 * Math.sin(3 * th + 0.7) + 0.1 * Math.sin(5 * th + 2.1) + 0.05 * Math.sin(7 * th + 0.4));
  const edge = (th, f = 1) => [cx + Math.cos(th) * rb(th) * 1.5 * f, cy + Math.sin(th) * rb(th) * 0.82 * f];
  const flow = (x, y, T, sw, max = 150) => {
    const pts = [[x, y]];
    for (let s = 0; s < max; s++) {
      const dx = T[0] - x, dy = T[1] - y, d = Math.hypot(dx, dy); if (d < 14) break;
      const ux = dx / d, uy = dy / d, curl = sw * Math.min(1, d / 320);
      x += (ux - uy * curl) * 7; y += (uy + ux * curl) * 7; pts.push([x, y]);
    }
    return pts;
  };
  const lines = [], dots = [], outer = [];
  for (let i = 0; i < 84; i++) { const [x, y] = edge(R() * TAU, 0.3 + 0.7 * Math.sqrt(R())); lines.push(flow(x, y, A, (R() - 0.5) * 1.3)); }
  lines.forEach((pts) => { for (let j = 0; j < 20; j++) { const p = pts[Math.floor(Math.pow(R(), 0.6) * (pts.length - 1))]; dots.push([p[0] + (R() - 0.5) * 22, p[1] + (R() - 0.5) * 22, 0.8 + 1.8 * R(), 0.3 + 0.6 * R()]); } });
  const others = [[-260, 260], [2180, 860], [760, -260], [1500, 1340], [2150, 120], [-200, 1020]];
  for (let i = 0; i < 60; i++) {
    const th = R() * TAU, [x, y] = edge(th, 1.08 + 0.6 * R());
    let best = others[0], bd = 1e9; for (const o of others) { const d = Math.hypot(o[0] - x, o[1] - y); if (d < bd) { bd = d; best = o; } }
    const pts = flow(x, y, best, (R() - 0.5) * 0.9, 60); outer.push(pts);
    for (let j = 0; j < 10; j++) { const p = pts[Math.floor(R() * (pts.length - 1))]; dots.push([p[0] + (R() - 0.5) * 24, p[1] + (R() - 0.5) * 24, 0.7 + 1.4 * R(), 0.15 + 0.35 * R()]); }
  }
  const bnd = []; for (let i = 0; i <= 140; i++) bnd.push(edge(i / 140 * TAU));
  return { lines, dots, outer, bnd, A, mw: edge(2.8, 0.86) };
})();
function laniakea(k, a = 1, o = {}) {
  if (a <= 0.002) return; const { ctx } = k, t = k.gt ?? 0;
  ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const poly = (pts) => { ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) ctx.lineTo(...pts[i]); };
  ctx.strokeStyle = 'rgba(150,170,230,0.14)'; ctx.lineWidth = 1.5; LAN.outer.forEach((pts) => { poly(pts); ctx.stroke(); });
  ctx.strokeStyle = 'rgba(150,185,255,0.26)'; ctx.lineWidth = 1.8; LAN.lines.forEach((pts) => { poly(pts); ctx.stroke(); });
  poly(LAN.bnd); ctx.closePath(); ctx.fillStyle = 'rgba(255,170,90,0.05)'; ctx.fill();
  ctx.setLineDash([16, 10]); ctx.strokeStyle = o.edge ?? 'rgba(255,150,80,0.75)'; ctx.lineWidth = o.edgeW ?? 3; ctx.stroke(); ctx.setLineDash([]);
  ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = '#DCE4FF';
  const base = ctx.globalAlpha;
  for (const [x, y, r, al] of LAN.dots) { ctx.globalAlpha = base * al; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = base; ctx.fillStyle = '#FFF4D8';
  LAN.lines.forEach((pts, i) => { for (let j = 0; j < 2; j++) { const u = (t * 0.045 + i * 0.137 + j * 0.5) % 1, p = pts[Math.floor(u * (pts.length - 1))]; ctx.globalAlpha = base * 0.85 * Math.sin(Math.PI * u); ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, TAU); ctx.fill(); } });
  ctx.restore();
  glow(k, LAN.A[0], LAN.A[1], 120, '255,220,170', 0.4 * a);
}
export const s23 = {
  sfx: [['whoosh', 'b', 0.2], ['chime', ['c', 4.8], 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 140 });
    const pa = k.at('a', 0.8), q = k.at('b', 2.4, 'inOut'), pc = k.at('c', 0.8);
    const [MX, MY] = LAN.mw;
    // {a} Nhóm Địa Phương (thu dần vào chấm Ngân Hà khi lùi ra)
    const ls = Math.pow(0.025, q), la = 1 - clamp01(q * 1.4 - 0.25);
    alpha(k, pa * la, () => zoomTo(k, 700, 600, lerp(700, MX, q), lerp(600, MY, q), ls, () => {
      galaxy(k, 700, 600, 170, { tilt: 0.6, rot: 0.1, spin: 0.03 * k.t, pts: G_MW });
      galaxy(k, 1240, 470, 230, { tilt: 0.38, rot: -0.5, spin: -0.02 * k.t, pts: G_M31, warm: '255,215,170' });
      galaxy(k, 1440, 700, 72, { tilt: 0.62, rot: 0.4, spin: 0.02 * k.t, pts: G_SM });
      const n = Math.floor(LG.length * clamp01((k.t - k.cue('a', 0.6)) / 3.4));
      LG.forEach(([x, y, r, al], i) => { if (i >= n) return; const tw = 0.85 + 0.15 * Math.sin(k.t * 1.3 + i); glow(k, x, y, r * 2.6, '200,205,255', 0.55 * al * tw); k.dot(x, y, r * 0.42, '#EEF1FF', al); });
      label(k, 'NGÂN HÀ', 700, 760, null, { p: pa, size: 44 });
      label(k, 'TIÊN NỮ', 1240, 290, null, { p: pa, size: 44 });
    }));
    alpha(k, 1 - q, () => {
      label(k, 'NHÓM ĐỊA PHƯƠNG', 960, 90, null, { p: k.at('a', 0.6), size: 48, color: P.mute });
      bigNum(k, '> 80 THIÊN HÀ', 960, 960, null, { p: k.at(k.cue('a', 3.0), 0.5), size: 92, color: P.gold });
    });
    // {b} lùi ra: siêu đám, dòng chảy hội tụ, Ngân Hà ở vùng rìa
    const dimC = 1 - 0.25 * pc;
    zoomTo(k, MX, MY, MX, MY, Math.pow(7, 1 - q) * (1 - 0.03 * pc + 0.0015 * Math.max(0, k.t - k.cue('b'))), () => {
      laniakea(k, clamp01(q * 1.6) * dimC, { edge: pc > 0 ? `rgba(255,${Math.round(lerp(150, 211, pc))},${Math.round(lerp(80, 78, pc))},0.85)` : undefined, edgeW: 3 + 2 * pc });
    });
    const mwA = clamp01(q * 2 - 0.8) * (1 - 0.4 * pc);
    glow(k, MX, MY, 30, '255,70,60', 0.9 * mwA);
    k.dot(MX, MY, 8, '#FF4A3D', mwA);
    ring(k, MX, MY, 28, { p: k.at(k.cue('b', 1.6), 0.8), alpha: mwA, color: P.red, width: 3 });
    alpha(k, mwA * (1 - pc), () => label(k, 'NGÂN HÀ', MX - 20, MY + 70, null, { p: k.at(k.cue('b', 1.8), 0.6), size: 46, color: '#FF8A7A' }));
    alpha(k, 1 - pc, () => {
      bigNum(k, '≈ 520 TRIỆU NĂM ÁNH SÁNG', 960, 85, null, { p: k.at(k.cue('b', 2.6), 0.5), size: 70, color: P.gold, maxWidth: 1700 });
      bigNum(k, '~100.000 THIÊN HÀ', 960, 1000, null, { p: k.at(k.cue('b', 4.6), 0.5), size: 66 });
    });
    // {c} Laniakea = "bầu trời bao la" · 2014
    alpha(k, pc, () => {
      const g = ctx.createRadialGradient(960, 540, 60, 960, 540, 620); g.addColorStop(0, 'rgba(4,6,14,0.6)'); g.addColorStop(1, 'rgba(4,6,14,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    });
    chipC(k, '2014', 960, 300, { bg: P.gold, color: P.ink, size: 44, p: k.at(k.cue('c', 0.2), 0.6) });
    label(k, 'TIẾNG HAWAII', 960, 415, null, { p: k.at(k.cue('c', 4.1), 0.6), size: 42, color: P.mute });
    bigNum(k, 'LANIAKEA', 960, 530, null, { p: k.at(k.cue('c', 4.8), 0.6), size: 160, color: P.gold });
    bigNum(k, '= “BẦU TRỜI BAO LA”', 960, 680, null, { p: k.at(k.cue('c', 6.0), 0.5), size: 74 });
    chip(k, 'MINH HOẠ', 60, 70, MP);
  },
};

// ================= s24: bước cuối — vũ trụ quan sát được =================
export const s24 = {
  sfx: [['whoosh', 'b', 0.15], ['slideDown', 'd', 0.15]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 160 });
    const pb = k.at('b', 0.9), pc = k.at('c', 0.8), pd = k.at('d', 0.9);
    // {a} Hubble zoom ra (clip, toàn khung)
    alpha(k, 1 - pb, () => k.clip('hubble-zoom', 0, 0, W, H, { at: 0, speed: 3.5, loop: true, zoom: [1, 1.02] }));
    // {b} vũ trụ quan sát được (tranh log, xoay chậm)
    const cr = lerp(440, 520, pd), cx = lerp(600, 960, pd), cy = 560, ca = pb * (1 - 0.72 * pd);
    alpha(k, ca, () => {
      const R = cr * (0.9 + 0.1 * pb) / 0.985;
      glow(k, cx, cy, cr * 1.18, '255,140,90', 0.18, false);
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, cr * (0.9 + 0.1 * pb), 0, TAU); ctx.clip();
      ctx.translate(cx, cy); ctx.rotate(0.03 * k.t);
      k.photo('vu-tru-log', -R, -R, 2 * R, 2 * R, { zoom: [1, 1], credit: false, kp: 0 });
      ctx.restore();
    });
    credit(k, 'vu-tru-log', pb);
    alpha(k, pb * (1 - pc), () => {
      label(k, 'VŨ TRỤ QUAN SÁT ĐƯỢC', 1430, 300, null, { p: k.at(k.cue('b', 0.3), 0.6), size: 46, color: P.mute });
      bigNum(k, '≈ 93 TỶ', 1430, 430, null, { p: k.at(k.cue('b', 2.4), 0.5), size: 130, color: P.gold });
      label(k, 'NĂM ÁNH SÁNG', 1430, 545, null, { p: k.at(k.cue('b', 2.6), 0.6), size: 60 });
      label(k, 'HÀNG TRĂM TỶ THIÊN HÀ', 1430, 720, null, { p: k.at(k.cue('b', 4.3), 0.6), size: 58, color: P.cream, maxWidth: 860 });
    });
    // {c} tuổi vũ trụ — {d} hai con số cạnh nhau + "?"
    alpha(k, pc * (1 - pd), () => {
      label(k, 'TUỔI VŨ TRỤ', 1430, 440, null, { p: pc, size: 52, color: P.mute });
      bigNum(k, '13,8 TỶ NĂM', 1430, 570, null, { p: k.at(k.cue('c', 0.8), 0.5), size: 104, maxWidth: 900 });
    });
    alpha(k, pd, () => {
      label(k, 'RỘNG', 430, 420, null, { p: pd, size: 50, color: P.mute });
      bigNum(k, '93 TỶ', 430, 560, null, { p: pd, size: 130, color: P.gold });
      label(k, 'NĂM ÁNH SÁNG', 430, 680, null, { p: pd, size: 54 });
      label(k, 'TUỔI', 1490, 420, null, { p: pd, size: 50, color: P.mute });
      bigNum(k, '13,8 TỶ', 1490, 560, null, { p: pd, size: 130 });
      label(k, 'NĂM', 1490, 680, null, { p: pd, size: 54 });
      bigNum(k, '?', 960, 570 + 8 * Math.sin(k.t * 1.6), null, { p: k.at(k.cue('d', 0.6), 0.6), size: 280, color: P.gold });
    });
    chapterTag(k, 'Bước 7: vũ trụ có rìa không?');
    chip(k, 'MINH HOẠ', 60, 118, { ...MP, p: pb });
  },
};

// ================= s25: không gian giãn ra trong lúc ánh sáng bay =================
const S25_GAL = (() => { const R = rng(2525), out = []; for (let i = 0; i < 34; i++) out.push([-1900 + 2100 * R(), -560 + 1120 * R(), 0.6 + 0.8 * R(), R() * TAU]); return out; })();
export const s25 = {
  sfx: [['sparkle', 'a', 0.12], ['whoosh', 'c', 0.15]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 140 });
    const pc = k.at('c', 1.0), gA = 1 - 0.78 * pc;
    // vật lý mô phỏng: hệ số giãn sf(τ) = e^(Hτ) tới khi photon tới nơi (τ = T), sau đó giãn rất chậm
    const OX = 1720, OY = 520, XS = -680, GROW = 2.15, lA = 1 - pc;
    const T = Math.max(3, k.cue('b') - k.cue('a') + 1.8), Hh = Math.log(GROW) / T, c = -XS * Hh / (1 - 1 / GROW);
    const tau = Math.max(0, k.t - k.cue('a')), te = Math.min(tau, T);
    const sf = Math.exp(Hh * te) * (1 + 0.005 * Math.max(0, tau - T));
    const sxOf = (X) => OX + X * sf, syOf = (Y) => OY + Y * sf;
    alpha(k, gA, () => {
      // lưới không gian
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,255,0.2)'; ctx.lineWidth = 1.5;
      for (let j = -40; j <= 3; j++) { const x = sxOf(j * 110); if (x < -5 || x > W + 5) continue; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let j = -12; j <= 12; j++) { const y = syOf(j * 110); if (y < -5 || y > H + 5) continue; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.restore();
      // các thiên hà nằm trên lưới, trôi xa nhau
      S25_GAL.forEach(([X, Y, s, r]) => {
        const x = sxOf(X), y = syOf(Y); if (x < -40 || x > W + 40 || y < -40 || y > H + 40) return;
        ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(1, 0.45); glow(k, 0, 0, 26 * s, '200,200,255', 0.55); ctx.restore(); k.dot(x, y, 2.5 * s, '#F2F4FF', 0.9);
      });
      // thiên hà nguồn
      const gx = sxOf(XS);
      glow(k, gx, OY, 60, '255,170,100', 0.85); k.dot(gx, OY, 6, '#FFE9C8', 1);
      alpha(k, lA * k.at('a', 0.6) * (1 - k.at('b', 0.6)), () => label(k, 'THIÊN HÀ XA', gx, OY - 80, null, { p: 1, size: 42, color: '#FFC08A' }));
      alpha(k, lA * k.at('b', 0.6), () => label(k, 'NÓ BÂY GIỜ', gx, OY - 80, null, { p: 1, size: 42, color: '#FFC08A' }));
      // chỗ nó đứng lúc phát sáng (bóng mờ)
      const pg = k.at(k.cue('b', 0.4), 0.8) * lA;
      ring(k, OX + XS, OY, 40, { p: pg, color: 'rgba(255,192,138,0.75)', width: 3, dash: [8, 8], halo: false });
      label(k, 'LÚC PHÁT SÁNG', OX + XS, OY + 80, null, { p: pg, size: 38, color: '#FFC08A' });
      // ta (Ngân Hà)
      glow(k, OX, OY, 36, '255,211,78', 0.9); k.dot(OX, OY, 7, '#FFF3C4', 1);
      label(k, 'TA', OX, OY + 70, null, { p: k.at('a', 0.6) * lA, size: 48, color: P.gold });
      // photon (đỏ dần vì bị kéo giãn)
      const Xp = XS + (c / Hh) * (1 - Math.exp(-Hh * te)), px = sxOf(Xp), arrived = tau >= T;
      const red = clamp01((sf - 1) / (GROW - 1)), col = `${Math.round(lerp(200, 255, red))},${Math.round(lerp(225, 150, red))},${Math.round(lerp(255, 110, red))}`;
      if (!arrived && tau > 0) {
        const g = ctx.createLinearGradient(px - 150, 0, px, 0); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},0.95)`);
        ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px - 150, OY); ctx.lineTo(px, OY); ctx.stroke(); ctx.restore();
        glow(k, px, OY, 26, col, 1); k.dot(px, OY, 5, '#FFFFFF', 1);
      }
      glow(k, OX, OY, 90, col, arrived ? 0.8 * Math.exp(-(tau - T) * 2.2) : 0);
      // thước so: quãng ánh sáng đã bay vs khoảng cách bây giờ
      alpha(k, lA, () => {
        scaleBar(k, OX - c * T, OX, 860, 'ÁNH SÁNG ĐÃ BAY', { p: k.at(k.cue('a', T + 0.3), 1.0), color: P.cream, size: 44 });
        scaleBar(k, gx, OX, 975, 'KHOẢNG CÁCH BÂY GIỜ', { p: k.at(k.cue('a', T + 1.0), 1.0), color: P.gold, size: 44 });
      });
    });
    alpha(k, 1 - pc, () => label(k, 'KHÔNG GIAN GIÃN RA', 760, 110, null, { p: k.at('a', 0.6), size: 64 }));
    // {c} thanh thời gian: Big Bang → 300 triệu năm (≈ 2%) → hôm nay
    alpha(k, pc, () => {
      const x0 = 180, x1 = 1740, y = 720, pl = k.at(k.cue('c', 0.2), 1.2), xm = lerp(x0, x1, 0.3 / 13.8);
      ctx.save(); ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(245,241,230,0.55)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, pl), y); ctx.stroke();
      ctx.strokeStyle = P.gold; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(xm, y); ctx.stroke(); ctx.restore();
      glow(k, x0, y, 40, '255,240,210', 0.9); k.dot(x0, y, 9, '#FFFFFF', 1);
      k.dot(xm, y, 12, P.gold, k.at(k.cue('c', 1.0), 0.4));
      k.dot(x1, y, 12, P.cream, pl >= 1 ? 1 : 0);
      label(k, 'BIG BANG', x0 - 20, y + 70, null, { p: pc, size: 46, align: 'left' });
      label(k, 'HÔM NAY', x1 + 20, y + 70, null, { p: k.at(k.cue('c', 1.2), 0.6), size: 46, align: 'right' });
      bigNum(k, '13,8 TỶ NĂM', x1 + 20, y + 150, null, { p: k.at(k.cue('c', 1.4), 0.5), size: 64, align: 'right' });
      // ảnh Webb nhỏ ở mốc 300 triệu năm
      const pw = k.at(k.cue('c', 1.6), 0.8), bx = 270, by = 200, bw = 380, bh = 380;
      leader(k, xm, y - 14, bx + 60, by + bh, pw, 'rgba(255,211,78,0.9)');
      k.photo('deep-field', bx, by, bw, bh, { p: pw, zoom: [1.6, 1.9], pan: [[0.5, 0.48], [0.52, 0.5]], kp: kpFrom(k, 'c'), radius: 10, border: [P.gold, 4], credit: false });
      chip(k, 'JAMES WEBB', bx + 14, by + 34, { ...SRC, p: pw });
      bigNum(k, '300 TRIỆU NĂM', 720, 330, null, { p: k.at(k.cue('c', 2.4), 0.5), size: 84, color: P.gold, align: 'left' });
      label(k, 'SAU BIG BANG · ≈ 2% TUỔI VŨ TRỤ', 720, 440, null, { p: k.at(k.cue('c', 4.6), 0.6), size: 50, align: 'left' });
    });
    chip(k, 'MÔ PHỎNG', 60, 70, { ...MP, p: 1 - pc });
  },
};

// ================= s26: rìa không phải bức tường =================
const S26 = (() => { const R = rng(2626), dots = [], fog = []; for (let i = 0; i < 320; i++) { const u = Math.sqrt(R()), th = R() * TAU; dots.push([u, th, 0.8 + 1.8 * R(), 0.4 + 0.5 * R(), R() < 0.3]); } for (let i = 0; i < 16; i++) fog.push([R() * TAU, 1.2 + 0.8 * R(), 120 + 160 * R(), R()]); return { dots, fog }; })();
export const s26 = {
  sfx: [['sparkle', 'b', 0.12], ['slideDown', 'c', 0.12]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 160 });
    const pb = k.at('b', 0.8), pc = k.at('c', 1.0), pz = k.at('d', 2.6, 'inOut');
    const CX = 960, CY = 545, R = 400;
    zoomTo(k, CX, CY, CX, CY, 1 - 0.07 * pz, () => {
      // {c} sương tối bên ngoài
      alpha(k, pc, () => {
        const g = ctx.createRadialGradient(CX, CY, R * 0.95, CX, CY, R * 1.45); g.addColorStop(0, 'rgba(4,5,12,0)'); g.addColorStop(1, 'rgba(4,5,12,0.7)');
        ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
        S26.fog.forEach(([th, f, r, s], i) => {
          const a2 = th + 0.02 * k.t * (i % 2 ? 1 : -1), x = CX + Math.cos(a2) * R * f * 1.25, y = CY + Math.sin(a2) * R * f * 0.95 + 12 * Math.sin(k.t * 0.3 + i);
          const gg = ctx.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, 'rgba(70,55,110,0.32)'); gg.addColorStop(1, 'rgba(70,55,110,0)');
          ctx.fillStyle = gg; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
        });
      });
      // khối cầu ánh sáng mờ dần ở mép
      const g = ctx.createRadialGradient(CX, CY, 0, CX, CY, R * 1.12);
      g.addColorStop(0, 'rgba(120,150,255,0.10)'); g.addColorStop(0.78, 'rgba(140,170,255,0.16)'); g.addColorStop(0.9, 'rgba(140,170,255,0.08)'); g.addColorStop(1, 'rgba(140,170,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(CX, CY, R * 1.12, 0, TAU); ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const base = ctx.globalAlpha;
      for (const [u, th, r, al, warm] of S26.dots) {
        const fade = clamp01((1.02 - u) / 0.3), tw = 0.8 + 0.2 * Math.sin(k.t * 1.5 + th * 7);
        ctx.globalAlpha = base * al * fade * tw; ctx.fillStyle = warm ? '#FFE2B8' : '#DCE4FF';
        ctx.beginPath(); ctx.arc(CX + Math.cos(th) * u * R, CY + Math.sin(th) * u * R, r, 0, TAU); ctx.fill();
      }
      ctx.restore();
      // "bức tường" cứng tan ra ngay đầu cảnh
      const wa = 1 - k.at('a', 1.8);
      if (wa > 0.01) { ctx.save(); ctx.globalAlpha *= wa; ctx.strokeStyle = P.cream; ctx.lineWidth = 9; const gap = 2 + 40 * (1 - wa); ctx.setLineDash([60 - gap, gap]); ctx.beginPath(); ctx.arc(CX, CY, R * (1 + 0.04 * (1 - wa)), 0, TAU); ctx.stroke(); ctx.restore(); }
      // {b} ánh sáng đang bay về phía ta
      alpha(k, pb, () => {
        for (let i = 0; i < 26; i++) {
          const th = i / 26 * TAU + 0.13 * (i % 3), u = 1 - ((k.t * 0.22 + k.rand(i + 9100)) % 1), x = CX + Math.cos(th) * u * R, y = CY + Math.sin(th) * u * R;
          const tx = CX + Math.cos(th) * Math.min(1, u + 0.12) * R, ty = CY + Math.sin(th) * Math.min(1, u + 0.12) * R;
          const lg = ctx.createLinearGradient(tx, ty, x, y); lg.addColorStop(0, 'rgba(255,240,200,0)'); lg.addColorStop(1, 'rgba(255,240,200,0.8)');
          ctx.save(); ctx.strokeStyle = lg; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke(); ctx.restore();
          k.dot(x, y, 3, '#FFF6DC', 0.9 * Math.min(1, u * 4));
        }
      });
      // ta ở giữa
      glow(k, CX, CY, 34, '255,211,78', 0.9); k.dot(CX, CY, 7, '#FFF3C4', 1);
      label(k, 'TA', CX, CY + 58, null, { p: k.at('a', 0.6), size: 44, color: P.gold });
      // {c} dấu hỏi trong sương
      [[330, 260], [1610, 250], [250, 820], [1680, 830], [1790, 540], [140, 540]].forEach(([x, y], i) => {
        const p = k.at(k.cue('c', 0.6 + i * 0.35), 0.8);
        alpha(k, p * (0.55 + 0.2 * Math.sin(k.t * 0.9 + i)), () => k.text('?', x, y + 10 * Math.sin(k.t * 0.5 + i * 1.3), { size: 110, font: 'title', color: '#B8B0E0', fx: 'fade', p: 1, outline: P.ink, outlineWidth: 6 }));
      });
    });
    alpha(k, 1 - pc, () => label(k, 'KHÔNG PHẢI MỘT BỨC TƯỜNG', 960, 100, null, { p: k.at(k.cue('a', 0.3), 0.6), size: 58 }));
    bigNum(k, 'CHƯA AI BIẾT', 960, 105, null, { p: k.at(k.cue('c', 3.2), 0.6), size: 84, color: P.gold });
    bigNum(k, 'GIỚI HẠN CỦA ÁNH SÁNG ĐÃ KỊP TỚI', 960, 1000, null, { p: k.at(k.cue('b', 0.5), 0.5), size: 60, color: P.cream, maxWidth: 1700 });
    chip(k, 'MINH HOẠ', 60, 70, MP);
  },
};

// ================= s27: hạt cát quay lại → Webb Deep Field =================
const DF = { zoom: [1.06, 1.17], pan: [[0.5, 0.42], [0.53, 0.43]] };
const DF_GAL = [[2150, 986, 52], [1300, 1310, 70], [1470, 680, 58], [1786, 1454, 50], [700, 1360, 46]];   // toạ độ px trong ảnh deep-field (đã mở ảnh soát: thiên hà, không phải sao có gai)
export const s27 = {
  sfx: [['sparkle', 'a', 0.15], ['whoosh', 'c', 0.2], ['chime', 'd', 0.15]],
  draw(k) {
    const { ctx } = k;
    const pc = k.at('c', 1.6, 'inOut'), pd = k.at('d', 0.6);
    const [GX, GY] = G0;   // đúng điểm kẹp hạt cát ở khung 0 của s01
    // {a} nền + bàn tay + hạt cát y hệt khung mở đầu s01 (tay nhô lên nhẹ rồi đứng đúng chỗ cũ; rút xuống như s01 khi mảnh trời mở ra)
    s01Sky(k, 1 - pc);
    const rise = easeOut(k.at(0, 1.3)), wd = pc;
    const hx = GX - 300 * wd, hy = GY + 90 * (1 - rise) + 640 * wd;
    hand1(k, hx, hy, 1, rise * (1 - wd * 0.3));
    grain1(k, hx, hy, 11, rise * (1 - pc), 1 + 0.25 * Math.sin((k.gt ?? 0) * 2.2));
    // {b} mảnh trời cỡ hạt cát · Webb 2022 · 12,5 giờ
    const pb = k.at('b', 0.8);
    alpha(k, pb * (1 - k.at('c', 0.45)), () => {
      const hs = lerp(130, 58, k.at(k.cue('b', 0.4), 1.0, 'inOut')), L = 22;
      ctx.save(); ctx.strokeStyle = P.gold; ctx.lineWidth = 4; ctx.lineCap = 'round';
      for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ctx.beginPath(); ctx.moveTo(GX + dx * hs, GY + dy * (hs - L)); ctx.lineTo(GX + dx * hs, GY + dy * hs); ctx.lineTo(GX + dx * (hs - L), GY + dy * hs); ctx.stroke(); }
      ctx.restore();
      label(k, 'MẢNH TRỜI CỠ HẠT CÁT', GX + 420, GY, null, { p: k.at(k.cue('b', 2.4), 0.6), size: 54, maxWidth: 700 });
    });
    chipC(k, 'JAMES WEBB · 2022 · 12,5 GIỜ', 960, 175, { bg: P.gold, color: P.ink, size: 38, p: k.at(k.cue('b', 0.3), 0.6) * (1 - pc) });
    // {c} mảnh trời sau hạt cát mở thành ảnh Deep Field toàn khung
    const kp = kpFrom(k, 'c'), half = lerp(30, 1250, pc);
    if (pc > 0.001) {
      ctx.save(); ctx.beginPath(); ctx.rect(GX - half, GY - half * 0.75, half * 2, half * 1.5); ctx.clip();
      k.photo('deep-field', 0, 0, W, H, { ...DF, kp, credit: false });
      ctx.restore();
      alpha(k, 1 - pc, () => { ctx.save(); ctx.strokeStyle = P.gold; ctx.lineWidth = 4; ctx.strokeRect(GX - half, GY - half * 0.75, half * 2, half * 1.5); ctx.restore(); });
    }
    // {d} mỗi đốm = một thiên hà
    DF_GAL.forEach(([ix, iy, r], i) => {
      const [x, y] = photoPt(k, 'deep-field', [0, 0, W, H], { ...DF, kp }, ix, iy);
      ring(k, x, y, r, { p: k.at(k.cue('d', 0.3 + i * 0.45), 0.6), color: P.gold, width: 3.5 });
    });
    band(k, 860, 0.75 * pd);
    bigNum(k, 'MỖI ĐỐM = 1 THIÊN HÀ', 960, 990, null, { p: k.at(k.cue('d', 0.8), 0.5), size: 72, color: P.gold });
    label(k, 'HÀNG TỶ NGÔI SAO MỖI ĐỐM', 960, 905, null, { p: k.at(k.cue('d', 3.6), 0.6), size: 40, color: P.cream });
    chapterTag(k, 'Kết: hạt cát quay lại');
    chip(k, 'NASA · ESA · CSA · STScI', 60, 118, { ...SRC, p: pc });
  },
};

// ================= s28: cát trên mọi bãi biển vs sao trong vũ trụ =================
function sandPile(k, x, y, w, h, a = 1) {
  if (a <= 0.002) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(x - w / 2, y);
  ctx.bezierCurveTo(x - w * 0.3, y - h * 0.4, x - w * 0.16, y - h, x, y - h); ctx.bezierCurveTo(x + w * 0.16, y - h, x + w * 0.3, y - h * 0.4, x + w / 2, y); ctx.closePath();
  const g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, '#F3CF7A'); g.addColorStop(1, '#B98A3A');
  ctx.fillStyle = g; ctx.fill(); ctx.clip();
  for (let i = 0; i < 160; i++) { const px = x + (k.rand(i + 7100) - 0.5) * w, py = y - k.rand(i + 7300) * h; ctx.fillStyle = i % 3 ? 'rgba(120,80,30,0.35)' : 'rgba(255,245,210,0.55)'; ctx.fillRect(px, py, 3, 3); }
  ctx.restore();
}
function starPile(k, x, y, w, h, a = 1) {
  if (a <= 0.002) return; const { ctx } = k;
  glow(k, x, y - h * 0.45, w * 0.62, '170,190,255', 0.6 * a);
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; const base = ctx.globalAlpha;
  for (let i = 0; i < 320; i++) {
    const u = k.rand(i + 7600) - 0.5, top = 1 - Math.pow(Math.abs(u) * 2, 1.6), px = x + u * w, py = y - 4 - k.rand(i + 7800) * h * top;
    const tw = 0.6 + 0.4 * Math.sin(k.t * (1 + k.rand(i + 7900) * 2) + i);
    ctx.globalAlpha = base * tw * (0.55 + 0.45 * k.rand(i + 8000)); ctx.fillStyle = i % 4 ? '#E8EEFF' : '#FFE2B0';
    ctx.beginPath(); ctx.arc(px, py, 1.4 + 2.6 * k.rand(i + 8050), 0, TAU); ctx.fill();
  }
  ctx.restore();
}
export const s28 = {
  sfx: [['slideDown', 'b', 0.15], ['whoosh', 'c', 0.12], ['sparkle', 'd', 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 150 });
    const pb = k.at('b', 0.9), pc = k.at('c', 0.8), pd = k.at('d', 1.4, 'inOut');
    // {a} bãi biển
    alpha(k, 1 - pb, () => k.photo('bai-bien', 0, 0, W, H, { zoom: [1.0, 1.12], pan: [[0.45, 0.55], [0.55, 0.6]], kp: kpFrom(k, 0, k.cue('b') + 1) }));
    // {b} cân đĩa: cát vs sao, nghiêng nhẹ về phía sao
    alpha(k, pb * (1 - pc), () => {
      const t0 = k.cue('b', 5.6), ti = 0.32 * k.at(t0, 2.2, 'inOut') + (k.t > t0 ? 0.06 * Math.sin((k.t - t0) * 3) * Math.exp(-(k.t - t0) * 0.7) : 0) + 0.01 * Math.sin(k.t * 0.8);
      const pans = balance(k, 960, 930, 980, ti);
      sandPile(k, pans.left[0], pans.left[1] - 5, 290, 120, k.at(k.cue('b', 0.4), 0.6));
      starPile(k, pans.right[0], pans.right[1] - 5, 290, 130, k.at(k.cue('b', 3.4), 0.6));
      const pl = k.at(k.cue('b', 0.4), 0.6), pr = k.at(k.cue('b', 3.4), 0.6);
      label(k, 'MỌI HẠT CÁT', 470, 185, null, { p: pl, size: 52 });
      label(k, 'TRÊN MỌI BÃI BIỂN', 470, 248, null, { p: pl, size: 52 });
      label(k, 'SỐ SAO TRONG VŨ TRỤ', 1450, 185, null, { p: pr, size: 52, color: P.gold });
      label(k, 'QUAN SÁT ĐƯỢC', 1450, 248, null, { p: pr, size: 52, color: P.gold });
      chipC(k, 'ƯỚC TÍNH', 960, 1005, { ...MP, size: 32 });
    });
    // {c} một nắm cát — {d} từ mỗi hạt một đốm sao bay lên
    const shift = 600 * pd;
    alpha(k, pc, () => {
      ctx.save(); ctx.beginPath(); ctx.rect(0, shift, W, H - shift); ctx.clip();
      k.photo('cat-gobi', 0, shift, W, H, { zoom: [1.0, 1.15], pan: [[0.5, 0.5], [0.46, 0.44]], kp: kpFrom(k, 'c'), credit: false });
      ctx.restore();
      const g = ctx.createLinearGradient(0, shift - 60, 0, shift + 60); g.addColorStop(0, 'rgba(11,16,38,0)'); g.addColorStop(0.5, 'rgba(11,16,38,0.6)'); g.addColorStop(1, 'rgba(11,16,38,0)');
      ctx.fillStyle = g; ctx.fillRect(0, shift - 60, W, 120);
    });
    credit(k, 'cat-gobi', pc);
    label(k, 'MỘT NẮM CÁT', 960, 120, null, { p: k.at(k.cue('c', 0.4), 0.6) * (1 - pd), size: 60 });
    const t1 = k.cue('d', 0.7);
    for (let i = 0; i < 54; i++) {
      const u = easeOut(clamp01((k.t - t1 - i * 0.04) / 1.5)); if (u <= 0) continue;
      const x0 = 120 + 1680 * k.rand(i + 9400), y0 = shift + 90 + 320 * k.rand(i + 9500), x1 = x0 + (k.rand(i + 9600) - 0.5) * 160, y1 = 220 + 330 * k.rand(i + 9700);
      const x = lerp(x0, x1, u), y = lerp(y0, y1, u), tw = 0.75 + 0.25 * Math.sin(k.t * 2 + i);
      if (u < 1) { ctx.save(); ctx.strokeStyle = `rgba(255,225,160,${0.5 * (1 - u)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + (x - x0) * 0.6, y0 + (y - y0) * 0.6); ctx.lineTo(x, y); ctx.stroke(); ctx.restore(); }
      glow(k, x, y, 16 + 10 * u, u < 0.6 ? '255,211,120' : '210,225,255', 0.8 * tw);
      k.dot(x, y, 2.6, '#FFFFFF', tw);
    }
    bigNum(k, 'MỖI HẠT CÁT ↔ ÍT NHẤT 1 MẶT TRỜI', 960, 120, null, { p: k.at(k.cue('d', 1.6), 0.5), size: 68, color: P.gold, maxWidth: 1760 });
  },
};

// ================= s29: Chấm Xanh Nhạt (lặng) =================
const PB = { zoom: [1.0, 1.32], pan: [[0.6, 0.56], [0.74, 0.56]] };
const EARTH_PX = [345.0, 344.5];   // chấm Trái Đất trong ảnh 454×614 (đo độ sáng cục bộ: điểm sáng nhất x=344–345, y=343–344)
export const s29 = {
  sfx: [['chime', 'e', 0.12]],
  draw(k) {
    const { ctx } = k;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    const fa = k.at(0, 1.4);
    ctx.save(); ctx.imageSmoothingQuality = 'high';
    k.photo('cham-xanh', 0, 0, W, H, { ...PB, p: fa, credit: false });
    ctx.restore();
    const [ex, ey] = photoPt(k, 'cham-xanh', [0, 0, W, H], PB, ...EARTH_PX);
    const pb = k.at(k.cue('b', 1.0), 1.2);
    ring(k, ex, ey, 40 + 2 * Math.sin(k.t * 1.1), { p: pb, color: 'rgba(245,241,230,0.95)', width: 3 });
    leader(k, ex - 30, ey + 30, ex - 120, ey + 120, k.at('c', 0.6));
    label(k, 'TRÁI ĐẤT', ex - 125, ey + 150, null, { p: k.at(k.cue('c', 0.2), 0.6), size: 56, align: 'right' });
    chip(k, 'VOYAGER 1 · 1990 · ~6 TỶ KM', 60, 70, { ...SRC, size: 30, p: k.at(k.cue('a', 0.6), 0.6) });
    alpha(k, 1 - k.at(k.cue('e', -0.6), 0.6), () => label(k, 'CARL SAGAN: “CHẤM XANH NHẠT”', 80, 1000, null, { p: k.at(k.cue('c', 1.6), 0.8), size: 44, align: 'left', color: '#CFE3FF' }));
    bigNum(k, 'MỘT HẠT BỤI XANH', 960, 900, null, { p: k.at(k.cue('e', 0.1), 0.8), size: 112, color: P.cream, fx: 'fade' });
  },
};

// ================= s30: chọn A hay B =================
export const s30 = {
  sfx: [['whoosh', 'b', 0.12], ['whoosh', 'c', 0.12], ['chime', 'd', 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 130 });
    const pb = k.at('b', 0.8), pc = k.at('c', 0.8), pd = k.at('d', 0.8);
    const L = [60, 240, 840, 540], Rr = [1020, 240, 840, 540];
    const hiA = 0.45 + 0.55 * pb, hiB = 0.45 + 0.55 * pc;
    const panel = (r, a, fn) => alpha(k, a, () => {
      ctx.save(); ctx.beginPath(); ctx.roundRect(...r, 18); ctx.fillStyle = 'rgba(3,5,12,0.55)'; ctx.fill(); ctx.clip(); fn(); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(...r, 18); ctx.stroke(); ctx.restore();
    });
    // A: bay theo Voyager ra rìa hệ Mặt Trời
    panel(L, k.at('a', 0.6) * hiA, () => {
      const sx = 790, sy = 700;
      ctx.save(); ctx.strokeStyle = 'rgba(160,190,240,0.22)'; ctx.lineWidth = 2;
      for (const r of [50, 95, 150, 230]) { ctx.beginPath(); ctx.ellipse(sx, sy, r, r * 0.42, -0.15, 0, TAU); ctx.stroke(); }
      ctx.restore();
      glow(k, sx, sy, 34, '255,225,150', 0.95); k.dot(sx, sy, 5, '#FFF6D8', 1);
      const u = clamp01(k.t / k.d), vx = lerp(470, 330, u), vy = lerp(480, 400, u);
      ctx.save(); ctx.strokeStyle = 'rgba(255,211,78,0.55)'; ctx.lineWidth = 3; ctx.setLineDash([10, 12]); ctx.lineDashOffset = k.t * 30;
      ctx.beginPath(); ctx.moveTo(sx - 30, sy - 12); ctx.quadraticCurveTo(620, 640, vx + 60, vy + 40); ctx.stroke(); ctx.restore();
      voyager(k, vx, vy, 300, { rot: -0.15 + 0.02 * Math.sin(k.t * 0.6) });
    });
    // B: đứng ở rìa Ngân Hà nhìn lại
    panel(Rr, k.at('a', 0.6) * hiB, () => {
      milkyWay(k, 1440, 520, 900, { tilt: 0.5, rot: 0.6 + 0.025 * k.t, blur: 0.0085 });
    });
    bigNum(k, 'A', 480, 140, null, { p: k.at('b', 0.5), size: 120, color: P.gold });
    bigNum(k, 'B', 1440, 140, null, { p: k.at('c', 0.5), size: 120, color: P.gold });
    const pa2 = k.at(k.cue('b', 0.2), 0.6), pb2 = k.at(k.cue('c', 0.2), 0.6);
    label(k, 'BAY THEO VOYAGER', 480, 838, null, { p: pa2, size: 50 });
    label(k, 'RA RÌA HỆ MẶT TRỜI', 480, 900, null, { p: pa2, size: 50 });
    label(k, 'ĐỨNG Ở RÌA NGÂN HÀ', 1440, 838, null, { p: pb2, size: 50 });
    label(k, 'NHÌN LẠI', 1440, 900, null, { p: pb2, size: 50 });
    bigNum(k, 'VIẾT A HAY B Ở BÌNH LUẬN', 960, 1005, null, { p: k.at(k.cue('d', 0.2), 0.5), size: 66, color: P.gold });
    chip(k, 'MINH HOẠ', 60, 70, { ...MP, p: Math.max(pb, pc) });
  },
};

// ================= s31: tập sau — kẻ săn mồi =================
export const s31 = {
  sfx: [['whoosh', 'a', 0.25], ['chime', 'b', 0.15], ['whoosh', 'c', 0.12], ['whoosh', ['c', 3.2], 0.12]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 160 });
    const pc = k.at('c', 0.8), tc2 = k.cue('c', 3.2);
    // {a} lùi nhanh từ vũ trụ về Trái Đất
    const q = k.at('a', 2.4, 'in'), v = Math.sin(Math.PI * clamp01(k.t / (k.cue('a') + 2.6)));
    alpha(k, 1 - pc, () => {
      warp(k, 960, 450, v, k.t * 0.2 + 2 * q);
      const r = lerp(4, 250, q) * (1 + 0.01 * Math.max(0, k.t - 3)), ey = 450;
      glow(k, 960, ey, r * 1.35, '90,160,255', 0.35 * Math.min(1, q * 3));
      roundPhoto(k, 'trai-dat-that', 960, ey, Math.max(2, r), 0.86, { zoom: [1, 1.05] });
      bigNum(k, 'NHỮNG KẺ SĂN MỒI ĐÁNG SỢ NHẤT TỪNG TỒN TẠI', 960, 860, null, { p: k.at(k.cue('b', 1.4), 0.6), size: 74, color: P.gold, maxWidth: 1500 });
    });
    // {c} Megalodon — rồi con muỗi
    const p1 = k.at('c', 0.7), p2 = k.at(tc2, 0.7);
    k.photo('rang-megalodon', 110, 210, 800, 520, { p: p1, zoom: [1.0, 1.1], pan: [[0.45, 0.5], [0.5, 0.52]], kp: kpFrom(k, 'c'), radius: 14, border: ['rgba(245,241,230,0.85)', 4] });
    const q1 = k.at(k.cue('c', 0.6), 0.6), q2 = k.at(tc2 + 0.5, 0.6);
    label(k, 'CÚ CẮN MẠNH GẤP', 510, 790, null, { p: q1, size: 52 });
    label(k, 'NHIỀU LẦN T. REX', 510, 852, null, { p: q1, size: 52 });
    k.photo('muoi', 1010, 210, 800, 520, { p: p2, zoom: [1.0, 1.12], pan: [[0.5, 0.5], [0.42, 0.45]], kp: kpFrom(k, tc2), radius: 14, border: ['rgba(245,241,230,0.85)', 4] });
    label(k, 'GIẾT NHIỀU NGƯỜI NHẤT', 1410, 790, null, { p: q2, size: 52, color: '#FF9A80' });
    label(k, 'MỖI NĂM', 1410, 852, null, { p: q2, size: 52, color: '#FF9A80' });
    label(k, 'BÉ BẰNG HẠT GẠO', 1410, 925, null, { p: k.at(tc2 + 2.0, 0.6), size: 46, color: P.gold });
    label(k, 'TẬP SAU', 960, 105, null, { p: k.at(k.cue('a', 1.4), 0.6), size: 60, color: P.gold });
    chipC(k, 'ĐĂNG KÝ ĐỂ KHÔNG BỎ LỠ', 960, 1005, { bg: 'rgba(245,241,230,0.85)', color: P.ink, size: 30, p: k.at(k.cue('d', 0.2), 0.6) });
  },
};
