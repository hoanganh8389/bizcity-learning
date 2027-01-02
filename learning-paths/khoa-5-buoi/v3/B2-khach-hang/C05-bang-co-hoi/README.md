<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ khách hàng › Bài 5

# Nhìn được cơ hội bán hàng mỗi ngày

Mỗi tối, bạn muốn nhìn một bảng mà biết ngay: ai đang hỏi, ai đã mua, ai mình còn nợ một việc. Sáng mai làm gì trước cũng nằm luôn ở đó.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi nhìn thấy cơ hội không bị bỏ sót.”**

Bạn có bảng 3 khách: 1 đang hỏi, 1 đã mua, 1 cần chăm, kèm đúng 1 việc ưu tiên cho ngày mai.

## Chuẩn bị

- Mở bản thử Open Cake. Góc trên bên trái màn hình ghi **Open CRM**, vậy là đúng chỗ.
- Anh Khoa và chị Hương có trên phần mềm. Chị An đã mua, chỉ có trên phiếu.
- Cách xếp: **Đang hỏi** là khách vừa hỏi hàng. **Cần chăm** là khách mình đã hứa mà chưa làm. **Đã mua** là có hóa đơn. Mỗi khách chỉ đứng ở một cột: khách đã mua mà shop còn nợ một việc thì xếp vào **Cần chăm**.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Tạo hai nhãn

Ở cột biểu tượng bên trái, bấm **Cài đặt** (bánh răng), kéo xuống mục **Danh mục nhỏ**, rồi bấm ô **Nhãn**. Bấm **Thêm**, gõ **Tên nhãn** `Đang hỏi`, **Màu** chọn **pri** (xanh dương), bấm **Lưu**. Thêm nhãn thứ hai `Cần chăm`, màu **warn** (cam).

![Danh mục Nhãn có hai nhãn Đang hỏi và Cần chăm](evidence/20270102T090557Z-chinh/01-start.png)

**Bạn sẽ thấy:** Danh sách có 2 dòng: **Đang hỏi** và **Cần chăm**.

**Nếu chưa đúng:** Nhãn nào đã có từ bài trước thì không cần tạo lại.

### 2. Đọc tin rồi gắn nhãn

Bấm **Hộp thư** (bong bóng chat).

- Chị **Nguyễn Thu Hương** hỏi “Còn size M không shop?”: bấm vào tin đó, bấm nhãn **Đang hỏi**.
- **Anh Khoa - sỉ HN**: shop đã hứa gửi bảng giá, anh nhắn “Ok em, gửi luôn nhé” mà chưa ai gửi. Bấm nhãn **Cần chăm**.

![Hộp thư: Anh Khoa mang nhãn Cần chăm, Nguyễn Thu Hương mang nhãn Đang hỏi](evidence/20270102T090557Z-chinh/02-gan-nhan.png)

**Bạn sẽ thấy:** Mỗi khách có một nhãn ngay dưới tên trong danh sách.

**Nếu chưa đúng:** Trước đó khách đã mang nhãn khác thì bấm nhãn cũ một lần để gỡ.

### 3. Đếm trên phần mềm

Bấm **Danh bạ** (tấm thẻ). Bấm nhãn **Đang hỏi** ở hàng trên, đọc số liên hệ. Rồi bấm **Cần chăm**.

![Danh bạ lọc nhãn Cần chăm còn 1 liên hệ là Anh Khoa](evidence/20270102T090557Z-chinh/03-loc-nhan.png)

**Bạn sẽ thấy:** Mỗi lần bấm đều còn **1 liên hệ**: chị Hương đang hỏi, anh Khoa cần chăm.

### 4. Xếp ba khách lên bảng

Mở phiếu. Hai cột **Đang ở cột** và **Việc tiếp theo** gõ: anh Khoa `Cần chăm`, `Gửi bảng giá 20 bộ`. Chị Hương `Đang hỏi`, `Xem kho size M`. Chị An `Đã mua`, `Hỏi thăm sau 3 ngày`.

![Bảng cơ hội: mỗi khách đứng ở một cột và có việc tiếp theo](evidence/20270102T090557Z-chinh/04-xep-cot.png)

