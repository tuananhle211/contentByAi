// Nhân Gian Chưa Kể · Short 2 của tập 168 (Ảnh Ba Người): "Người gọi tên Lụa".
// Một bà cụ lạ đứng ở cổng, gọi mẹ tôi bằng một cái tên cả phố chưa từng nghe; mẹ (cả đời bảo mồ côi) buông rổ rau đứng dậy
// → mẹ không kể quê, không biết bơi, chưa ngồi đò, rằm tháng Sáu đi một mình về gấu quần ướt → tôi tìm thấy ảnh cũ dưới đáy hòm,
// con dấu hiệu ảnh Thái Bình, giấu mẹ gửi thư → hai tuần sau "Lụa ơi", cả phố không ai tên Lụa, mẹ tên Thu → mẹ quỳ giữa đường
// "Con lạy bác. Con xin bác." → câu cuối vòng về câu đầu. 10 giây đầu không tên người/địa danh (cả lời lẫn chữ trên hình).
// KHÔNG lộ đò lật, cuốn sổ ông Cát, ai cứu ai. Không cảnh cuối: meta.related.
import { AMBER, COLD, PAPER, shade, vframe, vline } from '/channel/nhan-gian.js';
import { sepia, doll } from '/channel/nhan-gian-doll.js';
import { ME, BO, TOI, NHAN, ch, after, zoom, anhBa, anhSau, hom, nhaPho, song, doNgang } from '/videos/168-anh-ba-nguoi-day-hom/chung.js';

const TAU = Math.PI * 2, LINE = '#2c1f17';
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
function dkc(c, d) { if (!d) return c; const n = parseInt(c.slice(1), 16), f = 1 - d; return `rgb(${Math.round((n >> 16) * f)},${Math.round(((n >> 8) & 255) * f)},${Math.round((n & 255) * f)})`; }
const lerp = (a, b, t) => a + (b - a) * t;
// Máy quay đẩy chậm suốt cảnh (chống đứng hình): phóng quanh (cx, cy) từ s0 lên s0·(1+amt).
const push = (k, cx, cy, fn, amt = 0.07, s0 = 1) => zoom(k, cx, cy, s0 * (1 + amt * Math.min(1, k.t / Math.max(1, k.d))), fn);
const cam = (k, cx, cy, s0, amt, fn) => vframe(k, cx, () => push(k, cx, cy, fn, amt, s0));
// Chữ lớn hai dòng (màu từng dòng riêng).
const v2 = (k, l1, l2, cue, o = {}) => { const sz = o.size ?? 96, s2 = o.size2 ?? sz; vline(k, l1, 262, cue, { size: sz, color: o.c1 ?? PAPER }); vline(k, l2, 262 + (sz + s2) * 0.56, cue, { size: s2, color: o.c2 ?? AMBER }); };

const LAI_DO = { kind: 'man', skin: '#b88c68', hair: 'short', hairColor: '#1e1610', top: '#6a6a4a', topStyle: 'tee', sleeve: 'short', pants: '#3a3a2e', roll: true, shoes: '#b88c68', hat: 'non', hatColor: '#a8986a' };

