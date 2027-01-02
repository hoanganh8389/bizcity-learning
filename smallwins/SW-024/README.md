# SW-024: Bộ chứng cứ cho một giao dịch, kế toán duyệt

Bài: [03.06 Hóa đơn và giải trình](../../curriculum/V03-business-flow/chapters/03.06.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: W/R/S

## Các bước

1. Đặt hóa đơn mẫu cạnh đơn và sổ
2. Ghi điểm khớp, điểm lệch và căn cứ
3. Gom thành bộ chứng cứ và chuyển kế toán xem
4. Làm ca sai: Bỏ một chứng từ khỏi bộ: người duyệt phải phát hiện và trả lại.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bộ chứng từ mẫu

Mọi chứng từ dưới đây là giả, chỉ để học. Trong bộ có **hai** điểm lệch.

| Chứng từ | Số | Ngày | Khách | Số lượng | Số tiền |
|---|---|---|---|---:|---:|
| Đơn bán | BH0001 | 01/01/2027 | Khách mẫu Bình | 60 | 9.000.000 |
| Phiếu giao, khách ký nhận | GH0001 | 01/01/2027 | Khách mẫu Bình | 60 | |
| Phiếu thu | PT0001 | 01/01/2027 | Khách mẫu Bình | | 3.000.000 |
| Dòng trên sổ nợ | BH0001 | 01/01/2027 | Khách mẫu Bình | | còn 6.000.000 |
| Hóa đơn mẫu, không có giá trị | HD-MAU-01 | 03/01/2027 | Cửa hàng Bình | 60 | 9.000.000 |

| Điểm so | Khớp hay lệch | Giải thích hoặc câu cần hỏi | Ai trả lời | Trạng thái |
|---|---|---|---|---|
| | | | | |

<details>
<summary>Lời giải (mở sau khi tự làm)</summary>

| Điểm so | Khớp hay lệch | Giải thích hoặc câu cần hỏi | Ai trả lời | Trạng thái |
|---|---|---|---|---|
| Số lượng | Khớp | Đơn, giao và hóa đơn đều 60 | | Xong |
| Tổng tiền | Khớp | Đơn và hóa đơn đều 9.000.000 | | Xong |
| Đã thu và còn nợ | Khớp | 3.000.000 + 6.000.000 = 9.000.000 | | Xong |
| Ngày | **Lệch** | Giao 01/01, hóa đơn 03/01. Thời điểm lập như vậy có đúng không? | Kế toán | Chờ |
| Tên khách | **Lệch** | "Khách mẫu Bình" và "Cửa hàng Bình" có phải một bên không? | Kế toán | Chờ |

Học viên nêu câu hỏi, kế toán trả lời theo quy định đang áp dụng. Bài này không kết luận đúng sai về thuế.

**Ý kiến kế toán mẫu:** "Trả lại. Bổ sung giải thích về ngày và tên trên hóa đơn."

**Ca sai:** rút phiếu giao khỏi bộ rồi đưa người duyệt. Họ phải hỏi "bằng chứng giao 60 cái đâu?" và trả lại. Nếu họ duyệt luôn, hãy thêm danh sách kiểm năm mục vào bìa hồ sơ.

</details>

## Đạt khi

- Bộ chứng cứ có đơn, giao nhận, thu tiền, sổ và hóa đơn mẫu
- Mỗi điểm lệch có giải thích hoặc trạng thái chờ
- Kế toán ghi ý kiến duyệt hoặc trả lại
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
