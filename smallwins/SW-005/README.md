# SW-005: Năm rủi ro, mỗi rủi ro một kiểm soát và một người giữ

Bài: [00.05 Kiểm soát và chịu trách nhiệm](../../curriculum/V00-ownership/chapters/00.05.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: W

## Các bước

1. Liệt kê rủi ro theo tiền, hàng, khách, dữ liệu, quyền
2. Chọn năm rủi ro lớn nhất theo thiệt hại và tần suất
3. Gán cho mỗi cái một kiểm soát, một người giữ, một bằng chứng
4. Làm ca sai: Chọn một kiểm soát và hỏi bằng chứng tuần trước: không có bằng chứng thì coi như chưa chạy.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Chấm **thiệt hại** và **tần suất** từ 1 (thấp) đến 3 (cao), nhân với nhau rồi chọn năm rủi ro cao điểm nhất.

| Rủi ro | Thiệt hại | Tần suất | Điểm | Kiểm soát | Người giữ | Bằng chứng | Lần chạy gần nhất |
|---|---:|---:|---:|---|---|---|---|
| | | | | | | | |

**Kiểm soát** là một việc có người làm, có lịch và để lại dấu vết. **Kiểm soát bù** là việc kiểm thêm do người khác làm, khi một người phải kiêm hai việc. "Nhắc mọi người cẩn thận" không phải kiểm soát.

<details>
<summary>Lời giải mẫu: An Việt (mở sau khi tự làm)</summary>

| Rủi ro | Thiệt hại | Tần suất | Điểm | Kiểm soát | Người giữ | Bằng chứng | Lần chạy gần nhất |
|---|---:|---:|---:|---|---|---|---|
| Tiền mặt cuối ca lệch | 2 | 3 | 6 | Hai người cùng đếm, ghi trước khi về | Quản lý | Phiếu chốt ca có hai chữ ký | Hôm qua |
| Trả tiền cho hàng chưa nhận | 3 | 2 | 6 | So đơn, phiếu nhận, hóa đơn trước khi chi | Kế toán | Ba chứng từ ghim chung | 30/12 |
| Khách nợ quá lâu | 3 | 2 | 6 | Xem nợ quá hạn mỗi thứ Hai | Chủ | Danh sách nợ có ghi chú | 28/12 |
| Hàng hết hạn trên kệ | 2 | 2 | 4 | Kiểm lô gần hạn mỗi tuần | Thủ kho | Phiếu kiểm có ngày | **Chưa có** |
| Mất dữ liệu bán hàng | 3 | 1 | 3 | Sao lưu hằng đêm, khôi phục thử mỗi tháng | Quản lý | Biên bản khôi phục thử | **Chưa có** |

**Tự duyệt việc của mình:** chủ vừa chi tiền vừa ghi sổ chi. Cửa hàng nhỏ khó tách người, nên An Việt thêm kiểm soát bù: kế toán đối chiếu sổ chi với sao kê mỗi tuần.

**Ca sai:** hỏi bằng chứng kiểm lô tuần trước thì không có phiếu nào. Kiểm soát này mới nằm trên giấy, nên ghi "chưa chạy" và hẹn ngày làm lần đầu.

</details>

## Đạt khi

- Năm rủi ro đều có kiểm soát, người giữ và bằng chứng
- Không có người nào tự duyệt việc của chính mình ở rủi ro cao mà không có kiểm soát bù
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
