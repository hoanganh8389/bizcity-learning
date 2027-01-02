<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › CRM: X10 năng lực tiếp cận và chăm sóc khách hàng › Bài 4

# Chăm đúng khách, đúng lúc để họ quay lại

Chị khách mua áo hôm qua nhận được tin “Lâu rồi không gặp chị, ghé shop nhé!”. Còn cô khách quen hai tháng chưa quay lại thì chẳng ai nhắc tới. Cùng một câu gửi cho tất cả, người vừa mua thấy phiền, người cần hỏi thăm lại bị quên.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi chọn được đúng khách để hỏi thăm hoặc mời quay lại, và không nhắn người đã từ chối.”**

Bạn có một lời hỏi thăm đang chờ duyệt cho khách vừa mua, và một danh sách chờ gồm 2 khách cũ kèm ngày định nhắn.

## Chuẩn bị

- Mở **Open Cake** bản thử, bấm **Danh bạ** (tấm thẻ). Cột **Mua lần cuối** có ngày hôm nay ở dòng **Anh Bình** và **Cô Chi** là đúng. Chưa có thì nhờ người phụ trách lớp nạp đơn mẫu.
- Đơn trên bản thử đều vừa giao hôm nay, nên phần khách vừa mua làm trên phần mềm. Phần khách lâu chưa mua làm trên phiếu, với 5 khách trong một cuốn sổ giả.
- Bài này chỉ soạn, không gửi. Trong ô soạn tin, **Enter là gửi**, nên đừng bấm Enter và đừng bấm nút **Gửi**.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Lọc khách vừa mua

Ở **Danh bạ**, bấm ô **Lần mua cuối: tất cả** và chọn thử **30 ngày chưa mua lại**. Danh sách trống, vì đơn nào ở đây cũng mới hôm nay.

Bấm lại ô đó, chọn **Chọn khoảng ngày…**. Cả hai ô **Từ** và **đến** đều chọn ngày hôm nay.

![Danh bạ lọc theo lần mua cuối từ hôm nay: còn Anh Bình và Cô Chi](evidence/20270102T140235Z-chinh/01-vua-mua.png)

**Bạn sẽ thấy:** Còn **2 liên hệ**: Anh Bình và Cô Chi. Đây là hai người vừa mua.

**Nếu chưa đúng:** Vẫn trống thì nhìn ô **đến**: phần mềm còn giữ ngày của lần lọc trước, đổi nó thành hôm nay.

### 2. Bỏ người đã từ chối

Giữ nguyên ngày, bấm thêm **Bỏ khách từ chối nhận tin** ở hàng trên.

![Bật thêm Bỏ khách từ chối nhận tin, danh bạ còn một mình Cô Chi](evidence/20270102T140235Z-chinh/02-bo-tu-choi.png)

**Bạn sẽ thấy:** Còn **1 liên hệ** là Cô Chi. Anh Bình cũng vừa mua, nhưng anh đã nói đừng nhắn quảng cáo, nên mình để anh yên.

**Nếu chưa đúng:** Vẫn thấy Anh Bình thì nút lọc chưa chuyển màu xanh, bấm lại một lần.

### 3. Viết sẵn lời hỏi thăm

Bấm **Cài đặt** (bánh răng), kéo xuống mục **Danh mục nhỏ**, bấm ô **Tin nhắn nhanh**, rồi bấm **Thêm**.

- **Tên**: `Hỏi thăm khách vừa mua`
- **Nội dung**: `Chào {ten_khach}, cảm ơn bạn đã mua ở shop. Đồ mặc có vừa ý không? Cần đổi size thì nhắn shop nhé.`

Gõ nguyên chữ `{ten_khach}` kể cả hai dấu ngoặc. Bấm **Lưu**.

![Lời hỏi thăm khách vừa mua đã lưu trong Tin nhắn nhanh](evidence/20270102T140235Z-chinh/03-loi-nhan.png)

**Bạn sẽ thấy:** Danh sách có dòng **Hỏi thăm khách vừa mua**. Lời này hỏi chuyện món đã mua, chưa mời mua thêm.

### 4. Chèn cho Cô Chi rồi dừng lại

Bấm **Hộp thư** (bong bóng chat), bấm tin của **Cô Chi**. Bấm nút **tia sét** cạnh ô soạn, rồi bấm **Hỏi thăm khách vừa mua**. Đọc lại một lượt.

![Lời hỏi thăm nằm trong ô soạn của Cô Chi, đã điền đúng tên, chưa gửi](evidence/20270102T140235Z-chinh/04-nhap-co-chi.png)

**Bạn sẽ thấy:** Ô soạn ghi “Chào Cô Chi, cảm ơn bạn đã mua ở shop…”. Tin nằm yên trong ô, chưa gửi. Với khách lớn tuổi, bạn nên sửa “bạn” thành “cô”.

### 5. Chọn khách cũ để mời quay lại

Mở phiếu. Ô **Quá bao nhiêu ngày là lâu?** gõ `30`.

Ở cột **Mời?**, gõ `x` cho **Chị Lan** và **Cô Sáu**. Cột **Ngày định nhắn** của hai người đó gõ `05/01`. Ba dòng còn lại để trống.

![Phiếu khách cũ với mốc 30 ngày: 2 người chờ nhắn, 1 người bị loại, 1 người phải hỏi trước](evidence/20270102T140235Z-chinh/05-result.png)

