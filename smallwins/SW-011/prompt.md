# Prompt cho SW-011

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Nếu máy hỏng tối nay, sáng mai tôi lấy lại được gì?
Kết quả tôi muốn có: Khôi phục bản sao lưu ở nơi khác và đối chiếu.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/7e652a00b6f3dcfb62a0f467922971ec601f045c/docs/ops/SAO-LUU-KHOI-PHUC.md
- https://github.com/hoanganh8389/open-ketoan/blob/7e652a00b6f3dcfb62a0f467922971ec601f045c/docs/huong-dan/phan-quyen.md
- https://github.com/hoanganh8389/open-ketoan/blob/7e652a00b6f3dcfb62a0f467922971ec601f045c/docs/huong-dan/nguoi-dung.md
- https://github.com/hoanganh8389/open-backend/blob/c770b86405230a07fac0ac17662077b4ff5ad173/docs/silk/trust.restore-integrity.silk.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-009.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Ghi số chứng từ, tồn, phải thu, số dư trước khi sao lưu
   - Sao lưu dữ liệu mẫu và khôi phục vào một bản thử khác
   - So từng số trước và sau; tạo một tài khoản quyền hạn chế
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Bốn số trước và sau khớp nhau
- Khôi phục vào bản khác, không đè lên bản gốc
- Tài khoản hạn chế không xem và không đổi được danh sách người dùng
- Ca sai: Dùng một tệp sao lưu cố ý bị cắt cụt: quy trình phải báo lỗi, không được báo thành công.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
