// Nhân Gian Chưa Kể · Short 2 của tập 181 (Huýt Sáo Ban Đêm): "45 năm ông thắp đèn ở cửa sổ để canh ai?". Skill hook-20-giay mục 2 + 5.
// Khung 0 = ô cửa sổ sáng đèn dầu nhìn từ bụi tre bên kia ao; chữ hiện ngay. Âm thật: huyt / huyt2 / loi (lội nước).
// Mạch: 45 năm thắp đèn → mẹ thổi tắt, ông thắp lại → tôi huýt, bụi tre đáp, tiếng lội nước tiến lại → dừng đúng chỗ ánh đèn hắt
// → quay về; ông vặn bấc lên cao → "Mày còn huýt nữa thì nó lại về" → vòng về: ông canh ai? KHÔNG lộ 1953, ông Út, ông Cửu.
import { AMBER, COLD, PAPER } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { TOI_10, ONG, ME, ch, aoNha, AO, AO_DEN, aoTre, TRE, TRE_DEN, buongOng, BUONG, BUONG_DEN, denHK, tayCan } from '/videos/181-huyt-sao-ban-dem/chung.js';
import { cam, vl, L1, L2, lerp } from '/videos/182-phoi-ao-qua-dem/short-kit.js';

const VET = { x: AO.den.x, y: 770, r: 300, warm: 0.6 };
const mo = (k, px, fn) => { k.ctx.save(); k.ctx.filter = `blur(${px}px)`; try { fn(); } finally { k.ctx.restore(); } };
const tien = (k, c, d) => Math.max(0, Math.min(1, (k.t - (typeof c === 'number' ? c : k.cue(c))) / d));
// Gợn nước tròn lan ra quanh (x, y) — tiếng lội nước. a độ đậm.
function gon(k, x, y, a = 1) {
  const { ctx } = k, t = k.gt ?? 0;
  for (let i = 0; i < 4; i++) { const ph = (t * 0.7 + i / 4) % 1; ctx.strokeStyle = `rgba(230,220,190,${0.5 * a * (1 - ph)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, 20 + ph * 160, 6 + ph * 40, 0, 0, Math.PI * 2); ctx.stroke(); }
}
function cuaSoXa(k, o = {}) { cam(k, TRE.cua.x, TRE.cua.y + 80, () => aoTre(k, { time: 'dem', den: 1, khung: 1 }), { z: o.z ?? 1.5, sh: [0.7, [TRE_DEN()]], t0: o.t0, t1: o.t1 }); }
function denCan(k, o = {}) {
  cam(k, 960, 540, () => {
    mo(k, 8, () => k.group({ x: 960, y: 540, s: 2 }, () => k.group({ x: -960, y: -520 }, () => buongOng(k, { time: 'dem', man: 0.6 }))));
    denHK(k, 960, 860, 2.4, { lit: o.lit ?? 1, bac: o.bac ?? 0.5 });
    if (o.tay) for (const sg of [-1, 1]) tayCan(k, 960 + sg * 760, 1180, 960 + sg * 250, 640, { w: 60, skin: ONG.skin, sleeve: ONG.top, sleeveLen: 0.85, pose: 'grip', old: true, mirror: sg < 0, taper: 1.5 });
  }, { sh: [0.6, [{ x: 960, y: 420, r: 400 + 400 * (o.lit ?? 1), warm: 1, flicker: 1 }]], amt: 0.06 });
}
function thumb(k) { cuaSoXa(k, { t0: 0, t1: 1 }); vl(k, '45 NĂM THẮP ĐÈN', L1, -1, AMBER, 120); vl(k, 'ÔNG CANH AI?', L2, -1, PAPER, 120); }
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Bốn mươi lăm năm, tối nào ông tôi cũng thắp đèn ở cửa sổ, trông ra bụi tre… #shorts',
    description: 'Bốn mươi lăm năm, tối nào ông tôi cũng thắp một ngọn đèn dầu ở cửa sổ, trông ra bụi tre đầu ao. Một đêm tôi lén huýt sáo ngoài cầu ao, và có tiếng lội nước từ gốc tre tiến về phía tôi, rồi dừng đúng chỗ ánh đèn của ông hắt xuống.\n\nBản đầy đủ: Huýt Sáo Ban Đêm | Ông Tôi Cấm Cả Nhà Huýt Sáo Sau Khi Trời Tối, trên kênh Nhân Gian Chưa Kể.',
    footer: '📖 Truyện hư cấu dựa trên điều kiêng huýt sáo ban đêm. Tên người, địa danh và tình tiết đều hư cấu.\n🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.',
    links: [['▶ Bản đầy đủ: Huýt Sáo Ban Đêm', '181-huyt-sao-ban-dem']],
    tags: ['huýt sáo ban đêm', 'kiêng huýt sáo ban đêm', 'chuyện ông nội', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'tamlinh'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '181-huyt-sao-ban-dem',
  },
  thumbnail: thumb,
  scenes: [
    grain({
      say: '{a}Bốn mươi lăm năm, tối nào ông tôi cũng thắp một ngọn đèn dầu ở cửa sổ, {b}trông ra bụi tre đầu ao.',
      draw(k) {
        if (k.t < k.cue('b')) cam(k, 1060, 560, () => { buongOng(k, { time: 'dem', man: 0.6, ngoai: 1 }); denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 0.45 }); ch(k, 1180, BUONG.floor, 320, { ...ONG, view: 'side', flip: true, action: 'sit', face: 'blank', arms: 'chest' }); }, { z: 1.3, sh: [0.74, [BUONG_DEN()]] });
        else cuaSoXa(k, { t0: k.cue('b') });
        vl(k, '45 NĂM THẮP ĐÈN', L1, -1, AMBER, 120); vl(k, 'ÔNG CANH AI?', L2, -1, PAPER, 120);
      },
    }),
    grain({
      say: '{a}Nhà có điện rồi, ông vẫn thắp. {b}Mẹ tôi tiện tay thổi tắt, ông dậy thắp lại, rồi ngồi canh ngọn đèn ấy đến sáng.',
      draw(k) {
        if (k.t < k.cue('b')) { denCan(k, { lit: 1 }); vl(k, 'CÓ ĐIỆN, ÔNG VẪN THẮP', L1, 'a', PAPER); return; }
        const m = k.cue('b') + (k.cue('end') - k.cue('b')) * 0.45;
        denCan(k, { lit: k.t < k.cue('b', 0.8) ? 1 : k.t < m ? 0 : tien(k, m, 0.6), tay: k.t > m });
        vl(k, 'ÔNG DẬY THẮP LẠI', L1, 'b', AMBER);
      },
    }),
    grain({
      say: [{ text: '{a}Một đêm, tôi lén ra cầu ao huýt sáo.', pause: 2.4 }, { text: '{b}Bụi tre huýt trả lời.', pause: 3.6 }, '{c}Rồi có tiếng lội nước, từ gốc tre ra, từng bước, về phía tôi.'],
      sfx: [['huyt', ['b', -2.38], 0.9], ['huyt2', ['c', -3.62], 0.9], ['loi', ['c', 1.2], 0.75]],
      draw(k) {
        if (k.t < k.cue('b')) { cam(k, 980, 640, () => { aoNha(k, { time: 'dem', den: 1, suong: 0.6 }); ch(k, 790, AO.cau.y, 250, { ...TOI_10, view: 'side', face: 'fear', arms: 'down' }); }, { z: 1.4, sh: [0.62, [AO_DEN(), VET, { x: 790, y: 760, r: 260 }]] }); vl(k, 'TÔI LÉN HUÝT SÁO', L1, 'a', PAPER); return; }
        if (k.t < k.cue('c')) { cam(k, AO.tre.x, AO.tre.y, () => aoNha(k, { time: 'dem', den: 1, suong: 0.8 }), { z: 1.9, sh: [0.62, [AO_DEN(), VET]], t0: k.cue('b') }); vl(k, 'BỤI TRE HUÝT ĐÁP', L1, 'b', AMBER); return; }
        const u = tien(k, k.cue('c', 1.2), 6);
        cam(k, 1000, 700, () => { aoNha(k, { time: 'dem', den: 1, suong: 0.6 }); gon(k, lerp(AO.tre.x - 60, 1080, u), lerp(700, 760, u), 1); ch(k, 790, AO.cau.y, 250, { ...TOI_10, view: 'side', face: 'fear', arms: 'down' }); }, { z: 1.25, sh: [0.62, [AO_DEN(), VET, { x: 1000, y: 740, r: 360 }]], t0: k.cue('c') });
        vl(k, 'TIẾNG LỘI NƯỚC', L1, 'c', COLD); vl(k, 'VỀ PHÍA TÔI', L2, 'c', PAPER);
      },
    }),
    grain({
      say: '{a}Tiếng lội nước ra đến giữa ao thì dừng lại. {b}Đúng chỗ ánh đèn của ông hắt xuống mặt ao.',
      sfx: [['loi', ['a', 0], 0.45]],
      draw(k) {
        const u = tien(k, 'a', 2.6);
        cam(k, AO.den.x + 40, 740, () => { aoNha(k, { time: 'dem', den: 1, suong: 0.5 }); gon(k, lerp(1080, AO.den.x + 10, u), lerp(760, 770, u), 1); }, { z: 1.7, sh: [0.62, [AO_DEN(), VET]] });
        vl(k, 'DỪNG ĐÚNG CHỖ', L1, 'b', AMBER, 88); vl(k, 'ÁNH ĐÈN HẮT XUỐNG', L2, 'b', PAPER, 88);
      },
    }),
    grain({
      say: '{a}Rồi nó quay đi, lội ngược về bụi tre. {b}Trong buồng, ông tôi đứng ở cửa sổ, hai tay khum quanh ngọn đèn, vặn bấc lên thật cao.',
      sfx: [['loi', ['a', 0.3], 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) { const u = tien(k, 'a', 3); cam(k, 1100, 700, () => { aoNha(k, { time: 'dem', den: 1, suong: 0.6 }); gon(k, lerp(AO.den.x + 10, AO.tre.x - 60, u), lerp(770, 700, u), 1 - u * 0.7); }, { z: 1.4, sh: [0.62, [AO_DEN(), VET]] }); return; }
        denCan(k, { lit: 1, bac: lerp(0.45, 1, tien(k, 'b', 2.5)), tay: true });
        vl(k, 'ÔNG VẶN BẤC LÊN CAO', L1, 'b', AMBER);
      },
    }),
    grain({
      tail: 0.2,
      say: '{a}Ông không quay lại, chỉ nói: {q}Mày còn huýt nữa thì nó lại về. {b}Bốn mươi lăm năm, ông thắp đèn để canh ai?',
      draw(k) {
        if (k.t < k.cue('b')) {
          cam(k, 1100, 560, () => { buongOng(k, { time: 'dem', man: 0.6, ngoai: 1 }); denHK(k, BUONG.den.x, BUONG.den.y, 0.9, { lit: 1, bac: 1 }); ch(k, 1140, BUONG.floor, 335, { ...ONG, view: 'side', flip: true, face: 'blank', arms: 'chest', talk: k.t > k.cue('q') ? 0.45 : 0 }); ch(k, 1420, BUONG.floor, 255, { ...TOI_10, view: 'side', flip: true, face: 'fear', arms: 'down' }); }, { z: 1.25, sh: [0.74, [BUONG_DEN()]] });
          vl(k, 'MÀY CÒN HUÝT NỮA', L1, 'q', COLD); vl(k, 'THÌ NÓ LẠI VỀ', L2, 'q', COLD); return;
        }
        cuaSoXa(k, { t0: k.cue('b'), z: 1.35 });
        vl(k, 'ÔNG CANH AI?', L1, 'b', AMBER, 130);
      },
    }),
  ],
};
export default video;
