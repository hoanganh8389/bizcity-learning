# SW-012: Người khác làm lại được từ checklist của bạn

Bài: [01.06 Bàn giao và làm lại](../../curriculum/V01-setup/chapters/01.06.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: S

## Các bước

1. Soạn gói bàn giao theo mẫu transfer-pack
2. Để người khác làm lại từ đầu, người soạn không nhắc
3. Ghi mỗi chỗ bị kẹt và sửa tài liệu
4. Làm ca sai: Tìm mật khẩu, khóa và dữ liệu cá nhân trong gói bàn giao: phải không còn gì.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Cách làm

Dùng chính checklist cài đặt bạn đã ghi ở [SW-008](../SW-008/README.md). Chép [mẫu gói bàn giao](../../templates/transfer-pack.md), điền rồi đưa cho một người chưa từng làm. Bạn ngồi xa và chỉ ghi chép.

| Lúc | Kẹt ở bước nào | Họ hỏi gì | Sửa câu nào trong tài liệu | Làm lại đã qua? |
|---|---|---|---|---|
| | | | | |

Nếu phải mở miệng nhắc, ghi dòng đó là "đã nhắc". Còn dòng nào "đã nhắc" thì chưa đạt: sửa tài liệu và làm lại từ bước đó.

<details>
<summary>Ví dụ thật từ repo này (mở sau khi tự làm)</summary>

Khi một trợ lý AI làm lại SW-008 chỉ theo README, nó kẹt ở bước khai hàng:

| Kẹt ở bước nào | Họ hỏi gì | Sửa câu nào |
|---|---|---|
| Khai mặt hàng mã `SP-A` | Màn hình không nhận mã này | Bỏ mã gõ tay, ghi rõ mã do phần mềm tự sinh và phải tạo nhóm hàng trước |

Người soạn trước đó tạo mặt hàng bằng lệnh nên không gặp lỗi này. Đó là lý do phải để người khác làm lại. Xem [bằng chứng](../SW-008/evidence/2027-01-01-lam-lai-theo-readme.md).

</details>

## Ca sai: tìm thứ không được có

Mở từng tệp trong gói và tìm các chữ: `mật khẩu`, `password`, `key`, `token`, `@`, số điện thoại. Chỉ được ghi nơi cất, ví dụ "mật khẩu quản trị: trong két của chủ". Thử thêm: cố ý chép một mật khẩu giả vào gói rồi nhờ người kia tìm. Họ phải tìm ra. Tìm xong thì xóa dòng đó và tìm lại lần nữa.

## Đạt khi

- Người thứ hai hoàn tất mà không cần trợ giúp ngoài tài liệu
- Tài liệu không chứa mật khẩu hay khóa thật
- Mọi chỗ kẹt đã được sửa vào checklist
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
