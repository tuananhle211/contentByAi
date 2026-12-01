// Nhân Gian Chưa Kể · Short 2 của tập 178 (Cúng Cô Hồn): "Bát cháo trên ghế đẩu". Theo skill hook-20-giay mục 2 + 5 (mẫu 171, 173).
// Khung 0 = cận cái ghế đẩu đầu ngõ lúc rạng sáng: bát sành sạch trơn, cái thìa đặt ngang miệng bát; chữ hiện ngay (cue -1),
// câu hỏi to ở giây 3.
// Mạch: rằm tháng Bảy nào nhà tôi cũng nấu dư một bát cháo đặt lên ghế đẩu đầu ngõ, không cúng ai → sáng mười sáu nào bát cũng sạch,
// thìa đặt ngang miệng bát (cú bẻ trước giây 10) → mẹ buộc chó, úp rổ, chèn gạch: sáng ra gạch nguyên chỗ, bát vẫn sạch
// → tôi mười hai tuổi thức canh sau cửa sắt: hai giờ bát vẫn đầy, ba giờ ngủ gục → năm giờ bát sạch, bảy hạt cơm xếp thẳng hàng
// → câu cuối vòng về câu đầu: "Vậy ai ăn bát cháo ấy?". 10 giây đầu không tên, địa danh, năm.
// KHÔNG lộ thằng bé áo nâu, nạn đói Ất Dậu, chuyện bà ăn mất bát cháo của em, tên Tí. Dữ kiện chỉ lấy từ lời 178 + Sổ dữ kiện.
// Không vẽ ma, không bóng người bên ghế. Không cảnh cuối: meta.related.
import { AMBER, COLD, PAPER, shade, vframe, vline, dust } from '/channel/nhan-gian.js';
import { sepia } from '/channel/nhan-gian-doll.js';
import { BA, ME, TOI_12, ch, zoom, batSanh, gheDau, ngo, NGO, NGO_DEN, bacCua, BAC, tayCan, P, dk } from '/videos/178-cung-co-hon-bat-chao-du/chung.js';

const TAU = Math.PI * 2, LINE = '#2c1f17';
const L1 = 230, L2 = 360;               // hai dòng chữ lớn (skill hook-20-giay mục 5)
const clamp = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (u) => u * u * (3 - 2 * u);
// Chữ lớn khung dọc, tự co cỡ cho vừa MỘT hàng ≤ 950px (đo thật: Be Vietnam Pro đậm chữ hoa + viền ≈ 0,67·cỡ mỗi ký tự).
const vl = (k, text, y, cue, color = PAPER, max = 110) => vline(k, text, y, cue, { size: Math.min(max, Math.floor(950 / (0.67 * [...text].length))), color });
// Cắt cảnh ngang 1920×1080 vào khung dọc (vframe tự lấp kín 9:16) + đẩy máy quay chậm trong cảnh con [t0, t1] (chống đứng hình).
function cam(k, cx, cy, fn, o = {}) {
  const t0 = o.t0 ?? 0, t1 = o.t1 ?? k.d, u = clamp((k.t - t0) / Math.max(0.8, t1 - t0));
  const x = o.x1 == null ? cx : lerp(cx, o.x1, ease(u)), y = o.y1 == null ? cy : lerp(cy, o.y1, ease(u));
  vframe(k, x, () => zoom(k, x, y, (o.z ?? 1) * (1 + (o.amt ?? 0.07) * u), fn), { s: o.s ?? 1.15, y0: o.y0 ?? 150 });
}

// ---------- vị trí ----------
// Ghế đẩu đầu ngõ (chung.js: NGO.ghe = 1500), cột đèn đường x 1600 (bóng đèn ở 1530, 330), lan can bờ kênh từ x 1560.
const G = { x: NGO.ghe, y: 905, s: 0.8 };            // mặt ghế ở y 905 − 120·0.8 = 809
const TOP = G.y - 120 * G.s;
const sangSom = (k, x = G.x, y = 760, r = 760) => shade(k, 0.38, [{ x, y, r, warm: 0.2 }], { vig: 0 });       // rạng sáng
const demDen = (k, a = 0.8) => shade(k, a, [NGO_DEN(700), { x: G.x - 20, y: TOP - 20, r: 260, warm: 1 }], { vig: 0 }); // đêm, đèn đường
const changVang = (k) => shade(k, 0.55, [{ x: 1400, y: 560, r: 900, warm: 0.6 }], { vig: 0 });

