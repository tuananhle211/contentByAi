# Sổ tay vẽ — Hạt Bụi Xanh

Dành cho agent vẽ hình ở chế độ song song (skill `lam-video` §5). Đọc file này **thay cho** việc đọc hết `channel/hat-bui-xanh.js` (~900 dòng) và `channel/hat-bui-xanh-3d.js`. Cần chi tiết một hàm: `grep -n "export function tênHàm" -A 14 channel/hat-bui-xanh.js`.
**Ai thêm/sửa hàm `export` trong `channel/hat-bui-xanh*.js` phải cập nhật dòng tương ứng ở đây cùng lúc.**
Giọng kênh: phim tài liệu khoa học nghiêm túc, **không hài** (không mặt cười, không SFX `boing/bonk/wahwah/scratch/gulp`). Cảm xúc: choáng ngợp → bất an → kinh ngạc → lặng.

## 1. Import (chép, bỏ cái không dùng)
```js
import { P, fill, space, bigNum, label, chip, chapterTag, scaleBar, countdown, human, landmark81, earth, thermometer, balance, elephant } from '/channel/hat-bui-xanh.js';
import { three, toScreen } from '/engine/gl3d.js';
import { starSystemScene, starSystemUpdate, SOLAR, AU, earthTextures, earthScene, earthUpdate, blackHoleScene, blackHoleUpdate } from '/channel/hat-bui-xanh-3d.js';
import { W, H, SRC, MP, sky, photo, … } from './chung.js';   // hằng số + hàm phụ của tập (agent chính viết)
```
Khung 1920×1080 (Shorts 1080×1920: nội dung y 150–1300, phụ đề y≈1420). `meta.gpu: true, post: 'cosmos'` → hậu kỳ tự thêm bloom/vignette/hạt phim, đừng tự vẽ vignette.

## 2. Luật hình của kênh
- **Nền tối** chủ đạo: `space(k, { n, drift })` hoặc `sky(k)` của chung.js (có tinh vân trôi — nền không bao giờ đứng yên). Nền kem `P.cream` chỉ cho cảnh so sánh/khái niệm (vd người vs Landmark 81).
- Màu: `P.cream` chữ · `P.gold` nhấn/số chính · `P.orange` hiểm hoạ · `P.red` cảnh báo · `P.earth`/`P.land` Trái Đất · `P.mute` chữ phụ · `P.ink` viền chữ.
- **Vật có thật → ảnh/clip thật** (`k.photo`, `k.clip`, tên trong `assets/credits.json`); **chỉ vẽ/3D khi mô phỏng/giải thích** và gắn `chip(k, 'MÔ PHỎNG', …, MP)` hoặc `'MINH HOẠ'`, giả thuyết gắn `'GIẢ THUYẾT'`. Chip nguồn của ảnh thật: `chip(k, 'NASA · SDO', 60, 70, SRC)` — chỉ tên nguồn, **không** ghi "ẢNH THẬT".
- **Không đứng hình ≥ 3 giây**: ảnh luôn Ken Burns (`zoom: [1.0, 1.15]`, `pan`), 3D luôn có camera trôi/quay, nền có `drift`. `--stills` dò đứng hình và báo `⚠ Đứng hình`.
- **Ảnh thật không đứng một mình quá ~6 giây**: thêm lớp của mình (vòng đánh dấu, nhãn số, thước đo) xuất hiện theo cue.
- Chữ trên hình: **một ý chính/khối chữ** (`bigNum` cỡ 70–120, `label` 40–60). Không đoạn văn. Mọi chữ IN HOA ngắn. Không đè chữ lên chi tiết chính của ảnh.
- Mỗi 10–20 giây đổi hình: dùng cue `{a}{b}{c}{d}` trong lời (đã đặt sẵn) — `k.at('b', 0.8)` cho hiện dần; đổi hẳn khung bằng `const q = k.at('c', 0.8)` rồi trộn `alpha`/vị trí, hoặc nhánh `if (k.t < k.cue('c')) {…} else {…}`.
- Chương: `chapterTag(k, 'TÊN CHƯƠNG')` góc trên trái chỉ ở cảnh mở chương (mờ, nhỏ). Không thẻ chương to.

