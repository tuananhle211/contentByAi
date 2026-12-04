// Nhân Gian Chưa Kể · Short 2 của tập 182 (Phơi Áo Qua Đêm): "Ông già lạ ngồi quán, nhìn cổng nhà tôi". Skill hook-20-giay mục 2 + 5.
// Khung 0 = ông già đội mũ cối, kính buộc chun, ngồi quán nước nhìn vào ngõ; chữ hiện ngay. Mạch: mười hai năm phiên nào cũng ngồi →
// kẹo lạc gói giấy báo → bà chủ quán: người bên kia sông, chẳng mua gì → sau Tết không sang → sáng ra trên cột cổng nhúm cát ướt +
// thanh kẹo, đêm trước con chó vẫy đuôi ở cổng → câu cuối vòng về: ông là ai? KHÔNG lộ ảnh thờ / ông ngoại / cái áo.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { TOI, ONG, BA_SAU, ch, kinh, san, cat, keoLac, vien, quanNuoc, tayCan } from '/videos/182-phoi-ao-qua-dem/chung.js';
import { cam, vl, L1, L2, lerp } from '/videos/182-phoi-ao-qua-dem/short-kit.js';

const NGAY = [0.22, [{ x: 960, y: 200, r: 1800 }]], SANG = [0.34, [{ x: 1200, y: 200, r: 1700 }]], DEM = [0.7, [{ x: 1560, y: 150, r: 1500 }, { x: 1500, y: 760, r: 520 }]];
const mo = (k, px, fn) => { k.ctx.save(); k.ctx.filter = `blur(${px}px)`; try { fn(); } finally { k.ctx.restore(); } };
const tien = (k, c, d) => Math.max(0, Math.min(1, (k.t - k.cue(c)) / d));
function ongQuan(k, o = {}) {
  cam(k, 1330, 700, () => { quanNuoc(k, { time: 'day' }); const info = ch(k, 1330, 862, 300, { ...ONG, view: 'front', action: 'sit', face: 'calm', arms: 'hold', look: -0.5 }); kinh(k, info, 'old'); }, { z: o.z ?? 1.7, sh: NGAY, t0: o.t0, t1: o.t1 });
}
function canMat(k, P, o = {}) {
  cam(k, 960, 540, () => {
    mo(k, 7, () => k.group({ x: 960, y: 540, s: 1.5 }, () => k.group({ x: -(o.bx ?? 1300), y: -560 }, () => quanNuoc(k, { time: 'day' }))));
    const info = ch(k, 960, 1335, 1150, { ...P, view: 'front', face: o.face ?? 'calm', look: o.look ?? 0, talk: o.talk ?? 0, shadow: false });
    if (o.kinh) kinh(k, info, 'old');
  }, { sh: NGAY, amt: 0.05 });
}
function thumb(k) { ongQuan(k, { t0: 0, t1: 1 }); vl(k, 'ÔNG GIÀ LẠ NGỒI QUÁN', L1, -1, AMBER); vl(k, 'NHÌN CỔNG NHÀ TÔI?', L2, -1, PAPER); }
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Mười hai năm, một ông già lạ ngồi quán đầu ngõ, nhìn vào cổng nhà tôi… #shorts',
    description: 'Mười hai năm, phiên chợ nào cũng có một ông già lạ ngồi quán nước đầu ngõ, quay mặt vào cổng nhà tôi. Lần nào thấy tôi, ông cũng cho đúng một thanh kẹo lạc gói giấy báo. Rồi sau Tết, ông không sang nữa.\n\nBản đầy đủ: Phơi Áo Qua Đêm | Cái Áo Mẹ Tôi Quên Ngoài Dây Phơi, trên kênh Nhân Gian Chưa Kể.',
    footer: '📖 Truyện hư cấu dựa trên điều kiêng phơi quần áo qua đêm. Tên người, địa danh và tình tiết đều hư cấu.\n🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.',
    links: [['▶ Bản đầy đủ: Phơi Áo Qua Đêm', '182-phoi-ao-qua-dem']],
    tags: ['truyện ma', 'chuyện tâm linh', 'chuyện ông ngoại', 'truyện ma làng quê', 'phơi áo qua đêm', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'tamlinh'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '182-phoi-ao-qua-dem',
  },
  thumbnail: thumb,
  scenes: [
    grain({
      say: '{a}Mười hai năm, phiên chợ nào cũng có một ông già lạ ngồi quán nước đầu ngõ, {b}quay mặt vào cổng nhà tôi, ngồi đến trưa rồi về.',
      draw(k) {
        ongQuan(k, { z: k.t < k.cue('b') ? 1.7 : 1.25 });
        vl(k, 'ÔNG GIÀ LẠ NGỒI QUÁN', L1, -1, AMBER); vl(k, 'NHÌN CỔNG NHÀ TÔI?', L2, -1, PAPER);
      },
    }),
    grain({
      say: '{a}Ông đội mũ cối, đeo kính lão buộc sợi chun. {b}Lần nào thấy tôi, ông cũng cho đúng một thanh kẹo lạc gói giấy báo.',
      draw(k) {
        if (k.t < k.cue('b')) { canMat(k, ONG, { kinh: true, face: 'happy', look: -0.3 }); vl(k, 'KÍNH BUỘC SỢI CHUN', L1, 'a', PAPER); return; }
        const g = tien(k, 'b', 2.4);
        cam(k, 960, 540, () => {
          mo(k, 9, () => k.group({ x: 960, y: 540, s: 2.2 }, () => k.group({ x: -1300, y: -700 }, () => quanNuoc(k, { time: 'day' }))));
          tayCan(k, 1520, 180, lerp(1260, 1110, g), lerp(430, 470, g), { w: 60, skin: ONG.skin, sleeve: ONG.top, sleeveLen: 0.8, pose: 'grip', old: true, mirror: true, taper: 1.4 });
          keoLac(k, lerp(1150, 1000, g), lerp(540, 580, g), 1.25, { rot: -0.25 });
          tayCan(k, 420, 1250, lerp(700, 820, g), lerp(820, 720, g), { w: 46, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.8, pose: 'flat', taper: 1.5 });
        }, { amt: 0.05 });
        vl(k, 'ĐÚNG MỘT THANH KẸO', L1, 'b', AMBER);
      },
    }),
    grain({
      say: '{a}Bà chủ quán bảo, ông người bên kia sông, đi chuyến đò sớm nhất. {b}Chỉ gọi một chén nước chè. Chẳng mua bán gì.',
      draw(k) {
        if (k.t < k.cue('b')) { canMat(k, BA_SAU, { face: 'calm', talk: 0.5, look: 0.3, bx: 1500 }); vl(k, 'NGƯỜI BÊN KIA SÔNG', L1, 'a', PAPER); return; }
        cam(k, 1330, 650, () => { quanNuoc(k, { time: 'day' }); const info = ch(k, 1340, 862, 300, { ...ONG, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'hold' }); }, { z: 1.6, sh: NGAY, t0: k.cue('b') });
        vl(k, 'CHẲNG MUA BÁN GÌ', L1, 'b', PAPER);
      },
    }),
    grain({
      say: '{a}Sau Tết năm ấy, ông không sang nữa. {b}Rồi một sáng, trên đầu cột cổng nhà tôi có một nhúm cát còn ướt.',
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 1330, 650, () => { quanNuoc(k, { time: 'day' }); ch(k, 1610, 860, 290, { ...BA_SAU, view: 'side', flip: true, face: 'calm' }); }, { z: 1.45, sh: NGAY }); vl(k, 'GHẾ QUÁN BỎ TRỐNG', L1, 'a', PAPER); return; }
        cam(k, 1485, 500, () => { san(k, { time: 'dawn' }); cat(k, 1468, 463, 96, { wet: true, h: 30 }); }, { z: 2.4, sh: SANG, t0: k.cue('b') });
        vl(k, 'NHÚM CÁT ƯỚT', L1, 'b', COLD); vl(k, 'TRÊN CỘT CỔNG', L2, 'b', PAPER);
      },
    }),
    grain({
      say: '{a}Trên nhúm cát là một thanh kẹo lạc, gói giấy báo. {b}Đêm trước, con chó nhà tôi đứng sát cổng, vẫy đuôi, không sủa một tiếng.',
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 1470, 450, () => { san(k, { time: 'dawn' }); cat(k, 1468, 463, 96, { wet: true, h: 30 }); keoLac(k, 1466, 436, 0.42, { rot: -0.08 }); }, { z: 3.4, sh: SANG }); vl(k, 'MỘT THANH KẸO LẠC', L1, 'a', AMBER); return; }
        cam(k, 1520, 760, () => { san(k, { time: 'night' }); vien(k, 1490, 905, 0.72, { wag: 1, mom: true }); }, { z: 1.7, sh: DEM, t0: k.cue('b') });
        vl(k, 'CON CHÓ VẪY ĐUÔI', L1, 'b', PAPER); vl(k, 'KHÔNG SỦA', L2, 'b', COLD);
      },
    }),
    grain({
      tail: 0.2,
      say: '{a}Từ hồi tôi biết đi chơi ngõ, chỉ có một người cho tôi đúng thứ kẹo ấy. {b}Mười hai năm, ông chưa từng bước qua cổng nhà tôi. Vậy ông là ai?',
      draw(k) {
        if (k.t < k.cue('b')) { canMat(k, TOI, { face: 'shock', look: 0.3, bx: 1460 }); vl(k, 'CHỈ MỘT NGƯỜI', L1, 'a', PAPER); return; }
        cam(k, 1600, 640, () => san(k, { time: 'night', line: false }), { z: 1.4, sh: DEM, t0: k.cue('b') });
        vl(k, 'ÔNG LÀ AI?', L1, 'b', AMBER, 130);
      },
    }),
  ],
};
export default video;
