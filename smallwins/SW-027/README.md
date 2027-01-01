# SW-027: Chuyển 10, nhận 9, tìm một món đang ở đâu

Bài: [04.03 Điều hành nhiều cửa hàng](../../curriculum/V04-controls-automation/chapters/04.03.md) · Dữ liệu mẫu: [F-010](../../cases/AN-VIET/fixtures/F-010.yml) · Cách làm: W/S

## Các bước

1. Lập phiếu chuyển và phiếu nhận theo F-010
2. Ghi trạng thái cho món còn thiếu
3. Lập bảng trách nhiệm và đối soát toàn chuỗi
4. Làm ca sai: B xác nhận nhận 11: phải bị chặn hoặc thành ngoại lệ.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- A giảm 10, B tăng 9, một món ở trạng thái đang xác minh
- Tổng toàn chuỗi không tăng
- Có người và hạn xác minh
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
