<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ và gia tăng nguồn vốn › Bài 2

# Vốn của tôi đang nằm ở đâu?

Chủ An Việt bỏ vào 20 triệu, giờ trong két còn 13 triệu. Phần còn lại đi đâu? Nó không mất: nó đang nằm trên kệ hàng và trong sổ nợ của khách. Hai chỗ đó cộng lại 10 triệu, vì có thêm 3 triệu lãi gộp.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết vốn đang ở đâu.”**

Bạn có bản đồ vốn: tiền 13 triệu, hàng 4 triệu, khách nợ 6 triệu, mình nợ 0đ.

## Chuẩn bị

- Mở bản thử Open Kế Toán và đăng nhập như ở bài [Mở phần mềm mang tên doanh nghiệp mình](../../B1-cong-nghe/C01-mo-phan-mem/README.md).
- Bấm nút vàng trên cùng, chọn **An Việt - Cửa hàng 1**.
- Mở phiếu bằng Excel hoặc Google Trang tính, để sẵn bên cạnh.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Tìm phần vốn là tiền mặt

Bấm **Báo cáo**, gõ `sổ quỹ`, bấm **Sổ quỹ tiền mặt**. Gõ `01/01/2027` vào ô ngày đầu, `31/01/2027` vào ô ngày cuối, rồi bấm **Tìm kiếm**.

![Sổ quỹ tiền mặt tháng 01/2027: tồn đầu kỳ 20.000.000, tồn cuối kỳ 13.000.000](evidence/20270102T095019Z-chinh/01-start.png)

**Bạn sẽ thấy:** Dòng **Số tồn cuối kỳ** là 13.000.000. Dòng **Số tồn đầu kỳ** 20.000.000 là tiền chủ bỏ vào lúc đầu. Ghi cả hai số.

**Nếu chưa đúng:** Số tồn cuối kỳ khác 13.000.000 thì kiểm lại hai ô ngày.

### 2. Tìm phần vốn nằm trong kho

Bấm **Báo cáo**, gõ `tổng hợp tồn kho`, bấm **Tổng hợp tồn kho**. Giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải, tới cột **Cuối kỳ**.

![Tổng hợp tồn kho: Sản phẩm A giá trị cuối kỳ 4.000.000](evidence/20270102T095019Z-chinh/02-ton-kho.png)

**Bạn sẽ thấy:** Dòng **Sản phẩm A**, cột **Cuối kỳ**, ô **Giá trị**: 4.000.000.

### 3. Tìm phần vốn khách đang giữ

Bấm **Báo cáo**, gõ `công nợ phải thu`, bấm **Tổng hợp công nợ phải thu khách hàng**. Giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải, tới cột **Số dư cuối kỳ**.

![Khách mẫu Bình còn nợ 6.000.000 cuối kỳ](evidence/20270102T095019Z-chinh/03-khach-no.png)

**Bạn sẽ thấy:** Dòng **Khách mẫu Bình**, cột **Số dư cuối kỳ**, ô **Nợ**: 6.000.000.

### 4. Xem mình có đang nợ ai không

Bấm **Báo cáo**, gõ `công nợ phải trả`, bấm **Tổng hợp công nợ phải trả nhà cung cấp**. Giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải, tới cột **Số dư cuối kỳ**.

![Nhà cung cấp mẫu: mua 10.000.000, đã trả 10.000.000, số dư cuối kỳ để trống](evidence/20270102T095019Z-chinh/04-minh-no.png)

**Bạn sẽ thấy:** Dòng **Nhà cung cấp mẫu** có mua 10.000.000 và đã trả 10.000.000. Hai ô **Số dư cuối kỳ** để trống, nghĩa là không còn nợ: 0đ.

### 5. Ghép bốn số thành bản đồ vốn

Sang phiếu. Gõ **Tiền mặt** `13000000`, **Hàng trong kho** `4000000`, **Khách còn nợ mình** `6000000`, **Mình nợ người khác** `0`.

