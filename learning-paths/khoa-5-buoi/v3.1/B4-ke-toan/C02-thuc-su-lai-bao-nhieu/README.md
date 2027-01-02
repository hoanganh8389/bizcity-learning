<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Kế toán: Tối ưu chi phí, tự động hóa hệ thống › Bài 2

# Bán nhiều nhưng thực sự lãi bao nhiêu?

Cả tháng khách ra vào đều, sổ ghi bán được 9 triệu. Vậy mà trả xong tiền thuê, tiền điện, tiền giao hàng, bạn nhìn lại và tự hỏi: rốt cuộc mình lãi được mấy đồng? Bài này lấy đúng số của một cửa hàng mẫu và trừ từng khoản cho tới khi ra câu trả lời.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi tính được cửa hàng thực sự lãi bao nhiêu.”**

Bạn có phiếu tính lãi của tháng 01/2027: bán 9.000.000đ, lãi gộp 3.000.000đ, chi phí 2.000.000đ, còn lại 1.000.000đ trước thuế.

## Chuẩn bị

- Mở bản thử Open Kế Toán, đăng nhập bằng thông tin lớp học mà người phụ trách lớp đưa cho bạn: **đơn vị**, **email** và **mật khẩu**.
- Bài này dùng ba khoản chi mẫu do người phụ trách lớp nạp sẵn. Chưa thấy ở bước 2 thì báo người đó.
- Bấm nút vàng **Chọn chi nhánh** ở trên cùng, chọn **An Việt - Cửa hàng 1**. Nút đổi thành **AV01** là đúng.
- Mở phiếu bằng Excel hoặc Google Trang tính, để sẵn bên cạnh. Số từ phần mềm sang phiếu là bạn tự gõ tay.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Xem bán được bao nhiêu, lãi gộp bao nhiêu

Bấm **Báo cáo** ở trên cùng. Bấm vào và gõ `lãi gộp` ở ô **Tìm báo cáo theo tên hoặc mã** rồi bấm **Lãi gộp theo mặt hàng**. Gõ `01/01/2027` vào ô ngày đầu, `31/01/2027` vào ô ngày cuối, rồi bấm **Tìm kiếm**.

![Báo cáo Lãi gộp theo mặt hàng tháng 01/2027: doanh thu 9.000.000, giá vốn 6.000.000, lãi gộp 3.000.000](evidence/20270102T113440Z-chinh/01-lai-gop.png)

**Bạn sẽ thấy:** **Doanh thu thuần** 9.000.000 là tiền bán 60 cái. **Giá vốn** 6.000.000 là tiền bạn đã bỏ ra mua 60 cái đó. **Lãi gộp** 3.000.000 là phần chênh, chưa trừ khoản chi nào khác.

**Nếu chưa đúng:** Các ô là 0 thì xem lại hai ô ngày và chi nhánh.

### 2. Tìm những khoản đã chi để bán hàng

Bấm **Báo cáo**, gõ `chi phí` vào ô tìm, bấm **Chi tiết chi phí theo khoản mục, đơn vị**. Kiểm hai ô ngày vẫn là `01/01/2027` và `31/01/2027`, rồi bấm **Tìm kiếm**.

![Chi tiết chi phí tháng 01/2027: thuê cửa hàng 1.200.000, điện nước 300.000, giao hàng 500.000, tổng 2.000.000](evidence/20270102T113440Z-chinh/02-khoan-chi.png)

**Bạn sẽ thấy:** Ba dòng ở cột **Phát sinh Nợ**, ở báo cáo này là số tiền đã chi: **Trả tiền thuê cửa hàng** 1.200.000, **Trả tiền điện nước** 300.000, **Trả tiền giao hàng** 500.000. Dòng **Tổng cộng** là 2.000.000.

Tiền mua hàng không nằm ở đây: 60 cái đã bán đã tính trong giá vốn, 40 cái chưa bán vẫn là hàng của bạn, chưa phải chi phí.

**Nếu chưa đúng:** Bảng không có dòng nào thì ba khoản chi mẫu chưa được nạp. Báo người phụ trách lớp.

### 3. Trừ từng khoản trên phiếu

Sang phiếu. Gõ **Doanh thu** `9000000`, **Giá vốn** `6000000`, **Thuê cửa hàng** `1200000`, **Điện nước** `300000`, **Giao hàng** `500000`. Ô **Khoản chi khác** để trống.

![Phiếu tính: lãi gộp 3.000.000, cộng chi phí 2.000.000, lợi nhuận trước thuế 1.000.000](evidence/20270102T113440Z-chinh/04-result.png)

**Bạn sẽ thấy:** **Lãi gộp** 3.000.000, **Cộng chi phí** 2.000.000, **Lợi nhuận trước thuế** 1.000.000. Dòng dưới cho biết cứ bán 100.000đ thì lãi khoảng 11.111đ, chưa trừ thuế. Ô **Kiểm** còn ghi **Chưa điền đủ**.

### 4. Xem phần mềm tính ra bao nhiêu

Quay lại phần mềm. Bấm **Báo cáo**, gõ `cửa hàng` vào ô tìm, bấm **Kết quả kinh doanh theo cửa hàng**. Chọn đủ từ `01/01/2027` đến `31/01/2027`, rồi bấm **Tìm kiếm**.

![Kết quả kinh doanh theo cửa hàng, cả tháng 01/2027: doanh thu thuần 9.000.000, lãi gộp 3.000.000, lợi nhuận trước thuế 1.000.000](evidence/20270102T113440Z-chinh/03-phan-mem.png)

