// Kỳ Án Phố Sương — bối cảnh Đà Lạt cuối thập niên 90 + hậu kỳ màu + giao diện điều tra (22/11/2026).
// Quy ước vẽ một cảnh:  nền (phoDoc / tiemDongHo / sanhNhaNghi / bietThu / rungThong)  →  nhân vật (nguoi)
//                       →  phủ không khí (fogFront, rain)  →  grade(k, look, lights)  →  chữ (tag / quote / chuong…)
// Nền tĩnh bọc trong cached() (vẽ một lần). Trong callback của cached phải lấy ctx = k.ctx BÊN TRONG.
import { cached, mix, vary } from '/channel/nhan-gian-hd.js';
import { PAL, FONT, KHUE, DANG } from '/channel/pho-suong.js';
import { bust } from '/channel/pho-suong-nhan-vat.js';

const T = (k) => k.gt ?? 0;
const R = (k, i) => k.rand(i);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function vgrad(ctx, y0, y1, stops) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function glow(ctx, x, y, r, color, a = 1) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

// ---------- bảng giờ ----------
const SKY = {
  dusk: { sky: ['#1d3340', '#4f6170', '#c9927a', '#efc39a'], far: '#5d7280', mid: '#3a4f5a', near: '#22343c', fog: '#c9d3d4', win: '#ffc673', amb: 'dusk' },
  night: { sky: ['#060b14', '#0f1d2c', '#1d3342', '#2d4a55'], far: '#1c2c38', mid: '#132029', near: '#0b151b', fog: '#5f7782', win: '#ffbf63', amb: 'night' },
  mist: { sky: ['#8ea4a8', '#b3c3c3', '#d6dbd5', '#e6e4da'], far: '#9db0b2', mid: '#7a9294', near: '#4f6767', fog: '#e6ebe6', win: '#ffd79a', amb: 'day' },
  rain: { sky: ['#2a3a44', '#46565e', '#69777b', '#808a8a'], far: '#5a6a70', mid: '#3e4e54', near: '#26343a', fog: '#a9b6b8', win: '#ffc673', amb: 'dusk' },
};

