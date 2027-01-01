# SW-008: Công ty mẫu trong Open Kế Toán thử

Bài: [01.02 Lần đầu có sổ của mình](../../curriculum/V01-setup/chapters/01.02.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: trên bản thử (R/S)

## Các bước

1. Cài bản thử theo kế hoạch đã duyệt ở [SW-007](../SW-007/README.md)
2. Đổi mật khẩu mặc định ngay lần đăng nhập đầu
3. Khai chi nhánh, kho, khách, mặt hàng mẫu và ghi lại checklist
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

Lệnh cuối chỉ tạo tệp `.env`, chưa chạy gì. Mở `.env` và sửa các dòng sau để bản học không đụng phần mềm khác trên máy:

~~~text
COMPOSE_PROJECT_NAME=ketoan-hoc
WEB_BIND=127.0.0.1
WEB_PORT=18088
DB_PORT=15434
CORS_ORIGINS=http://localhost:18088
ENV_LABEL=BẢN THỬ
~~~

Dòng nào chưa có thì thêm ở cuối tệp. Kiểm dòng đầu của lệnh sau phải là `name: ketoan-hoc`, rồi mới cài:

~~~bash
docker compose config | head -1
bash scripts/cai-nhanh.sh
~~~

> Bỏ qua bước sửa `.env` khi máy đã có một bản Open Kế Toán thì hai bản trùng tên, và lệnh cài có thể tác động vào bản đang dùng thật.

## Đăng nhập và đổi mật khẩu

1. Mở `http://localhost:18088`. Mã đơn vị `demo`, email `admin@ketoan.local`, mật khẩu đầu tiên ở dòng `SEED_ADMIN_PASSWORD` trong `.env`.
2. Hộp "Thiết lập nhanh" hiện ra thì bấm **Để sau**.
3. Phần mềm không tự nhắc đổi mật khẩu. Bấm vòng tròn **QT** ở góc trên bên phải, chọn **Đổi mật khẩu**.

## Khai danh mục mẫu

Dùng công ty của đơn vị `demo` có sẵn. Trình cài còn tạo đơn vị `mau` với dữ liệu riêng; bài này không dùng.

| Thứ tự | Màn | Địa chỉ | Nhập |
|---|---|---|---|
| 1 | Chi nhánh (DM02) | `/danh-muc/chi-nhanh` | **Thêm**, mã `AV01`, tên "An Việt - Cửa hàng 1", **Ghi** |
| 2 | Kho (DM17) | `/danh-muc/kho` | **Thêm**, mã `AV01-KHH`, chi nhánh `AV01`, tên "Kho An Việt", loại `KHH`, **Ghi** |
| 3 | Khách hàng (DM12) | `/danh-muc/khach-hang` | **Thêm**, nhóm "Khách mua lẻ", xóa mã tự điền rồi gõ `KH-BINH`, tên "Khách mẫu Bình", **Ghi** |
| 4 | Hàng hóa (DM10) | `/danh-muc/mat-hang` | **Thêm**, Hàng hoá, **Tiếp tục**, tên "Sản phẩm A", đơn vị Cái, **Ghi mặt hàng** |

Ở bước 4, bản mới chưa có nhóm hàng: trong ô Nhóm hàng, chọn thêm nhóm mới và tạo đủ Ngành, Nhãn, Nhóm. Mã hàng để phần mềm tự sinh; gõ mã kết thúc bằng chữ như `SP-A` sẽ bị từ chối.

Sau khi đăng nhập, dải "BẢN THỬ" phải hiện trên đầu màn hình.

## Ghi phiên bản vào checklist

~~~bash
git describe --tags
~~~

Phải ra `v0.6.1`. Số 0.8.0 ở cuối màn hình là phiên bản của phần nền, không phải của Open Kế Toán.

## Đạt khi

- Đăng nhập được bằng tài khoản do học viên giữ
- Có đủ chi nhánh, kho, khách, hàng mẫu
- Checklist đủ để cài lại, có ghi phiên bản
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
