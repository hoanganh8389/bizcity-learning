# SW-017: Từ hội thoại thành đơn mà không mất dấu

Bài: [02.05 Từ khách sang đơn và người tiếp quản](../../curriculum/V02-connect/chapters/02.05.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: I

## Các bước

1. Mô phỏng một hội thoại chốt đơn
2. Tạo yêu cầu đặt hàng có mã khách
3. Chuyển sang đơn và ghi người xử lý từng bước
4. Làm ca sai: Hủy yêu cầu trước khi thành đơn: không được còn đơn hay doanh thu.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Từ đơn mở ngược được về khách và yêu cầu
- Mỗi bước có một người xử lý
- Không có bút toán nào sinh ra từ CRM
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
