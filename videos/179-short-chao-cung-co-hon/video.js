// Nhân Gian Chưa Kể · Short 1 của tập 178 (Cúng Cô Hồn): "Thằng bé ăn cháo cô hồn". Theo skill hook-20-giay mục 2 + 5 (mẫu 171, 173).
// Khung 0 = thằng bé áo nâu ngồi dưới gầm mâm cúng, hai tay bưng bát cháo húp, hai đứa trẻ hai bên đang giật đồ cúng;
// chữ hiện ngay (cue -1), câu hỏi to ở giây 3.
// Mạch: thằng bé lạ ăn hết bát cháo cúng (tình tiết mạnh nhất, câu đầu) → niềm tin "cháo cúng cô hồn, người sống không ai được ăn"
// → hương tàn, lũ trẻ ùa vào giật, riêng nó không giật gì → đứa lạ, vai áo vá vải kẻ ô xanh → húp sạch, lũ trẻ dạt ra
// → bà mang ra cái bát sành mười năm không cho ai đụng, múc đầy cháo nóng → nó đặt thìa ngang miệng bát, gọi bà "Chị ơi…"
// → câu cuối vòng về câu đầu: "Bà tôi năm ấy sáu mươi tuổi. Vậy nó là ai?". 10 giây đầu không tên, địa danh, năm.
// KHÔNG lộ nạn đói Ất Dậu, chuyện bà ăn mất bát cháo của em, tên Tí. Dữ kiện chỉ lấy từ lời 178 + Sổ dữ kiện (kich-ban.md).
// Không vẽ ma: thằng bé là đứa trẻ bình thường (beAoNau), không trong suốt. Không cảnh cuối: meta.related.
import { AMBER, COLD, PAPER, shade, vframe, vline } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { BA, TOI_8, KID_A, KID_B, KID_C, ch, zoom, beAoNau, batSanh, batTrang, mamCung, ngo, NGO, tayCan, P } from '/videos/178-cung-co-hon-bat-chao-du/chung.js';

const TAU = Math.PI * 2;
const L1 = 230, L2 = 360;               // hai dòng chữ lớn (skill hook-20-giay mục 5)
const clamp = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (u) => u * u * (3 - 2 * u);
const after = (k, c, off = 0) => k.t > k.cue(c, off);
// Chữ lớn khung dọc, tự co cỡ cho vừa MỘT hàng ≤ 950px (đo thật: Be Vietnam Pro đậm chữ hoa + viền ≈ 0,67·cỡ mỗi ký tự).
const vl = (k, text, y, cue, color = PAPER, max = 110) => vline(k, text, y, cue, { size: Math.min(max, Math.floor(950 / (0.67 * [...text].length))), color });
// Cắt cảnh ngang 1920×1080 vào khung dọc (vframe tự lấp kín 9:16) + đẩy máy quay chậm trong cảnh con [t0, t1] (chống đứng hình).
// o.z phóng thêm · o.amt mức đẩy · o.x1 / o.y1 lia tới · o.s cỡ dải (1.15 → thấy ~940px bề ngang thế giới).
function cam(k, cx, cy, fn, o = {}) {
  const t0 = o.t0 ?? 0, t1 = o.t1 ?? k.d, u = clamp((k.t - t0) / Math.max(0.8, t1 - t0));
  const x = o.x1 == null ? cx : lerp(cx, o.x1, ease(u)), y = o.y1 == null ? cy : lerp(cy, o.y1, ease(u));
  vframe(k, x, () => zoom(k, x, y, (o.z ?? 1) * (1 + (o.amt ?? 0.07) * u), fn), { s: o.s ?? 1.15, y0: o.y0 ?? 150 });
}
// Ánh chiều oi, trời đầy mây (ngoài ngõ).
const chieu = (k, a = 0.5, x = 960, y = 700, r = 600) => shade(k, Math.max(a, 0.5), [{ x, y, r, warm: 0.4 }], { vig: 0 });

