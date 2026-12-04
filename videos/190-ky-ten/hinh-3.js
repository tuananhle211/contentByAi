// Hình chương 5 "Lễ đầy tháng" + chương 6 "Một giờ sáng" + poster tập sau / đăng ký (s24–s34) — Kỵ Tên. Lời ở video.js. Mọi cảnh vx: 960.
// Khoảnh khắc "không thể" duy nhất: s30 cái nôi tự đưa (không ai cầm dây). Hồi tưởng 1990 phủ cold().
import { quote, tag, chapter } from '/channel/nhan-gian.js';
import { nha } from '/channel/nhan-gian-ke.js';
import { congNha, CONG } from '/channel/nhan-gian-babi.js';
import {
  AMBER, COLD, TOI, BO, ME, ME_90, BA, CO, BAO_VE, PH, HL, NM, NM_DEN, VN_, HCD, HCD_DEN, khaiSinh, giaPha, hopBanh, thu, phongBi, baoTu, mamMu,
  khuTT, hanhLang, HL_DEN, congNM, vienNhi, hieuCD, beNa, dongHo, lerp, ch, boc, tien, mix, dua, black, tayCan, P, T, TAU,
} from './chung.js';
import { chup, nen, mat, phu } from '/videos/182-phoi-ao-qua-dem/shot.js';
import { trongPhong, duongQue, emNgu, huong, ban, can, EM3, DEM, NGAY, matP, beEm } from './canh.js';

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const CU = { cold: 0.88 };
// phan(k, x): TẤM PHẢN GỖ thấp ở gian thờ (mặt phản y 792, sàn nha() 870).
function phan(k, x) { const { ctx } = k; P(ctx, '#5e4230', 3, () => ctx.rect(x - 200, 790, 400, 22)); for (const dx of [-190, 170]) P(ctx, '#4e3626', 2.5, () => ctx.rect(x + dx, 812, 20, 58)); }
// Lễ đầy tháng: căn phòng ban ngày, cất nôi, mâm cúng mụ giữa phòng.
function leDay(k, o = {}) {
  trongPhong(k, { time: 'ngay', gio: [9, 0], noi: false, me: o.me ?? { x: 1440, view: 'side', flip: true, action: 'stand', be: true, face: 'calm' }, toi: o.toi });
  mamMu(k, 1130, PH.floor, 0.75, { huong: true });
  if (o.giay) baoTu(k, 1240, PH.floor - 218, 0.16, { rot: -0.3 });
  if (o.ba !== false) { const b = ch(k, o.baX ?? 860, PH.floor, 315, { ...BA, view: 'side', face: o.baFace ?? 'calm', arms: o.baArms ?? 'chest', talk: o.baTalk ?? 0, flip: o.baFlip }); if (o.huong !== false) huong(k, b.hand[0], b.hand[1], 1); }
}

// ===== s24 — CHƯƠNG 5: cất hộp về chỗ cũ · mâm cúng mụ · bà khấn "cháu gái con anh Thành, chị Hoà", bỏ qua cái tên =====
export const s24 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      can(k, 0, k.cue('b'), () => { ban(k, '#4a3626'); hopBanh(k, 960, 500, 1.3, { mo: 1 - tien(k, ['a', 0.6], 1.6), lop: 'thu' }); }, { z0: 1.08, z1: 1, y: 500 });
      phu(k, 0.16);
      if (k.t < k.cue('a', 3)) chapter(k, 5, 'Lễ đầy tháng');
      tag(k, 'BA HÔM SAU · LỄ ĐẦY THÁNG', ['a', 3.2]);
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1100, 600, 1.15], ['c', 1080, 580, 1.3]], () => leDay(k, { toi: { x: 1660, view: 'side', flip: true, action: 'stand', face: 'calm' } }), NGAY(0.26));
      quote(k, 'Xôi gấc, gà luộc, mười hai chén chè.', ['b', 1], { size: 60, until: 'c' });
      return;
    }
    can(k, 'c', k.d - k.cue('c'), () => mat(k, BA, { bg: [[1100, 520, 1.5], () => leDay(k, { ba: false })], view: 'side', face: 'calm', talk: 0.5, a: 0.3, l: [{ x: 700, y: 250, r: 1500 }], fn: (i) => huong(k, i.hand[0], i.hand[1], 3) }), { z0: 1, z1: 1.06, y: 420 });
    quote(k, 'Cháu gái con anh Thành, chị Hoà…', ['c', 3], { size: 62 });
  },
};

