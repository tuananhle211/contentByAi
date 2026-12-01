// Hình MỞ ĐẦU (hook) + CHƯƠNG 1 "Betelgeuse lớn đến mức nào?" + đầu CHƯƠNG 2 "Vì sao nó bỗng mờ đi?" (s01–s09b)
// Tập 172 Betelgeuse sắp nổ. Lời ở video.js; hàm chung ở chung.js (sys3d, sky, stage…).
// Hook (s01 + đầu s02): KHÔNG chữ tên riêng / năm / địa danh trên hình.
import { W, H, SRC, MP, lerp, clamp01, sky, stage, sys3d } from './chung.js';
import { P, fill, bigNum, label, chip, chapterTag, balance } from '/channel/hat-bui-xanh.js';
import { toScreen } from '/engine/gl3d.js';

const TAU = Math.PI * 2;
const sm = (x) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const DARK = { bg: 'rgba(6,10,18,0.78)', color: P.cream, size: 24 };   // chip thông tin (không phải nguồn/mô phỏng)
const HIDE = { mercury: 0, venus: 0, earth: 0, mars: 0 };

// ---------- hàm phụ (một phần chép từ tập 154) ----------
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
function diskPhoto(k, name, x, y, r, o = {}) {
  const [cx, cy] = o.c ?? [0.5, 0.5], s = o.s ?? 0.425, z = o.zoom ?? [1.03, 1.06];
  const B = r / (s * z[1]);
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
  ctx.beginPath(); ctx.arc(x, y, r * (o.clip ?? (z[0] / z[1]) * 0.995), 0, TAU); ctx.clip();
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); ctx.translate(-x, -y); }
  k.photo(name, x - B / 2, y - B / 2, B, B, { zoom: z, pan: [[cx, cy], [cx, cy]], credit: false, p: o.p });
  ctx.restore();
}
function keys(t, kf) {
  if (t <= kf[0][0]) return kf[0][1];
  for (let i = 1; i < kf.length; i++) if (t <= kf[i][0]) { const [t0, v0] = kf[i - 1], [t1, v1] = kf[i]; return lerp(v0, v1, sm((t - t0) / Math.max(1e-6, t1 - t0))); }
  return kf[kf.length - 1][1];
}
// Ảnh full/khung với zoom z và điểm nhìn f = [fx, fy] tự điều khiển → trả hàm (u, v) toạ độ ảnh 0..1 → điểm trên màn hình.
const IMG = { betelgeuse: [2560, 2560], 'lap-ho': [2560, 2560] };
function shot(k, name, x, y, w, h, z, f, o = {}) {
  const [iw, ih] = IMG[name];
  k.photo(name, x, y, w, h, { zoom: [z, z], pan: [f, f], credit: false, p: o.p, alpha: o.alpha, dim: o.dim });
  const s = Math.max(w / iw, h / ih) * z, sw = w / s, sh = h / s;
  const sx = Math.min(Math.max(f[0] * iw - sw / 2, 0), iw - sw), sy = Math.min(Math.max(f[1] * ih - sh / 2, 0), ih - sh);
  const map = (u, v) => [x + (u * iw - sx) * s, y + (v * ih - sy) * s];
  map.s = s; return map;
}
// Ảnh ALMA của ngôi sao (đĩa cam trên nền đen) cộng sáng lên nền: đĩa tâm (x, y) bán kính r; nền đen của ảnh thành trong suốt.
const BC = [0.47, 0.49], BR = 0.21, HOT = [0.425, 0.432];
function starPhoto(k, x, y, r, a = 1) {
  if (a <= 0 || r <= 0) return;
  const { ctx } = k, B = r / BR;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, TAU); ctx.clip();
  k.photo('betelgeuse', x - BC[0] * B, y - BC[1] * B, B, B, { zoom: [1, 1], credit: false });
  ctx.restore();
}
// Chấm sao cam trên trời (vẽ): tâm (x, y), độ sáng b 0..1.
function orangeDot(k, x, y, r, b = 1) {
  const { ctx } = k, tw = 1 + 0.08 * Math.sin(k.gt * 3.1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  glow(ctx, x, y, r * 7 * tw, '255,120,50', 0.35 * b);
  glow(ctx, x, y, r * 2.4, '255,170,90', 0.9 * b);
  ctx.restore();
  k.dot(x, y, r * 0.75, `rgba(255,${Math.round(200 + 40 * b)},170,1)`, 0.35 + 0.65 * b);
}
function chipC(k, s, x, y, o = {}) {
  const size = o.size ?? 28; k.ctx.save(); k.ctx.font = `800 ${size}px "Be Vietnam Pro"`;
  const w = k.ctx.measureText(s).width + size * 1.2; k.ctx.restore();
  chip(k, s, x - w / 2, y, o);
}
// Vòng tròn đánh dấu vẽ dần.
function ring(ctx, x, y, r, color, p, lw = 4, dash) {
  if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp01(p)); ctx.stroke(); ctx.restore();
}
// Vòng quỹ đạo nét đứt trong cảnh 3D (bán kính R đơn vị cảnh, 1 AU = 10).
function ring3d(k, st, R, o = {}) {
  const { ctx } = k, n = 120;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.color ?? P.cream; ctx.lineWidth = o.lw ?? 3; ctx.setLineDash(o.dash ?? [14, 12]);
  ctx.beginPath();
  for (let i = 0; i <= n; i++) { const t = i / n * TAU; const [x, y] = toScreen(st, [Math.cos(t) * R, 0, -Math.sin(t) * R], 0, 0, W, H); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
}
// Bán kính đĩa sao (R đơn vị cảnh, tâm gốc toạ độ) trên màn hình.
function starRadius(st, R) {
  const e = st.camera.matrixWorld.elements;
  const [sx, sy] = toScreen(st, [0, 0, 0], 0, 0, W, H), [rx, ry] = toScreen(st, [e[0] * R, e[1] * R, e[2] * R], 0, 0, W, H);
  return [sx, sy, Math.hypot(rx - sx, ry - sy)];
}
// Đồi + các đài thiên văn bóng đen; turn 0..1 ống kính quay từ hướng riêng về điểm (tx, ty).
const DOMES = [[330, 905, 78, -1.9], [930, 880, 112, -0.4], [1560, 915, 70, -2.4]];
function domes(k, tx, ty, turn = 1) {
  const { ctx } = k;
  const hz = ctx.createLinearGradient(0, H, 0, 640); hz.addColorStop(0, 'rgba(80,100,150,0.35)'); hz.addColorStop(1, 'rgba(80,100,150,0)');
  ctx.fillStyle = hz; ctx.fillRect(-200, 640, W + 400, H);
  ctx.fillStyle = '#03050B';
  ctx.beginPath(); ctx.moveTo(-200, H + 300); ctx.lineTo(-200, 990); ctx.quadraticCurveTo(330, 930, 930, 975); ctx.quadraticCurveTo(1500, 1010, W + 200, 960);
  ctx.lineTo(W + 200, H + 300); ctx.closePath(); ctx.fill();
  for (const [x, y, r, a0] of DOMES) {
    const aim = Math.atan2(ty - (y - r * 0.15), tx - x), ang = lerp(a0, aim, sm(turn));
    ctx.fillStyle = '#03050B'; ctx.fillRect(x - r * 1.05, y, r * 2.1, r * 1.3);
    ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.clip();
    ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2); ctx.fillStyle = 'rgba(255,140,90,0.4)'; ctx.fillRect(-r * 0.13, -r * 1.1, r * 0.26, r * 1.1); ctx.restore();
    ctx.save(); ctx.translate(x, y - r * 0.15); ctx.rotate(ang); ctx.fillStyle = '#03050B'; ctx.fillRect(0, -r * 0.1, r * 1.05, r * 0.2); ctx.restore();
  }
}
// Đường cong độ sáng đợt mờ lớn: tháng m = 0 (9/2019) … 8 (5/2020); đáy ~1/3 giữa tháng 2/2020 (m 5), hồi lại ~tháng 4 (m 7).
const bright = (m) => m < 1 ? 1 : m < 5 ? lerp(1, 0.36, sm((m - 1) / 4)) : m < 7.2 ? lerp(0.36, 1, sm((m - 5) / 2.2)) : 1;
function dimCurve(k, x, y, w, h, upTo, a = 1, o = {}) {
  if (a <= 0) return;
  const { ctx } = k, X = (m) => x + w * m / 8, Y = (b) => y + h - h * b * 0.92;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(6,10,18,0.72)'; ctx.beginPath(); ctx.roundRect(x - 40, y - 70, w + 80, h + 150, 18); ctx.fill();
  ctx.strokeStyle = 'rgba(245,241,230,0.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
  ctx.setLineDash([8, 10]); ctx.strokeStyle = 'rgba(245,241,230,0.3)'; ctx.beginPath(); ctx.moveTo(x, Y(1)); ctx.lineTo(x + w, Y(1)); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = P.orange; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath();
  const n = 80;
  for (let i = 0; i <= n; i++) { const m = upTo * i / n; i ? ctx.lineTo(X(m), Y(bright(m))) : ctx.moveTo(X(m), Y(bright(m))); }
  ctx.stroke();
  k.dot(X(upTo), Y(bright(upTo)), 10, P.gold, 1);
  ctx.restore();
  k.text('ĐỘ SÁNG', x, y - 34, { size: 30, font: 'title', color: P.mute, align: 'left', p: a, fx: 'fade' });
  k.text('BÌNH THƯỜNG', x + w, Y(1) - 26, { size: 26, font: 'title', color: P.mute, align: 'right', p: a, fx: 'fade' });
  const lowA = clamp01((upTo - 4.6) / 0.4) * a;
  k.text('~1/3', X(5), Y(0.36) - 50, { size: 44, font: 'title', color: P.gold, p: lowA, fx: 'fade', outline: P.ink, outlineWidth: 6 });
  k.text(o.lowLabel ?? 'THÁNG 2/2020', X(5), y + h + 40, { size: 32, font: 'title', color: P.cream, p: lowA, fx: 'fade' });
  const upA = clamp01((upTo - 7) / 0.4) * a;
  k.text('THÁNG 4/2020', X(7.2), y + h + 40, { size: 32, font: 'title', color: P.gold, p: upA, fx: 'fade' });
}

