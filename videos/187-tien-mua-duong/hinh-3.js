// Chương 4 (tiếp) + chương 5 "Ăn đi em" + chương 6 "Không thừa, mà thiếu" (s22–s30) + tranh poster / đăng ký — Tiền Mua Đường.
// Đúng MỘT khoảnh khắc "không thể": s24 ghế đẩu ở chỗ trống tự lùi ra. s25 hồi tưởng phủ cold, không vẽ người bị nạn.
import { quote, tag, chapter } from '/channel/nhan-gian.js';
import { boc } from '/channel/nhan-gian-babi.js';
import { congNgoai, NGOAI } from '/videos/182-phoi-ao-qua-dem/chung.js';
import {
  AMBER, COLD, PAPER, TOI, BONG, BA, BO, BO_GIA, ME, ME_KHAI, P, R, T, TAU, lerp, ch, after, tien, noi, mix, black, tayCan,
  ngaBa, MOC, MUONG, QL, tien500, congNong, denXe, NHA, CHO, NHA_DEN, nhaTrong, banhBat, gheDau, sanToi,
} from './chung.js';
import { chup, nen, mat, phu } from '/videos/182-phoi-ao-qua-dem/shot.js';
import { trongNha, xeDap, xeKhach } from './canh.js';
import { mamCan } from './hinh-1.js';

const SANG = (a = 0.3) => ({ a, l: [{ x: 1200, y: 200, r: 1700 }], vig: 0.5 });
const NGAY = (a = 0.2) => ({ a, l: [{ x: 960, y: 200, r: 1800 }], vig: 0.45 });
const CHIEU = (a = 0.45) => ({ a, l: [{ x: 1700, y: 300, r: 1300, warm: 1 }], vig: 0.55 });
const DEM = (a = 0.82) => ({ a, l: [{ x: 1500, y: 140, r: 1000, a: 0.6 }, { x: 1060, y: 760, r: 380 }], vig: 0.62 });
const TOI_L = (a = 0.5) => ({ a, l: [NHA_DEN()], vig: 0.58 });

// ===== s22 — tiền tam giác mỗi sáng · mẹ anh Khải nhặt tiền ở mép mương, vuốt phẳng · bố đứng sau rặng xoan, không dám ra =====
export const s22 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { chup(k, [[0, 1250, 770, 2.1], ['b', 1240, 780, 2.4]], () => ngaBa(k, { time: 'sang', tien: 12 }), SANG(0.32)); return; }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1240, 720, 1.6], ['c', 1250, 730, 1.8]], () => { ngaBa(k, { time: 'sang', tien: 5 }); ch(k, 1220, 800, 300, { ...ME_KHAI, view: 'side', action: 'kneel', face: 'sad', arms: 'hold' }); }, SANG(0.32));
      quote(k, 'Là mẹ anh Khải.', k.cue('b', 6), { color: COLD, size: 64, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 1240, 640, 1.2], ['end', 1280, 600, 1.45]], () => { ngaBa(k, { time: 'sang', tien: 5 }); ch(k, 1340, 560, 150, { ...BO, view: 'front', face: 'sad', arms: 'down', vw: 0.3 }); ch(k, 1220, 800, 300, { ...ME_KHAI, view: 'side', action: 'kneel', face: 'sad', arms: 'hold' }); }, SANG(0.34));
    quote(k, 'Bố tôi đứng sau rặng xoan, không dám bước ra.', 'c', { size: 58 });
  },
};

