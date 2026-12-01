// Cúng Cô Hồn | Năm Nào Bà Tôi Cũng Nấu Dư Một Bát Cháo — phần dùng chung cho hinh-N.js (agent vẽ chỉ dùng, không sửa).
// Khung dọc 1080×1920: cảnh vẽ trên thế giới ngang 1920×1080; doc() chiếu vào khung dọc (phóng 1,2 → thấy ~900px bề ngang),
// tự lấp kín 9:16 (fillBars). Phụ đề cứng ở y thế giới ~975–1035: vật chính đặt cao hơn (y ≤ 940) hoặc soi máy quay lên.
// Xem channel/neu-ban-la-so-tay-ve.md. Nhà người Bắc (Thái Bình) ở hẻm ven kênh Quận 8, Sài Gòn — gọi là "ngõ".
// Năm 1995 / 1997 / 1999 / 2003 / 2005 / 2006 / 2026; hồi tưởng 1945 (nạn đói Ất Dậu, Thái Bình).
import { AMBER, COLD, PAPER, oil } from '/channel/nhan-gian.js';
import { doll } from '/channel/nhan-gian-doll.js';
import { cached } from '/channel/nhan-gian-hd.js';
import { namQuay, tayCan } from '/videos/172-tam-guong-dau-giuong/chung.js';

export { AMBER, COLD, PAPER, oil, namQuay, tayCan };
const TAU = Math.PI * 2, LINE = '#2c1f17';
export function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const R = (k, i) => k.rand(i);
const hex = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const dk = (c, d) => (d ? `rgb(${hex(c).map((v) => Math.round(v * (1 - d))).join(',')})` : c);   // tối đi d (0..1)
export const lt = (c, f) => `rgb(${hex(c).map((v) => Math.round(v + (255 - v) * f)).join(',')})`;        // sáng lên f

// ---------- nhân vật (búp bê; quần áo thường người Việt, KHÔNG trang phục dân tộc) ----------
export const BA = { kind: 'old', skin: '#c99c76', hair: 'bun', hairColor: '#c4beb4', top: '#5e4c3e', topStyle: 'baba', pants: '#1f1c1a', shoes: '#6a5240' }; // bà Nhài 60 tuổi (1995)
export const BA_70 = { ...BA, skin: '#c69a78', hairColor: '#e4e0d8', top: '#6a6058' };                                                       // bà 70 tuổi (2005), gầy yếu
export const NHAI_45 = { kind: 'kid', skin: '#b88a62', hair: 'bob', hairColor: '#1e1610', top: '#5a4632', topStyle: 'baba', pants: '#3a2e24', shoes: '#b88a62' }; // bà lúc 10 tuổi (1945), chân đất
export const TI = { kind: 'kid', skin: '#a87a54', hair: 'buzz', hairColor: '#1e1610', top: '#6a4e34', topStyle: 'baba', pants: '#3a2e24', roll: true, shoes: '#a87a54' }; // thằng bé áo nâu (1945 / 1995 / 2005), chân đất
export const TOI_8 = { kind: 'kid', skin: '#e0b48c', hair: 'short', hairColor: '#1e1610', top: '#d8d0c0', topStyle: 'tee', sleeve: 'short', pants: '#3a4a5a', shoes: '#5a6a7a' }; // tôi 8 tuổi (1995)
export const TOI_12 = { ...TOI_8, top: '#5a7a9a' };                                                                                                    // tôi 12 tuổi (1999)
export const TOI_16 = { kind: 'man', skin: '#e0b48c', hair: 'short', hairColor: '#1e1610', top: '#e8e4d8', topStyle: 'shirt', sleeve: 'short', pants: '#2a3a5a', shoes: '#4a4a4a' }; // tôi 16 (2003)
export const TOI_18 = { ...TOI_16, top: '#7a8a9a', topStyle: 'tee' };                                                                                  // tôi 18 (2005)
export const TOI_39 = { kind: 'man', skin: '#d8ac84', hair: 'short', hairColor: '#1e1610', top: '#3e4a5a', topStyle: 'shirt', pants: '#2a2a30', shoes: '#2a2420' }; // tôi 39 (2026)
export const ME = { kind: 'woman', skin: '#e0b892', hair: 'bun', hairColor: '#1e1610', top: '#8a6a72', topStyle: 'canh', print: 'flower', pants: '#23211f', shoes: '#5a4a3a' };
export const BO = { kind: 'man', skin: '#c89a70', hair: 'short', hairColor: '#1e1610', top: '#4e6a5a', topStyle: 'shirt', sleeve: 'short', pants: '#2a2a2a', shoes: '#3a2e24' };
export const ONG_TU = { kind: 'old', skin: '#b08060', hair: 'short', hairColor: '#c8c2b8', top: '#6a7068', topStyle: 'army', pants: '#3a3a34', shoes: '#2a2420', hat: 'coi', hatColor: '#7a7a5a' }; // ông Tư xe ôm, Nam Định
export const KID_A = { kind: 'kid', skin: '#d0a07a', hair: 'spiky', hairColor: '#1e1610', top: '#c84a3a', topStyle: 'tee', sleeve: 'short', pants: '#2a3a6a', shoes: '#3a3a3a' };
export const KID_B = { kind: 'kid', skin: '#e2b896', hair: 'bob', hairColor: '#2a1e16', top: '#e0be4a', topStyle: 'tee', sleeve: 'short', pants: '#6a3a5a', shoes: '#c8506a' };
export const KID_C = { kind: 'kid', skin: '#c08e66', hair: 'buzz', hairColor: '#1e1610', top: '#4a8a6a', topStyle: 'tee', sleeve: 'short', pants: '#3a3a3a', shoes: '#3a3a3a' };
export const HANG_XOM = { kind: 'woman', skin: '#d8ae8a', hair: 'bun', hairColor: '#2a1e16', top: '#7a5a8a', topStyle: 'baba', pants: '#2a2a2a', shoes: '#5a4a3a' };

export const ch = (k, x, y, h, o) => doll(k, x, y, h, o);
export const lie = (k, x, y, h, o) => k.group({ x, y, r: -Math.PI / 2 }, () => doll(k, 0, 0, h, { ...o, shadow: false, arms: o.arms ?? 'down' }));
export const after = (k, c, off = 0) => k.t > k.cue(c, off);
export const black = (k, c = '#07060a') => { k.ctx.fillStyle = c; k.ctx.fillRect(-300, -300, k.W + 600, k.H + 600); };
export const zoom = (k, cx, cy, s, fn) => k.group({ x: cx, y: cy, s }, () => k.group({ x: -cx, y: -cy }, fn));
export const aim = (k, x, w = 1) => { if (k._vprobe) { const m = k.ctx.getTransform(); k._vprobe.push({ x: m.a * x + m.e, w }); } };

// ---------- THẰNG BÉ ÁO NÂU (vai phải vá miếng vải kẻ ô xanh) ----------
// beAoNau(k, x, yChân, cao, o): doll(TI) rồi vẽ đè miếng vá lên vai (front/side, đứng/ngồi xổm 'sit'/'kneel').
// o như doll (view, action, arms, face, look, flip, alpha, vw…). Trả info của doll (info.hand = tay phải → đặt bát).
// Dùng cả cho thằng Tí năm 1945. Là một đứa trẻ bình thường — KHÔNG trong suốt, không hiệu ứng ma.
const KIDK = { R: 22, body: 40, w: 13 };
export function vaKeO(ctx, x, y, w, h, lw = 1) { // miếng vải kẻ ô xanh (toạ độ cục bộ)
  P(ctx, '#9cbcd8', lw, () => ctx.roundRect(x - w / 2, y - h / 2, w, h, Math.min(w, h) * 0.18));
  ctx.save(); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, Math.min(w, h) * 0.18); ctx.clip();
  ctx.strokeStyle = '#2e5a8e'; ctx.lineWidth = lw * 0.9;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(x + i * w / 6, y - h); ctx.lineTo(x + i * w / 6, y + h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - w, y + i * h / 5); ctx.lineTo(x + w, y + i * h / 5); ctx.stroke(); }
  ctx.fillStyle = 'rgba(46,90,142,0.35)'; for (let i = -3; i < 3; i += 2) for (let j = -2; j < 3; j += 2) ctx.fillRect(x + i * w / 6, y + j * h / 5, w / 6, h / 5);
  ctx.restore();
  ctx.strokeStyle = 'rgba(240,232,210,0.9)'; ctx.lineWidth = lw * 0.6; ctx.setLineDash([lw * 1.4, lw * 1.2]); // mũi khâu
  ctx.beginPath(); ctx.roundRect(x - w / 2 + lw, y - h / 2 + lw, w - 2 * lw, h - 2 * lw, Math.min(w, h) * 0.15); ctx.stroke(); ctx.setLineDash([]);
}
export function beAoNau(k, x, y, h, o = {}) {
  const info = doll(k, x, y, h, { ...TI, ...o });
  const { ctx } = k, K = KIDK, s = h / (K.body + K.R * 1.9 + 2), dir = o.flip ? -1 : 1, side = o.view === 'side';
  const cut = o.action === 'sit' ? K.body * 0.32 : o.action === 'kneel' ? K.body * 0.28 : 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.translate(0, cut); ctx.rotate(((o.lean ?? 0) * Math.PI) / 180);
  if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  vaKeO(ctx, side ? K.w * 0.12 : -K.w * 0.52, -K.body + 7.5, side ? K.w * 0.78 : K.w * 0.66, K.w * 0.56, 0.9);
  ctx.restore();
  return info;
}

