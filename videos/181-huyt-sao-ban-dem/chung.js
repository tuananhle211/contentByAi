// Huýt Sáo Ban Đêm | Ông Tôi Cấm Cả Nhà Huýt Sáo Sau Khi Trời Tối — phần dùng chung cho hinh-N.js (agent vẽ chỉ dùng, không sửa).
// Khung dọc 1080×1920: cảnh vẽ trên thế giới ngang 1920×1080; doc() chiếu vào khung dọc (phóng 1,2 → thấy ~900px bề ngang),
// tự lấp kín 9:16 (fillBars). Phụ đề cứng ở y thế giới ~975–1035: vật chính đặt cao hơn (y ≤ 940) hoặc soi máy quay lên.
// Xem channel/neu-ban-la-so-tay-ve.md. Làng ven sông Luộc (Hưng Yên). Năm 1998–99 (tháng Chạp Mậu Dần → tháng Giêng Kỷ Mão),
// hồi tưởng 1974 (bố 12 tuổi) và 1953 (đêm 16 tháng Chạp Quý Tỵ). Đêm nào cũng nồm, nhiều mây, KHÔNG có trăng.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { doll } from '/channel/nhan-gian-doll.js';
import { cached } from '/channel/nhan-gian-hd.js';
import { tayCan } from '/videos/172-tam-guong-dau-giuong/chung.js';

export { AMBER, COLD, PAPER, tayCan };
const TAU = Math.PI * 2, LINE = '#2c1f17';
export function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const R = (k, i) => k.rand(i);
const hex = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const dk = (c, d) => (d ? `rgb(${hex(c).map((v) => Math.round(v * (1 - d))).join(',')})` : c);   // tối đi d (0..1)
export const lt = (c, f) => `rgb(${hex(c).map((v) => Math.round(v + (255 - v) * f)).join(',')})`;        // sáng lên f

// ---------- NHÂN VẬT (búp bê; quần áo thường dân quê Bắc Bộ, KHÔNG trang phục dân tộc). Tháng Chạp rét: áo dài tay. ----------
export const TOI_10 = { kind: 'kid', skin: '#e0b48c', hair: 'short', hairColor: '#1e1610', top: '#4e5e7e', topStyle: 'shirt', pants: '#33343e', shoes: '#6a5644' };   // tôi 10 tuổi (1998–99), áo khoác xanh than
export const TOI_38 = { kind: 'man', skin: '#d8ac84', hair: 'short', hairColor: '#1e1610', top: '#3e4a5a', topStyle: 'shirt', pants: '#2a2a30', shoes: '#2a2420' };   // tôi 38 tuổi (2026)
export const ONG = { kind: 'old', skin: '#c49870', hair: 'short', hairColor: '#e2ded6', top: '#5c5046', topStyle: 'baba', pants: '#2a2622', shoes: '#4a3a2a' };        // ông nội 65 tuổi, áo nâu sờn, gầy
export const ONG_41 = { ...ONG, kind: 'man', hairColor: '#3a3430', top: '#6a5a48' };                                                                                 // ông năm 1974
export const ONG_20 = { kind: 'man', skin: '#b88a62', hair: 'short', hairColor: '#1e1610', top: '#5a4632', topStyle: 'baba', pants: '#3a2e24', roll: true, shoes: '#b88a62' }; // ông năm 1953, chân đất
export const UT = { kind: 'man', skin: '#a87a54', hair: 'buzz', hairColor: '#1e1610', top: '#6a4e34', topStyle: 'baba', pants: '#2e2620', roll: true, shoes: '#a87a54' }; // ông Út Lành 16 tuổi (cao ~290, gầy). Chỉ cho thấy từ sau/xa/trong tối
export const CUU_16 = { ...UT, skin: '#9a6e4a', hair: 'short', top: '#4e4a3a' };                                                                                     // ông Cửu năm 1953
export const BA = { kind: 'old', skin: '#c99c76', hair: 'bun', hairColor: '#d8d2c8', top: '#6a5446', topStyle: 'baba', pants: '#1f1c1a', shoes: '#6a5240' };        // bà nội 60 tuổi, mắt kém
export const BO = { kind: 'man', skin: '#c89a70', hair: 'short', hairColor: '#1e1610', top: '#5e6a4e', topStyle: 'army', pants: '#2a2a2a', shoes: '#3a2e24' };       // bố 36 tuổi
export const BO_12 = { kind: 'kid', skin: '#c8966a', hair: 'buzz', hairColor: '#1e1610', top: '#7a6a54', topStyle: 'baba', pants: '#3a2e24', roll: true, shoes: '#c8966a' }; // bố 12 tuổi (1974)
export const ME = { kind: 'woman', skin: '#e0b892', hair: 'bun', hairColor: '#1e1610', top: '#7a5a62', topStyle: 'canh', pants: '#23211f', shoes: '#5a4a3a' };
export const ONG_CUU = { kind: 'old', skin: '#9a6e4a', hair: 'short', hairColor: '#b8b2a8', top: '#6a6e58', topStyle: 'army', pants: '#3a3a30', roll: true, shoes: '#9a6e4a', hat: 'non' }; // lái đò 61 tuổi, chân đất, nón lá
export const CU = { kind: 'woman', skin: '#c49a74', hair: 'bun', hairColor: '#2a221c', top: '#4a3a2e', topStyle: 'baba', pants: '#1e1a16', shoes: '#c49a74', hat: 'khan', hatColor: '#2a201a' }; // cụ (mẹ ông) năm 1953
const LINH_P = { kind: 'man', skin: '#2a2420', hair: 'short', hairColor: '#141210', top: '#2e3028', topStyle: 'army', pants: '#24241e', shoes: '#141210', hat: 'cap', hatColor: '#26281f' };

export const ch = (k, x, y, h, o) => doll(k, x, y, h, o);
export const lie = (k, x, y, h, o) => k.group({ x, y, r: -Math.PI / 2 }, () => doll(k, 0, 0, h, { ...o, shadow: false, arms: o.arms ?? 'down' }));
export const after = (k, c, off = 0) => k.t > k.cue(c, off);
export const black = (k, c = '#07060a') => { k.ctx.fillStyle = c; k.ctx.fillRect(-300, -300, k.W + 600, k.H + 600); };
export const zoom = (k, cx, cy, s, fn) => k.group({ x: cx, y: cy, s }, () => k.group({ x: -cx, y: -cy }, fn));
export const aim = (k, x, w = 1) => { if (k._vprobe) { const m = k.ctx.getTransform(); k._vprobe.push({ x: m.a * x + m.e, w }); } };

// linh(k, x, yChân, cao, o): LÍNH BỐT năm 1953 — BÓNG ĐEN không mặt (mũ lưỡi trai, áo lính, súng trường).
// o.flip, o.view ('side' mặc định), o.action ('stand'|'walk'), o.sung 'vai' (khoác vai, mặc định) | 'chia' (chĩa ngang về phía trước) · o.alpha.
// Không vẽ máu, không vẽ bắn. vw: 0 sẵn (không kéo máy quay).
export function linh(k, x, y, h, o = {}) {
  const info = doll(k, x, y, h, { ...LINH_P, view: o.view ?? 'side', action: o.action ?? 'stand', arms: o.sung === 'chia' ? 'point' : 'hold', face: 'blank', flip: o.flip, alpha: o.alpha, vw: 0 });
  sung(k, info.hand[0], info.hand[1], h / 330, o.sung === 'chia' ? (o.flip ? Math.PI + 0.04 : -0.04) : (o.flip ? -2.2 : -0.95), o.alpha);
  return info;
}
// sung(k, xTay, yTay, s, gócRad, alpha): súng trường bóng đen (báng + nòng), tâm cầm tại (x, y).
export function sung(k, x, y, s = 1, ang = 0, alpha = 1) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.globalAlpha *= alpha ?? 1;
  P(ctx, '#1a1814', 2.5, () => { ctx.moveTo(-70, -6); ctx.lineTo(-10, -7); ctx.lineTo(-4, 8); ctx.lineTo(-62, 16); ctx.closePath(); }, '#0c0b09'); // báng
  P(ctx, '#22201b', 2, () => ctx.rect(-10, -7, 150, 9), '#0c0b09');                                                                            // thân + nòng
  P(ctx, '#2c2a24', 0, () => ctx.rect(140, -5, 12, 5));
  ctx.restore();
}

// ---------- ĐẠO CỤ ----------
// denHK(k, x, y, s, o): ĐÈN DẦU HOA KỲ (vật chứng 1) — bầu thuỷ tinh đựng dầu, cổ đồng, núm vặn bấc, bóng thuỷ tinh thắt cổ.
// (x, y) = đáy đèn; cao ~270·s. o.lit 0..1 (0 = tắt: không lửa, bóng ám muội) · o.bac 0..1 độ cao bấc (vặn bấc lên → lửa cao) · o.muoi muội đen đầu bóng
// · o.glow quầng sáng quanh (mặc định theo lit) · o.dk tối. Trả { lua: [x, y] } = tâm ngọn lửa (đặt nguồn sáng shade ở đây).
export function denHK(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, lit = o.lit ?? 1, t = k.gt ?? 0;
  const fl = k.still ? 1 : 1 + 0.06 * Math.sin(t * 13.7) + 0.04 * Math.sin(t * 7.3 + 1);
  const hgt = (0.75 + 0.5 * (o.bac ?? 0.4)) * fl;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lit > 0 && (o.glow ?? 1) > 0) { const g = ctx.createRadialGradient(0, -150, 4, 0, -150, 210); g.addColorStop(0, `rgba(255,200,110,${0.5 * lit * (o.glow ?? 1)})`); g.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = g; ctx.fillRect(-220, -370, 440, 440); }
  P(ctx, 'rgba(0,0,0,0.3)', 0, () => ctx.ellipse(0, 2, 62, 9, 0, 0, TAU));
  // bầu dầu thuỷ tinh (trong, thấy mực dầu vàng)
  P(ctx, dk('#9fb8b0', d), 3, () => { ctx.moveTo(-34, 0); ctx.bezierCurveTo(-64, -4, -66, -66, -30, -80); ctx.lineTo(30, -80); ctx.bezierCurveTo(66, -66, 64, -4, 34, 0); ctx.closePath(); });
  ctx.save(); ctx.beginPath(); ctx.moveTo(-34, 0); ctx.bezierCurveTo(-64, -4, -66, -66, -30, -80); ctx.lineTo(30, -80); ctx.bezierCurveTo(66, -66, 64, -4, 34, 0); ctx.closePath(); ctx.clip();
  P(ctx, dk('#c89a3a', d), 0, () => ctx.rect(-70, -38, 140, 40)); ctx.fillStyle = 'rgba(255,230,160,0.35)'; ctx.fillRect(-70, -40, 140, 4);
  ctx.restore();
  P(ctx, 'rgba(255,255,255,0.28)', 0, () => ctx.ellipse(-30, -46, 7, 22, 0.3, 0, TAU));
  P(ctx, dk('#b08a3e', d), 2.5, () => ctx.rect(-22, -94, 44, 16));                    // cổ đồng
  P(ctx, dk('#c8a052', d), 2.5, () => { ctx.moveTo(-30, -94); ctx.lineTo(30, -94); ctx.lineTo(24, -108); ctx.lineTo(-24, -108); ctx.closePath(); }); // đế bóng (vành đồng)
  P(ctx, dk('#b08a3e', d), 2.5, () => ctx.ellipse(40, -100, 10, 10, 0, 0, TAU));        // núm vặn bấc
  P(ctx, dk('#8a6a2e', d), 2, () => ctx.rect(26, -102, 14, 4));
  // bóng thuỷ tinh: phình dưới, thắt cổ, ống cao
  const bong = () => { ctx.moveTo(-20, -108); ctx.bezierCurveTo(-52, -126, -50, -176, -16, -196); ctx.lineTo(-13, -262); ctx.lineTo(13, -262); ctx.lineTo(16, -196); ctx.bezierCurveTo(50, -176, 52, -126, 20, -108); ctx.closePath(); };
  if (lit > 0) { // ngọn lửa trong bóng
    ctx.save(); ctx.globalAlpha *= Math.min(1, lit * 1.4);
    const fy = -116, fh = 58 * hgt;
    P(ctx, '#ff9a2a', 0, () => { ctx.moveTo(0, fy - fh); ctx.bezierCurveTo(13, fy - fh * 0.55, 12, fy - 4, 0, fy); ctx.bezierCurveTo(-12, fy - 4, -13, fy - fh * 0.55, 0, fy - fh); });
    P(ctx, '#fff0c0', 0, () => { ctx.moveTo(0, fy - fh * 0.78); ctx.bezierCurveTo(6, fy - fh * 0.45, 6, fy - 6, 0, fy - 4); ctx.bezierCurveTo(-6, fy - 6, -6, fy - fh * 0.45, 0, fy - fh * 0.78); });
    P(ctx, '#4a78c8', 0, () => ctx.ellipse(0, fy - 3, 7, 3, 0, 0, TAU));
    ctx.restore();
  } else P(ctx, '#2a2018', 0, () => ctx.rect(-6, -118, 12, 8));                         // bấc tắt
  P(ctx, `rgba(${lit > 0 ? '255,236,200' : '200,210,215'},${lit > 0 ? 0.16 : 0.12})`, 2.5, bong, dk(lit > 0 ? '#e8d8b0' : '#8a9498', d));
  if (o.muoi ?? lit <= 0) { ctx.save(); ctx.beginPath(); bong(); ctx.clip(); const g = ctx.createLinearGradient(0, -262, 0, -170); g.addColorStop(0, 'rgba(30,24,20,0.75)'); g.addColorStop(1, 'rgba(30,24,20,0)'); ctx.fillStyle = g; ctx.fillRect(-60, -270, 120, 110); ctx.restore(); }
  P(ctx, 'rgba(255,255,255,0.4)', 0, () => ctx.ellipse(-24, -150, 4, 18, 0.15, 0, TAU));
  ctx.restore();
  return { lua: [x, y - 140 * s] };
}

