# Buổi 4: Hôm qua tiền về bao nhiêu?

> 8 giờ sáng: hôm qua bán được bao nhiêu, tiền đã về bao nhiêu, hàng còn ở đâu?

Bản nháp, chưa được duyệt để mở lớp. 240 phút: nghiệp vụ 60, quản trị 75, thực hành 65, kỹ thuật 40.

## Ba điều cần nhớ

- AI trả lời chưa phải bằng chứng. Chứng từ mới là bằng chứng.
- Câu hỏi tốt có ngày, có cửa hàng, có nguồn.
- Máy soạn, người duyệt. Ghi sổ, chi tiền, nhắn khách đều cần người có quyền.

## Mở lớp

Cho lớp xem hai số dư hàng hóa trên sổ cái: 10.000.000 ở ngày 01/01 và 4.000.000 ở ngày 31/01. Hỏi: "Cái nào đúng?" Cả hai đều đúng với ngày của nó: giá vốn được ghi vào sổ cái một lần, ở ngày cuối tháng. Hỏi một con số mà không nói ngày thì chưa phải là hỏi.

## Giáo án

| Phút | Việc | Nghiệp vụ / quản trị / thực hành / kỹ thuật |
|---:|---|---|
| 35 | Mỗi sáng chủ cần biết bảy con số nào | 20 / 15 / 0 / 0 |
| 45 | AI đọc dữ liệu thử bằng khóa chỉ đọc | 0 / 5 / 0 / 40 |
| 45 | Hỏi AI rồi mở chứng từ kiểm lại | 20 / 5 / 20 / 0 |
| 45 | Số trùng, sai kỳ, thiếu dữ liệu | 20 / 10 / 15 / 0 |
| 45 | Bảng điều hành và một lời nhắc nợ có người duyệt | 0 / 25 / 20 / 0 |
| 25 | Thử vượt quyền và chốt giới hạn | 0 / 15 / 10 / 0 |

Bài dùng trong buổi, chỉ lấy phần vừa thời gian:

- [SW-014: Đọc hợp đồng API và mô tả một chứng từ mẫu](../../smallwins/SW-014/README.md)
- [SW-015: Hỏi AI một báo cáo và đối chiếu với màn hình](../../smallwins/SW-015/README.md)
- [SW-016: Gửi hai lần, chỉ ghi một lần](../../smallwins/SW-016/README.md)
- [SW-018: AI hỏi được doanh số nhưng không vượt được quyền](../../smallwins/SW-018/README.md)
- [SW-025: Bảy chỉ số, số nào cũng có nguồn](../../smallwins/SW-025/README.md)
- [SW-026: Dự báo tiền bốn tuần và hai tình huống thu chậm](../../smallwins/SW-026/README.md)
- [SW-028: AI soạn nhắc nợ, người duyệt mới gửi](../../smallwins/SW-028/README.md)
- [SW-029: Ba ngoại lệ và một sổ điều tra](../../smallwins/SW-029/README.md)

## Hỏi lại cuối buổi

- Số này tính từ ngày nào đến ngày nào?
- Gửi lại mà khác tiền thì ai biết?
- AI có xóa được chứng từ không? Đã thử chưa?

## Mang về

- Một câu hỏi, câu trả lời và chứng từ đối chiếu
- Bảng bảy chỉ số
- Một mẫu việc có người duyệt

**Lời mời tiếp:** Buổi 5, mang theo một quy trình anh chị thật sự muốn thay đổi.

## Người dẫn lớp chuẩn bị

- [ ] Bản thử cho lớp chỉ nạp F-001 bằng `tools/an-viet-f001.mjs`. Muốn chạy `tools/an-viet-thu-bai.mjs` thì chạy ở **một bản riêng**, vì nó thêm đơn, lô, chi nhánh và làm đổi các con số của buổi học.
- [ ] Thử quyền theo cửa hàng thì bật `bizcity.authz.branch_scope` trước; mặc định nó tắt (xem [SW-018](../../smallwins/SW-018/README.md)).
- [ ] Khóa chỉ đọc cho từng học viên, thu hồi cuối buổi.
- [ ] Đã thử nối đúng trợ lý AI sẽ dùng trong lớp. **Repo chưa thử trợ lý cụ thể nào.**

**Khi hỏng giữa chừng:** Không nối được thì dán số liệu mẫu đã xuất vào trợ lý, ghi nhãn mô phỏng. Không nói đã kết nối.

## Chữ để giới thiệu

Sáng ra, muốn biết cửa hàng nào bán tốt, tiền nào đã về, anh chị thường hỏi ai?

AI giúp được việc đó khi có đúng dữ liệu. Nhưng mình không muốn anh chị nhận một con số rồi gật đầu. Buổi này mình hỏi AI trên dữ liệu mẫu, mở lại chứng từ xem đúng hay sai, rồi thử một tình huống số liệu bị trùng.

Câu mở đầu để thử với người học, mỗi lần chỉ dùng một:

- Đừng chỉ hỏi AI doanh số bao nhiêu. Hãy hỏi con số đó đến từ đâu.
- Một buổi sáng bạn vắng mặt, quản lý vẫn biết việc nào cần làm và dựa trên số nào.

**Giới hạn phải nói đúng:** "8 giờ sáng" là tình huống minh họa. Không hứa số liệu tức thời hay tự động hoàn toàn.