// ---------- ĐẠO CỤ ----------
// batSanh(k, x, y, s, o): BÁT SÀNH nhỏ men ngả vàng, miệng mẻ (vật chứng 1). (x, y) = đáy chân bát; rộng ~130·s.
// o.chao 0..1 mức cháo trắng · o.hot hơi nóng bốc · o.thia thìa nhôm đặt ngang miệng bát · o.sach bát sạch (vệt mờ)
// · o.lat lật úp nhìn đáy: vòng chân bát + chữ "Tí" khắc mũi dao (cận cảnh: s ≥ 2.5) · o.dk tối · o.rot nghiêng.
export function batSanh(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, g1 = dk('#cdb47c', d), g2 = dk('#9c8450', d), g3 = dk('#6e5a34', d);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  if (o.lat) { // úp: vòm bát + chân bát nhìn từ trên
    P(ctx, g1, 3, () => { ctx.moveTo(-66, 0); ctx.bezierCurveTo(-64, -46, -34, -66, 0, -66); ctx.bezierCurveTo(34, -66, 64, -46, 66, 0); ctx.quadraticCurveTo(0, 12, -66, 0); });
    P(ctx, 'rgba(255,240,200,0.28)', 0, () => ctx.ellipse(-26, -40, 18, 10, -0.5, 0, TAU));
    P(ctx, g2, 3, () => ctx.ellipse(0, -58, 44, 22, 0, 0, TAU));                    // vòng chân bát (nhìn chếch từ trên)
    P(ctx, dk('#9a845a', d), 2.5, () => ctx.ellipse(0, -58, 34, 16, 0, 0, TAU));     // lòng đáy (đất mộc, không men)
    ctx.save(); ctx.translate(0, -58); ctx.scale(1, 0.62);                           // chữ "Tí" khắc mũi dao, nét vụng trẻ con
    const sc = (pts) => { ctx.beginPath(); pts.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.stroke(); };
    for (const [col, w, oy] of [['rgba(255,240,200,0.35)', 4.2, 1.2], [dk('#2e2210', d), 3.4, 0]]) { // vệt sáng mép rãnh + rãnh khắc
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round';
      ctx.save(); ctx.translate(0, oy);
      sc([[-21, -13], [-1, -15]]); sc([[-11, -14], [-12, 16]]);                       // T
      sc([[9, -1], [8, 16]]); sc([[6, -11], [13, -18]]);                              // í
      ctx.restore();
    }
    ctx.restore();
    P(ctx, dk('#7a6438', d), 2, () => { ctx.moveTo(-66, 0); ctx.lineTo(-58, -6); ctx.lineTo(-50, 2); ctx.closePath(); }); // chỗ mẻ ở mép miệng (giờ nằm dưới)
    ctx.restore(); return;
  }
  P(ctx, g2, 3, () => ctx.roundRect(-24, -10, 48, 12, 3));                            // chân bát
  P(ctx, g1, 3.5, () => { ctx.moveTo(-64, -62); ctx.bezierCurveTo(-60, -20, -30, -8, 0, -8); ctx.bezierCurveTo(30, -8, 60, -20, 64, -62); ctx.closePath(); });
  P(ctx, 'rgba(255,240,200,0.22)', 0, () => ctx.ellipse(-34, -36, 9, 18, 0.5, 0, TAU)); // ánh men
  ctx.strokeStyle = dk('#8a7040', d); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-58, -48); ctx.quadraticCurveTo(0, -36, 58, -48); ctx.stroke(); // đường men chảy
  P(ctx, g3, 3, () => ctx.ellipse(0, -62, 64, 16, 0, 0, TAU));                          // miệng bát (lòng)
  if (o.chao) { const lv = Math.max(0, Math.min(1, o.chao)); P(ctx, dk('#f2eee2', d), 0, () => ctx.ellipse(0, -62 + (1 - lv) * 6, 58 - (1 - lv) * 10, 12 - (1 - lv) * 3, 0, 0, TAU)); ctx.fillStyle = dk('#ffffff', d); for (let i = 0; i < 9; i++) ctx.fillRect(-36 + R(k, i + 10) * 72, -66 + R(k, i + 20) * 8, 3, 2); }
  else if (o.sach) { ctx.strokeStyle = 'rgba(240,236,220,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(-6, -60, 34, 7, 0.1, 0.3, 2.6); ctx.stroke(); }
  ctx.fillStyle = dk('#d8c08a', d); ctx.beginPath(); ctx.ellipse(0, -62, 64, 16, 0, 0, TAU); ctx.ellipse(0, -62, 58, 12.5, 0, TAU, 0, true); ctx.fill('evenodd');
  ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, -62, 64, 16, 0, 0, TAU); ctx.stroke();
  P(ctx, dk('#6e5630', d), 2.5, () => { ctx.moveTo(40, -74); ctx.lineTo(52, -70); ctx.lineTo(47, -62); ctx.lineTo(38, -66); ctx.closePath(); }); // chỗ mẻ
  if (o.thia) { // thìa nhôm đặt ngang miệng bát
    ctx.save(); ctx.translate(0, -68); ctx.rotate(-0.12);
    P(ctx, dk('#b8bec4', d), 2.5, () => ctx.roundRect(-74, -4, 110, 8, 4));
    P(ctx, dk('#c8ced4', d), 2.5, () => ctx.ellipse(46, 0, 18, 9, 0, 0, TAU));
    P(ctx, 'rgba(255,255,255,0.5)', 0, () => ctx.ellipse(42, -3, 7, 3, 0, 0, TAU));
    ctx.restore();
  }
  if (o.hot && !k.still) { const t = k.gt ?? 0; ctx.strokeStyle = 'rgba(240,240,236,0.45)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); const bx = -24 + i * 24; for (let j = 0; j <= 10; j++) { const yy = -78 - j * 9, xx = bx + Math.sin(t * 2 + j * 0.6 + i) * 6; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.globalAlpha = 0.6 * o.hot; ctx.stroke(); } ctx.globalAlpha = 1; }
  ctx.restore();
}
// batTrang(k, x, y, s, o): bát sứ trắng viền xanh (bát cháo cúng · "bát của bà" năm 2026). o.chao, o.thia, o.sach, o.hot, o.dk như batSanh.
export function batTrang(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, dk('#d8dcdc', d), 3, () => ctx.roundRect(-22, -10, 44, 12, 3));
  P(ctx, dk('#eef0ee', d), 3.5, () => { ctx.moveTo(-62, -60); ctx.bezierCurveTo(-58, -20, -30, -8, 0, -8); ctx.bezierCurveTo(30, -8, 58, -20, 62, -60); ctx.closePath(); });
  ctx.strokeStyle = dk('#4a6a9a', d); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, -50); ctx.quadraticCurveTo(0, -40, 60, -50); ctx.stroke();
  P(ctx, dk('#c8ccc8', d), 3, () => ctx.ellipse(0, -60, 62, 15, 0, 0, TAU));
  if (o.chao) P(ctx, dk('#f6f4ec', d), 0, () => ctx.ellipse(0, -60, 55, 11, 0, 0, TAU));
  else if (o.sach) { ctx.strokeStyle = 'rgba(230,230,220,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(4, -58, 30, 6, 0, 0.4, 2.6); ctx.stroke(); }
  if (o.thia) { ctx.save(); ctx.translate(0, -66); ctx.rotate(0.1); P(ctx, dk('#b8bec4', d), 2.5, () => ctx.roundRect(-36, -4, 110, 8, 4)); P(ctx, dk('#c8ced4', d), 2.5, () => ctx.ellipse(-46, 0, 18, 9, 0, 0, TAU)); ctx.restore(); }
  if (o.hot && !k.still) { const t = k.gt ?? 0; ctx.strokeStyle = 'rgba(240,240,236,0.45)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j <= 10; j++) { const yy = -76 - j * 9, xx = -22 + i * 22 + Math.sin(t * 2 + j * 0.6 + i) * 6; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }
  ctx.restore();
}
// gheDau(k, x, y, s, o): GHẾ ĐẨU gỗ thấp ở đầu ngõ (vật chứng 2). (x, y) = chân ghế trên mặt đất; mặt ghế ở y − 112·s.
// o.bat (true | {…batSanh}) bát sành trên mặt ghế · o.bat2 (true | {…batTrang}) bát thứ hai (năm 2026) · o.hat7 bảy hạt cơm xếp một hàng
// · o.ro rổ tre úp lên bát + hòn gạch chèn · o.dk tối. Trả { top: [x, yMặtGhế] }.
export function gheDau(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, w1 = dk('#8a6038', d), w2 = dk('#6a4628', d), w3 = dk('#a87a4a', d);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(0,0,0,0.25)', 0, () => ctx.ellipse(0, 4, 80, 10, 0, 0, TAU));
  for (const lx of [-46, 34]) P(ctx, w2, 3, () => ctx.rect(lx, -104, 11, 100));        // chân sau
  for (const yy of [-58, -40]) P(ctx, w2, 2.5, () => ctx.rect(-56, yy, 112, 8));       // thanh giằng
  for (const lx of [-64, 50]) P(ctx, w1, 3, () => { ctx.moveTo(lx, -104); ctx.lineTo(lx + 14, -104); ctx.lineTo(lx + 17, 0); ctx.lineTo(lx - 3, 0); ctx.closePath(); }); // chân trước (hơi choãi)
  P(ctx, w3, 3.5, () => { ctx.moveTo(-76, -112); ctx.lineTo(-60, -130); ctx.lineTo(76, -130); ctx.lineTo(76, -112); ctx.closePath(); }); // mặt ghế vuông (trên)
  P(ctx, w1, 3.5, () => ctx.rect(-76, -112, 152, 15));                                  // mép ghế
  ctx.strokeStyle = 'rgba(40,24,10,0.35)'; ctx.lineWidth = 2; for (const yy of [-118, -124]) { ctx.beginPath(); ctx.moveTo(-64, yy); ctx.lineTo(70, yy); ctx.stroke(); } // vân gỗ
  if (o.hat7) { ctx.fillStyle = dk('#f4f0e4', d); ctx.strokeStyle = 'rgba(60,40,20,0.5)'; ctx.lineWidth = 1; for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(-45 + i * 15, -121); ctx.rotate(0.15); ctx.beginPath(); ctx.ellipse(0, 0, 4.6, 2.4, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); } }
  ctx.restore();
  const top = [x, y - 120 * s];
  if (o.bat) batSanh(k, x - (o.bat2 ? 34 * s : 0), y - 118 * s, (o.bat2 ? 0.6 : 0.82) * s, { dk: d, ...(o.bat === true ? {} : o.bat) });
  if (o.bat2) batTrang(k, x + 38 * s, y - 118 * s, 0.58 * s, { dk: d, ...(o.bat2 === true ? {} : o.bat2) });
  if (o.ro) { // rổ tre úp + hòn gạch
    ctx.save(); ctx.translate(x, y - 118 * s); ctx.scale(s * 0.85, s * 0.85);
    P(ctx, dk('#b89a5a', d), 3, () => { ctx.moveTo(-74, 0); ctx.bezierCurveTo(-74, -78, 74, -78, 74, 0); ctx.closePath(); });
    ctx.strokeStyle = dk('#7a6030', d); ctx.lineWidth = 2; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 16, -2); ctx.quadraticCurveTo(i * 12, -50, i * 5, -58); ctx.stroke(); } for (const yy of [-18, -36, -50]) { ctx.beginPath(); ctx.ellipse(0, yy, 70 - (-yy) * 0.6, 6, 0, Math.PI, TAU); ctx.stroke(); }
    P(ctx, dk('#a8523a', d), 3, () => ctx.rect(-34, -82, 68, 24)); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-34, -64, 68, 6);
    ctx.restore();
  }
  return { top };
}
// mamCung(k, x, y, s, o): MÂM CÚNG CÔ HỒN trên bàn thấp trước cửa. (x, y) = chân bàn; mặt bàn ở y − 118·s, rộng ~320·s.
// Bánh in gói giấy đỏ, kẹo, khúc mía, bắp ngô luộc, đĩa gạo muối, bát cháo trắng, bát hương + nắm nhang.
// o.huong 0..1 nhang đã cháy (1 = tàn) · o.giat 0..1 đồ cúng bị giật: xô lệch, rơi vãi dưới đất · o.chao (mặc định 1) bát cháo cúng · o.dk.
export function mamCung(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, gi = o.giat ?? 0, t = k.gt ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(0,0,0,0.25)', 0, () => ctx.ellipse(0, 4, 190, 14, 0, 0, TAU));
  for (const lx of [-150, 136]) P(ctx, dk('#5a3a22', d), 3, () => ctx.rect(lx, -110, 14, 110));
  P(ctx, dk('#7a5232', d), 3.5, () => { ctx.moveTo(-170, -118); ctx.lineTo(-150, -136); ctx.lineTo(170, -136); ctx.lineTo(170, -118); ctx.closePath(); });
  P(ctx, dk('#6a4428', d), 3.5, () => ctx.rect(-170, -118, 340, 14));
  P(ctx, dk('#c8ccd0', d), 3, () => ctx.ellipse(0, -134, 150, 18, 0, 0, TAU));         // mâm nhôm
  const off = (i, a = 1) => [(R(k, i) - 0.5) * 120 * gi * a, gi * (8 + R(k, i + 1) * 10)];
  // bát hương + nhang
  { const [ox] = off(1, 0.3); ctx.save(); ctx.translate(-110 + ox, -138);
    P(ctx, dk('#a8442e', d), 3, () => { ctx.moveTo(-26, 0); ctx.lineTo(-22, -30); ctx.lineTo(22, -30); ctx.lineTo(26, 0); ctx.closePath(); });
    P(ctx, dk('#d8c8a0', d), 2, () => ctx.ellipse(0, -30, 22, 6, 0, 0, TAU));
    const hl = 70 * (1 - 0.75 * (o.huong ?? 0));
    for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.06, tx = Math.sin(a) * hl, ty = -30 - Math.cos(a) * hl; ctx.strokeStyle = dk('#b8402a', d); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(i * 2 - 6, -30); ctx.lineTo(tx + i * 2 - 6, ty); ctx.stroke(); if ((o.huong ?? 0) < 1) { ctx.fillStyle = 'rgba(255,120,50,0.95)'; ctx.beginPath(); ctx.arc(tx + i * 2 - 6, ty, 2.5, 0, TAU); ctx.fill(); } }
    if ((o.huong ?? 0) < 1 && !k.still) { ctx.strokeStyle = 'rgba(220,220,225,0.3)'; ctx.lineWidth = 2; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(j * 4 - 4, -30 - hl); for (let i = 1; i < 12; i++) ctx.lineTo(j * 4 - 4 + Math.sin(t * 1.3 + i * 0.7 + j) * 3 * i * 0.5, -30 - hl - i * 12); ctx.stroke(); } }
    ctx.restore(); }
  // bánh in (giấy đỏ)
  for (let i = 0; i < 3; i++) { const [ox, oy] = off(10 + i); P(ctx, dk('#c8382a', d), 2.5, () => ctx.roundRect(-58 + i * 26 + ox, -168 + oy, 22, 34, 4)); ctx.fillStyle = dk('#f0d070', d); ctx.fillRect(-58 + i * 26 + ox + 3, -156 + oy, 16, 6); }
  // khúc mía
  { const [ox, oy] = off(20); ctx.save(); ctx.translate(30 + ox, -146 + oy); ctx.rotate(-0.25 + gi * 0.6); P(ctx, dk('#5a2a4a', d), 2.5, () => ctx.roundRect(-50, -7, 100, 14, 6)); ctx.strokeStyle = dk('#d8c8a0', d); ctx.lineWidth = 2; for (const xx of [-25, 0, 25]) { ctx.beginPath(); ctx.moveTo(xx, -7); ctx.lineTo(xx, 7); ctx.stroke(); } ctx.restore(); }
  // bắp ngô
  { const [ox, oy] = off(30); ctx.save(); ctx.translate(96 + ox, -150 + oy); ctx.rotate(0.3 + gi); P(ctx, dk('#e8c040', d), 2.5, () => ctx.ellipse(0, 0, 32, 12, 0, 0, TAU)); ctx.fillStyle = dk('#c89a20', d); for (let i = -3; i <= 3; i++) for (const yy of [-5, 0, 5]) ctx.fillRect(i * 8 - 2, yy - 1.5, 4, 3); ctx.restore(); }
  // kẹo
  for (let i = 0; i < 6; i++) { const [ox, oy] = off(40 + i, 1.6); P(ctx, dk(['#e84a6a', '#4a9ae8', '#f0c040', '#6ac86a'][i % 4], d), 1.5, () => ctx.ellipse(-20 + i * 14 + ox, -138 + oy, 7, 4, 0.4, 0, TAU)); }
  // đĩa gạo muối
  P(ctx, dk('#e0e2e0', d), 2.5, () => ctx.ellipse(60, -134, 30, 8, 0, 0, TAU)); P(ctx, dk('#f6f2e8', d), 0, () => { ctx.moveTo(38, -136); ctx.quadraticCurveTo(60, -150, 82, -136); ctx.closePath(); });
  ctx.restore();
  // bát cháo cúng (sứ trắng) ở mép trước mâm
  if ((o.chao ?? 1) > 0 && gi < 0.5) batTrang(k, x + 4 * s, y - 128 * s, 0.6 * s, { chao: o.chao ?? 1, dk: d });
  // đồ rơi dưới đất khi giật
  if (gi > 0.2) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= Math.min(1, (gi - 0.2) * 2); for (let i = 0; i < 9; i++) P(ctx, dk(['#c8382a', '#e84a6a', '#4a9ae8', '#f0c040'][i % 4], d), 1.5, () => ctx.roundRect(-170 + R(k, i + 60) * 340, -8 - R(k, i + 70) * 14, 12, 8, 3)); ctx.restore(); }
}
// noiChao(k, x, y, s, o): nồi nhôm to trên bếp than tổ ong (hơi bốc). (x, y) = đáy bếp. o.hot (mặc định 1), o.dk.
export function noiChao(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, t = k.gt ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, dk('#7a7068', d), 3, () => ctx.roundRect(-46, -86, 92, 86, 6));               // vỏ bếp than
  P(ctx, dk('#2a2420', d), 2, () => ctx.ellipse(0, -86, 40, 8, 0, 0, TAU));
  for (let i = 0; i < 6; i++) { ctx.fillStyle = `rgba(255,${110 + 40 * Math.sin(t * 3 + i)},40,0.8)`; ctx.beginPath(); ctx.arc(-24 + i * 10, -86, 2.6, 0, TAU); ctx.fill(); }
  P(ctx, dk('#b8bcc0', d), 3.5, () => { ctx.moveTo(-84, -96); ctx.lineTo(-76, -214); ctx.lineTo(76, -214); ctx.lineTo(84, -96); ctx.quadraticCurveTo(0, -84, -84, -96); });
  P(ctx, 'rgba(255,255,255,0.28)', 0, () => ctx.rect(-62, -204, 14, 100));
  for (const sx of [-1, 1]) P(ctx, dk('#5a5a5a', d), 2.5, () => ctx.roundRect(sx * 92 - 8, -192, 16, 10, 4));
  P(ctx, dk('#8a8e92', d), 3, () => ctx.ellipse(0, -214, 76, 13, 0, 0, TAU));
  P(ctx, dk('#f2eee2', d), 0, () => ctx.ellipse(0, -212, 66, 9, 0, 0, TAU));
  if ((o.hot ?? 1) > 0 && !k.still) { ctx.strokeStyle = 'rgba(240,240,236,0.4)'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let j = 0; j <= 12; j++) { const yy = -226 - j * 12, xx = -36 + i * 24 + Math.sin(t * 1.8 + j * 0.5 + i) * 8; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }
  ctx.restore();
}
// hangChao(k, x, y, o): QUẦY CHÁO đầu ngõ: bàn gỗ nhỏ, nồi cháo trên bếp than, chồng bát, lọ trứng muối, đĩa dưa cải, muôi;
// hai ghế nhựa đỏ thấp. (x, y) = giữa chân bàn trên mặt đất; mặt bàn ở y − 150. o.dk, o.ghe (mặc định true).
export function hangChao(k, x, y, o = {}) {
  const { ctx } = k, d = o.dk ?? 0;
  noiChao(k, x - 190, y, 1, { dk: d, hot: o.hot });
  ctx.save(); ctx.translate(x, y);
  for (const lx of [-96, 84]) P(ctx, dk('#5a3a22', d), 3, () => ctx.rect(lx, -140, 12, 140));
  P(ctx, dk('#8a6038', d), 3.5, () => { ctx.moveTo(-110, -150); ctx.lineTo(-96, -164); ctx.lineTo(110, -164); ctx.lineTo(110, -150); ctx.closePath(); });
  P(ctx, dk('#6a4628', d), 3.5, () => ctx.rect(-110, -150, 220, 12));
  P(ctx, dk('#d8e0d8', d), 2.5, () => ctx.roundRect(-92, -214, 50, 54, 8));              // lọ trứng muối (thuỷ tinh)
  ctx.fillStyle = dk('#e8e0d0', d); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(-78 + (i % 2) * 22, -176 - Math.floor(i / 2) * 18, 9, 7, 0, 0, TAU); ctx.fill(); }
  P(ctx, dk('#e8eae8', d), 2.5, () => ctx.ellipse(10, -166, 36, 8, 0, 0, TAU)); P(ctx, dk('#c8b040', d), 0, () => ctx.ellipse(10, -169, 24, 5, 0, 0, TAU)); // đĩa dưa cải
  for (let i = 0; i < 4; i++) P(ctx, dk('#eef0ee', d), 2, () => ctx.ellipse(70, -170 - i * 8, 30, 7, 0, 0, TAU)); // chồng bát
  ctx.strokeStyle = dk('#9aa0a6', d); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-150, -230); ctx.lineTo(-118, -170); ctx.stroke(); // cán muôi
  if (o.ghe !== false) for (const gx of [190, 300]) { P(ctx, dk('#c8382a', d), 3, () => { ctx.moveTo(gx - 34, -62); ctx.lineTo(gx + 34, -62); ctx.lineTo(gx + 28, 0); ctx.lineTo(gx - 28, 0); ctx.closePath(); }); P(ctx, dk('#a82a20', d), 3, () => ctx.ellipse(gx, -62, 36, 8, 0, 0, TAU)); }
  ctx.restore();
}
// khanKeO(k, x, y, s, o): KHĂN VUÔNG vải kẻ ô xanh, cũ sờn, KHUYẾT MỘT GÓC (vật chứng 3). (x, y) = tâm; rộng ~300·s. o.dk, o.rot.
export function khanKeO(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, w = 300, h = 270;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.08); ctx.scale(s, s);
  const shape = () => { ctx.moveTo(-w / 2, -h / 2 + 6); ctx.quadraticCurveTo(0, -h / 2 - 8, w / 2, -h / 2); ctx.lineTo(w / 2 + 4, h / 2 - 78); ctx.lineTo(w / 2 - 70, h / 2 - 72); ctx.lineTo(w / 2 - 76, h / 2); ctx.quadraticCurveTo(0, h / 2 + 10, -w / 2, h / 2 - 4); ctx.quadraticCurveTo(-w / 2 - 8, 0, -w / 2, -h / 2 + 6); };
  P(ctx, dk('#a8c4dc', d), 3, shape);
  ctx.save(); ctx.beginPath(); shape(); ctx.clip();
  ctx.strokeStyle = dk('#2e5a8e', d); ctx.lineWidth = 5;
  for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(i * 26, -h); ctx.lineTo(i * 26 + 6, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-w, i * 26); ctx.lineTo(w, i * 26 + 5); ctx.stroke(); }
  ctx.fillStyle = 'rgba(46,90,142,0.3)'; for (let i = -6; i < 6; i += 2) for (let j = -6; j < 6; j += 2) ctx.fillRect(i * 26, j * 26, 26, 26);
  ctx.fillStyle = 'rgba(255,250,235,0.18)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse((R(k, i + 90) - 0.5) * w, (R(k, i + 91) - 0.5) * h, 40, 18, i, 0, TAU); ctx.fill(); } // chỗ sờn bạc màu
  ctx.restore();
  ctx.strokeStyle = dk('#6a7a8a', d); ctx.lineWidth = 2; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(w / 2 - 70 + i * 0.6, h / 2 - 72 + i * 7.5); ctx.lineTo(w / 2 - 80 + i * 0.6, h / 2 - 70 + i * 7.5); ctx.stroke(); } // mép cắt tua sợi
  ctx.restore();
}
// ruongGo(k, x, y, s, o): rương gỗ cũ có quai sắt. (x, y) = đáy giữa; o.mo 0..1 mở nắp (lòng tối, có vải); o.dk.
export function ruongGo(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, mo = o.mo ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, dk('#6a4628', d), 3.5, () => ctx.rect(-150, -150, 300, 150));
  ctx.strokeStyle = dk('#4a3018', d); ctx.lineWidth = 3; for (const yy of [-110, -60]) { ctx.beginPath(); ctx.moveTo(-150, yy); ctx.lineTo(150, yy); ctx.stroke(); }
  for (const sx of [-1, 1]) P(ctx, dk('#3a3a3a', d), 2.5, () => ctx.rect(sx * 120 - 8, -150, 16, 150));
  if (mo > 0) { P(ctx, dk('#1e140c', d), 3, () => ctx.rect(-144, -150, 288, 20)); P(ctx, dk('#8a6a58', d), 0, () => ctx.ellipse(-40, -146, 70, 8, 0, 0, TAU)); }
  ctx.save(); ctx.translate(-150, -150); ctx.rotate(-1.6 * mo);
  P(ctx, dk('#7a5232', d), 3.5, () => { ctx.moveTo(0, 0); ctx.lineTo(300, 0); ctx.lineTo(300, -34); ctx.quadraticCurveTo(150, -54, 0, -34); ctx.closePath(); });
  ctx.restore();
  P(ctx, dk('#b8a040', d), 2.5, () => ctx.roundRect(-16, -150, 32, 24, 4));
  ctx.restore();
}
// chanBat(k, x, y, s, o): chạn bát gỗ (tủ lưới) có nóc. (x, y) = chân giữa; nóc ở y − 330·s. o.batTren bát sành đặt trên nóc; o.dk.
export function chanBat(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const lx of [-120, 108]) P(ctx, dk('#4a3018', d), 3, () => ctx.rect(lx, -60, 12, 60));
  P(ctx, dk('#6a4628', d), 3.5, () => ctx.rect(-130, -330, 260, 272));
  P(ctx, dk('#3a2a1a', d), 3, () => ctx.rect(-112, -312, 224, 236));
  ctx.strokeStyle = 'rgba(200,200,190,0.35)'; ctx.lineWidth = 1.5; for (let i = -110; i < 112; i += 10) { ctx.beginPath(); ctx.moveTo(i, -312); ctx.lineTo(i, -76); ctx.stroke(); } // lưới
  for (const yy of [-230, -150]) { P(ctx, dk('#5a3a22', d), 2.5, () => ctx.rect(-112, yy, 224, 8)); for (let i = 0; i < 4; i++) P(ctx, dk('#d8d8d0', d), 2, () => ctx.ellipse(-70 + i * 46, yy - 12, 20, 6, 0, 0, TAU)); }
  P(ctx, dk('#7a5232', d), 3.5, () => ctx.rect(-142, -342, 284, 14));
  ctx.restore();
  if (o.batTren) batSanh(k, x + 60 * s, y - 342 * s, 0.7 * s, { dk: d });
}

