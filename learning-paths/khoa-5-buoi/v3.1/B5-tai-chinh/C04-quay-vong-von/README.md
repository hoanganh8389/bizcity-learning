<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Tăng sức mạnh tài chính › Bài 4

# Làm thế nào để cùng số vốn quay vòng hiệu quả hơn?

Bạn bỏ tiền nhập hàng từ đầu tháng. Hàng nằm trên kệ, bán xong khách lại hẹn vài tuần nữa trả. Tới lúc cần nhập lô mới thì tiền vẫn chưa về. Không phải bạn thiếu vốn, mà là vốn đi chậm. Bài này đo xem nó chậm ở đoạn nào, và nếu rút ngắn thì được gì.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết một đồng vốn của mình đi mấy ngày mới về, và nên rút ngắn đoạn nào.”**

Bạn có phiếu so hai cách: bây giờ tiền đi một vòng mất 40 ngày, theo cách mới còn 15 ngày, cùng danh sách ba việc phải làm để được như vậy.

## Chuẩn bị

- Mở bản thử Open Kế Toán, đăng nhập bằng thông tin lớp học mà người phụ trách lớp đưa cho bạn: **đơn vị**, **email** và **mật khẩu**.
- Bấm nút vàng **Chọn chi nhánh** ở trên cùng, chọn **An Việt - Cửa hàng 1**. Nút đổi thành **AV01** là đúng.
- Bấm **Thu gọn** ở cuối cột bên trái cho bảng rộng ra, khỏi phải kéo ngang.
- Mở phiếu bằng Excel hoặc Google Trang tính, để sẵn bên cạnh. Số từ phần mềm sang phiếu là bạn tự gõ tay.
- Học ngay sau bài [Bán nhiều nhưng thực sự lãi bao nhiêu?](../../B4-ke-toan/C02-thuc-su-lai-bao-nhieu/README.md) thì nhắc người phụ trách lớp gỡ ba khoản chi mẫu của bài đó ra trước.
- Số của cột **Bây giờ** đọc trong phần mềm. Cột **Cách mới** là tính thử trên phiếu, không đơn hàng nào được tạo.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Lấy tiền bán được và giá vốn

Bấm **Báo cáo** ở trên cùng, bấm vào ô **Tìm báo cáo theo tên hoặc mã**, gõ `lãi gộp`, bấm **Lãi gộp theo mặt hàng**. Bấm nhanh ba lần vào ô ngày đầu cho ngày cũ bôi đen hết rồi gõ `01/01/2027`. Làm vậy với ô ngày cuối, gõ `31/01/2027`. Rồi bấm **Tìm kiếm**.

![Báo cáo Lãi gộp theo mặt hàng tháng 01/2027: doanh thu thuần 9.000.000, giá vốn 6.000.000](evidence/20270102T143832Z-chinh/01-start.png)

**Bạn sẽ thấy:** **Doanh thu thuần** 9.000.000 và **Giá vốn** 6.000.000. Gõ hai số này vào cột **Bây giờ** của phiếu.

**Nếu chưa đúng:** Các ô là 0 thì xem lại hai ô ngày và nút chi nhánh ở trên cùng.

### 2. Lấy số hàng còn nằm trong kho

Bấm **Báo cáo**, gõ `tổng hợp tồn kho` vào ô tìm, bấm **Tổng hợp tồn kho**. Kiểm hai ô ngày vẫn là cả tháng 01. Bấm nút **Cột** ở góc phải bảng, bỏ dấu ở bốn dòng có chữ **chuyển kho**, rồi bấm **Cột** lần nữa để đóng.

![Tổng hợp tồn kho: Sản phẩm A còn 40 cái, giá trị cuối kỳ 4.000.000](evidence/20270102T143832Z-chinh/02-ton-kho.png)

**Bạn sẽ thấy:** Dòng **Sản phẩm A**, cột **Cuối kỳ**: còn 40 cái, giá trị 4.000.000. Gõ `4000000` vào ô **Hàng trong kho**.

