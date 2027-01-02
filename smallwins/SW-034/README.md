# SW-034: Một thay đổi nhỏ có tiêu chí nghiệm thu và đường lùi

Bài: [05.04 Tùy biến theo yêu cầu của chủ](../../curriculum/V05-identity-mastery/chapters/05.04.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: S/P

## Các bước

1. Viết yêu cầu và ba tiêu chí nghiệm thu bằng lời thường
2. Để AI lập kế hoạch, duyệt, rồi làm trên bản thử
3. Chạy lại bộ kiểm cũ, sau đó thử lùi về
4. Làm ca sai: Nhập ghi chú rất dài hoặc có ký tự lạ: phải được xử lý, không làm hỏng màn hình.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Bước 2 và 3 chỉ làm khi có người kỹ thuật chỉ rõ sửa phần mềm nào, trên bản thử nào và chạy bộ kiểm bằng lệnh gì. Không có thì dừng ở bản yêu cầu.

| | Nội dung |
|---|---|
| Yêu cầu, một câu | |
| Ai dùng, dùng lúc nào | |
| Đạt khi (1) | |
| Đạt khi (2) | |
| Đạt khi (3) | |
| Không được làm hỏng | |
| Cách lùi về | |
| Người duyệt | |

<details>
<summary>Lời giải mẫu: thêm ghi chú bàn giao cho khách (mở sau khi tự làm)</summary>

| | Nội dung |
|---|---|
| Yêu cầu | Trên hồ sơ khách có ô "Ghi chú bàn giao" để người tiếp quản đọc trước khi gọi khách |
| Ai dùng, lúc nào | Nhân viên bán, khi nhận khách từ người khác |
| Đạt khi (1) | Ghi, lưu, mở lại thì ghi chú còn nguyên |
| Đạt khi (2) | Hồ sơ cũ chưa có ghi chú vẫn mở bình thường, ô để trống |
| Đạt khi (3) | Người chỉ có quyền xem thì đọc được, không sửa được |
| Không được làm hỏng | Số nợ, đơn hàng và tìm kiếm khách |
| Cách lùi về | Cài lại phiên bản trước; khôi phục bản sao lưu làm ngay trước khi sửa |
| Người duyệt | Chủ, sau khi xem thử trên bản thử |

Trước khi viết mã, hỏi AI: "Phần mềm đã có sẵn trường hay cấu hình nào làm được việc này chưa?" Có sẵn thì dùng, khỏi sửa.

| Ca thử | Phải thấy |
|---|---|
| Ghi chú 5.000 chữ | Báo giới hạn, hoặc lưu đủ; màn hình không vỡ |
| Ghi chú có dấu `<b>` và biểu tượng cảm xúc | Hiện đúng như đã gõ |
| Để trống | Lưu được |

</details>

Phần viết bản yêu cầu làm được ngay trên giấy. Phần sửa phần mềm **chưa ai chạy thử** trong repo này, nên nếu dừng ở bản yêu cầu thì ghi nhãn mô phỏng. Chỉ sửa trên bản thử, không bao giờ trên hệ thống đang bán.

## Đạt khi

- Ba tiêu chí đều được kiểm
- Các bài kiểm cũ vẫn đạt như trước khi sửa
- Lùi về được và dữ liệu mẫu còn nguyên
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