**Bạn sẽ thấy:** Ô lớn **Lợi nhuận trước thuế** là 1.000.000.

**Nếu chưa đúng:** Ra 7.000.000 là bạn chưa chọn đến ngày cuối tháng. Phần mềm ghi giá vốn vào ngày 31/01, xem sớm hơn thì giá vốn chưa được trừ.

### 5. So hai con số

Gõ `1000000` vào ô **Lợi nhuận trước thuế trên phần mềm** của phiếu.

![Ô Kiểm báo Khớp: lợi nhuận trước thuế trên phiếu bằng số trên phần mềm](evidence/20270102T113440Z-chinh/05-check.png)

**Bạn sẽ thấy:** Ô **Kiểm** báo **Khớp**. Bạn tự trừ tay và phần mềm tính ra cùng một số.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Doanh thu (bán được) | 9.000.000đ | 9.000.000đ |
| Giá vốn của hàng đã bán | 6.000.000đ | 6.000.000đ |
| Lãi gộp | 3.000.000đ | 3.000.000đ |
| Thuê cửa hàng | 1.200.000đ | 1.200.000đ |
| Điện nước | 300.000đ | 300.000đ |
| Giao hàng | 500.000đ | 500.000đ |
| Cộng chi phí | 2.000.000đ | 2.000.000đ |
| Lợi nhuận trước thuế | 1.000.000đ | 1.000.000đ |
| Bán 100.000đ thì lãi, trước thuế | 11.111đ | 11.111đ |
| Lợi nhuận trước thuế trên phần mềm | 1.000.000đ | 1.000.000đ |
| Ô Kiểm | Khớp | Khớp |

## Thử làm sai: quên một khoản chi

Trên phiếu, đổi ô **Giao hàng** thành `0`, như thể bạn quên mất khoản này.

![Quên tiền giao hàng: lợi nhuận trên phiếu thành 1.500.000, ô Kiểm báo Lệch](evidence/20270102T113440Z-chinh/06-quen-khoan-chi.png)

**Điều đúng phải xảy ra:** **Lợi nhuận trước thuế** nhảy lên 1.500.000, đẹp hơn sự thật 500.000đ, và ô **Kiểm** báo **Lệch**. Gõ lại `500000` để sửa. Quên hết cả ba khoản thì bạn sẽ tưởng 3.000.000đ lãi gộp là tiền lời bỏ túi.

## Đến lượt bạn (7 phút)

Tháng khác (số mẫu), cửa hàng giảm giá để bán nhiều hơn: bán 80 cái × 130.000đ, giá mua vẫn 100.000đ một cái. Thuê cửa hàng 1.200.000đ, điện nước 300.000đ, giao hàng 800.000đ, in tờ rơi 400.000đ. Hãy đoán trước: lãi hay lỗ? Lưu phiếu tháng 01/2027 lại, rồi trên một bản sao, xóa các ô vàng và điền số mới (tờ rơi ghi ở **Khoản chi khác**). Ô **Kiểm** sẽ ghi **Chưa điền đủ** vì tháng này không có số trên phần mềm để so, cứ bỏ qua. Trả lời: (1) lãi gộp bao nhiêu; (2) lợi nhuận trước thuế bao nhiêu; (3) vì sao bán nhiều hơn mà kết quả lại tệ hơn?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) Doanh thu 10.400.000đ trừ giá vốn 8.000.000đ, lãi gộp 2.400.000đ. (2) Chi phí cộng lại 2.700.000đ, nên lợi nhuận trước thuế là −300.000đ: **lỗ 300.000đ**. Ô “Bán 100.000đ thì lãi bao nhiêu” ra −2.885. (3) Mỗi cái chỉ còn lãi 30.000đ thay vì 50.000đ, trong khi tiền giao hàng tăng và có thêm tờ rơi.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu tính lãi đã điền, ghi rõ tháng 01/2027. Cuối mỗi tháng, chép phiếu ra bản mới rồi điền số của cửa hàng bạn.

## Khi nào được nói “tôi làm được”

- Doanh thu, giá vốn và ba khoản chi đều đọc từ báo cáo, cùng tháng 01/2027, cùng một cửa hàng.
- Ô Kiểm báo Khớp.
- Bạn nói được lãi gộp khác lợi nhuận ở chỗ nào, và chỉ ra được tháng bán nhiều mà vẫn lỗ.

## Cần nhớ

- 1.000.000đ là lợi nhuận **trước thuế**. Số tiền thật sự giữ lại còn phụ thuộc vào thuế của bạn: hỏi kế toán.
- Lãi không phải là tiền đang có trong két. Khách mới trả 3.000.000đ, còn nợ 6.000.000đ, nhưng cả 9.000.000đ đều đã tính là doanh thu.
- Cửa hàng thật còn có lương, kể cả công của chính bạn, hao mòn máy móc, phí ngân hàng. Thiếu khoản nào thì lãi trên phiếu cao hơn sự thật khoản đó.
- Trả tiền thuê một lần cho 6 tháng thì mỗi tháng chỉ tính một phần sáu.

---

[← Bài trước: Một đơn hàng đi từ quầy tới sổ sách thế nào?](../../B4-ke-toan/C01-don-hang-tu-quay-toi-so/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tiền đang bị lãng phí ở đâu?](../../B4-ke-toan/C03-tien-lang-phi-o-dau/README.md)

<sub>V3.1.B4.C02 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
