# Đánh giá khả thi khóa V3.0

Dành cho người quyết định và người biên soạn. Rà ngày 2027-01-02 trên ba phần mềm đã ghim phiên bản, bằng cách chạy thật từng bài trên dữ liệu giả. Số đang đạt tới đâu xem ở [bảng tiến độ](SCOREBOARD.md); trang này chỉ nói vì sao làm được, tới mức nào và còn vướng gì.

## Kết luận

1. **Giai đoạn 1 (26 trang học có ảnh thật) làm được ngay**, không cần viết thêm tính năng. 22 bài có phần chạy trên phần mềm, 4 bài là phiếu tính.
2. **Chưa nên dùng ngay ba phần mềm này cho buổi học có khách hàng tự cài.** Open Kiot chưa có bản phát hành và cần người biết máy dựng hộ. Lớp học nên phát sẵn địa chỉ bản thử.
3. **15 phút mỗi bài là thời gian thiết kế, chưa đo trên người thật.** Cần dạy thử trước khi hứa 390 phút.
4. **Buổi 5 (nguồn vốn) cần người có chuyên môn xem lại** trước khi dạy có thu phí. Bài chỉ dạy đọc số và so sánh, không khuyên vay hay góp vốn.

## Ba phần mềm dùng trong khóa

| Phần mềm | Bản đã ghim | Dùng cho | Mức sẵn sàng khi dạy |
|---|---|---|---|
| Open Kế Toán | bản phát hành v0.6.1 | Mở phần mềm, tạo sản phẩm, đọc số, vốn | Cài theo hướng dẫn phát hành. Giá vốn ghi sổ vào ngày cuối tháng, nên phải đọc Lãi gộp ở báo cáo |
| Open Kiot | commit `eddc26a5` | Bán hàng, hoàn hàng, chốt ca, giao việc | Bán được trọn vòng. Chưa phát hành; màn thêm và sửa mặt hàng đang khóa |
| Open Cake | commit `d0a34f13` | Khách hàng | Ghi chú, nhãn, tin mẫu dùng được. Chưa có hạn việc và dấu khách từ chối nhận tin |

Ba phần mềm **chưa tự trao đổi dữ liệu với nhau** trong khóa này. Bài nào cần số từ hai nơi thì dùng phiếu, và trang học nói rõ điều đó.

## Khung V3.0 dự kiến gì, chạy thật ra sao

FE là mức phần mềm đáp ứng: 3 làm trọn, 2 phần chính, 1 chỉ để xem, N/A bài phiếu. Cách chấm ở [Cách chấm](CACH-CHAM.md).

