<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Tăng sức mạnh tài chính › Bài 3

# Thu hồi tiền của mình trước khi tìm vốn mới

Kho sắp hết hàng, bạn cần thêm tiền và đang nhẩm xem vay ai. Khoan đã: trong sổ còn ba khách nợ bạn 9 triệu. Có khoản quá hẹn cả tháng, có khoản chưa tới ngày, và bạn cứ ngại mở lời. Bài này giúp bạn biết nên nhắc ai trước, nhắc bao nhiêu, và nói sao cho dễ nghe.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết nên thu khoản nào trước, và nhắc khách thế nào.”**

Bạn có danh sách ba khách nợ đã xếp việc cần làm, kế hoạch thu 4.000.000đ trong 9.000.000đ, một câu nhắc lịch sự, và cột riêng ghi tiền đã nhận thật.

## Chuẩn bị

- Mở bản thử Open Kế Toán, đăng nhập bằng thông tin lớp học mà người phụ trách lớp đưa cho bạn: **đơn vị**, **email** và **mật khẩu**.
- Bài này dùng thêm hai khách mẫu do người phụ trách lớp nạp sẵn, thuộc cửa hàng thứ hai của An Việt. **Không cần chọn chi nhánh**: bài xem sổ nợ chung của cả hai cửa hàng.
- Mở phiếu bằng Excel hoặc Google Trang tính, để sẵn bên cạnh. Số từ phần mềm sang phiếu là bạn tự gõ tay.
- Cứ coi như hôm nay là **01/02/2027**. Kế hoạch thu tiền nằm trên phiếu, không có tin nhắn nào được gửi đi.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Mở sổ nợ, chỉ xem khách nợ mình

Ở trang **Tổng quan**, khung **Hôm nay** bên phải, bấm dòng **Khoản phải thu quá hạn**. Trang **Khoản công nợ và đối trừ** mở ra. Ở ô **Bên**, chọn **Ghi Nợ**. Chỉ xem, đừng bấm **Tự đối trừ (cũ trước)**.

![Khoản công nợ bên Ghi Nợ: Khách mẫu Bình 6.000.000, Khách mẫu Lan 1.000.000, Khách mẫu Hoa 2.000.000](evidence/20270102T142017Z-chinh/01-start.png)

**Bạn sẽ thấy:** Còn ba dòng: **Khách mẫu Bình** 6.000.000, **Khách mẫu Lan** 1.000.000, **Khách mẫu Hoa** 2.000.000. Dòng **Còn lại bên Nợ** ghi 9.000.000. Cột **Quá hạn (ngày)** tính theo ngày bạn mở máy nên có thể khác ảnh.

**Nếu chưa đúng:** Chưa chọn **Ghi Nợ** thì số quá hạn màu đỏ cộng nhầm cả 20.000.000 vốn chủ góp, đừng chép số đó. Chỉ thấy một khách thì báo người phụ trách lớp nạp thêm hai khách mẫu.

### 2. Chép sang phiếu: ai nợ, bao nhiêu, hẹn ngày nào

Sang phiếu, gõ ba dòng. Tên `Bình`, còn nợ `6000000`, hạn `01/01/2027`. Tên `Lan`, còn nợ `1000000`, hạn `15/01/2027`. Tên `Hoa`, còn nợ `2000000`, hạn `15/02/2027`.

Hạn trả nằm ở cột đầu tiên của phần mềm, **Hạn TT**.

![Chép tên, số nợ và hạn trả của ba khách sang phiếu, tổng nợ ra 9.000.000](evidence/20270102T142017Z-chinh/02-chep-so.png)

**Bạn sẽ thấy:** **Khách còn nợ mình** ở bảng dưới tự ra 9.000.000, đúng bằng phần mềm. Cột **Việc cần làm** còn ghi **Chưa điền đủ**.

### 3. Xếp khoản nào thu trước

Hôm nay là 01/02/2027, nên Bình và Lan **Đã đến hạn** gõ `có`, Hoa gõ `không`. Cột **Đang cãi nhau** gõ `không` cho cả ba.

