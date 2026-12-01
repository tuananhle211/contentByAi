// Kỳ Án Phố Sương — bộ dùng chung của kênh (id Studio `pho-suong`, tạo 22/11/2026).
// Trinh thám "ai là hung thủ" kể ngôi "tôi" (Đăng, người bạn kiêm người ghi chép) về các vụ án cô bạn thám tử Khuê giải ở Đà Lạt cuối thập niên 90.
// Nhân vật: channel/pho-suong-nhan-vat.js (nguoi, bust, LIGHT). File này: dàn nhân vật cố định + bảng màu + chữ.
export { nguoi, bust, LIGHT } from '/channel/pho-suong-nhan-vat.js';

// ---------- bảng màu kênh ----------
// Sương xanh lục lam (teal) cho nền, vàng mù tạt của áo mưa Khuê là màu nhấn duy nhất; đỏ son chỉ dùng cho manh mối.
export const PAL = {
  ink: '#14161d', paper: '#efe7d6', mist: '#9fb7bd', teal: '#2f5560', deep: '#0f1c24',
  amber: '#e2a53a', clue: '#c8433a', cold: '#a9c6d6', warm: '#ffcf8a',
};
export const FONT = { serif: '"Playfair Display"', mono: '"IBM Plex Mono"', sans: '"Be Vietnam Pro"' };

// ---------- DÀN NHÂN VẬT CỐ ĐỊNH (giữ nguyên mọi tập) ----------
// Khuê, 12 tuổi, lớp 7 — thám tử. Áo mưa vàng mù tạt dáng chữ A (khuy sừng), áo len cổ lọ màu kem đan thừng, váy xếp ly xanh than,
// tất dày, ủng cao su xanh rêu, tóc bob mái bằng, kẹp tóc đỏ. Luôn mang đồng hồ quả quýt bạc của ông ngoại (dây quấn cổ tay) + sổ bìa đỏ.
export const KHUE = {
  body: 'girl', skin: '#f6dcc8', eyes: '#5b3b2a', hair: 'bob', hairColor: '#1d1a22', hairClip: '#c8433a',
  layers: [{ type: 'sweater', color: '#efe5cf' }, { type: 'raincoat', color: '#e2a53a', toggle: '#6b4a33', openTop: 0.85 }],
  legs: '#2b2b38', bottom: { type: 'pleated', color: '#2c3550', len: 0.3 }, shoes: { type: 'rainboots', color: '#34503f' }, hold: 'watch', phase: 0.3,
};
// Đăng, 12 tuổi — "tôi" (người kể khi đã lớn). Áo khoác bò bạc màu của anh trai (rộng thùng thình) ngoài áo hoodie đỏ gạch, quần túi hộp be,
// giày vải trắng, tóc bù xù. Hay nói, nhát ma nhưng tốt bụng, để ý cảm xúc người khác.
export const DANG = {
  body: 'kid', skin: '#efcca9', eyes: '#4a3022', hair: 'messy', hairColor: '#231c1c',
  layers: [{ type: 'hoodie', color: '#a9443a' }, { type: 'denim', color: '#5f7ea3', open: 1 }],
  bottom: { type: 'cargo', color: '#b7a481' }, shoes: { type: 'sneakers', color: '#ece7dc' }, phase: 1.7,
};
// Ông Tư (ông ngoại Khuê), 68 tuổi — thợ sửa đồng hồ, tiệm "Đồng Hồ Tư Hoà" ở chợ Đà Lạt. Áo len cardigan xám, gi-lê nâu, sơ mi trắng,
// kính tròn gọng vàng, ria mép bạc. Câu quen: "Cái gì cũng để lại dấu, kể cả thời gian."
export const ONG_TU = {
  body: 'old', skin: '#e9c6a8', eyes: '#4a3a30', hair: 'old', hairColor: '#d9d6d0', mustache: true, beardColor: '#d4d0ca', glasses: 'round', glassesColor: '#a8823e',
  layers: [{ type: 'vest', color: '#6b4a36', buttons: 4 }, { type: 'cardigan', color: '#7b7d86' }],
  bottom: { type: 'slacks', color: '#3c3a42' }, shoes: { type: 'loafers', color: '#4a3226' }, phase: 2.6,
};
// Anh Khánh, 25 tuổi — anh trai Đăng, trinh sát công an thành phố (mặc thường phục). Áo da nâu, sơ mi trắng, quần bò.
// Thật thà, chăm, hay kể chuyện vụ án trong bữa cơm — đó là cách hai đứa nhỏ biết chuyện.
export const KHANH = {
  body: 'man', skin: '#e7c3a1', eyes: '#3a2a22', hair: 'short', hairColor: '#17131a',
  layers: [{ type: 'shirt', color: '#ebe8e1' }, { type: 'leather', color: '#6a4128' }],
  bottom: { type: 'jeans', color: '#2f3d58' }, shoes: { type: 'oxford', color: '#2a201c' }, phase: 3.4,
};
// Cô Hạnh, 46 tuổi — mẹ Đăng, chủ "Nhà nghỉ Đồi Thông". Cardigan len gạch, áo blouse kem, tóc búi kẹp càng cua. Thực tế, ấm áp.
export const ME_HANH = {
  body: 'woman', skin: '#f0cdb1', eyes: '#4a3226', hair: 'clip', hairColor: '#2a1f1d', clipColor: '#7a2e2e',
  layers: [{ type: 'blouse', color: '#e8d8c4' }, { type: 'cardigan', color: '#a65a3e' }],
  bottom: { type: 'slacks', color: '#3b3542' }, shoes: { type: 'loafers', color: '#5a3a2a' }, phase: 4.1,
};
export const CAST = { KHUE, DANG, ONG_TU, KHANH, ME_HANH };
