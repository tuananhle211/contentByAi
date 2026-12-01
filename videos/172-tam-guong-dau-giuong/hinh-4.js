// Tấm Gương — hình cuối chương 5, chương 6 "Tấm Vải Phủ Gương", chương 7 "Người Treo Gương" (s30–s38)
// + artNext (poster tập sau: Cúng Cô Hồn) / artSub (mời đăng ký). Lời ở video.js, bộ hình chung ở chung.js.
// Thế giới ngang 1920×1080, doc() chiếu vào khung dọc (thấy ~900px bề ngang). Phụ đề cứng ở y ≈ 975–1035:
// cảnh có người ngồi/đứng sát sàn vẽ trong up() (nâng cả cảnh lên UP px), đồ vật cận cảnh đặt cao hơn y 940.
import { AMBER, COLD, shade, quote, tag, chapter, oil, dust } from '/channel/nhan-gian.js';
import { nha, bat } from '/channel/nhan-gian-ke.js';
import { vary } from '/channel/nhan-gian-hd.js';
import { doll } from '/channel/nhan-gian-doll.js';
import {
  BA, TOI, ME, THIN, TOI_LON, VO,
  ch, after, black, zoom, aim, goiEn, guong, buongBa, BUONG, guongNhin, langBien, LANG, moGio,
  tayCan,
} from './chung.js';

const TAU = Math.PI * 2, LINE = '#2c1f17';
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const R = (k, i) => k.rand(i);
const T = (k) => k.gt ?? 0;
// mốc giữa hai cue (cảnh con khi lời không có cue riêng)
const split = (k, a, b, f) => k.cue(a) + (k.cue(b) - k.cue(a)) * f;
const UP = 60;
const up = (k, fn) => k.group({ y: -UP }, fn);
const sh = (k, a, ls, o) => shade(k, a, ls.map((l) => ({ ...l, y: l.y - UP })), o);
const DAY = { x: 960, y: 300, r: 1700 };
const ngay = (k, a = 0.2) => shade(k, a, [DAY], { vig: 0.45 });

// ---------- nhân vật riêng chương 6–7 ----------
const TANG = { hat: 'khan', hatColor: '#ece6d6' };                                   // khăn tang trắng
const ME_TANG = { ...ME, ...TANG };                                                   // mẹ năm 2006 (44 tuổi)
const TOI_19 = { kind: 'man', skin: '#dcb08a', hair: 'short', hairColor: '#1e1610', top: '#e6e0d0', topStyle: 'shirt', pants: '#2a2a30', shoes: '#3a2e24' }; // tôi 19 tuổi (2006)
const TOI_19T = { ...TOI_19, ...TANG };
const BO_T = { kind: 'man', skin: '#c08a64', hair: 'short', hairColor: '#2a2018', top: '#4a5048', topStyle: 'shirt', pants: '#2a2a2a', shoes: '#3a2e24', ...TANG }; // bố, có tang
const THIN_06 = { ...THIN, hairColor: '#e8e4dc' };                                    // ông Thìn ngoài 70 (2006)
const CON_THIN = { kind: 'man', skin: '#b08060', hair: 'short', hairColor: '#3a3028', top: '#5a6a5a', topStyle: 'baba', pants: '#2a2a2a', roll: true, shoes: '#b08060' }; // con trai ông Thìn (2026)
const ME_GIA = { ...ME, hairColor: '#6e665e' };                                       // mẹ năm tôi cưới vợ

// ---------- tư thế tay (nhìn nghiêng): [khuỷu, bàn tay] tương đối vai ----------
const CHEST = { r: [[5, 12], [-6, 9]] };
const POINT = { r: [[12, 2], [26, -2]] };
const TREO = { r: [[12, -8], [24, -18]], l: [[12, -6], [24, -16]] };                    // hai tay đỡ tấm gương trên vách
// Vị trí bàn tay gần (doll nhìn nghiêng) cho tư thế arm = [khuỷu, tay] (theo tay() tập 165).
const KD = { man: [50, 21], woman: [49, 20.5], kid: [40, 22], old: [48, 20] };
function tay(x, y, h, p, arm, o = {}) {
  const [body, r] = KD[p.kind ?? 'man'], s = h / (body + r * 1.9 + 2), dir = o.flip ? -1 : 1;
  const cut = o.action === 'sit' ? body * 0.32 : o.action === 'kneel' ? body * 0.28 : 0;
  return [x + dir * (1 + arm[1][0]) * s, y + (-body + 6 + arm[1][1] + cut) * s];
}