// Rặng đồi thông: viền răng cưa ngọn thông.
function pineRidge(ctx, k, y, amp, color, seed, W, dens = 1) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-100, 1200);
  for (let x = -100; x <= W + 100; x += 7) {
    const base = y - amp * (0.5 + 0.5 * Math.sin(x / (420 + seed * 31) + seed)) - amp * 0.3 * Math.sin(x / 130 + seed * 2);
    const tree = R(k, Math.floor(x / 7) + seed * 997) < 0.55 * dens ? (6 + R(k, Math.floor(x / 7) + seed * 331) * 16) * ((Math.floor(x / 7) % 3) ? 0.6 : 1.2) : 0;
    ctx.lineTo(x, base - tree);
  }
  ctx.lineTo(W + 100, 1200); ctx.closePath(); ctx.fill();
}
// Cây thông gần: thân + các tầng tán hình nón rủ.
export function pine(ctx, x, y, h, c, seed = 1, k = null) {
  const r = (i) => (k ? k.rand(seed * 100 + i) : ((Math.sin(seed * 999 + i * 77) + 1) / 2));
  ctx.save();
  ctx.fillStyle = vary(c, -0.25); ctx.fillRect(x - h * 0.018, y - h * 0.9, h * 0.036, h * 0.9);
  const tiers = 9;
  for (let i = 0; i < tiers; i++) {
    const u = i / tiers, ty = y - h * (0.22 + u * 0.78), w = h * (0.26 * (1 - u) + 0.03);
    ctx.fillStyle = vary(c, (r(i) - 0.5) * 0.18 - u * 0.05);
    ctx.beginPath(); ctx.moveTo(x - w, ty + h * 0.07);
    for (let j = 0; j <= 6; j++) { const xx = x - w + (j / 6) * w * 2; ctx.lineTo(xx, ty + h * 0.07 + (j % 2 ? h * 0.025 : 0) + Math.abs(xx - x) * 0.18); }
    ctx.lineTo(x, ty - h * 0.06); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// Biệt thự Pháp trên sườn đồi: tường, mái dốc, ống khói, cửa sổ sáng.
function villa(ctx, x, y, w, c, roof, lit, winC, seed) {
  const h = w * 0.55;
  ctx.fillStyle = c; ctx.fillRect(x, y - h, w, h);
  ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(x - w * 0.06, y - h); ctx.lineTo(x + w * 0.3, y - h - w * 0.42); ctx.lineTo(x + w * 0.72, y - h - w * 0.42); ctx.lineTo(x + w * 1.06, y - h); ctx.closePath(); ctx.fill();
  ctx.fillRect(x + w * 0.62, y - h - w * 0.58, w * 0.08, w * 0.22);
  for (let i = 0; i < 3; i++) {
    const wx = x + w * (0.14 + i * 0.28), wy = y - h * 0.72;
    ctx.fillStyle = lit && ((seed + i) % 3 !== 1) ? winC : vary(c, -0.45);
    ctx.fillRect(wx, wy, w * 0.12, h * 0.36);
  }
}

// ---------- 1. PHỐ DỐC ĐÀ LẠT ----------
// o.time 'dusk'|'night'|'mist'|'rain'; o.lamps (đèn đường bật, mặc định trừ 'mist'); o.wall (tường đá trái)
export const PHO = { lamps: [{ x: 380, y: 410 }, { x: 1470, y: 470 }], ground: 900 };
export function phoDoc(k, o = {}) {
  const time = o.time ?? 'dusk', S = SKY[time], W = k.W;
  const lamps = o.lamps ?? time !== 'mist';
  cached(k, `pho|${time}|${lamps}|${W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = vgrad(ctx, 0, 620, S.sky.map((c, i) => [i / 3, c])); ctx.fillRect(-50, -50, W + 100, 700);
    if (time === 'dusk') glow(ctx, 1380, 520, 520, 'rgba(255,190,140,0.45)');
    if (time === 'night') { for (let i = 0; i < 70; i++) { ctx.globalAlpha = 0.25 + 0.5 * R(k, i); ctx.fillStyle = '#e8eef5'; ctx.fillRect(R(k, i + 1) * W, R(k, i + 2) * 380, 2, 2); } ctx.globalAlpha = 1; glow(ctx, 1560, 150, 160, 'rgba(220,235,255,0.35)'); ctx.fillStyle = '#e9efe9'; ctx.beginPath(); ctx.arc(1560, 150, 34, 0, Math.PI * 2); ctx.fill(); }
    // ba lớp đồi thông + sương xen giữa
    pineRidge(ctx, k, 470, 90, mix(S.far, S.fog, 0.45), 3, W, 0.8);
    ctx.fillStyle = vgrad(ctx, 380, 620, [[0, rgba(S.fog.startsWith('#') ? S.fog : '#cccccc', 0)], [1, rgba(S.fog, 0.55)]]); ctx.fillRect(-50, 380, W + 100, 260);
    pineRidge(ctx, k, 560, 110, mix(S.mid, S.fog, 0.25), 7, W);
    // biệt thự rải trên sườn
    const vc = time === 'night' ? '#3c4650' : time === 'mist' ? '#c9c6b8' : '#b9ab98';
    const rf = time === 'night' ? '#2a2226' : '#7a3e30';
    [[160, 560, 120], [430, 590, 90], [1180, 545, 140], [1500, 585, 100], [1730, 560, 120]].forEach(([x, y, w], i) => villa(ctx, x, y, w, mix(vc, S.fog, 0.3), mix(rf, S.fog, 0.3), lamps || time === 'night', S.win, i));
    ctx.fillStyle = vgrad(ctx, 500, 700, [[0, rgba(S.fog, 0)], [1, rgba(S.fog, 0.6)]]); ctx.fillRect(-50, 500, W + 100, 220);
    pineRidge(ctx, k, 690, 70, S.near, 11, W, 1.2);
    // đường dốc + vỉa hè + tường đá
    ctx.fillStyle = vgrad(ctx, 660, 1080, [[0, mix(S.near, '#2a2e34', 0.5)], [1, '#14181c']]);
    ctx.beginPath(); ctx.moveTo(-50, 1080); ctx.lineTo(-50, 760); ctx.quadraticCurveTo(700, 700, 1300, 690); ctx.lineTo(W + 50, 700); ctx.lineTo(W + 50, 1080); ctx.fill();
    ctx.fillStyle = mix('#5a5a58', S.fog, 0.15); ctx.beginPath(); ctx.moveTo(-50, 830); ctx.quadraticCurveTo(700, 770, W + 50, 745); ctx.lineTo(W + 50, 770); ctx.quadraticCurveTo(700, 800, -50, 860); ctx.fill();
    // vạch kẻ đường mờ
    ctx.strokeStyle = 'rgba(230,220,190,0.25)'; ctx.lineWidth = 6; ctx.setLineDash([60, 50]); ctx.beginPath(); ctx.moveTo(-50, 990); ctx.quadraticCurveTo(800, 900, W + 50, 860); ctx.stroke(); ctx.setLineDash([]);
    // tường đá kè bên trái
    if (o.wall !== false) {
      ctx.fillStyle = mix('#5d5a52', S.near, 0.35); ctx.beginPath(); ctx.moveTo(-50, 520); ctx.lineTo(560, 620); ctx.lineTo(560, 790); ctx.lineTo(-50, 845); ctx.fill();
      for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) { const x = -40 + c * 68 + (r % 2) * 30, y = 560 + r * 38 + c * 9; ctx.fillStyle = vary(mix('#6a665c', S.near, 0.3), (R(k, r * 20 + c) - 0.5) * 0.25); rr(ctx, x, y, 60, 32, 8); ctx.fill(); }
      ctx.fillStyle = 'rgba(30,60,40,0.35)'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.ellipse(R(k, i + 500) * 560, 540 + R(k, i + 501) * 70, 30, 12, 0, 0, Math.PI * 2); ctx.fill(); }
    }
    // hàng rào sắt + cổng biệt thự bên phải
    ctx.strokeStyle = '#151a1e'; ctx.lineWidth = 4;
    for (let x = 1240; x < W; x += 26) { ctx.beginPath(); ctx.moveTo(x, 700); ctx.lineTo(x, 610); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 5, 616); ctx.lineTo(x, 602); ctx.lineTo(x + 5, 616); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(1240, 640); ctx.lineTo(W, 640); ctx.moveTo(1240, 690); ctx.lineTo(W, 690); ctx.stroke();
    // cây thông gần
    pine(ctx, 1780, 760, 760, mix('#1b2a24', S.near, 0.3), 3, k);
    pine(ctx, 90, 720, 640, mix('#1d2c26', S.near, 0.3), 5, k);
    // cột đèn đường kiểu Pháp
    for (const L of PHO.lamps) {
      ctx.fillStyle = '#12161a'; ctx.fillRect(L.x - 5, L.y, 10, 900 - L.y - (L.x > 1000 ? 120 : 60));
      ctx.fillRect(L.x - 14, L.y + 300, 28, 14); ctx.beginPath(); ctx.moveTo(L.x - 24, L.y + 10); ctx.lineTo(L.x + 24, L.y + 10); ctx.lineTo(L.x + 15, L.y - 40); ctx.lineTo(L.x - 15, L.y - 40); ctx.closePath(); ctx.fill();
      ctx.fillStyle = lamps ? '#ffe2a6' : '#55606a'; ctx.fillRect(L.x - 11, L.y - 34, 22, 40);
    }
  });
  const { ctx } = k, t = T(k);
  // quầng đèn + vệt phản chiếu mặt đường ướt
  if (lamps) for (const [i, L] of PHO.lamps.entries()) {
    const f = 1 + 0.03 * Math.sin(t * 7 + i * 2);
    glow(ctx, L.x, L.y - 14, 230 * f, 'rgba(255,205,130,0.55)');
    glow(ctx, L.x, L.y - 14, 60, 'rgba(255,240,200,0.9)');
    if (time === 'rain' || time === 'night' || o.wet) { ctx.save(); ctx.globalAlpha = 0.35; const g = ctx.createLinearGradient(0, 760, 0, 1080); g.addColorStop(0, 'rgba(255,200,120,0.6)'); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; for (let j = 0; j < 5; j++) ctx.fillRect(L.x - 18 + j * 8 + Math.sin(t * 3 + j) * 3, 780 + (L.x > 1000 ? -40 : 0), 5, 300); ctx.restore(); }
  }
  // sương trôi ở thung
  fogBand(k, 640, 0.45, S.fog, 1);
}
// Dải sương trôi ngang (động). y: tâm dải, a: đậm.
export function fogBand(k, y, a = 0.4, color = '#d6dfe0', seed = 0, speed = 14) {
  const { ctx, W } = k, t = T(k);
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const x = ((R(k, i + seed * 50) * (W + 800) + t * speed * (0.6 + R(k, i + 9) * 0.8)) % (W + 800)) - 400;
    const yy = y + (R(k, i + seed * 30) - 0.5) * 90, rw = 380 + R(k, i + 70) * 300;
    const g = ctx.createRadialGradient(x, yy, 0, x, yy, rw);
    g.addColorStop(0, rgba(color, a * 0.7)); g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, yy, rw, rw * 0.22, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
// Mưa xiên + hạt bắn trên mặt đất.
export function rain(k, a = 0.5, o = {}) {
  const { ctx, W, H } = k, t = T(k);
  ctx.save(); ctx.strokeStyle = `rgba(200,215,230,${a})`; ctx.lineWidth = 1.6;
  for (let i = 0; i < 160; i++) {
    const sp = 1600 + R(k, i) * 700, x0 = R(k, i + 300) * (W + 300), y = ((R(k, i + 600) * H + t * sp) % (H + 100)) - 50;
    const x = (x0 - (t * sp * 0.12) % (W + 300) + W + 300) % (W + 300) - 150;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 34); ctx.stroke();
  }
  if (o.ground) { ctx.fillStyle = `rgba(220,230,240,${a * 0.8})`; for (let i = 0; i < 26; i++) { const u = (t * 2.3 + R(k, i + 900)) % 1; ctx.beginPath(); ctx.ellipse(R(k, i + 950) * W, o.ground + R(k, i + 960) * 160, 14 * u, 3 * u, 0, 0, Math.PI * 2); ctx.globalAlpha = 1 - u; ctx.fill(); } }
  ctx.restore();
}

// ---------- đồng hồ treo tường (dùng nhiều nơi) ----------
// time: giờ thập phân (vd 9.2 = 9:12); stopped: kim đứng. style 'round'|'square'|'oct'|'cuckoo'
export function clockFace(ctx, x, y, r, time, o = {}) {
  const rim = o.rim ?? '#b08a4a', face = o.face ?? '#f1ead8', st = o.style ?? 'round';
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = r * 0.25; ctx.shadowOffsetY = r * 0.08;
  ctx.fillStyle = rim; ctx.beginPath();
  if (st === 'square') ctx.roundRect(x - r * 1.12, y - r * 1.12, r * 2.24, r * 2.24, r * 0.12);
  else if (st === 'oct') { for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; ctx.lineTo(x + Math.cos(a) * r * 1.18, y + Math.sin(a) * r * 1.18); } ctx.closePath(); }
  else ctx.arc(x, y, r * 1.12, 0, Math.PI * 2);
  ctx.fill(); ctx.restore();
  ctx.save();
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, face);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3a3030'; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ctx.lineWidth = i % 3 ? r * 0.025 : r * 0.06; ctx.beginPath(); ctx.moveTo(x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8); ctx.lineTo(x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92); ctx.stroke(); }
  const hA = ((time % 12) / 12) * Math.PI * 2, mA = ((time % 1)) * Math.PI * 2;
  ctx.lineCap = 'round'; ctx.strokeStyle = '#1e1a1c';
  ctx.lineWidth = r * 0.07; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(hA) * r * 0.5, y - Math.cos(hA) * r * 0.5); ctx.stroke();
  ctx.lineWidth = r * 0.045; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(mA) * r * 0.76, y - Math.cos(mA) * r * 0.76); ctx.stroke();
  if (o.sec != null) { const sA = (o.sec / 60) * Math.PI * 2; ctx.strokeStyle = PAL.clue; ctx.lineWidth = r * 0.02; ctx.beginPath(); ctx.moveTo(x - Math.sin(sA) * r * 0.15, y + Math.cos(sA) * r * 0.15); ctx.lineTo(x + Math.sin(sA) * r * 0.84, y - Math.cos(sA) * r * 0.84); ctx.stroke(); }
  ctx.fillStyle = '#1e1a1c'; ctx.beginPath(); ctx.arc(x, y, r * 0.06, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 0.25; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.45, r * 0.4, r * 0.16, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// Đồng hồ quả lắc đứng (cao h, chân ở y). time, swing (quả lắc chạy) — dùng làm manh mối giờ.
export function grandClock(k, x, y, h, time, o = {}) {
  const { ctx } = k, w = h * 0.24, wood = o.wood ?? '#4a2a1c';
  ctx.save();
  ctx.fillStyle = vgrad(ctx, y - h, y, [[0, vary(wood, 0.08)], [1, vary(wood, -0.25)]]);
  ctx.beginPath(); ctx.moveTo(x - w * 0.62, y - h * 0.78); ctx.lineTo(x - w * 0.5, y - h * 0.98); ctx.quadraticCurveTo(x, y - h * 1.06, x + w * 0.5, y - h * 0.98); ctx.lineTo(x + w * 0.62, y - h * 0.78); ctx.lineTo(x + w * 0.42, y - h * 0.7); ctx.lineTo(x + w * 0.42, y - h * 0.08); ctx.lineTo(x + w * 0.55, y); ctx.lineTo(x - w * 0.55, y); ctx.lineTo(x - w * 0.42, y - h * 0.08); ctx.lineTo(x - w * 0.42, y - h * 0.7); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = vary(wood, -0.5); ctx.lineWidth = 3; ctx.stroke();
  // cửa kính quả lắc
  ctx.fillStyle = '#1a120e'; rr(ctx, x - w * 0.28, y - h * 0.62, w * 0.56, h * 0.48, w * 0.1); ctx.fill();
  const sw = o.stopped ? 0 : Math.sin(T(k) * Math.PI) * 0.22;
  ctx.save(); ctx.beginPath(); ctx.rect(x - w * 0.28, y - h * 0.62, w * 0.56, h * 0.48); ctx.clip();
  ctx.translate(x, y - h * 0.62); ctx.rotate(sw); ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, h * 0.36); ctx.stroke();
  ctx.fillStyle = '#d9b45a'; ctx.beginPath(); ctx.arc(0, h * 0.38, w * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.globalAlpha = 0.18; ctx.fillStyle = '#fff'; ctx.fillRect(x - w * 0.22, y - h * 0.6, w * 0.08, h * 0.44); ctx.globalAlpha = 1;
  ctx.restore();
  clockFace(ctx, x, y - h * 0.82, w * 0.36, time, { rim: '#c9a24a', sec: o.sec });
}

// ---------- 2. TIỆM ĐỒNG HỒ TƯ HOÀ (nhà Khuê) ----------
export const TIEM = { lamp: { x: 1240, y: 560, r: 620, warm: 1 }, win: { x: 260, y: 420 }, ground: 960 };
const WALL_CLOCKS = [[560, 210, 62, 'round'], [720, 170, 46, 'oct'], [870, 230, 70, 'square'], [1040, 180, 52, 'round'], [1200, 240, 60, 'oct'], [1370, 190, 48, 'round'], [640, 360, 50, 'square'], [800, 390, 40, 'round'], [960, 380, 56, 'round'], [1120, 400, 44, 'square'], [1290, 380, 54, 'round'], [1440, 360, 40, 'oct']];
export function tiemDongHo(k, o = {}) {
  const W = k.W, night = o.night ?? true;
  cached(k, `tiem|${night}|${W}`, () => {
    const ctx = k.ctx;
    // tường gỗ ốp
    ctx.fillStyle = vgrad(ctx, 0, 960, [[0, '#2a1c16'], [0.6, '#3a271c'], [1, '#22160f']]); ctx.fillRect(-50, -50, W + 100, 1150);
    for (let x = 0; x < W; x += 64) { ctx.fillStyle = vary('#3a271c', (R(k, x) - 0.5) * 0.18); ctx.fillRect(x + 2, 0, 60, 640); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x, 0, 3, 640); }
    ctx.fillStyle = '#1e140e'; ctx.fillRect(-50, 620, W + 100, 26); ctx.fillStyle = '#5a3c28'; ctx.fillRect(-50, 616, W + 100, 6);
    // cửa sổ trái: phố đêm mưa, đèn nhoè
    ctx.fillStyle = night ? '#0d1a24' : '#8ea4a8'; ctx.fillRect(70, 120, 380, 560);
    for (let i = 0; i < 16; i++) glow(ctx, 90 + R(k, i) * 340, 300 + R(k, i + 40) * 340, 24 + R(k, i + 80) * 40, i % 3 ? 'rgba(255,190,110,0.55)' : 'rgba(150,200,255,0.4)');
    ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 18; ctx.strokeRect(70, 120, 380, 560); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(260, 120); ctx.lineTo(260, 680); ctx.moveTo(70, 380); ctx.lineTo(450, 380); ctx.stroke();
    ctx.fillStyle = 'rgba(180,200,220,0.08)'; ctx.fillRect(70, 120, 380, 560);
    // kệ + đồng hồ treo
    ctx.fillStyle = '#4a3020'; ctx.fillRect(520, 470, 1000, 18); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(520, 488, 1000, 10);
    // tủ kính trưng bày (quầy)
    ctx.fillStyle = vgrad(ctx, 700, 1080, [[0, '#4e3322'], [1, '#2a1a10']]); ctx.fillRect(560, 720, 1360, 400);
    ctx.fillStyle = '#6a4630'; ctx.fillRect(540, 700, 1400, 30);
    ctx.fillStyle = 'rgba(160,190,200,0.14)'; ctx.fillRect(600, 760, 1280, 150);
    ctx.fillStyle = '#5a1f22'; ctx.fillRect(610, 860, 1260, 46);
    for (let i = 0; i < 11; i++) { const x = 660 + i * 112, y = 870; ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#f1ead8'; ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#3a2a2a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y + 14); ctx.lineTo(x, y + 30); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 3; ctx.strokeRect(600, 760, 1280, 150);
    // dụng cụ trên quầy: đèn bàn chụp xanh, khay, kính lúp
    ctx.fillStyle = '#2d4a3a'; ctx.beginPath(); ctx.moveTo(1150, 560); ctx.lineTo(1330, 560); ctx.lineTo(1300, 610); ctx.lineTo(1180, 610); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9a24a'; ctx.fillRect(1236, 610, 8, 90); ctx.fillRect(1200, 690, 80, 12);
    ctx.fillStyle = '#3a2a22'; rr(ctx, 900, 676, 220, 26, 6); ctx.fill();
    ctx.fillStyle = '#c6cad3'; ctx.beginPath(); ctx.arc(980, 682, 22, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#f6f1e4'; ctx.beginPath(); ctx.arc(980, 682, 16, 0, Math.PI * 2); ctx.fill();
    // biển tên tiệm (chữ ngược nhìn từ trong) → biển gỗ trong tiệm
    ctx.fillStyle = '#2a1a12'; rr(ctx, 1560, 70, 300, 90, 8); ctx.fill(); ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 3; ctx.stroke();
  });
  const { ctx } = k, t = T(k);
  k.text('ĐỒNG HỒ TƯ HOÀ', 1710, 115, { size: 30, font: FONT.serif, weight: 700, color: '#d9b45a' });
  // đồng hồ treo chạy (mỗi chiếc lệch giờ; o.stop = chỉ số chiếc dừng)
  WALL_CLOCKS.forEach(([x, y, r, s], i) => clockFace(ctx, x, y, r, (o.time ?? 9.2) + (i % 4) * 0.25 + (o.stop?.includes(i) ? 0 : t / 3600), { style: s, rim: i % 3 ? '#8a6a3a' : '#5a3a22', sec: o.stop?.includes(i) ? null : (t * 1 + i * 7) % 60 }));
  grandClock(k, 1700, 960, 640, (o.time ?? 9.2) + t / 3600, { sec: (t + 30) % 60 });
  glow(ctx, TIEM.lamp.x, 640, 300, 'rgba(255,214,140,0.35)');
}

// ---------- 3. SẢNH NHÀ NGHỈ ĐỒI THÔNG (nhà Đăng) ----------
// o.keys: mảng 10 phần tử 1/0 (chìa còn/không) cho phòng 101–105, 201–205; o.clock (giờ trên đồng hồ tường); o.cal (chữ lịch)
export const SANH = { lamp: { x: 1060, y: 250, r: 760, warm: 1 }, desk: { x: 1180, y: 760 }, keys: { x: 1060, y: 330 }, ground: 980 };
export function sanhNhaNghi(k, o = {}) {
  const W = k.W, keys = o.keys ?? [1, 1, 0, 1, 1, 1, 1, 1, 0, 1];
  cached(k, `sanh|${keys.join('')}|${o.cal ?? ''}|${W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = '#5a3e2c'; ctx.fillRect(-50, -50, W + 100, 1200);
    // giấy dán tường hoạ tiết
    ctx.fillStyle = vgrad(ctx, 0, 560, [[0, '#6b5a3e'], [1, '#7a6646']]); ctx.fillRect(-50, -50, W + 100, 610);
    ctx.fillStyle = 'rgba(255,240,200,0.06)'; for (let y = 20; y < 560; y += 70) for (let x = (y / 70) % 2 ? 35 : 0; x < W; x += 70) { ctx.beginPath(); ctx.moveTo(x, y - 14); ctx.lineTo(x + 10, y); ctx.lineTo(x, y + 14); ctx.lineTo(x - 10, y); ctx.fill(); }
    // ốp gỗ thông dưới
    for (let x = 0; x < W; x += 48) { ctx.fillStyle = vary('#8a5f3c', (R(k, x + 7) - 0.5) * 0.15); ctx.fillRect(x, 560, 46, 520); }
    ctx.fillStyle = '#3a2618'; ctx.fillRect(-50, 548, W + 100, 16);
    ctx.fillStyle = vgrad(ctx, 940, 1080, [[0, '#3a2a20'], [1, '#22170f']]); ctx.fillRect(-50, 940, W + 100, 160);
    // cầu thang trái
    ctx.fillStyle = '#4a3020'; ctx.beginPath(); ctx.moveTo(-50, 980); ctx.lineTo(380, 980); ctx.lineTo(-50, 300); ctx.fill();
    for (let i = 0; i < 9; i++) { const y = 940 - i * 74, x = 360 - i * 50; ctx.fillStyle = '#6a4630'; ctx.fillRect(-50, y, x + 50, 14); }
    ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(420, 860); ctx.lineTo(-20, 240); ctx.stroke();
    ctx.lineWidth = 5; for (let i = 0; i < 9; i++) { const x = 400 - i * 50, y = 830 - i * 70; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 120); ctx.stroke(); }
    // cửa sổ sương
    ctx.fillStyle = vgrad(ctx, 130, 470, [[0, '#9fb4b6'], [1, '#d4dcd6']]); ctx.fillRect(520, 130, 280, 340);
    for (let i = 0; i < 4; i++) pine(ctx, 560 + i * 70, 470, 200 + R(k, i) * 80, '#6f8a88', i + 20, k);
    ctx.fillStyle = 'rgba(230,236,232,0.5)'; ctx.fillRect(520, 380, 280, 90);
    ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 14; ctx.strokeRect(520, 130, 280, 340); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(660, 130); ctx.lineTo(660, 470); ctx.moveTo(520, 300); ctx.lineTo(800, 300); ctx.stroke();
    // bảng treo chìa khoá
    const bx = 930, by = 230;
    ctx.fillStyle = '#3a2416'; rr(ctx, bx, by, 300, 210, 10); ctx.fill(); ctx.strokeStyle = '#6a4630'; ctx.lineWidth = 6; ctx.stroke();
    for (let i = 0; i < 10; i++) {
      const x = bx + 40 + (i % 5) * 55, y = by + 40 + Math.floor(i / 5) * 95;
      ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '600 15px "IBM Plex Mono"'; ctx.textAlign = 'center'; ctx.fillStyle = '#e8d8b8'; ctx.fillText(String((i < 5 ? 101 : 201) + (i % 5)), x, y - 12);
      if (keys[i]) { ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 22); ctx.stroke(); ctx.fillStyle = '#c9a24a'; ctx.fillRect(x - 3, y + 22, 6, 18); ctx.fillStyle = i % 2 ? '#8a2e2a' : '#2e5a6a'; rr(ctx, x - 11, y + 38, 22, 30, 4); ctx.fill(); }
    }
    // quầy lễ tân
    ctx.fillStyle = vgrad(ctx, 680, 1000, [[0, '#7a5034'], [1, '#4a2e1c']]); ctx.fillRect(860, 680, 760, 320);
    ctx.fillStyle = '#9a6a44'; ctx.fillRect(840, 664, 800, 30);
    for (let i = 0; i < 4; i++) { ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 3; ctx.strokeRect(890 + i * 182, 720, 160, 240); }
    // sổ khách, chuông, điện thoại quay số
    ctx.fillStyle = '#e8dcc0'; ctx.save(); ctx.translate(1060, 650); ctx.rotate(-0.06); ctx.fillRect(-80, -12, 160, 22); ctx.fillStyle = '#5a1f22'; ctx.fillRect(-80, 8, 160, 6); ctx.restore();
    ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.arc(1250, 652, 22, Math.PI, 0); ctx.fill(); ctx.fillRect(1226, 652, 48, 8);
    ctx.fillStyle = '#1e1a1c'; rr(ctx, 1380, 618, 120, 48, 14); ctx.fill(); ctx.fillStyle = '#2a2426'; rr(ctx, 1372, 600, 136, 22, 10); ctx.fill(); ctx.fillStyle = '#e8e0d0'; ctx.beginPath(); ctx.arc(1440, 642, 16, 0, Math.PI * 2); ctx.fill();
    // lịch treo + tranh
    ctx.fillStyle = '#efe7d6'; ctx.fillRect(1320, 250, 130, 170); ctx.fillStyle = PAL.clue; ctx.fillRect(1320, 250, 130, 36);
    ctx.font = '600 22px "IBM Plex Mono"'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(o.calMonth ?? 'THÁNG 12', 1385, 275);
    ctx.font = '800 60px "Playfair Display"'; ctx.fillStyle = '#2a2224'; ctx.fillText(o.cal ?? '20', 1385, 360); ctx.font = '500 18px "IBM Plex Mono"'; ctx.fillText(o.calYear ?? '1997', 1385, 400);
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(1520, 200, 300, 220); ctx.fillStyle = vgrad(ctx, 215, 405, [[0, '#a9b8b0'], [1, '#d8cfb6']]); ctx.fillRect(1535, 215, 270, 190);
    ctx.save(); ctx.beginPath(); ctx.rect(1535, 215, 270, 190); ctx.clip(); pineRidge(ctx, k, 380, 40, '#6a8078', 41, 1805); ctx.restore();
    // chậu cẩm tú cầu
    ctx.fillStyle = '#3a4a3a'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(1720 + (R(k, i + 60) - 0.5) * 140, 860 + (R(k, i + 61) - 0.5) * 60, 30, 14, R(k, i), 0, Math.PI * 2); ctx.fill(); }
    for (let i = 0; i < 5; i++) { const x = 1680 + (i % 3) * 45, y = 820 - Math.floor(i / 3) * 40; for (let j = 0; j < 16; j++) { ctx.fillStyle = vary(i % 2 ? '#7a8ac8' : '#a98ad0', (R(k, i * 20 + j) - 0.5) * 0.3); ctx.beginPath(); ctx.arc(x + (R(k, j + i * 7) - 0.5) * 50, y + (R(k, j + i * 9) - 0.5) * 40, 9, 0, Math.PI * 2); ctx.fill(); } }
    ctx.fillStyle = '#6a3a2a'; ctx.beginPath(); ctx.moveTo(1650, 880); ctx.lineTo(1790, 880); ctx.lineTo(1770, 990); ctx.lineTo(1670, 990); ctx.fill();
    // đèn thả
    ctx.strokeStyle = '#1a120c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1060, -10); ctx.lineTo(1060, 150); ctx.stroke();
    ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.moveTo(1010, 200); ctx.lineTo(1110, 200); ctx.lineTo(1080, 150); ctx.lineTo(1040, 150); ctx.closePath(); ctx.fill();
  });
  const { ctx } = k;
  glow(ctx, 1060, 210, 140, 'rgba(255,225,160,0.7)');
  clockFace(ctx, 760, 70 + 40, 46, (o.clock ?? 21.2) + T(k) / 3600, { rim: '#4a2e1c', sec: (T(k) * 1) % 60 });
}