| Bài | Phần mềm | FE | Làm trên phần mềm | Làm trên phiếu vì |
|---|---|---:|---|---|
| B1.C01 Mở phần mềm | Kế Toán | 3 | Đăng nhập, nhìn tên cửa hàng và phiên bản | |
| B1.C02 Tôi sở hữu gì | Kiot | 2 | Xem dữ liệu của mình và quyền xuất | Tên miền, máy chủ, hợp đồng nằm ngoài phần mềm |
| B1.C03 Sản phẩm đầu tiên | Kế Toán | 2 | Tạo một mặt hàng | Thẻ hàng chuẩn bị trước khi nhập. Chuyển từ Kiot sang vì Kiot khóa màn thêm hàng |
| B1.C04 Bản đồ phần mềm | | N/A | | Bài chọn đúng nơi để hỏi; câu trả lời AI là mẫu viết sẵn |
| B1.C05 Lấy lại tài sản | Kiot | 2 | Xuất danh sách đơn ra Excel | Nơi cất và người giữ. Khôi phục cả hệ thống là việc của người phụ trách máy |
| B2.C01 Số khách hàng | Cake | 2 | Tìm và mở khách | Khách ghé trực tiếp chưa thêm tay được |
| B2.C02 Khách cần gì | Cake | 2 | Gắn nhãn, ghi nhu cầu | Gom bốn khách để so |
| B2.C03 Không quên khách | Cake | 2 | Lọc chờ trả lời, giao người | Hạn phải trả lời |
| B2.C04 Chăm đúng khách | Cake | 2 | Nhãn riêng, tin mẫu | Người từ chối nhận tin |
| B2.C05 Bảng cơ hội | Cake | 2 | Lọc theo nhãn | Bảng theo giai đoạn |
| B3.C01 Đơn đầu tiên | Kiot | 3 | Bán, thu tiền, xem đơn | |
| B3.C02 Còn bao nhiêu hàng | Kiot | 3 | Thẻ kho, chặn bán quá tồn | |
| B3.C03 Khách mua gì | Kiot | 2 | Bán có tên khách, xem đơn | Mục đích khách đồng ý cho dùng số |
| B3.C04 Đổi trả | Kiot | 2 | Hoàn hàng, kho và két | So số trước và sau |
| B3.C05 Chốt ca | Kiot | 3 | Đếm tiền, chốt ca | |
| B4.C01 Khách cũ quay lại | Cake | 1 | Mở danh sách khách | Chưa lọc được theo ngày mua cuối |
| B4.C02 Bán thêm | Kiot | 2 | Hai đơn mẫu | Trung bình mỗi đơn |
| B4.C03 Lý do mua lại | Kiot | 2 | Bán có tên khách, xem điểm cộng | Luật tích điểm do chủ tự chốt; cách Kiot trừ điểm khi trả hàng khác luật mẫu |
| B4.C04 Giao việc | Kiot | 2 | Thu ngân bị chặn việc không được làm | Tờ giao việc |
| B4.C05 Mở điểm bán | | N/A | | Bài điều kiện và quyết định |
| B5.C01 Bán và còn tiền | Kế Toán | 3 | Bốn báo cáo, bảy con số | |
| B5.C02 Vốn nằm đâu | Kế Toán | 2 | Đọc tiền, hàng, nợ | Gộp thành bản đồ vốn |
| B5.C03 Thu tiền về | Kế Toán | 1 | Đọc khách nợ | Tình huống giả định, không ghi sổ |
| B5.C04 Quay vòng vốn | Kế Toán | 1 | Đọc tồn kho | So sánh cách bán |
| B5.C05 Huy động vốn | | N/A | | So sánh, không tư vấn |
| B5.C06 Kế hoạch 30 ngày | | N/A | | Gộp kết quả cả khóa |

## Rủi ro và cách xử lý

| Rủi ro | Ảnh hưởng | Cách xử lý |
|---|---|---|
| Phần mềm đổi màn hình sau khi viết bài | Ảnh và chữ trên nút không còn khớp | Mỗi bài ghim phiên bản; đổi phiên bản thì chạy lại kịch bản và sinh lại trang |
| Học viên lấy số mẫu làm lời hứa | Hiểu sai về doanh thu, lãi, vốn | Mỗi bài có mục Lưu ý; câu “tôi làm được” chỉ nói điều vừa làm |
| Lỗi phần mềm còn mở | Người học gặp số gây hiểu nhầm | Bài tránh chỗ lỗi và nói cách đọc đúng; lỗi ghi trong [sổ lỗi](SO-LOI.md) |
| Chưa có người thật học | Không biết chỗ nào khó thật | [Dạy thử](../../../pilot/README.md) một người, rồi 3–5 chủ cửa hàng |
| GitHub Actions của tài khoản đang bị khóa | Không có lượt kiểm tự động khi gộp | Chạy `npm run check` trên máy trước mỗi lần gộp |

## Những gì vòng này không chứng minh

- Không chứng minh người học thật làm được trong 15 phút.
- Không chứng minh doanh thu, số khách hay vốn sẽ tăng.
- Không thử trên máy chủ thật, dữ liệu thật hay nhiều người dùng cùng lúc.
- Không thay ý kiến của kế toán, luật sư hay người tư vấn vốn.

## Khác với các bản trước

- Khóa 5 buổi 20 giờ được thay bằng khóa 390 phút này. 36 bài của chương trình đầy đủ giữ nguyên.
- Brief gợi ý khoảng 14 tệp mỗi bài; ở đây một nguồn `bai.json` sinh ra trang, để không lệch nhau.
- Brief ưu tiên trang trước video, nên chưa có video nào.
