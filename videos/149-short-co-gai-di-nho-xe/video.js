// Chuyện Ma Phố Sương · Short 1 của truyện 01 (148 "Cô Gái Đi Nhờ Xe Để Quên Chiếc Khăn Len Đỏ").
// Khoảnh khắc ma đi nhờ xe (s05–s07) + chiếc khăn thứ hai mươi (s13). KHÔNG lộ ông Tư, KHÔNG lộ 19 chiếc khăn trên gác,
// không nói ai lấy khăn. Không vẽ mặt cô gái: chỉ bóng mờ quay lưng, bàn tay tái, khăn đỏ. Câu cuối vòng về câu đầu.
import { nguoi, LIGHT, KHANH, PAL, FONT, BA_THUC, black, zoom, glow, ho, nha17, mat } from '/videos/148-co-gai-di-nho-xe-khan-len-do/chung.js';
import { fogBand, grade, khanLen, mimosa, xeBong } from '/channel/pho-suong-canh.js';
import { vframe } from '/channel/nhan-gian.js';

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const vl = (k, text, y, cue = 0, o = {}) => k.text(text, k.W / 2, y, { size: o.size ?? 96, font: FONT.serif, weight: 800, color: o.color ?? PAL.paper, maxWidth: 980, fx: 'fade', p: o.p ?? k.at(cue, 0.5), outline: '#000', outlineWidth: 12 });
const FOG = '#b8c6d0';

// Khung dọc. grade()/mat()/ho()/nha17() gọi setTransform(identity) để tô toàn khung 1920×1080 → trong vframe sẽ lệch
// (chỉ tô tới y 1080 của khung dọc, viền tối lệch tâm). Bỏ qua lệnh reset đó trong lúc vẽ để chúng tô đúng theo khung cảnh.
function khung(k, cx, fn, o) {
  vframe(k, cx, () => {
    const c = k.ctx, st = c.setTransform;
    c.setTransform = function (...a) { if (a.length === 6 && a[0] === 1 && a[1] === 0 && a[2] === 0 && a[3] === 1 && a[4] === 0 && a[5] === 0) return; return st.apply(this, a); };
    try { fn(); } finally { delete c.setTransform; }
  }, o);
}

// Bóng cô gái trong sương: quay lưng, tóc dài che hết, áo len trắng, váy dài; khăn đỏ giữ màu. Không mặt.
function bongCo(k, x, y, h, a = 0.5, o = {}) {
  const c = k.ctx, u = h / 100;
  c.save(); c.translate(x, y); c.scale(u, u); c.globalAlpha *= a;
  c.fillStyle = '#6a6e7e'; c.beginPath(); c.moveTo(-12, -52); c.lineTo(12, -52); c.lineTo(17, -3); c.lineTo(-17, -3); c.closePath(); c.fill();
  c.fillStyle = '#9aa4ae'; c.fillRect(-8, -3, 5, 3); c.fillRect(3, -3, 5, 3);
  c.fillStyle = '#e4e2dc'; c.beginPath(); c.moveTo(-13, -53); c.quadraticCurveTo(-15, -74, -10, -81); c.lineTo(10, -81); c.quadraticCurveTo(15, -74, 13, -53); c.closePath(); c.fill();
  for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 10, -80); c.quadraticCurveTo(d * 17, -66, d * 15, -51); c.lineTo(d * 12, -51); c.quadraticCurveTo(d * 13, -66, d * 8, -76); c.fill(); }
  c.fillStyle = '#d6e0e6'; for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 13.5, -48.5, 2.2, 3, 0, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = '#1a1416'; c.beginPath(); c.ellipse(0, -89, 7, 8.5, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(-7, -90); c.quadraticCurveTo(-9, -74, -6, -64); c.lineTo(6, -64); c.quadraticCurveTo(9, -74, 7, -90); c.fill();
  c.restore();
  if (o.scarf === false) return;
  c.save(); c.translate(x, y); c.scale(u, u); c.globalAlpha *= Math.max(0.8, a); c.fillStyle = '#b3262a';
  c.beginPath(); c.roundRect(-9, -82, 18, 5, 2); c.fill();
  const w = Math.sin((k.gt ?? 0) * 1.6) * 1.2; c.beginPath(); c.moveTo(3, -79); c.quadraticCurveTo(5 + w, -70, 4 + w, -60); c.lineTo(8 + w, -60); c.quadraticCurveTo(9 + w, -70, 8, -80); c.fill();
  c.restore();
}

