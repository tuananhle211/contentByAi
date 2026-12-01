// Hình MỞ ĐẦU + CHƯƠNG 1 "Mặt Trời đã sống được bao lâu?" + CHƯƠNG 2 "Vì sao biển cạn trước khi Mặt Trời chết?" (s01–s14)
// Tập 154 Khi Mặt Trời Chết. Lời ở video.js; dùng hàm chung ở chung.js (sys3d, eat3d, sky, future, stage…).
import { W, H, SRC, MP, lerp, clamp01, sky, stage, future, sys3d, eat3d, T } from './chung.js';
import { P, fill, bigNum, label, chip, chapterTag, countdown, human, earth, thermometer, scaleBar } from '/channel/hat-bui-xanh.js';
import { three, toScreen } from '/engine/gl3d.js';
import { earthScene, earthUpdate } from '/channel/hat-bui-xanh-3d.js';

const TAU = Math.PI * 2;
const sm = (x) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const DARK = { bg: 'rgba(6,10,18,0.78)', color: P.cream, size: 24 };   // chip thông tin (không phải nguồn/mô phỏng)
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- hàm phụ ----------
// Quầng sáng tròn (gradient) tâm (x, y), bán kính r, màu 'r,g,b', độ đậm a ở tâm.
function glow(ctx, x, y, r, rgb, a, r0 = 0) {
  if (a <= 0 || r <= 0) return;
  const g = ctx.createRadialGradient(x, y, r0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// Chip căn giữa tại x.
function chipC(k, s, x, y, o = {}) {
  const size = o.size ?? 28; k.ctx.save(); k.ctx.font = `800 ${size}px "Be Vietnam Pro"`;
  const w = k.ctx.measureText(s).width + size * 1.2; k.ctx.restore();
  chip(k, s, x - w / 2, y, o);
}
// Mũi tên thẳng (thân + đầu tam giác).
function arrow(ctx, x1, y1, x2, y2, color, lw = 5, a = 1) {
  if (a <= 0) return;
  const ang = Math.atan2(y2 - y1, x2 - x1), s = lw * 3;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(ang) * s * 0.8, y2 - Math.sin(ang) * s * 0.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(ang - 0.45) * s * 1.4, y2 - Math.sin(ang - 0.45) * s * 1.4);
  ctx.lineTo(x2 - Math.cos(ang + 0.45) * s * 1.4, y2 - Math.sin(ang + 0.45) * s * 1.4); ctx.closePath(); ctx.fill(); ctx.restore();
}
// Ảnh hành tinh/ngôi sao chụp tròn: đặt tâm đĩa trong ảnh (o.c = [fx, fy], tỉ lệ theo cạnh ảnh) đúng tại (x, y),
// bán kính đĩa trong ảnh o.s (tỉ lệ cạnh ảnh) thành r px; cắt tròn bán kính r * o.clip. Ken Burns nhẹ + o.rot xoay chậm.
function diskPhoto(k, name, x, y, r, o = {}) {
  const [cx, cy] = o.c ?? [0.5, 0.5], s = o.s ?? 0.425, z = o.zoom ?? [1.03, 1.06];
  const B = r / (s * z[1]);
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
  ctx.beginPath(); ctx.arc(x, y, r * (o.clip ?? (z[0] / z[1]) * 0.995), 0, TAU); ctx.clip();   // mặc định: trong mép đĩa ở mọi mức zoom
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); ctx.translate(-x, -y); }
  k.photo(name, x - B / 2, y - B / 2, B, B, { zoom: z, pan: [[cx, cy], [cx, cy]], credit: false, p: o.p });
  ctx.restore();
}
// Phủ "khô cạn" lên đĩa Trái Đất (x, y, r): đổi màu sang nâu giữ sáng tối của ảnh, thêm mảng đáy biển khô + vết nứt. dry 0..1.
function dryOverlay(k, x, y, r, dry, rot = 0) {
  if (dry <= 0) return;
  const { ctx } = k;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  ctx.globalCompositeOperation = 'color'; ctx.fillStyle = `rgba(178,112,58,${0.95 * dry})`; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(120,68,30,${0.5 * dry})`; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.globalCompositeOperation = 'source-over';
  ctx.translate(x, y); ctx.rotate(rot); ctx.translate(-x, -y);
  for (let i = 0; i < 10; i++) {   // mảng đáy biển khô: vệt sẫm mềm, không viền
    const cx = x + (k.rand(i + 911) - 0.5) * 1.5 * r, cy = y + (k.rand(i + 931) - 0.5) * 1.5 * r;
    glow(ctx, cx, cy, r * (0.14 + 0.14 * k.rand(i + 951)), '90,52,26', 0.32 * dry);
  }
  ctx.strokeStyle = `rgba(52,30,16,${0.45 * dry})`; ctx.lineWidth = 1 + r * 0.006; ctx.lineJoin = 'round';
  for (let i = 0; i < 12; i++) {
    let cx = x + (k.rand(i + 1211) - 0.5) * 1.5 * r, cy = y + (k.rand(i + 1231) - 0.5) * 1.5 * r;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    for (let j = 0; j < 5; j++) { cx += (k.rand(i * 9 + j + 1251) - 0.5) * r * 0.2; cy += (k.rand(i * 9 + j + 1291) - 0.5) * r * 0.2; ctx.lineTo(cx, cy); }
    ctx.stroke();
  }
  ctx.restore();
}
// Trái Đất ảnh thật Apollo 17 (cắt tròn) + quầng khí quyển xanh → cam khi khô; a = độ hiện.
function photoEarth(k, x, y, r, dry, a = 1, rot = k.t * 0.004) {
  if (a <= 0) return;
  const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a;
  glow(ctx, x, y, r * 1.28, '120,180,255', 0.35 * (1 - dry), r * 0.95);
  glow(ctx, x, y, r * 1.28, '255,150,80', 0.35 * dry, r * 0.95);
  diskPhoto(k, 'trai-dat-that', x, y, r, { c: [0.499, 0.501], s: 0.434, zoom: [1.04, 1.07], rot });
  dryOverlay(k, x, y, r, dry, rot);
  ctx.restore();
}
// Nội suy qua các mốc [[giây, giá trị], …] (mượt trong từng đoạn).
function keys(t, kf) {
  if (t <= kf[0][0]) return kf[0][1];
  for (let i = 1; i < kf.length; i++) if (t <= kf[i][0]) { const [t0, v0] = kf[i - 1], [t1, v1] = kf[i]; return lerp(v0, v1, sm((t - t0) / Math.max(1e-6, t1 - t0))); }
  return kf[kf.length - 1][1];
}

// ================= s01: đêm 2020, đài Palomar, chòm Thiên Ưng, sao sáng gấp trăm lần =================
const FOC = [1250, 300];   // điểm máy quay đẩy vào trên bầu trời khung rộng
const AQ = [[1000, 440, 9], [970, 388, 6], [1032, 488, 5], [850, 182, 5], [800, 140, 4], [800, 598, 5], [668, 768, 4], [1062, 668, 4], [1180, 770, 4]];
const AQL = [[4, 3], [3, 1], [1, 0], [0, 2], [0, 5], [5, 6], [0, 7], [7, 8]];
const FLARE = [1300, 380];

// Đồi + đài thiên văn bóng đen: tâm mái vòm (x, y), bán kính r; ang = hướng khe mở/ống kính (radian).
function observatory(k, x, y, r, ang) {
  const { ctx } = k;
  const hz = ctx.createLinearGradient(0, H, 0, 620); hz.addColorStop(0, 'rgba(80,100,150,0.35)'); hz.addColorStop(1, 'rgba(80,100,150,0)');
  ctx.fillStyle = hz; ctx.fillRect(-200, 620, W + 400, H - 400);
  const yb = y + r * 1.1;
  ctx.fillStyle = '#03050B';
  ctx.beginPath(); ctx.moveTo(-200, H + 300); ctx.lineTo(-200, yb + 110); ctx.quadraticCurveTo(x - 320, yb - 20, x, yb);
  ctx.quadraticCurveTo(x + 600, yb + 20, W + 200, yb + 170); ctx.lineTo(W + 200, H + 300); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - r * 1.05, y, r * 2.1, r * 1.1 + 6);
  ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.fill();
  // khe mở: ánh đỏ mờ bên trong mái vòm
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.clip();
  ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2);
  ctx.fillStyle = 'rgba(255,140,90,0.4)'; ctx.fillRect(-r * 0.13, -r * 1.1, r * 0.26, r * 1.1);
  ctx.restore();
  // ống kính chĩa ra khe
  ctx.save(); ctx.translate(x, y - r * 0.15); ctx.rotate(ang); ctx.fillStyle = '#03050B'; ctx.fillRect(0, -r * 0.1, r * 1.05, r * 0.2); ctx.restore();
}
function wideStars(k) {
  for (let i = 0; i < 170; i++) {
    const x = k.rand(i + 3100) * W, y = k.rand(i + 3400) * 760, r = 0.8 + Math.pow(k.rand(i + 3700), 4) * 2.8;
    k.dot(x, y, r, i % 8 === 0 ? '#FFE3C0' : '#FFFFFF', 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(k.gt * (0.9 + k.rand(i + 3900)) + i)));
  }
}
// Khung cận chòm Thiên Ưng (cách điệu) + ngôi sao bùng sáng fl 0..1; mk 0..1 vòng đánh dấu.
function closeField(k, fl, mk) {
  const { ctx } = k, t = k.gt;
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.5);
  const g = ctx.createLinearGradient(0, -420, 0, 420); g.addColorStop(0, 'rgba(150,140,220,0)'); g.addColorStop(0.5, 'rgba(170,160,230,0.10)'); g.addColorStop(1, 'rgba(150,140,220,0)');
  ctx.fillStyle = g; ctx.fillRect(-1500, -420, 3000, 840); ctx.restore();
  for (let i = 0; i < 420; i++) {
    const x = -150 + k.rand(i + 800) * (W + 300), y = -150 + k.rand(i + 1300) * (H + 300), r = 0.7 + Math.pow(k.rand(i + 1800), 4) * 2.6;
    k.dot(x, y, r, i % 7 === 0 ? '#FFD9B0' : i % 5 === 0 ? '#CFE0FF' : '#FFFFFF', 0.3 + 0.5 * (0.5 + 0.5 * Math.sin(t * (0.7 + k.rand(i + 2300)) + i)));
  }
  ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.28)'; ctx.lineWidth = 2.5; ctx.setLineDash([10, 8]);
  for (const [a, b] of AQL) { ctx.beginPath(); ctx.moveTo(AQ[a][0], AQ[a][1]); ctx.lineTo(AQ[b][0], AQ[b][1]); ctx.stroke(); }
  ctx.restore();
  for (const [x, y, r] of AQ) { glow(ctx, x, y, r * 4, '255,240,220', 0.35); k.dot(x, y, r * 0.6, '#FFFFFF', 0.95); }
  const [fx, fy] = FLARE;
  if (mk > 0) { ctx.save(); ctx.globalAlpha *= mk * (1 - 0.6 * fl); ctx.strokeStyle = P.gold; ctx.lineWidth = 3; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.arc(fx, fy, 40 + 8 * Math.sin(t * 2), 0, TAU); ctx.stroke(); ctx.restore(); }
  glow(ctx, fx, fy, 14 + 190 * fl, '255,205,150', 0.25 + 0.55 * fl);
  glow(ctx, fx, fy, 6 + 60 * fl, '255,240,220', 0.5 + 0.5 * fl);
  if (fl > 0.02) {
    const L = 30 + 170 * fl * (0.95 + 0.05 * Math.sin(t * 3));
    ctx.save(); ctx.lineCap = 'round';
    for (const [dx, dy] of [[1, 0], [0, 1]]) {
      const gr = ctx.createLinearGradient(fx - dx * L, fy - dy * L, fx + dx * L, fy + dy * L);
      gr.addColorStop(0, 'rgba(255,230,200,0)'); gr.addColorStop(0.5, `rgba(255,240,220,${0.9 * fl})`); gr.addColorStop(1, 'rgba(255,230,200,0)');
      ctx.strokeStyle = gr; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(fx - dx * L, fy - dy * L); ctx.lineTo(fx + dx * L, fy + dy * L); ctx.stroke();
    }
    ctx.restore();
  }
  k.dot(fx, fy, 2.2 + 7 * fl, '#FFF6E8', 0.75 + 0.25 * fl);
}
// Đồ thị độ sáng: phẳng → vọt lên (~1 tuần) → giảm chậm; khung (x, y, w, h), p vẽ dần.
function flareCurve(k, x, y, w, h, p, a = 1) {
  if (a <= 0) return;
  const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(6,10,18,0.72)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(245,241,230,0.35)'; ctx.lineWidth = 2; ctx.stroke();
  const px = x + 30, py = y + 46, pw = w - 56, ph = h - 92;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + ph); ctx.lineTo(px + pw, py + ph); ctx.stroke();
  const f = (u) => (u < 0.42 ? 0.06 : u < 0.58 ? 0.06 + 0.94 * sm((u - 0.42) / 0.16) : 1 - 0.38 * (u - 0.58) / 0.42);
  const n = Math.round(160 * p);
  ctx.beginPath();
  for (let i = 0; i <= n; i++) { const u = i / 160, X = px + u * pw, Y = py + ph - f(u) * ph; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
  ctx.strokeStyle = P.gold; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
  const ux0 = px + 0.42 * pw, ux1 = px + 0.58 * pw, q = clamp01((p - 0.55) / 0.2);
  ctx.globalAlpha *= q; ctx.strokeStyle = P.gold; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(ux0, py + ph + 8); ctx.lineTo(ux0, py + ph + 16); ctx.lineTo(ux1, py + ph + 16); ctx.lineTo(ux1, py + ph + 8); ctx.stroke();
  ctx.restore();
  k.text('ĐỘ SÁNG', x + 30, y + 24, { size: 22, font: 'title', color: P.mute, align: 'left', fx: 'fade', p: a });
  k.text('~1 TUẦN', (ux0 + ux1) / 2, py + ph + 34, { size: 22, font: 'title', color: P.gold, fx: 'fade', p: a * q });
}

export const s01 = {
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 120 });
    const zc = k.at('c', 2.4, 'inOut');
    const z = Math.pow(9, zc), tx = lerp(FOC[0], W / 2, zc), ty = lerp(FOC[1], H / 2, zc);
    // khung rộng: trời sao + đài thiên văn trên đồi (máy quay trôi nhẹ trước khi đẩy vào)
    const wa = 1 - clamp01((zc - 0.5) / 0.4);
    if (wa > 0) {
      const drift = 1 + 0.03 * k.at(0, Math.max(1, k.cue('c')), 'inOut');
      ctx.save(); ctx.globalAlpha *= wa; ctx.translate(tx, ty); ctx.scale(z * drift, z * drift); ctx.translate(-FOC[0], -FOC[1]);
      wideStars(k);
      observatory(k, 600, 745, 90, -0.6 + 0.06 * Math.sin(k.t * 0.4));
      ctx.restore();
    }
    // khung cận: chòm Thiên Ưng, nở ra từ điểm đẩy vào
    const fl = k.at(k.cue('d', 0.6), 2.2, 'out'), mk = k.at('d', 0.5);
    const ca = clamp01((zc - 0.25) / 0.5);
    if (ca > 0) {
      const s2 = (z / 9) * (1 + 0.006 * Math.max(0, k.t - k.cue('c', 2.4)));
      ctx.save(); ctx.globalAlpha *= ca; ctx.translate(tx, ty); ctx.scale(s2, s2); ctx.translate(-W / 2, -H / 2);
      closeField(k, fl, mk);
      ctx.restore();
    }
    label(k, 'ĐÀI PALOMAR · CALIFORNIA', 640, 968, null, { size: 50, color: P.cream, p: k.at('b', 0.6) * (1 - zc) });
    chip(k, 'MÔ PHỎNG', 60, 70, MP);
    countdown(k, '2020', { p: k.at('a', 0.6) });
    chip(k, 'CHÒM THIÊN ƯNG · ~12.000 NĂM ÁNH SÁNG', 60, 1010, { ...DARK, size: 26, p: k.at(k.cue('c', 1.6), 0.6) });
    flareCurve(k, 1430, 590, 410, 230, k.at(k.cue('d', 0.6), 2.2, 'linear'), k.at('d', 0.5));
    bigNum(k, 'SÁNG GẤP 100 LẦN', 1240, 950, k.cue('d', 1.8), { size: 92, color: P.gold });
  },
  sfx: [['whoosh', 'c', 0.25], ['sparkle', ['d', 0.6], 0.25]],
};

// ================= s02: ngôi sao nuốt hành tinh cỡ Sao Mộc =================
export const s02 = {
  draw(k) {
    const { ctx } = k;
    fill(k, '#02040A');
    const tI = k.cue('b', 1.4);                        // lúc hành tinh lao vào sao
    const sp = clamp01(k.t / tI);
    const aG = lerp(0.14, 0.045, Math.pow(sp, 1.7));   // quỹ đạo co dần (AU)
    const since = k.t - tI;
    const fl = since < 0 ? 0 : Math.min(1, since / 0.35) * Math.exp(-Math.max(0, since - 0.35) / 2.8);
    const F = 0.1 * k.t + 0.25 * Math.min(k.t, tI) ** 2 / tI;   // góc quay tích luỹ: quay nhanh dần khi xoắn vào
    const st = eat3d(k, {
      sunR: 0.05, hot: 0.75, glow: 1 + 3 * fl, orbits: 0.55 * (1 - sp),
      a: { gas: aG }, speed: F / Math.max(k.gt, 1e-3),
      camDist: lerp(7.4, 6.2, k.at(0, k.d, 'inOut')), camTilt: 0.42, camOrbit: 0.03,
    });
    const [sx, sy] = toScreen(st, [0, 0, 0], 0, 0, W, H);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    glow(ctx, sx, sy, 140 + 520 * fl, '255,190,120', 0.75 * fl);
    if (fl > 0) { ctx.strokeStyle = `rgba(255,210,160,${0.5 * fl})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sx, sy, 120 + 600 * Math.min(1, since / 2.2), 0, TAU); ctx.stroke(); }
    ctx.restore();
    const [px, py] = toScreen(st, st.planets.gas, 0, 0, W, H);
    label(k, 'HÀNH TINH CỠ SAO MỘC', px, py - 70, null, { size: 34, color: '#E8CFA8', p: k.at(k.cue('a', 0.8), 0.6) * (1 - clamp01((k.t - (tI - 0.9)) / 0.5)) });
    chip(k, 'MÔ PHỎNG', 60, 70, MP);
    countdown(k, '2023', { p: k.at('a', 0.6) });
    bigNum(k, 'NUỐT TRỌN MỘT HÀNH TINH', W / 2, 890, tI + 0.2, { size: 88 });
    label(k, 'LẦN ĐẦU TIÊN LOÀI NGƯỜI THẤY', W / 2, 995, 'c', { size: 46, color: P.gold });
  },
  sfx: [['boom', ['b', 1.4], 0.22]],
};

