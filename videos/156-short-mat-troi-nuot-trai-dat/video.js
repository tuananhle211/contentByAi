// Hạt Bụi Xanh · Short 2 của tập 154 (Khi Mặt Trời Chết). Vòng: Mặt Trời nuốt Trái Đất thật không → phình ~250 lần nhưng Trái Đất lại bị đẩy ra
// → ~5 tỷ năm: khổng lồ đỏ nuốt Thủy, Kim, vươn quá quỹ đạo hôm nay → mất ~⅓ khối lượng (đẩy ra) vs thủy triều + khí loãng (kéo vào)
// → tính toán 2008: kéo vào thắng, bị nuốt; chỉ là mô hình; thoát thì thành biển dung nham → vòng lại. Fact check: xem videos/154-khi-mat-troi-chet/video.js.
// Khung 1080×1920: nội dung trong y 150–1300 (phụ đề y≈1420). Khung đầu = thumbnail. 3D toàn khung (fov dọc), meta.gpu; hậu kỳ 'cosmos'.
import { P, space, bigNum, label, chip, thumbLine, thumbAsk } from '/channel/hat-bui-xanh.js';
import { three, toScreen } from '/engine/gl3d.js';
import { starSystemScene, starSystemUpdate, AU, earthTextures } from '/channel/hat-bui-xanh-3d.js';

const W = 1080, H = 1920;
const lerp = (a, b, p) => a + (b - a) * p;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const span = (k, t0, t1) => clamp01((k.t - t0) / Math.max(0.01, t1 - t0));   // tiến độ tuyến tính giữa hai mốc giây
const add = (a, b) => a.map((x, i) => x + b[i]);
const orb = (d, el, az) => [Math.sin(az) * d * Math.cos(el), d * Math.sin(el), Math.cos(az) * d * Math.cos(el)];
const rotY = (p, th) => { const c = Math.cos(th), s = Math.sin(th); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; }; // (1,0,0) → hướng hành tinh ở góc th
const MP = { bg: 'rgba(255,211,78,0.9)', size: 22 };
const DIR = '/videos/156-short-mat-troi-nuot-trai-dat/assets/';

// Hệ Mặt Trời 3D (Thủy, Kim, Trái Đất ảnh NASA; bán kính hành tinh phóng đại để thấy rõ trong khung dọc). Hoả bỏ để quỹ đạo 1,5 AU không lẫn.
const T = await earthTextures(DIR);
const EA = -0.8;   // góc Trái Đất trên quỹ đạo (phía trước-phải khi nhìn từ camera mặc định)
const PL = [
  { name: 'mercury', a: 0.39, r: 0.42, color: '#9C8F86', a0: 0.9 },
  { name: 'venus', a: 0.72, r: 0.62, color: '#E3C38B', a0: 2.3 },
  { name: 'earth', a: 1.0, r: 0.9, color: '#2E86DE', a0: EA },
];
const SYS = starSystemScene({ planets: PL, T, fov: 50 });
const STAR = starSystemScene({ planets: [], seed: 4, fov: 40 });   // chỉ ngôi sao (thumbnail, cảnh giằng co)
const sys = (k, o) => three(k, 'sys', SYS, starSystemUpdate(o), 0, 0, W, H, { exposure: 1.05 });
const star = (k, o) => three(k, 'star', STAR, starSystemUpdate(o), 0, 0, W, H, { exposure: 1.0 });

