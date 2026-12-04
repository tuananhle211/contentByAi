// Chương 2 (tiếp) + chương 3 "Người rải tiền" + chương 4 "Cái đèn pha vỡ" (s12–s21) — Tiền Mua Đường. Mọi cảnh vx: 960.
// s16–s17: người rải tiền đi từ đường đê xuống, trong tối chỉ là một bóng người (không thấy mặt) cho đến khi đèn pha xe tải quét qua.
// s19: hồi tưởng đêm 14/9 phủ cold. Không vẽ tai nạn, không vẽ người bị nạn.
import { quote, tag, chapter } from '/channel/nhan-gian.js';
import { well } from '/channel/nhan-gian.js';
import {
  AMBER, COLD, PAPER, TOI, BONG, BA, BO, ME, BA_HEN, P, R, T, TAU, lerp, ch, after, tien, noi, mix, black, tayCan,
  ngaBa, MOC, MUONG, GACH, XOI, QL, tien500, congNong, denXe, NHA, CHO, NHA_DEN, nhaTrong, sanToi, SAN,
} from './chung.js';
import { chup, nen, mat, phu, W2B } from '/videos/182-phoi-ao-qua-dem/shot.js';
import { trongNha, xeDap } from './canh.js';
import { mamCan } from './hinh-1.js';

const SANG = (a = 0.3) => ({ a, l: [{ x: 1200, y: 200, r: 1700 }], vig: 0.5 });
const CHIEU = (a = 0.45) => ({ a, l: [{ x: 1700, y: 300, r: 1300, warm: 1 }], vig: 0.55 });
const DEM = (a = 0.8, more = []) => ({ a, l: [{ x: 1500, y: 140, r: 1000, a: 0.6 }, ...more], vig: 0.62 });
const TOI_L = (a = 0.5) => ({ a, l: [NHA_DEN()], vig: 0.58 });

// ===== s12 — ba tối liền thừa bát · mẹ ngờ Bống, Bống khóc · bố bưng bát ra hiên ăn một mình =====
export const s12 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      if (k.t < mix(k, 'a', 'b', 0.45)) chup(k, [[0, 860, 640, 1.4], ['b', 880, 650, 1.5]], () => { nhaTrong(k, { time: 'toi' }); ch(k, 600, NHA.floor, 300, { ...BA, view: 'side', action: 'sit', face: 'blank', arms: 'hold' }); trongNhaChong(k); }, TOI_L(0.5));
      else mamCan(k, { n: 6, up: 2, dem: tien(k, mix(k, 'a', 'b', 0.5), 2, 'linear'), last: '#9fb4d0' });
      tag(k, 'BA TỐI LIỀN', 'a');
      return;
    }
    if (k.t < k.cue('c')) { mat(k, BONG, { bg: [[960, 560, 1.5], () => nhaTrong(k, { time: 'toi' })], face: 'cry', tears: 1, h: 1000, y: 1330, a: 0.48, l: [{ x: 960, y: 200, r: 900, warm: 0.7 }] }); quote(k, 'Em Bống khóc, bảo không.', 'b', { size: 62, until: 'c' }); return; }
    chup(k, [[k.cue('c'), 720, 700, 1.55], ['end', 720, 710, 1.75]], () => {
      sanToi(k, { time: 'night' });
      const { ctx } = k, g = ctx.createRadialGradient(700, 640, 10, 700, 640, 260); g.addColorStop(0, 'rgba(255,214,150,0.55)'); g.addColorStop(1, 'rgba(255,214,150,0)'); ctx.fillStyle = g; ctx.fillRect(400, 380, 600, 520); // cửa giữa sáng đèn sau lưng bố
      ch(k, 720, 870, 330, { ...BO, view: 'front', action: 'sit', face: 'sad', arms: 'hold' });
    }, { a: 0.72, l: [{ x: 700, y: 620, r: 520, warm: 1 }], vig: 0.6 });
    quote(k, 'Bố ăn một mình, quay lưng vào nhà.', k.cue('c', 3), { size: 60 });
  },
};
function trongNhaChong(k) { trongNha(k, { bat: 5, co: { ba: false, bo: false, bong: false, me: false, toi: false } }); }

