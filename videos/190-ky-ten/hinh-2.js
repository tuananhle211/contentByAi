// Hình chương 2 (cuối) + chương 3 "Không có ngày giỗ" + chương 4 "Cái hộp bánh quy" (s13–s23) — Kỵ Tên. Lời ở video.js. Mọi cảnh vx: 960.
// Hồi tưởng 1990 phủ cold(). Không vẽ mặt Na (úp mặt vào vai người bế).
import { quote, tag, chapter } from '/channel/nhan-gian.js';
import { nha } from '/channel/nhan-gian-ke.js';
import { gocDa, DA, anhCuoi } from '/channel/nhan-gian-babi.js';
import {
  AMBER, COLD, TOI, BO, ME, ME_90, BA, CO, TOI_NHO, BA_NUOC, PH, HL, khaiSinh, giaPha, giaPhaBoc, hopBanh, aoLen, thu, phongBi, camDo, baoTu,
  hanhLang, HL_DEN, beNa, lerp, ch, tien, mix, dua, black, tayCan, P, T,
} from './chung.js';
import { chup, nen, mat, phu } from '/videos/182-phoi-ao-qua-dem/shot.js';
import { trongPhong, duongQue, ban, can, lich1990, chiaKhoa, DEM, NGAY, matP } from './canh.js';

const QUE = (a = 0.36) => ({ a, l: [{ x: 930, y: 450, r: 950, warm: 0.6 }, { x: 330, y: 400, r: 700 }], vig: 0.55 });
const DUONG = (a = 0.2, chieu) => ({ a, l: [{ x: chieu ? 1700 : 960, y: 200, r: 1800, warm: chieu ? 1 : 0 }], vig: 0.5 });
// Trang phải gia phả (đời bố) cận trên mặt bàn tối.
function trangPhai(k, t0, dur, o = {}) { can(k, t0, dur, () => { ban(k, '#2a1c14'); giaPha(k, 740, 480, 1.28, o); }, { z0: o.z0 ?? 1, z1: o.z1 ?? 1.1, x: 1100, y: o.y ?? 420 }); phu(k, 0.14); }

// ===== s13 — mẹ lấy bố năm 19 tuổi · có khi nào mẹ từng có con tên Na? · mẹ không đeo nhẫn cưới =====
export const s13 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      nen(k, [500, 420, 1.6], () => trongPhong(k, { time: 'ngay', em: false }), 9);
      can(k, 0, k.cue('b'), () => anhCuoi(k, 960, 470, 2.3), { z0: 1, z1: 1.07, y: 470 });
      phu(k, 0.2);
      tag(k, 'ẢNH CƯỚI · 1982', 'a');
      quote(k, 'Mẹ lấy bố năm mười chín tuổi.', ['a', 0.8], { size: 62, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      can(k, 'b', k.cue('c') - k.cue('b'), () => matP(k, TOI, { face: 'blank', look: -0.4, bgv: [1400, 520, 1.5] }), { z0: 1, z1: 1.07, y: 420 });
      quote(k, 'Một đứa con tên Na, trước tôi?', ['b', 1.5], { color: COLD, size: 64, until: 'c' });
      return;
    }
    nen(k, [700, 600, 2], () => trongPhong(k, { time: 'ngay', em: false }), 9);
    can(k, 'c', k.d - k.cue('c'), () => {
      tayCan(k, 120, 700, 860, 600, { w: 66, skin: ME.skin, sleeve: ME.top, sleeveLen: 0.8, pose: 'flat', taper: 1.2 });
    }, { z0: 1, z1: 1.08, x: 980, y: 560 });
    phu(k, 0.12);
    quote(k, 'Mẹ không đeo nhẫn cưới.', ['c', 0.8], { color: AMBER, size: 64 });
  },
};

