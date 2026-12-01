// Hình chương 2 "Chiếc khăn thứ hai mươi" (s12–s17) + chương 3 "Không ai đứng đó cả" (s18–s20).
// Truyện 01 Chuyện Ma Phố Sương. Lời ở video.js; dùng chung: chung.js; sổ tay API: channel/pho-suong-so-tay-ve.md.
import {
  nguoi, bust, KHUE, DANG, KHANH, PAL, FONT, BA_THUC, HIEN, BAO_VE, L,
  after, before, black, zoom, glow, lerp, ho, nha17, phongThuc, THUC, phongOngTu, OT, mat,
} from './chung.js';
import { hoDem, HO, khanLen, mimosa, xeBong, taiHien, fogBand, grade, tag, quote, chuong, phoDoc } from '/channel/pho-suong-canh.js';

// ---------- hàm phụ của chương ----------
// Cận mặt trên nền bối cảnh phóng to (như mat() trong chung.js) nhưng cho vẽ thêm đồ (extra) TRƯỚC grade.
function can(k, bg, P, o = {}, extra) {
  zoom(k, o.fx ?? 960, o.fy ?? 520, o.z ?? 1.7, bg);
  k.ctx.fillStyle = 'rgba(8,10,14,0.45)'; k.ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
  bust(k, o.x ?? 960, o.y ?? 470, o.s ?? 470, { ...P, pose: o.pose ?? 'stand', face: o.face ?? 'calm', turn: o.turn ?? 0.25, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, tilt: o.tilt, light: o.light ?? L.lamp });
  if (extra) extra();
  grade(k, o.grade ?? 'warm', o.lights ?? [], { vig: 0.65 });
}
// Hai cánh cổng sắt nhà 17 (giữa hai trụ 840–1080). open 0..1 (mở vào trong sân).
function congSat(k, open = 0) {
  const { ctx } = k, w = 120 * (1 - 0.72 * open), top = 826, bot = 966;
  ctx.save(); ctx.strokeStyle = '#1a1e20'; ctx.lineWidth = 5;
  for (const [x0, dir] of [[840, 1], [1080, -1]]) {
    const x1 = x0 + dir * w, lift = 10 * open;
    ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x1, top - lift); ctx.moveTo(x0, bot); ctx.lineTo(x1, bot - lift * 0.4); ctx.moveTo(x0, (top + bot) / 2); ctx.lineTo(x1, (top + bot) / 2 - lift * 0.7); ctx.stroke();
    for (let i = 0; i <= 8; i++) { const u = i / 8, x = x0 + dir * w * u; ctx.beginPath(); ctx.moveTo(x, top - lift * u - 14); ctx.lineTo(x, bot - lift * 0.4 * u); ctx.stroke(); ctx.fillStyle = '#1a1e20'; ctx.beginPath(); ctx.moveTo(x - 5, top - lift * u - 12); ctx.lineTo(x, top - lift * u - 26); ctx.lineTo(x + 5, top - lift * u - 12); ctx.fill(); }
  }
  ctx.restore();
}
// Xe Cub dựng ban ngày (bóng xám, không người, không đèn).
const cubDung = (k, x, y = 1040, s = 0.95) => xeBong(k, x, y, s, { dir: -1, rider: false, light: false, color: '#2c3134', dist: 0 });
// Ba người đứng ngoài cổng nhà 17 (ban ngày). khanh: tuỳ chọn thêm cho anh Khánh.
function bonNguoiCong(k, khanh = {}, khue = {}, dang = {}) {
  cubDung(k, 1660);
  nguoi(k, 560, 1040, 462, { ...KHUE, turn: 0.45, pose: 'watch', face: 'calm', light: L.day, ...khue });
  nguoi(k, 720, 1046, 448, { ...DANG, turn: 0.4, pose: 'stand', face: 'nervous', light: L.day, ...dang });
  nguoi(k, 1290, 1030, 620, { ...KHANH, turn: -0.4, pose: 'hold', face: 'calm', light: L.day, ...khanh });
}
// Bà Thục đặt khăn lên ghế đá bờ hồ (đêm). p 0..1 = khăn từ tay xuống mặt ghế.
function datKhan(k, p, o = {}) {
  nguoi(k, 860, 975, 480, { ...BA_THUC, turn: 0.5, pose: p < 1 ? 'hold' : 'stand', lean: 6 * Math.sin(Math.PI * Math.min(1, p * 1.2)), face: o.face ?? 'calm', talk: o.talk ?? 0, light: L.lampR, ...(o.thuc ?? {}) });
  khanLen(k, lerp(880, 1060, p), lerp(700, 808, p), lerp(0.42, 0.55, p), { mode: 'folded', rot: lerp(0.2, 0, p) });
}
// Bàn tay già vuốt khăn (cận): tay áo màu rượu chát + bàn tay.
function tayVuot(k, x, y) {
  const { ctx } = k;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#6e2a34'; ctx.lineWidth = 86; ctx.beginPath(); ctx.moveTo(x + 70, y + 30); ctx.lineTo(x + 230, y + 220); ctx.stroke();
  ctx.strokeStyle = '#4e1c24'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + 30, y + 10); ctx.lineTo(x + 100, y + 60); ctx.stroke();
  ctx.fillStyle = BA_THUC.skin; ctx.beginPath(); ctx.ellipse(x, y, 62, 34, -0.25, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(x - 62 - i * 2, y - 18 + i * 13, 26, 9, -0.15, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = 'rgba(120,70,50,0.45)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x - 40, y - 12 + i * 13); ctx.lineTo(x - 70, y - 10 + i * 13); ctx.stroke(); }
  ctx.restore();
}
// Ấm trà nghiêng rót (trong tay bà Thục) + dòng nước xuống chén. p = độ hiện của dòng trà.
function amTra(k, x, y, p) {
  const { ctx } = k;
  ctx.fillStyle = '#efe8dc'; for (const cx of [1060, 1124]) { ctx.beginPath(); ctx.moveTo(cx - 18, 742); ctx.lineTo(cx + 18, 742); ctx.lineTo(cx + 13, 760); ctx.lineTo(cx - 13, 760); ctx.fill(); }
  if (p > 0) { ctx.save(); ctx.globalAlpha = 0.75 * p; ctx.strokeStyle = '#b8803a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 64, y - 14); ctx.quadraticCurveTo(x - 100, y + 10, 1124, 744); ctx.stroke(); ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35);
  ctx.fillStyle = '#d8d0c0'; ctx.beginPath(); ctx.ellipse(0, 0, 38, 28, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-30, -2); ctx.lineTo(-64, -18); ctx.lineTo(-60, -10); ctx.lineTo(-30, 10); ctx.fill();
  ctx.fillStyle = '#3a5a6a'; ctx.fillRect(-36, -2, 72, 6); ctx.fillStyle = '#c8c0b0'; ctx.fillRect(-10, -36, 20, 10);
  ctx.strokeStyle = '#c8c0b0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(40, 0, 16, -1.2, 1.2); ctx.stroke();
  ctx.restore();
}
// Cổng ký túc xá nữ sinh (chiều, sương): toà nhà, hai trụ gạch, cổng sắt khoá xích, biển tên.
function kyTucXa(k) {
  const { ctx } = k;
  phoDoc(k, { time: 'mist' });
  ctx.fillStyle = '#b8b2a4'; ctx.fillRect(470, 170, 980, 740); ctx.fillStyle = '#8a3a2a'; ctx.fillRect(450, 150, 1020, 34);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const x = 520 + c * 104, y = 220 + r * 150; ctx.fillStyle = '#3e4a4e'; ctx.fillRect(x, y, 56, 84); ctx.fillStyle = '#4e6a58'; ctx.fillRect(x - 10, y, 10, 84); ctx.fillRect(x + 56, y, 10, 84); }
  ctx.fillStyle = '#3a3e3c'; ctx.fillRect(-50, 900, k.W + 100, 200);
  ctx.fillStyle = '#9a9488'; ctx.fillRect(-50, 890, k.W + 100, 14);
  for (const px of [610, 1250]) { ctx.fillStyle = '#8a5a44'; ctx.fillRect(px, 420, 64, 490); ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let y = 436; y < 900; y += 26) ctx.fillRect(px, y, 64, 3); ctx.fillStyle = '#6a4434'; ctx.fillRect(px - 8, 404, 80, 20); }
  ctx.fillStyle = '#2f5560'; ctx.fillRect(680, 418, 566, 70); ctx.strokeStyle = '#efe7d6'; ctx.lineWidth = 3; ctx.strokeRect(688, 426, 550, 54);
  k.text('KÝ TÚC XÁ NỮ SINH', 963, 453, { size: 36, font: FONT.sans, weight: 700, color: '#efe7d6' });
  ctx.strokeStyle = '#16191a'; ctx.lineWidth = 6; ctx.beginPath(); for (const y of [540, 720, 896]) { ctx.moveTo(674, y); ctx.lineTo(1250, y); } ctx.stroke();
  for (let x = 690; x < 1250; x += 28) { ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x, 896); ctx.stroke(); }
  ctx.strokeStyle = '#6a6a70'; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(930 + i * 12, 700 + (i % 2) * 6, 9, 6, 0.4, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = '#4a4a4e'; ctx.fillRect(990, 708, 34, 40); ctx.strokeStyle = '#4a4a4e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(1007, 708, 12, Math.PI, 0); ctx.stroke();
  fogBand(k, 760, 0.4, '#c9d3d4', 4, 12); fogBand(k, 980, 0.3, '#c9d3d4', 8, 18);
  grade(k, 'mist', []);
}
// Sổ trực cổng (cận): giấy kẻ dòng, chữ viết tay. p = tiến độ dòng cuối.
function soTruc(k, p) {
  const { ctx } = k;
  ctx.fillStyle = '#2a1e16'; ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
  for (let i = 0; i < 12; i++) { ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-100, i * 96, k.W + 200, 3); }
  ctx.save(); ctx.translate(960, 540); ctx.rotate(-0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = '#efe6cf'; ctx.fillRect(-560, -330, 1120, 660); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(60,80,120,0.3)'; ctx.lineWidth = 2; for (let y = -200; y < 320; y += 90) { ctx.beginPath(); ctx.moveTo(-520, y); ctx.lineTo(520, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(180,60,50,0.4)'; ctx.beginPath(); ctx.moveTo(-380, -320); ctx.lineTo(-380, 320); ctx.stroke();
  k.text('SỔ TRỰC CỔNG · NGÀY 20/12/1997', 0, -262, { size: 30, font: FONT.mono, weight: 500, color: '#5a2a1a' });
  const hw = { size: 38, font: FONT.serif, weight: 'italic 500', color: '#2c3e5a', align: 'left' };
  k.text('18:00', -500, -150, hw); k.text('Nhận ca. Sân, cổng bình thường.', -350, -150, hw);
  k.text('21:30', -500, -60, hw); k.text('Điểm danh các phòng: đủ.', -350, -60, hw);
  k.text('22:00', -500, 30, { ...hw, fx: 'write', p: Math.min(1, p * 3) });
  k.text('khoá cổng — không ai ra ngoài', -350, 30, { ...hw, fx: 'write', p: Math.max(0, p * 1.5 - 0.5) });
  ctx.restore();
}
// Chòi gác bãi xe ven hồ (ban ngày).
function choiGac(k) {
  const { ctx } = k;
  ctx.fillStyle = '#c8c0a8'; ctx.fillRect(170, 640, 290, 320); ctx.fillStyle = '#5a4a3a'; ctx.beginPath(); ctx.moveTo(140, 650); ctx.lineTo(315, 560); ctx.lineTo(490, 650); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2e3a40'; ctx.fillRect(200, 690, 140, 100); ctx.strokeStyle = '#efe6d0'; ctx.lineWidth = 6; ctx.strokeRect(200, 690, 140, 100);
  ctx.fillStyle = '#4a3a2a'; ctx.fillRect(370, 700, 70, 260);
  ctx.fillStyle = '#2f5560'; ctx.fillRect(210, 600, 210, 40); k.text('GIỮ XE', 315, 620, { size: 26, font: FONT.sans, weight: 700, color: '#efe7d6' });
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(315, 965, 190, 14, 0, 0, Math.PI * 2); ctx.fill();
}
// Cuốn sổ bìa đỏ của Khuê mở ra: trang trái cành mimosa ép, trang phải 3 dòng viết dần, gạch chân "Cành mimosa".
function soKhue(k) {
  const { ctx } = k;
  ctx.fillStyle = '#3a2418'; ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
  for (let i = 0; i < 14; i++) { ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(-100, i * 80 + 20, k.W + 200, 4); }
  glow(ctx, 520, 200, 900, 'rgba(255,214,150,0.22)');
  ctx.save(); ctx.translate(960, 545); ctx.rotate(-0.02);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 28; ctx.fillStyle = '#a3322e'; ctx.fillRect(-620, -350, 1240, 700); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#efe6cf'; ctx.fillRect(-596, -330, 586, 660); ctx.fillRect(10, -330, 586, 660);
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-30, -330, 60, 660);
  ctx.strokeStyle = 'rgba(60,80,120,0.25)'; ctx.lineWidth = 2; for (let y = -230; y < 320; y += 64) { ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(570, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-570, y); ctx.lineTo(-40, y); ctx.stroke(); }
  k.text('Chiếc khăn thứ 20', -300, -262, { size: 40, font: FONT.serif, weight: 'italic 600', color: '#2c3e5a' });
  mimosa(k, -330, 250, 1.55, { rot: 0.35, n: 16 });
  ctx.fillStyle = 'rgba(240,230,200,0.6)'; ctx.fillRect(-380, 150, 110, 26);
  const hw = { size: 36, font: FONT.serif, weight: 'italic 500', color: '#2c3e5a', align: 'left', maxWidth: 520, fx: 'write' };
  k.text('Khăn để lúc 9 giờ.', 50, -170, { ...hw, p: k.at(k.cue('b', 2.4), 1.4, 'linear') });
  k.text('Khăn ướt sương → nằm ngoài trời lâu.', 50, -42, { ...hw, p: k.at(k.cue('b', 4.6), 2.2, 'linear') });
  const r = k.text('Cành mimosa.', 50, 86, { ...hw, p: k.at(k.cue('b', 8.0), 1.2, 'linear') });
  const u = k.at(k.cue('b', 9.6), 0.7, 'linear'), u2 = k.at(k.cue('b', 10.3), 0.6, 'linear');
  ctx.strokeStyle = PAL.clue; ctx.lineCap = 'round'; ctx.lineWidth = 5;
  if (u > 0) { ctx.beginPath(); ctx.moveTo(46, 112); ctx.lineTo(46 + (r?.w ?? 230) * u, 110); ctx.stroke(); }
  if (u2 > 0) { ctx.beginPath(); ctx.moveTo(52, 124); ctx.lineTo(52 + (r?.w ?? 230) * u2, 123); ctx.stroke(); }
  ctx.restore();
}
// Khăn trắng chườm trán ông Tư + hơi ấm bốc lên.
function khanChuom(k) {
  const { ctx } = k, t = k.t;
  ctx.save(); ctx.translate(OT.head.x + 14, OT.head.y - 78); ctx.rotate(-0.2);
  ctx.fillStyle = '#efe9df'; ctx.beginPath(); ctx.roundRect(-84, -22, 168, 44, 12); ctx.fill();
  ctx.fillStyle = 'rgba(120,140,160,0.25)'; ctx.fillRect(-84, -4, 168, 4); ctx.fillRect(-84, 10, 168, 3);
  ctx.globalAlpha = 0.22; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const x = -40 + i * 40, ph = t * 1.6 + i; ctx.beginPath(); ctx.moveTo(x, -26); ctx.quadraticCurveTo(x + Math.sin(ph) * 14, -60, x - 4, -96); ctx.stroke(); }
  ctx.restore();
}

