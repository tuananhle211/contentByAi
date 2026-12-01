// Chuyện Ma Phố Sương · Short 2 của truyện 01 (148): bình gốm mười chín cành mimosa (cảnh s14–s17 của tập dài).
// Một bà mẹ mười chín năm đặt khăn len đỏ trên ghế đá cho đứa con gái đã mất; sáng ra chỉ còn một cành mimosa.
// KHÔNG lộ ông Tư, không nói ai lấy khăn. Câu cuối ("ai đã lấy chiếc khăn trên ghế đá?") vòng về câu đầu.
import { BA_THUC, HIEN, ho, phongThuc, mat, nha17, zoom, black, after, nguoi, bust, LIGHT, PAL, FONT, HO_LIGHT } from '/videos/148-co-gai-di-nho-xe-khan-len-do/chung.js';
import { hoDem, HO, khanLen, mimosa, taiHien, fogBand, grade, xeBong } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';

const BEN = HO.bench.x; // ghế đá dưới cột đèn (mặt ghế ≈ y 828)
const BA_1977 = { ...BA_THUC, hairColor: '#5a5450' }; // bà năm 1977 (48 tuổi): tóc chưa bạc hẳn
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 96, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 980, fx: 'fade', p: o.p ?? k.at(cue, 0.5), outline: '#000', outlineWidth: 12 });
// Khung dọc: vframe + đổi setTransform(1,0,0,1,0,0) (grade, taiHien trong ho()/phongThuc()/mat()) về hệ toạ độ của khung,
// để lớp màu, viền tối, khung phim hồi tưởng phủ đúng vùng 1920×1080 đã đặt vào khung dọc.
const vf = (k, cx, fn, o) => vframe(k, cx, () => {
  const ctx = k.ctx, M = ctx.getTransform(), st = ctx.setTransform;
  ctx.setTransform = function (...a) { return a.length === 6 && a[0] === 1 && a[1] === 0 && a[2] === 0 && a[3] === 1 && a[4] === 0 && a[5] === 0 ? st.call(this, M) : st.apply(this, a); };
  try { fn(); } finally { delete ctx.setTransform; }
}, o);
const push = (k, a = 0.06) => 1 + a * Math.min(1, k.t / Math.max(1, k.d));
const fog = (k, seed = 1) => { fogBand(k, 900, 0.38, '#c8d4d8', seed); fogBand(k, 640, 0.22, '#c8d4d8', seed + 3, 9); };
// Ghế đá đêm sương, có/không chiếc khăn (khung mở và khung kết giống nhau để vòng lặp liền).
const gheDem = (k, khan, s = 1) => vf(k, BEN, () => zoom(k, BEN, 820, s, () => ho(k, { time: 'night' }, () => { if (khan) khanLen(k, BEN, 812, 0.8, { wet: true }); fog(k); })));

function thumb(k) {
  black(k, '#05070a');
  vf(k, BEN, () => zoom(k, BEN, 820, 1.15, () => ho(k, { time: 'night' }, () => { khanLen(k, BEN - 30, 812, 0.85, { wet: true }); mimosa(k, BEN + 150, 822, 0.7, { rot: -1.5, n: 16 }); fog(k); })));
  k.text('TRUYỆN MA ĐÀ LẠT', k.W / 2, 190, { size: 44, font: FONT.sans, weight: 800, color: PAL.amber, outline: '#000', outlineWidth: 8 });
  vl(k, 'AI LẤY CHIẾC KHĂN', 300, 0, { p: 1, size: 100 });
  vl(k, 'SUỐT 19 NĂM?', 430, 0, { p: 1, size: 118, color: PAL.amber });
}

