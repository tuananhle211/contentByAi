// Hình mở đầu + chương 1 "Cái áo xanh" + chương 2 "Nắm cát vàng" (s01–s13) — Phơi Áo Qua Đêm. Lời ở video.js.
// Mọi cảnh vx: 960; máy quay riêng bằng chup()/mat() (shot.js). Dải hình thấy x 510–1410, y 0–1080; phụ đề ở y ≈ 975–1035.
// Luật hình: không ma, không mặt người chết hiện về. Hành động bằng tay → cận tayCan. Đêm có trăng (rằm), sân khô.
import { quote, tag, chapter, cold } from '/channel/nhan-gian.js';
import { well } from '/channel/nhan-gian.js';
import { dollBike } from '/channel/nhan-gian-doll.js';
import {
  AMBER, COLD, PAPER, AO, TOI, ME, BO, BO_AO, BA_NOI, ONG, BA_SAU, LAI,
  P, R, T, TAU, LINE, dk, lt, cl, lerp, ch, after, tien, noi, mix, cuex, black,
  san, SAN, DAY, DINH, dayY, nong, aoXanh, aoGap, cat, hoaGao, keoLac, banhChung, vien, nhanCo,
  quanNuoc, DA, buong, BUONG, BUONG_DEN, benDo, BEN, doNgang, sao, denHK, tayCan, kinh, TRANG,
} from './chung.js';
import { chup, nen, mat, phu, W2B } from './shot.js';
import { long, bun, ro, then, chau } from './tay.js';

const AO_Y = dayY(DAY.ao) - 4;  // cổ áo trên dây
const DEM = (a = 0.72) => ({ a, l: [TRANG(1560, 150, 1500, 1), { x: 1300, y: 640, r: 520 }], vig: 0.6 });
const SANG = (a = 0.3) => ({ a, l: [{ x: 1200, y: 200, r: 1700 }], vig: 0.5 });
const NGAY = (a = 0.2) => ({ a, l: [{ x: 960, y: 200, r: 1800 }], vig: 0.45 });
const CHIEU = (a = 0.45) => ({ a, l: [{ x: 1700, y: 300, r: 1300, warm: 1 }], vig: 0.55 });

// ===== s01 — HOOK: áo trên dây dưới trăng → mẹ quên → áo ướt sũng → nắm cát → sân khô, trời không mưa =====
export const s01 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1360, 540, 1.36], ['b', 1320, 560, 1.5]], () => { san(k, { time: 'night' }); aoXanh(k, DAY.ao, AO_Y, 1, { sway: 1.4 }); }, DEM(0.62));
      quote(k, 'Các cụ kiêng phơi áo qua đêm.', -1, { color: AMBER, size: 66, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      const u = tien(k, 'b', k.cue('c') - k.cue('b'), 'linear');
      chup(k, [1160, 610, 1.08], () => { san(k, { time: 'dusk' }); aoXanh(k, DAY.ao, AO_Y, 1, {}); ch(k, lerp(1420, 980, u), 925, 330, { ...ME, view: 'side', flip: true, action: 'walk', face: 'sad', arms: 'hold' }); ro(k, lerp(1420, 980, u) - 40, 790, 0.7); }, CHIEU(0.5));
      quote(k, 'Mẹ tôi quên cái áo ngoài dây phơi.', 'b', { size: 62, until: 'c' });
      return;
    }
    if (k.t < k.cue('d')) {
      chup(k, [[k.cue('c'), 1290, 640, 1.7], ['d', 1290, 690, 2.05]], () => { san(k, { time: 'dawn', vung: 0.7 }); aoXanh(k, DAY.ao, AO_Y, 1, { wet: 1, cop: true }); }, SANG(0.42));
      quote(k, 'Sáng ra, ướt sũng. Mùi nước sông.', 'c', { color: COLD, size: 64, until: 'd' });
      return;
    }
    if (k.t < k.cue('e')) {
      nen(k, [1290, 700, 2.4], () => { san(k, { time: 'dawn' }); aoXanh(k, DAY.ao, AO_Y, 1, { wet: 1 }); }, 9);
      long(k, 960, 600, 1.25, { sand: tien(k, 'd', 1.2), wet: true });
      phu(k, 0.25);
      quote(k, 'Trong túi áo có một nắm cát.', 'd', { color: AMBER, size: 64, until: 'e' });
      return;
    }
    chup(k, [[k.cue('e'), 1180, 650, 1.25], ['end', 1160, 640, 1.08]], () => { san(k, { time: 'dawn', nong: true }); aoXanh(k, DAY.ao, AO_Y, 1, { wet: 1 }); }, SANG(0.34));
    quote(k, 'Đêm ấy trời không mưa.', 'e', { color: COLD, size: 72 });
  },
};

