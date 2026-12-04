// Hình mở đầu + chương 1 "Ngã ba đầu làng" + chương 2 "Cái bát thừa" (s01–s11) — Tiền Mua Đường. Lời ở video.js. Mọi cảnh vx: 960.
// Không ma, không xác (anh Khải chỉ hiện qua cái xe đạp méo dưới mương). Hành động bằng tay → cận tayCan.
import { quote, tag, chapter } from '/channel/nhan-gian.js';
import {
  AMBER, COLD, PAPER, TOI, BONG, BA, BO, ME, P, R, T, TAU, lerp, ch, after, tien, noi, mix, black, tayCan,
  ngaBa, MOC, MUONG, GACH, XOI, DE, QL, tien500, vangMa, congNong, NHA, CHO, NHA_DEN, nhaTrong, chong, mamTren, banhBat, sanToi, SAN,
} from './chung.js';
import { chup, nen, mat, phu } from '/videos/182-phoi-ao-qua-dem/shot.js';
import { trongNha, demBat, xeDap, tienBay, lua, nhatTien } from './canh.js';

const SANG = (a = 0.3) => ({ a, l: [{ x: 1200, y: 200, r: 1700 }], vig: 0.5 });
const NGAY = (a = 0.2) => ({ a, l: [{ x: 960, y: 200, r: 1800 }], vig: 0.45 });
const CHIEU = (a = 0.45) => ({ a, l: [{ x: 1700, y: 300, r: 1300, warm: 1 }], vig: 0.55 });
const DEM = (a = 0.74) => ({ a, l: [{ x: 1500, y: 140, r: 1200 }, { x: 1060, y: 760, r: 420 }], vig: 0.6 });
const TOI_L = (a = 0.5) => ({ a, l: [NHA_DEN()], vig: 0.58 });
// MÂM NHÌN TỪ TRÊN (trong dải hình): nền chõng tre + mâm + đếm bát.
export function mamCan(k, o = {}) {
  const { ctx } = k;
  black(k, '#5a4630'); ctx.strokeStyle = '#4a3820'; ctx.lineWidth = 6; for (let x = 0; x < 1920; x += 46) { ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x, 1300); ctx.stroke(); }
  const z = 1.05 + (o.push ?? 0) * 0.1;
  mamTren(k, 960, 520, z, { n: o.n ?? 6, up: o.up, com: o.com ?? 0, dua: o.dua });
  if (o.dem != null) demBat(k, 960, 520, z, o.n ?? 6, o.dem, { last: o.last });
  phu(k, 0.12);
}
// SÁNG Ở CHÂN CỘT MỐC (cận): tờ tiền + vàng mã, sương.
export function chanMoc(k, o = {}) {
  chup(k, o.cam ?? [[0, 1080, 700, 2.2], ['end', 1075, 715, 2.5]], () => {
    ngaBa(k, { time: 'sang', vang: 6 });
    if (o.tien !== false) tien500(k, 1092, 792, 0.5, { fold: o.fold ?? 'nho', wet: true, rot: 0.3 });
  }, SANG(0.32));
}

// ===== s01 — HOOK: tờ tiền dưới chân cột mốc → bàn tay nhặt → bà dọn mâm → mâm thừa một bát =====
export const s01 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { chanMoc(k, { cam: [[0, 1080, 690, 2.2], ['b', 1080, 710, 2.5]] }); quote(k, 'Tiền rơi ở ngã ba là tiền mua đường.', -1, { color: AMBER, size: 64, until: 'b' }); return; }
    if (k.t < k.cue('c')) {
      nen(k, [1080, 760, 2.4], () => ngaBa(k, { time: 'sang', vang: 6 }), 6);
      nhatTien(k, tien(k, 'b', k.cue('c') - k.cue('b') - 0.4));
      phu(k, 0.12);
      quote(k, 'Năm chín tuổi, tôi nhặt một tờ.', 'b', { size: 62, until: 'c' });
      return;
    }
    if (k.t < k.cue('d')) {
      chup(k, [[k.cue('c'), 900, 640, 1.3], ['d', 940, 660, 1.45]], () => { nhaTrong(k, { time: 'toi' }); ch(k, 600, NHA.floor, 300, { ...BA, view: 'side', face: 'calm', arms: 'hold' }); chong(k, { bat: 5 }); }, TOI_L(0.48));
      quote(k, 'Tối ấy, bà tôi dọn mâm.', 'c', { size: 62, until: 'd' });
      return;
    }
    mamCan(k, { n: 6, up: 2, dem: tien(k, 'd', 3.2, 'linear'), last: '#9fb4d0', push: tien(k, 'd', k.d - k.cue('d')) });
    quote(k, 'Nhà năm người. Thừa ra một cái bát.', 'd', { color: COLD, size: 64 });
  },
};

