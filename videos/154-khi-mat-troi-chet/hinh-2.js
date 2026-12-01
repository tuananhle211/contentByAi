// Hình chương 3–4 (s15–s27): Mặt Trời phình thành sao khổng lồ đỏ · Trái Đất bị nuốt hay chạy thoát.
import { W, H, SRC, MP, lerp, clamp01, sky, roundPhoto, stage, sys3d, eat3d, SYS } from './chung.js';
import { P, fill, bigNum, label, chip, chapterTag, scaleBar, human, landmark81, thermometer, balance } from '/channel/hat-bui-xanh.js';
import { three, toScreen, THREE } from '/engine/gl3d.js';
import { starSystemUpdate, SOLAR } from '/channel/hat-bui-xanh-3d.js';

const TAU = Math.PI * 2;

// ---------- hàm phụ ----------
// k.at ở một thời điểm t bất kỳ (giây trong cảnh) — để dò lại quá khứ (lúc hành tinh bị nuốt, vệt quỹ đạo).
const atT = (k, c, d, t, e = 'out') => k.ease[e](clamp01((t - k.cue(c)) / d));
// Tốc độ quay quanh tính theo thời gian CẢNH (không theo k.gt) → biết trước vị trí hành tinh để đặt máy quay, render lặp lại được.
const spd = (F) => (k) => (k.gt > 0 ? (F * k.t) / k.gt : 0);
const orbitCam = (d, el, az) => [Math.sin(az) * d * Math.cos(el), d * Math.sin(el), Math.cos(az) * d * Math.cos(el)];
const SOL = Object.fromEntries(SOLAR.map((p) => [p.name, p]));
// Vị trí 3D của hành tinh n lúc t (giây trong cảnh) khi speed = spd(F).
const planetAt = (n, F, t, aCur) => {
  const p = SOL[n], ang = p.a0 + (F * t * 0.35) / Math.pow(p.a, 1.5), r = (aCur ?? p.a) * 10;
  return [Math.cos(ang) * r, 0, -Math.sin(ang) * r];
};
const scr = (st, p) => toScreen(st, p, 0, 0, W, H);
// Vòng quỹ đạo bán kính a (AU) chiếu lên màn hình.
const ringPts = (st, a, n = 72) => Array.from({ length: n + 1 }, (_, i) => scr(st, [Math.cos((i / n) * TAU) * a * 10, 0, Math.sin((i / n) * TAU) * a * 10]));
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixHex = (a, b, p) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], p))).join(',')})`; };

// Hệ Mặt Trời 3D chung (key 'sys') nhưng lớp vỏ khí màu ấm (gió sao khổng lồ đỏ) — đổi màu trong khung này rồi trả lại ngay.
const WARM = ['#FF9A66', '#E5583B', '#FFC07A'].map((c) => new THREE.Color(c));
function sysWarm(k, o, exp = 1.05) {
  const up = starSystemUpdate(o); let keep = null;
  const st = three(k, 'sys', SYS, (s, kk) => {
    up(s, kk); keep = s.shells.map((m) => m.material.uniforms.col.value.clone());
    s.shells.forEach((m, i) => m.material.uniforms.col.value.copy(WARM[i]));
  }, 0, 0, W, H, { exposure: exp });
  if (keep) st.shells.forEach((m, i) => m.material.uniforms.col.value.copy(keep[i]));
  return st;
}

// Đĩa sao khổng lồ đỏ 2D: gradient + ô đối lưu loang trôi chậm + quầng. o.cols [tâm, giữa, rìa], o.rot/o.sx/o.sy kéo méo (thủy triều).
function giant2D(k, x, y, r, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, a = o.alpha ?? 1;
  if (a <= 0 || r <= 0.4) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  if (o.rot) ctx.rotate(o.rot);
  if (o.sx || o.sy) ctx.scale(o.sx ?? 1, o.sy ?? 1);
  const hr = r * (o.halo ?? 1.3);
  if (hr > r) {
    const gl = ctx.createRadialGradient(0, 0, r * 0.92, 0, 0, hr);
    gl.addColorStop(0, 'rgba(255,96,48,0.5)'); gl.addColorStop(1, 'rgba(255,96,48,0)');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, hr, 0, TAU); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.save(); ctx.clip();
  const [c0, c1, c2] = o.cols ?? ['#FFA060', '#E4502C', '#7E1A10'];
  const g = ctx.createRadialGradient(-r * 0.12, -r * 0.12, r * 0.04, 0, 0, r);
  g.addColorStop(0, c0); g.addColorStop(0.62, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  const bl = o.blobs ?? 1;
  for (let i = 0; i < 16; i++) {
    const an = k.rand(i + 810) * TAU + t * 0.03 * (k.rand(i + 830) - 0.5), d = Math.sqrt(k.rand(i + 850)) * r * 0.82;
    const bx = Math.cos(an) * d, by = Math.sin(an) * d, br = r * (0.16 + 0.14 * k.rand(i + 870)) * (1 + 0.15 * Math.sin(t * 0.5 + i * 1.7));
    const col = i % 3 ? '255,200,140' : '110,18,8', al = bl * (i % 3 ? 0.28 : 0.32) * (0.7 + 0.3 * Math.sin(t * 0.4 + i));
    const bg = ctx.createRadialGradient(bx, by, 0, bx, by, br);
    bg.addColorStop(0, `rgba(${col},${al})`); bg.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = bg; ctx.fillRect(bx - br, by - br, 2 * br, 2 * br);
  }
  const lg = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r);
  lg.addColorStop(0, 'rgba(60,8,4,0)'); lg.addColorStop(1, 'rgba(60,8,4,0.45)');
  ctx.fillStyle = lg; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.restore(); ctx.restore();
}
// Mặt Trời hôm nay 2D (đĩa vàng phẳng). o.stroke viền tối (nền kem).
function sunDisk(k, x, y, r, o = {}) {
  if (r <= 0.3) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
  const g = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, r * 0.05, x, y, r);
  g.addColorStop(0, '#FFF6C8'); g.addColorStop(0.55, '#FFD34E'); g.addColorStop(1, '#F0901E');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  if (o.stroke) { ctx.strokeStyle = P.ink; ctx.lineWidth = Math.min(3, Math.max(0.6, r * 0.03)); ctx.stroke(); }
  ctx.restore();
}
// Quầng sáng cộng màu (chớp, lửa). col = 'r,g,b'.
function glowDot(k, x, y, r, col, a = 1) {
  if (a <= 0.001 || r <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= Math.min(1, a);
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${col},1)`); g.addColorStop(0.25, `rgba(${col},0.45)`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
}
// Mũi tên phẳng có viền tối; o.p vẽ dần, o.alpha, o.color, o.width, o.head.
function arrow2(k, x1, y1, x2, y2, o = {}) {
  const p = o.p ?? 1, a = o.alpha ?? 1;
  if (p <= 0 || a <= 0) return;
  const { ctx } = k, xe = lerp(x1, x2, p), ye = lerp(y1, y2, p), an = Math.atan2(ye - y1, xe - x1), hw = o.head ?? 20, lw = o.width ?? 8;
  const col = o.color ?? P.cream, ol = o.outline ?? 'rgba(14,26,43,0.85)';
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const shaft = () => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(xe - Math.cos(an) * hw * 0.8, ye - Math.sin(an) * hw * 0.8); };
  ctx.strokeStyle = ol; ctx.lineWidth = lw + 6; shaft(); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = lw; shaft(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(xe, ye);
  ctx.lineTo(xe - Math.cos(an - 0.5) * hw * 1.5, ye - Math.sin(an - 0.5) * hw * 1.5);
  ctx.lineTo(xe - Math.cos(an + 0.5) * hw * 1.5, ye - Math.sin(an + 0.5) * hw * 1.5); ctx.closePath();
  ctx.strokeStyle = ol; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = col; ctx.fill();
  ctx.restore();
}
// Đường nét đứt qua các điểm [[x,y]…].
function dashed(k, pts, o = {}) {
  const a = o.alpha ?? 1;
  if (a <= 0 || pts.length < 2) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash(o.dash ?? [14, 12]); ctx.lineDashOffset = o.offset ?? 0;
  ctx.strokeStyle = o.color ?? P.cream; ctx.lineWidth = o.width ?? 3; ctx.lineCap = 'round';
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
}
// Vòng khoanh đánh dấu vẽ dần (o.p), có viền tối.
function ringMark(k, x, y, r, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * p);
  ctx.strokeStyle = o.outline ?? 'rgba(14,26,43,0.8)'; ctx.lineWidth = (o.width ?? 6) + 5; ctx.stroke();
  ctx.strokeStyle = o.color ?? P.red; ctx.lineWidth = o.width ?? 6; ctx.stroke(); ctx.restore();
}
// Đường dẫn nhãn: từ (x1,y1) tới điểm (x2,y2) có chấm tròn.
function leader(k, x1, y1, x2, y2, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0) return;
  const { ctx } = k, col = o.color ?? P.cream; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = 'rgba(14,26,43,0.85)'; ctx.lineWidth = 7; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(x2, y2, 7, 0, TAU); ctx.fillStyle = col; ctx.fill(); ctx.restore();
}
// Chip căn giữa tại cx.
function chipC(k, s, cx, y, o = {}) {
  const size = o.size ?? 28; k.ctx.save(); k.ctx.font = `800 ${size}px "Be Vietnam Pro"`;
  const w = k.ctx.measureText(s).width + size * 1.2; k.ctx.restore();
  chip(k, s, cx - w / 2, y, o);
}
// Bề rộng chữ tiêu đề (font 800) ở cỡ size.
function textW(k, s, size) { k.ctx.save(); k.ctx.font = `800 ${size}px "Be Vietnam Pro"`; const w = k.ctx.measureText(s).width; k.ctx.restore(); return w; }
// Vòng khoanh mảnh quanh hành tinh 3D nhỏ (để mắt bắt được).
const planetRing = (k, x, y, a = 1) => ringMark(k, x, y, 26, { color: P.cream, width: 2, alpha: 0.85 * a, outline: 'rgba(14,26,43,0.5)' });
// Toạ độ màn hình của một điểm (px gốc) trong ảnh k.photo đang Ken Burns (cùng công thức cắt khung với engine).
function photoMap(k, name, [x, y, w, h], zoom, pan) {
  const img = k.images?.[name], iw = img?.naturalWidth || 1920, ih = img?.naturalHeight || 1920;
  const e = k.ease.inOut(clamp01(k.p)), z = lerp(zoom[0], zoom[1], e);
  const fx = lerp(pan[0][0], pan[1][0], e), fy = lerp(pan[0][1], pan[1][1], e);
  const s = Math.max(w / iw, h / ih) * z, sw = w / s, sh = h / s;
  const sx = Math.max(0, Math.min(iw - sw, fx * iw - sw / 2)), sy = Math.max(0, Math.min(ih - sh, fy * ih - sh / 2));
  return { s, map: (ix, iy) => [x + (ix - sx) * s, y + (iy - sy) * s] };
}

