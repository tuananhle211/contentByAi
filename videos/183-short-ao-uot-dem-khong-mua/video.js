// Nhân Gian Chưa Kể · Short 1 của tập 182 (Phơi Áo Qua Đêm): "Đêm không mưa, sao áo ướt sũng?". Skill hook-20-giay mục 2 + 5.
// Khung 0 = cái áo xanh ướt sũng trên dây, nước nhỏ giọt; chữ hiện ngay (cue -1). Mạch: áo ướt đêm không mưa → điều kiêng →
// nắm cát vàng → cát chỉ có ở bãi bên kia sông → phơi lại: thêm bông hoa gạo → mẹ đánh rơi rổ → câu cuối vòng về câu đầu.
// KHÔNG lộ nhãn "Khang", ông ngoại, ông già ở quán. 10 giây đầu không tên, địa danh, năm. Dữ kiện chỉ lấy từ lời 182 + kich-ban.md.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { TOI, ME, BA_NOI, LAI, ch, san, DAY, dayY, aoXanh, cat, hoaGao, benDo, BEN, doNgang, tayCan, P } from '/videos/182-phoi-ao-qua-dem/chung.js';
import { long, bun, ro } from '/videos/182-phoi-ao-qua-dem/tay.js';
import { cam, vl, L1, L2, lerp, after } from '/videos/182-phoi-ao-qua-dem/short-kit.js';

const AO_Y = dayY(DAY.ao) - 4;
const SANG = [0.38, [{ x: 1200, y: 200, r: 1700 }]], DEM = [0.66, [{ x: 1560, y: 150, r: 1500 }, { x: 1300, y: 640, r: 520 }]], NGAY = [0.2, [{ x: 960, y: 200, r: 1800 }]];
const mo = (k, px, fn) => { k.ctx.save(); k.ctx.filter = `blur(${px}px)`; try { fn(); } finally { k.ctx.restore(); } };
const tien = (k, c, d) => Math.max(0, Math.min(1, (k.t - k.cue(c)) / d));

