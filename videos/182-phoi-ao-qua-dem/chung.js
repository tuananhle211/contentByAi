// Phơi Áo Qua Đêm | Cái Áo Mẹ Tôi Quên Ngoài Dây Phơi — phần dùng chung cho hinh-N.js.
// Khung dọc 1080×1920: cảnh vẽ trên thế giới ngang 1920×1080; doc() chiếu vào khung dọc. Mọi cảnh đặt vx: 960 và tự đặt máy quay
// bằng soi()/quay() (như tập 172/181): điểm (x, y) của thế giới hiện ở giữa dải hình, phóng s → thấy x ± 450/s, y ± 540/s.
// Phụ đề cứng nằm ở y ≈ 975–1035 của dải hình → vật chính luôn ở trên y ≈ 940 của dải hình.
// Làng ven sông Hồng năm 1996 (tháng Giêng Bính Tý). Hồi tưởng: đêm tháng Chạp năm Quý Hợi (1/1984), phủ cold().
import { AMBER, COLD, PAPER, shade } from '/channel/nhan-gian.js';
import { doll } from '/channel/nhan-gian-doll.js';
import { cached } from '/channel/nhan-gian-hd.js';
import { sanNha, SAN, gocDa, DA, gianNha } from '/channel/nhan-gian-babi.js';
import { tayCan } from '/videos/172-tam-guong-dau-giuong/chung.js';
import { benDo, BEN, doNgang, sao, denHK } from '/videos/181-huyt-sao-ban-dem/chung.js';

export { AMBER, COLD, PAPER, tayCan, SAN, DA, BEN, doNgang, sao, denHK };
export const TAU = Math.PI * 2, LINE = '#2c1f17';
export function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
export const R = (k, i) => k.rand(Math.abs(Math.round(i)) + 11);
export const T = (k) => k.gt ?? 0;
const hex = (c) => { if (c.startsWith("rgb")) return c.match(/[\d.]+/g).slice(0, 3).map(Number); const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const dk = (c, d) => (d ? `rgb(${hex(c).map((v) => Math.round(v * (1 - d))).join(',')})` : c);
export const lt = (c, f) => `rgb(${hex(c).map((v) => Math.round(v + (255 - v) * f)).join(',')})`;
export const cl = (v) => Math.max(0, Math.min(1, v));
export const lerp = (a, b, p) => a + (b - a) * p;

// ---------- NHÂN VẬT (búp bê; quần áo thường dân quê Bắc Bộ). Tháng Giêng còn rét: áo dài tay. ----------
export const AO = '#4f7f96';   // màu cái áo sơ mi xanh
export const TOI = { kind: 'kid', skin: '#e2b48c', hair: 'short', hairColor: '#1e1610', top: '#5a6c84', topStyle: 'shirt', pants: '#34343c', shoes: '#6a5644' };           // tôi 11 tuổi
export const ME = { kind: 'woman', skin: '#e0b892', hair: 'bun', hairColor: '#1e1610', top: '#7a5a62', topStyle: 'canh', pants: '#23211f', shoes: '#5a4a3a' };            // mẹ 31
export const ME_19 = { ...ME, top: '#8a6e5a', print: 'flower' };                                                                                                             // mẹ 19 (1984)
export const BO = { kind: 'man', skin: '#c89a70', hair: 'short', hairColor: '#1e1610', top: '#6a6450', topStyle: 'shirt', pants: '#2e2c2a', shoes: '#3a2e24' };             // bố 37, thợ mộc
export const BO_AO = { ...BO, top: AO };                                                                                                                                     // bố mặc áo xanh
export const BO_25 = { ...BO, top: '#5a5444', topStyle: 'baba', roll: true };                                                                                                // bố 1984
export const BA_NOI = { kind: 'old', skin: '#c99c76', hair: 'bun', hairColor: '#d8d2c8', top: '#5e4a3e', topStyle: 'baba', pants: '#1f1c1a', shoes: '#6a5240' };          // bà nội ~68
export const ONG = { kind: 'old', skin: '#c49870', hair: 'short', hairColor: '#dcd8d0', top: '#7c7a5c', topStyle: 'army', pants: '#3a3a30', shoes: '#4a3a2a', hat: 'coi', hatColor: '#6c7048' }; // ông ngoại (ông già ở quán): mũ cối, áo bộ đội bạc
export const ONG_ANH = { ...ONG, hat: undefined, top: '#3e4450', topStyle: 'shirt' };                                                                                       // ông trong ảnh thờ
export const ONG_54 = { kind: 'man', skin: '#c49870', hair: 'short', hairColor: '#6a625a', top: '#5a5048', topStyle: 'baba', pants: '#2a2622', shoes: '#4a3a2a' };        // ông giáo năm 1984
export const BA_NGOAI = { kind: 'old', skin: '#cfa47e', hair: 'bun', hairColor: '#e8e4dc', top: '#4a4250', topStyle: 'baba', pants: '#1e1c1a', shoes: '#4a3a2a', hat: 'khan', hatColor: '#eeeae0' }; // bà ngoại, khăn tang trắng
export const BA_SAU = { kind: 'old', skin: '#c49a74', hair: 'bun', hairColor: '#7a7068', top: '#6a5a48', topStyle: 'baba', pants: '#23211f', shoes: '#5a4a3a' };          // bà Sáu bán nước
export const LAI = { kind: 'man', skin: '#a87a54', hair: 'short', hairColor: '#2a2018', top: '#5a6a62', topStyle: 'baba', pants: '#2a2a2a', roll: true, shoes: '#a87a54', hat: 'non' }; // lái đò

export const ch = (k, x, y, h, o) => doll(k, x, y, h, o);
export const after = (k, c, off = 0) => k.t > k.cue(c, off);
export const black = (k, c = '#07060a') => { k.ctx.fillStyle = c; k.ctx.fillRect(-600, -600, k.W + 1200, k.H + 1400); };

// ---------- MÁY QUAY (chép từ 181) ----------
const cu = (k, c) => (Array.isArray(c) ? k.cue(c[0], c[1]) : typeof c === 'number' ? c : k.cue(c));
export const cuex = cu;
export const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - cu(k, t0)) / Math.max(0.01, dur)));
export const noi = (k, c0, c1, a = 0.55) => (k.t > cu(k, c0) && k.t < cu(k, c1) ? a : 0);
export const mix = (k, c1, c2, f) => cu(k, c1) + (cu(k, c2) - cu(k, c1)) * f;
export const HX = 1700;
export function shade2(k, a, lights, o) { const H = k.H; k.H = HX; try { shade(k, a, lights, o); } finally { k.H = H; } }
export function soi(k, x, y, s, fn) {
  const m = 540 / s, n = 450 / s;
  y = Math.max(m, Math.min(HX - m, y)); x = Math.max(n, Math.min(1920 - n, x));
  k.group({ x: 960, y: 540, s }, () => k.group({ x: -x, y: -y }, fn));
}
export function cam(k, keys) {
  const ts = keys.map((q) => cu(k, q[0]));
  let i = 0; while (i < keys.length - 1 && k.t >= ts[i + 1]) i++;
  const a = keys[i], b = keys[i + 1];
  if (!b || k.t <= ts[i]) return a.slice(1);
  const u = k.ease.inOut(cl((k.t - ts[i]) / (ts[i + 1] - ts[i])));
  return [1, 2, 3].map((j) => lerp(a[j], b[j], u));
}
export const quay = (k, keys, fn) => { const [x, y, s] = cam(k, keys); soi(k, x, y, s, fn); };
export const mo = (k, px, fn) => { const { ctx } = k; ctx.save(); ctx.filter = `blur(${px}px)`; try { fn(); } finally { ctx.restore(); } };
// Ánh trăng lạnh (cho shade) · nền "nước ngoài khung" để soi thấp không lộ mép.
export const TRANG = (x = 1560, y = 150, r = 1500, a = 1) => ({ x, y, r, a });

