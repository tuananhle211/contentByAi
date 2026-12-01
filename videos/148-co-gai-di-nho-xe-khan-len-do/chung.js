// Chuyện Ma Phố Sương · Truyện 01 "Cô Gái Đi Nhờ Xe Để Quên Chiếc Khăn Len Đỏ" — phần dùng chung cho mọi hinh-N.js.
// Agent vẽ CHỈ dùng, không sửa file này. Sổ tay API: channel/pho-suong-so-tay-ve.md.
import { nguoi, bust, LIGHT, PAL, FONT, ONG_TU, KHUE } from '/channel/pho-suong.js';
import { bietThuNgoai, BTNGOAI, hoDem, HO, grade, mimosa, sanhNhaNghi, tiemDongHo, pine } from '/channel/pho-suong-canh.js';
import { cached, vary, mix } from '/channel/nhan-gian-hd.js';
export { nguoi, bust, LIGHT, KHUE, DANG, ONG_TU, KHANH, ME_HANH, PAL, FONT } from '/channel/pho-suong.js';

// ---------- người của truyện ----------
// Bà Thục, 68 (sinh 1929): mẹ Hiền, sống một mình ở nhà số 17 dốc Mimosa, đan len. Màu chủ đạo: rượu chát. Khăn quàng xám (KHÔNG đỏ — đỏ là chiếc khăn của Hiền).
export const BA_THUC = { body: 'oldW', skin: '#ecc9ab', eyes: '#3a2a22', hair: 'bun', hairColor: '#b8b2aa', glasses: 'round', glassesColor: '#6a5a4a', layers: [{ type: 'blouse', color: '#d8cfc0' }, { type: 'cardigan', color: '#6e2a34' }], bottom: { type: 'skirt', color: '#2e2a30', len: 0.62 }, legs: '#3a3438', shoes: { type: 'loafers', color: '#2a2020' }, scarf: { color: '#7a7672' }, phase: 2.2 };
// Hiền, 17 (1960–1977): CHỈ xuất hiện trong hồi ức năm 1977 (tô taiHien) hoặc ảnh thờ. Năm 1997 không bao giờ vẽ mặt "cô gái đi nhờ xe".
export const HIEN = { body: 'woman', skin: '#f4dccb', eyes: '#4a2a22', hair: 'long', hairColor: '#1e1618', layers: [{ type: 'knit', color: '#efe8dc', neck: 'crew' }], bottom: { type: 'skirt', color: '#5a5a6a', len: 0.6 }, legs: '#e8d0bc', shoes: { type: 'loafers', color: '#3a2a22' }, phase: 3.3 };
// Bác bảo vệ bãi xe ven hồ (~60): áo khoác kaki, mũ lưỡi trai.
export const BAO_VE = { body: 'old', skin: '#d9b08c', eyes: '#3a2a22', hair: 'short', hairColor: '#6a6460', stubble: true, layers: [{ type: 'shirt', color: '#c8bfa8' }, { type: 'coat', color: '#6a6248', len: 'thigh' }], bottom: { type: 'slacks', color: '#3a3a34' }, shoes: { type: 'boots', color: '#2a241e' }, hat: { type: 'cap', color: '#3a4038', band: '#3a4038' }, phase: 4.4 };
// Chú Bảy giữ kho lưu trữ công an (~62): hói, kính vuông, áo len xám xanh.
export const CHU_BAY = { body: 'old', skin: '#e2bc98', eyes: '#3a2a22', hair: 'bald', hairColor: '#8a8680', glasses: 'square', layers: [{ type: 'shirt', color: '#e0dccf' }, { type: 'cardigan', color: '#4e5a52' }], bottom: { type: 'slacks', color: '#34343a' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 5.5 };

// ---------- tiện ích ----------
export const L = LIGHT;
export const after = (k, c, off = 0) => k.t > k.cue(c, off);
export const before = (k, c, off = 0) => k.t < k.cue(c, off);
export const black = (k, c = '#07090c') => { k.ctx.fillStyle = c; k.ctx.fillRect(-200, -200, k.W + 400, k.H + 400); };
export const zoom = (k, cx, cy, s, fn) => k.group({ x: cx, y: cy, s }, () => k.group({ x: -cx, y: -cy }, fn));
export function glow(ctx, x, y, r, color) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
export const lerp = (a, b, t) => a + (b - a) * t;
export const HO_LIGHT = [{ x: HO.lamp.x, y: HO.lamp.y, r: 260 }];

// ---------- bối cảnh chung của truyện ----------
// Bờ hồ đêm (nơi ghế đá, cột đèn). fn vẽ người/đồ. o.time 'night'|'dawn'|'day'; o.flash (hồi ức: gọi taiHien SAU khi gọi ho, rồi vẽ lại chi tiết màu).
export function ho(k, o = {}, fn) {
  hoDem(k, { time: o.time ?? 'night', lamp: o.lamp });
  if (fn) fn();
  grade(k, (o.time ?? 'night') === 'night' ? 'night' : 'mist', (o.time ?? 'night') === 'day' ? [] : HO_LIGHT, { vig: o.vig });
}
// Cây mimosa lớn cạnh cổng nhà 17 (tán xám xanh, chùm hoa vàng).
function mimosaTree(k, x, y, h, night) {
  cached(k, `mimtree|${x}|${night}|${k.W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = night ? '#1c1814' : '#4a3a2a'; ctx.beginPath(); ctx.moveTo(x - 16, y); ctx.quadraticCurveTo(x - 6, y - h * 0.4, x - 30, y - h * 0.62); ctx.lineTo(x - 18, y - h * 0.64); ctx.quadraticCurveTo(x + 10, y - h * 0.4, x + 16, y); ctx.fill();
    for (let i = 0; i < 70; i++) { const a = k.rand(i + 900) * Math.PI * 2, r = Math.sqrt(k.rand(i + 901)) * h * 0.36, cx = x - 10 + Math.cos(a) * r * 1.3, cy = y - h * 0.74 + Math.sin(a) * r * 0.8; ctx.fillStyle = night ? vary('#1e2a24', (k.rand(i) - 0.5) * 0.3) : vary('#7e9a86', (k.rand(i) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(cx, cy, 46, 26, k.rand(i + 7), 0, Math.PI * 2); ctx.fill(); }
    for (let i = 0; i < 160; i++) { const a = k.rand(i + 1900) * Math.PI * 2, r = Math.sqrt(k.rand(i + 1901)) * h * 0.38, cx = x - 10 + Math.cos(a) * r * 1.3, cy = y - h * 0.74 + Math.sin(a) * r * 0.8; ctx.fillStyle = night ? vary('#7a6a2a', (k.rand(i + 3) - 0.5) * 0.3) : vary('#f2c230', (k.rand(i + 3) - 0.5) * 0.25); ctx.beginPath(); ctx.arc(cx, cy, 7 + k.rand(i + 5) * 5, 0, Math.PI * 2); ctx.fill(); }
  });
}
// Nhà số 17 dốc Mimosa nhìn từ ngoài cổng. o.dark (đêm, nhà tắt đèn) | mặc định ban ngày sương nhẹ. Người đứng ngoài cổng: yChân = BTNGOAI.duong (1030).
export const NHA17 = { gate: { x: 960, y: 1030 }, tree: { x: 560, y: 990 } };
export function nha17(k, o = {}, fn) {
  bietThuNgoai(k, { so: '17', dark: !!o.dark, time: o.dark ? undefined : 'dusk' });
  mimosaTree(k, NHA17.tree.x, NHA17.tree.y, 620, !!o.dark);
  if (fn) fn();
  grade(k, o.dark ? 'night' : 'mist', o.dark ? [] : [{ x: BTNGOAI.lamp.x, y: BTNGOAI.lamp.y, r: 220 }], { vig: o.vig });
}
// Phòng khách nhỏ nhà bà Thục: kệ gỗ có ảnh thờ Hiền + bình gốm cắm cành mimosa khô; giỏ len; cửa sổ ren.
// o.vase = số cành mimosa khô trong bình (mặc định 19), o.fresh = thêm cành tươi (cành thứ 20), o.night (đèn bàn, cửa sổ tối).
export const THUC = { ground: 960, ke: { x: 1400, y: 470 }, photo: { x: 1300, y: 400 }, vase: { x: 1500, y: 560 }, lamp: { x: 520, y: 420 }, chair: { x: 760, y: 960 } };
export function phongThuc(k, o = {}, fn) {
  const W = k.W, night = !!o.night;
  cached(k, `thuc|${night}|${W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = night ? '#3a2e28' : '#6e5c4a'; ctx.fillRect(-50, -50, W + 100, 700);
    ctx.fillStyle = 'rgba(255,240,210,0.05)'; for (let x = 20; x < W; x += 54) ctx.fillRect(x, 0, 2, 620);
    ctx.fillStyle = night ? '#2a1e18' : '#4a3426'; ctx.fillRect(-50, 600, W + 100, 500); ctx.fillStyle = '#20160f'; ctx.fillRect(-50, 596, W + 100, 8);
    for (let x = 0; x < W; x += 60) { ctx.fillStyle = vary(night ? '#2e2018' : '#5a3e2a', (k.rand(x) - 0.5) * 0.12); ctx.fillRect(x, 940, 58, 160); }
    // cửa sổ có rèm ren, sương ngoài
    ctx.fillStyle = night ? '#0e1824' : '#c8d2d0'; ctx.fillRect(160, 150, 320, 380);
    for (let i = 0; i < 3; i++) pine(ctx, 210 + i * 110, 530, 240, night ? '#0a1214' : '#8a9e9a', i + 70, k);
    ctx.fillStyle = 'rgba(240,236,226,0.55)'; for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(160 + i * 320, 140); ctx.quadraticCurveTo(160 + i * 320 + (i ? -110 : 110), 330, 160 + i * 320 + (i ? -60 : 60), 540); ctx.lineTo(160 + i * 320, 540); ctx.fill(); }
    ctx.strokeStyle = '#e8e0d0'; ctx.lineWidth = 12; ctx.strokeRect(160, 150, 320, 380);
    // kệ gỗ treo tường
    ctx.fillStyle = '#4a2e1e'; ctx.fillRect(1180, 590, 440, 18); ctx.fillRect(1190, 330, 420, 14); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(1180, 608, 440, 8);
    // ghế bành + bàn nhỏ + giỏ len
    ctx.fillStyle = '#5a3438'; ctx.beginPath(); ctx.roundRect(600, 700, 320, 200, 36); ctx.fill(); ctx.fillStyle = '#6a3e42'; ctx.beginPath(); ctx.roundRect(620, 600, 280, 150, 40); ctx.fill();
    ctx.fillStyle = '#3a2418'; ctx.fillRect(1000, 760, 200, 20); ctx.fillRect(1020, 780, 14, 160); ctx.fillRect(1166, 780, 14, 160);
    ctx.fillStyle = '#8a6a3a'; ctx.beginPath(); ctx.ellipse(1100, 900, 90, 40, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#b3262a'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(1070 + i * 30, 880 - (i % 2) * 8, 22, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1060, 860); ctx.lineTo(1140, 820); ctx.moveTo(1080, 862); ctx.lineTo(1150, 830); ctx.stroke();
  });
  const { ctx } = k;
  // ảnh thờ Hiền (đen trắng) + bát hương nhỏ
  const ph = THUC.photo; ctx.fillStyle = '#2a1c14'; ctx.fillRect(ph.x - 70, ph.y - 90, 140, 180); ctx.fillStyle = '#c9a24a'; ctx.fillRect(ph.x - 62, ph.y - 82, 124, 164);
  ctx.save(); ctx.beginPath(); ctx.rect(ph.x - 54, ph.y - 74, 108, 148); ctx.clip(); ctx.fillStyle = '#7a7a7a'; ctx.fillRect(ph.x - 54, ph.y - 74, 108, 148);
  bust(k, ph.x, ph.y - 14, 74, { ...HIEN, face: 'smile', turn: 0.1, light: LIGHT.day });
  ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(ph.x - 54, ph.y - 74, 108, 148); ctx.globalCompositeOperation = 'source-over'; ctx.restore();
  ctx.fillStyle = '#d8d0c0'; ctx.beginPath(); ctx.moveTo(ph.x - 24, 560); ctx.lineTo(ph.x + 24, 560); ctx.quadraticCurveTo(ph.x + 20, 590, ph.x, 590); ctx.quadraticCurveTo(ph.x - 20, 590, ph.x - 24, 560); ctx.fill();
  // bình gốm + cành mimosa khô (o.vase cành) + cành tươi
  const v = THUC.vase, n = o.vase ?? 19;
  for (let i = 0; i < n; i++) mimosa(k, v.x + (k.rand(i + 77) - 0.5) * 30, v.y - 10, 0.55 + k.rand(i + 78) * 0.15, { dry: true, rot: -0.7 + (i / Math.max(1, n - 1)) * 1.4, n: 6 });
  if (o.fresh) mimosa(k, v.x, v.y - 12, 0.75, { rot: 0.05, n: 14 });
  ctx.fillStyle = '#3a5a6a'; ctx.beginPath(); ctx.moveTo(v.x - 30, v.y - 16); ctx.lineTo(v.x + 30, v.y - 16); ctx.quadraticCurveTo(v.x + 46, v.y + 20, v.x + 26, v.y + 34); ctx.lineTo(v.x - 26, v.y + 34); ctx.quadraticCurveTo(v.x - 46, v.y + 20, v.x - 30, v.y - 16); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(v.x - 18, v.y - 8, 6, 34);
  // đèn bàn
  ctx.fillStyle = '#c9a24a'; ctx.fillRect(THUC.lamp.x - 4, THUC.lamp.y, 8, 120); ctx.fillStyle = '#e8d6b0'; ctx.beginPath(); ctx.moveTo(THUC.lamp.x - 50, THUC.lamp.y); ctx.lineTo(THUC.lamp.x + 50, THUC.lamp.y); ctx.lineTo(THUC.lamp.x + 30, THUC.lamp.y - 60); ctx.lineTo(THUC.lamp.x - 30, THUC.lamp.y - 60); ctx.fill();
  glow(ctx, THUC.lamp.x, THUC.lamp.y - 20, night ? 260 : 160, 'rgba(255,214,150,0.5)');
  if (fn) fn();
  grade(k, 'warm', [{ x: THUC.lamp.x, y: THUC.lamp.y - 20, r: 300 }], { vig: o.vig });
}
// Phòng ngủ ông Tư trên gác tiệm đồng hồ: trần dốc, cửa sổ sương, đồng hồ treo tường, bàn thuốc, giường.
// Ông Tư nửa nằm nửa ngồi tựa gối (vẽ sẵn). o.face, o.talk, o.look, o.tilt, o.tears của ông; o.lamp (đèn ngủ, mặc định true).
// fn() vẽ người khác (sau ông Tư, trước chăn); o.front(k) vẽ thứ ở trước chăn (vd Khuê ngồi mép giường, cái hộp gỗ).
export const OT = { head: { x: 760, y: 470 }, bed: { x: 900, y: 760 }, lamp: { x: 1330, y: 520 }, side: { x: 1220, y: 960 } };
export function phongOngTu(k, o = {}, fn) {
  const W = k.W;
  cached(k, `ongtu|${W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#4a3a2e'; ctx.fillRect(-50, -50, W + 100, 1200);
    ctx.fillStyle = '#3a2c22'; ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(W + 50, -50); ctx.lineTo(W + 50, 120); ctx.lineTo(-50, 300); ctx.fill();
    for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(i * 380, -50); ctx.lineTo(i * 380 + 60, 260 - i * 30); ctx.stroke(); }
    ctx.fillStyle = '#0e1822'; ctx.fillRect(1500, 260, 220, 280); for (let i = 0; i < 2; i++) pine(ctx, 1550 + i * 100, 540, 200, '#0a1214', i + 90, k);
    ctx.fillStyle = 'rgba(160,180,200,0.2)'; ctx.fillRect(1500, 420, 220, 120); ctx.strokeStyle = '#2a1c14'; ctx.lineWidth = 12; ctx.strokeRect(1500, 260, 220, 280); ctx.beginPath(); ctx.moveTo(1610, 260); ctx.lineTo(1610, 540); ctx.stroke();
    ctx.fillStyle = '#2e2018'; ctx.fillRect(-50, 900, W + 100, 200);
    // đầu giường gỗ + gối
    ctx.fillStyle = '#5a3a24'; ctx.beginPath(); ctx.roundRect(480, 300, 120, 640, 20); ctx.fill();
    ctx.fillStyle = '#e8e2d6'; ctx.beginPath(); ctx.ellipse(680, 600, 140, 70, -0.2, 0, Math.PI * 2); ctx.fill();
    // bàn đầu giường: bình thuốc, ấm, cốc
    ctx.fillStyle = '#4a2e1c'; ctx.fillRect(1180, 640, 260, 18); ctx.fillRect(1200, 658, 14, 300); ctx.fillRect(1406, 658, 14, 300);
    ctx.fillStyle = '#7a5a3a'; ctx.fillRect(1210, 580, 28, 60); ctx.fillStyle = '#efe8da'; ctx.fillRect(1214, 586, 20, 20); ctx.fillStyle = '#c8c0b0'; ctx.beginPath(); ctx.ellipse(1290, 616, 34, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(1320, 604, 20, 6);
  });
  const { ctx } = k;
  // đồng hồ treo tường (đang chạy)
  const t = k.gt ?? 0; ctx.fillStyle = '#6a4a2a'; ctx.beginPath(); ctx.arc(1080, 230, 62, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#f1ead8'; ctx.beginPath(); ctx.arc(1080, 230, 52, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2a2224'; ctx.lineWidth = 4; const hh = (o.hour ?? 23.5) + t / 3600; for (const [len, a] of [[28, (hh % 12) / 12 * Math.PI * 2], [42, (hh % 1) * Math.PI * 2]]) { ctx.beginPath(); ctx.moveTo(1080, 230); ctx.lineTo(1080 + Math.sin(a) * len, 230 - Math.cos(a) * len); ctx.stroke(); }
  // ông Tư nửa nằm nửa ngồi
  bust(k, OT.head.x, OT.head.y, 300, { ...ONG_TU, face: o.face ?? 'calm', talk: o.talk ?? 0, look: o.look, lookY: o.lookY, tilt: o.tilt ?? -6, tears: o.tears, turn: o.turn ?? 0.35, light: { ...LIGHT.lampR, rimA: 0.6 } });
  if (fn) fn();
  // chăn bông
  ctx.fillStyle = '#5a6a7a'; ctx.beginPath(); ctx.moveTo(560, 700); ctx.quadraticCurveTo(900, 640, 1180, 690); ctx.lineTo(1200, 1100); ctx.lineTo(540, 1100); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(600 + i * 100, 690 - i * 4); ctx.quadraticCurveTo(620 + i * 100, 880, 590 + i * 100, 1100); ctx.stroke(); }
  ctx.fillStyle = '#e8e2d6'; ctx.beginPath(); ctx.moveTo(560, 700); ctx.quadraticCurveTo(900, 640, 1180, 690); ctx.lineTo(1180, 720); ctx.quadraticCurveTo(900, 672, 560, 732); ctx.fill();
  if (o.front) o.front(k);
  // đèn ngủ
  if (o.lamp !== false) { ctx.fillStyle = '#d8c090'; ctx.beginPath(); ctx.moveTo(OT.lamp.x - 40, OT.lamp.y + 60); ctx.lineTo(OT.lamp.x + 40, OT.lamp.y + 60); ctx.lineTo(OT.lamp.x + 26, OT.lamp.y); ctx.lineTo(OT.lamp.x - 26, OT.lamp.y); ctx.fill(); ctx.fillStyle = '#6a4a2a'; ctx.fillRect(OT.lamp.x - 5, OT.lamp.y + 60, 10, 60); }
  k.darkness(o.dark ?? 0.55, [{ x: OT.lamp.x, y: OT.lamp.y + 30, r: 900, flicker: 0, warm: 1 }], 'rgb(6,6,10)');
  grade(k, 'warm', [{ x: OT.lamp.x, y: OT.lamp.y + 30, r: 260 }], { vig: o.vig ?? 0.6 });
}
// Cận mặt trên nền bối cảnh phóng to, mờ tối. bg: 'ho' | 'nha17' | 'nha17dem' | 'thuc' | 'nhanghi' | 'tiem' | 'dark'.
// o: face, turn, talk, tears, look, lookY, tilt, glint, pose (vd 'phone', 'watch', 'cup'), s (cỡ đầu, mặc định 470), x, y, light, dark (0..1 phủ tối), lights.
export function mat(k, P, o = {}) {
  const bg = o.bg ?? 'dark';
  if (bg === 'dark') black(k, '#0c1014');
  else zoom(k, o.fx ?? 960, o.fy ?? 520, 1.7, () => {
    if (bg === 'ho') hoDem(k, { time: o.time ?? 'night' });
    else if (bg === 'nha17' || bg === 'nha17dem') { bietThuNgoai(k, { so: '17', dark: bg === 'nha17dem', time: bg === 'nha17' ? 'dusk' : undefined }); mimosaTree(k, NHA17.tree.x, NHA17.tree.y, 620, bg === 'nha17dem'); }
    else if (bg === 'thuc') phongThuc(k, { night: o.night });
    else if (bg === 'nhanghi') sanhNhaNghi(k, {});
    else if (bg === 'tiem') tiemDongHo(k, {});
  });
  k.ctx.fillStyle = 'rgba(8,10,14,0.45)'; k.ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
  bust(k, o.x ?? 960, o.y ?? 470, o.s ?? 470, { ...P, pose: o.pose ?? 'stand', face: o.face ?? 'calm', turn: o.turn ?? 0.25, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, tilt: o.tilt, glint: o.glint, light: o.light ?? L.lamp });
  if (o.dark) k.darkness(o.dark, o.lights ?? [{ x: o.x ?? 960, y: (o.y ?? 470) + 120, r: 560, flicker: 1, warm: 1 }], 'rgb(4,6,10)');
  grade(k, o.dark || bg === 'ho' || bg === 'nha17dem' ? 'night' : 'warm', [], { vig: 0.65 });
}
