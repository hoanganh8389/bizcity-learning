<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Tăng trưởng và nhân bản › Bài 4

# Tôi không ở cửa hàng, nhân viên vẫn làm đúng

Bạn vắng mặt một buổi, cửa hàng có chạy đúng không? Nói miệng thì mỗi người nhớ một kiểu. Bài này làm thử ba việc của một ca, rồi ghi lại thành một tờ giao cho người khác làm theo.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi bàn giao được một quy trình.”**

Bạn có một tờ giao việc: ba việc, ai làm, lúc nào, thế nào là xong và ai kiểm lại.

## Chuẩn bị

- Mở bản thử Open Kiot, đăng nhập bằng **tài khoản thu ngân** người dẫn lớp đưa.
- Vào màn **Bán hàng**, chọn **Quầy 1 (Q1)** và **Mở ca** với `500000`.
- Rủ một người ngồi cạnh làm thử theo tờ giao việc của bạn. Học một mình thì bạn đóng vai nhân viên.
- Tên Chi, Minh, Hoa trong phiếu là tên mẫu.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Làm việc thứ nhất: bán một đơn

Gõ `SP-A` vào ô **Tìm sản phẩm** rồi nhấn **Enter**, làm hai lần để có 2 cái. Nhấn **F7**, gõ **Khách đưa** `500000`, bấm **Xác nhận (Enter)**. Trả lại khách 200.000đ rồi bấm **Bán đơn mới (Enter)** để đóng hộp.

