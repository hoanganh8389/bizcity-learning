<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Tăng trưởng và nhân bản › Bài 3

# Tạo lý do để khách mua lần tiếp theo

“Mua nhiều thì được gì?” Khách hỏi câu đó mà mỗi nhân viên trả lời một kiểu thì khách mất tin. Bài này đặt một luật tích điểm đủ rõ để ai tính cũng ra cùng một số.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi biết xây quyền lợi khách có thể kiểm.”**

Bạn có một luật tích điểm chạy trên phần mềm, cùng sổ điểm trên phiếu để tự kiểm: mua 300.000đ được 3 điểm, trả lại 150.000đ thì theo luật còn 1 điểm.

## Chuẩn bị

- Mở bản thử Open Kiot, đăng nhập bằng **tài khoản chủ** người dẫn lớp đưa.
- Khách mẫu không có thật: **Khách mẫu Hoa**, số điện thoại `0900000001`.
- Luật của bài: cứ đủ 100.000đ được 1 điểm, phần lẻ bỏ đi. Khách trả hàng thì tính lại điểm trên số tiền còn lại.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Bật tích điểm trên phần mềm

Trên thanh đầu trang, bấm **Thiết lập**, chọn **Cài đặt**, rồi bấm **Tích điểm**. Ô **Tích điểm khi bán ở quầy** phải có dấu chọn, rồi bấm **Lưu cài đặt và hạng**. Bấm **Lập chương trình điểm**, gõ mã `DIEM100`, tên `100.000đ được 1 điểm`, **Cứ đủ bao nhiêu tiền** `100000`, rồi bấm **Lưu**.

![Hộp lập chương trình điểm: cứ đủ 100.000 đồng được 1 điểm](evidence/20270102T091634Z-chinh/01-start.png)

**Bạn sẽ thấy:** Màn hình báo **Đã lưu chương trình DIEM100**. Bảng chương trình ghi **Đang chạy**.

### 2. Bán đơn 300.000đ cho một khách

Vào **Bán hàng**, mở ca với `500000`. Bấm **+ Thêm khách**, gõ số điện thoại và tên khách mẫu, bấm **Lưu khách**. Thêm 2 cái `SP-A`, nhấn **F7**, **Khách đưa** `300000`, bấm **Xác nhận (Enter)**.

![Màn bán hàng ghi Khách mẫu Hoa có 0 điểm, đơn này cộng 3](evidence/20270102T091634Z-chinh/02-don-hang.png)

**Bạn sẽ thấy:** Trước khi thu tiền, khối **Khách hàng** ghi **đơn này +3**. Chốt xong, chép số đơn bắt đầu bằng `HD-` rồi bấm **Bán đơn mới (Enter)**.

### 3. Xem điểm trong hồ sơ khách

Bấm **Tổng quan**, chọn **Khách hàng**, rồi bấm vào **Khách mẫu Hoa**. Nhấn **F5** để tải lại trang và bấm vào khách lần nữa.

![Hồ sơ Khách mẫu Hoa: điểm hiện có là 3](evidence/20270102T091634Z-chinh/03-ho-so.png)

**Bạn sẽ thấy:** **Điểm hiện có** là 3. Tải lại bao nhiêu lần vẫn là 3.

### 4. Khách trả lại một món

Ở dòng đơn của khách, bấm **Hoàn hàng**. Ô **Hoàn lần này** gõ `1`, **Lý do** gõ `khách đổi ý`, bấm **Xác nhận hoàn**. Đóng hộp, bấm **Tổng quan**, chọn **Khách hàng**, rồi bấm lại **Khách mẫu Hoa**.

![Hồ sơ khách sau khi trả một món: phần mềm ghi còn 2 điểm](evidence/20270102T091634Z-chinh/04-sau-tra.png)

**Bạn sẽ thấy:** Trả khách 150.000đ. Phần mềm ghi khách còn **2** điểm. Nhớ số này để bước cuối so lại.

### 5. Tự tính lại theo luật của mình

Mở phiếu, điền luật: `100000`, `có`, `10`, `1 túi đựng`. Dòng 8 ghi số đơn, `bán`, `300000`. Dòng 9 ghi lại đúng số đơn đó, `trả`, `150000`.

![Sổ điểm trên phiếu: bán được 3 điểm, trả hàng trừ 2, khách còn 1 điểm](evidence/20270102T091634Z-chinh/05-check.png)