function aoUot(k, o = {}) { cam(k, 1290, 640, () => { san(k, { time: 'dawn', vung: 1 }); aoXanh(k, DAY.ao, AO_Y, 1, { wet: 1, cop: true }); }, { z: o.z ?? 1.6, sh: SANG, t0: o.t0, t1: o.t1 }); }
function thumb(k) { aoUot(k, { t0: 0, t1: 1 }); vl(k, 'ĐÊM KHÔNG MƯA,', L1, -1, AMBER); vl(k, 'SAO ÁO ƯỚT SŨNG?', L2, -1, PAPER); }
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Đêm ấy trời không mưa, sáng ra cái áo phơi ngoài dây ướt sũng… #shorts',
    description: 'Các cụ kiêng phơi áo qua đêm, sợ người khuất mượn mặc. Đêm ấy trời không mưa, vậy mà sáng ra cái áo xanh phơi ngoài dây ướt sũng, mùi nước sông, trong túi có một nắm cát vàng.\n\nBản đầy đủ: Phơi Áo Qua Đêm | Cái Áo Mẹ Tôi Quên Ngoài Dây Phơi, trên kênh Nhân Gian Chưa Kể.',
    footer: '📖 Truyện hư cấu dựa trên điều kiêng phơi quần áo qua đêm. Tên người, địa danh và tình tiết đều hư cấu.\n🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.',
    links: [['▶ Bản đầy đủ: Phơi Áo Qua Đêm', '182-phoi-ao-qua-dem']],
    tags: ['phơi áo qua đêm', 'phơi quần áo qua đêm', 'kiêng phơi quần áo ban đêm', 'người khuất mượn áo', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'phoiaoquadem'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '182-phoi-ao-qua-dem',
  },
  thumbnail: thumb,
  scenes: [
    grain({
      say: '{a}Đêm ấy trời không mưa. {b}Vậy mà sáng ra, cái áo phơi ngoài dây nhà tôi ướt sũng, mùi nước sông.',
      sfx: [['drip', ['b', 0.4], 0.45], ['drip', ['b', 1.6], 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) cam(k, 1180, 640, () => { san(k, { time: 'dawn', nong: true }); aoXanh(k, DAY.ao, AO_Y, 1, { wet: 1 }); }, { z: 1.15, sh: SANG, x1: 1260 });
        else aoUot(k, { t0: k.cue('b') });
        vl(k, 'ĐÊM KHÔNG MƯA,', L1, -1, AMBER); vl(k, 'SAO ÁO ƯỚT SŨNG?', L2, -1, PAPER);
      },
    }),
    grain({
      say: '{a}Các cụ kiêng phơi áo qua đêm, sợ người khuất mượn mặc. {b}Trong túi áo có một nắm cát vàng, còn ướt.',
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 1330, 560, () => { san(k, { time: 'night' }); aoXanh(k, DAY.ao, AO_Y, 1, { sway: 1.4 }); }, { z: 1.25, sh: DEM }); vl(k, 'NGƯỜI KHUẤT', L1, 'a', COLD); vl(k, 'MƯỢN MẶC?', L2, 'a', PAPER); return; }
        cam(k, 960, 560, () => { mo(k, 9, () => k.group({ x: 960, y: 540, s: 2.2 }, () => k.group({ x: -1290, y: -760 }, () => san(k, { time: 'dawn' })))); long(k, 960, 560, 1.2, { sand: Math.min(1, tien(k, 'b', 1.2)), wet: true }); }, { amt: 0.05 });
        vl(k, 'MỘT NẮM CÁT', L1, 'b', AMBER);
      },
    }),
    grain({
      say: '{a}Bờ sông bên làng tôi toàn bùn đen. {b}Cát vàng mịn như thế, chỉ có ở cái bãi bên kia sông.',
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 960, 560, () => bun(k, 960, 560), { amt: 0.06 }); vl(k, 'BÊN NÀY: BÙN ĐEN', L1, 'a', PAPER); return; }
        cam(k, 1020, 520, () => { benDo(k, { time: 'sang' }); P(k.ctx, '#e0c070', 0, () => k.ctx.rect(760, BEN.xa + 6, 560, 16)); }, { z: 1.25, sh: NGAY, t0: k.cue('b') });
        vl(k, 'CÁT VÀNG Ở BÊN KIA SÔNG', L1, 'b', AMBER);
      },
    }),
    grain({
      say: '{a}Hai đêm sau, tôi lén đem cái áo ra phơi lại. {b}Sáng ra, nó lại ướt sũng. {c}Lần này, lẫn trong cát có một bông hoa gạo đỏ.',
      draw(k) {
        if (k.t < k.cue('b')) {
          cam(k, 960, 540, () => {
            mo(k, 7, () => k.group({ x: 960, y: 540, s: 2.6 }, () => k.group({ x: -1290, y: -520 }, () => san(k, { time: 'night' }))));
            P(k.ctx, null, 3, () => { k.ctx.moveTo(300, 310); k.ctx.quadraticCurveTo(960, 340, 1620, 304); }, '#1e1812');
            aoXanh(k, 960, 326, 2.3, { sway: 0.5 });
            tayCan(k, 1460, 1260, 1170, 470, { w: 46, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.85, pose: 'grip', taper: 1.5 });
          }, { sh: [0.5, [{ x: 960, y: 300, r: 900 }]] });
          vl(k, 'TÔI LÉN PHƠI LẠI', L1, 'a', PAPER); return;
        }
        if (k.t < k.cue('c')) { aoUot(k, { t0: k.cue('b'), z: 1.5 }); vl(k, 'LẠI ƯỚT SŨNG', L1, 'b', COLD); return; }
        cam(k, 960, 560, () => { mo(k, 9, () => k.group({ x: 960, y: 540, s: 2.2 }, () => k.group({ x: -1290, y: -760 }, () => san(k, { time: 'dawn' })))); long(k, 960, 560, 1.2, { sand: 1, wet: true, fn: () => hoaGao(k, 990, 560, 1.15 * Math.min(1, 0.3 + tien(k, 'c', 1.4)), { dap: 0.7, rot: 0.3 }) }); }, { amt: 0.06 });
        vl(k, 'VÀ MỘT BÔNG HOA GẠO', L1, 'c', AMBER);
      },
    }),
    grain({
      say: '{a}Bà nội tôi bảo, bên này sông làm gì có cây gạo. Cây gạo to nhất vùng ở bến bên kia. {b}Mẹ tôi nghe xong, đánh rơi cả rổ rau.',
      draw(k) {
        if (k.t < k.cue('b')) {
          cam(k, 960, 640, () => { san(k, { time: 'dawn' }); ch(k, 1040, 928, 320, { ...BA_NOI, view: 'side', flip: true, face: 'sad', talk: 0.5, arms: 'hold' }); ch(k, 800, 932, 255, { ...TOI, view: 'side', face: 'fear', arms: 'hold' }); }, { z: 1.6, sh: SANG });
          vl(k, 'BÊN NÀY SÔNG', L1, 'a', PAPER); vl(k, 'KHÔNG CÓ CÂY GẠO', L2, 'a', AMBER); return;
        }
        const f = tien(k, 'b', 0.6);
        cam(k, 1000, 780, () => { san(k, { time: 'dawn' }); ro(k, 1000, lerp(560, 880, f * f), 1.25, { rot: f * 0.5, roi: f >= 1 ? tien(k, 'b', 1.4) : 0 }); ch(k, 1180, 925, 330, { ...ME, view: 'side', flip: true, face: 'shock', arms: 'down' }); }, { z: 1.5, sh: SANG });
      },
    }),
    grain({
      tail: 0.2,
      say: '{a}Mười hai năm, mẹ tôi chưa sang sông lần nào. {b}Vậy ai đã mặc cái áo ấy, lội qua sông, trong một đêm trời không mưa?',
      draw(k) {
        if (k.t < k.cue('b')) {
          cam(k, 560, 560, () => { benDo(k, { time: 'chieu' }); doNgang(k, 1080, 830, 1, { part: 'back' }); ch(k, 1270, 800, 300, { ...LAI, view: 'side', flip: true, vw: 0 }); doNgang(k, 1080, 830, 1, { part: 'front' }); ch(k, 380, 668, 300, { ...ME, view: 'side', flip: true, face: 'sad', arms: 'hold' }); }, { z: 1.2, sh: [0.45, [{ x: 1700, y: 300, r: 1300, warm: 1 }]] });
          vl(k, '12 NĂM KHÔNG SANG SÔNG', L1, 'a', PAPER); return;
        }
        cam(k, 1330, 560, () => { san(k, { time: 'night' }); aoXanh(k, DAY.ao, AO_Y, 1, { sway: 1.2 }); }, { z: 1.3, sh: DEM, t0: k.cue('b') });
        vl(k, 'AI ĐÃ MẶC CÁI ÁO ẤY?', L1, 'b', AMBER);
      },
    }),
  ],
};
export default video;
