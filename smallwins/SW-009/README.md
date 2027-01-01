# SW-009: Một đơn bán, kiểm đủ đơn, tiền và tồn

Bài: [01.03 Quầy bán và ca bán](../../curriculum/V01-setup/chapters/01.03.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: R/S

## Các bước

1. Ghi tồn và tiền đầu ca
2. Bán một đơn mẫu, in hoặc lưu phiếu
3. So tồn, tiền và đơn sau khi bán; đóng ca
4. Làm ca sai: Bán vượt số tồn: ghi lại hệ thống chặn, cảnh báo hay cho qua, rồi so với chính sách của cửa hàng.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Tồn giảm đúng số đã bán
- Tiền trong ca tăng đúng số đã thu
- Mở được đơn từ báo cáo
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