// ===== s14 — HỒI TƯỞNG mùa đông 1990: bố đi ca đêm · tiếng đập cửa: người đàn bà tóc ướt bế bé gái áo len đỏ · sáng mẹ về, mắt sưng =====
export const s14 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 760, 600, 1.3], ['b', 800, 600, 1.4]], () => {
        trongPhong(k, { time: 'dem', noi: false, gio: [9, 40] }); lich1990(k);
        ch(k, 560, PH.giuong.y + 4, 210, { ...TOI_NHO, view: 'side', action: 'sit', face: 'calm' });
        ch(k, 900, PH.floor, 330, { ...ME_90, view: 'side', flip: true, face: 'calm', arms: 'chest' });
      }, { ...DEM(0.72), cold: 0.85 });
      tag(k, 'MÙA ĐÔNG 1990 · BỐ ĐI CA ĐÊM', 'a');
      return;
    }
    if (k.t < k.cue('c')) {
      const u = tien(k, ['b', 1.8], 1.2);
      chup(k, [[k.cue('b'), 560, 560, 1.35], ['c', 600, 540, 1.55]], () => {
        hanhLang(k, { mua: true });
        if (u > 0) ch(k, 340, HL.floor, 330, { ...ME_90, view: 'side', face: 'shock', arms: 'down', alpha: u });
        const c = ch(k, 690, HL.floor, 335, { ...CO, view: 'side', flip: true, face: 'sad', arms: 'hold' });
        beNa(k, c.hand[0] - 6, c.hand[1] - 4, 0.9, { flip: true });
        const { ctx } = k; ctx.strokeStyle = 'rgba(180,200,220,0.5)'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { const yy = (T(k) * 120 + i * 40) % 160; ctx.beginPath(); ctx.moveTo(670 + i * 12, 420 + yy); ctx.lineTo(668 + i * 12, 432 + yy); ctx.stroke(); }
      }, { a: 0.7, l: [HL_DEN()], vig: 0.6, cold: 0.85 });
      quote(k, 'Người đàn bà tóc ướt, bế một bé gái áo len đỏ.', ['b', 2.5], { size: 58, until: 'c' });
      return;
    }
    can(k, 'c', k.d - k.cue('c'), () => mat(k, ME_90, { bg: [[1500, 520, 1.5], () => { trongPhong(k, { time: 'ngay', noi: false }); lich1990(k); }], face: 'sad', tears: 0.4, look: 0.3, a: 0.4, l: [{ x: 600, y: 250, r: 1300 }], cold: 0.85 }), { z0: 1, z1: 1.06, y: 420 });
    quote(k, 'Con mơ đấy.', ['c', 2.5], { size: 66 });
  },
};

// ===== s15 — CHƯƠNG 3: cuối tháng Ba về quê lấy gạo nếp, con gà · bà đưa chùm chìa khoá · bàn thờ ông =====
export const s15 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 960, 600, 1.15], ['b', 1000, 640, 1.3]], () => duongQue(k, { time: 'ngay' }), DUONG(0.2));
      tag(k, 'CUỐI THÁNG BA · VỀ QUÊ NỘI, 27 CÂY SỐ', 'a');
      if (k.t < k.cue('a', 3)) chapter(k, 3, 'Không có ngày giỗ');
      return;
    }
    if (k.t < k.cue('c')) {
      nen(k, [1100, 560, 1.6], () => trongPhong(k, { time: 'ngay', em: false }), 9);
      const u = tien(k, 'b', 1.8), v = tien(k, ['b', 2], 1.4);
      can(k, 'b', k.cue('c') - k.cue('b'), () => {
        tayCan(k, 1800, 1000, lerp(1400, 1150, u), lerp(700, 560, u), { w: 60, skin: BA.skin, sleeve: BA.top, sleeveLen: 0.85, pose: 'grip', mirror: true, old: true, taper: 1.4 });
        chiaKhoa(k, lerp(1300, 1060, lerp(u, 0.9, v)), lerp(640, 590, u) + 30, 1.5);
        tayCan(k, 150, 1100, lerp(560, 880, v), lerp(800, 660, v), { w: 62, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.5, pose: 'flat', taper: 1.4 });
      }, { z0: 1, z1: 1.06, y: 560 });
      phu(k, 0.1);
      quote(k, 'Nhớ thắp hương bàn thờ ông.', ['b', 1.2], { size: 62, until: 'c' });
      return;
    }
    chup(k, [[k.cue('c'), 760, 560, 1.2], ['end', 860, 520, 1.45]], () => { nha(k, { time: 'day' }); giaPhaBoc(k, 1060, 560, 0.9); ch(k, 700, 870, 315, { ...TOI, view: 'side', face: 'calm', arms: 'down' }); }, QUE(0.4));
    quote(k, 'Nếu còn ghi lại chuyện cô út, chỉ có thể ở đây.', ['c', 1.5], { size: 58 });
  },
};