// bangTQ(k, x, y, s, o): BẰNG TỔ QUỐC GHI CÔNG của ông Út trong khung gỗ kính (vật chứng 2). (x, y) = TÂM; khung 300×220 ·s.
// o.back: mặt sau tấm bìa (bìa nâu, đinh ghim, dòng bút chì run "Anh gọi em về.") · o.chu 0..1 hiện dòng bút chì · o.dk tối · o.rot nghiêng.
// Cận cảnh đọc chữ: s ≥ 2.4.
export function bangTQ(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  P(ctx, 'rgba(0,0,0,0.3)', 0, () => ctx.rect(-146, -104, 300, 220));
  if (o.back) {
    P(ctx, dk('#5a3a22', d), 3, () => ctx.rect(-150, -110, 300, 220));                 // mép khung gỗ
    P(ctx, dk('#9a7a52', d), 2.5, () => ctx.rect(-138, -98, 276, 196));                // bìa các-tông nâu
    ctx.fillStyle = 'rgba(70,50,30,0.18)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(-110 + R(k, i + 900) * 220, -70 + R(k, i + 901) * 140, 18 + R(k, i) * 20, 10, 0, 0, TAU); ctx.fill(); } // ố
    for (const [a, b] of [[-124, -84], [124, -84], [-124, 84], [124, 84]]) P(ctx, dk('#8a8a86', d), 1.5, () => ctx.ellipse(a, b, 4, 4, 0, 0, TAU)); // đinh ghim
    const txt = 'Anh gọi em về.', p = o.chu ?? 1;
    ctx.font = 'italic 500 30px "Be Vietnam Pro"'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const n = Math.round(txt.length * p); let cx = -96;
    for (let i = 0; i < n; i++) { // nét bút chì run: mỗi chữ lệch, nghiêng một chút
      ctx.save(); ctx.translate(cx, -4 + Math.sin(i * 1.7) * 2.2 + i * 0.6); ctx.rotate(-0.06 + Math.sin(i * 2.3) * 0.05);
      ctx.fillStyle = dk('#3a3a3c', d); ctx.globalAlpha *= 0.82; ctx.fillText(txt[i], 0, 0);
      ctx.restore(); cx += ctx.measureText(txt[i]).width + 0.4;
    }
    ctx.restore(); return;
  }
  P(ctx, dk('#4a2e1a', d), 3, () => ctx.rect(-150, -110, 300, 220));                   // khung gỗ
  P(ctx, dk('#6a4628', d), 0, () => ctx.rect(-142, -102, 284, 204));
  P(ctx, dk('#efe4c8', d), 2, () => ctx.rect(-130, -90, 260, 180));                    // giấy ngà
  ctx.strokeStyle = dk('#b8402a', d); ctx.lineWidth = 3; ctx.strokeRect(-122, -82, 244, 164); ctx.lineWidth = 1.2; ctx.strokeRect(-117, -77, 234, 154); // viền hoa văn đỏ
  for (const [a, b] of [[-122, -82], [122, -82], [-122, 82], [122, 82]]) P(ctx, dk('#c8a040', d), 0, () => ctx.ellipse(a, b, 6, 6, 0, 0, TAU));
  P(ctx, dk('#c8382a', d), 1.5, () => ctx.ellipse(0, -58, 15, 15, 0, 0, TAU));         // huy hiệu: sao vàng trên nền đỏ (giản lược)
  ctx.fillStyle = dk('#f2c840', d); ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 4.2 : 10.5, a = -Math.PI / 2 + (i * Math.PI) / 5; i ? ctx.lineTo(r * Math.cos(a), -58 + r * Math.sin(a)) : ctx.moveTo(r * Math.cos(a), -58 + r * Math.sin(a)); } ctx.closePath(); ctx.fill();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = dk('#b8281e', d); ctx.font = '800 23px "Be Vietnam Pro"'; ctx.fillText('TỔ QUỐC GHI CÔNG', 0, -26);
  ctx.fillStyle = dk('#2a2420', d); ctx.font = '600 12px "Be Vietnam Pro"'; ctx.fillText('Liệt sĩ', 0, 0);
  ctx.font = '800 17px "Be Vietnam Pro"'; ctx.fillText('PHẠM VĂN LÀNH', 0, 20);
  ctx.font = '500 10.5px "Be Vietnam Pro"'; ctx.fillText('Sinh năm 1937 · Quê quán: Hưng Yên', 0, 40); ctx.fillText('Hy sinh tháng 1 năm 1954', 0, 54);
  P(ctx, 'rgba(200,40,30,0.55)', 0, () => ctx.ellipse(76, 62, 15, 15, 0, 0, TAU));    // dấu đỏ + chữ ký
  ctx.strokeStyle = dk('#2a2420', d); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(52, 66); ctx.bezierCurveTo(62, 54, 70, 74, 84, 60); ctx.bezierCurveTo(90, 56, 96, 66, 102, 62); ctx.stroke();
  const g = ctx.createLinearGradient(-150, -110, 150, 110); g.addColorStop(0, 'rgba(255,255,255,0.16)'); g.addColorStop(0.35, 'rgba(255,255,255,0)'); g.addColorStop(0.62, 'rgba(255,255,255,0.08)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(-142, -102, 284, 204);                                // phản quang kính
  ctx.restore();
}

// denPin(k, x, y, s, o): ĐÈN PIN sắt (đèn pin của bố). (x, y) = chỗ cầm (giữa thân); hướng chiếu theo o.ang (rad, 0 = sang phải).
// o.on bật (chùm sáng hình nón dài o.len, mặc định 760) · o.len · o.dk. Vẽ chùm sáng TRƯỚC rồi thân đèn.
export function denPin(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, len = o.len ?? 760;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.ang ?? 0);
  if (o.on) { const g = ctx.createLinearGradient(60 * s, 0, len, 0); g.addColorStop(0, 'rgba(255,248,215,0.55)'); g.addColorStop(1, 'rgba(255,248,215,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(56 * s, -14 * s); ctx.lineTo(len, -len * 0.2); ctx.lineTo(len, len * 0.2); ctx.lineTo(56 * s, 14 * s); ctx.closePath(); ctx.fill(); }
  ctx.scale(s, s);
  P(ctx, dk('#8a8e92', d), 2.5, () => ctx.roundRect(-58, -11, 92, 22, 5));
  ctx.strokeStyle = dk('#5a5e62', d); ctx.lineWidth = 1.5; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-50 + i * 10, -10); ctx.lineTo(-50 + i * 10, 10); ctx.stroke(); } // khía chống trượt
  P(ctx, dk('#a8acb0', d), 2.5, () => { ctx.moveTo(34, -11); ctx.lineTo(58, -17); ctx.lineTo(58, 17); ctx.lineTo(34, 11); ctx.closePath(); });
  P(ctx, o.on ? '#fff6d8' : dk('#c8ccc8', d), 2, () => ctx.ellipse(58, 0, 4, 16, 0, 0, TAU));
  P(ctx, dk('#c83a2a', d), 1.5, () => ctx.rect(-6, -15, 12, 5));                        // công tắc
  ctx.restore();
}

// vetChan(k, x, y, s, o): VỆT CHÂN TRẦN ƯỚT trên tấm ván (khoảnh khắc "không thể" s38). (x, y) = giữa vệt; o.n số bàn chân (mặc định 2,
// trái + phải lệch nhau) · o.dry 0..1 khô dần (mờ + co) · o.rot hướng bước (rad, mặc định -π/2 = bước ra xa máy quay) · o.small (1 = chân con trai 16 tuổi).
export function vetChan(k, x, y, s = 1, o = {}) {
  const { ctx } = k, dry = o.dry ?? 0, n = o.n ?? 2, a = 0.85 * (1 - dry * 0.8);
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot ?? -Math.PI / 2) + Math.PI / 2); ctx.scale(s * (1 - dry * 0.12), s * (1 - dry * 0.12));
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1, fy = -i * 120 + 60 * (n - 1) / 2;
    ctx.save(); ctx.translate(side * 26, fy); ctx.scale(side, 1);
    ctx.fillStyle = `rgba(22,16,10,${a})`; ctx.strokeStyle = `rgba(235,242,245,${0.45 * (1 - dry)})`; ctx.lineWidth = 2.2; // vệt nước sẫm + viền ánh nước
    ctx.beginPath(); ctx.moveTo(0, 46); ctx.bezierCurveTo(-20, 44, -24, 10, -18, -14); ctx.bezierCurveTo(-14, -36, 10, -40, 14, -22); ctx.bezierCurveTo(18, -4, 8, 12, 12, 30); ctx.bezierCurveTo(14, 44, 8, 48, 0, 46); ctx.fill(); ctx.stroke(); // gan bàn chân
    for (const [tx, ty, r] of [[-12, -46, 8], [1, -50, 6.5], [11, -47, 5.5], [18, -42, 4.8], [23, -35, 4.2]]) { ctx.beginPath(); ctx.ellipse(tx, ty, r, r * 1.15, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = `rgba(220,230,235,${0.22 * (1 - dry)})`; ctx.beginPath(); ctx.ellipse(-6, -8, 4, 14, 0.2, 0, TAU); ctx.fill(); // ánh nước
    ctx.restore();
  }
  ctx.restore();
}

