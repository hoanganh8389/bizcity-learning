# SW-036: Trình diễn một luồng và kế hoạch chín mươi ngày

Bài: [05.06 Bài tổng kết: doanh nghiệp của chính bạn](../../curriculum/V05-identity-mastery/chapters/05.06.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: W/S/R/I

## Các bước

1. Chọn một luồng đã làm được và gom bằng chứng
2. Trình diễn, trả lời phản biện
3. Chốt kế hoạch chín mươi ngày và người chịu trách nhiệm
4. Làm ca sai: Người chấm chọn ngẫu nhiên một con số và yêu cầu mở về chứng từ.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Chuẩn bị

Chọn **một** luồng bạn làm lại được trước mặt người khác. Một luồng chắc hơn cả hệ thống nói miệng.

| Phút | Việc |
|---:|---|
| 1 | Câu hỏi kinh doanh và vì sao chọn nó |
| 4 | Làm trực tiếp: từ sự việc tới con số |
| 2 | Làm một ca sai, cho thấy nó bị chặn |
| 3 | Người chấm chọn một số bất kỳ, bạn mở về chứng từ |
| 2 | Cái gì là mô phỏng, cái gì chưa làm |
| 3 | Kế hoạch chín mươi ngày |

| Mốc | Việc | Người chịu trách nhiệm | Đo bằng | Nếu không được thì |
|---|---|---|---|---|
| 30 ngày | | | | |
| 60 ngày | | | | |
| 90 ngày | | | | |

Hồ sơ nộp theo [danh sách tổng kết](../../rubrics/capstone.md), chấm theo [thang điểm](../../rubrics/learner-score.yml). Đạt từ 80 điểm và không phạm lỗi nào bị trượt ngay (mục `automatic_fail` trong thang điểm).

<details>
<summary>Ví dụ: An Việt (mở sau khi tự làm)</summary>

**Luồng:** "Lãi 3 triệu, sao tiền giảm 7 triệu?" An Việt chạy F-001 từ góp vốn tới lãi gộp.

**Người chấm hỏi:** "6.000.000 khách nợ từ đâu ra?" Trả lời đạt: mở BH0001, chỉ tổng 9.000.000 và dòng thu 3.000.000.

**Ghi nhãn:** sổ sách chạy trên bản thử; phần khách hàng làm trên bảng giấy, là mô phỏng.

| Mốc | Việc | Người chịu trách nhiệm | Đo bằng | Nếu không được thì |
|---|---|---|---|---|
| 30 ngày | Chốt ca bằng phiếu hai chữ ký | Quản lý | Đủ phiếu cho mọi ca | Chủ chốt cùng một tuần |
| 60 ngày | Ghi song song sổ cũ và bản thử một tháng | Kế toán | Hai sổ khớp cuối tháng | Giữ sổ cũ, tìm chỗ lệch |
| 90 ngày | Quyết có dùng thật không | Chủ, sau khi kế toán rà | Biên bản quyết định | Tiếp tục bản thử |

</details>

## Đạt khi

- Một luồng chạy lại được trước người chấm
- Phần mô phỏng được ghi nhãn rõ
- Hồ sơ đủ các mục trong rubrics/capstone.md
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
