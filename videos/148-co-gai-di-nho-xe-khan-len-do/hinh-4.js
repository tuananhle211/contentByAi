// Hình chương 6 "Lời nhờ cuối cùng", chương 7 "Đêm Giáng sinh" + đoạn kết (s28–s39) — truyện 01 Chuyện Ma Phố Sương.
// Dùng chung: ./chung.js. Hồi ức 1977/1978 luôn qua taiHien (vẽ màu khăn đỏ / mimosa vàng SAU khi gọi).
// Không vẽ mặt "cô gái" 1997; hồi ức 1977 chỉ có bó hoa rơi, vạt áo len, bàn tay ông Tư nâng trong sương.
import {
  nguoi, bust, PAL, FONT, ONG_TU, KHUE, DANG, KHANH,
  BA_THUC, L, after, before, zoom, glow, lerp,
  ho, nha17, phongThuc, phongOngTu, THUC,
} from './chung.js';
import {
  phoDoc, PHO, banHienTai, grade, taiHien, fogBand, tag, quote, chuong,
  hoDem, HO, khanLen, mimosa, xeBong,
} from '/channel/pho-suong-canh.js';

// ---------- tiện ích riêng ----------
const RED = '#b3262a';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
// mốc thời gian ở phần f của đoạn giữa hai cue
const seg = (k, c1, c2, f) => k.cue(c1) + (k.cue(c2) - k.cue(c1)) * f;
// toạ độ sau zoom(cx, cy, s)
const zp = (cx, cy, s, x, y) => [cx + (x - cx) * s, cy + (y - cy) * s];
// Ông Tư năm 1977–1978 (48–49 tuổi): cùng preset, tóc còn đen muối tiêu.
const ONG_TU_77 = { ...ONG_TU, hairColor: '#5a5654', beardColor: '#56524e' };
const ONG_TU_KHAN = { ...ONG_TU, scarf: { color: RED } };

// Sương trôi trong khung cửa sổ phòng ông Tư (gọi trong fn của phongOngTu).
function winFog(k, a = 0.5, sp = 1) {
  const { ctx } = k, t = k.gt ?? k.t;
  ctx.save(); ctx.beginPath(); ctx.rect(1506, 266, 208, 268); ctx.clip();
  for (let i = 0; i < 10; i++) {
    const x = 1380 + ((t * 12 * sp * (0.6 + k.rand(i + 40) * 0.8) + k.rand(i + 41) * 460) % 460);
    const y = 290 + k.rand(i + 42) * 240, r = 70 + k.rand(i + 43) * 90;
    glow(ctx, x, y, r, `rgba(214,224,232,${a * (0.45 + k.rand(i + 44) * 0.55)})`);
  }
  ctx.restore();
  ctx.fillStyle = '#2a1c14'; ctx.fillRect(1604, 260, 12, 280);
}

// Hộp gỗ thông. (x, y) = giữa cạnh đáy mặt trước; w = bề ngang. o.open: nắp mở, lộ những chiếc khăn đỏ gấp.
function hopGo(k, x, y, w = 200, o = {}) {
  const { ctx } = k, h = w * 0.4, d = w * 0.1, dz = w * 0.22;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = w * 0.08; ctx.shadowOffsetY = w * 0.03;
  // mặt trên (nhìn chéo từ trên)
  const top = () => { ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x + w / 2, y - h); ctx.lineTo(x + w / 2 - d, y - h - dz); ctx.lineTo(x - w / 2 + d, y - h - dz); ctx.closePath(); };
  if (o.open) {
    // nắp dựng ngược ra sau
    ctx.fillStyle = '#7a5232'; ctx.beginPath(); ctx.moveTo(x - w / 2 + d, y - h - dz); ctx.lineTo(x + w / 2 - d, y - h - dz); ctx.lineTo(x + w / 2 - d * 0.6, y - h - dz - h * 1.05); ctx.lineTo(x - w / 2 + d * 0.6, y - h - dz - h * 1.05); ctx.closePath(); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(255,220,170,0.12)'; ctx.fillRect(x - w / 2 + d, y - h - dz - h * 1.0, w - 2 * d, h * 0.9);
    // lòng hộp đầy khăn đỏ gấp (hàng lớp như ngói)
    top(); ctx.fillStyle = '#3a2416'; ctx.fill();
    ctx.save(); top(); ctx.clip();
    const rows = 4, cols = 5;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (r === 0 && c === cols - 1) continue; // 19 chiếc
      const ty = y - h - dz + (r + 0.5) * (dz / rows), tx = x - w / 2 + d * (1 - (r + 0.5) / rows) + (c + 0.5) * ((w - 2 * d * (1 - (r + 0.5) / rows)) / cols);
      ctx.fillStyle = r % 2 ? '#a82226' : RED; ctx.beginPath(); ctx.roundRect(tx - w / cols * 0.46, ty - dz / rows * 0.5, w / cols * 0.92, dz / rows * 0.95, 3); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(tx - w / cols * 0.46, ty + dz / rows * 0.3, w / cols * 0.92, 1.5);
      ctx.fillStyle = '#efe6d2'; ctx.fillRect(tx + w / cols * 0.12, ty - dz / rows * 0.35, w / cols * 0.22, dz / rows * 0.4);
    }
    ctx.restore();
  } else {
    top(); ctx.fillStyle = '#b8895a'; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(90,60,30,0.35)'; ctx.lineWidth = 1.5; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + d * i / 4, y - h - dz * i / 4); ctx.lineTo(x + w / 2 - d * i / 4, y - h - dz * i / 4); ctx.stroke(); }
  }
  ctx.shadowColor = 'transparent';
  // mặt trước
  ctx.fillStyle = '#a87a4a'; ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.strokeStyle = 'rgba(90,55,25,0.4)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2, y - h + h * (0.2 + i * 0.22)); ctx.bezierCurveTo(x - w * 0.1, y - h + h * (0.14 + i * 0.22), x + w * 0.1, y - h + h * (0.3 + i * 0.22), x + w / 2, y - h + h * (0.2 + i * 0.22)); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x - w / 2, y - h, w, h * 0.12);
  ctx.fillStyle = '#c9a24a'; ctx.fillRect(x - w * 0.05, y - h, w * 0.1, h * 0.28);
  ctx.restore();
}

