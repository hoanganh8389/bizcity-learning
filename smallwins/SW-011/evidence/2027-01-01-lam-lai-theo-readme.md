# SW-011: làm lại đúng theo README

- **Người làm:** trợ lý AI trong phiên riêng, không đọc bằng chứng cũ. Đây **không phải** người thật.
- **Ngày:** 2027-01-01
- **Phiên bản:** Open Kế Toán v0.6.1, hai bản cài mới trên cùng một máy

| Tiêu chí | Kết quả | Ghi chú |
|---|---|---|
| Các số trước và sau khớp | PASS | Chứng từ 4, tồn 40, giá trị tồn 4.000.000, khách nợ 6.000.000, tiền 13.000.000 |
| Khôi phục vào bản khác, không đè bản gốc | PASS | Bản A đọc lại vẫn khớp |
| Tài khoản hạn chế không xem, không đổi được người dùng | PASS | Nút thêm vẫn bấm được, nhưng ghi thì bị từ chối (403) |
| Ca sai: tệp bị cắt cụt | PASS | "KHÔNG ĐẠT", mã thoát 1; khôi phục bằng tệp này cũng bị từ chối |

**Lỗi bài tìm thấy:** tệp nạp đụng danh mục đã gõ ở SW-008, nên lần này phải dựng lại bản A trắng. Tệp nạp đã sửa để dùng lại danh mục có sẵn, và đã chạy đúng trên một bản mới có chi nhánh, kho, khách khai trước; README thêm lệnh chép tệp, cấu hình bản B và tên đúng của vai trò "Chỉ xem".
