# SW-003: Lãi 3 triệu nhưng tiền giảm 7 triệu

Bài: [00.03 Sự thật dòng tiền](../../curriculum/V00-ownership/chapters/00.03.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv) · Cách làm: trên giấy (W)

## Các bước

1. Đọc [tình huống An Việt](../../cases/AN-VIET/README.md) và tự tính trước khi mở lời giải
2. Lập ba cột: lãi; tiền; hàng tồn và khách nợ
3. Giải thích bằng lời cho một người khác vì sao tiền giảm
4. Đổi giả định: giả sử khách trả đủ ngay: tiền cuối và lãi gộp, số nào đổi, số nào giữ nguyên? So với lời giải.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Ba từ cần biết

- **Lãi gộp:** tiền bán trừ tiền vốn của đúng số hàng đã bán. Chưa trừ lương, mặt bằng, điện nước.
- **Giá vốn:** tiền vốn của số hàng đã bán, không phải của cả lô đã nhập.
- **Phải thu:** tiền khách còn nợ.

## Bảng để điền

| Việc | Lãi | Tiền | Hàng tồn và khách nợ |
|---|---:|---:|---|
| Chủ góp 20.000.000 | | | |
| Nhập 100 cái × 100.000, trả đủ | | | |
| Bán 60 cái × 150.000, mới thu 3.000.000 | | | |
| **Cộng** | | | |

So với 20.000.000 ngay sau khi chủ góp vốn, tiền giảm bao nhiêu, và số đó đang nằm ở đâu?

**Bạn B nói:** "Nhập 10 triệu, bán được 9 triệu, vậy là lỗ 1 triệu." Bạn B sai ở đâu?

<details>
<summary>Lời giải (mở sau khi tự tính)</summary>

| Việc | Lãi | Tiền | Hàng tồn và khách nợ |
|---|---:|---:|---|
| Chủ góp vốn | 0 | +20.000.000 | |
| Nhập hàng | 0 | −10.000.000 | 100 cái, giá 10.000.000 |
| Bán hàng | 9.000.000 − 6.000.000 = +3.000.000 | +3.000.000 | 40 cái, giá 4.000.000; khách nợ 6.000.000 |
| **Cộng** | **+3.000.000** | **13.000.000** | **10.000.000** |

Sau khi góp vốn, tiền từ 20.000.000 xuống 13.000.000: giảm 7.000.000.

**Vì sao khớp:** 7.000.000 đó không mất. 4.000.000 đang là hàng trên kệ, 6.000.000 khách đang nợ, tổng 10.000.000. Trừ đi 3.000.000 tiền lãi thì còn đúng 7.000.000.

**Nói cho người khác trong ba câu:** "Mình lãi 3 triệu. Nhưng 4 triệu còn nằm ở 40 cái chưa bán, và khách nợ 6 triệu. 4 cộng 6 trừ 3, nên két vơi 7 triệu."

**Bạn B sai ở đâu:** 10 triệu là tiền của 100 cái. 60 cái đã bán chỉ có giá vốn 6 triệu, nên lãi 3 triệu chứ không lỗ.

**Khách trả đủ ngay:** tiền cuối là 20 − 10 + 9 = 19.000.000, chỉ còn giảm 1.000.000. Lãi gộp vẫn là 3.000.000. Thu nợ làm đổi tiền, không làm đổi lãi.

</details>

## Đạt khi

- Lãi gộp, tiền cuối và số tiền giảm khớp lời giải
- Khách nợ, số hàng còn và giá trị hàng còn khớp lời giải
- Chỉ ra được chỗ sai của bạn B
- Người nghe nhắc lại được lý do bằng lời của họ
- Câu trả lời khi khách trả đủ ngay khớp lời giải

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
