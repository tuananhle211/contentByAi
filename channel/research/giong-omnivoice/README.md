# Mẫu giọng OmniVoice (10/11/2026)

Tạo từ OmniVoice server trên PC ở nhà (RTX 3070, `k2-fsa/OmniVoice`), qua endpoint `/v1/audio/speech`, `speed: 1.0`.

Câu đọc thử (lấy từ short 078 "Thư viện vong"):
> Ở lò lừa giải hạn online, có hẳn một tập hồ sơ, tên là: Thư viện vong. Chồng ngáy to? Vong. Lễ giải: ba triệu. Ghi thiếu dấu? Vong không nhận.

- `01-…mp3` → `24-…mp3`: từng giọng một.
- `TAT-CA-GIONG.mp3`: cả 24 giọng ghép liền, cách nhau 1,2 giây; mốc thời gian từng giọng xem `muc-luc.txt`.
- `078-omnivoice-default.mp3`: lời đọc trọn short 078 bằng giọng `default`, tốc độ 1.0.
- `voice_samples.py`: script tạo lại các mẫu (`python3 voice_samples.py <thư mục ra> [tốc độ, mặc định 1.0]`). Link trycloudflare đổi mỗi lần bật tunnel → sửa biến `U` trong script.

Lưu ý: theo `/voices`, file mẫu của anh_khoi, bao_trung, fb1–fb6, ngoc_ngan, nguyet_nga, phong_vien_nam cùng dài 4,02 giây và cùng nặng 692,1 KB, nên có thể là cùng một file mẫu.

## Đã loại khỏi danh sách (lỗi khi dùng thật, 23/11/2026)
`anh_khoi`, `china-blogger`, `nguyet_nga`, `mi-pham` (đã xoá file mẫu `17-mi-pham.mp3`; `TAT-CA-GIONG.mp3` vẫn còn đoạn cũ). Không dùng `ngoc_ngan` (nhái người thật). Giọng vẫn còn trên server OmniVoice ở PC nhà, chỉ là không chọn nữa.
