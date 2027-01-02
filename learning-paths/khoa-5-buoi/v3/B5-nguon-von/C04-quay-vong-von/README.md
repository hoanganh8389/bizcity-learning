<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ và gia tăng nguồn vốn › Bài 4

# Quay vòng vốn nhanh hơn, tạo thêm lợi nhuận

Trên kệ An Việt còn 40 cái hàng, tức là 4 triệu đang nằm im. Nếu bán được một nửa thì tiền về bao nhiêu, và trong đó có bao nhiêu là lãi?

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi hiểu tăng dòng tiền và tăng giá trị qua kinh doanh.”**

Bạn có bảng so sánh giữ hàng và bán một nửa: tiền từ 13 lên 16 triệu, hàng từ 4 xuống 2 triệu, lãi gộp thêm 1 triệu.

## Chuẩn bị

- Mở bản thử Open Kế Toán và đăng nhập như ở bài [Mở phần mềm mang tên doanh nghiệp mình](../../B1-cong-nghe/C01-mo-phan-mem/README.md).
- Bấm nút vàng trên cùng, chọn **An Việt - Cửa hàng 1**.
- Mở phiếu bằng Excel hoặc Google Trang tính.
- Số hàng đọc trên phần mềm. Việc bán một nửa là **tính thử trên phiếu**, chưa có đơn nào được tạo.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Xem hàng đang giữ bao nhiêu vốn

Bấm **Báo cáo**, gõ `tổng hợp tồn kho`, bấm **Tổng hợp tồn kho**. Gõ `01/01/2027` vào ô ngày đầu, `31/01/2027` vào ô ngày cuối, rồi bấm **Tìm kiếm**. Giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải, tới cột **Cuối kỳ**.

![Tổng hợp tồn kho tháng 01/2027: Sản phẩm A còn 40 cái, giá trị 4.000.000](evidence/20270102T095255Z-chinh/01-start.png)

**Bạn sẽ thấy:** Dòng **Sản phẩm A**, cột **Cuối kỳ**: **Số lượng** 40, **Giá trị** 4.000.000.

**Nếu chưa đúng:** Bảng trống thì kiểm lại hai ô ngày và nút chi nhánh trên cùng.

### 2. Chép số sang phiếu

Ở phiếu, gõ **Tiền mặt đang có** `13000000` (đọc ở bài 1 của buổi này), **Hàng trong kho** `4000000`, **Số cái đang có** `40`.

![Chép số sang phiếu, giá vốn một cái tự ra 100.000](evidence/20270102T095255Z-chinh/02-so-goc.png)

**Bạn sẽ thấy:** Ô **Giá vốn một cái** tự ra 100.000. Bán dưới giá này là lỗ.

### 3. Tính thử bán một nửa

Ở cột **Nếu bán**: **Số cái bán** `20`, **Giá bán một cái** `150000`, **Khách trả ngay** `3000000`.

![Bán 20 cái: tiền 16.000.000, hàng còn 2.000.000, lãi gộp 1.000.000](evidence/20270102T095255Z-chinh/03-result.png)

**Bạn sẽ thấy:** **Tiền mặt sau đó** 16.000.000, **Hàng còn lại** 2.000.000, **Lãi gộp** 1.000.000. Kết luận: **Tiền về và có lãi gộp**.

### 4. Tách 3 triệu thu về làm hai phần

Nhìn hai dòng **Vốn lấy về từ kho** và **Lãi gộp**, rồi so với cột **Nếu giữ hàng**.

![Ba triệu thu về gồm 2.000.000 vốn lấy về từ kho và 1.000.000 lãi gộp](evidence/20270102T095255Z-chinh/04-tach-lai.png)

**Bạn sẽ thấy:** 3 triệu thu về gồm 2 triệu vốn cũ và 1 triệu lãi gộp. Giữ hàng thì tiền vẫn 13.000.000 và không có thêm lãi.

### 5. Đặt số để theo dõi mỗi ngày

Gõ **Dự định bán trong mấy ngày** `10`.

![Dự định bán trong 10 ngày: mỗi ngày cần bán 2 cái](evidence/20270102T095255Z-chinh/05-check.png)

**Bạn sẽ thấy:** **Mỗi ngày cần bán** ra 2 cái. Đây là con số để nhìn cuối ngày: đủ 2 cái là đúng nhịp.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số cái đang tồn (đọc trên phần mềm) | 40 cái | 40 cái |
| Hàng trong kho (đọc trên phần mềm) | 4.000.000đ | 4.000.000đ |
| Giá vốn một cái | 100.000đ | 100.000đ |
| Tiền bán 20 cái | 3.000.000đ | 3.000.000đ |
| Tiền mặt sau khi bán | 16.000.000đ | 16.000.000đ |
| Hàng còn lại | 2.000.000đ | 2.000.000đ |
| Vốn lấy về từ kho | 2.000.000đ | 2.000.000đ |
| Lãi gộp của lần bán | 1.000.000đ | 1.000.000đ |
| Mỗi ngày cần bán | 2 cái | 2 cái |

## Thử làm sai: bán rẻ bằng mọi giá

Đổi **Giá bán một cái** thành `90000` và **Khách trả ngay** thành `1800000`.

![Bán 90.000 một cái: tiền tăng lên 14.800.000 nhưng lãi gộp âm 200.000](evidence/20270102T095255Z-chinh/06-ban-lo.png)

**Điều đúng phải xảy ra:** Tiền vẫn tăng lên 14.800.000, nhưng **Lãi gộp** là −200.000 và kết luận báo **Tiền về nhưng lỗ, xem lại giá**. Thấy tiền vào két chưa chắc đã có lời.

## Đến lượt bạn (7 phút)

Thử cách thận trọng hơn: chỉ bán **10 cái**, giảm giá còn **140.000đ**, khách trả đủ ngay, bán trong **5 ngày**. Đoán trước tiền sau đó, hàng còn lại và lãi gộp. Rồi điền vào phiếu.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Tiền 14.400.000đ, hàng còn lại 3.000.000đ, lãi gộp 400.000đ, mỗi ngày cần bán 2 cái.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu so sánh, kèm danh sách chi phí bạn phải kiểm trước khi bán: giao hàng, hoa hồng, quà tặng, tiền đăng tin.

## Khi nào được nói “tôi làm được”

- Số hàng tồn đọc từ phần mềm, đúng tháng 01/2027.
- Bạn tách được phần vốn cũ quay về và phần lãi gộp.
- Bạn nêu được ít nhất một chi phí còn phải trừ và một số sẽ theo dõi mỗi ngày.

## Cần nhớ

- Đây là tính thử. Hàng chỉ thành tiền khi có người mua đúng giá đó.
- Tình huống này tách riêng với bài thu tiền khách nợ. Đừng cộng 16 triệu ở đây với 17 triệu ở bài trước.
- Lãi gộp chưa trừ tiền thuê, lương, vận chuyển và thuế.

---

[← Bài trước: Tăng tiền sẵn có mà chưa cần vay](../../B5-nguon-von/C03-thu-tien-ve/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tôi có thể huy động vốn bằng cách nào?](../../B5-nguon-von/C05-huy-dong-von/README.md)

<sub>V3.B5.C04 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