// ---------- BỐI CẢNH (toàn khung 1920×1080) ----------
// NGÕ (hẻm Sài Gòn ven kênh, nhìn ngang): dãy nhà ống thấp bên trái → ĐẦU NGÕ thông ra bờ kênh bên phải.
// NGO.cua = cửa nhà tôi (cửa sắt kéo, x 640–880) · NGO.mam = chỗ bày mâm cúng trước cửa · NGO.chao = quầy cháo của bà
// · NGO.ghe = ghế đẩu đầu ngõ · NGO.den = cột đèn đường (đèn ở y 330) · NGO.floor = mặt ngõ · NGO.kenh = mép lan can bờ kênh.
export const NGO = { cua: 760, mam: 980, chao: 1250, ghe: 1500, den: { x: 1600, y: 330 }, floor: 900, kenh: 1660 };
const SKY = { day: ['#a8c8d8', '#e6e0cc'], chieu: ['#8a8a8a', '#c8b89a'], chang: ['#3a3a5a', '#8a6a6a'], dem: ['#0c1220', '#1c2436'], sang: ['#8aa0b8', '#e8d8c0'] };
const DARK = { day: 0, chieu: 0.12, chang: 0.35, dem: 0.55, sang: 0.15 };
// ngo(k, o): o.time 'day' | 'chieu' (chiều oi nhiều mây) | 'chang' (chạng vạng, đèn đường CHƯA bật) | 'dem' (đèn bật) | 'sang' (sáng sớm)
// · o.nam 1995 (mặc định) | 2005 (đông hơn, thêm nhà 3 tầng) | 2026 (nhà cao 4–6 tầng, biển hiệu, dây điện gọn) · o.den (ép bật/tắt đèn).
// Phần tĩnh vẽ qua cached(); đèn đường + gợn nước kênh động.
export function ngo(k, o = {}) {
  const time = o.time ?? 'day', nam = o.nam ?? 1995, d = DARK[time] ?? 0;
  cached(k, `ngo178|${time}|${nam}|${k.W}`, () => {
    const { ctx, W, H } = k;
    const g = ctx.createLinearGradient(0, -300, 0, 500); g.addColorStop(0, SKY[time][0]); g.addColorStop(1, SKY[time][1]);
    ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 900);
    if (time === 'chieu' || time === 'chang') for (let i = 0; i < 7; i++) P(ctx, `rgba(${time === 'chieu' ? '120,116,110' : '60,56,80'},0.5)`, 0, () => ctx.ellipse(R(k, i + 200) * W, 40 + R(k, i + 201) * 140, 220, 50, 0, 0, TAU));
    // bờ kênh bên phải: nhà bên kia kênh (bóng), nước, lan can
    for (let i = 0; i < 6; i++) P(ctx, dk(['#6a6a74', '#7a7064', '#5a6470'][i % 3], d + 0.15), 0, () => ctx.rect(1560 + i * 70, 470 - R(k, i + 300) * 120, 66, 300));
    P(ctx, dk('#3a5058', d), 0, () => ctx.rect(1540, 700, 700, 220));
    // dãy nhà ống bên trái (cao thấp, vôi loang)
    const cols = ['#d8c890', '#a8c0c8', '#b8c8a0', '#d8b0a8', '#c8bca0'];
    const houses = nam === 2026 ? [[-120, 260, 120], [140, 300, 60], [440, 220, 90], [660, 240, 300], [900, 260, 40], [1160, 300, 20]]
      : [[-120, 260, 400], [140, 300, 340], [440, 220, 420], [660, 240, 380], [900, 260, 360], [1160, 300, 410]];
    if (nam === 2005) houses[2][2] = 230;
    houses.forEach(([x0, w, top], i) => {
      const col = dk(cols[i % cols.length], d);
      P(ctx, col, 3, () => ctx.rect(x0, top, w, 900 - top));
      ctx.fillStyle = 'rgba(80,70,50,0.12)'; for (let j = 0; j < 5; j++) { ctx.beginPath(); ctx.ellipse(x0 + R(k, i * 9 + j) * w, top + 40 + R(k, i * 9 + j + 5) * (840 - top), 40 + R(k, j) * 50, 26, 0, 0, TAU); ctx.fill(); } // vôi loang
      P(ctx, dk('#8a5a3a', d), 3, () => ctx.rect(x0 - 10, top - 14, w + 20, 16)); // mái tôn / mép mái
      const fl = nam === 2026 ? Math.floor((900 - top) / 150) : 900 - top > 420 ? 2 : 1;
      for (let f = 1; f < fl; f++) { // tầng trên: cửa sổ song sắt
        const wy = 900 - f * 150 - 120;
        P(ctx, dk('#2a3038', d), 3, () => ctx.rect(x0 + w * 0.25, wy, w * 0.5, 80));
        ctx.strokeStyle = dk('#5a6a5a', d); ctx.lineWidth = 3; for (let b = 1; b < 6; b++) { ctx.beginPath(); ctx.moveTo(x0 + w * 0.25 + b * w * 0.5 / 6, wy); ctx.lineTo(x0 + w * 0.25 + b * w * 0.5 / 6, wy + 80); ctx.stroke(); }
        if (nam === 2026 && f % 2) P(ctx, dk('#d8dad8', d), 2, () => ctx.rect(x0 + w - 60, wy + 10, 44, 30)); // cục điều hoà
      }
      // tầng trệt: cửa sắt kéo (lấp ló lòng nhà tối)
      const dx = x0 + w * 0.18, dw = w * 0.64;
      P(ctx, dk('#1a1612', d), 3, () => ctx.rect(dx, 640, dw, 260));
      ctx.strokeStyle = dk(i === 3 ? '#4a7a6a' : '#3a5a6a', d); ctx.lineWidth = 4;
      for (let b = 0; b <= 12; b++) { const bx = dx + (b / 12) * dw * (i === 3 ? 0.45 : 1); ctx.beginPath(); ctx.moveTo(bx, 640); ctx.lineTo(bx, 900); ctx.stroke(); }
      ctx.lineWidth = 2; for (let b = 0; b < 12; b++) { const bx = dx + (b / 12) * dw * (i === 3 ? 0.45 : 1); ctx.beginPath(); ctx.moveTo(bx, 660); ctx.lineTo(bx + dw / 12 * (i === 3 ? 0.45 : 1), 880); ctx.stroke(); }
      P(ctx, dk('#2a4a7a', d), 2, () => ctx.rect(x0 + w - 56, 600, 40, 22)); // biển số nhà
      ctx.fillStyle = dk('#e8e8e8', d); ctx.font = '700 14px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText(`47/${2 + i * 2}`, x0 + w - 36, 616);
      if (i % 2 === 0) { P(ctx, dk('#8a5a3a', d), 2.5, () => ctx.rect(x0 + 10, 860, 40, 40)); P(ctx, dk('#4a7a3a', d), 0, () => ctx.ellipse(x0 + 30, 846, 34, 26, 0, 0, TAU)); } // chậu cây
    });
    if (nam === 2026) { P(ctx, dk('#c8382a', d), 2.5, () => ctx.rect(150, 560, 220, 50)); ctx.fillStyle = dk('#ffe8a0', d); ctx.font = '800 26px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('TẠP HOÁ', 260, 594); }
    // mặt ngõ bê tông + rãnh
    P(ctx, dk('#8a8478', d), 0, () => ctx.rect(-300, 900, W + 600, 500));
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-300, 900, W + 600, 10);
    ctx.strokeStyle = 'rgba(40,36,30,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 8; i++) { const cx = R(k, i + 400) * W, cy = 930 + R(k, i + 401) * 120; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 40, cy + 8); ctx.lineTo(cx + 70, cy - 4); ctx.stroke(); }
    // lan can bờ kênh
    P(ctx, dk('#9a9a90', d), 3, () => ctx.rect(1560, 770, 800, 16));
    for (let i = 0; i < 12; i++) P(ctx, dk('#8a8a80', d), 2.5, () => ctx.rect(1580 + i * 60, 786, 10, 114));
    // cột đèn đường
    P(ctx, dk('#4a4e52', d), 3, () => ctx.rect(NGO.den.x - 7, NGO.den.y, 14, 900 - NGO.den.y));
    P(ctx, dk('#4a4e52', d), 3, () => { ctx.moveTo(NGO.den.x, NGO.den.y + 10); ctx.quadraticCurveTo(NGO.den.x - 20, NGO.den.y - 30, NGO.den.x - 70, NGO.den.y - 20); ctx.lineTo(NGO.den.x - 70, NGO.den.y - 8); ctx.quadraticCurveTo(NGO.den.x - 20, NGO.den.y - 16, NGO.den.x + 4, NGO.den.y + 20); ctx.closePath(); });
    P(ctx, dk('#d8d8c8', d), 2.5, () => ctx.ellipse(NGO.den.x - 70, NGO.den.y - 6, 26, 10, 0, 0, TAU));
    // dây điện chằng chịt
    ctx.strokeStyle = dk('#1e1e22', d); ctx.lineWidth = 2.5;
    for (let i = 0; i < (nam === 2026 ? 3 : 7); i++) { ctx.beginPath(); ctx.moveTo(-100, 120 + i * 26); ctx.quadraticCurveTo(800, 200 + i * 34 + R(k, i + 500) * 40, 1700, 140 + i * 22); ctx.stroke(); }
  });
  const { ctx } = k, t = k.gt ?? 0;
  // gợn nước kênh
  ctx.strokeStyle = `rgba(200,220,220,${0.25 - d * 0.15})`; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); for (let x = 1560; x < 2300; x += 30) { const y = 720 + i * 30 + Math.sin(x * 0.02 + t * 0.8 + i) * 3; x === 1560 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  // đèn đường: bật khi đêm (hoặc o.den)
  if (o.den ?? time === 'dem') { const lx = NGO.den.x - 70, ly = NGO.den.y; const g = ctx.createRadialGradient(lx, ly, 4, lx, ly + 300, 520); g.addColorStop(0, 'rgba(255,214,140,0.55)'); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(lx - 20, ly); ctx.lineTo(lx + 20, ly); ctx.lineTo(lx + 360, 960); ctx.lineTo(lx - 360, 960); ctx.closePath(); ctx.fill(); P(ctx, '#fff2c8', 0, () => ctx.ellipse(lx, ly, 18, 7, 0, 0, TAU)); }
  aim(k, o.aim ?? 960, 0.4);
}
export const NGO_DEN = (r = 640) => ({ x: NGO.den.x - 70, y: NGO.den.y + 260, r, warm: 1 }); // nguồn sáng đèn đường cho shade()

