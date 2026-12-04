// Chương 5 "Bến cây gạo" + chương 6 "Cổng mở" + kết (s23–s32) + tranh poster tập sau / đăng ký — Phơi Áo Qua Đêm. Mọi cảnh vx: 960.
// Đúng MỘT khoảnh khắc "không thể": s30 cái áo căng phồng (qua cửa sổ, trăng muộn). Không vẽ ma, không vẽ người mặc cái áo.
import { quote, tag, chapter } from '/channel/nhan-gian.js';
import {
  AMBER, COLD, PAPER, AO, TOI, ME, BO, ONG, ONG_ANH, BA_NGOAI, LAI,
  P, R, T, TAU, dk, lerp, ch, after, tien, noi, mix, black,
  san, SAN, DAY, DINH, dayY, aoXanh, aoGap, cat, hoaGao, keoLac, banhChung,
  quanNuoc, buong, BUONG, benDo, BEN, doNgang, sao, denHK, tayCan, kinh, TRANG,
  benGao, GAO, congNgoai, NGOAI, thoNgoai, THO, anhNgoai,
} from './chung.js';
import { chup, nen, mat, phu } from './shot.js';
import { long } from './tay.js';
import { cuaSo2, tu } from './hinh-2.js';

const AO_Y = dayY(DAY.ao) - 4;
const NGAY = (a = 0.2) => ({ a, l: [{ x: 960, y: 200, r: 1800 }], vig: 0.45 });
const SANG = (a = 0.3) => ({ a, l: [{ x: 1200, y: 200, r: 1700 }], vig: 0.5 });
const CHIEU = (a = 0.45) => ({ a, l: [{ x: 1700, y: 300, r: 1300, warm: 1 }], vig: 0.55 });
const DEM = (a = 0.72) => ({ a, l: [TRANG(1560, 150, 1500, 1), { x: 1300, y: 640, r: 520 }], vig: 0.6 });
const THO_L = (a = 0.36) => ({ a, l: [{ x: 960, y: 420, r: 1000, warm: 0.6 }], vig: 0.55 });
// ĐÈN DẦU trên bậc hiên (cửa giữa sanNha x = 700, hiên y ~ 850).
const HIEN = { x: 760, y: 848 };

// ===== s23 — CHƯƠNG 5: đò ngang giữa sông, mẹ ôm cái áo gói khăn · cây gạo đỏ rực, hoa rụng đầy nước · mẹ khóc =====
export const s23 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 960, 640, 1.25], ['b', 980, 650, 1.4]], () => {
        benDo(k, { time: 'sang' });
        const x = 980, y = 800;
        doNgang(k, x, y, 1.2, { part: 'back' });
        ch(k, x - 200, y - 14, 240, { ...TOI, view: 'side', action: 'sit', face: 'calm', arms: 'down' });
        ch(k, x - 20, y - 14, 300, { ...ME, view: 'front', action: 'sit', face: 'sad', arms: 'hold', look: -0.5 });
        aoGap(k, x - 20, y - 100, 0.42, { khan: true });
        ch(k, x + 150, y - 14, 320, { ...BO, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'down' });
        ch(k, x + 300, y - 30, 330, { ...LAI, view: 'side', flip: true, face: 'calm', arms: { r: [[4, 4], [10, -8]], l: [[6, 6], [12, -4]] }, vw: 0 });
        sao(k, x + 280, y - 210, 1.95, 620);
        doNgang(k, x, y, 1.2, { part: 'front' });
      }, NGAY(0.22));
      tag(k, 'SÁNG CHỦ NHẬT · HAI MƯƠI MỐT THÁNG GIÊNG', 'a');
      if (k.t < k.cue('a', 3)) chapter(k, 5, 'Bến cây gạo');
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1100, 560, 0.95], ['c', 1160, 440, 1.15]], () => {
        benGao(k, { time: 'sang' });
        doNgang(k, 820, 920, 1, { part: 'back' }); ch(k, 800, 906, 280, { ...ME, view: 'side', action: 'sit', face: 'sad', arms: 'hold', vw: 0 }); doNgang(k, 820, 920, 1, { part: 'front' });
      }, NGAY(0.2));
      quote(k, 'Cây gạo đỏ rực, hoa rụng đầy mặt nước.', 'b', { color: AMBER, size: 58, until: 'c' });
      return;
    }
    mat(k, ME, { bg: [[1180, 420, 1.3], () => benGao(k, { time: 'sang' })], view: 'side', face: 'cry', tears: 1, a: 0.24, l: [{ x: 1200, y: 300, r: 1100 }], fn: () => { const t = T(k); for (let i = 0; i < 4; i++) { const ph = (t * 0.14 + R(k, i + 70)) % 1; hoaGao(k, 600 + R(k, i + 71) * 800 + Math.sin(t + i) * 30, -60 + ph * 1100, 0.7, { rot: t + i }); } } });
    quote(k, 'Mười hai năm, mẹ mới lại thấy nó.', k.cue('c', 1.6), { size: 62 });
  },
};

