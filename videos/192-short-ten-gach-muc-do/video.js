// Nhân Gian Chưa Kể · Short 2 của tập 190 (Kỵ Tên): "Gia phả: một dòng gạch mực đỏ, không có ngày giỗ". Skill hook-20-giay mục 2 + 5.
// Khung 0 = trang gia phả, dòng gạch mực đỏ; chữ hiện ngay. Mạch: người chết nào cũng có giỗ → một dòng gạch đỏ không có giỗ → "cô út mất lâu rồi"
// → ba ngày tuổi cũng có giỗ: người ta gạch tên người sống → bà cụ quán nước: bị đuổi đi từ năm 87 → mẹ đặt tên em trùng tên ấy, em khóc 1 giờ sáng
// → vòng về: cái tên em chịu nghe là của ai? KHÔNG lộ Na, giấy báo tử, hộp thư. 10 giây đầu không tên người/địa danh/năm.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { nha } from '/channel/nhan-gian-ke.js';
import { gocDa, DA } from '/channel/nhan-gian-babi.js';
import { BO, TOI, BA_NUOC, PH_DEN, PH_HL, giaPha, khaiSinh, ch } from '/videos/190-ky-ten/chung.js';
import { trongPhong, ban } from '/videos/190-ky-ten/canh.js';
import { cam, vl, L1, L2 } from '/videos/182-phoi-ao-qua-dem/short-kit.js';

