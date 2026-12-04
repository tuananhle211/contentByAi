// Nhân Gian Chưa Kể · Short 1 của tập 181 (Huýt Sáo Ban Đêm): "Ai huýt đáp trong bụi tre?". Skill hook-20-giay mục 2 + 5.
// Khung 0 = cậu bé đứng ở cầu ao lúc sẩm tối, bên kia bụi tre đen, vệt đèn vàng trên mặt ao; chữ hiện ngay. Âm thật: tiếng huýt sáo
// tổng hợp (huyt = câu đầu, huyt2 = câu sau có đuôi láy). Mạch: tôi huýt → bụi tre huýt câu sau → điều kiêng + đuôi láy cả làng không ai
// huýt được → ông hỏi "Nó huýt thế nào?" → ông canh đèn đến sáng → bố: câu của ông Út, mất 45 năm → vòng về: ai huýt trả lời?
// KHÔNG lộ chuyện ông bị ép huýt năm 1953, ông Cửu, hầm, vệt chân. Dữ kiện chỉ lấy từ lời 181 + kich-ban.md.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { mam } from '/channel/nhan-gian-babi.js';
import { TOI_10, ONG, BO, ME, ch, aoNha, AO, AO_DEN, buongOng, BUONG, BUONG_DEN, denHK, gianGiua, GIAN, GIAN_DEN, tayCan } from '/videos/181-huyt-sao-ban-dem/chung.js';
import { cam, vl, L1, L2, lerp } from '/videos/182-phoi-ao-qua-dem/short-kit.js';