// ---------- phố năm 2005 ----------
// Dãy nhà ống bên kia đường (chân nhà ở y = base): cửa xếp tầng trệt, ban công lan can sắt, bồn nước / ăng-ten trên mái.
function phoDoiDien(k, x0, x1, base, d = 0) {
  const { ctx } = k, cols = ['#d8c8a0', '#c4ccbc', '#dcc0ac', '#cfc3ab', '#b9c3c6', '#d6b89a'];
  for (let x = x0, i = 0; x < x1; i++) {
    const w = 170 + Math.round(k.rand(300 + i) * 60), n = k.rand(320 + i) > 0.45 ? 2 : 1, h = 110 + 130 * n + 24, top = base - h;
    P(ctx, dkc(cols[i % cols.length], d), 3, () => ctx.rect(x, top, w, h));
    P(ctx, dkc('#5e6266', d), 2.5, () => ctx.rect(x + 16, base - 96, w - 32, 96));
    ctx.strokeStyle = dkc('#45494d', d); ctx.lineWidth = 2; for (let xx = x + 24; xx < x + w - 18; xx += 12) { ctx.beginPath(); ctx.moveTo(xx, base - 96); ctx.lineTo(xx, base); ctx.stroke(); }
    for (let f = 1; f <= n; f++) {
      const fy = base - 110 - 130 * (f - 1), wy = fy - 112;
      P(ctx, dkc('#5e6e78', d), 2.5, () => ctx.rect(x + 28, wy, w - 56, 74));
      ctx.strokeStyle = dkc('#33373b', d); ctx.lineWidth = 2; for (let xx = x + 38; xx < x + w - 30; xx += 14) { ctx.beginPath(); ctx.moveTo(xx, wy); ctx.lineTo(xx, wy + 74); ctx.stroke(); }
      P(ctx, dkc('#b8b0a0', d), 2.5, () => ctx.rect(x - 6, fy - 10, w + 12, 12));
      ctx.strokeStyle = dkc('#4a4e54', d); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 6, fy - 46); ctx.lineTo(x + w + 6, fy - 46); ctx.stroke();
      for (let xx = x; xx <= x + w; xx += 16) { ctx.beginPath(); ctx.moveTo(xx, fy - 46); ctx.lineTo(xx, fy - 10); ctx.stroke(); }
    }
    if (k.rand(340 + i) > 0.5) P(ctx, dkc('#c4c8cc', d), 2.5, () => ctx.roundRect(x + w * 0.55, top - 44, 58, 44, 12));
    else { const ax = x + w * 0.3; ctx.strokeStyle = dkc('#2a2a2a', d); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ax, top); ctx.lineTo(ax, top - 84); ctx.stroke(); for (let j = 0; j < 4; j++) { const hw = 34 - j * 6, yy = top - 80 + j * 14; ctx.beginPath(); ctx.moveTo(ax - hw, yy); ctx.lineTo(ax + hw, yy); ctx.stroke(); } }
    x += w + 8;
  }
}
function dayDien(k, y0, d = 0) { const { ctx } = k; ctx.strokeStyle = dkc('#2a2622', d); ctx.lineWidth = 2.5; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-300, y0 + i * 18); ctx.quadraticCurveTo(960, y0 + 70 + i * 22, 2220, y0 + i * 14); ctx.stroke(); } }
function troi(k, night) { const { ctx, W } = k, g = ctx.createLinearGradient(0, -300, 0, 760); if (night) { g.addColorStop(0, '#0a0d16'); g.addColorStop(1, '#262c3c'); } else { g.addColorStop(0, '#b4c4cc'); g.addColorStop(1, '#e6e0d0'); } ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1100); }
function trang(k, x, y, r = 50) { const { ctx } = k; const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 3.2); g.addColorStop(0, 'rgba(255,240,200,0.35)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, TAU); ctx.fill(); P(ctx, '#f4ead0', 0, () => ctx.arc(x, y, r, 0, TAU)); ctx.fillStyle = 'rgba(200,190,160,0.35)'; for (const [a, b, c] of [[-0.3, -0.2, 0.22], [0.25, 0.15, 0.16], [-0.05, 0.35, 0.12]]) { ctx.beginPath(); ctx.arc(x + a * r, y + b * r, c * r, 0, TAU); ctx.fill(); } }
// Cổng sắt thấp ngang vai: song đứng đầu mũi giáo, ba thanh ngang, then giữa.
function songCong(ctx, gl, gr, top, bot, col = '#3e4248') {
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'butt';
  ctx.lineWidth = 7; for (const yy of [top, top + 56, bot - 6]) { ctx.beginPath(); ctx.moveTo(gl, yy); ctx.lineTo(gr, yy); ctx.stroke(); }
  ctx.lineWidth = 5; for (let x = gl + 12; x < gr - 6; x += 24) { ctx.beginPath(); ctx.moveTo(x, top - 16); ctx.lineTo(x, bot); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 6, top - 13); ctx.lineTo(x, top - 28); ctx.lineTo(x + 6, top - 13); ctx.fill(); }
  ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo((gl + gr) / 2, top - 6); ctx.lineTo((gl + gr) / 2, bot); ctx.stroke();
  ctx.restore();
}

// Nhìn từ trong sân ra cổng (trưa): bên kia đường là dãy nhà ống; người đứng ngoài cổng vẽ trong fn (song cổng phủ lên).
const CT = { gate: 960, gw: 220, top: 738, foot: 892 };
function congTruoc(k, o = {}, fn) {
  const { ctx, W, H } = k, gl = CT.gate - CT.gw, gr = CT.gate + CT.gw;
  troi(k, false);
  dayDien(k, 110);
  phoDoiDien(k, -250, W + 280, 664);
  P(ctx, '#a8a090', 0, () => ctx.rect(-300, 664, W + 600, 20));
  P(ctx, '#7c766a', 0, () => ctx.rect(-300, 684, W + 600, 240));
  if (fn) fn();
  for (const [a, b] of [[-300, gl - 52], [gr + 52, W + 300]]) { P(ctx, '#c8bca8', 3, () => ctx.rect(a, 722, b - a, 186)); P(ctx, '#b0a490', 3, () => ctx.rect(a - 6, 710, b - a + 12, 16)); ctx.fillStyle = 'rgba(80,90,60,0.25)'; for (let i = 0; i < 6; i++) { const xx = a + k.rand(i + (a > 0 ? 70 : 60)) * (b - a); ctx.beginPath(); ctx.ellipse(xx, 892, 50, 16, 0, Math.PI, TAU); ctx.fill(); } }
  for (const px of [gl - 52, gr + 2]) { P(ctx, '#cfc4b0', 3, () => ctx.rect(px, 612, 50, 296)); P(ctx, '#b0a490', 3, () => ctx.rect(px - 8, 598, 66, 18)); }
  if (!o.open) songCong(ctx, gl, gr, CT.top, 906);
  P(ctx, '#a8a298', 0, () => ctx.rect(-300, 906, W + 600, H + 300));
  ctx.strokeStyle = 'rgba(80,74,64,0.45)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(420, 960); ctx.lineTo(520, 1000); ctx.lineTo(600, 990); ctx.moveTo(1300, 1010); ctx.lineTo(1380, 970); ctx.lineTo(1480, 985); ctx.stroke();
  // chậu cây, đôi dép
  P(ctx, '#9a4a32', 3, () => { ctx.moveTo(560, 1000); ctx.lineTo(660, 1000); ctx.lineTo(645, 1070); ctx.lineTo(575, 1070); ctx.closePath(); });
  for (let i = 0; i < 7; i++) P(ctx, i % 2 ? '#4a6a3a' : '#5a7a44', 2, () => ctx.ellipse(610 + (i - 3) * 18, 960 - (i % 3) * 18, 16, 40, (i - 3) * 0.3, 0, TAU));
  for (const dx of [0, 34]) P(ctx, '#3a4a5a', 2, () => ctx.ellipse(1290 + dx, 1030, 15, 34, 0.1, 0, TAU));
}

