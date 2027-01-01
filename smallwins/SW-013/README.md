# SW-013: Năm khách, năm sản phẩm, ai giữ bản gốc

Bài: [02.01 Một việc, một nguồn sự thật](../../curriculum/V02-connect/chapters/02.01.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: W

## Các bước

1. Lập bảng nơi giữ bản gốc cho khách, hàng, giá, kho, tổ chức
2. Ghép năm khách và năm sản phẩm giữa hai nguồn mẫu bằng mã
3. Ghi lý do cho từng cặp ghép
4. Làm ca sai: Thêm hai khách trùng tên khác số điện thoại: không được ghép.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Mỗi loại dữ liệu có đúng một nơi được sửa
- Mười cặp ghép đều dựa trên mã hoặc bằng chứng, không dựa vào tên giống
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
