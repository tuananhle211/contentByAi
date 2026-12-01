// Hình chương 3 "Người gọi tên Lụa" + chương 4 "Chuyến đò rằm tháng Sáu" (s15–s24, gồm s18b, s19b, s21b) — Ảnh Ba Người.
// Lời ở video.js, bộ hình chung ở chung.js. Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc (thấy ~900px bề ngang).
// Mọi cảnh trong file đặt vx: 960 và tự đóng khung bằng cam(k, px, py, z, fn): điểm (px, py) của cảnh về giữa dải hình, phóng z
// → thấy x ∈ px ± 450/z. Phụ đề cứng nằm ở y thế giới 975–1035 ⇒ chân người ở y phải thoả 540 + (y − py)·z ≤ 940.
// Hồi tưởng 1985: shade rồi cold(k). Không ma, không máu, không cảnh người chết đuối (đò lật = sóng phủ kín khung rồi cắt đen).
import { AMBER, COLD, shade, cold, quote, tag, chapter, oil } from '/channel/nhan-gian.js';
import { sanNha, suong } from '/channel/nhan-gian-babi.js';
import { muaTo, ngoXom } from '/channel/nhan-gian-magiau.js';
import { dollBike } from '/channel/nhan-gian-doll.js';
import {
  ME, BO, TOI, NHAN, BA_CU, THO_ANH_05, LUA, HANH, MEN, NHAN_85, CAT, THO_ANH,
  ch, lie, after, black, zoom, anhBa, anhSau, hieuAnh, song, doNgang, nhaPho,
} from './chung.js';

// ---------- hàm phụ ----------
const TAU = Math.PI * 2, LINE = '#2c1f17';
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
const T = (k) => k.gt ?? 0;
const R = (k, i) => k.rand(i);
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
function dk(c, d) { if (!d) return c; const n = parseInt(c.slice(1), 16), f = 1 - d; return `rgb(${Math.round((n >> 16) * f)},${Math.round(((n >> 8) & 255) * f)},${Math.round((n & 255) * f)})`; }
// mốc giữa hai cue (cảnh con khi lời không có cue riêng); b = 'end' cho đoạn cuối
const split = (k, a, b, f) => k.cue(a) + (k.cue(b) - k.cue(a)) * f;
// tiến độ tuyến tính từ t0 tới t1 (giây)
const span = (k, t0, t1, e = 'linear') => k.at(t0, Math.max(0.05, t1 - t0), e);
// Máy quay riêng: v = [px, py, z] → điểm (px, py) về giữa dải hình (960, 540), phóng z.
const cam = (k, px, py, z, fn) => k.group({ x: 960, y: 540, s: z }, () => k.group({ x: -px, y: -py }, fn));
// Đèn của shade (toạ độ thế giới) cho điểm (x, y) của cảnh đang xem qua cam v.
const Lt = (v, x, y, r, o = {}) => ({ x: 960 + (x - v[0]) * v[2], y: 540 + (y - v[1]) * v[2], r: r * v[2], ...o });
const ngay = (k, a = 0.18) => shade(k, a, [{ x: 960, y: 300, r: 1700 }], { vig: 0.45 });

// Tay nhìn nghiêng: [khuỷu, bàn tay] so với vai (đơn vị búp bê); tay() → toạ độ bàn tay để đặt đồ cầm.
const AR = {
  down: [[3, 13], [3, 25]], hold: [[4, 14], [-9, 22]], give: [[10, 8], [20, 10]], env: [[7, 12], [12, 15]],
  lay: [[11, 6], [15, -6]], wipe: [[12, 4], [12, -17]], beckon: [[10, -4], [14, -20]], incense: [[9, 8], [15, 0]],
  pole: [[10, -2], [17, -12]], reach: [[12, 2], [24, 0]], pen: [[10, 8], [18, 6]],
};
const KD = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
function tay(x, y, h, pre, arm, o = {}) {
  const [b, r] = KD[pre.kind ?? 'man'], s = h / (b + r * 1.9 + 2), dir = o.flip ? -1 : 1;
  const cut = o.action === 'sit' ? b * 0.32 : o.action === 'kneel' ? b * 0.28 : 0;
  return [x + dir * (1 + arm[1][0]) * s, y + (-b + 6 + arm[1][1] + cut) * s];
}
// Hai mắt của búp bê nhìn thẳng cao h, chân (x, y) → [[xTrái, y], [xPhải, y]] (để vẽ vệt nước mắt).
// Quỳ nhìn nghiêng: cẳng chân gập nằm sau lưng, thân ngồi trên gót, hơi cúi về trước.
function quy(k, x, y, h, pre, o = {}) {
  const { ctx } = k, dir = o.flip ? -1 : 1, [b, r] = KD[pre.kind ?? 'man'], s = h / (b + r * 1.9 + 2);
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
  P(ctx, pre.pants ?? '#2a2a30', 2.5, () => ctx.roundRect(-24 * s, -9 * s, 30 * s, 9 * s, 4 * s));
  P(ctx, pre.shoes ?? '#5a4a3a', 2, () => ctx.ellipse(-24 * s, -2.5 * s, 4.5 * s, 2.6 * s, 0, 0, TAU));
  ctx.restore();
  return ch(k, x, y - 8 * s, h, { ...pre, view: 'side', action: 'sit', lean: 12, ...o });
}
// Ngồi ghế nhìn nghiêng: đùi chìa ra trước + cẳng chân thả xuống sàn fl (búp bê 'sit' không có chân), rồi vẽ người.
function ngoi(k, x, y, fl, h, pre, o = {}) {
  const { ctx } = k, dir = o.flip ? -1 : 1, [b, r] = KD[pre.kind ?? 'man'], s = h / (b + r * 1.9 + 2), pants = pre.pants ?? '#2a2a30';
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
  P(ctx, pants, 2.5, () => ctx.roundRect(13 * s, -6 * s, 8 * s, fl - y + 4 * s, 3 * s));
  P(ctx, pre.shoes ?? '#4a3a2a', 2, () => ctx.ellipse(21 * s, fl - y - 1.5 * s, 5 * s, 2.4 * s, 0, 0, TAU));
  P(ctx, pants, 2.5, () => ctx.roundRect(-6 * s, -9 * s, 28 * s, 9 * s, 4 * s));
  ctx.restore();
  return ch(k, x, y, h, { ...pre, view: 'side', action: 'sit', ...o });
}
function matNguoi(x, y, h, pre) { const [b, r] = KD[pre.kind ?? 'man'], s = h / (b + r * 1.9 + 2), RR = r * s, cy = y + (-b - r * 0.78) * s + 0.12 * RR; return [[x - 0.36 * RR, cy], [x + 0.36 * RR, cy]]; }

// ---------- nhân vật phụ ----------
const NHAN_T = { ...NHAN, hat: null };                                      // bà Nhàn bỏ nón trong nhà
const NHAN_TANG = { ...NHAN_85, hat: 'khan', hatColor: '#e8e2d4' };          // bà Nhàn năm 1985, khăn tang
const XOM_A = { kind: 'woman', skin: '#d8b08a', hair: 'bun', hairColor: '#1e1610', top: '#8a7a6a', topStyle: 'canh', print: 'check', pants: '#2a2a30', shoes: '#4a3a2a' }; // hàng xóm 2005
const XOM_B = { kind: 'man', skin: '#c8966e', hair: 'short', hairColor: '#1e1610', top: '#6a6a7a', topStyle: 'tee', sleeve: 'short', pants: '#3a3a40', shoes: '#3a2e24' };
const LANG_A = { kind: 'woman', skin: '#c8a080', hair: 'bun', hairColor: '#1e1610', top: '#5a4a3e', topStyle: 'baba', pants: '#23211f', shoes: '#4a3a2a', hat: 'non', hatColor: '#c8b88a' }; // dân làng 1985
const LANG_B = { kind: 'man', skin: '#b08060', hair: 'short', hairColor: '#2a2018', top: '#6a5a42', topStyle: 'baba', pants: '#2a2a22', roll: true, shoes: '#b08060', hat: 'non', hatColor: '#a89a72' };
const LANG_C = { ...LANG_A, top: '#4a4a52', hat: 'khan', hatColor: '#3a3438' };
const TANG_A = { ...LANG_A, hat: 'khan', hatColor: '#e8e2d4' }, TANG_B = { ...LANG_B, hat: 'khan', hatColor: '#e8e2d4' };
const Y_TA = { kind: 'woman', skin: '#e0b892', hair: 'bun', hairColor: '#1e1610', top: '#e8e8e0', topStyle: 'shirt', pants: '#3a3a40', shoes: '#5a4a3a', hat: 'cap', hatColor: '#f0f0ea' };
// người trong ảnh treo tường (ảnh cưới bốn người)
const ME_CUOI = { ...ME, top: '#f0ece4' }, BO_CUOI = { ...BO, top: '#3a3a44' }, PHU_DAU = { ...ME, hair: 'long', top: '#d8b0b8' }, PHU_RE = { ...BO, top: '#e8e4d8' };