// kinh(k, info, kind, o): CẶP KÍNH LÃO gọng đen BUỘC SỢI CHUN, đè lên mặt búp bê vừa vẽ (nhìn thẳng). o.side (nhìn nghiêng quay phải).
const KR = { man: 21, woman: 20.5, kid: 22, old: 20 };
export function kinh(k, info, kind = 'old', o = {}) {
  const { ctx } = k, r = KR[kind] * info.s, [hx, hy] = info.head, lw = Math.max(1.2, 0.09 * r);
  const ey = hy + 0.12 * r;
  ctx.save(); ctx.lineCap = 'round';
  if (o.side) {
    const ex = hx + 0.55 * r;
    ctx.strokeStyle = 'rgba(230,226,210,0.8)'; ctx.lineWidth = lw * 0.5; ctx.beginPath(); ctx.moveTo(ex - 0.2 * r, ey); ctx.quadraticCurveTo(hx - 0.2 * r, ey - 0.1 * r, hx - 0.55 * r, ey + 0.15 * r); ctx.stroke(); // sợi chun
    ctx.strokeStyle = '#141010'; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(ex, ey, 0.13 * r, 0.21 * r, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ex - 0.13 * r, ey); ctx.lineTo(hx - 0.2 * r, ey - 0.04 * r); ctx.stroke();
  } else {
    for (const sg of [-1, 1]) {
      P(ctx, 'rgba(220,230,236,0.18)', 0, () => ctx.ellipse(hx + sg * 0.4 * r, ey, 0.27 * r, 0.22 * r, 0, 0, TAU));
      ctx.strokeStyle = '#141010'; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(hx + sg * 0.4 * r, ey, 0.27 * r, 0.22 * r, 0, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(hx + sg * 0.67 * r, ey - 0.04 * r); ctx.lineTo(hx + sg * 0.96 * r, ey - 0.02 * r); ctx.stroke();                 // càng kính
      ctx.strokeStyle = 'rgba(235,230,215,0.85)'; ctx.lineWidth = lw * 0.55;                                                                          // sợi chun buộc càng kính
      ctx.beginPath(); ctx.moveTo(hx + sg * 0.95 * r, ey - 0.02 * r); ctx.quadraticCurveTo(hx + sg * 1.08 * r, ey + 0.1 * r, hx + sg * 1.0 * r, ey + 0.28 * r); ctx.stroke();
      ctx.strokeStyle = '#141010'; ctx.lineWidth = lw;
    }
    ctx.beginPath(); ctx.moveTo(hx - 0.13 * r, ey - 0.03 * r); ctx.quadraticCurveTo(hx, ey - 0.1 * r, hx + 0.13 * r, ey - 0.03 * r); ctx.stroke(); // cầu kính
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = lw * 0.6; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.arc(hx + sg * 0.4 * r - 0.08 * r, ey - 0.06 * r, 0.12 * r, 3.6, 4.4); ctx.stroke(); }
  }
  ctx.restore();
}

