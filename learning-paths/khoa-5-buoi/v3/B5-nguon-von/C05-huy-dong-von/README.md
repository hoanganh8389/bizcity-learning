<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ và gia tăng nguồn vốn › Bài 5

# Tôi có thể huy động vốn bằng cách nào?

Cửa hàng cần thêm 5 triệu để nhập hàng. Có người góp, có người cho vay, có khách còn nợ. Cách nào cũng giúp có thêm vốn để nhập hàng, nhưng không phải cách nào cũng có thêm tiền mặt, và nghĩa vụ đi kèm thì khác hẳn nhau.

**15 phút · Phiếu mẫu, số liệu giả**

## Sau bài này

**“Tôi hiểu khác nhau giữa vốn tự có, tiền thu hồi về và vốn huy động.”**

Bạn có bảng so sánh 5 cách và chọn ra 2 cách để tìm hiểu tiếp.

## Chuẩn bị

- Mở phiếu bằng Excel hoặc Google Trang tính. Các ô vàng đang trống.
- Mỗi cách đều thử với cùng một số: **5.000.000đ**. Ô không thay đổi thì gõ `0`, ô giảm thì gõ số âm. Máy bạn có thể hiện dấu phẩy thay dấu chấm, số vẫn đúng.
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Điền hai cách dùng vốn của chủ và người góp

Dòng **1. Giữ lại lợi nhuận**: tiền lãi đã nằm trong két, chỉ là không rút ra tiêu, nên không có gì thay đổi: cả 5 ô đều là `0`. Dòng **2. Chủ hoặc đối tác góp thêm**: **Tiền mặt** `5000000`, **Vốn của chủ** `5000000`, ba ô còn lại `0`.

![Phiếu sau khi điền cách giữ lại lợi nhuận và cách góp thêm vốn, cột Kiểm báo Khớp](evidence/20270102T092143Z-chinh/01-start.png)

**Bạn sẽ thấy:** Cột **Kiểm** của cách 1 và cách 2 đều báo **Khớp**. Các cách chưa làm tới báo **Chưa điền đủ**.

### 2. Điền hai cách phải trả lại

Dòng **3. Mua hàng, nhà cung cấp cho trả chậm**: **Hàng trong kho** `5000000`, **Mình nợ người khác** `5000000`, còn lại `0`. Dòng **4. Vay tiền**: **Tiền mặt** `5000000`, **Mình nợ người khác** `5000000`, còn lại `0`.

![Hai cách trả chậm và vay: cột Mình nợ người khác cùng tăng 5.000.000](evidence/20270102T092143Z-chinh/02-phai-tra.png)

**Bạn sẽ thấy:** Hai dòng đều **Khớp**. Cả hai cách đều làm khoản mình nợ tăng 5.000.000.

**Nếu chưa đúng:** Cột Kiểm báo **Lệch** nghĩa là tiền có mà chưa ghi nó đến từ đâu. Xem lại cột **Mình nợ người khác**.

### 3. Điền cách thu tiền khách nợ

Dòng **5. Thu tiền khách đang nợ**: **Tiền mặt** `5000000`, **Khách nợ mình** `-5000000`, còn lại `0`.

![Thu tiền khách nợ: tiền tăng 5.000.000, khách nợ giảm 5.000.000](evidence/20270102T092143Z-chinh/03-thu-no.png)

**Bạn sẽ thấy:** Dòng này báo **Khớp**. Tiền tăng mà không thêm nợ, cũng không thêm vốn: đây là tiền của mình quay về. Nhìn lại cả phiếu: cách 1 là vốn tự có, cách 5 là tiền thu hồi về. Cách 2, 3 và 4 là vốn huy động; riêng phần chủ tự góp vẫn là vốn tự có.

### 4. Chọn hai cách để tìm hiểu tiếp

Đọc cột **Phải hỏi trước**. Gõ `x` vào ô **Chọn** của đúng 2 cách hợp với cửa hàng bạn. Bài mẫu chọn cách 2 và cách 5.

![Phiếu hoàn chỉnh: đã chọn 2 cách để tìm hiểu tiếp](evidence/20270102T092143Z-chinh/04-result.png)

**Bạn sẽ thấy:** Ô kết quả báo **Đủ 2 cách để tìm hiểu tiếp**.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số cách làm tăng tiền mặt | 3 cách | 3 cách |
| Số cách làm tăng nợ | 2 cách | 2 cách |
| Số cách đã chọn | 2 cách | 2 cách |
| Kết quả của phiếu | Đủ 2 cách để tìm hiểu tiếp | Đủ 2 cách để tìm hiểu tiếp |

## Thử làm sai: vay mà quên ghi nợ

Ở dòng **4. Vay tiền**, đổi **Mình nợ người khác** thành `0`.

![Dòng vay báo Lệch khi quên ghi khoản nợ](evidence/20270102T092143Z-chinh/05-quen-ghi-no.png)

**Điều đúng phải xảy ra:** Dòng vay báo **Lệch** và ô kết quả nhắc còn dòng lệch. Tiền vay luôn đi cùng khoản phải trả. Đặt lại `5000000` để sửa.

## Đến lượt bạn (7 phút)

Thử một cách pha trộn: vay 3.000.000đ và chủ góp 2.000.000đ cùng lúc. Đoán trước: tiền tăng bao nhiêu, nợ tăng bao nhiêu, vốn tăng bao nhiêu? Rồi ở dòng **4. Vay tiền**, gõ số mới đè lên 5 ô vàng từ **Tiền mặt** đến **Vốn của chủ**. Đừng xóa cả dòng, vì sẽ mất công thức. Kiểm xong, gõ lại số của bước 2 cho dòng này.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Tiền mặt 5.000.000, mình nợ 3.000.000, vốn của chủ 2.000.000, hai ô còn lại 0. Dòng báo **Khớp**.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu đã điền, với 2 cách được chọn và câu hỏi phải hỏi cho mỗi cách. Bài cuối dùng lại phiếu này để lập kế hoạch 30 ngày.

## Khi nào được nói “tôi làm được”

- Cả 5 dòng báo Khớp.
- Bạn nói được bằng lời mình: vì sao tiền góp thêm và tiền vay không phải là doanh thu hay lãi.
- Mỗi cách được chọn có ít nhất một câu phải hỏi trước khi quyết định.

## Cần nhớ

- Bài này giúp bạn so sánh, không phải lời khuyên vay hay góp vốn. Trước khi ký, hãy hỏi người có chuyên môn về điều khoản và khả năng trả.

---

[← Bài trước: Quay vòng vốn nhanh hơn, tạo thêm lợi nhuận](../../B5-nguon-von/C04-quay-vong-von/README.md) · [Mục lục](../../README.md) · [Bài sau →: Kế hoạch tăng vốn 30 ngày của doanh nghiệp tôi](../../B5-nguon-von/C06-ke-hoach-30-ngay/README.md)

<sub>V3.B5.C05 · phiếu mẫu · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