// ---------- đồ vật ----------
// Phong bì giấy dầu, tâm (x, y), rộng 240·s. o.flat: nằm trên mặt bàn (nhìn nghiêng, bẹt), o.open: nắp mở.
function phongBi(k, x, y, s = 1, r = 0, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s * (o.flat ? 0.32 : 1));
  P(ctx, '#cdb487', 3, () => ctx.rect(-120, -75, 240, 150), '#6a5236');
  if (o.open) P(ctx, '#bfa678', 3, () => { ctx.moveTo(-120, -75); ctx.lineTo(0, -150); ctx.lineTo(120, -75); ctx.closePath(); }, '#6a5236');
  else { ctx.strokeStyle = 'rgba(90,64,36,0.6)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-120, -75); ctx.lineTo(0, 8); ctx.lineTo(120, -75); ctx.stroke(); }
  P(ctx, '#b85a4a', 1.5, () => ctx.rect(72, 18, 32, 40), '#6a3a2a');
  ctx.strokeStyle = 'rgba(30,40,90,0.7)'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let xx = -92; xx < 44 - i * 18; xx += 8) ctx.lineTo(xx, 26 + i * 16 + Math.sin(xx * 0.7 + i) * 3); ctx.stroke(); }
  ctx.restore();
}
// Lá thư của tôi: giấy vở kẻ dòng, chữ viết tay (nét nguệch ngoạc), tâm (x, y), cao 400·s.
function thu(k, x, y, s = 1, r = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; P(ctx, '#eeeadc', 2, () => ctx.rect(-150, -200, 300, 400), '#a09a88'); ctx.restore();
  ctx.strokeStyle = 'rgba(110,140,190,0.45)'; ctx.lineWidth = 1.5; for (let yy = -160; yy < 190; yy += 24) { ctx.beginPath(); ctx.moveTo(-140, yy); ctx.lineTo(140, yy); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(200,80,80,0.5)'; ctx.beginPath(); ctx.moveTo(-110, -200); ctx.lineTo(-110, 200); ctx.stroke();
  ctx.strokeStyle = 'rgba(30,40,100,0.75)'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 12; i++) { const yy = -166 + i * 24, x1 = 120 - (i % 4 === 3 ? 90 : R(k, i + 500) * 40); ctx.beginPath(); for (let xx = -100 + (i === 0 ? 30 : 0); xx < x1; xx += 7) ctx.lineTo(xx, yy + Math.sin(xx * 0.55 + i * 2) * 3.5 - 4); ctx.stroke(); }
  ctx.restore();
}
// Bản phô tô tấm ảnh trên giấy trắng: xám, rỗ hạt mực, sọc máy. o.circle 0..1 khoanh cô bên trái, o.name 0..1 chữ "Hạnh".
function phoTo(k, x, y, s = 1, o = {}) {
  const { ctx } = k, rot = o.rot ?? 0.03;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; P(ctx, '#ecebe6', 2, () => ctx.rect(-330, -250, 660, 500), '#9a9890'); ctx.restore();
  ctx.restore();
  anhBa(k, x, y, s, { stain: 1, age: 0, rot });
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(-330, -250, 660, 500);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(150,150,150,0.45)'; ctx.fillRect(-262, -202, 524, 404);
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'rgba(30,30,30,0.35)'; for (let i = 0; i < 160; i++) { ctx.beginPath(); ctx.arc(-320 + R(k, i + 900) * 640, -240 + R(k, i + 901) * 480, 0.8 + R(k, i + 902) * 1.6, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(60,60,60,0.12)'; ctx.fillRect(-120, -250, 6, 500); ctx.fillRect(190, -250, 4, 500);
  const c = o.circle ?? 0;
  if (c > 0) {
    ctx.strokeStyle = 'rgba(190,40,40,0.9)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
    for (let a = 0; a <= TAU * 1.08 * c; a += 0.05) { const rr = 1 + 0.05 * Math.sin(a * 3); ctx.lineTo(-158 + Math.cos(a - 2.2) * 96 * rr, 18 + Math.sin(a - 2.2) * 150 * rr); }
    ctx.stroke();
  }
  const nm = o.name ?? 0;
  if (nm > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-300, -240, 220 * nm, 80); ctx.clip(); ctx.fillStyle = 'rgba(190,40,40,0.92)'; ctx.font = 'italic 600 40px "Playfair Display"'; ctx.textAlign = 'left'; ctx.fillText('Hạnh', -290, -186); ctx.restore(); }
  ctx.restore();
}
// Rổ rau muống: đáy tại (x, y); p 0..1 = đổ nghiêng sang phải, rau vãi ra sàn.
function roRau(k, x, y, p = 0) {
  const { ctx } = k;
  const leaf = (lx, ly, r) => { P(ctx, '#6e8a3a', 1.8, () => ctx.ellipse(lx, ly, 18, 6, r, 0, TAU)); ctx.strokeStyle = '#4a6a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx - 22 * Math.cos(r), ly - 22 * Math.sin(r)); ctx.lineTo(lx - 46 * Math.cos(r), ly - 46 * Math.sin(r)); ctx.stroke(); };
  if (p > 0) for (let i = 0; i < 10; i++) leaf(x + 70 + R(k, i + 70) * 170 * p, y - 4 + R(k, i + 71) * 14, R(k, i + 72) * 3);
  ctx.save(); ctx.translate(x + 62, y); ctx.rotate(p * 1.05); ctx.translate(-62, 0);
  for (let i = 0; i < 8; i++) leaf(-46 + i * 13, -60 - R(k, i + 80) * 16, -0.6 + R(k, i + 81) * 1.2);
  P(ctx, '#b8945a', 3, () => { ctx.moveTo(-70, -56); ctx.lineTo(70, -56); ctx.lineTo(48, 0); ctx.lineTo(-48, 0); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(90,60,30,0.6)'; ctx.lineWidth = 2; for (let i = -5; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(i * 13, -54); ctx.lineTo(i * 9, -2); ctx.stroke(); } for (const yy of [-40, -22]) { ctx.beginPath(); ctx.moveTo(-64, yy); ctx.lineTo(64, yy); ctx.stroke(); }
  P(ctx, '#c8a468', 3, () => ctx.ellipse(0, -56, 72, 10, 0, 0, TAU));
  ctx.restore();
}
// Ghế nhựa thấp (ghế đẩu), mặt ghế y, chân chạm sàn fl.
function gheDau(k, x, y, fl) { const { ctx } = k; P(ctx, '#a8483a', 3, () => { ctx.moveTo(x - 50, y); ctx.lineTo(x + 50, y); ctx.lineTo(x + 64, fl); ctx.lineTo(x + 44, fl); ctx.lineTo(x + 30, y + 26); ctx.lineTo(x - 30, y + 26); ctx.lineTo(x - 44, fl); ctx.lineTo(x - 64, fl); ctx.closePath(); }); P(ctx, '#c05a48', 3, () => ctx.rect(x - 56, y - 8, 112, 12)); }
// Ba nén hương đang cháy trong tay: gốc (x, y).
function huongTay(k, x, y, s = 1) {
  const { ctx } = k, t = T(k);
  for (let i = -1; i <= 1; i++) { ctx.strokeStyle = '#a0402a'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + i * 8 * s, y - 90 * s); ctx.stroke(); ctx.fillStyle = '#ffb060'; ctx.beginPath(); ctx.arc(x + i * 8 * s, y - 90 * s, 3 * s, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.strokeStyle = 'rgba(220,220,220,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j < 14; j++) ctx.lineTo(x + Math.sin(t * 1.5 + j * 0.6) * 8 * s, y - 92 * s - j * 9 * s); ctx.stroke(); ctx.restore();
}
// Cái bọc vải hoa buộc túm, móc ở bàn tay (x, y).
function bocVai(k, x, y, s = 1) { const { ctx } = k; P(ctx, '#7a5a6a', 3, () => ctx.ellipse(x, y + 46 * s, 46 * s, 40 * s, 0, 0, TAU)); ctx.fillStyle = 'rgba(220,200,150,0.6)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(x - 30 * s + R(k, i + 40) * 60 * s, y + 20 * s + R(k, i + 41) * 50 * s, 3.5 * s, 0, TAU); ctx.fill(); } P(ctx, '#6a4a5a', 2.5, () => { ctx.moveTo(x - 14 * s, y + 10 * s); ctx.lineTo(x, y - 6 * s); ctx.lineTo(x + 14 * s, y + 10 * s); ctx.closePath(); }); }
// Cây ngô: gốc (x, y), cao h.
function ngo(k, x, y, h, d = 0, sw = 0) {
  const { ctx } = k;
  ctx.strokeStyle = dk('#5a6a30', d); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sw * 0.5, y - h * 0.5, x + sw, y - h); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const u = 0.18 + i * 0.13, px = x + sw * u, py = y - h * u, sd = i % 2 ? 1 : -1, L = h * (0.42 - i * 0.04);
    P(ctx, dk(i % 2 ? '#6e8038' : '#627634', d), 2, () => { ctx.moveTo(px, py); ctx.quadraticCurveTo(px + sd * L * 0.5, py - L * 0.4, px + sd * L, py + L * 0.08); ctx.quadraticCurveTo(px + sd * L * 0.5, py - L * 0.16, px, py + 7); ctx.closePath(); });
  }
  P(ctx, dk('#b8a860', d), 2, () => ctx.ellipse(x + sw * 0.55 + 10, y - h * 0.55, 9, 26, 0.3, 0, TAU));
  ctx.strokeStyle = dk('#c8b070', d); ctx.lineWidth = 2; for (let j = -2; j <= 2; j++) { ctx.beginPath(); ctx.moveTo(x + sw, y - h); ctx.lineTo(x + sw + j * 9, y - h - 28 + Math.abs(j) * 6); ctx.stroke(); }
}

// ---------- phông ----------
// Gian nhà phố năm 2005 nhìn từ trong: tường vôi vàng, chân tường xanh, sàn gạch hoa, đèn tuýp, cửa sổ song sắt (phải), cửa ra vào (trái),
// tường treo toàn ảnh hai người + ảnh cưới bốn người. Mặt sàn bắt đầu y 860; người đứng chân y ~920.
const BN = { l: 790, r: 1170, seat: 845, top: 790, floor: 920, table: 980 };
const WALL = [[600, 320, 120, 150, [BO, ME]], [790, 300, 130, 160, [ME, TOI]], [1010, 290, 230, 165, [PHU_RE, BO_CUOI, ME_CUOI, PHU_DAU]], [1230, 320, 120, 150, [BO, TOI]]];
function khungAnh(k, x, y, w, h, ppl) {
  const { ctx } = k;
  P(ctx, '#4a3424', 3, () => ctx.rect(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24));
  ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2, y - h / 2, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, '#c8c4b4'); g.addColorStop(1, '#8a8474'); ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  const n = ppl.length, gap = w / (n + 0.4), hh = h * 0.95;
  ppl.forEach((p, i) => ch(k, x - w / 2 + gap * (i + 0.7), y + h / 2 + hh * 0.2, hh, { ...p, view: 'front', face: 'happy', arms: 'down', shadow: false, vw: 0 }));
  ctx.fillStyle = 'rgba(200,170,110,0.22)'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x - w / 2 + w * 0.35, y - h / 2); ctx.lineTo(x - w / 2, y - h / 2 + h * 0.5); ctx.fill();
}
function phong(k, o = {}) {
  const { ctx } = k;
  P(ctx, '#cbc19e', 0, () => ctx.rect(-400, -400, 2720, 1300));
  P(ctx, '#a89c7c', 3, () => ctx.rect(-400, -400, 2720, 440));
  P(ctx, '#6f8a80', 3, () => ctx.rect(-400, 690, 2720, 170));
  // cửa ra vào (trái) — ngoài sân trưa sáng
  P(ctx, '#5e4a36', 4, () => ctx.rect(190, 210, 280, 650)); P(ctx, '#ece2c6', 0, () => ctx.rect(212, 232, 236, 628));
  P(ctx, '#a8a298', 0, () => ctx.rect(212, 700, 236, 160)); P(ctx, '#6a7a8a', 3, () => ctx.rect(150, 232, 62, 628));
  // cửa sổ (phải)
  P(ctx, '#5e4a36', 4, () => ctx.rect(1430, 290, 260, 300)); P(ctx, o.dusk ? '#c8a07a' : '#d8e4e0', 3, () => ctx.rect(1450, 310, 220, 260));
  ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 6; for (let xx = 1480; xx < 1670; xx += 34) { ctx.beginPath(); ctx.moveTo(xx, 310); ctx.lineTo(xx, 570); ctx.stroke(); }
  // đèn tuýp + lịch bloc
  P(ctx, '#7a7a74', 2, () => ctx.rect(900, 92, 220, 10)); P(ctx, '#f2f2ea', 2, () => ctx.roundRect(904, 102, 212, 16, 6));
  P(ctx, '#f0ece0', 2.5, () => ctx.rect(430, 300, 84, 116)); P(ctx, '#b84a3a', 0, () => ctx.rect(432, 302, 80, 26)); P(ctx, '#2a2a2a', 0, () => ctx.rect(450, 346, 44, 46));
  for (const [x, y, w, h, ppl] of WALL) khungAnh(k, x, y, w, h, ppl);
  // sàn gạch hoa
  P(ctx, '#9e8f78', 3, () => ctx.rect(-400, 860, 2720, 700));
  ctx.strokeStyle = 'rgba(70,50,30,0.35)'; ctx.lineWidth = 2;
  for (let yy = 880; yy < 1300; yy += 34 + (yy - 860) * 0.25) { ctx.beginPath(); ctx.moveTo(-400, yy); ctx.lineTo(2320, yy); ctx.stroke(); }
  for (let xx = -400; xx < 2400; xx += 90) { ctx.beginPath(); ctx.moveTo(xx, 860); ctx.lineTo(960 + (xx - 960) * 1.9, 1400); ctx.stroke(); }
}
// Ghế tựa gỗ: mặt ghế y, dir 1 = người ngồi quay phải (tựa bên trái).
function ghe(k, x, dir = 1, y = BN.seat, fl = BN.floor) {
  const { ctx } = k, bx = x - dir * 40, fx = x + dir * 38;
  P(ctx, '#5a3a24', 3, () => ctx.rect(bx - 7, y - 180, 14, fl - y + 180));
  for (const yy of [y - 170, y - 120]) P(ctx, '#6a4630', 2.5, () => ctx.rect(bx - 9, yy, 18, 22));
  P(ctx, '#7a5236', 3, () => ctx.rect(x - 48, y, 96, 13));
  P(ctx, '#5a3a24', 3, () => ctx.rect(fx - 6, y + 13, 12, fl - y - 13));
  P(ctx, '#5a3a24', 2, () => ctx.rect(Math.min(bx, fx), y + 46, Math.abs(fx - bx), 8));
}
// Bàn nước gỗ: mặt bàn y, khay ấm chén.
function ban(k, x = BN.table, y = BN.top, fl = BN.floor) {
  const { ctx } = k;
  for (const lx of [x - 122, x + 108]) P(ctx, '#5a3a24', 3, () => ctx.rect(lx, y + 14, 14, fl - y - 14));
  P(ctx, '#8a5a3a', 3, () => { ctx.moveTo(x - 140, y + 16); ctx.lineTo(x + 140, y + 16); ctx.lineTo(x + 124, y - 8); ctx.lineTo(x - 124, y - 8); ctx.closePath(); });
  P(ctx, '#6a4630', 3, () => ctx.rect(x - 140, y + 14, 280, 12));
  P(ctx, '#3a5a5a', 2, () => ctx.ellipse(x - 56, y + 2, 50, 9, 0, 0, TAU));
  P(ctx, '#e8e4d8', 2.5, () => ctx.ellipse(x - 70, y - 18, 22, 19, 0, 0, TAU)); P(ctx, '#e8e4d8', 2, () => { ctx.moveTo(x - 50, y - 18); ctx.lineTo(x - 34, y - 32); ctx.lineTo(x - 36, y - 26); ctx.lineTo(x - 50, y - 12); }); P(ctx, '#d8d4c8', 2, () => ctx.ellipse(x - 70, y - 37, 9, 4, 0, 0, TAU));
  for (const cx of [x - 30, x - 12]) P(ctx, '#ece8dc', 2, () => { ctx.moveTo(cx - 8, y - 10); ctx.lineTo(cx + 8, y - 10); ctx.lineTo(cx + 5, y); ctx.lineTo(cx - 5, y); ctx.closePath(); });
}
// Bàn nước + hai ghế + bà Nhàn (trái) + mẹ (phải). o.nhan / o.me: thêm tuỳ chọn diễn; o.on(): đồ trên bàn; o.bo: bố đứng sau ghế mẹ.
function banNuoc(k, o = {}) {
  ghe(k, BN.l, 1); ghe(k, BN.r, -1); ban(k);
  o.on?.();
  if (o.bo) ch(k, 1385, 925, 340, { ...BO, view: 'side', flip: true, arms: 'down', face: 'sad', ...o.bo });
  ngoi(k, BN.l + 6, BN.seat, BN.floor, 310, NHAN_T, { arms: 'hold', face: 'calm', ...o.nhan });
  ngoi(k, BN.r - 6, BN.seat, BN.floor, 330, ME, { flip: true, arms: 'hold', face: 'blank', ...o.me });
}
const trongNha = (k, v, a = 0.32) => shade(k, a, [Lt(v, 1560, 440, 1000, { warm: 0.4 }), Lt(v, 960, 160, 900, { warm: 0.3 })], { vig: 0.5 });

// Hiên nhà nhìn gần (từ sân): tường, cửa chính mở, cửa sổ, cột hiên, nền gạch đỏ từ y 915.
function hien(k) {
  const { ctx } = k;
  P(ctx, '#e0d4b8', 0, () => ctx.rect(-400, -400, 2720, 1315));
  P(ctx, '#7a4c3a', 3, () => ctx.rect(-400, 100, 2720, 44)); ctx.fillStyle = 'rgba(60,40,20,0.16)'; ctx.fillRect(-400, 144, 2720, 140);
  P(ctx, '#2e2219', 3.5, () => ctx.rect(420, 330, 300, 585)); for (const dx of [330, 720]) P(ctx, '#6a7a8a', 3, () => ctx.rect(dx, 330, 90, 585));
  P(ctx, '#8a9aa8', 3.5, () => ctx.rect(1130, 420, 260, 220)); P(ctx, '#3a4450', 2, () => ctx.rect(1146, 436, 228, 188)); ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 5; for (let xx = 1170; xx < 1380; xx += 34) { ctx.beginPath(); ctx.moveTo(xx, 436); ctx.lineTo(xx, 624); ctx.stroke(); }
  P(ctx, '#d8ccb0', 3, () => ctx.rect(1560, 144, 64, 771));
  P(ctx, '#a8604a', 3, () => ctx.rect(-400, 915, 2720, 600));
  ctx.strokeStyle = 'rgba(70,30,20,0.4)'; ctx.lineWidth = 2; for (let yy = 950; yy < 1300; yy += 44) { ctx.beginPath(); ctx.moveTo(-400, yy); ctx.lineTo(2320, yy); ctx.stroke(); } for (let xx = -400; xx < 2400; xx += 110) { ctx.beginPath(); ctx.moveTo(xx, 915); ctx.lineTo(960 + (xx - 960) * 1.5, 1300); ctx.stroke(); }
}
// Đường đê ven sông (bờ bên này): sông phía sau, mặt đường đất y ~858–940 (người đi chân y ~912).
function de(k, o = {}) {
  const time = o.time ?? 'day', d = { day: 0, dusk: 0.2, dawn: 0.3, storm: 0.4 }[time] ?? 0, { ctx } = k;
  song(k, { time, wave: 0.12 });
  P(ctx, dk('#6e7a48', d), 3, () => { ctx.moveTo(-400, 840); ctx.quadraticCurveTo(960, 800, 2320, 840); ctx.lineTo(2320, 1500); ctx.lineTo(-400, 1500); ctx.closePath(); });
  P(ctx, dk('#a8957a', d), 3, () => { ctx.moveTo(-400, 870); ctx.quadraticCurveTo(960, 846, 2320, 870); ctx.lineTo(2320, 950); ctx.quadraticCurveTo(960, 930, -400, 950); ctx.closePath(); });
  ctx.strokeStyle = dk('#8a7a5e', d); ctx.lineWidth = 3; for (const yy of [890, 918]) { ctx.beginPath(); ctx.moveTo(-400, yy + 8); ctx.quadraticCurveTo(960, yy - 14, 2320, yy + 8); ctx.stroke(); }
  ctx.strokeStyle = dk('#4e5a2e', d); ctx.lineWidth = 3; for (let i = 0; i < 60; i++) { const gx = -380 + i * 46, gy = 838 - Math.sin((gx + 400) / 2720 * Math.PI) * 26 + R(k, i + 620) * 10; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 5, gy - 14); ctx.moveTo(gx + 5, gy); ctx.lineTo(gx + 9, gy - 11); ctx.stroke(); }
}
// Bờ cỏ phía trước (bên trái), mép nước ở x1, mặt bờ y.
function bo(k, x1, y, d = 0) {
  const { ctx } = k;
  P(ctx, dk('#7a8448', d), 3, () => { ctx.moveTo(-400, y + 6); ctx.quadraticCurveTo(x1 * 0.5, y - 12, x1, y + 4); ctx.quadraticCurveTo(x1 + 70, y + 60, x1 + 120, 1500); ctx.lineTo(-400, 1500); ctx.closePath(); });
  P(ctx, dk('#8a6e4c', d), 2, () => { ctx.moveTo(x1, y + 4); ctx.quadraticCurveTo(x1 + 70, y + 60, x1 + 120, 1500); ctx.lineTo(x1 + 30, 1500); ctx.quadraticCurveTo(x1 + 20, y + 90, x1 - 40, y + 24); ctx.closePath(); });
  ctx.strokeStyle = dk('#4e5a2e', d); ctx.lineWidth = 3;
  for (let i = 0; i < 50; i++) { const gx = -380 + i * ((x1 + 360) / 50), gy = y + 4 + R(k, i + 600) * 40; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 6, gy - 14 - R(k, i + 601) * 10); ctx.moveTo(gx + 4, gy); ctx.lineTo(gx + 9, gy - 12); ctx.stroke(); }
}
// Người dưới nước (bơi / lội): mặt nước y wy; o.depth phần chìm (tính từ chân, theo chiều cao), o.stroke: tay sải.
function nuoc(k, x, wy, h, pre, o = {}) {
  const { ctx } = k, t = T(k) + (o.ph ?? 0);
  const yf = wy + h * (o.depth ?? 0.52) + Math.sin(t * 2.2) * 3;
  const st = Math.sin(t * (o.rate ?? 3.2));
  const UP = [[14, -12], [25 + 4 * Math.abs(st), -22]], DN = [[10, 2], [18, 6]];
  const arms = o.arms ?? (o.stroke ? (st > 0 ? { r: UP, l: DN } : { r: DN, l: UP }) : 'down');
  if (o.stroke) { const dir = o.flip ? -1 : 1; ctx.save(); ctx.strokeStyle = `rgba(235,225,200,${(o.foam ?? 0.55) * 0.8})`; ctx.lineWidth = 3; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x - dir * h * 0.12, wy + 4); ctx.quadraticCurveTo(x - dir * h * 0.4, wy + 4 + sg * 10, x - dir * h * 0.75, wy + 4 + sg * 26); ctx.stroke(); } ctx.restore(); }
  const ring = (a0, a1) => { ctx.save(); ctx.strokeStyle = `rgba(235,225,200,${o.foam ?? 0.55})`; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.ellipse(x, wy + 2, h * 0.2 + u * h * 0.4, 8 + u * 12, 0, a0, a1); ctx.stroke(); } ctx.restore(); };
  ring(Math.PI, TAU);
  ctx.save(); ctx.beginPath(); ctx.rect(x - 800, -2000, 1600, wy + 2000); ctx.clip();
  ch(k, x, yf, h, { ...pre, view: o.view ?? 'side', flip: o.flip, arms, face: o.face ?? 'calm', shadow: false, tilt: o.tilt ?? 0, tears: o.tears ?? 0, talk: o.talk ?? 0 });
  ctx.restore();
  ring(0, Math.PI);
}
// Đò ngang chở khách (đặt người trước, thân đò phủ lên): ông Cát chống sào đứng đuôi đò (trái), ba cô gái giữa đò, khách khác.
function doCho(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = T(k), tilt = o.tilt ?? 0, f = o.face ?? 'calm';
  k.group({ x, y: y + Math.sin(t * 1.6) * 4, r: tilt + Math.sin(t * 1.3) * 0.015, s }, () => {
    ctx.strokeStyle = '#4a3624'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-262, -275); ctx.lineTo(-420, 160); ctx.stroke();
    ch(k, -318, -40, 330, { ...CAT, view: 'side', arms: { r: AR.pole }, face: o.cat ?? f, shadow: false });
    ch(k, -160, -12, 280, { ...BA_CU, view: 'side', action: 'sit', arms: 'hold', face: f, shadow: false });
    ch(k, -20, -6, 270, { ...HANH, view: 'side', action: 'sit', arms: o.girls ?? 'hold', face: o.hanh ?? f, shadow: false });
    ch(k, 35, -6, 270, { ...LUA, view: 'side', action: 'sit', arms: o.girls ?? 'hold', face: o.lua ?? f, shadow: false });
    ch(k, 90, -6, 265, { ...MEN, view: 'side', action: 'sit', arms: o.girls ?? 'hold', face: o.men ?? f, shadow: false, tilt: o.menTilt ?? 0 });
    ch(k, 300, -16, 290, { ...LANG_B, view: 'side', flip: true, action: 'sit', arms: 'hold', face: f, shadow: false });
  });
  doNgang(k, x, y, s, { load: true, tilt, dk: o.dk ?? 0 });
}
// Con sóng lớn đi sang trái: chân (x, y), rộng 2w, cao h.
function songLon(k, x, y, w, h) {
  if (h <= 2) return;
  const { ctx } = k, t = T(k);
  P(ctx, '#3e423a', 3.5, () => {
    ctx.moveTo(x + w, y + 80);
    ctx.quadraticCurveTo(x + w * 0.45, y - h * 0.15, x + w * 0.12, y - h * 0.85);
    ctx.quadraticCurveTo(x - w * 0.02, y - h * 1.08, x - w * 0.2, y - h * 0.92);
    ctx.quadraticCurveTo(x - w * 0.1, y - h * 0.78, x - w * 0.04, y - h * 0.6);
    ctx.quadraticCurveTo(x - w * 0.4, y - h * 0.2, x - w, y + 80);
    ctx.closePath();
  });
  ctx.strokeStyle = 'rgba(235,232,220,0.75)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + w * 0.3, y - h * 0.62); ctx.quadraticCurveTo(x + w * 0.12, y - h * 0.9, x - w * 0.18, y - h * 0.9); ctx.stroke();
  ctx.fillStyle = 'rgba(235,232,220,0.6)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(x - w * 0.22 + R(k, i + 30) * w * 0.4, y - h * (0.9 + R(k, i + 31) * 0.15) + Math.sin(t * 5 + i) * 6, 4 + R(k, i + 32) * 7, 0, TAU); ctx.fill(); }
}
// Trạm xá xã năm 1985: tường vôi, giường sắt (đệm y 760, đầu giường bên trái), bàn con + đèn dầu, cửa sổ (sáng sớm).
function tramXa(k) {
  const { ctx } = k;
  P(ctx, '#c4c8ba', 0, () => ctx.rect(-400, -400, 2720, 1260)); P(ctx, '#7a9a8a', 3, () => ctx.rect(-400, 640, 2720, 220));
  P(ctx, '#5e4a36', 4, () => ctx.rect(1360, 250, 240, 280)); P(ctx, '#e0dcc8', 3, () => ctx.rect(1378, 268, 204, 244)); ctx.strokeStyle = '#5e4a36'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1480, 268); ctx.lineTo(1480, 512); ctx.moveTo(1378, 390); ctx.lineTo(1582, 390); ctx.stroke();
  P(ctx, '#f0ece4', 2.5, () => ctx.rect(640, 200, 90, 90)); P(ctx, '#b83a32', 0, () => { ctx.rect(674, 214, 22, 62); ctx.rect(654, 234, 62, 22); });
  P(ctx, '#8a8272', 3, () => ctx.rect(-400, 860, 2720, 700));
  // bàn con + đèn dầu
  P(ctx, '#6a4a30', 3, () => ctx.rect(470, 700, 180, 16)); for (const lx of [484, 620]) P(ctx, '#5a3e28', 3, () => ctx.rect(lx, 716, 14, 160));
  oil(k, 540, 700, 0.8);
  P(ctx, '#e8e4d8', 2.5, () => { ctx.moveTo(600, 700); ctx.lineTo(626, 700); ctx.lineTo(622, 672); ctx.lineTo(604, 672); ctx.closePath(); });
  // giường sắt
  ctx.strokeStyle = '#4a5a64'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(770, 900); ctx.lineTo(770, 600); ctx.moveTo(1290, 900); ctx.lineTo(1290, 690); ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(770, 630); ctx.lineTo(820, 630); ctx.moveTo(770, 680); ctx.lineTo(820, 680); ctx.stroke();
  P(ctx, '#5a6a74', 3, () => ctx.rect(770, 770, 520, 22));
  P(ctx, '#d8d8cc', 3, () => ctx.roundRect(778, 742, 504, 32, 8));
  P(ctx, '#ece8dc', 2.5, () => ctx.roundRect(800, 716, 130, 36, 14));
  ctx.strokeStyle = 'rgba(230,230,220,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(770, 560); ctx.quadraticCurveTo(1030, 610, 1290, 560); ctx.stroke();
}
// Cận mặt (như mat() tập 142): bg = màu nền hoặc hàm vẽ nền; streak 0..1 = vệt nước mắt chảy dài.
const NEN = {
  phong: (k) => { black(k, '#3a3226'); const { ctx } = k; ctx.save(); ctx.filter = 'blur(16px)'; P(ctx, '#6f8a80', 0, () => ctx.rect(-300, 780, 2520, 600)); P(ctx, '#e0e4d8', 0, () => ctx.rect(1390, 150, 260, 320)); for (const [x, y] of [[520, 220], [760, 200]]) P(ctx, '#5e4a36', 0, () => ctx.rect(x, y, 140, 170)); ctx.restore(); },
  lanh: (k) => { black(k, '#1e232a'); const { ctx } = k; ctx.save(); ctx.filter = 'blur(20px)'; P(ctx, '#56606a', 0, () => ctx.rect(1300, 120, 360, 420)); ctx.restore(); },
};
function mat(k, p, o = {}) {
  if (typeof o.bg === 'function') o.bg(k); else black(k, o.bg ?? '#1a1612');
  zoom(k, 960, 430, o.z ?? 2.3, () => {
    const h = o.h ?? 560;
    ch(k, 960, 860, h, { ...p, view: 'front', arms: o.arms ?? 'chest', face: o.face ?? 'calm', tears: o.tears ?? 0, talk: o.talk ?? 0, look: o.look ?? 0, tilt: o.tilt ?? 0, shadow: false });
    const sk = o.streak ?? 0;
    if (sk > 0) {
      const { ctx } = k; ctx.save(); ctx.strokeStyle = 'rgba(190,220,240,0.7)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      for (const [ex, ey] of matNguoi(960, 860, h, p)) { ctx.beginPath(); ctx.moveTo(ex + 3, ey + 12); ctx.quadraticCurveTo(ex + 8, ey + 40 * sk, ex + 2, ey + 12 + 78 * sk); ctx.stroke(); }
      ctx.restore();
    }
  });
  shade(k, o.a ?? 0.45, [{ x: 960, y: 450, r: 740, warm: o.warm ?? 1 }], { vig: 0.6 });
}

