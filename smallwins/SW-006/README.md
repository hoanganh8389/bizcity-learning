# SW-006: Hệ thống hôm nay và đích ba mươi ngày

Bài: [00.06 Bản đồ tự chủ công nghệ](../../curriculum/V00-ownership/chapters/00.06.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: W

## Các bước

1. Vẽ hệ thống hiện tại từ SW-001
2. Chọn một Small Win làm trong ba mươi ngày
3. Vẽ hệ thống đích, đánh dấu nơi để dữ liệu và người quản trị
4. Làm ca sai: Giả sử việc đã chọn thất bại: sơ đồ phải chỉ ra đường quay về cách làm cũ.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

| | Hôm nay | Sau ba mươi ngày |
|---|---|---|
| Bán hàng chạy trên | | |
| Sổ sách chạy trên | | |
| Dữ liệu nằm ở đâu | | |
| Ai là quản trị | | |
| Bản sao lưu nằm ở đâu | | |

| Mục tiêu ba mươi ngày | Đo bằng | Người chịu trách nhiệm | Ngày kiểm lại | Nếu không được thì quay về |
|---|---|---|---|---|
| | | | | |

Chọn **một** việc. Việc tốt là việc nhỏ đủ để làm xong, và hỏng thì cửa hàng vẫn bán bình thường.

<details>
<summary>Lời giải mẫu: An Việt (mở sau khi tự làm)</summary>

| | Hôm nay | Sau ba mươi ngày |
|---|---|---|
| Bán hàng chạy trên | Phần mềm thuê tháng | Giữ nguyên |
| Sổ sách chạy trên | Bảng tính của chủ | Bảng tính, cộng một bản thử Open Kế Toán chỉ có dữ liệu mẫu |
| Dữ liệu nằm ở đâu | Nhà cung cấp, máy của chủ | Thêm: máy tính của cửa hàng |
| Ai là quản trị | Nhân viên cũ | Chủ |
| Bản sao lưu nằm ở đâu | Không có | Ổ cứng rời ở nhà chủ |

| Mục tiêu ba mươi ngày | Đo bằng | Người chịu trách nhiệm | Ngày kiểm lại | Nếu không được thì quay về |
|---|---|---|---|---|
| Chủ tự dựng được một bản thử và khôi phục được bản sao lưu | SW-008 và SW-011 đạt, có người khác xem | Chủ | 01/02 | Bảng tính đang dùng; không đụng phần mềm bán hàng |

**Ca sai:** giả sử bản thử không cài được. Cửa hàng vẫn bán bằng phần mềm cũ và vẫn ghi bảng tính, vì bản thử chưa nhận dữ liệu thật nào. Đường về chính là không thay gì.

</details>

## Đạt khi

- Hai sơ đồ: hôm nay và sau ba mươi ngày
- Một mục tiêu đo được, có người chịu trách nhiệm và ngày kiểm lại
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