// ================= CHƯƠNG 2: CHIẾC KHĂN THỨ HAI MƯƠI =================
export const s12 = {
  draw(k) {
    if (before(k, 'c')) {
      const open = k.at(k.cue('b', 1), 2.2, 'inOut');
      nha17(k, {}, () => {
        if (after(k, 'b')) nguoi(k, 960, 966, 500, { ...BA_THUC, turn: 0.15, pose: 'stand', face: 'calm', look: 0.5, light: L.day });
        congSat(k, open);
        bonNguoiCong(k, { look: after(k, 'b') ? -0.5 : 0 }, { turn: after(k, 'b') ? 0.55 : 0.45 }, { face: after(k, 'b') ? 'nervous' : 'calm' });
        khanLen(k, 1290, 655, 0.5, { mode: 'draped' });
      });
      chuong(k, 2, 'Chiếc khăn thứ hai mươi');
      tag(k, 'DỐC MIMOSA · 9 GIỜ SÁNG CHỦ NHẬT', k.cue('a', 3.3));
      return;
    }
    // c: bà nhìn chiếc khăn rất lâu, rồi áp nó lên má
    const lift = k.at(k.cue('c', 3.6), 1.4, 'inOut');
    can(k, () => nha17(k), BA_THUC, {
      face: lift > 0.5 ? 'sad' : 'calm', pose: lift > 0.5 ? 'cover' : 'stand', turn: 0.2, tilt: lerp(0, -8, lift),
      lookY: lerp(0.75, 0.05, lift), look: -0.1, tears: 0.1 + 0.5 * k.at(k.cue('c', 5), 3), light: L.day, s: 460, y: 460, grade: 'mist',
    }, () => khanLen(k, lerp(960, 820, lift), lerp(1010, 770, lift), 1.7, { mode: 'folded', rot: lerp(0, -0.5, lift), wet: true }));
  },
  sfx: [['wind', 'a', 0.25], ['creak', ['b', 1], 0.4]],
};

