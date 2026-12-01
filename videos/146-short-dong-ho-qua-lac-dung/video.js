// Kỳ Án Phố Sương · Short 1 của Hồ sơ 01 (145): câu đố "đồng hồ quả lắc không cần điện, sao nó dừng?".
// Lời giải trọn một bước suy luận (đồng hồ vàng ở trong thân đồng hồ quả lắc) — KHÔNG lộ hung thủ. Câu cuối vòng về câu đầu.
import { bust, LIGHT, KHUE, PAL, FONT } from '/channel/pho-suong.js';
import { bietThu, banTho, BANTHO, grandClock, clockFace, thanDongHo, grade, banAn, phongAn, theNghiPham, bangAn } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';

const VINH = { body: 'man', skin: '#e2bd98', eyes: '#2e2420', hair: 'slick', hairColor: '#1b1718', mustache: true, layers: [{ type: 'shirt', color: '#efece4', tie: '#6a1f2a' }, { type: 'suit', color: '#2f3540', tie: '#6a1f2a' }] };
const after = (k, c, off = 0) => k.t > k.cue(c, off);
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 96, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 980, fx: 'fade', p: k.at(cue, 0.5), outline: '#000', outlineWidth: 12 });
const dongHo = (k, t, stop) => vframe(k, 960, () => { k.ctx.fillStyle = '#0c0a08'; k.ctx.fillRect(0, 0, 1920, 1080); clockFace(k.ctx, 960, 560, 400, t, { rim: '#8a6a3a', sec: stop ? 41 : (k.t * 1) % 60 }); });
const phongK = (k, o = {}) => vframe(k, o.cx ?? BANTHO.x, () => { bietThu(k, { clock: 21.2, clockStopped: true, fire: 0 }); banTho(k, BANTHO.x, BANTHO.y, { watch: o.watch ?? false, empty: true, lit: [1, 0] }); });
function thumb(k) { dongHo(k, 9.2, true); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'KHÔNG CẦN ĐIỆN', 280, 0, { size: 104 }); vl(k, 'SAO NÓ DỪNG?', 410, 0, { size: 112, color: PAL.amber }); }

