// Hình MỞ ĐẦU (hook) + BƯỚC 1 (hạt cát → Everest, quả bóng) + BƯỚC 2 (Mặt Trăng, 7 hành tinh, Mặt Trời) — s01–s09
// Tập 175 Từ Hạt Cát Đến Rìa Vũ Trụ. Lời ở video.js; hàm chung ở chung.js.
// Hook (s01 + đầu s02): KHÔNG chip nguồn / tên riêng / năm / địa danh trên hình.
import { W, H, SRC, MP, lerp, clamp01, sky, sys3d } from './chung.js';
import { P, fill, space, bigNum, label, chip, chapterTag, scaleBar, human } from '/channel/hat-bui-xanh.js';
import { toScreen } from '/engine/gl3d.js';

const TAU = Math.PI * 2;
const sm = (x) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const DARK = { bg: 'rgba(6,10,18,0.78)', color: P.cream, size: 24 };

// ---------- ảnh: kích thước gốc + vị trí đĩa hành tinh trong ảnh (đo từ file) ----------
const IMG = {
  'deep-field': [2508, 2560], 'cat-gobi': [1920, 1920], landmark81: [2560, 1706], everest: [1920, 1044], 'guong-laser': [1920, 1940],
  'bai-bien': [2560, 1920], trieste: [2560, 2026], 'mat-troi': [1920, 1920], 'trai-dat-that': [2560, 2560], 'trang-ram': [1920, 1826],
  'sao-thuy': [1040, 1040], 'sao-kim': [480, 480], 'sao-hoa': [1280, 1280], 'sao-moc': [1280, 1228], 'sao-tho': [2560, 1240],
  'thien-vuong': [1280, 1280], 'hai-vuong': [1000, 1000],
};
// [tâm x, tâm y (phần ảnh), đường kính xích đạo (phần CHIỀU RỘNG ảnh), dẹt cực/xích đạo]
const DISC = {
  'trai-dat-that': [0.497, 0.5, 0.85, 1], 'trang-ram': [0.5, 0.508, 0.825, 1], 'sao-thuy': [0.494, 0.499, 0.91, 1],
  'sao-kim': [0.485, 0.487, 0.905, 1], 'sao-hoa': [0.51, 0.491, 0.82, 1], 'sao-moc': [0.507, 0.499, 0.95, 0.94],
  'sao-tho': [0.5066, 0.508, 0.355, 0.94], 'thien-vuong': [0.495, 0.495, 0.785, 1], 'hai-vuong': [0.487, 0.497, 0.84, 1],
  'mat-troi': [0.5, 0.494, 0.88, 1],
};
// Ghi công cho ảnh CC BY dùng trong khung tròn (k.photo tự ghi công chỉ khi ảnh phủ khung chữ nhật).
const CR = {
  moon: 'Mặt Trăng: Gregory H. Revera · CC BY-SA 3.0', mars: 'Sao Hỏa: Kevin Gill · CC BY 2.0',
  sun: 'Mặt Trời: NASA/SDO, ALMA (ESO/NAOJ/NRAO) · CC BY 4.0',
};
// Ghi công rút gọn cho ảnh có tên tác giả quá dài.
const CR_SHORT = { everest: 'shrimpo1967, Papa Lima Whiskey (Wikimedia) · CC BY-SA 2.0' };

