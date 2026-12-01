// Hạt Bụi Xanh · Short 1 của tập 175 (Từ Hạt Cát Đến Rìa Vũ Trụ). Vòng: Mặt Trời = hạt cát → ngôi sao gần nhất ở đâu?
// → đặt hạt cát lên bàn: Trái Đất là hạt bụi không thấy, sao gần nhất thì phải lên xe máy → cơ chế thu nhỏ (1,4 triệu km → 0,5 mm; 150 triệu km → ~5 cm)
// → 40.000 tỷ km → hạt bụi đỏ cách ~14 km, nửa tiếng xe máy, ở giữa gần như không có gì → nên thiên hà đâm nhau sao vẫn gần như không chạm
// → số sao ít nhất cũng nhiều cỡ số hạt cát trên mọi bãi biển → "bốc một nắm cát, hãy tự hỏi…" → vòng lại câu 1.
// Fact check (chỉ lấy từ videos/175-tu-hat-cat-den-ria-vu-tru/video.js, khối Fact check + lời s08, s09, s14, s15, s22, s28):
// - Mặt Trời 1,39 triệu km (= 109 Trái Đất); cách Trái Đất 1 AU = 149,6 triệu km (lời s09: "khoảng 150 triệu cây số").
// - Mô hình: Mặt Trời = hạt 0,5 mm → 1 mm ≈ 2,79 triệu km; Trái Đất ở ~5,4 cm, cỡ 4,6 µm (không thấy được); lời s15: "chừng năm xăng-ti-mét".
// - Ngôi sao gần nhất (Proxima Centauri): 4,24 năm ánh sáng ≈ 40.000 tỷ km → mô hình ~14,4 km, cỡ ~0,07 mm (nhỏ hơn hạt cát 0,5 mm).
//   Lời s15: "Một hạt bụi đỏ còn nhỏ hơn, nằm cách đó khoảng 14 cây số. Đi xe máy mất nửa tiếng. Và ở giữa, gần như không có gì."
// - Tiên Nữ: khả năng va chạm ~50% trong 10 tỷ năm (Sawala et al. 2025) → nói "kể cả NẾU … đâm vào"; s22: "các ngôi sao cũng gần như không chạm vào nhau".
// - Sao vs cát (s28): số sao trong vũ trụ quan sát được ít nhất cũng nhiều cỡ số hạt cát trên mọi bãi biển (có ước tính gấp nhiều lần).
// Khung 1080×1920: nội dung y 150–1300, phụ đề y≈1420. Khung đầu = thumbnail. 10 giây đầu không tên sao/người/địa danh.
import { P, space, bigNum, label, chip, motorbike, thumbLine, thumbAsk } from '/channel/hat-bui-xanh.js';

const W = 1080, H = 1920, TAU = Math.PI * 2;
const lerp = (a, b, p) => a + (b - a) * p;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const easeIO = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const SRC = { bg: 'rgba(245,241,230,0.85)', size: 22 };
const MP = { bg: 'rgba(255,211,78,0.9)', size: 22 };
const GOLD = '255,200,80', RED = '255,96,64', BLUE = '150,180,255';
const prog = (k) => (k.d ? clamp01((k.t ?? 0) / k.d) : 0);

