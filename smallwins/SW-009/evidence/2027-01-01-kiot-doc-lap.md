# SW-009: một đơn bán trên Open Kiot độc lập

- **Người làm và người kiểm:** AI soạn bài, điều khiển trình duyệt tự động. Chưa có người thứ hai làm lại.
- **Ngày:** 2027-01-01, 22:22 đến 22:24
- **Phiên bản:** Open Kiot commit `eddc26a5c2913b447e62a91cc75995603c2c21df`, chưa có bản phát hành
- **Dữ liệu:** SP-A giá 150.000, tồn 100, đầu ca 500.000. Mặt hàng, giá, tồn và quầy nạp qua API; khung giờ bán đổi thành 00:00–23:59 vì làm sau 22:15.

| Tiêu chí | Kết quả | Ghi chú |
|---|---|---|
| Tồn giảm đúng số đã bán | PASS | 100 còn 98 |
| Tiền trong ca tăng đúng số đã thu | PASS | Bán 300.000, khách đưa 500.000, thối 200.000; két phải có 800.000 |
| Mở được đơn từ danh sách | PASS | HD-2027-0001: 2 × 150.000 |
| Ca sai: bán 99 khi còn 98 | PASS | Máy hạ về 98, báo "tồn chỉ còn 98", chưa thu tiền |
| Chốt ca | PASS | Đếm 500.000 báo thiếu 300.000; đếm đủ báo "Khớp két" |

**Chưa kiểm:** in phiếu ra máy in, chuyển khoản và QR, mất mạng, nối kế toán, tài khoản thu ngân thật (đã dùng chế độ máy phát triển).