// ================= s01 (HOOK): ảnh thật cận cảnh → chấm cam trên trời → nuốt Sao Hỏa → mờ đi =================
export const s01 = {
  draw(k) {
    const { ctx } = k;
    const tb = k.cue('b'), tc = Math.max(k.cue('c'), tb + 2), td = Math.max(k.cue('d'), tc + 2);
    if (k.t < tc) {
      const q = sm(k.at('b', 1.8, 'linear'));
      sky(k, { n: 170, warm: 0.3 });
      ctx.save(); ctx.globalAlpha = 1 - q; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore();
      // ảnh cận cảnh (Ken Burns), rồi lùi ra: cả ảnh co về một chấm (cộng sáng → nền đen trong suốt)
      const z = lerp(1.04, 1.14, clamp01(k.t / Math.max(1, tb + 1.8)));
      const s0 = 0.75 * z, R0 = BR * 2560 * s0, Y0 = 450;
      const X1 = 800, Y1 = 300, sc = Math.pow(0.034, q);
      const X = lerp(960, X1, q), Y = lerp(Y0, Y1, q);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.translate(X, Y); ctx.scale(sc, sc); ctx.translate(-960, -Y0);
      ctx.beginPath(); ctx.arc(960, Y0, R0 * 2.1, 0, TAU); ctx.clip();
      starPhoto(k, 960, Y0, R0, 1);
      ctx.restore();
      if (q > 0.5) orangeDot(k, X, Y, 13, 1 * clamp01((q - 0.5) * 2));
      // chòm sao (vẽ, không tên) hiện quanh chấm cam
      const cp = k.at(k.cue('b', 2.6), 1.6, 'linear');
      const S = 1500, BET = [0.394, 0.422];
      const pt = (u, v) => [X1 + (u - BET[0]) * S, Y1 + (v - BET[1]) * S];
      const ST = [[0.561, 0.444], [0.473, 0.630], [0.500, 0.614], [0.523, 0.594], [0.433, 0.80], [0.62, 0.767]].map(([u, v]) => pt(u, v));
      const LN = [[-1, 0], [-1, 1], [0, 3], [1, 2], [2, 3], [1, 4], [3, 5]];
      if (cp > 0) {
        ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.35)'; ctx.lineWidth = 3;
        LN.forEach(([i, j], n) => {
          const e = clamp01(cp * LN.length - n); if (e <= 0) return;
          const [ax, ay] = i < 0 ? [X1, Y1] : ST[i], [bx, by] = ST[j];
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, bx, e), lerp(ay, by, e)); ctx.stroke();
        });
        ctx.restore();
        ST.forEach(([x, y], i) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, x, y, 34, '170,200,255', 0.6 * cp); ctx.restore(); k.dot(x, y, i === 5 ? 7 : 5, '#EAF2FF', cp); });
      }
      bigNum(k, 'NGÔI SAO NÀY SẮP NỔ?', 960, 985, null, { size: 104, color: P.cream, fx: 'fade', p: 1 - k.at(k.cue('b', 0.4), 0.5), maxWidth: 1760 });
      bigNum(k, 'CHẶNG CUỐI CUỘC ĐỜI', 960, 985, k.cue('b', 1.6), { size: 100, color: P.gold });
    } else if (k.t < td) {
      // Sao khổng lồ đỏ đặt vào chỗ Mặt Trời: phình ra, nuốt Thủy, Kim, Trái Đất, Hỏa
      const t0 = tc + 0.5;
      const sunR = keys(k.t, [[tc, 0.06], [t0, 0.06], [t0 + 2.4, 1.72], [td + 0.5, 1.82]]);
      const d = keys(k.t, [[tc, 46], [t0 + 2.4, 70], [td + 0.5, 74]]);
      const st = sys3d(k, { sunR, hot: 0, glow: 0.8, orbits: 1, speed: 0.6, camDist: d, camTilt: 0.55, camOrbit: 0.02 });
      const [mx, my] = toScreen(st, st.planets.mars, 0, 0, W, H);
      label(k, 'SAO HỎA', mx, my - 40, null, { size: 34, color: '#F0A080', p: k.at(tc + 0.3, 0.4) * clamp01((1.5 - sunR) / 0.12) });
      ring3d(k, st, 15.2, { a: 0.75 * k.at(t0 + 2.2, 0.6), color: P.gold, lw: 3 });
      chip(k, 'MÔ PHỎNG', 60, 70, MP);
      bigNum(k, 'NUỐT CẢ SAO HỎA', 960, 985, t0 + 1.8, { size: 100, color: P.cream });
    } else {
      // Mờ đi gần 2/3
      sky(k, { n: 150, warm: 0.4 });
      const m = k.at(td + 0.3, 2.6, 'inOut'), b = 1 - 0.64 * m;
      const r = 270 * (1 + 0.02 * Math.sin(k.t * 0.8));
      starPhoto(k, 600, 520, r, b);
      ctx.save(); ctx.globalAlpha = 0.4 * m; ctx.fillStyle = '#05070D'; ctx.beginPath(); ctx.arc(600, 520, r * 1.08, 0, TAU); ctx.fill(); ctx.restore();
      starPhoto(k, 600, 520, r, 0.5 * b);
      bigNum(k, 'MỜ ĐI GẦN 2/3', 1400, 400, null, { size: 100, color: P.gold, p: k.at(td + 0.4, 0.5), maxWidth: 820 });
      const bx = 1060, bw = 680, by = 560;
      const pa = k.at(td + 0.2, 0.5);
      ctx.save(); ctx.globalAlpha *= pa;
      ctx.fillStyle = 'rgba(245,241,230,0.12)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, 46, 23); ctx.fill();
      ctx.fillStyle = P.orange; ctx.beginPath(); ctx.roundRect(bx, by, bw * b, 46, 23); ctx.fill();
      ctx.restore();
      k.text('ĐỘ SÁNG', bx, by + 100, { size: 34, font: 'title', color: P.mute, align: 'left', p: pa, fx: 'fade' });
      chip(k, 'MINH HOẠ', 60, 70, MP);
    }
  },
  sfx: [['whoosh', 'b', 0.22], ['boom', ['c', 1.2], 0.12], ['slideDown', ['d', 0.3], 0.18]],
};

