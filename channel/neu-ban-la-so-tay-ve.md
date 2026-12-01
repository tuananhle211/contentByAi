# Sổ tay vẽ — Nhân Gian Chưa Kể (`neu-ban-la`)

Agent vẽ đọc file này **thay cho** cả bộ `channel/nhan-gian*.js`. Cần chi tiết một hàm thì `grep -n "export function <tên>" channel/nhan-gian*.js` rồi đọc đúng hàm đó. Bộ hình chung của từng tập nằm ở `videos/<slug>/chung.js`, đọc hết file đó.

## 1. Khung dọc (từ 24/11/2026: mọi video đều dọc 1080×1920, kể cả video dài)
- **Vẫn vẽ trên thế giới ngang 1920×1080** như mọi tập cũ (mặt sàn ~880–1000, toạ độ cũ giữ nguyên). `doc(video, …)` ở cuối `video.js` chiếu thế giới ấy vào khung dọc, phóng 1,2 lần. **Mỗi lúc người xem chỉ thấy ~900px bề ngang**, cả chiều cao 1080 của thế giới.
- **Máy quay tự bám nhân vật:** trước khi vẽ, `doc()` dò mọi `doll()`/`ch()`/`lie()` trong cảnh (người có `talk` > 0 nặng ký gấp 2,5), lấy tâm nhóm, làm mượt. Đổi cảnh con (nhánh `if (k.t < k.cue('b'))`) thì máy quay nhảy theo; cùng cảnh thì lia.
  - **Giữ nhân vật trong một cụm ≤ 600px bề ngang.** Hai người nói chuyện: cách nhau 200–350px, đừng 800px.
  - Nhân vật đi ngang: máy quay đi theo, nền trôi.
  - **Cảnh chỉ có đồ vật** (không có `doll`): máy quay nhìn x = 960. Đồ vật đặt ở chỗ khác thì gọi `aim(k, x)` (có trong `chung.js`) ngay trong `draw`.
  - Ghi đè từng cảnh trong file hình: `vx: 1200` | `vx: (k) => …` | `vx: [[0, 700], ['b', 1300], ['c', 960, 'cut']]` (mốc là giây hoặc cue; `'cut'` = nhảy, mặc định lia 1,2 giây). `vs: 0.9` hoặc `vs: (k) => …` để thu nhỏ khi đồ vật rộng hơn 900px (ví dụ tờ giấy, cuốn sổ mở).
  - Nhân vật làm nền mà không muốn máy quay để ý: `ch(k, …, { …, vw: 0 })`.
- **Chữ tự chuyển chỗ:**
  - `quote` lên vùng chữ phía trên hình, tự to lên, tự xuống dòng.
  - `tag` vào góc trên trái dải hình.
  - `chapter` chiếm giữa khung.
  - Phụ đề cứng tự chạy ở mép dưới hình.
  - **Đừng tự `k.text` chữ to trên thế giới**: nếu cần chữ trong hình (biển, giấy), đặt trong vùng ~900px quanh tâm khung và `maxWidth` ≤ 760.
- **Phụ đề cứng nằm ở y thế giới khoảng 975–1035** (mép dưới dải hình). Phụ đề này che chân nhân vật đứng ở mặt sàn 900–1000 và che đồ vật đặt dưới đất. Cách xử lý:
  - đặt vật chính cao hơn (y ≤ 940);
  - hoặc nâng cả cảnh: `up()` trong `videos/165-…/hinh-3.js`;
  - hoặc phóng và hạ tâm máy quay: `cam()`/`soi()`/`shade2()` + `vx: 960` trong `videos/165-…/hinh-1.js`.
- Ảnh thờ hoặc ảnh cưới vẽ bằng `doll()` phải đặt `vw: 0`, để máy quay không bị kéo về phía tấm ảnh. Thư viện đã sửa sẵn cho `anhOng` và `anhCuoi`.
- `lie()` không dùng kèm `view: 'side', flip: true`, vì mặt sẽ bị lộn ngược.
- Thumbnail vẫn 16:9 (`thumbs.js`, vẽ thẳng trên 1920×1080, không qua `doc`).
- **Không để viền đen** (từ 28/11/2026): `doc()` và `vframe()` gọi `fillBars` lấp dải trên/dưới bằng chính cảnh, phóng to, nhoè, tối đi. Facebook đánh dấu dải đen là "Bordered video" và hạ điểm Reel. Đừng tự tô đen kín hai dải ấy trong cảnh `vnative`, trừ cảnh cuối (poster, đăng ký).