// Mặt đất dung nham dưới Mặt Trời đỏ (s24) — vết nứt + hồ dung nham sinh một lần (cố định).
const LAVA = (() => {
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const cracks = [], pools = [];
  for (let i = 0; i < 44; i++) {
    const d = Math.pow(r(), 1.5), sc = 0.3 + d * 1.1;
    let x = r() * 2100 - 90, y = 772 + d * 300, a = (r() - 0.5) * 0.6 + (r() < 0.5 ? 0 : Math.PI);
    const pts = [[x, y]];
    for (let j = 0; j < 8; j++) { a += (r() - 0.5) * 1.2; x += Math.cos(a) * 80 * sc; y = Math.max(768, y + Math.sin(a) * 22 * sc); pts.push([x, y]); }
    cracks.push({ pts, w: (1.2 + 2.5 * r()) * sc, ph: r() * 6.3 });
  }
  for (let i = 0; i < 16; i++) { const d = Math.pow(r(), 1.3); pools.push({ x: r() * 1920, y: 780 + d * 290, rx: (90 + 200 * r()) * (0.4 + d * 1.2), ph: r() * 6.3 }); }
  return { cracks, pools };
})();
function lavaWorld(k) {
  const { ctx } = k, t = k.gt, yH = 760, m = k.at('b', 5, 'inOut');
  const g = ctx.createLinearGradient(0, 0, 0, yH);
  g.addColorStop(0, '#1C0705'); g.addColorStop(0.55, '#5E180C'); g.addColorStop(1, '#C4461A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, yH);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, yH); ctx.clip();
  giant2D(k, 960 + 18 * Math.sin(t * 0.07), 735, 660, { halo: 1.25 });
  ctx.lineWidth = 3;   // sóng nhiệt bốc lên trên chân trời
  for (let i = 0; i < 7; i++) {
    const yy = yH - 8 - ((t * 22 + i * 37) % 250);
    ctx.strokeStyle = `rgba(255,200,150,${0.08 * (1 - (yH - yy) / 260)})`; ctx.beginPath();
    for (let x = 0; x <= W; x += 24) { const y2 = yy + 5 * Math.sin(x * 0.012 + t * 2 + i); x ? ctx.lineTo(x, y2) : ctx.moveTo(x, y2); }
    ctx.stroke();
  }
  ctx.restore();
  const gg = ctx.createLinearGradient(0, yH, 0, H);
  gg.addColorStop(0, '#3A1208'); gg.addColorStop(0.15, '#1E0905'); gg.addColorStop(1, '#0B0403');
  ctx.fillStyle = gg; ctx.fillRect(0, yH, W, H - yH);
  for (const p of LAVA.pools) {   // biển dung nham lan dần (b)
    const rx = p.rx * m * (1 + 0.04 * Math.sin(t * 1.3 + p.ph)); if (rx < 2) continue;
    ctx.save(); ctx.translate(p.x, p.y); ctx.scale(1, 0.22);
    const pg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    pg.addColorStop(0, 'rgba(255,214,120,0.95)'); pg.addColorStop(0.5, 'rgba(255,120,30,0.85)'); pg.addColorStop(0.85, 'rgba(200,50,10,0.6)'); pg.addColorStop(1, 'rgba(120,20,5,0)');
    ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill(); ctx.restore();
  }
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = '#FF5A14'; ctx.shadowBlur = 16;
  for (const c of LAVA.cracks) {
    const f = 0.6 + 0.4 * Math.sin(t * 2.2 + c.ph);
    ctx.strokeStyle = `rgba(255,${Math.round(110 + 80 * f)},40,${0.55 + 0.45 * f})`; ctx.lineWidth = c.w * (1 + 2.2 * m);
    ctx.beginPath(); c.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  }
  ctx.restore();
  const hg = ctx.createLinearGradient(0, yH - 30, 0, yH + 60);
  hg.addColorStop(0, 'rgba(255,120,60,0)'); hg.addColorStop(0.4, 'rgba(255,120,60,0.35)'); hg.addColorStop(1, 'rgba(255,120,60,0)');
  ctx.fillStyle = hg; ctx.fillRect(0, yH - 30, W, 90);
}

// Titan (ảnh Cassini) dưới ánh Mặt Trời ở rất xa — hôm nay chấm vàng, sau thành khổng lồ đỏ (s26).
function titanView(k) {
  const { ctx } = k, t = k.gt;
  sky(k, { warm: 0.25 });
  const warm = k.at('c', 3, 'inOut'), qb = k.at('b', 0.8);
  const sx = 210, sy = 290;
  glowDot(k, sx, sy, lerp(90, 340, warm), warm < 0.5 ? '255,214,140' : '255,110,60', lerp(0.5, 0.6, warm));
  giant2D(k, sx, sy, lerp(9, 46, warm), { halo: 1.6, cols: [mixHex('#FFF6C8', '#FFA060', warm), mixHex('#FFD34E', '#E4502C', warm), mixHex('#F0901E', '#7E1A10', warm)], blobs: warm });
  const tx = 1180, ty = 540, tr = 268 + 14 * k.p;
  roundPhoto(k, 'titan', tx, ty, tr, 0.82, { zoom: [1, 1.06] });
  if (warm > 0) {   // ánh đỏ cam rọi từ phía Mặt Trời
    ctx.save(); ctx.beginPath(); ctx.arc(tx, ty, tr, 0, TAU); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
    const dx = tx - sx, dy = ty - sy, dl = Math.hypot(dx, dy);
    const lg = ctx.createLinearGradient(tx - (dx / dl) * tr, ty - (dy / dl) * tr, tx + (dx / dl) * tr * 0.5, ty + (dy / dl) * tr * 0.5);
    lg.addColorStop(0, `rgba(255,96,40,${0.42 * warm})`); lg.addColorStop(1, 'rgba(255,96,40,0)');
    ctx.fillStyle = lg; ctx.fillRect(tx - tr, ty - tr, 2 * tr, 2 * tr); ctx.restore();
  }
  const wake = k.at('d', 2);   // khí quyển "thức dậy": viền ấm phập phồng
  const rim = 0.25 * warm + 0.4 * wake * (0.75 + 0.25 * Math.sin(t * 2));
  if (rim > 0) { ctx.save(); ctx.globalAlpha *= rim; ctx.strokeStyle = '#FFB070'; ctx.lineWidth = 10; ctx.shadowColor = '#FF8A40'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(tx, ty, tr + 4, 0, TAU); ctx.stroke(); ctx.restore(); }
  label(k, 'TITAN', tx, ty - tr - 52, 'b', { size: 50, p: k.at(k.cue('b', 0.3), 0.6) });
  const lvl = lerp(0.1, 0.58, k.at(k.cue('c', 1.5), 4, 'inOut'));
  k.group({ a: qb }, () => thermometer(k, 430, 860, 440, lvl, { color: mixHex('#6FA8FF', '#FF7A1A', clamp01((lvl - 0.1) / 0.48)) }));
  label(k, '−180°C', 515, 860 - 440 * 0.1 * 0.92, 'b', { align: 'left', size: 54, color: '#8EC5FF', p: k.at(k.cue('b', 3), 0.6) * (1 - k.at(k.cue('c', 1.5), 0.8)) });
  label(k, 'BIỂN NƯỚC + AMONIAC?', 515, 860 - 440 * 0.58 * 0.92, 'c', { align: 'left', size: 40, color: P.orange, maxWidth: 340, p: k.at(k.cue('c', 5), 0.6) });
  label(k, 'MỘT THẾ GIỚI ĐƯỢC ĐÁNH THỨC?', 960, 995, 'd', { size: 52, color: P.gold });
  chip(k, 'NASA/JPL · CASSINI', 60, 70, SRC);
  chip(k, 'GIẢ THUYẾT · 1997', 60, 120, { ...MP, p: k.at('c', 0.6) });
}

// ================= CHƯƠNG 3: MẶT TRỜI SẼ PHÌNH TO ĐẾN MỨC NÀO? =================
// s15 — mặt cắt: lõi heli co lại, lớp vỏ quanh lõi bùng cháy, lớp ngoài phình to và đỏ dần.
export const s15 = {
  sfx: [['whoosh', 'c', 0.25]],
  draw(k) {
    const { ctx } = k, t = k.gt;
    sky(k, { warm: 0.35 });
    const cx = 960, cy = 520, R0 = 190, R1 = 400;
    const grow = k.at('c', 3, 'inOut'), red = clamp01(0.4 * k.at('c', 3) + 0.6 * k.at('d', 1.4));
    const R = lerp(R0, R1, grow);
    const ash = k.at('a', 2.5), shrink = k.at('b', 2, 'inOut'), ignite = k.at(k.cue('b', 2.2), 1.2);
    const coreR = lerp(R0 * 0.32, R0 * 0.17, shrink);
    giant2D(k, cx, cy, R, { halo: 1.22, blobs: lerp(0.35, 1, red),
      cols: [mixHex('#FFF0B0', '#FF9A5A', red), mixHex('#FFC53A', '#E0482A', red), mixHex('#E8861A', '#7A160E', red)] });
    // lớp ngoài bị đẩy phình ra (c)
    const ea = k.at('c', 0.6) * (1 - k.at('d', 1.2));
    for (let i = 0; i < 10; i++) {
      const an = (i / 10) * TAU + 0.3, ph = (k.t * 0.6 + i * 0.37) % 1, r1 = R * (0.86 + 0.1 * ph), r2 = r1 + 60;
      arrow2(k, cx + Math.cos(an) * r1, cy + Math.sin(an) * r1, cx + Math.cos(an) * r2, cy + Math.sin(an) * r2, { alpha: ea * (0.35 + 0.65 * Math.sin(Math.PI * ph)), width: 6, head: 12 });
    }
    // lớp vỏ đốt hydro quanh lõi (b)
    const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3);
    if (ignite > 0) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= ignite * fl;
      const g = ctx.createRadialGradient(cx, cy, coreR * 0.9, cx, cy, coreR * 2.3);
      g.addColorStop(0, 'rgba(255,190,90,0)'); g.addColorStop(0.2, 'rgba(255,190,90,0.95)'); g.addColorStop(0.45, 'rgba(255,120,40,0.6)'); g.addColorStop(1, 'rgba(255,90,30,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, coreR * 2.3, 0, TAU); ctx.fill(); ctx.restore();
    }
    // lõi: hydro cạn → heli xám trắng (a), co lại và nóng lên (b)
    ctx.save();
    const cg = ctx.createRadialGradient(cx - coreR * 0.3, cy - coreR * 0.3, 1, cx, cy, coreR);
    cg.addColorStop(0, '#FFFFFF'); cg.addColorStop(1, mixHex('#FFF4C2', '#C9CAD2', ash));
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, coreR, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(14,26,43,0.55)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    glowDot(k, cx, cy, coreR * 1.7, '255,255,255', 0.3 * shrink * fl);
    // nhãn
    const pc = k.at(k.cue('b', 0.3), 0.6);
    leader(k, 514, 300, cx - coreR * 0.7, cy - coreR * 0.7, { alpha: pc });
    label(k, 'LÕI HELI', 500, 300, 'b', { p: pc, align: 'right', size: 44 });
    leader(k, 1376, 300, cx + Math.cos(-0.75) * coreR * 1.55, cy + Math.sin(-0.75) * coreR * 1.55, { alpha: ignite, color: P.gold });
    label(k, 'LỚP VỎ ĐỐT HYDRO', 1390, 300, 'b', { p: ignite, align: 'left', size: 42, color: P.gold });
    bigNum(k, 'SAO KHỔNG LỒ ĐỎ', 960, 1000, 'd', { size: 90 });
    chapterTag(k, 'MẶT TRỜI SẼ PHÌNH TO ĐẾN MỨC NÀO?');
    chip(k, 'MINH HOẠ', 56, 118, MP);
    stage(k, '+5 TỶ NĂM');
  },
};

