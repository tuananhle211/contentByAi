// Tiền Mua Đường — bộ hình chung cho hinh-N.js tập 187. Vẽ trên thế giới ngang 1920×1080; mọi cảnh vx: 960 + chup()/mat() của
// /videos/182-phoi-ao-qua-dem/shot.js. Phụ đề cứng ở y dải hình ≈ 975–1035: vật chính đặt cao hơn.
// Năm 1994 (đêm 14/9, 15–24/10), kết 1997. Ngã ba quốc lộ: cột mốc (MOC), mương (MUONG), đống gạch vỡ (GACH), hàng xôi (XOI), đường đê bên trái.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { doll } from '/channel/nhan-gian-doll.js';
import { cached } from '/channel/nhan-gian-hd.js';
import { sanNha, SAN } from '/channel/nhan-gian-babi.js';
import { P, R, T, TAU, LINE, dk, lt, cl, lerp, ch, after, tien, noi, mix, black, kinh, tayCan, TRANG } from '/videos/182-phoi-ao-qua-dem/chung.js';

export { AMBER, COLD, PAPER, P, R, T, TAU, LINE, dk, lt, cl, lerp, ch, after, tien, noi, mix, black, kinh, tayCan, TRANG, SAN };

// ---------- NHÂN VẬT (búp bê, quần áo thường dân quê Bắc Bộ năm 1994; tháng Mười se lạnh, áo dài tay) ----------
export const TOI = { kind: 'kid', skin: '#e0b48c', hair: 'buzz', hairColor: '#1e1610', top: '#6a7a5a', topStyle: 'shirt', pants: '#34343c', shoes: '#6a5644' };          // tôi 9 tuổi
export const BONG = { kind: 'kid', skin: '#ecc4a0', hair: 'bob', hairColor: '#1e1610', top: '#c07a6a', topStyle: 'canh', print: 'flower', pants: '#3a3a44', shoes: '#8a6a5a' }; // em Bống 5 tuổi (cao ~200)
export const BA = { kind: 'old', skin: '#c99c76', hair: 'bun', hairColor: '#cfc8bc', top: '#4e4038', topStyle: 'baba', pants: '#1f1c1a', shoes: '#6a5240' };           // bà nội ~66
export const BO = { kind: 'man', skin: '#b88a62', hair: 'short', hairColor: '#1e1610', top: '#6a6e58', topStyle: 'army', pants: '#2e2c28', shoes: '#3a2e24' };          // bố ~35, áo bộ đội bạc
export const BO_GIA = { ...BO, hairColor: '#8a8580', skin: '#b08462' };                                                                                                   // bố 1997, tóc bạc nửa đầu
export const ME = { kind: 'woman', skin: '#e0b892', hair: 'bun', hairColor: '#1e1610', top: '#6a5a7a', topStyle: 'canh', pants: '#23211f', shoes: '#5a4a3a' };          // mẹ ~32
export const BA_HEN = { kind: 'old', skin: '#c49a74', hair: 'bun', hairColor: '#7a7068', top: '#5a4a3a', topStyle: 'baba', pants: '#23211f', shoes: '#c49a74', hat: 'non' }; // bà Hến bán xôi
export const ME_KHAI = { kind: 'old', skin: '#c8a07c', hair: 'bun', hairColor: '#5a524a', top: '#3e3a40', topStyle: 'baba', pants: '#1e1c1a', shoes: '#c8a07c', hat: 'khan', hatColor: '#eeeae0' }; // mẹ anh Khải, khăn tang

