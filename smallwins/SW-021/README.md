# SW-021: Bán 9 triệu, thu 3 triệu, còn phải thu 6 triệu

Bài: [03.03 Từ khách đến thu tiền](../../curriculum/V03-business-flow/chapters/03.03.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv), [F-004](../../cases/AN-VIET/fixtures/F-004.yml) · Cách làm: R/S

## Các bước

1. Lập đơn 60 sản phẩm và ghi nhận thu 3.000.000
2. Mở công nợ và truy ngược về đơn
3. Làm tiếp phần trả hàng F-004 trên bản sao của fixture
4. Làm ca sai: Trả nhiều hơn số đã mua: phải bị chặn hoặc thành ngoại lệ.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Phải thu 6.000.000 trước khi trả hàng
- Sau trả hàng: phải thu 5.700.000, tồn 4.200.000, tiền giữ 13.000.000
- Phiếu trả mở được đơn gốc
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
