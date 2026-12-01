// Nhân Gian Chưa Kể · Short 2 của tập 165 (Báo Mộng): ngôi mộ nhỏ không bia, không tên; năm nào cũng có một bà từ Hà Nội về
// thắp hương sáng 14 tháng Bảy âm; năm tôi 9 tuổi bà hỏi tuổi bố ("Con bà mà còn, cũng bằng ngần ấy"); năm ông mất, 4 giờ 30
// sáng hai bố con ra nghĩa địa, ba nén hương đã cháy non nửa, một lối vào, không gặp ai, xe sớm nhất gần 6 giờ.
// KHÔNG lộ bố là con bà, KHÔNG lộ ai nằm dưới mộ, KHÔNG nói ai thắp hương. Câu cuối vòng về câu đầu. Không cảnh cuối: meta.related.
import { AMBER, COLD, PAPER, shade, vframe, vline, oil } from '/channel/nhan-gian.js';
import { baiMo, suong } from '/channel/nhan-gian-babi.js';
import { sepia, doll } from '/channel/nhan-gian-doll.js';
import { moNho, huong, THANH, TOI, BO, ONG, ch, after, zoom } from '/videos/165-bao-mong-duoi-goc-khe/chung.js';

const TAU = Math.PI * 2;
const MO = { x: 1180, y: 950, s: 1.35 };          // ngôi mộ nhỏ (thế giới 1920×1080)
const G = 1000;                                    // chân người trên lối đất
const lin = (k, a, b) => Math.max(0, Math.min(1, (k.t - a) / Math.max(0.01, b - a)));
// Máy quay đẩy chậm suốt cảnh (chống đứng hình): phóng quanh (cx, cy) từ s0 lên s0·(1+amt).
const push = (k, cx, cy, fn, amt = 0.07, s0 = 1) => zoom(k, cx, cy, s0 * (1 + amt * Math.min(1, k.t / Math.max(1, k.d))), fn);

