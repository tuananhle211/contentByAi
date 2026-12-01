// Thử nhân vật + bối cảnh kênh Kỳ Án Phố Sương (22/11/2026).
import { nguoi, bust, LIGHT, KHUE, DANG, ONG_TU, KHANH, ME_HANH } from '/channel/pho-suong.js';
import { banHienTai, phoDoc, PHO, tiemDongHo, sanhNhaNghi, bietThu, rungThong, grade, taiHien, tag, quote, chuong, hoSo, theNghiPham, vatChung, bangAn, thuThach, khoanhKhac, fogBand, rain, clockFace } from '/channel/pho-suong-canh.js';

// nghi phạm mẫu
const BA_CHU = { body: 'oldW', skin: '#ecc9ab', eyes: '#3a2a22', hair: 'bun', hairColor: '#8d8780', layers: [{ type: 'aodai', color: '#4a2f4a', color2: '#c9a24a' }], bottom: { type: 'wide', color: '#e8e2d6' }, shoes: { type: 'loafers', color: '#2a2020' }, scarf: { color: '#7a6a5a' } };
const ONG_VINH = { body: 'man', skin: '#e2bd98', eyes: '#2e2420', hair: 'slick', hairColor: '#1b1718', mustache: true, layers: [{ type: 'shirt', color: '#efece4', tie: '#6a1f2a' }, { type: 'suit', color: '#2f3540', tie: '#6a1f2a' }], bottom: { type: 'slacks', color: '#2a2f38' }, shoes: { type: 'oxford', color: '#1a1416' } };
const CO_LAN = { body: 'woman', skin: '#f3d6be', eyes: '#4a2a22', hair: 'long', hairColor: '#2a1a18', layers: [{ type: 'knit', color: '#d9d2c2' }, { type: 'trench', color: '#b49a74' }], bottom: { type: 'skirt', color: '#3a3040', len: 0.45 }, legs: '#d8b8a0', shoes: { type: 'boots', color: '#3a2a22' }, scarf: { color: '#8a2f3a', color2: '#d9b45a' } };
const ANH_TUAN = { body: 'man', skin: '#dfb894', eyes: '#2e2420', hair: 'curtain', hairColor: '#241a16', glasses: 'square', layers: [{ type: 'tee', color: '#e9e4d8' }, { type: 'knit', color: '#3e5a4a', neck: 'v' }], bottom: { type: 'jeans', color: '#33405a' }, shoes: { type: 'sneakers', color: '#e8e2d6' } };