## 2. Thứ tự vẽ trong `draw(k)`
Phông → nhân vật/đồ vật → `shade(k, a, lights)` → (hồi tưởng: `cold(k)`) → chữ `tag` / `quote` / `chapter`.
- Không tự vẽ sepia và không tự đẩy máy quay: `doc()` lo hai việc này.
- Gọi hàm vẽ vô điều kiện khi có thể. Ẩn/hiện theo cue bằng `k.at(cue, dur)` (0→1) hoặc `after(k, 'b')` (có trong `chung.js`).
- Cảnh con trong cùng một cảnh: `if (k.t < k.cue('b')) { …; return; }`.
- Mỗi 10–20 giây phải có hình mới: đổi góc, cận mặt, đồ vật, hoặc nhân vật đổi tư thế/cảm xúc.

## 3. Ánh sáng & màu (`/channel/nhan-gian.js`)
- **`shade(k, a, lights, { vig })`:**
  - `a` là độ phủ tối: ngày ngoài trời 0.15–0.25, trong nhà ngày 0.25–0.35, chạng vạng 0.5, đêm có đèn 0.7–0.85.
  - Mỗi đèn: `lights = [{ x, y, r, warm: 1, flicker: 1 }]`. Đèn dầu `oil(k, x, yĐáy, s)` thì đặt nguồn sáng ngay trên ngọn đèn.
- **`cold(k, a = 0.85)`:** phủ xanh lạnh cho hồi tưởng (năm 1967–1968), gọi sau `shade`.
- **Màu chữ:** `AMBER` cho câu chốt hoặc kỷ vật, `COLD` cho giọng "bên kia" hoặc điều rợn, `PAPER` mặc định.
- **Không bao giờ vẽ con ma hay mặt người chết hiện về.** Chỉ dùng: góc tối, đồ vật, bóng mờ ở cửa (`alpha` ≤ 0.5, không rõ mặt), bàn tay mờ (`gangTay` trong tập 165).
- Không máu me. Trẻ em không ở trong tình huống nguy hiểm trên hình.
- **Chữ:**
  - `quote(k, 'câu', cue, { color, size: 50–66, until: 'cue' })` cho câu thoại then chốt.
  - `tag(k, 'MƯỜI BỐN THÁNG BẢY', cue)` cho thời gian hoặc địa điểm.
  - `chapter(k, n, 'Tên Chương')` ở cảnh mở chương, chỉ trong 3 giây đầu cảnh: `if (k.t < k.cue('a', 3)) chapter(…)`. Đặt trước `return` của cảnh con.
- Đạo cụ chung:
  - `oil(k, x, yĐáy, s)`: đèn dầu.
  - `hearth(k, x, y, s, fire)`: bếp ba ông đầu rau.
  - `broom(k, x, y, s, nghiêng)`: chổi.
  - `dust(k, x, y, w, h)`: bụi bay trong vùng sáng.

