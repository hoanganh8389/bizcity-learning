<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › POS: Tối đa hóa doanh số › Bài 4

# Không thất thoát tiền khi đổi trả

Khách mang hàng quay lại đúng lúc quầy đông. Nhân viên rút tiền trong két đưa khách, món hàng để tạm dưới gầm bàn. Tối đếm két thì thiếu tiền, kho thì dư một cái, và chẳng ai nhớ vì sao.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi nhận lại hàng mà tiền và kho vẫn khớp.”**

Bạn có một phiếu hoàn 150.000đ gắn với đơn gốc, kho tăng lại 1 cái, két giảm đúng 150.000đ và doanh thu cũng giảm theo.

## Chuẩn bị

- Mở bản thử Open Kiot, đăng nhập bằng **tài khoản quản lý** người phụ trách lớp đưa. Thu ngân không lập được phiếu hoàn.
- Bắt đầu bằng **ca mới** ở **Quầy 1 (Q1)**, tiền đầu ca `500000`. Ca trước còn mở thì chốt ca đó trước.
- Hàng mẫu: `SP-A` giá 150.000đ, kho có 100 cái trước khi bán. Kho đang ở số khác thì cứ ghi số bạn thấy vào phiếu.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Bán đơn gốc

Bán 2 cái `SP-A`, nhấn **F7**, ô **Khách đưa** gõ `300000`, bấm **Xác nhận (Enter)**. Ghi số đơn, rồi bấm **Bán đơn mới (Enter)**.

Bấm **Kho**, chọn **Báo cáo tồn kho**: dòng `SP-A`, cột **Số lượng (ĐVT nhỏ nhất)** là 98. Bấm **Tổng quan**, chọn **Ca bán**: ô **Két phải có** là 800.000. Ghi hai số này vào phiếu.

