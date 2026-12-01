// Chế độ song song (skill lam-video §5): video.js giữ lời + thứ tự cảnh, phần hình của từng chương nằm ở
// videos/<slug>/hinh-*.js để nhiều agent viết cùng lúc mà không sửa chung một file.
//
//   import * as h1 from './hinh-1.js';  import * as h2 from './hinh-2.js';
//   const canh = ghep(h1, h2);
//   scenes: [ canh('s01', { say: '…{cue}…', chapter: '…' }), … ]
//
// Mỗi file hình xuất theo mã cảnh: export const s01 = { draw(k) {…}, sfx: [...], tail, transition, camera, post }
// (hoặc export const s01 = (k) => {…} nếu chỉ có draw). Cảnh chưa có hình → khung chờ ghi mã cảnh + đầu câu lời,
// nên có thể chạy --stills (và tạo giọng đọc) ngay khi kịch bản xong, trong lúc các agent còn đang vẽ.

const lời = (say) => (Array.isArray(say) ? say.map((x) => (typeof x === 'string' ? x : x.text)).join(' ') : say ?? '')
  .replace(/\{[^}]*\}/g, '').replace(/\s+/g, ' ').trim();

export function ghep(...mods) {
  const H = Object.assign({}, ...mods);
  const used = new Set();
  const canh = (id, o = {}) => {
    if (used.has(id)) throw new Error(`ghep: mã cảnh ${id} bị dùng hai lần trong video.js`);
    used.add(id);
    const raw = H[id];
    const h = typeof raw === 'function' ? { draw: raw } : raw ?? {};
    return {
      ...o, ...h, hinh: id,
      sfx: [...(o.sfx ?? []), ...(h.sfx ?? [])],
      draw: h.draw ?? ((k) => khungCho(k, id, o.say)),
    };
  };
  // Mã cảnh có trong hinh-*.js mà video.js không gọi (gõ sai mã?) — gọi sau khi đã khai báo hết cảnh.
  canh.thua = () => Object.keys(H).filter((id) => /^s\d/.test(id) && !used.has(id)); // chỉ mã cảnh sNN (hàm phụ như artNext không tính)
  return canh;
}

function khungCho(k, id, say) {
  k.ctx.fillStyle = '#1c1f26';
  k.ctx.fillRect(-200, -200, k.W + 400, k.H + 400);
  const s = k.W / 1920;
  k.text(`CHƯA VẼ · ${id}`, k.W / 2, k.H * 0.38, { size: 90 * s, color: '#ff6b5e', align: 'center' });
  k.text(lời(say).slice(0, 160), k.W / 2, k.H * 0.55, { size: 40 * s, color: '#d8d4cc', align: 'center', maxWidth: k.W * 0.8 });
}