// ================= s03: Mặt Trời phình ra nuốt Thủy, Kim; Trái Đất? =================
const PL = { mercury: [1.2, 0.39], venus: [2.6, 0.72], earth: [0.4, 1.0] };   // [a0, a] như SOLAR
const S03 = 0.04;                                                              // tốc độ quay quanh (đếm từ đầu cảnh)
const plAng = (n, t) => PL[n][0] + t * S03 * 0.35 / Math.pow(PL[n][1], 1.5);
const plPos = (n, t) => { const a = plAng(n, t), r = PL[n][1] * 10; return [Math.cos(a) * r, 0, -Math.sin(a) * r]; };

export const s03 = {
  draw(k) {
    const { ctx } = k;
    fill(k, '#02040A');
    const ta = k.cue('a'), tb = k.cue('b'), tc = Math.max(k.cue('c'), tb + 1.2), td = Math.max(k.cue('d'), tc + 1.2);
    const sunR = keys(k.t, [[0, 0.04], [ta + 0.6, 0.04], [tb + 0.9, 0.40], [tc - 0.1, 0.46], [tc + 0.9, 0.725], [td + 0.2, 0.77], [Math.max(k.d, td + 1), 0.88]]);
    const g = clamp01((sunR - 0.04) / 0.84);
    const d = 26 + 8 * g, el = 0.42, phi = 1.9 + k.t * 0.012;
    const cam = [Math.cos(phi) * d * Math.cos(el), d * Math.sin(el), -Math.sin(phi) * d * Math.cos(el)];
    const st = sys3d(k, { sunR, hot: 1 - 0.9 * g, orbits: 0.75, speed: S03 * k.t / Math.max(k.gt, 1e-3), cam });
    const [sx, sy] = toScreen(st, [0, 0, 0], 0, 0, W, H);
    // bán kính đĩa sao trên màn hình (điểm ở mép theo vectơ "phải" của máy quay) + quầng
    const [rx, ry] = toScreen(st, [-Math.sin(phi) * sunR * 10, 0, -Math.cos(phi) * sunR * 10], 0, 0, W, H);
    const Rs = Math.hypot(rx - sx, ry - sy) * 1.05 + 34;
    // nhãn nằm trên tia từ tâm sao qua hành tinh, luôn ở NGOÀI đĩa sao (sao phình → nhãn bị đẩy ra);
    // hành tinh đã bị nuốt → nhãn bám chỗ cuối cùng rồi mờ đi
    const tag = (n, s, tEat, cue, col, size = 40) => {
      const [x, y] = toScreen(st, plPos(n, Math.min(k.t, tEat)), 0, 0, W, H);
      let dx = x - sx, dy = y - sy; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      const hw = s.length * 0.62 * size / 2 + 12, hh = size * 0.7, ext = Math.abs(dx) * hw + Math.abs(dy) * hh;
      const dist = Math.max(L + 34 + ext, Rs + ext);
      const lx = Math.min(W - 40 - hw, Math.max(40 + hw, sx + dx * dist)), ly = Math.min(H - 50, Math.max(130, sy + dy * dist));
      label(k, s, lx, ly, null, { size, color: col, p: k.at(cue, 0.5) * (1 - clamp01((k.t - tEat - 1.4) / 0.6)) });
    };
    tag('mercury', 'SAO THỦY ✓', tb + 0.85, 'b', P.cream);
    tag('venus', 'SAO KIM ✓', tc + 0.85, 'c', P.cream);
    tag('earth', 'TRÁI ĐẤT?', 1e9, 'd', P.gold, 48);
    const [ex, ey] = toScreen(st, st.planets.earth, 0, 0, W, H);
    ctx.save(); ctx.globalAlpha *= k.at('d', 0.6) * (0.6 + 0.4 * Math.sin(k.t * 3)); ctx.strokeStyle = P.gold; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(ex, ey, 34, 0, TAU); ctx.stroke(); ctx.restore();
    chip(k, 'MÔ PHỎNG · KHÔNG THEO TỈ LỆ', 60, 70, MP);
  },
  sfx: [['boom', ['b', 0.9], 0.12], ['boom', ['c', 0.9], 0.12]],
};