// ===== s02 — trả tiền, cúng lễ, bát vẫn thừa · đêm tôi rình ở ngã ba =====
export const s02 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1040, 720, 1.5], ['b', 1060, 730, 1.65]], () => { ngaBa(k, { time: 'sang', vang: 4 }); ch(k, 940, 905, 300, { ...BA, view: 'side', action: 'kneel', face: 'sad', arms: 'chest' }); ch(k, 800, 910, 240, { ...TOI, view: 'side', face: 'fear', arms: 'down' }); lua(k, 1130, 830, 0.7); }, SANG(0.3));
      return;
    }
    if (k.t < k.cue('c')) { mamCan(k, { n: 6, up: 2 }); quote(k, 'Cái bát thừa vẫn nằm đấy.', 'b', { color: COLD, size: 62, until: 'c' }); return; }
    chup(k, [[k.cue('c'), 700, 760, 1.6], ['end', 760, 760, 1.8]], () => { ngaBa(k, { time: 'dem', gach: false }); ch(k, 680, 900, 240, { ...TOI, view: 'side', action: 'kneel', face: 'fear', arms: 'chest' }); ngaBa(k, { time: 'dem', chiGach: true }); }, { a: 0.7, l: [{ x: 1500, y: 140, r: 1200 }, { x: 680, y: 820, r: 340 }], vig: 0.6 });
    quote(k, 'Người ấy theo về nhà tôi, không phải vì tôi.', k.cue('c', 3), { color: AMBER, size: 58 });
  },
};

// ===== s03 — CHƯƠNG 1: ngã ba, cột mốc · "ngã ba độc" · đám ma rải tiền mua đường =====
export const s03 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 760, 560, 0.95], ['b', 1000, 640, 1.2]], () => ngaBa(k, { time: 'chieu' }), CHIEU(0.42));
      tag(k, 'NĂM 1994 · NGÃ BA ĐẦU LÀNG', 'a');
      if (k.t < k.cue('a', 3)) chapter(k, 1, 'Ngã ba đầu làng');
      return;
    }
    if (k.t < k.cue('c')) { chup(k, [[k.cue('b'), 1060, 700, 2.0], ['c', 1060, 690, 2.3]], () => ngaBa(k, { time: 'chieu' }), CHIEU(0.5)); quote(k, 'Người làng bảo ngã ba ấy độc.', 'b', { size: 62, until: 'c' }); return; }
    chup(k, [[k.cue('c'), 1000, 600, 1.05], ['end', 1000, 580, 1.15]], () => { ngaBa(k, { time: 'sang', tien: 10, vang: 10 }); tienBay(k, T(k)); }, SANG(0.3));
    quote(k, 'Tiền mua đường.', k.cue('c', 3), { color: AMBER, size: 66 });
  },
};

// ===== s04 — bố lái công nông chở gạch, đi đêm · sáng cho tiền quà · gấp hình tam giác =====
export const s04 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const u = tien(k, 0, k.cue('b'), 'linear'), x = lerp(820, 1260, u);
      chup(k, [x - 40, 660, 1.2], () => { sanToi(k, { time: 'dusk' }); congNong(k, x, 925, 0.9, { rung: 1 }); ch(k, x + 18, 830, 300, { ...BO, view: 'side', action: 'sit', face: 'calm', arms: { r: [[8, 0], [14, -6]], l: [[8, 2], [16, -4]] } }); }, CHIEU(0.5));
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 900, 660, 1.45], ['c', 900, 680, 1.6]], () => {
        sanToi(k, { time: 'day' });
        ch(k, 760, 925, 345, { ...BO, view: 'side', face: 'calm', arms: 'point' });
        ch(k, 960, 930, 250, { ...TOI, view: 'side', flip: true, face: 'happy', arms: 'hold' });
        ch(k, 1080, 932, 195, { ...BONG, view: 'side', flip: true, face: 'happy', arms: 'hold' });
      }, NGAY(0.22));
      return;
    }
    nen(k, [900, 600, 1.8], () => sanToi(k, { time: 'day' }), 8);
    const g = tien(k, 'c', 2.2);
    for (const sg of [-1, 1]) tayCan(k, 960 + sg * 700, 1200, 960 + sg * lerp(260, 150, g), 640, { w: 60, skin: BO.skin, sleeve: BO.top, sleeveLen: 0.85, pose: 'grip', mirror: sg < 0, taper: 1.5 });
    tien500(k, 960, 520, 2.2, { fold: g < 0.6 ? 'phang' : 'tamgiac' });
    phu(k, 0.1);
    quote(k, 'Gấp thành hình tam giác.', 'c', { color: AMBER, size: 64 });
  },
};

