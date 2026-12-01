// Nhân Gian Chưa Kể · Short 1 của tập 172 (Tấm Gương): "Gương đối giường". Theo skill hook-20-giay mục 2 + 5 (mẫu 171).
// Khung 0 = cảnh nhìn từ trong gương (guongNhin): bà quay lưng, bóng mờ ở chỗ giữa, chữ hiện ngay (cue -1); chữ to đặt câu hỏi ở giây 3.
// Mạch: kiêng treo gương đối diện giường → bà treo đúng chỗ ấy 40 năm, không cho ai gỡ, cả làng lắc đầu → đêm nào bà cũng nằm quay
// vào vách (cú bẻ trước giây 15) → lệ ngủ: tôi ngoài, bà sát vách, chỗ giữa để trống có gối thêu chim én → đêm bão, tia chớp, trong
// gương có hai người nằm → quay lại thì trống, gối ướt mặn → câu cuối vòng về câu đầu. 10 giây đầu không tên/địa danh/năm.
// KHÔNG lộ cuộc cãi nhau đêm 1983, câu ông nói, ý nghĩa tấm gương. Dữ kiện chỉ lấy từ lời 172 + Sổ dữ kiện (kich-ban.md).
// Không vẽ ma: bóng ở chỗ giữa ≤ 0.5, không mặt (guongNhin tự chặn). Không cảnh cuối: meta.related.
import { AMBER, COLD, PAPER, shade, vframe, vline, dust } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { BA, TOI, NHIEU, THIN, ch, lie, zoom, namQuay, buongBa, BUONG, guongNhin, langBien } from '/videos/172-tam-guong-dau-giuong/chung.js';

// guongNhin vẽ cậu bé bằng preset TOI dùng chung; doll() chớp mắt đúng giây 0 nếu phase = 0 → khung đầu và thumbnail nhắm mắt.
// Lệch pha chớp mắt (chỉ trong trang render của Short này, không sửa chung.js).
TOI.phase = 1.4;

const TAU = Math.PI * 2, LINE = '#2c1f17';
const after = (k, c, off = 0) => k.t > k.cue(c, off);
const lerp = (a, b, t) => a + (b - a) * t;
const BA_DEM = { ...BA, hat: null }; // bà trong buồng ban đêm, không đội khăn
const L1 = 230, L2 = 360;            // hai dòng chữ lớn (skill hook-20-giay mục 5)
// Máy quay đẩy chậm suốt cảnh (chống đứng hình): phóng quanh (cx, cy) từ z lên z·(1+amt).
const push = (k, cx, cy, fn, amt = 0.06, z = 1) => zoom(k, cx, cy, z * (1 + amt * Math.min(1, k.t / Math.max(1, k.d))), fn);
// Cắt cảnh ngang 1920×1080 vào khung dọc + đẩy máy quay. o.s cỡ dải (1.15 → thấy ~940px bề ngang), o.y0, o.z phóng thêm, o.amt.
const cam = (k, cx, cy, fn, o = {}) => vframe(k, cx, () => push(k, cx, cy, fn, o.amt ?? 0.06, o.z ?? 1), { s: o.s ?? 1.15, y0: o.y0 ?? 150 });
// Tia chớp: hai nhịp loé rồi tắt (0..1), tính từ giây c của cảnh.
const chop = (k, c, dur = 0.9) => { const u = (k.t - c) / dur; return u < 0 || u > 1 ? 0 : (1 - u) ** 2 * (u < 0.12 || u > 0.28 ? 1 : 0.25); };
const loe = (k, a) => { if (a <= 0) return; k.ctx.fillStyle = `rgba(215,230,255,${0.5 * a})`; k.ctx.fillRect(-300, -300, 2520, 1680); };
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }

