# SW-011: Khôi phục bản sao lưu ở nơi khác và đối chiếu

Bài: [01.05 Quyền, sao lưu và phục hồi](../../curriculum/V01-setup/chapters/01.05.md) · Dữ liệu mẫu: [F-009](../../cases/AN-VIET/fixtures/F-009.yml) · Cách làm: S

## Các bước

1. Ghi số chứng từ, tồn, phải thu, số dư trước khi sao lưu
2. Sao lưu dữ liệu mẫu và khôi phục vào một bản thử khác
3. So từng số trước và sau; tạo một tài khoản quyền hạn chế
4. Làm ca sai: Dùng một tệp sao lưu cố ý bị cắt cụt: quy trình phải báo lỗi, không được báo thành công.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Bốn số trước và sau khớp nhau
- Khôi phục vào bản khác, không đè lên bản gốc
- Tài khoản hạn chế không mở được mục quản trị
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
