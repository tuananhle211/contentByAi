// Hình mở đầu + chương 1 "Cái tên" + chương 2 "Na" (s01–s12) — Kỵ Tên. Lời ở video.js. Mọi cảnh vx: 960.
// Em bé không lộ mặt (chăn hoa + mũ len). Bà nội chỉ làm lễ trong nhà, không vẽ ma.
import { quote, tag, chapter } from '/channel/nhan-gian.js';
import { nha } from '/channel/nhan-gian-ke.js';
import { AMBER, COLD, TOI, BO, ME, BA, PH, khuTT, khaiSinh, giaPha, vienNhi, lerp, ch, boc, tien, mix, dua, black, tayCan, P } from './chung.js';
import { chup, nen, mat, phu } from '/videos/182-phoi-ao-qua-dem/shot.js';
import { bocMat, trongPhong, tayEm, dao, huong, emNgu, ban, can, mauGiay, ongNghe, DEM, NGAY, matP } from './canh.js';

const RONG = (a = 0.2) => ({ a, l: [{ x: 960, y: 100, r: 1800 }], vig: 0.5 });
// Cận đồng hồ treo tường (1 giờ sáng).
function canDongHo(k, t0, o = {}) { chup(k, [[t0, 1200, 262, 2.3], [k.cue(typeof t0 === 'string' ? t0 : 'start') + 6, 1200, 250, 2.7]], () => trongPhong(k, { time: 'dem', gio: o.gio ?? [1, 0], giay: true }), DEM(0.62, [{ x: 1200, y: 250, r: 260, warm: 0.6 }])); }
// Nôi + đồng hồ trong một khung (đêm).
function noiDem(k, keys, o = {}) { chup(k, keys, () => trongPhong(k, { time: 'dem', a: o.a ?? dua(k, 0.025, 3), khoc: o.khoc ?? 1, ...o.p }), DEM(o.dark ?? 0.74)); }

// ===== s01 — HOOK: giấy khai sinh "Đỗ Minh Nguyệt" → tên cả họ không dám nhắc → 1 giờ sáng em khóc → chỉ nín khi gọi tên khác =====
export const s01 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      can(k, 0, k.cue('b'), () => { ban(k); khaiSinh(k, 960, 500, 1.05); }, { z0: 1.0, z1: 1.07 });
      phu(k, 0.12);
      quote(k, 'Kiêng đặt tên con trùng tên người đã khuất.', -1, { color: AMBER, size: 64, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      can(k, 'b', k.cue('c') - k.cue('b'), () => { ban(k); khaiSinh(k, 960, 500, 1.05, { hl: tien(k, ['b', 0.6], 1.4) }); }, { z0: 1.15, z1: 1.35, x: 900, y: 360 });
      phu(k, 0.12);
      quote(k, 'Tên cả họ nội không ai dám nhắc.', 'b', { color: COLD, size: 62, until: 'c' });
      return;
    }
    if (k.t < k.cue('d')) {
      noiDem(k, [[k.cue('c'), 1050, 470, 1.25], ['d', 1120, 400, 1.55]], { a: dua(k, 0.03, 3) });
      quote(k, 'Đúng một giờ sáng, đêm nào cũng khóc.', 'c', { size: 62, until: 'd' });
      return;
    }
    can(k, 'd', k.d - k.cue('d'), () => matP(k, ME, { be: true, face: 'fear', look: -0.4 }), { z0: 1, z1: 1.06, y: 420 });
    quote(k, 'Chỉ nín khi gọi một cái tên khác.', 'd', { color: COLD, size: 62 });
  },
};