// ===== s24 — bà ngoại đứng ở cổng · mẹ quỳ giữa ngõ, bà đỡ dậy · "Vào thắp hương cho ông đi cháu" · tôi đứng sững trước bàn thờ =====
export const s24 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const day = after(k, 'a', 4);
      chup(k, [[0, 980, 640, 1.25], ['b', 1000, 680, 1.45]], () => {
        congNgoai(k);
        ch(k, 700, 960, 320, { ...BO, view: 'side', face: 'sad', arms: 'down', vw: 0.4 });
        ch(k, 600, 965, 240, { ...TOI, view: 'side', face: 'sad', arms: 'down', vw: 0.4 });
        ch(k, 900, 960, 320, { ...ME, view: 'side', action: day ? 'stand' : 'kneel', face: 'cry', tears: 0.9, arms: day ? 'hold' : 'chest' });
        ch(k, 1090, 955, 300, { ...BA_NGOAI, view: 'side', flip: true, face: 'cry', tears: 0.6, arms: day ? 'hold' : 'down' });
      }, NGAY(0.22));
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 800, 640, 1.3], ['c', 820, 650, 1.45]], () => {
        thoNgoai(k, { anh: false });
        ch(k, 700, 905, 300, { ...BA_NGOAI, view: 'side', face: 'sad', talk: noi(k, 'q', 'c', 0.5), arms: 'hold' });
        ch(k, 560, 905, 250, { ...TOI, view: 'side', face: 'calm', arms: 'down' });
      }, THO_L(0.34));
      quote(k, 'Vào thắp hương cho ông đi cháu.', 'q', { size: 60, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 820, 600, 1.25], ['end', 900, 420, 1.7]], () => {
      thoNgoai(k);
      const info = ch(k, 700, 905, 255, { ...TOI, view: 'side', face: after(k, 'c', 3) ? 'shock' : 'calm', arms: { r: [[8, 2], [14, -10]] } });
      const { ctx } = k, hx = 700 + 40, hy = 905 - 165; ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx, hy + 20); ctx.lineTo(hx + 10, hy - 70); ctx.stroke(); P(ctx, '#ff7a3a', 0, () => ctx.arc(hx + 10, hy - 70, 3, 0, TAU));
    }, THO_L(0.36));
  },
};

