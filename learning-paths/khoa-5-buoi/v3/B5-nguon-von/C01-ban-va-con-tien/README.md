<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ và gia tăng nguồn vốn › Bài 1

# Tôi bán được bao nhiêu và thật sự còn bao nhiêu tiền?

Bán được 9 triệu, sao trong tay chỉ thêm 3 triệu? Bài này mở 4 báo cáo, đọc đúng 7 con số. Bạn sẽ thấy tiền bán hàng, tiền thu về và tiền lãi là ba chuyện khác nhau.

**15 phút · Làm trên phần mềm thử**

## Sau bài này

**“Tôi đọc được số vận hành quan trọng.”**

Bạn có bảng 7 số của tháng 01/2027, mỗi số biết rõ đọc ở báo cáo nào.

## Chuẩn bị

- Mở bản thử Open Kế Toán và đăng nhập như ở bài [Mở phần mềm mang tên doanh nghiệp mình](../../B1-cong-nghe/C01-mo-phan-mem/README.md).
- Kẻ sẵn 7 dòng trên giấy: bán được, vốn của hàng đã bán, lãi gộp, hàng còn trong kho, khách còn nợ, tiền thực thu, tiền đang có.
- Chuyện của An Việt (số mẫu): chủ bỏ vào 20 triệu. Mua 100 cái, mỗi cái 100.000đ, trả tiền ngay. Bán 60 cái, mỗi cái 150.000đ. Khách mới trả 3 triệu.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).

## Làm theo từng bước

### 1. Chọn đúng cửa hàng

Bấm nút vàng **Chọn chi nhánh** ở trên cùng, rồi chọn **An Việt - Cửa hàng 1**.

![Nút chi nhánh trên cùng đã đổi thành AV01](evidence/20270102T094850Z-chinh/01-start.png)

**Bạn sẽ thấy:** Nút đổi thành **AV01** và không còn màu vàng. Các báo cáo mở sau đó sẽ xem theo cửa hàng này.

### 2. Đọc tiền bán được và lãi gộp

Bấm **Báo cáo** ở trên cùng. Gõ `lãi gộp` vào ô **Tìm báo cáo theo tên hoặc mã** rồi bấm **Lãi gộp theo mặt hàng**. Gõ `01/01/2027` vào ô ngày đầu, `31/01/2027` vào ô ngày cuối, rồi bấm **Tìm kiếm**.

![Báo cáo Lãi gộp theo mặt hàng tháng 01/2027: doanh thu 9.000.000, giá vốn 6.000.000, lãi gộp 3.000.000](evidence/20270102T094850Z-chinh/02-lai-gop.png)

**Bạn sẽ thấy:** Ba ô lớn: **Doanh thu thuần** 9.000.000 (bán được), **Giá vốn** 6.000.000 (vốn của 60 cái đã bán), **Lãi gộp** 3.000.000.

**Nếu chưa đúng:** Cả ba ô là 0 thì xem lại hai ô ngày và chi nhánh.

### 3. Đọc hàng còn trong kho

Bấm **Báo cáo**, gõ `tổng hợp tồn kho`, bấm **Tổng hợp tồn kho**. Hai ô ngày vẫn là tháng 01/2027. Giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải, tới cột **Cuối kỳ**.

![Tổng hợp tồn kho: Sản phẩm A còn 40 cái, giá trị 4.000.000](evidence/20270102T094850Z-chinh/03-ton-kho.png)

**Bạn sẽ thấy:** Dòng **Sản phẩm A**, cột **Cuối kỳ**: còn 40 cái, giá trị 4.000.000.

### 4. Đọc tiền khách còn nợ

Bấm **Báo cáo**, gõ `công nợ phải thu`, bấm **Tổng hợp công nợ phải thu khách hàng**. Giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải, tới cột **Số dư cuối kỳ**.

![Khách mẫu Bình còn nợ 6.000.000 ở cột Số dư cuối kỳ](evidence/20270102T094850Z-chinh/04-khach-no.png)

**Bạn sẽ thấy:** Dòng **Khách mẫu Bình**, cột **Số dư cuối kỳ**, ô **Nợ**: 6.000.000. Đó là tiền khách còn nợ bạn.

### 5. Đọc tiền thu về và tiền đang có

Bấm **Báo cáo**, gõ `sổ quỹ`, bấm **Sổ quỹ tiền mặt**.

![Sổ quỹ tiền mặt: thu 3.000.000 từ đơn BH0001, số tồn cuối kỳ 13.000.000](evidence/20270102T094850Z-chinh/05-result.png)