// Sân nhà nhìn ngang (dàn cảnh 2D): nhà bên trái (hiên, cửa xếp, cửa sổ), ống khói nhà máy dệt sau mái, tường rào + cổng sắt
// bên phải, phố bên kia đường sau tường. fn: người đứng ngoài cổng (song cổng phủ lên). o.open: cổng mở.
const SP = { gate: 1270, gw: 150, top: 738, ground: 905, seat: 740 };
function sanPho(k, o = {}, fn) {
  const { ctx, W, H } = k, gl = SP.gate - SP.gw, gr = SP.gate + SP.gw;
  troi(k, false);
  P(ctx, '#8a6a5a', 2, () => ctx.rect(150, 90, 66, 320)); ctx.fillStyle = '#c8c0b8'; for (let i = 0; i < 4; i++) { ctx.globalAlpha = 0.5 - i * 0.1; ctx.beginPath(); ctx.ellipse(190 + i * 30 + ((k.gt ?? 0) * 6) % 30, 70 - i * 40, 50 + i * 14, 26 + i * 6, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  dayDien(k, 150);
  phoDoiDien(k, 960, W + 300, 704);
  P(ctx, '#7c766a', 0, () => ctx.rect(940, 704, W + 400, 200));
  if (fn) fn();
  // nhà
  P(ctx, '#e0d4b8', 3.5, () => ctx.rect(-300, 380, 1300, 470));
  P(ctx, '#7a4c3a', 3.5, () => { ctx.moveTo(-320, 392); ctx.lineTo(-200, 300); ctx.lineTo(940, 300); ctx.lineTo(1040, 392); ctx.closePath(); });
  P(ctx, '#6a7a8a', 3, () => ctx.rect(300, 540, 280, 310)); ctx.strokeStyle = '#4a5a6a'; ctx.lineWidth = 3; for (let x = 330; x < 580; x += 34) { ctx.beginPath(); ctx.moveTo(x, 540); ctx.lineTo(x, 850); ctx.stroke(); }
  P(ctx, '#8a9aa8', 3, () => ctx.rect(690, 540, 220, 160)); ctx.strokeStyle = '#4a5a6a'; for (let x = 720; x < 910; x += 32) { ctx.beginPath(); ctx.moveTo(x, 540); ctx.lineTo(x, 700); ctx.stroke(); }
  P(ctx, '#b0a080', 3, () => ctx.rect(-300, 850, 1320, 26));
  P(ctx, '#a8a298', 0, () => ctx.rect(-300, 876, W + 600, H + 300));
  // tường rào + cổng
  for (const [a, b] of [[1010, gl - 44], [gr + 44, W + 300]]) { P(ctx, '#c8bca8', 3, () => ctx.rect(a, 722, b - a, 168)); P(ctx, '#b0a490', 3, () => ctx.rect(a - 6, 710, b - a + 12, 16)); }
  for (const px of [gl - 44, gr]) { P(ctx, '#cfc4b0', 3, () => ctx.rect(px, 620, 44, 270)); P(ctx, '#b0a490', 3, () => ctx.rect(px - 7, 606, 58, 16)); }
  if (o.open) { for (const [a, b] of [[gl, gl + 46], [gr - 46, gr]]) { P(ctx, 'rgba(62,66,72,0.85)', 2, () => ctx.rect(a, CT.top - 10, b - a, 170)); } }
  else songCong(ctx, gl, gr, SP.top, 890);
  ctx.strokeStyle = 'rgba(80,74,64,0.4)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(200, 980); ctx.lineTo(300, 1010); ctx.moveTo(1500, 990); ctx.lineTo(1600, 1020); ctx.stroke();
}

// Rổ rau muống. (x, y) đáy rổ, s cỡ. o.rot nghiêng, o.spill 0..1 rau đổ ra phía trước.
function roRau(k, x, y, s = 1, o = {}) {
  const { ctx } = k, sp = o.spill ?? 0;
  if (sp > 0) { ctx.save(); ctx.globalAlpha *= sp; for (let i = 0; i < 9; i++) { const lx = x + (20 + k.rand(i + 80) * 90) * s, ly = y - 3 * s + k.rand(i + 90) * 10 * s; P(ctx, i % 2 ? '#4a7a32' : '#5e8e3e', 1.5, () => ctx.ellipse(lx, ly, 16 * s, 5 * s, (k.rand(i + 95) - 0.5) * 1.2, 0, TAU)); } ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  if (sp < 1) for (let i = 0; i < 7; i++) P(ctx, i % 2 ? '#4a7a32' : '#5e8e3e', 1.5, () => ctx.ellipse(-30 + i * 10, -34 - (i % 3) * 5, 14, 6, (i - 3) * 0.35, 0, TAU));
  P(ctx, '#b8935a', 2.5, () => { ctx.moveTo(-44, -30); ctx.quadraticCurveTo(-40, 2, 0, 2); ctx.quadraticCurveTo(40, 2, 44, -30); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(90,60,30,0.6)'; ctx.lineWidth = 1.5; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 12, -30); ctx.lineTo(i * 9, 0); ctx.stroke(); } for (const yy of [-20, -10]) { ctx.beginPath(); ctx.moveTo(-42, yy); ctx.quadraticCurveTo(0, yy + 8, 42, yy); ctx.stroke(); }
  P(ctx, '#a07a44', 2.5, () => ctx.ellipse(0, -30, 44, 7, 0, 0, TAU));
  ctx.restore();
}
// Ngồi ghế con (nhìn nghiêng, quay phải), chân co ra trước. y = mặt đất. Trả info của doll().
function ngoiGhe(k, x, y, h, pr, o = {}) {
  const { ctx } = k, s = h / 90;
  P(ctx, '#8a5a3a', 2, () => ctx.rect(x - 12 * s, y - 12 * s, 22 * s, 3.5 * s));
  for (const lx of [-11, 6]) P(ctx, '#6a4028', 2, () => ctx.rect(x + lx * s, y - 8.5 * s, 3 * s, 8.5 * s));
  const hip = [x + 4 * s, y - 14 * s], knee = [x + 15 * s, y - 15 * s], foot = [x + 16 * s, y - 2 * s];
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...knee); ctx.lineTo(...foot);
  ctx.strokeStyle = LINE; ctx.lineWidth = 10 * s; ctx.stroke(); ctx.strokeStyle = pr.pants ?? '#3a3430'; ctx.lineWidth = 7.6 * s; ctx.stroke();
  P(ctx, pr.shoes ?? '#3a2a20', 1.5, () => ctx.ellipse(foot[0] + 2 * s, foot[1] + 1.2 * s, 5 * s, 2.4 * s, 0, 0, TAU));
  return doll(k, x - 2 * s, y - 12 * s, h, { ...pr, view: 'side', action: 'sit', shadow: false, ...o });
}
// Người đi với ống quần ướt sũng đến gối: vẽ lại phần dưới bằng màu quần sẫm; nước nhỏ giọt, vệt chân ướt phía sau.
function quanUot(k, x, y, h, pr, o = {}) {
  const { ctx } = k, dir = o.flip ? -1 : 1, t = k.gt ?? 0;
  for (let j = 1; j <= 6; j++) { const fx = x - dir * (j * 46 + (j % 2) * 10), fy = y + 4 + (j % 2) * 6, a = 0.5 - j * 0.06; ctx.fillStyle = `rgba(20,24,34,${a})`; ctx.beginPath(); ctx.ellipse(fx, fy, 16, 5.5, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = `rgba(230,220,190,${a * 0.8})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(fx, fy - 1, 12, 3, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
  ctx.fillStyle = 'rgba(20,24,34,0.4)'; ctx.beginPath(); ctx.ellipse(x, y + 3, h * 0.16, 7, 0, 0, TAU); ctx.fill();
  const info = doll(k, x, y, h, { ...pr, ...o });
  ctx.save(); ctx.beginPath(); ctx.rect(x - h * 0.3, y - h * 0.165, h * 0.6, h * 0.165 + 10); ctx.clip();
  doll(k, x, y, h, { ...pr, ...o, pants: '#101218', shoes: '#241c16', shadow: false, vw: 0 });
  ctx.strokeStyle = 'rgba(200,220,240,0.35)'; ctx.lineWidth = 2; for (let j = 0; j < 3; j++) { const sx = x + (j - 1) * h * 0.035; ctx.beginPath(); ctx.moveTo(sx, y - h * 0.15); ctx.lineTo(sx + 1, y - h * 0.04); ctx.stroke(); }
  ctx.restore();
  for (let j = 0; j < 5; j++) { const ph = (t * 1.3 + j * 0.23) % 1; ctx.fillStyle = `rgba(170,200,230,${0.85 * (1 - ph)})`; ctx.beginPath(); ctx.ellipse(x + (j - 2) * h * 0.025, y - h * 0.01 + ph * 22, 2.6, 4.2, 0, 0, TAU); ctx.fill(); }
  return info;
}
// Đèn đường cao áp (cột bên phải, bóng chụp chĩa trái).
function denDuong(k, x, y) { const { ctx } = k; ctx.strokeStyle = '#2a2a2e'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, 540); ctx.quadraticCurveTo(x, 500, x - 60, 500); ctx.stroke(); P(ctx, '#3a3a40', 2, () => ctx.ellipse(x - 70, 506, 26, 10, 0, 0, TAU)); P(ctx, '#ffe6a8', 0, () => ctx.ellipse(x - 70, 514, 16, 6, 0, 0, TAU)); }
function denSang(k, x, y, r, a = 1) { const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,214,140,${0.4 * a})`); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); }

// Trong nhà, tường treo toàn ảnh hai người.
function trongNha(k) {
  const { ctx, W, H } = k;
  P(ctx, '#cbbd9c', 0, () => ctx.rect(-300, -300, W + 600, 1100));
  ctx.fillStyle = 'rgba(120,100,70,0.16)'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(k.rand(i + 200) * W, 200 + k.rand(i + 210) * 500, 120, 60, 0, 0, TAU); ctx.fill(); }
  P(ctx, '#7a5a3e', 0, () => ctx.rect(-300, 800, W + 600, H + 300));
  P(ctx, '#5a4030', 0, () => ctx.rect(-300, 790, W + 600, 14));
  for (const [fx, fy, a, b] of [[640, 430, BO, ME], [860, 330, ME, TOI], [600, 640, BO, TOI]]) {
    ctx.save(); ctx.translate(fx, fy); ctx.rotate((fx % 7 - 3) * 0.008);
    P(ctx, '#4a3424', 4, () => ctx.rect(-80, -100, 160, 200)); P(ctx, '#d8d0bc', 0, () => ctx.rect(-68, -88, 136, 176));
    ctx.beginPath(); ctx.rect(-68, -88, 136, 176); ctx.clip(); ctx.fillStyle = '#b8b0a0'; ctx.fillRect(-68, -88, 136, 176);
    doll(k, -30, 110, 190, { ...a, view: 'front', face: 'happy', shadow: false, vw: 0 }); doll(k, 32, 110, a === BO && b === TOI ? 150 : 175, { ...b, view: 'front', face: 'happy', shadow: false, vw: 0 });
    ctx.restore();
  }
}
// Buồng ban đêm, bóng đèn treo, hòm gỗ mở.
function buongHom(k) {
  const { ctx, W, H } = k;
  P(ctx, '#6a5a46', 0, () => ctx.rect(-300, -300, W + 600, 1170));
  P(ctx, '#4a3a2a', 0, () => ctx.rect(-300, 870, W + 600, H + 300));
  ctx.strokeStyle = '#2a2018'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(960, -300); ctx.lineTo(960, 230); ctx.stroke();
  P(ctx, '#fff0c0', 2, () => ctx.ellipse(960, 254, 20, 26, 0, 0, TAU));
  hom(k, 1200, 905, 0.95, { open: 0.6 });
}
// Mặt bàn nhìn từ trên: lá thư đang viết, bản phô tô tấm ảnh, phong bì đề địa chỉ hiệu ảnh. p 0..1 chữ hiện dần.
function banViet(k, p) {
  const { ctx, W, H } = k;
  P(ctx, '#6a4a32', 0, () => ctx.rect(-300, -300, W + 600, H + 600));
  ctx.strokeStyle = 'rgba(40,24,14,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(-300, 40 + i * 80); ctx.bezierCurveTo(500, 60 + i * 80, 1200, 20 + i * 80, 2220, 50 + i * 80); ctx.stroke(); }
  // bản phô tô (xám, đậm nhạt loang)
  ctx.save(); ctx.translate(1200, 420); ctx.rotate(0.12); ctx.filter = 'grayscale(1) contrast(1.6) brightness(1.05)';
  anhBa(k, 0, 0, 0.62, { fresh: true, stain: 1, rot: 0 }); ctx.filter = 'none'; ctx.fillStyle = 'rgba(120,120,120,0.12)'; ctx.fillRect(-170, -130, 340, 260); ctx.restore();
  // lá thư
  ctx.save(); ctx.translate(800, 560); ctx.rotate(-0.05);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8; P(ctx, '#f2ecdc', 0, () => ctx.rect(-260, -330, 520, 660)); ctx.restore();
  ctx.strokeStyle = 'rgba(90,120,170,0.45)'; ctx.lineWidth = 2; for (let yy = -260; yy < 320; yy += 54) { ctx.beginPath(); ctx.moveTo(-240, yy); ctx.lineTo(240, yy); ctx.stroke(); }
  const L = ['Kính gửi hiệu ảnh Ánh Hồng,', 'cháu xin hỏi, có ai còn nhớ', 'ba cô gái chụp ảnh ở hiệu', 'ngày rằm tháng Sáu năm 1985?'];
  ctx.fillStyle = 'rgba(30,36,90,0.92)'; ctx.font = 'italic 500 34px "Playfair Display"'; ctx.textAlign = 'left';
  let pen = [-220, -276];
  L.forEach((s, i) => { const u = Math.max(0, Math.min(1, p * L.length - i)); if (u <= 0) return; const w = ctx.measureText(s).width; ctx.save(); ctx.beginPath(); ctx.rect(-230, -330 + i * 54 + 40, w * u + 12, 60); ctx.clip(); ctx.fillText(s, -220, -268 + i * 54 + 54); ctx.restore(); pen = [-220 + w * u, -268 + i * 54 + 50]; });
  // bút bi ở đầu dòng đang viết
  ctx.save(); ctx.translate(pen[0] + 6, pen[1]); ctx.rotate(-0.9); P(ctx, '#2a4a8a', 2, () => ctx.roundRect(0, -6, 150, 12, 4)); P(ctx, '#d8d8d8', 1.5, () => { ctx.moveTo(0, -6); ctx.lineTo(-16, 0); ctx.lineTo(0, 6); ctx.closePath(); }); ctx.restore();
  ctx.restore();
  // phong bì
  ctx.save(); ctx.translate(1250, 800); ctx.rotate(0.06);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; P(ctx, '#e8dcc0', 0, () => ctx.rect(-230, -130, 460, 260)); ctx.restore();
  P(ctx, '#d0a050', 2, () => ctx.rect(140, -110, 70, 84)); ctx.strokeStyle = '#8a3a2a'; ctx.lineWidth = 2; ctx.strokeRect(148, -102, 54, 68);
  ctx.fillStyle = 'rgba(30,36,90,0.9)'; ctx.font = 'italic 600 30px "Playfair Display"'; ctx.textAlign = 'left';
  ctx.fillText('Kính gửi:', -200, -20); ctx.fillText('Hiệu ảnh Ánh Hồng', -150, 30); ctx.fillText('Thái Bình', -90, 80);
  ctx.restore();
}

// ---------- khung dùng lại ----------
// Bà cụ đứng ngoài cổng sắt (nhìn thẳng), tay cầm phong bì.
function baCu(k, x, y, h, o = {}) {
  const i = ch(k, x, y, h, { ...NHAN, view: 'front', arms: 'hold', face: o.face ?? 'sad', talk: o.talk ?? 0, tears: o.tears ?? 0, phase: 0.4 });
  const { ctx } = k, s = h / 88;
  ctx.save(); ctx.translate(x - 4 * s, y - 24 * s); ctx.rotate(-0.06); P(ctx, '#e4d8bc', 2.5, () => ctx.rect(-15 * s, -9 * s, 30 * s, 18 * s)); ctx.strokeStyle = 'rgba(90,70,50,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-15 * s, -9 * s); ctx.lineTo(0, 1 * s); ctx.lineTo(15 * s, -9 * s); ctx.stroke(); ctx.restore();
  return i;
}
function hook(k, s0 = 1.24, amt = 0.08, o = {}) {
  cam(k, 960, 720, s0, amt, () => {
    congTruoc(k, {}, () => baCu(k, CT.gate - 36, CT.foot, 372, o));
    shade(k, 0.3, [{ x: 940, y: 560, r: 720 }], { vig: 0.5 });
  });
}
function thumb(k) {
  hook(k, 1.3, 0);
  vline(k, 'CẢ PHỐ KHÔNG AI', 244, 0, { size: 84 });
  vline(k, 'TÊN LỤA…', 344, 0, { size: 84 });
  vline(k, 'BÀ GỌI AI?', 470, 0, { size: 128, color: AMBER });
}
// Sân nhà ban ngày: bà cụ đứng ngoài cổng (cỡ nhỏ hơn vì ở xa), fn vẽ người trong sân.
function san(k, cx, cy, s0, amt, fn, o = {}) {
  cam(k, cx, cy, s0, amt, () => {
    sanPho(k, o, () => baCu(k, SP.gate - 10, 896, 318, { face: o.baFace ?? 'calm', talk: o.baTalk ?? 0 }));
    fn();
    shade(k, 0.28, [{ x: 900, y: 560, r: 900 }], { vig: 0.45 });
  });
}
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.7); } });