// Bàn tay tái lạnh vịn eo (dir 1: ngón chỉ sang phải). Cổ tay áo len trắng mờ dần ra ngoài khung.
function tay(k, x, y, s, dir) {
  const c = k.ctx; c.save(); c.translate(x, y); c.scale(s * dir, s);
  const g = c.createLinearGradient(-170, 0, -30, 0); g.addColorStop(0, 'rgba(228,226,220,0)'); g.addColorStop(1, 'rgba(228,226,220,0.7)');
  c.fillStyle = g; c.beginPath(); c.roundRect(-170, -36, 150, 72, 28); c.fill();
  c.fillStyle = '#cfdbe2'; c.beginPath(); c.ellipse(0, 0, 46, 36, 0, 0, Math.PI * 2); c.fill();
  for (let i = 0; i < 4; i++) { const yy = -27 + i * 18, len = 62 - Math.abs(i - 1.2) * 9; c.beginPath(); c.roundRect(24, yy - 8, len, 16, 8); c.fill(); }
  c.save(); c.translate(10, -30); c.rotate(-0.7); c.beginPath(); c.roundRect(0, -8, 46, 16, 8); c.fill(); c.restore();
  c.strokeStyle = 'rgba(90,110,130,0.45)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { const yy = -27 + i * 18; c.beginPath(); c.moveTo(52, yy - 6); c.lineTo(52, yy + 6); c.stroke(); }
  c.fillStyle = 'rgba(150,140,180,0.5)'; for (let i = 0; i < 4; i++) { const yy = -27 + i * 18, len = 62 - Math.abs(i - 1.2) * 9; c.beginPath(); c.ellipse(24 + len - 9, yy, 6, 5, 0, 0, Math.PI * 2); c.fill(); }
  c.restore();
}

