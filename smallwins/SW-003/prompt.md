# Prompt cho SW-003

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Sao sổ báo lãi mà két lại vơi?
Kết quả tôi muốn có: Lãi 3 triệu nhưng tiền giảm 7 triệu.

Nguồn phải đọc:
- Mô tả tôi cung cấp trong cuộc trò chuyện này.
Dữ liệu mẫu: tôi sẽ dán nội dung F-001.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Đọc fixture F-001 và tự tính trước khi xem đáp án
   - Lập ba cột: lãi, tiền, tài sản còn lại
   - Giải thích bằng lời cho một người khác vì sao tiền giảm
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Lãi gộp 3.000.000, tiền cuối 13.000.000, tiền giảm 7.000.000
- Phải thu 6.000.000, tồn 40 đơn vị bằng 4.000.000
- Người nghe nhắc lại được lý do bằng lời của họ
- Ca sai: Đổi giả định khách trả đủ ngay: tiền cuối phải thành 19.000.000, lãi gộp vẫn 3.000.000.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
