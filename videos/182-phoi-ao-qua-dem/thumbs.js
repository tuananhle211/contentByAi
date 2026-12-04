// Thumbnail 16:9 tập 182 — Phơi Áo Qua Đêm. Nền đêm tối, một nguồn sáng (trăng), một điểm nhìn: CÁI ÁO XANH ƯỚT SŨNG trên dây,
// nước nhỏ giọt, túi áo trào cát vàng. Từ khoá AMBER + MỘT câu hỏi 2 dòng chữ PAPER (≤ 9 chữ) bên trái. Vẽ thẳng trên 1920×1080.
import { AMBER, PAPER, shade } from '/channel/nhan-gian.js';
import { san, aoXanh, cat, hoaGao, P, TAU } from './chung.js';

export const style = 'clean';
function panel(k, w = 1050) { const { ctx } = k; const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(6,6,10,0.92)'); g.addColorStop(0.6, 'rgba(6,6,10,0.55)'); g.addColorStop(1, 'rgba(6,6,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, 1080); }
function fit(k, lines, size, maxW) { const w = Math.max(...lines.map((l) => k.text(l, 0, 0, { size, font: 'title', p: 0 }).w)); return w > maxW ? Math.floor(size * maxW / w) : size; }
function title(k, l1, l2) {
  panel(k);
  const KW = 'PHƠI ÁO QUA ĐÊM', ks = fit(k, [KW], 130, 1000);
  k.text(KW, 60, 130, { size: ks, font: 'title', align: 'left', color: AMBER, outline: '#000', outlineWidth: 14 });
  const s = fit(k, [l1, l2], 128, 900);
  k.text(l1, 60, 450, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 14 });
  k.text(l2, 60, 450 + s * 1.2, { size: s, font: 'title', align: 'left', color: PAPER, outline: '#000', outlineWidth: 14 });
}
// Cái áo ướt treo dưới trăng (phóng to, bên phải khung) + vũng nước + nắm cát trào khỏi túi.
function canh(k, o = {}) {
  const { ctx } = k;
  const S = o.s ?? 2.1;
  k.group({ x: 1420, y: 300, s: S }, () => k.group({ x: -1290, y: -556 }, () => { san(k, { time: 'night', vung: 1 }); aoXanh(k, 1290, 552, 1, { wet: 1, cop: true, sway: 0, dripLen: 200 }); }));
  // cát trào khỏi túi
  const px = 1420 + 57 * S, py = 300 + 110 * S;
  ctx.fillStyle = '#c8a050'; for (let i = 0; i < 60; i++) { const u = i / 60; ctx.fillRect(px - 20 + Math.sin(i * 7) * 14 * u, py + u * (o.s ? 840 - py : 330), 4, 4); }
  cat(k, px, 920, 220, { wet: true, h: 80 });
  if (o.hoa) hoaGao(k, px + 40, 880, 1.1, { dap: 0.5, rot: 0.5 });
  shade(k, 0.55, [{ x: 1700, y: 120, r: 900 }, { x: 1500, y: 560, r: 640 }], { vig: 0.5 });
  const g = ctx.createRadialGradient(1760, 110, 10, 1760, 110, 260); g.addColorStop(0, 'rgba(240,232,210,0.9)'); g.addColorStop(0.25, 'rgba(240,232,210,0.35)'); g.addColorStop(1, 'rgba(240,232,210,0)'); ctx.fillStyle = g; ctx.fillRect(1500, -150, 520, 520);
  P(ctx, '#f0e8d2', 0, () => ctx.arc(1760, 110, 62, 0, TAU));
}
export function a(k) { canh(k); title(k, 'ĐÊM KHÔNG MƯA,', 'SAO ÁO ƯỚT SŨNG?'); }
export function b(k) { canh(k, { hoa: true }); title(k, 'AI MẶC CÁI ÁO', 'LỘI QUA SÔNG?'); }
export function c(k) { canh(k); title(k, 'NẮM CÁT TRONG TÚI', 'TỪ ĐÂU RA?'); }

// Thumbnail DỌC 1080×1920 (ảnh bìa Facebook cho video dài khung dọc, channel/thumb-doc.js): cùng cảnh áo ướt dưới trăng, khung đứng quanh cái áo.
import { khung, tieuDe } from '/channel/thumb-doc.js';
const docCanh = (k, o) => khung(k, { x: 1495, y: 540, s: 1.82 }, () => canh(k, { ...o, s: 1.5 }));
export const doc = {
  a(k) { docCanh(k); tieuDe(k, 'PHƠI ÁO QUA ĐÊM', 'ĐÊM KHÔNG MƯA,', 'SAO ÁO ƯỚT SŨNG?'); },
  b(k) { docCanh(k, { hoa: true }); tieuDe(k, 'PHƠI ÁO QUA ĐÊM', 'AI MẶC CÁI ÁO', 'LỘI QUA SÔNG?'); },
  c(k) { docCanh(k); tieuDe(k, 'PHƠI ÁO QUA ĐÊM', 'NẮM CÁT TRONG TÚI', 'TỪ ĐÂU RA?'); },
};
