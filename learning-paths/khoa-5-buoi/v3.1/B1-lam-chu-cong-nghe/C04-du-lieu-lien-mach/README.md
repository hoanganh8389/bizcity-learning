<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ công nghệ › Bài 4

# Dữ liệu từ CRM đến POS và Kế toán liền mạch thế nào?

Khách nhắn tin hỏi mua, nhân viên chép số điện thoại sang máy bán hàng. Tối đến, chị kế toán lại chép tiền bán vào sổ. Một khách, một đơn, mà gõ đi gõ lại ba lần, gõ sai một số 0 thì cả nhà ngồi tìm.

**15 phút · Phiếu mẫu, số liệu giả**

## Sau bài này

**“Tôi biết dữ liệu của mình đi đường nào và đang phải nhập lại ở đâu.”**

Bạn có bản đồ một trang với 4 đường đi của dữ liệu, chỉ ra 3 chỗ còn chép tay, chỗ tốn thời gian nhất, và cách dò một đơn từ quầy sang sổ.

## Chuẩn bị

- Mở phiếu bằng Excel hoặc Google Trang tính. Bài này làm trên phiếu, không cần mở phần mềm.
- Nhớ ba chỗ: **Open Cake** giữ khách và tin nhắn. **Open Kiot** giữ đơn bán và hàng ở quầy. **Open Kế Toán** giữ chứng từ và sổ tiền.
- Gõ đúng tên phần mềm như trên. Cột **Đi bằng cách nào** chỉ gõ `Chép tay` hoặc `Tự chạy`.
- Ô số chỉ gõ chữ số, viết liền, ví dụ `300000`; không gõ dấu chấm, chữ “phút” hay “đ”. Việc dưới một phút thì ghi 1.
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Từ khách hỏi đến đơn hàng

Khách nhắn tin nên tên và số điện thoại đang nằm ở Open Cake. Muốn bán thì Open Kiot phải có khách này. Ở dòng **Tên, số điện thoại khách hỏi mua**, gõ `Open Cake`, `Open Kiot`, `Chép tay`.

![Dòng khách hỏi mua: từ Open Cake sang Open Kiot, đang chép tay, ô Kiểm báo Đúng](evidence/20270102T144932Z-chinh/01-start.png)

**Bạn sẽ thấy:** Cột **Kiểm** báo **Đúng**. **Chỗ này đang chép tay:** người bán đọc số điện thoại bên Open Cake rồi tự gõ vào Open Kiot. Số điện thoại là thứ giúp bạn nhận ra cùng một khách ở hai nơi.

### 2. Từ đơn hàng đến kho

Bán xong thì kho phải trừ. Đơn và kho ở quầy cùng nằm trong một phần mềm. Dòng **Số hàng đã bán, để trừ kho**, gõ `Open Kiot`, `Open Kiot`, `Tự chạy`.

![Dòng trừ kho: bán và kho cùng nằm trong Open Kiot nên tự chạy](evidence/20270102T144932Z-chinh/02-kho.png)

**Bạn sẽ thấy:** Dòng này **Đúng**. **Chỗ này tự chạy:** đơn chốt xong là kho trừ luôn, không ai phải nhập lại. Bạn sẽ tự tay kiểm việc này ở buổi 3.

### 3. Từ quầy vào sổ, và về lại chỗ chăm khách

Dòng **Tiền bán trong ngày, để ghi sổ**: `Open Kiot`, `Open Kế Toán`, `Chép tay`.

Dòng **Khách đã mua gì, để chăm lại**: `Open Kiot`, `Open Cake`, `Chép tay`.

![Đủ bốn dòng bản đồ đúng, ba chỗ còn chép tay](evidence/20270102T144932Z-chinh/03-so-tien.png)

**Bạn sẽ thấy:** **Số dòng bản đồ đúng** là 4, **Số chỗ còn chép tay** là 3. **Cả hai chỗ vừa điền đều đang chép tay:** bán thêm một đơn ở bản thử Open Kiot, sổ bên Open Kế Toán không tự thay đổi.

### 4. Tìm chỗ nhập lại tốn nhất

Điền số ví dụ vào phần **Chỗ đang nhập lại**: chép khách `8` lần, `2` phút; chép tiền bán `1` lần, `20` phút; ghi lại đơn đã mua `8` lần, `1` phút.

![Cộng 44 phút nhập lại mỗi ngày, chép tiền bán sang Open Kế Toán tốn nhất](evidence/20270102T144932Z-chinh/04-nhap-lai.png)

**Bạn sẽ thấy:** Cộng lại là 44 phút mỗi ngày. **Tốn nhất** không phải việc làm nhiều lần nhất mà là chép tiền bán vào sổ, 20 phút. Nếu chỉ sửa được một chỗ, hãy bắt đầu từ đây.