## 3. Engine hay dùng
- `k.at(cue, dur, ease)` 0..1 · `k.cue('b', lệch)` giây · `k.t` giây trong cảnh · `k.d` độ dài cảnh · `k.gt` giây toàn video · `k.rand(i)` ngẫu nhiên cố định.
- `k.photo(name, x, y, w, h, { zoom: [đầu, cuối], pan: [[fx,fy],[fx,fy]], focus, dim, radius, border, credit, p, fx })` — cắt vừa khung, Ken Burns theo thời gian cảnh. Ảnh nhỏ (< 800 px) → đặt khung nhỏ có `radius`/`border`, đừng full màn hình.
- `k.clip(name, x, y, w, h, { at: 'cue', speed, zoom, pan, dim, radius, border })` — clip tự kéo chậm cho vừa cảnh, không đứng hình.
- `k.text(str, x, y, { size, font: 'title', color, align, maxWidth, fx: 'pop'|'fade'|'write', p, outline, outlineWidth })`.
- `k.ctx` canvas thuần cho gradient/vòng/mũi tên (`ctx.save()/restore()` mỗi lần đổi alpha, lineWidth).
- `sfx: [['whoosh', 'b', 0.3]]` — tiết chế: `whoosh`, `boom` (nhỏ), `slideDown`, `sparkle`, `drumroll` (hiếm), `chime`.

## 4. 3D (three.js) — `three(k, key, buildFn, updateFn, x, y, w, h, { exposure, alpha, scale })` → trả `st`
- **build tạo MỘT lần cho mỗi `key`** → mỗi bộ cấu hình khác nhau (danh sách hành tinh khác) dùng `key` khác và tạo scene **ở mức module** (`const SYS = starSystemScene({...})`), đừng tạo trong `draw`.
- `toScreen(st, st.planets.earth, x, y, w, h)` → `[sx, sy]` để đặt nhãn 2D lên hành tinh (gọi sau `three`).
- **Ngôi sao + hành tinh** (`starSystemScene({ planets = SOLAR, T })` + `starSystemUpdate(o)`): 1 AU = 10 đơn vị. Mọi tham số nhận số hoặc `(k) => số`.
  - `sunR` bán kính sao (AU; Mặt Trời thật 0,00465 — cảnh hệ hành tinh nên để 0,03–0,05 + chip "KHÔNG THEO TỈ LỆ"; khổng lồ đỏ lớn nhất ≈ 1,2). `hot` 0 khổng lồ đỏ (ô đối lưu to) · 1 Mặt Trời · 2 sao lùn trắng. `glow` độ sáng quầng.
  - Camera: `cam: [x,y,z]` (hoặc hàm) + `look`, hoặc `camDist` (30 ≈ thấy tới Sao Hoả) + `camTilt` (rad) + `camOrbit` (rad/giây, mặc định 0,02 — luôn trôi).
  - `speed` tốc độ hành tinh quay (0 đứng yên) · `a: { earth: 1.5 }` đổi bán kính quỹ đạo · `show: { mercury: 0 }` ẩn · `burn: { earth: 0..1 }` dung nham · `orbits` 0..1 vòng quỹ đạo · `shells` 0..1 + `shellR` (AU) lớp vỏ khí nở ra (tinh vân).
  - Hành tinh tự biến mất khi `sunR` vượt quỹ đạo của nó (bị nuốt). `SOLAR` = mercury 0,39 · venus 0,72 · earth 1,0 · mars 1,52 (bán kính hành tinh phóng đại).
  - Sao + một hành tinh riêng: `starSystemScene({ planets: [{ name: 'gas', a: 0.08, r: 0.5, color: '#D9B38C', a0: 0 }] })`, cho `a: { gas: (k) => … }` co dần để xoắn vào.
  - Cận cảnh bề mặt sao: `sunR: 0.08, cam: [0, 0.3, 3.2], orbits: 0, show: {…: 0}`.
- **Trái Đất** ảnh NASA: `const T = await earthTextures('/videos/<slug>/assets/')` (top-level await trong chung.js) → `three(k, 'earth', earthScene(T), earthUpdate({ spin, dist, lon }))`.
- **Hố đen**: `three(k, 'bh', blackHoleScene(), blackHoleUpdate({ orbit, dist, tilt }))`.
- 3D luôn kèm chip `MÔ PHỎNG`.

