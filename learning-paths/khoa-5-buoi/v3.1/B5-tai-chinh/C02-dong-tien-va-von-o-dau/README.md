<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Tăng sức mạnh tài chính › Bài 2

# Dòng tiền và vốn của tôi đang nằm ở đâu?

Bạn bỏ vào cửa hàng 20 triệu. Cuối tháng mở két đếm được 13 triệu, trong khi hàng vẫn bán đều. Có phải đang lỗ 7 triệu? Khoan kết luận: có khi tiền chỉ đổi chỗ, đang nằm trên kệ hàng và trong sổ nợ của khách.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết tiền đã đi đâu và vốn đang nằm ở đâu.”**

Bạn có một phiếu gồm hai phần: bảng tiền vào, tiền ra của tháng, và bản đồ vốn với tiền 13 triệu, hàng 4 triệu, khách nợ 6 triệu, mình nợ 0đ.

## Chuẩn bị

- Mở bản thử Open Kế Toán, đăng nhập bằng thông tin lớp học mà người phụ trách lớp đưa cho bạn: **đơn vị**, **email** và **mật khẩu**.
- Bấm nút vàng **Chọn chi nhánh** ở trên cùng, chọn **An Việt - Cửa hàng 1**. Nút đổi thành **AV01** là đúng.
- Bấm **Thu gọn** ở cuối cột bên trái cho bảng rộng ra, khỏi phải kéo ngang.
- Mở phiếu bằng Excel hoặc Google Trang tính, để sẵn bên cạnh. Số từ phần mềm sang phiếu là bạn tự gõ tay.
- Học ngay sau bài [Bán nhiều nhưng thực sự lãi bao nhiêu?](../../B4-ke-toan/C02-thuc-su-lai-bao-nhieu/README.md) thì nhắc người phụ trách lớp gỡ ba khoản chi mẫu của bài đó ra trước.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Xem tiền vào, tiền ra trong tháng

Bấm **Báo cáo** ở trên cùng, bấm vào ô **Tìm báo cáo theo tên hoặc mã**, gõ `sổ quỹ`, bấm **Sổ quỹ tiền mặt**. Bấm nhanh ba lần vào ô ngày đầu cho ngày cũ bôi đen hết rồi gõ `01/01/2027`. Làm vậy với ô ngày cuối, gõ `31/01/2027`. Rồi bấm **Tìm kiếm**.

![Sổ quỹ tiền mặt tháng 01/2027: đầu kỳ 20.000.000, thu 3.000.000, chi 10.000.000, cuối kỳ 13.000.000](evidence/20270102T144233Z-chinh/01-start.png)

**Bạn sẽ thấy:** Bốn số cần ghi. **Số tồn đầu kỳ** 20.000.000 là tiền chủ góp. Dưới nhóm **Số tiền**, cột **Thu** có 3.000.000 khách trả, cột **Chi** có 10.000.000 trả nhà cung cấp. **Số tồn cuối kỳ** 13.000.000 là tiền đang có.

**Nếu chưa đúng:** Ra 11.000.000 là ba khoản chi mẫu của bài tính lãi còn nằm trong máy, nhờ người phụ trách gỡ ra. Ra số khác thì kiểm lại hai ô ngày.

### 2. Tìm phần vốn nằm trong kho

Bấm **Báo cáo**, gõ `tổng hợp tồn kho` vào ô tìm, bấm **Tổng hợp tồn kho**. Kiểm hai ô ngày vẫn là 01/01/2027 và 31/01/2027. Bấm nút **Cột** ở góc phải bảng, bỏ dấu ở bốn dòng có chữ **chuyển kho**, rồi bấm **Cột** lần nữa để đóng.

![Tổng hợp tồn kho: Sản phẩm A còn 40 cái, giá trị cuối kỳ 4.000.000](evidence/20270102T144233Z-chinh/02-ton-kho.png)

**Bạn sẽ thấy:** Dòng **Sản phẩm A**, cột **Cuối kỳ**: còn 40 cái, giá trị 4.000.000.

**Nếu chưa đúng:** Màn hình nhỏ nên vẫn chưa thấy cột cần đọc thì giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải.

### 3. Tìm phần vốn khách đang giữ