// ===== s25 — ảnh thờ: kính lão buộc sợi chun · là ông già ở quán nước · "Ông này ngồi quán đầu ngõ nhà cháu!" · mẹ cúi đầu =====
export const s25 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      black(k, '#2a2018');
      const z = 2.0 + tien(k, 0, k.cue('b'), 'linear') * 0.5;
      k.group({ x: 960, y: 470, s: z }, () => anhNgoai(k, 0, 0, 1));
      phu(k, 0.1);
      quote(k, 'Gọng kính buộc một sợi chun.', k.cue('a', 1.4), { color: AMBER, size: 62, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      mat(k, ONG, { bg: [[1300, 560, 1.4], () => quanNuoc(k, { time: 'day' })], face: 'happy', kinh: true, look: -0.3, h: 1080, y: 1320, a: 0.28 });
      quote(k, 'Là ông già ở quán nước bà Sáu.', 'b', { color: AMBER, size: 62, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 1000, 620, 1.25], ['end', 1040, 640, 1.4]], () => {
      thoNgoai(k);
      ch(k, 720, 905, 255, { ...TOI, view: 'side', face: 'shock', arms: 'point', talk: noi(k, 'q', 'q', 0) || (k.t > k.cue('q') && k.t < k.cue('q', 2.2) ? 0.6 : 0) });
      ch(k, 1180, 905, 320, { ...ME, view: 'side', flip: true, face: 'sad', tilt: 12, arms: 'hold' });
      aoGap(k, 1160, 800, 0.42, { khan: true });
      ch(k, 1330, 905, 340, { ...BO, view: 'side', flip: true, face: after(k, 'q', 2.4) ? 'shock' : 'calm', arms: 'down' });
    }, THO_L(0.34));
    quote(k, 'Ông này ngồi quán đầu ngõ nhà cháu!', 'q', { size: 60 });
  },
};

// ===== s26 — bà ngoại kể: mười hai năm, phiên nào ông cũng đi đò sớm nhất · Tết gói bánh chưng, gà gáy đã xuống đò · "Nó phải tự bước về" =====
export const s26 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      mat(k, BA_NGOAI, { bg: [[960, 520, 1.4], () => thoNgoai(k)], face: 'sad', talk: 0.45, tears: 0.3, a: 0.34, l: [{ x: 960, y: 360, r: 900, warm: 0.6 }] });
      quote(k, 'Phiên chợ nào ông cũng đi chuyến đò sớm nhất.', 'a', { size: 58, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 960, 700, 1.25], ['c', 940, 720, 1.4]], () => {
        benGao(k, { time: 'sam', roi: false });
        doNgang(k, 960, 900, 1, { part: 'back' });
        const info = ch(k, 930, 886, 290, { ...ONG, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'hold' });
        banhChung(k, 990, 790, 0.4); banhChung(k, 1036, 794, 0.4, { rot: 0.1 });
        doNgang(k, 960, 900, 1, { part: 'front' });
      }, { a: 0.7, l: [{ x: 1200, y: 300, r: 1200 }], vig: 0.6, cold: 0.6 });
      tag(k, 'TẾT NÀO CŨNG VẬY', 'b');
      return;
    }
    chup(k, [[k.cue('c'), 1440, 600, 1.6], ['end', 1460, 590, 1.8]], () => {
      san(k, { time: 'dawn', line: false });
      const { ctx } = k; ctx.strokeStyle = '#c8302a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(DINH.x + 4, DINH.y); ctx.lineTo(DINH.x - 40, 630); ctx.moveTo(DINH.x + 4, DINH.y); ctx.lineTo(DINH.x + 46, 630); ctx.stroke();
      banhChung(k, DINH.x - 46, 680, 0.62, { rot: 0.06 }); banhChung(k, DINH.x + 50, 684, 0.62, { rot: -0.05 });
      ch(k, 1340, 925, 330, { ...ONG, view: 'side', face: 'sad', arms: 'raise' });
    }, { a: 0.5, l: [{ x: 1300, y: 300, r: 1200 }], vig: 0.6, cold: 0.55 });
    quote(k, 'Nó bước đi thì nó phải tự bước về.', 'q', { color: AMBER, size: 60 });
  },
};