// ---------- hàm phụ ----------
function glow(ctx, x, y, r, rgb, a, r0 = 0) {
  if (a <= 0 || r <= 0) return;
  const g = ctx.createRadialGradient(x, y, r0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function credit(k, s, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, size = 18; ctx.save(); ctx.globalAlpha *= a;
  ctx.font = `500 ${size}px "Be Vietnam Pro"`;
  const txt = `📷 ${s}`, tw = ctx.measureText(txt).width, bx = W - tw - 66, by = H - 66;   // lề an toàn: máy quay tự đẩy 4%
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(bx, by, tw + 18, 27, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(txt, bx + 9, by + 14);
  ctx.restore();
}
// Ghi công tự động (ảnh/clip giấy phép BY) — thay dòng ghi công của k.photo để không bị máy quay cắt mép.
function autoCredit(k, name, a = 1) {
  const cr = k.credits?.[name] ?? k.clipsMeta?.[name];
  if (!cr || !/BY/i.test(cr.license ?? '')) return;
  credit(k, (CR_SHORT[name] ?? [cr.author, cr.license].filter(Boolean).join(' · ')).slice(0, 90), a);
}
function arrow(ctx, x1, y1, x2, y2, color, lw = 5, a = 1) {
  if (a <= 0) return;
  const ang = Math.atan2(y2 - y1, x2 - x1), s = lw * 3;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(ang) * s * 0.8, y2 - Math.sin(ang) * s * 0.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(ang - 0.45) * s * 1.4, y2 - Math.sin(ang - 0.45) * s * 1.4);
  ctx.lineTo(x2 - Math.cos(ang + 0.45) * s * 1.4, y2 - Math.sin(ang + 0.45) * s * 1.4); ctx.closePath(); ctx.fill(); ctx.restore();
}
function ring(ctx, x, y, r, color, lw = 5, p = 1, a = 1) {
  if (p <= 0 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = color; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, p)); ctx.stroke(); ctx.restore();
}
function dashLine(ctx, x1, y1, x2, y2, color, lw = 3, a = 1, dash = [12, 10]) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
}
// Chữ tiêu đề viền tối (độ mờ a, không hiệu ứng).
function txt(k, s, x, y, size, color = P.cream, a = 1, o = {}) {
  if (a <= 0) return;
  k.text(s, x, y, { size, font: 'title', color, outline: P.ink, outlineWidth: Math.max(6, size * 0.15), alpha: a, align: o.align, maxWidth: o.maxWidth, fx: 'fade', p: 1 });
}
// Ảnh với zoom z + điểm nhìn f tự điều khiển → trả hàm (u, v) toạ độ ảnh 0..1 → điểm trên màn hình.
function shot(k, name, x, y, w, h, z, f, o = {}) {
  const [iw, ih] = IMG[name];
  k.photo(name, x, y, w, h, { zoom: [z, z], pan: [f, f], credit: false, p: o.p, alpha: o.alpha, dim: o.dim, radius: o.radius, border: o.border });
  if (o.credit !== false) autoCredit(k, name, (o.alpha ?? 1) * (o.p ?? 1));
  const s = Math.max(w / iw, h / ih) * z, sw = w / s, sh = h / s;
  const sx = Math.min(Math.max(f[0] * iw - sw / 2, 0), iw - sw), sy = Math.min(Math.max(f[1] * ih - sh / 2, 0), ih - sh);
  const map = (u, v) => [x + (u * iw - sx) * s, y + (v * ih - sy) * s];
  map.s = s; return map;
}
// Hành tinh/ngôi sao chụp tròn: đĩa tâm (x, y), bán kính xích đạo r (đúng đĩa trong ảnh, không viền đen).
function disk(k, name, x, y, r, o = {}) {
  const a = o.alpha ?? 1;
  if (r <= 0.3 || a <= 0) return;
  const [cx, cy, d, ob] = DISC[name], [iw, ih] = IMG[name], s = 2 * r / (d * iw);
  const { ctx } = k; ctx.save();
  if (o.lighter) ctx.globalCompositeOperation = 'lighter';
  else { ctx.beginPath(); ctx.ellipse(x, y, r * 0.995, r * ob * 0.995, 0, 0, TAU); ctx.clip(); }
  k.photo(name, x - cx * iw * s, y - cy * ih * s, iw * s, ih * s, { zoom: [1, 1], pan: [[0.5, 0.5], [0.5, 0.5]], credit: false, alpha: a });
  ctx.restore();
}
// Ảnh cắt tròn (vùng ảnh quanh f, phóng z) — biểu tượng tròn.
function roundShot(k, name, x, y, r, z, f, a = 1) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  shot(k, name, x - r, y - r, 2 * r, 2 * r, z, f, { credit: false, alpha: a }); ctx.restore();
}
// Trường sao "bay ra" khi máy quay lao vào (cx, cy) với hệ số phóng Z (log-tuần hoàn 4×, không bao giờ hết sao).
function warp(k, cx, cy, Z, a = 1, n = 240, col = false) {
  if (a <= 0) return;
  const L = Math.log(Math.max(1, Z)) / Math.log(4), base = Math.floor(L), fr = L - base, gt = k.gt ?? 0;
  const COL = ['#FFFFFF', '#FFFFFF', '#CFE0FF', '#FFE3A6', '#FFC58A', '#FF9C7A'];
  for (let j = 0; j < 3; j++) {
    const sc = Math.pow(4, fr + j - 1), id = base - j, fade = clamp01((sc - 0.25) / 0.6);
    if (fade <= 0) continue;
    for (let i = 0; i < n; i++) {
      const sd = (((id % 97) + 97) % 97) * 1000 + i;
      const x = cx + (k.rand(sd) - 0.5) * W * 1.2 * sc, y = cy + (k.rand(sd + 500) - 0.5) * H * 1.4 * sc;
      if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
      const big = Math.pow(k.rand(sd + 777), col ? 5 : 3);
      const r = (0.9 + (col ? 4.2 : 2.2) * big) * Math.min(2.2, 0.75 + 0.35 * sc);
      const tw = 0.75 + 0.25 * Math.sin(gt * (0.9 + k.rand(sd + 9)) + i);
      k.dot(x, y, r, col ? COL[i % 6] : (i % 7 ? '#FFFFFF' : '#FFE3A6'), Math.min(1, a * fade * tw * (0.55 + 0.5 * k.rand(sd + 33))));
    }
  }
}
// Hạt cát vẽ (tâm x, y, bán kính r) — vàng ấm, có quầng sáng để nổi trên trời đêm.
function grain(k, x, y, r, a = 1, halo = 1) {
  if (a <= 0 || r <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a;
  glow(ctx, x, y, r * 4.2, '255,200,110', 0.32 * halo);
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {   // viền tròn méo mượt (tổng vài sóng sin)
    const ang = i / 40 * TAU, rr = r * (1 + 0.09 * Math.sin(2 * ang + 0.7) + 0.06 * Math.sin(3 * ang + 2.1) + 0.035 * Math.sin(5 * ang + 0.3));
    const px = x + Math.cos(ang) * rr * 1.08, py = y + Math.sin(ang) * rr * 0.9;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath();
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.2);
  g.addColorStop(0, '#FFF0C2'); g.addColorStop(0.45, '#E9B256'); g.addColorStop(1, '#94591F');
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(70,40,12,0.7)'; ctx.lineWidth = Math.max(1, r * 0.08); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x - r * 0.33, y - r * 0.38, r * 0.26, r * 0.16, -0.5, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
  ctx.restore();
}
// Bàn tay bóng tối kẹp hạt cát: (x, y) = điểm kẹp, s tỉ lệ (1 ≈ tay chiếm nửa dưới khung).
function handShape(ctx, color, s, dx, dy) {
  ctx.save(); ctx.translate(dx, dy); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const L = (pts, w) => { ctx.lineWidth = w * s; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * s, y * s) : ctx.moveTo(x * s, y * s))); ctx.stroke(); };
  L([[-20, 260], [-190, 980]], 150);                                    // cẳng tay
  ctx.beginPath(); ctx.ellipse(-12 * s, 205 * s, 96 * s, 114 * s, 0.2, 0, TAU); ctx.fill();   // mu bàn tay
  [[58, 160, 36], [70, 214, 34], [66, 264, 30]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x * s, y * s, r * s, 0, TAU); ctx.fill(); }); // ngón co
  L([[30, 132], [32, 70], [15, 16]], 40);                               // ngón trỏ
  L([[-86, 152], [-50, 72], [-15, 18]], 46);                            // ngón cái
  ctx.restore();
}
function hand(k, x, y, s, a = 1) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
  handShape(ctx, 'rgba(150,178,240,0.55)', s, -3 * s, -3 * s);   // viền sáng trời đêm
  handShape(ctx, '#04060C', s, 0, 0);
  ctx.restore();
}
// Thiên hà xoắn vẽ (biểu tượng).
function galaxy(k, x, y, r, rot = 0, a = 1) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a;
  glow(ctx, x, y, r * 0.55, '255,236,196', 0.95);
  for (let arm = 0; arm < 2; arm++) for (let i = 0; i < 80; i++) {
    const u = i / 80, ang = rot + arm * Math.PI + u * 4.4, rr = r * (0.12 + 0.88 * u);
    const jx = (k.rand(i + arm * 100 + 3000) - 0.5) * r * 0.14, jy = (k.rand(i + arm * 100 + 3100) - 0.5) * r * 0.1;
    k.dot(x + Math.cos(ang) * rr + jx, y + Math.sin(ang) * rr * 0.6 + jy, Math.max(0.9, r * 0.04 * (1 - u * 0.5)), i % 5 ? '#C4D6FF' : '#FFC9D6', 0.85 * (1 - u * 0.55));
  }
  ctx.restore();
}
// Mạng vũ trụ (biểu tượng "vũ trụ"): chấm thiên hà nối thành sợi trong vòng tròn.
function cosmicWeb(k, x, y, r, a = 1) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = '#05070F'; ctx.fill(); ctx.clip();
  const pts = [];
  for (let i = 0; i < 46; i++) { const an = k.rand(i + 5000) * TAU, d = Math.sqrt(k.rand(i + 5100)) * r; pts.push([x + Math.cos(an) * d, y + Math.sin(an) * d]); }
  ctx.strokeStyle = 'rgba(160,140,255,0.45)'; ctx.lineWidth = 1.5;
  pts.forEach(([ax, ay], i) => pts.forEach(([bx, by], j) => { if (j > i && Math.hypot(ax - bx, ay - by) < r * 0.36) { ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); } }));
  pts.forEach(([px, py], i) => k.dot(px, py, 1.6 + 1.6 * k.rand(i + 5200), i % 3 ? '#E6DDFF' : '#FFD7A0', 0.95));
  ctx.restore();
}
// Bóng con tàu (Voyager) — chảo ăng-ten + thân + cần từ kế + cần pin hạt nhân. (x, y) tâm chảo, s tỉ lệ.
function craft(k, x, y, s, a = 1) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.18);
  ctx.strokeStyle = '#AEB9C6'; ctx.lineCap = 'round';
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(10, 34); ctx.lineTo(210, 70); ctx.stroke();           // cần từ kế dài
  ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-12, 40); ctx.lineTo(-92, 66); ctx.stroke();          // cần pin
  ctx.fillStyle = '#9AA6B4'; [[-62, 56], [-78, 61], [-94, 66]].forEach(([px, py]) => { ctx.beginPath(); ctx.ellipse(px, py, 7, 9, 0.3, 0, TAU); ctx.fill(); });
  ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-6, 44); ctx.lineTo(-58, 150); ctx.moveTo(6, 44); ctx.lineTo(40, 152); ctx.stroke(); // ăng-ten roi
  ctx.fillStyle = '#7F8B9A'; ctx.beginPath(); ctx.roundRect(-22, 28, 44, 24, 4); ctx.fill();           // thân
  ctx.fillStyle = '#E3E8EE'; ctx.beginPath(); ctx.ellipse(0, 0, 50, 42, 0, 0, TAU); ctx.fill();        // chảo
  ctx.fillStyle = '#B5C0CC'; ctx.beginPath(); ctx.ellipse(4, 2, 38, 31, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#E3E8EE'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(4, 2); ctx.lineTo(12, -18); ctx.stroke();
  ctx.restore();
}
// Quả bóng đá vẽ (nhìn thẳng vào một múi ngũ giác): tâm (x, y), bán kính r.
function ball(k, x, y, r, a = 1, rot = 0) {
  if (a <= 0 || r <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = '#F4F1EA'; ctx.fill(); ctx.save(); ctx.clip();
  const s0 = r * 0.27, s1 = r * 0.27, d = r * 0.8, sq = 0.6;
  const V = [...Array(5)].map((_, i) => rot - Math.PI / 2 + i * TAU / 5);
  ctx.fillStyle = '#1B1F27'; ctx.beginPath(); V.forEach((an, i) => (i ? ctx.lineTo : ctx.moveTo).call(ctx, x + Math.cos(an) * s0, y + Math.sin(an) * s0)); ctx.closePath(); ctx.fill();
  // ngũ giác vòng ngoài (thu ngắn theo phương bán kính vì cong), đỉnh hướng vào tâm
  const outer = V.map((an) => {
    const ox = x + Math.cos(an) * d, oy = y + Math.sin(an) * d, pts = [];
    for (let j = 0; j < 5; j++) { const b = Math.PI + j * TAU / 5, lx = Math.cos(b) * s1 * sq, ly = Math.sin(b) * s1; pts.push([ox + lx * Math.cos(an) - ly * Math.sin(an), oy + lx * Math.sin(an) + ly * Math.cos(an)]); }
    ctx.beginPath(); pts.forEach(([px, py], j) => (j ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fill();
    return pts;
  });
  ctx.strokeStyle = '#30343D'; ctx.lineWidth = Math.max(1.2, r * 0.022); ctx.lineCap = 'round';
  V.forEach((an, i) => {
    const pi = outer[i], pn = outer[(i + 1) % 5];
    ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * s0, y + Math.sin(an) * s0); ctx.lineTo(pi[0][0], pi[0][1]); ctx.stroke();   // đường khâu hướng tâm
    ctx.beginPath(); ctx.moveTo(pi[4][0], pi[4][1]); ctx.lineTo(pn[1][0], pn[1][1]); ctx.stroke();                               // cạnh ngoài lục giác
  });
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.2, x, y, r * 1.05);
  g.addColorStop(0, 'rgba(255,255,255,0.15)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.4)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = P.ink; ctx.lineWidth = Math.max(1.5, r * 0.02); ctx.stroke();
  ctx.restore();
}
// Ảnh Mặt Trời cộng sáng (nền đen của ảnh trong suốt): đĩa tâm (x, y), bán kính r.
function sun(k, x, y, r, a = 1) {
  if (a <= 0 || r <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, r * 0.98, x, y, r * 1.5);   // quầng sáng chỉ bên ngoài đĩa
  g.addColorStop(0, 'rgba(255,160,50,0.38)'); g.addColorStop(1, 'rgba(255,160,50,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.5, 0, TAU); ctx.arc(x, y, r * 0.98, 0, TAU, true); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r * 1.035, 0, TAU); ctx.clip();
  disk(k, 'mat-troi', x, y, r, { lighter: true });
  ctx.restore();
}
// Lớp tối dần từ mép trên/dưới (để chữ nổi trên ảnh).
function shade(k, top, bottom, a = 0.6) {
  const { ctx } = k;
  if (top) { const g = ctx.createLinearGradient(0, 0, 0, top); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, top); }
  if (bottom) { const g = ctx.createLinearGradient(0, H - bottom, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, H - bottom, W, bottom); }
}

// ================= s01 — HOOK: hạt cát giơ lên trời đêm =================
const G0 = [800, 610], C1 = [960, 540];
export const s01 = {
  sfx: [['whoosh', ['d', 1.3], 0.32], ['sparkle', ['e', 0.2], 0.28]],
  draw(k) {
    const { ctx } = k, t = k.t;
    const tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d'), te = k.cue('e');
    // máy quay đẩy vào hạt cát
    const u = sm((t - tb) / 2.6);
    const Z = 1 + 0.8 * u + 0.12 * sm((t - tc) / Math.max(0.1, td - tc));
    const cx = lerp(G0[0], C1[0], u), cy = lerp(G0[1], C1[1], u);
    // lao vào mảnh trời (vòng sáng) {d} → {e}
    const z0 = td + 1.3, z1 = te + 0.75, zq = sm((t - z0) / (z1 - z0));
    const Zr = Math.exp(Math.log(34) * zq);
    // nền: trời + sao (lớp dưới clip)
    sky(k, { n: 0, top: '#070B1C', bottom: '#111A3A' });
    warp(k, cx, cy, Z * Zr, 1, 560);
    // clip Ngân Hà thật — mờ dần khi máy quay đẩy vào
    const ca = 1 - sm((t - tb - 0.3) / 2.4);
    if (ca > 0) {
      ctx.save(); ctx.translate(cx, cy); ctx.scale(Z, Z); ctx.translate(-G0[0], -G0[1]);
      k.clip('ngan-ha', 0, 0, W, H, { at: -8, dim: 0.38, alpha: ca, zoom: [1.02, 1.05], pan: [[0.42, 0.5], [0.45, 0.5]], credit: false });
      ctx.restore();
      autoCredit(k, 'ngan-ha', ca);
    }
    shade(k, 440, 0, 0.6 * (1 - sm((t - td) / 1)));
    // vòng sáng + lỗ tối (mảnh trời sau hạt cát)
    const R = 30 * Z * Zr, rp = k.at(td, 0.8);
    if (rp > 0) {
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = `rgba(2,3,8,${0.84 * rp})`; ctx.fill(); ctx.restore();
    }
    // ảnh trường sâu mở ra trong vòng
    const dfa = sm((t - te + 1.0) / 1.2);
    const dz = 1 + 0.1 * sm((t - te - 0.6) / Math.max(0.5, k.d - te - 0.6));
    if (dfa > 0) {
      const sc = Math.min(1, R / 960);
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R * 0.995, 0, TAU); ctx.clip();
      ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-W / 2, -H / 2);
      // khung vuông (cùng thang ngang với khung 16:9 → khớp khung đầu s02) để ảnh phủ kín vòng tròn khi còn nhỏ
      ctx.fillStyle = `rgba(0,0,0,${dfa})`; ctx.fillRect(0, H / 2 - W / 2, W, W);
      shot(k, 'deep-field', 0, H / 2 - W / 2, W, W, dz, [0.5, 0.5], { alpha: dfa });
      ctx.restore();
    }
    ring(ctx, cx, cy, R, P.gold, 5, rp, 1 - sm((R - 700) / 400));
    label(k, 'MẢNH TRỜI CỠ HẠT CÁT', cx, cy + 120, null, { size: 52, p: k.at(td + 0.4, 0.6) * (1 - k.at(z0 - 0.1, 0.4)) });
    // chấm tối (chỗ hạt cát vừa che) + ngôi sao chớp rồi tắt + dấu hỏi
    const pa = k.at(tc + 0.35, 0.5) * (1 - k.at(z0, 0.4));
    if (pa > 0) {
      ctx.save(); ctx.globalAlpha *= pa; ctx.beginPath(); ctx.arc(cx, cy, 15 * Z, 0, TAU); ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fill();
      ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(245,241,230,0.85)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
    }
    const sa = sm((t - tc - 1.05) / 0.3) * (1 - sm((t - tc - 1.95) / 0.45));
    if (sa > 0) { glow(ctx, cx + 4, cy - 3, 16, '255,255,255', 0.7 * sa); k.dot(cx + 4, cy - 3, 2.6, '#FFFFFF', sa); }
    const qa = k.at(tc + 0.15, 0.5) * (1 - k.at(td + 0.9, 0.5));
    if (qa > 0) k.text('?', cx + 92, cy - 52, { size: 140, font: 'title', color: P.gold, outline: P.ink, outlineWidth: 14, fx: 'pop', p: qa });
    // bàn tay + hạt cát (rút xuống ở {c})
    const wd = sm((t - tc - 0.05) / 1.4);
    const hx = cx + (-300 * wd) * Z, hy = cy + (640 * wd) * Z;
    hand(k, hx, hy, Z, 1 - wd * 0.3);
    grain(k, hx, hy, 11 * Z, 1, 1 + 0.25 * Math.sin((k.gt ?? 0) * 2.2));
    // câu hỏi hook — hiện ngay từ khung 0
    const ta = 1 - sm((t - td + 0.2) / 0.7);
    if (ta > 0) {
      k.text('HẠT CÁT NÀY', 960, 150, { size: 104, font: 'title', color: P.cream, outline: '#06101A', outlineWidth: 20, alpha: ta });
      k.text('CHE MẤT GÌ?', 960, 285, { size: 118, font: 'title', color: P.gold, outline: '#06101A', outlineWidth: 20, alpha: ta });
    }
    // chốt: hàng nghìn thiên hà
    bigNum(k, 'HÀNG NGHÌN THIÊN HÀ', 960, 965, null, { size: 100, color: P.gold, p: k.at(te + 0.6, 0.5) });
  },
};

