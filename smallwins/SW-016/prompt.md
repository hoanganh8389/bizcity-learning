# Prompt cho SW-016

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Mạng chập chờn, máy gửi lại đơn, doanh thu có bị tính hai lần không?
Kết quả tôi muốn có: Gửi hai lần, chỉ ghi một lần.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-kiot/blob/eddc26a5c2913b447e62a91cc75995603c2c21df/docs/huong-dan/noi-open-ketoan.md
- https://github.com/hoanganh8389/open-kiot/blob/eddc26a5c2913b447e62a91cc75995603c2c21df/docs/contracts/ACCOUNTING-PORT-v0-DRAFT.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/api-tich-hop.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-002.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Đọc fixture F-002 và dự đoán kết quả
   - Chạy trên bản giả lập hoặc làm trên bảng giấy
   - So số giao dịch, doanh thu, giá vốn trước và sau lần gửi thứ hai
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Chỉ có một giao dịch hợp lệ
- Doanh thu và giá vốn không đổi sau lần gửi lại
- Lần gửi lệch được ghi thành một dòng ngoại lệ có trạng thái và người theo dõi
- Ca sai: Gửi cùng mã nhưng khác số tiền: không được âm thầm ghi đè, phải có một dòng ngoại lệ do người đối chiếu mở.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