**Nếu chưa đúng:** Thấy báo **Chỉ gõ chữ số** thì có ô đang lẫn chữ hoặc dấu. Xóa ô đó, gõ lại số, ví dụ `20`.

### 5. Dò lại một đơn đã chép

Còn chép tay thì phải dò. Phần **Dò lại một đơn**, gõ số đơn `HD-2027-0001` và tiền `300000` vào cả hai cột. Đây là số mẫu; ở cửa hàng thật, cột đầu đọc ở Open Kiot, cột sau đọc ở Open Kế Toán.

![Dò lại một đơn: số đơn và tiền khớp, bản đồ đã xong](evidence/20270102T144932Z-chinh/05-result.png)

**Bạn sẽ thấy:** Hai dòng báo **Khớp** và **Kết quả** ghi **Bản đồ đã xong**. Giữ nguyên số đơn khi chép sang sổ thì sau này mới lần ngược lại được.

**Nếu chưa đúng:** Còn báo **Xem lại bản đồ** thì có dòng ở phần trên chưa đúng. Hay gặp nhất là gõ thiếu dấu trong “Open Kế Toán” hoặc “Chép tay”.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số dòng bản đồ đúng | 4 dòng | 4 dòng |
| Số chỗ còn chép tay | 3 chỗ | 3 chỗ |
| Ví dụ: số phút nhập lại mỗi ngày | 44 phút | 44 phút |
| Ví dụ: chép tiền bán sang Open Kế Toán | Tốn nhất | Tốn nhất |
| Dò số đơn | Khớp | Khớp |
| Dò tiền của đơn | Khớp | Khớp |
| Kết quả của phiếu | Bản đồ đã xong | Bản đồ đã xong |

## Thử làm sai: tưởng tiền bán tự vào sổ

Ở dòng **Tiền bán trong ngày, để ghi sổ**, đổi `Chép tay` thành `Tự chạy`.

![Ghi Tự chạy ở dòng tiền bán: phiếu báo bản thử chưa tự chạy](evidence/20270102T144932Z-chinh/06-tuong-tu-chay.png)

**Điều đúng phải xảy ra:** Dòng đó báo **Bản thử chưa tự chạy**. **Số dòng bản đồ đúng** còn 3, **Số chỗ còn chép tay** còn 2, **Kết quả** chuyển thành **Xem lại bản đồ**. Tin nhầm chỗ này thì tiền bán cả ngày không vào sổ mà không ai biết. Gõ lại `Chép tay` để sửa.

## Đến lượt bạn (7 phút)

Hôm sau, đơn `HD-2027-0002` bán 450.000đ nhưng lúc chép sang sổ lại thành 540.000đ. Điền vào phần **Dò lại một đơn**. Đoán trước phiếu báo gì, chênh bao nhiêu, và bạn sửa ở đâu?

Sau đó thay số ví dụ ở phần **Chỗ đang nhập lại** bằng số của cửa hàng bạn, chỉ gõ chữ số. Mỗi ngày bạn mất bao nhiêu phút nhập lại, chỗ nào tốn nhất?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Phiếu báo **Lệch**, chênh −90.000đ, **Kết quả** ghi **Dò lại đơn bị lệch**. Đơn gốc ở Open Kiot là 450.000đ nên sửa bên sổ, không sửa đơn cho khớp sổ.

Số phút là của riêng cửa hàng bạn. Chưa đo bao giờ thì cứ ước lượng hôm nay, mai bấm giờ thật một lần rồi sửa lại.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Bản đồ một trang, ghi ngày lập. Ba chỗ chép tay là danh sách việc để sau này bạn hỏi người làm phần mềm: nối chỗ nào trước, và nối xong thì kiểm ra sao.

## Khi nào được nói “tôi làm được”

- Bốn dòng bản đồ đều báo Đúng.
- Bạn chỉ ra được ba chỗ còn chép tay mà không nhìn phiếu.
- Bạn nói được vì sao phải giữ nguyên số điện thoại và số đơn khi chép.
- Bạn dò được một đơn lệch và biết phải tin số ở đâu.

## Cần nhớ

- Số lần và số phút trong bài là số ví dụ, không phải số đo ở một cửa hàng nào.
- Ai chép dữ liệu khách cũng thấy số điện thoại của khách. Chỉ giao cho người thật sự cần làm việc đó.

---

[← Bài trước: Tiền và số liệu của tôi được quản ở đâu?](../../B1-lam-chu-cong-nghe/C03-tien-va-so-lieu-o-dau/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tôi có thực sự làm chủ công nghệ và dữ liệu?](../../B1-lam-chu-cong-nghe/C05-lam-chu-cong-nghe-va-du-lieu/README.md)

<sub>V3.1.B1.C04 · phiếu mẫu · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