// gon(k, x, y, o): GỢN NƯỚC vòng tròn lan ra trên mặt ao (dẹt 0.28). o.p 0..1 tiến độ (mặc định chạy theo thời gian) · o.n số vòng · o.r bán kính tối đa
// · o.a độ đậm · o.color. Dùng cho tiếng lội nước: đặt chuỗi gon dọc đường lội, mỗi bước một gon.
export function gon(k, x, y, o = {}) {
  const { ctx } = k, n = o.n ?? 3, rmax = o.r ?? 160, base = o.p ?? (((k.gt ?? 0) * 0.45) % 1);
  ctx.save(); ctx.lineWidth = o.lw ?? 2.5;
  for (let i = 0; i < n; i++) {
    const u = (base + i / n) % 1, r = 12 + u * rmax;
    ctx.strokeStyle = o.color ?? `rgba(220,226,230,${(o.a ?? 0.5) * (1 - u)})`;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.28, 0, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

// chongBat(k, x, y, s, o): CHỒNG BÁT sứ trắng viền xanh + đôi đũa (rửa ở cầu ao). (x, y) = đáy. o.n số bát (mặc định 6) · o.dk · o.do đổ (bỏ chạy, s09).
export function chongBat(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0, n = o.n ?? 6;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.do) { for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-90 + i * 58, -6 - (i % 2) * 8); ctx.rotate(-0.4 + i * 0.35); P(ctx, dk('#eeeee8', d), 2.5, () => { ctx.moveTo(-34, -20); ctx.bezierCurveTo(-32, 2, -14, 8, 0, 8); ctx.bezierCurveTo(14, 8, 32, 2, 34, -20); ctx.closePath(); }); P(ctx, dk('#c8cccc', d), 2, () => ctx.ellipse(0, -20, 34, 8, 0, 0, TAU)); ctx.restore(); } ctx.restore(); return; }
  for (let i = 0; i < n; i++) {
    const yy = -i * 13;
    P(ctx, dk('#eeeee8', d), 2.5, () => { ctx.moveTo(-50, yy - 30); ctx.bezierCurveTo(-48, yy - 6, -24, yy, 0, yy); ctx.bezierCurveTo(24, yy, 48, yy - 6, 50, yy - 30); ctx.closePath(); });
    ctx.strokeStyle = dk('#4a6a9a', d); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-46, yy - 22); ctx.quadraticCurveTo(0, yy - 14, 46, yy - 22); ctx.stroke();
  }
  P(ctx, dk('#d8d8d0', d), 2.5, () => ctx.ellipse(0, -n * 13 - 17, 50, 11, 0, 0, TAU));
  ctx.strokeStyle = dk('#c8a868', d); ctx.lineWidth = 3.5; for (const dx of [0, 7]) { ctx.beginPath(); ctx.moveTo(-60 + dx, -n * 13 - 4); ctx.lineTo(70 + dx, -n * 13 - 34); ctx.stroke(); } // đôi đũa tre
  ctx.restore();
}

// ---------- PHÔNG ----------
const SKY = {
  chieu: ['#7a8288', '#c8bca4'],   // chiều đông âm u
  sam: ['#2a2e44', '#6a5a62'],      // sẩm tối: lam tím, chân trời còn chút hồng xám
  dem: ['#0a0e18', '#18202e'],      // đêm nồm, mây kín, không trăng
  sang: ['#8a98a8', '#d8d4c8'],     // sáng sớm sương
  trua: ['#a8b8c0', '#e2ddd0'],     // trưa đông nhạt nắng
};
const DARK = { chieu: 0.1, sam: 0.38, dem: 0.58, sang: 0.12, trua: 0 };