// Lối đất chạy ngang tiền cảnh, từ bụi tre đầu nghĩa địa (x≈240) vào tới ngôi mộ nhỏ.
function loi(k, dk = 0) {
  const { ctx } = k, c = dk ? `rgba(${Math.round(150 * (1 - dk))},${Math.round(128 * (1 - dk))},${Math.round(92 * (1 - dk))},1)` : '#96805c';
  ctx.save(); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-300, 968); ctx.quadraticCurveTo(700, 955, 1500, 975); ctx.lineTo(2200, 985); ctx.lineTo(2200, 1040); ctx.quadraticCurveTo(700, 1028, -300, 1038); ctx.closePath(); ctx.fill(); ctx.restore();
}
// Nghĩa địa làng + ngôi mộ nhỏ. o.time, o.huong (số nén), o.burn, o.ha (độ hiện của hương 0..1).
function nghiaDia(k, o = {}) {
  // lũy tre xa: lấp khe giữa trời (đến y 620) và mép ruộng (y 620–660) của baiMo
  const dk = o.time === 'night' ? 0.55 : o.time === 'dawn' ? 0.2 : 0;
  k.ctx.fillStyle = `rgb(${Math.round(62 * (1 - dk))},${Math.round(76 * (1 - dk))},${Math.round(52 * (1 - dk))})`; k.ctx.fillRect(-300, 560, 2520, 200);
  baiMo(k, { time: o.time ?? 'dawn', moon: false });
  loi(k, o.time === 'night' ? 0.3 : o.time === 'dawn' ? 0.15 : 0);
  moNho(k, MO.x, MO.y, MO.s, {});
  if (o.huong) { const { ctx } = k; ctx.save(); ctx.globalAlpha *= o.ha ?? 1; huong(k, MO.x, MO.y - 30 * MO.s, o.huong, o.burn ?? 0, MO.s); ctx.restore(); }
}
const TIP = (burn) => ({ x: MO.x, y: MO.y - 30 * MO.s - 150 * MO.s * (1 - burn * 0.6) }); // đầu nén hương
// Đèn pin: chùm sáng từ (x, y) tới (tx, ty), vẽ SAU shade (cộng sáng).
function denPin(k, x, y, tx, ty, a = 1) {
  const { ctx } = k, L = Math.hypot(tx - x, ty - y), ang = Math.atan2(ty - y, tx - x);
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  ctx.translate(x, y); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, `rgba(255,236,190,${0.42 * a})`); g.addColorStop(1, `rgba(255,236,190,${0.1 * a})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(L, -L * 0.2); ctx.lineTo(L, L * 0.2); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const r = Math.max(120, L * 0.24);
  const rg = ctx.createRadialGradient(tx, ty, 0, tx, ty, r); rg.addColorStop(0, `rgba(255,236,190,${0.34 * a})`); rg.addColorStop(1, 'rgba(255,236,190,0)');
  ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(tx, ty, r, r * 0.7, 0, 0, TAU); ctx.fill(); ctx.restore();
}
// Bàn tay phải khi doll() giơ tay 'point' nhìn nghiêng sang phải (info.hand của doll là tay buông).
const tayChi = (i, x) => [x + 27 * i.s, i.hand[1] - 27 * i.s];
// Cái đèn pin trong tay (x, y), hướng ang.
function pin(k, x, y, ang = 0) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = '#3a3a40'; ctx.strokeStyle = '#151515'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(-14, -7, 40, 14, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5a5a62'; ctx.beginPath(); ctx.roundRect(22, -10, 12, 20, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff2c8'; ctx.fillRect(33, -8, 3, 16); ctx.restore();
}
// Bàn thờ ông: ảnh thờ (búp bê ONG), bát hương, đèn dầu. Toàn khung.
const THO = { x: 960, lamp: { x: 1230, y: 560 } };
function banTho(k) {
  const { ctx, W, H } = k;
  ctx.fillStyle = '#2a2018'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.fillStyle = '#3a2a1e'; ctx.fillRect(-300, 120, W + 600, 30);
  // bàn thờ
  ctx.fillStyle = '#5a3a24'; ctx.strokeStyle = '#1e140c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.rect(560, 700, 800, 46); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4a2e1c'; ctx.beginPath(); ctx.rect(600, 746, 720, 360); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7a1e18'; ctx.beginPath(); ctx.rect(640, 760, 640, 70); ctx.fill();
  // ảnh thờ
  ctx.save(); ctx.translate(THO.x, 470);
  ctx.fillStyle = '#3a2418'; ctx.strokeStyle = '#140c08'; ctx.lineWidth = 5; ctx.beginPath(); ctx.rect(-130, -170, 260, 330); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9a9488'; ctx.fillRect(-106, -146, 212, 282);
  ctx.save(); ctx.beginPath(); ctx.rect(-106, -146, 212, 282); ctx.clip();
  doll(k, 0, 330, 450, { ...ONG, face: 'calm', shadow: false, view: 'front' });
  ctx.restore();
  ctx.fillStyle = '#0c0a08'; ctx.beginPath(); ctx.moveTo(-130, -170); ctx.lineTo(-70, -170); ctx.lineTo(-130, -110); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(130, -170); ctx.lineTo(70, -170); ctx.lineTo(130, -110); ctx.closePath(); ctx.fill();
  ctx.restore();
  // bát hương
  ctx.fillStyle = '#c8b890'; ctx.strokeStyle = '#2a1c12'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(900, 660); ctx.quadraticCurveTo(960, 720, 1020, 660); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(960, 660, 62, 12, 0, 0, TAU); ctx.fill(); ctx.stroke();
  huong(k, 960, 660, 3, 0.35, 0.75);
  oil(k, THO.lamp.x, 700, 1);
}

// ---------- cảnh dùng lại ----------
// Mộ nhỏ cận cảnh lúc trời chưa sáng, ba nén hương cháy non nửa, đèn pin rọi.
function moDem(k, s0 = 1.9, amt = 0.08) {
  const tip = TIP(0.45);
  vframe(k, MO.x, () => push(k, MO.x, 1000, () => {
    nghiaDia(k, { time: 'night', huong: 3, burn: 0.45 });
    suong(k, 0.5, 900, 200);
    shade(k, 0.84, [{ x: MO.x, y: MO.y - 60, r: 330 }, { x: tip.x, y: tip.y, r: 120, warm: 1, flicker: 1 }], { vig: 0 });
    denPin(k, MO.x + 640, MO.y - 260, MO.x - 10, MO.y - 40, 0.7);
  }, amt, s0));
}
function thumb(k) {
  moDem(k);
  vline(k, 'TRỜI CHƯA SÁNG,', 262, 0, { size: 88 });
  vline(k, 'AI ĐÃ THẮP HƯƠNG?', 372, 0, { size: 82, color: AMBER });
}
// Chữ lớn hai dòng (ngắt dòng chủ động, tránh chữ mồ côi).
const v2 = (k, l1, l2, cue, o = {}) => { const sz = o.size ?? 92; vline(k, l1, 262, cue, o); vline(k, l2, 262 + sz * 1.12, cue, o); };
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.7); } });

const video = {
  meta: {
    title: 'Ngôi mộ nhỏ không tên, năm nào cũng có một bà từ Hà Nội về thắp hương… #shorts',
    description: 'Ngoài nghĩa địa làng tôi có một ngôi mộ nhỏ, chỉ bằng cái nong, không bia, không tên. Năm nào cũng vậy, sáng mười bốn tháng Bảy âm lịch, có một bà từ Hà Nội về thắp hương rồi đi ngay. Năm ông tôi mất, bốn giờ rưỡi sáng, hai bố con tôi ra nghĩa địa. Trên mộ đã có ba nén hương đang cháy.\n\nBản đầy đủ: Báo Mộng | Dưới Gốc Khế, Một Gang Tay, trên kênh Nhân Gian Chưa Kể. Truyện hư cấu dựa trên tín ngưỡng dân gian về báo mộng.',
    links: [['▶ Bản đầy đủ: Báo Mộng', '165-bao-mong-duoi-goc-khe']],
    tags: ['ngôi mộ không tên', 'mộ không bia', 'thắp hương', 'tháng bảy âm lịch', 'báo mộng', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'tamlinh'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    lead: 0.15, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#05060a', privacy: 'private',
    related: '165-bao-mong-duoi-goc-khe',
  },
  thumbnail: thumb,
  scenes: [
    {
      // Hook: không tên người, không địa danh trong 10 giây đầu. Khung đầu có chữ to sẵn (p = 1).
      say: '{a}Ngoài nghĩa địa làng tôi có một ngôi mộ nhỏ, chỉ bằng cái nong. Không bia, không tên. {b}Vậy mà năm nào cũng có người về thắp hương.',
      sfx: [['wind', 'a', 0.3]],
      draw(k) {
        vframe(k, MO.x, () => push(k, MO.x, 1010, () => {
          nghiaDia(k, { time: 'dawn', huong: 3, burn: 0.1, ha: k.at('b', 1.2) });
          suong(k, 0.45, 900, 200);
          shade(k, 0.6, [{ x: MO.x, y: MO.y - 40, r: 360 }], { vig: 0 });
        }, 0.1, 2.1));
        if (after(k, 'b')) v2(k, 'VẪN CÓ NGƯỜI', 'THẮP HƯƠNG', 'b', { size: 96, color: COLD });
        else v2(k, 'KHÔNG BIA,', 'KHÔNG TÊN', -1, { size: 104, color: AMBER });
      },
    },
    {
      say: '{a}Đúng sáng mười bốn tháng Bảy âm lịch, một bà từ Hà Nội về, thắp hương {c}rồi đi ngay. {b}Cả làng không ai biết tên bà.',
      draw(k) {
        const go = k.at('c', 3.2, 'linear'), x = 950 - 560 * go;
        vframe(k, 1060, () => push(k, 1060, 1040, () => {
          nghiaDia(k, { time: 'day', huong: 3, burn: 0.05 + 0.1 * k.t / k.d });
          ch(k, x, go > 0 ? G : 985, 310, { ...THANH, view: 'side', flip: go > 0, action: go > 0 ? 'walk' : 'kneel', arms: go > 0 ? 'down' : 'chest', face: 'calm' });
          suong(k, 0.3, 900, 200);
          shade(k, 0.32, [{ x: 1000, y: 700, r: 800 }], { vig: 0 });
        }, 0.06, 1.4));
        if (after(k, 'b')) v2(k, 'KHÔNG AI', 'BIẾT TÊN BÀ', 'b', { size: 100, color: COLD });
        else v2(k, 'SÁNG 14', 'THÁNG BẢY', 'a', { size: 104, color: AMBER });
      },
    },
    {
      say: '{a}Năm tôi chín tuổi, bà hỏi tôi: {q}Bố cháu năm nay bao nhiêu tuổi? {b}Tôi bảo, ba mươi ba. {n}Bà nhìn tôi rất lâu: {q2}Con bà mà còn, cũng bằng ngần ấy.',
      sfx: [['heartbeat', 'q2', 0.3]],
      draw(k) {
        const q = after(k, 'q') && !after(k, 'b') ? 0.5 : 0, me = after(k, 'b') && !after(k, 'n') ? 0.5 : 0, q2 = after(k, 'q2') ? 0.4 : 0;
        const pair = () => {
          nghiaDia(k, { time: 'day', huong: 3, burn: 0.2 });
          ch(k, 1010, 990, 300, { ...THANH, view: 'side', flip: true, action: 'sit', arms: 'hold', face: 'calm', talk: q || q2 });
          ch(k, 810, G, 230, { ...TOI, view: 'side', action: 'stand', arms: 'down', face: 'calm', talk: me });
          shade(k, 0.3, [{ x: 950, y: 700, r: 800 }], { vig: 0 });
        };
        if (k.t < k.cue('q2')) {
          vframe(k, 1000, () => push(k, 1000, 1040, pair, 0.08, 1.4));
          if (after(k, 'b')) vline(k, '"BA MƯƠI BA"', 300, 'b', { size: 104 });
          else if (after(k, 'q')) v2(k, '"BỐ CHÁU NĂM NAY', 'BAO NHIÊU TUỔI?"', 'q', { size: 84 });
          else vline(k, 'NĂM TÔI 9 TUỔI', 300, 'a', { size: 104, color: AMBER });
          return;
        }
        vframe(k, 1000, () => push(k, 995, 960, pair, 0.08, 2.3));
        v2(k, '"CON BÀ MÀ CÒN,', 'CŨNG BẰNG NGẦN ẤY"', 'q2', { size: 74, color: AMBER });
      },
    },
    {
      say: '{a}Năm ông tôi mất, bố có chuyện cần gặp bà. {b}Bốn giờ rưỡi sáng mười bốn tháng Bảy, trời còn tối, hai bố con ra nghĩa địa. {c}Trên mộ đã có ba nén hương đang cháy. Cháy được non nửa.',
      sfx: [['owl', ['b', 1.2], 0.3], ['stinger', 'c', 0.45]],
      draw(k) {
        if (k.t < k.cue('b')) {
          vframe(k, THO.x + 40, () => push(k, THO.x + 40, 560, () => { banTho(k); shade(k, 0.7, [{ x: THO.lamp.x, y: THO.lamp.y, r: 520, warm: 1, flicker: 1 }, { x: THO.x, y: 470, r: 380 }], { vig: 0 }); }, 0.1, 1.1));
          vline(k, 'NĂM ÔNG TÔI MẤT', 300, 'a', { size: 100, color: AMBER });
          return;
        }
        if (k.t < k.cue('c')) {
          const p = lin(k, k.cue('b'), k.cue('c')), x = 420 + 460 * p, cx = x + 120;
          vframe(k, cx, () => push(k, cx, 1040, () => {
            nghiaDia(k, { time: 'night' });
            ch(k, x, G, 330, { ...BO, view: 'side', action: 'walk', arms: 'down', face: 'calm' });
            const i = ch(k, x + 190, G, 262, { ...TOI, view: 'side', action: 'walk', arms: 'point', face: 'fear' }), h = tayChi(i, x + 190);
            suong(k, 0.6, 940, 200);
            const tx = x + 720, ty = 990;
            shade(k, 0.82, [{ x: tx, y: ty, r: 300 }, { x: x + 110, y: 840, r: 320 }], { vig: 0 });
            denPin(k, h[0] + 30, h[1], tx, ty, 0.8); pin(k, h[0], h[1], 0.2);
          }, 0, 1.45));
          vline(k, after(k, 'b', 3.2) ? 'TRỜI CÒN TỐI' : '4 GIỜ 30 SÁNG', 300, 'b', { size: 104, color: AMBER });
          return;
        }
        moDem(k, 1.9, 0.1);
        if (after(k, 'c', 2.6)) v2(k, 'CHÁY ĐƯỢC', 'NON NỬA', k.cue('c', 2.6), { size: 100, color: AMBER });
        else v2(k, 'BA NÉN HƯƠNG', 'ĐANG CHÁY', 'c', { size: 100, color: AMBER });
      },
    },
    {
      say: '{a}Vào nghĩa địa chỉ có một lối. {n}Hai bố con không gặp một bóng người. {b}Chuyến xe sớm nhất từ Hà Nội, gần sáu giờ mới tới. {c}Vậy mà năm ấy, có ai đó đã thắp hương trước cả bà.',
      tail: 0.3,
      sfx: [['wind', 'a', 0.3], ['heartbeat', 'b', 0.35], ['stinger', 'c', 0.4]],
      draw(k) {
        if (k.t < k.cue('b')) {
          // lối vào duy nhất, bụi tre đầu nghĩa địa, đèn pin quét qua lối trống
          const tx = 560 + Math.sin(k.t * 0.9) * 170;
          vframe(k, 520, () => push(k, 520, 1040, () => {
            nghiaDia(k, { time: 'night' });
            suong(k, 0.7, 940, 220);
            shade(k, 0.78, [{ x: tx, y: 1000, r: 280 }, { x: 260, y: 640, r: 420 }], { vig: 0 });
            denPin(k, 1120, 760, tx, 1000, 0.8);
          }, 0.08, 1.3));
          if (after(k, 'n')) v2(k, 'KHÔNG MỘT', 'BÓNG NGƯỜI', 'n', { size: 100, color: COLD });
          else v2(k, 'CHỈ CÓ', 'MỘT LỐI VÀO', 'a', { size: 100, color: AMBER });
          return;
        }
        if (k.t < k.cue('c')) {
          const tip = TIP(0.45);
          vframe(k, 1050, () => push(k, 1050, 1040, () => {
            nghiaDia(k, { time: 'night', huong: 3, burn: 0.45 });
            ch(k, 975, 990, 330, { ...BO, view: 'side', action: 'kneel', arms: 'down', face: 'blank' });
            const i = ch(k, 790, G, 262, { ...TOI, view: 'side', action: 'stand', arms: 'point', face: 'fear' }), h = tayChi(i, 790);
            suong(k, 0.5, 940, 200);
            shade(k, 0.8, [{ x: MO.x, y: MO.y - 60, r: 300 }, { x: tip.x, y: tip.y, r: 110, warm: 1, flicker: 1 }, { x: 890, y: 840, r: 280 }], { vig: 0 });
            denPin(k, h[0] + 30, h[1], MO.x - 20, MO.y - 40, 0.7); pin(k, h[0], h[1], 0.15);
          }, 0.07, 1.4));
          v2(k, 'XE SỚM NHẤT', 'GẦN 6 GIỜ', 'b', { size: 100, color: AMBER });
          return;
        }
        moDem(k, 2.3, 0.12);
        vline(k, 'TRƯỚC CẢ BÀ', 300, 'c', { size: 116, color: COLD });
      },
    },
  ],
};
video.scenes = video.scenes.map(grain);
export default video;