// ===== s25 — mẹ: "Mẹ đọc tên nó đi. Một lần thôi." · bà: "Nhà này không có đứa nào tên ấy." · tôi đặt giấy báo tử lên mâm =====
export const s25 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      can(k, 0, k.cue('b'), () => matP(k, ME, { time: 'ngay', be: true, face: 'sad', talk: after(k, 'q') ? 0.4 : 0, look: -0.5, bgv: [1300, 520, 1.5], noi: false }), { z0: 1, z1: 1.06, y: 420 });
      quote(k, 'Mẹ đọc tên nó đi. Một lần thôi.', 'q', { color: AMBER, size: 64, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      can(k, 'b', k.cue('c') - k.cue('b'), () => mat(k, BA, { bg: [[1100, 520, 1.5], () => leDay(k, { ba: false })], view: 'side', face: 'blank', talk: after(k, 'q2') ? 0.5 : 0, a: 0.3, l: [{ x: 700, y: 250, r: 1500 }] }), { z0: 1, z1: 1.06, y: 420 });
      quote(k, 'Nhà này không có đứa nào tên ấy.', 'q2', { color: COLD, size: 64, until: 'c' });
      return;
    }
    const m = mix(k, 'c', 'end', 0.45);
    if (k.t < m) { chup(k, [[k.cue('c'), 1300, 600, 1.4], [m, 1320, 600, 1.5]], () => leDay(k, { baFace: 'blank', toi: { x: 1560, view: 'side', flip: false, action: 'walk', face: 'angry', arms: 'hold' } }), NGAY(0.26)); return; }
    const u = tien(k, m, 1.8);
    nen(k, [1130, 640, 2], () => leDay(k, { ba: false }), 7);
    can(k, m, k.d - m, () => {
      baoTu(k, lerp(1300, 1000, u), lerp(420, 560, u), 0.62, { rot: lerp(0.2, -0.08, u) });
      tayCan(k, 1800, 200, lerp(1440, 1170, u), lerp(360, 520, u), { w: 62, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.5, pose: 'grip', mirror: true, taper: 1.3 });
    }, { z0: 1, z1: 1.05, y: 520 });
    phu(k, 0.1);
    quote(k, 'Tôi đặt tờ giấy báo tử lên mâm cúng.', m, { color: AMBER, size: 60 });
  },
};

// ===== s26 — tay bà run · bà biết tên Na, không biết Na đã mất · HỒI TƯỞNG: cô bế Na sốt cao về làng, bà đứng sau cổng · "Nhà này không có đứa con gái nào tên Nguyệt." =====
export const s26 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      nen(k, [1130, 600, 1.8], () => leDay(k, { ba: false }), 8);
      const r = Math.sin(T(k) * 26) * 5;
      can(k, 0, k.cue('b'), () => {
        baoTu(k, 960 + r, 480, 0.85, { rot: -0.04, hl: after(k, 'a', 3) ? 'ten' : null });
        tayCan(k, 200, 1100, 650 + r, 560, { w: 60, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.85, pose: 'grip', old: true, taper: 1.4 });
        tayCan(k, 1720, 1100, 1270 + r, 560, { w: 60, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.85, pose: 'grip', old: true, mirror: true, taper: 1.4 });
      }, { z0: 1, z1: 1.06, y: 480 });
      phu(k, 0.1);
      quote(k, 'Bà biết cái tên Na. Bà chỉ không biết Na đã mất.', ['a', 2.5], { size: 58, until: 'b' });
      return;
    }
    if (k.t < k.cue('q')) {
      chup(k, [[k.cue('b'), 1100, 640, 1.3], ['q', 1120, 660, 1.45]], () => congNha(k, { time: 'dusk' }, () => { const c = ch(k, CONG.gate - 20, CONG.outY, 300, { ...CO, view: 'front', face: 'cry', tears: 0.6, arms: 'hold' }); beNa(k, c.hand[0] + 10, c.hand[1] - 4, 0.82); }), { a: 0.45, l: [{ x: 1500, y: 300, r: 1300, warm: 1 }], vig: 0.6, ...CU });
      tag(k, 'CHIỀU 8 THÁNG MỘT, 1990', 'b');
      quote(k, 'Bà đứng sau cổng. Không mở.', ['b', 5], { size: 62 });
      return;
    }
    can(k, 'q', k.d - k.cue('q'), () => mat(k, BA, { bg: [[1100, 560, 1.4], () => congNha(k, { time: 'dusk' })], face: 'blank', talk: 0.5, a: 0.5, l: [{ x: 1300, y: 300, r: 1100, warm: 1 }], ...CU }), { z0: 1, z1: 1.06, y: 420 });
    quote(k, 'Nhà này không có đứa con gái nào tên Nguyệt.', 'q', { color: COLD, size: 60 });
  },
};