// NHÀ TRONG (gian nhà kiêm bếp): tường vôi, bếp than + nồi cháo (NHA.bep), chạn bát (NHA.chan, o.batTren),
// cửa sắt kéo mở ra ngõ (NHA.cua: x 1320–1700, thấy ngõ sáng), bậc cửa, nền gạch. o.time 'day'|'dem'|'chieu' · o.batTren.
export const NHA = { bep: 420, chan: 760, ban: 1080, cua: 1510, floor: 880 };
export function nhaTrong(k, o = {}) {
  const time = o.time ?? 'day', d = time === 'dem' ? 0.5 : time === 'chieu' ? 0.15 : 0;
  cached(k, `nha178|${time}|${k.W}`, () => {
    const { ctx, W, H } = k;
    P(ctx, dk('#c8b894', d), 0, () => ctx.rect(-300, -300, W + 600, 1200));
    ctx.fillStyle = 'rgba(90,70,40,0.12)'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 600) * W, 100 + R(k, i + 601) * 600, 80, 40, 0, 0, TAU); ctx.fill(); }
    P(ctx, dk('#3a2e24', d), 0, () => ctx.rect(-300, 140, 1600, 14)); // dây điện / kệ trên tường
    // khung cửa + ngõ sáng bên ngoài
    P(ctx, dk('#2a2a2a', d), 3, () => ctx.rect(1320, 260, 380, 620));
    const g = ctx.createLinearGradient(0, 260, 0, 880); g.addColorStop(0, time === 'dem' ? '#1a2030' : '#e8e0c8'); g.addColorStop(1, time === 'dem' ? '#2a2a30' : '#b8b0a0'); ctx.fillStyle = g; ctx.fillRect(1330, 270, 360, 610);
    ctx.strokeStyle = dk('#3a5a6a', d); ctx.lineWidth = 5; for (let b = 0; b < 6; b++) { ctx.beginPath(); ctx.moveTo(1330 + b * 14, 270); ctx.lineTo(1330 + b * 14, 880); ctx.stroke(); } // cửa sắt kéo xếp gọn một bên
    P(ctx, dk('#8a8478', d), 0, () => ctx.rect(1330, 820, 360, 60));
    // nền gạch bông
    P(ctx, dk('#9a6a4a', d), 0, () => ctx.rect(-300, 880, W + 600, 400));
    ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 2; for (let x = -300; x < W + 300; x += 90) { ctx.beginPath(); ctx.moveTo(x, 880); ctx.lineTo(x - 60, 1300); ctx.stroke(); } for (let y = 920; y < 1300; y += 60) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
    P(ctx, dk('#6a5a48', d), 3, () => ctx.rect(1300, 876, 420, 14)); // bậc cửa
    // bàn nhỏ + ghế đẩu trong nhà
    P(ctx, dk('#6a4628', d), 3, () => ctx.rect(NHA.ban - 120, 740, 240, 16)); for (const lx of [NHA.ban - 110, NHA.ban + 96]) P(ctx, dk('#5a3a22', d), 3, () => ctx.rect(lx, 756, 14, 124));
  });
  noiChao(k, NHA.bep, NHA.floor, 0.9, { dk: d });
  chanBat(k, NHA.chan, NHA.floor, 1, { dk: d, batTren: o.batTren });
  aim(k, o.aim ?? 960, 0.4);
}

