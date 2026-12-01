// Nhân Gian Chưa Kể · Short 2 của tập 172 (Tấm Gương): "Chỗ giữa". Theo skill hook-20-giay mục 2 + 5 (mẫu 171).
// Khung 0 = cận cái gối thêu đôi chim én lõm ở chỗ giữa giường dưới ánh đèn dầu, chữ hiện ngay (cue -1); câu hỏi to ở giây 3.
// Mạch: giường ba chỗ mà chỉ hai người nằm → lệ: bà sát vách, tôi phía ngoài, chỗ giữa để trống, "chỗ giữa là chỗ của ông"
// → ông đi biển không về đã 16 năm (bẻ trước giây 15) → một đêm tôi lăn vào, bà bật dậy quát "Không phải chỗ của con!", ngồi vuốt
// gối đến gần sáng → gối lõm, cát biển dưới chân giường → đêm lạnh bà thì thầm "Ông có lạnh không", sáng ra mép chăn gấp phủ lên gối
// (đúng thứ tự cảnh s09b của tập dài) → câu cuối vòng về câu đầu. 10 giây đầu không tên/địa danh/năm.
// KHÔNG nhắc tấm gương, cuộc cãi nhau đêm 1983, câu ông nói. Dữ kiện chỉ lấy từ lời 172 + Sổ dữ kiện. Không vẽ ma. Không cảnh cuối.
import { AMBER, COLD, PAPER, shade, vframe, vline, oil, dust, broom } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { BA, TOI, ch, lie, zoom, namQuay, goiEn, buongBa, BUONG, langBien } from '/videos/172-tam-guong-dau-giuong/chung.js';

const TAU = Math.PI * 2, LINE = '#2c1f17';
const after = (k, c, off = 0) => k.t > k.cue(c, off);
const lerp = (a, b, t) => a + (b - a) * t;
const BA_DEM = { ...BA, hat: null, phase: 0.7 }; // bà trong buồng ban đêm, không đội khăn
const TOI_ = { ...TOI, phase: 1.4 };              // lệch pha chớp mắt (doll chớp mắt ở giây 0 nếu phase = 0)
const L1 = 230, L2 = 360;                         // hai dòng chữ lớn (skill hook-20-giay mục 5)
// Máy quay đẩy chậm suốt cảnh (chống đứng hình): phóng quanh (cx, cy) từ z lên z·(1+amt).
const push = (k, cx, cy, fn, amt = 0.06, z = 1) => zoom(k, cx, cy, z * (1 + amt * Math.min(1, k.t / Math.max(1, k.d))), fn);
// Cắt cảnh ngang 1920×1080 vào khung dọc + đẩy máy quay. o.s cỡ dải (1.15 → thấy ~940px bề ngang), o.y0, o.z phóng thêm, o.amt.
const cam = (k, cx, cy, fn, o = {}) => vframe(k, cx, () => push(k, cx, cy, fn, o.amt ?? 0.06, o.z ?? 1), { s: o.s ?? 1.15, y0: o.y0 ?? 150 });
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
// Nhãn nhỏ trên giường (toạ độ thế giới, vẽ sau shade).
const nhan = (k, s, x, y, cue, color = PAPER) => k.text(s, x, y, { size: 40, font: 'title', color, fx: 'fade', p: k.at(cue, 0.5), outline: '#000', outlineWidth: 8 });