export default {
  meta: {
    title: 'Mất điện 8 phút. Đồng hồ quả lắc dừng ở phút thứ 2. Vì sao đó là bằng chứng? #shorts',
    description: 'Mất điện tám phút, chiếc đồng hồ quả lắc dừng ở phút thứ hai, và một chiếc đồng hồ vàng trên bàn thờ biến mất. Cả nhà tin rằng mất điện thì đồng hồ dừng. Chỉ một cô bé 12 tuổi không tin.\n\nVụ án đầy đủ: Ai Là Hung Thủ? | Mất Điện 8 Phút, Chiếc Đồng Hồ Vàng Biến Mất, trên kênh Kỳ Án Phố Sương. Truyện trinh thám hư cấu.',
    links: [['▶ Vụ án đầy đủ', '145-dong-ho-dung-luc-9-gio-12']],
    tags: ['ai là hung thủ', 'truyện trinh thám', 'đố vui trinh thám', 'giải đố thám tử', 'đồng hồ quả lắc', 'shorts', 'kỳ án phố sương'],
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
      say: '{a}Mất điện tám phút. {b}Chiếc đồng hồ quả lắc dừng ở phút thứ hai. Và chính cái kim đứng yên ấy là bằng chứng.',
      sfx: [['tick', 0.2, 0.5], ['tick', 1.2, 0.5], ['stinger', 'b', 0.35]],
      draw(k) { dongHo(k, after(k, 'b') ? 9.2 : 9 + 10 / 60 + k.t / 60, after(k, 'b')); grade(k, after(k, 'b') ? 'cold' : 'warm', [], { vig: 0.5 }); vl(k, after(k, 'b') ? 'DỪNG LÚC 9:12' : 'MẤT ĐIỆN 8 PHÚT', 300, 'a', { size: 108, color: after(k, 'b') ? PAL.amber : PAL.paper }); },
    },
    {
      say: '{a}Trong nhà có chín người. Khi đèn sáng lại, chiếc đồng hồ vàng trên bàn thờ đã biến mất. {b}Khám túi từng người một. Không ai giữ nó.',
      sfx: [['whoosh', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { vframe(k, BANTHO.x, () => k.group({ x: BANTHO.x, y: 640, s: 1.6 }, () => k.group({ x: -BANTHO.x, y: -640 }, () => { bietThu(k, { clock: 21.3, clockStopped: true, fire: 0 }); banTho(k, BANTHO.x, BANTHO.y, { watch: false, empty: true, lit: [1, 0] }); }))); grade(k, 'warm', [], { vig: 0.45 }); vl(k, 'ĐỒNG HỒ VÀNG BIẾN MẤT', 300, 'a', { size: 92 }); return; }
        vframe(k, 960, () => k.group({ x: 960, y: 860, s: 1.5 }, () => k.group({ x: -960, y: -860 }, () => { phongAn(k, {}); banAn(k, { food: false, items: (k, y) => { const c = k.ctx; [[620, '#2a2224', 120, 12], [800, '#e8e0d8', 100, 50], [980, '#7a9a7a', 92, 40], [1160, '#4a2a1c', 100, 56], [1320, '#b0302a', 32, 60]].forEach(([x, col, w, h]) => { c.fillStyle = col; c.fillRect(x - w / 2, y + 70 - h / 2, w, h); }); } }); }))); grade(k, 'warm', [], { vig: 0.45 }); vl(k, 'KHÔNG AI GIỮ NÓ', 300, 'b', { size: 100, color: PAL.amber });
      },
    },
    {
      say: '{a}Ông chủ nhà bảo: mất điện thì đồng hồ dừng chứ sao. {b}Ai cũng gật đầu. Trừ một cô bé mười hai tuổi.',
      draw(k) {
        k.ctx.fillStyle = '#0c1014'; k.ctx.fillRect(0, 0, k.W, k.H);
        if (!after(k, 'b')) { bust(k, 540, 760, 560, { ...VINH, face: 'smirk', turn: 0.3, talk: 0.8, light: LIGHT.lamp }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, '"MẤT ĐIỆN THÌ NÓ DỪNG"', 300, 'a', { size: 84 }); return; }
        bust(k, 540, 760, 600, { ...KHUE, face: 'think', turn: 0.2, look: 0.5, light: LIGHT.lamp }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'TRỪ MỘT CÔ BÉ', 300, 'b', { size: 100, color: PAL.amber });
      },
    },
    {
      say: '{a}Vì đó là đồng hồ quả lắc. Nó chạy bằng dây cót, không cần điện. {b}Nó dừng, nghĩa là có một bàn tay đã giữ quả lắc lại.',
      sfx: [['tick', 0.5, 0.4], ['tick', 1.5, 0.4]],
      draw(k) { vframe(k, 960, () => thanDongHo(k, { swing: after(k, 'b') ? 0 : 1, light: { x: 960, y: 560, r: 900 }, dark: 0.45 })); grade(k, after(k, 'b') ? 'cold' : 'warm', [], { vig: 0.5 }); vl(k, after(k, 'b') ? 'MỘT BÀN TAY' : 'CHẠY BẰNG DÂY CÓT', 300, 'a', { size: 96, color: after(k, 'b') ? PAL.amber : PAL.paper }); },
    },
    {
      say: '{a}Ai lại đi giữ quả lắc giữa lúc tối om? {b}Người cần đặt một thứ gì đó vào đúng chỗ quả lắc đung đưa.',
      sfx: [['sparkle', 'b', 0.3]],
      draw(k) { vframe(k, 1000, () => thanDongHo(k, { swing: 0, watch: after(k, 'b', 1), wax: true, light: { x: 960, y: 560, r: 800 }, dark: 0.5 })); grade(k, 'warm', [{ x: 540, y: 600, r: 300 }], { vig: 0.5 }); vl(k, after(k, 'b') ? 'NÓ Ở TRONG NÀY' : 'GIỮA LÚC TỐI OM?', 300, 'a', { size: 100, color: after(k, 'b') ? PAL.amber : PAL.paper }); },
    },
    {
      say: '{a}Chiếc đồng hồ vàng chưa từng rời khỏi căn phòng. {b}Còn ai đã treo nó vào đó, cô bé chỉ cần nhìn lại một điều: {c}mất điện tám phút.',
      tail: 0.2,
      draw(k) {
        if (!after(k, 'c')) vframe(k, 1000, () => thanDongHo(k, { swing: 0, watch: true, light: { x: 960, y: 560, r: 760 }, dark: 0.55 }));
        else dongHo(k, 9.2, true);
        grade(k, 'cold', [], { vig: 0.5 }); vl(k, after(k, 'c') ? 'MẤT ĐIỆN 8 PHÚT' : after(k, 'b') ? 'AI ĐÃ TREO NÓ VÀO?' : 'CHƯA RỜI PHÒNG', 300, 'a', { size: 100, color: after(k, 'b') ? PAL.amber : PAL.paper });
      },
    },
  ],
};
