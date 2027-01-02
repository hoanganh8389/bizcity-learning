<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ doanh số › Bài 5

# Chốt ca: hôm nay tôi thực thu bao nhiêu?

Cuối buổi mở két ra đếm, số tiền có đúng như đã bán không? Bài này mở một ca, bán một đơn, đếm tiền và chốt ca. Bạn sẽ thử cả lúc đếm thiếu để biết phần mềm báo thế nào.

**15 phút · Làm trên phần mềm thử**

## Sau bài này

**“Tôi kiểm được tiền của một ca bán.”**

Bạn có một ca đã chốt: két phải có 800.000đ, đếm được 800.000đ, và danh sách đơn để đối chiếu.

## Chuẩn bị

- Mở bản thử Open Kiot, màn **Bán hàng**, ô **Quầy** chọn **Quầy 1 (Q1)**.
- Bắt đầu bằng **ca mới**. Nút góc trên ghi **Chốt ca** nghĩa là ca trước còn mở: đếm tiền, chốt ca đó rồi bấm **Mở ca mới**.
- Tiền lẻ để sẵn trong két (số mẫu): 500.000đ.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).

## Làm theo từng bước

### 1. Mở ca, khai tiền có sẵn

Bấm **Mở ca**, gõ `500000` vào **Tiền đầu ca**, rồi bấm **Mở ca** trong hộp.

![Hộp mở ca với tiền đầu ca 500.000 đồng](evidence/20270102T090532Z-chinh/01-start.png)

**Bạn sẽ thấy:** Ô **Tiền đầu ca** ghi 500.000. Đây là tiền lẻ để thối cho khách, không phải tiền bán được.

### 2. Bán một đơn tiền mặt

Đưa 2 cái `SP-A` vào giỏ. Nhấn **F7**, ô **Khách đưa** gõ `300000`, bấm **Xác nhận (Enter)**.

![Đơn 300.000 đồng trả bằng tiền mặt đã chốt](evidence/20270102T090532Z-chinh/02-ban-hang.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** ghi **Tổng** 300.000. Bấm **Bán đơn mới (Enter)** để đóng.

### 3. Xem két phải có bao nhiêu

Tự tính trước: tiền đầu ca cộng tiền mặt bán được. Rồi bấm **Chốt ca** ở góc trên.

![Hộp chốt ca: tiền đầu ca 500.000, tiền mặt bán 300.000, két phải có 800.000](evidence/20270102T090532Z-chinh/03-phai-co.png)

**Bạn sẽ thấy:** **Két phải có** là 800.000, gồm 500.000 đầu ca và 300.000 tiền mặt bán. Vậy ca này thực thu 300.000đ tiền mặt; 800.000đ là tiền nằm trong két, gồm cả tiền bạn để sẵn.

### 4. Đếm sót để xem phần mềm báo gì

Ở dòng mệnh giá 500.000, gõ `1` vào cột **Số tờ**. Khoan bấm chốt.

![Mới đếm 500.000 đồng: phần mềm báo thiếu 300.000](evidence/20270102T090532Z-chinh/04-dem-thieu.png)

**Bạn sẽ thấy:** Dòng báo **Thiếu 300.000**. Gặp cảnh này, hãy đếm lại và xem lại đơn trước khi chốt.

### 5. Đếm đủ rồi chốt

Gõ thêm `1` tờ 200.000 và `1` tờ 100.000. Khi thấy **Khớp két**, bấm **Chốt ca** ở cuối hộp.

![Ca đã chốt, khớp két với 800.000 đồng](evidence/20270102T090532Z-chinh/05-result.png)

**Bạn sẽ thấy:** Hộp báo **Đã chốt ca** và **Khớp két**. Bạn có thể bấm **In phiếu chốt ca** để giữ lại.

### 6. So với danh sách đơn

Đóng hộp bằng nút **✕**. Bấm **Tổng quan**, chọn **Đơn hàng**.

![Danh sách đơn có đúng một đơn 300.000 đồng của ca vừa chốt](evidence/20270102T090532Z-chinh/06-check.png)

**Bạn sẽ thấy:** Có đơn 300.000đ vừa bán, trả bằng tiền mặt. Nếu trong ngày có ca khác, danh sách sẽ có thêm đơn của ca đó.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Két phải có | 800.000đ | 800.000đ |
| Lệch khi mới đếm 500.000đ | -300.000đ | -300.000đ |
| Tiền đếm đủ | 800.000đ | 800.000đ |
| Lệch sau khi đếm đủ | 0đ | 0đ |
| Số đơn của ca | 1 đơn | 1 đơn |
| Tổng tiền đơn | 300.000đ | 300.000đ |

## Thử làm sai: chốt ca khi chưa đếm tiền

Mở ca tiếp theo với `500000`, bán 2 cái `SP-A` rồi mở hộp **Chốt ca**. Để trống hết cột **Số tờ** và bấm **Chốt ca**.

![Bấm Chốt ca khi chưa đếm tiền: phần mềm báo phải đếm trước](evidence/20270102T090532Z-chinh/07-chua-dem.png)

**Điều đúng phải xảy ra:** Phần mềm báo phải đếm tiền trước, ca vẫn mở. Bạn không thể chốt cho xong chuyện mà không đếm.

## Đến lượt bạn (7 phút)

Đếm đủ và chốt ca vừa thử, rồi bấm **Mở ca mới** với tiền đầu ca **200.000đ**. Bán một đơn gồm **1 cái** `SP-A` và **1 cái** `SP-B` (50.000đ), khách trả tiền mặt vừa đủ. Giả sử bạn đếm được **350.000đ**: 1 tờ 200.000, 1 tờ 100.000, 1 tờ 50.000. Két phải có bao nhiêu, đang thiếu hay thừa bao nhiêu?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Két phải có 400.000đ. Đếm được 350.000đ là thiếu 50.000đ.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu chốt ca và ảnh danh sách đơn. Ca nào lệch, ghi lại lệch bao nhiêu và vì sao.

## Khi nào được nói “tôi làm được”

- Bạn tự tính được số tiền két phải có trước khi mở hộp chốt ca.
- Bạn giải thích được vì sao lệch 300.000đ ở lần đếm đầu.
- Ca đã chốt và khớp két.

## Cần nhớ

- Tiền trong két của một ca không phải doanh thu hay tiền lãi của cả cửa hàng. Nó còn lẫn tiền đầu ca, và chưa tính đơn chuyển khoản hay các quầy khác.
- Tiền trong bài là số mẫu.

---

[← Bài trước: Khi khách đổi trả, số hàng và tiền phải đúng](../../B3-ban-hang/C04-doi-tra/README.md) · [Mục lục](../../README.md) · [Bài sau →: Làm sao khách cũ quay lại?](../../B4-tang-truong/C01-khach-cu-quay-lai/README.md)

<sub>V3.B3.C05 · chạy trên Open Kiot bản [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