// ===================== CHƯƠNG 3: NGƯỜI GỌI TÊN LỤA =====================
// s15 — trưa chủ nhật: bà cụ lạ ở cổng sắt, cầm phong bì; "Lụa ơi."; mẹ ở hiên buông rổ rau, đứng dậy.
export const s15 = {
  vx: 960,
  sfx: [['creak', ['a', 5.2], 0.25], ['stinger', 'q', 0.3], ['heartbeat', ['c', 4.0], 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const w = k.at(k.cue('a', 0.3), 5.2, 'linear'), x = lerp(1640, 1300, w), v = [lerp(1260, 1200, w), 560, 1];
      cam(k, ...v, () => {
        nhaPho(k, { time: 'day' });
        ch(k, x, 925, 300, { ...NHAN, view: 'side', flip: true, action: w < 1 ? 'walk' : 'stand', arms: { r: AR.env }, face: 'calm' });
        const [hx, hy] = tay(x, 925, 300, NHAN, AR.env, { flip: true }); phongBi(k, hx - 6, hy + 4, 0.3, 0.25);
      });
      ngay(k);
      tag(k, 'TRƯA CHỦ NHẬT · 29/5/2005', k.cue('a', 3.4));
      if (k.t < k.cue('a', 3)) chapter(k, 3, 'Người Gọi Tên Lụa');
      return;
    }
    if (k.t < k.cue('c')) {
      const v = [1250, 700, 1.6], talk = after(k, 'q') && !after(k, 'q', 1.4) ? 0.7 : 0;
      cam(k, ...v, () => {
        nhaPho(k, { time: 'day' });
        ch(k, 1300, 925, 300, { ...NHAN, view: 'side', flip: true, arms: { r: AR.env }, face: after(k, 'q') ? 'sad' : 'calm', talk, tilt: -5 });
        const [hx, hy] = tay(1300, 925, 300, NHAN, AR.env, { flip: true }); phongBi(k, hx - 6, hy + 4, 0.3, 0.25 + Math.sin(k.t * 20) * 0.03);
      });
      ngay(k);
      quote(k, 'Lụa ơi.', 'q', { color: COLD, size: 66 });
      return;
    }
    // hiên nhà: mẹ nhặt rau → khựng lại → buông rổ → đứng dậy
    const tDrop = split(k, 'c', 'end', 0.7), tUp = split(k, 'c', 'end', 0.84);
    const drop = k.at(tDrop, 0.35, 'in'), up = after(k, tUp), picking = !after(k, 'c', 1.2);
    const v = [960, 640, 1.35];
    cam(k, ...v, () => {
      hien(k);
      gheDau(k, 880, 848, 915);
      roRau(k, 1040, 915, drop);
      const pick = picking ? { r: [[9, 10], [17, 14 + Math.sin(k.t * 3) * 3]] } : { r: [[8, 12], [14, 16]] };
      const mo = { arms: up ? 'down' : drop > 0 ? 'down' : pick, face: after(k, tDrop, -1.0) ? 'shock' : picking ? 'calm' : 'blank', look: 0.6 };
      if (up) ch(k, 905, 915, 330, { ...ME, view: 'side', ...mo }); else ngoi(k, 870, 848, 915, 330, ME, mo);
    });
    shade(k, 0.24, [Lt(v, 1300, 300, 1400)], { vig: 0.5 });
    quote(k, 'Lụa ơi.', 'q', { color: COLD, size: 66, until: k.cue('c', 2.6) });
  },
};