// Trái Đất ảnh thật cắt tròn, sáng về phía ngôi sao (dx, dy: hướng từ Trái Đất tới sao trên màn hình) + khí quyển xanh + viền đỏ cam phía sao.
function earthLit(k, x, y, r, dx, dy, heat = 0.5) {
  const { ctx } = k, R = r / 0.85, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  k.photo('trai-dat-that', x - R, y - R, 2 * R, 2 * R, { zoom: [1, 1], credit: false });
  const g = ctx.createLinearGradient(x - ux * r, y - uy * r, x + ux * r, y + uy * r);
  g.addColorStop(0, 'rgba(0,0,0,0.62)'); g.addColorStop(0.5, 'rgba(0,0,0,0.05)'); g.addColorStop(1, `rgba(255,90,30,${0.25 + 0.4 * heat})`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(150,205,255,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r + 2, 0, Math.PI * 2); ctx.stroke();
  const a = Math.atan2(uy, ux); ctx.strokeStyle = 'rgba(255,140,70,0.95)'; ctx.lineWidth = 7; ctx.shadowColor = '#FF6A1A'; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.arc(x, y, r + 4, a - 1.15, a + 1.15); ctx.stroke(); ctx.restore();
}
// Mũi tên 2D vẽ dần (p 0..1) từ (x1, y1) tới (x2, y2).
function arrow(k, x1, y1, x2, y2, color, p = 1, w = 12) {
  if (p <= 0.01) return;
  const { ctx } = k, x = lerp(x1, x2, p), y = lerp(y1, y2, p), a = Math.atan2(y - y1, x - x1), h = w * 2.6;
  ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x - Math.cos(a) * h * 0.8, y - Math.sin(a) * h * 0.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(a - 0.5) * h, y - Math.sin(a - 0.5) * h); ctx.lineTo(x - Math.cos(a + 0.5) * h, y - Math.sin(a + 0.5) * h); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// Vòng quỹ đạo nét đứt (bán kính aAU) chiếu từ cảnh 3D lên màn hình.
function ring(k, st, aAU, color, alpha) {
  if (alpha <= 0.01) return;
  const { ctx } = k; ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.setLineDash([16, 12]); ctx.beginPath();
  for (let i = 0; i <= 120; i++) { const t = i / 120 * Math.PI * 2; const [x, y] = toScreen(st, [Math.cos(t) * aAU * AU, 0, -Math.sin(t) * aAU * AU], 0, 0, W, H); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
}
// Chớp sáng khi hành tinh chìm vào sao.
function flash(k, x, y, r, a) {
  if (a <= 0.01) return;
  const g = k.ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(255,225,160,${a})`); g.addColorStop(0.4, `rgba(255,120,40,${0.6 * a})`); g.addColorStop(1, 'rgba(255,80,20,0)');
  k.ctx.fillStyle = g; k.ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// Nhãn tên hành tinh bám theo vị trí 3D.
function tag(k, st, name, s, a, dy = -70) {
  if (a <= 0.01) return;
  const [x, y] = toScreen(st, st.planets[name], 0, 0, W, H);
  label(k, s, Math.max(130, Math.min(W - 130, x)), y + dy, null, { size: 36, p: a });
}

function thumb(k) {
  space(k, { n: 60, drift: 8 });
  // Sao khổng lồ đỏ: tâm màn hình ≈ (430, 1158), bán kính ≈ 555 px (camera ở z = 48).
  // Trong video sao khẽ áp sát Trái Đất (camera tiến 1,6 → 0, Trái Đất trôi 8 px vào); thumbnail (at = 1) đúng vị trí đích.
  const q = 1 - k.at(0, 4, 'linear');
  star(k, { sunR: 1.0, hot: 0, glow: 0.5, cam: [2.0, 3.6, 48 + 1.6 * q], look: [2.0, 3.6, 0] });
  earthLit(k, 791 + 0.53 * 8 * q, 581 - 0.85 * 8 * q, 115, -361, 577, 0.7);   // sát mép trên-phải, cách vành sao ~10 px
  thumbLine(k, 'MẶT TRỜI NUỐT', W / 2, 235, 104);
  thumbAsk(k, 'TRÁI ĐẤT THẬT KHÔNG?', W / 2, 372, 74, P.gold);
}

export default {
  meta: {
    title: 'Mặt Trời Sẽ Nuốt Trái Đất Thật Không? ☀️ #shorts',
    description: 'Khoảng 5 tỷ năm nữa, Mặt Trời sẽ phình thành một sao khổng lồ đỏ, nuốt Sao Thủy rồi Sao Kim. Nhưng cùng lúc đó, Trái Đất lại bị đẩy ra xa. Vậy cuối cùng, Trái Đất có thoát được không?',
    tags: ['mặt trời chết', 'sao khổng lồ đỏ', 'mặt trời nuốt trái đất', 'tương lai trái đất', 'vũ trụ', 'khoa học', 'shorts', 'hạt bụi xanh'],
    hashtags: ['shorts', 'mattroi', 'vutru', 'hatbuixanh'],
    categoryId: '28', lang: 'vi', format: 'short', captions: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1, omniSteps: 32,
    lead: 0.15, tail: 0.4, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.35, paper: P.space,
    gpu: true, post: 'cosmos',
    related: '154-khi-mat-troi-chet', // YouTube Studio → Video liên quan
  },
  thumbnail: thumb,
  scenes: [
    { say: '{a}Mặt Trời sẽ nuốt Trái Đất thật không?', draw(k) { thumb(k); chip(k, 'MÔ PHỎNG', 40, 1320, MP); } },
    {
      say: '{a}Nó sẽ phình to gấp khoảng 250 lần. {b}Nhưng điều lạ là, cùng lúc đó, Trái Đất lại bị đẩy ra xa.',
      draw(k) {
        space(k, { n: 60, drift: 10 });
        const u = span(k, k.cue('a', 0.2), k.cue('b', 2.6)), g = 1 - Math.pow(1 - u, 1.6);   // phình: chấm sáng → khổng lồ đỏ
        const sunR = 0.0047 * Math.pow(250, g), push = k.at('b', 2.6, 'inOut');            // bán kính 0,0047 → ~1,17 AU; quỹ đạo 1 → 1,5 AU
        const look0 = [6, 0, 8];
        const st = sys(k, { sunR, hot: 1 - g, glow: 1, speed: 0, show: { mercury: 0, venus: 0 }, a: { earth: 1 + 0.5 * push }, orbits: 0.8,
          cam: rotY(add(look0, orb(58, 0.6, -0.03 + 0.008 * k.t)), EA), look: rotY(look0, EA) });
        ring(k, st, 1.0, P.cream, 0.55 * k.at('b', 0.6));
        const [x0, y0] = toScreen(st, rotY([AU, 0, 0], EA), 0, 0, W, H), [ex, ey] = toScreen(st, st.planets.earth, 0, 0, W, H);
        arrow(k, x0, y0 + 62, Math.max(x0 + 40, ex + 40), ey + 62, '#4FC3F7', k.at('b', 0.6) * clamp01(push * 6), 10);
        const [sx, sy] = toScreen(st, [0, 0, 0], 0, 0, W, H);
        label(k, 'MẶT TRỜI HÔM NAY', sx, sy + 60, null, { size: 36, p: k.at(0.1, 0.5) * (1 - k.at(k.cue('a', 1.4), 0.8)) });
        tag(k, st, 'earth', 'TRÁI ĐẤT', k.at(0.1, 0.5));
        bigNum(k, '~250 LẦN', W / 2, 250, 'a', { size: 130, color: P.gold });
        bigNum(k, 'TRÁI ĐẤT BỊ ĐẨY RA XA', W / 2, 1240, 'b', { size: 64, color: P.cream });
        chip(k, 'MÔ PHỎNG · KHÔNG THEO TỈ LỆ', 40, 1320, MP);
      },
    },
    {
      say: '{a}Khoảng 5 tỷ năm nữa, Mặt Trời cạn hydro ở lõi và phình thành một sao khổng lồ đỏ. {b}Sao Thủy, rồi Sao Kim bị nuốt. {c}Lớp ngoài của nó vươn xa hơn cả quỹ đạo Trái Đất hôm nay.',
      draw(k) {
        space(k, { n: 60, drift: 10 });
        const pA = smooth(span(k, k.cue('a', 0.3), k.cue('b'))), pB = span(k, k.cue('b'), k.cue('b', 2.0)), pC = smooth(span(k, k.cue('c'), k.cue('c', 3.0)));
        const sunR = 0.05 + 0.25 * pA + 0.5 * pB + 0.37 * pC;   // nuốt Thủy (~0,38 AU) rồi Kim (~0,71 AU), cuối cùng ~1,17 AU > quỹ đạo 1 AU
        const d = 40 + 8 * smooth(pB) + 14 * pC, ly = -4.5 - 0.5 * pB - 1.5 * pC, look = [0, ly, 0];
        const st = sys(k, { sunR, hot: 1 - 0.9 * pA - 0.1 * pB, glow: 1, speed: 0, a: { earth: 1 + 0.5 * pC }, orbits: 1,
          cam: add(look, orb(d, 0.85, -0.04 + 0.008 * k.t)), look });
        ring(k, st, 1.0, P.gold, 0.8 * k.at('c', 0.6));
        for (const [n, s] of [['mercury', 'SAO THỦY'], ['venus', 'SAO KIM']]) {
          const p = PL.find((q) => q.name === n), thr = p.a - p.r * 0.2 / AU;   // starSystemUpdate ẩn hành tinh khi sunR vượt ngưỡng này
          tag(k, st, n, s, k.at('a', 0.6) * clamp01((thr - sunR) / 0.03), -55);
          const [x, y] = toScreen(st, st.planets[n], 0, 0, W, H);
          flash(k, x, y, 110, sunR >= thr ? clamp01(1 - (sunR - thr) / 0.08) : 0);
        }
        tag(k, st, 'earth', 'TRÁI ĐẤT', k.at('a', 0.6), -80);
        bigNum(k, '~5 TỶ NĂM NỮA', W / 2, 240, 'a', { size: 96, color: P.cream });
        bigNum(k, 'SAO KHỔNG LỒ ĐỎ', W / 2, 1240, null, { size: 70, color: P.orange, p: k.at(k.cue('b', -1.6), 0.5) * (1 - k.at('c', 0.4)) });
        label(k, 'QUỸ ĐẠO TRÁI ĐẤT HÔM NAY', W / 2, 1240, 'c', { size: 50, color: P.gold });
        chip(k, 'MÔ PHỎNG · KHÔNG THEO TỈ LỆ', 40, 1320, MP);
      },
    },
    {
      say: '{a}Nhưng Mặt Trời cũng thổi bay khoảng một phần ba khối lượng của nó. {b}Lực hấp dẫn yếu đi, quỹ đạo Trái Đất nở ra. {c}Ngược lại, lực thủy triều và lớp khí loãng quanh Mặt Trời lại kéo Trái Đất vào trong.',
      draw(k) {
        space(k, { n: 60, drift: 10 });
        const { ctx } = k, SX = 540, SY = 1828, SR = 842;   // vành sao trên màn hình (camera dưới): đỉnh vành y≈986
        star(k, { sunR: 1.0, hot: 0, glow: 0.6 + 0.3 * k.at('c', 1.2), cam: [0, 10.3, 31.6], look: [0, 10.3, 0] });
        // lớp khí loãng quanh sao (hiện ở {c})
        const gas = k.at('c', 1.2);
        if (gas > 0.01) {
          const g = ctx.createRadialGradient(SX, SY, SR, SX, SY, SR + 460);
          g.addColorStop(0, 'rgba(255,110,50,0)'); g.addColorStop(0.02, `rgba(255,110,50,${0.3 * gas})`); g.addColorStop(1, 'rgba(255,90,40,0)');
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        }
        // khí bị thổi bay khỏi sao (mất khối lượng)
        const wind = k.at('a', 1) * (1 - 0.6 * k.at('c', 1));
        for (let i = 0; i < 120; i++) {
          const th = -Math.PI / 2 + (k.rand(i) - 0.5) * 1.5, L = 1100, s = (k.t * (90 + 70 * k.rand(i + 50)) + k.rand(i + 99) * L) % L;
          k.dot(SX + Math.cos(th) * (SR + s), SY + Math.sin(th) * (SR + s), 2 + 3 * k.rand(i + 7), i % 3 ? '#FF8A4C' : '#FFC27A', wind * 0.75 * (1 - s / L));
        }
        // giằng co: {b} đẩy ra, {c} kéo vào
        const y0 = 690, yE = y0 - 50 * k.at('b', 2.2, 'inOut') + 75 * k.at('c', 3.2, 'inOut') + 5 * Math.sin(k.t * 7) * k.at('c', 1);
        ctx.save(); ctx.setLineDash([16, 12]); ctx.lineWidth = 4;
        ctx.strokeStyle = `rgba(245,241,230,${0.25 * k.at('b', 0.6)})`; ctx.beginPath(); ctx.arc(SX, SY, SY - y0, -Math.PI / 2 - 0.55, -Math.PI / 2 + 0.55); ctx.stroke();
        ctx.strokeStyle = 'rgba(245,241,230,0.5)'; ctx.beginPath(); ctx.arc(SX, SY, SY - yE, -Math.PI / 2 - 0.55, -Math.PI / 2 + 0.55); ctx.stroke(); ctx.restore();
        earthLit(k, 540, yE, 110, 0, 1, 0.5 + 0.3 * gas);
        arrow(k, 540, yE - 130, 540, yE - 290, '#4FC3F7', k.at('b', 0.7));
        label(k, 'ĐẨY RA', 590, yE - 215, 'b', { size: 44, color: '#4FC3F7', align: 'left' });
        arrow(k, 540, yE + 130, 540, yE + 285, P.red, k.at('c', 0.7));
        label(k, 'KÉO VÀO', 590, yE + 205, 'c', { size: 44, color: '#FF7B6B', align: 'left' });
        bigNum(k, 'MẤT ⅓ KHỐI LƯỢNG', W / 2, 240, null, { size: 80, color: P.cream, p: k.at(k.cue('a', 1.4), 0.5) });
        bigNum(k, 'THỦY TRIỀU + KHÍ CẢN', W / 2, 1240, 'c', { size: 66, color: P.cream });
        chip(k, 'MÔ PHỎNG', 40, 1320, MP);
      },
    },
    {
      say: '{a}Một tính toán năm 2008 cho rằng lực kéo vào thắng, và Trái Đất bị nuốt. {b}Nhưng đó là mô hình, chưa ai chắc. {c}Mà dù có thoát, bề mặt Trái Đất cũng đã thành biển dung nham.',
      draw(k) {
        space(k, { n: 60, drift: 10 });
        if (k.t < k.cue('c')) {
          // Trái Đất xoắn dần vào trong rồi chìm vào sao; camera quay theo Trái Đất (sao nền trôi = đang bay trên quỹ đạo)
          const SP = 0.25, t0 = k.cue('a', 0.8), t1 = k.cue('a', 4.6), u = span(k, t0, t1), aE = 1.5 - 0.4 * u * u;
          const thr = 1.17 + 0.9 * 0.2 / AU, tSw = t0 + Math.sqrt((1.5 - thr) / 0.4) * (t1 - t0);   // lúc bị nuốt
          const th = EA + k.gt * SP * 0.35, look0 = [9, 0, 6];
          const st = sys(k, { sunR: 1.17, hot: 0, glow: 0.9, speed: SP, show: { mercury: 0, venus: 0 }, a: { earth: aE }, orbits: 0.5,
            cam: rotY(add(look0, orb(40, 0.6, -0.02 + 0.006 * k.t)), th), look: rotY(look0, th) });
          const [ex, ey] = toScreen(st, st.planets.earth, 0, 0, W, H);
          tag(k, st, 'earth', 'TRÁI ĐẤT', k.at(0.1, 0.5) * clamp01((aE - thr) / 0.04));
          flash(k, ex, ey, 140, k.t >= tSw ? clamp01(1 - (k.t - tSw) / 0.8) : 0);
          bigNum(k, 'LỰC KÉO VÀO THẮNG', W / 2, 240, null, { size: 80, color: P.cream, p: k.at(k.cue('a', 1.6), 0.5) });
          bigNum(k, 'TRÁI ĐẤT BỊ NUỐT', W / 2, 1240, null, { size: 80, color: P.cream, p: k.at(tSw + 0.1, 0.5) });
          const cw = 34 * 1.2 + 541;   // bề rộng chip (đo chữ 541 px ở cỡ 34)
          chip(k, 'MÔ HÌNH 2008 · CHƯA AI CHẮC', W / 2 - cw / 2, 380, { bg: P.gold, size: 34, p: k.at('b', 0.4) });
        } else {
          // Nếu thoát (quỹ đạo ~1,5 AU): cận cảnh bề mặt hoá dung nham dưới sao khổng lồ đỏ
          const off = rotY([2.4, 3.2, 4.2], 0.04 * (k.t - k.cue('c'))), look0 = [15, -0.6, 0];
          sys(k, { sunR: 1.17, hot: 0, glow: 0.7, speed: 0, show: { mercury: 0, venus: 0 }, a: { earth: 1.5 }, orbits: 0,
            burn: { earth: k.at(k.cue('c', 0.3), 2.4, 'inOut') }, cam: rotY(add([15, 0, 0], off), EA), look: rotY(look0, EA) });
          bigNum(k, 'DÙ CÓ THOÁT…', W / 2, 240, 'c', { size: 90, color: P.cream });
          bigNum(k, 'BIỂN DUNG NHAM', W / 2, 1240, null, { size: 100, color: P.orange, p: k.at(k.cue('c', 1.5), 0.5) });
        }
        chip(k, 'MÔ PHỎNG', 40, 1320, MP);
      },
    },
    {
      say: '{a}Nên đến hôm nay, các nhà khoa học vẫn còn tranh luận…',
      tail: 0.2,
      draw(k) { thumb(k); chip(k, 'MÔ PHỎNG', 40, 1320, MP); },
    },
  ],
};