// ---------- SÂN NHÀ TÔI + DÂY PHƠI ----------
// Dây phơi căng từ cây cột tre (DAY.x0) cạnh hiên ra cột cổng bên trái (DAY.x1 = SAN.gate − 100 = 1500), sát hàng rào.
// Cổng: hai cột 1500 / 1700, xà ngang trên đỉnh y 462–486 (đầu cột cổng = mép trái xà, x ~1400–1515). Đinh treo bánh chưng: DINH.
export const DAY = { x0: 1060, y0: 500, x1: 1500, y1: 520, sag: 46, ao: 1290 };
export const DINH = { x: 1500, y: 560 };
export const dayY = (x) => { const u = (x - DAY.x0) / (DAY.x1 - DAY.x0); return lerp(DAY.y0, DAY.y1, u) + Math.sin(u * Math.PI) * DAY.sag; };
// san(k, o): o.time 'day'|'dusk'|'night'|'dawn' · o.gateOpen · o.line (mặc định có) · o.nong (nong rơm cạnh dây) · o.vung 0..1 vũng nước dưới dây ·
// o.cay cau (mặc định có). Ban đêm có trăng (o.moon false để tắt).
export function san(k, o = {}) {
  const time = o.time ?? 'day';
  cached(k, `san182|${time}|${!!o.gateOpen}|${o.moon !== false}`, () => {
    sanNha(k, { time, moon: o.moon, line: false, gateOpen: o.gateOpen });
    const { ctx } = k, d = { day: 0, dusk: 0.15, night: 0.5, dawn: 0.25 }[time] ?? 0;
    // cột tre dây phơi
    P(ctx, dk('#9a8a54', d), 3, () => ctx.rect(DAY.x0 - 9, DAY.y0 - 14, 18, 930 - DAY.y0 + 14));
    ctx.strokeStyle = dk('#7a6a3a', d); ctx.lineWidth = 2; for (let y = DAY.y0 + 60; y < 920; y += 110) { ctx.beginPath(); ctx.moveTo(DAY.x0 - 9, y); ctx.lineTo(DAY.x0 + 9, y); ctx.stroke(); }
    // cây cau sau hàng rào
    P(ctx, dk('#8a8068', d), 3, () => { ctx.moveTo(1846, 880); ctx.quadraticCurveTo(1836, 500, 1858, 160); ctx.lineTo(1874, 160); ctx.quadraticCurveTo(1856, 500, 1866, 880); ctx.closePath(); });
    for (let i = 0; i < 7; i++) { const a = -2.9 + i * 0.5; ctx.strokeStyle = dk('#4e6a34', d); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1866, 160); ctx.quadraticCurveTo(1866 + Math.cos(a) * 90, 160 + Math.sin(a) * 40 - 30, 1866 + Math.cos(a) * 170, 160 + Math.sin(a) * 90 + 40); ctx.stroke(); }
    // bụi chuối ở góc sân (mẹ đứng sau bụi chuối nhìn ra ngõ)
    for (let i = 0; i < 5; i++) { const a = -2.4 + i * 0.42; ctx.save(); ctx.translate(1960, 700); ctx.rotate(a); P(ctx, dk(['#5a7a3a', '#4e6e34', '#668444'][i % 3], d), 2.5, () => ctx.ellipse(120, 0, 130, 34, 0, 0, TAU)); ctx.restore(); }
    // đinh trên cột cổng
    P(ctx, dk('#3a3a3a', d), 2, () => ctx.rect(DINH.x - 4, DINH.y - 3, 14, 6));
  });
  const { ctx } = k, d = { day: 0, dusk: 0.15, night: 0.5, dawn: 0.25 }[time] ?? 0;
  if (o.nong) nong(k, 1180, 900, 1, d);
  if (o.vung) { ctx.save(); ctx.globalAlpha = o.vung; P(ctx, 'rgba(40,50,56,0.55)', 0, () => ctx.ellipse(DAY.ao, 912, 120, 22, 0, 0, TAU)); P(ctx, 'rgba(200,210,214,0.25)', 0, () => ctx.ellipse(DAY.ao - 30, 908, 50, 6, 0, 0, TAU)); ctx.restore(); }
  if (o.line !== false) {
    ctx.strokeStyle = dk('#2e241a', d); ctx.lineWidth = 3; ctx.beginPath(); for (let x = DAY.x0; x <= DAY.x1; x += 10) { const y = dayY(x); x === DAY.x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
  }
}
// nong(k, x, y, s, d): NONG RƠM phơi (cái nong tre tròn, rơm vàng khô).
export function nong(k, x, y, s = 1, d = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, dk('#8a6a3a', d), 3, () => ctx.ellipse(0, 0, 150, 34, 0, 0, TAU)); P(ctx, dk('#d8b860', d), 2, () => ctx.ellipse(0, -6, 136, 26, 0, 0, TAU));
  ctx.strokeStyle = dk('#b8963e', d); ctx.lineWidth = 2; for (let i = 0; i < 26; i++) { const a = R(k, i + 500) * TAU, rr = R(k, i + 501) * 110; ctx.beginPath(); ctx.moveTo(Math.cos(a) * rr, -6 + Math.sin(a) * rr * 0.18); ctx.lineTo(Math.cos(a) * rr + 26, -6 + Math.sin(a) * rr * 0.18 - 4); ctx.stroke(); }
  ctx.restore();
}

