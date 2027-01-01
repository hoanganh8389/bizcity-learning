# Prompt cho SW-025

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Mỗi sáng tôi cần nhìn bảy số nào để biết doanh nghiệp có ổn không?
Kết quả tôi muốn có: Bảy chỉ số, số nào cũng có nguồn.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/bao-cao-chung.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/tong-quan.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/so-du-tien.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-001.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Chọn bảy chỉ số về tiền, hàng, khách, nợ
   - Gắn nguồn, thời điểm và trạng thái cho từng số
   - Nhờ AI diễn giải rồi tự kiểm lại hai số bất kỳ
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Đủ bảy chỉ số, số nào cũng có nguồn, thời điểm, trạng thái
- Hai số kiểm ngẫu nhiên khớp nguồn
- Ca sai: Xóa nguồn của một chỉ số: bảng phải hiện "chưa có dữ liệu", không được hiện 0.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