// buiTre(ctx, k, cx, yGốc, rộng, cao, d, seed): BỤI TRE GAI lớn — gò gốc rối, gai chằng chịt, ~22 cây cong ra ngoài, lá ở 60% trên.
function buiTre(ctx, k, cx, by, w, h, d, sd = 0) {
  const r = (i) => R(k, sd + i);
  P(ctx, dk('#3a2e22', d), 3, () => { ctx.moveTo(cx - w * 0.42, by + 6); ctx.bezierCurveTo(cx - w * 0.38, by - 60, cx - w * 0.15, by - 92, cx, by - 96); ctx.bezierCurveTo(cx + w * 0.18, by - 92, cx + w * 0.4, by - 58, cx + w * 0.44, by + 6); ctx.closePath(); }); // gò gốc
  const culms = [];
  for (let i = 0; i < 22; i++) {
    const u = (i + 0.5) / 22 - 0.5, x0 = cx + u * w * 0.62 + (r(i) - 0.5) * 18, lean = u * 1.5 + (r(i + 40) - 0.5) * 0.35;
    const hh = h * (0.72 + r(i + 80) * 0.32) * (1 - Math.abs(u) * 0.45);
    culms.push({ x0, y0: by - 40 - r(i + 120) * 40, x1: x0 + lean * h * 0.55, y1: by - hh, cxp: x0 + lean * h * 0.08, cyp: by - hh * 0.55, w0: 13 + r(i + 160) * 6 });
  }
  culms.sort((a, b) => a.w0 - b.w0);
  const qp = (c, s) => [(1 - s) ** 2 * c.x0 + 2 * (1 - s) * s * c.cxp + s * s * c.x1, (1 - s) ** 2 * c.y0 + 2 * (1 - s) * s * c.cyp + s * s * c.y1];
  culms.forEach((c, i) => { // thân tre: vẽ từng đoạn thon dần + đốt
    const col = dk(['#4e5a2e', '#5a6232', '#46502a', '#62683a'][i % 4], d);
    for (let s = 0; s < 1; s += 0.1) { const [ax, ay] = qp(c, s), [bx, by2] = qp(c, s + 0.1), wd = c.w0 * (1 - s * 0.75);
      ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = wd + 3; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by2); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.stroke();
      ctx.strokeStyle = dk('#a8a870', d + 0.2); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx - wd * 0.5, by2); ctx.lineTo(bx + wd * 0.5, by2); ctx.stroke(); }
  });
  ctx.strokeStyle = dk('#2a2418', d); ctx.lineWidth = 2.2; // gai: cành tăm nhọn rối quanh gốc
  for (let i = 0; i < 90; i++) { const x = cx + (r(i + 300) - 0.5) * w * 0.8, y = by - 20 - r(i + 400) * 150, a = r(i + 500) * TAU, l = 16 + r(i + 600) * 26; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.lineTo(x + Math.cos(a + 0.6) * l * 1.5, y + Math.sin(a + 0.6) * l * 1.5); ctx.stroke(); }
  culms.forEach((c, i) => { // lá: chùm lá mác thõng xuống
    for (let j = 0; j < 9; j++) { const s = 0.4 + j * 0.068, [lx, ly] = qp(c, s);
      for (let m = 0; m < 5; m++) { const a = (c.x1 > c.x0 ? 0.5 : Math.PI - 0.5) + (r(i * 50 + j * 5 + m) - 0.5) * 1.6, L = 26 + r(i * 50 + j * 5 + m + 7) * 22;
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(a); ctx.fillStyle = dk(['#3e5a2a', '#4e6a30', '#36502a', '#5a7438'][(i + j + m) % 4], d); ctx.beginPath(); ctx.ellipse(L * 0.5, 0, L * 0.5, 4.2, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
  });
}
// cayChuoi(ctx, x, y, s, d): bụi chuối bờ ao.
function cayChuoi(ctx, x, y, s, d) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, dk('#6a7a4a', d), 2.5, () => ctx.rect(-12, -170, 24, 170));
  for (const [a, l] of [[-2.4, 150], [-1.9, 170], [-1.2, 160], [-0.7, 150], [-0.2, 120]]) { ctx.save(); ctx.translate(0, -170); ctx.rotate(a); P(ctx, dk('#4e6a32', d), 2.5, () => { ctx.moveTo(0, 0); ctx.quadraticCurveTo(l * 0.5, -34, l, 6); ctx.quadraticCurveTo(l * 0.5, 22, 0, 0); }); ctx.strokeStyle = dk('#8a9a5a', d); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(l * 0.5, -6, l, 6); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// nhaSau(ctx, k, x0, x1, yChân, nam, d, den): MẶT SAU NHÀ nhìn từ bên kia ao. nam 1953 = nhà tranh vách đất · khác = nhà ngói ba gian tường vôi.
// Cửa sổ buồng ông ở TRE.cua (song gỗ). den 0..1 sáng cửa sổ (vẽ tĩnh; quầng động vẽ ngoài cache).
function nhaSau(ctx, k, x0, x1, y, nam, d) {
  const tranh = nam === 1953, wt = y - 170, rf = wt - 150;
  P(ctx, dk(tranh ? '#8a7454' : '#c8bc98', d), 3, () => ctx.rect(x0, wt, x1 - x0, y - wt));          // tường
  ctx.fillStyle = `rgba(60,50,36,${tranh ? 0.22 : 0.14})`; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(x0 + R(k, i + 700) * (x1 - x0), wt + 30 + R(k, i + 701) * 120, 50, 24, 0, 0, TAU); ctx.fill(); } // loang
  if (tranh) { // mái rạ dày, mép xơ
    P(ctx, dk('#8a7040', d), 3, () => { ctx.moveTo(x0 - 60, wt + 10); ctx.lineTo(x0 + 80, rf); ctx.lineTo(x1 - 80, rf); ctx.lineTo(x1 + 60, wt + 10); ctx.closePath(); });
    ctx.strokeStyle = dk('#6a5430', d); ctx.lineWidth = 2; for (let i = 0; i < 70; i++) { const xx = x0 - 50 + i * (x1 - x0 + 100) / 70; ctx.beginPath(); ctx.moveTo(xx, wt + 8); ctx.lineTo(xx + 6, wt + 22 + R(k, i + 760) * 10); ctx.stroke(); }
    ctx.strokeStyle = dk('#a88a52', d); ctx.lineWidth = 1.6; for (let i = 0; i < 40; i++) { const yy = rf + 10 + R(k, i + 800) * 140; ctx.beginPath(); ctx.moveTo(x0 + R(k, i + 840) * (x1 - x0), yy); ctx.lineTo(x0 + R(k, i + 840) * (x1 - x0) + 40, yy + 4); ctx.stroke(); }
  } else { // mái ngói đỏ sẫm
    P(ctx, dk('#7a3a2a', d), 3, () => { ctx.moveTo(x0 - 50, wt + 6); ctx.lineTo(x0 + 70, rf); ctx.lineTo(x1 - 70, rf); ctx.lineTo(x1 + 50, wt + 6); ctx.closePath(); });
    ctx.strokeStyle = dk('#5a2a1e', d); ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { const yy = rf + i * 26; ctx.beginPath(); ctx.moveTo(x0 + 70 - (yy - rf) * 0.8, yy); ctx.lineTo(x1 - 70 + (yy - rf) * 0.8, yy); ctx.stroke(); }
    P(ctx, dk('#5a2a1e', d), 2.5, () => ctx.rect(x0 + 60, rf - 10, x1 - x0 - 120, 12));
  }
  // cửa sau + cửa sổ buồng (song gỗ)
  P(ctx, dk('#2a2018', d), 3, () => ctx.rect(x0 + (x1 - x0) * 0.22, wt + 40, 110, y - wt - 40));
  const c = TRE.cua; P(ctx, dk('#3a2c1e', d), 3, () => ctx.rect(c.x - 60, c.y - 50, 120, 100));
  P(ctx, dk('#141010', d), 0, () => ctx.rect(c.x - 50, c.y - 42, 100, 84));
}
// AO_NHA: nhìn TỪ PHÍA NHÀ ra ao (người kể đứng/ngồi ở cầu ao, bụi tre bên kia). Cửa sổ buồng ông ở SAU LƯNG người xem (ngoài khung, trên trái).
// AO.cau: ván cầu ao (x0→x1, mặt ván y) · AO.ngoi: chỗ người ngồi rửa bát / đứng huýt sáo · AO.tre: tâm gốc bụi tre · AO.giua: giữa ao (chỗ tiếng lội dừng)
// · AO.den: vệt ánh đèn hắt xuống mặt ao (x, y0 → y1).
export const AO = { bo: 560, tre: { x: 1240, y: 590 }, cau: { x0: 470, x1: 900, y: 884 }, ngoi: { x: 800, y: 884 }, giua: { x: 1050, y: 740 }, den: { x: 930, y0: 640, y1: 860 } };
// aoNha(k, o): o.time 'chieu'|'sam'|'dem'|'sang'|'trua' · o.nam 1998 (mặc định; có cột điện xa) | 1974 | 1953 (không điện)
// · o.den 0..1 vệt sáng đèn của ông trên mặt ao (động, lung linh) · o.beo 0..1 bèo tấm phủ mặt ao · o.vetBeo 0..1 vệt bèo rẽ (gốc tre → giữa ao → vòng về, s17)
// · o.ham hố hầm cũ sập ở gốc tre (1998) · o.suong 0..1 sương trôi. Phần tĩnh qua cached(); gợn nước + vệt đèn động.
export function aoNha(k, o = {}) {
  const time = o.time ?? 'sam', nam = o.nam ?? 1998, d = DARK[time] ?? 0.3, beo = o.beo ?? 0.5;
  cached(k, `ao181|${time}|${nam}|${beo}|${o.ham ? 1 : 0}|${k.W}`, () => {
    const { ctx, W } = k;
    const g = ctx.createLinearGradient(0, -300, 0, AO.bo); g.addColorStop(0, SKY[time][0]); g.addColorStop(1, SKY[time][1]); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, AO.bo + 320);
    for (let i = 0; i < 8; i++) P(ctx, `rgba(${time === 'dem' ? '30,34,46' : '90,92,104'},0.45)`, 0, () => ctx.ellipse(R(k, i + 50) * W, 40 + R(k, i + 51) * 200, 260, 60, 0, 0, TAU)); // mây kín
    P(ctx, dk('#2e3a2a', d + 0.15), 0, () => { ctx.moveTo(-300, AO.bo); for (let x = -300; x <= W + 300; x += 60) ctx.lineTo(x, AO.bo - 70 - Math.abs(Math.sin(x * 0.011)) * 60 - R(k, x) * 20); ctx.lineTo(W + 300, AO.bo); ctx.closePath(); }); // luỹ tre làng xa
    if (nam !== 1953) { P(ctx, dk('#3a3a36', d + 0.1), 0, () => ctx.rect(330, AO.bo - 260, 8, 260)); ctx.strokeStyle = dk('#1e1e1e', d); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-300, AO.bo - 230); ctx.quadraticCurveTo(140, AO.bo - 200, 334, AO.bo - 250); ctx.quadraticCurveTo(560, AO.bo - 210, 900, AO.bo - 238); ctx.stroke(); } // cột điện xa
    P(ctx, dk('#4a3e2c', d), 0, () => ctx.rect(-300, AO.bo - 12, W + 600, 30));          // bờ xa
    cayChuoi(ctx, 640, AO.bo + 4, 0.9, d + 0.05); cayChuoi(ctx, 760, AO.bo + 8, 0.7, d + 0.1);
    // nước ao
    const gw = ctx.createLinearGradient(0, AO.bo, 0, 1100); gw.addColorStop(0, dk('#3a4a46', d)); gw.addColorStop(1, dk('#1e2a28', d)); ctx.fillStyle = gw; ctx.fillRect(-300, AO.bo + 10, W + 600, 1200);
    ctx.save(); ctx.translate(0, 2 * AO.tre.y + 18); ctx.scale(1, -0.72); ctx.globalAlpha = 0.32; buiTre(ctx, k, AO.tre.x, AO.tre.y, 560, 620, Math.min(0.9, d + 0.3), 11); ctx.restore(); // bóng bụi tre dưới nước
    buiTre(ctx, k, AO.tre.x, AO.tre.y, 560, 620, d, 11);
    if (o.ham) { P(ctx, dk('#0e0a08', d), 2.5, () => ctx.ellipse(AO.tre.x - 70, AO.tre.y - 26, 46, 22, -0.1, 0, TAU)); ctx.strokeStyle = dk('#5a4a34', d); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(AO.tre.x - 120, AO.tre.y - 20); ctx.lineTo(AO.tre.x - 20, AO.tre.y - 34); ctx.stroke(); } // miệng hầm cũ sập
    // bèo tấm: đám chấm xanh nhạt dày ở mép ao, thưa ra giữa
    for (let i = 0; i < 1400 * beo; i++) { const x = -260 + R(k, i + 2000) * (W + 520), yy = AO.bo + 24 + R(k, i + 3000) ** 0.7 * 520; const near = yy > 860 || x < 300 || x > 1650 || R(k, i + 4000) < 0.45; if (!near) continue; ctx.fillStyle = dk(['#6a8a3a', '#7a9a44', '#5a7a32'][i % 3], d); ctx.beginPath(); ctx.ellipse(x, yy, 3.2 + (yy - AO.bo) * 0.006, 1.4 + (yy - AO.bo) * 0.0025, 0, 0, TAU); ctx.fill(); }
    // bờ gần (trái) + cầu ao ba tấm ván
    P(ctx, dk('#4a3a28', d), 3, () => { ctx.moveTo(-300, 820); ctx.quadraticCurveTo(200, 830, AO.cau.x0 + 30, 900); ctx.lineTo(AO.cau.x0 + 10, 1100); ctx.lineTo(-300, 1100); ctx.closePath(); });
    ctx.strokeStyle = dk('#4e5a2e', d); ctx.lineWidth = 2.5; for (let i = 0; i < 26; i++) { const x = -260 + i * 30, yy = 830 + (i * 7) % 30; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + 6, yy - 22 - (i % 4) * 6); ctx.stroke(); } // cỏ
    for (const cx of [AO.cau.x0 + 120, AO.cau.x0 + 260, AO.cau.x1 - 20]) P(ctx, dk('#3a2a1a', d), 2.5, () => ctx.rect(cx - 7, AO.cau.y + 6, 14, 90)); // cọc
    for (let i = 0; i < 3; i++) P(ctx, dk(['#8a6a44', '#7a5c3a', '#94744c'][i], d), 3, () => ctx.rect(AO.cau.x0 + i * 4, AO.cau.y - 6 + i * 7, AO.cau.x1 - AO.cau.x0 - i * 8, 8)); // ván
    ctx.strokeStyle = dk('#5a4228', d); ctx.lineWidth = 1.5; for (let i = 0; i < 6; i++) { const x = AO.cau.x0 + 40 + i * 64; ctx.beginPath(); ctx.moveTo(x, AO.cau.y - 4); ctx.lineTo(x + 30, AO.cau.y - 3); ctx.stroke(); } // vân gỗ
  });
  const { ctx } = k, t = k.gt ?? 0;
  // gợn mặt ao (động nhẹ)
  ctx.strokeStyle = `rgba(200,214,214,${0.16 - d * 0.08})`; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) { const yy = AO.bo + 70 + i * 52; ctx.beginPath(); for (let x = -200; x < k.W + 200; x += 40) { const y = yy + Math.sin(x * 0.017 + t * 0.6 + i * 1.3) * 3; x === -200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  if (o.vetBeo) { // vệt bèo rẽ: từ gốc tre ra giữa ao rồi vòng về (nước đen lộ ra giữa lớp bèo)
    const p = Math.min(1, o.vetBeo), pts = []; for (let s = 0; s <= 1.0001; s += 0.02) { const u = s * 2; const [x, y] = u <= 1 ? [AO.tre.x - 90 + (AO.giua.x - AO.tre.x + 90) * u, AO.tre.y + 20 + (AO.giua.y - AO.tre.y - 20) * u] : [AO.giua.x + Math.sin((u - 1) * Math.PI) * 120, AO.giua.y - (u - 1) * (AO.giua.y - AO.tre.y - 30)]; pts.push([x, y]); }
    const nn = Math.max(2, Math.round(pts.length * p)); ctx.strokeStyle = dk('#16201e', d * 0.5); ctx.lineCap = 'round';
    for (let i = 1; i < nn; i++) { ctx.lineWidth = 14 + (pts[i][1] - AO.bo) * 0.05; ctx.beginPath(); ctx.moveTo(...pts[i - 1]); ctx.lineTo(...pts[i]); ctx.stroke(); }
  }
  if (o.den) { // ánh đèn dầu của ông (sau lưng người xem) hắt xuống mặt ao thành vệt vàng lung linh
    for (let i = 0; i < 16; i++) { const u = i / 15, y = AO.den.y0 + (AO.den.y1 - AO.den.y0) * u, w = 18 + u * 60, sx = Math.sin(t * 2.1 + i * 1.7) * 10;
      ctx.fillStyle = `rgba(255,196,110,${o.den * (0.1 + 0.32 * u) * (0.75 + 0.25 * Math.sin(t * 5 + i))})`; ctx.beginPath(); ctx.ellipse(AO.den.x + sx, y, w, 3 + u * 2.5, 0, 0, TAU); ctx.fill(); }
  }
  if (o.suong) { ctx.fillStyle = `rgba(200,206,214,${0.12 * o.suong})`; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(((i * 520 + t * 18) % 2600) - 340, AO.bo + 40 + i * 30, 420, 34, 0, 0, TAU); ctx.fill(); } }
}
export const AO_DEN = (a = 1) => ({ x: 760, y: 380, r: 820, warm: 1, flicker: 1, a }); // nguồn sáng: cửa sổ buồng ông sau lưng người xem (trên trái), cho shade()

