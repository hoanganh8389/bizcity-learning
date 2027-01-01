# Prompt cho SW-005

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Năm chỗ nào dễ mất tiền, mất hàng nhất, và ai đang canh?
Kết quả tôi muốn có: Năm rủi ro, mỗi rủi ro một kiểm soát và một người giữ.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/kiem-soat-noi-bo.md
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Liệt kê rủi ro theo tiền, hàng, khách, dữ liệu, quyền
   - Chọn năm rủi ro lớn nhất theo thiệt hại và tần suất
   - Gán cho mỗi cái một kiểm soát, một người giữ, một bằng chứng
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Năm rủi ro đều có kiểm soát, người giữ và bằng chứng
- Không có người nào tự duyệt việc của chính mình ở rủi ro cao mà không có kiểm soát bù
- Ca sai: Chọn một kiểm soát và hỏi bằng chứng tuần trước: không có bằng chứng thì coi như chưa chạy.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