// Ngõ + ghế đẩu. o.time · o.bat (batSanh opts | false) · o.ro (rổ úp + gạch) · o.cho ('wake'|'sleep'|false) · o.den.
function ngoGhe(k, o = {}) {
  ngo(k, { time: o.time ?? 'dem', den: o.den });
  if (o.cho) choVang(k, 1668, 902, 0.95, { sleep: o.cho === 'sleep' });
  gheDau(k, G.x, G.y, G.s, { bat: o.bat === false ? false : (o.bat ?? true), ro: o.ro });
}

// ---------- con chó vàng nằm (buộc dây vào gốc cột đèn) ----------
// (x, y) = điểm giữa bụng trên mặt đất, quay trái (về phía ghế). o.sleep: gục đầu lên chân trước, mắt nhắm.
function choVang(k, x, y, s = 1, o = {}) {
  const { ctx } = k, t = k.gt ?? 0, c1 = '#c4903e', c2 = '#9c6c2a', c3 = '#e6c27e', sl = !!o.sleep;
  const breathe = 1 + 0.025 * Math.sin(t * (sl ? 1.6 : 2.6));
  // dây thừng: vòng cổ → gốc cột đèn
  const nx = x - 62 * s, ny = y - (sl ? 30 : 46) * s;
  ctx.strokeStyle = '#8a7656'; ctx.lineWidth = 3.5 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(nx + 6 * s, ny + 4 * s); ctx.quadraticCurveTo(x - 10 * s, y + 4 * s, NGO.den.x - 8, y - 40 * s); ctx.stroke();
  ctx.save(); ctx.translate(x, y); ctx.scale(-s, s);  // vẽ quay phải rồi lật
  P(ctx, 'rgba(0,0,0,0.25)', 0, () => ctx.ellipse(0, 2, 110, 10, 0, 0, TAU));
  // đuôi cong
  ctx.strokeStyle = LINE; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(-74, -18); ctx.quadraticCurveTo(-112, -24 + Math.sin(t * 2) * 3, -100, -4); ctx.stroke();
  ctx.strokeStyle = c1; ctx.lineWidth = 8; ctx.stroke();
  // thân nằm (hông sau tròn, ngực trước)
  ctx.save(); ctx.translate(0, -24); ctx.scale(1, breathe); ctx.translate(0, 24);
  P(ctx, c1, 3, () => { ctx.moveTo(-84, -4); ctx.bezierCurveTo(-92, -40, -60, -52, -20, -48); ctx.bezierCurveTo(20, -46, 46, -50, 62, -36); ctx.quadraticCurveTo(74, -18, 64, -2); ctx.lineTo(-70, 0); ctx.closePath(); });
  P(ctx, c3, 0, () => ctx.ellipse(10, -6, 54, 7, 0, 0, TAU));                          // bụng sáng
  P(ctx, c2, 2.5, () => ctx.ellipse(-50, -20, 30, 21, -0.2, 0, TAU));                  // đùi sau
  P(ctx, c1, 2.5, () => ctx.roundRect(-40, -8, 34, 10, 5));                             // bàn chân sau
  ctx.restore();
  // hai chân trước duỗi ra trước
  for (const [dx, col] of [[0, c2], [8, c1]]) P(ctx, col, 2.5, () => ctx.roundRect(46 + dx, -11, 52, 11, 5.5));
  // vòng cổ đỏ
  // đầu: thức thì ngẩng, ngủ thì gục lên chân trước
  ctx.save(); ctx.translate(sl ? 92 : 72, sl ? -16 : -46); ctx.rotate(sl ? 0.12 : -0.05 + Math.sin(t * 0.9) * 0.04);
  P(ctx, '#b8322a', 2.5, () => ctx.roundRect(-30, -2, 14, 26, 5));                      // vòng cổ
  P(ctx, c1, 3, () => ctx.ellipse(-2, -6, 26, 22, 0, 0, TAU));                         // sọ
  P(ctx, c3, 2.5, () => { ctx.moveTo(10, -10); ctx.quadraticCurveTo(40, -12, 44, 2); ctx.quadraticCurveTo(40, 12, 12, 12); ctx.closePath(); }); // mõm
  P(ctx, '#2a1e16', 0, () => ctx.ellipse(43, -2, 5.5, 4.5, 0, 0, TAU));                // mũi
  ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(42, 4); ctx.quadraticCurveTo(34, 10, 24, 8); ctx.stroke(); // miệng
  if (sl) { ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(4, -12); ctx.quadraticCurveTo(10, -9, 16, -12); ctx.stroke(); }
  else { P(ctx, '#1e1610', 0, () => ctx.ellipse(10, -12, 3.6, 4.2, 0, 0, TAU)); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(9, -13.5, 1.3, 0, TAU); ctx.fill(); }
  P(ctx, c2, 2.5, () => { ctx.moveTo(-16, -22); ctx.quadraticCurveTo(-4, -30, 2, -22); ctx.quadraticCurveTo(-2, 4, -12, 8); ctx.quadraticCurveTo(-24, -4, -16, -22); }); // tai cụp
  ctx.restore();
  ctx.restore();
}