// ===== s02 — bà thắp hương, chỉ đỏ, tên xấu · gia phả: người ấy chưa từng có ngày giỗ =====
export const s02 = {
  vx: 960,
  draw(k) {
    const m = mix(k, 'a', 'b', 0.45);
    if (k.t < m) {
      chup(k, [[0, 1560, 540, 1.6], [m, 1580, 520, 1.8]], () => {
        trongPhong(k, { time: 'dem', khoc: 0.6 });
        const b = ch(k, 1560, PH.floor, 315, { ...BA, view: 'side', face: 'sad', arms: 'chest', talk: 0.3 });
        huong(k, b.hand[0], b.hand[1], 1);
      }, DEM(0.7, [{ x: 1560, y: 500, r: 300, warm: 1 }]));
      return;
    }
    if (k.t < k.cue('b')) {
      nen(k, [900, 600, 2], () => trongPhong(k, { time: 'dem' }), 8);
      can(k, m, k.cue('b') - m, () => { tayEm(k, 900, 520, 1.6, { chi: tien(k, m + 0.3, 2) }); tayCan(k, 1700, 1000, 1220, 560, { w: 60, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.85, pose: 'grip', mirror: true, old: true, taper: 1.4 }); }, { z0: 1, z1: 1.06, y: 520 });
      phu(k, 0.15);
      quote(k, 'Chỉ đỏ, tên xấu. Em vẫn khóc.', m, { size: 62, until: 'b' });
      return;
    }
    can(k, 'b', k.d - k.cue('b'), () => { ban(k, '#2a1c14'); giaPha(k, 740, 480, 1.28, { hl: 'nguyet' }); }, { z0: 1, z1: 1.1, x: 1100, y: 420 });
    phu(k, 0.14);
    quote(k, 'Người ấy chưa từng có ngày giỗ.', ['b', 2.5], { color: COLD, size: 64 });
  },
};

// ===== s03 — CHƯƠNG 1: khu tập thể nhà máy dệt 2001 · mẹ sinh em · bà nội lên trông cháu =====
export const s03 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1060, 560, 1.0], ['b', 1060, 500, 1.25]], () => khuTT(k, { time: 'ngay' }), RONG(0.22));
      tag(k, 'NĂM 2001 · KHU TẬP THỂ NHÀ MÁY DỆT', 'a');
      if (k.t < k.cue('a', 3)) chapter(k, 1, 'Cái tên');
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 760, 600, 1.35], ['c', 740, 590, 1.5]], () => trongPhong(k, { time: 'ngay', gio: [9, 10], em: false, me: { be: true, face: 'happy' } }), NGAY(0.22));
      tag(k, 'ĐẦU THÁNG BA', 'b');
      quote(k, 'Em kém tôi mười bảy tuổi.', ['b', 4], { size: 60, until: 'c' });
      return;
    }
    const u = tien(k, 'c', 2.6);
    chup(k, [[k.cue('c'), 1400, 600, 1.2], ['end', 1380, 600, 1.3]], () => trongPhong(k, { time: 'ngay', gio: [9, 30], em: false, me: { be: true, face: 'happy' }, ba: { x: lerp(1700, 1500, u), action: u < 1 ? 'walk' : 'stand', face: 'happy', arms: 'hold' } }), NGAY(0.22));
    quote(k, 'Bà nội lên, định ở đến đầy tháng.', ['c', 1], { size: 60 });
  },
};

// ===== s04 — mẩu giấy "Đỗ Minh Nguyệt" · bà đứng phắt dậy: "Tên ấy, nhà này không ai được gọi" · khai sinh ghi đúng chữ Nguyệt =====
export const s04 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      nen(k, [1100, 560, 1.6], () => trongPhong(k, { time: 'ngay', em: false }), 8);
      const u = tien(k, 'a', 2.2), v = tien(k, ['a', 2.6], 1.8);
      can(k, 0, k.cue('b'), () => {
        tayCan(k, 200, 1050, lerp(560, 820, u), lerp(760, 600, u), { w: 56, skin: ME.skin, sleeve: ME.top, sleeveLen: 0.85, pose: 'grip', taper: 1.4 });
        mauGiay(k, lerp(720, 960, u) + 120, lerp(700, 560, u), 1.5);
        tayCan(k, 1800, 1060, lerp(1500, 1240, v), lerp(700, 580, v), { w: 60, skin: BO.skin, sleeve: BO.top, sleeveLen: 0.85, pose: 'grip', mirror: true, taper: 1.4 });
      }, { z0: 1, z1: 1.06, y: 560 });
      phu(k, 0.1);
      quote(k, 'Đỗ Minh Nguyệt.', ['a', 1.8], { color: AMBER, size: 70, until: 'b' });
      return;
    }
    if (k.t < k.cue('q')) {
      const up = tien(k, ['b', 1.2], 0.5);
      chup(k, [[k.cue('b'), 1000, 600, 1.3], ['q', 1100, 560, 1.55]], () => trongPhong(k, { time: 'ngay', em: false, me: { face: 'calm' }, ba: { x: 1130, action: up < 0.5 ? 'sit' : 'stand', face: up < 0.5 ? 'calm' : 'shock', be: true } }), NGAY(0.24));
      return;
    }
    if (k.t < k.cue('c')) {
      can(k, 'q', k.cue('c') - k.cue('q'), () => matP(k, BA, { time: 'ngay', be: true, face: 'angry', talk: 0.6, bgv: [1100, 520, 1.5] }), { z0: 1, z1: 1.07, y: 400 });
      quote(k, 'Tên ấy, nhà này không ai được gọi.', 'q', { color: COLD, size: 64, until: 'c' });
      return;
    }
    const m = mix(k, 'c', 'end', 0.38);
    if (k.t < m) { can(k, 'c', m - k.cue('c'), () => matP(k, ME, { time: 'ngay', face: 'blank', look: 0.7, bgv: [700, 520, 1.5] }), { z0: 1, z1: 1.05, y: 420 }); return; }
    can(k, m, k.d - m, () => { ban(k); khaiSinh(k, 960, 500, 1.05, { hl: tien(k, m + 0.8, 1.4) }); }, { z0: 1.1, z1: 1.3, x: 900, y: 360 });
    phu(k, 0.1);
    quote(k, 'Giấy khai sinh ghi đúng chữ Nguyệt.', m + 0.5, { color: AMBER, size: 62 });
  },
};