export const s13 = {
  draw(k) {
    if (before(k, 'b')) {
      can(k, () => nha17(k), BA_THUC, { face: 'calm', talk: 0.55, turn: 0.15, look: 0.2, tears: 0.25, light: L.day, s: 440, y: 440, grade: 'mist' },
        () => khanLen(k, 880, 960, 1.5, { mode: 'folded', rot: -0.15, wet: true }));
      quote(k, '"Năm nay là chiếc thứ hai mươi."', k.cue('a', 2.2));
      return;
    }
    if (before(k, 'c')) {
      const { ctx } = k;
      black(k, '#1a1612'); glow(ctx, 700, 300, 900, 'rgba(220,230,235,0.18)');
      const s = lerp(3.0, 3.5, k.at('b', 9, 'linear'));
      k.group({ x: 960 - 60 * (s - 3), y: 540, s }, () => {
        khanLen(k, 0, 0, 1, { mode: 'folded', wet: true });
        const p = k.at(k.cue('b', 1.5), 1);
        k.text('H', 62, -6, { size: 32, font: FONT.serif, weight: 800, color: '#efe6d2', fx: 'fade', p });
        k.text('1997', 62, 20, { size: 15, font: FONT.mono, weight: 500, color: '#efe6d2', fx: 'fade', p: k.at(k.cue('b', 3.2), 1) });
        ctx.fillStyle = 'rgba(230,240,250,0.8)'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc(30 + k.rand(i + 500) * 70, -30 + k.rand(i + 501) * 60, 1.2 + k.rand(i + 502) * 1.6, 0, Math.PI * 2); ctx.fill(); }
      });
      grade(k, 'mist', [], { vig: 0.7 });
      return;
    }
    // c: tối qua 21:00, bà đặt khăn lên ghế đá
    ho(k, {}, () => datKhan(k, k.at(k.cue('c', 1.2), 2, 'inOut')));
    tag(k, '21:00 · 20.12.1997', 'c');
  },
  sfx: [['drip', ['b', 1.5], 0.3], ['wind', 'c', 0.3]],
};

