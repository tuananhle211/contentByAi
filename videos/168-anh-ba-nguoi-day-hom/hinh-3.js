// Ảnh Ba Người — hình chương 5–7 (s25–s39, có s35b, s37b) + artNext/artSub (poster tập sau, mời đăng ký).
// Lời ở video.js; bộ hình chung (nhân vật, anhBa, song, doNgang, nhaPho…) ở chung.js. Thế giới ngang 1920×1080, doc() chiếu vào khung dọc.
// Phụ đề cứng nằm ở y thế giới ≈ 975–1035: chân nhân vật/đồ vật chính đặt ở y ≤ 940 (hoặc nâng cả cảnh bằng up()).
// Hồi tưởng 1985 phủ cold(k) (0.85); chuyện năm 2004 bà Nhàn kể lại phủ lạnh nhẹ nho(k) (0.35).
import { AMBER, COLD, shade, cold, quote, tag, chapter, oil } from '/channel/nhan-gian.js';
import { so, buong } from '/channel/nhan-gian-ke.js';
import { sanNha, suong } from '/channel/nhan-gian-babi.js';
import { ngoXom, muaTo } from '/channel/nhan-gian-magiau.js';
import { vary } from '/channel/nhan-gian-hd.js';
import { doll } from '/channel/nhan-gian-doll.js';
import {
  ME, ME_CA, BO, TOI, NHAN, NHAN_85, ME_MEN, CON_CAT, BA_CU, THO_ANH_05, LUA, HANH, MEN, CAT, ME_60, TOI_LON, CON_GAI,
  ch, lie, black, zoom, aim, anhBa, song, doNgang, nhaPho,
} from './chung.js';

const TAU = Math.PI * 2, LINE = '#2c1f17';
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const R = (k, i) => k.rand(i);
const T = (k) => k.gt ?? 0;
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
// điểm trên đường cong bậc hai
const qpt = (a, c, b, u) => [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]];
// Nâng cả cảnh UP px (chân người ngoài trời đứng ở y 975 → 915, trên phụ đề). Đèn của shade đi qua sh().
const UP = 60;
const up = (k, fn) => k.group({ y: -UP }, fn);
const sh = (k, a, ls, o) => shade(k, a, ls.map((l) => ({ ...l, y: l.y - UP })), o);
const DAY = { x: 960, y: 300, r: 1700 };
const ngay = (k, a = 0.2) => shade(k, a, [DAY], { vig: 0.45 });
const nho = (k) => cold(k, 0.35);                    // năm 2004 (kể lại): lạnh nhẹ
const after2 = (k, c, off = 0) => k.t > k.cue(c, off);
const nhip = (k) => Math.sin(T(k) * 1.6) * 4;        // nhịp nhấp nhô của doNgang (người ngồi trên đò nhấp nhô theo)

// ---------- nhân vật riêng của phần này ----------
const NHAN_T = { ...NHAN, hat: null };                                   // bà Nhàn trong nhà (bỏ nón)
const NHAN_GIA = { ...NHAN_T, hairColor: '#e2ded6' };                    // bà Nhàn những năm cuối
const CAT_N = { ...CAT, hat: null };                                     // ông Cát giữa sông (mất nón)
const CAT_GIA = { ...CAT, kind: 'old', hairColor: '#cfc9be', hat: null }; // ông Cát năm 2004
const TANG = { hat: 'khan', hatColor: '#ece6d6' };                       // khăn tang trắng
const NHAN_TANG = { ...NHAN_85, ...TANG };
const ME_49 = { ...ME, hairColor: '#3a3028' };
const ME_TANG = { ...ME_49, top: '#3c3c42', ...TANG };
const ME_TET = { ...ME_49, top: '#8a4a4a' };
const CON_NHAN = { kind: 'man', skin: '#c09070', hair: 'short', hairColor: '#4a4038', top: '#e6e0d0', topStyle: 'shirt', pants: '#2a2a2a', shoes: '#3a2e24', ...TANG };
const ONG_LANG = { kind: 'old', skin: '#b89070', hair: 'short', hairColor: '#b0aaa0', top: '#5a5448', topStyle: 'baba', pants: '#2a2622', shoes: '#4a3a2a', hat: 'non', hatColor: '#b8a878' };
const BA_LANG = { kind: 'old', skin: '#d0a888', hair: 'bun', hairColor: '#c0bab0', top: '#6a6058', topStyle: 'baba', pants: '#23211f', shoes: '#4a3a2a' };
const DAN_TANG = { kind: 'woman', skin: '#d0a27c', hair: 'bun', hairColor: '#2a2018', top: '#7a6a5a', topStyle: 'canh', pants: '#2a2622', shoes: '#5a4a3a', ...TANG };

// ---------- cận mặt (theo mat() tập 142/165) ----------
function mat(k, p, o = {}) {
  const { ctx } = k;
  black(k, o.bg ?? '#141019');
  const g = ctx.createRadialGradient(960, 420, 0, 960, 420, 700); g.addColorStop(0, o.glow ?? 'rgba(120,96,70,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 1680);
  o.back?.();
  zoom(k, 960, 430, 2.3, () => ch(k, 960, 860, 560, { ...p, view: o.view ?? 'front', flip: o.flip, arms: o.arms ?? 'chest', face: o.face ?? 'calm', tears: o.tears ?? 0, talk: o.talk ?? 0, look: o.look ?? 0, tilt: o.tilt ?? 0, lean: o.lean ?? 0 }));
  o.front?.();
  shade(k, o.a ?? 0.45, [{ x: 960, y: 450, r: 740, warm: o.warm ?? 1 }], { vig: 0.6 });
}

// =====================================================================================
// BỘ CẢNH
// =====================================================================================

// ---------- NHÀ TÔI năm 2005: gian ngoài nhà cấp bốn ở thị trấn, tường vôi, chân tường sơn xanh, ảnh HAI người trên tường,
// lịch 2005, đèn tuýp, cửa ra hiên bên phải, sập gỗ giữa nhà (người ngồi trên sập: chân tại NM.sap.y). o.time day|dusk|night, o.lit đèn tuýp ----------
const NM = { floor: 880, sap: { x0: 720, x1: 1300, y: 820 }, door: { x0: 1520, x1: 1760, y0: 250 }, lamp: { x: 960, y: 86 } };
function khung2(k, x, y, s, a, b) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#4a3020', 3, () => ctx.rect(-70, -86, 140, 172)); P(ctx, '#c8c0b0', 2, () => ctx.rect(-56, -72, 112, 144));
  ctx.save(); ctx.beginPath(); ctx.rect(-56, -72, 112, 144); ctx.clip();
  doll(k, -24, 112, 186, { ...a, view: 'front', face: 'calm', shadow: false, vw: 0, lean: a.kind === 'old' ? -4 : 0 });
  doll(k, 26, 112, b.kind === 'kid' ? 150 : 180, { ...b, view: 'front', face: 'happy', shadow: false, vw: 0 });
  ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = 0.55; ctx.fillStyle = '#808080'; ctx.fillRect(-56, -72, 112, 144);
  ctx.restore(); ctx.restore();
}
function nhaMe(k, o = {}) {
  const { ctx, W, H } = k, time = o.time ?? 'day', d = { day: 0, dusk: -0.12, night: -0.3 }[time];
  const wg = ctx.createLinearGradient(0, 0, 0, NM.floor); wg.addColorStop(0, vary('#cdbd98', d)); wg.addColorStop(1, vary('#dccca6', d));
  ctx.fillStyle = wg; ctx.fillRect(-300, -300, W + 600, NM.floor + 300);
  ctx.save(); ctx.globalAlpha = 0.1; ctx.fillStyle = '#5a4a2a'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 2100) * W, 80 + R(k, i + 2101) * 460, 150, 60, 0, 0, TAU); ctx.fill(); } ctx.restore();
  P(ctx, vary('#7f9a88', d), 0, () => ctx.rect(-300, 600, W + 600, NM.floor - 600));
  ctx.strokeStyle = vary('#56705f', d); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-300, 600); ctx.lineTo(W + 300, 600); ctx.stroke();
  P(ctx, vary('#5e4632', d), 3, () => ctx.rect(-300, -300, W + 600, 330));
  // đèn tuýp
  const L = NM.lamp; P(ctx, '#d8d4c8', 2.5, () => ctx.roundRect(L.x - 170, L.y - 14, 340, 20, 8));
  P(ctx, o.lit ? '#fffbea' : '#cfcbc0', 2, () => ctx.roundRect(L.x - 158, L.y + 6, 316, 14, 7));
  if (o.lit) { const g = ctx.createRadialGradient(L.x, L.y + 14, 0, L.x, L.y + 14, 420); g.addColorStop(0, 'rgba(255,252,232,0.35)'); g.addColorStop(1, 'rgba(255,252,232,0)'); ctx.fillStyle = g; ctx.fillRect(L.x - 420, L.y - 400, 840, 840); }
  // tủ thấp + ti vi bên trái
  P(ctx, vary('#6a4630', d), 3.5, () => ctx.rect(150, 600, 380, 280));
  ctx.strokeStyle = vary('#4a2e1e', d); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(340, 610); ctx.lineTo(340, 870); ctx.moveTo(160, 700); ctx.lineTo(520, 700); ctx.stroke();
  for (const x of [320, 360]) P(ctx, '#c8a050', 2, () => ctx.arc(x, 650, 6, 0, TAU));
  P(ctx, vary('#3a3a3e', d), 3, () => ctx.roundRect(230, 440, 230, 160, 14)); P(ctx, '#1c2226', 2, () => ctx.roundRect(248, 458, 160, 124, 12));
  ctx.fillStyle = 'rgba(200,220,230,0.12)'; ctx.beginPath(); ctx.ellipse(300, 490, 40, 18, -0.4, 0, TAU); ctx.fill();
  for (const yy of [490, 530]) P(ctx, '#6a6a70', 2, () => ctx.arc(436, yy, 8, 0, TAU));
  // ảnh trên tường: toàn ảnh hai người
  khung2(k, 640, 330, 0.9, BO, ME); khung2(k, 800, 300, 0.9, ME, TOI); khung2(k, 960, 330, 0.9, BO, TOI);
  // lịch bloc 2005
  P(ctx, '#f2ece0', 2.5, () => ctx.rect(1236, 276, 130, 170)); P(ctx, '#b03028', 0, () => ctx.rect(1236, 276, 130, 40));
  ctx.save(); ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '700 24px "Be Vietnam Pro"'; ctx.fillText('2005', 1301, 304); ctx.fillStyle = '#b03028'; ctx.font = '800 66px "Be Vietnam Pro"'; ctx.fillText(o.day ?? '19', 1301, 400); ctx.restore();
  // cửa ra hiên
  const D = NM.door; P(ctx, vary('#4a3222', d), 4, () => ctx.rect(D.x0 - 24, D.y0 - 24, D.x1 - D.x0 + 48, NM.floor - D.y0 + 24));
  const og = ctx.createLinearGradient(0, D.y0, 0, NM.floor);
  og.addColorStop(0, { day: '#ebe4cc', dusk: '#c89a6a', night: '#141a26' }[time]); og.addColorStop(1, { day: '#b8a888', dusk: '#7a5a40', night: '#20242c' }[time]);
  ctx.fillStyle = og; ctx.fillRect(D.x0, D.y0, D.x1 - D.x0, NM.floor - D.y0);
  P(ctx, vary('#7a5a3a', d), 3, () => { ctx.moveTo(D.x1, D.y0); ctx.lineTo(D.x1 + 110, D.y0 - 30); ctx.lineTo(D.x1 + 110, NM.floor + 30); ctx.lineTo(D.x1, NM.floor); ctx.closePath(); });
  // nền gạch
  ctx.fillStyle = vary('#a89878', d); ctx.fillRect(-300, NM.floor, W + 600, H + 300);
  ctx.strokeStyle = vary('#8a7a5e', d); ctx.lineWidth = 2;
  for (let y = NM.floor + 40; y < H + 60; y += 52) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  for (let x = -300; x < W + 300; x += 120) { ctx.beginPath(); ctx.moveTo(x, NM.floor); ctx.lineTo(x + (x - 960) * 0.3, H + 60); ctx.stroke(); }
  P(ctx, null, 3, () => { ctx.moveTo(-300, NM.floor); ctx.lineTo(W + 300, NM.floor); });
  if (o.sap !== false) {
    const S = NM.sap;
    P(ctx, vary('#6a4228', d), 3.5, () => ctx.rect(S.x0, S.y, S.x1 - S.x0, 22));
    P(ctx, vary('#553420', d), 3.5, () => ctx.rect(S.x0 + 10, S.y + 22, S.x1 - S.x0 - 20, 30));
    for (const x of [S.x0 + 24, S.x1 - 58]) P(ctx, vary('#4a2e1c', d), 3, () => ctx.rect(x, S.y + 52, 34, NM.floor - S.y - 48));
  }
}
const NGAY_TRONG = [{ x: 1640, y: 560, r: 800 }, { x: 960, y: 420, r: 900 }];
const trongNgay = (k, a = 0.3) => shade(k, a, NGAY_TRONG, { vig: 0.5 });
// khay ấm chén trên sập; o.photos: hai tấm ảnh đặt cạnh khay
function khay(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#7a3a2a', 2.5, () => ctx.ellipse(0, -6, 92, 16, 0, 0, TAU));
  P(ctx, '#e8e4da', 2.5, () => { ctx.moveTo(-50, -10); ctx.quadraticCurveTo(-58, -50, -30, -56); ctx.lineTo(-10, -56); ctx.quadraticCurveTo(18, -50, 10, -10); ctx.closePath(); });
  P(ctx, '#e8e4da', 2.5, () => { ctx.moveTo(10, -36); ctx.quadraticCurveTo(26, -40, 32, -56); ctx.stroke(); });
  P(ctx, '#d8d0c0', 2, () => ctx.ellipse(-20, -58, 12, 5, 0, 0, TAU));
  for (const cx of [34, 62]) P(ctx, '#f0ece2', 2, () => { ctx.moveTo(cx - 12, -12); ctx.lineTo(cx - 10, -30); ctx.lineTo(cx + 10, -30); ctx.lineTo(cx + 12, -12); ctx.closePath(); });
  if (o.photos) for (const [px, r] of [[-170, -0.1], [-140, 0.15]]) { ctx.save(); ctx.translate(px, -8); ctx.rotate(r); ctx.scale(1, 0.35); P(ctx, '#ece6d6', 2, () => ctx.rect(-36, -28, 72, 56)); P(ctx, '#7a7a74', 0, () => ctx.rect(-30, -22, 60, 44)); ctx.restore(); }
  ctx.restore();
}

