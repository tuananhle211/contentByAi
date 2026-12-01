// Chuyện Nhà Bên (kênh thử, id `chuyen-nha-ben`, 23/11/2026) · Tập thử 01: Bố chia nhà, con gái chỉ được chiếc đồng hồ cũ.
// Định dạng Facebook Reels: dọc 9:16, ~75 giây, NHIỀU GIỌNG (người kể Mai + bố + anh Hùng + chị dâu Loan), cú lật + câu hỏi chia phe.
// Giọng (đo cao độ mẫu 23/11): Mai female-capcut (~270 Hz) · bố anh_khoi (~122 Hz — người dùng chọn 23/11; thien_tam nghe giọng Nam) · Hùng minh_quan (~158 Hz) · Loan review-phim (~267 Hz).
// Không dùng giọng nhái người thật (ngoc_ngan).
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { phongAn, banAn, grade, taiHien } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';

// ---------- nhân vật (đồ hiện đại, mỗi người một màu) ----------
const BO = { body: 'old', skin: '#e6c0a0', eyes: '#3a2a22', hair: 'old', hairColor: '#dcd8d2', glasses: 'round', glassesColor: '#6a5a4a', layers: [{ type: 'shirt', color: '#e8e2d4' }, { type: 'cardigan', color: '#6a4a36' }], bottom: { type: 'slacks', color: '#3a3836' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 1.3 };
const HUNG = { body: 'man', skin: '#e2bd98', eyes: '#2e2420', hair: 'short', hairColor: '#1b1718', layers: [{ type: 'shirt', color: '#3e5f8a' }], bottom: { type: 'slacks', color: '#2a2f38' }, shoes: { type: 'oxford', color: '#1a1416' }, phase: 2.4 };
const LOAN = { body: 'woman', skin: '#f3d6be', eyes: '#4a2a22', hair: 'perm', hairColor: '#3a2420', layers: [{ type: 'blouse', color: '#d98a9a' }], bottom: { type: 'skirt', color: '#2e2a36', len: 0.5 }, legs: '#e8c8b0', shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 3.5 };
const MAI = { body: 'woman', skin: '#f0cfb4', eyes: '#4a2a22', hair: 'clip', hairColor: '#241a18', clipColor: '#3a5a4a', layers: [{ type: 'blouse', color: '#e8dccb' }, { type: 'cardigan', color: '#3e6a5a' }], bottom: { type: 'slacks', color: '#2e3038' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 4.6 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
// Chữ to khung dọc: Playfair, viền đen; vùng y≈1420 để trống cho phụ đề.
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 84, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.4), outline: '#000', outlineWidth: 12 });
const tag = (k, text, cue = 0) => k.text(text, k.W / 2, 1290, { size: 40, font: FONT.mono, weight: 500, color: PAL.amber, fx: 'fade', p: k.at(cue, 0.5) });
// Cận mặt dọc trên nền ấm mờ.
function can(k, P, o = {}) {
  vframe(k, 960, () => { phongAn(k, {}); k.ctx.fillStyle = 'rgba(10,8,12,0.5)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 480, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, light: L.lamp }); if (o.fn) o.fn(k); }, { s: 1.15, y0: 150 });
  grade(k, 'warm', [], { vig: 0.5 });
}
// Hộp đồng hồ: open 0..1, velvet (lớp nhung cộm), so (sổ tiết kiệm lộ ra).
function hopDongHo(k, x, y, s = 1, o = {}) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = '#4a2a1c'; ctx.beginPath(); ctx.roundRect(-160, -40, 320, 120, 14); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#7a1f26'; ctx.beginPath(); ctx.roundRect(-140, -30, 280, 96, 10); ctx.fill();
  if (o.velvet) { ctx.fillStyle = '#8e2a30'; ctx.beginPath(); ctx.ellipse(40, 10, 90, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; ctx.stroke(); }
  if (o.so) { ctx.fillStyle = '#2e5a8a'; ctx.beginPath(); ctx.roundRect(-110, -20 - o.so * 60, 150, 96, 6); ctx.fill(); k.text('SỔ TIẾT KIỆM', -35, 10 - o.so * 60, { size: 16, font: FONT.mono, weight: 500, color: '#e8e0c8' }); ctx.fillStyle = '#efe6d0'; ctx.save(); ctx.rotate(0.12); ctx.fillRect(50, -30 - o.so * 40, 90, 70); ctx.restore(); }
  if (o.watch !== false && !o.so) { ctx.fillStyle = '#b8bcc6'; ctx.beginPath(); ctx.arc(-50, 18, 34, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#f2ecdc'; ctx.beginPath(); ctx.arc(-50, 18, 26, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#2a2226'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-50, 18); ctx.lineTo(-50, 2); ctx.moveTo(-50, 18); ctx.lineTo(-38, 24); ctx.stroke(); ctx.fillStyle = '#5a3a2a'; ctx.fillRect(-58, 50, 16, 30); ctx.fillRect(-58, -44, 16, 30); }
  const op = o.open ?? 1; ctx.fillStyle = '#5a3424'; ctx.beginPath(); ctx.roundRect(-160, -40 - 110 * op, 320, 110 * op + 6, 14); ctx.fill();
  ctx.restore();
}

export default {
  meta: {
    title: 'Bố chia nhà: anh trai được căn nhà 3 tầng, tôi chỉ được chiếc đồng hồ cũ… #shorts',
    description: 'Bố chia nhà. Anh trai được căn nhà ba tầng, còn tôi — đứa con gái gửi tiền về nuôi bố suốt ba mươi năm — chỉ được một chiếc đồng hồ cũ. Ba tháng sau bố mất, tôi mới mở chiếc hộp ra.\n\nNếu là bạn, bạn sẽ chia như bố tôi hay chia đều ngay từ đầu? Truyện hư cấu.',
    tags: ['chuyện gia đình', 'chia tài sản', 'chia nhà', 'drama gia đình', 'chuyện cảm động', 'con gái', 'người cha', 'shorts', 'chuyện nhà bên'],
    hashtags: ['chuyengiadinh', 'chiataisan', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'female-capcut', speed: 1,
    voices: { bo: { omniVoice: 'anh_khoi' }, hung: { omniVoice: 'minh_quan' }, loan: { omniVoice: 'review-phim' }, mai: { omniVoice: 'female-capcut' } },
    lead: 0.15, tail: 0.35, pause: 0.3, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    vframe(k, 960, () => { phongAn(k, {}); nguoi(k, 960, 1040, 640, { ...BO, turn: 0, pose: 'hold', face: 'blank', light: L.lamp }); banAn(k, { food: false, items: (k, y) => hopDongHo(k, 760, y + 60, 0.8, { open: 0.8 }) }); }, { s: 1.15, y0: 150 });
    grade(k, 'warm', [], { vig: 0.45 });
    vl(k, 'ANH TRAI: NHÀ 3 TẦNG', 300, 0, { size: 82 }); vl(k, 'TÔI: 1 CHIẾC ĐỒNG HỒ', 420, 0, { size: 82, color: PAL.amber });
  },
  scenes: [
    { // hook: kết quả chia nhà (khung đầu = thumbnail)
      say: '{a}Bố tôi chia nhà. {b}Anh trai được căn nhà ba tầng. {c}Còn tôi, đứa con gái gửi tiền về nuôi bố suốt ba mươi năm, được đúng một chiếc đồng hồ cũ.',
      sfx: [['click', 'b', 0.3], ['stinger', 'c', 0.35]],
      draw(k) {
        vframe(k, 960, () => {
          phongAn(k, {});
          nguoi(k, 720, 1020, 640, { ...HUNG, turn: 0.4, pose: 'hold', face: after(k, 'b') ? 'smile' : 'calm', light: L.lamp });
          nguoi(k, 960, 1030, 620, { ...BO, turn: 0, pose: 'hold', face: 'blank', light: L.lamp });
          nguoi(k, 1200, 1020, 610, { ...MAI, turn: -0.4, pose: 'cross', face: after(k, 'c') ? 'shock' : 'calm', light: L.lamp });
          banAn(k, { food: false, items: (k, y) => hopDongHo(k, 960, y + 60, 0.8, { open: after(k, 'c') ? 0.8 : 0 }) });
        }, { s: 1.15, y0: 150 });
        grade(k, 'warm', [], { vig: 0.45 });
        vl(k, 'ANH TRAI: NHÀ 3 TẦNG', 300, 0, { size: 82 }); vl(k, 'TÔI: 1 CHIẾC ĐỒNG HỒ', 420, 0, { size: 82, color: PAL.amber });
      },
    },
    { // nhà anh trai lên tiếng
      say: [{ v: 'hung', text: '{a}Bố tính thế là phải rồi. Con ở với bố, con lo cho bố.' }, { v: 'loan', text: '{b}Con gái đi lấy chồng rồi, thì là người nhà người ta chứ.' }],
      draw(k) {
        if (!after(k, 'b')) { can(k, HUNG, { face: 'smirk', turn: 0.3, talk: 0.8 }); vl(k, 'ANH TRAI', 300, 0, { color: PAL.amber }); return; }
        can(k, LOAN, { face: 'smirk', turn: -0.3, talk: 0.8, look: -0.5 }); vl(k, 'CHỊ DÂU', 300, 'b', { color: PAL.amber });
      },
    },
    { // Mai hỏi bố; bố chỉ nói về chiếc đồng hồ; Mai bỏ về
      say: [{ v: 'mai', text: '{a}Bố, ba mươi năm, tháng nào con cũng gửi tiền về. Bố có nhớ không?' }, { v: 'bo', text: '{b}Cái đồng hồ ấy, bố đeo bốn mươi năm. Con cầm lấy.' }, '{c}Tôi đặt chiếc hộp xuống bàn, đi thẳng ra cửa. Không chào bố.'],
      sfx: [['creak', ['c', 2], 0.35]],
      draw(k) {
        if (!after(k, 'b')) { can(k, MAI, { face: 'angry', turn: -0.25, talk: 0.8, tears: 0.3 }); vl(k, '"BỐ CÓ NHỚ KHÔNG?"', 300, 'a', { size: 78 }); return; }
        if (!after(k, 'c')) { can(k, BO, { face: 'sad', turn: 0.2, talk: 0.5, lookY: 0.4 }); vl(k, 'BỐ', 300, 'b', { color: PAL.amber }); return; }
        const u = k.at('c', 4, 'linear');
        vframe(k, 960, () => { phongAn(k, {}); nguoi(k, 960, 1030, 620, { ...BO, turn: 0.2, pose: 'stand', face: 'sad', light: L.lamp }); nguoi(k, 1260 + u * 500, 1020, 610, { ...MAI, turn: 0.6, walk: (1260 + u * 500) / 9, face: 'angry', light: L.lamp }); banAn(k, { food: false, items: (k, y) => hopDongHo(k, 960, y + 60, 0.8, { open: 0 }) }); }, { s: 1.15, y0: 150 });
        grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'KHÔNG CHÀO BỐ', 300, 'c');
      },
    },
    { // ba tháng sau: mở hộp
      say: '{a}Ba tháng sau, bố mất. {b}Dọn đồ trong tủ, tôi mới mở chiếc hộp đồng hồ ra. Lớp nhung đỏ bên trong hơi cộm lên.',
      sfx: [['heartbeat', 'b', 0.3], ['click', ['b', 2.5], 0.35]],
      draw(k) {
        if (!after(k, 'b')) { den(k, '#08090c'); vl(k, 'BA THÁNG SAU', 760, 'a', { size: 96 }); vl(k, 'BỐ MẤT', 900, k.cue('a', 1), { size: 96, color: PAL.cold }); return; }
        den(k, '#1a120c'); hopDongHo(k, 540, 820, 2.6, { open: k.at('b', 2), velvet: after(k, 'b', 3) });
        grade(k, 'warm', [{ x: 540, y: 760, r: 520 }], { vig: 0.5 }); vl(k, 'LỚP NHUNG HƠI CỘM', 300, k.cue('b', 3), { size: 78 });
      },
    },
    { // cú lật: sổ tiết kiệm + thư của bố
      say: ['{a}Dưới lớp nhung là một cuốn sổ tiết kiệm, kẹp trong tờ di chúc viết tay của bố.', { v: 'bo', text: '{b}Con gái của bố. Tiền con gửi về, bố không tiêu đồng nào. Bố sống bằng lương hưu là đủ. {c}Ba trăm sáu mươi tháng, bố gửi hết vào đây cho con. Căn nhà để anh con, vì nó còn vợ con phải lo. Còn con, bố chỉ sợ con không có chỗ dựa.' }],
      sfx: [['sparkle', 'a', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { den(k, '#1a120c'); hopDongHo(k, 540, 860, 2.6, { open: 1, so: k.at('a', 1.5) }); grade(k, 'warm', [{ x: 540, y: 760, r: 520 }], { vig: 0.5 }); vl(k, 'SỔ TIẾT KIỆM', 300, 'a', { color: PAL.amber }); return; }
        // thư viết tay + bóng bố mờ phía sau (hồi ức)
        vframe(k, 960, () => { phongAn(k, {}); bust(k, 960, 470, 440, { ...BO, face: 'smile', turn: 0.15, talk: 0.4, light: L.lamp }); }, { s: 1.15, y0: 150 });
        taiHien(k, 0.85);
        const { ctx } = k; ctx.save(); ctx.translate(540, 1100); ctx.rotate(-0.04); ctx.fillStyle = 'rgba(242,234,214,0.95)'; ctx.fillRect(-420, -150, 840, 300); ctx.restore();
        const lines = ['Con gái của bố,', 'tiền con gửi về bố không tiêu đồng nào.', '360 tháng, bố gửi hết vào đây cho con.'];
        lines.forEach((l, i) => k.text(l, 540, 1010 + i * 80, { size: 40, font: FONT.serif, weight: 'italic 600', color: '#2c3e5a', maxWidth: 780, fx: 'fade', p: k.at(k.cue(i < 2 ? 'b' : 'c', i * 1.2), 0.6) }));
        grade(k, 'warm', [], { vig: 0.5 });
      },
    },
    { // con số + hối hận
      say: '{a}Hơn hai tỷ đồng. Từng đồng tôi gửi về, bố giữ lại cho tôi. {b}Còn tôi, tôi đã giận bố đến tận ngày bố mất.',
      sfx: [['heartbeat', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { den(k, '#1a120c'); hopDongHo(k, 540, 980, 2.2, { open: 1, so: 1 }); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'HƠN 2 TỶ ĐỒNG', 420, 'a', { size: 110, color: PAL.amber }); return; }
        can(k, MAI, { face: 'cry', turn: 0.2, tears: 1, lookY: 0.5 }); vl(k, 'TÔI ĐÃ GIẬN BỐ', 300, 'b');
      },
    },
    { // câu hỏi chia phe
      say: '{a}Nếu là bạn, bạn sẽ chia như bố tôi, giữ bí mật đến cuối cùng, {b}hay chia đều ngay từ đầu?',
      tail: 0.4,
      draw(k) {
        den(k, '#0e0f14');
        vframe(k, 960, () => { phongAn(k, {}); k.ctx.fillStyle = 'rgba(10,8,12,0.55)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 500, 420, { ...MAI, face: 'sad', turn: 0, light: L.lamp }); }, { s: 1.15, y0: 150 });
        grade(k, 'warm', [], { vig: 0.5 });
        const { ctx } = k, p1 = k.at('a', 0.5), p2 = k.at('b', 0.5);
        ctx.save(); ctx.globalAlpha = p1; ctx.fillStyle = 'rgba(30,60,90,0.9)'; ctx.beginPath(); ctx.roundRect(60, 1050, 460, 200, 24); ctx.fill(); ctx.restore();
        ctx.save(); ctx.globalAlpha = p2; ctx.fillStyle = 'rgba(140,40,50,0.9)'; ctx.beginPath(); ctx.roundRect(560, 1050, 460, 200, 24); ctx.fill(); ctx.restore();
        k.text('CHIA NHƯ BỐ', 290, 1125, { size: 50, font: FONT.serif, weight: 800, color: '#fff', p: p1, fx: 'fade' }); k.text('giữ bí mật', 290, 1190, { size: 34, font: FONT.sans, color: '#dde', p: p1, fx: 'fade' });
        k.text('CHIA ĐỀU', 790, 1125, { size: 50, font: FONT.serif, weight: 800, color: '#fff', p: p2, fx: 'fade' }); k.text('ngay từ đầu', 790, 1190, { size: 34, font: FONT.sans, color: '#edd', p: p2, fx: 'fade' });
        vl(k, 'BẠN CHỌN BÊN NÀO?', 300, 0, { size: 84, color: PAL.amber });
      },
    },
  ],
};
