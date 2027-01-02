<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ công nghệ › Bài 5

# Lấy lại tài sản khi cần

Nếu ngày mai máy ở quầy hỏng, bạn còn gì trong tay? Bài này lấy danh sách đơn ra một tệp Excel, mở lại xem có đủ không, rồi ghi rõ ai giữ bản sao.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết cách giữ dữ liệu, ai giúp tôi lấy lại khi cần.”**

Bạn có một tệp Excel gồm 2 đơn, tổng 350.000đ, khớp với màn hình. Kèm theo là phiếu ghi hai nơi cất và người giữ.

## Chuẩn bị

- Mở bản thử Open Kiot, đăng nhập bằng tài khoản **chủ cửa hàng** người dẫn lớp đưa. Máy cần mở được tệp Excel (Excel, LibreOffice hoặc Google Trang tính).
- Hàng mẫu: **Sản phẩm A** mã `SP-A` giá 150.000đ, **Túi đựng mẫu B** mã `SP-B` giá 50.000đ.
- Bản thử chưa có đơn nào, nên bạn bán 2 đơn mẫu trước để có dữ liệu mà xuất.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Bán đơn mẫu thứ nhất

Chọn **Quầy 1 (Q1)**, bấm **Mở ca**, tiền đầu ca `500000`, bấm **Mở ca**. Ở ô **Tìm sản phẩm** gõ `SP-A`, nhấn **Enter**, rồi làm lại lần nữa. Nhấn **F7**, ô **Khách đưa** gõ `300000`, bấm **Xác nhận (Enter)**.

![Đơn mẫu thứ nhất đã chốt, tổng 300.000 đồng](evidence/20270102T091622Z-chinh/01-start.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** ghi **Tổng** 300.000.

### 2. Bán đơn mẫu thứ hai

Bấm **Bán đơn mới (Enter)**. Tìm `SP-B`, nhấn **Enter** một lần. Nhấn **F7**, ô **Khách đưa** gõ `50000`, bấm **Xác nhận (Enter)**.

![Đơn mẫu thứ hai đã chốt, tổng 50.000 đồng](evidence/20270102T091622Z-chinh/02-don-hai.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** ghi **Tổng** 50.000. Đóng hộp.

### 3. Chép số trên màn hình

Trên thanh đầu trang, bấm **Tổng quan**, chọn **Đơn hàng**. Nhìn dòng **Tổng cộng** ở cuối bảng, chép số đơn và tổng tiền ra giấy.

![Danh sách đơn hàng, dòng Tổng cộng ghi 2 đơn và 350.000](evidence/20270102T091622Z-chinh/03-man-hinh.png)

**Bạn sẽ thấy:** Dòng **Tổng cộng** ghi **2 đơn** và 350.000.

### 4. Xuất ra Excel

Vẫn ở màn **Đơn hàng**, bấm **Xuất Excel**.

![Nút Xuất Excel ở màn Đơn hàng](evidence/20270102T091622Z-chinh/04-xuat.png)

**Bạn sẽ thấy:** Trình duyệt tải về một tệp có tên bắt đầu bằng `don-hang`. Thường nằm trong thư mục **Tải xuống** của máy.

**Nếu chưa đúng:** Không thấy tệp thì xem góc trình duyệt có hỏi cho phép tải về không.

### 5. Mở lại tệp và so với màn hình

Mở tệp vừa tải, đếm số dòng đơn và xem **Tổng tiền** ở dòng cuối. Mở phiếu, cột **Trên màn hình** gõ `2` và `350000`. Cột **Trong tệp** gõ đúng số bạn thấy trong tệp.

![Số đơn và tổng tiền trong tệp khớp với màn hình](evidence/20270102T091622Z-chinh/05-check.png)

**Bạn sẽ thấy:** Hai dòng **Số đơn** và **Tổng tiền các đơn** đều báo **Khớp**.

### 6. Giao người giữ bản sao

Chép tệp sang một nơi nữa, ví dụ ổ cứng rời. Trong phiếu, **Để ở đâu**: `Máy tính cửa hàng` và `Ổ cứng rời ở nhà`. **Ai giữ**: `Chủ cửa hàng` và `Chị Mai quản lý`. **Ngày lưu**: gõ ngày hôm nay, ví dụ `02/01/2027`, ở cả hai ô. **Khi cần lấy lại, gọi ai**: `Anh Nam giữ máy`.

![Phiếu giữ bản sao đủ hai nơi cất, người giữ và người giúp](evidence/20270102T091622Z-chinh/06-result.png)

**Bạn sẽ thấy:** **Kết quả** báo **Bản sao đã kiểm, có người giữ**.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số đơn trên màn hình | 2 đơn | 2 đơn |
| Tổng tiền trên màn hình | 350.000đ | 350.000đ |
| Số dòng đơn trong tệp Excel | 2 đơn | 2 đơn |
| Tổng tiền các đơn trong tệp Excel | 350.000đ | 350.000đ |
| Kết quả của phiếu | Bản sao đã kiểm, có người giữ | Bản sao đã kiểm, có người giữ |

## Thử làm sai: quên bỏ bộ lọc trước khi xuất

Ở màn **Đơn hàng**, gõ `0001` vào ô lọc dưới cột **Mã đơn**, rồi bấm **Xuất Excel**. Mở tệp mới tải và so với số 2 đơn, 350.000đ đã chép lúc trước.

![Tệp xuất khi còn bộ lọc chỉ có 1 đơn: phiếu báo Lệch và nhắc xuất lại](evidence/20270102T091622Z-chinh/07-tep-thieu.png)

**Điều đúng phải xảy ra:** Tệp chỉ có 1 đơn, 300.000đ. Phiếu báo **Lệch** và **Tệp chưa khớp, xuất lại**. Xóa ô lọc rồi xuất lại thì đủ 2 đơn.

## Đến lượt bạn (7 phút)

Bán thêm một đơn **3 cái** Túi đựng mẫu B, khách đưa 150.000đ. Xuất Excel lần nữa. Trước khi mở tệp, đoán xem tệp có mấy đơn và tổng bao nhiêu tiền.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Tệp có 3 đơn, tổng 500.000đ, khớp dòng **Tổng cộng** trên màn hình.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Tệp Excel ở hai nơi và phiếu ghi người giữ. Mỗi tháng làm lại một lần và ghi ngày mới.

## Khi nào được nói “tôi làm được”

- Bạn đã mở lại tệp, không chỉ bấm tải về.
- Số đơn và tổng tiền trong tệp khớp với màn hình.
- Có hai nơi cất khác nhau, mỗi nơi có tên một người.
- Bạn nói được ai sẽ giúp khi cần lấy lại dữ liệu.

## Cần nhớ

- Tệp này là danh sách đơn để xem lại. Nó chưa đưa được cả phần mềm trở về như cũ.
- Hãy hỏi người phụ trách máy: bản sao lưu cả phần mềm đang ở đâu và lần gần nhất thử lấy lại là ngày nào.
- Tệp thật sẽ có tên khách. Đừng gửi vào nhóm chat chung.

---

[← Bài trước: Tôi có khách, có hàng, có phần mềm của mình](../../B1-cong-nghe/C04-ban-do-phan-mem/README.md) · [Mục lục](../../README.md) · [Bài sau →: Có bao nhiêu khách thuộc về doanh nghiệp tôi?](../../B2-khach-hang/C01-so-khach-hang/README.md)

<sub>V3.B1.C05 · chạy trên Open Kiot bản [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