// ===== s27 — tối ấy mẹ mở cửa · cầm nhẫn cưới lúc mười giờ đêm · viện bắt tạm ứng, cô chạy sang nhà máy, bảo vệ không cho vào · cô đứng ở cổng đến sáng =====
export const s27 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const m = mix(k, 'a', 'b', 0.38);
      if (k.t < m) {
        chup(k, [[0, 500, 560, 1.4], [m, 520, 560, 1.55]], () => { hanhLang(k, { mua: true }); ch(k, 340, HL.floor, 330, { ...ME_90, view: 'side', face: 'shock', arms: 'down' }); const c = ch(k, 650, HL.floor, 335, { ...CO, view: 'side', flip: true, face: 'cry', tears: 0.5, arms: 'hold', talk: 0.4 }); beNa(k, c.hand[0] - 6, c.hand[1] - 4, 0.9, { flip: true }); }, { a: 0.7, l: [HL_DEN()], vig: 0.6, ...CU });
        return;
      }
      chup(k, [[m, 1000, 600, 1.2], ['b', 1000, 580, 1.35]], () => { hieuCD(k); ch(k, 850, HCD.ground, 330, { ...ME_90, view: 'side', face: 'fear', arms: 'raise' }); }, { a: 0.68, l: [HCD_DEN()], vig: 0.6, ...CU });
      tag(k, '10 GIỜ ĐÊM · HIỆU CẦM ĐỒ ĐẦU CHỢ', m);
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1180, 620, 1.2], ['c', 1220, 620, 1.35]], () => { congNM(k); ch(k, 1060, NM.ground, 330, { ...CO, view: 'side', face: 'cry', tears: 0.4, arms: 'raise', talk: 0.4 }); ch(k, 1300, NM.ground, 345, { ...BAO_VE, view: 'side', flip: true, face: 'angry', arms: 'point' }); }, { a: 0.66, l: NM_DEN(), vig: 0.6, ...CU });
      quote(k, 'Bảo vệ không cho vào.', ['b', 4], { size: 62, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 960, 600, 1.05], ['end', 1000, 620, 1.2]], () => { congNM(k); ch(k, 1000, NM.ground, 330, { ...CO, view: 'front', face: 'sad', arms: 'chest' }); }, { a: 0.62, l: [...NM_DEN(), { x: 960, y: -100, r: 1200 }], vig: 0.6, ...CU });
    quote(k, 'Cô đứng ở cổng nhà máy đến sáng.', ['c', 0.3], { color: COLD, size: 62 });
  },
};

