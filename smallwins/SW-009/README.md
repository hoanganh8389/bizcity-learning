# SW-009: Một đơn bán, kiểm đủ đơn, tiền và tồn

Bài: [01.03 Quầy bán và ca bán](../../curriculum/V01-setup/chapters/01.03.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: trên bản thử (R/S)

## Các bước

1. Ghi tồn và tiền đầu ca
2. Bán một đơn mẫu, in hoặc lưu phiếu
3. So tồn, tiền và đơn sau khi bán; đóng ca
4. Làm ca sai: Bán vượt số tồn: ghi lại hệ thống chặn, cảnh báo hay cho qua, rồi so với chính sách của cửa hàng.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Dùng phần mềm nào

Bài này dùng **Open Kiot chạy độc lập**. Open Kế Toán v0.6.1 chưa có màn bán tại quầy. Open Kiot **chưa có bản phát hành**, nên chỉ dùng dữ liệu mẫu và ghim đúng commit trong phần nguồn. Người kỹ thuật dựng sẵn bản thử theo README của Open Kiot; học viên chỉ làm phần bán hàng.

Người dựng chuẩn bị: quầy Q1 ở kho KHO1, mặt hàng SP-A giá 150.000, mã vạch `8930000000017`, tồn 100. Thuế để "không chịu thuế" cho dễ tính, đây là giả định của bài. Học ngoài 06:30–22:15 thì đổi khung giờ bán ở Thiết lập.

## Bán và kiểm

| Bước | Làm | Phải thấy |
|---|---|---|
| 1 | Mở ca, tiền đầu ca 500.000 | Ô Ca làm việc đổi từ "Chưa mở ca" |
| 2 | Quét hoặc gõ mã vạch hai lần | Tổng thanh toán 300.000 |
| 3 | F7, khách đưa 500.000, xác nhận | Thối 200.000 |
| 4 | Quét lại mã vạch, xem cột Tồn kho bán, rồi xóa giỏ | 98 |
| 5 | Tổng quan, Đơn hàng, mở đơn vừa bán | 2 × 150.000 = 300.000, tiền mặt |
| 6 | Bấm Chốt ca, đếm 1 tờ 500.000 và 3 tờ 100.000 | Két phải có 800.000, "Khớp két" |

Trước khi đếm đủ, thử nhập riêng tờ 500.000: màn hình phải báo thiếu 300.000.

**Ca sai:** làm trước khi chốt ca. Quét SP-A, sửa số lượng thành 99 rồi bấm F7. Ở bản đã thử, máy không cho bán: nó hạ về 98 và báo "tồn chỉ còn 98".

## Đạt khi

- Tồn giảm đúng số đã bán
- Tiền trong ca tăng đúng số đã thu
- Mở được đơn từ danh sách đơn hàng
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