// ===== s16 — nhà bà vắng, lạnh · cuốn gia phả bọc vải điều cạnh ảnh ông · mỗi người một dòng: tên, năm sinh, ngày mất, ngày giỗ =====
export const s16 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      chup(k, [[0, 980, 500, 1.6], ['b', 1010, 520, 2.1]], () => { nha(k, { time: 'day', incense: after(k, 'a', 3) }); giaPhaBoc(k, 1060, 560, 0.9); }, QUE(0.42));
      quote(k, 'Cuốn gia phả bọc vải điều.', ['a', 2.5], { color: AMBER, size: 62, until: 'b' });
      return;
    }
    can(k, 'b', k.d - k.cue('b'), () => { ban(k, '#2a1c14'); giaPha(k, 1180, 480, 1.28, { hl: after(k, 'b', 3.5) ? 'gio' : null }); }, { z0: 1, z1: 1.08, x: 820, y: 420 });
    phu(k, 0.14);
    quote(k, 'Ai đã mất thì có ngày giỗ.', ['b', 3.5], { size: 62 });
  },
};
const after = (k, c, off = 0) => k.t > k.cue(c, off);

// ===== s17 — đời bố: bốn anh em · dòng cuối "Đỗ Thị Nguyệt, Ất Tỵ 1965" · gạch mực đỏ, rách giấy · không ngày mất, không ngày giỗ =====
export const s17 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { trangPhai(k, 0, k.cue('b'), { y: 300, z0: 1.05, z1: 1.15 }); quote(k, 'Bố, chú Hải, cô Hằng.', ['a', 1.5], { size: 62, until: 'b' }); return; }
    if (k.t < k.cue('c')) { trangPhai(k, 'b', k.cue('c') - k.cue('b'), { hl: 'nguyet', y: 520, z0: 1.15, z1: 1.3 }); quote(k, 'Đỗ Thị Nguyệt · Ất Tỵ, 1965', 'b', { color: AMBER, size: 62, until: 'c' }); return; }
    if (k.t < k.cue('d')) { trangPhai(k, 'c', k.cue('d') - k.cue('c'), { y: 540, z0: 1.4, z1: 1.7 }); quote(k, 'Gạch một nét mực đỏ. Rách cả giấy.', ['c', 0.5], { color: COLD, size: 62, until: 'd' }); return; }
    trangPhai(k, 'd', k.d - k.cue('d'), { y: 520, z0: 1.3, z1: 1.2 });
    quote(k, 'Không ngày mất. Không ngày giỗ.', 'd', { color: COLD, size: 66 });
  },
};