Bấm **Báo cáo**, gõ `công nợ phải thu` vào ô tìm, bấm **Tổng hợp công nợ phải thu khách hàng**. Hai ô ngày vẫn là cả tháng 01. Nhìn cột **Số dư cuối kỳ**.

![Khách mẫu Bình còn nợ 6.000.000 cuối kỳ](evidence/20270102T144233Z-chinh/03-khach-no.png)

**Bạn sẽ thấy:** Dòng **Khách mẫu Bình**, cột **Số dư cuối kỳ**, ô **Nợ**: 6.000.000. Ở báo cáo này, **Nợ** là khách còn nợ bạn.

**Nếu chưa đúng:** Màn hình nhỏ nên vẫn chưa thấy cột cần đọc thì giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải.

### 4. Xem mình có đang nợ ai không

Bấm **Báo cáo**, gõ `công nợ phải trả` vào ô tìm, bấm **Tổng hợp công nợ phải trả nhà cung cấp**. Hai ô ngày vẫn là cả tháng 01. Nhìn cột **Số dư cuối kỳ**.

![Nhà cung cấp mẫu: mua 10.000.000, đã trả 10.000.000, số dư cuối kỳ để trống](evidence/20270102T144233Z-chinh/04-minh-no.png)

**Bạn sẽ thấy:** Dòng **Nhà cung cấp mẫu** có 10.000.000 ở **Phát sinh Có** là tiền hàng đã mua, và 10.000.000 ở **Phát sinh Nợ** là tiền đã trả. Hai ô **Số dư cuối kỳ** để trống, nghĩa là không còn nợ: 0đ.

**Nếu chưa đúng:** Màn hình nhỏ nên vẫn chưa thấy cột cần đọc thì giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải.

### 5. Lập bảng tiền vào, tiền ra

Sang phiếu, phần **Dòng tiền trong tháng**. Gõ **Có sẵn đầu tháng** `20000000`, **Tiền vào** `3000000`, **Tiền ra** `10000000`, **Số tồn cuối kỳ trên sổ quỹ** `13000000`.

![Bảng dòng tiền: có sẵn 20 triệu, vào 3 triệu, ra 10 triệu, còn 13 triệu, ô Kiểm dòng tiền báo Khớp](evidence/20270102T144233Z-chinh/05-dong-tien.png)

**Bạn sẽ thấy:** **Tiền mặt còn lại** ra 13.000.000 và ô **Kiểm dòng tiền** báo **Khớp**. Trong tháng tiền ra nhiều hơn tiền vào 7.000.000đ, nhưng đó là tiền đi mua hàng, chưa nói lên lãi hay lỗ.

### 6. Ghép thành bản đồ vốn

Lấy nốt số lãi: quay lại phần mềm, bấm **Báo cáo**, gõ `lãi gộp` vào ô tìm, bấm **Lãi gộp theo mặt hàng**. Kiểm hai ô ngày là 01/01/2027 và 31/01/2027, rồi đọc ô **Lãi gộp**: 3.000.000.

Sang phiếu, gõ tiếp **Hàng trong kho** `4000000`, **Khách còn nợ mình** `6000000`, **Mình nợ người khác** `0`, **Lãi của tháng** `3000000`.

Dữ liệu của bài này chưa ghi khoản chi nào nên lãi của tháng đúng bằng lãi gộp. Ở cửa hàng của bạn, lấy lãi gộp trừ hết các khoản chi rồi mới điền.

![Bản đồ vốn: tiền 13 triệu, hàng 4 triệu, khách nợ 6 triệu, mình nợ 0đ; ô Kiểm bản đồ báo Khớp](evidence/20270102T144233Z-chinh/06-check.png)

**Bạn sẽ thấy:** **Cộng ba chỗ** ra 23.000.000, trong đó chỉ 13.000.000 là tiền mặt. **Vốn đang quay vòng** = hàng + khách nợ − mình nợ = 10.000.000. Ô **Kiểm bản đồ** báo **Khớp**: chủ góp 20 triệu, thêm 3 triệu lãi của tháng, vừa đúng 23 triệu.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Có sẵn đầu tháng (tiền chủ góp) | 20.000.000đ | 20.000.000đ |
| Tiền vào: khách trả | 3.000.000đ | 3.000.000đ |
| Tiền ra: trả nhà cung cấp | 10.000.000đ | 10.000.000đ |
| Tiền mặt còn lại | 13.000.000đ | 13.000.000đ |
| Ô Kiểm dòng tiền | Khớp | Khớp |
| Hàng trong kho | 4.000.000đ | 4.000.000đ |
| Khách còn nợ mình | 6.000.000đ | 6.000.000đ |
| Mình nợ người khác | 0đ | 0đ |
| Cộng ba chỗ: tiền, hàng, khách nợ | 23.000.000đ | 23.000.000đ |
| Vốn đang quay vòng | 10.000.000đ | 10.000.000đ |
| Ô Kiểm bản đồ | Khớp | Khớp |

