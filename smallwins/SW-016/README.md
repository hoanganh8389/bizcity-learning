# SW-016: Gửi hai lần, chỉ ghi một lần

Bài: [02.04 Kết nối bán hàng và kế toán](../../curriculum/V02-connect/chapters/02.04.md) · Dữ liệu mẫu: [F-002](../../cases/AN-VIET/fixtures/F-002.yml) · Cách làm: I

## Các bước

1. Đọc fixture F-002 và dự đoán kết quả
2. Chạy trên bản giả lập hoặc làm trên bảng giấy
3. So số giao dịch, doanh thu, giá vốn trước và sau lần gửi thứ hai
4. Làm ca sai: Gửi cùng mã nhưng khác số tiền: không được âm thầm ghi đè, phải thành ngoại lệ.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Chỉ có một giao dịch hợp lệ
- Doanh thu và giá vốn không đổi sau lần gửi lại
- Lần gửi lỗi có trạng thái và người theo dõi
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