Cột **Dự định thu**: Bình `3000000` (bạn đoán tháng này họ xoay được một nửa), Lan `1000000`, Hoa `2000000`.

![Việc cần làm: Bình thu trước, Lan thu tiếp, Hoa chờ tới hẹn](evidence/20270102T142017Z-chinh/03-xep-viec.png)

**Bạn sẽ thấy:** **Việc cần làm**: Bình **Thu trước**, Lan **Thu tiếp**, Hoa **Chờ tới hẹn**. Ô **Tính vào kế hoạch** của Hoa là 0, vì chưa tới hẹn thì bạn chưa thể trông vào số tiền đó.

### 4. Xem tiền đổi chỗ thế nào

Gõ **Tiền mặt** `13000000` và **Hàng trong kho** `4000000` ở cột **Hôm nay**. Hai số này lấy từ phiếu của [bài trước](../C02-dong-tien-va-von-o-dau/README.md).

![Nếu thu đúng kế hoạch: tiền mặt 17.000.000, khách còn nợ 5.000.000, cộng ba chỗ vẫn 26.000.000](evidence/20270102T142017Z-chinh/04-result.png)

**Bạn sẽ thấy:** Cột **Theo kế hoạch**: tiền lên 17.000.000, khách còn nợ 5.000.000. **Cộng ba chỗ** vẫn 26.000.000 và **Tăng thêm** là 0. Bài trước cộng ra 23.000.000; ở đây nhiều hơn 3.000.000 vì có thêm nợ của Lan và Hoa ở cửa hàng thứ hai. Bạn có thêm tiền để nhập hàng, nhưng không lãi thêm và vốn của bạn cũng không tăng.

### 5. Soạn câu nhắc dễ nghe

Gõ **Nhắc khách nào** `Bình` (đúng tên ở bảng trên), **Gọi là** `anh`, **Số hoá đơn** `BH0001`, **Số tiền nhắc** `3 triệu`, **Hẹn trả** `thứ Sáu này`.

![Câu nhắc lịch sự đủ tên khách, số hoá đơn, số tiền và ngày hẹn](evidence/20270102T142017Z-chinh/05-cau-nhac.png)

**Bạn sẽ thấy:** Câu nhắc hiện ở hàng cuối phiếu, đủ tên, số hoá đơn, số tiền và ngày hẹn. Đọc to một lần, thấy gượng thì sửa lại theo cách bạn vẫn nói với khách.

### 6. Khách trả thật mới ghi vào cột đã nhận

Giả sử thứ Sáu anh Bình mới đưa 1 triệu. Ở dòng Bình, gõ **Đã nhận thật** `1000000`.

![Đã nhận thật 1.000.000: tiền mặt 14.000.000, khách còn nợ 8.000.000, khác với cột kế hoạch](evidence/20270102T142017Z-chinh/06-check.png)

**Bạn sẽ thấy:** Cột **Thật sự đã có**: tiền mặt 14.000.000, khách còn nợ 8.000.000. Cột kế hoạch vẫn là 17.000.000. Khi quyết định nhập hàng, nhìn cột thật, đừng nhìn cột kế hoạch.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Ba khách đang nợ | 9.000.000đ | 9.000.000đ |
| Khách mẫu Bình còn nợ | 6.000.000đ | 6.000.000đ |
| Hạn trả của Khách mẫu Bình | 01/01/2027 | 01/01/2027 |
| Việc cần làm với Bình | Thu trước | Thu trước |
| Việc cần làm với Hoa | Chờ tới hẹn | Chờ tới hẹn |
| Số tiền trong kế hoạch thu | 4.000.000đ | 4.000.000đ |
| Tiền mặt nếu thu đúng kế hoạch | 17.000.000đ | 17.000.000đ |
| Khách còn nợ nếu thu đúng kế hoạch | 5.000.000đ | 5.000.000đ |
| Tăng thêm khi thu nợ | 0đ | 0đ |
| Tiền mặt thật sự đã có | 14.000.000đ | 14.000.000đ |
| Khách còn nợ thật sự | 8.000.000đ | 8.000.000đ |

