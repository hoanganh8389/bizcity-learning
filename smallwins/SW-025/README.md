# SW-025: Bảy chỉ số, số nào cũng có nguồn

Bài: [04.01 Bảng điều hành của chủ](../../curriculum/V04-controls-automation/chapters/04.01.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: W/S

## Các bước

1. Chọn bảy chỉ số về tiền, hàng, khách, nợ
2. Gắn nguồn, thời điểm và trạng thái cho từng số
3. Nhờ AI diễn giải rồi tự kiểm lại hai số bất kỳ
4. Làm ca sai: Xóa nguồn của một chỉ số: bảng phải hiện "chưa có dữ liệu", không được hiện 0.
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

| Chỉ số | Giá trị | Nguồn | Thời điểm | Trạng thái |
|---|---:|---|---|---|
| Tiền đang có | | | | |
| Doanh thu | | | | |
| Tiền khách đã trả | | | | |
| Lãi gộp | | | | |
| Giá trị hàng tồn | | | | |
| Khách nợ | | | | |
| Mình nợ nhà cung cấp | | | | |

Trạng thái chỉ dùng một trong bốn: **đã đối soát**, **chưa đối soát**, **ước tính**, **chưa có dữ liệu**.

<details>
<summary>Lời giải cho F-001 (mở sau khi tự làm)</summary>

| Chỉ số | Giá trị | Nguồn | Thời điểm | Trạng thái |
|---|---:|---|---|---|
| Tiền đang có | 13.000.000 | Sổ tiền | Hết 01/01/2027 | Chưa đối soát: chưa đếm két |
| Doanh thu | 9.000.000 | Đơn BH0001 | 01/01/2027 | Đã đối soát với đơn |
| Tiền khách đã trả | 3.000.000 | Dòng thu trên BH0001 | 01/01/2027 | Chưa đối soát: chưa đếm két |
| Lãi gộp | 3.000.000 | Báo cáo lãi gộp | 01/01/2027 | Đã đối soát với BH0001, NM0001 |
| Giá trị hàng tồn | 4.000.000 | Nhập xuất tồn | Hết 01/01/2027 | Chưa đối soát: chưa đếm kho |
| Khách nợ | 6.000.000 | Sổ nợ khách Bình | Hết 01/01/2027 | Chưa đối soát với khách |
| Mình nợ nhà cung cấp | 0 | NM0001, PC0001 | Hết 01/01/2027 | Đã đối soát: trả đủ 10.000.000 |

Ở đây 0 là số thật, vì có chứng từ trả đủ.

**Ca sai:** xóa nguồn của "Khách nợ". Ô giá trị phải thành "chưa có dữ liệu". Để 0 là nói với chủ rằng không ai nợ, trong khi đang có 6.000.000 ngoài kia.

</details>

Nhờ AI diễn giải thì dán bảng này, không dán dữ liệu thật. Sau đó tự tính lại hai dòng bất kỳ.

## Đạt khi

- Đủ bảy chỉ số, số nào cũng có nguồn, thời điểm, trạng thái
- Hai số kiểm ngẫu nhiên khớp nguồn
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
