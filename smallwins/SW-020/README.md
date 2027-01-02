# SW-020: Chọn lô gần hết hạn trước và kiểm tồn

Bài: [03.02 Từ kho đến bán](../../curriculum/V03-business-flow/chapters/03.02.md) · Dữ liệu mẫu: [F-003](../../cases/AN-VIET/fixtures/F-003.yml) · Cách làm: R/S

## Các bước

1. Nhập hai lô khác hạn vào bản thử
2. Xuất một số lượng và xem lô được chọn
3. Đếm thực tế theo F-003 và lập biên bản chênh lệch
4. Làm ca sai: Xuất nhiều hơn số còn của lô gần hết hạn nhất: phần thiếu phải sang lô kế tiếp theo hạn.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Kho có hai lô sản phẩm có hạn. Xuất 30 cái.

| Lô | Hạn dùng | Nhập | Xuất | Còn |
|---|---|---:|---:|---:|
| LO-XA (nhập trước) | 30/06/2027 | 50 | | |
| LO-GAN (nhập sau) | 28/02/2027 | 20 | | |
| **Cộng** | | **70** | **30** | |

Kiểm kê sản phẩm A theo F-003: sổ 40, đếm được 38, giá vốn 100.000 một cái. Điền biên bản.

| Sổ | Đếm | Lệch | Giá trị lệch | Người đếm | Người chứng kiến | Việc kiểm tiếp |
|---:|---:|---:|---:|---|---|---|
| | | | | | | |

<details>
<summary>Lời giải (mở sau khi tự làm)</summary>

| Lô | Hạn dùng | Nhập | Xuất | Còn |
|---|---|---:|---:|---:|
| LO-XA | 30/06/2027 | 50 | 10 | 40 |
| LO-GAN | 28/02/2027 | 20 | 20 | 0 |
| **Cộng** | | **70** | **30** | **40** |

Lô gần hạn đi trước dù nhập sau. Nó chỉ có 20 cái, 10 cái còn thiếu lấy ở lô kế tiếp. Đó cũng là ca sai của bài.

| Sổ | Đếm | Lệch | Giá trị lệch | Người đếm | Người chứng kiến | Việc kiểm tiếp |
|---:|---:|---:|---:|---|---|---|
| 40 | 38 | −2 | −200.000 | Thủ kho | Quản lý | Đếm lại kệ khác; tìm phiếu xuất chưa ghi; tìm hàng vỡ |

Chưa sửa tồn trên sổ cho tới khi có người duyệt.

**Đừng lẫn:** xuất lô gần hạn trước là cách **lấy hàng**. Giá vốn tính theo cách khác: Open Kế Toán v0.6.1 dùng bình quân theo tháng.

</details>

## Trên bản thử Open Kế Toán v0.6.1

Cài bản thử như [SW-008](../SW-008/README.md), không cần khai danh mục. Từ thư mục của repo học (cần Node.js 22 trở lên):

~~~bash
read -rs KT_PASSWORD && export KT_PASSWORD
node tools/an-viet-f001.mjs nap http://127.0.0.1:18088
node tools/an-viet-thu-bai.mjs http://127.0.0.1:18088
~~~

Dòng đầu chờ gõ mật khẩu quản trị và không hiện ra màn hình. Công cụ thứ hai chạy các ca của nhiều bài cùng lúc: dòng "khớp" là đúng đáp án, "xem" là thông tin thêm. Nó chỉ chạy được **một lần** trên một bản vừa nạp; muốn chạy lại thì khôi phục bản sao lưu hoặc dựng bản mới. Đã nạp dữ liệu từ bài khác thì bỏ dòng `nap`.

So các dòng `SW-020` với bảng bạn vừa điền: lô nào ra trước, và lập biên bản xong thì tồn trên sổ có đổi không?

## Đạt khi

- Lô hết hạn sớm hơn được xuất trước
- Tồn từng lô và tổng tồn đúng sau khi xuất
- Chênh lệch 2 đơn vị thành biên bản, không tự sửa tồn
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