## 4. Nhân vật búp bê (`/channel/nhan-gian-doll.js`, gọi qua `ch` / `lie` của `chung.js`)
`ch(k, x, yChân, cao, { ...PRESET, view, action, arms, face, talk, tears, look, flip, alpha, hat, vw })`
- `view`: `'front'` | `'side'` (nhìn nghiêng quay phải; `flip: true` thì quay trái).
- `action`: `'stand'` | `'walk'` (pha bước lấy từ x, nên x phải đổi theo thời gian) | `'sit'` | `'kneel'`.
- `arms`: `'down' | 'hold' | 'chest' | 'point' | 'wave' | 'cover' | 'raise' | 'back' | 'hips'`, hoặc `{ r: [[khuỷu], [tay]], l: … }`.
- `face`: `calm | sad | cry | fear | shock | angry | smug | happy | blank | sleep`.
- `talk` 0..1 là nhép miệng, chỉ bật trong lúc câu thoại của người đó đang đọc: `talk: after(k,'q') && !after(k,'b') ? 0.5 : 0`. `tears` 0..1.
- Giá trị trả về `info.hand = [x, y]` là bàn tay phải, dùng để đặt đồ cầm tay.
- Cỡ: người lớn 300–360, trẻ 12 tuổi 250–280, cận mặt dùng `zoom(k, cx, cy, 2.3, () => ch(k, cx, …, 560, …))` (xem `mat()` trong `videos/142-…/video.js`).
- `lie(k, x, y, cao, preset)` vẽ người nằm (xoay −90°, đầu về phía x − cao).
- **Người nằm nghiêng quay lưng** (bà "nằm quay mặt vào vách"): dùng `namQuay(k, x, yMặtChiếu, dài, { hair, top, blanket, shake })` trong `videos/172-tam-guong-dau-giuong/chung.js` (chép sang `chung.js` tập mới). Hàm vẽ đủ: đầu nhìn từ sau có tóc chải về búi thấp, tai trên, gáy, gối riêng, áo có vai – eo – hông, chăn từ eo xuống. Trả về `{ head, bun }` để cài trâm. **Đừng ghép vài khối tròn** (đầu + vai + mặt) rồi phủ một vòm chăn: người dùng chê "giống cục đồ chơi" (28/11/2026).
- **Tay cận cảnh** (chạm gối, vỗ chân, cầm đồ, vuốt vải): dùng `tayCan(k, xVai, yVai, xCổTay, yCổTay, { w, skin, sleeve, sleeveLen | cuff, pose: 'flat'|'point'|'grip', mirror, old, wet, taper })` trong `videos/172-tam-guong-dau-giuong/chung.js`. Hàm vẽ tay áo có nếp và cổ tay áo, mu bàn tay, từng ngón có đốt và móng, gân tay người già. Tay vươn ra từ phía người xem thì đặt `taper` 1,5–1,8 cho to dần về phía vai. **Không vẽ tay bằng một ống tròn + cục tròn**, và không kéo một cánh tay dài từ lưng người này sang người kia trong cảnh rộng: người dùng chê "vẽ chỉnh chu vào, cái tay kỳ thế" (28/11/2026). Cần cho thấy một hành động bằng tay thì cắt sang cận cảnh bàn tay.
- Xe đạp: `dollBike(k, x, yĐất, cao, { rider: {...PRESET, face}, frame: 'nu', basket, flip })`.
- Bế trẻ sơ sinh: `boc(k, x, y, s)` (bọc chăn hoa, không lộ mặt em bé; `/channel/nhan-gian-babi.js`), đặt vào `info.hand`.

## 5. Phông có sẵn (đều vẽ trên 1920×1080)
| Hàm | File | Ghi chú |
|---|---|---|
| `nha(k, { time: 'day'\|'night'\|'now', door 0..1, tu 0..1, years, chong, mist, incense })` · `NHA = { door: 330, altar: 930, tu: 1420, floor: 870, lamp }` | `nhan-gian-ke.js` | Gian giữa nhà ngói: bàn thờ + ảnh thờ (`years` ghi dưới ảnh), tủ gỗ, cửa bức bàn, chõng tre |
| `anhOng(k, x, y, s, { years })` | ke | ảnh thờ chân dung |
| `cua(k, { open })` · `CUA` | ke | cửa gỗ nhìn từ trong, toàn khung |
| `buong(k, { net, now }, fn)` · `BUONG` · `chan(k, x0, x1, y)` | ke | buồng ngủ + giường + màn; `fn` vẽ người nằm |
| `mo(k, x, y, s, fresh)` | ke | mộ đất có bia gỗ (mộ người lớn) |
| `sanNha(k, { time: 'day'\|'dusk'\|'night'\|'noon', moon, line, gateOpen })` · `SAN = { ground: 880, gate: 1600, door: 700 }` | `nhan-gian-babi.js` | sân gạch + nhà ngói ba gian (x 130–1330) + rào, cổng tre |
| `congNha(k, { time }, fn)` · `CONG` | babi | cổng tre nhìn gần |
| `baiMo(k, { time, moon })` | babi | bãi tha ma ngoài đồng, tre hai bên, mộ đất rải rác |
| `gocDa(k, { time })` · `DA` | babi | gốc đa đầu làng + quán nước |
| `gianNha(k, o)` · `GIAN` | babi | gian trong: rương, ảnh, đèn dầu, chiếu |
| `mam(k, x, y, s)` | babi | mâm cơm trên chiếu |
| `suong(k, a, y, h)` · `muaPhun(k, a)` | babi | sương trôi ngang · mưa phùn |
| `ngoXom(k, { time })` | `nhan-gian-magiau.js` | ngõ xóm, đường đất |
| `bepVach(k)` | magiau | bếp vách đất (ghép thêm `hearth`) |
| `cuoc(k, x, y, s, r)` · `duoc(k, x, y, s)` | magiau | cái cuốc · đuốc |