// s16 — mẹ đi ra cổng từng bước, quỳ sụp giữa đường "Con lạy bác"; hàng xóm ló ra, bố chạy ra đỡ; tay bà cụ cầm phong bì run.
export const s16 = {
  vx: 960,
  sfx: [['heartbeat', ['a', 0.6], 0.3], ['knock', ['a', 3.9], 0.35], ['creak', ['c', 0.4], 0.3]],
  draw(k) {
    const tK = split(k, 'a', 'b', 0.7), NX = 1450;
    const nhan = (o = {}) => {
      ch(k, NX, 925, 300, { ...NHAN, view: 'side', flip: true, arms: { r: AR.env }, face: o.face ?? 'sad', tears: o.tears ?? 0 });
      const [hx, hy] = tay(NX, 925, 300, NHAN, AR.env, { flip: true }), sh = o.shake ?? 0;
      phongBi(k, hx - 6 + Math.sin(k.t * 23) * 2 * sh, hy + 4 + Math.sin(k.t * 31) * 2 * sh, 0.3, 0.25 + (Math.sin(k.t * 29) * 0.06 + Math.sin(k.t * 17) * 0.04) * sh);
    };
    if (k.t < k.cue('b')) {
      const w = span(k, k.cue('a', 0.3), tK - 0.25), kneel = after(k, tK);
      const v = [lerp(1150, 1320, w), 560, 1];
      cam(k, ...v, () => {
        nhaPho(k, { time: 'day', gateOpen: true });
        nhan({ face: kneel ? 'shock' : 'sad' });
        if (kneel) quy(k, 1235, 925, 330, ME, { arms: { r: AR.lay }, face: 'cry' });
        else ch(k, lerp(960, 1235, w), lerp(895, 925, w), 330, { ...ME, view: 'side', action: w > 0 && w < 1 ? 'walk' : 'stand', arms: 'down', face: 'blank' });
      });
      ngay(k);
      return;
    }
    if (k.t < k.cue('c')) {
      const v = [1340, 690, 1.6], talk = after(k, 'q') && !after(k, 'q', 2.6) ? 0.55 : 0;
      cam(k, ...v, () => {
        nhaPho(k, { time: 'day', gateOpen: true });
        nhan({ face: 'shock', shake: 0.5 });
        quy(k, 1235, 925, 330, ME, { arms: { r: AR.lay }, face: 'cry', tears: 0.8, talk, tilt: 6 });
      });
      ngay(k);
      quote(k, 'Con lạy bác. Con xin bác.', 'q', { size: 62 });
      return;
    }
    const tH = split(k, 'c', 'end', 0.6);
    if (k.t < tH) {
      const r = k.at(k.cue('c', 1.0), 1.3, 'linear'), rise = after(k, 'c', 2.8), v = [1290, 560, 1];
      cam(k, ...v, () => {
        nhaPho(k, { time: 'day', gateOpen: true });
        ch(k, 1655, 930, 320, { ...XOM_A, view: 'side', flip: true, arms: 'chest', face: 'shock', alpha: k.at('c', 1.0) });
        ch(k, 925, 905, 330, { ...XOM_B, view: 'side', arms: 'down', face: 'blank', alpha: k.at(k.cue('c', 0.5), 1.0) });
        ch(k, lerp(1060, 1160, r), lerp(895, 922, r), 340, { ...BO, view: 'side', action: r > 0 && r < 1 ? 'walk' : 'stand', arms: { r: r >= 1 ? AR.reach : AR.down }, face: 'shock' });
        if (rise) ch(k, 1235, 925, 330, { ...ME, view: 'side', arms: 'down', face: 'cry', tears: 0.7, tilt: 8 });
        else quy(k, 1235, 925, 330, ME, { arms: { r: AR.lay }, face: 'cry', tears: 0.7, tilt: 6 });
        nhan({ face: 'sad', shake: 0.6 });
      });
      ngay(k);
      return;
    }
    // cận tay bà cụ: phong bì run lên từng hồi
    const [hx, hy] = tay(NX, 925, 300, NHAN, AR.env, { flip: true }), v = [hx - 40, hy - 60, 2.5];
    cam(k, ...v, () => {
      nhaPho(k, { time: 'day', gateOpen: true });
      ch(k, 1235, 925, 330, { ...ME, view: 'side', arms: 'down', face: 'cry', tears: 0.7, tilt: 8 });
      nhan({ face: 'sad', tears: 0.4, shake: 1 });
    });
    ngay(k, 0.22);
  },
};

