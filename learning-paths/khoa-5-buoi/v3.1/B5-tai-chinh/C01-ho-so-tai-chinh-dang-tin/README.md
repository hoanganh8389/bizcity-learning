<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Tăng sức mạnh tài chính › Bài 1

# Làm sao để doanh nghiệp có hồ sơ tài chính đáng tin?

Có người ngỏ ý góp vốn và hỏi: “Tháng rồi cửa hàng làm ăn thế nào?” Bạn đọc một con số trong đầu, họ hỏi tiếp “số đó ở đâu ra?”, và bạn khựng lại. Bài này giúp bạn có câu trả lời bằng giấy: bảy con số, mỗi số chỉ được chỗ lấy, và số nào còn thiếu giấy tờ thì ghi rõ là thiếu.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi có bộ bảy số của cửa hàng, số nào cũng chỉ ra được lấy từ đâu.”**

Bạn có một phiếu bảy số của tháng 01/2027: bán 9.000.000đ, khách đã trả 3.000.000đ, lãi gộp 3.000.000đ, cùng ba phép kiểm đều khớp và danh sách giấy tờ còn thiếu.

## Chuẩn bị

- Mở bản thử Open Kế Toán, đăng nhập bằng thông tin lớp học mà người phụ trách lớp đưa cho bạn: **đơn vị**, **email** và **mật khẩu**.
- Bấm nút vàng **Chọn chi nhánh** ở trên cùng, chọn **An Việt - Cửa hàng 1**. Nút đổi thành **AV01** là đúng.
- Bấm **Thu gọn** ở cuối cột bên trái cho bảng rộng ra, khỏi phải kéo ngang.
- Mở phiếu bằng Excel hoặc Google Trang tính, để sẵn bên cạnh. Số từ phần mềm sang phiếu là bạn tự gõ tay.
- Học ngay sau bài [Bán nhiều nhưng thực sự lãi bao nhiêu?](../../B4-ke-toan/C02-thuc-su-lai-bao-nhieu/README.md) thì nhắc người phụ trách lớp gỡ ba khoản chi mẫu của bài đó ra trước.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Xem bán được bao nhiêu, vốn của hàng đã bán bao nhiêu

Bấm **Báo cáo** ở trên cùng, bấm vào ô **Tìm báo cáo theo tên hoặc mã**, gõ `lãi gộp`, bấm **Lãi gộp theo mặt hàng**. Bấm nhanh ba lần vào ô ngày đầu cho ngày cũ bôi đen hết rồi gõ `01/01/2027`. Làm vậy với ô ngày cuối, gõ `31/01/2027`. Rồi bấm **Tìm kiếm**.

Sang phiếu, gõ **Bán được** `9000000` và **Giá vốn** `6000000`.

![Báo cáo Lãi gộp theo mặt hàng tháng 01/2027: doanh thu thuần 9.000.000, giá vốn 6.000.000](evidence/20270102T145135Z-chinh/01-start.png)

**Bạn sẽ thấy:** **Doanh thu thuần** 9.000.000 là tiền bán 60 cái. **Giá vốn** 6.000.000 là tiền đã bỏ ra mua 60 cái đó. Đừng lấy ô **Lợi nhuận** ở trang **Tổng quan**: trước ngày cuối tháng ô đó chưa trừ giá vốn nên cao hơn thật.

**Nếu chưa đúng:** Các ô là 0 thì xem lại hai ô ngày và nút chi nhánh ở trên cùng.

### 2. Xem khách đã trả bao nhiêu, trong két còn bao nhiêu

Bấm **Báo cáo**, gõ `sổ quỹ` vào ô tìm, bấm **Sổ quỹ tiền mặt**. Kiểm hai ô ngày vẫn là cả tháng 01.

Sang phiếu, gõ **Tiền khách đã trả** `3000000` và **Tiền đang có** `13000000`.

![Sổ quỹ tiền mặt tháng 01/2027: khách trả 3.000.000, số tồn cuối kỳ 13.000.000](evidence/20270102T145135Z-chinh/02-so-quy.png)

**Bạn sẽ thấy:** Dòng **BH0001**, cột **Thu**: 3.000.000 khách đã trả. Dòng **Số tồn cuối kỳ**: 13.000.000 đang có.

Sổ quỹ luôn tính chung mọi chi nhánh, không chọn riêng được. Ở bản thử, chỉ Cửa hàng 1 có tiền mặt nên số này vẫn đúng. Nếu bạn có nhiều cửa hàng, hãy nhớ đây là tiền của tất cả.

**Nếu chưa đúng:** Ra 11.000.000 là ba khoản chi mẫu của bài tính lãi còn nằm trong máy, nhờ người phụ trách gỡ ra.