// s16 — Mặt Trời 3D phình từ đĩa vàng nhỏ thành đĩa đỏ tràn khung; chấm ~2 px ở tâm = Mặt Trời hôm nay (đúng tỉ lệ ~1/250).
export const s16 = {
  sfx: [['whoosh', ['a', 0.6], 0.2]],
  draw(k) {
    sky(k, { warm: 0.4 });
    const g0 = k.cue('a', 0.6), gd = Math.max(2.5, k.cue('c') - g0);
    const g = k.at(g0, gd, 'inOut');
    const sunR = 0.1 * Math.pow(12, g), hot = 1 - clamp01(g * 1.6), lum = k.at('d', 1.6, 'inOut');
    const st = sys3d(k, {
      sunR, hot, glow: lerp(0.8, 1.6, lum), orbits: 0, speed: 0, show: { mercury: 0, venus: 0, earth: 0, mars: 0 },
      cam: (kk) => [1.2 * Math.sin(kk.t * 0.06), 1.5, 37 + 0.25 * kk.t], look: [-5.4, 0, 0],
    }, [0, 0, W, H], lerp(1.05, 1.3, lum));
    const [cx, cy] = scr(st, [0, 0, 0]);
    const pc = k.at('c', 0.8);
    k.dot(cx, cy, 3, P.gold, pc);
    ringMark(k, cx, cy, 30, { p: pc, color: P.cream, width: 3 });
    label(k, 'MẶT TRỜI HÔM NAY', cx, cy + 66, 'c', { size: 30, p: pc });
    label(k, 'BỀ MẶT NGUỘI ~½', 95, 330, 'b', { align: 'left', size: 54, maxWidth: 500, color: '#FFB08A' });
    label(k, 'RỘNG GẤP HÀNG TRĂM LẦN', 95, 560, 'c', { align: 'left', size: 54, maxWidth: 500, color: P.gold });
    label(k, 'SÁNG GẤP HÀNG NGHÌN LẦN', 95, 800, 'd', { align: 'left', size: 54, maxWidth: 500, color: P.gold });
    chip(k, 'MÔ PHỎNG', 60, 70, MP);
  },
};