// ---------- thằng bé áo nâu ngồi xổm ----------
// beAoNau (chung.js 178) + bàn chân trần ló ra (doll ngồi không vẽ chân) + bát cầm tay. Đứa trẻ bình thường, không hiệu ứng.
// o.bowl: { kind 'trang'|'sanh', at 'mouth' (hai tay bưng húp) | 'lap' (ôm trong lòng) | 'chest' (tay xa bưng, tay gần đưa thìa), chao, sach, thia, hot }
// o.spoon 0..1 (at 'chest': 0 = thìa trong bát, 1 = kề miệng). o khác như doll (view, flip, face, look, tilt, talk…).
// Doll trẻ: R 22, body 40 → cao 83.8 đơn vị; vai y −34; ngồi tụt 12.8 (toạ độ doll tính trong khung đã tụt).
const KID = 83.8, SH = -34, CUT = 12.8, TI_SKIN = '#a87a54';
function be(k, x, y, h, o = {}) {
  const { ctx } = k, ph = o.phase ?? 1.3, dir = o.flip ? -1 : 1, s = h / KID, side = o.view === 'side';
  const bob = Math.sin((k.gt ?? 0) * 1.7 + ph) * 0.35;
  const W = (ux, uy) => [x + dir * s * ux, y + s * (uy + CUT + bob)];       // toạ độ doll → thế giới
  const U = (wx, wy) => [(wx - x) / (dir * s), (wy - y) / s - CUT - bob];    // thế giới → toạ độ doll
  const b = o.bowl, bs = (b?.s ?? 0.62) * h / 230;                           // cỡ bát (batTrang/batSanh: rộng ~128·bs)
  const near = (hx, hy) => [[(hx - 1) * 0.55, (hy - SH) * 0.45 + 8], [hx - 1, hy - SH]];                 // tay gần: vai (1, −34)
  const far = (hx, hy) => [[((hx + 3) / 0.8) * 0.55, (hy - SH) * 0.45 + 8], [(hx + 3) / 0.8, hy - SH]];  // tay xa: vai (−1, −34), ×0.8 − 2
  let arms = o.arms ?? 'down', foot = null, rot = 0, blobs = [], spoon = null;
  if (b && b.at === 'mouth' && side) {
    // húp: mép bát gần kề môi, bát nghiêng về phía mặt; hai tay đỡ thân bát
    rot = -0.6 + 0.05 * Math.sin((k.gt ?? 0) * 2.1);
    const c = Math.cos(rot), sn = Math.sin(rot), [mx, my] = W(17.5, -45);
    const rim = [mx + dir * 0.78 * 62 * bs * c, my + 0.78 * 62 * bs * sn];   // tâm miệng bát: mép gần chạm môi
    foot = [rim[0] - dir * 60 * bs * sn, rim[1] + 60 * bs * c];
    const loc = (lx, ly) => [foot[0] + dir * bs * (lx * c - ly * sn), foot[1] + bs * (lx * sn + ly * c)];
    const hn = U(...loc(-8, -22)), hf = U(...loc(34, -28));
    arms = { r: near(...hn), l: far(...hf) }; blobs = [hn];
  } else if (b && b.at === 'lap') {
    if (side) { arms = { r: near(13, -15), l: far(14, -15) }; blobs = [[13, -15]]; foot = W(14, -15 + 22 * bs / s); }
    else { arms = { r: [[4, 14], [-2, 20]], l: [[4, 14], [-2, 20]] }; blobs = [[-8.9, -14], [8.9, -14]]; foot = W(0, -14 + 22 * bs / s); }
  } else if (b && b.at === 'chest' && side) {
    const sp = clamp(o.spoon ?? 0.5), bh = [10, -26];
    foot = W(bh[0] + 1, bh[1] + 20 * bs / s);
    const tip = [lerp(bh[0] + 1, 17.5, sp), lerp(bh[1] - 22 * bs / s, -45, sp)], hd = [tip[0] + 4, tip[1] + 6];
    arms = { r: near(...hd), l: far(...bh) }; spoon = [W(...hd), W(...tip)];
  }
  beAoNau(k, x, y, h, { action: 'sit', face: 'calm', ...o, arms, phase: ph });
  // bàn chân trần (ngồi xổm)
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  for (const fx of side ? [5.5, 9.5] : [-5.2, 5.2]) P(ctx, TI_SKIN, 1.1, () => ctx.ellipse(fx, -1.7, side ? 5.6 : 4.4, 2.5, 0, 0, TAU));
  ctx.restore();
  if (foot) {
    const bowl = (bx, by) => (b.kind === 'sanh' ? batSanh : batTrang)(k, bx, by, bs, { chao: b.chao ?? 0, sach: b.sach, thia: b.thia, hot: b.hot });
    if (rot) k.group({ x: foot[0], y: foot[1], r: dir * rot }, () => bowl(0, 0)); else bowl(foot[0], foot[1]);
    for (const hb of blobs) { const [hx, hy] = W(...hb); P(ctx, TI_SKIN, 1.15 * s, () => ctx.arc(hx, hy, 3.35 * s, 0, TAU)); }
  }
  if (spoon) { // thìa nhôm: cán từ tay tới đầu thìa
    const [[hx, hy], [tx, ty]] = spoon, a = Math.atan2(ty - hy, tx - hx), L = Math.hypot(tx - hx, ty - hy);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(a);
    P(ctx, '#c4cad0', 2, () => ctx.roundRect(-4, -2.6, L - 6, 5.2, 2.6));
    P(ctx, '#d6dce0', 2, () => ctx.ellipse(L - 4, 0, 9, 5.5, 0, 0, TAU));
    ctx.restore();
    const [hx2, hy2] = spoon[0]; P(ctx, TI_SKIN, 1.15 * s, () => ctx.arc(hx2, hy2, 3.35 * s, 0, TAU));
  }
  return { W, s };
}