// ================= s02 — hàng tỷ sao · bậc thang 7 nấc · con tàu bí ẩn · con số bị che =================
const SPI = [0.859, 0.386];   // thiên hà xoắn trong ảnh trường sâu
const STEPS = ['HẠT CÁT', 'CON NGƯỜI', 'TRÁI ĐẤT', 'MẶT TRỜI', 'NGÂN HÀ', 'ĐÁM THIÊN HÀ', 'VŨ TRỤ'];
function stairs(k, a, t0) {
  const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a;
  sky(k);
  txt(k, 'TỪ HẠT CÁT ĐẾN RÌA VŨ TRỤ', 960, 105, 64, P.cream, k.at(t0 + 0.1, 0.6));
  for (let i = 0; i < 7; i++) {
    const q = k.at(t0 + 0.3 + i * 0.5, 0.55, 'back'), qa = clamp01(q);
    const x = 150 + i * 245, y = 930 - i * 92, ix = x + 105, iy = y - 84 + (1 - qa) * 30;
    ctx.save(); ctx.globalAlpha *= qa; ctx.strokeStyle = 'rgba(245,241,230,0.7)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 210, y); if (i < 6) { ctx.lineTo(x + 245, y); ctx.lineTo(x + 245, y - 92); } ctx.stroke(); ctx.restore();
    const r = 62 * Math.max(0, q);
    if (r > 1) {
      ctx.save(); ctx.globalAlpha *= qa; ctx.beginPath(); ctx.arc(ix, iy, r, 0, TAU); ctx.fillStyle = '#0A0F22'; ctx.fill(); ctx.restore();
      if (i === 0) grain(k, ix, iy, r * 0.42, qa, 0.8);
      if (i === 1) human(k, ix, iy + r * 0.72, r * 1.45, { color: P.cream, lw: 2, alpha: qa });
      if (i === 2) disk(k, 'trai-dat-that', ix, iy, r * 0.92, { alpha: qa });
      if (i === 3) sun(k, ix, iy, r * 0.8, qa);
      if (i === 4) galaxy(k, ix, iy, r * 0.95, (k.gt ?? 0) * 0.15, qa);
      if (i === 5) roundShot(k, 'deep-field', ix, iy, r * 0.96, 3.2, [0.52, 0.55], qa);
      if (i === 6) cosmicWeb(k, ix, iy, r * 0.96, qa);
      ring(ctx, ix, iy, r, 'rgba(245,241,230,0.8)', 3, 1, qa);
    }
    label(k, STEPS[i], ix, y + 38, null, { size: 30, p: qa });
  }
  const ap = k.at(t0 + 4.3, 1.0);
  arrow(ctx, 760, 1010, lerp(760, 1800, ap), lerp(1010, 530, ap), P.gold, 6, ap > 0.02 ? 0.9 : 0);
  label(k, 'MỖI BƯỚC ×10, ×100…', 1500, 905, null, { size: 52, color: P.gold, p: k.at(t0 + 4.6, 0.6) });
  credit(k, CR.sun, k.at(t0 + 1.8, 0.5));
  ctx.restore();
}
export const s02 = {
  sfx: [['whoosh', 'b', 0.25], ['chime', ['c', 4.3], 0.25]],
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    // {a} trường sâu → phóng vào một thiên hà xoắn
    if (t < tb + 0.7) {
      const q = sm((t - 0.15) / 2.7), z = lerp(1.1, 2.7, q), f = [lerp(0.5, SPI[0], q), lerp(0.5, SPI[1], q)];
      fill(k, '#000'); const map = shot(k, 'deep-field', 0, 0, W, H, z, f);
      const [sx, sy] = map(SPI[0], SPI[1]);
      ring(ctx, sx, sy, 150, P.gold, 5, k.at(1.2, 0.8));
      bigNum(k, 'HÀNG TỶ NGÔI SAO', 960, 880, null, { size: 96, color: P.gold, p: k.at(1.4, 0.5) });
      label(k, 'TRONG MỖI THIÊN HÀ', 960, 980, null, { size: 44, p: k.at(1.8, 0.6) });
    }
    // {b} bậc thang 7 nấc
    const sa = k.at(tb, 0.6) * (1 - k.at(tc - 0.1, 0.6));
    if (sa > 0) stairs(k, sa, tb);
    // {c} con tàu nhỏ bay ra xa + cột mốc sáng lên
    const ca = k.at(tc - 0.1, 0.6) * (1 - k.at(td - 0.2, 0.6));
    if (ca > 0) {
      ctx.save(); ctx.globalAlpha *= ca;
      sky(k);
      const tTouch = tc + 4.3, q1 = sm((t - tc) / (tTouch - tc)), q2 = sm((t - tTouch) / 4);
      const px = q2 > 0 ? lerp(1560, 1720, q2) : lerp(380, 1560, q1), py = q2 > 0 ? lerp(470, 420, q2) : lerp(780, 470, q1);
      const s = lerp(1.5, 0.85, Math.min(1, q1 * 0.85 + q2 * 0.15));
      // vệt đường bay đứt nét
      ctx.save(); ctx.setLineDash([16, 14]); ctx.lineDashOffset = -(k.gt ?? 0) * 30; ctx.strokeStyle = 'rgba(245,241,230,0.55)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-40, 900); ctx.quadraticCurveTo(lerp(140, px, 0.5), lerp(900, py, 0.2) + 40, px - 60 * s, py + 30 * s); ctx.stroke(); ctx.restore();
      // cột mốc
      const gl = 0.25 + 0.75 * k.at(tTouch - 0.2, 0.5) + 0.12 * Math.sin((k.gt ?? 0) * 3);
      glow(ctx, 1560, 540, 200, '120,190,255', 0.25 * gl);
      dashLine(ctx, 1560, 150, 1560, 930, `rgba(150,205,255,${Math.min(1, 0.35 + 0.65 * gl)})`, 5, 1, [20, 12]);
      const wv = clamp01((t - tTouch) / 1.6);
      if (wv > 0 && wv < 1) ring(ctx, 1560, 470, 30 + 260 * wv, 'rgba(150,205,255,0.9)', 4, 1, 1 - wv);
      craft(k, px, py, s, 1);
      k.text('?', px + 10, py - 70 * s - 70, { size: 130, font: 'title', color: P.gold, outline: P.ink, outlineWidth: 12, fx: 'pop', p: k.at(tc + 0.8, 0.5) });
      label(k, 'MỘT CỘT MỐC CHƯA AI CHẠM TỚI', 1180, 100, null, { size: 54, color: '#BFE2FF', p: k.at(tTouch - 0.1, 0.6) });
      chip(k, 'MINH HOẠ', 60, 1030, { ...MP, p: k.at(tc + 0.3, 0.5) });
      ctx.restore();
    }
    // {d} hạt cát quay lại trên bãi biển + con số bị che
    const da = k.at(td - 0.2, 0.6);
    if (da > 0) {
      ctx.save(); ctx.globalAlpha *= da;
      fill(k, '#000');
      const q = clamp01((t - td + 0.2) / (k.d - td + 0.2));
      shot(k, 'bai-bien', 0, 0, W, H, lerp(1.05, 1.16, q), [0.5, lerp(0.55, 0.6, q)], { dim: 0.62 });
      grain(k, 560, 520, 58, 1, 1.2 + 0.2 * Math.sin((k.gt ?? 0) * 2));
      label(k, 'CON SỐ Ở BƯỚC CUỐI', 1270, 370, null, { size: 46, p: k.at(td + 0.6, 0.6) });
      const bp = k.at(td + 0.9, 0.6);
      if (bp > 0) {
        ctx.save(); ctx.globalAlpha *= bp; ctx.fillStyle = 'rgba(6,10,18,0.82)'; ctx.beginPath(); ctx.roundRect(940, 450, 660, 150, 24); ctx.fill();
        ctx.strokeStyle = P.gold; ctx.lineWidth = 3; ctx.stroke();
        ctx.clip(); const sx = 940 + ((((k.gt ?? 0) * 0.45) % 1.6) - 0.3) * 660;
        const g = ctx.createLinearGradient(sx - 80, 0, sx + 80, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.fillRect(940, 450, 660, 150); ctx.restore();
      }
      k.text('? ? ? ? ? ?', 1270, 528, { size: 100, font: 'title', color: P.gold, fx: 'fade', p: bp });
      ctx.restore();
    }
  },
};

