<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Tăng trưởng và nhân bản › Bài 2

# Bán thêm cho mỗi khách thay vì tìm khách mới

Tìm một khách mới thường tốn công hơn mời khách đang đứng trước mặt lấy thêm một món. Nhưng mời thêm rồi thì đơn hàng tăng được bao nhiêu? Bài này bán thử hai đơn rồi tính ra con số.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết cách thử tăng giá trị mỗi đơn.”**

Bạn có một câu mời khách và con số trung bình mỗi đơn: 175.000đ, so với 150.000đ khi chưa mời thêm.

## Chuẩn bị

- Mở bản thử Open Kiot, vào màn **Bán hàng**. Chọn **Quầy 1 (Q1)** và **Mở ca** với `500000`.
- Hàng mẫu: **Sản phẩm A** (`SP-A`) giá 150.000đ, **Túi đựng mẫu B** (`SP-B`) giá 50.000đ.
- Hôm nay đã bán thử đơn khác? Nhờ người phụ trách máy trả dữ liệu về ban đầu, nếu không màn **Tổng quan** sẽ cộng cả các đơn đó.
- Chưa quen bán trên phần mềm? Làm bài [Bán đơn hàng đầu tiên](../../B3-ban-hang/C01-ban-don-dau-tien/README.md) trước.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Bán đơn thứ nhất, không mời thêm

Ở ô **Tìm sản phẩm**, gõ `SP-A`, nhấn **Enter**. Nhấn **F7**, gõ **Khách đưa** `200000`, bấm **Xác nhận (Enter)**.