// Xe chạy ven hồ trong sương, người ngồi sau chỉ là bóng mờ + khăn đỏ bay.
function chay(k, o = {}) {
  const x = (o.x0 ?? 620) + (k.still ? 0 : k.t - (o.from ?? 0)) * (o.v ?? 80);
  khung(k, Math.min(1400, Math.max(520, x + 40)), () => ho(k, {}, () => {
    xeBong(k, x, 985, 1.3, { passenger: o.pa ?? 0.5, scarf: true, dist: x });
    fogBand(k, 860, 0.35, FOG, 5, 18);
  }));
}
// Xe dừng trước cổng nhà số 17 lúc nửa đêm. pa = độ hiện người ngồi sau; hết người thì khăn + cành mimosa nằm trên yên.
function cong(k, pa) {
  khung(k, 960, () => nha17(k, { dark: true }, () => {
    xeBong(k, 1010, 1050, 1.35, { passenger: pa, scarf: pa > 0.02, dist: 0 });
    if (pa <= 0.02) { khanLen(k, 902, 872, 0.42, { mode: 'draped', wet: true, letter: false }); mimosa(k, 965, 874, 0.34, { rot: -1.4, n: 9 }); }
    fogBand(k, 990, 0.32, FOG, 4, 12);
  }));
}
// Cận yên sau: khăn len đỏ ướt sương vắt trên yên, cành mimosa đặt ngay ngắn bên cạnh.
function yen(k, push) {
  khung(k, 960, () => zoom(k, 960, 720, 1 + 0.1 * push, () => {
    const c = k.ctx;
    black(k, '#080b10');
    c.fillStyle = 'rgba(40,46,54,0.8)'; for (let x = 420; x < 1520; x += 78) c.fillRect(x, 120, 10, 560); c.fillRect(400, 200, 1140, 10);
    for (let i = 0; i < 16; i++) glow(c, 460 + k.rand(i + 40) * 520, 170 + k.rand(i + 41) * 300, 22 + k.rand(i + 42) * 20, 'rgba(200,170,60,0.35)');
    glow(c, 1330, 210, 300, 'rgba(255,200,130,0.35)');
    c.fillStyle = '#14171b'; c.beginPath(); c.moveTo(480, 720); c.quadraticCurveTo(520, 620, 760, 630); c.lineTo(1300, 650); c.quadraticCurveTo(1440, 660, 1440, 740); c.lineTo(1420, 800); c.lineTo(500, 800); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,214,150,0.35)'; c.lineWidth = 4; c.beginPath(); c.moveTo(520, 640); c.quadraticCurveTo(700, 618, 1300, 648); c.stroke();
    c.fillStyle = '#0c0e12'; c.fillRect(440, 790, 1060, 320);
    khanLen(k, 900, 650, 1.9, { mode: 'draped', wet: true });
    mimosa(k, 1360, 660, 1.0, { rot: -1.4 });
    fogBand(k, 520, 0.35, FOG, 3, 12); fogBand(k, 980, 0.3, FOG, 7, 16);
    grade(k, 'night', [{ x: 1330, y: 210, r: 320 }], { vig: 0.6 });
  }));
}
// Cận eo áo da anh lái xe, hai bàn tay tái lạnh vịn hai bên; vệt đèn đường lướt qua.
function eo(k) {
  khung(k, 960, () => {
    const c = k.ctx; black(k, '#07090c');
    const g = c.createLinearGradient(0, 170, 0, 1080); g.addColorStop(0, '#4a2e1e'); g.addColorStop(1, '#24160e');
    c.fillStyle = g; c.beginPath(); c.moveTo(430, 1100); c.lineTo(470, 320); c.quadraticCurveTo(480, 200, 640, 170); c.lineTo(1280, 170); c.quadraticCurveTo(1440, 200, 1450, 320); c.lineTo(1490, 1100); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 6; c.beginPath(); c.moveTo(960, 170); c.lineTo(960, 1100); c.moveTo(450, 880); c.lineTo(1480, 880); c.stroke();
    c.strokeStyle = 'rgba(200,180,150,0.25)'; c.lineWidth = 3; c.beginPath(); c.moveTo(966, 170); c.lineTo(966, 1100); c.stroke();
    const u = ((k.gt ?? 0) * 0.45) % 1, sx = 200 + u * 1500;
    c.save(); c.globalCompositeOperation = 'screen'; const lg = c.createLinearGradient(sx - 220, 0, sx + 220, 0); lg.addColorStop(0, 'rgba(255,200,130,0)'); lg.addColorStop(0.5, 'rgba(255,200,130,0.2)'); lg.addColorStop(1, 'rgba(255,200,130,0)'); c.fillStyle = lg; c.fillRect(0, 0, 1920, 1080); c.restore();
    tay(k, 560, 760, 1.5, 1); tay(k, 1360, 760, 1.5, -1);
    c.fillStyle = 'rgba(220,235,245,0.6)'; for (let i = 0; i < 18; i++) { const px = 520 + k.rand(i + 300) * 880, py = 860 - (((k.gt ?? 0) * 18 + k.rand(i + 301) * 300) % 300); c.beginPath(); c.arc(px, py, 1.5 + k.rand(i + 302) * 2, 0, Math.PI * 2); c.fill(); }
    fogBand(k, 760, 0.3, '#c8d8e4', 8, 22);
    grade(k, 'cold', [], { vig: 0.65 });
  });
}
// Ghế đá bờ hồ: khăn gấp trên ghế (o.khan), bóng cô gái đứng cạnh (o.ghost = độ hiện).
function ghe(k, o = {}) {
  khung(k, o.cx ?? 1080, () => ho(k, {}, () => {
    if (o.ghost > 0) bongCo(k, 940, 950, 430, o.ghost, { scarf: o.scarfOn ?? true });
    if (o.khan) khanLen(k, 1120, 798, 0.8, { mode: 'folded', wet: o.wet });
    fogBand(k, 900, 0.32, FOG, 9, 10);
  }));
}

function thumb(k) {
  khung(k, 900, () => ho(k, {}, () => { xeBong(k, 860, 985, 1.3, { passenger: 0.55, scarf: true, dist: 860 }); fogBand(k, 860, 0.35, FOG, 5, 18); }));
  k.text('TRUYỆN MA ĐÀ LẠT', k.W / 2, 190, { size: 46, font: FONT.mono, weight: 500, color: PAL.amber, outline: '#000', outlineWidth: 8 });
  vl(k, 'AI NGỒI SAU', 300, 0, { size: 118, p: 1 }); vl(k, 'XE ANH TÔI?', 430, 0, { size: 124, p: 1 });
}

