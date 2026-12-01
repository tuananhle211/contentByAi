// Chuyện Nhà Bên (kênh thử `chuyen-nha-ben`) · Tập thử 02 (23/11/2026): Người chồng trở về sau 20 năm bị báo tử nhầm.
// Facebook Reels dọc 9:16 ~70 giây, nhiều giọng: tôi (con gái, người kể) female-capcut · bố anh_khoi (người dùng chọn) · chú minh_quan · mẹ china-blogger.
// Không có kẻ xấu: ai cũng đáng thương → câu hỏi chia phe "mẹ nên ở lại với ai?".
// Sổ dữ kiện: bố đi XKLĐ 2004 · giấy báo tử 2006 (tai nạn công trường; người chết là anh Lực cầm nhầm hộ chiếu) · bố nằm viện, mất giấy tờ, làm chui
// · mẹ ở vậy 5 năm, lấy chú (em trai bố) năm 2011 · bố gọi về làng được thì mẹ đã là vợ chú → chọn không về · 12 cái Tết (2013–2024) tôi nhận phong bì không tên
// · 2024 bố về vì bệnh nặng: 20 năm sau ngày đi, 13 năm sau ngày mẹ lấy chú.
import { nguoi, bust, LIGHT, PAL, FONT } from '/channel/pho-suong.js';
import { phongAn, banAn, grade, taiHien, pine } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';
import { cached } from '/channel/nhan-gian-hd.js';

