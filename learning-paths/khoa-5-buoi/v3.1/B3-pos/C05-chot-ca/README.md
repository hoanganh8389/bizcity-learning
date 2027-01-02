<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › POS: Tối đa hóa doanh số › Bài 5

# Chốt ca để biết hôm nay bán được bao nhiêu

Tối kéo cửa, két có 800.000đ. Người đứng quầy bảo hôm nay bán được 350.000đ. Hai số chẳng giống nhau, mà cũng chưa ai làm sai. Bạn phải xem gì để biết tiền có đủ không?

**15 phút · Làm trên phần mềm thử**

## Sau bài này

**“Tôi chốt được một ca và biết hôm nay bán được bao nhiêu.”**

Bạn có một ca đã chốt: bán được 350.000đ, trong đó 300.000đ tiền mặt và 50.000đ chuyển khoản, két đếm đủ 800.000đ.

## Chuẩn bị

- Mở bản thử Open Kiot, màn **Bán hàng**, ô **Quầy** chọn **Quầy 1 (Q1)**.
- Bắt đầu bằng **ca mới**. Nút góc trên ghi **Chốt ca** nghĩa là ca trước còn mở: đếm tiền, chốt ca đó rồi bấm **Mở ca mới**.
- Hàng mẫu: **Sản phẩm A** (`SP-A`) giá 150.000đ, **Túi đựng mẫu B** (`SP-B`) giá 50.000đ. Tiền lẻ để sẵn trong két (số mẫu): 500.000đ.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).

## Làm theo từng bước

### 1. Mở ca, bán một đơn tiền mặt

Bấm **Mở ca**, gõ `500000` vào **Tiền đầu ca**, bấm **Mở ca** trong hộp. Đưa 2 cái `SP-A` vào giỏ, nhấn **F7**, ô **Khách đưa** gõ `300000`, bấm **Xác nhận (Enter)**.

