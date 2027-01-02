# Chuẩn bị máy cho lớp V3.1

Trang này dành cho người phụ trách lớp. Người học không cần đọc.

Dựng ba phần mềm theo [hướng dẫn của bản V3](../v3/CHUAN-BI.md). Bản V3.1 dùng thêm dữ liệu dưới đây.

## Bài B2.C02: thêm ba khách mẫu vào Open Cake

Bản thử Open Cake có sẵn 2 khách, bài cần 5. Từ thư mục gốc của kho này, chạy:

```bash
node learning-paths/khoa-5-buoi/v3.1/B2-crm/C02-tiep-can-nhieu-khach-hon/nap-khach.mjs http://127.0.0.1:18120
```

Thấy “Đã đủ 5 khách mẫu và 3 nhãn.” là xong. Chạy lại không tạo trùng. Tệp này chỉ dùng cho bản thử: nó đổi khóa nối kênh sang một địa chỉ không có ai nghe, và tự dừng nếu bản đó đã nối kênh thật.
