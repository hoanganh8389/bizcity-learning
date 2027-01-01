# SW-029: Ba ngoại lệ và một sổ điều tra

Bài: [04.05 Dấu hiệu sai lệch và gian lận](../../curriculum/V04-controls-automation/chapters/04.05.md) · Dữ liệu mẫu: [F-002](../../cases/AN-VIET/fixtures/F-002.yml), [F-003](../../cases/AN-VIET/fixtures/F-003.yml), [F-004](../../cases/AN-VIET/fixtures/F-004.yml) · Cách làm: W/S

## Các bước

1. Đặt quy tắc tìm trùng, trả hàng thiếu gốc và lệch tồn
2. Chạy trên dữ liệu mẫu, liệt kê ngoại lệ
3. Lập sổ điều tra với giả thuyết và bằng chứng cần tìm
4. Làm ca sai: Cài thêm hai đơn giống số tiền nhưng khác khách: không được báo là trùng.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Tìm đủ ba ngoại lệ đã cài trong dữ liệu
- Mỗi ngoại lệ có ít nhất hai cách giải thích và một bước kiểm tiếp
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
