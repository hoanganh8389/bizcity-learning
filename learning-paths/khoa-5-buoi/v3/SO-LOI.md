<!-- Sinh từ failures.jsonl bằng tools/v3/sinh.mjs, không sửa tay. -->
# Sổ lỗi khóa V3.0

Mỗi lỗi gặp khi tự chạy bài một dòng, kể cả lỗi đã sửa. Lỗi của phần mềm sửa ở repo phần mềm đó; ở đây chỉ ghi cách bài học xử lý.

| Mã | Bài | Loại | Mức | Gặp gì | Đúng ra | Xử lý | Trạng thái |
|---|---|---|---|---|---|---|---|
| F01 | V3.B3.C01 | ENV | vừa | Lượt đầu không mở lại được danh sách đơn: máy chủ tắt sau khi dữ liệu bị trả về gốc lúc đang chạy | Đơn vừa bán mở lại được | Cách trả dữ liệu đổi thành dừng máy chủ, chép lại, bật lại. Hai lượt sau đạt | Đã đóng |
| F02 | V3.B3.C04 | ENV | vừa | Open Kiot chạy bằng khóa thử báo “không lập được phiếu hoàn” với mọi vai | Quản lý lập được phiếu hoàn | Bản thử có tài khoản chủ, quản lý, thu ngân và màn đăng nhập; đã ghi cách dựng | Đã đóng |
| F03 | V3.B2.C01 | UI_UX | vừa | Danh bạ Open Cake không có nút thêm khách bằng tay | Chủ shop thêm được khách ghé trực tiếp | Khách thứ ba ghi trên phiếu, bài nói rõ | Còn mở |
| F04 | V3.B2.C04, V3.B2.C05, V3.B4.C01 | UI_UX | vừa | Ô Màu của nhãn trong Open Cake hiện mã pri, ok, warn, out, none | Hiện tên màu tiếng Việt | Bài ghi kèm tên màu | Còn mở |
| F05 | V3.B2.C02, V3.B2.C04 | UI_UX | vừa | Tạo nhãn riêng đầu tiên trong Open Cake thì 5 nhãn có sẵn biến mất | Giữ nhãn có sẵn hoặc báo trước | Bài có lời nhắc | Còn mở |
| F06 | V3.B2.C04, V3.B4.C01 | BUSINESS | cao | Open Cake chưa có ô khách từ chối nhận tin nên không tự loại người đó | Có trạng thái từ chối và chặn nhắn | Người học tự loại trên phiếu, bài không hứa phần mềm làm thay | Còn mở |
| F07 | V3.B2.C03 | UI_UX | vừa | Open Cake chưa có hạn và nhắc việc; lời nháp mất khi đóng cửa sổ | Việc có hạn, nháp còn khi mở lại | Hạn ghi trong ghi chú và phiếu; bài nhắc chép nháp vào ghi chú | Còn mở |
| F08 | V3.B2.C01, V3.B2.C04, V3.B2.C05, V3.B4.C01 | UI_UX | thấp | Một số màn Open Cake hiện mã nội bộ như PHASE-011, cake.label, assign | Chỉ hiện chữ người dùng hiểu | Để nguyên trong ảnh | Còn mở |
| F09 | V3.B4.C01 | BUSINESS | vừa | Danh bạ Open Cake không lọc được theo ngày mua cuối | Lọc được khách lâu chưa mua | Lọc trên phiếu | Còn mở |
| F10 | V3.B1.C03 | BUG | cao | Open Kiot: màn Thêm mặt hàng và Sửa mặt hàng khóa mọi ô, kể cả với tài khoản chủ | Người có quyền gõ được mã, tên, đơn vị rồi lưu | Bài tạo hàng chuyển sang Open Kế Toán | Còn mở |
| F11 | V3.B1.C03 | BUG | cao | Open Kiot: gõ giá 55.000 được lưu thành 55 đồng, quầy bán đúng 55 đồng, không cảnh báo | Hiểu dấu chấm là phân cách nghìn, hoặc cảnh báo giá bất thường | Ghi lại để sửa ở Open Kiot | Còn mở |
| F12 | V3.B1.C03 | BUG | vừa | Open Kiot: lưu giá xong, trang chi tiết vẫn hiện giá cũ; nút Đổi mã và Đổi trạng thái mặt hàng gửi đi mà không hỏi giá trị mới | Trang nạp lại sau khi lưu; nút mở hộp để nhập | Bài không dùng hai nút này | Còn mở |
| F13 | V3.B1.C02 | UI_UX | vừa | Open Kiot: danh sách Giá bán hiện mã 26 ký tự thay cho tên hàng; thu ngân mở trang giá bị đưa về màn bán mà không có lời báo | Hiện mã và tên hàng; báo rõ chưa có quyền | Bài mô tả đúng điều người học thấy | Còn mở |
| F14 | V3.B5.C01, V3.B1.C01, V3.B5.C03 | BUSINESS | cao | Open Kế Toán v0.6.1: Tổng quan đầu tháng hiện Lợi nhuận 9.000.000 dù giá vốn 6.000.000, vì giá vốn chỉ ghi sổ ngày cuối tháng | Trừ giá vốn, hoặc ghi rõ chưa trừ giá vốn | Bài dặn không dùng ô này, đọc báo cáo Lãi gộp | Còn mở |
| F15 | V3.B5.C03 | BUG | vừa | Open Kế Toán v0.6.1: màn công nợ cộng cả 20.000.000 vốn chủ góp vào nợ quá hạn khi xem cả hai bên | Chỉ tính công nợ, 6.000.000 | Bài chọn bên Ghi Nợ, số đúng | Còn mở |
| F16 | V3.B5.C01, V3.B5.C02 | UI_UX | vừa | Open Kế Toán v0.6.1: Sổ quỹ tiền mặt khóa ô chi nhánh ở Tất cả dù đang chọn một chi nhánh; nút Tìm kiếm đè nhãn bộ lọc | Theo chi nhánh đang chọn | Dữ liệu mẫu chỉ có một chi nhánh nên số vẫn đúng | Còn mở |
| F17 | V3.B5.C01, V3.B5.C02, V3.B5.C04 | UI_UX | vừa | Cột cuối kỳ nằm ngoài khung, người học không thấy số cần đọc; ô Tiền ở Tổng quan bị cắt | Thấy được số cần đọc | Bài thêm bước kéo ngang và bước Thu gọn | Đã đóng |
| F18 | V3.B1.C01 | UI_UX | thấp | Chân trang chỉ hiện phiên bản phần nền, không hiện phiên bản Open Kế Toán | Hiện cả phiên bản ứng dụng | Bài gọi đúng là phiên bản phần nền | Còn mở |
| F19 | V3.B5.C05 | TEST | cao | Ảnh ca sai hiện khoản nợ 50.000.000 dù trang bảo gõ 0: công cụ gõ nối vào số cũ, kiểm tự động vẫn báo đạt | Ô nhận đúng số vừa gõ | Công cụ đọc lại ô sau mỗi lần gõ, lệch thì dừng; chạy lại và chụp lại | Đã đóng |
| F20 | V3.B5.C05 | CONTENT | cao | Bài tự làm bảo xóa dòng 5: trong Excel làm mất công thức, phiếu báo lỗi; phiếu trống cũng báo Khớp | Gõ đè lên ô vàng; phiếu trống báo chưa điền đủ | Sửa lời, sửa công thức ô Kiểm, chạy lại | Đã đóng |
| F21 | V3.B5.C06, V3.B4.C05, V3.B1.C04 | CONTENT | vừa | Chép bảy số theo thứ tự bài 1 thì sai ô; phần thử làm sai không bảo trả số cũ nên bài tự làm ra kết quả khác | Chép theo tên dòng; có bước trả lại số cũ | Sửa lời hướng dẫn | Đã đóng |
| F22 | V3.B2.C01, V3.B2.C03 | UI_UX | vừa | Open Cake: bấm Ghi chú nội bộ hoặc Trả lời khách xong, con trỏ không vào ô gõ; dấu / nhảy sang ô tìm kiếm và hội thoại biến mất | Con trỏ vào sẵn ô vừa chọn | Bài thêm bước bấm vào ô | Còn mở |
| F23 | V3.B2.C04, V3.B2.C05, V3.B4.C01 | CONTENT | vừa | Ô Nhãn và Tin nhắn nhanh nằm khuất dưới trang Cài đặt, trang học không nói phải kéo xuống | Nói rõ kéo xuống mục Danh mục nhỏ | Sửa lời ở cả ba bài | Đã đóng |
| F24 | V3.B3.C04 | UI_UX | vừa | Open Kiot: chỉ còn trả được 1 cái mà gõ 2 thì số tự hạ về 1, không có câu báo | Báo chỉ còn trả được 1 cái | Bài dặn nhìn lại số trước khi xác nhận | Còn mở |
| F25 | V3.B3.C04 | UI_UX | thấp | Open Kiot: phiếu bán in câu không đổi trả trong khi màn hoàn hàng có hạn đổi trả | Câu in khớp quy định đổi trả của cửa hàng | Ghi nhận | Còn mở |
| F26 | V3.B3.C03 | UI_UX | vừa | Open Kiot: hộp Thêm khách không có chỗ ghi khách đồng ý việc gì | Có ô ghi sự đồng ý và ngày hỏi | Ghi trên phiếu | Còn mở |
| F27 | V3.B4.C03 | BUSINESS | vừa | Đơn 300.000 được 3 điểm, khách trả 150.000 thì Open Kiot trừ 1, còn 2 điểm | Theo luật 100.000 được 1 điểm của bài, phần còn lại 150.000 chỉ được 1 điểm | Giữ luật của bài, ghi riêng số phần mềm và chỉ ra chênh 1 để chủ cửa hàng chọn một cách tính | Còn mở |
| F28 | V3.B4.C03 | UI_UX | thấp | Open Kiot: màn Tích điểm có nhãn và ô nhập dính liền nhau, khó đọc | Mỗi ô một dòng, nhãn tách rõ | Bài gọi đúng tên nhãn | Còn mở |
| F29 | V3.B3.C02 | BUG | vừa | Open Kiot: sửa số lượng thành 99 (tồn 98) rồi nhấn F7 khi con trỏ còn trong ô thì hộp thanh toán vẫn mở; máy chủ từ chối khi xác nhận nên không bán âm | Ghi số đang gõ rồi kiểm tồn trước khi mở hộp thanh toán | Bài thêm bước nhấn Enter trước F7 | Còn mở |
| F30 | V3.B4.C02, V3.B3.C05 | BUSINESS | vừa | Open Kiot: chưa mở ca vẫn chốt được đơn tiền mặt | Cần chủ sản phẩm xác nhận có cố ý không, vì tiền đó có thể không nằm trong ca nào | Bài luôn mở ca trước; bỏ câu nói sai trong bài | Còn mở |
| F31 | V3.B4.C02 | CONTENT | vừa | Phiếu báo đơn trung bình tăng kể cả khi không tăng | Báo chưa tăng | Sửa công thức, chạy lại | Đã đóng |
| F32 | V3.B1.C03 | UI_UX | thấp | Open Kế Toán: thêm ngành, nhãn, nhóm thì ô tên điền sẵn tên ngẫu nhiên kiểu Nhóm mới 5159, bấm Ghi ngay là lưu tên đó | Để trống và bắt nhập tên | Bài dặn xóa tên gợi ý rồi gõ tên thật | Còn mở |
| F33 | V3.B4.C04 | CONTENT | vừa | Phần thử làm sai bảo bán thêm một đơn nên tồn ở bài tự làm ra 95, đáp án ghi 97 | Làm đúng thứ tự trang thì ra đúng đáp án | Thử làm sai dùng lại đơn đã bán; làm độc lập lại | Đã đóng |
| F34 | V3.B3.C03 | CONTENT | thấp | Kịch bản ca sai quên chọn nguồn bán nên ảnh ghi Gần shop, bài bảo chọn Giới thiệu | Ảnh khớp lời | Sửa kịch bản, chạy lại hai lượt | Đã đóng |
| F35 | V3.B4.C04 | CONTENT | vừa | Chốt ca xong trang bảo đếm lại két mà không chỉ chỗ xem | Chỉ đường tới ca đã chốt, ô Két phải có | Thêm đường bấm; phiên độc lập thứ ba đạt | Đã đóng |
| F36 | V3.B5.C04 | CONTENT | vừa | Bán đúng giá vốn, lãi gộp 0 mà phiếu báo Tiền về nhưng lỗ | Báo hòa vốn | Sửa công thức, chạy lại hai lượt | Đã đóng |
| F37 | V3.B5.C03 | CONTENT | vừa | Khoản chưa đến hạn hoặc còn tranh chấp mà phiếu vẫn soạn câu nhắc ghi đã đến hạn | Không soạn câu nhắc | Sửa công thức, thêm vào ca sai, chạy lại hai lượt | Đã đóng |
| F38 | V3.B5.C03 | BUG | vừa | Open Kế Toán v0.6.1: Sổ công nợ theo hạn thanh toán để trống ngày phải trả của BH0001 dù màn Khoản công nợ có hạn 01/01/2027 | Hai màn cùng một hạn | Bài không dẫn người học sang sổ này | Còn mở |
| F39 | V3.B1.C03 | BUG | thấp | Open Kế Toán v0.6.1: bấm Tiếp tục ngay khi vừa gõ tên trùng thì vẫn qua được bước 1; lúc ghi mới bị chặn | Chặn ngay ở bước 1 | Bài dặn chờ dòng đỏ hiện rồi mới bấm | Còn mở |
