// Nhân Gian Chưa Kể · Short 1 của tập 190 (Kỵ Tên): "Em chỉ nín khi gọi một cái tên không ai đặt". Skill hook-20-giay mục 2 + 5.
// Khung 0 = cái nôi + đồng hồ 1 giờ sáng; chữ hiện ngay. Mạch: em khóc đúng 1 giờ → chỉ nín khi gọi tên khác → điều kiêng đặt tên trùng người đã khuất
// → bà thắp hương, chỉ đỏ, tên xấu "cái Mít": vẫn khóc → mẹ nói mê "Na ơi, mẹ đây" → em nín → tôi gọi "Na" → vòng về: Na là ai?
// KHÔNG lộ gia phả, cô Nguyệt còn sống, giấy báo tử, cú lật. 10 giây đầu không tên người/địa danh. Dữ kiện chỉ lấy từ lời 190 + kich-ban.md.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { ME, BA, TOI, PH, PH_DEN, PH_HL, khaiSinh, ch, tayCan, boc } from '/videos/190-ky-ten/chung.js';
import { trongPhong, tayEm, huong, ban, emNgu, beEm } from '/videos/190-ky-ten/canh.js';
import { cam, vl, L1, L2, lerp } from '/videos/182-phoi-ao-qua-dem/short-kit.js';

