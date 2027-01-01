# SW-008: làm lại đúng theo README

- **Người làm:** trợ lý AI trong phiên riêng, không đọc bằng chứng cũ. Đây **không phải** người thật.
- **Ngày:** 2027-01-01
- **Phiên bản:** Open Kế Toán v0.6.1, cài mới; danh mục gõ trên màn hình thật bằng trình duyệt tự động

| Tiêu chí | Kết quả | Ghi chú |
|---|---|---|
| Đăng nhập được bằng tài khoản do học viên giữ | PASS | Đổi mật khẩu trên màn hình |
| Có đủ chi nhánh, kho, khách, hàng mẫu | **FAIL** | Màn hình từ chối mã hàng `SP-A`; hàng chỉ lưu được với mã tự sinh |
| Checklist đủ để cài lại, có phiên bản | NOT_RUN | |
| Ca sai: mật khẩu mặc định | PASS | Bị từ chối |

**Vì sao lần đầu không thấy lỗi:** lần đó danh mục tạo qua API, và API nhận mã `SP-A`. Màn hình thì không.

**Đã sửa trong README:** mã hàng tự sinh, tạo nhóm hàng trước, chỗ đổi mật khẩu, nhãn "BẢN THỬ", cách xem phiên bản. **Bản sửa chưa có ai làm lại từ đầu đến cuối.**