**Nếu chưa đúng:** Màn hình nhỏ nên vẫn chưa thấy cột cần đọc thì giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải.

### 3. Lấy số khách còn nợ và số mình nợ

Bấm **Báo cáo**, gõ `công nợ phải thu` vào ô tìm, bấm **Tổng hợp công nợ phải thu khách hàng**. Nhìn cột **Số dư cuối kỳ**.

Làm lại y như vậy với `công nợ phải trả`, báo cáo **Tổng hợp công nợ phải trả nhà cung cấp**.

![Khách mẫu Bình còn nợ 6.000.000 ở cột Số dư cuối kỳ](evidence/20270102T143832Z-chinh/03-khach-no.png)

**Bạn sẽ thấy:** **Khách mẫu Bình** còn nợ 6.000.000. Bên nhà cung cấp, hai ô **Số dư cuối kỳ** để trống, nghĩa là 0đ. Gõ `6000000` và `0` vào phiếu.

**Nếu chưa đúng:** Màn hình nhỏ nên vẫn chưa thấy cột cần đọc thì giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải.

### 4. Đọc xem tiền chậm ở đoạn nào

Trên phiếu, nhìn cột **Bây giờ** của bảng **Tiền bị giữ bao lâu**.

![Cột Bây giờ: hàng nằm kho 20 ngày, chờ khách trả 20 ngày, tiền đi một vòng 40 ngày](evidence/20270102T143832Z-chinh/04-bay-gio.png)

**Bạn sẽ thấy:** Hàng nằm kho 20 ngày, chờ khách trả thêm 20 ngày, nhà cung cấp không cho chờ ngày nào. **Tiền đi một vòng** mất 40 ngày, nên một tháng chưa quay trọn được một vòng: 0,75.

### 5. Tính thử một cách làm mới

Ở cột **Cách mới**, giữ nguyên **Bán được** `9000000` và **Giá vốn** `6000000`. Đổi ba số: **Hàng trong kho** `2000000`, **Khách còn nợ** `3000000`, **Mình nợ nhà cung cấp** `1000000`.

![Cột Cách mới: tiền đi một vòng 15 ngày, một tháng quay được 2 vòng](evidence/20270102T143832Z-chinh/05-cach-moi.png)

**Bạn sẽ thấy:** Một vòng còn 15 ngày, một tháng quay được 2 vòng. Kết luận ghi **Vốn quay nhanh hơn**. Cột cuối nói mỗi số đổi được nhờ việc gì: nhập ít mà nhập nhiều lần, nhắc khách đúng hẹn, xin nhà cung cấp cho trả chậm.

### 6. Đọc đúng số tiền được nhả ra

Nhìn hai dòng **Tiền được nhả ra** và **Trong đó là tiền mình nợ thêm**. Rồi gõ một việc vào ô **Một việc làm trước trong tuần này**, ví dụ `Nhắc khách trả 3 triệu`.

![Tiền được nhả ra 6.000.000, trong đó 1.000.000 là tiền mình nợ thêm](evidence/20270102T143832Z-chinh/06-check.png)

**Bạn sẽ thấy:** Tiền được nhả ra 6.000.000đ: bớt nằm trong hàng 2 triệu, bớt nằm ở khách 3 triệu, và 1 triệu là tiền mình nợ nhà cung cấp thêm, tới hẹn phải trả. 6 triệu này là tiền về sớm hơn, không phải lãi.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Bán được trong tháng | 9.000.000đ | 9.000.000đ |
| Giá vốn của hàng đã bán | 6.000.000đ | 6.000.000đ |
| Hàng trong kho | 4.000.000đ | 4.000.000đ |
| Khách còn nợ | 6.000.000đ | 6.000.000đ |
| Mình nợ nhà cung cấp | 0đ | 0đ |
| Hàng nằm trong kho, bây giờ | 20 ngày | 20 ngày |
| Chờ khách trả, bây giờ | 20 ngày | 20 ngày |
| Tiền đi một vòng, bây giờ | 40 ngày | 40 ngày |
| Một tháng quay được, bây giờ | 0,75 vòng | 0,75 vòng |
| Tiền đi một vòng, cách mới | 15 ngày | 15 ngày |
| Một tháng quay được, cách mới | 2 vòng | 2 vòng |
| Tiền được nhả ra | 6.000.000đ | 6.000.000đ |
| Trong đó là tiền mình nợ thêm | 1.000.000đ | 1.000.000đ |