// ===== s02 — móc thứ hai: tôi lén phơi lại → cát + hoa gạo → lật cổ áo =====
export const s02 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const wet = after(k, 'a', 3.2) ? 1 : 0;
      if (!wet) {
        nen(k, [1290, 520, 2.6], () => san(k, { time: 'night' }), 7);
        const ly = 300; P(k.ctx, null, 3, () => { k.ctx.moveTo(300, ly + 10); k.ctx.quadraticCurveTo(960, ly + 40, 1620, ly + 4); }, '#1e1812');
        aoXanh(k, 960, ly + 26, 2.3, { sway: 0.5 });
        tayCan(k, 1460, 1260, 1170, 470, { w: 46, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.85, pose: 'grip', taper: 1.5 });
        phu(k, 0.45);
      } else {
        chup(k, [1290, 660, 1.6], () => { san(k, { time: 'dawn', vung: 1 }); aoXanh(k, DAY.ao, AO_Y, 1, { wet: 1, cop: true }); }, SANG(0.4));
      }
      quote(k, 'Hai đêm sau, tôi lén phơi lại.', 'a', { size: 62, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      nen(k, [1290, 760, 2.2], () => san(k, { time: 'dawn' }), 9);
      long(k, 960, 600, 1.25, { sand: 1, wet: true, fn: () => hoaGao(k, 1000, 560, 1.15, { dap: 0.7, rot: 0.4 }) });
      phu(k, 0.22);
      quote(k, 'Bên này sông không có cây gạo nào.', 'b', { color: COLD, size: 62, until: 'c' });
      return;
    }
    const z = 0.75 + tien(k, 'c', k.d - k.cue('c')) * 0.18;
    k.group({ x: 960, y: 500, s: z }, () => k.group({ x: -960, y: -500 }, () => { k.ctx.save(); k.ctx.filter = 'blur(7px)'; nhanCo(k, 960, 500, 1, { p: 0 }); k.ctx.restore(); }));
    phu(k, 0.35);
    quote(k, 'Cái áo ấy chưa bao giờ là của bố tôi.', 'c', { color: AMBER, size: 64 });
  },
};