// ===== s28 — hành lang khoa nhi: Na gọi mẹ ơi, mẹ tôi đáp "Na ơi, mẹ đây" · 1 giờ 05 · mười một năm mẹ giữ lời · "Mẹ muốn trong họ có một người, ngày nào cũng phải gọi." =====
export const s28 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 900, 600, 1.3], ['b', 880, 640, 1.6]], () => { vienNhi(k, { gio: [0, 50] }); const m = ch(k, VN_.ghe.x, VN_.ghe.y - 148, 330, { ...ME_90, view: 'side', action: 'sit', face: 'sad', arms: 'hold', talk: after(k, 'a', 5) ? 0.4 : 0 }); beNa(k, m.hand[0] + 4, m.hand[1] - 4, 0.9); }, { a: 0.6, l: [{ x: VN_.den.x, y: VN_.den.y + 60, r: 900, warm: 0.5 }], vig: 0.6, ...CU });
      tag(k, 'KHOA NHI · GẦN MỘT GIỜ SÁNG', 'a');
      quote(k, 'Na ơi, mẹ đây.', ['a', 6.5], { color: AMBER, size: 70, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), VN_.dh.x, VN_.dh.y, 2.4], ['c', VN_.dh.x, VN_.dh.y + 10, 2.8]], () => vienNhi(k, { gio: [1, 5] }), { a: 0.55, l: [{ x: VN_.dh.x, y: VN_.dh.y, r: 400, warm: 0.4 }], vig: 0.6, ...CU });
      quote(k, 'Một giờ năm phút.', ['b', 0.3], { color: COLD, size: 72, until: 'c' });
      return;
    }
    can(k, 'c', k.d - k.cue('c'), () => mat(k, ME, { bg: [[1100, 520, 1.5], () => leDay(k, { ba: false, me: false })], face: 'sad', tears: 0.8, talk: 0.45, a: 0.3, l: [{ x: 700, y: 250, r: 1500 }] }), { z0: 1, z1: 1.07, y: 420 });
    quote(k, 'Mẹ muốn trong họ có một người, ngày nào cũng phải gọi.', ['c', 3], { color: AMBER, size: 58 });
  },
};

// ===== s29 — bố đứng ngoài hành lang nhìn về nhà máy đến khuya · bà nằm quay mặt vào tường · không gọi Nguyệt, không gọi Na =====
export const s29 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { chup(k, [[0, 900, 560, 1.2], ['b', 1000, 560, 1.35]], () => { hanhLang(k); ch(k, 820, HL.floor, 345, { ...BO, view: 'side', face: 'sad', arms: 'down' }); }, { a: 0.72, l: [HL_DEN()], vig: 0.6 }); return; }
    if (k.t < k.cue('c')) { chup(k, [[k.cue('b'), 400, 640, 1.5], ['c', 380, 660, 1.7]], () => trongPhong(k, { time: 'dem', gio: [11, 20], em: false, baNam: {} }), DEM(0.72)); quote(k, 'Bà nằm quay mặt vào tường.', ['b', 2.5], { size: 62, until: 'c' }); return; }
    chup(k, [[k.cue('c'), 330, 660, 1.9], ['end', 310, 680, 2.2]], () => trongPhong(k, { time: 'dem', gio: [11, 40], em: false, baNam: { shake: 0.4 } }), DEM(0.78));
    quote(k, 'Không gọi Nguyệt. Không gọi Na.', ['c', 1.5], { color: COLD, size: 64 });
  },
};

// ===== s30 — CHƯƠNG 6: tôi ngồi chờ · 1 giờ, em không khóc · cái nôi tự đưa, kẽo kẹt · không ai cầm dây =====
export const s30 = {
  vx: 960,
  draw(k) {
    const swing = tien(k, ['b', 1.0], 2.4, 'in') * 0.075 * Math.sin((k.t - k.cue('b', 1.0)) * 1.6);
    const a = after(k, 'b', 1.0) ? swing : 0;
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1330, 520, 1.3], ['b', 1280, 460, 1.5]], () => trongPhong(k, { time: 'dem', gio: [0, 58], giay: true, khoc: 0, toi: { x: 1450, flip: true, face: 'calm', look: 0.2 } }), DEM(0.72));
      if (k.t < k.cue('a', 3)) chapter(k, 6, 'Một giờ sáng');
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1000, 470, 1.25], ['c', 920, 520, 1.6]], () => trongPhong(k, { time: 'dem', gio: [1, 0], giay: true, khoc: 0, a, day: 'tha' }), DEM(0.8, [{ x: 1000, y: 500, r: 500, warm: 0.4 }]));
      quote(k, 'Cái nôi đang đưa.', ['b', 2.2], { color: COLD, size: 70, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 640, 600, 1.0], ['end', 760, 600, 1.15]], () => trongPhong(k, { time: 'dem', gio: [1, 1], khoc: 0, a, day: 'tha', baNam: {}, meNam: true }), DEM(0.8, [{ x: 900, y: 600, r: 500, warm: 0.4 }]));
    quote(k, 'Không ai cầm dây nôi.', ['c', 2.5], { color: COLD, size: 66 });
  },
};

