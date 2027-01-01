# SW-011: Khôi phục bản sao lưu ở nơi khác và đối chiếu

Bài: [01.05 Quyền, sao lưu và phục hồi](../../curriculum/V01-setup/chapters/01.05.md) · Dữ liệu mẫu: [F-009](../../cases/AN-VIET/fixtures/F-009.yml) · Cách làm: trên bản thử (S)

## Các bước

1. Ghi số chứng từ, tồn, phải thu, số dư trước khi sao lưu
2. Sao lưu dữ liệu mẫu và khôi phục vào một bản thử khác
3. So từng số trước và sau; tạo một tài khoản quyền hạn chế
4. Làm ca sai: Dùng một tệp sao lưu cố ý bị cắt cụt: quy trình phải báo lỗi, không được báo thành công.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Chuẩn bị

Cần hai bản thử cài theo [SW-008](../SW-008/README.md), khác tên dự án, khác cổng, khác thư mục: bản A (`18088`) và bản B (`18089`). Nạp F-001 vào bản A từ thư mục của repo học này (cần Node.js 22 trở lên):

~~~bash
read -rs KT_PASSWORD && export KT_PASSWORD
node tools/an-viet-f001.mjs nap http://127.0.0.1:18088
~~~

Lệnh đầu chờ bạn gõ mật khẩu quản trị của bản A và không hiện ra màn hình.

## Sao lưu, mang đi, khôi phục

| Bước | Ở đâu | Làm | Phải thấy |
|---|---|---|---|
| 1 | Bản A | `bash scripts/sao-luu.sh` | "ĐẠT" và tên tệp trong `backups/` |
| 2 | Bản A | `bash scripts/khoi-phuc-thu.sh` | "Sổ cân", "Khôi phục thử: ĐẠT" |
| 3 | | Chép tệp `.sql.gz` sang thư mục `nhan/` của bản B | |
| 4 | Bản B | `docker compose stop api` | |
| 5 | Bản B | `bash scripts/sao-luu.sh --khoi-phuc nhan/<tên tệp>` | "Đã khôi phục" |
| 6 | Bản B | `docker compose start api` | |
| 7 | Repo học | `node tools/an-viet-f001.mjs doc http://127.0.0.1:18089` | Mọi dòng "khớp" |

Bước 2 có thể mất vài phút. Trước bước 5, đọc lại tên thư mục đang đứng: phải là bản B. Sau khôi phục, bản B dùng mật khẩu của bản A.

Tệp sao lưu chứa toàn bộ sổ sách. Với dữ liệu thật, không gửi qua chat hay thư thường. Tệp `.env` không nằm trong đó, phải cất riêng.

## Tài khoản hạn chế

Ở màn Người dùng (HT01), thêm một người vai trò "Người xem". Đăng nhập bằng tài khoản đó rồi mở thẳng địa chỉ `/cau-hinh/nguoi-dung`. Khung màn hình vẫn hiện, nhưng phải báo "Bạn không có quyền truy cập chức năng này" và không có tên ai.

## Ca sai

~~~bash
head -c 200000 backups/<tên tệp>.sql.gz > cat-cut.sql.gz
bash scripts/sao-luu.sh --kiem cat-cut.sql.gz; echo "mã thoát $?"
~~~

Phải thấy "KHÔNG ĐẠT" và mã thoát 1.

## Đạt khi

- Bốn số trước và sau khớp nhau
- Khôi phục vào bản khác, không đè lên bản gốc
- Tài khoản hạn chế không xem và không đổi được danh sách người dùng
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