// ===== s03 — CHƯƠNG 1: năm 1996, bố đạp xe đi thị xã · làng Bãi Gạo bờ bên kia · mẹ không bao giờ xuống đò =====
export const s03 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const u = tien(k, 0, k.cue('b'), 'linear'), bx = lerp(520, 1500, u);
      chup(k, [bx + 60, 640, 1.08], () => { quanNuoc(k, { time: 'day' }); dollBike(k, bx, 905, 330, { rider: { ...BO, face: 'calm' }, frame: 'nam' }); }, NGAY(0.22));
      tag(k, 'NĂM 1996 · LÀNG VEN SÔNG HỒNG', 'a');
      if (k.t < k.cue('a', 3)) chapter(k, 1, 'Cái áo xanh');
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 960, 560, 1.05], ['c', 1000, 520, 1.15]], () => {
        benDo(k, { time: 'sang' });
        P(k.ctx, '#d8bc6e', 0, () => k.ctx.rect(760, BEN.xa + 8, 520, 12));
        doNgang(k, 1000, 700, 0.55, { part: 'back' }); ch(k, 1000, 690, 130, { ...LAI, view: 'side', vw: 0 }); doNgang(k, 1000, 700, 0.55, { part: 'front' });
      }, NGAY(0.2));
      tag(k, 'BỜ BÊN KIA: LÀNG BÃI GẠO', 'b');
      return;
    }
    const u = tien(k, 'c', 3.5, 'linear');
    chup(k, [[k.cue('c'), 560, 560, 1.25], ['end', 500, 560, 1.35]], () => {
      benDo(k, { time: 'sang' });
      doNgang(k, BEN.do.x, BEN.do.y, 1, { part: 'back' }); ch(k, BEN.do.x + 190, BEN.do.y - 30, 300, { ...LAI, view: 'side', flip: true, vw: 0 }); doNgang(k, BEN.do.x, BEN.do.y, 1, { part: 'front', day: true });
      ch(k, lerp(420, 300, u), 668, 300, { ...ME, view: u < 0.05 ? 'front' : 'side', flip: true, action: u > 0.05 && u < 1 ? 'walk' : 'stand', face: 'sad', arms: 'hold' });
      ro(k, lerp(420, 300, u) - 44, 548, 0.62);
    }, NGAY(0.22));
    quote(k, 'Mười hai năm, mẹ chưa sang sông lần nào.', 'c', { size: 60 });
  },
};

// ===== s04 — cái áo xanh: bố mặc ngày Tết · mẹ bảo mua ở phố Hiến · gấp vuông, cất đáy rương =====
export const s04 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 980, 640, 1.2], ['b', 940, 620, 1.35]], () => {
        san(k, { time: 'day' });
        ch(k, 880, 925, 340, { ...BO_AO, view: 'front', face: 'happy', arms: 'down' });
        ch(k, 1090, 925, 320, { ...ME, view: 'front', face: 'happy', arms: 'chest', look: -0.4 });
        ch(k, 1250, 930, 220, { ...TOI, kind: 'kid', view: 'front', face: 'happy', vw: 0.6 });
      }, NGAY(0.22));
      tag(k, 'TẾT', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      mat(k, ME, { bg: [[900, 560, 1.5], () => san(k, { time: 'day' })], face: 'calm', talk: noi(k, 'b', 'c', 0.5), look: -0.2, a: 0.3 });
      quote(k, 'Mẹ bảo mua ở phố Hiến, cho bố mặc hôm cưới.', 'b', { size: 58, until: 'c' });
      return;
    }
    const drop = tien(k, 'c', 2.2);
    chup(k, [[k.cue('c'), 420, 620, 1.8], ['end', 400, 640, 2.0]], () => {
      buong(k, { den: 0 });
      aoGap(k, 370, lerp(470, 594, drop), 0.82);
    }, { a: 0.32, l: [{ x: 960, y: 300, r: 1100 }], vig: 0.55 });
    quote(k, 'Chưa bao giờ phải ngủ ngoài trời.', k.cue('c', 2.5), { size: 60 });
  },
};