// ===== s31 — "Na à?" · cái nôi đứng lại · em ngủ say, hai tay nắm đặt hai bên má =====
export const s31 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      can(k, 0, k.cue('b'), () => matP(k, TOI, { face: 'fear', talk: after(k, 'a', 1.8) ? 0.25 : 0, look: -0.5, bgv: [1300, 480, 1.5] }), { z0: 1, z1: 1.07, y: 420 });
      quote(k, 'Na à?', ['a', 2], { color: AMBER, size: 80 });
      return;
    }
    if (k.t < k.cue('c')) {
      const st = 1 - tien(k, 'b', 1.6);
      chup(k, [[k.cue('b'), 920, 560, 1.7], ['c', 910, 560, 1.85]], () => trongPhong(k, { time: 'dem', gio: [1, 2], khoc: 0, a: 0.05 * st * Math.sin((k.t - k.cue('b')) * 2.2), day: 'tha' }), DEM(0.8, [{ x: 900, y: 600, r: 500, warm: 0.4 }]));
      quote(k, 'Cái nôi đứng lại.', ['b', 0.4], { color: COLD, size: 70 });
      return;
    }
    black(k, '#1c140e');
    can(k, 'c', k.d - k.cue('c'), () => emNgu(k, 960, 480, 1.3, { d: 0.18 }), { z0: 1, z1: 1.1, y: 470 });
    phu(k, 0.3);
    quote(k, 'Như trẻ con ngủ khi biết có người canh.', ['c', 3], { size: 60 });
  },
};

// ===== s32 — bố đưa bà về quê, tôi đi theo · bố viết thêm dòng "Đỗ Thị Na, con của Nguyệt" (mực xanh) · bà ngồi nhìn, không ngăn, không nói =====
export const s32 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { chup(k, [[0, 960, 600, 1.15], ['b', 920, 640, 1.3]], () => duongQue(k, { time: 'ngay' }), { a: 0.2, l: [{ x: 960, y: 200, r: 1800 }], vig: 0.5 }); tag(k, 'SÁNG HÔM SAU', 'a'); return; }
    if (k.t < k.cue('c')) {
      const u = tien(k, ['b', 1], k.cue('c') - k.cue('b') - 1.5, 'linear');
      can(k, 'b', k.cue('c') - k.cue('b'), () => {
        ban(k, '#2a1c14'); giaPha(k, 740, 380, 1.28, { them: u });
        const px = 740 + (60 + 380 * Math.min(1, u * 1.1)) * 1.28, py = 380 + (u < 0.5 ? 186 : 224) * 1.28;
        tayCan(k, 1800, 1100, px + 30, py + 40, { w: 62, skin: BO.skin, sleeve: BO.top, sleeveLen: 0.85, pose: 'grip', mirror: true, taper: 1.4 });
        const { ctx } = k; ctx.strokeStyle = '#1e3a7a'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 60, py - 70); ctx.stroke();
      }, { z0: 1.05, z1: 1.2, x: 1100, y: 560 });
      phu(k, 0.12);
      quote(k, 'Đỗ Thị Na, con của Nguyệt.', ['b', 3], { color: AMBER, size: 64, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 900, 560, 1.3], ['end', 920, 560, 1.45]], () => { nha(k, { time: 'day', incense: true }); phan(k, 700); ch(k, 700, 792, 300, { ...BA, view: 'side', action: 'sit', face: 'blank', arms: 'hold' }); ch(k, 1150, 870, 330, { ...BO, view: 'side', flip: true, action: 'kneel', face: 'sad', arms: 'hold' }); }, { a: 0.38, l: [{ x: 930, y: 450, r: 950, warm: 0.6 }], vig: 0.55 });
    quote(k, 'Bà không ngăn. Cũng không nói một câu nào.', ['c', 2], { size: 60 });
  },
};