// ================= s02 (HOOK tiếp): đài thiên văn hỏi "sắp nổ?" → sáng gần bằng Mặt Trăng → sao nhỏ giấu mặt =================
export const s02 = {
  draw(k) {
    const { ctx } = k;
    const tb = k.cue('b'), tc = Math.max(k.cue('c'), tb + 2);
    if (k.t < tb) {
      sky(k, { n: 170, warm: 0.3 });
      const z = 1 + 0.035 * clamp01(k.t / Math.max(1, tb));
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
      const sx = 1430, sy = 250;
      orangeDot(k, sx, sy, 15, 1);
      domes(k, sx, sy, 1);
      ctx.restore();
      bigNum(k, 'SẮP NỔ TUNG?', 820, 470, 0.15, { size: 130, color: P.cream });
    } else if (k.t < tc) {
      // trời ban ngày: Mặt Trăng mờ + một chấm sáng chói
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3E86C8'); g.addColorStop(1, '#A9D3EE');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const u = k.t - tb, mx = 700 - u * 4, my = 330;
      ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = '#F4F6FA'; ctx.beginPath(); ctx.arc(mx, my, 72, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 0.18; ctx.beginPath(); ctx.arc(mx, my, 72, 0, TAU); ctx.fill(); ctx.restore();
      const px = 1040 - u * 4, py = 300, pa = k.at(tb + 0.3, 0.8), tw = 1 + 0.1 * Math.sin(k.t * 5);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      glow(ctx, px, py, 120 * tw, '220,235,255', 0.55 * pa); glow(ctx, px, py, 34, '255,255,255', 1 * pa);
      ctx.strokeStyle = `rgba(255,255,255,${0.6 * pa})`; ctx.lineWidth = 3;
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + 0.2; ctx.beginPath(); ctx.moveTo(px - Math.cos(a) * 70 * tw, py - Math.sin(a) * 70 * tw); ctx.lineTo(px + Math.cos(a) * 70 * tw, py + Math.sin(a) * 70 * tw); ctx.stroke(); }
      ctx.restore();
      k.dot(px, py, 9, '#FFFFFF', pa);
      // hàng cây / mái nhà bóng tối phía dưới
      ctx.fillStyle = '#163024';
      ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, 930);
      for (let i = 0; i <= 24; i++) { const x = i * 80, y = 905 - 50 * k.rand(i + 500) - (i % 5 === 2 ? 60 : 0); ctx.quadraticCurveTo(x - 40, y - 30, x, y + 10); }
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      bigNum(k, 'SÁNG GẦN BẰNG MẶT TRĂNG', 960, 640, tb + 0.6, { size: 96, color: P.cream, maxWidth: 1700 });
      chip(k, 'MÔ PHỎNG', 60, 70, MP);
    } else {
      // ngôi sao cam lớn + một chấm nhỏ xanh trắng lặng lẽ quay quanh
      sky(k, { n: 160, warm: 0.3 });
      const cx = 960, cy = 450, A = 470, Bq = 120, tilt = -0.18;
      const th = 0.9 + (k.t - tc) * 0.75;
      const pos = (t) => { const x = Math.cos(t) * A, y = Math.sin(t) * Bq; return [cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]; };
      const pa = k.at(tc + 0.5, 0.8);
      ctx.save(); ctx.globalAlpha = 0.4 * pa; ctx.strokeStyle = '#BFD8FF'; ctx.lineWidth = 2.5; ctx.setLineDash([10, 12]);
      ctx.beginPath(); for (let i = 0; i <= 90; i++) { const [x, y] = pos(i / 90 * TAU); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
      const comp = () => { const [x, y] = pos(th); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, x, y, 46, '170,205,255', 0.8 * pa); ctx.restore(); k.dot(x, y, 9, '#EEF5FF', pa); };
      const behind = Math.sin(th) < 0;
      if (behind) comp();
      starPhoto(k, cx, cy, 230 * (1 + 0.02 * Math.sin(k.t)), 1);
      if (!behind) comp();
      bigNum(k, 'MỘT NGÔI SAO GIẤU MẶT?', 960, 960, tc + 1.2, { size: 92, color: P.cream, maxWidth: 1700 });
      chip(k, 'MINH HOẠ', 60, 70, MP);
    }
  },
  sfx: [['chime', ['b', 0.4], 0.18], ['whoosh', 'c', 0.2]],
};

