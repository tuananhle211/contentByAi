// Nhân Gian Chưa Kể · Short 1 của tập 165 (Báo Mộng): niềm tin báo mộng + đêm thứ 49 ông chỉ nói "dưới gốc khế, sâu một gang tay"
// → bố đào đúng một gang tay → hộp sắt luộc kim tiêm, rễ khế ôm → vòng bạc hai chuông "LƯƠNG AN" + tờ giấy sổ đỡ đẻ "Ngô Thị Thanh,
// 8/8/1967" → chú Toàn: "Con rơi của ông cụ à?" → câu cuối vòng về câu đầu ("chưa nói kịp").
// KHÔNG lộ bố chính là An, KHÔNG nhắc ngôi mộ nhỏ. Dữ kiện chỉ lấy từ lời tập dài + Sổ dữ kiện (kich-ban.md của 165).
// 10 giây đầu không tên người, không địa danh. Không cảnh cuối: meta.related.
import { AMBER, COLD, PAPER, shade, cold, vframe, vline as vline0, oil } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { nha, NHA } from '/channel/nhan-gian-ke.js';
import { suong } from '/channel/nhan-gian-babi.js';
import { BO, CHU, ch, lie, after, zoom, sanKhe, KHE, hopSat, vongBac, phieu, gangTay, cho } from '/videos/165-bao-mong-duoi-goc-khe/chung.js';

const TAU = Math.PI * 2;
// vline tự thu cỡ chữ cho vừa MỘT dòng (≤ 960px), khỏi xuống dòng chồng lên dòng dưới.
function vline(k, text, y, cue = 0, o = {}) {
  let size = o.size ?? 84; const w = k.text(text, 0, -9999, { size, font: 'title', p: 0 }).w;
  if (w > 960) size = Math.floor(size * 960 / w);
  vline0(k, text, y, cue, { ...o, size });
}
const YEARS = '1925 – 2003';
const HOLE = { x: KHE.x - 150, y: KHE.y + 8 }; // tâm hố đào trước gốc khế (cayKhe: hố ở -150)

// Thuổng: mũi lưỡi tại (tx, ty), cán chạy ngược lên tới (hx, hy).
function thuong(k, tx, ty, hx, hy) {
  const { ctx } = k, a = Math.atan2(hy - ty, hx - tx), L = Math.hypot(hx - tx, hy - ty);
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(a);
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#2c1f17'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(L, 0); ctx.stroke();
  ctx.strokeStyle = '#9a7448'; ctx.lineWidth = 10; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(66, -20); ctx.lineTo(66, 20); ctx.lineTo(0, 24); ctx.quadraticCurveTo(-14, 0, 0, -24); ctx.closePath();
  ctx.fillStyle = '#6e7276'; ctx.fill(); ctx.strokeStyle = '#2c1f17'; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}
// Tờ giấy gấp tư cầm tay.
function giay(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15); ctx.scale(s, s);
  ctx.fillStyle = '#d8cca8'; ctx.strokeStyle = '#2c1f17'; ctx.lineWidth = 3; ctx.beginPath(); ctx.rect(-34, -46, 68, 86); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(36,48,84,0.7)'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-24, -30 + i * 14); ctx.lineTo(20 - (i % 2) * 12, -30 + i * 14); ctx.stroke(); }
  ctx.restore();
}
// Nền đất cận cảnh (hố đào), tối dần về mép.
function datGan(k) {
  const { ctx } = k; ctx.fillStyle = '#2e2116'; ctx.fillRect(-300, -300, 2520, 1680);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = i % 3 ? 'rgba(70,50,34,0.55)' : 'rgba(20,14,10,0.5)'; ctx.beginPath(); ctx.ellipse(400 + k.rand(i + 30) * 1120, 80 + k.rand(i + 31) * 920, 30 + k.rand(i + 32) * 60, 12 + k.rand(i + 33) * 20, k.rand(i + 34), 0, TAU); ctx.fill(); }
}
// Vải điều bạc màu (gói vải trong hộp), có nếp.
function vaiDieu(k) {
  const { ctx } = k; ctx.fillStyle = '#5a201a'; ctx.fillRect(-300, -300, 2520, 1680);
  for (const [x1, x2, dark] of [[620, 900, 1], [1300, 1120, 0], [1500, 1700, 1], [880, 700, 0]]) {
    ctx.strokeStyle = dark ? 'rgba(40,10,8,0.55)' : 'rgba(170,80,60,0.35)'; ctx.lineWidth = dark ? 46 : 30; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, -40); ctx.bezierCurveTo(x1 + 120, 360, x2 - 120, 720, x2, 1120); ctx.stroke();
  }
}
// Gian giữa ban đêm: bàn thờ ông, đèn dầu, hương. fn vẽ thêm (người nằm, hộp sắt).
const gian = (k, fn, o = {}) => vframe(k, o.cx ?? 900, () => {
  nha(k, { time: 'night', incense: true, years: YEARS, chong: o.chong });
  oil(k, NHA.altar + 130, 560, 0.75);
  if (fn) fn();
  shade(k, 0.78, [{ x: NHA.altar + 130, y: 480, r: 620, warm: 1, flicker: 1 }], { vig: 0 });
});
// Sân, gốc khế. o.time, o.hole, o.box, fn vẽ người.
const san = (k, o, fn) => vframe(k, o.cx ?? 1080, () => {
  sanKhe(k, { time: o.time ?? 'day', hole: o.hole ?? 0, box: o.box ?? 0, fallen: o.fallen ?? 0 });
  if (fn) fn();
  if (o.mist) suong(k, o.mist, 860, 260);
  shade(k, o.dark ?? 0.22, o.lights ?? [{ x: 1000, y: 300, r: 1700 }], { vig: 0 });
}, o.frame);