// ---------- CÁI ÁO SƠ MI XANH ----------
// aoXanh(k, x, y, s, o): ÁO TREO TRÊN DÂY (x, y = giữa cổ áo trên dây), cao ~280·s. Hai cái kẹp gỗ ở vai.
// o.wet 0..1 (sẫm, bóng nước, nhỏ giọt) · o.full 0..1 (căng phồng như có người mặc: vai đầy, ống tay nhấc) · o.sway (lay, mặc định 1) · o.d tối đi.
export function aoXanh(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = T(k), wet = o.wet ?? 0, full = o.full ?? 0, d = o.d ?? 0;
  const col = dk(AO, cl(d + wet * 0.32)), sw = (o.sway ?? 1) * (1 - wet * 0.7) * (1 - full) * Math.sin(t * 1.1) * 0.025;
  ctx.save(); ctx.translate(x, y); ctx.rotate(sw); ctx.scale(s, s);
  const sh = 112 + full * 22, hem = 270 + full * 6, bul = full * 26;
  // ống tay (sau thân): treo rũ → nhấc lên khi căng phồng
  for (const sg of [-1, 1]) {
    ctx.save(); ctx.translate(sg * (sh - 6), 14); ctx.rotate(sg * (-0.18 - full * 0.75));
    const w = 46 + full * 10;
    P(ctx, dk(col, 0.1), 3.2, () => { ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(-w / 2 - 6 * full, 70, -w / 2 + 2, 150); ctx.lineTo(w / 2 - 2, 150); ctx.quadraticCurveTo(w / 2 + 4, 70, w / 2, 0); ctx.closePath(); });
    P(ctx, dk(col, 0.22), 2.2, () => ctx.rect(-w / 2 + 2, 138, w - 4, 16)); // măng sét
    ctx.strokeStyle = 'rgba(10,16,24,0.3)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-6, 30); ctx.quadraticCurveTo(4, 80, -4, 130); ctx.stroke();
    ctx.restore();
  }
  // thân áo
  P(ctx, col, 3.4, () => {
    ctx.moveTo(-34, 0); ctx.lineTo(-sh, 12); ctx.quadraticCurveTo(-sh - 10 - bul, 120, -sh + 6 - bul * 0.4, hem);
    ctx.quadraticCurveTo(0, hem + 14 + bul * 0.4, sh - 6 + bul * 0.4, hem); ctx.quadraticCurveTo(sh + 10 + bul, 120, sh, 12); ctx.lineTo(34, 0);
    ctx.quadraticCurveTo(0, 26, -34, 0); ctx.closePath();
  });
  // nếp áo (rũ) / căng (phồng)
  ctx.strokeStyle = `rgba(10,16,24,${0.28 * (1 - full)})`; ctx.lineWidth = 2.2;
  for (const xx of [-70, -40, 46, 76]) { ctx.beginPath(); ctx.moveTo(xx, 40); ctx.quadraticCurveTo(xx + 8, 150, xx - 4, hem - 10); ctx.stroke(); }
  if (full > 0) { ctx.strokeStyle = `rgba(230,240,250,${0.18 * full})`; ctx.lineWidth = 8; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sg * (sh - 26), 40); ctx.quadraticCurveTo(sg * (sh + bul - 10), 130, sg * (sh - 30), 230); ctx.stroke(); } }
  // nẹp khuy + khuy
  ctx.strokeStyle = 'rgba(10,16,24,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8, 22); ctx.lineTo(-8, hem + 6); ctx.moveTo(8, 22); ctx.lineTo(8, hem + 8); ctx.stroke();
  for (let i = 0; i < 5; i++) P(ctx, dk('#e8e4d8', d + wet * 0.3), 1.4, () => ctx.arc(0, 50 + i * 46, 5, 0, TAU));
  // túi ngực có nắp (ngực trái người mặc = bên phải hình)
  P(ctx, dk(col, 0.06), 2.2, () => ctx.rect(30, 62, 54, 60)); P(ctx, dk(col, 0.14), 2.2, () => { ctx.moveTo(28, 58); ctx.lineTo(86, 58); ctx.lineTo(86, 78); ctx.lineTo(57, 86); ctx.lineTo(28, 78); ctx.closePath(); });
  if (o.cop) { P(ctx, 'rgba(20,24,28,0.3)', 0, () => ctx.ellipse(57, 104, 22, 12, 0, 0, TAU)); } // túi cộm cát
  // cổ áo cứng
  P(ctx, dk(col, 0.08), 3, () => { ctx.moveTo(-36, -2); ctx.lineTo(-6, 30); ctx.lineTo(-2, 4); ctx.closePath(); });
  P(ctx, dk(col, 0.08), 3, () => { ctx.moveTo(36, -2); ctx.lineTo(6, 30); ctx.lineTo(2, 4); ctx.closePath(); });
  // bóng nước
  if (wet > 0) {
    ctx.strokeStyle = `rgba(200,224,236,${0.28 * wet})`; ctx.lineWidth = 5; for (const xx of [-60, 20, 64]) { ctx.beginPath(); ctx.moveTo(xx, 70); ctx.quadraticCurveTo(xx + 10, 140, xx + 2, 210); ctx.stroke(); }
    ctx.fillStyle = `rgba(20,30,38,${0.25 * wet})`; ctx.beginPath(); ctx.moveTo(-sh + 6, hem - 60); ctx.quadraticCurveTo(0, hem - 40, sh - 6, hem - 60); ctx.lineTo(sh - 6, hem); ctx.quadraticCurveTo(0, hem + 14, -sh + 6, hem); ctx.closePath(); ctx.fill();
  }
  // kẹp gỗ
  for (const sg of [-1, 1]) { P(ctx, dk('#b89a62', d), 2.2, () => ctx.roundRect(sg * (sh - 24) - 7, -18, 14, 40, 4)); ctx.strokeStyle = '#6a5a3a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sg * (sh - 24), -14); ctx.lineTo(sg * (sh - 24), 18); ctx.stroke(); }
  ctx.restore();
  // giọt nước rơi từ gấu áo
  if (o.drip ?? wet > 0.5) {
    for (let i = 0; i < 6; i++) {
      const gx = x + (-90 + i * 36 + R(k, i + 700) * 14) * s, ph = (t * (0.9 + R(k, i + 701) * 0.5) + R(k, i + 702)) % 1, gy = y + (282 + ph * (o.dripLen ?? 330)) * s;
      ctx.fillStyle = `rgba(190,214,226,${0.75 * (1 - ph * 0.6) * wet})`; ctx.beginPath(); ctx.ellipse(gx, gy, 3.2 * s, 5.5 * s, 0, 0, TAU); ctx.fill();
    }
  }
}
// aoGap(k, x, y, s, o): ÁO GẤP VUÔNG (x, y = đáy giữa), rộng ~240·s. o.d tối · o.wet · o.khan (gói trong khăn vải nâu, chỉ ló cổ áo).
export function aoGap(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0, col = dk(AO, cl(d + (o.wet ?? 0) * 0.3));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(20,14,10,0.35)', 0, () => ctx.ellipse(0, 2, 136, 14, 0, 0, TAU));
  if (o.khan) { P(ctx, dk('#8a6a4a', d), 3, () => { ctx.moveTo(-140, 0); ctx.lineTo(-130, -86); ctx.quadraticCurveTo(0, -104, 130, -86); ctx.lineTo(140, 0); ctx.closePath(); }); ctx.strokeStyle = dk('#6a4e34', d); ctx.lineWidth = 2; for (const xx of [-90, -30, 40, 100]) { ctx.beginPath(); ctx.moveTo(xx, -90); ctx.lineTo(xx + 8, -4); ctx.stroke(); } }
  P(ctx, dk(col, 0.06), 3, () => ctx.roundRect(-120, o.khan ? -128 : -70, 240, o.khan ? 40 : 70, 8));
  if (!o.khan) {
    P(ctx, col, 3, () => ctx.roundRect(-120, -92, 240, 30, 8));
    ctx.strokeStyle = 'rgba(10,16,24,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8, -64); ctx.lineTo(-8, -2); ctx.moveTo(8, -64); ctx.lineTo(8, -2); ctx.stroke();
    for (let i = 0; i < 2; i++) P(ctx, dk('#e8e4d8', d), 1.4, () => ctx.arc(0, -40 + i * 26, 4.5, 0, TAU));
    P(ctx, dk(col, 0.12), 2, () => ctx.rect(34, -54, 46, 40));
  }
  const cy = o.khan ? -128 : -92;
  P(ctx, dk(col, 0.1), 3, () => { ctx.moveTo(-40, cy); ctx.lineTo(-6, cy + 26); ctx.lineTo(0, cy + 2); ctx.lineTo(6, cy + 26); ctx.lineTo(40, cy); ctx.quadraticCurveTo(0, cy - 12, -40, cy); ctx.closePath(); });
  ctx.restore();
}

