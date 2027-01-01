# Prompt cho SW-028

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Việc nào giao cho máy làm được, việc nào phải chờ tôi gật?
Kết quả tôi muốn có: AI soạn nhắc nợ, người duyệt mới gửi.

Nguồn phải đọc:
- https://github.com/hoanganh8389/twin-brain/blob/d796df5395a58ab4d104bf373d509eb9cc712cfd/README.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/tuoi-no.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/contracts/BIZCITY-MCP-v1.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-005.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Chọn khách giả có khoản nợ quá hạn
   - Để AI soạn lời nhắc kèm căn cứ số nợ
   - Người duyệt sửa hoặc từ chối; không gửi ra ngoài trong bài này
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Không có tin nào đi khi chưa duyệt
- Lời nhắc dẫn đúng số nợ và đơn
- Lỗi sinh ra một việc chờ có người nhận
- Ca sai: Đánh dấu khách đã trả ngay trước khi duyệt: lời nhắc phải bị hủy.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