// s17 — trong nhà: bà Nhàn ngồi bàn nước; đặt phong bì lên bàn (thư + bản phô tô); ông thợ ảnh đạp xe sang làng; khoanh cô bên trái (Hạnh).
export const s17 = {
  vx: 960,
  sfx: [['creak', ['a', 0.3], 0.25], ['click', ['b', 1.4], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const near = after(k, split(k, 'a', 'b', 0.45)), v = near ? [880, 680, 1.6] : [1050, 570, 1], inv = !after(k, 'a', 2.4);
      cam(k, ...v, () => {
        phong(k);
        banNuoc(k, { bo: { arms: inv ? { r: AR.give } : 'down', face: 'calm', talk: inv ? 0.4 : 0 }, nhan: { face: 'calm', look: near ? 0.2 : 0.5, tilt: near ? -3 : 0 }, me: { tilt: 10, face: 'blank' } });
      });
      trongNha(k, v);
      return;
    }
    const tTop = split(k, 'b', 'c', 0.42);
    if (k.t < tTop) {
      const v = [960, 700, 1.7], put = k.at(k.cue('b', 0.3), 1.2);
      const [hx, hy] = tay(BN.l + 6, BN.seat, 310, NHAN_T, AR.give, { action: 'sit' });
      cam(k, ...v, () => {
        phong(k);
        banNuoc(k, {
          on: () => { if (put >= 1) phongBi(k, 1010, BN.top - 4, 0.5, 0, { flat: true }); },
          nhan: { arms: put < 1 ? { r: AR.give } : 'hold', face: 'sad' }, me: { tilt: 8, face: 'blank', look: -0.5 },
        });
        if (put < 1) phongBi(k, lerp(hx + 10, 1010, put), lerp(hy, BN.top - 6, put), 0.5, lerp(0.15, 0, put), { flat: put > 0.7 });
      });
      trongNha(k, v);
      return;
    }
    if (k.t < k.cue('c')) {
      // nhìn từ trên xuống mặt bàn: phong bì mở, lá thư, bản phô tô trượt ra
      const sl = k.at(tTop + 0.2, 1.1);
      const { ctx } = k;
      black(k, '#5a3a24');
      ctx.strokeStyle = 'rgba(40,24,14,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 26; i++) { const yy = -80 + i * 48; ctx.beginPath(); ctx.moveTo(-300, yy); for (let xx = -300; xx < 2300; xx += 60) ctx.lineTo(xx, yy + Math.sin(xx * 0.004 + i) * 10); ctx.stroke(); }
      phongBi(k, 740, 600, 1.25, -0.12, { open: true });
      thu(k, lerp(760, 1010, sl), lerp(560, 470, sl), 1.0, lerp(-0.1, 0.07, sl));
      phoTo(k, lerp(780, 1140, sl), lerp(620, 650, sl), 0.6, { rot: lerp(-0.12, -0.05, sl) });
      shade(k, 0.35, [{ x: 960, y: 520, r: 900, warm: 0.6 }], { vig: 0.55 });
      return;
    }
    const tB = split(k, 'c', 'end', 0.58);
    if (k.t < tB) {
      // ông thợ ảnh già đạp xe trên đê sang làng
      const x = lerp(640, 1280, span(k, k.cue('c'), tB)), v = [x + 60, 600, 1.05];
      cam(k, ...v, () => {
        de(k, { time: 'day' });
        dollBike(k, x, 912, 330, { rider: { ...THO_ANH_05, face: 'calm' } });
      });
      ngay(k, 0.2);
      tag(k, 'ÔNG THỢ ẢNH HIỆU ÁNH HỒNG', 'c');
      return;
    }
    // cận bản phô tô: khoanh cô đứng bên trái
    const tC = split(k, 'c', 'end', 0.7);
    black(k, '#4a3020');
    phoTo(k, 960, 500, 1.25, { rot: -0.02, circle: k.at(tC, 1.3, 'inOut'), name: k.at(tC + 1.5, 0.8, 'linear') });
    shade(k, 0.3, [{ x: 960, y: 480, r: 820, warm: 0.6 }], { vig: 0.55 });
  },
};

// s18 — tên thật: cận mặt mẹ "Phạm Thị Lụa"; hồi tưởng nhẹ ba cô gái 1985 đi dọc bờ sông; bà Nhàn "Hai mươi năm rồi đấy, Lụa."
export const s18 = {
  vx: 960,
  sfx: [['heartbeat', ['a', 2.2], 0.3], ['wind', ['b', 0.2], 0.25], ['chime', ['q', 0.2], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) {
      mat(k, ME, { face: 'sad', look: 0.4, tilt: 4, bg: NEN.phong, warm: 0.7, z: lerp(2.2, 2.42, span(k, 0, k.cue('b'))) });
      quote(k, 'Phạm Thị Lụa', k.cue('a', 2.2), { color: AMBER, size: 66 });
      tag(k, 'LÀNG BẾN MÍA · SÔNG LUỘC', k.cue('a', 3.6));
      return;
    }
    if (k.t < k.cue('c')) {
      const x0 = lerp(620, 900, span(k, k.cue('b'), k.cue('c'))), v = [x0 + 140, 600, 1.25];
      cam(k, ...v, () => {
        song(k, { time: 'day', wave: 0.15 });
        bo(k, 2600, 880);
        ch(k, x0, 905, 315, { ...HANH, view: 'side', action: 'walk', arms: 'down', face: 'calm' });
        ch(k, x0 + 150, 908, 320, { ...LUA, view: 'side', action: 'walk', arms: 'down', face: 'happy' });
        ch(k, x0 + 305, 902, 312, { ...MEN, view: 'side', action: 'walk', arms: 'down', face: 'happy', tilt: Math.sin(k.t * 2) * 3 });
      });
      ngay(k, 0.2);
      cold(k, 0.65);
      tag(k, 'NĂM 1985', 'b');
      return;
    }
    if (k.t < k.cue('q')) {
      const v = [980, 690, 1.5];
      cam(k, ...v, () => { phong(k); banNuoc(k, { nhan: { face: 'sad', look: 0.8 }, me: { tilt: 12, face: 'blank' } }); });
      trongNha(k, v, 0.36);
      return;
    }
    mat(k, NHAN_T, { face: 'sad', tears: 0.3, look: 0.3, talk: !after(k, 'q', 2.2) ? 0.5 : 0, bg: NEN.phong, warm: 0.7, z: lerp(2.25, 2.4, span(k, k.cue('q'), k.d)) });
    quote(k, 'Hai mươi năm rồi đấy, Lụa.', 'q', { size: 60 });
  },
};

// s18b — bà Nhàn nhìn tường toàn ảnh hai người, quay đi lau mắt; nhìn sang tôi "Con bé giống con Lụa ngày xưa quá…".
export const s18b = {
  vx: 960,
  sfx: [['tick', ['a', 0.5], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const v = [lerp(580, 1250, span(k, k.cue('a', 0.2), k.cue('b', -0.4), 'inOut')), 330, 2.0];
      cam(k, ...v, () => phong(k));
      shade(k, 0.3, [Lt(v, 1560, 440, 900, { warm: 0.5 }), Lt(v, 960, 200, 700, { warm: 0.3 })], { vig: 0.5 });
      return;
    }
    if (k.t < k.cue('c')) {
      const turn = after(k, split(k, 'b', 'c', 0.5)), v = [930, 580, 1.1];
      cam(k, ...v, () => {
        phong(k);
        ch(k, 920, 922, 310, { ...NHAN_T, view: 'side', flip: !turn, arms: turn ? { r: AR.wipe } : 'down', face: turn ? 'cry' : 'sad', tilt: turn ? 8 : -9, tears: turn ? 0.4 : 0 });
      });
      trongNha(k, v);
      return;
    }
    const v = [1090, 620, 1.3], talk = after(k, 'q') && !after(k, 'end', -0.2) ? 0.5 : 0;
    cam(k, ...v, () => {
      phong(k);
      ch(k, 960, 922, 310, { ...NHAN_T, view: 'side', arms: 'down', face: 'sad', talk, tears: 0.25 });
      ch(k, 1220, 922, 270, { ...TOI, view: 'side', flip: true, arms: 'down', face: 'blank', look: 0.3 });
    });
    trongNha(k, v);
    quote(k, 'Con bé giống con Lụa ngày xưa quá. Cũng cái tóc tết ấy, cũng cái nhìn ấy.', 'q', { size: 54 });
  },
};

