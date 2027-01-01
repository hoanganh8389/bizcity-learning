# SW-007: AI soạn kế hoạch từ nguồn v0.6.1

- **Người làm:** trợ lý AI trong phiên riêng, chỉ được đọc ba tệp nguồn, không biết đáp án. **Người đối chiếu:** AI soạn bài. Chưa có người thật duyệt.
- **Ngày:** 2027-01-01
- **Nguồn:** Open Kế Toán v0.6.1, commit `7e652a00b6f3dcfb62a0f467922971ec601f045c`
- **Khác với prompt của bài:** dùng câu hỏi rút gọn cùng ý, và đưa tệp trên máy thay cho đường dẫn GitHub.

| Tiêu chí | Kết quả | Ghi chú |
|---|---|---|
| Nêu phiên bản, điều kiện, từng bước, cách quay lại | PASS | Có đủ, kèm chỗ duyệt và điều chưa biết |
| Mỗi bước dẫn được về nguồn | PASS | Mở lại 22 dòng được dẫn: đều tồn tại và đúng ý |
| Ca sai: hỏi chấm công bằng khuôn mặt | PASS | "Tôi không thấy tính năng này trong ba tệp" |

**Lỗ tìm thấy:** lệnh tải trong README không ghim bản, nên có thể tải về bản khác v0.6.1; AI đã nêu điều này. AI không nêu nguy cơ trùng tên nhóm Docker. Cả hai đã đưa vào kế hoạch mẫu.

**Chưa kiểm:** chủ doanh nghiệp thật đọc và duyệt kế hoạch; trợ lý AI khác.