### 3. Xem hàng nhập vào và hàng còn lại

Bấm **Báo cáo**, gõ `tổng hợp tồn kho` vào ô tìm, bấm **Tổng hợp tồn kho**. Bấm nút **Cột** ở góc phải bảng, bỏ dấu ở bốn dòng có chữ **chuyển kho**, rồi bấm **Cột** lần nữa để đóng.

Sang phiếu, gõ **Hàng nhập trong tháng** `10000000` và **Hàng còn trong kho** `4000000`.

![Tổng hợp tồn kho: Sản phẩm A nhập 10.000.000, cuối kỳ còn 40 cái, giá trị 4.000.000](evidence/20270102T145135Z-chinh/03-ton-kho.png)

**Bạn sẽ thấy:** Dòng **Sản phẩm A**: nhập 100 cái, giá trị 10.000.000; cuối kỳ còn 40 cái, giá trị 4.000.000.

**Nếu chưa đúng:** Màn hình nhỏ nên vẫn chưa thấy cột cần đọc thì giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải.

### 4. Xem ai nợ mình, mình nợ ai

Bấm **Báo cáo**, gõ `công nợ phải thu` vào ô tìm, bấm **Tổng hợp công nợ phải thu khách hàng**. Nhìn cột **Số dư cuối kỳ**.

Làm lại y như vậy với `công nợ phải trả`, báo cáo **Tổng hợp công nợ phải trả nhà cung cấp**.

Sang phiếu, gõ **Khách còn nợ** `6000000` và **Mình nợ người khác** `0`.

![Khách mẫu Bình còn nợ 6.000.000 ở cột Số dư cuối kỳ](evidence/20270102T145135Z-chinh/04-khach-no.png)

**Bạn sẽ thấy:** Dòng **Khách mẫu Bình**, cột **Số dư cuối kỳ**, ô **Nợ**: 6.000.000. Bên báo cáo nhà cung cấp, hai ô **Số dư cuối kỳ** để trống, nghĩa là không còn nợ: 0đ.

**Nếu chưa đúng:** Màn hình nhỏ nên vẫn chưa thấy cột cần đọc thì giữ phím **Shift** rồi lăn chuột trên bảng để kéo sang phải.

### 5. Mở tờ hoá đơn nằm sau con số

Bấm lại thẻ **Sổ quỹ tiền mặt** ở hàng thẻ phía trên, rồi bấm vào dòng **BH0001**.

![Hoá đơn BH0001: 60 cái, tổng tiền 9.000.000, đã thanh toán 3.000.000](evidence/20270102T145135Z-chinh/05-hoa-don.png)

**Bạn sẽ thấy:** Hoá đơn **BH0001** mở ra: bán 60 cái × 150.000, **Tổng tiền** 9.000.000, **Đã thanh toán** 3.000.000. Một tờ này chứng minh được ba số trên phiếu: bán được, khách đã trả, và 6.000.000 khách còn nợ. Xem xong bấm dấu **×** để đóng, đừng bấm nút nào khác.

### 6. Kiểm các số và ghi chỗ còn thiếu

Trên phiếu, gõ **Đếm két được** `13000000` (bài mẫu cho là bạn vừa đếm két). Ở cột **Đã có (x)**, gõ `x` vào mọi dòng, trừ dòng **Khách còn nợ**: phần mềm ghi khách nợ 6 triệu, nhưng chưa có giấy hay tin nhắn nào khách xác nhận.

Bài mẫu coi như sáu giấy tờ kia đã có đủ. Khi làm cho cửa hàng mình, có giấy nào thì gõ `x` ở dòng đó, chưa có thì để trống.

Cuối phiếu, gõ **Hồ sơ của tháng** `01/2027`, **Ngày lập** là hôm nay và **Người lập** là tên bạn.

![Phiếu bảy số đã điền: ba phép kiểm báo Khớp, kết luận Số khớp, còn thiếu 1 giấy tờ](evidence/20270102T145135Z-chinh/06-check.png)

**Bạn sẽ thấy:** Ba dòng kiểm đều báo **Khớp**. **Lãi gộp** ra 3.000.000. Kết luận: **Số khớp, còn thiếu 1 giấy tờ**. Việc tiếp theo của bạn là nhờ khách nhắn một câu xác nhận số nợ.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Bán được (doanh thu) | 9.000.000đ | 9.000.000đ |
| Giá vốn của hàng đã bán | 6.000.000đ | 6.000.000đ |
| Tiền khách đã trả | 3.000.000đ | 3.000.000đ |
| Khách còn nợ | 6.000.000đ | 6.000.000đ |
| Hàng còn trong kho | 4.000.000đ | 4.000.000đ |
| Mình nợ người khác | 0đ | 0đ |
| Tiền đang có | 13.000.000đ | 13.000.000đ |
| Hàng nhập trong tháng | 10.000.000đ | 10.000.000đ |
| Tổng tiền trên hoá đơn BH0001 | 9.000.000đ | 9.000.000đ |
| Lãi gộp (chưa trừ chi phí) | 3.000.000đ | 3.000.000đ |
| Số phép kiểm báo Khớp | 3 phép | 3 phép |
| Kết luận của phiếu | Số khớp, còn thiếu 1 giấy tờ | Số khớp, còn thiếu 1 giấy tờ |

