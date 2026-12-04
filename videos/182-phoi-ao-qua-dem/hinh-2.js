// Chương 3 "Thanh kẹo trên cột cổng" + chương 4 "Lời ở bến đò" (s14–s22) — Phơi Áo Qua Đêm. Lời ở video.js. Mọi cảnh vx: 960.
// Hồi tưởng 1984 (s19–s20) phủ cold. Không ma; ông già chỉ hiện trong lời kể của người sống (bà Sáu), ban ngày, ngồi quán.
import { quote, tag, chapter } from '/channel/nhan-gian.js';
import { mam } from '/channel/nhan-gian-babi.js';
import { doll } from '/channel/nhan-gian-doll.js';
import {
  AMBER, COLD, AO, TOI, ME, ME_19, BO, BO_AO, BO_25, ONG, ONG_54, BA_SAU,
  P, R, T, TAU, dk, lerp, ch, after, tien, noi, mix, black,
  san, DAY, DINH, dayY, aoXanh, aoGap, cat, keoLac, vien, nhanCo,
  quanNuoc, buong, BUONG, benDo, BEN, doNgang, sao, tayCan, kinh, TRANG,
} from './chung.js';
import { chup, nen, mat, phu } from './shot.js';
import { ro } from './tay.js';

const AO_Y = dayY(DAY.ao) - 4;
const NGAY = (a = 0.2) => ({ a, l: [{ x: 960, y: 200, r: 1800 }], vig: 0.45 });
const SANG = (a = 0.3) => ({ a, l: [{ x: 1200, y: 200, r: 1700 }], vig: 0.5 });
const CHIEU = (a = 0.45) => ({ a, l: [{ x: 1700, y: 300, r: 1300, warm: 1 }], vig: 0.55 });
const DEN = (a = 0.74) => ({ a, l: [{ x: BUONG.den.x, y: BUONG.den.y - 120, r: 700, warm: 1, flicker: 1 }], vig: 0.6 });

