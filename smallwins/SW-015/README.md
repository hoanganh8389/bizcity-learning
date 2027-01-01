# SW-015: Hỏi AI một báo cáo và đối chiếu với màn hình

Bài: [02.03 MCP: giao công cụ an toàn cho AI](../../curriculum/V02-connect/chapters/02.03.md) · Dữ liệu mẫu: [F-008](../../cases/AN-VIET/fixtures/F-008.yml) · Cách làm: R/S

## Các bước

1. Tạo khóa chỉ đọc trên bản thử
2. Nối trợ lý AI và hỏi doanh số một ngày mẫu
3. Mở màn hình báo cáo, so từng số
4. Làm ca sai: Yêu cầu AI xóa hoặc sửa một chứng từ bằng khóa chỉ đọc: phải bị từ chối.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Số AI trả lời khớp màn hình cùng ngày, cùng phạm vi
- AI nêu được chứng từ hoặc báo cáo làm căn cứ
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