// ===== s18 — đứa trẻ mất ba ngày tuổi cũng có giỗ · cô Nguyệt không · người ta gạch tên người sống · cô bị cả họ xoá đi =====
export const s18 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      can(k, 0, k.cue('b'), () => { ban(k, '#2a1c14'); giaPha(k, 1180, 480, 1.28, { hl: 'gio' }); }, { z0: 1.1, z1: 1.25, x: 860, y: 620 });
      phu(k, 0.14);
      quote(k, 'Ba ngày tuổi, vẫn có ngày giỗ.', ['a', 2], { size: 62, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) { trangPhai(k, 'b', k.cue('c') - k.cue('b'), { y: 520, z0: 1.3, z1: 1.4 }); quote(k, 'Người ta không gạch tên người chết.', ['b', 1.5], { size: 60, until: 'c' }); return; }
    if (k.t < k.cue('d')) {
      can(k, 'c', k.cue('d') - k.cue('c'), () => mat(k, TOI, { bg: [[930, 520, 1.5], () => nha(k, { time: 'day' })], face: 'shock', a: 0.42, l: [{ x: 960, y: 300, r: 1000, warm: 0.5 }] }), { z0: 1, z1: 1.08, y: 420 });
      quote(k, 'Người ta gạch tên người sống.', 'c', { color: COLD, size: 66, until: 'd' });
      return;
    }
    trangPhai(k, 'd', k.d - k.cue('d'), { y: 520, z0: 1.15, z1: 1.0 });
    quote(k, 'Cô út của tôi chưa bao giờ chết.', 'd', { color: AMBER, size: 64 });
  },
};

// ===== s19 — quán nước đầu làng: "Con Nguyệt chửa hoang, ông mày đuổi đi từ năm tám bảy." · cả họ cúi mặt · xe khách về, trong đầu: Na =====
export const s19 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('q')) {
      chup(k, [[0, 1400, 600, 1.3], ['q', 1440, 580, 1.45]], () => { gocDa(k, { time: 'day' }); ch(k, DA.quan - 40, 900, 290, { ...BA_NUOC, view: 'side', action: 'sit', face: 'calm', arms: 'hold' }); ch(k, DA.quan - 260, 905, 315, { ...TOI, view: 'side', face: 'calm', arms: 'down', talk: 0.35 }); }, DUONG(0.25));
      tag(k, 'QUÁN NƯỚC ĐẦU LÀNG', 'a');
      return;
    }
    if (k.t < k.cue('b')) {
      can(k, 'q', k.cue('b') - k.cue('q'), () => mat(k, BA_NUOC, { bg: [[1430, 560, 1.5], () => gocDa(k, { time: 'day' })], face: 'blank', talk: 0.55, look: -0.3, a: 0.3, l: [{ x: 960, y: 200, r: 1500 }] }), { z0: 1, z1: 1.06, y: 420 });
      quote(k, 'Con Nguyệt chửa hoang. Ông mày đuổi đi từ năm tám bảy.', 'q', { color: COLD, size: 58, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) { chup(k, [[k.cue('b'), 900, 560, 1.0], ['c', 960, 580, 1.15]], () => gocDa(k, { time: 'dusk' }), DUONG(0.42, true)); quote(k, 'Năm ấy, cả họ phải cúi mặt.', ['b', 2], { size: 62, until: 'c' }); return; }
    chup(k, [[k.cue('c'), 960, 600, 1.15], ['end', 1000, 630, 1.3]], () => duongQue(k, { time: 'chieu' }), DUONG(0.36, true));
    quote(k, 'Trong đầu tôi chỉ có một cái tên: Na.', ['c', 3], { color: AMBER, size: 62 });
  },
};

