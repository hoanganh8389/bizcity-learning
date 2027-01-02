# Prompt cho SW-027

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Hàng rời cửa hàng A mà chưa tới B thì đang thuộc trách nhiệm của ai?
Kết quả tôi muốn có: Chuyển 10, nhận 9, tìm một món đang ở đâu.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/kho-phieu-chuyen-kho.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/chi-nhanh.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/so-do-to-chuc.md
- https://github.com/hoanganh8389/open-ba/blob/05ea69c3a8133a7a20b9ddadbde583fad522f852/playbooks/multi.internal.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-010.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Lập phiếu chuyển và phiếu nhận theo F-010
   - Ghi trạng thái cho món còn thiếu
   - Lập bảng trách nhiệm và đối soát toàn chuỗi
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Bảng cộng ngang khớp; món thiếu có trạng thái riêng, không biến mất
- Tổng toàn chuỗi không tăng
- Có người và hạn xác minh
- Ca sai: B xác nhận nhận 11: phải bị chặn hoặc thành ngoại lệ.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