// AO_TRE: nhìn TỪ BỤI TRE về phía nhà (góc "ai đó trong bụi tre"). Bờ bên kia là mặt sau nhà, cửa sổ buồng ông TRE.cua, cầu ao TRE.cau.
// TRE.nuoc: mép nước bên nhà · TRE.giua: giữa ao (chỗ vệt đèn in xuống, tiếng lội dừng lại).
export const TRE = { bo: 612, cua: { x: 1180, y: 470 }, cau: { x0: 800, x1: 960, y: 626 }, nha: { x0: 520, x1: 1460 }, giua: { x: 1150, y: 800 } };
// aoTre(k, o): o.time 'sam'|'dem'|'sang'|'chieu' · o.nam 1998 | 1953 (nhà tranh) · o.den 0..1 cửa sổ sáng đèn + vệt sáng in xuống ao (động)
// · o.khung 0..1 thân tre tiền cảnh hai bên + lá rủ phía trên (nhìn qua kẽ tre) · o.suong.
export function aoTre(k, o = {}) {
  const time = o.time ?? 'dem', nam = o.nam ?? 1998, d = DARK[time] ?? 0.4, den = o.den ?? 0;
  cached(k, `tre181|${time}|${nam}|${k.W}`, () => {
    const { ctx, W } = k;
    const g = ctx.createLinearGradient(0, -300, 0, TRE.bo); g.addColorStop(0, SKY[time][0]); g.addColorStop(1, SKY[time][1]); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, TRE.bo + 320);
    for (let i = 0; i < 8; i++) P(ctx, `rgba(${time === 'dem' ? '30,34,46' : '90,92,104'},0.45)`, 0, () => ctx.ellipse(R(k, i + 60) * W, 30 + R(k, i + 61) * 160, 260, 56, 0, 0, TAU));
    P(ctx, dk('#2a3426', d + 0.2), 0, () => { ctx.moveTo(-300, TRE.bo - 40); for (let x = -300; x <= W + 300; x += 50) ctx.lineTo(x, TRE.bo - 160 - Math.abs(Math.sin(x * 0.009 + 1)) * 90); ctx.lineTo(W + 300, TRE.bo - 40); ctx.closePath(); }); // cây vườn sau nhà
    nhaSau(ctx, k, TRE.nha.x0, TRE.nha.x1, TRE.bo, nam, d);
    cayChuoi(ctx, 420, TRE.bo, 0.8, d); cayChuoi(ctx, 1560, TRE.bo, 0.95, d + 0.05);
    if (nam !== 1953) { P(ctx, dk('#3a3a36', d + 0.1), 0, () => ctx.rect(1640, TRE.bo - 420, 9, 420)); ctx.strokeStyle = dk('#1e1e1e', d); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(1644, TRE.bo - 410); ctx.quadraticCurveTo(1500, TRE.bo - 360, 1300, TRE.bo - 290); ctx.stroke(); }
    P(ctx, dk('#4a3a28', d), 0, () => ctx.rect(-300, TRE.bo - 6, W + 600, 18));          // bờ bên nhà
    P(ctx, dk('#6a5e4a', d), 2.5, () => ctx.ellipse(700, TRE.bo - 20, 40, 22, 0, 0, TAU)); // chum nước
    const gw = ctx.createLinearGradient(0, TRE.bo, 0, 1100); gw.addColorStop(0, dk('#34443e', d)); gw.addColorStop(1, dk('#141c1a', d)); ctx.fillStyle = gw; ctx.fillRect(-300, TRE.bo + 12, W + 600, 1200);
    ctx.save(); ctx.translate(0, 2 * TRE.bo + 20); ctx.scale(1, -0.6); ctx.globalAlpha = 0.22; nhaSau(ctx, k, TRE.nha.x0, TRE.nha.x1, TRE.bo, nam, Math.min(0.9, d + 0.3)); ctx.restore(); // bóng nhà dưới nước
    for (let i = 0; i < 700; i++) { const x = -260 + R(k, i + 5000) * (W + 520), yy = TRE.bo + 20 + R(k, i + 5600) ** 0.6 * 480; if (Math.abs(x - TRE.cua.x) < 90 && yy < 960) continue; ctx.fillStyle = dk(['#5a7a32', '#6a8a3a'][i % 2], d + 0.1); ctx.beginPath(); ctx.ellipse(x, yy, 3 + (yy - TRE.bo) * 0.007, 1.3 + (yy - TRE.bo) * 0.003, 0, 0, TAU); ctx.fill(); } // bèo
    // cầu ao bên nhà (ván thò ra mặt nước, nhìn từ xa)
    P(ctx, dk('#7a5c3a', d), 2.5, () => { ctx.moveTo(TRE.cau.x0, TRE.cau.y - 10); ctx.lineTo(TRE.cau.x1, TRE.cau.y - 10); ctx.lineTo(TRE.cau.x1 + 14, TRE.cau.y + 2); ctx.lineTo(TRE.cau.x0 - 10, TRE.cau.y + 2); ctx.closePath(); });
    for (const cx of [TRE.cau.x0 + 30, TRE.cau.x1 - 10]) P(ctx, dk('#3a2a1a', d), 2, () => ctx.rect(cx - 4, TRE.cau.y + 2, 8, 30));
  });
  const { ctx } = k, t = k.gt ?? 0, c = TRE.cua;
  if (den > 0) { // cửa sổ sáng + quầng + vệt sáng in xuống mặt ao
    const fl = k.still ? 1 : 0.9 + 0.1 * Math.sin(t * 9) * Math.sin(t * 3.1);
    ctx.fillStyle = `rgba(255,190,96,${0.85 * den * fl})`; ctx.fillRect(c.x - 50, c.y - 42, 100, 84);
    ctx.strokeStyle = 'rgba(60,40,20,0.9)'; ctx.lineWidth = 6; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(c.x - 50 + i * 20, c.y - 42); ctx.lineTo(c.x - 50 + i * 20, c.y + 42); ctx.stroke(); } // song cửa
    const g = ctx.createRadialGradient(c.x, c.y, 10, c.x, c.y, 260); g.addColorStop(0, `rgba(255,190,100,${0.4 * den})`); g.addColorStop(1, 'rgba(255,190,100,0)'); ctx.fillStyle = g; ctx.fillRect(c.x - 260, c.y - 260, 520, 520);
    for (let i = 0; i < 22; i++) { const u = i / 21, y = TRE.bo + 22 + u * 420, w = 10 + u * 46, sx = Math.sin(t * 1.9 + i * 1.3) * (6 + u * 10);
      ctx.fillStyle = `rgba(255,192,100,${den * (0.42 - 0.3 * u) * (0.7 + 0.3 * Math.sin(t * 4.3 + i))})`; ctx.beginPath(); ctx.ellipse(c.x + sx, y, w, 2.5 + u * 3, 0, 0, TAU); ctx.fill(); }
  }
  ctx.strokeStyle = `rgba(190,206,206,${0.12 - d * 0.05})`; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) { const yy = TRE.bo + 60 + i * 64; ctx.beginPath(); for (let x = -200; x < k.W + 200; x += 40) { const y = yy + Math.sin(x * 0.015 + t * 0.5 + i) * 3; x === -200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  if (o.khung) { // nhìn qua kẽ tre: hai thân tre tiền cảnh (mờ tối) + lá rủ
    ctx.save(); ctx.globalAlpha *= o.khung;
    for (const [x, w, lean] of [[560, 46, -0.06], [640, 30, 0.03], [1360, 40, 0.05], [1300, 26, -0.04]]) { ctx.strokeStyle = '#0e120c'; ctx.lineWidth = w; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(x - lean * 600, 1200); ctx.lineTo(x + lean * 900, -200); ctx.stroke(); ctx.strokeStyle = 'rgba(120,130,90,0.18)'; ctx.lineWidth = 3; for (let y = 1100; y > -150; y -= 150) { const xx = x + lean * (1200 - y) * 0.75 - lean * 600; ctx.beginPath(); ctx.moveTo(xx - w / 2, y); ctx.lineTo(xx + w / 2, y); ctx.stroke(); } }
    for (let i = 0; i < 60; i++) { const x = 420 + R(k, i + 7000) * 1080, y = -40 + R(k, i + 7100) * 210 + Math.sin(t * 0.8 + i) * 3, a = 1.2 + (R(k, i + 7200) - 0.5) * 1.2, L = 40 + R(k, i + 7300) * 40; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#0c120a'; ctx.beginPath(); ctx.ellipse(L / 2, 0, L / 2, 6, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  if (o.suong) { ctx.fillStyle = `rgba(200,206,214,${0.12 * o.suong})`; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(((i * 520 + t * 18) % 2600) - 340, TRE.bo + 30 + i * 34, 420, 34, 0, 0, TAU); ctx.fill(); } }
}
export const TRE_DEN = (a = 1) => ({ x: TRE.cua.x, y: TRE.cua.y + 30, r: 420, warm: 1, flicker: 1, a });

// VAN_CAU: CẬN CẢNH MẶT VÁN CẦU AO (nhìn chếch từ trên, ba tấm ván chạy ra xa về phía bụi tre) — cảnh ván lún + vệt chân (s38),
// chân người đứng trên ván, tay đặt trên ván. VAN.y0 mép gần (dưới khung), VAN.y1 mép xa; VAN.x tâm.
export const VAN = { x: 960, y0: 960, y1: 420, w0: 760, w1: 330 };
// vanCau(k, o): o.time 'dem'|'sam'|'sang' · o.lun 0..1 ván lún xuống (vệt nước tràn mép) · o.uot 0..1 ván ướt sẫm · o.dk.
export function vanCau(k, o = {}) {
  const time = o.time ?? 'dem', d = (DARK[time] ?? 0.4) + (o.dk ?? 0);
  cached(k, `van181|${time}|${k.W}`, () => {
    const { ctx, W } = k;
    const gw = ctx.createLinearGradient(0, -300, 0, 1100); gw.addColorStop(0, dk('#22302c', d)); gw.addColorStop(1, dk('#141c1a', d)); ctx.fillStyle = gw; ctx.fillRect(-300, -300, W + 600, 1500);
    for (let i = 0; i < 900; i++) { const x = -260 + R(k, i + 8000) * (W + 520), yy = -200 + R(k, i + 8600) * 1300; if (Math.abs(x - VAN.x) < 420) continue; ctx.fillStyle = dk(['#5a7a32', '#6a8a3a'][i % 2], d + 0.1); ctx.beginPath(); ctx.ellipse(x, yy, 4 + yy * 0.004, 2 + yy * 0.002, 0, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 3; i++) { // ba tấm ván (hình thang phối cảnh)
      const a0 = -VAN.w0 / 2 + (i * VAN.w0) / 3 + 6, a1 = a0 + VAN.w0 / 3 - 12, b0 = -VAN.w1 / 2 + (i * VAN.w1) / 3 + 3, b1 = b0 + VAN.w1 / 3 - 6;
      P(ctx, dk(['#8a6a44', '#7a5c3a', '#94744c'][i], d), 3, () => { ctx.moveTo(VAN.x + a0, VAN.y0 + 140); ctx.lineTo(VAN.x + b0, VAN.y1); ctx.lineTo(VAN.x + b1, VAN.y1); ctx.lineTo(VAN.x + a1, VAN.y0 + 140); ctx.closePath(); });
      ctx.strokeStyle = dk('#5a4228', d); ctx.lineWidth = 2; for (let j = 0; j < 5; j++) { const u = 0.1 + j * 0.18, xa = VAN.x + a0 + (b0 - a0) * u + 20, xb = VAN.x + a1 + (b1 - a1) * u - 20, y = VAN.y0 + 140 + (VAN.y1 - VAN.y0 - 140) * u; ctx.beginPath(); ctx.moveTo(xa, y); ctx.quadraticCurveTo((xa + xb) / 2, y + 4, xb, y - 2); ctx.stroke(); } // vân gỗ
      P(ctx, dk('#3a2a1a', d), 2, () => ctx.ellipse(VAN.x + (a0 + a1) / 2 * 0.98, VAN.y0 + 60, 5, 3, 0, 0, TAU)); // đinh
    }
  });
  const { ctx } = k;
  if (o.uot) { ctx.fillStyle = `rgba(20,16,12,${0.3 * o.uot})`; ctx.beginPath(); ctx.moveTo(VAN.x - VAN.w0 / 2, VAN.y0 + 140); ctx.lineTo(VAN.x - VAN.w1 / 2, VAN.y1); ctx.lineTo(VAN.x + VAN.w1 / 2, VAN.y1); ctx.lineTo(VAN.x + VAN.w0 / 2, VAN.y0 + 140); ctx.closePath(); ctx.fill(); }
  if (o.lun) { // ván lún: nước trào lên hai mép ván + gợn nhỏ hai bên
    const p = o.lun, t = k.gt ?? 0; ctx.strokeStyle = `rgba(210,224,226,${0.55 * p})`; ctx.lineWidth = 3;
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const u = 0.25 + i * 0.13, y = VAN.y0 + 140 + (VAN.y1 - VAN.y0 - 140) * u, x = VAN.x + s * (VAN.w0 / 2 + (VAN.w1 - VAN.w0) / 2 * u + 8); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + s * 26, y - 10 * p, x + s * 44, y + 2); ctx.stroke(); gon(k, x + s * 40, y + 6, { p: (u + t * 0.4) % 1, n: 1, r: 70, a: 0.35 * p }); }
  }
}

// BUONG ÔNG: tường vôi vàng ố, CỬA SỔ song gỗ (BUONG.cua) trông ra bụi tre + ao (ngoài trời tối), BẬU CỬA ở y BUONG.bau (đặt denHK ở BUONG.den),
// giường tre + màn bên trái (BUONG.giuong), ghế đẩu cạnh cửa sổ (BUONG.ghe), tờ lịch bloc 1999 trên tường, nền gạch đỏ.
export const BUONG = { cua: { x0: 800, x1: 1120, y0: 250, y1: 590 }, bau: 600, den: { x: 960, y: 600 }, giuong: { x0: 140, x1: 680, y: 770 }, ghe: { x: 1250, y: 900 }, floor: 900 };
// buongOng(k, o, fn): o.time 'dem'|'sang' · o.ngoai 0..1 thấy bụi tre + ánh nước ngoài cửa sổ · o.man 0..1 màn buông · fn(k) vẽ người trên giường (trước lớp màn).
export function buongOng(k, o = {}, fn) {
  const time = o.time ?? 'dem', d = time === 'dem' ? 0.35 : 0.05, c = BUONG.cua;
  cached(k, `buong181|${time}|${k.W}`, () => {
    const { ctx, W } = k;
    P(ctx, dk('#c8b48a', d), 0, () => ctx.rect(-300, -300, W + 600, BUONG.floor + 300));
    ctx.fillStyle = 'rgba(90,70,40,0.14)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 900) * W, 80 + R(k, i + 901) * 700, 90, 44, 0, 0, TAU); ctx.fill(); }
    P(ctx, dk('#4a3424', d), 3, () => ctx.rect(-300, 60, W + 600, 26));                // xà ngang
    for (const x of [90, 1830]) P(ctx, dk('#5a4030', d), 3, () => ctx.rect(x - 20, 60, 40, BUONG.floor - 60)); // cột
    // cửa sổ: khung, ngoài trời, song tiện
    P(ctx, dk('#3a2a1c', d), 4, () => ctx.rect(c.x0 - 26, c.y0 - 26, c.x1 - c.x0 + 52, c.y1 - c.y0 + 40));
    const g = ctx.createLinearGradient(0, c.y0, 0, c.y1); g.addColorStop(0, time === 'dem' ? '#0c1018' : '#8a98a8'); g.addColorStop(1, time === 'dem' ? '#1a2228' : '#c8ccc4'); ctx.fillStyle = g; ctx.fillRect(c.x0, c.y0, c.x1 - c.x0, c.y1 - c.y0);
    ctx.save(); ctx.beginPath(); ctx.rect(c.x0, c.y0, c.x1 - c.x0, c.y1 - c.y0); ctx.clip();
    ctx.save(); ctx.translate(c.x0 + 210, c.y1 - 60); ctx.scale(0.42, 0.42); buiTre(ctx, k, 0, 0, 560, 620, time === 'dem' ? 0.72 : 0.25, 11); ctx.restore(); // bụi tre ngoài kia
    P(ctx, time === 'dem' ? '#121a1c' : '#7a8a86', 0, () => ctx.rect(c.x0, c.y1 - 60, c.x1 - c.x0, 60));
    ctx.restore();
    for (let i = 1; i < 6; i++) { const x = c.x0 + (i * (c.x1 - c.x0)) / 6; P(ctx, dk('#6a4a2c', d), 2.5, () => ctx.roundRect(x - 9, c.y0, 18, c.y1 - c.y0, 8)); for (let j = 1; j < 4; j++) P(ctx, dk('#7a5834', d), 1.5, () => ctx.ellipse(x, c.y0 + j * (c.y1 - c.y0) / 4, 11, 6, 0, 0, TAU)); } // song tiện
    P(ctx, dk('#6a4a30', d), 3, () => { ctx.moveTo(c.x0 - 50, BUONG.bau); ctx.lineTo(c.x1 + 50, BUONG.bau); ctx.lineTo(c.x1 + 36, BUONG.bau + 26); ctx.lineTo(c.x0 - 36, BUONG.bau + 26); ctx.closePath(); }); // bậu cửa
    // tờ lịch bloc 1999
    P(ctx, dk('#c83a2a', d), 2.5, () => ctx.rect(1420, 300, 150, 40)); P(ctx, dk('#f0ead8', d), 2.5, () => ctx.rect(1420, 340, 150, 170));
    ctx.fillStyle = dk('#f6e6a0', d); ctx.font = '800 22px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('1999', 1495, 328);
    ctx.fillStyle = dk('#c83a2a', d); ctx.font = '800 80px "Be Vietnam Pro"'; ctx.fillText('2', 1495, 450); ctx.font = '600 16px "Be Vietnam Pro"'; ctx.fillStyle = dk('#3a3a3a', d); ctx.fillText('16 THÁNG CHẠP', 1495, 490);
    // giường tre + chiếu
    const gb = BUONG.giuong;
    P(ctx, dk('#7a5a34', d), 3, () => ctx.rect(gb.x0, gb.y, gb.x1 - gb.x0, 34));
    for (const x of [gb.x0 + 14, gb.x1 - 30]) P(ctx, dk('#6a4a2a', d), 3, () => ctx.rect(x, gb.y + 34, 16, BUONG.floor - gb.y - 34));
    P(ctx, dk('#c8b078', d), 2.5, () => ctx.rect(gb.x0 + 6, gb.y - 10, gb.x1 - gb.x0 - 12, 12));
    // nền gạch
    P(ctx, dk('#8a4a34', d), 0, () => ctx.rect(-300, BUONG.floor, W + 600, 400));
    ctx.strokeStyle = dk('#5a2e20', d); ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-300, BUONG.floor + 30 + i * 50); ctx.lineTo(W + 300, BUONG.floor + 30 + i * 50); ctx.stroke(); } for (let i = 0; i < 30; i++) { const x = -300 + i * 90 + ((Math.floor(i / 1) % 2) * 45); ctx.beginPath(); ctx.moveTo(x, BUONG.floor); ctx.lineTo(x, BUONG.floor + 200); ctx.stroke(); }
    P(ctx, dk('#7a5a34', d), 3, () => ctx.rect(BUONG.ghe.x - 70, BUONG.ghe.y - 110, 140, 14)); for (const x of [-60, 46]) P(ctx, dk('#6a4a2a', d), 2.5, () => ctx.rect(BUONG.ghe.x + x, BUONG.ghe.y - 96, 14, 96)); // ghế đẩu
  });
  if (fn) fn(k);
  if (o.man) { const { ctx } = k, gb = BUONG.giuong; ctx.save(); ctx.globalAlpha *= o.man; ctx.fillStyle = 'rgba(230,226,214,0.28)'; ctx.fillRect(gb.x0 - 10, 260, gb.x1 - gb.x0 + 20, gb.y - 250); ctx.strokeStyle = 'rgba(240,236,224,0.45)'; ctx.lineWidth = 2; ctx.strokeRect(gb.x0 - 10, 260, gb.x1 - gb.x0 + 20, gb.y - 250); for (let x = gb.x0; x < gb.x1; x += 70) { ctx.beginPath(); ctx.moveTo(x, 262); ctx.quadraticCurveTo(x + 20, 520, x + 6, gb.y + 6); ctx.stroke(); } ctx.restore(); }
}
export const BUONG_DEN = (a = 1) => ({ x: BUONG.den.x, y: BUONG.den.y - 140, r: 560, warm: 1, flicker: 1, a });

