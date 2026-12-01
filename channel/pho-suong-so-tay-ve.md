# Sổ tay vẽ — Chuyện Ma Phố Sương (trước 23/11: Kỳ Án Phố Sương)

> Từ 23/11/2026 kênh kể **truyện ma** (skill `kenh-pho-suong`): nhiều cảnh đêm sương, `grade(k, 'night')`, một nguồn sáng ấm. Không vẽ mặt "con ma" — chỉ chi tiết (khăn, bàn tay tái `alpha` thấp, vạt áo trong sương). Giao diện trinh thám (§7) chỉ dùng khi cần.

Dành cho agent vẽ hình ở chế độ song song (skill `lam-video` §5). Đọc file này **thay cho** việc đọc hết `channel/pho-suong-*.js` (~150 KB). Cần chi tiết một hàm thì `grep -n "export function tênHàm" -A 12 channel/pho-suong-canh.js`, đừng đọc cả file.
**Ai thêm/sửa hàm `export` trong `channel/pho-suong*.js` phải cập nhật dòng tương ứng ở đây cùng lúc.**

## 1. Import (chép nguyên)
```js
import { nguoi, bust, LIGHT, KHUE, DANG, ONG_TU, KHANH, ME_HANH, PAL, FONT } from '/channel/pho-suong.js';
import {
  phoDoc, PHO, tiemDongHo, TIEM, sanhNhaNghi, SANH, bietThu, BIETTHU, bietThuNgoai, BTNGOAI, rungThong, phongAn, banAn, PHONGAN,
  banHienTai, grade, taiHien, fogBand, rain, tag, quote, chuong, hoSo, theNghiPham, vatChung, bangAn, thuThach, khoanhKhac,
  clockFace, grandClock, nen, dongHoVang, banTho, BANTHO, thanDongHo, bienNhan, pine, nextScene, subScene,
  hoDem, HO, khanLen, mimosa, xeBong,
} from '/channel/pho-suong-canh.js';
import { cached } from '/channel/nhan-gian-hd.js'; // chỉ khi tự vẽ nền tĩnh mới
```

## 2. Một cảnh vẽ theo thứ tự
**nền → nhân vật → đồ phía trước (`banAn`) → không khí (`fogBand`, `rain`) → `k.darkness` (nếu tối) → `grade` → chữ (`tag`, `quote`, `chuong`).**
Đổi hình trong cảnh bằng nhánh theo cue (cách của tập 145):
```js
draw(k) {
  if (before(k, 'b')) { phoDoc(k, { time: 'dusk' }); grade(k, 'dusk', PHO.lamps.map((l) => ({ ...l, r: 260 }))); chuong(k, 1, 'Tên chương'); return; }
  sanhNhaNghi(k, {});
  nguoi(k, 1250, SANH.ground, 600, { ...ME_HANH, turn: -0.3, pose: 'hold', face: after(k, 'c', 3) ? 'angry' : 'smile', light: LIGHT.lamp });
  grade(k, 'warm', [{ x: 1060, y: 220, r: 360 }]);
  tag(k, 'NHÀ NGHỈ ĐỒI THÔNG', 'b');
}
```
Khung 1920×1080. Đổi khung hình mỗi 8–15 giây, xoay vòng: rộng (bối cảnh) → trung (2–4 người) → cận (`bust`, vật chứng).