// ---------- đạo cụ nhỏ ----------
// Gói bánh in giấy đỏ trong tay trẻ.
function banhIn(k, x, y, s = 1, r = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  P(ctx, '#c8382a', 2.5, () => ctx.roundRect(-14, -20, 28, 40, 4)); ctx.fillStyle = '#f0d070'; ctx.fillRect(-10, -6, 20, 7);
  ctx.restore();
}
// Đứa trẻ vừa giật được đồ cúng: nhìn nghiêng, ôm gói bánh in trước ngực, nhún nhảy (đầu búp bê to che mất tay giơ cao,
// nên tay để trước ngực, dưới cằm). Doll trẻ: vai (1, −34), cao 83.8 đơn vị.
function treGiat(k, x, y, h, p, o = {}) {
  const dir = o.flip ? -1 : 1, s = h / KID, j = Math.abs(Math.sin((k.gt ?? 0) * 5 + (o.phase ?? 0))) * 8;
  ch(k, x, y - j, h, { ...p, view: 'side', flip: o.flip, face: o.face ?? 'happy', phase: o.phase ?? 0.9, lean: o.lean ?? 4,
    arms: { r: [[7, 9], [12, 6]], l: [[6, 10], [(12 + 4) / 0.8, 7]] } });
  banhIn(k, x + dir * s * 14, y - j + s * (SH + 6) + 4, 0.06 * s * 5, dir * 0.25);
}

// ---------- cảnh dựng sẵn ----------
// Đầu ngõ chiều rằm tháng Bảy: mâm cúng cô hồn (to, s 1.9: mặt bàn y 676, chân bàn x 695 / 1238), thằng bé dưới gầm mâm.
// o.giat 0..1 · o.huong 0..1 · o.chao bát cháo cúng còn trên mâm · o.tre (hai đứa trẻ hai bên giật) · o.be {…} thằng bé.
const MAM = { x: 980, y: 900, s: 1.9 };
function gamMam(k, o = {}) {
  ngo(k, { time: 'chieu' });
  mamCung(k, MAM.x, MAM.y, MAM.s, { huong: o.huong ?? 1, giat: o.giat ?? 0, chao: o.chao ?? 0 });
  if (o.tre) {
    treGiat(k, 735, 905, 255, KID_A, { phase: 0.4 });
    treGiat(k, 1262, 905, 250, KID_B, { flip: true, phase: 2.1 });
  }
  if (o.be !== false) be(k, o.bx ?? 1000, 902, 230, { view: 'side', face: 'calm', ...(o.be ?? {}), bowl: { kind: 'trang', at: 'mouth', chao: 0.5, s: 0.75, ...(o.be?.bowl ?? {}) } });
}

// Cận mặt (theo mat() tập 142/172): nền ngõ phóng to (nhoè), người cỡ lớn. p = preset, o: { x, y (mặt), z, face, view, flip, tilt, look, talk, tears }.
function canMat(k, p, o = {}) {
  ngo(k, { time: 'chieu' });
  const x = o.x ?? 960, h = o.h ?? 340;
  ch(k, x, 905, h, { ...p, view: o.view ?? 'front', flip: o.flip, arms: o.arms ?? 'down', face: o.face ?? 'calm', tilt: o.tilt ?? 0, look: o.look ?? 0, talk: o.talk ?? 0, tears: o.tears ?? 0, phase: o.phase ?? 0.8 });
}