// ================= s03: ảnh chòm Lạp Hộ — khoanh Betelgeuse, ba sao thẳng hàng, phóng vào =================
const BET = [0.394, 0.422], BELT = [[0.473, 0.630], [0.500, 0.614], [0.523, 0.594]];
export const s03 = {
  draw(k) {
    const { ctx } = k;
    fill(k, '#000');
    const td = k.cue('d'), zq = sm(k.at('d', 2.4, 'linear'));
    const z0 = lerp(1.0, 1.1, clamp01(k.t / Math.max(1, td)));
    const z = Math.exp(lerp(Math.log(z0), Math.log(2.8), zq)) * (1 + 0.02 * Math.max(0, k.t - td - 2.4) / 3);
    const f = [lerp(0.47, BET[0], zq), lerp(0.58, BET[1], zq)];
    const map = shot(k, 'lap-ho', 0, 0, W, H, z, f);
    const rel = map.s / 0.75;
    const [bx, by] = map(...BET);
    // vòng khoanh Betelgeuse + tên (từ cảnh này mới ghi tên)
    const rr = 54 * rel;
    ring(ctx, bx, by, rr, P.gold, k.at('a', 1.0), 4);
    label(k, 'BETELGEUSE', bx - rr - 30, by, 'a', { size: 50, color: P.gold, align: 'right' });
    // ba sao thắt lưng
    const B = BELT.map(([u, v]) => map(u, v)), fade = 1 - zq;
    const lp = k.at('b', 1.0) * fade;
    if (lp > 0) {
      const [ax, ay] = B[0], [cx2, cy2] = B[2], ex = (cx2 - ax) * 0.25, ey = (cy2 - ay) * 0.25;
      ctx.save(); ctx.strokeStyle = 'rgba(255,211,78,0.85)'; ctx.lineWidth = 4; ctx.globalAlpha = fade;
      ctx.beginPath(); ctx.moveTo(ax - ex, ay - ey); ctx.lineTo(lerp(ax - ex, cx2 + ex, k.at('b', 1.0)), lerp(ay - ey, cy2 + ey, k.at('b', 1.0))); ctx.stroke(); ctx.restore();
      B.forEach(([x, y]) => ring(ctx, x, y, 20, 'rgba(255,211,78,0.9)', lp, 3));
    }
    label(k, 'BA SAO THẲNG HÀNG', B[2][0] + 70, B[2][1] - 30, null, { size: 46, color: P.gold, align: 'left', p: k.at(k.cue('b', 0.6), 0.6) * fade });
    // mũi tên từ thắt lưng lên ngôi sao cam
    const ap = k.at('c', 0.9) * fade;
    if (ap > 0) {
      const [sx, sy] = B[0], dx = bx - sx, dy = by - sy, L = Math.hypot(dx, dy);
      const ex = sx + dx / L * 40, ey = sy + dy / L * 40, tx = bx - dx / L * (rr + 18), ty = by - dy / L * (rr + 18);
      arrow(ctx, ex, ey, lerp(ex, tx, ap), lerp(ey, ty, ap), P.orange, 6, fade);
    }
    label(k, 'SAO CAM ĐỎ', bx + rr + 30, by, null, { size: 40, color: '#FFB27A', align: 'left', p: k.at(k.cue('c', 0.6), 0.6) * fade });
    chip(k, 'E. SLAWIK/NOIRLAB', 60, 70, SRC);
    chip(k, '~21:00 · HƯỚNG ĐÔNG', W - 60, 70, { ...DARK, size: 28, align: 'right', p: k.at('b', 0.6) * fade });
  },
  sfx: [['click', ['a', 0.2], 0.2], ['whoosh', ['d', 0.2], 0.22]],
};

// ================= s04 (mở chương 1): sao siêu khổng lồ đỏ 3D → 760 lần → bóng bàn vs quả cầu 30 m =================
function building(k, x, yb, w, h, floors, a = 1) {
  const { ctx } = k; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#1C2638'; ctx.fillRect(x, yb - h, w, h);
  ctx.strokeStyle = 'rgba(245,241,230,0.5)'; ctx.lineWidth = 3; ctx.strokeRect(x, yb - h, w, h);
  const fh = h / floors;
  for (let f = 0; f < floors; f++) for (let c = 0; c < 4; c++) {
    const on = k.rand(f * 7 + c + 40) > 0.45;
    ctx.fillStyle = on ? 'rgba(255,214,140,0.85)' : 'rgba(120,140,170,0.35)';
    ctx.fillRect(x + w * (0.1 + c * 0.215), yb - h + f * fh + fh * 0.25, w * 0.14, fh * 0.5);
  }
  ctx.restore();
}
export const s04 = {
  draw(k) {
    const { ctx } = k;
    const tc = k.cue('c');
    if (k.t < tc) {
      const d = lerp(190, 170, k.at(0, Math.max(2, tc), 'inOut')), az = 0.3 + 0.03 * k.t;
      sys3d(k, { sunR: 3.5, hot: 0, glow: 0.7, orbits: 0, show: HIDE, speed: 0, cam: [Math.sin(az) * d, d * 0.12, Math.cos(az) * d] });
      chapterTag(k, 'Betelgeuse lớn đến mức nào?');
      label(k, 'SAO SIÊU KHỔNG LỒ ĐỎ', 960, 985, 0.4, { size: 60, color: P.cream, p: k.at(0.4, 0.6) * (1 - k.at('b', 0.4)) });
      bigNum(k, '~760 LẦN MẶT TRỜI', 960, 985, k.cue('b', 1.2), { size: 100, color: P.gold });
      // Mặt Trời cùng tỉ lệ: một chấm nhỏ xíu
      const sp = k.at(k.cue('b', 2.6), 0.6), sx = 1640, sy = 330;
      ring(ctx, sx, sy, 26, P.gold, sp, 3);
      k.dot(sx, sy, 1.8, '#FFF3C0', sp);
      label(k, 'MẶT TRỜI', sx, sy - 66, null, { size: 36, color: P.gold, p: sp });
      label(k, 'CÙNG TỈ LỆ', sx, sy + 64, null, { size: 28, color: P.mute, p: sp });
      chip(k, 'MÔ PHỎNG', 60, 1020, MP);
      chip(k, 'JOYCE ET AL. 2020', W - 60, 1020, { ...DARK, align: 'right', p: k.at('b', 0.6) });
    } else {
      sky(k, { n: 140 });
      const yb = 900, u = k.t - tc;
      ctx.save(); ctx.translate(W / 2, yb); const z = 1 + 0.012 * u; ctx.scale(z, z); ctx.translate(-W / 2, -yb);
      ctx.fillStyle = '#060A14'; ctx.fillRect(-100, yb, W + 200, 400);
      ctx.strokeStyle = 'rgba(245,241,230,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-100, yb); ctx.lineTo(W + 100, yb); ctx.stroke();
      // quả bóng bàn = Mặt Trời
      const pb = k.at(tc + 0.2, 0.6, 'back');
      const g1 = ctx.createRadialGradient(318, yb - 40, 4, 330, yb - 30, 30); g1.addColorStop(0, '#FFF6D0'); g1.addColorStop(1, '#FFB52E');
      ctx.save(); ctx.globalAlpha *= clamp01(pb); ctx.fillStyle = g1; ctx.beginPath(); ctx.arc(330, yb - 30 * pb, 30 * pb, 0, TAU); ctx.fill(); ctx.restore();
      // quả cầu đỏ cao 30 m
      const ps = k.at(tc + 1.2, 1.4, 'out'), R = 300 * ps, cx = 940, cy = yb - R;
      if (R > 1) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, cx, cy, R * 1.5, '255,90,40', 0.35); ctx.restore();
        const g2 = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R); g2.addColorStop(0, '#FF9A4A'); g2.addColorStop(0.7, '#E2461E'); g2.addColorStop(1, '#8E1E10');
        ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill();
      }
      // toà nhà 10 tầng cùng chiều cao
      const pB = k.at(tc + 2.2, 1.0);
      building(k, 1390, yb, 240, 600 * pB, 10, pB);
      const pr = k.at(tc + 3.0, 0.8);
      if (pr > 0) {
        ctx.save(); ctx.globalAlpha *= pr; ctx.strokeStyle = P.gold; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(1700, yb); ctx.lineTo(1700, yb - 600); ctx.moveTo(1682, yb); ctx.lineTo(1718, yb); ctx.moveTo(1682, yb - 600); ctx.lineTo(1718, yb - 600); ctx.stroke();
        ctx.setLineDash([8, 10]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,211,78,0.5)'; ctx.beginPath(); ctx.moveTo(cx, yb - 600); ctx.lineTo(1700, yb - 600); ctx.stroke(); ctx.restore();
      }
      ctx.restore();
      label(k, 'MẶT TRỜI', 330, 790, null, { size: 40, color: P.gold, p: k.at(tc + 0.4, 0.5) });
      label(k, '4 CM', 330, 970, null, { size: 52, color: P.cream, p: k.at(tc + 0.6, 0.5) });
      label(k, 'BETELGEUSE', 940, 245, null, { size: 52, color: '#FF9A6A', p: k.at(tc + 1.8, 0.5) });
      label(k, '30 M', 1790, 600, null, { size: 56, color: P.gold, p: pr });
      label(k, '10 TẦNG', 1510, 970, null, { size: 44, color: P.cream, p: k.at(tc + 2.8, 0.5) });
      chip(k, 'MINH HOẠ', 60, 70, MP);
    }
  },
  sfx: [['boom', ['b', 1.2], 0.12], ['whoosh', ['c', 1.2], 0.2]],
};