// ===== s23 — CHƯƠNG 5: tối mưa phùn, vẫn thừa bát · bố bê thêm ghế đẩu · xới cơm, gắp cá: "Ăn đi em." =====
export const s23 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 960, 640, 1.2], ['b', 960, 660, 1.35]], () => trongNha(k, { mua: true, bat: 6, up: true, co: { bo: false } }), TOI_L(0.52));
      tag(k, 'TỐI 23 THÁNG MƯỜI · MƯA PHÙN', 'a');
      if (k.t < k.cue('a', 3)) chapter(k, 5, 'Ăn đi em');
      return;
    }
    if (k.t < k.cue('c')) {
      const u = tien(k, 'b', 3.4, 'inOut'), ghe = u >= 1;
      chup(k, [[k.cue('b'), 1150, 640, 1.2], ['c', 980, 660, 1.4]], () => {
        trongNha(k, { mua: true, bat: 6, up: true, ghe, co: { bo: false } });
        if (!ghe) { const x = lerp(1560, 1000, u); ch(k, x, NHA.floor, 330, { ...BO, view: 'side', flip: true, action: 'walk', face: 'sad', arms: 'hold' }); gheDau(k, x - 60, NHA.floor - 150, 0.7); }
        else ch(k, CHO.bo, NHA.floor, 330, { ...BO, view: 'front', action: 'sit', face: 'sad', arms: 'hold' });
      }, TOI_L(0.52));
      return;
    }
    black(k, '#3a2c1e');
    const d = tien(k, k.cue('c', 1.5), 2.2);
    banhBat(k, lerp(800, 1080, d), 760, 2.6, { com: true, ca: true });
    tayCan(k, 160, 1180, lerp(560, 840, d), 690, { w: 60, skin: BO.skin, sleeve: BO.top, sleeveLen: 0.85, pose: 'flat', taper: 1.5 });
    phu(k, 0.15);
    quote(k, 'Ăn đi em.', 'q', { color: AMBER, size: 76 });
  },
};

// ===== s24 — KHOẢNH KHẮC "KHÔNG THỂ": ghế đẩu ở chỗ trống khẽ lùi ra · chỉ tôi với bố thấy · bố gục xuống mâm khóc =====
export const s24 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const dx = tien(k, k.cue('a', 1.6), 0.7, 'out') * 26 + Math.sin(T(k) * 40) * (after(k, 'a', 1.6) && !after(k, 'a', 2.3) ? 2 : 0);
      const u = dx / 26; chup(k, [[0, 960, 880, 2.0], ['b', 960, 890, 2.3]], () => { trongNha(k, { bat: 6, com: true, co: { ba: false, bo: false, bong: false, me: false, toi: false } }); gheDau(k, CHO.trong + Math.sin(T(k) * 40) * (u > 0 && u < 1 ? 2 : 0), 960 + u * 22, 1.0 + u * 0.05); }, { a: 0.6, l: [NHA_DEN(), { x: 960, y: 920, r: 260 }], vig: 0.6 });
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1000, 640, 1.2], ['c', 1000, 660, 1.35]], () => trongNha(k, { mua: true, bat: 6, ghe: true, gheDx: -26, com: true, co: { ba: { face: 'calm', tilt: 14 }, me: { face: 'calm', look: -0.6 }, bo: { face: 'shock', look: 0.6 }, toi: { face: 'shock', look: 0.4 }, bong: { face: 'calm' } } }), TOI_L(0.52));
      quote(k, 'Chỉ có tôi với bố nhìn thấy.', k.cue('b', 3), { color: COLD, size: 60, until: 'c' });
      return;
    }
    mat(k, BO, { bg: [[960, 600, 1.5], () => nhaTrong(k, { time: 'toi', mua: true })], face: 'cry', tears: 1, tilt: after(k, 'c', 2.5) ? 16 : 0, a: 0.5, l: [{ x: 960, y: 200, r: 900, warm: 0.7 }] });
  },
};