// Bàn tay kiểu hoạt hình phẳng. (x, y) = cổ tay, ngón hướng theo góc rot. o: skin, sleeve, flip, curl 0..1, old (nếp nhăn).
function banTay(k, x, y, s, rot, o = {}) {
  const { ctx } = k, skin = o.skin ?? ONG_TU.skin, ln = o.line ?? 'rgba(110,60,50,0.55)', curl = o.curl ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s * (o.flip ? -1 : 1));
  if (o.sleeve) { ctx.fillStyle = o.sleeve; ctx.beginPath(); ctx.roundRect(-170, -38, 150, 76, 16); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(-34, -38, 12, 76); }
  ctx.fillStyle = skin; ctx.strokeStyle = ln; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-26, -24); ctx.quadraticCurveTo(10, -32, 52, -30); ctx.lineTo(60, 28); ctx.quadraticCurveTo(10, 34, -26, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
  const lens = [38, 44, 41, 32];
  for (let i = 0; i < 4; i++) { const yy = -22 + i * 15, len = lens[i] * (1 - curl * 0.45); ctx.beginPath(); ctx.roundRect(50, yy - 7, len, 14, 7); ctx.fill(); ctx.stroke(); }
  ctx.save(); ctx.translate(26, -24); ctx.rotate(-0.75 + curl * 0.4); ctx.beginPath(); ctx.roundRect(0, -8, 42, 16, 8); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.fillStyle = 'rgba(70,40,70,0.16)'; ctx.beginPath(); ctx.moveTo(-26, 8); ctx.quadraticCurveTo(10, 14, 56, 10); ctx.lineTo(60, 28); ctx.quadraticCurveTo(10, 34, -26, 24); ctx.closePath(); ctx.fill();
  if (o.old !== false) { ctx.strokeStyle = 'rgba(110,60,50,0.35)'; ctx.lineWidth = 1.5; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(58 + (i % 2) * 2, -24 + i * 15); ctx.lineTo(58 + (i % 2) * 2, -18 + i * 15); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(0, -14); ctx.quadraticCurveTo(20, -18, 36, -12); ctx.stroke(); }
  ctx.restore();
}

// Bóng lưng một người ngồi (nhìn từ phía sau, ngược sáng đèn phía trước bên phải). (x, y) = mặt ghế; h = cao từ mặt ghế tới đỉnh đầu.
function lungNgoi(k, x, y, h, o = {}) {
  const { ctx } = k, u = h / 100, rim = 'rgba(255,214,150,0.6)';
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.lean ?? 0); ctx.scale(u, u);
  ctx.fillStyle = o.coat ?? '#22262c';
  ctx.beginPath(); ctx.moveTo(-32, 4); ctx.quadraticCurveTo(-36, -40, -27, -60); ctx.quadraticCurveTo(0, -70, 27, -60); ctx.quadraticCurveTo(36, -40, 32, 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = o.hair ?? '#b8b4ae'; ctx.beginPath(); ctx.ellipse(0, -80, 12.5, 14.5, 0, 0, Math.PI * 2); ctx.fill();
  if (o.bun) { ctx.beginPath(); ctx.arc(1, -74, 6.5, 0, Math.PI * 2); ctx.fill(); }
  if (o.scarf) {
    ctx.fillStyle = o.scarf; ctx.beginPath(); ctx.roundRect(-17, -69, 34, 11, 5); ctx.fill();
    ctx.beginPath(); ctx.moveTo(4, -62); ctx.lineTo(13, -62); ctx.lineTo(15, -30); ctx.lineTo(6, -31); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = rim; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(0, -80, 12.5, 14.5, 0, -1.3, 0.5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(27, -60); ctx.quadraticCurveTo(36, -40, 32, 0); ctx.stroke();
  ctx.restore();
}

// Bóng ông Tư ngồi sau xe (khớp toạ độ xeBong: cùng x, y, s, dir). Không tóc dài, đội mũ nồi.
function ongSauXe(k, x, y, s, dir = 1) {
  const { ctx } = k, col = '#1a2028';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(-124, -128); ctx.quadraticCurveTo(-134, -214, -96, -244); ctx.lineTo(-58, -240); ctx.quadraticCurveTo(-32, -196, -40, -128); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-112, -130); ctx.lineTo(-40, -125); ctx.lineTo(-60, -60); ctx.lineTo(-80, -58); ctx.fill();
  ctx.beginPath(); ctx.arc(-76, -268, 25, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-78, -288, 30, 10, -0.1, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,150,0.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(-76, -268, 25, -1.1, 0.7); ctx.stroke();
  ctx.restore();
}

// Tháp chuông nhà thờ con gà (vẽ đơn giản, bóng tối + cửa sổ sáng). (x, y) = chân tháp; h = cao tới con gà.
function thapChuong(k, x, y, h, o = {}) {
  const { ctx } = k, w = h * 0.2, col = o.color ?? '#1e2832';
  ctx.save(); ctx.fillStyle = col;
  // gian giữa bên phải
  ctx.beginPath(); ctx.moveTo(x + w / 2, y - h * 0.34); ctx.lineTo(x + w * 2.4, y - h * 0.34); ctx.lineTo(x + w * 2.8, y - h * 0.22); ctx.lineTo(x + w * 2.8, y); ctx.lineTo(x + w / 2, y); ctx.closePath(); ctx.fill();
  // thân tháp + chóp
  ctx.fillRect(x - w / 2, y - h * 0.74, w, h * 0.74);
  ctx.fillRect(x - w * 0.62, y - h * 0.76, w * 1.24, h * 0.03);
  ctx.beginPath(); ctx.moveTo(x - w * 0.55, y - h * 0.74); ctx.lineTo(x + w * 0.55, y - h * 0.74); ctx.lineTo(x, y - h * 0.95); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - 1.5, y - h, 3, h * 0.06);
  // con gà trên đỉnh
  ctx.beginPath(); ctx.ellipse(x, y - h - 6, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 6, y - h - 8); ctx.lineTo(x - 16, y - h - 20); ctx.lineTo(x - 12, y - h - 4); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 9, y - h - 12, 4, 0, Math.PI * 2); ctx.fill();
  // cửa sổ sáng
  const win = (cx, cy, ww, hh) => { ctx.beginPath(); ctx.moveTo(cx - ww / 2, cy + hh / 2); ctx.lineTo(cx - ww / 2, cy - hh / 2 + ww / 2); ctx.arc(cx, cy - hh / 2 + ww / 2, ww / 2, Math.PI, 0); ctx.lineTo(cx + ww / 2, cy + hh / 2); ctx.closePath(); ctx.fill(); };
  ctx.fillStyle = '#ffcf7a';
  win(x, y - h * 0.58, w * 0.34, h * 0.13);
  ctx.beginPath(); ctx.arc(x, y - h * 0.4, w * 0.16, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 3; i++) win(x + w * (1.1 + i * 0.55), y - h * 0.17, w * 0.2, h * 0.1);
  ctx.restore();
  glow(ctx, x, y - h * 0.55, h * 0.18, 'rgba(255,200,120,0.4)');
  glow(ctx, x + w * 1.65, y - h * 0.17, h * 0.2, 'rgba(255,200,120,0.3)');
}