![Đơn 300.000 đồng trả bằng tiền mặt đã chốt](evidence/20270102T141018Z-chinh/01-start.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** ghi **Tổng** 300.000. Bấm **Bán đơn mới (Enter)** để đóng.

### 2. Bán một đơn chuyển khoản

Đưa 1 cái `SP-B` vào giỏ rồi nhấn **F8**. Dòng **Chuyển khoản** đã được chọn sẵn 50.000. Bấm **Xác nhận (Enter)**, rồi bấm **Bán đơn mới (Enter)**.

![Hộp thanh toán: dòng Chuyển khoản được chọn với 50.000 đồng](evidence/20270102T141018Z-chinh/02-chuyen-khoan.png)

**Bạn sẽ thấy:** Dưới hộp có câu **Chỉ xác nhận khi tiền đã về**. Ở đây là tiền mẫu nên bạn cứ bấm. Ở cửa hàng thật, xem tài khoản ngân hàng trước đã.

### 3. Xem hôm nay bán được bao nhiêu

Lấy giấy tự tính trước: tổng hai đơn là bao nhiêu, két phải có bao nhiêu? Rồi bấm **Chốt ca** ở góc trên.

![Hộp chốt ca: doanh thu 350.000, tiền mặt 300.000, chuyển khoản 50.000, két phải có 800.000](evidence/20270102T141018Z-chinh/03-phai-co.png)

**Bạn sẽ thấy:** **Doanh thu** 350.000, gồm **Tiền mặt** 300.000 và **Chuyển khoản** 50.000. **Két phải có** 800.000, là 500.000 đầu ca cộng 300.000 tiền mặt. **Tiền mặt bán** và dòng **Tiền mặt** bên dưới là cùng một khoản. 50.000đ chuyển khoản nằm ở ngân hàng, không có trong két.

### 4. Đếm sót để xem phần mềm báo gì

Ở dòng mệnh giá 500.000, gõ `1` vào cột **Số tờ**. Khoan bấm chốt.

![Mới đếm 500.000 đồng: phần mềm báo thiếu 300.000](evidence/20270102T141018Z-chinh/04-dem-thieu.png)

**Bạn sẽ thấy:** Dòng báo **Thiếu 300.000**. Gặp cảnh này, đếm lại tiền và xem lại đơn trước khi chốt, đừng vội trách ai.

### 5. Đếm đủ rồi chốt

Gõ thêm `1` tờ 200.000 và `1` tờ 100.000. Khi thấy **Khớp két**, bấm **Chốt ca** ở cuối hộp.

![Ca đã chốt và khớp két](evidence/20270102T141018Z-chinh/05-result.png)

**Bạn sẽ thấy:** Hộp báo **Đã chốt ca** và **Khớp két**. Bạn có thể bấm **In phiếu chốt ca** để giữ lại.

### 6. So với danh sách đơn

Đóng hộp bằng nút **✕**. Bấm **Tổng quan**, chọn **Đơn hàng**.

![Danh sách đơn có hai đơn, tổng cộng 350.000 đồng](evidence/20270102T141018Z-chinh/06-check.png)

**Bạn sẽ thấy:** Dòng **Tổng cộng** ghi 2 đơn, 350.000, đúng bằng **Doanh thu** lúc chốt. Cột **Thanh toán** cho biết đơn nào tiền mặt, đơn nào chuyển khoản. Nếu trong ngày có ca khác, danh sách sẽ có thêm đơn của ca đó.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Ca này bán được | 350.000đ | 350.000đ |
| Trong đó tiền mặt | 300.000đ | 300.000đ |
| Trong đó chuyển khoản | 50.000đ | 50.000đ |
| Két phải có | 800.000đ | 800.000đ |
| Lệch khi mới đếm 500.000đ | -300.000đ | -300.000đ |
| Tiền đếm đủ | 800.000đ | 800.000đ |
| Lệch sau khi đếm đủ | 0đ | 0đ |
| Số đơn trong danh sách | 2 đơn | 2 đơn |
| Tổng tiền trong danh sách đơn | 350.000đ | 350.000đ |

## Thử làm sai: chốt ca khi chưa đếm tiền

Mở ca tiếp theo với `500000`, bán 2 cái `SP-A` trả tiền mặt rồi mở hộp **Chốt ca**. Để trống hết cột **Số tờ** và bấm **Chốt ca**.

![Bấm Chốt ca khi chưa đếm tiền: phần mềm báo phải đếm trước](evidence/20270102T141018Z-chinh/07-chua-dem.png)

**Điều đúng phải xảy ra:** Phần mềm báo phải đếm tiền trước, ca vẫn mở. Bạn không thể chốt cho xong chuyện mà không đếm.

## Đến lượt bạn (7 phút)

Đếm đủ và chốt ca vừa thử, rồi bấm **Mở ca mới** với tiền đầu ca **200.000đ**. Bán hai đơn:

1. 1 cái `SP-A` và 1 cái `SP-B`, khách trả tiền mặt vừa đủ.
2. 1 cái `SP-A`, khách chuyển khoản.

Mở hộp **Chốt ca**. Giả sử bạn đếm được **350.000đ**: 1 tờ 200.000, 1 tờ 100.000, 1 tờ 50.000. Ca này bán được bao nhiêu, két phải có bao nhiêu, đang thiếu hay thừa? Tính ra giấy trước rồi mới nhìn màn hình.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Bán được 200.000 + 150.000 = **350.000đ**. Két phải có 200.000 đầu ca + 200.000 tiền mặt = **400.000đ**. Đếm được 350.000đ nên **thiếu 50.000đ**. Số đếm được trùng với doanh thu chỉ là tình cờ, két vẫn thiếu.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu chốt ca và ảnh danh sách đơn. Ca nào lệch, ghi lại lệch bao nhiêu và vì sao.

## Khi nào được nói “tôi làm được”

- Bạn tự tính được doanh thu và số tiền két phải có trước khi mở hộp chốt ca.
- Bạn giải thích được vì sao tiền chuyển khoản không nằm trong két.
- Ca đã chốt và khớp két.

## Cần nhớ

- Doanh thu chưa phải tiền lãi: chưa trừ tiền mua hàng và các khoản chi.
- Chốt ca là kiểm tiền ở quầy. Sổ kế toán của cửa hàng vẫn phải làm riêng.
- Đơn và tiền trong bài là số mẫu.

---

[← Bài trước: Không thất thoát tiền khi đổi trả](../../B3-pos/C04-khong-that-thoat-khi-doi-tra/README.md) · [Mục lục](../../README.md) · [Bài sau →: Một đơn hàng đi từ quầy tới sổ sách thế nào?](../../B4-ke-toan/C01-don-hang-tu-quay-toi-so/README.md)

<sub>V3.1.B3.C05 · chạy trên Open Kiot bản [60d4842c](https://github.com/hoanganh8389/open-kiot/tree/60d4842cf72cab2302deb26784cb4e38c6c237d5) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