// ===== s25 — bố kể (hồi tưởng 14/9, cold): ngủ gật trên tay lái · xuống xe, người nằm dưới mương còn thở · xe khác rọi đèn, bố bỏ chạy =====
export const s25 = {
  vx: 960,
  draw(k) {
    const cold = { a: 0.84, l: [{ x: 1500, y: 140, r: 1000, a: 0.5 }, { x: 1100, y: 740, r: 420 }], vig: 0.62, cold: 0.85 };
    if (k.t < k.cue('b')) {
      const u = tien(k, 0, k.cue('b'), 'linear'), x = lerp(500, 1120, u);
      chup(k, [x, 640, 1.3], () => { ngaBa(k, { time: 'dem' }); congNong(k, x, 715, 0.8, { rung: 1, sang: true }); ch(k, x + 16, 632, 280, { ...BO, view: 'side', action: 'sit', face: 'sleep', arms: { r: [[8, 0], [14, -6]], l: [[8, 2], [16, -4]] } }); }, cold);
      tag(k, 'ĐÊM 14 THÁNG CHÍN', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1200, 720, 1.6], ['c', 1220, 730, 1.75]], () => { ngaBa(k, { time: 'dem' }); congNong(k, 980, 715, 0.8, { sang: true, vo: true }); xeDap(k, 1330, 838, 0.7, { meo: true }); { const g = k.ctx.createRadialGradient(1385, 740, 4, 1385, 740, 160); g.addColorStop(0, 'rgba(255,240,200,0.7)'); g.addColorStop(1, 'rgba(255,240,200,0)'); k.ctx.fillStyle = g; k.ctx.fillRect(1200, 560, 380, 360); } ch(k, 1180, 795, 330, { ...BO, view: 'side', face: 'shock', arms: 'chest' }); }, cold);
      quote(k, 'Còn thở.', k.cue('b', 4.4), { color: COLD, size: 66, until: 'c' });
      return;
    }
    if (k.t < k.cue('d')) {
      const u = tien(k, k.cue('c', 2.6), 2.4, 'in');
      chup(k, [[k.cue('c'), 1000, 660, 1.2], ['d', 1300, 660, 1.2]], () => { ngaBa(k, { time: 'dem' }); congNong(k, lerp(980, 1900, u), 715, 0.8, { sang: true, vo: true, rung: 1 }); if (u <= 0) ch(k, 1000, 640, 280, { ...BO, view: 'side', action: 'sit', face: 'fear' }); const g = k.ctx.createRadialGradient(-200, 660, 10, -200, 660, 700); g.addColorStop(0, 'rgba(255,240,200,0.5)'); g.addColorStop(1, 'rgba(255,240,200,0)'); k.ctx.fillStyle = g; k.ctx.fillRect(-900, -100, 1400, 1400); }, cold);
      quote(k, 'Bố sợ. Bố bỏ chạy.', k.cue('c', 2.6), { size: 64, until: 'd' });
      return;
    }
    chup(k, [[k.cue('d'), 1260, 740, 1.8], ['end', 1280, 750, 2.0]], () => { ngaBa(k, { time: 'sang' }); xeDap(k, 1290, 838, 0.8, { meo: true }); }, SANG(0.4));
    quote(k, 'Nếu được đưa đi viện sớm, anh Khải đã sống.', 'd', { color: COLD, size: 58 });
  },
};

// ===== s26 — cả nhà lặng, không tha không trách · đêm bố gấp hết tiền thành tam giác · sáng đặt dưới cột mốc, đón xe lên huyện đầu thú =====
export const s26 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { chup(k, [[0, 960, 640, 1.2], ['b', 960, 650, 1.3]], () => trongNha(k, { bat: 6, ghe: true, gheDx: -26, co: { ba: { face: 'blank' }, bo: { face: 'cry', tilt: 18 }, me: { face: 'sad', tears: 0.6 }, bong: { face: 'fear' }, toi: { face: 'sad' } } }), TOI_L(0.56)); return; }
    if (k.t < k.cue('c')) {
      black(k, '#3a2c1e');
      for (let i = 0; i < 9; i++) tien500(k, 700 + (i % 3) * 130 + (i > 5 ? 40 : 0), 820 - Math.floor(i / 3) * 70, 0.9, { fold: 'tamgiac', rot: (R(k, i + 30) - 0.5) * 0.6 });
      const g = (T(k) * 0.8) % 1;
      for (const sg of [-1, 1]) tayCan(k, 960 + sg * 720, 200, 960 + sg * lerp(240, 140, g), 520, { w: 60, skin: BO.skin, sleeve: BO.top, sleeveLen: 0.85, pose: 'grip', mirror: sg > 0, taper: 1.5 });
      tien500(k, 960, 540, 1.6, { fold: g < 0.5 ? 'phang' : 'tamgiac' });
      phu(k, 0.2);
      quote(k, 'Bố gấp hết số tiền trong nhà.', 'b', { size: 60, until: 'c' });
      return;
    }
    const u = tien(k, k.cue('c', 4), 4, 'out');
    chup(k, [[k.cue('c'), 1040, 680, 1.4], ['end', 1000, 650, 1.15]], () => { ngaBa(k, { time: 'sang', tien: 14 }); ch(k, 960, 802, 330, { ...BO, view: 'side', face: 'sad', arms: 'down' }); if (u > 0) xeKhach(k, lerp(-500, 560, u), 700, 0.62); }, SANG(0.3));
    quote(k, 'Bố đi đầu thú.', k.cue('c', 5), { color: AMBER, size: 70 });
  },
};