// ===== s05 — "Cô út, em bố. Mất lâu rồi." · bàn thờ ở quê không có ảnh cô · cái tên như cái gai =====
export const s05 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('q')) {
      chup(k, [[0, 1500, 600, 1.4], ['q', 1540, 580, 1.55]], () => trongPhong(k, { time: 'dem', em: true, khoc: 0, toi: { x: 1420, flip: false, face: 'calm', talk: 0.4 }, bo: { x: 1660, view: 'side', flip: true, face: 'blank' } }), DEM(0.68));
      return;
    }
    if (k.t < k.cue('b')) {
      can(k, 'q', k.cue('b') - k.cue('q'), () => matP(k, BO, { face: 'sad', talk: 0.5, look: -0.3, bgv: [1500, 520, 1.5] }), { z0: 1, z1: 1.06, y: 420 });
      quote(k, 'Cô út, em bố. Mất lâu rồi.', 'q', { size: 64, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 930, 480, 1.45], ['c', 930, 470, 1.75]], () => nha(k, { time: 'day', incense: true }), { a: 0.38, l: [{ x: 930, y: 450, r: 900, warm: 0.6 }], vig: 0.55 });
      tag(k, 'BÀN THỜ Ở QUÊ NỘI', 'b');
      quote(k, 'Không có ảnh cô.', ['b', 2.5], { color: COLD, size: 64, until: 'c' });
      return;
    }
    can(k, 'c', k.d - k.cue('c'), () => matP(k, TOI, { face: 'calm', look: 0.3, bgv: [1400, 520, 1.5] }), { z0: 1, z1: 1.06, y: 420 });
    quote(k, 'Cả họ giữ cái tên ấy như giữ một cái gai.', 'c', { size: 60 });
  },
};

// ===== s06 — đêm đầu tiên, 1 giờ sáng, em khóc thét · không nín · tôi trên giường xếp nhìn đồng hồ =====
export const s06 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { canDongHo(k, 0); quote(k, '1 giờ sáng.', ['a', 2.5], { color: AMBER, size: 72, until: 'b' }); return; }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 860, 560, 1.3], ['c', 880, 560, 1.45]], () => {
        const r = trongPhong(k, { time: 'dem', khoc: 1, a: dua(k, 0.07, 2.4), day: 'cam', me: { x: 630, view: 'side', action: 'stand', arms: 'point', face: 'fear' }, ba: { x: 1130, face: 'fear', arms: 'chest' } });
        return r;
      }, DEM(0.7));
      quote(k, 'Dỗ thế nào cũng không nín.', ['b', 3], { size: 62, until: 'c' });
      return;
    }
    if (k.t < k.cue('c', 3.2)) {
      chup(k, [[k.cue('c'), 1330, 520, 1.3], [k.cue('c', 3.2), 1300, 450, 1.5]], () => trongPhong(k, { time: 'dem', khoc: 1, toi: { x: 1450, flip: true, face: 'fear', look: 0.2 } }), DEM(0.7));
      return;
    }
    canDongHo(k, k.cue('c', 3.2));
    quote(k, 'Kim ngắn số một. Kim dài số mười hai.', ['c', 3.4], { size: 60 });
  },
};