// s17 — π1 Gruis (ESO/VLT): khoanh một ô đối lưu > 120 triệu km + thước khoảng cách Trái Đất–Mặt Trời cùng tỉ lệ ảnh
// (sao ~350 lần Mặt Trời ≈ 487 triệu km trên đĩa ~1380 px → ~353.000 km/px).
export const s17 = {
  sfx: [['chime', 'c', 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { warm: 0.3, n: 120 });
    const box = [180, 0, 1080, 1080], zoom = [1.0, 1.12], pan = [[0.5, 0.5], [0.55, 0.55]];
    ctx.save(); ctx.globalCompositeOperation = 'screen';   // nền đen của ảnh hoà vào trời sao
    k.photo('pi-gruis', ...box, { zoom, pan, credit: false });
    ctx.restore();
    k.text('ESO · CC BY 4.0', 1250, 1050, { size: 20, align: 'right', color: 'rgba(245,241,230,0.65)', fx: 'fade' });
    const M = photoMap(k, 'pi-gruis', box, zoom, pan);
    const [sx, sy] = M.map(1185, 1140), rr = 170 * M.s;
    chip(k, 'ESO · VLT', 60, 70, SRC);
    label(k, '~530 NĂM ÁNH SÁNG', W - 110, 250, 'a', { align: 'right', size: 48 });   // chừa lề cho máy quay đẩy ~4%
    ringMark(k, sx, sy, rr, { p: k.at('c', 1.2), color: P.red, width: 6 });
    const pl = k.at(k.cue('c', 0.8), 0.6);
    leader(k, 1316, 520, sx + Math.cos(-0.35) * rr, sy + Math.sin(-0.35) * rr, { alpha: pl, color: '#FF6B5E' });
    label(k, '> 120 TRIỆU KM', 1330, 520, 'c', { align: 'left', size: 50, color: '#FF6B5E', p: pl });
    const L = 425 * M.s, by = sy + rr + 48, pb = k.at('d', 1);
    scaleBar(k, sx - L / 2, sx + L / 2, by, '', { p: pb, color: P.gold, width: 6 });
    const pd = k.at(k.cue('d', 0.6), 0.6);
    const bl = '≈ TỪ TRÁI ĐẤT TỚI MẶT TRỜI', bx = W - 110 - textW(k, bl, 40);   // một dòng, căn phải (lề 110 px vì máy quay đẩy ~4%)
    leader(k, bx - 14, by, sx + L / 2 + 16, by, { alpha: pd * 0.8, color: P.gold });
    label(k, bl, W - 110, by, 'd', { align: 'right', size: 40, color: P.gold, p: pd });
  },
};

