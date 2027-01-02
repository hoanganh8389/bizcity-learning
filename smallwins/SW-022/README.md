# SW-022: Ca thiếu 50 nghìn: điều tra chứ không bù

Bài: [03.04 Chốt ca, chốt ngày và đối soát](../../curriculum/V03-business-flow/chapters/03.04.md) · Dữ liệu mẫu: [F-007](../../cases/AN-VIET/fixtures/F-007.yml) · Cách làm: W/S

## Các bước

1. Tính tiền kỳ vọng từ các hình thức thu
2. Ghi số đếm thực và chênh lệch
3. Lập phiếu điều tra: ai, xem gì, hạn khi nào
4. Làm ca sai: Thử chốt ngày khi còn một ca chưa đóng: theo quy trình của bài phải dừng lại.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Ca sáng ở quầy An Việt, làm trên giấy:

- Đầu ca có 500.000 tiền lẻ trong két.
- Bán thu tiền mặt 2.700.000; bán chuyển khoản 1.200.000, gồm hai đơn chưa thấy trên sao kê.
- Hoàn tiền mặt cho khách trả hàng 200.000.
- Cuối ca đếm được 2.950.000.

| Dòng | Số tiền |
|---|---:|
| Tiền đầu ca | |
| Cộng thu tiền mặt | |
| Trừ hoàn tiền mặt | |
| **Phải có trong két** | |
| Đếm được | |
| **Chênh lệch** | |

| Cần kiểm | Ai kiểm | Hạn | Kết quả |
|---|---|---|---|
| | | | |

<details>
<summary>Lời giải cho F-007 (mở sau khi tự làm)</summary>

| Dòng | Số tiền |
|---|---:|
| Tiền đầu ca | 500.000 |
| Cộng thu tiền mặt | 2.700.000 |
| Trừ hoàn tiền mặt | 200.000 |
| **Phải có trong két** | **3.000.000** |
| Đếm được | 2.950.000 |
| **Chênh lệch** | **−50.000** |

1.200.000 chuyển khoản không nằm trong két. Nó được đối chiếu với sao kê.

| Cần kiểm | Ai kiểm | Hạn | Kết quả |
|---|---|---|---|
| Đếm lại, có người thứ hai | Quản lý | Trước khi rời quầy | Chờ |
| Có phiếu hoàn nào chưa ghi không | Kế toán | Trưa mai | Chờ |
| Có đơn nào ghi nhầm tiền mặt thành chuyển khoản không | Kế toán | Trưa mai | Chờ |

Chứng từ đính kèm: phiếu chốt ca, hai đơn chuyển khoản chưa thấy trên sao kê, phiếu hoàn 200.000. Không ghi tên ai vào ô nguyên nhân khi chưa có bằng chứng.

**Ca sai:** ca chiều chưa đóng mà muốn chốt ngày. Dừng lại: tiền bán của ca chiều còn đang chạy, nên số của ngày chưa xong. Đóng ca chiều trước, rồi mới chốt ngày.

</details>

Open Kế Toán v0.6.1 không có màn bán tại quầy. Muốn làm trên phần mềm thì dùng bản thử Open Kiot ở [SW-009](../SW-009/README.md); bài này chưa được chạy trên Open Kiot.

## Đạt khi

- Chênh lệch tính đúng, cả số tiền lẫn dấu
- Phiếu điều tra có người và hạn, không quy kết ai
- Danh sách chứng từ còn chờ được đính kèm
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
