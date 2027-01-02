<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ công nghệ › Bài 3

# Tạo sản phẩm đầu tiên của tôi

Một món hàng của bạn đã có tên, mã và giá trong máy chưa, hay vẫn nằm trong đầu? Bài này bạn tự đưa món đầu tiên vào phần mềm, để máy tự cấp mã.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi có sản phẩm mình quản lý.”**

Bạn có món Túi giấy mẫu C, mã 100011001 do phần mềm tự cấp, giá 30.000đ. Mở lại vẫn còn nguyên.

## Chuẩn bị

- Mở bản thử Open Kế Toán và đăng nhập như ở bài 1.
- Mỗi món nằm trong ba lớp, từ rộng đến hẹp: **Ngành** › **Nhãn** › **Nhóm**. Bài mẫu dùng **Bao bì** › **Túi giấy** › **Túi cỡ nhỏ**.
- Giá mẫu: 30.000đ một cái, đã gồm thuế.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Tạo ngành hàng

Ở cột trái, bấm **Danh mục**, chọn **Danh mục hàng hoá, dịch vụ**. Bấm **Thêm ngành hàng**. Ở ô **Tên ngành**, xóa tên máy gợi ý, gõ `Bao bì`. Ô **Mã hoá** để nguyên `10`.

![Hộp thêm ngành hàng với tên Bao bì, mã hoá 10 do máy gợi ý](evidence/20270102T095748Z-chinh/01-start.png)

**Bạn sẽ thấy:** Hộp **Thêm nhóm cấp 1** có tên Bao bì và mã 10. Bấm **Ghi** để lưu.

### 2. Tạo nhãn và nhóm

Bấm **Tạo nhãn mới trong ngành này**, gõ tên `Túi giấy`, bấm **Ghi**. Bấm tiếp **Tạo nhóm mới trong nhãn này**, gõ tên `Túi cỡ nhỏ`, bấm **Ghi**. Các mã máy gợi ý để nguyên.

![Ba cột đã có Bao bì, Túi giấy và Túi cỡ nhỏ](evidence/20270102T095748Z-chinh/02-nhom.png)

**Bạn sẽ thấy:** Ba cột lần lượt có **Bao bì**, **Túi giấy**, **Túi cỡ nhỏ**.

**Nếu chưa đúng:** Nút tạo nhãn đang mờ thì bấm vào dòng **Bao bì** trước.

### 3. Đặt tên món hàng

Bấm **Thêm mặt hàng** ở phía trên. Ở ô **Tên hàng**, gõ `Túi giấy mẫu C`. Ô **Thuế suất GTGT (%)**, bài mẫu chọn `8%`.

![Món Túi giấy mẫu C, mã 100011001 do phần mềm tự sinh theo nhóm](evidence/20270102T095748Z-chinh/03-ma-tu-sinh.png)

**Bạn sẽ thấy:** Ô **Mã hàng** đã có sẵn `100011001`, kèm dòng **tự sinh theo nhóm**. Bạn không phải nghĩ mã.

### 4. Khai đơn vị và giá bán

Bấm **Tiếp tục ›**. Ô **Tên ĐVT** gõ `Cái`, nhấn **Enter**. Bấm **Tiếp tục ›** hai lần để qua phần giá mua. Bấm **Tạo bảng giá công ty**, rồi ở dòng **Bảng giá công ty**, cột **Cái**, gõ `30000`.

![Giá bán 30.000 ở dòng Bảng giá công ty, cột Cái](evidence/20270102T095748Z-chinh/04-gia-ban.png)

**Bạn sẽ thấy:** Ô giá ghi 30.000. Giá này đã gồm thuế.

### 5. Ghi rồi mở lại để kiểm

Bấm **Tiếp tục ›**, đọc lại một lượt, bấm **Ghi mặt hàng**. Trong bảng **Mặt hàng** phía dưới, bấm đúp dòng **Túi giấy mẫu C**, rồi bấm thẻ **Giá bán**.

