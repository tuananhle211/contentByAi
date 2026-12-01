// Nhân Gian Chưa Kể · Short 3 của tập 142 (Ông Kẹ): hook mới theo phân tích Facebook 25/11/2026 (tỉ lệ xem 3 giây rớt còn ~37%,
// người xem bỏ ở giây 20–24). Hook: luật quen thuộc "gõ đúng 3 tiếng" + số lạ "tiếng thứ 4", không năm, không giờ trong 20 giây đầu.
// Chữ to "TIẾNG GÕ THỨ 4" ở giây thứ 3, có tiếng gõ cửa thật. Sau 20 giây nối ảnh thờ 1968 + giấy báo tử 1996 như bản dài.
// Đúng dữ kiện 142: đêm đầu (1 giờ sáng 14/11/1996) ba tiếng gõ = giờ ông mất; tiếng thứ tư trong tủ là đêm thứ ba (22/11), tám đêm sau.
// Không lộ bệnh phong, không lộ Ông Kẹ là ông. Câu cuối vòng về câu đầu. Không cảnh cuối: meta.related.
import { AMBER, COLD, shade, vframe, vline } from '/channel/nhan-gian.js';
import { baiMo } from '/channel/nhan-gian-babi.js';
import { BA, nha, anhOng, cua, CUA, go, tuGan, giayBaoTu, chiaKhoa, sepia } from '/channel/nhan-gian-ke.js';
import { doll } from '/channel/nhan-gian-doll.js';

const after = (k, c, off = 0) => k.t > k.cue(c, off);
const dark = (k, c = '#140e0a') => { k.ctx.fillStyle = c; k.ctx.fillRect(-200, -200, 2400, 1600); };
const KN = ['k1', 'k2', 'k3'];
// Cửa gỗ ban đêm có vòng tiếng gõ.
const cuaDem = (k, times) => vframe(k, 960, () => { cua(k); go(k, CUA.knock.x, CUA.knock.y, times); shade(k, 0.72, [{ x: 960, y: 480, r: 700 }], { vig: 0 }); }, { s: 1.15, y0: 150 });
// Cái tủ gỗ nhìn gần, vòng tiếng gõ lạnh từ bên trong.
const tuDem = (k, times) => vframe(k, 960, () => { tuGan(k, { open: 0 }); go(k, 960, 560, times, { color: '190,210,230', r: 320, inside: true }); shade(k, 0.74, [{ x: 960, y: 560, r: 620, warm: 1, flicker: 1 }], { vig: 0 }); }, { s: 1.15, y0: 150 });
const anh = (k, years) => vframe(k, 960, () => { dark(k); anhOng(k, 960, 500, 3.2, { years }); shade(k, 0.35, [{ x: 960, y: 500, r: 700, warm: 1 }], { vig: 0 }); });
function thumb(k) { tuDem(k, []); vline(k, 'ÔNG KẸ GÕ ĐÚNG 3 TIẾNG', 260, 0, { size: 66, color: AMBER }); vline(k, 'TIẾNG GÕ THỨ 4', 390, 0, { size: 100, color: COLD }); vline(k, 'TỪ ĐÂU RA?', 510, 0, { size: 100, color: COLD }); }
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.7); } });

