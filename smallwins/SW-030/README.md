# SW-030: Tập dượt mất kết nối và chạy lại an toàn

Bài: [04.06 Khi hệ thống gián đoạn](../../curriculum/V04-controls-automation/chapters/04.06.md) · Dữ liệu mẫu: [F-002](../../cases/AN-VIET/fixtures/F-002.yml), [F-009](../../cases/AN-VIET/fixtures/F-009.yml) · Cách làm: W/S

## Các bước

1. Viết kịch bản một trang và phân vai
2. Tập dượt trên bản thử: dừng, khôi phục, nhập bù
3. Đo thời gian và đối chiếu đủ giao dịch
4. Làm ca sai: Nhập bù một đơn đã có sẵn: phải nhận ra là trùng.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Kịch bản một trang

| Vai | Việc |
|---|---|
| Người quyết | Cho dừng, cho mở lại |
| Người làm | Khôi phục bản sao lưu |
| Người ghi | Ghi giờ từng bước, giữ danh sách đơn phát sinh trên giấy |

| Mốc | Giờ |
|---|---|
| Sao lưu gần nhất | |
| Sự cố | |
| Mở lại được | |
| Đối chiếu xong | |

**Thời gian dừng** tính từ lúc sự cố tới lúc mở lại. **Dữ liệu mất** là các đơn phát sinh sau lần sao lưu gần nhất.

**Hai đơn dùng để tập:** đơn 1 là BH0001, bán 60 cái, có trước lúc sao lưu. Đơn 2 là BH0002, bán 1 cái, lập sau lúc sao lưu.

## Tập dượt trên bản thử Open Kế Toán v0.6.1

Cần bản A đã nạp dữ liệu như [SW-011](../SW-011/README.md). Chỉ làm trên bản thử, vì lệnh khôi phục sẽ thay dữ liệu đang chạy.

~~~bash
# 1. Trong thư mục bản thử: sao lưu, ghi lại tên tệp
bash scripts/sao-luu.sh
# 2. Trong thư mục repo học: tạo một đơn phát sinh SAU lúc sao lưu
node tools/an-viet-thu-bai.mjs http://127.0.0.1:18088 don-sau
# 3. Trong thư mục bản thử: coi như hỏng, bấm giờ, khôi phục
docker compose stop api
bash scripts/sao-luu.sh --khoi-phuc backups/<tên tệp>
docker compose start api
# 4. Đăng nhập lại được thì dừng bấm giờ. Trong thư mục repo học: nhập bù
node tools/an-viet-thu-bai.mjs http://127.0.0.1:18088 nhap-bu
~~~

Phải thấy: sau khôi phục còn đơn 1, mất đơn 2; nhập bù đơn 1 được nhận ra là trùng; cuối cùng mỗi đơn có đúng một lần và tồn là 39.

<details>
<summary>Kết quả lần tập của người soạn (mở sau khi tự làm)</summary>

Dữ liệu mất là 1 đơn, nhập bù lại đủ. Thời gian dừng là 72 giây trên máy của người soạn, với dữ liệu rất nhỏ và người làm đã biết trước lệnh. Cửa hàng thật sẽ lâu hơn nhiều, nên hãy dùng số của chính bạn.

</details>

Không có phần mềm thì tập trên giấy: nhập 100 cái, trừ hai đơn trên. Gạch bỏ đơn 2 như vừa mất dữ liệu, rồi nhập bù cả hai. Ghi nhãn mô phỏng.

## Đạt khi

- Ghi được thời gian dừng và lượng dữ liệu mất thực tế của lần tập
- Số giao dịch sau khôi phục khớp danh sách đối chiếu
- Không có giao dịch ghi hai lần
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
