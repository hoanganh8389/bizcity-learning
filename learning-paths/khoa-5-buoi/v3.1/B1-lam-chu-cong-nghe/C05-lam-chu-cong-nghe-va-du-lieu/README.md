<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ công nghệ › Bài 5

# Tôi có thực sự làm chủ công nghệ và dữ liệu?

Người làm web cho shop đổi số điện thoại. Tên miền sắp hết hạn, bạn gọi nhà cung cấp thì họ hỏi: “Tên miền này đứng tên anh Thành, chị là ai?” Nếu chuyện đó xảy ra sáng mai, bạn còn giữ được những gì?

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết shop đang làm chủ thứ gì, thứ gì còn nằm trong tay người khác.”**

Bạn có phiếu 7 dòng: 4 thứ đã kiểm là của mình, 1 thứ người khác đứng tên, 2 việc phải hỏi kèm tên người và ngày hẹn.

## Chuẩn bị

- Mở **Open Cake** bản thử. Trong bài, bạn đóng vai **chị Mai**, chủ shop.
- Hồ sơ giả của shop: tên miền `hoamai.example` ghi đứng tên **anh Thành làm web**. Hóa đơn thuê máy chủ `may-chu-1.example` ghi tên **chị Mai**, còn người giữ chìa khóa là **anh Nam giữ máy**.
- **Đứng tên** là tài sản thuộc về ai trên giấy tờ. **Vào được** là ai có chìa khóa. Hai việc này thường là hai người khác nhau.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Xem ai mang vai Chủ

Ở cột biểu tượng bên trái, bấm **Cài đặt** (bánh răng), kéo xuống, bấm **Nhân viên & quyền**.

![Màn Nhân viên có một người mang vai Chủ](evidence/20270102T141125Z-chinh/01-start.png)

**Bạn sẽ thấy:** Có **1 người** mang vai **Chủ**. Trong bài, coi người đó là chị Mai. Shop thật mà thấy tên lạ ở vai này thì phải hỏi ngay.

### 2. Xem dữ liệu và phiên bản

Bấm **Danh bạ** (tấm thẻ), đọc số liên hệ. Nhìn góc dưới bên phải màn hình, rồi thử tìm một nút để tải danh sách khách về máy.

![Danh bạ có 2 khách, góc dưới bên phải ghi phiên bản Open Backend](evidence/20270102T141125Z-chinh/02-danh-ba.png)

**Bạn sẽ thấy:** Có **2 liên hệ**, góc dưới ghi **Open Backend phiên bản** kèm con số. Màn này chưa có nút xuất hay sao lưu, nên bản sao phải hỏi người giữ máy chủ.

### 3. Ghi ba thứ bạn vừa tự thấy

Mở phiếu. Ô **Chủ doanh nghiệp là ai?** gõ `Chị Mai`. Điền bốn cột **Ai đứng tên**, **Ai vào được**, **Bằng chứng**, **Trạng thái**:

- **Bản cài phần mềm**: `Chị Mai` · `Anh Nam giữ máy` · `Số phiên bản ở góc dưới` · `Đã kiểm`
- **Tài khoản chủ trong phần mềm**: `Chị Mai` · `Chị Mai` · `Màn Nhân viên, vai Chủ` · `Đã kiểm`
- **Dữ liệu khách**: `Chị Mai` · `Chị Mai và anh Nam` · `Danh bạ có 2 khách` · `Đã kiểm`

![Phiếu ghi ba thứ bạn vừa tự thấy: bản cài, tài khoản chủ và dữ liệu khách](evidence/20270102T141125Z-chinh/03-tu-kiem.png)

**Bạn sẽ thấy:** Ba dòng vừa điền báo **Của mình, đã kiểm**. Bốn dòng kia còn báo **Thiếu tên người** vì bạn chưa ghi tới.

### 4. Ghi tên miền và máy chủ

Theo hồ sơ giả ở phần chuẩn bị:

- **Tên miền**: `Anh Thành làm web` · `Anh Thành làm web` · `Trang quản lý tên miền` · `Đã kiểm`
- **Máy chủ**: `Chị Mai` · `Anh Nam giữ máy` · `Hóa đơn thuê máy` · `Đã kiểm`

![Tên miền đứng tên người làm web nên phiếu báo Người khác đứng tên](evidence/20270102T141125Z-chinh/04-ten-mien.png)

**Bạn sẽ thấy:** Máy chủ là của mình. Tên miền báo **Người khác đứng tên**: bạn đã kiểm rồi, và kết quả là nó chưa phải của bạn.

### 5. Ghi phần sao lưu rồi đọc kết quả

Bạn chưa thấy tệp sao lưu nào, nên hai dòng cuối để trống cột bằng chứng:

- **Bản sao lưu**: `Chị Mai` · `Anh Nam giữ máy` · để trống · `Chờ` · `Anh Nam, 09/01`
- **Lần thử lấy lại từ bản sao lưu**: gõ giống dòng trên