// ===== s07 — đêm thứ hai, thứ ba, vẫn đúng một giờ · trạm y tế: em khoẻ · bà nhìn ra cửa: "Nó về đòi tên đấy." =====
export const s07 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const m = mix(k, 'a', 'b', 0.5);
      noiDem(k, k.t < m ? [[0, 1040, 470, 1.25], [m, 1060, 450, 1.35]] : [[m, 1100, 420, 1.45], ['b', 1120, 400, 1.6]], { a: dua(k, 0.035, 3) });
      if (k.t < m) tag(k, 'ĐÊM THỨ HAI · 1 GIỜ SÁNG', 'a'); else tag(k, 'ĐÊM THỨ BA · 1 GIỜ SÁNG', m);
      return;
    }
    if (k.t < k.cue('c')) {
      nen(k, [900, 600, 1.6], () => vienNhi(k, { gio: [9, 20] }), 9);
      const u = tien(k, 'b', 2);
      can(k, 'b', k.cue('c') - k.cue('b'), () => {
        bocMat(k, 900, 620, 3.0, { r: -0.1 });
        const hx = lerp(1300, 1040, u), hy = lerp(420, 560, u);
        ongNghe(k, hx - 70, hy + 30, 1.2);
        tayCan(k, 1800, 200, hx, hy, { w: 58, skin: '#d8ac88', sleeve: '#e6e6de', sleeveLen: 0.9, pose: 'grip', mirror: true, taper: 1.3 });
      }, { z0: 1, z1: 1.05, y: 560 });
      phu(k, 0.12);
      tag(k, 'TRẠM Y TẾ PHƯỜNG', 'b');
      quote(k, 'Em khoẻ. Không sốt.', ['b', 2.5], { size: 64, until: 'c' });
      return;
    }
    if (k.t < k.cue('q')) {
      chup(k, [[k.cue('c'), 1500, 560, 1.5], ['q', 1560, 540, 1.7]], () => trongPhong(k, { time: 'dem', khoc: 0.4, ba: { x: 1540, view: 'side', flip: false, action: 'stand', face: 'blank', arms: 'down' } }), DEM(0.7));
      return;
    }
    can(k, 'q', k.d - k.cue('q'), () => matP(k, BA, { face: 'blank', talk: 0.5, look: 0.7, bgv: [1600, 520, 1.6] }), { z0: 1, z1: 1.06, y: 420 });
    quote(k, 'Nó về đòi tên đấy.', 'q', { color: COLD, size: 70 });
  },
};

