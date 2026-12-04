// Khung máy quay cho hinh-N.js tập 182: chup() = soi vào thế giới + shade theo toạ độ thế giới; mat() = cận mặt trên nền nhoè;
// tayNen() = cận tay trên nền nhoè. Mọi cảnh đặt vx: 960.
import { shade, cold } from '/channel/nhan-gian.js';
import { soi, cam, mo, ch, kinh, HX } from './chung.js';

const clampV = (x, y, s) => [Math.max(450 / s, Math.min(1920 - 450 / s, x)), Math.max(540 / s, Math.min(HX - 540 / s, y)), s];
// Đổi điểm thế giới → toạ độ dải hình dưới góc máy v.
export const W2B = (v, x, y) => [960 + (x - v[0]) * v[2], 540 + (y - v[1]) * v[2]];
function shadeV(k, v, sh) {
  const H = k.H; k.H = HX;
  try { shade(k, sh.a, (sh.l ?? []).map((l) => { const [bx, by] = W2B(v, l.x, l.y); return { ...l, x: bx, y: by, r: l.r * v[2] }; }), { vig: sh.vig ?? 0.55 }); } finally { k.H = H; }
  if (sh.cold) cold(k, sh.cold === true ? 0.85 : sh.cold);
}
// chup(k, view, fn, sh): view = [x, y, s] hoặc mốc [[cue, x, y, s], …]; fn vẽ thế giới; sh = { a, l: [{x, y, r, warm, flicker}] (toạ độ thế giới), vig, cold }.
export function chup(k, view, fn, sh) {
  const v = clampV(...(Array.isArray(view[0]) ? cam(k, view) : view));
  soi(k, v[0], v[1], v[2], fn);
  if (sh) shadeV(k, v, sh);
  return v;
}
// nen(k, view, fn, blur): nền nhoè cho cận cảnh (không shade).
export function nen(k, view, fn, blur = 6) { const v = clampV(...view); soi(k, v[0], v[1], v[2], () => mo(k, blur, fn)); return v; }
// mat(k, Pr, o): CẬN MẶT trên nền nhoè. o.bg = [view, fn] · o.x (mặc định 960) · o.h (mặc định 1150) · o.y chân (1335) · o.view 'front'|'side' ·
// o.face/talk/tears/look/flip/arms/tilt · o.kinh (vẽ kính lão) · o.a độ tối · o.l đèn (toạ độ dải hình) · o.fn(info) vẽ thêm trước shade · o.cold.
export function mat(k, Pr, o = {}) {
  if (o.bg) nen(k, o.bg[0], o.bg[1], o.blur ?? 6);
  const info = ch(k, o.x ?? 960, o.y ?? 1335, o.h ?? 1150, { ...Pr, view: o.view ?? 'front', face: o.face ?? 'calm', arms: o.arms ?? 'down', shadow: false, talk: o.talk ?? 0, tears: o.tears ?? 0, look: o.look ?? 0, flip: o.flip, tilt: o.tilt, phase: 0.4 });
  if (o.kinh) kinh(k, info, Pr.kind, { side: o.view === 'side' });
  o.fn?.(info);
  const H = k.H; k.H = HX;
  try { shade(k, o.a ?? 0.45, o.l ?? [{ x: 900, y: 420, r: 760, warm: 0.5 }], { vig: 0.6 }); } finally { k.H = H; }
  if (o.cold) cold(k, o.cold === true ? 0.85 : o.cold);
  return info;
}
// Mờ đen phủ (chuyển cảnh con trong cùng một cảnh): a 0..1.
export function phu(k, a) { if (a <= 0) return; const { ctx } = k; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = '#050608'; ctx.fillRect(-600, -600, k.W + 1200, k.H + 1400); ctx.restore(); }
