# Nhật ký thay đổi

## Chưa phát hành

### 2027-01-02

- Khóa 5 buổi V3.0: 26 bài, mỗi bài 15 phút, thay bản 20 giờ. Trang học sinh từ lượt chạy thật trên bản thử, có ảnh từng bước, ca sai và bài tự làm. Xem [bảng tiến độ](../learning-paths/khoa-5-buoi/v3/SCOREBOARD.md) và [đánh giá khả thi](../learning-paths/khoa-5-buoi/v3/DANH-GIA-KHA-THI.md).
- Thêm `tools/v3/` (chạy bài, sinh trang, kiểm bằng chứng, kiểm trang công khai) và `tools/an-viet-kiot*.mjs` (nạp cửa hàng mẫu vào Open Kiot).
- P5: 30 bài còn lại có bảng để điền, dữ liệu, lời giải mẫu và ca sai cụ thể.
- Thêm `tools/an-viet-thu-bai.mjs`: chạy các ca biến thể trên bản thử Open Kế Toán v0.6.1 và so với đáp án. Chín bài có bằng chứng chạy thử: SW-014, 015, 016, 018, 020, 021, 023, 027, 030.
- Hai trợ lý AI chưa biết bài làm 30 bài từ đề đã giấu lời giải. Chỉ SW-015 ra số khác lời giải, vì đề thiếu dữ kiện. Đã sửa các đề thiếu dữ kiện, tiêu chí mâu thuẫn và chỗ lộ đáp án; [ghi lại ở đây](LAM-LAI-2027-01-02.md).
- P3: khóa 5 buổi 20 giờ dùng lại các Small Win có sẵn, và bộ dạy thử (phiếu hỏi, phiếu quan sát, mẫu đồng ý, mẫu báo cáo).
- P4: bản thảo trang khóa 5 buổi, chờ duyệt.
- Bộ kiểm cộng lại số phút của khóa 5 buổi.

### 2027-01-01

- Dựng khung: canon, 6 volume, 36 chapter, 36 Small Win ở trạng thái nháp.
- Case An Việt với 10 fixture và đáp án.
- Ghim 10 repo nguồn, bộ kiểm nội dung và bảng tiến độ.
- Repo chuyển sang công khai. Các bài vẫn là bản nháp.
- P2: sáu bài SW-001, 003, 007, 008, 009, 011 có bảng mẫu, các bước và ca sai cụ thể; AI đã làm thử cả sáu, chưa có người thật.
- Bài cài đặt ghim bản phát hành Open Kế Toán v0.6.1. SW-009 chuyển sang Open Kiot độc lập, vì v0.6.1 chưa có màn bán tại quầy.
- Thêm `tools/an-viet-f001.mjs`: nạp dữ liệu An Việt vào bản thử và đọc lại để đối chiếu.
- Sửa SW-001, 003, 008, 011 theo lỗi tìm thấy khi một trợ lý AI khác làm lại từ README.
