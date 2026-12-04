// Thumbnail DỌC 1080×1920 cho video dài khung dọc (ảnh bìa video/Reels Facebook, tải tay khi đăng) — từ tập 182 (người dùng 03/12/2026).
// Thumbnail YouTube vẫn 16:9 (thumbs.a/b/c). Trong thumbs.js:
//   export const doc = { a(k) { khung(k, { x: 1500 }, () => canh(k)); tieuDe(k, 'TỪ KHOÁ', 'DÒNG 1', 'DÒNG 2'); }, … }
//   node scripts/thumbs.mjs <slug> → output/<kênh>/<slug>/thumb-doc-a.jpg … + thumbs-doc-preview.jpg
// khung(): vẽ lại cảnh thế giới 1920×1080 của thumbnail ngang, phóng s lần quanh (x, y) cho kín khung dọc (s ≥ 1.78 thì kín chiều cao).
// Vùng an toàn: chữ chính nằm trong y 220–1400; dải dưới ~1450–1920 để trống vì caption + nút Facebook đè lên.
export function khung(k, { x = 960, y = 540, s = 1.85 } = {}, draw) {
  const { ctx } = k, W = k.W, H = k.H;
  const lo = H / 2 / s, yy = Math.max(lo, Math.min(1080 - lo, y)); // không để lộ mép trên/dưới của cảnh
  ctx.fillStyle = '#05060a'; ctx.fillRect(0, 0, W, H);
  k._vband = { x: 0, y: 0, w: W, h: H }; // vignette() tính theo khung thật
  try { k.group({ x: W / 2, y: H / 2, s }, () => k.group({ x: -x, y: -yy }, () => { k.W = 1920; k.H = 1080; draw(); })); }
  finally { k.W = W; k.H = H; k._vband = null; }
}
function fit(k, lines, size, maxW) { const w = Math.max(...lines.map((l) => k.text(l, 0, 0, { size, font: 'title', p: 0 }).w)); return w > maxW ? Math.floor(size * maxW / w) : size; }
// Từ khoá (màu nhấn) ở trên + MỘT câu hỏi 2 dòng ở giữa-dưới, căn giữa, viền đen; dải tối mờ sau chữ.
export function tieuDe(k, kw, l1, l2, o = {}) {
  const { ctx } = k, W = k.W, kwY = o.kwY ?? 300, qY = o.qY ?? 1200, col = o.color ?? '#f2b24a', paper = o.paper ?? '#efe4cc';
  const band = (y0, y1, a) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(6,6,10,0)'); g.addColorStop(0.35, `rgba(6,6,10,${a})`); g.addColorStop(0.65, `rgba(6,6,10,${a})`); g.addColorStop(1, 'rgba(6,6,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); };
  const ks = fit(k, [kw], o.kwSize ?? 124, W - 100), s = fit(k, [l1, l2], o.size ?? 118, W - 90);
  band(kwY - ks * 1.6, kwY + ks * 1.6, 0.8);
  band(qY - s * 1.5, qY + s * 2.7, 0.85);
  k.text(kw, W / 2, kwY, { size: ks, font: 'title', align: 'center', color: col, outline: '#000', outlineWidth: 14 });
  k.text(l1, W / 2, qY, { size: s, font: 'title', align: 'center', color: paper, outline: '#000', outlineWidth: 14 });
  k.text(l2, W / 2, qY + s * 1.2, { size: s, font: 'title', align: 'center', color: paper, outline: '#000', outlineWidth: 14 });
}
