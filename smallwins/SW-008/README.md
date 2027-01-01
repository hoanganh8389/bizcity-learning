# SW-008: Công ty mẫu trong Open Kế Toán thử

Bài: [01.02 Lần đầu có sổ của mình](../../curriculum/V01-setup/chapters/01.02.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: trên bản thử (R/S)

## Các bước

1. Cài bản thử theo kế hoạch đã duyệt ở SW-007
2. Đổi mật khẩu mặc định ngay lần đăng nhập đầu
3. Tạo công ty mẫu, kho, khách, mặt hàng và ghi lại checklist
4. Làm ca sai: Sau khi đổi, đăng nhập lại bằng mật khẩu mặc định: phải bị từ chối.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Cần có

Docker, Git và khoảng 15 phút. Trên Windows, chạy lệnh trong Git Bash.

## Cài bản thử, đúng phiên bản

~~~bash
git clone --branch v0.6.1 https://github.com/hoanganh8389/open-ketoan.git ketoan-hoc
cd ketoan-hoc
docker ps --format '{{.Names}}  {{.Ports}}'
DRY_RUN=1 bash scripts/cai-nhanh.sh
~~~

Lệnh cuối chỉ tạo tệp `.env`, chưa chạy gì. Mở `.env` và sửa bốn dòng để bản học không đụng phần mềm khác trên máy:

~~~text
COMPOSE_PROJECT_NAME=ketoan-hoc
WEB_BIND=127.0.0.1
WEB_PORT=18088
DB_PORT=15434
~~~

Dòng nào chưa có thì thêm ở cuối tệp. Sửa luôn `CORS_ORIGINS=http://localhost:18088`. Rồi cài:

~~~bash
bash scripts/cai-nhanh.sh
~~~

> Bỏ qua bước sửa `.env` khi máy đã có một bản Open Kế Toán thì hai bản trùng tên, và lệnh cài có thể tác động vào bản đang dùng thật.

## Khai công ty mẫu

Mở `http://localhost:18088`, mã đơn vị `demo`. Email và mật khẩu đầu tiên ở README của bản v0.6.1. Đổi mật khẩu ngay.

| Thứ tự | Màn | Mã màn | Nhập |
|---|---|---|---|
| 1 | Chi nhánh | DM02 | `AV01`, An Việt - Cửa hàng 1 |
| 2 | Kho | DM17 | `AV01-KHH`, Kho An Việt, loại `KHH` |
| 3 | Khách hàng | DM12 | `KH-BINH`, Khách mẫu Bình |
| 4 | Hàng hóa | DM10 | `SP-A`, Sản phẩm A, đơn vị Cái |

Chi nhánh phải có trước kho. Dải "BẢN THỬ" trên đầu màn hình phải hiện trong suốt buổi học.

## Đạt khi

- Đăng nhập được bằng tài khoản do học viên giữ
- Có đủ công ty, kho, khách, hàng mẫu
- Checklist đủ để cài lại, có ghi phiên bản
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
