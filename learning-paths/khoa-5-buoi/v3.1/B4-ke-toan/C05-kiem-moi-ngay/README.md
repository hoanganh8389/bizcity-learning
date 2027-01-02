<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Kế toán: Tối ưu chi phí, tự động hóa hệ thống › Bài 5

# Mỗi ngày kiểm một lần, không đợi cuối tháng

Để cuối tháng mới soát thì thấy két thiếu mà chẳng ai nhớ thiếu từ hôm nào. Soát ngay trong ngày thì người bán còn nhớ, giấy còn trên bàn. Bài này làm một lần kiểm cuối ngày, trên một ngày bán có sẵn vài chỗ lệch.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi tự kiểm được một ngày bán và biết chỗ nào lệch.”**

Bạn có bảng kiểm của một ngày: năm mục, ba mục lệch, mỗi mục lệch có tên người xử lý.

## Chuẩn bị

- Mở hai bản thử ở hai thẻ trình duyệt: **Open Kiot** và **Open Kế Toán** đã đăng nhập bằng thông tin lớp học, chi nhánh **AV01**.
- Người phụ trách lớp nạp sẵn một ngày bán mẫu trong đúng ngày học. Bước 1 không thấy 3 đơn thì báo người đó.
- Mở bảng kiểm bằng Excel hoặc Google Trang tính, để sẵn bên cạnh.
- Giả sử bạn vừa đếm xong (số mẫu): trong két có 980.000đ, trên kệ còn 97 Sản phẩm A và 99 túi đựng.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Đếm đơn và tiền bán ở quầy

Trong Open Kiot, bấm **Tổng quan**, chọn **Đơn hàng**. Ô **Kỳ** để **Hôm nay**. Đọc dòng **Tổng cộng**, gõ vào cột **Trên Open Kiot** của bảng kiểm: số đơn `3`, tiền bán `500000`.

![Open Kiot, màn Đơn hàng hôm nay: 3 đơn, tổng 500.000](evidence/20270102T142613Z-chinh/01-don-hang.png)

**Bạn sẽ thấy:** Ba đơn, cộng lại 500.000đ: một đơn 300.000đ, một đơn 150.000đ, một đơn 50.000đ.

### 2. Kiểm két

Bấm thẻ **Bán hàng**, chọn quầy **Q1**, bấm **Chốt ca** để xem số. Gõ **Tiền mặt trong két** vào bảng kiểm: trên phần mềm `1000000`, bạn đếm được `980000`. Xong nhấn phím **Esc** để đóng hộp, khoan chốt.

![Hộp chốt ca: tiền đầu ca 500.000, két phải có 1.000.000](evidence/20270102T142613Z-chinh/02-ket.png)

**Bạn sẽ thấy:** Ô **Két phải có** là 1.000.000: 500.000 để sẵn đầu ca cộng 500.000 tiền bán. Bạn đếm được 980.000, tức két thiếu 20.000.

**Nếu chưa đúng:** Trên quầy hiện nút **Mở ca** thay cho **Chốt ca** thì ngày bán mẫu chưa được nạp.

### 3. Kiểm hàng trên kệ

Bấm **Kho**, chọn **Báo cáo tồn kho**. Đọc số còn lại rồi gõ vào bảng kiểm, cạnh số bạn đếm trên kệ: Sản phẩm A `97` và `97`, túi đựng `99` và `99`.

![Báo cáo tồn kho: Sản phẩm A còn 97, túi đựng còn 99](evidence/20270102T142613Z-chinh/03-ton-kho.png)

**Bạn sẽ thấy:** Phần mềm ghi còn 97 Sản phẩm A và 99 túi đựng, đúng bằng số đếm trên kệ. Trong ngày đã bán 3 Sản phẩm A và 1 túi.

### 4. Đếm chứng từ bên kế toán

Sang Open Kế Toán. Rê chuột vào **Tổng hợp**, bấm **Chứng từ chờ vào sổ**, rồi bấm thẻ **Tất cả chứng từ**. Ô ngày để **Hôm nay**. Gõ vào cột **Số đối chiếu**: số đơn `2`, tiền bán `450000`. Chỉ xem, đừng bấm các nút **Định khoản**.

![Open Kế Toán, chứng từ của hôm nay: chỉ có hai chứng từ, tổng 450.000](evidence/20270102T142613Z-chinh/04-chung-tu.png)

**Bạn sẽ thấy:** Chỉ có hai chứng từ, **Tổng cộng** 450.000. Ở lớp học này, người làm kế toán dùng luôn số đơn ở quầy làm số chứng từ. So hai danh sách: đơn 50.000đ chưa có chứng từ.

### 5. Đọc bảng kiểm

Nhìn cột **Lệch** và cột **Kết quả** trên bảng kiểm.

![Bảng kiểm cuối ngày: 3 mục lệch, hai mục kho khớp, kết luận Còn mục chưa giao](evidence/20270102T142613Z-chinh/05-lech.png)