// ===== s08 — hương ở cửa, chỉ đỏ, dao dưới gối · tên xấu "cái Mít" · 1 giờ: "Mít ơi" — em vẫn khóc =====
export const s08 = {
  vx: 960,
  draw(k) {
    const m1 = mix(k, 'a', 'b', 0.36), m2 = mix(k, 'a', 'b', 0.68);
    if (k.t < m1) {
      chup(k, [[0, 1600, 520, 1.7], [m1, 1610, 500, 1.85]], () => {
        trongPhong(k, { time: 'dem' });
        const b = ch(k, 1600, PH.floor, 315, { ...BA, view: 'side', face: 'calm', arms: 'chest', talk: 0.35 });
        huong(k, b.hand[0], b.hand[1], 1);
      }, DEM(0.7, [{ x: 1600, y: 500, r: 300, warm: 1 }]));
      return;
    }
    if (k.t < m2) {
      nen(k, [900, 600, 2], () => trongPhong(k, { time: 'dem' }), 8);
      can(k, m1, m2 - m1, () => tayEm(k, 900, 520, 1.6, { chi: tien(k, m1 + 0.2, 1.6) }), { z0: 1, z1: 1.06, y: 520 });
      phu(k, 0.15);
      return;
    }
    if (k.t < k.cue('b')) {
      const u = tien(k, m2 + 0.2, 1.6);
      black(k, '#2a2420');
      can(k, m2, k.cue('b') - m2, () => {
        const { ctx } = k;
        P(ctx, '#c8b078', 0, () => ctx.rect(300, 600, 1400, 600));
        dao(k, lerp(560, 760, u), 610, 1.6);
        P(ctx, '#e6dcc8', 4, () => ctx.roundRect(820, 380, 640, 260, 70));
        ctx.strokeStyle = 'rgba(120,100,80,0.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(860, 460); ctx.quadraticCurveTo(1140, 420, 1420, 470); ctx.stroke();
        tayCan(k, 200, 1000, lerp(420, 600, u), 640, { w: 60, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.85, pose: 'grip', old: true, taper: 1.4 });
      }, { z0: 1, z1: 1.05, y: 560 });
      phu(k, 0.3);
      quote(k, 'Con dao nhỏ, kẹp dưới gối.', m2, { size: 60, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      can(k, 'b', k.cue('c') - k.cue('b'), () => matP(k, BA, { be: true, face: 'calm', talk: 0.55, bgv: [1100, 520, 1.5] }), { z0: 1, z1: 1.06, y: 420 });
      quote(k, 'Cái Mít.', ['b', 3], { color: AMBER, size: 74, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 1020, 480, 1.25], ['end', 1040, 470, 1.4]], () => trongPhong(k, { time: 'dem', gio: [1, 10], khoc: 1, a: dua(k, 0.03, 3), ba: { x: 1130, face: 'sad', talk: 0.5, arms: 'point' } }), DEM(0.72));
    quote(k, 'Mít ơi… Mít ơi…', ['c', 1.5], { size: 64 });
  },
};

// ===== s09 — CHƯƠNG 2: đêm thứ bảy, bà ngủ say, mẹ cầm dây đưa · 1 giờ em khóc, mẹ bế: "Na ơi, nín đi con. Mẹ đây." · em nín =====
export const s09 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 660, 600, 1.2], ['b', 720, 600, 1.32]], () => trongPhong(k, { time: 'dem', khoc: 0, a: dua(k, 0.045, 1.4), day: 'cam', baNam: {}, me: { x: 640, arms: 'point', face: 'sleep' } }), DEM(0.78));
      tag(k, 'ĐÊM THỨ BẢY', 'a');
      if (k.t < k.cue('a', 3)) chapter(k, 2, 'Na');
      return;
    }
    if (k.t < k.cue('q')) {
      const up = after(k, ['b', 2.2]);
      chup(k, [[k.cue('b'), 760, 580, 1.4], ['q', 780, 560, 1.55]], () => trongPhong(k, { time: 'dem', khoc: up ? 0 : 1, em: !up, day: 'tha', baNam: {}, me: up ? { x: 760, action: 'stand', be: true, face: 'sleep' } : { x: 640, arms: 'point', face: 'blank' } }), DEM(0.76));
      return;
    }
    if (k.t < k.cue('c')) {
      can(k, 'q', k.cue('c') - k.cue('q'), () => matP(k, ME, { be: true, face: 'sleep', talk: 0.35, bgv: [760, 520, 1.5] }), { z0: 1, z1: 1.07, y: 420 });
      quote(k, 'Na ơi, nín đi con. Mẹ đây.', 'q', { color: AMBER, size: 66, until: 'c' });
      return;
    }
    can(k, 'c', k.d - k.cue('c'), () => matP(k, ME, { be: true, face: 'sleep', bgv: [760, 520, 1.5] }), { z0: 1.07, z1: 1.14, y: 460 });
    quote(k, 'Em tôi nín. Như có ai tắt tiếng.', ['c', 1.2], { size: 62 });
  },
};
const after = (k, c) => k.t > (Array.isArray(c) ? k.cue(c[0], c[1]) : k.cue(c));

// ===== s10 — mẹ giật mình nhìn tôi · "Mẹ nói mê. Con nghe nhầm." · nhà tôi không có ai tên Na =====
export const s10 = {
  vx: 960,
  draw(k) {
    const m = mix(k, 'a', 'b', 0.5);
    if (k.t < m) { can(k, 0, m, () => matP(k, ME, { be: true, face: 'shock', look: 0.7, bgv: [760, 520, 1.5] }), { z0: 1, z1: 1.05, y: 420 }); return; }
    if (k.t < k.cue('b')) { chup(k, [[m, 1420, 620, 1.6], ['b', 1440, 600, 1.75]], () => trongPhong(k, { time: 'dem', em: false, toi: { x: 1450, flip: true, face: 'shock' } }), DEM(0.7)); return; }
    if (k.t < k.cue('c')) {
      can(k, 'b', k.cue('c') - k.cue('b'), () => matP(k, ME, { be: true, face: 'blank', talk: k.t > k.cue('q') ? 0.5 : 0, look: -0.2, bgv: [760, 520, 1.5] }), { z0: 1, z1: 1.06, y: 420 });
      quote(k, 'Mẹ nói mê. Con nghe nhầm.', 'q', { size: 64, until: 'c' });
      return;
    }
    can(k, 'c', k.d - k.cue('c'), () => matP(k, TOI, { face: 'calm', look: -0.5, bgv: [1400, 520, 1.5] }), { z0: 1, z1: 1.06, y: 420 });
    quote(k, 'Nhà tôi không có ai tên Na.', 'c', { color: COLD, size: 64 });
  },
};