// GIAN GIỮA: bàn thờ gỗ (GIAN.tho) + TẤM BẰNG treo trên (GIAN.bang) + bát hương, đôi đèn, lọ hoa; bóng đèn điện vàng treo (GIAN.bong);
// chiếu trải nền + MÂM CƠM giỗ (GIAN.mam — dùng mam() của nhan-gian-babi.js), cửa chính bên trái (GIAN.cua, ngoài trời tối).
export const GIAN = { tho: 960, bang: { x: 960, y: 300 }, mam: { x: 1060, y: 880 }, cua: 300, floor: 900, bong: { x: 1060, y: 150 } };
// gianGiua(k, o): o.time 'dem'|'ngay' · o.huong (khói hương bay — ngày giỗ) · o.bang 0..1 (0 = tấm bằng đã được nhấc xuống, còn vệt sạch trên tường).
export function gianGiua(k, o = {}) {
  const time = o.time ?? 'dem', d = time === 'dem' ? 0.25 : 0;
  cached(k, `gian181|${time}|${o.bang ?? 1}|${k.W}`, () => {
    const { ctx, W } = k;
    P(ctx, dk('#cdbb90', d), 0, () => ctx.rect(-300, -300, W + 600, GIAN.floor + 300));
    ctx.fillStyle = 'rgba(90,70,40,0.12)'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 1100) * W, 100 + R(k, i + 1101) * 600, 80, 40, 0, 0, TAU); ctx.fill(); }
    P(ctx, dk('#4a3424', d), 3, () => ctx.rect(-300, 50, W + 600, 26));
    for (const x of [560, 1360]) P(ctx, dk('#5a4030', d), 3, () => ctx.rect(x - 22, 50, 44, GIAN.floor - 50));
    // cửa chính (ngoài sân tối)
    P(ctx, dk('#2a2018', d), 4, () => ctx.rect(GIAN.cua - 140, 260, 280, GIAN.floor - 260)); P(ctx, '#0c0e14', 0, () => ctx.rect(GIAN.cua - 124, 276, 248, GIAN.floor - 276));
    // bàn thờ
    const tx = GIAN.tho;
    P(ctx, dk('#5a2e1e', d), 3, () => ctx.rect(tx - 230, 560, 460, GIAN.floor - 560)); P(ctx, dk('#6a3a24', d), 3, () => ctx.rect(tx - 250, 540, 500, 26));
    ctx.strokeStyle = dk('#c8a050', d); ctx.lineWidth = 2; ctx.strokeRect(tx - 200, 600, 400, 240); ctx.strokeRect(tx - 186, 614, 372, 212);
    P(ctx, dk('#c8a060', d), 2.5, () => { ctx.moveTo(tx - 50, 540); ctx.lineTo(tx + 50, 540); ctx.lineTo(tx + 40, 486); ctx.lineTo(tx - 40, 486); ctx.closePath(); }); // bát hương
    P(ctx, dk('#d8c08a', d), 2, () => ctx.ellipse(tx, 486, 40, 9, 0, 0, TAU));
    for (const s of [-1, 1]) { P(ctx, dk('#b08a3a', d), 2.5, () => ctx.rect(tx + s * 150 - 8, 440, 16, 100)); P(ctx, dk('#c8a050', d), 2.5, () => ctx.ellipse(tx + s * 150, 440, 22, 7, 0, 0, TAU)); } // đôi đèn đồng
    P(ctx, dk('#4a6a8a', d), 2.5, () => ctx.roundRect(tx + 196, 450, 34, 90, 10)); for (let i = 0; i < 5; i++) P(ctx, dk(['#d84a3a', '#f0c040'][i % 2], d), 1.5, () => ctx.ellipse(tx + 200 + i * 7, 430 - (i % 2) * 18, 10, 8, 0, 0, TAU)); // lọ hoa
    if ((o.bang ?? 1) < 1) P(ctx, dk('#d8c8a0', d), 0, () => ctx.rect(GIAN.bang.x - 150, GIAN.bang.y - 110, 300, 220)); // vệt tường sạch
    // chiếu
    P(ctx, dk('#c8b07a', d), 2.5, () => { ctx.moveTo(700, GIAN.floor + 4); ctx.lineTo(1440, GIAN.floor + 4); ctx.lineTo(1520, 1080); ctx.lineTo(620, 1080); ctx.closePath(); });
    ctx.strokeStyle = dk('#a8905a', d); ctx.lineWidth = 2; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(700 + i * 92, GIAN.floor + 4); ctx.lineTo(620 + i * 112, 1080); ctx.stroke(); }
    P(ctx, dk('#8a4a34', d), 0, () => { ctx.moveTo(-300, GIAN.floor); ctx.lineTo(700, GIAN.floor); ctx.lineTo(620, 1100); ctx.lineTo(-300, 1100); ctx.closePath(); });
    P(ctx, dk('#8a4a34', d), 0, () => { ctx.moveTo(1440, GIAN.floor); ctx.lineTo(W + 300, GIAN.floor); ctx.lineTo(W + 300, 1100); ctx.lineTo(1520, 1100); ctx.closePath(); });
    // dây + bóng đèn điện
    ctx.strokeStyle = dk('#1e1a16', d); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(GIAN.bong.x, 76); ctx.lineTo(GIAN.bong.x, GIAN.bong.y - 20); ctx.stroke();
    P(ctx, '#fff0c0', 2, () => ctx.ellipse(GIAN.bong.x, GIAN.bong.y, 16, 20, 0, 0, TAU));
  });
  if ((o.bang ?? 1) > 0) bangTQ(k, GIAN.bang.x, GIAN.bang.y, 1, { dk: d });
  if (o.huong) { const { ctx } = k, t = k.gt ?? 0; ctx.strokeStyle = 'rgba(230,226,220,0.3)'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j <= 14; j++) { const y = 470 - j * 22, x = GIAN.tho - 10 + i * 10 + Math.sin(t * 1.3 + j * 0.5 + i) * (4 + j * 1.6); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } }
}
export const GIAN_DEN = (a = 1) => ({ x: GIAN.bong.x, y: GIAN.bong.y + 60, r: 900, warm: 0.6, a });

