---
name: kenh-neu-ban-la
description: Hồ sơ & "vibe" kênh Nhân Gian Chưa Kể (id Studio `neu-ban-la`, handle @nhangianchuake; trước 13/11/2026 là kênh "Nếu Bạn Là" về lừa đảo) — truyện tâm linh, kiêng kỵ dân gian Việt kể ngôi "tôi", nghiêm túc, văn truyện ngắn có cú lật, 15–20 phút/truyện, hoạt hình 2D tông tối. Đọc TRƯỚC khi làm video, kịch bản, thumbnail, ý tưởng hay tiêu đề cho kênh này — khi người dùng nhắc "Nhân Gian Chưa Kể", "Nếu Bạn Là", "kênh tâm linh", "kênh truyện ma", hoặc chủ đề trong Studio có `channel: "neu-ban-la"`.
---

# Kênh Nhân Gian Chưa Kể — vibe kênh

Quy trình sản xuất chung nằm ở skill `lam-video`. File này quyết định giọng, hình và nhịp; khi hai bên khác nhau, file này thắng.

Ngày 13/11/2026 kênh đổi hướng: bỏ truyện lừa đảo kể ngôi "bạn", nhân vật chibi. Skill cũ lưu ở `channel/research/2026-11-13-skill-neu-ban-la-cu.md`. Các video lừa đảo 064–098 để riêng tư hết, không làm tiếp.

## Danh tính
| | |
|---|---|
| Tên / handle | **Nhân Gian Chưa Kể** · @nhangianchuake · id Studio vẫn là `neu-ban-la` |
| Câu định vị | Những chuyện người xưa truyền tai nhau, mà chưa ai giải thích được |
| Ngách | Truyện tâm linh xoay quanh **một tín ngưỡng hoặc điều kiêng kỵ dân gian Việt có thật** (ma xó, ma da, quỷ nhập tràng, gọi hồn, chim lợn, bùa Lỗ Ban, trùng tang…). Truyện hư cấu, tín ngưỡng phải đúng |
| Định dạng | **Một truyện trọn trong một video dài 15–20 phút**, không chia phần. Series nhiều tập tụt view rất nhanh (xem báo cáo) |
| Khung hình | **DỌC 1080×1920 cho mọi video, kể cả video dài** (người dùng 24/11/2026: "Từ giờ chuyển hết video sang dạng dọc kể cả video dài"). Một file `video.mp4` dùng chung cho YouTube và Facebook. Thumbnail YouTube vẫn 16:9. **Khung phải lấp đầy 9:16, không viền đen** (Facebook 28/11: dải đen = "Bordered video", hạ điểm Reel) — `doc()`/`vframe()` tự lấp bằng `fillBars`. Xem mục Hình → Khung dọc |
| Sổ tay vẽ | `channel/neu-ban-la-so-tay-ve.md` (API rút gọn cho agent vẽ, chế độ song song) |
| Nghiên cứu | `channel/research/2026-11-13-tim-ngach-tam-linh.md`. Kênh mẫu: Chuyện Ma Đừng Kể, Khuất mặt Kỳ Truyện, Nam Dị Lục, Dạ Hành Dị Tạp |
| Thiết lập kênh | `channel/neu-ban-la-thiet-lap.md` (tên, mô tả, từ khoá, ảnh) · ảnh kênh: `channel/art-neu-ban-la.js` |
| Bộ dùng chung | `channel/nhan-gian.js` (nhân vật, phông, ánh sáng, chữ, cảnh cuối) |
| Tập mẫu | `videos/100-ma-xo-goc-bep-nha-ba-ngoai` (kịch bản `kich-ban.md` + `video.js`) |

## Viết truyện
- **Ngôi "tôi" hồi tưởng.** Người kể là người lớn kể lại một mùa, một đêm trong quá khứ (thập niên 80–2000), có năm và địa danh hư cấu cụ thể.
- **Văn như truyện ngắn**: câu ngắn, chi tiết giác quan (tro dày lún một đốt tay, nước nhỏ thành vũng), không đùa, không chửi thề, không giọng tuyên truyền.
- **Cấu trúc A–B–B–C**: dựng (A, một tình huống hoặc một vật lạ) → hai lần lặp cùng một mẫu, lần sau căng hơn (B, B) → lần thứ ba phá mẫu (C).
- **KHÔNG dùng mô típ "ba điều cấm, rồi tôi phạm cả ba"** (người dùng 19/11/2026: lặp ở 106, 121, 124, 127, 130 nên nhàm). Bỏ hẳn tờ "1. 2. 3." (`rules()`) và thẻ liệt kê điều cấm. Chỉ thỉnh thoảng (tối đa 1 trong 4–5 tập) cài **một** lời dặn hoặc kiêng kỵ duy nhất, lồng tự nhiên vào lời kể. Động lực câu chuyện thay bằng thứ khác: một bí ẩn cần điều tra, một món đồ lạ, một lời hứa, một cuộc đếm ngược tự nhiên, một người lạ, một lỗi lầm. Hai tập liền nhau không dùng cùng một khung truyện.
- **CHÂN THẬT, KHÔNG VIỂN VÔNG** (người dùng 20/11/2026, sau 130/133/136): truyện phải nghe như chuyện có thật của một nhà nào đó.
  - Thế giới thật 100%: thời kỳ, giá cả, nghề nghiệp, đồ vật, thủ tục đúng; người trong truyện phản ứng như người thật (báo xã, đưa đi viện, hỏi hàng xóm, cãi nhau, mai vẫn phải đi làm).
  - Cái rợn nhỏ, qua giác quan, có thể chối được: một tiếng động, một mùi, đồ vật xê dịch, ngày tháng trùng, câu người chết hay nói, đứa trẻ biết điều nó không thể biết. Cái nào cũng *gần như* giải thích được, nhưng không cái nào giải thích trọn (vẫn không debunk).
  - Tối đa MỘT khoảnh khắc "không thể" mỗi tập, gần cao trào, một người thấy, trong ánh sáng kém. KHÔNG cảnh phô diễn (đám rước lồng đèn tự đi, cá chép trôi ngược về đúng bến, trăng dưới giếng hát giọng bố, đếm ra 11 bàn chân).
  - Logic con người phải kín: động cơ, mốc thời gian, ai biết gì lúc nào; cú lật là một sự thật của con người (bí mật, món nợ, lời nói dối vì thương), yếu tố ma chỉ là khung.
