# SW-026: Dự báo tiền bốn tuần và hai tình huống thu chậm

Bài: [04.02 Vốn lưu động và dự báo](../../curriculum/V04-controls-automation/chapters/04.02.md) · Dữ liệu mẫu: [F-005](../../cases/AN-VIET/fixtures/F-005.yml) · Cách làm: W/S

## Các bước

1. Lập bảng thu chi bốn tuần từ dữ liệu mẫu
2. Chạy hai kịch bản: thu chậm hai tuần và thu chậm bốn tuần
3. Chọn biện pháp cho tuần thiếu tiền và để chủ duyệt
4. Làm ca sai: Bỏ trống lịch thu của một khách: dự báo phải ghi thiếu dữ liệu, không tự đoán ngày.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Đầu kỳ có 13.000.000 tiền; khách Bình nợ 6.000.000, hẹn trả trong tuần 1. Các dòng thu chi dưới đây là giả định thêm cho bài:

| | Tuần 1 | Tuần 2 | Tuần 3 | Tuần 4 |
|---|---:|---:|---:|---:|
| Bán thu tiền ngay | 1.500.000 | 1.500.000 | 1.500.000 | 1.500.000 |
| Chi | 4.000.000 (mặt bằng) | 5.000.000 (lương) | 9.000.000 (nhập hàng) | 1.000.000 (khác) |

Tính số dư cuối mỗi tuần cho ba trường hợp. Số dư cuối tuần này là đầu tuần sau.

| Cuối tuần | 1 | 2 | 3 | 4 | Khách còn nợ cuối tuần 4 |
|---|---:|---:|---:|---:|---:|
| Khách trả đúng hẹn, tuần 1 | | | | | |
| Trả chậm hai tuần, tuần 3 | | | | | |
| Trả chậm bốn tuần, tuần 5 | | | | | |

<details>
<summary>Lời giải cho F-005 (mở sau khi tự làm)</summary>

| Cuối tuần | 1 | 2 | 3 | 4 | Khách còn nợ cuối tuần 4 |
|---|---:|---:|---:|---:|---:|
| Khách trả đúng hẹn | 16.500.000 | 13.000.000 | 5.500.000 | 6.000.000 | 0 |
| Chậm hai tuần | 10.500.000 | 7.000.000 | 5.500.000 | 6.000.000 | 0 |
| Chậm bốn tuần | 10.500.000 | 7.000.000 | **−500.000** | 0 | 6.000.000 |

Cách tính tuần 1 khi khách đúng hẹn: 13.000.000 + 6.000.000 + 1.500.000 − 4.000.000 = 16.500.000.

Chậm bốn tuần thì tuần 3 thiếu 500.000. Lãi không đổi, nhưng không đủ tiền nhập hàng.

| Biện pháp cho tuần 3 | Kết quả | Chủ duyệt |
|---|---|---|
| Chia đơn nhập: 6.000.000 tuần 3, phần còn lại sau khi khách trả | Cuối tuần 3 còn 2.500.000, tuần 4 còn 3.000.000 | Duyệt |

**Ca sai:** khách không hẹn ngày trả. Ghi "chưa có lịch thu, 6.000.000" ở một dòng riêng và để ngoài số dư. Không tự đoán tuần 1.

</details>

## Đạt khi

- Số dư cuối tuần này là số dư đầu tuần sau
- Khoản phải thu vẫn 6.000.000 cho tới khi có tiền thật
- Mỗi tuần thiếu tiền có một biện pháp được duyệt
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