// ================= s04: lời hứa — trục thời gian tương lai =================
export const s04 = {
  draw(k) {
    const { ctx } = k;
    sky(k);
    const Y = 620, X = (g) => lerp(180, 1740, g / 9);
    const pd = k.at('d', 0.6);
    bigNum(k, 'TỪ HÔM NAY ĐẾN TẬN CÙNG', W / 2, 150, null, { size: 80, color: P.cream, fx: 'fade', p: k.at(k.cue('a', 0.3), 0.7) * (1 - pd), maxWidth: 1700 });
    future(k, [], k.at('a', 2.5, 'inOut'), { y: Y });
    const pulse = 1 + 0.25 * Math.sin(k.t * 3);
    const mark = (x, col, q, r = 18) => { if (q <= 0) return; glow(ctx, x, Y, 52 * pulse, '255,230,180', 0.2 * q); k.dot(x, Y, r, col, q); };
    const txt = (s, x, y, size, col, q) => k.text(s, x, y, { size, font: 'title', color: col, fx: 'fade', p: q, outline: P.ink, outlineWidth: 8, maxWidth: 460 });
    // 1 tỷ năm: biển cạn — Trái Đất (ảnh thật) khô dần
    const p1 = k.at('b', 0.7), x1 = X(1);
    mark(x1, '#4FA3FF', p1);
    txt('+1 TỶ NĂM', x1, Y - 128, 30, P.mute, p1); txt('BIỂN CẠN', x1, Y - 70, 44, '#6FB6FF', p1);
    const dry = k.at(k.cue('b', 0.8), 2.5, 'inOut');
    photoEarth(k, x1, Y + 215, 70, dry, p1);
    // 5 → 7,6 tỷ năm: khổng lồ đỏ — Trái Đất bị kéo vào / đẩy ra
    const p2 = k.at('c', 0.9), xa = X(5), xb = X(7.6), xm = (xa + xb) / 2;
    if (p2 > 0) { ctx.save(); ctx.strokeStyle = P.orange; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.globalAlpha *= 0.9; ctx.beginPath(); ctx.moveTo(xa, Y); ctx.lineTo(lerp(xa, xb, p2), Y); ctx.stroke(); ctx.restore(); }
    txt('+5 → 7,6 TỶ', xm, Y - 128, 30, P.mute, p2); txt('KHỔNG LỒ ĐỎ', xm, Y - 70, 44, P.orange, p2);
    const p2b = k.at(k.cue('c', 0.8), 0.6), ey = Y + 210, w = 12 * Math.sin(k.t * 2.4);
    photoEarth(k, xm, ey, 60, 0, p2b);
    arrow(ctx, xm - 84, ey, xm - 240 + w, ey, P.orange, 10, p2b);
    arrow(ctx, xm + 84, ey, xm + 240 + w, ey, '#6FB6FF', 10, p2b);
    txt('KÉO VÀO', xm - 165, ey + 70, 30, P.orange, p2b);
    txt('ĐẨY RA', xm + 165, ey + 70, 30, '#8EC8FF', p2b);
    // ~7,7 tỷ năm: ? + ảnh Webb (thay chỗ tiêu đề)
    const p3 = k.at('d', 0.7), x3 = X(7.75);
    mark(x3, P.gold, p3);
    txt('~7,7 TỶ', x3, Y - 128, 30, P.mute, p3);
    k.text('?', x3, Y - 76, { size: 76, font: 'title', color: P.gold, fx: 'pop', p: p3, outline: P.ink, outlineWidth: 9 });
    const p4 = k.at(k.cue('d', 0.6), 1.0);
    k.photo('vanh-nhan', x3 - 180, 96, 360, 340, { zoom: [1.1, 1.25], pan: [[0.5, 0.47], [0.5, 0.47]], radius: 16, border: ['rgba(245,241,230,0.55)', 3], alpha: 0.9, p: p4, credit: false });
    chip(k, 'NASA · WEBB', x3 - 180, 68, { ...SRC, p: p4 });
  },
  sfx: [['chime', ['d', 0.6], 0.2]],
};

