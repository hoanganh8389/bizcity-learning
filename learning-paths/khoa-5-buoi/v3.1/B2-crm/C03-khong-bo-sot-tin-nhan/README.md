<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › CRM: X10 năng lực tiếp cận và chăm sóc khách hàng › Bài 3

# Không bỏ sót tin nhắn, không quên lịch hẹn

Khách hỏi “còn size M không shop?”. Hai nhân viên cùng thấy tin, ai cũng tưởng người kia đã trả lời. Đến tối khách mua chỗ khác mất rồi. Làm sao để biết ngay tin nào đang bị bỏ quên?

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết khách nào đang chờ, ai lo và phải xong trước mấy giờ.”**

Bạn có một khách đã có người giữ, một lời nháp chờ duyệt, và phiếu 3 việc báo được việc nào quá hẹn.

## Chuẩn bị

- Mở **Open Cake** bản thử, bấm **Danh bạ** (tấm thẻ). Thấy **5 liên hệ** là đúng. Khác số này thì báo người phụ trách lớp nạp lại khách mẫu.
- Bài này chỉ soạn, không gửi. Trong ô soạn tin, **Enter là gửi**, nên đừng bấm Enter và đừng bấm nút **Gửi**.
- Trên bản thử chỉ có một nhân viên tên **Chủ shop (dev)**. Coi đó là bạn.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Tìm người chờ lâu nhất

Ở cột biểu tượng bên trái, bấm **Hộp thư** (bong bóng chat), rồi bấm **Chờ trả lời**. Bấm vào người trên cùng.

![Mục Chờ trả lời có 5 khách, người chờ lâu nhất là Nguyễn Thu Hương ở trên cùng](evidence/20270102T140431Z-chinh/01-start.png)

**Bạn sẽ thấy:** Có **5 khách** đang chờ, dưới tên ghi đã chờ bao lâu. Trên cùng là **Nguyễn Thu Hương** với tin “Còn size M không shop?”.

### 2. Giao cho một người

Bấm **Chưa ai giữ** ở góc trên khung chat. Trong hộp **Giao hội thoại**, bấm **Chủ shop (dev)**.

![Hộp Giao hội thoại để chọn người lo cho chị Hương](evidence/20270102T140431Z-chinh/02-giao-viec.png)

**Bạn sẽ thấy:** Hộp có tên người đang làm việc như ảnh. Bấm xong, nút đổi thành **Giữ: Chủ shop (dev)**. Từ lúc này, ai mở ra cũng biết đã có người lo.

### 3. Ghi việc và giờ hẹn

Bấm **Ghi chú nội bộ** ngay trên ô soạn, gõ:

`Việc: báo chị Hương còn size M không. Hẹn: trước 16 giờ hôm nay.`

Bấm **Lưu ghi chú**.

![Ghi chú nội bộ màu vàng nêu việc cần làm và giờ hẹn 16 giờ](evidence/20270102T140431Z-chinh/03-ghi-chu.png)

**Bạn sẽ thấy:** Một khung vàng hiện trong khung chat. Chỉ người trong shop thấy, khách không nhận được.

### 4. Soạn nháp rồi dừng lại

Bấm **Trả lời khách**, gõ vào ô soạn:

`Dạ chị Hương ơi, váy hoa giá 390.000đ ạ. Size M em xem kho rồi báo chị trước 16 giờ hôm nay nhé!`

Đừng bấm Enter. Giá lấy từ bình luận cũ của shop. Còn size M thì bạn chưa xem kho, nên chỉ hẹn chứ không hứa còn hàng.

![Lời nháp nằm trong ô soạn, chưa gửi](evidence/20270102T140431Z-chinh/04-ban-nhap.png)

**Bạn sẽ thấy:** Lời nháp nằm trong ô soạn, chưa thành bong bóng bên phải.

### 5. Đóng trang, mở lại để kiểm

Đóng hẳn thẻ Open Cake trên trình duyệt, rồi mở lại. Bấm **Hộp thư**, bấm **Của tôi**, bấm vào chị Hương.

![Mở lại mục Của tôi: lời nháp vẫn trong ô soạn, khung chat chưa có tin mới](evidence/20270102T140431Z-chinh/05-check.png)

**Bạn sẽ thấy:** **Của tôi** có 1 khách. Lời nháp vẫn còn nguyên, và khung chat không có tin nào vừa gửi.

### 6. Dò giờ hẹn trên phiếu

Mở phiếu, gõ 3 dòng, mỗi dòng bốn cột đầu. Giờ hẹn chỉ gõ số giờ:

- `Chị Hương` · `Xem kho size M rồi báo` · `Chủ shop` · `16`
- `Anh Khoa` · `Gửi bảng giá sỉ 20 bộ` · `Chủ shop` · `17`
- `Chị An` · `Trả lời áo len màu be` · `Chủ shop` · `17`

Ô **Bây giờ là mấy giờ?** gõ `15`, nhìn cột **Kiểm**. Rồi đổi thành `17`, như thể đã hai giờ trôi qua.

![Phiếu lúc 17 giờ: việc của chị Hương báo Quá hẹn vì hẹn trước 16 giờ](evidence/20270102T140431Z-chinh/06-result.png)