// ================= s03 — BƯỚC 1: hạt cát → người → Landmark 81 → Everest =================
const GR = [0.4557, 0.3932];   // hạt cát cam trong ảnh macro
const SAND = ['#E8C27A', '#D9A55B', '#F1D9A2', '#C98B4A', '#EAD3A0'];
export const s03 = {
  sfx: [['whoosh', 'c', 0.2], ['whoosh', 'd', 0.2]],
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    // {a} ảnh macro cát + vòng khoanh một hạt
    if (t < tb + 0.7) {
      const q = clamp01(t / (tb + 0.7)), z = lerp(1.45, 1.75, sm(q));
      fill(k, '#000'); const map = shot(k, 'cat-gobi', 0, 0, W, H, z, [lerp(0.5, GR[0], sm(q)), lerp(0.45, GR[1], sm(q))]);
      shade(k, 160, 0, 0.55);
      const [gx, gy] = map(GR[0], GR[1]);
      ring(ctx, gx, gy, 38 * map.s, P.gold, 6, k.at(0.9, 0.8));
      ctx.save(); ctx.strokeStyle = P.gold; ctx.lineWidth = 4; ctx.globalAlpha *= k.at(1.4, 0.5);
      ctx.beginPath(); ctx.moveTo(gx + 38 * map.s * 0.72, gy - 38 * map.s * 0.72); ctx.lineTo(gx + 150, gy - 150); ctx.lineTo(gx + 210, gy - 150); ctx.stroke(); ctx.restore();
      bigNum(k, '≈ 0,5 MM', gx + 220, gy - 150, null, { size: 96, color: P.gold, align: 'left', p: k.at(1.5, 0.5) });
    }
    // {b} cột 3.400 hạt cát cao bằng một người
    const ba = k.at(tb, 0.6) * (1 - k.at(tc - 0.1, 0.6));
    if (ba > 0) {
      ctx.save(); ctx.globalAlpha *= ba;
      sky(k);
      const yb = 940, hh = 620, cx = 930, q = sm((t - tb - 0.4) / 2.6), n = Math.floor(hh / 5.2);
      human(k, 1120, yb, hh, { color: P.sil, lw: 3 });
      ctx.save(); ctx.fillStyle = 'rgba(245,241,230,0.18)'; ctx.fillRect(700, yb, 620, 4); ctx.restore();
      for (let i = 0; i < Math.floor(n * q); i++) k.dot(cx + (k.rand(i + 7000) - 0.5) * 2.5, yb - 3 - i * 5.2, 3.1, SAND[i % 5], 1);
      dashLine(ctx, cx + 10, yb - hh, 1180, yb - hh, 'rgba(245,241,230,0.7)', 3, k.at(tb + 3.0, 0.5));
      // ô kính lúp: vài hạt cát xếp chồng
      const lp = k.at(tb + 0.8, 0.6);
      if (lp > 0) {
        ctx.save(); ctx.globalAlpha *= lp;
        ctx.strokeStyle = 'rgba(245,241,230,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(588, 806); ctx.lineTo(cx - 6, yb - 12); ctx.stroke();
        ctx.beginPath(); ctx.arc(520, 830, 92, 0, TAU); ctx.fillStyle = '#0A0F22'; ctx.fill(); ctx.save(); ctx.clip();
        for (let j = 0; j < 6; j++) grain(k, 520 + (j % 2 ? 4 : -4), 905 - j * 27, 14, 1, 0);
        ctx.restore(); ring(ctx, 520, 830, 92, P.cream, 3, 1);
        ctx.restore();
      }
      label(k, '1 HẠT ≈ 0,5 MM', 520, 960, null, { size: 32, p: lp });
      bigNum(k, `≈ ${fmt(3400 * q)} HẠT`, 470, 380, null, { size: 100, color: P.gold, p: k.at(tb + 0.4, 0.5) });
      label(k, '= CHIỀU CAO MỘT NGƯỜI', 470, 495, null, { size: 48, p: k.at(tb + 2.6, 0.6) });
      chip(k, 'MINH HOẠ', 60, 1030, MP);
      ctx.restore();
    }
    // {c} Landmark 81 + cột 270 người
    const ca = k.at(tc - 0.1, 0.6) * (1 - k.at(td - 0.1, 0.6));
    if (ca > 0) {
      ctx.save(); ctx.globalAlpha *= ca;
      fill(k, '#000');
      const q = clamp01((t - tc) / (td - tc + 0.5));
      const map = shot(k, 'landmark81', 0, 0, W, H, lerp(1.3, 1.37, q), [0.5, 0.33]);
      shade(k, 0, 0); ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(0, 0, W, H);
      const [tx, ty] = map(0.496, 0.094), [bx, by] = map(0.5, 0.544);
      const px = bx + 62, hp = (by - ty) / 270, qn = sm((t - tc - 0.4) / 2.6);
      const topY = by - 270 * qn * hp;
      ctx.save(); ctx.strokeStyle = 'rgba(255,211,78,0.3)'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, by); ctx.lineTo(px, topY); ctx.stroke(); ctx.restore();
      for (let i = 0; i < Math.floor(270 * qn); i++) { const y = by - (i + 0.5) * hp; k.dot(px, y - hp * 0.2, 1.7, P.gold, 1); k.dot(px, y + hp * 0.25, 1.3, '#F5C451', 1); }
      dashLine(ctx, tx + 8, ty, px + 40, ty, P.gold, 3, k.at(tc + 3.0, 0.5));
      const lp = k.at(tc + 0.8, 0.6);
      if (lp > 0) {
        ctx.save(); ctx.globalAlpha *= lp;
        ctx.strokeStyle = 'rgba(245,241,230,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + 6, by - 6); ctx.lineTo(1230, 880); ctx.stroke();
        ctx.beginPath(); ctx.arc(1310, 900, 88, 0, TAU); ctx.fillStyle = '#0A0F22'; ctx.fill(); ctx.save(); ctx.clip();
        for (let j = 0; j < 3; j++) human(k, 1310, 985 - j * 54, 54, { color: P.gold, lw: 1.5 });
        ctx.restore(); ring(ctx, 1310, 900, 88, P.cream, 3, 1); ctx.restore();
      }
      label(k, '1 NGƯỜI', 1450, 900, null, { size: 34, align: 'left', p: lp });
      bigNum(k, `≈ ${fmt(270 * qn)} NGƯỜI`, 450, 360, null, { size: 92, color: P.gold, p: k.at(tc + 0.4, 0.5) });
      bigNum(k, '= 461 M', 450, 480, null, { size: 80, p: k.at(tc + 2.8, 0.5) });
      chip(k, 'MINH HOẠ CỘT NGƯỜI', 60, 1030, { ...MP, p: lp });
      ctx.restore();
    }
    // {d} Everest = 19 tòa Landmark 81
    const da = k.at(td - 0.1, 0.6);
    if (da > 0) {
      ctx.save(); ctx.globalAlpha *= da;
      fill(k, '#000');
      const q = clamp01((t - td) / (k.d - td));
      const map = shot(k, 'everest', 0, 0, W, H, lerp(1.06, 1.2, q), [lerp(0.48, 0.45, q), 0.36]);
      shade(k, 0, 420, 0.75);
      const [sx, sy] = map(0.4625, 0.264), x = 1720, yb = 965, hT = (yb - sy) / 19, qn = sm((t - td - 0.5) / 2.6), nn = Math.floor(19 * qn + 1e-6);
      ctx.save(); ctx.globalAlpha *= k.at(td + 0.4, 0.5); ctx.fillStyle = 'rgba(6,10,18,0.62)'; ctx.beginPath(); ctx.roundRect(x - 42, sy - 20, 84, yb - sy + 40, 14); ctx.fill(); ctx.restore();
      for (let i = 0; i < nn; i++) {   // mỗi đốt = một tòa tháp thuôn (rộng hơn tỉ lệ thật để nhìn rõ)
        const b = yb - i * hT, h = hT * 0.96;
        ctx.beginPath(); ctx.moveTo(x - 13, b); ctx.lineTo(x - 7, b - h * 0.72); ctx.lineTo(x - 3, b - h * 0.92); ctx.lineTo(x, b - h); ctx.lineTo(x + 3, b - h * 0.92); ctx.lineTo(x + 7, b - h * 0.72); ctx.lineTo(x + 13, b); ctx.closePath();
        ctx.fillStyle = i % 2 ? '#9FB6CC' : '#E8EEF5'; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 1.2; ctx.stroke();
      }
      ring(ctx, sx, sy, 26, P.gold, 4, k.at(td + 0.3, 0.6));
      dashLine(ctx, sx + 30, sy, x - 30, sy, P.gold, 3, k.at(td + 3.1, 0.5));
      if (nn > 0) k.text(`×${nn}`, x + 40, yb - nn * hT + 14, { size: 44, font: 'title', color: P.gold, outline: P.ink, outlineWidth: 8, align: 'left', fx: 'fade', p: 1 });
      bigNum(k, '8.849 M', 470, 820, null, { size: 110, p: k.at(td + 0.5, 0.5) });
      label(k, '≈ 19 × LANDMARK 81', 470, 935, null, { size: 58, color: P.gold, p: k.at(td + 3.2, 0.6) });
      ctx.restore();
    }
    chapterTag(k, 'Bước 1: từ hạt cát đến nóc nhà thế giới');
  },
};