![Bản đồ vốn: tiền 13, hàng 4, khách nợ 6, cộng 23 triệu; vốn đang quay vòng 10 triệu](evidence/20270102T095019Z-chinh/05-result.png)

**Bạn sẽ thấy:** **Cộng tiền, hàng và khách nợ** ra 23.000.000. **Vốn đang quay vòng** (hàng cộng khách nợ, trừ mình nợ) ra 10.000.000. Ô **Kiểm** còn ghi **Chưa điền đủ**, bước sau sẽ điền.

### 6. Kiểm xem có sót chỗ nào

Gõ tiếp **Tiền chủ bỏ vào lúc đầu** `20000000` và **Lãi gộp** `3000000` (số ở bài trước).

![Ô Kiểm báo Khớp khi so với tiền chủ bỏ vào và lãi gộp](evidence/20270102T095019Z-chinh/06-check.png)

**Bạn sẽ thấy:** Ô **Kiểm** báo **Khớp**: bỏ vào 20 triệu, lãi gộp 3 triệu, vừa đúng 23 triệu đang nằm ở ba chỗ.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Tiền mặt | 13.000.000đ | 13.000.000đ |
| Hàng trong kho | 4.000.000đ | 4.000.000đ |
| Khách còn nợ mình | 6.000.000đ | 6.000.000đ |
| Mình nợ người khác | 0đ | 0đ |
| Cộng tiền, hàng và khách nợ | 23.000.000đ | 23.000.000đ |
| Vốn đang quay vòng | 10.000.000đ | 10.000.000đ |
| Ô Kiểm | Khớp | Khớp |

## Thử làm sai: quên tiền khách đang nợ

Trên phiếu, đổi **Khách còn nợ mình** thành `0`.

![Quên tiền khách nợ: tổng còn 17.000.000, ô Kiểm báo Lệch](evidence/20270102T095019Z-chinh/07-quen-khach-no.png)

**Điều đúng phải xảy ra:** Tổng tụt còn 17.000.000 và ô **Kiểm** báo **Lệch**. Nhiều chủ quán chỉ đếm tiền và hàng nên tưởng mình hụt vốn. Gõ lại `6000000` để sửa.

## Đến lượt bạn (7 phút)

Một cửa hàng khác (số mẫu): tiền 8.000.000, hàng 7.000.000, khách nợ 3.000.000, mình nợ nhà cung cấp 2.000.000. Chủ bỏ vào 15.000.000, lãi gộp 1.000.000. Tính nhẩm hai số trước: cộng lại bao nhiêu, vốn đang quay vòng bao nhiêu? Rồi điền vào phiếu để kiểm.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Cộng lại 18.000.000đ. Vốn đang quay vòng 7 + 3 − 2 = 8.000.000đ. Ô Kiểm báo **Khớp**, vì 18 triệu trừ 2 triệu mình nợ bằng 15 triệu cộng 1 triệu.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu bản đồ vốn đã điền. Hai bài sau tìm cách lấy tiền về từ hai chỗ: khách nợ và hàng trong kho.

## Khi nào được nói “tôi làm được”

- Bốn số đều đọc từ báo cáo, cùng tháng 01/2027, cùng một cửa hàng.
- Ô Kiểm báo Khớp.
- Bạn chỉ được chỗ nào đang giữ nhiều vốn nhất sau tiền mặt: tiền khách nợ.

## Cần nhớ

- 10 triệu là phần vốn đang quay trong hàng và nợ, không phải toàn bộ vốn của chủ.
- Bản đồ này giản lược: chưa tính máy móc, tiền ngân hàng, thuế và các khoản chi khác. Cửa hàng thật có những khoản đó thì ô Kiểm sẽ lệch cho tới khi bạn tính đủ.

---

[← Bài trước: Tôi bán được bao nhiêu và thật sự còn bao nhiêu tiền?](../../B5-nguon-von/C01-ban-va-con-tien/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tăng tiền sẵn có mà chưa cần vay](../../B5-nguon-von/C03-thu-tien-ve/README.md)

<sub>V3.B5.C02 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