// Cận mặt đường ven hồ: bó mimosa vương vãi (hồi ức — taiHien rồi tô vàng). Tự gọi grade + taiHien.
function matDuong(k, o = {}) {
  const t = k.t;
  zoom(k, 760, 1000, 2.4 + 0.012 * t, () => hoDem(k, { time: 'night' }));
  fogBand(k, 620, 0.5, '#c8d2d8', 3, 10); fogBand(k, 840, 0.35, '#c8d2d8', 8, 7);
  grade(k, 'night', [], { vig: 0.7 });
  taiHien(k, 1);
  const { ctx } = k;
  // giấy gói bó hoa (xám, hồi ức)
  ctx.save(); ctx.translate(1180, 880); ctx.rotate(0.35); ctx.fillStyle = '#9a948a'; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(170, -70); ctx.lineTo(190, 40); ctx.closePath(); ctx.fill(); ctx.restore();
  // cành + bông vàng rơi
  const spr = [[1080, 860, 1.0, 1.7], [760, 900, 0.85, -1.5], [1380, 820, 0.8, 1.35], [520, 830, 0.65, -1.2], [960, 760, 0.6, 1.9]];
  for (const [x, y, s, r] of spr) mimosa(k, x, y, s, { rot: r, n: 12 });
  for (let i = 0; i < 40; i++) { ctx.fillStyle = i % 3 ? '#f2c230' : '#e0a92a'; ctx.beginPath(); ctx.arc(380 + k.rand(i + 500) * 1200, 760 + k.rand(i + 501) * 200, 5 + k.rand(i + 502) * 4, 0, Math.PI * 2); ctx.fill(); }
  fogBand(k, 900, 0.22, '#c8d2d8', 11, 12);
  if (o.tag !== false) tag(k, 'HỒI ỨC · BỜ HỒ, ĐÊM 20/12/1977', 0);
}

// Cận ông Tư trong phòng ngủ (zoom vào phongOngTu).
function canOT(k, o = {}) {
  zoom(k, 800, 520, (o.z ?? 1.75) + 0.008 * k.t, () => phongOngTu(k, o, () => winFog(k, 0.45)));
}
// Phòng ông Tư rộng: Khuê ôm hộp đứng trước chăn, Đăng đứng bên cửa sổ.
function phongRong(k, o = {}) {
  phongOngTu(k, {
    ...o,
    front: (k) => {
      nguoi(k, 1080, 1110, 520, { ...KHUE, turn: -0.45, pose: 'hold', face: o.khue ?? 'sad', look: o.khueLook, light: L.lampR });
      hopGo(k, 1080, 860, 190, {});
    },
  }, () => {
    winFog(k, 0.45);
    nguoi(k, 1800, 1020, 470, { ...DANG, turn: -0.5, face: o.dang ?? 'sad', light: L.lamp });
  });
}

// Cận người trên nền phòng bà Thục (đêm) phóng to, mờ tối. front(k) vẽ đồ phía trước (trước grade).
function canThuc(k, P, o = {}, front) {
  zoom(k, o.fx ?? 1000, o.fy ?? 520, 1.7, () => phongThuc(k, { night: true }));
  k.ctx.fillStyle = 'rgba(8,10,14,0.45)'; k.ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
  bust(k, o.x ?? 960, o.y ?? 470, o.s ?? 470, { ...P, pose: o.pose ?? 'stand', face: o.face ?? 'calm', turn: o.turn ?? 0.25, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, tilt: o.tilt, light: o.light ?? L.lamp });
  if (front) front(k);
  grade(k, 'warm', [{ x: 300, y: 260, r: 420 }], { vig: 0.65 });
}

// Đêm 1997: bóng xe chở "cô gái" trong sương (không mặt, chỉ bóng mờ + khăn đỏ bay).
function xeDem(k, t0) {
  const x = 160 + (k.t - t0) * 150;
  ho(k, {}, () => {
    xeBong(k, x, 1005, 1.05, { passenger: 0.45, scarf: true });
    fogBand(k, 900, 0.5, '#b8c6cc', 5, 30); fogBand(k, 760, 0.4, '#b8c6cc', 9, 22);
  });
}

// Bờ hồ, zoom vào ghế đá. fn vẽ trong hệ toạ độ gốc (trước zoom). Ánh đèn được đặt đúng chỗ sau zoom.
function gheDa(k, s, fn, o = {}) {
  const cx = 1120, cy = o.cy ?? 780;
  zoom(k, cx, cy, s, () => { hoDem(k, { time: 'night' }); if (fn) fn(); fogBand(k, 880, o.fog ?? 0.4, '#b8c6cc', 4, 9); });
  const [lx, ly] = zp(cx, cy, s, HO.lamp.x, HO.lamp.y - 16);
  grade(k, 'night', [{ x: lx, y: ly, r: 300 * s, color: o.warm ? 'rgba(255,200,130,0.45)' : undefined }], { vig: 0.7 });
}

// ================== CHƯƠNG 6 ==================
export const s28 = {
  sfx: [['tick', 'a', 0.25]],
  draw(k) {
    if (before(k, 'b')) {
      const ta = k.cue('a'), u = k.t - ta;
      const look = u < 3 ? 0.35 : u < 6.5 ? 0.85 : 1, lookY = u < 3 ? 0.55 : u < 6.5 ? 0 : -0.45;
      phongRong(k, { face: 'sad', look, lookY, tilt: -6 });
      tag(k, 'TIỆM ĐỒNG HỒ · PHÒNG ÔNG TƯ · TỐI 22/12', 3.2);
      chuong(k, 6, 'Lời nhờ cuối cùng');
      return;
    }
    canOT(k, { face: 'sad', talk: before(k, 'end', -1.6) ? 0.55 : 0, tilt: -4, look: 0.2, lookY: 0.2 });
  },
};

