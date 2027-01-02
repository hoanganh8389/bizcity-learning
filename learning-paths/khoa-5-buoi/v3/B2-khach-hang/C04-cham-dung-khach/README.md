<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ khách hàng › Bài 4

# Chăm đúng khách, đúng thời điểm

Gửi cùng một câu cho tất cả mọi người là cách nhanh nhất để khách chặn shop. Người đang hỏi cần một lời khác, người đã mua cần một lời khác, người đã từ chối thì không nhắn.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi có cách chăm khách phù hợp.”**

Bạn có 2 nhóm khách, 2 lời nhắn nháp lưu sẵn và một danh sách đã bỏ người từ chối.

## Chuẩn bị

- Mở bản thử Open Cake. Góc trên bên trái màn hình ghi **Open CRM**, vậy là đúng chỗ.
- Anh Khoa và chị Hương có trên phần mềm, cả hai đang hỏi hàng. Từ sau bài 2, anh Bình đã mua hàng. Chị An, anh Bình, cô Chi đều đã mua, chỉ có trên phiếu.
- Bài này chỉ lưu lời nhắn để dùng sau, không gửi cho ai.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Tạo nhãn của riêng shop

Ở cột biểu tượng bên trái, bấm **Cài đặt** (bánh răng), kéo xuống mục **Danh mục nhỏ**, rồi bấm ô **Nhãn**. Bấm **Thêm**. Ô **Tên nhãn** gõ `Đang hỏi`, ô **Màu** chọn **pri** (xanh dương), bấm **Lưu**.

![Danh mục Nhãn đã có nhãn Đang hỏi do shop tự tạo](evidence/20270102T090444Z-chinh/01-start.png)

**Bạn sẽ thấy:** Danh sách có dòng **Đang hỏi**.

**Nếu chưa đúng:** Nhãn này đã có từ lần làm trước thì bỏ qua, sang bước 2.

### 2. Gắn nhãn cho hai khách đang hỏi

Bấm **Hộp thư** (bong bóng chat). Bấm vào tin “Còn size M không shop?” của **Nguyễn Thu Hương**, rồi bấm nhãn **Đang hỏi** ở hàng nhãn phía dưới. Làm y như vậy với **Anh Khoa - sỉ HN**.

![Hai hội thoại của Anh Khoa và Nguyễn Thu Hương đều có nhãn Đang hỏi](evidence/20270102T090444Z-chinh/02-gan-nhan.png)

**Bạn sẽ thấy:** Nhãn **Đang hỏi** hiện dưới tên của cả hai khách. Các nhãn có sẵn đã nhường chỗ cho nhãn shop tự tạo.

### 3. Lọc ra nhóm đang hỏi

Bấm **Danh bạ** (tấm thẻ), rồi bấm nhãn **Đang hỏi** ở hàng trên cùng.

![Danh bạ lọc theo nhãn Đang hỏi còn 2 liên hệ](evidence/20270102T090444Z-chinh/03-loc-nhom.png)

**Bạn sẽ thấy:** Nhãn chuyển sang màu xanh và danh sách còn đúng **2 liên hệ**.

### 4. Viết sẵn hai lời nhắn

Bấm **Cài đặt**, kéo xuống mục **Danh mục nhỏ**, rồi bấm ô **Tin nhắn nhanh**. Bấm **Thêm**, gõ hai ô **Tên** và **Nội dung**, để trống ô **Phím tắt**, bấm **Lưu**. Làm hai lần:

- Tên `Lời 1 - Khách đang hỏi`, nội dung `Chào {ten_khach}, món bạn hỏi shop đã ghi lại. Bạn cần thêm ảnh hay số đo thì nhắn shop nhé.`
- Tên `Lời 2 - Khách đã mua`, nội dung `Chào {ten_khach}, cảm ơn bạn đã mua ở shop. Đồ dùng có vừa ý không? Cần đổi size thì nhắn shop nhé.`

Gõ nguyên chữ `{ten_khach}` kể cả hai dấu ngoặc: đó là chỗ dành cho tên khách.