// ===== s05 — ông già lạ ở quán nước bà Sáu: mũ cối, kính buộc chun, kẹo lạc gói giấy báo =====
export const s05 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const u = tien(k, 0, k.cue('b'), 'linear');
      chup(k, [[0, 1150, 620, 1.08], ['b', 1300, 640, 1.3]], () => {
        quanNuoc(k, { time: 'day' });
        ch(k, 1610, 860, 290, { ...BA_SAU, view: 'side', flip: true, face: 'calm', vw: 0.3 });
        const info = ch(k, 1330, 862, 300, { ...ONG, view: 'front', action: 'sit', face: 'calm', arms: 'hold', look: -0.5 });
        kinh(k, info, 'old');
        ch(k, lerp(860, 1090, u), 930, 250, { ...TOI, view: 'side', action: u < 1 ? 'walk' : 'stand', face: 'calm', arms: 'down' });
      }, NGAY(0.24));
      tag(k, 'QUÁN NƯỚC BÀ SÁU · ĐẦU NGÕ', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      mat(k, ONG, { bg: [[1300, 560, 1.4], () => quanNuoc(k, { time: 'day' })], face: 'happy', kinh: true, look: -0.3, h: 1080, y: 1320, a: 0.3 });
      quote(k, 'Mũ cối, áo bộ đội bạc, kính buộc sợi chun.', 'b', { size: 58, until: 'c' });
      return;
    }
    nen(k, [1300, 700, 2.2], () => quanNuoc(k, { time: 'day' }), 9);
    const g = tien(k, 'c', 2.4);
    tayCan(k, 1520, 180, lerp(1260, 1110, g), lerp(430, 470, g), { w: 60, skin: ONG.skin, sleeve: ONG.top, sleeveLen: 0.8, pose: 'grip', old: true, mirror: true, taper: 1.4 });
    keoLac(k, lerp(1150, 1000, g), lerp(540, 580, g), 1.25, { rot: -0.25 });
    tayCan(k, 420, 1250, lerp(700, 820, g), lerp(820, 720, g), { w: 46, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.8, pose: 'flat', taper: 1.5 });
    phu(k, 0.18);
    quote(k, 'Lần nào cũng đúng một thanh.', k.cue('c', 4), { color: AMBER, size: 62 });
  },
};

// ===== s06 — đôi bánh chưng trên cái đinh ở cột cổng · mẹ cài then cổng, lay hai lần · ghế quán trống =====
export const s06 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1500, 640, 2.0], ['b', 1500, 620, 2.3]], () => {
        san(k, { time: 'dawn' });
        const { ctx } = k; ctx.strokeStyle = '#c8302a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(DINH.x + 4, DINH.y); ctx.lineTo(DINH.x - 40, 630); ctx.moveTo(DINH.x + 4, DINH.y); ctx.lineTo(DINH.x + 46, 630); ctx.stroke();
        banhChung(k, DINH.x - 46, 680, 0.62, { rot: 0.06 }); banhChung(k, DINH.x + 50, 684, 0.62, { rot: -0.05 });
      }, SANG(0.3));
      tag(k, 'SÁNG MỒNG MỘT TẾT', 'a');
      quote(k, 'Không ai nhận là của mình.', k.cue('a', 4.5), { size: 60, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      const s1 = tien(k, ['b', 2.2], 1.4), lay = after(k, 'b', 4.2) ? Math.sin((k.t - k.cue('b', 4.2)) * 14) * Math.max(0, 1 - (k.t - k.cue('b', 4.2)) / 1.6) * 14 : 0;
      then(k, 960, 560, { slide: s1, lay });
      tayCan(k, 1440, 1180, lerp(1240, 1060, s1) + lay, 610, { w: 58, skin: ME.skin, sleeve: ME.top, sleeveLen: 0.8, pose: 'grip', taper: 1.5 });
      k.ctx.save(); k.ctx.globalCompositeOperation = 'source-over'; k.ctx.restore();
      phu(k, 0.1);
      quote(k, 'Tối nào mẹ cũng cài then cổng, lay thử hai lần.', 'b', { size: 58, until: 'c' });
      return;
    }
    const u = tien(k, 'c', 4, 'linear');
    chup(k, [[k.cue('c'), 1320, 640, 1.25], ['end', 1360, 630, 1.4]], () => { quanNuoc(k, { time: 'day' }); ch(k, 1610, 860, 290, { ...BA_SAU, view: 'side', flip: true, face: 'calm', vw: 0.2 }); ch(k, lerp(1000, 1180, u), 930, 250, { ...TOI, view: 'side', action: u < 1 ? 'walk' : 'stand', face: 'calm', look: 0.4 }); }, NGAY(0.25));
    quote(k, 'Sau Tết, ông già không sang nữa.', 'c', { size: 60 });
  },
};

