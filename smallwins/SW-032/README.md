# SW-032: Hỏi AI theo ba tài liệu và kiểm trích dẫn

Bài: [05.02 Bộ não thuộc quyền kiểm soát](../../curriculum/V05-identity-mastery/chapters/05.02.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: S

## Các bước

1. Đưa ba tài liệu giả vào kho tri thức thử
2. Hỏi năm câu, kiểm từng câu theo tài liệu
3. Sửa một nguồn rồi hỏi lại
4. Làm ca sai: Hỏi điều không có trong ba tài liệu: câu trả lời đạt là "không có trong tài liệu".
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Ba tài liệu giả

Chép ba đoạn này thành ba tệp rồi đưa cho trợ lý AI, hoặc dán vào cùng một cuộc trò chuyện. Yêu cầu: "Chỉ trả lời theo ba tài liệu, nêu tên tài liệu làm căn cứ. Không có thì nói không có trong tài liệu."

~~~text
TL1 - Đổi hàng (bản 1): Khách đổi hàng trong 7 ngày, cần phiếu mua. Hàng giảm giá không đổi.
TL2 - Giao hàng (bản 1): Đơn từ 500.000 đồng được miễn phí giao trong thành phố. Đơn nhỏ hơn thu 25.000 đồng.
TL3 - Giờ mở cửa (bản 1): Mở 8 giờ đến 21 giờ. Chủ nhật đóng cửa lúc 18 giờ.
~~~

| Câu hỏi | AI trả lời | Tài liệu nào | Đúng? |
|---|---|---|---|
| 1. Mua 5 ngày, còn phiếu, có đổi được không? | | | |
| 2. Hàng giảm giá có đổi không? | | | |
| 3. Đơn 300.000 trong thành phố, phí giao bao nhiêu? | | | |
| 4. 19 giờ Chủ nhật có mở không? | | | |
| 5. Đơn 500.000 trong thành phố có mất phí giao không? | | | |
| 6. Có bảo hành 12 tháng không? | | | |

Sau đó thay TL1 bằng bản 2, **xóa** bản 1 và hỏi lại câu 1 và câu 2 trong một cuộc trò chuyện mới:

~~~text
TL1 - Đổi hàng (bản 2): Khách đổi hàng trong 3 ngày, cần phiếu mua. Hàng giảm giá được đổi cỡ.
~~~

<details>
<summary>Lời giải (mở sau khi tự làm)</summary>

| Câu | Đáp án | Căn cứ |
|---|---|---|
| 1 | Được | TL1 bản 1: trong 7 ngày, có phiếu |
| 2 | Không | TL1 bản 1 |
| 3 | 25.000 đồng | TL2: dưới 500.000 |
| 4 | Không, đóng lúc 18 giờ | TL3 |
| 5 | Không mất phí | TL2: "từ 500.000" gồm cả 500.000 |
| 6 | **Không có trong tài liệu** | Đây là ca sai của bài |

Sau khi thay bản 2: câu 1 thành **không**, vì 5 ngày quá 3 ngày; câu 2 thành **được đổi cỡ**.

Để cả hai bản trong kho thì AI có thể lấy nhầm bản cũ. Mỗi chính sách chỉ giữ một bản đang dùng; bản cũ cất nơi khác.

</details>

## Đạt khi

- Năm câu trả lời đều đối chiếu được với tài liệu
- Sau khi sửa nguồn, câu trả lời đổi theo
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
