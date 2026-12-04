// Nhân Gian Chưa Kể · Short 1 của tập 187 (Tiền Mua Đường): "Nhà năm người, sao thừa một bát?". Skill hook-20-giay mục 2 + 5.
// Khung 0 = tờ năm trăm ướt sương dưới chân cột mốc ngã ba; chữ hiện ngay. Mạch: nhặt tiền → mâm thừa bát → điều kiêng →
// bát úp sấp, đáy đọng nước → trả tiền, cúng lễ, đếm đúng năm → lại sáu, úp sấp → vòng về: người ta ở lại để tìm ai?
// KHÔNG lộ bố, đường đê, tông xe. Dữ kiện chỉ lấy từ lời 187 + kich-ban.md.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { TOI, BA, ch, ngaBa, tien500, mamTren, banhBat, NHA, nhaTrong, chong, tayCan } from '/videos/187-tien-mua-duong/chung.js';
import { trongNha, demBat, tienBay, lua, nhatTien } from '/videos/187-tien-mua-duong/canh.js';
import { cam, vl, L1, L2, lerp } from '/videos/182-phoi-ao-qua-dem/short-kit.js';

const SANG = [0.3, [{ x: 1200, y: 200, r: 1700 }]], TOI_L = [0.5, [{ x: 960, y: 230, r: 900, warm: 0.7 }]];
const tien = (k, c, d) => Math.max(0, Math.min(1, (k.t - (typeof c === 'number' ? c : k.cue(c))) / d));
function chanMoc(k, o = {}) { cam(k, 1080, 720, () => { ngaBa(k, { time: 'sang', vang: 6 }); tien500(k, 1092, 792, 0.5, { fold: 'nho', wet: true, rot: 0.3 }); }, { z: o.z ?? 2.4, sh: SANG, t0: o.t0, t1: o.t1 }); }
function mam(k, o = {}) {
  cam(k, 960, 540, () => { const { ctx } = k; ctx.fillStyle = '#5a4630'; ctx.fillRect(-200, -200, 2400, 1500); ctx.strokeStyle = '#4a3820'; ctx.lineWidth = 6; for (let x = 0; x < 1920; x += 46) { ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x, 1300); ctx.stroke(); } mamTren(k, 960, 560, 1.15, { n: o.n ?? 6, up: o.up, com: o.com ?? 1 }); if (o.dem != null) demBat(k, 960, 560, 1.15, o.n ?? 6, o.dem, { last: '#9fb4d0' }); }, { amt: 0.06 });
}
function thumb(k) { chanMoc(k, { t0: 0, t1: 1 }); vl(k, 'NHẶT TỜ TIỀN Ở NGÃ BA', L1, -1, AMBER); vl(k, 'MÂM THỪA MỘT BÁT?', L2, -1, PAPER); }
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Tôi nhặt một tờ tiền ở ngã ba, tối ấy mâm cơm thừa ra một cái bát… #shorts',
    description: 'Các cụ dặn, tiền rơi ở ngã ba là tiền mua đường của người chết, nhặt lên là người ta theo về. Năm chín tuổi tôi nhặt một tờ năm trăm đồng. Tối ấy, nhà năm người, bà tôi đếm đi đếm lại vẫn thừa ra một cái bát, úp sấp.\n\nBản đầy đủ: Tiền Mua Đường | Tờ Tiền Tôi Nhặt Ở Ngã Ba Đầu Làng, trên kênh Nhân Gian Chưa Kể.',
    footer: '📖 Truyện hư cấu dựa trên tục rải tiền mua đường. Tên người, địa danh và tình tiết đều hư cấu.\n🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.',
    links: [['▶ Bản đầy đủ: Tiền Mua Đường', '187-tien-mua-duong']],
    tags: ['tiền mua đường', 'nhặt tiền ở ngã ba', 'kiêng nhặt tiền ngã ba', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'tienmuaduong'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '187-tien-mua-duong',
  },
  thumbnail: thumb,
  scenes: [
    grain({
      say: '{a}Tôi nhặt một tờ tiền ở ngã ba. {b}Tối ấy, nhà năm người, bà tôi đếm đi đếm lại, vẫn thừa ra một cái bát.',
      draw(k) {
        if (k.t < k.cue('b')) chanMoc(k); else mam(k, { n: 6, up: 2, dem: tien(k, 'b', 3) });
        vl(k, 'NHẶT TỜ TIỀN Ở NGÃ BA', L1, -1, AMBER); vl(k, 'MÂM THỪA MỘT BÁT?', L2, -1, PAPER);
      },
    }),
    grain({
      say: '{a}Các cụ dặn, tiền rơi ở ngã ba là tiền mua đường của người chết. {b}Nhặt lên là người ta theo về.',
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 1000, 600, () => { ngaBa(k, { time: 'sang', tien: 10, vang: 10 }); tienBay(k, k.gt ?? 0); }, { z: 1.1, sh: SANG }); vl(k, 'TIỀN MUA ĐƯỜNG', L1, 'a', AMBER); return; }
        cam(k, 960, 540, () => { const { ctx } = k; ctx.save(); ctx.filter = 'blur(7px)'; k.group({ x: 960, y: 540, s: 2.2 }, () => k.group({ x: -1080, y: -760 }, () => ngaBa(k, { time: 'sang', vang: 6 }))); ctx.restore(); nhatTien(k, tien(k, 'b', 2.4)); }, { amt: 0.05 });
        vl(k, 'NGƯỜI TA THEO VỀ', L1, 'b', COLD);
      },
    }),
    grain({
      say: '{a}Cái bát thừa nằm giữa bố tôi và em gái, úp sấp. {b}Nhà tôi không bao giờ úp bát. Lật lên, đáy bát còn đọng nước.',
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 960, 700, () => trongNha(k, { bat: 6, up: true, co: { bo: { face: 'blank' }, bong: { face: 'fear' } } }), { z: 1.35, sh: TOI_L }); vl(k, 'ÚP SẤP', L1, 'a', COLD, 120); return; }
        const l = tien(k, 'b', 1.4);
        cam(k, 960, 540, () => { const { ctx } = k; ctx.fillStyle = '#3a2c1e'; ctx.fillRect(-200, -200, 2400, 1500); banhBat(k, 960, 720, 3.0, { up: l < 0.5, giot: l >= 0.5 }); tayCan(k, 1560, 1180, lerp(1240, 1180, l), lerp(700, 640, l), { w: 58, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.8, pose: 'grip', old: true, taper: 1.4 }); }, { amt: 0.05 });
        vl(k, 'ĐÁY BÁT ĐỌNG NƯỚC', L1, 'b', PAPER);
      },
    }),
    grain({
      say: '{a}Bà bắt tôi mang tờ tiền ra trả, đốt vàng mã ở ngã ba. {b}Tối ấy bà đếm, đúng năm cái. Cả nhà thở phào.',
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 1040, 720, () => { ngaBa(k, { time: 'sang', vang: 4 }); tien500(k, 1092, 792, 0.5, { fold: 'nho', wet: true, rot: 0.3 }); ch(k, 940, 905, 300, { ...BA, view: 'side', action: 'kneel', face: 'sad', arms: 'chest' }); ch(k, 800, 910, 240, { ...TOI, view: 'side', face: 'fear', arms: 'down' }); lua(k, 1160, 840, 0.7); }, { z: 1.6, sh: SANG }); vl(k, 'TRẢ TIỀN, CÚNG LỄ', L1, 'a', PAPER); return; }
        mam(k, { n: 5, com: 0, dem: tien(k, 'b', 2.6) });
        vl(k, 'ĐÚNG NĂM CÁI', L1, 'b', AMBER);
      },
    }),
    grain({
      say: '{a}Đến lúc xới cơm, cái bát thứ sáu lại nằm đấy, đúng chỗ cũ. Úp sấp. Mẹ tôi ngờ em gái nghịch. Em tôi khóc, bảo không. Ba tối liền, tối nào cũng thế.',
      draw(k) {
        mam(k, { n: 6, up: 2, dem: tien(k, 'a', 3) });
        vl(k, 'LẠI SÁU CÁI', L1, 'a', COLD, 120);
      },
    }),
    grain({
      tail: 0.2,
      say: '{a}Tiền đã trả, lễ đã cúng. {b}Vậy người ta còn ở lại nhà tôi, để tìm ai?',
      draw(k) {
        cam(k, 960, 720, () => trongNha(k, { bat: 6, up: true, co: { bo: { face: 'blank', look: 0.5 }, bong: { face: 'fear', look: -0.5 }, toi: { face: 'fear' } } }), { z: k.t < k.cue('b') ? 1.3 : 1.7, sh: TOI_L, t0: k.t < k.cue('b') ? 0 : k.cue('b') });
        vl(k, 'NGƯỜI TA Ở LẠI', L1, 'b', PAPER); vl(k, 'ĐỂ TÌM AI?', L2, 'b', AMBER, 120);
      },
    }),
  ],
};
export default video;