// BUỒNG BÀ: buồng nhỏ, giường gỗ (BUONG.bed), màn (o.net 0..1), rương gỗ (BUONG.ruong), cửa sổ (BUONG.so), đèn dầu (o.lamp).
// o.time 'day'|'dem'|'chieu' · o.ruong {mo} · fn() vẽ người (lie/namQuay/ch) — vẽ TRƯỚC màn.
export const BUONG = { bed: { x0: 820, x1: 1560, y: 790 }, ruong: 440, so: { x: 1700, y: 300 }, lamp: { x: 700, y: 700 } };
export function buongBa(k, o = {}, fn) {
  const time = o.time ?? 'dem', d = time === 'dem' ? 0.45 : time === 'chieu' ? 0.18 : 0;
  cached(k, `buong178|${time}|${k.W}`, () => {
    const { ctx, W } = k;
    P(ctx, dk('#b8a888', d), 0, () => ctx.rect(-300, -300, W + 600, 1200));
    ctx.fillStyle = 'rgba(80,60,40,0.12)'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 700) * W, 120 + R(k, i + 701) * 600, 90, 40, 0, 0, TAU); ctx.fill(); }
    P(ctx, dk(time === 'dem' ? '#141a28' : '#c8d8e0', 0), 3, () => ctx.rect(BUONG.so.x - 110, BUONG.so.y - 100, 220, 200));
    ctx.strokeStyle = dk('#4a5a5a', d); ctx.lineWidth = 6; for (let b = 1; b < 5; b++) { ctx.beginPath(); ctx.moveTo(BUONG.so.x - 110 + b * 44, BUONG.so.y - 100); ctx.lineTo(BUONG.so.x - 110 + b * 44, BUONG.so.y + 100); ctx.stroke(); }
    P(ctx, dk('#7a5a40', d), 0, () => ctx.rect(-300, 880, W + 600, 400));
    const b = BUONG.bed;
    P(ctx, dk('#6a4428', d), 3.5, () => ctx.rect(b.x0, b.y, b.x1 - b.x0, 40));
    for (const lx of [b.x0 + 10, b.x1 - 30]) P(ctx, dk('#5a3820', d), 3, () => ctx.rect(lx, b.y + 40, 20, 880 - b.y - 40));
    P(ctx, dk('#c8b890', d), 2.5, () => ctx.rect(b.x0 + 6, b.y - 12, b.x1 - b.x0 - 12, 14)); // chiếu
    P(ctx, dk('#6a4428', d), 3, () => ctx.rect(b.x0 - 20, b.y - 170, 26, 210)); // đầu giường
    P(ctx, dk('#d8ccb4', d), 2.5, () => { const px = b.x0 + 90; ctx.moveTo(px - 74, b.y - 10); ctx.quadraticCurveTo(px - 78, b.y - 40, px - 58, b.y - 44); ctx.quadraticCurveTo(px, b.y - 40, px + 58, b.y - 44); ctx.quadraticCurveTo(px + 78, b.y - 40, px + 74, b.y - 10); ctx.closePath(); }); // gối
    P(ctx, dk('#5a3a22', d), 3, () => ctx.rect(BUONG.lamp.x - 70, 720, 140, 14)); for (const lx of [BUONG.lamp.x - 64, BUONG.lamp.x + 52]) P(ctx, dk('#4a3018', d), 2.5, () => ctx.rect(lx, 734, 12, 146));
  });
  ruongGo(k, BUONG.ruong, 880, 1, { dk: d, ...(o.ruong ?? {}) });
  if (o.lamp !== false) oil(k, BUONG.lamp.x, 720, 0.8);
  fn?.();
  const net = o.net ?? 0, b = BUONG.bed, { ctx } = k;
  if (net > 0) { ctx.save(); ctx.globalAlpha = 0.16 * net; ctx.fillStyle = '#e8e8e0'; ctx.fillRect(b.x0 - 10, 380, b.x1 - b.x0 + 20, b.y - 360); ctx.globalAlpha = 0.32 * net; ctx.strokeStyle = '#e8e8e0'; ctx.lineWidth = 2; for (let x = b.x0; x < b.x1; x += 22) { ctx.beginPath(); ctx.moveTo(x, 380); ctx.lineTo(x, b.y + 20); ctx.stroke(); } ctx.restore(); }
  aim(k, o.aim ?? 1100, 0.4);
}
export const BUONG_DEN = { x: BUONG.lamp.x, y: 620, r: 520, flicker: 1, warm: 1 };