// ================= s04 — Trái Đất thu bằng quả bóng: Everest, rãnh sâu, đường khâu =================
const SURF = (x) => 600 + Math.pow((x - 960) / 960, 2) * 50;
function profile(k, a, o) {
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a;
  const EVX = 430, TRX = 1500, SMX = 1115;
  // mặt cắt: lớp vỏ dưới đường mặt (có khoét rãnh + đường khâu)
  ctx.beginPath(); ctx.moveTo(-10, SURF(-10));
  for (let x = -10; x <= W + 10; x += 10) {
    let y = SURF(x);
    const dt = (x - TRX) / 70; if (Math.abs(dt) < 1) y += 190 * o.tr * (1 - dt * dt) ** 1.5;
    const ds = (x - SMX) / 62; if (Math.abs(ds) < 1) y += 330 * o.seam * (1 - Math.abs(ds)) ** 0.8;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W + 10, H + 10); ctx.lineTo(-10, H + 10); ctx.closePath();
  const g = ctx.createLinearGradient(0, 560, 0, H); g.addColorStop(0, '#2A6E93'); g.addColorStop(1, '#0E2A40');
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#8FD0F0'; ctx.lineWidth = 4; ctx.stroke();
  // Everest: nhô 150 px (= 0,15 mm ở thang 1.000 px/mm)
  const ey = SURF(EVX);
  ctx.beginPath(); ctx.moveTo(EVX - 150, ey + 2); ctx.lineTo(EVX - 40, ey - 110); ctx.lineTo(EVX, ey - 150); ctx.lineTo(EVX + 50, ey - 105); ctx.lineTo(EVX + 160, ey + 2); ctx.closePath();
  ctx.fillStyle = '#5E6B78'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(EVX - 40, ey - 110); ctx.lineTo(EVX, ey - 150); ctx.lineTo(EVX + 50, ey - 105); ctx.lineTo(EVX + 20, ey - 112); ctx.lineTo(EVX - 5, ey - 98); ctx.closePath();
  ctx.fillStyle = '#F2F5F8'; ctx.fill();
  // giấy: 1 tờ ≈ 0,1 mm (100 px), tờ thứ hai viền đứt
  if (o.paper > 0) {
    const px = 985, pw = 260, py = SURF(px + pw / 2);
    ctx.save(); ctx.globalAlpha *= o.paper;
    ctx.fillStyle = '#F7F4EC'; ctx.fillRect(px, py - 100, pw, 100); ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.strokeRect(px, py - 100, pw, 100);
    ctx.setLineDash([10, 8]); ctx.strokeStyle = 'rgba(245,241,230,0.8)'; ctx.strokeRect(px, py - 200, pw, 100); ctx.restore();
  }
  ctx.restore();
  return { EVX, TRX, SMX, ey };
}
export const s04 = {
  sfx: [['whoosh', 'b', 0.2]],
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    sky(k);
    // {a} Trái Đất co lại bằng quả bóng; sau đó bóng thu nhỏ lên góc trái
    const sh = sm((t - 0.6) / 2.8), mv = sm((t - tb + 0.4) / 1.0);
    const ea = 1 - mv;
    disk(k, 'trai-dat-that', lerp(960, 600, sh), 540, lerp(400, 170, sh), { alpha: ea });
    const bAppear = k.at(3.1, 0.7, 'back');
    const bx = lerp(1320, 175, mv), by = lerp(540, 190, mv), br = lerp(170, 90, mv) * Math.max(0, bAppear);
    // {b}+ lát cắt phóng to bề mặt
    const pa = sm((t - tb + 0.1) / 0.9);
    if (pa > 0) {
      const o = { tr: sm((t - tc - 0.3) / 1.2), seam: sm((t - td - 2.4) / 1.4), paper: 1 - sm((t - td) / 0.6) };
      const { EVX, TRX, ey } = profile(k, pa, o);
      // kính lúp trên mép quả bóng (chỗ đang phóng to)
      ring(ctx, bx + br * 0.62, by + br * 0.62, 20, P.gold, 4, pa);
      label(k, 'EVEREST ≈ 0,15 MM', EVX, ey - 205, null, { size: 50, color: P.gold, p: k.at(tb + 0.8, 0.6) });
      label(k, '1 TỜ GIẤY ≈ 0,1 MM', 1115, 345, null, { size: 46, p: k.at(tb + 2.0, 0.6) * o.paper });
      dashLine(ctx, EVX + 40, ey - 150, 1245, ey - 150, P.gold, 3, k.at(tb + 2.6, 0.5) * o.paper);
      // {c} rãnh sâu nhất + tàu lặn
      label(k, 'RÃNH SÂU NHẤT', TRX, 870, null, { size: 50, p: k.at(tc + 0.9, 0.6) });
      label(k, '≈ 0,19 MM', TRX, 932, null, { size: 50, color: P.gold, p: k.at(tc + 1.1, 0.6) });
      const ia = k.at(tc + 0.2, 0.6) * (1 - k.at(td, 0.5));
      if (ia > 0) {
        const q = clamp01((t - tc) / (td - tc));
        shot(k, 'trieste', 1455, 70, 410, 290, lerp(1.25, 1.4, q), [0.53, 0.55], { alpha: ia, radius: 16, border: ['rgba(245,241,230,0.85)', 3] });
        chip(k, 'U.S. NAVY', 1470, 96, { ...SRC, size: 18, p: ia });
        label(k, 'TÀU LẶN · GẦN 11 KM', 1660, 400, null, { size: 32, p: ia });
      }
      // {d} đường khâu quả bóng sâu hơn cả hai
      const gd = k.at(td + 2.4, 0.6);
      dashLine(ctx, TRX - 80, SURF(TRX) + 190, 980, SURF(TRX) + 190, '#9FD8FF', 3, gd);
      label(k, 'ĐƯỜNG KHÂU', 790, SURF(1115) + 300, null, { size: 40, color: P.gold, p: k.at(td + 3.0, 0.6) });
      arrow(ctx, 955, SURF(1115) + 300, 1088, SURF(1115) + 300, P.gold, 4, k.at(td + 3.0, 0.6));
      txt(k, 'TRÁI ĐẤT CÒN NHẴN HƠN QUẢ BÓNG', 960, 135, 60, P.cream, k.at(td + 0.3, 0.6));
      txt(k, 'ĐƯỜNG KHÂU QUẢ BÓNG SÂU HƠN', 960, 225, 52, P.gold, k.at(td + 2.7, 0.6));
      chip(k, 'MINH HOẠ · PHÓNG TO', 60, 1030, { ...MP, p: pa });
    }
    ball(k, bx, by, br, 1, (k.gt ?? 0) * 0.15);
    const la = 1 - mv;
    label(k, '=', 960, 540, null, { size: 110, p: bAppear * la });
    label(k, 'TRÁI ĐẤT', lerp(960, 600, sh), lerp(965, 765, sh), null, { size: 46, p: k.at(1.0, 0.6) * la });
    bigNum(k, 'Ø 22 CM', 1320, 790, null, { size: 84, color: P.gold, p: k.at(3.5, 0.5) * la });
    chip(k, 'MINH HOẠ', 60, 1030, { ...MP, p: la * k.at(3.1, 0.5) });
  },
};

