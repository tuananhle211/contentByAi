// Kỳ Án Phố Sương · Short 2 của Hồ sơ 01 (145): minh oan người giúp việc bằng màu cây nến.
// Trọn một bước suy luận (chị Hoa nói thật), KHÔNG lộ hung thủ. Câu cuối vòng về câu đầu.
import { nguoi, bust, LIGHT, KHUE, PAL, FONT } from '/channel/pho-suong.js';
import { bietThu, banTho, BANTHO, grade, banAn, phongAn, nen, theNghiPham } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';

const VINH = { body: 'man', skin: '#e2bd98', eyes: '#2e2420', hair: 'slick', hairColor: '#1b1718', mustache: true, layers: [{ type: 'shirt', color: '#efece4', tie: '#6a1f2a' }, { type: 'suit', color: '#2f3540', tie: '#6a1f2a' }], bottom: { type: 'slacks', color: '#2a2f38' }, shoes: { type: 'oxford', color: '#1a1416' } };
const HOA = { body: 'woman', skin: '#e2b48e', eyes: '#3a2620', hair: 'pony', hairColor: '#1e1614', layers: [{ type: 'blouse', color: '#c9b8a0' }, { type: 'apron', color: '#5e6e7e' }], bottom: { type: 'slacks', color: '#3a3a42' }, shoes: { type: 'loafers', color: '#4a3a2e' } };
const after = (k, c, off = 0) => k.t > k.cue(c, off);
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 96, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 980, fx: 'fade', p: k.at(cue, 0.5), outline: '#000', outlineWidth: 12 });
const toiPhong = (k, o = {}, fn) => vframe(k, o.cx ?? 1100, () => { bietThu(k, { clock: 21.2, clockStopped: true, fire: 0, chandelier: false }); const fl = banTho(k, BANTHO.x, BANTHO.y, { watch: false, empty: true, lit: o.lit ?? [1, 0] }); if (fn) fn(); k.darkness(0.86, [...fl.filter((_, i) => (o.lit ?? [1, 0])[i]).map((f) => ({ x: f.x, y: f.y, r: 340, flicker: 1, warm: 1 })), ...(o.lights ?? [])], 'rgb(4,6,10)'); });
const den = (k) => { k.ctx.fillStyle = '#0c1014'; k.ctx.fillRect(0, 0, k.W, k.H); };
function thumb(k) { den(k); bust(k, 540, 820, 620, { ...KHUE, face: 'determined', turn: 0.2, light: { ...LIGHT.lamp, rimA: 0.8 } }); nen(k, 860, 1320, 2, 'white', 1, { holder: false }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'NẾN CỦA CHỊ', 260, 0, { size: 112 }); vl(k, 'MÀU GÌ?', 390, 0, { size: 124, color: PAL.amber }); }