// ================= s04b: ảnh ALMA — chính Betelgeuse, thấy được hình dạng, vùng nóng phình ra =================
export const s04b = {
  draw(k) {
    const { ctx } = k;
    fill(k, '#000');
    const td = k.cue('d');
    const z = keys(k.t, [[0, 1.1], [td, 1.18], [Math.max(k.d, td + 1), 1.27]]);
    const map = shot(k, 'betelgeuse', 0, 0, W, H, z, [0.6, 0.5]);
    const [cx, cy] = map(...BC), R = BR * 2560 * map.s;
    // viền hình dạng (nét đứt) khi nói "thấy được hình dạng"
    const op = k.at('c', 1.4, 'inOut');
    ctx.save(); ctx.globalAlpha = 0.7 * (1 - 0.5 * k.at('d', 0.6)); ring(ctx, cx, cy, R * 1.04, P.cream, op, 3, [12, 12]); ctx.restore();
    // vùng nóng
    const [hx, hy] = map(...HOT), hr = 0.075 * 2560 * map.s, pulse = 1 + 0.06 * Math.sin(k.t * 3);
    ring(ctx, hx, hy, hr * pulse, P.gold, k.at('d', 0.9), 5);
    label(k, 'VÙNG NÓNG', Math.max(hx, 230), Math.max(hy - hr * pulse - 46, 150), k.cue('d', 0.5), { size: 48, color: P.gold });
    label(k, 'ALMA · 2017', 1580, 290, 'b', { size: 54, color: P.cream });
    bigNum(k, 'THẤY ĐƯỢC\nHÌNH DẠNG', 1580, 560, k.cue('c', 0.6), { size: 86, color: P.gold, maxWidth: 600 });
    label(k, 'BỀ MẶT ĐANG SÔI', 1580, 820, k.cue('d', 1.4), { size: 48, color: P.cream });
    chip(k, 'ALMA (ESO/NAOJ/NRAO)', 60, 70, SRC);
  },
  sfx: [['sparkle', ['c', 0.6], 0.15]],
};

// ================= s05: đặt vào giữa Hệ Mặt Trời — nuốt Thủy → Hỏa → vành đai; Sao Mộc còn ở ngoài =================
const NAMES = [['mercury', 'SAO THỦY', 0.39], ['venus', 'SAO KIM', 0.72], ['earth', 'TRÁI ĐẤT', 1.0], ['mars', 'SAO HỎA', 1.52]];
export const s05 = {
  draw(k) {
    const { ctx } = k;
    const ta = k.cue('a'), tb = Math.max(k.cue('b'), ta + 3.5), tc = Math.max(k.cue('c'), tb + 1.6);
    const tA = Math.min(ta + 1.8, tb - 1.5), g1 = clamp01((k.t - tA) / (tb - 0.1 - tA));
    let sunR = k.t < tb ? lerp(0.05, 1.62, g1) : lerp(1.62, 3.5, sm((k.t - tb) / 2.4));
    sunR += 0.02 * Math.sin(k.t * 0.9) * clamp01((k.t - tb - 2.4) / 0.5);
    const d = keys(k.t, [[0, 44], [tb - 0.1, 80], [tb + 2.4, 130], [tc + 1.5, 152], [tc + 9, 160]]);
    const st = sys3d(k, { sunR, hot: 0, glow: 0.7, orbits: 0.9, speed: 0.3, camDist: d, camTilt: 0.75, camOrbit: 0.015 });
    const R = sunR * 10, [sx, sy, Rs] = starRadius(st, R);
    const cp = st.camera.position, camD = Math.hypot(cp.x, cp.y, cp.z);
    // nhãn hành tinh: hiện, rồi tắt khi bị nuốt
    NAMES.forEach(([n, s, a], i) => {
      const [x, y] = toScreen(st, st.planets[n], 0, 0, W, H);
      label(k, s, x, y - 40, null, { size: 32, color: n === 'earth' ? '#8EC8FF' : P.cream, p: k.at(ta + 0.4 + i * 0.25, 0.5) * clamp01((a - sunR) / 0.1) });
    });
    // vành đai tiểu hành tinh (2,2–3,2 AU) vẽ 2D chiếu qua máy quay
    const bp = k.at(0.2, 0.8);
    for (let i = 0; i < 320; i++) {
      const r = 22 + 10 * k.rand(i + 1200), th = k.rand(i + 1500) * TAU + k.gt * 0.03 / Math.pow(r / 10, 1.5), yy = (k.rand(i + 1800) - 0.5) * 0.8;
      if (r < R) continue;
      const P3 = [Math.cos(th) * r, yy, -Math.sin(th) * r];
      const [x, y] = toScreen(st, P3, 0, 0, W, H);
      if (Math.hypot(x - sx, y - sy) < Rs && Math.hypot(P3[0] - cp.x, P3[1] - cp.y, P3[2] - cp.z) > camD) continue;
      k.dot(x, y, 2.4 + 2 * k.rand(i + 2100), '#C9BEAE', 0.9 * bp);
    }
    // nhãn vành đai: ở phía gần máy quay
    const az = Math.atan2(cp.x, cp.z), [blx, bly] = toScreen(st, [Math.sin(az) * 27, 0, Math.cos(az) * 27], 0, 0, W, H);
    label(k, 'VÀNH ĐAI TIỂU HÀNH TINH', blx, Math.min(bly + 56, 960), null, { size: 40, color: '#D8CFC2', p: k.at('b', 0.5) * clamp01((3.15 - sunR) / 0.25) });
    // Sao Mộc 5,2 AU (vẽ 2D), luôn ở bên cạnh trong khung
    const jp = k.at('c', 0.8);
    if (jp > 0) {
      ring3d(k, st, 52, { a: 0.5 * jp, color: '#E8C9A0', lw: 2.5 });
      const thJ = az + 1.25 + 0.01 * (k.t - tc);
      const [jx, jy] = toScreen(st, [Math.sin(thJ) * 52, 0, Math.cos(thJ) * 52], 0, 0, W, H);
      ctx.save(); ctx.globalAlpha *= jp; ctx.beginPath(); ctx.arc(jx, jy, 20, 0, TAU); ctx.clip();
      ctx.fillStyle = '#D9B38C'; ctx.fillRect(jx - 20, jy - 20, 40, 40);
      ctx.fillStyle = '#A9744E'; [-11, -3, 6, 13].forEach((o, i) => ctx.fillRect(jx - 20, jy + o, 40, i % 2 ? 3 : 4));
      ctx.restore();
      label(k, 'SAO MỘC · CÒN Ở NGOÀI', Math.min(Math.max(jx, 380), W - 380), jy - 58, null, { size: 40, color: P.gold, p: k.at(k.cue('c', 0.3), 0.6) });
    }
    chip(k, 'MÔ PHỎNG · KHÔNG THEO TỈ LỆ', 60, 70, MP);
  },
  sfx: [['boom', ['b', 0.3], 0.1]],
};