![Đơn gốc bán 2 Sản phẩm A, tổng 300.000 đồng](evidence/20270102T145241Z-chinh/01-start.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** ghi **Tổng** 300.000. Đây là đơn gốc, mọi việc trả hàng đều dựa vào nó.

### 2. Mở đơn gốc, nhận lại 1 cái

Bấm **Tổng quan**, chọn **Đơn hàng**, bấm vào số đơn, rồi bấm **Hoàn hàng**. Ở cột **Hoàn lần này** gõ `1`, để **Nguyên vẹn** và **Tiền mặt**. Ô **Lý do** gõ `Khách đổi ý, hàng còn nguyên`.

Nhìn lại số lượng và số tiền, rồi bấm **Xác nhận hoàn**.

![Hộp hoàn hàng: trả 1 cái, trả khách 150.000 đồng](evidence/20270102T145241Z-chinh/02-hoan-mot.png)

**Bạn sẽ thấy:** Trước khi xác nhận, **Trả khách** tự ra 150.000, đúng giá một cái. Xác nhận xong, hộp báo số phiếu bắt đầu bằng `TH-`. Ghi số phiếu, bấm **Đóng**.

**Nếu chưa đúng:** Thấy dòng “Tài khoản này không lập được phiếu hoàn, nhờ quản lý.” thì bạn đang vào bằng tài khoản thu ngân.

### 3. Kiểm hàng đã về kho

Bấm **Kho**, chọn **Thẻ kho chi tiết**. Gõ `SP-A` vào **Tìm mã hàng** rồi bấm **Sản phẩm A**.

![Thẻ kho: phiếu hoàn nhập lại 1 cái, tồn 99](evidence/20270102T145241Z-chinh/03-kho.png)

**Bạn sẽ thấy:** Dòng **Nhập lại (hoàn)** mang số phiếu vừa ghi, nhập 1 cái, tồn lên 99.

### 4. Kiểm tiền trong két

Bấm **Tổng quan**, chọn **Ca bán**.

![Ca bán: tiền mặt hoàn 150.000, két phải có 650.000](evidence/20270102T145241Z-chinh/04-ket.png)

**Bạn sẽ thấy:** **Tiền mặt hoàn (1 phiếu)** là 150.000. **Két phải có** từ 800.000 xuống 650.000. Ô **Doanh thu** ở màn này vẫn ghi 300.000 vì chưa trừ hàng trả lại, bước sau mới là số đã trừ.

### 5. Kiểm doanh thu không bị tính dư

Bấm **Tổng quan**, rồi chọn dòng **Tổng quan**. Để khoảng ngày là **Hôm nay**.

![Tổng quan: trừ hàng trả lại 150.000, tổng doanh thu còn 150.000](evidence/20270102T145241Z-chinh/05-doanh-thu.png)

**Bạn sẽ thấy:** **Trừ hàng trả lại (1 phiếu)** là −150.000, **Tổng doanh thu** còn 150.000. Đây mới là tiền hàng bán được thật. Hôm nay có đơn khác thì tổng lớn hơn, nhưng dòng trừ vẫn phải có.

### 6. Tự tính và so trên phiếu

Điền giá `150000`, số đã bán `2`, số khách trả `1`, số kho và số tiền két **trước** khi trả. Sau đó điền ba số phần mềm vừa ghi: tiền trả khách, kho, két.

![Phiếu so ba dòng: tiền trả khách, hàng trong kho, tiền trong két đều Khớp](evidence/20270102T145241Z-chinh/06-check.png)

**Bạn sẽ thấy:** Ba dòng đều báo **Khớp**, **Kết quả** ghi **Đúng cả ba**.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Tiền trả lại khách | 150.000đ | 150.000đ |
| Hàng nhập lại kho | 1 cái | 1 cái |
| Kho sau khi khách trả | 99 cái | 99 cái |
| Két phải có sau khi trả tiền | 650.000đ | 650.000đ |
| Doanh thu sau khi trừ hàng trả lại | 150.000đ | 150.000đ |
| Phiếu: kết quả | Đúng cả ba | Đúng cả ba |

## Thử làm sai: trả nhiều hơn số còn được trả

Bấm **Tổng quan**, chọn **Đơn hàng**. Hộp đơn cũ thường còn mở sẵn; nếu không thì bấm vào số đơn. Rồi bấm **Hoàn hàng**. Khách chỉ còn giữ 1 cái, nhưng bạn gõ `2` rồi bấm sang ô **Lý do**. Xem xong bấm **Huỷ (Esc)**.

![Gõ trả 2 cái khi chỉ còn 1 cái trả được: phần mềm hạ xuống 1 và báo Chỉ còn trả được 1](evidence/20270102T145241Z-chinh/07-hoan-qua.png)

**Điều đúng phải xảy ra:** Ô số lượng tự hạ từ 2 xuống **1**, bên dưới có câu “Chỉ còn trả được 1, đã lấy 1.”, **Tiền hoàn** và **Trả khách** chỉ còn 150.000. Không có phiếu hoàn thứ hai nào được tạo.

## Đến lượt bạn (7 phút)

Bán **3 cái** `SP-B` (50.000đ một cái), khách trả tiền mặt. Sau đó khách trả lại **2 cái** còn nguyên. Hộp đơn cũ còn mở thì bấm **Đóng** trước.

Tự tính trước: trả khách bao nhiêu, kho `SP-B` từ 100 còn bao nhiêu, khách còn trả thêm được mấy cái? Làm trên phần mềm rồi so.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Trả khách 100.000đ. Kho sau khi bán là 97, nhận lại 2 thành 99. Khách còn trả thêm được 1 cái.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Số đơn gốc, số phiếu hoàn và phiếu so đã điền. Ba thứ này đi cùng nhau khi có thắc mắc về sau.

## Khi nào được nói “tôi làm được”

- Phiếu hoàn gắn với đúng đơn gốc và có lý do.
- Bạn kiểm đủ ba chỗ: tiền trả khách, hàng trong kho, tiền trong két, và thấy doanh thu đã trừ phần trả lại.
- Bạn không trả quá số khách đã mua.

## Cần nhớ

- Cầm hàng xem trước, trả tiền sau. Bài này chỉ làm với hàng còn nguyên.
- Viết quy định đổi trả thành một câu để ở quầy: trong mấy ngày, hàng phải thế nào. Màn hoàn hàng có ghi hạn đổi trả của từng đơn.
- Cuối bill mẫu đang in câu “Quý khách vui lòng không đổi / trả.” Cửa hàng bạn có nhận đổi trả thì nhớ nói rõ với khách, kẻo hai bên hiểu khác nhau.
- Bài này kiểm tiền và kho ở quầy. Sổ kế toán phải xem riêng với người làm kế toán.

---

[← Bài trước: Tăng giá trị mỗi đơn và tạo cơ hội khách quay lại](../../B3-pos/C03-tang-gia-tri-moi-don/README.md) · [Mục lục](../../README.md) · [Bài sau →: Chốt ca để biết hôm nay bán được bao nhiêu](../../B3-pos/C05-chot-ca/README.md)

<sub>V3.1.B3.C04 · chạy trên Open Kiot bản [60d4842c](https://github.com/hoanganh8389/open-kiot/tree/60d4842cf72cab2302deb26784cb4e38c6c237d5) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