// Cỡ chữ lớn nhất ≤ size để dòng vừa maxW (font tiêu đề 800).
function fit(k, text, size, maxW = 980) {
  const { ctx } = k; ctx.save(); ctx.font = `800 ${size}px "Be Vietnam Pro"`; const w = ctx.measureText(text).width; ctx.restore();
  return w > maxW ? Math.floor(size * maxW / w) : size;
}
// Dòng chữ lớn đổi theo cue (mờ chéo): list = [[cue, chữ, màu, cỡ], …]
function topLine(k, list, y = 240) {
  list.forEach(([cue, s, color, size], i) => {
    const out = list[i + 1] ? k.at(list[i + 1][0], 0.35) : 0;
    if (out >= 1) return;
    k.ctx.save(); k.ctx.globalAlpha *= 1 - out;
    bigNum(k, s, W / 2, y, cue, { size: fit(k, s, size), color });
    k.ctx.restore();
  });
}
// Dải tối phía trên cho chữ nổi trên ảnh.
function topShade(k, y1 = 480) {
  const { ctx } = k, g = ctx.createLinearGradient(0, 110, 0, y1);
  g.addColorStop(0, 'rgba(5,8,26,0.9)'); g.addColorStop(0.7, 'rgba(5,8,26,0.7)'); g.addColorStop(1, 'rgba(5,8,26,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 110, W, y1 - 110);
}
// Quầng sáng (cộng sáng).
function glow(k, x, y, r, rgb, a = 1) {
  if (a <= 0 || r <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${0.8 * a})`); g.addColorStop(0.3, `rgba(${rgb},${0.32 * a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
}
// Hạt cát phát sáng như một mặt trời nhỏ (lõi r px).
function sunGrain(k, x, y, r, a = 1) {
  if (a <= 0) return;
  glow(k, x, y, r * 10 * (1 + 0.08 * Math.sin((k.gt ?? 0) * 3)), GOLD, a);
  k.dot(x, y, r, '#FFE7A0', a);
}
// Ảnh tròn (đĩa Mặt Trời…): đĩa trong ảnh chiếm tỉ lệ f của nửa cạnh.
function disc(k, name, x, y, r, f = 0.86, z = 1) {
  if (r <= 0.5) return;
  const s = r / f, { ctx } = k;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  k.photo(name, x - s, y - s, s * 2, s * 2, { zoom: [z, z], credit: false });
  ctx.restore();
}
function ring(k, x, y, r, color, a = 1, w = 5, dash = [14, 10]) {
  if (a <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = w; ctx.setLineDash(dash);
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
}

// ---- khung đầu = thumbnail: hạt cát vàng sáng như mặt trời nhỏ giữa đống cát (ảnh macro) ----
const GRAIN = [797 / 1920, 895 / 1920];   // tâm hạt cát vàng trong ảnh cat-gobi (đo 27/11)
function sandLens(k, x, y, R, z) {
  const { ctx } = k;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.clip();
  k.photo('cat-gobi', x - R, y - R, 2 * R, 2 * R, { zoom: [z, z], focus: GRAIN, credit: false });
  const g = ctx.createRadialGradient(x, y, R * 0.14, x, y, R);
  g.addColorStop(0, 'rgba(5,8,26,0)'); g.addColorStop(0.4, 'rgba(5,8,26,0.3)'); g.addColorStop(1, 'rgba(5,8,26,0.72)');
  ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
  glow(k, x, y, R * 0.5 * (1 + 0.06 * Math.sin((k.gt ?? 0) * 3)), GOLD, 0.75);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = P.cream; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.stroke(); ctx.restore();
  ring(k, x, y, R * 0.2, P.gold, 1, 6);
}
function thumb(k) {
  space(k, { n: 200, drift: 20 });
  sandLens(k, W / 2, 880, 380, 4 * (1 + 0.08 * prog(k)));
  const l1 = 'MẶT TRỜI = HẠT CÁT', l2 = 'SAO GẦN NHẤT Ở ĐÂU?';
  thumbLine(k, l1, W / 2, 240, fit(k, l1, 130, 980));
  thumbAsk(k, l2, W / 2, 400, fit(k, l2, 110, 920), P.gold);
}

// ---- bàn gỗ lớn (cảnh 2) ----
function bigTable(k) {
  const { ctx } = k;
  ctx.save(); ctx.lineJoin = 'round';
  ctx.fillStyle = '#3A2717'; ctx.fillRect(70, 1130, 46, 260); ctx.fillRect(W - 116, 1130, 46, 260);
  ctx.fillStyle = '#4A321F'; ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.fillRect(-20, 1090, W + 40, 44); ctx.strokeRect(-20, 1090, W + 40, 44);
  ctx.fillStyle = '#6B4A2E'; ctx.beginPath(); ctx.moveTo(40, 990); ctx.lineTo(W - 40, 990); ctx.lineTo(W + 20, 1090); ctx.lineTo(-20, 1090); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,220,170,0.12)'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) { const y = 1004 + i * 18; ctx.beginPath(); ctx.moveTo(60 + i * 10, y); ctx.bezierCurveTo(360, y - 6, 700, y + 8, W - 50 - i * 10, y); ctx.stroke(); }
  ctx.restore();
}

// ---- con đường đêm, mô hình đúng tỉ lệ quãng đường (cảnh 2 cuối, cảnh 4) ----
const GY = 1060, PXKM = 420, BX = 330, END_KM = 14 - (580 - BX) / PXKM;   // xe dừng khi hạt bụi đỏ ở x≈580 (cột 13 KM lùi ra sau xe)
const sxOf = (w, cam) => BX + (w - cam) * PXKM;
function smallTable(k, x) {
  const { ctx } = k; ctx.save(); ctx.fillStyle = '#4A321F'; ctx.strokeStyle = P.ink; ctx.lineWidth = 3;
  ctx.fillRect(x - 60, 996, 10, GY - 996); ctx.fillRect(x + 50, 996, 10, GY - 996);
  ctx.beginPath(); ctx.roundRect(x - 78, 984, 156, 16, 4); ctx.fillStyle = '#6B4A2E'; ctx.fill(); ctx.stroke(); ctx.restore();
}
function rider(k, x, yBase, len, speed = 0) {   // x = tâm xe; đầu xe bên phải
  const { ctx } = k, u = len / 100, x0 = x - len / 2, X = (v) => x0 + v * u, Y = (v) => yBase + v * u;
  // đèn pha
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const lg = ctx.createLinearGradient(X(88), 0, X(88) + 420, 0); lg.addColorStop(0, 'rgba(255,230,160,0.35)'); lg.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(X(86), Y(-58)); ctx.lineTo(X(86) + 420, Y(-58) - 70); ctx.lineTo(X(86) + 420, Y(-58) + 90); ctx.closePath(); ctx.fill(); ctx.restore();
  // vệt tốc độ
  if (speed > 0.02) {
    ctx.save(); ctx.strokeStyle = `rgba(245,241,230,${0.5 * Math.min(1, speed)})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const yy = Y(-30 - i * 16), l = (60 + 50 * k.rand(i + 50)) * Math.min(1, speed + 0.3); ctx.beginPath(); ctx.moveTo(X(4) - 20 - i * 12, yy); ctx.lineTo(X(4) - 20 - i * 12 - l, yy); ctx.stroke(); }
    ctx.restore();
  }
  motorbike(k, x0, yBase, len, { color: '#D95D39' });
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = P.ink;
  ctx.lineWidth = 4 * u; ctx.beginPath(); ctx.moveTo(X(78), Y(-34)); ctx.lineTo(X(84), Y(-62)); ctx.stroke();       // cổ lái
  ctx.strokeStyle = '#22314F';
  ctx.lineWidth = 9 * u; ctx.beginPath(); ctx.moveTo(X(57), Y(-50)); ctx.lineTo(X(72), Y(-44)); ctx.lineTo(X(70), Y(-26)); ctx.stroke(); // chân
  ctx.lineWidth = 12 * u; ctx.beginPath(); ctx.moveTo(X(57), Y(-52)); ctx.lineTo(X(65), Y(-82)); ctx.stroke();      // thân
  ctx.lineWidth = 6 * u; ctx.beginPath(); ctx.moveTo(X(66), Y(-78)); ctx.lineTo(X(78), Y(-66)); ctx.lineTo(X(84), Y(-62)); ctx.stroke(); // tay
  ctx.fillStyle = P.gold; ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5 * u;
  ctx.beginPath(); ctx.arc(X(68), Y(-93), 9 * u, 0, TAU); ctx.fill(); ctx.stroke();                             // mũ bảo hiểm
  ctx.fillStyle = '#FFE7A0'; ctx.beginPath(); ctx.arc(X(86), Y(-58), 3.2 * u, 0, TAU); ctx.fill();                // đèn
  ctx.restore();
}
// o: cam (km), bikeX (px), speed 0..1, speck (hiện hạt bụi đỏ ở km 14)
function roadView(k, o = {}) {
  const { ctx } = k, cam = o.cam ?? 0;
  const g = ctx.createLinearGradient(0, GY, 0, H); g.addColorStop(0, '#141C30'); g.addColorStop(0.3, '#0A1020'); g.addColorStop(1, '#05080F');
  ctx.fillStyle = g; ctx.fillRect(0, GY, W, H - GY);
  ctx.save(); ctx.fillStyle = '#2A3346'; ctx.fillRect(0, GY + 6, W, 60);
  ctx.strokeStyle = 'rgba(245,241,230,0.65)'; ctx.lineWidth = 5; ctx.setLineDash([46, 40]); ctx.lineDashOffset = cam * PXKM;
  ctx.beginPath(); ctx.moveTo(0, GY + 36); ctx.lineTo(W, GY + 36); ctx.stroke(); ctx.restore();
  // cột cây số
  for (let i = 1; i <= 13; i++) {
    const x = sxOf(i, cam); if (x < -90 || x > W + 90) continue;
    ctx.save(); ctx.fillStyle = '#C9D6E3'; ctx.fillRect(x - 5, GY - 64, 10, 70);
    ctx.fillStyle = P.cream; ctx.strokeStyle = P.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - 52, GY - 112, 104, 50, 10); ctx.fill(); ctx.stroke(); ctx.restore();
    k.text(`${i} KM`, x, GY - 86, { size: 28, font: 'title', color: P.ink });
  }
  // hạt cát = Mặt Trời trên bàn nhỏ, ở km 0
  const gx = sxOf(-0.45, cam);
  if (gx > -120) { smallTable(k, gx); sunGrain(k, gx, 976, 5); label(k, 'MẶT TRỜI', gx, 900, null, { size: 34, color: P.gold, p: 1 }); }
  // hạt bụi đỏ = ngôi sao gần nhất, ở km 14
  const px = sxOf(14, cam);
  if (o.speck && px < W + 120) {
    smallTable(k, px);
    glow(k, px, 978, 46 * (1 + 0.1 * Math.sin((k.gt ?? 0) * 4)), RED, 1); k.dot(px, 978, 2.6, '#FFB09A', 1);
    ring(k, px, 978, 40, '#FF8A6A', 1, 4);
    label(k, 'SAO GẦN NHẤT', Math.min(px, W - 170), 900, null, { size: 34, color: '#FF8A6A', p: 1 });
  }
  const bx = o.bikeX ?? BX, sp = o.speed ?? 0;
  rider(k, bx, GY + 50 + (sp > 0.02 ? Math.sin((k.gt ?? 0) * 22) * 1.5 : 0), 220, sp);
}
// Bản đồ nhỏ: cả 14 km trên một vạch, chấm trắng = xe máy.
function miniMap(k, e, y) {
  const x0 = 150, x1 = 910, { ctx } = k, xm = lerp(x0, x1, e);
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(245,241,230,0.4)'; ctx.lineWidth = 6; ctx.setLineDash([2, 14]); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = P.gold; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(xm, y); ctx.stroke(); ctx.restore();
  sunGrain(k, x0, y, 6); glow(k, x1, y, 34, RED, 1); k.dot(x1, y, 4, '#FFB09A', 1);
  k.dot(xm, y, 12, P.cream, 1);
  label(k, 'MẶT TRỜI', x0, y + 56, null, { size: 30, color: P.gold, p: 1 });
  label(k, 'SAO GẦN NHẤT', x1, y + 56, null, { size: 30, color: '#FF8A6A', p: 1 });
  label(k, '14 KM', (x0 + x1) / 2, y - 48, null, { size: 38, color: P.cream, p: 1 });
}

// ---- thước kẻ (cảnh 3): 1 cm = PX px, vẽ dần theo p ----
function ruler(k, x, y, cm, px, p) {
  if (p <= 0) return;
  const { ctx } = k, w = cm * px;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 40, y - 10, (w + 80) * p, 130); ctx.clip();
  ctx.fillStyle = '#E9DFC4'; ctx.strokeStyle = P.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x - 30, y, w + 60, 90, 8); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#3A3226';
  for (let i = 0; i <= cm * 10; i++) { const tx = x + i * px / 10, L = i % 10 === 0 ? 36 : i % 5 === 0 ? 26 : 14; ctx.lineWidth = i % 10 ? 2 : 3; ctx.beginPath(); ctx.moveTo(tx, y); ctx.lineTo(tx, y + L); ctx.stroke(); }
  for (let c = 0; c <= cm; c++) k.text(String(c), x + c * px, y + 64, { size: 30, font: 'title', color: '#3A3226' });
  ctx.restore();
}

// ---- thiên hà bằng chấm (cảnh 5, minh hoạ) ----
function dotGalaxy(k, cx, cy, rx, ry, rot, seed, rgb, tint, a = 1) {
  if (a <= 0) return;
  const t = k.gt ?? 0;
  glow(k, cx, cy, rx * 0.45, rgb, 0.7 * a);
  for (let i = 0; i < 320; i++) {
    const r = 0.06 + 0.94 * Math.sqrt(k.rand(seed + i)), arm = (i % 2) * Math.PI;
    const ang = arm + r * 2.6 + (k.rand(seed + 400 + i) - 0.5) * 1.9 + t * 0.1 * (1.2 - r);
    const lx = Math.cos(ang) * r * rx, ly = Math.sin(ang) * r * ry;
    const x = cx + lx * Math.cos(rot) - ly * Math.sin(rot), y = cy + lx * Math.sin(rot) + ly * Math.cos(rot);
    k.dot(x, y, 1.8 + 2.6 * k.rand(seed + 800 + i), i % 3 ? tint : '#FFFFFF', a * (0.55 + 0.45 * k.rand(seed + 900 + i)));
  }
}

export default {
  meta: {
    title: 'Nếu Mặt Trời Chỉ Bằng Hạt Cát, Ngôi Sao Gần Nhất Ở Đâu? ⏳ #shorts',
    description: 'Nếu Mặt Trời chỉ bằng một hạt cát, Trái Đất là một hạt bụi mắt thường không thấy, nằm cách đó chừng 5 cm. Còn ngôi sao gần nhất? Bạn sẽ phải lên xe máy.\n\nMô hình thu nhỏ đúng tỉ lệ: Mặt Trời rộng gần 1,4 triệu km và cách Trái Đất 150 triệu km; ngôi sao gần nhất cách ta 4,2 năm ánh sáng, khoảng 40.000 tỷ km. Thu Mặt Trời còn nửa milimét, ngôi sao ấy là một hạt bụi đỏ còn nhỏ hơn, cách khoảng 14 km, và ở giữa gần như không có gì. Khoảng trống giữa các vì sao lớn đến mức kể cả nếu thiên hà Tiên Nữ đâm vào thiên hà của chúng ta, các ngôi sao cũng gần như không chạm vào nhau.',
    links: [['▶ Bản đầy đủ: Từ Hạt Cát Đến Rìa Vũ Trụ', '175-tu-hat-cat-den-ria-vu-tru']],
    tags: ['ngôi sao gần nhất', 'mặt trời bằng hạt cát', 'mô hình hệ mặt trời', 'khoảng cách các vì sao', 'proxima centauri', 'so sánh kích thước vũ trụ', 'thiên hà tiên nữ', 'vũ trụ', 'khoa học', 'shorts', 'hạt bụi xanh'],
    hashtags: ['shorts', 'vutru', 'khoahoc', 'hatbuixanh'],
    categoryId: '28', lang: 'vi', format: 'short', captions: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1, omniSteps: 32,
    lead: 0.15, tail: 0.4, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.35, paper: P.space,
    gpu: true, post: 'cosmos',
    related: '175-tu-hat-cat-den-ria-vu-tru', // YouTube Studio → Video liên quan
  },
  thumbnail: thumb,
  scenes: [
    { say: '{a}Nếu Mặt Trời chỉ bằng một hạt cát, ngôi sao gần nhất ở đâu?', draw(k) { thumb(k); } },
    {
      say: '{a}Đặt hạt cát ấy lên bàn. {b}Trái Đất là một hạt bụi mắt thường không thấy, nằm gần đó. {c}Còn ngôi sao gần nhất? {d}Bạn sẽ phải lên xe máy.',
      draw(k) {
        space(k, { n: 150, drift: 18 });
        const { ctx } = k, q = k.at('c', 0.6);
        // phần 1: hạt cát đặt lên bàn, chỗ của Trái Đất trống trơn
        if (q < 1) {
          ctx.save(); ctx.globalAlpha *= 1 - q;
          bigTable(k);
          const land = k.at(k.cue('a', 0.1), 0.9, 'out'), gx = 300;
          sunGrain(k, gx, lerp(560, 1040, land), 6);
          label(k, 'MẶT TRỜI', gx, 930, null, { size: 42, color: P.gold, p: k.at(k.cue('a', 1.0), 0.5) });
          const eb = k.at('b', 0.6), ex = 640;
          ring(k, ex, 1040, 40 + 4 * Math.sin((k.t ?? 0) * 4), P.cream, eb, 5);
          label(k, 'TRÁI ĐẤT', ex, 930, null, { size: 42, color: P.cream, p: eb });
          ctx.save(); ctx.globalAlpha *= eb; ctx.strokeStyle = 'rgba(245,241,230,0.55)'; ctx.lineWidth = 3; ctx.setLineDash([8, 10]);
          ctx.beginPath(); ctx.moveTo(gx + 24, 1040); ctx.lineTo(ex - 48, 1040); ctx.stroke(); ctx.restore();
          chip(k, 'MINH HOẠ', 40, 350, MP);
          ctx.restore();
        }
        // phần 2: con đường đêm, ngôi sao ở đâu đó rất xa
        if (q > 0) {
          ctx.save(); ctx.globalAlpha *= q;
          const ride = k.at('d', 1.3, 'out');
          roadView(k, { cam: 0, bikeX: lerp(-260, BX, ride), speed: ride < 1 ? 1 - ride : 0 });
          const pa = k.at(k.cue('c', 0.3), 0.8);
          ctx.save(); ctx.globalAlpha *= pa; ctx.strokeStyle = P.gold; ctx.lineWidth = 6; ctx.setLineDash([18, 14]); ctx.lineDashOffset = -(k.t ?? 0) * 60; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(480, 820); ctx.lineTo(1010, 820); ctx.stroke(); ctx.setLineDash([]);
          ctx.beginPath(); ctx.moveTo(990, 800); ctx.lineTo(1020, 820); ctx.lineTo(990, 840); ctx.stroke(); ctx.restore();
          bigNum(k, '?', 930, 700, null, { size: 150, color: P.gold, p: pa });
          chip(k, 'MINH HOẠ', 40, 350, MP);
          ctx.restore();
        }
        topLine(k, [['a', 'ĐẶT LÊN BÀN', P.cream, 110], ['c', 'SAO GẦN NHẤT?', P.cream, 110]]);
        topLine(k, [['b', 'TRÁI ĐẤT: KHÔNG THẤY', P.gold, 92], ['d', 'PHẢI ĐI XE MÁY', P.gold, 100]], 1240);
      },
    },
    {
      say: '{a}Mặt Trời rộng gần 1,4 triệu cây số. {b}Thu nó còn nửa milimét, {c}thì 150 triệu cây số tới Trái Đất chỉ còn chừng năm xăng-ti-mét.',
      sfx: [['whoosh', 'b', 0.25]],
      draw(k) {
        space(k, { n: 150, drift: 18 });
        const { ctx } = k, sh = k.at('b', 1.3, 'inOut');
        const X0 = 110, PX = 140, RY = 900;           // thước 0–6 cm, 1 cm = 140 px → hạt 0,5 mm ≈ 7 px (đúng tỉ lệ)
        const R = 330 * Math.pow(4 / 330, sh) * (1 + 0.04 * prog(k)), x = lerp(540, X0, sh), y = lerp(720, RY, sh);
        glow(k, x, y, R * 1.5 + 50, GOLD, 0.45 + 0.4 * sh);
        disc(k, 'mat-troi', x, y, R, 0.86, 1 + 0.05 * prog(k));
        k.dot(x, y, 4, '#FFE7A0', clamp01((sh - 0.85) / 0.15));
        // thước đo đường kính Mặt Trời
        const sb = k.at(k.cue('a', 0.3), 0.8) * (1 - k.at('b', 0.3));
        if (sb > 0) {
          ctx.save(); ctx.globalAlpha *= sb; ctx.strokeStyle = P.gold; ctx.lineWidth = 5; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(210, 1100); ctx.lineTo(870, 1100); ctx.moveTo(210, 1080); ctx.lineTo(210, 1120); ctx.moveTo(870, 1080); ctx.lineTo(870, 1120); ctx.stroke(); ctx.restore();
          chip(k, 'NASA / SDO', 40, 350, { ...SRC, p: sb });
        }
        // thước kẻ + Trái Đất ở ~5,4 cm (không thấy)
        const rp = k.at('c', 0.9), ex = X0 + 5.4 * PX, ep = k.at(k.cue('c', 1.0), 0.6);
        ruler(k, X0, RY + 24, 6, PX, rp);
        ring(k, ex, RY, 26 + 3 * Math.sin((k.t ?? 0) * 4), P.cream, ep, 4);
        label(k, 'TRÁI ĐẤT', ex, RY - 120, null, { size: 40, color: P.cream, p: ep });
        label(k, 'KHÔNG THẤY ĐƯỢC', ex, RY - 72, null, { size: 28, color: P.mute, p: ep });
        label(k, 'MẶT TRỜI', X0 - 40, RY - 96, null, { size: 40, color: P.gold, align: 'left', p: k.at(k.cue('b', 1.2), 0.5) });
        if (ep > 0) {
          ctx.save(); ctx.globalAlpha *= ep; ctx.strokeStyle = P.gold; ctx.lineWidth = 4; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(X0, RY + 150); ctx.lineTo(ex, RY + 150); ctx.moveTo(X0, RY + 134); ctx.lineTo(X0, RY + 166); ctx.moveTo(ex, RY + 134); ctx.lineTo(ex, RY + 166); ctx.stroke(); ctx.restore();
        }
        chip(k, 'MÔ PHỎNG · ĐÚNG TỈ LỆ', 40, 350, { ...MP, p: rp });
        topLine(k, [['a', 'MẶT TRỜI THẬT', P.cream, 110], ['b', 'THU CÒN NỬA MILIMÉT', P.cream, 96], ['c', 'TRÁI ĐẤT CÁCH ~5 CM', P.cream, 100]]);
        topLine(k, [['a', '≈ 1,4 TRIỆU KM', P.gold, 110], ['b', '0,5 MM', P.gold, 120], ['c', '150 TRIỆU KM → ~5 CM', P.gold, 96]], 1240);
      },
    },
    {
      say: '{a}Ngôi sao gần nhất cách ta khoảng 40.000 tỷ cây số. {b}Thu lại, nó là một hạt bụi đỏ còn nhỏ hơn, cách khoảng 14 cây số, {c}nửa tiếng đi xe máy. {d}Và ở giữa, gần như không có gì.',
      draw(k) {
        const { ctx } = k, q = k.at('b', 0.6);
        // phần 1: ngôi sao gần nhất (ảnh Hubble)
        if (q < 1) {
          ctx.save(); ctx.globalAlpha *= 1 - q;
          space(k, { n: 150, drift: 18 });
          glow(k, 540, 760, 430, RED, 0.45);
          const z = 1 + 0.25 * clamp01((k.t ?? 0) / Math.max(1, k.cue('b')));
          ctx.save(); ctx.beginPath(); ctx.arc(540, 760, 270, 0, TAU); ctx.clip();
          k.photo('proxima', 270, 490, 540, 540, { zoom: [z, z], credit: false }); ctx.restore();
          ring(k, 540, 760, 270, P.cream, 1, 5, []);
          label(k, '4,2 NĂM ÁNH SÁNG', 540, 1100, null, { size: 52, color: P.cream, p: k.at(k.cue('a', 0.5), 0.5) });
          chip(k, 'ESA/HUBBLE & NASA · PROXIMA CENTAURI', 40, 350, SRC);
          ctx.restore();
        }
        // phần 2: con đường 14 km, mô hình đúng tỉ lệ quãng đường
        if (q > 0) {
          ctx.save(); ctx.globalAlpha *= q;
          const t0 = k.cue('b', 0.9), t1 = Math.max(t0 + 2, k.d - 0.6), r = clamp01(((k.t ?? 0) - t0) / (t1 - t0)), e = easeIO(r);
          const speed = r > 0 && r < 1 ? Math.min(1, 2.2 * Math.sin(Math.PI * r)) : 0;
          space(k, { n: 150, drift: 6 });
          roadView(k, { cam: END_KM * e, speed, speck: true });
          const km = 14 * e, min = Math.round(30 * e);
          bigNum(k, `${km.toFixed(1).replace('.', ',')} KM · ${min} PHÚT`, W / 2, 470, null, { size: 84, color: P.gold, p: 1 });
          miniMap(k, e, 660);
          chip(k, 'MÔ PHỎNG · ĐÚNG TỈ LỆ', 40, 350, MP);
          ctx.restore();
        }
        topLine(k, [['a', 'NGÔI SAO GẦN NHẤT', P.cream, 104], ['b', 'MÔ HÌNH HẠT CÁT', P.cream, 104]]);
        topLine(k, [['a', '≈ 40.000 TỶ KM', P.gold, 110], ['b', 'HẠT BỤI ĐỎ, CÁCH ~14 KM', P.gold, 90], ['c', 'NỬA TIẾNG XE MÁY', P.gold, 100], ['d', 'Ở GIỮA: GẦN NHƯ TRỐNG', P.gold, 92]], 1240);
      },
    },
    {
      say: '{a}Giữa các vì sao là những khoảng trống như thế. {b}Nên kể cả nếu thiên hà Tiên Nữ đâm vào thiên hà của ta, {c}các ngôi sao gần như không chạm vào nhau.',
      draw(k) {
        const { ctx } = k, q = k.at('c', 0.7);
        // phần 1: thiên hà Tiên Nữ — cận lõi (trông dày đặc) → lùi ra cả thiên hà
        if (q < 1) {
          ctx.save(); ctx.globalAlpha *= 1 - q;
          ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
          const zb = k.at('b', 1.4, 'inOut'), u = clamp01((k.t ?? 0) / Math.max(1, k.cue('b')));
          const bh = lerp(H, 720, zb), by = lerp(0, 500, zb), z = lerp(1.25 + 0.12 * u, 1.04, zb);
          k.photo('tien-nu', 0, by, W, bh, { zoom: [z, z], focus: [0.516, 0.512], credit: false });
          topShade(k, 470);
          chip(k, 'ADAM EVANS', 40, 350, SRC);
          ctx.restore();
        }
        // phần 2: minh hoạ hai thiên hà xuyên qua nhau, các chấm sao không chạm nhau
        if (q > 0) {
          ctx.save(); ctx.globalAlpha *= q;
          space(k, { n: 120, drift: 10 });
          const m = clamp01(((k.t ?? 0) - k.cue('c', -0.2)) / Math.max(1, k.d - k.cue('c', -0.2)));
          dotGalaxy(k, lerp(250, 600, m), lerp(640, 790, m), 380, 150, -0.3, 1000, BLUE, '#B8CCFF', 1);
          dotGalaxy(k, lerp(840, 480, m), lerp(1010, 880, m), 340, 135, 0.45, 3000, GOLD, '#FFD98A', 1);
          chip(k, 'MINH HOẠ', 40, 350, MP);
          ctx.restore();
        }
        topLine(k, [['a', 'GIỮA CÁC VÌ SAO', P.cream, 110], ['b', 'NẾU HAI THIÊN HÀ ĐÂM NHAU', P.cream, 92]]);
        topLine(k, [['a', 'GẦN NHƯ TRỐNG RỖNG', P.gold, 100], ['b', 'THIÊN HÀ TIÊN NỮ', P.gold, 100], ['c', 'SAO GẦN NHƯ KHÔNG CHẠM', P.gold, 92]], 1240);
      },
    },
    {
      say: '{a}Số ngôi sao trong vũ trụ ít nhất cũng nhiều cỡ số hạt cát trên mọi bãi biển. {b}Lần tới bốc một nắm cát, hãy tự hỏi…',
      tail: 0.2,
      draw(k) {
        const { ctx } = k, q = k.at('b', 0.8, 'inOut');
        if (q < 1) {
          ctx.save(); ctx.globalAlpha *= 1 - q;
          ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
          k.photo('bai-bien', 0, 0, W, H, { zoom: [1.0, 1.1], pan: [[0.2, 0.5], [0.36, 0.5]], credit: false });
          // ánh lấp lánh trên dải cát: mỗi hạt cát một mặt trời
          const e = easeIO(k.p ?? prog(k)), z = 1 + 0.1 * e, fx = lerp(0.2, 0.36, e), sw = W / z, sh = H / z;
          const sx = Math.max(0, Math.min(2560 - sw, fx * 2560 - sw / 2)), sy = Math.max(0, Math.min(1920 - sh, 960 - sh / 2));
          const tw = k.at(k.cue('a', 1.5), 1.2);
          for (let i = 0; i < 46; i++) {
            const ix = 40 + k.rand(i + 70) * 1500, iy = 1248 - 0.15 * ix + (k.rand(i + 90) - 0.5) * 70;
            const s = 0.5 + 0.5 * Math.sin((k.gt ?? 0) * (2 + 2 * k.rand(i + 110)) + i);
            glow(k, (ix - sx) * z, (iy - sy) * z, 16 + 10 * s, GOLD, tw * s);
          }
          topShade(k, 520);
          const l1 = 'SỐ NGÔI SAO ÍT NHẤT', l2 = 'NHIỀU CỠ SỐ HẠT CÁT';
          bigNum(k, l1, W / 2, 240, 'a', { size: fit(k, l1, 100), color: P.cream });
          bigNum(k, l2, W / 2, 380, null, { size: fit(k, l2, 100), color: P.gold, p: k.at(k.cue('a', 1.2), 0.5) });
          chip(k, 'JPATOKAL / WIKIMEDIA', 40, 490, SRC);
          ctx.restore();
        }
        if (q > 0) { ctx.save(); ctx.globalAlpha *= q; thumb(k); ctx.restore(); }
      },
    },
  ],
};