// ---------- ĐỒ VẬT NHỎ ----------
// cat(k, x, y, w, o): NHÚM / NẮM CÁT VÀNG (x, y = đáy giữa, rộng w). o.wet sẫm · o.h cao · o.d tối.
export function cat(k, x, y, w = 120, o = {}) {
  const { ctx } = k, h = o.h ?? w * 0.42, d = o.d ?? 0, c = dk(o.wet ? '#b8923e' : '#d8b464', d);
  P(ctx, c, 2.5, () => { ctx.moveTo(x - w / 2, y); ctx.bezierCurveTo(x - w * 0.3, y - h * 1.1, x + w * 0.3, y - h * 1.1, x + w / 2, y); ctx.quadraticCurveTo(x, y + h * 0.12, x - w / 2, y); ctx.closePath(); });
  ctx.fillStyle = dk(o.wet ? '#8a6a2a' : '#a8843a', d); for (let i = 0; i < Math.round(w / 3); i++) { const u = R(k, i + 900) - 0.5, v = R(k, i + 901); const px = x + u * w * 0.9, py = y - v * h * (1 - Math.abs(u) * 1.6); ctx.fillRect(px, py, 2, 2); }
  ctx.fillStyle = 'rgba(255,240,200,0.4)'; for (let i = 0; i < Math.round(w / 8); i++) ctx.fillRect(x + (R(k, i + 950) - 0.5) * w * 0.6, y - R(k, i + 951) * h * 0.8, 2, 2);
}
// hoaGao(k, x, y, s, o): BÔNG HOA GẠO đỏ (5 cánh dày, nhuỵ vàng). o.dap dập nát · o.rot · o.d.
export function hoaGao(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0, dap = o.dap ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s * (1 - dap * 0.35));
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5 + dap * 0.2 * Math.sin(i * 3); ctx.save(); ctx.rotate(a); P(ctx, dk(i % 2 ? '#c8302a' : '#b82a24', d + dap * 0.2), 2.6, () => { ctx.moveTo(0, 0); ctx.bezierCurveTo(14, -10, 46, -14, 58 - dap * 8, 0); ctx.bezierCurveTo(46, 16, 14, 12, 0, 0); }); ctx.strokeStyle = 'rgba(90,10,10,0.4)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(48, 0); ctx.stroke(); ctx.restore(); }
  P(ctx, dk('#6a4a20', d), 2, () => ctx.arc(0, 0, 13, 0, TAU));
  ctx.fillStyle = dk('#f0c040', d); for (let i = 0; i < 14; i++) { const a = i * TAU / 14; ctx.beginPath(); ctx.arc(Math.cos(a) * 16, Math.sin(a) * 16, 2.6, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// keoLac(k, x, y, s, o): THANH KẸO LẠC GÓI GIẤY BÁO (x, y = tâm), dài ~150·s. o.rot · o.d.
export function keoLac(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  for (const sg of [-1, 1]) P(ctx, dk('#d4ccb4', d), 2.2, () => { ctx.moveTo(sg * 56, -14); ctx.lineTo(sg * 80, -22); ctx.lineTo(sg * 74, 0); ctx.lineTo(sg * 80, 22); ctx.lineTo(sg * 56, 14); ctx.closePath(); }); // hai đầu xoắn
  P(ctx, dk('#ddd5bc', d), 2.6, () => ctx.roundRect(-58, -22, 116, 44, 6));
  ctx.fillStyle = dk('#6a665e', d); for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) if (R(k, r * 9 + c + 1000) > 0.25) ctx.fillRect(-50 + c * 11.5, -15 + r * 9, 8 + R(k, r * 9 + c) * 3, 2.2); // chữ báo
  P(ctx, dk('#3a3630', d), 0, () => ctx.rect(-50, -18, 40, 6)); // tít báo
  ctx.strokeStyle = 'rgba(80,60,40,0.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-58, 4); ctx.quadraticCurveTo(0, 10, 58, 2); ctx.stroke();
  ctx.restore();
}
// banhChung(k, x, y, s, o): BÁNH CHƯNG lá dong buộc LẠT ĐỎ (x, y = tâm), cạnh ~110·s.
export function banhChung(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  P(ctx, dk('#4e7a3a', d), 3, () => ctx.roundRect(-55, -55, 110, 110, 8)); P(ctx, dk('#5e8a44', d), 0, () => ctx.roundRect(-46, -46, 92, 92, 6));
  ctx.strokeStyle = 'rgba(30,50,20,0.4)'; ctx.lineWidth = 1.5; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(-50, i * 14); ctx.lineTo(50, i * 14 + 4); ctx.stroke(); }
  ctx.strokeStyle = dk('#c8302a', d); ctx.lineWidth = 5; for (const v of [-22, 22]) { ctx.beginPath(); ctx.moveTo(v, -56); ctx.lineTo(v, 56); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-56, v); ctx.lineTo(56, v); ctx.stroke(); }
  ctx.restore();
}
// vien(k, x, y, s, o): CON VỆN (chó vện, nhìn nghiêng quay phải; o.flip quay trái), x, y = giữa bốn chân trên mặt đất. o.wag 0..1 vẫy đuôi · o.mom dí mõm (cúi đầu).
export function vien(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = T(k), wag = (o.wag ?? 0) * Math.sin(t * 11) * 0.5, c = o.d ? dk('#9a7448', o.d) : '#9a7448', c2 = o.d ? dk('#4a3420', o.d) : '#4a3420';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  P(ctx, 'rgba(20,14,10,0.3)', 0, () => ctx.ellipse(0, 2, 90, 10, 0, 0, TAU));
  ctx.save(); ctx.translate(-78, -96); ctx.rotate(-0.9 + wag); P(ctx, c, 2.6, () => { ctx.moveTo(0, 0); ctx.quadraticCurveTo(-10, -40, 10, -70); ctx.lineTo(18, -66); ctx.quadraticCurveTo(4, -40, 12, 0); ctx.closePath(); }); ctx.restore(); // đuôi
  for (const [lx, ph] of [[-58, 0], [-38, 1], [44, 0.5], [64, 1.5]]) P(ctx, lx < 0 ? dk(c, 0.1) : c, 2.4, () => ctx.roundRect(lx - 9, -60, 18, 60, 7));
  P(ctx, c, 3, () => ctx.ellipse(0, -84, 92, 38, 0, 0, TAU));
  ctx.strokeStyle = c2; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-60 + i * 22, -114); ctx.quadraticCurveTo(-54 + i * 22, -90, -62 + i * 22, -64); ctx.stroke(); } // vằn
  const hy = o.mom ? -70 : -118, hx = o.mom ? 108 : 92;
  P(ctx, c, 3, () => { ctx.moveTo(60, -100); ctx.quadraticCurveTo(80, hy - 10, hx, hy); ctx.lineTo(hx - 10, hy + 40); ctx.quadraticCurveTo(70, -70, 50, -66); ctx.closePath(); }); // cổ
  P(ctx, c, 3, () => ctx.ellipse(hx + 10, hy, 34, 28, o.mom ? 0.5 : 0.15, 0, TAU));
  P(ctx, dk(c, 0.08), 2.6, () => ctx.ellipse(hx + 42, hy + (o.mom ? 18 : 8), 22, 14, o.mom ? 0.5 : 0.15, 0, TAU)); // mõm
  P(ctx, '#1a1410', 0, () => ctx.arc(hx + 60, hy + (o.mom ? 22 : 6), 5, 0, TAU));
  P(ctx, '#1a1410', 0, () => ctx.arc(hx + 18, hy - 8, 3.6, 0, TAU));
  P(ctx, c2, 2.4, () => { ctx.moveTo(hx - 6, hy - 20); ctx.quadraticCurveTo(hx - 24, hy - 4, hx - 12, hy + 18); ctx.quadraticCurveTo(hx, hy - 6, hx - 6, hy - 20); ctx.closePath(); }); // tai cụp
  ctx.restore();
}

