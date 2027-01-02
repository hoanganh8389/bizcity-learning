<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Tăng trưởng và nhân bản › Bài 1

# Làm sao khách cũ quay lại?

Ai cũng lo tìm khách mới, trong khi có khách từng mua rồi lặng lẽ không quay lại. Bài này tìm ra đúng những người đó và viết cho họ một lời mời tử tế.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi xác định được nhóm khách cũ cần chăm.”**

Bạn có danh sách 2 trong 5 khách lâu chưa mua, một lời mời nháp, và một mục tiêu có ngày đếm lại.

## Chuẩn bị

- Phiếu có 5 khách với số ngày chưa mua lại. Đó là số mẫu, không khớp tin nhắn của anh Khoa trên phần mềm. Với cửa hàng thật, khách đang chờ bạn trả lời thì trả lời trước, đừng gửi lời mời này.
- Mở bản thử Open Cake. Góc trên bên trái màn hình ghi **Open CRM**, vậy là đúng chỗ.
- Trong hai khách cần mời, anh Khoa có trên phần mềm, cô Chi chỉ có trên phiếu.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Chọn mốc ngày

Mở phiếu. Ô **Quá bao nhiêu ngày là lâu?** gõ `30`.

![Phiếu 5 khách, mốc 30 ngày, có 2 khách lâu chưa mua](evidence/20270102T090721Z-chinh/01-start.png)

**Bạn sẽ thấy:** Phiếu đếm **2 khách** quá mốc: anh Khoa 42 ngày, cô Chi 65 ngày. Anh Bình đã từ chối nhận tin nên báo **Loại, không nhắn**. Ô **Kết quả** ghi **Xem lại cột Mời**, bước 2 sẽ làm.

### 2. Đánh dấu người được mời

Cột **Mời** gõ `x` cho anh Khoa và cô Chi. Các dòng khác để trống.

![Đánh dấu mời Anh Khoa và Cô Chi, Anh Bình từ chối nên bị loại](evidence/20270102T090721Z-chinh/02-chon-moi.png)

**Bạn sẽ thấy:** Hai dòng báo **Mời quay lại**. Số khách được mời là 2, số khách bị loại là 1.

**Nếu chưa đúng:** Dòng báo **Mới mua, chưa cần mời** nghĩa là khách chưa tới mốc. Xóa dấu `x` ở dòng đó.

### 3. Đặt mục tiêu và ngày đếm lại

Ô **Mong mấy khách quay lại?** gõ `1`. Ô **Đếm lại sau mấy ngày?** gõ `14`.

![Mục tiêu 1 trong 2 khách quay lại, tức 50%, đếm lại sau 14 ngày](evidence/20270102T090721Z-chinh/03-result.png)

**Bạn sẽ thấy:** Tỷ lệ quay lại mong muốn là **50%**, tức 1 trong 2 người được mời. Kết quả ghi **Danh sách và mục tiêu đã rõ**.

### 4. Gắn nhãn khách trên phần mềm

Trên Open Cake, bấm **Cài đặt** (bánh răng), kéo xuống mục **Danh mục nhỏ**, bấm ô **Nhãn**, bấm **Thêm**. **Tên nhãn** gõ `Mời quay lại`, **Màu** chọn **warn** (cam), bấm **Lưu**. Bấm **Hộp thư**, mở **Anh Khoa - sỉ HN**, bấm nhãn **Mời quay lại**. Cuối cùng bấm **Danh bạ** rồi bấm nhãn đó ở hàng trên.

![Danh bạ lọc nhãn Mời quay lại còn 1 liên hệ là Anh Khoa](evidence/20270102T090721Z-chinh/04-loc-nhan.png)

**Bạn sẽ thấy:** Danh bạ còn **1 liên hệ** là anh Khoa. Cô Chi chưa từng nhắn tin cho shop nên chưa có ở đây.

### 5. Viết sẵn lời mời

Bấm **Cài đặt**, kéo xuống mục **Danh mục nhỏ**, bấm ô **Tin nhắn nhanh**, bấm **Thêm**. **Tên** gõ `Mời khách cũ quay lại`. **Nội dung** gõ `Chào {ten_khach}, lâu rồi shop chưa gặp bạn. Shop có vài mẫu mới, bạn muốn xem ảnh thì nhắn lại nhé. Không tiện nhận tin thì báo shop, shop sẽ dừng.` Gõ nguyên chữ `{ten_khach}` kể cả hai dấu ngoặc.