// cuaSo2(k, fn, view, rect): CỬA SỔ BUỒNG (khung rect trong dải hình), chấn song gỗ; fn vẽ thế giới ngoài sân.
export function cuaSo2(k, fn, view, rect = [700, 220, 520, 500], sh) {
  const { ctx } = k, [x, y, w, h] = rect;
  black(k, '#1c150f');
  ctx.fillStyle = 'rgba(80,60,40,0.22)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(500 + R(k, i + 60) * 900, 100 + R(k, i + 61) * 800, 120, 50, 0, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  chup(k, view, fn, sh ?? { a: 0.66, l: [TRANG(1560, 150, 1500, 1), { x: 1400, y: 640, r: 700 }], vig: 0.25 });
  ctx.restore();
  P(ctx, null, 14, () => ctx.rect(x, y, w, h), '#3a2a1c');
  const n = Math.round(w / 90); for (let i = 1; i < n; i++) { const bx = x + i * w / n; P(ctx, '#4a3624', 3, () => ctx.rect(bx - 6, y, 12, h)); }
  P(ctx, '#4a3624', 3, () => ctx.rect(x - 20, y + h, w + 40, 24));
  const g = ctx.createLinearGradient(x + w / 2, y + h, x + w, 1080); g.addColorStop(0, 'rgba(170,190,220,0.16)'); g.addColorStop(1, 'rgba(170,190,220,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y + h + 24); ctx.lineTo(x + w, y + h + 24); ctx.lineTo(x + w + 300, 1080); ctx.lineTo(x + 200, 1080); ctx.closePath(); ctx.fill();
}
// gheDau(k, x, y): GHẾ ĐẨU gỗ (x, y = chân ghế trên sàn), cao 70.
function gheDau(k, x, y) { const { ctx } = k; P(ctx, '#6a4a2e', 3, () => ctx.rect(x - 50, y - 72, 100, 16)); for (const d of [-40, 32]) P(ctx, '#5a3e26', 2.5, () => ctx.rect(x + d, y - 56, 10, 56)); }
// tu(k, x, y, s, o): TỦ GỖ đứng (x, y = chân giữa), cánh mở, treo vài cái áo; o.ao (còn cái áo xanh) · o.d.
export function tu(k, x, y, s = 1, o = {}) {
  const { ctx } = k, d = o.d ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, dk('#5a3a24', d), 3.5, () => ctx.rect(-170, -560, 340, 560)); P(ctx, dk('#1a120c', d), 0, () => ctx.rect(-150, -540, 300, 470));
  ctx.strokeStyle = dk('#8a7a5a', d); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-140, -500); ctx.lineTo(140, -500); ctx.stroke();
  const ac = [['#6a6a5a', -100], ['#8a7a6a', -40], [o.ao ? AO : null, 30], ['#5a5048', 96]];
  for (const [c, ax] of ac) if (c) { P(ctx, dk(c, d), 2.5, () => { ctx.moveTo(ax - 34, -490); ctx.lineTo(ax + 34, -490); ctx.lineTo(ax + 40, -300); ctx.lineTo(ax - 40, -300); ctx.closePath(); }); ctx.strokeStyle = 'rgba(10,10,10,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax, -486); ctx.lineTo(ax, -302); ctx.stroke(); }
  P(ctx, dk('#4a3020', d), 3.5, () => ctx.rect(-170, -70, 340, 70));
  P(ctx, dk('#6a4a2e', d), 3.5, () => { ctx.moveTo(170, -560); ctx.lineTo(300, -600); ctx.lineTo(300, -30); ctx.lineTo(170, -10); ctx.closePath(); }); // cánh mở
  ctx.restore();
}
// anhCuoi182(k, x, y, s): ẢNH CƯỚI 1984 (tô màu tay, phai): bố mặc CÁI ÁO XANH, mẹ áo cánh hoa. Khung gỗ 300×220·s.
export function anhCuoi182(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#3a2418', 4, () => ctx.rect(-160, -120, 320, 240)); P(ctx, '#d8ccb0', 0, () => ctx.rect(-146, -106, 292, 212));
  ctx.save(); ctx.beginPath(); ctx.rect(-140, -100, 280, 200); ctx.clip();
  P(ctx, '#a8a490', 0, () => ctx.rect(-140, -100, 280, 200));
  doll(k, -52, 210, 300, { ...BO_AO, view: 'front', face: 'calm', shadow: false, vw: 0 });
  doll(k, 52, 210, 290, { ...ME_19, view: 'front', face: 'happy', shadow: false, vw: 0 });
  ctx.fillStyle = 'rgba(230,214,180,0.28)'; ctx.fillRect(-140, -100, 280, 200);
  ctx.restore(); ctx.restore();
}

// ===== s14 — CHƯƠNG 3: đêm mười tám, tôi thức · con Vện vẫy đuôi, dí mõm vào khe cổng · ngoài cổng không có ai =====
export const s14 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      mat(k, TOI, { bg: [[1300, 560, 1.6], () => buong(k, { den: 0.3 })], face: 'fear', look: 0.5, a: 0.72, l: [{ x: 700, y: 360, r: 700 }] });
      tag(k, 'ĐÊM MƯỜI TÁM', 'a');
      if (k.t < k.cue('a', 3)) chapter(k, 3, 'Thanh kẹo trên cột cổng');
      return;
    }
    const v = [[k.cue('b'), 1560, 800, 1.05], ['c', 1560, 800, 1.05], ['end', 1460, 760, 0.95]];
    cuaSo2(k, () => { san(k, { time: 'night' }); vien(k, 1490, 905, 0.72, { wag: after(k, 'c', 1) ? 0.25 : 1, mom: true }); }, v);
    quote(k, 'Ngoài cổng không có ai.', 'c', { color: COLD, size: 64 });
  },
};