**Bạn sẽ thấy:** Ba mục **Lệch**: thiếu 1 chứng từ, thiếu 50.000 tiền bán, két thiếu 20.000. Hai mục đầu là cùng một chuyện: đơn 50.000đ chưa nhập. Hai mục kho **Khớp**. Ô **Kết luận** nhắc **Còn mục chưa giao**.

### 6. Giao người xử lý từng mục lệch

Gõ tên vào cột **Ai xử lý** ở ba dòng lệch. Trong mẫu, `Hoa` nhập bổ sung đơn 50.000đ, `Nam` hỏi lại người bán về 20.000đ thiếu trong két.

![Mỗi mục lệch đã có người xử lý, kết luận Đã giao hết việc](evidence/20270102T142613Z-chinh/06-check.png)

**Bạn sẽ thấy:** Ô **Kết luận** đổi thành **Đã giao hết việc**. Bài dừng ở đây: bạn kiểm và giao việc, chưa chốt ca, chưa ghi gì vào sổ.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số đơn ở quầy | 3 đơn | 3 đơn |
| Tiền bán ở quầy | 500.000đ | 500.000đ |
| Két phải có | 1.000.000đ | 1.000.000đ |
| Sản phẩm A còn lại | 97 cái | 97 cái |
| Túi đựng còn lại | 99 cái | 99 cái |
| Số chứng từ bên kế toán | 2 chứng từ | 2 chứng từ |
| Tiền bán bên kế toán | 450.000đ | 450.000đ |
| Đơn chưa có chứng từ | 50.000đ | 50.000đ |
| Lệch tiền bán | 50.000đ | 50.000đ |
| Két thiếu | 20.000đ | 20.000đ |
| Số mục lệch | 3 mục | 3 mục |
| Ô Kết luận | Đã giao hết việc | Đã giao hết việc |

## Thử làm sai: quên tiền để sẵn đầu ca

Ở dòng **Tiền mặt trong két**, đổi số trên phần mềm thành `500000`, tức là chỉ tính tiền bán mà quên 500.000đ để sẵn từ sáng.

![Lấy tiền bán 500.000 làm số tiền két phải có: bảng báo lệch âm 480.000](evidence/20270102T142613Z-chinh/07-quen-tien-dau-ca.png)

**Điều đúng phải xảy ra:** **Lệch** của dòng này ra −480.000, như thể két thừa tiền, và 20.000đ thiếu thật bị che mất. Các dòng khác và ô **Kết luận** không đổi, nên bảng không nhắc bạn. Luôn lấy số **Két phải có** trong hộp **Chốt ca**, đừng lấy tiền bán. Gõ lại `1000000` để sửa.

## Đến lượt bạn (7 phút)

Một ngày khác (số mẫu): quầy có 5 đơn, tiền bán 1.250.000đ, trong đó 200.000đ khách chuyển khoản. Tiền đầu ca 300.000đ, đếm két được 1.350.000đ. Kế toán có 5 chứng từ, tổng 1.250.000đ. Phần mềm ghi Sản phẩm A còn 60, đếm trên kệ được 59; túi đựng 40, đếm được 40. Điền vào một bản sao rồi trả lời: (1) két phải có bao nhiêu; (2) có mấy mục lệch; (3) việc đầu tiên cần giao là gì?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) 300.000 + 1.250.000 − 200.000 = 1.350.000đ, khớp két. (2) Một mục: Sản phẩm A thiếu 1 cái. (3) Giao một người đếm lại kệ và xem có đơn nào đưa hàng mà chưa bấm máy. Chưa ghi giảm kho khi chưa rõ lý do.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Bảng kiểm của ngày hôm nay, có tên người xử lý. Mỗi tối chép ra một bản mới, ghi ngày ở tên tệp; sáng hôm sau xem các mục lệch đã xong chưa.

## Khi nào được nói “tôi làm được”

- Đủ năm mục, số của cùng một ngày.
- Chỉ ra được đơn nào chưa có chứng từ.
- Mỗi mục lệch có tên một người, không ghi “cả nhóm”.

## Cần nhớ

- Bài này chỉ đối chiếu. Chốt ca, sửa kho và ghi sổ là việc của người được giao, làm sau khi đã rõ lý do lệch.
- Đừng sửa số đếm cho khớp. Bảng kiểm có ích vì nó ghi lại chỗ lệch.
- Tồn kho chỉ so với kệ hàng. Hai bản thử dùng hai bộ hàng mẫu khác nhau nên đừng so kho ở quầy với kho bên kế toán.

---

[← Bài trước: Bớt nhập lại và đối chiếu thủ công mỗi ngày](../../B4-ke-toan/C04-bot-nhap-lai/README.md) · [Mục lục](../../README.md) · [Bài sau →: Làm sao để doanh nghiệp có hồ sơ tài chính đáng tin?](../../B5-tai-chinh/C01-ho-so-tai-chinh-dang-tin/README.md)

<sub>V3.1.B4.C05 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
