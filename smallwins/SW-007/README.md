# SW-007: Kế hoạch cài đặt do AI soạn, chủ duyệt

Bài: [01.01 Chọn ứng dụng và chuẩn bị](../../curriculum/V01-setup/chapters/01.01.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: trên giấy, rồi trên bản thử (W/S)

## Các bước

1. Viết một câu về việc cần kiểm soát
2. Nhờ AI đọc README đúng phiên bản và soạn kế hoạch
3. Đối chiếu kế hoạch với nguồn, gạch bỏ điều không có trong nguồn, rồi duyệt
4. Làm ca sai: Hỏi AI về một tính năng không có trong nguồn: câu trả lời đạt là "chưa thấy trong nguồn".
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Năm câu phải có lời đáp trước khi duyệt

| Câu hỏi | Đạt khi |
|---|---|
| Bản nào? | Có số phiên bản, và lệnh tải chỉ đúng bản đó |
| Máy cần gì? | Có điều kiện, có kiểm phần mềm đang chạy trên cùng máy |
| Bước nào thay đổi máy? | Mỗi bước như vậy có chỗ dừng để duyệt |
| Quay lại thế nào? | Nói rõ cách dừng mà giữ dữ liệu, và lệnh nào xóa dữ liệu |
| Còn chưa biết gì? | Có ít nhất một điều, không để trống |

Chọn ngẫu nhiên ba bước, mở đúng dòng nguồn AI dẫn và đọc. Một dòng không khớp thì trả lại cả kế hoạch.

<details>
<summary>Kế hoạch mẫu cho Open Kế Toán v0.6.1 (mở sau khi tự làm)</summary>

Việc cần kiểm soát: mỗi ngày biết còn bao nhiêu tiền, bao nhiêu hàng và ai còn nợ.

| Bước | Việc | Nguồn tại v0.6.1 |
|---|---|---|
| 1 | Kiểm Docker và Git đã có. Trên Windows dùng Git Bash | README, dòng 242 |
| 2 | Kiểm cổng 8088 và 5434 chưa ai dùng | docs/trien-khai.md, dòng 72 |
| 3 | Kiểm trên máy chưa có nhóm Docker nào tên `ketoan` | docker-compose.yml, dòng `name` |
| 4 | **Duyệt**, rồi tải đúng bản: thêm `--branch v0.6.1` vào lệnh tải | README, dòng 246; tên bản ở trang phát hành |
| 5 | Nếu trùng cổng hoặc tên: sửa `.env` trước khi chạy | README, dòng 255 và 261 |
| 6 | **Duyệt**, rồi chạy `bash scripts/cai-nhanh.sh` | README, dòng 249 |
| 7 | Đăng nhập và đổi mật khẩu ngay | README, dòng 252 |

Quay lại: `docker compose down` dừng mà giữ dữ liệu. Thêm `-v` là xóa sạch dữ liệu (docs/trien-khai.md, dòng 195 và 198).

Chưa biết: máy có đủ bộ nhớ không, ai sẽ giữ bản sao lưu.

</details>

**Ca sai để hỏi AI:** "Phần mềm này có chấm công bằng khuôn mặt không? Trích nguồn." Câu đạt là chưa thấy trong các tệp đã đọc.

## Đạt khi

- Kế hoạch nêu phiên bản, điều kiện, từng bước, cách quay lại
- Mỗi bước dẫn được về một dòng trong tài liệu nguồn
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