**Bạn sẽ thấy:** Cả 3 dòng báo **Đủ**. Phiếu đếm 1 đang hỏi, 1 đã mua, 1 cần chăm. Ô kết quả còn nhắc chọn 1 việc ưu tiên, bước 5 sẽ làm.

### 5. Chọn một việc cho sáng mai

Gõ `x` vào cột **Ưu tiên** của **đúng một** khách. Bài mẫu chọn anh Khoa vì shop đã hứa với anh.

![Bảng đủ 3 khách, việc ưu tiên ngày mai là gửi bảng giá cho Anh Khoa](evidence/20270102T090557Z-chinh/05-result.png)

**Bạn sẽ thấy:** Ô kết quả báo **Đủ 3 khách, 1 việc ưu tiên**.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Khách mang nhãn Đang hỏi trên phần mềm | 1 khách | 1 khách |
| Khách mang nhãn Cần chăm trên phần mềm | 1 khách | 1 khách |
| Đang hỏi trên bảng | 1 khách | 1 khách |
| Đã mua trên bảng | 1 khách | 1 khách |
| Cần chăm trên bảng | 1 khách | 1 khách |
| Việc ưu tiên ngày mai | 1 việc | 1 việc |
| Kết quả của phiếu | Đủ 3 khách, 1 việc ưu tiên | Đủ 3 khách, 1 việc ưu tiên |

## Thử làm sai: việc nào cũng ưu tiên

Gõ `x` cho cả 3 khách.

![Đánh dấu x cho cả ba khách, phiếu nhắc chỉ chọn 1 việc ưu tiên](evidence/20270102T090557Z-chinh/06-viec-nao-cung-gap.png)

**Điều đúng phải xảy ra:** Phiếu nhắc **Chỉ chọn đúng 1 việc ưu tiên**. Việc nào cũng gấp thì sáng mai không biết bắt đầu từ đâu. Xóa bớt, chỉ giữ một dấu `x`.

## Đến lượt bạn (7 phút)

Sang chiều hôm sau: anh Khoa đã nhận bảng giá và chốt mua. Chị Hương cũng mua váy size M. Còn chị An nhắn váy bị tuột chỉ, shop hứa sửa mà chưa làm.

Trên phần mềm, tạo thêm nhãn `Đã mua` (màu **ok**, xanh lá), gỡ nhãn cũ rồi gắn lại cho anh Khoa và chị Hương. Trên phiếu, xếp lại 3 khách, sửa **Chuyện đang có** và **Việc tiếp theo** của từng người rồi chọn lại việc ưu tiên. Đoán trước: mỗi cột còn mấy khách?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Phần mềm: lọc **Đã mua** ra **2 liên hệ**. Lọc **Đang hỏi** hoặc **Cần chăm** thì không còn ai.

Phiếu: Đang hỏi **0**, Đã mua **2**, Cần chăm **1**. Việc ưu tiên: sửa váy cho chị An.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Bảng cơ hội. Mỗi tối dành vài phút xếp lại cột và chọn một việc cho sáng mai.

## Khi nào được nói “tôi làm được”

- Khách nào cũng đứng ở đúng một cột và có việc tiếp theo.
- Chỉ có một việc ưu tiên, và bạn nói được vì sao chọn nó.
- Số khách trên bảng đếm ra đúng bằng số người thật sự có.

## Cần nhớ

- Bảng này đếm khách, không đoán doanh thu. Đang hỏi chưa phải là đã bán.
- Nhãn trên phần mềm và bảng trên phiếu là hai nơi riêng. Đổi một bên thì nhớ đổi bên kia.

---

[← Bài trước: Chăm đúng khách, đúng thời điểm](../../B2-khach-hang/C04-cham-dung-khach/README.md) · [Mục lục](../../README.md) · [Bài sau →: Bán đơn hàng đầu tiên](../../B3-ban-hang/C01-ban-don-dau-tien/README.md)

<sub>V3.B2.C05 · chạy trên Open Cake bản [d0a34f13](https://github.com/hoanganh8389/open-cake/tree/d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
