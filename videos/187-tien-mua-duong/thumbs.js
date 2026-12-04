// Thumbnail 16:9 tập 187 — Tiền Mua Đường. Nền tối, đèn điện vàng trên mâm; điểm nhìn: MÂM CƠM SÁU CÁI BÁT, một cái ÚP SẤP (vòng đỏ),
// tờ năm trăm gấp tam giác cạnh mâm. Từ khoá AMBER + MỘT câu hỏi 2 dòng PAPER bên trái.
import { AMBER, PAPER, shade } from '/channel/nhan-gian.js';
import { mamTren, tien500, P, TAU } from './chung.js';

export const style = 'clean';
function panel(k, w = 1050) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(6,6,10,0.92)'); g.addColorStop(0.6, 'rgba(6,6,10,0.55)'); g.addColorStop(1, 'rgba(6,6,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, 1080); }
function fit(k, lines, size, maxW) { const w = Math.max(...lines.map((l) => k.text(l, 0, 0, { size, font: 'title', p: 0 }).w)); return w > maxW ? Math.floor(size * maxW / w) : size; }
function title(k, l1, l2) {
  panel(k);
  const KW = 'TIỀN MUA ĐƯỜNG', ks = fit(k, [KW], 130, 1000);
  k.text(KW, 60, 130, { size: ks, font: 'title', align: 'left', color: AMBER, outline: '#000', outlineWidth: 14 });
  const s = fit(k, [l1, l2], 128, 900);
  k.text(l1, 60, 450, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 14 });
  k.text(l2, 60, 450 + s * 1.2, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 14 });
}
// o (chỉ bản dọc): mx/my/ms = tâm + cỡ mâm, tx/ty/ts = tờ tiền.
function canh(k, o = {}) {
  const { ctx } = k, mx = o.mx ?? 1400, my = o.my ?? 560, ms = o.ms ?? 1.32;
  ctx.fillStyle = '#4a3826'; ctx.fillRect(0, 0, 1920, 1080); ctx.strokeStyle = '#3a2c1c'; ctx.lineWidth = 6; for (let x = 0; x < 1920; x += 46) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1080); ctx.stroke(); }
  mamTren(k, mx, my, ms, { n: 6, up: 2, com: 1, dua: false });
  const a = -Math.PI / 2 - 0.6 + 2 * TAU / 6, bx = mx + Math.cos(a) * 222 * ms, by = my + Math.sin(a) * 222 * ms * 0.78;
  tien500(k, o.tx ?? 1060, o.ty ?? 930, o.ts ?? 1.3, { fold: 'tamgiac', rot: -0.2 });
  shade(k, 0.5, [{ x: mx, y: my - 140, r: 900, warm: 0.8 }], { vig: 0.5 });
  ctx.strokeStyle = '#d83a2a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(bx, by, 110 * ms / 1.32, 96 * ms / 1.32, 0, 0, TAU); ctx.stroke();
}
export function a(k) { canh(k); title(k, 'NHÀ NĂM NGƯỜI,', 'SAO THỪA MỘT BÁT?'); }
export function b(k) { canh(k); title(k, 'NHẶT TỜ TIỀN NÀY,', 'AI THEO VỀ NHÀ?'); }
export function c(k) { canh(k); title(k, 'AI RẢI TIỀN', 'Ở NGÃ BA MỖI ĐÊM?'); }

// Thumbnail DỌC 1080×1920 (ảnh bìa Facebook cho video dài khung dọc, channel/thumb-doc.js): mâm sáu bát giữa khung, tờ tiền gấp tam giác dưới mâm.
import { khung, tieuDe } from '/channel/thumb-doc.js';
const docCanh = (k) => khung(k, { x: 960, y: 540, s: 1.82 }, () => canh(k, { mx: 960, my: 425, ms: 0.8, tx: 960, ty: 880, ts: 1.25 }));
export const doc = {
  a(k) { docCanh(k); tieuDe(k, 'TIỀN MUA ĐƯỜNG', 'NHÀ NĂM NGƯỜI,', 'SAO THỪA MỘT BÁT?'); },
  b(k) { docCanh(k); tieuDe(k, 'TIỀN MUA ĐƯỜNG', 'NHẶT TỜ TIỀN NÀY,', 'AI THEO VỀ NHÀ?'); },
  c(k) { docCanh(k); tieuDe(k, 'TIỀN MUA ĐƯỜNG', 'AI RẢI TIỀN', 'Ở NGÃ BA MỖI ĐÊM?'); },
};