// ---------- rổ tre (vẽ lại như gheDau o.ro, nhấc được) ----------
// (x, y) = tâm miệng rổ trên mặt ghế; lift px nhấc lên; tilt nghiêng; brick hòn gạch trên đáy rổ.
function roTre(k, x, y, s, lift = 0, tilt = 0, brick = true) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y - lift); ctx.rotate(tilt); ctx.scale(s * 0.85, s * 0.85);
  P(ctx, '#b89a5a', 3, () => { ctx.moveTo(-74, 0); ctx.bezierCurveTo(-74, -78, 74, -78, 74, 0); ctx.closePath(); });
  ctx.strokeStyle = '#7a6030'; ctx.lineWidth = 2;
  for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 16, -2); ctx.quadraticCurveTo(i * 12, -50, i * 5, -58); ctx.stroke(); }
  for (const yy of [-18, -36, -50]) { ctx.beginPath(); ctx.ellipse(0, yy, 70 - (-yy) * 0.6, 6, 0, Math.PI, TAU); ctx.stroke(); }
  P(ctx, '#9a7c40', 3, () => ctx.ellipse(0, 0, 74, 7, 0, 0, TAU));                      // vành rổ
  if (brick) { P(ctx, '#a8523a', 3, () => ctx.rect(-34, -82, 68, 24)); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-34, -64, 68, 6); }
  ctx.restore();
}
function gach(k, x, y, s = 1) { const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s * 0.85, s * 0.85); P(ctx, '#a8523a', 3, () => ctx.rect(-34, -24, 68, 24)); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-34, -6, 68, 6); ctx.restore(); }