// ---------- 4. PHÒNG KHÁCH BIỆT THỰ ----------
// o.fire (lò sưởi cháy 0..1), o.clock (giờ đồng hồ quả lắc), o.clockStopped, o.time 'night'|'day'
export const BIETTHU = { fire: { x: 560, y: 760, r: 700, warm: 1.2 }, clock: { x: 1640, y: 930 }, win: { x: 1110, y: 420 }, ground: 940 };
export function bietThu(k, o = {}) {
  const W = k.W, night = (o.time ?? 'night') === 'night';
  cached(k, `biet|${night}|${W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = vgrad(ctx, 0, 620, [[0, '#3a4a44'], [1, '#2c3a36']]); ctx.fillRect(-50, -50, W + 100, 700);
    // giấy dán tường gấm
    ctx.fillStyle = 'rgba(200,220,200,0.07)';
    for (let y = 40; y < 600; y += 110) for (let x = (y / 110) % 2 ? 55 : 0; x < W; x += 110) { ctx.beginPath(); ctx.ellipse(x, y, 16, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y, 34, 12, 0, 0, Math.PI * 2); ctx.fill(); }
    // phào trần
    ctx.fillStyle = '#d8d0bc'; ctx.fillRect(-50, 0, W + 100, 34); ctx.fillStyle = '#b8ae98'; ctx.fillRect(-50, 34, W + 100, 10);
    // ốp chân tường
    ctx.fillStyle = '#4a3326'; ctx.fillRect(-50, 600, W + 100, 360);
    for (let x = 20; x < W; x += 220) { ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 4; ctx.strokeRect(x, 640, 180, 260); ctx.strokeStyle = 'rgba(255,220,180,0.08)'; ctx.strokeRect(x + 6, 646, 168, 248); }
    ctx.fillStyle = '#2a1c14'; ctx.fillRect(-50, 596, W + 100, 10);
    // sàn gỗ xương cá
    ctx.fillStyle = '#3a271c'; ctx.fillRect(-50, 940, W + 100, 200);
    for (let y = 950; y < 1090; y += 26) for (let x = -40 + ((y / 26) % 2) * 40; x < W + 60; x += 80) { ctx.fillStyle = vary('#4e3424', (R(k, x + y) - 0.5) * 0.2); ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, -0.6, 1, 0, 0); ctx.fillRect(0, 0, 76, 24); ctx.restore(); }
    // cửa sổ Pháp cao
    const wx = 960, ww = 300;
    ctx.fillStyle = night ? vgrad(ctx, 120, 860, [[0, '#0b1622'], [1, '#1d3240']]) : vgrad(ctx, 120, 860, [[0, '#a9bcbc'], [1, '#dfe2da']]);
    ctx.fillRect(wx, 120, ww, 740);
    for (let i = 0; i < 4; i++) pine(ctx, wx + 30 + i * 80, 860, 420 + R(k, i + 3) * 200, night ? '#0e1a1c' : '#7a9290', i + 40, k);
    ctx.fillStyle = night ? 'rgba(120,150,170,0.18)' : 'rgba(230,236,232,0.45)'; ctx.fillRect(wx, 560, ww, 300);
    ctx.strokeStyle = '#e8e2d2'; ctx.lineWidth = 16; ctx.strokeRect(wx, 120, ww, 740); ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(wx + ww / 2, 120); ctx.lineTo(wx + ww / 2, 860); for (let y = 300; y < 860; y += 180) { ctx.moveTo(wx, y); ctx.lineTo(wx + ww, y); } ctx.stroke();
    ctx.fillStyle = '#3e5a48'; ctx.fillRect(wx - 90, 110, 80, 760); ctx.fillRect(wx + ww + 10, 110, 80, 760);
    for (let y = 130; y < 860; y += 22) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(wx - 86, y, 72, 8); ctx.fillRect(wx + ww + 14, y, 72, 8); }
    // rèm nhung
    for (const [x0, dir] of [[wx - 140, 1], [wx + ww + 140, -1]]) { ctx.fillStyle = vgrad(ctx, 60, 900, [[0, '#6a1f24'], [1, '#3e1014']]); ctx.beginPath(); ctx.moveTo(x0 - 60 * dir, 60); ctx.lineTo(x0 + 70 * dir, 60); ctx.quadraticCurveTo(x0 + 20 * dir, 480, x0 + 60 * dir, 920); ctx.lineTo(x0 - 60 * dir, 920); ctx.fill(); for (let i = 0; i < 4; i++) { ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 - 40 * dir + i * 25 * dir, 70); ctx.quadraticCurveTo(x0 - 20 * dir + i * 22 * dir, 500, x0 - 30 * dir + i * 25 * dir, 910); ctx.stroke(); } }
    // lò sưởi đá
    const fx = 560;
    ctx.fillStyle = '#8a8276'; ctx.fillRect(fx - 240, 520, 480, 420);
    for (let r = 0; r < 10; r++) for (let c = 0; c < 7; c++) { ctx.fillStyle = vary('#8a8276', (R(k, r * 9 + c + 200) - 0.5) * 0.25); rr(ctx, fx - 236 + c * 68 + (r % 2) * 20, 524 + r * 42, 64, 38, 6); ctx.fill(); }
    ctx.fillStyle = '#e2dccb'; ctx.fillRect(fx - 280, 500, 560, 34);
    ctx.fillStyle = '#120a08'; ctx.beginPath(); ctx.moveTo(fx - 150, 940); ctx.lineTo(fx - 150, 720); ctx.quadraticCurveTo(fx, 640, fx + 150, 720); ctx.lineTo(fx + 150, 940); ctx.fill();
    // đồ trên bệ lò: khung ảnh, chân nến
    ctx.fillStyle = '#c9a24a'; ctx.fillRect(fx - 200, 440, 70, 60); ctx.fillStyle = '#6a6a70'; ctx.fillRect(fx - 192, 448, 54, 44);
    ctx.fillStyle = '#c9a24a'; ctx.fillRect(fx + 150, 420, 10, 80); ctx.fillRect(fx + 135, 492, 40, 8);
    // tranh sơn dầu
    ctx.fillStyle = '#8a6a2a'; ctx.fillRect(fx - 150, 140, 300, 260); ctx.fillStyle = vgrad(ctx, 160, 380, [[0, '#2c3a40'], [1, '#5a4a3a']]); ctx.fillRect(fx - 130, 160, 260, 220);
    ctx.fillStyle = '#d8b898'; ctx.beginPath(); ctx.ellipse(fx, 250, 40, 52, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#1a1416'; ctx.beginPath(); ctx.ellipse(fx, 218, 46, 34, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#2a2a3a'; ctx.beginPath(); ctx.moveTo(fx - 90, 380); ctx.quadraticCurveTo(fx, 290, fx + 90, 380); ctx.fill();
    // ghế bành
    for (const [x, f] of [[230, 1], [1540, -1]]) { ctx.fillStyle = '#5a2a2a'; rr(ctx, x - 110, 760, 220, 160, 30); ctx.fill(); ctx.fillStyle = '#6e3432'; rr(ctx, x - 120 + f * 10, 640, 200, 160, 40); ctx.fill(); ctx.fillStyle = '#4a2222'; rr(ctx, x - 130, 760, 50, 140, 20); ctx.fill(); rr(ctx, x + 80, 760, 50, 140, 20); ctx.fill(); }
    // thảm
    ctx.fillStyle = '#5a2a24'; ctx.beginPath(); ctx.ellipse(900, 1010, 640, 70, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(900, 1010, 600, 58, 0, 0, Math.PI * 2); ctx.stroke();
  });
  const { ctx } = k, t = T(k), f = o.fire ?? 1;
  // lửa lò sưởi
  if (f > 0) {
    const fx = 560;
    for (let i = 0; i < 7; i++) {
      const x = fx - 90 + i * 30, hh = (70 + 50 * Math.abs(Math.sin(t * (3 + i * 0.7) + i))) * f;
      const g = ctx.createLinearGradient(0, 930 - hh, 0, 930); g.addColorStop(0, 'rgba(255,220,120,0)'); g.addColorStop(0.4, 'rgba(255,170,60,0.9)'); g.addColorStop(1, 'rgba(220,70,30,0.95)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 22, 930); ctx.quadraticCurveTo(x - 18 + Math.sin(t * 5 + i) * 8, 930 - hh * 0.6, x + Math.sin(t * 4 + i) * 10, 930 - hh); ctx.quadraticCurveTo(x + 18, 930 - hh * 0.5, x + 22, 930); ctx.fill();
    }
    ctx.fillStyle = '#2a1610'; for (let i = 0; i < 3; i++) { rr(ctx, fx - 110 + i * 70, 920, 90, 22, 10); ctx.fill(); }
    glow(ctx, fx, 860, 260 * (1 + 0.05 * Math.sin(t * 9)), 'rgba(255,150,60,0.5)', f);
  }
  // đèn chùm
  ctx.strokeStyle = '#1a120c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1500, 40); ctx.lineTo(1500, 130); ctx.stroke();
  ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.ellipse(1500, 150, 90, 18, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 5; i++) { const x = 1420 + i * 40; ctx.fillStyle = '#f2ead8'; ctx.fillRect(x - 4, 118, 8, 22); if (o.chandelier !== false) glow(ctx, x, 112, 26, 'rgba(255,220,150,0.8)'); }
  grandClock(k, BIETTHU.clock.x, BIETTHU.clock.y, 560, (o.clock ?? 21.5) + (o.clockStopped ? 0 : t / 3600), { stopped: o.clockStopped, sec: o.clockStopped ? 12 : (t + 5) % 60 });
}

// ---------- 5. RỪNG THÔNG ----------
export function rungThong(k, o = {}) {
  const W = k.W, time = o.time ?? 'mist', S = SKY[time];
  cached(k, `rung|${time}|${W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = vgrad(ctx, 0, 1080, [[0, mix(S.sky[1], S.mid, 0.3)], [0.6, S.sky[2]], [1, mix(S.near, '#2a2a20', 0.4)]]); ctx.fillRect(-50, -50, W + 100, 1200);
    // nhiều lớp thân thông mờ dần: thân thuôn, vỏ sần, cành cụt, tán kim ở ngọn
    for (let layer = 0; layer < 4; layer++) {
      const fogK = 1 - layer / 3.2, col = mix(mix('#3a2e26', S.near, 0.35), S.fog, clamp(fogK * 0.72)), n = 5 + layer * 2;
      const foli = mix(mix('#1f3a2c', S.near, 0.3), S.fog, clamp(fogK * 0.72));
      for (let i = 0; i < n; i++) {
        const x = (R(k, i + layer * 40) * (W + 240)) - 120, w = 10 + layer * 16 + R(k, i + layer * 9) * 12, base = 900 + layer * 45;
        ctx.fillStyle = foli; for (let j = 0; j < 7; j++) { const yy = -40 + j * 70 + R(k, i * 13 + j) * 40, rw = w * (2.6 + R(k, i + j) * 1.6); ctx.beginPath(); ctx.ellipse(x + (R(k, j + i) - 0.5) * w * 2, yy, rw, rw * 0.32, (R(k, j * 3 + i) - 0.5) * 0.4, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - w * 0.36, -40); ctx.lineTo(x + w * 0.36, -40); ctx.lineTo(x + w * 0.5, base - 30); ctx.quadraticCurveTo(x + w * 0.8, base, x + w, base + 6); ctx.lineTo(x - w, base + 6); ctx.quadraticCurveTo(x - w * 0.8, base, x - w * 0.5, base - 30); ctx.closePath(); ctx.fill();
        if (layer >= 2) {
          ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x + w * 0.1, -40, w * 0.4, base);
          ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.lineWidth = 2; for (let j = 0; j < 40; j++) { const yy = R(k, j + i * 50 + layer) * base, xx = x + (R(k, j + i * 51) - 0.5) * w * 0.8; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 3, yy + 10 + R(k, j) * 14); ctx.stroke(); }
          ctx.strokeStyle = col; ctx.lineWidth = 4; for (let j = 0; j < 3; j++) { const yy = 200 + j * 150 + R(k, j + i) * 60, d = R(k, j + i * 3) < 0.5 ? -1 : 1; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + d * w * 1.4, yy - 26); ctx.stroke(); }
        }
      }
      ctx.fillStyle = vgrad(ctx, 300, 950, [[0, rgba(S.fog, 0)], [1, rgba(S.fog, 0.3 * fogK)]]); ctx.fillRect(-50, 300, W + 100, 650);
    }
    // nền đất phủ lá thông
    ctx.fillStyle = vgrad(ctx, 860, 1080, [[0, '#4a4030'], [1, '#2a2218']]); ctx.beginPath(); ctx.moveTo(-50, 1100); ctx.lineTo(-50, 900); ctx.quadraticCurveTo(900, 840, W + 50, 890); ctx.lineTo(W + 50, 1100); ctx.fill();
    ctx.strokeStyle = 'rgba(160,120,70,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 300; i++) { const x = R(k, i + 2000) * W, y = 880 + R(k, i + 2001) * 200, a = R(k, i + 2002) * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 16, y + Math.sin(a) * 4); ctx.stroke(); }
    // lối mòn
    ctx.fillStyle = 'rgba(190,170,130,0.35)'; ctx.beginPath(); ctx.moveTo(700, 1100); ctx.quadraticCurveTo(900, 950, 1000, 880); ctx.lineTo(1040, 880); ctx.quadraticCurveTo(1000, 960, 1200, 1100); ctx.fill();
  });
  const { ctx } = k, t = T(k);
  // cột sáng xiên
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 5; i++) { const x = 200 + i * 320 + Math.sin(t * 0.2 + i) * 20; const g = ctx.createLinearGradient(x, 0, x + 300, 1000); g.addColorStop(0, 'rgba(255,240,200,0.22)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, -20); ctx.lineTo(x + 70, -20); ctx.lineTo(x + 420, 1000); ctx.lineTo(x + 260, 1000); ctx.fill(); }
  ctx.restore();
  fogBand(k, 820, 0.35, S.fog, 4, 10);
}

// ---------- HẬU KỲ ----------
// look: 'dusk' (lục lam–cam), 'night' (xanh đêm), 'warm' (trong nhà đèn vàng), 'mist' (sương ban ngày), 'cold' (lạnh u buồn)
// lights: [{x,y,r,color}] nở sáng (bloom). Gọi SAU nhân vật, TRƯỚC chữ.
let grain = null;
export function grade(k, look = 'dusk', lights = [], o = {}) {
  const { ctx, W, H } = k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const G = {
    dusk: { sh: 'rgba(20,60,80,0.32)', hi: 'rgba(255,170,110,0.16)', vig: 0.55 },
    night: { sh: 'rgba(10,30,70,0.4)', hi: 'rgba(120,170,255,0.08)', vig: 0.65 },
    warm: { sh: 'rgba(40,40,70,0.2)', hi: 'rgba(255,190,120,0.2)', vig: 0.52 },
    mist: { sh: 'rgba(60,90,100,0.2)', hi: 'rgba(255,240,220,0.1)', vig: 0.4 },
    cold: { sh: 'rgba(30,50,80,0.4)', hi: 'rgba(180,200,230,0.1)', vig: 0.6 },
  }[look] ?? {};
  // bóng ngả lục lam (multiply) + vùng sáng ngả ấm (soft-light)
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = G.sh; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = G.hi; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';
  // nở sáng
  ctx.globalCompositeOperation = 'screen';
  for (const L of lights) glow(ctx, L.x, L.y, L.r ?? 300, L.color ?? 'rgba(255,200,130,0.35)', 1 + 0.04 * Math.sin(T(k) * 8 + L.x));
  ctx.globalCompositeOperation = 'source-over';
  // viền tối
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, W * 0.72); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(4,8,12,${o.vig ?? G.vig})`);
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  // hạt phim
  if (!window.__noPost) {
    if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 256; const g = grain.getContext('2d'), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const n = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = n; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
    const off = Math.floor((T(k) * 24) % 8) * 29;
    ctx.globalAlpha = o.grain ?? 0.07; ctx.globalCompositeOperation = 'overlay';
    for (let y = -off; y < H; y += 256) for (let x = -off; x < W; x += 256) ctx.drawImage(grain, x, y);
  }
  ctx.restore();
}
// Phim hồi tưởng / tái hiện của Khuê: mất màu, ngả xanh xám, khung phim. Vẽ chi tiết manh mối bằng màu SAU khi gọi (màu nổi bật giữa nền xám).
export function taiHien(k, a = 1) {
  const { ctx, W, H } = k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = a; ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.35 * a; ctx.fillStyle = '#6f8a9a'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = a;
  ctx.fillStyle = '#050608'; ctx.fillRect(0, 0, W, 64); ctx.fillRect(0, H - 64, W, 64);
  ctx.restore();
}

// ---------- CHỮ ----------
// Nhãn thời gian / địa điểm: chữ máy đánh, góc trên trái, gạch vàng.
export function tag(k, text, cue = 0) {
  const p = k.at(cue, 0.8); if (p <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= p;
  ctx.fillStyle = PAL.amber; ctx.fillRect(70, 58, 6, 34);
  k.text(text, 92, 76, { size: 28, font: FONT.mono, weight: 500, align: 'left', color: PAL.paper, outline: 'rgba(0,0,0,0.6)', outlineWidth: 6 });
  ctx.restore();
}
// Câu thoại then chốt: chữ có chân nghiêng, dưới khung.
export function quote(k, text, cue, o = {}) {
  const p = k.at(cue, o.dur ?? 0.9); if (p <= 0) return;
  if (o.until != null && k.t > k.cue(o.until)) return;
  k.text(text, o.x ?? k.W / 2, o.y ?? 968, { size: o.size ?? 50, font: FONT.serif, weight: 'italic 600', color: o.color ?? PAL.paper, fx: 'fade', p, maxWidth: 1500, outline: 'rgba(0,0,0,0.75)', outlineWidth: 8 });
}
// Thẻ chương (3 giây đầu cảnh): nền tối mờ, số chương máy đánh, tên chương chữ có chân.
export function chuong(k, n, title) {
  const a = k.still ? 0 : Math.min(1, k.t / 0.4) * clamp((3.2 - k.t) / 0.6);
  if (a <= 0) return;
  const { ctx } = k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * 0.78; ctx.fillStyle = '#05080b'; ctx.fillRect(0, 0, k.W, k.H); ctx.restore();
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = PAL.amber; ctx.fillRect(k.W / 2 - 40, 455, 80, 3);
  k.text(`CHƯƠNG ${n}`, k.W / 2, 420, { size: 30, font: FONT.mono, weight: 500, color: PAL.amber });
  k.text(title, k.W / 2, 545, { size: 78, font: FONT.serif, weight: 700, color: PAL.paper, maxWidth: 1600 });
  ctx.restore();
}
// Bìa hồ sơ vụ án (cảnh mở): bìa giấy kraft, số hồ sơ, tên vụ, dấu đỏ. p = tiến độ hiện.
export function hoSo(k, n, title, sub, p = 1, stamp = 0) {
  const { ctx, W, H } = k;
  ctx.fillStyle = '#0b0f13'; ctx.fillRect(-50, -50, W + 100, H + 100);
  glow(ctx, W / 2, H / 2, 900, 'rgba(255,200,130,0.16)');
  ctx.save(); ctx.translate(W / 2, H / 2 + (1 - p) * 40); ctx.rotate(-0.025); ctx.globalAlpha = p;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#c9a877'; ctx.beginPath(); ctx.moveTo(-620, -330); ctx.lineTo(-300, -330); ctx.lineTo(-260, -380); ctx.lineTo(-60, -380); ctx.lineTo(-20, -330); ctx.lineTo(620, -330); ctx.lineTo(620, 360); ctx.lineTo(-620, 360); ctx.closePath(); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = 'rgba(80,50,20,0.12)'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(-600 + R(k, i) * 1200, -320 + R(k, i + 50) * 660, 4 + R(k, i + 90) * 30, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#efe7d6'; ctx.fillRect(-470, -230, 940, 470);
  ctx.strokeStyle = 'rgba(60,40,30,0.25)'; ctx.lineWidth = 2; for (let y = -150; y < 230; y += 56) { ctx.beginPath(); ctx.moveTo(-430, y); ctx.lineTo(430, y); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.translate(W / 2, H / 2 + (1 - p) * 40); ctx.rotate(-0.025); ctx.globalAlpha = p;
  k.text('SỔ TAY KHUÊ  ·  HỒ SƠ SỐ ' + String(n).padStart(2, '0'), 0, -180, { size: 30, font: FONT.mono, weight: 500, color: '#5a3a2a' });
  k.text(title, 0, -40, { size: 88, font: FONT.serif, weight: 800, color: '#2a1c18', maxWidth: 860 });
  if (sub) k.text(sub, 0, 120, { size: 34, font: FONT.serif, weight: 'italic 500', color: '#5a3a2a', maxWidth: 860 });
  ctx.restore();
  const sp = clamp(stamp);
  if (sp > 0) { ctx.save(); ctx.translate(W / 2 + 380, H / 2 + 230); ctx.rotate(-0.18); ctx.scale(1.6 - sp * 0.6, 1.6 - sp * 0.6); ctx.globalAlpha = sp * 0.85; ctx.strokeStyle = PAL.clue; ctx.lineWidth = 6; ctx.strokeRect(-150, -46, 300, 92); k.text('ĐÃ GIẢI', 0, 2, { size: 52, font: FONT.mono, weight: 500, color: PAL.clue }); ctx.restore(); }
}

// ---------- BẢNG ĐIỀU TRA ----------
// Thẻ nghi phạm kiểu ảnh polaroid ghim trên bảng: chân dung (bust) + tên + vai + 1–2 dòng (động cơ / chứng cứ ngoại phạm).
// o.p (hiện), o.rot, o.cross (gạch chéo = đã loại), o.circle (khoanh đỏ = nghi nhất), o.light
export function theNghiPham(k, x, y, w, preset, name, role, lines = [], o = {}) {
  const { ctx } = k, p = o.p ?? 1; if (p <= 0) return;
  const h = w * 1.32;
  ctx.save(); ctx.translate(x, y + (1 - p) * 30); ctx.rotate(o.rot ?? 0); ctx.globalAlpha *= p;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#f4efe4'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.shadowColor = 'transparent';
  const ph = w * 0.86, py = -h / 2 + w * 0.07;
  ctx.save(); ctx.beginPath(); ctx.rect(-ph / 2, py, ph, ph); ctx.clip();
  ctx.fillStyle = vgrad(ctx, py, py + ph, [[0, '#4a5e66'], [1, '#1d282e']]); ctx.fillRect(-ph / 2, py, ph, ph);
  if (preset) bust(k, 0, py + ph * 0.46, ph * 0.5, { ...preset, turn: o.turn ?? 0.25, face: o.face ?? 'calm', light: o.light, pose: 'stand' });
  if (o.silhouette) { ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = '#10161a'; ctx.fillRect(-ph / 2, py, ph, ph); ctx.globalCompositeOperation = 'source-over'; k.text('?', 0, py + ph * 0.5, { size: ph * 0.5, font: FONT.serif, weight: 800, color: PAL.amber }); }
  ctx.restore();
  k.text(name, 0, py + ph + w * 0.12, { size: w * 0.105, font: FONT.serif, weight: 800, color: '#2a1c18', maxWidth: w * 0.92 });
  k.text(role, 0, py + ph + w * 0.23, { size: w * 0.062, font: FONT.mono, weight: 500, color: '#6a4a3a', maxWidth: w * 0.92 });
  lines.forEach((l, i) => k.text(l, 0, py + ph + w * (0.33 + i * 0.085), { size: w * 0.056, font: FONT.sans, weight: 500, color: '#3a2a26', maxWidth: w * 0.92 }));
  // ghim
  ctx.fillStyle = PAL.clue; ctx.beginPath(); ctx.arc(0, -h / 2 + 6, w * 0.035, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(-w * 0.01, -h / 2 + 3, w * 0.012, 0, Math.PI * 2); ctx.fill();
  if (o.cross) { const c = clamp(o.cross); ctx.strokeStyle = PAL.clue; ctx.lineWidth = w * 0.03; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-w * 0.42, -h * 0.42); ctx.lineTo(-w * 0.42 + w * 0.84 * c, -h * 0.42 + h * 0.84 * c); ctx.stroke(); if (c > 0.5) { const c2 = (c - 0.5) * 2; ctx.beginPath(); ctx.moveTo(w * 0.42, -h * 0.42); ctx.lineTo(w * 0.42 - w * 0.84 * c2, -h * 0.42 + h * 0.84 * c2); ctx.stroke(); } }
  if (o.circle) { const c = clamp(o.circle); ctx.strokeStyle = PAL.clue; ctx.lineWidth = w * 0.025; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.62, h * 0.58, -0.08, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2.05 * c); ctx.stroke(); }
  ctx.restore();
}
// Thẻ vật chứng: nhãn giấy có số, hình vẽ vật (fn(k, cx, cy, s)), chú thích.
export function vatChung(k, x, y, w, n, label, fn, o = {}) {
  const { ctx } = k, p = o.p ?? 1; if (p <= 0) return;
  const h = w * 0.9;
  ctx.save(); ctx.translate(x, y + (1 - p) * 24); ctx.rotate(o.rot ?? 0.02); ctx.globalAlpha *= p;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#ece4d2'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#20262c'; ctx.fillRect(-w / 2, -h / 2, w, w * 0.16);
  k.text(`VẬT CHỨNG ${String(n).padStart(2, '0')}`, 0, -h / 2 + w * 0.08, { size: w * 0.07, font: FONT.mono, weight: 500, color: PAL.amber });
  if (fn) { ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + 10, -h / 2 + w * 0.17, w - 20, h * 0.58); ctx.clip(); fn(k, 0, -h / 2 + w * 0.17 + h * 0.29, w * 0.4); ctx.restore(); }
  k.text(label, 0, h / 2 - w * 0.1, { size: w * 0.072, font: FONT.serif, weight: 700, color: '#2a1c18', maxWidth: w * 0.9 });
  ctx.restore();
}
// Nền bảng gỗ bần + dây đỏ nối các thẻ: links = [[x1,y1,x2,y2,p]].
export function bangAn(k, links = [], o = {}) {
  cached(k, `bang|${k.W}`, () => {
    const ctx = k.ctx, W = k.W;
    ctx.fillStyle = '#1a120c'; ctx.fillRect(-50, -50, W + 100, 1200);
    ctx.fillStyle = '#9a7650'; ctx.fillRect(60, 50, W - 120, 980);
    for (let i = 0; i < 2600; i++) { ctx.fillStyle = vary('#9a7650', (R(k, i) - 0.5) * 0.5); ctx.fillRect(60 + R(k, i + 3000) * (W - 120), 50 + R(k, i + 6000) * 980, 3 + R(k, i + 9000) * 4, 3); }
    ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 28; ctx.strokeRect(46, 36, W - 92, 1008);
  });
  const { ctx } = k;
  for (const [x1, y1, x2, y2, p = 1] of links) {
    if (p <= 0) continue;
    const xe = lerp(x1, x2, p), ye = lerp(y1, y2, p), sag = Math.hypot(x2 - x1, y2 - y1) * 0.06;
    ctx.save(); ctx.strokeStyle = '#b3282a'; ctx.lineWidth = 4; ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 4; ctx.shadowOffsetY = 3;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + xe) / 2, (y1 + ye) / 2 + sag * p, xe, ye); ctx.stroke(); ctx.restore();
  }
}
// "Thử thách người xem": hàng nghi phạm + câu hỏi. suspects = [[preset, tên]…]
export function thuThach(k, suspects, o = {}) {
  const { ctx, W } = k;
  ctx.fillStyle = '#080b0e'; ctx.fillRect(-50, -50, W + 100, 1200);
  glow(ctx, W / 2, 380, 900, 'rgba(226,165,58,0.12)');
  const n = suspects.length, gap = Math.min(330, (W - 200) / n), x0 = W / 2 - gap * (n - 1) / 2;
  suspects.forEach(([pr, name], i) => theNghiPham(k, x0 + i * gap, 470, gap * 0.78, pr, name, '', [], { p: k.at(o.cue ?? 0, 0.6), rot: (i % 2 ? 1 : -1) * 0.025, face: 'blank', turn: (i - (n - 1) / 2) * -0.15 }));
  k.text(o.title ?? 'THỬ THÁCH CHO BẠN', W / 2, 90, { size: 34, font: FONT.mono, weight: 500, color: PAL.amber, fx: 'fade', p: k.at(o.cue ?? 0, 0.8) });
  k.text(o.question ?? 'Đến đây, mọi manh mối đã nằm trước mặt bạn. Ai là hung thủ?', W / 2, 900, { size: 56, font: FONT.serif, weight: 700, color: PAL.paper, maxWidth: 1500, fx: 'fade', p: k.at(o.qcue ?? o.cue ?? 0, 0.8) });
  k.text(o.hint ?? 'Dừng video, để lại đáp án ở phần bình luận rồi xem tiếp.', W / 2, 1000, { size: 32, font: FONT.sans, weight: 500, color: PAL.mist, fx: 'fade', p: k.at(o.qcue ?? o.cue ?? 0, 1.2) });
}
// Khoảnh khắc "ra rồi" của Khuê: mặt đồng hồ quả quýt lớn mờ phía sau, kim giây chạy rồi khựng lại ở cue; tia sáng tụ.
export function khoanhKhac(k, cx, cy, p = 1, o = {}) {
  const { ctx } = k; if (p <= 0) return;
  const t = T(k), stop = o.stop ?? 1, r = o.r ?? 420;
  ctx.save(); ctx.globalAlpha *= 0.22 * p; ctx.globalCompositeOperation = 'screen';
  ctx.strokeStyle = PAL.amber; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, l = i % 5 ? 0.04 : 0.1; ctx.lineWidth = i % 5 ? 2 : 5; ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * r * (0.9 - l), cy - Math.cos(a) * r * (0.9 - l)); ctx.lineTo(cx + Math.sin(a) * r * 0.9, cy - Math.cos(a) * r * 0.9); ctx.stroke(); }
  const sA = stop >= 1 ? (o.stopAt ?? 0.62) * Math.PI * 2 : ((t * 1.0) % 60) / 60 * Math.PI * 2;
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(sA) * r * 0.85, cy - Math.cos(sA) * r * 0.85); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= 0.35 * p * (o.lines ?? 1); ctx.strokeStyle = '#ffffff';
  for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2 + 0.05 * Math.sin(i * 7), r0 = 700 + R(k, i) * 120; ctx.lineWidth = 1 + R(k, i + 9) * 3; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * 1400, cy + Math.sin(a) * 1400); ctx.stroke(); }
  ctx.restore();
}

// ---------- KHUNG HIỆN TẠI: bàn gỗ của Đăng (người kể, đã lớn) + cuốn sổ bìa đỏ Khuê để lại ----------
// o.open (sổ mở 0..1), o.page (chữ viết tay trên trang phải), o.photo (ảnh chụp hai đứa trẻ cạnh sổ)
export function banHienTai(k, o = {}) {
  const W = k.W;
  cached(k, `banht|${W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = vgrad(ctx, 0, 1080, [[0, '#1a120e'], [1, '#2a1c14']]); ctx.fillRect(-50, -50, W + 100, 1200);
    for (let i = 0; i < 14; i++) { ctx.fillStyle = vary('#4a3022', (R(k, i + 70) - 0.5) * 0.2); ctx.fillRect(-50, 300 + i * 60, W + 100, 58); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = -50; x < W + 50; x += 40) ctx.lineTo(x, 330 + i * 60 + Math.sin(x / 90 + i) * 6); ctx.stroke(); }
    // cốc cà phê + bút
    ctx.fillStyle = '#e8e0d0'; ctx.beginPath(); ctx.ellipse(1600, 420, 90, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#3a2216'; ctx.beginPath(); ctx.ellipse(1600, 420, 70, 24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(1450, 860); ctx.rotate(-0.5); ctx.fillStyle = '#1e2a3a'; ctx.fillRect(-150, -9, 300, 18); ctx.fillStyle = '#c9a24a'; ctx.fillRect(110, -9, 40, 18); ctx.restore();
  });
  const { ctx } = k, op = clamp(o.open ?? 1);
  glow(ctx, 900, 380, 900, 'rgba(255,200,120,0.22)');
  // ảnh chụp
  if (o.photo !== false) {
    ctx.save(); ctx.translate(380, 700); ctx.rotate(-0.12); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = '#efe8da'; ctx.fillRect(-170, -200, 340, 380); ctx.shadowColor = 'transparent';
    ctx.beginPath(); ctx.rect(-150, -180, 300, 280); ctx.clip();
    ctx.fillStyle = vgrad(ctx, -180, 100, [[0, '#8aa0a0'], [1, '#4a5a58']]); ctx.fillRect(-150, -180, 300, 280);
    bust(k, -60, -40, 110, { ...DANG, face: 'grin', turn: 0.25, light: { x: -0.5, y: -0.8, rim: '#fff4e0', rimA: 0.3, amb: '#4a4a68' } });
    bust(k, 65, -30, 105, { ...KHUE, face: 'calm', turn: -0.15, light: { x: -0.5, y: -0.8, rim: '#fff4e0', rimA: 0.3, amb: '#4a4a68' } });
    ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(160,120,70,0.55)'; ctx.fillRect(-150, -180, 300, 280); ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
    k.text('Khuê & Đăng · 1997', 380 - 20, 700 + 145, { size: 22, font: FONT.serif, weight: 'italic 500', color: '#3a2a26' });
  }
  // sổ bìa đỏ
  ctx.save(); ctx.translate(960, 560); ctx.rotate(0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#8e2a26'; rr(ctx, -20, -300, 420, 600, 14); ctx.fill();
  ctx.shadowColor = 'transparent';
  if (op > 0) {
    ctx.save(); ctx.scale(op, 1); ctx.fillStyle = '#8e2a26'; rr(ctx, -420, -300, 420, 600, 14); ctx.fill(); ctx.fillStyle = '#efe6d2'; ctx.fillRect(-400, -285, 395, 570); ctx.restore();
  }
  ctx.fillStyle = '#efe6d2'; ctx.fillRect(5, -285, 395, 570);
  ctx.strokeStyle = 'rgba(80,110,140,0.35)'; ctx.lineWidth = 2; for (let y = -230; y < 280; y += 38) { ctx.beginPath(); ctx.moveTo(25, y); ctx.lineTo(385, y); ctx.stroke(); if (op > 0.9) { ctx.beginPath(); ctx.moveTo(-385, y); ctx.lineTo(-20, y); ctx.stroke(); } }
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-4, -290, 10, 580);
  ctx.restore();
  if (o.page) k.text(o.page, 1165, 520, { size: 34, font: FONT.serif, weight: 'italic 500', color: '#2c3e5a', maxWidth: 340, lineHeight: 1.12, fx: 'fade', p: o.pageP ?? 1 });
}