## 3. Nhân vật
`nguoi(k, x, yChân, cao, o)` · cận mặt `bust(k, cx, cy, cỡĐầu, o)` (tâm đầu ở cx, cy; cỡ 230–620).
- **Cao chuẩn:** người lớn ~560–640, trẻ con ~440–470 ở cảnh trung. Đi xa trên phố dốc: 270–330.
- `o`: `...PRESET`, `turn` −1..1 (> 0 quay sang phải người xem), `bodyTurn`, `tilt` (độ), `face`, `talk` 0..1, `look`/`lookY` (liếc), `blush`, `tears`, `sweat`, `glint` (loé mắt/kính lúc "ra rồi"), `pose`, `hold`, `walk` (truyền `x / 9` để chân khớp quãng đường), `sit`, `light`.
- `face`: `calm think smile happy grin smirk determined shock fear sad cry angry suspicious nervous blank sleep`.
- `pose`: `stand think hips cross hold point wave raise cover pocket behind watch shrug present write fists phone cup`, hoặc từng tay `{ l: 'down', r: 'chin' }`. `hold`: `watch notebook cup key letter flashlight umbrella`.
- `light` phải khớp nguồn sáng cảnh: `LIGHT.lamp` (đèn ấm bên trái) · `lampR` (bên phải) · `day` (sương sáng tản) · `dusk` (hoàng hôn sau lưng phải) · `night` (trăng/đèn đường lạnh) · `fire` (lò sưởi thấp bên trái).
- **Dàn cố định** (preset trong `pho-suong.js`, không sửa): `KHUE` (áo mưa vàng mù tạt, tóc bob kẹp đỏ, ủng xanh rêu, đồng hồ quả quýt bạc ở tay, hay `pose: 'watch'`) · `DANG` (hoodie đỏ gạch + áo bò rộng, tóc bù xù) · `ONG_TU` (cardigan xám, gi-lê nâu, kính tròn gọng vàng, ria bạc) · `KHANH` (áo da nâu, sơ mi trắng) · `ME_HANH` (cardigan gạch, tóc kẹp càng cua).
- **Nghi phạm của tập** nằm trong `chung.js`, đừng tự tạo lại. Cú pháp preset: `{ body: man|woman|old|oldW|kid|girl, skin, eyes, hair, hairColor, layers: [{ type, color, color2, tie, neck, open, len }…] (trong → ngoài), bottom: { type, color, len }, legs, shoes: { type, color }, scarf, glasses: 'round'|'square', mustache, beard, hat, phase }`.
  `layers.type`: `shirt blouse tee knit sweater hoodie vest cardigan denim leather coat trench suit uniform aodai dress apron raincoat` · `bottom`: `slacks jeans cargo wide skirt pleated` · `shoes`: `oxford loafers boots rainboots sneakers` · `hair`: `bob messy short neat curtain old bald slick clip bun pony perm long` · `hat`: `beret beanie cap police fedora scarf`.

## 4. Bối cảnh (nền tĩnh tự cache)
| Hàm | Tuỳ chọn | Mặt sàn / mốc |
|---|---|---|
| `phoDoc(k, o)` phố dốc | `time: dusk\|night\|mist\|rain`, `lamps`, `wall`, `wet` | `PHO.ground` 900, đèn `PHO.lamps` |
| `tiemDongHo(k, o)` tiệm ông Tư | `night` (mặc định true), `time`, `stop` | `TIEM.ground` 960, đèn `TIEM.lamp` |
| `sanhNhaNghi(k, o)` sảnh nhà Đăng | `keys` [10 × 1/0] (phòng 101–105, 201–205), `clock`, `cal`, `calMonth`, `calYear` | `SANH.ground` 980, `SANH.desk`, `SANH.keys` |
| `bietThu(k, o)` phòng khách biệt thự | `time: night\|day`, `fire` 0..1, `chandelier`, `clock` (giờ), `clockStopped` | `BIETTHU.ground` 940, `.fire`, `.clock`, `.win` |
| `bietThuNgoai(k, o)` biệt thự nhìn ngoài | `dark`, `time: 'dusk'`, `so` (số nhà trên trụ cổng, mặc định '9') | `BTNGOAI.hien` 770 (trên hiên), `.duong` 1030 (ngoài cổng), `.lamp` |
| `rungThong(k, o)` rừng thông | `time` | — |
| `phongAn(k, o)` + `banAn(k, o)` phòng ăn | `phongAn { dark }`; vẽ người rồi `banAn({ food, items: (k, y) => … })` để mặt bàn che nửa dưới | `PHONGAN.table` 780 |
| `banHienTai(k, o)` bàn Đăng lúc lớn + sổ đỏ | `open` 0..1, `page` (chữ viết tay), `pageP`, `photo` | — |
| `bangAn(k, links)` bảng bần dây đỏ | `links: [[x1, y1, x2, y2, p]…]` | — |
| `hoDem(k, o)` bờ hồ đêm sương, ghế đá, cột đèn | `time: night\|dawn\|day`, `lamp` | `HO.road` 960 (người đứng), `HO.bench` {1120, 880} (mặt ghế ≈ y 828), `HO.lamp` {1270, 430} |
| `thanDongHo(k, o)` ruột đồng hồ quả lắc (toàn khung) | `swing`, `watch`, `wax`, `door` 0..1, `light {x,y,r}`, `dark` | — |

