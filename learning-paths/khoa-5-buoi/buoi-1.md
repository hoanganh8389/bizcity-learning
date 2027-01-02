# Buổi 1: Phần mềm của chính mình

> Chỉ một buổi, hãy dùng AI để tự thiết lập phần mềm kế toán trên chính tên miền doanh nghiệp của bạn.

_Cần chuẩn bị tên miền trước; chưa có thì làm trên máy của bạn._

Bản nháp, chưa được duyệt để mở lớp. 240 phút: nghiệp vụ 60, quản trị 60, thực hành 70, kỹ thuật 50.

## Ba điều cần nhớ

- Không cần biết lập trình để bắt đầu.
- Có địa chỉ riêng mới là khởi đầu. Giữ được quyền quản trị, dữ liệu và làm lại được mới là làm chủ.
- Con số kiểm lại được quý hơn màn hình đẹp.

## Mở lớp

"Nếu sáng mai người đang giữ tài khoản phần mềm nghỉ việc, anh chị có đăng nhập được không?" Chờ ba người trả lời. Rồi nói: "Trong một tiếng tới, mình sẽ thử dựng một phần mềm mà người giữ chìa khóa là anh chị."

## Giáo án

| Phút | Việc | Nghiệp vụ / quản trị / thực hành / kỹ thuật |
|---:|---|---|
| 15 | Ai đang giữ phần mềm và dữ liệu của bạn? | 0 / 15 / 0 / 0 |
| 60 | Dựng bản thử, đăng nhập, đổi mật khẩu | 0 / 0 / 10 / 50 |
| 30 | Khai cửa hàng, kho, khách, mặt hàng mẫu | 0 / 0 / 30 / 0 |
| 60 | Mua, bán, thu tiền; xem tồn và sổ | 45 / 0 / 15 / 0 |
| 45 | Vì sao lãi không phải tiền? Có địa chỉ riêng đã là làm chủ chưa? | 15 / 30 / 0 / 0 |
| 30 | Kiểm quyền, nơi giữ dữ liệu, chọn việc cho buổi 2 | 0 / 15 / 15 / 0 |

Bài dùng trong buổi, chỉ lấy phần vừa thời gian:

- [SW-001: Bản đồ phần mềm và ba phụ thuộc cần xử lý](../../smallwins/SW-001/README.md)
- [SW-003: Lãi 3 triệu nhưng tiền giảm 7 triệu](../../smallwins/SW-003/README.md)
- [SW-007: Kế hoạch cài đặt do AI soạn, chủ duyệt](../../smallwins/SW-007/README.md)
- [SW-008: Công ty mẫu trong Open Kế Toán thử](../../smallwins/SW-008/README.md)
- [SW-011: Khôi phục bản sao lưu ở nơi khác và đối chiếu](../../smallwins/SW-011/README.md)

## Hỏi lại cuối buổi

- Người hướng dẫn về rồi, anh chị còn đăng nhập được không?
- Ai quản trị máy, dữ liệu và bản sao?
- Chứng từ nào chứng minh giao dịch mẫu?

## Mang về

- Địa chỉ bản thử và tài khoản quản trị do mình giữ
- Danh sách quyền và phiên bản
- Một giao dịch mẫu giải thích được

**Lời mời tiếp:** Đem hệ thống của mình đến buổi 2. Ta sẽ thử một quầy bán và giữ hồ sơ khách hàng.

## Người dẫn lớp chuẩn bị

- [ ] Máy của từng học viên đã cài Docker, Git và một trợ lý AI; tải sẵn mã và gói cài trước buổi học.
- [ ] Người dẫn lớp đã tự dựng lại từ README trên một máy giống máy học viên.
- [ ] Muốn dùng tên miền riêng: học viên có quyền quản lý tên miền và máy chủ, đã trỏ và thử trước. **Chưa có bài nào trong repo chạy thử bước này.**
- [ ] Thống nhất chi phí tên miền, máy chủ, AI trước khi học.

**Khi hỏng giữa chừng:** Cài không xong trong 60 phút thì dùng máy thử người dẫn lớp chuẩn bị, mỗi người một bản. Ghi là "trải nghiệm trên bản thử riêng", không ghi "tự cài".

## Chữ để giới thiệu

Trước đây, muốn có phần mềm cho công ty, anh chị thường phải đi thuê, rồi chờ hỗ trợ mỗi khi muốn thay đổi. Giờ có AI và mã nguồn mở, mình có thêm một lựa chọn: thử tự dựng phần mềm của doanh nghiệp mình.

Buổi đầu, anh chị không phải ngồi nghe mấy tiếng về AI. Mình cùng dựng một bản thử Open Kế Toán, tạo một cửa hàng mẫu, nhập một món hàng và xem con số hình thành thế nào.

Câu mở đầu để thử với người học, mỗi lần chỉ dùng một:

- Lần đầu tiên, hãy mở trình duyệt và thấy phần mềm kế toán mang tên doanh nghiệp của mình.
- Buổi đầu mang laptop đến. Cuối buổi, nếu đã chuẩn bị đủ, hãy mang về hệ thống thử của chính mình.

**Giới hạn phải nói đúng:** Chỉ hứa "trên chính tên miền" khi tên miền đã chuẩn bị xong. Nếu không, đổi hook thành "trên chính máy của bạn". Open Kế Toán v0.6.1 không có màn bán tại quầy; phần bán dùng chứng từ.
