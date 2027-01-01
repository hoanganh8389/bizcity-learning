# Prompt cho SW-020

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

Dùng được với bất kỳ trợ lý AI nào. Thay phần trong ngoặc vuông trước khi gửi.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán], không chuyên kỹ thuật.
Câu hỏi tôi cần trả lời: Hàng nào phải bán trước, và số trên máy có phải số trên kệ không?
Kết quả tôi muốn có: Chọn lô gần hết hạn trước và kiểm tồn.

Nguồn phải đọc:
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/kho-ton-theo-lo.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/kiem-ke-kho.md
- https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/silk/inventory.fefo-picking.silk.md
- https://github.com/hoanganh8389/open-ba/blob/05ea69c3a8133a7a20b9ddadbde583fad522f852/playbooks/inv.fefo.md
Dữ liệu mẫu: tôi sẽ dán nội dung F-003.
Chỉ dùng dữ liệu mẫu. Đừng yêu cầu mật khẩu, khóa hay dữ liệu khách thật.

Trước khi làm:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và điều chưa biết.
2. Đưa kế hoạch theo các việc sau, không thêm tính năng không có trong nguồn:
   - Nhập hai lô khác hạn vào bản thử
   - Xuất một số lượng và xem lô được chọn
   - Đếm thực tế theo F-003 và lập biên bản chênh lệch
3. Nêu điểm cần tôi duyệt và cách quay lại. Dừng chờ tôi duyệt.

Sau khi tôi duyệt, làm trên bản thử với quyền tối thiểu. Kiểm theo:
- Lô hết hạn sớm hơn được xuất trước
- Tồn từng lô và tổng tồn đúng sau khi xuất
- Chênh lệch 2 đơn vị thành biên bản, không tự sửa tồn
- Ca sai: Xuất nhiều hơn số còn của lô đầu: phần thiếu phải sang lô kế tiếp theo hạn.

Cuối cùng nói rõ cái đã kiểm, cái chưa kiểm và bằng chứng; đưa checklist để người khác làm lại.
Không tự ghi sổ, chuyển tiền, nộp thuế, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
~~~