// BẬC CỬA ban đêm nhìn từ ngõ: cửa sắt kéo hé, trong nhà có ánh đèn vàng, bậc cửa (BAC), ngõ tối, đèn đường xa bên phải.
// Bà ngồi ở BAC.x trên bậc (ch(k, BAC.x, BAC.y, 300, { ...BA, action: 'sit' })). o.den (đèn trong nhà, mặc định true).
export const BAC = { x: 900, y: 880, cua: 900 };
export function bacCua(k, o = {}) {
  cached(k, `bac178|${k.W}`, () => {
    const { ctx, W } = k, d = 0.55;
    const g = ctx.createLinearGradient(0, -300, 0, 600); g.addColorStop(0, '#0a0e18'); g.addColorStop(1, '#1a2030'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 900);
    P(ctx, dk('#d8c890', d), 3, () => ctx.rect(420, 260, 960, 640));
    P(ctx, dk('#a8c0c8', d), 3, () => ctx.rect(-300, 320, 720, 580)); P(ctx, dk('#b8c8a0', d), 3, () => ctx.rect(1380, 300, 900, 600));
    P(ctx, '#1a140e', 3, () => ctx.rect(700, 560, 400, 330));
    P(ctx, dk('#8a8478', d), 0, () => ctx.rect(-300, 900, W + 600, 500));
    P(ctx, dk('#6a645a', d), 3, () => ctx.rect(660, 878, 480, 22)); // bậc cửa
  });
  const { ctx } = k;
  if (o.den !== false) { const g = ctx.createLinearGradient(0, 560, 0, 890); g.addColorStop(0, 'rgba(255,200,120,0.75)'); g.addColorStop(1, 'rgba(255,190,110,0.45)'); ctx.fillStyle = g; ctx.fillRect(706, 566, 388, 318); }
  ctx.strokeStyle = '#2a3a40'; ctx.lineWidth = 5; for (let b = 0; b < 8; b++) { ctx.beginPath(); ctx.moveTo(1010 + b * 12, 560); ctx.lineTo(1010 + b * 12, 890); ctx.stroke(); } // cửa sắt kéo hé
  aim(k, o.aim ?? BAC.x, 0.4);
}
export const BAC_DEN = { x: 900, y: 720, r: 560, warm: 1 };