// ===== s27 — CHƯƠNG 6: ba năm tù · mẹ anh Khải ném phong bì ra cổng: "Tiền thì nhà tôi nhặt ở ngã ba đủ rồi" · bà không tha =====
export const s27 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { chup(k, [[0, 1080, 720, 2.0], ['b', 1080, 740, 2.3]], () => ngaBa(k, { time: 'sang', tien: 14 }), SANG(0.32)); if (k.t < k.cue('a', 3)) chapter(k, 6, 'Không thừa, mà thiếu'); quote(k, 'Ba năm tù.', k.cue('a', 3.2), { size: 70, until: 'b' }); return; }
    if (k.t < k.cue('c')) {
      const nem = tien(k, 'q', 0.9, 'out');
      chup(k, [[k.cue('b'), 980, 680, 1.35], ['c', 980, 690, 1.5]], () => {
        congNgoai(k);
        ch(k, 1080, 905, 300, { ...ME_KHAI, view: 'side', flip: true, face: 'angry', talk: noi(k, 'q', 'c', 0.5), arms: nem > 0 && nem < 1 ? 'point' : 'hold' });
        ch(k, 820, 965, 315, { ...ME, view: 'side', face: 'sad', arms: 'chest' });
        const { ctx } = k; ctx.save(); ctx.translate(lerp(1040, 900, nem), lerp(780, 960, nem)); ctx.rotate(nem * 4); P(ctx, '#f0ece0', 2.5, () => ctx.rect(-40, -24, 80, 48)); ctx.restore();
      }, NGAY(0.26));
      quote(k, 'Tiền thì nhà tôi nhặt ở ngã ba đủ rồi.', 'q', { color: COLD, size: 60, until: 'c' });
      return;
    }
    mat(k, ME_KHAI, { bg: [[980, 600, 1.5], () => congNgoai(k)], face: 'angry', tears: 0.4, a: 0.3 });
    quote(k, 'Bà có quyền không tha.', k.cue('c', 2), { size: 62 });
  },
};

// ===== s28 — ba năm không thừa bát: bốn cái · chỗ của bố trống · "không thừa nữa, giờ lại thiếu một" =====
export const s28 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { mamCan(k, { n: 4, com: 1, dem: tien(k, k.cue('a', 3), 2.4, 'linear') }); return; }
    if (k.t < k.cue('c')) { chup(k, [[k.cue('b'), 960, 640, 1.2], ['c', 900, 680, 1.7]], () => trongNha(k, { bat: 4, co: { bo: false, ba: { face: 'sad' }, me: { face: 'sad' } } }), TOI_L(0.56)); return; }
    mat(k, ME, { bg: [[960, 560, 1.5], () => nhaTrong(k, { time: 'toi' })], face: 'sad', talk: 0.45, tears: 0.4, a: 0.5, l: [{ x: 960, y: 200, r: 900, warm: 0.7 }] });
    quote(k, 'Không thừa nữa, giờ lại thiếu một.', 'c', { color: AMBER, size: 60 });
  },
};

