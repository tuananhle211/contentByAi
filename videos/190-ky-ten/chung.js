// Kỵ Tên — bộ hình chung cho hinh-N.js tập 190. Vẽ trên thế giới ngang 1920×1080 (mặt sàn 900; dưới sàn vẫn vẽ tới y 1700);
// mọi cảnh vx: 960 + chup()/nen()/mat()/phu() của /videos/182-phoi-ao-qua-dem/shot.js. Phụ đề cứng ở y dải hình ≈ 975–1035: vật chính đặt cao hơn.
// 2001 (tháng Ba): căn hộ tầng ba khu tập thể nhà máy dệt, thị xã. Hồi tưởng 8–9/1/1990 phủ cold(). Quê nội: gian thờ (nha() của nhan-gian-ke).
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';
import { vaiHoa, boc } from '/channel/nhan-gian-babi.js';
import { namQuay } from '/videos/172-tam-guong-dau-giuong/chung.js';
import { P, R, T, TAU, LINE, dk, lt, cl, lerp, ch, after, tien, noi as noiCue, mix, black, kinh, tayCan, cam, soi, mo, shade2, HX } from '/videos/182-phoi-ao-qua-dem/chung.js';

export { AMBER, COLD, PAPER, P, R, T, TAU, LINE, dk, lt, cl, lerp, ch, after, tien, noiCue, mix, black, kinh, tayCan, namQuay, boc, cam, soi, mo, shade2, HX };

const VN = '"Be Vietnam Pro", sans-serif', TAY = 'Pangolin, "Be Vietnam Pro", sans-serif';

// ---------- NHÂN VẬT (búp bê, quần áo thường; tháng Ba còn rét nàng Bân: áo dài tay) ----------
export const TOI = { kind: 'man', skin: '#e2b48c', hair: 'short', hairColor: '#1e1610', top: '#4e6070', topStyle: 'tee', pants: '#34343c', shoes: '#6a5644' };                 // tôi 17 (cao ~315)
export const BO = { kind: 'man', skin: '#c89a70', hair: 'short', hairColor: '#1e1610', top: '#5a6a7a', topStyle: 'shirt', pants: '#2e2c2a', shoes: '#3a2e24' };                // bố 41, thợ máy, áo bảo hộ xanh xám
export const ME = { kind: 'woman', skin: '#e0b892', hair: 'bun', hairColor: '#1e1610', top: '#8a6a72', topStyle: 'canh', pants: '#3a3438', shoes: '#5a4a3a' }; // mẹ 38
export const ME_90 = { kind: 'woman', skin: '#e0b892', hair: 'bun', hairColor: '#1e1610', top: '#6a5a6a', topStyle: 'shirt', pants: '#2e2a2e', shoes: '#5a4a3a' };          // mẹ 1990
export const BA = { kind: 'old', skin: '#c99c76', hair: 'bun', hairColor: '#cfc8bc', top: '#4e4038', topStyle: 'baba', pants: '#1f1c1a', shoes: '#6a5240' };                // bà nội ~68
export const CO = { kind: 'woman', skin: '#dcb090', hair: 'long', hairColor: '#141010', top: '#5a5a66', topStyle: 'shirt', pants: '#2a2a30', shoes: '#5a4a3a' };            // cô Nguyệt 1990, 25 tuổi
export const TOI_NHO = { kind: 'kid', skin: '#ecc4a0', hair: 'buzz', hairColor: '#1e1610', top: '#7a8a9a', topStyle: 'tee', pants: '#3a3a44', shoes: '#6a5644' };          // tôi 5 tuổi (1990)
export const BA_NUOC = { kind: 'old', skin: '#c49a74', hair: 'bun', hairColor: '#7a7068', top: '#5a4a3a', topStyle: 'baba', pants: '#23211f', shoes: '#c49a74', hat: 'non' }; // bà cụ quán nước đầu làng
export const BAO_VE = { kind: 'man', skin: '#b88a62', hair: 'short', hairColor: '#1e1610', top: '#5a6448', topStyle: 'army', pants: '#2e2c28', shoes: '#3a2e24', hat: 'coi', hatColor: '#5a6040' };

