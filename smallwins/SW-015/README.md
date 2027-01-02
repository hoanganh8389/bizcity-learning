# SW-015: Hỏi AI một báo cáo và đối chiếu với màn hình

Bài: [02.03 MCP: giao công cụ an toàn cho AI](../../curriculum/V02-connect/chapters/02.03.md) · Dữ liệu mẫu: [F-008](../../cases/AN-VIET/fixtures/F-008.yml) · Cách làm: R/S

## Các bước

1. Tạo khóa chỉ đọc trên bản thử
2. Nối trợ lý AI và hỏi doanh số một ngày mẫu
3. Mở màn hình báo cáo, so từng số
4. Làm ca sai: Yêu cầu AI xóa hoặc sửa một chứng từ bằng khóa chỉ đọc: phải bị từ chối.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Số liệu dùng [F-001](../../cases/AN-VIET/fixtures/F-001.csv); ca vượt quyền dùng F-008. Mọi giao dịch đều ghi ngày 01/01/2027. Phần mềm tính giá vốn một lần mỗi tháng và ghi phiếu giá vốn vào ngày 31/01.

| Chỉ số | Từ ngày – đến ngày | AI trả lời | Màn hình báo cáo | Khớp? | Căn cứ AI nêu |
|---|---|---:|---:|---|---|
| Doanh thu | | | | | |
| Tiền mặt | | | | | |
| Khách nợ | | | | | |
| Giá trị hàng tồn | | | | | |
| Giá vốn | | | | | |

Hỏi hai lần: một lần đến hết ngày 01/01/2027, một lần đến hết 31/01/2027. Hai lần có ra cùng số không?

<details>
<summary>Lời giải cho F-001 (mở sau khi tự làm)</summary>

| Chỉ số | Hết 01/01 | Hết 31/01 |
|---|---:|---:|
| Doanh thu | 9.000.000 | 9.000.000 |
| Tiền mặt | 13.000.000 | 13.000.000 |
| Khách nợ | 6.000.000 | 6.000.000 |
| Giá trị hàng trên sổ cái | 10.000.000 | 4.000.000 |
| Giá vốn trên sổ cái | 0 | 6.000.000 |

Không phải AI trả lời sai. Phần mềm tính giá vốn theo tháng và ghi vào **ngày cuối tháng**, nên hỏi sổ cái ở ngày 01/01 thì hàng chưa được trừ. Câu hỏi cho AI phải có đủ: từ ngày nào, đến ngày nào, chi nhánh nào, báo cáo nào.

</details>

## Trên bản thử Open Kế Toán v0.6.1

Cài bản thử như [SW-008](../SW-008/README.md), không cần khai danh mục. Từ thư mục của repo học (cần Node.js 22 trở lên):

~~~bash
read -rs KT_PASSWORD && export KT_PASSWORD
node tools/an-viet-f001.mjs nap http://127.0.0.1:18088
node tools/an-viet-thu-bai.mjs http://127.0.0.1:18088
~~~

Dòng đầu chờ gõ mật khẩu quản trị và không hiện ra màn hình. Công cụ thứ hai chạy các ca của nhiều bài cùng lúc: dòng "khớp" là đúng đáp án, "xem" là thông tin thêm. Nó chỉ chạy được **một lần** trên một bản vừa nạp; muốn chạy lại thì khôi phục bản sao lưu hoặc dựng bản mới. Đã nạp dữ liệu từ bài khác thì bỏ dòng `nap`.

Các dòng `SW-015` phải cho đúng hai bộ số trên và phải từ chối khi khóa chỉ đọc nhờ AI hủy chứng từ.

Muốn nối trợ lý AI của bạn: tạo khóa ở màn **Khoá API (HT02)**, chỉ chọn phạm vi "Đọc báo cáo, sổ sách", rồi khai địa chỉ `http://127.0.0.1:18088/mcp` với tiêu đề `X-Api-Key`. Cách khai tùy trợ lý; bài này chưa thử với trợ lý cụ thể nào. Nếu trợ lý chạy trên mạng thì không thấy được máy bạn, hãy dùng tệp xuất và ghi là bài mô phỏng. Xong bài thì thu hồi khóa.

## Đạt khi

- Số AI trả lời khớp màn hình cùng ngày, cùng phạm vi
- AI nêu được chứng từ hoặc báo cáo làm căn cứ
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