// ===== s07 — rằm tháng Giêng: mẹ mắt đỏ · giặt cái áo không bẩn · phơi sát cột cổng, tối không cất =====
export const s07 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      mat(k, ME, { bg: [[900, 600, 1.6], () => quanNuoc(k, { time: 'day' })], face: 'sad', tears: 0.4, look: 0.3, a: 0.3 });
      tag(k, 'RẰM THÁNG GIÊNG', 'a');
      quote(k, 'Mẹ bảo bụi.', k.cue('a', 3), { size: 62, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 640, 660, 1.35], ['c', 680, 680, 1.55]], () => {
        san(k, { time: 'day' });
        well(k, 430, 790, 0.9);
        ch(k, 760, 925, 320, { ...ME, view: 'side', flip: true, action: 'kneel', face: 'sad', arms: { r: [[10, 12], [2, 26]], l: [[8, 12], [0, 26]] } });
        chau(k, 620, 930, 1, { ao: true, rub: k.t });
      }, NGAY(0.22));
      quote(k, 'Cái áo đã giặt, đã cất. Có bẩn gì đâu.', k.cue('b', 3), { size: 58, until: 'c' });
      return;
    }
    const m = mix(k, 'c', 'end', 0.45), dem = k.t > m;
    chup(k, [[k.cue('c'), 1260, 620, 1.18], ['end', 1300, 600, 1.35]], () => {
      san(k, { time: dem ? 'night' : 'dusk' });
      aoXanh(k, DAY.ao, AO_Y, 1, { sway: 1 });
      if (!dem) ch(k, 1150, 925, 330, { ...ME, view: 'side', face: 'sad', arms: 'hold' });
    }, dem ? DEM(0.7) : CHIEU(0.5));
    if (dem) phu(k, Math.max(0, 1 - (k.t - m) / 0.5));
    quote(k, 'Tối ấy, lần đầu tiên, mẹ không cất.', k.cue('c', 3.8), { color: AMBER, size: 62 });
  },
};

// ===== s08 — CHƯƠNG 2: sáng, áo ướt nhỏ giọt · sân khô, nong rơm giòn · tôi ôm cái áo nặng trĩu =====
export const s08 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 880, 620, 1.1], ['b', 1200, 640, 1.3]], () => {
        san(k, { time: 'dawn', vung: 0.6 });
        aoXanh(k, DAY.ao, AO_Y, 1, { wet: 1, cop: true });
        ch(k, 760, 905, 250, { ...TOI, view: 'side', face: after(k, 'a', 2) ? 'shock' : 'calm', arms: 'down' });
      }, SANG(0.36));
      if (k.t < k.cue('a', 3)) chapter(k, 2, 'Nắm cát vàng');
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1180, 780, 1.6], ['c', 1150, 800, 1.75]], () => { san(k, { time: 'dawn', vung: 0.6 }); nong(k, 1010, 920, 1.1); aoXanh(k, DAY.ao, AO_Y, 1, { wet: 1 }); }, SANG(0.32));
      quote(k, 'Sân gạch khô cong. Không một hạt mưa.', 'b', { color: COLD, size: 60, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 900, 700, 1.6], ['end', 900, 720, 1.85]], () => {
      san(k, { time: 'dawn' });
      ch(k, 900, 930, 300, { ...TOI, view: 'front', face: 'sad', arms: 'hold' });
      aoGap(k, 880, 860, 0.62, { wet: 1 });
      const { ctx } = k, t = T(k); for (let i = 0; i < 4; i++) { const ph = (t * 1.1 + i * 0.27) % 1; ctx.fillStyle = `rgba(190,214,226,${0.7 * (1 - ph)})`; ctx.beginPath(); ctx.ellipse(830 + i * 32, 870 + ph * 60, 3, 5, 0, 0, TAU); ctx.fill(); }
    }, SANG(0.3));
    quote(k, 'Mùi bùn, mùi rong, mùi nước sông mùa lũ.', k.cue('c', 2.6), { size: 58 });
  },
};