- **KHÓ ĐOÁN, ĐỔI MÔ TÍP (người dùng 02/12/2026: "từ tập sau thay đổi kịch bản 1 chút, khó đoán hơn, không người nghe cùng 1 mô típ bị chán").** Các tập 165–182 lặp một khuôn, người xem đoán được từ giữa truyện:
  1. bí mật của thế hệ ông bà từ mấy chục năm trước (thời chiến, bỏ nhà, đổi con);
  2. người khuất hoá ra thương / hy sinh / không giận → khóc, hoà giải;
  3. một nhân chứng già ngồi kể một mạch để giải bí ẩn (ông Cửu, bà ngoại, bà Sáu);
  4. người kể là đứa trẻ 10–12 tuổi, nhớ lại khi đã lớn;
  5. kết bằng "năm nào cũng vậy…" + một chi tiết rợn mới;
  6. con số năm tròn ("mười hai năm", "bốn mươi lăm năm");
  7. làng ven sông / ao đồng bằng Bắc Bộ.
  **Mỗi tập mới đổi ít nhất 3 trong 7 điểm trên, và không dùng điểm 2 hai tập liền.** Cách làm khó đoán:
  - Gài một giả thuyết hợp lý (một nghi phạm, một lời giải thích ai cũng nghĩ tới) rồi lật nó ở giữa truyện; cú lật chính không đoán được trước 70% thời lượng.
  - Cú lật có thể lạnh hoặc đáng sợ thay vì cảm động: người tưởng tốt có lỗi, nạn nhân hoá ra là người gây ra, người kể nhớ sai / chính người kể là nguyên nhân, "người khuất" không phải người ta tưởng.
  - Để người kể tự lần ra qua vật chứng và chi tiết lệch, không để một người già kể lại cả đoạn.
  - Đổi người kể (người lớn ở hiện tại, phụ nữ, người làm nghề), đổi bối cảnh (phố thị, chợ, bệnh viện, tàu hoả, miền núi, miền Tây), đổi kiểu kết (dừng ở một câu thoại, một phát hiện, một lựa chọn chưa làm).
  - Vẫn giữ các luật khác: chân thật, một khoảnh khắc "không thể", không debunk, không ma.
- **Ba lớp lật**:
  1. Giữa truyện: một vật hay giấy tờ lật thân phận (ví dụ chiếc vòng khắc cùng ngày sinh).
  2. Cao trào: lật ý nghĩa (thứ đáng sợ hoá ra là tình thương).
  3. Câu cuối: để ngỏ.
- **Cú lật phải vừa xúc động vừa khó hiểu** (người dùng yêu cầu 17/11): cao trào lật một bí mật của người sống, chạm vào tình thương hay lỗi lầm (ví dụ Quân đứng nhìn bạn chìm; vong đánh "tao không giận"), nhưng sau đó vẫn để lại một điều không giải được (hai bàn tay cùng lạnh, "hai tiếng thưa"). Cú lật phải được gài từ trước để người xem nghĩ lại thì thấy hợp lý, không "nhảy độp ra".
- **Soát đồng nhất trước khi build — BẮT BUỘC** (người dùng bắt lỗi 17/11: tập 106 nói đèo Khe "cách nhà sáu mươi cây số" rồi Ba Lăng "một trăm cây số", và đứa trẻ 14 tuổi đạp xe 200 km đi về trong một ngày):
  1. Viết **Sổ dữ kiện** trong `kich-ban.md` trước lời đọc: dòng thời gian (mùa, năm học, tuổi, rằm/mùng), nơi chốn và khoảng cách, đồ vật quan trọng (ai giữ, ở đâu, vì sao), ai biết bí mật gì, danh sách người.
  2. Chạy `node scripts/soat-kich-ban.mjs <slug dài> <slug short 1> <slug short 2>` và so từng con số, mốc thời gian, tên với Sổ dữ kiện; Shorts phải khớp tập dài.
  3. Tự hỏi từng cảnh "có làm được thật không?": quãng đường/thời gian đi lại, lịch âm (rằm tháng Sáu–Bảy là nghỉ hè, không phải mùa thi), vì sao nhân vật có mặt ở cảnh đó, vì sao đồ vật nằm đúng chỗ ấy, vì sao một người biết điều mình nói.
  4. Không đặt hai tên nghe gần nhau (Tùng/Tòng). "Tối hôm trước", "hôm sau" phải đếm đúng số ngày.
  Chi tiết ma quái được phép vô lý; **mọi thứ của người sống thì phải hợp lý**.