export const s14 = {
  draw(k) {
    if (before(k, 'b')) {
      phongThuc(k, {}, () => {
        nguoi(k, 760, 955, 600, { ...KHANH, sit: true, turn: 0.45, pose: 'stand', face: 'calm', light: L.lamp });
        nguoi(k, 340, 1010, 440, { ...DANG, turn: 0.5, pose: 'stand', face: 'nervous', look: 0.4, light: L.lamp });
        nguoi(k, 1290, 975, 540, { ...BA_THUC, turn: -0.45, pose: 'hold', face: 'calm', talk: after(k, 'a', 5) ? 0.4 : 0, light: L.lamp });
        amTra(k, 1250, 650, k.at(k.cue('a', 1.5), 0.6) * (1 - k.at(k.cue('a', 5), 0.6)));
        nguoi(k, 1720, 1012, 456, { ...KHUE, turn: -0.5, pose: 'watch', face: 'calm', light: L.lamp });
      });
      tag(k, 'NHÀ SỐ 17 · DỐC MIMOSA', 'a');
      return;
    }
    if (before(k, 'c')) {
      // HỒI ỨC 1977 — Hiền ôm bó mimosa đi trong sương. Không vẽ tai nạn: cô tan dần vào sương.
      const x = lerp(240, 820, k.at('b', 14, 'linear')), fade = 1 - k.at(k.cue('c', -3.2), 2.6);
      ho(k, {}, () => {
        const { ctx } = k;
        for (const dx of [0, 46]) glow(ctx, 1780 + dx, 905, 70, 'rgba(255,240,200,0.45)');
        nguoi(k, x, 962, 560, { ...HIEN, turn: 0.5, pose: 'hold', walk: x / 9, face: 'calm', light: L.lampR, alpha: fade });
        fogBand(k, 880, 0.55, '#9fb0b6', 11, 16);
      });
      taiHien(k, 0.9);
      k.ctx.save(); k.ctx.globalAlpha = fade;
      for (let i = 0; i < 5; i++) mimosa(k, x + 8, 640, 0.42, { rot: -0.55 + i * 0.27, n: 10 });
      k.ctx.fillStyle = '#c8b89a'; k.ctx.beginPath(); k.ctx.moveTo(x - 14, 604); k.ctx.lineTo(x + 30, 604); k.ctx.lineTo(x + 8, 652); k.ctx.fill();
      k.ctx.restore();
      tag(k, 'ĐÊM 20.12.1977', 'b');
      return;
    }
    // c: ghế đá dưới cột đèn, trống không
    zoom(k, HO.bench.x + 40, 760, lerp(1.15, 1.35, k.at('c', 8, 'linear')), () => ho(k, {}, () => fogBand(k, 820, 0.4, '#9fb0b6', 13, 10)));
    quote(k, 'Chỗ người ta tìm thấy nó.', k.cue('c', 1.5), { color: PAL.cold });
  },
  sfx: [['whoosh', 'b', 0.3], ['wind', 'c', 0.3]],
};