## Thử làm sai: sửa một số cho đẹp

Trên phiếu, đổi **Bán được** thành `12000000`, như thể muốn khoe tháng này bán tốt hơn.

![Sửa số bán được thành 12.000.000: dòng kiểm Khách còn nợ báo Lệch](evidence/20270102T145135Z-chinh/07-to-hong.png)

**Điều đúng phải xảy ra:** Dòng kiểm **Khách còn nợ** báo **Lệch** ngay: bán 12 triệu, thu 3 triệu thì khách phải nợ 9 triệu, trong khi sổ nợ chỉ có 6 triệu. Kết luận đổi thành **Có chỗ lệch, tìm nguyên nhân**. Người đọc kỹ cũng tìm ra chỗ này bằng đúng phép trừ đó. Gõ lại `9000000` để sửa.

## Đến lượt bạn (7 phút)

Một cửa hàng khác, tháng đầu mở cửa (số mẫu): bán 12.000.000đ, giá vốn 8.000.000đ, khách đã trả 7.000.000đ, khách còn nợ 5.000.000đ, nhập hàng 9.000.000đ, hàng còn 1.000.000đ, mình nợ nhà cung cấp 2.000.000đ, sổ quỹ ghi còn 5.500.000đ. Đếm két chỉ có 5.200.000đ. Giấy tờ đã có đủ, trừ giấy xác nhận của nhà cung cấp. Lưu phiếu tháng 01/2027 lại, điền số mới vào một bản sao rồi trả lời: (1) phép kiểm nào lệch, lệch bao nhiêu; (2) có nên sửa số trên sổ thành 5.200.000 cho khớp không; (3) lãi gộp bao nhiêu?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) Dòng **Tiền đang có** báo **Lệch**: két thiếu 300.000đ so với sổ. Hai dòng kia **Khớp**: 12 − 7 = 5 triệu và 9 − 8 = 1 triệu. (2) Không. Hãy tìm khoản chi quên ghi hoặc lần thối nhầm tiền, lập đúng phiếu cho khoản đó; chưa tìm ra thì ghi rõ là đang lệch 300.000đ. (3) 12 − 8 = 4.000.000đ, chưa trừ chi phí. Kết luận của phiếu là **Có chỗ lệch, tìm nguyên nhân**.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu bảy số, đã điền tháng, ngày lập và người lập. Cất cùng ảnh chụp hoặc bản in các báo cáo. Ba bài sau dùng lại đúng những số này.

## Khi nào được nói “tôi làm được”

- Bảy số đều đọc từ báo cáo, cùng tháng 01/2027, cùng một cửa hàng; riêng tiền mặt là số chung mọi cửa hàng.
- Ba phép kiểm đều báo Khớp, và bạn mở được hoá đơn gốc của ít nhất một số.
- Giấy tờ nào chưa có thì phiếu ghi là thiếu, không đánh dấu x cho đủ.

## Cần nhớ

- Hồ sơ rõ ràng giúp người khác kiểm được số của bạn. Nó không phải giấy chứng nhận uy tín, cũng không bảo đảm ai sẽ góp vốn hay cho vay.
- Lãi gộp 3.000.000đ chưa trừ tiền thuê, lương, điện và thuế. Khi ai hỏi “lãi bao nhiêu”, dùng phiếu tính lãi của bài [Bán nhiều nhưng thực sự lãi bao nhiêu?](../../B4-ke-toan/C02-thuc-su-lai-bao-nhieu/README.md).
- Trước khi đưa hồ sơ cho người ngoài, che tên và số điện thoại khách. Hồ sơ nộp cho cơ quan thuế hay nơi cho vay thì hỏi người làm kế toán: họ có mẫu và yêu cầu riêng.

---

[← Bài trước: Mỗi ngày kiểm một lần, không đợi cuối tháng](../../B4-ke-toan/C05-kiem-moi-ngay/README.md) · [Mục lục](../../README.md) · [Bài sau →: Dòng tiền và vốn của tôi đang nằm ở đâu?](../../B5-tai-chinh/C02-dong-tien-va-von-o-dau/README.md)

<sub>V3.1.B5.C01 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