// ================= s06: nặng 15–20 lần → đốt nhanh → 10 tỷ năm vs 10 triệu năm =================
function hourglass(k, x, y, h, lvl, a = 1) {
  const { ctx } = k, w = h * 0.62, hh = h / 2;
  ctx.save(); ctx.globalAlpha *= a;
  const top = [[x - w / 2, y - hh], [x + w / 2, y - hh], [x + 10, y], [x - 10, y]], bot = [[x - 10, y], [x + 10, y], [x + w / 2, y + hh], [x - w / 2, y + hh]];
  // cát trên (cạn dần) và cát dưới (đầy dần)
  ctx.save(); ctx.beginPath(); top.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.clip();
  const ly = lerp(y - 6, y - hh * 0.92, lvl); ctx.fillStyle = '#FF8A2A'; ctx.fillRect(x - w, ly, 2 * w, y - ly); ctx.restore();
  ctx.save(); ctx.beginPath(); bot.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.clip();
  const bh = hh * 0.92 * (1 - lvl); ctx.fillStyle = '#FF8A2A';
  ctx.beginPath(); ctx.moveTo(x - w, y + hh); ctx.lineTo(x - w, y + hh - bh * 0.6); ctx.lineTo(x, y + hh - bh * 1.25); ctx.lineTo(x + w, y + hh - bh * 0.6); ctx.lineTo(x + w, y + hh); ctx.fill(); ctx.restore();
  // dòng cát chảy nhanh
  if (lvl > 0.02) { ctx.fillStyle = '#FFB060'; ctx.fillRect(x - 4, y, 8, hh * 0.95); for (let i = 0; i < 14; i++) { const f = ((k.gt * 3.2 + i / 14) % 1); k.dot(x + (k.rand(i + 90) - 0.5) * 8, y + f * hh * 0.9, 3, '#FFE0A0', 0.9); } }
  ctx.strokeStyle = P.cream; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - hh); ctx.lineTo(x + w / 2, y - hh); ctx.lineTo(x + 10, y); ctx.lineTo(x + w / 2, y + hh); ctx.lineTo(x - w / 2, y + hh); ctx.lineTo(x - 10, y); ctx.closePath(); ctx.stroke();
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x - w * 0.62, y - hh); ctx.lineTo(x + w * 0.62, y - hh); ctx.moveTo(x - w * 0.62, y + hh); ctx.lineTo(x + w * 0.62, y + hh); ctx.stroke();
  ctx.restore();
}
export const s06 = {
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 140, warm: 0.3 });
    const tb = k.cue('b'), tc = Math.max(k.cue('c'), tb + 2), td = Math.max(k.cue('d'), tc + 2);
    if (k.t < tb) {
      const tilt = 0.85 * k.at(0.5, 1.4, 'back') + 0.03 * Math.sin(k.t * 1.3);
      const pans = balance(k, 960, 900, 960, tilt);
      const [lx, ly] = pans.left, [rx, ry] = pans.right;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, lx, ly - 34, 80, '255,210,120', 0.5); ctx.restore();
      k.dot(lx, ly - 34, 30, '#FFD96A', 1);
      starPhoto(k, rx, ry - 118, 110, 1);
      label(k, 'MẶT TRỜI', lx, ly + 60, 0.3, { size: 40, color: P.gold });
      label(k, 'BETELGEUSE', rx, ry + 60, 0.3, { size: 40, color: '#FF9A6A' });
      bigNum(k, '15–20 LẦN NẶNG HƠN', 960, 170, 0.9, { size: 96, color: P.cream, maxWidth: 1700 });
      chip(k, 'MINH HOẠ', 60, 1020, MP);
    } else if (k.t < tc) {
      const lvl = 1 - clamp01((k.t - tb - 0.3) / Math.max(1.5, (tc - tb) * 0.85));
      const sh = Math.sin(k.t * 9) * 2;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 960, 470, 380, '255,120,40', 0.25 + 0.05 * Math.sin(k.t * 7)); ctx.restore();
      hourglass(k, 960 + sh, 450, 520, lvl, k.at(tb, 0.5));
      bigNum(k, 'ĐỐT NHIÊN LIỆU CỰC NHANH', 960, 900, k.cue('b', 1.6), { size: 86, color: P.orange, maxWidth: 1700 });
      chip(k, 'MINH HOẠ', 60, 1020, MP);
    } else {
      const x0 = 200, x1 = 1720, bw = x1 - x0;
      // Mặt Trời ~10 tỷ năm
      const p1 = k.at(tc, 0.8, 'inOut');
      label(k, 'MẶT TRỜI · ~10 TỶ NĂM', x0, 250, tc, { size: 48, color: P.gold, align: 'left' });
      ctx.save(); ctx.globalAlpha *= p1;
      ctx.fillStyle = 'rgba(245,241,230,0.14)'; ctx.beginPath(); ctx.roundRect(x0, 300, bw * p1, 50, 12); ctx.fill();
      const f1 = 0.46 * k.at(tc + 0.8, 1.4, 'inOut'); ctx.fillStyle = P.gold; ctx.beginPath(); ctx.roundRect(x0, 300, Math.max(1, bw * f1), 50, 12); ctx.fill();
      ctx.restore();
      const xm = x0 + bw * 0.46, pm = k.at(tc + 2.0, 0.5);
      ctx.save(); ctx.globalAlpha *= pm; ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xm, 286); ctx.lineTo(xm, 372); ctx.stroke(); ctx.restore();
      label(k, 'HÔM NAY · 4,6 TỶ NĂM', xm, 410, null, { size: 34, color: P.cream, p: pm });
      // Betelgeuse ~10 triệu năm: cùng tỉ lệ chỉ là một vạch mảnh
      const p2 = k.at(td, 0.6);
      label(k, 'BETELGEUSE · ~10 TRIỆU NĂM', x0, 540, null, { size: 48, color: '#FF9A6A', align: 'left', p: p2 });
      ctx.save(); ctx.globalAlpha *= p2; ctx.fillStyle = 'rgba(245,241,230,0.14)'; ctx.beginPath(); ctx.roundRect(x0, 590, bw, 50, 12); ctx.fill();
      ctx.fillStyle = P.orange; ctx.fillRect(x0, 590, 3, 50); ctx.restore();
      label(k, 'CÙNG TỈ LỆ', x0 + 220, 615, null, { size: 30, color: P.mute, p: p2 * (1 - k.at(k.cue('d', 1.4), 0.4)), align: 'left' });
      // kính lúp: phóng to vạch mảnh
      const p3 = k.at(k.cue('d', 1.4), 0.8), f3 = 0.985 * k.at(k.cue('d', 1.9), 1.6, 'inOut');
      if (p3 > 0) {
        ctx.save(); ctx.globalAlpha *= p3;
        ring(ctx, x0 + 2, 615, 44, P.cream, 1, 3);
        ctx.strokeStyle = 'rgba(245,241,230,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 30, 650); ctx.lineTo(560, 770); ctx.moveTo(x0 + 10, 658); ctx.lineTo(560, 850); ctx.stroke();
        ctx.fillStyle = 'rgba(245,241,230,0.18)'; ctx.beginPath(); ctx.roundRect(560, 770, 1160, 80, 14); ctx.fill();
        const gB = ctx.createLinearGradient(560, 0, 1720, 0); gB.addColorStop(0, '#FF9A4A'); gB.addColorStop(1, '#E5383B');
        ctx.fillStyle = gB; ctx.beginPath(); ctx.roundRect(560, 770, Math.max(1, 1160 * f3), 80, 14); ctx.fill();
        ctx.restore();
        label(k, 'PHÓNG TO', 560, 730, null, { size: 30, color: P.mute, align: 'left', p: p3 });
      }
      bigNum(k, 'ĐÃ ĐI GẦN HẾT', 1140, 950, k.cue('d', 3.2), { size: 84, color: P.gold });
      chip(k, 'MINH HOẠ', 60, 70, MP);
    }
  },
  sfx: [['slideDown', ['a', 0.6], 0.15], ['tick', 'b', 0.2], ['slideUp', 'c', 0.15], ['chime', ['d', 3.2], 0.15]],
};

