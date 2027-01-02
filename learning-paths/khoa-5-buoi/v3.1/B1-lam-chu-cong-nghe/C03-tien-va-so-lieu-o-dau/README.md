<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ công nghệ › Bài 3

# Tiền và số liệu của tôi được quản ở đâu?

Có người hỏi: “Cửa hàng mình đang có bao nhiêu tiền?”. Bạn mở máy, đọc một con số. Người ta hỏi tiếp: “Số đó ở đâu ra?”. Bài này đi từ một con số trên màn hình tới đúng tờ hóa đơn đã tạo ra nó.

**15 phút · Làm trên phần mềm thử**

## Sau bài này

**“Tôi biết tiền và số liệu của mình nằm ở đâu, và lần được tới chứng từ gốc.”**

Bạn có một tờ ghi chú: cửa hàng mẫu có 13.000.000đ, khách nợ 6.000.000đ, mỗi số kèm tên báo cáo, tháng và số chứng từ.

## Chuẩn bị

- Mở bản thử Open Kế Toán, đăng nhập bằng thông tin lớp học mà người phụ trách lớp đưa cho bạn: **đơn vị**, **email** và **mật khẩu**.
- Bấm nút vàng **Chọn chi nhánh** ở trên cùng, chọn **An Việt - Cửa hàng 1**. Nút đổi thành **AV01** là đúng.
- Lấy một tờ giấy, kẻ bốn cột: **Con số**, **Xem ở đâu**, **Tháng nào**, **Chứng từ nào**.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).

## Làm theo từng bước

### 1. Đọc số tiền đang có

Ở trang **Tổng quan**, bấm **Thu gọn** ở cuối cột bên trái cho màn hình rộng ra. Tìm khung **Tình hình tài chính**, đọc ô **Tiền** và ô **Phải thu**. Chép hai số ra giấy.

![Trang Tổng quan: ô Tiền 13.000.000 và ô Phải thu 6.000.000](evidence/20270102T142908Z-chinh/01-tong-quan.png)

**Bạn sẽ thấy:** **Tiền** 13.000.000, **Phải thu** 6.000.000. Phải thu là tiền khách còn nợ bạn. Khoan chép ô **Lợi nhuận**: đầu tháng, ô này chưa trừ vốn của hàng đã bán.

### 2. Hỏi: 13 triệu ở đâu ra?

Bấm **Báo cáo** ở trên cùng, gõ `sổ quỹ` vào ô tìm, bấm **Sổ quỹ tiền mặt**. Gõ `01/01/2027` vào ô ngày đầu, `31/01/2027` vào ô ngày cuối, rồi bấm **Tìm kiếm**.

![Sổ quỹ tiền mặt tháng 01/2027: đầu kỳ 20.000.000, thu 3.000.000, chi 10.000.000, cuối kỳ 13.000.000](evidence/20270102T142908Z-chinh/02-so-quy.png)

**Bạn sẽ thấy:** Đầu kỳ 20.000.000, thu 3.000.000 ở phiếu **BH0001**, chi 10.000.000 ở phiếu **PC0001**. **Số tồn cuối kỳ** 13.000.000, đúng bằng ô **Tiền** lúc nãy. Mỗi dòng đều có số chứng từ.

### 3. Mở tận tờ hóa đơn gốc

Bấm vào chữ **BH0001** trong sổ quỹ. Xem dòng hàng và ô **Đã thanh toán**. Xem xong, nhấn **Esc** để đóng. Chỉ đọc, đừng bấm nút nào khác.

![Hoá đơn bán lẻ BH0001: 60 Sản phẩm A, thành tiền 9.000.000, đã thanh toán 3.000.000](evidence/20270102T142908Z-chinh/03-chung-tu.png)

**Bạn sẽ thấy:** Tờ hóa đơn ghi 60 Sản phẩm A, thành tiền 9.000.000, khách mới trả 3.000.000. Vậy bán được 9 triệu nhưng tiền vào két chỉ có 3 triệu.

### 4. Tìm phần tiền còn lại

Bấm **Báo cáo**, gõ `công nợ phải thu`, bấm **Tổng hợp công nợ phải thu khách hàng**. Chọn lại tháng 01/2027 như ở bước 2.

![Tổng hợp công nợ phải thu: Khách mẫu Bình còn nợ 6.000.000](evidence/20270102T142908Z-chinh/04-cong-no.png)

**Bạn sẽ thấy:** **Khách mẫu Bình** còn nợ 6.000.000. Lấy 9.000.000 trên hóa đơn trừ 3.000.000 đã trả là vừa đúng. Phần còn thiếu không mất đi đâu, nó đang ở chỗ khách.