// ===== s13 — tiền đã trả mà bát vẫn thừa · tôi nghĩ kiểu đứa chín tuổi · người ta ở lại để làm gì? =====
export const s13 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { mamCan(k, { n: 6, up: 2, com: 1, push: tien(k, 0, k.cue('b')) }); return; }
    if (k.t < k.cue('c')) { mat(k, TOI, { bg: [[1300, 560, 1.5], () => nhaTrong(k, { time: 'toi' })], face: 'calm', look: 0.5, a: 0.6, l: [{ x: 700, y: 300, r: 800, warm: 0.6 }] }); return; }
    chup(k, [[k.cue('c'), 960, 640, 1.25], ['end', 960, 700, 1.9]], () => trongNha(k, { bat: 6, up: true, co: { bo: { face: 'blank', look: 0.4 }, bong: { face: 'fear', look: -0.5 } } }), TOI_L(0.55));
    quote(k, 'Người ta ở lại nhà tôi để làm gì?', 'c', { color: COLD, size: 60 });
  },
};

// ===== s14 — CHƯƠNG 3: tiền mới mỗi sáng đúng chỗ người ta thấy anh Khải · đêm nào cũng có người rải · cả làng ngờ bà Hến =====
export const s14 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1250, 760, 2.0], ['b', 1240, 770, 2.3]], () => ngaBa(k, { time: 'sang', tien: 12 }), SANG(0.32));
      if (k.t < k.cue('a', 3)) chapter(k, 3, 'Người rải tiền');
      quote(k, 'Tiền mới, còn ướt sương.', k.cue('a', 6), { color: AMBER, size: 62, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) { chup(k, [[k.cue('b'), 900, 600, 1.0], ['c', 980, 640, 1.15]], () => ngaBa(k, { time: 'dem' }), DEM(0.78)); quote(k, 'Đêm nào cũng có người ra đấy rải.', 'b', { color: COLD, size: 58, until: 'c' }); return; }
    chup(k, [[k.cue('c'), 360, 700, 1.6], ['end', 340, 710, 1.8]], () => { ngaBa(k, { time: 'sang' }); ch(k, 420, 822, 290, { ...BA_HEN, view: 'side', flip: true, action: 'sit', face: 'sad', arms: 'hold' }); }, SANG(0.3));
    tag(k, 'HÀNG XÔI BÀ HẾN', 'c');
  },
};

// ===== s15 — bà Hến: "Tao rải cho con tao mỗi rằm, mùng một" · "Người ấy đến bằng đường đê" =====
export const s15 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { mat(k, BA_HEN, { bg: [[360, 640, 1.5], () => ngaBa(k, { time: 'sang' })], face: 'calm', talk: noi(k, 'q', 'b', 0.5), look: 0.3, a: 0.28 }); quote(k, 'Đêm nào cũng có người rải trước tao.', 'q', { size: 58, until: 'b' }); return; }
    chup(k, [[k.cue('b'), 380, 720, 1.9], ['end', 380, 720, 2.1]], () => { ngaBa(k, { time: 'sang' }); ch(k, 420, 822, 290, { ...BA_HEN, view: 'side', flip: true, action: 'sit', face: 'fear', arms: 'hold', talk: noi(k, 'q2', 'end', 0.5), tilt: -10 }); ch(k, 300, 830, 245, { ...TOI, view: 'side', face: 'fear', arms: 'down' }); }, SANG(0.32));
    quote(k, 'Người ấy đến bằng đường đê.', 'q2', { color: COLD, size: 62 });
  },
};

