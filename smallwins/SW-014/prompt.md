# Prompt cho SW-014

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Hai phần mềm trao việc cho nhau thì ai xác nhận đã nhận?
Kết quả tôi muốn có: Đọc hợp đồng API và mô tả một chứng từ mẫu.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/api-tich-hop.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/thu-api.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/khoa-api.md
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Nhờ AI đọc tài liệu API và giải thích bằng lời thường
   - Vẽ luồng gửi một chứng từ: gửi gì, nhận lại gì, lỗi thì sao
   - Nếu có bản thử được duyệt, gọi một yêu cầu chỉ đọc
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Sơ đồ có bước xác nhận đã nhận và mã tham chiếu
- Nêu được ít nhất hai lỗi có thể gặp và người xử lý
- Ca sai: Gửi hoặc mô phỏng một yêu cầu thiếu trường bắt buộc: phải bị từ chối với lý do đọc được.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