// ===== s27 — ra Giêng ông yếu · đêm mười ba, tay chỉ cái tủ: "Áo xanh. Lấy áo xanh. Tao mặc sang bên ấy." · bên ấy là bên này sông =====
export const s27 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('c')) {
      const run = Math.sin(T(k) * 9) * 5;
      chup(k, [[0, 1000, 560, 1.25], ['c', 1040, 540, 1.45]], () => {
        black(k, '#221c18'); P(k.ctx, '#33291f', 0, () => k.ctx.rect(-300, 900, 2500, 800));
        tu(k, 1240, 900, 1, { ao: false });
      }, { a: 0.76, l: [{ x: 700, y: 560, r: 760, warm: 1, flicker: 1 }], vig: 0.62, cold: 0.6 });
      tayCan(k, 300, 1180, 760 + run * 0.4, 690 + run, { w: 60, skin: ONG.skin, sleeve: '#6a6458', sleeveLen: 0.85, pose: 'point', old: true, taper: 1.5 });
      tag(k, 'ĐÊM MƯỜI BA THÁNG GIÊNG', 'a');
      quote(k, 'Áo xanh. Lấy áo xanh. Tao mặc sang bên ấy.', 'q', { color: COLD, size: 60, until: 'c' });
      return;
    }
    if (k.t < k.cue('d')) {
      mat(k, BA_NGOAI, { bg: [[960, 520, 1.4], () => thoNgoai(k)], face: 'cry', tears: 0.7, talk: 0.4, a: 0.36, l: [{ x: 960, y: 360, r: 900, warm: 0.6 }] });
      return;
    }
    chup(k, [[k.cue('d'), 960, 560, 1.0], ['end', 940, 540, 1.1]], () => benDo(k, { time: 'sam' }), { a: 0.6, l: [{ x: 960, y: 300, r: 1300 }], vig: 0.6 });
    quote(k, '"Bên ấy" là bên này sông.', 'd', { color: AMBER, size: 66 });
  },
};

// ===== s28 — mẹ gục trước bàn thờ · mẹ biết: đứng sau bụi chuối nhìn ông cho con thanh kẹo · mỗi người đợi người kia · ngõ ba chục bước =====
export const s28 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 900, 680, 1.4], ['b', 920, 700, 1.55]], () => {
        thoNgoai(k);
        ch(k, 820, 905, 320, { ...ME, view: 'side', action: 'kneel', face: 'cry', tears: 1, tilt: 10, arms: 'hold' });
        aoGap(k, 870, 820, 0.42, { khan: true });
      }, THO_L(0.36));
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1250, 640, 1.3], ['c', 1280, 650, 1.45]], () => {
        quanNuoc(k, { time: 'day' });
        const info = ch(k, 1340, 862, 300, { ...ONG, view: 'front', action: 'sit', face: 'happy', arms: 'hold', look: -0.5 }); kinh(k, info, 'old');
        ch(k, 1180, 930, 200, { ...TOI, view: 'side', face: 'happy', arms: 'down' });
        // bụi chuối tiền cảnh + mẹ nấp
        ch(k, 900, 940, 340, { ...ME, view: 'side', face: 'sad', tears: 0.5, arms: 'chest', vw: 0.3 });
        const { ctx } = k; for (let i = 0; i < 6; i++) { const a = -1.9 + i * 0.32; ctx.save(); ctx.translate(780, 1000); ctx.rotate(a); P(ctx, ['#4e6e34', '#5a7a3a', '#466430'][i % 3], 3, () => ctx.ellipse(260, 0, 280, 70, 0, 0, TAU)); ctx.strokeStyle = 'rgba(30,50,20,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(520, 0); ctx.stroke(); ctx.restore(); }
      }, NGAY(0.26));
      phu(k, 0.1);
      quote(k, 'Mẹ đứng sau bụi chuối nhìn ông.', 'b', { color: AMBER, size: 60, until: 'c' });
      return;
    }
    if (k.t < k.cue('d')) {
      const hai = k.t > mix(k, 'c', 'd', 0.5);
      if (!hai) chup(k, [1500, 640, 1.5], () => { san(k, { time: 'dusk' }); ch(k, 1420, 925, 330, { ...ME, view: 'side', face: 'sad', arms: 'chest' }); }, CHIEU(0.5));
      else chup(k, [1330, 650, 1.6], () => { quanNuoc(k, { time: 'day' }); const info = ch(k, 1340, 862, 300, { ...ONG, view: 'side', flip: true, action: 'sit', face: 'sad', arms: 'hold' }); }, NGAY(0.28));
      quote(k, hai ? 'Ông đợi mẹ bước ra.' : 'Mẹ đợi ông bước vào cổng.', hai ? mix(k, 'c', 'd', 0.5) : 'c', { size: 62, until: hai ? 'd' : undefined });
      return;
    }
    chup(k, [[k.cue('d'), 700, 600, 1.0], ['end', 900, 620, 1.1]], () => quanNuoc(k, { time: 'dusk' }), CHIEU(0.55));
    quote(k, 'Một cái ngõ, dài ba chục bước chân.', 'd', { color: AMBER, size: 62 });
  },
};

