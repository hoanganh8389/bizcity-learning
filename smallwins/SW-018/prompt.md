# Prompt cho SW-018

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Nếu lộ một khóa kết nối, người khác làm được gì và tôi khóa lại ra sao?
Kết quả tôi muốn có: AI hỏi được doanh số nhưng không vượt được quyền.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/khoa-api.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/phan-quyen.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/nhat-ky-kiem.md
- https://github.com/hoanganh8389/open-backend/blob/c770b86405230a07fac0ac17662077b4ff5ad173/docs/BAO-MAT.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-008.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Tạo khóa giới hạn một đơn vị mẫu
   - Thử đọc đúng phạm vi, rồi thử sửa và thử xem đơn vị khác
   - Thu hồi khóa và thử lại
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Đọc đúng phạm vi thành công
- Sửa dữ liệu và xem đơn vị khác đều bị từ chối
- Sau khi thu hồi, khóa không dùng được nữa
- Ca sai: Chính hai lần thử vượt quyền ở trên là ca sai bắt buộc; thiếu một lần là chưa đạt.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