// ---------- ĐỒ VẬT ----------
// Túi vải của bà Nhàn: (x, y) đáy túi, cao ~180·s. open 0..1: miệng túi mở.
function tuiVai(k, x, y, s = 1, open = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-50, -150); ctx.quadraticCurveTo(0, -250 + open * 40, 50, -150); ctx.stroke();
  ctx.strokeStyle = '#7a6a4a'; ctx.lineWidth = 4; ctx.stroke();
  P(ctx, '#8a7a5a', 3.5, () => { ctx.moveTo(-70, -150); ctx.lineTo(70, -150); ctx.lineTo(84, -10); ctx.quadraticCurveTo(0, 6, -84, -10); ctx.closePath(); });
  P(ctx, '#7a6a4c', 2, () => ctx.rect(-40, -100, 48, 40));
  ctx.strokeStyle = 'rgba(60,44,28,0.5)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.strokeRect(-40, -100, 48, 40); ctx.setLineDash([]);
  if (open > 0) { P(ctx, '#1a140e', 2.5, () => ctx.ellipse(0, -150, 70 * open, 16 * open, 0, 0, TAU)); }
  ctx.restore();
}
// Cuốn sổ nhỏ bìa đã mủn (đóng): tâm (x, y), cỡ ~240×320·s. o.rot.
function soCu(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  P(ctx, '#e6dcc0', 2, () => ctx.rect(-112, -152, 230, 310)); ctx.restore();          // gáy giấy lộ ra
  // bìa mủn: mép sờn, góc dưới phải rách mất
  P(ctx, '#5a7480', 3, () => { ctx.moveTo(-120, -160); ctx.lineTo(112, -160); ctx.lineTo(114, 90); ctx.lineTo(96, 104); ctx.lineTo(108, 124); ctx.lineTo(80, 150); ctx.lineTo(-120, 152); ctx.closePath(); });
  ctx.fillStyle = 'rgba(40,40,30,0.22)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-100 + R(k, i + 2200) * 200, -140 + R(k, i + 2201) * 280, 18 + R(k, i + 2202) * 30, 10 + R(k, i + 2203) * 20, R(k, i) * 3, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(220,210,180,0.35)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(-118 + (i % 2) * 228, -150 + i * 21, 4 + R(k, i + 2210) * 4, 0, TAU); ctx.fill(); }
  P(ctx, '#3e5660', 0, () => ctx.rect(-120, -160, 22, 312));                            // gáy vải
  P(ctx, '#d8ceb0', 2, () => ctx.rect(-56, -110, 130, 70));                               // nhãn giấy
  ctx.strokeStyle = 'rgba(40,52,90,0.55)'; ctx.lineWidth = 3; for (const yy of [-90, -66]) { ctx.beginPath(); ctx.moveTo(-44, yy); ctx.quadraticCurveTo(0, yy - 4, 60, yy + 1); ctx.stroke(); }
  ctx.restore();
}
// Cuốn sổ mở cầm trên tay (nhỏ): tâm (x, y), rộng ~150·s.
function soMo(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#5a7480', 2.5, () => { ctx.moveTo(-80, -44); ctx.lineTo(0, -36); ctx.lineTo(80, -44); ctx.lineTo(80, 50); ctx.lineTo(0, 58); ctx.lineTo(-80, 50); ctx.closePath(); });
  P(ctx, '#ece4cc', 2, () => { ctx.moveTo(-74, -40); ctx.lineTo(0, -32); ctx.lineTo(74, -40); ctx.lineTo(74, 44); ctx.lineTo(0, 52); ctx.lineTo(-74, 44); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(40,52,90,0.55)'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 10, -20 + i * 14); ctx.lineTo(sx * 64, -24 + i * 14); ctx.stroke(); }
  ctx.restore();
}
// Gói giấy nhỏ của ông thợ ảnh: tâm (x, y), ~300×220·s. open 0..1: bốn vạt giấy mở ra (fn vẽ thứ nằm trong).
function goiGiay(k, x, y, s = 1, open = 0, fn) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (open > 0) {
    P(ctx, '#b89a68', 2.5, () => ctx.rect(-150 - 120 * open, -110 - 60 * open, 300 + 240 * open, 220 + 120 * open));
    ctx.strokeStyle = 'rgba(90,64,36,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-150, -110); ctx.lineTo(-150 - 120 * open, -110 - 60 * open); ctx.moveTo(150, -110); ctx.lineTo(150 + 120 * open, -110 - 60 * open); ctx.moveTo(-150, 110); ctx.lineTo(-150 - 120 * open, 110 + 60 * open); ctx.moveTo(150, 110); ctx.lineTo(150 + 120 * open, 110 + 60 * open); ctx.stroke();
  }
  fn?.();
  if (open < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - open;
    P(ctx, '#c4a674', 3, () => ctx.rect(-150, -110, 300, 220));
    ctx.strokeStyle = 'rgba(90,64,36,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-150, -110); ctx.lineTo(0, 10); ctx.lineTo(150, -110); ctx.stroke();
    ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -110); ctx.lineTo(0, 110); ctx.moveTo(-150, 0); ctx.lineTo(150, 0); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// Mái chèo: cán từ (x1, y1) tới bản chèo ở (x2, y2).
function maiCheo(k, x1, y1, x2, y2) {
  const { ctx } = k, a = Math.atan2(y2 - y1, x2 - x1);
  ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 7; ctx.stroke();
  ctx.save(); ctx.translate(x2, y2); ctx.rotate(a); P(ctx, '#7a5a3a', 3, () => ctx.ellipse(10, 0, 56, 16, 0, 0, TAU)); ctx.restore();
}
// Bàn tay (nhìn mu tay): gốc cổ tay (x, y), a góc hướng ngón, s cỡ (~110px). o.sleeve màu tay áo.
function banTay(k, x, y, s = 1, a = 0, skin = ME.skin, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
  if (o.sleeve) P(ctx, o.sleeve, 3, () => ctx.rect(-220, -38, 170, 76));
  P(ctx, vary(skin, -0.05), 3, () => ctx.rect(-70, -28, 64, 56));
  for (let i = 0; i < 4; i++) P(ctx, skin, 2.5, () => ctx.ellipse(66, -24 + i * 16, 30, 8.5, 0.04 * (i - 1.5), 0, TAU));
  P(ctx, skin, 3, () => ctx.ellipse(16, 0, 46, 36, 0, 0, TAU));
  P(ctx, vary(skin, 0.04), 2.5, () => ctx.ellipse(34, 34, 28, 9, 0.55, 0, TAU));
  ctx.restore();
}
// Hai bàn tay nắm nhau (cận): tay A (từ trái) siết lấy tay B (từ phải). A, B = { skin, sleeve }.
function haiTay(k, x, y, s, A, B) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, B.sleeve, 3.5, () => ctx.rect(170, -54, 460, 124));
  P(ctx, vary(B.skin, -0.05), 3.5, () => ctx.rect(60, -40, 130, 94));
  for (let i = 0; i < 4; i++) P(ctx, B.skin, 3, () => ctx.ellipse(-70, -22 + i * 18, 52, 11, 0.05, 0, TAU));
  P(ctx, B.skin, 3.5, () => ctx.ellipse(30, 6, 66, 50, 0, 0, TAU));
  P(ctx, A.sleeve, 3.5, () => ctx.rect(-640, -74, 470, 136));
  P(ctx, vary(A.skin, -0.05), 3.5, () => ctx.rect(-200, -58, 120, 104));
  P(ctx, A.skin, 3.5, () => ctx.ellipse(-60, -12, 76, 60, 0, 0, TAU));
  for (let i = 0; i < 4; i++) P(ctx, vary(A.skin, -0.02 * i), 3, () => ctx.ellipse(30 + i * 4, -46 + i * 21, 54, 13, 0.32, 0, TAU));
  P(ctx, vary(A.skin, 0.04), 3, () => ctx.ellipse(-24, 44, 48, 13, -0.25, 0, TAU));
  ctx.restore();
}
// Mặt bàn gỗ (toàn khung) cho cận đồ vật.
function banGo(k, base = '#4a3222') {
  const { ctx, W, H } = k; ctx.fillStyle = base; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.12)' : 'rgba(255,214,170,0.04)'; ctx.fillRect(-300, -300 + i * 220, W + 600, 220); }
  ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 2;
  for (let i = 0; i < 40; i++) { const y = R(k, i + 2400) * 1300 - 100; ctx.beginPath(); ctx.moveTo(-300, y); for (let x = -300; x <= W + 300; x += 80) ctx.lineTo(x, y + Math.sin(x * 0.004 + i) * 6); ctx.stroke(); }
}