export default {
  meta: {
    title: 'Mười chín năm bà để khăn cho con gái đã mất. Sáng ra chỉ còn một cành hoa. Ai lấy? #shorts',
    description: 'Mười chín năm, cứ đúng đêm ấy, một bà mẹ ở Đà Lạt lại đặt một chiếc khăn len đỏ trên ghế đá bờ hồ cho đứa con gái đã mất. Sáng ra khăn biến mất, chỉ còn một cành mimosa. Năm nay, chiếc khăn về tận cổng nhà bà.\n\nTruyện đầy đủ: Truyện Ma Đà Lạt | Cô Gái Đi Nhờ Xe Để Quên Chiếc Khăn Len Đỏ, trên kênh Chuyện Ma Phố Sương. Truyện ma hư cấu, mọi nhân vật đều không có thật.',
    links: [['▶ Truyện đầy đủ', '148-co-gai-di-nho-xe-khan-len-do']],
    tags: ['truyện ma đà lạt', 'truyện ma cảm động', 'chuyện ma có thật', 'truyện ma', 'khăn len đỏ', 'hoa mimosa', 'shorts', 'chuyện ma phố sương'],
    hashtags: ['shorts', 'truyenma', 'dalat'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    lead: 0.15, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#05070a', privacy: 'private',
    related: '148-co-gai-di-nho-xe-khan-len-do',
  },
  thumbnail: thumb,
  scenes: [
    {
      say: '{a}Mười chín năm, bà để một chiếc khăn len đỏ trên ghế đá bờ hồ, cho đứa con gái đã mất. {b}Sáng nào khăn cũng biến mất, chỉ còn một cành hoa.',
      sfx: [['wind', 0, 0.3], ['stinger', 'b', 0.35]],
      draw(k) {
        if (!after(k, 'b')) { gheDem(k, true, 1 + 0.05 * Math.min(1, k.t / Math.max(1, k.cue('b')))); vl(k, 'MƯỜI CHÍN NĂM', 300, 0, { p: 1, size: 104 }); vl(k, 'MỘT CHIẾC KHĂN ĐỎ', 420, 0, { p: 1, size: 76, color: PAL.amber }); return; }
        vf(k, BEN, () => zoom(k, BEN + 60, 820, 1.5 + 0.1 * k.at('b', 4, 'linear'), () => ho(k, { time: 'dawn' }, () => { mimosa(k, BEN + 90, 822, 0.75, { rot: -1.5, n: 16 }); fog(k, 2); })));
        vl(k, 'CHỈ CÒN MỘT CÀNH HOA', 300, 'b', { size: 84, color: PAL.amber });
      },
    },
    {
      say: '{a}Một đêm sương năm 1977, con bé mười bảy tuổi đi mua hoa cho mẹ, quên khăn ở nhà. {b}Bà cầm khăn đợi ở cổng đến gần sáng.',
      sfx: [['whoosh', 0, 0.25]],
      draw(k) {
        if (!after(k, 'b')) {
          vf(k, 960, () => zoom(k, 960, 560, push(k), () => {
            hoDem(k, { time: 'night' }); fogBand(k, 760, 0.3, '#c8d4d8', 4);
            bust(k, 900, 500, 340, { ...HIEN, face: 'smile', turn: 0.35, look: 0.3, light: LIGHT.night });
            fogBand(k, 980, 0.35, '#c8d4d8', 5); grade(k, 'night', HO_LIGHT); taiHien(k, 1);
            for (let i = 0; i < 3; i++) mimosa(k, 1030 + i * 26, 1060, 1.35, { rot: -0.3 + i * 0.22, n: 18 }); // bó hoa vẫn vàng giữa hồi ức xám
          }));
          vl(k, 'MỘT ĐÊM SƯƠNG, 1977', 300, 'a', { size: 84 }); return;
        }
        vf(k, 960, () => {
          nha17(k, { dark: true }, () => { nguoi(k, 900, 1030, 600, { ...BA_1977, turn: 0.15, pose: 'hold', face: 'sad', light: LIGHT.night }); fogBand(k, 960, 0.4, '#c8d4d8', 6); });
          taiHien(k, 1); khanLen(k, 900, 1030 - 364, 0.55, { letter: false }); // khăn của con, màu đỏ giữa hồi ức
        });
        vl(k, 'ĐỢI Ở CỔNG ĐẾN SÁNG', 300, 'b', { size: 84 });
      },
    },
    {
      say: '{a}Con bé nằm lại bên chiếc ghế đá ấy. {b}Từ năm sau, cứ đêm ấy, bà đan một chiếc khăn mới, đặt lên ghế đá, {c}dặn khẽ: con quàng vào mà về.',
      sfx: [['drip', 0, 0.3], ['wind', 'c', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { vf(k, BEN, () => zoom(k, BEN, 820, push(k, 0.08), () => { ho(k, { time: 'night' }, () => fog(k, 7)); taiHien(k, 1); })); vl(k, 'CHIẾC GHẾ ĐÁ ẤY', 300, 'a'); return; }
        if (!after(k, 'c')) {
          vf(k, 1040, () => ho(k, { time: 'night' }, () => {
            nguoi(k, 900, HO.road, 600, { ...BA_THUC, turn: 0.55, pose: 'hold', face: 'sad', light: LIGHT.night });
            k.ctx.save(); k.ctx.globalAlpha = k.at('b', 1.2); khanLen(k, BEN, 812, 0.8); k.ctx.restore();
            fog(k, 8);
          }));
          vl(k, 'MỖI NĂM MỘT CHIẾC KHĂN', 300, 'b', { size: 80 }); return;
        }
        vf(k, 960, () => mat(k, BA_THUC, { bg: 'ho', face: 'sad', talk: 0.45, tilt: -5, turn: 0.3, light: LIGHT.night }));
        vl(k, '"CON QUÀNG VÀO MÀ VỀ"', 300, 'c', { size: 80, color: PAL.cold });
      },
    },
    {
      say: '{a}Cành hoa ấy là mimosa, loài hoa con bé thích nhất. {b}Bà cắm từng cành vào một chiếc bình gốm.',
      sfx: [['chime', 'a', 0.25], ['click', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) {
          vf(k, BEN, () => zoom(k, BEN + 60, 810, 1.9 + 0.15 * k.at('a', 4, 'linear'), () => ho(k, { time: 'dawn' }, () => { mimosa(k, BEN + 90, 822, 0.75, { rot: -1.5, n: 16 }); fog(k, 9); })));
          vl(k, 'MIMOSA', 300, 'a', { size: 120, color: PAL.amber }); vl(k, 'LOÀI HOA CON BÉ THÍCH NHẤT', 430, k.cue('a', 1.2), { size: 60 }); return;
        }
        const n = Math.max(1, Math.round(19 * k.at('b', 3.2, 'inOut'))); // từng cành, tua nhanh qua các năm
        vf(k, 1450, () => zoom(k, 1450, 480, 1.7, () => phongThuc(k, { vase: n })));
        vl(k, 'TỪNG CÀNH MỘT', 300, 'b', { size: 88 });
      },
    },
    {
      say: '{a}Mười chín cành. {b}Mười chín năm, bà tin con mình đã về.',
      sfx: [['heartbeat', 'a', 0.35]],
      draw(k) {
        if (!after(k, 'b')) { vf(k, 1450, () => zoom(k, 1480, 470, 2.1 + 0.15 * k.at('a', 3, 'linear'), () => phongThuc(k, { vase: 19 }))); vl(k, '19 CÀNH', 300, 'a', { size: 130, color: PAL.amber }); return; }
        vf(k, 960, () => mat(k, BA_THUC, { bg: 'thuc', face: 'calm', tears: 0.35, turn: 0.2, tilt: -4, light: LIGHT.lamp }));
        vl(k, '19 NĂM', 300, 'b', { size: 120, color: PAL.amber }); vl(k, 'BÀ TIN CON ĐÃ VỀ', 430, k.cue('b', 1), { size: 72 });
      },
    },
    {
      say: '{a}Năm nay, khăn về tận cổng nhà bà. {q}Bà bảo: con bé mang trả lại. {b}Vậy mười chín năm qua, ai đã lấy chiếc khăn trên ghế đá?',
      sfx: [['creak', 'a', 0.3], ['stinger', 'q', 0.4], ['wind', 'b', 0.3]],
      tail: 0.2,
      draw(k) {
        if (!after(k, 'q')) {
          vf(k, 1100, () => zoom(k, 1250, 900, push(k, 0.12), () => nha17(k, { dark: true }, () => {
            xeBong(k, 1250, 1040, 1.1, { dir: -1, rider: false, passenger: 0, light: false });
            khanLen(k, 1300, 893, 0.5, { mode: 'draped', year: 1997, wet: true });
            fogBand(k, 960, 0.42, '#c8d4d8', 10);
          })));
          vl(k, 'VỀ TẬN CỔNG NHÀ BÀ', 300, 'a', { size: 84 }); return;
        }
        if (!after(k, 'b')) { vf(k, 960, () => mat(k, BA_THUC, { bg: 'nha17', face: 'calm', talk: 0.4, tears: 0.3, turn: 0.25, light: LIGHT.day })); vl(k, '"CON BÉ MANG TRẢ LẠI"', 300, 'q', { size: 80, color: PAL.cold }); return; }
        gheDem(k, false, 1 + 0.05 * k.at('b', 3, 'linear'));
        vl(k, 'AI ĐÃ LẤY CHIẾC KHĂN', 290, 'b', { size: 72 }); vl(k, 'SUỐT 19 NĂM?', 420, k.cue('b', 0.8), { size: 104, color: PAL.amber });
      },
    },
  ],
};