// ===== s15 — sáng: nhúm cát ướt trên đầu cột cổng (chỗ treo bánh chưng) · thanh kẹo lạc gói giấy báo · tôi nhận ra =====
export const s15 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('c')) {
      const z = k.t < k.cue('b') ? null : 1;
      chup(k, z ? [[k.cue('b'), 1475, 470, 3.0], ['c', 1470, 450, 3.6]] : [[0, 1490, 560, 2.2], ['b', 1480, 500, 2.6]], () => {
        san(k, { time: 'dawn' });
        cat(k, 1468, 463, 96, { wet: true, h: 30 });
        keoLac(k, 1466, 436, 0.42, { rot: -0.08 });
      }, SANG(0.32));
      tag(k, 'SÁNG MƯỜI CHÍN', 'a');
      if (z) quote(k, 'Một thanh kẹo lạc gói giấy báo.', 'b', { color: AMBER, size: 62, until: 'c' });
      return;
    }
    mat(k, TOI, { bg: [[1460, 560, 1.8], () => san(k, { time: 'dawn' })], face: 'shock', look: 0.3, a: 0.3, l: [{ x: 1100, y: 300, r: 1000 }] });
    quote(k, 'Chỉ một người cho tôi đúng thứ kẹo ấy.', k.cue('c', 1.2), { color: AMBER, size: 60 });
  },
};

// ===== s16 — quán bà Sáu: ông già sang chuyến đò sớm nhất · ngồi quay mặt vào ngõ nhà tôi · phiên cuối năm ngồi đến tối mịt =====
export const s16 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const u = tien(k, 0, 2.6, 'linear');
      chup(k, [[0, 1400, 650, 1.3], ['b', 1480, 650, 1.45]], () => {
        quanNuoc(k, { time: 'day' });
        ch(k, 1620, 860, 290, { ...BA_SAU, view: 'side', flip: true, face: 'calm', talk: after(k, 'a', 2.6) ? 0.5 : 0 });
        ch(k, lerp(1150, 1420, u), 930, 250, { ...TOI, view: 'side', action: u < 1 ? 'walk' : 'stand', face: 'fear', arms: 'down' });
      }, NGAY(0.24));
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1330, 640, 1.55], ['c', 1310, 650, 1.75]], () => {
        quanNuoc(k, { time: 'day' });
        const info = ch(k, 1340, 862, 300, { ...ONG, view: 'side', flip: true, action: 'sit', face: 'calm', arms: 'hold' });
        kinh(k, { ...info, head: [info.head[0] - 8, info.head[1]] }, 'old', { side: true });
      }, NGAY(0.26));
      phu(k, 0.12);
      quote(k, 'Ngồi đúng cái ghế ấy, quay mặt vào ngõ nhà tôi.', 'b', { size: 58, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 1340, 640, 1.4], ['end', 1330, 650, 1.6]], () => {
      quanNuoc(k, { time: 'dusk' });
      const info = ch(k, 1340, 862, 300, { ...ONG, view: 'side', flip: true, action: 'sit', face: 'sad', arms: 'hold' });
    }, CHIEU(0.58));
    phu(k, 0.12);
    quote(k, 'Phiên cuối năm, ông ấy ngồi đến tối mịt.', 'q', { color: AMBER, size: 60 });
  },
};

