# SW-025: Bảy chỉ số, số nào cũng có nguồn

Bài: [04.01 Bảng điều hành của chủ](../../curriculum/V04-controls-automation/chapters/04.01.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: W/S

## Các bước

1. Chọn bảy chỉ số về tiền, hàng, khách, nợ
2. Gắn nguồn, thời điểm và trạng thái cho từng số
3. Nhờ AI diễn giải rồi tự kiểm lại hai số bất kỳ
4. Làm ca sai: Xóa nguồn của một chỉ số: bảng phải hiện "chưa có dữ liệu", không được hiện 0.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Đủ bảy chỉ số, số nào cũng có nguồn, thời điểm, trạng thái
- Hai số kiểm ngẫu nhiên khớp nguồn
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
