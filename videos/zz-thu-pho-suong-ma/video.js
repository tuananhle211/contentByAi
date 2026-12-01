// Thử bối cảnh chung truyện ma 01 (148) — xoá được.
import { ho, nha17, phongThuc, phongOngTu, mat, nguoi, KHUE, KHANH, BA_THUC, L, HIEN } from '/videos/148-co-gai-di-nho-xe-khan-len-do/chung.js';
import { HO, xeBong, khanLen, mimosa, taiHien, grade } from '/channel/pho-suong-canh.js';
export default {
  meta: { title: 'thử ma', style: 'clean', camera: 0, transition: 'cut', minDuration: 0, scribble: false, gpu: true },
  scenes: [
    { dur: 2, draw(k) { ho(k, {}, () => { xeBong(k, 700 + k.t * 40, HO.road + 40, 1.1, { passenger: 0.8, scarf: true }); }); } },
    { dur: 2, draw(k) { ho(k, {}, () => { khanLen(k, HO.bench.x - 40, HO.bench.y - 62, 0.8, { mode: 'folded', wet: true }); mimosa(k, HO.bench.x + 90, HO.bench.y - 56, 0.6, { rot: -1.4 }); }); } },
    { dur: 2, draw(k) { nha17(k, { dark: true }, () => { xeBong(k, 900, 1060, 1.2, { passenger: 0 }); khanLen(k, 800, 920, 0.7, { mode: 'draped', wet: true }); }); } },
    { dur: 2, draw(k) { nha17(k, {}, () => { nguoi(k, 1060, 1030, 560, { ...BA_THUC, turn: -0.3, pose: 'hold', face: 'sad', light: L.lampR }); nguoi(k, 760, 1040, 450, { ...KHUE, turn: 0.4, pose: 'watch', light: L.lampR }); nguoi(k, 560, 1030, 640, { ...KHANH, turn: 0.4, pose: 'hold', light: L.lampR }); }); } },
    { dur: 2, draw(k) { phongThuc(k, {}, () => { nguoi(k, 900, 990, 560, { ...BA_THUC, turn: 0.3, pose: 'hold', face: 'calm', talk: 0.5, light: L.lamp }); }); } },
    { dur: 2, draw(k) { phongOngTu(k, { face: 'sad', talk: 0.4 }, () => {}); } },
    { dur: 2, draw(k) { mat(k, KHANH, { bg: 'ho', face: 'fear', turn: 0.3, s: 470 }); } },
    { dur: 2, draw(k) { ho(k, { time: 'night' }, () => { nguoi(k, 1000, HO.road, 560, { ...HIEN, turn: 0.3, pose: 'hold', face: 'smile', light: L.night }); mimosa(k, 1040, 760, 0.7, { rot: 0.2 }); }); taiHien(k, 1); khanLen(k, 1500, 900, 0.6, { mode: 'folded' }); } },
  ],
};
