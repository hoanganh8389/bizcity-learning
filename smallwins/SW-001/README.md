# SW-001: Bản đồ phần mềm và ba phụ thuộc cần xử lý

Bài: [00.01 Tại sao phải làm chủ?](../../curriculum/V00-ownership/chapters/00.01.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: W

## Các bước

1. Liệt kê mọi phần mềm, bảng tính và kênh đang dùng
2. Ghi ai đứng tên tài khoản, dữ liệu nằm đâu, xuất ra được không
3. Chọn ba phụ thuộc nguy hiểm nhất và một việc xử lý cho mỗi cái
4. Làm ca sai: Chọn một công cụ ghi "xuất được" rồi yêu cầu xuất thử: nếu không ra tệp đọc được thì phải sửa bảng.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

| Công cụ | Dùng để | Người đứng tên | Dữ liệu nằm ở đâu | Xuất ra được không, đã thử ngày nào |
|---|---|---|---|---|
| | | | | |

Cột cuối chỉ ghi "được" khi đã xuất và mở được tệp. Chưa thử thì ghi "chưa thử".

| Phụ thuộc | Nếu mất thì hỏng việc gì | Việc xử lý | Người làm | Ngày xong |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

Chọn ba dòng bằng hai câu hỏi: mất công cụ này thì bao lâu sau phải ngừng bán, và ai ngoài bạn có thể khóa bạn ra ngoài?

<details>
<summary>Lời giải mẫu: An Việt (mở sau khi tự làm)</summary>

| Công cụ | Dùng để | Người đứng tên | Dữ liệu nằm ở đâu | Xuất ra được không, đã thử ngày nào |
|---|---|---|---|---|
| Phần mềm bán hàng thuê tháng | Bán tại quầy, tồn kho | Nhân viên cũ | Máy chủ nhà cung cấp | Chưa thử |
| Trang bán hàng mạng xã hội | Đăng bài, nhận tin | Nhân viên cũ | Nền tảng | Một phần: không có danh sách khách |
| Bảng tính công nợ | Ai nợ bao nhiêu | Chủ | Máy tính của chủ | Được, đã mở tệp 02/01 |
| Tên miền trang web | Địa chỉ cửa hàng | Không ai nhớ | Nhà đăng ký | Không áp dụng |
| Ứng dụng ngân hàng | Thu, chi | Chủ | Ngân hàng | Được, đã mở sao kê 02/01 |

| Phụ thuộc | Nếu mất thì hỏng việc gì | Việc xử lý | Người làm | Ngày xong |
|---|---|---|---|---|
| Phần mềm bán hàng đứng tên nhân viên cũ | Ngừng bán ngay, mất số tồn | Chuyển tài khoản về chủ, xuất thử hàng và tồn | Chủ | 05/01 |
| Tên miền không ai nhớ mật khẩu | Mất trang web và thư theo tên miền | Khôi phục quyền với nhà đăng ký | Chủ | 08/01 |
| Trang mạng xã hội đứng tên nhân viên cũ | Mất kênh nhận đơn | Thêm chủ làm quản trị, gỡ người cũ | Quản lý | 05/01 |

Ca sai: phần mềm bán hàng từng được ghi "xuất được" vì nhà cung cấp nói vậy. Xuất thử chỉ ra được báo cáo PDF, không có tồn từng mặt hàng. Ô đó phải sửa thành "một phần".

</details>

## Đạt khi

- Mỗi công cụ có người đứng tên, nơi giữ dữ liệu và cách xuất
- Có đúng ba phụ thuộc, mỗi cái có người xử lý và ngày hẹn
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