// Mép chăn gấp lại phủ lên nửa dưới cái gối. (x, y, s) = đúng tâm/cỡ của goiEn.
function chanGap(k, x, y, s = 1) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // thân chăn trải trên chiếu phía trước gối
  P(ctx, '#6a4a4a', 3, () => { ctx.moveTo(-150, 10); ctx.quadraticCurveTo(0, 2, 160, 12); ctx.quadraticCurveTo(176, 34, 168, 52); ctx.lineTo(-162, 54); ctx.quadraticCurveTo(-170, 30, -150, 10); ctx.closePath(); });
  // mép chăn lật lên, phủ nửa dưới cái gối (đôi chim én thêu vẫn lộ phía trên)
  P(ctx, '#8e6662', 3, () => { ctx.moveTo(-108, -10); ctx.quadraticCurveTo(-40, -19, 20, -16); ctx.quadraticCurveTo(70, -14, 108, -8); ctx.quadraticCurveTo(116, 2, 112, 12); ctx.quadraticCurveTo(0, 8, -112, 14); ctx.quadraticCurveTo(-116, 2, -108, -10); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(240,220,200,0.4)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-104, -7); ctx.quadraticCurveTo(0, -18, 104, -5); ctx.stroke();
  ctx.strokeStyle = 'rgba(44,31,23,0.3)'; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 40, -12); ctx.quadraticCurveTo(i * 42 + 6, 0, i * 40 + 2, 10); ctx.stroke(); }
  ctx.restore();
}
// Đèn dầu đã tắt (dùng cho cảnh sáng). (x, y) = đáy đèn.
function denTat(k, x, y, s = 1) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#5a3c1c', 3, () => { ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(22, -14); ctx.lineTo(-22, -14); ctx.closePath(); });
  P(ctx, '#6e4c22', 3, () => ctx.ellipse(0, -34, 40, 24, 0, 0, TAU));
  P(ctx, '#4a3018', 3, () => ctx.rect(-16, -66, 32, 10));
  P(ctx, 'rgba(200,210,220,0.12)', 2.5, () => { ctx.moveTo(-14, -66); ctx.bezierCurveTo(-40, -86, -36, -120, -12, -138); ctx.lineTo(-14, -156); ctx.lineTo(14, -156); ctx.lineTo(12, -138); ctx.bezierCurveTo(36, -120, 40, -86, 14, -66); ctx.closePath(); }, 'rgba(200,210,220,0.45)');
  ctx.restore();
}
// CẬN CÁI GỐI ở chỗ giữa (toàn khung): vách ván, mặt chiếu, gối thêu đôi chim én (tâm 1000, 770), đèn dầu trên kệ đầu giường bên trái.
// o.day (sáng: đèn tắt, ánh cửa sổ) · o.dent · o.wet · o.chan (mép chăn gấp phủ lên gối).
const GC = { x: 1000, y: 770, s: 3.0, lamp: { x: 500, y: 620 } };
function goiCan(k, o = {}) {
  const { ctx, W } = k, day = !!o.day;
  P(ctx, day ? '#7e6246' : '#5e4630', 0, () => ctx.rect(-300, -300, W + 600, 880));
  ctx.strokeStyle = 'rgba(40,28,18,0.45)'; ctx.lineWidth = 5; for (let x = -280; x < W + 300; x += 90) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x + 6, 580); ctx.stroke(); }
  // mặt chiếu (sợi cói ngang) + mép giường gỗ
  P(ctx, day ? '#c8b488' : '#a8946a', 3, () => ctx.rect(-300, 560, W + 600, 440));
  ctx.strokeStyle = 'rgba(80,62,36,0.3)'; ctx.lineWidth = 2; for (let y = 576; y < 1000; y += 16) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  P(ctx, '#5a3a22', 3.5, () => ctx.rect(-300, 990, W + 600, 70)); P(ctx, '#2a1e14', 0, () => ctx.rect(-300, 1060, W + 600, 400));
  // kệ gỗ đầu giường + đèn dầu
  P(ctx, '#4e3424', 3, () => ctx.rect(370, GC.lamp.y, 260, 24)); P(ctx, '#3e2a1c', 2.5, () => ctx.rect(390, GC.lamp.y + 24, 16, 80)); P(ctx, '#3e2a1c', 2.5, () => ctx.rect(594, GC.lamp.y + 24, 16, 80));
  if (day) denTat(k, GC.lamp.x, GC.lamp.y, 1.25); else oil(k, GC.lamp.x, GC.lamp.y, 1.25);
  goiEn(k, GC.x, GC.y, GC.s, { dent: o.dent ?? 0, wet: o.wet ?? 0 });
  if (o.chan) chanGap(k, GC.x, GC.y, GC.s);
}
const goiSang = (k, o = {}) => { goiCan(k, { ...o, day: false }); dust(k, 420, 360, 760, 420, 22, 0.5); shade(k, 0.8, [{ x: GC.lamp.x, y: GC.lamp.y - 120, r: 760, warm: 1, flicker: 1 }, { x: GC.x, y: GC.y - 30, r: 480, warm: 0.5 }], { vig: 0 }); };
const goiNgay = (k, o = {}) => { goiCan(k, { ...o, day: true }); dust(k, 700, 200, 800, 500, 22, 0.35); shade(k, 0.32, [{ x: 1400, y: 120, r: 1300 }], { vig: 0 }); };