// ===== s17 — chiều: trèo lấy chìa khoá trong ống tre · mở rương · lật cổ áo: nhãn may phố Hiến 1979 · chữ "Khang" =====
export const s17 = {
  vx: 960,
  sfx: [['click', ['b', 0.6], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const len = after(k, 'a', 2.6);
      chup(k, len ? [440, 620, 1.7] : [700, 600, 1.6], () => {
        buong(k, { den: 0 });
        aoGap(k, 370, 594, 0.82);
        if (!len) { gheDau(k, 720, 905); ch(k, 720, 835, 255, { ...TOI, view: 'side', flip: true, face: 'fear', arms: 'raise' }); }
        else ch(k, 600, 812, 250, { ...TOI, view: 'side', flip: true, action: 'kneel', face: 'fear', arms: 'hold' });
      }, { a: 0.36, l: [{ x: 960, y: 300, r: 1100 }], vig: 0.55 });
      tag(k, 'CHIỀU MƯỜI CHÍN', 'a');
      return;
    }
    const z = 0.82 + tien(k, 'b', k.d - k.cue('b'), 'linear') * 0.16;
    k.group({ x: 960, y: 420, s: z }, () => k.group({ x: -960, y: -420 }, () => {
      nhanCo(k, 960, 420, 1, { p: k.t < k.cue('q') ? 0 : tien(k, 'q', 1.4) });
      if (k.t < k.cue('q')) for (const sg of [-1, 1]) tayCan(k, 960 + sg * 700, 1160, 960 + sg * 330, 760, { w: 48, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.85, pose: 'grip', mirror: sg < 0, taper: 1.5 });
    }));
    phu(k, 0.12);
    if (k.t >= k.cue('q')) quote(k, 'Khang.', 'q', { color: AMBER, size: 76 });
  },
};

// ===== s18 — mẹ là con gái ông giáo Khang bên kia sông · ảnh cưới: bố mặc cái áo xanh · tôi đứng giữa buồng =====
export const s18 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1000, 540, 1.1], ['b', 1000, 500, 1.3]], () => { benDo(k, { time: 'chieu' }); P(k.ctx, '#d8bc6e', 0, () => k.ctx.rect(760, BEN.xa + 8, 520, 12)); }, CHIEU(0.4));
      tag(k, 'ÔNG GIÁO KHANG · LÀNG BÃI GẠO', 'a');
      quote(k, 'Mẹ tôi là con gái ông giáo Khang.', k.cue('a', 3.4), { size: 60, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      black(k, '#2a2018');
      const z = 1.6 + tien(k, 'b', k.cue('c') - k.cue('b'), 'linear') * 0.25;
      anhCuoi182(k, 960, 470, z);
      phu(k, 0.15);
      quote(k, 'Mười hai năm trước, mẹ bỏ nhà theo bố.', 'b', { size: 60, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 760, 620, 1.45], ['end', 820, 640, 1.65]], () => {
      buong(k, { den: 0 });
      ch(k, 880, 905, 265, { ...TOI, view: 'front', face: 'sad', arms: 'hold' });
      aoGap(k, 866, 812, 0.5);
    }, { a: 0.42, l: [{ x: 960, y: 300, r: 1100 }], vig: 0.58 });
    quote(k, 'Bố mặc áo của ông ngoại mà không hề biết.', k.cue('c', 2.4), { color: AMBER, size: 58 });
  },
};

