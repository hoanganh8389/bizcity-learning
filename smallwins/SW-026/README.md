# SW-026: Dự báo tiền bốn tuần và hai tình huống thu chậm

Bài: [04.02 Vốn lưu động và dự báo](../../curriculum/V04-controls-automation/chapters/04.02.md) · Dữ liệu mẫu: [F-005](../../cases/AN-VIET/fixtures/F-005.yml) · Cách làm: W/S

## Các bước

1. Lập bảng thu chi bốn tuần từ dữ liệu mẫu
2. Chạy hai kịch bản: thu chậm hai tuần và thu chậm bốn tuần
3. Chọn biện pháp cho tuần thiếu tiền và để chủ duyệt
4. Làm ca sai: Bỏ trống lịch thu của một khách: dự báo phải ghi thiếu dữ liệu, không tự đoán ngày.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Số dư cuối tuần này là số dư đầu tuần sau
- Khoản phải thu vẫn 6.000.000 cho tới khi có tiền thật
- Mỗi tuần thiếu tiền có một biện pháp được duyệt
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