// ---------- cửa sắt kéo (song đứng + giằng chéo) phủ lên ô cửa ----------
// x0..x1, y0..y1: vùng cửa; gap = [xa, xb] khe hở; a độ đậm (tiền cảnh tối).
function cuaSat(k, x0, x1, y0, y1, o = {}) {
  const { ctx } = k, step = o.step ?? 26, col = o.col ?? '#2a3a40', w = o.w ?? 5;
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (let x = x0; x <= x1; x += step) {
    if (o.gap && x > o.gap[0] && x < o.gap[1]) continue;
    ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke();
    if (x + step <= x1 && !(o.gap && x + step > o.gap[0] && x < o.gap[1])) { ctx.lineWidth = w * 0.5; ctx.beginPath(); ctx.moveTo(x, y0 + 30); ctx.lineTo(x + step, y1 - 30); ctx.moveTo(x + step, y0 + 30); ctx.lineTo(x, y1 - 30); ctx.stroke(); }
  }
  ctx.lineWidth = w * 1.4; ctx.beginPath(); ctx.moveTo(x0 - 10, y0); ctx.lineTo(x1 + 10, y0); ctx.moveTo(x0 - 10, y1); ctx.lineTo(x1 + 10, y1); ctx.stroke();
  ctx.restore();
}
// Đèn pin trong tay (x, y), hướng a; on 0..1 luồng sáng.
function denPin(k, x, y, a = 0, on = 1, len = 520) {
  const { ctx } = k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  if (on > 0) { const g = ctx.createLinearGradient(0, 0, len, 0); g.addColorStop(0, `rgba(255,236,180,${0.55 * on})`); g.addColorStop(1, 'rgba(255,236,180,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(18, -6); ctx.lineTo(len, -len * 0.22); ctx.lineTo(len, len * 0.22); ctx.lineTo(18, 6); ctx.closePath(); ctx.fill(); }
  P(ctx, '#3a3e44', 2.5, () => ctx.roundRect(-22, -6, 34, 12, 3));
  P(ctx, '#5a6068', 2.5, () => ctx.roundRect(10, -9, 12, 18, 3));
  P(ctx, on > 0 ? '#fff4c8' : '#8a9098', 0, () => ctx.ellipse(22, 0, 2.5, 7, 0, 0, TAU));
  ctx.restore();
}

// Bậc cửa ban đêm (chung.js bacCua, đèn trong nhà tắt) + tôi 12 tuổi ngồi sau cửa sắt kéo, nhìn qua khe, tay cầm đèn pin.
// o.ngu 0..1 ngủ gục · o.pin (đèn pin bật).
function sauCua(k, o = {}) {
  bacCua(k, { den: false });
  const n = o.ngu ?? 0;
  const i = ch(k, 905, 882, 262, { ...TOI_12, view: 'side', action: 'sit', face: n > 0.5 ? 'sleep' : 'calm', phase: 1.1, lean: 16 * n, tilt: 18 * n, look: 0.4,
    arms: n > 0.5 ? { r: [[6, 14], [4, 25]], l: [[5, 14], [2, 25]] } : { r: [[9, 6], [16, 2]], l: [[8, 7], [14, 3]] } });
  if (n > 0.5) denPin(k, 990, 878, 0.05, o.pin ?? 0.7, 360);   // đèn pin rơi, nằm trên bậc
  else denPin(k, i.hand[0] + 6, i.hand[1] - 2, -0.06, o.pin ?? 0);
  cuaSat(k, 712, 1094, 566, 884, { gap: [918, 970] });
}

// Cận mặt ghế đẩu lúc rạng sáng: bát sành sạch trơn (thìa ngang miệng bát) dồn về mép phải, BẢY HẠT CƠM xếp một hàng thẳng.
// p 0..1 đếm dần từng hạt (đốm sáng lướt qua).
function matGhe(k, p = 1) {
  ngo(k, { time: 'sang' });
  gheDau(k, G.x, G.y, G.s, { bat: false });
  batSanh(k, G.x + 40, TOP + 4, 0.42, { sach: true, thia: true });
  const { ctx } = k;
  for (let i = 0; i < 7; i++) {
    const gx = G.x - 55 + i * 9, gy = TOP + 3;            // hạt cơm phóng to hơn thật một chút cho đọc được ở khung dọc
    ctx.save(); ctx.translate(gx, gy); ctx.rotate(0.12);
    P(ctx, 'rgba(0,0,0,0.25)', 0, () => ctx.ellipse(0.6, 1.2, 3.8, 1.6, 0, 0, TAU));
    P(ctx, '#f6f2e6', 0.7, () => ctx.ellipse(0, 0, 3.8, 2.0, 0, 0, TAU), 'rgba(70,50,30,0.75)');
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.ellipse(-1, -0.7, 1.4, 0.6, 0, 0, TAU); ctx.fill();
    const glow = clamp(1 - Math.abs(p * 7.6 - i - 0.5));
    if (glow > 0) { ctx.globalAlpha = 0.55 * glow; ctx.fillStyle = '#fff2c0'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
}

function thumb(k) {
  vframe(k, G.x, () => zoom(k, G.x, TOP - 6, 3.2, () => { ngoGhe(k, { time: 'sang', bat: { sach: true, thia: true } }); sangSom(k); }));
  vline(k, 'BÁT CHÁO KHÔNG CÚNG AI', 250, 0, { size: 76, color: AMBER });
  vl(k, 'SÁNG RA', 410, 0, PAPER, 110);
  vl(k, 'SẠCH TRƠN?', 560, 0, COLD, 130);
}
const grain = (sc) => ({ ...sc, draw(k) { sc.draw(k); sepia(k, 0.72); } });

const video = {
  meta: {
    title: 'Rằm nào nhà tôi cũng nấu dư một bát cháo, sáng ra bát nào cũng sạch… #shorts',
    description: 'Rằm tháng Bảy nào, nhà tôi cũng nấu dư một bát cháo, đặt lên cái ghế đẩu ở đầu ngõ, không cúng ai. Vậy mà sáng mười sáu nào, cái bát cũng sạch trơn, cái thìa đặt ngang miệng bát. Mẹ tôi úp rổ, chèn gạch; tôi thức canh đến ngủ gục; sáng ra bát vẫn sạch, trên mặt ghế có bảy hạt cơm xếp thẳng hàng.\n\nBản đầy đủ: Cúng Cô Hồn | Năm Nào Bà Tôi Cũng Nấu Dư Một Bát Cháo, trên kênh Nhân Gian Chưa Kể.',
    footer: '📖 Truyện hư cấu dựa trên tục cúng cô hồn rằm tháng Bảy. Tên người, địa danh và tình tiết đều hư cấu.\n🕯️ Nhân Gian Chưa Kể: những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được.',
    links: [['▶ Bản đầy đủ: Cúng Cô Hồn', '178-cung-co-hon-bat-chao-du']],
    tags: ['cúng cô hồn', 'rằm tháng bảy', 'cúng cô hồn rằm tháng 7', 'cháo cúng cô hồn', 'bát cháo cô hồn', 'truyện ma', 'chuyện tâm linh', 'chuyện bà ngoại', 'shorts', 'nhân gian chưa kể'],
    hashtags: ['shorts', 'truyenma', 'cungcohon'],
    format: 'short', captions: true, gpu: true,
    style: 'clean', tts: 'omnivoice', omniVoice: 'default', speed: 0.95,
    lead: 0.1, tail: 0.35, pause: 0.25, transition: 'cut', camera: 0.03,
    scribble: false, sfxTransitions: false, sfxVolume: 0.45, paper: '#05060a', privacy: 'private',
    related: '178-cung-co-hon-bat-chao-du',
  },
  thumbnail: thumb,
  scenes: [
    {
      // 0–11 giây: tục nhà tôi (bát cháo dư không cúng ai) → cú bẻ: sáng mười sáu nào bát cũng sạch, thìa đặt ngang miệng bát.
      // Khung 0 = cận bát sạch + thìa trên ghế đẩu lúc rạng sáng, chữ hiện sẵn.
      say: '{a}Rằm tháng Bảy nào, nhà tôi cũng nấu dư một bát cháo, đặt lên cái ghế đẩu ở đầu ngõ. {b}Không cúng ai. {c}Vậy mà sáng mười sáu nào, cái bát cũng sạch trơn. {t}Cái thìa đặt ngang miệng bát.',
      sfx: [['wind', 0.05, 0.3], ['stinger', ['c', 0.1], 0.3]],
      draw(k) {
        const t1 = k.cue('a', 3.2), t3 = k.cue('c', 1.0);
        if (k.t < t1) {
          cam(k, G.x, TOP - 6, () => { ngoGhe(k, { time: 'sang', bat: { sach: true, thia: true } }); dust(k, 1380, 640, 260, 200, 14, 0.35); sangSom(k); }, { z: 3.2, amt: 0.1, t1 });
          vline(k, 'BÁT CHÁO KHÔNG CÚNG AI', L1, -1, { size: 76, color: AMBER });   // đo: rộng ~920px
          vl(k, 'SÁNG RA AI ĂN?', L2, 3, COLD, 110);
          return;
        }
        if (k.t < k.cue('b')) {
          // chạng vạng: bà đặt bát cháo nóng lên ghế đẩu đầu ngõ
          cam(k, 1440, 720, () => {
            ngoGhe(k, { time: 'chang', bat: { chao: 1, hot: 1 } });
            ch(k, 1385, 908, 320, { ...BA, view: 'side', face: 'calm', phase: 0.7, arms: { r: [[8, 9], [17, 15]], l: [[6, 10], [14, 16]] } });
            changVang(k);
          }, { z: 1.4, amt: 0.08, t0: t1, t1: k.cue('b') });
          vl(k, 'RẰM THÁNG BẢY NÀO', L1, -1, AMBER, 96);
          vl(k, 'CŨNG NẤU DƯ MỘT BÁT', L2, -1, PAPER, 90);
          return;
        }
        if (k.t < t3) {
          // đêm: bát cháo nằm một mình trên ghế, dưới đèn đường
          cam(k, G.x, 760, () => { ngoGhe(k, { time: 'dem', bat: { chao: 1, hot: 0.6 } }); demDen(k, 0.78); }, { z: 2.0, amt: 0.1, t0: k.cue('b'), t1: t3 });
          vl(k, 'KHÔNG CÚNG AI', L1, -1, AMBER, 110);
          vl(k, 'KHÔNG AI ĐƯỢC ĂN', L2, -1, COLD, 100);
          return;
        }
        if (k.t < k.cue('t')) {
          // rạng sáng mười sáu: bát sạch trơn
          cam(k, 1480, 760, () => { ngoGhe(k, { time: 'sang', bat: { sach: true, thia: true } }); sangSom(k, G.x, 700, 700); }, { z: 1.7, amt: 0.12, t0: t3, t1: k.cue('t'), x1: G.x });
          vl(k, 'SÁNG MƯỜI SÁU', L1, -1, AMBER, 110);
          vl(k, 'BÁT SẠCH TRƠN', L2, -1, COLD, 110);
          return;
        }
        // cận cái thìa nhôm nằm ngang miệng bát
        cam(k, G.x + 4, TOP - 30, () => { ngoGhe(k, { time: 'sang', bat: { sach: true, thia: true } }); sangSom(k, G.x, TOP - 30, 420); }, { z: 5.2, amt: 0.1, t0: k.cue('t') });
        vl(k, 'CÁI THÌA ĐẶT NGANG', L1, -1, AMBER, 100);
        vl(k, 'MIỆNG BÁT', L2, -1, COLD, 110);
      },
    },
    {
      // Mẹ làm cho ra nhẽ: buộc chó, úp rổ, chèn gạch → sáng ra gạch nguyên chỗ → nhấc rổ: bát sạch trơn.
      say: '{a}Mẹ tôi quyết làm cho ra nhẽ. Mẹ buộc con chó vàng nhà hàng xóm vào gốc cột, {r}úp cái rổ lên bát cháo, chèn một hòn gạch. {b}Sáng ra, hòn gạch vẫn nguyên chỗ cũ. {c}Mẹ nhấc rổ lên. {d}Bát sạch trơn.',
      sfx: [['click', ['r', 1.4], 0.35], ['creak', ['c', 0.2], 0.3], ['stinger', 'd', 0.3]],
      draw(k) {
        if (k.t < k.cue('r')) {
          cam(k, 1530, 760, () => {
            ngoGhe(k, { time: 'dem', bat: { chao: 1, hot: 0.5 }, cho: 'wake' });
            ch(k, 1395, 908, 315, { ...ME, view: 'side', face: 'angry', phase: 0.5, arms: { r: [[10, 4], [19, 8]], l: [[6, 10], [10, 20]] } });
            demDen(k, 0.74);
          }, { z: 1.45, amt: 0.08, t1: k.cue('r') });
          vl(k, 'MẸ BUỘC CON CHÓ', L1, -1, AMBER, 100);
          vl(k, 'VÀO GỐC CỘT', L2, -1, PAPER, 110);
          return;
        }
        if (k.t < k.cue('b')) {
          // cận: rổ úp lên bát, bàn tay mẹ đặt hòn gạch lên đáy rổ
          const d = k.at(k.cue('r', 0.3), 1.1, 'out');
          const by = TOP + 2 - 58 * G.s * 0.85 - 24 * (1 - d);   // đáy hòn gạch: hạ dần xuống đỉnh rổ
          cam(k, G.x + 10, TOP - 40, () => {
            ngoGhe(k, { time: 'dem', bat: false, cho: 'wake' });   // bát nằm dưới rổ (rổ úp kín)
            roTre(k, G.x, TOP + 2, G.s, 0, 0, false);
            gach(k, G.x, by, G.s);
            tayCan(k, G.x + 260, by - 120, G.x + 34, by - 22, { w: 17, skin: ME.skin, sleeve: ME.top, cuff: 60, pose: 'flat', taper: 1.3 });
            demDen(k, 0.7);
          }, { z: 3.6, amt: 0.08, t0: k.cue('r'), t1: k.cue('b') });
          vl(k, 'ÚP RỔ', L1, -1, AMBER, 120);
          vl(k, 'CHÈN GẠCH', L2, -1, COLD, 120);
          return;
        }
        if (k.t < k.cue('c')) {
          // rạng sáng: rổ, gạch nằm nguyên chỗ; chó vẫn ngủ ở gốc cột
          cam(k, 1560, 780, () => { ngoGhe(k, { time: 'sang', bat: false, ro: true, cho: 'sleep' }); sangSom(k, 1540, 760, 700); }, { z: 1.8, amt: 0.1, t0: k.cue('b'), t1: k.cue('c') });
          vl(k, 'SÁNG RA', L1, -1, AMBER, 120);
          vl(k, 'GẠCH NGUYÊN CHỖ CŨ', L2, -1, COLD, 96);
          return;
        }
        // mẹ nhấc rổ: bát sành sạch trơn, thìa đặt ngang miệng bát
        const up = k.at(k.cue('c', 0.15), 1.0, 'inOut');
        cam(k, G.x + 10, TOP - 40, () => {
          ngoGhe(k, { time: 'sang', bat: { sach: true, thia: true }, cho: 'sleep' });
          gach(k, G.x - 92, G.y + 2, G.s);
          const lift = 84 * up;
          roTre(k, G.x, TOP + 2, G.s, lift, -0.22 * up, false);
          tayCan(k, G.x + 260, TOP - 220 - lift, G.x + 70, TOP - 8 - lift, { w: 17, skin: ME.skin, sleeve: ME.top, cuff: 60, pose: 'grip', taper: 1.3 });
          sangSom(k, G.x, TOP - 30, 520);
        }, { z: 3.4, amt: 0.08, t0: k.cue('c') });
        vl(k, 'MẸ NHẤC RỔ LÊN', L1, -1, AMBER, 100);
        vl(k, 'BÁT SẠCH TRƠN', L2, 'd', COLD, 110);
      },
    },
    {
      // Tôi mười hai tuổi thức canh sau cửa sắt → hai giờ bát vẫn đầy → ba giờ ngủ gục.
      say: '{a}Năm mười hai tuổi, tôi quyết thức canh, ngồi sau cánh cửa sắt, nhìn qua khe. {b}Hai giờ sáng, bát vẫn đầy. {c}Ba giờ, tôi ngủ gục lúc nào không biết.',
      sfx: [['click', 0.3, 0.3], ['tick', 'b', 0.3], ['tick', ['b', 0.6], 0.25], ['tick', 'c', 0.3], ['tick', ['c', 0.6], 0.25]],
      draw(k) {
        const L = [{ x: 920, y: 760, r: 300, warm: 1 }, { x: 1700, y: 600, r: 600, warm: 0.6 }];
        if (k.t < k.cue('b')) {
          cam(k, 930, 740, () => { sauCua(k, { pin: 0.9 }); shade(k, 0.72, L, { vig: 0 }); }, { z: 1.7, amt: 0.1, t1: k.cue('b') });
          vl(k, 'MƯỜI HAI TUỔI', L1, -1, AMBER, 110);
          vl(k, 'TÔI THỨC CANH', L2, -1, PAPER, 110);
          return;
        }
        if (k.t < k.cue('c')) {
          // nhìn qua khe cửa sắt: ghế đẩu dưới đèn đường, bát vẫn đầy
          cam(k, G.x - 20, 790, () => {
            ngoGhe(k, { time: 'dem', bat: { chao: 1 } }); demDen(k, 0.8);
            cuaSat(k, 1150, 1850, 300, 1200, { step: 120, w: 26, col: 'rgba(14,16,20,0.92)', gap: [1420, 1600] });
          }, { z: 1.9, amt: 0.1, t0: k.cue('b'), t1: k.cue('c') });
          vl(k, 'HAI GIỜ SÁNG', L1, -1, AMBER, 110);
          vl(k, 'BÁT VẪN ĐẦY', L2, -1, COLD, 110);
          return;
        }
        const n = k.at(k.cue('c', 0.6), 1.4, 'inOut');
        cam(k, 930, 760, () => { sauCua(k, { ngu: n, pin: 0.7 }); shade(k, 0.76, [{ x: 1000, y: 860, r: 300, warm: 1 }, L[1]], { vig: 0 }); }, { z: 1.8, amt: 0.1, t0: k.cue('c') });
        vl(k, 'BA GIỜ', L1, -1, AMBER, 120);
        vl(k, 'TÔI NGỦ GỤC', L2, -1, COLD, 120);
      },
    },
    {
      // Năm giờ tôi chạy ra: bát sạch → trên mặt ghế bảy hạt cơm xếp thành một hàng thẳng tắp.
      say: '{a}Năm giờ, tôi chạy ra. Bát sạch. {b}Trên mặt ghế đẩu có bảy hạt cơm, xếp thành một hàng thẳng tắp.',
      sfx: [['creak', 0.1, 0.3], ['heartbeat', 'b', 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) {
          const u = k.at(0.1, 2.2, 'linear');
          cam(k, 1330, 760, () => {
            ngoGhe(k, { time: 'sang', bat: { sach: true, thia: true }, cho: false });
            ch(k, lerp(1150, 1400, u), 908, 262, { ...TOI_12, view: 'side', action: u < 1 ? 'walk' : 'stand', face: u < 1 ? 'fear' : 'shock', phase: 1.1, arms: u < 1 ? 'down' : 'chest' });
            sangSom(k, 1400, 720, 760);
          }, { z: 1.3, amt: 0.06, t1: k.cue('b'), x1: 1440 });
          vl(k, 'NĂM GIỜ SÁNG', L1, -1, AMBER, 110);
          vl(k, 'BÁT SẠCH', L2, k.cue('a', 1.6), COLD, 120);
          return;
        }
        const p = k.at(k.cue('b', 1.4), 2.4, 'linear');
        cam(k, G.x - 22, TOP - 4, () => { matGhe(k, p); sangSom(k, G.x - 10, TOP - 10, 300); }, { z: 7.2, amt: 0.1, t0: k.cue('b'), x1: G.x - 8 });
        vl(k, 'BẢY HẠT CƠM', L1, -1, AMBER, 120);
        vl(k, 'XẾP THẲNG MỘT HÀNG', L2, -1, COLD, 100);
      },
    },
    {
      // Câu cuối vòng về câu đầu: rằm nào cũng một bát, không cúng ai → "Vậy ai ăn bát cháo ấy?" → khung cuối là khung đầu.
      say: '{a}Rằm nào cũng một bát cháo, không cúng ai. {b}Vậy ai ăn bát cháo ấy?',
      tail: 0.6,
      sfx: [['wind', 'a', 0.3], ['heartbeat', 'b', 0.35]],
      draw(k) {
        if (k.t < k.cue('b')) {
          cam(k, 1420, 700, () => { ngoGhe(k, { time: 'dem', bat: { chao: 1, hot: 1 } }); demDen(k, 0.8); }, { z: 1.15, amt: 0.1, t1: k.cue('b'), x1: 1470 });
          vl(k, 'RẰM NÀO CŨNG MỘT BÁT', L1, -1, AMBER, 90);
          vl(k, 'KHÔNG CÚNG AI', L2, -1, PAPER, 110);
          return;
        }
        cam(k, G.x, TOP - 6, () => { ngoGhe(k, { time: 'sang', bat: { sach: true, thia: true } }); dust(k, 1380, 640, 260, 200, 14, 0.35); sangSom(k); }, { z: 3.2, amt: 0.1, t0: k.cue('b') });
        vl(k, 'VẬY AI ĂN', L1, -1, AMBER, 120);
        vl(k, 'BÁT CHÁO ẤY?', L2, -1, COLD, 120);
      },
    },
  ],
};

video.scenes = video.scenes.map(grain);
export default video;
