<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ công nghệ › Bài 2

# Tôi đang sở hữu những gì?

Vào được phần mềm chưa chắc phần mềm là của bạn. Nếu mai người làm web nghỉ, bạn còn giữ được tên miền, máy chủ và dữ liệu không? Bài này lập một trang ghi rõ ai đang giữ gì.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết ai đang giữ tài sản và quyền.”**

Bạn có phiếu 4 quyền đã điền đủ tên người giữ: 1 quyền tự tay kiểm, 3 quyền còn chờ kèm người phải hỏi và ngày hẹn.

## Chuẩn bị

- Mở bản thử Open Kiot có màn đăng nhập.
- Xin người dẫn lớp hai tài khoản mẫu: **chủ cửa hàng** và **thu ngân**.
- **Đứng tên** là tài sản thuộc về ai. **Vào được** là ai có chìa khóa. Hai việc này có thể là hai người khác nhau.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Đăng nhập bằng tài khoản chủ

Gõ **Email** và **Mật khẩu** của chủ cửa hàng, bấm **Đăng nhập**. Trên thanh đầu trang, bấm **Thiết lập**.

![Tài khoản chủ mở Thiết lập và thấy mục Giá bán trong cột Danh mục](evidence/20270102T091417Z-chinh/01-start.png)

**Bạn sẽ thấy:** Góc phải, dưới chữ **Nhân viên phụ trách**, ghi **Chủ quán An (mẫu)**. Trong **Thiết lập** có cột **Danh mục** với mục **Giá bán**.

### 2. Kiểm thật quyền sửa giá

Chọn **Giá bán**, bấm dòng **50.000,0000**, rồi bấm **Sửa giá bán**. Chưa đổi gì cả, và đừng bấm nút xanh cuối trang. Sao chép địa chỉ trang trên trình duyệt, dán tạm vào một ghi chú, rồi bấm **Huỷ**.

![Trang sửa giá của tài khoản chủ: ô giá gõ được, nút Sửa giá bán bấm được](evidence/20270102T091417Z-chinh/02-quyen-chu.png)

**Bạn sẽ thấy:** Ô giá gõ được và nút xanh **Sửa giá bán** bấm được. Đây là quyền bạn vừa tự kiểm.

### 3. Ghi tên miền và máy chủ

Mở phiếu. Dòng **Tên miền**: Đứng tên `Anh Thành làm web`, Vào được `Anh Thành làm web`, Trạng thái `Chờ`, Hỏi ai, ngày nào `Anh Thành, 09/01`. Dòng **Máy chủ**: Đứng tên `Chủ cửa hàng`, Vào được `Anh Nam giữ máy`, Trạng thái `Chờ`, Hỏi ai, ngày nào `Anh Nam, 09/01`.

![Phiếu đã ghi tên miền và máy chủ, cả hai đang chờ kiểm](evidence/20270102T091417Z-chinh/03-ten-mien.png)

**Bạn sẽ thấy:** Cột **Kiểm** của hai dòng báo **Chờ**. Tên miền đang đứng tên người khác, đây là việc phải hỏi sớm.

### 4. Ghi quản trị và dữ liệu

Dòng **Quản trị phần mềm**: Đứng tên `Chủ cửa hàng`, Vào được `Chủ cửa hàng`, Trạng thái `Đã kiểm`. Dòng **Dữ liệu**: Đứng tên `Chủ cửa hàng`, Vào được `Anh Nam giữ máy`, Trạng thái `Chờ`, Hỏi ai, ngày nào `Anh Nam, 09/01`.

![Phiếu 4 quyền đầy đủ: 1 quyền đã kiểm, 3 việc còn chờ](evidence/20270102T091417Z-chinh/04-result.png)

**Bạn sẽ thấy:** **Số quyền đã kiểm** là 1, **Số quyền còn chờ** là 3. Kết quả ghi **Đủ 4 quyền, còn 3 việc chờ**.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Tài khoản chủ mở trang sửa giá | Được sửa | Được sửa |
| Số quyền đã kiểm | 1 quyền | 1 quyền |
| Số quyền còn chờ | 3 quyền | 3 quyền |
| Kết quả của phiếu | Đủ 4 quyền, còn 3 việc chờ | Đủ 4 quyền, còn 3 việc chờ |

## Thử làm sai: thu ngân thử vào sửa giá

Bấm **Bán hàng** ở cột trái để về màn bán. Bấm tên ở góc phải rồi **Đăng xuất**. Đăng nhập lại bằng tài khoản **thu ngân**. Dán địa chỉ trang sửa giá đã chép vào trình duyệt, nhấn **Enter**. Sau đó bấm **Thiết lập**.

![Tài khoản thu ngân bị đưa về màn Bán hàng, Thiết lập không có mục Giá bán](evidence/20270102T091417Z-chinh/05-thu-ngan-bi-chan.png)

**Điều đúng phải xảy ra:** Phần mềm đưa thu ngân về lại màn **Bán hàng**, không mở trang sửa giá. Trong **Thiết lập** cũng không có mục **Giá bán**. Biết địa chỉ trang không có nghĩa là có quyền.

## Đến lượt bạn (7 phút)

Giả sử anh Thành đã cho bạn xem trang quản lý tên miền, và trên đó ghi tên chủ cửa hàng. Sửa dòng **Tên miền**: Đứng tên `Chủ cửa hàng`, Vào được `Chủ cửa hàng`, Trạng thái `Đã kiểm`. Đoán trước: còn mấy quyền đã kiểm, mấy quyền chờ?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Đã kiểm 2, còn chờ 2. Kết quả ghi **Đủ 4 quyền, còn 2 việc chờ**.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu 4 quyền, cất ở nơi chỉ bạn mở được. Đến ngày hẹn thì hỏi và sửa từng dòng **Chờ** thành **Đã kiểm**.

## Khi nào được nói “tôi làm được”

- Cả 4 dòng đều có tên người đứng tên và người vào được.
- Bạn chỉ ghi **Đã kiểm** khi chính mắt bạn thấy.
- Mỗi dòng **Chờ** có người phải hỏi và ngày hẹn.
- Bạn nói được vì sao vào được phần mềm chưa phải là sở hữu.

## Cần nhớ

- Không ghi mật khẩu vào phiếu này, kể cả khi chỉ mình bạn xem.
- Tên người và ngày hẹn trong bài là mẫu. Khi làm phiếu riêng, hãy thay bằng người thật của cửa hàng bạn.

---

[← Bài trước: Mở phần mềm mang tên doanh nghiệp mình](../../B1-cong-nghe/C01-mo-phan-mem/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tạo sản phẩm đầu tiên của tôi](../../B1-cong-nghe/C03-san-pham-dau-tien/README.md)

<sub>V3.B1.C02 · chạy trên Open Kiot bản [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
