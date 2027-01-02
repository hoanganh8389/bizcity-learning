# SW-017: Từ hội thoại thành đơn mà không mất dấu

Bài: [02.05 Từ khách sang đơn và người tiếp quản](../../curriculum/V02-connect/chapters/02.05.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: I

## Các bước

1. Mô phỏng một hội thoại chốt đơn
2. Tạo yêu cầu đặt hàng có mã khách
3. Chuyển sang đơn và ghi người xử lý từng bước
4. Làm ca sai: Hủy yêu cầu trước khi thành đơn: không được còn đơn hay doanh thu.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Làm bằng bảng, ghi nhãn **mô phỏng**. Trong bài này, doanh thu tính khi khách nhận hàng. Chưa có bản nối thật nào được nghiệm thu cho bài này.

Hội thoại mẫu: "Cho chị 2 cái sản phẩm A." – "Dạ 300.000, giao chiều mai." – "Ok em."

| Bước | Mã | Dẫn về mã nào | Trạng thái | Người xử lý | Đã có doanh thu chưa? |
|---|---|---|---|---|---|
| Hội thoại | HT-01 | | | | |
| Yêu cầu đặt hàng | YC-01 | | | | |
| Đơn bán | DB-01 | | | | |
| Giao hàng | GH-01 | | | | |
| Thu tiền | PT-01 | | | | |

<details>
<summary>Lời giải (mở sau khi tự làm)</summary>

| Bước | Mã | Dẫn về mã nào | Trạng thái | Người xử lý | Đã có doanh thu chưa? |
|---|---|---|---|---|---|
| Hội thoại | HT-01 | Khách C001 | Đã chốt ý | Nhân viên chat | Chưa |
| Yêu cầu đặt hàng | YC-01 | HT-01 | Chờ xác nhận tồn | Nhân viên chat | Chưa |
| Đơn bán | DB-01 | YC-01 | Đã nhận | Nhân viên bán | Chưa |
| Giao hàng | GH-01 | DB-01 | Khách đã nhận 2 cái | Người giao | Trong bài này: có, 300.000 |
| Thu tiền | PT-01 | DB-01 | Đã thu 300.000 | Thu ngân | Không thêm; chỉ hết nợ |

Thời điểm ghi doanh thu ngoài đời do kế toán của bạn quyết theo quy định đang áp dụng. Phần mềm chăm khách không ghi sổ; nó chỉ gửi yêu cầu.

**Truy ngược:** PT-01 → DB-01 → YC-01 → HT-01 → C001.

**Ca sai:** khách đổi ý khi YC-01 còn chờ. Chuyển YC-01 sang "đã hủy", ghi lý do và người hủy. Không tạo DB-01, doanh thu là 0. Dòng hủy vẫn giữ lại để biết vì sao mất đơn.

</details>

## Đạt khi

- Từ đơn mở ngược được về khách và yêu cầu
- Mỗi bước có một người xử lý
- Phần mềm chăm khách không tự ghi sổ kế toán
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
