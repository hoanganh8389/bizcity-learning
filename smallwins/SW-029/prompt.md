# Prompt cho SW-029

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Làm sao phát hiện bất thường mà không nghi oan người của mình?
Kết quả tôi muốn có: Ba ngoại lệ và một sổ điều tra.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/ban-dieu-tra.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/nhat-ky-kiem.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/pos-canh-bao.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-002, F-003, F-004.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Đặt quy tắc tìm trùng, trả hàng thiếu gốc và lệch tồn
   - Chạy trên dữ liệu mẫu, liệt kê ngoại lệ
   - Lập sổ điều tra với giả thuyết và bằng chứng cần tìm
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Tìm đủ ba ngoại lệ đã cài trong dữ liệu
- Mỗi ngoại lệ có ít nhất hai cách giải thích và một bước kiểm tiếp
- Ca sai: Cài thêm hai đơn giống số tiền nhưng khác khách: không được báo là trùng.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
