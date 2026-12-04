// Cảnh dựng sẵn dùng cho hinh-1..3 tập 190 (vẽ trong thế giới 1920×1080, gọi bên trong chup()).
import { P, R, T, TAU, LINE, dk, lerp, ch, boc, namQuay, tayCan, TOI, BO, ME, BA, PH, PH_DEN, PH_HL, PH_NGAY, phong, noi, dongHo } from './chung.js';
import { mat } from '/videos/182-phoi-ao-qua-dem/shot.js';
import { xeKhach } from '/videos/187-tien-mua-duong/canh.js';

// trongPhong(k, o): CĂN PHÒNG + NÔI + NGƯỜI. o.time 'dem'|'ngay' · o.gio [h, m] · o.giay · o.a góc nôi · o.khoc 0..1 · o.em (false = nôi trống) · o.day 'tha'|'cam'|false
// · o.noi false (không vẽ nôi) · o.baNam / o.meNam (nằm quay lưng trên giường) · o.me / o.ba / o.toi / o.bo: object ghi đè doll (x, h, view, flip, action, face, talk, be: bế em).
export function trongPhong(k, o = {}) {
  phong(k, { time: o.time ?? 'dem', gio: o.gio, giay: o.giay });
  if (o.baNam) namQuay(k, 290, PH.giuong.y - 6, 280, { hair: BA.hairColor, top: BA.top, skin: BA.skin, blanket: '#7a5a5a', shake: o.baNam.shake ?? 0 });
  if (o.meNam) namQuay(k, 470, PH.giuong.y + 2, 290, { hair: '#2a2018', top: ME.top, skin: ME.skin, blanket: '#5a6a7a', flip: true });
  // Ngồi: mẹ ngồi mép giường, bà ngồi ghế đẩu (tự vẽ ghế), tôi ngồi giường xếp. y chân doll = mặt chỗ ngồi.
  const ve = (P0, def, v) => {
    if (!v) return null;
    const q = { ...P0, view: def.view, flip: def.flip, action: def.action, face: 'calm', arms: def.arms ?? 'down', ...(typeof v === 'object' ? v : {}) };
    const x = q.x ?? def.x, sit = q.action === 'sit';
    if (sit && def.ghe) gheDau(k, x, PH.floor);
    const info = ch(k, x, q.y ?? (sit ? def.seat : PH.floor), q.h ?? def.h, q);
    if (q.be && info) beEm(k, info, q.h ?? def.h, q.flip);
    return info;
  };
  const me = ve(ME, { x: 640, h: 330, view: 'side', action: 'sit', arms: 'hold', seat: PH.giuong.y + 4 }, o.me);
  if (o.noi !== false) noi(k, { a: o.a ?? 0, khoc: o.khoc, em: o.em, day: o.day ?? 'tha', tay: o.tay ?? (me ? me.hand : null) });
  const ba = ve(BA, { x: 1130, h: 315, view: 'side', flip: true, action: 'sit', arms: 'hold', seat: 826, ghe: true }, o.ba);
  const toi = ve(TOI, { x: 1450, h: 315, view: 'side', flip: true, action: 'sit', arms: 'down', seat: PH.xep.y - 8 }, o.toi);
  const bo = ve(BO, { x: 1640, h: 345, view: 'front', action: 'stand', arms: 'down' }, o.bo);
  return { me, ba, toi, bo };
}
// duongQue(k, o): ĐƯỜNG QUỐC LỘ VỀ QUÊ, xe khách chạy (o.u 0..1 vị trí) · o.time 'ngay'|'chieu'.
export function duongQue(k, o = {}) {
  const { ctx } = k, W = 1920, chieu = o.time === 'chieu', t = T(k);
  const g = ctx.createLinearGradient(0, -300, 0, 640); g.addColorStop(0, chieu ? '#8a6a5a' : '#a8bcc4'); g.addColorStop(1, chieu ? '#e0a870' : '#e8e0c8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 960);
  P(ctx, chieu ? '#5a6a42' : '#7a9a5a', 0, () => ctx.rect(-300, 560, W + 600, 130));
  P(ctx, chieu ? '#34402a' : '#4a6038', 0, () => { ctx.moveTo(-300, 580); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, 540 - Math.abs(Math.sin(x * 0.012)) * 46 - R(k, x + 3) * 10); ctx.lineTo(W + 300, 580); ctx.closePath(); });
  for (let i = 0; i < 9; i++) { const x = ((i * 260 - t * 120) % 2400 + 2400) % 2400 - 240; P(ctx, chieu ? '#4a3a2a' : '#5a4a3a', 2, () => ctx.rect(x - 6, 520, 12, 170)); P(ctx, chieu ? '#3e5232' : '#4e6a3a', 0, () => ctx.ellipse(x, 500, 60, 50, 0, 0, TAU)); }
  P(ctx, '#4c4c4a', 0, () => ctx.rect(-300, 690, W + 600, 150)); ctx.fillStyle = '#d8d4c4'; for (let x = -300; x < W + 300; x += 120) ctx.fillRect(((x - t * 300) % 2400 + 2400) % 2400 - 300, 760, 64, 6);
  P(ctx, chieu ? '#6a5a40' : '#8a7a5a', 0, () => ctx.rect(-300, 840, W + 600, 900));
  ctx.save(); ctx.translate(0, Math.sin(t * 9) * 2); xeKhach(k, o.x ?? 960, 800, 1.0); ctx.restore();
}
// emNgu(k, x, y, s, o): EM BÉ NGỦ TRONG NÔI NHÌN TỪ TRÊN (chăn hoa, mũ len, hai bàn tay nắm đặt hai bên má; mặt khuất dưới vành mũ). o.d.
export function emNgu(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0, br = Math.sin(T(k) * 2.2) * 0.012;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + br), s);
  P(ctx, dk('#b8925a', d), 4, () => ctx.ellipse(0, 40, 340, 250, 0, 0, TAU)); P(ctx, dk('#d8c8a8', d), 0, () => ctx.ellipse(0, 40, 300, 214, 0, 0, TAU));
  const chan = () => { ctx.moveTo(-200, 20); ctx.bezierCurveTo(-210, 180, 190, 200, 210, 30); ctx.bezierCurveTo(200, -40, -190, -40, -200, 20); ctx.closePath(); };
  ctx.save(); ctx.beginPath(); chan(); ctx.clip(); ctx.fillStyle = dk('#b4574f', d); ctx.fillRect(-220, -60, 440, 280); ctx.fillStyle = dk('#e8d8b0', d); for (let i = 0; i < 40; i++) { const px = -200 + R(k, i + 70) * 400, py = -40 + R(k, i + 71) * 240; for (let j = 0; j < 5; j++) { ctx.beginPath(); ctx.arc(px + Math.cos(j * 1.26) * 7, py + Math.sin(j * 1.26) * 7, 4, 0, TAU); ctx.fill(); } } ctx.restore(); P(ctx, null, 3, chan);
  P(ctx, dk('#d8b8c0', d), 3.5, () => ctx.ellipse(0, -110, 110, 92, 0, 0, TAU)); ctx.strokeStyle = dk('#b8909a', d); ctx.lineWidth = 2.5; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(0, -110, 30 + i * 13, 22 + i * 11, 0, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke(); }
  P(ctx, dk('#c89aa6', d), 3, () => ctx.ellipse(0, -36, 112, 24, 0, 0, TAU));
  for (const sg of [-1, 1]) { P(ctx, dk('#f0c8a8', d), 3, () => ctx.ellipse(sg * 96, -64, 30, 26, sg * 0.3, 0, TAU)); ctx.strokeStyle = dk('#c8947a', d); ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(sg * (84 + i * 8), -82); ctx.lineTo(sg * (82 + i * 8), -66); ctx.stroke(); } }
  ctx.restore();
}
// tayEm(k, x, y, s, o): CẬN CỔ TAY EM BÉ thò ra khỏi chăn hoa (nắm tay nhỏ) + sợi chỉ đỏ (o.chi 0..1 buộc dần).
export function tayEm(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const chan = () => { ctx.moveTo(-420, 60); ctx.quadraticCurveTo(-200, -40, 40, 20); ctx.lineTo(40, 260); ctx.lineTo(-420, 260); ctx.closePath(); };
  ctx.save(); ctx.beginPath(); chan(); ctx.clip(); ctx.fillStyle = '#b4574f'; ctx.fillRect(-440, -60, 500, 340); ctx.fillStyle = '#e8d8b0'; for (let i = 0; i < 26; i++) { const px = -420 + R(k, i + 90) * 460, py = -20 + R(k, i + 91) * 260; for (let j = 0; j < 5; j++) { ctx.beginPath(); ctx.arc(px + Math.cos(j * 1.26) * 9, py + Math.sin(j * 1.26) * 9, 5, 0, TAU); ctx.fill(); } } ctx.restore(); P(ctx, null, 3.5, chan);
  P(ctx, '#f0c8a8', 3.5, () => { ctx.moveTo(-10, 10); ctx.quadraticCurveTo(80, -10, 150, -6); ctx.quadraticCurveTo(170, 30, 150, 66); ctx.quadraticCurveTo(80, 72, -6, 70); ctx.closePath(); });
  P(ctx, '#f0c8a8', 3.5, () => ctx.ellipse(196, 28, 62, 54, 0, 0, TAU));
  ctx.strokeStyle = '#c8947a'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(214 + i * 9, -14 + i * 4); ctx.quadraticCurveTo(250 - i * 2, 10 + i * 10, 224 + i * 6, 40 + i * 9); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(120, 4); ctx.quadraticCurveTo(126, 30, 120, 62); ctx.stroke();
  const c = o.chi ?? 0; if (c > 0) { ctx.strokeStyle = '#c8282a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(96, 30, 14, 40 * Math.min(1, c * 1.4), 0, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, c * 1.2)); ctx.stroke(); if (c > 0.8) { ctx.beginPath(); ctx.moveTo(96, 70); ctx.quadraticCurveTo(70, 120, 40, 150); ctx.moveTo(98, 70); ctx.quadraticCurveTo(110, 130, 96, 170); ctx.stroke(); } }
  ctx.restore();
}
// dao(k, x, y, s): CON DAO NHỎ (cán gỗ) dưới mép gối.
export function dao(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12); ctx.scale(s, s); P(ctx, '#d8dcdc', 2.5, () => { ctx.moveTo(0, -12); ctx.lineTo(150, -6); ctx.quadraticCurveTo(170, 0, 150, 10); ctx.lineTo(0, 12); ctx.closePath(); }); P(ctx, '#6a4a2e', 2.5, () => ctx.roundRect(-110, -14, 112, 28, 8)); ctx.restore(); }
// huong(k, x, y, s): BA NÉN HƯƠNG cầm tay (x, y = chỗ nắm), khói bay.
export function huong(k, x, y, s = 1) {
  const { ctx } = k, t = T(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = '#8a2a1a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-6 + i * 6, 10); ctx.lineTo(-14 + i * 14, -110); ctx.stroke(); P(ctx, '#ff8a3a', 0, () => ctx.arc(-14 + i * 14, -112, 3.5, 0, TAU)); }
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(220,214,200,0.3)'; ctx.lineWidth = 3; ctx.beginPath(); for (let j = 0; j < 10; j++) { const yy = -116 - j * 16, xx = -14 + i * 14 + Math.sin(t * 1.4 + j * 0.6 + i) * (4 + j * 1.5); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
}

// ---------- dùng chung cho cận cảnh trong dải hình (1920×1080, vùng nhìn thấy x 510–1410) ----------
// ban(k, c): mặt bàn gỗ tối làm nền cho giấy tờ cận.
export function ban(k, c = '#3a2a1e') {
  const { ctx } = k; ctx.fillStyle = c; ctx.fillRect(-600, -600, 3200, 2400);
  ctx.strokeStyle = 'rgba(20,12,6,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 22; i++) { const y = -100 + i * 60; ctx.beginPath(); ctx.moveTo(-600, y); for (let x = -600; x < 2600; x += 80) ctx.lineTo(x, y + Math.sin(x * 0.004 + i) * 12); ctx.stroke(); }
}
// can(k, t0, dur, fn, o): cận cảnh có máy đẩy chậm (chống đứng hình): phóng z0 → z1 quanh (o.x, o.y).
export function can(k, t0, dur, fn, o = {}) {
  const u = k.ease.linear(Math.max(0, Math.min(1, (k.t - (typeof t0 === 'string' ? k.cue(t0) : t0)) / Math.max(0.01, dur))));
  const z = lerp(o.z0 ?? 1, o.z1 ?? 1.08, u), x = o.x ?? 960, y = o.y ?? 500, dx = (o.dx ?? 0) * u, dy = (o.dy ?? 0) * u;
  k.group({ x: x + dx, y: y + dy, s: z }, () => k.group({ x: -x, y: -y }, fn));
}
// lich1990(k): dán tờ lịch 1990 đè lên lịch 2001 của phong() (hồi tưởng).
export function lich1990(k) { const { ctx } = k; P(ctx, '#ece6d6', 2.5, () => ctx.rect(1430, 330, 120, 150)); P(ctx, '#b03028', 0, () => ctx.rect(1430, 330, 120, 34)); ctx.fillStyle = '#b03028'; ctx.font = '800 54px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('8', 1490, 440); ctx.fillStyle = '#f4eee0'; ctx.font = '700 18px "Be Vietnam Pro"'; ctx.fillText('1990', 1490, 354); }
// mauGiay(k, x, y, s, o): MẨU GIẤY XÉ viết tay "Đỗ Minh Nguyệt".
export function mauGiay(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.06); ctx.scale(s, s);
  P(ctx, 'rgba(10,8,6,0.35)', 0, () => ctx.rect(-150, -66, 310, 140));
  P(ctx, '#ece4cc', 2.5, () => { ctx.moveTo(-160, -76); ctx.lineTo(150, -76); for (let i = 0; i <= 10; i++) ctx.lineTo(150 + (i % 2 ? 8 : 0), -76 + i * 15); ctx.lineTo(-160, 74); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(90,110,150,0.35)'; ctx.lineWidth = 1.2; for (const yy of [-30, 14, 58]) { ctx.beginPath(); ctx.moveTo(-150, yy); ctx.lineTo(140, yy); ctx.stroke(); }
  ctx.fillStyle = '#1e2a5a'; ctx.font = '400 40px Pangolin, "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('Đỗ Minh Nguyệt', -4, 8);
  ctx.restore();
}
// chiaKhoa(k, x, y, s): CHÙM CHÌA KHOÁ (vòng + 3 chìa), x, y = vòng.
export function chiaKhoa(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.4); ctx.scale(s, s);
  ctx.strokeStyle = '#8a8a80'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.stroke();
  [[-0.5, '#c8a850'], [0.1, '#a8aaa4'], [0.7, '#c8a850']].forEach(([a, c]) => { ctx.save(); ctx.rotate(a); ctx.translate(0, 26); P(ctx, c, 2.5, () => { ctx.arc(0, 18, 16, 0, TAU); }); P(ctx, c, 2.5, () => { ctx.rect(-5, 32, 10, 70); ctx.rect(0, 80, 16, 8); ctx.rect(0, 94, 12, 8); }); P(ctx, '#3a2e22', 0, () => ctx.arc(0, 14, 5, 0, TAU)); ctx.restore(); });
  ctx.restore();
}
// ongNghe(k, x, y, s): đầu ống nghe bác sĩ (dây cong lên).
export function ongNghe(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, -20); ctx.bezierCurveTo(-40, -160, 160, -200, 220, -360); ctx.stroke(); P(ctx, '#c8ccd0', 3.5, () => ctx.arc(0, 0, 34, 0, TAU)); P(ctx, '#9aa0a4', 2, () => ctx.arc(0, 0, 22, 0, TAU)); ctx.restore(); }
// Em ba tuổi (2004) — áo vàng, tóc tém.
export const EM3 = { kind: 'kid', skin: '#ecc4a0', hair: 'bob', hairColor: '#1e1610', top: '#d8a840', topStyle: 'tee', pants: '#5a6a8a', shoes: '#a85a4a' };

// Ánh sáng căn phòng (toạ độ thế giới, dùng với chup()).
export const DEM = (a = 0.76, ex = []) => ({ a, l: [PH_DEN(), PH_HL(), ...ex], vig: 0.6 });
export const NGAY = (a = 0.22) => ({ a, l: [PH_NGAY()], vig: 0.5 });
// matP(k, Pr, o): CẬN MẶT trên nền căn phòng nhoè. o.time 'dem'|'ngay' · o.be (bế em) · o.bgv góc nền · + mọi tuỳ chọn của mat().
export function matP(k, Pr, o = {}) {
  const time = o.time ?? 'dem';
  return mat(k, Pr, {
    a: time === 'dem' ? 0.6 : 0.28,
    l: time === 'dem' ? [{ x: 700, y: 300, r: 900, warm: 0.9 }, { x: 1300, y: 200, r: 700, warm: 0.5 }] : [{ x: 700, y: 250, r: 1500 }],
    ...o,
    bg: [o.bgv ?? [900, 520, 1.5], () => trongPhong(k, { time, em: o.em, noi: o.noi, gio: o.gio })],
    arms: o.be ? 'hold' : o.arms,
    fn: (info) => { if (o.be) bocMat(k, info.head[0] + 40, info.head[1] + 330, o.beS ?? 2.4, { r: -0.2 }); o.fn?.(info); },
  });
}

// gheDau(k, x, y): GHẾ ĐẨU gỗ (mặt ghế cao 74px trên sàn y).
export function gheDau(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); P(ctx, '#6a4a30', 3, () => ctx.rect(-62, -78, 124, 16)); for (const dx of [-54, 40]) P(ctx, '#5a3e26', 2.5, () => ctx.rect(dx, -62, 14, 62)); ctx.restore(); }
// beEm(k, info, h, flip): EM BÉ QUẤN CHĂN trong lòng người bế (tính theo đầu doll, vì info.hand chỉ là ước lượng ngang hông).
// bocMat: bọc chăn có mặt em bé ló ra ở đầu trái (mắt nhắm, má hồng) — bọc trơn trông như cục vải.
export function bocMat(k, x, y, s = 1, o = {}) {
  const { ctx } = k, r = o.r ?? -0.25; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  ctx.fillStyle = '#e9c39c'; ctx.strokeStyle = LINE; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(-80, -4, 32, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(-94, -8, 5, 0.2, Math.PI - 0.2); ctx.moveTo(-74, -8); ctx.arc(-79, -8, 5, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.fillStyle = 'rgba(230,120,110,0.35)'; ctx.beginPath(); ctx.arc(-98, 4, 6, 0, TAU); ctx.arc(-72, 4, 6, 0, TAU); ctx.fill();
  ctx.restore(); boc(k, x, y, s, { r });
}
export function beEm(k, info, h, flip) { const d = flip ? -1 : 1; bocMat(k, info.head[0] + d * h * 0.12, info.head[1] + h * 0.4, h / 520, { r: d * -0.3 }); }
