// Hình s28–s43 (chương 5 "Chớp heli…", chương 6 "Thứ còn lại sau cùng", phần kết) — tập 154 Khi Mặt Trời Chết.
// Toạ độ đã đo trên ảnh gốc: Thiên Lang B (104, 299)/370×403 · chấm Trái Đất Voyager (344.5, 344)/454×614 ·
// sao trung tâm Vành Nhẫn Nam (0.50, 0.469) · tâm Mắt Mèo (0.49, 0.495) · tâm Betelgeuse (0.466, 0.49).
import { W, H, SRC, MP, sky, roundPhoto, future, sys3d, lerp, clamp01 } from './chung.js';
import { P, chip, bigNum, label, chapterTag, supernova, balance, elephant, human } from '/channel/hat-bui-xanh.js';
import { three, toScreen } from '/engine/gl3d.js';
import { starSystemScene, starSystemUpdate } from '/channel/hat-bui-xanh-3d.js';

const TAU = Math.PI * 2;
const NONE = { mercury: 0, venus: 0, earth: 0, mars: 0 };
// s37: sao lùn trắng + hành tinh khí khổng lồ (MOA-2010-BLG-477Lb, Nature 2021). Hành tinh đứng yên (speed 0) bên phải sao, camera nhìn
// chếch từ trước → thấy trọn vòng quỹ đạo. Quả cầu 3D chỉ để lấy toạ độ (r rất nhỏ); hình hành tinh vẽ 2D có dải mây (gasGiant).
const WDSYS = starSystemScene({ planets: [{ name: 'jup', a: 2.8, r: 0.05, color: '#D8B98F', a0: 0.05 }], seed: 11 });