// Buồng ban đêm (chung.js buongBa): bà nằm quay lưng sát vách; fn vẽ người ở phía ngoài / chỗ giữa.
function buong(k, o = {}, fn) {
  buongBa(k, { time: o.time ?? 'night', lamp: o.lamp ?? true, goi: o.goi ?? {} }, () => {
    if (o.lamp === false) denTat(k, BUONG.lamp.x, 700, 0.8);
    if (o.ba !== false) namQuay(k, 1600, 792, 290, { hair: '#b8b2a8', top: '#4e5a66', blanket: '#6a4a4a' });
    if (o.chan) chanGap(k, BUONG.mid, BUONG.bed.y - 10, 0.9);
    if (fn) fn();
  });
}
const DEN = [{ x: BUONG.lamp.x, y: 610, r: 800, warm: 1, flicker: 1 }, { x: 1240, y: 720, r: 460 }, { x: 1580, y: 720, r: 380 }];
// Bà ngồi trên giường (nhìn nghiêng, quay trái), tay vuốt cái gối ở chỗ giữa. stroke = nhịp vuốt.
const baVuot = (k, x, o = {}) => ch(k, x, 798, 300, { ...BA_DEM, view: 'side', flip: true, action: 'sit', face: o.face ?? 'sad', talk: o.talk ?? 0, tears: o.tears ?? 0, arms: { r: [[9, 12], [15 + 5 * Math.sin((k.gt ?? 0) * 2.6), 24]], l: [[6, 13], [10, 24]] } });

function thumb(k) {
  vframe(k, 900, () => goiSang(k, { dent: 0.65 }), { s: 1.15, y0: 600 });
  vline(k, '16 NĂM KHÔNG AI NẰM', 250, 0, { size: 74, color: AMBER });
  vline(k, 'SAO GỐI', 410, 0, { size: 118, color: COLD });
  vline(k, 'LẠI LÕM?', 560, 0, { size: 118, color: COLD });
}
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.7); } });

