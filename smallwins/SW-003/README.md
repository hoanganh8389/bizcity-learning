# SW-003: Lãi 3 triệu nhưng tiền giảm 7 triệu

Bài: [00.03 Sự thật dòng tiền](../../curriculum/V00-ownership/chapters/00.03.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: W

## Các bước

1. Đọc fixture F-001 và tự tính trước khi xem đáp án
2. Lập ba cột: lãi, tiền, tài sản còn lại
3. Giải thích bằng lời cho một người khác vì sao tiền giảm
4. Làm ca sai: Đổi giả định khách trả đủ ngay: tiền cuối phải thành 19.000.000, lãi gộp vẫn 3.000.000.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

| Việc | Lãi | Tiền | Thứ còn lại |
|---|---:|---:|---|
| Chủ góp 20.000.000 | | | |
| Nhập 100 cái × 100.000, trả đủ | | | |
| Bán 60 cái × 150.000, mới thu 3.000.000 | | | |
| **Cộng** | | | |

<details>
<summary>Lời giải (mở sau khi tự tính)</summary>

| Việc | Lãi | Tiền | Thứ còn lại |
|---|---:|---:|---|
| Chủ góp vốn | 0 | +20.000.000 | |
| Nhập hàng | 0 | −10.000.000 | 100 cái, giá 10.000.000 |
| Bán hàng | 9.000.000 − 6.000.000 = +3.000.000 | +3.000.000 | 40 cái, giá 4.000.000; khách nợ 6.000.000 |
| **Cộng** | **+3.000.000** | **13.000.000** | **10.000.000** |

Sau khi góp vốn, tiền từ 20.000.000 xuống 13.000.000: giảm 7.000.000.

**Vì sao khớp:** 7.000.000 đó không mất. 4.000.000 đang là hàng trên kệ, 6.000.000 khách đang nợ, tổng 10.000.000. Trừ đi 3.000.000 tiền lãi thì còn đúng 7.000.000.

**Nói cho người khác trong ba câu:** "Cửa hàng có lãi 3 triệu. Nhưng mình đã bỏ tiền ra mua cả 100 cái, mới bán 60. Khách lại còn nợ 6 triệu, nên két vơi đi 7 triệu."

**Ca sai:** khách trả đủ ngay thì tiền cuối là 20 − 10 + 9 = 19.000.000. Lãi gộp vẫn là 3.000.000. Thu nợ làm đổi tiền, không làm đổi lãi.

</details>

Chỉ tính lãi gộp. Lương, mặt bằng, điện nước chưa có trong bài này.

## Đạt khi

- Lãi gộp 3.000.000, tiền cuối 13.000.000, tiền giảm 7.000.000
- Phải thu 6.000.000, tồn 40 đơn vị bằng 4.000.000
- Người nghe nhắc lại được lý do bằng lời của họ
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
