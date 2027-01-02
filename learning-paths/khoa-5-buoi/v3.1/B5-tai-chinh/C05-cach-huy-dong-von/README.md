<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Tăng sức mạnh tài chính › Bài 5

# Tôi có những cách huy động vốn nào?

Mối sỉ báo có lô hàng tốt, bạn còn thiếu 5 triệu. Người quen bảo góp chung, chỗ khác bảo vay đi, nhà cung cấp thì nói lấy hàng trước trả sau cũng được. Cách nào nghe cũng ổn cho tới ngày phải trả. Bài này đặt các cách cạnh nhau để bạn thấy mỗi cách đổi lấy điều gì.

**15 phút · Phiếu mẫu, số liệu giả**

## Sau bài này

**“Tôi biết mỗi cách có thêm vốn làm mình nợ thêm gì, và phải hỏi gì trước khi ký.”**

Bạn có một phiếu so năm cách, hai cách đã chọn để tìm hiểu tiếp, phép thử mỗi tháng có trả nổi không, và danh sách giấy tờ còn thiếu.

## Chuẩn bị

- Mở phiếu bằng Excel hoặc Google Trang tính. Bài này làm hoàn toàn trên phiếu, không cần mở phần mềm.
- Số tiền, lãi và phí trong bài là **số mẫu để tập**, không phải giá ngoài thị trường. Khi làm thật, chép số từ giấy mà nơi cho vay hoặc nhà cung cấp đưa cho bạn.
- Ô nào không thay đổi thì để trống.
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Ghi ba cách mang tiền hoặc hàng từ ngoài vào

Ở bảng đầu, mỗi dòng gõ hai ô.

Dòng **2. Góp thêm**: **Tiền mặt** `5000000`, **Vốn của chủ** `5000000`.

Dòng **3. Trả chậm**: **Hàng trong kho** `5000000`, **Mình nợ người khác** `5000000`.

Dòng **4. Vay tiền**: **Tiền mặt** `5000000`, **Mình nợ người khác** `5000000`.

![Ba cách góp thêm, trả chậm, vay đã điền, cột Kiểm báo Khớp](evidence/20270102T133831Z-chinh/01-start.png)

**Bạn sẽ thấy:** Cột **Kiểm** của ba dòng đều báo **Khớp**. Dòng 1 đã ghi sẵn số 0: lãi giữ lại vốn đang nằm trong cửa hàng, chỉ là bạn không rút ra.

**Nếu chưa đúng:** Báo **Lệch** nghĩa là có thêm tiền hoặc hàng mà chưa ghi nó từ đâu ra. Xem lại cột **Mình nợ người khác** và **Vốn của chủ**.

### 2. Ghi cách thu tiền khách nợ, rồi so

Dòng **5. Thu tiền khách đang nợ**: **Tiền mặt** `5000000`, **Khách nợ mình** `-5000000` (gõ cả dấu trừ). Rồi nhìn dòng **Mấy cách làm số này tăng lên**.

![Ba cách làm tiền mặt tăng, hai cách làm mình nợ thêm, một cách làm vốn của chủ tăng](evidence/20270102T133831Z-chinh/02-thu-no.png)

**Bạn sẽ thấy:** Ba cách làm tiền mặt tăng, nhưng hai cách làm bạn nợ thêm, và chỉ một cách làm vốn của chủ tăng. Thu nợ làm tiền tăng mà vốn không tăng: tiền của bạn đổi chỗ thôi.

### 3. Đọc mỗi cách đổi lấy gì, chọn hai cách

Đọc bảng **Mỗi cách đổi lấy gì**. Gõ `x` vào ô **Chọn** của đúng hai cách bạn muốn tìm hiểu tiếp. Bài mẫu chọn **4. Vay tiền** và **5. Thu tiền khách đang nợ** để tập tính, không phải vì hai cách đó tốt hơn.

![Bảng mỗi cách đổi lấy gì, đã chọn vay tiền và thu tiền khách đang nợ](evidence/20270102T133831Z-chinh/03-chon.png)

**Bạn sẽ thấy:** Mỗi cách đã chọn có sẵn một câu ở cột **Phải hỏi trước**. Chép hai câu đó vào sổ của bạn.

### 4. Thử xem tháng nào cũng trả nổi không

Ở bảng **Nếu vay, thử trả xem sao**, gõ **Số tiền vay** `5000000`, **Trả trong mấy tháng** `5`, **Lãi và phí mỗi tháng** `100000`, **Tiền dư mỗi tháng của cửa hàng** `1500000`.

![Thử trả khoản vay mẫu: mỗi tháng 1.100.000, còn lại 400.000, trả được mỗi tháng](evidence/20270102T133831Z-chinh/04-thu-tra.png)

**Bạn sẽ thấy:** **Mỗi tháng phải trả** 1.100.000đ, **Tổng lãi và phí** 500.000đ, **Còn lại sau khi trả nợ** 400.000đ. Ô cuối ghi **Trả được mỗi tháng**. Tiền dư ở đây là tiền mặt còn lại sau mọi khoản chi, không phải lãi trên sổ: lãi mà khách chưa trả thì không đem trả nợ được.