// ================= s05 — BƯỚC 2: Trái Đất, Mặt Trăng, 384.400 km =================
const KM = 4.13 / 1000;                       // thang cảnh 06: px mỗi km (khe xa nhất 397.400 km ≈ 1.641 px)
const EX = 120, ER = 12742 / 2 * KM, MR = 3474 / 2 * KM, RY = 540;
const M_MEAN = EX + 384400 * KM, M_FAR = EX + 405500 * KM;
// Thước chia đoạn: n đoạn dài len nối nhau (đoạn cuối lẻ), p 0..1 vẽ dần; số thứ tự trên mỗi đoạn.
function segBar(k, x0, y, len, n, p, a = 1) {
  if (a <= 0 || p <= 0) return;
  const { ctx } = k, shown = n * p;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < Math.ceil(shown); i++) {
    const fr = Math.min(1, shown - i), x = x0 + i * len;
    ctx.fillStyle = i % 2 ? '#7FE0A0' : '#3BA55C'; ctx.fillRect(x, y - 14, len * fr, 28);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.strokeRect(x, y - 14, len * fr, 28);
    if (fr > 0.6) k.text(String(i + 1), x + len * Math.min(fr, 1) / 2, y - 42, { size: 30, font: 'title', color: P.cream, outline: P.ink, outlineWidth: 6, fx: 'fade', p: 1 });
  }
  ctx.restore();
}
function moonGlow(k, x, y, r, a = 1) {   // Mặt Trăng nhỏ: viền sáng để thấy rõ
  const { ctx } = k; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; glow(ctx, x, y, r * 4, '220,225,235', 0.35);
  ctx.beginPath(); ctx.arc(x, y, r + 2.5, 0, TAU); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  disk(k, 'trang-ram', x, y, r, { alpha: a });
}
export const s05 = {
  sfx: [['whoosh', 'c', 0.3]],
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c');
    sky(k);
    const q = sm((t - tc - 0.1) / 2.2);
    const ex = lerp(560, EX, q), ey = lerp(470, RY, q), er = 300 * Math.pow(ER / 300, q);
    const mr0 = 300 * 3474 / 12742, mx = lerp(1330, M_MEAN, q), mr = mr0 * Math.pow(MR / mr0, q);
    disk(k, 'trai-dat-that', ex, ey, er);
    // {a} 12.742 km ≈ 8 chiều dài Việt Nam
    const aa = 1 - k.at(tb - 0.2, 0.5), ra = 1 - k.at(tc, 0.5);
    segBar(k, 260, 850, 1650 / 12742 * 600, 12742 / 1650, k.at(4.0, 2.0, 'linear'), ra);
    label(k, 'MỖI ĐOẠN = CHIỀU DÀI VIỆT NAM', 560, 912, null, { size: 32, p: k.at(4.3, 0.6) * ra });
    label(k, '1.650 KM', 560, 958, null, { size: 30, color: P.mute, p: k.at(4.5, 0.6) * ra });
    bigNum(k, 'Ø 12.742 KM', 1390, 380, null, { size: 104, p: k.at(1.6, 0.5) * aa });
    label(k, '≈ 8 × CHIỀU DÀI VIỆT NAM', 1390, 500, null, { size: 54, color: P.gold, p: k.at(4.3, 0.6) * aa, maxWidth: 900 });
    // {b} Mặt Trăng ≈ 1/4
    const mb = k.at(tb, 0.6, 'back');
    if (mb > 0) {
      if (q < 0.98) disk(k, 'trang-ram', mx, ey, mr * Math.max(0.01, mb));
      else moonGlow(k, mx, ey, mr);
      credit(k, CR.moon, clamp01(mb));
    }
    bigNum(k, '≈ 1/4', 1330, 650, null, { size: 96, color: P.gold, p: k.at(tb + 0.8, 0.5) * ra });
    label(k, 'MẶT TRĂNG · 3.474 KM', 1330, 745, null, { size: 40, p: k.at(tb + 1.0, 0.6) * ra });
    // {c} khoảng cách trung bình 384.400 km (đúng tỉ lệ)
    const lp = k.at(tc + 2.3, 1.0);
    scaleBar(k, ex, mx, 455, '', { p: lp, color: P.gold, width: 4 });
    bigNum(k, '384.400 KM', (EX + M_MEAN) / 2, 360, null, { size: 110, color: P.gold, p: k.at(tc + 3.2, 0.5) });
    label(k, 'KHOẢNG CÁCH TRUNG BÌNH', (EX + M_MEAN) / 2, 640, null, { size: 40, p: k.at(tc + 3.5, 0.6) });
    label(k, 'TRÁI ĐẤT', EX, RY + 95, null, { size: 32, p: k.at(tc + 2.2, 0.5) });
    label(k, 'MẶT TRĂNG', M_MEAN, RY + 95, null, { size: 32, p: k.at(tc + 2.2, 0.5) });
    chip(k, 'ĐÚNG TỈ LỆ', 60, 1030, { ...DARK, p: k.at(tc + 2.2, 0.5) });
    chapterTag(k, 'Bước 2: Mặt Trăng xa hơn bạn tưởng');
  },
};

// ================= s06 — 7 hành tinh lọt khe Trái Đất–Mặt Trăng (lúc xa nhất, đúng tỉ lệ) =================
const PLANETS = [   // [ảnh, đường kính xích đạo km, nhãn]
  ['sao-thuy', 4879, 'THỦY'], ['sao-kim', 12104, 'KIM'], ['sao-hoa', 6792, 'HỎA'], ['sao-moc', 142984, 'SAO MỘC'],
  ['sao-tho', 120536, 'SAO THỔ'], ['thien-vuong', 51118, 'THIÊN VƯƠNG'], ['hai-vuong', 49528, 'HẢI VƯƠNG'],
];
const ROW = (() => { let x = EX + ER; return PLANETS.map(([img, d, name]) => { const r = d / 2 * KM, c = x + r; x += 2 * r; return { img, r, c, name }; }); })();
const ROW_END = ROW[6].c + ROW[6].r;
const NAME_OFF = [1.9, 2.54, 3.16, 3.65, 4.14, 4.63, 5.42];   // giây sau {b} đọc "Sao …" từng hành tinh (bản ghi 27/11, {b}→{c} = 6,5 giây)
function rowScene(k, a, o) {
  // o.appear(i) 0..1 · o.gap 0..1 (khe nhỏ giữa các hành tinh trước khi dồn sát) · o.mx vị trí Mặt Trăng
  const { ctx } = k;
  ctx.save(); ctx.globalAlpha *= a;
  ROW.forEach((p, i) => {
    const e = o.appear(i); if (e <= 0) return;
    const c = p.c + i * 4 * o.gap, y = RY - 110 * (1 - e);
    disk(k, p.img, c, y, p.r, { alpha: e });
    if (i < 3) {   // tên hành tinh nhỏ: đặt phía trên, có đường dẫn
      const ly = [250, 330, 410][i];
      ctx.save(); ctx.globalAlpha *= e * 0.7; ctx.strokeStyle = P.cream; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(c, ly + 18); ctx.lineTo(c, RY - p.r - 6); ctx.stroke(); ctx.restore();
      label(k, p.name, c, ly, null, { size: 28, p: e });
    } else label(k, p.name, c, i === 6 ? 940 : 885, null, { size: 32, p: e });
  });
  ctx.restore();
}
export const s06 = {
  sfx: [['sparkle', ['d', 3.5], 0.3]],
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    sky(k);
    const mx = lerp(M_MEAN, M_FAR, sm((t - 0.4) / 1.4));
    const sc = (tc - tb) / 6.5;
    const appear = (i) => k.at(tb + NAME_OFF[i] * sc - 0.15, 0.6);
    const gap = 1 - sm((t - tc - 0.1) / 0.9);
    disk(k, 'trai-dat-that', EX, RY, ER);
    ctx.save(); ctx.beginPath(); ctx.arc(EX, RY, ER + 2.5, 0, TAU); ctx.strokeStyle = 'rgba(140,200,255,0.7)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    moonGlow(k, mx, RY, MR);
    // {a} xa đến mức nào?
    const qa = k.at(0.3, 0.6) * (1 - k.at(tb + 1.2, 0.5));
    dashLine(ctx, EX + ER + 14, RY, mx - MR - 14, RY, 'rgba(245,241,230,0.7)', 3, qa);
    k.text('?', (EX + mx) / 2, RY - 90, { size: 150, font: 'title', color: P.gold, outline: P.ink, outlineWidth: 14, fx: 'pop', p: qa });
    rowScene(k, 1, { appear, gap });
    // {c} ngoặc cả hàng
    const bp = k.at(tc + 0.6, 0.8) * (1 - k.at(td + 3.3, 0.5));
    if (bp > 0) {
      ctx.save(); ctx.globalAlpha *= bp; ctx.strokeStyle = P.cream; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(EX + ER, 228); ctx.lineTo(EX + ER, 210); ctx.lineTo(ROW_END, 210); ctx.lineTo(ROW_END, 228); ctx.stroke(); ctx.restore();
      label(k, '7 HÀNH TINH XẾP SÁT NHAU', (EX + ER + ROW_END) / 2, 160, null, { size: 48, p: bp });
    }
    // {d} khoảng hở còn lại sáng lên
    const gp = k.at(td + 3.5, 0.6);
    if (gp > 0) {
      const x1 = ROW_END, x2 = mx - MR, pulse = 0.75 + 0.25 * Math.sin((k.gt ?? 0) * 4);
      ctx.save(); ctx.globalAlpha *= gp; glow(ctx, (x1 + x2) / 2, RY, 90, '255,211,78', 0.5 * pulse);
      ctx.fillStyle = `rgba(255,211,78,${0.55 * pulse})`; ctx.fillRect(x1, RY - 60, x2 - x1, 120); ctx.restore();
      arrow(ctx, 1640, 215, (x1 + x2) / 2, RY - 80, P.gold, 5, gp);
    }
    label(k, 'TRÁI ĐẤT', EX, RY + 95, null, { size: 32, p: 1 - k.at(tb + 0.5, 0.5) });
    label(k, 'MẶT TRĂNG', mx - 50, RY + 130, null, { size: 32, p: 1 });
    const xn = k.at(td, 0.4);   // {d} "lúc Mặt Trăng ở xa nhất": nhãn to lên rồi nhường chỗ cho mũi tên
    label(k, 'XA NHẤT', mx - 75, RY - 110 - 12 * xn, null, { size: 30 + 10 * xn, color: P.gold, p: k.at(1.0, 0.6) * (1 - k.at(td + 3.3, 0.4)) });
    txt(k, 'CÒN DƯ GẦN 10.000 KM', 1240, 150, 66, P.gold, k.at(td + 3.7, 0.6));
    chip(k, 'LÚC MẶT TRĂNG Ở XA NHẤT · ĐÚNG TỈ LỆ', 60, 1030, { ...DARK, p: k.at(1.0, 0.6) });
    credit(k, `${CR.moon} · ${CR.mars}`);
  },
};