## Thử làm sai: cắt hàng quá tay, bán hụt

Giả sử nhập ít quá nên nhiều lúc hết hàng để bán. Ở cột **Cách mới**, đổi **Bán được** thành `6000000` và **Giá vốn** thành `4000000`.

![Cắt hàng quá tay: một vòng 22,5 ngày nhưng bán ít đi, kết luận nhắc cân lại](evidence/20270102T143832Z-chinh/07-ban-hut.png)

**Điều đúng phải xảy ra:** Một vòng vẫn nhanh hơn bây giờ: 22,5 ngày so với 40. Nhưng kết luận nhắc **Nhanh hơn nhưng bán ít đi, cân lại**: lãi gộp tụt từ 3.000.000 còn 2.000.000. Ô **Tiền được nhả ra** vẫn là 6.000.000, nên đừng chỉ nhìn ô đó. Quay nhanh mà mất khách thì không phải cách hay. Gõ lại `9000000` và `6000000` để sửa.

## Đến lượt bạn (7 phút)

Một cửa hàng khác (số mẫu, một tháng): bán 12.000.000đ, giá vốn 8.000.000đ, hàng trong kho 8.000.000đ, khách nợ 4.000.000đ, mình nợ nhà cung cấp 2.000.000đ. Cách mới: dọn bớt hàng bán chậm để kho còn 4.000.000đ, các số khác giữ nguyên. Đoán trước: tiền chậm nhất ở đoạn nào? Rồi điền vào một bản sao của phiếu và trả lời: (1) bây giờ một vòng mấy ngày; (2) cách mới một vòng mấy ngày; (3) nhả ra bao nhiêu tiền, trong đó bao nhiêu là nợ thêm?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Chậm nhất là hàng nằm kho: 30 ngày. (1) 30 + 10 − 7,5 = 32,5 ngày. (2) 15 + 10 − 7,5 = 17,5 ngày. (3) Nhả ra 4.000.000đ, không có đồng nào là nợ thêm. Kết luận: **Vốn quay nhanh hơn**.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu so hai cách và một việc bạn chọn làm trước. Cuối tháng sau lấy số mới điền vào cột **Bây giờ** để xem vòng tiền có ngắn lại thật không.

## Khi nào được nói “tôi làm được”

- Năm số của cột Bây giờ đều đọc từ báo cáo, cùng tháng 01/2027, cùng một cửa hàng.
- Bạn chỉ ra được tiền đang chậm ở đoạn nào: nằm trong kho hay ở chỗ khách.
- Bạn nói được vì sao 6 triệu được nhả ra không phải là lãi, và vì sao 1 triệu trong đó phải trả lại.

## Cần nhớ

- Cột Cách mới là giả định. Hàng chỉ vơi khi có người mua, khách chỉ trả sớm khi họ đồng ý.
- Đừng bán dưới giá vốn chỉ để dọn kho cho nhanh. Tiền về sớm nhưng mỗi cái bán ra là một lần lỗ.
- Xin trả chậm thì nhớ hỏi: giá có cao hơn không, trễ hẹn thì sao. Trả nhà cung cấp trễ mà không xin trước dễ mất nguồn hàng.

---

[← Bài trước: Thu hồi tiền của mình trước khi tìm vốn mới](../../B5-tai-chinh/C03-thu-hoi-tien-cua-minh/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tôi có những cách huy động vốn nào?](../../B5-tai-chinh/C05-cach-huy-dong-von/README.md)

<sub>V3.1.B5.C04 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