// ================= s07: 550–700 năm ánh sáng → rời đi từ thời nhà Trần, nhà Lê → bạn đang nhìn quá khứ =================
export const s07 = {
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 160, warm: 0.2 });
    const tb = k.cue('b'), tc = Math.max(k.cue('c'), tb + 2);
    const Y = 520, X0 = 250, X1 = 1650;
    const lp = k.at(0.2, 1.4, 'inOut');
    ctx.save(); ctx.strokeStyle = 'rgba(255,190,120,0.55)'; ctx.lineWidth = 5; ctx.setLineDash([2, 16]); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(X0 + 60, Y); ctx.lineTo(lerp(X0 + 60, X1 - 120, lp), Y); ctx.stroke(); ctx.restore();
    // các xung ánh sáng bay về Trái Đất
    if (lp >= 1) for (let i = 0; i < 3; i++) {
      const f = ((k.t * 0.32 + i / 3) % 1), x = lerp(X0 + 60, X1 - 120, f);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createLinearGradient(x - 160, 0, x, 0); g.addColorStop(0, 'rgba(255,170,90,0)'); g.addColorStop(1, 'rgba(255,200,140,0.9)');
      ctx.fillStyle = g; ctx.fillRect(x - 160, Y - 4, 160, 8); glow(ctx, x, Y, 26, '255,210,160', 0.9); ctx.restore();
    }
    starPhoto(k, X0, Y, 46, 1);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, X1, Y, 150, '120,180,255', 0.3, 90); ctx.restore();
    diskPhoto(k, 'trai-dat-that', X1, Y, 96, { c: [0.499, 0.501], s: 0.434, zoom: [1.04, 1.07], rot: k.t * 0.01 });
    // khoảng cách → sau đó thành trục thời gian
    const pb = k.at('b', 0.7);
    label(k, '~550–700 NĂM ÁNH SÁNG', 950, Y - 100, 0.6, { size: 60, color: P.gold });
    ctx.save(); ctx.globalAlpha *= pb; ctx.strokeStyle = P.cream; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(X0, Y + 80); ctx.lineTo(X0, Y + 120); ctx.moveTo(X1, Y + 120); ctx.lineTo(X1, Y + 160); ctx.stroke(); ctx.restore();
    label(k, 'THỜI NHÀ TRẦN · NHÀ LÊ', 130, Y + 170, null, { size: 48, color: P.cream, align: 'left', p: pb });
    label(k, 'THẾ KỶ 14–15', 130, Y + 232, null, { size: 34, color: P.mute, align: 'left', p: k.at(k.cue('b', 0.5), 0.6) });
    label(k, 'HÔM NAY', X1, Y + 210, null, { size: 48, color: '#8EC8FF', p: k.at(k.cue('b', 0.8), 0.6) });
    arrow(ctx, 810, Y + 172, 1460, Y + 196, 'rgba(245,241,230,0.6)', 4, k.at(k.cue('b', 0.8), 0.8));
    bigNum(k, 'BẠN ĐANG NHÌN QUÁ KHỨ', 960, 935, k.cue('c', 0.3), { size: 92, color: P.cream, maxWidth: 1700 });
    chip(k, 'MINH HOẠ · KHÔNG THEO TỈ LỆ', 60, 70, MP);
  },
  sfx: [['whoosh', ['a', 0.2], 0.18], ['chime', ['c', 0.3], 0.18]],
};

// ================= s08 (mở chương 2): cuối 2019 — Betelgeuse mờ dần, đồ thị còn ~1/3, chòm sao lệch =================
const ORI = { bet: [0.394, 0.422], bel: [0.561, 0.444], b1: BELT[0], b2: BELT[1], b3: BELT[2], sai: [0.433, 0.80], rig: [0.62, 0.767] };
const ORL = [['bet', 'bel'], ['bet', 'b1'], ['bel', 'b3'], ['b1', 'b2'], ['b2', 'b3'], ['b1', 'sai'], ['b3', 'rig']];
export const s08 = {
  draw(k) {
    const { ctx } = k;
    fill(k, '#000');
    const tb = k.cue('b'), tc = Math.max(k.cue('c'), tb + 2), td = Math.max(k.cue('d'), tc + 2);
    const z = lerp(1.0, 1.08, clamp01(k.t / Math.max(1, k.d)));
    const map = shot(k, 'lap-ho', 0, 0, W, H, z, [0.47, 0.56], { dim: 0.12 });
    // độ sáng Betelgeuse theo đồ thị (tháng 0 → 5)
    const mNow = lerp(0, 5.2, k.at(tb, Math.max(2, tc + 2 - tb), 'inOut'));
    const dimA = 1 - bright(mNow);
    const [bx, by] = map(...ORI.bet), rel = map.s / 0.75;
    const gD = ctx.createRadialGradient(bx, by, 0, bx, by, 80 * rel);
    gD.addColorStop(0, `rgba(0,0,0,${Math.min(0.92, 1.35 * dimA)})`); gD.addColorStop(0.6, `rgba(0,0,0,${0.75 * dimA})`); gD.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gD; ctx.fillRect(bx - 90 * rel, by - 90 * rel, 180 * rel, 180 * rel);
    k.dot(bx, by, 6 * rel, '#FFC890', 0.55 * (1 - dimA));
    ring(ctx, bx, by, 60 * rel, 'rgba(255,211,78,0.85)', k.at('b', 0.9) * (1 - k.at('d', 0.5)), 4);
    label(k, '1 TRONG 10 SAO SÁNG NHẤT', bx - 70 * rel, by - 40, null, { size: 38, color: P.gold, align: 'right', p: k.at(k.cue('b', 0.4), 0.6) * (1 - k.at('d', 0.5)) });
    // đồ thị độ sáng (bên phải), tắt khi sang ý chòm sao lệch
    const ga = k.at('c', 0.6) * (1 - k.at('d', 0.6));
    dimCurve(k, 1260, 430, 520, 280, lerp(0, 5.2, k.at(k.cue('c', 0.2), 1.8, 'inOut')), ga);
    // chòm sao lệch: đường nối, vai trái mờ
    const lp = k.at(k.cue('d', 0.2), 1.0);
    if (lp > 0) {
      ctx.save(); ctx.lineWidth = 3;
      ORL.forEach(([a, b]) => {
        const [x1, y1] = map(...ORI[a]), [x2, y2] = map(...ORI[b]), weak = a === 'bet' || b === 'bet';
        ctx.strokeStyle = weak ? 'rgba(255,150,100,0.7)' : 'rgba(245,241,230,0.6)'; ctx.setLineDash(weak ? [8, 10] : []);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, lp), lerp(y1, y2, lp)); ctx.stroke();
      });
      ctx.restore();
    }
    bigNum(k, 'CHÒM SAO\nNHƯ BỊ LỆCH', 1470, 520, k.cue('d', 0.8), { size: 76, color: P.cream, maxWidth: 680 });
    label(k, 'VAI MỜ', bx, by + 70 * rel, k.cue('d', 1.2), { size: 40, color: '#FF9A6A' });
    chapterTag(k, 'Vì sao nó bỗng mờ đi?');
    stage(k, 'CUỐI 2019', { p: k.at(0.2, 0.5) });
    chip(k, 'E. SLAWIK/NOIRLAB', 60, 1020, SRC);
    chip(k, 'MÔ PHỎNG ĐỘ SÁNG', 370, 1020, { ...MP, p: k.at('b', 0.5) });
  },
  sfx: [['slideDown', ['c', 0.2], 0.18]],
};

