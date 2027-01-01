# Prompt cho SW-002

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Tôi có những dữ liệu gì, ai đang xem được, và tôi có lấy ra được không?
Kết quả tôi muốn có: Phân loại mười nhóm dữ liệu và xuất thử một nhóm.

Nguồn phải đọc:
- Mô tả tôi cung cấp trong cuộc trò chuyện này.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Lập bảng mười nhóm dữ liệu theo mẫu data-inventory
   - Đánh dấu nhóm nhạy cảm và người đang có quyền xem
   - Xuất thử một nhóm không nhạy cảm, mở tệp và đếm số dòng
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Đủ mười nhóm, mỗi nhóm có nguồn gốc, người giữ và mức nhạy cảm
- Tệp xuất mở được, số dòng khớp với màn hình nguồn
- Ca sai: Thử để một người không có việc liên quan mở nhóm nhạy cảm: phải bị chặn, hoặc ghi thành rủi ro cần xử lý.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