Nền mới (chỉ một tập dùng) viết trong file của mình: `cached(k, 'khoá|' + k.W, () => { const ctx = k.ctx; … })` — lấy `ctx = k.ctx` **bên trong** callback.

## 5. Đồ vật
- `clockFace(ctx, x, y, r, giờ, { rim, face, style: round|square|oct|cuckoo, sec })` — giờ thập phân (9.2 = 9:12).
- `grandClock(k, x, yChân, h, giờ, { wood, stopped, sec })` đồng hồ quả lắc đứng.
- `nen(k, x, yChân, s, 'white'|'red', lit, { holder, drip, smoke })` → trả vị trí ngọn lửa (dùng làm nguồn sáng `k.darkness`).
- `dongHoVang(k, x, y, r, { mode: closed|open|back, chain, time, text, textP })` đồng hồ quả quýt vàng.
- `banTho(k, x = BANTHO.x, y = BANTHO.y, { lit: [1, 1], watch, empty, smoke, photo: (k, cx, cy, s) => … })` → trả mảng ngọn nến.
- `khanLen(k, x, y, s, { mode: folded|draped|long, letter = 'H', year, wet, tag (mẩu giấy ghi năm trên khăn gấp), rot, color })` khăn len đỏ đan tay (s=1: gấp ≈ 220×76, vắt ≈ 320×170).
- `mimosa(k, x, y, s, { dry, rot, n })` cành hoa mimosa (gốc ở x,y; s=1 cao ≈ 210).
- `xeBong(k, x, yĐất, s, { dir, rider, passenger 0..1, scarf, light, color, dist })` xe Cub nhìn nghiêng dạng bóng + đèn pha (s=1 dài ≈ 300, người lái cao ≈ 320). Dùng cho cảnh chạy xe trong sương; muốn thấy mặt anh Khánh thì cắt sang `bust`.
- `bienNhan(k, cx, cy, s, { rot })` biên nhận cầm đồ · `pine(ctx, x, y, h, màu, seed, k)` cây thông.

## 6. Ánh sáng, không khí, màu
- `fogBand(k, y, a, màu, seed, tốcĐộ)` dải sương trôi · `rain(k, a, { ground })` mưa xiên.
- `k.darkness(a, [{ x, y, r, flicker: 1, warm: 1 }…], 'rgb(4,6,10)')` phủ tối, khoét vùng sáng (nến, đèn pin).
- `grade(k, look, [{ x, y, r }…], { vig, grain })` — `look`: `dusk` (lục lam–cam) · `night` · `warm` (trong nhà đèn vàng) · `mist` · `cold` (u buồn). Gọi **sau** nhân vật, **trước** chữ. Lights = chỗ nở sáng (đèn, cửa sổ).
- `taiHien(k, a)` hồi tưởng/tái hiện của Khuê: mất màu + khung phim. Vẽ manh mối bằng màu **sau** khi gọi.
- **Màu:** `PAL = { ink, paper, mist, teal, deep, amber, clue, cold, warm }`. **Vàng mù tạt (`PAL.amber`) chỉ cho Khuê và chữ nhấn của kênh**: nghi phạm không mặc vàng. **Đỏ son (`PAL.clue`) chỉ cho manh mối** (dây, khoanh, nến đỏ). Mỗi nghi phạm một màu chủ đạo dễ nhớ.
- Font: `FONT.serif` (Playfair: tiêu đề, trích dẫn) · `FONT.mono` (IBM Plex Mono: hồ sơ, nhãn) · `FONT.sans` (chữ phụ).