// ---------- hàm phụ ----------
const easeIO = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
function alpha(k, a, fn) { if (a <= 0.002) return; k.ctx.save(); k.ctx.globalAlpha *= Math.min(1, a); fn(); k.ctx.restore(); }
// Quầng sáng tròn (cộng sáng). rgb = 'r,g,b'.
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
// Sao lùn trắng 2D: đĩa trắng xanh + quầng.
function wd2d(k, x, y, r, o = {}) {
  alpha(k, o.alpha ?? 1, () => {
    glow(k, x, y, r * (o.halo ?? 2.6), '150,190,255', 0.55 * (o.glow ?? 1) * (0.93 + 0.07 * Math.sin(k.t * 2.1)));
    disk(k, x, y, r, '#FFFFFF', '#A9C4F5');
  });
}
// Vòng tròn đánh dấu (vẽ dần theo p), o.halo = viền tối bên dưới để nổi trên ảnh sáng.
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
// Đường dẫn mảnh từ vật (x1, y1) tới nhãn (x2, y2).
function leader(k, x1, y1, x2, y2, p, color = 'rgba(245,241,230,0.85)') {
  if (p <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= Math.min(1, p * 1.5); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, p), lerp(y1, y2, p)); ctx.stroke();
  ctx.beginPath(); ctx.arc(x1, y1, 5, 0, TAU); ctx.fill(); ctx.restore();
}
// Nhãn có kẹp lề 40 px (nhãn chạy theo vật thể 3D).
function tagAt(k, s, x, y, p, o = {}) {
  const size = o.size ?? 40, w = k.text(s, 0, 0, { size, font: 'title', p: 0 }).w;
  return label(k, s, Math.max(40 + w / 2, Math.min(W - 40 - w / 2, x)), y, null, { ...o, size, p });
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
// Toạ độ màn hình của điểm (fx, fy) 0..1 trong ảnh, theo đúng cách k.photo cắt + Ken Burns (để vòng/nhãn bám vật thể).
function photoPt(k, name, x, y, w, h, o, pt) {
  const img = k.images[name], iw = img.naturalWidth, ih = img.naturalHeight;
  const e = easeIO(clamp01(o.kp ?? k.p)), [z0, z1] = o.zoom ?? [1, 1.06];
  const f0 = o.pan?.[0] ?? o.focus ?? [0.5, 0.5], f1 = o.pan?.[1] ?? f0;
  const z = z0 + (z1 - z0) * e, fx = f0[0] + (f1[0] - f0[0]) * e, fy = f0[1] + (f1[1] - f0[1]) * e;
  const s = Math.max(w / iw, h / ih) * z, sw = w / s, sh = h / s;
  const sx = Math.min(Math.max(fx * iw - sw / 2, 0), iw - sw), sy = Math.min(Math.max(fy * ih - sh / 2, 0), ih - sh);
  return [x + (pt[0] * iw - sx) * s, y + (pt[1] * ih - sy) * s, s];
}
// Sao khổng lồ đỏ 2D: bề mặt có ô đối lưu trôi chậm; o.cut 0..1 mở mặt cắt hình quạt (lõi heli ở đỉnh quạt), o.flash 0..1 chớp heli trong lõi.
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
  const a0 = -Math.PI * 0.62, a1 = a0 + Math.PI * 0.7 * cut, fl = o.flash ?? 0;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R + 1, a0, a1); ctx.closePath(); ctx.clip();
  g = ctx.createRadialGradient(x, y, 0, x, y, R);
  g.addColorStop(0, '#FFF6E0'); g.addColorStop(0.08, '#FFE7A8'); g.addColorStop(0.11, '#FFC24A'); g.addColorStop(0.17, '#FF8A3A'); g.addColorStop(0.5, '#B83A1C'); g.addColorStop(1, '#5A140B');
  ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
  ctx.strokeStyle = 'rgba(255,230,190,0.28)'; ctx.lineWidth = 2; ctx.setLineDash([8, 8]);
  for (const f of [0.11, 0.17, 0.5]) { ctx.beginPath(); ctx.arc(x, y, R * f, 0, TAU); ctx.stroke(); }
  ctx.setLineDash([]);
  if (fl > 0.002) {
    glow(k, x, y, R * (0.15 + 0.8 * fl), '200,230,255', 0.95 * fl);
    ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(220,240,255,${0.55 * fl})`; ctx.lineWidth = 3;
    for (let i = 0; i < 18; i++) {
      const a = a0 + (i + 0.5) / 18 * (a1 - a0), l0 = R * 0.08, l1 = R * (0.3 + 0.6 * fl * (0.6 + 0.4 * Math.sin(k.t * 9 + i * 2.3)));
      ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * l0, y + Math.sin(a) * l0); ctx.lineTo(x + Math.cos(a) * l1, y + Math.sin(a) * l1); ctx.stroke();
    }
  }
  ctx.restore();
  alpha(k, Math.min(1, cut * 2), () => {
    const cr = R * 0.065 * (1 + 0.3 * fl);
    glow(k, x, y, cr * 3, fl > 0.05 ? '200,230,255' : '255,235,190', 0.25 + 0.45 * (o.heat ?? 0) + 0.5 * fl);
    disk(k, x, y, cr, '#FFFFFF', fl > 0.05 ? '#CFE6FF' : '#FFE7A8');
  });
  ctx.save(); ctx.globalAlpha *= Math.min(1, cut * 3); ctx.strokeStyle = 'rgba(245,241,230,0.75)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + Math.cos(a0) * R, y + Math.sin(a0) * R); ctx.lineTo(x, y); ctx.lineTo(x + Math.cos(a1) * R, y + Math.sin(a1) * R); ctx.stroke();
  ctx.restore();
}
// Thiên hà xoắn nhỏ bằng chấm (minh hoạ "cả dải Ngân Hà").
function galaxy(k, x, y, r, p) {
  if (p <= 0) return;
  glow(k, x, y, r * 0.5, '255,230,190', 0.6 * p);
  for (let i = 0; i < 260; i++) {
    const d = Math.pow(k.rand(i + 2400), 0.7) * r, arm = i % 2;
    const a = arm * Math.PI + d / r * 4.2 + (k.rand(i + 2500) - 0.5) * 0.7 + (k.gt ?? 0) * 0.06;
    k.dot(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.42, 0.8 + 1.8 * k.rand(i + 2600), i % 5 ? '#FFF1DC' : '#BFD4FF', p * (0.35 + 0.6 * k.rand(i + 2700)));
  }
}
// Tia cực tím từ lõi toả ra (vệt tím chạy ra ngoài).
function uvRays(k, x, y, R, p) {
  if (p <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineWidth = 3;
  for (let i = 0; i < 28; i++) {
    const a = i / 28 * TAU + k.rand(i + 800) * 0.2, u = (k.t * 0.45 + k.rand(i + 830)) % 1, r0 = 20 + u * R;
    ctx.strokeStyle = `rgba(190,150,255,${0.6 * p * (1 - u)})`;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * (r0 + 60), y + Math.sin(a) * (r0 + 60)); ctx.stroke();
  }
  ctx.restore();
}
// Thị kính kính thiên văn thế kỷ 18: một đốm tròn mờ xanh lục (trông như hành tinh).
function eyepiece(k, x, y, r, p) {
  if (p <= 0) return; const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= p;
  ctx.fillStyle = '#05070C'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.save(); ctx.clip();
  for (let i = 0; i < 14; i++) k.dot(x + (k.rand(i + 900) - 0.5) * r * 1.8, y + (k.rand(i + 930) - 0.5) * r * 1.8, 1.4, '#FFFFFF', 0.5);
  const jx = Math.sin(k.t * 7.3) * 1.5, jy = Math.cos(k.t * 6.1) * 1.5, rr = r * 0.32;
  const g = ctx.createRadialGradient(x + jx, y + jy, 0, x + jx, y + jy, rr);
  g.addColorStop(0, 'rgba(175,232,218,0.95)'); g.addColorStop(0.6, 'rgba(120,200,190,0.75)'); g.addColorStop(1, 'rgba(120,200,190,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + jx, y + jy, rr, 0, TAU); ctx.fill();
  const v = ctx.createRadialGradient(x, y, r * 0.6, x, y, r); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.85)');
  ctx.fillStyle = v; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
  ctx.strokeStyle = P.cream; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  ctx.restore();
}
// Các lớp vỏ khí nở ra từ tâm (vòng elip nét đứt, nghiêng theo tinh vân Vành Nhẫn Nam).
function shellRipples(k, x, y, p, zf) {
  if (p <= 0) return; const { ctx } = k;
  ctx.save(); ctx.lineWidth = 2.5; ctx.setLineDash([10, 12]);
  for (let i = 0; i < 4; i++) {
    const u = (k.t * 0.22 + i / 4) % 1, r = (110 + u * 420) * zf;
    ctx.strokeStyle = `rgba(245,241,230,${0.55 * p * Math.sin(Math.PI * u)})`;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.8, 1.15, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}
// Vành tinh vân phát sáng quanh một ngôi sao (minh hoạ).
function nebRing(k, x, y, r, a, seed = 0) {
  if (a <= 0.002) return; const { ctx } = k; const R = r * (1 + 0.04 * Math.sin(k.t * 1.3 + seed));
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, R * 0.3, x, y, R);
  g.addColorStop(0, 'rgba(110,200,220,0)'); g.addColorStop(0.55, `rgba(110,210,220,${0.38 * a})`); g.addColorStop(0.8, `rgba(240,110,80,${0.48 * a})`); g.addColorStop(1, 'rgba(240,110,80,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill(); ctx.restore();
}
// Chòm Lạp Hộ (Orion) nhìn như trên bầu trời (bắc ở trên): Betelgeuse vai trên trái, Rigel chân dưới phải. Trả toạ độ các sao.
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
  glow(k, cx + 0.02 * u, cy + 0.42 * u, 0.12 * u, '255,150,190', 0.3);   // tinh vân Lạp Hộ mờ dưới đai
  for (const n in ORI) {
    const [x, y] = S[n], m = ORI[n][2], ex = n === 'bet' ? (o.bet ?? 0) : 0;
    const tw = 0.85 + 0.15 * Math.sin((k.gt ?? 0) * (2 + k.rand(m * 13 + n.length)) + m);
    glow(k, x, y, m * (5 + 7 * ex) * tw, n === 'bet' ? '255,140,80' : '190,210,255', 0.6 + 0.4 * ex);
    k.dot(x, y, m * 0.55 * (1 + 0.5 * ex), ORI[n][3], 1);
  }
  return S;
}
// Thìa cà phê (lòng thìa tại x, y; cán sang phải) chứa một nhúm vật chất sao lùn trắng phát sáng.
function spoon(k, x, y, s) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.1);
  ctx.lineWidth = 3 / s; ctx.strokeStyle = P.ink; ctx.lineJoin = 'round';
  const g = ctx.createLinearGradient(0, -34, 0, 12); g.addColorStop(0, '#E8EEF4'); g.addColorStop(1, '#8F9BA8'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(52, -6); ctx.quadraticCurveTo(140, -16, 226, -34); ctx.quadraticCurveTo(242, -36, 238, -22); ctx.quadraticCurveTo(140, -2, 54, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 62, 32, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5E6A78'; ctx.beginPath(); ctx.ellipse(0, -2, 52, 24, 0, 0, TAU); ctx.fill();
  ctx.globalCompositeOperation = 'lighter';
  const h = ctx.createRadialGradient(0, -10, 0, 0, -10, 70); h.addColorStop(0, 'rgba(220,235,255,0.85)'); h.addColorStop(1, 'rgba(150,190,255,0)');
  ctx.fillStyle = h; ctx.fillRect(-70, -80, 140, 140);
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#F4F8FF'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.quadraticCurveTo(0, -40, 40, 0); ctx.quadraticCurveTo(0, 8, -40, 0); ctx.fill();
  for (let i = 0; i < 5; i++) { const tw = 0.5 + 0.5 * Math.sin(k.t * 3 + i * 1.9); ctx.fillStyle = `rgba(255,255,255,${tw})`; ctx.beginPath(); ctx.arc(-24 + i * 12, -8 - 6 * Math.sin(i), 2.2, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Thanh ngang bo tròn; o.flow = mũi tên nhỏ chạy bên trong (thời gian còn tiếp tục).
function bar(k, x, y, w, h, color, o = {}) {
  if (w <= 0) return; const { ctx } = k;
  ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.fill();
  if (o.flow) {
    ctx.clip(); ctx.strokeStyle = 'rgba(14,26,43,0.45)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 32; i++) { const cx = x + ((i * 70 + k.t * 140) % 2240); ctx.beginPath(); ctx.moveTo(cx - 6, y - 7); ctx.lineTo(cx + 4, y); ctx.lineTo(cx - 6, y + 7); ctx.stroke(); }
  }
  ctx.restore();
}
// Đĩa mảnh vụn đá xoắn dần vào sao lùn trắng; side -1 = nửa sau (vẽ trước sao), 1 = nửa trước.
function debris(k, cx, cy, r, p, side) {
  if (p <= 0) return;
  for (let i = 0; i < 160; i++) {
    const u = (k.t * 0.045 + k.rand(i + 1200)) % 1, rr = lerp(640, r * 0.95, Math.pow(u, 0.7));
    const th = k.rand(i + 1300) * TAU + u * TAU * 2.2 + k.t * 0.1, front = Math.sin(th) > 0;
    if ((side > 0) !== front) continue;
    const x = cx + Math.cos(th) * rr, y = cy + Math.sin(th) * rr * 0.3;
    const a = p * Math.min(1, (1 - u) * 8) * (0.5 + 0.5 * k.rand(i + 1400));
    k.dot(x, y, 1.5 + 3.5 * k.rand(i + 1500), ['#8A7A6A', '#A08C74', '#6E6258'][i % 3], a);
    if (front && u > 0.92) glow(k, x, y, 18, '255,220,170', p * 0.5 * Math.sin((u - 0.92) / 0.08 * Math.PI));
  }
}
// Chữ C và N phát sáng trôi từ (x0, y0) tới (x1, y1).
function elements(k, x0, y0, x1, y1, p) {
  if (p <= 0) return;
  for (let i = 0; i < 22; i++) {
    const u = (k.t * 0.11 + k.rand(i + 2000)) % 1, e = u * u * (3 - 2 * u), bend = (k.rand(i + 2100) - 0.5) * 300;
    const x = lerp(x0, x1, e) + Math.sin(u * Math.PI) * bend * 0.3, y = lerp(y0, y1, e) + Math.sin(u * Math.PI) * bend;
    const n = i % 2 === 1, a = p * Math.sin(Math.PI * u);
    glow(k, x, y, 30, n ? '150,200,255' : '255,211,78', 0.35 * a);
    k.text(n ? 'N' : 'C', x, y, { size: 28 + 14 * k.rand(i + 2200), font: 'title', color: n ? '#9FD4FF' : P.gold, alpha: a, outline: P.ink, outlineWidth: 5 });
  }
}
// Hành tinh khí khổng lồ 2D: dải mây gợn sóng trôi, vết bão, tối dần ở rìa + vùng đêm quay lưng với sao; (lx, ly) = hướng tới sao.
const BANDS = [[-0.86, 0.14, '#A9764E'], [-0.62, 0.1, '#EADBBE'], [-0.44, 0.15, '#C08A5E'], [-0.2, 0.1, '#EFE0C2'], [0.0, 0.17, '#B97E52'],
  [0.24, 0.08, '#E6D2AE'], [0.42, 0.14, '#C49A6C'], [0.64, 0.1, '#EADBBE'], [0.84, 0.14, '#A9764E']];
function gasGiant(k, x, y, r, lx, ly) {
  const { ctx } = k, t = k.t;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  ctx.translate(x, y); ctx.rotate(-0.12);
  ctx.fillStyle = '#D8B98F'; ctx.fillRect(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4);
  BANDS.forEach(([cy, h, col], i) => {
    ctx.fillStyle = col; ctx.beginPath();
    for (let j = 0; j <= 24; j++) { const xx = -r * 1.2 + j / 24 * r * 2.4; ctx.lineTo(xx, (cy - h / 2) * r + Math.sin(xx / r * 6 + t * 0.5 + i) * r * 0.018); }
    for (let j = 24; j >= 0; j--) { const xx = -r * 1.2 + j / 24 * r * 2.4; ctx.lineTo(xx, (cy + h / 2) * r + Math.sin(xx / r * 5 - t * 0.4 + i * 2) * r * 0.018); }
    ctx.closePath(); ctx.fill();
  });
  const ox = ((t * 0.03 + 0.2) % 1.4 - 0.7) * r;
  ctx.fillStyle = '#B5603C'; ctx.beginPath(); ctx.ellipse(ox, r * 0.33, r * 0.17, r * 0.08, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(240,215,180,0.6)'; ctx.beginPath(); ctx.ellipse(ox, r * 0.33, r * 0.09, r * 0.04, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  const g = ctx.createRadialGradient(x + lx * r * 0.35, y + ly * r * 0.35, r * 0.1, x, y, r * 1.05);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.7, 'rgba(0,0,0,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  const tg = ctx.createLinearGradient(x + lx * r, y + ly * r, x - lx * r, y - ly * r);
  tg.addColorStop(0, 'rgba(5,8,20,0)'); tg.addColorStop(0.58, 'rgba(5,8,20,0)'); tg.addColorStop(0.78, 'rgba(5,8,20,0.72)'); tg.addColorStop(1, 'rgba(5,8,20,0.95)');
  ctx.fillStyle = tg; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(230,240,255,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, Math.atan2(ly, lx) - 1.2, Math.atan2(ly, lx) + 1.2); ctx.stroke(); ctx.restore();
}
// Trái Đất ảnh thật phủ lạnh (quanh sao lùn trắng) hoặc nóng đỏ (bị nướng).
function earthTint(k, x, y, r, rgba) {
  roundPhoto(k, 'trai-dat-that', x, y, r, 0.84);
  const { ctx } = k; ctx.save(); ctx.fillStyle = rgba; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(200,230,255,0.5)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}

// ================= CHƯƠNG 5: CHỚP HELI VÀ NHỮNG HƠI THỞ CUỐI CÙNG =================
export const s28 = {
  sfx: [['boom', 'b', 0.3]],
  draw(k) {
    sky(k, { warm: 0.7 });
    const x = 800, y = 580, R = 400;
    const cut = k.at(0.2, 1.4, 'inOut') * (1 - k.at('d', 1.6, 'inOut'));
    const fl = k.at('b', 0.25) * (0.88 + 0.12 * Math.sin(k.t * 17)) * (1 - 0.92 * k.at('d', 2.5, 'inOut'));
    giant2d(k, x, y, R, { cut, heat: k.at('a', 2), flash: fl });
    chapterTag(k, 'CHỚP HELI VÀ NHỮNG HƠI THỞ CUỐI CÙNG');
    chip(k, 'MINH HOẠ', 60, 116, MP);
    const pa = k.at('a', 0.8) * (1 - k.at('d', 0.6));
    leader(k, x + 22, y - 22, 1255, 300, pa);
    label(k, 'LÕI ~100 TRIỆU ĐỘ', 1560, 262, null, { p: pa, size: 50, color: P.gold });
    alpha(k, 1 - k.at('d', 0.6), () => {
      bigNum(k, 'CHỚP HELI', 1560, 470, 'b', { size: 100, color: '#DCEBFF' });
      label(k, '= HÀNG TRĂM TỶ\nNGÔI SAO', 1560, 612, 'c', { size: 48, color: P.gold });
      galaxy(k, 1560, 820, 170, k.at('c', 1.2));
    });
    label(k, 'BÊN NGOÀI:\nKHÔNG THẤY GÌ', 1560, 560, null, { p: k.at(k.cue('d', 0.5), 0.8), size: 56 });
  },
};

export const s29 = {
  sfx: [['whoosh', 'b', 0.25]],
  draw(k) {
    sky(k, { warm: 0.6 });
    const pa = k.at('a', 3.5, 'inOut'), pb = k.at('b', 3.5, 'inOut'), pc = k.at('c', 1.5), tc = k.cue('c');
    const base = lerp(lerp(1.0, 0.13, pa), 0.85, pb);
    sys3d(k, {
      sunR: (kk) => base * (1 + 0.13 * pc * Math.sin(Math.max(0, kk.t - tc) * 2.4)),   // "thở": co giãn
      hot: lerp(lerp(0.02, 0.45, pa), 0.03, pb), glow: 1.2, orbits: 0, show: NONE,
      shells: (kk) => 0.62 * clamp01((kk.t - tc) / Math.max(3, kk.d - tc)), shellR: 1.8,   // từng lớp vỏ phụt ra
      camDist: 9 + 38 * base, camTilt: 0.18, camOrbit: 0.03,
    });
    chip(k, 'MÔ PHỎNG', 60, 70, MP);
    label(k, 'HELI → CÁC-BON + Ô-XY · ~100 TRIỆU NĂM', W / 2, 990, null, { p: k.at('a', 0.8) * (1 - k.at('b', 0.6)), size: 46 });
    label(k, 'HELI CẠN → PHÌNH TO LẦN HAI', W / 2, 990, null, { p: k.at('b', 0.8) * (1 - k.at('c', 0.6)), size: 46 });
    label(k, 'NHỮNG HƠI THỞ CUỐI CÙNG', W / 2, 990, null, { p: k.at('c', 0.8), size: 50, color: P.gold });
  },
};

export const s30 = {
  sfx: [['sparkle', 'b', 0.2], ['whoosh', 'c', 0.2]],
  draw(k) {
    const tc = k.cue('c'), q = k.at('c', 1.0, 'inOut');
    const pa = k.at('a', 4, 'inOut'), pb = k.at('b', 1.5);
    sky(k);
    if (q < 1) {
      sys3d(k, {
        sunR: lerp(0.06, 0.012, pa), hot: lerp(0.4, 2, pa), glow: lerp(1, 2.6, pa),
        shells: lerp(0.22, 0.55, k.at('a', 6, 'inOut')) + 0.05 * pb, shellR: 0.9,
        orbits: 0, show: NONE, camDist: lerp(9, 24, k.at(0, 6, 'inOut')), camTilt: 0.3, camOrbit: 0.04,
      }, [0, 0, W, H], lerp(1.05, 1.7, pb));
      alpha(k, 1 - q, () => {
        uvRays(k, W / 2, H / 2, 330, pb);
        const pA = k.at('a', 0.8);
        leader(k, W / 2 + 14, H / 2 - 14, 1190, 300, pA);
        label(k, 'LÕI > 100.000 ĐỘ', 1480, 255, null, { p: pA, size: 50, color: P.gold });
        label(k, 'TIA CỰC TÍM LÀM KHÍ PHÁT SÁNG', W / 2, 990, null, { p: pb, size: 46 });
        chip(k, 'MÔ PHỎNG', 60, 70, MP);
      });
    }
    // {c} ảnh thật: tinh vân Mắt Mèo (Hubble) — đẩy tinh vân sang trái để chừa chỗ thị kính ở {d}
    const kp = clamp01((k.t - tc) / Math.max(1, k.d - tc));
    k.photo('mat-meo', 0, 0, W, H, { zoom: [1.12, 1.24], pan: [[0.56, 0.5], [0.57, 0.5]], kp, p: q, fx: 'fade', credit: false, dim: 0.08 });
    alpha(k, q, () => chip(k, 'NASA · HUBBLE', 60, 70, SRC));
    alpha(k, 1 - k.at('d', 0.5), () => bigNum(k, 'TINH VÂN HÀNH TINH', W / 2, 975, null, { p: k.at(k.cue('c', 0.3), 0.6), size: 80, color: P.gold }));
    const pd = k.at('d', 0.8);
    eyepiece(k, 1680, 500, 160, pd);
    alpha(k, pd, () => chip(k, 'MINH HOẠ', 1680, 305, { ...MP, size: 20, align: 'right' }));
    label(k, 'TRÔNG NHƯ HÀNH TINH', 1680, 712, null, { p: pd, size: 30 });
    label(k, 'TÊN GỌI NHẦM TỪ THẾ KỶ 18', W / 2, 985, null, { p: k.at(k.cue('d', 0.3), 0.8), size: 54, color: P.cream });
  },
};

export const s31 = {
  sfx: [['sparkle', 'c', 0.2]],
  draw(k) {
    k.ctx.fillStyle = '#000'; k.ctx.fillRect(0, 0, W, H);
    const po = { zoom: [1.0, 1.45], pan: [[0.5, 0.47], [0.5, 0.469]], p: k.at(0, 1.5), fx: 'fade', credit: false };
    k.photo('vanh-nhan', 0, 0, W, H, po);
    const [cx, cy, s] = photoPt(k, 'vanh-nhan', 0, 0, W, H, po, [0.4995, 0.469]);
    const zf = s / 0.75;
    chip(k, 'NASA, ESA, CSA, STSCI · WEBB', 60, 70, SRC);
    const pc = k.at('c', 1.0);
    shellRipples(k, cx, cy, pc, zf);
    ring(k, cx, cy, 80 * zf, { p: pc, color: P.gold, width: 4, halo: true });
    label(k, 'VÀNH NHẪN NAM · ~2.500 NĂM ÁNH SÁNG', W / 2, 990, null, { p: k.at('b', 0.8) * (1 - k.at('d', 0.5)), size: 46 });
    bigNum(k, 'GẦN 8 TỶ NĂM NỮA: MẶT TRỜI', W / 2, 975, 'd', { size: 78, color: P.gold, maxWidth: 1760 });
  },
};

export const s32 = {
  sfx: [['chime', 'b', 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k);
    chip(k, 'MINH HOẠ', 60, 70, MP);
    chip(k, 'NATURE ASTRONOMY · 2018', W - 60, 70, { ...SRC, align: 'right', p: k.at('b', 0.6) });
    const X = (m) => 260 + (m - 0.9) * 3500, Y = 640, pAx = k.at(0, 1.2, 'inOut'), xe = lerp(X(0.9), X(1.3), pAx);
    const pa = k.at('a', 0.8), pb = k.at('b', 1.2), pc = k.at('c', 0.8), pd = k.at('d', 1.2);
    // {c} vùng tối bên trái ngưỡng (nhẹ hơn → không có tinh vân sáng)
    alpha(k, pc, () => { ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(X(0.9) - 60, Y - 150, X(0.965) - X(0.9) + 60, 300); });
    // trục khối lượng
    ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(X(0.9), Y); ctx.lineTo(xe, Y); ctx.stroke();
    for (const m of [0.9, 1.0, 1.1, 1.2, 1.3]) if (X(m) <= xe + 1) { ctx.beginPath(); ctx.moveTo(X(m), Y - 18); ctx.lineTo(X(m), Y + 18); ctx.stroke(); }
    ctx.restore();
    label(k, '0,9', X(0.9), Y + 80, null, { p: pAx, size: 42 });
    label(k, '1,3', X(1.3), Y + 80, null, { p: pAx, size: 42 });
    label(k, 'KHỐI LƯỢNG SAO · LẦN MẶT TRỜI', 1300, Y + 175, null, { p: pAx, size: 36, color: P.mute });
    // sao nặng hơn: tinh vân sáng rõ
    [[1.15, 125, 0], [1.25, 145, 1]].forEach(([m, rr, j]) => { nebRing(k, X(m), Y, rr, 0.95 * pa, j); glow(k, X(m), Y, 80, '200,225,255', 0.8 * pa); disk(k, X(m), Y, 22, '#FFFFFF', '#BFD4FF', { alpha: pa }); });
    // Mặt Trời: {a} mờ + "?" → {b} lõi nóng đủ nhanh, sáng lên → {d} tinh vân mờ
    nebRing(k, X(1.0), Y, 105 + 15 * k.at('d', 4), 0.3 * pb + 0.3 * pd, 2);
    disk(k, X(1.0), Y, 28, '#B8C4D0', '#5B6B7C', { alpha: pa * (1 - pb) });
    glow(k, X(1.0), Y, 110, '255,211,78', 0.7 * pb);
    disk(k, X(1.0), Y, 28, '#FFF6D8', P.gold, { alpha: pb });
    label(k, '?', X(1.0) + 52, Y - 78, null, { p: pa * (1 - pb), size: 70 });
    label(k, 'MẶT TRỜI', X(1.0), Y + 80, null, { p: pa, size: 42, color: P.gold });
    // {c} ngưỡng + sao nhẹ hơn vài %
    ctx.save(); ctx.globalAlpha *= pc; ctx.strokeStyle = P.red; ctx.lineWidth = 5; ctx.setLineDash([14, 12]);
    ctx.beginPath(); ctx.moveTo(X(0.965), Y - 140); ctx.lineTo(X(0.965), Y + 50); ctx.stroke(); ctx.restore();
    label(k, 'NGƯỠNG', X(0.965), Y - 178, null, { p: pc, size: 44, color: P.red });
    disk(k, X(0.95), Y, 22, '#6E7A88', '#2E3742', { alpha: k.at(k.cue('c', 0.8), 0.8) });
    label(k, 'NHẸ HƠN VÀI % → TỐI', 440, Y + 175, null, { p: k.at(k.cue('c', 1.2), 0.8), size: 44 });
    // dòng chốt phía trên, mỗi lúc một ý
    alpha(k, 1 - k.at('b', 0.5), () => label(k, 'QUÁ NHẸ ĐỂ CÓ TINH VÂN?', W / 2, 270, 'a', { size: 72 }));
    alpha(k, 1 - k.at('d', 0.5), () => label(k, 'LÕI NÓNG ĐỦ NHANH', W / 2, 270, null, { p: pb, size: 72, color: P.gold }));
    bigNum(k, 'TINH VÂN MỜ · ~10.000 NĂM', W / 2, 270, 'd', { size: 86, color: P.gold });
  },
};

export const s33 = {
  sfx: [['boom', ['b', 1.6], 0.3]],
  draw(k) {
    const { ctx } = k;
    const tc = k.cue('c'), q = k.at('c', 1.2, 'inOut');
    sky(k);
    alpha(k, 1 - q, () => {
      const pa = k.at('a', 0.8);
      glow(k, 560, 520, 160, '255,200,90', 0.5 * pa);
      disk(k, 560, 520, 60, '#FFF3C4', '#FFB43A', { alpha: pa });
      label(k, 'MẶT TRỜI · 1×', 560, 660, null, { p: pa, size: 52 });
      cross(k, 560, 520, 150, k.at(k.cue('a', 1.6), 0.6));
      const tx = k.cue('b', 1.6), pe = clamp01((k.t - tx) / 2.6), gone = k.at(tx, 0.5);
      const sw = 1 + 0.03 * Math.sin(k.t * 3) + 0.06 * k.at(k.cue('b', 0.4), 1.2, 'in');
      glow(k, 1300, 500, 430, '150,190,255', 0.45 * pa * (1 - gone));
      disk(k, 1300, 500, 200 * sw, '#F4F8FF', '#8FB4FF', { alpha: pa * (1 - gone) });
      supernova(k, 1300, 500, 560, pe);
      const dt = k.t - tx;   // tàn dư nở ra sau vụ nổ
      ring(k, 1300, 500, 200 + Math.max(0, dt) * 70, { color: 'rgba(255,160,100,1)', width: 3, alpha: dt > 0.6 ? 0.55 * clamp01(1 - (dt - 0.6) / 6) : 0 });
      glow(k, 1300, 500, 260 + Math.max(0, dt) * 50, '255,120,80', dt > 0.6 ? 0.25 * clamp01(1 - (dt - 0.6) / 8) : 0);
      bigNum(k, '≥ 8× MẶT TRỜI', 1300, 840, null, { p: k.at(k.cue('b', 3.0), 0.5), size: 84, color: P.gold });
    });
    // {c} bầu trời đêm: chòm Lạp Hộ, ngôi sao đỏ ở vai — chưa nói tên
    alpha(k, q, () => {
      ctx.fillStyle = 'rgba(3,5,14,0.55)'; ctx.fillRect(0, 0, W, H);
      const S = orion(k, 960, 560, 300, { lines: k.at(tc + 0.3, 1.8, 'inOut'), bet: k.at(tc + 1.2, 1) * (0.6 + 0.4 * Math.sin(k.t * 2.6)) });
      const [bx, by] = S.bet;
      ring(k, bx, by, 46 + 4 * Math.sin(k.t * 2.4), { p: k.at(tc + 1.4, 0.8), color: P.orange, width: 3 });
      label(k, '?', bx + 80, by - 40, null, { p: k.at(tc + 1.8, 0.6), size: 72, color: P.gold });
    });
    chip(k, 'MINH HOẠ', 60, 70, MP);
  },
};

// ================= CHƯƠNG 6: THỨ CÒN LẠI SAU CÙNG =================
export const s34 = {
  sfx: [['whoosh', 'b', 0.2], ['whoosh', 'd', 0.2]],
  draw(k) {
    const qb = k.at('b', 0.8, 'inOut'), qc = k.at('c', 0.7, 'inOut');
    sky(k);
    // {a} tinh vân tan dần, còn lại sao lùn trắng
    if (qb < 1) sys3d(k, { sunR: 0.025, hot: 2, glow: 2.4, shells: lerp(0.55, 1, k.at(0, 5.5, 'inOut')), shellR: 0.7, orbits: 0, show: NONE, camDist: lerp(26, 10, k.at(0, 6, 'inOut')), camTilt: 0.25, camOrbit: 0.03 });
    alpha(k, 1 - qb, () => label(k, 'SAO LÙN TRẮNG', W / 2, 690, null, { p: k.at('a', 0.8), size: 44 }));
    // {b} cạnh Trái Đất, cùng cỡ
    alpha(k, qb * (1 - qc), () => {
      sky(k);
      wd2d(k, 700, 470, 165);
      roundPhoto(k, 'trai-dat-that', 1220, 470, 165, 0.84);
      label(k, 'SAO LÙN TRẮNG', 700, 690, null, { p: qb, size: 36 });
      label(k, 'TRÁI ĐẤT', 1220, 690, null, { p: qb, size: 36 });
      label(k, '½ MẶT TRỜI · CỠ TRÁI ĐẤT', W / 2, 850, null, { p: k.at(k.cue('b', 0.8), 0.8), size: 60, color: P.gold });
    });
    // {c} một thìa ~5,5 tấn → {d} cân với một con voi
    alpha(k, qc, () => {
      const { ctx } = k; sky(k);
      const pd = k.at('d', 0.9, 'inOut'), land = k.at(k.cue('d', 0.5), 0.5, 'in'), settle = k.at(k.cue('d', 1.0), 1.6);
      const tilt = lerp(-0.7, 0, land) + (land >= 1 ? 0.22 * Math.sin((k.t - k.cue('d', 1.0)) * 6) * (1 - settle) : 0);
      ctx.save(); ctx.globalAlpha *= pd; const pans = balance(k, 960, 960, 820, tilt); ctx.restore();
      const [Lx, Ly] = pans.left, [Rx, Ry] = pans.right;
      spoon(k, lerp(800, Lx - 30, pd), lerp(600, Ly - 16, pd), lerp(2.3, 0.7, pd));
      alpha(k, pd, () => elephant(k, Rx - 110, Ry - (1 - land) * 220, 220));
      label(k, '1 THÌA', Lx, Ly + 60, null, { p: k.at(k.cue('d', 1.2), 0.6), size: 34 });
      label(k, '1 CON VOI', Rx, Ry + 60, null, { p: k.at(k.cue('d', 1.2), 0.6), size: 34 });
      bigNum(k, '~5,5 TẤN', W / 2, 170, null, { p: k.at(k.cue('c', 0.4), 0.5), size: 110, color: P.gold });
    });
    chapterTag(k, 'THỨ CÒN LẠI SAU CÙNG');
    chip(k, 'MINH HOẠ', 60, 116, MP);
  },
};

export const s35 = {
  sfx: [['sparkle', 'b', 0.2]],
  draw(k) {
    sky(k);
    const bx = 520, by = 225, bw = 560, bh = 610;
    const po = { zoom: [1.0, 1.15], pan: [[0.5, 0.5], [0.44, 0.56]], radius: 14, border: ['rgba(245,241,230,0.8)', 4], credit: false, p: k.at(0, 1), fx: 'fade' };
    k.photo('sirius', bx, by, bw, bh, po);
    const [ax, ay] = photoPt(k, 'sirius', bx, by, bw, bh, po, [185 / 370, 190 / 403]);
    const [sx, sy] = photoPt(k, 'sirius', bx, by, bw, bh, po, [104 / 370, 299 / 403]);
    chip(k, 'NASA, ESA · HUBBLE', 60, 70, SRC);
    const pa = k.at('a', 0.8);
    leader(k, ax + 70, ay - 40, 1265, 392, pa);
    label(k, 'THIÊN LANG A', 1480, 380, null, { p: pa, size: 52 });
    label(k, 'SAO SÁNG NHẤT BẦU TRỜI ĐÊM', 1480, 445, null, { p: pa, size: 30, color: P.mute });
    const pb = k.at('b', 0.8);
    ring(k, sx, sy, 28 + 2 * Math.sin(k.t * 2.2), { p: pb, color: P.gold, width: 4, halo: true });
    arrow(k, sx, by + bh + 32, sx, sy + 38, { p: pb, color: P.gold });
    label(k, 'THIÊN LANG B', sx, by + bh + 78, null, { p: pb, size: 46, color: P.gold });
    label(k, 'KHỐI LƯỢNG', 1480, 585, null, { p: k.at('c', 0.6), size: 32, color: P.mute });
    bigNum(k, '≈ 1 MẶT TRỜI', 1480, 670, 'c', { size: 96, color: P.gold });
  },
};

export const s36 = {
  sfx: [['whoosh', 'b', 0.2]],
  draw(k) {
    sky(k);
    chip(k, 'MINH HOẠ', 60, 70, MP);
    const C = [['#FFFFFF', '#BFD4FF', '170,200,255', 0.6], ['#FFF6D8', '#FFD34E', '255,220,120', 0.5], ['#FFC07A', '#FF7A1A', '255,140,60', 0.45], ['#E0503A', '#8E2414', '220,70,40', 0.3], ['#2A2C33', '#0C0D11', '0,0,0', 0]];
    const pa = k.at('a', 4.5, 'linear'), pd = k.at('d', 0.8), y = 320;
    C.forEach(([c0, c1, g, ga], i) => {
      const p = k.seq(pa, i, 5, 0.3), x = 400 + i * 280, r = 72 * (0.8 + 0.2 * p);
      if (i < 4) { glow(k, x, y, 160, g, ga * p * (0.9 + 0.1 * Math.sin(k.t * 1.5 + i))); disk(k, x, y, r, c0, c1, { alpha: p }); return; }
      disk(k, x, y, r, c0, c1, { alpha: p * (1 - pd) });   // sao lùn đen: {d} chỉ còn viền nét đứt — chưa tồn tại
      ring(k, x, y, r, { color: 'rgba(143,163,184,0.85)', width: 3, dash: [10, 10], alpha: p * (0.35 + 0.65 * pd) });
      label(k, '?', x, y, null, { p: pd, size: 60, color: P.mute });
    });
    label(k, 'SAO LÙN TRẮNG', 400, 440, null, { p: k.seq(pa, 0, 5, 0.3), size: 32 });
    label(k, 'SAO LÙN ĐEN', 1520, 440, null, { p: k.seq(pa, 4, 5, 0.3), size: 32 });
    arrow(k, 580, 440, 1340, 440, { p: k.at('a', 4.5, 'inOut'), color: 'rgba(245,241,230,0.5)', width: 3 });
    label(k, 'NGUỘI DẦN', W / 2, 480, null, { p: pa, size: 30, color: P.mute });
    // {b} hai thanh thời gian
    const pb = k.at('b', 0.8);
    label(k, 'TUỔI VŨ TRỤ', 200, 590, null, { p: pb, size: 38, align: 'left' });
    bar(k, 200, 640, 120 * k.at(k.cue('b', 0.3), 0.8), 26, P.gold);
    label(k, '13,8 TỶ NĂM', 350, 640, null, { p: k.at('c', 0.6), size: 44, align: 'left', color: P.gold });
    label(k, 'ĐỂ NGUỘI HẲN', 200, 740, null, { p: pb, size: 38, align: 'left' });
    const b2 = k.at(k.cue('b', 0.6), 3.5, 'in');
    bar(k, 200, 790, (W + 100 - 200) * b2, 26, '#9DB4C8', { flow: true });
    arrow(k, 1800, 790, 1880, 790, { p: k.at(k.cue('b', 3.6), 0.4), color: P.cream, width: 6, head: 26 });
    bigNum(k, 'CHƯA CÓ SAO LÙN ĐEN NÀO', W / 2, 960, 'd', { size: 80, color: P.gold });
  },
};

export const s37 = {
  sfx: [['chime', ['b', 3.0], 0.2]],
  draw(k) {
    sky(k);
    // camera chếch từ trước, trôi chậm vào; sao lùn trắng bên trái, hành tinh bên phải, vòng quỹ đạo trọn trong khung
    const st = three(k, 'wd', WDSYS, starSystemUpdate({ sunR: 0.02, hot: 2, glow: 3, speed: 0, orbits: 1,
      cam: (kk) => [-2 + kk.t * 0.18, 16 - kk.t * 0.05, 74 - kk.t * 0.22], look: [6, 0, 0] }), 0, 0, W, H, { exposure: 1.1 });
    const [sx, sy] = toScreen(st, [0, 0, 0], 0, 0, W, H);
    const [px, py] = toScreen(st, st.planets.jup, 0, 0, W, H);
    // sao lùn trắng: chấm sáng nhỏ nhưng quầng rõ
    glow(k, sx, sy, 170, '150,190,255', 0.45 * (0.94 + 0.06 * Math.sin(k.t * 2)));
    glow(k, sx, sy, 60, '235,242,255', 0.9);
    wd2d(k, sx, sy, 11, { halo: 1.5 });
    // hành tinh khí khổng lồ có dải mây, sáng phía hướng về sao
    const pr = 100 * (1 + 0.004 * k.t), d = Math.hypot(sx - px, sy - py) || 1;
    gasGiant(k, px, py, pr, (sx - px) / d, (sy - py) / d);
    chip(k, 'MÔ PHỎNG · NATURE 2021', 60, 70, MP);
    chip(k, 'KHÔNG THEO TỈ LỆ', 60, 116, MP);
    const pb = k.at(k.cue('b', 3.0), 0.8);   // "một hành tinh to cỡ Sao Mộc" ở b+3,2 s
    leader(k, px, py - pr - 8, px, py - pr - 44, pb);
    tagAt(k, 'HÀNH TINH ~1,4 SAO MỘC', px, py - pr - 76, pb, { size: 46, color: P.gold });
    label(k, 'SAO LÙN TRẮNG', sx, sy + 90, null, { p: k.at(k.cue('b', 5.3), 0.8), size: 40 });
    label(k, 'ĐÃ SỐNG SÓT', W / 2, 975, null, { p: k.at('c', 0.8) * (1 - k.at(k.cue('c', 3.0), 0.5)), size: 56 });
    alpha(k, 1 - k.at(k.cue('d', 2.0), 0.5), () => label(k, 'MẶT TRỜI VÀ SAO MỘC, CUỐI ĐỜI', W / 2, 975, null, { p: k.at(k.cue('c', 3.1), 0.8), size: 56 }));
    bigNum(k, 'CÒN HÀNH TINH ĐÁ?', W / 2, 970, null, { p: k.at(k.cue('d', 2.2), 0.5), size: 88, color: P.gold });
  },
};

export const s38 = {
  sfx: [['sparkle', 'a', 0.2]],
  draw(k) {
    sky(k);
    chip(k, 'MINH HOẠ', 60, 70, MP);
    const cx = 960, cy = 560, r = 165;
    const pa = k.at('a', 1), pb = k.at('b', 0.8), pc = k.at('c', 1.5), pd = k.at('d', 1);
    const sink = k.at('b', 3, 'inOut'), back = k.at(k.cue('c', 1), 3);   // {b} kim loại chìm dần → {c} mảnh vụn rơi xuống bù lại
    debris(k, cx, cy, r, pc, -1);
    wd2d(k, cx, cy, r);
    for (let i = 0; i < 26; i++) {
      const a = k.rand(i + 1600) * TAU, d = Math.sqrt(k.rand(i + 1630)) * r * 0.85 * (1 - 0.6 * sink * (1 - back));
      const tw = 0.5 + 0.5 * Math.sin(k.t * (2 + 2 * k.rand(i + 1660)) + i);
      k.dot(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 5 + 4 * k.rand(i + 1690), ['#B5651D', '#8A96A4', '#5F6F86'][i % 3], pa * (1 - 0.75 * sink * (1 - back)) * (0.55 + 0.45 * tw));
    }
    [['FE', -92, -66], ['MG', 0, -84], ['SI', 92, -66]].forEach(([s, dx, dy]) => label(k, s, cx + dx, cy + dy, null, { p: pa, size: 44, color: P.ink, outline: P.cream, ow: 7 }));
    for (const dx of [-70, 0, 70]) arrow(k, cx + dx, cy - 18, cx + dx, cy + 120, { p: pb * (1 - back), color: P.ink, width: 4, head: 18, dash: [7, 7], dashOff: -k.t * 30 });
    debris(k, cx, cy, r, pc, 1);
    // {d} một hành tinh đá bị xé vụn, mảnh nhập vào đĩa
    alpha(k, pd, () => {
      for (let j = 0; j < 26; j++) { const u = (k.t * 0.25 + j / 26) % 1; k.dot(lerp(1520, 1300, u), lerp(640, 655, u) + Math.sin(u * Math.PI) * 18, 2 + 2 * k.rand(j + 1800), '#A08C74', 1 - u); }
      disk(k, 1520, 640, 30 * (1 - 0.35 * k.at('d', 6)), '#A8927E', '#4E4238');
    });
    label(k, 'SẮT · MA-GIÊ · SI-LIC', W / 2, 200, null, { p: pa * (1 - pc), size: 48 });
    label(k, 'LẼ RA PHẢI CHÌM NHANH', W / 2, 990, null, { p: pb * (1 - k.at('c', 0.5)), size: 46 });
    label(k, 'VẪN CÓ THỨ ĐANG RƠI XUỐNG', W / 2, 990, null, { p: k.at('c', 0.8) * (1 - k.at('d', 0.5)), size: 46 });
    bigNum(k, 'MẢNH VỤN HÀNH TINH ĐÁ', W / 2, 980, 'd', { size: 70, color: P.gold });
  },
};

// ================= KẾT =================
export const s39 = {
  sfx: [['tick', 'b', 0.2], ['tick', 'c', 0.2], ['tick', 'd', 0.2], ['tick', 'e', 0.2]],
  draw(k) {
    const pb = k.at('b', 0.8), pc = k.at('c', 0.8), pd = k.at('d', 0.8), pe = k.at('e', 0.8);
    sky(k, { warm: lerp(0.1, 0.8, k.at('d', 2)) });
    chapterTag(k, 'KẾT');
    chip(k, 'MINH HOẠ', 60, 116, MP);
    const x0 = 320, x1 = 1680, y = 600, X = (g) => lerp(x0, x1, g / 9);
    // future() tự in "HÔM NAY" dưới mốc 0 → mốc 0 chỉ ghi "37 TUỔI"; nhãn dài tách dòng chủ động (chữ 44 px, maxWidth 460)
    future(k, [[0, '37 TUỔI', P.gold, pb, true], [1, 'BIỂN CẠN', '#7FC8FF', pc, false], [5, 'KHỔNG LỒ ĐỎ', P.orange, pd, true], [7.7, 'TINH VÂN →\nSAO LÙN TRẮNG', '#BFD8FF', pe, false]],
      k.at('a', 1.8, 'inOut'), { x0, x1, y });
    // biểu tượng nhỏ trên mỗi mốc
    alpha(k, pb, () => { glow(k, X(0), 410, 90, '255,200,90', 0.5); disk(k, X(0), 410, 34, '#FFF3C4', '#FFB43A'); disk(k, X(0) + 70, 420, 10, '#7FC8FF', P.earth); });
    alpha(k, pc, () => earthTint(k, X(1), 470, 28, 'rgba(150,95,50,0.55)'));
    alpha(k, pd, () => giant2d(k, X(5), 390, 80 * (0.55 + 0.45 * k.at('d', 2.5, 'inOut'))));
    alpha(k, pe, () => { nebRing(k, X(7.7), 470, 64, 1 - 0.6 * k.at('e', 6), 3); wd2d(k, X(7.7), 470, 9, { glow: 1 - 0.6 * k.at('e', 6) }); });
    // con trỏ chạy dọc trục theo lời
    const g = pe > 0 ? lerp(5, 7.7, k.at('e', 2, 'inOut')) : pd > 0 ? lerp(1, 5, k.at('d', 2, 'inOut')) : pc > 0 ? lerp(0, 1, k.at('c', 1.5, 'inOut')) : 0;
    glow(k, X(g), y, 46, '255,240,200', 0.7 * pb);
    k.dot(X(g), y, 8, P.white, pb);
  },
};

export const s40 = {
  sfx: [['chime', 'c', 0.15]],
  draw(k) {
    k.ctx.fillStyle = '#000'; k.ctx.fillRect(0, 0, W, H);
    const po = { zoom: [1.25, 1.4], pan: [[0.6, 0.47], [0.63, 0.47]], dim: 0.45, credit: false, p: k.at(0, 1.2), fx: 'fade' };
    k.photo('vanh-nhan', 0, 0, W, H, po);
    const [nx, ny] = photoPt(k, 'vanh-nhan', 0, 0, W, H, po, [0.4995, 0.469]);
    chip(k, 'NASA, ESA, CSA, STSCI · WEBB', 60, 70, SRC);
    const pb = k.at('b', 1.2), pc = k.at('c', 1.5, 'inOut');
    const hx = 1500, hy = 900, hh = 300, ex = 1380, ey = 540;
    alpha(k, pb * (1 - pc), () => { glow(k, hx, hy - hh * 0.5, 220, '255,211,78', 0.22); human(k, hx, hy, hh); });
    alpha(k, pc, () => { glow(k, ex, ey, 330, '120,180,255', 0.3); roundPhoto(k, 'trai-dat-that', ex, ey, 200, 0.84); chip(k, 'NASA · APOLLO 17', 60, 116, SRC); });
    elements(k, nx, ny, lerp(hx, ex, pc), lerp(hy - hh * 0.55, ey, pc), pb);
    label(k, 'CÁC-BON · NI-TƠ', hx, hy + 60, null, { p: pb * (1 - pc), size: 40 });
  },
};

export const s41 = {
  draw(k) {
    sky(k, { n: 90 });
    k.ctx.fillStyle = 'rgba(0,0,0,0.35)'; k.ctx.fillRect(0, 0, W, H);
    const bx = 627, by = 90, bw = 666, bh = 900;
    const po = { zoom: [1.0, 1.5], pan: [[0.5, 0.5], [0.76, 0.56]], radius: 10, border: ['rgba(245,241,230,0.75)', 4], credit: false, p: k.at(0, 1.2), fx: 'fade' };
    k.photo('cham-xanh', bx, by, bw, bh, po);
    const [ex, ey] = photoPt(k, 'cham-xanh', bx, by, bw, bh, po, [344.5 / 454, 344 / 614]);
    chip(k, 'NASA/JPL · VOYAGER 1 · 1990', 60, 70, SRC);
    label(k, 'TỪ 6 TỶ KM', 330, 540, null, { p: k.at('a', 1) * (1 - k.at('b', 0.8)), size: 44, color: P.mute });
    ring(k, ex, ey, 30 + 2 * Math.sin(k.t * 2), { p: k.at('b', 1), color: P.gold, width: 3, halo: true });
    const pc = k.at('c', 1);
    leader(k, ex + 34, ey, 1380, ey, pc);
    label(k, 'BẠN Ở ĐÂY', 1400, ey, null, { p: pc, size: 44, align: 'left', color: P.gold });
  },
};

export const s42 = {
  sfx: [['whoosh', 'b', 0.2], ['whoosh', 'c', 0.2], ['chime', 'd', 0.2]],
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 120 });
    chip(k, 'MINH HOẠ', 60, 70, MP);
    const pb = k.at('b', 0.8), pc = k.at('c', 0.8);
    ctx.save(); ctx.fillStyle = 'rgba(245,241,230,0.85)'; ctx.fillRect(W / 2 - 3, 230, 6, 620); ctx.restore();
    // trái: bị nuốt — Trái Đất đỏ dần, chìm vào lớp khí khổng lồ đỏ
    ctx.save(); ctx.beginPath(); ctx.rect(40, 230, W / 2 - 80, 620); ctx.clip(); ctx.globalAlpha *= 0.45 + 0.55 * pb;
    giant2d(k, 300, 540, 330);
    const ee = k.at('b', 6, 'inOut'), ex = lerp(790, 560, ee), ey = 540 + Math.sin(k.t * 0.8) * 6;
    alpha(k, 1 - clamp01((ee - 0.75) * 4), () => { earthTint(k, ex, ey, 30, `rgba(255,80,20,${0.65 * ee})`); glow(k, ex, ey, 46, '255,90,30', 0.7 * ee); });
    ctx.restore();
    // phải: trôi lạnh lẽo quanh sao lùn trắng
    ctx.save(); ctx.beginPath(); ctx.rect(W / 2 + 40, 230, W / 2 - 80, 620); ctx.clip(); ctx.globalAlpha *= 0.45 + 0.55 * pc;
    const wx = 1440, wy = 540, th = 0.6 + k.t * 0.12, ox = wx + Math.cos(th) * 330, oy = wy + Math.sin(th) * 95, er = 46 * (1 + 0.12 * Math.sin(th));
    ctx.strokeStyle = 'rgba(245,241,230,0.25)'; ctx.lineWidth = 2; ctx.setLineDash([6, 10]); ctx.beginPath(); ctx.ellipse(wx, wy, 330, 95, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    if (Math.sin(th) < 0) earthTint(k, ox, oy, er, 'rgba(8,16,40,0.6)');
    wd2d(k, wx, wy, 16, { halo: 5 });
    if (Math.sin(th) >= 0) earthTint(k, ox, oy, er, 'rgba(8,16,40,0.6)');
    ctx.restore();
    bigNum(k, 'BỊ NUỐT', W / 4, 160, 'b', { size: 76, color: P.orange });
    bigNum(k, 'TRÔI LẠNH LẼO', W * 3 / 4, 160, 'c', { size: 76, color: '#9FD4FF' });
    bigNum(k, 'BẠN CHỌN?', W / 2, 960, 'd', { size: 92, color: P.gold });
  },
};

export const s43 = {
  sfx: [['chime', 'd', 0.25]],
  draw(k) {
    const { ctx } = k;
    // ảnh ALMA hiện sau khi đọc xong "…mười lăm đến hai mươi lần Mặt Trời" (timing.json: kết thúc ở c − 0,85 s)
    const tsw = k.cue('c', -0.8), q = clamp01((k.t - tsw) / 1.2), qe = q * q * (3 - 2 * q);
    sky(k);
    // {a}{b} chòm Lạp Hộ, ngôi sao đỏ ở vai sáng lên
    alpha(k, 1 - qe, () => {
      ctx.fillStyle = 'rgba(3,5,14,0.55)'; ctx.fillRect(0, 0, W, H);
      const pb = k.at('b', 1.5);
      const S = orion(k, 1060, 560, 300, { lines: k.at(0, 2, 'inOut'), bet: pb * (0.8 + 0.2 * Math.sin(k.t * 3)) });
      const [bx, by] = S.bet;
      ring(k, bx, by, 52, { p: pb, color: P.orange, width: 3 });
      label(k, 'VAI CHÒM LẠP HỘ', bx - 370, by - 24, null, { p: k.at(k.cue('b', 3.0), 0.8), size: 46 });
      label(k, '~15–20 LẦN MẶT TRỜI', bx - 370, by + 44, null, { p: k.at(k.cue('b', 4.3), 0.8), size: 46, color: P.gold });
      chip(k, 'MINH HOẠ', 60, 70, MP);
    });
    // giữa {b}: ảnh ALMA; {c} mờ đi; {d} tập sau
    const kp = clamp01((k.t - tsw) / Math.max(1, k.d - tsw));
    k.photo('betelgeuse', 0, 0, W, H, { zoom: [1.0, 1.12], pan: [[0.47, 0.53], [0.466, 0.53]], kp, p: qe, fx: 'fade' });
    alpha(k, qe, () => {
      ctx.fillStyle = `rgba(0,0,0,${0.5 * k.at('c', 2.5, 'inOut')})`; ctx.fillRect(0, 0, W, H);
      chip(k, 'ALMA (ESO/NAOJ/NRAO)', 60, 70, SRC);
    });
    alpha(k, 1 - k.at('d', 0.5), () => label(k, '2019: MỜ ĐI BÍ ẨN', W / 2, 920, 'c', { size: 56 }));
    label(k, 'TẬP SAU', W / 2, 150, 'd', { size: 60 });
    bigNum(k, 'BETELGEUSE SẮP NỔ?', W / 2, 880, 'd', { size: 92, color: P.gold });
    chip(k, '🔔 ĐĂNG KÝ HẠT BỤI XANH', W / 2 - 230, 1000, { bg: P.gold, p: k.at('d', 0.6) });
  },
};
