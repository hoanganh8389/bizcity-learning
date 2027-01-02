<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ khách hàng › Bài 3

# Đừng để mất một khách vì quên trả lời

Khách hỏi “còn size M không shop?”. Ai cũng tưởng người khác đã trả lời. Bài này biến một câu hỏi bị bỏ lửng thành một việc có người lo, có hạn và có sẵn lời đáp.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi không để khách bị bỏ quên.”**

Bạn có một việc chăm khách đủ bốn thứ: trả lời gì, ai lo, hạn lúc nào và một bản nháp đã tự đọc lại.

## Chuẩn bị

- Mở bản thử Open Cake. Góc trên bên trái màn hình ghi **Open CRM**, vậy là đúng chỗ.
- Bài này chỉ **soạn nháp**. Không bấm **Gửi**, cũng không nhấn phím **Enter** trong ô soạn tin, vì Enter là gửi luôn.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Tìm khách chờ lâu nhất

Ở cột biểu tượng bên trái, bấm **Hộp thư** (hình bong bóng chat). Bấm **Chờ trả lời**, rồi bấm vào dòng **Nguyễn Thu Hương**.

![Tab Chờ trả lời có 2 hội thoại, người chờ lâu nhất là Nguyễn Thu Hương](evidence/20270102T090337Z-chinh/01-start.png)

**Bạn sẽ thấy:** Có 2 khách đang chờ, kèm số phút hoặc số giờ đã chờ. Người chờ lâu nhất nằm trên cùng.

### 2. Giao cho một người

Bấm **Chưa ai giữ** ở góc trên. Trong hộp **Giao hội thoại**, bấm **Chủ shop (dev)**.

![Hộp Giao hội thoại để chọn người lo cho khách này](evidence/20270102T090337Z-chinh/02-giao-viec.png)

**Bạn sẽ thấy:** Hộp đóng lại. Nút đổi thành **Giữ: Chủ shop (dev)**.

### 3. Ghi việc và hạn

Bấm **Ghi chú nội bộ**, bấm vào ô trống bên dưới, rồi gõ `Việc: báo chị Hương còn size M không. Hạn: 16 giờ 30 hôm nay.` Bấm **Lưu ghi chú**.

![Ghi chú nội bộ màu vàng nêu việc cần làm và hạn 16 giờ 30](evidence/20270102T090337Z-chinh/03-ghi-chu.png)

**Bạn sẽ thấy:** Khung vàng hiện trong hội thoại. Chỉ người trong shop thấy.

### 4. Soạn nháp, chưa gửi

Bấm **Trả lời khách**, bấm vào ô **Nhập tin**, rồi gõ `Dạ chị Hương ơi, váy hoa giá 390.000đ ạ. Size M em xem kho rồi báo chị trước 16 giờ 30 hôm nay nhé!` rồi **dừng lại**. Bạn có thể nhờ trợ lý AI viết hộ, nhưng phải tự đọc lại: giá 390.000đ lấy từ bình luận cũ của shop, còn size M thì chưa biết nên không hứa.

![Bản nháp nằm trong ô soạn tin, chưa gửi](evidence/20270102T090337Z-chinh/04-ban-nhap.png)

**Bạn sẽ thấy:** Lời nhắn nằm trong ô soạn, chưa hiện thành bong bóng chat.

**Nếu chưa đúng:** Nếu chữ biến thành bong bóng bên phải là tin đã gửi đi. Bản thử không có khách thật, nhưng lần sau nhớ đừng nhấn Enter.

### 5. Kiểm lại: việc đã nhận, tin chưa gửi

Bấm **Của tôi**, rồi bấm vào chị Hương: bản nháp vẫn còn. Sau đó bấm biểu tượng hình người ở góc trên (**Mở Contact 360**).

![Dòng thời gian của chị Hương không có tin nhắn nào shop vừa gửi, chỉ có bình luận cũ](evidence/20270102T090337Z-chinh/05-check.png)

**Bạn sẽ thấy:** **Dòng thời gian** chỉ có một dòng **→ ra** là bình luận cũ báo giá 390.000đ. Không có tin nhắn nào vừa gửi.