**Bạn sẽ thấy:** Bán được 3 điểm. Trả xong, đơn còn 150.000đ, chỉ đủ 1 điểm, nên trừ 2. **Điểm khách đang có** là 1.

**Nếu chưa đúng:** Phiếu báo **Trả quá tiền đơn** nghĩa là số đơn ở hai dòng chưa giống nhau.

### 6. So phiếu với phần mềm

Gõ `2` vào ô **Điểm phần mềm đang ghi**.

![Phần mềm ghi 2 điểm, luật trên phiếu còn 1 điểm, chênh 1](evidence/20270102T091634Z-chinh/06-result.png)

**Bạn sẽ thấy:** Phiếu báo chênh 1 điểm. Phần mềm chia 3 điểm theo phần tiền trả rồi bỏ số lẻ, nên chỉ trừ 1. Luật của bạn thì tính lại trên tiền còn lại. Chủ phải chọn một cách rồi nói rõ với khách.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Tổng đơn trên phần mềm | 300.000đ | 300.000đ |
| Phần mềm: điểm sau khi bán | 3 điểm | 3 điểm |
| Phần mềm: tiền trả khách | 150.000đ | 150.000đ |
| Phần mềm: điểm sau khi trả hàng | 2 điểm | 2 điểm |
| Luật trên phiếu: điểm được cộng | 3 điểm | 3 điểm |
| Luật trên phiếu: điểm của dòng trả | -2 điểm | -2 điểm |
| Luật trên phiếu: điểm còn lại | 1 điểm | 1 điểm |
| Phần mềm chênh so với luật | 1 điểm | 1 điểm |
| Kết quả của phiếu | Sổ điểm dùng được | Sổ điểm dùng được |

## Thử làm sai: ghi một đơn hai lần

Trên phiếu mới, điền lại luật. Dòng 8 ghi đơn 300.000đ. Dòng 9 ghi y hệt: cùng số đơn, `bán`, `300000`.

![Ghi lại cùng số đơn lần hai: dòng thứ hai 0 điểm và báo Đơn này tính rồi](evidence/20270102T091634Z-chinh/07-ghi-hai-lan.png)

**Điều đúng phải xảy ra:** Dòng 9 báo **Đơn này tính rồi** và cộng 0 điểm. Khách vẫn có 3 điểm, không thành 6. Mỗi số đơn chỉ được tính một lần.

## Đến lượt bạn (7 phút)

Ở màn **Bán hàng**, gõ `0900000001` vào ô **Khách hàng** rồi chọn **Khách mẫu Hoa**. Bán một đơn mới gồm 3 cái Sản phẩm A, rồi cho khách trả lại 1 cái. Xóa dòng 8 và 9 trên phiếu để ghi đơn này, và để trống ô **Điểm phần mềm đang ghi** vì hồ sơ còn cộng cả điểm của đơn trước. Đoán trước: đơn được mấy điểm, trả xong đơn còn mấy điểm? Rồi xem phần mềm cộng, trừ mấy điểm.

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Đơn 450.000đ được 4 điểm, 50.000đ lẻ không tính. Trả 150.000đ thì đơn còn 300.000đ, trừ 1 điểm, còn 3 điểm. Lần này phần mềm cũng cộng 4 rồi trừ 1: hồ sơ khách từ 2 điểm lên 6, rồi xuống 5.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu có luật tích điểm và sổ điểm mẫu. In phần luật ra một tờ để ở quầy.

## Khi nào được nói “tôi làm được”

- Luật ghi đủ bốn ý: mua bao nhiêu được 1 điểm, đủ mấy điểm thì có quà, quà gì, khách đã đồng ý.
- Bạn tính tay ra đúng số điểm trước khi nhìn màn hình.
- Bạn giải thích được vì sao phần mềm và phiếu chênh nhau 1 điểm.

## Cần nhớ

- Bài này chưa bật đổi điểm trên phần mềm. Quà trao theo sổ trên phiếu, tới khi bạn chốt được một cách tính chung.
- Trước khi áp dụng thật, hãy tính quà tốn bao nhiêu và báo trước cho khách nếu đổi luật.
- Chỉ lưu số điện thoại khi khách đồng ý.

---

[← Bài trước: Bán thêm cho mỗi khách thay vì tìm khách mới](../../B4-tang-truong/C02-ban-them/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tôi không ở cửa hàng, nhân viên vẫn làm đúng](../../B4-tang-truong/C04-giao-viec/README.md)

<sub>V3.B4.C03 · chạy trên Open Kiot bản [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