const video = {
  meta: {
    title: 'Chỗ giữa giường của bà tôi, 16 năm không ai được nằm… #shorts',
    description: 'Giường của bà tôi có ba chỗ, mà chỉ có hai người nằm. Chỗ giữa để trống, bà dặn đó là chỗ của ông, mà ông tôi đi biển không về đã mười sáu năm. Vậy mà có những sáng, cái gối ở chỗ giữa lõm xuống, như có người vừa gối đầu.\n\nBản đầy đủ: Tấm Gương | Bà Ngoại Tôi Không Cho Ai Gỡ Tấm Gương Đầu Giường, trên kênh Nhân Gian Chưa Kể. Truyện hư cấu.',
    links: [['▶ Bản đầy đủ: Tấm Gương', '172-tam-guong-dau-giuong']],
    tags: ['chỗ giữa giường', 'chuyện bà ngoại', 'người đi biển không về', 'gối thêu chim én', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'tamguong'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '172-tam-guong-dau-giuong',
  },
  thumbnail: thumb,
  scenes: [
    {
      // 0–13 giây: con số lạ (ba chỗ, hai người) → lệ chỗ giữa → "chỗ của ông" → ông đi biển không về 16 năm (bẻ).
      say: '{a}Giường của bà tôi có ba chỗ, mà chỉ có hai người nằm. {b}Bà nằm sát vách. Tôi nằm phía ngoài. Chỗ giữa để trống. {c}Bà dặn: chỗ giữa là chỗ của ông. {d}Mà ông ngoại tôi đi biển không về, đã mười sáu năm.',
      sfx: [['wind', 0.2, 0.25], ['creak', 'c', 0.3], ['heartbeat', ['d', 1.2], 0.3]],
      draw(k) {
        // Khung 0: cận gối lõm dưới đèn dầu. Chữ dòng 1 hiện ngay (cue -1), câu hỏi to ở giây 3.
        if (k.t < k.cue('b', 0.8)) {
          cam(k, 900, 700, () => goiSang(k, { dent: 0.65 }), { amt: 0.1 });
          vline(k, 'BA CHỖ, HAI NGƯỜI', L1, -1, { size: 80, color: AMBER });
          vline(k, 'SAO GỐI LẠI LÕM?', L2, 3, { size: 84, color: COLD });
          return;
        }
        // Cả cái giường: bà sát vách, tôi phía ngoài, chỗ giữa trống.
        if (k.t < k.cue('c')) {
          cam(k, 1250, 780, () => {
            buong(k, {}, () => lie(k, 1070, 782, 240, { ...TOI_, face: 'calm' }));
            shade(k, 0.74, DEN, { vig: 0 });
            nhan(k, 'BÀ', 1560, 660, k.cue('b', 0.2)); nhan(k, 'TÔI', 960, 690, k.cue('b', 1.3)); nhan(k, 'CHỖ GIỮA', 1240, 700, k.cue('b', 2.4), AMBER);
          }, { s: 0.85, y0: 200, z: 1.3, amt: 0.05 });
          vline(k, 'CHỖ GIỮA ĐỂ TRỐNG', L1, -1, { size: 80, color: AMBER });
          return;
        }
        // Bà ngồi vỗ cái gối, dặn.
        if (k.t < k.cue('d')) {
          cam(k, 1180, 760, () => {
            buong(k, { ba: false }, () => { lie(k, 1070, 782, 240, { ...TOI_, face: 'calm' }); baVuot(k, 1385, { face: 'calm', talk: after(k, 'c', 0.6) ? 0.5 : 0 }); });
            shade(k, 0.72, DEN, { vig: 0 });
          }, { z: 1.2, amt: 0.06 });
          vline(k, 'CHỖ GIỮA', L1, -1, { size: 120, color: AMBER });
          vline(k, 'LÀ CHỖ CỦA ÔNG', L2, -1, { size: 96, color: COLD });
          return;
        }
        // Biển chiều: ông đi biển không về.
        cam(k, 980, 620, () => { langBien(k, { time: 'dusk', house: false, wind: 0.6 }); shade(k, 0.35, [{ x: 1000, y: 400, r: 1200 }], { vig: 0 }); }, { z: 1.1, amt: 0.08 });
        vline(k, 'ĐI BIỂN KHÔNG VỀ', L1, -1, { size: 86, color: AMBER });
        vline(k, '16 NĂM', L2, -1, { size: 120, color: COLD });
      },
    },
    {
      // Tôi lăn vào chỗ giữa → bà bật dậy, quát → ngồi vuốt gối đến gần sáng.
      say: '{a}Một đêm trời nóng, tôi ngủ say, lăn vào chỗ giữa. {b}Bà bật dậy, kéo tôi ra, tay run bần bật. {c}Lần đầu tiên tôi nghe bà quát: {q}Không phải chỗ của con! {d}Rồi bà ngồi vuốt lại cái gối, vuốt mãi, như vuốt lưng một người, đến gần sáng.',
      sfx: [['creak', 'b', 0.4], ['stinger', 'q', 0.35], ['wind', 'd', 0.25]],
      draw(k) {
        if (k.t < k.cue('b')) {
          cam(k, 1380, 760, () => {
            buong(k, {}, () => lie(k, 1470, 780, 240, { ...TOI_, face: 'sleep' }));
            shade(k, 0.76, DEN, { vig: 0 });
          }, { z: 1.4, amt: 0.06 });
          vline(k, 'MỘT ĐÊM TRỜI NÓNG', L1, -1, { size: 80, color: AMBER });
          vline(k, 'TÔI LĂN VÀO GIỮA', L2, -1, { size: 84, color: COLD });
          return;
        }
        // Bà ngồi bật dậy, với tay kéo tôi ra; tay run.
        if (k.t < k.cue('c')) {
          const j = Math.sin((k.gt ?? 0) * 45) * 2.5;
          cam(k, 1320, 720, () => {
            buong(k, { ba: false }, () => {
              ch(k, 1120, 800, 250, { ...TOI_, view: 'front', action: 'sit', face: 'fear', arms: 'chest' });
              ch(k, 1440 + j, 798, 300, { ...BA_DEM, view: 'side', flip: true, action: 'sit', face: 'shock', arms: { r: [[12, 2], [25, 4 + j * 0.6]], l: [[10, 6], [22, 10]] } });
            });
            shade(k, 0.74, DEN, { vig: 0 });
          }, { z: 1.4, amt: 0.08 });
          vline(k, 'BÀ BẬT DẬY', L1, -1, { size: 110, color: AMBER });
          vline(k, 'TAY RUN BẦN BẬT', L2, -1, { size: 90, color: COLD });
          return;
        }
        // Cận mặt bà quát.
        if (k.t < k.cue('d')) {
          cam(k, 1420, 640, () => {
            buong(k, { ba: false }, () => {
              ch(k, 1120, 800, 250, { ...TOI_, view: 'front', action: 'sit', face: 'fear', arms: 'chest' });
              ch(k, 1440, 798, 300, { ...BA_DEM, view: 'side', flip: true, action: 'sit', face: 'angry', talk: after(k, 'q') ? 0.8 : 0, arms: 'point' });
            });
            shade(k, 0.72, [...DEN, { x: 1440, y: 620, r: 360, warm: 0.6 }], { vig: 0 });
          }, { z: 1.9, amt: 0.1 });
          if (!after(k, 'q', -0.1)) vline(k, 'LẦN ĐẦU BÀ QUÁT', L1, -1, { size: 90, color: AMBER });
          else { vline(k, 'KHÔNG PHẢI', L1, -1, { size: 120, color: AMBER }); vline(k, 'CHỖ CỦA CON!', L2, -1, { size: 110, color: COLD }); }
          return;
        }
        // Bà ngồi vuốt cái gối đến gần sáng; ánh cửa sổ sáng dần.
        const u = k.at('d', Math.max(1, k.d - k.cue('d')), 'linear');
        cam(k, 1180, 760, () => {
          buong(k, { ba: false }, () => { lie(k, 1070, 782, 240, { ...TOI_, face: 'sad' }); baVuot(k, 1385, { face: 'sad' }); });
          shade(k, lerp(0.76, 0.6, u), [...DEN, { x: 1090, y: 280, r: lerp(160, 620, u) }], { vig: 0 });
        }, { z: 1.2, amt: 0.06 });
        vline(k, 'BÀ VUỐT GỐI', L1, -1, { size: 110, color: AMBER });
        vline(k, 'ĐẾN GẦN SÁNG', L2, -1, { size: 104, color: COLD });
      },
    },
    {
      // Những buổi sáng: gối lõm như có người vừa gối đầu; cát biển dưới chân giường đã quét sạch tối trước.
      say: '{a}Sau đêm ấy, có những sáng, cái gối ở chỗ giữa lõm xuống, như có người vừa gối đầu. {b}Có sáng, dưới chân giường có mấy hạt cát biển, dù tối trước bà đã quét sạch.',
      sfx: [['wind', 'b', 0.25]],
      draw(k) {
        if (k.t < k.cue('b')) {
          cam(k, 900, 700, () => goiNgay(k, { dent: 0.65 }), { amt: 0.1 });
          vline(k, 'GỐI LÕM XUỐNG', L1, -1, { size: 104, color: AMBER });
          vline(k, 'AI VỪA GỐI ĐẦU?', L2, k.cue('a', 2.2), { size: 88, color: COLD });
          return;
        }
        // Chân giường: mấy hạt cát biển trên nền nhà, cái chổi dựng ở góc.
        cam(k, 860, 900, () => {
          buongBa(k, { time: 'day', lamp: false }, () => {
            broom(k, 690, 585, 0.95, 0.1);
            const { ctx } = k;
            for (let i = 0; i < 34; i++) { const x = 720 + k.rand(i + 900) * 300, y = 912 + k.rand(i + 940) * 80, r = 2.2 + k.rand(i + 980) * 2.6; ctx.fillStyle = i % 3 ? '#e8d8a8' : '#f4ecd0'; ctx.beginPath(); ctx.ellipse(x, y, r * 1.2, r, k.rand(i) * 3, 0, TAU); ctx.fill(); }
          });
          shade(k, 0.35, [{ x: 1090, y: 280, r: 900 }, { x: 840, y: 940, r: 360 }], { vig: 0 });
        }, { z: 2.1, amt: 0.1 });
        vline(k, 'CÁT BIỂN', L1, -1, { size: 120, color: AMBER });
        vline(k, 'DƯỚI CHÂN GIƯỜNG', L2, -1, { size: 86, color: COLD });
      },
    },
    {
      // Đêm lạnh: bà thì thầm về phía chỗ giữa → sáng ra mép chăn gấp phủ lên gối → câu cuối vòng về câu đầu.
      say: '{a}Một đêm lạnh, gió biển lùa qua khe cửa. {b}Tôi nghe bà thì thầm về phía chỗ giữa: {q}Ông có lạnh không. {c}Sáng ra, mép chăn ở chỗ giữa được gấp lại, phủ lên cái gối, như có ai vừa đắp cho ai. {d}Giường của bà tôi có ba chỗ. Từ đêm ấy, tôi không dám chắc chỉ có hai người nằm.',
      tail: 0.5,
      sfx: [['wind', 'a', 0.45], ['heartbeat', 'q', 0.3], ['creak', ['d', 1.5], 0.25]],
      draw(k) {
        const LAN = [{ x: 1090, y: 280, r: 420 }, { x: 1240, y: 720, r: 360 }, { x: 1000, y: 700, r: 300 }];
        if (k.t < k.cue('b')) {
          cam(k, 1130, 760, () => {
            buong(k, { lamp: false }, () => lie(k, 1070, 782, 240, { ...TOI_, face: 'fear' }));
            shade(k, 0.82, LAN, { vig: 0 });
          }, { z: 1.45, amt: 0.08 });
          vline(k, 'MỘT ĐÊM LẠNH', L1, -1, { size: 110, color: AMBER });
          return;
        }
        // Lưng bà, cái gối ở chỗ giữa; tiếng thì thầm.
        if (k.t < k.cue('c')) {
          cam(k, 1420, 760, () => {
            buong(k, { lamp: false }, () => lie(k, 1070, 782, 240, { ...TOI_, face: 'fear' }));
            shade(k, 0.82, [...LAN, { x: 1520, y: 720, r: 380 }], { vig: 0 });
          }, { z: 1.6, amt: 0.08 });
          vline(k, 'BÀ THÌ THẦM', L1, -1, { size: 110, color: AMBER });
          vline(k, 'ÔNG CÓ LẠNH KHÔNG', L2, 'q', { size: 80, color: COLD });
          return;
        }
        // Sáng ra: mép chăn gấp lại phủ lên cái gối.
        if (k.t < k.cue('d')) {
          cam(k, 900, 700, () => goiNgay(k, { dent: 0.5, chan: true }), { amt: 0.1 });
          vline(k, 'SÁNG RA', L1, -1, { size: 120, color: AMBER });
          vline(k, 'CHĂN PHỦ LÊN GỐI', L2, -1, { size: 86, color: COLD });
          return;
        }
        // Vòng về câu đầu: cả cái giường ban đêm, máy quay đẩy dần vào chỗ giữa (nối với khung đầu: cận cái gối).
        const z = lerp(1.3, 1.9, k.at('d', Math.max(1, k.d - k.cue('d')), 'inOut'));
        cam(k, 1250, 780, () => {
          buong(k, { chan: true }, () => lie(k, 1070, 782, 240, { ...TOI_, face: 'calm' }));
          shade(k, 0.76, DEN, { vig: 0 });
        }, { s: 0.85, y0: 200, z, amt: 0 });
        vline(k, 'BA CHỖ NẰM', L1, -1, { size: 120, color: AMBER });
        vline(k, 'MẤY NGƯỜI?', L2, k.cue('d', 2.0), { size: 120, color: COLD });
      },
    },
  ],
};
video.scenes = video.scenes.map(grain);
export default video;