// s18 — nền kem: ~250 lần; người 1,7 m cạnh đĩa vàng cùng cao → máy quay lùi ~78 lần: Landmark 81 cạnh đĩa đỏ ~435 m.
// Đơn vị thế giới = chiều cao người (1,7 m): Mặt Trời đỏ đường kính 256, Landmark 81 cao 271 (461 m).
export const s18 = {
  tail: 1.6,
  sfx: [['whoosh', 'd', 0.3]],
  draw(k) {
    const { ctx } = k;
    fill(k, P.cream);
    const q2 = k.at('c', 0.8, 'inOut');
    if (q2 < 1) k.group({ a: 1 - q2 }, () => {
      const cx = 960, cy = 450, r = 110, t0 = k.cue('a');
      for (let i = 0; i < 4; i++) {   // vòng đỏ lan ra: "to đến đâu?"
        const ph = (Math.max(0, k.t - t0) * 0.3 + i / 4) % 1;
        ctx.save(); ctx.globalAlpha *= (1 - ph) * 0.55 * k.at('a', 0.8); ctx.strokeStyle = P.red; ctx.lineWidth = 5; ctx.setLineDash([18, 14]);
        ctx.beginPath(); ctx.arc(cx, cy, r + 30 + ph * 950, 0, TAU); ctx.stroke(); ctx.restore();
      }
      sunDisk(k, cx, cy, r, { stroke: true });
      bigNum(k, '~250 LẦN', 960, 800, 'b', { size: 130, color: P.red, outline: P.cream, ow: 12 });
    });
    if (q2 > 0) k.group({ a: q2 }, () => {
      const z = k.at('d', 2.4, 'inOut');
      const s = 230 * Math.pow(2.95 / 230, z) * (1 + 0.04 * k.at('c', 3)) * (1 - 0.02 * k.at(k.cue('d', 2.4), 3));
      const yG = 930, xA = lerp(760, 880, z), X = (u) => xA + u * s, Y = (u) => yG - u * s;
      ctx.save(); ctx.strokeStyle = 'rgba(14,26,43,0.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(40, yG); ctx.lineTo(W - 40, yG); ctx.stroke(); ctx.restore();
      landmark81(k, X(-121), yG, 271 * s, { lw: 2 });
      giant2D(k, X(141), Y(128), 128 * s, { halo: 1.1 });
      sunDisk(k, X(1.3), Y(0.5), 0.5 * s, { stroke: true });
      human(k, X(0), yG, s, { color: '#3E5873', lw: Math.max(0.6, Math.min(3, s * 0.012)) });
      const e1 = k.at(k.cue('c', 0.6), 0.6) * (1 - k.at('d', 0.5));
      label(k, '1,7 M', X(0), yG + 50, 'c', { size: 40, color: P.ink, outline: P.cream, p: e1 });
      label(k, 'MẶT TRỜI HÔM NAY', X(1.3), yG + 50, 'c', { size: 34, color: P.ink, outline: P.cream, p: e1 });
      const e2 = k.at(k.cue('d', 1.9), 0.6);
      label(k, 'LANDMARK 81 · 461 M', X(-121), yG + 52, 'd', { size: 38, color: P.ink, outline: P.cream, p: e2 });
      label(k, 'MẶT TRỜI · ~435 M', X(141), yG + 52, 'd', { size: 38, color: '#B3261E', outline: P.cream, p: e2 });
      ringMark(k, X(0.6), Y(0.5), 24, { p: e2, color: P.ink, width: 3, outline: 'rgba(245,241,230,0.9)' });
      label(k, '1,7 M', X(0.6), Y(0.5) - 56, 'd', { size: 34, color: P.ink, outline: P.cream, p: e2 });
    });
    chip(k, 'SCHRÖDER & SMITH 2008', 60, 70, { bg: P.ink, color: P.cream, size: 22, p: k.at('b', 0.6) });
    chip(k, 'MINH HOẠ', W - 60, 70, { ...MP, align: 'right' });
  },
};

// s19 — nhìn gần từ trên xuống: mặt sao lan tới Sao Thủy (sau {a}) rồi Sao Kim (sau {b}); {c} vệt xoắn vào trong.
// Máy quay az 3,9 rad chọn sẵn để Thủy, Kim ở nửa gần, Trái Đất ở cạnh trái (đã tính bằng three.js).
export const s19 = {
  sfx: [['boom', ['a', 2.0], 0.2], ['boom', ['b', 2.0], 0.22]],
  draw(k) {
    sky(k, { warm: 0.5 });
    const F = 0.25;
    const sunAt = (tt) => 0.25 + 0.17 * atT(k, 'a', 2.2, tt, 'inOut') + 0.33 * atT(k, 'b', 2.2, tt, 'inOut') + 0.12 * atT(k, 'c', 6, tt);
    const sunR = sunAt(k.t);
    const st = sys3d(k, {
      sunR, hot: 0.05, glow: 0.7, speed: spd(F), orbits: 0.5, show: { mars: 0 },
      cam: (kk) => orbitCam(36 - 4 * kk.at('c', 6, 'inOut'), 1.0, 3.9 + 0.03 * kk.t),
    }, [0, 0, W, H], 1.05);
    const [cx, cy] = scr(st, [0, 0, 0]);
    const names = { mercury: 'SAO THỦY', venus: 'SAO KIM', earth: 'TRÁI ĐẤT' };
    for (const n of ['mercury', 'venus', 'earth']) {
      const a = SOL[n].a, [px, py] = scr(st, st.planets[n]);
      const al = n === 'earth' ? 1 : clamp01((a - sunR) / 0.035);
      label(k, names[n], px, py + 54, 'a', { size: 34, p: k.at('a', 0.6) * al });
      if (n === 'earth') { planetRing(k, px, py, k.at('a', 0.6)); continue; }
      let ts = null;   // lúc bị nuốt
      for (let tt = 0; tt <= k.t; tt += 0.04) if (sunAt(tt) >= a - 0.004) { ts = tt; break; }
      if (ts === null) continue;
      const [fx, fy] = scr(st, planetAt(n, F, ts));
      glowDot(k, fx, fy, 90, '255,150,60', Math.exp(-(k.t - ts) * 1.4));
      // {c} vệt xoắn ốc từ chỗ chìm vào tới tâm
      const sp = k.at('c', 3), fade = 1 - k.at(k.cue('c', 4.5), 1.5);
      if (sp > 0 && fade > 0) {
        const [gx, gy] = scr(st, planetAt(n, F, ts + 0.3));
        const sq = 0.85, vx = fx - cx, vy = (fy - cy) / sq, r0 = Math.hypot(vx, vy), th0 = Math.atan2(vy, vx);
        const dir = Math.sign((fx - cx) * (gy - cy) - (fy - cy) * (gx - cx)) || 1;
        const pts = [];
        for (let i = 0; i <= 60 * sp; i++) { const s = i / 60, rr = r0 * (1 - 0.88 * s), th = th0 + dir * s * 4; pts.push([cx + Math.cos(th) * rr, cy + Math.sin(th) * rr * sq]); }
        dashed(k, pts, { color: '#FFB070', width: 4, alpha: 0.85 * fade, dash: [10, 10] });
      }
    }
    chip(k, 'MÔ PHỎNG · KHÔNG THEO TỈ LỆ', 60, 70, MP);
  },
};

// s20 — Mặt Trời to nhất (sunR → 1,2 AU) vượt vòng nét đứt "quỹ đạo hôm nay"; Trái Đất kịp lùi ra 1,5 AU; {d} hai lực ngược chiều.
export const s20 = {
  sfx: [['whoosh', 'c', 0.2]],
  draw(k) {
    sky(k, { warm: 0.55 });
    const sunR = lerp(0.85, 0.96, k.at('a', Math.max(1, k.cue('b') - k.cue('a')), 'inOut')) + 0.24 * k.at(k.cue('c', 0.6), 3);
    const ea = 1 + 0.5 * k.at('c', 2.5);
    const st = sys3d(k, {
      sunR, hot: 0, glow: 0.75, a: { earth: ea }, show: { mercury: 0, venus: 0, mars: 0 }, orbits: 0.6, speed: spd(0.12),
      cam: (kk) => orbitCam(52, 0.85, 0.5 + 0.052 * kk.t),
    }, [0, 0, W, H], 1.05);
    const [cx, cy] = scr(st, [0, 0, 0]), [ex, ey] = scr(st, st.planets.earth);
    const ring = ringPts(st, 1.0), pr = k.at('a', 1.2);
    dashed(k, ring.slice(0, Math.max(2, Math.round(ring.length * pr))), { color: P.cream, width: 3, alpha: 0.85 * Math.min(1, pr * 3) });
    const front = ring.reduce((m, p) => (p[1] > m[1] ? p : m));
    label(k, 'QUỸ ĐẠO HÔM NAY', front[0], front[1] + 40, 'a', { size: 34, p: k.at(k.cue('a', 1), 0.6) });
    planetRing(k, ex, ey, k.at('a', 0.6));
    label(k, 'TRÁI ĐẤT', ex, ey + 52, 'a', { size: 32 });
    label(k, 'BỊ NUỐT?', ex, ey - 72, 'b', { size: 54, color: '#FF6B5E', p: k.at('b', 0.5) * (1 - k.at(k.cue('c', 1.2), 0.6)) });
    const dd = Math.hypot(ex - cx, ey - cy) || 1, ux = (ex - cx) / dd, uy = (ey - cy) / dd;
    const pd = k.at('d', 0.8), jig = 10 * Math.sin(k.t * 4.2);
    arrow2(k, ex + ux * 40, ey + uy * 40, ex + ux * (170 + jig), ey + uy * (170 + jig), { p: pd, color: '#5FA8FF', width: 10 });
    arrow2(k, ex - ux * 40, ey - uy * 40, ex - ux * (170 - jig), ey - uy * (170 - jig), { p: pd, color: P.red, width: 10 });
    chip(k, 'MÔ PHỎNG · KHÔNG THEO TỈ LỆ', 60, 70, MP);
    stage(k, '+7,6 TỶ NĂM');
  },
};