export const s29 = {
  sfx: [['wind', 'a', 0.35], ['heartbeat', 'b', 0.4]],
  draw(k) {
    const { ctx } = k;
    if (before(k, 'b')) {
      if (k.t < seg(k, 'a', 'b', 0.55)) {
        // ông Tư đi bộ một mình trong sương dày
        const x = 180 + k.t * 42;
        ho(k, {}, () => {
          nguoi(k, x, HO.road + 10, 430, { ...ONG_TU_77, turn: 0.55, walk: x / 9, pose: 'pocket', face: 'calm', light: L.lampR });
          fogBand(k, 820, 0.55, '#c8d2d8', 2, 16); fogBand(k, 960, 0.5, '#c8d2d8', 7, 11); fogBand(k, 700, 0.45, '#c8d2d8', 12, 8);
        });
        taiHien(k, 1);
        tag(k, 'HỒI ỨC · BỜ HỒ, ĐÊM 20/12/1977', 0.3);
        return;
      }
      matDuong(k);
      return;
    }
    if (before(k, 'c')) {
      // vạt áo len trắng gần chân ghế đá, sương che gần hết
      const s = 2.2 + 0.02 * (k.t - k.cue('b'));
      zoom(k, 1000, 880, s, () => hoDem(k, { time: 'night' }));
      ctx.save(); ctx.translate(1060, 990);
      const p = new Path2D(); p.moveTo(0, 0); p.bezierCurveTo(80, -40, 260, -36, 520, -24); p.lineTo(560, 40); p.bezierCurveTo(300, 60, 120, 58, 20, 44); p.closePath();
      ctx.fillStyle = '#e9e2d4'; ctx.fill(p);
      ctx.save(); ctx.clip(p); ctx.strokeStyle = 'rgba(120,110,100,0.35)'; ctx.lineWidth = 2;
      for (let yy = -40; yy < 60; yy += 10) for (let xx = 0; xx < 560; xx += 14) { ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 7, yy + 7); ctx.lineTo(xx + 14, yy); ctx.stroke(); }
      ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, 26, 560, 20);
      ctx.restore(); ctx.restore();
      // sương dày phủ phía phải (không thấy gì thêm)
      const g = ctx.createLinearGradient(1180, 0, 1700, 0); g.addColorStop(0, 'rgba(190,204,212,0)'); g.addColorStop(1, 'rgba(190,204,212,0.97)');
      ctx.fillStyle = g; ctx.fillRect(1180, 0, 760, 1080);
      fogBand(k, 980, 0.6, '#c8d2d8', 4, 14); fogBand(k, 760, 0.5, '#c8d2d8', 6, 10);
      grade(k, 'night', [], { vig: 0.75 });
      taiHien(k, 1);
      mimosa(k, 820, 1000, 0.7, { rot: -1.45, n: 10 });
      return;
    }
    // ông Tư quỳ đỡ: cận mặt cúi nhìn xuống, hai bàn tay nâng trong sương
    zoom(k, 1120, 760, 1.6, () => hoDem(k, { time: 'night' }));
    ctx.fillStyle = 'rgba(8,10,14,0.5)'; ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
    bust(k, 960, 330 + Math.sin(k.t * 1.3) * 3, 340, { ...ONG_TU_77, pose: 'hold', face: 'sad', lookY: 1, look: -0.1, tilt: 9, turn: 0.1, tears: 0.45, light: L.lampR });
    fogBand(k, 980, 0.85, '#c8d2d8', 3, 12); fogBand(k, 1040, 0.8, '#c8d2d8', 9, 9);
    const g = ctx.createLinearGradient(0, 860, 0, 1080); g.addColorStop(0, 'rgba(196,208,214,0)'); g.addColorStop(1, 'rgba(196,208,214,0.9)'); ctx.fillStyle = g; ctx.fillRect(0, 860, k.W, 220);
    grade(k, 'night', [], { vig: 0.75 });
    taiHien(k, 1);
  },
};

export const s30 = {
  sfx: [['wind', 'c', 0.3]],
  draw(k) {
    if (before(k, 'b')) {
      zoom(k, 960, 600, 1.12, () => phongRong(k, { face: 'sad', talk: 0.5, look: 0.6, lookY: 0.2, khue: 'sad', dang: 'fear' }));
      return;
    }
    if (before(k, 'c')) {
      canOT(k, { face: 'sleep', talk: 0.35, tilt: -10, z: 1.9 });
      quote(k, '"Bác ơi, mẹ cháu đang đợi ở cổng. Bác bảo mẹ cháu vào nhà đi, trời lạnh lắm."', 'q', { color: PAL.cold, size: 46, until: 'c' });
      return;
    }
    matDuong(k, { tag: false });
    quote(k, 'Đó là câu cuối cùng.', 'c', { size: 54 });
  },
};

export const s31 = {
  sfx: [['wind', 'a', 0.3]],
  draw(k) {
    const { ctx } = k;
    if (before(k, 'b')) {
      // 1978: ông Tư cầm nén hương đến ghế đá; trên ghế có chiếc khăn đỏ mới đan
      const u = k.t, x = Math.min(800, 360 + u * 75), moving = x < 800;
      ho(k, {}, () => {
        nguoi(k, x, HO.road, 520, { ...ONG_TU_77, turn: moving ? 0.55 : 0.3, walk: moving ? x / 9 : undefined, pose: 'hold', face: 'sad', lookY: moving ? 0 : 0.5, light: L.lampR });
        const hx = x + 6, hy = HO.road - 520 * 0.6;
        ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 4, hy - 90); ctx.stroke();
        glow(ctx, hx + 4, hy - 92, 18, 'rgba(255,170,90,0.9)');
        ctx.strokeStyle = 'rgba(210,210,215,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i < 14; i++) ctx.lineTo(hx + 4 + Math.sin(k.t * 2 + i * 0.6) * 7, hy - 96 - i * 10); ctx.stroke();
        fogBand(k, 760, 0.5, '#c8d2d8', 3, 10); fogBand(k, 960, 0.4, '#c8d2d8', 8, 13);
      });
      taiHien(k, 1);
      khanLen(k, HO.bench.x + 20, 802, 0.75, { mode: 'folded', letter: false });
      tag(k, 'HỒI ỨC · ĐÊM 20/12/1978', 0.3);
      return;
    }
    if (before(k, 'c')) {
      // đầu kia bờ hồ: bóng bà Thục nhỏ đứng trong sương nhìn về chiếc ghế
      ho(k, {}, () => {
        nguoi(k, 250, 945, 250, { ...BA_THUC, turn: 0.6, face: 'sad', pose: 'stand', light: { ...L.lampR, rimA: 0.3 } });
        nguoi(k, 900, HO.road, 400, { ...ONG_TU_77, turn: -0.6, face: 'sad', pose: 'hold', light: L.lampR });
        fogBand(k, 900, 0.55, '#c8d2d8', 5, 7); fogBand(k, 760, 0.45, '#c8d2d8', 10, 6);
        ctx.fillStyle = 'rgba(190,204,212,0.28)'; ctx.fillRect(-50, 600, 560, 480);
      });
      taiHien(k, 1);
      khanLen(k, HO.bench.x + 20, 806, 0.6, { mode: 'folded', letter: false });
      return;
    }
    if (k.t < seg(k, 'c', 'end', 0.45)) { zoom(k, 960, 600, 1.08, () => phongRong(k, { face: 'sad', talk: 0.5, tears: 0.2, look: 0.9, lookY: -0.3, khue: 'sad', dang: 'sad' })); return; }
    canOT(k, { face: 'sad', talk: 0.5, tears: 0.4, tilt: -8, look: 0.4 });
  },
};

