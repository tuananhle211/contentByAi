// Thumbnail tập 154 — một hình chính + MỘT câu hỏi (skill thumbnail, kênh Hạt Bụi Xanh).
// Tiêu đề: "Khi Mặt Trời Chết, Trái Đất Sẽ Ra Sao?" → ảnh bổ sung ý "phình to / nuốt", không lặp nguyên văn.
import { P, fill, space, thumbLine, thumbAsk } from '/channel/hat-bui-xanh.js';
import { three } from '/engine/gl3d.js';
import { starSystemScene, starSystemUpdate } from '/channel/hat-bui-xanh-3d.js';
export const style = 'clean';
const W = 1920, H = 1080;
const STAR = starSystemScene({ planets: [], seed: 4 });

// Trái Đất ảnh thật cắt tròn + viền sáng đỏ phía ngôi sao (chiếu từ phải).
function earthLit(k, x, y, r, heat = 0) {
  const { ctx } = k, R = r / 0.85;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  k.photo('trai-dat-that', x - R, y - R, 2 * R, 2 * R, { zoom: [1, 1], credit: false });
  const g = ctx.createLinearGradient(x - r, y, x + r, y); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.55, 'rgba(0,0,0,0.1)'); g.addColorStop(1, `rgba(255,90,30,${0.35 + 0.4 * heat})`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,120,60,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r + 2, -1.1, 1.1); ctx.stroke(); ctx.restore();
}

// a: sao khổng lồ đỏ 3D tràn nửa phải, Trái Đất nhỏ sát mép — "MẶT TRỜI PHÌNH TO / NUỐT TRÁI ĐẤT?"
export function a(k) {
  fill(k, '#000');
  space(k, { n: 120 });
  three(k, 'th', STAR, starSystemUpdate({ sunR: 1.0, hot: 0.0, cam: [-17, 0, 34], look: [-17, 0, 0], glow: 0.55 }), 0, 0, W, H, { exposure: 0.95 });
  k.ctx.save(); k.ctx.globalCompositeOperation = 'multiply'; const mg = k.ctx.createLinearGradient(760, 0, 1100, 0); mg.addColorStop(0, 'rgba(255,255,255,1)'); mg.addColorStop(1, '#FF8A5C'); k.ctx.fillStyle = mg; k.ctx.fillRect(760, 0, W - 760, H); k.ctx.restore();
  earthLit(k, 1020, 640, 96, 0.6);
  thumbLine(k, 'MẶT TRỜI PHÌNH TO', 560, 300, 88);
  thumbAsk(k, 'NUỐT TRÁI ĐẤT?', 560, 450, 100, P.gold);
}
// b: ảnh Webb tinh vân Vành Nhẫn Nam — "MẶT TRỜI CỦA TA / SẼ THÀNH THẾ NÀY?"
export function b(k) {
  fill(k, '#000');
  k.photo('vanh-nhan', 700, 0, 1220, H, { zoom: [1.15, 1.15], pan: [[0.5, 0.5], [0.5, 0.5]], credit: false });
  const g = k.ctx.createLinearGradient(640, 0, 900, 0); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); k.ctx.fillStyle = g; k.ctx.fillRect(640, 0, 260, H);
  k.ctx.fillStyle = '#000'; k.ctx.fillRect(0, 0, 640, H);
  thumbLine(k, 'MẶT TRỜI CỦA TA', 480, 400, 92);
  thumbAsk(k, 'SẼ THÀNH THẾ NÀY?', 480, 570, 84, P.gold);
}
// c: Trái Đất nửa xanh, nửa thành dung nham dưới ánh đỏ — "5 TỶ NĂM NỮA / TRÁI ĐẤT THÀNH THẾ NÀY?"
export function c(k) {
  fill(k, '#000');
  space(k, { n: 120 });
  const { ctx } = k, x = 1340, y = 560, r = 400, R = r / 0.85;
  const glow = ctx.createRadialGradient(W + 200, y, 100, W + 200, y, 900); glow.addColorStop(0, 'rgba(255,90,30,0.95)'); glow.addColorStop(0.45, 'rgba(200,50,20,0.45)'); glow.addColorStop(1, 'rgba(120,20,10,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  k.photo('trai-dat-that', x - R, y - R, 2 * R, 2 * R, { zoom: [1, 1], credit: false });
  const g = ctx.createLinearGradient(x - 60, 0, x + 120, 0); g.addColorStop(0, 'rgba(25,6,2,0)'); g.addColorStop(1, 'rgba(25,6,2,0.93)');
  ctx.fillStyle = g; ctx.fillRect(x - 60, y - r, r + 60, 2 * r);
  ctx.lineCap = 'round'; ctx.shadowColor = '#FF6A1A'; ctx.shadowBlur = 18;
  for (let i = 0; i < 26; i++) {
    const px = x + 60 + k.rand(i + 500) * (r - 60), py = y - r * 0.8 + k.rand(i + 600) * 1.6 * r, rr = 20 + 50 * k.rand(i + 700);
    const lg = ctx.createRadialGradient(px, py, 2, px, py, rr); lg.addColorStop(0, 'rgba(255,170,60,0.9)'); lg.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = lg; ctx.fillRect(px - rr, py - rr, 2 * rr, 2 * rr);
  }
  for (let i = 0; i < 40; i++) {
    let px = x + 10 + k.rand(i) * r, py = y - r + k.rand(i + 100) * 2 * r; const a = (x - px) / r;
    ctx.strokeStyle = `rgba(255,${120 + 80 * k.rand(i + 7) | 0},40,${0.55 + 0.45 * (1 - a)})`; ctx.lineWidth = 2 + 5 * k.rand(i + 9);
    ctx.beginPath(); ctx.moveTo(px, py);
    for (let j = 0; j < 5; j++) { px += (k.rand(i * 7 + j) - 0.4) * 70; py += (k.rand(i * 11 + j + 3) - 0.5) * 70; ctx.lineTo(px, py); }
    ctx.stroke();
  }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,110,50,0.9)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, r + 3, -1.2, 1.2); ctx.stroke(); ctx.restore();
  thumbLine(k, '5 TỶ NĂM NỮA', 520, 380, 104);
  thumbAsk(k, 'TRÁI ĐẤT THẾ NÀY?', 520, 540, 84, P.gold);
}