export default {
  meta: { title: 'thử Phố Sương', style: 'clean', camera: 0, transition: 'cut', minDuration: 0, scribble: false, gpu: true },
  scenes: [
    { dur: 3, draw(k) { // dàn nhân vật cố định
      sanhNhaNghi(k, {});
      const L = LIGHT.lamp;
      nguoi(k, 300, 1010, 640, { ...KHANH, turn: 0.35, pose: 'pocket', light: L });
      nguoi(k, 640, 1010, 610, { ...ME_HANH, turn: 0.25, pose: 'hold', face: 'smile', light: L });
      nguoi(k, 960, 1020, 470, { ...KHUE, turn: 0.15, pose: 'watch', face: 'calm', light: L });
      nguoi(k, 1240, 1020, 470, { ...DANG, turn: -0.3, pose: 'stand', face: 'grin', light: L });
      nguoi(k, 1600, 1010, 600, { ...ONG_TU, turn: -0.35, pose: 'behind', face: 'smile', light: L });
      grade(k, 'warm', [{ x: 1060, y: 220, r: 360 }]);
    } },
    { dur: 3, draw(k) { // cận mặt
      tiemDongHo(k, {});
      bust(k, 560, 560, 600, { ...KHUE, face: 'think', turn: 0.3, light: LIGHT.lampR });
      bust(k, 1420, 580, 600, { ...DANG, face: 'smile', turn: -0.35, light: LIGHT.lampR, talk: 0.6 });
      grade(k, 'warm', [{ x: 1240, y: 590, r: 380 }]);
    } },
    { dur: 3, draw(k) { banHienTai(k, { page: 'Hồ sơ số 01.\nĐồng hồ quả lắc không chạy bằng điện.', open: 1 }); grade(k, 'warm', [], { vig: 0.6 }); } },
    { dur: 3, draw(k) { // phố dốc hoàng hôn
      phoDoc(k, { time: 'dusk' });
      const x = 760 + k.t * 30;
      nguoi(k, x, 905, 300, { ...KHUE, turn: 0.45, walk: x / 9, pose: 'watch', light: LIGHT.dusk });
      nguoi(k, x - 190, 915, 300, { ...DANG, turn: 0.5, walk: x / 9 + 1.2, light: LIGHT.dusk, face: 'smile', talk: 0.6 });
      fogBand(k, 980, 0.25, '#c9d3d4', 7, 22);
      grade(k, 'dusk', PHO.lamps.map((l) => ({ x: l.x, y: l.y, r: 260 })));
      tag(k, 'ĐÀ LẠT · THÁNG 12, 1997');
    } },
    { dur: 3, draw(k) { // phố đêm mưa
      phoDoc(k, { time: 'rain', wet: true });
      nguoi(k, 980, 930, 520, { ...KHANH, turn: -0.3, pose: 'pocket', face: 'suspicious', light: { ...LIGHT.night, x: -0.8 } });
      rain(k, 0.4, { ground: 900 });
      grade(k, 'night', PHO.lamps.map((l) => ({ x: l.x, y: l.y, r: 260 })));
      quote(k, '“Cửa khoá trong. Chìa vẫn ở trên móc.”', 0);
    } },
    { dur: 3, draw(k) { // tiệm đồng hồ
      tiemDongHo(k, { time: 9.2 });
      nguoi(k, 1230, 1010, 560, { ...ONG_TU, turn: -0.35, pose: 'hold', face: 'smile', light: LIGHT.lampR });
      nguoi(k, 700, 1060, 470, { ...KHUE, turn: 0.4, pose: 'think', face: 'think', light: LIGHT.lampR });
      grade(k, 'warm', [{ x: 1240, y: 590, r: 380 }]);
    } },
    { dur: 3, draw(k) { // sảnh nhà nghỉ
      sanhNhaNghi(k, { keys: [1, 1, 0, 1, 1, 1, 1, 1, 1, 1] });
      nguoi(k, 1250, 1000, 600, { ...ME_HANH, turn: -0.25, pose: 'hold', face: 'nervous', light: LIGHT.lamp });
      nguoi(k, 640, 1040, 420, { ...KHUE, turn: 0.55, pose: 'point', face: 'determined', light: LIGHT.lamp });
      nguoi(k, 430, 1050, 410, { ...DANG, turn: 0.4, pose: 'stand', face: 'shock', light: LIGHT.lamp });
      grade(k, 'warm', [{ x: 1060, y: 220, r: 360 }]);
    } },
    { dur: 3, draw(k) { // phòng khách biệt thự + nghi phạm
      bietThu(k, { clock: 21.2 });
      nguoi(k, 360, 990, 560, { ...BA_CHU, turn: 0.35, pose: 'hold', face: 'sad', light: LIGHT.fire });
      nguoi(k, 820, 1000, 640, { ...ONG_VINH, turn: 0.2, pose: 'cross', face: 'angry', light: LIGHT.fire, talk: 0.7 });
      nguoi(k, 1150, 1000, 610, { ...CO_LAN, turn: -0.3, pose: 'cover', face: 'fear', light: LIGHT.fire });
      nguoi(k, 1430, 1010, 630, { ...ANH_TUAN, turn: -0.45, pose: 'pocket', face: 'suspicious', light: LIGHT.fire });
      grade(k, 'warm', [{ x: 560, y: 860, r: 420, color: 'rgba(255,150,70,0.4)' }]);
    } },
    { dur: 3, draw(k) { // rừng thông sương
      rungThong(k, { time: 'mist' });
      nguoi(k, 900, 960, 380, { ...KHUE, turn: 0.2, pose: 'watch', face: 'calm', light: LIGHT.day });
      grade(k, 'mist');
    } },
    { dur: 3, draw(k) { // bảng điều tra
      bangAn(k, [[400, 330, 900, 330, 1], [900, 330, 1450, 360, 1], [400, 330, 700, 760, 1]]);
      theNghiPham(k, 400, 370, 280, BA_CHU, 'Bà Chu', 'CHỦ BIỆT THỰ', ['Ở trên lầu lúc 21:00'], { rot: -0.03, face: 'sad', light: LIGHT.lamp });
      theNghiPham(k, 900, 370, 280, ONG_VINH, 'Ông Vinh', 'CON TRAI CẢ', ['Nợ 40 cây vàng'], { rot: 0.02, face: 'angry', circle: 1, light: LIGHT.lamp });
      theNghiPham(k, 1450, 400, 280, CO_LAN, 'Cô Lan', 'CON DÂU', ['Ra phố lúc 20:40'], { rot: -0.015, face: 'fear', cross: 1, light: LIGHT.lamp });
      vatChung(k, 700, 800, 300, 1, 'Đồng hồ dừng 9:12', (k, cx, cy, s) => clockFace(k.ctx, cx, cy, s * 0.6, 9.2, { rim: '#5a3a22' }));
      vatChung(k, 1180, 820, 300, 2, 'Chìa phòng 103', null, { rot: -0.04 });
      grade(k, 'warm', [], { vig: 0.5 });
    } },
    { dur: 3, draw(k) { thuThach(k, [[BA_CHU, 'Bà Chu'], [ONG_VINH, 'Ông Vinh'], [CO_LAN, 'Cô Lan'], [ANH_TUAN, 'Anh Tuấn']]); grade(k, 'cold', [], { vig: 0.4 }); } },
    { dur: 3, draw(k) { hoSo(k, 1, 'Chiếc Đồng Hồ Dừng Lúc 9 Giờ 12', 'Biệt thự số 9 đường Hoa Hồng · Đêm 20.12.1997', 1, 1); grade(k, 'warm', [], { vig: 0.5 }); } },
    { dur: 3, draw(k) { // tái hiện
      bietThu(k, { clock: 21.2, clockStopped: true, fire: 0.5 });
      nguoi(k, 900, 1000, 620, { ...ONG_VINH, turn: 0.6, pose: 'present', face: 'blank', light: LIGHT.fire });
      taiHien(k, 1);
      clockFace(k.ctx, 1640, 930 - 560 * 0.82, 560 * 0.24 * 0.36, 21.2, { rim: '#e2a53a' });
      grade(k, 'cold', [], { vig: 0.5 });
      quote(k, 'Đồng hồ không biết nói dối. Người lên dây cót nó thì có.', 0, { y: 990 });
    } },
    { dur: 3, draw(k) { // khoảnh khắc ra rồi
      const { ctx } = k; ctx.fillStyle = '#10181e'; ctx.fillRect(0, 0, k.W, k.H);
      khoanhKhac(k, 960, 520, 1);
      bust(k, 960, 470, 560, { ...KHUE, face: 'determined', turn: 0.15, glint: 0.8, light: { ...LIGHT.lamp, rim: '#ffd27a', rimA: 0.8 } });
      grade(k, 'warm', [], { vig: 0.6 });
      chuong(k, 3, 'Ai đã lên dây cót?');
    } },
  ],
};