// ===== s16 — đêm 20/10: tôi trốn ra, nấp sau đống gạch · có trăng nhưng mây che · một người từ phía đê xuống =====
export const s16 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const u = tien(k, 0, k.cue('b') - 0.5, 'linear');
      chup(k, [[0, 620, 760, 1.5], ['b', 680, 780, 1.7]], () => { ngaBa(k, { time: 'dem', gach: false }); ch(k, lerp(420, 650, u), lerp(1000, 905, u), 240, { ...TOI, view: 'side', action: u < 1 ? 'walk' : 'kneel', face: 'fear', arms: 'chest' }); ngaBa(k, { time: 'dem', chiGach: true }); }, DEM(0.8, [{ x: 650, y: 860, r: 260 }]));
      tag(k, 'ĐÊM 20 THÁNG MƯỜI', 'a');
      return;
    }
    if (k.t < k.cue('c')) { mat(k, TOI, { bg: [[900, 650, 1.4], () => ngaBa(k, { time: 'dem' })], view: 'side', face: 'fear', look: 0.3, a: 0.7, l: [{ x: 1200, y: 360, r: 700 }] }); quote(k, 'Tôi đinh ninh sẽ thấy bà Hến.', 'b', { size: 60, until: 'c' }); return; }
    const u = tien(k, k.cue('c', 1), 5, 'linear');
    chup(k, [[k.cue('c'), 760, 640, 1.1], ['end', 900, 680, 1.25]], () => { ngaBa(k, { time: 'dem', gach: false }); ch(k, lerp(360, 1000, u), lerp(600, 800, Math.min(1, u * 1.6)), 330, { ...BO, view: 'side', action: u < 1 ? 'walk' : 'stand', face: 'blank', arms: 'down', alpha: 0.9 }); ngaBa(k, { time: 'dem', chiGach: true }); }, DEM(0.86));
    quote(k, 'Một người từ phía đê đi xuống.', k.cue('c', 1.5), { color: COLD, size: 60 });
  },
};

// ===== s17 — người ấy rải tiền, quỳ, dập đầu · xe tải quét đèn · áo bộ đội bạc, lưng gù, quệt mặt bằng mu bàn tay · "Là bố tôi" =====
export const s17 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const quy = after(k, 'a', 3.4);
      chup(k, [[0, 1060, 720, 1.5], ['b', 1060, 730, 1.7]], () => { ngaBa(k, { time: 'dem', gach: false, tien: quy ? 8 : 3 }); ch(k, 1020, 805, 330, { ...BO, view: 'side', action: quy ? 'kneel' : 'stand', face: 'blank', arms: quy ? 'chest' : 'point', tilt: quy ? 18 : 0 }); }, DEM(0.88));
      return;
    }
    if (k.t < k.cue('c')) {
      const u = tien(k, 'b', 2.6, 'linear'), v = [1000, 700, 1.25];
      chup(k, v, () => { ngaBa(k, { time: 'dem', gach: false, tien: 8 }); ch(k, 1020, 805, 330, { ...BO, view: 'side', action: 'kneel', face: 'blank', arms: 'chest', tilt: 18 }); denXe(k, u, 1); ngaBa(k, { time: 'dem', chiGach: true }); }, DEM(0.88, [{ x: -400 + u * 2700, y: 660, r: 700 * Math.sin(u * Math.PI) + 1, warm: 0.6 }]));
      return;
    }
    if (k.t < k.cue('d')) {
      mat(k, BO, { bg: [[1060, 680, 1.6], () => ngaBa(k, { time: 'dem' })], view: 'side', face: 'cry', tears: 0.8, arms: 'cover', a: 0.42, l: [{ x: 1300, y: 500, r: 900, warm: 0.8 }] });
      quote(k, 'Áo bộ đội bạc. Cái lưng hơi gù.', 'c', { size: 60, until: 'd' });
      return;
    }
    mat(k, TOI, { bg: [[700, 760, 1.6], () => ngaBa(k, { time: 'dem' })], view: 'side', face: 'shock', a: 0.62, l: [{ x: 1200, y: 400, r: 800 }] });
    quote(k, 'Là bố tôi.', 'd', { color: COLD, size: 76 });
  },
};

