# Dựng bản thử trước buổi học

Trang này dành cho người phụ trách máy hoặc người dẫn lớp. Học viên chỉ cần mở địa chỉ được đưa và bắt đầu bài 1.

Ba bản thử chạy riêng, mỗi bản một bộ dữ liệu giả. Chúng không tự trao đổi dữ liệu với nhau. Đừng dựng chung chỗ với phần mềm đang dùng thật.

Cần có Docker, Git, Node 22 trở lên; riêng Open Kiot và Open Cake cần thêm pnpm. Trên Windows, chạy lệnh trong Git Bash. Dành khoảng một giờ cho lần đầu.

## Open Kiot: bán hàng (buổi 1, 3, 4)

Chưa có bản phát hành, nên lấy đúng bản đã dùng để soạn bài:

```bash
git clone https://github.com/hoanganh8389/open-kiot.git kiot-hoc
cd kiot-hoc
git checkout eddc26a5c2913b447e62a91cc75995603c2c21df
```

Cài theo mục “Bắt đầu sử dụng” trong README của Open Kiot, nhớ đặt `COMPOSE_PROJECT_NAME=kiot-hoc` và `INSPECTOR=off` trong `.env`. Khi máy chủ đã chạy, nạp cửa hàng mẫu từ thư mục bizcity-learning:

```bash
KIOT_KEY="$(sed -n 's/^KIOT_DEV_KEY=//p' ../kiot-hoc/.env)" node tools/an-viet-kiot.mjs http://127.0.0.1:8130
```

Bài đổi trả và bài giao việc cần tài khoản thật. Trong thư mục `kiot-hoc/apps/api`, tạo người chủ đầu tiên rồi thêm hai nhân viên mẫu:

```bash
set -a; . ../../.env; set +a
env -u DB_SET_ROLE npx bizcity owner create --tenant "$KIOT_TENANT" --email chu@an-viet.example --name "Chủ quán An" --password 'mật khẩu chủ bạn đặt'
KIOT_PASSWORD='mật khẩu chủ' NV_PASSWORD='mật khẩu nhân viên mẫu' node đường-dẫn-tới/bizcity-learning/tools/an-viet-kiot-nguoi-dung.mjs http://127.0.0.1:8130 "$KIOT_TENANT"
```

Bỏ dòng `VITE_KIOT_DEV_KEY` khỏi `apps/web/.env.local`, thêm `VITE_KIOT_TENANT` bằng mã đơn vị trong `.env`, rồi bật lại web. Từ đó phần mềm hỏi đăng nhập. Nếu vẫn để khóa thử, màn hình khóa phiếu hoàn với mọi người.

Cửa hàng mẫu có quầy Q1, hàng SP-A giá 150.000đ và SP-B giá 50.000đ, mỗi thứ 100 cái. Giờ bán mở cả ngày để lớp học buổi nào cũng được.

## Open Cake: khách hàng (buổi 2, 4)

```bash
git clone https://github.com/hoanganh8389/open-cake.git cake-hoc
cd cake-hoc
git checkout d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd
cp .env.example .env
```

Trong `.env`, đặt:

- `COMPOSE_PROJECT_NAME=cake-hoc`
- `WEB_PORT=18110` và `API_PORT=18120`
- `CAKE_SEED_DEV=1` để có khách mẫu, `CAKE_DEV_AUTH=1` để vào thẳng
- `JWT_SECRET` và `CAKE_SECRET_KEY`: mỗi khóa một chuỗi ngẫu nhiên từ 32 ký tự

Chỉ bật phần cần cho lớp học, không bật máy kết nối Zalo và Facebook:

```bash
docker compose up -d --build db db-migrate api web
```

Mở `http://127.0.0.1:18110/#/contacts`. Thấy hai khách của “Shop Hoa Mai” là được.

> `CAKE_DEV_AUTH=1` cho bất cứ ai mở địa chỉ này vào thẳng phần mềm. Chỉ dùng trên máy của lớp, không mở ra internet.

## Open Kế Toán: số liệu và vốn (buổi 1, 5)

Cài bản v0.6.1 theo [SW-008](../../../smallwins/SW-008/README.md), với `SEED_TENANT_NAME=Cửa hàng An Việt (mẫu)` trong `.env` trước lần chạy đầu. Sau đó nạp số mẫu:

```bash
KT_PASSWORD='mật khẩu quản trị của bản thử' node tools/an-viet-f001.mjs nap http://127.0.0.1:18088
```

Lệnh tự so năm con số với đáp án. Cả năm dòng phải báo “khớp”.

## Đưa cho học viên

1. Địa chỉ từng bản thử và tài khoản riêng, gửi qua kênh riêng, không ghi lên bảng.
2. Phiếu `phieu.xlsx` của bài, tải ngay trong trang bài học.
3. Nhắc: không nhập khách thật, số điện thoại thật hay mật khẩu đang dùng.

## Trả về ban đầu giữa hai lớp

Bài học cần dữ liệu đúng như lúc mới nạp. Cách chắc chắn nhất là xóa bản thử rồi nạp lại. Chạy trong **đúng thư mục bản thử**, sau khi dòng đầu của `docker compose config` hiện đúng tên bản học:

```bash
docker compose config | head -1
docker compose down -v
```

Lệnh thứ hai xóa toàn bộ dữ liệu của bản đó. Người soạn bài dùng `tools/v3/lab.mjs` để trả về nhanh hơn.