// ===== s29 — 1997 bố mãn hạn, gầy, tóc bạc · ra ngã ba đứng lâu · tối: đủ năm người, bà bày năm bát =====
export const s29 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const u = tien(k, 0, 5, 'linear');
      chup(k, [[0, 900, 680, 1.3], ['b', 1040, 700, 1.6]], () => { ngaBa(k, { time: 'chieu' }); ch(k, lerp(820, 980, u), 905 - lerp(0, 100, u), 330, { ...BO_GIA, view: 'side', action: u < 1 ? 'walk' : 'stand', face: 'sad', arms: 'down' }); }, CHIEU(0.46));
      tag(k, 'NĂM 1997', 'a');
      return;
    }
    chup(k, [[k.cue('b'), 960, 640, 1.2], ['end', 960, 660, 1.35]], () => trongNha(k, { bat: 5, bo: BO_GIA, co: { bo: { face: 'calm' }, ba: { face: 'happy' }, me: { face: 'happy' }, bong: { face: 'happy' }, toi: { face: 'calm' } } }), TOI_L(0.48));
  },
};

// ===== s30 — KẾT: ngã ba lúc chạng vạng · "Tôi đã trả… bố đã trả bằng ba năm tù" · đếm vẫn sáu · cái thứ sáu úp sấp =====
export const s30 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { chup(k, [[0, 1060, 700, 1.8], ['b', 1060, 690, 2.1]], () => ngaBa(k, { time: 'chieu' }), CHIEU(0.5)); quote(k, 'Nhặt lên là người ta theo về.', 'a', { color: AMBER, size: 60, until: 'b' }); return; }
    if (k.t < k.cue('c')) { mat(k, BO_GIA, { bg: [[960, 560, 1.5], () => nhaTrong(k, { time: 'toi' })], face: 'calm', a: 0.5, l: [{ x: 960, y: 200, r: 900, warm: 0.7 }] }); return; }
    if (k.t < k.cue('d')) { mamCan(k, { n: 6, up: 2, com: 1, dem: tien(k, 'c', 3.4, 'linear'), last: '#9fb4d0' }); return; }
    chup(k, [[k.cue('d'), 960, 640, 1.2], ['end', 960, 720, 2.2]], () => trongNha(k, { bat: 6, up: true, bo: BO_GIA, co: { bo: { face: 'blank', look: 0.5 }, bong: { face: 'fear', look: -0.5 }, ba: { face: 'shock' }, me: { face: 'fear' }, toi: { face: 'fear' } } }), TOI_L(0.56));
    phu(k, Math.max(0, (k.t - k.cue('end', 1.5)) / 2) * 0.8);
    quote(k, 'Úp sấp.', k.cue('d', 2.6), { color: COLD, size: 76 });
  },
};

// ===== Poster tập sau: Kỵ Tên (nôi tre dưới đèn dầu, đồng hồ chỉ một giờ) =====
export function artNext(k) {
  const { ctx, W, H } = k;
  ctx.fillStyle = '#1e1812'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(960, 640, 20, 960, 640, 700); g.addColorStop(0, 'rgba(255,200,130,0.4)'); g.addColorStop(1, 'rgba(255,200,130,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  P(ctx, '#8a6a3a', 4, () => ctx.ellipse(960, 760, 300, 110, 0, 0, TAU)); P(ctx, '#3a2a1a', 0, () => ctx.ellipse(960, 740, 260, 80, 0, 0, TAU));
  ctx.strokeStyle = '#6a4e2a'; ctx.lineWidth = 3; for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 44, 680); ctx.lineTo(960 + i * 40, 860); ctx.stroke(); }
  boc(k, 960, 730, 1.3);
  P(ctx, '#d8d0b8', 5, () => ctx.arc(1500, 300, 110, 0, TAU)); ctx.strokeStyle = '#2a2420'; ctx.lineCap = 'round'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(1500, 300); ctx.lineTo(1500, 222); ctx.stroke(); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(1500, 300); ctx.lineTo(1546, 270); ctx.stroke();
}
// ===== Nền cảnh đăng ký: ngã ba chạng vạng, cột mốc, mấy tờ tiền gấp tam giác =====
export function artSub(k) { chup(k, [1100, 760, 1.3], () => ngaBa(k, { time: 'chieu', tien: 8 }), CHIEU(0.55)); }
