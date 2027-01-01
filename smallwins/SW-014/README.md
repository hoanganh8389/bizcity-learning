# SW-014: Đọc hợp đồng API và mô tả một chứng từ mẫu

Bài: [02.02 API: bàn giao giữa hai bộ phận](../../curriculum/V02-connect/chapters/02.02.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: S

## Các bước

1. Nhờ AI đọc tài liệu API và giải thích bằng lời thường
2. Vẽ luồng gửi một chứng từ: gửi gì, nhận lại gì, lỗi thì sao
3. Nếu có bản thử được duyệt, gọi một yêu cầu chỉ đọc
4. Làm ca sai: Gửi hoặc mô phỏng một yêu cầu thiếu trường bắt buộc: phải bị từ chối với lý do đọc được.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Sơ đồ có bước xác nhận đã nhận và mã tham chiếu
- Nêu được ít nhất hai lỗi có thể gặp và người xử lý
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