// ===== s29 — CHƯƠNG 6: "Ông mượn được thì để ông mặc" · mẹ tự tay phơi áo · mở toang hai cánh cổng, đèn dầu trên bậc hiên =====
export const s29 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 960, 640, 1.35], ['b', 960, 650, 1.5]], () => {
        thoNgoai(k);
        ch(k, 860, 905, 320, { ...ME, view: 'side', face: 'sad', arms: 'hold' });
        aoGap(k, 905, 805, 0.42, { khan: true });
        ch(k, 1080, 905, 300, { ...BA_NGOAI, view: 'side', flip: true, face: 'calm', talk: noi(k, 'q', 'b', 0.5), arms: 'down' });
      }, THO_L(0.34));
      if (k.t < k.cue('a', 3)) chapter(k, 6, 'Cổng mở');
      quote(k, 'Ông mượn được thì để ông mặc.', 'q', { color: AMBER, size: 60, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1250, 620, 1.35], ['c', 1270, 600, 1.5]], () => {
        san(k, { time: 'dusk' });
        aoXanh(k, DAY.ao, AO_Y, 1, {});
        ch(k, 1180, 925, 330, { ...ME, view: 'side', face: 'calm', arms: 'raise' });
      }, CHIEU(0.55));
      return;
    }
    const mo = tien(k, k.cue('c', 1.2), 1.6);
    chup(k, [[k.cue('c'), 1450, 620, 1.2], ['end', 1150, 640, 1.0]], () => {
      san(k, { time: 'night', gateOpen: mo > 0.5 });
      aoXanh(k, DAY.ao, AO_Y, 1, {});
      denHK(k, HIEN.x, HIEN.y, 0.45, { lit: 1 });
      ch(k, lerp(1600, 1420, mo), 925, 330, { ...ME, view: 'side', flip: mo > 0.5, face: 'calm', arms: mo < 0.5 ? 'point' : 'down' });
    }, { a: 0.7, l: [TRANG(1560, 150, 1500, 1), { x: HIEN.x, y: HIEN.y - 60, r: 360, warm: 1, flicker: 1 }], vig: 0.6 });
    quote(k, 'Lần đầu tiên, mẹ không cài then.', k.cue('c', 2), { color: AMBER, size: 60 });
  },
};

// ===== s30 — nửa đêm: con Vện không sủa · qua khe cửa sổ: không gió, đèn đứng im · CÁI ÁO CĂNG PHỒNG như có người mặc · trùm chăn =====
export const s30 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      mat(k, TOI, { bg: [[1300, 560, 1.6], () => buong(k, { den: 0 })], face: 'fear', look: 0.6, a: 0.78, l: [{ x: 600, y: 360, r: 700 }] });
      tag(k, 'ĐÊM HAI MƯƠI MỐT', 'a');
      return;
    }
    const full = k.t < k.cue('c') ? 0 : tien(k, k.cue('c', 0.6), 3.4, 'inOut');
    const view = k.t < k.cue('c') ? [1020, 640, 0.82] : [[k.cue('c'), 1180, 640, 1.05], [['c', 3.5], 1290, 660, 1.45]];
    cuaSo2(k, () => {
      san(k, { time: 'night', gateOpen: true });
      aoXanh(k, DAY.ao, AO_Y, 1, { full, sway: 0 });
      denHK(k, HIEN.x, HIEN.y, 0.45, { lit: 1 });
    }, view, [610, 200, 700, 560], { a: 0.74, l: [TRANG(1560, 150, 1500, 0.8), { x: HIEN.x, y: HIEN.y - 60, r: 340, warm: 1 }, { x: 1290, y: 640, r: 420 }], vig: 0.3 });
    if (k.t >= k.cue('d')) phu(k, Math.min(0.9, (k.t - k.cue('d')) / 1.2));
    quote(k, 'Như có một người vừa mặc nó vào.', k.cue('c', 3), { color: COLD, size: 62, until: 'd' });
  },
};