// ===== s09 — mở nắp túi → nắm cát vàng trong lòng bàn tay · bờ bên này bùn đen · bãi cát vàng bên kia =====
export const s09 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      black(k, '#1a1c1e');
      const o = tien(k, ['a', 1], 1.2);
      aoXanh(k, 960 - 57 * 3.4, 430 - 90 * 3.4, 3.4, { wet: 1, cop: true, sway: 0, drip: false });
      P(k.ctx, 'rgba(10,14,18,0.55)', 0, () => k.ctx.ellipse(960, 420 + o * 10, 92, 30 * o, 0, 0, TAU));
      cat(k, 960, 470, 150, { wet: true, h: 36 * o });
      tayCan(k, 1500, 1200, lerp(1200, 1080, o), lerp(560, 430, o), { w: 46, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.85, pose: 'grip', taper: 1.5 });
      phu(k, 0.2);
      return;
    }
    if (k.t < k.cue('c')) {
      nen(k, [1290, 760, 2.2], () => san(k, { time: 'dawn' }), 10);
      long(k, 960, 600, 1.4, { sand: 1, wet: true, grains: true });
      phu(k, 0.18);
      quote(k, 'Cát vàng, hạt mịn, còn ướt.', 'b', { color: AMBER, size: 62, until: 'c' });
      return;
    }
    if (k.t < mix(k, 'c', 'end', 0.38)) {
      bun(k, 960, 560);
      quote(k, 'Bờ bên này: bùn phù sa.', 'c', { size: 60 });
      return;
    }
    chup(k, [[mix(k, 'c', 'end', 0.38), 1020, 520, 1.2], ['end', 1040, 500, 1.45]], () => { benDo(k, { time: 'sang' }); P(k.ctx, '#e0c070', 0, () => k.ctx.rect(760, BEN.xa + 6, 560, 16)); }, NGAY(0.2));
    quote(k, 'Cát vàng mịn chỉ có ở bãi bên kia sông.', mix(k, 'c', 'end', 0.4), { color: AMBER, size: 58 });
  },
};

// ===== s10 — bà nội nói điều kiêng · mẹ mặt trắng bệch · mẹ giặt lại ở giếng =====
export const s10 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 900, 700, 1.45], ['b', 940, 690, 1.6]], () => {
        san(k, { time: 'dawn' });
        ch(k, 1040, 928, 320, { ...BA_NOI, view: 'side', flip: true, face: 'sad', talk: noi(k, 'q', 'b', 0.5), arms: 'hold' });
        aoGap(k, 1010, 820, 0.5, { wet: 1 });
        ch(k, 800, 932, 255, { ...TOI, view: 'side', face: 'fear', arms: 'hold' });
      }, SANG(0.34));
      quote(k, 'Các cụ kiêng phơi áo qua đêm, người khuất mượn mặc.', 'q', { size: 56, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      mat(k, ME, { bg: [[1100, 600, 1.6], () => san(k, { time: 'dawn' })], face: 'fear', look: 0.4, a: 0.38, l: [{ x: 1200, y: 300, r: 900 }] });
      return;
    }
    chup(k, [[k.cue('c'), 640, 680, 1.45], ['end', 660, 690, 1.6]], () => {
      san(k, { time: 'dawn' });
      well(k, 430, 790, 0.9);
      ch(k, 760, 925, 320, { ...ME, view: 'side', flip: true, action: 'kneel', face: 'sad', arms: { r: [[10, 12], [2, 26]], l: [[8, 12], [0, 26]] } });
      chau(k, 620, 930, 1, { ao: true, rub: k.t * 1.6 });
    }, SANG(0.3));
    quote(k, 'Giặt rất lâu, rất kỹ.', k.cue('c', 1.5), { size: 60 });
  },
};

