// Hình chương 4 "Đêm giỗ có bão" (cao trào, s21–s24) + chương 5 "Câu Nói Dở" (s25–s29b) — Tấm Gương.
// Lời ở video.js; bộ hình chung (nhân vật, buongBa, guongNhin, goiEn, guong, namQuay, langBien, moGio, bao) ở chung.js.
// Khung dọc: vẽ trên thế giới 1920×1080, doc() chiếu vào khung dọc. Mọi cảnh của file này đặt vx: 960 và tự cầm máy quay
// bằng cam()/camK() (điểm thế giới (x, y) hiện ở giữa dải hình, phóng s) — phụ đề cứng ở y thế giới ≈ cy + 464/s.
// Hồi tưởng 1983 phủ cold(k); 1959 ấm, không cold. Đúng MỘT khoảnh khắc "không thể" (s21c): bóng mờ ≤ 0.45, không mặt.
// Đêm giỗ 1999 → hết ngày hôm sau bà mặc áo cánh xanh nhạt ngày cưới, búi tóc cài trâm bạc (s20b) → BA_D.
import { shade, cold, quote, tag, chapter } from '/channel/nhan-gian.js';
import {
  AMBER, COLD, BA, BA_83, BA_59, ONG, ONG_59, TOI, CHU_NO, THIN_83,
  ch, lie, after, black, zoom, namQuay, goiEn, buongBa, BUONG, guongNhin, langBien, moGio, bao,
  tayCan,
} from './chung.js';

// ---------- hàm phụ ----------
const TAU = Math.PI * 2, LINE = '#2c1f17';
function P(ctx, fill, lw, fn, stroke = LINE) { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
const R = (k, i) => k.rand(i);
const T = (k) => k.gt ?? 0;
const cl = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, p) => a + (b - a) * p;
// Tiến độ theo thời gian thật từ giây t0, dài dur.
const tien = (k, t0, dur, e = 'inOut') => k.ease[e](cl((k.t - t0) / Math.max(0.01, dur)));
const hex = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a, b, u) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; };
const dk = (c, d) => { const [r, g, b] = hex(c), f = 1 - d; return `rgb(${Math.round(r * f)},${Math.round(g * f)},${Math.round(b * f)})`; };
// Chớp: cường độ 0..1 của một tia chớp bắt đầu ở giây t0 (nháy đôi như k.flash).
const chop = (k, t0, dur = 0.8) => { const u = (k.t - t0) / dur; return u < 0 || u > 1 ? 0 : (1 - u) ** 2 * (u < 0.12 || u > 0.28 ? 1 : 0.35); };
// Bà khóc không thành tiếng: vai rung từng hồi (đưa vào namQuay shake).
const nac = (k) => 2.4 * Math.max(0, Math.sin(T(k) * 2.1)) ** 2;

// Máy quay riêng (cảnh đặt vx: 960): điểm thế giới (x, y) ở giữa dải hình, phóng s.
const cam = (k, x, y, s, fn) => k.group({ x: 960, y: 540, s }, () => k.group({ x: -x, y: -y }, fn));
// Mốc máy quay [[mốc (giây | cue | [cue, lệch]), x, y, s], …] → nội suy mượt.
function kam(k, keys) {
  const ts = keys.map((q) => (Array.isArray(q[0]) ? k.cue(q[0][0], q[0][1]) : k.cue(q[0])));
  let i = 0; while (i < keys.length - 1 && k.t >= ts[i + 1]) i++;
  const a = keys[i], b = keys[i + 1];
  if (!b || k.t <= ts[i]) return a.slice(1);
  const u = k.ease.inOut(cl((k.t - ts[i]) / Math.max(0.01, ts[i + 1] - ts[i])));
  return [1, 2, 3].map((j) => lerp(a[j], b[j], u));
}
const camK = (k, keys, fn) => { const [x, y, s] = kam(k, keys); cam(k, x, y, s, fn); };
// shade() phủ tối vùng thế giới −300..2220 × −300..1500 (máy quay thu nhỏ / hạ thấp không lộ mép sáng).
function shade2(k, a, lights, o = {}) {
  const W = k.W, H = k.H; k.W = 2520; k.H = 1800;
  try { k.group({ x: -300, y: -300 }, () => shade(k, a, lights.map((l) => ({ ...l, x: l.x + 300, y: l.y + 300 })), o)); } finally { k.W = W; k.H = H; }
}
// Tối sập (chuyển cảnh con): phủ đen a.
const dip = (k, a) => { if (a > 0.003) { k.ctx.fillStyle = `rgba(0,0,0,${a})`; k.ctx.fillRect(-600, -600, 3200, 2400); } };

// ---------- nhân vật riêng ----------
const BA_D = { ...BA, top: '#a8b8c8', topStyle: 'canh', hat: null };   // bà đêm giỗ 1999 và hôm sau: áo cánh xanh nhạt ngày cưới
const BA_N = { ...BA, hat: null };                                      // bà ngày thường trong buồng
const LANG_83 = { kind: 'man', skin: '#b08a68', hair: 'short', hairColor: '#1e1610', top: '#5a5a4a', topStyle: 'baba', pants: '#2a2a22', roll: true, shoes: '#b08a68', hat: 'non', hatColor: '#a8966a' }; // người làng 1983

