<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ khách hàng › Bài 2

# Khách nào đang muốn mua gì?

Khách nhắn hỏi giá rồi trôi mất giữa hàng chục tin khác. Bài này giúp bạn ghi lại từng khách đang muốn mua gì, và nói thẳng “chưa biết” khi chưa có căn cứ.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết ai đang cần mua.”**

Bạn có một khách đã ghi rõ nhu cầu trên phần mềm, và một phiếu 4 khách: 1 mới, 2 đang hỏi, 1 đã mua.

## Chuẩn bị

- Mở bản thử Open Cake. Góc trên bên trái màn hình ghi **Open CRM**, vậy là đúng chỗ.
- Phần mềm có sẵn 2 khách mẫu: **Anh Khoa - sỉ HN** và **Nguyễn Thu Hương**. Chị An và Anh Bình chỉ có trên phiếu.
- Ba bước dùng trong bài: **Mới** là vừa có tên, **Đang hỏi** là đã hỏi một món cụ thể, **Đã mua** là có hóa đơn, kể cả khi khách đang hỏi thêm món khác.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Đọc lại lời khách đã nhắn

Ở cột biểu tượng bên trái, bấm **Danh bạ** (hình tấm thẻ). Bấm vào **Anh Khoa - sỉ HN**.

![Trang của Anh Khoa trên phần mềm, bên phải là tin nhắn hỏi 20 bộ và giá sỉ](evidence/20270102T090229Z-chinh/01-start.png)

**Bạn sẽ thấy:** Trang riêng của anh Khoa. Khung **Dòng thời gian** bên phải có câu “Anh lấy 20 bộ, báo giá sỉ giúp anh nha”. Mục **Thông tin đã lưu** còn trống.

### 2. Gõ nhu cầu của khách

Bấm **Thêm thông tin**. Ô **Loại** chọn **Nhu cầu**. Ô **Giá trị** gõ `20 bộ, hỏi giá sỉ`.

![Hộp Thêm thông tin, Loại là Nhu cầu, Giá trị là 20 bộ, hỏi giá sỉ](evidence/20270102T090229Z-chinh/02-them-nhu-cau.png)

**Bạn sẽ thấy:** Nút **Lưu** sáng lên khi bạn đã gõ xong.

### 3. Lưu lại

Bấm **Lưu**.

![Mục Thông tin đã lưu của Anh Khoa có dòng Nhu cầu](evidence/20270102T090229Z-chinh/03-da-luu.png)

**Bạn sẽ thấy:** Mục **Thông tin đã lưu** có dòng **Nhu cầu**: 20 bộ, hỏi giá sỉ. Bên dưới ghi “nhập tay” kèm ngày giờ.

**Nếu chưa đúng:** Gõ nhầm thì bấm **Bỏ** ở cuối dòng rồi thêm lại. Dòng cũ vẫn xem được trong **Lịch sử**.

### 4. Gắn nhãn để dễ tìm

Bấm **Nhắn tin** ở góc phải. Trong hội thoại, bấm nhãn **Chờ phản hồi** ở hàng nhãn phía dưới. Không gõ gì vào ô nhập tin.

![Hội thoại của Anh Khoa đã có nhãn Chờ phản hồi dưới tên](evidence/20270102T090229Z-chinh/04-gan-nhan.png)

**Bạn sẽ thấy:** Nhãn **Chờ phản hồi** hiện ngay dưới tên anh Khoa.

**Nếu chưa đúng:** Bấm nhầm nhãn khác thì bấm lại nhãn đó một lần nữa để gỡ. Không thấy nhãn **Chờ phản hồi** là do bản thử đã có nhãn tự tạo của bài khác: nhờ người phụ trách máy trả dữ liệu về ban đầu.

### 5. Điền phiếu cho cả 4 khách

Mở phiếu. Cột **Nhu cầu** và **Đang ở bước** gõ lần lượt: anh Khoa `20 bộ, giá sỉ`, `Đang hỏi`. Chị Hương `Váy hoa size M`, `Đang hỏi`. Chị An `Kẹp tóc`, `Đã mua`. Anh Bình `Chưa biết`, `Mới`.

