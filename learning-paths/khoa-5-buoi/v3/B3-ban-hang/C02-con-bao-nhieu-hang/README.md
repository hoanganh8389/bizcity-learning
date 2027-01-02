<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ doanh số › Bài 2

# Bán xong còn bao nhiêu hàng?

Khách hỏi còn hàng không, bạn có trả lời ngay được không? Bài này bán 2 cái rồi xem kho còn lại bao nhiêu, và thử xem phần mềm có cho bán nhiều hơn số đang có hay không.

**15 phút · Làm trên phần mềm thử**

## Sau bài này

**“Tôi biết hàng nào còn và tránh bán quá tồn.”**

Bạn thấy kho từ 100 cái còn 98 cái, và chỉ ra được đơn nào đã lấy đi 2 cái đó.

## Chuẩn bị

- Mở bản thử Open Kiot, màn **Bán hàng**, ô **Quầy** chọn **Quầy 1 (Q1)**.
- Hàng mẫu: **Sản phẩm A**, mã `SP-A`, giá 150.000đ. Kho bắt đầu có 100 cái.
- Vừa làm bài trước nên kho còn ít hơn 100? Vẫn học được: ghi số đang thấy, bán 2 cái, số mới phải ít hơn đúng 2. Ở phần thử làm sai, gõ số nhiều hơn số còn lại 1 cái. Muốn đúng số trong bài, nhờ người phụ trách máy trả dữ liệu về ban đầu.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).

## Làm theo từng bước

### 1. Xem kho trước khi bán

Trên thanh đầu trang, bấm **Kho**, chọn **Báo cáo tồn kho**. Tìm dòng `SP-A`, đọc cột **Số lượng (ĐVT nhỏ nhất)**.

![Báo cáo tồn kho trước khi bán: Sản phẩm A còn 100](evidence/20270102T090231Z-chinh/01-start.png)

**Bạn sẽ thấy:** Sản phẩm A còn 100 cái. Ghi số này ra giấy.

### 2. Bán 2 cái

Bấm **Bán hàng**. Chưa mở ca thì bấm **Mở ca**, gõ `500000`, bấm **Mở ca** trong hộp. Tìm `SP-A`, nhấn **Enter**, làm hai lần. Nhấn **F7**, ô **Khách đưa** gõ `300000`, bấm **Xác nhận (Enter)**.

![Đơn bán 2 Sản phẩm A đã chốt, có số đơn](evidence/20270102T090231Z-chinh/02-ban-hai.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** có số đơn bắt đầu bằng `HD-` và dòng “Đơn đã lưu, tồn đã trừ.” Ghi số đơn, rồi bấm **Bán đơn mới (Enter)**.

### 3. Xem kho sau khi bán

Mở lại **Kho**, chọn **Báo cáo tồn kho**. Số chưa đổi thì bấm **Làm mới**.

![Báo cáo tồn kho sau khi bán: Sản phẩm A còn 98](evidence/20270102T090231Z-chinh/03-result.png)

**Bạn sẽ thấy:** Sản phẩm A còn 98 cái. Túi đựng mẫu B không bán nên vẫn 100.

**Nếu chưa đúng:** Số giảm nhiều hơn 2 là có đơn khác cũng bán mặt hàng này. Bước sau chỉ cho bạn từng đơn.

### 4. Tìm đơn đã lấy hàng đi

Bấm **Kho**, chọn **Thẻ kho chi tiết**. Ở ô **Tìm mã hàng** gõ `SP-A`, rồi bấm **Sản phẩm A** trong danh sách hiện ra.

![Thẻ kho của Sản phẩm A có dòng xuất 2 cái, ghi đúng số đơn vừa bán](evidence/20270102T090231Z-chinh/04-check.png)

**Bạn sẽ thấy:** Dòng **Xuất bán** ghi đúng số đơn bạn vừa bán, cột **Xuất** là 2, cột **Tồn lũy kế** còn 98.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Sản phẩm A trước khi bán | 100 cái | 100 cái |
| Sản phẩm A sau khi bán | 98 cái | 98 cái |
| Túi đựng mẫu B, không bán | 100 cái | 100 cái |
| Số xuất ghi theo đúng đơn vừa bán | 2 cái | 2 cái |

## Thử làm sai: bán 99 cái khi kho chỉ còn 98

Đưa `SP-A` vào giỏ, sửa ô số lượng thành `99`, nhấn **Enter** để ghi số, rồi nhấn **F7**. Xem xong bấm **Đã hiểu**, rồi **Xóa giỏ** và bấm tiếp **Xoá giỏ** trong hộp hỏi lại.

![Gõ bán 99 khi chỉ còn 98: phần mềm dừng lại và báo tồn chỉ còn 98](evidence/20270102T090231Z-chinh/05-ban-qua-ton.png)

**Điều đúng phải xảy ra:** Hộp thanh toán không mở. Phần mềm báo **99 → 98 Cái (tồn chỉ còn 98)** và hạ số lượng xuống 98. Chưa có đơn nào được tạo, kho vẫn 98.

## Đến lượt bạn (7 phút)

Bán **3 cái** Túi đựng mẫu B (mã `SP-B`, kho đang có 100), **Khách đưa** gõ `150000`. Trước khi mở kho, tự tính còn bao nhiêu. Sau đó đưa `SP-B` vào giỏ, sửa số lượng thành **98**, nhấn **Enter** rồi **F7**, và xem phần mềm nói gì.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Còn 97 cái. Gõ 98, nhấn Enter rồi F7, phần mềm báo tồn chỉ còn 97 và hạ số lượng xuống 97. Bấm **Xóa giỏ** rồi xác nhận, kho vẫn 97.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Số đơn vừa bán và ảnh Thẻ kho có số đơn đó. Khi kho lệch, bạn lần từ đây ra.

## Khi nào được nói “tôi làm được”

- Bạn tính đúng số còn lại trước khi mở kho.
- Bạn chỉ ra được đơn nào làm kho giảm.
- Bạn thử bán quá số còn và thấy phần mềm chặn.

## Cần nhớ

- Số trên phần mềm chỉ đúng khi mọi lần nhập, bán và trả hàng đều được ghi vào. Hàng hỏng hay thất lạc phải đếm kho mới biết.
- Đây là hàng mẫu, không phải kho thật.

---

[← Bài trước: Bán đơn hàng đầu tiên](../../B3-ban-hang/C01-ban-don-dau-tien/README.md) · [Mục lục](../../README.md) · [Bài sau →: Khách nào mua gì, mua bao nhiêu?](../../B3-ban-hang/C03-khach-mua-gi/README.md)

<sub>V3.B3.C02 · chạy trên Open Kiot bản [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
