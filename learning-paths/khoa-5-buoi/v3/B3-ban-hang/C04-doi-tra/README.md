<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ doanh số › Bài 4

# Khi khách đổi trả, số hàng và tiền phải đúng

Khách mang hàng quay lại, bạn trả bao nhiêu tiền và món hàng đó tính vào đâu? Bài này nhận lại 1 cái từ đơn đã bán 2 cái, rồi kiểm cả kho lẫn két.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết kiểm việc đổi trả.”**

Bạn có một phiếu hoàn 150.000đ gắn với đơn gốc, kho tăng lại 1 cái và két giảm đúng 150.000đ.

## Chuẩn bị

- Mở bản thử Open Kiot, đăng nhập bằng **tài khoản quản lý** người dẫn lớp đưa. Thu ngân không lập được phiếu hoàn.
- Bắt đầu bằng **ca mới**, tiền đầu ca `500000`. Ca trước còn mở thì chốt ca đó trước.
- Hàng mẫu: `SP-A` giá 150.000đ. Kho có 100 cái trước khi bán. Nếu kho đang ở số khác, cứ ghi số bạn thấy vào phiếu.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Bán đơn gốc

Bán 2 cái `SP-A`, nhấn **F7**, ô **Khách đưa** gõ `300000`, bấm **Xác nhận (Enter)**. Ghi số đơn, rồi bấm **Bán đơn mới (Enter)**.

![Đơn gốc bán 2 Sản phẩm A, tổng 300.000 đồng](evidence/20270102T091500Z-chinh/01-start.png)

**Bạn sẽ thấy:** Đơn 300.000đ đã chốt. Lúc này kho còn 98 cái, két phải có 800.000đ. Xem kho ở **Kho**, **Thẻ kho chi tiết**; xem két ở **Tổng quan**, **Ca bán**. Ghi hai số này vào phiếu.

### 2. Mở đơn gốc và nhận lại 1 cái

Bấm **Tổng quan**, chọn **Đơn hàng**, bấm vào số đơn, rồi bấm **Hoàn hàng**. Ở cột **Hoàn lần này** gõ `1`, để **Nguyên vẹn** và **Tiền mặt**. Ở ô **Lý do** gõ `Khách đổi ý, hàng còn nguyên`.

![Hộp hoàn hàng: trả 1 cái, trả khách 150.000 đồng](evidence/20270102T091500Z-chinh/02-hoan-mot.png)

**Bạn sẽ thấy:** **Trả khách** tự ra 150.000, đúng giá một cái. Cột **Đã bán** vẫn ghi 2.

**Nếu chưa đúng:** Thấy dòng “Tài khoản này không lập được phiếu hoàn” thì bạn chưa vào bằng tài khoản quản lý.

### 3. Xác nhận hoàn

Nhìn lại số lượng và số tiền, rồi bấm **Xác nhận hoàn**.

![Phiếu hoàn đã lập, trả khách 150.000 đồng](evidence/20270102T091500Z-chinh/03-result.png)

**Bạn sẽ thấy:** Hộp báo đã hoàn, có số phiếu bắt đầu bằng `TH-` và số tiền 150.000. Ghi số phiếu, bấm **Đóng**.

### 4. Kiểm hàng đã về kho

Bấm **Kho**, chọn **Thẻ kho chi tiết**. Gõ `SP-A` vào **Tìm mã hàng** rồi bấm **Sản phẩm A**.

![Thẻ kho: phiếu hoàn nhập lại 1 cái, tồn 99](evidence/20270102T091500Z-chinh/04-kho.png)

**Bạn sẽ thấy:** Dòng **Nhập lại (hoàn)** mang số phiếu vừa ghi, nhập 1 cái, tồn lên 99.

### 5. Kiểm tiền trong két

Bấm **Tổng quan**, chọn **Ca bán**.

![Ca bán: tiền mặt hoàn 150.000, két phải có 650.000](evidence/20270102T091500Z-chinh/05-ket.png)

**Bạn sẽ thấy:** **Tiền mặt hoàn (1 phiếu)** là 150.000. **Két phải có** từ 800.000 xuống 650.000.

### 6. Tự tính và so trên phiếu

Điền giá, số đã bán, số khách trả, số kho và số tiền két **trước** khi trả. Sau đó điền ba số phần mềm vừa ghi.

![Phiếu so ba dòng: tiền trả khách, hàng trong kho, tiền trong két đều Khớp](evidence/20270102T091500Z-chinh/06-check.png)

**Bạn sẽ thấy:** Ba dòng đều báo Khớp, **Kết quả** ghi Đúng cả ba.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Tiền trả lại khách | 150.000đ | 150.000đ |
| Hàng nhập lại kho | 1 cái | 1 cái |
| Kho sau khi khách trả | 99 cái | 99 cái |
| Két phải có sau khi trả tiền | 650.000đ | 650.000đ |
| Phiếu: kết quả | Đúng cả ba | Đúng cả ba |

## Thử làm sai: trả nhiều hơn số còn được trả

Mở lại đơn vừa rồi, bấm **Hoàn hàng**. Khách chỉ còn giữ 1 cái, nhưng bạn gõ `2` rồi bấm sang ô **Lý do**. Xem xong bấm **Huỷ (Esc)**.

![Gõ trả 2 cái khi chỉ còn 1 cái trả được: phần mềm hạ xuống 1 và 150.000 đồng](evidence/20270102T091500Z-chinh/07-hoan-qua.png)

**Điều đúng phải xảy ra:** Ô số lượng tự hạ từ 2 xuống **1**, tiền trả chỉ 150.000. Phần mềm không hiện câu báo, nên luôn nhìn lại số lượng trước khi xác nhận. Chưa có phiếu hoàn thứ hai nào được tạo.

## Đến lượt bạn (7 phút)

Bán **3 cái** `SP-B` (50.000đ một cái), khách trả tiền mặt. Sau đó khách trả lại **2 cái** còn nguyên. Hộp đơn cũ còn mở thì bấm **Đóng** trước. Tự tính trước: trả khách bao nhiêu, kho `SP-B` từ 100 còn bao nhiêu, khách còn trả thêm được mấy cái? Làm trên phần mềm rồi so.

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
- Bạn kiểm đủ ba chỗ: tiền trả khách, hàng trong kho, tiền trong két.
- Bạn không trả quá số khách đã mua.

## Cần nhớ

- Nhận hàng rồi mới trả tiền, và xem hàng còn nguyên không. Bài này chỉ làm với hàng còn nguyên.
- Cửa hàng phải có quy định đổi trả rõ ràng: trong mấy ngày, hàng phải thế nào. Trên màn hoàn hàng có ghi hạn đổi trả của đơn.
- Bài này kiểm kho và két của quầy. Sổ kế toán phải xem riêng.

---

[← Bài trước: Khách nào mua gì, mua bao nhiêu?](../../B3-ban-hang/C03-khach-mua-gi/README.md) · [Mục lục](../../README.md) · [Bài sau →: Chốt ca: hôm nay tôi thực thu bao nhiêu?](../../B3-ban-hang/C05-chot-ca/README.md)

<sub>V3.B3.C04 · chạy trên Open Kiot bản [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