### 5. Ghi lại chỗ ở của từng con số

Điền tờ giấy. Dòng một: 13.000.000, **Sổ quỹ tiền mặt**, tháng 01/2027, BH0001 và PC0001. Dòng hai: 6.000.000, **Tổng hợp công nợ phải thu khách hàng**, tháng 01/2027, BH0001.

Ở mặt sau, ghi ba dòng: thông tin khách ở **Open Cake**; đơn bán và hàng ở quầy trong **Open Kiot**; tiền, công nợ và sổ sách ở **Open Kế Toán**.

**Bạn sẽ thấy:** Lần sau có ai hỏi một con số, bạn biết mở phần mềm nào, báo cáo nào và đưa ra tờ chứng từ nào.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Ô Tiền ở trang Tổng quan | 13.000.000đ | 13.000.000đ |
| Ô Phải thu ở trang Tổng quan | 6.000.000đ | 6.000.000đ |
| Tiền mặt đầu kỳ | 20.000.000đ | 20.000.000đ |
| Tiền thu từ BH0001 | 3.000.000đ | 3.000.000đ |
| Tiền chi ở PC0001 | 10.000.000đ | 10.000.000đ |
| Tiền mặt cuối kỳ | 13.000.000đ | 13.000.000đ |
| Số lượng trên hóa đơn BH0001 | 60 cái | 60 cái |
| Tiền hàng trên hóa đơn BH0001 | 9.000.000đ | 9.000.000đ |
| Khách đã trả | 3.000.000đ | 3.000.000đ |
| Khách mẫu Bình còn nợ | 6.000.000đ | 6.000.000đ |

## Thử làm sai: xem nhầm tháng

Trong **Sổ quỹ tiền mặt**, gõ ngày đầu `01/12/2026`, ngày cuối `31/12/2026` rồi bấm **Tìm kiếm**.

![Sổ quỹ xem nhầm tháng 12/2026: không có dòng thu chi nào](evidence/20270102T142908Z-chinh/05-nham-thang.png)

**Điều đúng phải xảy ra:** Sổ báo **Không tìm thấy bản ghi nào**, cả **Số tồn đầu kỳ** lẫn **Số tồn cuối kỳ** đều là 0. Tiền không mất, chỉ là bạn đang xem tháng cửa hàng chưa có phiếu nào. Thấy số 0 thì nhìn ô ngày trước, rồi chọn lại tháng 01/2027.

## Đến lượt bạn (7 phút)

Trong **Sổ quỹ tiền mặt** tháng 01/2027, đọc dòng **PC0001**. Trả lời: (1) phiếu này chi bao nhiêu, để làm gì; (2) nếu tuần sau Khách mẫu Bình trả thêm 2.000.000đ tiền mặt thì tiền mặt và khoản khách nợ thành bao nhiêu; (3) tổng hai số đó có đổi không?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) Chi 10.000.000đ, trả tiền nhà cung cấp. (2) Tiền mặt 15.000.000đ, khách còn nợ 4.000.000đ. (3) Không đổi, vẫn là 19.000.000đ. Tiền chỉ chuyển từ chỗ khách về két của bạn.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Tờ ghi chú hai mặt: mặt trước là từng con số kèm chứng từ, mặt sau là số nào nằm ở phần mềm nào. Dán cạnh máy tính.

## Khi nào được nói “tôi làm được”

- Hai số 13.000.000đ và 6.000.000đ đều có tên báo cáo, tháng và số chứng từ.
- Bạn tự mở được hóa đơn BH0001 từ sổ quỹ.
- Bạn nói được vì sao bán 9 triệu mà két chỉ thêm 3 triệu.

## Cần nhớ

- Sổ quỹ ở phiên bản này cộng tiền của mọi chi nhánh, dù bạn đang chọn AV01. Cửa hàng mẫu chỉ có một nơi có tiền nên số vẫn đúng. Bạn có nhiều chi nhánh thì hỏi người làm kế toán trước khi dùng.
- Số trong phần mềm là số trên sổ. Muốn biết két có đủ thật không, bạn vẫn phải đếm.
- Ba phần mềm trong khóa học chạy riêng. Đơn bán ở quầy không tự sang sổ kế toán.

---

[← Bài trước: Đơn hàng của tôi được quản ở đâu?](../../B1-lam-chu-cong-nghe/C02-don-hang-quan-o-dau/README.md) · [Mục lục](../../README.md) · [Bài sau →: Dữ liệu từ CRM đến POS và Kế toán liền mạch thế nào?](../../B1-lam-chu-cong-nghe/C04-du-lieu-lien-mach/README.md)

<sub>V3.1.B1.C03 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
