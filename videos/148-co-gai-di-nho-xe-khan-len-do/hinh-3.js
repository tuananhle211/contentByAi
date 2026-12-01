// Chuyện Ma Phố Sương · Truyện 01 — hình chương 4 "Hồ sơ năm 1977" + chương 5 "Mười chín chiếc khăn" (s21–s27).
// Phạm vi: lật thứ nhất (biên bản 1977 → nhân chứng là ông Tư) và lật thứ hai (hộp gỗ 19 chiếc khăn trên gác).
import {
  nguoi, bust, KHUE, DANG, KHANH, PAL, FONT,
  CHU_BAY, BA_THUC, L, after, before, black, glow, lerp, ho, phongThuc, phongOngTu,
} from './chung.js';
import { tiemDongHo, grade, quote, chuong, tag, fogBand, khanLen, mimosa, clockFace, HO } from '/channel/pho-suong-canh.js';
import { cached, vary } from '/channel/nhan-gian-hd.js';

// ---------- tiện ích riêng ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sm = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
// Máy quay: điểm (fx, fy) của cảnh nằm giữa khung, phóng s.
const cam = (k, fx, fy, s, fn) => k.group({ x: k.W / 2, y: k.H / 2, s }, () => k.group({ x: -fx, y: -fy }, fn));
// Tiến độ đều trong một đoạn lời: từ cue c (lệch off) đến cue kế tiếp n (hoặc hết cảnh).
const span = (k, c, n, off = 0) => { const a = k.cue(c, off), b = n ? k.cue(n) : k.d; return clamp((k.t - a) / Math.max(0.5, b - a)); };
const hexMix = (a, b, t) => {
  const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = h(a), B = h(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
// Ánh đèn pin hắt từ dưới lên / từ bên phải (rim trắng ấm, bóng lạnh).
const PIN = { x: 0.45, y: 0.55, rim: '#fff0c8', rimA: 0.65, amb: '#1e2032' };
const PIN_L = { x: -0.5, y: 0.5, rim: '#fff0c8', rimA: 0.6, amb: '#1e2032' };

// Bụi bay lơ lửng trong vùng (x, y, w, h).
function bui(k, x, y, w, h, n = 40, seed = 1, a = 0.5, color = 'rgb(255,236,200)') {
  const { ctx } = k, t = k.gt ?? 0;
  ctx.save(); ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const r1 = k.rand(i + seed * 97), r2 = k.rand(i + seed * 97 + 1), r3 = k.rand(i + seed * 97 + 2);
    const px = x + (((r1 * w + t * (5 + r3 * 9) + Math.sin(t * 0.7 + i) * 18) % w) + w) % w;
    const py = y + (((r2 * h - t * (3 + r3 * 6)) % h) + h) % h;
    ctx.globalAlpha = a * (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.7)));
    ctx.beginPath(); ctx.arc(px, py, 1.2 + r3 * 2.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
// Đèn pin: vùng sáng khoét cho k.darkness (gọi TRƯỚC darkness) + chùm sáng trong không khí (gọi SAU darkness).
function pinLights(x0, y0, x1, y1, r1 = 200) {
  const out = [];
  for (let i = 0; i <= 5; i++) { const u = i / 5; out.push({ x: lerp(x0, x1, u), y: lerp(y0, y1, u), r: 50 + r1 * 0.9 * u }); }
  out.push({ x: x1, y: y1, r: r1 * 1.7, warm: 0.7 });
  return out;
}
function pinCone(k, x0, y0, x1, y1, r1 = 200, a = 0.3) {
  const { ctx } = k, dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(255,238,200,${a})`); g.addColorStop(1, 'rgba(255,238,200,0.02)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 + nx * 12, y0 + ny * 12); ctx.lineTo(x1 + nx * r1, y1 + ny * r1); ctx.lineTo(x1 - nx * r1, y1 - ny * r1); ctx.lineTo(x0 - nx * 12, y0 - ny * 12); ctx.closePath(); ctx.fill();
  glow(ctx, x0, y0, 46, 'rgba(255,246,220,0.85)');
  ctx.restore();
}
// Vòng khoanh tay bút đỏ, vẽ dần theo p.
function khoanh(ctx, cx, cy, rx, ry, p, color = PAL.clue, lw = 5, seed = 0) {
  if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha *= 0.92; ctx.beginPath();
  const n = 64, a0 = -2.5 + seed, total = Math.PI * 2 * 1.12;
  for (let i = 0; i <= Math.floor(n * clamp(p)); i++) { const a = a0 + (total * i) / n, w = 1 + 0.05 * Math.sin(i * 0.8 + seed * 3) + 0.04 * (i / n); const x = cx + Math.cos(a) * rx * w, y = cy + Math.sin(a) * ry * w; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
}
function gach(ctx, x0, x1, y, p, color = PAL.clue, lw = 5) {
  if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo((x0 + x1) / 2, y + 5, lerp(x0, x1, clamp(p)), y - 2); ctx.stroke(); ctx.restore();
}
// Cận mặt trên nền cảnh phóng to, mờ tối (như mat() của chung.js nhưng có front() vẽ đồ phía trước trước khi grade).
function canMat(k, P, o, bg, front) {
  cam(k, o.fx ?? 960, o.fy ?? 520, o.zs ?? 1.7, bg);
  k.ctx.fillStyle = `rgba(8,10,14,${o.dim ?? 0.45})`; k.ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
  bust(k, o.x ?? 960, o.y ?? 470, o.s ?? 470, { ...P, pose: o.pose ?? 'stand', face: o.face ?? 'calm', turn: o.turn ?? 0.25, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, tilt: o.tilt, sweat: o.sweat, light: o.light ?? L.lampR });
  if (front) front(k);
  if (o.dark) k.darkness(o.dark, o.lights ?? [], 'rgb(4,6,10)');
  grade(k, o.look2 ?? 'warm', o.glow ?? [], { vig: 0.65 });
}

// ---------- PHÒNG LƯU TRỮ CÔNG AN ----------
const LT = { lamp: { x: 1350, y: 640 }, win: { x: 170, y: 60, w: 300, h: 180 }, desk: 730 };
function luuTruNen(k) {
  cached(k, 'luutru148|' + k.W, () => {
    const ctx = k.ctx, W = k.W;
    ctx.fillStyle = '#2b302d'; ctx.fillRect(-50, -50, W + 100, 1200);
    ctx.fillStyle = '#333a36'; ctx.fillRect(-50, -50, W + 100, 560);
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(-50, 500, W + 100, 12);
    // cửa sổ cao có song sắt
    const w = LT.win;
    ctx.fillStyle = '#6d7f86'; ctx.fillRect(w.x, w.y, w.w, w.h); ctx.fillStyle = 'rgba(225,232,234,0.35)'; ctx.fillRect(w.x, w.y + w.h * 0.5, w.w, w.h * 0.5);
    ctx.strokeStyle = '#161817'; ctx.lineWidth = 12; ctx.strokeRect(w.x, w.y, w.w, w.h); ctx.lineWidth = 6;
    for (let x = w.x + 38; x < w.x + w.w; x += 38) { ctx.beginPath(); ctx.moveTo(x, w.y); ctx.lineTo(x, w.y + w.h); ctx.stroke(); }
    // sàn gạch
    for (let x = -40; x < W + 40; x += 120) for (let y = 900; y < 1100; y += 70) { ctx.fillStyle = vary('#22211e', (k.rand(x * 3 + y) - 0.5) * 0.18); ctx.fillRect(x, y, 118, 68); }
    ctx.fillStyle = '#121211'; ctx.fillRect(-50, 896, W + 100, 6);
    // kệ sắt đầy cặp hồ sơ
    const cols = ['#b99a62', '#8e7a52', '#6e7c86', '#a8906a', '#5e6a5a', '#c9b48a', '#7a6a58', '#9a8a6e'];
    const shelf = (x0, x1, yTop, yBot, seed) => {
      const rows = 5, rh = (yBot - yTop) / rows;
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x0, yTop, x1 - x0, yBot - yTop);
      for (let r = 0; r < rows; r++) {
        const base = yTop + (r + 1) * rh - 10;
        let x = x0 + 14, i = 0;
        while (x < x1 - 30) {
          const q = k.rand(seed + r * 50 + i), fw = 20 + q * 22, fh = rh - 28 - k.rand(seed + r * 50 + i + 7) * 26;
          const lean = k.rand(seed + r * 50 + i + 13) > 0.92 ? 0.12 : 0;
          ctx.save(); ctx.translate(x, base); ctx.rotate(lean);
          ctx.fillStyle = cols[Math.floor(k.rand(seed + r * 50 + i + 3) * cols.length)]; ctx.fillRect(0, -fh, fw - 3, fh);
          ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(fw - 6, -fh, 3, fh);
          ctx.fillStyle = 'rgba(240,232,212,0.75)'; ctx.fillRect(4, -fh + 14, fw - 11, 16);
          ctx.restore();
          x += fw + (lean ? 8 : 0); i++;
        }
        ctx.fillStyle = '#59605e'; ctx.fillRect(x0 - 4, base, x1 - x0 + 8, 10); ctx.fillStyle = '#3a403e'; ctx.fillRect(x0 - 4, base + 10, x1 - x0 + 8, 4);
      }
      ctx.fillStyle = '#4a504e'; for (const px of [x0 - 10, x1 - 2]) ctx.fillRect(px, yTop - 20, 12, yBot - yTop + 40);
    };
    shelf(-60, 120, 300, 890, 11); shelf(560, 1060, 110, 880, 37); shelf(1140, 1640, 110, 880, 73); shelf(1720, 2010, 150, 885, 101);
    // tấm biển nhỏ trên kệ
    ctx.fillStyle = '#1e2220'; ctx.fillRect(740, 70, 140, 34); ctx.fillStyle = '#1e2220'; ctx.fillRect(1320, 70, 140, 34);
  });
  // nhãn năm trên đầu kệ (chữ máy)
  k.text('1975–1979', 810, 87, { size: 20, font: FONT.mono, weight: 500, color: '#c9c2ae' });
  k.text('1980–1984', 1390, 87, { size: 20, font: FONT.mono, weight: 500, color: '#c9c2ae' });
}
// Bàn làm việc + đèn bàn chụp xanh (vẽ sau người đứng sau bàn).
function banLuuTru(k) {
  const { ctx } = k, d = LT.lamp;
  ctx.fillStyle = '#5a4632'; ctx.fillRect(820, LT.desk, 640, 26); ctx.fillStyle = '#3e3024'; ctx.fillRect(840, LT.desk + 26, 600, 260);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; ctx.strokeRect(880, LT.desk + 60, 240, 90); ctx.strokeRect(1160, LT.desk + 60, 240, 90);
  ctx.fillStyle = '#c9a24a'; ctx.fillRect(990, LT.desk + 100, 20, 8); ctx.fillRect(1270, LT.desk + 100, 20, 8);
  // chồng hồ sơ trên bàn
  for (let i = 0; i < 5; i++) { ctx.fillStyle = ['#b99a62', '#a8906a', '#c9b48a', '#8e7a52', '#b99a62'][i]; ctx.fillRect(1100 + (i % 2) * 6, LT.desk - 12 - i * 12, 170, 12); }
  // đèn bàn
  ctx.fillStyle = '#2a2a26'; ctx.fillRect(d.x - 40, LT.desk - 10, 80, 12); ctx.strokeStyle = '#3a3a34'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(d.x, LT.desk - 6); ctx.lineTo(d.x + 20, d.y + 10); ctx.stroke();
  glow(ctx, d.x, d.y + 30, 160, 'rgba(255,214,150,0.45)');
  ctx.fillStyle = '#2d4a3a'; ctx.beginPath(); ctx.moveTo(d.x - 70, d.y + 24); ctx.lineTo(d.x + 60, d.y + 24); ctx.lineTo(d.x + 30, d.y - 26); ctx.lineTo(d.x - 40, d.y - 26); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff0c8'; ctx.fillRect(d.x - 50, d.y + 22, 92, 5);
}
// Cặp hồ sơ giấy kraft buộc dây (nhìn nghiêng).
function capHoSo(k, x, y, s = 1, rot = -0.12) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14; ctx.fillStyle = '#b4955c'; ctx.fillRect(-95, -64, 190, 128); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#e6d9b8'; ctx.fillRect(-88, -70, 176, 8);
  ctx.fillStyle = '#efe6cf'; ctx.fillRect(-60, -36, 120, 34);
  k.text('TNGT · 1977', 0, -19, { size: 16, font: FONT.mono, weight: 500, color: '#3a2e22' });
  ctx.strokeStyle = '#efe6cf'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, 64); ctx.moveTo(-10, 30); ctx.quadraticCurveTo(10, 44, 20, 26); ctx.stroke();
  ctx.restore();
}
function phongLuuTru(k, o = {}) {
  luuTruNen(k);
  const { ctx } = k, t = k.t;
  // chú Bảy sau bàn
  nguoi(k, 1170, 935, 560, { ...CHU_BAY, turn: -0.45, pose: o.bayPose ?? 'present', face: o.bayFace ?? 'calm', talk: o.bayTalk ?? 0, light: L.lampR });
  banLuuTru(k);
  // anh Khánh trước bàn
  nguoi(k, 640, 1010, 630, { ...KHANH, turn: 0.45, pose: o.khanhPose ?? 'stand', face: o.khanhFace ?? 'calm', lookY: 0.15, light: L.lampR });
  // tập hồ sơ đang trao tay
  const p = o.pass ?? 0;
  capHoSo(k, lerp(1010, 680, sm(p)), lerp(650, 712, sm(p)) + Math.sin(t * 2) * 2, 0.9, lerp(-0.12, 0.03, p));
  // vệt sáng cửa sổ + bụi
  const shaft = new Path2D(); shaft.moveTo(LT.win.x + 30, LT.win.y + LT.win.h); shaft.lineTo(LT.win.x + LT.win.w, LT.win.y + LT.win.h); shaft.lineTo(1120, 900); shaft.lineTo(640, 900); shaft.closePath();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, 240, 0, 900); g.addColorStop(0, 'rgba(200,220,232,0.16)'); g.addColorStop(1, 'rgba(200,220,232,0.02)'); ctx.fillStyle = g; ctx.fill(shaft); ctx.restore();
  ctx.save(); ctx.clip(shaft); bui(k, 180, 230, 950, 680, 70, 3, 0.6, 'rgb(230,238,240)'); ctx.restore();
  bui(k, 1150, 450, 420, 380, 22, 5, 0.45);
  k.darkness(0.42, [{ x: LT.lamp.x, y: LT.lamp.y + 40, r: 640, warm: 1 }, { x: 760, y: 560, r: 560 }], 'rgb(6,8,10)');
  grade(k, 'warm', [{ x: LT.lamp.x, y: LT.lamp.y + 30, r: 260 }], { vig: 0.62 });
}

// ---------- BIÊN BẢN 1977 (tờ giấy đánh máy ố vàng, toạ độ giấy 1000 × 1400) ----------
const BB = [
  { id: 'org', t: 'CÔNG AN THÀNH PHỐ ĐÀ LẠT', x: 80, y: 92, size: 24 },
  { id: 'so', t: 'Số: 147/BB-TNGT', x: 80, y: 132, size: 22 },
  { id: 'tt', t: 'BIÊN BẢN TAI NẠN GIAO THÔNG', x: 500, y: 232, size: 42, weight: 700, align: 'center' },
  { id: 'l1', t: 'Đêm 20.12.1977 — đường ven hồ', x: 80, y: 332 },
  { id: 'l2', t: 'Nạn nhân: Lê Thị Hiền, 17 tuổi', x: 80, y: 402 },
  { id: 'l3', t: 'Xe gây tai nạn: xe tải, không rõ biển số,', x: 80, y: 472 },
  { id: 'l4', t: 'bỏ chạy trong sương.', x: 80, y: 524 },
  { id: 'f1', t: 'Hiện trường: khúc quanh, gần ghế đá', x: 80, y: 612, ink: 0.5 },
  { id: 'f2', t: 'dưới cột đèn. Trời sương mù dày.', x: 80, y: 662, ink: 0.5 },
  { id: 'f3', t: 'Hướng xe chạy: về phía đèo.', x: 80, y: 712, ink: 0.5 },
  { id: 'n1', t: 'Nhân chứng duy nhất: ông Tư Hoà, 48 tuổi,', x: 80, y: 842 },
  { id: 'n2', t: 'thợ sửa đồng hồ, chợ Đà Lạt.', x: 80, y: 896 },
  { id: 'n3', t: 'Đi bộ về nhà qua bờ hồ,', x: 80, y: 950 },
  { id: 'n4', t: 'phát hiện nạn nhân lúc 23 giờ 40.', x: 80, y: 1004 },
];
const MONO = (size = 34, weight = 500) => ({ size, font: FONT.mono, weight, p: 0 });
// rv(id) → 0..1 (gõ dần từng chữ). o.circle / o.under: tiến độ khoanh tên ông Tư, gạch "23 giờ 40". o.fx, o.fy, o.s: máy quay.
function bienBan(k, rv, o = {}) {
  const { ctx } = k;
  black(k, '#140f0b');
  ctx.strokeStyle = 'rgba(90,60,40,0.25)'; ctx.lineWidth = 2; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(-50, 40 + i * 80); ctx.bezierCurveTo(600, 60 + i * 80, 1200, 20 + i * 80, 2000, 50 + i * 80); ctx.stroke(); }
  cam(k, o.fx ?? 500, o.fy ?? 400, o.s ?? 1.3, () => {
    ctx.save(); ctx.translate(500, 700); ctx.rotate(-0.018); ctx.translate(-500, -700);
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; ctx.fillStyle = '#e3d3aa'; ctx.fillRect(0, 0, 1000, 1400); ctx.shadowColor = 'transparent';
    // ố vàng: vệt loang + mép sẫm
    for (let i = 0; i < 9; i++) { const x = k.rand(i + 300) * 1000, y = k.rand(i + 301) * 1400, r = 80 + k.rand(i + 302) * 200; const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r); g.addColorStop(0, 'rgba(160,120,60,0.06)'); g.addColorStop(0.85, 'rgba(150,105,50,0.16)'); g.addColorStop(1, 'rgba(150,105,50,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
    const e = ctx.createLinearGradient(0, 0, 1000, 0); e.addColorStop(0, 'rgba(120,80,40,0.25)'); e.addColorStop(0.08, 'rgba(120,80,40,0)'); e.addColorStop(0.92, 'rgba(120,80,40,0)'); e.addColorStop(1, 'rgba(120,80,40,0.25)'); ctx.fillStyle = e; ctx.fillRect(0, 0, 1000, 1400);
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(0, 760, 1000, 3); ctx.fillStyle = 'rgba(90,60,30,0.14)'; ctx.fillRect(0, 763, 1000, 4);
    ctx.fillStyle = '#140f0b'; for (const y of [300, 1100]) { ctx.beginPath(); ctx.arc(36, y, 13, 0, Math.PI * 2); ctx.fill(); }
    // chữ đánh máy
    for (const l of BB) {
      const p = clamp(rv(l.id)); if (p <= 0) continue;
      const n = Math.max(1, Math.round(l.t.length * p));
      k.text(l.t.slice(0, n), l.align === 'center' ? l.x : l.x, l.y, { size: l.size ?? 34, font: FONT.mono, weight: l.weight ?? 500, color: `rgba(38,32,28,${0.9 * (l.ink ?? 1)})`, align: l.align === 'center' ? 'center' : 'left', fx: 'fade', p: 1 });
    }
    ctx.fillStyle = 'rgba(38,32,28,0.85)'; ctx.fillRect(200, 262, 600, 3);
    // khoanh tên ông Tư + gạch giờ
    const pre = k.text('Nhân chứng duy nhất: ', 0, 0, MONO()).w, nm = k.text('ông Tư Hoà', 0, 0, MONO()).w;
    khoanh(ctx, 80 + pre + nm / 2, 842, nm / 2 + 26, 32, o.circle ?? 0, PAL.clue, 5, 0.4);
    const pre4 = k.text('phát hiện nạn nhân lúc ', 0, 0, MONO()).w, gio = k.text('23 giờ 40', 0, 0, MONO()).w;
    gach(ctx, 80 + pre4 - 4, 80 + pre4 + gio + 6, 1030, o.under ?? 0, PAL.clue, 5);
    // dấu mộc tím đã phai + chữ ký
    ctx.save(); ctx.globalAlpha = 0.32; ctx.strokeStyle = '#5a3a7a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(760, 1220, 90, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(760, 1220, 64, 0, Math.PI * 2); ctx.stroke();
    k.text('CÔNG AN', 760, 1210, { size: 22, font: FONT.mono, weight: 500, color: '#5a3a7a' }); k.text('ĐÀ LẠT', 760, 1238, { size: 22, font: FONT.mono, weight: 500, color: '#5a3a7a' }); ctx.restore();
    ctx.strokeStyle = 'rgba(40,50,80,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(620, 1250); ctx.bezierCurveTo(660, 1190, 700, 1290, 740, 1230); ctx.bezierCurveTo(770, 1200, 800, 1260, 860, 1236); ctx.stroke();
    ctx.restore();
  });
  bui(k, 0, 0, k.W, k.H, 36, 9, 0.35);
  k.darkness(0.34, [{ x: 760, y: 380, r: 1100, warm: 0.5 }], 'rgb(8,6,4)');
  grade(k, 'warm', [], { vig: 0.7 });
}
// Mảnh giấy biên bản cầm tay (ở mép khung, phía trước người).
function manhGiay(k, x, y, s, rot, lines, circle = 0) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = '#e3d3aa'; ctx.fillRect(-340, -150, 680, 420); ctx.shadowColor = 'transparent';
  ctx.fillStyle = 'rgba(150,105,50,0.18)'; ctx.fillRect(-340, -150, 680, 14);
  if (!lines) { ctx.fillStyle = 'rgba(38,32,28,0.35)'; for (let i = 0; i < 5; i++) ctx.fillRect(-300, -112 + i * 50, 420 + k.rand(i + 77) * 180, 16); }
  else lines.forEach((t, i) => k.text(t, -300, -100 + i * 50, { size: 30, font: FONT.mono, weight: 500, color: 'rgba(38,32,28,0.88)', align: 'left', fx: 'fade', p: 1 }));
  if (circle) { const pre = k.text('Nhân chứng duy nhất: ', 0, 0, MONO(30)).w, nm = k.text('ông Tư Hoà', 0, 0, MONO(30)).w; khoanh(ctx, -300 + pre + nm / 2, -100, nm / 2 + 22, 28, circle, PAL.clue, 5, 0.4); }
  ctx.restore();
}

// ---------- GÁC XÉP TRÊN TIỆM ----------
const GAC = { floor: 945, hatch: { x: 1030, top: 975, bot: 1050 }, win: { x: 760, y: 440, r: 60 } };
function gacXep(k) {
  cached(k, 'gac148|' + k.W, () => {
    const ctx = k.ctx, W = k.W;
    ctx.fillStyle = '#241a13'; ctx.fillRect(-50, -50, W + 100, 1200);
    // tường hồi ván dọc
    for (let x = -40; x < W; x += 70) { ctx.fillStyle = vary('#3a2a1e', (k.rand(x + 11) - 0.5) * 0.22); ctx.fillRect(x, -50, 68, GAC.floor + 50); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x + 66, -50, 3, GAC.floor + 50); }
    // cửa sổ tròn nhỏ, sương ngoài
    const w = GAC.win; const g = ctx.createRadialGradient(w.x, w.y - 10, 4, w.x, w.y, w.r); g.addColorStop(0, '#c9d4d4'); g.addColorStop(1, '#7e949c'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(40,60,64,0.5)'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(w.x - 50 + i * 38, w.y + 50); ctx.lineTo(w.x - 38 + i * 38, w.y - 8 - i * 6); ctx.lineTo(w.x - 26 + i * 38, w.y + 50); ctx.fill(); }
    ctx.strokeStyle = '#140d08'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(w.x - w.r, w.y); ctx.lineTo(w.x + w.r, w.y); ctx.moveTo(w.x, w.y - w.r); ctx.lineTo(w.x, w.y + w.r); ctx.stroke();
    // xà ngang + cột giữa
    ctx.fillStyle = '#1e150e'; ctx.fillRect(-60, 262, W + 120, 40); ctx.fillStyle = '#3a2a1c'; ctx.fillRect(-60, 262, W + 120, 6); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-60, 302, W + 120, 10);
    ctx.fillStyle = '#1e150e'; ctx.fillRect(746, -60, 28, 324);
    // mái dốc hai bên (thấp dần sang phải)
    const roof = (pts, dir) => {
      const p = new Path2D(); p.moveTo(...pts[0]); for (const q of pts.slice(1)) p.lineTo(...q); p.closePath();
      ctx.fillStyle = '#1d140d'; ctx.fill(p);
      ctx.save(); ctx.clip(p); ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 3;
      for (let i = -30; i < 40; i++) { ctx.beginPath(); ctx.moveTo(760 + i * 60, -60); ctx.lineTo(760 + i * 60 + dir * 900, 700); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,220,180,0.03)'; for (let i = 0; i < 30; i++) ctx.fillRect(k.rand(i + dir * 5) * W, k.rand(i + 40) * 600, 120, 3);
      ctx.restore();
    };
    roof([[760, -60], [-60, 440], [-60, -60]], -1); roof([[760, -60], [W + 60, 660], [W + 60, -60]], 1);
    ctx.strokeStyle = '#140d08'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-60, 440); ctx.lineTo(760, -60); ctx.lineTo(W + 60, 660); ctx.stroke();
    ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-60, 454); ctx.lineTo(760, -46); ctx.lineTo(W + 60, 674); ctx.stroke();
    // sàn ván
    ctx.fillStyle = '#2c2016'; ctx.fillRect(-60, GAC.floor, W + 120, 200);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; for (let y = GAC.floor + 18; y < 1090; y += 30 + (y - GAC.floor) * 0.3) { ctx.beginPath(); ctx.moveTo(-60, y); ctx.lineTo(W + 60, y); ctx.stroke(); }
    ctx.fillStyle = '#140d08'; ctx.fillRect(-60, GAC.floor - 4, W + 120, 6);
    // lỗ cửa sập + nắp lật + đầu thang
    const h = GAC.hatch;
    ctx.fillStyle = '#050403'; ctx.beginPath(); ctx.moveTo(h.x - 130, h.top); ctx.lineTo(h.x + 130, h.top); ctx.lineTo(h.x + 150, h.bot); ctx.lineTo(h.x - 150, h.bot); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#3a2a1e'; ctx.beginPath(); ctx.moveTo(h.x + 140, h.top); ctx.lineTo(h.x + 380, h.top); ctx.lineTo(h.x + 410, h.bot); ctx.lineTo(h.x + 160, h.bot); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = '#5a4030'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(h.x - 80, h.bot); ctx.lineTo(h.x - 74, h.top - 30); ctx.moveTo(h.x + 80, h.bot); ctx.lineTo(h.x + 74, h.top - 30); ctx.stroke();
    // chồng lịch cũ buộc dây (trái) + lịch bloc treo tường
    for (let i = 0; i < 14; i++) { ctx.fillStyle = vary('#d8cba6', (k.rand(i + 210) - 0.5) * 0.25); ctx.fillRect(190 + (k.rand(i + 211) - 0.5) * 14, GAC.floor - 8 - i * 7, 250, 7); }
    ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(310, GAC.floor - 108); ctx.lineTo(310, GAC.floor); ctx.stroke();
    ctx.fillStyle = '#4a3a2c'; ctx.fillRect(250, 470, 120, 150); ctx.fillStyle = '#d8cba6'; ctx.fillRect(258, 500, 104, 112); ctx.fillStyle = '#2f5560'; ctx.fillRect(258, 500, 104, 26);
    // hộp linh kiện (phải) + đồng hồ hỏng
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const x = 1300 + j * 130, y = GAC.floor - 70 - i * 70; ctx.fillStyle = vary('#5a4030', (k.rand(i * 3 + j + 230) - 0.5) * 0.2); ctx.fillRect(x, y, 124, 66); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 3; ctx.strokeRect(x + 8, y + 8, 108, 50); ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.arc(x + 62, y + 33, 5, 0, Math.PI * 2); ctx.fill(); }
    clockFace(ctx, 1365, GAC.floor - 268, 46, 3.6, { rim: '#5a3a22', style: 'square' });
    clockFace(ctx, 1500, GAC.floor - 262, 40, 7.9, { rim: '#6a4a2a' });
    clockFace(ctx, 1170, GAC.floor - 34, 36, 11.3, { rim: '#4a3020', style: 'oct' });
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1350, GAC.floor - 300); ctx.lineTo(1372, GAC.floor - 262); ctx.lineTo(1360, GAC.floor - 236); ctx.moveTo(1372, GAC.floor - 262); ctx.lineTo(1396, GAC.floor - 270); ctx.stroke();
    // mạng nhện
    const web = (cx, cy, r, a0, a1) => { ctx.strokeStyle = 'rgba(200,200,190,0.28)'; ctx.lineWidth = 1.5; for (let i = 0; i <= 6; i++) { const a = a0 + (a1 - a0) * i / 6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke(); } for (let j = 1; j <= 4; j++) { ctx.beginPath(); for (let i = 0; i <= 6; i++) { const a = a0 + (a1 - a0) * i / 6, rr = r * j / 4.4; const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; i ? ctx.quadraticCurveTo(cx + Math.cos(a - 0.1) * rr * 0.9, cy + Math.sin(a - 0.1) * rr * 0.9, x, y) : ctx.moveTo(x, y); } ctx.stroke(); } };
    web(774, 302, 120, 0.1, 1.5); web(746, 302, 110, Math.PI - 1.5, Math.PI - 0.1); web(1560, 432, 140, 0.9, 2.6);
  });
}
// Nhân vật ló lên từ lỗ cửa sập (cắt ở mép trước của lỗ).
function quaLoSap(k, fn) { const { ctx } = k; ctx.save(); ctx.beginPath(); ctx.rect(-200, -200, k.W + 400, GAC.hatch.bot + 200 - 2); ctx.clip(); fn(); ctx.restore(); }

// Chân thang dưới tầng (phòng sau tiệm): thang gỗ dựng lên lỗ cửa sập trên trần.
const THANG = { hatch: { x: 1120, y: 100 }, door: { x: 225, y: 700 }, ground: 1010 };
function chanThang(k) {
  cached(k, 'chanthang148|' + k.W, () => {
    const ctx = k.ctx, W = k.W;
    for (let x = -40; x < W; x += 64) { ctx.fillStyle = vary('#33251b', (k.rand(x + 501) - 0.5) * 0.2); ctx.fillRect(x, 0, 62, 1000); ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(x + 60, 0, 3, 1000); }
    ctx.fillStyle = '#1a120c'; ctx.fillRect(-50, -50, W + 100, 200); for (let x = 40; x < W; x += 220) { ctx.fillStyle = '#120c08'; ctx.fillRect(x, 120, 50, 40); }
    ctx.fillStyle = '#030202'; ctx.fillRect(990, 30, 260, 120); ctx.strokeStyle = '#2a1c12'; ctx.lineWidth = 10; ctx.strokeRect(990, 30, 260, 120);
    ctx.fillStyle = '#1c140e'; ctx.fillRect(-50, THANG.ground - 10, W + 100, 200);
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 3; for (let y = THANG.ground + 20; y < 1090; y += 34) { ctx.beginPath(); ctx.moveTo(-50, y); ctx.lineTo(W + 50, y); ctx.stroke(); }
    // cửa sang tiệm hé sáng (trái)
    ctx.fillStyle = '#120c08'; ctx.fillRect(110, 360, 240, 650);
    const g = ctx.createLinearGradient(130, 0, 330, 0); g.addColorStop(0, 'rgba(255,200,130,0.85)'); g.addColorStop(1, 'rgba(255,200,130,0.15)'); ctx.fillStyle = g; ctx.fillRect(130, 380, 110, 620);
    ctx.fillStyle = '#3a2618'; ctx.beginPath(); ctx.moveTo(240, 380); ctx.lineTo(340, 350); ctx.lineTo(340, 1030); ctx.lineTo(240, 1000); ctx.closePath(); ctx.fill();
    // kệ linh kiện treo tường
    ctx.fillStyle = '#4a3020'; ctx.fillRect(420, 420, 380, 14); ctx.fillRect(420, 600, 380, 14);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = vary('#6a4a30', (k.rand(i + 520) - 0.5) * 0.3); ctx.fillRect(432 + i * 60, 360 - (i % 2) * 14, 50, 60 + (i % 2) * 14); }
    clockFace(ctx, 520, 550, 38, 4.2, { rim: '#5a3a22' }); clockFace(ctx, 680, 552, 34, 10.1, { rim: '#6a4a2a', style: 'square' });
  });
  // thang gỗ
  const { ctx } = k;
  ctx.strokeStyle = '#5a4030'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(975, THANG.ground); ctx.lineTo(1030, 70); ctx.moveTo(1170, THANG.ground); ctx.lineTo(1210, 70); ctx.stroke();
  ctx.lineWidth = 11; ctx.strokeStyle = '#4a3426'; for (let i = 0; i < 11; i++) { const u = (i + 0.5) / 11, y = lerp(THANG.ground, 70, u); ctx.beginPath(); ctx.moveTo(lerp(975, 1030, u), y); ctx.lineTo(lerp(1170, 1210, u), y); ctx.stroke(); }
}

// ---------- LỊCH TỜ & HỘP GỖ ----------
// Một tờ lịch tháng 12 của năm `year` (giấy cũ hơn nếu năm xa), ngày 20 khoanh đỏ (cp 0..1).
function toLich(k, x, y, s, year, rot, cp) {
  const { ctx } = k, age = clamp((1996 - year) / 18);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; ctx.fillStyle = hexMix('#ece3cc', '#cdb88a', age); ctx.fillRect(-210, -270, 420, 540); ctx.shadowColor = 'transparent';
  ctx.fillStyle = hexMix('#2f5560', '#3e5054', age); ctx.fillRect(-210, -270, 420, 118);
  ctx.fillStyle = '#1a1410'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-150 + i * 60, -260, 5, 0, Math.PI * 2); ctx.fill(); }
  k.text('THÁNG 12', 0, -234, { size: 24, font: FONT.mono, weight: 500, color: '#e8e0cc' });
  k.text(String(year), 0, -186, { size: 58, font: FONT.serif, weight: 800, color: '#efe7d6' });
  const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  days.forEach((d, i) => k.text(d, -168 + i * 56, -122, { size: 18, font: FONT.mono, weight: 500, color: 'rgba(50,42,34,0.75)' }));
  const d0 = (new Date(year, 11, 1).getDay() + 6) % 7;
  for (let d = 1; d <= 31; d++) { const c = (d0 + d - 1) % 7, r = Math.floor((d0 + d - 1) / 7); k.text(String(d), -168 + c * 56, -76 + r * 62, { size: 24, font: FONT.mono, weight: 500, color: c === 6 ? 'rgba(80,60,50,0.9)' : 'rgba(40,34,28,0.85)' }); }
  const c20 = (d0 + 19) % 7, r20 = Math.floor((d0 + 19) / 7);
  khoanh(ctx, -168 + c20 * 56, -76 + r20 * 62, 30, 25, cp, PAL.clue, 5, year * 0.37);
  if (age > 0.3) { ctx.fillStyle = `rgba(140,100,50,${0.12 * age})`; ctx.beginPath(); ctx.arc(120, 160, 70, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
// Sàn gác nhìn gần (nền cho cận lịch / hộp).
function sanGo(k) {
  cached(k, 'sango148|' + k.W, () => {
    const ctx = k.ctx, W = k.W;
    for (let y = -40; y < 1120; y += 96) { ctx.fillStyle = vary('#2c2016', (k.rand(y + 610) - 0.5) * 0.25); ctx.fillRect(-50, y, W + 100, 94); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-50, y + 92, W + 100, 4);
      ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 2; for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(-50, y + 18 + j * 20); ctx.bezierCurveTo(500, y + 10 + j * 22, 1300, y + 26 + j * 18, W + 50, y + 16 + j * 20); ctx.stroke(); } }
    ctx.fillStyle = 'rgba(160,150,130,0.06)'; for (let i = 0; i < 300; i++) ctx.fillRect(k.rand(i + 640) * W, k.rand(i + 641) * 1080, 3, 2);
  });
}
// Hộp gỗ thông có khoá cài. Toạ độ hộp: mặt trước (-300..300, 0..220), mặt nắp sâu tới y = -170. o.open 0..1, o.dust 0..1, o.wipe 0..1, o.inside(k) vẽ trong lòng hộp.
function hopGo(k, cx, cy, s, o = {}) {
  const { ctx } = k, open = clamp(o.open ?? 0);
  const wood = '#b48656', woodD = '#7a5634';
  const grain = (path, x0, y0, w, h, base, seed) => { ctx.fillStyle = base; ctx.fill(path); ctx.save(); ctx.clip(path); ctx.strokeStyle = 'rgba(90,55,25,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 12; i++) { const yy = y0 + (i + 0.5) * h / 12; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.bezierCurveTo(x0 + w * 0.3, yy + (k.rand(seed + i) - 0.5) * 14, x0 + w * 0.7, yy + (k.rand(seed + i + 20) - 0.5) * 14, x0 + w, yy); ctx.stroke(); } ctx.fillStyle = 'rgba(90,55,25,0.5)'; ctx.beginPath(); ctx.ellipse(x0 + w * (0.2 + k.rand(seed) * 0.6), y0 + h * 0.5, 14, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); };
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.ellipse(0, 226, 340, 30, 0, 0, Math.PI * 2); ctx.fill();
  // miệng hộp (thành gỗ) + lòng hộp
  const top = new Path2D(); top.moveTo(-270, -170); top.lineTo(270, -170); top.lineTo(300, 0); top.lineTo(-300, 0); top.closePath();
  grain(top, -300, -170, 600, 170, vary(wood, 0.08), 700);
  if (open > 0) {
    const hole = new Path2D(); hole.moveTo(-252, -158); hole.lineTo(252, -158); hole.lineTo(280, -12); hole.lineTo(-280, -12); hole.closePath();
    ctx.fillStyle = '#1e140c'; ctx.fill(hole);
    ctx.save(); ctx.clip(hole); ctx.fillStyle = '#3e2a1a'; ctx.fillRect(-300, -160, 600, 34); if (o.inside) o.inside(k); ctx.restore();
  }
  // thân trước
  const front = new Path2D(); front.rect(-300, 0, 600, 220); grain(front, -300, 0, 600, 220, wood, 760);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-300, 200, 600, 20); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(-300, 0, 600, 6);
  ctx.strokeStyle = 'rgba(60,35,15,0.6)'; ctx.lineWidth = 3; ctx.strokeRect(-300, 0, 600, 220);
  // nắp: bản lề ở mép sau (y = -170), mở theo góc th
  const th = open * 1.78, c = Math.cos(th), sn = Math.sin(th), yf = -170 + 170 * c - 294 * sn, xw = 270 + 30 * c;
  const lid = new Path2D(); lid.moveTo(-270, -170); lid.lineTo(270, -170); lid.lineTo(xw, yf); lid.lineTo(-xw, yf); lid.closePath();
  grain(lid, -300, Math.min(yf, -170), 600, Math.abs(yf + 170) + 1, yf < -170 ? '#9a744a' : vary(wood, 0.1), 820);
  ctx.fillStyle = woodD; ctx.fillRect(-xw, yf, xw * 2, 30 * c + (c < 0 ? -6 : 0));
  // bụi phủ nắp + vệt quệt ngón tay
  const dust = (o.dust ?? 0) * (1 - open);
  if (dust > 0) {
    ctx.save(); ctx.clip(lid); ctx.globalAlpha = 0.55 * dust; ctx.fillStyle = '#9a948a'; ctx.fill(lid);
    ctx.globalAlpha = 0.7 * dust; ctx.fillStyle = '#c8c2b6'; for (let i = 0; i < 160; i++) ctx.fillRect(-290 + k.rand(i + 850) * 580, -168 + k.rand(i + 851) * 166, 2 + k.rand(i + 852) * 3, 2);
    ctx.restore();
    if ((o.wipe ?? 0) > 0) { ctx.save(); ctx.clip(lid); ctx.globalAlpha = 0.9; ctx.strokeStyle = vary(wood, 0.1); ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-200, -60); ctx.lineTo(lerp(-200, 180, clamp(o.wipe)), lerp(-60, -110, clamp(o.wipe))); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.globalAlpha = 0.45 * dust; ctx.fillStyle = '#9a948a'; ctx.fillRect(-300, 0, 600, 220); ctx.restore();
  }
  // khoá cài đồng
  ctx.fillStyle = '#b08a3e'; ctx.fillRect(-30, 26, 60, 54); ctx.fillStyle = '#7a5a26'; ctx.beginPath(); ctx.arc(0, 58, 8, 0, Math.PI * 2); ctx.fill();
  if (open < 0.08) { ctx.fillStyle = '#c9a24a'; ctx.fillRect(-14, -4, 28, 46); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-6, 26, 12, 12); }
  ctx.restore();
}
// Lớp khăn đầu tiên trong lòng hộp (nhìn chéo, ép dẹt).
function lopKhan(k) {
  const { ctx } = k;
  for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) {
    ctx.save(); ctx.translate(-180 + i * 180 + r * 20, -128 + r * 62); ctx.scale(1, 0.62);
    khanLen(k, 0, 0, 0.84, { mode: 'folded', letter: false, color: r ? '#b3262a' : '#9a2226', rot: (k.rand(i + r * 7 + 900) - 0.5) * 0.06 });
    ctx.restore();
  }
}
// Lòng hộp nhìn thẳng từ trên xuống: 19 chiếc khăn gấp (1978…1996), mỗi chiếc cài mẩu giấy năm; ô thứ 20 trống.
function hopKhan(k) {
  const { ctx } = k;
  ctx.fillStyle = '#0c0806'; ctx.fillRect(-200, -200, k.W + 400, k.H + 400);
  const frame = new Path2D(); frame.rect(250, 110, 1420, 860);
  ctx.fillStyle = '#b08458'; ctx.fill(frame);
  ctx.strokeStyle = 'rgba(90,55,25,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 30; i++) { const y = 115 + i * 29; ctx.beginPath(); ctx.moveTo(250, y); ctx.bezierCurveTo(700, y + 6, 1200, y - 6, 1670, y); ctx.stroke(); }
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(300, 160, 1320, 760);
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(300, 160, 1320, 22); ctx.fillRect(300, 160, 22, 760);
  for (let i = 0; i < 20; i++) {
    const r = Math.floor(i / 4), c = i % 4, x = 480 + c * 320 + (k.rand(i + 960) - 0.5) * 16, y = 262 + r * 142 + (k.rand(i + 961) - 0.5) * 10;
    if (i === 19) { ctx.strokeStyle = 'rgba(160,140,110,0.18)'; ctx.lineWidth = 2; ctx.setLineDash([10, 10]); ctx.strokeRect(x - 143, y - 50, 286, 100); ctx.setLineDash([]); continue; }
    const year = 1978 + i;
    khanLen(k, x, y, 1.3, { mode: 'folded', letter: false, tag: year, rot: (k.rand(i + 962) - 0.5) * 0.06, color: hexMix('#b3262a', '#8a2a2c', (18 - i) / 18 * 0.5) });
  }
}

// =====================================================================
// CHƯƠNG 4 — HỒ SƠ NĂM 1977
// =====================================================================
export const s21 = {
  draw(k) {
    if (before(k, 'b')) {
      phongLuuTru(k, { pass: k.at(k.cue('a', 3.2), 1.8, 'linear'), bayPose: after(k, 'a', 5.4) ? 'stand' : 'present', khanhPose: after(k, 'a', 4.4) ? 'hold' : after(k, 'a', 3.0) ? 'present' : 'stand', bayTalk: after(k, 'a', 1.5) && before(k, 'a', 3) ? 0.5 : 0 });
      tag(k, 'PHÒNG LƯU TRỮ · CÔNG AN THÀNH PHỐ', k.cue('a', 3.4));
      chuong(k, 4, 'Hồ sơ năm 1977');
      return;
    }
    if (before(k, 'c')) {
      // gõ dần từng dòng theo lời đọc
      const b = k.cue('b'), at = { org: b - 9, so: b - 9, f1: b - 9, f2: b - 9, f3: b - 9, tt: b + 0.1, l1: b + 2.2, l2: b + 4.4, l3: b + 6.4, l4: b + 8.4 };
      const dur = { tt: 1.4, l1: 1.6, l2: 1.6, l3: 1.8, l4: 1.0 };
      bienBan(k, (id) => (at[id] == null ? 0 : (k.t - at[id]) / (dur[id] ?? 0.1)), { fx: 500, fy: lerp(330, 420, span(k, 'b', 'c')), s: lerp(1.42, 1.3, span(k, 'b', 'c')) });
      return;
    }
    const pc = span(k, 'c');
    canMat(k, KHANH, { fx: 1100, fy: 520, zs: 1.7 + 0.12 * pc, x: 860, y: 460, s: 500, turn: 0.22, lookY: 0.6, face: after(k, 'c', 1.4) ? 'blank' : 'shock', light: L.lampR, dark: 0.35, lights: [{ x: 1500, y: 380, r: 900, warm: 0.6 }] },
      () => luuTruNen(k),
      () => manhGiay(k, 1420, 1020, 1.0, -0.12, null, 0));
    bui(k, 1100, 200, 700, 700, 18, 7, 0.4);
  },
  sfx: [['click', ['b', 0.2], 0.25], ['click', ['b', 2.3], 0.25], ['click', ['b', 4.5], 0.25], ['click', ['b', 6.5], 0.25], ['heartbeat', ['c', 0.3], 0.35]],
};

export const s22 = {
  draw(k) {
    if (before(k, 'b')) {
      const a = k.cue('a'), at = { n1: a + 0.1, n2: a + 2.6, n3: a + 4.9, n4: a + 6.5 };
      const rv = (id) => (at[id] != null ? (k.t - at[id]) / 1.5 : 1);
      bienBan(k, rv, { fx: lerp(470, 430, span(k, 'a', 'b')), fy: 900, s: lerp(1.45, 1.6, span(k, 'a', 'b')), circle: k.at(k.cue('a', 1.6), 1.0, 'inOut'), under: k.at(k.cue('a', 8.1), 0.6, 'inOut') });
      return;
    }
    if (before(k, 'c')) {
      // tiệm đồng hồ đêm: anh Khánh đưa tập giấy cho Khuê, Đăng đứng nép bên
      const p = sm(span(k, 'b', 'c') * 2.2);
      tiemDongHo(k, {});
      nguoi(k, 420, 1050, 440, { ...DANG, turn: 0.35, face: 'nervous', lookY: 0.2, light: L.lampR });
      nguoi(k, 760, 1040, 460, { ...KHUE, turn: 0.4, pose: p > 0.7 ? 'hold' : 'stand', hold: 'letter', face: 'calm', lookY: p > 0.7 ? 0.5 : 0, light: L.lampR });
      nguoi(k, 1160, 1020, 610, { ...KHANH, turn: -0.4, pose: p < 0.85 ? 'present' : 'pocket', face: 'calm', talk: after(k, 'b', 0.5) && before(k, 'b', 2.5) ? 0.4 : 0, light: L.lampR });
      capHoSo(k, lerp(1000, 790, p), lerp(650, 808, p), 0.7, lerp(-0.1, 0.06, p));
      fogBand(k, 420, 0.12, '#c9d3d4', 4, 6);
      grade(k, 'warm', [{ x: 1240, y: 590, r: 380 }]);
      tag(k, 'TIỆM ĐỒNG HỒ TƯ HOÀ · TỐI THỨ HAI', 'b');
      return;
    }
    const pc = span(k, 'c');
    canMat(k, KHUE, { fx: 1000, fy: 560, zs: 1.7 + 0.1 * pc, x: 820, y: 440, s: 470, turn: 0.3, lookY: 0.65, look: 0.15 + Math.sin(k.t * 0.9) * 0.08, face: after(k, 'c', 2.6) ? 'blank' : 'shock', light: L.lampR, glow: [{ x: 1500, y: 400, r: 300 }] },
      () => tiemDongHo(k, {}),
      () => manhGiay(k, 1380, 980, 1.05, -0.1, ['Nhân chứng duy nhất: ông Tư Hoà,', '48 tuổi, thợ sửa đồng hồ.'], 1));
    // màu da tái dần
    k.ctx.save(); k.ctx.globalCompositeOperation = 'multiply'; k.ctx.fillStyle = `rgba(170,190,210,${0.35 * sm(pc * 2)})`; k.ctx.fillRect(0, 0, k.W, k.H); k.ctx.restore();
  },
  sfx: [['snap', ['a', 1.8], 0.4], ['click', ['a', 8.2], 0.25], ['heartbeat', ['c', 0.4], 0.35]],
};

export const s23 = {
  draw(k) {
    if (before(k, 'b')) {
      const pa = span(k, 'a', 'b');
      canMat(k, DANG, { fx: 900, fy: 600, zs: 1.8 + 0.12 * pa, x: 960, y: 460, s: 480, turn: -0.15, face: 'nervous', look: -0.45 + Math.sin(k.t * 1.3) * 0.1, lookY: 0.2, tilt: -4, sweat: 0.6, light: L.lampR, dim: 0.6, dark: 0.62, lights: [{ x: 1350, y: 420, r: 700, flicker: 1, warm: 0.6 }], look2: 'cold' },
        () => tiemDongHo(k, {}));
      quote(k, 'Hay chính ông Tư…', k.cue('a', 2.3), { color: PAL.cold, size: 54 });
      return;
    }
    if (before(k, 'c')) {
      const b = k.cue('b'), u = clamp((k.t - b) / 1.6), shake = Math.sin((k.t - b) * 10) * 0.24 * (1 - u) * (u > 0 ? 1 : 0);
      canMat(k, KHUE, { fx: 1000, fy: 560, zs: 1.75, x: 720, y: 450, s: 470, turn: 0.28 + shake, face: 'determined', talk: after(k, 'b', 1.0) && before(k, 'b', 4.4) ? 0.7 : 0, light: L.lampR },
        () => tiemDongHo(k, {}),
        () => {
          const pp = k.at(k.cue('b', 4.6), 0.7);
          if (pp <= 0) return;
          const { ctx } = k;
          ctx.save(); ctx.globalAlpha = pp; ctx.translate(1400, 760 + (1 - pp) * 40); ctx.rotate(0.035);
          ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; ctx.fillStyle = '#e3d3aa'; ctx.fillRect(-330, -100, 660, 200); ctx.shadowColor = 'transparent';
          ctx.fillStyle = 'rgba(150,105,50,0.16)'; ctx.fillRect(-330, -100, 660, 12);
          k.text('Xe gây tai nạn: xe tải,', -290, -38, { size: 34, font: FONT.mono, weight: 500, color: 'rgba(38,32,28,0.9)', align: 'left', fx: 'fade', p: 1 });
          k.text('chạy về phía đèo.', -290, 22, { size: 34, font: FONT.mono, weight: 500, color: 'rgba(38,32,28,0.9)', align: 'left', fx: 'fade', p: 1 });
          const w1 = k.text('xe tải', 0, 0, MONO()).w, pre = k.text('Xe gây tai nạn: ', 0, 0, MONO()).w, w2 = k.text('về phía đèo', 0, 0, MONO()).w, pre2 = k.text('chạy ', 0, 0, MONO()).w;
          gach(ctx, -290 + pre, -290 + pre + w1, -10, k.at(k.cue('b', 5.4), 0.5), PAL.clue, 5);
          gach(ctx, -290 + pre2, -290 + pre2 + w2, 50, k.at(k.cue('b', 6.0), 0.6), PAL.clue, 5);
          ctx.restore();
        });
      return;
    }
    // ông Tư ngủ mê trong phòng; câu hỏi lơ lửng
    const pc = span(k, 'c');
    cam(k, 860, 520, 1.12 + 0.08 * pc, () => phongOngTu(k, { face: 'sleep', tilt: -6 + Math.sin(k.t * 0.8) * 3, turn: 0.3, hour: 21.2 }));
    if (before(k, 'c', 2.6)) quote(k, 'Vì sao ông không bao giờ kể?', 'c', { color: PAL.cold, size: 54 });
    else quote(k, 'Vì sao ông cứ hỏi: hôm nay ngày mấy?', k.cue('c', 2.6), { color: PAL.cold, size: 54 });
  },
  sfx: [['heartbeat', ['a', 2.1], 0.3], ['snap', ['b', 5.4], 0.3], ['tick', 'c', 0.3], ['tick', ['c', 1], 0.3], ['tick', ['c', 2], 0.3]],
};

// =====================================================================
// CHƯƠNG 5 — MƯỜI CHÍN CHIẾC KHĂN
// =====================================================================
export const s24 = {
  draw(k) {
    const t = k.t, h = GAC.hatch;
    if (before(k, 'b')) {
      // gác xép tối, đèn pin từ lỗ cửa sập quét một vòng
      const tx = 560 + Math.sin(t * 0.5) * 420, ty = 600 + Math.sin(t * 0.8 + 1) * 160;
      gacXep(k);
      const lights = pinLights(h.x, h.top + 10, tx, ty, 210);
      lights.push({ x: GAC.win.x, y: GAC.win.y, r: 150 });
      bui(k, Math.min(h.x, tx) - 200, Math.min(h.top, ty) - 200, Math.abs(h.x - tx) + 400, Math.abs(h.top - ty) + 400, 50, 11, 0.55);
      k.darkness(0.85, lights, 'rgb(3,4,6)');
      pinCone(k, h.x, h.top + 10, tx, ty, 210, 0.22);
      grade(k, 'night', [{ x: GAC.win.x, y: GAC.win.y, r: 120, color: 'rgba(170,200,220,0.25)' }], { vig: 0.75 });
      tag(k, 'GÁC XÉP TIỆM ĐỒNG HỒ · TỐI 22.12', k.cue('a', 3.4));
      chuong(k, 5, 'Mười chín chiếc khăn');
      return;
    }
    if (before(k, 'c')) {
      // Khuê trèo lên qua lỗ cửa sập, đi sang góc chồng lịch, cúi lục tìm
      const b = k.cue('b'), rise = sm((t - b) / 1.8), walk = sm((t - b - 1.8) / 2.6);
      const x = lerp(h.x, 560, walk), foot = walk > 0 ? lerp(h.top - 15, GAC.floor, walk) : lerp(h.bot + 460, h.top - 15, rise);
      const searching = t > b + 4.5;
      gacXep(k);
      quaLoSap(k, () => nguoi(k, x, foot, 430, { ...KHUE, turn: walk > 0 ? -0.5 : -0.1, walk: walk > 0 && walk < 1 ? x / 9 : undefined, pose: searching ? (t > b + 5.5 ? 'hold' : { l: 'down', r: 'point' }) : 'stand', hold: 'letter', lean: searching ? -4 + Math.sin(t * 1.6) * 2 : 0, face: 'determined', lookY: searching ? 0.6 : -0.2, light: PIN }));
      const tx = x - (searching ? 120 : 0), ty = searching ? 820 : foot - 260;
      const sway = Math.sin(t * 2.3) * 14;
      const lights = pinLights(h.x + 40, h.bot - 10, tx + sway, ty, 230); lights.push({ x: GAC.win.x, y: GAC.win.y, r: 150 });
      bui(k, 300, 400, 900, 600, 46, 13, 0.5);
      k.darkness(0.88, lights, 'rgb(3,4,6)');
      pinCone(k, h.x + 40, h.bot - 10, tx + sway, ty, 230, 0.2);
      grade(k, 'night', [{ x: GAC.win.x, y: GAC.win.y, r: 120, color: 'rgba(170,200,220,0.25)' }], { vig: 0.75 });
      return;
    }
    // dưới chân thang: Đăng cầm đèn pin soi lên
    const c = k.cue('c'), scared = t > c + 3.0, tremble = (scared ? 9 : 3) * Math.sin(t * 31) + (scared ? 6 : 2) * Math.sin(t * 47);
    chanThang(k);
    nguoi(k, 730, THANG.ground + 50, 580, { ...DANG, turn: 0.32, pose: 'hold', hold: 'flashlight', face: scared ? 'fear' : 'nervous', look: 0.4, lookY: -0.8, sweat: scared ? 0.7 : 0.3, light: PIN_L });
    const ox = 770, oy = 800, tx = THANG.hatch.x + tremble, ty = THANG.hatch.y + 10 + tremble * 0.5;
    const lights = pinLights(ox, oy, tx, ty, 170); lights.push({ x: THANG.door.x, y: THANG.door.y, r: 360, warm: 1 }, { x: 740, y: 640, r: 260 });
    bui(k, 800, 100, 420, 700, 34, 17, 0.5);
    k.darkness(0.78, lights, 'rgb(3,4,6)');
    pinCone(k, ox, oy, tx, ty, 170, 0.24);
    grade(k, 'night', [{ x: THANG.door.x, y: THANG.door.y, r: 220 }], { vig: 0.72 });
    quote(k, '"Đăng…"', k.cue('c', 3.3), { color: PAL.amber, size: 56 });
  },
  sfx: [['creak', ['b', 0.2], 0.35], ['creak', ['b', 1.4], 0.3], ['heartbeat', ['c', 3.1], 0.4]],
};

export const s25 = {
  draw(k) {
    const t = k.t;
    if (before(k, 'b')) {
      // lật chồng lịch: 1978 → 1996, ngày 20 tháng 12 tờ nào cũng khoanh đỏ
      sanGo(k);
      const a = k.cue('a'), dur = Math.max(4, k.cue('b') - a - 1.6), P = clamp((t - a - 0.4) / dur), Pe = P * P * 0.4 + P * 0.6;
      const idx = Math.min(18, Math.floor(Pe * 19)), frac = Pe * 19 - idx;
      for (let i = Math.max(0, idx - 6); i <= idx; i++) {
        const top = i === idx, inP = top ? sm(Math.min(1, frac * 3 + (idx === 18 && P >= 1 ? 1 : 0))) : 1;
        const x = 960 + (k.rand(i + 500) - 0.5) * 90 + (1 - inP) * 420, y = 560 + (k.rand(i + 501) - 0.5) * 50 - (1 - inP) * 60;
        k.ctx.save(); k.ctx.globalAlpha = top ? inP : 1;
        toLich(k, x, y, 1.42, 1978 + i, (k.rand(i + 502) - 0.5) * 0.22 + (1 - inP) * 0.3, top ? clamp(frac * 3 - 0.6 + (idx === 18 && P >= 1 ? 1 : 0)) : 1);
        k.ctx.restore();
      }
      const sx = 960 + Math.sin(t * 0.7) * 60, sy = 540 + Math.sin(t * 0.9) * 30;
      bui(k, 500, 150, 900, 800, 30, 19, 0.4);
      k.darkness(0.78, [{ x: sx, y: sy, r: 640, warm: 0.6 }], 'rgb(3,4,6)');
      grade(k, 'warm', [], { vig: 0.75 });
      if (P > 0.2) k.text(`${1978} → ${1978 + idx}`, 1640, 980, { size: 34, font: FONT.mono, weight: 500, color: PAL.paper, outline: 'rgba(0,0,0,0.7)', outlineWidth: 6, fx: 'fade', p: 1 });
      return;
    }
    // hộp gỗ thông phủ bụi dưới đèn pin → mở nắp
    const b = k.cue('b'), open = k.at(k.cue('c', 0.15), 1.6, 'inOut');
    sanGo(k);
    for (let i = 0; i < 4; i++) toLich(k, 330 + i * 26, 900 + i * 10, 0.9, 1993 + i, -0.5 + i * 0.12, 1);
    const pz = span(k, 'b');
    cam(k, 960, 600, 1 + 0.08 * pz, () => {
      hopGo(k, 1000, 600, 1.2, {
        open, dust: 1, wipe: k.at(b + 1.4, 1.2, 'inOut'),
        inside: () => { lopKhan(k); glow(k.ctx, 0, -80, 320, `rgba(200,40,40,${0.35 * open})`); },
      });
    });
    const sx = 1000 + Math.sin(t * 1.1) * 40 + Math.sin(t * 3.1) * 8, sy = 560 + Math.sin(t * 0.8) * 24;
    bui(k, 600, 150, 800, 700, 50, 23, 0.6);
    k.darkness(0.82, [{ x: sx, y: sy, r: 620, warm: 0.6 }, { x: 1000, y: 380, r: 380 * open, warm: open }], 'rgb(3,4,6)');
    if (open > 0) { const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 1000, 480, 520, `rgba(220,60,50,${0.3 * open})`); ctx.restore(); }
    grade(k, 'warm', [], { vig: 0.75 });
  },
  sfx: [['whoosh', ['a', 0.4], 0.25], ['click', ['b', 1.4], 0.3], ['creak', ['c', 0.15], 0.4]],
};

export const s26 = {
  draw(k) {
    const t = k.t;
    if (before(k, 'b')) {
      // từ trên nhìn xuống lòng hộp: 19 chiếc khăn, mẩu giấy năm nghiêng nghiêng
      const pa = span(k, 'a', 'b');
      cam(k, lerp(720, 1180, pa), lerp(380, 640, pa), 1.55, () => hopKhan(k));
      const sx = lerp(760, 1160, pa) + Math.sin(t * 0.9) * 60, sy = lerp(420, 640, pa) + Math.sin(t * 1.3) * 40;
      bui(k, 200, 100, 1500, 900, 40, 29, 0.45);
      k.darkness(0.8, [{ x: sx, y: sy, r: 700, warm: 0.7 }], 'rgb(3,4,6)');
      grade(k, 'warm', [], { vig: 0.72 });
      return;
    }
    if (before(k, 'c')) {
      // cận đầu khăn: chữ H đan len trắng
      const pb = span(k, 'b', 'c'), { ctx } = k;
      black(k, '#0c0806');
      cam(k, 960, 540, 1 + 0.08 * pb, () => {
        for (let i = 0; i < 3; i++) khanLen(k, 300 + i * 620, 200 + (i % 2) * 40, 2.6, { mode: 'folded', letter: false, color: '#7a1c20', rot: (i - 1) * 0.05 });
        for (let i = 0; i < 3; i++) khanLen(k, 0 + i * 700, 960, 2.6, { mode: 'folded', letter: false, color: '#7a1c20', rot: (1 - i) * 0.04 });
        const X = 120, Y = 560, S = 4.2;
        khanLen(k, X, Y, S, { mode: 'long', letter: 'H', rot: -0.03 });
        ctx.save(); ctx.translate(X, Y); ctx.rotate(-0.03); ctx.scale(S, S); ctx.strokeStyle = '#8f1e22'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        for (let y = -14; y <= 24; y += 6) { ctx.beginPath(); ctx.moveTo(258, y); ctx.lineTo(282 + Math.sin(y + (k.gt ?? 0)) * 1.5, y + 3); ctx.stroke(); }
        ctx.restore();
      });
      const sx = 960 + Math.sin(t * 0.6) * 90, sy = 540 + Math.sin(t * 0.9) * 40;
      bui(k, 400, 200, 1100, 700, 26, 31, 0.4);
      k.darkness(0.72, [{ x: sx, y: sy, r: 620, warm: 0.6 }], 'rgb(3,4,6)');
      grade(k, 'warm', [], { vig: 0.75 });
      return;
    }
    const c = k.cue('c');
    if (t < c + 2.8) {
      // Đăng trên thang, ló qua lỗ cửa sập, ngả người ra sau
      const h = GAC.hatch, back = k.at(c, 0.5, 'back');
      gacXep(k);
      hopGo(k, 400, 860, 0.42, { open: 1, inside: () => lopKhan(k) });
      nguoi(k, 590, GAC.floor, 430, { ...KHUE, turn: -0.3, face: 'blank', lookY: 0.6, pose: 'stand', light: PIN });
      quaLoSap(k, () => nguoi(k, h.x, h.bot + 220, 560, { ...DANG, turn: -0.45, lean: 16 * back + Math.sin(t * 11) * 2.5, pose: 'hold', hold: 'flashlight', face: 'fear', sweat: 0.7, light: PIN_L }));
      const j = Math.sin(t * 23) * 90 + Math.sin(t * 37) * 50, tx = 420 + j, ty = 800 + Math.cos(t * 29) * 60 - back * 120;
      const lights = pinLights(h.x - 20, h.top + 6, tx, ty, 200); lights.push({ x: h.x + back * 60, y: 840, r: 300, warm: 0.5 });
      k.darkness(0.84, lights, 'rgb(3,4,6)');
      pinCone(k, h.x - 20, h.top + 6, tx, ty, 200, 0.24);
      grade(k, 'night', [], { vig: 0.75 });
      return;
    }
    // vệt đèn pin nhảy loạn trên mười chín chiếc khăn đỏ — như mười chín ngọn lửa
    const shx = Math.sin(t * 41) * 6, shy = Math.cos(t * 37) * 5;
    k.group({ x: shx, y: shy }, () => cam(k, 960, 540, 1.18, () => hopKhan(k)));
    const sx = 960 + Math.sin(t * 7.3) * 380 + Math.sin(t * 17) * 160, sy = 520 + Math.sin(t * 5.1 + 1) * 220 + Math.cos(t * 13) * 90;
    k.darkness(0.86, [{ x: sx, y: sy, r: 400 + Math.sin(t * 19) * 50, warm: 1 }], 'rgb(3,4,6)');
    const { ctx } = k;
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    glow(ctx, sx, sy, 420, `rgba(255,${110 + Math.round(30 * Math.sin(t * 21))},40,${0.42 + 0.12 * Math.sin(t * 27)})`);
    glow(ctx, sx + Math.sin(t * 9) * 60, sy - 40, 200, 'rgba(255,190,90,0.3)');
    ctx.restore();
    grade(k, 'warm', [], { vig: 0.8 });
  },
  sfx: [['heartbeat', ['a', 0.3], 0.3], ['creak', ['c', 0.15], 0.45], ['whoosh', ['c', 0.4], 0.3], ['heartbeat', ['c', 3], 0.4]],
};

// Hành lang tối trên gác, khung cửa phòng ông Tư sáng ấm ở cuối.
const HL = { ground: 960, door: { x: 1520, y: 600 } };
function hanhLang(k) {
  cached(k, 'hanhlang148|' + k.W, () => {
    const ctx = k.ctx, W = k.W;
    for (let x = -40; x < W; x += 66) { ctx.fillStyle = vary('#35271c', (k.rand(x + 701) - 0.5) * 0.2); ctx.fillRect(x, -50, 64, 1010); ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(x + 62, -50, 3, 1010); }
    ctx.fillStyle = '#1a120c'; ctx.fillRect(-50, -50, W + 100, 120);
    ctx.fillStyle = '#241a12'; ctx.fillRect(-50, HL.ground - 6, W + 100, 200); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 3; for (let y = HL.ground + 24; y < 1090; y += 36) { ctx.beginPath(); ctx.moveTo(-50, y); ctx.lineTo(W + 50, y); ctx.stroke(); }
    // thang lên gác xép (trái)
    ctx.strokeStyle = '#4a3426'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(120, HL.ground); ctx.lineTo(170, 60); ctx.moveTo(280, HL.ground); ctx.lineTo(310, 60); ctx.stroke();
    ctx.lineWidth = 9; for (let i = 0; i < 10; i++) { const u = (i + 0.5) / 10; ctx.beginPath(); ctx.moveTo(lerp(120, 170, u), lerp(HL.ground, 60, u)); ctx.lineTo(lerp(280, 310, u), lerp(HL.ground, 60, u)); ctx.stroke(); }
    // khung cửa phòng ông Tư: trong sáng đèn ngủ, thấy mép giường + chăn
    const g = ctx.createLinearGradient(1400, 0, 1660, 0); g.addColorStop(0, '#e9bd80'); g.addColorStop(1, '#a86e3c'); ctx.fillStyle = g; ctx.fillRect(1400, 250, 260, 710);
    ctx.fillStyle = '#5a6a7a'; ctx.beginPath(); ctx.moveTo(1480, 960); ctx.lineTo(1480, 760); ctx.quadraticCurveTo(1580, 730, 1660, 750); ctx.lineTo(1660, 960); ctx.fill();
    ctx.fillStyle = '#e8e2d6'; ctx.fillRect(1480, 740, 180, 22);
    ctx.fillStyle = '#d8c090'; ctx.beginPath(); ctx.moveTo(1420, 560); ctx.lineTo(1470, 560); ctx.lineTo(1460, 520); ctx.lineTo(1430, 520); ctx.fill();
    ctx.strokeStyle = '#2a1c12'; ctx.lineWidth = 22; ctx.strokeRect(1400, 250, 260, 710);
    ctx.fillStyle = '#3a2618'; ctx.beginPath(); ctx.moveTo(1400, 250); ctx.lineTo(1330, 220); ctx.lineTo(1330, 990); ctx.lineTo(1400, 960); ctx.closePath(); ctx.fill();
    // vệt sáng hắt ra sàn
    ctx.fillStyle = 'rgba(255,200,130,0.22)'; ctx.beginPath(); ctx.moveTo(1400, HL.ground); ctx.lineTo(1660, HL.ground); ctx.lineTo(1500, 1090); ctx.lineTo(1080, 1090); ctx.closePath(); ctx.fill();
  });
}

export const s27 = {
  draw(k) {
    const t = k.t;
    if (before(k, 'b')) {
      // Khuê ôm hộp gỗ đi thẳng vào phòng ông; Đăng theo sau
      const pa = span(k, 'a', 'b', 0.3), x = lerp(560, 1280, pa), dx = lerp(-200, 780, clamp(pa * 1.2 - 0.2));
      hanhLang(k);
      nguoi(k, dx, HL.ground + 30, 440, { ...DANG, turn: 0.55, walk: dx / 9, pose: 'hold', hold: 'flashlight', face: 'sad', light: L.lampR });
      nguoi(k, x, HL.ground + 10, 450, { ...KHUE, turn: 0.55, walk: pa < 1 ? x / 9 : undefined, pose: 'hold', hold: null, face: 'blank', lookY: 0.1, light: L.lampR });
      hopGo(k, x + 10, HL.ground + 10 - 450 * 0.5, 0.2, { open: 0, dust: 0.3 });
      fogBand(k, 900, 0.08, '#c9d3d4', 8, 5);
      k.darkness(0.72, [{ x: HL.door.x, y: HL.door.y, r: 560, warm: 1 }, { x: 1300, y: 1000, r: 460 }, { x, y: HL.ground - 260, r: 260 * pa }], 'rgb(4,5,8)');
      grade(k, 'warm', [{ x: 1530, y: 600, r: 340 }], { vig: 0.7 });
      return;
    }
    if (before(k, 'c')) {
      // hình dung: sáng 21/12, bà Thục ra bờ hồ, nhặt cành mimosa trên ghế đá — màu thường, sương sớm
      const b = k.cue('b'), picked = t > b + 4.6, pb = span(k, 'b', 'c');
      const bx = lerp(780, 900, sm((t - b) / 3));
      cam(k, 1000, 640, 1.05 + 0.05 * pb, () => ho(k, { time: 'dawn', vig: 0.4 }, () => {
        if (!picked) mimosa(k, HO.bench.x - 60, HO.bench.y - 54, 0.62, { rot: 1.45, n: 12 });
        nguoi(k, bx, HO.road, 540, { ...BA_THUC, turn: 0.45, walk: t < b + 3 ? bx / 9 : undefined, pose: picked ? 'hold' : (t > b + 3.4 ? 'present' : 'stand'), face: picked ? 'smile' : 'calm', lookY: picked ? 0.35 : 0.3, light: L.day });
        if (picked) mimosa(k, bx + 6, HO.road - 540 * 0.4, 0.72, { rot: -0.12 + Math.sin(t * 1.4) * 0.03, n: 12 });
        fogBand(k, 760, 0.35, '#e4e8e4', 3, 10); fogBand(k, 980, 0.25, '#e4e8e4', 9, 14);
      }));
      tag(k, 'BỜ HỒ · SÁNG 21 THÁNG 12', 'b');
      return;
    }
    // bình 19 cành mimosa khô trên kệ nhà bà Thục
    const pc = span(k, 'c');
    cam(k, 1420, 470, 2.05 + 0.2 * pc, () => phongThuc(k, {}));
    bui(k, 300, 100, 1300, 800, 22, 37, 0.35);
    quote(k, 'Mười chín năm, bà tin con gái mình đã về.', 'c', { color: PAL.amber, size: 54 });
  },
  sfx: [['creak', ['a', 0.6], 0.3], ['wind', ['b', 0.2], 0.25], ['chime', ['c', 0.3], 0.3]],
};