- **Gài rồi trả**: 5–7 chi tiết đời thường gài ở chương 1–2, tất cả phải trả hết ở cuối. Lập bảng gài → trả trong `kich-ban.md`.
- **Kết để mở**: không giải thích khoa học; dừng ở một chi tiết rợn mới hoặc một câu hỏi không lời đáp; câu cuối vọng lại câu mở đầu.
- **Tình tiết mạnh nhất phải nghe/thấy trong 3 giây đầu** (Facebook 28/11): câu đầu ghép niềm tin quen thuộc với cú bẻ ("Các cụ kiêng treo gương đối diện giường. Vậy mà trong gương nhà bà tôi có hai người nằm."). Khung đầu là hình của chính tình tiết ấy.
- **Hook 0–20 giây = [niềm tin/trò chơi/tục dân gian ai cũng biết] + [cú bẻ kỳ vọng]** (số liệu Facebook 21/11, xem Bài học từ dữ liệu). Câu đầu là chính niềm tin ấy ("Các cụ bảo, chim lợn kêu trên mái nhà nào…", "Ông Kẹ gõ cửa đúng ba tiếng…"); cú bẻ đến trước giây 20 ("Nhưng không ai trong nhà tôi chết cả", "bàn chân thứ mười một"). **20 giây đầu không nói năm nào, làng nào, tỉnh nào, nhà mấy gian**; bối cảnh để sau. Không lộ cú lật chính.
- **Viết và chấm hook theo skill `hook-20-giay`** (công thức từng giây, bảng chấm 10 điểm, số liệu Facebook).
- Giây 20–35: cảnh hook thứ hai đẩy tiếp biến cố (một chi tiết lạ hơn, kèm lời hứa "phải … sau tôi mới biết").
- **Từ tập làm sau 25/11:** không đặt lời giới thiệu kênh, lời mời đăng ký hay "xin bạn tắt bớt đèn" trước biến cố đầu tiên. Dời câu ấy xuống cuối chương 1 hoặc bỏ hẳn, vì số liệu cho thấy người xem rớt ở giây 20–24 (xem `hook-20-giay` mục 3). Tập 165, 168 giữ nguyên, người dùng không render lại.
- **Khung đầu tiên (giây 0) phải là hình rợn hoặc lạ nhất của truyện** (vật chứng, ví dụ tấm ảnh hai mặt nhoè, bàn tay đo một gang), không mở bằng cảnh nhà cửa. Trong 20 giây đầu đổi hình mỗi 3–4 giây; chữ trên hình hiện ngay từ câu đầu. Người dùng ngày 25/11: "20s phải thật cuốn hút, khiến người xem phải ở lại để coi hết."
- **Biến cố đầu tiên của dòng truyện chính trước phút 2**: đừng để chương 1 dựng làng, dựng nhà quá 60–80 giây; không giải thích lại thứ hook đã nói.
- **Ba vật chứng cụ thể** người xem nhớ được (mâm đồng méo, bát cơm có thìa đất, hộp sắt, chiếc chiếu cũ, nắm cát ướt…), mỗi vật quay lại ít nhất hai lần.
- Khi báo cáo kịch bản mới, thêm 1 dòng: **Hook lần này là gì + dự đoán tỉ lệ xem 3 giây (FB) có vượt 46,74% (Chim Lợn) không, vì sao.**
- Giữa truyện hỏi người xem đúng 1 câu.
- Cuối video: poster tập sau với một tình huống cụ thể, và câu hỏi bình luận chia hai phe.
- **Dài 2.300–2.700 chữ (≈ 11–13 phút ở tốc độ 0,95), không dưới 8 phút** (từ 28/11; trước đó 2.900–3.300 chữ). Lý do: Facebook 28/11 — 5 tập dài nhiều view nhất chỉ được xem hết 2,5–5,3%, trung bình xem 15–21% độ dài (2–3 phút đầu của tập 13–14 phút).
- **Cắt đoạn đệm, giữ nhịp đoạn giữa:**
  - Cảnh nào không đẩy truyện (chỉ nhắc lại điều đã biết, tả cảnh cho đủ dài, giải thích bối cảnh) thì bỏ.
  - Cứ 90–120 giây phải có một móc mới: chi tiết lạ hơn, vật chứng lộ thêm một lớp, câu hỏi mới, hoặc một lời hứa ngầm ("phải mười năm sau tôi mới biết…").
  - Mỗi chương ≤ 2,5 phút và kết bằng một câu móc sang chương sau.
- **Chia truyện thành 2 phần:** trợ lý Page gợi ý, **chưa áp dụng** — trước đây series nhiều tập tụt view nhanh, và tập dưới 8 phút mất quảng cáo giữa video trên YouTube. Chờ người dùng quyết.
- **An toàn**:
  - Luôn nói "các cụ tin rằng", "người ta gọi là".
  - Không hướng dẫn nghi lễ, không cổ súy "nuôi ma cầu lợi". Phim "Ma Xó" (06/2026) từng phải rời rạp sau văn bản nhắc nhở của Cục Điện ảnh.
  - Không máu me, không tả xác. Trẻ em không bị vẽ trong tình huống nguy hiểm.
  - Không dùng tên hay mặt người thật.