export const s15 = {
  draw(k) {
    if (before(k, 'b')) {
      // HỒI ỨC 1977 — bà Thục (48 tuổi) cầm khăn đỏ đứng đợi ở cổng trong sương
      nha17(k, { dark: true }, () => {
        nguoi(k, 960, 966, 520, { ...BA_THUC, hairColor: '#4a4440', turn: 0.2, pose: 'hold', face: 'nervous', look: 0.4, lookY: 0.1, light: L.night });
        congSat(k, 0.8);
        fogBand(k, 900, 0.5, '#9fb0b6', 12, 9); fogBand(k, 1000, 0.4, '#9fb0b6', 14, 13);
      });
      taiHien(k, 0.9);
      khanLen(k, 962, 652, 0.5, { mode: 'draped' });
      tag(k, 'ĐÊM 20.12.1977', 'a');
      quote(k, '"Con bé sợ lạnh lắm."', k.cue('a', 0.6), { until: 'b' });
      return;
    }
    if (before(k, 'c')) {
      zoom(k, 1000, 760, 1.4, () => ho(k, {}, () => datKhan(k, k.at(k.cue('b', 1), 2, 'inOut'), { face: 'sad', talk: after(k, 'b', 5) ? 0.25 : 0 })));
      tag(k, 'MỖI ĐÊM 20.12', 'b');
      const yr = 1978 + Math.floor(18 * k.at(k.cue('b', 1.5), 8, 'linear'));
      k.text(String(yr), k.W - 90, 78, { size: 34, font: FONT.mono, weight: 500, align: 'right', color: PAL.paper, outline: 'rgba(0,0,0,0.6)', outlineWidth: 6, fx: 'fade', p: k.at(k.cue('b', 1), 0.8) });
      quote(k, '"Con quàng vào mà về."', k.cue('b', 5));
      return;
    }
    // c: bình minh — khăn không còn, trên ghế một cành mimosa
    const z = lerp(1.0, 1.25, k.at('c', 12, 'linear'));
    zoom(k, HO.bench.x, 800, z, () => ho(k, { time: 'dawn' }, () => {
      nguoi(k, 560, 985, 500, { ...BA_THUC, turn: 0.55, pose: 'stand', face: 'smile', tears: 0.3, light: L.day });
      mimosa(k, 1200, 822, 0.55, { rot: -1.48, n: 12 });
    }));
    quote(k, '"Con bé thích hoa ấy nhất."', k.cue('c', 6.5));
  },
  sfx: [['wind', 'a', 0.3], ['chime', 'c', 0.3]],
};