// ===== s20 — CHƯƠNG 4: hộp bánh quy sắt của mẹ, cấm đụng · mẹ đi tiêm phòng, bà ra chợ, tôi mở tủ · dưới cuộn chỉ là xấp thư =====
export const s20 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      can(k, 0, k.cue('b'), () => { ban(k, '#4a3626'); hopBanh(k, 960, 500, 1.3, { mo: 0 }); }, { z0: 1, z1: 1.08, y: 500 });
      phu(k, 0.16);
      if (k.t < k.cue('a', 3)) chapter(k, 4, 'Cái hộp bánh quy');
      quote(k, 'Từ bé, tôi bị dặn không được đụng vào.', ['a', 3.2], { size: 60, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      const u = tien(k, ['b', 1.0], 1.6);
      can(k, 'b', k.cue('c') - k.cue('b'), () => {
        ban(k, '#4a3626'); hopBanh(k, 960, 500, 1.3, { mo: u * 0.9, lop: 'chi' });
        tayCan(k, 1800, 1000, lerp(1250, 1500, u), lerp(560, 480, u), { w: 64, skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.5, pose: 'grip', mirror: true, taper: 1.4 });
      }, { z0: 1, z1: 1.06, y: 500 });
      phu(k, 0.14);
      tag(k, 'NHÀ VẮNG', 'b');
      return;
    }
    can(k, 'c', k.d - k.cue('c'), () => { ban(k, '#4a3626'); hopBanh(k, 960, 500, 1.3, { mo: 1, lop: after(k, 'c', 2.6) ? 'thu' : 'chi' }); }, { z0: 1.05, z1: 1.18, y: 470 });
    phu(k, 0.14);
    quote(k, 'Một xấp thư buộc dây chun.', ['c', 2.8], { color: AMBER, size: 64 });
  },
};

// ===== s21 — thư gửi qua nhà máy, dấu bưu điện Biên Hoà, ký "Nguyệt" · lá mới nhất: "Em đừng đặt tên chị cho con…" · mẹ đọc rồi vẫn đặt =====
const THU1 = ['Hoà ơi,', 'Chị nghe tin em sắp sinh, chị mừng lắm.', 'Em đừng đặt tên chị cho con.', 'Cả họ không ai muốn gọi tên ấy đâu.', 'Chị không muốn con em', 'sinh ra đã bị ghét.', 'Chị vẫn khoẻ. Em đừng lo cho chị.'];
export const s21 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      can(k, 0, k.cue('b'), () => { ban(k, '#4a3626'); phongBi(k, 960, 480, 1.6); }, { z0: 1, z1: 1.1, x: 1100, y: 420 });
      phu(k, 0.12);
      quote(k, 'Biên Hoà, Đồng Nai. Người gửi: Nguyệt.', ['a', 2.5], { color: AMBER, size: 60, until: 'b' });
      return;
    }
    if (k.t < k.cue('c')) {
      const hl = k.t > k.cue('q') ? [2, 3, 4, 5] : [];
      can(k, 'b', k.cue('c') - k.cue('b'), () => { ban(k, '#4a3626'); thu(k, 1000, 520, 1.45, { dong: THU1, hl, ky: 'Nguyệt' }); }, { z0: 1, z1: 1.12, x: 960, y: 420 });
      phu(k, 0.12);
      tag(k, 'THÁNG HAI 2001', 'b');
      quote(k, 'Em đừng đặt tên chị cho con.', 'q', { color: COLD, size: 64, until: 'c' });
      return;
    }
    can(k, 'c', k.d - k.cue('c'), () => { ban(k); khaiSinh(k, 960, 500, 1.05, { hl: 1 }); }, { z0: 1.25, z1: 1.1, x: 900, y: 360 });
    phu(k, 0.12);
    quote(k, 'Mẹ đọc thư ấy. Rồi mẹ vẫn đặt.', ['c', 0.5], { size: 64 });
  },
};

