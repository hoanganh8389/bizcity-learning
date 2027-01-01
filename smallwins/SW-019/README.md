# SW-019: Đặt 100, nhận 98, hóa đơn 100

Bài: [03.01 Từ mua đến trả tiền](../../curriculum/V03-business-flow/chapters/03.01.md) · Dữ liệu mẫu: [F-006](../../cases/AN-VIET/fixtures/F-006.yml) · Cách làm: R/S + W

## Các bước

1. Đặt ba chứng từ của F-006 cạnh nhau
2. Ghi chênh lệch và các phương án xử lý
3. Chỉ ra ai có quyền quyết và chứng từ cần bổ sung
4. Làm ca sai: Đề nghị "sửa số nhận thành 100 cho khớp": quy trình phải chặn hoặc yêu cầu bằng chứng giao bù.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Số đã nhận giữ nguyên 98
- Ngoại lệ 2 đơn vị có người chịu trách nhiệm và trạng thái
- Chưa duyệt thì chưa thanh toán phần chênh
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
