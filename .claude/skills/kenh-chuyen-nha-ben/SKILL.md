---
name: kenh-chuyen-nha-ben
description: Hồ sơ & "vibe" kênh thử Chuyện Nhà Bên (id `chuyen-nha-ben`, tiếng Việt, Reels/Shorts dọc ~40–60s, drama gia đình "kẻ ác → cú lật xúc động", nhắm Facebook Reels). Đọc TRƯỚC khi làm video, kịch bản, thumbnail, ý tưởng hay tiêu đề cho kênh này — khi người dùng nhắc "Chuyện Nhà Bên", "drama gia đình", "mẹ chồng ác", "kẻ ác có cú lật", "kiểu lão già keo kiệt", hoặc chủ đề trong Studio có `channel: "chuyen-nha-ben"`.
---

# Kênh Chuyện Nhà Bên — vibe kênh

Quy trình sản xuất chung: skill `lam-video`. File này quyết định *giọng, hình, nhịp*; khi hai bên khác nhau, file này thắng.
Kênh thử, tạo 23/11/2026. Tập mẫu đã chốt: **`videos/154-chuyen-nha-ben-me-chong-ac/video.js`** (copy cấu trúc, helper, meta). Kịch bản loạt 155–164: `channel/chuyen-nha-ben-kich-ban.md`. Output: `output/chuyen-nha-ben/<slug>/`.

## Danh tính
| | |
|---|---|
| Định dạng | Reels/Shorts dọc 9:16 (`format: 'short'`, `captions: true`), 40–60 giây, đăng Facebook Reels trước |
| Thể loại | Drama gia đình Việt: một nhân vật bị cả xóm/họ ghét → cú lật cho thấy họ hy sinh |
| Ngôi kể | "tôi" (người trong nhà) kể lại; truyện hư cấu, mô tả kết thúc bằng "Truyện hư cấu." |
| Hình | 2D anime đổ bóng cel (bộ `channel/pho-suong-nhan-vat.js` + `pho-suong-canh.js`), khung dọc qua `vframe`, tông theo cảnh (ấm trong nhà, lạnh đêm, `taiHien` cho hồi tưởng) |

## Công thức kịch bản (học từ Short "Lão già keo kiệt" — Vin No Brain, 556K view, 51s)
1. **Hook nghịch lý (0–6s)**: bị ghét → được thương; lộ kết quả, giấu lý do. Không tên riêng, năm, địa danh trong 10s đầu.
2. **Dựng "ác" (6–20s)**: 3 việc cụ thể, nhịp nhanh + lời phán xét của xóm/họ. Cài 1–2 manh mối ngay trong lúc dựng (VD 154: "chồng nhậu về bà không nói gì, chỉ mắng tôi"; "mắt bà bầm tím, tôi tưởng bà ngã").
3. **Rời đi / biến cố.**
4. **Lật bằng hệ quả + vật chứng** (thư, sổ tiết kiệm, USB, giấy ngân hàng…).
5. **Lời nhân vật nói lý do NGƯỢC ĐỜI** (sự tự trọng, sự che chở), không chỉ "thật ra tốt".
6. **Một câu chốt hy sinh**: "X năm, [nhân vật] chọn làm [người bị ghét], để [người kia] được [điều gì]."

Câu ngắn; cắt cảnh theo cue ~2,5–3 giây; chữ lớn trên hình ≤ 5 chữ, một dòng. Mỗi tập một kiểu "kẻ ác" mới — không lặp kiểu "keo kiệt mà thật ra làm từ thiện".

## KHÔNG làm (người dùng đã chê)
- Melodrama: thoại gào "Anh còn sống?", khóc lóc, bệnh nặng xin bữa cơm cuối, hỏi người xem "bạn chọn ai?" (tập 152 bị chê "cring quá").
- Truyện bí ẩn nhẹ không có "kẻ ác" (153) — được, nhưng người dùng chọn hướng công thức trên.

## Giọng đọc (chốt 23/11/2026)
- **MỘT giọng duy nhất cho cả video: OmniVoice `default`** (nam trầm miền Bắc), kể cả lời nhân vật nữ và người kể nữ. `meta.omniVoice: 'default'`, `speed: 1`, `lead 0.1 · tail 0.3 · pause 0.25`. Vẫn được tách lời nhân vật thành đoạn `{ v: 'vai', text }` (map vai → `default`) để ngắt nghỉ và đổi cảnh.
- Mỗi đoạn lời nhân vật ≤ 12 chữ, một câu: đoạn dài (thư 30–40 chữ) OmniVoice đọc dồn, vấp.
- Giọng đã loại (lỗi khi nghe thật): `anh_khoi`, `china-blogger`, `nguyet_nga`, `mi-pham`. Không dùng `ngoc_ngan` (nhái người kể chuyện có thật).
- Không nhạc nền, SFX nhẹ (`snap`, `heartbeat`, `stinger`, `sfxVolume 0.4`).

## Hình
- Mọi thứ vẽ trong `V(...)`/`can(...)` (khung dọc `vframe`, `s 1.15, y0 150`); chữ lớn `vl(k, text, 330, cue, {size})`; để trống y > 1400 cho phụ đề.
- Màu áo khác hẳn màu da (áo hồng nhạt từng trông như cởi trần ở cận mặt). Nhân vật `sit: true` phải có ghế/ghế đẩu vẽ dưới (`ghe` trong 153).
- Người kể lớn lên qua các năm: đổi preset `kid → girl → woman`.
- An toàn: không vẽ bạo lực, máu, cảnh đuối nước, hình ảnh bệnh tật; chỉ ám chỉ qua đồ vật, lời kể.

## Đóng gói
- Tiêu đề = câu "kẻ ác" ngắn + `#shorts` (VD "Bà mẹ chồng ác nhất xóm #shorts"). Thumbnail: cảnh "ác" mạnh nhất + 2 dòng ≤ 9 chữ.
- Không tự upload. Làm loạt: dựng hình song song (agent chỉ chạy `--stills`), render tuần tự từng video; người dùng muốn duyệt 1 video trước rồi mới render cả loạt.