// ================= s07 — khoảng trống rộng ra: laser, gương, 3,8 cm/năm =================
function finger(k, x, yb, h, grow, a = 1) {   // ngón tay dựng đứng (minh hoạ): chân (x, yb), cao h; grow 0..1 móng mọc
  if (a <= 0) return;
  const { ctx } = k, w = h * 0.3; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.roundRect(x - w / 2, yb - h, w, h + 60, [w / 2, w / 2, 0, 0]); ctx.fillStyle = '#D29B78'; ctx.fill(); ctx.strokeStyle = '#6E4430'; ctx.lineWidth = 4; ctx.stroke();
  const nw = w * 0.66, nh = h * 0.27, ny = yb - h + w * 0.2, g = 10 + grow * 22;
  ctx.beginPath(); ctx.roundRect(x - nw / 2, ny - g, nw, g + 14, [nw * 0.45, nw * 0.45, 4, 4]); ctx.fillStyle = '#FBF5EC'; ctx.fill(); ctx.strokeStyle = '#B98F7A'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.roundRect(x - nw / 2, ny, nw, nh, [6, 6, nw * 0.4, nw * 0.4]); ctx.fillStyle = '#EFC3AE'; ctx.fill(); ctx.stroke();
  [0.3, 0.55].forEach((f) => { ctx.beginPath(); ctx.moveTo(x - w * 0.28, yb - h * f); ctx.quadraticCurveTo(x, yb - h * f + 10, x + w * 0.28, yb - h * f); ctx.strokeStyle = 'rgba(110,68,48,0.6)'; ctx.lineWidth = 3; ctx.stroke(); });
  ctx.restore();
}
export const s07 = {
  sfx: [['sparkle', ['b', 0.8], 0.22]],
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c');
    // {a} khe Trái Đất–Mặt Trăng giãn ra (phóng đại)
    if (t < tb + 0.7) {
      sky(k);
      const rowA = 1 - k.at(0, 0.6), mx = lerp(M_FAR, M_FAR + 55, sm((t - 0.4) / 2.4));
      rowScene(k, rowA, { appear: () => 1, gap: 0 });
      disk(k, 'trai-dat-that', EX, RY, ER); moonGlow(k, mx, RY, MR);
      label(k, 'TRÁI ĐẤT', EX, RY + 95, null, { size: 32, p: 1 });
      label(k, 'MẶT TRĂNG', mx - 20, RY + 95, null, { size: 32, p: 1 });
      scaleBar(k, EX + ER + 10, mx - MR - 10, RY, '', { p: k.at(0.4, 0.8), color: 'rgba(245,241,230,0.6)', width: 3 });
      arrow(ctx, mx + 22, RY, mx + 92, RY, P.gold, 5, k.at(0.6, 0.5));
      txt(k, 'VẪN ĐANG RỘNG RA', 960, 360, 72, P.gold, k.at(0.5, 0.6));
      credit(k, CR.moon);
    }
    // {b} tia laser bắn lên gương trên Mặt Trăng rồi dội về
    const ba = k.at(tb, 0.6) * (1 - k.at(tc - 0.1, 0.6));
    if (ba > 0) {
      ctx.save(); ctx.globalAlpha *= ba;
      fill(k, '#000');
      const q = clamp01((t - tb) / (tc - tb + 0.6));
      const map = shot(k, 'guong-laser', 0, 0, W, H, lerp(1.25, 1.4, q), [0.5, lerp(0.4, 0.42, q)]);
      const [rx, ry] = map(0.5, 0.408), sx = 230, sy = -30;
      const bp = k.at(tb + 0.6, 1.0, 'linear');
      if (bp > 0) {
        const hx = lerp(sx, rx, bp), hy = lerp(sy, ry, bp);
        ctx.save(); ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(255,40,40,0.28)'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(hx, hy); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,90,80,0.95)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(hx, hy); ctx.stroke();
        // xung sáng chạy xuống rồi dội ngược về
        for (let j = 0; j < 3; j++) {
          const ph = ((((k.gt ?? 0) * 0.55) + j / 3) % 1), down = ph < 0.5, u = down ? ph * 2 : 2 - ph * 2;
          if (bp >= 1) { const px = lerp(sx, rx, u), py = lerp(sy, ry, u); glow(ctx, px, py, 30, down ? '255,120,100' : '255,220,200', 0.9); }
        }
        if (bp >= 1) glow(ctx, rx, ry, 120, '255,80,60', 0.35 + 0.15 * Math.sin((k.gt ?? 0) * 6));
        ctx.restore();
      }
      ring(ctx, rx, ry, 150, P.gold, 5, k.at(tb + 1.8, 0.8));
      label(k, 'GƯƠNG PHẢN XẠ', rx + 230, ry + 215, null, { size: 46, color: P.gold, align: 'left', p: k.at(tb + 2.1, 0.6) });
      label(k, 'TIA LASER TỪ TRÁI ĐẤT', 520, 110, null, { size: 46, p: k.at(tb + 0.8, 0.6) });
      label(k, 'ĐO LÚC ÁNH SÁNG DỘI VỀ', 960, 980, null, { size: 50, p: k.at(tb + 4.8, 0.6) });
      chip(k, 'NASA · APOLLO 11', 60, 1030, { ...SRC, p: k.at(tb + 0.3, 0.5) });
      chip(k, 'TIA LASER: MINH HOẠ', W - 60, 70, { ...MP, align: 'right', p: k.at(tb + 0.6, 0.5) });
      ctx.restore();
    }
    // {c} +3,8 cm mỗi năm ≈ móng tay mọc
    const ca = k.at(tc - 0.1, 0.6);
    if (ca > 0) {
      ctx.save(); ctx.globalAlpha *= ca;
      sky(k);
      const gp = sm((t - tc - 0.6) / 3.2);
      finger(k, 430, 1000, 470, gp);
      const x0 = 760, cm = 230, ry = 790;
      ctx.fillStyle = '#E9DFC6'; ctx.beginPath(); ctx.roundRect(x0 - 30, ry, 4 * cm + 60, 90, 8); ctx.fill();
      ctx.strokeStyle = P.ink; ctx.lineWidth = 2;
      for (let i = 0; i <= 40; i++) { const x = x0 + i * cm / 10, L = i % 10 ? (i % 5 ? 18 : 28) : 42; ctx.beginPath(); ctx.moveTo(x, ry); ctx.lineTo(x, ry + L); ctx.stroke(); }
      for (let i = 0; i <= 4; i++) k.text(String(i), x0 + i * cm, ry + 66, { size: 26, font: 'title', color: P.ink, fx: 'fade', p: 1 });
      k.text('CM', x0 + 4 * cm + 2, ry + 66, { size: 20, font: 'title', color: P.ink, align: 'left', fx: 'fade', p: 1 });
      const bw = 3.8 * cm * gp;
      ctx.fillStyle = P.gold; ctx.beginPath(); ctx.roundRect(x0, ry - 46, Math.max(1, bw), 34, 6); ctx.fill();
      label(k, `${(3.8 * gp).toFixed(1).replace('.', ',')} CM`, x0 + Math.max(60, bw) - 10, ry - 92, null, { size: 44, color: P.gold, align: 'right', p: k.at(tc + 0.6, 0.4) });
      bigNum(k, '+3,8 CM / NĂM', 1220, 250, null, { size: 104, color: P.gold, p: k.at(tc + 0.3, 0.5) });
      label(k, '≈ TỐC ĐỘ MÓNG TAY MỌC', 1220, 380, null, { size: 54, p: k.at(tc + 2.4, 0.6) });
      chip(k, 'MINH HOẠ', 60, 1030, MP);
      ctx.restore();
    }
  },
};

