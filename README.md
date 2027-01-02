# BizCity Learning

_Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ._

**Làm chủ công nghệ. Làm chủ dữ liệu. Làm chủ doanh nghiệp của chính bạn.**

Chương trình dành cho chủ doanh nghiệp Việt Nam và đội ngũ của họ, không cần biết lập trình. Bạn học cách hiểu và kiểm soát hệ thống vận hành của mình, từ khách hàng, bán hàng, kho, dòng tiền tới sổ sách và tri thức doanh nghiệp, rồi dùng AI cùng mã nguồn mở để thiết lập, kiểm chứng và chuyển giao.

Đây không phải khóa học sử dụng AI. AI là phương tiện; người chủ giữ quyền quyết định.

> **Trạng thái 02/01/2027:** 36 bài đều đã có bảng để điền và lời giải mẫu, và đều là bản nháp. 15 bài có lần làm thử được ghi lại do AI thực hiện; chưa có người thật làm lại. Chưa bài nào được nghiệm thu để mở lớp. Xem [bảng tiến độ](governance/SCOREBOARD.md). Khóa 5 buổi có [bảng tiến độ riêng](learning-paths/khoa-5-buoi/v3/SCOREBOARD.md).

## Thử một câu hỏi

Cửa hàng An Việt nhập 100 sản phẩm, trả đủ 10 triệu. Bán được 60 sản phẩm, doanh thu 9 triệu nhưng mới thu 3 triệu. Cửa hàng lãi 3 triệu, vậy sao tiền lại giảm 7 triệu?

Tự tính trong [SW-003](smallwins/SW-003/README.md). Chỉ cần giấy bút.

## Sáu chặng

| Chặng | Bạn làm được gì | Giờ |
|---|---|---:|
| [0. Làm chủ trước khi làm phần mềm](curriculum/V00-ownership/README.md) | Hiểu dữ liệu, tiền, hàng; lập bản đồ kiểm soát và mục tiêu. | 8 |
| [1. Tự setup hệ thống có sẵn](curriculum/V01-setup/README.md) | Cài thử, dùng được, xuất và phục hồi dữ liệu. | 12 |
| [2. Tự kết nối và giao việc cho AI](curriculum/V02-connect/README.md) | Hiểu API và MCP có giới hạn, hợp đồng dữ liệu và quyền. | 10 |
| [3. Vận hành xuyên suốt](curriculum/V03-business-flow/README.md) | Đi từ khách, đơn, kho, hóa đơn, tiền tới sổ và báo cáo. | 12 |
| [4. Tự động hóa và kiểm soát theo ngoại lệ](curriculum/V04-controls-automation/README.md) | Tự động việc lặp, giám sát ngoại lệ, không tự động hóa cái sai. | 10 |
| [5. Làm chủ giá trị, bản sắc và cải tiến](curriculum/V05-identity-mastery/README.md) | AI làm theo tri thức riêng; thay đổi, chuyển giao, nhân rộng. | 8 |

Tổng đề xuất 60 giờ: 36 giờ nghiệp vụ, 16,5 giờ thực hành, 7,5 giờ kỹ thuật. Có thể học từng chặng.

## Chọn lối vào

- **[Khóa 5 buổi, 26 bài, mỗi bài 15 phút](learning-paths/khoa-5-buoi/v3/README.md)**: Tôi muốn tự tay làm: có khách, bán hàng, chốt ca, biết vốn đang nằm ở đâu. Có ảnh từng bước.
- [Chủ cửa hàng](learning-paths/chu-cua-hang.md): Tôi muốn biết mỗi ngày tiền, đơn, hàng ra sao.
- [Chủ doanh nghiệp đang tăng trưởng](learning-paths/chu-doanh-nghiep.md): Tôi muốn biết mình đang khỏe thật hay chỉ chạy theo doanh số.
- [Chủ chuỗi và người điều hành](learning-paths/chuoi-ban-le.md): Tôi muốn nhiều cửa hàng theo một quy tắc mà vẫn rõ trách nhiệm.
- [Kế toán trưởng và quản lý tài chính](learning-paths/ke-toan.md): Tôi muốn nhận dữ liệu đủ, không nhập lại, nhìn ra chỗ lệch.
- [Người dẫn lớp](learning-paths/coach.md): Tôi muốn giúp người khác tự làm được mà không phụ thuộc vào tôi.

## Mỗi bài có gì

Một câu hỏi của chủ, một tình huống có số, một Small Win làm được, một prompt mẫu, tiêu chí đạt và một ca sai để thử. Học xong phải chỉ ra được doanh nghiệp có thêm quyền hay năng lực kiểm soát nào.

## Phần mềm dùng trong bài

| Việc | Mã nguồn | Dùng trong bài |
|---|---|---|
| Kế toán, kho, mua bán | [Open Kế Toán](https://github.com/hoanganh8389/open-ketoan) | Bản thử với dữ liệu mẫu |
| Bán tại quầy | [Open Kiot](https://github.com/hoanganh8389/open-kiot) | Bản thử độc lập; nối kế toán chỉ mô phỏng |
| Khách hàng | [Open Cake](https://github.com/hoanganh8389/open-cake) | Giao diện với dữ liệu mẫu |
| Nền tảng, tùy biến | [Open Backend](https://github.com/hoanganh8389/open-backend) | Khái niệm và bài tùy biến |
| Quy tắc nghiệp vụ | [Open BA](https://github.com/hoanganh8389/open-ba) | Tra cứu, có ghi mức bằng chứng |
| Kho tri thức | [Twin Brain](https://github.com/hoanganh8389/twin-brain) | Bản thử với tài liệu giả |

Chọn một ứng dụng để bắt đầu; không cần cài tất cả.

## Cho người soạn bài

[AGENTS.md](AGENTS.md) · [Đóng góp](governance/CONTRIBUTING.md) · [Cổng phát hành](governance/RELEASE-GATES.md) · [Lộ trình](governance/ROADMAP.md) · [Dạy thử](pilot/README.md) · [Brief gốc](CANON/MASTER-BRIEF.md)

~~~bash
npm ci
npm run check
~~~

Giấy phép học liệu: [chờ chủ dự án chọn](LICENSE).

<!-- opensilk:contact:start -->
**Contact · Liên hệ:** Johnny Chu (Chu Hoàng Anh)

📞 0931576886 · ✉️ [hoanganh.itm@gmail.com](mailto:hoanganh.itm@gmail.com) · [x.com/hlvchu](https://x.com/hlvchu) · [x.com/johnnychubiz](https://x.com/johnnychubiz) · [bizcity.vn](https://bizcity.vn)
<!-- opensilk:contact:end -->