### 6. Điền phiếu việc

Mở phiếu, dòng 2 gõ lần lượt: `KH02 Chị Hương`, `Còn size M không?`, `Chủ shop`, `16 giờ 30 hôm nay`, `Giá trong bình luận`. Đọc lại bản nháp một lần rồi gõ `x`.

![Phiếu việc đủ: cần trả lời gì, ai lo, hạn lúc nào, thông tin lấy từ đâu](evidence/20270102T090337Z-chinh/06-result.png)

**Bạn sẽ thấy:** Cột **Kiểm** báo **Đủ**. Ô kết quả ghi việc nào cũng có người lo và có hạn.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Hội thoại đang chờ trả lời | 2 hội thoại | 2 hội thoại |
| Người giữ hội thoại của chị Hương | Chủ shop (dev) | Chủ shop (dev) |
| Bản nháp khi mở lại | Còn nguyên | Còn nguyên |
| Tin nhắn shop đã gửi cho chị Hương | 0 tin | 0 tin |
| Việc ghi đủ trên phiếu | 1 việc | 1 việc |
| Kết quả của phiếu | Việc nào cũng có người lo và có hạn | Việc nào cũng có người lo và có hạn |

## Thử làm sai: giao việc mà quên ghi hạn

Trên phiếu, xóa ô **Hạn** của chị Hương.

![Việc trả lời chị Hương chưa có hạn, phiếu báo Thiếu hạn](evidence/20270102T090337Z-chinh/07-thieu-han.png)

**Điều đúng phải xảy ra:** Phiếu báo **Thiếu hạn** và nhắc còn việc chưa đủ. Việc không có hạn thường là việc bị quên. Gõ lại `16 giờ 30 hôm nay` để sửa.

## Đến lượt bạn (7 phút)

Bấm **Hộp thư** để quay lại. Làm lại cho **Anh Khoa - sỉ HN**, người đang chờ bảng giá sỉ cho 20 bộ. Giao hội thoại cho mình, ghi chú việc với hạn **17 giờ hôm nay** (hoặc một giờ còn kịp trong ngày), soạn nháp một câu báo lúc nào sẽ gửi bảng giá. Đừng tự bịa giá sỉ. Điền đủ 6 ô ở dòng 3 của phiếu; cột **Thông tin lấy từ đâu** ghi `Tin nhắn của khách`. Đoán trước: tab **Của tôi** có mấy hội thoại, phiếu có mấy việc đủ?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Tab **Của tôi** có **2 hội thoại**, phiếu có **2 việc đủ**. Lời nháp ví dụ: “Dạ anh Khoa, em gửi bảng giá sỉ cho 20 bộ trước 17 giờ hôm nay ạ.” Không có con số giá nào vì shop chưa chốt giá sỉ.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu việc. Cuối mỗi ngày mở tab **Chờ trả lời** và phiếu này, việc nào chưa xong thì gọi đúng tên người lo.

## Khi nào được nói “tôi làm được”

- Việc có đủ: trả lời gì, ai lo, hạn lúc nào.
- Bản nháp chỉ nói điều bạn có căn cứ, chưa chắc thì nói sẽ kiểm lại.
- Không có tin nào bị gửi đi.

## Cần nhớ

- Ở bản này, phần mềm chưa nhắc khi tới hạn. Hạn nằm trong ghi chú và trên phiếu, bạn phải tự mở ra xem.
- Đóng trang là bản nháp mất. Nếu chưa gửi ngay, chép lời nháp vào **Ghi chú nội bộ** hoặc vào phiếu để giữ lại.

---

[← Bài trước: Khách nào đang muốn mua gì?](../../B2-khach-hang/C02-khach-can-gi/README.md) · [Mục lục](../../README.md) · [Bài sau →: Chăm đúng khách, đúng thời điểm](../../B2-khach-hang/C04-cham-dung-khach/README.md)

<sub>V3.B2.C03 · chạy trên Open Cake bản [d0a34f13](https://github.com/hoanganh8389/open-cake/tree/d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
