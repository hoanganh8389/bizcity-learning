# SW-023: Mở từ lãi gộp 3 triệu về từng chứng từ

Bài: [03.05 Một sổ, nhiều báo cáo](../../curriculum/V03-business-flow/chapters/03.05.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: R/S

## Các bước

1. Mở báo cáo lãi gộp của dữ liệu mẫu
2. Lần về sổ, rồi về chứng từ gốc
3. Đối chiếu tồn 4.000.000 và phải thu 6.000.000 cùng thời điểm
4. Làm ca sai: Đổi ngày báo cáo về trước khi bán: lãi gộp phải bằng 0.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Chứng từ của An Việt, đều ở cửa hàng AV01, ngày 01/01/2027:

| Số | Việc |
|---|---|
| SD | Số dư đầu: tiền 20.000.000 |
| NM0001 | Nhập 100 cái sản phẩm A, 10.000.000 |
| PC0001 | Trả đủ nhà cung cấp 10.000.000 |
| BH0001 | Bán 60 cái cho khách Bình 9.000.000, thu ngay 3.000.000 |

| Con số | Ngày và phạm vi | Tính từ | Chứng từ gốc |
|---|---|---|---|
| Lãi gộp 3.000.000 | | | |
| Giá trị hàng tồn 4.000.000 | | | |
| Khách nợ 6.000.000 | | | |

<details>
<summary>Lời giải cho F-001 (mở sau khi tự làm)</summary>

| Con số | Ngày và phạm vi | Tính từ | Chứng từ gốc |
|---|---|---|---|
| Lãi gộp 3.000.000 | 01/01/2027, AV01 | Bán 9.000.000 trừ vốn 6.000.000 (60 × 100.000) | BH0001; NM0001 cho giá nhập |
| Giá trị hàng tồn 4.000.000 | 01/01/2027, AV01 | Nhập 100, bán 60, còn 40 × 100.000 | NM0001, BH0001 |
| Khách nợ 6.000.000 | 01/01/2027, khách Bình | Bán 9.000.000 trừ thu 3.000.000 | BH0001 |

**Ca sai:** đổi ngày báo cáo về 31/12/2026 thì lãi gộp bằng 0, vì chưa bán gì.

</details>

## Trên bản thử Open Kế Toán v0.6.1

Nạp dữ liệu như [SW-011](../SW-011/README.md), rồi:

1. Mở **Lãi gộp (BH04)**, chọn ngày 01/01/2027 và chi nhánh AV01. Phải thấy doanh thu 9.000.000, giá vốn 6.000.000, lãi gộp 3.000.000.
2. Mở danh sách chứng từ cùng ngày. Phải thấy bốn phiếu: số dư đầu, nhập NM0001, chi PC0001, bán BH0001.
3. Mở **Sổ cái** tài khoản hàng hóa đến 01/01, rồi đến 31/01. Hai lần ra hai số: 10.000.000 và 4.000.000.

Vì sao bước 3 lệch? Phiếu giá vốn `GV 01/2027 AV01` được ghi vào ngày 31/01. Báo cáo lãi gộp tính giá vốn theo từng lần bán, còn sổ cái chờ phiếu cuối tháng. So hai báo cáo thì phải cùng kỳ **và** biết từng báo cáo tính lúc nào.

Các số trên đã được đọc qua API bằng `tools/an-viet-thu-bai.mjs`; bài chưa bấm tay từng màn.

## Đạt khi

- Từ 3.000.000 mở được tới từng chứng từ
- Tồn và phải thu khớp, có ghi ngày và phạm vi
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
