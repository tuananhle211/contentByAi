// Cảnh dựng sẵn dùng cho hinh-1..3 tập 187 (vẽ trong thế giới 1920×1080, gọi bên trong chup()).
import { P, R, T, TAU, LINE, dk, lerp, ch, TOI, BONG, BA, BO, BO_GIA, ME, NHA, CHO, nhaTrong, chong, gheDau, tien500, vangMa } from './chung.js';

// trongNha(k, o): GIAN NHÀ TỐI, cả nhà ngồi ghế đẩu quanh chõng. o.co = { ba, bo, bong, me, toi } (false = vắng; object = ghi đè doll, ví dụ { face: 'fear' })
// · o.bat số bát trên chõng · o.up bát úp ở chỗ trống · o.ghe (ghế đẩu ở chỗ trống) · o.gheDx (ghế xê dịch, px) · o.bo preset bố · o.mua · o.com.
export function trongNha(k, o = {}) {
  nhaTrong(k, { time: 'toi', mua: o.mua });
  const co = o.co ?? {}, F = NHA.floor;
  const ngoi = (key, x, P0, def) => { const v = co[key]; if (v === false) return; gheDau(k, x, F, 0.9); ch(k, x, F, def.h, { ...P0, view: def.view ?? 'front', flip: def.flip, action: 'sit', face: 'calm', arms: 'hold', ...(def.o ?? {}), ...(typeof v === 'object' ? v : {}) }); };
  if (o.ghe) gheDau(k, CHO.trong + (o.gheDx ?? 0), F, 0.9);
  ngoi('ba', CHO.ba, BA, { h: 345 });
  ngoi('bo', CHO.bo, o.bo ?? BO, { h: 375 });
  ngoi('bong', CHO.bong, BONG, { h: 235 });
  ngoi('me', CHO.me, ME, { h: 355 });
  chong(k, { bat: o.bat ?? 5, up: o.up, com: o.com });
  ngoi('toi', CHO.toi, TOI, { h: 285, view: 'side', flip: true });
}
// demBat(k, cx, cy, s, n, p): ĐẾM BÁT trên mâm nhìn từ trên (khớp mamTren): số 1..n hiện lần lượt cạnh từng bát, p 0..1.
export function demBat(k, cx, cy, s, n, p, o = {}) {
  for (let i = 0; i < n; i++) {
    const q = Math.max(0, Math.min(1, p * n - i)); if (q <= 0) continue;
    const a = -Math.PI / 2 - 0.6 + i * TAU / n, x = cx + Math.cos(a) * 300 * s, y = cy + Math.sin(a) * 300 * s * 0.78;
    k.text(String(i + 1), x, y, { size: 64 * s, font: 'title', color: i === n - 1 && o.last ? o.last : '#f2b24a', outline: '#000', outlineWidth: 8, p: q, fx: 'pop' });
  }
}
// xeDap(k, x, y, s, o): XE ĐẠP (x, y = đất dưới giữa), o.meo bánh trước méo + nằm nghiêng dưới mương · o.d.
export function xeDap(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.meo ? -0.35 : 0); ctx.scale(s, s);
  const wheel = (wx, meo) => { ctx.save(); ctx.translate(wx, -60); if (meo) ctx.scale(0.7, 1.05); ctx.strokeStyle = LINE; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 60, 0, TAU); ctx.stroke(); ctx.strokeStyle = dk('#8a8a84', d); ctx.lineWidth = 1.5; for (let i = 0; i < 10; i++) { const a = i * TAU / 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 58, Math.sin(a) * 58); ctx.stroke(); } ctx.restore(); };
  wheel(-110, false); wheel(110, o.meo);
  ctx.strokeStyle = LINE; ctx.lineWidth = 9; ctx.lineCap = 'round';
  const fr = [[-110, -60], [-20, -60], [60, -150], [-60, -150], [-110, -60], [-60, -150], [-20, -60]];
  ctx.beginPath(); fr.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.moveTo(60, -150); ctx.lineTo(110, -60); ctx.stroke();
  ctx.strokeStyle = dk('#3a5a7a', d); ctx.lineWidth = 6; ctx.stroke();
  P(ctx, dk('#2a2a2a', d), 2, () => ctx.rect(-80, -172, 50, 12)); ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(60, -150); ctx.lineTo(70, -190); ctx.lineTo(40, -196); ctx.stroke();
  ctx.restore();
}
// tienBay(k, u, o): TIỀN LẺ + VÀNG MÃ RẢI TRONG KHÔNG KHÍ (đám ma qua ngã ba), u thời gian (giây) · o.x0/x1 vùng · o.d.
export function tienBay(k, t, o = {}) {
  const x0 = o.x0 ?? 600, x1 = o.x1 ?? 1500, d = o.d ?? 0;
  for (let i = 0; i < (o.n ?? 26); i++) {
    const ph = (t * (0.18 + R(k, i + 900) * 0.12) + R(k, i + 901)) % 1, x = x0 + R(k, i + 902) * (x1 - x0) + Math.sin(t * 2 + i) * 40, y = 120 + ph * 760;
    if (i % 2) vangMa(k, x, y, 0.5, { rot: t * 2 + i, d }); else tien500(k, x, y, 0.34, { rot: t * 1.6 + i, d });
  }
}
// lua(k, x, y, s): ĐỐNG LỬA nhỏ đốt vàng mã (x, y = đáy).
export function lua(k, x, y, s = 1) {
  const { ctx } = k, t = T(k);
  for (let i = 0; i < 4; i++) { const f = 1 + 0.15 * Math.sin(t * 9 + i * 2); P(ctx, ['#ff8a2a', '#ffb040', '#ffd870', '#ff6a20'][i], 0, () => { ctx.moveTo(x - (40 - i * 8) * s, y); ctx.quadraticCurveTo(x + (i - 1.5) * 10 * s, y - (120 - i * 20) * s * f, x + (40 - i * 8) * s, y); ctx.closePath(); }); }
  P(ctx, '#2a2420', 2, () => ctx.ellipse(x, y + 4, 56 * s, 12 * s, 0, 0, TAU));
}
// xeKhach(k, x, y, s): XE KHÁCH cũ (x, y = mặt đất giữa xe), dài ~700·s, đầu quay phải.
export function xeKhach(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#d9d3c0', 3, () => ctx.roundRect(-350, -270, 700, 230, 30)); P(ctx, '#5d8aa8', 3, () => ctx.rect(-350, -120, 700, 56));
  for (let i = 0; i < 5; i++) P(ctx, '#2a3a48', 3, () => ctx.rect(-320 + i * 125, -240, 100, 90));
  for (const wx of [-220, 230]) { P(ctx, '#1a1a1a', 3, () => ctx.arc(wx, -36, 46, 0, TAU)); P(ctx, '#777', 3, () => ctx.arc(wx, -36, 16, 0, TAU)); }
  P(ctx, '#fff2c8', 2, () => ctx.arc(338, -86, 14, 0, TAU));
  ctx.restore();
}
// nhatTien(k, p, o): CẬN BÀN TAY TRẺ NHẶT TỜ TIỀN dưới chân cột mốc (vẽ trong dải hình). p 0..1 (0 = tay vươn xuống, 1 = nhặt lên) · o.fold · o.bg(k) nền.
import { tayCan } from './chung.js';
export function nhatTien(k, p, o = {}) {
  const y = lerp(760, 600, Math.max(0, p - 0.4) / 0.6);
  tien500(k, 1000 + (p > 0.4 ? -40 : 0), p > 0.4 ? y + 30 : 790, 1.4, { fold: o.fold ?? 'nho', wet: true, rot: p > 0.4 ? -0.2 : 0.3 });
  tayCan(k, 1520, 120, lerp(1180, 1120, Math.min(1, p * 2)), p > 0.4 ? y - 40 : lerp(560, 740, Math.min(1, p * 2.5)), { w: 48, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.85, pose: 'grip', mirror: true, taper: 1.5 });
}
