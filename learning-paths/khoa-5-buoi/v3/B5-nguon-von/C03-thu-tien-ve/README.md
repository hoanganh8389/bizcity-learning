<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ và gia tăng nguồn vốn › Bài 3

# Tăng tiền sẵn có mà chưa cần vay

Cần thêm tiền nhập hàng, nhiều người nghĩ ngay tới đi vay. Hãy xem sổ nợ trước: khách đang giữ 6 triệu của bạn. Bài này tìm khoản đã đến hạn và lên kế hoạch thu về.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết thu hồi vốn bị chiếm dụng để có dòng tiền.”**

Bạn có kế hoạch thu 4 triệu: tiền từ 13 lên 17 triệu, khách nợ từ 6 xuống 2 triệu, và một câu nhắc lịch sự.

## Chuẩn bị

- Mở bản thử Open Kế Toán và đăng nhập như ở bài [Mở phần mềm mang tên doanh nghiệp mình](../../B1-cong-nghe/C01-mo-phan-mem/README.md).
- Mở phiếu bằng Excel hoặc Google Trang tính.
- Phần mềm cho biết ai đang nợ. Việc thu 4 triệu là **kế hoạch trên phiếu**, chưa có đồng nào về két.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Mở danh sách khoản khách nợ quá hạn

Ở trang **Tổng quan**, nhìn khung **Hôm nay** bên phải. Bấm dòng **Khoản phải thu quá hạn**.

![Trang Tổng quan, khung Hôm nay có dòng Khoản phải thu quá hạn 6.000.000](evidence/20270102T095137Z-chinh/01-start.png)

**Bạn sẽ thấy:** Dòng này ghi 6.000.000. Bấm vào thì mở trang **Khoản công nợ và đối trừ**. Số đỏ 26.000.000 trên trang này gồm cả 20 triệu vốn chủ, bước 2 sẽ lọc ra phần khách nợ.

**Nếu chưa đúng:** Không thấy dòng này thì xem lại mã đơn vị lúc đăng nhập có đúng `demo` không, rồi tải lại trang.

### 2. Chỉ xem khoản người khác nợ mình

Ở ô **Bên**, chọn **Ghi Nợ**.

![Đơn BH0001 của Khách mẫu Bình, hạn 01/01/2027, còn lại 6.000.000](evidence/20270102T095137Z-chinh/02-khoan-no.png)

**Bạn sẽ thấy:** Còn đúng một dòng: đơn **BH0001** của **Khách mẫu Bình**, hạn 01/01/2027, **Còn lại** 6.000.000.

### 3. Xét khoản đó có được tính không

Sang phiếu, dòng 2. Gõ **Số tiền nợ** `6000000`, **Đã đến hạn** `có`, **Đang tranh chấp** `không`, **Dự định thu** `4000000`.

![Khoản đã đến hạn, không tranh chấp: được tính 4.000.000](evidence/20270102T095137Z-chinh/03-xet-khoan.png)

**Bạn sẽ thấy:** Ô **Được tính** tự ra 4.000.000, vì khoản này đã đến hạn và hai bên không cãi nhau về nó.

### 4. Xem tiền thay đổi ra sao

Gõ **Tiền mặt** `13000000` và **Hàng trong kho** `4000000` ở cột **Bây giờ**.

![Sau khi thu: tiền 17.000.000, khách nợ 2.000.000, cộng vẫn 23.000.000](evidence/20270102T095137Z-chinh/04-result.png)

**Bạn sẽ thấy:** Cột **Sau khi thu**: tiền 17.000.000, khách nợ 2.000.000. Dòng **Cộng** vẫn 23.000.000 và **Tăng thêm** là 0: tiền của mình quay về, không phải lãi mới.

### 5. Soạn câu nhắc lịch sự

Gõ **Gọi khách là** `anh Bình`, **Số đơn** `BH0001`, **Số tiền nhắc** `4 triệu`, **Hẹn trả** `thứ Sáu này`.

![Câu nhắc lịch sự đủ tên khách, số đơn, số tiền và ngày hẹn](evidence/20270102T095137Z-chinh/05-check.png)

**Bạn sẽ thấy:** Câu nhắc hiện đủ tên, số đơn, số tiền và ngày hẹn. Đọc to một lần, thấy dễ nghe thì giữ lại.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Khách đang nợ (đọc trên phần mềm) | 6.000.000đ | 6.000.000đ |
| Hạn trả của đơn BH0001 | 01/01/2027 | 01/01/2027 |
| Tiền được tính vào kế hoạch | 4.000.000đ | 4.000.000đ |
| Tiền sau khi thu | 17.000.000đ | 17.000.000đ |
| Khách còn nợ sau khi thu | 2.000.000đ | 2.000.000đ |
| Cộng sau khi thu | 23.000.000đ | 23.000.000đ |
| Tăng thêm (không có lãi mới) | 0đ | 0đ |

## Thử làm sai: tính cả khoản chưa đến hạn hoặc đang tranh chấp

Ở dòng 2, đổi **Đã đến hạn** thành `không`. Xem kết quả, rồi đổi lại `có` và thử **Đang tranh chấp** là `có`.

![Khoản chưa đến hạn: được tính 0, tiền vẫn 13.000.000](evidence/20270102T095137Z-chinh/06-chua-den-han.png)

**Điều đúng phải xảy ra:** Cả hai lần, **Được tính** về 0, tiền vẫn là 13.000.000 và phiếu không soạn câu nhắc nữa. Khoản chưa đến hạn hoặc còn cãi nhau thì không được hứa là sẽ có tiền.

## Đến lượt bạn (7 phút)

Một cửa hàng khác (số mẫu): tiền đang có 9.000.000, hàng 6.000.000. Dòng 2: khách nợ 5.000.000, đã đến hạn, không tranh chấp, dự định thu 3.000.000. Dòng 3: khách nợ 2.000.000, **chưa** đến hạn, không tranh chấp, dự định thu cả 2.000.000. Đoán trước: sau khi thu có bao nhiêu tiền, khách còn nợ bao nhiêu? Rồi điền vào phiếu.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Chỉ tính 3.000.000 của dòng 2. Tiền thành 12.000.000đ, khách còn nợ 4.000.000đ. Dòng Cộng vẫn 22.000.000đ.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu kế hoạch thu tiền và câu nhắc. Khi áp dụng thật, hãy tự kiểm lại với khách trước khi gửi.

## Khi nào được nói “tôi làm được”

- Khoản được chọn đọc từ phần mềm, đã đến hạn, không tranh chấp.
- Bạn giải thích được vì sao tiền tăng 4 triệu mà không có thêm lãi.
- Câu nhắc có tên, số đơn, số tiền và ngày hẹn, không có lời đe dọa.

## Cần nhớ

- 4 triệu là giả định để lập kế hoạch. Khi khách trả thật, tiền mới vào két và sổ mới đổi.
- Đừng gửi câu nhắc mẫu này cho ai: Khách mẫu Bình không có thật.

---

[← Bài trước: Vốn của tôi đang nằm ở đâu?](../../B5-nguon-von/C02-von-nam-o-dau/README.md) · [Mục lục](../../README.md) · [Bài sau →: Quay vòng vốn nhanh hơn, tạo thêm lợi nhuận](../../B5-nguon-von/C04-quay-vong-von/README.md)

<sub>V3.B5.C03 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
