# Prompt cho SW-026

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Bốn tuần nữa tôi có đủ tiền trả lương và nhà cung cấp không?
Kết quả tôi muốn có: Dự báo tiền bốn tuần và hai tình huống thu chậm.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/tuoi-no.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/luu-chuyen-tien-te.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/ke-hoach-tai-chinh.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-005.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Lập bảng thu chi bốn tuần từ dữ liệu mẫu
   - Chạy hai kịch bản: thu chậm hai tuần và thu chậm bốn tuần
   - Chọn biện pháp cho tuần thiếu tiền và để chủ duyệt
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Số dư cuối tuần này là số dư đầu tuần sau
- Khoản phải thu vẫn 6.000.000 cho tới khi có tiền thật
- Mỗi tuần thiếu tiền có một biện pháp được duyệt
- Ca sai: Bỏ trống lịch thu của một khách: dự báo phải ghi thiếu dữ liệu, không tự đoán ngày.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