export const s32 = {
  sfx: [['tick', 'b', 0.3], ['tick', ['b', 1.2], 0.25], ['tick', ['b', 2.4], 0.25], ['tick', ['b', 3.6], 0.25]],
  draw(k) {
    const { ctx } = k;
    if (before(k, 'b')) {
      // hồi ức 1978: bàn tay ông Tư cầm chiếc khăn lên, đặt lại một cành mimosa
      const u = k.t - k.cue('a');
      zoom(k, 1120, 820, 2.4, () => hoDem(k, { time: 'night' }));
      fogBand(k, 700, 0.45, '#c8d2d8', 3, 9);
      grade(k, 'night', [], { vig: 0.7 });
      taiHien(k, 1);
      const lift = clamp((u - 2.0) / 1.4), place = clamp((u - 3.8) / 1.4), leave = clamp((u - 5.8) / 1.0);
      // khăn
      if (lift < 1) khanLen(k, 1070, 800 - lift * 700, 1.6, { mode: 'folded', rot: lift * 0.3, letter: 'H', year: 1978 });
      // cành mimosa đặt xuống
      if (place > 0) mimosa(k, lerp(720, 860, place), lerp(200, 815, place), 1.4, { rot: 1.5, n: 14 });
      // bàn tay (xám như hồi ức)
      const handIn = clamp((u - 0.8) / 1.2);
      if (u < 3.6) banTay(k, lerp(560, 860, handIn), lerp(260, 700, handIn) - lift * 700, 1.6, 0.85, { skin: '#a9a39d', sleeve: '#5a5a60', curl: lift > 0 ? 0.8 : 0.2 });
      else banTay(k, lerp(560, 700, place) - leave * 300, lerp(150, 650, place) - leave * 600, 1.6, 0.9, { skin: '#a9a39d', sleeve: '#5a5a60', curl: 0.6 });
      tag(k, 'HỒI ỨC · ĐÊM 20/12/1978', 0);
      return;
    }
    if (before(k, 'c')) {
      // năm này qua năm khác: cùng chiếc ghế, mỗi năm một cành mimosa
      const tb = k.cue('b'), pd = clamp((k.t - tb) / Math.max(1, k.cue('c') - tb - 0.4));
      const yr = Math.min(1996, 1979 + Math.floor(pd * 18));
      ho(k, {}, () => { fogBand(k, 760, 0.5, '#c8d2d8', 3, 90); fogBand(k, 920, 0.45, '#c8d2d8', 7, 130); });
      taiHien(k, 1);
      const i = yr - 1979;
      mimosa(k, HO.bench.x - 120 + k.rand(i + 300) * 160, 822, 0.65, { rot: 1.4 + (k.rand(i + 301) - 0.5) * 0.4, n: 12 });
      k.text(String(yr), 960, 250, { size: 150, font: FONT.serif, weight: 700, color: 'rgba(239,231,214,0.9)', outline: 'rgba(0,0,0,0.5)', outlineWidth: 8 });
      tag(k, 'ĐÊM 20/12 · MƯỜI CHÍN NĂM', 0);
      return;
    }
    canOT(k, { face: 'sad', talk: 0.5, tears: 0.3, tilt: -6, look: -0.2, lookY: 0.3 });
    quote(k, '"…bà ấy chỉ còn mỗi việc chờ con về."', k.cue('end', -3.2), { size: 50 });
  },
};

export const s33 = {
  sfx: [['creak', 'b', 0.3]],
  draw(k) {
    if (before(k, 'b')) {
      phongRong(k, { face: 'nervous', talk: 0.7, look: 0.7, lookY: 0.3, tilt: -2, khue: 'sad' });
      return;
    }
    if (before(k, 'c')) {
      // Khuê ngồi mép giường, nắm tay ông
      phongOngTu(k, {
        face: 'sad', look: 0.6, lookY: 0.4, tilt: -4,
        front: (k) => {
          bust(k, 1110, 560, 250, { ...KHUE, turn: -0.55, face: 'sad', lookY: 0.3, light: L.lampR });
          const sq = Math.sin(k.t * 2) * 2;
          banTay(k, 820, 800, 0.9, 0.15, { sleeve: '#7b7d86' });
          banTay(k, 1010, 772 + sq, 0.75, Math.PI - 0.2, { skin: KHUE.skin, sleeve: '#efe5cf', flip: true, old: false, curl: 0.5 });
        },
      }, () => winFog(k, 0.45));
      return;
    }
    // cận Khuê nói (qua vai ông Tư)
    zoom(k, 1050, 520, 1.55, () => phongOngTu(k, {
      face: 'blank', look: 0.7, lookY: 0.2,
      front: (k) => bust(k, 1180, 470, 330, { ...KHUE, turn: -0.5, face: 'sad', talk: 0.6, light: L.lampR }),
    }, () => winFog(k, 0.45)));
    quote(k, '"Có người đã quàng nó, về tận cổng nhà bà Thục."', k.cue('c', 2.6), { size: 50 });
  },
};