// Trời sao dày (nhiều cỡ, nhiều màu) co về tâm khi lùi xa: sc 4 → 1.
const SCOL = ['#FFFFFF', '#DCE8FF', '#BFD4FF', '#FFF1D0', '#FFD49A', '#FFB07A', '#FF8A6A'];
function starfield(k, cx, cy, sc, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, gt = k.gt ?? 0;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, H, W, 0); g.addColorStop(0.25, 'rgba(120,140,220,0)'); g.addColorStop(0.5, 'rgba(150,160,230,0.12)'); g.addColorStop(0.75, 'rgba(120,140,220,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 1600; i++) {
    const x = cx + (k.rand(i + 8000) - 0.5) * W * 1.25 * sc, y = cy + (k.rand(i + 9700) - 0.5) * H * 1.3 * sc;
    if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
    const big = i % 53 === 0, r = big ? 3 + 4 * k.rand(i + 11000) : 0.6 + 1.6 * Math.pow(k.rand(i + 11000), 2.5);
    const c = SCOL[Math.floor(k.rand(i + 12000) * SCOL.length)], tw = 0.7 + 0.3 * Math.sin(gt * (1 + k.rand(i)) + i);
    if (big) glow(ctx, x, y, r * 5, '255,236,210', 0.35 * tw);
    k.dot(x, y, r, c, Math.min(1, (0.45 + 0.55 * k.rand(i + 13000)) * tw));
  }
  ctx.restore();
}
// ================= s08 — Mặt Trời: 109 Trái Đất, 1,3 triệu Trái Đất, ngôi sao trung bình =================
export const s08 = {
  sfx: [['whoosh', 'd', 0.3]],
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    const zo = sm((t - td - 0.1) / 2.6);
    space(k, { n: 0, top: '#05070F', bottom: '#0C1230' });
    starfield(k, 960, 470, lerp(1, 4, 1 - zo), zo);
    // Mặt Trời: to toàn khung → đĩa bên trái → một chấm giữa vô số sao
    const sh = sm((t - tb + 0.6) / 1.4);
    let sx = lerp(960, 700, sh), sy = 540, sr = lerp(900, 420, sh);
    sx = lerp(sx, 960, zo); sy = lerp(sy, 470, zo); sr = sr * Math.pow(4 / 420, zo);
    sun(k, sx, sy, sr, 1);
    if (zo > 0.6) { glow(ctx, sx, sy, 40, '255,210,120', 0.9 * zo); k.dot(sx, sy, 4.5, '#FFF2C8', zo); }
    // {b} 109 Trái Đất xếp ngang đường kính
    const rp = sm((t - tb - 0.3) / 2.4) * (1 - zo);
    if (rp > 0) {
      const n = Math.floor(109 * rp), step = 2 * sr / 109;
      ctx.save(); ctx.fillStyle = '#5FB0FF'; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.2;
      for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(sx - sr + step * (i + 0.5), sy, step * 0.46, 0, TAU); ctx.fill(); ctx.stroke(); }
      ctx.restore();
    }
    const tA = k.at(tb + 0.5, 0.5) * (1 - k.at(tc, 0.5));
    bigNum(k, `${Math.max(1, Math.floor(109 * sm((t - tb - 0.3) / 2.4)))}`, 1500, 420, null, { size: 150, color: '#7FC4FF', p: tA });
    label(k, 'TRÁI ĐẤT XẾP HÀNG', 1500, 555, null, { size: 54, p: tA });
    // {c} lấp đầy: ≈ 1.300.000 Trái Đất
    const fq = sm((t - tc - 0.3) / 3.0) * (1 - zo);
    if (fq > 0) {
      const step = 2 * sr / 109 * 1.35, rows = Math.ceil(2 * sr / step), yTop = sy + sr - rows * step * fq;
      ctx.save(); ctx.beginPath(); ctx.arc(sx, sy, sr * 0.985, 0, TAU); ctx.clip();
      ctx.beginPath();
      for (let y = sy + sr - step / 2; y > yTop; y -= step) for (let x = sx - sr + step / 2; x < sx + sr; x += step) { ctx.moveTo(x + step * 0.36, y); ctx.arc(x, y, step * 0.36, 0, TAU); }
      ctx.fillStyle = 'rgba(95,176,255,0.88)'; ctx.fill(); ctx.restore();
    }
    const cn = sm((t - tc - 0.3) / 3.0), tB = k.at(tc + 0.2, 0.5) * (1 - k.at(td, 0.5));
    bigNum(k, `≈ ${fmt(Math.round(1300000 * cn / 1000) * 1000)}`, 1500, 420, null, { size: 104, color: '#7FC4FF', p: tB });
    label(k, 'TRÁI ĐẤT LỌT VỪA', 1500, 545, null, { size: 54, p: tB });
    chip(k, 'MINH HOẠ', 60, 1030, { ...MP, p: k.at(tb + 0.3, 0.5) * (1 - zo) });
    // {d} một ngôi sao cỡ trung bình
    ring(ctx, sx, sy, 34, P.gold, 4, k.at(td + 2.0, 0.6));
    label(k, 'MẶT TRỜI', sx, sy - 70, null, { size: 36, color: P.gold, p: k.at(td + 2.1, 0.5) });
    bigNum(k, 'MỘT NGÔI SAO CỠ TRUNG BÌNH', 960, 900, null, { size: 76, p: k.at(td + 1.6, 0.5) });
    credit(k, CR.sun, 1 - zo);
  },
};

// ================= s09 — 150 triệu km · 8 phút 20 giây · bước chân đầu tiên =================
export const s09 = {
  sfx: [['whoosh', 'd', 0.3]],
  draw(k) {
    const { ctx } = k, t = k.t, tb = k.cue('b'), tc = k.cue('c'), td = k.cue('d');
    // {d} hệ Mặt Trời trong (3D) — vẽ trước, các lớp sau phủ lên rồi mờ đi
    if (t > td - 0.2) {
      const zq = sm((t - td) / 3.2);
      const st = sys3d(k, { sunR: 0.05, hot: 1, glow: 0.9, orbits: 1, speed: 0.5, camDist: lerp(16, 42, zq), camTilt: lerp(0.35, 0.62, zq), camOrbit: 0.03 });
      const [ex, ey] = toScreen(st, st.planets.earth, 0, 0, W, H);
      ring(ctx, ex, ey, 26, P.gold, 4, k.at(td + 1.0, 0.6));
      label(k, 'TRÁI ĐẤT', ex, ey - 58, null, { size: 34, color: P.gold, p: k.at(td + 1.1, 0.5) });
      bigNum(k, 'BƯỚC CHÂN ĐẦU TIÊN', 960, 935, null, { size: 88, p: k.at(td + 1.0, 0.5) });
      chip(k, 'MÔ PHỎNG · KHÔNG THEO TỈ LỆ', 60, 70, { ...MP, p: k.at(td + 0.3, 0.5) });
    }
    const la = 1 - k.at(td, 0.8);
    if (la <= 0) return;
    ctx.save(); ctx.globalAlpha *= la;
    // {a} tai lửa Mặt Trời + 150 triệu km
    if (t < tb + 0.7) {
      fill(k, '#000');
      k.clip('mat-troi-phun', 0, 0, W, H, { at: 0, hold: true, dim: 0.12, zoom: [1.0, 1.05] });
      shade(k, 0, 460, 0.75);
      label(k, 'CÁCH CHÚNG TA', 960, 770, null, { size: 50, p: k.at(0.5, 0.6) });
      bigNum(k, '150 TRIỆU KM', 960, 880, null, { size: 120, color: P.gold, p: k.at(1.2, 0.5) });
      chip(k, 'NASA · SDO', 60, 70, SRC);
    }
    // {b} ánh sáng bay 8 phút 20 giây
    const ba = k.at(tb, 0.6) * (1 - k.at(tc - 0.1, 0.6));
    if (ba > 0) {
      ctx.save(); ctx.globalAlpha *= ba;
      space(k, { n: 120, top: '#05070F', bottom: '#0C1230' });
      sun(k, -380, 540, 620);
      const ex = 1760, x0 = 245, tA = tb + 6.9, lq = clamp01((t - tb - 0.5) / (tA - tb - 0.5));
      disk(k, 'trai-dat-that', ex, 540, 18);
      label(k, 'TRÁI ĐẤT', ex, 610, null, { size: 34, p: k.at(tb + 0.3, 0.5) });
      if (lq > 0) {
        const hx = lerp(x0, ex - 20, lq);
        ctx.save(); ctx.lineCap = 'round';
        const g = ctx.createLinearGradient(x0, 0, hx, 0); g.addColorStop(0, 'rgba(255,230,160,0.15)'); g.addColorStop(1, 'rgba(255,245,210,0.95)');
        ctx.strokeStyle = g; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, 540); ctx.lineTo(hx, 540); ctx.stroke(); ctx.restore();
        glow(ctx, hx, 540, 40, '255,245,210', 0.9);
        label(k, 'ÁNH SÁNG', hx, 485, null, { size: 34, p: lq < 1 ? 1 : 1 - k.at(tA + 0.3, 0.5) });
        if (lq >= 1) glow(ctx, ex, 540, 70, '160,210,255', 0.5 + 0.3 * Math.sin((k.gt ?? 0) * 5));
      }
      const sec = 500 * lq, m = Math.floor(sec / 60), s = Math.floor(sec % 60);
      bigNum(k, `${m} PHÚT ${String(s).padStart(2, '0')} GIÂY`, 1080, 290, null, { size: 104, color: P.gold, p: k.at(tb + 0.3, 0.5) });
      label(k, '≈ 300.000 KM/GIÂY', 1080, 800, null, { size: 60, p: k.at(tb + 2.5, 0.6) });
      chip(k, 'KHÔNG THEO TỈ LỆ', 60, 1030, { ...MP, p: k.at(tb + 0.3, 0.5) });
      credit(k, CR.sun);
      ctx.restore();
    }
    // {c} Mặt Trời của 8 phút trước
    const ca = k.at(tc - 0.1, 0.6);
    if (ca > 0) {
      ctx.save(); ctx.globalAlpha *= ca;
      space(k, { n: 120, top: '#05070F', bottom: '#0C1230' });
      const q = clamp01((t - tc) / 4), r = lerp(330, 350, q);
      sun(k, 540, 520, r);
      chip(k, '− 8 PHÚT 20 GIÂY', 350, 520 + r + 62, { ...DARK, size: 34, p: k.at(tc + 1.4, 0.5) });
      label(k, 'MẶT TRỜI CỦA', 1420, 440, null, { size: 66, p: k.at(tc + 0.3, 0.6) });
      bigNum(k, '8 PHÚT TRƯỚC', 1420, 565, null, { size: 96, color: P.gold, p: k.at(tc + 1.2, 0.5) });
      credit(k, CR.sun);
      ctx.restore();
    }
    ctx.restore();
  },
};