const video = {
  meta: {
    title: 'Ông Kẹ gõ đúng 3 tiếng, nhà tôi đêm đó nghe tới tiếng thứ 4… #shorts',
    description: 'Bà tôi bảo, Ông Kẹ bắt con nít bao giờ cũng gõ cửa đúng ba tiếng. Đêm ấy nhà tôi nghe đủ ba tiếng. Rồi có thêm tiếng thứ tư, phát ra từ bên trong cái tủ bà tôi khoá suốt hai mươi tám năm.\n\nBản đầy đủ: Ông Kẹ | Tiếng Gõ Thứ Tư Phát Ra Từ Trong Tủ Nhà Tôi, trên kênh Nhân Gian Chưa Kể. Truyện hư cấu.',
    links: [['▶ Bản đầy đủ: Ông Kẹ', '142-ong-ke-tieng-go-thu-tu']],
    tags: ['ông kẹ', 'tiếng gõ cửa lúc nửa đêm', 'gõ cửa ba tiếng', 'truyện ma', 'chuyện tâm linh', 'chuyện có thật', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'ongke'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '142-ong-ke-tieng-go-thu-tu',
  },
  thumbnail: thumb,
  scenes: [
    {
      // 0–20 giây: luật quen thuộc → đủ 3 tiếng gõ thật → tiếng thứ 4 trong tủ khoá 28 năm. Chữ to "TIẾNG GÕ THỨ 4" từ giây 3.
      say: '{a}Bà tôi bảo, Ông Kẹ bắt con nít bao giờ cũng gõ cửa đúng ba tiếng. {b}Đêm ấy, nhà tôi nghe đủ ba tiếng. {k1}Cộc. {k2}Cộc. {k3}Cộc. {c}Rồi có thêm tiếng thứ tư. {k4}Nó phát ra từ bên trong cái tủ, {d}cái tủ bà tôi khoá suốt hai mươi tám năm.',
      sfx: [['knock', 0.35, 0.55], ['knock', 0.95, 0.55], ['knock', 1.55, 0.55], ['knock', 'k1', 0.85], ['knock', 'k2', 0.85], ['knock', 'k3', 0.85], ['knock', ['k4', 0.1], 0.6], ['stinger', ['k4', 0.1], 0.4], ['heartbeat', 'd', 0.35]],
      draw(k) {
        // 0–3,7 giây: cửa gỗ, ba tiếng gõ nhẹ ngay từ khung đầu; chữ hiện rõ từ khung đầu (cue -1), "TIẾNG GÕ THỨ 4?" từ giây 3
        if (k.t < k.cue('b')) {
          cuaDem(k, [0.35, 0.95, 1.55]);
          vline(k, 'ÔNG KẸ GÕ ĐÚNG 3 TIẾNG', 230, -1, { size: 66, color: AMBER });
          vline(k, 'TIẾNG GÕ THỨ 4?', 360, 3, { size: 100, color: COLD });
          return;
        }
        if (k.t < k.cue('c')) {
          cuaDem(k, KN.map((c) => k.cue(c)));
          vline(k, 'TIẾNG GÕ THỨ 4?', 230, -1, { size: 100, color: COLD });
          const n = KN.filter((c) => after(k, c)).length;
          if (n) vline(k, ['CỘC.', 'CỘC. CỘC.', 'CỘC. CỘC. CỘC.'][n - 1], 360, -1, { size: 80, color: AMBER });
          return;
        }
        tuDem(k, [k.cue('k4', 0.1)]);
        vline(k, after(k, 'k4') ? 'TỪ TRONG CÁI TỦ' : 'TIẾNG GÕ THỨ 4', 230, -1, { size: 100, color: COLD });
        if (after(k, 'd')) vline(k, 'KHOÁ SUỐT 28 NĂM', 360, 'd', { size: 84, color: AMBER });
      },
    },
    {
      say: '{a}Cái tủ ấy do chính tay ông nội tôi đóng, năm ông cưới bà. {b}Ảnh thờ ông ghi rõ: mất năm 1968. {c}Làng tôi, ai mất cũng có mộ. Chỉ ông là không.',
      draw(k) {
        if (k.t < k.cue('b')) {
          vframe(k, 960, () => { dark(k, '#1a120c'); tuGan(k, { open: 0 }); chiaKhoa(k, 1320, 520, 1.6); shade(k, 0.5, [{ x: 960, y: 600, r: 760, warm: 1, flicker: 1 }], { vig: 0 }); }, { s: 1.15, y0: 150 });
          vline(k, 'TỦ CỦA ÔNG NỘI', 250, 'a', { size: 96, color: AMBER }); return;
        }
        if (k.t < k.cue('c')) { anh(k, '1925 – 1968'); vline(k, 'MẤT NĂM 1968', 300, 'b', { size: 110, color: AMBER }); return; }
        vframe(k, 960, () => { baiMo(k, { time: 'dusk', moon: false }); shade(k, 0.35, [{ x: 960, y: 300, r: 1700 }], { vig: 0 }); });
        vline(k, 'KHÔNG CÓ MỘ', 280, 'c', { size: 110, color: COLD });
      },
    },
    {
      say: '{a}Hôm sau, có người mang đến một tờ giấy báo tử. Đúng tên ông. {b}Từ trần lúc một giờ sáng, ngày mười bốn tháng Mười Một năm 1996. {c}Đúng cái đêm nhà tôi nghe ba tiếng gõ đầu tiên.',
      sfx: [['stinger', 'b', 0.4], ['knock', ['c', 1.4], 0.45], ['knock', ['c', 1.9], 0.45], ['knock', ['c', 2.4], 0.45]],
      draw(k) {
        if (k.t < k.cue('c')) {
          vframe(k, 960, () => { giayBaoTu(k, after(k, 'b') ? 7 : 3, { hi: after(k, 'b') ? [5, 6] : [2] }); shade(k, 0.35, [{ x: 960, y: 540, r: 760, warm: 1 }], { vig: 0 }); }, { s: 0.95, y0: 320 });
          vline(k, after(k, 'b') ? 'NĂM 1996' : 'GIẤY BÁO TỬ', 230, 'a', { size: 110, color: after(k, 'b') ? COLD : AMBER }); return;
        }
        cuaDem(k, [k.cue('c', 1.4), k.cue('c', 1.9), k.cue('c', 2.4)]);
        vline(k, 'ĐÚNG ĐÊM GÕ CỬA', 280, 'c', { size: 90, color: COLD });
      },
    },
    {
      say: '{a}Ông tôi mất năm 1968. Giấy báo tử lại ghi năm 1996. {b}Vậy mà tám đêm sau, tiếng gõ thứ tư vẫn vang lên, từ trong cái tủ ấy. {c}Bà tôi chỉ bảo: Ông Kẹ gõ đúng ba tiếng. Bà không bảo, tiếng thứ tư là của ai.',
      tail: 0.6,
      sfx: [['knock', ['b', 1.2], 0.6], ['heartbeat', 'c', 0.3]],
      draw(k) {
        if (k.t < k.cue('b')) {
          anh(k, '1925 – 1968');
          vline(k, 'MẤT NĂM 1968?', 230, 'a', { size: 96, color: AMBER }); vline(k, 'HAY 1996?', 350, 'a', { size: 96, color: COLD }); return;
        }
        if (k.t < k.cue('c')) { tuDem(k, [k.cue('b', 1.2)]); vline(k, 'TÁM ĐÊM SAU', 230, 'b', { size: 100, color: AMBER }); vline(k, 'VẪN GÕ TỪ TRONG TỦ', 350, 'b', { size: 80, color: COLD }); return; }
        vframe(k, 960, () => { dark(k, '#141019'); k.group({ x: 960, y: 430, s: 2.3 }, () => k.group({ x: -960, y: -430 }, () => doll(k, 960, 860, 560, { ...BA, view: 'front', face: 'blank', arms: 'chest', talk: 0 }))); shade(k, 0.45, [{ x: 960, y: 450, r: 740, warm: 1 }], { vig: 0 }); }, { s: 1.15, y0: 150 });
        vline(k, 'TIẾNG THỨ 4', 230, 'c', { size: 110, color: AMBER }); vline(k, 'LÀ CỦA AI?', 360, 'c', { size: 100, color: COLD });
      },
    },
  ],
};
video.scenes = video.scenes.map(grain);
export default video;