// ---------- SÔNG LUỘC ĐÊM DÔNG 1985: đò úp giữa sông. Mẹ (Lụa) ngất, gục trên đáy đò úp (thân khuất sau đò), hai tay vắt qua
// đáy đò sang hai bên; Hạnh (trái) và Mến (phải) dưới nước mỗi người giữ một bàn tay — đúng thế đứng trong tấm ảnh in lại. ----------
const DO = { x: 960, y: 700, s: 0.9 };
const DO_TOP = DO.y - 66;                                      // đỉnh đáy đò úp
const YW = 712;                                                // mặt nước quanh người bơi
const H_X = 790, M_X = 1130, G_H = 250;                        // Hạnh (trái), Mến (phải), cỡ người bơi
const VOI = { r: [[9, -3], [17, -6]] };                        // với tay lên nắm tay Lụa
const KD = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
// Vị trí bàn tay gần của doll nhìn nghiêng cho tư thế arm = [khuỷu, tay].
function tayGan(x, y, h, p, arm, o = {}) {
  const [body, r] = KD[p.kind ?? 'man'], s = h / (body + r * 1.9 + 2), dir = o.flip ? -1 : 1;
  const cut = o.action === 'sit' ? body * 0.32 : o.action === 'kneel' ? body * 0.28 : 0;
  return [x + dir * (1 + arm[1][0]) * s, y + (-body + 6 + arm[1][1] + cut) * s];
}
const wob = (k, x) => Math.sin(T(k) * 2.1 + x * 0.013) * 5;    // người bơi nhấp nhô
// Người bơi: chỉ thấy đầu + vai trên mặt nước yw (phần dưới cắt ngang mặt nước). Trả info của doll.
function boi(k, x, yw, h, p, o = {}) {
  const { ctx } = k, y = yw + wob(k, x);
  ctx.save(); ctx.beginPath(); ctx.rect(x - h, y - h * 1.6, h * 2, h * 1.6 + 4); ctx.clip();
  const info = ch(k, x, y + h * 0.4, h, { ...p, shadow: false, view: 'side', ...o });
  ctx.restore();
  ctx.strokeStyle = 'rgba(230,236,238,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y + 2, h * 0.22, h * 0.03, 0, 0.1, Math.PI - 0.1); ctx.stroke();
  return info;
}
// Hai điểm bàn tay Lụa (= bàn tay Hạnh, Mến đang nắm).
const tayLua = (k) => [tayGan(H_X, YW + wob(k, H_X) + G_H * 0.4, G_H, HANH, VOI.r), tayGan(M_X, YW + wob(k, M_X) + G_H * 0.4, G_H, MEN, VOI.r, { flip: true })];
// Lớp sóng phía trước (che chân người bơi, mép đò): ba dải sóng có bọt trắng.
function songTruoc(k, y0, a = 1) {
  const { ctx, W, H } = k, t = T(k);
  for (let i = 0; i < 3; i++) {
    const yy = y0 + 12 + i * 90, amp = (9 + i * 9) * a, ph = t * (1.5 + i * 0.35) + i * 2;
    const f = (x) => yy + Math.sin(x * 0.008 + ph) * amp + Math.sin(x * 0.021 - ph * 1.3) * amp * 0.4;
    ctx.beginPath(); ctx.moveTo(-300, H + 400); for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, f(x)); ctx.lineTo(W + 300, H + 400); ctx.closePath();
    ctx.fillStyle = `rgba(${58 - i * 8},${54 - i * 8},${46 - i * 7},${0.6 + i * 0.15})`; ctx.fill();
    ctx.strokeStyle = `rgba(232,236,236,${0.45 + 0.2 * Math.min(1, a)})`; ctx.lineWidth = 4 + i * 2; ctx.beginPath();
    for (let x = -300; x <= W + 300; x += 30) { const v = f(x); if (x === -300) ctx.moveTo(x, v); else ctx.lineTo(x, v); }
    ctx.stroke();
  }
}
// o.lua: Lụa gục trên đáy đò (o.rise 0..1 được đẩy lên) · o.girls: Hạnh + Mến giữ hai tay · o.cat: ông Cát bám đuôi đò
// o.fists: không còn ai, hai tay Lụa vẫn nắm vào khoảng không · o.fH/o.fM/o.tM mặt + nhép miệng · o.wave cỡ sóng trước
function dongDem(k, o = {}) {
  const { ctx } = k, b = nhip(k);
  song(k, { time: 'storm', wave: 1 });
  const rise = o.rise ?? 1, top = DO_TOP + b + (1 - rise) * 80;
  if (o.lua) {
    // thân khuất sau đò: vai ngang đỉnh đáy đò, đầu gục nghiêng
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1920, DO.y + 10); ctx.clip();
    ch(k, DO.x, top + 134, 280, { ...LUA, view: 'front', face: 'sleep', tilt: 16, arms: 'down', shadow: false, vw: o.luaVw ?? 1 });
    ctx.restore();
  }
  doNgang(k, DO.x, DO.y, DO.s, { cap: 1 });
  if (o.cat) boi(k, 1370, YW, 300, CAT_N, { flip: true, face: o.catFace ?? 'fear', tears: o.catTears ?? 0, arms: { r: [[10, -4], [19, -10]] }, look: o.catLook ?? 0, vw: o.catVw ?? 1 });
  if (o.lua) {
    // hai cánh tay vắt qua đáy đò sang hai bên
    const hs = tayLua(k), sw = (1 - rise) * 80;
    hs.forEach(([hx, hy], i) => {
      const sx = DO.x + (i ? 36 : -36), sy = top + 8, ex = lerp(sx, hx, rise), ey = hy + sw;
      ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 27; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ex) / 2, Math.min(sy, ey) - 14, ex, ey); ctx.stroke();
      ctx.strokeStyle = LUA.top; ctx.lineWidth = 21; ctx.stroke();
      if (!o.fists) P(ctx, LUA.skin, 2.6, () => ctx.ellipse(ex, ey, 13, 11, 0, 0, TAU));
      else {
        // nắm tay siết lại vào khoảng không: ba đốt ngón co phía ngoài + ngón cái vắt ngang
        const d = i ? 1 : -1;
        for (let f = 0; f < 3; f++) P(ctx, vary(LUA.skin, -0.04 * f), 2.2, () => ctx.ellipse(ex + d * 10, ey - 7 + f * 7, 6.5, 4.6, 0, 0, TAU));
        P(ctx, LUA.skin, 2.6, () => ctx.ellipse(ex - d * 2, ey, 12, 12, 0, 0, TAU));
        ctx.strokeStyle = LINE; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(ex - d * 8, ey - 6); ctx.quadraticCurveTo(ex, ey - 9, ex + d * 7, ey - 3); ctx.stroke();
      }
    });
  }
  if (o.girls) {
    boi(k, H_X, YW, G_H, HANH, { face: o.fH ?? 'fear', arms: VOI });
    boi(k, M_X, YW, G_H, MEN, { flip: true, face: o.fM ?? 'angry', arms: VOI, talk: o.tM ?? 0 });
  }
  songTruoc(k, YW, o.wave ?? 1);
}
// Ánh sáng đêm dông + mưa + phủ lạnh (vẽ sau cùng; chớp sáng ở mốc flash).
function dongSang(k, o = {}) {
  shade(k, o.a ?? 0.5, [{ x: 960, y: 520, r: 950 }], { vig: 0.6 });
  muaTo(k, 0.9);
  cold(k);
  if (o.flash != null) k.flash(o.flash, 0.5, '235,240,255');
}
// Sóng trắng ập tới: dải bọt quét từ trái sang phải, u 0..1.
function songAp(k, u) {
  if (u <= 0) return;
  const { ctx, W, H } = k, xw = -500 + u * 2900, t = T(k);
  ctx.save();
  const g = ctx.createLinearGradient(xw - 900, 0, xw, 0); g.addColorStop(0, 'rgba(226,232,232,0.96)'); g.addColorStop(0.8, 'rgba(214,222,224,0.9)'); g.addColorStop(1, 'rgba(240,244,244,0.98)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, 300 - u * 300);
  for (let y = 300 - u * 300; y <= H + 300; y += 40) ctx.lineTo(xw + Math.sin(y * 0.02 + t * 3) * 50 - Math.max(0, 500 - y) * 0.5, y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(250,252,252,0.85)'; for (let i = 0; i < 24; i++) { ctx.beginPath(); ctx.arc(xw - R(k, i + 2500) * 300, R(k, i + 2501) * H, 12 + R(k, i + 2502) * 30, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// Bọt sóng rút: màn trắng mỏng dần + vệt bọt trên mặt nước (a 1 → 0).
function botRut(k, a) {
  if (a <= 0) return;
  const { ctx, W, H } = k, t = T(k);
  ctx.save(); ctx.fillStyle = `rgba(226,232,232,${0.75 * a * a})`; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.strokeStyle = `rgba(240,244,244,${0.8 * a})`; ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const x = R(k, i + 2550) * (W + 400) - 200 + t * 30, y = YW - 40 + R(k, i + 2551) * 360; ctx.lineWidth = 6 + R(k, i + 2552) * 10; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 60, y - 10, x + 140 + R(k, i) * 120, y + 4); ctx.stroke(); }
  ctx.restore();
}

// ---------- HIỆU ẢNH ÁNH HỒNG năm 2005: phòng sau, tủ phim nhiều ngăn (mỗi cột một năm 1980–1985) ----------
const TP = { x0: 560, x1: 1160, y0: 180, y1: 880, cols: 6, rows: 8 };
function tuPhim(k, o = {}) {
  const { ctx, W, H } = k, cw = (TP.x1 - TP.x0) / TP.cols, rh = (TP.y1 - TP.y0) / TP.rows;
  ctx.fillStyle = '#5a5040'; ctx.fillRect(-300, -300, W + 600, 1180);
  ctx.save(); ctx.globalAlpha = 0.14; ctx.fillStyle = '#2a2018'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 2600) * W, R(k, i + 2601) * 800, 160, 70, 0, 0, TAU); ctx.fill(); } ctx.restore();
  ctx.fillStyle = '#3a3028'; ctx.fillRect(-300, 880, W + 600, 500);
  // ảnh mẫu chân dung treo tường bên phải
  for (const [x, y] of [[1380, 330], [1540, 360], [1700, 320]]) { P(ctx, '#3a2818', 3, () => ctx.rect(x - 60, y - 76, 120, 152)); P(ctx, '#8a8880', 0, () => ctx.rect(x - 48, y - 64, 96, 128)); P(ctx, '#5a5852', 0, () => { ctx.arc(x, y - 18, 22, 0, TAU); }); P(ctx, '#5a5852', 0, () => ctx.ellipse(x, y + 50, 40, 30, 0, Math.PI, TAU)); }
  // tủ phim
  P(ctx, '#5a3a24', 4, () => ctx.rect(TP.x0 - 24, TP.y0 - 30, TP.x1 - TP.x0 + 48, TP.y1 - TP.y0 + 30));
  for (let c = 0; c < TP.cols; c++) for (let r = 0; r < TP.rows; r++) {
    const x = TP.x0 + c * cw, y = TP.y0 + r * rh;
    P(ctx, '#6e4a30', 2.5, () => ctx.rect(x + 5, y + 5, cw - 10, rh - 10));
    P(ctx, '#e0d6bc', 1.5, () => ctx.rect(x + cw / 2 - 26, y + 14, 52, 22));
    ctx.save(); ctx.fillStyle = '#2a2420'; ctx.font = '600 15px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText(String(1980 + c), x + cw / 2, y + 31); ctx.restore();
    P(ctx, '#c8a050', 1.5, () => ctx.arc(x + cw / 2, y + rh - 22, 6, 0, TAU));
  }
  // ngăn năm 1985 kéo ra: phong bì phim xếp đứng
  const op = o.open ?? 0;
  if (op > 0) {
    const c = 5, r = o.row ?? 5, x = TP.x0 + c * cw, y = TP.y0 + r * rh, dy = 34 * op, dx = 24 * op;
    P(ctx, '#1a120c', 0, () => ctx.rect(x + 5, y + 5, cw - 10, rh - 10));
    for (let i = 0; i < 6; i++) P(ctx, i % 2 ? '#e2d8bc' : '#d4c8a8', 1.5, () => ctx.rect(x + 12 + i * 13 + dx, y - 16 + dy + (i % 3) * 3, 12, 50));
    P(ctx, '#7a5638', 3, () => ctx.rect(x + dx - 4, y + dy + 20, cw + 8, rh - 4));
    P(ctx, '#e0d6bc', 1.5, () => ctx.rect(x + dx + cw / 2 - 26, y + dy + 30, 52, 22));
    ctx.save(); ctx.fillStyle = '#2a2420'; ctx.font = '700 15px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('1985', x + dx + cw / 2, y + dy + 47); ctx.restore();
  }
  // bóng đèn treo
  ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1300, -100); ctx.lineTo(1300, 150); ctx.stroke();
  P(ctx, '#fff2c8', 2, () => ctx.ellipse(1300, 172, 18, 24, 0, 0, TAU));
}
// Soi phim âm bản trước hộp đèn (cận): dải phim 3 khung, khung giữa là ba cô gái (âm bản).
function soiPhim(k) {
  const { ctx } = k; black(k, '#120d0a'); aim(k, 960);
  const lg = ctx.createRadialGradient(960, 540, 60, 960, 540, 620); lg.addColorStop(0, 'rgba(255,246,220,0.95)'); lg.addColorStop(0.6, 'rgba(255,236,200,0.45)'); lg.addColorStop(1, 'rgba(255,236,200,0)');
  P(ctx, '#2a2420', 4, () => ctx.rect(540, 290, 840, 500)); ctx.fillStyle = '#f6efdc'; ctx.fillRect(560, 310, 800, 460);
  ctx.fillStyle = lg; ctx.fillRect(300, 100, 1320, 880);
  // dải phim (âm bản đen trắng: nền xám trong)
  ctx.save(); ctx.translate(960, 540); ctx.rotate(-0.04);
  P(ctx, 'rgba(70,64,58,0.92)', 2, () => ctx.rect(-470, -118, 940, 236));
  ctx.fillStyle = 'rgba(250,246,236,0.9)'; for (let x = -460; x < 470; x += 34) { ctx.fillRect(x, -110, 16, 18); ctx.fillRect(x, 92, 16, 18); }
  for (const [fx, n] of [[-300, '11'], [0, '12'], [300, '13']]) {
    ctx.save(); ctx.beginPath(); ctx.rect(fx - 130, -86, 260, 172); ctx.clip();
    ctx.fillStyle = '#8a847a'; ctx.fillRect(fx - 130, -86, 260, 172);
    if (fx === 0) anhBa(k, 0, 0, 0.5, { hold: true, fresh: true, rot: 0 });
    else { ctx.fillStyle = '#4a463e'; ctx.beginPath(); ctx.arc(fx + (fx < 0 ? -20 : 30), -24, 26, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(fx + (fx < 0 ? -20 : 30), 70, 56, 44, 0, Math.PI, TAU); ctx.fill(); if (fx > 0) { ctx.beginPath(); ctx.arc(fx - 40, -14, 24, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(fx - 40, 76, 50, 40, 0, Math.PI, TAU); ctx.fill(); } }
    ctx.globalCompositeOperation = 'difference'; ctx.fillStyle = '#f2efe8'; ctx.fillRect(fx - 130, -86, 260, 172);
    ctx.restore();
    ctx.save(); ctx.fillStyle = 'rgba(240,200,120,0.9)'; ctx.font = '700 15px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText(n, fx, 106); ctx.restore();
  }
  ctx.restore();
  // hai ngón tay già cầm hai mép dải phim
  banTay(k, 420, 600, 1.05, -0.3, THO_ANH_05.skin, { sleeve: THO_ANH_05.top });
  banTay(k, 1500, 600, 1.05, Math.PI + 0.3, THO_ANH_05.skin, { sleeve: THO_ANH_05.top });
}
// Buồng tối: khay thuốc hiện ảnh dưới đèn đỏ, tấm in lại đang hiện dần (nửa dưới còn chìm trong nước thuốc).
function khayHien(k) {
  const { ctx } = k; black(k, '#1e0c0a'); aim(k, 960);
  P(ctx, '#d8d2c4', 4, () => ctx.roundRect(560, 250, 800, 600, 24));
  P(ctx, '#4a3a32', 3, () => ctx.roundRect(586, 276, 748, 548, 16));
  anhBa(k, 960, 548, 1.12, { hold: true, fresh: true, rot: 0.03 });
  const g = ctx.createLinearGradient(0, 380, 0, 820); g.addColorStop(0, 'rgba(70,44,36,0)'); g.addColorStop(0.33, 'rgba(70,44,36,0.3)'); g.addColorStop(0.45, 'rgba(66,42,34,0.93)'); g.addColorStop(1, 'rgba(60,38,30,0.96)');
  ctx.fillStyle = g; ctx.fillRect(586, 276, 748, 548);
  ctx.strokeStyle = 'rgba(255,220,200,0.25)'; ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(960 + Math.sin(T(k) + i) * 40, 640, 120 + i * 60, 14 + i * 5, 0, 0, TAU); ctx.stroke(); }
  // cái kẹp tre gắp góc ảnh
  ctx.strokeStyle = '#c8b080'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1290, 330); ctx.lineTo(1520, 120); ctx.moveTo(1306, 344); ctx.lineTo(1540, 140); ctx.stroke();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,110,90,0.5)'; ctx.fillRect(-300, -300, 2520, 1680); ctx.restore();
}