export default {
  meta: {
    title: 'Anh tôi chở một cô gái trong sương. Đến nơi ngoảnh lại, sau xe không còn ai #shorts',
    description: 'Anh tôi chở một cô gái trong sương về tận cổng nhà số mười bảy. Ngoảnh lại, sau xe không còn ai, chỉ còn chiếc khăn len đỏ ướt sương và một cành hoa mimosa. Sáng hôm sau, bà cụ trong nhà nhận ra chiếc khăn: "Năm nay là chiếc thứ hai mươi."\n\nTruyện đầy đủ: Truyện Ma Đà Lạt | Cô Gái Đi Nhờ Xe Để Quên Chiếc Khăn Len Đỏ, trên kênh Chuyện Ma Phố Sương. Truyện ma hư cấu.',
    links: [['▶ Truyện đầy đủ', '148-co-gai-di-nho-xe-khan-len-do']],
    tags: ['truyện ma đà lạt', 'truyện ma', 'ma đi nhờ xe', 'cô gái đi nhờ xe', 'khăn len đỏ', 'truyện ma cảm động', 'chuyện ma có thật', 'truyện ma hoạt hình', 'shorts', 'chuyện ma phố sương'],
    hashtags: ['shorts', 'truyenma', 'dalat'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    lead: 0.15, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#05070a', privacy: 'private',
    related: '148-co-gai-di-nho-xe-khan-len-do',
  },
  thumbnail: thumb,
  scenes: [
    {
      say: '{a}Anh tôi chở một cô gái trong sương. {b}Đến nơi, anh ngoảnh lại. {c}Sau xe không còn ai.',
      sfx: [['wind', 0, 0.3], ['heartbeat', 'b', 0.35], ['stinger', 'c', 0.45]],
      draw(k) {
        if (!after(k, 'b')) { chay(k, { pa: 0.5 }); vl(k, 'AI NGỒI SAU', 300, 0, { size: 118, p: 1 }); vl(k, 'XE ANH TÔI?', 430, 0, { size: 124, p: 1 }); return; }
        cong(k, after(k, 'c') ? 0 : 0.5 * (1 - k.at(k.cue('c', -0.3), 0.3)));
        vl(k, after(k, 'c') ? 'SAU XE KHÔNG CÒN AI' : 'ĐẾN NƠI. NGOẢNH LẠI.', 300, after(k, 'c') ? 'c' : 'b', { size: 100, color: after(k, 'c') ? PAL.amber : PAL.paper });
      },
    },
    {
      say: '{a}Trên yên chỉ còn chiếc khăn len đỏ, ướt sương. {b}Và một cành mimosa đặt ngay ngắn bên cạnh, như có ai cố ý để lại.',
      sfx: [['drip', 'a', 0.3], ['drip', ['a', 1.4], 0.25]],
      draw(k) { yen(k, k.still ? 0 : k.t / Math.max(1, k.d)); vl(k, after(k, 'b') ? 'NHƯ CÓ AI CỐ Ý ĐỂ LẠI' : 'CHIẾC KHĂN ƯỚT SƯƠNG', 300, after(k, 'b') ? 'b' : 'a', { size: 96, color: after(k, 'b') ? PAL.amber : PAL.paper }); },
    },
    {
      say: '{a}Cô đứng đợi ở ghế đá dưới cột đèn ven hồ, quàng một chiếc khăn len đỏ. {b}Cô xin đi nhờ về nhà số mười bảy. Suốt đường không nói câu nào. {c}Hai bàn tay vịn eo anh lạnh như vừa nhúng nước hồ.',
      sfx: [['wind', 'a', 0.3], ['whoosh', 'b', 0.25], ['heartbeat', 'c', 0.35]],
      draw(k) {
        if (!after(k, 'b')) { ghe(k, { ghost: 0.55 * k.at('a', 1.2), cx: 1040 }); vl(k, 'NGƯỜI ĐỨNG ĐỢI', 300, 'a'); return; }
        if (!after(k, 'c')) { chay(k, { pa: 0.5, x0: 560, from: k.cue('b'), v: 70 }); vl(k, 'KHÔNG NÓI CÂU NÀO', 300, 'b'); return; }
        eo(k); vl(k, 'LẠNH NHƯ NƯỚC HỒ', 300, 'c', { size: 100, color: PAL.cold });
      },
    },
    {
      say: '{a}Sáng hôm sau, anh mang khăn đi trả. {b}Một bà cụ ra mở cổng, nhìn chiếc khăn rất lâu, rồi áp nó lên má.',
      sfx: [['creak', 'b', 0.4]],
      draw(k) {
        if (!after(k, 'b')) {
          const p = k.at('a', 2.6, 'inOut'), x = 560 + 220 * p;
          khung(k, 900, () => nha17(k, {}, () => { nguoi(k, x, 1030, 600, { ...KHANH, turn: 0.5, walk: p < 1 ? x / 9 : undefined, face: 'calm', light: LIGHT.day }); fogBand(k, 980, 0.25, '#dfe6e8', 2, 10); }));
          vl(k, 'SÁNG HÔM SAU', 300, 'a'); return;
        }
        khung(k, 980, () => nha17(k, {}, () => {
          nguoi(k, 1010, 1030, 580, { ...BA_THUC, turn: -0.2, face: 'sad', lookY: 0.4, tears: k.at(k.cue('b', 2), 2) * 0.4, light: LIGHT.day });
          khanLen(k, 900, 950, 1.5, { mode: 'folded', wet: true });
          fogBand(k, 1000, 0.25, '#dfe6e8', 3, 10);
        }));
        vl(k, 'BÀ NHÌN RẤT LÂU', 300, 'b');
      },
    },
    {
      say: '{a}"Khăn của tôi đan," bà nói. {b}"Năm nay là chiếc thứ hai mươi. {c}Tối qua, chín giờ, tôi để nó trên ghế đá bờ hồ. {d}Như mọi năm."',
      sfx: [['stinger', 'b', 0.4], ['wind', 'c', 0.25]],
      draw(k) {
        if (!after(k, 'c')) {
          khung(k, 960, () => { mat(k, BA_THUC, { bg: 'nha17', face: 'sad', talk: 0.7, tears: 0.4, turn: -0.2, lookY: 0.2, y: 520, s: 460, light: LIGHT.day }); khanLen(k, 1080, 860, 1.3, { mode: 'folded', rot: -0.2 }); });
          vl(k, after(k, 'b') ? 'CHIẾC THỨ HAI MƯƠI' : '"KHĂN CỦA TÔI ĐAN"', 300, after(k, 'b') ? 'b' : 'a', { size: after(k, 'b') ? 104 : 88, color: after(k, 'b') ? PAL.amber : PAL.paper }); return;
        }
        ghe(k, { khan: true, cx: 1120 });
        vl(k, after(k, 'd') ? 'NHƯ MỌI NĂM' : 'CHÍN GIỜ TỐI QUA', 300, after(k, 'd') ? 'd' : 'c', { color: after(k, 'd') ? PAL.amber : PAL.paper });
      },
    },
    {
      say: '{a}Đúng chiếc ghế đá cô gái đứng đợi. {b}Vậy ai đã quàng chiếc khăn ấy, ngồi sau xe anh tôi?',
      tail: 0.2,
      sfx: [['heartbeat', 'a', 0.35], ['whoosh', 'b', 0.3]],
      draw(k) {
        if (!after(k, 'b')) { ghe(k, { khan: true, ghost: 0.4 * k.at(k.cue('a', 0.4), 1.4), scarfOn: false, cx: 1060 }); vl(k, 'CHỖ CÔ GÁI ĐỨNG ĐỢI', 300, 'a'); return; }
        chay(k, { pa: 0.5, x0: 600, from: k.cue('b'), v: 80 });
        vl(k, 'AI NGỒI SAU', 300, 'b', { size: 118 }); vl(k, 'XE ANH TÔI?', 430, k.cue('b', 0.3), { size: 124, color: PAL.amber });
      },
    },
  ],
};