const DEMS = (a = 0.74) => [a, [PH_DEN(), PH_HL()]];
const tien = (k, c, d) => Math.max(0, Math.min(1, (k.t - (typeof c === 'number' ? c : k.cue(c))) / d));
const after = (k, c, off = 0) => k.t > k.cue(c, off);
// Nôi + đồng hồ một giờ sáng (đêm).
function noiDem(k, o = {}) { cam(k, 1050, 470, () => trongPhong(k, { time: 'dem', gio: [1, 0], giay: true, khoc: o.khoc ?? 1, a: o.a ?? 0.025 * Math.sin((k.gt ?? 0) * 3), ...o.p }), { z: o.z ?? 1.2, sh: DEMS(), t0: o.t0, t1: o.t1 }); }
// Em bé quấn chăn có mặt ló ra (đầu bên trái bọc, mắt nhắm).
function beBe(k, x, y, s, r) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  ctx.fillStyle = '#e9c39c'; ctx.strokeStyle = '#2a1c14'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(-80, -4, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(-94, -8, 5, 0.2, Math.PI - 0.2); ctx.moveTo(-74, -8); ctx.arc(-79, -8, 5, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.fillStyle = 'rgba(230,120,110,0.35)'; ctx.beginPath(); ctx.arc(-98, 4, 6, 0, 7); ctx.arc(-72, 4, 6, 0, 7); ctx.fill();
  ctx.restore(); boc(k, x, y, s, { r });
}
// Cận mặt người trong phòng đêm (doll lớn).
function matDem(k, Pr, o = {}) {
  cam(k, 960, 560, () => {
    const { ctx } = k; ctx.save(); ctx.filter = 'blur(7px)'; k.group({ x: 960, y: 540, s: 1.5 }, () => k.group({ x: -(o.bx ?? 900), y: -520 }, () => trongPhong(k, { time: 'dem', em: o.em }))); ctx.restore();
    const info = ch(k, 960, 1320, 1050, { ...Pr, view: 'front', face: o.face ?? 'calm', talk: o.talk ?? 0, look: o.look ?? 0, arms: o.be ? 'hold' : 'down', shadow: false, phase: 0.4 });
    if (o.be) beBe(k, info.head[0] + 40, info.head[1] + 300, 2.2, -0.2);
  }, { z: 1, amt: 0.05, sh: [0.55, [{ x: 700, y: 300, r: 900, warm: 0.9 }, { x: 1300, y: 200, r: 700, warm: 0.5 }]], t0: o.t0, t1: o.t1 });
}
function thumb(k) { noiDem(k, { t0: 0, t1: 1, khoc: 0 }); vl(k, 'EM CHỈ NÍN KHI GỌI', L1, -1, PAPER); vl(k, 'MỘT CÁI TÊN KHÁC?', L2, -1, AMBER); }
// Dải tối trên cùng để chữ to không đè chữ trên giấy.
const toiTren = (k) => { const { ctx } = k, g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(18,11,7,0.88)'); g.addColorStop(0.62, 'rgba(18,11,7,0.62)'); g.addColorStop(1, 'rgba(18,11,7,0)'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = g; ctx.fillRect(0, 0, k.W, 640); ctx.restore(); };
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Em gái tôi chỉ nín khóc khi có người gọi một cái tên không ai đặt… #shorts',
    description: 'Em gái tôi khóc đúng một giờ sáng, đêm nào cũng thế, và chỉ nín khi có người gọi em bằng một cái tên không ai trong nhà đặt. Bà nội thắp hương, buộc chỉ đỏ, gọi em là cái Mít, em vẫn khóc. Rồi một đêm mẹ tôi nói mê: Na ơi, mẹ đây.\n\nBản đầy đủ: Kỵ Tên | Mẹ Đặt Tên Em Tôi Trùng Tên Một Người Cả Họ Không Dám Nhắc, trên kênh Nhân Gian Chưa Kể.',
    footer: '📖 Truyện hư cấu dựa trên tục kiêng đặt tên con trùng tên người trong họ và tục gọi trẻ bằng tên xấu. Tên người, địa danh và tình tiết đều hư cấu.\n🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.',
    links: [['▶ Bản đầy đủ: Kỵ Tên', '190-ky-ten']],
    tags: ['kỵ tên', 'trẻ sơ sinh khóc đêm', 'kiêng đặt tên con trùng tên người đã mất', 'gọi tên xấu cho trẻ', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'kyten'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '190-ky-ten',
  },
  thumbnail: thumb,
  scenes: [
    grain({
      say: '{a}Em gái tôi khóc đúng một giờ sáng, đêm nào cũng thế. {b}Và em chỉ nín khi có người gọi em bằng một cái tên không ai trong nhà đặt.',
      sfx: [['tick', 0.3, 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) noiDem(k, { z: 1.25 }); else noiDem(k, { z: 1.6, khoc: after(k, 'b', 2.5) ? 0 : 1, t0: k.cue('b') });
        vl(k, 'EM CHỈ NÍN KHI GỌI', L1, -1, PAPER); vl(k, 'MỘT CÁI TÊN KHÁC?', L2, -1, AMBER);
      },
    }),
    grain({
      say: '{a}Các cụ kiêng đặt tên con trùng tên người đã khuất trong họ. {b}Mẹ tôi lại đặt cho em đúng cái tên cả họ nội không ai dám nhắc.',
      draw(k) {
        cam(k, 960, 540, () => { ban(k); khaiSinh(k, 960, 560, 1.15, { hl: tien(k, ['b', 1], 1.4) }); }, { z: k.t < k.cue('b') ? 1 : 1.35, amt: 0.06, y1: k.t < k.cue('b') ? null : 420, t0: k.t < k.cue('b') ? 0 : k.cue('b') });
        toiTren(k);
        if (k.t < k.cue('b')) vl(k, 'KIÊNG TRÙNG TÊN', L1, 'a', AMBER); else vl(k, 'CẢ HỌ KHÔNG DÁM NHẮC', L1, 'b', COLD);
      },
    }),
    grain({
      say: '{a}Bà nội thắp hương, buộc chỉ đỏ, gọi em là cái Mít cho ma quỷ chê. {b}Một giờ sáng, em vẫn khóc.',
      draw(k) {
        if (k.t < k.cue('a', 2.2)) { cam(k, 1580, 540, () => { trongPhong(k, { time: 'dem' }); const b = ch(k, 1580, PH.floor, 315, { ...BA, view: 'side', face: 'calm', arms: 'chest', talk: 0.35 }); huong(k, b.hand[0], b.hand[1], 1); }, { z: 1.7, sh: [0.7, [PH_HL(), { x: 1580, y: 500, r: 300, warm: 1 }]] }); vl(k, 'THẮP HƯƠNG', L1, 'a', PAPER); return; }
        if (k.t < k.cue('b')) { cam(k, 960, 540, () => { const { ctx } = k; ctx.fillStyle = '#2a2420'; ctx.fillRect(-200, -200, 2400, 1500); tayEm(k, 900, 520, 1.6, { chi: tien(k, ['a', 2.4], 1.6) }); }, { amt: 0.06, t0: k.cue('a', 2.2) }); vl(k, 'CHỈ ĐỎ · TÊN XẤU', L1, ['a', 2.2], PAPER); return; }
        noiDem(k, { z: 1.25, t0: k.cue('b'), p: { ba: { x: 1130, face: 'sad', talk: 0.5, arms: 'point' } } });
        vl(k, 'EM VẪN KHÓC', L1, 'b', COLD, 120);
      },
    }),
    grain({
      say: '{a}Đêm thứ bảy, mẹ bế em, nói khẽ như nói trong mơ: Na ơi, nín đi con. Mẹ đây. {b}Em nín ngay lập tức.',
      draw(k) {
        matDem(k, ME, { be: true, face: 'sleep', talk: after(k, 'b') ? 0 : 0.35, bx: 760 });
        if (k.t < k.cue('b')) vl(k, '“NA ƠI, MẸ ĐÂY.”', L1, ['a', 2.5], AMBER); else vl(k, 'EM NÍN NGAY', L1, 'b', PAPER, 120);
      },
    }),
    grain({
      say: '{a}Mẹ bảo mẹ nói mê. Nhà tôi không có ai tên Na. {b}Đêm sau, tôi cúi xuống nôi, gọi rất khẽ: Na. {c}Em nín. Em mở mắt, nhìn lên trần nhà, như đang nhìn theo ai.',
      draw(k) {
        if (k.t < k.cue('b')) { matDem(k, ME, { be: true, face: 'blank', talk: 0.4, look: 0.5, bx: 760 }); vl(k, 'KHÔNG AI TÊN NA', L1, 'a', COLD); return; }
        if (k.t < k.cue('c')) { cam(k, 980, 520, () => trongPhong(k, { time: 'dem', khoc: after(k, 'b', 2.4) ? 0 : 1, toi: { x: 1090, view: 'side', flip: true, action: 'stand', arms: 'hold', face: 'calm' } }), { z: 1.6, sh: DEMS(0.74), t0: k.cue('b') }); vl(k, '“NA.”', L1, ['b', 2.2], AMBER, 130); return; }
        cam(k, 960, 540, () => { const { ctx } = k; ctx.fillStyle = '#1c140e'; ctx.fillRect(-200, -200, 2400, 1500); emNgu(k, 960, 520, 1.25, { d: 0.2 }); }, { amt: 0.08, t0: k.cue('c') });
        vl(k, 'NHƯ NHÌN THEO AI', L1, 'c', COLD);
      },
    }),
    grain({
      tail: 0.2,
      say: '{a}Gọi Nguyệt, em khóc. Gọi Mít, em khóc. {b}Vậy Na là ai?',
      draw(k) {
        noiDem(k, { z: 1.35, khoc: after(k, 'b') ? 0 : 1, t0: 0 });
        if (k.t < k.cue('b')) vl(k, 'NGUYỆT · MÍT: EM KHÓC', L1, 'a', COLD);
        else { vl(k, 'GỌI NA: EM NÍN', L1, 'b', PAPER); vl(k, 'NA LÀ AI?', L2, 'b', AMBER, 130); }
      },
    }),
  ],
};
export default video;
