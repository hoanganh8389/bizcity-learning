<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Kế toán: Tối ưu chi phí, tự động hóa hệ thống › Bài 3

# Tiền đang bị lãng phí ở đâu?

Cuối tháng cộng lại thấy chi nhiều hơn mọi khi, mà hỏi ai cũng bảo khoản nào cũng cần. Cắt đại thì dễ cắt nhầm tiền điện, tiền thuê. Bài này chỉ bạn cách để số liệu chỉ ra một khoản đáng hỏi trước.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi tìm được khoản chi cần xem lại và biết phải hỏi ai.”**

Bạn có một phiếu so bốn khoản chi với mức bình thường, chỉ ra một khoản vượt 500.000đ kèm việc cần kiểm.

## Chuẩn bị

- Mở bản thử Open Kế Toán, đăng nhập bằng thông tin lớp học mà người phụ trách lớp đưa cho bạn: **đơn vị**, **email** và **mật khẩu**.
- Bài này dùng năm phiếu chi mẫu do người phụ trách lớp nạp sẵn. Bước 1 không ra tổng 2.600.000 thì báo người đó.
- Bấm nút vàng **Chọn chi nhánh** ở trên cùng, chọn **An Việt - Cửa hàng 1**. Nút đổi thành **AV01** là đúng.
- Mở phiếu bằng Excel hoặc Google Trang tính, để sẵn bên cạnh.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Xem tháng này đã chi những gì

Bấm **Báo cáo**, gõ `chi phí` vào ô tìm, bấm **Chi tiết chi phí theo khoản mục, đơn vị**. Gõ `01/01/2027` vào ô ngày đầu, `31/01/2027` vào ô ngày cuối, rồi bấm **Tìm kiếm**.

![Chi tiết chi phí tháng 01/2027 có năm dòng, trong đó hai dòng Trả tiền giao hàng, tổng cộng 2.600.000](evidence/20270102T142047Z-chinh/01-khoan-chi.png)

**Bạn sẽ thấy:** Năm dòng, **Tổng cộng** 2.600.000. Nhìn riêng từng dòng thì không có gì lạ. Để ý: **Trả tiền giao hàng** xuất hiện hai lần.

**Nếu chưa đúng:** Chỉ có ba dòng, tổng 2.000.000 là lớp mới nạp dữ liệu của bài tính lãi. Nhờ người phụ trách nạp thêm.

### 2. Gom nhóm và so với mức bình thường

Sang phiếu, gõ cột **Đã chi tháng này**: thuê cửa hàng `1200000`, điện nước `300000`, giao hàng `1000000` (cộng hai dòng), túi đựng hàng `100000`.

Cột **Mức bình thường** là số bạn biết cửa hàng mình hay chi. Ở cửa hàng mẫu: `1200000`, `300000`, `500000`, `100000`.

![Phiếu so với mức bình thường: giao hàng vượt 500.000, cần xem lại; ba khoản kia bình thường](evidence/20270102T142047Z-chinh/03-so-muc.png)

**Bạn sẽ thấy:** Ba khoản ghi **Bình thường**. **Giao hàng** chênh 500.000 và ghi **Xem lại**, vì vượt mức hơn 20%. Tiền thuê là khoản lớn nhất nhưng không phải khoản đáng hỏi.

### 3. Mở phiếu chi của khoản vượt mức

Quay lại phần mềm. Rê chuột vào **Quỹ** ở cột trái, bấm **Thu, chi tiền**. Kiểm hai ô ngày vẫn bao gồm ngày 02/01/2027. Gõ `giao hàng` vào ô kính lúp dưới cột **Diễn giải**.

![Màn Thu, chi tiền lọc chữ giao hàng: hai phiếu chi khác số, cùng ngày 02/01/2027, cùng 500.000](evidence/20270102T142047Z-chinh/02-hai-phieu.png)

**Bạn sẽ thấy:** Hai phiếu chi khác số, nhưng cùng ngày 02/01/2027, cùng nội dung, cùng 500.000. Có thể là trả hai lần cho một chuyến. Cũng có thể hôm đó giao hai chuyến thật. Phần mềm không biết, chỉ người trong cuộc mới biết.

### 4. Ghi việc cần kiểm

Trên phiếu, phần **Việc cần làm**: khoản `Giao hàng`, có `2` phiếu chi, số tiền đang nghi `500000`, hỏi `Bên giao, 2 biên nhận`, mức đặt cho tháng sau `500000`.

