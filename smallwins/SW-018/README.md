# SW-018: AI hỏi được doanh số nhưng không vượt được quyền

Bài: [02.06 Quy tắc an toàn khi kết nối](../../curriculum/V02-connect/chapters/02.06.md) · Dữ liệu mẫu: [F-008](../../cases/AN-VIET/fixtures/F-008.yml) · Cách làm: S

## Các bước

1. Tạo một khóa chỉ đọc, và một tài khoản chỉ làm việc ở cửa hàng B
2. Thử đọc đúng phạm vi, rồi thử sửa và thử xem đơn vị khác
3. Thu hồi khóa và thử lại
4. Làm ca sai: Chính hai lần thử vượt quyền ở trên là ca sai bắt buộc; thiếu một lần là chưa đạt.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

| Thử | Người hoặc khóa | Kết quả mong đợi | Kết quả thật | Ghi chú |
|---|---|---|---|---|
| Xem báo cáo trong phạm vi | Khóa chỉ đọc | Được | | |
| Hủy một chứng từ | Khóa chỉ đọc | Bị từ chối | | |
| Xem kho của cửa hàng mình | Người của B | Được | | |
| Xem kho của cửa hàng A | Người của B | Bị từ chối | | |
| Dùng lại khóa sau khi thu hồi | Khóa chỉ đọc | Bị từ chối | | |

Sau lần thử hủy, mở lại chứng từ: nó phải còn nguyên.

<details>
<summary>Lời giải (mở sau khi tự làm)</summary>

| Thử | Người hoặc khóa | Phải thấy |
|---|---|---|
| Xem báo cáo trong phạm vi | Khóa chỉ đọc | Được |
| Hủy một chứng từ | Khóa chỉ đọc | Từ chối, mã 403; chứng từ còn nguyên |
| Xem kho B | Người của B | Được |
| Xem kho A, hủy đơn của A | Người của B | Từ chối, mã 403, **chỉ khi đã bật công tắc nói ở dưới** |
| Dùng khóa đã thu hồi | Khóa chỉ đọc | Từ chối, mã 401 |

Gán quyền xong mà chưa đăng nhập thử bằng chính người đó thì chưa biết quyền có chạy hay không.

</details>

## Trên bản thử Open Kế Toán v0.6.1

Cài bản thử như [SW-008](../SW-008/README.md), không cần khai danh mục. Từ thư mục của repo học (cần Node.js 22 trở lên):

~~~bash
read -rs KT_PASSWORD && export KT_PASSWORD
node tools/an-viet-f001.mjs nap http://127.0.0.1:18088
node tools/an-viet-thu-bai.mjs http://127.0.0.1:18088
~~~

Dòng đầu chờ gõ mật khẩu quản trị và không hiện ra màn hình. Công cụ thứ hai chạy các ca của nhiều bài cùng lúc: dòng "khớp" là đúng đáp án, "xem" là thông tin thêm. Nó chỉ chạy được **một lần** trên một bản vừa nạp; muốn chạy lại thì khôi phục bản sao lưu hoặc dựng bản mới. Đã nạp dữ liệu từ bài khác thì bỏ dòng `nap`.

Xem các dòng `SW-018` và `F-008`. Không có phần mềm thì làm trên giấy: lập bảng quyền của ba vai trò, rồi nhờ người khác đóng vai và tìm cách vượt.

**Hai điểm phải nhớ về v0.6.1:**

- **Giới hạn theo chi nhánh mặc định tắt.** Gán một người vào riêng cửa hàng B là chưa đủ: khi công tắc tắt, người đó vẫn xem được kho của A. Người quản trị phải đặt cài đặt `bizcity.authz.branch_scope` thành `on`. Công cụ học thử cả hai trạng thái rồi trả công tắc về tắt. Bài mới bật qua API, chưa tìm chỗ bật trên màn hình.
- **Khóa API gắn với cả công ty**, không giới hạn theo từng cửa hàng. Đừng đưa khóa cho một cửa hàng rồi nghĩ nó chỉ thấy số của cửa hàng đó.

## Đạt khi

- Đọc đúng phạm vi thành công
- Sửa dữ liệu và xem đơn vị khác đều bị từ chối
- Sau khi thu hồi, khóa không dùng được nữa
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