const tien = (k, c, d) => Math.max(0, Math.min(1, (k.t - (typeof c === 'number' ? c : k.cue(c))) / d));
const after = (k, c, off = 0) => k.t > k.cue(c, off);
// Trang gia phả trên bàn: o.fx, o.fy = điểm nhìn (toạ độ thế giới) · o.z phóng · o.hl.
// Dải tối trên cùng để chữ to không đè chữ trên giấy.
const toiTren = (k) => { const { ctx } = k, g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(18,11,7,0.88)'); g.addColorStop(0.62, 'rgba(18,11,7,0.62)'); g.addColorStop(1, 'rgba(18,11,7,0)'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = g; ctx.fillRect(0, 0, k.W, 640); ctx.restore(); };
function trang(k, o = {}) { cam(k, o.fx ?? 1180, o.fy ?? 540, () => { ban(k, '#2a1c14'); giaPha(k, 960, 540, 1.3, { hl: o.hl }); }, { z: o.z ?? 1.25, amt: 0.07, t0: o.t0, t1: o.t1, sh: [0.4, [{ x: o.fx ?? 1180, y: 520, r: 700, warm: 0.6 }]] }); toiTren(k); }
// Cận mặt (doll lớn) trên nền nhoè fnBg.
function matCan(k, Pr, fnBg, o = {}) {
  cam(k, 960, 560, () => {
    const { ctx } = k; ctx.save(); ctx.filter = 'blur(7px)'; k.group({ x: 960, y: 540, s: 1.5 }, () => k.group({ x: -(o.bx ?? 960), y: -(o.by ?? 520) }, fnBg)); ctx.restore();
    ch(k, 960, 1320, 1050, { ...Pr, view: 'front', face: o.face ?? 'calm', talk: o.talk ?? 0, look: o.look ?? 0, arms: 'down', shadow: false, phase: 0.4 });
  }, { z: 1, amt: 0.05, sh: [o.a ?? 0.4, o.l ?? [{ x: 960, y: 250, r: 1300, warm: 0.5 }]], t0: o.t0, t1: o.t1 });
}
function thumb(k) { trang(k, { fx: 1260, fy: 640, z: 1.6, t0: 0, t1: 1 }); vl(k, 'GẠCH TÊN MỰC ĐỎ', L1, -1, PAPER); vl(k, 'SAO KHÔNG CÓ GIỖ?', L2, -1, AMBER); }
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Trong gia phả họ tôi, chỉ một người bị gạch tên mà không có ngày giỗ… #shorts',
    description: 'Trong cuốn gia phả họ tôi, người chết nào cũng có ngày giỗ, kể cả đứa trẻ mất khi mới ba ngày tuổi. Chỉ có một dòng bị gạch mực đỏ, mà không có ngày giỗ. Cả nhà bảo cô út mất lâu rồi. Vậy mà năm em gái tôi ra đời, mẹ tôi đặt cho em đúng cái tên ấy.\n\nBản đầy đủ: Kỵ Tên | Mẹ Đặt Tên Em Tôi Trùng Tên Một Người Cả Họ Không Dám Nhắc, trên kênh Nhân Gian Chưa Kể.',
    footer: '📖 Truyện hư cấu dựa trên tục kiêng đặt tên con trùng tên người trong họ. Tên người, địa danh và tình tiết đều hư cấu.\n🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.',
    links: [['▶ Bản đầy đủ: Kỵ Tên', '190-ky-ten']],
    tags: ['gia phả', 'kỵ tên', 'gạch tên khỏi gia phả', 'kiêng đặt tên con trùng tên người đã mất', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'giapha'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '190-ky-ten',
  },
  thumbnail: thumb,
  scenes: [
    grain({
      say: '{a}Trong cuốn gia phả họ tôi, người chết nào cũng có ngày giỗ. {b}Chỉ có một dòng bị gạch mực đỏ, mà không có ngày giỗ.',
      sfx: [['scratch', ['b', 0.4], 0.3]],
      draw(k) {
        if (k.t < k.cue('b')) trang(k, { fx: 740, fy: 560, z: 1.45, hl: 'gio' }); else trang(k, { fx: 1260, fy: 640, z: 1.6, t0: k.cue('b') });
        vl(k, 'GẠCH TÊN MỰC ĐỎ', L1, -1, PAPER); vl(k, 'SAO KHÔNG CÓ GIỖ?', L2, -1, AMBER);
      },
    }),
    grain({
      say: '{a}Cả nhà bảo cô út mất lâu rồi. {b}Nhưng trên bàn thờ không có ảnh cô. Ngày giỗ trong họ, không ai nhắc đến cô.',
      draw(k) {
        if (k.t < k.cue('b')) { matCan(k, BO, () => trongPhong(k, { time: 'dem' }), { face: 'sad', talk: 0.5, look: -0.3, bx: 1500, a: 0.6, l: [{ x: 700, y: 300, r: 900, warm: 0.9 }, { x: 1300, y: 200, r: 700, warm: 0.5 }] }); vl(k, '“MẤT LÂU RỒI.”', L1, 'a', PAPER); return; }
        cam(k, 930, 470, () => nha(k, { time: 'day', incense: true }), { z: 1.6, amt: 0.08, t0: k.cue('b'), sh: [0.38, [{ x: 930, y: 450, r: 900, warm: 0.6 }]] });
        vl(k, 'KHÔNG CÓ ẢNH CÔ', L1, 'b', COLD);
      },
    }),
    grain({
      say: '{a}Kể cả đứa trẻ mất khi mới ba ngày tuổi cũng có ngày giỗ. {b}Người ta không gạch tên người chết bằng mực đỏ. {c}Người ta gạch tên người sống.',
      sfx: [['heartbeat', ['c', 0.3], 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) { trang(k, { fx: 700, fy: 760, z: 1.7, hl: 'gio' }); vl(k, 'BA NGÀY TUỔI VẪN CÓ GIỖ', L1, 'a', PAPER); return; }
        trang(k, { fx: 1260, fy: 640, z: k.t < k.cue('c') ? 1.6 : 2.1, t0: k.t < k.cue('c') ? k.cue('b') : k.cue('c') });
        if (k.t < k.cue('c')) vl(k, 'KHÔNG GẠCH NGƯỜI CHẾT', L1, 'b', PAPER); else vl(k, 'GẠCH TÊN NGƯỜI SỐNG', L1, 'c', AMBER);
      },
    }),
    grain({
      say: '{a}Bà cụ bán nước đầu làng chỉ nói với tôi một câu: {b}con ấy chửa hoang, ông mày đuổi đi từ năm tám bảy. Đừng hỏi nữa.',
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 1400, 600, () => { gocDa(k, { time: 'day' }); ch(k, DA.quan - 40, 900, 290, { ...BA_NUOC, view: 'side', action: 'sit', face: 'calm', arms: 'hold' }); ch(k, DA.quan - 260, 905, 315, { ...TOI, view: 'side', face: 'calm', arms: 'down' }); }, { z: 1.3, sh: [0.25, [{ x: 960, y: 200, r: 1800 }]] }); vl(k, 'QUÁN NƯỚC ĐẦU LÀNG', L1, 'a', PAPER); return; }
        matCan(k, BA_NUOC, () => gocDa(k, { time: 'day' }), { face: 'blank', talk: 0.55, look: -0.3, bx: 1430, by: 560, a: 0.3, t0: k.cue('b') });
        vl(k, 'BỊ ĐUỔI ĐI TỪ NĂM 87', L1, 'b', COLD);
      },
    }),
    grain({
      say: '{a}Vậy mà năm em gái tôi ra đời, mẹ tôi đặt cho em đúng cái tên ấy. {b}Và từ đêm ấy, đúng một giờ sáng, em khóc.',
      sfx: [['tick', ['b', 1.5], 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 960, 540, () => { ban(k); khaiSinh(k, 960, 560, 1.15, { hl: tien(k, ['a', 2], 1.4) }); }, { z: 1.3, amt: 0.07, y1: 420 }); toiTren(k); vl(k, 'MẸ ĐẶT ĐÚNG TÊN ẤY', L1, 'a', AMBER); return; }
        cam(k, 1050, 470, () => trongPhong(k, { time: 'dem', gio: [1, 0], giay: true, khoc: 1, a: 0.025 * Math.sin((k.gt ?? 0) * 3) }), { z: 1.25, t0: k.cue('b'), sh: [0.74, [PH_DEN(), PH_HL()]] });
        vl(k, 'MỘT GIỜ SÁNG', L1, 'b', COLD, 120);
      },
    }),
    grain({
      tail: 0.2,
      say: '{a}Cô út tôi chưa từng chết. {b}Vậy cái tên em tôi chịu nghe lúc một giờ sáng, là tên của ai?',
      draw(k) {
        trang(k, { fx: 1260, fy: 640, z: after(k, 'b') ? 1.9 : 1.6, t0: after(k, 'b') ? k.cue('b') : 0 });
        vl(k, 'CÔ CHƯA TỪNG CHẾT', L1, 'a', PAPER);
        if (after(k, 'b')) vl(k, 'TÊN CỦA AI?', L2, 'b', AMBER, 130);
      },
    }),
  ],
};
export default video;