// ================= CHƯƠNG 4: TRÁI ĐẤT BỊ NUỐT, HAY CHẠY THOÁT? =================
// s21 — lực đẩy ra: gió sao thổi lớp vỏ khí (màu ấm), mất 1/3 khối lượng, hấp dẫn yếu đi, quỹ đạo nở 1 → 1,5 AU.
export const s21 = {
  sfx: [['whoosh', 'b', 0.25]],
  draw(k) {
    sky(k, { warm: 0.5 });
    const ea = 1 + 0.5 * k.at('d', 2.5, 'inOut');
    const st = sysWarm(k, {
      sunR: 0.8, hot: 0, glow: 0.75, shells: 0.7 * k.at('b', 8), shellR: 2.2, a: { earth: ea },
      show: { mercury: 0, venus: 0, mars: 0 }, orbits: 0.55, speed: spd(0.12), cam: (kk) => orbitCam(54, 0.85, 0.5 + 0.052 * kk.t),
    });
    const [cx, cy] = scr(st, [0, 0, 0]), [ex, ey] = scr(st, st.planets.earth);
    const dd = Math.hypot(ex - cx, ey - cy) || 1, ux = (ex - cx) / dd, uy = (ey - cy) / dd;
    dashed(k, ringPts(st, 1.0), { alpha: 0.6 * k.at('d', 0.6), color: P.cream, width: 3 });   // quỹ đạo cũ
    planetRing(k, ex, ey, k.at('a', 0.6));
    label(k, 'TRÁI ĐẤT', ex, ey + 50, 'a', { size: 32 });
    const L = lerp(90, 160, k.at('d', 1));
    arrow2(k, ex + ux * 38, ey + uy * 38, ex + ux * (38 + L), ey + uy * (38 + L), { p: k.at('a', 0.8), color: '#5FA8FF', width: 10 });
    const pg = k.at('c', 0.6) * (1 - k.at('d', 0.8)), sg = k.at(k.cue('c', 0.5), 1.8, 'inOut'), G = lerp(170, 70, sg);
    arrow2(k, ex - ux * 38, ey - uy * 38, ex - ux * (38 + G), ey - uy * (38 + G), { alpha: pg, color: P.cream, width: lerp(10, 5, sg) });
    label(k, 'HẤP DẪN YẾU ĐI', ex - 20, ey - 66, 'c', { size: 36, align: 'left', p: pg });   // ngoài mép đĩa sao
    bigNum(k, 'MẤT 1/3 KHỐI LƯỢNG', 960, 190, 'b', { size: 80, color: P.gold });
    label(k, 'QUỸ ĐẠO ~1,5 LẦN', ex, ey - 82, 'd', { size: 46, color: '#8EC5FF', p: k.at(k.cue('d', 1.2), 0.6) });
    chapterTag(k, 'TRÁI ĐẤT BỊ NUỐT, HAY CHẠY THOÁT?');
    chip(k, 'MÔ PHỎNG · KHÔNG THEO TỈ LỆ', 56, 118, MP);
  },
};

