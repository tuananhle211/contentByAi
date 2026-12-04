// Nhân Gian Chưa Kể · Short 2 của tập 187 (Tiền Mua Đường): "Ai rải tiền ở ngã ba mỗi đêm?". Skill hook-20-giay mục 2 + 5.
// Khung 0 = tiền mới ướt sương rải ở mép mương cạnh cột mốc; chữ hiện ngay. Mạch: tiền mới mỗi sáng → ngờ bà bán xôi → "người ấy
// đến bằng đường đê" → tôi nấp sau đống gạch → người từ đê xuống rải tiền, quỳ → đèn xe tải quét qua → "tôi nhận ra" → vòng về.
// KHÔNG nói ra người ấy là bố, không lộ tai nạn. Dữ kiện chỉ lấy từ lời 187 + kich-ban.md.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { TOI, BO, BA_HEN, ch, ngaBa, denXe } from '/videos/187-tien-mua-duong/chung.js';
import { cam, vl, L1, L2, lerp } from '/videos/182-phoi-ao-qua-dem/short-kit.js';

const SANG = [0.3, [{ x: 1200, y: 200, r: 1700 }]];
const DEM = (more = []) => [0.84, [{ x: 1500, y: 140, r: 1000, a: 0.6 }, ...more]];
const tien = (k, c, d) => Math.max(0, Math.min(1, (k.t - (typeof c === 'number' ? c : k.cue(c))) / d));
function tienMoi(k, o = {}) { cam(k, 1250, 770, () => ngaBa(k, { time: 'sang', tien: 12 }), { z: o.z ?? 2.2, sh: SANG, t0: o.t0, t1: o.t1 }); }
function thumb(k) { tienMoi(k, { t0: 0, t1: 1 }); vl(k, 'AI RẢI TIỀN', L1, -1, AMBER, 120); vl(k, 'Ở NGÃ BA MỖI ĐÊM?', L2, -1, PAPER); }
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Sáng nào ngã ba đầu làng cũng có tiền mới, đêm ấy tôi trốn ra rình… #shorts',
    description: 'Ngã ba đầu làng tôi sáng nào cũng có tiền mới, rải đúng chỗ một người vừa chết. Đêm nào cũng có người ra đấy rải. Đêm ấy tôi trốn ra, nấp sau đống gạch vỡ, và gần một giờ sáng có một người từ phía đê đi xuống.\n\nBản đầy đủ: Tiền Mua Đường | Tờ Tiền Tôi Nhặt Ở Ngã Ba Đầu Làng, trên kênh Nhân Gian Chưa Kể.',
    footer: '📖 Truyện hư cấu dựa trên tục rải tiền mua đường. Tên người, địa danh và tình tiết đều hư cấu.\n🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.',
    links: [['▶ Bản đầy đủ: Tiền Mua Đường', '187-tien-mua-duong']],
    tags: ['tiền mua đường', 'rải tiền ngã ba', 'truyện ma', 'chuyện tâm linh', 'truyện ma làng quê', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'tamlinh'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '187-tien-mua-duong',
  },
  thumbnail: thumb,
  scenes: [
    grain({
      say: '{a}Ngã ba đầu làng tôi, sáng nào cũng có tiền mới, rải đúng chỗ một người vừa chết. {b}Đêm nào cũng có người ra đấy rải.',
      draw(k) {
        if (k.t < k.cue('b')) tienMoi(k); else cam(k, 980, 640, () => ngaBa(k, { time: 'dem' }), { z: 1.15, sh: DEM([{ x: 1060, y: 760, r: 380 }]), t0: k.cue('b') });
        vl(k, 'AI RẢI TIỀN', L1, -1, AMBER, 120); vl(k, 'Ở NGÃ BA MỖI ĐÊM?', L2, -1, PAPER);
      },
    }),
    grain({
      say: '{a}Cả làng ngờ bà bán xôi đầu ngã ba, người có con trai chết ở chính chỗ ấy. {b}Bà bảo, bà chỉ rải mỗi rằm, mùng một.',
      draw(k) {
        cam(k, 380, 720, () => { ngaBa(k, { time: 'sang' }); ch(k, 420, 822, 290, { ...BA_HEN, view: 'side', flip: true, action: 'sit', face: k.t < k.cue('b') ? 'sad' : 'calm', talk: k.t > k.cue('b') ? 0.5 : 0, arms: 'hold' }); ch(k, 300, 830, 245, { ...TOI, view: 'side', face: 'fear', arms: 'down' }); }, { z: 1.9, sh: SANG });
        vl(k, 'BÀ BÁN XÔI?', L1, 'a', PAPER, 120); vl(k, 'CHỈ RẰM, MÙNG MỘT', L2, 'b', AMBER);
      },
    }),
    grain({
      say: '{a}Bà ghé tai tôi: người rải ấy không đi lối làng. {b}Người ấy đến bằng đường đê.',
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 380, 720, () => { ngaBa(k, { time: 'sang' }); ch(k, 420, 822, 290, { ...BA_HEN, view: 'side', flip: true, action: 'sit', face: 'fear', talk: 0.5, tilt: -10, arms: 'hold' }); ch(k, 300, 830, 245, { ...TOI, view: 'side', face: 'fear', arms: 'down' }); }, { z: 2.2, sh: SANG }); return; }
        cam(k, 420, 560, () => ngaBa(k, { time: 'chieu' }), { z: 1.5, sh: [0.45, [{ x: 1700, y: 300, r: 1300, warm: 1 }]], t0: k.cue('b'), x1: 560 });
        vl(k, 'NGƯỜI ẤY ĐẾN', L1, 'b', PAPER); vl(k, 'BẰNG ĐƯỜNG ĐÊ', L2, 'b', COLD);
      },
    }),
    grain({
      say: '{a}Đêm ấy, tôi trốn ra ngã ba, nấp sau đống gạch vỡ. {b}Gần một giờ sáng, có một người từ phía đê đi xuống.',
      draw(k) {
        if (k.t < k.cue('b')) { const u = tien(k, 0, k.cue('b') - 0.4); cam(k, 640, 780, () => { ngaBa(k, { time: 'dem', gach: false }); ch(k, lerp(420, 650, u), lerp(1000, 905, u), 240, { ...TOI, view: 'side', action: u < 1 ? 'walk' : 'kneel', face: 'fear', arms: 'chest' }); ngaBa(k, { time: 'dem', chiGach: true }); }, { z: 1.6, sh: [0.72, [{ x: 1500, y: 140, r: 1200 }, { x: 680, y: 820, r: 340 }]] }); return; }
        const u = tien(k, 'b', 4);
        cam(k, 820, 660, () => { ngaBa(k, { time: 'dem', gach: false }); ch(k, lerp(360, 1000, u), lerp(600, 800, Math.min(1, u * 1.6)), 330, { ...BO, view: 'side', action: u < 1 ? 'walk' : 'stand', face: 'blank', arms: 'down' }); ngaBa(k, { time: 'dem', chiGach: true }); }, { z: 1.2, sh: DEM(), t0: k.cue('b') });
        vl(k, 'MỘT NGƯỜI', L1, 'b', COLD, 120); vl(k, 'TỪ PHÍA ĐÊ', L2, 'b', PAPER, 110);
      },
    }),
    grain({
      say: '{a}Người ấy rải tiền, từng tờ một, rồi quỳ xuống, dập đầu xuống mặt đường. {b}Một chiếc xe tải chạy qua, đèn pha quét ngang.',
      sfx: [['whoosh', ['b', 0.6], 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) { const q = k.t > k.cue('a', 2.6); cam(k, 1060, 740, () => ngaBa(k, { time: 'dem', gach: false, tien: q ? 8 : 3 }) || ch(k, 1020, 805, 330, { ...BO, view: 'side', action: q ? 'kneel' : 'stand', face: 'blank', arms: q ? 'chest' : 'point', tilt: q ? 18 : 0 }), { z: 1.7, sh: DEM() }); vl(k, 'QUỲ XUỐNG', L1, 'a', PAPER, 120); return; }
        const u = tien(k, k.cue('b', 0.4), 2.4);
        cam(k, 1000, 700, () => { ngaBa(k, { time: 'dem', gach: false, tien: 8 }); ch(k, 1020, 805, 330, { ...BO, view: 'side', action: 'kneel', face: 'blank', arms: 'chest', tilt: 18 }); denXe(k, u, 1); ngaBa(k, { time: 'dem', chiGach: true }); }, { z: 1.3, sh: DEM([{ x: -400 + u * 2700, y: 660, r: 700 * Math.sin(u * Math.PI) + 1, warm: 0.6 }]) });
      },
    }),
    grain({
      tail: 0.2,
      say: '{a}Trong ánh đèn ấy, tôi nhận ra cái áo, cái lưng hơi gù. {b}Người đêm nào cũng rải tiền ở ngã ba là ai?',
      draw(k) {
        cam(k, 960, 540, () => { const { ctx } = k; ctx.save(); ctx.filter = 'blur(6px)'; k.group({ x: 960, y: 540, s: 1.6 }, () => k.group({ x: -1060, y: -680 }, () => ngaBa(k, { time: 'dem' }))); ctx.restore(); ch(k, 960, 1335, 1150, { ...BO, view: 'side', face: 'cry', tears: 0.8, arms: 'cover', shadow: false }); }, { sh: [0.5, [{ x: 1300, y: 500, r: 900, warm: 0.8 }]], amt: 0.05 });
        vl(k, 'NGƯỜI ẤY LÀ AI?', L1, 'b', AMBER, 120);
      },
    }),
  ],
};
export default video;
