# SW-028: AI soạn nhắc nợ, người duyệt mới gửi

Bài: [04.04 Tự động hóa có rào chắn](../../curriculum/V04-controls-automation/chapters/04.04.md) · Dữ liệu mẫu: [F-005](../../cases/AN-VIET/fixtures/F-005.yml) · Cách làm: S/P

## Các bước

1. Chọn khách giả có khoản nợ quá hạn
2. Để AI soạn lời nhắc kèm căn cứ số nợ
3. Người duyệt sửa hoặc từ chối; không gửi ra ngoài trong bài này
4. Làm ca sai: Đánh dấu khách đã trả ngay trước khi duyệt: lời nhắc phải bị hủy.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

| Việc | Trả lời |
|---|---|
| Khách, mã đơn | |
| Số tiền còn nợ, tính đến ngày nào | |
| Nguồn của con số | |
| Lời nhắc do AI soạn | |
| Người duyệt: sửa, đồng ý hay từ chối | |
| Kiểm lại nợ ngay trước khi duyệt | |
| Kết quả | |

Làm với khách mẫu Bình: đơn BH0001, hẹn trả 08/01/2027, hôm nay 15/01/2027. Bài này **không gửi** tin nào ra ngoài.

<details>
<summary>Lời giải mẫu (mở sau khi tự làm)</summary>

| Việc | Trả lời |
|---|---|
| Khách, mã đơn | Khách mẫu Bình, BH0001 |
| Số tiền còn nợ | 6.000.000, tính đến 15/01/2027 |
| Nguồn của con số | Sổ nợ: bán 9.000.000, đã thu 3.000.000 |
| Lời nhắc do AI soạn | "Chào anh/chị Bình, đơn BH0001 ngày 01/01 còn 6.000.000, hẹn 08/01. Anh/chị xem giúp em khi nào tiện thanh toán nhé. Nếu đã chuyển, anh/chị nhắn lại để em kiểm." |
| Người duyệt | Đồng ý, sửa cách xưng hô |
| Kiểm lại nợ ngay trước khi duyệt | Vẫn 6.000.000 |
| Kết quả | Đã duyệt, **không gửi** vì là bài học |

**Lời nhắc không đạt:** đe dọa, ghi số tiền không có nguồn, nhắc món nợ của người khác, hoặc gửi vào nhóm chung.

**Ca sai:** ngay trước khi duyệt, sổ báo khách đã trả 6.000.000. Hủy lời nhắc, ghi lý do "đã thanh toán". Nếu không đọc được sổ nợ thì cũng không gửi: tạo một việc chờ, giao cho kế toán.

</details>

## Đạt khi

- Không có tin nào đi khi chưa duyệt
- Lời nhắc dẫn đúng số nợ và đơn
- Lỗi sinh ra một việc chờ có người nhận
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
