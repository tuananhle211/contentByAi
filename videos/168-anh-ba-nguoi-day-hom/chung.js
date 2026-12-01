// Ảnh Ba Người | Tấm Ảnh Mẹ Tôi Giấu Dưới Đáy Hòm — phần dùng chung cho mọi hinh-N.js (agent vẽ chỉ dùng, không sửa).
// Khung dọc 1080×1920: cảnh vẽ trên thế giới ngang 1920×1080, doc() chiếu vào khung dọc (phóng 1,2 → thấy ~900px bề ngang
// quanh nhân vật; máy quay tự bám doll()). Phụ đề cứng nằm ở y thế giới ~975–1035: đặt chân nhân vật/đồ vật quan trọng
// cao hơn (y ≤ 940) hoặc nâng cả cảnh. Xem channel/neu-ban-la-so-tay-ve.md.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { doll } from '/channel/nhan-gian-doll.js';

export { AMBER, COLD, PAPER };
const TAU = Math.PI * 2, LINE = '#2c1f17';
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const R = (k, i) => k.rand(i);
function dk(c, d) { if (!d) return c; const n = parseInt(c.slice(1), 16), f = 1 - d; return `rgb(${Math.round((n >> 16) * f)},${Math.round(((n >> 8) & 255) * f)},${Math.round((n & 255) * f)})`; }

// ---------- nhân vật (búp bê) ----------
// 2005
export const ME = { kind: 'woman', skin: '#e0b892', hair: 'bun', hairColor: '#1e1610', top: '#7a8a9a', topStyle: 'canh', pants: '#2a2a30', shoes: '#5a4a3a' };          // mẹ (Thu/Lụa) 39 tuổi, công nhân dệt
export const ME_CA = { ...ME, top: '#5e7a8a', topStyle: 'shirt', hat: 'cap', hatColor: '#c8c8c0' };                                                                // mẹ mặc đồ ca (mũ vải trắng)
export const BO = { kind: 'man', skin: '#c8966e', hair: 'short', hairColor: '#1e1610', top: '#4e5e6e', topStyle: 'shirt', pants: '#2e3238', shoes: '#3a2e24' };        // bố, thợ máy
export const TOI = { kind: 'kid', skin: '#ecc8a4', hair: 'long', tie: '#b0403a', hairColor: '#1e1610', top: '#e8e4d8', topStyle: 'shirt', pants: '#2a3a5a', shoes: '#6a5a4a' }; // tôi, con gái 14 tuổi, tóc tết
export const NHAN = { kind: 'old', skin: '#d0a888', hair: 'bun', hairColor: '#b8b2a8', top: '#5a4a3e', topStyle: 'baba', pants: '#23211f', shoes: '#4a3a2a', hat: 'non', hatColor: '#c8b88a' }; // bà Nhàn 67 tuổi
export const ME_MEN = { kind: 'old', skin: '#c8a080', hair: 'bun', hairColor: '#d8d4cc', top: '#4a4a52', topStyle: 'baba', pants: '#23211f', shoes: '#4a3a2a', hat: 'khan', hatColor: '#3a3438' };
export const CON_CAT = { kind: 'man', skin: '#b88c68', hair: 'short', hairColor: '#1e1610', top: '#6a6a4a', topStyle: 'tee', sleeve: 'short', pants: '#3a3a2e', roll: true, shoes: '#b88c68' }; // con trai ông Cát, chèo đò
export const BA_CU = { kind: 'old', skin: '#c8a080', hair: 'bun', hairColor: '#a8a29a', top: '#6a5a4a', topStyle: 'baba', pants: '#23211f', shoes: '#4a3a2a', hat: 'khan', hatColor: '#4a3a32' };
export const THO_ANH_05 = { kind: 'old', skin: '#d0a888', hair: 'short', hairColor: '#c8c2b8', top: '#7a7a6a', topStyle: 'shirt', pants: '#2a2a2a', shoes: '#3a2e24' };
// 1985 (hồi tưởng — phủ cold(k) sau shade)
export const LUA = { kind: 'woman', skin: '#ecc8a4', hair: 'long', tie: '#8a3a32', hairColor: '#1e1610', top: '#d8c8a8', topStyle: 'canh', pants: '#23211f', shoes: '#6a5a4a' };   // mẹ 19 tuổi, tóc tết
export const HANH = { kind: 'woman', skin: '#e8c4a0', hair: 'bun', hairColor: '#1e1610', top: '#b8a0b0', topStyle: 'canh', print: 'flower', pants: '#23211f', shoes: '#6a5a4a' }; // Hạnh 21, hiền, nhát
export const MEN = { kind: 'woman', skin: '#d8ac84', hair: 'bob', hairColor: '#1e1610', top: '#9ab0a0', topStyle: 'canh', pants: '#2a2a30', roll: true, shoes: '#6a5a4a' };       // Mến 20, nghịch, bơi giỏi
export const NHAN_85 = { ...NHAN, kind: 'woman', hairColor: '#3a2e24', hat: null };
export const CAT = { kind: 'man', skin: '#b08060', hair: 'short', hairColor: '#2a2018', top: '#5a5a42', topStyle: 'baba', pants: '#2a2a22', roll: true, shoes: '#b08060', hat: 'non', hatColor: '#9a8a62' }; // ông Cát lái đò
export const THO_ANH = { kind: 'man', skin: '#d8ac84', hair: 'short', hairColor: '#1e1610', top: '#e8e4d8', topStyle: 'shirt', pants: '#2a2a2a', shoes: '#3a2e24' };
// 2026
export const ME_60 = { ...ME, kind: 'old', hairColor: '#b8b2a8', top: '#6a5a6a' };
export const TOI_LON = { kind: 'woman', skin: '#ecc8a4', hair: 'long', hairColor: '#1e1610', top: '#8a5a5a', topStyle: 'shirt', pants: '#2a2a30', shoes: '#4a3a2a' };
export const CON_GAI = { kind: 'kid', skin: '#f0d0b0', hair: 'bob', hairColor: '#1e1610', top: '#e0a050', topStyle: 'tee', sleeve: 'short', pants: '#3a3e4a', shoes: '#6a5a4a' };