// ===== s19 — CHƯƠNG 4: mẹ nhìn chữ "Khang" · hồi tưởng đêm tháng Chạp 1984: đò rời bến, ông giáo đứng trên bờ gọi với · mẹ không quay lại =====
export const s19 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1430, 640, 1.45], ['b', 1480, 640, 1.65]], () => {
        buong(k, { den: 1 });
        ch(k, 1470, 812, 320, { ...ME, view: 'front', action: 'sit', face: 'sad', arms: 'hold', look: 0.5 });
        aoGap(k, 1650, 652, 0.5);
        ch(k, 1240, 905, 255, { ...TOI, view: 'side', face: 'calm', arms: 'down' });
      }, DEN(0.72));
      if (k.t < k.cue('a', 3)) chapter(k, 4, 'Lời ở bến đò');
      return;
    }
    if (k.t < k.cue('c')) {
      const u = tien(k, 'b', k.cue('c') - k.cue('b'), 'linear'), dx = lerp(1060, 1360, u);
      chup(k, [[k.cue('b'), 900, 600, 1.05], ['q', 640, 620, 1.3], ['c', 560, 620, 1.4]], () => {
        benDo(k, { time: 'sam' });
        doNgang(k, dx, 840, 1, { part: 'back' });
        ch(k, dx - 40, 822, 280, { ...ME_19, view: 'side', action: 'sit', face: 'sad', arms: 'hold' });
        P(k.ctx, '#6a5a4a', 2.5, () => k.ctx.ellipse(dx + 40, 790, 46, 32, 0, 0, TAU));
        const bo = ch(k, dx + 200, 812, 320, { ...BO_25, view: 'side', face: 'calm', arms: { r: [[4, 4], [10, -8]], l: [[6, 6], [12, -4]] } });
        sao(k, dx + 230, 690, 1.3, 620);
        doNgang(k, dx, 840, 1, { part: 'front' });
        ch(k, 380, 660, 320, { ...ONG_54, view: 'side', face: 'angry', arms: 'point', talk: noi(k, 'q', 'c', 0.6) });
      }, { a: 0.8, l: [{ x: 600, y: 300, r: 1200 }], vig: 0.6, cold: 0.8 });
      tag(k, 'THÁNG CHẠP · MƯỜI HAI NĂM TRƯỚC', 'b');
      quote(k, 'Mày bước xuống đò thì đừng bao giờ về cái nhà này nữa.', 'q', { color: COLD, size: 56, until: 'c' });
      return;
    }
    mat(k, ME_19, { bg: [[1200, 640, 1.4], () => benDo(k, { time: 'sam' })], view: 'side', face: 'cry', tears: 0.8, a: 0.72, l: [{ x: 1100, y: 400, r: 800 }], cold: 0.8 });
    quote(k, 'Mẹ không quay lại.', 'c', { size: 64 });
  },
};

// ===== s20 — hồi tưởng: mẹ mở tủ lấy cái áo đẹp nhất của ông · mâm cơm ra mắt, bố mặc áo "mua" · "Ông mất rồi" =====
export const s20 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      const lay = tien(k, k.cue('a', 4.6), 1.4);
      chup(k, [[0, 900, 560, 1.4], ['b', 940, 540, 1.6]], () => {
        black(k, '#2a2420');
        P(k.ctx, '#3a2e26', 0, () => k.ctx.rect(-300, 900, 2500, 800));
        tu(k, 1020, 900, 1, { ao: lay < 0.5 });
        ch(k, 760, 900, 320, { ...ME_19, view: 'side', face: 'fear', arms: lay > 0 && lay < 1 ? 'point' : 'hold' });
        if (lay >= 0.5) aoGap(k, 780, 790, 0.45);
      }, { a: 0.78, l: [{ x: 700, y: 500, r: 700, warm: 1, flicker: 1 }], vig: 0.6, cold: 0.8 });
      quote(k, 'Cái áo đẹp nhất của ông.', k.cue('a', 5), { color: AMBER, size: 62, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 960, 640, 1.35], ['c', 960, 650, 1.5]], () => {
        black(k, '#3a3026'); P(k.ctx, '#5a4632', 0, () => k.ctx.rect(-300, 880, 2500, 800));
        ch(k, 860, 900, 340, { ...BO_AO, view: 'front', face: 'happy', arms: 'down' });
        ch(k, 1070, 900, 310, { ...ME_19, view: 'front', face: 'happy', arms: 'chest' });
        mam(k, 960, 960, 0.8);
      }, { a: 0.5, l: [{ x: 960, y: 500, r: 900, warm: 1 }], vig: 0.6, cold: 0.45 });
      quote(k, 'Mẹ bảo bố là áo mua.', 'b', { size: 62, until: 'c' });
      return;
    }
    mat(k, ME, { bg: [[1300, 560, 1.5], () => buong(k, { den: 1 })], face: after(k, 'q') ? 'cry' : 'sad', tears: after(k, 'q') ? 0.8 : 0.3, talk: noi(k, 'q', 'end', 0.5), look: -0.2, a: 0.66, l: [{ x: 1250, y: 500, r: 800, warm: 1, flicker: 1 }] });
    quote(k, 'Ông mất rồi. Ông mất đêm mười ba tháng Giêng.', 'q', { color: COLD, size: 60 });
  },
};