export const s16 = {
  draw(k) {
    if (before(k, 'b')) { zoom(k, lerp(1360, 1420, k.at('a', 9, 'linear')), 470, lerp(1.7, 1.95, k.at('a', 9, 'linear')), () => phongThuc(k)); return; }
    if (before(k, 'c')) {
      mat(k, KHUE, { bg: 'thuc', face: 'think', turn: 0.35, look: 0.35 + 0.18 * Math.sin(k.t * 0.9), lookY: -0.25, light: L.lamp, s: 470, y: 470, fx: 1300 });
      return;
    }
    zoom(k, THUC.vase.x, 470, lerp(2.7, 3.0, k.at('c', 6, 'linear')), () => phongThuc(k));
    quote(k, 'Mười chín cành.', k.cue('c', 0.3), { color: PAL.amber, size: 64 });
  },
  sfx: [['stinger', 'c', 0.3]],
};

export const s17 = {
  draw(k) {
    if (before(k, 'b')) {
      can(k, () => phongThuc(k), BA_THUC, { face: 'smile', tears: 0.35, turn: 0.2, tilt: -5, lookY: 0.45, talk: before(k, 'a', 6) ? 0.45 : 0, light: L.lamp, s: 440, y: 400 }, () => {
        khanLen(k, 960, 965, 1.6, { mode: 'long' });
        tayVuot(k, 900 + 150 * Math.sin(k.t * 1.1), 948);
      });
      quote(k, '"Năm nay nó không lấy. Nó mang trả lại."', k.cue('a', 3.5), { y: 1010, size: 46 });
      return;
    }
    if (before(k, 'c')) { mat(k, DANG, { bg: 'thuc', face: 'nervous', turn: 0.35, look: 0.5, lookY: 0.1, light: L.lamp, s: 480 }); return; }
    mat(k, KHANH, { bg: 'thuc', pose: { l: 'hold', r: 'cup' }, face: 'nervous', turn: 0.15, look: -0.2, lookY: 0.5, light: L.lamp, s: 330, y: 360 });
  },
  sfx: [['heartbeat', 'c', 0.25]],
};