### 5. Soát hồ sơ trước khi đi hỏi

Ở bảng **Hồ sơ để đi hỏi**, gõ `x` vào thứ bạn đã có. Bài mẫu có ba thứ: bảy số của tháng, danh sách khách nợ, giấy đăng ký kinh doanh.

![Hồ sơ đã có ba thứ, kết luận còn thiếu 2 thứ](evidence/20270102T133831Z-chinh/05-check.png)

**Bạn sẽ thấy:** Kết luận: **Đã chọn 2 cách, còn thiếu 2 thứ**. Hai thứ thiếu là kế hoạch dùng tiền, làm ở bài sau, và bản thoả thuận phải xin về đọc trước khi ký.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số cách làm tiền mặt tăng | 3 cách | 3 cách |
| Số cách làm mình nợ thêm | 2 cách | 2 cách |
| Số cách làm vốn của chủ tăng | 1 cách | 1 cách |
| Mỗi tháng phải trả nếu vay (số mẫu) | 1.100.000đ | 1.100.000đ |
| Tổng lãi và phí (số mẫu) | 500.000đ | 500.000đ |
| Còn lại mỗi tháng sau khi trả nợ | 400.000đ | 400.000đ |
| Trả nổi không | Trả được mỗi tháng | Trả được mỗi tháng |
| Kết luận của phiếu | Đã chọn 2 cách, còn thiếu 2 thứ | Đã chọn 2 cách, còn thiếu 2 thứ |

## Thử làm sai: chỉ tính theo tháng bán chạy

Tháng vắng khách, cửa hàng chỉ dư 800 nghìn. Đổi **Tiền dư mỗi tháng của cửa hàng** thành `800000`.

![Tháng bán chậm chỉ dư 800.000: thiếu 300.000, phiếu ghi Không đủ trả, đừng ký](evidence/20270102T133831Z-chinh/06-thang-e.png)

**Điều đúng phải xảy ra:** **Còn lại sau khi trả nợ** xuống −300.000 và ô cuối ghi **Không đủ trả, đừng ký**. Khoản phải trả không giảm theo doanh số. Hãy thử bằng tháng bán chậm nhất của bạn, rồi mới thử tháng bình thường. Gõ lại `1500000` để sửa.

## Đến lượt bạn (7 phút)

Thử cách pha trộn (số mẫu): vay 3.000.000đ và chủ góp 2.000.000đ cùng lúc. Lưu một bản sao của phiếu rồi làm hai việc. (1) Ở dòng **4. Vay tiền** của bảng đầu, gõ đè: tiền mặt, mình nợ, vốn của chủ mỗi ô bao nhiêu thì cột Kiểm báo Khớp? Ô vốn của chủ ở dòng **Mấy cách làm số này tăng lên** sẽ thành 2, vậy là đúng. (2) Vay 3.000.000đ trả trong 6 tháng, lãi và phí 80.000đ mỗi tháng, cửa hàng dư 500.000đ mỗi tháng: trả nổi không? Kéo ra 10 tháng, lãi và phí mỗi tháng vẫn vậy, thì sao?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) Tiền mặt 5.000.000, mình nợ 3.000.000, vốn của chủ 2.000.000: **Khớp**. (2) Trả trong 6 tháng: mỗi tháng 580.000đ, thiếu 80.000đ, **Không đủ trả**. Kéo ra 10 tháng: mỗi tháng 380.000đ, còn dư 120.000đ, nhưng tổng lãi và phí tăng từ 480.000đ lên 800.000đ. Trả nhẹ hơn mỗi tháng thì tốn hơn về tổng.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu so năm cách, hai câu phải hỏi trước, và danh sách giấy tờ còn thiếu. Bài cuối dùng số phải trả mỗi tháng để lập kế hoạch 30 ngày.

## Khi nào được nói “tôi làm được”

- Bốn dòng bạn tự điền đều báo Khớp.
- Bạn nói được vì sao tiền vay và tiền góp không phải doanh thu, cũng không phải lãi.
- Bạn đã thử trả nợ với cả tháng bán chậm, không chỉ tháng bán chạy.
- Mỗi cách được chọn có ít nhất một câu phải hỏi trước.

## Cần nhớ

- Bài này giúp bạn so sánh và chuẩn bị câu hỏi, không khuyên bạn vay hay nhận góp vốn. Hồ sơ đủ cũng không có nghĩa là sẽ được duyệt.
- Trước khi ký, nhờ người có chuyên môn đọc giúp: cách tính lãi, phí trả trước hạn, phạt trễ hạn, tài sản bảo đảm, quyền của người góp vốn. Phần thuế thì hỏi người làm kế toán.
- Ai bắt đóng tiền trước mới cho vay, hoặc giục ký mà không đưa bản thoả thuận, thì dừng lại.

---

[← Bài trước: Làm thế nào để cùng số vốn quay vòng hiệu quả hơn?](../../B5-tai-chinh/C04-quay-vong-von/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tận dụng nguồn vốn để doanh nghiệp mạnh hơn](../../B5-tai-chinh/C06-tan-dung-nguon-von/README.md)

<sub>V3.1.B5.C05 · phiếu mẫu · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