- Concept truyền thông: mỗi tập trúng ≥ 3 concept (#4 tâm linh, #9 bí mật, #11 cảm động, #2 kỳ lạ, #3 tranh cãi), mỗi thumbnail ≥ 2.

## Giọng & âm
- **OmniVoice giọng 05 `default`** (giọng nam, người dùng chọn 13/11), `speed: 0.95`.
- `lead 0.4 / tail 0.8 / pause 0.35`; cảnh kết có `tail: 2.5`.
- Kiểm tra máy chủ trước khi build: `curl $OMNI_URL/health`.
- **Một giọng đọc duy nhất**; thoại nhân vật do người kể đọc. Không dùng `meta.voices`. Không nhái giọng người thật.
- Không nhạc nền. SFX tiết chế, âm lượng 0.25–0.5, chỉ dùng `wind heartbeat creak drip owl stinger thunder gong scratch click whoosh sparkle`. Không dùng SFX hài (boing, wahwah, tada, drumroll, bonk).
- `transition: 'fade'`, `sfxTransitions: false`, `camera: 0.03`, `scribble: false`, `paper: '#07080c'`.
- **`gpu: true`** trong `meta`: vẽ canvas bằng GPU (Metal), vì cảnh tối của kênh dùng nhiều gradient và lớp phủ. Người dùng yêu cầu ngày 14/11.
- **Hình HD (từ 15/11):** dùng phông `channel/nhan-gian-hd.js` + `channel/nhan-gian-hd-sets.js` và nhân vật `charHD`. Mẫu: `videos/106-…/video.js`. Ví dụ dựng thêm cảnh: `lane` (đầu ngõ), `bedroom` (giường, màn).
  - Nền tĩnh bọc trong `cached(k, key, fn)`.
  - Trong `fn`, phải lấy `const ctx = k.ctx` **bên trong** callback. Nếu dùng biến `ctx` lấy từ ngoài, hình sẽ vẽ thẳng lên khung đầu và các khung sau mất nền.
  - `cached` vẽ trên canvas CPU rồi mới chép sang GPU, vì `filter: blur` trên nhiều hình nhỏ làm GPU đen khung.
  - Bọc mọi cảnh bằng lớp đẩy máy quay tuyến tính 6% kèm `filmGrade`, như hàm `grain` trong 106.

## Hình
2D phẳng **tông tối**, mỗi cảnh một nguồn sáng ấm: bếp lửa, đèn dầu hoặc trăng.

**Khung dọc (từ 24/11/2026, tập mẫu `videos/165-bao-mong-duoi-goc-khe`, tập 142 đã chuyển):**
- Cảnh vẫn vẽ trên thế giới ngang 1920×1080 bằng bộ hình cũ. Cuối `video.js`: `export default doc(video, { post: (k) => sepia(k, 0.72) })` (hàm `doc` trong `channel/nhan-gian.js`). Không bọc `grain` như cũ: `doc` tự đẩy máy quay 5%, đặt `meta.vertical`, `captions: true` (phụ đề cứng ở mép dưới hình), `camera: 0`.
- `doc` phóng thế giới 1,2 lần vào dải hình (y 320–1616), nên mỗi lúc chỉ thấy ~900px bề ngang. Máy quay tự dò `doll()` để bám nhân vật (người đang nói nặng ký hơn), đổi cảnh con thì nhảy, cùng cảnh thì lia. Ghi đè bằng `vx` / `vs` trong cảnh; đồ vật lệch tâm dùng `aim()`.
- **Dựng cảnh cho khung dọc:** nhân vật đứng thành cụm ≤ 600px; dùng nhiều cận mặt và cận đồ vật; đồ vật rộng (giấy, sổ mở) thì `vs: 0.88` hoặc để máy quay nhìn vào trang đang đọc.
- `quote` tự lên vùng chữ phía trên hình, `tag` vào góc trên trái dải hình, `chapter` ra giữa khung. `nextScene` / `subScene` tự dàn lại cho khung dọc.
- Shorts vẫn dùng `vframe` / `vline` như cũ.

**Thứ tự vẽ trong `draw`:** phông → nhân vật → `shade(k, a, lights)` → chữ (`tag`, `quote`, `chapter`). Chữ phải vẽ sau `shade`.
- `shade` phủ tối và khoét vùng sáng; `a` từ 0.35 (ban ngày trong nhà) đến 0.9 (đêm).
- `lights` dùng các hằng có sẵn (`KITCHEN.fire`, `ROOM.lamp`, `ROOM.moon`…) hoặc `{x, y, r, flicker, warm}`.

**Hồi tưởng:** gọi `cold(k)` sau `shade` để phủ đơn sắc xanh lạnh.

**Không bao giờ vẽ "con ma".** Chỉ dùng góc tối, đồ vật (bát cơm, vòng bạc…), `k.glowEyes` mờ (p ≤ 0.6, cỡ 0.3), bàn tay mờ.

**Nhân vật:** `BA`, `MINH`, `MINH_LON`, `ME`, `ME_GIA`, `BA_DO`, `TUN`. Đều là `body: man|woman|kid` (không chibi), `blush: false`, `plain: true`.
- Truyện mới tạo preset riêng theo cùng kiểu.
- Nằm: `lie()`. Bế trẻ sơ sinh: `baby()` (xem video 100).

**Phông có sẵn:** `kitchen` (bếp rạ, chum nước, xó tối, bát cơm; tham số `ash`, `brick`, `urn`), `house` (`time: day|dusk|night|storm`, `branch`), `room`, `bamboo`, `busRoad`, `pond`, `study`, `hospital`.

**Đạo cụ:** `bowl`, `jar`, `hearth`, `oil`, `urn`, `anklet`, `broom`, `well`, `lychee`.

**Phóng cảnh:** `zoom(k, cx, cy, s, fn)` để đẩy máy quay vào chi tiết.

**Chữ trên hình tối thiểu:**
- `tag` cho thời gian / địa điểm.
- `quote` cho câu thoại then chốt. Màu `COLD` cho giọng "bên kia", `AMBER` cho câu chốt.
- `chapter(k, n, title)` ở cảnh mở mỗi chương. Đặt kèm `chapter:` trong scene để build tạo mục lục.

**Cảnh cuối:** `nextScene` + `subScene` (nền tối) của `channel/nhan-gian.js`, không dùng template sáng của engine.

## Đóng gói
- **Tiêu đề: `[Từ khoá tín ngưỡng] | [câu ngôi thứ nhất gây tò mò]`**, ví dụ `Ma Xó | Góc Bếp Nhà Bà Ngoại 12 Năm Không Ai Được Quét`. Không chép khuôn "ĐỪNG…" của Chuyện Ma Đừng Kể.
- **Thumbnail** (`thumbs.js`, `export const style = 'clean'`):
  - nền tối, một nguồn sáng, một vật hoặc nhân vật làm điểm nhìn;
  - từ khoá tín ngưỡng to màu `AMBER`, kèm MỘT câu hỏi 2 dòng chữ `PAPER` (≤ 9 chữ) ở bên trái;
  - không dùng nền tia, không viền sticker (đó là kiểu kênh cũ).
  - **Video dài có thêm thumbnail DỌC 1080×1920** (người dùng 03/12/2026, từ tập 182) làm ảnh bìa khi đăng Facebook: trong `thumbs.js` thêm `export const doc = { a, b, c }` dùng `khung()` + `tieuDe()` của `channel/thumb-doc.js` (cùng cảnh với bản ngang, khung đứng quanh vật chứng; từ khoá ở trên, câu hỏi y≈1200, dải y > 1450 để trống cho caption/nút Facebook). Thu vật chứng cho lọt hẳn bề ngang 1080 (mẫu 182: áo `s: 1.5`; 187: mâm `ms: 0.8`). `node scripts/thumbs.mjs <slug>` → `thumb-doc-*.jpg` + `thumbs-doc-preview.jpg` (xem cả cỡ ô lưới); Studio → Gói đăng có mục tải.
- **Mô tả:**
  - 2 đoạn nhá truyện ngôi "tôi", rồi 1 câu tóm tắt;
  - `footer` ghi "Truyện hư cấu dựa trên tín ngưỡng dân gian về …", câu định vị kênh và lời mời đăng ký;
  - `links` gồm link đăng ký `https://www.youtube.com/@nhangianchuake?sub_confirmation=1`.
- **Tags:** từ khoá tín ngưỡng của tập + `truyện ma, chuyện tâm linh, truyện ma hoạt hình, hoạt hình kinh dị, nhân gian chưa kể`. Hashtags: `truyenma`, `tamlinh` + 1 thẻ chủ đề.
- **Facebook (Page Nhân Gian Chưa Kể):** đăng đúng file `video.mp4` dọc như YouTube (từ 24/11 mọi video đã dọc, có phụ đề cứng; từ 28/11 lấp đầy 9:16).
  - **Mọi video, kể cả từng Short, phải có `videos/<slug>/facebook.txt`.** Không có thì dễ bị chép mô tả YouTube: quá 400 ký tự, 9 hashtag. Short 167 dính lỗi này + viền đen, chỉ được 0,17 lần view trung bình.
  - **Caption 10–400 ký tự tính cả hashtag, không viết hoa toàn bộ, đúng 5 hashtag cố định** (theo trợ lý Page 28/11).
  - **Video dài:**
    ```
    [Tên truyện] | [câu dẫn kịch tính nhất] 🕯️
    [1–2 câu bí ẩn]. Bạn đã bao giờ nghe về điều này chưa?
    🕯️ Nhấn theo dõi trang để cập nhật những chuyện người xưa truyền tai nhau mỗi ngày.
    #truyenma #tamlinh #nhangianchuake #chuyentamlinh #kinhdi
    ```
  - **Short:**
    ```
    [câu tiêu đề gây tò mò]…
    [một tình tiết gay cấn]. Xem bản đầy đủ ngay trên trang của mình nhé!
    #shorts #reels #truyenma #tamlinh #nhangianchuake
    ```
  - **Đoạn nhá truyện dài** (ngôi "tôi", 300+ ký tự) của tập dài → `videos/<slug>/facebook-comment.txt`, ghim làm bình luận đầu. Gói Publer tự đưa vào cột bình luận đầu.
  - Mẫu: `videos/172-tam-guong-dau-giuong/facebook.txt` + `facebook-comment.txt`, `videos/173-short-guong-doi-giuong/facebook.txt`.
- **Shorts:** mỗi tập 2 Shorts 40–50 giây cắt từ những đoạn không lộ cú lật (gợi ý ở cuối `kich-ban.md`). Dùng `vframe` (tự lấp 9:16, không viền đen); mỗi Short có `facebook.txt` theo mẫu Short ở trên.
- **Lịch (người dùng chốt 21/11/2026):** mỗi ngày một video, 20:00 giờ Việt Nam; thứ tự tập dài rồi 2 Short của nó (poster cuối mỗi tập dài nối tập kế). `channels[].schedule` đã đặt mọi ngày 20:00.

## Hàng chờ truyện
Theo nhu cầu tìm kiếm, xem báo cáo.
1. ✅ Ma Xó: video 100.
2. Ma Da: "Mỗi năm sông lấy đi đúng một người", đã hứa trên poster cuối video 100.
3. Quỷ nhập tràng: kịch bản đã viết ở `videos/099-quy-nhap-trang-dem-thu-ba/kich-ban.md`. Người dùng đã bỏ chủ đề này làm tập đầu, dùng lại thì phải hỏi.
4. (Đã xoá 17/11: Kumanthong 118 + Shorts 119/120, người dùng bỏ.)
5. Gọi hồn.
6. ✅ Chim lợn: video 112 (đã đăng). Không làm lại.
7. Bùa Lỗ Ban (đang bão hoà; poster tập trước hứa Cầu Cơ).
9. ✅ Cầu Cơ: video 121 (17/11), công thức Gọi Hồn + nhân vật búp bê.
10. ✅ Ông Ba Bị: video 124 + Shorts 125, 126 (18/11). 
11. ✅ Ma Giấu: video 127 + Shorts 128, 129 (18/11; sửa 20/11: một điều kiêng, hướng chân thật).
12. ✅ Ông Giẳng Ông Giăng: video 130 + Shorts 131, 132 (18/11; sửa 20/11: một điều kiêng, hướng chân thật).
13. ✅ Nu Na Nu Nống: video 133 + Shorts 134, 135 (19/11). Khung mới: tự điều tra, không có điều cấm.
14. ✅ Bắc Kim Thang: video 136 + Shorts 137, 138 (19/11). Khung: món đồ lạ (38 lồng đèn) + lời hứa 37 năm; bộ cảnh miền Tây `channel/nhan-gian-kinh.js`; SFX `drum`.
15. ✅ Ông Kẹ | Tiếng Gõ Thứ Tư: video 142 + Shorts 143, 144 (20/11). Khung: tiếng gõ lặp lại trong đêm + bí mật gia đình 28 năm (ông bị phong, vào trại, bà báo đã chết; Ông Kẹ gõ ba tiếng chính là ông về thăm con). Một điều kiêng duy nhất ("nghe gõ đừng thưa"). Tập đầu theo hướng CHÂN THẬT: một khoảnh khắc "không thể" duy nhất (tiếng gõ thứ tư trong tủ). Bộ cảnh `channel/nhan-gian-ke.js` (gian giữa, tủ gỗ mở được, buồng + màn, cửa gỗ, trại phong, nghĩa trang trại, giấy báo tử, sổ, điện tín); SFX `knock`.
16. Báo Mộng | Dưới Gốc Khế, Một Gang Tay: đã hứa trên poster cuối 142 (thay Chim Lợn, trùng 112). Năm 2003, ông nội mất được 49 ngày về báo mộng cho bố đúng một câu "dưới gốc khế, sâu một gang tay"; bố đào được hộp sắt han gỉ, trong có chiếc vòng bạc trẻ con khắc tên một người nhà chưa ai nghe. Giữ hướng chân thật; khung khác 133/136/142.
17. ✅ Báo Mộng | Dưới Gốc Khế, Một Gang Tay: video 165 + Shorts 166, 167 (24/11). Tập dài đầu tiên làm khung dọc. Khung: lời báo mộng + kỷ vật đào lên (hộp luộc kim tiêm, vòng bạc "Lương An", tờ giấy sổ đỡ đẻ) + ngày hẹn có sẵn (14/7 âm người mẹ về thắp hương). Cú lật: bố chính là đứa trẻ tên An, ông đổi con năm 1967 rồi nói dối người mẹ. Một khoảnh khắc "không thể": ba nén hương đã cháy trên mộ nhỏ lúc chưa ai đến.
18. ✅ Ảnh Ba Người | Tấm Ảnh Mẹ Tôi Giấu Dưới Đáy Hòm: video 168 + Shorts 169, 170 (25/11).
    - Khung: lỗi lầm của người kể (lén viết thư theo con dấu hiệu ảnh) kéo người lạ từ quá khứ tới cổng.
    - Cú lật: hai cô "chết thay" thực ra chết vì đỡ mẹ trên mạn đò lật; bà Nhàn, người gieo tiếng "mang dớp", quỳ xin lỗi.
    - Một khoảnh khắc "không thể": ảnh in lại từ phim gốc có hai cô nắm tay mẹ.
    - Hook 20 giây làm theo yêu cầu "thật cuốn hút": khung đầu là tấm ảnh hai mặt nhoè, rồi hai cú bẻ "Mẹ đứng giữa. Mẹ vẫn sống." và "hai mặt nhoè như bị nước ngấm".
19. Tấm Gương | Bà Ngoại Tôi Không Cho Ai Gỡ Tấm Gương Đầu Giường: đã hứa trên poster cuối 168.
    - Kiêng treo gương đối diện giường; bà ngoại treo đúng chỗ ấy 40 năm.
    - Năm tôi 12 tuổi, nửa đêm thấy trong gương có hai người nằm, bà quay mặt vào tường.
20. ✅ Cúng Cô Hồn | Năm Nào Bà Tôi Cũng Nấu Dư Một Bát Cháo: video 178 (28/11). Shorts 179, 180 viết xong, chưa có giọng (máy chủ giọng hỏng; người dùng 01/12 bảo bỏ qua).
21. ✅ Huýt Sáo Ban Đêm | Ông Tôi Cấm Cả Nhà Huýt Sáo Sau Khi Trời Tối: video 181 (01/12), không làm Short (người dùng bảo bỏ qua).
    - Khung: một điều kiêng + tín hiệu gọi–đáp thời chống Pháp (câu sáo đầu/câu sau, đèn ở cửa sổ = có động) mà người kể vô tình đánh thức.
    - Cú lật: ông bị lính ép huýt gọi em về năm 1953, 45 năm tin mình lừa em; ông Cửu nấp cùng kể em đã thấy đèn mà vẫn tự về, láy dài cho bạn chạy.
    - Một khoảnh khắc "không thể": ván cầu ao lún, vệt chân trần ướt. Tập đầu có âm thật mang nội dung (tiếng huýt sáo tổng hợp `huyt`/`huyt2`).
22. ✅ Phơi Áo Qua Đêm | Cái Áo Mẹ Tôi Quên Ngoài Dây Phơi: video 182 (02/12), làm một agent, không Short.
    - Khung: một điều kiêng + món đồ lạ lặp lại (áo ướt, túi có cát → cát + hoa gạo → cát + kẹo lạc trên cột cổng → áo khô gấp trên hiên).
    - Cú lật: nhãn cổ áo "Khang" = áo ông ngoại mẹ lấy đêm bỏ nhà; ảnh thờ = ông già ở quán nước đầu ngõ, 12 năm phiên nào cũng qua sông; mẹ biết, mỗi người đợi người kia bước qua cái ngõ.
    - Một khoảnh khắc "không thể": cái áo căng phồng như có người mặc (qua cửa sổ). Kết: năm bà ngoại mất, trong túi có hai nắm cát.
    Shorts làm bù 02/12: 183, 184 (của 182) và 185, 186 (của 181).
23. ✅ Tiền Mua Đường | Tờ Tiền Tôi Nhặt Ở Ngã Ba Đầu Làng: video 187 + Shorts 188, 189 (02/12). **Tập đầu theo luật "khó đoán"** (đổi 6/7 điểm khuôn cũ).
    - Khung: điều kiêng nhặt tiền ngã ba + món đồ lạ lặp lại (mâm thừa một bát úp sấp) + đánh lạc hướng hai lớp (trả tiền, cúng lễ mà bát vẫn thừa; ngờ bà Hến bán xôi rải tiền).
    - Cú lật lạnh: người rải tiền mỗi đêm là bố (tiền gấp tam giác, đến bằng đường đê); bố ngủ gật tông anh Khải rồi bỏ chạy khi anh còn thở. Bố đi đầu thú, ba năm tù; mẹ anh Khải không tha.
    - Một khoảnh khắc "không thể": ghế đẩu ở chỗ trống tự lùi ra. Kết: bố ra tù về, mâm vẫn sáu bát, cái thứ sáu úp sấp.
24. ✅ Kỵ Tên | Mẹ Đặt Tên Em Tôi Trùng Tên Một Người Cả Họ Không Dám Nhắc: video 190 + Shorts 191, 192 (04/12), khung dọc, làm một agent. Đổi 7/7 điểm khuôn cũ (người kể 17 tuổi, khu tập thể nhà máy dệt thị xã 2001, bí mật của mẹ, vật chứng là giấy tờ).
    - Khung: điều kiêng đặt tên trùng người đã khuất + em khóc đúng 1 giờ, chỉ nín khi gọi "Na" + lạc hướng hai lớp (cô út đã chết về đòi tên → gia phả gạch đỏ không ngày giỗ: cô còn sống; Na là con riêng của mẹ → giấy báo tử họ Đỗ).
    - Cú lật lạnh: năm 1990 bà đứng sau cổng không mở cho cô Nguyệt bế con sốt cao; mẹ cầm nhẫn cưới đưa vào viện, Na mất 1 giờ 05 trong tay mẹ ("Na ơi, mẹ đây"). Bà đến chết vẫn không gọi tên ấy.
    - Một khoảnh khắc "không thể": cái nôi tự đưa lúc 1 giờ, dừng khi tôi gọi "Na à?". Kết: em ba tuổi bảo người lạ "Con tên là Na."
25. Đũa Cắm Bát Cơm | Đêm Nào Chị Y Tá Cũng Để Một Bát Cơm Ở Giường Số Chín: đã hứa trên poster cuối 190 (kiêng cắm đũa thẳng giữa bát cơm; người kể làm hộ lý bệnh viện huyện; giường số chín không có người nằm). Theo luật khó đoán.
8. Trùng tang (đang bão hoà).

## Bài học từ dữ liệu
- **13/11, hai lần góp ý.**
  - Lần 1, sau tập 1: "tiết tấu đều đều".
  - Lần 2: bản đầu của tập 2 (nhá cảnh nhanh sau cảnh mở, thẻ "CÒN 7 NGÀY", nhiều cú lật dồn dập, 10 giọng thoại) bị chê "nhảy độp ra không hợp lý", và người dùng **không muốn thoại nhiều giọng**.
  - Chốt lại:
    - Kể **liền mạch như tập 1, chỉ cải thiện thêm một chút**.
    - **Một giọng người kể**; câu thoại đặt trong lời kể.
    - Mỗi cảnh nối với cảnh trước bằng nhân quả, có suy nghĩ của người kể làm cầu nối.
    - Không chèn đoạn nhá cảnh, không thẻ đếm ngược, chỉ 2–3 cú lật được gài kỹ.
    - Có thể thêm vài nhân vật so với tập 1.
- **15/11, kịch bản Gọi Hồn (106) bị bỏ:** người dùng không muốn giải thích hiện tượng tâm linh theo khoa học (*"đây không phải kênh giải thích khoa học"*), vì người nghe bị hụt hẫng. Từ nay:
  - **Không** có đoạn "sau này tôi đọc sách, người ta bảo…".
  - **Không** có ai dàn dựng mọi chuyện.
  - Nhiều tình tiết ly kỳ khó giải thích, nối tiếp nhau và tăng dần.
  - Giữ **mập mờ giữa duy tâm và duy vật**; kết **để mở** bằng một câu hỏi mới.
  - Bí mật của người sống được phép có, nhưng không được dùng để giải thích phần tâm linh.
- **16/11: không cần duyệt kịch bản nữa.** Người dùng nói *"Làm đi ko cần phải duyệt kịch bản"*. Viết xong thì dựng và render luôn, báo tóm tắt truyện ở cuối.
- **17/11: Gọi Hồn (106) gần 100K view trên Facebook → công thức cần phát huy.**
  - Một **nghi lễ nói chuyện với người chết mà ai cũng biết** (gọi hồn sau 49 ngày) làm trục truyện.
  - Hồn nói ra **điều chỉ người chết biết**, từng bằng chứng nối nhau.
  - Kéo theo **bí mật gia đình của người sống** (bố có gia đình khác ở Ba Lăng): drama đời thường, ai xem cũng có ý kiến.
  - **Tiêu đề là một chi tiết trái khoáy cụ thể**: "Người về lại gọi vợ mình là chị".
  - **Hai danh tính** cho người về (bố hay cậu Út), không chọn. (Ba điều cấm bị phạm từng có trong 106, nhưng từ 19/11 không dùng làm khuôn nữa, xem mục Viết truyện.)
  - Chi tiết rất Việt: xe tải, thuốc lào, cái phích, quán nước, bưu điện, vàng mã ở khúc cua.
  - Hướng tiếp: cầu cơ, hồn nhập xác, báo mộng, xin keo (đều có người tìm), kết hợp chủ đề **thân thuộc + đáng sợ** (ông ba bị, ma giấu, đồng dao).
- **17/11 (sau): mặt nhân vật kiểu người thật bị chê "xấu quá"; người dùng gửi ảnh mẫu Khuất Mặt Kỳ Truyện.** Nhân vật mặc định từ nay là **búp bê** `channel/nhan-gian-doll.js`:
  - Đặc điểm: đầu to tròn, thân viên thuốc, tay ống tròn đầu, mặt ít nét (mắt chấm, khóc thì mắt long lanh; mũi một nét cong; miệng một vạch), viền nâu đậm đều, màu trầm phẳng, phủ `sepia(k)` ngả nâu vàng có bụi bay.
  - API: `doll(k, x, yChân, cao, { ...preset, view: 'front'|'side', action: 'stand'|'walk'|'sit'|'kneel', arms: 'down'|'hold'|'chest'|'point'|'wave'|'cover'|'raise'|'hips'|'back', face, talk, flip })`.
  - Đạp xe `dollBike(k, x, yĐất, cao, { rider, frame: 'nu', basket, flip })`; câu cá `dollFish(k, x, yĐất, cao, { ...preset, water, cast, bite })`.
  - **Quần áo thường của dân nông thôn Bắc Bộ, KHÔNG dùng trang phục dân tộc** (người dùng 17/11): `topStyle shirt` (sơ mi cổ bẻ, túi ngực) | `tee` (áo phông) | `canh` (áo cánh cổ tròn, `print: 'flower'` hoa nhỏ) | `baba` (áo nâu) | `army` (áo bộ đội cũ); `sleeve: 'short'`; `pants` + `roll` (xắn ống); dép tổ ong `shoes`; `hat non|coi|moquo` (khăn mỏ quạ)|`khan`|`cap`.
  - Preset khác: `kind man|woman|kid|old`, `hair bun|spiky|short|bob|long|buzz|bald`. Mẫu: `videos/zz-thu-rig/video.js`.
  - `channel/nhan-gian-rig.js` (người tỉ lệ thật) để dự phòng, không dùng mặc định.
- **17/11: hành động phải giống thật, nhân vật chi tiết hơn.** Người dùng chê cảnh đạp xe cũ (thân nhìn thẳng, chân không đạp, xe dính vào xe tải). Từ nay mọi cảnh hành động dùng `channel/nhan-gian-rig.js`:
  - `person(k, x, yChân, cao, { ...preset, action: 'walk'|'stand'|'sit'|'squat'|'kneel', face, talk, flip })`: nhìn nghiêng, có khớp IK; khi đi, pha bước lấy từ x nên chân không trượt.
  - `bicycle(k, x, yĐất, cao, { rider, frame: 'nam'|'nu', basket, flip, color })`: bánh quay đúng quãng đường, chân bám pedal, tay nắm ghi đông.
  - `fishing(k, x, yĐất, cao, { ...preset, water, cast, bite })`: ghế nhựa, cần tre, dây, phao, gợn nước.
  - Preset: `body man|woman|kid|old`, `shirt`, `shirtStyle shirt|baba|tank`, `sleeve long|short|none`, `pants`, `shorts`, `hair short|side|long|bun|buzz|tied|bald`, `gray`, `hat non|coi|cap|khan`, `stubble`, `beard`.
  - Cận mặt: cho `cao` lớn + `lw: 0.45`. Mẫu: `videos/zz-thu-rig/video.js`.
  - `charHD` (nhìn thẳng) chỉ còn dùng cho ảnh thờ hoặc cảnh đứng yên nhìn vào máy.
- **21/11: số liệu Facebook 5 video gần nhất** (người dùng dán từ trợ lý phân tích của Page):
  - Tỉ lệ xem 3 giây: Gọi Hồn 42,79%, Ma Xó 42,69%; **Chim Lợn 46,74%** vì mở bằng niềm tin quen thuộc ("chim lợn kêu trên mái nhà nào, nhà ấy sắp có tang") rồi bẻ kỳ vọng ngay ("nhưng không ai trong nhà tôi chết cả").
  - Mọi video dài rớt từ 100% xuống 28–34% ở giây 22–24: mở đầu kể bối cảnh quá sớm (Ma Xó mở bằng góc bếp nhà bà ngoại; nhiều tập mở bằng "Năm 1994, xóm tôi…").
  - Thời gian xem trung bình tốt nhất 3:06 (Chim Lợn): giữ nhịp ấy.
  - Đã sửa hook và render lại 133, 136, 142 + Short 144 (bỏ năm/địa danh khỏi 20 giây đầu, mở bằng niềm tin), gộp cảnh dựng làng của 133. **121–130 người dùng đã đăng (Facebook/YouTube, có tập chưa có `uploaded.json`) → giữ nguyên, không render lại.** Trước khi sửa tập cũ, hỏi người dùng tập nào đã đăng.
- **25/11: số liệu Facebook đợt 2** (chi tiết ở skill `hook-20-giay`):
  - Tỉ lệ xem 3 giây rớt còn 36,8–37,9%: Ông Kẹ bản cũ 37,05%, mở bằng "bà dặn".
  - Người lạ chỉ còn 49–87% (trước đây 96–98%), giữ chân rớt ở giây 20–24.
  - Đã làm Short 171 "Tiếng gõ thứ 4" theo hook Page gợi ý.
- **24/11: chuyển mọi video sang khung dọc 1080×1920, kể cả video dài** (người dùng, sau số liệu Facebook ưu tiên video dọc có phụ đề). Đảo lại quyết định 21/11 "video dài vẫn để ngang". Tập 142 render lại dọc (bản ngang cũ giữ ở `video-ngang.mp4`). Các tập 121–136 đã đăng thì giữ nguyên.
- **28/11: trợ lý Page, 28 ngày tới 27/11:**
  - Kênh tăng mạnh: 2,3 triệu lượt xem, 1 triệu người xem, +13.782 người theo dõi, 99 bài. Không bị giới hạn phân phối. Ảnh Ba Người (168) và Báo Mộng (165) cao hơn trung bình của kênh.
  - **Ba lỗi kỹ thuật:**
    1. Caption quá 400 ký tự hoặc 9 hashtag.
    2. Viền đen: 2 Short 27/11 bị "Bordered video" (dải đen của `vframe`); Gọi Hồn, Chim Lợn, Ma Xó là 16:9.
    3. Giữ chân: xem hết 2,5–5,3%, xem trung bình 15–21%.
  - **Đã sửa:**
    - `fillBars` lấp kín 9:16 cho `doc()`/`vframe()`.
    - Viết lại `facebook.txt` theo mẫu cho 21 video sắp đăng (131–174).
    - Thêm `facebook-comment.txt` cho 6 tập dài.
    - Rút độ dài tập, thêm luật nhịp đoạn giữa, đưa tình tiết mạnh nhất vào 3 giây đầu.
  - Video render trước 28/11 còn dải đen, nhưng đã đăng hết (người dùng 28/11: "còn mỗi video gương thôi") → giữ nguyên. Chỉ bộ Tấm Gương 172–174 render lại có `fillBars`.
- (Số liệu giữ chân: cập nhật bằng skill `phan-tich` sau khi đăng.)
