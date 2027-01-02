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
| L31-06 | V3.1.B5.C03 | BUG | vừa | Open Kế Toán v0.6.1: hoá đơn không có hạn bị màn Khoản công nợ tính quá hạn, còn ACC67, ACC67A, ACC67B xếp vào “Không có hạn nợ”. | Hai nơi hiểu hạn nợ như nhau. | Bài ghi hạn trên phiếu và không dùng báo cáo tuổi nợ. | Còn mở |
| L31-07 | V3.1.B5.C01, V3.1.B5.C03 | UI_UX | thấp | Open Kế Toán v0.6.1: ở cửa sổ rộng 1440, nút Tìm kiếm đè lên thẻ lọc bên cạnh ở nhiều báo cáo. | Nút và thẻ lọc không đè nhau. | Bài chỉ rõ tên nút. | Còn mở |
| L31-08 | V3.1.B2.C01 | UI_UX | vừa | Open Cake: logo đầu trang còn ghi tên sản phẩm cũ. | Ghi đúng tên Open Cake. | Lời bài chỉ dùng tên Open Cake. | Còn mở |
| L31-09 | V3.1.B2.C04 | BUG | vừa | Open Cake: đổi bộ lọc Lần mua cuối sang “Chọn khoảng ngày” còn giữ ngày kết thúc cũ nên danh sách trống. | Đổi kiểu lọc thì xoá ngày cũ. | Bài dặn đổi cả hai ô ngày. | Còn mở |
| L31-10 | V3.1.B2.C04 | BUG | cao | Open Cake: tin mời soạn tay mà không đánh dấu “Tin chào hàng” không bị chặn với khách đã từ chối (đọc từ mã, chưa gửi thử). | Khách đã từ chối thì hỏi lại trước khi gửi tin không đánh dấu. | Bài nói rõ giới hạn, chỉ lưu nháp. | Còn mở |
| L31-11 | V3.1.B3.C04 | COPY | vừa | Open Kiot: cuối bill luôn in “Quý khách vui lòng không đổi / trả”, kể cả khi cửa hàng nhận trả hàng. | Cửa hàng tự đặt câu này hoặc bỏ đi. | Bài dạy đổi trả trên màn hình, không dựa vào câu trên bill. | Còn mở |
| L31-12 | V3.1.B3.C04 | UI_UX | vừa | Open Kiot: sau khi hoàn tiền, màn Ca bán ghi Doanh thu 300.000 còn Tổng quan ghi 150.000. | Hai màn cùng nghĩa, hoặc ghi rõ trước hay sau hoàn. | Bài giải thích vì sao hai số khác nhau. | Còn mở |
| L31-13 | V3.1.B1.C02 | UI_UX | thấp | Open Kiot: chi tiết đơn không ghi quầy; ô Kỳ thiếu nhãn cho trình đọc màn hình. | Có tên quầy và nhãn. | Bài không dùng hai chỗ này. | Còn mở |
| L31-14 | V3.1.B4.C01 | BUG | cao | Open Kế Toán v0.6.1: phiếu bán ghi “Đã duyệt (đã ghi sổ)” khi sổ nhật ký chưa có dòng nào; phải định khoản ở Chứng từ chờ vào sổ mới có. | Chỉ ghi “đã ghi sổ” khi sổ đã có dòng. | Bài chỉ cách mở sổ để kiểm. | Còn mở |
| L31-15 | V3.1.B4.C01, V3.1.B4.C04 | GAP | vừa | Open Kế Toán v0.6.1: hai phiếu bán cùng số đơn, hoặc hai phiếu chi giống hệt nhau, đều duyệt được mà không có lời nhắc. | Nhắc nghi trùng, người dùng quyết. | Bài dạy tự soát trùng trên phiếu. | Còn mở |
| L31-16 | V3.1.B1.C03 | UI_UX | vừa | Open Kế Toán v0.6.1: Tổng quan có khung giới thiệu “BTsoft ERP” và nhãn “Open Silk phiên bản 0.8.0”. | Dùng đúng tên sản phẩm của bộ. | Lời bài không nhắc hai chỗ này. | Còn mở |
| L31-17 | V3.1.B4.C01 | BUG | vừa | Open Kế Toán v0.6.1: quay lại thẻ Chứng từ chờ vào sổ đang mở thì danh sách không tự làm mới, phiếu vừa duyệt không hiện. | Mở lại thẻ thì danh sách mới nhất. | Bài dặn bấm Tìm kiếm trước. | Còn mở |
| L31-18 | V3.1.B4.C01, V3.1.B4.C02, V3.1.B4.C04 | UI_UX | vừa | Open Kế Toán v0.6.1: bấm vào ô ngày, SL, Số tiền không bôi đen số cũ nên gõ thêm thành số sai (SL 21, ngày 02/01/2032). | Bấm vào ô thì bôi đen sẵn. | Bài dặn bôi đen trước khi gõ. | Còn mở |
| L31-19 | V3.1.B4.C04 | UI_UX | thấp | Open Kế Toán v0.6.1: Thu, chi tiền giữ dấu tích cũ sau khi Copy và Ghi. | Bỏ dấu tích hoặc tích phiếu vừa lập. | Bài dặn không tích lại. | Còn mở |
