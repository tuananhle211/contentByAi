// Hạt Bụi Xanh · Short 1 của tập 172 (Sao Betelgeuse Sắp Nổ?). Vòng: vì sao ngôi sao sáng bỗng mờ đi gần 2/3 → ai cũng nghĩ sắp nổ, thủ phạm nhỏ hơn hạt cát
// → Betelgeuse ~760 lần Mặt Trời, cuối 2019 → 2/2020 còn ~1/3 → VLT: nửa dưới tối, bong bóng khí → nguội thành màn bụi → tháng 4 tan, chưa nổ → vòng lại.
// Fact check: xem videos/172-betelgeuse-sap-no/video.js (Joyce et al. 2020; Montargès et al. 2021, Nature / ESO eso2109). 10 giây đầu không tên riêng/địa danh/năm.
import { P, space, bigNum, label, chip, thumbLine, thumbAsk } from '/channel/hat-bui-xanh.js';

const W = 1080, H = 1920, TAU = Math.PI * 2;
const lerp = (a, b, p) => a + (b - a) * p;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const SRC = { bg: 'rgba(245,241,230,0.85)', size: 22 };
const MP = { bg: 'rgba(255,211,78,0.9)', size: 22 };

// Cỡ chữ lớn nhất ≤ size để dòng vừa maxW (font tiêu đề 800).
function fit(k, text, size, maxW = 980) {
  const { ctx } = k; ctx.save(); ctx.font = `800 ${size}px "Be Vietnam Pro"`; const w = ctx.measureText(text).width; ctx.restore();
  return w > maxW ? Math.floor(size * maxW / w) : size;
}
// Dòng chữ lớn trên cùng đổi theo cue (mờ chéo): list = [[cue, chữ, màu, cỡ], …]
function topLine(k, list, y = 240) {
  list.forEach(([cue, s, color, size], i) => {
    const out = list[i + 1] ? k.at(list[i + 1][0], 0.35) : 0;
    if (out >= 1) return;
    k.ctx.save(); k.ctx.globalAlpha *= 1 - out;
    bigNum(k, s, W / 2, y, cue, { size: fit(k, s, size), color });
    k.ctx.restore();
  });
}
// Dải tối phía trên cho chữ nổi trên ảnh/ngôi sao.
function topShade(k, y1 = 480) {
  const { ctx } = k, g = ctx.createLinearGradient(0, 110, 0, y1);
  g.addColorStop(0, 'rgba(5,8,26,0.9)'); g.addColorStop(0.7, 'rgba(5,8,26,0.75)'); g.addColorStop(1, 'rgba(5,8,26,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 110, W, y1 - 110);
}

// Ảnh ESO 4 ô (mo-di, 1280×602): tâm ngôi sao trong từng ô (đo 26/11). 0 = trước khi mờ, 1–2 = đang mờ, 3 = sau.
const PAN = [[155, 290], [490, 292], [808, 295], [1122, 293]];
// Vẽ ngôi sao của ô i tại (x, y), bán kính đĩa r (≈ 95 px trong ảnh); nền đen tan vào nền (screen).
function star(k, i, x, y, r, a = 1) {
  if (a <= 0) return;
  const [cx, cy] = PAN[i], B = 250 * r / 95, z = 602 / 250, { ctx } = k;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= a; ctx.filter = 'contrast(1.45) saturate(1.15)';
  ctx.beginPath(); ctx.arc(x, y, B / 2, 0, TAU); ctx.clip();
  k.photo('mo-di', x - B / 2, y - B / 2, B, B, { zoom: [z, z], focus: [cx / 1280, cy / 602], credit: false });
  ctx.restore();
}
// Quầng sáng cam phập phồng quanh sao.
function glow(k, x, y, r, s) {
  if (s <= 0) return;
  const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 1.9);
  g.addColorStop(0, `rgba(255,140,50,${0.5 * s})`); g.addColorStop(1, 'rgba(255,140,50,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 1.9, y - r * 1.9, r * 3.8, r * 3.8); ctx.restore();
}
const prog = (k) => (k.d ? clamp01(k.t / k.d) : 0);

// Khung đầu = thumbnail: ngôi sao thật lúc đang mờ (nửa dưới tối) + câu hỏi.
function thumb(k) {
  space(k, { n: 180, drift: 20 });
  const r = 330 * (1 + 0.06 * prog(k)), { ctx } = k;
  star(k, 1, 540, 840, r);
  // khoanh nửa dưới đang tối
  ctx.save(); ctx.strokeStyle = P.orange; ctx.lineWidth = 8; ctx.setLineDash([22, 14]); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(540, 840, r * 1.12, 0.15, Math.PI - 0.15); ctx.stroke(); ctx.restore();
  topShade(k);
  thumbLine(k, 'SAO NÀY MỜ ĐI', W / 2, 250, fit(k, 'SAO NÀY MỜ ĐI', 140, 980));
  thumbAsk(k, 'VÌ SAO?', W / 2, 410, 110, P.gold);
}

// ---- cảnh 2: ống kính phóng to — hạt cát và hạt bụi ----
function lens(k, x, y, R, p, pd) {
  if (p <= 0) return;
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
  ctx.fillStyle = 'rgba(8,12,26,0.94)'; ctx.strokeStyle = P.cream; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill(); ctx.stroke(); ctx.clip();
  // hạt cát (xoay chậm)
  ctx.save(); ctx.translate(-R * 0.28, -R * 0.08); ctx.rotate(0.06 * (k.t ?? 0));
  ctx.fillStyle = '#D9B37C'; ctx.strokeStyle = '#8C6A3E'; ctx.lineWidth = 5; ctx.beginPath();
  for (let i = 0; i < 11; i++) { const a = i / 11 * TAU, rr = R * 0.46 * (0.8 + 0.32 * k.rand(i + 900)); const px = Math.cos(a) * rr, py = Math.sin(a) * rr * 0.86; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 14; i++) k.dot((k.rand(i + 920) - 0.5) * R * 0.6, (k.rand(i + 930) - 0.5) * R * 0.5, 3 + 4 * k.rand(i + 940), i % 2 ? '#B88F58' : '#EBD0A0', 0.8);
  ctx.restore();
  // hạt bụi: một chấm nhỏ có vòng vàng nhấp nháy
  const dx = R * 0.58, dy = R * 0.12;
  if (pd > 0) {
    ctx.save(); ctx.globalAlpha *= pd; ctx.strokeStyle = P.gold; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(dx, dy, 24 + 6 * Math.sin((k.t ?? 0) * 5), 0, TAU); ctx.stroke(); ctx.restore();
    k.dot(dx, dy, 7, '#C79C7E', pd);
  }
  ctx.restore();
  label(k, 'HẠT CÁT', x - R * 0.28 * p, y + R * 0.64 * p, null, { size: 34, color: P.cream, p });
}

// ---- cảnh 3: ảnh chòm Lạp Hộ, toạ độ ảnh → màn hình ----
function orion(k, z, f) {
  const s = 0.75 * z, sw = W / s, sh = H / s;
  const sx = Math.max(0, Math.min(2560 - sw, f[0] * 2560 - sw / 2)), sy = Math.max(0, Math.min(2560 - sh, f[1] * 2560 - sh / 2));
  k.photo('lap-ho', 0, 0, W, H, { zoom: [z, z], focus: f, credit: false, dim: 0.12 });
  return (fx, fy) => [(fx * 2560 - sx) * s, (fy * 2560 - sy) * s];
}

// ---- cảnh 4–5: bong bóng khí → màn bụi (minh hoạ) ----
const SX = 560, SY = 760, SR = 260, BA = 2.3;   // sao + hướng phụt (xuống trái)
function bubble(k, x, y, R, warm, a = 1) {
  if (R <= 1 || a <= 0) return;
  const { ctx } = k, rr = Math.round(lerp(120, 255, warm)), gg = Math.round(lerp(98, 150, warm)), bb = Math.round(lerp(84, 60, warm));
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, R * 0.1, x, y, R);
  g.addColorStop(0, `rgba(${rr},${gg},${bb},0.6)`); g.addColorStop(0.75, `rgba(${rr},${gg},${bb},0.38)`); g.addColorStop(1, `rgba(${rr},${gg},${bb},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
  ctx.strokeStyle = `rgba(${rr},${gg},${bb},0.6)`; ctx.lineWidth = 4; ctx.setLineDash([12, 10]);
  ctx.beginPath(); ctx.arc(x, y, R * 0.92, 0, TAU); ctx.stroke(); ctx.restore();
}
// Hạt bụi trong bong bóng (dense 0..1).
function bubbleDust(k, x, y, R, dense, a = 1) {
  if (dense <= 0 || a <= 0) return;
  const n = Math.floor(90 * dense);
  for (let i = 0; i < n; i++) {
    const ang = k.rand(i + 600) * TAU, d = Math.sqrt(k.rand(i + 610)) * R * 0.85;
    k.dot(x + Math.cos(ang) * d + Math.sin((k.gt ?? 0) * 0.8 + i) * 3, y + Math.sin(ang) * d, 2.5 + 3 * k.rand(i + 620), i % 3 ? '#8A6A55' : '#5A4335', a * 0.9);
  }
}
// Màn bụi che nửa dưới sao: amt 0..1 dày lên, drift 0..1 trôi đi và tan.
function curtain(k, x, y, r, amt, drift) {
  const a = amt * (1 - drift);
  if (a <= 0) return;
  const { ctx } = k, t = k.gt ?? 0, oy = drift * r * 0.8, ox = -drift * r * 0.6;
  // đám bụi = nhiều cụm mờ chồng lên nhau (mép mềm), dày ở nửa dưới
  ctx.save();
  for (let i = 0; i < 46; i++) {
    const px = x + ox * (0.6 + 0.8 * k.rand(i + 760)) + (k.rand(i + 770) - 0.5) * 2.3 * r + Math.sin(t * 0.4 + i) * 6;
    const py = y + oy * (0.6 + 0.8 * k.rand(i + 780)) + (0.28 + 0.8 * k.rand(i + 790)) * r, pr = r * (0.32 + 0.22 * k.rand(i + 800));
    const g = ctx.createRadialGradient(px, py, 0, px, py, pr);
    g.addColorStop(0, `rgba(26,14,9,${0.42 * a})`); g.addColorStop(0.6, `rgba(26,14,9,${0.3 * a})`); g.addColorStop(1, 'rgba(26,14,9,0)');
    ctx.fillStyle = g; ctx.fillRect(px - pr, py - pr, 2 * pr, 2 * pr);
  }
  ctx.restore();
  for (let i = 0; i < 130; i++) {
    const px = x + (k.rand(i + 700) - 0.5) * 2.6 * r + ox * (1 + k.rand(i + 710)), py = y + 0.05 * r + k.rand(i + 720) * 1.15 * r + oy * (1 + k.rand(i + 730)) + Math.sin(t * 0.7 + i) * 4;
    k.dot(px, py, 2 + 3 * k.rand(i + 740), i % 3 ? '#8A6A55' : '#5A4335', a * 0.85);
  }
}

export default {
  meta: {
    title: 'Vì Sao Ngôi Sao Này Bỗng Mờ Đi Gần Hai Phần Ba? ✨ #shorts',
    description: 'Cuối năm 2019, Betelgeuse, một trong những ngôi sao sáng nhất bầu trời, bỗng mờ đi gần hai phần ba. Ai cũng nghĩ nó sắp nổ tung, nhưng thủ phạm lại nhỏ hơn cả một hạt cát. Đây là điều các kính thiên văn lớn nhất đã nhìn thấy.',
    tags: ['sao betelgeuse', 'betelgeuse mờ đi', 'betelgeuse', 'chòm sao lạp hộ', 'siêu tân tinh', 'sao siêu khổng lồ đỏ', 'vũ trụ', 'khoa học', 'shorts', 'hạt bụi xanh'],
    hashtags: ['shorts', 'betelgeuse', 'vutru', 'hatbuixanh'],
    categoryId: '28', lang: 'vi', format: 'short', captions: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1, omniSteps: 32,
    lead: 0.15, tail: 0.4, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.35, paper: P.space,
    gpu: true, post: 'cosmos',
    related: '172-betelgeuse-sap-no', // YouTube Studio → Video liên quan
  },
  thumbnail: thumb,
  scenes: [
    { say: '{a}Vì sao một trong những ngôi sao sáng nhất bầu trời bỗng mờ đi gần hai phần ba?', draw(k) { thumb(k); } },
    {
      say: '{a}Ai cũng nghĩ nó sắp nổ tung. {b}Nhưng thủ phạm lại nhỏ hơn cả một hạt cát.',
      draw(k) {
        space(k, { n: 160, drift: 24 });
        const { ctx } = k, q = k.at('b', 0.9, 'inOut');
        const x = lerp(540, 260, q), y = lerp(780, 530, q), r = lerp(290, 160, q) * (1 + 0.05 * prog(k));
        const pulse = (1 - q) * k.at('a', 0.6) * (0.55 + 0.45 * Math.sin(k.t * 7));
        glow(k, x, y, r, 0.25 + pulse);
        const dim = k.at(k.cue('b', 0.1), 1.0);
        star(k, 0, x, y, r, 1 - dim);
        star(k, 2, x, y, r, dim);
        // callout từ nửa dưới ngôi sao tới ống kính
        const LX = 630, LY = 870, LR = 260, pl = k.at(k.cue('b', 0.5), 0.7, 'back');
        if (pl > 0) {
          const px = x + 0.25 * r, py = y + 0.55 * r, dx = px - LX, dy = py - LY, L = Math.hypot(dx, dy), ex = LX + dx / L * LR * pl, ey = LY + dy / L * LR * pl;
          ctx.save(); ctx.globalAlpha *= clamp01(pl); ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.setLineDash([12, 10]);
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]);
          ctx.beginPath(); ctx.arc(px, py, 18, 0, TAU); ctx.stroke(); ctx.restore();
        }
        lens(k, LX, LY, LR, pl, k.at(k.cue('b', 1.4), 0.5));
        chip(k, 'MINH HOẠ', 40, 350, { ...MP, p: k.at(k.cue('b', 0.5), 0.4) });
        k.ctx.save(); k.ctx.globalAlpha *= 1 - 0.55 * q;
        bigNum(k, 'AI CŨNG NGHĨ: SẮP NỔ', W / 2, 240, 'a', { size: fit(k, 'AI CŨNG NGHĨ: SẮP NỔ', 92), color: P.orange });
        k.ctx.restore();
        bigNum(k, 'NHỎ HƠN HẠT CÁT', W / 2, 1240, null, { size: 96, color: P.gold, p: k.at(k.cue('b', 1.2), 0.5) });
      },
    },
    {
      say: '{a}Ngôi sao ấy là Betelgeuse, ở vai chòm Lạp Hộ, {b}to gấp khoảng bảy trăm sáu mươi lần Mặt Trời. {c}Cuối năm 2019 nó mờ dần, {d}đến tháng hai năm 2020 chỉ còn khoảng một phần ba độ sáng.',
      draw(k) {
        const { ctx } = k, q = k.at('c', 0.6);
        // --- phần 1: ảnh chòm Lạp Hộ, khoanh Betelgeuse ---
        if (q < 1) {
          ctx.save(); ctx.globalAlpha *= 1 - q;
          const u = clamp01(k.t / Math.max(1, k.cue('c', 0.6)));
          const map = orion(k, lerp(1.2, 1.42, u), [lerp(0.45, 0.43, u), lerp(0.53, 0.5, u)]);
          const [bx, by] = map(0.394, 0.422), pr = k.at(k.cue('a', 0.3), 0.8);
          if (pr > 0) {
            ctx.save(); ctx.strokeStyle = P.gold; ctx.lineWidth = 6; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.arc(bx, by, 70, -Math.PI / 2, -Math.PI / 2 + TAU * pr); ctx.stroke(); ctx.restore();
          }
          label(k, 'VAI CHÒM LẠP HỘ', bx, by + 120, null, { size: 40, color: P.cream, p: k.at(k.cue('a', 1.0), 0.6) });
          topShade(k);
          chip(k, 'E. SLAWIK / NOIRLAB', 40, 350, SRC);
          bigNum(k, '~760 LẦN MẶT TRỜI', W / 2, 1230, 'b', { size: 88, color: P.gold });
          ctx.restore();
        }
        // --- phần 2: đồ thị độ sáng tụt còn ~1/3 ---
        if (q > 0) {
          ctx.save(); ctx.globalAlpha *= q;
          space(k, { n: 150, drift: 24 });
          const X0 = 140, X1 = 960, YT = 560, YB = 1060;
          const gx = (u) => lerp(X0, X1, u), ly = (L) => lerp(YB, YT, L);
          const lum = (u) => (u <= 0.3 ? 1 : 1 - 0.64 * (1 - Math.cos(Math.PI * clamp01((u - 0.3) / 0.62))) / 2);
          ctx.save(); ctx.strokeStyle = 'rgba(245,241,230,0.6)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(X0, YT - 30); ctx.lineTo(X0, YB); ctx.lineTo(X1 + 40, YB); ctx.stroke(); ctx.restore();
          label(k, 'ĐỘ SÁNG', X0 + 16, YT - 60, 'c', { size: 34, color: P.mute, align: 'left' });
          const head = 0.95 * clamp01((k.t - k.cue('c', 0.2)) / Math.max(1, k.cue('d', 1.6) - k.cue('c', 0.2)));
          ctx.save(); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = P.gold; ctx.beginPath();
          for (let u = 0; u <= head + 1e-6; u += 0.01) ctx.lineTo(gx(u), ly(lum(u)));
          ctx.lineTo(gx(head), ly(lum(head))); ctx.stroke(); ctx.restore();
          const p13 = k.at(k.cue('d', 0.8), 0.6);
          ctx.save(); ctx.setLineDash([14, 12]); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(245,241,230,${0.5 * p13})`;
          ctx.beginPath(); ctx.moveTo(X0, ly(0.36)); ctx.lineTo(X1 + 40, ly(0.36)); ctx.stroke(); ctx.restore();
          // ngôi sao thật trượt theo đầu đường, mờ dần
          const hx = gx(head), hy = ly(lum(head)), dimS = 1 - (lum(head) - 0.36) / 0.64;
          glow(k, hx, hy, 46, 0.6 * (1 - dimS));
          star(k, 0, hx, hy, 46, 1 - dimS); star(k, 2, hx, hy, 46, dimS);
          label(k, 'CUỐI 2019', gx(0.3), YB + 50, null, { size: 36, color: P.cream, p: k.at(k.cue('c', 0.3), 0.5) });
          label(k, 'THÁNG 2/2020', X1 + 30, YB + 50, null, { size: 36, color: P.cream, align: 'right', p: k.at('d', 0.5) });
          bigNum(k, '~1/3', gx(0.95) - 20, ly(0.36) - 110, null, { size: 84, color: P.gold, align: 'right', p: p13 });
          bigNum(k, 'CÒN KHOẢNG 1/3', W / 2, 1240, null, { size: 96, color: P.gold, p: k.at(k.cue('d', 1.2), 0.5) });
          ctx.restore();
        }
        topLine(k, [['a', 'BETELGEUSE', P.cream, 120], ['c', 'ĐỘ SÁNG TỤT DẦN', P.cream, 92]]);
      },
    },
    {
      say: '{a}Kính VLT ở Chile chụp được bề mặt nó: {b}nửa dưới tối hẳn đi. {c}Trước đó, ngôi sao đã phụt ra một bong bóng khí khổng lồ.',
      draw(k) {
        space(k, { n: 160, drift: 24 });
        const { ctx } = k, q = k.at('c', 0.8, 'inOut');
        // vị trí sao: to giữa khung (ảnh thật) → lên trên làm nền minh hoạ
        const x = lerp(540, SX, q), y = lerp(860, SY, q), r = lerp(260, SR, q) * (1 + 0.04 * prog(k));
        const mid = (k.cue('a') + k.cue('b')) / 2 + 0.2;
        const w2 = k.at(mid, 0.5), w3 = k.at('b', 0.5);
        const wA = [1 - w2, w2 * (1 - w3), w3];
        // ảnh thật: lần lượt từng ô (trước → đang mờ)
        star(k, 0, x, y, r, Math.max(wA[0] * (1 - q), q));
        star(k, 1, x, y, r, wA[1] * (1 - q));
        star(k, 2, x, y, r, wA[2] * (1 - q));
        // dải 4 ô nhỏ, ô đang xem viền vàng
        const tilesA = 1 - q;
        if (tilesA > 0) {
          const cur = w3 > 0.5 ? 2 : w2 > 0.5 ? 1 : 0;
          for (let i = 0; i < 4; i++) {
            const tx = 95 + 100 + i * 230, ty = 470, pi = k.at(k.cue('a', 0.1 + i * 0.12), 0.4) * tilesA;
            if (pi <= 0) continue;
            ctx.save(); ctx.globalAlpha *= pi; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(tx - 100, ty - 100, 200, 200, 14); ctx.fill(); ctx.restore();
            star(k, i, tx, ty, 72, pi);
            ctx.save(); ctx.globalAlpha *= pi; ctx.strokeStyle = i === cur ? P.gold : 'rgba(245,241,230,0.35)'; ctx.lineWidth = i === cur ? 7 : 3;
            ctx.beginPath(); ctx.roundRect(tx - 100, ty - 100, 200, 200, 14); ctx.stroke(); ctx.restore();
          }
          label(k, 'TRƯỚC', 195, 610, null, { size: 32, color: P.mute, p: k.at(k.cue('a', 0.3), 0.5) * tilesA });
          label(k, 'KHI MỜ ĐI', 540, 610, null, { size: 32, color: P.mute, p: k.at(k.cue('a', 0.5), 0.5) * tilesA });
          // khoanh nửa dưới
          const ph = k.at(k.cue('b', 0.3), 0.8) * tilesA;
          if (ph > 0) {
            ctx.save(); ctx.strokeStyle = P.orange; ctx.lineWidth = 7; ctx.setLineDash([18, 12]); ctx.lineCap = 'round';
            ctx.beginPath(); ctx.arc(x, y, r * 1.15, 0.12, 0.12 + (Math.PI - 0.24) * ph); ctx.stroke(); ctx.restore();
          }
          chip(k, 'ESO / M. MONTARGÈS ET AL.', 40, 335, { ...SRC, p: tilesA });
          ctx.save(); ctx.globalAlpha *= tilesA;
          bigNum(k, 'NỬA DƯỚI TỐI ĐI', W / 2, 1240, 'b', { size: 96, color: P.orange });
          ctx.restore();
        }
        // minh hoạ: bong bóng khí phụt ra (xuống trái)
        if (q > 0) {
          const g = k.at(k.cue('c', 0.4), 2.4, 'out'), d = SR * (0.7 + 0.6 * g);
          glow(k, SX, SY, SR, 0.3 * q);
          bubble(k, SX + Math.cos(BA) * d, SY + Math.sin(BA) * d, SR * 0.5 * g, 1, q);
          chip(k, 'MINH HOẠ', 40, 350, { ...MP, p: q });
          bigNum(k, 'BONG BÓNG KHÍ', W / 2, 1240, null, { size: 96, color: P.orange, p: k.at(k.cue('c', 1.6), 0.5) });
        }
        topLine(k, [['a', 'BỀ MẶT NGÔI SAO', P.cream, 96], ['c', 'TRƯỚC ĐÓ…', P.cream, 110]]);
      },
    },
    {
      say: '{a}Khí ấy nguội đi và đặc lại thành bụi, {b}thành một tấm màn che mất nửa ngôi sao. {c}Đến tháng tư, màn bụi tan, ngôi sao sáng trở lại. {d}Nó vẫn chưa nổ.',
      draw(k) {
        space(k, { n: 160, drift: 24 });
        const cool = k.at('a', 2.2, 'inOut'), cov = k.at('b', 1.3, 'inOut'), clr = k.at(k.cue('c', 0.5), 2.2, 'inOut');
        const r = SR * (1 + 0.04 * prog(k)), d = SR * 1.3;
        glow(k, SX, SY, r, 0.3 + 0.5 * clr);
        star(k, 0, SX, SY, r, 1 - clr); star(k, 3, SX, SY, r, clr);
        // bong bóng nguội, rồi loang ra phủ nửa dưới ngôi sao
        const bx = lerp(SX + Math.cos(BA) * d, SX, cov), by = lerp(SY + Math.sin(BA) * d, SY + 0.55 * SR, cov), bR = SR * 0.5 * (1 + 0.15 * cool + 0.9 * cov);
        bubble(k, bx, by, bR, 1 - cool, 1 - cov);
        bubbleDust(k, bx, by, bR, k.at(k.cue('a', 0.6), 1.8), 1 - cov);
        curtain(k, SX, SY, r, cov, clr);
        chip(k, 'MINH HOẠ', 40, 350, MP);
        topLine(k, [['a', 'KHÍ NGUỘI THÀNH BỤI', P.cream, 92], ['b', 'MÀN BỤI CHE NỬA SAO', P.gold, 92], ['c', 'THÁNG 4: BỤI TAN', P.cream, 100]]);
        bigNum(k, 'VẪN CHƯA NỔ', W / 2, 1240, 'd', { size: 110, color: P.gold });
      },
    },
    {
      say: '{a}Và đến giờ, người ta vẫn chưa hết thắc mắc…',
      tail: 0.2,
      draw(k) { thumb(k); },
    },
  ],
};