// ---------- BÃI THA MA VEN ĐÊ (gió mạnh): hai mộ xây cạnh nhau — Hạnh (trái), Mến (phải) ----------
const MO2 = [[830, 880], [1110, 880]];
const ANH_MO = { x: 970, y: 790, s: 0.19 };                    // tấm in lại đặt giữa hai mộ
const PS = (k) => Math.sin(T(k) * 2.3) * 0.5 + Math.sin(T(k) * 5.1) * 0.25; // giật gió
function treGio(k, x, y, h, w = 1) {
  const { ctx } = k, t = T(k);
  for (let i = 0; i < 10; i++) {
    const hh = h * (0.72 + R(k, x + i) * 0.32), g = w * (0.36 + 0.1 * Math.sin(t * 2.4 + i * 0.7) + 0.05 * Math.sin(t * 5.3 + i));
    const bx = x + (i - 5) * 9, a = (i - 5) * 0.045 + g, p0 = [bx, y], p2 = [bx + Math.sin(a) * hh, y - Math.cos(a) * hh * 0.95], p1 = [bx + (p2[0] - bx) * 0.12, y - hh * 0.55];
    ctx.strokeStyle = vary('#6a8a3a', -0.08); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...p0); ctx.quadraticCurveTo(...p1, ...p2); ctx.stroke();
    ctx.strokeStyle = vary('#4a6a2a', -0.05); ctx.lineWidth = 2; for (let j = 1; j < 6; j++) { const [px, py] = qpt(p0, p1, p2, j / 6); ctx.beginPath(); ctx.moveTo(px - 6, py); ctx.lineTo(px + 6, py); ctx.stroke(); }
    for (let j = 0; j < 6; j++) { const [px, py] = qpt(p0, p1, p2, 0.45 + j * 0.1); P(ctx, vary(j % 2 ? '#5e7e34' : '#6e8e40', -0.06), 0, () => ctx.ellipse(px + 30 * w, py + 4, 36, 8, 0.25 + 0.15 * Math.sin(t * 6 + i + j), 0, TAU)); }
  }
}
// Mộ xây (tâm chân mộ x, y): bia đá cong, bệ, nấm vôi; o.old (mộ xa, cũ) · bát hương nhỏ trên nấm.
function moXay(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const c = o.old ? ['#a49e90', '#958f7a', '#857f68'] : ['#c4beae', '#b8b19a', '#a8a088'];
  P(ctx, c[0], 3, () => { ctx.moveTo(-38, -60); ctx.lineTo(-38, -186); ctx.quadraticCurveTo(0, -220, 38, -186); ctx.lineTo(38, -60); ctx.closePath(); });
  if (!o.old) { P(ctx, null, 2, () => ctx.roundRect(-28, -186, 56, 110, 6), '#8a8270'); ctx.strokeStyle = 'rgba(70,60,50,0.55)'; ctx.lineWidth = 3; for (const yy of [-162, -140, -118]) { ctx.beginPath(); ctx.moveTo(-16, yy); ctx.lineTo(16, yy); ctx.stroke(); } }
  P(ctx, c[1], 3, () => ctx.rect(-108, -40, 216, 40));
  P(ctx, c[2], 3, () => { ctx.moveTo(-98, -40); ctx.quadraticCurveTo(-92, -112, 0, -114); ctx.quadraticCurveTo(92, -112, 98, -40); ctx.closePath(); });
  ctx.fillStyle = 'rgba(70,90,50,0.3)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(-90 + R(k, i + x) * 180, -30 - R(k, i + x + 7) * 60, 16, 7, 0, 0, TAU); ctx.fill(); }
  if (!o.old) P(ctx, '#8a7a5a', 2.5, () => { ctx.moveTo(-20, -110); ctx.lineTo(-15, -134); ctx.lineTo(15, -134); ctx.lineTo(20, -110); ctx.closePath(); });
  ctx.restore();
}
// Ba nén hương cắm ở bát hương (chân tại x, y): o.straight → khói bay thẳng lên dù gió (cái rợn nhỏ, chối được).
function huong3(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = T(k), w = o.wind ?? 0;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const bx = x + (i - 1) * 6 * s, tx = x + (i - 1) * 13 * s, ty = y - 86 * s;
    ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 3.4 * s; ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + (tx - bx) * 0.35, y - 28 * s); ctx.stroke();
    ctx.strokeStyle = '#6a4a32'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(bx + (tx - bx) * 0.35, y - 28 * s); ctx.lineTo(tx, ty); ctx.stroke();
    const gl = ctx.createRadialGradient(tx, ty, 0, tx, ty, 9 * s); gl.addColorStop(0, 'rgba(255,140,60,0.95)'); gl.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(tx, ty, 9 * s, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(232,232,236,0.62)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(tx, ty);
    for (let j = 1; j < 18; j++) { const dx = o.straight === false ? j * j * 0.8 * s * w : Math.sin(t * 1.1 + j * 0.45 + i) * Math.min(2.5, j * 0.3) * s; ctx.lineTo(tx + dx, ty - j * 15 * s); }
    ctx.stroke();
  }
}
// Cỏ rạp theo gió dọc mặt đất.
function coGio(k, y0, y1, n = 90, w = 1) {
  const { ctx, W } = k, t = T(k); ctx.strokeStyle = '#56622f'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = R(k, i + 2700) * (W + 400) - 200, y = y0 + R(k, i + 2701) * (y1 - y0), b = w * (14 + 8 * Math.sin(t * 3 + i)); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + b * 0.3, y - 14, x + b, y - 20); ctx.moveTo(x + 4, y); ctx.quadraticCurveTo(x + 4 + b * 0.4, y - 10, x + 4 + b * 0.9, y - 13); ctx.stroke(); }
}
// Lá tre bay ngang theo gió.
function laBay(k, w = 1) {
  const { ctx, W, H } = k, t = T(k);
  for (let i = 0; i < 16; i++) { const x = ((R(k, i + 2800) * (W + 600) + t * 420 * w) % (W + 600)) - 300, y = 200 + R(k, i + 2801) * 600 + Math.sin(t * 3 + i) * 30; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 4 + i); P(ctx, '#6e8a3e', 0, () => ctx.ellipse(0, 0, 14, 4, 0, 0, TAU)); ctx.restore(); }
}
// o.photo: tấm in lại giữa hai mộ · o.huong: hương cháy trên hai mộ · o.wind
function deBai(k, o = {}) {
  const { ctx, W, H } = k, t = T(k), w = o.wind ?? 1;
  const g = ctx.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, '#8698a2'); g.addColorStop(1, '#d6d0bc'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 900);
  ctx.fillStyle = 'rgba(244,244,240,0.45)'; for (let i = 0; i < 7; i++) { const x = ((R(k, i + 2900) * (W + 900) + t * 60 * w) % (W + 900)) - 450; ctx.beginPath(); ctx.ellipse(x, 80 + R(k, i + 2901) * 240, 220, 40, 0, 0, TAU); ctx.fill(); }
  // đê: thân đê chạy ngang phía sau, mặt đê là con đường đất
  P(ctx, '#7c8650', 3, () => { ctx.moveTo(-300, 620); ctx.lineTo(-300, 470); ctx.lineTo(W + 300, 450); ctx.lineTo(W + 300, 620); ctx.closePath(); });
  P(ctx, '#b4a47c', 2, () => { ctx.moveTo(-300, 470); ctx.lineTo(W + 300, 450); ctx.lineTo(W + 300, 466); ctx.lineTo(-300, 486); ctx.closePath(); });
  // bãi cỏ
  P(ctx, '#6e7a44', 3, () => { ctx.moveTo(-300, 610); ctx.quadraticCurveTo(960, 580, W + 300, 610); ctx.lineTo(W + 300, H + 300); ctx.lineTo(-300, H + 300); ctx.closePath(); });
  treGio(k, 300, 650, 520, w); treGio(k, 1660, 650, 560, w);
  for (const [x, y, s] of [[450, 700, 0.42], [620, 672, 0.34], [1330, 676, 0.36], [1510, 700, 0.46]]) moXay(k, x, y, s, { old: true });
  coGio(k, 640, 1060, 110, w);
  for (const [x, y] of MO2) moXay(k, x, y, 1);
  if (o.photo) {
    P(ctx, '#8a4a32', 2.5, () => ctx.rect(ANH_MO.x - 26, 836, 52, 26));
    anhBa(k, ANH_MO.x, ANH_MO.y, ANH_MO.s, { hold: true, fresh: true, rot: 0.04 });
  }
  if (o.huong) for (const [x, y] of MO2) huong3(k, x, y - 128, 1, { straight: true });
}
const BAI_SANG = [{ x: 960, y: 300, r: 1700 }];
const baiSang = (k) => shade(k, 0.22, BAI_SANG, { vig: 0.45 });

// ---------- HIỆU ẢNH năm 2026: phông giấy xám xanh, hai đèn hộp, máy ảnh trên chân ba càng, cành đào Tết ----------
const HA26 = { floor: 900, cam: { x: 1420, y: 900 } };
function daoTet(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#3a4a6a', 3, () => { ctx.moveTo(-40, 0); ctx.lineTo(-30, -110); ctx.lineTo(30, -110); ctx.lineTo(40, 0); ctx.closePath(); });
  ctx.strokeStyle = '#4a3020'; ctx.lineCap = 'round';
  const br = [[[0, -110], [-60, -260], [-140, -330]], [[0, -110], [40, -280], [20, -400]], [[0, -110], [90, -220], [170, -270]], [[-60, -260], [-30, -330], [-60, -390]]];
  for (const [a, c, b] of br) { ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(...c, ...b); ctx.stroke(); }
  for (let i = 0; i < 40; i++) { const [a, c, b] = br[i % 4], [px, py] = qpt(a, c, b, 0.3 + R(k, i + 3000) * 0.7); P(ctx, i % 3 ? '#e8a0a8' : '#f2c0c4', 1.5, () => ctx.arc(px + (R(k, i + 3001) - 0.5) * 30, py + (R(k, i + 3002) - 0.5) * 30, 9, 0, TAU)); }
  ctx.restore();
}
function hieuAnh26(k) {
  const { ctx, W, H } = k;
  ctx.fillStyle = '#3a3c42'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.fillStyle = '#2c2e34'; ctx.fillRect(-300, HA26.floor, W + 600, 400);
  // phông giấy cuộn
  P(ctx, '#2a2a2e', 3, () => ctx.roundRect(520, 120, 880, 36, 18));
  const g = ctx.createLinearGradient(0, 150, 0, 960); g.addColorStop(0, '#b8c0c8'); g.addColorStop(1, '#9aa2ac');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(540, 150); ctx.lineTo(1380, 150); ctx.lineTo(1380, 880); ctx.quadraticCurveTo(1380, 960, 1460, 975); ctx.lineTo(460, 975); ctx.quadraticCurveTo(540, 960, 540, 880); ctx.closePath(); ctx.fill();
  const rg = ctx.createRadialGradient(960, 520, 40, 960, 520, 480); rg.addColorStop(0, 'rgba(255,255,255,0.35)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = rg; ctx.fillRect(540, 150, 840, 820);
  // đèn hộp hai bên
  for (const [x, d] of [[380, 1], [1540, -1]]) {
    ctx.strokeStyle = '#1a1a1e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 360); ctx.lineTo(x, 900); ctx.moveTo(x, 900); ctx.lineTo(x - 50, 960); ctx.moveTo(x, 900); ctx.lineTo(x + 50, 960); ctx.stroke();
    ctx.save(); ctx.translate(x, 330); ctx.rotate(d * 0.3); P(ctx, '#1e1e22', 3, () => ctx.rect(-90, -110, 180, 220)); P(ctx, '#f4f2ec', 2, () => ctx.rect(-78 + d * 10, -98, 156, 196)); ctx.restore();
  }
  daoTet(k, 1300, 900, 0.9);
}
// Máy ảnh số trên chân ba càng (tiền cảnh): chân tại (x, y).
function mayAnh26(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#151518'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (const dx of [-80, 0, 80]) { ctx.beginPath(); ctx.moveTo(0, -330); ctx.lineTo(dx, 0); ctx.stroke(); }
  P(ctx, '#202024', 3, () => ctx.roundRect(-70, -420, 140, 90, 14)); P(ctx, '#2a2a30', 3, () => ctx.roundRect(-30, -450, 60, 36, 8));
  P(ctx, '#18181c', 3, () => ctx.ellipse(-96, -376, 34, 40, 0, 0, TAU)); P(ctx, '#3a4a5a', 2, () => ctx.ellipse(-104, -376, 18, 24, 0, 0, TAU));
  ctx.restore();
}
// Tấm ảnh Tết 2026 in màu: TOI_LON (trái) · ME_60 (giữa, tay buông) · CON_GAI (phải). o.marks: độ hiện hai vệt mờ trên hai vai áo mẹ (~0.3).
function anhTet(k, x, y, s = 1, o = {}) {
  const { ctx } = k, W = 560, H = 400, iw = W - 28, ih = H - 28; aim(k, x, 0.8);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.015); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10; P(ctx, '#f6f4ee', 2, () => ctx.rect(-W / 2, -H / 2, W, H), '#9a9488'); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-iw / 2, -ih / 2, iw, ih); ctx.clip();
  const g = ctx.createRadialGradient(0, -30, 20, 0, -30, 330); g.addColorStop(0, '#ccd2d8'); g.addColorStop(1, '#8a929c'); ctx.fillStyle = g; ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
  ctx.fillStyle = '#7a8088'; ctx.fillRect(-iw / 2, 140, iw, ih / 2 - 140);
  daoTet(k, 225, 150, 0.36);
  doll(k, -125, 172, 262, { ...TOI_LON, view: 'front', face: 'happy', arms: 'down', shadow: false, vw: 0 });
  doll(k, 128, 172, 196, { ...CON_GAI, view: 'front', face: 'happy', arms: 'down', shadow: false, vw: 0 });
  doll(k, 0, 176, 262, { ...ME_60, view: 'front', face: 'happy', arms: 'down', shadow: false, vw: 0, lean: -4 });
  // hai vệt mờ sáng trên hai vai áo mẹ, như hai bàn tay ai vừa đặt lên (rất nhẹ)
  const m = o.marks ?? 0.3;
  if (m > 0) for (const sx of [-1, 1]) {
    ctx.save(); ctx.globalAlpha = m; ctx.filter = 'blur(5px)'; ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = '#fffaf0';
    ctx.beginPath(); ctx.ellipse(sx * 30, 44, 20, 8, sx * 0.2, 0, TAU); ctx.fill();
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(sx * (18 + i * 8), 58 + Math.abs(i - 1.5) * -2, 3.6, 11, sx * 0.08, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  // giấy ảnh bóng: vệt phản quang chéo
  const sg = ctx.createLinearGradient(-iw / 2, -ih / 2, iw / 2, ih / 2); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.42, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,0.1)'); sg.addColorStop(0.58, 'rgba(255,255,255,0)');
  ctx.fillStyle = sg; ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
  ctx.restore();
  ctx.restore();
}
// Khung ảnh đôi treo đầu giường: tấm cũ (nhoè, tay buông) + tấm in lại (nắm tay). Tâm (x, y), rộng ~620·s.
function khungDoi(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 10; P(ctx, '#4a2e1c', 4, () => ctx.rect(-310, -150, 620, 300)); ctx.restore();
  P(ctx, '#6a4630', 2, () => ctx.rect(-292, -132, 584, 264)); P(ctx, '#e8e0cc', 2, () => ctx.rect(-276, -116, 552, 232));
  anhBa(k, -136, 0, 0.47, { stain: 1, age: 0.8, rot: 0 });
  anhBa(k, 136, 0, 0.47, { hold: true, fresh: true, rot: 0 });
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(-200, -116); ctx.lineTo(-60, 116); ctx.stroke();
  ctx.restore();
}
// Nhà táng (linh cữu phủ vải đỏ trên xe đẩy, mái cong) — đi về bên trái. (x, y) chân bánh.
function nhaTang(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = LINE; for (const wx of [-150, 150]) { ctx.beginPath(); ctx.arc(wx, -34, 34, 0, TAU); ctx.fill(); }
  P(ctx, '#5a3a24', 3, () => ctx.rect(-220, -80, 440, 30));
  P(ctx, '#8a2a20', 3, () => ctx.roundRect(-190, -200, 380, 124, 14));
  ctx.strokeStyle = '#d8b050'; ctx.lineWidth = 6; ctx.strokeRect(-176, -186, 352, 96);
  for (const px of [-200, 200]) P(ctx, '#7a2418', 2.5, () => ctx.rect(px - 8, -360, 16, 160));
  P(ctx, '#a8302a', 3, () => { ctx.moveTo(-250, -350); ctx.quadraticCurveTo(-120, -400, 0, -420); ctx.quadraticCurveTo(120, -400, 250, -350); ctx.lineTo(220, -330); ctx.lineTo(-220, -330); ctx.closePath(); });
  ctx.strokeStyle = '#d8b050'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-230, -340); ctx.lineTo(230, -340); ctx.stroke();
  ctx.restore();
}