// ================= s09: mạng xã hội "sắp nổ!" → sao co giãn đổi độ sáng → kính thiên văn quay về =================
const POSTS = [['SẮP NỔ?!', 470, 250], ['NGÔI SAO SẮP CHẾT?', 1350, 200], ['SIÊU TÂN TINH TỚI RỒI?', 820, 450], ['BETELGEUSE SẮP NỔ!', 1440, 560], ['NÓ ĐANG TẮT DẦN?', 430, 700], ['CÓ NGUY HIỂM KHÔNG?', 1080, 800]];
export const s09 = {
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 160, warm: 0.3 });
    const tb = k.cue('b'), tc = Math.max(k.cue('c'), tb + 2);
    if (k.t < tb) {
      orangeDot(k, 960, 520, 12, 0.6 + 0.3 * Math.sin(k.t * 2));
      POSTS.forEach(([s, x, y], i) => {
        const p = k.at(0.2 + i * 0.4, 0.4, 'back'), a = clamp01(p) * (1 - k.at(tb - 0.4, 0.4));
        if (a <= 0) return;
        const yy = y - 10 * (k.t - 0.2 - i * 0.4);
        ctx.save(); ctx.font = '800 40px "Be Vietnam Pro"'; const w = ctx.measureText(s).width + 140; ctx.restore();
        ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, yy); ctx.scale(0.7 + 0.3 * p, 0.7 + 0.3 * p);
        ctx.fillStyle = 'rgba(14,22,40,0.92)'; ctx.strokeStyle = 'rgba(245,241,230,0.35)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-w / 2, -50, w, 100, 18); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#5B6B85'; ctx.beginPath(); ctx.arc(-w / 2 + 48, 0, 24, 0, TAU); ctx.fill();
        ctx.font = '800 40px "Be Vietnam Pro"'; ctx.fillStyle = i % 2 ? P.cream : P.gold; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(s, -w / 2 + 90, 2);
        ctx.restore();
      });
    } else if (k.t < tc) {
      const u = k.t - tb, pul = Math.sin(u * 2.4), r = 230 * (1 + 0.13 * pul), b = 0.75 + 0.25 * Math.sin(u * 2.4 + 1.2);
      const a = k.at(tb, 0.5);
      ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; glow(ctx, 960, 450, r * 1.9, '255,110,50', 0.4 * b); ctx.restore();
      const g = ctx.createRadialGradient(920, 410, r * 0.1, 960, 450, r);
      g.addColorStop(0, `rgba(255,${Math.round(170 + 50 * b)},120,${a})`); g.addColorStop(0.75, `rgba(226,${Math.round(70 + 30 * b)},30,${a})`); g.addColorStop(1, `rgba(140,30,16,${a})`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(960, 450, r, 0, TAU); ctx.fill();
      ctx.save(); ctx.globalAlpha = 0.5 * a; ctx.strokeStyle = P.cream; ctx.setLineDash([10, 12]); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(960, 450, 230 * 1.13, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(960, 450, 230 * 0.87, 0, TAU); ctx.stroke(); ctx.restore();
      bigNum(k, 'CO GIÃN · ĐỔI ĐỘ SÁNG', 960, 900, k.cue('b', 1.4), { size: 84, color: P.cream, maxWidth: 1700 });
      chip(k, 'MINH HOẠ', 60, 70, MP);
    } else {
      const sx = 1380, sy = 240;
      orangeDot(k, sx, sy, 14, 0.8);
      domes(k, sx, sy, k.at(k.cue('c', 0.3), 2.2, 'linear'));
      bigNum(k, 'MỌI KÍNH LỚN\nQUAY VỀ NÓ', 640, 330, k.cue('c', 1.0), { size: 80, color: P.cream, maxWidth: 900 });
      chip(k, 'MINH HOẠ', 60, 70, MP);
    }
  },
  sfx: [['pop', ['a', 0.2], 0.12], ['pop', ['a', 1.0], 0.12], ['pop', ['a', 1.8], 0.12], ['whoosh', ['c', 0.3], 0.18]],
};

// ================= s09b: tháng 4 sáng trở lại — KHÔNG NỔ — vậy điều gì đã xảy ra? =================
export const s09b = {
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 160, warm: 0.3 });
    const tb = k.cue('b'), tc = Math.max(k.cue('c'), tb + 1.2);
    const qa = k.at(k.cue('c', 0.4), 0.7);
    dimCurve(k, 300, 300, 1320, 400, lerp(5, 8, k.at(0.2, 1.8, 'inOut')), 1 - qa);
    bigNum(k, 'KHÔNG NỔ', 960, 930, null, { size: 120, color: P.gold, p: k.at(k.cue('b', 0.1), 0.5) * (1 - qa) });
    // dấu hỏi lớn trên ngôi sao
    if (qa > 0) {
      const u = k.t - tc;
      ctx.save(); ctx.globalAlpha *= qa; starPhoto(k, 960, 520, 210 * (1 + 0.015 * u), 0.85); ctx.restore();
      k.text('?', 960, 520, { size: 360, font: 'title', color: P.cream, fx: 'pop', p: k.at(k.cue('c', 0.2), 0.6, 'back'), outline: P.ink, outlineWidth: 16 });
      bigNum(k, 'ĐIỀU GÌ ĐÃ XẢY RA?', 960, 950, k.cue('c', 0.6), { size: 84, color: P.cream });
      chip(k, 'ALMA (ESO/NAOJ/NRAO)', 60, 70, { ...SRC, p: qa });
    } else chip(k, 'MINH HOẠ', 60, 70, MP);
  },
  sfx: [['slideUp', ['a', 0.3], 0.15], ['boom', ['b', 0.1], 0.1]],
};