export default {
  meta: {
    title: 'Cả nhà nghi người giúp việc. Cô bé 12 tuổi chỉ hỏi: nến của chị màu gì? #shorts',
    description: 'Mất điện tám phút, chiếc đồng hồ vàng trên bàn thờ biến mất, và cả nhà quay sang nghi người giúp việc mới đến. Một cô bé 12 tuổi chỉ hỏi đúng một câu: nến của chị màu gì?\n\nVụ án đầy đủ: Ai Là Hung Thủ? | Mất Điện 8 Phút, Chiếc Đồng Hồ Vàng Biến Mất, trên kênh Kỳ Án Phố Sương. Truyện trinh thám hư cấu.',
    links: [['▶ Vụ án đầy đủ', '145-dong-ho-dung-luc-9-gio-12']],
    tags: ['ai là hung thủ', 'truyện trinh thám', 'đố vui trinh thám', 'giải đố thám tử', 'thám tử nhí', 'shorts', 'kỳ án phố sương'],
    hashtags: ['shorts', 'truyentrinhtham', 'aialahungthu'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    lead: 0.15, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#05070a', privacy: 'private',
    related: '145-dong-ho-dung-luc-9-gio-12',
  },
  thumbnail: thumb,
  scenes: [
    {
      say: '{a}Cả nhà dốc túi người giúp việc ra bàn. {b}Một cô bé mười hai tuổi chỉ hỏi đúng một câu: nến của chị màu gì?',
      sfx: [['stinger', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { vframe(k, 960, () => { phongAn(k, {}); nguoi(k, 960, 1060, 640, { ...HOA, turn: 0.2, pose: 'cover', face: 'cry', light: LIGHT.lamp }); banAn(k, { food: false }); }); grade(k, 'warm', [], { vig: 0.45 }); vl(k, 'AI CŨNG NGHI CHỊ', 300, 'a'); return; }
        den(k); bust(k, 540, 820, 600, { ...KHUE, face: 'determined', turn: 0.2, talk: 0.6, light: LIGHT.lamp }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'NẾN CỦA CHỊ MÀU GÌ?', 300, 'b', { color: PAL.amber, size: 80 });
      },
    },
    {
      say: '{a}Đêm ấy mất điện tám phút. Chiếc đồng hồ vàng trên bàn thờ biến mất. {b}Người giúp việc mới đến hai tháng, lúc tối lại đứng ở phòng khách. Ai cũng nghi chị.',
      draw(k) {
        if (!after(k, 'b')) { vframe(k, BANTHO.x, () => k.group({ x: BANTHO.x, y: 640, s: 1.6 }, () => k.group({ x: -BANTHO.x, y: -640 }, () => { bietThu(k, { clock: 21.3, clockStopped: true, fire: 0 }); banTho(k, BANTHO.x, BANTHO.y, { watch: false, empty: true, lit: [1, 0] }); }))); grade(k, 'warm', [], { vig: 0.45 }); vl(k, '8 PHÚT MẤT ĐIỆN', 300, 'a'); return; }
        den(k); theNghiPham(k, 540, 820, 560, HOA, 'Chị Hoa', 'NGƯỜI GIÚP VIỆC · 2 THÁNG', ['Ở phòng khách lúc mất điện'], { face: 'cry', light: LIGHT.lamp }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'NGHI PHẠM SỐ MỘT', 300, 'b', { color: PAL.amber, size: 84 });
      },
    },
    {
      say: '{a}Chị khai: chị cầm nến lên phòng khách, và thấy ở góc chiếc đồng hồ to một đốm nến đỏ, rồi tắt phụt. {b}Ông chủ nhà gạt đi: nến bàn thờ chứ gì.',
      draw(k) {
        if (!after(k, 'b')) { const red = k.t < 3.6; toiPhong(k, { cx: 1300, lights: [{ x: 1020, y: 720, r: 320, flicker: 1, warm: 1 }, ...(red ? [{ x: 1620, y: 640, r: 120, flicker: 1, warm: 1 }] : [])] }, () => { nguoi(k, 1000, 1000, 560, { ...HOA, turn: 0.5, pose: 'hold', face: 'fear', light: LIGHT.lampR }); nen(k, 1030, 760, 0.6, 'white', 1, { holder: false }); if (red) nen(k, 1620, 700, 0.5, 'red', 1, { holder: false }); }); grade(k, 'night', [], { vig: 0.5 }); vl(k, 'MỘT ĐỐM NẾN ĐỎ', 300, 'a', { color: PAL.amber }); return; }
        den(k); bust(k, 540, 820, 560, { ...VINH, face: 'smirk', turn: 0.3, talk: 0.8, light: LIGHT.lamp }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, '"NẾN BÀN THỜ CHỨ GÌ"', 300, 'b', { size: 84 });
      },
    },
    {
      say: '{a}Cô bé hỏi từng người. Nến trong bếp chia ra, cây nào cũng trắng. {b}Nến đỏ chỉ có hai cây trên bàn thờ. Và một cây đã bị thổi tắt.',
      sfx: [['click', 'b', 0.3]],
      draw(k) {
        den(k);
        if (!after(k, 'b')) { for (let i = 0; i < 4; i++) nen(k, 300 + i * 160, 1100, 1.6, 'white', 1, { holder: false }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'NẾN BẾP: TRẮNG', 300, 'a'); return; }
        vframe(k, BANTHO.x, () => k.group({ x: BANTHO.x, y: 690, s: 2.2 }, () => k.group({ x: -BANTHO.x, y: -690 }, () => { bietThu(k, { clock: 22.5, clockStopped: true, fire: 0 }); banTho(k, BANTHO.x, BANTHO.y, { watch: false, empty: true, lit: [1, 0] }); })));
        grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'MỘT CÂY BỊ THỔI TẮT', 300, 'b', { color: PAL.amber, size: 80 });
      },
    },
    {
      say: '{a}Nến của chị màu trắng. Đốm sáng chị thấy lại màu đỏ. {b}Nghĩa là chị không nói dối. Người cầm nến đỏ đứng cạnh chiếc đồng hồ ấy, là một người khác.',
      sfx: [['heartbeat', 'b', 0.3]],
      draw(k) {
        den(k);
        if (!after(k, 'b')) { nen(k, 380, 1150, 2.4, 'white', 1, { holder: false }); nen(k, 700, 1150, 2.4, 'red', 1, { holder: false }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'TRẮNG ≠ ĐỎ', 300, 'a', { size: 120, color: PAL.amber }); return; }
        theNghiPham(k, 540, 820, 560, HOA, 'Chị Hoa', 'NÓI THẬT', [], { face: 'cry', cross: k.at('b', 1), light: LIGHT.lamp }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'MỘT NGƯỜI KHÁC', 300, 'b', { color: PAL.amber });
      },
    },
    {
      say: '{a}Muốn biết người đó là ai, hãy quay lại câu hỏi đầu tiên: {b}nến của chị màu gì?',
      tail: 0.2,
      draw(k) { den(k); bust(k, 540, 820, 600, { ...KHUE, face: 'smirk', turn: 0.2, light: { ...LIGHT.lamp, rimA: 0.8 } }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, after(k, 'b') ? 'NẾN CỦA CHỊ MÀU GÌ?' : 'NGƯỜI ĐÓ LÀ AI?', 300, 'a', { size: 80, color: PAL.amber }); },
    },
  ],
};