// Đèn dầu đã tắt (thân đèn + bóng thuỷ tinh, sợi khói mảnh bay lên). (x, y) = đáy đèn.
function denTat(k, x, y, s = 1) {
  const { ctx } = k, t = k.gt ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#5a3c1c', 3, () => { ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(22, -14); ctx.lineTo(-22, -14); ctx.closePath(); });
  P(ctx, '#6e4c22', 3, () => ctx.ellipse(0, -34, 40, 24, 0, 0, TAU));
  P(ctx, '#4a3018', 3, () => ctx.rect(-16, -66, 32, 10));
  P(ctx, 'rgba(200,210,220,0.12)', 2.5, () => { ctx.moveTo(-14, -66); ctx.bezierCurveTo(-40, -86, -36, -120, -12, -138); ctx.lineTo(-14, -156); ctx.lineTo(14, -156); ctx.lineTo(12, -138); ctx.bezierCurveTo(36, -120, 40, -86, 14, -66); ctx.closePath(); }, 'rgba(200,210,220,0.45)');
  ctx.strokeStyle = 'rgba(200,200,205,0.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -150);
  for (let j = 1; j < 12; j++) ctx.lineTo(Math.sin(t * 1.6 + j * 0.8) * 4 * j * 0.35, -150 - j * 14);
  ctx.stroke(); ctx.restore();
}
// Buồng ban đêm (chung.js buongBa) + bà nằm quay lưng sát vách + tôi nằm/ngồi phía ngoài. o.toi: 'lie' | 'sit' | 'look' | false.
function buongDem(k, o = {}) {
  buongBa(k, { time: o.time ?? 'night', lamp: o.lamp ?? true, goi: o.goi ?? {}, guong: o.guong ?? {} }, () => {
    if (o.lamp === false) denTat(k, BUONG.lamp.x, 700, 0.8);
    namQuay(k, 1580, 792, 290, { hair: '#b8b2a8', top: '#4e5a66', blanket: '#6a4a4a', shake: o.shake ?? 0 });
    if (o.toi === 'lie') lie(k, 1070, 782, 240, { ...TOI, face: o.toiFace ?? 'sleep' });
    if (o.toi === 'sit') ch(k, 990, 800, 250, { ...TOI, view: 'front', action: 'sit', face: o.toiFace ?? 'fear', arms: 'chest' });
    if (o.toi === 'look') ch(k, 1000, 800, 250, { ...TOI, view: 'side', action: 'sit', face: o.toiFace ?? 'shock', arms: 'chest' });
  });
}
// Nhãn nhỏ trên giường (toạ độ thế giới, vẽ sau shade).
const nhan = (k, s, x, y, cue, color = PAPER) => k.text(s, x, y, { size: 40, font: 'title', color, fx: 'fade', p: k.at(cue, 0.5), outline: '#000', outlineWidth: 8 });

function thumb(k) {
  vframe(k, 960, () => { guongNhin(k, { toi: 'sit', bong: 0.45, flash: 0.25, goi: { dent: 0.8 } }); shade(k, 0.4, [{ x: 960, y: 620, r: 900 }], { vig: 0 }); }, { s: 0.98, y0: 640 });
  vline(k, 'BÀ TÔI TREO 40 NĂM', 250, 0, { size: 80, color: AMBER });
  vline(k, 'AI NẰM', 410, 0, { size: 118, color: COLD });
  vline(k, 'CHỖ GIỮA?', 560, 0, { size: 118, color: COLD });
}
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.7); } });

