# Lộ trình

| Giai đoạn | Việc | Trạng thái |
|---|---|---|
| P0 Audit và canon | Ghim nguồn, đối chiếu canon | Một phần: xem việc chờ bên dưới |
| P1 Khung | 6 volume, 36 chapter, 36 Small Win, khuôn mẫu, bộ kiểm | Xong bản nháp |
| P2 Small Win đầu tiên | Làm thật SW-001, 003, 007, 008, 009, 011 | Đã soạn đủ sáu bài, AI đã làm thử cả sáu. Chờ người thật làm lại và người rà |
| P3 Pilot | Chủ cửa hàng và kế toán học thử | Đã soạn [khóa 5 buổi](../learning-paths/khoa-5-buoi/README.md) và [bộ dạy thử](../pilot/README.md). Chưa dạy lần nào, cần người thật |
| P4 Xuất bản | Trang /dao-tao/ | Đã có [bản thảo trang khóa 5 buổi](../website/khoa-5-buoi.md). Chưa đăng: chờ duyệt và chờ bài đạt cổng công khai |
| **V3 Khóa 26 bài** | Giai đoạn 1: 26 trang công khai. Giai đoạn 2: 26 video | Xem [bảng tiến độ V3](../learning-paths/khoa-5-buoi/v3/SCOREBOARD.md) và [điều phối](../learning-paths/khoa-5-buoi/v3/DIEU-PHOI.md) |
| P5 Mở rộng | Đủ 36 lab, từng kết nối có bằng chứng | 36 bài đã soạn đủ; 9 bài nữa có lần chạy trên bản thử. Chưa có kết nối thật nào được nghiệm thu |

## Chờ chủ dự án quyết

1. Giấy phép cho học liệu. Repo đã công khai nhưng hiện vẫn giữ mọi quyền.
2. Nguồn Voice là repo hay tài liệu nào.
3. Ranh giới giữa hỗ trợ miễn phí 100% đã cam kết và phần đào tạo có phí, nếu có.
4. Đáp án để chung hay tách kho riêng.
5. Đường dẫn /dao-tao/. Repo đã công khai ngày 2027-01-01 theo quyết định của chủ dự án; từng bài vẫn cần duyệt riêng.
6. Chuyên gia kế toán, thuế và dữ liệu cá nhân sẽ rà bài.

7. ~~Hook buổi 2 và buổi 5~~: đã quyết ngày 2027-01-02 bằng [khung V3.0](../learning-paths/khoa-5-buoi/v3/curriculum.md).

## Để đóng P3, P4, P5

- **P3:** chạy đợt 1 với một người, rồi đợt 2 với 3 đến 5 chủ cửa hàng. Mẫu lời mời cần người rà dữ liệu cá nhân xem trước.
- **P4:** ít nhất 3 bài được duyệt công khai, dạy thử buổi 1, chốt giá và đường dẫn.
- **P5:** chạy SW-010, 017 trên Open Cake, SW-022 trên Open Kiot, SW-034 trên một thay đổi thật; có bản nối thật cho SW-016, 017; thử tên miền riêng cho buổi 1; nối một trợ lý AI thật cho SW-015.

## Phần mềm cần sửa, tìm thấy khi làm bài

Thấy trên Open Kế Toán v0.6.1, qua API:

- Gán người dùng vào một chi nhánh không giới hạn việc xem và hủy chứng từ của chi nhánh khác, trừ khi bật `bizcity.authz.branch_scope`; mặc định công tắc này tắt (SW-018). Bật lên thì chặn đúng. Cần làm rõ trong hướng dẫn và màn phân quyền.
- Phiếu trả hàng nhiều hơn số đã bán vẫn được nhận và vào sổ (SW-021).
- Gửi lại cùng mã, cùng phiên bản nhưng khác số tiền thì trả "không đổi", không báo lệch (SW-016).
- Hướng dẫn phiếu chuyển kho nói bên nhận tăng theo số thực nhận; thực tế tăng đủ rồi lập phiếu trả nháp (SW-027).

## Để đóng P2

- Một người thật, không tham gia viết, làm lại SW-001 và SW-003 trên giấy.
- Một người thật làm lại SW-007, 008, 009, 011 từ README, không được nhắc. SW-008 cần ưu tiên: lần làm lại đầu trượt ở bước khai hàng, README đã sửa nhưng chưa ai thử lại.
- Người rà nguồn ký vào `sources/source-review-log.md`, rồi mới nâng trạng thái bài.