const BO = { body: 'old', skin: '#d9b08c', eyes: '#3a2a22', hair: 'short', hairColor: '#b8b4ae', stubble: true, layers: [{ type: 'tee', color: '#8a8a80' }, { type: 'coat', color: '#4a5048', len: 'thigh' }], bottom: { type: 'slacks', color: '#34343a' }, shoes: { type: 'sneakers', color: '#8a8478' }, phase: 1.1 };
const CHU = { body: 'man', skin: '#dcb490', eyes: '#2e2420', hair: 'short', hairColor: '#1e1a1a', layers: [{ type: 'shirt', color: '#5a7a5a' }], bottom: { type: 'slacks', color: '#2e3038' }, shoes: { type: 'loafers', color: '#2a2020' }, phase: 2.2 };
const ME = { body: 'woman', skin: '#ecc8aa', eyes: '#3a2620', hair: 'bun', hairColor: '#2a1e1c', layers: [{ type: 'blouse', color: '#c8a8b8' }, { type: 'cardigan', color: '#7a4a5a' }], bottom: { type: 'slacks', color: '#2e2a30' }, shoes: { type: 'loafers', color: '#3a2a2a' }, phase: 3.3 };
const TOI = { body: 'woman', skin: '#f2d2b8', eyes: '#3a2620', hair: 'long', hairColor: '#1e1616', layers: [{ type: 'tee', color: '#e8e2d6' }, { type: 'denim', color: '#6a8aaa', open: 1 }], bottom: { type: 'jeans', color: '#2f3d58' }, shoes: { type: 'sneakers', color: '#ece7dc' }, phase: 4.4 };

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const L = LIGHT;
const den = (k, c = '#0e0f14') => { k.ctx.fillStyle = c; k.ctx.fillRect(-50, -50, k.W + 100, k.H + 100); };
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 84, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 1000, fx: 'fade', p: k.at(cue, 0.4), outline: '#000', outlineWidth: 12 });
const V = (fn) => (k) => vframe(k, 960, () => fn(k), { s: 1.15, y0: 150 });
// Cổng nhà quê Bắc Bộ: tường gạch, cổng sắt sơn xanh, cây chuối, sân xi măng, chiều muộn.
function congNha(k, open = 0) {
  cached(k, `cong152|${k.W}`, () => {
    const ctx = k.ctx;
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#3a4a5a'); g.addColorStop(1, '#c8a080'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 800);
    for (let i = 0; i < 5; i++) pine(ctx, 200 + i * 380, 640, 300, '#2e3a34', i + 31, k);
    ctx.fillStyle = '#6a6460'; ctx.fillRect(-50, 640, 2020, 500); ctx.fillStyle = '#8a8278'; ctx.fillRect(-50, 900, 2020, 300);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 30; c++) { ctx.fillStyle = (r + c) % 3 ? '#9a5a3e' : '#8a4e36'; ctx.fillRect(c * 70 + (r % 2) * 35 - 40, 520 + r * 30, 66, 26); }
    ctx.fillStyle = '#5a5248'; ctx.fillRect(-50, 505, 2020, 18);
    ctx.fillStyle = '#7a7268'; ctx.fillRect(700, 420, 70, 480); ctx.fillRect(1150, 420, 70, 480);
    ctx.fillStyle = '#4a7a5a'; ctx.beginPath(); ctx.ellipse(1600, 430, 160, 60, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(1680, 380, 150, 50, 0.6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#5a6a3a'; ctx.fillRect(1630, 420, 26, 300);
  });
  const { ctx } = k;
  for (const [x0, dir] of [[770, 1], [1150, -1]]) { const w = 190 * (1 - open * 0.8); ctx.fillStyle = '#2e6a6a'; ctx.fillRect(dir > 0 ? x0 : x0 - w, 470, w, 430); ctx.strokeStyle = '#1e4a4a'; ctx.lineWidth = 6; for (let i = 1; i < 6; i++) { const x = dir > 0 ? x0 + (w * i) / 6 : x0 - (w * i) / 6; ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x, 900); ctx.stroke(); } }
}
// Túi du lịch cũ.
function tui(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#4a3a2a'; ctx.beginPath(); ctx.roundRect(-70, -50, 140, 90, 16); ctx.fill(); ctx.strokeStyle = '#2a1e14'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -50, 34, Math.PI, 0); ctx.stroke(); ctx.fillStyle = '#6a5a44'; ctx.fillRect(-60, -10, 120, 8); ctx.restore(); }
function can(k, P, o = {}) {
  vframe(k, 960, () => { (o.bg ?? phongAn)(k, {}); k.ctx.fillStyle = 'rgba(10,8,12,0.5)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 470, o.s ?? 480, { ...P, face: o.face ?? 'calm', turn: o.turn ?? 0.2, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, light: o.light ?? L.lamp }); }, { s: 1.15, y0: 150 });
  if (o.flash) taiHien(k, 0.9);
  grade(k, o.look2 ?? 'warm', [], { vig: 0.5 });
}
const giayBaoTu = (k, x, y, s, p = 1) => { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.05); ctx.scale(s, s); ctx.globalAlpha = p; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = '#ece4d0'; ctx.fillRect(-300, -200, 600, 400); ctx.shadowColor = 'transparent'; ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.05); ctx.scale(s, s); ctx.globalAlpha = p; k.text('GIẤY BÁO TỬ', 0, -130, { size: 48, font: FONT.mono, weight: 500, color: '#5a1e16' }); k.text('Tai nạn lao động tại công trường', 0, -40, { size: 30, font: FONT.serif, weight: 'italic 500', color: '#2c3e5a' }); k.text('Năm 2006', 0, 20, { size: 30, font: FONT.serif, weight: 'italic 500', color: '#2c3e5a' }); ctx.strokeStyle = '#b3262a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(170, 120, 60, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); };
const phongBi = (k, x, y, s, n) => { const { ctx } = k; for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(x + (i % 4) * 150 * s - 225 * s, y + Math.floor(i / 4) * 120 * s - 120 * s); ctx.rotate((k.rand(i) - 0.5) * 0.3); ctx.scale(s, s); ctx.fillStyle = '#c4302a'; ctx.fillRect(-60, -40, 120, 80); ctx.strokeStyle = '#e8c070'; ctx.lineWidth = 4; ctx.strokeRect(-52, -32, 104, 64); ctx.fillStyle = '#e8c070'; ctx.font = '700 22px "Playfair Display"'; ctx.textAlign = 'center'; ctx.fillText('LỘC', 0, 8); ctx.restore(); } };

export default {
  meta: {
    title: 'Hai mươi năm sau giấy báo tử, bố tôi về. Người mở cổng là chú tôi, chồng mới của mẹ… #shorts',
    description: 'Bố đi xuất khẩu lao động, hai năm sau nhà nhận giấy báo tử. Mẹ ở vậy năm năm rồi lấy chú, em trai bố. Hai mươi năm sau, bố đứng trước cổng nhà.\n\nNếu là mẹ tôi, bạn sẽ ở lại với ai? Truyện hư cấu.',
    tags: ['chuyện gia đình', 'báo tử nhầm', 'xuất khẩu lao động', 'drama gia đình', 'chuyện éo le', 'chuyện cảm động', 'shorts', 'chuyện nhà bên'],
    hashtags: ['chuyengiadinh', 'chuyenele', 'shorts'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'female-capcut', speed: 1,
    voices: { bo: { omniVoice: 'default' }, chu: { omniVoice: 'minh_quan' }, me: { omniVoice: 'nguyet_nga' }, toi: { omniVoice: 'female-capcut' } },
    lead: 0.15, tail: 0.35, pause: 0.3, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#0e0f14', privacy: 'private',
  },
  thumbnail(k) {
    V((k) => { congNha(k, 0.6); nguoi(k, 960, 1000, 620, { ...BO, turn: 0, pose: 'stand', face: 'sad', light: L.dusk }); tui(k, 1090, 960, 0.8); })(k);
    grade(k, 'dusk', [], { vig: 0.45 });
    vl(k, '20 NĂM SAU GIẤY BÁO TỬ', 290, 0, { size: 74 }); vl(k, 'BỐ TÔI VỀ', 410, 0, { size: 110, color: PAL.amber });
  },
  scenes: [
    { // hook: bố đứng ở cổng, người mở cổng là chú
      say: '{a}Hai mươi năm sau ngày nhận giấy báo tử, bố tôi đứng trước cổng nhà. {b}Và người ra mở cổng, là chú tôi. Người đã lấy mẹ tôi mười ba năm nay.',
      sfx: [['creak', 'b', 0.4], ['stinger', ['b', 2.5], 0.35]],
      draw(k) {
        V((k) => { congNha(k, k.at('b', 2)); nguoi(k, 960, 1000, 620, { ...BO, turn: 0.1, pose: 'stand', face: 'sad', light: L.dusk }); tui(k, 1090, 960, 0.8); if (after(k, 'b', 1)) nguoi(k, 1260, 1010, 620, { ...CHU, turn: -0.5, pose: 'stand', face: 'shock', light: L.dusk }); })(k);
        grade(k, 'dusk', [], { vig: 0.45 });
        vl(k, '20 NĂM SAU GIẤY BÁO TỬ', 290, 0, { size: 74 }); vl(k, after(k, 'b') ? 'MỞ CỔNG: CHÚ TÔI' : 'BỐ TÔI VỀ', 410, 0, { size: after(k, 'b') ? 88 : 110, color: PAL.amber });
      },
    },
    { // quá khứ: XKLĐ, giấy báo tử, chú nuôi, mẹ lấy chú
      say: '{a}Bố đi xuất khẩu lao động năm 2004. Hai năm sau, nhà nhận giấy báo tử: tai nạn công trường. {b}Mẹ ở vậy năm năm. Chú, em trai bố, nuôi ba mẹ con tôi qua những năm khó nhất. {c}Rồi mẹ lấy chú.',
      sfx: [['heartbeat', 'a', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { den(k, '#14100c'); giayBaoTu(k, 540, 820, 1.4, k.at('a', 1)); grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'NĂM 2006', 300, 'a', { color: PAL.cold }); return; }
        V((k) => { phongAn(k, {}); nguoi(k, 760, 1040, 620, { ...CHU, turn: 0.3, pose: 'hold', face: 'smile', light: L.lamp }); nguoi(k, 1080, 1060, 440, { ...TOI, body: 'girl', turn: -0.2, face: 'calm', light: L.lamp }); if (after(k, 'c')) nguoi(k, 1300, 1040, 600, { ...ME, turn: -0.4, pose: 'hold', face: 'sad', light: L.lamp }); banAn(k, { food: true }); })(k);
        taiHien(k, 0.85); grade(k, 'warm', [], { vig: 0.5 });
        vl(k, after(k, 'c') ? 'MẸ LẤY CHÚ' : 'CHÚ NUÔI CẢ NHÀ', 300, 'b', { color: after(k, 'c') ? PAL.amber : PAL.paper });
      },
    },
    { // chú và mẹ
      say: [{ v: 'chu', text: '{a}Anh… anh còn sống?' }, { v: 'me', text: '{b}Sao anh không về? Hai mươi năm, sao anh không về?' }],
      draw(k) {
        if (!after(k, 'b')) { can(k, CHU, { face: 'shock', turn: 0.3, talk: 0.7, look2: 'dusk' }); vl(k, '"ANH CÒN SỐNG?"', 300, 'a', { color: PAL.amber }); return; }
        can(k, ME, { face: 'cry', turn: -0.3, talk: 0.8, tears: 1, look2: 'dusk' }); vl(k, '"SAO ANH KHÔNG VỀ?"', 300, 'b', { size: 80 });
      },
    },
    { // lời bố: báo tử nhầm
      say: [{ v: 'bo', text: '{a}Người chết hôm ấy là thằng Lực, nằm cạnh anh. Nó cầm nhầm hộ chiếu của anh. {b}Anh nằm viện, mất giấy tờ, phải đi làm chui nhiều năm. Đến khi gọi được về làng, thì em đã là vợ chú rồi.' }],
      sfx: [['heartbeat', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { can(k, BO, { face: 'sad', turn: 0.2, talk: 0.6, lookY: 0.4, look2: 'dusk' }); vl(k, 'BÁO TỬ NHẦM', 300, 'a', { color: PAL.amber }); return; }
        can(k, BO, { face: 'sad', turn: -0.1, talk: 0.6, tears: 0.4, flash: false, look2: 'cold' }); vl(k, '"EM ĐÃ LÀ VỢ CHÚ RỒI"', 300, 'b', { size: 76 });
      },
    },
    { // cú lật: bố chọn không về + 12 phong bì không tên
      say: [{ v: 'bo', text: '{a}Anh về thì chú mất vợ, con anh mất bố. Anh chọn ở lại bên ấy.' }, '{b}Tôi chợt nhớ: Tết nào tôi cũng nhận một phong bì lì xì không ghi tên người gửi. {c}Mười hai cái Tết.'],
      sfx: [['sparkle', 'c', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { can(k, BO, { face: 'sad', turn: 0.25, talk: 0.6, look2: 'dusk' }); vl(k, '"ANH CHỌN Ở LẠI"', 300, 'a', { color: PAL.amber }); return; }
        den(k, '#16100c'); phongBi(k, 540, 860, 1.4, Math.min(12, Math.floor(1 + (k.t - k.cue('b')) * 2)));
        grade(k, 'warm', [{ x: 540, y: 820, r: 520 }], { vig: 0.5 }); vl(k, after(k, 'c') ? '12 CÁI TẾT' : 'PHONG BÌ KHÔNG TÊN', 300, 'b', { color: after(k, 'c') ? PAL.amber : PAL.paper });
      },
    },
    { // bố về vì bệnh, xin một bữa cơm
      say: '{a}Bố về lần này, vì bác sĩ bảo bố không còn nhiều thời gian. {b}Bố chỉ xin một việc: được ngồi ăn với cả nhà một bữa cơm.',
      sfx: [['heartbeat', 'a', 0.25]],
      draw(k) {
        if (!after(k, 'b')) { can(k, TOI, { face: 'cry', turn: 0.2, tears: 1, look2: 'dusk' }); vl(k, 'KHÔNG CÒN NHIỀU THỜI GIAN', 300, 'a', { size: 56 }); return; }
        V((k) => { phongAn(k, {}); nguoi(k, 640, 1040, 620, { ...BO, turn: 0.3, pose: 'hold', face: 'smile', tears: 0.5, light: L.lamp }); nguoi(k, 900, 1040, 600, { ...ME, turn: 0.1, pose: 'hold', face: 'sad', light: L.lamp }); nguoi(k, 1150, 1040, 620, { ...CHU, turn: -0.2, pose: 'hold', face: 'sad', light: L.lamp }); nguoi(k, 1380, 1050, 560, { ...TOI, turn: -0.4, pose: 'hold', face: 'sad', light: L.lamp }); banAn(k, { food: true }); })(k);
        grade(k, 'warm', [], { vig: 0.5 }); vl(k, 'MỘT BỮA CƠM', 300, 'b', { color: PAL.amber });
      },
    },
    { // câu hỏi chia phe
      say: '{a}Mẹ tôi đứng giữa hai người đàn ông, ai cũng đã thương mẹ cả đời. {b}Nếu là mẹ tôi, bạn sẽ ở lại với ai?',
      tail: 0.4,
      draw(k) {
        V((k) => { phongAn(k, {}); k.ctx.fillStyle = 'rgba(10,8,12,0.55)'; k.ctx.fillRect(0, 0, 1920, 1080); bust(k, 960, 500, 420, { ...ME, face: 'sad', turn: 0, look: Math.sin(k.t * 0.8) * 0.8, light: L.lamp }); })(k);
        grade(k, 'warm', [], { vig: 0.5 });
        const { ctx } = k, p1 = k.at('b', 0.5), p2 = k.at(k.cue('b', 0.6), 0.5);
        ctx.save(); ctx.globalAlpha = p1; ctx.fillStyle = 'rgba(30,60,90,0.9)'; ctx.beginPath(); ctx.roundRect(60, 1050, 460, 200, 24); ctx.fill(); ctx.restore();
        ctx.save(); ctx.globalAlpha = p2; ctx.fillStyle = 'rgba(140,40,50,0.9)'; ctx.beginPath(); ctx.roundRect(560, 1050, 460, 200, 24); ctx.fill(); ctx.restore();
        k.text('VỀ VỚI BỐ', 290, 1125, { size: 50, font: FONT.serif, weight: 800, color: '#fff', p: p1, fx: 'fade' }); k.text('người chồng cũ', 290, 1190, { size: 34, font: FONT.sans, color: '#dde', p: p1, fx: 'fade' });
        k.text('Ở VỚI CHÚ', 790, 1125, { size: 50, font: FONT.serif, weight: 800, color: '#fff', p: p2, fx: 'fade' }); k.text('người đã nuôi cả nhà', 790, 1190, { size: 34, font: FONT.sans, color: '#edd', p: p2, fx: 'fade' });
        vl(k, 'MẸ NÊN Ở LẠI VỚI AI?', 300, 0, { size: 80, color: PAL.amber });
      },
    },
  ],
};