export const s34 = {
  sfx: [['heartbeat', 'a', 0.35]],
  draw(k) {
    const { ctx } = k;
    if (before(k, 'b')) {
      canOT(k, { face: k.t < k.cue('a', 1.8) ? 'shock' : 'blank', talk: after(k, 'b', -1.2) ? 0.5 : 0, tilt: -2, look: 0.5, z: 1.9 });
      return;
    }
    if (before(k, 'c')) {
      // đêm 20/12: ông sốt nằm, Khuê ngủ gật → (cùng lúc) bóng xe chở cô gái trong sương
      const tx = seg(k, 'b', 'c', 0.55), p = clamp((k.t - tx) / 1.4);
      if (p < 1) {
        phongOngTu(k, {
          dark: 0.78, face: 'sleep', tilt: -12, hour: 23.6,
          front: (k) => bust(k, 1110, 640 + Math.sin(k.t * 0.9) * 4, 230, { ...KHUE, face: 'sleep', tilt: 18, turn: -0.3, light: L.lampR }),
        }, () => winFog(k, 0.4));
        tag(k, 'ĐÊM 20/12/1997 · GÁC TIỆM ĐỒNG HỒ', k.cue('b', 0.4));
      }
      if (p > 0) {
        ctx.save(); ctx.globalAlpha = p;
        xeDem(k, tx);
        tag(k, 'CÙNG LÚC · BỜ HỒ, GẦN NỬA ĐÊM', tx + 0.6);
        ctx.restore();
      }
      return;
    }
    // cửa sổ phòng ông Tư: sương trôi chậm và trắng qua kính
    zoom(k, 1610, 400, 2.4 + 0.01 * (k.t - k.cue('c')), () => phongOngTu(k, { dark: 0.55 }, () => {
      winFog(k, 0.7, 0.6);
      ctx.fillStyle = 'rgba(230,238,245,0.5)'; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(1510 + k.rand(i + 200) * 200, 280 + k.rand(i + 201) * 250, 1 + k.rand(i + 202) * 1.6, 0, Math.PI * 2); ctx.fill(); }
    }));
  },
};