const VET = { x: AO.den.x, y: 770, r: 300, warm: 0.6 };
const SAM = [0.56, [AO_DEN(), VET, { x: 790, y: 760, r: 260 }]];
const mo = (k, px, fn) => { k.ctx.save(); k.ctx.filter = `blur(${px}px)`; try { fn(); } finally { k.ctx.restore(); } };
function ao(k, o = {}) { cam(k, o.x ?? 980, o.y ?? 640, () => { aoNha(k, { time: o.time ?? 'sam', den: 1, suong: 0.6 }); if (o.toi !== false) ch(k, 790, AO.cau.y, 250, { ...TOI_10, view: 'side', face: o.face ?? 'fear', arms: 'down' }); }, { z: o.z ?? 1.4, sh: o.sh ?? SAM, t0: o.t0, t1: o.t1 }); }
function canMat(k, P, bg, o = {}) {
  cam(k, 960, 540, () => {
    mo(k, 7, () => k.group({ x: 960, y: 540, s: 1.5 }, () => k.group({ x: -(o.bx ?? 1000), y: -(o.by ?? 600) }, bg)));
    ch(k, 960, 1335, 1150, { ...P, view: o.view ?? 'front', face: o.face ?? 'calm', look: o.look ?? 0, talk: o.talk ?? 0, shadow: false });
  }, { sh: o.sh ?? [0.5, [{ x: 900, y: 420, r: 760, warm: 0.5 }]], amt: 0.05 });
}
function thumb(k) { ao(k, { t0: 0, t1: 1 }); vl(k, 'AI HUÝT ĐÁP', L1, -1, AMBER, 120); vl(k, 'TRONG BỤI TRE?', L2, -1, PAPER, 120); }
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Tôi huýt một câu sáo, trong bụi tre có người huýt tiếp câu sau… #shorts',
    description: 'Các cụ bảo, huýt sáo ban đêm là gọi ma về. Tôi huýt một câu sáo ngoài bờ ao, và trong bụi tre có người huýt tiếp câu sau, với cái đuôi láy cả làng không ai bắt chước được. Người duy nhất huýt được câu ấy đã mất bốn mươi lăm năm.\n\nBản đầy đủ: Huýt Sáo Ban Đêm | Ông Tôi Cấm Cả Nhà Huýt Sáo Sau Khi Trời Tối, trên kênh Nhân Gian Chưa Kể.',
    footer: '📖 Truyện hư cấu dựa trên điều kiêng huýt sáo ban đêm. Tên người, địa danh và tình tiết đều hư cấu.\n🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.',
    links: [['▶ Bản đầy đủ: Huýt Sáo Ban Đêm', '181-huyt-sao-ban-dem']],
    tags: ['huýt sáo ban đêm', 'không được huýt sáo vào ban đêm', 'kiêng huýt sáo ban đêm', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'huytsao'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '181-huyt-sao-ban-dem',
  },
  thumbnail: thumb,
  scenes: [
    grain({
      tail: 3.8,
      say: [{ text: '{a}Tôi huýt một câu sáo.', pause: 2.3 }, '{b}Trong bụi tre, có người huýt tiếp câu sau.'],
      sfx: [['huyt', ['b', -2.28], 0.9], ['huyt2', ['end', 0.2], 0.9]],
      draw(k) {
        if (k.t < k.cue('b')) ao(k, { z: 1.4 });
        else cam(k, AO.tre.x, AO.tre.y, () => aoNha(k, { time: 'sam', den: 1, suong: 0.8 }), { z: 1.9, sh: SAM, t0: k.cue('b') });
        vl(k, 'AI HUÝT ĐÁP', L1, -1, AMBER, 120); vl(k, 'TRONG BỤI TRE?', L2, -1, PAPER, 120);
      },
    }),
    grain({
      say: '{a}Các cụ bảo, huýt sáo ban đêm là gọi ma về. {b}Câu sau ấy có một cái đuôi láy rất dài, cả làng không ai bắt chước được.',
      draw(k) {
        if (k.t < k.cue('b')) { canMat(k, TOI_10, () => aoNha(k, { time: 'sam', den: 1 }), { face: 'fear', look: 0.5, bx: 1100 }); vl(k, 'HUÝT SÁO BAN ĐÊM', L1, 'a', AMBER); vl(k, 'LÀ GỌI MA VỀ', L2, 'a', COLD); return; }
        cam(k, AO.tre.x, AO.tre.y + 40, () => aoNha(k, { time: 'dem', den: 1, suong: 1 }), { z: 1.6, sh: [0.5, [AO_DEN(), VET, { x: AO.tre.x, y: AO.tre.y, r: 500 }]], t0: k.cue('b'), x1: AO.tre.x + 60 });
        vl(k, 'CẢ LÀNG KHÔNG AI', L1, 'b', PAPER); vl(k, 'HUÝT ĐƯỢC CÂU ẤY', L2, 'b', AMBER);
      },
    }),
    grain({
      say: '{a}Tôi chạy vào nhà kể. Bố quát, mẹ bảo chim kêu. {b}Chỉ có ông tôi đặt đôi đũa xuống, hỏi rất nhỏ: {q}Nó huýt thế nào?',
      draw(k) {
        if (k.t < k.cue('b')) {
          cam(k, 1060, 700, () => { gianGiua(k, { time: 'dem' }); ch(k, 1250, 905, 340, { ...BO, view: 'side', flip: true, action: 'sit', face: 'angry', talk: 0.5, arms: 'down' }); ch(k, 1120, 905, 320, { ...ME, view: 'front', action: 'sit', face: 'calm', arms: 'hold' }); ch(k, 900, 905, 255, { ...TOI_10, view: 'side', face: 'fear', arms: 'down' }); mam(k, 1060, 960, 0.8); }, { z: 1.4, sh: [0.6, [GIAN_DEN()]] });
          return;
        }
        canMat(k, ONG, () => gianGiua(k, { time: 'dem' }), { face: 'blank', talk: k.t > k.cue('q') ? 0.4 : 0, by: 560, sh: [0.6, [{ x: 960, y: 300, r: 800, warm: 0.6 }]] });
        vl(k, 'NÓ HUÝT THẾ NÀO?', L1, 'q', COLD, 110);
      },
    }),
    grain({
      say: '{a}Đêm ấy, ông không ngủ. {b}Ông ngồi bên cửa sổ, hai tay khum quanh ngọn đèn dầu, nhìn ra bụi tre đến sáng.',
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 1060, 560, () => { buongOng(k, { time: 'dem', man: 0.6 }); denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.45 }); ch(k, 1180, BUONG.floor, 320, { ...ONG, view: 'side', flip: true, action: 'sit', face: 'blank', arms: 'chest' }); }, { z: 1.3, sh: [0.74, [BUONG_DEN()]] }); return; }
        cam(k, 960, 540, () => {
          mo(k, 8, () => k.group({ x: 960, y: 540, s: 2 }, () => k.group({ x: -960, y: -520 }, () => buongOng(k, { time: 'dem', man: 0.6 }))));
          denHK(k, 960, 860, 2.4, { lit: 1, bac: 0.5 });
          for (const sg of [-1, 1]) tayCan(k, 960 + sg * 760, 1180, 960 + sg * 250, 640, { w: 60, skin: ONG.skin, sleeve: ONG.top, sleeveLen: 0.85, pose: 'grip', old: true, mirror: sg < 0, taper: 1.5 });
        }, { sh: [0.6, [{ x: 960, y: 420, r: 700, warm: 1, flicker: 1 }]], amt: 0.06 });
        vl(k, 'ÔNG CANH ĐÈN ĐẾN SÁNG', L1, 'b', AMBER);
      },
    }),
    grain({
      say: '{a}Sáng ra, bố bảo: câu sau ấy là câu của ông Út, em ruột ông tôi. {b}Ông Út đã mất bốn mươi lăm năm.',
      draw(k) {
        if (k.t < k.cue('b')) { canMat(k, BO, () => aoNha(k, { time: 'sang' }), { face: 'sad', talk: 0.5, look: -0.2, sh: [0.3, [{ x: 960, y: 200, r: 1500 }]] }); vl(k, 'CÂU CỦA ÔNG ÚT', L1, 'a', AMBER); return; }
        cam(k, GIAN.bang.x, GIAN.bang.y + 40, () => gianGiua(k, { time: 'ngay' }), { z: 2.2, sh: [0.36, [{ x: 960, y: 300, r: 900 }]], t0: k.cue('b') });
        vl(k, 'ĐÃ MẤT 45 NĂM', L1, 'b', COLD, 120);
      },
    }),
    grain({
      tail: 0.2,
      say: '{a}Vậy đêm ấy, trong bụi tre, ai đã huýt trả lời tôi?',
      draw(k) {
        ao(k, { toi: false, time: 'dem', z: 1.3, x: 1100, sh: [0.5, [AO_DEN(), VET, { x: AO.tre.x, y: AO.tre.y, r: 500 }]] });
        vl(k, 'AI ĐÃ HUÝT', L1, 'a', PAPER, 120); vl(k, 'TRẢ LỜI TÔI?', L2, 'a', AMBER, 120);
      },
    }),
  ],
};
export default video;