// s22 — lực kéo vào (sơ đồ 2D): Trái Đất kéo phồng sao (chỗ phồng trễ sau Trái Đất) → kéo ngược làm chậm; {d} khí loãng cản.
export const s22 = {
  draw(k) {
    const { ctx } = k, t = k.t;
    sky(k, { warm: 0.45 });
    const S = [430, 560], RS = 340, D = 1060, v0 = 0.024, c0 = k.cue('c');
    const slow = (tt) => (tt < c0 ? 0 : tt < c0 + 4 ? (tt - c0) ** 2 / 8 : 2 + (tt - c0 - 4));
    const th = 0.2 - v0 * t + 0.5 * v0 * slow(t), v = v0 * (1 - 0.5 * clamp01((t - c0) / 4));
    const ex = S[0] + D * Math.cos(th), ey = S[1] + D * Math.sin(th), er = 60;
    const vx = Math.sin(th), vy = -Math.cos(th);   // hướng bay (lên trên)
    const qd = k.at('d', 1.5);
    if (qd > 0) {   // lớp khí rất loãng quanh sao
      ctx.save(); ctx.globalAlpha *= qd;
      const hg = ctx.createRadialGradient(S[0], S[1], RS * 0.95, S[0], S[1], 1350);
      hg.addColorStop(0, 'rgba(255,110,70,0.32)'); hg.addColorStop(0.5, 'rgba(255,110,70,0.12)'); hg.addColorStop(1, 'rgba(255,110,70,0)');
      ctx.fillStyle = hg; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 12; i++) {
        const rr = 420 + 820 * k.rand(i + 900), an = -0.9 + 1.8 * k.rand(i + 920) + 0.012 * t * (0.5 + k.rand(i + 940));
        ctx.save(); ctx.translate(S[0] + Math.cos(an) * rr, S[1] + Math.sin(an) * rr); ctx.rotate(an + Math.PI / 2); ctx.scale(2.2, 0.5);
        const wg = ctx.createRadialGradient(0, 0, 0, 0, 0, 160); wg.addColorStop(0, 'rgba(255,150,110,0.16)'); wg.addColorStop(1, 'rgba(255,150,110,0)');
        ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(0, 0, 160, 0, TAU); ctx.fill(); ctx.restore();
      }
      ctx.restore();
    }
    const arc = []; for (let i = 0; i <= 50; i++) { const gg = lerp(0.45, -0.5, i / 50); arc.push([S[0] + D * Math.cos(gg), S[1] + D * Math.sin(gg)]); }
    dashed(k, arc, { alpha: 0.35, width: 3, offset: -t * 20 });
    // sao bị kéo phồng (b) — chỗ phồng trễ sau Trái Đất một chút
    const qb = k.at('b', 2, 'inOut'), phi = th + 0.14, stx = 1 + 0.17 * qb;
    giant2D(k, S[0], S[1], RS, { halo: 1.18, rot: phi, sx: stx, sy: 1 - 0.06 * qb });
    ctx.save(); ctx.globalAlpha *= 0.6 * qb; ctx.setLineDash([12, 10]); ctx.strokeStyle = P.cream; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(S[0], S[1], RS, 0, TAU); ctx.stroke(); ctx.restore();
    const tipX = S[0] + RS * stx * Math.cos(phi), tipY = S[1] + RS * stx * Math.sin(phi);
    label(k, 'CHỖ PHỒNG', tipX + 10, tipY - 100, 'b', { size: 42, color: P.gold, p: k.at(k.cue('b', 1.5), 0.6) });
    // Trái Đất + vệt chuyển động (ngắn lại khi chậm dần)
    const Lv = 150 * (v / v0);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 4;
    for (const o of [-30, 0, 30]) {
      const bx = ex - vx * (er + 14) - vy * o, by = ey - vy * (er + 14) + vx * o, ln = Lv * (o ? 0.7 : 1);
      const lg = ctx.createLinearGradient(bx, by, bx - vx * ln, by - vy * ln); lg.addColorStop(0, 'rgba(245,241,230,0.6)'); lg.addColorStop(1, 'rgba(245,241,230,0)');
      ctx.strokeStyle = lg; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - vx * ln, by - vy * ln); ctx.stroke();
    }
    ctx.restore();
    roundPhoto(k, 'trai-dat-that', ex, ey, er, 0.86);
    ctx.save(); const sh = ctx.createLinearGradient(ex - er, ey, ex + er, ey);
    sh.addColorStop(0, 'rgba(255,90,40,0.25)'); sh.addColorStop(0.5, 'rgba(5,8,20,0)'); sh.addColorStop(1, 'rgba(5,8,20,0.6)');
    ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(ex, ey, er, 0, TAU); ctx.fill(); ctx.restore();
    arrow2(k, ex + vx * (er + 12), ey + vy * (er + 12), ex + vx * (er + 82), ey + vy * (er + 82), { p: k.at('a', 0.6), width: 7, head: 16 });
    // lực kéo vào: {a} hướng về sao, {c} hướng về chỗ phồng (kéo lùi Trái Đất)
    const pa = k.at('a', 0.8), qc = k.at('c', 0.8);
    const gx = lerp(S[0], tipX, qc), gy = lerp(S[1], tipY, qc), wd = Math.hypot(gx - ex, gy - ey) || 1, wx = (gx - ex) / wd, wy = (gy - ey) / wd;
    arrow2(k, ex + wx * (er + 12), ey + wy * (er + 12), ex + wx * (er + 242), ey + wy * (er + 242), { p: pa, color: P.red, width: lerp(8, 12, qc) });
    label(k, 'KÉO VÀO', ex + wx * 180, ey + wy * 180 - 56, 'a', { size: 40, color: '#FF6B5E', p: pa });
    if (qd > 0) {   // {d} lực cản của khí: cung va phía trước + dòng khí lướt qua
      ctx.save(); ctx.globalAlpha *= 0.6 * qd; ctx.strokeStyle = '#FFC9A8'; ctx.lineWidth = 4; const va = Math.atan2(vy, vx);
      ctx.beginPath(); ctx.arc(ex, ey, er + 34, va - 1.0, va + 1.0); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 3;
      for (const [i, o] of [-110, -90, -72, 72, 90, 110].entries()) {
        const ph = (t * 0.9 + i / 6) % 1, s0 = er + 60 - ph * (2 * er + 160);
        const x0 = ex + vx * s0 - vy * o, y0 = ey + vy * s0 + vx * o;
        ctx.strokeStyle = `rgba(255,214,190,${0.55 * qd * Math.sin(Math.PI * ph)})`;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 - vx * 44, y0 - vy * 44); ctx.stroke();
      }
      ctx.restore();
    }
    label(k, 'KHÍ LOÃNG CẢN LẠI', ex, ey + 240, 'd', { size: 42, p: k.at(k.cue('d', 1), 0.6) });
    chip(k, 'MINH HOẠ', 60, 70, MP);
  },
};

// s23 — cân hai lực: nghiêng về KÉO VÀO; {d} cân lắc mạnh hơn, không bao giờ đứng yên (chưa ai chắc).
export const s23 = {
  sfx: [['boom', 'b', 0.18]],
  draw(k) {
    const { ctx } = k;
    sky(k, { warm: 0.3 });
    const lean = -0.8 * k.at('b', 1.6, 'inOut'), amp = 0.05 + 0.22 * k.at('d', 1.5);
    const tilt = lean + amp * Math.sin(k.t * 1.6) + 0.02 * Math.sin(k.t * 0.7);
    const pan = balance(k, 960, 930, 1000, tilt, { color: P.cream });
    const [lx, ly] = pan.left, [rx, ry] = pan.right;
    giant2D(k, lx, ly - 74, 70, { halo: 1.25 });
    // đĩa phải: quả cầu xanh + mũi tên toả ra ngoài (đẩy ra)
    const bg = ctx.createRadialGradient(rx - 18, ry - 80, 6, rx, ry - 60, 58);
    bg.addColorStop(0, '#BFE0FF'); bg.addColorStop(0.6, '#5FA8FF'); bg.addColorStop(1, '#1F5FA8');
    ctx.save(); ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(rx, ry - 60, 58, 0, TAU); ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    for (let i = 0; i < 4; i++) {
      const an = -Math.PI / 2 + (i - 1.5) * 0.7, r1 = 70 + 6 * Math.sin(k.t * 3 + i);
      arrow2(k, rx + Math.cos(an) * r1, ry - 60 + Math.sin(an) * r1, rx + Math.cos(an) * (r1 + 34), ry - 60 + Math.sin(an) * (r1 + 34), { width: 5, head: 10, color: '#8EC5FF', p: k.at('a', 0.8) });
    }
    label(k, 'KÉO VÀO', lx, ly + 52, 'a', { size: 44, color: '#FF6B5E' });
    label(k, 'ĐẨY RA', rx, ry + 52, 'a', { size: 44, color: '#8EC5FF' });
    k.group({ a: 1 - 0.45 * k.at('d', 0.8) }, () => bigNum(k, 'BỊ NUỐT', 960, 190, 'b', { size: 110, color: P.red }));
    label(k, 'MUỐN THOÁT: XA HƠN ≥ 15%', 960, 1010, 'c', { size: 46, color: P.gold });
    chipC(k, 'MÔ HÌNH · CHƯA AI CHẮC', 960, 300, { ...MP, size: 30, p: k.at('d', 0.6) });
    chip(k, 'MINH HOẠ', 60, 70, MP);
    chip(k, 'SCHRÖDER & SMITH 2008', 60, 120, { ...SRC, p: k.at('b', 0.6) });
  },
};

// s24 — mặt đất nứt dung nham dưới Mặt Trời đỏ chiếm hơn nửa trời; {c} 3D: Trái Đất cháy rực cạnh khổng lồ đỏ
// (máy quay đặt cạnh Trái Đất ở 1,5 AU: sao chiếm ~1/3 trái khung, Trái Đất bên phải — đã tính bằng three.js).
export const s24 = {
  sfx: [['whoosh', 'c', 0.2]],
  draw(k) {
    const q = k.at('c', 1.2, 'inOut');
    if (q < 1) lavaWorld(k);
    if (q > 0) k.group({ a: q }, () => {
      sky(k, { warm: 0.6 });
      const an = SOL.earth.a0, u = [Math.cos(an), 0, -Math.sin(an)], pp = [-u[2], 0, u[0]], E = u.map((x) => x * 15);
      const s1 = 4 + 0.5 * k.at('c', 8, 'inOut'), up = 0.8 - 0.2 * k.at('c', 8);
      const C = E.map((e, i) => e + pp[i] * s1 + u[i] * 1.5 + (i === 1 ? up : 0)), L = E.map((e, i) => e - u[i]);
      sys3d(k, { sunR: 1.0, hot: 0, glow: 0.9, burn: { earth: 1 }, a: { earth: 1.5 }, speed: 0, orbits: 0, show: { mercury: 0, venus: 0, mars: 0 }, cam: C, look: L });
    });
    chip(k, 'MÔ PHỎNG', 60, 70, MP);
  },
};

