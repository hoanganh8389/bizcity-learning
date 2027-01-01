# SW-001: Bản đồ phần mềm và ba phụ thuộc cần xử lý

Bài: [00.01 Tại sao phải làm chủ?](../../curriculum/V00-ownership/chapters/00.01.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: W

## Các bước

1. Liệt kê mọi phần mềm, bảng tính và kênh đang dùng
2. Ghi ai đứng tên tài khoản, dữ liệu nằm đâu, xuất ra được không
3. Chọn ba phụ thuộc nguy hiểm nhất và một việc xử lý cho mỗi cái
4. Làm ca sai: Chọn một công cụ ghi "xuất được" rồi yêu cầu xuất thử: nếu không ra tệp đọc được thì phải sửa bảng.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Mỗi công cụ có người đứng tên, nơi giữ dữ liệu và cách xuất
- Có đúng ba phụ thuộc, mỗi cái có người xử lý và ngày hẹn
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
