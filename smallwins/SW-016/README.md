# SW-016: Gửi hai lần, chỉ ghi một lần

Bài: [02.04 Kết nối bán hàng và kế toán](../../curriculum/V02-connect/chapters/02.04.md) · Dữ liệu mẫu: [F-002](../../cases/AN-VIET/fixtures/F-002.yml) · Cách làm: I

## Các bước

1. Đọc fixture F-002 và dự đoán kết quả
2. Chạy trên bản giả lập hoặc làm trên bảng giấy
3. So số giao dịch, doanh thu, giá vốn trước và sau lần gửi thứ hai
4. Làm ca sai: Gửi cùng mã nhưng khác số tiền: không được âm thầm ghi đè, phải có một dòng ngoại lệ do người đối chiếu mở. Đừng chờ phần mềm tự báo.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

| | Trước khi gửi lại | Gửi lại y nguyên | Gửi cùng mã, khác tiền |
|---|---:|---|---|
| Số giao dịch | | | |
| Doanh thu | | | |
| Giá vốn | | | |
| Phần mềm trả lời | | | |
| Ai theo dõi | | | |

<details>
<summary>Lời giải cho F-002 (mở sau khi tự làm)</summary>

| | Trước khi gửi lại | Gửi lại y nguyên | Gửi cùng mã, khác tiền |
|---|---:|---|---|
| Số giao dịch | 1 | Vẫn 1 | Vẫn 1 |
| Doanh thu | 9.000.000 | 9.000.000 | 9.000.000 |
| Giá vốn | 6.000.000 | 6.000.000 | 6.000.000 |
| Phần mềm trả lời | Đã nhận | "Không đổi" | **Cũng "không đổi"** |
| Ai theo dõi | | Không cần | Người phụ trách kết nối |

**Điểm phải nhớ:** với Open Kế Toán v0.6.1, gửi lại cùng mã, cùng số phiên bản nhưng tiền đổi từ 9.000.000 thành 9.600.000 thì phần mềm không ghi đè, đó là điều đúng. Nhưng nó chỉ trả lời "không đổi" và **không báo là hai bên đang lệch**. Bên gửi dễ tưởng số mới đã vào sổ.

Vì vậy cần một kiểm soát bên ngoài: cuối ngày so tổng tiền từng mã giữa hai bên. Lệch thì mở một dòng ngoại lệ có người theo dõi. Sửa thật thì phải gửi phiên bản mới, không gửi lại phiên bản cũ.

</details>

## Trên bản thử Open Kế Toán v0.6.1

Cài bản thử như [SW-008](../SW-008/README.md), không cần khai danh mục. Từ thư mục của repo học (cần Node.js 22 trở lên):

~~~bash
read -rs KT_PASSWORD && export KT_PASSWORD
node tools/an-viet-f001.mjs nap http://127.0.0.1:18088
node tools/an-viet-thu-bai.mjs http://127.0.0.1:18088
~~~

Dòng đầu chờ gõ mật khẩu quản trị và không hiện ra màn hình. Công cụ thứ hai chạy các ca của nhiều bài cùng lúc: dòng "khớp" là đúng đáp án, "xem" là thông tin thêm. Nó chỉ chạy được **một lần** trên một bản vừa nạp; muốn chạy lại thì khôi phục bản sao lưu hoặc dựng bản mới. Đã nạp dữ liệu từ bài khác thì bỏ dòng `nap`.

Xem các dòng `SW-016`, nhất là câu trả lời khi gửi cùng mã mà khác tiền.

Bài này gửi bằng công cụ học, không phải kết nối thật giữa Open Kiot và Open Kế Toán.

## Đạt khi

- Chỉ có một giao dịch hợp lệ
- Doanh thu và giá vốn không đổi sau lần gửi lại
- Lần gửi lệch được ghi thành một dòng ngoại lệ có trạng thái và người theo dõi
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