**Bạn sẽ thấy:** Lúc 15 giờ, chị Hương báo **Sắp tới hẹn**, hai người kia **Còn giờ**. Lúc 17 giờ như trong ảnh: **1 việc quá hẹn** là chị Hương, **2 việc sắp tới hẹn**, và phiếu nhắc **Có việc quá hẹn, làm trước**.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Khách đang chờ trả lời | 5 khách | 5 khách |
| Người giữ hội thoại của chị Hương | Chủ shop (dev) | Chủ shop (dev) |
| Khách trong mục Của tôi | 1 khách | 1 khách |
| Lời nháp sau khi đóng trang và mở lại | Còn nguyên | Còn nguyên |
| Tin đã gửi cho chị Hương | 0 tin | 0 tin |
| Việc ghi đủ trên phiếu | 3 việc | 3 việc |
| Lúc 15 giờ: việc sắp tới hẹn | 1 việc | 1 việc |
| Lúc 17 giờ: việc quá hẹn | 1 việc | 1 việc |
| Lúc 17 giờ: kết quả của phiếu | Có việc quá hẹn, làm trước | Có việc quá hẹn, làm trước |

## Thử làm sai: giao việc mà quên giờ hẹn

Trên phiếu, xóa số `16` ở dòng chị Hương, vẫn để ô giờ là `17`.

![Việc trả lời chị Hương chưa có giờ hẹn, phiếu báo Thiếu giờ hẹn](evidence/20270102T140431Z-chinh/07-thieu-hen.png)

**Điều đúng phải xảy ra:** Dòng chị Hương báo **Thiếu giờ hẹn**, và phiếu nhắc **Còn việc chưa đủ**. Để ý: **Việc ghi đủ** từ 3 còn 2, **Việc quá hẹn** từ 1 tụt về 0, còn **Việc sắp tới hẹn** vẫn là 2. Việc không có giờ hẹn thì không bao giờ báo trễ, nên nó chính là việc dễ bị quên nhất. Gõ lại `16` để sửa.

## Đến lượt bạn (7 phút)

1. Trên phần mềm, tự làm cho **Anh Khoa - sỉ HN**: giao cho mình, ghi chú việc với giờ hẹn 17 giờ, soạn nháp một câu hẹn lúc nào gửi bảng giá sỉ. Shop chưa chốt giá sỉ nên đừng tự nghĩ ra con số.
2. Trên phiếu, chị Hương đã được trả lời: gõ `x` vào cột **Xong chưa?**.
3. Thêm hai khách còn lại. Mở tin của họ trong **Hộp thư** để biết cần làm gì: **Anh Bình** hẹn 17 giờ, **Cô Chi** hẹn 18 giờ.
4. Đổi ô giờ thành `16`. Đoán trước: mục **Của tôi** có mấy khách, phiếu có mấy việc đủ, mấy việc sắp tới hẹn, mấy việc quá hẹn?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Mục **Của tôi** có **2 khách**. Phiếu có **5 việc đủ**, **3 việc sắp tới hẹn** (anh Khoa, chị An, anh Bình), **0 việc quá hẹn**. Chị Hương báo **Xong**, cô Chi báo **Còn giờ**.

Lời nháp ví dụ: “Dạ anh Khoa, em gửi bảng giá sỉ cho 20 bộ trước 17 giờ hôm nay ạ.”

Anh Bình không muốn nhận quảng cáo, nhưng anh đang hỏi áo khoác nên shop vẫn trả lời đúng câu hỏi đó. Cô Chi báo đã nhận áo: một câu cảm ơn là đủ.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Giữ phiếu việc trong ngày. Chọn hai giờ cố định, ví dụ 11 giờ và 16 giờ: mở mục **Chờ trả lời**, mở phiếu, gõ giờ hiện tại và làm việc quá hẹn trước.

## Khi nào được nói “tôi làm được”

- Khách đang chờ nào cũng có tên trên phiếu, có một người lo và một giờ hẹn.
- Lời nháp chỉ nói điều bạn có căn cứ, chưa chắc thì hẹn giờ báo lại.
- Không có tin nào bị gửi đi.
- Bạn nói được vì sao việc thiếu giờ hẹn nguy hiểm hơn việc trễ.

## Cần nhớ

- Phần mềm chưa tự nhắc khi tới giờ. Giờ hẹn nằm trong ghi chú và trên phiếu, bạn phải tự mở ra xem. Hãy đặt thêm chuông điện thoại cho việc gấp.
- Phiếu không tự lấy giờ và không tự nối với phần mềm. Mỗi lần dò, bạn gõ giờ hiện tại.
- Lời nháp được giữ trên đúng máy và trình duyệt bạn đang dùng, tối đa 7 ngày. Sang máy khác sẽ không thấy.

---

[← Bài trước: Tiếp cận nhiều khách hơn mà không phải làm từng việc từ đầu](../../B2-crm/C02-tiep-can-nhieu-khach-hon/README.md) · [Mục lục](../../README.md) · [Bài sau →: Chăm đúng khách, đúng lúc để họ quay lại](../../B2-crm/C04-cham-khach-quay-lai/README.md)

<sub>V3.1.B2.C03 · chạy trên Open Cake bản [a4ee35f4](https://github.com/hoanganh8389/open-cake/tree/a4ee35f4eaf4c01142bc7c3fccafc042d9769b71) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