export const ch = (k, x, y, h, o) => doll(k, x, y, h, o);
export const lie = (k, x, y, h, o) => k.group({ x, y, r: -Math.PI / 2 }, () => doll(k, 0, 0, h, { ...o, shadow: false, arms: o.arms ?? 'down' }));

// ---------- hàm phụ ----------
export const after = (k, c, off = 0) => k.t > k.cue(c, off);
export const black = (k, c = '#07060a') => { k.ctx.fillStyle = c; k.ctx.fillRect(-300, -300, k.W + 600, k.H + 600); };
export const zoom = (k, cx, cy, s, fn) => k.group({ x: cx, y: cy, s }, () => k.group({ x: -cx, y: -cy }, fn));
// Đồ vật cận cảnh không có nhân vật: báo cho máy quay khung dọc nhìn vào x thế giới.
export const aim = (k, x, w = 1) => { if (k._vprobe) { const m = k.ctx.getTransform(); k._vprobe.push({ x: m.a * x + m.e, w }); } };

// ---------- TẤM ẢNH BA NGƯỜI (vật chứng 1) ----------
// Ảnh đen trắng có viền trắng, tâm (x, y), rộng ~520·s, cao ~400·s. Ba cô gái trước phông vẽ sông nước: Hạnh (trái), Lụa (giữa), Mến (phải).
// o.stain 0..1: mặt hai cô hai bên loang nước (ảnh cũ 1985) · o.hold true: hai cô nắm tay Lụa (ảnh in lại từ phim gốc)
// o.age 0..1 ố vàng, mép quăn · o.fresh: giấy mới trắng · o.rot góc nghiêng · o.handsOver 0..1: hai bàn tay mẹ úp lên hai mặt (s11).
export function anhBa(k, x, y, s = 1, o = {}) {
  const { ctx } = k, W = 520, H = 400, age = o.fresh ? 0 : (o.age ?? 0.7);
  aim(k, x, 0.8);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.03); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  P(ctx, age ? '#e8dcc0' : '#f4f2ec', 2, () => ctx.rect(-W / 2, -H / 2, W, H), '#8a7a60'); ctx.restore();
  // ảnh (vùng trong viền)
  const iw = W - 40, ih = H - 40;
  ctx.save(); ctx.beginPath(); ctx.rect(-iw / 2, -ih / 2, iw, ih); ctx.clip();
  ctx.filter = 'grayscale(1) contrast(1.05)';
  const g = ctx.createLinearGradient(0, -ih / 2, 0, ih / 2); g.addColorStop(0, '#b8b8b0'); g.addColorStop(1, '#8a8a84'); ctx.fillStyle = g; ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
  // phông vẽ: sông, thuyền buồm, núi
  ctx.fillStyle = '#9a9a94'; ctx.beginPath(); ctx.moveTo(-iw / 2, 10); ctx.quadraticCurveTo(-80, -40, 40, 0); ctx.quadraticCurveTo(140, -50, iw / 2, 0); ctx.lineTo(iw / 2, 40); ctx.lineTo(-iw / 2, 40); ctx.fill();
  ctx.fillStyle = '#c4c4bc'; ctx.fillRect(-iw / 2, 40, iw, 60); ctx.strokeStyle = '#a8a8a0'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-iw / 2 + 20, 52 + i * 12); ctx.lineTo(iw / 2 - 20, 52 + i * 12); ctx.stroke(); }
  ctx.fillStyle = '#7a7a74'; ctx.beginPath(); ctx.moveTo(120, 38); ctx.lineTo(160, 38); ctx.lineTo(150, 48); ctx.lineTo(128, 48); ctx.fill(); ctx.beginPath(); ctx.moveTo(140, 38); ctx.lineTo(140, -10); ctx.lineTo(162, 30); ctx.fill();
  ctx.fillStyle = '#7e7a72'; ctx.fillRect(-iw / 2, 100, iw, ih / 2 - 100);
  // ba cô gái
  const hold = !!o.hold, arms = hold ? { l: [[-6, 12], [-14, 22]], r: [[6, 12], [14, 22]] } : 'down';
  // Hạnh (trái) đứng hơi xích ra; ảnh in lại (hold) thì cả hai cô sát vào, nắm tay Lụa
  const sx = hold ? 140 : 158;
  doll(k, -sx, 165, 262, { ...HANH, view: 'front', face: 'calm', arms: hold ? { r: [[8, 12], [17, 20]] } : 'down', shadow: false, vw: 0 });
  doll(k, sx, 165, 258, { ...MEN, view: 'front', face: 'happy', arms: hold ? { l: [[-8, 12], [-17, 20]] } : 'down', shadow: false, vw: 0 });
  doll(k, 0, 168, 268, { ...LUA, view: 'front', face: 'happy', arms: hold ? { l: [[-8, 12], [-17, 20]], r: [[8, 12], [17, 20]] } : 'down', shadow: false, vw: 0 });
  if (hold) { ctx.fillStyle = '#d8d0c4'; ctx.strokeStyle = '#3a3a36'; ctx.lineWidth = 2.5; for (const hx of [-70, 70]) { ctx.beginPath(); ctx.ellipse(hx, 78, 16, 12, 0, 0, TAU); ctx.fill(); ctx.stroke(); } }
  ctx.filter = 'none';
  // vết nước loang trên mặt hai cô hai bên
  const st = o.stain ?? 0;
  if (st > 0) for (const fx of [-sx, sx]) {
    ctx.save(); ctx.globalAlpha = st;
    const rg = ctx.createRadialGradient(fx, -40, 4, fx, -40, 80); rg.addColorStop(0, 'rgba(70,64,56,0.95)'); rg.addColorStop(0.55, 'rgba(120,110,96,0.85)'); rg.addColorStop(1, 'rgba(160,150,130,0)');
    ctx.fillStyle = rg; ctx.beginPath(); for (let a = 0; a <= TAU + 0.01; a += TAU / 14) { const r = 62 + R(k, Math.round(a * 10) + fx) * 26; ctx.lineTo(fx + Math.cos(a) * r, -40 + Math.sin(a) * r * 1.2); } ctx.fill();
    ctx.strokeStyle = 'rgba(90,70,40,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); for (let a = 0; a <= TAU + 0.01; a += TAU / 16) { const r = 78 + R(k, Math.round(a * 10) + fx + 50) * 20; ctx.lineTo(fx + Math.cos(a) * r, -30 + Math.sin(a) * r * 1.25); } ctx.stroke();
    ctx.restore();
  }
  // ố vàng
  if (age > 0) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(200,170,110,${0.45 * age})`; ctx.fillRect(-iw / 2, -ih / 2, iw, ih); ctx.globalCompositeOperation = 'source-over'; }
  ctx.restore();
  // hai bàn tay mẹ úp lên hai mặt nhoè
  const ho = o.handsOver ?? 0;
  if (ho > 0) { ctx.save(); ctx.globalAlpha = ho; for (const fx of [-158, 158]) { P(ctx, '#e0b892', 3, () => ctx.ellipse(fx, -40, 74, 92, 0, 0, TAU)); ctx.strokeStyle = 'rgba(44,31,23,0.5)'; ctx.lineWidth = 3; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(fx + i * 22, -110); ctx.lineTo(fx + i * 22, -70); ctx.stroke(); } } ctx.restore(); }
  ctx.restore();
}
// Mặt sau tấm ảnh: con dấu tím "HIỆU ẢNH ÁNH HỒNG · THÁI BÌNH", bút bi "Rằm tháng Sáu 1985", chữ mẹ "Chỉ còn mình em" (o.p 0..1 hiện dần, o.hi tô vàng).
export function anhSau(k, x, y, s = 1, o = {}) {
  const { ctx } = k; aim(k, x, 0.8);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.02); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10; P(ctx, '#e6dcc4', 2, () => ctx.rect(-260, -200, 520, 400), '#8a7a60'); ctx.restore();
  ctx.fillStyle = 'rgba(150,120,70,0.18)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse((R(k, i + 50) - 0.5) * 400, (R(k, i + 51) - 0.5) * 300, 60, 40, 0, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.globalAlpha = 0.75; ctx.strokeStyle = '#6a4a8a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(-90, -110, 140, 56, -0.05, 0, TAU); ctx.stroke(); ctx.fillStyle = '#6a4a8a'; ctx.font = '700 22px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('HIỆU ẢNH ÁNH HỒNG', -90, -116); ctx.font = '600 18px "Be Vietnam Pro"'; ctx.fillText('THÁI BÌNH', -90, -90); ctx.restore();
  ctx.fillStyle = 'rgba(40,52,110,0.85)'; ctx.font = 'italic 500 30px "Playfair Display"'; ctx.textAlign = 'left'; ctx.fillText('Rằm tháng Sáu 1985', -200, -10);
  const p = o.p ?? 1;
  if (o.hi) { ctx.fillStyle = 'rgba(242,178,74,0.35)'; ctx.fillRect(-210, 50, 420, 70); }
  ctx.save(); ctx.beginPath(); ctx.rect(-220, 40, 440 * p, 100); ctx.clip();
  ctx.translate(-190, 100); ctx.transform(1, 0, 0.3, 1, 0, 0); /* nét chữ mẹ nghiêng hẳn sang TRÁI (lời s09) */ ctx.fillStyle = 'rgba(30,30,60,0.92)'; ctx.font = '600 46px "Playfair Display"'; ctx.fillText('Chỉ còn mình em', 0, 0);
  ctx.restore();
  ctx.restore();
}

// ---------- HÒM GỖ của mẹ (đáy tại (x, y), rộng ~420·s). o.open 0..1 nắp mở, o.inside: hiện áo cưới + phong bì giấy dầu, o.bricks (kê hai viên gạch), o.puddle 0..1 vũng nước dưới chân ----------
export function hom(k, x, y, s = 1, o = {}) {
  const { ctx } = k, op = o.open ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if ((o.puddle ?? 0) > 0) { ctx.save(); ctx.globalAlpha = o.puddle; P(ctx, 'rgba(120,140,160,0.55)', 0, () => ctx.ellipse(-30, 6, 190, 24, 0, 0, TAU)); ctx.fillStyle = 'rgba(220,230,240,0.5)'; ctx.beginPath(); ctx.ellipse(-60, 2, 60, 6, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  const lift = o.bricks ? 44 : 0;
  if (o.bricks) for (const bx of [-150, 110]) P(ctx, '#9a4a32', 3, () => ctx.rect(bx, -44, 70, 44));
  ctx.translate(0, -lift);
  P(ctx, '#6a4630', 3.5, () => ctx.rect(-210, -200, 420, 200));
  ctx.strokeStyle = '#4a2e1e'; ctx.lineWidth = 3; for (const yy of [-150, -100, -50]) { ctx.beginPath(); ctx.moveTo(-205, yy); ctx.lineTo(205, yy); ctx.stroke(); }
  P(ctx, '#c8a050', 2.5, () => ctx.rect(-22, -190, 44, 34));
  if (op > 0 && o.inside !== false) { P(ctx, '#2a1a10', 0, () => ctx.rect(-200, -200, 400, 26)); P(ctx, '#e8dcc8', 2, () => ctx.ellipse(-60, -206, 120, 18, 0, Math.PI, TAU)); P(ctx, '#b89a60', 2, () => ctx.rect(60, -214, 110, 18)); }
  ctx.save(); ctx.translate(-210, -200); ctx.rotate(-op * 1.25);
  P(ctx, '#7a5236', 3.5, () => ctx.roundRect(0, -46, 420, 50, [24, 24, 0, 0]));
  ctx.restore();
  ctx.restore();
}

// ---------- HIỆU ẢNH năm 1985 (toàn khung): phông vẽ sông nước, máy ảnh gỗ trên chân ba càng, đèn flash. HA.backdrop, HA.cam ----------
// o.flash: cue/giây nổ đèn · o.cloth: thợ ảnh trùm vải đen (vẽ người riêng).
export const HA = { backdrop: { x: 760, y: 560 }, cam: { x: 1420, y: 760 }, floor: 900 };
export function hieuAnh(k, o = {}) {
  const { ctx, W, H } = k;
  ctx.fillStyle = '#8a7a64'; ctx.fillRect(-300, -300, W + 600, HA.floor + 300);
  P(ctx, '#5a4a3a', 0, () => ctx.rect(-300, HA.floor, W + 600, H + 300));
  ctx.strokeStyle = '#4a3a2e'; ctx.lineWidth = 3; for (let x = -300; x < W + 300; x += 120) { ctx.beginPath(); ctx.moveTo(x, HA.floor); ctx.lineTo(x - 80, H + 100); ctx.stroke(); }
  // phông vẽ
  P(ctx, '#b8c4c0', 3, () => ctx.rect(340, 180, 840, 720));
  P(ctx, '#8aa0a0', 0, () => { ctx.moveTo(340, 560); ctx.quadraticCurveTo(560, 470, 760, 540); ctx.quadraticCurveTo(960, 460, 1180, 540); ctx.lineTo(1180, 640); ctx.lineTo(340, 640); });
  P(ctx, '#d0dcd8', 0, () => ctx.rect(340, 640, 840, 260)); ctx.strokeStyle = '#a8bcbc'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(380, 680 + i * 34); ctx.quadraticCurveTo(760, 660 + i * 34, 1140, 680 + i * 34); ctx.stroke(); }
  P(ctx, '#6a6a5a', 2, () => { ctx.moveTo(980, 630); ctx.lineTo(1060, 630); ctx.lineTo(1040, 650); ctx.lineTo(1000, 650); }); P(ctx, '#e8e4d8', 2, () => { ctx.moveTo(1020, 628); ctx.lineTo(1020, 540); ctx.lineTo(1066, 610); });
  ctx.fillStyle = '#5a4430'; ctx.fillRect(330, 170, 860, 14);
  // máy ảnh gỗ + chân
  const c = HA.cam; ctx.strokeStyle = '#3a2a1e'; ctx.lineWidth = 9; for (const dx of [-70, 0, 70]) { ctx.beginPath(); ctx.moveTo(c.x, c.y - 120); ctx.lineTo(c.x + dx * 1.3, HA.floor); ctx.stroke(); }
  P(ctx, '#7a5236', 3, () => ctx.rect(c.x - 70, c.y - 230, 150, 110)); P(ctx, '#2a2420', 3, () => ctx.rect(c.x - 120, c.y - 205, 50, 60)); P(ctx, '#1a1814', 3, () => ctx.arc(c.x - 130, c.y - 175, 26, 0, TAU));
  if (o.cloth !== false) P(ctx, '#1e1c1a', 2, () => { ctx.moveTo(c.x + 80, c.y - 232); ctx.quadraticCurveTo(c.x + 170, c.y - 200, c.x + 150, c.y - 60); ctx.lineTo(c.x + 70, c.y - 120); });
  // đèn flash nổ
  if (o.flash != null) k.flash(o.flash, 0.5, '255,255,245');
}

// ---------- SÔNG LUỘC (toàn khung): trời, đê xa, bãi ngô, mặt sông rộng. SONG.water = mép nước ----------
// o.time 'day'|'dusk'|'storm'|'night'|'dawn' · o.wave 0..1 sóng (dông) · o.bank (bờ có bến đò bên trái) · o.far (bờ bên kia)
export const SONG = { water: 560, bank: 420 };
export function song(k, o = {}) {
  const { ctx, W, H } = k, t = k.gt ?? 0, time = o.time ?? 'day', wv = o.wave ?? (time === 'storm' ? 1 : 0.15);
  const SK = { day: ['#a8c4d0', '#e0e4d8'], dusk: ['#5a5a7a', '#d89a6a'], storm: ['#2a2e36', '#4a4e54'], night: ['#0c1018', '#1a2230'], dawn: ['#4a5a70', '#c8a890'] }[time];
  const d = { day: 0, dusk: 0.2, storm: 0.4, night: 0.6, dawn: 0.3 }[time];
  const g = ctx.createLinearGradient(0, -300, 0, SONG.water); g.addColorStop(0, SK[0]); g.addColorStop(1, SK[1]); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, SONG.water + 300);
  if (time === 'storm') for (let i = 0; i < 8; i++) P(ctx, 'rgba(20,22,28,0.7)', 0, () => ctx.ellipse(((i * 300 + t * 30) % (W + 600)) - 300, 120 + (i % 3) * 60, 280, 80, 0, 0, TAU));
  // bờ bên kia: đê + tre
  if (o.far !== false) { P(ctx, dk('#6a7a4a', d), 0, () => { ctx.moveTo(-300, SONG.water); ctx.lineTo(-300, SONG.water - 40); for (let x = -300; x < W + 300; x += 60) ctx.lineTo(x, SONG.water - 40 - (R(k, x + 9) * 30)); ctx.lineTo(W + 300, SONG.water); }); }
  // mặt sông
  const wg = ctx.createLinearGradient(0, SONG.water, 0, H + 100); wg.addColorStop(0, dk('#8a7a5a', d)); wg.addColorStop(1, dk('#5a4a36', d)); ctx.fillStyle = wg; ctx.fillRect(-300, SONG.water, W + 600, H + 400);
  ctx.strokeStyle = `rgba(230,220,190,${0.25 + 0.2 * wv})`; ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) { const yy = SONG.water + 20 + i * 34, ph = t * (1 + wv * 2) + i; ctx.beginPath(); for (let x = -300; x < W + 300; x += 40) ctx.lineTo(x, yy + Math.sin(x * 0.01 + ph) * (4 + 26 * wv) * (0.4 + i / 16)); ctx.stroke(); }
  // bờ bên này: bến đò (dốc đất + cọc)
  if (o.bank) { P(ctx, dk('#8a6a48', d), 3, () => { ctx.moveTo(-300, 760); ctx.lineTo(420, 760); ctx.quadraticCurveTo(560, 860, 600, H + 300); ctx.lineTo(-300, H + 300); }); for (const px of [470, 520]) P(ctx, dk('#5a4030', d), 2, () => ctx.rect(px, 780, 14, 160)); }
}

// ---------- ĐÒ NGANG (nhìn nghiêng), tâm đáy (x, y) trên mặt nước, dài ~760·s. o.cap 0..1 lật úp, o.tilt góc nghiêng, o.pole (người chèo đứng đuôi đò — vẽ riêng), o.load (xe đạp + bao thóc), o.dk ----------
export function doNgang(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, cap = o.cap ?? 0, d = o.dk ?? 0;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.6) * 4); ctx.rotate((o.tilt ?? 0) + Math.sin(t * 1.3) * 0.015); ctx.scale(s, s);
  if (cap < 0.5) {
    P(ctx, dk('#6a4a30', d), 4, () => { ctx.moveTo(-380, -70); ctx.quadraticCurveTo(-300, 30, 0, 30); ctx.quadraticCurveTo(300, 30, 390, -80); ctx.lineTo(360, -60); ctx.quadraticCurveTo(0, -30, -350, -55); ctx.closePath(); });
    ctx.strokeStyle = dk('#4a2e1e', d); ctx.lineWidth = 3; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 100, -40); ctx.lineTo(i * 100, 24); ctx.stroke(); }
    if (o.load) { P(ctx, dk('#c8b890', d), 2.5, () => ctx.roundRect(120, -110, 120, 70, 16)); ctx.strokeStyle = dk('#2a2420', d); ctx.lineWidth = 5; for (const wx of [-220, -100]) { ctx.beginPath(); ctx.arc(wx, -80, 40, 0, TAU); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-220, -80); ctx.lineTo(-160, -120); ctx.lineTo(-100, -80); ctx.stroke(); }
  } else {
    // lật úp: đáy đò nhô lên mặt nước
    P(ctx, dk('#5a3e28', d), 4, () => { ctx.moveTo(-370, 10); ctx.quadraticCurveTo(-280, -70, 0, -74); ctx.quadraticCurveTo(280, -70, 380, 6); ctx.quadraticCurveTo(0, 26, -370, 10); });
    ctx.strokeStyle = dk('#3a2418', d); ctx.lineWidth = 3; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 100, -60); ctx.lineTo(i * 100, 14); ctx.stroke(); }
  }
  ctx.restore();
  // nước vỗ quanh đò
  ctx.strokeStyle = 'rgba(230,220,190,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(x, y + 18 * s, (400 + i * 60) * s, (16 + i * 6) * s, 0, 0.1 + Math.sin(t + i) * 0.1, Math.PI - 0.1); ctx.stroke(); }
}

// ---------- NHÀ PHỐ năm 2005 (toàn khung, nhìn từ đường): nhà cấp bốn, hiên, cổng sắt, ống khói nhà máy dệt phía sau. NP.gate, NP.hien ----------
// o.time 'day'|'dusk'|'night' · o.gateOpen
export const NP = { gate: 1180, hien: 760, ground: 900 };
export function nhaPho(k, o = {}) {
  const { ctx, W, H } = k, time = o.time ?? 'day', d = { day: 0, dusk: 0.25, night: 0.6 }[time];
  const g = ctx.createLinearGradient(0, -300, 0, 600); g.addColorStop(0, dk(time === 'dusk' ? '#6a6a8a' : '#b8c8d0', d)); g.addColorStop(1, dk('#e0dcd0', d)); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1400);
  // nhà máy dệt phía sau
  P(ctx, dk('#9a9088', d), 0, () => { ctx.moveTo(-300, 520); for (let x = -300; x < W + 300; x += 160) { ctx.lineTo(x + 120, 420); ctx.lineTo(x + 160, 520); } ctx.lineTo(W + 300, 600); ctx.lineTo(-300, 600); });
  P(ctx, dk('#8a6a5a', d), 2, () => ctx.rect(1560, 120, 70, 420)); ctx.fillStyle = dk('#c8c0b8', d); for (let i = 0; i < 4; i++) { ctx.globalAlpha = 0.5 - i * 0.1; ctx.beginPath(); ctx.ellipse(1600 + i * 30 + ((k.gt ?? 0) * 6) % 30, 100 - i * 40, 50 + i * 14, 26 + i * 6, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  // nhà
  P(ctx, dk('#e0d4b8', d), 3.5, () => ctx.rect(120, 380, 1200, 440)); P(ctx, dk('#7a4c3a', d), 3.5, () => { ctx.moveTo(80, 390); ctx.lineTo(200, 300); ctx.lineTo(1240, 300); ctx.lineTo(1360, 390); ctx.closePath(); });
  P(ctx, dk('#6a7a8a', d), 3, () => ctx.rect(360, 520, 300, 300)); ctx.strokeStyle = dk('#4a5a6a', d); ctx.lineWidth = 3; for (let x = 410; x < 660; x += 50) { ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x, 820); ctx.stroke(); }
  P(ctx, dk('#8a9aa8', d), 3, () => ctx.rect(820, 520, 220, 160)); ctx.strokeStyle = dk('#4a5a6a', d); for (let x = 850; x < 1040; x += 34) { ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x, 680); ctx.stroke(); }
  P(ctx, dk('#b0a080', d), 3, () => ctx.rect(100, 820, 1240, 30));
  // sân xi măng + cổng sắt
  P(ctx, dk('#a8a298', d), 0, () => ctx.rect(-300, 850, W + 600, H + 300));
  ctx.strokeStyle = dk('#4a4e54', d); ctx.lineWidth = 6; for (const gx of [NP.gate - 120, NP.gate + 120]) { ctx.beginPath(); ctx.moveTo(gx, 900); ctx.lineTo(gx, 640); ctx.stroke(); }
  if (!o.gateOpen) { ctx.lineWidth = 4; for (let x = NP.gate - 110; x <= NP.gate + 110; x += 22) { ctx.beginPath(); ctx.moveTo(x, 900); ctx.lineTo(x, 680); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(NP.gate - 120, 690); ctx.lineTo(NP.gate + 120, 690); ctx.moveTo(NP.gate - 120, 860); ctx.lineTo(NP.gate + 120, 860); ctx.stroke(); }
  // tường rào thấp
  for (const [a, b] of [[-300, NP.gate - 124], [NP.gate + 124, W + 300]]) P(ctx, dk('#c8bca8', d), 3, () => ctx.rect(a, 760, b - a, 140));
}
