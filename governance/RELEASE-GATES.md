# Cổng phát hành bài học

~~~text
DRAFT -> SOURCE_REVIEWED -> WORKSHEET_VERIFIED | SANDBOX_VERIFIED
      -> RELEASE_VERIFIED -> E2E_VERIFIED (bài tích hợp) -> PUBLIC_APPROVED
Nhánh: BLOCKED, RETIRED
~~~

| Trạng thái | Cần có |
|---|---|
| SOURCE_REVIEWED | Người rà đã đọc nguồn tại commit ghim và ghi vào nhật ký |
| WORKSHEET_VERIFIED | Một người ngoài nhóm viết làm được bài giấy, đáp án đúng |
| SANDBOX_VERIFIED | Chạy trên bản thử, đạt cả ca đúng và ca sai, có bằng chứng |
| RELEASE_VERIFIED | Lặp lại trên bản phát hành đã ghim |
| E2E_VERIFIED | Từ hai ứng dụng thật trở lên; có đối soát, gửi lại, trùng và quyền. Bản giả lập không được tính |
| PUBLIC_APPROVED | Đủ cổng phù hợp, đủ người rà, chủ dự án duyệt |

Bài giấy có thể công khai từ WORKSHEET_VERIFIED khi ghi nhãn mô phỏng và được duyệt. Nguồn đổi phiên bản thì bài phải rà lại. Bài có nội dung pháp lý cần chuyên gia rà.

## Nhãn cách làm

| Nhãn | Nghĩa |
|---|---|
| W | bài giấy, không cần phần mềm |
| S | làm trên bản thử với dữ liệu mẫu |
| R | tính năng nguồn công bố đã chạy, vẫn phải tái hiện trước khi mở lớp |
| I | tích hợp đang làm, chỉ dùng bản giả lập |
| P | kế hoạch nâng cao, chưa dạy như tính năng đã có |

Nhãn nói cách dự định dạy bài, không phải kết quả nghiệm thu.