// ===== s11 — tôi không tin · đêm mười bảy, lén mở rương, phơi lại · ngồi canh bên cửa sổ rồi ngủ gục =====
export const s11 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      mat(k, TOI, { bg: [[1100, 560, 1.6], () => buong(k, { den: 1 })], face: 'smug', look: -0.3, a: 0.6, l: [{ x: 1250, y: 520, r: 700, warm: 1, flicker: 1 }] });
      quote(k, 'Chắc có đứa nào trêu.', 'a', { size: 60, until: 'b' });
      return;
    }
    if (k.t < mix(k, 'b', 'c', 0.5)) {
      chup(k, [[k.cue('b'), 520, 620, 1.55], ['c', 480, 640, 1.75]], () => {
        buong(k, { den: 0.45 });
        ch(k, 640, 812, 250, { ...TOI, view: 'side', flip: true, action: 'kneel', face: 'fear', arms: 'hold' });
        aoGap(k, 400, 596, 0.8);
      }, { a: 0.8, l: [{ x: 1120, y: 560, r: 600, warm: 1, flicker: 1 }, { x: 420, y: 520, r: 360 }], vig: 0.6 });
      tag(k, 'ĐÊM MƯỜI BẢY', 'b');
      return;
    }
    if (k.t < k.cue('c')) {
      nen(k, [1290, 520, 2.6], () => san(k, { time: 'night' }), 7);
      const ly = 300; P(k.ctx, null, 3, () => { k.ctx.moveTo(300, ly + 10); k.ctx.quadraticCurveTo(960, ly + 40, 1620, ly + 4); }, '#1e1812');
      aoXanh(k, 960, ly + 26, 2.3, { sway: 0.5 });
      tayCan(k, 1460, 1260, 1170, 470, { w: 46, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.85, pose: 'grip', taper: 1.5 });
      phu(k, 0.5);
      return;
    }
    cuaSo(k, () => { san(k, { time: 'night' }); aoXanh(k, DAY.ao, AO_Y, 1, { sway: 0.8 }); });
    const ngu = after(k, mix(k, 'c', 'end', 0.45));
    const info = ch(k, 1220, 1290, 900, { ...TOI, view: 'side', flip: true, face: ngu ? 'sleep' : 'calm', tilt: ngu ? -14 : 0, arms: 'down', shadow: false });
    phu(k, 0.25);
    quote(k, 'Gần nửa đêm, tôi ngủ quên.', mix(k, 'c', 'end', 0.45), { size: 60 });
  },
};
// cuaSo(k, fn): CỬA SỔ BUỒNG nhìn ra sân (khung trong dải hình x 560–960, y 230–700), chấn song gỗ; fn vẽ thế giới ngoài sân (máy quay soi vào dây phơi).
export function cuaSo(k, fn, view = [1320, 560, 0.95]) {
  const { ctx } = k;
  black(k, '#1c150f');
  ctx.fillStyle = 'rgba(80,60,40,0.25)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(500 + R(k, i + 60) * 900, 100 + R(k, i + 61) * 800, 120, 50, 0, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.beginPath(); ctx.rect(560, 230, 400, 470); ctx.clip();
  chup(k, view, fn, { a: 0.7, l: [TRANG(1560, 150, 1500, 1), { x: 1300, y: 640, r: 520 }], vig: 0.3 });
  ctx.restore();
  P(ctx, null, 14, () => ctx.rect(560, 230, 400, 470), '#3a2a1c');
  for (let i = 1; i < 5; i++) { const x = 560 + i * 80; P(ctx, '#4a3624', 3, () => ctx.rect(x - 7, 230, 14, 470)); }
  P(ctx, '#4a3624', 3, () => ctx.rect(540, 700, 440, 24));
  const g = ctx.createLinearGradient(760, 700, 1100, 1080); g.addColorStop(0, 'rgba(170,190,220,0.18)'); g.addColorStop(1, 'rgba(170,190,220,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(560, 724); ctx.lineTo(960, 724); ctx.lineTo(1300, 1080); ctx.lineTo(820, 1080); ctx.closePath(); ctx.fill();
}

// ===== s12 — sáng: vũng nước dưới dây · cát + bông hoa gạo dập · bà nội: cây gạo ở bến Bãi Gạo · cái rổ rơi =====
export const s12 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1290, 660, 1.45], ['b', 1290, 720, 1.7]], () => { san(k, { time: 'dawn', vung: 1 }); aoXanh(k, DAY.ao, AO_Y, 1, { wet: 1, cop: true }); }, SANG(0.38));
      return;
    }
    if (k.t < k.cue('q')) {
      nen(k, [1290, 760, 2.2], () => san(k, { time: 'dawn' }), 10);
      long(k, 960, 600, 1.35, { sand: 1, wet: true, fn: () => hoaGao(k, 990, 560, 1.2 * Math.min(1, 0.3 + tien(k, 'b', 1.6) * 0.7), { dap: 0.75, rot: 0.3 }) });
      phu(k, 0.18);
      quote(k, 'Và một bông hoa gạo đỏ.', k.cue('b', 1.4), { color: AMBER, size: 62, until: 'q' });
      return;
    }
    if (k.t < k.cue('d')) {
      mat(k, BA_NOI, { x: 820, bg: [[1100, 640, 1.6], () => san(k, { time: 'dawn' })], view: 'side', face: 'sad', talk: noi(k, 'q', 'd', 0.5), a: 0.32, fn: () => {
        tayCan(k, 1560, 1240, 1220, 790, { w: 58, skin: BA_NOI.skin, sleeve: BA_NOI.top, sleeveLen: 0.8, pose: 'grip', old: true, taper: 1.4 });
        hoaGao(k, 1150, 690, 1.0, { dap: 0.75, rot: 0.3 });
      } });
      quote(k, 'Cây gạo to nhất vùng là cây ở bến làng Bãi Gạo.', 'q', { size: 56, until: 'd' });
      return;
    }
    const f = tien(k, 'd', 0.55, 'in');
    chup(k, [k.cue('d') > 0 ? 1000 : 1000, 780, 2.0], () => {
      san(k, { time: 'dawn' });
      ro(k, 1000, lerp(560, 880, f), 1.25, { rot: f * 0.5, roi: f >= 1 ? tien(k, ['d', 0.55], 0.8) : 0 });
    }, SANG(0.3));
  },
};

