# SW-024: Bộ chứng cứ cho một giao dịch, kế toán duyệt

Bài: [03.06 Hóa đơn và giải trình](../../curriculum/V03-business-flow/chapters/03.06.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: W/R/S

## Các bước

1. Đặt hóa đơn mẫu cạnh đơn và sổ
2. Ghi điểm khớp, điểm lệch và căn cứ
3. Gom thành bộ chứng cứ và chuyển kế toán xem
4. Làm ca sai: Bỏ một chứng từ khỏi bộ: người duyệt phải phát hiện và trả lại.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Bộ chứng cứ có đơn, giao nhận, thu tiền, sổ và hóa đơn mẫu
- Mỗi điểm lệch có giải thích hoặc trạng thái chờ
- Kế toán ghi ý kiến duyệt hoặc trả lại
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
