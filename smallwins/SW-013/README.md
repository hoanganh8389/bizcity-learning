# SW-013: Năm khách, năm sản phẩm, ai giữ bản gốc

Bài: [02.01 Một việc, một nguồn sự thật](../../curriculum/V02-connect/chapters/02.01.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: W

## Các bước

1. Lập bảng nơi giữ bản gốc cho khách, hàng, giá, kho, tổ chức
2. Ghép năm khách và năm sản phẩm giữa hai nguồn mẫu: khách so số liên hệ, hàng so mã vạch
3. Ghi lý do cho từng cặp ghép
4. Làm ca sai: Thêm hai khách trùng tên khác số điện thoại: không được ghép.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

| Dữ liệu | Nơi duy nhất được sửa | Nơi chỉ đọc | Ai được sửa |
|---|---|---|---|
| Khách hàng | | | |
| Hàng hóa | | | |
| Giá bán | | | |
| Kho | | | |
| Chi nhánh, tổ chức | | | |

Ghép hai danh sách mẫu. Số liên hệ ở đây là số bịa, chỉ để so.

| Bên bán hàng | | | Bên kế toán | | |
|---|---|---|---|---|---|
| **Mã** | **Tên** | **Số liên hệ** | **Mã** | **Tên** | **Số liên hệ** |
| K01 | Nguyễn Thị Mẫu | LH-001 | C001 | Nguyen Thi Mau | LH-001 |
| K02 | Nguyễn Thị Mẫu | LH-002 | C002 | Nguyễn Thị Mẫu | LH-002 |
| K03 | Trần Văn Thử | LH-003 | C003 | Anh Thử | LH-003 |
| K04 | Lê Học | LH-004 | C004 | Cửa hàng Lê Học | LH-004 |
| K05 | Phạm Tập | LH-005 | C005 | Phạm Tập | LH-009 |

| Mã hàng bên bán | Tên | Mã vạch | Mã hàng bên kế toán | Tên | Mã vạch |
|---|---|---|---|---|---|
| H1 | Áo xanh M | MV-11 | SP1 | Áo thun xanh cỡ M | MV-11 |
| H2 | Áo xanh L | MV-12 | SP2 | Áo thun xanh cỡ L | MV-12 |
| H3 | Mũ vải | MV-13 | SP3 | Mũ | MV-13 |
| H4 | Túi nhỏ | MV-14 | SP4 | Túi vải nhỏ | MV-14 |
| H5 | Tất trắng | MV-15 | SP5 | Tất | MV-15 |

Với mỗi cặp, ghi **ghép** hoặc **chưa ghép**, và lý do.

<details>
<summary>Lời giải (mở sau khi tự làm)</summary>

| Dữ liệu | Nơi duy nhất được sửa | Nơi chỉ đọc | Ai được sửa |
|---|---|---|---|
| Khách hàng | Phần mềm chăm khách | Bán hàng, kế toán | Quản lý |
| Hàng hóa | Kế toán | Bán hàng | Thủ kho, kế toán duyệt |
| Giá bán | Bán hàng | Kế toán | Chủ |
| Kho | Kế toán | Bán hàng | Kế toán |
| Chi nhánh | Kế toán | Bán hàng, chăm khách | Chủ |

Nơi khác cũng được, miễn mỗi dòng chỉ có **một** nơi được sửa.

- **Khách:** K01–C001, K02–C002, K03–C003, K04–C004 ghép được vì trùng số liên hệ. K05–C005 **chưa ghép**: trùng tên nhưng khác số, phải hỏi khách.
- **Hàng:** cả năm cặp ghép được vì trùng mã vạch. H1 và H2 tên gần giống nhau nhưng là hai cỡ, mã vạch khác nhau.

Tổng cộng ghép 9, để lại 1. Ghép đủ 10 là sai.

**Ca sai:** K01 và K02 trùng tên, khác số, nên là hai người. Ghép theo tên sẽ trộn công nợ của họ.

</details>

## Đạt khi

- Mỗi loại dữ liệu có đúng một nơi được sửa
- Mười cặp đều có quyết định ghép hoặc chưa ghép, dựa trên mã hoặc bằng chứng, không dựa vào tên giống
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