// BẾN ĐÒ sông Luộc: nước phù sa nâu, bờ bên kia (BEN.xa) có tre + bến nhỏ, bờ bên này (trái) dốc đất có bậc + cọc buộc đò (BEN.coc).
export const BEN = { xa: 500, coc: { x: 620, y: 800 }, do: { x: 1080, y: 830 }, nuoc: 520 };
// benDo(k, o): o.time 'sang'|'trua'|'chieu'|'sam'. Đò vẽ riêng bằng doNgang(); người ngồi giữa hai lớp ('back' rồi người rồi 'front').
export function benDo(k, o = {}) {
  const time = o.time ?? 'chieu', d = DARK[time] ?? 0.1;
  cached(k, `ben181|${time}|${k.W}`, () => {
    const { ctx, W } = k;
    const g = ctx.createLinearGradient(0, -300, 0, BEN.nuoc); g.addColorStop(0, SKY[time][0]); g.addColorStop(1, SKY[time][1]); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, BEN.nuoc + 320);
    for (let i = 0; i < 6; i++) P(ctx, 'rgba(120,120,126,0.35)', 0, () => ctx.ellipse(R(k, i + 1200) * W, 60 + R(k, i + 1201) * 160, 280, 50, 0, 0, TAU));
    P(ctx, dk('#3e4a34', d + 0.15), 0, () => { ctx.moveTo(-300, BEN.xa + 20); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, BEN.xa - 30 - Math.abs(Math.sin(x * 0.013)) * 50 - R(k, x + 3) * 16); ctx.lineTo(W + 300, BEN.xa + 20); ctx.closePath(); }); // luỹ tre bờ kia
    P(ctx, dk('#7a6a4e', d), 0, () => ctx.rect(-300, BEN.xa + 6, W + 600, 18));
    const gw = ctx.createLinearGradient(0, BEN.nuoc, 0, 1100); gw.addColorStop(0, dk('#8a7a5a', d)); gw.addColorStop(1, dk('#5a4a34', d)); ctx.fillStyle = gw; ctx.fillRect(-300, BEN.nuoc, W + 600, 1200);
    ctx.strokeStyle = dk('#a8987a', d); ctx.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = R(k, i + 1300) * W, y = BEN.nuoc + 20 + R(k, i + 1301) * 480; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40 + (y - BEN.nuoc) * 0.1, y); ctx.stroke(); } // dòng chảy
    P(ctx, dk('#6a5434', d), 3, () => { ctx.moveTo(-300, 600); ctx.quadraticCurveTo(300, 610, 700, 840); ctx.lineTo(760, 1100); ctx.lineTo(-300, 1100); ctx.closePath(); }); // dốc bờ bên này
    for (let i = 0; i < 4; i++) P(ctx, dk('#7a6444', d), 2, () => ctx.rect(330 + i * 80, 660 + i * 44, 90, 14)); // bậc đất
    P(ctx, dk('#3a2a1a', d), 2.5, () => ctx.rect(BEN.coc.x - 8, BEN.coc.y - 80, 16, 110)); // cọc buộc đò
  });
  const { ctx } = k, t = k.gt ?? 0;
  ctx.strokeStyle = `rgba(220,206,170,${0.2 - d * 0.1})`; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) { const yy = BEN.nuoc + 50 + i * 70; ctx.beginPath(); for (let x = -200; x < k.W + 200; x += 40) { const y = yy + Math.sin(x * 0.012 + t * 0.9 + i) * 3; x === -200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
}
// doNgang(k, x, yNước, s, o): ĐÒ NGANG gỗ dài ~560·s (mũi bên phải). o.part 'back' (lòng đò + mạn xa + ván ngồi) | 'front' (mạn gần, che chân người ngồi)
// · o.rock bập bềnh (mặc định 1) · o.flip · o.day dây buộc về BEN.coc. Ván ngồi giữa ở x ± 0; người đứng lái ở x + 200·s (đuôi) hoặc x − 200·s.
export function doNgang(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, rk = (o.rock ?? 1) * Math.sin(t * 1.3) * 0.012, part = o.part ?? 'back';
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.3 + 1) * 3 * (o.rock ?? 1)); ctx.rotate(rk); ctx.scale(s * (o.flip ? -1 : 1), s);
  if (part === 'back') {
    P(ctx, '#4a3222', 3, () => { ctx.moveTo(-280, -30); ctx.quadraticCurveTo(-200, -46, 0, -46); ctx.quadraticCurveTo(220, -46, 290, -64); ctx.lineTo(270, -30); ctx.closePath(); }); // mạn xa
    P(ctx, '#3a2618', 0, () => { ctx.moveTo(-270, -30); ctx.lineTo(270, -30); ctx.lineTo(250, -8); ctx.lineTo(-250, -8); ctx.closePath(); });                       // lòng đò
    for (const vx of [-150, 0, 150]) P(ctx, '#7a5a3a', 2.5, () => ctx.rect(vx - 40, -40, 80, 12));                                                                  // ván ngồi
  } else {
    P(ctx, '#5a3e28', 3, () => { ctx.moveTo(-290, -26); ctx.quadraticCurveTo(-150, -6, 0, -6); ctx.quadraticCurveTo(200, -6, 300, -40); ctx.quadraticCurveTo(250, 24, 0, 26); ctx.quadraticCurveTo(-230, 24, -290, -26); ctx.closePath(); });
    P(ctx, '#1e1610', 0, () => { ctx.moveTo(-250, 8); ctx.quadraticCurveTo(0, 30, 250, 6); ctx.quadraticCurveTo(0, 22, -250, 8); });                                // vệt hắc ín
    ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-270, -14 + i * 10); ctx.quadraticCurveTo(0, 4 + i * 8, 280, -26 + i * 10); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(220,206,170,0.35)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-300, 24); ctx.quadraticCurveTo(0, 40, 310, 18); ctx.stroke();      // ngấn nước
  }
  ctx.restore();
  if (o.day && part === 'front') { ctx.strokeStyle = '#6a5a3a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 270 * s, y - 20 * s); ctx.quadraticCurveTo((x + BEN.coc.x) / 2, y + 30, BEN.coc.x, BEN.coc.y - 50); ctx.stroke(); }
}
// sao(k, xTay, yTay, góc, dài): CÂY SÀO tre chống đò, đi qua bàn tay (đầu trên cao hơn tay ~1/4 chiều dài), đầu dưới cắm xuống nước.
export function sao(k, x, y, ang = 1.25, len = 560) {
  const { ctx } = k, dx = Math.cos(ang), dy = Math.sin(ang);
  const ax = x - dx * len * 0.25, ay = y - dy * len * 0.25, bx = x + dx * len * 0.75, by = y + dy * len * 0.75;
  ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); ctx.strokeStyle = '#b8a066'; ctx.lineWidth = 8; ctx.stroke();
  ctx.strokeStyle = '#8a7444'; ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { const u = i / 6, px = ax + (bx - ax) * u, py = ay + (by - ay) * u; ctx.beginPath(); ctx.moveTo(px - dy * 6, py + dx * 6); ctx.lineTo(px + dy * 6, py - dx * 6); ctx.stroke(); }
}

