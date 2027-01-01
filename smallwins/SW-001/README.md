# SW-001: Bản đồ phần mềm và ba phụ thuộc cần xử lý

Bài: [00.01 Tại sao phải làm chủ?](../../curriculum/V00-ownership/chapters/00.01.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: trên giấy (W)

## Các bước

1. Liệt kê mọi phần mềm, bảng tính và kênh đang dùng
2. Ghi ai đứng tên tài khoản, dữ liệu nằm đâu, xuất ra được không
3. Chọn ba phụ thuộc nguy hiểm nhất và một việc xử lý cho mỗi cái
4. Làm ca sai: Chọn một công cụ mà nhà cung cấp nói là xuất được rồi xuất thử. Không ra tệp mở được, hoặc tệp thiếu dữ liệu cần để bán tiếp, thì sửa ô đó trong bảng.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Làm cho chính cửa hàng của bạn. Chỉ học thử thì tự đặt một cửa hàng có bốn, năm công cụ; khi đó làm ca sai với tình huống "nhà cung cấp nói xuất được, xuất thử chỉ ra báo cáo PDF".

| Công cụ | Dùng để | Người đứng tên | Dữ liệu nằm ở đâu | Cách xuất (bấm ở đâu) | Xuất được không, ngày thử |
|---|---|---|---|---|---|
| | | | | | |

- **Người đứng tên** là người mà nhà cung cấp coi là chủ tài khoản. Ghi vai trò (chủ, quản lý, nhân viên cũ), không ghi họ tên.
- **Cột cuối** ghi một trong năm: Được / Một phần (thiếu gì) / Không / Chưa thử / Không áp dụng. Chỉ ghi "Được" khi đã tự mở tệp.

**Phụ thuộc** là thứ mà mất nó thì công việc dừng lại.

| Phụ thuộc | Nếu mất thì hỏng việc gì | Việc xử lý | Người làm | Ngày hẹn |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

Ưu tiên thứ làm ngừng bán sớm nhất. Nếu ngang nhau, chọn thứ người khác có thể khóa bạn ra ngoài.

<details>
<summary>Lời giải mẫu: An Việt (mở sau khi tự làm)</summary>

| Công cụ | Dùng để | Người đứng tên | Dữ liệu nằm ở đâu | Cách xuất (bấm ở đâu) | Xuất được không, ngày thử |
|---|---|---|---|---|---|
| Phần mềm bán hàng thuê tháng | Bán tại quầy, tồn kho | Nhân viên cũ | Máy chủ nhà cung cấp | Báo cáo, Xuất tệp | Một phần, 02/01: chỉ ra PDF, thiếu tồn từng mặt hàng |
| Trang bán hàng mạng xã hội | Đăng bài, nhận tin | Nhân viên cũ | Nền tảng | Cài đặt, Tải dữ liệu | Một phần, 02/01: thiếu danh sách khách |
| Bảng tính công nợ | Ai nợ bao nhiêu | Chủ | Máy tính của chủ | Chép tệp | Được, 02/01 |
| Tên miền trang web | Địa chỉ cửa hàng | Không ai nhớ | Nhà đăng ký | Không có | Không áp dụng |
| Ứng dụng ngân hàng | Thu, chi | Chủ | Ngân hàng | Sao kê, Tải về | Được, 02/01 |

| Phụ thuộc | Nếu mất thì hỏng việc gì | Việc xử lý | Người làm | Ngày hẹn |
|---|---|---|---|---|
| Phần mềm bán hàng đứng tên nhân viên cũ | Ngừng bán ngay, mất số tồn | Chuyển tài khoản về chủ, xuất thử hàng và tồn | Chủ | 05/01 |
| Tên miền không ai nhớ mật khẩu | Mất trang web và thư theo tên miền | Khôi phục quyền với nhà đăng ký | Chủ | 08/01 |
| Trang mạng xã hội đứng tên nhân viên cũ | Mất kênh nhận đơn | Thêm chủ làm quản trị, gỡ người cũ | Quản lý | 05/01 |

**Ca sai:** lúc đầu ô của phần mềm bán hàng ghi "Được", vì nhà cung cấp nói vậy. Xuất thử chỉ ra báo cáo PDF, không có tồn từng mặt hàng, nên phải sửa thành "Một phần".

Bảng công nợ không nằm trong ba dòng vì đã xuất được và mất nó chưa làm ngừng bán ngay. Nó vẫn cần một bản sao ngoài máy của chủ.

</details>

## Đạt khi

- Mỗi công cụ có người đứng tên, nơi giữ dữ liệu và cách xuất
- Có đúng ba phụ thuộc, mỗi cái có người xử lý và ngày hẹn
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Bạn được xem và xuất thử dữ liệu của chính mình. Không đổi hay xóa gì. Không đưa tệp đã xuất, mật khẩu hay thông tin khách vào bài nộp hoặc cho AI.