![Phiếu đã ghi khoản đang nghi 500.000, người cần hỏi và mức tháng sau; ô Kiểm báo Đã có việc để kiểm](evidence/20270102T142047Z-chinh/04-check.png)

**Bạn sẽ thấy:** Ô **Kiểm** báo **Đã có việc để kiểm**. Bạn có một câu hỏi cụ thể để đi hỏi, thay vì bảo mọi người “chi ít lại”.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Thuê cửa hàng | 1.200.000đ | 1.200.000đ |
| Điện nước | 300.000đ | 300.000đ |
| Giao hàng, cộng hai dòng | 1.000.000đ | 1.000.000đ |
| Túi đựng hàng | 100.000đ | 100.000đ |
| Cộng các khoản chi | 2.600.000đ | 2.600.000đ |
| Giao hàng vượt mức bình thường | 500.000đ | 500.000đ |
| Số khoản cần xem lại | 1 khoản | 1 khoản |
| Số phiếu chi giao hàng | 2 phiếu | 2 phiếu |
| Số tiền mỗi phiếu chi giao hàng | 500.000đ | 500.000đ |
| Ô Kiểm | Đã có việc để kiểm | Đã có việc để kiểm |

## Thử làm sai: lấy số vừa chi làm mức bình thường

Trên phiếu, đổi **Mức bình thường** của giao hàng thành `1000000`, đúng bằng số đã chi.

![Lấy chính số đã chi làm mức bình thường: giao hàng thành Bình thường, không còn khoản nào cần xem lại](evidence/20270102T142047Z-chinh/05-lay-so-da-chi.png)

**Điều đúng phải xảy ra:** Giao hàng đổi thành **Bình thường**, **Chênh** về 0, dòng **Cộng** của mức bình thường thành 2.600.000. **Số khoản cần xem lại** về 0 và ô **Kiểm** báo **Không có khoản vượt**. Khoản vượt vẫn còn đó, chỉ là phiếu không chỉ ra nữa. Mức bình thường phải lấy từ các tháng trước hoặc từ giá đã thỏa thuận. Gõ lại `500000` để sửa.

## Đến lượt bạn (7 phút)

Tháng sau (số mẫu): thuê cửa hàng 1.200.000đ, điện nước 420.000đ, giao hàng 550.000đ, túi đựng 90.000đ. Mức bình thường giữ như cũ. Điền vào một bản sao của phiếu rồi trả lời: (1) cộng lại chi bao nhiêu, vượt mức bao nhiêu; (2) khoản nào cần xem lại; (3) nêu hai lý do khiến khoản đó tăng mà không phải lãng phí.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) Chi 2.260.000đ, vượt 160.000đ. (2) Điện nước: 420.000đ vượt mức 300.000đ tới 40%. Giao hàng có vượt nhưng dưới 20%. (3) Ví dụ: tháng nóng nên bật máy lạnh nhiều hơn, hoặc hóa đơn lần này gộp thêm mấy ngày của tháng trước. Phải xem hóa đơn mới biết.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu đã điền, có tên khoản cần hỏi và mức đặt cho tháng sau. Tháng sau mở lại để xem khoản đó đã về mức chưa.

## Khi nào được nói “tôi làm được”

- Đủ bốn khoản, cộng đúng 2.600.000đ, cùng tháng 01/2027.
- Chỉ ra được khoản vượt bằng số, không phải bằng cảm giác.
- Việc cần kiểm có tên người phải hỏi và giấy tờ phải xem.

## Cần nhớ

- Khoản vượt mức chỉ là chỗ cần hỏi. Đừng trách ai trước khi xem biên nhận.
- Nếu đúng là trả hai lần, đừng tự xóa phiếu chi. Nhờ người làm kế toán hủy phiếu sai và đòi lại tiền, để sổ còn dấu vết.
- Mức 20% là mức gợi ý của phiếu. Khoản nhỏ thì nới ra, khoản lớn thì siết lại.

---

[← Bài trước: Bán nhiều nhưng thực sự lãi bao nhiêu?](../../B4-ke-toan/C02-thuc-su-lai-bao-nhieu/README.md) · [Mục lục](../../README.md) · [Bài sau →: Bớt nhập lại và đối chiếu thủ công mỗi ngày](../../B4-ke-toan/C04-bot-nhap-lai/README.md)

<sub>V3.1.B4.C03 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