const video = {
  meta: {
    title: 'Một bà cụ lạ đứng ở cổng, gọi mẹ tôi bằng một cái tên cả phố chưa từng nghe… #shorts',
    description: 'Một trưa chủ nhật, có một bà cụ lạ đứng ở cổng nhà tôi, gọi mẹ tôi bằng một cái tên cả phố chưa ai từng nghe. Mẹ tôi, người cả đời bảo mình mồ côi, buông rổ rau, đi ra cổng, rồi quỳ sụp xuống giữa đường.\n\nBản đầy đủ: Ảnh Ba Người | Tấm Ảnh Mẹ Tôi Giấu Dưới Đáy Hòm, trên kênh Nhân Gian Chưa Kể. Truyện hư cấu dựa trên điều kiêng chụp ảnh ba người trong dân gian Việt.',
    links: [['▶ Bản đầy đủ: Ảnh Ba Người', '168-anh-ba-nguoi-day-hom']],
    tags: ['bí mật của mẹ', 'người gọi tên', 'ảnh ba người', 'kiêng chụp ảnh ba người', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'tamlinh'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    lead: 0.15, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#05060a', privacy: 'private',
    related: '168-anh-ba-nguoi-day-hom',
  },
  thumbnail: thumb,
  scenes: [
    {
      // Hook: khung đầu là bà cụ ngoài cổng sắt, chữ to sẵn (p = 1). 10 giây đầu không tên người, không địa danh.
      say: '{a}Một bà cụ lạ đứng ở cổng nhà tôi, gọi mẹ tôi bằng một cái tên mà cả phố chưa ai từng nghe. {b}Vậy mà mẹ tôi, người cả đời bảo mình mồ côi, {c}buông rổ rau, đứng dậy.',
      sfx: [['wind', 'a', 0.25], ['stinger', 'c', 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) {
          hook(k, 1.24, 0.1, { talk: k.t > 1.6 && k.t < 4.6 ? 0.35 : 0 });
          v2(k, 'BÀ GỌI MẸ TÔI', 'BẰNG MỘT TÊN LẠ', -1, { size: 92 });
          return;
        }
        const dp = k.at('c', 0.45, 'in'), up = after(k, 'c', 0.55);
        san(k, 1000, 800, 1.12, 0.12, () => {
          const s = 330 / 90, x = SP.seat, y = 912;
          if (up) ch(k, x, y, 330, { ...ME, view: 'side', action: 'stand', arms: 'down', face: 'shock' });
          else ngoiGhe(k, x, y, 330, ME, { arms: 'hold', face: after(k, 'c') ? 'shock' : 'calm' });
          if (up) P(k.ctx, '#8a5a3a', 2, () => k.ctx.rect(x - 60, y - 44, 80, 13));
          roRau(k, lerp(x + 15 * s, x + 34 * s, dp), lerp(y - 15 * s, y, dp), 0.9, { rot: dp * 1.1, spill: dp });
        }, { baFace: 'calm' });
        v2(k, 'CẢ ĐỜI BẢO', 'MÌNH MỒ CÔI', 'b', { size: 104 });
      },
    },
    {
      say: '{a}Mẹ chưa bao giờ kể quê ở đâu. {b}Mẹ không biết bơi, cả đời chưa ngồi đò. {c}Rằm tháng Sáu nào, mẹ cũng đi một mình. {d}Tối mịt mới về, gấu quần ướt sũng.',
      sfx: [['wind', 'c', 0.25], ['drip', ['d', 0.6], 0.4], ['drip', ['d', 1.6], 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) {
          cam(k, 960, 700, 1.0, 0.1, () => {
            trongNha(k);
            ch(k, 1150, 1270, 760, { ...ME, view: 'front', arms: 'down', face: 'blank', look: -0.6 });
            shade(k, 0.42, [{ x: 1000, y: 600, r: 760 }], { vig: 0.55 });
          });
          v2(k, 'CHƯA BAO GIỜ KỂ', 'QUÊ Ở ĐÂU', 'a', { size: 100 });
          return;
        }
        if (k.t < k.cue('c')) {
          const turn = after(k, 'b', 1.6);
          cam(k, 680, 760, 1.1, 0.1, () => {
            song(k, { time: 'day', bank: true, wave: 0.12 });
            doNgang(k, 790, 820, 0.55, { load: true });
            ch(k, 980, 812, 220, { ...LAI_DO, view: 'side', flip: true, action: 'stand', arms: 'hold', face: 'calm', vw: 0 });
            k.ctx.strokeStyle = '#5a4030'; k.ctx.lineWidth = 6; k.ctx.beginPath(); k.ctx.moveTo(950, 640); k.ctx.lineTo(1010, 900); k.ctx.stroke();
            ch(k, 345, 762, 300, { ...ME, view: 'side', flip: turn, action: 'stand', arms: turn ? 'down' : 'chest', face: turn ? 'blank' : 'fear' });
            shade(k, 0.2, [{ x: 700, y: 500, r: 1000 }], { vig: 0.45 });
          });
          v2(k, 'CẢ ĐỜI', 'CHƯA NGỒI ĐÒ', 'b', { size: 108 });
          return;
        }
        if (k.t < k.cue('d')) {
          // toàn cảnh rộng: trăng rằm trên mái, mẹ đi một mình dọc phố lúc chạng vạng
          const p = k.at('c', k.cue('d') - k.cue('c'), 'linear'), x = lerp(1000, 1330, p);
          cam(k, 1180, 607, 0.8, 0.06, () => {
            nhaPho(k, { time: 'dusk' });
            trang(k, 1460, 236, 56);
            ch(k, x, 985, 300, { ...ME, pants: '#55555f', view: 'side', action: 'walk', arms: 'down', face: 'blank' });
            shade(k, 0.6, [{ x: 1460, y: 236, r: 300 }, { x: x, y: 860, r: 360 }], { vig: 0.5 });
          });
          vline(k, 'RẰM THÁNG SÁU', 300, 'c', { size: 108, color: AMBER });
          return;
        }
        // cận ống quần: đặt chân người ở ~80% khung (tránh dải tối mép dưới)
        const p = k.at('d', k.d - k.cue('d'), 'linear'), x = lerp(1520, 1320, p);
        cam(k, x - 30, 1321, 1.55, 0.06, () => {
          nhaPho(k, { time: 'night' });
          k.ctx.fillStyle = 'rgba(255,200,120,0.55)'; k.ctx.fillRect(822, 522, 216, 156);
          denDuong(k, 1640, 990);
          quanUot(k, x, 985, 300, { ...ME, pants: '#55555f' }, { view: 'side', flip: true, action: 'walk', arms: 'down', face: 'blank' });
          shade(k, 0.74, [{ x: 1560, y: 640, r: 560, warm: 1 }, { x: x, y: 930, r: 240, warm: 1 }, { x: 930, y: 600, r: 220, warm: 1 }], { vig: 0.5 });
          denSang(k, 1570, 520, 240, 0.8);
        });
        v2(k, 'GẤU QUẦN', 'ƯỚT SŨNG', 'd', { size: 110, c2: COLD });
      },
    },
    {
      say: '{a}Năm tôi mười bốn tuổi, dưới đáy hòm, tôi tìm thấy {p}một tấm ảnh cũ của mẹ. {b}Sau lưng có con dấu một hiệu ảnh ở Thái Bình. {c}Tôi giấu mẹ, gửi một lá thư theo địa chỉ ấy.',
      sfx: [['creak', 'a', 0.3], ['heartbeat', 'p', 0.3]],
      draw(k) {
        if (k.t < k.cue('p')) {
          cam(k, 1060, 1022, 1.3, 0.1, () => {
            buongHom(k);
            ch(k, 930, 905, 300, { ...TOI, view: 'side', action: 'kneel', arms: 'hold', face: 'calm', lean: 8 });
            shade(k, 0.72, [{ x: 960, y: 260, r: 760, warm: 1 }], { vig: 0.55 });
          });
          v2(k, 'NĂM TÔI 14 TUỔI,', 'DƯỚI ĐÁY HÒM', 'a', { size: 100 });
          return;
        }
        if (k.t < k.cue('b')) {
          cam(k, 960, 560, 1.32, 0.1, () => {
            k.ctx.fillStyle = '#2a1c12'; k.ctx.fillRect(-300, -300, 2520, 1680);
            k.ctx.strokeStyle = 'rgba(0,0,0,0.4)'; k.ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { k.ctx.beginPath(); k.ctx.moveTo(-300, 80 + i * 130); k.ctx.lineTo(2220, 80 + i * 130); k.ctx.stroke(); }
            anhBa(k, 960, 580, 1.45, { stain: 1, age: 0.8, rot: -0.04 });
            shade(k, 0.5, [{ x: 960, y: 560, r: 520, warm: 1 }], { vig: 0.5 });
          });
          v2(k, 'MỘT TẤM ẢNH CŨ', 'CỦA MẸ', 'p', { size: 104 });
          return;
        }
        if (k.t < k.cue('c')) {
          cam(k, 900, 470, 1.25, 0.16, () => {
            k.ctx.fillStyle = '#2a1c12'; k.ctx.fillRect(-300, -300, 2520, 1680);
            anhSau(k, 960, 580, 1.5, {});
            shade(k, 0.45, [{ x: 860, y: 450, r: 520, warm: 1 }], { vig: 0.5 });
          });
          v2(k, 'SAU LƯNG ẢNH:', 'CON DẤU HIỆU ẢNH', 'b', { size: 96 });
          return;
        }
        cam(k, 980, 600, 1.0, 0.08, () => {
          banViet(k, k.at('c', Math.max(1, k.d - k.cue('c') - 0.4), 'linear'));
          shade(k, 0.5, [{ x: 900, y: 560, r: 760, warm: 1 }], { vig: 0.5 });
        });
        v2(k, 'TÔI GIẤU MẸ', 'GỬI MỘT LÁ THƯ', 'c', { size: 104 });
      },
    },
    {
      // Nghỉ 0,8 giây sau "Lụa ơi" để tiếng gọi đọng lại.
      say: [{ text: '{a}Hai tuần sau, đúng trưa chủ nhật, bà cụ ấy đứng ở cổng, {g}giọng run run: {q}Lụa ơi.', pause: 0.8 }, '{b}Cả phố không ai tên Lụa. {t}Mẹ tôi tên Thu. {c}Vậy mà mẹ đi ra cổng, từng bước một.'],
      sfx: [['heartbeat', 'q', 0.35], ['stinger', 'b', 0.3]],
      draw(k) {
        if (k.t < k.cue('g')) {
          hook(k, 1.3, 0.1);
          v2(k, 'HAI TUẦN SAU,', 'TRƯA CHỦ NHẬT', 'a', { size: 104 });
          return;
        }
        if (k.t < k.cue('b')) {
          const tk = after(k, 'q') && !after(k, 'q', 0.8) ? 0.55 : 0;
          cam(k, 930, 640, 1.85, 0.1, () => {
            congTruoc(k, {}, () => baCu(k, CT.gate - 36, CT.foot, 372, { face: 'sad', talk: tk, tears: k.at('g', 1.2) * 0.5 }));
            shade(k, 0.3, [{ x: 940, y: 560, r: 720 }], { vig: 0.55 });
          });
          vline(k, '"LỤA ƠI…"', 320, 'q', { size: 150, color: COLD });
          return;
        }
        const x0 = SP.seat, s = 330 / 90, rx = x0 + 34 * s;
        if (k.t < k.cue('c')) {
          san(k, 1000, 800, 1.14, 0.1, () => {
            P(k.ctx, '#8a5a3a', 2, () => k.ctx.rect(x0 - 60, 912 - 44, 80, 13));
            roRau(k, rx, 912, 0.9, { rot: 1.1, spill: 1 });
            ch(k, x0, 912, 330, { ...ME, view: 'side', action: 'stand', arms: 'down', face: after(k, 't') ? 'blank' : 'shock' });
          });
          if (after(k, 't')) v2(k, 'MẸ TÔI', 'TÊN THU', 't', { size: 120, c2: COLD });
          else v2(k, 'CẢ PHỐ KHÔNG AI', 'TÊN LỤA', 'b', { size: 100, size2: 130 });
          return;
        }
        const p = k.at('c', Math.max(1, k.d - k.cue('c') - 0.3), 'linear'), x = lerp(x0, 1050, p);
        san(k, lerp(1000, 1120, p), 780, 1.12, 0.12, () => {
          P(k.ctx, '#8a5a3a', 2, () => k.ctx.rect(x0 - 60, 912 - 44, 80, 13));
          roRau(k, rx, 912, 0.9, { rot: 1.1, spill: 1 });
          ch(k, x, 912, 330, { ...ME, view: 'side', action: 'walk', arms: 'down', face: 'blank' });
        }, { baFace: 'sad' });
        v2(k, 'MẸ ĐI RA CỔNG,', 'TỪNG BƯỚC MỘT', 'c', { size: 100 });
      },
    },
    {
      // Nghỉ 0,6 giây sau "Con xin bác." trước câu vòng lặp.
      say: [{ text: '{a}Đến trước mặt bà cụ, {k}mẹ quỳ sụp xuống giữa đường: {q}Con lạy bác. Con xin bác.', pause: 0.6 }, '{b}Mười bốn năm làm con, tôi chưa từng biết mẹ tôi tên thật là gì, quê ở đâu.'],
      tail: 0.2,
      sfx: [['stinger', 'k', 0.4], ['heartbeat', 'b', 0.3]],
      draw(k) {
        const kn = after(k, 'k'), p = k.at('a', Math.max(0.5, k.cue('k') - k.cue('a')), 'linear'), mx = kn ? 1255 : lerp(1170, 1250, p);
        const scene = () => {
          nhaPho(k, { time: 'day', gateOpen: true });
          ch(k, 1140, 892, 262, { ...TOI, view: 'front', arms: 'chest', face: after(k, 'b') ? 'sad' : 'shock', tears: after(k, 'b') ? 0.4 : 0, vw: 0 });
          ch(k, mx, 975, 320, { ...ME, view: 'side', action: kn ? 'kneel' : 'walk', arms: kn ? 'chest' : 'down', lean: kn ? 12 : 0, face: kn ? 'cry' : 'blank', tears: after(k, 'q') ? 0.7 : 0, talk: after(k, 'q') && !after(k, 'b') ? 0.5 : 0 });
          ch(k, 1455, 975, 340, { ...NHAN, view: 'side', flip: true, action: 'stand', arms: 'chest', face: 'sad', tears: after(k, 'q') ? 0.5 : 0 });
          P(k.ctx, '#e4d8bc', 2.5, () => k.ctx.rect(1404, 838, 40, 30));
          shade(k, 0.26, [{ x: 1250, y: 600, r: 900 }], { vig: 0.45 });
        };
        // chân người ở ~84% khung (cy tính để mặt đường y 975 không rơi vào dải tối mép dưới)
        if (k.t < k.cue('q')) { cam(k, 1290, 1350, 1.2, 0.08, scene); v2(k, 'MẸ QUỲ SỤP', 'GIỮA ĐƯỜNG', 'k', { size: 108 }); return; }
        if (k.t < k.cue('b')) { cam(k, 1350, 1090, 1.65, 0.1, scene); v2(k, '"CON LẠY BÁC.', 'CON XIN BÁC."', 'q', { size: 100 }); return; }
        cam(k, 1180, 760, 1.6, 0.14, scene);
        v2(k, 'MẸ TÔI TÊN GÌ,', 'QUÊ Ở ĐÂU?', 'b', { size: 108, c2: COLD });
      },
    },
  ],
};
video.scenes = video.scenes.map(grain);
export default video;
