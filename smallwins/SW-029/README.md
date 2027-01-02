# SW-029: Ba ngoại lệ và một sổ điều tra

Bài: [04.05 Dấu hiệu sai lệch và gian lận](../../curriculum/V04-controls-automation/chapters/04.05.md) · Dữ liệu mẫu: [F-002](../../cases/AN-VIET/fixtures/F-002.yml), [F-003](../../cases/AN-VIET/fixtures/F-003.yml), [F-004](../../cases/AN-VIET/fixtures/F-004.yml) · Cách làm: W/S

## Các bước

1. Đặt quy tắc tìm trùng, trả hàng thiếu gốc và lệch tồn
2. Chạy trên dữ liệu mẫu, liệt kê ngoại lệ
3. Lập sổ điều tra với giả thuyết và bằng chứng cần tìm
4. Làm ca sai: Cài thêm hai đơn giống số tiền nhưng khác khách: không được báo là trùng.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Dữ liệu để tìm

| Dòng | Chứng từ | Mã gửi | Khách | Số tiền | Ghi chú |
|---:|---|---|---|---:|---|
| 1 | Bán BH0001 | G-01 | Bình | 9.000.000 | 60 cái |
| 2 | Bán BH0001 | G-01 | Bình | 9.000.000 | 60 cái |
| 3 | Bán BH0002 | G-02 | An | 450.000 | 3 cái |
| 4 | Bán BH0003 | G-03 | Chi | 450.000 | 3 cái |
| 5 | Trả TL0001 | G-04 | Bình | 300.000 | 2 cái, không ghi đơn gốc |
| 6 | Kiểm kho | G-05 | | | Sổ 40, đếm 38 |

Viết ba quy tắc tìm, chạy bằng mắt hoặc nhờ AI, rồi lập sổ điều tra.

| Dòng | Quy tắc bắt được | Cách giải thích 1 | Cách giải thích 2 | Kiểm tiếp gì | Người kiểm | Hạn | Trạng thái |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

<details>
<summary>Lời giải (mở sau khi tự làm)</summary>

Ba quy tắc: **trùng** khi cùng mã gửi; **trả thiếu gốc** khi phiếu trả không dẫn về đơn bán; **lệch tồn** khi số đếm khác số sổ.

| Dòng | Quy tắc bắt được | Cách giải thích 1 | Cách giải thích 2 | Kiểm tiếp gì | Người kiểm | Hạn | Trạng thái |
|---|---|---|---|---|---|---|---|
| 1, 2 | Trùng | Mất mạng nên gửi lại | Người dùng bấm hai lần | Giờ gửi của hai lần | Kế toán | 1 ngày | Mở |
| 5 | Trả thiếu gốc | Quên ghi số đơn | Hàng mua ở nơi khác | Hỏi khách, tìm đơn 60 cái của Bình | Nhân viên bán | 2 ngày | Mở |
| 6 | Lệch tồn 2 cái | Phiếu xuất chưa ghi | Hàng để nhầm kệ | Đếm lại, soát phiếu trong ngày | Thủ kho | 1 ngày | Mở |

**Ca sai:** dòng 3 và 4 cùng 450.000 nhưng khác mã gửi và khác khách. Đó là hai đơn bình thường. Quy tắc chỉ so số tiền sẽ báo nhầm.

Cột nguyên nhân chỉ điền khi có bằng chứng, và ghi sự việc, không ghi tên người.

</details>

## Đạt khi

- Tìm đủ ba ngoại lệ đã cài trong dữ liệu
- Mỗi ngoại lệ có ít nhất hai cách giải thích và một bước kiểm tiếp
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