![Hóa đơn thứ nhất: một Sản phẩm A, tổng 150.000 đồng](evidence/20270102T093035Z-chinh/01-start.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** ghi **Tổng** 150.000. Đây là mức để so sánh.

**Nếu chưa đúng:** Nút **Xác nhận** mờ nghĩa là khách đưa chưa đủ tiền. Xem lại số ở ô **Khách đưa**.

### 2. Mời khách thứ hai lấy thêm túi

Bấm **Bán đơn mới (Enter)**. Thêm `SP-A`. Nói thử thành tiếng: “Anh chị lấy thêm túi đựng 50.000đ nhé?”. Khách đồng ý thì thêm `SP-B`.

![Giỏ của đơn thứ hai có Sản phẩm A và Túi đựng mẫu B, tổng thanh toán 200.000 đồng](evidence/20270102T093035Z-chinh/02-moi-them.png)

**Bạn sẽ thấy:** Giỏ có 2 món. **Tổng thanh toán** từ 150.000 lên 200.000. Khách nói không thì thôi, bạn vẫn bán như đơn thứ nhất.

### 3. Thu tiền đơn thứ hai

Nhấn **F7**, gõ **Khách đưa** `200000`, bấm **Xác nhận (Enter)**.

![Hóa đơn thứ hai: tổng 200.000 đồng](evidence/20270102T093035Z-chinh/03-don-hai.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** ghi **Tổng** 200.000.

### 4. Xem tổng của hai đơn

Đóng hộp vừa xong. Trên thanh đầu trang, bấm **Tổng quan**, rồi chọn dòng **Tổng quan** có hình cột. Để khoảng ngày là **Hôm nay**.

![Màn Tổng quan hôm nay: 2 đơn, tổng doanh thu 350.000 đồng](evidence/20270102T093035Z-chinh/04-tong-quan.png)

**Bạn sẽ thấy:** **Số đơn** là 2. **Tổng doanh thu** là 350.000.

### 5. Tính trung bình mỗi đơn trên phiếu

Mở phiếu. Đơn 1 gõ `150000`. Đơn 2 gõ `200000` và `x` ở cột lấy thêm món. **Số đơn trên phần mềm** gõ `2`. **Một đơn khi chưa mời thêm** gõ `150000`.

![Phiếu tính ra trung bình mỗi đơn 175.000 đồng, tăng thêm 25.000 đồng](evidence/20270102T093035Z-chinh/05-result.png)

**Bạn sẽ thấy:** **Trung bình mỗi đơn** ra 175.000. **Trung bình tăng thêm** là 25.000. So lại với màn **Tổng quan**: cuộn xuống dưới biểu đồ, khối **Theo kênh** cũng ghi **TB 175.000**.

### 6. Ghi câu mời và điều chưa biết

Ô **Câu mời khách** ghi câu bạn vừa nói. Ô **Giá vốn của món mời thêm** gõ `chưa biết`.

![Phiếu có câu mời khách, giá vốn ghi chưa biết và ô kết quả nhắc chưa biết lãi](evidence/20270102T093035Z-chinh/06-check.png)

**Bạn sẽ thấy:** Ô **Kết quả** báo **Đơn trung bình tăng, chưa biết lãi**. Muốn biết lãi, phải hỏi được túi đựng nhập vào bao nhiêu tiền.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Đơn không mời thêm | 150.000đ | 150.000đ |
| Đơn có lấy thêm túi | 200.000đ | 200.000đ |
| Số đơn trên phần mềm | 2 đơn | 2 đơn |
| Tổng doanh thu trên phần mềm | 350.000đ | 350.000đ |
| Trung bình mỗi đơn (phiếu) | 175.000đ | 175.000đ |
| Trung bình tăng thêm (phiếu) | 25.000đ | 25.000đ |
| Kết quả của phiếu | Đơn trung bình tăng, chưa biết lãi | Đơn trung bình tăng, chưa biết lãi |

## Thử làm sai: chỉ tính đơn đẹp

Giữ nguyên phiếu đang làm. Tải thêm một phiếu mới để thử: Đơn 1 gõ `200000` và `x`, bỏ quên đơn 150.000đ. **Số đơn trên phần mềm** vẫn gõ `2`, **Một đơn khi chưa mời thêm** gõ `150000`.

![Phiếu chỉ ghi đơn 200.000 đồng nên ô kết quả báo số đơn chưa khớp phần mềm](evidence/20270102T093035Z-chinh/07-bo-sot-don.png)

**Điều đúng phải xảy ra:** Trung bình nhảy lên 200.000, nhìn rất đẹp. Nhưng ô **Kết quả** báo **Số đơn chưa khớp phần mềm**. Phải tính cả khách không mua thêm thì số mới thật.

## Đến lượt bạn (7 phút)

Bán thêm hai đơn nữa trong cùng ca. Đơn 3: 2 Sản phẩm A và 1 túi. Đơn 4: 1 Sản phẩm A, khách không lấy túi. Đoán trước trung bình của cả 4 đơn, rồi mở lại **Tổng quan** và điền tiếp vào phiếu để kiểm.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Đơn 3 là 350.000đ, đơn 4 là 150.000đ. **Tổng quan** ghi 4 đơn, 850.000đ. Nhớ sửa **Số đơn trên phần mềm** thành `4`. Trung bình mỗi đơn 212.500đ, tăng thêm 62.500đ.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu có câu mời và con số trung bình mỗi đơn. Bài 5 của buổi này dùng lại nó khi chọn việc thử cho tuần tới.

## Khi nào được nói “tôi làm được”

- Số đơn và tổng tiền trên phiếu khớp màn **Tổng quan**.
- Bạn tự tính được trung bình: tổng tiền chia cho số đơn.
- Bạn nói được vì sao đơn lớn hơn chưa chắc đã lãi hơn.

## Cần nhớ

- Mời một lần, khách từ chối thì dừng. Không ép, không tự bỏ thêm món vào giỏ.
- Hai đơn mẫu chỉ để tập cách tính. Ở cửa hàng thật, hãy ghi ít nhất một tuần trước khi kết luận.

---

[← Bài trước: Làm sao khách cũ quay lại?](../../B4-tang-truong/C01-khach-cu-quay-lai/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tạo lý do để khách mua lần tiếp theo](../../B4-tang-truong/C03-ly-do-mua-lai/README.md)

<sub>V3.B4.C02 · chạy trên Open Kiot bản [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
