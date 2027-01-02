# SW-021: Bán 9 triệu, thu 3 triệu, còn phải thu 6 triệu

Bài: [03.03 Từ khách đến thu tiền](../../curriculum/V03-business-flow/chapters/03.03.md) · Dữ liệu mẫu: [F-001](../../cases/AN-VIET/fixtures/F-001.csv), [F-004](../../cases/AN-VIET/fixtures/F-004.yml) · Cách làm: R/S

## Các bước

1. Lập đơn 60 sản phẩm và ghi nhận thu 3.000.000
2. Mở công nợ và truy ngược về đơn
3. Làm tiếp phần trả hàng F-004 trên bản sao của dữ liệu mẫu
4. Làm ca sai: Trả nhiều hơn số đã mua: phải bị chặn hoặc thành ngoại lệ. Phần mềm không chặn thì người làm phải tự phát hiện, không cho vào sổ.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

| | Trước khi trả hàng | Khách trả 2 cái | Sau khi trả hàng |
|---|---:|---:|---:|
| Doanh thu | 9.000.000 | | |
| Giá vốn | 6.000.000 | | |
| Lãi gộp | 3.000.000 | | |
| Khách nợ | 6.000.000 | | |
| Giá trị hàng tồn | 4.000.000 | | |
| Tiền | 13.000.000 | | |

Hai cái trả lại còn tốt, và khách được trừ vào nợ, không nhận tiền mặt.

<details>
<summary>Lời giải cho F-001 và F-004 (mở sau khi tự làm)</summary>

| | Trước khi trả hàng | Khách trả 2 cái | Sau khi trả hàng |
|---|---:|---:|---:|
| Doanh thu | 9.000.000 | −300.000 | 8.700.000 |
| Giá vốn | 6.000.000 | −200.000 | 5.800.000 |
| Lãi gộp | 3.000.000 | −100.000 | 2.900.000 |
| Khách nợ | 6.000.000 | −300.000 | 5.700.000 |
| Giá trị hàng tồn | 4.000.000 | +200.000 | 4.200.000 |
| Tiền | 13.000.000 | 0 | 13.000.000 |

Nợ giảm theo **giá bán** (2 × 150.000), hàng tăng theo **giá vốn** (2 × 100.000). Tiền không đổi vì chưa hoàn đồng nào.

**Ca sai:** khách đã mua 60 mà phiếu trả ghi 100. Phải dừng lại: 100 lớn hơn 60. Đã trả 2 thì lần sau chỉ còn được trả tối đa 58.

</details>

## Trên bản thử Open Kế Toán v0.6.1

Cài bản thử như [SW-008](../SW-008/README.md), không cần khai danh mục. Từ thư mục của repo học (cần Node.js 22 trở lên):

~~~bash
read -rs KT_PASSWORD && export KT_PASSWORD
node tools/an-viet-f001.mjs nap http://127.0.0.1:18088
node tools/an-viet-thu-bai.mjs http://127.0.0.1:18088
~~~

Dòng đầu chờ gõ mật khẩu quản trị và không hiện ra màn hình. Công cụ thứ hai chạy các ca của nhiều bài cùng lúc: dòng "khớp" là đúng đáp án, "xem" là thông tin thêm. Nó chỉ chạy được **một lần** trên một bản vừa nạp; muốn chạy lại thì khôi phục bản sao lưu hoặc dựng bản mới. Đã nạp dữ liệu từ bài khác thì bỏ dòng `nap`.

**Điểm phải nhớ:** khi gửi phiếu trả 100 qua API của v0.6.1, phần mềm **vẫn nhận và vẫn cho vào sổ**, dù phiếu gốc chỉ bán 60. Khách từ đang nợ thành công ty nợ khách 9.300.000. Vì vậy phía gửi, hoặc người duyệt, phải tự so số trả với số đã bán. Bài chưa thử lập phiếu trả bằng tay trên màn hình.

## Đạt khi

- Phải thu 6.000.000 trước khi trả hàng
- Sau trả hàng: phải thu, giá trị tồn và tiền đều khớp lời giải
- Phiếu trả mở được đơn gốc
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