// ===== s33 — thư trả lời ba dòng: "Em đừng gọi con bé là Na nữa. Na của chị chỉ có một." · mẹ gọi em là Nguyệt, một giờ em không khóc nữa · bà sống thêm sáu năm, vẫn gọi cái Mít =====
const THU2 = ['Hoà ơi, chị nhận được thư rồi.', 'Chị cảm ơn em, cảm ơn anh Thành.', 'Em đừng gọi con bé là Na nữa.', 'Na của chị chỉ có một.'];
export const s33 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const m = mix(k, 'a', 'q', 0.55);
      if (k.t < m) { can(k, 0, m, () => { ban(k, '#4a3626'); phongBi(k, 960, 480, 1.6, { rot: 0.03 }); }, { z0: 1, z1: 1.08, x: 900, y: 460 }); phu(k, 0.12); tag(k, 'MỘT THÁNG SAU', 'a'); return; }
      can(k, m, k.cue('b') - m, () => { ban(k, '#4a3626'); thu(k, 1000, 560, 1.45, { dong: THU2, hl: after(k, 'q') ? [2, 3] : [], ky: 'Nguyệt' }); }, { z0: 1, z1: 1.12, y: 380 });
      phu(k, 0.12);
      quote(k, 'Na của chị chỉ có một.', ['q', 3], { color: AMBER, size: 66 });
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1050, 470, 1.25], ['c', 1120, 400, 1.6]], () => trongPhong(k, { time: 'dem', gio: [1, 0], giay: true, khoc: 0 }), DEM(0.74));
      quote(k, 'Một giờ sáng, em không khóc nữa.', ['b', 3], { size: 62, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 820, 580, 1.3], ['end', 800, 560, 1.45]], () => { nha(k, { time: 'day' }); phan(k, 760); const b = ch(k, 760, 792, 300, { ...BA, view: 'side', action: 'sit', face: 'happy', arms: 'hold', talk: 0.4 }); beEm(k, b, 300); }, { a: 0.32, l: [{ x: 700, y: 400, r: 1100, warm: 0.6 }], vig: 0.55 });
    quote(k, 'Đến lúc mất, bà vẫn gọi em là cái Mít.', ['c', 2.5], { size: 60 });
  },
};

// ===== s34 — kết vòng: kiêng đặt tên trùng người đã khuất · mẹ đặt theo người còn sống · năm em lên ba: "Con tên là Na." =====
export const s34 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { can(k, 0, k.cue('b'), () => { ban(k); khaiSinh(k, 960, 500, 1.05, { hl: 1 }); }, { z0: 1.0, z1: 1.1 }); phu(k, 0.12); quote(k, 'Kiêng đặt tên con trùng tên người đã khuất.', ['a', 0.3], { color: AMBER, size: 62 }); return; }
    if (k.t < k.cue('c')) { can(k, 'b', k.cue('c') - k.cue('b'), () => matP(k, ME, { time: 'ngay', face: 'calm', look: 0.3, bgv: [700, 520, 1.5], em: false }), { z0: 1, z1: 1.06, y: 420 }); quote(k, 'Mẹ đặt tên em theo một người còn sống.', ['b', 1], { size: 60, until: 'c' }); return; }
    if (k.t < k.cue('d')) {
      chup(k, [[k.cue('c'), 900, 640, 1.2], ['d', 930, 700, 1.5]], () => { khuTT(k, { time: 'ngay' }); ch(k, 1060, 905, 330, { ...ME, hat: null, top: '#6a7a8a', view: 'side', flip: true, face: 'calm' }); ch(k, 930, 910, 165, { ...EM3, view: 'side', face: 'calm', arms: 'down' }); ch(k, 760, 905, 320, { kind: 'woman', skin: '#d8ac88', hair: 'bun', hairColor: '#3a2a20', top: '#7a5a4a', topStyle: 'shirt', pants: '#3a3430', shoes: '#5a4a3a', view: 'side', face: 'happy', arms: 'hold', talk: 0.4 }); }, { a: 0.24, l: [{ x: 960, y: 100, r: 1800 }], vig: 0.5 });
      tag(k, 'NĂM 2004', 'c');
      return;
    }
    can(k, 'd', k.d - k.cue('d'), () => mat(k, EM3, { bg: [[930, 640, 1.6], () => khuTT(k, { time: 'ngay' })], face: 'calm', talk: after(k, 'd', 0.2) && !after(k, 'd', 1.6) ? 0.6 : 0, look: -0.3, h: 1000, y: 1300, a: 0.3, l: [{ x: 700, y: 250, r: 1500 }] }), { z0: 1, z1: 1.08, y: 420 });
    quote(k, 'Con tên là Na.', ['d', 0.2], { color: AMBER, size: 80 });
  },
};

