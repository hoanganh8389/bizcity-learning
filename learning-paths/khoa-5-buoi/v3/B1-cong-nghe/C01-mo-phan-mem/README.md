<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ công nghệ › Bài 1

# Mở phần mềm mang tên doanh nghiệp mình

Phần mềm của bạn nằm ở đâu, vào bằng cách nào, và làm sao biết mình đang ở đúng cửa hàng? Bài này mở phần mềm, đăng nhập, xem tên doanh nghiệp, rồi thoát ra và vào lại.

**15 phút · Làm trên phần mềm thử**

## Sau bài này

**“Tôi mở được hệ thống của mình.”**

Bạn vào được phần mềm mang tên Cửa hàng An Việt (mẫu), đọc được số phiên bản và tự thoát, tự vào lại.

## Chuẩn bị

- Xin người phụ trách máy 4 thứ: **địa chỉ** mở phần mềm, **mã đơn vị**, **email** và **mật khẩu**.
- Bài mẫu dùng địa chỉ `http://127.0.0.1:18088`, mã đơn vị `demo`, email `admin@ketoan.local`.
- Mật khẩu chỉ người dùng tài khoản biết. Không dán mật khẩu vào tin nhắn nhóm hay ảnh chụp.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).

## Làm theo từng bước

### 1. Mở phần mềm

Mở trình duyệt (Chrome hoặc Cốc Cốc). Gõ `http://127.0.0.1:18088` vào thanh địa chỉ trên cùng rồi nhấn **Enter**.

![Trang Đăng nhập ERP với ba ô Mã đơn vị, Email và Mật khẩu còn trống](evidence/20270102T095956Z-chinh/01-start.png)

**Bạn sẽ thấy:** Trang **Đăng nhập ERP** có ba ô trống: **Mã đơn vị**, **Email**, **Mật khẩu**.

**Nếu chưa đúng:** Trình duyệt báo không mở được trang thì bản thử đang tắt, hoặc bạn đang ở máy khác. Nhờ người phụ trách máy bật lên.

### 2. Đăng nhập và tìm tên doanh nghiệp

Gõ `demo` vào **Mã đơn vị**, `admin@ketoan.local` vào **Email**, mật khẩu được phát vào **Mật khẩu**. Bấm **Đăng nhập**.

![Trang Tổng quan sau khi đăng nhập, tên Cửa hàng An Việt (mẫu) dưới lời chào](evidence/20270102T095956Z-chinh/02-ten-doanh-nghiep.png)

**Bạn sẽ thấy:** Dưới dòng **Xin chào, Quản trị** có tên **Cửa hàng An Việt (mẫu)**. Trên cùng có dải vàng **BẢN THỬ · dữ liệu thử**.

### 3. Xem phiên bản

Nhìn góc dưới bên phải màn hình. Chép số phiên bản ra giấy.

![Số phiên bản Open Silk 0.8.0 ở góc dưới bên phải](evidence/20270102T095956Z-chinh/03-result.png)

**Bạn sẽ thấy:** Dòng chữ nhỏ **Open Silk phiên bản 0.8.0**. Đây là phiên bản phần nền của phần mềm. Khi cần hỗ trợ, bạn đọc số này cho người giúp.

### 4. Thoát ra

Bấm vòng tròn có chữ **QT** ở góc trên bên phải, rồi bấm **Đăng xuất**.

![Bấm vòng tròn QT, nút Đăng xuất ở cuối bảng vừa mở](evidence/20270102T095956Z-chinh/04-dang-xuat.png)

**Bạn sẽ thấy:** Phần mềm quay về trang **Đăng nhập ERP**. Người khác ngồi vào máy sẽ không thấy số của bạn.

### 5. Vào lại

Đăng nhập thêm một lần với đúng mã đơn vị, email và mật khẩu vừa dùng.

![Vào lại phần mềm, tên Cửa hàng An Việt (mẫu) vẫn đúng](evidence/20270102T095956Z-chinh/05-check.png)

**Bạn sẽ thấy:** Tên **Cửa hàng An Việt (mẫu)** hiện lại. Bạn đã vào đúng chỗ cũ.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Tên doanh nghiệp | Cửa hàng An Việt (mẫu) | Cửa hàng An Việt (mẫu) |
| Phiên bản phần nền | 0.8.0 | 0.8.0 |
| Địa chỉ đang mở | 127.0.0.1:18088 | 127.0.0.1:18088 |
| Trang hiện ra sau khi thoát | Đăng nhập ERP | Đăng nhập ERP |
| Tên doanh nghiệp khi vào lại | Cửa hàng An Việt (mẫu) | Cửa hàng An Việt (mẫu) |

## Thử làm sai: gõ sai mật khẩu

Thoát ra. Gõ đúng mã đơn vị và email, nhưng ở ô **Mật khẩu** gõ `sai-mat-khau` rồi bấm **Đăng nhập**.

![Gõ sai mật khẩu: dòng đỏ Email hoặc mật khẩu không đúng, vẫn ở trang đăng nhập](evidence/20270102T095956Z-chinh/06-sai-mat-khau.png)

**Điều đúng phải xảy ra:** Dòng đỏ **Email hoặc mật khẩu không đúng** hiện ra và bạn vẫn ở trang đăng nhập. Không có mật khẩu đúng thì không xem được số của cửa hàng.

## Đến lượt bạn (7 phút)

Mở một **cửa sổ ẩn danh** của trình duyệt (nhấn `Ctrl + Shift + N`). Tự đăng nhập lại, không nhìn hướng dẫn. Sau đó bấm nút vàng **Chọn chi nhánh** ở trên cùng và chọn **Chi nhánh 01**. Trả lời ba câu: nút vàng đổi thành chữ gì? Tên doanh nghiệp có đổi không? Địa chỉ `127.0.0.1` có phải tên miền của cửa hàng không?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Nút đổi thành **CN01** và không còn màu vàng. Tên doanh nghiệp vẫn là Cửa hàng An Việt (mẫu): một doanh nghiệp có nhiều chi nhánh. `127.0.0.1` nghĩa là “chính máy này”, không phải tên miền của cửa hàng.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Một tờ giấy ghi: địa chỉ mở phần mềm, mã đơn vị, email đăng nhập, số phiên bản và tên người phụ trách máy. Không ghi mật khẩu lên tờ này.

## Khi nào được nói “tôi làm được”

- Bạn tự vào, tự thoát và tự vào lại, không ai gõ hộ.
- Bạn chỉ được chỗ ghi tên doanh nghiệp và số phiên bản.
- Bạn nói được: địa chỉ thử này chưa phải tên miền của mình.

## Cần nhớ

- `127.0.0.1:18088` chỉ mở được trên máy đang chạy bản thử. Gửi địa chỉ này cho khách thì khách không vào được.
- Mở được phần mềm chưa có nghĩa là bạn đã sở hữu tên miền và máy chủ. Bài sau sẽ kiểm từng thứ.
- Tên cửa hàng, tài khoản và số liệu ở đây là mẫu.

---

[Mục lục](../../README.md) · [Bài sau →: Tôi đang sở hữu những gì?](../../B1-cong-nghe/C02-toi-dang-so-huu-gi/README.md)

<sub>V3.B1.C01 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
