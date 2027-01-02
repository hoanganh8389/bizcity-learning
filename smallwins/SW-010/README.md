# SW-010: Bàn giao một khách mẫu cho người tiếp quản

Bài: [01.04 Khách hàng thuộc về hệ thống](../../curriculum/V01-setup/chapters/01.04.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: R/S

## Các bước

1. Tạo hồ sơ khách giả và ba lần trao đổi
2. Chuyển người phụ trách
3. Người mới đọc hồ sơ và nói lại việc cần làm tiếp
4. Làm ca sai: Tạo một khách khác trùng tên: hai hồ sơ phải tách nhau.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Làm trên bảng này, hoặc trên bản thử Open Cake. Bản v0.1.0 của Open Cake là bản thử với dữ liệu mẫu, nên đừng coi bài này là đã nối kênh chat thật.

| Mã khách | Tên | Số liên hệ (bịa) | Người phụ trách | Từ lúc nào | Việc đang chờ | Hẹn ngày |
|---|---|---|---|---|---|---|
| C001 | Nguyễn Thị Mẫu | LH-001 | | | | |

| Ngày | Kênh | Khách nói gì | Mình đã hứa gì | Ai ghi |
|---|---|---|---|---|
| | | | | |

Giao hồ sơ cho người tiếp quản đọc năm phút, rồi hỏi: "Việc tiếp theo là gì, trước ngày nào?" Người cũ không được nói.

<details>
<summary>Lời giải mẫu: An Việt (mở sau khi tự làm)</summary>

| Ngày | Kênh | Khách nói gì | Mình đã hứa gì | Ai ghi |
|---|---|---|---|---|
| 02/01 | Tại quầy | Mua 2 cái, hỏi màu xanh | Báo khi có màu xanh | Nhân viên 1 |
| 04/01 | Điện thoại | Hỏi lại màu xanh | Trả lời trước 08/01 | Nhân viên 1 |
| 05/01 | Tại quầy | Một cái bị trầy | Đổi cái mới, khách giữ phiếu | Nhân viên 1 |

| Mã khách | Tên | Người phụ trách | Từ lúc nào | Việc đang chờ | Hẹn ngày |
|---|---|---|---|---|---|
| C001 | Nguyễn Thị Mẫu | Nhân viên 1, rồi Nhân viên 2 | 02/01, rồi 06/01 | Báo màu xanh; đổi cái bị trầy | 08/01 |

**Người mới trả lời đạt:** "Trước 08/01 phải báo khách màu xanh có chưa, và đổi cho khách một cái bị trầy."

**Ca sai:** có thêm C002 cũng tên Nguyễn Thị Mẫu. Tên giống nhau nhưng mã và số liên hệ khác, nên giữ hai hồ sơ. Gộp nhầm thì người này nhận lời hứa của người kia.

</details>

Muốn thử trên Open Kế Toán v0.6.1: khai hai khách cùng tên với mã `C001` và `C002`, rồi tìm theo tên. Phải thấy đủ hai hồ sơ.

## Đạt khi

- Người mới nêu đúng lời hứa dang dở mà không hỏi người cũ
- Hồ sơ ghi được ai phụ trách từ lúc nào
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