// ---------- cận mặt (theo mat() tập 142/165/168) ----------
function mat(k, p, o = {}) {
  const { ctx } = k;
  black(k, o.bg ?? '#141019');
  const g = ctx.createRadialGradient(960, 420, 0, 960, 420, 700); g.addColorStop(0, o.glow ?? 'rgba(120,96,70,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 1680);
  zoom(k, 960, 430, 2.3, () => ch(k, 960, 860, 560, { ...p, view: o.view ?? 'front', flip: o.flip, arms: o.arms ?? 'chest', face: o.face ?? 'calm', tears: o.tears ?? 0, talk: o.talk ?? 0, look: o.look ?? 0, tilt: o.tilt ?? 0 }));
  shade(k, o.a ?? 0.45, [{ x: 960, y: 450, r: 740, warm: o.warm ?? 1 }], { vig: 0.6 });
}

// ---------- bàn tay (nhìn mu tay): gốc cổ tay (x, y), a góc hướng ngón, s cỡ (~110px). o.sleeve màu tay áo, o.old nếp nhăn ----------
function banTay(k, x, y, s = 1, a = 0, skin = BA.skin, o = {}) {
  tayCan(k, x - Math.cos(a) * 700 * s, y - Math.sin(a) * 700 * s, x, y, { w: 44 * s, skin, sleeve: o.sleeve, cuff: 70, old: o.old, pose: 'flat', taper: 1.15 });
}

// ---------- nền cận cảnh ----------
// Mặt chiếu cói (toàn khung) — cận gối chim én trên giường.
function chieu(k, d = 0) {
  const { ctx, W, H } = k;
  ctx.fillStyle = vary('#c8b48a', -d); ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.strokeStyle = 'rgba(110,86,50,0.28)'; ctx.lineWidth = 2;
  for (let y = -300; y < H + 300; y += 14) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y + 3); ctx.stroke(); }
  ctx.fillStyle = 'rgba(150,56,44,0.35)'; for (const y of [120, 136, 960, 976]) ctx.fillRect(-300, y, W + 600, 7);
}
// Vách ván buồng bà (toàn khung) — cận tấm gương.
function vach(k, d = 0) {
  const { ctx, W, H } = k;
  ctx.fillStyle = vary('#8a6a48', -d); ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.strokeStyle = vary('#6a4e34', -d); ctx.lineWidth = 5;
  for (let x = -300; x < W + 300; x += 96) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x + 8, H + 300); ctx.stroke(); }
  ctx.fillStyle = 'rgba(40,26,14,0.12)'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 3000) * W, R(k, i + 3001) * H, 120, 50, 0, 0, TAU); ctx.fill(); }
}
// Dây treo + đinh trên tấm gương (tâm gương x, y; cỡ s như guong()).
function dayTreo(k, x, y, s) {
  const { ctx } = k, top = y - 210 * s;
  ctx.strokeStyle = '#2a1c12'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 90 * s, top + 30 * s); ctx.lineTo(x, top - 70 * s); ctx.lineTo(x + 90 * s, top + 30 * s); ctx.stroke();
  P(ctx, '#3a3a3a', 2, () => ctx.arc(x, top - 70 * s, 7 * s, 0, TAU));
}
// Mặt bàn gỗ (toàn khung) — cận lá thư.
function banGo(k, base = '#4a3222') {
  const { ctx, W, H } = k; ctx.fillStyle = base; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.12)' : 'rgba(255,214,170,0.04)'; ctx.fillRect(-300, -300 + i * 220, W + 600, 220); }
  ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 2;
  for (let i = 0; i < 40; i++) { const y = R(k, i + 2400) * 1300 - 100; ctx.beginPath(); ctx.moveTo(-300, y); for (let x = -300; x <= W + 300; x += 80) ctx.lineTo(x, y + Math.sin(x * 0.004 + i) * 6); ctx.stroke(); }
}
// Vệt nắng xiên (vẽ sau shade).
function tiaNang(k, pts, a = 0.16) {
  const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,226,170,${a})`;
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); ctx.restore();
}

// ---------- đồ vật ----------
// Tấm vải trắng gấp vuông vức (đáy tại x, y; rộng ~140·s).
function vaiGap(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // mặt trước mỏng: mép gấp tròn bên trái, các lớp vải hở bên phải
  P(ctx, '#e4ded2', 2.5, () => { ctx.moveTo(-64, -16); ctx.quadraticCurveTo(-80, -9, -64, 0); ctx.quadraticCurveTo(4, 5, 72, 0); ctx.lineTo(74, -16); ctx.quadraticCurveTo(4, -11, -64, -16); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(140,128,108,0.55)'; ctx.lineWidth = 1.5; for (const yy of [-12, -8, -4]) { ctx.beginPath(); ctx.moveTo(-62 + (yy + 12) * 0.6, yy); ctx.quadraticCurveTo(8, yy + 3, 73, yy); ctx.stroke(); }
  // mặt trên: vải mềm, góc hơi xô
  P(ctx, '#f4f0e6', 2.5, () => { ctx.moveTo(-64, -16); ctx.quadraticCurveTo(4, -11, 74, -16); ctx.quadraticCurveTo(70, -36, 62, -55); ctx.quadraticCurveTo(4, -50, -50, -54); ctx.quadraticCurveTo(-70, -40, -64, -16); ctx.closePath(); });
  ctx.fillStyle = 'rgba(140,150,165,0.16)'; ctx.beginPath(); ctx.moveTo(20, -14); ctx.quadraticCurveTo(50, -14, 74, -16); ctx.quadraticCurveTo(70, -36, 62, -55); ctx.quadraticCurveTo(46, -54, 34, -53); ctx.quadraticCurveTo(40, -34, 20, -14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(150,138,116,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-34, -22); ctx.quadraticCurveTo(-10, -34, 18, -46); ctx.moveTo(-8, -20); ctx.quadraticCurveTo(10, -26, 24, -34); ctx.stroke();
  ctx.restore();
}
// Tấm gương với tấm vải trắng phủ dần từ trên xuống (c 0..1), mép vải lượn.
function phuVai(k, x, y, s, c, o = {}) {
  guong(k, x, y, s, { ...o, cover: 0 });
  if (c <= 0) return;
  const { ctx } = k, top = y - 260 * s, bot = y + 260 * s, yy = top + (bot - top) * c, t = T(k);
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - 240 * s, top - 60); ctx.lineTo(x + 240 * s, top - 60);
  for (let xx = x + 240 * s; xx >= x - 240 * s; xx -= 16) ctx.lineTo(xx, yy + Math.sin(xx * 0.025 + t * 4) * 10 * s * (1 - c * 0.7));
  ctx.closePath(); ctx.clip();
  guong(k, x, y, s, { ...o, cover: 1 });
  ctx.restore();
}
// Phản chiếu trong lòng gương năm 2026 (toạ độ lòng gương): vách tối, mép giường, gối chim én ở chỗ giữa (o.two: thêm gối thứ hai).
function phanChieu(k, o = {}) {
  const { ctx } = k;
  ctx.fillStyle = 'rgba(40,30,22,0.55)'; ctx.fillRect(-130, -180, 260, 360);
  ctx.strokeStyle = 'rgba(20,14,10,0.4)'; ctx.lineWidth = 3; for (let x = -120; x < 130; x += 30) { ctx.beginPath(); ctx.moveTo(x, -180); ctx.lineTo(x + 2, 40); ctx.stroke(); }
  P(ctx, '#7a6a4c', 2, () => ctx.rect(-130, 40, 260, 22));
  P(ctx, '#4a3020', 2, () => ctx.rect(-130, 62, 260, 30));
  goiEn(k, o.two ? -36 : 0, 46, 0.3); if (o.two) goiEn(k, 36, 46, 0.3);
  if (o.drops) { ctx.fillStyle = `rgba(235,240,240,${0.7 * o.drops})`; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.ellipse(-110 + R(k, i + 3200) * 220, 20 + R(k, i + 3201) * 110, 2.5, 3.5, 0, 0, TAU); ctx.fill(); } }
}
// Lá thư của bà: giấy vở học trò, chữ to run run mực tím. o.p 0..1 viết dần · o.hi tô sáng dòng cuối.
const THU = ['Cháu của bà,', 'Ngoài này đang mùa cá nục,', 'bà vẫn ra bến từ sớm.', 'Cháu học cho giỏi,', 'nghe lời bố mẹ.', 'Ông vẫn khoẻ.'];
function thu(k, x, y, s = 1, o = {}) {
  const { ctx } = k, p = o.p ?? 1, hi = o.hi ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.r ?? -0.03); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  P(ctx, '#ece4d0', 2.5, () => ctx.rect(-330, -380, 660, 760)); ctx.restore();
  ctx.strokeStyle = 'rgba(80,110,160,0.32)'; ctx.lineWidth = 2; for (let yy = -300; yy < 370; yy += 54) { ctx.beginPath(); ctx.moveTo(-330, yy); ctx.lineTo(330, yy); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(190,70,70,0.45)'; ctx.beginPath(); ctx.moveTo(-250, -380); ctx.lineTo(-250, 380); ctx.stroke();
  ctx.font = '52px "Patrick Hand"'; ctx.textBaseline = 'alphabetic';
  const lines = THU.map((l) => Array.from(l.normalize('NFC'))), total = lines.reduce((a, l) => a + l.length, 0);
  let used = 0;
  lines.forEach((chars, i) => {
    const by = -254 + i * 108, x0 = i === lines.length - 1 ? -190 : -228;
    if (i === lines.length - 1 && hi > 0) { const w = ctx.measureText(THU[i]).width * 1.05; ctx.fillStyle = `rgba(242,178,74,${0.5 * hi})`; ctx.beginPath(); ctx.roundRect(x0 - 14, by - 46, (w + 28) * Math.min(1, hi * 1.4), 60, 8); ctx.fill(); }
    let cx = x0;
    chars.forEach((c, j) => {
      const idx = used + j, w = ctx.measureText(c).width;
      if ((idx + 1) / total <= p) {
        ctx.save(); ctx.translate(cx + w / 2, by + (R(k, 2000 + idx) - 0.5) * 7); ctx.rotate((R(k, 2100 + idx) - 0.5) * 0.14);
        ctx.fillStyle = '#3a2e72'; ctx.fillText(c, -w / 2, 0); ctx.restore();
      }
      cx += w * 1.04;
    });
    used += chars.length;
  });
  ctx.restore();
}
// Phong bì thư (góc nằm dưới lá thư).
function phongBi(k, x, y, r = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r);
  P(ctx, '#e0d6bc', 3, () => ctx.rect(-230, -130, 460, 260));
  P(ctx, '#b0453a', 2, () => ctx.rect(130, -110, 78, 92)); P(ctx, '#6a8a5a', 0, () => ctx.rect(140, -100, 58, 72));
  ctx.strokeStyle = 'rgba(58,46,114,0.7)'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-150, 10 + i * 40); for (let xx = -150; xx < 90; xx += 12) ctx.lineTo(xx, 10 + i * 40 + Math.sin(xx * 0.3 + i) * 4); ctx.stroke(); }
  ctx.restore();
}
// Xe khách (nhìn nghiêng), chân bánh tại y.
function xeKhach(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = LINE; for (const wx of [-260, 250]) { ctx.beginPath(); ctx.arc(wx, -40, 52, 0, TAU); ctx.fill(); }
  P(ctx, '#d8d0c0', 4, () => ctx.roundRect(-420, -330, 840, 290, 30));
  P(ctx, '#3e6a8a', 0, () => ctx.rect(-420, -150, 840, 34));
  for (let i = 0; i < 6; i++) P(ctx, '#7a94a0', 3, () => ctx.roundRect(-390 + i * 118, -300, 96, 110, 8));
  ctx.restore();
}
// Ảnh thờ bà (đen trắng, dải băng tang ở góc). (x, y) tâm khung.
function anhBa(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#3a2418', 4, () => ctx.rect(-80, -100, 160, 200)); P(ctx, '#9a9488', 2, () => ctx.rect(-64, -84, 128, 150));
  ctx.save(); ctx.beginPath(); ctx.rect(-64, -84, 128, 150); ctx.clip();
  doll(k, 0, 150, 300, { ...BA, face: 'calm', shadow: false, view: 'front', arms: 'down', vw: 0 });
  ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(-64, -84, 128, 150);
  ctx.restore();
  P(ctx, '#e8e0c8', 0, () => ctx.rect(-64, 70, 128, 26)); ctx.fillStyle = '#2a1c14'; ctx.font = '600 15px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('1939 – 2006', 0, 89);
  P(ctx, '#121010', 0, () => { ctx.moveTo(24, -100); ctx.lineTo(54, -100); ctx.lineTo(80, -74); ctx.lineTo(80, -44); ctx.closePath(); });
  ctx.restore();
}
// Gậy chống (vẽ sau doll, chống phía trước): người tại (x, y) cao h, dir hướng mặt.
function gay(k, x, y, h, dir = 1) {
  const { ctx } = k, s = h / 340, gx = x + dir * 34 * s, top = y - 96 * s;
  ctx.strokeStyle = '#5a3e24'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(gx + dir * 8 * s, y); ctx.lineTo(gx, top); ctx.quadraticCurveTo(gx - dir * 4 * s, top - 18 * s, gx - dir * 20 * s, top - 12 * s); ctx.stroke();
}
// Hương cắm trước mộ (chân tại x, y).
function huongMo(k, x, y, n = 3, s = 1, burn = 0) {
  const { ctx } = k, t = T(k);
  for (let i = 0; i < n; i++) {
    const hx = x + (i - (n - 1) / 2) * 12 * s, top = y - (120 - burn * 60) * s;
    ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(hx, y); ctx.lineTo(hx, top); ctx.stroke();
    ctx.fillStyle = 'rgba(255,140,60,0.95)'; ctx.beginPath(); ctx.arc(hx, top, 5 * s, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(220,220,225,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx, top); for (let j = 1; j < 10; j++) ctx.lineTo(hx + Math.sin(t * 1.4 + j * 0.7 + i) * 6 * j * 0.4, top - j * 14 * s); ctx.stroke();
  }
}
// Mộ bà (2006): nấm cát cạnh mộ gió, bia đá nhỏ đầu tròn, không đọc được chữ. Tâm chân mộ (x, y).
function moBa(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.dk ?? 0;
  aim(k, x, 0.8);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, vary(o.fresh ? '#e2d0a4' : '#cdb88c', -d), 3, () => { ctx.moveTo(-165, 0); ctx.quadraticCurveTo(0, -116, 165, 0); ctx.closePath(); });
  ctx.fillStyle = vary('#a8946a', -d); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-150 + i * 37, -4, 14, 7, 0, 0, TAU); ctx.fill(); }
  P(ctx, vary('#aca494', -d), 3, () => ctx.roundRect(-50, -212, 100, 156, [44, 44, 4, 4]));
  P(ctx, null, 1.5, () => ctx.roundRect(-40, -196, 80, 128, [36, 36, 3, 3]), vary('#7a7262', -d));
  ctx.strokeStyle = vary('#6a6252', -d); ctx.lineWidth = 3; for (const [yy, w] of [[-166, 44], [-142, 56], [-118, 34]]) { ctx.beginPath(); ctx.moveTo(-w / 2, yy); ctx.lineTo(w / 2, yy); ctx.stroke(); }
  ctx.restore();
  if (o.huong) huongMo(k, x - 70 * s, y - 8 * s, o.huong, s, o.burn ?? 0);
}

// ---------- phông ----------
// Cây phi lao (hình nón, rủ lá), gốc tại (x, y), cao ~360·s.
function phiLao(k, x, y, s = 1, wd = 0.2, d = 0) {
  const { ctx } = k, t = T(k);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, vary('#5a4a3a', -d), 2, () => ctx.rect(-7, -270, 14, 270));
  for (let j = 0; j < 8; j++) { const yy = -360 + j * 38, w = 24 + j * 9, sw = wd * 12 * Math.sin(t * 1.8 + x * 0.01 + j * 0.4) * (1 - j / 10); P(ctx, vary(j % 2 ? '#3e5a3a' : '#4a6846', -d), 0, () => ctx.ellipse(sw, yy, w, 22, 0, 0, TAU)); }
  ctx.restore();
}
// Cỏ lơ thơ trên cát.
function coCat(k, y0, y1, d = 0) {
  const { ctx, W } = k; ctx.strokeStyle = vary('#7a8048', -d); ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 40; i++) { const x = R(k, i + 3400) * (W + 200) - 100, y = y0 + R(k, i + 3401) * (y1 - y0); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4, y - 12, x + 12, y - 18); ctx.moveTo(x + 3, y); ctx.quadraticCurveTo(x - 2, y - 10, x - 8, y - 14); ctx.stroke(); }
}
// Đồi phi lao sau làng (mộ gió): làng biển không nhà, không thuyền, thêm phi lao gần.
function doiPhiLao(k, o = {}) {
  const time = o.time ?? 'day', d = { day: 0, dusk: 0.18, dawn: 0.25 }[time] ?? 0;
  langBien(k, { time, house: false, boats: false, wind: o.wind ?? 0.3 });
  for (const [x, y, s] of o.trees ?? [[300, 800, 0.95], [520, 770, 0.7], [760, 762, 0.55], [1200, 768, 0.7], [1400, 775, 0.75], [1620, 805, 1.05]]) phiLao(k, x, y, s, 0.3, d);
  coCat(k, 860, 1000, d);
}
// Đầu làng: đường cát, hàng phi lao, biển xa.
function dauLang(k) {
  const { ctx, W } = k;
  langBien(k, { time: 'day', house: false, boats: false, wind: 0.25 });
  const t = T(k); ctx.fillStyle = 'rgba(250,248,240,0.55)'; for (let i = 0; i < 5; i++) { const cx = ((R(k, i + 3700) * 2200 + t * 6) % 2200) - 140, cy = 240 + R(k, i + 3701) * 200; for (const [dx, dy, r] of [[0, 0, 60], [55, 10, 46], [-55, 12, 42], [24, -26, 40]]) { ctx.beginPath(); ctx.ellipse(cx + dx, cy + dy, r * 1.6, r * 0.7, 0, 0, TAU); ctx.fill(); } }
  for (const [x, y, s] of [[260, 780, 0.8], [440, 770, 0.65], [650, 772, 0.55], [1370, 768, 0.5], [1520, 770, 0.65], [1700, 790, 0.85]]) phiLao(k, x, y, s, 0.25);
  P(ctx, '#c4ae84', 0, () => { ctx.moveTo(-300, 880); ctx.quadraticCurveTo(960, 856, W + 300, 872); ctx.lineTo(W + 300, 968); ctx.quadraticCurveTo(960, 950, -300, 978); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(120,96,60,0.35)'; ctx.lineWidth = 4; for (const yy of [900, 938]) { ctx.beginPath(); ctx.moveTo(-300, yy + 4); ctx.quadraticCurveTo(960, yy - 18, W + 300, yy); ctx.stroke(); }
  coCat(k, 960, 1010);
}
// Nhà bà năm 2026 (thêm rêu, vết ố, vết nứt lên nhà của langBien).
function nhaCu(k) {
  const { ctx } = k, hx = LANG.house;
  ctx.save(); ctx.beginPath(); ctx.rect(hx - 260, 600, 520, 220); ctx.clip();
  ctx.fillStyle = 'rgba(70,80,50,0.28)'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(hx - 240 + R(k, i + 3300) * 480, 790 + R(k, i + 3301) * 30, 60, 26, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(60,50,40,0.18)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(hx - 240 + R(k, i + 3310) * 480, 625 + R(k, i + 3311) * 50, 50, 18, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(40,30,20,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx - 120, 612); ctx.lineTo(hx - 110, 650); ctx.lineTo(hx - 126, 690); ctx.moveTo(hx + 160, 740); ctx.lineTo(hx + 150, 780); ctx.stroke();
}
// Phòng trọ công nhân ở Bình Dương: tường xanh ố ẩm, cửa sổ song sắt, bóng đèn tròn, đồ công nhân phơi, giường phản.
const PT = { bed: { x0: 760, x1: 1380, y: 800 }, bulb: { x: 1060, y: 172 } };
function phongTro(k) {
  const { ctx, W, H } = k, b = PT.bed;
  ctx.fillStyle = '#8ea494'; ctx.fillRect(-300, -300, W + 600, 1180);
  ctx.fillStyle = 'rgba(70,80,60,0.16)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 3100) * W, 120 + R(k, i + 3101) * 320, 150, 70, 0, 0, TAU); ctx.fill(); }
  P(ctx, '#6a7e70', 0, () => ctx.rect(-300, 760, W + 600, 120));
  ctx.fillStyle = '#a89a84'; ctx.fillRect(-300, 880, W + 600, H + 300);
  ctx.strokeStyle = 'rgba(70,60,50,0.4)'; ctx.lineWidth = 2; for (let y = 910; y < H + 300; y += 50) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); } for (let x = -300; x < W + 300; x += 110) { ctx.beginPath(); ctx.moveTo(x, 880); ctx.lineTo(x + (x - 960) * 0.15, H + 100); ctx.stroke(); }
  P(ctx, null, 3, () => { ctx.moveTo(-300, 880); ctx.lineTo(W + 300, 880); });
  P(ctx, '#1a2230', 3, () => ctx.rect(1480, 250, 240, 220)); ctx.strokeStyle = '#4a4a48'; ctx.lineWidth = 6; for (let x = 1510; x < 1720; x += 34) { ctx.beginPath(); ctx.moveTo(x, 250); ctx.lineTo(x, 470); ctx.stroke(); }
  ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(260, 250); ctx.quadraticCurveTo(500, 282, 720, 252); ctx.stroke();
  for (const [x, c] of [[420, '#4a6a9a'], [600, '#5a7aa6']]) { P(ctx, c, 2.5, () => { ctx.moveTo(x - 30, 270); ctx.lineTo(x + 30, 270); ctx.lineTo(x + 62, 300); ctx.lineTo(x + 46, 318); ctx.lineTo(x + 32, 306); ctx.lineTo(x + 32, 420); ctx.lineTo(x - 32, 420); ctx.lineTo(x - 32, 306); ctx.lineTo(x - 46, 318); ctx.lineTo(x - 62, 300); ctx.closePath(); }); }
  ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(PT.bulb.x, -300); ctx.lineTo(PT.bulb.x, PT.bulb.y - 26); ctx.stroke();
  P(ctx, '#fff2c8', 2.5, () => ctx.ellipse(PT.bulb.x, PT.bulb.y, 20, 26, 0, 0, TAU));
  P(ctx, '#7a5a3e', 3, () => ctx.rect(b.x0, b.y, b.x1 - b.x0, 30)); for (const lx of [b.x0 + 10, b.x1 - 30]) P(ctx, '#6a4a30', 3, () => ctx.rect(lx, b.y + 30, 20, 880 - b.y - 30 + 20));
  P(ctx, '#c8b890', 2.5, () => ctx.rect(b.x0 + 6, b.y - 10, b.x1 - b.x0 - 12, 12));
}
// Phòng cưới (nhà hiện đại): tường sơn, sàn gỗ, cửa sổ rèm, tranh song hỷ đỏ, giường cưới phủ đỏ, gương mới đối diện giường.
const PC = { guong: { x: 700, y: 580 }, bed: { x0: 1160, x1: 1760, y: 770 } };
function phongCuoi(k) {
  const { ctx, W, H } = k, b = PC.bed, g = PC.guong;
  ctx.fillStyle = '#d4c4aa'; ctx.fillRect(-300, -300, W + 600, 1180);
  ctx.fillStyle = 'rgba(120,96,70,0.07)'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 3500) * W, 100 + R(k, i + 3501) * 600, 160, 60, 0, 0, TAU); ctx.fill(); }
  P(ctx, '#b8a68a', 0, () => ctx.rect(-300, 820, W + 600, 60));
  ctx.fillStyle = '#8a6a4e'; ctx.fillRect(-300, 880, W + 600, H + 300);
  ctx.strokeStyle = 'rgba(60,40,24,0.35)'; ctx.lineWidth = 2; for (let y = 905; y < H + 300; y += 34) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  P(ctx, null, 3, () => { ctx.moveTo(-300, 880); ctx.lineTo(W + 300, 880); });
  // cửa sổ rèm hồng
  P(ctx, '#2a3446', 3, () => ctx.rect(170, 220, 260, 300));
  for (const [x0, x1] of [[150, 230], [370, 450]]) P(ctx, '#c89a9a', 2.5, () => { ctx.moveTo(x0, 200); ctx.lineTo(x1, 200); ctx.quadraticCurveTo(x1 - 20, 380, x1 + 6, 560); ctx.lineTo(x0 - 6, 560); ctx.quadraticCurveTo(x0 + 20, 380, x0, 200); ctx.closePath(); });
  // tranh song hỷ đỏ trên đầu giường
  const hx = 1340, hy = 390; ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.PI / 4); P(ctx, '#b0302a', 3, () => ctx.rect(-74, -74, 148, 148)); ctx.restore();
  ctx.strokeStyle = '#e8c060'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(hx, hy, 44, 0, TAU); ctx.stroke(); ctx.lineWidth = 5; for (const dx of [-16, 16]) { ctx.beginPath(); ctx.moveTo(hx + dx, hy - 30); ctx.lineTo(hx + dx, hy + 32); ctx.moveTo(hx + dx - 12, hy - 14); ctx.lineTo(hx + dx + 12, hy - 14); ctx.moveTo(hx + dx - 12, hy + 12); ctx.lineTo(hx + dx + 12, hy + 12); ctx.stroke(); }
  // giường cưới
  P(ctx, '#6a4a30', 3, () => ctx.rect(b.x1 - 20, 520, 34, 300));
  P(ctx, '#6a4a30', 3, () => ctx.rect(b.x0, b.y, b.x1 - b.x0, 40)); for (const lx of [b.x0 + 10, b.x1 - 30]) P(ctx, '#5a3a24', 3, () => ctx.rect(lx, b.y + 40, 20, 880 - b.y - 20));
  P(ctx, '#ece4d4', 2.5, () => ctx.rect(b.x0 + 8, b.y - 36, b.x1 - b.x0 - 16, 38));
  P(ctx, '#a8342e', 3, () => { ctx.moveTo(b.x0 + 4, b.y - 30); ctx.lineTo(b.x1 - 160, b.y - 34); ctx.quadraticCurveTo(b.x1 - 140, b.y, b.x1 - 150, b.y + 34); ctx.lineTo(b.x0 + 4, b.y + 40); ctx.closePath(); });
  ctx.strokeStyle = '#e8c060'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(b.x0 + 4, b.y + 30); ctx.lineTo(b.x1 - 154, b.y + 24); ctx.stroke();
  for (const px of [b.x1 - 110, b.x1 - 60]) P(ctx, '#f0e6e0', 2.5, () => ctx.ellipse(px, b.y - 50, 46, 22, -0.1, 0, TAU));
  // gương mới đối diện giường
  P(ctx, '#c8a070', 4, () => ctx.rect(g.x - 110, g.y - 160, 220, 320));
  const gg = ctx.createLinearGradient(g.x - 92, g.y - 142, g.x + 92, g.y + 142); gg.addColorStop(0, '#b4c8cc'); gg.addColorStop(1, '#7e9498'); P(ctx, gg, 2, () => ctx.rect(g.x - 92, g.y - 142, 184, 284));
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#f0f6f6'; ctx.beginPath(); ctx.moveTo(g.x - 92, g.y - 40); ctx.lineTo(g.x - 30, g.y - 142); ctx.lineTo(g.x + 10, g.y - 142); ctx.lineTo(g.x - 92, g.y + 30); ctx.fill(); ctx.restore();
  aim(k, g.x, 0.4);
}

// =====================================================================================
// CHƯƠNG 5 (cuối) — "Đêm qua ông có nói không, bà?"
// =====================================================================================
// Chiếu trải dưới gầm gương (dưới sàn buồng bà).
function chieuSan(k, x0, x1, y) {
  const { ctx } = k;
  P(ctx, '#c8b48a', 2.5, () => { ctx.moveTo(x0 + 20, y - 30); ctx.lineTo(x1 - 20, y - 30); ctx.lineTo(x1, y + 26); ctx.lineTo(x0, y + 26); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(150,56,44,0.45)'; ctx.lineWidth = 4; for (const yy of [y - 20, y + 16]) { ctx.beginPath(); ctx.moveTo(x0 + 14, yy); ctx.lineTo(x1 - 14, yy); ctx.stroke(); }
}
export const s30 = {
  sfx: [['wind', 'a', 0.25]],
  draw(k) {
    const m = split(k, 'c', 'end', 0.25);
    if (k.t < k.cue('b')) {
      // trưa bão tan: hai bà cháu ngồi trên chiếu ngay dưới tấm gương, hai bát cháo cá
      up(k, () => zoom(k, 380, 935, 1.3, () => {
        buongBa(k, { time: 'day', net: 0 });
        chieuSan(k, 110, 640, 935);
        bat(k, 345, 938, 0.3); bat(k, 405, 944, 0.3);
        ch(k, 230, 935, 250, { ...TOI, view: 'side', action: 'sit', face: after(k, 'q') ? 'sad' : 'calm', arms: 'chest', talk: after(k, 'q') ? 0.5 : 0 });
        ch(k, 520, 935, 300, { ...BA, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'chest' });
      }));
      sh(k, 0.3, [{ x: 1300, y: 140, r: 1000 }, { x: 420, y: 640, r: 760 }, { x: 720, y: 520, r: 360, warm: 1, flicker: 1 }], { vig: 0.5 });
      quote(k, 'Đêm qua ông có nói không, bà?', 'q', { size: 56 });
      return;
    }
    if (k.t < k.cue('c')) {
      // bà gật đầu (hai cái, chậm)
      const u = k.t - k.cue('b', 0.15), nod = u > 0 && u < 1.8 ? 10 * Math.max(0, Math.sin((u * Math.PI) / 0.45)) : 0;
      mat(k, BA, { view: 'side', flip: true, face: 'calm', tilt: nod, tears: 0.25, bg: '#1a1410' });
      return;
    }
    if (k.t < m) { mat(k, BA, { face: 'happy', tears: 0.35, look: -0.3, bg: '#1a1410' }); return; }
    // cận: bàn tay bà vuốt cái gối thêu đôi chim én
    chieu(k, 0.1);
    goiEn(k, 960, 800, 3.2, {});
    const u = k.t - m, hx = 760 + 90 * Math.sin(u * 1.2 - 1.3);
    banTay(k, hx, 690 + 8 * Math.sin(u * 2.4), 1.45, 0.14, BA.skin, { sleeve: BA.top, old: true });
    aim(k, 960);
    shade(k, 0.36, [{ x: 960, y: 660, r: 760, warm: 1 }], { vig: 0.55 });
  },
};

// =====================================================================================
// CHƯƠNG 6 — TẤM VẢI PHỦ GƯƠNG
// =====================================================================================
export const s31 = {
  sfx: [['wind', ['b', -2], 0.3]],
  draw(k) {
    const m = split(k, 'a', 'b', 0.45);
    if (k.t < m) {
      // từ hôm ấy bà ngủ quay mặt ra phía gương (nhìn từ trong gương)
      guongNhin(k, { baFace: 'sleep', toi: 'lie', lamp: true });
      shade(k, 0.58, [{ x: 560, y: 600, r: 640, warm: 1, flicker: 1 }, { x: 1000, y: 640, r: 620 }], { vig: 0.55 });
      if (k.t < k.cue('a', 3)) chapter(k, 6, 'Tấm Vải Phủ Gương');
      return;
    }
    if (k.t < k.cue('c')) {
      // bà ra mộ gió thắp hương lần đầu; ông Thìn đứng cạnh. {b}: bà đứng dậy, nói với ông Thìn
      const st = after(k, 'b'), talk = after(k, 'q') ? 0.5 : 0;
      zoom(k, 880, 922, 1.2, () => {
        doiPhiLao(k, { time: 'day' });
        moGio(k, 1040, 915, 0.9, { huong: 3, burn: st ? 0.15 : 0.02 });
        ch(k, 640, 922, 340, { ...THIN, view: 'side', face: 'sad', arms: 'down', look: st ? 0 : 0.3 });
        if (st) ch(k, 830, 922, 300, { ...BA, view: 'side', flip: true, face: 'calm', arms: 'chest', talk });
        else ch(k, 850, 922, 300, { ...BA, view: 'side', action: 'kneel', face: 'sad', arms: POINT });
      });
      ngay(k, 0.2);
      quote(k, 'Giờ thì ông nằm đâu cũng được.', 'q', { color: AMBER, size: 58 });
      return;
    }
    // đầu làng: bà tiễn tôi, tay ôm cái gối thêu chim én; mẹ đón, xe khách đợi xa
    zoom(k, 980, 928, 1.35, () => {
      dauLang(k);
      xeKhach(k, 1215, 862, 0.26);
      ch(k, 1140, 928, 320, { ...ME, view: 'side', flip: true, face: 'calm', arms: 'down' });
      ch(k, 990, 928, 255, { ...TOI, view: 'side', flip: true, face: 'sad', arms: 'down', tears: k.at(split(k, 'c', 'end', 0.5), 1.2) * 0.5 });
      ch(k, 820, 928, 300, { ...BA, view: 'side', face: 'sad', arms: CHEST });
      // gối ôm ngang trước ngực + bàn tay vòng qua gối
      goiEn(k, 856, 842, 0.56);
      P(k.ctx, BA.skin, 2.5, () => k.ctx.ellipse(884, 826, 12, 11, 0, 0, TAU));
    });
    ngay(k, 0.2);
  },
};

export const s32 = {
  sfx: [['wind', 'c', 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // lá thư của bà: chữ to run run, dòng cuối "Ông vẫn khoẻ."
      const dur = k.cue('b') - k.cue('a');
      banGo(k);
      phongBi(k, 1280, 800, 0.14);
      thu(k, 940, 470, 1, { p: k.at('a', dur * 0.72, 'linear'), hi: k.at(split(k, 'a', 'b', 0.74), 0.9) });
      aim(k, 950);
      shade(k, 0.36, [{ x: 940, y: 470, r: 820, warm: 1, flicker: 1 }], { vig: 0.55 });
      return;
    }
    if (k.t < k.cue('c')) {
      // phòng trọ Bình Dương: mẹ đọc thư, lắc đầu; tôi ngồi bên
      const u = k.t - k.cue('b', 0.6), shake = u > 0 && u < 2.4 ? Math.sin(u * 7) * (1 - u / 2.4) : 0;
      up(k, () => zoom(k, 1065, 800, 1.3, () => {
        phongTro(k);
        ch(k, 960, PT.bed.y, 310, { ...ME, view: 'front', action: 'sit', face: 'sad', arms: 'hold', look: shake * 0.9, tilt: shake * 6 });
        k.group({ x: 960, y: PT.bed.y - 30, r: 0.08 }, () => { const { ctx } = k; P(ctx, '#ece4d0', 2, () => ctx.rect(-46, -58, 92, 64)); ctx.strokeStyle = 'rgba(58,46,114,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-34, -46 + i * 13); ctx.lineTo(28 - (i === 3 ? 30 : 0), -46 + i * 13); ctx.stroke(); } });
        ch(k, 1170, PT.bed.y, 260, { ...TOI, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'chest', look: -0.2 });
      }));
      sh(k, 0.55, [{ x: PT.bulb.x, y: PT.bulb.y + 60, r: 900, warm: 1 }], { vig: 0.55 });
      return;
    }
    // bà không còn nằm quay mặt vào vách nữa
    const z = 1.25 + 0.08 * k.at('c', Math.max(1, k.cue('end') - k.cue('c')), 'linear');
    zoom(k, 1000, 640, z, () => guongNhin(k, { baFace: 'sleep', toi: false, lamp: true }));
    shade(k, 0.55, [{ x: 760, y: 600, r: 640, warm: 1, flicker: 1 }, { x: 960, y: 640, r: 620 }], { vig: 0.55 });
  },
};

export const s33 = {
  sfx: [['gong', ['a', 0.8], 0.3], ['whoosh', ['b', 2.2], 0.25]],
  draw(k) {
    const m = split(k, 'b', 'c', 0.42);
    if (k.t < k.cue('b')) {
      // năm 2006: bà nằm yên, quay mặt ra phía gương, thanh thản (sáng sớm)
      const z = 1 + 0.08 * k.at('a', Math.max(1, k.cue('b') - k.cue('a')), 'linear');
      zoom(k, 1000, 640, z, () => guongNhin(k, { baFace: 'sleep', toi: false, lamp: false }));
      shade(k, 0.48, [{ x: 1000, y: 600, r: 720 }, { x: 1400, y: 240, r: 520, warm: 0.4 }], { vig: 0.55 });
      tag(k, 'NĂM 2006', 'a');
      return;
    }
    if (k.t < m) {
      // mẹ cầm tấm vải trắng đứng trước tấm gương
      up(k, () => {
        buongBa(k, { time: 'night', lamp: true });
        ch(k, 520, 905, 320, { ...ME_TANG, view: 'side', flip: true, face: 'sad', arms: CHEST });
        vaiGap(k, 520 - 36, 905 - 104, 0.55);
      });
      sh(k, 0.62, [{ x: 640, y: 560, r: 640, warm: 1, flicker: 1 }, { x: 380, y: 470, r: 360 }], { vig: 0.55 });
      tag(k, 'NĂM 2006', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      // cận: tấm vải trắng phủ xuống tấm gương khung chim én
      vach(k, 0.35); dayTreo(k, 960, 470, 1.35);
      phuVai(k, 960, 470, 1.35, k.at(m + 0.5, 1.8, 'inOut'), { dk: 0.2 });
      aim(k, 960);
      shade(k, 0.55, [{ x: 760, y: 560, r: 760, warm: 1, flicker: 1 }], { vig: 0.55 });
      return;
    }
    // tôi (19 tuổi) đứng nhìn tấm gương đã phủ
    up(k, () => {
      buongBa(k, { time: 'night', lamp: true, guong: { cover: 1 } });
      ch(k, 790, 905, 330, { ...TOI_19T, view: 'side', flip: true, face: 'sad', arms: 'down' });
    });
    sh(k, 0.62, [{ x: 640, y: 560, r: 640, warm: 1, flicker: 1 }, { x: 380, y: 470, r: 380 }], { vig: 0.55 });
    quote(k, 'Gương mà phủ lại, người nhà về không thấy đường.', split(k, 'c', 'end', 0.3), { color: AMBER, size: 54 });
  },
};

export const s34 = {
  sfx: [['creak', ['a', 0.4], 0.3], ['heartbeat', ['b', 0.6], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // sáng hôm sau: gương trơ ra, không còn vải
      const z = 1 + 0.06 * k.at('a', Math.max(1, k.cue('b') - k.cue('a')), 'linear');
      zoom(k, 960, 470, z, () => { vach(k, 0.1); dayTreo(k, 960, 470, 1.35); guong(k, 960, 470, 1.35, { dk: 0.05, glint: 0.7 }); });
      aim(k, 960);
      shade(k, 0.3, [{ x: 1250, y: 160, r: 900 }, { x: 960, y: 470, r: 520 }], { vig: 0.5 });
      tiaNang(k, [[1500, -100], [1700, -100], [1180, 1080], [880, 1080]], 0.1);
      return;
    }
    if (k.t < k.cue('c')) {
      // cận gối giữa: tấm vải gấp vuông vức nằm trên gối chim én
      const z = 1 + 0.08 * k.at('b', Math.max(1, k.cue('c') - k.cue('b')), 'linear');
      zoom(k, 960, 720, z, () => { chieu(k, 0.25); goiEn(k, 960, 830, 3, { dent: 0.25 }); vaiGap(k, 960, 724, 2); });
      aim(k, 960);
      shade(k, 0.34, [{ x: 960, y: 700, r: 720 }, { x: 1300, y: 180, r: 700 }], { vig: 0.55 });
      return;
    }
    if (k.t < k.cue('q')) {
      // mẹ hỏi cả nhà, rồi quay lại đứng nhìn tấm gương
      const turn = k.t > split(k, 'c', 'q', 0.45);
      up(k, () => {
        buongBa(k, { time: 'dawn', lamp: false });
        ch(k, 560, 905, 320, { ...ME_TANG, view: 'side', flip: turn, face: turn ? 'sad' : 'blank', arms: CHEST, talk: turn ? 0 : 0.45 });
        ch(k, 800, 905, 330, { ...TOI_19T, view: 'side', flip: true, face: 'blank', arms: 'down' });
      });
      sh(k, 0.32, [{ x: 1090, y: 280, r: 900 }, { x: 460, y: 500, r: 560 }], { vig: 0.5 });
      return;
    }
    mat(k, ME_TANG, { view: 'side', flip: true, face: 'sad', talk: after(k, 'q') ? 0.45 : 0, tears: 0.35, bg: '#16110c' });
    quote(k, 'Thôi, để ông bà nhìn nhau.', 'q', { color: AMBER, size: 60 });
  },
};

export const s35 = {
  sfx: [['wind', ['c', 0.5], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      // đám tang xong, cả nhà ngồi bàn trước bàn thờ (ảnh ông + ảnh bà mới)
      const meTalk = k.t > split(k, 'a', 'b', 0.55);
      up(k, () => {
        nha(k, { time: 'day', years: '1935 – 1983', incense: true, chong: true });
        anhBa(k, 1080, 420, 0.62);
        ch(k, 610, 900, 320, { ...BO_T, view: 'side', action: 'sit', face: 'sad', arms: CHEST, talk: meTalk ? 0 : 0.4 });
        ch(k, 795, 900, 300, { ...ME_TANG, view: 'side', flip: true, action: 'sit', face: 'sad', arms: CHEST, talk: meTalk ? 0.45 : 0 });
        ch(k, 965, 900, 310, { ...TOI_19T, view: 'side', flip: true, action: 'sit', face: 'blank', arms: CHEST });
      });
      sh(k, 0.3, [{ x: 930, y: 420, r: 1000, warm: 0.5 }], { vig: 0.5 });
      return;
    }
    if (k.t < k.cue('c')) {
      // ông Thìn chống gậy sang, chỉ ra đồi cát
      const w = k.at('b', Math.max(0.6, k.cue('q') - k.cue('b') - 0.3), 'linear'), x = k.lerp(720, 950, w), walking = w < 1, dir = walking ? 1 : -1;
      langBien(k, { time: 'day', boats: false });
      ch(k, 1150, 925, 320, { ...ME_TANG, view: 'side', flip: true, face: 'sad', arms: CHEST });
      ch(k, 1290, 925, 330, { ...TOI_19T, view: 'side', flip: true, face: 'blank', arms: 'down' });
      ch(k, x, 925, 340, { ...THIN_06, view: 'side', flip: !walking, action: walking ? 'walk' : 'stand', face: walking ? 'calm' : 'sad', arms: walking ? 'down' : POINT, talk: after(k, 'q') ? 0.5 : 0 });
      gay(k, x, 925, 340, dir);
      ngay(k, 0.2);
      quote(k, 'Đắp cạnh mộ gió. Để ông bà nằm cạnh nhau.', 'q', { color: AMBER, size: 56 });
      return;
    }
    // bây giờ: trên đồi phi lao hai nấm mộ cạnh nhau. Ánh sáng lần lượt dừng ở mộ bà rồi mộ gió.
    const m1 = split(k, 'c', 'end', 0.43), m2 = split(k, 'c', 'end', 0.65);
    const fBa = k.at(m1, 1.2, 'inOut') * (1 - k.at(m2, 1.2, 'inOut')), fOng = k.at(m2, 1.2, 'inOut');
    const z = 1.3 + 0.06 * k.at('c', Math.max(1, k.d - k.cue('c')), 'linear'), zx = (x) => 960 + (x - 960) * z, zy = (y) => 905 + (y - 905) * z;
    zoom(k, 960, 905, z, () => {
      doiPhiLao(k, { time: 'dusk', wind: 0.4, trees: [[300, 800, 0.95], [560, 770, 0.6], [700, 790, 0.8], [1250, 785, 0.8], [1420, 770, 0.6], [1620, 805, 1.05]] });
      moGio(k, 780, 905, 0.92, { huong: 3, burn: 0.3, dk: 0.15 });
      moBa(k, 1140, 905, 0.92, { huong: 3, burn: 0.2, dk: 0.15 });
    });
    shade(k, 0.45, [{ x: 1500, y: 420, r: 1300, warm: 0.6 }, { x: 960, y: zy(780), r: 560 }, { x: zx(1140), y: zy(790), r: 230 + 180 * fBa, warm: fBa }, { x: zx(780), y: zy(790), r: 230 + 180 * fOng, warm: fOng }], { vig: 0.55 });
  },
};

// =====================================================================================
// CHƯƠNG 7 — NGƯỜI TREO GƯƠNG
// =====================================================================================
export const s36 = {
  sfx: [['wind', 'a', 0.25], ['drip', ['c', 2.5], 0.3]],
  // khung cố định: {a} hai người trước nhà · {b} lia từ tấm gương sang giường · {c} cận gương
  vx: (k) => (k.t < k.cue('b') ? 1150 : k.t < k.cue('c') ? k.lerp(450, 1300, k.at(split(k, 'b', 'c', 0.42), 2.6, 'inOut')) : 960),
  draw(k) {
    if (k.t < k.cue('b')) {
      // năm 2026: nhà bà vẫn còn, con trai ông Thìn trông nom
      langBien(k, { time: 'day' }); nhaCu(k);
      ch(k, 1060, 925, 340, { ...TOI_LON, view: 'side', face: 'calm', arms: 'down' });
      ch(k, 1250, 925, 340, { ...CON_THIN, view: 'side', flip: true, face: 'calm', arms: 'down' });
      ngay(k, 0.2);
      if (k.t < k.cue('a', 3)) chapter(k, 7, 'Người Treo Gương');
      tag(k, 'NĂM 2026', k.cue('a', 3));
      return;
    }
    if (k.t < k.cue('c')) {
      // buồng bà: tấm gương vẫn treo chỗ cũ, giường có gối chim én ở chỗ giữa
      buongBa(k, { time: 'day', lamp: false, goi2: true });
      shade(k, 0.3, [{ x: 1090, y: 280, r: 900 }, { x: 600, y: 500, r: 700 }], { vig: 0.5 });
      tiaNang(k, [[1000, 200], [1180, 200], [1500, 900], [1150, 900]], 0.08);
      dust(k, 1060, 220, 360, 640, 22, 0.5);
      tag(k, 'NĂM 2026', 0);
      return;
    }
    // sáng mùa bão: mặt gương mờ hơi nước, đúng chỗ ngang tầm một người nằm
    const f = 0.15 + 0.75 * k.at(split(k, 'c', 'end', 0.35), 2.8, 'inOut');
    vach(k, 0.3); dayTreo(k, 960, 480, 1.5);
    guong(k, 960, 480, 1.5, { dk: 0.2, fog: f, inside: (kk) => phanChieu(kk, { two: true, drops: f }) });
    aim(k, 960);
    shade(k, 0.5, [{ x: 960, y: 520, r: 620 }, { x: 1300, y: 160, r: 600 }], { vig: 0.55 });
  },
};

export const s37 = {
  sfx: [['knock', ['a', 1], 0.35], ['knock', ['a', 1.45], 0.3]],
  draw(k) {
    const scold = k.t > split(k, 'a', 'b', 0.55);
    if (k.t < k.cue('b')) {
      // năm tôi cưới vợ: tôi treo tấm gương đối diện giường cưới; mẹ mắng
      up(k, () => {
        phongCuoi(k);
        ch(k, 822, 905, 340, { ...TOI_LON, view: 'side', flip: true, face: 'calm', arms: TREO });
        ch(k, 1110, 905, 320, { ...ME_GIA, view: 'side', flip: true, face: scold ? 'angry' : 'calm', arms: scold ? 'point' : 'down', talk: scold ? 0.55 : 0 });
      });
      sh(k, 0.22, [{ x: 960, y: 400, r: 1400 }], { vig: 0.45 });
      return;
    }
    const m1 = split(k, 'c', 'end', 0.3), m2 = split(k, 'c', 'end', 0.62);
    if (k.t < k.cue('c')) {
      // tôi cười: "Treo đấy để sáng nào mở mắt, con cũng thấy mặt vợ con."
      up(k, () => {
        phongCuoi(k);
        ch(k, 870, 905, 340, { ...TOI_LON, view: 'side', face: 'happy', arms: 'down', talk: after(k, 'q') ? 0.5 : 0 });
        ch(k, 1090, 905, 320, { ...ME_GIA, view: 'side', flip: true, face: 'shock', arms: 'chest' });
        ch(k, 1300, PC.bed.y - 30, 300, { ...VO, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'chest' });
      });
      sh(k, 0.22, [{ x: 960, y: 400, r: 1400 }], { vig: 0.45 });
      quote(k, 'Treo đấy để sáng nào mở mắt, con cũng thấy mặt vợ con.', 'q', { color: AMBER, size: 54 });
      return;
    }
    if (k.t < m1) { mat(k, VO, { face: 'calm', tilt: 10, look: -0.7, bg: '#201a16' }); return; }
    if (k.t < m2) { mat(k, ME_GIA, { view: 'side', flip: true, face: 'sad', tears: 0.3, bg: '#201a16' }); return; }
    // mẹ quay đi lau nước mắt
    up(k, () => zoom(k, 1000, 760, 1.45, () => {
      phongCuoi(k);
      ch(k, 870, 905, 340, { ...TOI_LON, view: 'side', face: 'calm', arms: 'down' });
      ch(k, 1110, 905, 320, { ...ME_GIA, view: 'side', face: 'cry', arms: 'cover', tears: 0.7 });
    }));
    sh(k, 0.26, [{ x: 1000, y: 500, r: 1300 }], { vig: 0.5 });
  },
};

// Kết: cận tấm gương 2026 → trong gương bà nằm quay ra phía gương (kỷ niệm, ấm) → đêm bão năm ấy, chỗ giữa có gối chim én, máy quay đẩy chậm.
export const s38 = {
  sfx: [['wind', 'a', 0.25], ['thunder', ['c', 1.4], 0.35]],
  vx: (k) => (k.t < k.cue('b') ? 960 : k.t < k.cue('c') ? 1000 : 900),
  draw(k) {
    if (k.t < k.cue('b')) {
      const z = 1 + 0.07 * k.at('a', Math.max(1, k.cue('b') - k.cue('a')), 'linear');
      zoom(k, 960, 480, z, () => { vach(k, 0.45); dayTreo(k, 960, 480, 1.4); guong(k, 960, 480, 1.4, { dk: 0.25, inside: (kk) => phanChieu(kk, { two: true }) }); });
      aim(k, 960);
      shade(k, 0.6, [{ x: 960, y: 480, r: 580 }, { x: 1300, y: 200, r: 500 }], { vig: 0.6 });
      return;
    }
    if (k.t < k.cue('c')) {
      const z = 1.05 + 0.12 * k.at('b', Math.max(1, k.cue('c') - k.cue('b')), 'linear');
      zoom(k, 960, 640, z, () => guongNhin(k, { baFace: 'calm', toi: false, lamp: true }));
      shade(k, 0.5, [{ x: 640, y: 600, r: 700, warm: 1, flicker: 1 }, { x: 960, y: 640, r: 640 }], { vig: 0.55 });
      return;
    }
    // đêm bão năm ấy: bà quay vào vách, chỗ giữa chỉ có cái gối; chớp một lần; cuối cảnh trời rạng
    const u = k.t - k.cue('c', 1.4), fl = u > 0 && u < 0.7 ? 1 - u / 0.7 : 0;
    const z = 1 + 0.3 * k.at('c', Math.max(1, k.d - k.cue('c')), 'linear'), dawn = k.at(k.cue('end', -1.5), 3.5, 'inOut');
    zoom(k, 900, 700, z, () => guongNhin(k, { toi: false, lamp: false, flash: fl, goi: { dent: 0.45 } }));
    shade(k, 0.74 - 0.2 * dawn, [{ x: 900, y: 620, r: 640 }, { x: 760, y: 720, r: 300 + 200 * dawn, warm: dawn }], { vig: 0.6 });
    k.flash(k.cue('c', 1.4), 0.6, '220,235,255');
    quote(k, 'Đêm ấy, ông đã nói nốt câu gì?', k.cue('end', -1.2), { color: COLD, size: 60 });
  },
};

// =====================================================================================
// POSTER TẬP SAU (khung 1120×600 góc (400, 200)) & MỜI ĐĂNG KÝ
// =====================================================================================
// Đứa trẻ lạ ngồi xổm, quay lưng, mờ (không mặt). (x, y) chân, cao ~170·s.
function treLa(k, x, y, s = 1, a = 0.5) {
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a; ctx.filter = 'blur(1.5px)'; ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#3a3a40', 2, () => ctx.ellipse(0, -24, 52, 26, 0, 0, TAU));
  P(ctx, '#8a8478', 2.5, () => { ctx.moveTo(-40, -30); ctx.quadraticCurveTo(-46, -96, -24, -112); ctx.lineTo(24, -112); ctx.quadraticCurveTo(46, -96, 40, -30); ctx.closePath(); });
  P(ctx, '#d0a880', 2, () => ctx.ellipse(-36, -116, 6, 9, 0, 0, TAU)); P(ctx, '#d0a880', 2, () => ctx.ellipse(36, -116, 6, 9, 0, 0, TAU));
  P(ctx, '#2a2420', 2.5, () => ctx.arc(0, -140, 36, 0, TAU));
  ctx.restore();
}
// Rằm tháng Bảy: mâm cúng cô hồn ngoài ngõ (cháo trắng, bỏng, tiền vàng, nến), đứa trẻ lạ ngồi xổm ăn bát cháo.
export function artNext(k) {
  const { ctx } = k;
  const g = ctx.createLinearGradient(0, 200, 0, 560); g.addColorStop(0, '#141a2a'); g.addColorStop(1, '#4a3e48'); ctx.fillStyle = g; ctx.fillRect(380, 180, 1160, 640);
  P(ctx, '#ece0c0', 0, () => ctx.arc(880, 285, 36, 0, TAU));
  // bụi tre sau tường
  ctx.strokeStyle = '#1e2620'; ctx.lineWidth = 8; for (let i = 0; i < 9; i++) { const x = 1220 + i * 36; ctx.beginPath(); ctx.moveTo(x, 470); ctx.quadraticCurveTo(x + 10, 340, x + 40 + i * 4, 230); ctx.stroke(); }
  ctx.fillStyle = '#1e2a22'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(1220 + R(k, i + 3600) * 320, 230 + R(k, i + 3601) * 220, 40, 12, 0.4, 0, TAU); ctx.fill(); }
  // tường gạch ngõ + cổng
  P(ctx, '#5e4a3c', 3, () => ctx.rect(380, 440, 840, 300));
  ctx.strokeStyle = 'rgba(30,20,14,0.5)'; ctx.lineWidth = 2; for (let y = 470; y < 740; y += 30) { ctx.beginPath(); ctx.moveTo(380, y); ctx.lineTo(1220, y); ctx.stroke(); for (let x = 380 + ((y / 30) % 2) * 34; x < 1220; x += 68) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 30); ctx.stroke(); } }
  P(ctx, '#3e2c20', 3, () => { ctx.moveTo(370, 446); ctx.lineTo(400, 420); ctx.lineTo(1200, 420); ctx.lineTo(1230, 446); ctx.closePath(); });
  P(ctx, '#120c08', 3, () => ctx.rect(500, 500, 150, 240));
  // mặt ngõ
  P(ctx, '#4e4034', 0, () => ctx.rect(380, 740, 1160, 80));
  // mâm cúng trên chiếc bàn thấp
  P(ctx, '#5a3a24', 3, () => ctx.rect(740, 660, 440, 18)); for (const lx of [756, 1150]) P(ctx, '#4a2e1c', 2.5, () => ctx.rect(lx, 678, 14, 70));
  for (const bx of [800, 870, 940]) { P(ctx, '#d8d4c8', 2.5, () => { ctx.moveTo(bx - 28, 640); ctx.quadraticCurveTo(bx - 26, 662, bx, 662); ctx.quadraticCurveTo(bx + 26, 662, bx + 28, 640); ctx.closePath(); }); P(ctx, '#f6f2e8', 1.5, () => ctx.ellipse(bx, 640, 28, 7, 0, 0, TAU)); }
  P(ctx, '#c8c0b0', 2, () => ctx.ellipse(1030, 656, 52, 10, 0, 0, TAU));
  ctx.fillStyle = '#f0e2b0'; for (let i = 0; i < 40; i++) { const a = R(k, i + 3620) * TAU, r = Math.sqrt(R(k, i + 3621)) * 36; ctx.beginPath(); ctx.arc(1030 + Math.cos(a) * r, 646 - Math.abs(Math.sin(a)) * r * 0.4 - (36 - r) * 0.5, 4, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 5; i++) P(ctx, i % 2 ? '#d8a830' : '#e8c048', 1.5, () => ctx.rect(1090 + i * 2, 652 - i * 6, 60, 6));
  for (const cx of [768, 1160]) { P(ctx, '#e8dcc8', 2, () => ctx.rect(cx - 6, 612, 12, 48)); P(ctx, '#ffb347', 0, () => ctx.ellipse(cx, 600 + Math.sin(T(k) * 9 + cx) * 1.5, 6, 12, 0, 0, TAU)); }
  P(ctx, '#8a7a5a', 2, () => ctx.rect(1000, 610, 26, 26)); ctx.strokeStyle = '#a8342a'; ctx.lineWidth = 3; for (const dx of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(1013 + dx, 612); ctx.lineTo(1013 + dx * 1.6, 560); ctx.stroke(); }
  // đứa trẻ lạ
  treLa(k, 1235, 800, 1.1, 0.58);
  k.darkness(0.58, [{ x: 990, y: 640, r: 480, warm: 1, flicker: 1 }, { x: 880, y: 285, r: 170 }]);
}

// Tấm gương khung chim én treo trên vách + gối thêu chim én đặt dưới, ánh đèn dầu (dưới dòng tên kênh, quanh (960, 960)).
export function artSub(k) {
  const { ctx } = k, x = 960, gy = 935;
  const wg = ctx.createLinearGradient(0, 790, 0, 880); wg.addColorStop(0, 'rgba(90,68,48,0)'); wg.addColorStop(1, 'rgba(90,68,48,0.85)');
  ctx.fillStyle = wg; ctx.fillRect(x - 420, 790, 840, 330);
  ctx.strokeStyle = 'rgba(60,44,28,0.6)'; ctx.lineWidth = 4; for (let xx = x - 420; xx < x + 420; xx += 70) { ctx.beginPath(); ctx.moveTo(xx, 860); ctx.lineTo(xx + 3, 1110); ctx.stroke(); }
  P(ctx, '#3e2c1e', 0, () => ctx.rect(x - 420, 1090, 840, 30));
  dayTreo(k, x, gy, 0.48);
  guong(k, x, gy, 0.48, { dk: 0.15, glint: 0.5, inside: (kk) => phanChieu(kk, {}) });
  goiEn(k, x - 30, 1094, 0.72);
  oil(k, x + 200, 1094, 0.6);
  // ánh đèn ấm + tối dần ra mép
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(x + 200, 1040, 4, x + 200, 1040, 300); lg.addColorStop(0, 'rgba(255,180,90,0.32)'); lg.addColorStop(1, 'rgba(255,180,90,0)'); ctx.fillStyle = lg; ctx.fillRect(x - 200, 760, 700, 440); ctx.restore();
  // viền tối hình elip: mép vách/sàn chìm hẳn vào nền của cảnh mời đăng ký
  ctx.save(); ctx.translate(x + 30, 965); ctx.scale(1, 0.6);
  const vg = ctx.createRadialGradient(0, 0, 0, 0, 0, 430); vg.addColorStop(0.45, 'rgba(7,8,12,0)'); vg.addColorStop(0.7, 'rgba(7,8,12,0.35)'); vg.addColorStop(0.95, 'rgba(7,8,12,1)');
  ctx.fillStyle = vg; ctx.fillRect(-700, -700, 1400, 1400); ctx.restore();
  const bg = ctx.createLinearGradient(0, 1096, 0, 1124); bg.addColorStop(0, 'rgba(7,8,12,0)'); bg.addColorStop(1, 'rgba(7,8,12,1)'); ctx.fillStyle = bg; ctx.fillRect(x - 520, 1096, 1040, 60);
}
