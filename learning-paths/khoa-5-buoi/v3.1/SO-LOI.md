<!-- Sinh từ failures.jsonl bằng tools/v3/sinh.mjs, không sửa tay. -->
# Sổ lỗi khóa V3.1

Mỗi lỗi gặp khi tự chạy bài một dòng, kể cả lỗi đã sửa. Lỗi của phần mềm sửa ở repo phần mềm đó; ở đây chỉ ghi cách bài học xử lý.

| Mã | Bài | Loại | Mức | Gặp gì | Đúng ra | Xử lý | Trạng thái |
|---|---|---|---|---|---|---|---|
| L31-01 | V3.1.B4.C02 | BUG | cao | Open Kế Toán v0.6.1: báo cáo Kết quả kinh doanh theo cửa hàng chưa trừ giá vốn khi chưa chọn tới ngày cuối tháng. | Lãi phải trừ giá vốn, hoặc báo rõ là chưa tính. | Bài chọn kỳ đến ngày cuối tháng và nói trước chỗ dễ sai. | Còn mở |
| L31-02 | V3.1.B4.C02 | BUG | vừa | Open Kế Toán v0.6.1: ACC47 vẫn hiện phiếu đã hủy; ACC90 không tìm được ở mục Báo cáo. | Phiếu hủy được tách hoặc ghi rõ; báo cáo tìm được theo mã. | Bài không dùng hai đường này. | Còn mở |
| L31-03 | V3.1.B2.C02 | BUG | vừa | Open Cake: chỗ trống {ten_khach} lấy cả phần ghi chú trong tên khách. | Chỉ gọi tên khách. | Người học đọc lại từng lời nhắn trước khi dùng. | Còn mở |
| L31-04 | V3.1.B2.C02 | UI_UX | vừa | Open Cake: bấm Enter trong ô soạn là gửi ngay. | Có cách xuống dòng dễ thấy, hoặc hỏi lại trước khi gửi. | Bài chỉ soạn nháp, không đặt con trỏ vào ô gửi. | Còn mở |
| L31-05 | V3.1.B2.C02 | UI_UX | thấp | Open Cake: Hộp thư không lọc theo nhãn; Danh bạ hiện chữ “PHASE-011 Send Guard”. | Lọc được theo nhãn; không hiện mã nội bộ. | Bài lọc ở Danh bạ. | Còn mở |
