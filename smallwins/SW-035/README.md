# SW-035: Giao gói rời đi cho người khác khôi phục

Bài: [05.05 Phương án thay nhà cung cấp](../../curriculum/V05-identity-mastery/chapters/05.05.md) · Dữ liệu mẫu: [F-009](../../cases/AN-VIET/fixtures/F-009.yml) · Cách làm: S

## Các bước

1. Gom tài liệu, phiên bản, bản xuất và bản sao lưu
2. Giao cho người khác khôi phục trên bản thử
3. Ghi thời gian, chỗ thiếu và chi phí
4. Làm ca sai: Giả sử người hỗ trợ cũ không nghe máy: gói vẫn phải đủ để làm.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Gói rời đi gồm gì

Điền [mẫu gói bàn giao](../../templates/transfer-pack.md), rồi kiểm theo bảng này.

| Thứ cần có | Có? | Người nhận mở được? |
|---|---|---|
| Tên phần mềm, phiên bản, commit, giấy phép | | |
| Hướng dẫn cài lại | | |
| Tệp sao lưu cơ sở dữ liệu | | |
| Tệp sao lưu tệp đính kèm | | |
| Danh sách cấu hình cần đặt, không kèm giá trị bí mật | | |
| Nơi nhận mật khẩu và khóa, giao bằng đường riêng | | |
| Các số để đối chiếu | | |
| Chi phí hằng tháng: máy chủ, tên miền, dịch vụ | | |

Với bản thử Open Kế Toán, người nhận dựng một bản trắng trên máy của họ như bản B ở [SW-011](../SW-011/README.md), chép các tệp sao lưu trong gói vào thư mục `nhan/`, rồi làm phần khôi phục và đối chiếu ở bản B. Khác với SW-011: **người khác** làm, chỉ có gói này trong tay.

| Kết quả | Ghi lại |
|---|---|
| Bắt đầu, xong lúc | |
| Thiếu gì trong gói | |
| Số chứng từ, tồn, giá trị tồn, khách nợ, tiền có khớp không | |
| Chi phí phát sinh | |
| Khóa và mật khẩu cũ đã thay chưa, ngày nào | |

<details>
<summary>Những thứ hay thiếu (mở sau khi tự làm)</summary>

- Tệp `.env`. Nó không nằm trong tệp sao lưu và chứa bí mật, nên giao riêng, không gửi kèm.
- Tệp đính kèm `tep-*.tar.gz`. Quên nó thì sổ còn mà ảnh chứng từ mất.
- Đúng phiên bản. Khôi phục vào bản khác phiên bản thì có thể không chạy.
- Ai trả tiền tên miền và máy chủ.

**Ca sai:** coi như người hỗ trợ cũ không nghe máy. Mỗi câu hỏi người nhận phải hỏi ra ngoài là một chỗ thiếu trong gói.

**Sau bàn giao:** đổi mật khẩu quản trị, thu hồi khóa API cũ ở màn HT02, rồi thử khóa cũ: phải bị từ chối.

</details>

## Đạt khi

- Người nhận khôi phục được mà không cần người cũ
- Số liệu đối chiếu khớp
- Khóa cũ được thay sau bàn giao
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
