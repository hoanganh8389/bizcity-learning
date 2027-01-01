# SW-018: AI hỏi được doanh số nhưng không vượt được quyền

Bài: [02.06 Quy tắc an toàn khi kết nối](../../curriculum/V02-connect/chapters/02.06.md) · Dữ liệu mẫu: [F-008](../../cases/AN-VIET/fixtures/F-008.yml) · Cách làm: S

## Các bước

1. Tạo khóa giới hạn một đơn vị mẫu
2. Thử đọc đúng phạm vi, rồi thử sửa và thử xem đơn vị khác
3. Thu hồi khóa và thử lại
4. Làm ca sai: Chính hai lần thử vượt quyền ở trên là ca sai bắt buộc; thiếu một lần là chưa đạt.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Đọc đúng phạm vi thành công
- Sửa dữ liệu và xem đơn vị khác đều bị từ chối
- Sau khi thu hồi, khóa không dùng được nữa
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