![Phiếu đủ 7 dòng: 4 thứ của mình, 1 thứ người khác đứng tên, 2 việc còn chờ](evidence/20270102T141125Z-chinh/05-result.png)

**Bạn sẽ thấy:** **4** thứ của mình, **1** thứ người khác đứng tên, **2** việc còn chờ. Kết quả ghi **Có tài sản đứng tên người khác**. Việc đầu tiên là nói chuyện với anh Thành về tên miền.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Người mang vai Chủ trên phần mềm | 1 người | 1 người |
| Khách trong danh bạ | 2 khách | 2 khách |
| Nút xuất hoặc sao lưu ở màn Danh bạ | 0 nút | 0 nút |
| Thứ của mình, đã kiểm | 4 thứ | 4 thứ |
| Thứ người khác đứng tên | 1 thứ | 1 thứ |
| Việc còn chờ kiểm | 2 việc | 2 việc |
| Kết quả của phiếu | Có tài sản đứng tên người khác | Có tài sản đứng tên người khác |

## Thử làm sai: nghe nói có sao lưu rồi ghi Đã kiểm

Anh Nam nhắn: “Chị yên tâm, máy sao lưu hằng ngày mà.” Ở dòng **Bản sao lưu**, đổi `Chờ` thành `Đã kiểm`, xóa ô ngày hẹn, vẫn để trống ô bằng chứng.

![Ghi Đã kiểm cho bản sao lưu khi chưa thấy tệp, phiếu báo Chưa có bằng chứng](evidence/20270102T141125Z-chinh/06-nghe-noi.png)

**Điều đúng phải xảy ra:** Dòng đó báo **Chưa có bằng chứng**. **Còn chờ kiểm** tụt từ 2 xuống 1, và kết quả đổi thành **Còn dòng phải điền**. Lời nói không lấy lại được dữ liệu. Chỉ ghi **Đã kiểm** khi chính bạn thấy tệp sao lưu và ngày của nó. Trả lại chữ `Chờ` và `Anh Nam, 09/01`.

## Đến lượt bạn (7 phút)

Một tuần sau có hai tin:

- Anh Thành đã chuyển tên miền. Bạn mở trang quản lý tên miền thấy tên chị Mai, và chính chị Mai đăng nhập được.
- Anh Nam cho bạn xem tệp sao lưu ngày 08/01, nhưng chưa thử lấy lại lần nào.

Sửa hai dòng **Tên miền** và **Bản sao lưu** trên phiếu. Dòng nào phải giữ nguyên **Chờ**? Đoán trước ba con số và dòng kết quả.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

- **Tên miền**: `Chị Mai` · `Chị Mai` · `Trang quản lý tên miền` · `Đã kiểm`
- **Bản sao lưu**: bằng chứng `Tệp ngày 08/01`, trạng thái `Đã kiểm`
- **Lần thử lấy lại** vẫn **Chờ**. Có tệp chưa chắc dùng được.

Phiếu ghi **6** thứ của mình, **0** thứ người khác đứng tên, **1** việc còn chờ. Kết quả: **Đủ 7 dòng, còn việc phải hỏi**.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Cất phiếu ở nơi chỉ bạn và một người bạn tin mở được. Làm một phiếu thật cho shop trong tuần này, rồi xem lại mỗi quý và mỗi khi đổi người làm web hoặc người giữ máy.

## Khi nào được nói “tôi làm được”

- Đủ 7 dòng, dòng nào cũng có tên người đứng tên và người vào được.
- Chỉ ghi **Đã kiểm** khi chính mắt bạn thấy bằng chứng.
- Mỗi dòng **Chờ** có tên người phải hỏi và ngày hẹn.
- Bạn nói được vì sao đăng nhập được, hay có một tệp Excel, vẫn chưa phải là làm chủ.

## Cần nhớ

- Xuất một danh sách ra Excel không phải là sao lưu cả hệ thống. Tệp đó để xem lại; nó không dựng lại được phần mềm, tin nhắn, tài khoản và cài đặt.
- Open Cake, Open Kiot và Open Kế Toán hiện cài riêng từng phần mềm, chưa có bộ cài chung. Shop dùng mấy phần mềm thì hỏi máy chủ và bản sao lưu của từng ấy.
- Không ghi mật khẩu vào phiếu này, kể cả khi chỉ mình bạn xem.

---

[← Bài trước: Dữ liệu từ CRM đến POS và Kế toán liền mạch thế nào?](../../B1-lam-chu-cong-nghe/C04-du-lieu-lien-mach/README.md) · [Mục lục](../../README.md) · [Bài sau →: Gom khách hàng về một danh sách của doanh nghiệp](../../B2-crm/C01-gom-khach-ve-mot-danh-sach/README.md)

<sub>V3.1.B1.C05 · chạy trên Open Cake bản [a4ee35f4](https://github.com/hoanganh8389/open-cake/tree/a4ee35f4eaf4c01142bc7c3fccafc042d9769b71) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