// ---------- ĐỒ VẬT & CẢNH PHỤ (thêm 22/11/2026 cho Hồ sơ 01) ----------
// Nến: (x, y) = chân nến; color 'white'|'red'; lit 0..1; s tỉ lệ (1 ≈ cao 90px). Trả vị trí ngọn lửa để khoét bóng tối.
export function nen(k, x, y, s = 1, color = 'white', lit = 1, o = {}) {
  const { ctx } = k, t = T(k), h = 90 * s, w = 14 * s;
  const body = color === 'red' ? '#b3262a' : '#efe9dc';
  if (o.holder !== false) { ctx.fillStyle = '#b8924a'; ctx.beginPath(); ctx.ellipse(x, y, w * 1.9, w * 0.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(x - w * 0.5, y - w * 0.9, w, w * 0.9); ctx.beginPath(); ctx.ellipse(x, y - w * 0.9, w * 1.2, w * 0.35, 0, 0, Math.PI * 2); ctx.fill(); }
  const top = y - w * 0.9 - h;
  ctx.fillStyle = vgrad(ctx, top, y, [[0, vary(body, 0.12)], [1, vary(body, -0.12)]]); ctx.fillRect(x - w / 2, top, w, h);
  ctx.fillStyle = vary(body, -0.2); ctx.fillRect(x + w * 0.1, top, w * 0.4, h);
  if (o.drip) { ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(x - w * 0.5, top + h * 0.3, w * 0.18, h * 0.28, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = '#2a1a14'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x + 1, top - 8 * s); ctx.stroke();
  const fx = x + Math.sin(t * 9 + x) * 1.5 * s, fy = top - 22 * s;
  if (lit > 0) {
    glow(ctx, fx, fy, 120 * s, 'rgba(255,190,100,0.45)', lit);
    ctx.save(); ctx.globalAlpha *= lit; ctx.fillStyle = vgrad(ctx, fy - 18 * s, top, [[0, 'rgba(255,240,190,0.95)'], [0.6, 'rgba(255,170,60,0.95)'], [1, 'rgba(120,140,255,0.6)']]);
    const fl = 1 + 0.12 * Math.sin(t * 13 + x);
    ctx.beginPath(); ctx.moveTo(x, top - 2); ctx.quadraticCurveTo(x - 7 * s, top - 10 * s, fx, top - 26 * s * fl); ctx.quadraticCurveTo(x + 7 * s, top - 10 * s, x, top - 2); ctx.fill(); ctx.restore();
  } else if (o.smoke) { ctx.save(); ctx.strokeStyle = 'rgba(200,200,210,0.35)'; ctx.lineWidth = 2 * s; ctx.beginPath(); for (let i = 0; i < 12; i++) ctx.lineTo(x + Math.sin(t * 2 + i * 0.7) * 6 * s, top - 8 * s - i * 9 * s); ctx.stroke(); ctx.restore(); }
  return { x: fx, y: fy };
}
// Đồng hồ quả quýt vỏ vàng. mode 'closed'|'open'|'back'; text = chữ khắc mặt trong nắp sau.
export function dongHoVang(k, x, y, r, o = {}) {
  const { ctx } = k, mode = o.mode ?? 'closed';
  const gold = (cx, cy, rr) => { const g = ctx.createRadialGradient(cx - rr * 0.35, cy - rr * 0.4, rr * 0.1, cx, cy, rr); g.addColorStop(0, '#fff1b8'); g.addColorStop(0.45, '#e0b24a'); g.addColorStop(1, '#8a5e18'); return g; };
  ctx.save();
  if (o.chain !== false) { ctx.strokeStyle = '#c99a3a'; ctx.lineWidth = r * 0.06; ctx.setLineDash([r * 0.08, r * 0.05]); ctx.beginPath(); ctx.moveTo(x, y - r * 1.15); ctx.bezierCurveTo(x + r * 0.6, y - r * 2.2, x + r * 2.2, y - r * 1.4, x + r * 1.6, y + r * 0.4); ctx.stroke(); ctx.setLineDash([]); }
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = r * 0.3; ctx.shadowOffsetY = r * 0.1;
  ctx.fillStyle = gold(x, y, r); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = gold(x, y - r * 1.12, r * 0.18); ctx.beginPath(); ctx.ellipse(x, y - r * 1.08, r * 0.16, r * 0.14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c99a3a'; ctx.lineWidth = r * 0.05; ctx.beginPath(); ctx.arc(x, y - r * 1.28, r * 0.13, 0, Math.PI * 2); ctx.stroke();
  if (mode === 'closed') {
    ctx.strokeStyle = 'rgba(120,80,20,0.6)'; ctx.lineWidth = r * 0.02;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x, y, r * (0.86 - i * 0.12), 0, Math.PI * 2); ctx.stroke(); }
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2); ctx.quadraticCurveTo(x + Math.cos(a + 0.3) * r * 0.5, y + Math.sin(a + 0.3) * r * 0.5, x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62); ctx.stroke(); }
  } else if (mode === 'open') {
    ctx.fillStyle = gold(x - r * 0.1, y - r * 1.9, r * 0.95); ctx.beginPath(); ctx.ellipse(x, y - r * 1.85, r * 0.95, r * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    clockFace(ctx, x, y, r * 0.8, o.time ?? 9.2, { rim: '#c99a3a', face: '#f6efdc' });
  } else {
    ctx.fillStyle = '#e9c66a'; ctx.beginPath(); ctx.arc(x, y, r * 0.86, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(120,80,20,0.45)'; ctx.lineWidth = r * 0.015; ctx.beginPath(); ctx.arc(x, y, r * 0.8, 0, Math.PI * 2); ctx.stroke();
    if (o.text) { ctx.globalAlpha *= o.textP ?? 1; (o.text.split('\n')).forEach((l, i, a) => k.text(l, x, y + (i - (a.length - 1) / 2) * r * 0.28, { size: r * 0.2, font: FONT.serif, weight: 'italic 600', color: '#6a4410', maxWidth: r * 1.5 })); }
  }
  ctx.globalAlpha = 0.45; ctx.fillStyle = '#fffbe6'; ctx.beginPath(); ctx.ellipse(x - r * 0.42, y - r * 0.45, r * 0.28, r * 0.1, -0.7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// Bàn thờ (y = mặt sàn). o.lit [nến trái, nến phải] 0/1, o.watch (đồng hồ vàng còn trên bàn), o.photo(k, cx, cy, s) vẽ ảnh thờ.
export const BANTHO = { x: 1370, y: 940 };
export function banTho(k, x = BANTHO.x, y = BANTHO.y, o = {}) {
  const { ctx } = k, t = T(k), lit = o.lit ?? [1, 1], top = y - 250;
  ctx.save();
  // bàn sơn then
  ctx.fillStyle = vgrad(ctx, top, y, [[0, '#5a1e16'], [1, '#2e0e0a']]); ctx.fillRect(x - 150, top, 300, 250);
  ctx.fillStyle = '#7a2a1e'; ctx.fillRect(x - 165, top - 16, 330, 22);
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 3; ctx.strokeRect(x - 130, top + 30, 260, 190);
  ctx.fillStyle = '#9a1e1e'; ctx.beginPath(); ctx.moveTo(x - 80, top + 6); ctx.lineTo(x + 80, top + 6); ctx.lineTo(x + 70, top + 150); ctx.lineTo(x, top + 175); ctx.lineTo(x - 70, top + 150); ctx.fill();
  ctx.strokeStyle = '#d9b45a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, top + 80, 26, 0, Math.PI * 2); ctx.stroke();
  // ảnh thờ trên giá
  const px = x, py = top - 190;
  ctx.fillStyle = '#c9a24a'; ctx.fillRect(px - 62, py - 78, 124, 156); ctx.fillStyle = '#2a2224'; ctx.fillRect(px - 52, py - 68, 104, 136);
  ctx.save(); ctx.beginPath(); ctx.rect(px - 52, py - 68, 104, 136); ctx.clip();
  ctx.fillStyle = '#4a4a4c'; ctx.fillRect(px - 52, py - 68, 104, 136);
  if (o.photo) o.photo(k, px, py - 6, 70);
  ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(px - 52, py - 68, 104, 136); ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
  ctx.fillStyle = '#2a1a12'; ctx.fillRect(px - 8, py + 78, 16, top - 52 - py - 78);
  // bát hương + hương
  ctx.fillStyle = '#d8d0c0'; ctx.beginPath(); ctx.moveTo(x - 34, top - 52); ctx.lineTo(x + 34, top - 52); ctx.quadraticCurveTo(x + 30, top - 4, x, top - 4); ctx.quadraticCurveTo(x - 30, top - 4, x - 34, top - 52); ctx.fill();
  ctx.strokeStyle = '#3a5a8a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 30, top - 38); ctx.lineTo(x + 30, top - 38); ctx.stroke();
  for (let i = -1; i <= 1; i++) { ctx.strokeStyle = '#8a3a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + i * 8, top - 52); ctx.lineTo(x + i * 14, top - 92); ctx.stroke(); ctx.fillStyle = '#ff9a40'; ctx.beginPath(); ctx.arc(x + i * 14, top - 93, 3, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.strokeStyle = 'rgba(210,210,220,0.3)'; ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j < 16; j++) ctx.lineTo(x + i * 14 + Math.sin(t * 1.5 + j * 0.6 + i) * (4 + j) + j * 6 * i, top - 96 - j * 7); ctx.stroke(); ctx.restore(); }
  // mâm quả + lọ cúc
  ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.ellipse(x + 75, top - 8, 38, 9, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#e08a2a' : '#d9a030'; ctx.beginPath(); ctx.arc(x + 58 + (i % 3) * 16, top - 20 - Math.floor(i / 3) * 14, 11, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#3a6a8a'; ctx.fillRect(x - 108, top - 48, 22, 44); for (let i = 0; i < 7; i++) { ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(x - 97 + (R(k, i + 70) - 0.5) * 44, top - 62 - R(k, i + 71) * 34, 9, 0, Math.PI * 2); ctx.fill(); }
  // đồng hồ vàng trên đệm nhung
  if (o.watch !== false) { ctx.fillStyle = '#6a1418'; ctx.beginPath(); ctx.ellipse(x - 50, top - 6, 34, 10, 0, 0, Math.PI * 2); ctx.fill(); dongHoVang(k, x - 50, top - 30, 20, { chain: false }); }
  else if (o.empty) { ctx.fillStyle = '#6a1418'; ctx.beginPath(); ctx.ellipse(x - 50, top - 6, 34, 10, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  // nến đỏ hai bên
  const L = [];
  [[x - 135, 0], [x + 135, 1]].forEach(([cx, i]) => L.push(nen(k, cx, top - 4, 0.8, 'red', lit[i], { drip: !lit[i], smoke: o.smoke && !lit[i] })));
  return L;
}
// Phòng ăn: tường, cửa sổ sương đêm, đèn thả. Vẽ nhân vật rồi gọi banAn(k) để mặt bàn che nửa dưới người.
export const PHONGAN = { lamp: { x: 960, y: 230 }, table: 780 };
export function phongAn(k, o = {}) {
  const W = k.W;
  cached(k, `phongan|${W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = vgrad(ctx, 0, 700, [[0, '#6e5a44'], [1, '#806a50']]); ctx.fillRect(-50, -50, W + 100, 800);
    ctx.fillStyle = 'rgba(255,240,210,0.06)'; for (let x = 0; x < W; x += 36) ctx.fillRect(x, 0, 2, 640);
    ctx.fillStyle = '#4a3326'; ctx.fillRect(-50, 640, W + 100, 500); ctx.fillStyle = '#2a1c14'; ctx.fillRect(-50, 634, W + 100, 10);
    for (const wx of [220, 1460]) { ctx.fillStyle = vgrad(ctx, 140, 560, [[0, '#0b1622'], [1, '#22384a']]); ctx.fillRect(wx, 140, 240, 420); for (let i = 0; i < 3; i++) pine(ctx, wx + 40 + i * 80, 560, 260 + R(k, i + wx) * 80, '#0e1a1c', i + wx, k); ctx.fillStyle = 'rgba(120,150,170,0.2)'; ctx.fillRect(wx, 420, 240, 140); ctx.strokeStyle = '#e8e2d2'; ctx.lineWidth = 12; ctx.strokeRect(wx, 140, 240, 420); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(wx + 120, 140); ctx.lineTo(wx + 120, 560); ctx.moveTo(wx, 350); ctx.lineTo(wx + 240, 350); ctx.stroke(); }
    ctx.fillStyle = '#c9a24a'; ctx.fillRect(820, 300, 280, 200); ctx.fillStyle = vgrad(ctx, 310, 490, [[0, '#7a8a80'], [1, '#c8b890']]); ctx.fillRect(832, 312, 256, 176);
    ctx.strokeStyle = '#1a120c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(960, -10); ctx.lineTo(960, 170); ctx.stroke();
  });
  const { ctx } = k;
  ctx.fillStyle = o.dark ? '#3a3020' : '#e8c070'; ctx.beginPath(); ctx.moveTo(880, 230); ctx.lineTo(1040, 230); ctx.lineTo(1000, 170); ctx.lineTo(920, 170); ctx.closePath(); ctx.fill();
  if (!o.dark) glow(ctx, 960, 240, 200, 'rgba(255,220,150,0.6)');
}
export function banAn(k, o = {}) {
  const { ctx, W } = k, y = PHONGAN.table;
  ctx.fillStyle = '#f1ece2'; ctx.beginPath(); ctx.moveTo(140, y); ctx.lineTo(W - 140, y); ctx.lineTo(W - 60, y + 150); ctx.lineTo(60, y + 150); ctx.fill();
  ctx.fillStyle = '#d8d0c2'; ctx.fillRect(60, y + 150, W - 120, 60); ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 100; x < W - 100; x += 90) ctx.fillRect(x, y + 150, 3, 60);
  if (o.food !== false) {
    const dish = (x, yy, rx, c, c2) => { ctx.fillStyle = '#fbfaf6'; ctx.beginPath(); ctx.ellipse(x, yy, rx, rx * 0.32, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#4a6a9a'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, yy - 4, rx * 0.72, rx * 0.22, 0, 0, Math.PI * 2); ctx.fill(); if (c2) { ctx.fillStyle = c2; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x - rx * 0.4 + i * rx * 0.2, yy - 6, rx * 0.08, 0, Math.PI * 2); ctx.fill(); } } };
    dish(520, y + 60, 70, '#e8b060', '#c8603a'); dish(760, y + 90, 80, '#f0e4c8', '#e07a50'); dish(1010, y + 55, 75, '#c8a060'); dish(1260, y + 95, 70, '#6a8a3a', '#e0c070'); dish(1460, y + 60, 60, '#d88a5a');
    for (const x of [380, 640, 900, 1150, 1400, 1600]) { ctx.fillStyle = '#fbfaf6'; ctx.beginPath(); ctx.ellipse(x, y + 120, 30, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 24, y + 112); ctx.lineTo(x + 60, y + 100); ctx.stroke(); }
  }
  if (o.items) o.items(k, y);
}
// Biệt thự nhìn từ ngoài (đêm sương): tường vàng, mái ngói đỏ dốc, ống khói, hiên cột, đèn cửa, cổng sắt.
// Người đứng trên hiên: yChân = BTNGOAI.hien; ngoài cổng: BTNGOAI.duong.
export const BTNGOAI = { hien: 770, duong: 1030, lamp: { x: 1120, y: 470 } };
export function bietThuNgoai(k, o = {}) {
  const W = k.W, dark = !!o.dark, dusk = o.time === 'dusk', so = String(o.so ?? '9');
  cached(k, `btngoai|${dark}|${dusk}|${so}|${W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = vgrad(ctx, 0, 700, dusk ? [[0, '#1d3340'], [0.6, '#5f6a74'], [1, '#c9a088']] : [[0, '#070c14'], [0.6, '#14222e'], [1, '#2a3e48']]); ctx.fillRect(-50, -50, W + 100, 800);
    pineRidge(ctx, k, 520, 80, dusk ? '#4a5a62' : '#142028', 21, W);
    for (let i = 0; i < 6; i++) pine(ctx, 60 + i * 380 + (i % 2) * 90, 760, 520 + (i % 3) * 120, dusk ? '#26383a' : '#0c1618', i + 60, k);
    // thân nhà
    const wallC = dark ? '#5a5240' : '#c9b07a';
    ctx.fillStyle = wallC; ctx.fillRect(420, 300, 1080, 460);
    ctx.fillStyle = dark ? '#3a1e18' : '#8a3a2a'; ctx.beginPath(); ctx.moveTo(370, 310); ctx.lineTo(700, 90); ctx.lineTo(1220, 90); ctx.lineTo(1550, 310); ctx.closePath(); ctx.fill();
    for (let r = 0; r < 9; r++) { ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(380 + r * 18, 300 - r * 24); ctx.lineTo(1540 - r * 18, 300 - r * 24); ctx.stroke(); }
    ctx.fillStyle = dark ? '#3a3028' : '#7a6a5a'; ctx.fillRect(1240, 40, 70, 140);
    // cửa sổ
    for (const [wx, wy, lit] of [[500, 380, 1], [700, 380, 0], [1260, 380, 1], [1380, 380, 1]]) { ctx.fillStyle = !dark && lit ? '#ffcf7a' : '#1a1814'; ctx.fillRect(wx, wy, 80, 130); ctx.strokeStyle = '#efe6d0'; ctx.lineWidth = 6; ctx.strokeRect(wx, wy, 80, 130); ctx.beginPath(); ctx.moveTo(wx + 40, wy); ctx.lineTo(wx + 40, wy + 130); ctx.stroke(); ctx.fillStyle = '#3e5a48'; ctx.fillRect(wx - 24, wy - 4, 20, 138); ctx.fillRect(wx + 84, wy - 4, 20, 138); }
    // cửa chính + hiên cột
    ctx.fillStyle = dark ? '#1e140e' : '#4a2a1a'; ctx.fillRect(900, 470, 140, 290); ctx.fillStyle = !dark ? 'rgba(255,207,122,0.6)' : 'rgba(0,0,0,0)'; ctx.fillRect(915, 490, 110, 90);
    ctx.fillStyle = '#d8d0bc'; ctx.fillRect(700, 420, 540, 26); for (const cx of [720, 1200]) ctx.fillRect(cx - 14, 440, 28, 330);
    ctx.fillStyle = '#b8ae98'; ctx.fillRect(640, 760, 660, 22); ctx.fillRect(600, 782, 740, 22);
    ctx.fillStyle = '#d0c8b4'; for (let x = 660; x < 880; x += 26) ctx.fillRect(x, 700, 12, 60); for (let x = 1060; x < 1290; x += 26) ctx.fillRect(x, 700, 12, 60);
    ctx.fillRect(650, 690, 240, 12); ctx.fillRect(1050, 690, 250, 12);
    // sân + đường
    ctx.fillStyle = vgrad(ctx, 800, 1080, [[0, '#2a2e2a'], [1, '#121614']]); ctx.fillRect(-50, 800, W + 100, 300);
    // hàng rào + cổng sắt
    ctx.strokeStyle = '#0e1214'; ctx.lineWidth = 6;
    for (let x = 0; x < W; x += 30) { if (x > 820 && x < 1100) continue; ctx.beginPath(); ctx.moveTo(x, 960); ctx.lineTo(x, 850); ctx.stroke(); ctx.fillStyle = '#0e1214'; ctx.beginPath(); ctx.moveTo(x - 6, 856); ctx.lineTo(x, 838); ctx.lineTo(x + 6, 856); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(0, 880); ctx.lineTo(820, 880); ctx.moveTo(1100, 880); ctx.lineTo(W, 880); ctx.moveTo(0, 940); ctx.lineTo(820, 940); ctx.moveTo(1100, 940); ctx.lineTo(W, 940); ctx.stroke();
    ctx.fillStyle = '#5a5650'; ctx.fillRect(800, 800, 40, 170); ctx.fillRect(1080, 800, 40, 170);
    ctx.fillStyle = '#e8dcc0'; ctx.fillRect(1086, 830, 28, 30); ctx.font = '800 20px "Playfair Display"'; ctx.fillStyle = '#2a1c18'; ctx.textAlign = 'center'; ctx.fillText(so, 1100, 852);
  });
  const { ctx } = k;
  if (!dark) { glow(ctx, BTNGOAI.lamp.x, BTNGOAI.lamp.y, 200, 'rgba(255,205,130,0.6)'); ctx.fillStyle = '#ffe2a6'; ctx.fillRect(BTNGOAI.lamp.x - 10, BTNGOAI.lamp.y - 16, 20, 30); }
  fogBand(k, 700, 0.35, '#9fb0b6', 3, 10); fogBand(k, 960, 0.3, '#9fb0b6', 9, 16);
}
// Ruột thân đồng hồ quả lắc (cận cảnh toàn khung): quả lắc, cái móc treo tay quay, (o.watch) đồng hồ vàng treo trên móc, (o.wax) giọt sáp đỏ.
// o.swing 0..1 (quả lắc đung đưa), o.light {x,y} (đèn pin / nến), o.door (cánh cửa kính mở, 0..1)
export function thanDongHo(k, o = {}) {
  const { ctx, W, H } = k, t = T(k);
  ctx.fillStyle = '#120a06'; ctx.fillRect(-50, -50, W + 100, H + 100);
  ctx.fillStyle = vgrad(ctx, 0, H, [[0, '#3a2014'], [1, '#1e100a']]); ctx.fillRect(560, -50, 800, H + 100);
  for (let i = 0; i < 8; i++) { ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(600 + i * 100, -50); ctx.lineTo(610 + i * 100, H + 50); ctx.stroke(); }
  ctx.fillStyle = '#4a2a1c'; ctx.fillRect(470, -50, 90, H + 100); ctx.fillRect(1360, -50, 90, H + 100);
  ctx.fillStyle = '#2a160c'; ctx.fillRect(560, 960, 800, 140);
  // móc + tay quay
  const hk = { x: 1110, y: 360 };
  ctx.strokeStyle = '#a8a8b0'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(hk.x, hk.y - 30); ctx.lineTo(hk.x, hk.y); ctx.arc(hk.x - 14, hk.y, 14, 0, Math.PI); ctx.stroke();
  if (!o.watch) { ctx.save(); ctx.translate(hk.x - 14, hk.y + 8); ctx.rotate(0.12); ctx.fillStyle = '#b8bcc6'; ctx.fillRect(-8, 0, 16, 200); ctx.fillRect(-60, 188, 68, 18); ctx.fillStyle = '#6a3a22'; ctx.beginPath(); ctx.roundRect(-74, 168, 26, 60, 8); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(-6, 4, 4, 190); ctx.restore(); }
  if (o.watch) { ctx.strokeStyle = '#d9a940'; ctx.lineWidth = 6; ctx.setLineDash([8, 5]); ctx.beginPath(); ctx.moveTo(hk.x - 14, hk.y + 6); ctx.lineTo(hk.x - 40, hk.y + 130); ctx.stroke(); ctx.setLineDash([]); dongHoVang(k, hk.x - 46, hk.y + 200, 62, { chain: false, mode: 'closed' }); }
  // quả lắc
  const sw = (o.swing ?? 0) * Math.sin(t * Math.PI) * 0.16;
  ctx.save(); ctx.translate(960, -40); ctx.rotate(sw);
  ctx.fillStyle = '#c9a24a'; ctx.fillRect(-6, 0, 12, 700); ctx.fillStyle = '#b8902e'; ctx.fillRect(-10, 0, 4, 700);
  const g = ctx.createRadialGradient(-30, 690, 10, 0, 720, 120); g.addColorStop(0, '#fff0b0'); g.addColorStop(0.5, '#d9b04a'); g.addColorStop(1, '#7a5418');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 720, 110, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#6a4410'; ctx.lineWidth = 4; ctx.stroke();
  if (o.wax) { ctx.fillStyle = PAL.clue; ctx.beginPath(); ctx.ellipse(40, 650, 9, 12, 0.3, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  if (o.wax) { ctx.fillStyle = '#a3222a'; ctx.beginPath(); ctx.ellipse(880, 990, 22, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,200,200,0.4)'; ctx.beginPath(); ctx.ellipse(874, 986, 7, 3, 0, 0, Math.PI * 2); ctx.fill(); }
  // cánh cửa kính mở
  const d = o.door ?? 1;
  ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = 'rgba(160,190,210,0.12)'; ctx.fillRect(560 - 420 * d, -50, 420 * d + 10, H + 100); ctx.strokeStyle = '#5a3422'; ctx.lineWidth = 34; ctx.strokeRect(560 - 420 * d, -60, 420 * d, H + 120); ctx.restore();
  const L = o.light ?? { x: 960, y: 640 };
  k.darkness(o.dark ?? 0.72, [{ x: L.x, y: L.y, r: L.r ?? 620, warm: 1, flicker: L.flicker ?? 0 }], 'rgb(6,4,4)');
}
// Tấm biên nhận cầm đồ viết tay.
export function bienNhan(k, cx, cy, s = 1, o = {}) {
  const { ctx } = k;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(o.rot ?? -0.04); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = '#efe6cf'; ctx.fillRect(-260, -170, 520, 340); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(60,80,120,0.35)'; ctx.lineWidth = 2; for (let y = -90; y < 150; y += 44) { ctx.beginPath(); ctx.moveTo(-230, y); ctx.lineTo(230, y); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(o.rot ?? -0.04); ctx.scale(s, s);
  k.text('BIÊN NHẬN CẦM ĐỒ', 0, -128, { size: 30, font: FONT.mono, weight: 500, color: '#5a2a1a' });
  k.text('Một (01) dây chuyền vàng 2 chỉ', 0, -60, { size: 30, font: FONT.serif, weight: 'italic 500', color: '#2c3e5a' });
  k.text('Người cầm: Lan', -40, -16, { size: 30, font: FONT.serif, weight: 'italic 500', color: '#2c3e5a' });
  k.text('Ngày 20 tháng 12 năm 1997', 0, 30, { size: 30, font: FONT.serif, weight: 'italic 500', color: '#2c3e5a' });
  k.text('(viết dưới đèn dầu, cúp điện)', 0, 80, { size: 26, font: FONT.serif, weight: 'italic 500', color: '#6a5a4a' });
  ctx.restore();
}

// ---------- TRUYỆN MA (thêm 23/11/2026, truyện 01 "Chiếc khăn len đỏ") ----------
// Bờ hồ đêm sương: mặt hồ phản chiếu đèn, đồi thông bờ bên kia, con đường ven hồ, ghế đá dưới cột đèn cũ.
// o.time 'night'|'dawn'|'day'; o.lamp (cột đèn sáng, mặc định true trừ 'day'). Người đứng trên đường: yChân = HO.road.
export const HO = { bench: { x: 1120, y: 880 }, lamp: { x: 1270, y: 430 }, road: 960 };
export function hoDem(k, o = {}) {
  const W = k.W, time = o.time ?? 'night', lampOn = o.lamp ?? time !== 'day';
  const S = time === 'dawn' ? SKY.mist : time === 'day' ? SKY.mist : SKY.night;
  cached(k, `ho|${time}|${lampOn}|${W}`, () => {
    const ctx = k.ctx;
    ctx.fillStyle = vgrad(ctx, 0, 560, S.sky.map((c, i) => [i / 3, c])); ctx.fillRect(-50, -50, W + 100, 640);
    pineRidge(ctx, k, 470, 70, mix(S.far, S.fog, 0.4), 13, W, 0.9);
    for (let i = 0; i < 9; i++) { const x = 120 + R(k, i + 300) * 1700, y = 470 + R(k, i + 301) * 30; ctx.fillStyle = time === 'day' ? 'rgba(200,190,170,0.6)' : '#ffc673'; ctx.fillRect(x, y, 6, 8); }
    pineRidge(ctx, k, 530, 40, mix(S.mid, S.fog, 0.3), 17, W, 1.1);
    // mặt hồ
    ctx.fillStyle = vgrad(ctx, 530, 800, [[0, mix(S.sky[2], '#0a141c', 0.45)], [1, mix(S.near, '#06090c', 0.5)]]); ctx.fillRect(-50, 530, W + 100, 280);
    ctx.strokeStyle = 'rgba(200,220,235,0.08)'; ctx.lineWidth = 2; for (let i = 0; i < 26; i++) { const y = 545 + i * 10 + i * i * 0.3; ctx.beginPath(); ctx.moveTo(-50, y); ctx.lineTo(W + 50, y + (R(k, i) - 0.5) * 6); ctx.stroke(); }
    // bờ cỏ + đường ven hồ
    ctx.fillStyle = mix('#1a2620', S.near, 0.4); ctx.beginPath(); ctx.moveTo(-50, 800); ctx.quadraticCurveTo(900, 770, W + 50, 790); ctx.lineTo(W + 50, 860); ctx.lineTo(-50, 870); ctx.fill();
    ctx.fillStyle = vgrad(ctx, 850, 1080, [[0, '#2a2e32'], [1, '#121518']]); ctx.beginPath(); ctx.moveTo(-50, 870); ctx.lineTo(W + 50, 858); ctx.lineTo(W + 50, 1100); ctx.lineTo(-50, 1100); ctx.fill();
    ctx.strokeStyle = 'rgba(230,220,190,0.18)'; ctx.lineWidth = 5; ctx.setLineDash([70, 60]); ctx.beginPath(); ctx.moveTo(-50, 1000); ctx.lineTo(W + 50, 990); ctx.stroke(); ctx.setLineDash([]);
    // lan can sắt thấp ven hồ
    ctx.strokeStyle = '#0e1214'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-50, 830); ctx.lineTo(W + 50, 818); ctx.stroke(); for (let x = 0; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 828 - x * 0.006); ctx.lineTo(x, 866 - x * 0.006); ctx.stroke(); }
    // ghế đá
    const b = HO.bench; ctx.fillStyle = '#6a6862'; ctx.fillRect(b.x - 170, b.y - 52, 340, 26); ctx.fillStyle = '#4e4c48'; ctx.fillRect(b.x - 170, b.y - 26, 340, 8);
    ctx.fillStyle = '#56544e'; ctx.fillRect(b.x - 150, b.y - 20, 34, 58); ctx.fillRect(b.x + 116, b.y - 20, 34, 58);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(b.x, b.y + 42, 200, 14, 0, 0, Math.PI * 2); ctx.fill();
    // cột đèn kiểu cũ
    const L = HO.lamp; ctx.fillStyle = '#12161a'; ctx.fillRect(L.x - 6, L.y, 12, b.y + 40 - L.y); ctx.fillRect(L.x - 16, b.y + 26, 32, 14);
    ctx.beginPath(); ctx.moveTo(L.x - 26, L.y + 10); ctx.lineTo(L.x + 26, L.y + 10); ctx.lineTo(L.x + 16, L.y - 44); ctx.lineTo(L.x - 16, L.y - 44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = lampOn ? '#ffe2a6' : '#55606a'; ctx.fillRect(L.x - 12, L.y - 38, 24, 44);
    // thông gần bờ
    pine(ctx, 140, 900, 720, mix('#16241e', S.near, 0.3), 9, k); pine(ctx, 1830, 880, 640, mix('#18261f', S.near, 0.3), 11, k);
  });
  const { ctx } = k, t = T(k), L = HO.lamp;
  // gợn nước + vệt đèn trên mặt hồ
  ctx.save(); ctx.globalAlpha = 0.25; ctx.strokeStyle = '#a9c0d0'; ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) { const y = 560 + (i * 17 + t * 6) % 230, x = (R(k, i + 80) * W + t * 10) % W; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60 + R(k, i) * 80, y); ctx.stroke(); }
  ctx.restore();
  if (lampOn) {
    glow(ctx, L.x, L.y - 16, 260 * (1 + 0.03 * Math.sin(t * 6)), 'rgba(255,205,130,0.5)'); glow(ctx, L.x, L.y - 16, 60, 'rgba(255,240,200,0.9)');
    ctx.save(); ctx.globalAlpha = 0.3; const g = ctx.createLinearGradient(0, 560, 0, 800); g.addColorStop(0, 'rgba(255,200,120,0.7)'); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; for (let j = 0; j < 4; j++) ctx.fillRect(L.x - 12 + j * 8 + Math.sin(t * 2 + j) * 3, 600, 5, 200); ctx.restore();
  }
  fogBand(k, 640, 0.45, S.fog, 2, 9); fogBand(k, 900, 0.3, S.fog, 6, 13);
}
// Khăn len đỏ đan tay. mode 'folded' (gấp ba) | 'draped' (vắt qua mép ghế/yên, buông hai đầu) | 'long' (trải dài).
// o.letter (chữ đan ở đầu khăn, mặc định 'H'), o.year (số năm đan cạnh chữ), o.wet (đọng sương), o.tag (mẩu giấy ghi năm cài trên khăn gấp), o.rot.
export function khanLen(k, x, y, s = 1, o = {}) {
  const { ctx } = k, mode = o.mode ?? 'folded', red = o.color ?? '#b3262a';
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  const knit = (path, w, h, x0, y0) => { ctx.save(); ctx.clip(path); ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 2; for (let yy = y0; yy < y0 + h; yy += 9) for (let xx = x0; xx < x0 + w; xx += 12) { ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 6, yy + 6); ctx.lineTo(xx + 12, yy); ctx.stroke(); } ctx.restore(); };
  const fringe = (x0, y0, w, dir = 1) => { ctx.strokeStyle = vary(red, -0.15); ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let xx = x0 + 6; xx < x0 + w - 4; xx += 11) { ctx.beginPath(); ctx.moveTo(xx, y0); ctx.lineTo(xx + 2, y0 + 22 * dir); ctx.stroke(); } };
  const letter = (cx, cy) => { if (o.letter === false) return; k.text(o.letter ?? 'H', cx, cy, { size: 30, font: FONT.serif, weight: 800, color: '#efe6d2' }); if (o.year) k.text(String(o.year), cx, cy + 28, { size: 16, font: FONT.mono, weight: 500, color: '#efe6d2' }); };
  if (mode === 'folded') {
    const p = new Path2D(); p.roundRect(-110, -38, 220, 76, 10);
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; ctx.fillStyle = red; ctx.fill(p); ctx.shadowColor = 'transparent';
    knit(p, 220, 76, -110, -38);
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-110, -8, 220, 4); ctx.fillRect(-110, 14, 220, 3);
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(-110, -38, 220, 10);
    fringe(-110, 38, 220);
    if (o.tag) { ctx.fillStyle = '#efe6d2'; ctx.save(); ctx.rotate(-0.08); ctx.fillRect(40, -30, 64, 34); ctx.restore(); k.text(String(o.tag), 72, -14, { size: 20, font: FONT.serif, weight: 'italic 600', color: '#2c3e5a' }); }
  } else if (mode === 'draped') {
    const p = new Path2D(); p.moveTo(-160, -16); p.quadraticCurveTo(0, -30, 160, -16); p.lineTo(160, 12); p.lineTo(150, 150); p.lineTo(100, 156); p.lineTo(106, 14); p.quadraticCurveTo(0, 2, -100, 14); p.lineTo(-96, 120); p.lineTo(-146, 126); p.lineTo(-160, 12); p.closePath();
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; ctx.fillStyle = red; ctx.fill(p); ctx.shadowColor = 'transparent';
    knit(p, 330, 190, -165, -32);
    fringe(100, 154, 52); fringe(-146, 124, 52);
    ctx.save(); ctx.translate(126, 110); letter(0, -20); ctx.restore();
  } else {
    const p = new Path2D(); p.moveTo(-260, -26); p.bezierCurveTo(-120, -50, 120, 10, 260, -18); p.lineTo(260, 26); p.bezierCurveTo(120, 56, -120, -4, -260, 30); p.closePath();
    ctx.fillStyle = red; ctx.fill(p); knit(p, 520, 90, -260, -50); fringe(-262, 26, 0); letter(200, 4);
  }
  if (o.wet) { ctx.fillStyle = 'rgba(225,238,250,0.75)'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(-120 + R(k, i + 40) * 240, -30 + R(k, i + 41) * (mode === 'draped' ? 160 : 70), 1.5 + R(k, i + 42) * 2.5, 0, Math.PI * 2); ctx.fill(); } }
  ctx.restore();
}
// Cành mimosa: cành xám xanh, lá kép li ti, chùm hoa vàng tròn như bông. o.dry (khô, ngả nâu), o.rot, o.n (số chùm).
export function mimosa(k, x, y, s = 1, o = {}) {
  const { ctx } = k, dry = o.dry, n = o.n ?? 14;
  const stem = dry ? '#5a4a3a' : '#5e6e5e', leaf = dry ? '#6a5a44' : '#7e9a86', flower = dry ? '#8a6a3e' : '#f2c230';
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.5); ctx.scale(s, s);
  ctx.strokeStyle = stem; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, -90, 0, -180); ctx.stroke();
  for (let i = 0; i < 6; i++) { const yy = -30 - i * 26, d = i % 2 ? 1 : -1; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(3, yy); ctx.lineTo(3 + d * 44, yy - 16); ctx.stroke(); ctx.strokeStyle = leaf; ctx.lineWidth = 1.5; for (let j = 0; j < 7; j++) { const lx = 3 + d * (8 + j * 5.5), ly = yy - 3 - j * 2; ctx.beginPath(); ctx.moveTo(lx, ly - 5); ctx.lineTo(lx, ly + 5); ctx.stroke(); } ctx.strokeStyle = stem; }
  for (let i = 0; i < n; i++) { const a = (k.rand(i + 600) - 0.5) * 2, yy = -120 - k.rand(i + 601) * 90, xx = a * 38; ctx.fillStyle = vary(flower, (k.rand(i + 602) - 0.5) * 0.2); ctx.beginPath(); ctx.arc(xx, yy, 7 + k.rand(i + 603) * 3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.arc(xx - 2, yy - 2, 2.5, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
// Xe Cub nhìn nghiêng, vẽ dạng bóng trong sương + đèn pha. (x, yĐất) = điểm giữa hai bánh trên mặt đường; s = 1 ≈ dài 300px.
// o.dir 1 (chạy sang phải) | -1; o.rider (người lái, mặc định true); o.passenger 0..1 (độ hiện của người ngồi sau); o.scarf (khăn đỏ người ngồi sau bay);
// o.light (đèn pha, mặc định true); o.color (màu bóng, mặc định gần đen); o.dist (quãng đường để quay bánh, mặc định x).
export function xeBong(k, x, y, s = 1, o = {}) {
  const { ctx } = k, dir = o.dir ?? 1, t = T(k), col = o.color ?? '#0c1014', rimC = 'rgba(255,214,150,0.55)';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  if (o.light !== false) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(130, -95, 700, -40); g.addColorStop(0, 'rgba(255,230,170,0.55)'); g.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(128, -100); ctx.lineTo(720, -210); ctx.lineTo(720, 40); ctx.closePath(); ctx.fill(); ctx.restore(); }
  const rot = ((o.dist ?? x) / (s * 52)) % (Math.PI * 2);
  for (const wx of [-105, 110]) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(wx, -50, 50, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(160,170,180,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { const a = rot + i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(wx, -50); ctx.lineTo(wx + Math.cos(a) * 40, -50 + Math.sin(a) * 40); ctx.stroke(); } }
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-150, -95); ctx.quadraticCurveTo(-120, -135, -40, -128); ctx.lineTo(40, -110); ctx.quadraticCurveTo(70, -70, 100, -95); ctx.lineTo(118, -150); ctx.lineTo(140, -150); ctx.lineTo(132, -95); ctx.quadraticCurveTo(140, -60, 110, -50); ctx.lineTo(-100, -50); ctx.quadraticCurveTo(-160, -60, -150, -95); ctx.fill();
  ctx.fillRect(120, -190, 8, 45); ctx.fillRect(100, -192, 46, 8);
  if (o.light !== false) { glow(ctx, 138, -120, 40, 'rgba(255,240,200,0.95)'); }
  // người lái
  if (o.rider !== false) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-30, -130); ctx.quadraticCurveTo(-40, -230, 0, -262); ctx.lineTo(40, -258); ctx.quadraticCurveTo(70, -220, 62, -150); ctx.lineTo(118, -186); ctx.lineTo(124, -176); ctx.lineTo(60, -120); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-20, -130); ctx.lineTo(40, -125); ctx.lineTo(70, -60); ctx.lineTo(52, -56); ctx.lineTo(24, -105); ctx.lineTo(-24, -110); ctx.fill();
    ctx.beginPath(); ctx.arc(22, -292, 30, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = rimC; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(22, -292, 30, -1.2, 0.6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(40, -258); ctx.quadraticCurveTo(70, -220, 62, -150); ctx.stroke();
  }
  // người ngồi sau (chỉ là bóng mờ + khăn đỏ)
  const pa = o.passenger ?? 0;
  if (pa > 0) {
    ctx.save(); ctx.globalAlpha *= pa;
    ctx.fillStyle = mix(col, '#9fb4c0', 0.25); ctx.beginPath(); ctx.moveTo(-120, -128); ctx.quadraticCurveTo(-130, -220, -90, -250); ctx.lineTo(-56, -246); ctx.quadraticCurveTo(-30, -200, -40, -128); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-110, -130); ctx.lineTo(-40, -125); ctx.lineTo(-60, -60); ctx.lineTo(-80, -58); ctx.fill();
    ctx.beginPath(); ctx.arc(-74, -276, 26, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-98, -280); ctx.quadraticCurveTo(-118, -220, -110, -190); ctx.lineTo(-92, -200); ctx.quadraticCurveTo(-96, -240, -84, -268); ctx.fill();
    ctx.restore();
  }
  if (o.scarf && pa > 0) { ctx.save(); ctx.globalAlpha *= Math.max(0.6, pa); ctx.fillStyle = '#b3262a'; ctx.beginPath(); ctx.moveTo(-96, -246); ctx.quadraticCurveTo(-74, -236, -54, -244); ctx.lineTo(-56, -232); const w = Math.sin(t * 7) * 10; ctx.quadraticCurveTo(-120, -228 + w, -190, -236 - w); ctx.lineTo(-196, -222 - w); ctx.quadraticCurveTo(-124, -212 + w, -96, -232); ctx.fill(); ctx.restore(); }
  else if (o.scarf) { ctx.save(); ctx.fillStyle = '#b3262a'; ctx.beginPath(); ctx.roundRect(-118, -146, 70, 16, 5); ctx.fill(); ctx.restore(); }
  ctx.restore();
}

// ---------- cảnh cuối (tông tối của kênh) ----------
export function nextScene({ say, title, hook, art, sfx = [], label = 'TRUYỆN SAU' }) {
  return {
    say, sfx: [['gong', 'next', 0.3], ...sfx],
    draw(k) {
      const { ctx } = k; const p = k.at('next', 0.9);
      ctx.fillStyle = '#080b0e'; ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
      k.text(label, k.W / 2, 110, { size: 34, font: FONT.mono, weight: 500, color: PAL.amber, fx: 'fade', p });
      ctx.save(); ctx.globalAlpha = p; ctx.beginPath(); ctx.rect(400, 190, 1120, 600); ctx.clip(); if (art) art(k); ctx.restore();
      ctx.save(); ctx.globalAlpha = p; ctx.strokeStyle = 'rgba(239,231,214,0.55)'; ctx.lineWidth = 3; ctx.strokeRect(400, 190, 1120, 600); ctx.restore();
      k.text(title, k.W / 2, 880, { size: 64, font: FONT.serif, weight: 800, color: PAL.paper, fx: 'fade', p: k.at(k.cue('next', 0.6), 0.8), maxWidth: 1600 });
      if (hook) k.text(hook, k.W / 2, 975, { size: 36, font: FONT.serif, weight: 'italic 500', color: PAL.mist, fx: 'fade', p: k.at(k.cue('next', 1.4), 0.8), maxWidth: 1600 });
    },
  };
}
export function subScene({ say, question, art, channel = 'Chuyện Ma Phố Sương' }) {
  return {
    say, sfx: [['click', ['sub', 1.6], 0.6]],
    draw(k) {
      const { ctx } = k;
      ctx.fillStyle = '#080b0e'; ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
      if (art) art(k);
      k.text(question, k.W / 2, 320, { size: 64, font: FONT.serif, weight: 700, color: PAL.paper, fx: 'fade', p: k.at('q', 1), maxWidth: 1500 });
      const p = k.at('sub', 0.6), clicked = k.t > k.cue('sub', 1.6);
      if (p > 0) {
        ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = clicked ? '#3a3a3a' : '#b0302a'; ctx.beginPath(); ctx.roundRect(710, 560, 500, 120, 60); ctx.fill(); ctx.restore();
        k.text(clicked ? 'ĐÃ ĐĂNG KÝ' : 'ĐĂNG KÝ', k.W / 2, 622, { size: 50, font: 'title', color: '#fff', p });
        k.text(channel, k.W / 2, 780, { size: 52, font: FONT.serif, weight: 800, color: PAL.amber, fx: 'fade', p: k.at(k.cue('sub', 0.6), 0.8) });
      }
    },
  };
}