// =====================================================================================
// CHƯƠNG 5 — CUỐN SỔ CỦA ÔNG LÁI ĐÒ
// =====================================================================================
// Hai người ngồi trên sập: bà Nhàn (trái, quay sang phải) · mẹ (phải, quay sang trái). Trả { n, m } (info doll).
function haiNguoi(k, o = {}) {
  zoom(k, 1010, 640, o.z ?? 1.25, () => {
    nhaMe(k, { time: o.time ?? 'day', lit: o.lit });
    khay(k, 1010, NM.sap.y, 0.8, { photos: o.photos });
    const n = ch(k, 880, NM.sap.y, 320, { ...NHAN_T, view: 'side', action: 'sit', face: o.fn ?? 'sad', arms: o.an ?? 'chest', talk: o.tn ?? 0, tears: o.tearN ?? 0, look: o.ln ?? 0 });
    const m = ch(k, 1140, NM.sap.y, 320, { ...ME, view: 'side', flip: true, action: 'sit', face: o.fm ?? 'sad', arms: o.am ?? 'chest', talk: o.tm ?? 0, tears: o.tearM ?? 0 });
    o.extra?.(n, m);
  });
}
const SO_CAT = [
  ['Rằm tháng Sáu, 1985', 'Dông. Đò lật giữa sông. Mười một người, mất bốn.'],
  ['Đêm ấy', 'Tôi bám được mạn đò úp. Tôi thấy hết. Tôi không dám nói.'],
  ['Năm 2004', 'Hai đứa nó chết vì đỡ con Lụa. Con Lụa không ăn mạng ai.'],
];

export const s25 = {
  sfx: [['creak', ['b', 0.2], 0.3], ['wind', ['b', 3.4], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // bà Nhàn ngồi trên sập, mở cái túi vải đặt trong lòng
      const op = k.at(k.cue('a', 2), 1.2);
      haiNguoi(k, { fn: 'sad', fm: 'blank', an: { r: [[8, 8], [15, 12]] }, extra: (n) => tuiVai(k, n.hand[0] + 6, n.hand[1] + 34, 0.62, op) });
      trongNgay(k);
      if (k.t < k.cue('a', 3)) chapter(k, 5, 'Cuốn Sổ Của Ông Lái Đò');
      return;
    }
    const m1 = k.cue('b', 3.4), m2 = k.cue('b', 6.3);
    if (k.t < m1) {
      // cận: cuốn sổ nhỏ bìa đã mủn vừa lấy ra khỏi túi vải
      banGo(k); aim(k, 960);
      tuiVai(k, 640, 800, 1.5, 1);
      const lift = k.at('b', 1.4);
      soCu(k, lerp(780, 1010, lift), lerp(700, 560, lift), 1.35, { rot: lerp(-0.4, -0.06, lift) });
      banTay(k, lerp(780, 1010, lift) + 150, lerp(700, 560, lift) + 190, 1, -2.4, NHAN.skin, { sleeve: NHAN.top });
      shade(k, 0.42, [{ x: 960, y: 540, r: 700, warm: 1 }], { vig: 0.6 });
      return;
    }
    if (k.t < m2) {
      // hồi tưởng 1985: ông Cát chèo chuyến đò ngang
      song(k, { time: 'day' });
      const b = nhip(k), c = ch(k, 1150, 812 + b, 340, { ...CAT, view: 'side', flip: true, face: 'calm', arms: { r: [[10, 6], [16, 14]] } });
      doNgang(k, 960, 830, 0.8, { load: true });
      maiCheo(k, c.hand[0] - 40, c.hand[1] - 60, c.hand[0] + 200, 930);
      ngay(k, 0.24); cold(k);
      tag(k, 'NĂM 1985', m1);
      return;
    }
    if (k.t < k.cue('c')) {
      // từ hôm ấy: ông ngồi trên bến, mái chèo bỏ dưới đất, con đò buộc cọc
      song(k, { time: 'dusk', bank: true });
      doNgang(k, 760, 870, 0.7, {});
      maiCheo(k, 60, 752, 330, 744);
      ch(k, 250, 762, 330, { ...CAT, view: 'side', action: 'sit', face: 'blank', arms: 'chest', look: 0.3 });
      shade(k, 0.45, [{ x: 1500, y: 500, r: 1300, warm: 1 }, { x: 300, y: 600, r: 500 }], { vig: 0.5 }); cold(k);
      return;
    }
    // năm 2004: ông Cát già nằm, gọi bà Nhàn sang; rồi (cận) hai bàn tay trao cuốn sổ
    const { ctx } = k;
    if (k.t < k.cue('c', 2.6)) {
      zoom(k, 1160, 660, 1.25, () => {
        buong(k, { net: 0.12 }, () => {
          lie(k, 1430, 706, 300, { ...CAT_GIA, view: 'side', face: 'sad', arms: 'chest', lean: -4 });
          P(ctx, '#7a5a5a', 3, () => { ctx.moveTo(1295, 746); ctx.quadraticCurveTo(1302, 690, 1350, 684); ctx.lineTo(1420, 690); ctx.quadraticCurveTo(1450, 700, 1450, 746); ctx.closePath(); });
        });
        P(ctx, '#3a2818', 3, () => ctx.rect(1250, 300, 190, 150)); P(ctx, '#c8c4b0', 0, () => ctx.rect(1262, 312, 166, 126));
        ctx.strokeStyle = '#3a2818'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1345, 312); ctx.lineTo(1345, 438); ctx.moveTo(1262, 375); ctx.lineTo(1428, 375); ctx.stroke();
        ch(k, 990, 900, 300, { ...NHAN_T, view: 'side', action: 'sit', face: 'sad', arms: 'chest' });
      });
      shade(k, 0.55, [{ x: 1300, y: 420, r: 700, warm: 1 }, { x: 1140, y: 700, r: 500 }], { vig: 0.55 }); nho(k);
    } else {
      // cận: bàn tay già của ông đưa cuốn sổ, tay bà Nhàn đón lấy
      ctx.fillStyle = '#8a7a64'; ctx.fillRect(-300, -300, 2520, 1680); aim(k, 960);
      ctx.strokeStyle = 'rgba(60,44,30,0.25)'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-300, 300 + i * 90); ctx.quadraticCurveTo(960, 270 + i * 90 + Math.sin(i) * 30, 2220, 310 + i * 90); ctx.stroke(); }
      soCu(k, 960, 560, 0.95, { rot: -0.05 });
      banTay(k, lerp(700, 770, k.at(k.cue('c', 2.6), 1.6)), 610, 1.1, -0.12, NHAN.skin, { sleeve: NHAN.top });
      banTay(k, 1150, 520, 1.1, Math.PI + 0.12, CAT_GIA.skin, { sleeve: CAT_GIA.top });
      shade(k, 0.4, [{ x: 960, y: 520, r: 760, warm: 1 }], { vig: 0.6 }); nho(k);
    }
    tag(k, 'NĂM 2004', 'c');
  },
};

export const s26 = {
  sfx: [['thunder', ['a', 0.1], 0.45], ['whoosh', ['b', 0.2], 0.3], ['thunder', 'c', 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // đò lật: ông Cát bám được vào đuôi đò úp, giữa dông
      dongDem(k, { cat: true, catLook: -0.4 });
      dongSang(k, { flash: k.cue('a', 0.15) });
      tag(k, 'CHIỀU RẰM THÁNG SÁU · 1985', 'a');
      return;
    }
    const m = k.cue('b', 4.3);
    if (k.t < m) {
      // Hạnh và Mến bơi lại, mỗi đứa một bên, đẩy mẹ lên đáy đò úp
      dongDem(k, { lua: true, rise: k.at('b', 2.4, 'inOut'), girls: true, cat: true, catVw: 0 });
      dongSang(k);
      return;
    }
    if (k.t < k.cue('c')) {
      // gần hơn: mẹ ngất trên đáy đò, hai đứa giữ chặt hai tay mẹ
      zoom(k, 960, 630, 1.6, () => dongDem(k, { lua: true, girls: true, fH: 'fear', fM: 'angry' }));
      dongSang(k, { a: 0.45 });
      return;
    }
    // sóng mỗi lúc một to; đáy đò úp chỉ đủ chỗ cho một người
    zoom(k, 960, 640, 0.82, () => dongDem(k, { lua: true, girls: true, wave: 1.7 }));
    dongSang(k, { a: 0.55, flash: k.cue('c', 0.1) });
    quote(k, 'Mạn đò chỉ đủ chỗ cho một người.', 'c', { size: 56 });
  },
};

export const s27 = {
  sfx: [['whoosh', 'b', 0.5], ['heartbeat', ['b', 5.2], 0.35], ['thunder', ['c', 0.3], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // Mến hét lên
      zoom(k, M_X - 30, 630, 2.1, () => dongDem(k, { lua: true, girls: true, fM: 'shock', tM: k.t > k.cue('q') ? 0.85 : 0 }));
      dongSang(k, { a: 0.45 });
      quote(k, 'Hạnh ơi, giữ con Lụa!', 'q', { size: 62 });
      return;
    }
    const w1 = k.cue('b', 2.6), w2 = k.cue('b', 5);
    if (k.t < w1) {
      // một con sóng nữa ập tới, phủ trắng
      const u = k.at('b', 1.7, 'inOut');
      dongDem(k, { lua: true, girls: u < 0.55, wave: 1.6 });
      songAp(k, u);
      dongSang(k, { a: 0.42 });
      return;
    }
    if (k.t < w2) {
      // nước rút: trên đáy đò chỉ còn mẹ
      dongDem(k, { lua: true, fists: true, wave: 1.2 });
      botRut(k, 1 - k.at(w1, 2.2, 'linear'));
      dongSang(k, { a: 0.5 });
      return;
    }
    if (k.t < k.cue('c')) {
      // gần hơn: hai bàn tay mẹ vẫn nắm, như đang nắm tay ai — mà hai bên chỉ còn nước
      zoom(k, 960, 668, lerp(1.6, 2.05, k.at(w2, 3, 'linear')), () => dongDem(k, { lua: true, fists: true, wave: 0.9 }));
      dongSang(k, { a: 0.48 });
      return;
    }
    // ông Cát bám đuôi đò, nhìn theo vào màn mưa
    zoom(k, 1350, 620, 2.0, () => dongDem(k, { lua: true, luaVw: 0, fists: true, cat: true, catFace: 'sad', catTears: 0.6, catLook: -0.6 }));
    dongSang(k, { a: 0.5 });
  },
};

export const s28 = {
  sfx: [['wind', 'a', 0.25], ['heartbeat', 'q', 0.3]],
  draw(k) {
    const a2 = k.cue('a', 3.5);
    if (k.t < a2) {
      // đám tang Hạnh (1985): bà Nhàn chỉ thẳng mặt mẹ; ông Cát đứng xa ở cổng
      up(k, () => {
        sanNha(k, { time: 'day', gateOpen: true });
        ch(k, 900, 975, 310, { ...DAN_TANG, view: 'side', face: 'sad', arms: 'chest', vw: 0 });
        ch(k, 1010, 975, 320, { ...NHAN_TANG, view: 'side', face: 'angry', arms: 'point' });
        ch(k, 1210, 975, 310, { ...LUA, view: 'side', flip: true, face: 'cry', tears: 0.7, arms: 'chest', tilt: 10 });
        ch(k, 1520, 975, 300, { ...CAT, view: 'side', flip: true, face: 'fear', arms: 'down' });
      });
      ngay(k, 0.3); cold(k);
      tag(k, 'ĐÁM TANG HẠNH · 1985', 'a');
      return;
    }
    if (k.t < k.cue('b')) { mat(k, CAT, { face: 'fear', look: -0.7, bg: '#18202a' }); cold(k); return; }
    if (k.t < k.cue('q')) {
      // năm 2004: ông Cát già ngồi viết sổ bên đèn dầu
      const { ctx } = k;
      zoom(k, 1050, 700, 1.35, () => {
        black(k, '#2a2016');
        P(ctx, '#3a2c20', 0, () => ctx.rect(-300, 880, 2520, 600));
        P(ctx, '#5a3e28', 3.5, () => ctx.rect(960, 760, 360, 26)); for (const x of [980, 1280]) P(ctx, '#4a3020', 3, () => ctx.rect(x, 786, 20, 100));
        soMo(k, 1080, 744, 0.9); oil(k, 1240, 762, 0.8);
        ch(k, 900, 880, 330, { ...CAT_GIA, view: 'side', action: 'sit', face: 'sad', arms: { r: [[10, 4], [21, 2]] } });
      });
      shade(k, 0.7, [{ x: 1300, y: 600, r: 700, warm: 1, flicker: 1 }], { vig: 0.55 }); nho(k);
      tag(k, 'NĂM 2004', 'b');
      return;
    }
    if (k.t < k.cue('c')) {
      so(k, 0, 0, 1, { lines: SO_CAT, n: 3, hi: 2, shaky: true });
      shade(k, 0.4, [{ x: 960, y: 540, r: 900, warm: 1 }], { vig: 0.55 }); nho(k);
      quote(k, 'Hai đứa nó chết vì đỡ con Lụa. Con Lụa không ăn mạng ai.', 'q', { color: AMBER, size: 56 });
      return;
    }
    // bà Nhàn ngồi ở hiên nhà ông Cát đến tối
    zoom(k, 960, 640, 1.3, () => {
      sanNha(k, { time: 'dusk' });
      const n = ch(k, 900, 830, 320, { ...NHAN, hat: null, view: 'side', action: 'sit', face: 'cry', tears: 0.6, arms: 'hold' });
      soCu(k, n.hand[0] - 4, n.hand[1] + 4, 0.22, { rot: 1.45 });
    });
    shade(k, 0.55, [{ x: 1700, y: 520, r: 1300, warm: 1 }, { x: 900, y: 700, r: 400 }], { vig: 0.55 }); nho(k);
  },
};

