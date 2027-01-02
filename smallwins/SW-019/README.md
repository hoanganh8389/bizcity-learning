# SW-019: Đặt 100, nhận 98, hóa đơn 100

Bài: [03.01 Từ mua đến trả tiền](../../curriculum/V03-business-flow/chapters/03.01.md) · Dữ liệu mẫu: [F-006](../../cases/AN-VIET/fixtures/F-006.yml) · Cách làm: R/S + W

## Các bước

1. Đặt ba chứng từ của F-006 cạnh nhau
2. Ghi chênh lệch và các phương án xử lý
3. Chỉ ra ai có quyền quyết và chứng từ cần bổ sung
4. Làm ca sai: Đề nghị "sửa số nhận thành 100 cho khớp": quy trình phải chặn hoặc yêu cầu bằng chứng giao bù.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

| | Đơn đặt | Phiếu nhận | Hóa đơn |
|---|---:|---:|---:|
| Số lượng | 100 | 98 | 100 |
| Đơn giá | 100.000 | 100.000 | 100.000 |
| Thành tiền | | | |

| Chênh lệch | Số tiền | Các cách xử lý | Ai quyết | Chứng từ còn thiếu | Trạng thái | Hạn |
|---|---:|---|---|---|---|---|
| | | | | | | |

Hôm nay nên trả nhà cung cấp bao nhiêu?

<details>
<summary>Lời giải cho F-006 (mở sau khi tự làm)</summary>

| | Đơn đặt | Phiếu nhận | Hóa đơn |
|---|---:|---:|---:|
| Số lượng | 100 | 98 | 100 |
| Đơn giá | 100.000 | 100.000 | 100.000 |
| Thành tiền | 10.000.000 | 9.800.000 | 10.000.000 |

| Chênh lệch | Số tiền | Các cách xử lý | Ai quyết | Chứng từ còn thiếu | Trạng thái | Hạn |
|---|---:|---|---|---|---|---|
| Thiếu 2 cái | 200.000 | Giao bù, hoặc nhà cung cấp điều chỉnh hóa đơn | Chủ | Phiếu giao bù, hoặc chứng từ điều chỉnh | Chờ nhà cung cấp | 3 ngày |

Phần không tranh cãi là 9.800.000. 200.000 còn lại giữ lại cho tới khi có chứng từ. Trả 9.800.000 ngay hay chờ đủ rồi trả một lần là quyết định của chủ theo thỏa thuận mua bán. Cách xử lý hóa đơn thật thì hỏi kế toán.

**Ca sai:** có người đề nghị sửa phiếu nhận thành 100 cho khớp. Không được: lúc đó kho trên sổ có 100 mà trên kệ chỉ 98, và cửa hàng trả tiền cho 2 cái không có. Chỉ ghi thêm khi 2 cái giao bù tới nơi, bằng một phiếu nhận mới.

</details>

Bài này làm trên giấy. Open Kế Toán có màn **Đối chiếu hoá đơn (MH31)** cho việc này, nhưng bài chưa chạy thử màn đó.

## Đạt khi

- Số đã nhận giữ nguyên 98
- Ngoại lệ 2 đơn vị có người chịu trách nhiệm và trạng thái
- Chưa duyệt thì chưa thanh toán phần chênh
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