**Bạn sẽ thấy:** **4 khách** quá mốc 30 ngày, nhưng chỉ **2 người** báo **Chờ nhắn**. Chị Hà bị loại vì đã từ chối. Anh Long phải hỏi trước. Anh Tú mới mua 12 ngày, chưa tới mốc.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Trên phần mềm: khách 30 ngày chưa mua lại | 0 khách | 0 khách |
| Trên phần mềm: khách mua hôm nay | 2 khách | 2 khách |
| Khách mua hôm nay, không từ chối nhận tin | 1 khách | 1 khách |
| Lời hỏi thăm trong ô soạn | Đúng tên Cô Chi | Đúng tên Cô Chi |
| Tin đã gửi cho khách | 0 tin | 0 tin |
| Trên phiếu: khách quá 30 ngày chưa mua | 4 khách | 4 khách |
| Khách trong danh sách chờ nhắn | 2 khách | 2 khách |
| Khách bị loại vì từ chối | 1 khách | 1 khách |
| Khách phải hỏi trước | 1 khách | 1 khách |
| Kết quả của phiếu | Danh sách chờ đã rõ | Danh sách chờ đã rõ |

## Thử làm sai: nhắn chào hàng cho người đã từ chối

Trong **Hộp thư**, bấm vào **Anh Bình**. Nhìn dòng chữ ngay trên ô soạn, rồi thử bấm ô **Tin chào hàng** ở góc phải.

Sang phiếu, gõ thêm `x` cho **Chị Hà**.

![Khung chat của Anh Bình báo khách đã từ chối nhận tin chào hàng, ô Tin chào hàng bị khóa](evidence/20270102T140235Z-chinh/06-khach-tu-choi.png)

**Điều đúng phải xảy ra:** Phần mềm báo **Khách đã từ chối nhận tin chào hàng. Chỉ trả lời điều khách hỏi.** Ô **Tin chào hàng** bị mờ, không tích được. Trên phiếu, dòng Chị Hà báo **Sai: khách đã từ chối**, **Khách bị loại vì từ chối** từ 1 về 0, và kết quả đổi thành **Phải bỏ người đã từ chối**. Xóa dấu `x` đó đi là phiếu trở lại như trước.

## Đến lượt bạn (7 phút)

Shop bạn bán đồ mặc mùa, 30 ngày là quá sớm để gọi là lâu.

1. Trên phiếu, xóa các dấu `x` và ngày. Đổi mốc thành `60`.
2. Chọn lại người mời, ngày nhắn là `08/01`. Đoán trước: mấy khách quá mốc, mấy khách chờ nhắn, mấy khách phải hỏi trước?
3. Trên phần mềm, lưu thêm một lời trong **Tin nhắn nhanh**, tên `Mời khách cũ quay lại`. Viết bằng giọng của bạn, có `{ten_khach}`, có một câu cho khách đường từ chối.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Quá mốc còn **2 khách**: Chị Hà và Cô Sáu. Chị Hà đã từ chối, nên chỉ **1 khách** chờ nhắn là Cô Sáu. **0 khách** phải hỏi trước: Anh Long mới 35 ngày, chưa tới mốc. Kết quả vẫn là **Danh sách chờ đã rõ**.

Lời mời ví dụ: `Chào {ten_khach}, lâu rồi shop chưa gặp bạn. Shop có vài mẫu mới, bạn muốn xem ảnh thì nhắn lại nhé. Không tiện nhận tin thì báo shop, shop sẽ dừng.`

Danh sách **Tin nhắn nhanh** giờ có 2 lời, dùng cho hai lúc khác nhau.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Giữ phiếu danh sách chờ và hai lời nhắn. Đúng ngày định nhắn, mở phiếu, tự đọc lại từng lời rồi mới gửi. Hai tuần sau mở lại, ghi bên cạnh ai đã thật sự mua lại.

## Khi nào được nói “tôi làm được”

- Người vừa mua và người lâu chưa mua nhận hai lời khác nhau.
- Không có người từ chối nào trong danh sách chờ; người chưa hỏi thì hỏi trước.
- Mỗi người trong danh sách chờ có một ngày định nhắn.
- Chưa có tin nào bị gửi đi.

## Cần nhớ

- Phần mềm không tự gửi và không tự nhắc tới ngày. Lời nháp và danh sách chờ đều đợi bạn.
- Máy chủ chặn tin được đánh dấu **Tin chào hàng** tới người đã từ chối. Nếu bạn gõ lời mời mà quên đánh dấu, phần mềm hiểu đó là câu trả lời thường. Phần đó vẫn do bạn giữ.
- **Mua lần cuối** chỉ tính đơn đã giao lập trong Open Cake. Đơn bán ở quầy bằng Open Kiot chưa tự sang đây, nên khách mua ở quầy vẫn phải dò sổ.

---

[← Bài trước: Không bỏ sót tin nhắn, không quên lịch hẹn](../../B2-crm/C03-khong-bo-sot-tin-nhan/README.md) · [Mục lục](../../README.md) · [Bài sau →: Đo năng suất CRM và nhìn thấy cơ hội bán hàng](../../B2-crm/C05-do-nang-suat-crm/README.md)

<sub>V3.1.B2.C04 · chạy trên Open Cake bản [a4ee35f4](https://github.com/hoanganh8389/open-cake/tree/a4ee35f4eaf4c01142bc7c3fccafc042d9769b71) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