// ---------- CĂN PHÒNG TẦNG BA (tường vôi xanh, chân tường sơn xanh đậm, sàn gạch hoa) ----------
// Trái → phải: cửa sổ song sắt (SO), giường gỗ (GIUONG, đèn ngủ trên tường đầu giường), nôi treo móc trần (NOI), đồng hồ (DH), giường xếp của tôi (XEP), cửa ra hành lang có ô thoáng (CUA).
export const PH = {
  floor: 900, so: { x0: 150, x1: 470, y0: 230, y1: 540 }, giuong: { x0: 40, x1: 700, y: 748 }, den: { x: 560, y: 470 },
  moc: { x: 900, y: 40 }, noi: { x: 900, rim: 650 }, dh: { x: 1200, y: 250 }, xep: { x0: 1270, x1: 1640, y: 812 }, cua: { x0: 1690, x1: 1890, y0: 330 }, thoang: { x: 1790, y: 280 },
};
export const PH_DEN = (a = 1) => ({ x: PH.den.x, y: PH.den.y + 40, r: 760 * a, warm: 0.9 });       // đèn ngủ
export const PH_HL = (a = 1) => ({ x: PH.thoang.x, y: PH.thoang.y + 40, r: 520 * a, warm: 0.5 });   // đèn hành lang hắt qua ô thoáng
export const PH_NGAY = (a = 1) => ({ x: (PH.so.x0 + PH.so.x1) / 2, y: 380, r: 1500 * a });          // nắng qua cửa sổ
// phong(k, o): o.time 'dem'|'ngay' · o.gio [giờ, phút] trên đồng hồ · o.giay (kim giây chạy).
export function phong(k, o = {}) {
  const time = o.time ?? 'dem', d = time === 'dem' ? 0.22 : 0;
  cached(k, `phong190|${time}`, () => {
    const { ctx } = k, W = 1920;
    P(ctx, dk('#9fb2a6', d), 0, () => ctx.rect(-300, -300, W + 600, PH.floor + 300));
    ctx.fillStyle = 'rgba(80,70,40,0.10)'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 30) * W, 80 + R(k, i + 31) * 420, 120, 50, 0, 0, TAU); ctx.fill(); }
    P(ctx, dk('#4f6e68', d), 0, () => ctx.rect(-300, 580, W + 600, PH.floor - 580));
    ctx.strokeStyle = dk('#3a524e', d); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-300, 580); ctx.lineTo(W + 300, 580); ctx.stroke();
    P(ctx, dk('#cfcfc0', d), 0, () => ctx.rect(-300, -300, W + 600, 330)); P(ctx, dk('#8a8a7a', d), 2.5, () => ctx.rect(-300, 26, W + 600, 14));
    // cửa sổ song sắt: ngoài là dãy nhà tập thể đối diện
    const s = PH.so;
    ctx.save(); ctx.beginPath(); ctx.rect(s.x0, s.y0, s.x1 - s.x0, s.y1 - s.y0); ctx.clip();
    const g = ctx.createLinearGradient(0, s.y0, 0, s.y1); g.addColorStop(0, time === 'dem' ? '#0c1220' : '#c4d2d6'); g.addColorStop(1, time === 'dem' ? '#1a2232' : '#dfe2d6'); ctx.fillStyle = g; ctx.fillRect(s.x0, s.y0, s.x1 - s.x0, s.y1 - s.y0);
    P(ctx, time === 'dem' ? '#1c212c' : '#8e928a', 0, () => ctx.rect(s.x0 - 10, s.y0 + 90, s.x1 - s.x0 + 20, 400));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const lit = time === 'dem' ? R(k, r * 7 + c + 60) > 0.72 : false; P(ctx, lit ? '#e8c078' : (time === 'dem' ? '#0e1218' : '#5a605c'), 0, () => ctx.rect(s.x0 + 14 + c * 64, s.y0 + 110 + r * 90, 36, 50)); }
    ctx.restore();
    P(ctx, null, 0, () => {}); ctx.strokeStyle = dk('#5a4632', d); ctx.lineWidth = 16; ctx.strokeRect(s.x0, s.y0, s.x1 - s.x0, s.y1 - s.y0);
    ctx.strokeStyle = dk('#2a2a2a', d); ctx.lineWidth = 6; for (let x = s.x0 + 34; x < s.x1; x += 34) { ctx.beginPath(); ctx.moveTo(x, s.y0); ctx.lineTo(x, s.y1); ctx.stroke(); }
    P(ctx, dk('#6a5440', d), 2.5, () => ctx.rect(s.x0 - 20, s.y1, s.x1 - s.x0 + 40, 20));
    // lịch treo tường (tờ lịch bloc)
    P(ctx, dk('#ece6d6', d), 2.5, () => ctx.rect(1430, 330, 120, 150)); P(ctx, dk('#b03028', d), 0, () => ctx.rect(1430, 330, 120, 34));
    ctx.fillStyle = dk('#b03028', d); ctx.font = `800 54px ${VN}`; ctx.textAlign = 'center'; ctx.fillText('3', 1490, 440); ctx.fillStyle = dk('#f4eee0', d); ctx.font = `700 18px ${VN}`; ctx.fillText('2001', 1490, 354);
    // giường gỗ (đầu giường bên trái) + chiếu + gối + chăn bông
    const gi = PH.giuong;
    P(ctx, dk('#5e4230', d), 3, () => ctx.rect(gi.x0, 560, 34, PH.floor - 560)); P(ctx, dk('#5e4230', d), 3, () => ctx.rect(gi.x1 - 30, 700, 30, PH.floor - 700));
    P(ctx, dk('#6e4e36', d), 3, () => ctx.rect(gi.x0, gi.y + 30, gi.x1 - gi.x0, 40));
    P(ctx, dk('#c8b078', d), 3, () => ctx.rect(gi.x0 + 30, gi.y, gi.x1 - gi.x0 - 30, 34)); ctx.strokeStyle = dk('#a88e58', d); ctx.lineWidth = 2; for (let x = gi.x0 + 50; x < gi.x1; x += 18) { ctx.beginPath(); ctx.moveTo(x, gi.y + 3); ctx.lineTo(x, gi.y + 31); ctx.stroke(); }
    P(ctx, dk('#e6dcc8', d), 3, () => ctx.roundRect(gi.x0 + 44, gi.y - 34, 150, 40, 16));
    P(ctx, dk('#8a5a5a', d), 3, () => ctx.roundRect(gi.x1 - 250, gi.y - 46, 220, 52, 18)); ctx.strokeStyle = dk('#6a4040', d); ctx.lineWidth = 2; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(gi.x1 - 250 + i * 55, gi.y - 44); ctx.lineTo(gi.x1 - 250 + i * 55, gi.y + 4); ctx.stroke(); }
    // màn gấp gọn buộc trên khung
    ctx.strokeStyle = dk('#5e4230', d); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(gi.x0 + 17, 560); ctx.lineTo(gi.x0 + 17, 300); ctx.lineTo(gi.x1 - 15, 300); ctx.lineTo(gi.x1 - 15, 700); ctx.stroke();
    P(ctx, 'rgba(226,226,214,0.55)', 2, () => { ctx.moveTo(gi.x0 + 17, 300); ctx.quadraticCurveTo(gi.x0 + 200, 350, gi.x1 - 15, 300); ctx.lineTo(gi.x1 - 15, 330); ctx.quadraticCurveTo(gi.x0 + 200, 380, gi.x0 + 17, 330); ctx.closePath(); });
    // đèn ngủ trên tường
    P(ctx, dk('#4a4a44', d), 2.5, () => ctx.rect(PH.den.x - 30, PH.den.y - 40, 60, 14)); P(ctx, '#f4e2b0', 2.5, () => ctx.ellipse(PH.den.x, PH.den.y, 14, 18, 0, 0, TAU));
    // móc trần + lò xo treo nôi
    P(ctx, dk('#3a3a36', d), 2, () => ctx.rect(PH.moc.x - 16, 36, 32, 10));
    // giường xếp (khung chữ X, vải bạt)
    const xp = PH.xep;
    ctx.strokeStyle = dk('#4a4a44', d); ctx.lineWidth = 8; ctx.lineCap = 'round'; for (const [a, b] of [[xp.x0 + 20, xp.x0 + 140], [xp.x1 - 140, xp.x1 - 20]]) { ctx.beginPath(); ctx.moveTo(a, xp.y + 8); ctx.lineTo(b, PH.floor); ctx.moveTo(b, xp.y + 8); ctx.lineTo(a, PH.floor); ctx.stroke(); }
    P(ctx, dk('#5a6a58', d), 3, () => ctx.rect(xp.x0, xp.y - 10, xp.x1 - xp.x0, 22)); P(ctx, dk('#d8d0bc', d), 2.5, () => ctx.roundRect(xp.x1 - 130, xp.y - 38, 120, 32, 12));
    // cửa ra hành lang + ô thoáng
    const cu = PH.cua;
    P(ctx, dk('#3e2c20', d), 3.5, () => ctx.rect(cu.x0 - 18, cu.y0 - 90, cu.x1 - cu.x0 + 36, PH.floor - cu.y0 + 90));
    P(ctx, time === 'dem' ? '#e0b870' : dk('#c8ccc4', d), 2.5, () => ctx.rect(cu.x0, cu.y0 - 80, cu.x1 - cu.x0, 64)); ctx.strokeStyle = dk('#3e2c20', d); ctx.lineWidth = 5; for (let x = cu.x0 + 40; x < cu.x1; x += 40) { ctx.beginPath(); ctx.moveTo(x, cu.y0 - 80); ctx.lineTo(x, cu.y0 - 16); ctx.stroke(); }
    P(ctx, dk('#6a5038', d), 3, () => ctx.rect(cu.x0, cu.y0, cu.x1 - cu.x0, PH.floor - cu.y0)); P(ctx, dk('#5a4230', d), 2.5, () => ctx.rect(cu.x0 + 24, cu.y0 + 30, cu.x1 - cu.x0 - 48, 220)); P(ctx, dk('#5a4230', d), 2.5, () => ctx.rect(cu.x0 + 24, cu.y0 + 290, cu.x1 - cu.x0 - 48, 220));
    P(ctx, dk('#c8b060', d), 2, () => ctx.arc(cu.x0 + 30, cu.y0 + 290, 9, 0, TAU));
    if (time === 'dem') { ctx.fillStyle = 'rgba(240,200,120,0.22)'; ctx.fillRect(cu.x0, PH.floor - 6, cu.x1 - cu.x0, 8); }
    // sàn gạch hoa xi măng
    P(ctx, dk('#a8988a', d), 0, () => ctx.rect(-300, PH.floor, W + 600, 900));
    ctx.strokeStyle = dk('#8a7a6c', d); ctx.lineWidth = 2;
    for (let y = PH.floor; y < 1700; y += 46) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
    for (let x = -300; x < W + 300; x += 70) { ctx.beginPath(); ctx.moveTo(x, PH.floor); ctx.lineTo(x + (x - 960) * 0.6, 1700); ctx.stroke(); }
    ctx.fillStyle = dk('rgba(120,70,60,0.25)', 0); for (let x = -300; x < W + 300; x += 140) for (let y = PH.floor + 23; y < 1700; y += 92) { ctx.beginPath(); ctx.arc(x + (x - 960) * ((y - PH.floor) / 800) * 0.6, y, 7, 0, TAU); ctx.fill(); }
  });
  dongHo(k, PH.dh.x, PH.dh.y, 1, o.gio ?? [1, 0], { giay: o.giay, d });
}
// dongHo(k, x, y, s, [h, m], o): ĐỒNG HỒ TREO TƯỜNG tròn (vành gỗ, mặt trắng, số 12-3-6-9). o.giay kim giây chạy · o.d tối.
export function dongHo(k, x, y, s = 1, hm = [1, 0], o = {}) {
  const { ctx } = k, d = o.d ?? 0, [h, m] = hm;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(20,14,10,0.25)', 0, () => ctx.arc(6, 8, 72, 0, TAU));
  P(ctx, dk('#6a4a30', d), 3, () => ctx.arc(0, 0, 70, 0, TAU)); P(ctx, dk('#efeadc', d), 2, () => ctx.arc(0, 0, 57, 0, TAU));
  ctx.strokeStyle = dk('#2a2420', d); for (let i = 0; i < 60; i++) { const a = i * TAU / 60, l = i % 5 ? 4 : 9; ctx.lineWidth = i % 5 ? 1.2 : 2.6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 53, Math.sin(a) * 53); ctx.lineTo(Math.cos(a) * (53 - l), Math.sin(a) * (53 - l)); ctx.stroke(); }
  ctx.fillStyle = dk('#2a2420', d); ctx.font = `800 15px ${VN}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const [n, a] of [[12, -Math.PI / 2], [3, 0], [6, Math.PI / 2], [9, Math.PI]]) ctx.fillText(String(n), Math.cos(a) * 36, Math.sin(a) * 36);
  const ah = (((h % 12) + m / 60) / 12) * TAU - Math.PI / 2, am = (m / 60) * TAU - Math.PI / 2;
  ctx.lineCap = 'round'; ctx.strokeStyle = dk('#1a1612', d);
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ah) * 28, Math.sin(ah) * 28); ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(am) * 45, Math.sin(am) * 45); ctx.stroke();
  if (o.giay) { const as = (Math.floor(T(k)) % 60) / 60 * TAU - Math.PI / 2; ctx.strokeStyle = '#b03028'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-Math.cos(as) * 10, -Math.sin(as) * 10); ctx.lineTo(Math.cos(as) * 50, Math.sin(as) * 50); ctx.stroke(); }
  P(ctx, dk('#1a1612', d), 0, () => ctx.arc(0, 0, 4.5, 0, TAU));
  ctx.restore();
}
// noi(k, o): NÔI TRE TREO MÓC TRẦN (lò xo + 2 dây), góc o.a (radian, quanh móc) · o.em (em bé nằm trong, chăn hoa + mũ len) · o.khoc 0..1 (rung người)
// · o.day 'tha'|'cam'|false: dây đưa buông thõng / có người cầm (đầu dây ở o.tay [x, y]) · o.x · o.d.
export function noi(k, o = {}) {
  const { ctx } = k, d = o.d ?? 0, x = o.x ?? PH.noi.x, a = o.a ?? 0, L = PH.noi.rim - PH.moc.y, t = T(k);
  const rim = [x + Math.sin(-a) * -L, PH.moc.y + Math.cos(a) * L];
  ctx.save(); ctx.translate(x, PH.moc.y + 10); ctx.rotate(a);
  ctx.strokeStyle = dk('#4a4a44', d); ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 14; i++) ctx.lineTo((i % 2 ? 9 : -9), i * 6); ctx.stroke();
  ctx.strokeStyle = dk('#3a2e22', d); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(0, 84); ctx.lineTo(-150, L - 10); ctx.moveTo(0, 84); ctx.lineTo(150, L - 10); ctx.moveTo(0, 84); ctx.lineTo(-60, L - 14); ctx.moveTo(0, 84); ctx.lineTo(60, L - 14); ctx.stroke();
  // lòng nôi
  const body = () => { ctx.moveTo(-160, L - 10); ctx.bezierCurveTo(-150, L + 90, -110, L + 128, 0, L + 130); ctx.bezierCurveTo(110, L + 128, 150, L + 90, 160, L - 10); ctx.closePath(); };
  P(ctx, dk('#b8925a', d), 3.5, body);
  ctx.save(); ctx.beginPath(); body(); ctx.clip(); ctx.strokeStyle = dk('#9a7444', d); ctx.lineWidth = 2.5;
  for (let i = -12; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 26, L - 10); ctx.lineTo(i * 26 + 90, L + 140); ctx.stroke(); ctx.beginPath(); ctx.moveTo(i * 26, L - 10); ctx.lineTo(i * 26 - 90, L + 140); ctx.stroke(); }
  ctx.restore();
  // em bé: chăn hoa + mũ len (không lộ mặt)
  if (o.em !== false) {
    const sh = (o.khoc ?? 0) * Math.sin(t * 40) * 3;
    ctx.save(); ctx.translate(sh, 0);
    const mound = () => { ctx.moveTo(-110, L - 6); ctx.bezierCurveTo(-90, L - 58, 70, L - 60, 120, L - 6); ctx.closePath(); };
    ctx.save(); ctx.beginPath(); mound(); ctx.clip(); vaiHoa(k, -130, L - 70, 260, 70, d); ctx.restore(); P(ctx, null, 3, mound);
    P(ctx, dk('#d8b8c0', d), 3, () => ctx.arc(-96, L - 36, 26, Math.PI * 0.95, Math.PI * 2.1)); ctx.strokeStyle = dk('#b8909a', d); ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-96, L - 36, 8 + i * 5, Math.PI * 1.05, Math.PI * 1.9); ctx.stroke(); }
    ctx.restore();
  }
  P(ctx, dk('#8a6a3a', d), 3.5, () => ctx.ellipse(0, L - 10, 162, 18, 0, 0, TAU)); P(ctx, 'rgba(0,0,0,0)', 0, () => {});
  ctx.strokeStyle = dk('#a07c48', d); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, L - 10, 150, 12, 0, 0, Math.PI); ctx.stroke();
  ctx.restore();
  // dây đưa: buộc ở mép trái nôi
  if (o.day !== false) {
    const bx = x + Math.cos(a) * -150 - Math.sin(a) * (L + 4), by = PH.moc.y + 10 + Math.sin(a) * -150 + Math.cos(a) * (L + 4);
    ctx.strokeStyle = dk('#6a5a44', d); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, by);
    if (o.day === 'cam' && o.tay) ctx.quadraticCurveTo((bx + o.tay[0]) / 2, Math.max(by, o.tay[1]) + 30, o.tay[0], o.tay[1]);
    else ctx.quadraticCurveTo(bx - 60, by + 200, bx - 150, by + 150);
    ctx.stroke();
  }
  return rim;
}
// Góc đưa nôi theo thời gian: biên độ amp (rad).
export const dua = (k, amp = 0.06, w = 1.7) => amp * Math.sin(T(k) * w);

// ---------- GIẤY TỜ & ĐỒ VẬT CẬN CẢNH ----------
function giay(ctx, w, h, c = '#efe8d6', d = 0) {
  P(ctx, 'rgba(10,8,6,0.35)', 0, () => ctx.rect(-w / 2 + 10, -h / 2 + 12, w, h));
  P(ctx, dk(c, d), 2.5, () => ctx.rect(-w / 2, -h / 2, w, h));
  ctx.fillStyle = 'rgba(120,90,40,0.08)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(-w / 3 + (i % 3) * w / 3, -h / 3 + Math.floor(i / 3) * h / 2, w / 5, h / 7, 0, 0, TAU); ctx.fill(); }
}
function dau(ctx, x, y, r = 60, a = 0.75) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#b8302a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r - 12, 0, TAU); ctx.stroke(); ctx.fillStyle = '#b8302a'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? 9 : 22, an = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); }
const txt = (ctx, s, x, y, size, o = {}) => { ctx.fillStyle = o.color ?? '#2a2018'; ctx.font = `${o.w ?? 600} ${size}px ${o.font ?? VN}`; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(s, x, y); return ctx.measureText(s).width; };
// hl(ctx, x, y, w, h, p): vệt dạ quang vàng (p 0..1).
function hl(ctx, x, y, w, h, p) { if (p <= 0) return; ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = '#f2c84a'; ctx.fillRect(x, y, w * p, h); ctx.restore(); }

// khaiSinh(k, x, y, s, o): GIẤY KHAI SINH (tâm x, y; 620×800). o.hl 0..1 dạ quang dòng tên.
export function khaiSinh(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.02); ctx.scale(s, s);
  giay(ctx, 620, 800, '#eee6d0');
  txt(ctx, 'CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM', 0, -340, 20, { w: 800, align: 'center' });
  txt(ctx, 'Độc lập - Tự do - Hạnh phúc', 0, -312, 18, { w: 600, align: 'center' });
  txt(ctx, 'GIẤY KHAI SINH', 0, -246, 46, { w: 800, align: 'center', color: '#7a2a20' });
  const L = -270, rows = [['Họ và tên:', 'ĐỖ MINH NGUYỆT'], ['Ngày sinh:', '02 - 3 - 2001'], ['Giới tính:', 'Nữ'], ['Nơi sinh:', 'Bệnh viện thị xã'], ['Họ tên cha:', 'Đỗ Văn Thành'], ['Họ tên mẹ:', 'Lê Thị Hoà']];
  rows.forEach(([a, b], i) => {
    const yy = -160 + i * 74;
    if (i === 0) hl(ctx, L + 150, yy - 40, 390, 52, o.hl ?? 0);
    txt(ctx, a, L, yy, 24, { w: 600 });
    txt(ctx, b, L + 160, yy, i === 0 ? 40 : 30, { font: TAY, w: 400, color: '#1e2a5a' });
    ctx.strokeStyle = 'rgba(60,50,40,0.35)'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(L + 150, yy + 8); ctx.lineTo(270, yy + 8); ctx.stroke(); ctx.setLineDash([]);
  });
  txt(ctx, 'UBND PHƯỜNG', 150, 310, 20, { w: 700, align: 'center' }); dau(ctx, 150, 260, 66, 0.7);
  ctx.restore();
}
// giaPha(k, x, y, s, o): CUỐN GIA PHẢ MỞ (2 trang, 900×600, bìa vải điều). o.gach 0..1 nét mực đỏ gạch tên Nguyệt · o.them 0..1 dòng bố viết thêm (mực xanh)
// · o.hl 'giỗ' | 'nguyet' dạ quang. Trang trái: đời ông (có ngày mất, giỗ). Trang phải: đời bố.
export const GP = { w: 900, h: 600 };
export function giaPha(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(10,8,6,0.35)', 0, () => ctx.rect(-470, -300, 960, 640));
  P(ctx, '#8a2a20', 3, () => ctx.roundRect(-470, -318, 940, 636, 10));
  for (const sg of [-1, 1]) { P(ctx, '#e6dcc0', 2.5, () => { ctx.moveTo(0, -296); ctx.quadraticCurveTo(sg * 220, -312, sg * 450, -298); ctx.lineTo(sg * 450, 298); ctx.quadraticCurveTo(sg * 220, 286, 0, 298); ctx.closePath(); }); }
  const g = ctx.createLinearGradient(-40, 0, 40, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(60,40,20,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-40, -296, 80, 594);
  ctx.strokeStyle = 'rgba(120,90,50,0.25)'; ctx.lineWidth = 1.2; for (let yy = -230; yy < 280; yy += 46) for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sg * 30, yy); ctx.lineTo(sg * 430, yy); ctx.stroke(); }
  const ink = '#2a2420';
  txt(ctx, 'Đời thứ tư', -240, -250, 26, { font: TAY, w: 400, color: '#7a2a20', align: 'center' });
  txt(ctx, 'Đời thứ năm', 240, -250, 26, { font: TAY, w: 400, color: '#7a2a20', align: 'center' });
  const left = [['Đỗ Văn Tình', 'sinh Mậu Ngọ (1918)', 'mất 12 tháng Bảy · giỗ 12/7'], ['Đỗ Thị Lụa', 'sinh Canh Thân (1920)', 'mất 3 tháng Mười · giỗ 3/10'], ['Đỗ Văn Thắng', 'mất khi ba ngày tuổi', 'giỗ 4 tháng Ba']];
  left.forEach(([n, a, b], i) => { const yy = -186 + i * 138; txt(ctx, n, -420, yy, 26, { font: TAY, w: 400, color: ink }); txt(ctx, a, -420, yy + 40, 21, { font: TAY, w: 400, color: ink }); if (o.hl === 'gio') hl(ctx, -424, yy + 54, 360, 34, 1); txt(ctx, b, -420, yy + 80, 21, { font: TAY, w: 400, color: '#5a2a20' }); });
  const right = [['Đỗ Văn Thành', 'sinh Canh Tý (1960)'], ['Đỗ Văn Hải', 'sinh Nhâm Dần (1962)'], ['Đỗ Thị Hằng', 'sinh Giáp Thìn (1964)'], ['Đỗ Thị Nguyệt', 'sinh Ất Tỵ (1965)']];
  right.forEach(([n, a], i) => {
    const yy = -186 + i * 92;
    if (i === 3 && o.hl === 'nguyet') hl(ctx, 54, yy - 30, 380, 76, 1);
    txt(ctx, n, 60, yy, 27, { font: TAY, w: 400, color: ink }); txt(ctx, a, 60, yy + 34, 21, { font: TAY, w: 400, color: ink });
    if (i === 3 && (o.gach ?? 1) > 0) { const p = o.gach ?? 1; ctx.strokeStyle = '#c0281e'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(48, yy + 6); ctx.lineTo(48 + 380 * p, yy - 4 + 10 * p); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(52, yy + 30); ctx.lineTo(52 + 360 * p, yy + 22); ctx.stroke(); if (p > 0.9) { ctx.strokeStyle = 'rgba(60,30,20,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(250, yy - 2); ctx.lineTo(262, yy + 8); ctx.lineTo(276, yy - 1); ctx.stroke(); } }
  });
  if ((o.them ?? 0) > 0) {
    ctx.save(); ctx.beginPath(); ctx.rect(50, 150, 400 * o.them, 120); ctx.clip();
    txt(ctx, 'Đỗ Thị Na, con của Nguyệt', 60, 186, 25, { font: TAY, w: 400, color: '#1e3a7a' });
    txt(ctx, 'sinh 1987 · mất 9 - 1 - 1990', 60, 224, 22, { font: TAY, w: 400, color: '#1e3a7a' });
    ctx.restore();
  }
  ctx.restore();
}
// giaPhaBoc(k, x, y, s): CUỐN GIA PHẢ BỌC VẢI ĐIỀU (gấp, đặt trên bàn thờ), x, y = đáy giữa.
export function giaPhaBoc(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#e6dcc0', 2.5, () => ctx.rect(-74, -30, 148, 26)); P(ctx, '#a8281e', 3, () => { ctx.moveTo(-82, -4); ctx.lineTo(-80, -34); ctx.quadraticCurveTo(0, -46, 80, -34); ctx.lineTo(82, -4); ctx.closePath(); });
  ctx.strokeStyle = '#d8b040'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-78, -20); ctx.quadraticCurveTo(0, -30, 78, -20); ctx.stroke(); ctx.restore();
}
// hopBanh(k, x, y, s, o): HỘP BÁNH QUY SẮT tròn nhìn từ trên (r 250). o.mo 0..1 (nắp trượt sang phải) · o.lop 'chi' | 'thu' | 'ao' (lớp đang lộ trên cùng).
export function hopBanh(k, x, y, s = 1, o = {}) {
  const { ctx } = k, mo2 = o.mo ?? 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, 'rgba(10,8,6,0.4)', 0, () => ctx.arc(12, 16, 254, 0, TAU));
  P(ctx, '#b8bcc0', 3.5, () => ctx.arc(0, 0, 250, 0, TAU)); P(ctx, '#8e9498', 2, () => ctx.arc(0, 0, 234, 0, TAU));
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 232, 0, TAU); ctx.clip();
  const lop = o.lop ?? 'chi';
  if (lop === 'ao' || lop === 'giay') { aoLen(k, -10, 10, 1.25, { gap: true }); if (lop === 'giay') { ctx.save(); ctx.rotate(-0.12); P(ctx, '#e8e0c8', 2.5, () => ctx.rect(-40, -150, 200, 120)); ctx.restore(); ctx.save(); ctx.rotate(0.18); P(ctx, '#ece6d4', 2.5, () => ctx.rect(-20, -40, 210, 140)); ctx.restore(); } }
  if (lop === 'thu') {
    aoLen(k, 0, 40, 1.25, { gap: true });
    for (let i = 0; i < 6; i++) { ctx.save(); ctx.rotate(-0.25 + i * 0.07); P(ctx, i % 2 ? '#e8e0c8' : '#dcd2b4', 2.5, () => ctx.rect(-150 + i * 4, -90 - i * 6, 280, 160)); ctx.restore(); }
    P(ctx, '#e8e0c8', 2.5, () => ctx.rect(-140, -120, 280, 160)); txt(ctx, 'Chị Lê Thị Hoà', -110, -50, 26, { font: TAY, w: 400, color: '#1e3a7a' }); txt(ctx, 'Tổ dệt 3 · Nhà máy dệt', -110, -14, 20, { font: TAY, w: 400, color: '#1e3a7a' });
    P(ctx, '#c8a050', 2, () => ctx.rect(84, -110, 44, 52)); ctx.strokeStyle = 'rgba(60,40,60,0.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(80, -84, 30, 0, TAU); ctx.stroke();
    ctx.strokeStyle = '#6a4a3a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-150, -46); ctx.lineTo(150, -40); ctx.moveTo(-10, -130); ctx.lineTo(-4, 50); ctx.stroke();
  }
  if (lop === 'chi') {
    for (let i = 0; i < 7; i++) { const a = i * TAU / 7, rr = 140; const cx = Math.cos(a) * rr, cy = Math.sin(a) * rr; P(ctx, ['#c84a3a', '#3a6a9a', '#e8e0c8', '#4a8a4a', '#d8a840', '#2a2a2a', '#8a4a8a'][i], 2.5, () => ctx.ellipse(cx, cy, 44, 30, a, 0, TAU)); P(ctx, '#d8c49a', 2, () => ctx.ellipse(cx, cy, 14, 10, a, 0, TAU)); }
    ctx.strokeStyle = LINE; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-70, 10); ctx.lineTo(60, -30); ctx.moveTo(-70, -30); ctx.lineTo(60, 10); ctx.stroke(); for (const [a, b] of [[-84, 14], [-84, -34]]) { ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(a, b, 14, 10, 0, 0, TAU); ctx.stroke(); }
    for (let i = 0; i < 9; i++) P(ctx, ['#e8e4d8', '#5a4a3a', '#c8b080'][i % 3], 1.5, () => ctx.arc(-30 + (i % 3) * 30, 60 + Math.floor(i / 3) * 26, 10, 0, TAU));
  }
  ctx.restore();
  // nắp
  if (mo2 < 1) { ctx.save(); ctx.translate(mo2 * 520, -mo2 * 60); P(ctx, '#2e4e8a', 3.5, () => ctx.arc(0, 0, 252, 0, TAU)); P(ctx, '#3a5e9a', 0, () => ctx.arc(0, 0, 220, 0, TAU)); ctx.strokeStyle = '#d8c070'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 236, 0, TAU); ctx.stroke(); txt(ctx, 'BÁNH QUY BƠ', 0, 14, 40, { w: 800, color: '#e8dcb0', align: 'center' }); ctx.restore(); }
  ctx.restore();
}
// aoLen(k, x, y, s, o): ÁO LEN ĐỎ TRẺ CON (cỡ 2 tuổi, đã bạc), nhìn thẳng, rộng ~300·s. o.gap gấp gọn.
export function aoLen(k, x, y, s = 1, o = {}) {
  const { ctx } = k, c = o.d ? dk('#a8443c', o.d) : '#a8443c', c2 = '#8a3430'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const than = () => { ctx.moveTo(-80, -90); ctx.lineTo(-30, -104); ctx.quadraticCurveTo(0, -84, 30, -104); ctx.lineTo(80, -90); ctx.lineTo(o.gap ? 96 : 150, o.gap ? -40 : 30); ctx.lineTo(o.gap ? 92 : 120, o.gap ? 10 : 56); ctx.lineTo(84, 0); ctx.lineTo(84, 104); ctx.lineTo(-84, 104); ctx.lineTo(-84, 0); ctx.lineTo(o.gap ? -92 : -120, o.gap ? 10 : 56); ctx.lineTo(o.gap ? -96 : -150, o.gap ? -40 : 30); ctx.closePath(); };
  P(ctx, c, 3, than);
  ctx.save(); ctx.beginPath(); than(); ctx.clip(); ctx.strokeStyle = c2; ctx.lineWidth = 2; for (let xx = -150; xx < 150; xx += 14) for (let yy = -100; yy < 110; yy += 16) { ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 7, yy + 8); ctx.lineTo(xx + 14, yy); ctx.stroke(); } ctx.restore();
  P(ctx, c2, 2.5, () => ctx.rect(-84, 88, 168, 16)); ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -86); ctx.lineTo(0, 104); ctx.stroke();
  for (let i = 0; i < 3; i++) P(ctx, '#e8dcc0', 2, () => ctx.arc(10, -50 + i * 44, 6, 0, TAU));
  ctx.restore();
}
// thu(k, x, y, s, o): LÁ THƯ VIẾT TAY trên giấy học trò kẻ ô (560×700). o.dong [chuỗi] · o.hl chỉ số dòng dạ quang (hoặc mảng) · o.ky (chữ ký) · o.rot.
export function thu(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.02); ctx.scale(s, s);
  giay(ctx, 560, 700, '#ece6d4');
  ctx.strokeStyle = 'rgba(90,110,150,0.35)'; ctx.lineWidth = 1.2; for (let yy = -300; yy < 330; yy += 44) { ctx.beginPath(); ctx.moveTo(-260, yy); ctx.lineTo(260, yy); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(190,80,80,0.45)'; ctx.beginPath(); ctx.moveTo(-210, -340); ctx.lineTo(-210, 340); ctx.stroke();
  const hls = Array.isArray(o.hl) ? o.hl : [o.hl];
  (o.dong ?? []).forEach((l, i) => { const yy = -268 + i * 44; if (hls.includes(i)) hl(ctx, -204, yy - 30, 460, 38, 1); txt(ctx, l, -200, yy, 25, { font: TAY, w: 400, color: '#1e2a5a' }); });
  if (o.ky) txt(ctx, o.ky, 230, 300, 34, { font: TAY, w: 400, color: '#1e2a5a', align: 'right' });
  ctx.restore();
}
// phongBi(k, x, y, s, o): PHONG BÌ thư (500×300) có tem + dấu bưu điện "BIÊN HOÀ - ĐỒNG NAI". o.rot.
export function phongBi(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.04); ctx.scale(s, s);
  giay(ctx, 500, 300, '#e4dcc2');
  P(ctx, '#c8a050', 2.5, () => ctx.rect(150, -128, 76, 90)); P(ctx, '#7a9a6a', 0, () => ctx.rect(158, -120, 60, 74));
  ctx.save(); ctx.globalAlpha = 0.7; ctx.strokeStyle = '#4a3a5a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(140, -70, 58, 0, TAU); ctx.stroke(); ctx.fillStyle = '#4a3a5a'; ctx.font = `700 14px ${VN}`; ctx.textAlign = 'center'; ctx.fillText('BIÊN HOÀ', 140, -76); ctx.fillText('ĐỒNG NAI', 140, -58); ctx.fillText('2 - 2001', 140, -40); ctx.restore();
  txt(ctx, 'Kính gửi: Chị Lê Thị Hoà', -210, 20, 26, { font: TAY, w: 400, color: '#1e3a7a' });
  txt(ctx, 'Tổ dệt 3, Nhà máy dệt thị xã', -210, 62, 22, { font: TAY, w: 400, color: '#1e3a7a' });
  txt(ctx, 'Người gửi: Nguyệt', -210, 116, 22, { font: TAY, w: 400, color: '#1e3a7a' });
  ctx.restore();
}
// camDo(k, x, y, s, o): BIÊN NHẬN CẦM ĐỒ (520×340). o.hl.
export function camDo(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.05); ctx.scale(s, s);
  giay(ctx, 540, 360, '#ddd4b8');
  txt(ctx, 'HIỆU CẦM ĐỒ · BIÊN NHẬN', 0, -128, 26, { w: 800, align: 'center', color: '#5a2a20' });
  hl(ctx, -232, -94, 300, 40, o.hl ?? 0);
  txt(ctx, 'Ngày 8 - 1 - 1990', -226, -64, 28, { font: TAY, w: 400, color: '#2a2a40' });
  txt(ctx, 'Hàng cầm: 1 nhẫn vàng tròn, 1 chỉ', -226, -10, 26, { font: TAY, w: 400, color: '#2a2a40' });
  txt(ctx, 'Người cầm: Lê Thị Hoà', -226, 42, 26, { font: TAY, w: 400, color: '#2a2a40' });
  txt(ctx, 'Quá hạn 3 tháng không chuộc, hiệu được bán.', -226, 120, 18, { w: 500, color: '#5a4a3a' });
  ctx.restore();
}
// baoTu(k, x, y, s, o): GIẤY BÁO TỬ bệnh viện thị xã (600×760). o.hl 'ten' | 'gio' | 'ho' dạ quang.
export function baoTu(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.03); ctx.scale(s, s);
  giay(ctx, 600, 760, '#e8e2ce');
  txt(ctx, 'BỆNH VIỆN THỊ XÃ', -260, -320, 22, { w: 800 }); txt(ctx, 'KHOA NHI', -260, -292, 20, { w: 700 });
  txt(ctx, 'GIẤY BÁO TỬ', 0, -214, 46, { w: 800, align: 'center', color: '#3a2a20' });
  if (o.hl === 'ten') hl(ctx, -110, -156, 340, 48, 1);
  if (o.hl === 'ho') hl(ctx, -110, -156, 62, 48, 1);
  if (o.hl === 'gio') hl(ctx, -260, 2, 520, 92, 1);
  txt(ctx, 'Họ và tên:', -260, -120, 24, { w: 600 }); txt(ctx, 'ĐỖ THỊ NA', -104, -116, 38, { font: TAY, w: 400, color: '#2a2a40' });
  txt(ctx, 'Tuổi:', -260, -50, 24, { w: 600 }); txt(ctx, '2', -170, -48, 34, { font: TAY, w: 400, color: '#2a2a40' });
  txt(ctx, 'Tử vong lúc: 1 giờ 05 phút', -260, 36, 30, { font: TAY, w: 400, color: '#2a2a40' }); txt(ctx, 'ngày 9 - 1 - 1990', -260, 80, 30, { font: TAY, w: 400, color: '#2a2a40' });
  txt(ctx, 'Chẩn đoán: viêm phổi nặng', -260, 150, 26, { font: TAY, w: 400, color: '#2a2a40' });
  txt(ctx, 'Trưởng khoa', 150, 250, 20, { w: 600, align: 'center' }); dau(ctx, 150, 300, 62, 0.65);
  ctx.restore();
}
// mamMu(k, x, y, s, o): MÂM CÚNG MỤ trên bàn con (x, y = chân bàn giữa trên sàn): đĩa xôi gấc, gà luộc, 12 chén chè, bát hương, hài giấy. o.huong khói.
export function mamMu(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = T(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#6a4a30', 3, () => ctx.rect(-300, -260, 600, 26)); for (const dx of [-280, 260]) P(ctx, '#5a3e28', 3, () => ctx.rect(dx, -234, 20, 234));
  P(ctx, '#8a6a3a', 3, () => ctx.ellipse(0, -270, 280, 26, 0, 0, TAU));
  P(ctx, '#e8e6dc', 2.5, () => ctx.ellipse(-170, -282, 74, 16, 0, 0, TAU)); P(ctx, '#c8402e', 2.5, () => { ctx.moveTo(-232, -284); ctx.quadraticCurveTo(-170, -352, -108, -284); ctx.closePath(); });
  P(ctx, '#e8e6dc', 2.5, () => ctx.ellipse(170, -282, 84, 18, 0, 0, TAU)); P(ctx, '#e8b84a', 3, () => { ctx.moveTo(110, -286); ctx.bezierCurveTo(110, -340, 200, -350, 232, -300); ctx.quadraticCurveTo(240, -330, 222, -344); ctx.quadraticCurveTo(210, -334, 226, -300); ctx.lineTo(226, -286); ctx.closePath(); }); P(ctx, '#c8302a', 1.5, () => ctx.ellipse(222, -350, 7, 5, 0, 0, TAU));
  P(ctx, '#a08a5a', 2.5, () => { ctx.moveTo(-34, -280); ctx.lineTo(-28, -318); ctx.lineTo(28, -318); ctx.lineTo(34, -280); ctx.closePath(); });
  for (let i = 0; i < 3; i++) { const xx = -12 + i * 12; ctx.strokeStyle = '#8a2a1a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xx, -318); ctx.lineTo(xx - 3 + i * 3, -372); ctx.stroke(); P(ctx, '#ff8a3a', 0, () => ctx.arc(xx - 3 + i * 3, -374, 3, 0, TAU)); }
  if (o.huong !== false) for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(220,214,200,0.28)'; ctx.lineWidth = 3; ctx.beginPath(); for (let j = 0; j < 12; j++) { const yy = -380 - j * 16, xx = -14 + i * 14 + Math.sin(t * 1.4 + j * 0.6 + i) * (4 + j * 1.4); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const xx = -250 + i * 100 + r * 50 - (r ? 0 : 0), yy = -256 + r * 0; if (r === 1 && i === 5) continue; P(ctx, '#ecece4', 2, () => { ctx.moveTo(xx - 16 + (r ? 0 : 0), yy - 14 - r * 14); ctx.lineTo(xx + 16, yy - 14 - r * 14); ctx.lineTo(xx + 11, yy - r * 14); ctx.lineTo(xx - 11, yy - r * 14); ctx.closePath(); }); P(ctx, '#a8703a', 0, () => ctx.ellipse(xx, yy - 14 - r * 14, 14, 4, 0, 0, TAU)); }
  P(ctx, '#ecece4', 2, () => { ctx.moveTo(234, -270); ctx.lineTo(266, -270); ctx.lineTo(261, -256); ctx.lineTo(239, -256); ctx.closePath(); });
  for (let i = 0; i < 6; i++) P(ctx, ['#d84a6a', '#4a8ad8', '#e8c040', '#5ab05a', '#c86ad8', '#e88a3a'][i], 1.5, () => ctx.ellipse(-140 + i * 56, -238, 18, 7, 0, 0, TAU));
  ctx.restore();
}

// ---------- NGOÀI TRỜI ----------
// khuTT(k, o): KHU TẬP THỂ NHÀ MÁY DỆT nhìn từ sân: dãy nhà 4 tầng, ban công chuồng cọp, dây phơi, cây bàng, ống khói nhà máy xa.
// o.time 'dem'|'ngay' · o.sang ô cửa tầng ba (nhà tôi) sáng · o.mua.
export const TT = { ground: 900, nha: { x: 1060, y: 470 } };   // ô cửa nhà tôi (tầng ba)
export function khuTT(k, o = {}) {
  const time = o.time ?? 'dem', d = time === 'dem' ? 0.5 : 0;
  cached(k, `khutt190|${time}`, () => {
    const { ctx } = k, W = 1920;
    const g = ctx.createLinearGradient(0, -300, 0, 700); g.addColorStop(0, time === 'dem' ? '#0a0e18' : '#a8b8c0'); g.addColorStop(1, time === 'dem' ? '#1c2232' : '#e4dcc4'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1000);
    // ống khói nhà máy + mái xưởng xa
    P(ctx, dk('#5a5550', d), 0, () => ctx.rect(-300, 560, W + 600, 140)); P(ctx, dk('#6a6460', d), 2, () => { for (let x = -300; x < W + 300; x += 160) { ctx.moveTo(x, 560); ctx.lineTo(x + 80, 500); ctx.lineTo(x + 160, 560); } });
    P(ctx, dk('#6a5a50', d), 2.5, () => { ctx.moveTo(1700, 600); ctx.lineTo(1716, 120); ctx.lineTo(1764, 120); ctx.lineTo(1780, 600); ctx.closePath(); }); ctx.fillStyle = dk('#c8b8a8', d); ctx.fillRect(1716, 170, 48, 14); ctx.fillRect(1716, 240, 48, 14);
    ctx.fillStyle = time === 'dem' ? 'rgba(140,140,150,0.25)' : 'rgba(220,220,220,0.5)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(1760 + i * 50, 100 - i * 26, 60 + i * 10, 28, 0, 0, TAU); ctx.fill(); }
    // dãy nhà 4 tầng
    const x0 = 140, x1 = 1600, top = 170;
    P(ctx, dk('#c8c0a8', d), 3, () => ctx.rect(x0, top, x1 - x0, TT.ground - top)); P(ctx, dk('#8a8270', d), 3, () => ctx.rect(x0 - 20, top - 20, x1 - x0 + 40, 26));
    ctx.fillStyle = 'rgba(80,70,50,0.18)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(x0 + R(k, i + 90) * (x1 - x0), top + R(k, i + 91) * 600, 40, 120, 0, 0, TAU); ctx.fill(); }
    for (let f = 0; f < 4; f++) {
      const yb = TT.ground - 20 - f * 180;
      P(ctx, dk('#9a9280', d), 2.5, () => ctx.rect(x0, yb - 8, x1 - x0, 14));
      for (let c = 0; c < 8; c++) {
        const cx = x0 + 60 + c * 182, wy = yb - 150;
        const nha = f === 2 && c === 5;
        const lit = time === 'dem' ? (nha ? !!o.sang : R(k, f * 11 + c + 120) > 0.7) : false;
        P(ctx, lit ? '#e8c078' : dk(time === 'dem' ? '#1a1e26' : '#4a5254', d * 0.4), 2.5, () => ctx.rect(cx, wy, 90, 110));
        ctx.strokeStyle = dk('#2a2a2a', d); ctx.lineWidth = 3; for (let b = 1; b < 5; b++) { ctx.beginPath(); ctx.moveTo(cx + b * 18, wy); ctx.lineTo(cx + b * 18, wy + 110); ctx.stroke(); }
        // chuồng cọp (khung sắt ban công)
        ctx.strokeStyle = dk('#3a3a36', d); ctx.lineWidth = 3; ctx.strokeRect(cx - 14, wy - 14, 118, 140); for (let b = 0; b < 7; b++) { ctx.beginPath(); ctx.moveTo(cx - 14 + b * 20, wy - 14); ctx.lineTo(cx - 14 + b * 20, wy + 126); ctx.stroke(); }
        if (R(k, f * 13 + c + 200) > 0.55) { ctx.strokeStyle = dk('#6a6a60', d); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - 14, wy + 20); ctx.lineTo(cx + 104, wy + 20); ctx.stroke(); P(ctx, dk(['#8a5a5a', '#5a7a8a', '#c8c0a0'][c % 3], d), 1.5, () => ctx.rect(cx + 10 + (c % 3) * 20, wy + 20, 26, 44)); }
      }
    }
    // cầu thang lộ thiên
    P(ctx, dk('#a8a090', d), 2.5, () => ctx.rect(x1 - 10, top + 20, 120, TT.ground - top - 20)); for (let f = 0; f < 4; f++) { ctx.strokeStyle = dk('#5a5448', d); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x1, TT.ground - f * 180); ctx.lineTo(x1 + 110, TT.ground - f * 180 - 160); ctx.stroke(); }
    // sân + cây bàng
    P(ctx, dk('#7a7466', d), 0, () => ctx.rect(-300, TT.ground, W + 600, 900));
    P(ctx, dk('#4a3828', d), 3, () => { ctx.moveTo(300, TT.ground); ctx.lineTo(318, 520); ctx.lineTo(346, 520); ctx.lineTo(360, TT.ground); ctx.closePath(); });
    for (let i = 0; i < 4; i++) P(ctx, dk(i % 2 ? '#3e5a34' : '#4a6a3c', d + 0.05), 2, () => ctx.ellipse(330 + (i - 1.5) * 130, 470 - (i % 2) * 50, 170, 60, 0, 0, TAU));
    // cột đèn đường
    P(ctx, dk('#3a3a36', d), 0, () => ctx.rect(1760, 520, 10, TT.ground - 520)); P(ctx, '#e8c890', 2, () => ctx.ellipse(1790, 520, 20, 10, 0, 0, TAU));
  });
}
// hanhLang(k, o): HÀNH LANG TẦNG BA (lộ thiên, lan can sắt) nhìn dọc; xa là nhà máy sáng đèn. o.time 'dem' · o.nam 1990 (mưa phùn) · o.mo cửa nhà tôi.
export const HL = { floor: 900, lan: 700, cua: { x0: 420, x1: 620 }, den: { x: 960, y: 140 } };
export function hanhLang(k, o = {}) {
  cached(k, `hanhlang190`, () => {
    const { ctx } = k, W = 1920;
    const g = ctx.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#080c16'); g.addColorStop(1, '#1a1e2a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1300);
    // nhà máy xa: dãy xưởng sáng đèn + ống khói
    P(ctx, '#151820', 0, () => ctx.rect(800, 540, 1400, 160)); for (let i = 0; i < 12; i++) P(ctx, '#d8b070', 0, () => ctx.rect(840 + i * 90, 580, 50, 22));
    P(ctx, '#1e2028', 2, () => { ctx.moveTo(1500, 560); ctx.lineTo(1512, 220); ctx.lineTo(1546, 220); ctx.lineTo(1558, 560); ctx.closePath(); }); P(ctx, '#c83a2a', 0, () => ctx.arc(1529, 214, 6, 0, TAU));
    // tường bên trái (căn hộ), cửa nhà tôi
    P(ctx, '#7a8478', 0, () => ctx.rect(-300, -300, 760, HL.floor + 300)); P(ctx, '#4f5e56', 0, () => ctx.rect(-300, 600, 760, HL.floor - 600));
    P(ctx, '#3e2c20', 3.5, () => ctx.rect(HL.cua.x0 - 120 - 18, 260, 218, HL.floor - 260)); P(ctx, '#6a5038', 3, () => ctx.rect(HL.cua.x0 - 120, 280, 182, HL.floor - 280));
    // trần + bóng đèn
    P(ctx, '#2a2e34', 0, () => ctx.rect(-300, -300, W + 600, 380)); ctx.strokeStyle = '#1e1a16'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(HL.den.x, 80); ctx.lineTo(HL.den.x, HL.den.y - 18); ctx.stroke(); P(ctx, '#ffe6b0', 2, () => ctx.ellipse(HL.den.x, HL.den.y, 14, 18, 0, 0, TAU));
    // sàn
    P(ctx, '#6a665c', 0, () => ctx.rect(-300, HL.floor, W + 600, 900)); ctx.strokeStyle = '#5a564c'; ctx.lineWidth = 2; for (let y = HL.floor + 40; y < 1700; y += 60) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
    // lan can sắt bên phải hành lang
    ctx.strokeStyle = '#2a2a28'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(460, HL.lan); ctx.lineTo(W + 300, HL.lan); ctx.stroke(); ctx.lineWidth = 4; for (let x = 480; x < W + 300; x += 40) { ctx.beginPath(); ctx.moveTo(x, HL.lan); ctx.lineTo(x, HL.floor); ctx.stroke(); }
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(460, HL.lan + 100); ctx.lineTo(W + 300, HL.lan + 100); ctx.stroke();
    P(ctx, '#8a8678', 2.5, () => ctx.rect(460, HL.floor - 6, W, 16));
  });
  if (o.mua) { const { ctx } = k, t = T(k); ctx.strokeStyle = 'rgba(200,210,220,0.22)'; ctx.lineWidth = 2; for (let i = 0; i < 70; i++) { const x = 500 + (R(k, i + 600) * 1500 + t * 40) % 1500, y = (R(k, i + 601) * 900 + t * 700) % 900; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 24); ctx.stroke(); } }
}
export const HL_DEN = (a = 1) => ({ x: HL.den.x, y: HL.den.y + 60, r: 900 * a, warm: 0.7 });
// beNa(k, x, y, s): ĐỨA BÉ GÁI MẶC ÁO LEN ĐỎ ÚP MẶT VÀO VAI người bế (chỉ thấy gáy, tóc, lưng áo). x, y = tay người bế.
export function beNa(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  P(ctx, dk('#a8443c', d), 3, () => { ctx.moveTo(-46, 10); ctx.bezierCurveTo(-56, -50, -20, -86, 10, -84); ctx.bezierCurveTo(44, -80, 58, -40, 50, 14); ctx.quadraticCurveTo(0, 30, -46, 10); ctx.closePath(); });
  ctx.strokeStyle = dk('#8a3430', d); ctx.lineWidth = 2; for (let yy = -70; yy < 10; yy += 14) { ctx.beginPath(); ctx.moveTo(-40, yy); ctx.quadraticCurveTo(0, yy + 6, 44, yy); ctx.stroke(); }
  P(ctx, dk('#1e1610', d), 3, () => ctx.arc(8, -112, 32, 0, TAU)); P(ctx, dk('#2a2018', d), 0, () => ctx.arc(14, -118, 22, Math.PI * 1.1, Math.PI * 1.9));
  P(ctx, dk('#ecc4a0', d), 2.5, () => ctx.ellipse(36, -100, 8, 11, 0, 0, TAU));
  P(ctx, dk('#a8443c', d), 2.5, () => { ctx.moveTo(30, -40); ctx.quadraticCurveTo(70, -20, 64, 18); ctx.lineTo(48, 18); ctx.quadraticCurveTo(50, -10, 24, -24); ctx.closePath(); });
  ctx.restore();
}
// congNM(k, o): CỔNG NHÀ MÁY DỆT đêm 1990: cổng sắt, bốt bảo vệ sáng đèn, biển tên, tường rào, xưởng + ống khói phía sau.
export const NM = { ground: 900, cong: 1000, bot: 1420 };
export function congNM(k) {
  cached(k, 'congnm190', () => {
    const { ctx } = k, W = 1920;
    const g = ctx.createLinearGradient(0, -300, 0, 700); g.addColorStop(0, '#070a12'); g.addColorStop(1, '#161c28'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1000);
    P(ctx, '#1a1c22', 0, () => ctx.rect(-300, 420, W + 600, 300)); for (let i = 0; i < 16; i++) P(ctx, i % 3 ? '#c8a060' : '#1a1c22', 0, () => ctx.rect(-200 + i * 140, 470, 70, 30));
    P(ctx, '#20222a', 2, () => { ctx.moveTo(300, 440); ctx.lineTo(316, 60); ctx.lineTo(360, 60); ctx.lineTo(376, 440); ctx.closePath(); });
    // tường rào
    P(ctx, '#8a8476', 3, () => ctx.rect(-300, 640, NM.cong - 240 + 300, 260)); P(ctx, '#8a8476', 3, () => ctx.rect(NM.cong + 240, 640, W + 300 - NM.cong - 240, 260));
    ctx.strokeStyle = '#6a6458'; ctx.lineWidth = 2; for (let x = -300; x < W + 300; x += 60) if (Math.abs(x - NM.cong) > 240) { ctx.beginPath(); ctx.moveTo(x, 640); ctx.lineTo(x, 900); ctx.stroke(); }
    // trụ cổng + biển
    for (const dx of [-260, 240]) P(ctx, '#9a9484', 3, () => ctx.rect(NM.cong + dx, 500, 40, 400));
    P(ctx, '#2a4a6a', 3, () => ctx.rect(NM.cong - 300, 430, 620, 80)); ctx.fillStyle = '#e8dcb0'; ctx.font = `800 40px ${VN}`; ctx.textAlign = 'center'; ctx.fillText('NHÀ MÁY DỆT', NM.cong + 10, 486);
    // cổng sắt đóng
    ctx.strokeStyle = '#2a2a28'; ctx.lineWidth = 7; ctx.strokeRect(NM.cong - 220, 600, 460, 300); ctx.lineWidth = 5; for (let x = NM.cong - 200; x < NM.cong + 240; x += 32) { ctx.beginPath(); ctx.moveTo(x, 600); ctx.lineTo(x, 900); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(NM.cong - 220, 700); ctx.lineTo(NM.cong + 240, 700); ctx.stroke();
    // bốt bảo vệ
    const b = NM.bot; P(ctx, '#a8a290', 3, () => ctx.rect(b - 120, 600, 240, 300)); P(ctx, '#6a5a4a', 3, () => ctx.rect(b - 140, 580, 280, 26)); P(ctx, '#e8c88a', 3, () => ctx.rect(b - 80, 660, 160, 100));
    // mặt đường
    P(ctx, '#3a3a38', 0, () => ctx.rect(-300, NM.ground, W + 600, 900));
  });
}
export const NM_DEN = (a = 1) => [{ x: NM.bot, y: 700, r: 520 * a, warm: 0.9 }, { x: NM.cong, y: 470, r: 900 * a }];
// vienNhi(k, o): HÀNH LANG KHOA NHI bệnh viện thị xã 1990: tường quét vôi, chân tường sơn xanh, ghế băng gỗ, đồng hồ (1:05), biển "KHOA NHI", bóng đèn.
export const VN_ = { floor: 900, ghe: { x: 860, y: 900 }, dh: { x: 1380, y: 330 }, den: { x: 960, y: 120 } };
export function vienNhi(k, o = {}) {
  cached(k, 'vien190', () => {
    const { ctx } = k, W = 1920;
    P(ctx, '#c8c8b4', 0, () => ctx.rect(-300, -300, W + 600, VN_.floor + 300)); P(ctx, '#5a8070', 0, () => ctx.rect(-300, 560, W + 600, VN_.floor - 560));
    ctx.strokeStyle = '#3e5a50'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-300, 560); ctx.lineTo(W + 300, 560); ctx.stroke();
    for (const x of [200, 1640]) { P(ctx, '#4a3a2a', 3, () => ctx.rect(x - 110, 260, 220, VN_.floor - 260)); P(ctx, '#d8d4c4', 2.5, () => ctx.rect(x - 90, 290, 180, 150)); }
    P(ctx, '#e8e4d4', 2.5, () => ctx.rect(1520, 180, 240, 60)); ctx.fillStyle = '#7a2a20'; ctx.font = `800 34px ${VN}`; ctx.textAlign = 'center'; ctx.fillText('KHOA NHI', 1640, 224);
    P(ctx, '#2a2e34', 0, () => ctx.rect(-300, -300, W + 600, 340)); ctx.strokeStyle = '#1e1a16'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(VN_.den.x, 40); ctx.lineTo(VN_.den.x, VN_.den.y - 18); ctx.stroke(); P(ctx, '#fff0c8', 2, () => ctx.ellipse(VN_.den.x, VN_.den.y, 14, 18, 0, 0, TAU));
    P(ctx, '#8a8a80', 0, () => ctx.rect(-300, VN_.floor, W + 600, 900)); ctx.strokeStyle = '#7a7a70'; ctx.lineWidth = 2; for (let x = -300; x < W + 300; x += 90) { ctx.beginPath(); ctx.moveTo(x, VN_.floor); ctx.lineTo(x + (x - 960) * 0.7, 1700); ctx.stroke(); }
    // ghế băng
    const g = VN_.ghe; P(ctx, '#7a5432', 3, () => ctx.rect(g.x - 260, g.y - 150, 520, 22)); P(ctx, '#6a4a2e', 3, () => ctx.rect(g.x - 260, g.y - 260, 520, 18)); for (const dx of [-240, 220]) P(ctx, '#5a3e24', 3, () => ctx.rect(g.x + dx, g.y - 270, 20, 270));
  });
  dongHo(k, VN_.dh.x, VN_.dh.y, 1, o.gio ?? [1, 5], { d: 0.05 });
}
// hieuCD(k): DÃY PHỐ CHỢ ĐÊM 1990, hiệu cầm đồ cửa lùa gỗ, khe sáng, biển "CẦM ĐỒ". HCD.cua = cửa đang hé.
export const HCD = { ground: 900, cua: 1000 };
export function hieuCD(k) {
  cached(k, 'hcd190', () => {
    const { ctx } = k, W = 1920;
    ctx.fillStyle = '#080a12'; ctx.fillRect(-300, -300, W + 600, 1000);
    for (const [x0, w, c] of [[-300, 700, '#6a6458'], [400, 1200, '#7a7266'], [1600, 700, '#625c52']]) P(ctx, c, 3, () => ctx.rect(x0, 200, w, HCD.ground - 200));
    P(ctx, '#3a3430', 3, () => ctx.rect(-300, 180, W + 600, 30));
    P(ctx, '#e8dcb0', 3, () => ctx.rect(HCD.cua - 220, 260, 440, 80)); ctx.fillStyle = '#7a2a20'; ctx.font = `800 52px ${VN}`; ctx.textAlign = 'center'; ctx.fillText('CẦM ĐỒ', HCD.cua, 320);
    for (let i = 0; i < 10; i++) { const x = HCD.cua - 300 + i * 60; P(ctx, '#5a4030', 2.5, () => ctx.rect(x, 380, 60, HCD.ground - 380)); }
    P(ctx, '#e8c078', 0, () => ctx.rect(HCD.cua + 2, 384, 34, HCD.ground - 388));
    P(ctx, '#2e2c2a', 0, () => ctx.rect(-300, HCD.ground, W + 600, 900));
  });
}
export const HCD_DEN = (a = 1) => ({ x: HCD.cua + 20, y: 640, r: 520 * a, warm: 1 });