export const s29 = {
  draw(k) {
    const kq = k.cue('a', 1.8), q2 = k.cue('q', 3.1), mq = k.cue('q', 3.1);
    if (k.t < kq) { haiNguoi(k, { fn: 'cry', tearN: 0.5, fm: 'blank', ln: 0.5 }); trongNgay(k); return; }
    const quy = (cx, fn) => zoom(k, cx, 640, 1.2, () => {
      nhaMe(k, { time: 'day' }); khay(k, 1010, NM.sap.y, 0.8, { photos: true });
      fn();
    });
    if (k.t < mq) {
      // mẹ đứng bật dậy; bà Nhàn quỳ xuống giữa nhà, như mẹ đã quỳ ở cổng lúc trưa
      quy(1390, () => {
        ch(k, 1470, NM.floor, 330, { ...ME, view: 'side', flip: true, face: 'shock', arms: 'chest' });
        ch(k, 1320, NM.floor, 320, { ...NHAN_T, view: 'side', action: 'kneel', face: 'cry', tears: 0.8, arms: { r: [[10, -2], [18, -8]] }, talk: after2(k, 'q') ? 0.5 : 0 });
      });
      trongNgay(k);
      quote(k, 'Bác sai rồi, Lụa ạ. Hai mươi năm nay bác mang tội với con.', 'q', { size: 54 });
      return;
    }
    if (k.t < k.cue('c')) {
      mat(k, NHAN_T, { face: 'cry', tears: 1, talk: 0.5, bg: '#1e1812' });
      quote(k, 'Con Hạnh nhà bác, nó thương con, nó cứu con.', q2, { color: AMBER, size: 56 });
      return;
    }
    // hai người đàn bà ôm nhau khóc giữa nhà; bố đứng ở cửa, quay mặt đi
    quy(1460, () => {
      ch(k, 1660, NM.floor, 340, { ...BO, view: 'side', face: 'sad', arms: 'down' });
      ch(k, 1415, NM.floor, 320, { ...ME, view: 'side', flip: true, action: 'kneel', face: 'cry', tears: 1, arms: { r: [[10, -2], [20, 0]] } });
      ch(k, 1330, NM.floor, 320, { ...NHAN_T, view: 'side', action: 'kneel', face: 'cry', tears: 1, arms: { r: [[10, -2], [21, 0]] } });
    });
    trongNgay(k);
  },
};
// =====================================================================================
// CHƯƠNG 6 — PHIM GỐC
// =====================================================================================
export const s30 = {
  sfx: [['creak', ['b', 0.6], 0.3], ['click', ['b', 4.2], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // bà Nhàn đưa thêm một gói giấy nhỏ
      haiNguoi(k, {
        fn: 'sad', fm: 'blank', an: { r: [[10, 0], [22, -3]] }, am: { r: [[10, 2], [18, 0]] },
        extra: (n) => goiGiay(k, n.hand[0] + 30, n.hand[1] - 6, 0.24),
      });
      trongNgay(k);
      if (k.t < k.cue('a', 3)) chapter(k, 6, 'Phim Gốc');
      return;
    }
    const m = k.cue('b', 4.1);
    if (k.t < m) {
      // ông thợ ảnh già tìm cuộn phim năm 1985 trong tủ phim
      tuPhim(k, { open: k.at(k.cue('b', 1), 1.2), row: 5 });
      ch(k, 1250, 900, 330, { ...THO_ANH_05, view: 'side', flip: true, face: 'calm', arms: { r: [[10, -2], [21, -6]] } });
      shade(k, 0.55, [{ x: 1300, y: 200, r: 900, warm: 1 }], { vig: 0.55 });
      tag(k, 'HIỆU ẢNH ÁNH HỒNG · THÁI BÌNH', 'b');
      return;
    }
    if (k.t < k.cue('c')) { soiPhim(k); shade(k, 0.25, [{ x: 960, y: 540, r: 800, warm: 1 }], { vig: 0.6 }); return; }
    // tấm in lại từ phim gốc hiện dần trong khay thuốc
    khayHien(k);
    shade(k, 0.35, [{ x: 960, y: 520, r: 760, warm: 1 }], { vig: 0.6 });
  },
};

// Bàn có tấm ảnh in lại (to), hai tay mẹ giữ hai mép dưới.
function anhTrenTay(k, z = 1.45) {
  banGo(k);
  anhBa(k, 960, 500, z, { hold: true, fresh: true, rot: -0.015 });
  banTay(k, 960 - 262 * z, 500 + 186 * z, 0.95, -1.0, ME.skin, { sleeve: ME.top });
  banTay(k, 960 + 262 * z, 500 + 186 * z, 0.95, Math.PI + 1.0, ME.skin, { sleeve: ME.top });
}
export const s31 = {
  sfx: [['heartbeat', 'b', 0.4]],
  draw(k) {
    const { ctx } = k;
    const a1 = k.cue('a', 1.8);
    if (k.t < a1) {
      // mẹ mở gói giấy
      banGo(k); aim(k, 960);
      goiGiay(k, 960, 540, 1.8, k.at(k.cue('a', 0.2), 1.3), () => anhBa(k, 0, 0, 0.5, { hold: true, fresh: true, rot: 0 }));
      shade(k, 0.35, [{ x: 960, y: 520, r: 800, warm: 1 }], { vig: 0.55 });
      return;
    }
    if (k.t < k.cue('b')) {
      // lần đầu thấy rõ mặt Hạnh và Mến
      zoom(k, 960, 470, lerp(1, 1.12, k.at(a1, 5, 'linear')), () => anhTrenTay(k));
      shade(k, 0.3, [{ x: 960, y: 500, r: 860, warm: 1 }], { vig: 0.55 });
      return;
    }
    const b1 = k.cue('b', 1.7);
    if (k.t < b1) { mat(k, ME, { face: 'shock', arms: 'hold', bg: '#1a1410' }); return; }
    if (k.t < k.cue('c')) {
      // máy quay dừng ở hai bàn tay đang nắm
      const z = lerp(1.25, 2.5, k.at(b1, 2.6, 'inOut'));
      zoom(k, 960, 625, z, () => anhTrenTay(k));
      shade(k, 0.32, [{ x: 960, y: 600, r: 700, warm: 1 }], { vig: 0.6 });
      return;
    }
    // đặt tấm ảnh cũ cạnh tấm in lại
    banGo(k);
    const p = k.at('c', 1.1, 'out');
    anhBa(k, 1182, 520, 0.86, { hold: true, fresh: true, rot: 0.02 });
    anhBa(k, lerp(400, 738, p), 520 + (1 - p) * 40, 0.86, { stain: 1, age: 0.8, rot: lerp(-0.2, -0.035, p) });
    banTay(k, lerp(400, 738, p) - 170, 700, 0.9, -0.9, ME.skin, { sleeve: ME.top });
    shade(k, 0.32, [{ x: 960, y: 520, r: 900, warm: 1 }], { vig: 0.55 });
  },
  vs: (k) => (k.t > k.cue('c') ? 1.05 : 1.2),
};

export const s32 = {
  sfx: [['tick', 'c', 0.25]],
  draw(k) {
    const { ctx } = k;
    if (k.t < k.cue('q')) { haiNguoi(k, { fn: 'blank', fm: 'blank', photos: true }); trongNgay(k); return; }
    if (k.t < k.cue('b')) {
      mat(k, ME, { face: 'sad', talk: 0.35, look: -0.3, bg: '#1a1410' });
      quote(k, 'Hôm ấy không ai nắm tay ai. Con Hạnh sợ, còn đứng xích ra.', 'q', { size: 54 });
      return;
    }
    const b2 = k.cue('b', 2.9);
    if (k.t < b2) {
      // bà Nhàn cầm hai tấm ảnh, nhìn đi nhìn lại
      const lk = Math.sin(k.t * 1.6) > 0 ? -0.8 : 0.8;
      zoom(k, 960, 640, 1.5, () => {
        nhaMe(k, { time: 'day' });
        const x = 960, y = NM.sap.y, n = ch(k, x, y, 330, { ...NHAN_T, view: 'front', action: 'sit', face: 'sad', look: lk, lean: -4, arms: { r: [[8, 2], [13, -7]], l: [[8, 2], [13, -7]] } });
        const [hx, hy] = [x + 26 * 3.75, y + (-48 + 6 - 7 + 15.4) * 3.75];
        anhBa(k, hx + 30, hy - 40, 0.24, { hold: true, fresh: true, rot: 0.08 });
        anhBa(k, 2 * x - hx - 30, hy - 40, 0.24, { stain: 1, age: 0.8, rot: -0.08 });
      });
      trongNgay(k);
      return;
    }
    if (k.t < k.cue('c')) {
      // mẩu giấy của ông thợ ảnh: "Phim gốc, không sửa gì."
      banGo(k);
      anhBa(k, 760, 400, 0.62, { stain: 1, age: 0.8, rot: -0.05 });
      anhBa(k, 1160, 400, 0.62, { hold: true, fresh: true, rot: 0.04 });
      ctx.save(); ctx.translate(960, 720); ctx.rotate(-0.03);
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; P(ctx, '#ece4cc', 2, () => ctx.rect(-330, -80, 660, 160)); ctx.restore();
      ctx.strokeStyle = 'rgba(90,120,150,0.3)'; ctx.lineWidth = 2; for (const yy of [-36, 4, 44]) { ctx.beginPath(); ctx.moveTo(-310, yy); ctx.lineTo(310, yy); ctx.stroke(); }
      ctx.fillStyle = 'rgba(36,48,84,0.95)'; ctx.font = 'italic 500 44px "Be Vietnam Pro", Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('Phim gốc, không sửa gì.', 0, 12);
      ctx.restore();
      shade(k, 0.35, [{ x: 960, y: 560, r: 860, warm: 1 }], { vig: 0.55 });
      return;
    }
    // khoảng lặng: cả nhà ngồi im, chiều xuống
    nhaMe(k, { time: 'dusk', lit: true }); khay(k, 1010, NM.sap.y, 0.8, { photos: true });
    ch(k, 880, NM.sap.y, 320, { ...NHAN_T, view: 'side', action: 'sit', face: 'sad', arms: 'chest' });
    ch(k, 1140, NM.sap.y, 320, { ...ME, view: 'side', flip: true, action: 'sit', face: 'blank', arms: 'hold' });
    ch(k, 1420, NM.floor, 280, { ...TOI, view: 'side', flip: true, face: 'sad', arms: 'chest' });
    shade(k, 0.58, [{ x: NM.lamp.x, y: 160, r: 900, warm: 1 }, { x: 1640, y: 560, r: 500, warm: 1 }], { vig: 0.55 });
  },
};

