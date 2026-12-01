// Kỳ Án Phố Sương — Hồ sơ số 01: Mất Điện 8 Phút, Chiếc Đồng Hồ Vàng Biến Mất (22/11/2026).
// Kịch bản + Sổ dữ kiện + bảng manh mối: kich-ban.md. Logic gốc: channel/pho-suong-series.md §5.
// Luật sòng phẳng: mọi manh mối của lời giải (dây cót, 9:12, sáp đỏ, nến trắng/đỏ, đốm nến đỏ chị Hoa thấy, 9:08 ở bàn thờ,
// ngón tay dính sáp, khám người) đều hiện trên màn hình TRƯỚC cảnh Thử thách (cảnh 29).
import * as thumbs from '/videos/145-dong-ho-dung-luc-9-gio-12/thumbs.js';
import { nguoi, bust, LIGHT, KHUE, DANG, ONG_TU, KHANH, ME_HANH, PAL, FONT } from '/channel/pho-suong.js';
import {
  phoDoc, PHO, tiemDongHo, sanhNhaNghi, bietThu, BIETTHU, grade, taiHien, tag, quote, chuong, hoSo, theNghiPham, vatChung, bangAn, thuThach,
  khoanhKhac, fogBand, rain, clockFace, grandClock, banHienTai, nextScene, subScene, nen, dongHoVang, banTho, BANTHO, phongAn, banAn, PHONGAN,
  bietThuNgoai, BTNGOAI, thanDongHo, bienNhan,
} from '/channel/pho-suong-canh.js';

// ---------- nghi phạm & người trong nhà (chỉ tập này) ----------
const BA_CHU = { body: 'oldW', skin: '#ecc9ab', eyes: '#3a2a22', hair: 'bun', hairColor: '#9a948c', layers: [{ type: 'aodai', color: '#4a2a4e', color2: '#c9a24a' }], bottom: { type: 'wide', color: '#e8e2d6' }, shoes: { type: 'loafers', color: '#2a2020' }, scarf: { color: '#8a7a6a' }, phase: 5.1 };
const VINH = { body: 'man', skin: '#e2bd98', eyes: '#2e2420', hair: 'slick', hairColor: '#1b1718', mustache: true, layers: [{ type: 'shirt', color: '#efece4', tie: '#6a1f2a' }, { type: 'suit', color: '#2f3540', tie: '#6a1f2a' }], bottom: { type: 'slacks', color: '#2a2f38' }, shoes: { type: 'oxford', color: '#1a1416' }, phase: 6.2 };
const LAN = { body: 'woman', skin: '#f3d6be', eyes: '#4a2a22', hair: 'long', hairColor: '#2a1a18', layers: [{ type: 'knit', color: '#d9d2c2' }, { type: 'trench', color: '#b49a74' }], bottom: { type: 'skirt', color: '#3a3040', len: 0.45 }, legs: '#d8b8a0', shoes: { type: 'boots', color: '#3a2a22' }, scarf: { color: '#9a2f36', color2: '#d9b45a' }, phase: 7.3 };
const TUAN = { body: 'man', skin: '#dfb894', eyes: '#2e2420', hair: 'curtain', hairColor: '#241a16', glasses: 'square', layers: [{ type: 'tee', color: '#e9e4d8' }, { type: 'knit', color: '#3e5a4a', neck: 'v' }], bottom: { type: 'jeans', color: '#33405a' }, shoes: { type: 'sneakers', color: '#e8e2d6' }, phase: 8.4 };
const HOA = { body: 'woman', skin: '#e2b48e', eyes: '#3a2620', hair: 'pony', hairColor: '#1e1614', layers: [{ type: 'blouse', color: '#c9b8a0' }, { type: 'apron', color: '#5e6e7e' }], bottom: { type: 'slacks', color: '#3a3a42' }, shoes: { type: 'loafers', color: '#4a3a2e' }, phase: 9.5 };
const ONG_CHU = { body: 'old', skin: '#e6c0a0', eyes: '#3a2a22', hair: 'bald', hairColor: '#d0ccc4', glasses: 'round', glassesColor: '#7a6a5a', mustache: true, beardColor: '#d8d4ce', layers: [{ type: 'shirt', color: '#f0ece2' }, { type: 'cardigan', color: '#5a5048' }], bottom: { type: 'slacks', color: '#3a3836' }, shoes: { type: 'loafers', color: '#3a2a22' }, phase: 1.1 };

// ---------- tiện ích ----------
function glow(ctx, x, y, r, color) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
const after = (k, c, off = 0) => k.t > k.cue(c, off);
const before = (k, c, off = 0) => k.t < k.cue(c, off);
const black = (k, c = '#07090c') => { k.ctx.fillStyle = c; k.ctx.fillRect(-200, -200, k.W + 400, k.H + 400); };
const zoom = (k, cx, cy, s, fn) => k.group({ x: cx, y: cy, s }, () => k.group({ x: -cx, y: -cy }, fn));
const push = (sc) => ({ ...sc, draw(k) { const s = 1 + 0.045 * Math.min(1, k.t / Math.max(1, k.d)); k.group({ x: k.W / 2, y: k.H / 2, s }, () => k.group({ x: -k.W / 2, y: -k.H / 2 }, () => sc.draw(k))); } });
const L = LIGHT;
const FLOOR = 1000;
const CHAND = { x: 1500, y: 150, r: 320 };
const photoChu = (k, cx, cy, s) => bust(k, cx, cy, s, { ...ONG_CHU, face: 'smile', turn: 0.1, light: L.day });
// Phòng khách sáng đèn. clock = giờ (vd 21 + 8/60). fn vẽ người.
function phong(k, o = {}, fn) {
  bietThu(k, { clock: o.clock ?? 20.8, clockStopped: o.stopped, fire: 0 });
  banTho(k, BANTHO.x, BANTHO.y, { watch: o.watch ?? true, empty: o.watch === false, lit: o.lit ?? [1, 1], photo: photoChu });
  if (fn) fn();
  grade(k, 'warm', [CHAND, ...(o.lights ?? [])]);
}
// Phòng khách lúc mất điện: chỉ còn ánh nến.
function toi(k, o = {}, fn) {
  bietThu(k, { clock: o.clock ?? 21.17, clockStopped: o.stopped, fire: 0, chandelier: false });
  const fl = banTho(k, BANTHO.x, BANTHO.y, { watch: o.watch ?? false, empty: true, lit: o.lit ?? [1, 0], smoke: true, photo: photoChu });
  if (fn) fn();
  k.darkness(o.a ?? 0.9, [...fl.filter((_, i) => (o.lit ?? [1, 0])[i]).map((f) => ({ x: f.x, y: f.y, r: 360, flicker: 1, warm: 1 })), ...(o.lights ?? [])], 'rgb(4,6,10)');
  grade(k, 'night', [], { vig: 0.7 });
}
// Gian ăn có bàn che nửa người dưới.
function an(k, o = {}, fn) { phongAn(k, { dark: o.dark }); if (fn) fn(); banAn(k, { food: o.food, items: o.items }); if (o.dark) k.darkness(0.9, o.lights ?? [], 'rgb(4,6,10)'); grade(k, o.dark ? 'night' : 'warm', o.dark ? [] : [{ x: 960, y: 240, r: 360 }], { vig: o.dark ? 0.7 : 0.55 }); }
// Cận mặt trên nền phòng phóng to, mờ tối.
function mat(k, P, o = {}) {
  const bg = o.bg ?? 'phong';
  zoom(k, o.fx ?? 960, o.fy ?? 520, 1.7, () => { if (bg === 'phong') { bietThu(k, { clock: 21, fire: 0 }); banTho(k, BANTHO.x, BANTHO.y, { watch: o.watch ?? false, empty: true, photo: photoChu }); } else if (bg === 'an') phongAn(k, {}); else if (bg === 'tiem') tiemDongHo(k, {}); else if (bg === 'pho') phoDoc(k, { time: 'night' }); });
  k.ctx.fillStyle = 'rgba(8,10,14,0.45)'; k.ctx.fillRect(-100, -100, k.W + 200, k.H + 200);
  bust(k, o.x ?? 960, o.y ?? 470, o.s ?? 470, { ...P, pose: o.pose ?? 'stand', face: o.face ?? 'calm', turn: o.turn ?? 0.25, talk: o.talk ?? 0, tears: o.tears, look: o.look, lookY: o.lookY, tilt: o.tilt, glint: o.glint, light: o.light ?? L.lamp });
  if (o.dark) k.darkness(o.dark, o.lights ?? [{ x: o.x ?? 960, y: (o.y ?? 470) + 120, r: 520, flicker: 1, warm: 1 }], 'rgb(4,6,10)');
  grade(k, o.dark ? 'night' : 'warm', [], { vig: 0.65 });
}
// Bàn tay to (cận): dốc đồ trong túi / ngón cái dính sáp.
function banTay(k, x, y, s, o = {}) {
  const { ctx } = k, sk = o.skin ?? '#dfb894';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = o.sleeve ?? '#3e5a4a'; ctx.beginPath(); ctx.roundRect(-150, 40, 300, 260, 60); ctx.fill();
  ctx.fillStyle = sk; ctx.strokeStyle = '#8a5a40'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-110, -110, 220, 190, 70); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(-100 + i * 52, -200 - (i === 1 || i === 2 ? 20 : 0), 46, 130, 22); ctx.fill(); ctx.stroke(); }
  ctx.save(); ctx.translate(-120, -40); ctx.rotate(-0.7); ctx.beginPath(); ctx.roundRect(-26, -110, 52, 130, 24); ctx.fill(); ctx.stroke();
  if (o.wax) { ctx.fillStyle = '#b3262a'; ctx.beginPath(); ctx.ellipse(0, -80, 18, 13, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,190,190,0.5)'; ctx.beginPath(); ctx.ellipse(-5, -84, 6, 3, 0.4, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  ctx.restore();
}
// Mặt bàn với đồ trong túi đổ ra.
function doTrongTui(k, y, set = 'hoa') {
  const { ctx } = k;
  const item = (x, yy, fn) => { ctx.save(); ctx.translate(x, yy); fn(); ctx.restore(); };
  if (set === 'hoa' || set === 'all') {
    item(560, y + 70, () => { ctx.fillStyle = '#2a2224'; ctx.fillRect(-60, -6, 120, 12); for (let i = 0; i < 14; i++) ctx.fillRect(-56 + i * 8, -18, 3, 14); });
    item(760, y + 80, () => { ctx.fillStyle = '#e8e0d8'; ctx.beginPath(); ctx.moveTo(-50, -20); ctx.lineTo(50, -26); ctx.lineTo(56, 24); ctx.lineTo(-44, 28); ctx.fill(); ctx.strokeStyle = '#c84a4a'; ctx.lineWidth = 3; ctx.strokeRect(-36, -12, 76, 32); });
    item(980, y + 70, () => { ctx.fillStyle = '#7a9a7a'; ctx.fillRect(-46, -18, 92, 40); ctx.fillStyle = '#c8a4c0'; ctx.fillRect(-30, -24, 92, 40); });
    item(1200, y + 76, () => { ctx.fillStyle = '#efe8da'; ctx.fillRect(-46, -40, 92, 74); ctx.fillStyle = '#8a9aa0'; ctx.fillRect(-38, -32, 76, 52); ctx.fillStyle = '#e8c0a0'; ctx.beginPath(); ctx.arc(-14, -10, 9, 0, Math.PI * 2); ctx.arc(14, -6, 8, 0, Math.PI * 2); ctx.fill(); });
  }
  if (set === 'all') {
    item(420, y + 110, () => { ctx.fillStyle = '#4a2a1c'; ctx.beginPath(); ctx.roundRect(-50, -28, 100, 56, 8); ctx.fill(); });
    item(1380, y + 100, () => { ctx.fillStyle = '#c9a24a'; for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(-0.5 + i * 0.3); ctx.fillRect(-4, -40, 8, 40); ctx.restore(); } ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); });
    item(1560, y + 60, () => { ctx.fillStyle = '#b0302a'; ctx.beginPath(); ctx.roundRect(-16, -30, 32, 60, 6); ctx.fill(); ctx.fillStyle = '#c8c8d0'; ctx.fillRect(-16, -38, 32, 12); });
  }
}
// Mẩu thuốc lá dưới lan can hiên.
function mauThuoc(k, n = 3) { const { ctx } = k; black(k, '#1a1c1e'); ctx.fillStyle = '#4a4a46'; for (let i = 0; i < 9; i++) ctx.fillRect(i * 230, 0, 220, 1080); ctx.fillStyle = 'rgba(0,0,0,0.3)'; for (let i = 0; i < 9; i++) ctx.fillRect(i * 230 + 220, 0, 10, 1080); for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(720 + i * 230, 600 + (i % 2) * 90); ctx.rotate(-0.4 + i * 0.5); ctx.fillStyle = '#efe8da'; ctx.fillRect(-60, -12, 80, 24); ctx.fillStyle = '#d0a060'; ctx.fillRect(20, -12, 50, 24); ctx.fillStyle = '#2a2420'; ctx.fillRect(-66, -12, 8, 24); ctx.restore(); } }
// Gót bốt dính đất đỏ + vai áo đọng sương.
function gotGiay(k, o = {}) {
  const { ctx } = k; black(k, '#6a5444'); ctx.fillStyle = '#8a6a50'; ctx.fillRect(0, 760, 1920, 320); glow(ctx, 760, 520, 700, 'rgba(255,220,170,0.35)');
  ctx.save(); ctx.translate(960, 760); ctx.fillStyle = '#3a2a22'; ctx.beginPath(); ctx.moveTo(-360, -20); ctx.quadraticCurveTo(-380, -420, -250, -460); ctx.lineTo(-60, -460); ctx.lineTo(-40, -150); ctx.quadraticCurveTo(200, -150, 360, -40); ctx.lineTo(380, 0); ctx.lineTo(-360, 0); ctx.fill();
  ctx.fillStyle = '#1a120e'; ctx.fillRect(-360, -10, 140, 10); ctx.fillRect(-370, -30, 120, 30); ctx.strokeStyle = '#5a4234'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#9a3a22'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.ellipse(-330 + (i % 6) * 22, -20 - Math.floor(i / 6) * 20, 18, 10, 0.3 * i, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.ellipse(-200, -330, 30, 90, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function vaiAo(k) {
  const { ctx } = k; black(k, '#20262a');
  ctx.fillStyle = '#b49a74'; ctx.beginPath(); ctx.moveTo(200, 1100); ctx.quadraticCurveTo(300, 380, 900, 320); ctx.quadraticCurveTo(1500, 300, 1760, 1100); ctx.fill();
  ctx.fillStyle = '#9a2f36'; ctx.beginPath(); ctx.moveTo(760, 330); ctx.quadraticCurveTo(960, 420, 1180, 330); ctx.lineTo(1160, 520); ctx.quadraticCurveTo(960, 600, 780, 520); ctx.fill();
  for (let i = 0; i < 70; i++) { const x = 300 + k.rand(i) * 1300, y = 360 + k.rand(i + 99) * 320; ctx.fillStyle = 'rgba(230,240,250,0.75)'; ctx.beginPath(); ctx.arc(x, y + Math.abs(x - 960) * 0.25, 3 + k.rand(i + 7) * 5, 0, Math.PI * 2); ctx.fill(); }
}
// Tiệm cầm đồ ở đầu dốc, đêm cúp điện, đèn dầu.
function tiemCamDo(k, fn) {
  phoDoc(k, { time: 'night', lamps: false });
  const { ctx } = k; ctx.fillStyle = '#2a2420'; ctx.fillRect(1180, 520, 460, 380); ctx.fillStyle = '#3a1e16'; ctx.beginPath(); ctx.moveTo(1150, 530); ctx.lineTo(1670, 530); ctx.lineTo(1620, 470); ctx.lineTo(1200, 470); ctx.fill();
  ctx.fillStyle = '#c8a050'; ctx.fillRect(1250, 590, 320, 200); ctx.fillStyle = '#efe0b0'; ctx.fillRect(1240, 480, 340, 50);
  k.text('CẦM ĐỒ · MUA BÁN VÀNG', 1410, 506, { size: 26, font: FONT.mono, weight: 500, color: '#5a1e16' });
  if (fn) fn();
  nen(k, 1410, 760, 0.6, 'white', 1, { holder: false });
  k.darkness(0.86, [{ x: 1410, y: 680, r: 420, warm: 1, flicker: 1 }, { x: 600, y: 700, r: 300 }], 'rgb(4,6,10)');
  fogBand(k, 820, 0.3, '#5f7782', 5, 12);
  grade(k, 'night');
}