// ===================== CHƯƠNG 4: CHUYẾN ĐÒ RẰM THÁNG SÁU (hồi tưởng 1985: cold) =====================
const studio = (k, v) => { shade(k, 0.3, [Lt(v, 760, 420, 900, { warm: 0.6 }), Lt(v, 1420, 500, 600)], { vig: 0.5 }); cold(k); };
// s19 — hiệu ảnh: ba cô gái, thợ ảnh "Ba người kiêng đấy"; Hạnh lùi ra, Lụa vào giữa "Tao đứng. Tao không sợ." + đèn flash.
export const s19 = {
  vx: 960, tail: 1.4,
  sfx: [['click', ['end', 0.15], 0.45]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const off = lerp(-420, 0, k.at(k.cue('a', 0.2), 3.4, 'linear')), walking = off < 0 && off > -420;
      const v = after(k, split(k, 'a', 'b', 0.55)) ? [780, 680, 1.45] : [1110, 540, 0.8];
      cam(k, ...v, () => {
        hieuAnh(k);
        ch(k, 1560, 900, 330, { ...THO_ANH, view: 'side', flip: true, arms: { r: AR.give }, face: 'calm' });
        ch(k, 640 + off, 900, 320, { ...LUA, view: walking ? 'side' : 'side', action: walking ? 'walk' : 'stand', arms: 'down', face: 'happy', talk: !walking && Math.sin(k.t * 0.9) > 0.3 ? 0.4 : 0 });
        ch(k, 770 + off, 900, 315, { ...HANH, view: walking ? 'side' : 'front', action: walking ? 'walk' : 'stand', arms: walking ? 'down' : 'chest', face: 'calm' });
        ch(k, 900 + off, 900, 312, { ...MEN, view: 'side', flip: !walking, action: walking ? 'walk' : 'stand', arms: walking ? 'down' : 'hips', face: 'happy' });
      });
      studio(k, v);
      tag(k, 'RẰM THÁNG SÁU · 1985', k.cue('a', 3.3));
      if (k.t < k.cue('a', 3)) chapter(k, 4, 'Chuyến Đò Rằm Tháng Sáu');
      return;
    }
    if (k.t < k.cue('c')) {
      const tx = lerp(1400, 1150, k.at(k.cue('b', -0.2), 1.0, 'linear')), v = [940, 600, 1.2];
      const talk = after(k, 'q') && !after(k, 'q', 2.2) ? 0.55 : 0;
      cam(k, ...v, () => {
        hieuAnh(k);
        ch(k, 640, 900, 320, { ...LUA, view: 'front', arms: 'down', face: 'happy' });
        ch(k, 770, 900, 315, { ...HANH, view: 'front', arms: after(k, 'q', 1.5) ? 'chest' : 'down', face: after(k, 'q', 1.5) ? 'fear' : 'calm', look: after(k, 'q', 1.5) ? -0.6 : 0 });
        ch(k, 900, 900, 312, { ...MEN, view: 'front', arms: 'down', face: 'happy' });
        ch(k, tx, 900, 330, { ...THO_ANH, view: 'side', flip: true, action: tx > 1151 ? 'walk' : 'stand', arms: talk ? { r: AR.beckon } : 'down', face: 'calm', talk });
      });
      studio(k, v);
      quote(k, 'Ba người kiêng đấy, các cô ạ.', 'q', { size: 50 });
      return;
    }
    // Hạnh lùi ra, Lụa kéo bạn sang một bên, đứng vào giữa → đèn flash
    const m = k.at(k.cue('c', 2.0), 2.0, 'linear'), moving = m > 0 && m < 1, v = [780, 620, 1.3];
    const talk = after(k, 'q2') && !after(k, 'end', -0.1) ? 0.55 : 0;
    cam(k, ...v, () => {
      hieuAnh(k);
      ch(k, 920, 900, 312, { ...MEN, view: 'front', arms: 'down', face: 'happy' });
      ch(k, lerp(770, 610, m), 900, 315, { ...HANH, view: moving ? 'side' : 'front', flip: moving, action: moving ? 'walk' : 'stand', arms: 'chest', face: 'fear', look: m >= 1 ? 0.5 : 0 });
      ch(k, lerp(640, 770, m), 900, 320, { ...LUA, view: moving ? 'side' : 'front', action: moving ? 'walk' : 'stand', arms: moving ? { r: AR.reach } : 'down', face: m >= 1 ? 'happy' : 'calm', talk });
    });
    studio(k, v);
    k.flash(k.cue('end', 0.15), 0.55, '255,255,245');
    quote(k, 'Tao đứng. Tao không sợ.', 'q2', { size: 62 });
  },
};

// s19b — Hạnh hiền khóc; Mến bơi qua sông; Mến trêu "Mai tao dạy mày bơi…"; về hiện tại: mẹ nước mắt chảy dài.
export const s19b = {
  vx: 960,
  sfx: [['wind', ['a', 0.3], 0.25]],
  draw(k) {
    const tM = split(k, 'a', 'b', 0.4);
    if (k.t < tM) {
      mat(k, HANH, { face: 'sad', tears: 0.35, look: -0.5, tilt: 6, bg: NEN.lanh, warm: 0.4 });
      cold(k);
      return;
    }
    if (k.t < k.cue('b')) {
      const x = lerp(700, 1260, span(k, tM, k.cue('b'))), v = [x, 640, 1.3];
      cam(k, ...v, () => { song(k, { time: 'day', wave: 0.2 }); nuoc(k, x, 770, 300, MEN, { stroke: true, face: 'happy', depth: 0.42 }); });
      ngay(k, 0.2);
      cold(k);
      return;
    }
    if (k.t < k.cue('q')) {
      const v = [980, 640, 1.3];
      cam(k, ...v, () => {
        song(k, { time: 'day', wave: 0.2 });
        nuoc(k, 1150, 815, 312, MEN, { flip: true, depth: 0.4, arms: { r: AR.beckon }, face: 'happy', talk: 0.3 });
        bo(k, 960, 880);
        ch(k, 820, 890, 320, { ...LUA, view: 'side', arms: 'chest', face: 'fear', tilt: Math.sin(k.t * 5) * 5 });
      });
      ngay(k, 0.2);
      cold(k);
      return;
    }
    if (k.t < k.cue('c')) {
      const v = [820, 700, 1.6], talk = !after(k, 'c', -0.3) ? 0.55 : 0;
      cam(k, ...v, () => {
        hieuAnh(k);
        ch(k, 740, 900, 320, { ...LUA, view: 'side', arms: 'chest', face: 'happy', tilt: Math.sin(k.t * 4) * 4 });
        ch(k, 905, 900, 312, { ...MEN, view: 'side', flip: true, arms: 'hips', face: 'smug', talk });
      });
      studio(k, v);
      quote(k, 'Mai tao dạy mày bơi. Không biết bơi thì sau này ai đỡ mày.', 'q', { size: 54 });
      return;
    }
    const tr = k.at(k.cue('c', 0.6), 3.2, 'linear');
    mat(k, ME, { face: 'cry', tears: 0.6 + 0.4 * tr, streak: tr, look: 0, tilt: 3, bg: NEN.phong, warm: 0.7, z: lerp(2.2, 2.45, span(k, k.cue('c'), k.d)) });
  },
};

// s20 — ba cô ra bến; đò ngang chở khách, ông Cát chèo; dông nổi, sóng lớn; "Đò lật." → sóng phủ kín khung, cắt đen.
export const s20 = {
  vx: 960, tail: 1.2,
  sfx: [['wind', ['b', 0.1], 0.4], ['thunder', ['b', 1.0], 0.4], ['thunder', 'c', 0.5], ['whoosh', ['c', 0.05], 0.45]],
  draw(k) {
    const tB = split(k, 'a', 'b', 0.55);
    if (k.t < tB) {
      const x0 = lerp(-60, 200, span(k, k.cue('a', 0.2), tB)), v = [430, 520, 1.05];
      cam(k, ...v, () => {
        song(k, { time: 'dusk', bank: true });
        doNgang(k, 900, 820, 0.8, { load: true });
        ch(k, x0 + 30, 762, 315, { ...HANH, view: 'side', action: 'walk', arms: 'down', face: 'calm' });
        ch(k, x0 + 175, 765, 320, { ...LUA, view: 'side', action: 'walk', arms: 'down', face: 'happy' });
        ch(k, x0 + 320, 760, 312, { ...MEN, view: 'side', action: 'walk', arms: 'down', face: 'happy' });
      });
      shade(k, 0.42, [Lt(v, 900, 380, 1200, { warm: 0.8 })], { vig: 0.5 });
      cold(k);
      return;
    }
    if (k.t < k.cue('b')) {
      const v = [960, 600, 1];
      cam(k, ...v, () => { song(k, { time: 'dusk', wave: 0.25 }); doCho(k, 960 + span(k, tB, k.cue('b')) * 60, 800, 1, { face: 'calm', lua: 'happy', men: 'happy' }); });
      shade(k, 0.45, [Lt(v, 1300, 350, 1200, { warm: 0.8 })], { vig: 0.5 });
      cold(k);
      return;
    }
    const tW = split(k, 'b', 'c', 0.55), storm = k.at('b', 2.5);
    if (k.t < k.cue('c')) {
      const v = [960, 600, 1], wave = k.at(tW - 0.9, 1.2), tilt = Math.sin(k.t * 2.3) * 0.05 * storm - 0.12 * k.at(tW, 0.8);
      cam(k, ...v, () => {
        song(k, { time: 'storm', wave: lerp(0.4, 1, storm) });
        doCho(k, 1020, 800, 1, { tilt, face: 'fear', cat: 'fear', girls: 'chest', dk: 0.2 });
        songLon(k, lerp(1560, 1290, wave), 900, 340, 480 * wave);
      });
      muaTo(k, 0.5 + 0.4 * storm);
      shade(k, 0.55, [{ x: 960, y: 300, r: 1300 }], { vig: 0.6 });
      cold(k);
      k.flash(k.cue('b', 1.0), 0.5); k.flash(tW, 0.45);
      return;
    }
    // "Đò lật.": sóng đen phủ kín khung từ phải sang trái, rồi cắt đen
    const X = lerp(1900, -900, k.at('c', 0.75, 'in')), v = [960, 600, 1], { ctx } = k;
    if (k.t < k.cue('c', 0.85)) {
      cam(k, ...v, () => { song(k, { time: 'storm', wave: 1 }); doCho(k, 1020, 800, 1, { tilt: -0.12 - 0.35 * k.at('c', 0.5, 'in'), face: 'fear', cat: 'fear', girls: 'chest', dk: 0.2 }); });
      P(ctx, '#262a28', 0, () => { ctx.moveTo(X, -300); for (let yy = -300; yy <= 1400; yy += 50) ctx.lineTo(X + Math.sin(yy * 0.012 + T(k) * 7) * 50 - Math.max(0, 540 - yy) * 0.35, yy); ctx.lineTo(2600, 1400); ctx.lineTo(2600, -300); ctx.closePath(); });
      ctx.strokeStyle = 'rgba(235,232,220,0.8)'; ctx.lineWidth = 8; ctx.beginPath(); for (let yy = -300; yy <= 1400; yy += 50) ctx.lineTo(X + Math.sin(yy * 0.012 + T(k) * 7) * 50 - Math.max(0, 540 - yy) * 0.35, yy); ctx.stroke();
      muaTo(k, 0.9);
      shade(k, 0.6, [{ x: 960, y: 300, r: 1200 }], { vig: 0.6 });
    } else {
      black(k, '#040508');
      muaTo(k, 0.18);
    }
    cold(k);
    k.flash('c', 0.35);
  },
};

