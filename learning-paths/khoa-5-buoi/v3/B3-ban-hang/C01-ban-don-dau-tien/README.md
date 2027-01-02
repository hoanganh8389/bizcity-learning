<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ doanh số › Bài 1

# Bán đơn hàng đầu tiên

Anh chị có thể tự bán một đơn trên phần mềm của chính mình không? Bài này bán hai món cho một khách trả tiền mặt, từ lúc mở ca đến lúc xem lại đơn.

**15 phút · Làm trên phần mềm thử**

## Sau bài này

**“Tôi tự bán được một đơn.”**

Bạn có một đơn 300.000đ với số đơn riêng, nhận 500.000đ và trả lại khách 200.000đ.

## Chuẩn bị

- Mở bản thử Open Kiot, vào màn **Bán hàng**.
- Hàng mẫu: **Sản phẩm A**, mã `SP-A`, giá 150.000đ, kho đang có 100 cái.
- Tiền lẻ để sẵn trong két (số giả): 500.000đ.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).

## Làm theo từng bước

### 1. Chọn quầy và mở ca

Nhìn lên góc trên, ô **Quầy** chọn **Quầy 1 (Q1)**. Bấm **Mở ca**, gõ `500000` vào **Tiền đầu ca**, rồi bấm **Mở ca** trong hộp vừa hiện.

![Hộp mở ca của Quầy 1 với tiền đầu ca 500.000 đồng](evidence/20270102T084246Z-chinh/01-start.png)

**Bạn sẽ thấy:** Hộp mở ca ghi 500.000đ tiền đầu ca. Bấm xong, nút **Mở ca** ở góc trên đổi thành **Chốt ca**. Vậy là ca đang mở.

**Nếu chưa đúng:** Không thấy Q1 thì bản thử chưa nạp hàng mẫu. Nhờ người phụ trách máy trả dữ liệu về ban đầu.

### 2. Tìm hàng và đưa vào giỏ

Bấm ô **Tìm sản phẩm**, gõ `SP-A` rồi nhấn **Enter**. Làm lại lần nữa để có 2 cái.

![Giỏ hàng có 2 Sản phẩm A, tổng thanh toán 300.000 đồng](evidence/20270102T084246Z-chinh/02-gio-hang.png)

**Bạn sẽ thấy:** Giỏ có Sản phẩm A, số lượng 2. **Tổng thanh toán** là 300.000.

### 3. Nhận tiền mặt

Nhấn phím **F7** (tiền mặt). Hộp **Thanh toán tiền mặt** hiện ra. Ở ô **Khách đưa**, gõ `500000`.

![Khách đưa 500.000 đồng, tiền trả lại 200.000 đồng](evidence/20270102T084246Z-chinh/03-nhan-tien.png)

**Bạn sẽ thấy:** Dòng **Tiền thối** màu xanh tự ra 200.000. Đó là tiền trả lại khách.

### 4. Xác nhận và xem số đơn

Bấm **Xác nhận (Enter)**.

![Hóa đơn sau khi bán: tổng 300.000, trả lại 200.000 và số đơn](evidence/20270102T084246Z-chinh/04-result.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** hiện số đơn bắt đầu bằng `HD-`, **Tổng** 300.000 và **Tiền thối** 200.000. Ghi số đơn ra giấy.

### 5. Mở lại đơn để kiểm

Đóng hộp vừa xong. Trên thanh đầu trang, bấm **Tổng quan**, chọn **Đơn hàng**, rồi bấm vào đúng số đơn vừa ghi.

![Mở lại đơn vừa bán trong danh sách đơn hàng, tổng 300.000 đồng](evidence/20270102T084246Z-chinh/05-check.png)

**Bạn sẽ thấy:** Đơn còn nguyên: 2 cái Sản phẩm A, 300.000đ.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số lượng bán | 2 cái | 2 cái |
| Tổng đơn | 300.000đ | 300.000đ |
| Tiền trả lại khách | 200.000đ | 200.000đ |
| Tổng đơn khi mở lại | 300.000đ | 300.000đ |

## Thử làm sai: khách đưa thiếu tiền

Đóng đơn, bấm **Bán hàng** rồi bán lại 2 cái, nhưng ở ô **Khách đưa** gõ `200000` rồi thử bấm **Xác nhận**. Xem xong bấm **Huỷ (Esc)**, bấm **Xóa giỏ** và xác nhận **Xoá giỏ** để bắt đầu lại.

![Khách đưa 200.000 cho đơn 300.000: phần mềm không cho xác nhận](evidence/20270102T084246Z-chinh/06-khach-dua-thieu.png)

**Điều đúng phải xảy ra:** Dòng đỏ báo **Còn thiếu** 100.000, nút **Xác nhận** mờ đi và danh sách không có đơn mới.

## Đến lượt bạn (7 phút)

Bán **3 cái** Sản phẩm A. Khách đưa 500.000đ. Trước khi bấm, tự tính xem đơn bao nhiêu tiền và phải trả lại bao nhiêu. Bán xong, mở lại đơn để kiểm.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Đơn 450.000đ, trả lại khách 50.000đ.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Số đơn bạn vừa tạo và một ảnh chụp hóa đơn. Bài sau dùng lại đơn này để xem kho còn bao nhiêu.

## Khi nào được nói “tôi làm được”

- Đơn có số riêng, mở lại được, đúng số lượng và đúng tiền.
- Bạn tự tính đúng tiền trả lại trước khi nhìn màn hình.
- Chưa đạt nếu phải nhờ người khác bấm hộ.

## Cần nhớ

- Đây là đơn trên dữ liệu thử. Không có tiền thật và không có khách thật.

---

[← Bài trước: Nhìn được cơ hội bán hàng mỗi ngày](../../B2-khach-hang/C05-bang-co-hoi/README.md) · [Mục lục](../../README.md) · [Bài sau →: Bán xong còn bao nhiêu hàng?](../../B3-ban-hang/C02-con-bao-nhieu-hang/README.md)

<sub>V3.B3.C01 · chạy trên Open Kiot bản [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