// ===== s05 — giữa tháng Chín: tai nạn ở ngã ba, xe đạp méo dưới mương · công an hỏi, không ai thấy · đám tang anh Khải =====
export const s05 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1240, 730, 1.7], ['b', 1260, 740, 1.9]], () => { ngaBa(k, { time: 'sang' }); xeDap(k, 1290, 838, 0.8, { meo: true }); }, SANG(0.36));
      tag(k, 'GIỮA THÁNG CHÍN', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1150, 660, 1.3], ['c', 1150, 680, 1.45]], () => {
        ngaBa(k, { time: 'sang' }); xeDap(k, 1290, 838, 0.8, { meo: true });
        ch(k, 1000, 790, 320, { ...BO, top: '#5a6a4a', hat: 'cap', hatColor: '#4a5a3a', view: 'side', face: 'calm', arms: 'hold', vw: 0.6 });
        ch(k, 870, 795, 300, { ...BA, view: 'side', face: 'sad', arms: 'chest' }); ch(k, 1420, 792, 300, { ...ME, view: 'side', flip: true, face: 'fear', arms: 'chest' });
      }, SANG(0.3));
      quote(k, 'Không ai thấy gì.', k.cue('b', 3.5), { size: 62, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 1000, 600, 1.05], ['end', 1000, 580, 1.15]], () => { ngaBa(k, { time: 'sang', tien: 10, vang: 10 }); tienBay(k, T(k) + 3); }, SANG(0.32));
    quote(k, 'Anh Khải.', k.cue('c', 4), { color: COLD, size: 72 });
  },
};

// ===== s06 — bố bỏ ăn · đèn pha vỡ dán băng dính, "đâm cột mốc" · bố vòng đường đê · ngã ba sáng nào cũng có tiền =====
export const s06 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const can = k.t > mix(k, 'a', 'b', 0.45);
      chup(k, can ? [[mix(k, 'a', 'b', 0.45), 1420, 735, 2.6], ['b', 1420, 730, 3.0]] : [1010, 690, 1.3], () => {
        sanToi(k, { time: 'day' });
        congNong(k, 1200, 925, 0.86, { vo: true });
        ch(k, 820, 870, 330, { ...BO, view: 'front', action: 'sit', face: 'sad', arms: 'hold' });
        banhBat(k, 900, 850, 0.5, { com: true });
      }, NGAY(0.24));
      if (can) quote(k, 'Bố bảo đâm phải cột mốc.', mix(k, 'a', 'b', 0.5), { size: 60, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      const u = tien(k, 'b', k.cue('c') - k.cue('b'), 'linear');
      chup(k, [[k.cue('b'), 420, 560, 1.5], ['c', 520, 570, 1.5]], () => { ngaBa(k, { time: 'chieu' }); congNong(k, lerp(140, 640, u), lerp(546, 580, u), 0.3, { rung: 1 }); }, CHIEU(0.45));
      tag(k, 'ĐƯỜNG ĐÊ · XA THÊM HAI CÂY SỐ', 'b');
      return;
    }
    const u = tien(k, 'c', 4, 'linear');
    chup(k, [[k.cue('c'), 1080, 720, 1.5], ['end', 1120, 730, 1.7]], () => { ngaBa(k, { time: 'sang', tien: 8, vang: 3 }); ch(k, lerp(820, 960, u), 905, 240, { ...TOI, view: 'side', action: u < 1 ? 'walk' : 'stand', face: 'calm', arms: 'down' }); }, SANG(0.3));
    quote(k, 'Sáng nào cũng có tiền rơi.', 'c', { color: AMBER, size: 62 });
  },
};

