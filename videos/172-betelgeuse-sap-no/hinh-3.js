// Hình phần 3 — s21…s31 (cuối chương 4, chương 5 "Ngôi sao giấu mặt", kết). Lời ở video.js (chế độ song song).
import { W, H, SRC, MP, sky, roundPhoto, stage, lerp, clamp01 } from './chung.js';
import { P, chip, bigNum, label, chapterTag, human, scaleBar } from '/channel/hat-bui-xanh.js';
import '/engine/gl3d.js';
import '/channel/hat-bui-xanh-3d.js';

const TAU = Math.PI * 2;

// ---------- hàm phụ (chép từ 154/hinh-3.js + mới) ----------
const easeIO = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
function alpha(k, a, fn) { if (a <= 0.002) return; k.ctx.save(); k.ctx.globalAlpha *= Math.min(1, a); fn(); k.ctx.restore(); }
function glow(k, x, y, r, rgb, a = 1, add = true) {
  if (a <= 0.002 || r <= 0) return; const { ctx } = k; const A = Math.min(1, a);
  ctx.save(); if (add) ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${A})`); g.addColorStop(0.3, `rgba(${rgb},${0.4 * A})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}
function disk(k, x, y, r, c0, c1, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0.002 || r <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.05, x, y, r); g.addColorStop(0, c0); g.addColorStop(1, c1);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}
function ring(k, x, y, r, o = {}) {
  const p = o.p ?? 1; if (p <= 0 || r <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.lineCap = 'round'; if (o.dash) ctx.setLineDash(o.dash);
  const a0 = -Math.PI / 2, a1 = a0 + TAU * Math.min(1, p);
  if (o.halo) { ctx.strokeStyle = 'rgba(14,26,43,0.6)'; ctx.lineWidth = (o.width ?? 4) + 4; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); }
  ctx.strokeStyle = o.color ?? P.gold; ctx.lineWidth = o.width ?? 4; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke();
  ctx.restore();
}
function arrow(k, x1, y1, x2, y2, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return; const { ctx } = k;
  const x = lerp(x1, x2, p), y = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1), hs = o.head ?? 18;
  ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.strokeStyle = ctx.fillStyle = o.color ?? P.cream; ctx.lineWidth = o.width ?? 4; ctx.lineCap = 'round';
  if (o.dash) { ctx.setLineDash(o.dash); ctx.lineDashOffset = o.dashOff ?? 0; }
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x - Math.cos(a) * hs * 0.6, y - Math.sin(a) * hs * 0.6); ctx.stroke();
  ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineTo(x - Math.cos(a - 0.45) * hs, y - Math.sin(a - 0.45) * hs); ctx.lineTo(x - Math.cos(a + 0.45) * hs, y - Math.sin(a + 0.45) * hs);
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function leader(k, x1, y1, x2, y2, p, color = 'rgba(245,241,230,0.85)') {
  if (p <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= Math.min(1, p * 1.5); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, p), lerp(y1, y2, p)); ctx.stroke();
  ctx.beginPath(); ctx.arc(x1, y1, 5, 0, TAU); ctx.fill(); ctx.restore();
}
function cross(k, x, y, s, p) {
  if (p <= 0) return; const { ctx } = k, h = s / 2, p1 = clamp01(p * 2), p2 = clamp01(p * 2 - 1);
  ctx.save(); ctx.lineCap = 'round';
  for (const [c, w] of [['rgba(14,26,43,0.8)', 22], [P.red, 13]]) {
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
// Phóng to/thu nhỏ quanh điểm (cx, cy).
function zoomAt(k, cx, cy, s, fn) { const { ctx } = k; ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy); fn(); ctx.restore(); }
// Sao khổng lồ đỏ 2D (ô đối lưu trôi chậm); o.cut 0..1 mở mặt cắt hình quạt (các lớp như củ hành).
function giant2d(k, x, y, R, o = {}) {
  const { ctx } = k, t = k.gt ?? 0;
  glow(k, x, y, R * 1.4, '255,80,40', 0.3 * (o.halo ?? 1));
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.clip();
  let g = ctx.createRadialGradient(x - R * 0.25, y - R * 0.25, R * 0.05, x, y, R);
  g.addColorStop(0, '#FFA45A'); g.addColorStop(0.55, '#E8602C'); g.addColorStop(0.9, '#B23A1A'); g.addColorStop(1, '#7E2012');
  ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
  for (let i = 0; i < 34; i++) {
    const a = k.rand(i + 500) * TAU + t * 0.008, d = Math.sqrt(k.rand(i + 530)) * R * 0.95, cr = R * (0.1 + 0.12 * k.rand(i + 560));
    const cx = x + Math.cos(a) * d, cy = y + Math.sin(a) * d, pu = 0.5 + 0.5 * Math.sin(t * (0.25 + 0.35 * k.rand(i + 590)) + i * 1.7);
    const c = i % 3 === 0 ? '90,15,5' : '255,190,110', gg = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
    gg.addColorStop(0, `rgba(${c},${(i % 3 === 0 ? 0.25 : 0.28) * pu})`); gg.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = gg; ctx.fillRect(cx - cr, cy - cr, 2 * cr, 2 * cr);
  }
  ctx.restore();
  const cut = o.cut ?? 0;
  if (cut <= 0.002) return;
  const a0 = -Math.PI * 0.62, a1 = a0 + Math.PI * 0.7 * cut;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R + 1, a0, a1); ctx.closePath(); ctx.clip();
  g = ctx.createRadialGradient(x, y, 0, x, y, R);
  g.addColorStop(0, '#FFF6E0'); g.addColorStop(0.08, '#FFE7A8'); g.addColorStop(0.11, '#FFC24A'); g.addColorStop(0.17, '#FF8A3A'); g.addColorStop(0.5, '#B83A1C'); g.addColorStop(1, '#5A140B');
  ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
  ctx.strokeStyle = 'rgba(255,230,190,0.35)'; ctx.lineWidth = 2; ctx.setLineDash([8, 8]);
  for (const f of [0.11, 0.17, 0.3, 0.5, 0.72]) { ctx.beginPath(); ctx.arc(x, y, R * f, 0, TAU); ctx.stroke(); }
  ctx.setLineDash([]); ctx.restore();
  alpha(k, Math.min(1, cut * 2), () => {
    const cr = R * 0.065;
    glow(k, x, y, cr * 3, '255,235,190', 0.25 + 0.45 * (o.heat ?? 0) * (0.8 + 0.2 * Math.sin(k.t * 3)));
    disk(k, x, y, cr, '#FFFFFF', '#FFE7A8');
  });
  ctx.save(); ctx.globalAlpha *= Math.min(1, cut * 3); ctx.strokeStyle = 'rgba(245,241,230,0.75)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + Math.cos(a0) * R, y + Math.sin(a0) * R); ctx.lineTo(x, y); ctx.lineTo(x + Math.cos(a1) * R, y + Math.sin(a1) * R); ctx.stroke();
  ctx.restore();
}
// Ngôi sao nhỏ xanh trắng (bạn đồng hành).
function blueStar(k, x, y, r, a = 1) {
  alpha(k, a, () => {
    glow(k, x, y, r * 4.5 * (0.94 + 0.06 * Math.sin(k.t * 2.3)), '160,200,255', 0.6);
    disk(k, x, y, r, '#FFFFFF', '#A9C4F5');
  });
}
// Sao khổng lồ + sao nhỏ trên quỹ đạo elip (che khuất đúng trước/sau).
function binary(k, x, y, R, rx, ry, th, o = {}) {
  const { ctx } = k, sx = x + Math.cos(th) * rx, sy = y + Math.sin(th) * ry, back = Math.sin(th) < 0, sr = o.sr ?? 16, oa = o.orbit ?? 0.35;
  const arc = (a0, a1) => { if (oa <= 0) return; ctx.save(); ctx.strokeStyle = `rgba(160,200,255,${oa})`; ctx.lineWidth = 2.5; ctx.setLineDash([10, 12]); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, a0, a1); ctx.stroke(); ctx.restore(); };
  arc(Math.PI, TAU);
  if (back) blueStar(k, sx, sy, sr, o.sa ?? 1);
  if (!o.noGiant) giant2d(k, x, y, R);
  arc(0, Math.PI);
  if (!back) blueStar(k, sx, sy, sr, o.sa ?? 1);
  return [sx, sy];
}
// Vùng khí loãng mờ quanh sao khổng lồ (có các đám khí trôi).
function gasHalo(k, x, y, r, a) {
  if (a <= 0.002) return; const { ctx } = k, t = k.gt ?? 0;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r);
  g.addColorStop(0, 'rgba(230,110,70,0.32)'); g.addColorStop(0.6, 'rgba(200,90,70,0.13)'); g.addColorStop(1, 'rgba(180,80,70,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  for (let i = 0; i < 16; i++) {
    const an = k.rand(i + 3100) * TAU + t * 0.04 * (i % 2 ? 1 : -1), d = r * (0.45 + 0.4 * k.rand(i + 3130)), br = r * (0.15 + 0.12 * k.rand(i + 3160));
    const bx = x + Math.cos(an) * d, by = y + Math.sin(an) * d * 0.9, gg = ctx.createRadialGradient(bx, by, 0, bx, by, br);
    gg.addColorStop(0, 'rgba(240,140,90,0.12)'); gg.addColorStop(1, 'rgba(240,140,90,0)');
    ctx.fillStyle = gg; ctx.fillRect(bx - br, by - br, 2 * br, 2 * br);
  }
  ctx.restore();
}
// Ảnh tinh vân nền đen cộng sáng (nền đen tan vào trời sao, không thấy mép khung).
function softPhoto(k, name, x, y, r, a, zoom = [1.0, 1.08]) {
  if (a <= 0.002 || r <= 1) return; const { ctx } = k;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= Math.min(1, a);
  k.photo(name, x - r, y - r, 2 * r, 2 * r, { zoom, credit: false });
  ctx.restore();
}
// Hai luồng tia gamma từ hai cực (minh hoạ), nghiêng góc ang so với phương đứng.
function jets(k, x, y, len, ang, p) {
  if (p <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const dir of [-1, 1]) {
    const dx = Math.sin(ang) * dir, dy = -Math.cos(ang) * dir, L = len * p, ex = x + dx * L, ey = y + dy * L, nx = -dy, ny = dx, w = 0.1 * L;
    const g = ctx.createLinearGradient(x, y, ex, ey);
    g.addColorStop(0, 'rgba(210,180,255,0.95)'); g.addColorStop(0.5, 'rgba(160,140,255,0.45)'); g.addColorStop(1, 'rgba(120,120,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + nx * 6, y + ny * 6); ctx.lineTo(ex + nx * w, ey + ny * w); ctx.lineTo(ex - nx * w, ey - ny * w); ctx.lineTo(x - nx * 6, y - ny * 6); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 7; i++) { const u = (k.t * 0.9 + i / 7) % 1; if (u > p) continue; k.dot(x + dx * len * u, y + dy * len * u, 7 - 4 * u, '#F0E6FF', (1 - u) * 0.9); }
  }
  ctx.restore();
}
// Sao đặc nhỏ quay rất nhanh (kinh tuyến chạy).
function spinStar(k, x, y, r, a = 1) {
  alpha(k, a, () => {
    const { ctx } = k;
    glow(k, x, y, r * 4, '170,200,255', 0.7);
    disk(k, x, y, r, '#FFFFFF', '#9DB8F2');
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.strokeStyle = 'rgba(60,90,170,0.45)'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) { const ph = k.t * 5 + i * Math.PI / 3; ctx.beginPath(); ctx.ellipse(x, y, Math.abs(Math.cos(ph)) * r, r, 0, 0, TAU); ctx.stroke(); }
    ctx.restore();
    // mũi tên quay
    const a0 = k.t * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.75)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, r * 2, r * 0.6, 0, a0, a0 + 2.2); ctx.stroke(); ctx.restore();
  });
}
// Đường sức từ lưỡng cực quanh sao neutron (trục quay chậm).
function nsField(k, x, y, R, p) {
  if (p <= 0) return; const { ctx } = k, phi = 0.35 + k.t * 0.35;
  ctx.save(); ctx.globalAlpha *= p; ctx.strokeStyle = 'rgba(150,200,255,0.55)'; ctx.lineWidth = 2.5;
  for (const L of [1.5, 1.9, 2.35]) for (const side of [-1, 1]) {
    ctx.beginPath(); let first = true;
    for (let i = 0; i <= 60; i++) {
      const th = 0.05 + (Math.PI - 0.1) * i / 60, rr = L * R * Math.sin(th) ** 2;
      if (rr < R) { first = true; continue; }
      const lx = side * rr * Math.sin(th), ly = rr * Math.cos(th), px = x + lx * Math.cos(phi) - ly * Math.sin(phi), py = y + lx * Math.sin(phi) + ly * Math.cos(phi);
      if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// Bản đồ thành phố cách điệu trong vòng tròn bán kính R.
function cityMap(k, x, y, R, p) {
  if (p <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= p;
  ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fillStyle = '#16243A'; ctx.fill(); ctx.save(); ctx.clip();
  const n = 9, s = 2 * R / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { ctx.fillStyle = `rgba(200,215,235,${0.1 + 0.2 * k.rand(i * 17 + j + 3300)})`; ctx.fillRect(x - R + i * s + 5, y - R + j * s + 5, s - 10, s - 10); }
  ctx.strokeStyle = 'rgba(90,160,230,0.9)'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - R, y - R * 0.4); ctx.bezierCurveTo(x - R * 0.3, y - R * 0.1, x + R * 0.1, y + R * 0.6, x + R, y + R * 0.3); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,211,78,0.75)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x - R, y + R * 0.5); ctx.lineTo(x + R, y - R * 0.3); ctx.stroke();
  for (let i = 0; i < 6; i++) { const u = (k.t * 0.12 + i / 6) % 1; k.dot(lerp(x - R, x + R, u), lerp(y + R * 0.5, y - R * 0.3, u), 5, '#FFF3C4', 0.9); }
  ctx.restore();
  ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.stroke();
  ctx.restore();
}
// Ô ảnh chụp nhanh bị khí quyển làm nhoè (đốm loạn đổi 12 lần/giây).
function speckle(k, x, y, w, h, i, a) {
  if (a <= 0.002) return; const { ctx } = k, fr = Math.floor(k.t * 12);
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#05070E'; ctx.fillRect(x, y, w, h);
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const cx = x + w / 2, cy = y + h / 2, s = Math.min(w, h);
  for (let j = 0; j < 8; j++) {
    const r1 = k.rand(i * 131 + j * 7 + fr * 977), r2 = k.rand(i * 57 + j * 13 + fr * 331), r3 = k.rand(i * 11 + j * 29 + fr * 71);
    glow(k, cx + (r1 - 0.5) * s * 0.5, cy + (r2 - 0.5) * s * 0.5, s * (0.08 + 0.12 * r3), '255,200,150', 0.55);
  }
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(245,241,230,0.4)'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.restore();
}
// Thiên hà xoắn bằng chấm (đĩa nghiêng, lõi sáng).
function galaxy(k, x, y, r, p) {
  if (p <= 0) return; const { ctx } = k, sz = r / 560;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y); ctx.scale(1, 0.42);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(255,225,190,${0.55 * p})`); g.addColorStop(0.25, `rgba(200,180,230,${0.22 * p})`); g.addColorStop(1, 'rgba(120,140,220,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.restore();
  glow(k, x, y, r * 0.3, '255,230,190', 0.8 * p);
  for (let i = 0; i < 900; i++) {
    const d = Math.pow(k.rand(i + 2400), 0.8) * r, arm = i % 2;
    const a = arm * Math.PI + d / r * 5 + (k.rand(i + 2500) - 0.5) * (0.5 + 0.6 * (1 - d / r)) + (k.gt ?? 0) * 0.05;
    k.dot(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.42, Math.max(0.5, (1 + 2.2 * k.rand(i + 2600)) * sz), i % 4 ? '#FFF1DC' : '#BFD4FF', p * (0.3 + 0.6 * k.rand(i + 2700)));
  }
}
// Mạng vũ trụ: các nút sáng nối bằng sợi mờ. Nút 0 ở (cx, cy).
function cosmicWeb(k, cx, cy, s, a) {
  if (a <= 0.002) return; const { ctx } = k, t = k.gt ?? 0, N = 46, pts = [];
  for (let i = 0; i < N; i++) {
    const bx = i === 0 ? 0 : (k.rand(i + 5000) - 0.5) * 2600, by = i === 0 ? 0 : (k.rand(i + 5100) - 0.5) * 1500;
    pts.push([cx + (bx + 14 * Math.sin(t * 0.2 + i)) * s, cy + (by + 10 * Math.cos(t * 0.17 + i * 1.3)) * s]);
  }
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
    if (d > 380 * s) continue;
    ctx.strokeStyle = `rgba(140,170,255,${0.32 * (1 - d / (380 * s))})`; ctx.lineWidth = 6 * s;
    ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
  }
  ctx.restore();
  pts.forEach(([x, y], i) => glow(k, x, y, (22 + 30 * k.rand(i + 5200)) * s, '200,190,255', 0.7 * a));
  for (let i = 0; i < 260; i++) {
    const A = pts[i % N], B = pts[(i * 7 + 3) % N], u = k.rand(i + 5300);
    if (Math.hypot(A[0] - B[0], A[1] - B[1]) > 380 * s) continue;
    k.dot(lerp(A[0], B[0], u), lerp(A[1], B[1], u), 1.6, '#DCE4FF', 0.6 * a);
  }
}
// Giọt máu (đỏ trầm) tâm (x, y), cao h.
function drop(k, x, y, h) {
  const { ctx } = k, r = h * 0.38, cy = y + h * 0.12;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x, y - h * 0.55);
  ctx.bezierCurveTo(x + r * 0.35, y - h * 0.25, x + r, cy - r * 0.4, x + r, cy);
  ctx.arc(x, cy, r, 0, Math.PI); ctx.bezierCurveTo(x - r, cy - r * 0.4, x - r * 0.35, y - h * 0.25, x, y - h * 0.55); ctx.closePath();
  const g = ctx.createRadialGradient(x - r * 0.3, cy - r * 0.3, 2, x, cy, r * 1.3); g.addColorStop(0, '#E0473A'); g.addColorStop(1, '#7A1414');
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(x - r * 0.4, cy - r * 0.25, r * 0.13, r * 0.25, 0.4, 0, TAU); ctx.fill();
  ctx.restore();
}
// Khúc xương dài len, tâm (x, y), nghiêng ang.
function bone(k, x, y, len, ang = -0.2) {
  const { ctx } = k, hw = len * 0.08, kr = len * 0.1, L = len / 2 - kr * 0.6;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.beginPath(); ctx.rect(-L, -hw, 2 * L, 2 * hw);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { ctx.moveTo(sx * L + kr, sy * kr * 0.8); ctx.arc(sx * L, sy * kr * 0.8, kr, 0, TAU); }
  ctx.fillStyle = '#EDE3CC'; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#EDE3CC'; ctx.fillRect(-L, -hw + 2, 2 * L, 2 * hw - 4);
  ctx.restore();
}
// Chòm Lạp Hộ (Orion): Betelgeuse vai trên trái. Trả toạ độ các sao.
const ORI = { bet: [-0.9, -1.1, 9, '#FFA46A'], bel: [0.75, -0.95, 6, '#DDE8FF'], mei: [-0.05, -1.45, 4, '#DDE8FF'], aln: [-0.25, 0.05, 5.5, '#DDE8FF'],
  alm: [0, 0, 6, '#DDE8FF'], min: [0.25, -0.07, 5, '#DDE8FF'], sai: [-0.65, 1.15, 5, '#DDE8FF'], rig: [0.85, 1.05, 8, '#CFE0FF'] };
const ORI_L = [['mei', 'bet'], ['mei', 'bel'], ['bet', 'aln'], ['bel', 'min'], ['aln', 'alm'], ['alm', 'min'], ['aln', 'sai'], ['min', 'rig']];
function orion(k, cx, cy, u, o = {}) {
  const { ctx } = k, S = {}, lp = o.lines ?? 1;
  for (const n in ORI) S[n] = [cx + ORI[n][0] * u, cy + ORI[n][1] * u];
  ctx.save(); ctx.strokeStyle = 'rgba(160,190,240,0.45)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  ORI_L.forEach(([a, b], i) => {
    const p = clamp01(lp * ORI_L.length - i); if (p <= 0) return;
    const [x1, y1] = S[a], [x2, y2] = S[b], gap = 16 / Math.hypot(x2 - x1, y2 - y1), s1 = lerp(gap, 1 - gap, p);
    ctx.beginPath(); ctx.moveTo(lerp(x1, x2, gap), lerp(y1, y2, gap)); ctx.lineTo(lerp(x1, x2, s1), lerp(y1, y2, s1)); ctx.stroke();
  });
  ctx.restore();
  glow(k, cx + 0.02 * u, cy + 0.42 * u, 0.12 * u, '255,150,190', 0.3);
  for (const n in ORI) {
    const [x, y] = S[n], m = ORI[n][2], ex = n === 'bet' ? (o.bet ?? 0) : 0;
    const tw = 0.85 + 0.15 * Math.sin((k.gt ?? 0) * (2 + k.rand(m * 13 + n.length)) + m);
    glow(k, x, y, m * (5 + 7 * ex) * tw, n === 'bet' ? '255,140,80' : '190,210,255', 0.6 + 0.4 * ex);
    k.dot(x, y, m * 0.55 * (1 + 0.5 * ex), ORI[n][3], 1);
  }
  return S;
}

// ================= s21: Trái Đất có nguy hiểm không? =================
export const s21 = {
  sfx: [['whoosh', ['b', 3.2], 0.2], ['chime', 'd', 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 120 });
    const tz = Math.max(k.cue('b', 0.8), Math.min(k.cue('b', 3.2), k.cue('c', -2.4)));
    const z = k.at(tz, 1.6, 'inOut');
    const ex = lerp(960, 380, z), ey = lerp(520, 540, z), er = lerp(250, 26, z);
    glow(k, ex, ey, er * 1.6, '110,170,255', 0.35);
    roundPhoto(k, 'trai-dat-that', ex, ey, er, 0.84, { p: k.at(0, 0.8) });
    chip(k, 'NASA · APOLLO 17', 60, 70, SRC);
    // lớp ô-dôn
    const pb = k.at('b', 1);
    ctx.save(); ctx.globalAlpha *= pb; ctx.strokeStyle = 'rgba(120,205,255,0.95)'; ctx.lineWidth = lerp(7, 2.5, z);
    ctx.shadowColor = 'rgba(120,205,255,1)'; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(ex, ey, er * 1.07 + 3, 0, TAU); ctx.stroke(); ctx.restore();
    const po = pb * (1 - z);
    leader(k, ex + er * 0.78, ey - er * 0.78, 1330, 250, po);
    label(k, 'TẦNG Ô-DÔN', 1350, 250, null, { p: po, size: 50, align: 'left', color: '#9FD8FF' });
    // vùng nguy hiểm ~50 năm ánh sáng
    const pd = k.at(tz + 1.2, 1.2), RD = 120;
    alpha(k, pd, () => { ctx.save(); ctx.fillStyle = 'rgba(255,90,70,0.10)'; ctx.beginPath(); ctx.arc(ex, ey, RD, 0, TAU); ctx.fill(); ctx.restore(); });
    ring(k, ex, ey, RD, { p: pd, color: P.red, width: 4, dash: [12, 10] });
    chip(k, 'MINH HOẠ', 60, 116, { ...MP, p: z });
    label(k, 'VÙNG NGUY HIỂM', ex, ey - RD - 44, null, { p: k.at(tz + 1.8, 0.8), size: 40, color: '#FF8C7A' });
    label(k, '~50 NĂM ÁNH SÁNG', ex, ey + RD + 52, null, { p: k.at(tz + 2.2, 0.8), size: 38 });
    // {c} Betelgeuse ở rất xa
    const pc = k.at('c', 1), bx = 1600, by = 540;
    glow(k, bx, by, 110 * (0.95 + 0.05 * Math.sin(k.t * 2.2)) * (1 + 0.6 * k.at('d', 1.5)), '255,130,70', 0.8 * pc);
    disk(k, bx, by, 22, '#FFD2A6', '#E8602C', { alpha: pc });
    label(k, 'BETELGEUSE', bx, by - 120, null, { p: pc, size: 42, color: P.orange });
    const pl = k.at(k.cue('c', 0.4), 1.6, 'inOut');
    arrow(k, ex + RD + 10, by, bx - 40, by, { p: pl, color: 'rgba(245,241,230,0.8)', width: 3, dash: [14, 12], dashOff: -k.t * 30 });
    for (let i = 1; i <= 10; i++) { const tx = ex + RD * i; if (tx > bx - 50) break; alpha(k, clamp01((pl * (bx - ex) - RD * i) / 60), () => { ctx.save(); ctx.strokeStyle = P.gold; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(tx, by - 14); ctx.lineTo(tx, by + 14); ctx.stroke(); ctx.restore(); }); }
    label(k, '~550+ NĂM ÁNH SÁNG', 1010, by - 60, null, { p: k.at(k.cue('c', 1.2), 0.8), size: 42 });
    bigNum(k, 'XA HƠN 10 LẦN', 1010, by + 110, null, { p: k.at(k.cue('c', 1.6), 0.6), size: 66, color: P.gold });
    bigNum(k, 'KHÔNG CÓ GÌ ĐỂ SỢ', W / 2, 900, null, { p: k.at(k.cue('d', 2.0), 0.6), size: 96, color: P.cream });
  },
};

// ================= s21b: tia gamma =================
export const s21b = {
  sfx: [['whoosh', 'b', 0.25]],
  draw(k) {
    sky(k, { n: 120 });
    chip(k, 'MINH HOẠ', 60, 70, MP);
    const pb = k.at('b', 1.4), q = k.at('c', 1.2, 'inOut');
    const sx = lerp(960, 500, q), sy = lerp(540, 460, q), s = lerp(1, 0.72, q);
    jets(k, sx, sy, 560 * s, -0.28, pb);
    spinStar(k, sx, sy, 44 * s, k.at(0, 0.6));
    label(k, 'TIA GAMMA', lerp(1250, 760, q), lerp(250, 170, q), null, { p: pb, size: lerp(56, 44, q), color: '#D8C6FF' });
    label(k, 'CẦN SAO MẤT VỎ, QUAY CỰC NHANH', 500, 930, null, { p: k.at(k.cue('c', 0.6), 0.8), size: 40, maxWidth: 780 });
    // Betelgeuse: to, quay chậm, không có luồng tia
    const pr = k.at(k.cue('c', 3.0), 1.2), gx = 1420, gy = 480;
    alpha(k, pr, () => {
      giant2d(k, gx, gy, 230);
      const { ctx } = k; ctx.save(); ctx.strokeStyle = 'rgba(210,180,255,0.45)'; ctx.lineWidth = 4; ctx.setLineDash([12, 12]);
      ctx.beginPath(); ctx.moveTo(gx, gy - 250); ctx.lineTo(gx, 90); ctx.moveTo(gx, gy + 250); ctx.lineTo(gx, 820); ctx.stroke(); ctx.restore();
    });
    cross(k, gx, 165, 110, k.at(k.cue('c', 4.0), 0.8));
    label(k, 'KHÔNG PHẢI LOẠI ĐÓ', gx, 930, null, { p: k.at(k.cue('c', 4.2), 0.8), size: 46, color: P.orange });
  },
};

// ================= s22: sao neutron + tinh vân mới =================
export const s22 = {
  sfx: [['sparkle', 'a', 0.15], ['whoosh', 'b', 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 110 });
    const q = k.at('b', 1.2, 'inOut');
    alpha(k, 1 - q, () => {
      const pa = k.at('a', 1), nx = 600, ny = 540, R = 170;
      nsField(k, nx, ny, R, pa);
      glow(k, nx, ny, R * 1.9 * (0.95 + 0.05 * Math.sin(k.t * 3)), '150,200,255', 0.55 * pa);
      disk(k, nx, ny, R, '#FFFFFF', '#8FB6F0', { alpha: pa });
      const pm = k.at(k.cue('a', 1.6), 1);
      cityMap(k, 1320, 540, R, pm);
      label(k, 'SAO NEUTRON', nx, 300, null, { p: pa, size: 44, color: '#BFD8FF' });
      label(k, 'MỘT THÀNH PHỐ', 1320, 300, null, { p: pm, size: 44 });
      scaleBar(k, 1150, 1490, 760, '', { p: pm, color: 'rgba(245,241,230,0.6)', width: 3 });
      scaleBar(k, 430, 770, 760, '', { p: pa, color: 'rgba(245,241,230,0.6)', width: 3 });
      label(k, '~20 KM · NẶNG HƠN MẶT TRỜI', W / 2, 880, null, { p: k.at(k.cue('a', 3), 0.8), size: 54, color: P.gold });
      chip(k, 'MINH HOẠ', 60, 70, MP);
    });
    alpha(k, q, () => {
      ctx.fillStyle = 'rgba(3,5,14,0.45)'; ctx.fillRect(0, 0, W, H);
      const S = orion(k, 960, 600, 260);
      const [bx, by] = S.bet, pn = k.at(k.cue('b', 0.6), 4.5, 'inOut');
      softPhoto(k, 'cua', bx, by, lerp(30, 185, pn), 0.95 * pn);
      const pl = k.at(k.cue('b', 2.2), 0.8);
      leader(k, bx - 150, by, 540, by, pl);
      label(k, 'TINH VÂN MỚI', 520, by, null, { p: pl, size: 52, align: 'right', color: P.gold });
      label(k, 'HÀNG NGHÌN NĂM SAU', 520, by + 70, null, { p: k.at(k.cue('b', 3.2), 0.8), size: 34, align: 'right', color: P.mute });
      chip(k, 'MÔ PHỎNG', 60, 70, MP);
      chip(k, 'NASA, ESA · HUBBLE', 60, 116, SRC);
    });
  },
};

// ================= s23: nhịp 6 năm — mở chương 5 =================
export const s23 = {
  sfx: [['whoosh', 'c', 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 100 });
    chapterTag(k, 'NGÔI SAO GIẤU MẶT');
    const q = k.at('c', 1.2, 'inOut');
    alpha(k, 1 - q, () => {
      chip(k, 'MINH HOẠ', 60, 116, MP);
      const gx = 220, gy = 270, gw = 1480, gh = 470, NC = 7;
      ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.55)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(gx, gy - 10); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke(); ctx.restore();
      k.text('ĐỘ SÁNG', gx + 14, gy - 4, { size: 30, font: 'title', color: P.mute, align: 'left', p: k.at(0, 0.8) });
      k.text('HÀNG CHỤC NĂM', gx + gw, gy + gh + 48, { size: 30, font: 'title', color: P.mute, align: 'right', p: k.at(0, 0.8) });
      const f = (u) => 0.5 + 0.28 * Math.sin(TAU * NC * u - Math.PI / 2) + 0.07 * Math.sin(TAU * 23 * u + 1) + 0.05 * Math.sin(TAU * 41 * u + 2) + 0.03 * Math.sin(TAU * 97 * u);
      const pa = k.at('a', Math.max(3, k.cue('b') - k.cue('a') - 0.6), 'linear'), N = 400;
      ctx.save(); ctx.strokeStyle = P.gold; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath();
      for (let i = 0; i <= N * pa; i++) { const u = i / N, x = gx + gw * u, y = gy + gh * (1 - f(u)); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke(); ctx.restore();
      if (pa > 0) { const u = pa, x = gx + gw * u, y = gy + gh * (1 - f(u)); glow(k, x, y, 40, '255,211,78', 0.8); }
      // xung sáng chạy dọc đường cong khi đã vẽ xong
      const um = (k.t * 0.12) % 1;
      glow(k, gx + gw * um, gy + gh * (1 - f(um)), 34, '255,230,160', 0.6 * clamp01((pa - 0.98) * 50) * Math.sin(Math.PI * um));
      // ngoặc chu kỳ giữa hai đỉnh
      const u1 = 3.5 / NC, u2 = 4.5 / NC, x1 = gx + gw * u1, x2 = gx + gw * u2, pBr = clamp01((pa - u2 - 0.02) * 8), yb = gy + 30;
      alpha(k, pBr, () => {
        ctx.save(); ctx.strokeStyle = P.cream; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x1, yb + 22); ctx.lineTo(x1, yb); ctx.lineTo(x2, yb); ctx.lineTo(x2, yb + 22); ctx.stroke(); ctx.restore();
      });
      label(k, '~6 NĂM / LẦN', (x1 + x2) / 2, yb - 38, null, { p: pBr, size: 44, color: P.gold });
      label(k, 'HÀNG CHỤC NĂM KHÔNG AI GIẢI THÍCH', W / 2, 900, 'b', { size: 54 });
    });
    alpha(k, q, () => {
      const gx = 820, gy = 580, R = 260, th = 0.9 + (k.t - k.cue('c')) * 0.8;
      binary(k, gx, gy, R, 540, 135, th, { sr: 18, orbit: 0.4 });
      chip(k, 'MÔ PHỎNG', 60, 116, MP);
      chipC(k, '2024 · HAI NHÓM NGHIÊN CỨU', W / 2, 170, { bg: P.gold, size: 30, p: k.at(k.cue('c', 0.6), 0.6) });
      label(k, '~6 NĂM / VÒNG', 1590, 600, null, { p: k.at(k.cue('c', 3.5), 0.8), size: 46, color: P.gold });
      label(k, 'SAO NHỎ GIẤU MẶT', 1590, 670, null, { p: k.at(k.cue('c', 2.2), 0.8), size: 36, color: '#BFD8FF' });
    });
  },
};

// ================= s24: Gemini North chụp được bạn đồng hành =================
export const s24 = {
  sfx: [['whoosh', 'b', 0.2], ['chime', ['b', 6], 0.18]],
  draw(k) {
    const { ctx } = k;
    const q = k.at('b', 0.8, 'inOut');
    alpha(k, 1 - q, () => {
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      k.photo('gemini', 0, 0, W, H, { zoom: [1.04, 1.25], pan: [[0.45, 0.42], [0.5, 0.34]], credit: false, p: k.at(0, 0.6) });
      const gb = ctx.createLinearGradient(0, 760, 0, H); gb.addColorStop(0, 'rgba(4,8,18,0)'); gb.addColorStop(1, 'rgba(4,8,18,0.8)');
      ctx.fillStyle = gb; ctx.fillRect(0, 760, W, H - 760);
      chip(k, 'INTERNATIONAL GEMINI OBSERVATORY/NOIRLAB', 60, 70, SRC);
      label(k, 'GEMINI NORTH · 8 M · HAWAII', W / 2, 960, null, { p: k.at(k.cue('a', 1.5), 0.8), size: 56 });
    });
    if (q <= 0.002) return;
    alpha(k, q, () => {
      sky(k, { n: 60 });
      ctx.fillStyle = 'rgba(2,4,10,0.55)'; ctx.fillRect(0, 0, W, H);
      chip(k, 'MINH HOẠ', 60, 70, MP);
      const tb = k.cue('b'), D = k.cue('c') - tb, tm = tb + Math.max(2, Math.min(3.8, D * 0.42));
      const me = easeIO(clamp01((k.t - tm) / 1.4));
      const cols = 6, rows = 3, tw = 230, th = 170, gap = 24, x0 = (W - (cols * tw + (cols - 1) * gap)) / 2, y0 = 240;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = r * cols + c, cx = x0 + c * (tw + gap) + tw / 2, cy = y0 + r * (th + gap) + th / 2;
        const x = lerp(cx, W / 2, me), y = lerp(cy, 520, me), s = lerp(1, 0.5, me);
        speckle(k, x - tw * s / 2, y - th * s / 2, tw * s, th * s, i, k.at(tb + 0.15 + i * 0.07, 0.3) * (1 - me));
      }
      label(k, 'HÀNG NGHÌN ẢNH CHỤP NHANH', W / 2, 900, null, { p: k.at(tb + 0.8, 0.8) * (1 - me), size: 48 });
      // ảnh sạch sau khi gộp
      const pc = clamp01((k.t - tm - 0.5) / 1.0), fx = 600, fy = 250, fw = 720, fh = 540, cx = fx + fw / 2, cy = fy + fh / 2;
      alpha(k, pc, () => {
        ctx.fillStyle = '#03050B'; ctx.fillRect(fx, fy, fw, fh);
        ctx.save(); ctx.beginPath(); ctx.rect(fx, fy, fw, fh); ctx.clip();
        glow(k, cx, cy, 170 * (0.97 + 0.03 * Math.sin(k.t * 2)), '255,190,140', 0.9);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,220,190,0.35)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx - 220, cy); ctx.lineTo(cx + 220, cy); ctx.moveTo(cx, cy - 220); ctx.lineTo(cx, cy + 220); ctx.stroke(); ctx.restore();
        disk(k, cx, cy, 26, '#FFFFFF', '#FFD2A6');
        glow(k, cx + 96, cy - 58, 22 * (0.85 + 0.15 * Math.sin(k.t * 3.1)), '190,215,255', 0.55);
        k.dot(cx + 96, cy - 58, 4, '#DCE8FF', 0.9);
        ctx.restore();
        ctx.strokeStyle = 'rgba(245,241,230,0.75)'; ctx.lineWidth = 3; ctx.strokeRect(fx, fy, fw, fh);
      });
      const tr = Math.min(tm + 2.2, k.cue('c', -0.8)), pr = k.at(tr, 1);
      ring(k, cx + 96, cy - 58, 40, { p: pr, color: P.gold, width: 3, dash: [8, 7], halo: true });
      leader(k, cx + 136, cy - 70, 1400, 340, k.at(tr + 0.4, 0.8));
      label(k, 'CÓ THỂ LÀ NÓ', 1420, 340, null, { p: k.at(tr + 0.6, 0.8), size: 48, align: 'left', color: P.gold });
      chipC(k, 'ĐỘ TIN CẬY CÒN THẤP', W / 2, 900, { bg: P.orange, size: 34, p: k.at('c', 0.6) });
    });
  },
};

// ================= s25: Siwarha =================
export const s25 = {
  sfx: [['sparkle', 'b', 0.18], ['whoosh', 'c', 0.2]],
  draw(k) {
    sky(k, { n: 100, warm: 0.3 });
    chip(k, 'MINH HOẠ', 60, 70, MP);
    chip(k, 'KHÔNG THEO TỈ LỆ', 60, 116, MP);
    const q = k.at('c', 1.4, 'inOut');
    const gx = lerp(620, 960, q), gy = 560, R = lerp(340, 220, q);
    gasHalo(k, gx, gy, R * 2.4, q);
    const th = 0.25 + (k.t - k.cue('c')) * 0.55, rx = R * 1.75, ry = R * 0.42;
    const ox = gx + Math.cos(th) * rx, oy = gy + Math.sin(th) * ry;
    const sx = lerp(1450, ox, q), sy = lerp(560 + 8 * Math.sin(k.t * 0.8), oy, q);
    const back = q > 0.5 && Math.sin(th) < 0;
    if (back) blueStar(k, sx, sy, 18);
    binary(k, gx, gy, R, rx, ry, th, { orbit: 0.35 * q, sa: 0 });
    if (!back) blueStar(k, sx, sy, lerp(26, 18, q));
    label(k, 'NẶNG ~1,5 MẶT TRỜI', 1450, 680, null, { p: k.at(k.cue('a', 1), 0.8) * (1 - q), size: 44, color: P.gold });
    bigNum(k, 'SIWARHA', 1450, 320, 'b', { size: 104, color: '#CFE3FF', p: k.at('b', 0.6) * (1 - q) });
    label(k, '“CHIẾC VÒNG TAY CỦA NÀNG”', 1450, 420, null, { p: k.at(k.cue('b', 1.6), 0.8) * (1 - q), size: 40 });
    label(k, 'VÙNG KHÍ LOÃNG', W / 2, 970, null, { p: k.at(k.cue('c', 1.2), 0.8), size: 48, color: '#FFB08A' });
  },
};

// ================= s26: bị nuốt sau ~10.000 năm; lần chụp tới 11/2027 =================
export const s26 = {
  sfx: [['slideDown', ['b', 2], 0.18], ['chime', 'c', 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 100, warm: 0.3 });
    chip(k, 'MINH HOẠ', 60, 70, MP);
    chip(k, 'KHÔNG THEO TỈ LỆ', 60, 116, MP);
    const gx = 960, gy = 520, R = 220, rx0 = R * 1.8, YR = 0.26;
    const tb = k.cue('b', 0.3), D = Math.max(4, k.cue('c') - tb - 0.6);
    const uAt = (t) => clamp01((t - tb) / D);
    const rAt = (t) => { const u = uAt(t); return lerp(rx0, R * 0.55, u * u); };
    const thAt = (t) => 0.3 + 0.6 * t + 7 * uAt(t) ** 2;
    const pos = (t) => { const r = rAt(t), th = thAt(t); return [gx + Math.cos(th) * r, gy + Math.sin(th) * r * YR, r, th]; };
    const q = k.at('c', 1, 'inOut');
    gasHalo(k, gx, gy, R * 2.3, 0.8);
    // quỹ đạo ban đầu
    const orbA = (1 - k.at('b', 1)) * 0.35 + 0.15 * (1 - q) * k.at('b', 1);
    const trail = (front) => {
      if (k.t <= tb) return;
      ctx.save(); ctx.globalAlpha *= 1 - q; ctx.strokeStyle = 'rgba(160,200,255,0.55)'; ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
      const n = 140; let prev = null;
      for (let i = 0; i <= n; i++) {
        const t = lerp(tb, k.t, i / n), [x, y, r, th] = pos(t), fr = Math.sin(th) >= 0;
        if (prev && fr === front && r > R * 0.98) { ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(x, y); ctx.stroke(); }
        prev = [x, y];
      }
      ctx.restore();
    };
    const arcO = (a0, a1) => { ctx.save(); ctx.strokeStyle = `rgba(160,200,255,${orbA})`; ctx.lineWidth = 2.5; ctx.setLineDash([10, 12]); ctx.beginPath(); ctx.ellipse(gx, gy, rx0, rx0 * YR, 0, a0, a1); ctx.stroke(); ctx.restore(); };
    const [sx, sy, sr, sth] = pos(k.t), vis = clamp01((sr - R * 0.95) / (R * 0.18)) * (1 - q), front = Math.sin(sth) >= 0;
    arcO(Math.PI, TAU); trail(false);
    if (!front) blueStar(k, sx, sy, 17, vis);
    giant2d(k, gx, gy, R);
    arcO(0, Math.PI); trail(true);
    if (front) blueStar(k, sx, sy, 17, vis);
    // chớp sáng lúc bị nuốt
    const fl = Math.exp(-(((sr - R) / (R * 0.12)) ** 2)) * (k.t > tb ? 1 : 0) * (1 - q);
    glow(k, gx + Math.cos(sth) * R * 0.95, gy + Math.sin(sth) * R * 0.3, 120, '200,225,255', 0.8 * fl);
    label(k, '~10.000 NĂM NỮA: BỊ NUỐT', W / 2, 930, null, { p: k.at(k.cue('b', 3), 0.8) * (1 - q), size: 54, color: P.orange });
    // {c} quay lại hiện tại: sao nhỏ ở điểm xa nhất
    const ax = gx + rx0 * Math.cos(0.04 * Math.sin(k.t * 0.6)), ay = gy + 4 * Math.sin(k.t * 0.6);
    blueStar(k, ax, ay, 17, q);
    ring(k, ax, ay, 46, { p: k.at(k.cue('c', 0.5), 1), color: P.gold, width: 3, dash: [8, 7] });
    label(k, 'XA NHẤT', ax, ay - 80, null, { p: k.at(k.cue('c', 0.8), 0.8), size: 40, color: P.gold });
    stage(k, '11/2027 · LẦN CHỤP TỚI', { x: W / 2, y: 930, align: 'center', size: 54, p: k.at(k.cue('c', 1.2), 0.6) });
  },
};

// ================= s27: KẾT — nhìn lại 4 hình =================
export const s27 = {
  sfx: [['click', 'b', 0.15], ['click', 'c', 0.15], ['click', 'd', 0.15], ['click', 'e', 0.15]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 90 });
    chapterTag(k, 'KẾT');
    chip(k, 'MINH HOẠ', 60, 116, MP);
    const pw = 380, ph = 440, gap = 60, x0 = (W - (4 * pw + 3 * gap)) / 2, y0 = 250, cues = ['b', 'c', 'd', 'e'];
    const labels = ['TO HƠN QUỸ ĐẠO SAO HOẢ', 'TỰ CHE MÌNH BẰNG BỤI', 'CỦ HÀNH ĐANG CHÁY', 'SAO NHỎ CHỜ BỊ NUỐT'];
    const fa = k.at('a', 0.8);
    for (let i = 0; i < 4; i++) {
      const px = x0 + i * (pw + gap), cx = px + pw / 2, cy = y0 + ph / 2, p = k.at(cues[i], 0.8);
      const on = k.t >= k.cue(cues[i]) && (i === 3 || k.t < k.cue(cues[i + 1]));
      ctx.save(); ctx.globalAlpha *= fa; ctx.fillStyle = 'rgba(4,8,18,0.55)'; ctx.beginPath(); ctx.roundRect(px, y0, pw, ph, 18); ctx.fill(); ctx.restore();
      alpha(k, p, () => {
        ctx.save(); ctx.beginPath(); ctx.roundRect(px, y0, pw, ph, 18); ctx.clip();
        zoomAt(k, cx, cy, lerp(0.85, 1, p) * (1 + 0.03 * Math.sin(k.t * 0.5 + i)), () => {
          if (i === 0) {
            giant2d(k, cx, cy, 150);
            ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.85)'; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.arc(cx, cy, 108, 0, TAU); ctx.stroke(); ctx.restore();
            const a = k.t * 0.5; k.dot(cx + Math.cos(a) * 108, cy + Math.sin(a) * 108, 7, '#FF6B4A', 1);
            k.dot(cx, cy, 4, '#FFE9A8', 1);
          } else if (i === 1) {
            giant2d(k, cx, cy, 140);
            for (let j = 0; j < 9; j++) {
              const a = 1.6 + (k.rand(j + 6000) - 0.5) * 1.6 + 0.05 * Math.sin(k.t * 0.4 + j), d = 60 + 70 * k.rand(j + 6010), br = 55 + 35 * k.rand(j + 6020);
              const bx = cx + Math.cos(a) * d, by = cy + Math.sin(a) * d, g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
              g.addColorStop(0, 'rgba(40,22,18,0.75)'); g.addColorStop(1, 'rgba(40,22,18,0)'); ctx.fillStyle = g; ctx.fillRect(bx - br, by - br, 2 * br, 2 * br);
            }
          } else if (i === 2) {
            giant2d(k, cx, cy, 150, { cut: 1, heat: 0.7 });
          } else {
            binary(k, cx, cy, 115, 160, 42, 0.5 + k.t * 0.7, { sr: 11, orbit: 0.4 });
          }
        });
        ctx.restore();
      });
      ctx.save(); ctx.globalAlpha *= fa; ctx.strokeStyle = on ? P.gold : 'rgba(245,241,230,0.35)'; ctx.lineWidth = on ? 5 : 3;
      ctx.beginPath(); ctx.roundRect(px, y0, pw, ph, 18); ctx.stroke(); ctx.restore();
      label(k, labels[i], cx, y0 + ph + 56, null, { p, size: 34, maxWidth: pw, color: on ? P.gold : P.cream });
    }
  },
};

// ================= s28: sắt trong máu, can-xi trong xương =================
export const s28 = {
  sfx: [['sparkle', 'b', 0.18]],
  draw(k) {
    sky(k, { n: 100 });
    const pa = k.at(0, 1.2), pb = k.at('b', 1.2), q = k.at('c', 1.8, 'inOut');
    const nx = 470, ny = 520, nr = 330;
    softPhoto(k, 'cua', nx, ny, nr, lerp(0.85, 0.3, q) * pa, [1.0, 1.12]);
    chip(k, 'NASA, ESA · HUBBLE', 60, 70, { ...SRC, p: 1 - q });
    chip(k, 'NASA · APOLLO 17', 60, 70, { ...SRC, p: q });
    chip(k, 'MINH HOẠ', 60, 116, MP);
    const ex = 1340, ey = 540;
    alpha(k, q, () => { glow(k, ex, ey, 380, '110,170,255', 0.3); roundPhoto(k, 'trai-dat-that', ex, ey, 250, 0.84, { zoom: [1, 1.06] }); });
    const bdx = 1330, bdy = 390, bnx = 1360, bny = 740;
    alpha(k, pb * (1 - q), () => {
      drop(k, bdx, bdy, 170);
      bone(k, bnx, bny, 300, -0.18);
      label(k, 'SẮT', bdx + 120, bdy + 10, null, { p: 1, size: 40, align: 'left', color: '#FFB27A' });
      label(k, 'CAN-XI', bnx + 190, bny - 20, null, { p: 1, size: 40, align: 'left', color: '#CFE3FF' });
    });
    for (let i = 0; i < 18; i++) {
      const fe = i % 2 === 0, u = (k.t * 0.2 + k.rand(i + 4000)) % 1;
      const sx = nx + (k.rand(i + 4100) - 0.5) * 220, sy = ny + (k.rand(i + 4200) - 0.5) * 220;
      const tx = lerp(fe ? bdx : bnx, ex + (k.rand(i + 4300) - 0.5) * 200, q), ty = lerp(fe ? bdy + 20 : bny, ey + (k.rand(i + 4400) - 0.5) * 200, q);
      const mx = (sx + tx) / 2, my = (sy + ty) / 2 + (k.rand(i + 4500) - 0.5) * 320, e = u * u * (3 - 2 * u);
      const x = (1 - e) ** 2 * sx + 2 * (1 - e) * e * mx + e * e * tx, y = (1 - e) ** 2 * sy + 2 * (1 - e) * e * my + e * e * ty;
      const a = Math.sin(Math.PI * u) * pb * (1 - 0.45 * q);
      glow(k, x, y, 34, fe ? '255,160,90' : '170,210,255', 0.6 * a);
      k.text(fe ? 'FE' : 'CA', x, y, { size: 32, font: 'title', color: fe ? '#FFD0A8' : '#E2EEFF', p: a, fx: 'fade' });
    }
  },
};

// ================= s29: tối nay hãy nhìn về phía đông =================
export const s29 = {
  sfx: [['sparkle', ['d', 2.5], 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 160 });
    let g = ctx.createLinearGradient(0, 420, 0, H); g.addColorStop(0, 'rgba(30,50,95,0)'); g.addColorStop(1, 'rgba(45,70,120,0.55)');
    ctx.fillStyle = g; ctx.fillRect(0, 420, W, H - 420);
    chip(k, 'MINH HOẠ', 60, 70, MP);
    const pb = k.at('b', 1.2), fl = k.at(k.cue('d', 2.5), 3, 'inOut');
    const S = orion(k, 1240, 430, 230, { lines: k.at('a', 2.5, 'inOut'), bet: 0.35 * pb + 1.1 * fl * (0.9 + 0.1 * Math.sin(k.t * 4)) });
    for (const n of ['aln', 'alm', 'min']) glow(k, S[n][0], S[n][1], 46 * (0.9 + 0.1 * Math.sin(k.t * 2 + n.length)), '190,210,255', 0.65 * pb);
    const [bx, by] = S.bet;
    ring(k, bx, by, 48, { p: k.at(k.cue('b', 1.8), 1), color: P.orange, width: 3, alpha: 1 - fl });
    glow(k, bx, by, 60 + 240 * fl, '255,225,200', 0.75 * fl);
    // mặt đất + người
    ctx.save(); ctx.fillStyle = '#04070E'; ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 905 + 22 * Math.sin(x * 0.004 + 1) + 10 * Math.sin(x * 0.013));
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); ctx.restore();
    const hx = 380, hf = 932, hh = 250, eyeX = hx + 6, eyeY = hf - hh + 17;
    human(k, hx, hf, hh, { color: '#0A0F1C', stroke: 'rgba(160,190,240,0.45)', lw: 2.5 });
    label(k, 'PHÍA ĐÔNG', 1560, 1000, null, { p: k.at('a', 1), size: 34, color: P.mute });
    // {c} tia sáng từ ngôi sao tới mắt người
    const pc = k.at('c', 2.5, 'inOut');
    if (pc > 0) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const lg = ctx.createLinearGradient(bx, by, eyeX, eyeY); lg.addColorStop(0, 'rgba(255,170,110,0.75)'); lg.addColorStop(1, 'rgba(255,200,150,0.35)');
      ctx.strokeStyle = lg; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(lerp(bx, eyeX, pc), lerp(by, eyeY, pc)); ctx.stroke(); ctx.restore();
      const u = (k.t * 0.3) % 1;
      glow(k, lerp(bx, eyeX, u), lerp(by, eyeY, u), 20, '255,200,150', 0.9 * clamp01((pc - 0.98) * 50) * Math.sin(Math.PI * u));
      glow(k, lerp(bx, eyeX, pc), lerp(by, eyeY, pc), 22, '255,200,150', 0.8 * (1 - clamp01((pc - 0.98) * 50)));
    }
    label(k, 'HÀNG TRĂM NĂM', 560, 400, null, { p: k.at(k.cue('c', 1.6), 0.8), size: 40, color: P.gold });
  },
};

// ================= s30: bạn chọn? =================
export const s30 = {
  sfx: [['boom', 'b', 0.12], ['chime', 'd', 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 120 });
    chip(k, 'MINH HOẠ', 60, 70, MP);
    const pb = k.at('b', 0.8), pc = k.at('c', 0.8);
    ctx.save(); ctx.fillStyle = 'rgba(245,241,230,0.85)'; ctx.fillRect(W / 2 - 3, 230, 6, 620); ctx.restore();
    // trái: nổ
    ctx.save(); ctx.beginPath(); ctx.rect(40, 230, W / 2 - 80, 620); ctx.clip(); ctx.globalAlpha *= 0.45 + 0.55 * pb;
    const lx = 480, ly = 540, e = k.at('b', 1.6, 'out');
    alpha(k, 1 - e, () => giant2d(k, lx, ly, 130));
    glow(k, lx, ly, 90 + 300 * e * (0.96 + 0.04 * Math.sin(k.t * 3)), '255,236,210', 0.4 + 0.6 * e);
    glow(k, lx, ly, 40 + 130 * e, '200,225,255', 0.9 * e);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 3;
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * TAU + k.t * 0.08, l1 = (110 + 200 * (0.75 + 0.25 * Math.sin(k.t * 2 + i * 1.7))) * e;
      ctx.strokeStyle = `rgba(255,225,180,${0.5 * e})`; ctx.beginPath(); ctx.moveTo(lx + Math.cos(a) * 50 * e, ly + Math.sin(a) * 50 * e); ctx.lineTo(lx + Math.cos(a) * l1, ly + Math.sin(a) * l1); ctx.stroke();
    }
    ctx.restore();
    disk(k, lx, ly, 14 + 12 * e, '#FFFFFF', '#FFE8C8', { alpha: e });
    ctx.restore();
    // phải: yên lặng
    ctx.save(); ctx.beginPath(); ctx.rect(W / 2 + 40, 230, W / 2 - 80, 620); ctx.clip(); ctx.globalAlpha *= 0.45 + 0.55 * pc;
    giant2d(k, 1440, 540, 200 * (1 + 0.012 * Math.sin(k.t * 0.7)));
    ctx.restore();
    bigNum(k, 'XEM NÓ NỔ', W / 4, 160, 'b', { size: 72, color: P.orange });
    bigNum(k, 'YÊN LẶNG 100.000 NĂM', W * 3 / 4, 160, 'c', { size: 62, color: '#FFC59A', maxWidth: 820 });
    bigNum(k, 'BẠN CHỌN?', W / 2, 960, 'd', { size: 92, color: P.gold });
  },
};

// ================= s31: còn to hơn → tập sau =================
export const s31 = {
  sfx: [['whoosh', 'b', 0.2], ['whoosh', ['b', 3], 0.2], ['chime', 'c', 0.25]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 140 });
    chip(k, 'MINH HOẠ', 60, 70, MP);
    const tb = k.cue('b'), D = Math.max(4, k.cue('c') - tb);
    const z1 = k.at('b', 1.4, 'inOut'), z2 = k.at(tb + 0.42 * D, 1.6, 'inOut'), z3 = k.at(tb + 0.74 * D, 1.6, 'inOut');
    const PX = 1180, PY = 560;   // điểm thu nhỏ vào (nằm trên tay thiên hà)
    // (1) Mặt Trời vs Betelgeuse, (2) ngôi sao còn to hơn
    alpha(k, 1 - clamp01(z2 * 1.4), () => zoomAt(k, PX, PY, Math.pow(0.004, z2), () => {
      const sx = lerp(300, 200, z1), sy = 560;
      glow(k, sx, sy, 26, '255,230,150', 0.9); k.dot(sx, sy, 4, '#FFF3C4', 1);
      ring(k, sx, sy, 30, { p: k.at(0, 0.8), color: P.gold, width: 3 });
      label(k, 'MẶT TRỜI', sx, sy + 76, null, { p: k.at(0.3, 0.8), size: 36, color: P.gold });
      const bx = lerp(1120, 560, z1), R = lerp(380, 160, z1);
      giant2d(k, bx, 560, R);
      bigNum(k, '760×', bx, 560, null, { p: k.at(0.4, 0.6) * (1 - z1), size: 130, color: P.gold });
      label(k, 'BETELGEUSE', bx, 560 + R + 50, null, { p: z1, size: 38, color: P.orange });
      const gR = 300 * z1, gx = 1330;
      glow(k, gx, 540, gR * 1.35, '255,70,60', 0.35 * z1);
      disk(k, gx, 540, gR, '#FF7A58', '#7E1810', { alpha: z1 });
      label(k, 'CÒN TO HƠN', gx, 920, null, { p: k.at(k.cue('b', 0.8), 0.8), size: 52, color: '#FF9A80' });
    }));
    // (3) thiên hà, (4) mạng vũ trụ
    const gs = Math.pow(0.012, z3), GX = 960, GY = 540;
    cosmicWeb(k, GX, GY, 1 + 0.02 * Math.max(0, k.t - (tb + 0.74 * D)), z3);
    alpha(k, z2, () => zoomAt(k, GX, GY, gs, () => {
      galaxy(k, GX, GY, 560, 1);
      ring(k, PX, PY, 26, { p: k.at(tb + 0.42 * D + 1.2, 0.8), color: P.gold, width: 3, alpha: 1 - z3 });
    }));
    // {c} tập sau
    const pc = k.at('c', 0.8);
    ctx.fillStyle = `rgba(0,0,0,${0.3 * pc})`; ctx.fillRect(0, 0, W, H);
    label(k, 'TẬP SAU', W / 2, 170, 'c', { size: 60 });
    bigNum(k, 'TỪ HẠT CÁT ĐẾN RÌA VŨ TRỤ', W / 2, 840, null, { p: k.at(k.cue('c', 0.5), 0.6), size: 86, color: P.gold, maxWidth: 1700 });
    chipC(k, '🔔 ĐĂNG KÝ HẠT BỤI XANH', W / 2, 965, { bg: P.gold, p: k.at(k.cue('c', 1.2), 0.6) });
  },
};