const video = {
  meta: {
    title: 'Ai Là Hung Thủ? | Mất Điện 8 Phút, Chiếc Đồng Hồ Vàng Biến Mất',
    description: `Người ta bảo đồng hồ không biết nói dối. Nhưng đêm giỗ ông Chu, chiếc đồng hồ quả lắc trong biệt thự số 9 dừng đúng 9 giờ 12 phút, giữa lúc cả dốc mất điện, và chiếc đồng hồ vàng trên bàn thờ biến mất.

Bốn người trong nhà, bốn lời khai, hai người nói dối. Mọi manh mối đều nằm trong truyện: bạn có đoán ra hung thủ trước Khuê, cô bé 12 tuổi mặc áo mưa vàng, không? Hãy để lại đáp án trong phần bình luận ở cảnh "Thử thách cho bạn".

Hồ sơ số 01 của Kỳ Án Phố Sương: truyện trinh thám hoạt hình, Đà Lạt năm 1997.`,
    footer: `📖 Truyện trinh thám hư cấu. Mọi nhân vật, địa điểm, sự việc đều không có thật.
🕰️ Kỳ Án Phố Sương: mỗi tập một vụ án, mọi manh mối đều ở trong truyện.`,
    links: [['🔔 Đăng ký để mở hồ sơ tiếp theo', 'https://www.youtube.com/@kyanphosuong?sub_confirmation=1']],
    tags: ['ai là hung thủ', 'truyện trinh thám', 'truyện trinh thám hoạt hình', 'đoán ai là hung thủ', 'phá án', 'thám tử nhí', 'giải đố thám tử', 'vụ án bí ẩn', 'truyện trinh thám việt nam', 'kỳ án phố sương', 'đồng hồ quả lắc', 'đà lạt'],
    hashtags: ['truyentrinhtham', 'aialahungthu', 'kyanphosuong'],
    gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.4, tail: 0.8, pause: 0.35,
    transition: 'fade', sfxTransitions: false, camera: 0.03, scribble: false,
    sfxVolume: 0.5, paper: '#0b0f13', privacy: 'private',
  },
  thumbnail: thumbs.a,

  scenes: [
    // ===== MỞ ĐẦU =====
    {
      say: '{a}Người ta bảo, đồng hồ không biết nói dối. {b}Nhưng có một đêm, chiếc đồng hồ quả lắc trong một căn biệt thự trên dốc đã nói dối, đúng một lần. {c}Kim của nó dừng ở chín giờ mười hai phút. Và cả nhà đều tin nó.',
      sfx: [['tick', 0.3, 0.5], ['tick', 1.3, 0.5], ['tick', 2.3, 0.5], ['tick', 3.3, 0.5], ['stinger', 'c', 0.35]],
      draw(k) {
        const { ctx } = k;
        if (before(k, 'b')) { black(k, '#0c0a08'); clockFace(ctx, 960, 520, 330, 9 + (k.t % 60) / 3600, { rim: '#8a6a3a', sec: k.t % 60 }); grade(k, 'warm', [], { vig: 0.8 }); quote(k, 'Đồng hồ không biết nói dối.', 'a', { color: PAL.amber, size: 62 }); return; }
        if (before(k, 'c')) { toi(k, { clock: 21.18, lit: [1, 1], watch: true, a: 0.86, lights: [{ x: 1640, y: 560, r: 300 }] }); return; }
        black(k, '#0c0a08'); clockFace(ctx, 960, 520, 330, 9.2, { rim: '#8a6a3a', sec: 41 }); grade(k, 'cold', [], { vig: 0.8 }); quote(k, '9 giờ 12 phút.', 'c', { color: PAL.amber, size: 70 });
      },
    },
    {
      say: '{a}Đêm ấy, cả con dốc mất điện đúng tám phút. Trong căn biệt thự có chín người. {b}Khi đèn sáng lại, chiếc đồng hồ vàng đặt trên bàn thờ đã biến mất. {c}Người ta khám túi từng người một. Không ai giữ nó. {d}Người tìm ra nó là một cô bé mười hai tuổi, mặc áo mưa vàng.',
      sfx: [['whoosh', 'b', 0.3], ['heartbeat', 'c', 0.3]],
      draw(k) {
        if (before(k, 'b')) { bietThuNgoai(k, { dark: k.t > 1.2 }); grade(k, 'night'); quote(k, 'Tám phút mất điện. Chín người.', 'a', { size: 58 }); return; }
        if (before(k, 'c')) { zoom(k, BANTHO.x, 640, 1.9, () => phong(k, { watch: false })); quote(k, 'Chiếc đồng hồ vàng biến mất.', 'b', { color: PAL.amber, size: 58 }); return; }
        if (before(k, 'd')) { an(k, { food: false, items: (k, y) => doTrongTui(k, y, 'all') }, () => {}); return; }
        toi(k, { lights: [{ x: 960, y: 520, r: 420, flicker: 1, warm: 1 }] }, () => { nguoi(k, 960, FLOOR + 40, 520, { ...KHUE, turn: 0.2, pose: 'watch', face: 'determined', light: L.lamp }); nen(k, 1040, 760, 0.7, 'white', 1); });
      },
    },
    {
      say: '{a}Tôi tên là Đăng. Năm ấy tôi cũng mười hai tuổi, và tôi đứng ngay trong căn nhà đó. {b}Cuốn sổ bìa đỏ này là của cô bé ấy. Trang đầu tiên ghi: hồ sơ số một. {c}Đây là Kỳ Án Phố Sương. Mọi manh mối của vụ án đều nằm trong câu chuyện. Nếu bạn muốn thử đoán ra trước cô ấy, hãy để ý từng chi tiết nhỏ, {d}và bấm đăng ký để mở những hồ sơ tiếp theo.',
      sfx: [['scratch', 'b', 0.2]],
      draw(k) {
        if (before(k, 'c')) { banHienTai(k, { open: k.at('b', 1.2), page: after(k, 'b', 1) ? 'Hồ sơ số 01.\nĐồng hồ quả lắc\nnhà bà Chu.' : null, pageP: k.at(k.cue('b', 1), 1) }); grade(k, 'warm', [], { vig: 0.6 }); return; }
        hoSo(k, 1, 'Mất Điện 8 Phút', 'Chiếc đồng hồ vàng trên bàn thờ ông Chu', k.at('c', 1.2), 0);
        grade(k, 'warm', [], { vig: 0.5 });
        if (after(k, 'd')) k.text('KỲ ÁN PHỐ SƯƠNG', k.W / 2, 980, { size: 40, font: FONT.serif, weight: 800, color: PAL.amber, fx: 'fade', p: k.at('d', 0.8) });
      },
    },

    // ===== CHƯƠNG 1 =====
    {
      chapter: 'Chiếc đồng hồ vàng trên bàn thờ',
      say: '{a}Đà Lạt, tháng Chạp năm 1997. Mùa ấy sương xuống từ bốn giờ chiều, đến tối thì đèn đường chỉ còn là những quầng vàng nhoè. {b}Nhà tôi mở một nhà nghỉ nhỏ lưng chừng dốc, tên là Đồi Thông. Ngoài cho thuê phòng, mẹ tôi còn nhận nấu cỗ cho mấy nhà quanh đấy. {c}Anh trai tôi, anh Khánh, làm trinh sát ở công an thành phố. Bữa cơm nào anh cũng kể chuyện vụ án, và bữa nào mẹ tôi cũng bảo anh thôi đi.',
      sfx: [['wind', 'a', 0.15]],
      draw(k) {
        if (before(k, 'b')) { phoDoc(k, { time: 'dusk' }); fogBand(k, 980, 0.25, '#c9d3d4', 7, 22); grade(k, 'dusk', PHO.lamps.map((l) => ({ x: l.x, y: l.y, r: 260 }))); chuong(k, 1, 'Chiếc đồng hồ vàng trên bàn thờ'); tag(k, 'ĐÀ LẠT · THÁNG 12, 1997', 1); return; }
        sanhNhaNghi(k, {});
        nguoi(k, 1250, 1000, 600, { ...ME_HANH, turn: -0.3, pose: after(k, 'c') ? 'hips' : 'hold', face: after(k, 'c', 3) ? 'angry' : 'smile', talk: after(k, 'c', 3) ? 0.5 : 0, light: L.lamp });
        if (after(k, 'c')) nguoi(k, 700, 1010, 640, { ...KHANH, turn: 0.35, pose: 'present', face: 'grin', talk: 0.8, light: L.lamp });
        else nguoi(k, 700, 1030, 450, { ...DANG, turn: 0.35, face: 'smile', light: L.lamp });
        grade(k, 'warm', [{ x: 1060, y: 220, r: 360 }]);
        tag(k, 'NHÀ NGHỈ ĐỒI THÔNG', 'b');
      },
    },
    {
      say: '{a}Cuối dốc là tiệm Đồng Hồ Tư Hoà. Trên tiệm là nhà Khuê. Khuê ở với ông ngoại, ông Tư, một ông thợ đồng hồ tóc bạc, đeo kính gọng vàng. {b}Khuê bằng tuổi tôi, học cùng lớp. Mùa nào cũng vậy, nó mặc cái áo mưa vàng, đi đôi ủng xanh, và quấn ở cổ tay một chiếc đồng hồ quả quýt bằng bạc của ông ngoại. {c}Khuê ít nói. Gặp ai, nó nhìn tay người ta trước, rồi nhìn giày, rồi mới nhìn mặt.',
      sfx: [['tick', 1, 0.3], ['tick', 2, 0.3], ['tick', 3, 0.3]],
      draw(k) {
        if (before(k, 'b')) { tiemDongHo(k, {}); nguoi(k, 1230, 1010, 560, { ...ONG_TU, turn: -0.35, pose: 'hold', face: 'smile', light: L.lampR }); nguoi(k, 760, 1060, 470, { ...KHUE, turn: 0.4, pose: 'watch', face: 'calm', light: L.lampR }); grade(k, 'warm', [{ x: 1240, y: 590, r: 380 }]); tag(k, 'TIỆM ĐỒNG HỒ TƯ HOÀ', 'a'); return; }
        if (before(k, 'c')) { mat(k, KHUE, { bg: 'tiem', face: 'calm', turn: 0.3, light: L.lampR, s: 430, y: 420 }); return; }
        mat(k, KHUE, { bg: 'tiem', face: 'think', turn: 0.15, look: after(k, 'c', 2) ? 0.4 : -0.3, lookY: 0.6, light: L.lampR, s: 520, y: 470 });
      },
    },
    {
      say: '{a}Chiều thứ Bảy, hai mươi tháng Mười Hai, bà Chu ở biệt thự số chín mời ông Tư sang dự giỗ đầu ông Chu. {b}Ông Tư với ông Chu là chỗ quen từ hồi còn ở Huế. Suốt ba mươi năm, chính ông Tư là người lau dầu cho chiếc đồng hồ quả lắc trong phòng khách nhà ấy. {c}Mẹ tôi nhận nấu cỗ. Tôi theo để bưng mâm. Khuê theo ông ngoại.',
      draw(k) {
        phoDoc(k, { time: 'dusk' });
        const x = 520 + k.t * 26;
        nguoi(k, x + 260, 915, 330, { ...ONG_TU, turn: 0.5, walk: x / 9, light: L.dusk });
        nguoi(k, x + 120, 920, 270, { ...KHUE, turn: 0.5, walk: x / 9 + 1.3, pose: 'watch', light: L.dusk });
        nguoi(k, x - 40, 920, 330, { ...ME_HANH, turn: 0.5, walk: x / 9 + 0.6, pose: 'hold', light: L.dusk });
        nguoi(k, x - 180, 925, 270, { ...DANG, turn: 0.5, walk: x / 9 + 2.1, pose: 'hold', face: 'smile', light: L.dusk });
        fogBand(k, 990, 0.22, '#c9d3d4', 7, 22);
        grade(k, 'dusk', PHO.lamps.map((l) => ({ x: l.x, y: l.y, r: 260 })));
        tag(k, 'THỨ BẢY · 20.12.1997', 'a');
      },
    },
    {
      say: '{a}Biệt thự số chín nằm trên đỉnh dốc Hoa Hồng: tường vàng, mái ngói đỏ, có ống khói và một hàng rào sắt. {b}Bà Chu ra tận cổng đón. Bà bảy mươi hai tuổi, mặc áo dài nhung tím, khoác khăn len, tóc búi gọn. Bà nắm tay ông Tư rất lâu, không nói gì.',
      sfx: [['creak', 'b', 0.25]],
      draw(k) {
        bietThuNgoai(k, { time: 'dusk' });
        if (after(k, 'b')) { nguoi(k, 1060, BTNGOAI.duong, 560, { ...BA_CHU, turn: -0.4, pose: 'hold', face: 'sad', light: L.lampR }); nguoi(k, 860, BTNGOAI.duong, 560, { ...ONG_TU, turn: 0.4, pose: 'hold', face: 'sad', light: L.lampR }); nguoi(k, 600, BTNGOAI.duong + 20, 440, { ...KHUE, turn: 0.4, pose: 'watch', light: L.lampR }); }
        grade(k, 'dusk', [{ x: BTNGOAI.lamp.x, y: BTNGOAI.lamp.y, r: 260 }]);
        tag(k, 'BIỆT THỰ SỐ 9 · DỐC HOA HỒNG', 'a');
      },
    },
    {
      say: '{a}Việc đầu tiên ông Tư làm khi bước vào phòng khách là đến bên chiếc đồng hồ quả lắc. Nó cao hơn người lớn, gỗ gụ sẫm, quả lắc bằng đồng. {b}Ông lấy chiếc chìa nhỏ để trên nóc, mở cửa kính thân đồng hồ, nghe một lúc rồi gật đầu: {q}"Máy Pháp, lên dây tám ngày. Đà Lạt cúp điện thì cả dốc tối om, riêng nó vẫn chạy." {c}Bên trong, trên một cái móc nhỏ phía sau quả lắc, treo cái tay quay để lên dây cót.',
      sfx: [['tick', 1, 0.3], ['tick', 2, 0.3], ['click', 'b', 0.4], ['chime', 'q', 0.25]],
      draw(k) {
        if (before(k, 'b')) { phong(k, { clock: 19.4 }, () => { nguoi(k, 1480, FLOOR, 560, { ...ONG_TU, turn: 0.5, pose: 'behind', face: 'smile', light: L.lampR }); nguoi(k, 1180, FLOOR + 20, 440, { ...KHUE, turn: 0.5, pose: 'watch', light: L.lampR }); }); return; }
        if (before(k, 'c')) { zoom(k, 1640, 640, 1.8, () => phong(k, { clock: 19.4 }, () => nguoi(k, 1470, FLOOR, 560, { ...ONG_TU, turn: 0.55, pose: 'point', face: 'smile', talk: after(k, 'q') ? 0.6 : 0, light: L.lampR }))); quote(k, '"Cúp điện, cả dốc tối om, riêng nó vẫn chạy."', 'q', { size: 50 }); return; }
        thanDongHo(k, { swing: 1, light: { x: 1040, y: 500, r: 900 }, dark: 0.35 }); grade(k, 'warm', [{ x: 1100, y: 460, r: 260 }], { vig: 0.55 }); quote(k, 'Cái móc treo tay quay lên dây cót.', 'c', { size: 50 });
      },
    },
    {
      say: '{a}"Ai lên dây cho nó từ hồi ông Chu yếu?" ông Tư hỏi. {b}Một anh thanh niên đeo kính, mặc áo len xanh, bước tới: "Dạ, cháu ạ. Sáng Chủ nhật nào cháu cũng lên." {c}Đó là anh Tuấn, cháu nội bà Chu, sinh viên năm cuối ở Đà Lạt. Từ năm mười tám tuổi, anh ở với ông bà nội. Ba năm nay, chưa tuần nào chiếc đồng hồ quả lắc bị trễ dây cót.',
      draw(k) {
        phong(k, { clock: 19.45 }, () => {
          nguoi(k, 1480, FLOOR, 560, { ...ONG_TU, turn: -0.3, pose: 'behind', face: 'calm', talk: before(k, 'b') ? 0.6 : 0, light: L.lampR });
          if (after(k, 'b')) nguoi(k, lerp(900, 1160, k.at('b', 2.5, 'inOut')), FLOOR, 600, { ...TUAN, turn: 0.45, walk: k.t < k.cue('b', 2.5) ? k.t * 6 : null, pose: 'hold', face: 'smile', talk: before(k, 'c') ? 0.6 : 0, light: L.lampR });
          nguoi(k, 640, FLOOR + 20, 440, { ...KHUE, turn: 0.45, pose: 'watch', look: 0.5, light: L.lampR });
          nguoi(k, 460, FLOOR + 20, 440, { ...DANG, turn: 0.4, pose: 'hold', light: L.lampR });
        });
        if (after(k, 'c')) tag(k, 'TUẤN · 23 TUỔI · CHÁU NỘI', 'c');
      },
    },
    {
      say: '{a}Trên bàn thờ ông Chu, cạnh bát hương và hai cây nến đỏ, bà Chu đặt một chiếc đồng hồ quả quýt vỏ vàng. {b}Đồng hồ máy Thuỵ Sĩ, ông Chu mang từ Huế lên năm năm mươi tư, cả đời không rời người. Bà bảo, ngày giỗ thì lấy ra khỏi tủ kính, để ông xem giờ. {c}Lúc ấy, tôi chỉ thấy nó đẹp. Khuê thì nhìn nó lâu hơn tôi một chút.',
      sfx: [['sparkle', 'a', 0.2]],
      draw(k) {
        if (before(k, 'b')) { zoom(k, BANTHO.x, 640, 2.0, () => phong(k, { clock: 19.5 })); return; }
        if (before(k, 'c')) { black(k, '#0e0a08'); dongHoVang(k, 960, 540, 230, { mode: k.t > k.cue('b', 4) ? 'open' : 'closed', time: 7.5 }); grade(k, 'warm', [{ x: 860, y: 440, r: 300 }], { vig: 0.7 }); quote(k, 'Ông Chu mang từ Huế lên năm 1954.', 'b', { size: 50, y: 990 }); return; }
        mat(k, KHUE, { face: 'think', turn: 0.4, look: 0.6, s: 480, light: L.lampR, watch: true });
      },
    },
    {
      say: '{a}Con cả của bà Chu là ông Vinh, bốn mươi tám tuổi, mở nhà hàng ở Sài Gòn. Ông mặc com-lê, nói to, cười to, và cứ mười phút lại nhìn đồng hồ đeo tay. {b}Vợ ông, cô Lan, mặc măng tô màu be, quàng khăn len đỏ, đi bốt da cao gót, suốt buổi ít khi rời mắt khỏi chồng. {c}Còn chị Hoa, người giúp việc mới đến được hai tháng, quê ở Lâm Hà, đứng trong bếp rửa bát từ chiều, tay đỏ ửng vì nước lạnh.',
      draw(k) {
        if (before(k, 'c')) {
          phong(k, { clock: 19.6 }, () => {
            nguoi(k, 760, FLOOR, 640, { ...VINH, turn: 0.3, pose: 'present', face: 'grin', talk: before(k, 'b') ? 0.8 : 0.2, light: L.lamp });
            if (after(k, 'b')) nguoi(k, 1020, FLOOR, 600, { ...LAN, turn: -0.3, pose: 'hold', face: 'nervous', look: -0.6, light: L.lamp });
          });
          tag(k, before(k, 'b') ? 'ÔNG VINH · 48 TUỔI · CON CẢ' : 'CÔ LAN · VỢ ÔNG VINH', before(k, 'b') ? 'a' : 'b');
          return;
        }
        mat(k, HOA, { bg: 'an', face: 'blank', turn: 0.25, s: 450, look: -0.3, lookY: 0.5 });
        tag(k, 'CHỊ HOA · NGƯỜI GIÚP VIỆC', 'c');
      },
    },

    // ===== CHƯƠNG 2 =====
    {
      chapter: 'Tám phút tối',
      say: '{a}Cỗ dọn lúc bảy giờ rưỡi. Theo ý bà Chu, mẹ tôi nấu toàn món Huế: bánh bèo, chả tôm, canh măng, gà bóp lá chanh. {b}Đến giữa bữa, ông Vinh đặt đũa xuống: "Nói luôn cho cả nhà biết. Thứ Hai này có ông khách ở Sài Gòn lên xem nhà. Xem luôn mấy món đồ cổ của ba. Để trên bàn thờ cũng phí." {c}Bà Chu không nói gì. Cô Lan kéo tay áo chồng. Anh Tuấn nhìn bố, rồi cúi xuống bát cơm.',
      draw(k) {
        if (before(k, 'c')) {
          an(k, {}, () => {
            nguoi(k, 420, 1000, 600, { ...BA_CHU, turn: 0.3, pose: 'hold', face: after(k, 'b') ? 'sad' : 'calm', light: L.lamp });
            nguoi(k, 760, 1030, 680, { ...VINH, turn: 0.2, pose: after(k, 'b') ? 'present' : 'hold', face: after(k, 'b') ? 'smirk' : 'smile', talk: after(k, 'b') ? 0.8 : 0, light: L.lamp });
            nguoi(k, 1080, 1020, 640, { ...LAN, turn: -0.2, pose: 'hold', face: after(k, 'b') ? 'nervous' : 'smile', light: L.lamp });
            nguoi(k, 1400, 1030, 660, { ...TUAN, turn: -0.3, pose: 'hold', face: after(k, 'b') ? 'sad' : 'calm', light: L.lamp });
          });
          if (before(k, 'b')) chuong(k, 2, 'Tám phút tối');
          tag(k, '19:30 · CỖ GIỖ', 'a'); quote(k, '"Để trên bàn thờ cũng phí."', 'b', { size: 54 });
          return;
        }
        const i = Math.min(2, Math.floor((k.t - k.cue('c')) / 2.2));
        mat(k, [BA_CHU, LAN, TUAN][i], { bg: 'an', face: ['sad', 'nervous', 'sad'][i], turn: [0.3, -0.2, -0.3][i], look: i === 2 ? 0 : -0.4, lookY: i === 2 ? 0.8 : 0, s: 460 });
      },
    },
    {
      say: '{a}Sau này anh Khánh mới kể cho tôi: nhà hàng của ông Vinh nợ bốn mươi cây vàng. {b}Nhưng tối hôm ấy, tôi chỉ biết một điều: không khí trong phòng ăn còn lạnh hơn ngoài trời. {c}Tôi nhớ Khuê lấy chiếc đồng hồ quả quýt ra, bật nắp, nhìn giờ, rồi lại đóng vào.',
      sfx: [['snap', ['c', 2.6], 0.3]],
      draw(k) {
        if (before(k, 'b')) { mat(k, VINH, { bg: 'an', face: 'smirk', turn: 0.3, s: 440 }); k.text('NỢ 40 CÂY VÀNG', 960, 980, { size: 50, font: FONT.mono, weight: 500, color: PAL.clue, fx: 'fade', p: k.at('a', 0.8) }); return; }
        if (before(k, 'c')) { an(k, {}, () => { nguoi(k, 760, 1030, 680, { ...VINH, turn: 0.2, pose: 'cross', face: 'angry', light: L.lamp }); nguoi(k, 1080, 1020, 640, { ...LAN, turn: -0.2, pose: 'hold', face: 'sad', light: L.lamp }); nguoi(k, 1400, 1030, 660, { ...TUAN, turn: -0.3, pose: 'hold', face: 'blank', light: L.lamp }); }); return; }
        mat(k, KHUE, { bg: 'an', face: 'calm', turn: 0.2, s: 400, y: 380 });
        clockFace(k.ctx, 960, 900, 70, 8.9, { rim: '#c6cad3' });
      },
    },
    {
      say: '{a}Chín giờ, cỗ tan. Bà Chu mệt, vào buồng nằm nghỉ, cái buồng ở tầng trệt, ngay sau phòng khách. {b}Ông Vinh ra hiên hút thuốc. Cô Lan ngồi lại phòng khách. Ông Tư, Khuê, mẹ tôi và tôi ngồi ở gian ăn cạnh bếp uống trà. Chị Hoa rửa bát. {c}Mẹ sai tôi bưng chè ra phòng khách. Lúc đi qua, tôi thấy anh Tuấn đứng trước bàn thờ, đang thắp hương cho ông. {d}Tôi nhớ rất rõ giờ, vì tôi vừa ngước nhìn chiếc đồng hồ quả lắc: chín giờ tám phút.',
      sfx: [['tick', 'd', 0.4], ['tick', ['d', 1], 0.4]],
      draw(k) {
        if (before(k, 'b')) { phong(k, { clock: 21.0 }, () => nguoi(k, lerp(900, 380, k.at('a', 5, 'linear')), FLOOR, 560, { ...BA_CHU, turn: -0.5, walk: k.t * 5, light: L.lamp })); tag(k, '21:00', 'a'); return; }
        if (before(k, 'b', 3.2)) { bietThuNgoai(k, {}); nguoi(k, 900, BTNGOAI.hien, 330, { ...VINH, turn: 0.4, pose: 'pocket', light: L.lampR }); k.ctx.fillStyle = '#ff7a3a'; k.ctx.beginPath(); k.ctx.arc(940, BTNGOAI.hien - 230, 3, 0, Math.PI * 2); k.ctx.fill(); grade(k, 'night', [{ x: BTNGOAI.lamp.x, y: BTNGOAI.lamp.y, r: 240 }]); tag(k, 'ÔNG VINH · NGOÀI HIÊN', 'b'); return; }
        if (before(k, 'c')) { an(k, { food: false }, () => { nguoi(k, 560, 1010, 620, { ...ONG_TU, turn: 0.3, pose: 'cup', light: L.lamp }); nguoi(k, 860, 1000, 470, { ...KHUE, turn: 0.2, pose: 'watch', light: L.lamp }); nguoi(k, 1120, 1020, 620, { ...ME_HANH, turn: -0.2, pose: 'cup', face: 'smile', talk: 0.4, light: L.lamp }); nguoi(k, 1380, 1000, 470, { ...DANG, turn: -0.3, pose: 'hold', light: L.lamp }); }); tag(k, 'GIAN ĂN CẠNH BẾP', 'b'); return; }
        if (before(k, 'd')) {
          phong(k, { clock: 21 + 8 / 60 }, () => {
            nguoi(k, 560, FLOOR, 580, { ...LAN, turn: 0.2, pose: 'cup', face: 'blank', light: L.lamp });
            nguoi(k, 1240, FLOOR, 600, { ...TUAN, turn: 0.6, pose: 'hold', face: 'sad', light: L.lampR });
            nguoi(k, lerp(150, 860, k.at('c', 4, 'linear')), FLOOR + 30, 440, { ...DANG, turn: 0.5, walk: k.t * 7, pose: 'hold', light: L.lamp });
          });
          return;
        }
        black(k, '#0e0a08'); clockFace(k.ctx, 960, 520, 330, 9 + 8 / 60, { rim: '#4a2a1c', sec: 20 + (k.t % 40) }); grade(k, 'warm', [], { vig: 0.75 }); quote(k, '9 giờ 8 phút.', 'd', { color: PAL.amber, size: 66 });
      },
    },
    {
      say: '{a}Hai phút sau, đèn tắt phụt. {b}Không phải chỉ nhà bà Chu. Cả dốc Hoa Hồng tối om, chỉ còn sương. Ở Đà Lạt năm ấy, cúp điện là chuyện thường ngày. {c}Mẹ tôi mò ngăn kéo bếp, lấy ra một bó nến trắng, loại hai trăm đồng một cây, quẹt diêm thắp, chia cho từng người. {d}Khuê đưa chiếc đồng hồ quả quýt sát ngọn nến của mình: "Chín giờ mười."',
      sfx: [['click', 'a', 0.6], ['wind', 'b', 0.25], ['scratch', 'c', 0.25]],
      draw(k) {
        if (before(k, 'b')) { an(k, { food: false, dark: after(k, 'a', 0.6) }, () => { nguoi(k, 860, 1000, 470, { ...KHUE, turn: 0.2, pose: 'watch', light: L.lamp }); nguoi(k, 1380, 1000, 470, { ...DANG, turn: -0.3, face: 'fear', light: L.lamp }); }); return; }
        if (before(k, 'c')) { phoDoc(k, { time: 'night', lamps: false }); fogBand(k, 900, 0.3, '#5f7782', 4, 18); grade(k, 'night', [], { vig: 0.75 }); tag(k, '21:10 · CẢ DỐC MẤT ĐIỆN', 'b'); return; }
        if (before(k, 'd')) {
          black(k, '#0a0806'); const n = Math.min(5, 1 + Math.floor((k.t - k.cue('c')) * 1.2)); const lights = [];
          for (let i = 0; i < 5; i++) lights.push(nen(k, 560 + i * 200, 860, 1.5, 'white', i < n ? 1 : 0, { holder: false }));
          k.darkness(0.85, lights.slice(0, n).map((l) => ({ x: l.x, y: l.y, r: 360, flicker: 1, warm: 1 })), 'rgb(4,6,10)'); grade(k, 'warm', [], { vig: 0.7 }); quote(k, 'Nến trắng, hai trăm đồng một cây.', 'c', { size: 52 }); return;
        }
        mat(k, KHUE, { bg: 'an', face: 'calm', turn: 0.25, s: 430, y: 400, dark: 0.86, lights: [{ x: 1150, y: 640, r: 560, flicker: 1, warm: 1 }] });
        nen(k, 1150, 900, 1.2, 'white', 1, { holder: false }); clockFace(k.ctx, 800, 900, 80, 9 + 10 / 60, { rim: '#c6cad3' });
        quote(k, '"Chín giờ mười."', 'd', { color: PAL.amber, size: 58, y: 1010 });
      },
    },
    {
      say: '{a}Tôi sợ bóng tối. Mười hai tuổi rồi vẫn sợ. Tôi ngồi sát vào Khuê, nghe mưa bụi gõ trên mái tôn nhà bếp. {b}Chị Hoa cầm một cây nến trắng, đi lên phòng khách xem có ai cần gì. {c}Tôi nghe tiếng bước chân trên cầu thang gỗ. Nghe tiếng cửa sau kẹt một tiếng. Và một tiếng cạch rất khẽ, như kim loại chạm vào nhau. {d}Lúc ấy tôi không biết tiếng nào là của ai.',
      sfx: [['drip', 'a', 0.25], ['creak', ['c', 1.4], 0.35], ['creak', ['c', 3.2], 0.3], ['click', ['c', 5.2], 0.45], ['heartbeat', 'd', 0.3]],
      draw(k) {
        if (before(k, 'b')) { mat(k, DANG, { bg: 'an', face: 'fear', turn: -0.2, s: 460, dark: 0.85, lights: [{ x: 1100, y: 700, r: 520, flicker: 1, warm: 1 }] }); nen(k, 1100, 1000, 1, 'white', 1, { holder: false }); return; }
        if (before(k, 'c')) { toi(k, { lit: [1, 1], lights: [{ x: lerp(200, 620, k.at('b', 6, 'linear')), y: 700, r: 340, flicker: 1, warm: 1 }] }, () => { const x = lerp(200, 620, k.at('b', 6, 'linear')); nguoi(k, x, FLOOR, 560, { ...HOA, turn: 0.4, walk: x / 9, pose: 'hold', face: 'nervous', light: L.lampR }); nen(k, x + 30, 760, 0.6, 'white', 1, { holder: false }); }); return; }
        const f = (k.t - k.cue('c'));
        an(k, { food: false, dark: true, lights: [{ x: 700, y: 760, r: 380, flicker: 1, warm: 1 }, { x: 1200, y: 760, r: 380, flicker: 1, warm: 1 }] }, () => { nguoi(k, 860, 1000, 470, { ...KHUE, turn: 0.4, pose: 'watch', face: 'think', look: 0.8, light: L.lamp }); nguoi(k, 1080, 1000, 470, { ...DANG, turn: 0.4, face: 'fear', look: 0.8, light: L.lamp }); nen(k, 700, 830, 0.8, 'white', 1, { holder: false }); nen(k, 1200, 830, 0.8, 'white', 1, { holder: false }); });
        const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'screen';
        for (const [t0, x, y] of [[1.4, 1700, 420], [3.2, 260, 520], [5.2, 1700, 560]]) { const u = (f - t0) / 1.4; if (u < 0 || u > 1) continue; for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(190,210,235,${(1 - u) * (0.5 - i * 0.12)})`; ctx.lineWidth = 6 - i * 1.5; ctx.beginPath(); ctx.arc(x, y, 40 + u * 220 + i * 50, 0, Math.PI * 2); ctx.stroke(); } }
        ctx.restore();
        quote(k, 'Bước chân. Tiếng cửa. Một tiếng "cạch".', 'c', { size: 52, color: PAL.cold });
      },
    },
    {
      say: '{a}Đèn sáng lại. Khuê nhìn đồng hồ: chín giờ mười tám. Tám phút. {b}Ông Vinh từ hiên đi vào, người ám mùi thuốc lá. Cô Lan đi ra từ dãy hành lang phía sau. Anh Tuấn từ cầu thang bước xuống. Chị Hoa vẫn đứng ở cửa phòng khách, tay cầm cây nến trắng đã tắt. {c}Hai phút sau, bà Chu từ buồng đi ra, đến bàn thờ định thắp nén hương cho chồng. {d}Rồi bà kêu lên một tiếng. Chiếc đồng hồ vàng không còn ở đó.',
      sfx: [['click', 'a', 0.5], ['stinger', 'd', 0.45]],
      draw(k) {
        if (before(k, 'b')) { an(k, { food: false }, () => { nguoi(k, 860, 1000, 470, { ...KHUE, turn: 0.2, pose: 'watch', face: 'think', light: L.lamp }); nguoi(k, 1380, 1000, 470, { ...DANG, turn: -0.3, face: 'nervous', light: L.lamp }); }); tag(k, '21:18 · CÓ ĐIỆN', 'a'); return; }
        if (before(k, 'c')) {
          phong(k, { clock: 21.2, stopped: true, watch: false, lit: [1, 0] }, () => {
            nguoi(k, lerp(-100, 380, k.at('b', 3)), FLOOR, 640, { ...VINH, turn: 0.4, walk: k.t * 6, face: 'calm', light: L.lamp });
            if (after(k, 'b', 2.5)) nguoi(k, 700, FLOOR, 580, { ...LAN, turn: 0.2, pose: 'cross', face: 'nervous', light: L.lamp });
            if (after(k, 'b', 4.5)) nguoi(k, 960, FLOOR, 600, { ...TUAN, turn: -0.1, pose: 'pocket', face: 'blank', light: L.lamp });
            if (after(k, 'b', 6.5)) nguoi(k, 1180, FLOOR, 560, { ...HOA, turn: -0.3, pose: 'hold', face: 'blank', light: L.lampR });
          });
          return;
        }
        zoom(k, BANTHO.x - 60, 640, 1.6, () => phong(k, { clock: 21.2, stopped: true, watch: false, lit: [1, 0] }, () => nguoi(k, 1180, FLOOR, 560, { ...BA_CHU, turn: 0.5, pose: after(k, 'd') ? 'cover' : 'hold', face: after(k, 'd') ? 'shock' : 'calm', light: L.lampR })));
        quote(k, 'Chiếc đồng hồ vàng không còn ở đó.', 'd', { color: PAL.amber, size: 56 });
      },
    },

    // ===== CHƯƠNG 3 =====
    {
      chapter: 'Bốn người, bốn lời khai',
      say: '{a}Người đầu tiên lên tiếng là ông Vinh. Ông chỉ thẳng vào chị Hoa: "Lúc tối chỉ có cô ở phòng khách." {b}Chị Hoa lùi lại, cây nến trên tay run lên: "Con không lấy. Con thề con không lấy." {c}Ông Vinh giật cái túi vải của chị, dốc ngược lên mặt bàn. Một cái lược, một chiếc khăn tay, mấy tờ tiền lẻ, một tấm ảnh hai đứa con nhỏ ở quê. Không có gì khác.',
      sfx: [['stinger', 'a', 0.25]],
      draw(k) {
        if (before(k, 'b')) { phong(k, { watch: false, stopped: true, clock: 21.2, lit: [1, 0] }, () => { nguoi(k, 700, FLOOR, 660, { ...VINH, turn: 0.4, pose: 'point', face: 'angry', talk: 0.8, light: L.lamp }); nguoi(k, 1200, FLOOR, 570, { ...HOA, turn: -0.4, pose: 'hold', face: 'fear', light: L.lampR }); }); chuong(k, 3, 'Bốn người, bốn lời khai'); quote(k, '"Lúc tối chỉ có cô ở phòng khách."', 'a', { size: 52 }); return; }
        if (before(k, 'c')) { mat(k, HOA, { face: 'cry', turn: -0.3, talk: 0.7, s: 470 }); return; }
        zoom(k, 880, 860, 1.7, () => an(k, { food: false, items: (k, y) => doTrongTui(k, y, 'hoa') }));
      },
    },
    {
      say: '{a}Nếu là bạn, đứng trong căn phòng ấy, bạn có nghi chị Hoa như ông Vinh không? {b}Tôi thì có. Tôi xấu hổ mà thú thật là có. Chị là người lạ duy nhất trong nhà. {c}Người lên tiếng tiếp theo là anh Tuấn: "Khám hết mọi người đi, cho công bằng. Cả cháu nữa." Anh lộn túi áo, túi quần ra trước.',
      draw(k) {
        if (before(k, 'b')) { theNghiPham(k, 960, 500, 420, HOA, 'Chị Hoa', 'NGƯỜI GIÚP VIỆC · 2 THÁNG', ['Ở phòng khách lúc mất điện'], { face: 'cry', light: L.lamp, p: k.at('a', 0.8) }); grade(k, 'warm', [], { vig: 0.7 }); quote(k, 'Bạn có nghi chị Hoa không?', 'a', { color: PAL.amber, size: 56, y: 1000 }); return; }
        if (before(k, 'c')) { mat(k, DANG, { face: 'sad', turn: 0.2, s: 460, look: -0.4, lookY: 0.5 }); return; }
        phong(k, { watch: false, stopped: true, clock: 21.2, lit: [1, 0] }, () => { nguoi(k, 520, FLOOR, 640, { ...VINH, turn: 0.4, pose: 'cross', face: 'suspicious', light: L.lamp }); nguoi(k, 900, FLOOR, 610, { ...TUAN, turn: -0.2, pose: 'shrug', face: 'determined', talk: 0.7, light: L.lamp }); nguoi(k, 1200, FLOOR, 560, { ...HOA, turn: -0.3, pose: 'cover', face: 'cry', light: L.lampR }); });
      },
    },
    {
      say: '{a}Thế là ai cũng phải dốc túi ra bàn, kể cả ông Tư, kể cả Khuê và tôi. {b}Lúc anh Tuấn đặt chùm chìa khoá xuống, tôi để ý ngón tay cái bên trái của anh dính một mảnh sáp đỏ. Chắc lúc thắp hương, tôi nghĩ vậy, rồi quên luôn. {c}Mười mấy phút sau, trên bàn có ví, có bật lửa, có chìa khoá, có lược. Không có chiếc đồng hồ vàng.',
      draw(k) {
        if (before(k, 'b')) { an(k, { food: false, items: (k, y) => doTrongTui(k, y, k.t > 2 ? 'all' : 'hoa') }, () => { nguoi(k, 560, 1010, 620, { ...ONG_TU, turn: 0.3, pose: 'hold', light: L.lamp }); nguoi(k, 860, 1000, 470, { ...KHUE, turn: 0.2, pose: 'watch', light: L.lamp }); nguoi(k, 1380, 1000, 470, { ...DANG, turn: -0.3, pose: 'hold', face: 'nervous', light: L.lamp }); }); return; }
        if (before(k, 'c')) { black(k, '#2a1e16'); banAn(k, { food: false }); banTay(k, 980 + Math.sin(k.t * 0.9) * 14, 640 + Math.sin(k.t * 1.3) * 10, 1.25 + k.t * 0.012, { wax: true, rot: 0.15 + Math.sin(k.t * 0.7) * 0.03 }); grade(k, 'warm', [{ x: 860, y: 520, r: 320 }], { vig: 0.6 }); return; }
        zoom(k, 960, 860, 1.45, () => an(k, { food: false, items: (k, y) => doTrongTui(k, y, 'all') }));
        quote(k, 'Không có chiếc đồng hồ vàng.', 'c', { size: 54 });
      },
    },
    {
      say: '{a}Chín giờ rưỡi, ông Tư đứng dậy, đến bên chiếc đồng hồ quả lắc. "Nó dừng rồi," ông nói. "Chín giờ mười hai." {b}Ông Vinh phẩy tay: "Mất điện thì nó dừng chứ sao." {c}Mọi người gật đầu. Tôi cũng gật đầu. Bây giờ nghĩ lại, trong căn phòng ấy chỉ có hai người không gật: ông Tư, và Khuê.',
      draw(k) {
        if (before(k, 'b')) { zoom(k, 1600, 600, 1.7, () => phong(k, { watch: false, stopped: true, clock: 21.2, lit: [1, 0] }, () => nguoi(k, 1440, FLOOR, 560, { ...ONG_TU, turn: 0.5, pose: 'point', face: 'think', talk: 0.6, light: L.lampR }))); quote(k, '"Chín giờ mười hai."', 'a', { color: PAL.amber, size: 58 }); return; }
        if (before(k, 'c')) { mat(k, VINH, { face: 'smirk', turn: 0.3, talk: 0.8, s: 450 }); quote(k, '"Mất điện thì nó dừng chứ sao."', 'b', { size: 54 }); return; }
        phong(k, { watch: false, stopped: true, clock: 21.2, lit: [1, 0] }, () => {
          const nod = Math.max(0, Math.sin((k.t - k.cue('c')) * 4)) * 6;
          nguoi(k, 400, FLOOR, 640, { ...VINH, turn: 0.4, pose: 'pocket', tilt: nod, light: L.lamp }); nguoi(k, 640, FLOOR, 580, { ...LAN, turn: 0.3, tilt: nod, pose: 'cross', light: L.lamp }); nguoi(k, 860, FLOOR, 600, { ...TUAN, turn: 0.2, tilt: nod, light: L.lamp }); nguoi(k, 1040, FLOOR + 30, 440, { ...DANG, turn: 0.1, tilt: nod, light: L.lamp });
          nguoi(k, 1230, FLOOR + 30, 440, { ...KHUE, turn: 0.6, pose: 'watch', face: 'think', look: 0.8, light: L.lampR }); nguoi(k, 1460, FLOOR, 560, { ...ONG_TU, turn: -0.2, pose: 'behind', face: 'think', look: -0.6, light: L.lampR });
        });
      },
    },
    {
      say: '{a}Mẹ tôi ra cái điện thoại bàn ở hành lang, gọi về nhà nghỉ. Anh Khánh vừa đi trực về, khoác áo da chạy lên dốc. {b}Mười giờ, anh đến. Bà Chu nắm tay anh: "Đừng làm to chuyện, cháu. Nhà có giỗ." {c}Anh Khánh gật đầu, lấy cuốn sổ nhỏ ra, ngồi xuống ghế bành, hỏi từng người một.',
      sfx: [['click', 0.6, 0.35], ['wind', ['a', 3], 0.2]],
      draw(k) {
        if (before(k, 'a', 3.5)) { mat(k, ME_HANH, { bg: 'an', face: 'nervous', turn: 0.3, s: 440, talk: 0.6, pose: 'phone' }); return; }
        if (before(k, 'b')) { phoDoc(k, { time: 'night' }); const x = lerp(1500, 700, k.at(k.cue('a', 3.5), 6, 'linear')); nguoi(k, x, 905, 380, { ...KHANH, turn: -0.5, walk: x / 7, light: L.night }); fogBand(k, 980, 0.3, '#5f7782', 4, 18); grade(k, 'night', PHO.lamps.map((l) => ({ x: l.x, y: l.y, r: 260 }))); return; }
        phong(k, { watch: false, stopped: true, clock: 22.0, lit: [1, 0] }, () => { nguoi(k, 900, FLOOR, 650, { ...KHANH, turn: 0.3, pose: after(k, 'c') ? 'write' : 'hold', face: 'calm', light: L.lamp }); nguoi(k, 1180, FLOOR, 560, { ...BA_CHU, turn: -0.3, pose: 'hold', face: 'sad', talk: before(k, 'c') ? 0.6 : 0, light: L.lampR }); });
        tag(k, '22:00 · ANH KHÁNH ĐẾN', 'b');
      },
    },
    {
      say: '{a}Ông Vinh: "Tôi đứng ngoài hiên hút thuốc suốt từ chín giờ. Có điện mới vào." Không ai đứng cùng ông. {b}Cô Lan: "Lúc mất điện, tôi đang ở trong nhà vệ sinh dưới nhà. Tôi ở yên trong đó cho đến khi có điện." {c}Anh Tuấn: "Cháu lên lầu từ chín giờ năm, ngồi trong phòng ông nội xem album ảnh. Mất điện thì cháu có cái đèn pin." {d}Chị Hoa: "Con cầm nến lên phòng khách. Con thấy ở góc cái đồng hồ to có một đốm nến đỏ, rồi nó tắt phụt." Ông Vinh gạt đi: "Nến bàn thờ chứ gì."',
      sfx: [['click', 'a', 0.3], ['click', 'b', 0.3], ['click', 'c', 0.3], ['click', 'd', 0.3]],
      draw(k) {
        bangAn(k, []);
        theNghiPham(k, 330, 470, 330, VINH, 'Ông Vinh', 'CON CẢ · NỢ 40 CÂY VÀNG', ['Ngoài hiên hút thuốc', 'Không ai làm chứng'], { p: k.at('a', 0.6), rot: -0.03, face: 'angry', light: L.lamp });
        theNghiPham(k, 750, 470, 330, LAN, 'Cô Lan', 'VỢ ÔNG VINH', ['Trong nhà vệ sinh', 'dưới nhà'], { p: k.at('b', 0.6), rot: 0.02, face: 'nervous', light: L.lamp });
        theNghiPham(k, 1170, 470, 330, TUAN, 'Anh Tuấn', 'CHÁU NỘI · LÊN DÂY ĐỒNG HỒ', ['Trên lầu từ 21:05', 'Có đèn pin'], { p: k.at('c', 0.6), rot: -0.015, face: 'blank', light: L.lamp });
        theNghiPham(k, 1590, 470, 330, HOA, 'Chị Hoa', 'NGƯỜI GIÚP VIỆC', ['Phòng khách, nến trắng', 'Thấy đốm nến đỏ'], { p: k.at('d', 0.6), rot: 0.025, face: 'sad', light: L.lamp });
        grade(k, 'warm', [], { vig: 0.5 });
        if (after(k, 'd', 5)) quote(k, '"Nến bàn thờ chứ gì."', k.cue('d', 5), { size: 52 });
      },
    },

    // ===== CHƯƠNG 4 =====
    {
      chapter: 'Ai đang nói dối?',
      say: '{a}Trong lúc anh Khánh hỏi, Khuê đi một vòng quanh phòng. Như mọi khi, nó nhìn tay và giày. {b}Tay ông Vinh vàng khè khói thuốc, không có sáp nến. Ngoài hiên, dưới chân lan can, có ba mẩu thuốc lá, hút gần sát đầu lọc. {c}Đôi bốt cao gót của cô Lan dính đất đỏ ở gót. Vai áo măng tô của cô ướt lấm tấm, kiểu sương bám khi người ta đứng ngoài trời. {d}Trong khi cô bảo, cô ở trong nhà vệ sinh.',
      draw(k) {
        if (before(k, 'b')) { phong(k, { watch: false, stopped: true, clock: 22.1, lit: [1, 0] }, () => { nguoi(k, 520, FLOOR, 640, { ...VINH, turn: 0.4, pose: 'pocket', light: L.lamp }); nguoi(k, 800, FLOOR, 580, { ...LAN, turn: 0.3, pose: 'cross', face: 'nervous', light: L.lamp }); const x = lerp(1300, 1000, k.at('a', 6, 'inOut')); nguoi(k, x, FLOOR + 30, 440, { ...KHUE, turn: -0.5, walk: k.t < k.cue('a', 6) ? x / 8 : null, pose: 'watch', face: 'think', look: -0.6, lookY: 0.5, light: L.lampR }); }); chuong(k, 4, 'Ai đang nói dối?'); return; }
        if (before(k, 'c')) { if (before(k, 'b', 3.5)) mat(k, VINH, { face: 'calm', turn: 0.3, s: 440 }); else { mauThuoc(k); grade(k, 'night', [{ x: 960, y: 640, r: 400 }], { vig: 0.6 }); } return; }
        if (before(k, 'c', 4)) {
          k.group({ x: 960, y: 640, s: 3.6 }, () => k.group({ x: -790, y: -975 }, () => { phong(k, { watch: false, stopped: true, clock: 22.1, lit: [1, 0] }, () => nguoi(k, 800, FLOOR, 580, { ...LAN, turn: 0.3, pose: 'cross', light: L.lamp })); const c = k.ctx; c.fillStyle = '#a8442a'; for (const [x, y, r] of [[760, 996, 7], [768, 992, 5], [754, 990, 4], [812, 997, 7], [820, 993, 5], [806, 991, 4], [790, 1002, 3]]) { c.beginPath(); c.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2); c.fill(); } }));
          tag(k, 'ĐẤT ĐỎ Ở GÓT BỐT', 'c'); return;
        }
        black(k, '#1e2428'); bust(k, 1350, 230, 760, { ...LAN, face: 'nervous', turn: 0.35, look: -0.6, light: L.night });
        for (let i = 0; i < 90; i++) { const x = 380 + k.rand(i) * 1100, y = 720 + k.rand(i + 99) * 300; k.ctx.fillStyle = `rgba(230,240,250,${0.5 + 0.4 * k.rand(i + 5)})`; k.ctx.beginPath(); k.ctx.arc(x, y, 2.5 + k.rand(i + 7) * 4, 0, Math.PI * 2); k.ctx.fill(); }
        grade(k, 'cold', [], { vig: 0.6 }); tag(k, 'VAI ÁO ĐỌNG SƯƠNG', 'c'); quote(k, '"Tôi ở trong nhà vệ sinh."', 'd', { size: 54, color: PAL.cold });
      },
    },
    {
      say: '{a}Khuê đến đứng cạnh cô Lan, nói nhỏ đến mức tôi phải nghiêng người mới nghe: "Cô ra cổng sau phải không ạ?" {b}Cô Lan nhìn Khuê rất lâu. Rồi cô bật khóc. {c}Lúc mất điện, cô đã lẻn ra cổng sau, xuống tiệm cầm đồ ở đầu dốc, cầm sợi dây chuyền vàng hai chỉ của chính mình để trả tiền lãi tháng này cho chồng. Cô không muốn mẹ chồng biết món nợ đã lớn đến mức nào.',
      draw(k) {
        if (before(k, 'b')) { phong(k, { watch: false, stopped: true, clock: 22.2, lit: [1, 0] }, () => { nguoi(k, 820, FLOOR, 600, { ...LAN, turn: 0.4, pose: 'cross', face: 'nervous', light: L.lamp }); nguoi(k, 1060, FLOOR + 30, 450, { ...KHUE, turn: -0.5, pose: 'watch', face: 'calm', talk: 0.5, light: L.lampR }); }); quote(k, '"Cô ra cổng sau phải không ạ?"', 'a', { size: 54 }); return; }
        if (before(k, 'c')) { mat(k, LAN, { face: after(k, 'b', 2) ? 'cry' : 'sad', turn: 0.3, s: 470 }); return; }
        tiemCamDo(k, () => { const x = lerp(700, 1250, k.at('c', 7, 'linear')); nguoi(k, x, 905, 380, { ...LAN, turn: 0.5, walk: x / 8, pose: 'hold', light: L.night }); });
        tag(k, '21:10 · TIỆM CẦM ĐỒ ĐẦU DỐC', 'c');
      },
    },
    {
      say: '{a}Anh Khánh chạy xuống đầu dốc, gõ cửa tiệm cầm đồ. Ông chủ tiệm xác nhận: cô Lan đến lúc vừa cúp điện, ông phải thắp nến mới viết được giấy biên nhận. {b}Ông Vinh đứng giữa phòng, mặt đỏ bừng: "Bây giờ thì cả nhà biết hết rồi đấy. Nhưng tôi không lấy đồ của ba tôi!" {c}Một người nói dối đã có lý do. Còn chiếc đồng hồ vàng thì vẫn chưa thấy đâu.',
      sfx: [['knock', 0.6, 0.5], ['knock', 1.1, 0.5]],
      draw(k) {
        if (before(k, 'b')) { black(k, '#14100c'); bienNhan(k, 960, 500, 1.4); grade(k, 'warm', [{ x: 960, y: 500, r: 500 }], { vig: 0.6 }); return; }
        if (before(k, 'c')) { mat(k, VINH, { face: 'angry', turn: 0.2, talk: 0.9, s: 460 }); return; }
        bangAn(k, []);
        theNghiPham(k, 330, 470, 330, VINH, 'Ông Vinh', 'CON CẢ · NỢ 40 CÂY VÀNG', ['Ngoài hiên hút thuốc'], { rot: -0.03, face: 'angry', light: L.lamp });
        theNghiPham(k, 750, 470, 330, LAN, 'Cô Lan', 'VỢ ÔNG VINH', ['Tiệm cầm đồ đầu dốc', 'lúc vừa cúp điện'], { rot: 0.02, face: 'sad', cross: k.at('c', 1), light: L.lamp });
        theNghiPham(k, 1170, 470, 330, TUAN, 'Anh Tuấn', 'CHÁU NỘI · LÊN DÂY ĐỒNG HỒ', ['Trên lầu từ 21:05'], { rot: -0.015, face: 'blank', light: L.lamp });
        theNghiPham(k, 1590, 470, 330, HOA, 'Chị Hoa', 'NGƯỜI GIÚP VIỆC', ['Phòng khách, nến trắng'], { rot: 0.025, face: 'sad', light: L.lamp });
        grade(k, 'warm', [], { vig: 0.5 });
      },
    },
    {
      say: '{a}Khuê mượn anh Khánh cái đèn pin, quỳ xuống trước chiếc đồng hồ quả lắc, soi sát sàn gỗ. {b}Ngay dưới cánh cửa kính của thân đồng hồ có một giọt sáp đỏ, to bằng hạt đỗ, đã nguội. {c}Ông Tư đứng sau lưng Khuê, chỉ nói một câu: "Cái gì cũng để lại dấu, kể cả thời gian. Người ta chỉ quên nhìn thôi."',
      sfx: [['click', 0.5, 0.4]],
      draw(k) {
        if (before(k, 'b')) { phong(k, { watch: false, stopped: true, clock: 22.4, lit: [1, 0] }, () => { nguoi(k, 1470, FLOOR + 30, 440, { ...KHUE, turn: 0.6, pose: 'hold', hold: 'flashlight', face: 'think', lookY: 0.8, light: L.lampR }); nguoi(k, 1200, FLOOR, 560, { ...ONG_TU, turn: 0.5, pose: 'behind', face: 'calm', light: L.lampR }); }); const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(1590, 980, 0, 1590, 980, 160); g.addColorStop(0, 'rgba(255,250,220,0.6)'); g.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = g; ctx.fillRect(1430, 820, 320, 320); ctx.restore(); return; }
        if (before(k, 'c')) { black(k, '#1a0e08'); const { ctx } = k; ctx.fillStyle = '#3a2214'; ctx.fillRect(0, 600, 1920, 480); ctx.fillStyle = '#4a2a1c'; ctx.fillRect(560, 0, 800, 620); ctx.fillStyle = '#5a3422'; ctx.fillRect(560, 560, 800, 60); ctx.fillStyle = '#a3222a'; ctx.beginPath(); ctx.ellipse(980, 700, 46, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,210,210,0.5)'; ctx.beginPath(); ctx.ellipse(966, 692, 14, 5, 0, 0, Math.PI * 2); ctx.fill(); k.darkness(0.8, [{ x: 980, y: 700, r: 380 }], 'rgb(4,4,4)'); grade(k, 'warm', [], { vig: 0.6 }); quote(k, 'Một giọt sáp đỏ, to bằng hạt đỗ.', 'b', { color: PAL.amber, size: 54 }); return; }
        mat(k, ONG_TU, { face: 'calm', turn: -0.25, talk: 0.6, s: 450, light: L.lampR }); quote(k, '"Người ta chỉ quên nhìn thôi."', 'c', { size: 54 });
      },
    },
    {
      say: '{a}Khuê đứng dậy, hỏi anh Khánh: "Anh hỏi giúp em: lúc mất điện, ai cầm nến, nến màu gì?" {b}Mẹ tôi, ông Tư, Khuê, chị Hoa: nến trắng, mẹ tôi chia từ ngăn kéo bếp. Ông Vinh không cầm nến, chỉ có cái bật lửa. Cô Lan không cầm gì cả, cô đi trong bóng tối. Anh Tuấn: "Cháu có đèn pin." {c}Nến đỏ trong nhà chỉ có hai cây trên bàn thờ. Bây giờ tôi mới để ý: một cây vẫn đang cháy. Cây kia đã tắt, bấc cháy đen, sáp chảy một vệt dài xuống chân đế.',
      draw(k) {
        if (before(k, 'b')) { phong(k, { watch: false, stopped: true, clock: 22.5, lit: [1, 0] }, () => { nguoi(k, 800, FLOOR, 650, { ...KHANH, turn: 0.35, pose: 'write', light: L.lamp }); nguoi(k, 1080, FLOOR + 30, 450, { ...KHUE, turn: -0.4, pose: 'watch', face: 'determined', talk: 0.6, light: L.lampR }); }); return; }
        if (before(k, 'c')) {
          black(k, '#100c0a'); const { ctx } = k;
          const rows = [['Mẹ tôi · ông Tư · Khuê · chị Hoa', 'white'], ['Ông Vinh', 'lighter'], ['Cô Lan', 'none'], ['Anh Tuấn', 'torch']];
          rows.forEach(([name, kind], i) => { const p = k.at(k.cue('b', i * 2.6), 0.6), y = 230 + i * 190; if (p <= 0) return; ctx.save(); ctx.globalAlpha = p;
            k.text(name, 760, y, { size: 44, font: FONT.serif, weight: 700, color: PAL.paper, align: 'right' });
            if (kind === 'white') nen(k, 980, y + 60, 0.9, 'white', 1, { holder: false });
            if (kind === 'lighter') { ctx.fillStyle = '#b0302a'; ctx.fillRect(960, y - 30, 40, 70); ctx.fillStyle = '#c8c8d0'; ctx.fillRect(960, y - 42, 40, 14); }
            if (kind === 'none') k.text('— không cầm gì —', 1060, y, { size: 38, font: FONT.serif, weight: 'italic 500', color: PAL.mist });
            if (kind === 'torch') { ctx.fillStyle = '#3a3a40'; ctx.fillRect(950, y - 14, 90, 28); ctx.fillStyle = '#e8e0b0'; ctx.fillRect(1040, y - 18, 14, 36); }
            ctx.restore(); });
          grade(k, 'warm', [], { vig: 0.6 }); return;
        }
        zoom(k, BANTHO.x, 690, 2.4, () => phong(k, { watch: false, stopped: true, clock: 22.5, lit: [1, 0] }));
        quote(k, 'Một cây nến đỏ đã bị thổi tắt.', 'c', { color: PAL.amber, size: 54 });
      },
    },

    // ===== THỬ THÁCH =====
    {
      chapter: 'Thử thách cho bạn',
      say: '{a}Đến đây, hãy dừng lại một chút. Mọi điều Khuê biết, bạn cũng đã biết. {e1}Một: đồng hồ quả lắc chạy bằng dây cót. {e2}Hai: nó dừng lúc chín giờ mười hai, giữa tám phút mất điện. {e3}Ba: dưới chân nó có một giọt sáp đỏ. {e4}Bốn: nến trong bếp đều trắng. Nến đỏ chỉ có trên bàn thờ, và một cây đã bị thổi tắt. {e5}Năm: chị Hoa thấy một đốm nến đỏ ở góc đồng hồ, rồi tắt phụt. {e6}Sáu: khám người, không ai giữ chiếc đồng hồ vàng. {c}Và những gì tôi đã kể: ai đứng ở đâu lúc chín giờ tám phút, bàn tay ai dính gì. {d}Chiếc đồng hồ vàng đang ở đâu? Ai đã lấy nó? Hãy để lại đáp án của bạn trong phần bình luận, rồi xem tiếp. Khuê thì đã biết rồi.',
      sfx: [['gong', 'a', 0.25], ['click', 'e1', 0.3], ['click', 'e2', 0.3], ['click', 'e3', 0.3], ['click', 'e4', 0.3], ['click', 'e5', 0.3], ['click', 'e6', 0.3]],
      draw(k) {
        if (before(k, 'e1')) { thuThach(k, [[VINH, 'Ông Vinh'], [LAN, 'Cô Lan'], [TUAN, 'Anh Tuấn'], [HOA, 'Chị Hoa']], { cue: 'a', question: 'Mọi điều Khuê biết, bạn cũng đã biết.', hint: ' ' }); grade(k, 'cold', [], { vig: 0.4 }); return; }
        if (before(k, 'c')) {
          bangAn(k, []);
          const ev = [
            ['Đồng hồ quả lắc chạy dây cót', (k, x, y, s) => { const c = k.ctx; c.fillStyle = '#3a2014'; c.fillRect(x - s, y - s * 0.7, s * 2, s * 1.5); c.fillStyle = '#c9a24a'; c.fillRect(x - 3, y - s * 0.7, 6, s * 0.9); c.beginPath(); c.arc(x, y + s * 0.3, s * 0.28, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#b8bcc6'; c.lineWidth = 6; c.beginPath(); c.moveTo(x + s * 0.6, y - s * 0.5); c.lineTo(x + s * 0.6, y + s * 0.2); c.lineTo(x + s * 0.35, y + s * 0.2); c.stroke(); }],
            ['Dừng lúc 9:12, giữa lúc mất điện', (k, x, y, s) => clockFace(k.ctx, x, y, s * 0.75, 9.2, { rim: '#5a3a22' })],
            ['Giọt sáp đỏ dưới chân đồng hồ', (k, x, y, s) => { const c = k.ctx; c.fillStyle = '#4a2a1c'; c.fillRect(x - s, y - s * 0.4, s * 2, s * 1.2); c.fillStyle = '#a3222a'; c.beginPath(); c.ellipse(x, y + s * 0.2, s * 0.3, s * 0.13, 0, 0, Math.PI * 2); c.fill(); }],
            ['Nến bếp trắng · nến đỏ trên bàn thờ', (k, x, y, s) => { nen(k, x - s * 0.5, y + s * 0.8, s / 70, 'white', 1, { holder: false }); nen(k, x + s * 0.5, y + s * 0.8, s / 70, 'red', 0, { drip: true }); }],
            ['Đốm nến đỏ ở góc đồng hồ', (k, x, y, s) => { const c = k.ctx; c.fillStyle = '#0a0808'; c.fillRect(x - s, y - s * 0.6, s * 2, s * 1.4); c.fillStyle = 'rgba(255,90,60,0.9)'; c.beginPath(); c.arc(x + s * 0.4, y - s * 0.1, s * 0.08, 0, Math.PI * 2); c.fill(); c.fillStyle = 'rgba(255,90,60,0.25)'; c.beginPath(); c.arc(x + s * 0.4, y - s * 0.1, s * 0.3, 0, Math.PI * 2); c.fill(); }],
            ['Khám người: không ai giữ nó', (k, x, y, s) => { const c = k.ctx; c.fillStyle = '#efe8da'; c.fillRect(x - s * 0.9, y - s * 0.5, s * 1.8, s * 1.1); c.strokeStyle = PAL.clue; c.lineWidth = s * 0.08; c.beginPath(); c.moveTo(x - s * 0.5, y - s * 0.3); c.lineTo(x + s * 0.5, y + s * 0.4); c.moveTo(x + s * 0.5, y - s * 0.3); c.lineTo(x - s * 0.5, y + s * 0.4); c.stroke(); }],
          ];
          ev.forEach(([label, fn], i) => vatChung(k, 360 + (i % 3) * 600, 300 + Math.floor(i / 3) * 450, 400, i + 1, label, fn, { p: k.at(`e${i + 1}`, 0.6), rot: (i % 2 ? 1 : -1) * 0.02 }));
          grade(k, 'warm', [], { vig: 0.5 }); chuong(k, 5, 'Thử thách cho bạn'); return;
        }
        thuThach(k, [[VINH, 'Ông Vinh'], [LAN, 'Cô Lan'], [TUAN, 'Anh Tuấn'], [HOA, 'Chị Hoa']], { cue: 'c', qcue: 'd', question: 'Chiếc đồng hồ vàng ở đâu? Ai đã lấy nó?' });
        grade(k, 'cold', [], { vig: 0.4 });
      },
    },

    // ===== CHƯƠNG 6 =====
    {
      chapter: 'Tách',
      say: '{a}Khuê đóng nắp chiếc đồng hồ quả quýt. {s}Tách. {b}Tôi chơi với nó từ năm lên sáu. Tôi biết tiếng ấy nghĩa là gì. {c}"Anh Khánh," Khuê nói, "anh mời mọi người ra phòng khách giúp em. Cả bà Chu nữa."',
      sfx: [['snap', 's', 0.7]],
      draw(k) {
        if (before(k, 'b')) { black(k, '#10181e'); khoanhKhac(k, 960, 520, 1, { stop: after(k, 's') ? 1 : 0 }); bust(k, 960, 470, 560, { ...KHUE, face: 'determined', turn: 0.15, glint: after(k, 's') ? 0.9 : 0, light: { ...L.lamp, rim: '#ffd27a', rimA: 0.8 } }); grade(k, 'warm', [], { vig: 0.6 }); chuong(k, 6, 'Tách.'); return; }
        if (before(k, 'c')) { mat(k, DANG, { face: 'shock', turn: -0.2, s: 460 }); return; }
        phong(k, { watch: false, stopped: true, clock: 22.6, lit: [1, 0] }, () => { nguoi(k, 900, FLOOR, 650, { ...KHANH, turn: 0.3, pose: 'hold', face: 'calm', light: L.lamp }); nguoi(k, 1160, FLOOR + 30, 450, { ...KHUE, turn: -0.4, pose: 'watch', face: 'determined', talk: 0.6, light: L.lampR }); });
      },
    },
    {
      say: '{a}Khuê đứng cạnh chiếc đồng hồ quả lắc, chỉ cao bằng nửa nó. "Chú Vinh bảo, mất điện thì đồng hồ dừng. {b}Nhưng ông cháu nói rồi: đồng hồ này chạy bằng dây cót. Cúp điện, cả dốc tối, nó vẫn chạy. {c}Nó dừng lúc chín giờ mười hai, vì có một bàn tay đã giữ quả lắc lại."',
      sfx: [['tick', 'b', 0.35], ['tick', ['b', 1], 0.35]],
      draw(k) {
        if (before(k, 'b')) { phong(k, { watch: false, stopped: true, clock: 22.7, lit: [1, 0] }, () => { nguoi(k, 360, FLOOR, 640, { ...VINH, turn: 0.4, pose: 'cross', face: 'suspicious', light: L.lamp }); nguoi(k, 600, FLOOR, 580, { ...LAN, turn: 0.3, pose: 'hold', face: 'sad', light: L.lamp }); nguoi(k, 830, FLOOR, 600, { ...TUAN, turn: 0.3, pose: 'pocket', face: 'blank', light: L.lamp }); nguoi(k, 1060, FLOOR, 560, { ...HOA, turn: 0.3, pose: 'hold', light: L.lamp }); nguoi(k, 1260, FLOOR, 560, { ...BA_CHU, turn: 0.3, pose: 'hold', face: 'sad', light: L.lampR }); nguoi(k, 1500, FLOOR + 30, 450, { ...KHUE, turn: -0.5, pose: 'present', face: 'determined', talk: 0.6, light: L.lampR }); }); return; }
        if (before(k, 'c')) { thanDongHo(k, { swing: 1, light: { x: 960, y: 560, r: 900 }, dark: 0.5 }); grade(k, 'warm', [], { vig: 0.6 }); quote(k, 'Đồng hồ chạy bằng dây cót.', 'b', { color: PAL.amber, size: 56 }); return; }
        thanDongHo(k, { swing: 0, light: { x: 960, y: 640, r: 700 }, dark: 0.6 }); grade(k, 'cold', [], { vig: 0.6 }); quote(k, 'Một bàn tay đã giữ quả lắc lại.', 'c', { color: PAL.amber, size: 56 });
      },
    },
    {
      say: '{a}"Ai lại đi giữ quả lắc của một cái đồng hồ, giữa lúc tối om?" Khuê hỏi, rồi tự trả lời: {b}"Người cần đặt một thứ gì đó vào đúng chỗ quả lắc đung đưa. {c}Giọt sáp đỏ nằm ngay dưới cửa kính. Khám người, không ai giữ chiếc đồng hồ vàng. Vậy nó đang ở chỗ không ai ngờ nhất: bên trong cái đồng hồ đã dừng."',
      draw(k) {
        if (before(k, 'c')) { mat(k, KHUE, { face: 'determined', turn: 0.3, talk: 0.6, s: 470, light: L.lampR }); return; }
        phong(k, { watch: false, stopped: true, clock: 22.7, lit: [1, 0] }, () => { nguoi(k, 1260, FLOOR, 560, { ...BA_CHU, turn: 0.3, pose: 'hold', face: 'shock', light: L.lampR }); nguoi(k, 1480, FLOOR + 30, 450, { ...KHUE, turn: 0.5, pose: 'point', face: 'determined', light: L.lampR }); nguoi(k, 900, FLOOR, 600, { ...TUAN, turn: 0.3, pose: 'pocket', face: 'nervous', light: L.lamp }); });
      },
    },
    {
      say: '{a}Ông Tư lấy chiếc chìa nhỏ trên nóc, mở cửa kính thân đồng hồ. {b}Trên cái móc phía sau quả lắc, chỗ vẫn treo tay quay lên dây cót, chiếc đồng hồ vàng của ông Chu đang lủng lẳng, dây xích quấn hai vòng. {c}Bà Chu đưa tay lên miệng. Không ai nói gì.',
      sfx: [['click', 'a', 0.45], ['creak', ['a', 1], 0.3], ['sparkle', 'b', 0.3]],
      draw(k) {
        if (before(k, 'b')) { zoom(k, 1600, 600, 1.7, () => phong(k, { watch: false, stopped: true, clock: 22.75, lit: [1, 0] }, () => nguoi(k, 1440, FLOOR, 560, { ...ONG_TU, turn: 0.55, pose: 'point', face: 'calm', light: L.lampR }))); return; }
        if (before(k, 'c')) { thanDongHo(k, { swing: 0, watch: true, wax: true, door: k.at('a', 1.5), light: { x: 920, y: 560, r: 800 }, dark: 0.5 }); grade(k, 'warm', [{ x: 1064, y: 560, r: 260 }], { vig: 0.6 }); return; }
        mat(k, BA_CHU, { face: 'shock', turn: 0.2, s: 450, light: L.lampR });
      },
    },
    {
      say: '{a}"Người làm việc này biết chìa thân đồng hồ để trên nóc, biết bên trong có cái móc, và mở được cửa kính trong bóng tối mà không ai nghe thấy," Khuê nói. {b}"Người đó cầm một cây nến đỏ. Nến bếp màu trắng. Nến đỏ chỉ có trên bàn thờ. Sáp đỏ rơi dưới chân đồng hồ, và chị Hoa đã nhìn thấy đốm sáng ấy trước khi nó bị thổi tắt. {c}Tay chú Vinh không dính sáp. Cô Lan ở ngoài đầu dốc. Chị Hoa cầm nến trắng. {d}Còn lúc chín giờ tám phút, hai phút trước khi mất điện, người đứng ngay trước bàn thờ…" Khuê quay sang tôi. {e}Và tôi nghe chính giọng mình nói ra: "Anh Tuấn."',
      sfx: [['heartbeat', 'd', 0.35], ['stinger', 'e', 0.4]],
      draw(k) {
        if (before(k, 'c')) { mat(k, KHUE, { face: 'determined', turn: -0.2, talk: 0.6, s: 460, light: L.lampR }); return; }
        if (before(k, 'e')) {
          bangAn(k, after(k, 'd') ? [[1170, 300, 900, 760, k.at('d', 1.2)]] : []);
          theNghiPham(k, 330, 470, 330, VINH, 'Ông Vinh', 'KHÔNG CẦM NẾN', [], { rot: -0.03, face: 'angry', cross: k.at('c', 0.8), light: L.lamp });
          theNghiPham(k, 750, 470, 330, LAN, 'Cô Lan', 'Ở ĐẦU DỐC', [], { rot: 0.02, face: 'sad', cross: 1, light: L.lamp });
          theNghiPham(k, 1170, 470, 330, TUAN, 'Anh Tuấn', '?', [], { rot: -0.015, face: 'blank', circle: k.at('d', 1.5), light: L.lamp });
          theNghiPham(k, 1590, 470, 330, HOA, 'Chị Hoa', 'NẾN TRẮNG', [], { rot: 0.025, face: 'sad', cross: k.at(k.cue('c', 2.2), 0.8), light: L.lamp });
          if (after(k, 'd')) vatChung(k, 900, 860, 300, 7, '9:08 · trước bàn thờ', (k, x, y, s) => clockFace(k.ctx, x, y, s * 0.6, 9 + 8 / 60, { rim: '#4a2a1c' }), { p: k.at('d', 0.8) });
          grade(k, 'warm', [], { vig: 0.5 }); return;
        }
        mat(k, DANG, { face: 'shock', turn: 0.2, talk: 0.5, s: 460 }); quote(k, '"Anh Tuấn."', 'e', { color: PAL.amber, size: 64 });
      },
    },
    {
      say: '{a}"Anh bảo anh lên lầu từ chín giờ năm," Khuê nói, giọng vẫn nhỏ. "Nhưng Đăng thấy anh ở bàn thờ lúc chín giờ tám. Ngón tay cái của anh còn dính sáp đỏ. {b}Anh lên dây đồng hồ này mỗi sáng Chủ nhật. Mai là Chủ nhật. Anh định lúc lên dây cót thì lấy nó ra, phải không ạ? {c}Anh là người đòi khám hết mọi người, vì anh biết sẽ không ai tìm thấy. Và vì anh không muốn chị Hoa bị oan." {d}Anh Tuấn không cãi. Anh chỉ cúi đầu, rất lâu.',
      draw(k) {
        if (before(k, 'b')) { if (before(k, 'a', 6)) mat(k, KHUE, { face: 'calm', turn: 0.3, talk: 0.6, s: 460, light: L.lampR }); else { black(k, '#2a1e16'); banTay(k, 980 + Math.sin(k.t * 0.9) * 14, 640 + Math.sin(k.t * 1.3) * 10, 1.25 + k.t * 0.012, { wax: true, rot: 0.15 + Math.sin(k.t * 0.7) * 0.03 }); grade(k, 'warm', [{ x: 860, y: 520, r: 320 }], { vig: 0.6 }); } return; }
        if (before(k, 'd')) { phong(k, { watch: false, stopped: true, clock: 22.8, lit: [1, 0] }, () => { nguoi(k, 820, FLOOR, 610, { ...TUAN, turn: 0.3, pose: 'pocket', face: 'sad', look: 0, lookY: 0.6, light: L.lamp }); nguoi(k, 1100, FLOOR + 30, 450, { ...KHUE, turn: -0.4, pose: 'watch', face: 'calm', talk: 0.6, light: L.lampR }); nguoi(k, 520, FLOOR, 560, { ...HOA, turn: 0.4, pose: 'cover', face: 'cry', light: L.lamp }); }); return; }
        mat(k, TUAN, { face: 'sad', turn: 0.2, lookY: 0.8, s: 460, tilt: 8 });
      },
    },
    {
      say: '{a}Sau này, anh Tuấn kể lại cho anh Khánh, đúng như Khuê đã đoán. {b}Đèn tắt. Anh cầm cây nến đỏ trên bàn thờ, nhấc chiếc đồng hồ vàng, đi ba bước đến chiếc đồng hồ quả lắc, lấy chìa trên nóc, mở cửa kính. {c}Anh giữ quả lắc lại, treo chiếc đồng hồ vàng lên móc, khép cửa. Kim dừng ở chín giờ mười hai. {d}Thấy ánh nến trắng của chị Hoa ở cửa, anh thổi tắt nến, cắm lại lên bàn thờ, rồi mò cầu thang lên lầu trong bóng tối.',
      sfx: [['whoosh', 'b', 0.25], ['click', ['b', 4], 0.35], ['tick', ['c', 0.2], 0.4], ['wind', ['d', 2], 0.25]],
      draw(k) {
        const red = (x, y) => nen(k, x, y, 0.8, 'red', 1, { holder: false });
        if (before(k, 'c')) {
          const u = k.at('b', 7, 'linear'), x = lerp(1240, 1520, u);
          bietThu(k, { clock: 21.17, fire: 0, chandelier: false }); banTho(k, BANTHO.x, BANTHO.y, { watch: u < 0.15, empty: true, lit: [1, 0], photo: photoChu });
          nguoi(k, x, FLOOR, 600, { ...TUAN, turn: 0.6, walk: u < 0.9 ? x / 8 : null, pose: 'hold', face: 'nervous', light: L.lampR });
          taiHien(k, 0.9); k.darkness(0.35, [{ x: x + 60, y: 650, r: 520, flicker: 1, warm: 1 }], 'rgb(4,6,10)'); red(x + 70, 720);
          grade(k, 'cold', [], { vig: 0.6 }); tag(k, 'TÁI HIỆN · 21:10', 'b'); return;
        }
        if (before(k, 'd')) { thanDongHo(k, { swing: Math.max(0, 1 - k.at('c', 1.2)), watch: after(k, 'c', 1.5), light: { x: 860, y: 600, r: 600, flicker: 1 }, dark: 0.7 }); taiHien(k, 1); red(780, 880); grade(k, 'cold', [], { vig: 0.6 }); return; }
        bietThu(k, { clock: 21.2, clockStopped: true, fire: 0, chandelier: false }); banTho(k, BANTHO.x, BANTHO.y, { watch: false, empty: true, lit: [1, 0], photo: photoChu });
        const u = k.at(k.cue('d', 3), 5, 'linear'), x = lerp(1200, 200, u);
        nguoi(k, x, FLOOR, 600, { ...TUAN, turn: -0.6, walk: x / 8, pose: 'stand', face: 'fear', light: L.lamp });
        nguoi(k, 520, FLOOR, 560, { ...HOA, turn: 0.5, pose: 'hold', alpha: 0.7, light: L.lamp });
        taiHien(k, 0.9); k.darkness(0.4, [{ x: 560, y: 720, r: 360, flicker: 1, warm: 1 }], 'rgb(4,6,10)'); nen(k, 560, 760, 0.6, 'white', 1, { holder: false }); if (before(k, 'd', 2.5)) red(x + 70, 720);
        grade(k, 'cold', [], { vig: 0.6 });
      },
    },

    // ===== CHƯƠNG 7 =====
    {
      chapter: 'Dòng chữ sau nắp đồng hồ',
      say: '{a}Ông Vinh túm lấy vai con: "Mày lấy đồ của ông để làm gì? Mày thiếu tiền à?" {b}Anh Tuấn ngẩng lên: "Con không bán. Con chỉ không muốn bố bán."',
      sfx: [['stinger', 'a', 0.25]],
      draw(k) {
        if (before(k, 'b')) { phong(k, { watch: false, stopped: true, clock: 22.9, lit: [1, 0] }, () => { nguoi(k, 760, FLOOR, 660, { ...VINH, turn: 0.4, pose: 'fists', face: 'angry', talk: 0.9, light: L.lamp }); nguoi(k, 1020, FLOOR, 610, { ...TUAN, turn: -0.3, pose: 'stand', face: 'sad', light: L.lamp }); }); chuong(k, 7, 'Dòng chữ sau nắp đồng hồ'); return; }
        mat(k, TUAN, { face: 'cry', tears: 0.6, turn: -0.2, talk: 0.6, s: 470 }); quote(k, '"Con chỉ không muốn bố bán."', 'b', { size: 56 });
      },
    },
    {
      say: '{a}Ba năm lên dây cót chiếc đồng hồ ấy, sáng Chủ nhật nào ông nội cũng ngồi cạnh anh. {b}Có một sáng, ông chỉ lên chiếc đồng hồ vàng trong tủ kính, bảo: "Cái đó là của bố con. Ông giữ hộ. Bao giờ nó chịu về ở với ông bà một thời gian, ông đưa." {c}Ông nội mất trước khi bố anh kịp về. Thứ Hai này, chiếc đồng hồ ấy sẽ thuộc về một ông khách ở Sài Gòn.',
      sfx: [['tick', 1, 0.25], ['tick', 2, 0.25], ['tick', 3, 0.25]],
      draw(k) {
        if (before(k, 'c')) {
          zoom(k, 1480, 640, 1.6, () => { bietThu(k, { time: 'day', clock: 8.5 + k.t / 3600, fire: 0.6 });
          nguoi(k, 1340, FLOOR, 540, { ...ONG_CHU, turn: 0.4, pose: after(k, 'b') ? 'point' : 'hold', face: 'smile', talk: after(k, 'b') ? 0.5 : 0, light: L.lampR });
          nguoi(k, 1520, FLOOR, 580, { ...TUAN, turn: -0.3, pose: 'hold', face: 'smile', light: L.lampR }); });
          const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(170,130,80,0.7)'; ctx.fillRect(0, 0, k.W, k.H); ctx.restore();
          grade(k, 'warm', [{ x: 560, y: 860, r: 360 }], { vig: 0.65 }); tag(k, 'MỘT SÁNG CHỦ NHẬT · 1995', 'a'); quote(k, '"Cái đó là của bố con. Ông giữ hộ."', 'b', { size: 52 });
          return;
        }
        mat(k, VINH, { face: 'blank', turn: 0.2, s: 460 });
      },
    },
    {
      say: '{a}Ông Vinh buông vai con ra. "Ba tôi chưa bao giờ nói thế với tôi," ông nói. "Cả đời ba chỉ chê tôi." {b}Ông Tư bước tới, xin chiếc đồng hồ vàng. Ông lách móng tay cái vào khe, bật nắp sau của nó ra, đưa đến trước mặt ông Vinh. {c}Mặt trong nắp có khắc một dòng chữ nhỏ: Cho Vinh. Ngày ba tháng Tư, năm một nghìn chín trăm bốn mươi chín.',
      sfx: [['click', ['b', 3], 0.45], ['sparkle', 'c', 0.3]],
      draw(k) {
        if (before(k, 'b')) { mat(k, VINH, { face: 'sad', turn: 0.3, talk: 0.6, s: 460 }); return; }
        if (before(k, 'c')) { phong(k, { watch: false, stopped: true, clock: 23, lit: [1, 0] }, () => { nguoi(k, 780, FLOOR, 660, { ...VINH, turn: 0.3, pose: 'stand', face: 'sad', light: L.lamp }); nguoi(k, 1060, FLOOR, 560, { ...ONG_TU, turn: -0.4, pose: 'hold', hold: 'watch', face: 'calm', light: L.lamp }); }); return; }
        black(k, '#0e0a08'); dongHoVang(k, 960, 520, 300, { mode: 'back', chain: false, text: 'Cho Vinh\n3 · 4 · 1949', textP: k.at('c', 1.5) }); grade(k, 'warm', [{ x: 860, y: 420, r: 400 }], { vig: 0.7 });
      },
    },
    {
      say: '{a}"Ngày anh ra đời," ông Tư nói. "Năm ấy tôi hai mươi tuổi, đang học việc ở một tiệm đồng hồ ở Huế. Chính tay tôi khắc. Ba anh dặn tôi, đừng nói với ai." {b}Ông Vinh, người đàn ông nói to nhất bữa cỗ, ngồi sụp xuống ghế bành, hai tay ôm chiếc đồng hồ bé tí. Ông khóc như một đứa trẻ.',
      sfx: [['heartbeat', 'b', 0.2]],
      draw(k) {
        if (before(k, 'b')) { mat(k, ONG_TU, { face: 'sad', turn: -0.3, talk: 0.6, s: 450 }); return; }
        if (before(k, 'b', 4)) { phong(k, { watch: false, stopped: true, clock: 23, lit: [1, 0] }, () => { nguoi(k, 760, FLOOR, 660, { ...VINH, turn: 0.3, pose: 'hold', hold: 'watch', face: 'cry', light: L.lamp }); nguoi(k, 1040, FLOOR, 560, { ...BA_CHU, turn: -0.4, pose: 'hold', face: 'cry', light: L.lampR }); nguoi(k, 1300, FLOOR, 610, { ...TUAN, turn: -0.4, pose: 'stand', face: 'sad', light: L.lampR }); }); return; }
        mat(k, VINH, { face: 'cry', tears: 1, turn: 0.2, s: 460, lookY: 0.6 }); dongHoVang(k, 960, 960, 70, { chain: false });
      },
    },
    {
      say: '{a}Đêm ấy, cô Lan kể hết chuyện món nợ. Ông Vinh nói, thứ Hai sẽ không bán gì nữa, cả nhà, cả đồ. {b}Bà Chu không báo công an. Trong cuốn sổ nhỏ, anh Khánh ghi một dòng: đồ thất lạc, đã tìm thấy. {c}Trước khi chúng tôi về, bà Chu nắm tay chị Hoa, xin lỗi. Ông Vinh cũng xin lỗi, nhỏ đến mức chỉ chị Hoa nghe được.',
      draw(k) {
        if (before(k, 'b')) { phong(k, { watch: true, clock: 23.2, lit: [1, 1] }, () => { nguoi(k, 700, FLOOR, 580, { ...LAN, turn: 0.3, pose: 'hold', face: 'sad', talk: 0.5, light: L.lamp }); nguoi(k, 950, FLOOR, 660, { ...VINH, turn: -0.3, pose: 'hold', face: 'sad', light: L.lamp }); nguoi(k, 1180, FLOOR, 560, { ...BA_CHU, turn: -0.3, pose: 'hold', face: 'smile', light: L.lampR }); }); return; }
        if (before(k, 'c')) { black(k, '#14100c'); const { ctx } = k; ctx.save(); ctx.translate(960, 520); ctx.rotate(-0.03); ctx.fillStyle = '#efe6d2'; ctx.fillRect(-380, -260, 760, 520); ctx.strokeStyle = 'rgba(60,80,120,0.3)'; ctx.lineWidth = 2; for (let y = -180; y < 240; y += 60) { ctx.beginPath(); ctx.moveTo(-340, y); ctx.lineTo(340, y); ctx.stroke(); } ctx.restore(); k.text('20.12.1997 — Biệt thự số 9', 960, 380, { size: 38, font: FONT.serif, weight: 'italic 500', color: '#2c3e5a' }); k.text('Đồ thất lạc, đã tìm thấy.', 960, 520, { size: 52, font: FONT.serif, weight: 'italic 600', color: '#2c3e5a', fx: 'fade', p: k.at('b', 1.5) }); grade(k, 'warm', [], { vig: 0.6 }); return; }
        phong(k, { watch: true, clock: 23.3, lit: [1, 1] }, () => { nguoi(k, 880, FLOOR, 560, { ...BA_CHU, turn: 0.4, pose: 'hold', face: 'sad', talk: 0.5, light: L.lamp }); nguoi(k, 1120, FLOOR, 560, { ...HOA, turn: -0.4, pose: 'hold', face: 'cry', light: L.lampR }); nguoi(k, 620, FLOOR, 640, { ...VINH, turn: 0.4, pose: 'stand', face: 'sad', light: L.lamp }); });
      },
    },

    // ===== KẾT =====
    {
      chapter: 'Chạy nhanh hai phút',
      say: '{a}Ông Tư lên dây cót, chỉnh lại kim, đẩy nhẹ quả lắc. {t1}Tích. {t2}Tắc. Chiếc đồng hồ lại chạy. {b}Từ đêm ấy, nó luôn chạy nhanh hai phút. Ông Tư bảo máy không hỏng. Bà Chu cũng không cho ai chỉnh lại. Bà bảo: để nó chạy trước, cho ông về sớm.',
      sfx: [['tick', 't1', 0.5], ['tick', 't2', 0.5], ['chime', ['b', 0.5], 0.3]],
      draw(k) {
        if (before(k, 'b')) { thanDongHo(k, { swing: k.at('t1', 1.2), light: { x: 960, y: 560, r: 900 }, dark: 0.4 }); grade(k, 'warm', [], { vig: 0.6 }); return; }
        zoom(k, BANTHO.x + 80, 620, 1.5, () => phong(k, { watch: true, clock: 23.5 + 2 / 60 + k.t / 3600, lit: [1, 1] }, () => nguoi(k, 1180, FLOOR, 560, { ...BA_CHU, turn: 0.5, pose: 'hold', face: 'smile', light: L.lampR })));
        quote(k, '"Để nó chạy trước, cho ông về sớm."', 'b', { size: 52, y: 990 });
      },
    },
    {
      say: '{a}Tôi với Khuê đi bộ về trong sương. Tôi hỏi nó, sao biết sớm thế. {b}Khuê bảo: "Đồng hồ không biết nói dối. Người lên dây cót cho nó thì có." {c}Nó bật nắp chiếc đồng hồ quả quýt của ông ngoại để xem giờ. Dưới ánh đèn đường, tôi thấy mặt trong nắp cũng có khắc chữ. Tôi chưa kịp đọc thì nó đã đóng lại. {d}Mười năm sau tôi mới biết dòng chữ ấy viết gì. Nhưng đó là một hồ sơ khác.',
      sfx: [['wind', 'a', 0.2], ['snap', ['c', 5.5], 0.35]],
      draw(k) {
        if (before(k, 'c')) {
          phoDoc(k, { time: 'night' }); const x = 1150 - k.t * 22;
          nguoi(k, x, 905, 300, { ...KHUE, turn: -0.5, walk: x / 9, pose: 'watch', face: after(k, 'b') ? 'smile' : 'calm', talk: after(k, 'b') ? 0.5 : 0, light: L.night });
          nguoi(k, x + 150, 912, 300, { ...DANG, turn: -0.5, walk: x / 9 + 1.4, face: 'smile', talk: before(k, 'b') ? 0.5 : 0, light: L.night });
          fogBand(k, 960, 0.35, '#5f7782', 6, 16); grade(k, 'night', PHO.lamps.map((l) => ({ x: l.x, y: l.y, r: 260 })));
          quote(k, '"Người lên dây cót cho nó thì có."', 'b', { size: 52 }); return;
        }
        black(k, '#0a0c10'); const { ctx } = k;
        const open = k.t < k.cue('c', 5.5) ? 1 : 0;
        ctx.fillStyle = '#c6cad3'; ctx.beginPath(); ctx.arc(960, 600, 230, 0, Math.PI * 2); ctx.fill(); clockFace(ctx, 960, 600, 190, 23.6 + k.t / 3600, { rim: '#c6cad3', sec: (k.t * 1) % 60 });
        if (open) { ctx.fillStyle = '#b8bcc6'; ctx.beginPath(); ctx.ellipse(960, 300, 230, 120, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#d8dce4'; ctx.beginPath(); ctx.ellipse(960, 300, 200, 100, 0, 0, Math.PI * 2); ctx.fill(); ctx.save(); ctx.filter = 'blur(5px)'; k.text('— — — — —', 960, 290, { size: 40, font: FONT.serif, color: '#5a5a66' }); k.text('— — —', 960, 330, { size: 34, font: FONT.serif, color: '#5a5a66' }); ctx.restore(); }
        k.darkness(0.6, [{ x: 960, y: 450, r: 600 }], 'rgb(4,6,10)'); grade(k, 'night', [{ x: 960, y: 300, r: 300 }], { vig: 0.7 });
        if (after(k, 'd')) quote(k, 'Nhưng đó là một hồ sơ khác.', 'd', { size: 52, color: PAL.cold });
      },
    },
    {
      say: '{a}Người ta bảo, đồng hồ không biết nói dối. {b}Đêm ấy, chiếc đồng hồ nhà bà Chu đã nói dối, đúng một lần. Vì một đứa cháu muốn giữ lại cho bố mình thứ mà ông nội đã giữ hộ suốt bốn mươi tám năm.',
      tail: 2.5,
      sfx: [['click', ['b', 6], 0.5]],
      draw(k) {
        if (before(k, 'b')) { banHienTai(k, { open: 1, page: 'Đồng hồ không\nbiết nói dối.' }); grade(k, 'warm', [], { vig: 0.6 }); return; }
        hoSo(k, 1, 'Mất Điện 8 Phút', 'Chiếc đồng hồ vàng trên bàn thờ ông Chu', 1, k.at(k.cue('b', 6), 0.5)); grade(k, 'warm', [], { vig: 0.5 });
      },
    },

    // ===== CUỐI =====
    nextScene({
      say: '{next}Hồ sơ số hai. Một đêm mưa ở nhà nghỉ Đồi Thông nhà tôi. Ông khách già ở phòng hai lẻ ba khoá trái cửa từ bên trong, chìa phòng vẫn treo trên bảng dưới sảnh. Sáng ra, lá thư ông mang theo từ Hà Nội biến mất. Và tấm thẻ gỗ của chiếc chìa, vẫn còn ướt sương.',
      title: 'Ai Là Hung Thủ? | Phòng 203 Khoá Trong',
      hook: 'Chìa vẫn treo trên móc. Tấm thẻ gỗ còn ướt sương.',
      art(k) { zoom(k, 1080, 380, 1.5, () => sanhNhaNghi(k, { keys: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1] })); rain(k, 0.3); grade(k, 'night', [{ x: 1060, y: 220, r: 300 }]); },
    }),
    subScene({
      say: '{q}Anh Tuấn giấu chiếc đồng hồ của bố mình. Bạn nghĩ anh ấy đúng hay sai? Hãy để lại câu trả lời nhé. {sub}Và nếu muốn mở hồ sơ tiếp theo cùng Khuê, hãy đăng ký Kỳ Án Phố Sương.',
      question: 'Anh Tuấn giấu đồng hồ của bố mình: đúng hay sai?',
      art(k) { dongHoVang(k, 960, 975, 52, { mode: 'closed', chain: false }); },
    }),
  ],
};
function lerp(a, b, t) { return a + (b - a) * t; }
video.scenes = video.scenes.map(push);
export default video;