function thumb(k) {
  vframe(k, 1000, () => zoom(k, 1000, 790, 1.5, () => { gamMam(k, { tre: true, giat: 0.6 }); chieu(k, 0.44, 1000, 760); }));
  vl(k, 'ĂN CHÁO CÚNG CÔ HỒN', 250, 0, AMBER, 80);
  vl(k, 'RỒI GỌI BÀ TÔI', 410, 0, PAPER, 96);
  vl(k, 'LÀ CHỊ?', 560, 0, COLD, 130);
}
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Thằng bé ăn bát cháo cúng cô hồn, rồi gọi bà tôi là chị… #shorts',
    description: 'Các cụ bảo, cháo cúng cô hồn thì người sống không ai được ăn. Rằm tháng Bảy năm tôi tám tuổi, một thằng bé lạ ngồi dưới gầm mâm cúng, húp sạch bát cháo, rồi ngẩng lên gọi bà ngoại tôi: chị ơi. Bà tôi năm ấy sáu mươi tuổi.\n\nBản đầy đủ: Cúng Cô Hồn | Năm Nào Bà Tôi Cũng Nấu Dư Một Bát Cháo, trên kênh Nhân Gian Chưa Kể.',
    footer: '📖 Truyện hư cấu dựa trên tục cúng cô hồn rằm tháng Bảy. Tên người, địa danh và tình tiết đều hư cấu.\n🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.',
    links: [['▶ Bản đầy đủ: Cúng Cô Hồn', '178-cung-co-hon-bat-chao-du']],
    tags: ['cúng cô hồn', 'cháo cúng cô hồn', 'cúng cô hồn rằm tháng 7', 'giựt cô hồn', 'rằm tháng bảy', 'truyện ma', 'chuyện tâm linh', 'chuyện bà ngoại', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'cungcohon'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '178-cung-co-hon-bat-chao-du',
  },
  thumbnail: thumb,
  scenes: [
    {
      // 0–7 giây: tình tiết mạnh nhất (câu đầu) → niềm tin ai cũng biết. Khung 0 = thằng bé húp cháo dưới gầm mâm, chữ hiện sẵn.
      say: '{a}Có một thằng bé lạ ăn hết bát cháo cúng cô hồn nhà tôi. {b}Các cụ bảo, cháo cúng cô hồn, người sống không ai được ăn.',
      sfx: [['wind', 0.05, 0.3], ['gong', ['b', 0.1], 0.3]],
      draw(k) {
        const tB = k.cue('b', 1.2);
        if (k.t < tB) {
          cam(k, 1000, 790, () => { gamMam(k, { tre: true, giat: 0.45 + 0.25 * clamp(k.t / 3) }); chieu(k, 0.44, 1000, 760); }, { z: 1.5, amt: 0.1, t1: tB });
          vl(k, 'ĂN CHÁO CÚNG CÔ HỒN', L1, -1, AMBER, 80);
          vl(k, 'NÓ LÀ AI?', L2, 3, COLD, 120);
          return;
        }
        // Niềm tin: bát cháo trắng trên mâm cúng, nhang đang cháy (trước lúc giật).
        cam(k, 960, 650, () => { gamMam(k, { be: false, huong: 0.25, chao: 1 }); chieu(k, 0.42); }, { z: 2.1, amt: 0.12, t0: tB, y1: 670 });
        vl(k, 'CHÁO CÚNG CÔ HỒN', L1, -1, AMBER, 100);
        vl(k, 'NGƯỜI SỐNG KHÔNG ĂN', L2, -1, COLD, 90);
      },
    },
    {
      // Hương tàn, lũ trẻ ùa vào giật → riêng nó ngồi dưới gầm mâm, không giật gì → gầy, chân đất, vai áo vá vải kẻ ô xanh.
      say: '{a}Hương tàn, lũ trẻ ùa vào giật bánh kẹo. {b}Riêng nó, trạc bảy, tám tuổi, ngồi dưới gầm mâm, không giật gì. {v}Gầy, chân đất, vai áo vá miếng vải kẻ ô xanh.',
      sfx: [['whoosh', 0.2, 0.3]],
      draw(k) {
        if (k.t < k.cue('b')) {
          // lũ trẻ chạy ùa vào mâm (tôi áo trắng ở giữa đám)
          const u = k.at(0.1, 1.6, 'out');
          cam(k, 1000, 720, () => {
            ngo(k, { time: 'chieu' });
            mamCung(k, MAM.x, MAM.y, MAM.s, { huong: 1, giat: 0.6 * k.at(1.3, 1.5), chao: 0 });
            be(k, 1000, 902, 230, { view: 'side', bowl: { kind: 'trang', at: 'lap', chao: 1 }, face: 'blank' });
            ch(k, lerp(470, 640, u), 905, 255, { ...KID_A, view: 'side', action: u < 1 ? 'walk' : 'stand', face: 'happy', arms: 'point', phase: 0.4, lean: 8 });
            ch(k, lerp(1520, 1340, u), 905, 250, { ...KID_C, view: 'side', flip: true, action: u < 1 ? 'walk' : 'stand', face: 'happy', arms: 'point', phase: 1.7, lean: 8 });
            ch(k, lerp(1610, 1440, u), 905, 250, { ...TOI_8, view: 'side', flip: true, action: u < 1 ? 'walk' : 'stand', face: 'happy', arms: 'point', phase: 2.6, lean: 6 });
            chieu(k, 0.42);
          }, { z: 1.05, amt: 0.08, t1: k.cue('b') });
          vl(k, 'HƯƠNG VỪA TÀN', L1, -1, AMBER, 100);
          vl(k, 'LŨ TRẺ ÙA VÀO GIẬT', L2, -1, PAPER, 90);
          return;
        }
        if (k.t < k.cue('v')) {
          // thằng bé nhìn thẳng, bát cháo ôm trong lòng, bánh kẹo rơi quanh chân mà không nhặt
          cam(k, 1000, 790, () => { gamMam(k, { giat: 0.75, be: false }); be(k, 1000, 902, 230, { view: 'front', face: 'blank', look: 0.2, bowl: { kind: 'trang', at: 'lap', chao: 1 } }); chieu(k, 0.42, 1000, 780, 600); }, { z: 2.0, amt: 0.1, t0: k.cue('b'), t1: k.cue('v') });
          vl(k, 'MỘT THẰNG BÉ LẠ', L1, -1, AMBER, 100);
          vl(k, 'KHÔNG GIẬT GÌ', L2, k.cue('b', 2.4), COLD, 100);
          return;
        }
        // cận vai áo nâu vá miếng vải kẻ ô xanh (vật chứng của tập dài, chưa giải thích)
        cam(k, 984, 806, () => { gamMam(k, { giat: 0.75, be: false }); be(k, 1000, 902, 230, { view: 'front', face: 'blank', look: -0.3, bowl: { kind: 'trang', at: 'lap', chao: 1 } }); chieu(k, 0.42, 1000, 760, 520); }, { z: 3.4, amt: 0.12, t0: k.cue('v'), x1: 976 });
        vl(k, 'VAI ÁO VÁ', L1, -1, AMBER, 110);
        vl(k, 'VẢI KẺ Ô XANH', L2, -1, COLD, 100);
      },
    },
    {
      // Đứa lạ, tôi chưa thấy bao giờ → húp sạch bát cháo cúng → lũ trẻ dạt ra, có đứa hét.
      say: '{a}Trẻ con trong ngõ, tôi biết mặt hết. {c}Đứa này thì chưa thấy bao giờ. {b}Nó húp sạch bát cháo cúng. Lũ trẻ dạt ra: {q}Nó ăn cháo cô hồn kìa!',
      sfx: [['stinger', 'q', 0.35]],
      draw(k) {
        if (k.t < k.cue('c')) {
          // tôi (áo phông trắng) cầm gói bánh in, đứng nhìn sang thằng bé dưới gầm mâm
          cam(k, 1180, 740, () => {
            gamMam(k, { giat: 0.75 });
            const i = ch(k, 1330, 905, 250, { ...TOI_8, view: 'side', flip: true, face: 'blank', arms: 'hold', phase: 2.2, look: -0.3 });
            banhIn(k, i.hand[0] + 4, i.hand[1] - 6, 1.1, 0.2);
            ch(k, 1470, 905, 255, { ...KID_C, view: 'side', flip: true, face: 'happy', arms: 'chest', phase: 0.3 });
            chieu(k, 0.42, 1180);
          }, { z: 1.25, amt: 0.08, t1: k.cue('c'), x1: 1150 });
          vl(k, 'TRẺ CON TRONG NGÕ', L1, -1, AMBER, 96);
          vl(k, 'TÔI BIẾT MẶT HẾT', L2, -1, PAPER, 96);
          return;
        }
        if (k.t < k.cue('b')) {
          // máy quay đẩy vào thằng bé dưới gầm mâm (nhìn từ chỗ tôi đứng)
          cam(k, 1010, 790, () => { gamMam(k, { giat: 0.75, be: { face: 'calm' } }); chieu(k, 0.42, 1000); }, { z: 1.9, amt: 0.14, t0: k.cue('c'), t1: k.cue('b') });
          vl(k, 'ĐỨA NÀY', L1, -1, AMBER, 110);
          vl(k, 'CHƯA THẤY BAO GIỜ', L2, -1, COLD, 96);
          return;
        }
        // húp sạch: bát cháo cúng trống trơn trong lòng; hai đứa trẻ lùi lại, một đứa chỉ tay hét
        const back = k.at('b', 1.2, 'out');
        cam(k, 1000, 740, () => {
          ngo(k, { time: 'chieu' });
          mamCung(k, MAM.x, MAM.y, MAM.s, { huong: 1, giat: 0.8, chao: 0 });
          be(k, 1000, 902, 230, { view: 'front', face: 'calm', bowl: { kind: 'trang', at: 'lap', sach: true } });
          ch(k, lerp(770, 710, back), 905, 255, { ...KID_A, view: 'side', face: after(k, 'q') ? 'shock' : 'fear', arms: after(k, 'q') ? 'point' : 'chest', talk: after(k, 'q') ? 0.8 : 0, phase: 0.4, lean: -4 * back });
          ch(k, lerp(1235, 1295, back), 905, 250, { ...KID_B, view: 'side', flip: true, face: 'fear', arms: 'cover', phase: 1.8, lean: -4 * back });
          chieu(k, 0.42, 1000);
        }, { z: 1.12, amt: 0.1, t0: k.cue('b') });
        vl(k, 'NÓ HÚP SẠCH', L1, -1, AMBER, 110);
        vl(k, '"NÓ ĂN CHÁO CÔ HỒN KÌA!"', L2, 'q', COLD, 76);
      },
    },
    {
      // Bà đi ra (tôi tưởng bà đuổi) → mang ra cái bát sành mười năm không cho ai đụng → múc đầy cháo nóng đặt trước mặt nó.
      say: '{a}Bà tôi đi ra. Tôi tưởng bà sẽ đuổi nó. {b}Bà mang ra cái bát sành mười năm không cho ai đụng, {c}múc đầy cháo nóng, đặt trước mặt nó.',
      sfx: [['creak', 0.15, 0.3]],
      draw(k) {
        if (k.t < k.cue('b')) {
          const u = k.at(0.1, 2.6, 'inOut');
          cam(k, 860, 720, () => {
            ngo(k, { time: 'chieu' });
            mamCung(k, MAM.x, MAM.y, MAM.s, { huong: 1, giat: 0.8, chao: 0 });
            be(k, 1000, 902, 230, { view: 'front', face: 'calm', bowl: { kind: 'trang', at: 'lap', sach: true } });
            ch(k, lerp(720, 860, u), 908, 320, { ...BA, view: 'side', action: u > 0 && u < 1 ? 'walk' : 'stand', face: 'blank', arms: 'down', phase: 0.6 });
            chieu(k, 0.42, 900);
          }, { z: 1.15, amt: 0.06, t1: k.cue('b'), x1: 930 });
          vl(k, 'BÀ TÔI ĐI RA', L1, -1, AMBER, 110);
          vl(k, 'TÔI TƯỞNG BÀ SẼ ĐUỔI', L2, -1, PAPER, 88);
          return;
        }
        if (k.t < k.cue('c')) {
          // cận hai bàn tay bà ôm cái bát sành mẻ miệng (men ngả vàng)
          cam(k, 960, 560, () => bayTay(k), { z: 1, amt: 0.08, t0: k.cue('b'), t1: k.cue('c') });
          vl(k, 'BÁT SÀNH MƯỜI NĂM', L1, -1, AMBER, 96);
          vl(k, 'KHÔNG CHO AI ĐỤNG', L2, -1, COLD, 96);
          return;
        }
        // bà ngồi xuống, đặt bát cháo nóng trước mặt thằng bé
        const d = k.at('c', 1.2, 'inOut');
        cam(k, 920, 790, () => {
          ngo(k, { time: 'chieu' });
          mamCung(k, MAM.x, MAM.y, MAM.s, { huong: 1, giat: 0.8, chao: 0 });
          be(k, 1000, 902, 230, { view: 'side', flip: true, face: 'calm', look: 0.4, arms: 'down' });
          // bà quỳ (old: vai ở (1, −42), quỳ tụt 13.4 đơn vị); hai tay bưng bát hạ dần xuống đất trước mặt thằng bé
          const s = 330 / 88, hx = lerp(15, 21, d), hy = lerp(2, 22, d), hand = [790 + s * (1 + hx), 906 + s * (13.4 - 42 + hy)];
          ch(k, 790, 906, 330, { ...BA, view: 'side', action: 'kneel', face: 'blank', phase: 0.6, arms: { r: [[hx * 0.45, hy * 0.4 + 10], [hx, hy]], l: [[(hx + 10) / 0.8 * 0.45, hy * 0.4 + 10], [(hx + 10) / 0.8, hy]] } });
          batSanh(k, hand[0] + 16, Math.min(902, hand[1] + 16), 0.62, { chao: 1, hot: 1 });
          P(k.ctx, BA.skin, 1.15 * s, () => k.ctx.arc(hand[0], hand[1], 3.6 * s, 0, TAU));
          chieu(k, 0.42, 920);
        }, { z: 1.7, amt: 0.08, t0: k.cue('c') });
        vl(k, 'MÚC ĐẦY CHÁO NÓNG', L1, -1, AMBER, 96);
        vl(k, 'ĐẶT TRƯỚC MẶT NÓ', L2, -1, PAPER, 96);
      },
    },
    {
      // Nó ăn chậm, thổi từng thìa → đặt thìa ngang miệng bát → ngẩng lên nhìn bà, giọng quê đặc của bà: "Chị ơi…"
      say: '{a}Nó ăn chậm, thổi từng thìa. {t}Ăn hết, nó đặt cái thìa ngang miệng bát, {b}ngẩng lên nhìn bà, nói bằng giọng quê đặc sệt của bà tôi: {q}Chị ơi…',
      sfx: [['heartbeat', 'q', 0.4], ['wind', ['q', 0.6], 0.3]],
      draw(k) {
        if (k.t < k.cue('t')) {
          const sp = 0.5 + 0.5 * Math.sin(k.t * 2.4 - 1.2);
          cam(k, 1000, 760, () => {
            gamMam(k, { giat: 0.8, be: false });
            be(k, 1000, 902, 230, { view: 'side', face: 'calm', spoon: sp, bowl: { kind: 'sanh', at: 'chest', chao: lerp(1, 0.3, clamp(k.t / Math.max(1, k.cue('t')))), hot: 1 } });
            chieu(k, 0.42, 1000);
          }, { z: 2.0, amt: 0.1, t1: k.cue('t') });
          vl(k, 'NÓ ĂN CHẬM', L1, -1, AMBER, 110);
          vl(k, 'THỔI TỪNG THÌA', L2, -1, PAPER, 100);
          return;
        }
        if (k.t < k.cue('b')) {
          // cận: bát sành sạch trơn đặt dưới đất, cái thìa nằm ngang miệng bát
          cam(k, 960, 600, () => batDat(k), { z: 1, amt: 0.1, t0: k.cue('t'), t1: k.cue('b') });
          vl(k, 'ĐẶT THÌA NGANG', L1, -1, AMBER, 110);
          vl(k, 'MIỆNG BÁT', L2, -1, COLD, 110);
          return;
        }
        // ngẩng lên nhìn bà: "Chị ơi…"
        const q = after(k, 'q'), tk = q && !after(k, 'q', 1.4) ? 0.7 : 0;
        cam(k, 930, 740, () => {
          ngo(k, { time: 'chieu' });
          mamCung(k, MAM.x, MAM.y, MAM.s, { huong: 1, giat: 0.8, chao: 0 });
          ch(k, 820, 908, 330, { ...BA, view: 'side', face: q ? 'shock' : 'blank', arms: 'down', phase: 0.6, tilt: 6 });
          be(k, 1010, 902, 230, { view: 'side', flip: true, face: 'calm', tilt: -10, talk: tk, arms: 'down' });
          batSanh(k, 1090, 902, 0.5, { sach: true, thia: true });
          chieu(k, 0.42, 930);
        }, { z: 1.45, amt: 0.1, t0: k.cue('b') });
        if (!q) { vl(k, 'NGẨNG LÊN NHÌN BÀ', L1, -1, AMBER, 92); }
        else { vl(k, 'NÓ GỌI BÀ TÔI', L1, -1, AMBER, 100); vl(k, '"CHỊ ƠI…"', L2, -1, COLD, 130); }
      },
    },
    {
      // Câu cuối vòng về câu đầu: bà sáu mươi tuổi → "Vậy nó là ai?" → khung cuối là khung đầu (thằng bé húp cháo dưới gầm mâm).
      say: '{a}Bà tôi năm ấy sáu mươi tuổi. {b}Vậy nó là ai?',
      tail: 0.6,
      sfx: [['wind', 'a', 0.3], ['heartbeat', 'b', 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) {
          // cận mặt bà: chết lặng, môi run run
          const tr = Math.sin(k.t * 23) * 0.6;
          cam(k, 960, 640, () => { canMat(k, BA, { x: 960 + tr, h: 340, face: 'shock', phase: 0.6 }); chieu(k, 0.42, 960, 600, 560); }, { z: 2.5, amt: 0.1, t1: k.cue('b') });
          vl(k, 'BÀ TÔI NĂM ẤY', L1, -1, AMBER, 100);
          vl(k, '60 TUỔI', L2, -1, COLD, 130);
          return;
        }
        cam(k, 1000, 790, () => { gamMam(k, { tre: true, giat: 0.7 }); chieu(k, 0.44, 1000, 760); }, { z: 1.5, amt: 0.1, t0: k.cue('b') });
        vl(k, 'GỌI BÀ TÔI LÀ CHỊ', L1, -1, AMBER, 90);
        vl(k, 'NÓ LÀ AI?', L2, -1, COLD, 120);
      },
    },
  ],
};

