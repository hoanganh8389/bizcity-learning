# Prompt cho SW-013

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Khi hai phần mềm ghi khác nhau, tôi tin bên nào?
Kết quả tôi muốn có: Năm khách, năm sản phẩm, ai giữ bản gốc.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/du-lieu-goc.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/quy-dinh-du-lieu-danh-muc.md
- https://github.com/hoanganh8389/open-cake/blob/d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd/docs/contracts/BIZCITY-CONTACT-v1.md
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Lập bảng nơi giữ bản gốc cho khách, hàng, giá, kho, tổ chức
   - Ghép năm khách và năm sản phẩm giữa hai nguồn mẫu bằng mã
   - Ghi lý do cho từng cặp ghép
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Mỗi loại dữ liệu có đúng một nơi được sửa
- Mười cặp đều có quyết định ghép hoặc chưa ghép, dựa trên mã hoặc bằng chứng, không dựa vào tên giống
- Ca sai: Thêm hai khách trùng tên khác số điện thoại: không được ghép.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