## Thử làm sai: trông vào khoản đang cãi nhau

Khách mẫu Bình bảo có vài cái hàng bị lỗi và chưa chịu trả. Ở dòng Bình, đổi **Đang cãi nhau** thành `có`.

![Khoản của Bình đang cãi nhau: việc cần làm là gỡ vướng trước, Lan lên thu trước, tiền theo kế hoạch còn 14.000.000](evidence/20270102T142017Z-chinh/07-cai-nhau.png)

**Điều đúng phải xảy ra:** **Việc cần làm** đổi thành **Gỡ vướng trước**, phần của Bình trong kế hoạch về 0 và tiền mặt theo kế hoạch tụt từ 17.000.000 còn 14.000.000. Lan lên **Thu trước**, vì giờ đó là khoản lớn nhất thu được. Câu nhắc anh Bình cũng biến mất, thay bằng lời nhắc gỡ vướng. Nhắc tiền lúc này chỉ làm khách bực thêm: xem lại hàng với họ trước đã. Gõ lại `không` để sửa.

## Đến lượt bạn (7 phút)

Một cửa hàng khác (số mẫu), hôm nay là 10/03/2027. Tiền mặt 9.000.000đ, hàng 6.000.000đ. Ba khách nợ: Mai 2.000.000đ hạn 01/03, không vướng gì, dự định thu đủ. Nam 5.000.000đ hạn 05/03, không vướng gì, dự định thu 3.000.000đ. Tú 4.000.000đ hạn 28/02, đang cãi nhau về hàng thiếu, dự định thu 4.000.000đ. Đoán trước, rồi điền vào một bản sao của phiếu: (1) nhắc ai trước; (2) thu đúng kế hoạch thì có bao nhiêu tiền, khách còn nợ bao nhiêu; (3) bạn định nhập lô hàng 15.000.000đ, có nên đặt ngay hôm nay không?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) Nam trước, rồi Mai; Tú thì gỡ vướng trước. (2) Kế hoạch thu 5.000.000đ: tiền mặt 14.000.000đ, khách còn nợ 6.000.000đ, cộng ba chỗ vẫn 26.000.000đ. (3) Không. Hôm nay bạn mới có 9.000.000đ thật, và kể cả thu đúng kế hoạch cũng chỉ được 14.000.000đ.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu kế hoạch thu tiền và câu nhắc. Mỗi tuần mở lại một lần: khách trả thì ghi cột đã nhận, tới hẹn thêm ai thì đổi `không` thành `có`.

## Khi nào được nói “tôi làm được”

- Ba khoản nợ đều đọc từ phần mềm, tổng đúng 9.000.000đ.
- Bạn nói được vì sao nhắc Bình trước và chưa đòi Hoa.
- Bạn chỉ ra được tiền đã nhận khác tiền dự định thu ở chỗ nào, và vì sao thu nợ không phải là lãi.
- Câu nhắc có tên, số hoá đơn, số tiền, ngày hẹn, không có lời đe doạ.

## Cần nhớ

- Gõ tiền vào phiếu không làm sổ thay đổi. Khi khách trả thật, hãy lập phiếu thu trong phần mềm thì sổ nợ mới giảm.
- Đừng gửi câu nhắc mẫu cho ai: ba khách trong bài không có thật. Với khách thật, xem lại hoá đơn và số nợ trước khi nhắn.
- Nhắc riêng với người nợ, đừng đăng lên mạng hay nhắn cho người nhà của họ.

---

[← Bài trước: Dòng tiền và vốn của tôi đang nằm ở đâu?](../../B5-tai-chinh/C02-dong-tien-va-von-o-dau/README.md) · [Mục lục](../../README.md) · [Bài sau →: Làm thế nào để cùng số vốn quay vòng hiệu quả hơn?](../../B5-tai-chinh/C04-quay-vong-von/README.md)

<sub>V3.1.B5.C03 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