**Bạn sẽ thấy:** Dòng **BH0001** ở cột **Thu**: 3.000.000, là tiền thực thu từ khách. Dòng **Số tồn cuối kỳ**: 13.000.000, là tiền đang có.

### 6. Soát chéo ở trang Tổng quan

Bấm **Tổng quan**, rồi bấm **Thu gọn** ở cuối cột bên trái cho màn hình rộng ra. Ở khung **Tình hình tài chính**, đổi **Tháng này** thành **Năm nay**.

![Trang Tổng quan: Tiền 13.000.000, Phải thu 6.000.000, Doanh thu 9.000.000](evidence/20270102T094850Z-chinh/06-check.png)

**Bạn sẽ thấy:** **Tiền** 13.000.000, **Phải thu** 6.000.000, **Doanh thu** 9.000.000, khớp với giấy của bạn. Đừng chép ô **Lợi nhuận** ở đây: phần mềm ghi vốn của hàng đã bán vào ngày cuối tháng, nên đầu tháng ô này chưa trừ giá vốn.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| 1. Bán được (doanh thu) | 9.000.000đ | 9.000.000đ |
| 2. Vốn của hàng đã bán (giá vốn) | 6.000.000đ | 6.000.000đ |
| 3. Lãi gộp | 3.000.000đ | 3.000.000đ |
| 4. Hàng còn trong kho | 4.000.000đ | 4.000.000đ |
| 5. Khách còn nợ | 6.000.000đ | 6.000.000đ |
| 6. Tiền thực thu từ khách | 3.000.000đ | 3.000.000đ |
| 7. Tiền đang có | 13.000.000đ | 13.000.000đ |
| Soát chéo: ô Tiền ở Tổng quan | 13.000.000đ | 13.000.000đ |

## Thử làm sai: xem nhầm tháng

Mở lại **Lãi gộp theo mặt hàng**. Gõ `01/12/2026` và `31/12/2026` vào hai ô ngày rồi bấm **Tìm kiếm**.

![Xem nhầm tháng 12/2026: doanh thu 0 và báo không có hàng bán trong khoảng này](evidence/20270102T094850Z-chinh/07-nham-thang.png)

**Điều đúng phải xảy ra:** **Doanh thu thuần** về 0 và bảng ghi **Không có hàng bán trong khoảng này**. Cửa hàng không mất số: bạn đang xem nhầm tháng. Luôn đọc hai ô ngày trước khi đọc số tiền.

## Đến lượt bạn (7 phút)

Đặt lại kỳ tháng 01/2027 rồi tự tìm thêm 4 số, không nhìn hướng dẫn: (1) còn bao nhiêu **cái** Sản phẩm A; (2) lãi gộp chiếm bao nhiêu phần trăm tiền bán; (3) đã trả nhà cung cấp bao nhiêu tiền mặt; (4) mình còn nợ nhà cung cấp bao nhiêu. Ô để trống nghĩa là 0.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) 40 cái, ở **Tổng hợp tồn kho**. (2) 33.3%, ở **Lãi gộp theo mặt hàng**. (3) 10.000.000đ, dòng **PC0001** cột **Chi** của **Sổ quỹ tiền mặt**. (4) 0đ: ở **Tổng hợp công nợ phải trả nhà cung cấp**, hai ô **Số dư cuối kỳ** của dòng Nhà cung cấp mẫu để trống.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Bảng 7 số trên giấy, kèm tên báo cáo và kỳ tháng 01/2027. Ba bài sau dùng lại đúng bảng này.

## Khi nào được nói “tôi làm được”

- Đủ 7 số, đúng tháng và đúng cửa hàng.
- Bạn giải thích được vì sao bán 9 triệu mà mới thu 3 triệu: khách còn nợ 6 triệu.
- Bạn không gọi lãi gộp là tiền lời bỏ túi.

## Cần nhớ

- Lãi gộp chưa trừ tiền thuê nhà, lương, điện, vận chuyển và thuế.
- Số ở đây là số mẫu. Với số thật của cửa hàng, hãy nhờ kế toán xác nhận trước khi quyết định.

---

[← Bài trước: Mở thêm một điểm bán cần điều gì?](../../B4-tang-truong/C05-mo-diem-ban/README.md) · [Mục lục](../../README.md) · [Bài sau →: Vốn của tôi đang nằm ở đâu?](../../B5-nguon-von/C02-von-nam-o-dau/README.md)

<sub>V3.B5.C01 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
