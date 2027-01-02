<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ doanh số › Bài 3

# Khách nào mua gì, mua bao nhiêu?

Khách quen bước vào, bạn có nhớ lần trước họ mua gì không? Bài này lưu một khách ngay tại quầy, bán cho họ một đơn, rồi mở lại xem khách đã mua gì và hết bao nhiêu.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết khách đã mua gì.”**

Bạn có một khách mẫu với đơn 300.000đ, biết khách đến từ đâu và khách đồng ý cho lưu số để làm gì.

## Chuẩn bị

- Mở bản thử Open Kiot, màn **Bán hàng**. Chưa mở ca thì bấm **Mở ca**, tiền đầu ca `500000`.
- Khách mẫu: **Khách Mẫu 01**, số `0900000001`. Đừng dùng tên và số của khách thật.
- Khách Mẫu 01 đã có sẵn trong máy? Dùng tên và số khác, ví dụ Khách Mẫu 05, số `0900000005`.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Lưu khách tại quầy

Ở khung **Khách hàng**, bấm **+ Thêm khách**. Gõ **Số điện thoại** `0900000001`, **Tên khách** `Khách Mẫu 01`, rồi bấm **Lưu khách**.

![Hộp Thêm khách đã điền số điện thoại và tên khách mẫu](evidence/20270102T093924Z-chinh/01-start.png)

**Bạn sẽ thấy:** Hộp đóng lại, màn bán báo đã thêm Khách Mẫu 01.

### 2. Đưa hàng vào đơn của khách

Đưa 2 cái `SP-A` vào giỏ. Ở ô **Nguồn bán** phía trên, chọn **Giới thiệu**.

![Đơn có 2 Sản phẩm A, gắn Khách Mẫu 01, nguồn bán là Giới thiệu](evidence/20270102T093924Z-chinh/02-gan-khach.png)

**Bạn sẽ thấy:** Giỏ có 2 cái. Khung khách hàng ghi đúng Khách Mẫu 01.

**Nếu chưa đúng:** Ô khách đang trống thì gõ số điện thoại vào đó và chọn khách. Làm việc này **trước** khi thu tiền.

### 3. Thu tiền

Nhấn **F7**, ô **Khách đưa** gõ `300000`, bấm **Xác nhận (Enter)**.

![Đơn đã chốt, dòng Khách ghi Khách Mẫu 01](evidence/20270102T093924Z-chinh/03-chot-don.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** có dòng **Khách** là Khách Mẫu 01. Ghi số đơn, rồi bấm **Bán đơn mới (Enter)**.

### 4. Tìm lại khách

Bấm **Tổng quan**, chọn **Khách hàng**. Ở ô **Tìm khách** gõ `0900000001`, rồi bấm vào tên khách.

![Lịch sử đơn hàng của Khách Mẫu 01: 1 đơn, tổng chi 300.000](evidence/20270102T093924Z-chinh/04-result.png)

**Bạn sẽ thấy:** **Lịch sử đơn hàng** hiện 1 đơn, **Tổng chi** 300.000.

### 5. Xem khách đã mua gì

Bấm vào số đơn trong lịch sử.

![Chi tiết đơn: Khách Mẫu 01 mua 2 Sản phẩm A, tổng 300.000, nguồn bán Giới thiệu](evidence/20270102T093924Z-chinh/05-chi-tiet.png)

**Bạn sẽ thấy:** Khách đã mua 2 cái Sản phẩm A, hết 300.000đ, **Nguồn bán** là Giới thiệu.

### 6. Ghi điều khách đồng ý vào phiếu

Mở phiếu, chép lại tên khách, số đơn, hàng đã mua và hai số tiền. Hỏi khách cho lưu số để làm gì rồi ghi vào dòng **Khách đồng ý lưu số để làm gì**, ví dụ `Gọi khi đổi trả`. Dòng **Ai hỏi, hỏi ngày nào** ghi `Lan, 02/01`.

![Phiếu đã điền đủ: kiểm tiền Khớp, có ghi khách đồng ý việc gì](evidence/20270102T093924Z-chinh/06-check.png)

**Bạn sẽ thấy:** **Kiểm tiền** báo Khớp, **Kiểm phần đã điền** báo Đủ. Phần đồng ý ghi ở phiếu vì hộp thêm khách không có ô này.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số đơn của khách | 1 đơn | 1 đơn |
| Khách đã mua hết | 300.000đ | 300.000đ |
| Tên khách trên đơn | Khách Mẫu 01 | Khách Mẫu 01 |
| Số Sản phẩm A đã mua | 2 cái | 2 cái |
| Đơn đến từ đâu | Giới thiệu | Giới thiệu |
| Phiếu: kiểm tiền | Khớp | Khớp |
| Phiếu: kiểm phần đã điền | Đủ | Đủ |

## Thử làm sai: bán mà quên gắn khách

Bấm thẻ **Bán hàng**, bán tiếp 1 cái `SP-A` (150.000đ) nhưng không chọn khách. Mở lại Khách Mẫu 01, rồi mở **Tổng quan**, **Đơn hàng**.

![Danh sách đơn: đơn 150.000 ghi Khách lẻ, không thuộc về Khách Mẫu 01](evidence/20270102T093924Z-chinh/07-quen-gan-khach.png)

**Điều đúng phải xảy ra:** Phần mềm vẫn cho bán, nên bạn phải tự để ý. Đơn 150.000đ nằm ở **Khách lẻ**, còn Khách Mẫu 01 vẫn chỉ có 1 đơn, 300.000đ. Từ nay nhìn khung khách hàng trước khi thu tiền.

## Đến lượt bạn (7 phút)

Thêm **Khách Mẫu 02**, số `0900000002`. Bán cho khách này **1 cái** `SP-A` và **2 cái** `SP-B` (50.000đ một cái), nguồn bán chọn **Zalo**, khách đưa vừa đủ tiền. Mở lại khách và trả lời: khách mua gì, hết bao nhiêu, đến từ đâu? Điền thêm một phiếu mới.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Khách Mẫu 02 có 1 đơn 250.000đ, gồm 1 Sản phẩm A và 2 Túi đựng mẫu B, nguồn Zalo. Phiếu báo Khớp và Đủ.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu đã điền, cất nơi chỉ người cần dùng mới xem được. Đây là thông tin riêng của khách.

## Khi nào được nói “tôi làm được”

- Bạn tìm ra khách bằng số điện thoại và nói được khách đã mua gì, hết bao nhiêu.
- Phiếu ghi rõ khách đến từ đâu và đồng ý việc gì.
- Bạn biết vì sao đơn quên gắn khách không hiện trong lịch sử của khách.

## Cần nhớ

- Khách cho số để tiện đổi trả không có nghĩa là đồng ý nhận tin chào hàng. Chỉ dùng số đúng việc khách đã đồng ý.
- Khách lưu ở quầy bán hàng không tự hiện sang phần mềm chăm sóc khách hàng.

---

[← Bài trước: Bán xong còn bao nhiêu hàng?](../../B3-ban-hang/C02-con-bao-nhieu-hang/README.md) · [Mục lục](../../README.md) · [Bài sau →: Khi khách đổi trả, số hàng và tiền phải đúng](../../B3-ban-hang/C04-doi-tra/README.md)

<sub>V3.B3.C03 · chạy trên Open Kiot bản [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
