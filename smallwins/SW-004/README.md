# SW-004: Vẽ đường đi của một mặt hàng

Bài: [00.04 Hàng hóa và giao dịch](../../curriculum/V00-ownership/chapters/00.04.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: W

## Các bước

1. Chọn một mặt hàng bán chạy
2. Vẽ từng bước từ mua, nhận, cất, bán tới thu tiền
3. Ghi chứng từ và người xác nhận ở mỗi bước
4. Làm ca sai: Tìm một bước không có chứng từ hoặc không có người xác nhận; nếu không tìm ra, nhờ thủ kho phản biện sơ đồ.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Chọn một mặt hàng của bạn. Chỉ học thử thì dùng sản phẩm A của An Việt.

| Bước | Việc xảy ra | Chứng từ | Người làm | Người xác nhận | Lúc nào |
|---|---|---|---|---|---|
| Đặt mua | | | | | |
| Nhận hàng | | | | | |
| Trả tiền nhà cung cấp | | | | | |
| Cất kho | | | | | |
| Bán và giao | | | | | |
| Thu tiền | | | | | |

**Quy đổi đơn vị:** sản phẩm A nhập theo thùng, mỗi thùng 20 cái, giá 2.000.000 một thùng. An Việt nhập 5 thùng và bán 60 cái. Nhập bao nhiêu cái, giá vốn một cái bao nhiêu, còn lại mấy thùng?

<details>
<summary>Lời giải mẫu: An Việt (mở sau khi tự làm)</summary>

| Bước | Việc xảy ra | Chứng từ | Người làm | Người xác nhận | Lúc nào |
|---|---|---|---|---|---|
| Đặt mua | Đặt 5 thùng | Đơn đặt hàng | Quản lý | Chủ | 8 giờ |
| Nhận hàng | Đếm đủ 5 thùng | Phiếu nhập | Thủ kho | Người giao ký | 10 giờ |
| Trả tiền | Trả 10.000.000 | Phiếu chi | Chủ | Nhà cung cấp ký | 10 giờ 30 |
| Cất kho | Xếp lên kệ | **Không có** | Thủ kho | **Không có** | 11 giờ |
| Bán và giao | Giao 60 cái | Đơn bán | Nhân viên bán | Khách ký nhận | 15 giờ |
| Thu tiền | Thu 3.000.000, khách nợ 6.000.000 | Phiếu thu, sổ nợ | Thu ngân | Chủ | 15 giờ |

**Quy đổi:** 5 × 20 = 100 cái. 2.000.000 ÷ 20 = 100.000 một cái. Còn 40 cái, tức 2 thùng.

**Ca sai:** bước cất kho không có chứng từ và không ai xác nhận. Nếu hàng vỡ lúc xếp kệ thì không ai biết từ khi nào. Cách bịt: thủ kho ghi vị trí và số thùng lên phiếu nhập, quản lý ký.

</details>

## Đạt khi

- Mỗi bước có chứng từ, thời điểm và người xác nhận; bước nào thiếu thì được đánh dấu kèm cách bịt
- Quy đổi đơn vị tính được kiểm bằng một ví dụ số
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
