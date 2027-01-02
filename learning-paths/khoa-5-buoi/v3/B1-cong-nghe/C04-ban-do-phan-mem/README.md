<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ công nghệ › Bài 4

# Tôi có khách, có hàng, có phần mềm của mình

Khách hỏi lại một đơn, bạn mở phần mềm nào? Muốn biết tháng này lãi bao nhiêu, mở cái nào? Bài này vẽ cho bạn một tấm bản đồ một trang để không phải lục từng chỗ.

**15 phút · Phiếu mẫu, số liệu giả**

## Sau bài này

**“Tôi hiểu mỗi phần mềm giúp tôi làm gì.”**

Bạn có một trang ghi rõ: khách ở đâu, đơn ở đâu, sổ tiền ở đâu, và cách kiểm lại khi hỏi AI.

## Chuẩn bị

- Mở phiếu bằng Excel hoặc Google Trang tính. Các ô vàng đang trống, trừ ô **Số trong câu trả lời mẫu của AI** đã ghi sẵn 350.000.
- Ba tên cần nhớ: **Open Cake** giữ khách và cuộc trò chuyện. **Open Kiot** giữ hàng ở quầy và đơn bán. **Open Kế Toán** giữ chứng từ và sổ tiền.
- Gõ đúng tên phần mềm như trên, hoặc chép từ cột **Ba lựa chọn** rồi dán vào ô.
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Tìm chỗ của khách hàng

Dòng 2 hỏi: muốn xem lại cuộc trò chuyện với khách thì mở gì? Ở cột **Mở phần mềm nào**, gõ `Open Cake`.

![Dòng cuộc trò chuyện với khách đã điền Open Cake và báo Đúng chỗ](evidence/20270102T092143Z-chinh/01-start.png)

**Bạn sẽ thấy:** Cột **Kiểm** của dòng 2 báo **Đúng chỗ**. Các dòng chưa điền báo **Xem lại**.

### 2. Tìm chỗ của đơn hàng

Dòng 3 hỏi đơn đã bán hôm nay. Dòng 4 hỏi hàng còn ở quầy. Cả hai gõ `Open Kiot`.

![Hai dòng đơn bán và hàng ở quầy điền Open Kiot, báo Đúng chỗ](evidence/20270102T092143Z-chinh/02-don-hang.png)

**Bạn sẽ thấy:** Dòng 3 và dòng 4 báo **Đúng chỗ**.

### 3. Tìm chỗ của sổ tiền

Dòng 5 hỏi chứng từ thu chi. Dòng 6 hỏi lãi gộp trong tháng. Cả hai gõ `Open Kế Toán`.

![Đủ 5 dòng đúng chỗ sau khi điền Open Kế Toán](evidence/20270102T092143Z-chinh/03-so-tien.png)

**Bạn sẽ thấy:** **Số dòng đúng chỗ** tăng lên 5.

### 4. Nhớ rằng ba bản thử đang tách riêng

Ô **Ba bản thử có tự gửi số cho nhau không?**, gõ `Chưa`.

![Ghi nhận ba bản thử chưa tự gửi số cho nhau](evidence/20270102T092143Z-chinh/04-tach-rieng.png)

**Bạn sẽ thấy:** Dòng này báo **Đúng**. Bán một đơn ở quầy thử không làm sổ kế toán thử thay đổi theo.

### 5. Hỏi AI rồi kiểm lại

Đọc câu hỏi và câu trả lời mẫu trong phiếu: AI nói hôm nay bán được 350.000đ. Ô **Mở đâu để kiểm** gõ `Open Kiot`. Ô **Số thấy trong phần mềm** gõ `350000`. Bài này cho sẵn số, bạn chưa cần mở phần mềm. Ở cửa hàng thật, bạn lấy số này trong Open Kiot.

![Bản đồ hoàn chỉnh: câu trả lời của AI khớp với số trong phần mềm](evidence/20270102T092143Z-chinh/05-result.png)

**Bạn sẽ thấy:** **Kiểm câu trả lời** báo **Khớp** và **Kết quả** báo **Bản đồ đã xong**.

**Nếu chưa đúng:** Nếu báo **Lệch**, tin số trong phần mềm và hỏi lại AI lấy số từ đâu.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số dòng đúng chỗ | 5 dòng | 5 dòng |
| Ba bản thử có tự gửi số cho nhau | Đúng | Đúng |
| Kiểm câu trả lời của AI | Khớp | Khớp |
| Kết quả của phiếu | Bản đồ đã xong | Bản đồ đã xong |

## Thử làm sai: tưởng các phần mềm tự gửi số cho nhau

Đổi ô **Ba bản thử có tự gửi số cho nhau không?** từ `Chưa` thành `Có`.

![Ghi Có ở dòng tự gửi số: phiếu báo sai và chưa cho hoàn thành](evidence/20270102T092143Z-chinh/06-tuong-tu-noi.png)

**Điều đúng phải xảy ra:** Dòng đó báo **Sai, ba bản thử tách riêng** và **Kết quả** chuyển thành **Xem lại các dòng chưa đúng**. Nếu tin là số tự chạy sang, bạn sẽ bỏ sót đơn chưa vào sổ. Gõ lại `Chưa` để sửa.

## Đến lượt bạn (7 phút)

Hôm khác, AI nói cửa hàng bán được 450.000đ. Bạn mở phần mềm thì tổng đơn là 420.000đ. Sửa ô **Số trong câu trả lời mẫu của AI** và ô **Số thấy trong phần mềm**. Đoán trước xem phiếu báo gì, lệch bao nhiêu, và bạn tin con số nào.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Phiếu báo **Lệch**, chênh 30.000đ. Tin 420.000đ trong Open Kiot, vì đó là nơi giữ đơn thật sự đã bán. Ô **Kết quả** ghi **Xem lại các dòng chưa đúng** là bình thường ở đây.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Tấm bản đồ một trang. Dán ở quầy để ai cũng biết cần gì thì mở đâu.

## Khi nào được nói “tôi làm được”

- Cả 5 dòng báo Đúng chỗ.
- Bạn nói được một ví dụ cho mỗi phần mềm mà không nhìn phiếu.
- Bạn biết phải mở phần mềm nào để kiểm lại câu trả lời của AI.

## Cần nhớ

- Câu trả lời của AI trong phiếu là mẫu viết sẵn, không phải số của cửa hàng bạn.
- Không dán tên, số điện thoại thật của khách vào AI khi chưa được phép.

---

[← Bài trước: Tạo sản phẩm đầu tiên của tôi](../../B1-cong-nghe/C03-san-pham-dau-tien/README.md) · [Mục lục](../../README.md) · [Bài sau →: Lấy lại tài sản khi cần](../../B1-cong-nghe/C05-lay-lai-tai-san/README.md)

<sub>V3.B1.C04 · phiếu mẫu · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
