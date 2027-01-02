<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › POS: Tối đa hóa doanh số › Bài 3

# Tăng giá trị mỗi đơn và tạo cơ hội khách quay lại

Khách trả tiền xong, ra tới cửa mới quay lại: “Ủa shop có bán túi đựng không?”. Có chứ, mà lúc nãy không ai nhắc. Khách đi rồi, bạn cũng không biết họ là ai để lần sau mời lại.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết mời thêm đúng lúc và giữ được lý do để khách quay lại.”**

Bạn có một câu mời, con số trung bình mỗi đơn 175.000đ so với 150.000đ khi chưa mời, và một khách đã lưu kèm việc sẽ làm để chăm lại.

## Chuẩn bị

- Mở bản thử Open Kiot, màn **Bán hàng**. Chọn **Quầy 1 (Q1)**, bấm **Mở ca** với `500000`.
- Hàng mẫu: **Sản phẩm A** (`SP-A`) giá 150.000đ, **Túi đựng mẫu B** (`SP-B`) giá 50.000đ.
- Hôm nay đã bán thử đơn khác thì nhờ người phụ trách máy trả dữ liệu về ban đầu, nếu không màn **Tổng quan** sẽ cộng cả các đơn đó.
- Khách mẫu: **Khách Mẫu 01**, số `0900000001`. Đừng dùng tên và số của khách thật.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Soạn món mời và câu mời

Mở phiếu. Ở dòng **Sản phẩm A**, ô **Món mời thêm** gõ `Túi đựng mẫu B`, ô **Câu mời khách** gõ `Bạn lấy thêm túi 50.000đ nhé?`.

![Phiếu đã ghi món mời thêm là túi đựng và câu mời khách](evidence/20270102T141820Z-chinh/01-start.png)

**Bạn sẽ thấy:** Món mời và câu mời nằm cùng một dòng, ai đứng quầy cũng đọc được. Danh sách này do bạn tự soạn: phần mềm không tự gợi ý món mua kèm cho bạn.

### 2. Bán đơn thứ nhất, chưa mời gì

Ở ô **Tìm sản phẩm**, gõ `SP-A`, nhấn **Enter**. Nhấn **F7**, ô **Khách đưa** gõ `200000`, bấm **Xác nhận (Enter)**, rồi bấm **Bán đơn mới (Enter)**.