// ===== s21 — hôm rằm ở chợ, người bên ấy kể · mẹ không quên, mẹ cố tình để áo ngoài dây · "Ông vẫn giận mẹ" =====
export const s21 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 1280, 650, 1.3], ['b', 1250, 660, 1.45]], () => {
        quanNuoc(k, { time: 'day' });
        ch(k, 1380, 925, 310, { ...BA_SAU, top: '#5a6a5a', hat: 'non', view: 'side', flip: true, face: 'sad', talk: 0.5 });
        ch(k, 1500, 925, 300, { ...BA_SAU, view: 'side', flip: true, face: 'sad' });
        ch(k, 1160, 925, 320, { ...ME, view: 'side', face: after(k, 'a', 2.5) ? 'shock' : 'calm', arms: 'hold' });
        ro(k, 1210, 800, 0.62);
      }, NGAY(0.24));
      tag(k, 'HÔM RẰM', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      chup(k, [[k.cue('b'), 1230, 640, 1.35], ['c', 1250, 620, 1.5]], () => {
        san(k, { time: 'dusk' });
        aoXanh(k, DAY.ao, AO_Y, 1, { sway: 1 });
        ch(k, 1120, 925, 330, { ...ME, view: 'side', face: 'sad', arms: 'hold', look: -0.3 });
      }, CHIEU(0.55));
      quote(k, 'Mẹ không quên. Mẹ cố tình để ngoài dây.', 'b', { color: AMBER, size: 60, until: 'c' });
      return;
    }
    mat(k, ME, { bg: [[1300, 560, 1.5], () => buong(k, { den: 1 })], face: 'cry', tears: 1, a: 0.66, l: [{ x: 1250, y: 500, r: 800, warm: 1, flicker: 1 }], fn: () => aoGap(k, 960, 1010, 1.4, { d: 0.2 }) });
    quote(k, 'Ông không nhận con ạ. Ông vẫn giận mẹ.', 'q', { color: COLD, size: 60 });
  },
};

// ===== s22 — chiều thứ Bảy bố về, vuốt cái áo · "Áo của ai thì trả tận tay người ấy" · mẹ lắc đầu, bố: "Ông mất rồi, em ạ" =====
export const s22 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 800, 660, 1.5], ['b', 790, 680, 1.7]], () => {
        san(k, { time: 'dusk' });
        ch(k, 790, 870, 320, { ...BO, view: 'front', action: 'sit', face: 'sad', arms: 'hold' });
        aoGap(k, 790, 828, 0.55);
      }, CHIEU(0.5));
      tag(k, 'CHIỀU THỨ BẢY', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      mat(k, BO, { bg: [[800, 560, 1.6], () => san(k, { time: 'dusk' })], face: 'calm', talk: noi(k, 'q', 'c', 0.55), look: 0.3, a: 0.45, l: [{ x: 1300, y: 300, r: 1000, warm: 1 }] });
      quote(k, 'Áo của ai thì trả tận tay người ấy.', 'q', { color: AMBER, size: 60, until: 'c' });
      return;
    }
    const lac = !after(k, 'q2') ? Math.sin(k.t * 5) * 10 : 0;
    chup(k, [[k.cue('c'), 1400, 640, 1.5], ['end', 1400, 650, 1.7]], () => {
      buong(k, { den: 1 });
      ch(k, 1290, 905, 330, { ...ME, view: 'side', face: 'sad', tears: 0.5, tilt: lac, arms: 'hold' });
      ch(k, 1520, 905, 345, { ...BO, view: 'side', flip: true, face: 'sad', talk: noi(k, 'q2', 'end', 0.55), arms: 'down' });
    }, DEN(0.72));
    quote(k, 'Ông mất rồi, em ạ. Không còn ai đứng ở bến mà đuổi em nữa.', 'q2', { size: 56 });
  },
};