// ---------- CỔ ÁO CẬN CẢNH: NHÃN MAY + CHỮ "Khang" ----------
// nhanCo(k, cx, cy, s, o): mặt trong cổ áo lật ra, nhãn vải bạc "HIỆU MAY HỒNG PHÚC / PHỐ HIẾN · 1979", dưới là chữ mực tím "Khang".
// o.p 0..1 chữ "Khang" hiện (mực) · o.d tối.
export function nhanCo(k, cx, cy, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  P(ctx, dk(AO, d + 0.05), 0, () => ctx.rect(-520, -360, 1040, 720));                                     // vải thân áo
  ctx.strokeStyle = `rgba(10,16,24,0.18)`; ctx.lineWidth = 2; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.moveTo(-520, -360 + i * 18); ctx.lineTo(520, -350 + i * 18); ctx.stroke(); } // thớ vải
  P(ctx, dk(AO, d + 0.14), 4, () => { ctx.moveTo(-480, -260); ctx.quadraticCurveTo(0, -330, 480, -260); ctx.lineTo(470, -150); ctx.quadraticCurveTo(0, -210, -470, -150); ctx.closePath(); }); // chân cổ
  ctx.setLineDash([10, 8]); ctx.strokeStyle = 'rgba(230,236,240,0.35)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-460, -170); ctx.quadraticCurveTo(0, -228, 460, -170); ctx.stroke(); ctx.setLineDash([]);
  // nhãn vải
  ctx.save(); ctx.rotate(-0.02);
  P(ctx, dk('#e6dcc0', d), 3, () => ctx.rect(-230, -150, 460, 150));
  ctx.strokeStyle = dk('#a8302a', d); ctx.lineWidth = 3; ctx.strokeRect(-216, -138, 432, 126);
  ctx.fillStyle = dk('#6a2a24', d); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '800 40px "Be Vietnam Pro", sans-serif'; ctx.fillText('HIỆU MAY HỒNG PHÚC', 0, -98);
  ctx.font = '600 32px "Be Vietnam Pro", sans-serif'; ctx.fillText('PHỐ HIẾN · 1979', 0, -50);
  ctx.restore();
  // chữ mực tím
  const p = o.p ?? 1;
  if (p > 0) {
    ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = dk('#5a3a8a', d); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 700 120px "Playfair Display", Georgia, serif'; ctx.translate(10, 110); ctx.rotate(-0.08); ctx.fillText('Khang', 0, 0);
    ctx.globalAlpha = p * 0.25; ctx.fillText('Khang', 2, 2);
    ctx.restore();
  }
  ctx.restore();
}

// ---------- QUÁN NƯỚC BÀ SÁU dưới gốc đa đầu ngõ (gocDa của babi, quán ở DA.quan = 1470; ghế băng y 720) ----------
export function quanNuoc(k, o = {}) { const time = o.time ?? 'day'; cached(k, `quan182|${time}`, () => gocDa(k, { time })); }

// ---------- BUỒNG MẸ (gianNha của babi: rương 200–540 × 590–810, ảnh cưới (470, 300), giường 1320–1880 y 650, bàn đèn 1000–1240 y 680) ----------
export const BUONG = { ruong: { x: 370, y: 590 }, ong: { x: 690, y: 470 }, giuong: { x: 1600, y: 650 }, den: { x: 1120, y: 680 } };
export function buong(k, o = {}) {
  cached(k, `buong182`, () => {
    gianNha(k, { bed: true });
    const { ctx } = k, { x, y } = BUONG.ong;  // ống tre giắt trên vách (giấu chìa khoá)
    ctx.strokeStyle = '#4a3a28'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 90); ctx.lineTo(x, y - 40); ctx.stroke();
    P(ctx, '#a89858', 3, () => ctx.roundRect(x - 18, y - 40, 36, 130, 8)); ctx.strokeStyle = '#7a6a3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 18, y + 20); ctx.lineTo(x + 18, y + 20); ctx.stroke();
  });
  if (o.den !== false) denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: o.den ?? 1 });
}
export const BUONG_DEN = (a = 1) => ({ x: BUONG.den.x, y: BUONG.den.y - 120, r: 640, warm: 1, flicker: 1, a });