// ===== s07 — bà dặn · lũ trẻ nhắm mắt đá tiền ra xa · sáng 15/10 tôi một mình, tờ tiền dưới cột mốc · tôi nhặt =====
export const s07 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { mat(k, BA, { bg: [[900, 560, 1.5], () => sanToi(k, { time: 'day' })], face: 'angry', talk: 0.5, a: 0.3 }); quote(k, 'Đứa nào nhặt là người chết theo về.', 'a', { color: COLD, size: 60, until: 'b' }); return; }
    if (k.t < k.cue('c')) {
      const u = tien(k, 'b', k.cue('c') - k.cue('b'), 'linear');
      chup(k, [[k.cue('b'), 1060, 720, 1.5], ['c', 1080, 720, 1.6]], () => { ngaBa(k, { time: 'sang', tien: 6 }); ch(k, lerp(800, 1180, u), 905, 240, { ...TOI, top: '#8a6a4a', view: 'side', action: 'walk', face: 'sleep', arms: 'down' }); ch(k, lerp(700, 1080, u), 905, 250, { ...TOI, top: '#4a6a8a', hair: 'short', view: 'side', action: 'walk', face: 'sleep', arms: 'down' }); }, SANG(0.3));
      return;
    }
    if (k.t < k.cue('d')) {
      chup(k, [[k.cue('c'), 1040, 700, 1.7], ['d', 1060, 720, 2.0]], () => { ngaBa(k, { time: 'sang', vang: 5 }); tien500(k, 1092, 792, 0.5, { fold: 'nho', wet: true, rot: 0.3 }); ch(k, 960, 905, 245, { ...TOI, view: 'side', face: 'calm', arms: 'down', look: 0.6 }); }, SANG(0.34));
      tag(k, 'SÁNG 15 THÁNG MƯỜI', 'c');
      return;
    }
    nen(k, [1080, 760, 2.4], () => ngaBa(k, { time: 'sang', vang: 6 }), 6);
    nhatTien(k, tien(k, 'd', 2.6));
    phu(k, 0.12);
    quote(k, 'Rồi tôi nhặt.', k.cue('d', 1.2), { color: AMBER, size: 66 });
  },
};

// ===== s08 — CHƯƠNG 2: bà dọn năm bát · đếm: sáu · cất một cái vào chạn · vẫn sáu =====
export const s08 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 860, 640, 1.3], ['b', 900, 660, 1.45]], () => { nhaTrong(k, { time: 'toi' }); ch(k, 600, NHA.floor, 300, { ...BA, view: 'side', face: 'calm', arms: 'hold' }); chong(k, { bat: 5 }); }, TOI_L(0.46));
      if (k.t < k.cue('a', 3)) chapter(k, 2, 'Cái bát thừa');
      return;
    }
    if (k.t < k.cue('c')) { mamCan(k, { n: 6, dem: tien(k, k.cue('b', 2.2), 2.4, 'linear'), last: '#9fb4d0' }); quote(k, 'Sáu cái.', k.cue('b', 4), { color: COLD, size: 70, until: 'c' }); return; }
    if (k.t < mix(k, 'c', 'end', 0.5)) {
      chup(k, [[k.cue('c'), 420, 640, 1.6], ['end', 400, 650, 1.7]], () => { nhaTrong(k, { time: 'toi' }); ch(k, 470, NHA.floor, 300, { ...BA, view: 'side', flip: true, face: 'sad', arms: 'raise' }); }, TOI_L(0.5));
      return;
    }
    mamCan(k, { n: 6, com: 1, dem: tien(k, mix(k, 'c', 'end', 0.55), 2.2, 'linear'), last: '#9fb4d0' });
    quote(k, 'Trên mâm vẫn là sáu cái bát.', mix(k, 'c', 'end', 0.55), { color: COLD, size: 60 });
  },
};