// ================== CHƯƠNG 7 + KẾT ==================
export const s35 = {
  sfx: [['chime', 'a', 0.3], ['chime', ['a', 2.6], 0.25], ['chime', ['a', 5.2], 0.2], ['creak', 'b', 0.35]],
  draw(k) {
    const { ctx } = k;
    if (before(k, 'b')) {
      const split = seg(k, 'a', 'b', 0.4);
      if (k.t < split) {
        // tháp chuông nhà thờ con gà, chuông ngân xuống thung lũng
        zoom(k, 820, 420, 1.45 + 0.01 * k.t, () => {
          phoDoc(k, { time: 'night' });
          thapChuong(k, 820, 600, 380);
          ctx.fillStyle = 'rgba(120,140,160,0.18)'; ctx.fillRect(700, 200, 320, 420);
          for (let j = 0; j < 3; j++) { const r = ((k.t * 60 + j * 90) % 270) + 20; ctx.strokeStyle = `rgba(255,220,160,${0.25 * (1 - r / 290)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(820, 300, r, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
          fogBand(k, 640, 0.45, '#9fb0b6', 4, 12);
        });
        grade(k, 'night', [{ x: 820, y: 300, r: 260 }]);
        tag(k, 'ĐÊM GIÁNG SINH · 24/12/1997', 3.2);
        chuong(k, 7, 'Đêm Giáng sinh');
        return;
      }
      // đoàn người lên dốc Mimosa: xe chở ông Tư, Khuê ôm hộp, Đăng cầm đèn pin đi trước
      const X = 260 + (k.t - split) * 30;
      phoDoc(k, { time: 'night' });
      thapChuong(k, 820, 600, 300);
      const xD = X + 430, xK = X + 270, gy = PHO.ground;
      xeBong(k, X, gy + 8, 0.85, { passenger: 0, dist: X });
      ongSauXe(k, X, gy + 8, 0.85, 1);
      nguoi(k, xK, gy + 4, 270, { ...KHUE, turn: 0.5, walk: xK / 9, pose: 'hold', face: 'calm', light: L.night });
      hopGo(k, xK + 4, gy + 4 - 270 * 0.577 + 22, 92, {});
      nguoi(k, xD, gy, 280, { ...DANG, turn: 0.5, walk: xD / 9, pose: 'hold', hold: 'flashlight', face: 'calm', light: L.night });
      // vệt đèn pin
      const bx = xD + 20, by = gy - 280 * 0.577;
      ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(bx, by, bx + 520, by + 60); g.addColorStop(0, 'rgba(255,236,190,0.55)'); g.addColorStop(1, 'rgba(255,236,190,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx, by - 4); ctx.lineTo(bx + 520, by - 70); ctx.lineTo(bx + 520, by + 150); ctx.closePath(); ctx.fill(); ctx.restore();
      fogBand(k, 980, 0.35, '#9fb0b6', 7, 20); fogBand(k, 700, 0.3, '#9fb0b6', 2, 14);
      k.darkness(0.4, [...PHO.lamps.map((l) => ({ x: l.x, y: l.y, r: 380, warm: 0.6 })), { x: bx + 320, y: by + 40, r: 240 }, { x: 820, y: 420, r: 160 }, { x: X + 100, y: gy - 120, r: 220 }], 'rgb(4,6,12)');
      grade(k, 'night', PHO.lamps.map((l) => ({ x: l.x, y: l.y, r: 260 })));
      tag(k, 'DỐC MIMOSA', split + 0.3);
      return;
    }
    const tb = k.cue('b');
    if (k.t < tb + 4.5) {
      // bà Thục mở cổng, đứng sững
      nha17(k, {}, () => {
        nguoi(k, 960, 1000, 520, { ...BA_THUC, turn: -0.15, pose: 'stand', face: k.t > tb + 1.4 ? 'shock' : 'calm', light: L.lampR });
        nguoi(k, 660, 1055, 610, { ...ONG_TU, turn: 0.5, pose: 'stand', face: 'sad', light: L.lampR });
        nguoi(k, 470, 1070, 470, { ...KHUE, turn: 0.45, pose: 'hold', face: 'sad', light: L.lampR });
        hopGo(k, 474, 1070 - 470 * 0.577 + 36, 160, {});
        nguoi(k, 300, 1075, 470, { ...DANG, turn: 0.45, pose: 'hold', hold: 'flashlight', face: 'calm', light: L.lampR });
        nguoi(k, 1460, 1060, 620, { ...KHANH, turn: -0.4, pose: 'stand', face: 'calm', light: L.lamp });
        k.darkness(0.5, [{ x: 540, y: 445, r: 180 }, { x: 1300, y: 445, r: 180 }, { x: 1420, y: 445, r: 160 }, { x: 970, y: 560, r: 320, warm: 0.6 }, { x: 1120, y: 470, r: 260, warm: 0.5 }], 'rgb(4,6,12)');
        ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(60,80,130,0.35)'; ctx.fillRect(-100, -100, k.W + 200, k.H + 200); ctx.restore();
      });
      tag(k, 'NHÀ SỐ 17 · DỐC MIMOSA', tb + 0.3);
      return;
    }
    // cận bà Thục: nhận ra ông
    canThuc(k, BA_THUC, { face: k.t < tb + 7 ? 'shock' : 'sad', tears: k.t < tb + 7 ? 0 : 0.3, turn: -0.3, look: -0.3, light: L.lampR, x: 1000, y: 460, s: 460, fx: 1300, fy: 600 });
  },
};

export const s36 = {
  sfx: [['creak', 'a', 0.3]],
  draw(k) {
    if (before(k, 'b')) {
      // cái hộp mở trên bàn, mười chín chiếc khăn đỏ, mọi người đứng quanh
      phongThuc(k, { night: true }, () => {
        nguoi(k, 560, 1000, 610, { ...KHANH, turn: 0.4, pose: 'stand', face: 'sad', light: L.lamp });
        nguoi(k, 830, 985, 590, { ...ONG_TU, turn: 0.45, pose: 'stand', face: 'sad', lookY: 0.4, light: L.lamp });
        nguoi(k, 1250, 990, 500, { ...BA_THUC, turn: -0.35, pose: 'stand', face: 'blank', lookY: 0.5, light: L.lamp });
        nguoi(k, 1530, 1000, 450, { ...KHUE, turn: -0.4, pose: 'stand', face: 'sad', light: L.lamp });
        nguoi(k, 1730, 1010, 450, { ...DANG, turn: -0.4, pose: 'stand', face: 'sad', light: L.lamp });
        hopGo(k, 1100, 762, 200, { open: true });
      });
      tag(k, 'NHÀ BÀ THỤC · ĐÊM GIÁNG SINH', 'a');
      return;
    }
    if (before(k, 'c')) {
      // bà Thục cầm chiếc khăn năm 1978, nhìn chữ H trắng
      canThuc(k, BA_THUC, { face: 'sad', pose: 'hold', lookY: 0.7, look: 0.3, turn: 0.15, tilt: 6, x: 780, y: 360, s: 320, fx: 1300, fy: 560, light: L.lamp }, (k) => {
        khanLen(k, 860, 905 + Math.sin(k.t * 1.2) * 3, 1.25, { mode: 'long', letter: 'H', year: 1978, rot: -0.03 });
        banTay(k, 560, 930, 0.7, -0.1, { skin: BA_THUC.skin, sleeve: '#6e2a34' });
        banTay(k, 1180, 920, 0.7, Math.PI + 0.1, { skin: BA_THUC.skin, sleeve: '#6e2a34', flip: true });
      });
      return;
    }
    canThuc(k, ONG_TU, { face: 'sad', talk: 0.5, tears: 0.35, turn: 0.3, tilt: -4, lookY: 0.2, light: L.lamp, fx: 900, fy: 600 });
    quote(k, '"Con bé bảo chị vào nhà đi. Trời lạnh lắm."', k.cue('c', 2.6), { color: PAL.cold, size: 50 });
  },
};

export const s37 = {
  draw(k) {
    const { ctx } = k;
    if (before(k, 'b')) {
      canThuc(k, BA_THUC, { face: 'cry', tears: clamp(0.4 + k.t / 4), turn: -0.25, tilt: 5, lookY: 0.4, x: 960, y: 470, s: 480, fx: 1300, fy: 560, light: L.lamp });
      return;
    }
    if (before(k, 'c')) {
      // hai đôi tay già nắm lấy nhau
      zoom(k, 1100, 760, 2.2, () => phongThuc(k, { night: true }));
      ctx.fillStyle = 'rgba(8,10,14,0.55)'; ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
      glow(ctx, 960, 560, 520, 'rgba(255,200,130,0.18)');
      // tay áo đi vào từ mép khung tới cổ tay (thuôn dần, cổ tay áo sẫm hơn)
      const tayAo = (col, x0, y0, x1, y1) => {
        const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a), w0 = 92, w1 = 66;
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x0 + nx * w0, y0 + ny * w0); ctx.lineTo(x1 + nx * w1, y1 + ny * w1); ctx.lineTo(x1 - nx * w1, y1 - ny * w1); ctx.lineTo(x0 - nx * w0, y0 - ny * w0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.moveTo(x0 - nx * w0, y0 - ny * w0); ctx.lineTo(x1 - nx * w1, y1 - ny * w1); ctx.lineTo(x1 - nx * w1 * 0.35, y1 - ny * w1 * 0.35); ctx.lineTo(x0 - nx * w0 * 0.35, y0 - ny * w0 * 0.35); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(x1 - Math.cos(a) * 24 + nx * w1, y1 - Math.sin(a) * 24 + ny * w1); ctx.lineTo(x1 - Math.cos(a) * 24 - nx * w1, y1 - Math.sin(a) * 24 - ny * w1); ctx.stroke();
      };
      const u = k.t - k.cue('b');
      const sq = Math.sin(u * 1.7), run = Math.sin(u * 11) * 1.3 + Math.sin(u * 17) * 0.8; // siết tay + run nhẹ
      const by = Math.sin(u * 0.8) * 4;
      const S = 2.2, OS = ONG_TU.skin, BS = BA_THUC.skin, GO = '#7b7d86', VA = '#6e2a34';
      // 1) bàn tay dưới của bà (đỡ từ dưới, nằm dưới tay ông)
      const b1 = [1040 + sq * 4, 792 + by];
      tayAo(VA, 2100, 960, b1[0] + 20, b1[1] + 10);
      banTay(k, b1[0], b1[1], S, Math.PI + 0.45, { skin: BS, flip: true, curl: 0.45 + 0.1 * sq });
      // 2) hai bàn tay ông chìa ra, đặt chồng sát nhau
      const o1 = [700 + run, 560 + by + run * 0.5], o2 = [716 + run * 0.8, 662 + by + run * 0.4];
      tayAo(GO, -180, 470, o1[0] - 16, o1[1] - 2);
      tayAo(GO, -180, 760, o2[0] - 16, o2[1] + 2);
      banTay(k, o2[0], o2[1], S, -0.04, { skin: OS, flip: true, curl: 0.15 });
      banTay(k, o1[0], o1[1], S, 0.1, { skin: OS, curl: 0.15 });
      // 3) bàn tay trên của bà úp trọn lên các ngón tay ông, siết nhẹ
      const b2 = [1005 + sq * 6, 500 + by + sq * 2];
      tayAo(VA, 2100, 330, b2[0] + 20, b2[1] - 10);
      banTay(k, b2[0], b2[1], S, Math.PI - 0.5 - 0.03 * sq, { skin: BS, curl: 0.5 + 0.12 * sq });
      grade(k, 'warm', [{ x: 960, y: 560, r: 420 }], { vig: 0.7 });
      quote(k, '"Hai mươi năm, tôi cứ sợ con tôi lạnh. Hoá ra có người giữ ấm cho nó hộ tôi."', 'q', { size: 46, y: 960 });
      return;
    }
    // bà quàng chiếc khăn thứ hai mươi lên cổ ông Tư
    const tc = k.cue('c'), p = clamp((k.t - tc - 2.6) / 1.0);
    zoom(k, 1000, 560, 1.25, () => phongThuc(k, { night: true }, () => {
      nguoi(k, 860, 990, 600, { ...(p >= 0.5 ? ONG_TU_KHAN : ONG_TU), turn: 0.4, pose: 'stand', face: 'sad', tears: 0.3, lookY: p > 0.5 ? 0.3 : 0, light: L.lamp });
      nguoi(k, 1130, 995, 520, { ...BA_THUC, turn: -0.45, pose: 'hold', face: p > 0.5 ? 'smile' : 'sad', tears: 0.4, talk: after(k, 'end', -2.4) ? 0.5 : 0, light: L.lamp });
      if (p < 1) { ctx.save(); ctx.globalAlpha *= 1 - p; khanLen(k, lerp(1125, 900, p), lerp(995 - 520 * 0.6, 990 - 600 * 0.84, p), 0.45, { mode: 'long', letter: 'H', year: 1997 }); ctx.restore(); }
    }));
  },
};

export const s38 = {
  sfx: [['wind', 'a', 0.25]],
  draw(k) {
    if (before(k, 'b')) {
      // những năm sau: hai ông bà ngồi trên ghế đá dưới cột đèn, nhìn từ phía sau
      const s = 1.5 + 0.01 * k.t;
      gheDa(k, s, () => {
        lungNgoi(k, 1060, 836, 122, { coat: '#2a2c34', hair: '#cfcac2', scarf: RED, lean: 0.04 });
        lungNgoi(k, 1180, 836, 108, { coat: '#3a2028', hair: '#bdb6ae', bun: true, scarf: '#d8cfc0', lean: -0.05 });
      }, { warm: true });
      tag(k, 'BỜ HỒ · ĐÊM 20/12 NHỮNG NĂM SAU', 'a');
      return;
    }
    if (before(k, 'c')) {
      // đi bộ về, chậm chậm, trong sương
      const u = k.t - k.cue('b'), x = 1180 - u * 22;
      ho(k, {}, () => {
        nguoi(k, x, HO.road - 20, 330, { ...ONG_TU_KHAN, turn: -0.55, walk: x / 9, pose: 'behind', light: L.lampR });
        nguoi(k, x + 110, HO.road - 18, 300, { ...BA_THUC, turn: -0.55, walk: x / 9 + 1.4, pose: 'stand', light: L.lampR });
        fogBand(k, 920, 0.5, '#c8d2d8', 6, 8); fogBand(k, 760, 0.45, '#c8d2d8', 2, 6);
      });
      return;
    }
    // Khuê cắm cành mimosa thứ hai mươi vào bình gốm
    const p = k.at(k.cue('c', 4), 2.0, 'inOut'), done = p >= 1;
    const hx = 1560 - 40, hy = 960 - 450 * 0.577;
    phongThuc(k, { fresh: done }, () => {
      nguoi(k, 1170, 980, 510, { ...BA_THUC, turn: 0.4, pose: 'stand', face: 'smile', tears: 0.2, light: L.lamp });
      nguoi(k, 1620, 962, 450, { ...KHUE, turn: -0.45, pose: 'hold', face: done ? 'smile' : 'calm', lookY: -0.2, light: L.lamp });
      if (!done) mimosa(k, lerp(hx, THUC.vase.x, p), lerp(hy, THUC.vase.y - 12, p), 0.75, { rot: lerp(-0.7, 0.05, p), n: 14 });
    });
    tag(k, 'NHÀ BÀ THỤC', 'c');
    quote(k, 'Cành thứ hai mươi.', k.cue('end', -1.8), { color: PAL.amber, size: 54 });
  },
};

export const s39 = {
  sfx: [['wind', 'b', 0.3], ['chime', 'd', 0.25]],
  draw(k) {
    const { ctx } = k;
    if (before(k, 'b')) {
      // bàn Đăng lúc lớn: sổ đỏ mở, cành mimosa ép giữa trang
      zoom(k, 900, 560, 1 + 0.006 * k.t, () => {
        banHienTai(k, { open: 1, page: 'Chiếc khăn\nthứ hai mươi.', pageP: k.at('a', 1.5) });
        ctx.save(); ctx.globalAlpha *= 0.9; mimosa(k, 640, 800, 1.6, { rot: 0.25, n: 16 }); ctx.restore();
      });
      grade(k, 'warm', [], { vig: 0.6 });
      return;
    }
    if (before(k, 'c')) {
      // ghế đá đêm: trống, không còn khăn, chỉ đèn và sương
      gheDa(k, 1.4 + 0.015 * (k.t - k.cue('b')), null, { fog: 0.5 });
      return;
    }
    if (before(k, 'd')) {
      // xe không người ngồi sau, chạy chậm qua cột đèn
      const x = 120 + (k.t - k.cue('c')) * 120;
      ho(k, {}, () => { xeBong(k, x, 1005, 1.0, { passenger: 0 }); fogBand(k, 900, 0.45, '#b8c6cc', 5, 12); });
      return;
    }
    // khung cuối: ghế đá trong sương, ánh đèn ấm, rồi tối dần
    gheDa(k, 1.6 + 0.012 * (k.t - k.cue('d')), null, { fog: 0.45, warm: true, cy: 800 });
    quote(k, 'Suốt hai mươi năm, con mình chưa bao giờ phải lạnh.', k.cue('d', 2.5), { color: PAL.amber, size: 52 });
    const f = k.at('end', 2.2, 'linear');
    if (f > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = f; ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, k.W, k.H); ctx.restore(); }
  },
};