![Hóa đơn thứ nhất: một Sản phẩm A, tổng 150.000 đồng](evidence/20270102T141820Z-chinh/02-don-mot.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** ghi **Tổng** 150.000. Đây là mức để so sánh.

### 3. Lưu khách rồi mời thêm túi

Khách thứ hai cũng mua 1 cái `SP-A`. Hỏi khách: “Cho shop lưu số để hỏi thăm hàng đã mua nhé?”. Khách đồng ý rồi mới bấm **+ Thêm khách**, gõ **Số điện thoại** `0900000001`, **Tên khách** `Khách Mẫu 01`, bấm **Lưu khách**.

Đưa `SP-A` vào giỏ, đọc thành tiếng câu mời của bạn. Khách đồng ý thì thêm `SP-B`. Nhấn **F7**, ô **Khách đưa** gõ `200000`, bấm **Xác nhận (Enter)**, rồi bấm **Bán đơn mới (Enter)**.

![Giỏ của Khách Mẫu 01 có Sản phẩm A và Túi đựng mẫu B, tổng thanh toán 200.000 đồng](evidence/20270102T141820Z-chinh/03-moi-them.png)

**Bạn sẽ thấy:** Trước khi thu tiền, **Tổng thanh toán** từ 150.000 lên 200.000 và ô **Tên KH** ghi Khách Mẫu 01. Khách nói không thì thôi, bạn vẫn bán như đơn thứ nhất.

**Nếu chưa đúng:** Ô **Tên KH** còn ghi “Bán cho người tiêu dùng” là đơn chưa gắn khách. Gõ số điện thoại vào ô **Khách hàng** rồi chọn khách, làm **trước** khi thu tiền.

### 4. Xem lại khách đã mua gì

Bấm **Tổng quan**, chọn **Khách hàng**. Ở ô **Tìm khách** gõ `0900000001`, bấm vào tên khách, rồi bấm vào số đơn trong lịch sử. Xem xong bấm **Đóng**.

![Đơn của Khách Mẫu 01: một Sản phẩm A, một Túi đựng mẫu B, tổng 200.000](evidence/20270102T141820Z-chinh/04-khach.png)

**Bạn sẽ thấy:** Khách Mẫu 01 mua 1 Sản phẩm A và 1 Túi đựng mẫu B, hết 200.000đ. Lần sau khách ghé, bạn có chuyện để hỏi thăm.

### 5. Xem tổng của hai đơn

Bấm **Tổng quan**, rồi chọn dòng **Tổng quan**. Để khoảng ngày là **Hôm nay**.

![Màn Tổng quan hôm nay: 2 đơn, tổng doanh thu 350.000 đồng](evidence/20270102T141820Z-chinh/05-tong-quan.png)

**Bạn sẽ thấy:** **Số đơn** là 2. **Tổng doanh thu** là 350.000.

### 6. Tính xem mời thêm được gì

Trên phiếu: **Đơn 1** gõ `150000`, **Đơn 2** gõ `200000` và `x` ở cột bên cạnh. **Số đơn trên phần mềm** gõ `2`, **Một đơn khi chưa mời thêm** gõ `150000`, **Giá mua vào của món mời thêm** gõ `chưa biết`.

Phần khách: **Tên khách trên phần mềm** gõ `Khách Mẫu 01`. **Khách đã mua gì, hết bao nhiêu** gõ `1 Sản phẩm A, 1 túi, 200.000đ`. **Khách đồng ý cho shop nhắn về việc gì** gõ `Hỏi thăm hàng đã mua`, đúng việc bạn đã hỏi ở bước 3. **Việc sẽ làm và ngày làm** gõ `Hỏi túi có vừa không, 09/01`.

![Phiếu: trung bình mỗi đơn 175.000 đồng, tăng thêm 25.000, phần khách đã đủ](evidence/20270102T141820Z-chinh/06-check.png)

**Bạn sẽ thấy:** **Trung bình mỗi đơn** 175.000, **Trung bình tăng thêm** 25.000. Kết quả các đơn báo **Đơn trung bình tăng, chưa biết lãi**, phần khách báo **Đủ để chăm lại khách**. Muốn biết lãi, phải hỏi được túi nhập vào bao nhiêu tiền.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Đơn không mời thêm | 150.000đ | 150.000đ |
| Đơn có lấy thêm túi | 200.000đ | 200.000đ |
| Khách Mẫu 01 đã mua hết | 200.000đ | 200.000đ |
| Số đơn trên phần mềm | 2 đơn | 2 đơn |
| Tổng doanh thu trên phần mềm | 350.000đ | 350.000đ |
| Trung bình mỗi đơn (phiếu) | 175.000đ | 175.000đ |
| Trung bình tăng thêm (phiếu) | 25.000đ | 25.000đ |
| Phiếu: kết quả các đơn | Đơn trung bình tăng, chưa biết lãi | Đơn trung bình tăng, chưa biết lãi |
| Phiếu: kết quả phần khách | Đủ để chăm lại khách | Đủ để chăm lại khách |

## Thử làm sai: chỉ tính đơn đẹp

Trên phiếu, xóa số ở **Đơn 1**, như thể bạn bỏ quên đơn 150.000đ. Các ô khác giữ nguyên.

![Phiếu chỉ còn đơn 200.000 đồng nên báo số đơn chưa khớp phần mềm](evidence/20270102T141820Z-chinh/07-bo-sot-don.png)

**Điều đúng phải xảy ra:** **Tổng tiền các đơn** còn 200.000, **Số đơn đã ghi vào phiếu** còn 1. **Trung bình mỗi đơn** nhảy lên 200.000 và **Trung bình tăng thêm** lên 50.000, nhìn rất đẹp. Nhưng **Kết quả các đơn** báo **Số đơn chưa khớp phần mềm**. Phải tính cả khách không mua thêm thì số mới thật. Gõ lại `150000` để sửa.

## Đến lượt bạn (7 phút)

Bán thêm hai đơn nữa trong cùng ca. Đơn 3: 2 Sản phẩm A và 1 túi. Đơn 4: 1 Sản phẩm A, khách không lấy túi. Đoán trước trung bình của cả 4 đơn, rồi mở lại **Tổng quan** và điền tiếp vào phiếu để kiểm.

Cuối cùng, nghĩ về cửa hàng của bạn: ở dòng trống dưới **Sản phẩm A**, ghi một món khách hay mua, một món đi kèm hợp lý và câu mời bằng giọng của bạn.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Đơn 3 là 350.000đ, đơn 4 là 150.000đ. **Tổng quan** ghi 4 đơn, 850.000đ. Nhớ sửa **Số đơn trên phần mềm** thành `4`. Trung bình mỗi đơn 212.500đ, tăng thêm 62.500đ.

Đừng nhận hết 62.500đ là nhờ lời mời. Hai túi mời thêm được 100.000đ, chia 4 đơn là 25.000đ. 37.500đ còn lại là vì khách ở đơn 3 tự mua 2 Sản phẩm A.

Món mời kèm của bạn thì không có đáp án chung. Câu mời tốt là câu ngắn, nói rõ món gì, giá bao nhiêu, và món đó thật sự dùng cùng món khách đang cầm.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu có câu mời, con số trung bình mỗi đơn và việc sẽ làm với khách. Bên trong có thông tin khách, nên cất nơi chỉ người cần dùng mới xem được.

## Khi nào được nói “tôi làm được”

- Số đơn và tổng tiền trên phiếu khớp màn **Tổng quan**.
- Bạn tự tính được trung bình: tổng tiền chia cho số đơn.
- Bạn tìm lại được khách bằng số điện thoại và nói được họ đã mua gì.
- Bạn nói được vì sao đơn lớn hơn chưa chắc đã lãi hơn.

## Cần nhớ

- Mời một lần, khách từ chối thì dừng. Không ép, không tự bỏ thêm món vào giỏ.
- Khách cho số để tiện đổi trả không có nghĩa là đồng ý nhận tin chào hàng. Chỉ nhắn đúng việc khách đã đồng ý.
- Hai đơn mẫu chỉ để tập cách tính. Ở cửa hàng thật, hãy ghi ít nhất một tuần trước khi kết luận.

---

[← Bài trước: Biết hàng nào còn để không bỏ lỡ đơn](../../B3-pos/C02-con-bao-nhieu-hang/README.md) · [Mục lục](../../README.md) · [Bài sau →: Không thất thoát tiền khi đổi trả](../../B3-pos/C04-khong-that-thoat-khi-doi-tra/README.md)

<sub>V3.1.B3.C03 · chạy trên Open Kiot bản [60d4842c](https://github.com/hoanganh8389/open-kiot/tree/60d4842cf72cab2302deb26784cb4e38c6c237d5) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
