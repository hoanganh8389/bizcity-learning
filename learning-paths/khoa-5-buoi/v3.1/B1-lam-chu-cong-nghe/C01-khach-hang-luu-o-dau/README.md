<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ công nghệ › Bài 1

# Khách hàng của tôi được lưu ở đâu?

Chị Hương quay lại hỏi chiếc váy tuần trước, mà người từng tư vấn cho chị hôm nay nghỉ. Chị mặc size nào, shop đã báo giá bao nhiêu? Nếu câu trả lời nằm trong máy riêng của một nhân viên thì shop đang không giữ được khách.

**15 phút · Làm trên phần mềm thử**

## Sau bài này

**“Tôi chỉ ra được hồ sơ khách nằm ở đâu và tự tìm lại được.”**

Bạn có hồ sơ của một khách với cỡ áo vừa ghi thêm, mở lại được từ một trình duyệt khác, và địa chỉ của đúng hồ sơ đó.

## Chuẩn bị

- Mở **Open Cake** bản thử. Góc trên có chữ **Shop Hoa Mai** là đúng chỗ.
- Chuẩn bị thêm một trình duyệt thứ hai trên cùng máy, ví dụ đang dùng Chrome thì mở thêm Edge. Chỉ có một trình duyệt thì mở cửa sổ ẩn danh.
- Khách trong bản thử đều là giả. Đừng gõ khách thật vào.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).

## Làm theo từng bước

### 1. Mở danh bạ của shop

Ở cột biểu tượng bên trái, bấm **Danh bạ** (hình tấm thẻ).

![Danh bạ của shop có 2 khách: Anh Khoa và Nguyễn Thu Hương](evidence/20270102T141305Z-chinh/01-start.png)

**Bạn sẽ thấy:** Danh sách có **2 liên hệ**: Anh Khoa và Nguyễn Thu Hương. Đây là khách của shop, không phải danh bạ điện thoại của một người.

### 2. Xem hồ sơ một khách

Bấm vào **Nguyễn Thu Hương**. Nhìn mục **Danh tính** bên trái và **Dòng thời gian** bên phải.

![Hồ sơ Nguyễn Thu Hương: nhắn từ bình luận Facebook và Fanpage, ba lần trao đổi nằm chung một chỗ](evidence/20270102T141305Z-chinh/02-ho-so.png)

**Bạn sẽ thấy:** Chị Hương từng bình luận ở Facebook rồi nhắn vào Fanpage. Hai nơi, một hồ sơ, **3 lần trao đổi** nằm chung một chỗ, có cả giá 390.000đ shop đã báo.

### 3. Ghi thêm điều shop biết

Trong mục **Thông tin đã lưu**, bấm **Thêm thông tin**. Ô **Loại** chọn **Cỡ**, ô **Giá trị** gõ `M`, rồi bấm **Lưu**.

Bôi đen địa chỉ trên thanh trình duyệt, chép lại và dán tạm vào ghi chú. Đó là địa chỉ của riêng hồ sơ này.

![Phiếu Thêm thông tin: loại Cỡ, giá trị M](evidence/20270102T141305Z-chinh/03-ghi-co.png)

**Bạn sẽ thấy:** Trước khi lưu, hộp thoại ghi **Cỡ** và **M** như ảnh. Lưu xong, mục **Thông tin đã lưu** có dòng **Cỡ: M**, kèm giờ bạn vừa ghi.

**Nếu chưa đúng:** Nút **Lưu** còn mờ là do ô **Giá trị** đang trống.

### 4. Rời đi rồi tìm lại

Bấm **Danh bạ**. Gõ `huong` vào ô **Tên, số điện thoại…**, không cần gõ dấu.

![Gõ huong vào ô tìm, danh bạ còn đúng một khách là Nguyễn Thu Hương](evidence/20270102T141305Z-chinh/04-tim-lai.png)

**Bạn sẽ thấy:** Danh sách còn đúng **1 liên hệ** là Nguyễn Thu Hương. Lần sau khách quay lại, bạn tìm theo cách này.

### 5. Mở cùng hồ sơ ở trình duyệt khác