![Lời mời khách cũ quay lại đang soạn trong Tin nhắn nhanh](evidence/20270102T090721Z-chinh/05-loi-moi.png)

**Bạn sẽ thấy:** Nút **Lưu** sáng lên. Lời này mời chứ không ép, và cho khách đường từ chối.

**Nếu chưa đúng:** Nút **Lưu** còn mờ là do một trong hai ô **Tên**, **Nội dung** đang trống.

### 6. Lưu để dành, chưa gửi

Bấm **Lưu**.

![Lời mời đã lưu trong danh mục Tin nhắn nhanh, chưa gửi cho ai](evidence/20270102T090721Z-chinh/06-check.png)

**Bạn sẽ thấy:** Danh sách **Tin nhắn nhanh** có dòng **Mời khách cũ quay lại**. Chưa có gì được gửi cho ai. Nếu còn lời nhắn của bài trước thì cũng không sao.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Khách quá 30 ngày chưa mua (trong 5 khách) | 2 khách | 2 khách |
| Khách được mời | 2 khách | 2 khách |
| Khách bị loại vì từ chối | 1 khách | 1 khách |
| Tỷ lệ quay lại mong muốn | 50 % | 50 % |
| Kết quả của phiếu | Danh sách và mục tiêu đã rõ | Danh sách và mục tiêu đã rõ |
| Khách mang nhãn Mời quay lại trên phần mềm | 1 khách | 1 khách |
| Lời mời đã lưu | 1 lời | 1 lời |

## Thử làm sai: khách lâu chưa mua nhưng đã từ chối

Cô Chi vừa báo không muốn nhận tin. Sửa ô **Cho phép nhắn tin?** của cô thành `Từ chối` nhưng vẫn để dấu `x`.

![Cô Chi đổi sang từ chối mà vẫn còn dấu mời, phiếu báo Sai](evidence/20270102T090721Z-chinh/07-moi-nguoi-tu-choi.png)

**Điều đúng phải xảy ra:** Phiếu báo **Sai: khách đã từ chối**. Xóa dấu `x` thì danh sách mời chỉ còn 1 người. Dù lâu chưa mua, khách đã nói không thì mình không nhắn.

## Đến lượt bạn (7 phút)

Shop bạn bán đồ dùng hằng ngày nên 30 ngày là quá lâu. Sửa ô **Cho phép nhắn tin?** của cô Chi về `Đồng ý` và xóa các dấu `x` ở cột **Mời**. Đổi mốc thành **15 ngày** rồi chọn lại người được mời. Lần này mong **2 khách** quay lại, đếm sau **7 ngày**. Đoán trước: mấy khách quá mốc, mấy khách được mời, tỷ lệ bao nhiêu?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

**3 khách** quá mốc: anh Khoa, anh Bình, cô Chi. Anh Bình đã từ chối nên chỉ **mời 2**. Tỷ lệ mong muốn là **100%**, tức cả hai cùng quay lại. Con số đó khó đạt, bạn nên cân nhắc đặt thấp hơn.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu khách cũ với mục tiêu và ngày đếm lại. Đến ngày đó, mở phiếu đếm xem mấy người trong danh sách đã thật sự mua lại.

## Khi nào được nói “tôi làm được”

- Danh sách lấy theo một mốc ngày rõ ràng, không theo cảm giác.
- Người từ chối không có trong danh sách mời.
- Mục tiêu có số khách và có ngày đếm lại.

## Cần nhớ

- 50% là điều mình mong, chưa phải kết quả. Chỉ biết kết quả khi tới ngày đếm lại.
- Ở bản này, phần mềm chưa lọc được theo ngày mua cuối, nên phần đó làm trên phiếu.

---

[← Bài trước: Chốt ca: hôm nay tôi thực thu bao nhiêu?](../../B3-ban-hang/C05-chot-ca/README.md) · [Mục lục](../../README.md) · [Bài sau →: Bán thêm cho mỗi khách thay vì tìm khách mới](../../B4-tang-truong/C02-ban-them/README.md)

<sub>V3.B4.C01 · chạy trên Open Cake bản [d0a34f13](https://github.com/hoanganh8389/open-cake/tree/d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
