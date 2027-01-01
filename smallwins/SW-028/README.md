# SW-028: AI soạn nhắc nợ, người duyệt mới gửi

Bài: [04.04 Tự động hóa có rào chắn](../../curriculum/V04-controls-automation/chapters/04.04.md) · Dữ liệu mẫu: [F-005](../../cases/AN-VIET/fixtures/F-005.yml) · Cách làm: S/P

## Các bước

1. Chọn khách giả có khoản nợ quá hạn
2. Để AI soạn lời nhắc kèm căn cứ số nợ
3. Người duyệt sửa hoặc từ chối; không gửi ra ngoài trong bài này
4. Làm ca sai: Đánh dấu khách đã trả ngay trước khi duyệt: lời nhắc phải bị hủy.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Không có tin nào đi khi chưa duyệt
- Lời nhắc dẫn đúng số nợ và đơn
- Lỗi sinh ra một việc chờ có người nhận
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
