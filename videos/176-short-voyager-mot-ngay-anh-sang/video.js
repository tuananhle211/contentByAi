// Hạt Bụi Xanh · Short của tập 175 (Từ Hạt Cát Đến Rìa Vũ Trụ). Vòng: con tàu bay xa nhất đang ở đâu? → lời nhắn bay tròn một ngày đêm mới tới
// → Voyager 1 (cỡ ô tô nhỏ, rời Trái Đất 1977, 17 km/giây) → 18/11/2026 cách đúng 1 ngày ánh sáng ≈ 26 tỷ km: lệnh đi 1 ngày, trả lời thêm 1 ngày
// → vẫn chưa ra khỏi vùng ảnh hưởng Mặt Trời: ~300 năm tới mép trong đám mây Oort, ~30.000 năm qua hết, > 70.000 năm tới sao gần nhất
// → năm 1990 quay máy ảnh chụp về nhà: Trái Đất nhỏ hơn một điểm ảnh → "để biết…" nối vào câu 1 khi video tự phát lại.
// Fact check: khối đầu videos/175-tu-hat-cat-den-ria-vu-tru/video.js (NASA/JPL: Voyager 1 một ngày ánh sáng 18/11/2026 ~25,9 tỷ km;
// đám mây Oort ~300 / ~30.000 năm; Pale Blue Dot 14/2/1990 ~6 tỷ km, < 1 điểm ảnh — PIA00452; Proxima ~75.000 năm). Không thêm dữ kiện mới.
// Hook (bài học 27/11): câu 1 = câu hỏi, khung đầu = thumbnail; câu 2 = hành động (lời nhắn bay một ngày đêm), không số đo;
// 10 giây đầu không tên tàu/người/địa danh; câu cuối có sự kiện cụ thể (ảnh 1990) rồi mới vòng lại.
import { P, space, bigNum, label, chip, thumbLine, thumbAsk, oortShell } from '/channel/hat-bui-xanh.js';

const W = 1080, TAU = Math.PI * 2;
const lerp = (a, b, p) => a + (b - a) * p;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const SRC = { bg: 'rgba(245,241,230,0.85)', size: 22 };
const MP = { bg: 'rgba(255,211,78,0.9)', size: 22 };
const prog = (k) => (k.d ? clamp01(k.t / k.d) : 0);