![Việc thứ nhất: hóa đơn vừa bán, tổng 300.000 đồng](evidence/20270102T092219Z-chinh/01-start.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** ghi **Tổng** 300.000.

### 2. Làm việc thứ hai: xem hàng còn lại

Trên thanh đầu trang, bấm **Kho**, chọn **Báo cáo tồn kho**. Tìm dòng `SP-A`.

![Việc thứ hai: báo cáo tồn kho, Sản phẩm A còn 98 cái](evidence/20270102T092219Z-chinh/02-ton-kho.png)

**Bạn sẽ thấy:** Sản phẩm A còn 98 cái. Lúc đầu có 100, vừa bán 2.

### 3. Làm việc thứ ba: đếm két và chốt ca

Quay lại màn **Bán hàng**, bấm **Chốt ca**. Ở cột **Số tờ**, dòng 500.000 gõ `1`, dòng 100.000 gõ `3`. Thấy **Khớp két** thì bấm **Chốt ca**. Xem xong, bấm **✕** để đóng hộp, chưa bấm **Mở ca mới**.

![Việc thứ ba: ca đã chốt, khớp két](evidence/20270102T092219Z-chinh/03-check.png)

**Bạn sẽ thấy:** Màn hình báo **Đã chốt ca** và **Khớp két**. Trong két có 800.000đ: 500.000đ đầu ca và 300.000đ vừa bán. Tờ 500.000 là của khách, ba tờ 100.000 là tiền đầu ca còn lại sau khi trả khách 200.000đ.

**Nếu chưa đúng:** Báo **Thiếu** hoặc **Thừa** thì đếm lại. Đừng gõ số cho vừa.

### 4. Viết thành tờ giao việc

Mở phiếu. Cột **Ai làm** ghi lần lượt Chi, Minh, Chi. Cột **Làm khi nào** ghi Khi có khách, Trước giờ nghỉ, Cuối ca. Cột **Phải thấy** gõ `300000`, `98`, `800000`. Ô **Người kiểm lại** ghi `Hoa`.

![Tờ giao việc đã có người làm, giờ làm, số phải thấy và người kiểm lại](evidence/20270102T092219Z-chinh/04-to-viec.png)

**Bạn sẽ thấy:** Ba việc đều có người và giờ. Người kiểm lại khác người chốt ca.

### 5. Đưa người khác làm thử

Bạn không chỉ tay, không nhắc. Người kia đọc tờ giao việc, mở lại đơn (**Tổng quan**, **Đơn hàng**) và mở lại tồn kho. Lớp học không có két thật, nên xem lại ca vừa chốt: bấm **Tổng quan**, **Ca bán**, kéo xuống mở **Ca đã chốt của quầy này** (đừng bấm **Mở ca**), bấm **Xem**, đọc số **Két phải có**. Ở cửa hàng thật thì đếm tiền trong két. Họ thấy số nào thì gõ số đó vào cột **Người làm thử ra**.

![Người làm thử ra đúng cả 3 việc, phiếu báo Bàn giao được](evidence/20270102T092219Z-chinh/05-result.png)

**Bạn sẽ thấy:** Ba dòng báo **Đúng**. Ô **Kết quả** báo **Bàn giao được**.

**Nếu chưa đúng:** Dòng nào báo **Lệch**, hỏi người làm thử vướng ở đâu rồi sửa câu chữ trên tờ, đừng làm hộ.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Việc 1: tổng đơn | 300.000đ | 300.000đ |
| Việc 2: Sản phẩm A còn lại | 98 cái | 98 cái |
| Việc 3: tiền đếm được trong két | 800.000đ | 800.000đ |
| Việc 3: màn hình báo | Khớp két | Khớp két |
| Số việc làm đúng (phiếu) | 3 việc | 3 việc |
| Kết quả của phiếu | Bàn giao được | Bàn giao được |

## Thử làm sai: thu ngân tự hoàn tiền cho khách

Vẫn bằng tài khoản thu ngân, dùng lại đơn đã bán ở bước 1, không bán thêm. Chép số đơn, xem ở **Tổng quan**, **Đơn hàng**. Trên thanh đầu trang, bấm **Tổng quan**, chọn **Hoàn hàng**. Gõ số đơn vào ô **Mã đơn** rồi bấm **Hoàn / đổi**.

![Tài khoản thu ngân mở hộp hoàn hàng: phần mềm báo không lập được phiếu hoàn, nhờ quản lý](evidence/20270102T092219Z-chinh/06-khong-co-quyen.png)

**Điều đúng phải xảy ra:** Màn hình báo **Tài khoản này không lập được phiếu hoàn, nhờ quản lý**. Nút **Xác nhận hoàn** mờ đi. Người dẫn lớp đăng nhập tài khoản quản lý trên máy khác cho bạn xem: quản lý thì mở được đúng đơn đó.

## Đến lượt bạn (7 phút)

Bấm **Huỷ (Esc)** để đóng hộp hoàn hàng. Về màn **Bán hàng**, bấm **Mở ca** với tiền đầu ca `300000`. Bán 1 Sản phẩm A và 1 Túi đựng mẫu B (`SP-B`), khách đưa vừa đủ. Đoán trước ba con số phải thấy: tổng đơn, số Sản phẩm A còn lại, tiền trong két. Lớp học không có két thật, nên gõ số tờ cộng lại bằng số tiền bạn đoán; ở cửa hàng thì đếm tiền thật. Làm xong cả ba việc, mở phiếu: gõ ba số bạn đoán vào cột **Phải thấy**, ba số màn hình hiện vào cột **Người làm thử ra**.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Tổng đơn 200.000đ, Sản phẩm A còn 97 cái, trong két có 500.000đ và màn hình báo **Khớp két**. Sửa cột **Phải thấy** và cột **Người làm thử ra** thành 200000, 97, 500000 thì phiếu lại báo **Bàn giao được**.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Tờ giao việc một trang, in ra để ở quầy. Bài 5 dùng lại tờ này để xem nhân sự đã sẵn sàng mở thêm điểm bán chưa.

## Khi nào được nói “tôi làm được”

- Mỗi việc có một người làm, một thời điểm và một con số phải thấy.
- Một người khác đọc tờ và tìm lại đúng cả ba số, không cần bạn nhắc.
- Người kiểm lại không phải người chốt ca.

## Cần nhớ

- Mỗi nhân viên dùng một tài khoản riêng, không dùng chung tài khoản của chủ.
- Bài này mới thử một việc thu ngân không được làm là hoàn hàng. Trước khi giao quyền thật, hãy thử những việc quan trọng khác bằng chính tài khoản của nhân viên.

---

[← Bài trước: Tạo lý do để khách mua lần tiếp theo](../../B4-tang-truong/C03-ly-do-mua-lai/README.md) · [Mục lục](../../README.md) · [Bài sau →: Mở thêm một điểm bán cần điều gì?](../../B4-tang-truong/C05-mo-diem-ban/README.md)

<sub>V3.B4.C04 · chạy trên Open Kiot bản [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