Mở trình duyệt thứ hai, dán địa chỉ đã chép rồi nhấn **Enter**. Nếu phần mềm hỏi đăng nhập, dùng đúng tài khoản người phụ trách lớp đưa.

![Mở lại hồ sơ bằng địa chỉ đã chép, mục Thông tin đã lưu vẫn ghi Cỡ M](evidence/20270102T141305Z-chinh/05-check.png)

**Bạn sẽ thấy:** Vẫn là chị Hương, vẫn **Cỡ: M**. Trình duyệt này chưa từng mở hồ sơ, vậy thông tin không nằm trong trình duyệt. Nó nằm trên máy chủ chạy Open Cake.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Khách trong danh bạ | 2 khách | 2 khách |
| Số nơi chị Hương từng liên hệ | 2 nơi | 2 nơi |
| Số lần trao đổi trong hồ sơ | 3 lần | 3 lần |
| Gõ “huong”, số khách tìm thấy | 1 khách | 1 khách |
| Cỡ của chị Hương khi mở ở trình duyệt khác | M | M |

## Thử làm sai: để quên bộ lọc rồi tưởng mất khách

Ở **Danh bạ**, xóa chữ trong ô tìm, rồi bấm **Khách từ chối nhận tin** ở hàng trên.

![Còn bật bộ lọc Khách từ chối nhận tin nên danh bạ trống, khách không bị mất](evidence/20270102T141305Z-chinh/06-quen-bo-loc.png)

**Điều đúng phải xảy ra:** Danh sách trống trơn và ghi **Không có liên hệ khớp bộ lọc**. Khách không mất: bạn đang xem nhóm chưa có ai. Bấm lại **Khách từ chối nhận tin** cho hết màu xanh, đủ **2 liên hệ** trở về.

## Đến lượt bạn (7 phút)

Làm lại với **Anh Khoa - sỉ HN**, không nhìn hướng dẫn.

1. Đọc hồ sơ: anh nhắn từ đâu, đang cần gì?
2. Ghi thêm một thông tin: loại **Nhu cầu**, giá trị viết bằng lời của bạn.
3. Chép địa chỉ, ra ngoài, tìm lại bằng ô tìm, rồi mở ở trình duyệt thứ hai.
4. Nói thành lời: nếu chiếc máy tính bạn đang ngồi bị hỏng, hồ sơ này có mất không?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Anh Khoa nhắn từ **Zalo cá nhân**, có **3 lần trao đổi**, cần báo giá sỉ cho 20 bộ. Nhu cầu có thể ghi `20 bộ, chờ bảng giá sỉ`.

Còn câu 4: máy bạn đang ngồi chỉ để xem. Hồ sơ mất hay còn là tùy **máy chủ** chạy Open Cake và bản sao lưu của nó. Trong lớp, máy chủ có thể chính là máy bạn đang dùng, khi đó hỏng máy là mất cả hai. Với shop của bạn, câu phải hỏi là: máy chủ đặt ở đâu, ai sao lưu?

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Lưu một ảnh chụp hồ sơ và địa chỉ của nó vào thư mục lớp. Với shop thật, ghi ba điều: phần mềm giữ khách tên gì, máy chủ đặt ở đâu, ai giữ tài khoản chủ.

## Khi nào được nói “tôi làm được”

- Bạn tìm lại được đúng khách bằng ô tìm.
- Thông tin bạn ghi vẫn còn khi mở ở trình duyệt khác.
- Bạn nói được hồ sơ nằm trên máy chủ, không nằm trong trình duyệt hay điện thoại nhân viên.

## Cần nhớ

- Tin nhắn gốc vẫn ở Facebook và Zalo. Open Cake giữ bản ghi của shop để tra cứu.
- Mở lại được hồ sơ chưa có nghĩa là đã có bản sao lưu. Máy chủ hỏng mà chưa sao lưu thì vẫn mất.

---

[Mục lục](../../README.md) · [Bài sau →: Đơn hàng của tôi được quản ở đâu?](../../B1-lam-chu-cong-nghe/C02-don-hang-quan-o-dau/README.md)

<sub>V3.1.B1.C01 · chạy trên Open Cake bản [a4ee35f4](https://github.com/hoanganh8389/open-cake/tree/a4ee35f4eaf4c01142bc7c3fccafc042d9769b71) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
