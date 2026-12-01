// Hình MỞ ĐẦU + CHƯƠNG 1 "Người đi nhờ xe" (s01–s11) — truyện 148 Cô Gái Đi Nhờ Xe Để Quên Chiếc Khăn Len Đỏ.
// Luật: không vẽ mặt cô gái năm 1997 (chỉ bóng mờ + khăn đỏ, bàn tay tái); khăn để letter:false (chữ H dành cho s13).
import {
  nguoi, KHUE, DANG, KHANH, ME_HANH, PAL, FONT, L,
  after, before, black, zoom, glow, lerp, ho, nha17, phongOngTu, OT, mat,
} from './chung.js';
import {
  HO, khanLen, mimosa, xeBong, phoDoc, PHO, tiemDongHo, TIEM, sanhNhaNghi, banHienTai, hoDem,
  grade, fogBand, tag, quote, chuong, clockFace,
} from '/channel/pho-suong-canh.js';
import { cached, mix } from '/channel/nhan-gian-hd.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const since = (k, c, off = 0) => k.t - k.cue(c, off);

// ---------- hàm phụ của chương ----------

// Vệt sáng đèn pin (khối sáng trong không khí): từ (x, y) tới (tx, ty), rộng w ở đầu xa. Gọi SAU k.darkness.
function chumDen(k, x, y, tx, ty, w = 220, a = 0.35) {
  const { ctx } = k, ang = Math.atan2(ty - y, tx - x), len = Math.hypot(tx - x, ty - y);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalCompositeOperation = 'screen';
  const g = ctx.createLinearGradient(0, 0, len, 0); g.addColorStop(0, 'rgba(255,236,190,0)'); g.addColorStop(0.15, `rgba(255,236,190,${a})`); g.addColorStop(1, `rgba(255,236,190,${a * 0.15})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(len, -w / 2); ctx.lineTo(len, w / 2); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, tx, ty, w * 0.75, `rgba(255,232,180,${a * 0.9})`); ctx.restore();
}

// Bóng cô gái trong sương (KHÔNG có mặt): nhìn từ sau/nghiêng, tóc dài, áo len, váy dài; chân tan vào sương.
// a = độ hiện (0.25–0.5); o.wave 0..1 (vẫy tay); khăn đỏ là điểm màu duy nhất.
function bongCoGai(k, x, y, h, a, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, u = h / 100;
  ctx.save(); ctx.translate(x, y); ctx.scale(u, u);
  const g = ctx.createLinearGradient(0, -100, 0, 0);
  g.addColorStop(0, `rgba(206,216,222,${a})`); g.addColorStop(0.65, `rgba(190,202,210,${a * 0.8})`); g.addColorStop(1, 'rgba(190,202,210,0)');
  // váy + áo len
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(-9, -83); ctx.quadraticCurveTo(-12, -70, -10, -54); ctx.quadraticCurveTo(-15, -28, -17, -3); ctx.lineTo(17, -3);
  ctx.quadraticCurveTo(15, -28, 10, -54); ctx.quadraticCurveTo(12, -70, 9, -83); ctx.quadraticCurveTo(0, -87, -9, -83); ctx.fill();
  // tay trái buông
  ctx.strokeStyle = `rgba(200,210,218,${a * 0.9})`; ctx.lineCap = 'round'; ctx.lineWidth = 4.2;
  ctx.beginPath(); ctx.moveTo(-9, -80); ctx.quadraticCurveTo(-13, -66, -12, -52); ctx.stroke();
  // tay phải: buông hoặc vẫy
  const wv = o.wave ?? 0, sw = Math.sin(t * 5) * 3 * wv;
  ctx.beginPath(); ctx.moveTo(9, -80); ctx.quadraticCurveTo(lerp(13, 17, wv), lerp(-66, -88, wv), lerp(12, 19 + sw, wv), lerp(-52, -103, wv)); ctx.stroke();
  // cổ + đầu (chỉ thấy tóc phía sau)
  ctx.fillStyle = `rgba(48,54,62,${Math.min(1, a * 1.5)})`;
  ctx.beginPath(); ctx.ellipse(0, -92, 6.4, 7.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-6.4, -93); ctx.quadraticCurveTo(-8, -76, -6, -63); ctx.lineTo(6, -63); ctx.quadraticCurveTo(8, -76, 6.4, -93); ctx.fill();
  // khăn len đỏ: vòng cổ + một đầu buông, lay trong gió
  const ra = Math.min(0.95, Math.max(0.75, a * 2)) * (o.scarfA ?? 1), sway = Math.sin(t * 1.6) * 1.6;
  ctx.fillStyle = `rgba(179,38,42,${ra})`;
  ctx.beginPath(); ctx.roundRect(-8.5, -86.5, 17, 5, 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(3, -83); ctx.quadraticCurveTo(6 + sway, -74, 7 + sway * 1.4, -62); ctx.lineTo(11 + sway * 1.4, -63); ctx.quadraticCurveTo(10 + sway, -75, 8, -84); ctx.fill();
  ctx.restore();
}

// Cận yên sau xe Cub cũ (to, tối, đèn đường hắt chéo từ trên trái). fn() vẽ đồ trên yên — mặt yên ≈ y 520.
const YEN = { top: 520, x0: 300, x1: 1760 };
function yenXe(k, o = {}, fn) {
  const W = k.W;
  cached(k, `yenxe148|${W}`, () => {
    const ctx = k.ctx;
    let g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#0b1118'); g.addColorStop(0.6, '#101820'); g.addColorStop(1, '#161c22'); ctx.fillStyle = g; ctx.fillRect(-50, -50, W + 100, 1200);
    // mặt đường ướt phía xa
    ctx.fillStyle = 'rgba(255,200,120,0.05)'; for (let i = 0; i < 5; i++) ctx.fillRect(1200 + i * 26, 860, 10, 240);
    // bánh sau (nửa trên) + chắn bùn
    ctx.fillStyle = '#07090b'; ctx.beginPath(); ctx.arc(520, 1060, 300, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(150,160,170,0.25)'; ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { const a = Math.PI + i * Math.PI / 8; ctx.beginPath(); ctx.moveTo(520, 1060); ctx.lineTo(520 + Math.cos(a) * 240, 1060 + Math.sin(a) * 240); ctx.stroke(); }
    ctx.fillStyle = '#1c2a26'; ctx.beginPath(); ctx.arc(520, 1060, 330, Math.PI * 1.05, Math.PI * 1.95); ctx.arc(520, 1060, 300, Math.PI * 1.95, Math.PI * 1.05, true); ctx.fill();
    // thân sau xanh rêu
    g = ctx.createLinearGradient(0, 600, 0, 860); g.addColorStop(0, '#2e4038'); g.addColorStop(1, '#16201c'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(260, 640); ctx.lineTo(1800, 630); ctx.lineTo(1800, 900); ctx.quadraticCurveTo(1300, 860, 900, 760); ctx.quadraticCurveTo(600, 700, 300, 720); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(200,220,210,0.12)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(280, 660); ctx.lineTo(1800, 650); ctx.stroke();
    // baga sau + đèn hậu
    ctx.strokeStyle = '#4a5054'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(60, 560); ctx.lineTo(320, 560); ctx.moveTo(90, 560); ctx.lineTo(150, 680); ctx.moveTo(250, 560); ctx.lineTo(300, 650); ctx.stroke();
    ctx.fillStyle = '#4a1012'; ctx.beginPath(); ctx.roundRect(90, 600, 80, 46, 10); ctx.fill();
    // yên dài da đen
    ctx.fillStyle = '#14161a'; ctx.beginPath(); ctx.moveTo(280, 640); ctx.quadraticCurveTo(270, 540, 400, 520); ctx.lineTo(1650, 505); ctx.quadraticCurveTo(1790, 510, 1820, 600); ctx.lineTo(1820, 660); ctx.lineTo(290, 668); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#23262c'; ctx.beginPath(); ctx.moveTo(320, 560); ctx.quadraticCurveTo(340, 528, 420, 522); ctx.lineTo(1640, 508); ctx.quadraticCurveTo(1740, 512, 1780, 548); ctx.lineTo(1780, 560); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(300, 640); ctx.lineTo(1810, 630); ctx.stroke(); ctx.setLineDash([]);
    // vệt đèn đường loáng trên mặt da
    ctx.fillStyle = 'rgba(255,214,150,0.22)'; ctx.beginPath(); ctx.moveTo(420, 526); ctx.lineTo(1200, 514); ctx.lineTo(1200, 522); ctx.lineTo(430, 536); ctx.fill();
  });
  const { ctx } = k;
  glow(ctx, 220, -80, 700, 'rgba(255,200,130,0.28)');
  if (fn) fn();
  // giọt sương đọng trên da yên
  ctx.fillStyle = 'rgba(220,235,248,0.55)'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(340 + k.rand(i + 210) * 1420, 524 + k.rand(i + 211) * 120, 1.5 + k.rand(i + 212) * 2.5, 0, Math.PI * 2); ctx.fill(); }
  fogBand(k, 860, 0.3, '#5f7782', 3, 16); fogBand(k, 300, 0.18, '#5f7782', 5, 10);
  k.darkness(o.dark ?? 0.45, [{ x: 860, y: 520, r: 900 }], 'rgb(4,6,10)');
  grade(k, 'night', [{ x: 260, y: 40, r: 420 }], { vig: 0.75 });
}
// Khăn vắt yên ướt + cành mimosa ướt + giọt nước rỉ xuống từ tua khăn.
function doTrenYen(k, o = {}) {
  const { ctx } = k, t = k.gt ?? 0;
  khanLen(k, 760, YEN.top + 8, 1.7, { mode: 'draped', wet: true, letter: false, rot: 0.01 });
  const mx = o.neat ? 1380 : 1330;
  mimosa(k, mx, YEN.top + 6, 1.15, { rot: o.neat ? -1.55 : -1.35, n: 16 });
  ctx.fillStyle = 'rgba(225,238,250,0.85)';
  for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(mx - 140 - k.rand(i + 330) * 250, YEN.top - 30 + k.rand(i + 331) * 60, 2 + k.rand(i + 332) * 2, 0, Math.PI * 2); ctx.fill(); }
  // giọt rỉ từ hai đầu tua khăn
  for (const [fx, fy, ph] of [[760 + 126 * 1.7, YEN.top + 8 + 176 * 1.7, 0], [760 - 121 * 1.7, YEN.top + 8 + 146 * 1.7, 0.55]]) {
    const q = ((t * 0.7 + ph) % 1); ctx.fillStyle = `rgba(210,228,245,${0.85 * (1 - q)})`;
    ctx.beginPath(); ctx.ellipse(fx, fy + q * q * 260, 4, 6, 0, 0, Math.PI * 2); ctx.fill();
  }
}

// Cận eo anh Khánh (áo da nâu) nhìn từ yên sau: hai bàn tay tái, thon, lạnh vịn vào. p = độ hiện của tay.
function eoKhanh(k, p) {
  const { ctx, W } = k, t = k.gt ?? 0;
  black(k, '#06090d');
  // vệt đèn trôi ngược (xe đang chạy)
  for (let i = 0; i < 20; i++) {
    const sp = 700 + k.rand(i + 13) * 700, x = W + 300 - ((t * sp + k.rand(i + 14) * 4000) % (W + 900)), y = 60 + k.rand(i + 11) * 960, len = 140 + k.rand(i + 12) * 320;
    ctx.fillStyle = i % 3 ? `rgba(255,200,130,${0.06 + 0.1 * k.rand(i + 15)})` : `rgba(170,200,230,${0.05 + 0.08 * k.rand(i + 15)})`; ctx.fillRect(x, y, len, 2 + k.rand(i) * 4);
  }
  const shake = Math.sin(t * 31) * 1.6 + Math.sin(t * 17) * 1.2;
  ctx.save(); ctx.translate(0, shake);
  // quần bò
  ctx.fillStyle = '#222a36'; ctx.beginPath(); ctx.moveTo(450, 760); ctx.lineTo(1470, 760); ctx.lineTo(1520, 1120); ctx.lineTo(400, 1120); ctx.fill();
  // lưng áo da
  const g = ctx.createLinearGradient(400, 0, 1540, 0); g.addColorStop(0, '#6e4630'); g.addColorStop(0.35, '#5a3a26'); g.addColorStop(1, '#2e1c12');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(340, -60); ctx.lineTo(1580, -60); ctx.quadraticCurveTo(1500, 400, 1480, 780); ctx.lineTo(440, 780); ctx.quadraticCurveTo(420, 400, 340, -60); ctx.fill();
  ctx.strokeStyle = 'rgba(20,10,6,0.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(960, -60); ctx.lineTo(966, 700); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(380, 180); ctx.quadraticCurveTo(960, 230, 1540, 180); ctx.stroke();
  // nếp nhăn chỗ tay kéo
  ctx.strokeStyle = 'rgba(20,10,6,0.4)'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(520 + i * 20, 560 + i * 26); ctx.quadraticCurveTo(700, 590 + i * 22, 820 - i * 30, 640 + i * 16); ctx.stroke(); ctx.beginPath(); ctx.moveTo(1400 - i * 20, 560 + i * 26); ctx.quadraticCurveTo(1220, 590 + i * 22, 1100 + i * 30, 640 + i * 16); ctx.stroke(); }
  // bo gấu áo
  ctx.fillStyle = '#3a2418'; ctx.fillRect(440, 700, 1040, 80); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; for (let x = 450; x < 1480; x += 16) { ctx.beginPath(); ctx.moveTo(x, 704); ctx.lineTo(x, 776); ctx.stroke(); }
  // ánh viền đèn đường bên trái
  ctx.strokeStyle = 'rgba(255,214,150,0.35)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(346, -40); ctx.quadraticCurveTo(424, 400, 446, 770); ctx.stroke();
  ctx.restore();
  // hai cánh tay áo len trắng (mờ) từ dưới khung lên, hai bàn tay tái
  if (p > 0) {
    ctx.save(); ctx.globalAlpha = p;
    for (const side of [-1, 1]) {
      const hx = 960 + side * 470, hy = 600 + shake;
      const sg = ctx.createLinearGradient(0, 1100, 0, hy); sg.addColorStop(0, 'rgba(225,230,232,0)'); sg.addColorStop(1, 'rgba(225,230,232,0.6)');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(960 + side * 980, 1120); ctx.lineTo(960 + side * 820, 1120); ctx.quadraticCurveTo(hx + side * 40, 820, hx - side * 20, hy + 40); ctx.lineTo(hx + side * 80, hy - 40); ctx.quadraticCurveTo(960 + side * 820, 820, 960 + side * 980, 1120); ctx.fill();
      tayTai(k, hx, hy, -side, 1, t);
    }
    ctx.restore();
    // hơi lạnh bốc lên quanh tay
    ctx.save();
    for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1, q = (t * 0.35 + k.rand(i + 400)) % 1; ctx.fillStyle = `rgba(200,225,245,${0.22 * p * (1 - q)})`; ctx.beginPath(); ctx.arc(960 + side * (440 + k.rand(i + 401) * 80), 600 - q * 220, 6 + q * 22, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
}
// Bàn tay tái nhìn từ mu: (x, y) giữa lòng bàn tay, dir = hướng ngón (1 sang phải), s cỡ.
function tayTai(k, x, y, dir, s, t) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
  glow(ctx, 30, 0, 160, 'rgba(160,200,235,0.22)');
  ctx.fillStyle = '#d6dfe3'; ctx.strokeStyle = '#9aabb6'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-70, -40); ctx.quadraticCurveTo(-10, -58, 40, -44); ctx.lineTo(48, 40); ctx.quadraticCurveTo(-10, 56, -70, 36); ctx.closePath(); ctx.fill(); ctx.stroke();
  const curl = 0.12 + 0.04 * Math.sin(t * 0.8);
  [[-36, 92], [-12, 104], [12, 98], [34, 80]].forEach(([oy, len], i) => {
    ctx.save(); ctx.translate(40, oy * 0.9); ctx.rotate(curl * (i - 1.5) * 0.6 + 0.1);
    ctx.beginPath(); ctx.roundRect(-4, -9, len * 0.55, 18, 9); ctx.fill(); ctx.stroke();
    ctx.translate(len * 0.5, 0); ctx.rotate(0.35 + curl);
    ctx.beginPath(); ctx.roundRect(-4, -8, len * 0.48, 16, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(180,200,215,0.9)'; ctx.beginPath(); ctx.ellipse(len * 0.4, 0, 6, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#d6dfe3';
    ctx.restore();
  });
  ctx.strokeStyle = 'rgba(120,140,160,0.45)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-40 + i * 6, -20 + i * 18); ctx.lineTo(30, -24 + i * 22); ctx.stroke(); }
  ctx.restore();
}

// Hộp gỗ thông mở hé trong bóng tối, khăn len đỏ gấp xếp chồng, đèn pin soi chéo. open 0..1 (nắp hé).
function hopKhan(k, open) {
  const { ctx } = k, t = k.gt ?? 0;
  black(k, '#060708');
  ctx.fillStyle = '#1a120c'; for (let i = 0; i < 7; i++) { ctx.fillRect(-50, 760 + i * 52, k.W + 100, 48); }
  const cx = 960, top = 640, w = 780, hb = 250, back = 120;
  const fl = cx - w / 2, fr = cx + w / 2, bl = fl + 40, br = fr - 40, by = top - back;
  // nắp bật lên phía sau (thấy mặt trong)
  const lid = 40 + 200 * open;
  ctx.fillStyle = '#6a4a2a'; ctx.beginPath(); ctx.moveTo(bl, by); ctx.lineTo(br, by); ctx.lineTo(br + 10, by - lid); ctx.lineTo(bl - 10, by - lid); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(bl, by - lid * i / 6); ctx.lineTo(br, by - lid * i / 6); ctx.stroke(); }
  // lòng hộp
  ctx.fillStyle = '#1a110a'; ctx.beginPath(); ctx.moveTo(fl, top); ctx.lineTo(fr, top); ctx.lineTo(br, by); ctx.lineTo(bl, by); ctx.closePath(); ctx.fill();
  // ba chồng khăn: mỗi chồng nhiều lớp, nhô quá miệng hộp một chút
  for (let c = 0; c < 3; c++) {
    const sx = cx - 240 + c * 240, n = 6;
    for (let j = 0; j < n; j++) {
      const yy = top + 60 - j * 26;
      ctx.fillStyle = j % 2 ? '#a42226' : '#b3262a'; ctx.beginPath(); ctx.roundRect(sx - 108, yy - 24, 216, 26, 9); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx - 104, yy + 1); ctx.lineTo(sx + 104, yy + 1); ctx.stroke();
    }
    ctx.save(); ctx.translate(sx, top + 60 - n * 26 - 6); ctx.scale(1, 0.42); khanLen(k, 0, 0, 0.98, { mode: 'folded', letter: false, rot: (k.rand(c + 50) - 0.5) * 0.04 }); ctx.restore();
  }
  // vách trước + khoá cài đồng
  const g = ctx.createLinearGradient(0, top, 0, top + hb); g.addColorStop(0, '#b08a5a'); g.addColorStop(1, '#6a4a2a');
  ctx.fillStyle = g; ctx.fillRect(fl, top, w, hb);
  ctx.strokeStyle = 'rgba(60,36,16,0.45)'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(fl, top + 20 + i * 26); for (let x = fl; x <= fr; x += 60) ctx.lineTo(x, top + 20 + i * 26 + Math.sin(x / 70 + i) * 5); ctx.stroke(); }
  ctx.fillStyle = '#5a3a1e'; ctx.fillRect(fl, top, w, 10); ctx.fillRect(fl, top, 10, hb); ctx.fillRect(fr - 10, top, 10, hb);
  ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.roundRect(cx - 26, top + 6, 52, 60, 6); ctx.fill(); ctx.fillStyle = '#5a4018'; ctx.beginPath(); ctx.arc(cx, top + 40, 7, 0, Math.PI * 2); ctx.fill();
  // bóng tối + đèn pin (run nhẹ)
  const jx = Math.sin(t * 9) * 8, jy = Math.cos(t * 7) * 6;
  k.darkness(0.93, [{ x: cx + jx, y: top - 10 + jy, r: 560, flicker: 1 }, { x: 560, y: 380, r: 260 }, { x: 260, y: 200, r: 160 }], 'rgb(3,4,6)');
  chumDen(k, -60, -40, cx + jx, top - 10 + jy, 520, 0.16);
}

// Bàn trà trong sảnh nhà nghỉ (phía trước người ngồi): khăn + cành mimosa + đèn bàn. Trả vị trí đèn.
const BAN = { y: 860, lamp: { x: 1290, y: 700 } };
function banTra(k, o = {}) {
  const { ctx } = k;
  ctx.fillStyle = '#3a2416'; ctx.beginPath(); ctx.moveTo(560, BAN.y); ctx.lineTo(1360, BAN.y); ctx.lineTo(1330, 1120); ctx.lineTo(590, 1120); ctx.fill();
  ctx.fillStyle = '#6a4630'; ctx.beginPath(); ctx.ellipse(960, BAN.y, 430, 62, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,220,170,0.08)'; ctx.beginPath(); ctx.ellipse(960, BAN.y - 8, 380, 40, 0, 0, Math.PI * 2); ctx.fill();
  if (o.khan !== false) khanLen(k, 900, BAN.y - 6, 0.95, { mode: 'folded', wet: o.wet, letter: false, rot: -0.04 });
  if (o.hoa !== false) mimosa(k, 1120, BAN.y - 2, 0.62, { rot: -1.45, n: 12, dry: false });
  if (o.lamp !== false) {
    const Lp = BAN.lamp; ctx.fillStyle = '#c9a24a'; ctx.fillRect(Lp.x - 5, Lp.y + 30, 10, BAN.y - Lp.y - 40); ctx.beginPath(); ctx.ellipse(Lp.x, BAN.y - 12, 44, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8d6b0'; ctx.beginPath(); ctx.moveTo(Lp.x - 62, Lp.y + 34); ctx.lineTo(Lp.x + 62, Lp.y + 34); ctx.lineTo(Lp.x + 36, Lp.y - 34); ctx.lineTo(Lp.x - 36, Lp.y - 34); ctx.fill();
    glow(ctx, Lp.x, Lp.y + 20, 220, 'rgba(255,214,150,0.45)');
  }
}

// Cận cuốn sổ bìa đỏ mở trên quầy tiệm: Khuê ép cành mimosa vào giữa trang, gập sổ; đồng hồ quả quýt bạc bên cạnh.
// pIn: cành hoa đặt xuống 0..1; pClose: gập sổ 0..1; watch: nắp đồng hồ mở 0..1.
function soMimosa(k, pIn, pClose, watch) {
  const { ctx, W } = k, t = k.gt ?? 0;
  cached(k, `quay148|${W}`, () => {
    const ctx = k.ctx;
    for (let i = 0; i < 12; i++) { ctx.fillStyle = mix('#4a3020', '#3a2618', k.rand(i + 30)); ctx.fillRect(-50, -50 + i * 100, W + 100, 98); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = -50; x < W + 50; x += 40) ctx.lineTo(x, -20 + i * 100 + Math.sin(x / 80 + i) * 5); ctx.stroke(); }
  });
  glow(ctx, 1500, 200, 900, 'rgba(255,205,130,0.28)');
  const sx = 860, sy = 560;
  // sổ: trang phải cố định
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(-0.04);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#8e2a26'; ctx.beginPath(); ctx.roundRect(-10, -300, 430, 600, 14); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#efe6d2'; ctx.fillRect(5, -285, 400, 570);
  ctx.strokeStyle = 'rgba(80,110,140,0.35)'; ctx.lineWidth = 2; for (let y = -230; y < 280; y += 38) { ctx.beginPath(); ctx.moveTo(25, y); ctx.lineTo(390, y); ctx.stroke(); }
  // cành mimosa hạ xuống trang
  const e = 1 - Math.pow(1 - clamp(pIn), 3);
  if (pIn > 0) { ctx.save(); ctx.globalAlpha = clamp(pIn * 3); mimosa(k, 330, 120 - (1 - e) * 360, 1.25, { rot: -2.2 + (1 - e) * 0.4, n: 16 }); ctx.restore(); }
  // nửa trái lật sang (gập sổ)
  const sc = lerp(1, -1, clamp(pClose));
  ctx.save(); ctx.scale(sc, 1);
  if (sc > 0) {
    ctx.fillStyle = '#8e2a26'; ctx.beginPath(); ctx.roundRect(-430, -300, 430, 600, 14); ctx.fill(); ctx.fillStyle = '#efe6d2'; ctx.fillRect(-405, -285, 400, 570);
    ctx.strokeStyle = 'rgba(80,110,140,0.35)'; ctx.lineWidth = 2; for (let y = -230; y < 280; y += 38) { ctx.beginPath(); ctx.moveTo(-390, y); ctx.lineTo(-25, y); ctx.stroke(); }
  } else { ctx.fillStyle = '#8e2a26'; ctx.beginPath(); ctx.roundRect(-430, -300, 430, 600, 14); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; ctx.strokeRect(-400, -270, 370, 540); }
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-5, -290, 10, 580);
  ctx.restore();
  if (pClose < 0.45) k.text('21 . 12 . 1997\nChiếc khăn đỏ.\nNhà số 17,\ndốc Mimosa.', sx - 205, sy - 170, { size: 36, font: FONT.serif, weight: 'italic 500', color: '#2c3e5a', maxWidth: 360, lineHeight: 1.3, fx: 'fade', p: 1 - clamp(pClose / 0.45) });
  // đồng hồ quả quýt bạc + dây xích
  const wx = 1530, wy = 700, r = 110;
  ctx.strokeStyle = '#b8bcc4'; ctx.lineWidth = 6; ctx.setLineDash([9, 6]); ctx.beginPath(); ctx.moveTo(wx, wy - r - 30); ctx.bezierCurveTo(wx + 120, wy - 300, wx + 300, wy - 120, wx + 240, wy + 140); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = '#c6cad3'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(wx, wy - r - 18, 20, 0, Math.PI * 2); ctx.stroke();
  const sil = (rr) => { const g = ctx.createRadialGradient(wx - rr * 0.35, wy - rr * 0.4, rr * 0.1, wx, wy, rr); g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, '#c6cad3'); g.addColorStop(1, '#6a707a'); return g; };
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; ctx.fillStyle = sil(r); ctx.beginPath(); ctx.arc(wx, wy, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  const wo = clamp(watch);
  if (wo > 0.02) {
    clockFace(ctx, wx, wy, r * 0.86, 8 + 41 / 60 + since(k, 'a') / 3600, { rim: '#9aa0aa', sec: (t * 1) % 60 });
    // nắp bật lên (elip dẹt phía trên)
    ctx.fillStyle = sil(r); ctx.beginPath(); ctx.ellipse(wx, wy - r - r * wo * 0.9, r, r * (1 - wo) + 8, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = 'rgba(80,86,96,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(wx, wy, r * (0.35 + i * 0.18), 0, Math.PI * 2); ctx.stroke(); }
  }
  grade(k, 'warm', [{ x: 1500, y: 200, r: 360 }], { vig: 0.65 });
}

// Sảnh nhà nghỉ, người ngồi quanh bàn trà. o.dark (0..1 phủ tối, chỉ còn đèn bàn), o.dawn 0..1 (cửa sổ rạng), o.zoom.
function sanhBan(k, o = {}, fn) {
  const body = () => {
    sanhNhaNghi(k, { cal: '21' });
    if (o.dawn) { k.ctx.save(); k.ctx.globalCompositeOperation = 'screen'; glow(k.ctx, 660, 300, 380, `rgba(200,190,210,${0.45 * o.dawn})`); k.ctx.restore(); }
    if (fn) fn();
    banTra(k, o.ban ?? {});
    if (o.dark) k.darkness(o.dark, [{ x: BAN.lamp.x, y: BAN.lamp.y + 40, r: 640, flicker: 0, warm: 1 }, ...(o.dawn ? [{ x: 660, y: 300, r: 200 + 420 * o.dawn }] : [])], 'rgb(5,6,10)');
  };
  if (o.zoom) zoom(k, o.zx ?? 960, o.zy ?? 640, o.zoom, body); else body();
  grade(k, o.dark ? 'warm' : 'mist', [{ x: BAN.lamp.x, y: BAN.lamp.y + 20, r: 300 }], { vig: o.dark ? 0.7 : 0.5 });
}

// ---------- CẢNH ----------

// s01 — hook
export const s01 = {
  draw(k) {
    if (before(k, 'b')) {
      const x = 160 + k.t * 120;
      ho(k, {}, () => { xeBong(k, x, HO.road + 40, 1.1, { passenger: 0.6, scarf: true }); fogBand(k, 990, 0.3, '#5f7782', 4, 18); });
      quote(k, 'Đừng ngoảnh lại.', k.cue('a', 3), { color: PAL.amber, size: 58 });
      return;
    }
    if (before(k, 'c')) {
      const p = k.at('b', 0.7, 'inOut');
      mat(k, KHANH, { bg: 'nha17dem', face: p > 0.5 ? 'fear' : 'nervous', turn: lerp(0.35, -0.8, p), look: -0.6 * p, light: L.night, s: 500, y: 480 });
      return;
    }
    yenXe(k, {}, () => doTrenYen(k));
    quote(k, 'Sau lưng xe không còn ai.', 'c', { color: PAL.amber, size: 56 });
  },
  sfx: [['wind', 'a', 0.3], ['whoosh', ['a', 2], 0.3], ['heartbeat', 'b', 0.35], ['drip', ['c', 1], 0.3]],
};

// s02 — cả nhà sợ / mười chín chiếc khăn trong hộp gỗ
export const s02 = {
  draw(k) {
    if (before(k, 'b')) {
      sanhBan(k, { dark: 0.8, ban: { wet: true } }, () => {
        nguoi(k, 640, 1040, 600, { ...ME_HANH, sit: true, turn: 0.35, face: 'fear', pose: 'cross', light: L.lampR });
        nguoi(k, 960, 1030, 640, { ...KHANH, sit: true, turn: 0.05, face: 'blank', pose: 'hold', light: L.lampR, look: 0.1, lookY: 0.7 });
        nguoi(k, 1480, 1010, 450, { ...DANG, sit: true, turn: -0.35, face: 'nervous', pose: 'cover', light: L.lamp, look: -0.4, lookY: 0.6 });
      });
      return;
    }
    if (before(k, 'c')) {
      const tb = since(k, 'b');
      zoom(k, 920, 830, 2.4 + 0.06 * tb, () => { sanhNhaNghi(k, { cal: '21' }); banTra(k, { wet: true }); });
      k.darkness(0.72, [{ x: 1700, y: 560, r: 1000, warm: 1 }], 'rgb(5,6,10)');
      grade(k, 'warm', [], { vig: 0.75 });
      return;
    }
    hopKhan(k, lerp(0.15, 0.55, k.at(k.cue('c', 0.4), 2.4, 'inOut')));
    grade(k, 'warm', [], { vig: 0.8 });
    quote(k, 'Mười chín chiếc khăn len đỏ.', k.cue('c', 2), { color: PAL.amber, size: 54 });
  },
  sfx: [['creak', ['c', 0.4], 0.35]],
};

// s03 — Đăng lúc lớn, sổ bìa đỏ, tên kênh, tắt đèn
export const s03 = {
  draw(k) {
    if (before(k, 'b')) {
      banHienTai(k, { open: k.at('a', 1.4), page: 'Chiếc khăn\nthứ hai mươi.', pageP: k.at(k.cue('a', 6.5), 1.2) });
      grade(k, 'warm', [], { vig: 0.6 });
      return;
    }
    if (before(k, 'c')) {
      hoDem(k, { time: 'night' });
      fogBand(k, 520, 0.4, '#5f7782', 8, 12); fogBand(k, 760, 0.35, '#5f7782', 9, 16);
      k.darkness(0.55, [{ x: HO.lamp.x, y: HO.lamp.y, r: 520 }], 'rgb(4,6,10)');
      grade(k, 'night', [{ x: HO.lamp.x, y: HO.lamp.y, r: 260 }], { vig: 0.75 });
      const p = k.at('b', 1.2);
      k.text('CHUYỆN MA PHỐ SƯƠNG', k.W / 2, 500, { size: 112, font: FONT.serif, weight: 800, color: PAL.amber, fx: 'fade', p, outline: 'rgba(0,0,0,0.6)', outlineWidth: 10 });
      k.text('Đà Lạt · những đêm sương dày', k.W / 2, 600, { size: 34, font: FONT.mono, weight: 500, color: PAL.paper, fx: 'fade', p: k.at(k.cue('b', 0.8), 1) });
      return;
    }
    banHienTai(k, { open: 1, page: 'Chiếc khăn\nthứ hai mươi.', pageP: 1 });
    const p = k.at(k.cue('c', 1.2), 2.6, 'inOut');
    k.darkness(0.2 + 0.75 * p, [{ x: 1160, y: 540, r: lerp(900, 260, p), flicker: 1, warm: 0.6 }], 'rgb(3,4,6)');
    grade(k, 'warm', [], { vig: 0.6 + 0.3 * p });
  },
  sfx: [['chime', ['b', 0.2], 0.3], ['click', ['c', 1.2], 0.35]],
};

// s04 — CHƯƠNG 1: Đà Lạt tháng Chạp sương dày; anh Khánh chạy Cub ven hồ
export const s04 = {
  draw(k) {
    if (before(k, 'b')) {
      phoDoc(k, { time: 'night' });
      fogBand(k, 560, 0.55, '#8aa0aa', 11, 10); fogBand(k, 760, 0.6, '#8aa0aa', 12, 14); fogBand(k, 960, 0.5, '#8aa0aa', 13, 18);
      grade(k, 'night', PHO.lamps.map((l) => ({ x: l.x, y: l.y, r: 320 })), { vig: 0.7 });
      tag(k, 'ĐÀ LẠT · THÁNG 12, 1997', k.cue('a', 3.2));
      chuong(k, 1, 'Người đi nhờ xe');
      return;
    }
    const tb = since(k, 'b'), x = -300 + tb * 125;
    ho(k, {}, () => { xeBong(k, x, HO.road + 40, 1.1, { passenger: 0 }); fogBand(k, 990, 0.28, '#5f7782', 4, 18); });
    tag(k, 'ĐƯỜNG VEN HỒ · GẦN NỬA ĐÊM', 'b');
  },
  sfx: [['wind', 'a', 0.3], ['whoosh', ['b', 2.5], 0.25]],
};

// s05 — cô gái đứng đợi dưới cột đèn (chỉ bóng mờ + khăn đỏ); xe dừng; cận anh Khánh
export const s05 = {
  draw(k) {
    const gx = 870, gy = 926, gh = 330;
    if (before(k, 'b')) {
      const z = 1 + 0.18 * k.at('a', 9, 'inOut');
      zoom(k, 980, 760, z, () => ho(k, {}, () => { bongCoGai(k, gx, gy, gh, 0.34); fogBand(k, 900, 0.4, '#5f7782', 7, 12); fogBand(k, 980, 0.3, '#5f7782', 8, 16); }));
      return;
    }
    if (before(k, 'b', 3.4)) {
      const x = lerp(-250, 560, k.at('b', 2.6, 'out'));
      ho(k, {}, () => { bongCoGai(k, gx, gy, gh, 0.34, { wave: 1 - k.at(k.cue('b', 1.4), 0.8) }); xeBong(k, x, HO.road + 40, 1.1, { passenger: 0 }); fogBand(k, 960, 0.35, '#5f7782', 7, 14); });
      return;
    }
    if (before(k, 'c')) {
      mat(k, KHANH, { bg: 'ho', face: 'calm', turn: 0.45, look: 0.3, light: L.night, s: 480, x: 860 });
      quote(k, '"Anh cho em đi nhờ về dốc Mimosa. Nhà số mười bảy."', k.cue('b', 3.6), { color: PAL.cold, size: 46, dur: 1.4 });
      return;
    }
    mat(k, KHANH, { bg: 'ho', face: 'think', turn: -0.15, look: -0.3, lookY: 0.2, light: L.night, s: 420, x: 1080, y: 500, tilt: 4 });
  },
  sfx: [['wind', 'a', 0.3], ['whoosh', 'b', 0.25]],
};

// s06 — hai bàn tay lạnh; xe chạy trong sương, mùi mimosa; đến cổng nhà 17
export const s06 = {
  draw(k) {
    if (before(k, 'b')) { eoKhanh(k, k.at(k.cue('a', 1.6), 2.2)); grade(k, 'night', [], { vig: 0.75 }); return; }
    if (before(k, 'c')) {
      const tb = since(k, 'b'), x = 120 + tb * 115, y = 1010 - (x / 1920) * 120;
      phoDoc(k, { time: 'night' });
      xeBong(k, x, y, 0.95, { passenger: 0.45, scarf: true });
      // cánh hoa mimosa bay ngược qua đèn xe
      const { ctx } = k, t = k.gt ?? 0;
      for (let i = 0; i < 16; i++) { const px = x + 600 - ((t * 260 + k.rand(i + 500) * 1400) % 1400), py = y - 160 + (k.rand(i + 501) - 0.5) * 300 + Math.sin(t * 2 + i) * 20; ctx.fillStyle = `rgba(242,194,48,${0.55 + 0.4 * k.rand(i + 502)})`; ctx.beginPath(); ctx.arc(px, py, 4 + k.rand(i + 503) * 4, 0, Math.PI * 2); ctx.fill(); }
      fogBand(k, 700, 0.5, '#5f7782', 14, 12); fogBand(k, 930, 0.4, '#5f7782', 15, 20);
      grade(k, 'night', PHO.lamps.map((l) => ({ x: l.x, y: l.y, r: 260 })), { vig: 0.7 });
      return;
    }
    const x = lerp(250, 980, k.at('c', 3, 'out'));
    nha17(k, { dark: true }, () => { xeBong(k, x, 1060, 1.2, { passenger: 0.42, scarf: true }); fogBand(k, 980, 0.35, '#5f7782', 16, 12); });
    tag(k, 'DỐC MIMOSA · NHÀ SỐ 17', 'c');
  },
  sfx: [['heartbeat', ['a', 1.6], 0.3], ['wind', 'b', 0.3]],
};

// s07 — "Đến rồi em." / ngoảnh lại / yên sau trống
export const s07 = {
  draw(k) {
    if (before(k, 'b')) {
      const talk = after(k, 'a', 1.6) && before(k, 'a', 2.8) ? 0.8 : 0;
      mat(k, KHANH, { bg: 'nha17dem', face: after(k, 'a', 4) ? 'nervous' : 'calm', turn: 0.35, talk, light: L.night, s: 470 });
      quote(k, '"Đến rồi em."', k.cue('a', 1.4), { color: PAL.paper, size: 52 });
      return;
    }
    if (before(k, 'c')) {
      const p = k.at('b', 0.45, 'out');
      mat(k, KHANH, { bg: 'nha17dem', face: p > 0.4 ? 'shock' : 'nervous', turn: lerp(0.35, -0.85, p), look: -0.7 * p, light: L.night, s: 540, y: 470 });
      return;
    }
    yenXe(k, { dark: 0.5 }, () => doTrenYen(k, { neat: true }));
    quote(k, 'Như có ai cố ý để lại.', k.cue('c', 5), { color: PAL.amber, size: 54 });
  },
  sfx: [['wind', 'c', 0.3], ['drip', ['c', 1.5], 0.3]],
};

// s08 — soi đèn pin quanh bờ rào; ngồi ở sảnh đến sáng
export const s08 = {
  draw(k) {
    if (before(k, 'b')) {
      const t = k.gt ?? 0, kx = 1320, ky = 1030;
      const tx = 720 + Math.sin(t * 0.55) * 380, ty = 930 + Math.cos(t * 0.8) * 50;
      nha17(k, { dark: true }, () => {
        nguoi(k, kx, ky, 600, { ...KHANH, turn: -0.45, pose: 'hold', hold: 'flashlight', face: 'nervous', talk: before(k, 'a', 2.6) ? 0.7 : 0, look: -0.4, light: L.lamp });
        fogBand(k, 960, 0.4, '#5f7782', 17, 14);
        k.darkness(0.6, [{ x: tx, y: ty, r: 260, flicker: 1 }, { x: kx - 60, y: 720, r: 380 }], 'rgb(4,6,10)');
        chumDen(k, kx - 40, ky - 330, tx, ty, 260, 0.3);
      });
      return;
    }
    const p = clamp(since(k, 'b') / Math.max(1, k.d - k.cue('b')));
    sanhBan(k, { dark: 0.85 - 0.3 * p, dawn: p, ban: { wet: false } }, () => {
      nguoi(k, 960, 1030, 640, { ...KHANH, sit: true, turn: 0.05, face: p > 0.6 ? 'sad' : 'blank', pose: 'hold', light: L.lampR, lookY: 0.7 });
    });
    tag(k, 'GẦN SÁNG', k.cue('b', 4));
  },
  sfx: [['wind', 'a', 0.3], ['click', ['a', 3], 0.35], ['tick', 'b', 0.25]],
};

// s09 — sáng Chủ nhật: mẹ gạt đi; anh Khánh chìa hai bàn tay; Đăng chạy xuống tiệm đồng hồ
export const s09 = {
  draw(k) {
    if (before(k, 'b')) {
      const talk = after(k, 'a', 3) ? 0.7 : 0;
      sanhBan(k, { ban: { lamp: false } }, () => {
        nguoi(k, 960, 1030, 640, { ...KHANH, sit: true, turn: 0.1, face: 'blank', pose: 'hold', light: L.day, lookY: 0.6 });
        nguoi(k, 560, 1000, 450, { ...DANG, turn: 0.4, face: 'nervous', pose: 'behind', light: L.day, look: 0.5 });
        nguoi(k, 1430, 1000, 600, { ...ME_HANH, turn: -0.4, face: talk ? 'angry' : 'calm', pose: talk ? 'hips' : 'cross', talk, light: L.day });
      });
      tag(k, 'SÁNG CHỦ NHẬT · 21/12', 'a');
      quote(k, '"Con bé nào nghịch, nhảy xuống ở khúc quanh."', k.cue('a', 3.2), { size: 44, until: 'b' });
      return;
    }
    if (before(k, 'c')) {
      zoom(k, 960, 520, 1.6, () => sanhNhaNghi(k, { cal: '21' }));
      k.ctx.fillStyle = 'rgba(8,10,14,0.4)'; k.ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
      nguoi(k, 960, 1530, 1300, { ...KHANH, pose: { l: 'present', r: 'present' }, face: 'blank', turn: 0.08, lookY: 0.6, light: L.day });
      grade(k, 'cold', [], { vig: 0.6 });
      quote(k, 'Hai bàn tay vẫn chưa ấm lại.', k.cue('b', 2.5), { color: PAL.cold, size: 50 });
      return;
    }
    const tc = since(k, 'c'), x = 1650 - tc * 190, y = 900 + (1650 - x) * 0.035;
    phoDoc(k, { time: 'mist' });
    nguoi(k, x, y, 300, { ...DANG, turn: -0.5, walk: x / 7, face: 'determined', light: L.day });
    fogBand(k, 980, 0.3, '#e6ebe6', 18, 20);
    grade(k, 'mist', [], { vig: 0.45 });
  },
  sfx: [['whoosh', ['c', 0.3], 0.25]],
};

// s10 — Khuê ở nhà trông ông; ông Tư nằm ốm; Đăng kể; ông ho rồi quay mặt vào tường
export const s10 = {
  draw(k) {
    if (before(k, 'a', 5.5)) {
      tiemDongHo(k, { night: false });
      nguoi(k, 820, TIEM.ground + 40, 450, { ...KHUE, turn: 0.3, pose: 'watch', face: 'sad', light: L.lampR, look: 0.2 });
      grade(k, 'warm', [{ x: TIEM.lamp.x, y: TIEM.lamp.y, r: 360 }]);
      tag(k, 'TIỆM ĐỒNG HỒ TƯ HOÀ', 'a');
      return;
    }
    if (before(k, 'b')) {
      phongOngTu(k, { face: 'sleep', turn: 0.3, front: (k) => nguoi(k, 1180, 1080, 460, { ...KHUE, sit: true, turn: -0.5, face: 'sad', pose: 'hold', light: L.lampR }) });
      return;
    }
    if (before(k, 'c')) {
      const tb = since(k, 'b'), cough = tb > 1 && tb < 3.2 ? 1 : 0, t = k.gt ?? 0;
      zoom(k, OT.head.x + 120, OT.head.y + 140, 1.3 + 0.02 * tb, () => phongOngTu(k, { face: 'sad', turn: 0.3, tilt: -6 + Math.sin(t * 24) * 3 * cough, talk: cough * Math.abs(Math.sin(t * 11)) * 0.7 }));
      return;
    }
    if (before(k, 'd')) {
      tiemDongHo(k, { night: false });
      nguoi(k, 700, TIEM.ground + 40, 450, { ...KHUE, turn: 0.4, pose: 'watch', face: 'think', light: L.lampR, look: 0.3 });
      nguoi(k, 1130, TIEM.ground + 50, 440, { ...DANG, turn: -0.4, pose: 'present', face: 'nervous', talk: 0.8, light: L.lampR });
      grade(k, 'warm', [{ x: TIEM.lamp.x, y: TIEM.lamp.y, r: 360 }]);
      return;
    }
    const td = since(k, 'd'), t = k.gt ?? 0, cough = td > 2.5 && td < 5 ? 1 : 0;
    const turn = lerp(0.3, -0.9, k.at(k.cue('d', 5), 1.2, 'inOut'));
    phongOngTu(k, { face: 'sad', turn, tilt: -6 + Math.sin(t * 24) * 3 * cough, talk: cough * Math.abs(Math.sin(t * 11)) * 0.7, dark: 0.62 });
  },
  sfx: [['tick', 'a', 0.25], ['heartbeat', ['d', 3], 0.3]],
};

// s11 — "Cái khăn còn ướt không?"; ép cành mimosa vào sổ; "Đồ của người ta, phải trả về đúng nhà."
export const s11 = {
  draw(k) {
    if (before(k, 'b')) {
      const talk = after(k, 'a', 4) && before(k, 'a', 5.6) ? 0.8 : 0;
      mat(k, KHUE, { bg: 'tiem', face: 'think', turn: 0.2, look: 0.3, talk, light: L.lampR, s: 470 });
      quote(k, '"Cái khăn còn ướt không?"', k.cue('a', 4), { color: PAL.amber, size: 54 });
      return;
    }
    if (before(k, 'c')) {
      const pIn = k.at(k.cue('b', 1.6), 1.6), pClose = k.at(k.cue('b', 4.2), 0.9, 'inOut');
      const w = k.at(k.cue('b', 6.4), 0.5, 'out') * (1 - k.at(k.cue('b', 9.6), 0.25, 'in'));
      soMimosa(k, pIn, pClose, w);
      return;
    }
    const talk = after(k, 'c', 0.3) && before(k, 'c', 3.6) ? 0.8 : 0;
    mat(k, KHUE, { bg: 'tiem', face: 'determined', turn: -0.15, talk, light: L.lampR, s: 540, y: 480 });
    quote(k, '"Đồ của người ta, phải trả về đúng nhà."', 'c', { color: PAL.amber, size: 54 });
  },
  sfx: [['snap', ['b', 5], 0.3], ['click', ['b', 9.7], 0.35]],
};