const video = {
  meta: {
    title: 'Bà ngoại tôi treo gương đối diện giường suốt 40 năm, không cho ai gỡ… #shorts',
    description: 'Các cụ kiêng treo gương đối diện giường. Bà ngoại tôi treo đúng chỗ ấy một tấm gương, bốn mươi năm, không cho ai gỡ. Một đêm bão, tia chớp rọi vào gương. Trong gương có hai người nằm.\n\nBản đầy đủ: Tấm Gương | Bà Ngoại Tôi Không Cho Ai Gỡ Tấm Gương Đầu Giường, trên kênh Nhân Gian Chưa Kể. Truyện hư cấu.',
    links: [['▶ Bản đầy đủ: Tấm Gương', '172-tam-guong-dau-giuong']],
    tags: ['gương đối diện giường', 'kiêng treo gương đối diện giường', 'treo gương trong phòng ngủ', 'truyện ma', 'chuyện tâm linh', 'chuyện bà ngoại', 'shorts', 'nhân gian chưa kể'],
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
      // 0–15 giây: niềm tin ai cũng biết → bà treo đúng chỗ ấy 40 năm (bẻ) → cả làng lắc đầu → đêm nào bà cũng quay vào vách (bẻ 2).
      say: '{a}Các cụ kiêng treo gương đối diện giường. {b}Bà ngoại tôi treo đúng chỗ ấy một tấm gương, bốn mươi năm, không cho ai gỡ. {c}Cả làng lắc đầu: gương đối giường là rước ma vào buồng. {d}Vậy mà đêm nào, bà cũng nằm quay mặt vào vách. {e}Không bao giờ quay ra phía gương.',
      sfx: [['thunder', 0.05, 0.3], ['wind', 0.2, 0.3], ['thunder', 2.3, 0.25], ['heartbeat', 'd', 0.3]],
      draw(k) {
        // Khung 0 → giây ~3,8: nhìn từ trong gương. Chữ dòng 1 hiện ngay (cue -1), câu hỏi to ở giây 3.
        if (k.t < k.cue('b', 1.0)) {
          const f = Math.max(0.8 * chop(k, 0.05, 1.1), chop(k, 2.3, 0.9));
          cam(k, 960, 600, () => { guongNhin(k, { toi: 'sit', bong: 0.45, flash: f, goi: { dent: 0.8 } }); shade(k, 0.4, [{ x: 960, y: 620, r: 900 }], { vig: 0 }); }, { s: 0.98, y0: 330, amt: 0.08 });
          vline(k, 'KIÊNG GƯƠNG ĐỐI GIƯỜNG', L1, -1, { size: 66, color: AMBER });
          vline(k, 'TRONG GƯƠNG CÓ AI?', L2, 3, { size: 78, color: COLD });
          return;
        }
        // Tấm gương khung chim én trên vách, bà đứng cạnh: 40 năm không cho ai gỡ.
        if (k.t < k.cue('c')) {
          cam(k, 560, 520, () => { buongBa(k, { time: 'dawn', lamp: false }); ch(k, 650, 905, 330, { ...BA, view: 'side', flip: true, face: 'calm', arms: 'chest' }); shade(k, 0.35, [{ x: 380, y: 470, r: 620, warm: 0.6 }], { vig: 0 }); });
          vline(k, '40 NĂM', L1, -1, { size: 120, color: AMBER });
          vline(k, 'KHÔNG CHO AI GỠ', L2, -1, { size: 84, color: COLD });
          return;
        }
        // Người già trong làng đứng trước nhà bà, lắc đầu.
        if (k.t < k.cue('d')) {
          const sh = Math.sin(k.t * 7);
          cam(k, 1180, 620, () => {
            langBien(k, { time: 'day', boats: false, wind: 0.3 });
            ch(k, 1060, 905, 320, { ...NHIEU, view: 'front', face: 'angry', arms: 'back', tilt: 7 * sh, look: 2 * sh });
            ch(k, 1270, 905, 335, { ...THIN, view: 'front', face: 'sad', arms: 'back', tilt: -6 * sh, look: -2 * sh, phase: 1.3 });
            shade(k, 0.18, [{ x: 1200, y: 300, r: 1500 }], { vig: 0 });
          });
          vline(k, 'CẢ LÀNG LẮC ĐẦU', L1, -1, { size: 92, color: AMBER });
          vline(k, 'RƯỚC MA VÀO BUỒNG', L2, -1, { size: 78, color: COLD });
          return;
        }
        // Đêm: bà nằm quay lưng sát vách; máy quay lia từ lưng bà sang tấm gương ở vách đối diện.
        const u = k.at(k.cue('e', -0.2), 1.6, 'inOut');
        cam(k, lerp(1430, 600, u), 760, () => { buongDem(k, { toi: 'lie' }); shade(k, 0.8, [{ x: BUONG.lamp.x, y: 610, r: 760, warm: 1, flicker: 1 }, { x: 1560, y: 720, r: 380 }], { vig: 0 }); }, { z: lerp(1.25, 1, u), amt: 0.04 });
        if (!after(k, 'e', -0.2)) { vline(k, 'ĐÊM NÀO CŨNG', L1, -1, { size: 96, color: AMBER }); vline(k, 'QUAY MẶT VÀO VÁCH', L2, -1, { size: 80, color: COLD }); }
        else { vline(k, 'KHÔNG BAO GIỜ', L1, -1, { size: 96, color: AMBER }); vline(k, 'QUAY RA PHÍA GƯƠNG', L2, -1, { size: 76, color: COLD }); }
      },
    },
    {
      // Lệ ngủ: tôi ngoài, bà sát vách, chỗ giữa trống có gối thêu chim én.
      say: '{a}Ngủ với bà, tôi nằm phía ngoài, bà nằm sát vách. {b}Chỗ giữa để trống, chỉ có một cái gối thêu đôi chim én. {c}Không ai được nằm vào.',
      draw(k) {
        const L = [{ x: BUONG.lamp.x, y: 610, r: 800, warm: 1, flicker: 1 }, { x: 1240, y: 720, r: 460 }, { x: 1560, y: 720, r: 380 }];
        if (k.t < k.cue('b')) {
          cam(k, 1250, 640, () => {
            buongDem(k, { toi: 'lie', toiFace: 'calm' }); shade(k, 0.74, L, { vig: 0 });
            nhan(k, 'TÔI', 960, 690, k.cue('a', 1.0)); nhan(k, 'BÀ', 1540, 660, k.cue('a', 2.1)); nhan(k, 'CHỖ GIỮA', 1240, 700, k.cue('b', -0.2), AMBER);
          }, { s: 0.85, y0: 200, z: 1.3, amt: 0.05 });
          vline(k, 'NGỦ VỚI BÀ', L1, -1, { size: 100, color: AMBER });
          return;
        }
        // Cận gối thêu đôi chim én ở chỗ giữa, dưới ánh đèn.
        cam(k, 1240, 760, () => { buongDem(k, { toi: 'lie', toiFace: 'calm' }); dust(k, 1100, 620, 300, 200, 18, 0.4); shade(k, 0.6, [{ x: 1240, y: 740, r: 520, warm: 0.8, flicker: 1 }], { vig: 0 }); }, { z: 2.5, amt: 0.08 });
        vline(k, 'CHỖ GIỮA ĐỂ TRỐNG', L1, -1, { size: 80, color: AMBER });
        vline(k, 'KHÔNG AI ĐƯỢC NẰM', L2, 'c', { size: 80, color: COLD });
      },
    },
    {
      // Đêm bão: đèn tắt, tôi ngồi dậy → chớp rọi vào gương → trong gương có hai người nằm (khoảnh khắc "không thể" duy nhất).
      say: '{a}Một đêm bão, đèn dầu tắt. Tôi ngồi dậy, định thắp lại. {b}Đúng lúc ấy, một tia chớp loé lên, rọi thẳng vào tấm gương. {c}Trong gương có hai người nằm. {d}Bà tôi quay mặt vào vách. Còn ở chỗ giữa, có một người nằm nghiêng, quay mặt về phía lưng bà.',
      sfx: [['wind', 'a', 0.4], ['thunder', ['b', 0.35], 0.5], ['stinger', 'c', 0.4], ['heartbeat', 'd', 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) {
          const w = chop(k, k.cue('a', 1.6), 1.2) * 0.6;
          cam(k, 1230, 760, () => { buongDem(k, { time: 'storm', lamp: false, toi: 'sit' }); shade(k, 0.84, [{ x: 1090, y: 280, r: 520 }, { x: 1000, y: 680, r: 360 }], { vig: 0 }); loe(k, w); }, { z: 1.3 });
          vline(k, 'MỘT ĐÊM BÃO', L1, -1, { size: 100, color: AMBER });
          vline(k, 'ĐÈN DẦU TẮT', L2, -1, { size: 90, color: COLD });
          return;
        }
        if (k.t < k.cue('c')) {
          const f = chop(k, k.cue('b', 0.35), 1.3);
          cam(k, 640, 520, () => { buongDem(k, { time: 'storm', lamp: false, toi: 'sit', guong: { glint: 1.5 * f } }); shade(k, 0.82, [{ x: 360, y: 480, r: 520 }, { x: 1090, y: 280, r: 420 }], { vig: 0 }); loe(k, f); }, { amt: 0.1 });
          vline(k, 'TIA CHỚP', L1, -1, { size: 110, color: AMBER });
          vline(k, 'RỌI VÀO GƯƠNG', L2, -1, { size: 96, color: COLD });
          return;
        }
        // Trong gương: bà quay lưng sát vách, chỗ giữa có bóng một người nằm nghiêng quay về phía lưng bà (mờ, không mặt).
        const f = Math.max(chop(k, k.cue('c'), 1.0), 0.7 * chop(k, k.cue('d', 1.5), 1.0));
        const z = 1 + 0.32 * k.at('d', 3.5, 'inOut');
        vframe(k, 960, () => zoom(k, 880, 700, z, () => { guongNhin(k, { toi: 'sit', bong: 0.5, flash: 0.25 + f, goi: { dent: 0.8 } }); shade(k, 0.4, [{ x: 900, y: 680, r: 800 }], { vig: 0 }); }), { s: 0.98, y0: 330 });
        vline(k, 'TRONG GƯƠNG', L1, -1, { size: 110, color: AMBER });
        vline(k, 'CÓ HAI NGƯỜI NẰM', L2, -1, { size: 88, color: COLD });
      },
    },
    {
      // Quay lại: chỗ giữa trống, gối lõm, ướt sũng, mặn → câu cuối vòng về câu đầu.
      say: '{a}Tôi quay phắt lại. {b}Chỗ giữa trống trơn. Chỉ có cái gối, lõm xuống, ướt sũng, mặn chát như nước biển. {c}Các cụ kiêng treo gương đối diện giường. Bà tôi treo bốn mươi năm. {d}Vậy người nằm ở chỗ giữa, là ai?',
      tail: 0.5,
      sfx: [['heartbeat', 'a', 0.35], ['drip', ['b', 1.4], 0.4], ['drip', ['b', 2.3], 0.35], ['wind', 'c', 0.25], ['thunder', ['d', 1.2], 0.25]],
      draw(k) {
        const L = [{ x: 1090, y: 280, r: 460 }, { x: 1240, y: 720, r: 380 }, { x: 1000, y: 680, r: 320 }];
        // Quay lại: chỗ giữa trống (máy quay nhìn qua vai cậu bé), rồi cận cái gối lõm, ướt sũng.
        if (k.t < k.cue('b', 1.1)) {
          cam(k, 1200, 760, () => { buongDem(k, { time: 'storm', lamp: false, toi: 'look', goi: { dent: 1, wet: 0.8 } }); shade(k, 0.82, L, { vig: 0 }); }, { z: 1.3, amt: 0.1 });
          vline(k, 'QUAY LẠI', L1, -1, { size: 110, color: AMBER });
          vline(k, 'TRỐNG TRƠN', L2, 'b', { size: 100, color: COLD });
          return;
        }
        if (k.t < k.cue('c')) {
          cam(k, 1240, 760, () => { buongDem(k, { time: 'storm', lamp: false, toi: 'look', goi: { dent: 1, wet: 1 } }); shade(k, 0.7, [{ x: 1240, y: 740, r: 480 }], { vig: 0 }); }, { z: 2.6, amt: 0.1 });
          vline(k, 'GỐI LÕM, ƯỚT SŨNG', L1, -1, { size: 84, color: COLD });
          vline(k, 'MẶN NHƯ NƯỚC BIỂN', L2, k.cue('b', 3.0), { size: 82, color: AMBER });
          return;
        }
        // Lại nhìn vào gương (vòng về khung đầu): chỗ giữa trống; cuối cảnh bóng mờ hiện lại thật khẽ để nối vòng lặp.
        const z = 1 + 0.25 * k.at('d', 3, 'inOut');
        const bong = 0.3 * k.at(k.cue('d', 1.2), 1.4);
        const f = 0.7 * chop(k, k.cue('d', 1.2), 1.0);
        vframe(k, 960, () => zoom(k, 880, 700, z, () => { guongNhin(k, { toi: 'sit', bong, flash: f, goi: { dent: 1, wet: 1 } }); shade(k, 0.48, [{ x: 900, y: 680, r: 800 }], { vig: 0 }); }), { s: 0.98, y0: 330 });
        if (!after(k, 'd')) { vline(k, 'KIÊNG GƯƠNG ĐỐI GIƯỜNG', L1, -1, { size: 66, color: AMBER }); vline(k, 'BÀ TÔI TREO 40 NĂM', L2, -1, { size: 80, color: COLD }); }
        else { vline(k, 'NGƯỜI NẰM CHỖ GIỮA', L1, -1, { size: 76, color: AMBER }); vline(k, 'LÀ AI?', L2, -1, { size: 120, color: COLD }); }
      },
    },
  ],
};
video.scenes = video.scenes.map(grain);
export default video;