## Thử làm sai: quên tiền khách đang nợ

Trên phiếu, đổi **Khách còn nợ mình** thành `0`.

![Quên tiền khách nợ: cộng ba chỗ còn 17.000.000, ô Kiểm bản đồ báo Lệch](evidence/20270102T144233Z-chinh/07-quen-khach-no.png)

**Điều đúng phải xảy ra:** **Cộng ba chỗ** tụt còn 17.000.000 và ô **Kiểm bản đồ** báo **Lệch**. Chỉ đếm tiền và hàng thì rất dễ tưởng mình hụt vốn. Gõ lại `6000000` để sửa.

## Đến lượt bạn (7 phút)

Một cửa hàng khác (số mẫu): đầu tháng có 15.000.000đ tiền chủ góp, trong tháng khách trả 6.000.000đ, trả nhà cung cấp 13.000.000đ. Cuối tháng đếm két được 8.000.000đ, hàng còn 7.000.000đ, khách nợ 3.000.000đ, mình nợ nhà cung cấp 2.000.000đ, lãi của tháng 1.000.000đ sau khi trừ mọi chi phí. Lưu phiếu tháng 01/2027 lại, điền số mới vào một bản sao rồi trả lời: (1) tiền mặt còn lại có khớp két không; (2) vốn đang quay vòng bao nhiêu; (3) két vơi đi 7 triệu, vậy cửa hàng có lỗ 7 triệu không?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) 15 + 6 − 13 = 8.000.000đ, khớp két. (2) 7 + 3 − 2 = 8.000.000đ. (3) Không. Tiền đã thành hàng và nợ của khách. Cộng ba chỗ được 18 triệu, trừ 2 triệu mình nợ còn 16 triệu, bằng 15 triệu chủ góp cộng 1 triệu lãi. Ô **Kiểm bản đồ** báo **Khớp**.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu dòng tiền và bản đồ vốn đã điền. Hai bài sau dùng lại để tìm cách lấy tiền về từ hai chỗ: khách nợ và hàng trong kho.

## Khi nào được nói “tôi làm được”

- Các số đều đọc từ báo cáo, cùng tháng 01/2027, cùng một cửa hàng.
- Ô Kiểm dòng tiền và ô Kiểm bản đồ đều báo Khớp.
- Bạn nói được vì sao két chỉ có 13 triệu mà cộng ba chỗ lại ra 23 triệu.

## Cần nhớ

- Tiền đang có không phải là lợi nhuận. 13 triệu trong két gồm 10 triệu còn lại từ tiền chủ góp và 3 triệu khách trả.
- 23 triệu không phải tiền mặt. Muốn trả tiền ngay hôm nay, bạn chỉ có 13 triệu. Nếu đang nợ người khác thì phải trừ khoản nợ đó mới ra phần của mình.
- Tiền chủ góp không phải doanh thu, nên đừng cộng vào tiền bán hàng.
- Sổ quỹ tiền mặt chưa có tiền trong ngân hàng. Cửa hàng có tài khoản ngân hàng thì cộng thêm số dư ở đó.
- Ô **Kiểm bản đồ** dùng được cho tháng đầu mở cửa hàng. Từ tháng sau, đầu tháng đã có sẵn hàng và nợ, nên phải so với tổng vốn cuối tháng trước; hãy nhờ kế toán xem cùng.

---

[← Bài trước: Làm sao để doanh nghiệp có hồ sơ tài chính đáng tin?](../../B5-tai-chinh/C01-ho-so-tai-chinh-dang-tin/README.md) · [Mục lục](../../README.md) · [Bài sau →: Thu hồi tiền của mình trước khi tìm vốn mới](../../B5-tai-chinh/C03-thu-hoi-tien-cua-minh/README.md)

<sub>V3.1.B5.C02 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