![Mở lại món 100011001 Túi giấy mẫu C, giá bán 30.000](evidence/20270102T095748Z-chinh/05-check.png)

**Bạn sẽ thấy:** Đầu hộp ghi **100011001 — Túi giấy mẫu C**, giá 30.000. Bấm **Thoát** để đóng.

### 6. Viết thẻ hàng để dán ở kho

Mở phiếu, cột **Món của tôi** gõ lần lượt: `Mã 100011001`, `Túi giấy mẫu C`, `Cái`, `30000`, `Kho cửa hàng 1`, `Chủ cửa hàng`.

![Thẻ hàng đã điền đủ mã, tên, đơn vị, giá, kho và người được sửa giá](evidence/20270102T095748Z-chinh/06-result.png)

**Bạn sẽ thấy:** **Kết quả** báo **Thẻ hàng đủ thông tin**.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Mã hàng phần mềm tự cấp | 100011001 | 100011001 |
| Mã và tên khi mở lại | 100011001 — Túi giấy mẫu C | 100011001 — Túi giấy mẫu C |
| Giá bán khi mở lại | 30.000đ | 30.000đ |
| Kết quả thẻ hàng | Thẻ hàng đủ thông tin | Thẻ hàng đủ thông tin |

## Thử làm sai: đặt tên trùng món đã có

Bấm **Thêm mặt hàng** lần nữa. Ở ô **Tên hàng**, gõ `Sản phẩm A`, là món đã có sẵn trong máy. Chờ dòng đỏ hiện dưới ô tên, rồi bấm **Tiếp tục ›**.

![Gõ tên Sản phẩm A đã có: phần mềm báo trùng với mã SP-A và không cho sang bước sau](evidence/20270102T095748Z-chinh/07-trung-ten.png)

**Điều đúng phải xảy ra:** Dòng đỏ báo **Tên hàng trùng với mã SP-A** và phần mềm không cho sang bước sau. Nhờ vậy ở quầy và ở kho không ai chọn nhầm. Bấm **Huỷ bỏ**, máy hỏi **Bỏ mặt hàng đang nhập?** thì bấm **OK**.

## Đến lượt bạn (7 phút)

Thêm món thứ hai vào đúng nhóm **Túi cỡ nhỏ**: tên `Túi giấy mẫu D`, thuế suất `8%`, đơn vị `Cái`, giá 45.000đ. Lần này bảng giá đã có sẵn, bạn gõ giá luôn. Trước khi bấm, đoán xem máy cấp mã nào. Ghi xong, mở lại để kiểm.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Mã là 100011002, tức số tiếp theo trong cùng nhóm. Giá mở lại là 45.000đ.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Mã 100011001 và thẻ hàng đã điền. Từ nay gọi món này bằng đúng mã và tên đó ở mọi nơi.

## Khi nào được nói “tôi làm được”

- Món hàng có mã do phần mềm cấp, mở lại đúng tên và đúng giá.
- Bạn tự đoán được mã của món tiếp theo.
- Bạn nói được vì sao không nên đặt hai món cùng một tên.
- Chưa đạt nếu mới điền mà chưa bấm Ghi mặt hàng.

## Cần nhớ

- Tên, giá và thuế suất ở đây là mẫu. Món thật chịu thuế bao nhiêu, hãy hỏi kế toán của bạn.
- Món này nằm trong bản thử Open Kế Toán. Bản thử bán hàng ở các bài sau dùng danh sách hàng riêng.
- Tạo món hàng chưa làm kho có hàng. Số lượng chỉ tăng khi bạn nhập kho.

---

[← Bài trước: Tôi đang sở hữu những gì?](../../B1-cong-nghe/C02-toi-dang-so-huu-gi/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tôi có khách, có hàng, có phần mềm của mình](../../B1-cong-nghe/C04-ban-do-phan-mem/README.md)

<sub>V3.B1.C03 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