// ĐỒNG MÙA ĐÔNG (bố cuốc đất, huýt sáo xa nhà): ruộng vừa cày ải, vũng nước soi trời, bờ ruộng DONG.bo, luỹ tre làng xa, sương.
export const DONG = { bo: 860, floor: 900 };
// dong(k, o): o.time 'chieu'|'sang' · o.nam (1974 = hồi tưởng, giống 1998 nhưng không cột điện).
export function dong(k, o = {}) {
  const time = o.time ?? 'chieu', d = DARK[time] ?? 0.1, nam = o.nam ?? 1998;
  cached(k, `dong181|${time}|${nam}|${k.W}`, () => {
    const { ctx, W } = k;
    const g = ctx.createLinearGradient(0, -300, 0, 560); g.addColorStop(0, SKY[time][0]); g.addColorStop(1, SKY[time][1]); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 900);
    P(ctx, dk('#3a4632', d + 0.1), 0, () => { ctx.moveTo(-300, 560); for (let x = -300; x <= W + 300; x += 50) ctx.lineTo(x, 520 - Math.abs(Math.sin(x * 0.007 + 2)) * 70 - R(k, x + 9) * 18); ctx.lineTo(W + 300, 560); ctx.closePath(); });
    if (nam !== 1974) { for (const x of [300, 900, 1500]) P(ctx, dk('#4a4a44', d + 0.1), 0, () => ctx.rect(x, 380, 6, 180)); ctx.strokeStyle = dk('#2a2a2a', d); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-300, 400); for (const x of [300, 900, 1500]) ctx.quadraticCurveTo(x - 300, 430, x + 3, 384); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { const y0 = 560 + i * 90; P(ctx, dk(i % 2 ? '#6a5a40' : '#5a4c36', d), 0, () => ctx.rect(-300, y0, W + 600, 92)); ctx.strokeStyle = dk('#4a3c2a', d); ctx.lineWidth = 2; for (let j = 0; j < 30; j++) { const x = -260 + j * 80 + R(k, i * 30 + j) * 30; ctx.beginPath(); ctx.moveTo(x, y0 + 30); ctx.lineTo(x + 30, y0 + 40); ctx.stroke(); } } // luống đất ải
    for (let i = 0; i < 7; i++) P(ctx, `rgba(${time === 'sang' ? '200,210,220' : '170,176,180'},0.35)`, 0, () => ctx.ellipse(R(k, i + 1500) * W, 600 + R(k, i + 1501) * 300, 120, 16, 0, 0, TAU)); // vũng nước soi trời
    P(ctx, dk('#7a6a4a', d), 2.5, () => { ctx.moveTo(-300, DONG.bo); ctx.quadraticCurveTo(900, DONG.bo - 30, W + 300, DONG.bo + 10); ctx.lineTo(W + 300, DONG.bo + 50); ctx.quadraticCurveTo(900, DONG.bo + 14, -300, DONG.bo + 44); ctx.closePath(); }); // bờ ruộng
  });
  const { ctx } = k, t = k.gt ?? 0; ctx.fillStyle = 'rgba(210,214,220,0.12)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(((i * 600 + t * 14) % 2600) - 340, 580 + i * 26, 460, 30, 0, 0, TAU); ctx.fill(); }
}

// namQuay2(k, x, yMặtChiếu, dài, o): NGƯỜI NẰM NGHIÊNG QUAY LƯNG (chép từ namQuay tập 172) + o.bun false = tóc ngắn đàn ông (ông ốm, s24).
// o.hair màu tóc · o.top áo · o.blanket chăn · o.pillow · o.skin · o.shake rung (sốt) · o.flip. Trả { head: [x, y, R] }.
export function namQuay2(k, x, y, h = 300, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, sh = (o.shake ?? 0) * Math.sin(t * 9) * h * 0.012, d = o.flip ? -1 : 1;
  const R = h * 0.155, kx = 0.75, lw = Math.max(2.5, R * 0.06);
  const hx = -h * 0.375, hy0 = -1.2 * R, hy = hy0 + sh;   // tâm đầu (gối nâng đầu ~0,18R)
  const X = (u) => hx + (u <= 1 ? u : 1 + (u - 1) * kx) * R;   // thân kéo sang phải, nén ngang cho vừa giường
  const Y = (v, u = 9) => hy0 + v * R + (u < 3 ? sh : 0);      // vai rung theo đầu, hông/chân đứng yên
  const top = o.top ?? '#4e5a66', hair = o.hair ?? '#b8b2a8', skin = o.skin ?? '#c89a74', bl = o.blanket ?? '#7a5a5a';
  // tóc đen (bà năm 1983): sợi tóc + búi vẽ sáng hơn nền tóc, không thì đầu thành một khối đen
  const hn = parseInt((/^#[0-9a-f]{6}$/i.test(hair) ? hair : '#b8b2a8').slice(1), 16), darkHair = (hn >> 16) * 0.3 + ((hn >> 8) & 255) * 0.59 + (hn & 255) * 0.11 < 90;
  const lift = (c, f) => { const n = parseInt(c.slice(1), 16); return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * f)).join(',')})`; };
  const strand = darkHair ? 'rgba(235,220,200,0.24)' : 'rgba(60,54,46,0.35)', curl = darkHair ? 'rgba(235,220,200,0.34)' : 'rgba(40,36,30,0.5)';
  aim(k, x, 1);
  ctx.save(); ctx.translate(x, y); ctx.scale(d, 1);
  // gối riêng dưới đầu
  P(ctx, o.pillow ?? '#d2c6ac', lw, () => { const l = hx - 1.3 * R, r = hx + 0.95 * R, tp = hy0 + 0.62 * R; ctx.moveTo(l, 0); ctx.quadraticCurveTo(l - 0.08 * R, tp, l + 0.3 * R, tp - 0.04 * R); ctx.quadraticCurveTo(hx, tp + 0.06 * R, r - 0.3 * R, tp - 0.04 * R); ctx.quadraticCurveTo(r + 0.08 * R, tp, r, 0); ctx.quadraticCurveTo(hx, 0.08 * R, l, 0); });
  // thân: áo bà ba (gáy → bờ vai → eo → hông → chân co)
  P(ctx, top, lw, () => {
    ctx.moveTo(X(0.55), 0);
    ctx.quadraticCurveTo(X(0.5), Y(0.3, 0), X(0.85), Y(-0.25, 0));
    ctx.quadraticCurveTo(X(1.15), Y(-0.9, 1), X(2.0), Y(-0.95, 2));
    ctx.quadraticCurveTo(X(3.0), Y(-1.0), X(3.6), Y(-0.72));
    ctx.quadraticCurveTo(X(4.6), Y(-1.3), X(5.5), Y(-0.95));
    ctx.quadraticCurveTo(X(6.8), Y(-0.55), X(7.5), Y(-0.1));
    ctx.quadraticCurveTo(X(7.9), Y(0.5), X(7.4), 0);
    ctx.closePath();
  });
  // đường cánh tay trên áo
  ctx.strokeStyle = 'rgba(20,24,30,0.45)'; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.moveTo(X(1.3), Y(-0.5, 1)); ctx.quadraticCurveTo(X(1.9), Y(0.1, 1), X(1.6), Y(0.95, 1)); ctx.stroke();
  // chăn đắp từ eo xuống chân + mép chăn gấp + nếp
  P(ctx, bl, lw, () => {
    ctx.moveTo(X(2.6), 0); ctx.quadraticCurveTo(X(2.4), Y(-0.2), X(2.9), Y(-0.98));
    ctx.quadraticCurveTo(X(3.4), Y(-0.9), X(3.65), Y(-0.82));
    ctx.quadraticCurveTo(X(4.6), Y(-1.42), X(5.55), Y(-1.07));
    ctx.quadraticCurveTo(X(6.9), Y(-0.65), X(7.62), Y(-0.12));
    ctx.quadraticCurveTo(X(8.05), Y(0.5), X(7.55), 0); ctx.closePath();
  });
  P(ctx, 'rgba(255,230,210,0.2)', 0, () => { ctx.moveTo(X(2.6), 0); ctx.quadraticCurveTo(X(2.4), Y(-0.2), X(2.9), Y(-0.98)); ctx.lineTo(X(3.2), Y(-0.92)); ctx.quadraticCurveTo(X(2.75), Y(-0.2), X(2.95), 0); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(30,14,10,0.42)'; ctx.lineWidth = lw * 0.8;
  for (let i = 0; i < 3; i++) { const u = 3.7 + i * 1.25; ctx.beginPath(); ctx.moveTo(X(u), Y(-0.85)); ctx.quadraticCurveTo(X(u + 0.3), Y(-0.1), X(u - 0.1), -0.1 * R); ctx.stroke(); }
  // gáy + tai trên (nằm nghiêng nên tai hướng lên) — để đầu đọc ra là đầu người nhìn từ sau
  P(ctx, skin, lw, () => ctx.ellipse(hx + 0.78 * R, hy + 0.32 * R, 0.32 * R, 0.36 * R, 0.2, 0, TAU));
  P(ctx, skin, lw, () => ctx.ellipse(hx + 0.3 * R, hy - 0.92 * R, 0.2 * R, 0.17 * R, 0.2, 0, TAU));
  // đầu nhìn từ sau: tóc sáng phía đỉnh, sẫm dần về gáy, các sợi chải về búi
  P(ctx, hair, lw, () => ctx.ellipse(hx, hy, 1.02 * R, 0.96 * R, 0, 0, TAU));
  ctx.save(); ctx.beginPath(); ctx.ellipse(hx, hy, 1.02 * R, 0.96 * R, 0, 0, TAU); ctx.clip();
  const hg = ctx.createLinearGradient(hx - R, hy - R, hx + R, hy + R); hg.addColorStop(0, 'rgba(255,255,255,0.26)'); hg.addColorStop(0.55, 'rgba(255,255,255,0)'); hg.addColorStop(1, 'rgba(40,36,30,0.3)'); ctx.fillStyle = hg; ctx.fillRect(hx - R, hy - R, 2 * R, 2 * R);
  ctx.strokeStyle = strand; ctx.lineWidth = lw * 0.7;
  for (const i of [-2, -0.7, 0.7, 2]) { ctx.beginPath(); ctx.moveTo(hx - 0.9 * R, hy + i * 0.3 * R); ctx.quadraticCurveTo(hx - 0.2 * R, hy + i * 0.26 * R, hx + 0.25 * R, hy + 0.05 * R + i * 0.08 * R); ctx.stroke(); }
  ctx.restore();
  // búi tóc thấp sau gáy (cuộn tròn)
  const bx = hx + 0.5 * R, by = hy + 0.06 * R;
  if (o.bun !== false) {
  P(ctx, darkHair ? lift('#' + hn.toString(16).padStart(6, '0'), 0.14) : dk('#' + hn.toString(16).padStart(6, '0'), 0.12), lw, () => ctx.ellipse(bx, by, 0.44 * R, 0.4 * R, 0, 0, TAU));
  ctx.strokeStyle = curl; ctx.lineWidth = lw * 0.75; ctx.beginPath(); ctx.ellipse(bx, by, 0.27 * R, 0.24 * R, 0, 0.6, 5.6); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(bx + 0.02 * R, by + 0.01 * R, 0.11 * R, 0.1 * R, 0, 2.2, 7.4); ctx.stroke();
  }
  ctx.restore();
  return { head: [x + d * hx, y + hy, R], bun: [x + d * bx, y + by, 0.44 * R] };
}