function thumb(k) {
  // ảnh bìa dọc: phóng sát gốc khế, hộp sắt trong hố là điểm nhìn, phủ kín khung 1080×1920
  san(k, { time: 'dusk', hole: 1, box: 1, fallen: 6, cx: HOLE.x + 90, dark: 0.6, lights: [{ x: HOLE.x + 20, y: 880, r: 420, warm: 1 }], frame: { s: 1.78, y0: 0 } });
  vline(k, 'BÁO MỘNG MỘT CÂU:', 262, -1, { size: 100 });
  vline(k, 'DƯỚI GỐC KHẾ CÓ GÌ?', 384, -1, { size: 104, color: AMBER });
}
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Ông tôi báo mộng: dưới gốc khế, sâu một gang tay… #shorts',
    description: 'Các cụ bảo, người mất mà còn điều chưa nói kịp sẽ về báo mộng. Ông nội tôi về đúng đêm thứ bốn mươi chín, chỉ nói một câu: dưới gốc khế, sâu một gang tay. Bố tôi đào, gặp một cái hộp sắt han gỉ, trong có chiếc vòng bạc trẻ con khắc một cái tên cả nhà chưa ai từng nghe.\n\nBản đầy đủ: Báo Mộng | Dưới Gốc Khế, Một Gang Tay, trên kênh Nhân Gian Chưa Kể. Truyện hư cấu dựa trên tín ngưỡng dân gian về báo mộng.',
    links: [['▶ Bản đầy đủ: Báo Mộng', '165-bao-mong-duoi-goc-khe']],
    tags: ['báo mộng', 'người chết báo mộng', 'cúng 49 ngày', 'nằm mơ thấy người đã mất', 'bí mật gia đình', 'truyện ma', 'chuyện tâm linh', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'baomong'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 1,
    lead: 0.15, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.4, paper: '#05060a', privacy: 'private',
    related: '165-bao-mong-duoi-goc-khe',
  },
  thumbnail: thumb,
  scenes: [
    {
      // 0–10 giây: niềm tin quen thuộc + cú bẻ (ông về đúng đêm 49, không dặn chia đất, chỉ một câu). Không tên, không địa danh.
      say: '{a}Các cụ bảo, người mất mà còn điều chưa nói kịp, sẽ về báo mộng. {b}Ông nội tôi về đúng đêm thứ bốn mươi chín. {c}Chỉ nói đúng một câu: {q}Dưới gốc khế. Sâu một gang tay.',
      sfx: [['wind', 0, 0.3], ['owl', ['b', 0.6], 0.25], ['stinger', 'q', 0.4]],
      draw(k) {
        if (k.t < k.cue('b')) {
          // khung đầu = ảnh bìa dọc: chữ hiện sẵn
          san(k, { time: 'night', cx: 1180, dark: 0.66, mist: 0.5, lights: [{ x: KHE.x - 60, y: 700, r: 640 }] }, () => cho(k, KHE.x - 120, KHE.y + 26, 0.9, { up: 0.35 }));
          vline(k, 'NGƯỜI MẤT CHƯA NÓI KỊP', 262, -1, { size: 84 });
          vline(k, 'SẼ VỀ BÁO MỘNG', 380, -1, { size: 108, color: AMBER });
          return;
        }
        if (k.t < k.cue('c')) {
          gian(k, () => lie(k, 920, 888, 300, { ...BO, face: 'sleep' }), { chong: true, cx: 880 });
          vline(k, 'ĐÊM THỨ 49', 300, 'b', { size: 120, color: AMBER });
          return;
        }
        vframe(k, 960, () => {
          k.ctx.fillStyle = '#07080d'; k.ctx.fillRect(-300, -300, 2520, 1680);
          suong(k, 0.35, 760, 400);
          gangTay(k, 960, 600, 1.35, k.at('c', 1.2));
          shade(k, 0.35, [{ x: 960, y: 520, r: 700 }], { vig: 0 });
          cold(k, 0.6);
        });
        if (after(k, 'q')) { vline(k, 'DƯỚI GỐC KHẾ.', 262, 'q', { size: 104, color: COLD }); vline(k, 'SÂU MỘT GANG TAY.', 384, 'q', { size: 104, color: COLD }); }
        else vline(k, 'CHỈ ĐÚNG MỘT CÂU', 300, 'c', { size: 100, color: PAPER });
      },
    },
    {
      say: '{a}Sáng hôm sau, bố tôi đào. {b}Chú Toàn ngồi xổm bên cạnh, tin là ông chôn vàng. {c}Đúng một gang tay, lưỡi thuổng kêu đánh keng.',
      sfx: [['click', 'c', 0.5], ['heartbeat', ['c', 0.5], 0.35]],
      draw(k) {
        const dig = after(k, 'c') ? 0 : Math.max(0, Math.sin(k.t * 4.2)) * 26;
        const hole = 0.45 + 0.55 * k.at('a', Math.max(1, k.cue('c') - k.cue('a')), 'linear');
        const scene = () => {
          const i = ch(k, 860, 952, 330, { ...BO, view: 'side', face: after(k, 'c') ? 'shock' : 'calm', arms: { r: [[9, 9], [17, 19 + dig / 8]], l: [[7, 7], [12, 14 + dig / 8]] }, lean: 6 + dig / 6 });
          const hx = i.hand[0] + 4, hy = i.hand[1] - 18 + dig;
          thuong(k, HOLE.x - 40, HOLE.y + 4 + dig * 0.4, hx - 60, hy - 120);
          ch(k, 1300, 996, 290, { ...CHU, view: 'side', flip: true, action: 'kneel', face: after(k, 'c') ? 'shock' : 'happy', arms: 'hold', look: -0.4 });
        };
        if (k.t < k.cue('c')) {
          san(k, { time: 'day', hole, cx: 1080, dark: 0.2 }, scene);
          vline(k, after(k, 'b') ? 'CHÚ TIN LÀ VÀNG' : 'BỐ TÔI ĐÀO', 300, 'a', { size: 104, color: after(k, 'b') ? AMBER : PAPER });
          return;
        }
        // cận hố: lưỡi thuổng chạm nắp hộp sắt
        vframe(k, HOLE.x + 20, () => {
          zoom(k, HOLE.x + 20, HOLE.y, 1.9, () => { sanKhe(k, { time: 'day', hole: 1, box: 0.35 + 0.65 * k.at('c', 0.8) }); scene(); });
          shade(k, 0.3, [{ x: HOLE.x + 20, y: HOLE.y - 60, r: 620, warm: 1 }], { vig: 0 });
        });
        vline(k, 'ĐÚNG MỘT GANG TAY', 300, 'c', { size: 100, color: AMBER });
      },
    },
    {
      say: '{a}Một cái hộp sắt luộc kim tiêm, han gỉ, {h}rễ khế ôm chặt bốn góc. {b}Trong hộp không có vàng, {v}mà là một chiếc vòng bạc trẻ con, hai quả chuông nhỏ, {c}khắc một cái tên: {q}Lương An. {n}Cả nhà tôi chưa ai từng nghe.',
      sfx: [['creak', 'b', 0.35], ['chime', ['v', 0.6], 0.3], ['stinger', 'q', 0.4]],
      draw(k) {
        if (k.t < k.cue('v')) {
          const op = k.at('b', 0.9, 'inOut');
          vframe(k, 960, () => {
            datGan(k);
            hopSat(k, 960, 800, 1.6, { roots: 1 - 0.65 * op, open: op });
            // vết sơn chữ thập đỏ trên nắp (hộp luộc kim tiêm của trạm xá), mờ theo gỉ
            if (op < 0.02) { k.ctx.fillStyle = 'rgba(176,52,40,0.75)'; k.ctx.fillRect(960 - 40, 800 - 278, 80, 22); k.ctx.fillRect(960 - 11, 800 - 296, 22, 58); }
            shade(k, 0.36, [{ x: 960, y: 620, r: 720, warm: 1 }], { vig: 0 });
          });
          vline(k, after(k, 'b') ? 'KHÔNG CÓ VÀNG' : after(k, 'h') ? 'RỄ KHẾ ÔM BỐN GÓC' : 'HỘP LUỘC KIM TIÊM', 300, 'a', { size: 100, color: after(k, 'b') ? COLD : AMBER });
          return;
        }
        const ring = Math.max(0, 1 - (k.t - k.cue('v', 0.6)) / 2.2) * (after(k, 'v', 0.6) ? 1 : 0);
        vframe(k, 960, () => {
          vaiDieu(k);
          vongBac(k, 960, 540, 330, { tarnish: after(k, 'q') ? 0.35 : 0.8, ring, text: after(k, 'q') ? 'LƯƠNG AN' : undefined, p: k.at('q', 1.0), size: 74 });
          shade(k, 0.5, [{ x: 960, y: 560, r: 640, warm: 1 }], { vig: 0 });
        });
        vline(k, after(k, 'q') ? 'LƯƠNG AN' : after(k, 'c') ? 'MỘT CÁI TÊN LẠ' : 'VÒNG BẠC TRẺ CON', 300, 'v', { size: after(k, 'q') ? 124 : 100, color: after(k, 'q') ? AMBER : PAPER });
      },
    },
    {
      say: '{a}Còn một tờ giấy xé từ sổ đỡ đẻ, chữ ông tôi. {b}Ngày 8 tháng 8 năm 1967. {s}Sản phụ: Ngô Thị Thanh. {t}Tên con: An. {c}Cả làng tôi, không ai tên Ngô Thị Thanh.',
      sfx: [['heartbeat', 'c', 0.4]],
      draw(k) {
        const hi = after(k, 'c') ? [1] : after(k, 't') ? [3] : after(k, 's') ? [1] : after(k, 'b') ? [0] : [];
        vframe(k, 960, () => { phieu(k, 5, { hi }); shade(k, 0.35, [{ x: 960, y: 540, r: 760, warm: 1 }], { vig: 0 }); }, { s: 1.15, y0: 290 });
        const txt = after(k, 'c') ? 'CẢ LÀNG KHÔNG AI TÊN THẾ' : after(k, 't') ? 'TÊN CON: AN' : after(k, 's') ? 'NGÔ THỊ THANH' : after(k, 'b') ? '8 · 8 · 1967' : 'SỔ ĐỠ ĐẺ';
        vline(k, txt, 220, 'a', { size: after(k, 'c') ? 84 : 110, color: after(k, 'c') ? COLD : AMBER });
      },
    },
    {
      say: '{a}Chú Toàn nhìn tờ giấy, rồi nhìn bố tôi: {q}Con rơi của ông cụ à? {b}Bố tôi đứng bật dậy. {c}Nếu không phải con rơi, ông tôi còn điều gì chưa nói kịp?',
      tail: 0.3,
      sfx: [['stinger', 'q', 0.35], ['heartbeat', 'c', 0.35]],
      draw(k) {
        if (k.t < k.cue('c')) {
          const up = after(k, 'b');
          san(k, { time: 'day', hole: 1, cx: 1000, dark: 0.24 }, () => {
            hopSat(k, 990, 990, 0.32, { open: 1 });
            ch(k, 870, 985, up ? 330 : 330, { ...BO, view: 'side', action: up ? 'stand' : 'kneel', face: up ? 'angry' : 'blank', arms: up ? 'down' : 'hold' });
            const i = ch(k, 1150, 985, 330, { ...CHU, view: 'side', flip: true, face: after(k, 'q') ? 'smug' : 'calm', arms: 'hold', look: after(k, 'q') ? 0 : 0.5, talk: after(k, 'q') && !up ? 0.5 : 0 });
            giay(k, i.hand[0] - 6, i.hand[1] - 14, 0.9);
          });
          vline(k, '"CON RƠI CỦA ÔNG CỤ À?"', 300, 'q', { size: 88, color: AMBER });
          return;
        }
        // vòng về câu đầu: hộp sắt trên bàn thờ, cạnh ảnh ông
        gian(k, () => { hopSat(k, NHA.altar - 120, 560, 0.3, { open: 0.25 }); }, { cx: 960 });
        vline(k, 'CÒN ĐIỀU GÌ', 262, 'c', { size: 96, color: PAPER });
        vline(k, 'CHƯA NÓI KỊP?', 384, 'c', { size: 104, color: AMBER });
      },
    },
  ],
};
video.scenes = video.scenes.map(grain);
export default video;