// ---------- TIỀN, VÀNG MÃ ----------
// tien500(k, x, y, s, o): TỜ NĂM TRĂM ĐỒNG (x, y = tâm). o.fold 'phang' (mặc định) | 'nho' (gấp nhỏ) | 'tamgiac' (gấp hình tam giác — kiểu của bố)
// · o.rot · o.wet (ướt sương: sẫm, lấm tấm) · o.d tối.
export function tien500(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0, c = dk(o.wet ? '#a8665a' : '#bc7466', d), c2 = dk('#8a4a40', d), f = o.fold ?? 'phang';
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  if (f === 'tamgiac') {
    P(ctx, c, 2.6, () => { ctx.moveTo(-60, 34); ctx.lineTo(60, 34); ctx.lineTo(0, -52); ctx.closePath(); });
    P(ctx, dk(c, 0.12), 2, () => { ctx.moveTo(-60, 34); ctx.lineTo(0, 34); ctx.lineTo(-30, -10); ctx.closePath(); });
    ctx.strokeStyle = c2; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-20, 20); ctx.lineTo(20, 20); ctx.moveTo(-10, 4); ctx.lineTo(14, 4); ctx.stroke();
    ctx.fillStyle = dk('#4a1e16', d); ctx.font = '800 22px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('500', 10, 28);
  } else {
    const w = f === 'nho' ? 90 : 150, h = f === 'nho' ? 50 : 72;
    P(ctx, c, 2.6, () => ctx.rect(-w / 2, -h / 2, w, h));
    ctx.strokeStyle = c2; ctx.lineWidth = 2; ctx.strokeRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12);
    P(ctx, dk('#d8a890', d), 0, () => ctx.ellipse(-w / 4, 0, w * 0.14, h * 0.28, 0, 0, TAU));
    ctx.fillStyle = dk('#4a1e16', d); ctx.font = `800 ${Math.round(h * 0.46)}px "Be Vietnam Pro", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('500', w * 0.2, 0);
    if (f === 'nho') { ctx.strokeStyle = 'rgba(60,20,10,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.stroke(); }
  }
  if (o.wet) { ctx.fillStyle = 'rgba(220,230,236,0.55)'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(-40 + R(k, i + 40) * 80, -20 + R(k, i + 41) * 40, 2.5, 0, TAU); ctx.fill(); } }
  ctx.restore();
}
// vangMa(k, x, y, s, o): TỜ VÀNG MÃ (giấy bản vàng in hoa văn đỏ) · o.rot · o.d.
export function vangMa(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  P(ctx, dk('#d8b040', d), 1.5, () => ctx.rect(-34, -24, 68, 48)); P(ctx, dk('#c83a2a', d), 0, () => ctx.rect(-12, -10, 24, 20)); ctx.restore();
}

// ---------- NGÃ BA QUỐC LỘ ----------
export const QL = { y0: 600, y1: 720 };                  // mặt đường quốc lộ
export const MOC = { x: 1060, y: 800 };                  // chân cột mốc (đứng trên lề, dưới mép đường)
export const MUONG = { x0: 1110, x1: 1920, y: 790 };     // mương dọc lề phải (mép trên y)
export const GACH = { x: 640, y: 905 };                  // đống gạch vỡ (chỗ tôi nấp)
export const XOI = { x: 330, y: 820 };                   // hàng xôi bà Hến
export const DE = { x: 120, y: 600 };                    // đầu đường đê bên trái
const NB_SKY = { sang: ['#a8b8c0', '#e8dcc0'], chieu: ['#9a7a5e', '#e0b07a'], dem: ['#0e1420', '#232c3e'], mua: ['#3a4048', '#6a6e70'] };
const NB_D = { sang: 0, chieu: 0.12, dem: 0.55, mua: 0.3 };
// ngaBa(k, o): o.time 'sang'|'chieu'|'dem'|'mua' · o.tien số tờ tiền rải quanh mép mương · o.vang vàng mã · o.gach (đống gạch, mặc định có) · o.xoi (hàng xôi).
export function ngaBa(k, o = {}) {
  const time = o.time ?? 'sang', d = NB_D[time];
  if (o.chiGach) return gachDong(k, d);
  cached(k, `ngaba187|${time}|${o.xoi !== false}`, () => {
    const { ctx, W } = k, sk = NB_SKY[time];
    const g = ctx.createLinearGradient(0, -300, 0, QL.y0); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, QL.y0 + 320);
    if (time === 'dem') { ctx.fillStyle = 'rgba(230,226,210,0.5)'; ctx.beginPath(); ctx.arc(1500, 140, 46, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(30,36,50,0.75)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(1300 + i * 120, 130 + (i % 2) * 30, 200, 40, 0, 0, TAU); ctx.fill(); } }
    // ruộng xa + luỹ tre
    P(ctx, dk('#7a8a52', d), 0, () => ctx.rect(-300, 520, W + 600, 90));
    P(ctx, dk('#3e4a34', d + 0.08), 0, () => { ctx.moveTo(-300, 540); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, 500 - Math.abs(Math.sin(x * 0.01)) * 40 - R(k, x + 7) * 12); ctx.lineTo(W + 300, 540); ctx.closePath(); });
    // đường đê bên trái
    P(ctx, dk('#6a7a48', d), 2.5, () => { ctx.moveTo(-300, 560); ctx.lineTo(260, 540); ctx.quadraticCurveTo(560, 560, 780, QL.y0 + 6); ctx.lineTo(-300, QL.y0 + 6); ctx.closePath(); });
    P(ctx, dk('#a8926a', d), 0, () => { ctx.moveTo(-300, 556); ctx.lineTo(260, 536); ctx.quadraticCurveTo(560, 556, 780, QL.y0); ctx.lineTo(760, QL.y0 + 4); ctx.quadraticCurveTo(560, 566, 260, 548); ctx.lineTo(-300, 568); ctx.closePath(); });
    // rặng xoan bên kia đường
    for (let i = 0; i < 7; i++) { const x = 1180 + i * 120, y = 560; P(ctx, dk('#5a4a3a', d), 2, () => ctx.rect(x - 6, y - 150, 12, 150)); P(ctx, dk(i % 2 ? '#4e6a3a' : '#5a7642', d + 0.05), 0, () => ctx.ellipse(x, y - 190, 70, 56, 0, 0, TAU)); }
    // cột điện + dây
    for (const x of [200, 1000, 1800]) P(ctx, dk('#5a5a54', d), 0, () => ctx.rect(x, 330, 8, 270)); ctx.strokeStyle = dk('#2a2a2a', d); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-300, 350); for (const x of [200, 1000, 1800]) ctx.quadraticCurveTo(x - 400, 380, x + 4, 334); ctx.stroke();
    // mặt quốc lộ
    P(ctx, dk('#4c4c4a', d), 0, () => ctx.rect(-300, QL.y0, W + 600, QL.y1 - QL.y0));
    P(ctx, dk('#8a8676', d), 0, () => ctx.rect(-300, QL.y0 - 6, W + 600, 8)); P(ctx, dk('#8a8676', d), 0, () => ctx.rect(-300, QL.y1 - 2, W + 600, 8));
    ctx.fillStyle = dk('#d8d4c4', d); for (let x = -300; x < W + 300; x += 120) ctx.fillRect(x, (QL.y0 + QL.y1) / 2 - 3, 64, 6);
    ctx.strokeStyle = 'rgba(20,20,20,0.35)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(880, QL.y1 - 26); ctx.quadraticCurveTo(1020, QL.y1 - 30, 1130, QL.y1 - 8); ctx.stroke(); // vết phanh mờ
    // đất lề + đường làng đổ ra
    P(ctx, dk('#8a7a5a', d), 0, () => ctx.rect(-300, QL.y1 + 6, W + 600, 1400));
    P(ctx, dk('#a8926e', d), 0, () => { ctx.moveTo(760, QL.y1 + 6); ctx.lineTo(980, QL.y1 + 6); ctx.lineTo(900, 1400); ctx.lineTo(380, 1400); ctx.closePath(); });
    // mương lề phải: rãnh nước + cỏ
    P(ctx, dk('#3e4a30', d), 0, () => { ctx.moveTo(MUONG.x0, MUONG.y); ctx.quadraticCurveTo(MUONG.x0 + 40, MUONG.y + 50, MUONG.x0 + 120, MUONG.y + 60); ctx.lineTo(W + 300, MUONG.y + 60); ctx.lineTo(W + 300, MUONG.y); ctx.closePath(); });
    P(ctx, dk('#4a5a5a', d), 0, () => ctx.rect(MUONG.x0 + 120, MUONG.y + 30, W + 300 - MUONG.x0, 20));
    for (let i = 0; i < 60; i++) { const x = MUONG.x0 + R(k, i + 200) * (W - MUONG.x0 + 200), y = MUONG.y + 56 + R(k, i + 201) * 30; ctx.strokeStyle = dk(i % 2 ? '#5a7a3a' : '#6a8a44', d); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y - 30); ctx.moveTo(x, y); ctx.lineTo(x + 8, y - 26); ctx.stroke(); }
    // cột mốc cây số
    const m = MOC; P(ctx, 'rgba(20,14,10,0.35)', 0, () => ctx.ellipse(m.x, m.y + 4, 46, 9, 0, 0, TAU));
    P(ctx, dk('#ecebe4', d), 3, () => { ctx.moveTo(m.x - 30, m.y); ctx.lineTo(m.x - 30, m.y - 110); ctx.quadraticCurveTo(m.x, m.y - 150, m.x + 30, m.y - 110); ctx.lineTo(m.x + 30, m.y); ctx.closePath(); });
    P(ctx, dk('#c8302a', d), 3, () => { ctx.moveTo(m.x - 30, m.y - 104); ctx.quadraticCurveTo(m.x, m.y - 150, m.x + 30, m.y - 104); ctx.closePath(); });
    ctx.fillStyle = dk('#2a2a2a', d); ctx.textAlign = 'center'; ctx.font = '800 18px "Be Vietnam Pro", sans-serif'; ctx.fillText('QL1', m.x, m.y - 74); ctx.font = '700 22px "Be Vietnam Pro", sans-serif'; ctx.fillText('236', m.x, m.y - 44);
    // hàng xôi bà Hến (mái lá trên hai cột, chõng, thúng xôi)
    if (o.xoi !== false) {
      const x = XOI.x, y = XOI.y;
      for (const dx of [-130, 130]) P(ctx, dk('#5a4030', d), 2.5, () => ctx.rect(x + dx - 7, y - 220, 14, 220));
      P(ctx, dk('#a8925e', d), 3, () => { ctx.moveTo(x - 190, y - 200); ctx.lineTo(x - 110, y - 270); ctx.lineTo(x + 110, y - 270); ctx.lineTo(x + 190, y - 200); ctx.closePath(); });
      P(ctx, dk('#8a6a3a', d), 2.5, () => ctx.rect(x - 110, y - 80, 220, 14)); for (const dx of [-96, 82]) P(ctx, dk('#6a4e30', d), 2, () => ctx.rect(x + dx, y - 66, 12, 66));
      P(ctx, dk('#b8965a', d), 2.5, () => ctx.ellipse(x - 30, y - 94, 52, 22, 0, 0, TAU)); P(ctx, dk('#4e7a34', d), 0, () => ctx.ellipse(x - 30, y - 100, 42, 12, 0, 0, TAU));
    }
  });
  const { ctx } = k, d2 = NB_D[time];
  // đống gạch vỡ (tiền cảnh, động để không cached nhầm cỡ)
  if (o.gach !== false) gachDong(k, d2);
  for (let i = 0; i < (o.vang ?? 0); i++) vangMa(k, 1140 + R(k, i + 400) * 380, 760 + R(k, i + 401) * 60, 0.55, { rot: R(k, i + 402) * 3, d: d2 });
  for (let i = 0; i < (o.tien ?? 0); i++) tien500(k, 1130 + R(k, i + 500) * 300, 770 + R(k, i + 501) * 40, 0.36, { fold: i % 3 ? 'tamgiac' : 'nho', rot: R(k, i + 502) * 3, wet: true, d: d2 });
  if (time === 'mua') { ctx.strokeStyle = 'rgba(200,210,220,0.25)'; ctx.lineWidth = 2; const t = T(k); for (let i = 0; i < 80; i++) { const x = (R(k, i + 600) * 2200 + t * 60) % 2200 - 140, y = (R(k, i + 601) * 1100 + t * 900) % 1100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 26); ctx.stroke(); } }
}
// denXe(k, u, a): VỆT ĐÈN PHA XE TẢI quét ngang ngã ba (u 0..1 tiến độ, trái → phải), a độ sáng.
export function denXe(k, u, a = 1) {
  if (u <= 0 || u >= 1) return;
  const { ctx } = k, x = -400 + u * 2700, al = a * Math.sin(u * Math.PI);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, 660, 10, x, 660, 900); g.addColorStop(0, `rgba(255,240,200,${0.55 * al})`); g.addColorStop(0.4, `rgba(255,230,180,${0.22 * al})`); g.addColorStop(1, 'rgba(255,230,180,0)');
  ctx.fillStyle = g; ctx.fillRect(x - 900, -300, 1800, 1700); ctx.restore();
}

// ---------- XE CÔNG NÔNG (nhìn nghiêng, đầu quay phải) ----------
// congNong(k, x, y, s, o): x, y = mặt đất dưới giữa xe; dài ~620·s. o.vo (đèn pha vỡ, dán băng dính) · o.gach thùng chở gạch · o.uot (đầu xe ướt, nước chảy) · o.flip · o.d.
export function congNong(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0, t = T(k);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  P(ctx, 'rgba(20,14,10,0.35)', 0, () => ctx.ellipse(0, 4, 320, 18, 0, 0, TAU));
  // thùng xe
  P(ctx, dk('#4a5a6a', d), 3, () => ctx.rect(-320, -190, 330, 120)); ctx.strokeStyle = dk('#3a4858', d); ctx.lineWidth = 3; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-320 + i * 66, -190); ctx.lineTo(-320 + i * 66, -70); ctx.stroke(); }
  if (o.gach !== false) for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) P(ctx, dk(c % 2 ? '#a8523a' : '#b85e42', d), 1.5, () => ctx.rect(-312 + c * 35 + (r % 2) * 14, -214 - r * 22 + 20, 32, 20));
  // khung + càng
  P(ctx, dk('#2e2e2e', d), 2.5, () => ctx.rect(-320, -72, 520, 18));
  // động cơ (khối máy + két nước) phía trước
  P(ctx, dk('#3a6a4a', d), 3, () => ctx.roundRect(60, -200, 170, 150, 10));
  P(ctx, dk('#2a2a2a', d), 2.5, () => ctx.rect(210, -190, 40, 130)); ctx.strokeStyle = dk('#5a5a5a', d); ctx.lineWidth = 2; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(214, -180 + i * 18); ctx.lineTo(246, -180 + i * 18); ctx.stroke(); }
  // bánh đà quay
  ctx.save(); ctx.translate(120, -120); ctx.rotate(t * 9 * (o.rung ?? 0)); P(ctx, dk('#8a8a84', d), 3, () => ctx.arc(0, 0, 50, 0, TAU)); ctx.strokeStyle = dk('#4a4a48', d); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(44, 0); ctx.moveTo(0, -44); ctx.lineTo(0, 44); ctx.stroke(); ctx.restore();
  // ống xả
  P(ctx, dk('#2a2a2a', d), 2, () => ctx.rect(150, -290, 14, 92));
  // đèn pha tròn trên đầu máy
  P(ctx, dk('#2a2a2a', d), 3, () => ctx.arc(256, -214, 24, 0, TAU));
  P(ctx, o.sang ? '#fff2c8' : dk('#d8d4c0', d), 2, () => ctx.arc(256, -214, 17, 0, TAU));
  if (o.vo) { ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(244, -226); ctx.lineTo(262, -210); ctx.lineTo(250, -198); ctx.moveTo(262, -210); ctx.lineTo(270, -222); ctx.stroke(); P(ctx, '#141414', 0, () => ctx.rect(238, -222, 40, 8)); P(ctx, '#141414', 0, () => ctx.rect(246, -208, 36, 8)); }
  // tay lái dài + ghế
  ctx.strokeStyle = LINE; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(150, -200); ctx.lineTo(10, -250); ctx.stroke(); ctx.strokeStyle = dk('#5a5a5a', d); ctx.lineWidth = 5; ctx.stroke();
  P(ctx, dk('#2a2a2a', d), 2, () => ctx.rect(-10, -270, 60, 12));
  P(ctx, dk('#5a3a2a', d), 2.5, () => ctx.rect(-10, -110, 70, 30));
  // bánh xe
  for (const [wx, r] of [[-230, 62], [-90, 62], [200, 54]]) { P(ctx, '#1a1a1a', 3, () => ctx.arc(wx, -r, r, 0, TAU)); P(ctx, dk('#8a8a84', d), 2, () => ctx.arc(wx, -r, r * 0.42, 0, TAU)); }
  if (o.uot) { ctx.fillStyle = 'rgba(190,214,226,0.7)'; for (let i = 0; i < 8; i++) { const ph = (t * 1.3 + i / 8) % 1; ctx.beginPath(); ctx.ellipse(70 + i * 24, -50 + ph * 50, 3, 5, 0, 0, TAU); ctx.fill(); } }
  ctx.restore();
}

// ---------- TRONG NHÀ: gian giữa, chõng tre làm bàn ăn, ghế đẩu, chạn bát, bóng đèn điện ----------
export const NHA = { chong: { x0: 640, x1: 1280, y: 830 }, floor: 900, chan: { x: 300, y: 900 }, den: { x: 960, y: 150 }, cua: 1620 };
// Chỗ ngồi quanh chõng (sau chõng, nhìn vào máy): bà, bố, [trống], Bống, mẹ; tôi ngồi đầu chõng bên phải, nhìn nghiêng.
export const CHO = { ba: 700, bo: 840, trong: 960, bong: 1080, me: 1210, toi: 1360 };
// nhaTrong(k, o): o.time 'toi'|'ngay' · o.mua (cửa ra hiên thấy mưa phùn).
export function nhaTrong(k, o = {}) {
  const time = o.time ?? 'toi', d = time === 'toi' ? 0.2 : 0;
  cached(k, `nha187|${time}`, () => {
    const { ctx, W } = k;
    P(ctx, dk('#c8b48a', d), 0, () => ctx.rect(-300, -300, W + 600, NHA.floor + 300));
    ctx.fillStyle = 'rgba(90,70,40,0.12)'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 700) * W, 100 + R(k, i + 701) * 600, 90, 40, 0, 0, TAU); ctx.fill(); }
    P(ctx, dk('#4a3424', d), 3, () => ctx.rect(-300, 40, W + 600, 26));
    for (const x of [520, 1480]) P(ctx, dk('#5a4030', d), 3, () => ctx.rect(x - 22, 40, 44, NHA.floor - 40));
    // cửa ra hiên (bên phải, ngoài tối)
    P(ctx, dk('#2a2018', d), 4, () => ctx.rect(NHA.cua - 130, 250, 260, NHA.floor - 250)); P(ctx, '#0c0e14', 0, () => ctx.rect(NHA.cua - 114, 266, 228, NHA.floor - 266));
    // chạn bát (bên trái): tủ gỗ có song, mấy chồng bát
    const c = NHA.chan; P(ctx, dk('#6a4a2e', d), 3, () => ctx.rect(c.x - 120, c.y - 380, 240, 380));
    for (const yy of [c.y - 300, c.y - 190]) { P(ctx, dk('#3a2a1a', d), 0, () => ctx.rect(c.x - 104, yy - 70, 208, 84)); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) P(ctx, dk('#e8e6dc', d), 1.5, () => ctx.ellipse(c.x - 66 + i * 66, yy + 4 - j * 12, 26, 8, 0, 0, TAU)); }
    ctx.strokeStyle = dk('#4a3220', d); ctx.lineWidth = 4; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(c.x - 100 + i * 34, c.y - 376); ctx.lineTo(c.x - 100 + i * 34, c.y - 110); ctx.stroke(); }
    // nền gạch đỏ
    P(ctx, dk('#9a5a40', d), 0, () => ctx.rect(-300, NHA.floor, W + 600, 900));
    ctx.strokeStyle = dk('#7a4430', d); ctx.lineWidth = 2; for (let y = NHA.floor + 40; y < 1400; y += 50) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
    // dây + bóng đèn điện
    ctx.strokeStyle = '#1e1a16'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(NHA.den.x, 66); ctx.lineTo(NHA.den.x, NHA.den.y - 20); ctx.stroke();
    P(ctx, '#fff0c0', 2, () => ctx.ellipse(NHA.den.x, NHA.den.y, 16, 20, 0, 0, TAU));
  });
  if (o.mua) { const { ctx } = k, t = T(k); ctx.save(); ctx.beginPath(); ctx.rect(NHA.cua - 114, 266, 228, NHA.floor - 266); ctx.clip(); ctx.strokeStyle = 'rgba(200,210,220,0.3)'; ctx.lineWidth = 2; for (let i = 0; i < 24; i++) { const x = NHA.cua - 120 + R(k, i + 800) * 240, y = (R(k, i + 801) * 640 + t * 500) % 640 + 266; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 18); ctx.stroke(); } ctx.restore(); }
}
export const NHA_DEN = (a = 1) => ({ x: NHA.den.x, y: NHA.den.y + 80, r: 900, warm: 0.7, a });
// chong(k, o): CHÕNG TRE + MÂM CƠM nhìn ngang (vẽ SAU người ngồi phía sau chõng). o.bat [số bát] · o.up chỉ số bát úp (vị trí CHO.trong) · o.com.
export function chong(k, o = {}) {
  const { ctx } = k, c = NHA.chong;
  P(ctx, '#b89a5a', 3, () => ctx.rect(c.x0, c.y, c.x1 - c.x0, 26)); ctx.strokeStyle = '#8a6e3a'; ctx.lineWidth = 2; for (let x = c.x0 + 20; x < c.x1; x += 22) { ctx.beginPath(); ctx.moveTo(x, c.y + 2); ctx.lineTo(x, c.y + 24); ctx.stroke(); }
  for (const x of [c.x0 + 20, c.x1 - 40]) P(ctx, '#8a6e3a', 3, () => ctx.rect(x, c.y + 26, 20, NHA.floor - c.y - 26));
  P(ctx, '#7c5a36', 3, () => ctx.ellipse(960, c.y - 4, 260, 30, 0, 0, TAU)); P(ctx, '#94704a', 0, () => ctx.ellipse(960, c.y - 8, 244, 24, 0, 0, TAU));
  P(ctx, '#e8e6dc', 2, () => ctx.ellipse(960, c.y - 22, 46, 16, 0, 0, TAU)); P(ctx, '#d8d0b0', 0, () => ctx.ellipse(960, c.y - 26, 36, 9, 0, 0, TAU)); // nồi cơm / đĩa rau
  const xs = o.xs ?? [CHO.ba, CHO.bo, CHO.trong, CHO.bong, CHO.me, CHO.toi - 120];
  xs.slice(0, o.bat ?? 5).forEach((bx, i) => {
    const x = lerp(820, 1100, (bx - 700) / 540), up = o.up && bx === CHO.trong;
    ctx.save(); ctx.translate(Math.max(760, Math.min(1160, x)), c.y - 14);
    if (up) { P(ctx, '#e8e8e0', 2, () => { ctx.moveTo(-22, 0); ctx.bezierCurveTo(-22, -26, 22, -26, 22, 0); ctx.closePath(); }); P(ctx, '#d0d0c8', 2, () => ctx.ellipse(0, -22, 9, 3, 0, 0, TAU)); ctx.strokeStyle = '#4a6a9a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-20, -6); ctx.quadraticCurveTo(0, -10, 20, -6); ctx.stroke(); }
    else { P(ctx, '#e8e8e0', 2, () => { ctx.moveTo(-22, -16); ctx.bezierCurveTo(-20, -2, 20, -2, 22, -16); ctx.closePath(); }); P(ctx, o.com ? '#f6f2e8' : '#d8d8d0', 1.5, () => ctx.ellipse(0, -16, 22, 6, 0, 0, TAU)); }
    ctx.restore();
  });
}
// gheDau(k, x, y, s, o): GHẾ ĐẨU gỗ (x, y = chân ghế trên sàn), cao ~90·s. o.d.
export function gheDau(k, x, y, s = 1, o = {}) { const { ctx } = k, d = o.d ?? 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); P(ctx, dk('#7a5232', d), 3, () => ctx.rect(-56, -92, 112, 18)); for (const dx of [-48, 36]) P(ctx, dk('#5e3e24', d), 2.5, () => ctx.rect(dx, -74, 12, 74)); ctx.restore(); }
// mamTren(k, cx, cy, s, o): MÂM CƠM NHÌN TỪ TRÊN XUỐNG (cận, đếm được bát): mâm tròn, đĩa cá, đĩa rau, bát nước mắm; o.n số bát quanh mâm ·
// o.up chỉ số bát úp (0-based) · o.com 0..1 cơm trong bát · o.d · o.dua đũa. Bát xếp theo vòng tròn từ trên-trái theo chiều kim đồng hồ.
export function mamTren(k, cx, cy, s = 1, o = {}) {
  const { ctx } = k, n = o.n ?? 5, d = o.d ?? 0;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s * 0.78);
  P(ctx, dk('#7c5a36', d), 4, () => ctx.arc(0, 0, 300, 0, TAU)); P(ctx, dk('#94704a', d), 0, () => ctx.arc(0, 0, 282, 0, TAU));
  P(ctx, dk('#e8e6dc', d), 2.5, () => ctx.arc(-50, -20, 70, 0, TAU)); P(ctx, dk('#c89a5a', d), 2, () => ctx.ellipse(-50, -20, 46, 20, 0.3, 0, TAU));        // đĩa cá
  P(ctx, dk('#e8e6dc', d), 2.5, () => ctx.arc(70, 30, 66, 0, TAU)); for (let i = 0; i < 7; i++) P(ctx, dk('#4e7a34', d), 1.5, () => ctx.ellipse(70 + (R(k, i + 60) - 0.5) * 70, 30 + (R(k, i + 61) - 0.5) * 60, 22, 7, R(k, i) * 3, 0, TAU)); // đĩa rau
  P(ctx, dk('#e8e6dc', d), 2, () => ctx.arc(20, -100, 30, 0, TAU)); P(ctx, dk('#a8702a', d), 0, () => ctx.arc(20, -100, 20, 0, TAU));                       // bát nước mắm
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 - 0.6 + i * TAU / n, r = 222, bx = Math.cos(a) * r, by = Math.sin(a) * r;
    if (o.up === i) { P(ctx, dk('#e8e8e0', d), 3, () => ctx.arc(bx, by, 52, 0, TAU)); P(ctx, dk('#d0d0c8', d), 2.5, () => ctx.arc(bx, by, 22, 0, TAU)); ctx.strokeStyle = dk('#4a6a9a', d); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, 40, 0, TAU); ctx.stroke(); P(ctx, 'rgba(200,220,230,0.6)', 0, () => ctx.arc(bx + 14, by - 30, 4, 0, TAU)); }
    else { P(ctx, dk('#e8e8e0', d), 3, () => ctx.arc(bx, by, 52, 0, TAU)); ctx.strokeStyle = dk('#4a6a9a', d); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, 46, 0, TAU); ctx.stroke(); P(ctx, (o.com ?? 0) > 0 ? dk('#f6f2e8', d) : dk('#cfcfc6', d), 0, () => ctx.arc(bx, by, 40, 0, TAU)); }
    if (o.dua) { ctx.strokeStyle = dk('#d0aa6c', d); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx - 50, by + 50); ctx.lineTo(bx + 40, by + 70); ctx.moveTo(bx - 50, by + 60); ctx.lineTo(bx + 40, by + 80); ctx.stroke(); }
  }
  ctx.restore();
}
// banhBat(k, x, y, s, o): MỘT CÁI BÁT sứ trắng viền xanh nhìn ngang (x, y = đáy). o.up úp sấp · o.com cơm đầy · o.giot giọt nước đọng · o.ca miếng cá.
export function banhBat(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.up) { P(ctx, '#eeeee8', 3, () => { ctx.moveTo(-60, 0); ctx.bezierCurveTo(-58, -50, 58, -50, 60, 0); ctx.closePath(); }); P(ctx, '#d8d8d0', 2.5, () => ctx.rect(-22, -46, 44, 12)); ctx.strokeStyle = '#4a6a9a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-54, -14); ctx.quadraticCurveTo(0, -24, 54, -14); ctx.stroke(); }
  else {
    P(ctx, '#d8d8d0', 2.5, () => ctx.rect(-22, -6, 44, 8));
    P(ctx, '#eeeee8', 3, () => { ctx.moveTo(-62, -48); ctx.bezierCurveTo(-58, -10, -26, -4, 0, -4); ctx.bezierCurveTo(26, -4, 58, -10, 62, -48); ctx.closePath(); });
    ctx.strokeStyle = '#4a6a9a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-56, -36); ctx.quadraticCurveTo(0, -26, 56, -36); ctx.stroke();
    P(ctx, '#d8d8d0', 3, () => ctx.ellipse(0, -48, 62, 14, 0, 0, TAU));
    if (o.com) { P(ctx, '#f8f4ea', 2, () => { ctx.moveTo(-56, -48); ctx.quadraticCurveTo(0, -96, 56, -48); ctx.closePath(); }); if (o.ca) P(ctx, '#c89a5a', 2, () => ctx.ellipse(10, -76, 26, 11, 0.2, 0, TAU)); }
    else P(ctx, '#bcc4c4', 0, () => ctx.ellipse(0, -46, 52, 9, 0, 0, TAU));
    if (o.giot) for (let i = 0; i < 4; i++) P(ctx, 'rgba(200,220,232,0.8)', 0, () => ctx.ellipse(-24 + i * 16, -46 + (i % 2) * 3, 3.5, 2.5, 0, 0, TAU));
  }
  ctx.restore();
}

// ---------- SÂN NHÀ (sanNha của babi: nhà ngói x 130–1330, cửa giữa x 700, hiên y 810–850, sân y ≥ 850; cổng 1600) + giếng ----------
export function sanToi(k, o = {}) { const time = o.time ?? 'day'; cached(k, `san187|${time}`, () => sanNha(k, { time, moon: o.moon, line: false })); }
// gachDong(k, d): ĐỐNG GẠCH VỠ ở mép đường (GACH) — vẽ riêng để đè lên người nấp phía sau (ngaBa({ chiGach: true })).
export function gachDong(k, d = 0) {
  const { ctx } = k;
  for (let i = 0; i < 22; i++) { const a = R(k, i + 300), b = R(k, i + 301); const x = GACH.x - 130 + a * 260, y = GACH.y - b * b * 110 + (Math.abs(a - 0.5)) * 60; P(ctx, dk(i % 3 ? '#a8523a' : '#8a3e2a', d), 1.8, () => { ctx.save(); ctx.translate(x, y); ctx.rotate((R(k, i + 302) - 0.5) * 1.2); ctx.rect(-26, -12, 52, 24); ctx.restore(); }); }
}
