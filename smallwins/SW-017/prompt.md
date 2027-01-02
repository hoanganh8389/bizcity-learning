# Prompt cho SW-017

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Khách chốt trong tin nhắn thì đơn hàng có nối được về đúng khách đó không?
Kết quả tôi muốn có: Từ hội thoại thành đơn mà không mất dấu.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-kiot/blob/eddc26a5c2913b447e62a91cc75995603c2c21df/docs/huong-dan/noi-crm.md
- https://github.com/hoanganh8389/open-cake/blob/d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd/docs/contracts/BIZCITY-TOUCH-v1.md
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Mô phỏng một hội thoại chốt đơn
   - Tạo yêu cầu đặt hàng có mã khách
   - Chuyển sang đơn và ghi người xử lý từng bước
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Từ đơn mở ngược được về khách và yêu cầu
- Mỗi bước có một người xử lý
- Phần mềm chăm khách không tự ghi sổ kế toán
- Ca sai: Hủy yêu cầu trước khi thành đơn: không được còn đơn hay doanh thu.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