// ---------- cận cảnh đồ vật (toàn khung, vẽ kỹ) ----------
// Hai bàn tay già của bà ôm cái bát sành mẻ miệng (rỗng), nền gian bếp tối nhoè sau lưng.
function bayTay(k) {
  const { ctx } = k;
  const g = ctx.createRadialGradient(960, 520, 40, 960, 560, 900); g.addColorStop(0, '#6a5a48'); g.addColorStop(1, '#1c1612');
  ctx.fillStyle = g; ctx.fillRect(-300, -300, 2520, 1680);
  ctx.fillStyle = 'rgba(240,220,180,0.06)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(500 + i * 190, 260 + (i % 2) * 120, 120, 60, 0, 0, TAU); ctx.fill(); }
  const bob = Math.sin((k.gt ?? 0) * 1.3) * 4;
  batSanh(k, 960, 720 + bob, 3.4, { sach: false });
  tayCan(k, 470, 1160 + bob, 760, 690 + bob, { w: 64, skin: BA.skin, sleeve: BA.top, cuff: 70, old: true, pose: 'grip', taper: 1.3 });
  tayCan(k, 1450, 1160 + bob, 1160, 690 + bob, { w: 64, skin: BA.skin, sleeve: BA.top, cuff: 70, old: true, pose: 'grip', taper: 1.3, mirror: true });
  shade(k, 0.38, [{ x: 960, y: 560, r: 760, warm: 1 }], { vig: 0 });
}
// Bát sành sạch trơn đặt trên nền ngõ bê tông, thìa nhôm nằm ngang miệng bát; bánh kẹo rơi vãi quanh.
function batDat(k) {
  const { ctx } = k;
  ctx.fillStyle = '#7e786c'; ctx.fillRect(-300, -300, 2520, 1680);
  ctx.strokeStyle = 'rgba(40,36,30,0.35)'; ctx.lineWidth = 3;
  for (let i = 0; i < 10; i++) { const cx = (k.rand(i + 40) * 2200) - 100, cy = k.rand(i + 41) * 1100; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 90, cy + 18); ctx.lineTo(cx + 150, cy - 8); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(k.rand(i + 60) * 1920, k.rand(i + 61) * 1080, 90, 30, 0, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 6; i++) P(ctx, ['#c8382a', '#e84a6a', '#4a9ae8', '#f0c040'][i % 4], 2.5, () => ctx.roundRect(300 + k.rand(i + 80) * 1300, 820 + k.rand(i + 81) * 160, 40, 26, 8));
  P(ctx, 'rgba(0,0,0,0.28)', 0, () => ctx.ellipse(960, 760, 300, 40, 0, 0, TAU));
  batSanh(k, 960, 760, 3.8, { sach: true, thia: true });
  shade(k, 0.3, [{ x: 960, y: 560, r: 820 }], { vig: 0 });
}

video.scenes = video.scenes.map(grain);
export default video;