## 7. Chữ & giao diện điều tra
- `tag(k, 'ĐÀ LẠT · THÁNG 12, 1997', cue)` nhãn thời gian/địa điểm góc trái (chữ máy đánh).
- `quote(k, text, cue, { size, color, y, until, dur })` câu then chốt chữ nghiêng dưới khung (y mặc định 968).
- `chuong(k, n, tên)` thẻ chương, tự hiện trong 3 giây đầu cảnh (cảnh có `chapter:`).
- `hoSo(k, n, tên, phụ, p, stamp)` bìa hồ sơ (cảnh mở).
- `theNghiPham(k, x, y, w, preset, tên, vai, [dòng…], { p, rot, face, turn, light, cross, circle, silhouette })` thẻ polaroid; `cross` = đã loại, `circle` = nghi nhất.
- `vatChung(k, x, y, w, số, nhãn, (k, cx, cy, s) => vẽVật, { p, rot })` thẻ vật chứng.
- `thuThach(k, [[preset, tên]…], { cue, title, question, qcue, hint })` cảnh Thử thách người xem.
- `khoanhKhac(k, cx, cy, p, { r, stop, stopAt })` khoảnh khắc Khuê nhận ra (đi kèm SFX `snap`).
- `nextScene({ say, title, hook, art, sfx, label = 'TRUYỆN SAU' })`, `subScene({ say, question, art, channel = 'Chuyện Ma Phố Sương' })` cảnh cuối (agent chính đặt trong `video.js`).

## 8. Khung `chung.js` (agent chính viết trước khi chia việc)
```js
export { nguoi, bust, LIGHT, KHUE, DANG, ONG_TU, KHANH, ME_HANH, PAL, FONT } from '/channel/pho-suong.js';
// nghi phạm + người phụ của tập: một preset mỗi người, mỗi người một màu chủ đạo
export const NGHI_A = { body: 'man', … };
export const after = (k, c, off = 0) => k.t > k.cue(c, off);
export const before = (k, c, off = 0) => k.t < k.cue(c, off);
export const black = (k, c = '#07090c') => { k.ctx.fillStyle = c; k.ctx.fillRect(-200, -200, k.W + 400, k.H + 400); };
export const zoom = (k, cx, cy, s, fn) => k.group({ x: cx, y: cy, s }, () => k.group({ x: -cx, y: -cy }, fn));
export function glow(ctx, x, y, r, color) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
// + hàm bọc bối cảnh chính của tập, vd phong(k, o, fn) / toi(k, o, fn) / mat(k, PRESET, o) như tập 145 (dòng 32–57)
```

## 9. Lỗi hay gặp
- Gọi `grade` trước khi vẽ người → người không ăn màu cảnh. Gọi `tag`/`quote` trước `grade` → chữ bị phủ tối.
- `light` của nhân vật ngược phía đèn của cảnh → ánh viền sai phía, nhìn rất giả.
- Vật chứng nằm trong lời giải mà chưa có cận cảnh nào trước cảnh Thử thách → sai luật sòng phẳng.
- Cảnh lời dài nhưng chỉ một khung → bị báo `⚠ Đứng hình`. Thêm người đi (`walk`), `talk`, `fogBand`, zoom chậm, hoặc đổi khung theo cue.
- Không máu me, không tả xác. Không dùng SFX hài. SFX của kênh: `tick snap chime knock creak drip wind thunder heartbeat click stinger whoosh scratch gong`, âm lượng 0.25–0.5.

## 10. Xem mẫu
`videos/145-dong-ho-dung-luc-9-gio-12/video.js` (tập 1, 45 cảnh). Tìm theo hàm thay vì đọc cả file: `grep -n "thuThach(\|theNghiPham(\|taiHien(\|khoanhKhac(" videos/145-*/video.js`, rồi đọc ±15 dòng quanh chỗ đó. Bộ mẫu đủ nhân vật, cảnh, giao diện: `videos/zz-thu-pho-suong/video.js` (100 dòng).