// ================= s05 (mở chương 1): Mặt Trời hôm nay =================
export const s05 = {
  draw(k) {
    const { ctx } = k;
    sky(k, { n: 120 });
    chapterTag(k, 'Mặt Trời đã sống được bao lâu?');
    const mv = k.at('b', 1.4, 'inOut');
    const x = lerp(960, 660, mv), y = lerp(540, 560, mv), r = lerp(380, 330, mv);
    glow(ctx, x, y, r * 1.7, '0,0,0', 0.85, r * 0.9);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, x, y, r * 1.9, '255,170,60', 0.22, r * 0.95); ctx.restore();
    diskPhoto(k, 'mat-troi', x, y, r, { c: [0.497, 0.492], s: 0.4245, zoom: [1.02, 1.05], clip: 1.1, rot: k.t * 0.004 });
    chip(k, 'NASA · SDO', 56, 112, SRC);
    // đường kính ~1,4 triệu km + 109 Trái Đất xếp ngang
    scaleBar(k, x - r, x + r, y + r + 48, '~1,4 TRIỆU KM', { p: k.at(k.cue('b', 1.2), 1.2), above: -46, size: 40 });
    const pd = k.at(k.cue('b', 3.2), 1.8, 'inOut'), n = Math.round(109 * pd), gap = (2 * r) / 109;
    ctx.save(); ctx.fillStyle = '#3D9BFF'; ctx.strokeStyle = P.ink; ctx.lineWidth = 1;
    for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(x - r + gap * (i + 0.5), y, gap * 0.42, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    label(k, '~109 TRÁI ĐẤT', x, 168, null, { size: 46, color: '#8EC8FF', p: k.at(k.cue('b', 4.2), 0.6) });
    // clip bề mặt + 4,6 tỷ năm
    const pc = k.at('c', 0.8);
    k.clip('mat-troi-phun', 1150, 232, 690, 388, { at: 'c', radius: 18, border: ['rgba(245,241,230,0.55)', 3], p: pc, credit: false });
    chip(k, 'NASA · SDO', 1150, 654, { ...SRC, p: pc });
    bigNum(k, '4,6 TỶ NĂM', 1495, 790, k.cue('c', 0.6), { size: 104, color: P.gold });
  },
  sfx: [['whoosh', 'b', 0.2]],
};