// ================= CHƯƠNG 3: KHÔNG AI ĐỨNG ĐÓ CẢ =================
export const s18 = {
  draw(k) {
    if (before(k, 'b')) {
      nha17(k, {}, () => {
        congSat(k, 0);
        cubDung(k, 1680);
        nguoi(k, 560, 1046, 448, { ...DANG, turn: 0.45, face: 'nervous', look: 0.3, light: L.day });
        nguoi(k, 770, 1040, 462, { ...KHUE, turn: 0.4, pose: 'watch', face: 'think', light: L.day });
        nguoi(k, 1200, 1060, 680, { ...KHANH, turn: -0.4, pose: 'present', face: 'determined', talk: 0.75, light: L.day });
      });
      chuong(k, 3, 'Không ai đứng đó cả');
      quote(k, '"Phải có người lấy chiếc khăn. Người đó có thật."', k.cue('a', 3.4));
      return;
    }
    if (before(k, 'c')) {
      if (before(k, 'b', 4.5)) { kyTucXa(k); tag(k, 'CHIỀU CHỦ NHẬT 21.12', 'b'); return; }
      soTruc(k, k.at(k.cue('b', 5), 3, 'linear'));
      grade(k, 'warm', [], { vig: 0.6 });
      return;
    }
    if (before(k, 'c', 7)) {
      ho(k, { time: 'day' }, () => {
        choiGac(k);
        for (const x of [1560, 1760]) xeBong(k, x, 1010, 0.7, { dir: -1, rider: false, light: false, color: '#3a4042', dist: 0 });
        const bacNoi = after(k, 'c', 3.5);
        nguoi(k, 600, 975, 560, { ...BAO_VE, turn: 0.4, pose: bacNoi ? 'point' : 'stand', face: bacNoi ? 'think' : 'calm', talk: bacNoi ? 0.6 : 0, light: L.day });
        nguoi(k, 1010, 990, 630, { ...KHANH, turn: -0.4, pose: 'hold', hold: 'notebook', face: 'calm', talk: bacNoi ? 0 : 0.6, light: L.day });
      });
      tag(k, 'BÃI GIỮ XE VEN HỒ', 'c');
      return;
    }
    can(k, () => hoDem(k, { time: 'day' }), BAO_VE, { face: 'think', talk: before(k, 'end', -0.3) ? 0.6 : 0, turn: 0.3, look: -0.2, light: L.day, s: 470, grade: 'mist' });
    quote(k, '"Không thấy ai đứng đó cả."', k.cue('end', -2.6), { color: PAL.cold });
  },
  sfx: [['click', ['b', 4.6], 0.35], ['wind', 'c', 0.25]],
};