// s25 — ZTF SLRN-2020 nhìn lại (Webb 2025): sao cam KHÔNG phình (vòng đỏ nét đứt co về), hành tinh xoắn dần rồi lao vào → bùng sáng.
export const s25 = {
  sfx: [['boom', ['c', 3.4], 0.25]],
  draw(k) {
    const { ctx } = k;
    sky(k, { warm: 0.15 });
    const F = 0.45, c0 = k.cue('c'), DUR = 3.6, A0 = 0.14;
    const gasA = (tt) => A0 - 0.095 * Math.pow(clamp01((tt - c0) / DUR), 3);
    const tHit = c0 + DUR * Math.cbrt((A0 - 0.0566) / 0.095);   // lúc chạm mặt sao (sunR 0,05 + bán kính hành tinh)
    const fl = k.t > tHit ? Math.exp(-(k.t - tHit) * 0.9) : 0, push = k.at('c', 4, 'inOut');
    const st = eat3d(k, {
      sunR: 0.05, hot: 0.75, glow: 1 + 3.5 * fl, speed: spd(F), orbits: 0.3 * (1 - k.at('c', 1.5)), a: { gas: (kk) => gasA(kk.t) },
      cam: (kk) => [1.3 * Math.sin(kk.t * 0.07), 4 - 0.9 * push, 9 - 1.8 * push],
    }, [0, 0, W, H], 1.05 + 0.5 * fl);
    const [sx, sy] = scr(st, [0, 0, 0]);
    // vệt quỹ đạo 1,2 giây gần nhất (thấy rõ đường xoắn khi hành tinh tụt vào)
    const angAt = (tt) => 0.6 + (F * tt * 0.35) / Math.pow(A0, 1.5);
    let prev = null; ctx.save(); ctx.lineCap = 'round';
    for (let i = 30; i >= 0; i--) {
      const tt = k.t - i * 0.04; if (tt < 0 || tt > tHit) { prev = null; continue; }
      const a = gasA(tt) * 10, an = angAt(tt), p = scr(st, [Math.cos(an) * a, 0, -Math.sin(an) * a]);
      if (prev) { ctx.strokeStyle = `rgba(255,214,160,${0.5 * (1 - i / 30)})`; ctx.lineWidth = 5 * (1 - i / 30) + 1; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
      prev = p;
    }
    ctx.restore();
    glowDot(k, sx, sy, 140 + 260 * (1 - fl), '255,230,190', fl);
    // "tưởng là khổng lồ đỏ" (vòng đỏ to) → co về đúng cỡ sao: không phình
    const pr = k.at(k.cue('b', 3.2), 0.6) * (1 - k.at(k.cue('b', 5.2), 1.2)), rr = lerp(430, 60, k.at(k.cue('b', 4.4), 1.4, 'inOut'));
    if (pr > 0) { ctx.save(); ctx.globalAlpha *= pr * 0.8; ctx.setLineDash([16, 12]); ctx.strokeStyle = P.red; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sx, sy, rr, 0, TAU); ctx.stroke(); ctx.restore(); }
    label(k, 'KHÔNG PHÌNH TO', sx, sy - 170, 'b', { size: 50, p: k.at(k.cue('b', 5.6), 0.6) * (1 - k.at('d', 0.6)) });
    bigNum(k, 'NHIỀU HƠN MỘT CÁCH', 960, 930, 'd', { size: 92 });
    chip(k, 'MÔ PHỎNG', 60, 70, MP);
    chip(k, 'NASA · WEBB 2025', 60, 120, { ...SRC, p: k.at('b', 0.6) });
  },
};

// s26 — {a} máy quay lùi xa khỏi Trái Đất đang cháy → {b} Titan (Cassini) lạnh −180°C → {c} Mặt Trời xa hoá đỏ, Titan ấm lên.
export const s26 = {
  sfx: [['sparkle', 'd', 0.2]],
  draw(k) {
    const q = k.at('b', 1.2, 'inOut');
    if (q < 1) {
      sky(k, { warm: 0.4 });
      const st = sys3d(k, {
        sunR: 1.0, hot: 0, glow: 0.85, burn: { earth: 1 }, a: { earth: 1.5 }, show: { mercury: 0, venus: 0, mars: 0 }, orbits: 0.35, speed: 0,
        camDist: (kk) => lerp(50, 120, kk.at('a', 6, 'inOut')), camTilt: 0.3, camOrbit: 0.025,
      });
      const [ex, ey] = scr(st, st.planets.earth);
      label(k, 'TRÁI ĐẤT', ex, ey + 46, 'a', { size: 32 });
      chip(k, 'MÔ PHỎNG', 60, 70, MP);
    }
    if (q > 0) k.group({ a: q }, () => titanView(k));
  },
};

// s27 — cận khổng lồ đỏ hết cỡ; {b} chớp sáng trắng nhấp nháy ở lõi (như nhìn xuyên lớp vỏ); {c} tắt — bên ngoài không thấy gì.
export const s27 = {
  sfx: [['boom', 'b', 0.18]],
  draw(k) {
    const { ctx } = k;
    sky(k, { warm: 0.6 });
    const st = sys3d(k, {
      sunR: 1.0, hot: 0, glow: 0.85, orbits: 0, speed: 0, show: { mercury: 0, venus: 0, earth: 0, mars: 0 },
      camDist: (kk) => 50 - 0.25 * kk.t, camTilt: 0.2, camOrbit: 0.03,
    });
    const [cx, cy] = scr(st, [0, 0, 0]);
    const pl = k.at(k.cue('a', 2.5), 0.8);
    ctx.save(); ctx.globalAlpha *= 0.7 * pl; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -k.t * 8; ctx.strokeStyle = P.cream; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 58, 0, TAU); ctx.stroke(); ctx.restore();
    label(k, 'LÕI', cx, cy + 92, 'a', { size: 34, p: pl * (1 - k.at('b', 0.5)) });
    const fl = k.at('b', 0.35) * (1 - k.at('c', 1.4, 'inOut')), flick = 0.7 + 0.3 * Math.sin(k.t * 17) * Math.sin(k.t * 7.3);
    glowDot(k, cx, cy, 240, '255,255,255', 0.9 * fl * flick);
    glowDot(k, cx, cy, 70, '255,255,255', fl);
    label(k, 'SÁNG NGANG CẢ NGÂN HÀ', 960, 100, 'b', { size: 50, color: P.gold, p: k.at(k.cue('b', 0.4), 0.6) * (1 - 0.5 * k.at('c', 0.8)) });
    label(k, 'TỪ BÊN NGOÀI: GẦN NHƯ KHÔNG THẤY GÌ', 960, 1000, 'c', { size: 46, p: k.at(k.cue('c', 0.6), 0.6) });
    chip(k, 'MÔ PHỎNG', 60, 70, MP);
  },
};