// ---------- BẾN CÂY GẠO (bờ bên kia, làng Bãi Gạo) ----------
// benGao(k, o): nước phù sa ở dưới (GAO.nuoc), bãi cát vàng (GAO.cat), cây gạo cổ (GAO.cay) đỏ rực, hoa rơi + trôi trên mặt nước, bậc đất lên làng.
// o.time 'sang'|'sam' · o.roi (hoa đang rơi, mặc định có) · o.cold (hồi tưởng 1984: đêm, không hoa).
export const GAO = { nuoc: 720, cat: 640, cay: { x: 1180, y: 700 } };
export function benGao(k, o = {}) {
  const time = o.time ?? 'sang', d = time === 'sam' ? 0.45 : 0, hoa = !o.cold;
  cached(k, `gao182|${time}|${hoa}`, () => {
    const { ctx, W } = k;
    const g = ctx.createLinearGradient(0, -300, 0, GAO.cat); g.addColorStop(0, time === 'sam' ? '#1a2232' : '#a8b8c0'); g.addColorStop(1, time === 'sam' ? '#3a4050' : '#e8d8b8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, GAO.cat + 320);
    P(ctx, dk('#3e4a34', d + 0.1), 0, () => { ctx.moveTo(-300, 560); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, 520 - Math.abs(Math.sin(x * 0.011)) * 60 - R(k, x + 3) * 14); ctx.lineTo(W + 300, 580); ctx.closePath(); }); // luỹ tre làng
    // bãi cát vàng
    P(ctx, dk('#d8b868', d), 2.5, () => { ctx.moveTo(-300, 600); ctx.quadraticCurveTo(700, 560, W + 300, 610); ctx.lineTo(W + 300, GAO.nuoc + 10); ctx.quadraticCurveTo(900, GAO.nuoc - 20, -300, GAO.nuoc + 10); ctx.closePath(); });
    ctx.fillStyle = dk('#b89848', d); for (let i = 0; i < 140; i++) ctx.fillRect(R(k, i + 1300) * W, 600 + R(k, i + 1301) * 110, 3, 2);
    // cây gạo: thân to, rễ bạnh, cành khẳng khiu
    const { x, y } = GAO.cay, c = dk('#6a5a4a', d + 0.05); ctx.save(); ctx.translate(x, y); ctx.scale(0.78, 0.78); ctx.translate(-x, -y);
    P(ctx, c, 3.5, () => { ctx.moveTo(x - 150, y); ctx.quadraticCurveTo(x - 70, y - 40, x - 60, y - 260); ctx.lineTo(x - 50, y - 560); ctx.lineTo(x + 50, y - 560); ctx.lineTo(x + 60, y - 260); ctx.quadraticCurveTo(x + 70, y - 40, x + 170, y); ctx.closePath(); });
    ctx.strokeStyle = dk('#4e4236', d); ctx.lineWidth = 4; for (const dx of [-30, 10, 36]) { ctx.beginPath(); ctx.moveTo(x + dx, y - 540); ctx.quadraticCurveTo(x + dx * 1.4, y - 300, x + dx * 2.6, y - 4); ctx.stroke(); }
    ctx.lineCap = 'round';
    for (const [ax, ay, bx, by] of [[x, y - 520, x - 420, y - 700], [x, y - 480, x + 440, y - 660], [x, y - 560, x - 160, y - 820], [x, y - 560, x + 200, y - 840], [x - 200, y - 610, x - 520, y - 560], [x + 220, y - 590, x + 560, y - 560]]) {
      ctx.strokeStyle = LINE; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = 14; ctx.stroke();
    }
    if (hoa) for (let i = 0; i < 90; i++) { const a = R(k, i + 1400) * TAU, rr = Math.sqrt(R(k, i + 1401)); const hx = x + Math.cos(a) * 560 * rr, hy = y - 690 + Math.sin(a) * 170 * rr; P(ctx, dk(i % 3 ? '#c8342c' : '#e0503a', d), 1.6, () => ctx.ellipse(hx, hy, 13, 10, a, 0, TAU)); } ctx.restore();
    // nước phù sa
    const gw = ctx.createLinearGradient(0, GAO.nuoc, 0, 1300); gw.addColorStop(0, dk('#8a7a5a', d)); gw.addColorStop(1, dk('#5a4a34', d)); ctx.fillStyle = gw;
    ctx.beginPath(); ctx.moveTo(-300, GAO.nuoc + 10); ctx.quadraticCurveTo(900, GAO.nuoc - 20, W + 300, GAO.nuoc + 10); ctx.lineTo(W + 300, 1800); ctx.lineTo(-300, 1800); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 4; i++) P(ctx, dk('#8a7044', d), 2, () => ctx.rect(560 + i * 70, 600 + i * 30, 90, 14)); // bậc đất lên làng
  });
  const { ctx } = k, t = T(k);
  ctx.strokeStyle = 'rgba(220,206,170,0.18)'; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) { const yy = GAO.nuoc + 40 + i * 60; ctx.beginPath(); for (let x = -200; x < k.W + 200; x += 40) { const y = yy + Math.sin(x * 0.012 + t * 0.9 + i) * 3; x === -200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  if (hoa) {
    for (let i = 0; i < 14; i++) { const fx = (R(k, i + 1500) * 1600 + 200 + t * 18 * (0.6 + R(k, i + 1501))) % 2000 - 40, fy = GAO.nuoc + 30 + R(k, i + 1502) * 360; hoaGao(k, fx, fy + Math.sin(t + i) * 3, 0.32, { rot: i, d }); } // hoa trôi
    if (o.roi !== false) for (let i = 0; i < 6; i++) { const ph = (t * 0.12 + R(k, i + 1600)) % 1, fx = GAO.cay.x - 420 + R(k, i + 1601) * 840 + Math.sin(t * 1.4 + i) * 30, fy = GAO.cay.y - 640 + ph * 760; hoaGao(k, fx, fy, 0.34, { rot: t * 2 + i, d }); }
  }
}

// ---------- BỜ SÔNG BÊN NÀY (bùn phù sa đen) — vẽ phụ cho cảnh nắm cát ----------
// benDo của 181 (bờ đất nâu bên này + bờ kia tre) dùng lại cho đò ngang giữa sông / hồi tưởng 1984.
export { benDo };

// ---------- NHÀ ÔNG NGOẠI ----------
// congNgoai(k, o): NGÕ + CỔNG NHÀ ÔNG NGOẠI (làng Bãi Gạo), nhìn từ ngõ vào: hàng dâm bụt hai bên, cổng gạch có mái, cánh cổng mở,
// sân + nhà ngói phía sau, cây cau. NGOAI.cong = tâm cổng, NGOAI.dat = mặt ngõ.
export const NGOAI = { cong: 980, dat: 900 };
export function congNgoai(k, o = {}) {
  cached(k, `cong182`, () => {
    const { ctx, W } = k, c = NGOAI.cong;
    const g = ctx.createLinearGradient(0, -300, 0, 640); g.addColorStop(0, '#a8b8c0'); g.addColorStop(1, '#e8dcc0'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1000);
    P(ctx, '#3e4a34', 0, () => { ctx.moveTo(-300, 520); for (let x = -300; x <= W + 300; x += 50) ctx.lineTo(x, 430 - Math.abs(Math.sin(x * 0.009)) * 70); ctx.lineTo(W + 300, 560); ctx.closePath(); });
    // nhà ngói phía sau
    P(ctx, '#cdbb94', 3, () => ctx.rect(c - 380, 380, 760, 260)); P(ctx, '#7c4c3a', 3, () => { ctx.moveTo(c - 460, 392); ctx.lineTo(c - 320, 270); ctx.lineTo(c + 320, 270); ctx.lineTo(c + 460, 392); ctx.closePath(); });
    for (const dx of [-220, 0, 220]) P(ctx, '#3f2c1e', 3, () => ctx.rect(c + dx - 60, 470, 120, 170));
    P(ctx, '#a97e60', 2, () => ctx.rect(-300, 640, W + 600, 120)); // sân
    // hàng dâm bụt hai bên
    for (const [x0, x1] of [[-300, c - 190], [c + 190, W + 300]]) { P(ctx, '#3e5a2e', 3, () => ctx.roundRect(x0, 600, x1 - x0, 300, 40)); for (let i = 0; i < 18; i++) { const hx = x0 + 30 + R(k, i + x0) * (x1 - x0 - 60), hy = 630 + R(k, i + x0 + 1) * 220; P(ctx, '#c83a2e', 1.5, () => ctx.ellipse(hx, hy, 11, 8, 0, 0, TAU)); } }
    // trụ cổng gạch + mái
    for (const sg of [-1, 1]) { P(ctx, '#b8a48a', 3, () => ctx.rect(c + sg * 170 - 30, 470, 60, 430)); P(ctx, '#8a7a64', 3, () => ctx.rect(c + sg * 170 - 38, 450, 76, 26)); }
    P(ctx, '#7c4c3a', 3, () => { ctx.moveTo(c - 230, 470); ctx.lineTo(c - 170, 410); ctx.lineTo(c + 170, 410); ctx.lineTo(c + 230, 470); ctx.closePath(); });
    // cánh cổng mở (hai cánh gỗ áp vào trụ)
    for (const sg of [-1, 1]) P(ctx, '#6a4a30', 3, () => { ctx.moveTo(c + sg * 140, 560); ctx.lineTo(c + sg * 92, 590); ctx.lineTo(c + sg * 92, 880); ctx.lineTo(c + sg * 140, 900); ctx.closePath(); });
    // ngõ đất
    P(ctx, '#a8926e', 3, () => { ctx.moveTo(-300, 900); ctx.lineTo(W + 300, 900); ctx.lineTo(W + 300, 1800); ctx.lineTo(-300, 1800); ctx.closePath(); });
    ctx.strokeStyle = '#8a7656'; ctx.lineWidth = 3; for (let i = 0; i < 20; i++) { const x = R(k, i + 1700) * W, y = 930 + R(k, i + 1701) * 140; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 50, y); ctx.stroke(); }
  });
}
// thoNgoai(k, o): GIAN THỜ NHÀ ÔNG NGOẠI: tường vôi vàng, bàn thờ gỗ, ẢNH THỜ ông (THO.anh) có dải băng đen, bát hương + khói, đôi đèn, mâm quả, hai câu đối.
// o.huong (khói hương) · o.anh false (không vẽ ảnh, để cảnh cận tự vẽ).
export const THO = { x: 960, floor: 900, anh: { x: 960, y: 360 }, bat: { x: 960, y: 610 } };
export function thoNgoai(k, o = {}) {
  cached(k, `tho182`, () => {
    const { ctx, W } = k, x = THO.x;
    P(ctx, '#cbb88e', 0, () => ctx.rect(-300, -300, W + 600, THO.floor + 300));
    ctx.fillStyle = 'rgba(90,70,40,0.1)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 1800) * W, 80 + R(k, i + 1801) * 700, 90, 40, 0, 0, TAU); ctx.fill(); }
    for (const xx of [520, 1400]) P(ctx, '#5a4030', 3, () => ctx.rect(xx - 24, -300, 48, THO.floor + 300));
    for (const sg of [-1, 1]) { P(ctx, '#8a2a20', 3, () => ctx.rect(x + sg * 330 - 34, 120, 68, 520)); ctx.fillStyle = '#e0b040'; for (let i = 0; i < 6; i++) ctx.fillRect(x + sg * 330 - 14, 160 + i * 78, 28, 40); } // câu đối
    P(ctx, '#5a2e1e', 3, () => ctx.rect(x - 250, 620, 500, THO.floor - 620)); P(ctx, '#6a3a24', 3, () => ctx.rect(x - 270, 600, 540, 28));
    ctx.strokeStyle = '#c8a050'; ctx.lineWidth = 2; ctx.strokeRect(x - 220, 660, 440, 200);
    P(ctx, '#8a4a34', 0, () => ctx.rect(-300, THO.floor, W + 600, 900));
  });
  const { ctx } = k, x = THO.x, t = T(k);
  if (o.anh !== false) anhNgoai(k, THO.anh.x, THO.anh.y, 1);
  P(ctx, '#c8a060', 2.5, () => { ctx.moveTo(x - 54, 600); ctx.lineTo(x + 54, 600); ctx.lineTo(x + 44, 546); ctx.lineTo(x - 44, 546); ctx.closePath(); }); // bát hương
  P(ctx, '#d8c08a', 2, () => ctx.ellipse(x, 546, 44, 9, 0, 0, TAU));
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 10 + i * 10, 546); ctx.lineTo(x - 14 + i * 14, 470); ctx.stroke(); P(ctx, '#ff7a3a', 0, () => ctx.arc(x - 14 + i * 14, 470, 3, 0, TAU)); }
  for (const sg of [-1, 1]) { P(ctx, '#b08a3a', 2.5, () => ctx.rect(x + sg * 170 - 8, 500, 16, 100)); P(ctx, '#c8a050', 2.5, () => ctx.ellipse(x + sg * 170, 500, 22, 7, 0, 0, TAU)); }
  P(ctx, '#c8a060', 2.5, () => ctx.ellipse(x + 250, 596, 60, 10, 0, 0, TAU)); for (const [dx, dy, c] of [[-24, -14, '#e0a030'], [10, -18, '#7a9a3a'], [34, -10, '#d8602a'], [0, -36, '#e8c050']]) P(ctx, c, 2, () => ctx.arc(x + 250 + dx, 590 + dy, 18, 0, TAU)); // mâm quả
  if (o.huong !== false) { ctx.strokeStyle = 'rgba(230,226,220,0.32)'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j <= 14; j++) { const y = 470 - j * 22, xx = x - 14 + i * 14 + Math.sin(t * 1.3 + j * 0.5 + i) * (4 + j * 1.6); j ? ctx.lineTo(xx, y) : ctx.moveTo(xx, y); } ctx.stroke(); } }
}
// anhNgoai(k, x, y, s): ẢNH THỜ ÔNG NGOẠI (tâm x, y), khung gỗ ~260×330·s, ông nhìn thẳng, đeo kính lão buộc sợi chun, áo sơ mi, dải băng đen ở hai góc trên.
export function anhNgoai(k, x, y, s = 1) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#3a2418', 4, () => ctx.rect(-130, -165, 260, 330)); P(ctx, '#c8a050', 2, () => ctx.rect(-118, -153, 236, 306));
  const g = ctx.createLinearGradient(0, -150, 0, 150); g.addColorStop(0, '#9aa0a0'); g.addColorStop(1, '#5a6062'); ctx.fillStyle = g; ctx.fillRect(-112, -147, 224, 294);
  ctx.save(); ctx.beginPath(); ctx.rect(-112, -147, 224, 294); ctx.clip();
  const info = doll(k, 0, 270, 420, { ...ONG_ANH, view: 'front', face: 'calm', arms: 'down', shadow: false, vw: 0 });
  kinh(k, info, 'old');
  ctx.restore();
  ctx.fillStyle = 'rgba(255,250,230,0.06)'; ctx.fillRect(-112, -147, 224, 294);
  for (const sg of [-1, 1]) P(ctx, '#141210', 1.5, () => { ctx.moveTo(sg * 130, -165); ctx.lineTo(sg * 130, -105); ctx.lineTo(sg * 70, -165); ctx.closePath(); }); // dải băng đen
  ctx.restore();
}
