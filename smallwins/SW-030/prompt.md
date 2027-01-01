# Prompt cho SW-030

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Mất mạng hai tiếng giữa giờ cao điểm thì ai làm gì?
Kết quả tôi muốn có: Tập dượt mất kết nối và chạy lại an toàn.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/ops/SAO-LUU-KHOI-PHUC.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/ops/RUNBOOK-CANH-BAO.md
- https://github.com/hoanganh8389/open-backend/blob/c770b86405230a07fac0ac17662077b4ff5ad173/docs/silk/trust.restore-integrity.silk.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-002, F-009.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Viết kịch bản một trang và phân vai
   - Tập dượt trên bản thử: dừng, khôi phục, nhập bù
   - Đo thời gian và đối chiếu đủ giao dịch
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Ghi được thời gian dừng và lượng dữ liệu mất thực tế của lần tập
- Số giao dịch sau khôi phục khớp danh sách đối chiếu
- Không có giao dịch ghi hai lần
- Ca sai: Nhập bù một đơn đã có sẵn: phải nhận ra là trùng.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