// ===== s18 — "Anh xin em. Anh còn hai đứa con nhỏ." · bố đi ngược về phía đê · tờ tiền gấp hình tam giác =====
export const s18 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { mat(k, BO, { bg: [[1060, 700, 1.6], () => ngaBa(k, { time: 'dem' })], view: 'side', face: 'cry', tears: 1, talk: noi(k, 'q', 'b', 0.55), a: 0.66, l: [{ x: 900, y: 400, r: 700 }] }); quote(k, 'Anh xin em. Anh còn hai đứa con nhỏ.', 'q', { color: COLD, size: 60, until: 'b' }); return; }
    if (k.t < k.cue('c')) {
      const u = tien(k, 'b', k.cue('c') - k.cue('b'), 'linear');
      chup(k, [[k.cue('b'), 800, 700, 1.2], ['c', 640, 680, 1.25]], () => { ngaBa(k, { time: 'dem', gach: false, tien: 8 }); ch(k, lerp(1000, 380, u), lerp(800, 600, Math.max(0, u * 1.6 - 0.6)), 330, { ...BO, view: 'side', flip: true, action: 'walk', face: 'blank', arms: 'down' }); ch(k, 650, 905, 240, { ...TOI, view: 'side', action: 'kneel', face: 'fear', arms: 'chest' }); ngaBa(k, { time: 'dem', chiGach: true }); }, DEM(0.84, [{ x: 650, y: 860, r: 240 }]));
      return;
    }
    nen(k, [1200, 780, 2.2], () => ngaBa(k, { time: 'dem', tien: 8 }), 7);
    const g = tien(k, 'c', 1.8);
    tien500(k, 980, lerp(760, 560, g), 2.4, { fold: 'tamgiac', wet: true, rot: lerp(0.4, 0, g) });
    tayCan(k, 1520, 1200, 1180, lerp(860, 660, g), { w: 46, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.85, pose: 'grip', taper: 1.5 });
    phu(k, 0.35);
    quote(k, 'Gấp hình tam giác.', k.cue('c', 2.5), { color: AMBER, size: 70 });
  },
};

// ===== s19 — CHƯƠNG 4: tôi nằm run, nhớ ra đêm giữa tháng Chín · bố dội nước rửa đầu xe đến sáng · đèn pha vỡ, người ta tìm thấy anh Khải =====
export const s19 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { mat(k, TOI, { bg: [[1300, 500, 1.5], () => nhaTrong(k, { time: 'toi' })], face: 'fear', tears: 0.4, a: 0.8, l: [{ x: 960, y: 300, r: 600 }] }); if (k.t < k.cue('a', 3)) chapter(k, 4, 'Cái đèn pha vỡ'); return; }
    if (k.t < k.cue('c')) {
      const t = T(k);
      chup(k, [[k.cue('b'), 760, 680, 1.3], ['c', 800, 690, 1.45]], () => {
        sanToi(k, { time: 'night' });
        well(k, 420, 790, 0.9, 1);
        congNong(k, 1120, 925, 0.86, { flip: true, uot: true, vo: true });
        ch(k, 760, 925, 340, { ...BO, view: 'side', face: 'fear', arms: 'raise' });
        const { ctx } = k; ctx.strokeStyle = 'rgba(190,214,226,0.7)'; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { const ph = (t * 1.4 + i / 4) % 1; ctx.beginPath(); ctx.moveTo(840, 640 + i * 6); ctx.quadraticCurveTo(880, 600 + ph * 20, 900 + ph * 30, 700 + ph * 80); ctx.stroke(); }
      }, { a: 0.78, l: [{ x: 1500, y: 150, r: 1200, a: 0.7 }, { x: 800, y: 700, r: 400 }], vig: 0.6, cold: 0.8 });
      tag(k, 'ĐÊM GIỮA THÁNG CHÍN', 'b');
      return;
    }
    const hai = k.t > mix(k, 'c', 'end', 0.5);
    if (!hai) chup(k, [[k.cue('c'), 1420, 735, 2.6], ['end', 1420, 730, 3.0]], () => { sanToi(k, { time: 'day' }); congNong(k, 1200, 925, 0.86, { vo: true }); }, SANG(0.3));
    else chup(k, [1260, 740, 1.8], () => { ngaBa(k, { time: 'sang' }); xeDap(k, 1290, 838, 0.8, { meo: true }); }, SANG(0.36));
    quote(k, hai ? 'Người ta tìm thấy anh Khải.' : 'Cái đèn pha vỡ một mảng.', hai ? mix(k, 'c', 'end', 0.5) : 'c', { color: hai ? COLD : PAPER, size: 62 });
  },
};

// ===== s20 — bố vòng đường đê, đúng lối người rải tiền · người theo về không phải vì tôi · nhà tôi có người anh ấy cần tìm =====
export const s20 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { const u = tien(k, 0, k.cue('b'), 'linear'); chup(k, [[0, 420, 560, 1.5], ['b', 520, 570, 1.5]], () => { ngaBa(k, { time: 'chieu' }); congNong(k, lerp(140, 640, u), lerp(546, 580, u), 0.3, { rung: 1 }); }, CHIEU(0.45)); return; }
    if (k.t < k.cue('c')) { mamCan(k, { n: 6, up: 2, com: 1 }); return; }
    chup(k, [[k.cue('c'), 900, 640, 1.3], ['end', 900, 680, 1.8]], () => trongNha(k, { bat: 6, up: true, co: { bo: { face: 'blank', look: 0.5 }, bong: { face: 'fear' }, toi: { face: 'fear', look: -0.4 } } }), TOI_L(0.56));
    quote(k, 'Nhà tôi có người anh ấy cần tìm.', 'c', { color: AMBER, size: 60 });
  },
};