// ===== s31 — sáng: dây phơi trống · áo gấp vuông trên bậc hiên cạnh đèn đã tắt · khô cong, túi không còn hạt cát · "Ông vào nhà rồi" =====
export const s31 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1290, 600, 1.25], [['a', 2.2], 1290, 600, 1.25], ['b', 780, 790, 2.0]], () => {
        san(k, { time: 'dawn', gateOpen: true });
        aoGap(k, HIEN.x - 110, HIEN.y + 2, 0.5);
        denHK(k, HIEN.x, HIEN.y, 0.45, { lit: 0 });
      }, SANG(0.3));
      return;
    }
    if (k.t < k.cue('c')) {
      nen(k, [760, 800, 2.4], () => san(k, { time: 'dawn', gateOpen: true }), 8);
      aoGap(k, 960, 760, 2.1);
      tayCan(k, 1500, 1250, 1120, 700, { w: 46, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.85, pose: 'flat', taper: 1.5 });
      phu(k, 0.12);
      quote(k, 'Khô cong. Không còn một hạt cát.', 'b', { size: 62, until: 'c' });
      return;
    }
    if (k.t < k.cue('d')) {
      chup(k, [[k.cue('c'), 760, 700, 1.6], ['d', 760, 710, 1.8]], () => {
        san(k, { time: 'dawn', gateOpen: true });
        denHK(k, HIEN.x + 120, HIEN.y, 0.45, { lit: 0 });
        ch(k, 740, 868, 320, { ...ME, view: 'front', action: 'sit', face: 'cry', tears: 0.8, arms: 'hold' });
        aoGap(k, 740, 812, 0.5);
      }, SANG(0.3));
      quote(k, 'Ông vào nhà rồi.', 'q', { color: AMBER, size: 66 });
      return;
    }
    chup(k, [[k.cue('d'), 1450, 600, 1.2], ['end', 1550, 600, 1.4]], () => san(k, { time: 'dawn', gateOpen: true }), SANG(0.28));
    quote(k, 'Lần đầu tiên ông bước qua cổng nhà tôi.', 'd', { color: AMBER, size: 60 });
  },
};

