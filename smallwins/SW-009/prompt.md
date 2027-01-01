# Prompt cho SW-009

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Bán xong một đơn, tôi kiểm ở đâu để chắc tiền và hàng đều đúng?
Kết quả tôi muốn có: Một đơn bán, kiểm đủ đơn, tiền và tồn.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/pos-don-ban.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/pos-ca-ban.md
- https://github.com/hoanganh8389/open-kiot/blob/eddc26a5c2913b447e62a91cc75995603c2c21df/docs/huong-dan/dung-doc-lap.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-001.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Ghi tồn và tiền đầu ca
   - Bán một đơn mẫu, in hoặc lưu phiếu
   - So tồn, tiền và đơn sau khi bán; đóng ca
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Tồn giảm đúng số đã bán
- Tiền trong ca tăng đúng số đã thu
- Mở được đơn từ báo cáo
- Ca sai: Bán vượt số tồn: ghi lại hệ thống chặn, cảnh báo hay cho qua, rồi so với chính sách của cửa hàng.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