// ===== s21 — tôi im lặng · câu hỏi người xem · ánh mắt bố nhìn cái bát thừa =====
export const s21 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { mat(k, TOI, { bg: [[900, 560, 1.5], () => sanToi(k, { time: 'dusk' })], face: 'sad', look: -0.3, a: 0.42, l: [{ x: 1300, y: 300, r: 900, warm: 1 }] }); return; }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 760, 700, 1.6], ['c', 760, 710, 1.75]], () => { sanToi(k, { time: 'dusk' }); ch(k, 760, 870, 250, { ...TOI, view: 'front', action: 'sit', face: 'sad', arms: 'hold' }); }, CHIEU(0.5));
      quote(k, 'Chín tuổi, biết bố mình làm chuyện ấy, bạn có nói ra không?', 'b', { color: AMBER, size: 56, until: 'c' });
      return;
    }
    mat(k, BO, { bg: [[960, 600, 1.5], () => nhaTrong(k, { time: 'toi' })], view: 'side', face: 'sad', look: 0.6, a: 0.5, l: [{ x: 960, y: 200, r: 900, warm: 0.7 }] });
  },
};

// ===== s13b — em Bống ngủ mê chỉ vào mép phản: "Anh ngồi đây này" · mẹ ôm chặt em · "một anh tóc cắt ngắn, áo sơ mi trắng lấm bùn" =====
// Không vẽ người: chỉ khoảng trống tối ở mép phản dưới màn, mép chiếu hơi lún.
export const s13b = {
  vx: 960,
  draw(k) {
    const NEN = () => { const { ctx } = k; black(k, '#1a1410'); ctx.fillStyle = '#3a2e22'; ctx.fillRect(-300, 760, 2600, 600); ctx.fillStyle = 'rgba(220,214,190,0.12)'; ctx.fillRect(-300, 120, 2600, 640); ctx.strokeStyle = 'rgba(220,214,190,0.12)'; ctx.lineWidth = 2; for (let x = -300; x < 2300; x += 24) { ctx.beginPath(); ctx.moveTo(x, 120); ctx.lineTo(x, 760); ctx.stroke(); } };
    if (k.t < k.cue('b')) {
      mat(k, BONG, { bg: [[960, 540, 1], NEN], face: 'sleep', talk: noi(k, 'q', 'b', 0.4), h: 1000, y: 1330, a: 0.62, l: [{ x: 700, y: 300, r: 700, warm: 0.5 }], fn: () => tayCan(k, 1600, 1250, 1240, 760, { w: 40, skin: BONG.skin, sleeve: BONG.top, sleeveLen: 0.85, pose: 'point', taper: 1.4 }) });
      quote(k, 'Anh ngồi đây này. Chỗ này còn rộng.', 'q', { color: COLD, size: 60, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) { mat(k, ME, { bg: [[960, 540, 1], NEN], face: 'fear', look: 0.5, a: 0.6, l: [{ x: 700, y: 300, r: 700, warm: 0.5 }] }); return; }
    chup(k, [[k.cue('c'), 960, 600, 1.2], ['end', 1000, 640, 1.6]], () => {
      NEN(); const { ctx } = k;
      P(ctx, '#7a5a36', 3, () => ctx.rect(300, 760, 1400, 40)); P(ctx, '#c8b07a', 2, () => ctx.rect(300, 740, 1400, 24));
      P(ctx, 'rgba(40,30,20,0.35)', 0, () => ctx.ellipse(1080, 752, 110, 10, 0, 0, TAU)); // mép chiếu hơi lún
    }, { a: 0.7, l: [{ x: 700, y: 400, r: 800, warm: 0.4 }], vig: 0.65 });
    quote(k, 'Một anh áo sơ mi trắng lấm bùn.', k.cue('c', 3), { color: COLD, size: 60 });
  },
};