// Cỡ chữ lớn nhất ≤ size để dòng vừa maxW (font tiêu đề 800).
function fit(k, text, size, maxW = 980) {
  const { ctx } = k; ctx.save(); ctx.font = `800 ${size}px "Be Vietnam Pro"`; const w = ctx.measureText(text).width; ctx.restore();
  return w > maxW ? Math.floor(size * maxW / w) : size;
}
// Dòng chữ lớn đổi theo cue (mờ chéo): list = [[cue|giây, chữ, màu, cỡ], …]
function swap(k, list, y = 240) {
  list.forEach(([cue, s, color, size], i) => {
    const out = list[i + 1] ? k.at(list[i + 1][0], 0.35) : 0;
    if (out >= 1) return;
    k.ctx.save(); k.ctx.globalAlpha *= 1 - out;
    bigNum(k, s, W / 2, y, cue, { size: fit(k, s, size), color });
    k.ctx.restore();
  });
}
// Dải tối phía trên cho chữ nổi.
function topShade(k, y1 = 480) {
  const { ctx } = k, g = ctx.createLinearGradient(0, 110, 0, y1);
  g.addColorStop(0, 'rgba(5,8,26,0.85)'); g.addColorStop(0.7, 'rgba(5,8,26,0.6)'); g.addColorStop(1, 'rgba(5,8,26,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 110, W, y1 - 110);
}
// Nền sao theo một đồng hồ riêng (để khung cuối khớp khung đầu khi video tự phát lại).
function spaceAt(k, t, o) { const g = k.gt; k.gt = t; space(k, o); k.gt = g; }

// ---- tàu Voyager: ảnh mô hình NASA nền đen (1280×928), hoà vào nền bằng 'screen'; (x, y) = tâm chảo ăng-ten, w = bề rộng ảnh ----
const DISH = [460 / 1280, 320 / 928], CAM = [250 / 1280, 95 / 928];
function craft(k, x, y, w, o = {}) {
  const a = o.alpha ?? 1;
  if (a <= 0 || w <= 0) return;
  const h = w * 928 / 1280, { ctx } = k;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= a;
  ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  k.photo('voyager', -DISH[0] * w, -DISH[1] * h, w, h, { zoom: [1, 1], credit: false });
  ctx.restore();
}
// Một điểm (phần 0..1 của ảnh tàu) → toạ độ màn hình.
function craftPt(x, y, w, rot, [u, v]) {
  const h = w * 928 / 1280, dx = (u - DISH[0]) * w, dy = (v - DISH[1]) * h;
  return [x + dx * Math.cos(rot) - dy * Math.sin(rot), y + dx * Math.sin(rot) + dy * Math.cos(rot)];
}
// Tàu ở khung thumbnail, trôi theo đồng hồ tt (giây; 0 = khung đầu video).
const thumbCraft = (tt) => ({ x: 540 + 3 * tt, y: 860, w: 1180 * (1 + 0.012 * tt), rot: -0.05 + 0.008 * tt });

// ---- Trái Đất: ảnh Apollo 17 (đĩa tâm 0,5/0,48, bán kính 0,43 khung ảnh), cắt tròn tại (x, y) bán kính r ----
function globe(k, x, y, r, a = 1) {
  if (a <= 0 || r <= 1) return;
  const { ctx } = k, S = r / 0.43;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, r * 0.95, x, y, r * 1.35);
  g.addColorStop(0, 'rgba(120,190,255,0.45)'); g.addColorStop(1, 'rgba(120,190,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.35, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  k.photo('trai-dat-that', x - 0.5 * S, y - 0.48 * S, S, S, { zoom: [1, 1], credit: false });
  ctx.restore();
}

// ---- xung radio: chấm sáng + vòng cung lan theo hướng ang ----
function pulse(k, x, y, ang, color = P.gold, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, t = k.gt ?? 0;
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 0, x, y, 54);
  g.addColorStop(0, 'rgba(255,232,160,0.9)'); g.addColorStop(1, 'rgba(255,200,80,0)');
  ctx.fillStyle = g; ctx.fillRect(x - 54, y - 54, 108, 108); ctx.restore();
  ctx.save(); const base = ctx.globalAlpha * a; ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 6;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.6 + i / 3) % 1;
    ctx.globalAlpha = base * (1 - ph);
    ctx.beginPath(); ctx.arc(x, y, 18 + 52 * ph, ang - 0.7, ang + 0.7); ctx.stroke();
  }
  ctx.restore();
  k.dot(x, y, 9, '#FFF6D8', a);
}
// Vòng sáng loé ra (tín hiệu tới nơi), s 0..1.
function flash(k, x, y, s, color = P.gold) {
  if (s <= 0 || s >= 1) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= 1 - s; ctx.strokeStyle = color; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x, y, 20 + 90 * s, 0, TAU); ctx.stroke(); ctx.restore();
}
// Đường đứt nét chảy chậm từ (x1, y1) tới (x2, y2), vẽ dần p.
function dashLine(k, x1, y1, x2, y2, p = 1, color = 'rgba(245,241,230,0.55)') {
  if (p <= 0) return;
  const { ctx } = k; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.setLineDash([16, 14]); ctx.lineDashOffset = -(k.gt ?? 0) * 30;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, p), lerp(y1, y2, p)); ctx.stroke(); ctx.restore();
}
// Mũi tên thẳng vẽ dần p.
function arrow(k, x1, y1, x2, y2, p, color, a = 1) {
  if (p <= 0 || a <= 0) return;
  const { ctx } = k, x = lerp(x1, x2, p), y = lerp(y1, y2, p), an = Math.atan2(y2 - y1, x2 - x1);
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * 16, y + Math.sin(an) * 16);
  ctx.lineTo(x + Math.cos(an + 2.5) * 24, y + Math.sin(an + 2.5) * 24); ctx.lineTo(x + Math.cos(an - 2.5) * 24, y + Math.sin(an - 2.5) * 24);
  ctx.closePath(); ctx.fill(); ctx.restore();
}
// Vòng đồng hồ 24 giờ: hours 0..48 (vòng hai màu cam), số giờ ở giữa.
function dayRing(k, x, y, r, hours, a = 1) {
  if (a <= 0) return;
  const { ctx } = k, top = -Math.PI / 2;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(8,12,26,0.88)'; ctx.beginPath(); ctx.arc(x, y, r + 16, 0, TAU); ctx.fill();
  ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(245,241,230,0.16)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(245,241,230,0.5)';
  for (let i = 0; i < 24; i++) {
    const an = i / 24 * TAU + top, l = i % 6 ? 7 : 15; ctx.lineWidth = i % 6 ? 2 : 4;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * (r - 20), y + Math.sin(an) * (r - 20)); ctx.lineTo(x + Math.cos(an) * (r - 20 - l), y + Math.sin(an) * (r - 20 - l)); ctx.stroke();
  }
  ctx.lineCap = 'round'; ctx.lineWidth = 14;
  const h1 = Math.min(hours, 24), h2 = Math.max(0, hours - 24);
  if (h1 > 0.05) { ctx.strokeStyle = P.gold; ctx.beginPath(); ctx.arc(x, y, r, top, top + h1 / 24 * TAU); ctx.stroke(); }
  if (h2 > 0.05) { ctx.strokeStyle = P.orange; ctx.beginPath(); ctx.arc(x, y, r, top, top + h2 / 24 * TAU); ctx.stroke(); }
  k.text(String(Math.floor(hours)), x, y - 10, { size: 62, font: 'title', color: hours > 24 ? P.orange : P.gold, outline: P.ink, outlineWidth: 6 });
  k.text('GIỜ', x, y + 40, { size: 28, font: 'title', color: P.cream });
  ctx.restore();
}
// Mặt Trời phát sáng.
function sunGlow(k, x, y, r, a = 1) {
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
  g.addColorStop(0, 'rgba(255,220,120,0.9)'); g.addColorStop(0.25, 'rgba(255,180,60,0.35)'); g.addColorStop(1, 'rgba(255,160,40,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); ctx.restore();
  k.dot(x, y, r, '#FFF1C4', a);
}
// Chiếu đoạn khung [f0, f1] của clip trong khoảng [t0, t1] của cảnh: tốc độ 0,6–maxSpeed, không đứng hình,
// không chạy lố sang phần hỏng (voyager-phong-sach đổi sang hoạt hình quỹ đạo từ khung 156; phong-voyager tối dần từ khung 305).
function clipSeg(k, name, x, y, w, h, t0, t1, f0, f1, o = {}) {
  const { maxSpeed = 1.25, ...rest } = o, dur = Math.max(0.1, t1 - t0);
  let sp = (f1 - f0) / 30 / dur;
  if (sp > maxSpeed) { sp = maxSpeed; f0 = f1 - sp * dur * 30; }
  if (sp < 0.6) { sp = 0.6; f0 = Math.max(0, f1 - sp * dur * 30); }
  return k.clip(name, x, y, w, h, { zoom: [1, 1.04], ...rest, at: t0 - f0 / 30 / sp, speed: sp, hold: true });
}

// ---- khung đầu = thumbnail: tàu Voyager giữa trời sao + câu hỏi. tt = đồng hồ trôi (cảnh 1: k.t; cảnh cuối: k.t − k.d → 0) ----
function thumb(k, tt = 0) {
  spaceAt(k, tt, { n: 200, drift: 18 });
  const c = thumbCraft(tt);
  craft(k, c.x, c.y, c.w, { rot: c.rot });
  topShade(k);
  thumbLine(k, 'CON TÀU NÀY', W / 2, 250, fit(k, 'CON TÀU NÀY', 150, 980));
  thumbAsk(k, 'ĐANG Ở ĐÂU?', W / 2, 410, 112, P.gold);
}

// ---- cảnh 6: ảnh Pale Blue Dot (454×614), chấm Trái Đất tại (344,5; 344) — đo 27/11 ----
const PX = 225, PY = 330, PW = 630, PH = 852, DOT = [344.5 / 454, 344 / 614];
function paleDot(k, z, f, a) {
  const iw = 454, ih = 614, s = Math.max(PW / iw, PH / ih) * z, sw = PW / s, sh = PH / s;
  const sx = Math.max(0, Math.min(iw - sw, f[0] * iw - sw / 2)), sy = Math.max(0, Math.min(ih - sh, f[1] * ih - sh / 2));
  if (a > 0) {
    k.photo('cham-xanh', PX, PY, PW, PH, { zoom: [z, z], focus: f, credit: false, radius: 24, alpha: a });
    const { ctx } = k; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(245,241,230,0.8)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(PX, PY, PW, PH, 24); ctx.stroke(); ctx.restore();
  }
  return [PX + (DOT[0] * iw - sx) * s, PY + (DOT[1] * ih - sy) * s];
}

export default {
  meta: {
    title: 'Con Tàu Bay Xa Nhất Của Loài Người Đang Ở Đâu? 🛰️ #shorts',
    description: 'Con tàu bay xa nhất của loài người đang ở đâu? Nó đã bay gần nửa thế kỷ, và giờ một lời nhắn gửi cho nó phải bay tròn một ngày đêm mới tới.\n\nNgày 18/11/2026, Voyager 1, con tàu cỡ một chiếc ô tô nhỏ rời Trái Đất năm 1977, đã cách chúng ta đúng một ngày ánh sáng, khoảng 26 tỷ km. Vậy mà nó vẫn chưa ra khỏi vùng ảnh hưởng của Mặt Trời: còn khoảng 300 năm nữa mới tới mép trong đám mây Oort, và hơn 70.000 năm mới tới ngôi sao gần nhất.',
    tags: ['voyager 1', 'tàu voyager', 'một ngày ánh sáng', 'con tàu bay xa nhất', 'vật thể xa nhất loài người', 'đám mây oort', 'pale blue dot', 'chấm xanh nhạt', 'vũ trụ', 'khoa học', 'shorts', 'hạt bụi xanh'],
    hashtags: ['shorts', 'vutru', 'khoahoc', 'hatbuixanh', 'voyager1'],
    categoryId: '28', lang: 'vi', format: 'short', captions: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1, omniSteps: 32,
    lead: 0.15, tail: 0.4, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.35, paper: P.space,
    gpu: true, post: 'cosmos',
    related: '175-tu-hat-cat-den-ria-vu-tru', // YouTube Studio → Video liên quan
  },
  thumbnail: (k) => thumb(k, 0),
  scenes: [
    // 1 — hook: câu hỏi, khung đầu = thumbnail
    { say: '{a}Con tàu bay xa nhất của loài người đang ở đâu?', draw(k) { thumb(k, k.t); } },

    // 2 — đẩy tò mò bằng hành động: lời nhắn phải bay tròn một ngày đêm (không tên, không số đo)
    {
      say: '{a}Nó đã bay gần nửa thế kỷ. {b}Giờ, một lời nhắn gửi cho nó phải bay tròn một ngày đêm mới tới.',
      draw(k) {
        space(k, { n: 190, drift: 18 });
        const q = k.at('b', 1.2, 'inOut'), c0 = thumbCraft(k.gt);
        const VX = 800, VY = 560, cw = lerp(c0.w, 560, q), rot = lerp(c0.rot, 0.04 + 0.004 * k.t, q);
        const cx = lerp(c0.x, VX, q), cy = lerp(c0.y, VY, q);
        craft(k, cx, cy, cw, { rot });
        // Trái Đất hiện ở góc dưới trái, đường đứt nét tới tàu, xung radio bò rất chậm
        const EX = 210, EY = 1060, ER = 100, pe = k.at(k.cue('b', 0.3), 0.9);
        globe(k, EX, EY, ER * (0.6 + 0.4 * pe) * (1 + 0.03 * prog(k)), pe);
        const ang = Math.atan2(VY - EY, VX - EX), ux = Math.cos(ang), uy = Math.sin(ang);
        const A = [EX + ux * ER * 1.3, EY + uy * ER * 1.3], B = [VX - ux * 70, VY - uy * 70];
        dashLine(k, A[0], A[1], B[0], B[1], k.at(k.cue('b', 0.7), 1.0));
        const s0 = k.cue('b', 1.2), go = 0.42 * clamp01((k.t - s0) / Math.max(1, k.d - s0));
        pulse(k, lerp(A[0], B[0], go), lerp(A[1], B[1], go), ang, P.gold, k.at(s0, 0.3));
        dayRing(k, 830, 1000, 90, 24 * go, k.at(s0, 0.5));
        topShade(k);
        swap(k, [['a', 'BAY GẦN NỬA THẾ KỶ', P.cream, 110], ['b', 'MỘT LỜI NHẮN GỬI ĐI…', P.cream, 100]]);
        bigNum(k, 'MẤT TRỌN MỘT NGÀY ĐÊM', W / 2, 1250, null, { size: fit(k, 'MẤT TRỌN MỘT NGÀY ĐÊM', 92), color: P.gold, p: k.at(k.cue('b', 2.3), 0.5) });
      },
    },

    // 3 — bối cảnh: Voyager 1, cỡ ô tô nhỏ, 1977, 17 km/giây (clip 720p: khung nhỏ có viền)
    {
      say: '{a}Con tàu ấy chỉ cỡ một chiếc ô tô nhỏ, {b}tên là Voyager 1. {c}Nó rời Trái Đất năm 1977, {d}mỗi giây bay thêm 17 cây số.',
      draw(k) {
        space(k, { n: 150, drift: 18 });
        const FX = 60, FY = 420, FW = 960, FH = 720, tb = k.cue('c'), x = k.at(tb, 0.5), { ctx } = k;
        if (x < 1) clipSeg(k, 'voyager-phong-sach', FX, FY, FW, FH, 0, tb + 0.5, 0, 150, { alpha: 1 - x, radius: 28, maxSpeed: 1, dim: 0.12 });
        if (x > 0) clipSeg(k, 'phong-voyager', FX, FY, FW, FH, tb, k.d, 75, 299, { alpha: x, radius: 28, dim: 0.12 });
        ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.85)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(FX, FY, FW, FH, 28); ctx.stroke(); ctx.restore();
        chip(k, 'NASA / JPL', FX + 22, FY + 40, SRC);
        swap(k, [['b', 'VOYAGER 1', P.gold, 140]]);
        swap(k, [[k.cue('a', 0.8), 'CỠ MỘT CHIẾC Ô TÔ NHỎ', P.cream, 84], ['c', 'RỜI TRÁI ĐẤT NĂM 1977', P.cream, 84], ['d', '17 KM MỖI GIÂY', P.gold, 110]], 1250);
      },
    },

    // 4 — cột mốc 18/11/2026: một ngày ánh sáng ≈ 26 tỷ km; lệnh đi một ngày, trả lời thêm một ngày
    {
      say: '{a}Ngày 18 tháng 11, nó cách ta đúng một ngày ánh sáng, {b}khoảng 26 tỷ cây số. {c}Lời nhắn đi mất một ngày, {d}lời đáp về thêm một ngày nữa.',
      draw(k) {
        space(k, { n: 170, drift: 18 });
        const EX = 210, EY = 1030, ER = 105, VX = 820, VY = 530, VW = 540;
        globe(k, EX, EY, ER * (1 + 0.03 * prog(k)));
        craft(k, VX + 8 * Math.sin(k.t * 0.4), VY, VW * (1 + 0.04 * prog(k)), { rot: 0.04 + 0.008 * k.t });
        const ang = Math.atan2(VY - EY, VX - EX), ux = Math.cos(ang), uy = Math.sin(ang);
        const A = [EX + ux * ER * 1.3, EY + uy * ER * 1.3], B = [VX - ux * 70, VY - uy * 70];
        dashLine(k, A[0], A[1], B[0], B[1], k.at('a', 1.0));
        // xung đi (vàng) rồi về (cam), đồng hồ đếm 0 → 24 → 48 giờ
        const c0 = k.cue('c', 0.2), c1 = k.cue('d', -0.1), d0 = k.cue('d', 0.2), d1 = k.d - 0.3;
        const go = clamp01((k.t - c0) / Math.max(0.5, c1 - c0)), back = clamp01((k.t - d0) / Math.max(0.5, d1 - d0));
        if (go < 1) pulse(k, lerp(A[0], B[0], go), lerp(A[1], B[1], go), ang, P.gold, k.at(c0, 0.3));
        flash(k, B[0], B[1], clamp01((k.t - (c0 + (c1 - c0))) / 0.7));
        if (back < 1) pulse(k, lerp(B[0], A[0], back), lerp(B[1], A[1], back), ang + Math.PI, P.orange, k.at(d0, 0.3));
        flash(k, A[0], A[1], clamp01((k.t - d1) / 0.5), P.orange);
        dayRing(k, 820, 990, 90, 24 * go + 24 * back, k.at(k.cue('c', -0.2), 0.5));
        chip(k, 'MINH HOẠ', 40, 360, MP);
        topShade(k, 420);
        swap(k, [['a', '18/11/2026', P.gold, 130], [k.cue('a', 2.0), '1 NGÀY ÁNH SÁNG', P.cream, 110], ['c', 'LỜI NHẮN ĐI: 1 NGÀY', P.cream, 96], ['d', 'LỜI ĐÁP VỀ: THÊM 1 NGÀY', P.orange, 92]]);
        bigNum(k, '≈ 26 TỶ KM', W / 2, 1250, 'b', { size: 120, color: P.gold });
      },
    },

    // 5 — điều rút ra: vẫn chưa ra khỏi hệ Mặt Trời (175: "vùng ảnh hưởng của Mặt Trời"); Oort ~300 / ~30.000 năm; sao gần nhất > 70.000 năm (minh hoạ, không theo tỉ lệ)
    {
      say: '{a}Nhưng nó vẫn chưa ra khỏi hệ Mặt Trời. {b}Phải thêm khoảng 300 năm, nó mới tới mép trong đám mây Oort, {c}và có lẽ 30.000 năm mới bay qua hết. {d}Còn tới ngôi sao gần nhất? Hơn 70.000 năm.',
      draw(k) {
        space(k, { n: 170, drift: 14 });
        const { ctx } = k, VA = -Math.PI / 2, RV = 40, R_IN = 289, R_OUT = 391;
        const zb = k.at('b', 1.6, 'inOut'), zd = k.at('d', 1.4, 'inOut');
        const s = lerp(lerp(lerp(6, 5.2, clamp01(k.t / Math.max(1, k.cue('b')))), 1.2, zb), 0.5, zd);
        const cx = lerp(540, 420, zd), cy = lerp(860, 500, zd);
        const at = (r, a = VA) => [cx + Math.cos(a) * r * s, cy + Math.sin(a) * r * s];
        // vùng ảnh hưởng của Mặt Trời: quầng vàng rất nhạt tới mép ngoài đám mây Oort
        const Rz = R_OUT * s;
        ctx.save(); const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Rz);
        g.addColorStop(0, 'rgba(255,211,78,0.07)'); g.addColorStop(0.9, 'rgba(255,211,78,0.035)'); g.addColorStop(1, 'rgba(255,211,78,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, Rz, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(255,211,78,0.45)'; ctx.lineWidth = 3; ctx.setLineDash([10, 12]);
        ctx.beginPath(); ctx.arc(cx, cy, Rz, 0, TAU); ctx.stroke(); ctx.restore();
        oortShell(k, cx, cy, 340 * s, { n: 560, size: lerp(2.4, 3, zb) * (1 - 0.3 * zd) });
        sunGlow(k, cx, cy, lerp(26, 12, zb) * (1 - 0.3 * zd));
        // tàu: chấm + ảnh nhỏ
        const [vx, vy] = at(RV);
        craft(k, vx, vy, lerp(240, 120, zb) * (1 - 0.45 * zd), { rot: 0.12 + 0.01 * k.t });
        k.dot(vx, vy, 6, P.gold, 1);
        label(k, 'VOYAGER 1', vx - 190, vy + 10, null, { size: 40, color: P.gold, p: k.at(0.3, 0.6) * (1 - zb) });
        label(k, 'MẶT TRỜI', cx, cy + 90, null, { size: 40, color: P.cream, p: k.at(0.5, 0.6) * (1 - zb) });
        // ~300 năm tới mép trong, ~30.000 năm qua hết
        const fade = 1 - zd, nx = -Math.sin(VA), ny = Math.cos(VA);
        const [ix, iy] = at(R_IN), [ox, oy] = at(R_OUT), [v2x, v2y] = at(RV + 14);
        const pa = k.at(k.cue('b', 1.3), 1.0), pc = k.at(k.cue('c', 0.2), 0.8);
        arrow(k, v2x, v2y, ix, iy, pa, P.gold, fade);
        arrow(k, ix, iy, ox, oy, pc, P.orange, fade);
        ctx.save(); ctx.globalAlpha *= fade;
        label(k, '~300 NĂM', ix + 44, (v2y + iy) / 2, null, { size: 56, color: P.gold, align: 'left', p: k.at(k.cue('b', 2.0), 0.5) });
        label(k, '~30.000 NĂM', ox + 44, (iy + oy) / 2, null, { size: 52, color: P.orange, align: 'left', p: k.at(k.cue('c', 0.8), 0.5) });
        label(k, 'CHƯA AI CHỤP ĐƯỢC', 40, 414, null, { size: 30, color: P.mute, align: 'left', p: k.at(k.cue('b', 0.6), 0.6) });
        ctx.restore();
        // ngôi sao gần nhất
        const ps = k.at(k.cue('d', 0.7), 0.8), SX = 740, SY = 960;
        if (ps > 0) {
          dashLine(k, vx, vy, SX, SY, ps, 'rgba(255,211,78,0.6)');
          const tw = 1 + 0.15 * Math.sin((k.gt ?? 0) * 3);
          ctx.save(); ctx.globalAlpha *= ps; ctx.globalCompositeOperation = 'lighter';
          const gs = ctx.createRadialGradient(SX, SY, 0, SX, SY, 70 * tw);
          gs.addColorStop(0, 'rgba(255,140,90,0.9)'); gs.addColorStop(1, 'rgba(255,100,60,0)');
          ctx.fillStyle = gs; ctx.fillRect(SX - 80, SY - 80, 160, 160); ctx.restore();
          k.dot(SX, SY, 14, '#FFD2B0', ps);
        }
        chip(k, 'MINH HOẠ · KHÔNG THEO TỈ LỆ', 40, 360, MP);
        topShade(k, 330);
        swap(k, [['a', 'CHƯA RA KHỎI HỆ MẶT TRỜI', P.cream, 92], ['b', 'ĐÁM MÂY OORT', P.cream, 120], ['d', 'NGÔI SAO GẦN NHẤT?', P.cream, 104]]);
        bigNum(k, 'HƠN 70.000 NĂM', W / 2, 1250, null, { size: fit(k, 'HƠN 70.000 NĂM', 116), color: P.gold, p: k.at(k.cue('d', 1.7), 0.5) });
      },
    },

    // 6 — sự kiện cụ thể (ảnh 1990: Trái Đất nhỏ hơn một điểm ảnh) rồi câu vòng bỏ lửng → nối vào câu 1; khung cuối = khung đầu
    {
      say: '{a}Năm 1990, nó quay máy ảnh lại, chụp về phía nhà. {b}Trái Đất chỉ còn là một chấm sáng, nhỏ hơn một điểm ảnh. {c}Từ chấm sáng ấy, {d}ta vẫn ngày ngày dõi theo, để biết…',
      tail: 0.2,
      draw(k) {
        const { ctx } = k;
        space(k, { n: 180, drift: 18 });
        // (a) con tàu xoay lại, nón nhìn của máy ảnh hướng về phía nhà (dưới trái)
        const tb = k.cue('b'), qa = k.at(k.cue('b', -0.1), 0.4);
        if (qa < 1) {
          const turn = k.at(0.3, Math.max(1, tb - 0.8), 'inOut'), cx = 620, cy = 760, cw = 820, rot = lerp(0.18, -0.12, turn);
          craft(k, cx, cy, cw, { rot, alpha: 1 - qa });
          const [mx, my] = craftPt(cx, cy, cw, rot, CAM), pv = k.at(k.cue('a', 1.6), 0.8) * (1 - qa);
          if (pv > 0) {
            const TX = 100, TY = 1120, g = ctx.createLinearGradient(mx, my, TX, TY);
            g.addColorStop(0, 'rgba(255,211,78,0.45)'); g.addColorStop(1, 'rgba(255,211,78,0)');
            ctx.save(); ctx.globalAlpha *= pv; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(mx, my);
            ctx.lineTo(TX - 120, TY - 40); ctx.lineTo(TX + 120, TY + 60); ctx.closePath(); ctx.fill(); ctx.restore();
            k.dot(TX, TY, 4, '#BFD9FF', pv);
          }
          ctx.save(); ctx.globalAlpha *= 1 - qa;
          bigNum(k, 'CÁCH NHÀ ~6 TỶ KM', W / 2, 1250, null, { size: fit(k, 'CÁCH NHÀ ~6 TỶ KM', 84), color: P.cream, p: k.at(k.cue('a', 2.2), 0.5) });
          ctx.restore();
        }
        // (b) ảnh chụp về nhà: phóng dần vào chấm Trái Đất, khoanh tròn
        const zIn = clamp01((k.t - tb) / Math.max(1, k.cue('d') - tb)), zd = k.at(k.cue('d', 0.1), 1.2, 'inOut');
        const z = lerp(1, 1.45, ease3(zIn)) * lerp(1, 3.2, zd), f = [lerp(0.5, DOT[0], ease3(zIn)), lerp(0.5, DOT[1], ease3(zIn))];
        const [dx, dy] = paleDot(k, z, f, qa);
        if (qa > 0) {
          chip(k, 'NASA / JPL', PX + 20, PY + 38, { ...SRC, p: qa * (1 - zd) });
          const pr = k.at(k.cue('b', 0.7), 0.8), beat = 1 + 0.12 * Math.sin((k.gt ?? 0) * 4) * k.at('c', 0.4);
          if (pr > 0) {
            ctx.save(); ctx.globalAlpha *= qa * (1 - zd); ctx.strokeStyle = P.gold; ctx.lineWidth = 6; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.arc(dx, dy, 38 * beat, -Math.PI / 2, -Math.PI / 2 + TAU * pr); ctx.stroke(); ctx.restore();
          }
          ctx.save(); ctx.globalAlpha *= qa * (1 - zd);
          label(k, 'TRÁI ĐẤT', dx - 66, dy, null, { size: 46, color: P.gold, align: 'right', p: k.at(k.cue('b', 1.1), 0.5) });
          bigNum(k, 'NHỎ HƠN 1 ĐIỂM ẢNH', W / 2, 1250, null, { size: fit(k, 'NHỎ HƠN 1 ĐIỂM ẢNH', 92), color: P.gold, p: k.at(k.cue('b', 1.8), 0.5) });
          ctx.restore();
        }
        // chớp máy ảnh khi chụp
        const fl = k.at(k.cue('b', -0.3), 0.15) * (1 - k.at(k.cue('b', -0.1), 0.5));
        if (fl > 0) { ctx.save(); ctx.globalAlpha *= 0.7 * fl; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, k.H); ctx.restore(); }
        topShade(k, 330);
        ctx.save(); ctx.globalAlpha *= 1 - zd;
        swap(k, [['a', 'NĂM 1990', P.gold, 140]]);
        ctx.restore();
        // (d) tan về khung đầu (thumbnail) để vòng lại câu 1
        if (zd > 0) { ctx.save(); ctx.globalAlpha *= zd; thumb(k, k.t - k.d); ctx.restore(); }
      },
    },
  ],
};

function ease3(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
