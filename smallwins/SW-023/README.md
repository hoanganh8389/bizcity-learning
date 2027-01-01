# SW-023: Mở từ lãi gộp 3 triệu về từng chứng từ

Bài: [03.05 Một sổ, nhiều báo cáo](../../curriculum/V03-business-flow/chapters/03.05.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: R/S

## Các bước

1. Mở báo cáo lãi gộp của dữ liệu mẫu
2. Lần về sổ, rồi về chứng từ gốc
3. Đối chiếu tồn 4.000.000 và phải thu 6.000.000 cùng thời điểm
4. Làm ca sai: Đổi ngày báo cáo về trước khi bán: lãi gộp phải bằng 0.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Từ 3.000.000 mở được tới từng chứng từ
- Tồn và phải thu khớp, có ghi ngày và phạm vi
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