// ===== s13 — mẹ khoá áo vào rương, giấu chìa trong ống tre · câu hỏi người xem · đêm hôm sau: dây trống, nó vẫn đến =====
export const s13 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const len = after(k, 'a', 2.6);
      chup(k, [[0, 520, 600, 1.5], ['a', 520, 600, 1.5], [['a', 2.6], 640, 560, 1.6]], () => {
        buong(k, { den: 0 });
        aoGap(k, 370, 594, 0.82);
        if (!len) ch(k, 600, 812, 320, { ...ME, view: 'side', flip: true, action: 'kneel', face: 'sad', arms: 'hold' });
        else ch(k, 760, 905, 330, { ...ME, view: 'side', flip: true, face: 'sad', arms: 'raise' });
      }, { a: 0.4, l: [{ x: 960, y: 300, r: 1100 }], vig: 0.55 });
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 440, 600, 2.1], ['c', 420, 610, 2.3]], () => { buong(k, { den: 1 }); aoGap(k, 370, 594, 0.82); }, { a: 0.72, l: [{ x: 1120, y: 560, r: 760, warm: 1, flicker: 1 }, { x: 380, y: 540, r: 300 }], vig: 0.62 });
      quote(k, 'Đốt nó đi, hay phơi thêm một đêm nữa?', 'b', { color: AMBER, size: 62, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 1340, 620, 1.2], ['end', 1420, 640, 1.35]], () => { san(k, { time: 'night' }); vien(k, 1560, 910, 0.75, { flip: true }); }, DEM(0.72));
    quote(k, 'Không có cái áo, nó vẫn đến.', k.cue('c', 2.2), { color: COLD, size: 64 });
  },
};