// ---------- BẾN MÍA: bờ đất rộng (mép bờ ở BM.edge), cọc buộc đò, con đò neo bên phải ----------
const BM = { edge: 880, boat: { x: 1300, y: 880, s: 0.82 } };
function benMia(k, o = {}) {
  const { ctx, H } = k, time = o.time ?? 'day', d = time === 'dusk' ? -0.2 : 0;
  song(k, { time });
  P(ctx, vary('#8a6a48', d), 3, () => { ctx.moveTo(-300, 760); ctx.lineTo(BM.edge, 760); ctx.quadraticCurveTo(BM.edge + 140, 860, BM.edge + 180, H + 300); ctx.lineTo(-300, H + 300); ctx.closePath(); });
  ctx.strokeStyle = vary('#6a7a3a', d); ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 40; i++) { const x = -260 + i * 28 + R(k, i + 3300) * 14; if (x > BM.edge - 10) continue; ctx.beginPath(); ctx.moveTo(x, 762); ctx.lineTo(x - 5, 746); ctx.moveTo(x, 762); ctx.lineTo(x + 6, 748); ctx.stroke(); }
  ctx.fillStyle = vary('#6e5238', d); for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 3320) * 1100 - 200, 800 + R(k, i + 3321) * 240, 18, 5, 0, 0, TAU); ctx.fill(); }
  for (const px of [BM.edge + 60, BM.edge + 110]) P(ctx, vary('#5a4030', d), 2, () => ctx.rect(px, 790, 14, 170));
  treGio(k, 140, 770, 430, 0.12);
}
const doNeo = (k) => doNgang(k, BM.boat.x, BM.boat.y, BM.boat.s, {});
export const s33 = {
  sfx: [['wind', 'a', 0.3], ['creak', ['c', 1.4], 0.35]],
  draw(k) {
    const b = nhip(k);
    if (k.t < k.cue('b')) {
      // về Bến Mía: bố, tôi, mẹ đi dọc bờ sông
      const p = k.at('a', 5.6, 'linear'), xm = lerp(470, 720, p), act = p < 1 ? 'walk' : 'stand';
      benMia(k); doNeo(k);
      ch(k, xm - 230, 760, 340, { ...BO, view: 'side', action: act, face: 'calm', arms: 'down' });
      ch(k, xm - 110, 760, 270, { ...TOI, view: 'side', action: act, face: 'calm', arms: 'down' });
      ch(k, xm, 760, 320, { ...ME, view: 'side', action: act, face: 'blank', arms: 'down' });
      ngay(k, 0.2);
      tag(k, 'RẰM THÁNG SÁU · 2005', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      // mẹ đứng rất lâu trước bến đò
      zoom(k, 860, 600, 1.3, () => {
        benMia(k); doNeo(k);
        ch(k, 610, 760, 340, { ...BO, view: 'side', face: 'sad', arms: 'down', vw: 0 });
        ch(k, 700, 760, 270, { ...TOI, view: 'side', face: 'sad', arms: 'chest', vw: 0 });
        ch(k, 850, 760, 320, { ...ME, view: 'side', face: 'fear', arms: 'chest' });
      });
      ngay(k, 0.22);
      return;
    }
    // mẹ nắm tay tôi, bước xuống đò; con trai ông Cát đứng đuôi đò chờ
    const p = k.at(k.cue('c', 0.3), 2.4, 'inOut'), xm = lerp(840, 1100, p), act = p > 0 && p < 1 ? 'walk' : 'stand';
    const ym = p < 0.35 ? 760 : lerp(760, 850, (p - 0.35) / 0.65), pt = cl((p - 0.15) / 0.85), yt = pt < 0.35 ? 760 : lerp(760, 850, (pt - 0.35) / 0.65);
    benMia(k);
    ch(k, 620, 760, 340, { ...BO, view: 'side', face: 'calm', arms: 'down', vw: 0 });
    const cc = ch(k, 1520, 850 + b, 330, { ...CON_CAT, view: 'side', flip: true, face: 'calm', arms: { r: [[10, 2], [18, 8]] } });
    ch(k, lerp(750, 1010, pt), yt, 270, { ...TOI, view: 'side', action: act, face: 'calm', arms: { r: [[6, 8], [14, 10]] } });
    ch(k, xm, ym, 320, { ...ME, view: 'side', action: act, face: 'fear', arms: { l: [[-6, 8], [-12, 12]], r: [[3, 13], [3, 25]] } });
    doNeo(k);
    maiCheo(k, cc.hand[0] - 30, cc.hand[1] - 60, cc.hand[0] + 170, 970);
    ngay(k, 0.2);
  },
};

export const s34 = {
  sfx: [['creak', 'b', 0.3], ['wind', 'c', 0.25]],
  draw(k) {
    const b = nhip(k);
    // trên đò giữa sông: mẹ + tôi ngồi mũi đò, con trai ông Cát đứng đuôi đò chèo
    const tren = (o = {}) => {
      song(k, { time: 'day' });
      const cc = ch(k, 1200, 812 + b, 340, { ...CON_CAT, view: 'side', flip: true, face: 'calm', arms: { r: [[10, 2], [18, 8]] }, talk: o.tc ?? 0, vw: o.vc ?? 1 });
      ch(k, 905, 830 + b, 260, { ...TOI, view: 'side', action: 'sit', face: o.ft ?? 'sad', arms: { l: [[-4, 6], [-11, 9]] }, vw: o.vt ?? 1 });
      ch(k, 820, 830 + b, 300, { ...ME, view: 'side', action: 'sit', face: o.fm ?? 'sleep', tears: o.tm ?? 0, arms: { r: [[6, 6], [14, 9]] }, vw: o.vm ?? 1 });
      doNgang(k, 960, 840, 0.85, {});
      maiCheo(k, cc.hand[0] - 30, cc.hand[1] - 70, cc.hand[0] + 210, 960);
    };
    const a2 = k.cue('a', 2.5);
    if (k.t < a2) { zoom(k, 880, 680, 1.35, () => tren()); ngay(k, 0.2); return; }
    if (k.t < k.cue('b')) {
      // cận: tay mẹ siết chặt tay tôi
      banGo(k, '#5a4430'); aim(k, 960);
      haiTay(k, 960, 560, 1.2, { skin: ME.skin, sleeve: ME.top }, { skin: TOI.skin, sleeve: TOI.top });
      shade(k, 0.25, [{ x: 960, y: 540, r: 800 }], { vig: 0.55 });
      return;
    }
    if (k.t < k.cue('q')) { tren({ vm: 0.6, vt: 0.6 }); ngay(k, 0.2); return; }
    if (k.t < k.cue('c')) {
      zoom(k, 1120, 640, 1.4, () => tren({ tc: 0.5 }));
      ngay(k, 0.2);
      quote(k, 'Bố em dặn, nếu có ngày cô Lụa về, thì chở cô không lấy tiền.', 'q', { size: 54 });
      return;
    }
    // mẹ mở mắt, nhìn xuống mặt nước, khóc thành tiếng
    mat(k, ME, { view: 'side', face: 'cry', tears: 1, tilt: 12, arms: 'chest', bg: '#2a3036', glow: 'rgba(170,180,170,0.4)', a: 0.3 });
  },
};

export const s35 = {
  sfx: [['wind', 'a', 0.35], ['wind', 'c', 0.3]],
  vx: [[0, 1010], ['b', 960, 'cut']],
  draw(k) {
    const a2 = k.cue('a', 3.6);
    if (k.t < k.cue('b')) {
      // hai ngôi mộ cạnh nhau ven đê; bà Nhàn và mẹ Mến đợi sẵn; từ a2: mẹ và tôi đi tới
      const p = k.at(a2, 3.2, 'linear'), act = p > 0 && p < 1 ? 'walk' : 'stand';
      up(k, () => {
        deBai(k);
        ch(k, 1300, 900, 300, { ...NHAN, view: 'side', flip: true, face: 'sad', arms: 'chest' });
        ch(k, 1380, 905, 290, { ...ME_MEN, view: 'side', flip: true, face: 'sad', arms: 'down' });
        if (k.t > a2) { ch(k, lerp(520, 650, p), 960, 270, { ...TOI, view: 'side', action: act, face: 'sad', arms: 'down' }); ch(k, lerp(610, 750, p), 960, 320, { ...ME, view: 'side', action: act, face: 'sad', arms: 'chest' }); }
      });
      baiSang(k);
      return;
    }
    const placed = after2(k, 'b', 1.8);
    if (k.t < k.cue('c')) {
      // mẹ thắp hương, đặt tấm ảnh in lại vào giữa hai ngôi mộ
      zoom(k, 960, 760, 1.35, () => up(k, () => {
        deBai(k, { photo: placed, huong: true });
        ch(k, 880, 950, 320, { ...ME, view: 'side', action: 'kneel', face: 'sad', arms: placed ? 'chest' : { r: [[10, -4], [22, -10]] } });
        if (!placed) anhBa(k, 935, 812, 0.17, { hold: true, fresh: true, rot: 0.1 });
      }));
      baiSang(k);
      return;
    }
    if (k.t < k.cue('q')) {
      // cận: tấm ảnh giữa hai ngôi mộ, khói hương
      zoom(k, ANH_MO.x, 760, 2.4, () => up(k, () => deBai(k, { photo: true, huong: true })));
      aim(k, 960);
      baiSang(k);
      return;
    }
    // mẹ nói với hai ngôi mộ
    zoom(k, 960, 760, 1.3, () => up(k, () => {
      deBai(k, { photo: true, huong: true });
      ch(k, 880, 950, 320, { ...ME, view: 'side', action: 'kneel', face: 'sad', tears: 0.4, arms: 'chest', talk: 0.35 });
    }));
    baiSang(k);
    quote(k, 'Chị em mình chụp lại một kiểu nhé. Lần này em đứng giữa, các chị nắm tay em.', 'q', { color: AMBER, size: 54 });
  },
};

export const s35b = {
  sfx: [['wind', 'c', 0.45]],
  draw(k) {
    const a2 = k.cue('a', 4.6);
    const ngoi = (o = {}) => up(k, () => {
      deBai(k, { photo: true, huong: true, wind: o.wind ?? 1 });
      ch(k, 1235, 905, 300, { ...NHAN, view: 'side', flip: true, face: 'sad', arms: 'chest', vw: 0 });
      ch(k, 1310, 910, 290, { ...ME_MEN, view: 'side', flip: true, face: 'sad', arms: 'down', vw: 0 });
      ch(k, 700, 975, 280, { ...TOI, view: 'side', face: 'sad', arms: 'down' });
      ch(k, 880, 955, 320, { ...ME, view: 'side', action: 'sit', face: o.fm ?? 'sad', tears: o.tm ?? 0.3, arms: 'chest', talk: o.talk ?? 0 });
    });
    if (k.t < a2) { ngoi(); baiSang(k); laBay(k, 0.6); return; }
    if (k.t < k.cue('b')) { zoom(k, 900, 720, 1.6, () => ngoi({ talk: 0.35, fm: 'calm' })); baiSang(k); return; }
    if (k.t < k.cue('c')) { mat(k, ME, { view: 'side', face: 'happy', tears: 0.5, talk: 0.3, tilt: 6, bg: '#3a4044', glow: 'rgba(200,200,190,0.35)', a: 0.28 }); return; }
    const c2 = k.cue('c', 3.6);
    if (k.t < c2) {
      // gió thổi rạp tre, mà khói hương bay thẳng lên
      zoom(k, 970, 640, 1.9, () => up(k, () => deBai(k, { photo: true, huong: true, wind: 1.5 })));
      aim(k, 960);
      baiSang(k); laBay(k, 1.4);
      return;
    }
    ngoi({ wind: 1.5 }); baiSang(k); laBay(k, 1.4);
  },
};

export const s36 = {
  draw(k) {
    // chiều: người già trong làng sang sân nhà bà Nhàn
    const san = (o = {}) => up(k, () => {
      sanNha(k, { time: 'day' });
      ch(k, 650, 975, 300, { ...BA_LANG, view: 'side', face: 'calm', arms: 'chest', vw: o.vl ?? 1 });
      ch(k, 790, 975, 320, { ...ONG_LANG, view: 'side', face: 'sad', arms: 'down', vw: o.vl ?? 1 });
      if (!o.noCu) ch(k, 930, 975, 300, { ...BA_CU, view: 'side', face: 'blank', arms: 'chest', vw: o.vl ?? 1 });
      o.fn?.();
    });
    const nang = () => sh(k, 0.3, [{ x: 200, y: 400, r: 1500, warm: 1 }], { vig: 0.5 });
    if (k.t < k.cue('b')) {
      san({ fn: () => { ch(k, 1090, 975, 320, { ...NHAN_T, view: 'side', flip: true, face: 'sad', arms: 'chest' }); ch(k, 1210, 975, 320, { ...ME, view: 'side', flip: true, face: 'sad', arms: 'chest' }); } });
      nang();
      return;
    }
    if (k.t < k.cue('c')) {
      // bà Nhàn đọc to dòng chữ trong cuốn sổ
      zoom(k, 1080, 700, 1.4, () => san({ vl: 0.4, fn: () => {
        const n = ch(k, 1090, 975, 330, { ...NHAN_T, view: 'front', face: 'sad', talk: 0.5, lean: -4, arms: { r: [[6, 8], [2, 13]], l: [[6, 8], [2, 13]] } });
        soMo(k, 1090, n.hand[1] - 22, 0.72);
        ch(k, 1250, 975, 320, { ...ME, view: 'side', flip: true, face: 'sad', tears: 0.4, arms: 'chest', vw: 0.5 });
      } }));
      nang();
      return;
    }
    const c2 = k.cue('c', 3.7);
    if (k.t < c2) {
      // một bà cụ đến cầm tay mẹ rất lâu
      zoom(k, 1080, 700, 1.3, () => san({ vl: 0.3, noCu: true, fn: () => {
        ch(k, 1150, 975, 320, { ...ME, view: 'side', flip: true, face: 'cry', tears: 0.7, arms: { r: [[10, 4], [21, 6]] } });
        ch(k, 1020, 975, 300, { ...BA_CU, view: 'side', face: 'cry', tears: 0.5, arms: { r: [[10, 4], [22, 6]] } });
      } }));
      nang();
      return;
    }
    banGo(k, '#6a5038'); aim(k, 960);
    haiTay(k, 960, 560, 1.2, { skin: BA_CU.skin, sleeve: BA_CU.top }, { skin: ME.skin, sleeve: ME.top });
    shade(k, 0.28, [{ x: 760, y: 420, r: 900, warm: 1 }], { vig: 0.55 });
  },
};

// =====================================================================================
// CHƯƠNG 7 — NGƯỜI ĐỨNG GIỮA
// =====================================================================================
export const s37 = {
  sfx: [['wind', ['a', 3.1], 0.25]],
  draw(k) {
    const a2 = k.cue('a', 3.1);
    if (k.t < a2) {
      // mẹ giữ lại cái tên Thu: vẫn đi ca ở nhà máy dệt
      const p = k.at('a', 3, 'linear');
      nhaPho(k, { time: 'day', gateOpen: true });
      ch(k, lerp(1060, 1240, p), 900, 320, { ...ME_CA, view: 'side', action: p < 1 ? 'walk' : 'stand', face: 'calm', arms: 'down' });
      ngay(k, 0.22);
      if (k.t < k.cue('a', 3)) chapter(k, 7, 'Người Đứng Giữa');
      return;
    }
    if (k.t < k.cue('b')) {
      // "Lụa đã ở lại giữa sông năm ấy": mặt sông chiều, sương
      song(k, { time: 'dusk' }); suong(k, 0.5, 620, 140); aim(k, 960);
      shade(k, 0.42, [{ x: 1300, y: 460, r: 1100, warm: 1 }], { vig: 0.55 });
      return;
    }
    const b2 = k.cue('b', 5.4), b = nhip(k);
    if (k.t < b2) {
      // rằm tháng Sáu nào mẹ cũng về Bến Mía, ngồi đò sang sông
      song(k, { time: 'dusk' });
      const cc = ch(k, 1150, 810 + b, 300, { ...CON_CAT, view: 'side', flip: true, face: 'calm', arms: { r: [[10, 2], [18, 8]] } });
      ch(k, 860, 826 + b, 280, { ...ME_49, view: 'side', action: 'sit', face: 'calm', arms: 'hold' });
      doNgang(k, 960, 836, 0.75, {});
      maiCheo(k, cc.hand[0] - 26, cc.hand[1] - 60, cc.hand[0] + 190, 950);
      shade(k, 0.4, [{ x: 1500, y: 460, r: 1300, warm: 1 }], { vig: 0.5 });
      tag(k, 'RẰM THÁNG SÁU HẰNG NĂM', 'b');
      return;
    }
    if (k.t < k.cue('c')) {
      // mẹ không lội xuống nước nữa: đứng trên bờ khô, tay cầm nén hương
      benMia(k, { time: 'dusk' });
      const n = ch(k, 820, 760, 320, { ...ME_49, view: 'side', face: 'calm', arms: 'hold' });
      huong3(k, n.hand[0] + 4, n.hand[1] + 6, 0.6, { straight: false, wind: 0.3 });
      shade(k, 0.42, [{ x: 1500, y: 460, r: 1300, warm: 1 }, { x: 820, y: 600, r: 420, warm: 1 }], { vig: 0.5 });
      return;
    }
    // khung ảnh đôi treo ở đầu giường
    const { ctx } = k; aim(k, 960);
    ctx.fillStyle = '#c4b28a'; ctx.fillRect(-300, -300, 2520, 1680);
    ctx.save(); ctx.globalAlpha = 0.1; ctx.fillStyle = '#5a4a2a'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 3100) * 1920, R(k, i + 3101) * 700, 160, 60, 0, 0, TAU); ctx.fill(); } ctx.restore();
    P(ctx, '#6a4630', 4, () => { ctx.moveTo(520, 1100); ctx.lineTo(520, 800); ctx.quadraticCurveTo(960, 740, 1400, 800); ctx.lineTo(1400, 1100); ctx.closePath(); });
    for (const x of [520, 1400]) P(ctx, '#5a3a24', 3, () => ctx.rect(x - 22, 740, 44, 360));
    P(ctx, '#ece6d4', 2.5, () => ctx.roundRect(640, 880, 300, 70, 26));
    ctx.strokeStyle = 'rgba(40,30,20,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(960, 230); ctx.lineTo(760, 330); ctx.moveTo(960, 230); ctx.lineTo(1160, 330); ctx.stroke(); P(ctx, '#8a8070', 2, () => ctx.arc(960, 228, 7, 0, TAU));
    khungDoi(k, 960, 480, 1.05);
    shade(k, 0.45, [{ x: 760, y: 420, r: 760, warm: 1 }], { vig: 0.55 });
  },
  vs: (k) => (k.t > k.cue('c') ? 1.1 : 1.2),
};

