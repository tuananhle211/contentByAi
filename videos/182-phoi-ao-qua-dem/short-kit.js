// Bộ dựng Short (khung dọc vframe) cho các Short cắt từ tập 182 và 181. Cảnh vẽ trên thế giới ngang 1920×1080,
// vframe cắt dải rộng ~940px quanh cx (cỡ 1.15, y0 150 → hình y 150–1392, phụ đề ở y ≈ 1420). Chữ lớn bằng vl() ở y 230 / 360.
import { PAPER, shade, vframe, vline } from '/channel/nhan-gian.js';

export const L1 = 230, L2 = 360;
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (u) => u * u * (3 - 2 * u);
export const lerp = (a, b, t) => a + (b - a) * t;
// Chữ lớn tự co cho vừa một hàng ≤ 950px.
export const vl = (k, text, y, cue, color = PAPER, max = 110) => vline(k, text, y, cue, { size: Math.min(max, Math.floor(950 / (0.67 * [...text].length))), color });
// cam(k, cx, cy, fn, o): cắt cảnh vào khung dọc + đẩy máy quay chậm trong [t0, t1] (chống đứng hình). o.z phóng · o.amt mức đẩy · o.x1/o.y1 lia tới.
// o.sh = [a, lights] → shade trong thế giới (vig 0).
export function cam(k, cx, cy, fn, o = {}) {
  const t0 = o.t0 ?? 0, t1 = o.t1 ?? k.d, u = clamp((k.t - t0) / Math.max(0.8, t1 - t0));
  const x = o.x1 == null ? cx : lerp(cx, o.x1, ease(u)), y = o.y1 == null ? cy : lerp(cy, o.y1, ease(u)), z = (o.z ?? 1) * (1 + (o.amt ?? 0.07) * u);
  vframe(k, x, () => {
    k.group({ x, y, s: z }, () => k.group({ x: -x, y: -y }, fn));
    if (o.sh) shade(k, o.sh[0], o.sh[1] ?? [], { vig: 0 });
  }, { s: 1.15, y0: 150 });
}
// Mốc chia cảnh con theo cue.
export const after = (k, c, off = 0) => k.t > k.cue(c, off);
