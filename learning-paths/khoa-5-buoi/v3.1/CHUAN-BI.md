# Chuẩn bị máy cho lớp V3.1

Trang này dành cho người phụ trách lớp. Người học không cần đọc.

Khóa học dùng một bộ: nền Open Backend và ba module Open Cake, Open Kiot, Open Kế Toán. Chưa có bộ cài chung, nên hiện dựng từng module theo [hướng dẫn của bản V3](../v3/CHUAN-BI.md). Bản V3.1 dùng thêm dữ liệu dưới đây.

## Bài B1.C02: đơn mẫu trong Open Kiot

Chạy ngay trong ngày học, sau khi đã nạp cửa hàng mẫu bằng `an-viet-kiot.mjs`:

```bash
KIOT_KEY='...' node learning-paths/khoa-5-buoi/v3.1/B1-lam-chu-cong-nghe/C02-don-hang-quan-o-dau/nap-don.mjs http://127.0.0.1:8130
```

Chạy lại không tạo đơn trùng. Trước buổi 3, trả Open Kiot về dữ liệu ban đầu, vì bài này đã thêm đơn và trừ kho. Bài B3.C04 cần tài khoản quản lý, nạp bằng `tools/an-viet-kiot-nguoi-dung.mjs`.

## Bài B2.C02: thêm ba khách mẫu vào Open Cake

Bản thử Open Cake có sẵn 2 khách, bài cần 5. Từ thư mục gốc của kho này, chạy:

```bash
node learning-paths/khoa-5-buoi/v3.1/B2-crm/C02-tiep-can-nhieu-khach-hon/nap-khach.mjs http://127.0.0.1:18120
```

Thấy “Đã đủ 5 khách mẫu và 3 nhãn.” là xong. Chạy lại không tạo trùng. Tệp này chỉ dùng cho bản thử: nó đổi khóa nối kênh sang một địa chỉ không có ai nghe, và tự dừng nếu bản đó đã nối kênh thật.

## Các bài B2.C03, B2.C04, B2.C05

Sau bài B2.C01, trả Open Cake về dữ liệu ban đầu: bài đó thêm khách, còn các bài sau cần đúng 5 khách mẫu. Trả xong, mỗi máy phải mở cửa sổ ẩn danh mới: cửa sổ đang mở từ trước sẽ báo phiên đã hết hạn và tải lại trang không đủ.

- **B2.C03:** chạy lại lệnh `nap-khach.mjs` ở trên.
- **B2.C04 và B2.C05:** chạy đúng ngày học, vì đơn mẫu mang ngày chạy lệnh:

  ```bash
  node learning-paths/khoa-5-buoi/v3.1/B2-crm/C04-cham-khach-quay-lai/chuan-bi.mjs http://127.0.0.1:18120
  ```

## Bài B4.C02: ba khoản chi mẫu trong Open Kế Toán

Chạy sau khi đã nạp dữ liệu An Việt, trước giờ học. `KT_PASSWORD` là mật khẩu quản trị của bản thử trên máy bạn.

```bash
KT_PASSWORD='...' node learning-paths/khoa-5-buoi/v3.1/B4-ke-toan/C02-thuc-su-lai-bao-nhieu/chuan-bi.mjs nap http://127.0.0.1:18088
```

Tiền mặt còn 11.000.000đ là đúng. Dạy xong, chạy lại với `go` thay cho `nap` để hủy ba phiếu chi, tiền mặt về 13.000.000đ cho các bài buổi 5. Muốn dạy lại bài này sau khi đã gỡ thì trả bản thử về dữ liệu ban đầu trước, vì phiếu đã hủy vẫn để lại dòng ghi âm trong báo cáo chi phí.

## Bài B4.C01, B4.C03 và B4.C05

Trả Open Kế Toán về dữ liệu An Việt ban đầu trước mỗi bài. Bài B4.C04 cần **Tổng chi** bằng 0, nên đừng nạp dữ liệu của B4.C02 hay B4.C03 trước nó.

```bash
cd learning-paths/khoa-5-buoi/v3.1/B4-ke-toan
# B4.C01: khai loại thuế cho hàng mẫu để duyệt được phiếu bán
KT_PASSWORD='...' node C01-don-hang-tu-quay-toi-so/chuan-bi.mjs http://127.0.0.1:18088
# B4.C03: các khoản chi mẫu; thay nap bằng go để hủy
KT_PASSWORD='...' node C03-tien-lang-phi-o-dau/chuan-bi.mjs nap http://127.0.0.1:18088
# B4.C05: chạy đúng ngày học
KIOT_KEY='...' KT_PASSWORD='...' node C05-kiem-moi-ngay/chuan-bi.mjs http://127.0.0.1:8130 http://127.0.0.1:18088
```

## Bài B5.C03: hai khách mẫu đang nợ trong Open Kế Toán

Chạy sau khi đã nạp dữ liệu An Việt:

```bash
KT_PASSWORD='...' node learning-paths/khoa-5-buoi/v3.1/B5-tai-chinh/C03-thu-hoi-tien-cua-minh/chuan-bi.mjs nap http://127.0.0.1:18088
```

Thấy “hai khách mẫu nợ 3000000” là xong. Chạy lại không tạo trùng; thay `nap` bằng `go` để hủy. Hai khách nằm ở chi nhánh AV02 nên các bài chọn AV01 không đổi số.

## Nối trợ lý AI chỉ đọc vào Open Kế Toán

Đã chạy với Open Kế Toán v0.6.1 và Claude Code. Trợ lý khác chưa thử.

1. Đăng nhập bằng tài khoản Chủ sở hữu, mở **HT02 Khoá API**, bấm **Tạo khoá**, chỉ tích **Đọc báo cáo, sổ sách**. Với khoá này trợ lý thấy 29 lệnh đọc và không có lệnh ghi nào.
2. Lưu khoá vào biến môi trường `KT_KHOA_DOC` trên máy của bạn. Không ghi vào tệp trong kho này.
3. Khai đường nối:

   ```bash
   claude mcp add --transport http ketoan http://127.0.0.1:18088/mcp --header "X-Api-Key: $KT_KHOA_DOC"
   ```

4. Mở phiên mới, hỏi “Open Kế Toán có những báo cáo nào?”. Trợ lý trả lời được là đã nối.
5. Dạy xong, bấm **Thu hồi** ở HT02. Khoá mất hiệu lực ngay.

Open Cake và Open Kiot có đường nối chỉ đọc ở [PR 80](https://github.com/hoanganh8389/open-cake/pull/80) và [PR 354](https://github.com/hoanganh8389/open-kiot/pull/354), chưa vào bản chính.