// ===== Poster tập sau: Đũa Cắm Bát Cơm — bát cơm cắm đôi đũa trên giường bệnh trống số 9 =====
export function artNext(k) {
  const { ctx } = k;
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#1a2228'); g.addColorStop(1, '#0c1014'); ctx.fillStyle = g; ctx.fillRect(-600, -600, 3200, 2400);
  P(ctx, '#2a343a', 0, () => ctx.rect(-600, 760, 3200, 800));
  // giường sắt bệnh viện, đệm trắng trống
  ctx.strokeStyle = '#8a949a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(560, 860); ctx.lineTo(560, 440); ctx.moveTo(1400, 860); ctx.lineTo(1400, 560); ctx.stroke();
  P(ctx, '#d8dcd8', 4, () => ctx.roundRect(560, 600, 840, 70, 12)); P(ctx, '#c8ccc8', 3, () => ctx.roundRect(600, 560, 220, 50, 20));
  for (let i = 0; i < 5; i++) { ctx.strokeStyle = '#7a848a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(560, 470 + i * 26); ctx.lineTo(500 + 60, 470 + i * 26); ctx.stroke(); }
  // biển số 9
  P(ctx, '#e8e4d4', 3, () => ctx.rect(610, 300, 140, 140)); ctx.fillStyle = '#7a2a20'; ctx.font = '800 110px "Be Vietnam Pro"'; ctx.textAlign = 'center'; ctx.fillText('9', 680, 412);
  // bát cơm + đôi đũa cắm thẳng
  P(ctx, '#e8e6dc', 3.5, () => { ctx.moveTo(1000, 560); ctx.quadraticCurveTo(1000, 610, 1080, 612); ctx.quadraticCurveTo(1160, 610, 1160, 560); ctx.closePath(); });
  P(ctx, '#f4f2ea', 2.5, () => ctx.ellipse(1080, 556, 82, 22, 0, Math.PI, TAU)); P(ctx, '#f4f2ea', 0, () => ctx.ellipse(1080, 552, 70, 26, 0, Math.PI, TAU));
  ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1068, 540); ctx.lineTo(1062, 330); ctx.moveTo(1092, 540); ctx.lineTo(1098, 330); ctx.stroke();
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(220,220,214,0.2)'; ctx.lineWidth = 3; ctx.beginPath(); for (let j = 0; j < 10; j++) { const yy = 520 - j * 22, xx = 1050 + i * 30 + Math.sin(T(k) * 1.2 + j * 0.6 + i) * (3 + j * 1.6); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  const v = ctx.createRadialGradient(1080, 520, 100, 1080, 520, 900); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.7)'); ctx.fillStyle = v; ctx.fillRect(-600, -600, 3200, 2400);
}
// Cảnh đăng ký: căn phòng đêm, cái nôi lặng, đồng hồ một giờ.
export function artSub(k) { chup(k, [1050, 470, 1.25], () => trongPhong(k, { time: 'dem', gio: [1, 0], khoc: 0 }), DEM(0.74)); }
