# SW-005: Năm rủi ro, mỗi rủi ro một kiểm soát và một người giữ

Bài: [00.05 Kiểm soát và chịu trách nhiệm](../../curriculum/V00-ownership/chapters/00.05.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: W

## Các bước

1. Liệt kê rủi ro theo tiền, hàng, khách, dữ liệu, quyền
2. Chọn năm rủi ro lớn nhất theo thiệt hại và tần suất
3. Gán cho mỗi cái một kiểm soát, một người giữ, một bằng chứng
4. Làm ca sai: Chọn một kiểm soát và hỏi bằng chứng tuần trước: không có bằng chứng thì coi như chưa chạy.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Năm rủi ro đều có kiểm soát, người giữ và bằng chứng
- Không có người nào tự duyệt việc của chính mình ở rủi ro cao mà không có kiểm soát bù
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