// s21 — Hạnh và Mến bơi trong dông (gợi); bình minh bãi ngô: Lụa bám mạn đò úp, ảnh trong túi áo; "Chuyến đò ấy mất bốn người."
export const s21 = {
  vx: 960,
  sfx: [['wind', ['a', 0.2], 0.35], ['thunder', ['a', 1.6], 0.3], ['wind', ['b', 0.3], 0.25], ['stinger', ['c', 0.2], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const v = [960, 760, 1.55];
      cam(k, ...v, () => {
        song(k, { time: 'storm', wave: 1 });
        nuoc(k, 850, 800, 300, HANH, { flip: true, stroke: true, rate: 3.6, face: 'fear', depth: 0.42, foam: 0.7 });
        nuoc(k, 1090, 790, 300, MEN, { flip: true, stroke: true, rate: 4.1, ph: 1.3, face: 'angry', depth: 0.42, foam: 0.7 });
      });
      muaTo(k, 0.9);
      shade(k, 0.55, [{ x: 960, y: 450, r: 900 }], { vig: 0.6 });
      cold(k);
      k.flash(k.cue('a', 1.6), 0.4);
      return;
    }
    if (k.t < k.cue('c')) {
      const v = [1000, 640, 1.2], { ctx } = k, d = 0.25;
      cam(k, ...v, () => {
        song(k, { time: 'dawn', wave: 0.1 });
        P(ctx, dk('#7a6a4a', d), 3, () => { ctx.moveTo(560, 1500); ctx.quadraticCurveTo(640, 900, 840, 810); ctx.lineTo(2400, 790); ctx.lineTo(2400, 1500); ctx.closePath(); });
        for (let i = 0; i < 18; i++) ngo(k, 940 + i * 72 + R(k, i + 200) * 30, 812 + R(k, i + 201) * 14, 240 + R(k, i + 202) * 80, d, -10 + R(k, i + 203) * 20);
        P(ctx, dk('#8a7a58', d), 0, () => { ctx.moveTo(700, 1500); ctx.quadraticCurveTo(760, 920, 900, 870); ctx.lineTo(2400, 860); ctx.lineTo(2400, 1500); ctx.closePath(); });
        doNgang(k, 620, 872, 0.72, { cap: 1, dk: 0.1 });
        lie(k, 1150, 880, 300, { ...LUA, face: 'sleep', arms: { r: [[2, -18], [0, -38]], l: [[2, -18], [0, -36]] } });
        // góc tấm ảnh thò ra ở túi áo
        ctx.save(); ctx.translate(1040, 866); ctx.rotate(-0.4); P(ctx, '#e8e4d8', 2, () => ctx.rect(-14, -10, 28, 22)); ctx.restore();
        ch(k, lerp(1420, 1310, k.at(k.cue('b', 1.5), 1.6, 'linear')), 880, 320, { ...LANG_B, view: 'side', flip: true, action: after(k, 'b', 1.5) && !after(k, 'b', 3.1) ? 'walk' : 'stand', arms: after(k, 'b', 3.1) ? 'point' : 'down', face: after(k, 'b', 3.1) ? 'shock' : 'calm' });
        suong(k, 0.45, 640, 260);
      });
      shade(k, 0.34, [Lt(v, 1500, 520, 1200, { warm: 0.5 }), Lt(v, 1000, 820, 500)], { vig: 0.5 });
      cold(k);
      tag(k, 'SÁNG HÔM SAU · BÃI NGÔ VEN SÔNG', k.cue('b', 0.3));
      return;
    }
    const v = [300, 500, 1.1];
    cam(k, ...v, () => {
      song(k, { time: 'dawn', bank: true, wave: 0.08 });
      doNgang(k, 980, 640, 0.4, { cap: 1, dk: 0.2 });
      suong(k, 0.55, 560, 220);
      ch(k, 20, 762, 300, { ...LANG_C, view: 'side', arms: 'down', face: 'sad', tilt: 10 });
      ch(k, 145, 764, 320, { ...LANG_B, view: 'side', arms: 'down', face: 'sad', tilt: 8 });
      ch(k, 265, 762, 310, { ...LANG_A, view: 'side', arms: 'cover', face: 'cry', tilt: 10 });
      ch(k, 380, 765, 310, { ...BA_CU, view: 'side', arms: 'chest', face: 'sad', tilt: 12 });
    });
    shade(k, 0.38, [Lt(v, 700, 450, 900, { warm: 0.4 })], { vig: 0.55 });
    cold(k);
    quote(k, 'Chuyến đò ấy mất bốn người.', 'c', { color: COLD, size: 60 });
  },
};

// s21b — trạm xá: Lụa sốt li bì, tỉnh dậy hỏi Hạnh với Mến; người ta đưa lại tấm ảnh ngấm nước; Lụa viết "Chỉ còn mình em".
export const s21b = {
  vx: 960,
  sfx: [['tick', ['a', 0.4], 0.25], ['drip', ['b', 3.2], 0.3], ['drip', ['b', 4.6], 0.25]],
  draw(k) {
    const LIE = { x: 1150, y: 712, h: 300 };
    const giuong = (o = {}) => {
      tramXa(k);
      lie(k, LIE.x, LIE.y, LIE.h, { ...LUA, face: o.face ?? 'sleep', talk: o.talk ?? 0, tears: o.tears ?? 0 });
      const { ctx } = k;
      P(ctx, '#8a9aa8', 3, () => ctx.roundRect(1040, 676, 245, 82, [30, 30, 8, 8]));
      ctx.strokeStyle = 'rgba(40,50,60,0.35)'; ctx.lineWidth = 3; for (const fx of [1110, 1180]) { ctx.beginPath(); ctx.moveTo(fx, 684); ctx.quadraticCurveTo(fx + 14, 716, fx + 4, 752); ctx.stroke(); }
      P(ctx, '#ecece4', 2, () => ctx.roundRect(884, 676, 26, 68, 8));
    };
    if (k.t < k.cue('b')) {
      const wake = after(k, split(k, 'a', 'b', 0.5));
      const v = wake ? [990, 700, 2.0] : [1000, 600, 1.2];
      cam(k, ...v, () => giuong({ face: wake ? 'fear' : 'sleep', talk: wake && after(k, split(k, 'a', 'b', 0.62)) ? 0.4 : 0 }));
      shade(k, 0.45, [Lt(v, 1480, 390, 800, { warm: 0.3 }), Lt(v, 540, 640, 380, { warm: 1, flicker: 1 })], { vig: 0.55 });
      cold(k);
      tag(k, 'TRẠM XÁ XÃ · BA NGÀY SAU', k.cue('a', 0.3));
      return;
    }
    const tA = split(k, 'b', 'c', 0.36), { ctx } = k;
    if (k.t < tA) {
      const v = [1100, 640, 1.3], give = after(k, 'b', 1.6);
      cam(k, ...v, () => {
        giuong({ face: 'blank', tears: 0.3 });
        ch(k, 1340, 905, 320, { ...Y_TA, view: 'side', flip: true, arms: { r: give ? AR.give : AR.hold }, face: 'sad', tilt: 8 });
        const [hx, hy] = tay(1340, 905, 320, Y_TA, give ? AR.give : AR.hold, { flip: true });
        anhBa(k, hx - 20, hy - 4, 0.14, { stain: 1, age: 0.15, rot: 0.3 });
      });
      shade(k, 0.42, [Lt(v, 1480, 390, 800, { warm: 0.3 }), Lt(v, 1100, 600, 600)], { vig: 0.55 });
      cold(k);
      return;
    }
    const sheet = () => { black(k, '#cfccc0'); ctx.strokeStyle = 'rgba(120,110,90,0.25)'; ctx.lineWidth = 6; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-300 + i * 80, -300); ctx.quadraticCurveTo(700 + i * 120, 500, 300 + i * 260, 1400); ctx.stroke(); } };
    if (k.t < k.cue('c')) {
      sheet();
      const u = span(k, tA, k.cue('c')), sc = lerp(1.3, 1.46, u);
      anhBa(k, 960, 480, sc, { stain: 1, age: 0.15, rot: lerp(-0.06, -0.02, u) });
      ctx.fillStyle = 'rgba(200,220,235,0.55)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(960 + (R(k, i + 140) - 0.5) * 460 * sc, 480 + (R(k, i + 141) - 0.5) * 330 * sc + u * 30 * R(k, i + 143), 6 + R(k, i + 142) * 7, 8 + R(k, i + 142) * 9, 0, 0, TAU); ctx.fill(); }
      shade(k, 0.4, [{ x: 960, y: 470, r: 760 }], { vig: 0.6 });
      cold(k);
      return;
    }
    sheet();
    const p = k.at(k.cue('c', 0.5), 3.2, 'linear') * 0.88, S = 1.4;
    anhSau(k, 960, 480, S, { p, rot: 0.02 });
    // bàn tay cầm bút theo đầu chữ
    const px = 960 + (-220 + 440 * p) * S, py = 480 + 96 * S, lift = after(k, 'c', 3.9) ? k.at(k.cue('c', 3.9), 0.8) : 0;
    ctx.save(); ctx.translate(px + lift * 90, py - lift * 60);
    ctx.lineCap = 'round';
    ctx.strokeStyle = LINE; ctx.lineWidth = 92; ctx.beginPath(); ctx.moveTo(110, -112); ctx.quadraticCurveTo(260, -170, 460, -330); ctx.stroke();
    ctx.strokeStyle = LUA.top; ctx.lineWidth = 84; ctx.stroke();
    ctx.strokeStyle = LINE; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(74, -114); ctx.stroke(); ctx.strokeStyle = '#2a3a6a'; ctx.lineWidth = 9; ctx.stroke();
    P(ctx, LUA.skin, 3, () => ctx.ellipse(72, -98, 52, 42, -0.5, 0, TAU));
    ctx.restore();
    shade(k, 0.4, [{ x: 960, y: 470, r: 760 }], { vig: 0.6 });
    cold(k);
  },
};