// ===== s09 — bát thừa úp sấp giữa bố và Bống · lật lên: đáy đọng nước · bố buông đũa, đi ra sân =====
export const s09 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const wide = k.t < mix(k, 'a', 'b', 0.5);
      if (wide) chup(k, [[0, 960, 640, 1.3], ['b', 960, 660, 1.5]], () => trongNha(k, { bat: 6, up: true, co: { bo: { face: 'blank' }, bong: { face: 'fear' } } }), TOI_L(0.5));
      else mamCan(k, { n: 6, up: 2, com: 1 });
      quote(k, 'Úp sấp.', mix(k, 'a', 'b', 0.55), { color: COLD, size: 70, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      black(k, '#3a2c1e');
      const l = tien(k, 'b', 1.2);
      banhBat(k, 960, 720, 3.0, { up: l < 0.5, giot: l >= 0.5 });
      tayCan(k, 1560, 1180, lerp(1240, 1180, l), lerp(700, 640, l), { w: 58, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.8, pose: 'grip', old: true, taper: 1.4 });
      phu(k, 0.15);
      quote(k, 'Đáy bát còn đọng nước.', k.cue('b', 1.4), { size: 62, until: 'c' });
      return;
    }
    const di = k.t > mix(k, 'c', 'end', 0.5), u = tien(k, mix(k, 'c', 'end', 0.5), 2.5, 'linear');
    if (!di) mat(k, BO, { bg: [[960, 560, 1.5], () => nhaTrong(k, { time: 'toi' })], face: 'blank', look: 0.4, a: 0.5, l: [{ x: 960, y: 200, r: 900, warm: 0.7 }] });
    else chup(k, [1200, 640, 1.2], () => { trongNha(k, { bat: 6, up: true, co: { bo: false } }); ch(k, lerp(1000, 1560, u), NHA.floor, 330, { ...BO, view: 'side', action: 'walk', face: 'blank', arms: 'down' }); }, TOI_L(0.5));
  },
};

// ===== s10 — tôi khai thật · bà: "người ta phải theo về nhà mình mà đòi" · cả nhà tin =====
export const s10 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { mat(k, TOI, { bg: [[960, 560, 1.5], () => nhaTrong(k, { time: 'toi' })], face: 'cry', tears: 0.8, a: 0.48, l: [{ x: 960, y: 200, r: 900, warm: 0.7 }] }); return; }
    if (k.t < k.cue('c')) { mat(k, BA, { bg: [[700, 560, 1.5], () => nhaTrong(k, { time: 'toi' })], face: 'sad', talk: 0.5, tears: 0.3, a: 0.48, l: [{ x: 960, y: 200, r: 900, warm: 0.7 }] }); quote(k, 'Người ta phải theo về nhà mình mà đòi.', k.cue('b', 4), { color: COLD, size: 58, until: 'c' }); return; }
    chup(k, [[k.cue('c'), 960, 640, 1.2], ['end', 960, 660, 1.4]], () => trongNha(k, { bat: 6, up: true, co: { ba: { face: 'sad' }, bo: { face: 'blank' }, bong: { face: 'fear' }, me: { face: 'fear' }, toi: { face: 'fear' } } }), TOI_L(0.52));
    quote(k, 'Tôi cũng tin.', 'c', { size: 64 });
  },
};

// ===== s11 — sáng: trả tiền, đốt vàng mã ở ngã ba · tối: đếm năm cái, thở phào · xới cơm: cái thứ sáu, úp sấp =====
export const s11 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1060, 720, 1.5], ['b', 1080, 730, 1.7]], () => { ngaBa(k, { time: 'sang', vang: 4 }); tien500(k, 1092, 792, 0.5, { fold: 'nho', wet: true, rot: 0.3 }); ch(k, 940, 905, 300, { ...BA, view: 'side', action: 'kneel', face: 'sad', arms: 'chest' }); ch(k, 800, 910, 240, { ...TOI, view: 'side', face: 'fear', arms: 'down' }); lua(k, 1160, 840, 0.7); }, SANG(0.3));
      quote(k, 'Cháu nó dại, anh thương mà đi cho thanh thản.', k.cue('a', 5), { size: 56, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) { mamCan(k, { n: 5, dem: tien(k, 'b', 3, 'linear') }); quote(k, 'Năm cái.', k.cue('b', 3.2), { color: AMBER, size: 70, until: 'c' }); return; }
    mamCan(k, { n: 6, up: 2, com: 1, push: tien(k, 'c', k.d - k.cue('c')) });
    quote(k, 'Úp sấp.', k.cue('c', 3.5), { color: COLD, size: 72 });
  },
};