// ===== s11 — tôi thức canh · gọi khẽ "Na" · em nín, mở mắt nhìn lên trần · gọi Nguyệt khóc, gọi Mít khóc, gọi Na nín =====
export const s11 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 960, 560, 1.15], ['b', 960, 560, 1.28]], () => trongPhong(k, { time: 'dem', khoc: 1, a: dua(k, 0.06, 2.4), day: 'cam', me: { x: 630, action: 'stand', arms: 'point', face: 'fear' }, ba: { x: 1130, face: 'sad', talk: 0.5 } }), DEM(0.72));
      return;
    }
    if (k.t < k.cue('c')) {
      const nin = after(k, ['b', 2.2]);
      chup(k, [[k.cue('b'), 980, 520, 1.6], ['c', 960, 540, 1.9]], () => trongPhong(k, { time: 'dem', khoc: nin ? 0 : 1, toi: { x: 1090, view: 'side', flip: true, action: 'stand', arms: 'hold', face: 'calm', talk: nin ? 0 : 0.3 } }), DEM(0.74));
      quote(k, 'Na.', ['b', 1.8], { color: AMBER, size: 80, until: 'c' });
      return;
    }
    const m = mix(k, 'c', 'd', 0.5);
    if (k.t < m) { black(k, '#1c140e'); can(k, 'c', m - k.cue('c'), () => emNgu(k, 960, 470, 1.25, { d: 0.2 }), { z0: 1, z1: 1.08, y: 470 }); phu(k, 0.32); return; }
    if (k.t < k.cue('d')) {
      chup(k, [[m, 900, 300, 1.6], ['d', 920, 260, 1.9]], () => trongPhong(k, { time: 'dem', khoc: 0 }), DEM(0.8, [{ x: 900, y: 200, r: 300, warm: 0.4 }]));
      quote(k, 'Như đang nhìn theo ai.', m, { color: COLD, size: 64, until: 'd' });
      return;
    }
    const p3 = (k.t - k.cue('d')) / Math.max(0.1, k.d - k.cue('d')), i = p3 < 0.33 ? 0 : p3 < 0.66 ? 1 : 2;
    noiDem(k, [[k.cue('d'), 1040, 470, 1.25], ['end', 1060, 450, 1.4]], { khoc: i < 2 ? 1 : 0, a: i < 2 ? dua(k, 0.03, 3) : 0 });
    const lines = [['Gọi Nguyệt: em khóc.', COLD], ['Gọi Mít: em khóc.', COLD], ['Gọi Na: em nín.', AMBER]];
    quote(k, lines[i][0], k.cue('d') + i * (k.d - k.cue('d')) / 3, { color: lines[i][1], size: 64, dur: 0.4 });
  },
};

// ===== s12 — bà: đổi tên đi · mẹ: không · hai người không nói với nhau · bạn về phía ai? · Na là ai? =====
export const s12 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const m = mix(k, 'a', 'b', 0.55);
      chup(k, [[0, 900, 600, 1.15], ['b', 900, 580, 1.25]], () => trongPhong(k, { time: 'ngay', gio: [10, 0], me: { be: true, face: k.t > m ? 'angry' : 'blank', talk: k.t > m ? 0.5 : 0 }, em: false, ba: { x: 1130, face: 'angry', talk: k.t < m ? 0.55 : 0, arms: 'point' } }), NGAY(0.24));
      if (k.t < m) quote(k, 'Đổi tên đi.', ['a', 2.5], { color: COLD, size: 70 }); else quote(k, 'Không.', m, { color: AMBER, size: 74 });
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 900, 580, 1.2], ['c', 900, 560, 1.32]], () => trongPhong(k, { time: 'ngay', gio: [4, 30], em: false, me: { flip: true, be: true, face: 'blank' }, ba: { x: 1130, flip: false, face: 'blank', arms: 'down' } }), NGAY(0.28));
      quote(k, 'Bạn đứng về phía mẹ, hay phía bà?', 'b', { color: AMBER, size: 62, until: 'c' });
      return;
    }
    can(k, 'c', k.d - k.cue('c'), () => matP(k, TOI, { time: 'ngay', face: 'calm', look: 0.4, bgv: [1300, 520, 1.5] }), { z0: 1, z1: 1.06, y: 420 });
    quote(k, 'Na là ai?', ['c', 2], { color: AMBER, size: 76 });
  },
};