![Danh mục Tin nhắn nhanh có hai lời nhắn: một cho khách đang hỏi, một cho khách đã mua](evidence/20270102T090444Z-chinh/04-loi-nhan.png)

**Bạn sẽ thấy:** Danh sách có 2 dòng, mỗi dòng một lời nhắn. Chưa có gì được gửi đi.

### 5. Chọn ai nhận lời nào

Mở phiếu. Cột **Gửi lời số**: khách **Đang hỏi** gõ `1`, khách **Đã mua** gõ `2`. Anh Bình đã từ chối nên **để trống**.

![Phiếu chọn lời nhắn cho 5 khách, Anh Bình từ chối nên bị loại](evidence/20270102T090444Z-chinh/05-result.png)

**Bạn sẽ thấy:** 2 khách nhận lời 1, 2 khách nhận lời 2. Dòng anh Bình báo **Loại, không nhắn**.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Khách mang nhãn Đang hỏi trên phần mềm | 2 khách | 2 khách |
| Lời nhắn đã lưu | 2 lời | 2 lời |
| Khách đang hỏi, nhận lời 1 | 2 khách | 2 khách |
| Khách đã mua, nhận lời 2 | 2 khách | 2 khách |
| Khách bị loại vì từ chối | 1 khách | 1 khách |
| Kết quả của phiếu | Đúng người, đúng lời nhắn | Đúng người, đúng lời nhắn |

## Thử làm sai: nhắn cho người đã từ chối

Trên phiếu, gõ `2` vào dòng anh Bình.

![Chọn lời 2 cho Anh Bình đã từ chối, phiếu báo Sai](evidence/20270102T090444Z-chinh/06-nhan-nguoi-tu-choi.png)

**Điều đúng phải xảy ra:** Phiếu báo **Sai: khách đã từ chối** và nhắc phải bỏ người này. Xóa số `2` để sửa. Anh Bình từng mua hàng, nhưng đã nói không thì mình tôn trọng.

## Đến lượt bạn (7 phút)

1. Chị An vừa nhắn: “Đừng gửi tin cho chị nữa nhé.” Sửa hai ô ở dòng chị An: **Cho phép nhắn tin?** và **Gửi lời số**. Anh Bình để trống như bước 5. Đoán trước: còn mấy người nhận tin, mấy người bị loại?

2. Trên phần mềm, tự viết thêm **lời 3** dành riêng cho khách hỏi size, lưu vào **Tin nhắn nhanh**. Nói bằng lời của bạn: vì sao lời này không gửi cho khách đã mua?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

1. Dòng chị An: **Cho phép nhắn tin?** sửa thành `Từ chối`, xóa số ở **Gửi lời số**. Còn **3 người nhận** (2 lời 1, 1 lời 2), **2 người bị loại**.

2. Danh sách có **3 lời nhắn**. Khách đã mua không còn chờ câu trả lời về size, họ cần được hỏi thăm món đã mua.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Hai lời nhắn nằm trong **Tin nhắn nhanh** và phiếu chọn người nhận. Khi cần, mở phiếu trước để biết ai không được nhắn.

## Khi nào được nói “tôi làm được”

- Hai nhóm nhận hai lời khác nhau.
- Người từ chối không nằm trong danh sách nhận.
- Bạn giải thích được vì sao chọn nhóm đó và lời đó.

## Cần nhớ

- Ở bản này, phần mềm chưa tự chặn người từ chối. Chính bạn phải kiểm trên phiếu trước khi nhắn.
- Khi shop có nhãn riêng, các nhãn có sẵn như **Khách VIP** không hiện nữa. Cần thì tạo lại trong **Nhãn**.

---

[← Bài trước: Đừng để mất một khách vì quên trả lời](../../B2-khach-hang/C03-khong-quen-khach/README.md) · [Mục lục](../../README.md) · [Bài sau →: Nhìn được cơ hội bán hàng mỗi ngày](../../B2-khach-hang/C05-bang-co-hoi/README.md)

<sub>V3.B2.C04 · chạy trên Open Cake bản [d0a34f13](https://github.com/hoanganh8389/open-cake/tree/d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