// s22 — đám tang Hạnh: bà Nhàn lao ra chỉ mặt Lụa "Mày đứng giữa…"; người làng quay lưng, đóng cổng; Lụa bỏ làng đi một mình.
export const s22 = {
  vx: 960,
  sfx: [['gong', ['a', 0.3], 0.3], ['stinger', 'q', 0.35], ['creak', ['b', 3.4], 0.35], ['wind', ['c', 0.2], 0.3]],
  draw(k) {
    const { ctx } = k;
    const dam = (o = {}) => {
      sanNha(k, { time: 'dawn', moon: false });
      // bàn thờ đơn sơ trước gian giữa: khăn trắng, bát hương, đôi nến, khung ảnh tối (không rõ mặt)
      P(ctx, '#5a3a24', 3, () => ctx.rect(590, 760, 220, 16)); for (const lx of [600, 786]) P(ctx, '#4a2e1e', 3, () => ctx.rect(lx, 776, 14, 110));
      P(ctx, '#ece8dc', 2, () => ctx.rect(584, 772, 232, 46));
      P(ctx, '#3a3028', 3, () => ctx.rect(670, 660, 60, 80)); P(ctx, '#7a7268', 0, () => ctx.rect(678, 668, 44, 64));
      P(ctx, '#8a7a5a', 2.5, () => ctx.ellipse(700, 752, 26, 10, 0, 0, TAU)); huongTay(k, 700, 748, 0.5);
      for (const cx of [630, 770]) { P(ctx, '#ece4d0', 2, () => ctx.rect(cx - 6, 700, 12, 58)); ctx.fillStyle = '#ffb860'; ctx.beginPath(); ctx.ellipse(cx, 692, 5, 9, 0, 0, TAU); ctx.fill(); }
      ch(k, 470, 905, 300, { ...TANG_A, view: 'side', arms: 'chest', face: 'sad', tilt: 10 });
      ch(k, 560, 900, 320, { ...TANG_B, view: 'side', arms: 'down', face: 'sad', tilt: 8, alpha: 0.95 });
      o.fn?.();
    };
    if (k.t < k.cue('q')) {
      const w = span(k, k.cue('a', 0.3), k.cue('q', -1.6)), rush = k.at(k.cue('q', -1.4), 1.0, 'linear');
      const lx = lerp(1340, 1040, w), v = [lerp(1060, 920, w), 560, 1];
      cam(k, ...v, () => dam({ fn: () => {
        if (rush > 0) ch(k, lerp(700, 850, rush), lerp(880, 905, rush), 320, { ...NHAN_TANG, view: 'side', action: rush < 1 ? 'walk' : 'stand', arms: rush < 1 ? 'down' : 'point', face: 'angry' });
        ch(k, lx, 908, 320, { ...LUA, view: 'side', flip: true, action: w > 0 && w < 1 ? 'walk' : 'stand', arms: { r: AR.incense }, face: rush > 0 ? 'shock' : 'sad' });
        const [hx, hy] = tay(lx, 908, 320, LUA, AR.incense, { flip: true }); huongTay(k, hx, hy, 0.7);
      } }));
      shade(k, 0.3, [{ x: 960, y: 300, r: 1500 }], { vig: 0.5 });
      cold(k);
      return;
    }
    if (k.t < k.cue('b')) {
      const v = [950, 680, 1.55], talk = !after(k, 'b', -0.3) ? 0.8 : 0;
      cam(k, ...v, () => dam({ fn: () => {
        ch(k, 850, 905, 320, { ...NHAN_TANG, view: 'side', arms: 'point', face: 'angry', talk, tears: 0.4 });
        ch(k, 1050, 908, 320, { ...LUA, view: 'side', flip: true, arms: { r: AR.incense }, face: 'shock', tilt: -4 });
        const [hx, hy] = tay(1050, 908, 320, LUA, AR.incense, { flip: true }); huongTay(k, hx, hy, 0.7);
      } }));
      shade(k, 0.32, [{ x: 960, y: 300, r: 1500 }], { vig: 0.55 });
      cold(k);
      quote(k, 'Mày đứng giữa. Đáng lẽ mày phải chết. Mày ăn mạng con tao.', 'q', { color: COLD, size: 50 });
      return;
    }
    if (k.t < k.cue('c')) {
      // ngõ làng: người ta quay lưng, kéo con vào, đóng cổng
      const w = span(k, k.cue('b', 0.2), k.cue('c', -0.3)), lx = lerp(1260, 860, w), v = [lerp(860, 760, w), 560, 1];
      const turn = after(k, 'b', 2.0), go = k.at(k.cue('b', 2.2), 1.2, 'linear'), shut = k.at(k.cue('b', 3.4), 1.0, 'inOut');
      cam(k, ...v, () => {
        ngoXom(k, { time: 'day' });
        ch(k, lerp(640, 500, go), 900, 310, { ...LANG_A, view: 'side', flip: turn, action: go > 0 && go < 1 ? 'walk' : 'stand', arms: 'down', face: turn ? 'blank' : 'sad', alpha: 1 - go * 0.9 });
        for (const sg of [-1, 1]) P(ctx, '#5a3e2a', 3, () => ctx.rect(sg < 0 ? 380 : 600 - 110 * shut, 500, 110 * shut, 330));
        ch(k, 1060, 902, 320, { ...LANG_B, view: 'side', flip: !after(k, 'b', 2.6), arms: 'down', face: after(k, 'b', 2.6) ? 'blank' : 'sad' });
        ch(k, lx, 908, 320, { ...LUA, view: 'side', flip: true, action: w > 0 && w < 1 ? 'walk' : 'stand', arms: 'down', face: 'sad', tilt: 9 });
      });
      shade(k, 0.28, [{ x: 960, y: 300, r: 1500 }], { vig: 0.5 });
      cold(k);
      return;
    }
    // sáng sớm năm sau: Lụa ôm cái bọc đi khỏi làng một mình trên đê
    const x = lerp(1320, 820, span(k, k.cue('c', 0.2), k.cue('end', 0.6))), v = [x - 60, 600, 1.1];
    cam(k, ...v, () => {
      de(k, { time: 'dawn' });
      const carry = [[6, 12], [9, 15]];
      ch(k, x, 912, 320, { ...LUA, view: 'side', flip: true, action: 'walk', arms: { r: carry }, face: 'blank', tilt: 6 });
      const [hx, hy] = tay(x, 912, 320, LUA, carry, { flip: true }); bocVai(k, hx + 8, hy - 38, 0.9);
      suong(k, 0.55, 760, 280);
    });
    shade(k, 0.36, [Lt(v, 1500, 560, 1300, { warm: 0.5 })], { vig: 0.55 });
    cold(k);
    tag(k, 'NĂM 1986', k.cue('c', 0.4));
  },
};

// s23 — năm 2005: mẹ cúi gằm "Bác nói đúng. Đáng lẽ con phải chết."; mẹ những năm trước lội sông Đào đến ngang gối lúc chạng vạng.
export const s23 = {
  vx: 960,
  sfx: [['heartbeat', ['b', 0.3], 0.3], ['wind', ['c', 2.0], 0.25], ['drip', ['c', 4.0], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const close = after(k, split(k, 'a', 'b', 0.45)), v = close ? [1150, 690, 2.1] : [980, 640, 1.3];
      cam(k, ...v, () => { phong(k, { dusk: true }); banNuoc(k, { nhan: { face: 'sad', look: 0.6 }, me: { tilt: 14, face: 'sad', arms: 'chest' } }); });
      trongNha(k, v, 0.42);
      return;
    }
    if (k.t < k.cue('c')) {
      mat(k, ME, { face: 'cry', tears: 0.5, tilt: 7, look: -0.3, talk: after(k, 'q') && !after(k, 'c', -0.3) ? 0.3 : 0, bg: NEN.phong, warm: 0.7, a: 0.5 });
      quote(k, 'Bác nói đúng. Đáng lẽ con phải chết.', 'q', { size: 58 });
      return;
    }
    const { ctx } = k, v = [960, 620, 1.2], d = 0.2;
    cam(k, ...v, () => {
      song(k, { time: 'dusk', far: false, wave: 0.12 });
      // bờ bên kia: nhà máy dệt, ống khói
      P(ctx, dk('#4a5038', d), 0, () => ctx.rect(-400, 500, 2720, 64));
      P(ctx, '#4a4450', 0, () => ctx.rect(560, 440, 900, 90));
      P(ctx, '#4a4450', 0, () => { ctx.moveTo(560, 442); for (let x = 560; x < 1460; x += 75) { ctx.lineTo(x + 55, 410); ctx.lineTo(x + 55, 442); ctx.lineTo(x + 75, 442); } ctx.closePath(); });
      ctx.fillStyle = 'rgba(255,196,120,0.75)'; for (let x = 590; x < 1440; x += 46) ctx.fillRect(x, 470, 22, 16);
      P(ctx, '#4a4450', 0, () => ctx.rect(1180, 190, 54, 260));
      ctx.fillStyle = 'rgba(160,150,160,0.35)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(1215 + i * 34 + (T(k) * 6) % 34, 170 - i * 38, 44 + i * 12, 22 + i * 5, 0, 0, TAU); ctx.fill(); }
      nuoc(k, 960, 860, 330, ME, { depth: 0.12, face: 'blank', tilt: 6, foam: 0.4 });
    });
    shade(k, 0.5, [Lt(v, 1500, 380, 1100, { warm: 1 }), Lt(v, 960, 760, 420, { warm: 0.6 })], { vig: 0.55 });
    tag(k, 'MỖI RẰM THÁNG SÁU · SÔNG ĐÀO', k.cue('c', 3.0));
  },
};

// s24 — tôi ngồi góc nhà nghe hết; tường chỉ toàn ảnh hai người; câu hỏi người xem trên tấm ảnh ba người dưới đèn.
export const s24 = {
  vx: 960, tail: 1.4,
  sfx: [['tick', ['a', 0.4], 0.25], ['heartbeat', ['b', 0.3], 0.3]],
  draw(k) {
    const tP = split(k, 'a', 'b', 0.48);
    if (k.t < tP) {
      const v = [1330, 640, 1.25];
      cam(k, ...v, () => {
        phong(k, { dusk: true });
        banNuoc(k, { nhan: { face: 'sad', vw: 0 }, me: { tilt: 12, face: 'sad', arms: 'chest', vw: 0 } });
        gheDau(k, 1520, 862, 920);
        ngoi(k, 1520, 862, 920, 270, TOI, { flip: true, arms: 'chest', face: 'sad', look: 0.4 });
      });
      trongNha(k, v, 0.4);
      return;
    }
    if (k.t < k.cue('b')) {
      const v = [lerp(1240, 600, span(k, tP, k.cue('b', -0.3), 'inOut')), 330, 2.0];
      cam(k, ...v, () => phong(k, { dusk: true }));
      shade(k, 0.38, [Lt(v, 1560, 440, 900, { warm: 0.6 }), Lt(v, 960, 200, 700, { warm: 0.3 })], { vig: 0.55 });
      return;
    }
    black(k, '#100c09');
    anhBa(k, 960, 470, lerp(1.3, 1.45, span(k, k.cue('b'), k.cue('end', 1))), { stain: 1, age: 0.7 });
    shade(k, 0.5, [{ x: 960, y: 440, r: 760, warm: 1, flicker: 1 }], { vig: 0.65 });
    quote(k, 'Người đứng giữa: chết trước, hay sống thay?', k.cue('b', 0.3), { color: AMBER, size: 62 });
  },
};