// ===== s32 — KẾT: bây giờ mỗi năm một đêm · áo khô gấp trên hiên · năm bà ngoại mất: áo ướt sũng · trong túi HAI NẮM CÁT =====
const ME_GIA = { ...ME, kind: 'old', hairColor: '#b8b2a8', top: '#5a4a52' };
export const s32 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const sang = k.t > mix(k, 'a', 'b', 0.55);
      chup(k, sang ? [780, 790, 1.9] : [1250, 620, 1.25], () => {
        san(k, { time: sang ? 'dawn' : 'night', gateOpen: true });
        if (!sang) { aoXanh(k, DAY.ao, AO_Y, 1, {}); ch(k, 1150, 925, 320, { ...ME_GIA, view: 'side', face: 'calm', arms: 'hold' }); }
        else aoGap(k, HIEN.x - 110, HIEN.y + 2, 0.5);
      }, sang ? SANG(0.3) : DEM(0.7));
      tag(k, 'BÂY GIỜ · ĐÊM MƯỜI BA THÁNG GIÊNG', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1300, 560, 1.2], ['c', 1300, 600, 1.4]], () => { san(k, { time: 'night', gateOpen: true }); aoXanh(k, DAY.ao, AO_Y, 1, {}); }, DEM(0.7));
      quote(k, 'Nhà tôi thì phơi, mỗi năm một đêm.', k.cue('b', 3.4), { color: AMBER, size: 60, until: 'c' });
      return;
    }
    if (k.t < k.cue('d')) {
      chup(k, [[k.cue('c'), 1290, 660, 1.6], ['d', 1290, 700, 2.0]], () => { san(k, { time: 'dawn', gateOpen: true, vung: 1 }); aoXanh(k, DAY.ao, AO_Y, 1, { wet: 1, cop: true }); }, SANG(0.4));
      quote(k, 'Năm bà ngoại mất, cái áo ướt sũng.', 'c', { color: COLD, size: 60, until: 'd' });
      return;
    }
    nen(k, [1290, 760, 2.2], () => san(k, { time: 'dawn' }), 10);
    const u = tien(k, 'd', 1.4);
    long(k, 960, 600, 1.35, { skin: ME_GIA.skin, sleeve: ME_GIA.top, fn: () => { cat(k, -50, 60, 120, { wet: true, h: 70 * u }); cat(k, 55, 70, 120, { wet: true, h: 70 * tien(k, k.cue('d', 0.9), 1.2) }); } });
    phu(k, 0.2 + Math.max(0, (k.t - k.cue('end', 2)) / 2) * 0.6);
    quote(k, 'Trong túi áo có hai nắm cát.', 'd', { color: COLD, size: 66 });
  },
};

// ===== Poster tập sau: Tiền Mua Đường (ngã ba đầu làng chạng vạng, tờ năm trăm đồng trên đất, mấy tờ vàng mã) =====
export function artNext(k) {
  const { ctx, W, H } = k;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a2a36'); g.addColorStop(0.55, '#6a5444'); g.addColorStop(1, '#3a2e24'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  P(ctx, '#2e3a2a', 0, () => { ctx.moveTo(0, 520); for (let x = 0; x <= W; x += 50) ctx.lineTo(x, 470 - Math.abs(Math.sin(x * 0.01)) * 60); ctx.lineTo(W, 560); ctx.lineTo(0, 560); ctx.closePath(); });
  P(ctx, '#8a7656', 0, () => { ctx.moveTo(0, H); ctx.lineTo(820, 560); ctx.lineTo(1100, 560); ctx.lineTo(W, H); ctx.closePath(); });
  P(ctx, '#8a7656', 0, () => { ctx.moveTo(880, 640); ctx.lineTo(0, 700); ctx.lineTo(0, 800); ctx.lineTo(820, 700); ctx.closePath(); });
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(700 + R(k, i + 90) * 520, 760 + R(k, i + 91) * 220); ctx.rotate(R(k, i + 92) * 3); P(ctx, '#d8b040', 1.5, () => ctx.rect(-30, -20, 60, 40)); ctx.restore(); }
  ctx.save(); ctx.translate(960, 860); ctx.rotate(-0.12); P(ctx, '#b86a5a', 3, () => ctx.rect(-150, -70, 300, 140)); ctx.strokeStyle = '#7a3a2e'; ctx.lineWidth = 3; ctx.strokeRect(-138, -58, 276, 116);
  ctx.fillStyle = '#4a1e16'; ctx.font = '800 64px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('500', 70, 0); ctx.font = '600 22px "Be Vietnam Pro", sans-serif'; ctx.fillText('NĂM TRĂM ĐỒNG', -50, 40); ctx.restore();
}
// ===== Nền cảnh đăng ký: sân đêm, cổng mở, cái áo trên dây dưới trăng =====
export function artSub(k) {
  soiPhang(k);
}
function soiPhang(k) {
  chup(k, [1300, 720, 1.15], () => { san(k, { time: 'night', gateOpen: true }); aoXanh(k, DAY.ao, AO_Y, 1, {}); }, DEM(0.72));
}