// ---------- HỒI TƯỞNG 1945 (vẽ màu thường; cảnh gọi cold(k) sau shade) ----------
// LUẬT: chỉ đồ vật, cảnh vật, dáng người TỪ SAU / ở xa / nhỏ; KHÔNG vẽ người nằm, xác, người gầy trơ xương, cái chết.
// duongLang45(k, o): đường đất trên bờ đê, ruộng khô nứt hai bên, cây trơ lá, trời xám, vài dáng người rất xa. o.toi (chiều tối hơn).
export function duongLang45(k, o = {}) {
  cached(k, `duong45|${!!o.toi}|${k.W}`, () => {
    const { ctx, W } = k, d = o.toi ? 0.3 : 0;
    const g = ctx.createLinearGradient(0, -300, 0, 600); g.addColorStop(0, dk('#8a8a88', d)); g.addColorStop(1, dk('#c8c0b0', d)); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 900);
    P(ctx, dk('#9a8a6a', d), 0, () => ctx.rect(-300, 560, W + 600, 900)); // ruộng khô
    ctx.strokeStyle = dk('#6a5a40', d); ctx.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = R(k, i + 800) * W, y = 600 + R(k, i + 801) * 300; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30, y + 10); ctx.lineTo(x + 50, y - 6); ctx.stroke(); } // vết nứt
    P(ctx, dk('#8a7a58', d), 3, () => { ctx.moveTo(-300, 860); ctx.quadraticCurveTo(700, 660, 2300, 620); ctx.lineTo(2300, 700); ctx.quadraticCurveTo(700, 760, -300, 980); ctx.closePath(); }); // bờ đê / đường đất
    for (const [x, h] of [[260, 300], [1180, 240], [1700, 280]]) { ctx.strokeStyle = dk('#3a3028', d); ctx.lineCap = 'round'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, 640); ctx.lineTo(x + 6, 640 - h); ctx.stroke(); ctx.lineWidth = 5; for (let b = 0; b < 5; b++) { ctx.beginPath(); ctx.moveTo(x + 4, 640 - h * (0.5 + b * 0.1)); ctx.lineTo(x + (b % 2 ? 60 : -60), 640 - h * (0.7 + b * 0.08)); ctx.stroke(); } } // cây trơ lá
    ctx.fillStyle = dk('#3a3430', d + 0.1); for (let i = 0; i < 5; i++) { const x = 1300 + i * 70, y = 660 - i * 6; ctx.beginPath(); ctx.ellipse(x, y - 30, 6, 6, 0, 0, TAU); ctx.fill(); ctx.fillRect(x - 5, y - 24, 10, 24); } // dáng người rất xa
  });
  aim(k, o.aim ?? 960, 0.4);
}
// chaoThi45(k, o): bức tường gạch, NỒI CHÁO THÍ rất to trên bếp củi, hàng người xếp nhìn TỪ SAU LƯNG (bóng, không mặt).
// CHAO45 = { noi: x nồi, hang: x đầu hàng, tuong: x góc tường nơi thằng Tí ngồi }. o.can 0..1 nồi gần cạn · o.up nồi đã úp (hết) · o.nguoi (mặc định true).
export const CHAO45 = { noi: 620, hang: 820, tuong: 1500, floor: 880 };
export function chaoThi45(k, o = {}) {
  cached(k, `chao45|${k.W}`, () => {
    const { ctx, W } = k;
    P(ctx, '#8a8478', 0, () => ctx.rect(-300, -300, W + 600, 900));
    P(ctx, '#8e4e38', 0, () => ctx.rect(-300, 160, W + 600, 720)); // tường gạch
    ctx.strokeStyle = 'rgba(40,20,10,0.35)'; ctx.lineWidth = 2; for (let y = 160; y < 880; y += 30) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); for (let x = ((y / 30) % 2) * 40 - 300; x < W + 300; x += 80) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 30); ctx.stroke(); } }
    ctx.fillStyle = 'rgba(30,20,10,0.2)'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 900) * W, 300 + R(k, i + 901) * 500, 120, 60, 0, 0, TAU); ctx.fill(); }
    P(ctx, '#6a6050', 0, () => ctx.rect(-300, 880, W + 600, 500)); // nền đất
  });
  const { ctx } = k, t = k.gt ?? 0, x = CHAO45.noi, y = CHAO45.floor;
  // bếp củi + nồi to
  for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#ff8a2a' : '#ffb340'; const h = (40 + 20 * Math.sin(t * 8 + i)) * (o.up ? 0.2 : 1); ctx.beginPath(); ctx.moveTo(x - 90 + i * 40, y - 10); ctx.quadraticCurveTo(x - 80 + i * 40, y - h, x - 70 + i * 40, y - 10); ctx.closePath(); ctx.fill(); }
  for (const sx of [-1, 1]) P(ctx, '#5a5048', 3, () => ctx.rect(x + sx * 140 - 20, y - 70, 40, 70)); // ông đầu rau gạch
  if (o.up) { P(ctx, '#3a3632', 3.5, () => { ctx.moveTo(x - 170, y - 70); ctx.bezierCurveTo(x - 170, y - 250, x + 170, y - 250, x + 170, y - 70); ctx.closePath(); }); } // nồi úp
  else {
    P(ctx, '#3a3632', 3.5, () => { ctx.moveTo(x - 170, y - 230); ctx.bezierCurveTo(x - 190, y - 100, x - 120, y - 70, x, y - 70); ctx.bezierCurveTo(x + 120, y - 70, x + 190, y - 100, x + 170, y - 230); ctx.closePath(); });
    P(ctx, '#24221e', 3, () => ctx.ellipse(x, y - 230, 170, 34, 0, 0, TAU));
    const lv = 1 - (o.can ?? 0); if (lv > 0.05) P(ctx, '#d8d4c4', 0, () => ctx.ellipse(x, y - 228 + (1 - lv) * 22, 150 * (0.6 + 0.4 * lv), 26 * (0.6 + 0.4 * lv), 0, 0, TAU));
    if (!k.still) { ctx.strokeStyle = 'rgba(230,230,226,0.35)'; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let j = 0; j <= 12; j++) { const yy = y - 250 - j * 14, xx = x - 60 + i * 40 + Math.sin(t * 1.5 + j * 0.5 + i) * 10; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }
    ctx.strokeStyle = '#6a5a3a'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 110, y - 330); ctx.lineTo(x + 60, y - 220); ctx.stroke(); // cán muôi gỗ
  }
  // hàng người xếp từ sau lưng (bóng tối, gầy, nón/khăn, không mặt) — rất nhỏ chi tiết
  if (o.nguoi !== false) for (let i = 0; i < (o.soNguoi ?? 6); i++) { // hàng người xếp quay về phía nồi (nhìn nghiêng), áo nâu sờn, bưng bát
    const px = CHAO45.hang + i * 120 + R(k, i + 950) * 24, kind = ['old', 'woman', 'man', 'old', 'woman', 'man'][i % 6];
    doll(k, px, y + 4, 300 + R(k, i + 951) * 40, { kind, view: 'side', flip: true, skin: '#b08a68', hair: kind === 'woman' ? 'bun' : 'short', hairColor: kind === 'old' ? '#a8a29a' : '#1e1610',
      top: ['#5a4a3a', '#4a4034', '#5e5240'][i % 3], topStyle: 'baba', pants: '#2e2a24', shoes: '#b08a68', hat: i % 2 ? 'non' : null, hatColor: '#8a7a58', arms: 'hold', face: 'blank', phase: i * 0.7, vw: 0.3 });
  }
  aim(k, o.aim ?? 960, 0.4);
}
// tuongGach45(k, o): GÓC TƯỜNG GẠCH (nơi thằng Tí ngồi dựa) — tường, nền đất, ít rơm. Nhân vật do cảnh vẽ (chỉ từ sau / xa).
export function tuongGach45(k, o = {}) {
  cached(k, `tuong45|${k.W}`, () => {
    const { ctx, W } = k;
    P(ctx, '#8e4e38', 0, () => ctx.rect(-300, -300, W + 600, 1180));
    ctx.strokeStyle = 'rgba(40,20,10,0.35)'; ctx.lineWidth = 2; for (let y = -300; y < 880; y += 30) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); for (let x = ((Math.abs(y) / 30) % 2) * 40 - 300; x < W + 300; x += 80) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 30); ctx.stroke(); } }
    ctx.fillStyle = 'rgba(30,20,10,0.25)'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 960) * W, 200 + R(k, i + 961) * 600, 140, 70, 0, 0, TAU); ctx.fill(); } // rêu, ố
    P(ctx, '#5a5044', 0, () => ctx.rect(-300, 880, W + 600, 500));
    ctx.strokeStyle = '#b8a060'; ctx.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = 700 + R(k, i + 970) * 600, y = 880 + R(k, i + 971) * 40; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30 * (R(k, i) - 0.5), y - 12); ctx.stroke(); } // rơm
  });
  aim(k, o.aim ?? 960, 0.4);
}
// dem45(k, o): ĐÊM 1945 — góc ổ rơm dưới mái hiên, một ngọn đèn dầu leo lét, cái bát sành RỖNG trên rơm. KHÔNG có người chết.
// DEM45 = { bat: [x, y] cái bát, den: { x, y } }. o.bat (mặc định true) · o.sang (rạng sáng: trời xám, đèn tắt).
export const DEM45 = { bat: [980, 870], den: { x: 640, y: 820 } };
export function dem45(k, o = {}) {
  const { ctx, W } = k, sang = o.sang ?? false;
  const g = ctx.createLinearGradient(0, -300, 0, 900); g.addColorStop(0, sang ? '#6a7080' : '#06080e'); g.addColorStop(1, sang ? '#9a9890' : '#141820'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1200);
  P(ctx, sang ? '#7a5a4a' : '#3a261c', 0, () => ctx.rect(-300, 120, W + 600, 760)); // tường gạch cũ
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 2; for (let y = 120; y < 880; y += 30) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  P(ctx, sang ? '#5a4a3a' : '#22180e', 3, () => { ctx.moveTo(-300, 120); ctx.lineTo(W + 300, 60); ctx.lineTo(W + 300, 140); ctx.lineTo(-300, 200); ctx.closePath(); }); // mái hiên
  P(ctx, sang ? '#8a7a50' : '#4a3c20', 0, () => ctx.ellipse(1000, 900, 520, 70, 0, 0, TAU)); // ổ rơm
  ctx.strokeStyle = sang ? '#a8905a' : '#6a5630'; ctx.lineWidth = 3; for (let i = 0; i < 60; i++) { const x = 520 + R(k, i + 990) * 960, y = 870 + R(k, i + 991) * 50; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40 * (R(k, i + 3) - 0.5), y - 14); ctx.stroke(); }
  if (!sang) oil(k, DEM45.den.x, DEM45.den.y, 0.7);
  if (o.bat !== false) batSanh(k, DEM45.bat[0], DEM45.bat[1], 0.9, { sach: true, dk: sang ? 0.1 : 0.3 });
  aim(k, o.aim ?? 960, 0.4);
}
export const DEM45_DEN = { x: DEM45.den.x, y: DEM45.den.y - 80, r: 520, flicker: 1, warm: 1 };