export const s37b = {
  sfx: [['gong', ['b', 0.2], 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // Tết: mẹ về thăm bà Nhàn, gọi bà là mẹ
      up(k, () => {
        sanNha(k, { time: 'day' });
        daoTet(k, 1250, 850, 1);
        const arm = [[10, 2], [20, 0]], [hx, hy] = tayGan(1080, 975, 320, ME_TET, arm, { flip: true }), { ctx } = k;
        ch(k, 1080, 975, 320, { ...ME_TET, view: 'side', flip: true, face: 'happy', arms: { r: arm } });
        P(ctx, '#4e7a3a', 2.5, () => ctx.rect(hx - 40, hy - 26, 50, 46)); ctx.strokeStyle = '#d8c8a0'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(hx - 15, hy - 26); ctx.lineTo(hx - 15, hy + 20); ctx.moveTo(hx - 40, hy - 3); ctx.lineTo(hx + 10, hy - 3); ctx.stroke();
        ch(k, 900, 840, 300, { ...NHAN_GIA, view: 'side', action: 'sit', face: 'happy', tears: 0.3, arms: 'chest' });
      });
      ngay(k, 0.2);
      tag(k, 'TẾT · BẾN MÍA', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      // năm 2015: đám tang bà Nhàn; mẹ chít khăn tang đi sau linh cữu, sau anh con trai bà
      const p = k.at('b', 6, 'linear') * 110;
      up(k, () => {
        ngoXom(k, { time: 'day' });
        nhaTang(k, 560 - p, 975, 0.9);
        ch(k, 860 - p, 975, 340, { ...CON_NHAN, view: 'side', flip: true, action: 'walk', face: 'sad', arms: 'chest' });
        ch(k, 1060 - p, 975, 320, { ...ME_TANG, view: 'side', flip: true, action: 'walk', face: 'cry', tears: 0.7, arms: 'chest' });
        ch(k, 1250 - p, 975, 310, { ...DAN_TANG, view: 'side', flip: true, action: 'walk', face: 'sad', arms: 'chest', vw: 0.4 });
      });
      shade(k, 0.32, [DAY], { vig: 0.5 });
      tag(k, 'NĂM 2015', 'b');
      return;
    }
    // người làng gọi mẹ là con Lụa, con bà Nhàn
    const c2 = k.cue('c', 3.6), close = k.t > c2;
    const lang = () => up(k, () => {
      ngoXom(k, { time: 'day' });
      ch(k, 1120, 975, 300, { ...BA_CU, view: 'side', flip: true, face: 'happy', arms: { r: [[10, 2], [20, 0]] }, talk: close ? 0.5 : 0 });
      ch(k, 1230, 975, 300, { ...BA_LANG, view: 'side', flip: true, face: 'happy', arms: 'chest' });
      ch(k, 930, 975, 320, { ...ME_49, view: 'side', face: 'happy', tears: 0.4, arms: 'chest' });
    });
    if (!close) lang(); else zoom(k, 1030, 640, 1.35, lang);
    ngay(k, 0.22);
    quote(k, 'Con Lụa, con bà Nhàn.', k.cue('c', 4.3), { color: AMBER, size: 62 });
  },
};

export const s38 = {
  sfx: [['click', ['q2', 3.6], 0.45]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // Tết 2026: tôi 35 tuổi, con gái lên mười
      zoom(k, 960, 680, 1.3, () => {
        hieuAnh26(k);
        ch(k, 900, 905, 330, { ...TOI_LON, view: 'front', face: 'calm', arms: { r: [[8, 6], [14, 14]] } });
        ch(k, 1020, 905, 240, { ...CON_GAI, view: 'front', face: 'happy', arms: 'down' });
        mayAnh26(k, 1250, 960, 0.9);
      });
      shade(k, 0.3, [{ x: 960, y: 480, r: 900 }], { vig: 0.5 });
      tag(k, 'TẾT 2026', 'a');
      return;
    }
    const ba = (o = {}) => {
      hieuAnh26(k);
      ch(k, 820, 905, 330, { ...TOI_LON, view: 'front', face: o.ft ?? 'calm', arms: 'down', talk: o.tt ?? 0, look: o.lt ?? 0 });
      ch(k, 1105, 905, 240, { ...CON_GAI, view: 'front', face: 'happy', arms: 'down' });
      ch(k, 960, 905, 320, { ...ME_60, view: 'front', face: o.fm ?? 'happy', arms: 'down', talk: o.tm ?? 0, lean: -4 });
      mayAnh26(k, 1330, 980, 0.9);
    };
    if (k.t < k.cue('q')) { zoom(k, 960, 680, 1.25, ba); shade(k, 0.28, [{ x: 960, y: 480, r: 900 }], { vig: 0.5 }); return; }
    if (k.t < k.cue('q2')) {
      zoom(k, 890, 620, 1.4, () => ba({ tt: 0.5, lt: 0.5, ft: 'calm' }));
      shade(k, 0.28, [{ x: 960, y: 480, r: 900 }], { vig: 0.5 });
      quote(k, 'Mẹ không kiêng nữa à?', 'q', { size: 60 });
      return;
    }
    mat(k, ME_60, { face: 'happy', talk: 0.4, arms: 'down', lean: -4, bg: '#3a3c42', glow: 'rgba(220,226,232,0.35)', a: 0.25 });
    quote(k, 'Người đứng giữa là người được hai bên giữ lại. Mẹ đứng được rồi.', 'q2', { color: AMBER, size: 56 });
  },
};

export const s39 = {
  sfx: [['heartbeat', ['c', 5.4], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // tấm ảnh năm 1985: ba người, người đứng giữa…
      banGo(k, '#2a1c14');
      anhBa(k, 960, 520, 1.35, { stain: 1, age: 0.8 });
      shade(k, 0.45, [{ x: 960, y: 500, r: 800, warm: 1 }], { vig: 0.6 });
      quote(k, 'Ai đứng giữa, người ấy chết trước.', 'a', { size: 58 });
      return;
    }
    if (k.t < k.cue('c')) { mat(k, ME_60, { face: 'calm', arms: 'down', lean: -4, bg: '#1e1812' }); return; }
    const c2 = k.cue('c', 5.4), c3 = k.cue('c', 9.8);
    if (k.t < c2) {
      // tấm ảnh Tết năm nay: mẹ đứng giữa, hai tay buông xuôi
      banGo(k, '#3a2a1c');
      anhTet(k, 960, 520, 1.4, { marks: 0.26 });
      shade(k, 0.35, [{ x: 960, y: 500, r: 900, warm: 1 }], { vig: 0.55 });
      return;
    }
    if (k.t < c3) {
      // trên hai vai áo mẹ: hai vệt mờ, như hai bàn tay ai vừa đặt lên
      const z = lerp(1, 2.6, k.at(c2, 2.4, 'inOut'));
      zoom(k, 960, 520 + 70 * 1.4, z, () => { banGo(k, '#3a2a1c'); anhTet(k, 960, 520, 1.4, { marks: 0.28 }); });
      shade(k, 0.35, [{ x: 960, y: 560, r: 900, warm: 1 }], { vig: 0.6 });
      quote(k, 'Như hai bàn tay ai vừa đặt lên.', c2, { color: COLD, size: 58 });
      return;
    }
    // ba tấm ảnh bên nhau: khung ảnh đôi và tấm ảnh Tết; mẹ chỉ cười
    const { ctx } = k;
    banGo(k, '#3a2a1c'); aim(k, 960);
    khungDoi(k, 960, 330, 0.95);
    anhTet(k, 960, 760, 0.72, { marks: 0.3, rot: -0.02 });
    shade(k, 0.42, [{ x: 960, y: 560, r: 900, warm: 1 }], { vig: 0.6 });
  },
};

// =====================================================================================
// POSTER TẬP SAU (khung 1120×600 góc (400, 200)) & MỜI ĐĂNG KÝ
// =====================================================================================
// Phòng tối, giường có màn; tấm gương treo đối diện giường: trong gương thấp thoáng HAI dáng người nằm,
// còn trên giường bà ngoại nằm quay mặt vào tường (chỉ thấy lưng, búi tóc bạc).
export function artNext(k) {
  const { ctx } = k;
  ctx.fillStyle = '#16130f'; ctx.fillRect(400, 200, 1120, 600);
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#2e2820'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(420 + R(k, i + 3200) * 1080, 240 + R(k, i + 3201) * 400, 120, 50, 0, 0, TAU); ctx.fill(); } ctx.restore();
  P(ctx, '#120e0b', 0, () => ctx.rect(400, 700, 1120, 100));
  // cửa sổ nhỏ: ánh trăng
  P(ctx, '#2a2a30', 3, () => ctx.rect(620, 250, 150, 110)); P(ctx, '#56607a', 0, () => ctx.rect(630, 260, 130, 90)); ctx.strokeStyle = '#1a1612'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(695, 260); ctx.lineTo(695, 350); ctx.moveTo(630, 305); ctx.lineTo(760, 305); ctx.stroke();
  // giường + màn (trái)
  const gx0 = 470, gx1 = 1080, gy = 640;
  for (const x of [gx0, gx1]) P(ctx, '#3a2818', 3, () => ctx.rect(x - 12, 400, 24, 340));
  P(ctx, '#4a3220', 3, () => ctx.rect(gx0, gy, gx1 - gx0, 34)); for (const x of [gx0 + 20, gx1 - 46]) P(ctx, '#3a2818', 3, () => ctx.rect(x, gy + 34, 26, 70));
  P(ctx, '#b8ae98', 2, () => ctx.rect(gx0 + 8, gy - 12, gx1 - gx0 - 16, 14));
  P(ctx, '#d8d0bc', 2, () => ctx.roundRect(gx0 + 20, gy - 40, 120, 30, 12));
  // bà nằm nghiêng quay mặt vào tường: chăn trùm + gáy, búi tóc bạc
  P(ctx, '#6a4a48', 3, () => { ctx.moveTo(gx0 + 120, gy - 10); ctx.quadraticCurveTo(gx0 + 150, gy - 110, gx0 + 260, gy - 104); ctx.quadraticCurveTo(gx0 + 420, gy - 92, gx0 + 500, gy - 60); ctx.quadraticCurveTo(gx0 + 560, gy - 40, gx0 + 560, gy - 10); ctx.closePath(); });
  P(ctx, '#2e2a26', 2.5, () => ctx.ellipse(gx0 + 100, gy - 70, 44, 40, 0, 0, TAU));
  P(ctx, '#a8a298', 2.5, () => ctx.ellipse(gx0 + 96, gy - 76, 40, 34, 0, 0, TAU));
  P(ctx, '#bdb7ad', 2.5, () => ctx.arc(gx0 + 88, gy - 98, 15, 0, TAU));
  // màn
  ctx.save(); ctx.globalAlpha = 0.22; P(ctx, '#e8e4dc', 0, () => { ctx.moveTo(gx0 - 6, gy + 4); ctx.lineTo(gx0 + 14, 410); ctx.lineTo(gx1 - 14, 410); ctx.lineTo(gx1 + 6, gy + 4); ctx.closePath(); }); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.4; ctx.strokeStyle = '#efe8dc'; ctx.lineWidth = 2; ctx.strokeRect(gx0 + 14, 410, gx1 - gx0 - 28, gy - 406); ctx.restore();
  // gương treo đối diện giường (phải)
  const mx = 1330, my = 450;
  P(ctx, '#3a2414', 4, () => ctx.roundRect(mx - 110, my - 160, 220, 320, 14));
  ctx.save(); ctx.beginPath(); ctx.roundRect(mx - 94, my - 144, 188, 288, 8); ctx.clip();
  const gg = ctx.createLinearGradient(mx - 94, my - 144, mx + 94, my + 144); gg.addColorStop(0, '#3e4652'); gg.addColorStop(1, '#161a20'); ctx.fillStyle = gg; ctx.fillRect(mx - 94, my - 144, 188, 288);
  // trong gương: giường, màn, HAI dáng người nằm rất mờ
  ctx.save(); ctx.globalAlpha = 0.3; ctx.filter = 'blur(2px)';
  P(ctx, '#8a8478', 0, () => ctx.rect(mx - 94, my + 70, 188, 16));
  for (const dx of [-36, 30]) { P(ctx, '#c8c4bc', 0, () => ctx.ellipse(mx + dx, my + 46, 18, 16, 0, 0, TAU)); P(ctx, '#9a948c', 0, () => ctx.ellipse(mx + dx, my + 66, 22, 12, 0, 0, TAU)); }
  ctx.globalAlpha = 0.18; P(ctx, '#e8e4dc', 0, () => ctx.rect(mx - 80, my - 70, 160, 150));
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(mx - 70, my - 144); ctx.lineTo(mx + 40, my + 144); ctx.stroke();
  ctx.restore();
  k.darkness(0.55, [{ x: 700, y: 330, r: 520 }, { x: mx, y: my, r: 240 }]);
}

// Tấm ảnh cũ (nhoè, tay buông) và tấm in lại (nắm tay) dựng cạnh nhau trên bàn, đèn dầu, nền tối.
export function artSub(k) {
  const { ctx } = k, y = 1000;
  ctx.fillStyle = '#0a0806'; ctx.fillRect(-300, -300, 2520, 1680);
  P(ctx, '#3a2618', 3, () => ctx.rect(380, y + 64, 1160, 220));
  ctx.strokeStyle = 'rgba(20,12,6,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(400, y + 84 + i * 24); ctx.lineTo(1520, y + 80 + i * 24); ctx.stroke(); }
  anhBa(k, 810, y - 46, 0.52, { stain: 1, age: 0.8, rot: -0.05 });
  anhBa(k, 1110, y - 46, 0.52, { hold: true, fresh: true, rot: 0.04 });
  oil(k, 1380, y + 90, 0.8);
  k.darkness(0.6, [{ x: 1380, y: y - 10, r: 520, warm: 1, flicker: 1 }, { x: 960, y: y - 40, r: 420 }]);
}
