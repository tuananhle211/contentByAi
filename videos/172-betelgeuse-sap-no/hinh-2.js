// Hình cuối chương 2 → đầu chương 4 (s10–s20): bề mặt mờ đi (ESO) · màn bụi · củ hành nhiên liệu · lõi sắt sụp · siêu tân tinh ·
// hai giả thuyết thời gian · ánh sáng đang trên đường · neutrino · Betelgeuse bùng sáng ngày/đêm · chòm Lạp Hộ mất vai · sao khách 1054.
import { W, H, SRC, MP, lerp, clamp01, sky, roundPhoto, P, chip } from './chung.js';
import { bigNum, label, chapterTag, human, countdown, supernova } from '/channel/hat-bui-xanh.js';
import '/engine/gl3d.js';
import '/channel/hat-bui-xanh-3d.js';

const TAU = Math.PI * 2;

// ---------- hàm phụ (chép từ tập 154, chỉnh nhẹ) ----------
const easeIO = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
function alpha(k, a, fn) { if (a <= 0.002) return; k.ctx.save(); k.ctx.globalAlpha *= Math.min(1, a); fn(); k.ctx.restore(); }
// Quầng sáng cộng màu. col = 'r,g,b'.
function glowDot(k, x, y, r, col, a = 1) {
  if (a <= 0.001 || r <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= Math.min(1, a);
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${col},1)`); g.addColorStop(0.25, `rgba(${col},0.45)`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
}
function disk(k, x, y, r, c0, c1, a = 1) {
  if (a <= 0.002 || r <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.05, x, y, r); g.addColorStop(0, c0); g.addColorStop(1, c1);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}
// Sao chói (siêu tân tinh nhìn từ xa): quầng + tia nhiễu xạ 4 cánh.
function brightStar(k, x, y, r, a = 1, col = '200,225,255') {
  if (a <= 0.002 || r <= 0) return;
  glowDot(k, x, y, r, col, a); glowDot(k, x, y, r * 0.35, '255,255,255', a);
  const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const an = i * Math.PI / 2 + 0.2, L = r * 1.6 * (0.9 + 0.1 * Math.sin((k.gt ?? 0) * 3 + i));
    const g = ctx.createLinearGradient(x, y, x + Math.cos(an) * L, y + Math.sin(an) * L);
    g.addColorStop(0, `rgba(${col},0.9)`); g.addColorStop(1, `rgba(${col},0)`);
    ctx.strokeStyle = g; ctx.lineWidth = Math.max(2, r * 0.05); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * L, y + Math.sin(an) * L); ctx.stroke();
  }
  ctx.restore();
}
// Sao khổng lồ đỏ 2D: gradient + ô đối lưu trôi chậm + quầng.
function giant2D(k, x, y, r, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, a = o.alpha ?? 1;
  if (a <= 0 || r <= 0.4) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  const hr = r * (o.halo ?? 1.3);
  if (hr > r) {
    const gl = ctx.createRadialGradient(0, 0, r * 0.92, 0, 0, hr);
    gl.addColorStop(0, 'rgba(255,96,48,0.5)'); gl.addColorStop(1, 'rgba(255,96,48,0)');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, hr, 0, TAU); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.save(); ctx.clip();
  const g = ctx.createRadialGradient(-r * 0.12, -r * 0.12, r * 0.04, 0, 0, r);
  g.addColorStop(0, '#FFA060'); g.addColorStop(0.62, '#E4502C'); g.addColorStop(1, '#7E1A10');
  ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  for (let i = 0; i < 16; i++) {
    const an = k.rand(i + 810) * TAU + t * 0.03 * (k.rand(i + 830) - 0.5), d = Math.sqrt(k.rand(i + 850)) * r * 0.82;
    const bx = Math.cos(an) * d, by = Math.sin(an) * d, br = r * (0.16 + 0.14 * k.rand(i + 870)) * (1 + 0.15 * Math.sin(t * 0.5 + i * 1.7));
    const col = i % 3 ? '255,200,140' : '110,18,8', al = (i % 3 ? 0.28 : 0.32) * (0.7 + 0.3 * Math.sin(t * 0.4 + i));
    const bg = ctx.createRadialGradient(bx, by, 0, bx, by, br);
    bg.addColorStop(0, `rgba(${col},${al})`); bg.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = bg; ctx.fillRect(bx - br, by - br, 2 * br, 2 * br);
  }
  if (o.cool) {   // vùng bề mặt nguội đi (xanh tím) tại góc o.coolAng
    const ca = o.coolAng ?? 2.1, cx = Math.cos(ca) * r * 0.62, cy = Math.sin(ca) * r * 0.62, cr = r * 0.5;
    const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
    cg.addColorStop(0, `rgba(96,80,190,${0.85 * o.cool})`); cg.addColorStop(0.6, `rgba(120,90,200,${0.5 * o.cool})`); cg.addColorStop(1, 'rgba(120,90,200,0)');
    ctx.fillStyle = cg; ctx.fillRect(cx - cr, cy - cr, 2 * cr, 2 * cr);
  }
  if (o.veil) {   // màn bụi che nửa dưới
    const vg = ctx.createLinearGradient(0, -r * 0.15, 0, r * 0.35);
    vg.addColorStop(0, 'rgba(24,14,12,0)'); vg.addColorStop(1, `rgba(24,14,12,${0.82 * o.veil})`);
    ctx.fillStyle = vg; ctx.fillRect(-r, -r * 0.15, 2 * r, r * 1.2);
  }
  const lg = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r);
  lg.addColorStop(0, 'rgba(60,8,4,0)'); lg.addColorStop(1, 'rgba(60,8,4,0.45)');
  ctx.fillStyle = lg; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.restore(); ctx.restore();
}
// Mũi tên phẳng có viền tối; o.p vẽ dần.
function arrow2(k, x1, y1, x2, y2, o = {}) {
  const p = o.p ?? 1, a = o.alpha ?? 1;
  if (p <= 0 || a <= 0) return;
  const { ctx } = k, xe = lerp(x1, x2, p), ye = lerp(y1, y2, p), an = Math.atan2(ye - y1, xe - x1), hw = o.head ?? 20, lw = o.width ?? 8;
  const col = o.color ?? P.cream, ol = 'rgba(14,26,43,0.85)';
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
// Vòng khoanh vẽ dần (o.p), có viền tối; o.a0/o.a1 cung, o.dash.
function ringMark(k, x, y, r, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  const { ctx } = k, a0 = o.a0 ?? -Math.PI / 2, a1 = o.a1 ?? a0 + TAU;
  ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.lineCap = 'round'; if (o.dash) ctx.setLineDash(o.dash);
  ctx.beginPath(); ctx.arc(x, y, r, a0, lerp(a0, a1, p));
  ctx.strokeStyle = 'rgba(14,26,43,0.8)'; ctx.lineWidth = (o.width ?? 6) + 5; ctx.stroke();
  ctx.strokeStyle = o.color ?? P.red; ctx.lineWidth = o.width ?? 6; ctx.stroke(); ctx.restore();
}
// Đường dẫn nhãn: từ (x1,y1) tới (x2,y2) có chấm tròn ở (x2,y2).
function leader(k, x1, y1, x2, y2, a = 1, col = P.cream) {
  if (a <= 0.002) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = 'rgba(14,26,43,0.85)'; ctx.lineWidth = 7; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(x2, y2, 7, 0, TAU); ctx.fillStyle = col; ctx.fill(); ctx.restore();
}
function dashed(k, pts, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0 || pts.length < 2) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash(o.dash ?? [14, 12]); ctx.lineDashOffset = o.offset ?? 0;
  ctx.strokeStyle = o.color ?? P.cream; ctx.lineWidth = o.width ?? 3; ctx.lineCap = 'round';
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
}
// Chip căn giữa tại cx.
function chipC(k, s, cx, y, o = {}) {
  const size = o.size ?? 28; k.ctx.save(); k.ctx.font = `800 ${size}px "Be Vietnam Pro"`;
  const w = k.ctx.measureText(s).width + size * 1.2; k.ctx.restore();
  chip(k, s, cx - w / 2, y, o);
}
const mp = (k, s, a = 1) => chip(k, s, W - 60, 70, { ...MP, align: 'right', p: a });
// Toạ độ màn hình của điểm (fx, fy) 0..1 trong ảnh, đúng cách k.photo cắt + Ken Burns.
function photoPt(k, name, x, y, w, h, o, pt) {
  const img = k.images[name], iw = img.naturalWidth, ih = img.naturalHeight;
  const e = easeIO(clamp01(o.kp ?? k.p)), [z0, z1] = o.zoom ?? [1, 1.06];
  const f0 = o.pan?.[0] ?? o.focus ?? [0.5, 0.5], f1 = o.pan?.[1] ?? f0;
  const z = z0 + (z1 - z0) * e, fx = f0[0] + (f1[0] - f0[0]) * e, fy = f0[1] + (f1[1] - f0[1]) * e;
  const s = Math.max(w / iw, h / ih) * z, sw = w / s, sh = h / s;
  const sx = Math.min(Math.max(fx * iw - sw / 2, 0), iw - sw), sy = Math.min(Math.max(fy * ih - sh / 2, 0), ih - sh);
  return [x + (pt[0] * iw - sx) * s, y + (pt[1] * ih - sy) * s, s];
}
// Thiên hà xoắn nhỏ bằng chấm.
function galaxy(k, x, y, r, p) {
  if (p <= 0) return;
  glowDot(k, x, y, r * 0.5, '255,230,190', 0.7 * p);
  for (let i = 0; i < 320; i++) {
    const d = Math.pow(k.rand(i + 2400), 0.7) * r, arm = i % 2;
    const a = arm * Math.PI + d / r * 4.2 + (k.rand(i + 2500) - 0.5) * 0.7 + (k.gt ?? 0) * 0.06;
    k.dot(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.42, 0.8 + 1.8 * k.rand(i + 2600), i % 5 ? '#FFF1DC' : '#BFD4FF', p * (0.35 + 0.6 * k.rand(i + 2700)));
  }
}
// Mặt Trăng vẽ: đĩa xám có hố; o.half = bán nguyệt (nửa phải sáng).
function moon(k, x, y, r, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0.002 || r <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a;
  if (o.glow) glowDot(k, x, y, r * 2.2, '220,225,235', 0.35 * o.glow);
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.save(); ctx.clip();
  ctx.fillStyle = o.half ? 'rgba(40,46,60,0.9)' : '#C9CBD0'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  if (o.half) { ctx.fillStyle = '#E4E4DE'; ctx.fillRect(x, y - r, r, 2 * r); }
  for (let i = 0; i < 7; i++) {
    const cx = x + (k.rand(i + 3100) - 0.5) * r * 1.4, cy = y + (k.rand(i + 3130) - 0.5) * r * 1.4;
    if (o.half && cx < x) continue;
    ctx.fillStyle = 'rgba(120,122,130,0.55)'; ctx.beginPath(); ctx.arc(cx, cy, r * (0.08 + 0.12 * k.rand(i + 3160)), 0, TAU); ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(14,26,43,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  ctx.restore();
}
// Đám khí bị phụt ra (cam đỏ, mờ, cuộn chậm).
function gasCloud(k, x, y, r, a = 1, seed = 0, col = '255,120,70') {
  if (a <= 0.002 || r <= 0) return; const { ctx } = k, t = k.gt ?? 0;
  ctx.save(); ctx.globalAlpha *= Math.min(1, a);
  for (let i = 0; i < 9; i++) {
    const an = k.rand(i + seed) * TAU + t * 0.15, d = r * 0.45 * k.rand(i + seed + 20), br = r * (0.45 + 0.3 * k.rand(i + seed + 40));
    const bx = x + Math.cos(an) * d, by = y + Math.sin(an) * d;
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
    g.addColorStop(0, `rgba(${col},0.42)`); g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g; ctx.fillRect(bx - br, by - br, 2 * br, 2 * br);
  }
  ctx.restore();
}
// Hạt bụi xám li ti trong vùng tròn (x, y, r).
function dust(k, x, y, r, a = 1, n = 90, seed = 0) {
  if (a <= 0.002) return; const t = k.gt ?? 0;
  for (let i = 0; i < n; i++) {
    const an = k.rand(i + seed + 1500) * TAU + t * 0.05, d = Math.sqrt(k.rand(i + seed + 1600)) * r;
    k.dot(x + Math.cos(an) * d, y + Math.sin(an) * d, 1.6 + 2.6 * k.rand(i + seed + 1700), i % 4 ? '#8E8A86' : '#5E5852', a * (0.5 + 0.5 * k.rand(i + seed + 1800)));
  }
}

// Củ hành nhiên liệu (ngoài → trong). [ký hiệu, tên, màu, bán kính tỉ lệ, tốc độ nhấp nháy]
const LAYERS = [['H', 'HYDRO', '#E8602C', 1, 1.4], ['He', 'HELI', '#F2A541', 0.75, 2.4], ['C', 'CÁC-BON', '#8C8F99', 0.55, 3.8],
  ['O', 'Ô-XY', '#4FA3E0', 0.4, 6], ['Si', 'SI-LIC', '#B39DE6', 0.27, 9.5], ['Fe', 'SẮT', '#4A4C52', 0.14, 0]];
// show[i] 0..1 độ hiện từng lớp; o.flick 0..1 nhấp nháy cháy (lớp trong nhanh hơn); o.alpha.
function onion(k, x, y, R, show, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, fl = o.flick ?? 0;
  alpha(k, o.alpha ?? 1, () => {
    glowDot(k, x, y, R * 1.25, '255,110,60', 0.25 * (show[0] ?? 0));
    LAYERS.forEach(([sym, , col, f, hz], i) => {
      const p = show[i] ?? 0; if (p <= 0.002) return;
      const r = R * f * (0.92 + 0.08 * p);
      ctx.save(); ctx.globalAlpha *= p;
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
      if (sym === 'Fe') {
        const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.05, x, y, r); g.addColorStop(0, '#9A9DA6'); g.addColorStop(1, '#2C2E33');
        ctx.fillStyle = g;
      } else ctx.fillStyle = col;
      ctx.fill();
      ctx.strokeStyle = 'rgba(14,26,43,0.7)'; ctx.lineWidth = 3; ctx.stroke();
      if (fl > 0 && hz > 0) {
        const b = 0.5 + 0.5 * Math.sin(t * hz * 2.2 + i);
        const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r);
        g.addColorStop(0, 'rgba(255,240,200,0)'); g.addColorStop(1, `rgba(255,240,200,${0.45 * fl * b})`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      }
      ctx.restore();
    });
  });
}

// ---------- s10: bốn tấm ảnh ESO ----------
const MO = [[152, 290], [482, 290], [805, 293], [1120, 290]];   // tâm sao trong ảnh mo-di (px gốc 1280×602)
const MO_D = ['1/2019', '12/2019', '1/2020', '3/2020'];
const TS = 380, TX = [324, 748, 1172, 1596], TY = 380;
function moTile(k, i, a) {
  const img = k.images['mo-di']; if (!img || a <= 0.002) return;
  const { ctx } = k, [cx, cy] = MO[i], S = 300, x = TX[i] - TS / 2, y = TY - TS / 2;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.drawImage(img, cx - S / 2, cy - S / 2, S, S, x, y + (1 - a) * 30, TS, TS);
  ctx.strokeStyle = 'rgba(245,241,230,0.55)'; ctx.lineWidth = 3; ctx.strokeRect(x, y + (1 - a) * 30, TS, TS);
  ctx.restore();
}
export const s10 = {
  draw(k) {
    sky(k, { n: 160, drift: 1 });
    const { ctx } = k;
    // máy quay: đẩy vào lướt sang ô đầu ({b}), rồi trượt về cặp ô giữa (12/2019 – 1/2020) cho {c}
    const m1 = k.at(k.cue('b', -0.5), 1.2, 'inOut'), m2 = k.at(k.cue('b', 0.8), Math.max(0.8, k.cue('c', 0.3) - k.cue('b', 0.8)), 'inOut');
    const Z = 1 + 0.35 * m1 + 0.1 * k.at('c', 4, 'linear') + 0.02 * k.p, cx = 960 - 440 * m1 + 440 * m2, cy = 540 - 110 * m1;
    const pc = k.at(k.cue('c', 0.2), 1.2);
    ctx.save(); ctx.translate(960, 540); ctx.scale(Z, Z); ctx.translate(-cx, -cy);
    for (let i = 0; i < 4; i++) {
      const a = k.at(k.cue('a', 0.5 + i * 0.9), 0.7);
      const side = i === 0 || i === 3;
      moTile(k, i, a * (side ? 1 - 0.6 * pc : 1));
      label(k, MO_D[i], TX[i], TY + TS / 2 + 56, null, { p: a * (side ? 1 - m1 : 1), size: 46, color: (i === 1 || i === 2) && pc > 0.5 ? P.orange : P.cream });
    }
    // khoanh nửa dưới tối của 12/2019 và 1/2020
    for (const i of [1, 2]) ringMark(k, TX[i], TY + 4, 150, { p: pc, a0: 0.05, a1: Math.PI - 0.05, color: P.orange, width: 6 });
    dashed(k, [[TX[1] - 150, TY + 4], [TX[1] + 150, TY + 4]], { alpha: pc * 0.9, color: P.orange });
    dashed(k, [[TX[2] - 150, TY + 4], [TX[2] + 150, TY + 4]], { alpha: pc * 0.9, color: P.orange });
    ctx.restore();
    bigNum(k, 'NỬA DƯỚI TỐI GẤP ~10 LẦN', 960, 960, null, { p: k.at(k.cue('c', 1.9), 0.5), size: 84, color: P.gold, maxWidth: 1700 });
    chip(k, 'ESO / M. MONTARGÈS ET AL.', 60, 70, SRC);
  },
  sfx: [['whoosh', 'b', 0.2], ['chime', ['c', 1.9], 0.25]],
};

// ---------- s11: bong bóng khí → bụi → màn bụi ----------
export const s11 = {
  draw(k) {
    sky(k, { n: 160, drift: 1 });
    const dq = k.at('d', 1.4, 'inOut');
    const SX = lerp(820, 620, dq), SY = lerp(520, 500, dq), R = lerp(250, 230, dq);
    const BA = 2.05, pb = k.at(k.cue('b', 1.6), 2.6), pc = k.at(k.cue('c', 0.6), 1.5), pdust = k.at(k.cue('c', 3.3), 1.8);
    const bd = R * lerp(0.85, 1.55, pb), bx = SX + Math.cos(BA) * bd, by = SY + Math.sin(BA) * bd, br = lerp(30, 120, pb);
    giant2D(k, SX, SY, R, { cool: pc, coolAng: BA, veil: dq });
    gasCloud(k, bx, by, br, pb * (1 - 0.8 * pdust) * (1 - dq), 0, '255,160,100');
    ringMark(k, bx, by, br * 0.85, { p: pb, color: 'rgba(255,200,150,0.9)', width: 3, dash: [10, 9], alpha: (1 - pdust) * (1 - dq) });
    dust(k, bx, by, br * 0.9, pdust * (1 - dq), 110, 0);
    // màn bụi phủ nửa dưới (bụi lan rộng)
    alpha(k, dq, () => { for (let j = 0; j < 3; j++) dust(k, SX - R * 0.5 + j * R * 0.5, SY + R * 0.55, R * 0.55, 1, 70, 200 + j * 90); });
    label(k, 'BONG BÓNG KHÍ', bx - 200, by + 40, null, { p: pb * (1 - pdust) * (1 - dq), size: 42, color: P.orange });
    leader(k, SX + Math.cos(BA) * R * 0.62 + 150, SY + Math.sin(BA) * R * 0.62 - 120, SX + Math.cos(BA) * R * 0.62, SY + Math.sin(BA) * R * 0.62, pc * (1 - dq));
    label(k, 'VÙNG NGUỘI ĐI', SX + Math.cos(BA) * R * 0.62 + 330, SY + Math.sin(BA) * R * 0.62 - 150, null, { p: pc * (1 - dq), size: 42, color: '#B9A8F0' });
    label(k, 'KHÍ NGUỘI THÀNH BỤI', bx + 20, by + br + 50, null, { p: pdust * (1 - dq), size: 42, color: '#C9C2BA' });
    // {d}: nhìn từ Trái Đất
    const pe = k.at(k.cue('d', 1.2), 0.8);
    const EX = 1640, EY = 760;
    dashed(k, [[SX + R + 30, SY], [EX - 90, EY - 20]], { alpha: pe * 0.6, offset: -k.t * 30 });
    alpha(k, pe, () => roundPhoto(k, 'trai-dat-that', EX, EY, 70, 0.92));
    label(k, 'TRÁI ĐẤT', EX, EY + 115, null, { p: pe, size: 36, color: P.mute });
    alpha(k, k.at(k.cue('d', 2.0), 0.8), () => {
      const ix = 1640, iy = 360, ir = 100, { ctx } = k;
      ctx.save(); ctx.fillStyle = 'rgba(6,10,18,0.85)'; ctx.beginPath(); ctx.arc(ix, iy, ir + 30, 0, TAU); ctx.fill();
      ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      giant2D(k, ix, iy, ir * 0.62, { veil: 1, halo: 1.15 });
      label(k, 'NHÌN TỪ TRÁI ĐẤT', ix, iy - ir - 70, null, { p: 1, size: 36 });
    });
    label(k, 'MÀN BỤI', SX - R - 40, SY + R * 0.75, null, { p: k.at(k.cue('d', 0.5), 0.6), size: 56, color: P.gold, align: 'right' });
    label(k, 'NATURE · 2021', 960, 120, null, { p: k.at(k.cue('a', 2.6), 0.6) * (1 - k.at(k.cue('b', 1.2), 0.6)), size: 60, color: P.cream });
    chip(k, 'NATURE · 2021', 60, 70, { ...SRC, size: 28, p: k.at(k.cue('b', 1.2), 0.6) });
    mp(k, 'MINH HOẠ', k.at('b', 0.6));
  },
  sfx: [['whoosh', ['b', 1.6], 0.2], ['whoosh', 'd', 0.15]],
};

// ---------- s12: khối khí nặng hơn nhiều Mặt Trăng · "nó chỉ đang ho" ----------
export const s12 = {
  draw(k) {
    sky(k, { n: 160, drift: 1 });
    const pE = k.at(k.cue('a', 0.3), 2.4), drift = k.t * 6;
    giant2D(k, 300, 560, 380);
    const ex = lerp(560, 840, pE) + drift, ey = lerp(470, 400, pE);
    gasCloud(k, ex, ey, lerp(40, 120, pE), pE, 50);
    label(k, '=', 1010, 410, null, { p: k.at(k.cue('a', 2.2), 0.5), size: 90, color: P.cream });
    const dm = 1 - 0.55 * k.at('c', 0.8);
    for (let i = 0; i < 6; i++) {
      const pm = k.at(k.cue('a', 2.4 + i * 0.22), 0.5, 'back');
      moon(k, 1120 + (i % 3) * 140 + (i >= 3 ? 70 : 0), 360 + (i >= 3 ? 120 : 0) + 4 * Math.sin(k.t * 0.8 + i), 48 * pm, { alpha: dm });
    }
    label(k, 'NẶNG GẤP NHIỀU LẦN MẶT TRĂNG', 1320, 590, null, { p: k.at(k.cue('a', 3.2), 0.6), size: 42, color: P.cream, maxWidth: 820 });
    const pb = k.at(k.cue('b', 1.6), 0.6), pc = k.at('c', 0.6);
    label(k, 'KHÔNG NỔ.', 1290, 730, null, { p: pb * (1 - pc), size: 54, color: P.mute });
    bigNum(k, 'NÓ CHỈ ĐANG HO', 1290, 850, null, { p: k.at(k.cue('b', 2.3), 0.5) * (1 - pc), size: 100, maxWidth: 1060 });
    // {c}: thêm một lần phụt khí nữa
    const p2 = k.at(k.cue('c', 0.5), 2.6);
    gasCloud(k, lerp(600, 780, p2) + drift, lerp(700, 800, p2), lerp(30, 100, p2), p2, 90, '255,140,80');
    bigNum(k, 'CÒN BAO LÂU?', 1290, 820, null, { p: k.at(k.cue('c', 2.5), 0.5), size: 120, color: P.gold, maxWidth: 1060 });
    chip(k, 'NASA · HUBBLE', 60, 70, SRC);
    mp(k, 'MINH HOẠ');
  },
  sfx: [['whoosh', ['a', 0.3], 0.2], ['whoosh', ['c', 0.5], 0.15], ['chime', ['c', 2.5], 0.2]],
};

// ---------- s13: củ hành nhiên liệu ----------
const ON_T = [0.45, 1.75, 2.55, 3.25, 3.65];   // giây sau cue b khi đọc tên từng lớp (chỉnh theo timing)
function onionLabels(k, x, y, R, show, o = {}) {
  LAYERS.forEach(([sym, name, col, f], i) => {
    const p = show[i] ?? 0; if (p <= 0.002) return;
    const fin = LAYERS[i + 1]?.[3] ?? 0, rm = R * (f + fin) / 2, an = -0.85 + i * 0.3;
    const px = x + Math.cos(an) * rm, py = y + Math.sin(an) * rm, lx = x + R + 90, ly = y - 280 + i * 106;
    leader(k, lx - 16, ly, px, py, p * (o.alpha ?? 1), 'rgba(245,241,230,0.9)');
    label(k, `${sym} · ${name}`, lx, ly, null, { p: p * (o.alpha ?? 1), size: 46, align: 'left', color: sym === 'Fe' ? '#C9CDD6' : col === '#8C8F99' ? '#C4C7CF' : col });
  });
}
export const s13 = {
  draw(k) {
    sky(k, { n: 160, drift: 1 });
    chapterTag(k, 'BAO GIỜ THÌ NÓ NỔ?');
    const X = 680, Y = 560, R = 370, sc = 1 + 0.03 * k.p;
    const show = LAYERS.map((_, i) => (i < 5 ? k.at(k.cue('b', ON_T[i]), 0.6) : k.at(k.cue('d', 1.0), 0.8)));
    const flick = k.at('c', 0.8) * (1 - k.at(k.cue('end', -0.7), 0.6));
    const ps = 1 - show[0];
    giant2D(k, X, Y, R * sc, { alpha: Math.max(ps, 0) });
    // gợi ý các lớp trong lúc {a}
    for (let i = 1; i < 6; i++) ringMark(k, X, Y, R * sc * LAYERS[i][3], { p: k.at(k.cue('a', 1.0 + i * 0.25), 0.8), color: 'rgba(245,241,230,0.7)', width: 2, dash: [10, 10], alpha: ps });
    onion(k, X, Y, R * sc, show, { flick });
    onionLabels(k, X, Y, R * sc, show);
    label(k, 'CÀNG VÀO TRONG, CHÁY CÀNG NHANH', 1400, 950, null, { p: k.at(k.cue('c', 2.0), 0.6) * (1 - k.at('d', 0.5)), size: 40, color: P.gold, maxWidth: 820 });
    label(k, 'LỬA TẮT', 1400, 950, null, { p: k.at(k.cue('end', -0.6), 0.6), size: 56, color: P.red });
    mp(k, 'MINH HOẠ');
  },
  sfx: [['whoosh', ['b', 0.45], 0.15], ['slideDown', ['end', -0.6], 0.2]],
};

// ---------- s14: lõi sắt sụp → siêu tân tinh ----------
export const s14 = {
  draw(k) {
    const tc = k.cue('b', 2.8), te = Math.max(k.cue('c', 2.5), k.cue('end', -3.0));
    const coll = k.ease.in(clamp01((k.t - tc) / 0.6)), boom = clamp01((k.t - te) / 2.4);
    sky(k, { n: 160, drift: 1 });
    const X = 760, Y = 520, rc = lerp(120, 7, coll);
    onion(k, X, Y, 860, [1, 1, 1, 1, 1, 0], { alpha: 0.28 * (1 - boom) });
    // lõi sắt
    if (coll < 1) disk(k, X, Y, rc, '#A3A6AE', '#2C2E33');
    // mũi tên co vào
    const pin = clamp01((k.t - tc + 0.5) / 0.5) * (1 - clamp01((k.t - tc - 1.2) / 0.5));
    for (let i = 0; i < 8; i++) {
      const an = i / 8 * TAU, r0 = 260, r1 = lerp(170, 40, coll);
      arrow2(k, X + Math.cos(an) * r0, Y + Math.sin(an) * r0, X + Math.cos(an) * r1, Y + Math.sin(an) * r1, { alpha: pin, width: 6, head: 14, color: P.gold });
    }
    // sao neutron ~20 km
    const pn = k.at(tc + 0.6, 0.4);
    glowDot(k, X, Y, 60, '190,215,255', pn * (1 - boom * 0.5)); k.dot(X, Y, 7, '#FFFFFF', pn);
    ringMark(k, X, Y, 46, { p: k.at(k.cue('c', 1.5), 0.7) * (1 - k.at(te, 0.3)), color: P.cream, width: 3 });
    label(k, '~20 KM', X, Y + 110, null, { p: k.at(k.cue('c', 1.7), 0.5) * (1 - k.at(te, 0.3)), size: 56, color: P.gold });
    label(k, 'LÕI SẮT', X, Y + 190, null, { p: k.at('a', 0.6) * (1 - k.at(tc, 0.4)), size: 44, color: '#C9CDD6' });
    // so với Trái Đất
    const pe = k.at(k.cue('b', 1.5), 0.6) * (1 - k.at(k.cue('c', 0.6), 0.8));
    alpha(k, pe, () => { roundPhoto(k, 'trai-dat-that', 1380, Y, 120, 0.92); });
    label(k, 'TRÁI ĐẤT', 1380, Y + 190, null, { p: pe, size: 44, color: P.mute });
    label(k, 'CỠ', 1135, Y, null, { p: pe * (1 - coll), size: 54, color: P.cream });
    bigNum(k, 'SẮT KHÔNG CHÁY', 960, 150, null, { p: k.at(k.cue('a', 0.5), 0.5) * (1 - k.at('b', 0.5)), size: 96, color: P.gold });
    countdown(k, '< 1 GIÂY', { y: 170, p: k.at(tc - 0.2, 0.3) * (1 - k.at(k.cue('c', 1.5), 0.5)), size: 60, color: P.red });
    // vụ nổ
    if (boom > 0) {
      supernova(k, X, Y, 1500, boom * 0.9);
      const { ctx } = k;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 3; i++) {
        const u = clamp01(boom * 1.3 - i * 0.15), r = 60 + u * 1300;
        ctx.strokeStyle = `rgba(255,210,150,${0.6 * (1 - u)})`; ctx.lineWidth = 18 - i * 4; ctx.beginPath(); ctx.arc(X, Y, r, 0, TAU); ctx.stroke();
      }
      ctx.restore();
      glowDot(k, X, Y, lerp(80, 520, boom), '255,235,200', 0.9);
    }
    bigNum(k, 'SIÊU TÂN TINH', 960, 900, null, { p: k.at(k.cue('end', -1.1), 0.5), size: 120, color: P.cream });
    mp(k, 'MINH HOẠ');
  },
  sfx: [['slideDown', ['b', 2.8], 0.25], ['boom', ['end', -3.0], 0.4]],
};

// ---------- s14b: vài giây > 10 tỷ năm · sáng ngang thiên hà ----------
export const s14b = {
  draw(k) {
    sky(k, { n: 160, drift: 1 });
    const qb = k.at('b', 0.8, 'inOut'), qc = k.at('c', 0.8, 'inOut');
    // {a}: vụ nổ đang lan
    const ex = lerp(960, 250, qb), ey = lerp(500, 680, qb), er = lerp(330, 80, qb);
    alpha(k, 1 - qc, () => {
      for (let i = 0; i < 3; i++) {
        const u = ((k.t * 0.18 + i / 3) % 1), r = er * (0.4 + u);
        k.ctx.save(); k.ctx.globalCompositeOperation = 'lighter'; k.ctx.strokeStyle = `rgba(255,200,140,${0.5 * (1 - u)})`; k.ctx.lineWidth = 6;
        k.ctx.beginPath(); k.ctx.arc(ex, ey, r, 0, TAU); k.ctx.stroke(); k.ctx.restore();
      }
      brightStar(k, ex, ey, er, 1, '255,225,190');
    });
    label(k, 'MẠNH ĐẾN MỨC NÀO?', 960, 920, null, { p: k.at(k.cue('a', 0.3), 0.6) * (1 - qb), size: 60 });
    // {b}: hai hàng so sánh
    alpha(k, qb * (1 - qc), () => {
      const { ctx } = k;
      disk(k, 250, 400, 62, '#FFF6C8', '#F0901E');
      const fb = k.at(k.cue('b', 0.8), 3.0, 'inOut');
      ctx.save(); ctx.fillStyle = 'rgba(245,241,230,0.12)'; ctx.beginPath(); ctx.roundRect(360, 378, 1400, 44, 22); ctx.fill();
      ctx.fillStyle = P.gold; ctx.beginPath(); ctx.roundRect(360, 378, Math.max(44, 1400 * fb), 44, 22); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(360, 658, 44, 44, 22); ctx.fill(); ctx.restore();
      label(k, 'MẶT TRỜI · 10 TỶ NĂM', 360, 310, null, { p: 1, size: 48, align: 'left', color: P.gold });
      label(k, 'VỤ NỔ · VÀI GIÂY', 360, 590, null, { p: 1, size: 48, align: 'left', color: '#DDE8FF' });
      label(k, 'NHIỀU NĂNG LƯỢNG HƠN CẢ ĐỜI MẶT TRỜI', 450, 682, null, { p: k.at(k.cue('b', 2.4), 0.6), size: 44, align: 'left', color: P.cream, maxWidth: 1300 });
    });
    // {c}: một ngôi sao = cả thiên hà
    alpha(k, qc, () => {
      brightStar(k, 480, 500, 170 * (0.96 + 0.04 * Math.sin(k.t * 2)));
      label(k, '=', 830, 500, null, { p: 1, size: 100 });
      galaxy(k, 1360, 500, 380, 1);
      label(k, 'MỘT NGÔI SAO', 480, 720, null, { p: 1, size: 42, color: P.mute });
      label(k, 'CẢ MỘT THIÊN HÀ', 1360, 720, null, { p: 1, size: 42, color: P.mute });
      bigNum(k, 'SÁNG NGANG CẢ THIÊN HÀ', 960, 880, null, { p: k.at(k.cue('c', 2.0), 0.5), size: 96, color: P.gold, maxWidth: 1700 });
    });
    mp(k, 'MINH HOẠ');
  },
  sfx: [['whoosh', 'b', 0.2], ['sparkle', ['c', 0.4], 0.25]],
};

// ---------- s15: hai giả thuyết ----------
export const s15 = {
  draw(k) {
    sky(k, { n: 160, drift: 1 });
    const { ctx } = k;
    const qb = k.at('b', 1.0, 'inOut');
    const OX = lerp(960, 220, qb), OY = lerp(480, 560, qb), OR = lerp(270, 140, qb);
    onion(k, OX, OY, OR, [1, 1, 1, 1, 1, 1], { flick: 0.35 });
    bigNum(k, '?', 960 + OR + 90, OY - 40, null, { p: k.at(k.cue('a', 0.3), 0.5) * (1 - qb), size: 200, color: P.gold });
    label(k, 'ĐANG Ở LỚP NÀO?', 960, 880, null, { p: k.at(k.cue('a', 0.5), 0.6) * (1 - qb), size: 64 });
    // vòng đánh dấu lớp đang đốt: heli ({b}) → các-bon ({c})
    const qc = k.at(k.cue('c', 3.4), 0.6), puls = 0.8 + 0.2 * Math.sin(k.t * 4);
    ringMark(k, OX, OY, OR * 0.66, { p: qb * (1 - qc), color: P.gold, width: OR * 0.17, alpha: 0.55 * puls });
    ringMark(k, OX, OY, OR * 0.47, { p: qc, color: P.orange, width: OR * 0.14, alpha: 0.6 * puls });
    // trục "hôm nay"
    const x0 = 440, x1 = 1760;
    alpha(k, qb, () => {
      dashed(k, [[x0, 250], [x0, 760]], { alpha: 0.5 });
      label(k, 'HÔM NAY', x0, 215, null, { p: 1, size: 30, color: P.mute });
    });
    // giả thuyết 1
    const p1 = k.at(k.cue('b', 0.4), 0.6), f1 = k.at(k.cue('b', 0.9), 3.2, 'inOut');
    chip(k, 'JOYCE 2020', x0, 300, { ...SRC, p: p1, size: 30 });
    ctx.save(); ctx.globalAlpha *= p1; ctx.fillStyle = P.gold; ctx.beginPath(); ctx.roundRect(x0, 350, Math.max(44, (x1 - x0) * f1), 44, 22); ctx.fill(); ctx.restore();
    label(k, '~100.000 NĂM', x1, 296, null, { p: k.at(k.cue('b', 5.2), 0.6), size: 60, align: 'right', color: P.gold });
    label(k, 'ĐANG ĐỐT HELI', x0, 448, null, { p: k.at(k.cue('b', 2.9), 0.6), size: 38, align: 'left', color: P.cream });
    // giả thuyết 2
    const p2 = k.at(k.cue('c', 0.3), 0.6);
    chip(k, 'SAIO 2023 · GIẢ THUYẾT', x0, 610, { ...MP, p: p2, size: 30 });
    ctx.save(); ctx.globalAlpha *= p2; ctx.fillStyle = P.orange; ctx.beginPath(); ctx.roundRect(x0, 660, 44, 44, 22); ctx.fill(); ctx.restore();
    glowDot(k, x0 + 22, 682, 60, '255,140,60', p2 * (0.5 + 0.3 * Math.sin(k.t * 5)));
    label(k, 'VÀI CHỤC – VÀI TRĂM NĂM', x0 + 90, 682, null, { p: k.at(k.cue('c', 5.4), 0.6), size: 60, align: 'left', color: P.orange, maxWidth: 1240 });
    label(k, 'ĐÃ ĐỐT TỚI CÁC-BON', x0, 760, null, { p: k.at(k.cue('c', 3.4), 0.6), size: 38, align: 'left', color: P.cream });
    // {d}
    chip(k, 'NHIỀU NGƯỜI KHÔNG ĐỒNG Ý', x0, 880, { bg: 'rgba(229,56,59,0.92)', color: P.cream, size: 36, p: k.at(k.cue('d', 1.1), 0.5) });
  },
  sfx: [['whoosh', 'b', 0.15], ['whoosh', 'c', 0.15]],
};

// ---------- s16: ánh sáng vụ nổ có thể đang trên đường ----------
export const s16 = {
  draw(k) {
    sky(k, { n: 160, drift: 1 });
    const BX = 250, BY = 540, EX = 1690, tb = k.cue('b', 3.2);
    const nova = k.at(tb, 0.5), v = (1180 - BX) / Math.max(2, k.d - (tb - 0.0)), xf = BX + Math.max(0, k.t - tb) * v;
    dashed(k, [[BX + 130, BY], [EX - 90, BY]], { alpha: 0.45, offset: -k.t * 25 });
    label(k, 'HÀNG TRĂM NĂM ÁNH SÁNG', 970, 480, null, { p: k.at(k.cue('b', 0.3), 0.6) * (1 - k.at(tb, 0.6)), size: 40, color: P.mute });
    giant2D(k, BX, BY, 105, { alpha: 1 - nova });
    if (nova > 0) {
      supernova(k, BX, BY, 300, clamp01((k.t - tb) / 1.6) * 0.5 + 0.1);
      brightStar(k, BX, BY, lerp(40, 150, nova), nova);
    }
    label(k, 'BETELGEUSE', BX + 60, BY + 175, null, { p: k.at('a', 0.6) * (1 - k.at(tb + 0.5, 0.5)), size: 36, color: P.mute });
    alpha(k, k.at('a', 0.6), () => roundPhoto(k, 'trai-dat-that', EX, BY, 70, 0.92));
    label(k, 'TRÁI ĐẤT', EX, BY + 120, null, { p: k.at('a', 0.6), size: 36, color: P.mute });
    // mặt sóng ánh sáng đang bay
    if (k.t > tb) {
      const { ctx } = k, rr = xf - BX;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      for (let j = 0; j < 3; j++) {
        ctx.strokeStyle = `rgba(200,225,255,${0.55 - j * 0.15})`; ctx.lineWidth = 10 - j * 3;
        ctx.beginPath(); ctx.arc(BX, BY, Math.max(1, rr - j * 18), -0.32, 0.32); ctx.stroke();
      }
      ctx.restore();
      brightStar(k, xf, BY, 46, 1);
    }
    label(k, 'CÓ THỂ ĐÃ NỔ?', 330, 340, null, { p: k.at(tb + 0.4, 0.5), size: 56, color: P.gold });
    const pc = k.at(k.cue('c', 1.2), 0.6);
    arrow2(k, xf - 240, BY + 90, xf - 20, BY + 90, { alpha: pc, color: P.cream, width: 7 });
    label(k, 'ĐANG TRÊN ĐƯỜNG TỚI', Math.max(420, Math.min(1400, xf - 130)), BY + 170, null, { p: pc, size: 46 });
    bigNum(k, '?', 1420, 330, null, { p: k.at(k.cue('d', 0.3), 0.5), size: 220, color: P.gold });
    mp(k, 'MINH HOẠ');
  },
  sfx: [['boom', ['b', 3.2], 0.25], ['whoosh', ['c', 1.2], 0.15]],
};

// ---------- s17: neutrino tới trước ----------
function neutrinos(k, a, n = 70) {
  if (a <= 0.002) return; const { ctx } = k, an = 0.55, dx = Math.cos(an), dy = Math.sin(an);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const sp = 900 + 600 * k.rand(i + 4100), L = 2600, u = ((k.t * sp / L) + k.rand(i + 4200)) % 1;
    const off = (k.rand(i + 4300) - 0.5) * 2600, sx = 960 - dx * L / 2 - dy * off + dx * u * L, sy = 540 - dy * L / 2 + dx * off + dy * u * L;
    const len = 60 + 80 * k.rand(i + 4400);
    const g = ctx.createLinearGradient(sx - dx * len, sy - dy * len, sx, sy);
    g.addColorStop(0, 'rgba(170,220,255,0)'); g.addColorStop(1, `rgba(215,240,255,${a})`);
    ctx.strokeStyle = g; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(sx - dx * len, sy - dy * len); ctx.lineTo(sx, sy); ctx.stroke();
  }
  ctx.restore();
}
function tank(k, x, y, w, h, a) {
  if (a <= 0.002) return; const { ctx } = k, rx = w / 2, ry = w * 0.09, top = y - h / 2, bot = y + h / 2;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(x - rx, 0, x + rx, 0); g.addColorStop(0, '#061A2C'); g.addColorStop(0.5, '#0C2E48'); g.addColorStop(1, '#061A2C');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, bot, rx, ry, 0, 0, Math.PI); ctx.lineTo(x - rx, top); ctx.ellipse(x, top, rx, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
  // cảm biến trên thành bể
  const fl = Math.floor(k.t * 5), ringC = [k.rand(fl + 5000), k.rand(fl + 5100)];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 13; c++) {
    const u = (c + 0.5) / 13, px = x - rx + u * w, py = top + 50 + r * (h - 90) / 7;
    const cx0 = x - rx * 0.6 + ringC[0] * rx * 1.2, cy0 = top + 120 + ringC[1] * (h - 240), d = Math.hypot(px - cx0, (py - cy0) * 1.2);
    const lit = Math.max(0, 1 - Math.abs(d - 130) / 50) * (k.rand(fl * 7 + r * 13 + c) > 0.3 ? 1 : 0);
    k.dot(px, py, 9, lit > 0.2 ? '#FFE27A' : '#5A5130', 0.55 + 0.45 * lit);
    if (lit > 0.2) glowDot(k, px, py, 34, '255,220,110', 0.6 * lit);
  }
  ctx.strokeStyle = 'rgba(190,215,240,0.8)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(x, top, rx, ry, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - rx, top); ctx.lineTo(x - rx, bot); ctx.ellipse(x, bot, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(x + rx, top); ctx.stroke();
  ctx.restore();
}
export const s17 = {
  draw(k) {
    sky(k, { n: 160, drift: 1 });
    chapterTag(k, 'NẾU BETELGEUSE NỔ, TRÁI ĐẤT RA SAO?');
    const qd = k.at('d', 0.9, 'inOut'), dim = 1 - 0.55 * k.at('c', 0.8);
    alpha(k, (1 - qd) * dim, () => {
      roundPhoto(k, 'trai-dat-that', 620, 560, 300 * (1 + 0.03 * k.p), 0.92);
      human(k, 1080, 950, 380, { color: '#1A2435', stroke: 'rgba(190,215,240,0.7)' });
    });
    tank(k, 720, 560, 760, 620, qd);
    neutrinos(k, k.at(k.cue('b', 0.8), 1.2) * (1 - 0.4 * qd), 110);
    bigNum(k, 'NEUTRINO', 1480, 230, null, { p: k.at(k.cue('b', 3.1), 0.5) * (1 - k.at('c', 0.5)), size: 100, color: '#BFE0FF' });
    const pc = 1 - k.at('d', 0.6);
    bigNum(k, '1987', 1520, 380, null, { p: k.at(k.cue('c', 0.6), 0.5) * pc, size: 120, color: P.gold });
    label(k, '~25 HẠT', 1520, 520, null, { p: k.at(k.cue('c', 2.9), 0.5) * pc, size: 70, color: P.cream });
    label(k, 'TỪ 168.000 NĂM ÁNH SÁNG', 1520, 620, null, { p: k.at(k.cue('c', 5.0), 0.5) * pc, size: 40, color: P.mute, maxWidth: 680 });
    label(k, 'MÁY DÒ NEUTRINO', 720, 960, null, { p: k.at(k.cue('d', 0.6), 0.6), size: 38, color: P.mute });
    bigNum(k, 'BÁO ĐỘNG TRƯỚC', 1490, 520, null, { p: k.at(k.cue('d', 3.0), 0.5), size: 66, color: P.gold, maxWidth: 820 });
    label(k, 'VÀI GIỜ TRƯỚC ÁNH SÁNG', 1490, 625, null, { p: k.at(k.cue('d', 3.6), 0.5), size: 38, color: P.cream, maxWidth: 700 });
    mp(k, 'MINH HOẠ', k.at('b', 0.6));
  },
  sfx: [['sparkle', ['b', 0.8], 0.2], ['chime', ['d', 3.0], 0.2]],
};

// ---------- s18: Betelgeuse bùng sáng trên Lạp Hộ · ban ngày · ban đêm ----------
const LH = { zoom: [1.0, 1.22], pan: [[0.45, 0.45], [0.4, 0.42]] }, BET = [0.394, 0.42];
function tree(k, x, yb, h, col) {
  const { ctx } = k; ctx.save(); ctx.fillStyle = col;
  ctx.fillRect(x - h * 0.05, yb - h * 0.5, h * 0.1, h * 0.5);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, rr = h * 0.2; ctx.beginPath(); ctx.arc(x + Math.cos(a) * rr * 0.9, yb - h * 0.68 + Math.sin(a) * rr * 0.6, rr, 0, TAU); ctx.fill(); }
  ctx.beginPath(); ctx.arc(x, yb - h * 0.7, h * 0.26, 0, TAU); ctx.fill(); ctx.restore();
}
function treeLine(k, yb, col, seed, scale = 1) {
  const { ctx } = k; ctx.save(); ctx.fillStyle = col; ctx.fillRect(0, yb, W, H - yb);
  for (let i = 0; i < 26; i++) { const x = i * 80 + k.rand(i + seed) * 40 - 20, r = (34 + 30 * k.rand(i + seed + 50)) * scale; ctx.beginPath(); ctx.arc(x, yb - r * 0.4, r, 0, TAU); ctx.fill(); }
  ctx.restore();
}
export const s18 = {
  draw(k) {
    const { ctx } = k, qc = k.at('c', 0.8, 'inOut'), qd = k.at('d', 0.8, 'inOut');
    // ảnh chòm Lạp Hộ
    if (qc < 1) {
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      k.photo('lap-ho', 0, 0, W, H, { ...LH, credit: false });
      const [bx, by] = photoPt(k, 'lap-ho', 0, 0, W, H, LH, BET);
      const pa = k.at(k.cue('a', 2.2), 2.2);
      brightStar(k, bx, by, lerp(20, 230, pa) * (0.97 + 0.03 * Math.sin(k.t * 3)), pa);
      label(k, 'BETELGEUSE', bx, by + 150, null, { p: k.at('a', 0.6) * (1 - pa), size: 40, color: P.orange });
      // so với trăng bán nguyệt
      const pb = k.at(k.cue('b', 1.6), 0.7);
      alpha(k, pb, () => {
        ctx.save(); ctx.fillStyle = 'rgba(6,10,18,0.72)'; ctx.beginPath(); ctx.roundRect(1130, 150, 640, 420, 26); ctx.fill(); ctx.restore();
        moon(k, 1450, 320, 110, { half: true, glow: 1 });
      });
      label(k, 'SÁNG GẦN BẰNG', 1450, 485, null, { p: pb, size: 36, color: P.mute });
      label(k, 'TRĂNG BÁN NGUYỆT', 1450, 535, null, { p: k.at(k.cue('b', 2.2), 0.6), size: 48, color: P.cream });
      chip(k, 'NOIRLAB · E. SLAWIK', 60, 70, { ...SRC, p: 1 - qc });
    }
    // ban ngày
    alpha(k, qc * (1 - qd), () => {
      const g = ctx.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#3E8FD8'); g.addColorStop(1, '#A9D6F2');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 4; i++) { const cx = ((i * 560 + k.t * 14) % (W + 400)) - 200, cy = 160 + i * 70; ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(cx, cy, 150, 30, 0, 0, TAU); ctx.ellipse(cx + 60, cy - 18, 90, 26, 0, 0, TAU); ctx.fill(); }
      treeLine(k, 800, '#2E5A3A', 6100);
      ctx.fillStyle = '#3F7346'; ctx.fillRect(0, 860, W, H - 860);
      brightStar(k, 1260, 300, 70 * (0.95 + 0.05 * Math.sin(k.t * 2.5)), 1, '230,240,255');
      label(k, 'GIỮA BAN NGÀY', 960, 950, null, { p: k.at(k.cue('c', 1.0), 0.6), size: 60 });
    });
    // ban đêm: cây đổ bóng
    alpha(k, qd, () => {
      const g = ctx.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#050A18'); g.addColorStop(1, '#16264A');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 120; i++) k.dot(k.rand(i + 6200) * W, k.rand(i + 6300) * 700, 1.2 + k.rand(i + 6400) * 1.5, '#DDE8FF', 0.35 + 0.4 * k.rand(i + 6500));
      const SXn = 1320, SYn = 230;
      brightStar(k, SXn, SYn, 110 * (0.95 + 0.05 * Math.sin(k.t * 2.5)), 1, '210,230,255');
      treeLine(k, 820, '#070D14', 6600, 0.6);
      ctx.fillStyle = '#1E2C3C'; ctx.fillRect(0, 845, W, H - 845);
      const lg = ctx.createRadialGradient(SXn, 845, 50, SXn, 845, 1400); lg.addColorStop(0, 'rgba(170,200,245,0.45)'); lg.addColorStop(1, 'rgba(150,180,230,0.12)');
      ctx.fillStyle = lg; ctx.fillRect(0, 845, W, H - 845);
      // bóng cây đổ về phía trái (xa ngôi sao)
      const sh = k.at(k.cue('d', 1.2), 1.2);
      ctx.save(); ctx.globalAlpha *= 0.9 * sh; ctx.fillStyle = '#04070D';
      ctx.beginPath(); ctx.moveTo(680, 925); ctx.lineTo(730, 925); ctx.lineTo(330, 1000); ctx.lineTo(280, 1000); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(200, 1010, 200, 48, -0.05, 0, TAU); ctx.fill(); ctx.restore();
      tree(k, 705, 930, 400, '#05080E');
      label(k, 'ĐỦ SÁNG ĐỂ ĐỔ BÓNG', 1320, 960, null, { p: k.at(k.cue('d', 1.6), 0.6), size: 54 });
    });
    mp(k, 'MÔ PHỎNG', k.at('a', 0.6));
  },
  sfx: [['sparkle', ['a', 2.2], 0.25], ['whoosh', 'c', 0.15], ['whoosh', 'd', 0.15]],
};

// ---------- s19: đường sáng · Lạp Hộ mất một vai ----------
const ORI = { bet: [-0.9, -1.1, 9, '#FFA46A'], bel: [0.75, -0.95, 6, '#DDE8FF'], mei: [-0.05, -1.45, 4, '#DDE8FF'], aln: [-0.25, 0.05, 5.5, '#DDE8FF'],
  alm: [0, 0, 6, '#DDE8FF'], min: [0.25, -0.07, 5, '#DDE8FF'], sai: [-0.65, 1.15, 5, '#DDE8FF'], rig: [0.85, 1.05, 8, '#CFE0FF'] };
const ORI_L = [['mei', 'bet'], ['mei', 'bel'], ['bet', 'aln'], ['bel', 'min'], ['aln', 'alm'], ['alm', 'min'], ['aln', 'sai'], ['min', 'rig']];
function orion(k, cx, cy, u, o = {}) {
  const { ctx } = k, S = {}, lp = o.lines ?? 1, gone = o.gone ?? 0;
  for (const n in ORI) S[n] = [cx + ORI[n][0] * u, cy + ORI[n][1] * u];
  ctx.save(); ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  ORI_L.forEach(([a, b], i) => {
    const p = clamp01(lp * ORI_L.length - i); if (p <= 0) return;
    const hasBet = a === 'bet' || b === 'bet';
    ctx.strokeStyle = `rgba(160,190,240,${0.45 * (hasBet ? 1 - gone * 0.8 : 1)})`;
    if (hasBet && gone > 0.5) ctx.setLineDash([8, 10]); else ctx.setLineDash([]);
    const [x1, y1] = S[a], [x2, y2] = S[b], gap = 16 / Math.hypot(x2 - x1, y2 - y1), s1 = lerp(gap, 1 - gap, p);
    ctx.beginPath(); ctx.moveTo(lerp(x1, x2, gap), lerp(y1, y2, gap)); ctx.lineTo(lerp(x1, x2, s1), lerp(y1, y2, s1)); ctx.stroke();
  });
  ctx.restore();
  glowDot(k, cx + 0.02 * u, cy + 0.42 * u, 0.12 * u, '255,150,190', 0.3);
  for (const n in ORI) {
    const [x, y] = S[n], m = ORI[n][2], isB = n === 'bet', a = isB ? 1 - gone : 1;
    const tw = 0.85 + 0.15 * Math.sin((k.gt ?? 0) * (2 + k.rand(m * 13 + n.length)) + m);
    glowDot(k, x, y, m * 5 * tw, isB ? '255,140,80' : '190,210,255', 0.6 * a);
    if (a > 0.01) k.dot(x, y, m * 0.8, ORI[n][3], a);
  }
  if (gone > 0) {   // tinh vân mờ còn lại
    const [x, y] = S.bet;
    glowDot(k, x, y, 70 * (1 + 0.05 * Math.sin(k.t)), '255,120,160', 0.35 * gone);
    glowDot(k, x + 12, y - 8, 45, '120,170,255', 0.25 * gone);
  }
  return S;
}
export const s19 = {
  draw(k) {
    sky(k, { n: 160, drift: 1 });
    const { ctx } = k, qb = k.at(k.cue('b', 0.6), 0.8, 'inOut');
    // {a}: đồ thị độ sáng
    alpha(k, 1 - qb, () => {
      const gx0 = 300, gx1 = 1660, gy0 = 230, gy1 = 760, xm = (m) => gx0 + (m + 1) / 16 * (gx1 - gx0);
      ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(gx0, gy0); ctx.lineTo(gx0, gy1); ctx.lineTo(gx1, gy1); ctx.stroke(); ctx.restore();
      label(k, 'ĐỘ SÁNG', gx0 - 24, gy0 + 20, null, { p: 1, size: 34, align: 'right', color: P.mute });
      label(k, 'THỜI GIAN', gx1, gy1 + 50, null, { p: 1, size: 32, align: 'right', color: P.mute });
      const yb = (m) => (m < 0 ? 720 : m < 0.25 ? lerp(720, 280, Math.sin(m / 0.25 * Math.PI / 2)) : m < 3 ? lerp(280, 310, (m - 0.25) / 2.75) : 310 + (720 - 310) * (1 - Math.exp(-(m - 3) / 3.5)));
      const pr = k.at(k.cue('a', 0.2), 3.2, 'linear');
      const mEnd = lerp(-1, 15, pr);
      ctx.save(); ctx.strokeStyle = P.gold; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath();
      for (let m = -1; m <= mEnd; m += 0.05) { const X = xm(m), Y = yb(m); m === -1 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); }
      ctx.stroke(); ctx.restore();
      if (pr > 0) brightStar(k, xm(mEnd), yb(mEnd), 40, 1);
      const p3 = clamp01((mEnd - 2.6) * 2), p12 = clamp01((mEnd - 8) / 2);
      dashed(k, [[xm(3), gy0 + 20], [xm(3), gy1]], { alpha: 0.5 * p3 });
      label(k, '~3 THÁNG', (xm(0) + xm(3)) / 2, 200, null, { p: p3, size: 44, color: P.gold });
      label(k, 'MỜ DẦN ~1 NĂM', (xm(3) + xm(15)) / 2, 520, null, { p: p12, size: 44, color: P.cream });
    });
    // {b}: Lạp Hộ mất một vai
    const gone = k.at(k.cue('b', 1.6), 1.4);
    alpha(k, qb, () => {
      const sc = 1 + 0.04 * k.at('b', k.d, 'linear');
      const S = orion(k, 980, 500, 270 * sc, { gone });
      ringMark(k, S.bet[0], S.bet[1], 95, { p: k.at(k.cue('b', 2.0), 0.8), color: P.orange, width: 4, dash: [12, 10] });
      label(k, 'MẤT MỘT BỜ VAI', S.bet[0] - 130, S.bet[1] + 150, null, { p: k.at(k.cue('b', 2.3), 0.6), size: 46, color: P.orange });
    });
    bigNum(k, 'BẦU TRỜI ĐỔI KHÁC MÃI MÃI', 960, 950, null, { p: k.at(k.cue('c', 2.4), 0.6), size: 84, color: P.cream, maxWidth: 1700 });
    mp(k, 'MINH HOẠ');
  },
  sfx: [['whoosh', ['b', 0.6], 0.15], ['chime', ['c', 2.4], 0.2]],
};

// ---------- s20: sao khách 1054 → tinh vân Con Cua ----------
function scroll(k, cx, cy, w, h, p) {
  if (p <= 0) return; const { ctx } = k, ww = w * p, x0 = cx - ww / 2, x1 = cx + ww / 2, y0 = cy - h / 2;
  ctx.save();
  ctx.fillStyle = '#E8D9B5'; ctx.fillRect(x0, y0, ww, h);
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, 'rgba(120,80,30,0.18)'); g.addColorStop(0.5, 'rgba(120,80,30,0)'); g.addColorStop(1, 'rgba(120,80,30,0.22)');
  ctx.fillStyle = g; ctx.fillRect(x0, y0, ww, h);
  ctx.beginPath(); ctx.rect(x0, y0, ww, h); ctx.clip();
  // các cột chữ (nét mực trừu tượng), đọc từ phải sang trái
  ctx.fillStyle = 'rgba(30,24,20,0.82)';
  for (let c = 0; c < 11; c++) {
    const x = cx + w / 2 - 90 - c * 72; if (c === 7 || c === 8) continue;
    for (let r = 0; r < 9; r++) {
      const y = y0 + 56 + r * 44, sd = c * 97 + r * 13 + 7000;
      ctx.strokeStyle = 'rgba(30,24,20,0.85)'; ctx.lineCap = 'round';
      for (let j = 0; j < 4; j++) {   // mỗi chữ = vài nét cọ ngắn: ngang, sổ, phẩy, mác
        const ty = Math.floor(k.rand(sd + j) * 4), ox = (k.rand(sd + j + 50) - 0.5) * 20, oy = (k.rand(sd + j + 90) - 0.5) * 22;
        const L = 12 + 10 * k.rand(sd + j + 130);
        ctx.lineWidth = 3 + 2.5 * k.rand(sd + j + 170); ctx.beginPath();
        if (ty === 0) { ctx.moveTo(x + ox - L, y + oy); ctx.lineTo(x + ox + L, y + oy - 2); }
        else if (ty === 1) { ctx.moveTo(x + ox, y + oy - L); ctx.lineTo(x + ox, y + oy + L); }
        else if (ty === 2) { ctx.moveTo(x + ox + L * 0.6, y + oy - L * 0.6); ctx.lineTo(x + ox - L * 0.6, y + oy + L * 0.6); }
        else { ctx.moveTo(x + ox - L * 0.6, y + oy - L * 0.6); ctx.lineTo(x + ox + L * 0.6, y + oy + L * 0.6); }
        ctx.stroke();
      }
    }
  }
  // ngôi sao mới vẽ bằng mực đỏ
  const sx = cx + w / 2 - 90 - 7.5 * 72, sy = cy - 20;
  ctx.strokeStyle = '#A8231E'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(sx, sy, 22, 0, TAU); ctx.stroke();
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * 34, sy + Math.sin(a) * 34); ctx.lineTo(sx + Math.cos(a) * 54, sy + Math.sin(a) * 54); ctx.stroke(); }
  ctx.fillStyle = '#B52A22'; ctx.fillRect(cx - w / 2 + 60, y0 + h - 120, 70, 70);
  ctx.restore();
  // hai trục cuộn
  for (const x of [x0, x1]) { const rg = ctx.createLinearGradient(x - 18, 0, x + 18, 0); rg.addColorStop(0, '#4A2C16'); rg.addColorStop(0.5, '#8A5A30'); rg.addColorStop(1, '#4A2C16'); ctx.fillStyle = rg; ctx.fillRect(x - 18, y0 - 26, 36, h + 52); }
}
export const s20 = {
  draw(k) {
    const { ctx } = k, qc = k.at('c', 0.9, 'inOut');
    if (qc < 1) {
      sky(k, { n: 160, drift: 1 });
      ctx.save(); const z = 1 + 0.04 * k.at('a', k.cue('c') + 1, 'linear'); ctx.translate(960, 480); ctx.scale(z, z); ctx.translate(-960, -480);
      scroll(k, 960, 480, 1080, 460, k.at(k.cue('a', 0.2), 1.6, 'inOut'));
      const sx = 960 + 540 - 90 - 7.5 * 72;
      glowDot(k, sx, 460, 90, '255,210,160', 0.35 * k.at(k.cue('b', 2.0), 0.8) * (0.8 + 0.2 * Math.sin(k.t * 2.4)));
      ctx.restore();
      bigNum(k, '1054', 960, 140, null, { p: k.at(k.cue('b', 0.4), 0.5), size: 100, color: P.gold });
      label(k, '"SAO KHÁCH"', 960, 800, null, { p: k.at(k.cue('b', 3.0), 0.6), size: 64, color: P.cream });
      label(k, 'THẤY GIỮA BAN NGÀY · 23 NGÀY', 960, 890, null, { p: k.at(k.cue('b', 5.7), 0.6), size: 46, color: P.gold });
      mp(k, 'MINH HOẠ', 1 - qc);
    }
    alpha(k, qc, () => {
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      k.photo('cua', 0, 0, W, H, { zoom: [1.0, 1.2], pan: [[0.5, 0.5], [0.52, 0.47]], kp: clamp01((k.t - k.cue('c')) / Math.max(1, k.d - k.cue('c'))), credit: false });
      const bg = ctx.createLinearGradient(0, 760, 0, H); bg.addColorStop(0, 'rgba(0,0,0,0)'); bg.addColorStop(1, 'rgba(0,0,0,0.6)');
      ctx.fillStyle = bg; ctx.fillRect(0, 760, W, H - 760);
      chip(k, 'NASA, ESA · HUBBLE', 60, 70, SRC);
      label(k, 'TINH VÂN CON CUA', 960, 880, null, { p: k.at(k.cue('c', 1.4), 0.6), size: 64, color: P.cream });
      label(k, 'VẪN ĐANG NỞ RA', 960, 960, null, { p: k.at(k.cue('end', -1.4), 0.6), size: 42, color: P.gold });
    });
  },
  sfx: [['whoosh', 'c', 0.2]],
};