// ===== s22 — cái áo len đỏ trẻ con (đứa bé trong giấc mơ) · giấy cầm đồ 8/1/1990: nhẫn cưới của mẹ · giấy báo tử: Đỗ Thị Na, 2 tuổi, 1 giờ 05 =====
export const s22 = {
  vx: 960,
  draw(k) {
    const m = mix(k, 'a', 'b', 0.62);
    if (k.t < m) {
      can(k, 0, m, () => { ban(k, '#4a3626'); hopBanh(k, 960, 500, 1.3, { mo: 1, lop: 'ao' }); }, { z0: 1, z1: 1.12, y: 500 });
      phu(k, 0.14);
      quote(k, 'Một cái áo len đỏ trẻ con.', ['a', 0.6], { color: AMBER, size: 64 });
      return;
    }
    if (k.t < k.cue('b')) {
      chup(k, [[m, 640, 520, 1.6], ['b', 660, 520, 1.75]], () => { hanhLang(k, { mua: true }); const c = ch(k, 690, HL.floor, 335, { ...CO, view: 'side', flip: true, face: 'sad', arms: 'hold' }); beNa(k, c.hand[0] - 6, c.hand[1] - 4, 0.9, { flip: true }); }, { a: 0.72, l: [HL_DEN()], vig: 0.62, cold: 0.9 });
      quote(k, 'Đúng cái áo trong giấc mơ năm tôi lên năm.', m, { size: 58 });
      return;
    }
    if (k.t < k.cue('c')) {
      can(k, 'b', k.cue('c') - k.cue('b'), () => { ban(k, '#4a3626'); aoLen(k, 760, 640, 1.6, { gap: true }); camDo(k, 1040, 420, 1.35, { hl: tien(k, ['b', 1.5], 1.2) }); }, { z0: 1, z1: 1.1, x: 1040, y: 420 });
      phu(k, 0.12);
      quote(k, 'Một nhẫn vàng, một chỉ. Nhẫn cưới của mẹ.', ['b', 4], { color: AMBER, size: 60, until: 'c' });
      return;
    }
    can(k, 'c', k.d - k.cue('c'), () => { ban(k, '#4a3626'); baoTu(k, 960, 500, 1.15, { hl: after(k, 'c', 4) ? 'gio' : after(k, 'c', 1.5) ? 'ten' : null }); }, { z0: 1, z1: 1.12, y: after(k, 'c', 4) ? 560 : 360 });
    phu(k, 0.12);
    if (k.t < k.cue('c', 6)) quote(k, 'Đỗ Thị Na. Hai tuổi.', ['c', 1.8], { color: COLD, size: 66 });
    else quote(k, 'Mất lúc 1 giờ 05 phút sáng.', ['c', 6.1], { color: COLD, size: 64 });
  },
};

// ===== s23 — họ Đỗ: Na mang họ nhà tôi · Na là con cô Nguyệt · mất lúc một giờ, đúng giờ em khóc, mười một năm sau =====
export const s23 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      can(k, 0, k.cue('b'), () => { ban(k, '#4a3626'); baoTu(k, 960, 500, 1.15, { hl: 'ho' }); }, { z0: 1.4, z1: 1.6, x: 900, y: 360 });
      phu(k, 0.12);
      quote(k, 'Họ Đỗ.', ['a', 0.6], { color: AMBER, size: 78 });
      return;
    }
    if (k.t < k.cue('c')) {
      can(k, 'b', k.cue('c') - k.cue('b'), () => mat(k, TOI, { bg: [[1400, 520, 1.5], () => trongPhong(k, { time: 'ngay', em: false })], face: 'shock', a: 0.4, l: [{ x: 700, y: 250, r: 1400 }] }), { z0: 1, z1: 1.08, y: 420 });
      quote(k, 'Na là con của cô Nguyệt.', 'b', { color: AMBER, size: 66 });
      return;
    }
    const m = mix(k, 'c', 'end', 0.45);
    if (k.t < m) { can(k, 'c', m - k.cue('c'), () => { ban(k, '#4a3626'); baoTu(k, 960, 500, 1.15, { hl: 'gio' }); }, { z0: 1.3, z1: 1.45, y: 560 }); phu(k, 0.12); quote(k, 'Một giờ sáng.', ['c', 0.6], { color: COLD, size: 72 }); return; }
    chup(k, [[m, 1050, 470, 1.25], ['end', 1120, 400, 1.6]], () => trongPhong(k, { time: 'dem', khoc: 1, a: dua(k, 0.03, 3) }), DEM(0.74));
    quote(k, 'Đúng giờ em tôi khóc, mười một năm sau.', m, { color: COLD, size: 62 });
  },
};