## 6. Âm thanh
Chỉ dùng `sfx: [['tên', cue | giây | ['cue', lệch], âm lượng 0.25–0.5]]` với các tên: `wind heartbeat creak drip owl stinger thunder gong knock click whoosh sparkle chime tick`. Không dùng SFX hài. Không nhạc nền.
- Âm huýt sáo và lội nước (tổng hợp trong `scripts/sfx.mjs`, từ tập 181): `huyt` (câu đầu, 7 nốt lên rồi xuống, 2,4 giây), `huyt2` (câu sau có đuôi láy, nghe xa có vang, 3,6 giây), `huyt2dai` (đuôi láy dài, 5 giây), `huytbe` (trẻ con huýt hụt, 2,1 giây), `huytgia` (ông già huýt run, 2,8 giây), `loi` (5 bước lội nước, 4,8 giây). Muốn tiếng huýt không đè lời: tách `say` thành mảng `{ text, pause }` để chừa khoảng lặng, đặt sfx ở `['cueSau', -pause]` (mẫu `videos/181-huyt-sao-ban-dem/video.js` s01).

## 7. Lỗi hay gặp
- Hai nhân vật cách xa nhau quá 600px thì máy quay chỉ thấy một người.
- Đồ vật cận cảnh đặt lệch tâm mà không gọi `aim()` thì bị cắt mép.
- Chữ tự vẽ rộng quá 900px thì bị cắt.
- `k.at()` không nhận mảng cue. Muốn lệch thời gian thì dùng `k.cue('b', 1.2)`.
- Cue phải có trong lời của cảnh, nếu không sẽ lỗi `Không có cue`. Cue chung có sẵn là `start` và `end`.
- Nhân vật đi bộ cần `x` đổi theo `k.at(…, 'linear')`, nếu không chân bước tại chỗ.
- `quote` của câu thoại nên khớp đúng chữ trong lời, ngắn hơn cũng được.
- Đêm thì `shade` 0.7–0.85 và phải có nguồn sáng, đừng để cả khung đen.

## 8. Khung file (chế độ song song)
```js
import { shade, cold, quote, tag, chapter, oil } from '/channel/nhan-gian.js';
import { nha, NHA, cua, buong, chan } from '/channel/nhan-gian-ke.js';
import { sanNha, baiMo, boc } from '/channel/nhan-gian-babi.js';
import { BO, TOI, ch, after, zoom, black, aim, cayKhe, sanKhe } from './chung.js';
export const s12 = {
  sfx: [['creak', 'b', 0.35]],
  draw(k) {
    if (k.t < k.cue('b')) { sanKhe(k, { time: 'day' }); ch(k, 1150, 960, 330, { ...BO, view: 'side', face: 'calm', arms: 'hold' }); shade(k, 0.2, [{ x: 960, y: 300, r: 1700 }], { vig: 0.45 }); return; }
    black(k, '#1a130d'); aim(k, 960); /* đồ vật cận cảnh */ shade(k, 0.35, [{ x: 960, y: 560, r: 640, warm: 1 }], { vig: 0.6 }); quote(k, 'Câu chốt.', 'b', { color: AMBER, size: 58 });
  },
};
```
Tập mẫu đầy đủ (khung ngang cũ, cùng bộ hình): `videos/142-ong-ke-tieng-go-thu-tu/video.js`.