// ================= s06: lõi hợp hạch, nhẹ đi 4 triệu tấn mỗi giây =================
// Mặt cắt Mặt Trời 2D: lõi, vùng bức xạ, vùng đối lưu (ô cuộn chậm).
function sunSection(k, x, y, R) {
  const { ctx } = k, t = k.gt;
  glow(ctx, x, y, R * 1.7, '255,150,50', 0.32, R * 0.9);
  const g = ctx.createRadialGradient(x, y, 0, x, y, R);
  g.addColorStop(0, '#FFFBE6'); g.addColorStop(0.22, '#FFE27A'); g.addColorStop(0.27, '#FFC34A'); g.addColorStop(0.68, '#FF9A2E'); g.addColorStop(0.72, '#F2762A'); g.addColorStop(1, '#C9481A');
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fillStyle = g; ctx.fill(); ctx.clip();
  ctx.strokeStyle = 'rgba(110,30,8,0.28)'; ctx.lineWidth = 4;
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * TAU + t * 0.015, rr = R * (0.84 + 0.05 * Math.sin(i * 1.7));
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * rr, y + Math.sin(a) * rr, R * 0.085 * (0.85 + 0.3 * Math.sin(t * 0.8 + i)), 0, TAU); ctx.stroke();
  }
  ctx.setLineDash([10, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2;
  for (const f of [0.7, 0.25]) { ctx.beginPath(); ctx.arc(x, y, R * f, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
// Hydro (chấm xanh nhạt) trôi vào tâm lõi, thành heli (chấm vàng to hơn).
function fusion(k, x, y, rc) {
  const { ctx } = k, t = k.gt;
  glow(ctx, x, y, rc * (0.7 + 0.08 * Math.sin(t * 4)), '255,255,240', 0.8);
  for (let i = 0; i < 46; i++) {
    const u = (t * 0.28 + k.rand(i + 500)) % 1, a = k.rand(i + 600) * TAU + t * 0.25, r = rc * (1 - u);
    const he = u > 0.78, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
    k.dot(px, py, he ? 6 : 4, he ? P.gold : '#9FE3FF', he ? 0.9 * (1 - (u - 0.78) / 0.22) + 0.1 : 0.9);
  }
}
// Xe tải nhìn ngang, đầu xe bên trái, bánh chạm yb, dài len.
function truck(k, x, yb, len, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, h = len * 0.42, lift = len * 0.08;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.fillStyle = '#C9D6E3'; ctx.beginPath(); ctx.roundRect(x + len * 0.3, yb - lift - h, len * 0.7, h, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = P.orange; ctx.beginPath();
  ctx.moveTo(x + len * 0.29, yb - lift); ctx.lineTo(x + len * 0.29, yb - lift - h * 0.85); ctx.lineTo(x + len * 0.12, yb - lift - h * 0.85);
  ctx.lineTo(x, yb - lift - h * 0.4); ctx.lineTo(x, yb - lift); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(14,26,43,0.75)'; ctx.beginPath();
  ctx.moveTo(x + len * 0.24, yb - lift - h * 0.75); ctx.lineTo(x + len * 0.14, yb - lift - h * 0.75); ctx.lineTo(x + len * 0.05, yb - lift - h * 0.42); ctx.lineTo(x + len * 0.24, yb - lift - h * 0.42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.ink;
  for (const wx of [0.15, 0.62, 0.85]) { ctx.beginPath(); ctx.arc(x + len * wx, yb - len * 0.07, len * 0.075, 0, TAU); ctx.fill(); }
  ctx.restore();
}
export const s06 = {
  draw(k) {
    const { ctx } = k, t = k.gt;
    sky(k, { n: 120 });
    const X = 580, Y = 560, R = 380, PX = 1490;
    // tia sáng toả ra (từ {b})
    const rp = k.at('b', 1.0);
    if (rp > 0) {
      ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 4;
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * TAU + 0.05 * Math.sin(i * 3);
        for (let j = 0; j < 3; j++) {
          const u = (t * 0.6 + j / 3 + k.rand(i + 300)) % 1, d0 = R * 1.03 + u * R * 0.3;
          ctx.strokeStyle = `rgba(255,214,120,${rp * (1 - u) * 0.8})`;
          ctx.beginPath(); ctx.moveTo(X + Math.cos(a) * d0, Y + Math.sin(a) * d0); ctx.lineTo(X + Math.cos(a) * (d0 + R * 0.1), Y + Math.sin(a) * (d0 + R * 0.1)); ctx.stroke();
        }
      }
      ctx.restore();
    }
    sunSection(k, X, Y, R);
    fusion(k, X, Y, R * 0.25);
    label(k, 'LÕI', X, Y - R * 0.25 - 30, null, { size: 32, color: P.ink, outline: 'rgba(255,250,230,0.9)', ow: 6, p: k.at('a', 0.6) });
    chip(k, 'MINH HOẠ', 60, 70, MP);
    // khối 1: 600 triệu tấn hydro → heli mỗi giây
    const dimA = 1 - 0.65 * k.at('c', 0.6);
    bigNum(k, '600 TRIỆU TẤN', PX, 300, null, { size: 80, color: P.gold, p: k.at(k.cue('a', 0.4), 0.5) * dimA, maxWidth: 720 });
    label(k, 'HYDRO → HELI · MỖI GIÂY', PX, 380, null, { size: 38, p: k.at(k.cue('a', 0.8), 0.6) * dimA });
    // khối 2: bộ đếm khối lượng mất đi, nhảy theo giây
    const tb = k.cue('b'), secs = Math.max(1, Math.floor(k.t - tb) + 1);
    const pb = k.at('b', 0.5);
    k.text(`−${fmt(4e6 * secs)} TẤN`, PX, 560, { size: 74, font: 'title', color: P.orange, fx: 'fade', p: pb, outline: P.ink, outlineWidth: 12, maxWidth: 740 });
    label(k, `HOÁ THÀNH ÁNH SÁNG · SAU ${secs} GIÂY`, PX, 632, null, { size: 32, color: P.mute, p: pb });
    // khối 3: ≈ 100.000 xe tải mỗi giây — đoàn xe chạy chậm
    const pc = k.at('c', 0.8);
    if (pc > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(1120, 700, 740, 160); ctx.clip();
      const step = 145, off = (k.t * 32) % step;
      for (let i = -1; i < 6; i++) {
        const x = 1130 + i * step + step - off, edge = Math.min(clamp01((x - 1120) / 80), clamp01((1860 - (x + 120)) / 80));
        truck(k, x, 830, 120, pc * edge * k.at(k.cue('c', 0.15 * (i + 1)), 0.4));
      }
      ctx.restore();
    }
    label(k, '≈ 100.000 XE TẢI / GIÂY', PX, 915, null, { size: 46, color: P.cream, p: k.at(k.cue('c', 1.0), 0.6) });
  },
  sfx: [['whoosh', 'b', 0.2]],
};

// ================= s07: mới 37 tuổi =================
function bar(k, x, y, w, h, f, col, a) {
  if (a <= 0) return;
  const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(245,241,230,0.14)'; ctx.strokeStyle = 'rgba(245,241,230,0.45)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke();
  if (f > 0) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y - h / 2, Math.max(h, w * f), h, h / 2); ctx.fill(); }
  ctx.restore();
}
export const s07 = {
  draw(k) {
    const { ctx } = k;
    sky(k);
    const X0 = 360, X1 = 1560, BW = X1 - X0, Y1 = 360, Y2 = 700, sz = { size: 28, font: 'title', color: P.mute, fx: 'fade' };
    // thanh 1: đời ổn định của Mặt Trời 0 → 10 tỷ năm
    const p1 = k.at(0.1, 0.6), f1 = 0.46 * k.at('a', 2.2, 'inOut'), xm1 = X0 + BW * f1;
    k.text('MẶT TRỜI', X0, 292, { size: 40, font: 'title', color: P.gold, align: 'left', fx: 'fade', p: p1, outline: P.ink, outlineWidth: 7 });
    bar(k, X0, Y1, BW, 34, f1, P.gold, p1);
    k.text('0', X0, Y1 + 48, { ...sz, p: p1 }); k.text('10 TỶ NĂM', X1, Y1 + 48, { ...sz, align: 'right', p: p1 });
    glow(ctx, xm1, Y1, 60 + 6 * Math.sin(k.t * 3), '255,214,120', 0.6 * p1); k.dot(xm1, Y1, 20, '#FFE9A8', p1);
    const pm1 = k.at(k.cue('a', 2.0), 0.6);
    k.text('4,6 TỶ NĂM', X0 + BW * 0.46, 298, { size: 36, font: 'title', color: P.cream, fx: 'fade', p: pm1, outline: P.ink, outlineWidth: 7 });
    k.text('TÂM LÕI ĐÃ ĐỐT ~1/2 HYDRO', X0 + BW * 0.46, Y1 + 56, { size: 30, font: 'title', color: '#9FE3FF', fx: 'fade', p: k.at(k.cue('a', 2.6), 0.6), outline: P.ink, outlineWidth: 6 });
    // thanh 2: đời người 0 → 80 tuổi
    const p2 = k.at('b', 0.6), mv = k.at(k.cue('b', 0.3), 2.6, 'inOut'), f2 = (37 / 80) * mv, xm2 = X0 + BW * f2;
    k.text('ĐỜI NGƯỜI', X0, 632, { size: 40, font: 'title', color: P.cream, align: 'left', fx: 'fade', p: p2, outline: P.ink, outlineWidth: 7 });
    bar(k, X0, Y2, BW, 34, f2, '#8EC8FF', p2);
    k.text('0', X0, Y2 + 48, { ...sz, p: p2 }); k.text('80 TUỔI', X1, Y2 + 48, { ...sz, align: 'right', p: p2 });
    const walking = mv > 0 && mv < 1;
    human(k, xm2, Y2 - 19 - (walking ? Math.abs(Math.sin(k.t * 9)) * 6 : 0), 130, { alpha: p2, color: P.cream });
    // vạch nối hai mốc 46%
    const pl = k.at(k.cue('b', 3.0), 0.8);
    if (pl > 0) { ctx.save(); ctx.globalAlpha *= pl * (0.6 + 0.2 * Math.sin(k.t * 2)); ctx.strokeStyle = P.gold; ctx.lineWidth = 3; ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.moveTo(X0 + BW * 0.46, Y1 + 80); ctx.lineTo(X0 + BW * 0.4625, Y2 - 160); ctx.stroke(); ctx.restore(); }
    bigNum(k, '37 TUỔI', W / 2, 920, 'c', { size: 120, color: P.gold });
  },
  sfx: [['chime', 'c', 0.2]],
};

// ================= s08: Mặt Trời không mờ dần — nó sáng lên =================
function candle(k, x, yb, h, dim, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, t = k.gt, w = h * 0.24, top = yb - h;
  ctx.save(); ctx.globalAlpha *= a;
  glow(ctx, x, top - 40, 260, '255,190,110', 0.35 * (1 - dim));
  ctx.fillStyle = '#EDE3CC'; ctx.strokeStyle = P.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - w / 2, yb); ctx.lineTo(x - w / 2, top + 10); ctx.quadraticCurveTo(x - w * 0.2, top - 4, x, top + 6);
  ctx.quadraticCurveTo(x + w * 0.25, top - 2, x + w / 2, top + 12); ctx.lineTo(x + w / 2, yb); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#DDD0B2'; ctx.beginPath(); ctx.ellipse(x - w * 0.28, top + 40, w * 0.09, 30, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#7A5A3A'; ctx.fillRect(x - 2, top - 22, 4, 26);
  ctx.fillStyle = '#5A4A3A'; ctx.beginPath(); ctx.ellipse(x, yb + 4, w * 1.1, 12, 0, 0, TAU); ctx.fill();
  const fs = (1 - 0.65 * dim) * (1 + 0.08 * Math.sin(t * 13) + 0.05 * Math.sin(t * 7.3)), fh = 70 * fs, fw = 22 * fs;
  const fg = ctx.createLinearGradient(x, top - 22 - fh, x, top - 18);
  fg.addColorStop(0, `rgba(255,236,170,${0.9 - 0.4 * dim})`); fg.addColorStop(0.6, `rgba(255,170,60,${0.95 - 0.4 * dim})`); fg.addColorStop(1, `rgba(255,110,40,${0.8 - 0.4 * dim})`);
  ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(x, top - 22 - fh);
  ctx.quadraticCurveTo(x + fw, top - 30 - fh * 0.3, x, top - 16); ctx.quadraticCurveTo(x - fw, top - 30 - fh * 0.3, x, top - 22 - fh); ctx.fill();
  ctx.restore();
}
function sun2d(k, x, y, r, bright, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, t = k.gt;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'lighter';
  glow(ctx, x, y, r * (1.9 + 1.1 * bright), '255,190,90', 0.28 + 0.32 * bright, r * 0.8);
  ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, r * 0.1, x, y, r);
  g.addColorStop(0, '#FFFBE0'); g.addColorStop(0.6, '#FFD45E'); g.addColorStop(1, '#FF9A2E');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = `rgba(255,220,140,${0.4 + 0.4 * bright})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const an = (i / 16) * TAU + t * 0.05, l = r * (0.18 + 0.12 * bright) * (0.8 + 0.2 * Math.sin(t * 2 + i));
    ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 1.12, y + Math.sin(an) * r * 1.12); ctx.lineTo(x + Math.cos(an) * (r * 1.12 + l), y + Math.sin(an) * (r * 1.12 + l)); ctx.stroke();
  }
  ctx.restore();
}
export const s08 = {
  draw(k) {
    const { ctx } = k;
    sky(k, { warm: 0.3 * k.at('d', 2) });
    const q = k.at('c', 0.9, 'inOut');
    // phần 1: ngọn nến tàn (gạch chéo) vs Mặt Trời sáng lên
    const a1 = 1 - q;
    const dim = k.at(k.cue('b', 0.3), 2.5, 'inOut');
    candle(k, 520, 800, 270, dim, a1 * k.at(0.1, 0.6));
    const px = k.at(k.cue('b', 1.4), 0.5);
    if (px > 0 && a1 > 0) {
      ctx.save(); ctx.globalAlpha *= a1; ctx.strokeStyle = P.red; ctx.lineWidth = 12; ctx.lineCap = 'round';
      const s1 = clamp01(px * 2), s2 = clamp01(px * 2 - 1);
      ctx.beginPath(); ctx.moveTo(400, 440); ctx.lineTo(lerp(400, 640, s1), lerp(440, 860, s1)); ctx.stroke();
      if (s2 > 0) { ctx.beginPath(); ctx.moveTo(640, 440); ctx.lineTo(lerp(640, 400, s2), lerp(440, 860, s2)); ctx.stroke(); }
      ctx.restore();
    }
    const br = k.at(k.cue('b', 2.0), 3, 'inOut');
    sun2d(k, 1360, 560, 175 + 25 * br, br, a1 * k.at(0.1, 0.6));
    label(k, 'KHÔNG MỜ DẦN', 520, 930, null, { size: 40, color: P.mute, p: k.at(k.cue('b', 1.6), 0.6) * a1 });
    label(k, 'MÀ SÁNG LÊN', 1360, 930, null, { size: 44, color: P.gold, p: k.at(k.cue('b', 2.4), 0.6) * a1 });
    // phần 2: đồ thị độ sáng — 70% → 100% (hôm nay) → ~110% (+1 tỷ năm)
    if (q > 0) {
      const GX0 = 260, GX1 = 1700, GY0 = 230, GY1 = 760;
      const X = (age) => GX0 + (age / 6) * (GX1 - GX0), Y = (L) => GY1 - ((L - 60) / 60) * (GY1 - GY0);
      const Lum = (age) => 100 / (1 + 0.4 * (1 - age / 4.6));
      ctx.save(); ctx.globalAlpha *= q;
      ctx.strokeStyle = 'rgba(245,241,230,0.45)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(GX0, GY0 - 20); ctx.lineTo(GX0, GY1); ctx.lineTo(GX1, GY1); ctx.stroke();
      ctx.setLineDash([6, 10]); ctx.strokeStyle = 'rgba(245,241,230,0.2)'; ctx.beginPath(); ctx.moveTo(GX0, Y(100)); ctx.lineTo(GX1, Y(100)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X(4.6), GY1); ctx.lineTo(X(4.6), GY0); ctx.stroke(); ctx.setLineDash([]);
      const pl = k.at(k.cue('c', 0.5), 5.0, 'inOut'), ageNow = 5.6 * pl;
      const seg = (a0, a1x, dash, col) => {
        if (ageNow <= a0) return;
        ctx.setLineDash(dash); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath();
        for (let i = 0; i <= 60; i++) { const ag = lerp(a0, Math.min(a1x, ageNow), i / 60); if (i) ctx.lineTo(X(ag), Y(Lum(ag))); else ctx.moveTo(X(ag), Y(Lum(ag))); }
        ctx.stroke(); ctx.setLineDash([]);
      };
      seg(0, 4.6, [], P.gold); seg(4.6, 5.6, [16, 14], P.orange);
      ctx.restore();
      if (pl > 0) { const L = Lum(ageNow), hx = X(ageNow), hy = Y(L); glow(ctx, hx, hy, 30 + (L - 70) * 1.6, '255,210,110', 0.7 * q); k.dot(hx, hy, 9 + (L - 70) * 0.18, '#FFF1C0', q); }
      const t1 = { font: 'title', fx: 'fade', outline: P.ink, outlineWidth: 7 };
      k.text('ĐỘ SÁNG MẶT TRỜI', GX0, GY0 - 44, { ...t1, size: 30, color: P.mute, align: 'left', p: q });
      k.text('70%', X(0) + 12, Y(Lum(0)) - 46, { ...t1, size: 40, color: P.gold, align: 'left', p: q * clamp01(pl * 8) });
      k.text('100%', X(4.6), Y(100) - 50, { ...t1, size: 40, color: P.cream, p: q * clamp01((ageNow - 4.5) * 5) });
      k.text('~110%', X(5.6), Y(Lum(5.6)) - 50, { ...t1, size: 40, color: P.orange, p: q * clamp01((ageNow - 5.5) * 8) });
      k.text('4,6 TỶ NĂM TRƯỚC', GX0, GY1 + 40, { ...t1, size: 28, color: P.mute, align: 'left', p: q });
      k.text('HÔM NAY', X(4.6), GY1 + 40, { ...t1, size: 28, color: P.cream, p: q });
      k.text('+1 TỶ NĂM', X(5.6), GY1 + 40, { ...t1, size: 28, color: P.orange, p: q * clamp01((ageNow - 4.8) * 3) });
    }
    bigNum(k, 'SÁNG LÊN = BIỂN CẠN', W / 2, 945, 'd', { size: 86, color: P.cream });
  },
  sfx: [['whoosh', 'c', 0.2]],
};

// ================= s09 (mở chương 2): tua nhanh 1 tỷ năm =================
const EARTH1 = earthScene(T);
export const s09 = {
  draw(k) {
    const { ctx } = k;
    fill(k, '#02040A');
    const ta = k.cue('a'), ff = clamp01((k.t - ta) / 2.4);
    const dist = lerp(6.0, 5.4, k.at(0, k.d, 'inOut'));
    const rot = 0.05 * k.t + 8 * sm((k.t - ta) / 2.6);
    const base = earthUpdate({ dist, look: -1.1 });
    const st = three(k, 'earth1', EARTH1, (s, kk) => { base(s, kk); s.earth.rotation.y = -1.9 + rot; }, 0, 0, W, H, { exposure: 1.05 });
    // nắng từ bên trái, sáng hơn ở {b}
    const kb = k.at('b', 2.0, 'inOut');
    ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, -160, 380, 980, '255,214,150', 0.16 + 0.16 * kb); ctx.restore();
    // {c}: Trái Đất ấm lên một chút
    const qc = k.at('c', 2.0, 'inOut');
    if (qc > 0) {
      const [ex, ey] = toScreen(st, st.earth, 0, 0, W, H), er = 540 / (0.268 * dist) * 0.98;
      ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, er, 0, TAU); ctx.clip();
      const g = ctx.createRadialGradient(ex - er * 0.3, ey, er * 0.2, ex, ey, er); g.addColorStop(0, `rgba(255,140,60,${0.05 * qc})`); g.addColorStop(1, `rgba(255,110,40,${0.22 * qc})`);
      ctx.fillStyle = g; ctx.fillRect(ex - er, ey - er, 2 * er, 2 * er); ctx.restore();
    }
    chapterTag(k, 'Vì sao biển cạn trước khi Mặt Trời chết?');
    const n = Math.max(1, Math.ceil(ff * 10));
    stage(k, ff <= 0 ? 'HÔM NAY' : ff < 1 && n < 10 ? `+${n * 100} TRIỆU NĂM` : '+1 TỶ NĂM', { p: k.at(0, 0.4) });
    chip(k, 'MÔ PHỎNG', 60, 1020, MP);
    bigNum(k, 'SÁNG HƠN ~10%', 520, 500, 'b', { size: 100, color: P.gold });
    label(k, 'QUÁ NHIỀU CHO TRÁI ĐẤT', 520, 625, k.cue('c', 1.6), { size: 48, color: P.orange });
  },
  sfx: [['whoosh', 'a', 0.3]],
};

// ================= s10: vòng lặp nhà kính mất kiểm soát =================
function arcArrow(k, cx, cy, R, a0, a1, p, color, lw = 6) {
  if (p <= 0) return;
  const { ctx } = k, ae = a0 + (a1 - a0) * p;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, R, a0, ae); ctx.stroke();
  const hx = cx + Math.cos(ae) * R, hy = cy + Math.sin(ae) * R, tx = -Math.sin(ae), ty = Math.cos(ae), nx = Math.cos(ae), ny = Math.sin(ae), s = lw * 3.2;
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(hx + tx * s, hy + ty * s);
  ctx.lineTo(hx - tx * s * 0.6 + nx * s * 0.8, hy - ty * s * 0.6 + ny * s * 0.8); ctx.lineTo(hx - tx * s * 0.6 - nx * s * 0.8, hy - ty * s * 0.6 - ny * s * 0.8);
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function nodeRing(k, x, y, r, col, p) {
  const { ctx } = k, s = 0.6 + 0.4 * p;
  ctx.save(); ctx.globalAlpha *= p; ctx.fillStyle = 'rgba(6,10,18,0.82)'; ctx.strokeStyle = col; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y, r * s, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
}
export const s10 = {
  draw(k) {
    const { ctx } = k, t = k.gt;
    const tLoop = k.cue('c', 1.4), L = Math.max(0, k.t - tLoop), heat = clamp01(L / 8);
    sky(k, { warm: 0.75 * heat });
    const CX = 960, CY = 500, R = 290, A = [-Math.PI / 2, Math.PI / 6, (Math.PI * 5) / 6];
    const N = A.map((a) => [CX + Math.cos(a) * R, CY + Math.sin(a) * R]), gap = 0.37;
    const n1 = k.at('a', 0.6), n2 = k.at(k.cue('a', 1.6), 0.6), n3 = k.at(k.cue('b', 0.8), 0.6);
    const col = `rgb(${Math.round(lerp(255, 229, heat))},${Math.round(lerp(211, 56, heat))},${Math.round(lerp(78, 59, heat))})`;
    arcArrow(k, CX, CY, R, A[0] + gap, A[1] - gap, k.at(k.cue('a', 0.7), 1.0), 'rgba(245,241,230,0.75)');
    arcArrow(k, CX, CY, R, A[1] + gap, A[2] - gap, k.at('b', 1.0), 'rgba(245,241,230,0.75)');
    arcArrow(k, CX, CY, R, A[2] + gap, A[0] + TAU - gap, k.at('c', 1.4), 'rgba(245,241,230,0.75)');
    // xung chạy vòng, nhanh dần + đỏ dần
    const pl = clamp01(L / 0.6);
    if (pl > 0) {
      const th = -Math.PI / 2 + TAU * (0.22 * L + 0.035 * L * L);
      for (let j = 0; j < 3; j++) { const a = th + (j * TAU) / 3, x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R; glow(ctx, x, y, 46, '255,170,80', 0.7 * pl); k.dot(x, y, 10, col, pl); }
    }
    // Trái Đất ở giữa nóng dần
    earth(k, CX, CY + 5, 74, { spin: 0.04 });
    ctx.save(); ctx.beginPath(); ctx.arc(CX, CY + 5, 74, 0, TAU); ctx.fillStyle = `rgba(229,80,40,${0.5 * heat})`; ctx.fill(); ctx.restore();
    // nút 1: nóng hơn
    nodeRing(k, N[0][0], N[0][1], 88, P.orange, n1);
    if (n1 > 0) { ctx.save(); ctx.globalAlpha *= n1; thermometer(k, N[0][0], N[0][1] + 42, 92, 0.3 + 0.6 * heat + 0.05 * Math.sin(t * 3), { color: P.red }); ctx.restore(); }
    label(k, 'NÓNG HƠN', N[0][0], 86, null, { size: 40, color: P.orange, p: n1 });
    // nút 2: biển bốc hơi
    nodeRing(k, N[1][0], N[1][1], 88, '#5FB0E8', n2);
    if (n2 > 0) {
      const [x, y] = N[1]; ctx.save(); ctx.globalAlpha *= n2; ctx.lineCap = 'round';
      for (let j = 0; j < 3; j++) {
        ctx.strokeStyle = '#5FB0E8'; ctx.lineWidth = 4; ctx.beginPath();
        for (let i = 0; i <= 40; i++) { const u = -1 + i / 20, xx = x + u * 56, yy = y + 22 + j * 16 + Math.sin(u * 7 + t * 2.2 + j) * 5; if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }
        ctx.stroke();
      }
      for (let j = 0; j < 4; j++) {
        const ph = (t * (0.6 + 0.6 * heat) + j / 4) % 1, xx = x - 39 + j * 26, y0 = y + 8 - ph * 62;
        ctx.strokeStyle = `rgba(230,240,255,${Math.sin(ph * Math.PI) * 0.85})`; ctx.lineWidth = 3.5; ctx.beginPath();
        for (let i = 0; i <= 10; i++) { const yy = y0 - i * 2.4, xw = xx + Math.sin(i * 0.9 + t * 4 + j) * 4; if (i) ctx.lineTo(xw, yy); else ctx.moveTo(xw, yy); }
        ctx.stroke();
      }
      ctx.restore();
    }
    label(k, 'BIỂN BỐC HƠI', N[1][0], 775, null, { size: 36, color: '#8EC8FF', p: n2 });
    // nút 3: hơi nước giữ nhiệt
    nodeRing(k, N[2][0], N[2][1], 88, P.cream, n3);
    if (n3 > 0) {
      const [x, y] = N[2]; ctx.save(); ctx.globalAlpha *= n3; ctx.fillStyle = '#C9D6E3';
      for (const [dx, dy, r] of [[-30, -10, 26], [0, -26, 32], [30, -10, 26], [-12, -4, 24], [14, -4, 24]]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, TAU); ctx.fill(); }
      for (let j = 0; j < 3; j++) {
        const ph = (t * (0.8 + 0.8 * heat) + j / 3) % 1, up = ph < 0.5, yy = y + 64 - 50 * (1 - Math.abs(2 * ph - 1)), xx = x - 30 + j * 30;
        arrow(ctx, xx, yy + (up ? 12 : -12), xx, yy + (up ? -12 : 12), P.red, 4, 0.95);
      }
      ctx.restore();
    }
    label(k, 'HƠI NƯỚC GIỮ NHIỆT', N[2][0], 775, null, { size: 36, color: P.cream, p: n3 });
    chip(k, 'MINH HOẠ', 60, 70, MP);
    bigNum(k, 'HIỆU ỨNG NHÀ KÍNH MẤT KIỂM SOÁT', W / 2, 955, 'd', { size: 66, color: P.orange, maxWidth: 1700 });
  },
  sfx: [['whoosh', 'd', 0.2]],
};

// ================= s11: tia cực tím tách nước, hydro thoát ra vũ trụ =================
export const s11 = {
  draw(k) {
    const { ctx } = k, t = k.gt;
    sky(k, { n: 140 });
    const ECX = 960, ECY = 2900, ER = 2200, TOP = ECY - ER;   // mặt biển ở y = 700
    const pd = k.at(k.cue('d', 0.3), Math.max(2, k.d - k.cue('d') - 0.4), 'inOut'), water = 1 - 0.88 * pd;
    // khí quyển
    const ag = ctx.createRadialGradient(ECX, ECY, ER, ECX, ECY, ER + 640);
    ag.addColorStop(0, 'rgba(110,170,255,0.55)'); ag.addColorStop(0.5, 'rgba(90,140,240,0.18)'); ag.addColorStop(1, 'rgba(90,140,240,0)');
    ctx.fillStyle = ag; ctx.fillRect(0, 0, W, H);
    // biển (khô dần ở {d})
    const og = ctx.createLinearGradient(0, TOP, 0, H);
    const c1 = `rgb(${Math.round(lerp(46, 150, pd))},${Math.round(lerp(134, 105, pd))},${Math.round(lerp(222, 70, pd))})`, c2 = `rgb(${Math.round(lerp(11, 90, pd))},${Math.round(lerp(58, 60, pd))},${Math.round(lerp(110, 40, pd))})`;
    og.addColorStop(0, c1); og.addColorStop(1, c2);
    ctx.fillStyle = og; ctx.beginPath(); ctx.arc(ECX, ECY, ER, 0, TAU); ctx.fill();
    // tầng cao
    ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.35)'; ctx.lineWidth = 2; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.arc(ECX, ECY, ER + 420, Math.PI * 1.25, Math.PI * 1.75); ctx.stroke(); ctx.restore();
    k.text('TẦNG CAO KHÍ QUYỂN', 60, 238, { size: 30, font: 'title', color: P.mute, align: 'left', fx: 'fade', p: k.at('a', 0.6), outline: P.ink, outlineWidth: 6 });
    // tia cực tím từ góc trên phải
    const uv = k.at('b', 0.8);
    if (uv > 0) {
      ctx.save(); ctx.strokeStyle = `rgba(183,140,255,${0.85 * uv})`; ctx.lineWidth = 3;
      for (let j = 0; j < 6; j++) {
        const x1 = W + 60, y1 = -60 + j * 50, x2 = 620 + j * 190, y2 = 300, len = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) { const u = i / 80, w = Math.sin(u * len / 22 - t * 14 + j) * 7; const xx = lerp(x1, x2, u) + nx * w, yy = lerp(y1, y2, u) + ny * w; if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }
        ctx.stroke(); glow(ctx, x2, y2, 34, '200,160,255', 0.5 * uv * (0.6 + 0.4 * Math.sin(t * 6 + j)));
      }
      ctx.restore();
    }
    // phân tử nước bay lên; ở tầng cao bị tách (từ {b}); hydro bay vút ra vũ trụ (từ {c})
    const split = k.at('b', 1.0), esc = k.at('c', 1.0), pa = k.at('a', 0.6);
    for (let i = 0; i < 16; i++) {
      const ph = (k.t * 0.085 + k.rand(i + 50)) % 1, x = 150 + (i / 16) * 1640 + k.rand(i + 70) * 60 + Math.sin(t * 1.3 + i) * 18;
      const rise = Math.min(1, ph / 0.62), s = Math.max(0, (ph - 0.62) / 0.38), y = lerp(690, 300, sm(rise)) + s * 20;
      const rot = Math.sin(t * 2 + i) * 0.6, sep = split * s;
      const hs = [-1, 1].map((sg) => { const a = rot + sg * 0.91; return [Math.sin(a) * 24, Math.cos(a) * 24]; });
      const aO = pa * lerp(1 - s, 1 - 0.8 * s, split) * Math.min(1, ph * 12);
      ctx.save(); ctx.globalAlpha *= Math.max(0, aO) * (1 - sep);
      ctx.strokeStyle = 'rgba(245,241,230,0.8)'; ctx.lineWidth = 4;
      for (const [hx, hy] of hs) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + hx, y + hy); ctx.stroke(); }
      ctx.restore();
      k.dot(x, y + s * 26 * split, 13, '#E5583B', Math.max(0, aO));
      for (const [hx, hy] of hs) {
        const L = Math.hypot(hx, hy), ex = x + hx + (hx / L) * sep * 40, ey = y + hy + (hy / L) * sep * 40 - esc * Math.pow(s, 1.5) * 430;
        const aH = pa * Math.min(1, ph * 12) * lerp(1 - s, 1 - sm((s - 0.85) / 0.15), esc * split);
        if (esc > 0 && sep > 0.05) glow(ctx, ex, ey, 18, '200,230,255', 0.5 * Math.max(0, aH) * esc);
        k.dot(ex, ey, 7.5, '#CFE8FF', Math.max(0, aH));
      }
    }
    k.text('HƠI NƯỚC BỐC LÊN', W / 2, 790, { size: 40, font: 'title', color: P.cream, fx: 'fade', p: pa * (1 - 0.6 * k.at('d', 0.6)), outline: P.ink, outlineWidth: 8 });
    label(k, 'TIA CỰC TÍM', 1560, 120, 'b', { size: 40, color: '#C9A8FF' });
    label(k, 'HYDRO THOÁT RA VŨ TRỤ', 800, 112, 'c', { size: 40, color: '#CFE8FF' });
    chip(k, 'MINH HOẠ', 60, 70, MP);
    // lượng nước tụt dần
    const pw = k.at('d', 0.6);
    if (pw > 0) {
      ctx.save(); ctx.globalAlpha *= pw;
      ctx.fillStyle = 'rgba(6,10,18,0.7)'; ctx.beginPath(); ctx.roundRect(560, 920, 860, 80, 16); ctx.fill();
      ctx.fillStyle = 'rgba(245,241,230,0.15)'; ctx.beginPath(); ctx.roundRect(880, 944, 500, 32, 16); ctx.fill();
      ctx.fillStyle = '#5FB0E8'; ctx.beginPath(); ctx.roundRect(880, 944, Math.max(32, 500 * water), 32, 16); ctx.fill();
      ctx.restore();
      k.text('LƯỢNG NƯỚC', 600, 960, { size: 34, font: 'title', color: P.cream, align: 'left', fx: 'fade', p: pw });
    }
  },
  sfx: [['sparkle', 'b', 0.15]],
};

// ================= s12: 0,5 – 1,5 tỷ năm, đại dương biến mất =================
export const s12 = {
  draw(k) {
    const { ctx } = k;
    sky(k, { warm: 0.4 * k.at('b', 4) });
    const pos = 1.5 * k.at('b', 4.0, 'inOut'), dry = sm((pos - 0.35) / 1.05);
    photoEarth(k, 620, 520, 290, dry);
    // thanh thời gian: hôm nay → +2 tỷ năm, vùng 0,5 – 1,5
    const B0 = 1100, B1 = 1800, BY = 520, X = (g) => lerp(B0, B1, g / 2);
    const pa = k.at(0.1, 0.8, 'inOut');
    ctx.save(); ctx.globalAlpha *= pa; ctx.strokeStyle = 'rgba(245,241,230,0.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(B0, BY); ctx.lineTo(lerp(B0, B1, pa), BY); ctx.stroke();
    for (const g of [0, 1, 2]) { ctx.beginPath(); ctx.moveTo(X(g), BY - 14); ctx.lineTo(X(g), BY + 14); ctx.stroke(); }
    ctx.restore();
    const pr = k.at(k.cue('a', 2.0), 3.0, 'inOut');
    if (pr > 0) {
      ctx.save(); ctx.fillStyle = 'rgba(255,122,26,0.4)'; ctx.strokeStyle = P.orange; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(X(0.5), BY - 22, (X(1.5) - X(0.5)) * pr, 44, 10); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    const tl = { font: 'title', fx: 'fade', outline: P.ink, outlineWidth: 7 };
    k.text('0,5 – 1,5 TỶ NĂM', X(1), BY - 76, { ...tl, size: 44, color: P.orange, p: k.at(k.cue('a', 3.0), 0.8) });
    k.text('HÔM NAY', X(0), BY + 62, { ...tl, size: 28, color: P.cream, p: pa });
    k.text('+1 TỶ', X(1), BY + 62, { ...tl, size: 28, color: P.mute, p: pa });
    k.text('+2 TỶ', X(2), BY + 62, { ...tl, size: 28, color: P.mute, p: pa });
    // con trỏ (Trái Đất nhỏ) chạy dọc thanh
    const mx = X(pos), pb = k.at('b', 0.5);
    glow(ctx, mx, BY, 40, '255,230,180', 0.35 * pb);
    k.dot(mx, BY, 16, `rgb(${Math.round(lerp(46, 168, dry))},${Math.round(lerp(134, 112, dry))},${Math.round(lerp(222, 64, dry))})`, pb);
    chip(k, 'MÔ PHỎNG', 60, 70, MP);
    bigNum(k, 'KHÔNG CÒN CHỖ CHO SỰ SỐNG', W / 2, 960, 'c', { size: 64, color: P.cream, maxWidth: 1700 });
  },
  sfx: [['slideDown', 'b', 0.2]],
};

// ================= s13: Sao Kim — tương lai của Trái Đất? =================
export const s13 = {
  draw(k) {
    const { ctx } = k, t = k.gt;
    sky(k, { n: 140 });
    const q = k.at('d', 1.2, 'inOut');
    const vx = lerp(700, 520, q), vy = lerp(540, 520, q), vr = lerp(320, 250, q);
    // Sao Kim + quầng khí quyển dày
    glow(ctx, vx, vy, vr * 1.35, '240,215,160', 0.35, vr * 0.95);
    diskPhoto(k, 'sao-kim', vx, vy, vr, { c: [0.489, 0.49], s: 0.461, zoom: [1.03, 1.06], rot: k.t * 0.003 });
    chip(k, 'NASA · MARINER 10', 60, 70, SRC);
    // {c}: giả thuyết từng có biển — vệt xanh mờ hiện rồi tan
    const gh = k.at('c', 1.2) * (1 - q);
    if (gh > 0) {
      ctx.save(); ctx.beginPath(); ctx.arc(vx, vy, vr, 0, TAU); ctx.clip();
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = `rgba(60,140,220,${0.32 * gh * (0.75 + 0.25 * Math.sin(t * 1.5 + i))})`;
        ctx.beginPath(); ctx.ellipse(vx + (k.rand(i + 77) - 0.6) * vr * 1.2, vy + (k.rand(i + 88) - 0.5) * vr * 1.3, vr * (0.22 + 0.15 * k.rand(i + 99)), vr * (0.12 + 0.1 * k.rand(i + 66)), k.rand(i + 55) * 3, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    chipC(k, 'GIẢ THUYẾT: TỪNG CÓ BIỂN?', vx, 150, { ...MP, size: 26, p: k.at('c', 0.6) * (1 - q) });
    // {b}: ~460°C
    const a1 = 1 - q, lv = lerp(0.15, 0.95, k.at('b', 2.2, 'inOut'));
    if (a1 > 0) { ctx.save(); ctx.globalAlpha *= a1 * k.at('b', 0.5); thermometer(k, 1250, 830, 520, lv + 0.01 * Math.sin(t * 4), { color: P.red }); ctx.restore(); }
    bigNum(k, '~460°C', 1590, 430, null, { size: 120, color: P.orange, p: k.at(k.cue('b', 1.6), 0.5) * a1 });
    const sw = k.at(k.cue('b', 5.0), 0.6);
    label(k, 'ĐỦ LÀM CHẢY CHÌ', 1590, 565, null, { size: 42, p: k.at(k.cue('b', 2.6), 0.6) * (1 - sw) * a1 });
    label(k, 'KHÍ QUYỂN DÀY ĐẶC CO2', 1590, 565, null, { size: 40, p: sw * a1 });
    // {d}: Trái Đất đứng cạnh — tương lai?
    const pe = k.at('d', 0.9);
    glow(ctx, 1400, 520, 250 * 1.25, '120,180,255', 0.3 * pe, 250 * 0.95);
    diskPhoto(k, 'trai-dat-that', 1400, 520, 250, { c: [0.499, 0.501], s: 0.434, zoom: [1.04, 1.07], p: pe, rot: k.t * 0.003 });
    chip(k, 'NASA · APOLLO 17', W - 60, 70, { ...SRC, align: 'right', p: pe });
    arrow(ctx, 1120, 540, 800, 540, P.gold, 6, k.at(k.cue('d', 0.8), 0.6));
    label(k, 'TƯƠNG LAI?', 960, 470, k.cue('d', 1.0), { size: 52, color: P.gold });
    label(k, 'SAO KIM', vx, vy + vr + 56, null, { size: 38, color: P.cream, p: q });
    label(k, 'TRÁI ĐẤT', 1400, 826, null, { size: 38, color: '#8EC8FF', p: pe });
  },
  sfx: [['whoosh', 'd', 0.2]],
};

// ================= s14: cái chết thật — Mặt Trời phình to =================
export const s14 = {
  draw(k) {
    fill(k, '#02040A');
    const tc = k.cue('c');
    const g = k.at(tc, Math.max(3, k.d - tc - 0.3), 'inOut');
    const sunR = lerp(0.08, 0.24, g), hot = 1 - 0.85 * g;
    const d = lerp(4.0, 4.6, k.at(0, Math.max(1, tc), 'inOut')) + 2.0 * g, el = 0.12, az = 0.3 + k.t * 0.03;
    sys3d(k, {
      sunR, hot, orbits: 0, speed: 0, show: { mercury: 0, venus: 0, earth: 0, mars: 0 },
      cam: [Math.sin(az) * d * Math.cos(el), d * Math.sin(el), Math.cos(az) * d * Math.cos(el)],
    });
    chip(k, 'MÔ PHỎNG', 60, 70, MP);
    countdown(k, '~5 TỶ NĂM NỮA', { p: k.at('b', 0.6) });
    bigNum(k, 'NÓ PHÌNH TO RA', W / 2, 930, 'd', { size: 110, color: P.cream });
  },
  sfx: [['boom', 'd', 0.2]],
};