![Phiếu bốn khách: hai đang hỏi, một đã mua, một mới và chưa biết nhu cầu](evidence/20270102T090229Z-chinh/05-result.png)

**Bạn sẽ thấy:** Cả 4 dòng báo **Đủ**. Phiếu đếm 1 mới, 2 đang hỏi, 1 đã mua và 1 khách chưa biết nhu cầu.

**Nếu chưa đúng:** Dòng báo **Chọn lại bước** là do gõ sai chữ. Gõ đúng `Mới`, `Đang hỏi` hoặc `Đã mua`.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Nhu cầu đã lưu của anh Khoa | 20 bộ, hỏi giá sỉ | 20 bộ, hỏi giá sỉ |
| Nhãn của anh Khoa | Chờ phản hồi | Chờ phản hồi |
| Khách mới | 1 khách | 1 khách |
| Khách đang hỏi | 2 khách | 2 khách |
| Khách đã mua | 1 khách | 1 khách |
| Khách chưa biết nhu cầu | 1 khách | 1 khách |
| Kết quả của phiếu | Đã rõ cả 4 khách | Đã rõ cả 4 khách |

## Thử làm sai: đoán nhu cầu của khách chỉ có tên

Anh Bình mới chỉ có cái tên. Thử gõ nhu cầu của anh là `Áo khoác`, bước `Đang hỏi`.

![Dòng Anh Bình chỉ có tên mà ghi nhu cầu Áo khoác, phiếu báo chưa có căn cứ](evidence/20270102T090229Z-chinh/06-doan-nhu-cau.png)

**Điều đúng phải xảy ra:** Phiếu báo **Chưa có căn cứ, ghi Chưa biết**. Đoán sai thì lần sau bạn mời nhầm món. Sửa lại thành `Chưa biết`, bước `Mới`.

## Đến lượt bạn (7 phút)

1. Trên phần mềm, mở **Nguyễn Thu Hương**, đọc tin nhắn rồi tự ghi **Nhu cầu** và gắn nhãn **Chờ phản hồi** cho tin “Còn size M không shop?”. Giữ nguyên nhãn của anh Khoa ở bước 4. Về **Danh bạ**, bấm nhãn **Chờ phản hồi** ở hàng trên: danh sách có mấy khách?

2. Trên phiếu, anh Bình vừa nhắn. Sửa ô **Đang có gì về khách** thành `Hỏi áo khoác nam`, rồi sửa nhu cầu và bước cho đúng. Đoán trước: mấy khách đang hỏi?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

1. Nhu cầu: váy hoa size M. Danh bạ còn **2 liên hệ** mang nhãn Chờ phản hồi.

2. Nhu cầu `Áo khoác nam`, bước `Đang hỏi`. Phiếu đếm **3 đang hỏi**, 1 đã mua, 0 mới, 0 chưa biết.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu 4 khách và dòng **Nhu cầu** trên trang của từng khách. Bài sau dùng chính hai khách này để không ai bị quên trả lời.

## Khi nào được nói “tôi làm được”

- Mỗi nhu cầu bạn ghi đều chỉ ra được nó đến từ câu nhắn hay hóa đơn nào.
- Khách chưa có thông tin được ghi là “Chưa biết”, không đoán.
- Bạn ghi đúng khách, không ghi nhầm nhu cầu của người này sang người kia.

## Cần nhớ

- Khách trong bài là khách giả. Đừng gõ tên, số điện thoại của khách thật vào bản thử.
- Nhãn có sẵn trên phần mềm chưa có chữ “Đang hỏi”, nên bài này dùng **Chờ phản hồi**. Bài 4 của buổi này sẽ tự tạo nhãn riêng.

---

[← Bài trước: Có bao nhiêu khách thuộc về doanh nghiệp tôi?](../../B2-khach-hang/C01-so-khach-hang/README.md) · [Mục lục](../../README.md) · [Bài sau →: Đừng để mất một khách vì quên trả lời](../../B2-khach-hang/C03-khong-quen-khach/README.md)

<sub>V3.B2.C02 · chạy trên Open Cake bản [d0a34f13](https://github.com/hoanganh8389/open-cake/tree/d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
