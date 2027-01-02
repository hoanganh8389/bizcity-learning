<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › POS: Tối đa hóa doanh số › Bài 2

# Biết hàng nào còn để không bỏ lỡ đơn

Khách nhắn: “Mẫu này còn không shop?”. Bạn chạy ra kho đếm, lúc quay lại thì khách đã hỏi chỗ khác. Lần khác bạn trả lời còn, tới khi lấy hàng mới biết đã hết từ hôm qua. Làm sao trả lời được ngay mà vẫn đúng?

**15 phút · Làm trên phần mềm thử**

## Sau bài này

**“Tôi trả lời được hàng nào còn, còn bao nhiêu.”**

Bạn thấy Sản phẩm A từ 100 cái còn 98 cái, và chỉ ra được đơn nào đã lấy đi 2 cái đó.

## Chuẩn bị

- Mở bản thử Open Kiot, màn **Bán hàng**, ô **Quầy** chọn **Quầy 1 (Q1)**.
- Hàng mẫu: **Sản phẩm A** (`SP-A`) giá 150.000đ và **Túi đựng mẫu B** (`SP-B`) giá 50.000đ. Kho bắt đầu có 100 cái mỗi loại.
- Kho đang ít hơn 100 vì bạn vừa làm bài khác? Vẫn học được: ghi số đang thấy, bán 2 cái, số mới phải ít hơn đúng 2.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).

## Làm theo từng bước

### 1. Khách hỏi còn hàng, xem ngay tại quầy

Chưa mở ca thì bấm **Mở ca**, gõ `500000`, bấm **Mở ca** trong hộp. Bấm vào ô **Tìm sản phẩm** rồi gõ `SP`, chưa nhấn Enter.

![Gõ SP ở ô Tìm sản phẩm: cột Tồn kho bán của Sản phẩm A ghi 100](evidence/20270102T140131Z-chinh/01-start.png)

**Bạn sẽ thấy:** Danh sách hiện ra hai mặt hàng. Cột **Tồn kho bán** của Sản phẩm A ghi 100. Vậy là bạn trả lời khách được rồi, không cần chạy ra kho. Ghi số này ra giấy.

### 2. Bán 2 cái

Gõ lại cho đủ `SP-A`, nhấn **Enter**, làm hai lần. Nhấn **F7**, ô **Khách đưa** gõ `300000`, bấm **Xác nhận (Enter)**.

![Đơn bán 2 Sản phẩm A đã chốt, có số đơn và dòng tồn đã trừ](evidence/20270102T140131Z-chinh/02-ban-hai.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** có số đơn bắt đầu bằng `HD-` và dòng “Đơn đã lưu, tồn đã trừ.” Ghi số đơn, rồi bấm **Bán đơn mới (Enter)**.

### 3. Xem kho sau khi bán

Trên thanh đầu trang, bấm **Kho**, chọn **Báo cáo tồn kho**. Tìm dòng `SP-A`, đọc cột **Số lượng (ĐVT nhỏ nhất)**.

![Báo cáo tồn kho sau khi bán: Sản phẩm A còn 98, Túi đựng mẫu B vẫn 100](evidence/20270102T140131Z-chinh/03-result.png)

**Bạn sẽ thấy:** Sản phẩm A còn 98 cái. Túi đựng mẫu B không bán nên vẫn 100.

**Nếu chưa đúng:** Số chưa đổi thì bấm **Làm mới**. Số giảm nhiều hơn 2 là có đơn khác cũng bán mặt hàng này, bước sau chỉ cho bạn từng đơn.

### 4. Tìm đơn đã lấy hàng đi

Bấm **Kho**, chọn **Thẻ kho chi tiết**. Ở ô **Tìm mã hàng** gõ `SP-A`, rồi bấm **Sản phẩm A** trong danh sách hiện ra.

![Thẻ kho của Sản phẩm A có dòng xuất 2 cái, ghi đúng số đơn vừa bán](evidence/20270102T140131Z-chinh/04-check.png)

**Bạn sẽ thấy:** Dòng **Xuất bán** ghi đúng số đơn bạn vừa bán, cột **Xuất** là 2, cột **Tồn lũy kế** còn 98.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Sản phẩm A trước khi bán | 100 cái | 100 cái |
| Sản phẩm A sau khi bán | 98 cái | 98 cái |
| Túi đựng mẫu B, không bán | 100 cái | 100 cái |
| Số xuất ghi theo đúng đơn vừa bán | 2 cái | 2 cái |

## Thử làm sai: nhận bán 99 cái khi kho chỉ còn 98

Bấm **Bán hàng**, đưa `SP-A` vào giỏ, sửa ô số lượng thành `99` rồi nhấn **F7**. Xem xong bấm **Đã hiểu**, bấm **Xóa giỏ** và xác nhận **Xoá giỏ**.

![Gõ bán 99 khi chỉ còn 98: phần mềm dừng lại và báo tồn chỉ còn 98](evidence/20270102T140131Z-chinh/05-ban-qua-ton.png)

**Điều đúng phải xảy ra:** Hộp thanh toán không mở. Phần mềm báo **99 → 98 Cái (tồn chỉ còn 98)** và hạ số lượng trong giỏ xuống 98, tiền hàng cũng tính lại theo 98 cái. Chưa có đơn nào được tạo, kho vẫn 98. Bạn biết thiếu hàng trước khi nhận tiền của khách.

## Đến lượt bạn (7 phút)

Khách mua **3 cái** Túi đựng mẫu B (`SP-B`, kho đang có 100) và đưa `150000`. Trước khi xem kho, tự tính còn bao nhiêu. Bán xong, gõ `SP-B` ở ô **Tìm sản phẩm** để kiểm.

Sau đó thử nhận một khách muốn mua **98 cái**: đưa `SP-B` vào giỏ, sửa số lượng thành `98`, nhấn **F7**. Phần mềm nói gì, và bạn sẽ trả lời khách thế nào?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Còn 97 cái. Gõ 98 thì phần mềm báo tồn chỉ còn 97 và hạ xuống 97. Bạn báo khách còn 97 cái, hỏi có lấy trước số này không. Bấm **Đã hiểu**, **Xóa giỏ** rồi xác nhận, kho vẫn 97.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Số đơn vừa bán và ảnh Thẻ kho có số đơn đó. Khi kho lệch, bạn lần từ đây ra.

## Khi nào được nói “tôi làm được”

- Bạn đọc được số còn lại ngay ở màn bán hàng.
- Bạn tính đúng số còn lại trước khi mở kho, và chỉ ra được đơn nào làm kho giảm.
- Bạn thử bán quá số còn và thấy phần mềm dừng lại, hạ xuống đúng số còn.

## Cần nhớ

- Số trên phần mềm chỉ đúng khi mọi lần nhập, bán và trả hàng đều được ghi vào. Hàng hỏng hay thất lạc phải đếm kho mới biết.
- Đây là hàng mẫu, không phải kho thật.

---

[← Bài trước: Tự bán được đơn hàng đầu tiên](../../B3-pos/C01-ban-don-dau-tien/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tăng giá trị mỗi đơn và tạo cơ hội khách quay lại](../../B3-pos/C03-tang-gia-tri-moi-don/README.md)

<sub>V3.1.B3.C02 · chạy trên Open Kiot bản [60d4842c](https://github.com/hoanganh8389/open-kiot/tree/60d4842cf72cab2302deb26784cb4e38c6c237d5) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