// ---------- buồng bà ----------
const BED_Y = 790, BA_X = 1540, BA_H = 360, TOI_X = 900;
const LAMP = { x: 640, y: 628, r: 560, warm: 1, flicker: 1 };
const WIN = { x: 1090, y: 290, r: 460 };
// Đèn dầu trên bàn (thay oil của buongBa): lit 0..1 ngọn lửa (0 = tắt, còn bấc đen), smoke 0..1 làn khói sau khi tắt.
function den(k, x, y, s = 0.8, lit = 1, smoke = 0) {
  const { ctx } = k, f = 1 + 0.08 * Math.sin(T(k) * 13) + 0.05 * Math.sin(T(k) * 31);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#8a5a2a', 3, () => { ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(22, -14); ctx.lineTo(-22, -14); ctx.closePath(); });
  P(ctx, '#a8732f', 3, () => ctx.ellipse(0, -34, 40, 24, 0, 0, TAU));
  P(ctx, '#6b4420', 3, () => ctx.rect(-16, -66, 32, 10));
  P(ctx, '#2a1a10', 0, () => ctx.rect(-3, -76, 6, 10));
  if (lit > 0.02) {
    ctx.save(); ctx.translate(0, -70); ctx.scale(lit, lit);
    ctx.fillStyle = '#ffa733'; ctx.beginPath(); ctx.moveTo(0, -42 * f); ctx.bezierCurveTo(12, -25, 10, -4, 0, 0); ctx.bezierCurveTo(-10, -4, -12, -25, 0, -42 * f); ctx.fill();
    ctx.fillStyle = '#fff4c8'; ctx.beginPath(); ctx.moveTo(0, -28 * f); ctx.bezierCurveTo(5, -18, 5, -6, 0, -4); ctx.bezierCurveTo(-5, -6, -5, -18, 0, -28 * f); ctx.fill();
    ctx.restore();
  }
  P(ctx, 'rgba(255,236,200,0.16)', 2.5, () => { ctx.moveTo(-14, -66); ctx.bezierCurveTo(-40, -86, -36, -120, -12, -138); ctx.lineTo(-14, -156); ctx.lineTo(14, -156); ctx.lineTo(12, -138); ctx.bezierCurveTo(36, -120, 40, -86, 14, -66); ctx.closePath(); }, 'rgba(255,236,200,0.6)');
  if (smoke > 0.01) { ctx.strokeStyle = `rgba(210,210,215,${0.5 * smoke})`; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); for (let j = 0; j < 16; j++) { const yy = -78 - j * 12, xx = Math.sin(T(k) * 1.6 + j * 0.55) * j * 1.5; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
}
// Ô cửa sổ buồng (1000–1180 × 200–360): o.time 'day' (o.sun 0..1) hoặc đêm (o.dawn 0..1 rạng dần), o.fl chớp, o.rain, o.halo (trăng có quầng — điềm bão).
function cuaSo(k, o = {}) {
  const { ctx } = k, fl = o.fl ?? 0, t = T(k);
  const base = o.time === 'day' ? mix('#9aaab4', '#d0dce0', o.sun ?? 0) : mix('#141a22', '#7e94a8', o.dawn ?? 0);
  ctx.save(); ctx.beginPath(); ctx.rect(1003, 203, 174, 154); ctx.clip();
  ctx.fillStyle = base; ctx.fillRect(1000, 200, 180, 160);
  if (o.halo) { ctx.strokeStyle = 'rgba(230,220,190,0.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(1130, 245, 30, 0, TAU); ctx.stroke(); P(ctx, '#e8dcb8', 0, () => ctx.arc(1130, 245, 9, 0, TAU)); }
  if (fl > 0) { ctx.fillStyle = `rgba(235,242,255,${Math.min(1, fl)})`; ctx.fillRect(1000, 200, 180, 160); }
  if (o.rain) { ctx.strokeStyle = 'rgba(200,212,228,0.45)'; ctx.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = 990 + ((R(k, i + 900) * 220 + t * 260) % 220), y = 180 + ((R(k, i + 901) * 220 + t * 620) % 220); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 9, y + 26); ctx.stroke(); } }
  ctx.restore();
  ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1090, 200); ctx.lineTo(1090, 360); ctx.moveTo(1000, 280); ctx.lineTo(1180, 280); ctx.stroke();
}
// Xoá cái gối giữa mà buongBa luôn vẽ (khi gối đang ở trong tay bà): vá lại vách ván + chiếu.
function xoaGoi(k, time) {
  const { ctx } = k, d = { day: 0, dawn: 0.25, night: 0.45, storm: 0.55 }[time], x0 = 1130, x1 = 1350;
  ctx.fillStyle = dk('#8a6a48', d); ctx.fillRect(x0, 690, x1 - x0, 99);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, 690, x1 - x0, 98); ctx.clip(); ctx.strokeStyle = dk('#6a4e34', d); ctx.lineWidth = 4;
  for (let x = -300; x < 2220; x += 70) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x + 6, 1000); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = dk('#c8b890', d); ctx.fillRect(x0, 789, x1 - x0, 11);
  ctx.strokeStyle = LINE; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x0, 788); ctx.lineTo(x1, 788); ctx.stroke();
  ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(x0, 800); ctx.lineTo(x1, 800); ctx.stroke();
}
// Buồng bà: buongBa + đèn dầu tự vẽ + cửa sổ + phủ tối. o: time, lamp 0..1, smoke, fl, dawn, sun, rain, halo, goi, guong, a, win, lights, color, noGoi.
function phong(k, o = {}, fn) {
  const lit = o.lamp ?? 1, time = o.time ?? 'storm';
  buongBa(k, { time, lamp: false, goi: o.goi, guong: o.guong, net: 0 }, () => { if (o.noGoi) xoaGoi(k, time); den(k, BUONG.lamp.x, 700, 0.8, lit, o.smoke ?? 0); fn?.(); });
  cuaSo(k, { ...o, time });
  const L = [];
  if (lit > 0.02) L.push({ ...LAMP, r: LAMP.r * (0.35 + 0.65 * lit) });
  L.push({ ...WIN, r: WIN.r * (o.win ?? 1) }, ...(o.lights ?? []));
  shade2(k, o.a ?? 0.8, L, { vig: o.vig ?? 0.6, color: o.color });
}
// Bà nằm quay lưng (namQuay) + trâm bạc cài búi tóc.
function namBa(k, x, y, h, o = {}) {
  const sh = o.shake ?? 0;
  const nq = namQuay(k, x, y, h, { hair: o.hair ?? BA.hairColor, skin: o.skin ?? BA.skin, top: o.top ?? BA_D.top, blanket: o.blanket ?? '#6a4a4a', shake: sh });
  if (o.tram) {
    const { ctx } = k, [bx, by] = nq.bun; // trâm cắm chéo qua búi tóc
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = LINE; ctx.lineWidth = h * 0.016 + 3; ctx.beginPath(); ctx.moveTo(bx - h * 0.075, by + h * 0.03); ctx.lineTo(bx + h * 0.07, by - h * 0.03); ctx.stroke();
    ctx.strokeStyle = '#dfe4e8'; ctx.lineWidth = h * 0.016; ctx.stroke();
    P(ctx, '#eef2f4', 1.5, () => ctx.arc(bx + h * 0.075, by - h * 0.032, h * 0.015, 0, TAU));
    ctx.restore();
  }
}
// Vệt chớp từ cửa sổ rọi thẳng vào tấm gương (vẽ sau shade).
function tiaChop(k, fl) {
  if (fl <= 0.01) return;
  const { ctx } = k; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(1090, 280, 360, 490); g.addColorStop(0, `rgba(200,220,255,${0.42 * fl})`); g.addColorStop(1, `rgba(200,220,255,${0.16 * fl})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(1003, 205); ctx.lineTo(1003, 357); ctx.lineTo(470, 660); ctx.lineTo(250, 320); ctx.closePath(); ctx.fill();
  const r = ctx.createRadialGradient(360, 487, 10, 360, 487, 250); r.addColorStop(0, `rgba(230,240,255,${0.75 * fl})`); r.addColorStop(1, 'rgba(230,240,255,0)'); ctx.fillStyle = r; ctx.fillRect(100, 230, 520, 520);
  ctx.restore();
}

// Người nằm nghiêng mặt nhìn ra (đầu trái, xoay r ≈ −1,3 thay vì −90° của lie() cho mặt bớt ngang): tâm đầu tại (hx, hy).
const HEADF = { man: 0.7225, woman: 0.7225, kid: 0.682, old: 0.7227 };
function nghieng(k, hx, hy, h, Pr, o = {}) {
  const r = o.r ?? -1.3, d = (HEADF[Pr.kind] ?? 0.72) * h;
  k.group({ x: hx - d * Math.sin(r), y: hy + d * Math.cos(r), r }, () => ch(k, 0, 0, h, { ...Pr, view: 'front', arms: o.arms ?? 'chest', shadow: false, vw: 0, ...o.p }));
}

// ---------- nhìn từ trong gương ----------
// guongNhin của chung.js, nhưng bà / bóng / tôi tự vẽ lại (bà mặc áo cánh xanh + trâm đêm giỗ), cộng ánh rạng, chớp, tối.
// o.ba 'back' | 'face' | false · o.baP preset khi 'face' · o.baFace, o.tears · o.top/hair/tram/shake khi 'back' · o.bong ≤ 0.5 · o.toi 'sit' · o.fl · o.dawn · o.dim · o.lamp
const LONG = (ctx) => { ctx.beginPath(); ctx.roundRect(438, 118, 1044, 804, [120, 120, 12, 12]); };
function guongDem(k, o = {}) {
  const { ctx } = k, fl = o.fl ?? 0;
  guongNhin(k, { toi: false, ba: false, bong: 0, goi: o.goi ?? {}, lamp: o.lamp, flash: 0 });
  ctx.save(); LONG(ctx); ctx.clip();
  if (o.ba === 'back') namBa(k, 1000, 640, 420, { top: o.top, hair: o.hair, blanket: '#6a4a4a', shake: o.shake, tram: o.tram });
  if (o.ba === 'face') {
    P(ctx, '#cfc6b4', 3, () => ctx.ellipse(915, 690, 130, 36, 0, 0, TAU));
    nghieng(k, 940, 630, 330, o.baP ?? BA_D, { p: { face: o.baFace ?? 'calm', tears: o.tears ?? 0 } });
    P(ctx, '#6a4a4a', 3, () => { ctx.moveTo(1030, 720); ctx.quadraticCurveTo(1010, 610, 1100, 598); ctx.lineTo(1300, 610); ctx.quadraticCurveTo(1330, 670, 1310, 724); ctx.closePath(); });
  }
  const bg = Math.min(0.5, o.bong ?? 0);
  if (bg > 0) { // bóng một người nằm nghiêng ở chỗ giữa, quay về phía lưng bà — mờ, không mặt (cùng hình với guongNhin)
    ctx.save(); ctx.globalAlpha = bg; ctx.filter = 'blur(4px)';
    P(ctx, '#0a0c10', 0, () => { ctx.moveTo(700, 760); ctx.quadraticCurveTo(760, 660, 960, 668); ctx.quadraticCurveTo(1200, 676, 1320, 748); ctx.quadraticCurveTo(1040, 786, 700, 760); });
    P(ctx, '#0a0c10', 0, () => ctx.arc(800, 690, 50, 0, TAU));
    ctx.restore();
  }
  if (o.toi === 'sit') ch(k, 1250, 960, 300, { ...TOI, view: 'front', action: 'sit', face: o.toiFace ?? 'fear', arms: 'chest', vw: 0 });
  ctx.fillStyle = 'rgba(80,120,120,0.1)'; ctx.fillRect(400, 80, 1120, 880);
  if (o.dawn) { const g = ctx.createRadialGradient(520, 160, 20, 520, 160, 1000); g.addColorStop(0, `rgba(195,210,230,${0.4 * o.dawn})`); g.addColorStop(1, `rgba(150,170,200,${0.08 * o.dawn})`); ctx.fillStyle = g; ctx.fillRect(400, 80, 1120, 880); }
  if (fl > 0) { ctx.fillStyle = `rgba(220,235,255,${0.55 * fl})`; ctx.fillRect(400, 80, 1120, 880); }
  if (o.dim) { ctx.fillStyle = `rgba(4,6,10,${o.dim})`; ctx.fillRect(400, 80, 1120, 880); }
  ctx.restore();
  shade(k, 0, [], { vig: 0.5 });
}

// ---------- cận cảnh ----------
// Gối thêu đôi chim én nhìn gần từ trên xuống. Tâm (x, y), rộng ~520·s. o.dent lõm chỗ gối đầu · o.wet ướt (vệt nước + giọt)
// · o.salt muối khô trắng li ti · o.glint muối lấp lánh.
function goiCan(k, x, y, s = 1, o = {}) {
  const { ctx } = k, w = 260, h = 125, dn = o.dent ?? 0, wet = o.wet ?? 0, salt = o.salt ?? 0;
  const shape = () => { ctx.moveTo(-w, -h); ctx.bezierCurveTo(-w * 0.55, -h + 34, w * 0.55, -h + 34, w, -h); ctx.bezierCurveTo(w - 40, -h * 0.4, w - 40, h * 0.4, w, h); ctx.bezierCurveTo(w * 0.55, h - 34, -w * 0.55, h - 34, -w, h); ctx.bezierCurveTo(-w + 40, h * 0.4, -w + 40, -h * 0.4, -w, -h); ctx.closePath(); };
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.filter = 'blur(12px)'; ctx.fillStyle = 'rgba(20,12,6,0.5)'; ctx.translate(12, 18); ctx.beginPath(); shape(); ctx.fill(); ctx.restore();
  P(ctx, wet > 0.3 ? '#dcd4c4' : '#ece4d4', 4, shape);
  ctx.save(); ctx.beginPath(); shape(); ctx.clip();
  ctx.save(); ctx.scale(1, h / w); const g = ctx.createRadialGradient(-50, -60, 30, 0, 0, w * 1.02); g.addColorStop(0, 'rgba(255,255,255,0.32)'); g.addColorStop(0.55, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(70,44,20,0.55)'); ctx.fillStyle = g; ctx.fillRect(-w, -w, 2 * w, 2 * w); ctx.restore();
  ctx.strokeStyle = 'rgba(110,86,62,0.55)'; ctx.lineWidth = 3; for (const [cx, cy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ctx.beginPath(); ctx.moveTo(cx * (w - 14), cy * (h - 12)); ctx.quadraticCurveTo(cx * (w - 50), cy * (h - 30), cx * (w - 96), cy * (h - 34)); ctx.moveTo(cx * (w - 18), cy * (h - 8)); ctx.quadraticCurveTo(cx * (w - 40), cy * (h - 40), cx * (w - 60), cy * (h - 70)); ctx.stroke(); }
  if (dn > 0) { // lõm như có người vừa gối đầu: bóng giữa + nếp nhăn toả ra
    const d = ctx.createRadialGradient(16, -8, 10, 16, -8, 160); d.addColorStop(0, `rgba(70,52,36,${0.45 * dn})`); d.addColorStop(1, 'rgba(70,52,36,0)'); ctx.fillStyle = d; ctx.beginPath(); ctx.ellipse(16, -8, 170, 96, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = `rgba(90,70,50,${0.5 * dn})`; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.3; ctx.beginPath(); ctx.moveTo(16 + Math.cos(a) * 70, -8 + Math.sin(a) * 40); ctx.quadraticCurveTo(16 + Math.cos(a + 0.2) * 110, -8 + Math.sin(a + 0.2) * 64, 16 + Math.cos(a) * 150, -8 + Math.sin(a) * 86); ctx.stroke(); }
  }
  // đôi chim én thêu chỉ xanh ở hai góc dưới
  ctx.strokeStyle = '#3a5a8a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const [bx, by, f] of [[-160, 62, 1], [150, 70, -1]]) { ctx.save(); ctx.translate(bx, by); ctx.scale(2.4, 2.4); ctx.lineWidth = 2.1; ctx.beginPath(); ctx.moveTo(-16 * f, 4); ctx.quadraticCurveTo(-4 * f, -8, 0, 0); ctx.quadraticCurveTo(6 * f, -10, 18 * f, -2); ctx.moveTo(0, 0); ctx.lineTo(4 * f, 10); ctx.moveTo(4 * f, 10); ctx.lineTo(9 * f, 13); ctx.moveTo(4 * f, 10); ctx.lineTo(0, 14); ctx.stroke(); ctx.restore(); }
  if (wet > 0) { // vệt nước biển loang + ánh nước + giọt đọng
    ctx.save(); ctx.globalAlpha = wet;
    ctx.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU, rr = 1 + 0.16 * Math.sin(a * 3 + 1) + 0.09 * Math.sin(a * 5 + 2); const px = 14 + Math.cos(a) * 150 * rr, py = -6 + Math.sin(a) * 84 * rr; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath();
    ctx.fillStyle = 'rgba(58,74,90,0.45)'; ctx.fill(); ctx.strokeStyle = 'rgba(46,58,72,0.6)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = 'rgba(235,245,255,0.75)'; ctx.lineWidth = 3.5; for (const [ax, ay, r0] of [[-40, -30, 40], [60, 10, 30], [-10, 30, 24]]) { ctx.beginPath(); ctx.arc(ax, ay, r0, 3.6, 4.6); ctx.stroke(); }
    ctx.fillStyle = 'rgba(225,238,250,0.95)'; for (let i = 0; i < 9; i++) { const px = 14 + (R(k, i + 960) - 0.5) * 260, py = -6 + (R(k, i + 961) - 0.5) * 140; ctx.beginPath(); ctx.ellipse(px, py, 5, 7, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  if (salt > 0) { // muối khô trắng li ti đúng chỗ gối đầu
    ctx.save(); ctx.globalAlpha = salt; ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 90; i++) { const a = R(k, i + 300) * TAU, rr = Math.sqrt(R(k, i + 301)); ctx.beginPath(); ctx.arc(14 + Math.cos(a) * 140 * rr, -6 + Math.sin(a) * 76 * rr, 2 + R(k, i + 302) * 2.6, 0, TAU); ctx.fill(); }
    ctx.restore();
    const gl = o.glint ?? 0;
    if (gl > 0) for (let i = 0; i < 90; i += 6) { // hạt muối lấp lánh
      const a = R(k, i + 300) * TAU, rr = Math.sqrt(R(k, i + 301)), px = 14 + Math.cos(a) * 140 * rr, py = -6 + Math.sin(a) * 76 * rr;
      const tw = Math.max(0, Math.sin(T(k) * 2.4 + i * 1.7)) * gl * salt, r = 12 * tw;
      if (r < 1) continue;
      ctx.fillStyle = `rgba(255,255,255,${0.9 * tw})`; ctx.beginPath(); ctx.moveTo(px, py - r); ctx.lineTo(px + r * 0.2, py - r * 0.2); ctx.lineTo(px + r, py); ctx.lineTo(px + r * 0.2, py + r * 0.2); ctx.lineTo(px, py + r); ctx.lineTo(px - r * 0.2, py + r * 0.2); ctx.lineTo(px - r, py); ctx.lineTo(px - r * 0.2, py - r * 0.2); ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
  ctx.restore();
}
// Cái gối đặt trên chiếu (cận, nhìn từ trên): o.x, o.y, o.s, dent, wet, salt, glint, sy (lật: 0..1 dẹt → phẳng), lift, blanket.
function canGoi(k, o = {}) {
  const { ctx } = k, x = o.x ?? 960, y = o.y ?? 600, s = o.s ?? 1;
  ctx.fillStyle = '#8a7650'; ctx.fillRect(-300, -300, 2520, 1680);
  ctx.strokeStyle = 'rgba(60,44,26,0.35)'; ctx.lineWidth = 3; for (let yy = -300; yy < 1380; yy += 20) { ctx.beginPath(); ctx.moveTo(-300, yy); ctx.lineTo(2220, yy + 8); ctx.stroke(); }
  ctx.fillStyle = 'rgba(140,50,40,0.16)'; for (let yy = -250; yy < 1380; yy += 250) ctx.fillRect(-300, yy, 2520, 24);
  P(ctx, o.blanket ?? '#6a4a4a', 3, () => { ctx.moveTo(1470, -300); ctx.quadraticCurveTo(1330, 420, 1410, 1380); ctx.lineTo(2300, 1380); ctx.lineTo(2300, -300); ctx.closePath(); });
  ctx.save(); ctx.translate(x, y + (o.lift ?? 0)); ctx.scale(1, o.sy ?? 1); ctx.translate(-x, -y);
  goiCan(k, x, y, s, o);
  ctx.restore();
}
// Cánh tay + bàn tay cận cảnh: vai (x0, y0) → cổ tay (x1, y1). o.skin, o.sleeve (màu tay áo), o.sleeveLen 0..1, o.w độ dày, o.point (ngón trỏ duỗi), o.wet (giọt nước ở đầu ngón).
function tay(k, x0, y0, x1, y1, o = {}) {
  tayCan(k, x0, y0, x1, y1, { w: o.w ?? 56, skin: o.skin ?? TOI.skin, sleeve: o.sleeve, sleeveLen: o.sleeveLen, pose: o.pose ?? (o.point ? 'point' : 'flat'), mirror: o.mirror, old: o.old, wet: o.wet, taper: o.taper });
}
// Cận mặt người nằm nghiêng (đầu trái), gối dưới đầu, chăn đắp — như mat() tập 142 nhưng nằm. Nền buồng tối, đèn xa.
function matNam(k, Pr, o = {}) {
  const { ctx } = k;
  black(k, '#120e0c');
  zoom(k, 960, 560, o.z ?? 2.1, () => {
    ctx.fillStyle = '#3a2c20'; ctx.fillRect(400, 100, 1100, 470);
    ctx.strokeStyle = 'rgba(20,14,10,0.6)'; ctx.lineWidth = 4; for (let x = 420; x < 1500; x += 70) { ctx.beginPath(); ctx.moveTo(x, 100); ctx.lineTo(x + 4, 570); ctx.stroke(); }
    P(ctx, '#7a6a4a', 0, () => ctx.rect(400, 570, 1100, 500));
    P(ctx, '#cfc6b4', 3, () => ctx.ellipse(925, 640, 150, 40, 0, 0, TAU));
    nghieng(k, 960, 565, 330, Pr, { r: -1.25, p: { face: o.face ?? 'cry', tears: o.tears ?? 1 } });
    P(ctx, o.blanket ?? '#5a4a5a', 3, () => { ctx.moveTo(1050, 700); ctx.quadraticCurveTo(1040, 560, 1130, 540); ctx.lineTo(1520, 520); ctx.lineTo(1520, 720); ctx.closePath(); });
  });
  shade(k, 0.6, [{ x: 960, y: 520, r: 540, warm: 1, flicker: 1 }], { vig: 0.65 });
}
// Mặt bà trong lòng gương (toạ độ tâm gương, khung ~240×340): ngồi thẳng (đầu-vai).
function matGuong(k, Pr, face, o = {}) {
  const { ctx } = k;
  ctx.fillStyle = o.bg ?? '#5a4a3a'; ctx.fillRect(-140, -200, 280, 400);
  ch(k, 0, 250, 330, { ...Pr, view: 'front', face, arms: 'down', tears: o.tears ?? 0, shadow: false, vw: 0 });
  if (o.warm) { const g = ctx.createRadialGradient(-60, -40, 10, -60, -40, 260); g.addColorStop(0, 'rgba(255,200,130,0.28)'); g.addColorStop(1, 'rgba(255,200,130,0)'); ctx.fillStyle = g; ctx.fillRect(-140, -200, 280, 400); }
}
// Mặt bà nằm trong lòng gương (đầu trái, nằm nghiêng nhìn ra), gối dưới đầu.
function matNamGuong(k, Pr, face, o = {}) {
  const { ctx } = k;
  ctx.fillStyle = o.bg ?? '#3e3428'; ctx.fillRect(-140, -200, 280, 400);
  P(ctx, '#7a6a4a', 0, () => ctx.rect(-140, 60, 280, 140));
  P(ctx, '#cfc6b4', 2.5, () => ctx.ellipse(-20, 74, 110, 30, 0, 0, TAU));
  nghieng(k, -12, 10, 330, Pr, { p: { face, tears: o.tears ?? 0 } });
  P(ctx, o.blanket ?? '#6a4a4a', 3, () => { ctx.moveTo(70, 90); ctx.quadraticCurveTo(66, -30, 120, -40); ctx.lineTo(160, -40); ctx.lineTo(160, 100); ctx.closePath(); });
}
// Bóng phòng phản chiếu trong gương ban ngày (cảnh s28a): vách, ô cửa sáng, mép giường, cái gối.
function phanChieu(k) {
  const { ctx } = k;
  ctx.fillStyle = '#8a6c4c'; ctx.fillRect(-140, -200, 280, 400);
  ctx.strokeStyle = 'rgba(60,44,30,0.5)'; ctx.lineWidth = 3; for (let x = -120; x < 140; x += 46) { ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x + 3, 200); ctx.stroke(); }
  P(ctx, '#dce6e8', 2, () => ctx.rect(-110, -120, 70, 62));
  P(ctx, '#6a4428', 2, () => ctx.rect(-140, 96, 280, 18));
  P(ctx, '#c8b890', 2, () => ctx.rect(-140, 90, 280, 8));
  goiEn(k, 20, 92, 0.42, { dent: 0.4 });
}

// ---------- đạo cụ ----------
// Nồi cháo cá (đáy x, y) bốc hơi.
function noiChao(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#5a3e2a', 3, () => { ctx.moveTo(-58, -58); ctx.quadraticCurveTo(-76, 0, -38, 0); ctx.lineTo(38, 0); ctx.quadraticCurveTo(76, 0, 58, -58); ctx.closePath(); });
  P(ctx, '#6a4a32', 3, () => ctx.ellipse(0, -58, 62, 13, 0, 0, TAU));
  P(ctx, '#e8dcc0', 2, () => ctx.ellipse(0, -58, 52, 9, 0, 0, TAU));
  ctx.strokeStyle = 'rgba(244,240,232,0.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j < 9; j++) { const yy = -72 - j * 13, xx = (i - 1) * 20 + Math.sin(T(k) * 1.8 + j * 0.7 + i * 2) * (3 + j * 1.4); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
}
// Bát cháo (đáy x, y).
function bat(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  P(ctx, '#ece6d6', 2.5, () => { ctx.moveTo(-34, -24); ctx.quadraticCurveTo(-30, 0, 0, 2); ctx.quadraticCurveTo(30, 0, 34, -24); ctx.closePath(); });
  ctx.fillStyle = '#3f5f8a'; ctx.fillRect(-30, -16, 60, 4);
  P(ctx, '#f0e6cc', 2, () => ctx.ellipse(0, -24, 34, 7, 0, 0, TAU));
  ctx.restore();
}
// Chiếu trải dưới tấm gương + nồi cháo + hai bát; bà (trái, nhìn sang phải) và tôi (phải) ngồi. o.baTalk, o.baFace, o.baTears, o.toiFace.
function ngoiChieu(k, o = {}) {
  const { ctx } = k;
  P(ctx, '#c8b48a', 2.5, () => { ctx.moveTo(40, 906); ctx.lineTo(620, 906); ctx.lineTo(650, 962); ctx.lineTo(10, 962); ctx.closePath(); });
  ctx.strokeStyle = 'rgba(140,50,40,0.35)'; ctx.lineWidth = 4; for (const yy of [920, 948]) { ctx.beginPath(); ctx.moveTo(30, yy); ctx.lineTo(635, yy); ctx.stroke(); }
  ch(k, 170, 935, 300, { ...BA_D, view: 'side', action: 'sit', face: o.baFace ?? 'calm', arms: 'hold', talk: o.baTalk ?? 0, tears: o.baTears ?? 0 });
  noiChao(k, 320, 950, 0.8); bat(k, 255, 952, 0.8); bat(k, 395, 954, 0.8);
  ch(k, 470, 935, 245, { ...TOI, view: 'side', flip: true, action: 'sit', face: o.toiFace ?? 'calm', arms: 'hold' });
}
// Buồng bà buổi trưa (bão tan): nắng qua cửa sổ.
const trua = (k, fn, o = {}) => phong(k, { time: 'day', lamp: 0, sun: 1, a: o.a ?? 0.3, win: 2.4, lights: [{ x: 420, y: 520, r: 760 }, ...(o.lights ?? [])], guong: o.guong, noGoi: o.noGoi }, fn);
// Bó lưới vác vai (tâm x, y).
function luoi(k, x, y, s = 1) {
  const { ctx } = k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const shape = () => { ctx.moveTo(-52, -8); ctx.quadraticCurveTo(-62, -52, -10, -50); ctx.quadraticCurveTo(52, -58, 60, -14); ctx.quadraticCurveTo(66, 32, 18, 42); ctx.quadraticCurveTo(-42, 46, -52, -8); ctx.closePath(); };
  P(ctx, '#6a6a52', 3, shape);
  ctx.save(); ctx.beginPath(); shape(); ctx.clip(); ctx.strokeStyle = 'rgba(30,28,20,0.5)'; ctx.lineWidth = 2;
  for (let i = -8; i < 9; i++) { ctx.beginPath(); ctx.moveTo(i * 14 - 60, -60); ctx.lineTo(i * 14 + 60, 60); ctx.moveTo(i * 14 + 60, -60); ctx.lineTo(i * 14 - 60, 60); ctx.stroke(); }
  ctx.restore();
  for (const [px, py] of [[-30, 30], [6, 38], [40, 22]]) P(ctx, '#c89a4a', 2, () => ctx.ellipse(px, py, 9, 6, 0, 0, TAU));
  ctx.restore();
}
// Búa (cầm ở tay h = [x, y]), hướng quay theo dir.
function bua(k, hx, hy, dir = 1, s = 1, r = -0.5) {
  const { ctx } = k; ctx.save(); ctx.translate(hx, hy); ctx.scale(dir * s, s); ctx.rotate(r);
  P(ctx, '#8a6a42', 2.5, () => ctx.rect(-4, -46, 8, 50));
  P(ctx, '#4a4a4e', 2.5, () => ctx.rect(-16, -58, 32, 14));
  ctx.restore();
}
// Ván gỗ mới để sửa thuyền.
function van(k) { const { ctx } = k; for (const [x, y, w, r] of [[600, 888, 150, -0.05], [860, 900, 130, 0.08], [1000, 892, 110, -0.1]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); P(ctx, '#b08a5a', 2.5, () => ctx.rect(-w / 2, -8, w, 16)); ctx.restore(); } }
// Phi lao (gốc x, y).
function phiLao(k, x, y, s = 1, wd = 0.3) {
  const { ctx } = k, t = T(k); ctx.save(); ctx.translate(x, y); ctx.rotate(wd * 0.12 * Math.sin(t * 2 + x)); ctx.scale(s, s);
  P(ctx, '#5a4a3a', 2, () => ctx.rect(-8, -300, 16, 300));
  for (let j = 0; j < 7; j++) P(ctx, '#3e5a3a', 0, () => ctx.ellipse(wd * 20, -300 + j * 36, 70 - j * 4, 26, 0, 0, TAU));
  ctx.restore();
}
// Thuyền nhỏ ngoài khơi đi tìm người (tâm x, y), có đèn.
function thuyenTim(k, x, y, s = 1) {
  const { ctx } = k, b = Math.sin(T(k) * 1.6 + x) * 4; ctx.save(); ctx.translate(x, y + b); ctx.scale(s, s);
  P(ctx, '#3a4a5a', 3, () => { ctx.moveTo(-120, -30); ctx.quadraticCurveTo(-80, 10, 0, 12); ctx.quadraticCurveTo(80, 10, 125, -34); ctx.closePath(); });
  P(ctx, '#2a2a2a', 3, () => ctx.rect(-6, -120, 8, 92));
  P(ctx, '#20242a', 2, () => { ctx.ellipse(-40, -48, 14, 22, 0, 0, TAU); });
  ctx.fillStyle = 'rgba(255,200,120,0.9)'; ctx.beginPath(); ctx.arc(60, -40, 9, 0, TAU); ctx.fill();
  ctx.restore();
}

// ===================== CHƯƠNG 4 (tiếp): ĐÊM GIỖ CÓ BÃO =====================
// s21 — khoảnh khắc "không thể" duy nhất: đèn tắt → tia chớp rọi gương → trong gương có hai người nằm.
export const s21 = {
  vx: 960,
  sfx: [['wind', 'a', 0.3], ['thunder', ['b', 1.1], 0.5], ['stinger', ['c', 0.6], 0.35], ['heartbeat', ['c', 3.4], 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) { // đèn dầu tắt; tôi ngồi dậy, định thắp lại
      const off = k.cue('a', 1.4), lit = 1 - tien(k, off, 0.45), up = k.t > k.cue('a', 2.2);
      cam(k, 1040, 570, 1.08, () => phong(k, { lamp: lit, smoke: tien(k, off + 0.2, 0.5) * (1 - tien(k, off + 1.8, 2.2)), rain: true, win: 0.6, a: 0.74 }, () => {
        namBa(k, BA_X, BED_Y, BA_H, { tram: true });
        if (!up) lie(k, 1060, 738, 250, { ...TOI, face: 'fear' });
        else ch(k, TOI_X, BED_Y + 2, 260, { ...TOI, view: 'side', flip: true, action: 'sit', face: 'fear', arms: k.t > k.cue('a', 2.9) ? 'point' : 'chest' });
      }));
      tag(k, 'GẦN MỘT GIỜ SÁNG', 'a');
      return;
    }
    if (k.t < k.cue('c')) { // tia chớp rọi thẳng vào tấm gương
      const f0 = k.cue('b', 1.0), fl = chop(k, f0, 1.0), glow = 0.4 * tien(k, f0, 0.15) * (1 - tien(k, f0 + 1.0, 1.6));
      camK(k, [['b', 690, 565, 1.0], [['b', 1.8], 690, 565, 1.0], ['c', 390, 500, 1.45]], () => {
        phong(k, { lamp: 0, rain: true, fl, win: 0.6 + 2.4 * fl, a: 0.74, guong: { glint: 2 * Math.max(fl, glow) } }, () => {
          ch(k, TOI_X, BED_Y + 2, 260, { ...TOI, view: 'side', flip: true, action: 'sit', face: k.t > f0 ? 'shock' : 'fear', arms: k.t > f0 ? 'chest' : 'point' });
        });
        tiaChop(k, Math.max(fl, glow));
      });
      k.flash(f0, 0.6, '220,235,255');
      return;
    }
    // trong gương: bà nằm quay vào vách; chỗ giữa, một bóng người nằm nghiêng quay về phía lưng bà (mờ, không mặt)
    const c0 = k.cue('c'), f2 = k.cue('c', 3.3);
    const fl = Math.max(chop(k, c0 - 0.05, 1.5), 0.75 * chop(k, f2, 1.1));
    camK(k, [['c', 960, 520, 0.86], [['c', 3.2], 960, 525, 0.88], ['end', 930, 650, 1.18]], () => guongDem(k, { ba: 'back', tram: true, bong: 0.45, toi: 'sit', toiFace: 'fear', goi: { dent: 1 }, fl, dim: 0.3 * (1 - Math.min(1, fl * 1.6)) }));
    k.flash(c0 - 0.05, 0.45, '220,235,255');
    k.flash(f2, 0.5, '220,235,255');
  },
};

// s22 — chớp tắt, quay lại: chỗ giữa trống; gối lõm, ướt nước biển; bà khóc không thành tiếng.
export const s22 = {
  vx: 960,
  sfx: [['whoosh', ['a', 1.1], 0.3], ['drip', ['b', 4.2], 0.35], ['wind', 'c', 0.25]],
  draw(k) {
    if (k.t < k.cue('b', 1.0)) { // quay phắt lại: chỗ giữa trống trơn
      const turn = k.t > k.cue('a', 1.1);
      cam(k, turn ? 1130 : 1090, 580, 1.15, () => phong(k, { lamp: 0, rain: true, a: 0.74, win: 0.6, goi: { dent: 1, wet: 1 }, lights: [{ x: 1240, y: 640, r: 260 }] }, () => {
        namBa(k, BA_X, BED_Y, BA_H, { tram: true });
        ch(k, TOI_X, BED_Y + 2, 260, { ...TOI, view: 'side', flip: !turn, action: 'sit', face: turn ? 'shock' : 'fear', arms: 'chest' });
      }));
      return;
    }
    if (k.t < k.cue('c')) { // cận gối: lõm, ướt sũng; tay tôi chạm vào
      const reach = tien(k, k.cue('b', 3.4), 0.9), back = 0.22 * tien(k, k.cue('b', 5.0), 0.5), u = reach - back;
      const z = lerp(1, 1.12, tien(k, k.cue('b', 1.0), 6, 'linear'));
      cam(k, 960, 600, z, () => {
        canGoi(k, { dent: 1, wet: 1 });
        if (u > 0.002) tay(k, 420, 1300, lerp(560, 860, u), lerp(1140, 650, u), { skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.22, w: 52, taper: 1.7, point: true, wet: tien(k, k.cue('b', 4.3), 0.4) });
        shade2(k, 0.68, [{ x: 1000, y: 520, r: 620 }], { vig: 0.6, color: 'rgb(8,11,20)' });
      });
      return;
    }
    // bà vẫn nằm im, vai rung từng hồi
    const sob = nac(k) * tien(k, k.cue('c', 1.3), 0.6);
    camK(k, [['c', 1400, 640, 1.45], ['end', 1440, 655, 1.62]], () => phong(k, { lamp: 0, rain: true, a: 0.74, win: 0.6, goi: { dent: 1, wet: 1 }, lights: [{ x: 1460, y: 560, r: 380 }] }, () => namBa(k, BA_X, BED_Y, BA_H, { tram: true, shake: sob })));
  },
};

// s23 — ngồi co ro đến sáng; bà trở mình, lần đầu nằm quay ra phía gương; cười, nước mắt: "Ông về rồi."
export const s23 = {
  vx: 960,
  sfx: [['creak', ['b', 1.4], 0.3]],
  draw(k) {
    const tc = k.cue('b', 1.9);
    if (k.t < tc) { // ngồi co ro mép giường; trời rạng dần qua cửa sổ
      const t0 = k.cue('a', 2.6), u = tien(k, t0, Math.max(0.5, k.cue('b', 0.5) - t0), 'linear');
      const tm = k.cue('b', 1.3), sh = 2.2 * tien(k, tm, 0.2) * (1 - tien(k, tm + 0.35, 0.3));
      cam(k, 1000, 575, 1.22, () => phong(k, { lamp: 0, rain: u < 0.7, dawn: u, win: 0.6 + 0.9 * u, a: lerp(0.76, 0.56, u), color: 'rgb(8,12,22)', goi: { dent: 1, wet: 0.8 } }, () => {
        namBa(k, BA_X, BED_Y, BA_H, { tram: true, shake: sh });
        ch(k, 850, BED_Y + 2, 250, { ...TOI, view: 'front', action: 'sit', face: u > 0.5 ? 'blank' : 'fear', arms: 'chest' });
      }));
      return;
    }
    if (k.t < k.cue('c')) { // nhìn từ trong gương: lần đầu tiên bà nằm quay mặt ra phía gương
      camK(k, [[tc, 1010, 590, 0.98], ['c', 990, 615, 1.15]], () => guongDem(k, { ba: 'face', baFace: 'calm', toi: 'sit', toiFace: 'blank', goi: { dent: 1, wet: 0.6 }, dawn: 1 }));
      dip(k, 0.95 * (1 - tien(k, tc, 0.55)));
      return;
    }
    // cận mặt bà trong gương: nhìn rất lâu → cười, nước mắt chảy
    const sm = k.t > k.cue('c', 1.5);
    camK(k, [['c', 950, 630, 2.1], ['end', 945, 630, 2.4]], () => guongDem(k, { ba: 'face', baFace: sm ? 'happy' : 'calm', tears: tien(k, k.cue('c', 2.3), 1.2), goi: { dent: 1, wet: 0.6 }, dawn: 1 }));
    quote(k, 'Ông về rồi.', 'q', { color: COLD, size: 62 });
  },
};

// s24 — sáng: lật gối, muối trắng li ti; bà ôm gối vào lòng: "Để đấy. Muối của ông."
export const s24 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) { // lật gối: vỏ khô, muối trắng đúng chỗ gối đầu
      const fl = tien(k, k.cue('a', 0.5), 1.1), salt = tien(k, k.cue('a', 3.1), 1.4), hv = 1 - tien(k, k.cue('a', 1.8), 0.8);
      const z = lerp(1, 1.18, tien(k, k.cue('a', 3.0), 3.6));
      const sy = lerp(0.12, 1, fl), lift = lerp(-90, 0, fl);
      cam(k, 960, 600, z, () => {
        canGoi(k, { dent: 0.7, salt, sy, lift, glint: salt });
        if (hv > 0.01) for (const sg of [-1, 1]) { // hai tay tôi cầm hai đầu gối lật lên, rồi rút ra
          const ex = 960 + sg * 250, ey = 610 + lift + (1 - hv) * 560;
          tay(k, 960 + sg * 470, 1320, ex, ey, { skin: TOI.skin, sleeve: TOI.top, sleeveLen: 0.2, w: 52, taper: 1.8, pose: 'grip', mirror: sg > 0 });
        }
        shade2(k, 0.34, [{ x: 1000, y: 300, r: 1200 }], { vig: 0.5 });
      });
      return;
    }
    // bà ôm cái gối vào lòng, lắc đầu (b: hai người; c: cận mặt khi bà nói)
    const hug = tien(k, k.cue('b', 1.7), 0.6), shake = after(k, 'b', 1.1) && !after(k, 'b', 2.3) ? Math.sin(T(k) * 11) * 7 : 0;
    const close = k.t > k.cue('c');
    const [x, y, s] = close ? [1300, 660, 2.0] : [1160, 590, 1.12];
    cam(k, x, y, s, () => phong(k, { time: 'dawn', lamp: 0, rain: true, dawn: 0.9, a: 0.46, win: 1.9, noGoi: true, lights: [{ x: 1250, y: 520, r: 520 }] }, () => {
      ch(k, 1020, 905, 265, { ...TOI, view: 'side', face: 'calm', arms: after(k, 'b', 0.8) ? 'down' : 'point', talk: after(k, 'b') && !after(k, 'b', 0.8) ? 0.5 : 0 });
      ch(k, 1300, BED_Y + 2, 330, { ...BA_D, view: 'front', action: 'sit', face: hug > 0.5 ? 'sad' : 'calm', arms: hug > 0.3 ? 'chest' : 'hold', tilt: shake, talk: after(k, 'q') && !after(k, 'q', 1.4) ? 0.45 : 0 });
      const gy = lerp(BED_Y - 14, BED_Y - 52, hug);
      goiEn(k, 1300, gy, lerp(0.74, 0.7, hug), { dent: 0.6, salt: 0.7 });
      if (hug > 0.3) for (const sg of [-1, 1]) P(k.ctx, BA.skin, 2.5, () => k.ctx.ellipse(1300 + sg * 50, gy - 20, 15, 13, 0, 0, TAU));
    }));
    quote(k, 'Để đấy. Muối của ông.', 'q', { color: AMBER, size: 60 });
  },
};

// ===================== CHƯƠNG 5: CÂU NÓI DỞ =====================
// s25 — trưa bão tan: nồi cháo cá, bà cháu ngồi chiếu dưới tấm gương; bà bắt đầu kể đêm 1983.
export const s25 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) {
      cam(k, 330, 600, 1.15, () => trua(k, () => ngoiChieu(k)));
      if (k.t < k.cue('a', 3)) chapter(k, 5, 'Câu Nói Dở');
      return;
    }
    if (k.t < k.cue('c')) { // "Con lớn rồi…"
      cam(k, 230, 680, 1.8, () => trua(k, () => ngoiChieu(k, { baTalk: after(k, 'q') && !after(k, 'q', 3.3) ? 0.5 : 0 })));
      quote(k, 'Con lớn rồi. Bà kể cho con nghe, để sau này có người biết.', 'q', { size: 56 });
      return;
    }
    // máy quay ngước lên tấm gương; lòng gương lạnh dần → đêm 1983
    const u = tien(k, k.cue('c', 0.8), 3.2);
    camK(k, [['c', 230, 680, 1.8], [['c', 2.6], 360, 480, 1.75], ['end', 360, 485, 1.95]], () => trua(k, () => ngoiChieu(k), { guong: { glint: 0.6, inside: (k) => { k.ctx.fillStyle = `rgba(40,70,120,${0.6 * u})`; k.ctx.fillRect(-140, -200, 280, 400); } } }));
    cold(k, 0.55 * u);
    tag(k, 'ĐÊM 12 THÁNG MƯỜI NĂM 1983', k.cue('c', 1.6));
  },
};

// s26 — hồi tưởng 1983 (cold): nợ sửa thuyền; chủ nợ đến; tối cãi nhau; bà lên giường quay vào vách.
export const s26 = {
  vx: 960,
  sfx: [['knock', ['a', 5.2], 0.35], ['wind', 'b', 0.25]],
  draw(k) {
    if (k.t < k.cue('a', 4.4)) { // năm ấy nhà vay nợ sửa thuyền
      const sw = Math.sin(T(k) * 7);
      cam(k, 650, 565, 1.1, () => {
        langBien(k, { time: 'day', boats: true, house: true, wind: 0.2 });
        van(k);
        ch(k, 770, 885, 320, { ...ONG, view: 'side', flip: true, action: 'kneel', face: 'sad', arms: { r: [[12, 4 + 3 * sw], [18, 12 + 6 * sw]] } });
        bua(k, 770 - 19 * 3.48, 885 - 16 * 3.48 + 21 * sw, -1, 1.1, 1.0 + 0.35 * sw);
        shade2(k, 0.28, [{ x: 960, y: 300, r: 1700 }], { vig: 0.5 });
      });
      cold(k);
      tag(k, 'NĂM 1983', 'a');
      return;
    }
    if (k.t < k.cue('b')) { // chiều có quầng: chủ nợ đến tận nhà
      cam(k, 1340, 600, 1.1, () => {
        langBien(k, { time: 'dusk', halo: true, boats: false, wind: 0.4 });
        ch(k, 1140, 900, 330, { ...CHU_NO, view: 'side', face: 'angry', arms: 'point', talk: after(k, 'a', 5.4) && !after(k, 'b', -0.6) ? 0.7 : 0 });
        ch(k, 1390, 900, 330, { ...ONG, view: 'side', flip: true, face: 'sad', arms: 'down', tilt: 8 });
        ch(k, 1560, 900, 310, { ...BA_83, view: 'side', flip: true, face: 'fear', arms: 'chest' });
        shade2(k, 0.42, [{ x: 1500, y: 200, r: 1300 }], { vig: 0.55 });
      });
      cold(k);
      tag(k, 'CHIỀU 12 THÁNG MƯỜI ÂM LỊCH', k.cue('a', 4.6));
      return;
    }
    if (k.t < k.cue('c')) { // tối: ông bảo để mai; bà giận
      const bq = k.t > k.cue('b', 2.3);
      camK(k, [['b', 1090, 570, 1.15], [['b', 2.2], 1090, 570, 1.15], [['b', 3.4], 1120, 575, 1.25]], () => phong(k, { time: 'night', lamp: 1, halo: true, a: 0.74, win: 0.3, lights: [{ x: 1100, y: 560, r: 520 }] }, () => {
        ch(k, 960, 905, 330, { ...ONG, view: 'side', face: 'sad', arms: bq ? 'down' : { r: [[10, -4], [20, -16]] }, talk: after(k, 'b') && !after(k, 'b', 1.8) ? 0.5 : 0 });
        ch(k, 1230, 905, 315, { ...BA_83, view: 'side', flip: true, face: bq ? 'angry' : 'sad', arms: after(k, 'q') ? 'point' : 'chest', talk: after(k, 'q') && !after(k, 'q', 1.7) ? 0.7 : 0, tears: 0.8 * tien(k, k.cue('q', 0.5), 1.0) });
      }));
      cold(k);
      quote(k, 'Ông không đi thì để mẹ con tôi đi ăn mày.', 'q', { size: 56 });
      return;
    }
    // bà lên giường, nằm quay mặt vào vách
    cam(k, 1330, 575, 1.1, () => phong(k, { time: 'night', lamp: 1, halo: true, a: 0.76, win: 0.3, lights: [{ x: 1350, y: 600, r: 520 }] }, () => {
      namBa(k, BA_X, BED_Y, BA_H, { hair: BA_83.hairColor, top: BA_83.top, blanket: '#5a4a5a' });
      ch(k, 1110, 905, 330, { ...ONG, view: 'side', face: 'sad', arms: 'down' });
    }));
    cold(k);
  },
};

// s27 — (cold) ông ngồi ĐÚNG CHỖ GIỮA mép giường, nói với lưng bà; bà khóc, không quay lại; gần nửa đêm ông vác lưới ra cửa.
export const s27 = {
  vx: 960,
  sfx: [['creak', ['c', 2.0], 0.35], ['wind', ['c', 2.3], 0.3]],
  draw(k) {
    if (k.t < k.cue('b')) {
      const sob = nac(k) * tien(k, k.cue('a', 5.6), 0.8);
      camK(k, [['a', 1330, 590, 1.05], [['a', 2.0], 1330, 590, 1.05], [['b', -0.3], 1380, 640, 1.4]], () => phong(k, { time: 'night', lamp: 1, halo: true, noGoi: true, a: 0.76, win: 0.3, lights: [{ x: 1380, y: 560, r: 560 }] }, () => {
        namBa(k, BA_X, BED_Y, BA_H, { hair: BA_83.hairColor, top: BA_83.top, blanket: '#5a4a5a', shake: sob });
        ch(k, BUONG.mid, BED_Y + 2, 330, { ...ONG, view: 'side', action: 'sit', face: 'sad', arms: 'down', tilt: 6, talk: after(k, 'a', 2.1) && !after(k, 'a', 7.8) ? 0.35 : 0 });
      }));
      cold(k);
      return;
    }
    if (k.t < k.cue('c')) { // bà không quay lại — mặt bà úp về phía vách, khóc
      matNam(k, BA_83, { face: 'cry', tears: 1, blanket: '#5a4a5a' });
      cold(k);
      return;
    }
    // gần nửa đêm: ông vác lưới đi ra cửa; bà vẫn nằm quay lưng
    const w = tien(k, k.cue('c', 0.1), 2.4, 'linear'), gone = k.t > k.cue('c', 2.5);
    camK(k, [['c', 1150, 575, 0.97], [['c', 2.4], 1150, 575, 0.97], ['end', 1400, 625, 1.28]], () => phong(k, { time: 'night', lamp: 1, halo: true, noGoi: true, a: 0.78, win: 0.3, lights: [{ x: 1300, y: 580, r: 560 }] }, () => {
      namBa(k, BA_X, BED_Y, BA_H, { hair: BA_83.hairColor, top: BA_83.top, blanket: '#5a4a5a' });
      if (!gone) { const x = lerp(1220, 600, w); luoi(k, x + 62, 735, 0.95); ch(k, x, 905, 330, { ...ONG, view: 'side', flip: true, action: 'walk', face: 'sad', arms: { r: [[4, -10], [-6, -18]] } }); }
    }));
    cold(k);
  },
};

// s27b — (cold) bão: bà đứng trên đồi cát ba ngày; làng đắp mộ gió, bà không ra; (1999) "Bà chưa nghe hết câu ông nói."
export const s27b = {
  vx: 960,
  sfx: [['thunder', ['a', 0.3], 0.35], ['wind', 'a', 0.4], ['wind', 'b', 0.25]],
  draw(k) {
    if (k.t < k.cue('a', 3.4)) { // sáng bão vào: bà chạy ra biển
      const run = tien(k, k.cue('a', 1.6), 1.4, 'linear'), x = lerp(560, 960, run);
      cam(k, 940, 560, 1.0, () => {
        langBien(k, { time: 'storm', house: false, boats: false });
        ch(k, x, 880, 280, { ...BA_83, view: 'side', action: run > 0 && run < 1 ? 'walk' : 'stand', face: 'fear', arms: 'chest', lean: -5 });
        shade2(k, 0.5, [{ x: 960, y: 400, r: 1200 }], { vig: 0.6 });
        bao(k, 0.9);
      });
      cold(k);
      return;
    }
    if (k.t < k.cue('b')) { // suốt ba ngày, thuyền đi tìm
      cam(k, 960, 560, 1.0, () => {
        langBien(k, { time: 'dawn', house: false, boats: false, wind: 0.5 });
        thuyenTim(k, 720, 610, 0.32); thuyenTim(k, 1230, 590, 0.25);
        ch(k, 960, 880, 280, { ...BA_83, view: 'side', face: 'sad', arms: 'down', lean: -3 });
        shade2(k, 0.36, [{ x: 960, y: 300, r: 1400 }], { vig: 0.55 });
      });
      cold(k);
      tag(k, 'BA NGÀY', k.cue('a', 3.6));
      return;
    }
    if (k.t < k.cue('b', 2.4)) { // làng đắp mộ gió
      cam(k, 1060, 580, 1.05, () => {
        langBien(k, { time: 'day', house: false, boats: false, wind: 0.4 });
        phiLao(k, 680, 800, 0.9); phiLao(k, 1450, 790, 1.0);
        moGio(k, 960, 880, 0.95, { fresh: true, huong: 3, burn: 0.2 });
        ch(k, 1200, 905, 320, { ...THIN_83, view: 'front', face: 'sad', arms: 'down' });
        ch(k, 1340, 905, 320, { ...LANG_83, view: 'side', flip: true, face: 'sad', arms: 'hold' });
        shade2(k, 0.3, [{ x: 960, y: 300, r: 1600 }], { vig: 0.5 });
      });
      cold(k);
      return;
    }
    if (k.t < k.cue('c')) { // bà ngồi một mình quay vào vách, mắt ráo hoảnh
      cam(k, 1380, 620, 1.4, () => phong(k, { time: 'day', lamp: 0, sun: 0.3, a: 0.42, win: 1.8, lights: [{ x: 1300, y: 500, r: 600 }] }, () => {
        ch(k, 1470, BED_Y + 2, 320, { ...BA_83, view: 'side', action: 'sit', face: 'blank', arms: 'down' });
      }));
      cold(k);
      return;
    }
    // 1999: bà kể dưới tấm gương
    cam(k, 330, 690, 1.4, () => trua(k, () => ngoiChieu(k, { baTalk: after(k, 'q') && !after(k, 'q', 4.8) ? 0.5 : 0, baTears: 0.5, baFace: 'sad', toiFace: 'sad' })));
    quote(k, 'Bà không ra, vì bà chưa nghe hết câu ông nói. Chưa nghe hết, thì ông chưa đi được.', 'q', { size: 54 });
  },
};

// s28 — ông treo gương không phải để soi. 1959 (ấm): giận quay vào vách, trong gương vẫn thấy mặt. 1983 (cold): trong gương bà khóc.
export const s28 = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { // tấm gương ban ngày
      camK(k, [['a', 380, 490, 1.6], ['b', 365, 480, 1.85]], () => phong(k, { time: 'day', lamp: 0, sun: 1, a: 0.3, win: 2.4, lights: [{ x: 500, y: 400, r: 700 }], guong: { glint: 0.8, inside: phanChieu } }));
      return;
    }
    if (k.t < k.cue('c')) { // 1959: ông ngồi chỗ giữa nhìn vào gương, bà giận quay vào vách — trong gương vẫn thấy mặt bà
      const happy = k.t > k.cue('q', 2.5);
      camK(k, [['b', 1370, 590, 1.05], [['q', 1.1], 1370, 590, 1.05], [['q', 2.3], 380, 490, 1.6], ['c', 370, 485, 1.7]], () => phong(k, {
        time: 'night', lamp: 1, noGoi: true, a: 0.62, win: 0.25, lights: [{ x: 1380, y: 600, r: 560, warm: 1 }],
        guong: { glint: 0.6, inside: (k) => matGuong(k, BA_59, happy ? 'happy' : 'angry', { warm: true }) },
      }, () => {
        ch(k, BUONG.mid, BED_Y + 2, 320, { ...ONG_59, view: 'side', flip: true, action: 'sit', face: happy ? 'happy' : 'calm', arms: 'down', talk: after(k, 'q') && !after(k, 'q', 3.2) ? 0.5 : 0 });
        ch(k, 1500, BED_Y + 2, 300, { ...BA_59, view: 'side', action: 'sit', face: happy ? 'smug' : 'angry', arms: 'chest' });
      }));
      tag(k, 'NĂM 1959', 'b');
      quote(k, 'Em có giận, có quay mặt vào vách, anh nhìn vào gương vẫn thấy mặt em.', 'q', { color: AMBER, size: 54 });
      return;
    }
    // 1983: cùng chỗ ấy, ông nhìn vào gương thấy bà khóc; bà biết, mà vẫn không quay lại
    const sob = nac(k);
    camK(k, [['c', 1330, 590, 1.05], [['c', 1.9], 1330, 590, 1.05], [['c', 3.1], 380, 490, 1.6], [['c', 4.1], 375, 488, 1.66], [['c', 5.4], 1440, 630, 1.4]], () => phong(k, {
      time: 'night', lamp: 1, halo: true, noGoi: true, a: 0.76, win: 0.3, lights: [{ x: 1380, y: 600, r: 540 }],
      guong: { glint: 0.5, inside: (k) => matNamGuong(k, BA_83, 'cry', { tears: 1, blanket: '#5a4a5a' }) },
    }, () => {
      namBa(k, BA_X, BED_Y, BA_H, { hair: BA_83.hairColor, top: BA_83.top, blanket: '#5a4a5a', shake: sob });
      ch(k, BUONG.mid, BED_Y + 2, 330, { ...ONG, view: 'side', flip: true, action: 'sit', face: 'sad', arms: 'down' });
    }));
    cold(k);
  },
};

// s29 — mười sáu năm bà nằm quay vào vách; trong gương ông vẫn thấy bà ở chỗ cũ; tấm gương sáng trong đêm.
export const s29 = {
  vx: 960,
  sfx: [['wind', 'a', 0.25], ['chime', ['c', 1.1], 0.25]],
  draw(k) {
    if (k.t < k.cue('b')) { // các đêm chồng lên nhau: tóc bạc dần, chăn đổi màu
      const steps = [k.cue('a', 0.9), k.cue('a', 1.9), k.cue('a', 2.9)], n = steps.filter((t) => k.t > t).length;
      const HAIR = ['#2a2018', '#5a5048', '#8a847a', '#b8b2a8'], CHAN = ['#5a4a5a', '#4a5a6a', '#6a5a4a', '#6a4a4a'];
      const dp = Math.max(...steps.map((t) => 1 - Math.abs(k.t - t) / 0.3));
      camK(k, [['a', 1380, 610, 1.15], ['b', 1440, 650, 1.4]], () => phong(k, { time: 'night', lamp: 1, a: 0.7, win: 0.3, lights: [{ x: 1440, y: 600, r: 520 }] }, () => namBa(k, BA_X, BED_Y, BA_H, { hair: HAIR[n], top: BA.top, blanket: CHAN[n] })));
      dip(k, 0.7 * cl(dp));
      cold(k, 0.55 * (1 - n / 3));
      tag(k, 'MƯỜI SÁU NĂM', 'a');
      return;
    }
    if (k.t < k.cue('c')) { // nhìn từ trong gương: bà vẫn ở chỗ cũ
      camK(k, [['b', 960, 520, 0.77], ['c', 950, 600, 1.0]], () => guongDem(k, { ba: 'back', top: BA.top, hair: BA.hairColor, lamp: true, goi: {}, dim: 0.12 }));
      return;
    }
    // tấm gương sáng lên trong đêm — để ông còn nhìn thấy mặt bà
    const g = tien(k, k.cue('c', 0.3), 2.2);
    camK(k, [['c', 430, 500, 1.4], ['end', 365, 482, 1.75]], () => phong(k, { time: 'night', lamp: 0.45, a: 0.84, win: 0.25, lights: [{ x: 360, y: 490, r: 120 + 260 * g }], guong: { glint: 0.6 + 0.8 * g, inside: (k) => { matNamGuong(k, BA_N, 'sleep'); const c = k.ctx, rg = c.createRadialGradient(0, 0, 10, 0, 0, 220); rg.addColorStop(0, `rgba(255,236,200,${0.28 * g})`); rg.addColorStop(1, 'rgba(255,236,200,0)'); c.fillStyle = rg; c.fillRect(-140, -200, 280, 400); } } }));
    quote(k, 'Để ông còn nhìn thấy mặt bà.', k.cue('c', 1.1), { color: AMBER, size: 58 });
  },
};

// s29b — chỗ giữa là chỗ ông ngồi đêm ấy; để trống mười sáu năm; bà vuốt cái gối thêu chim én.
export const s29b = {
  vx: 960,
  draw(k) {
    if (k.t < k.cue('b')) { // trưa 1999: chỗ giữa mép giường, trống
      camK(k, [['a', 1300, 600, 1.08], ['b', 1250, 640, 1.35]], () => phong(k, { time: 'day', lamp: 0, sun: 1, a: 0.3, win: 2.2, lights: [{ x: 1250, y: 500, r: 700 }] }));
      return;
    }
    if (k.t < k.cue('c')) { // mười sáu năm đêm: bà quay lưng, chỗ giữa để trống
      camK(k, [['b', 1330, 590, 1.05], ['c', 1300, 620, 1.25]], () => phong(k, { time: 'night', lamp: 1, a: 0.78, win: 0.3, lights: [{ x: 1380, y: 560, r: 520 }] }, () => namBa(k, BA_X, BED_Y, BA_H, { top: BA.top })));
      return;
    }
    if (k.t < k.cue('c', 1.0)) { // bà ngồi cạnh cái gối, với tay
      cam(k, 1330, 640, 1.45, () => phong(k, { time: 'day', lamp: 0, sun: 1, a: 0.3, win: 2.2, lights: [{ x: 1300, y: 520, r: 640 }] }, () => {
        ch(k, 1420, BED_Y + 2, 320, { ...BA_D, view: 'side', flip: true, action: 'sit', face: 'sad', arms: 'point' });
      }));
      return;
    }
    // cận: bàn tay bà vuốt cái gối thêu chim én
    const hx = 960 + Math.sin(T(k) * 1.3) * 110, z = lerp(1, 1.1, tien(k, k.cue('c', 1.0), 5, 'linear'));
    cam(k, 960, 600, z, () => {
      canGoi(k, { dent: 0.4, salt: 0.35 });
      tay(k, 1760, 260, hx + 90, 560, { skin: BA.skin, sleeve: BA_D.top, sleeveLen: 0.8, w: 60, taper: 1.25, old: true });
      shade2(k, 0.3, [{ x: 960, y: 420, r: 900, warm: 1 }], { vig: 0.5 });
    });
    quote(k, 'Cái gối này bà thêu tặng ông ngày cưới. Ông gối nó hai mươi tư năm.', 'q', { color: AMBER, size: 54 });
  },
};