export const s19 = {
  draw(k) {
    if (before(k, 'b')) {
      const t0 = k.cue('a', 2.2), env = k.at(t0, 0.3) * (1 - k.at(t0 + 1.6, 0.6));
      phongThuc(k, {}, () => {
        nguoi(k, 760, 955, 600, { ...KHANH, sit: true, turn: 0.45, pose: 'stand', face: 'calm', talk: before(k, 'a', 2) ? 0.5 : 0, light: L.lamp });
        nguoi(k, 1260, 975, 540, { ...BA_THUC, turn: -0.4 + 0.3 * env * Math.sin((k.t - t0) * 7), pose: 'stand', face: 'calm', talk: after(k, 'a', 4) ? 0.35 : 0, light: L.lamp });
        nguoi(k, 1720, 1012, 456, { ...KHUE, turn: -0.5, pose: 'write', face: 'think', light: L.lamp });
      });
      quote(k, '"Tôi chưa kể với ai."', k.cue('a', 3.4));
      return;
    }
    if (before(k, 'c')) { zoom(k, 1100, 520, lerp(1.0, 1.08, k.at('b', 12, 'linear')), () => soKhue(k)); grade(k, 'warm', [], { vig: 0.6 }); return; }
    // c: câu hỏi cho người xem
    zoom(k, HO.bench.x, 760, lerp(1.1, 1.25, k.at('c', 14, 'linear')), () => ho(k, {}, () => {
      khanLen(k, HO.bench.x - 20, 808, 0.55, { mode: 'folded', wet: true });
      fogBand(k, 840, 0.45, '#9fb0b6', 15, 8);
    }));
    k.text('Một cô gái nghịch ngợm?', 560, 230, { size: 60, font: FONT.serif, weight: 'italic 600', color: PAL.paper, fx: 'fade', p: k.at(k.cue('c', 3.6), 0.9), outline: 'rgba(0,0,0,0.7)', outlineWidth: 8 });
    k.text('Hay là Hiền?', 1400, 330, { size: 66, font: FONT.serif, weight: 'italic 700', color: PAL.cold, fx: 'fade', p: k.at(k.cue('c', 5.6), 1.2), outline: 'rgba(0,0,0,0.7)', outlineWidth: 8 });
  },
  sfx: [['snap', ['b', 9.6], 0.3], ['wind', 'c', 0.3], ['heartbeat', ['c', 5.6], 0.25]],
};

export const s20 = {
  draw(k) {
    if (before(k, 'b')) {
      // Đăng nằm chiếu dưới chân giường, mắt mở trừng trong bóng tối
      phongOngTu(k, { face: 'sleep', hour: 23.4, dark: 0.45, front: (k) => {
        const { ctx } = k;
        ctx.fillStyle = '#b89a62'; ctx.fillRect(-60, 960, 640, 160); ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 2; for (let x = -60; x < 580; x += 14) { ctx.beginPath(); ctx.moveTo(x, 960); ctx.lineTo(x, 1100); ctx.stroke(); }
        ctx.fillStyle = '#e8e2d6'; ctx.beginPath(); ctx.ellipse(240, 990, 150, 46, -0.1, 0, Math.PI * 2); ctx.fill();
        bust(k, 250, 920, 250, { ...DANG, face: 'fear', tilt: -18, turn: 0.2, look: 0.5 + 0.25 * Math.sin(k.t * 0.7), lookY: -0.5, light: L.lampR });
        ctx.fillStyle = '#7a3a34'; ctx.beginPath(); ctx.moveTo(-60, 1010); ctx.quadraticCurveTo(200, 960, 560, 990); ctx.lineTo(580, 1100); ctx.lineTo(-60, 1100); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(60 + i * 130, 990); ctx.quadraticCurveTo(80 + i * 130, 1040, 50 + i * 130, 1100); ctx.stroke(); }
      } });
      tag(k, 'ĐÊM CHỦ NHẬT 21.12 · GÁC TIỆM ĐỒNG HỒ', 'a');
      return;
    }
    const khue = (k) => bust(k, 1110, 560, 250, { ...KHUE, turn: -0.55, face: after(k, 'c') ? 'sad' : 'calm', talk: after(k, 'c') && before(k, 'c', 2.2) ? 0.5 : 0, lookY: 0.2, light: L.lampR });
    if (before(k, 'c')) {
      phongOngTu(k, { face: 'fear', talk: 0.55, look: 0.4 * Math.sin(k.t * 1.3), lookY: -0.2, tilt: -6 + 4 * Math.sin(k.t * 0.9), hour: 23.95, front: khue }, () => khanChuom(k));
      quote(k, '"Mấy giờ rồi? Hôm nay ngày mấy?"', k.cue('b', 4.6), { color: PAL.cold });
      return;
    }
    const nham = after(k, 'c', 2.6);
    zoom(k, 900, 560, lerp(1.35, 1.5, k.at('c', 9, 'linear')), () => phongOngTu(k, { face: nham ? 'sleep' : 'sad', turn: 0.3, tilt: -9, hour: 0.05, front: khue }, () => khanChuom(k)));
    quote(k, '"Hai mươi mốt rồi ông ạ."', k.cue('c', 0.4));
  },
  sfx: [['tick', 'a', 0.3], ['wind', 'b', 0.25], ['tick', ['c', 2.6], 0.3]],
};