## 5. Bộ vẽ 2D (`channel/hat-bui-xanh.js`) — mỗi hàm một dòng
- `fill(k, color)` — ---------- nền ----------
- `cream(k)`
- `space(k, o = {})` — Vũ trụ: nền xanh đêm, sao lấp lánh cố định (seed), o.drift trôi chậm theo thời gian.
- `ocean(k, o = {})` — Biển: o.depth 0 (gần mặt) .. 1 (vực sâu) đổi màu; tuyết biển trôi; tia nắng khi nông.
- `surface(k, y = 430, o = {})` — Mặt biển nhìn ngang: trời trên, nước dưới đường y.
- `earth(k, x, y, r, o = {})` — Trái Đất phẳng: lục địa cách điệu quay chậm (o.spin vòng/giây), viền khí quyển.
- `bigNum(k, s, x, y, cue, o = {})` — Con số / chữ lớn (chữ trắng ngà, viền tối) — câu chốt của cảnh.
- `label(k, s, x, y, cue, o = {})`
- `src(k, s, o = {})` — Nhãn nguồn nhỏ góc dưới trái: "Nguồn: NOAA".
- `chip(k, s, x, y, o = {})` — Thẻ nhãn có nền (vd "MÔ PHỎNG", "ẢNH THẬT").
- `scaleBar(k, x1, x2, y, text, o = {})` — Thước đo ngang có vạch hai đầu + nhãn ở giữa; o.p vẽ dần.
- `human(k, x, yFoot, h, o = {})` — Người đứng: chân tại (x, yFoot), cao h px.
- `bus(k, x, yBase, len, o = {})` — Xe buýt (dài len px), đáy tại yBase, đầu xe bên phải.
- `landmark81(k, x, yBase, h, o = {})` — Landmark 81: tháp bó ống thuôn, đáy tại (x, yBase), cao h px.
- `plane(k, x, y, len, o = {})` — Máy bay chở khách nhìn ngang (dài len), thân tại độ cao y.
- `trex(k, x, yFoot, len, o = {})` — T. rex nhìn ngang (dài len), chân tại yFoot, đầu bên phải.
- `sauropod(k, x, yFoot, len, o = {})` — Khủng long chân thằn lằn cổ dài (Argentinosaurus) — dài len, chân tại yFoot, đầu bên phải.
- `whale(k, x, y, len, o = {})` — Cá voi xanh nhìn ngang, đầu bên phải. (x, y) = tâm thân, len = chiều dài px. o.swim 0..1 biên độ quẫy đuôi (tự chạy theo thời gian), o.f
- `krill(k, x, y, r, n = 120, o = {})` — Đàn nhuyễn thể (krill): chấm cam li ti quanh (x, y), bán kính r.
- `motorbike(k, x, yBase, len, o = {})` — Xe máy nhìn ngang (dài len), bánh chạm yBase.
- `elephant(k, x, yFoot, len, o = {})` — Voi châu Phi nhìn ngang (dài len), chân tại yFoot, đầu bên phải.
- `fishingBoat(k, x, yWater, len, o = {})` — Thuyền đánh cá gỗ miền Trung nhìn ngang (dài len), mạn nước tại yWater.
- `spout(k, x, y, h, p = 1)` — Cột nước phun (cá voi thở) tại (x, y), cao h, p 0..1.
- `heart(k, x, y, h, o = {})` — Trái tim (giải phẫu đơn giản, đỏ trầm) tâm (x, y), cao h; o.beat 0..1 phồng nhẹ.
- `eCar(k, x, yBase, len, o = {})` — Xe điện chở khách du lịch (dài len), bánh chạm yBase.
- `balance(k, x, yBase, w, tilt = 0, o = {})` — Cân đĩa: trụ tại (x, yBase), tay đòn dài w, nghiêng tilt (-1 trái nặng … 1 phải nặng). Trả toạ độ hai đĩa để đặt vật lên.
- `pitch(k, x, y, w, o = {})` — Sân bóng nhìn từ trên (dài w, rộng w*0.65), tâm (x, y).
- `ecg(k, x, y, w, h, bpm, o = {})` — Đường điện tim: khung (x, y, w, h); bpm nhịp/phút; chạy theo k.gt; o.color, o.label.
- `dotGrid(k, x, y, w, h, n, shown = 1, o = {})` — Lưới chấm để đếm số lớn: n chấm hiện trong vùng (x, y, w, h); shown 0..1 số chấm đang sáng; o.dead màu chấm đã tắt.
- `vnRoute(k, x, y, h, p = 1)` — Bản đồ đơn giản Hà Nội ↔ TP.HCM (đường cong chữ S, hai điểm), sóng âm lan p 0..1.
- `diver(k, x, y, h, o = {})` — Thợ lặn bóng tối (cao h) tại (x, y), bơi ngang. Thợ lặn bơi ngang (dài h, đầu bên phải): thân người nằm + bình khí + chân vịt.
- `months(k, x, y, s, on = [], p = 1)` — Lịch 12 ô tháng, các tháng trong `on` sáng cam (tháng 0..11) tại (x, y), ô cỡ s.
- `energyChart(k, x, y, w, h, p = 1)` — Biểu đồ hai đường "năng lượng tốn / thu" tại khung (x, y, w, h), p vẽ dần.
- `fossil(k, x, y, len, o = {})` — Bộ xương hoá thạch cách điệu (dài len) tâm (x, y).
- `blackHole(k, x, y, r, o = {})` — Hố đen + đĩa bồi tụ (tâm x, y, bán kính r).
- `baleen(k, x, y, w, h, o = {})` — Tấm sừng hàm (baleen) như răng lược: khung (x, y, w, h).
- `krillOne(k, x, y, len, o = {})` — Krill vẽ (giáp xác nhỏ) tâm (x, y), dài len, quay theo hướng phải.
- `chapterTag(k, s, dark = false)` — Nhãn chương góc trên trái (tên chương mờ) — kênh không dùng thẻ chương to.
- `lensedStars(k, cx, cy, R, s = 1, o = {})` — Trời sao bị thấu kính hấp dẫn bẻ cong quanh (cx, cy): sao gần tâm bị đẩy ra thành vòng; s 0..1 độ mạnh; o.ring vẽ v
- `lightCurve(k, x, y, w, h, p = 1, o = {})` — Đồ thị độ sáng sao (vi thấu kính): đường phẳng có một bướu; p 0..1 vẽ dần; khung (x, y, w, h).
- `solarSystem(k, cx, cy, rMax, o = {})`
- `oortShell(k, cx, cy, r, o = {})` — Vỏ đám mây Oort: các chấm băng thưa trong vành (cx, cy, r); o.stir 0..1 làm một phần bứt ra lao vào trong.
- `comet(k, x, y, len, ang, o = {})` — Sao chổi: đầu tại (x, y), đuôi dài len theo góc ang (radian, đuôi luôn hướng ra xa Mặt Trời).
- `supernova(k, x, y, r, p = 1)` — Siêu tân tinh: chớp sáng nở ra tại (x, y) bán kính r, p 0..1.
- `earthTorn(k, x, y, r, stretch = 0, shred = 0, tx = x + 400, ty = y)` — Trái Đất bị lực thuỷ triều kéo dẹt (stretch 0..1) rồi xé vụn (shred 0..1) về phía điểm (tx, ty).
- `ventSection(k, p = 1)` — Mặt cắt đáy biển dưới lớp băng + miệng phun thuỷ nhiệt (khung toàn màn hình), p 0..1 hiện sinh vật phát sáng.
- `shark(k, x, y, len, o = {})` — Cá mập nhìn ngang, đầu bên phải: mõm nhọn, đuôi lưỡi liềm (thùy trên dài), vây lưng tam giác, vây ngực dài, khe mang, lưng tối bụng sáng. (x, y) tâm thân, len chiều dài p
- `gravityRings(k, x, y, r, o = {})` — Các đường đẳng thế hấp dẫn đồng tâm quanh (x, y) — dùng để so ngôi sao và hố đen cùng khối lượng.
- `thumbLine(k, text, x, y, size, color = P.cream, o = {})` — Dòng chữ lớn viền tối.
- `thumbAsk(k, text, x, y, size, bg = P.gold, color = '#06101A', align = 'center')` — Dòng câu hỏi trên khối màu (nổi rõ ở cỡ điện thoại).
- `factBox(k, x, y, items, question, o = {})` — Hộp dữ kiện kiểu thumbnail người dùng tự làm (tập 079): nền tối bo góc, mỗi dữ kiện một "viên" màu, dòng cuối là câu hỏi. items = [[chữ, màu nền, màu chữ?], …]; question 
- `tooth(k, x, y, h, o = {})` — Răng cá mập (Megalodon) tâm (x, y), cao h; o.coat 0..1 phủ lớp mangan đen; o.white = răng trắng (cá mập trắng hiện
- `thermometer(k, x, y, h, level, o = {})` — Nhiệt kế đứng tại (x, y) cao h, mức level 0..1, nhãn text.
- `foodPyramid(k, cx, yb, w, o = {})` — Tháp chuỗi thức ăn 4 tầng tại (cx, y đáy), rộng w; o.top = danh sách nhãn ở tầng đỉnh; trả toạ độ tâm tầng đỉnh.
- `shortEnd(k, title)` — Cảnh cuối Short "BẢN ĐẦY ĐỦ": poster (meta.images.poster = thumbnail tập dài) + tên tập + mũi tên. Dùng trong draw của cảnh có cue {full}.
- `asteroid(k, x, y, r, o = {})` — Tiểu hành tinh đá tối (tâm x, y, bán kính r). o.rot góc quay, o.glow 0..1 lớp plasma khi xuyên khí quyển, o.di
- `triceratops(k, x, yFoot, len, o = {})` — Triceratops nhìn ngang (dài len), chân tại yFoot, tâm ngang x, đầu bên phải (o.flip để quay trái).
- `mammal(k, x, yFoot, len, o = {})` — Thú có vú nhỏ (cỡ chuột chù) nhìn ngang, dài len (kể cả đuôi).
- `bird(k, x, yFoot, len, o = {})` — Chim (gà) nhìn ngang, cao ~ len*0.75, chân tại yFoot.
- `cretaceous(k, o = {})` — Cảnh đất liền kỷ Phấn Trắng: trời (o.sky: 'calm'|'red'|'dark'), đồi xa, mặt đất tại o.y, dòng sông, cây tuế/dương xỉ/thông.
- `ejectaRain(k, p = 1, o = {})` — Mưa mảnh vụn nóng chảy rơi xuyên khí quyển: n vệt sáng chéo, p 0..1 mật độ, o.speed.
- `craterSection(k, cx, y, w, d, o = {})` — Mặt cắt địa tầng có hố va chạm: tâm cx, mặt đất y, rộng w, sâu d (px); o.p 0..1 khoét dần, o.melt hiện lớp đá nóng chảy.
- `tsunami(k, x, yBase, h, w, o = {})` — Bức tường sóng thần: chân tại (x, yBase), cao h, rộng w, hướng sang phải; cuộn đầu sóng.
- `fishFossil(k, x, y, len, o = {})` — Cá hoá thạch trong đá, các hạt thuỷ tinh (spherule) phát sáng ở mang. (x, y) tâm, dài len, o.beads 0..1.
- `countdown(k, s, o = {})` — Đồng hồ đếm ngược (hộp tối + chữ vàng), góc trên phải mặc định.
- `anglerfish(k, x, y, len, o = {})` — Cá cần câu (cá cái) nhìn ngang, tâm (x, y), dài len, đầu bên phải; mồi phát sáng nhấp nháy.
- `depthGauge(k, d, o = {})` — Thước độ sâu dọc bên phải: 0 m ở yTop, maxM ở yBot; d = độ sâu hiện tại (m) → kim chỉ.

## 6. Lỗi đã gặp (đừng lặp lại)
- Chữ tràn khung / chồng nhau (nhãn đồng hồ 139, chữ thumbnail 109): đo bằng `maxWidth`, để ≥ 40 px lề, hai nhãn cùng hàng cách ≥ 60 px.
- Đứng hình 4–9 giây ở cảnh chỉ có chữ trên nền tối (115, 139): nền phải có `drift`/`sky`, hoặc vật trôi/quay.
- Ảnh có chữ/nhãn của nguồn (Webb chú thích, logo NASA): phóng to/kéo khung để cắt khỏi màn hình.
- Vòng đánh dấu lệch vật thể (139 thumbnail): mở ảnh ra xem toạ độ thật rồi mới khoanh.
- Hình người/vật "sợi mì" khi thu nhỏ (109): vật quan trọng cao ≥ 120 px.
- Clip 720p để full màn hình → mờ: đặt khung nhỏ có `border`.
- Dòng ghi công tự động của `k.photo`/`k.clip` ở ảnh toàn khung bị máy quay tự đẩy (camera 0.04) cắt mất mép phải (175): với ảnh CC BY/BY-SA toàn khung, tắt `credit` và tự vẽ dòng "© tác giả · giấy phép" ở góc phải dưới, cách mép ≥ 40 px (xem `hinh-2.js` tập 175). Ảnh khung tròn/ảnh trượt cũng tự vẽ dòng này.
- Tranh minh hoạ có chữ tiếng Anh nằm giữa hình (Ngân Hà NASA/JPL `ngan-ha-mh`): cắt khung không đủ → dùng `cleanGalaxy` trong `videos/175-…/hinh-2.js` (xoá chữ/lưới một lần ở khung đầu, vá màu lân cận).
- Ảnh macro/ảnh rất nhỏ (Pale Blue Dot 454 px, Proxima 604 px): khung nhỏ/tròn; nếu buộc toàn khung thì chấp nhận mềm cho cảnh lặng, khoanh chấm theo toạ độ đo trên ảnh gốc.
