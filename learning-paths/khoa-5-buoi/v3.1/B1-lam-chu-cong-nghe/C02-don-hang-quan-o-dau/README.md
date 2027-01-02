<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ công nghệ › Bài 2

# Đơn hàng của tôi được quản ở đâu?

Khách gọi: “Hôm nay chị mua ở shop, em xem lại giúp chị hết bao nhiêu?”. Cuốn sổ thì nhân viên cầm về, ảnh chụp màn hình thì trôi mất trong nhóm chat. Đơn hàng của mình mà mình phải đi hỏi người khác.

**15 phút · Làm trên phần mềm thử**

## Sau bài này

**“Tôi tự tìm lại được một đơn đã bán.”**

Bạn ghi lại được số đơn 300.000đ của Khách Mẫu 01, biết khách mua 2 Sản phẩm A, trả tiền mặt, mua ở quầy Q1.

## Chuẩn bị

- Mở bản thử Open Kiot. Góc trên, ô **Quầy** chọn **Quầy 1 (Q1)**.
- Người phụ trách lớp đã nạp sẵn **4 đơn mẫu** trong ngày. Bài này chỉ xem, bạn chưa phải bán gì.
- Chuẩn bị giấy để ghi một số đơn, dạng `HD-` kèm năm và số thứ tự.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).

## Làm theo từng bước

### 1. Mở chỗ cất đơn hàng

Trên thanh đầu trang, bấm **Tổng quan**, chọn **Đơn hàng**. Ô **Kỳ** để **Hôm nay**.

![Màn Đơn hàng của Quầy 1: bốn đơn trong ngày, tổng cộng 700.000 đồng](evidence/20270102T140436Z-chinh/01-start.png)

**Bạn sẽ thấy:** Có 4 đơn. Dòng **Tổng cộng** ghi 700.000. Mỗi dòng là một lần bán: khách nào, trả bằng gì, bao nhiêu tiền, lúc mấy giờ.

**Nếu chưa đúng:** Không có đơn nào thì đổi **Kỳ** sang **Cả tháng này**. Vẫn trống thì báo người phụ trách lớp nạp đơn mẫu.

### 2. Tìm đơn bằng số điện thoại

Ngay dưới tên cột **SĐT** có một ô nhỏ. Gõ đủ `0900000001` vào đó. Ô này hẹp nên chữ số đầu có thể bị khuất; muốn chắc, nhìn số đầy đủ ở cột SĐT bên dưới.

![Gõ số điện thoại 0900000001 vào ô lọc: còn hai đơn của Khách Mẫu 01](evidence/20270102T140436Z-chinh/02-tim-don.png)

**Bạn sẽ thấy:** Danh sách còn 2 đơn, đều của **Khách Mẫu 01**. Khách không nhớ số đơn cũng không sao, chỉ cần số điện thoại đã cho lúc mua.

### 3. Mở đơn và trả lời khách

Bấm vào **Mã đơn** của đơn 300.000. Đọc rồi ghi số đơn ra giấy. Xem xong bấm **Đóng**.

![Chi tiết đơn: Khách Mẫu 01 mua 2 Sản phẩm A, tổng 300.000, trả tiền mặt](evidence/20270102T140436Z-chinh/03-result.png)

**Bạn sẽ thấy:** Khách mua 2 cái Sản phẩm A, mỗi cái 150.000, **Tổng** 300.000, trả **Tiền mặt**. Có cả giờ bán và người bán.

### 4. Xem khách này đã mua những gì

Bấm **Tổng quan**, chọn **Khách hàng**. Ở ô **Tìm khách** gõ `0900000001`, rồi bấm vào tên khách.

![Lịch sử của Khách Mẫu 01: hai đơn, tổng chi 500.000 đồng](evidence/20270102T140436Z-chinh/04-khach.png)

**Bạn sẽ thấy:** **Lịch sử đơn hàng** có 2 đơn, **Tổng chi** 500.000. Hai đơn vừa lọc và lịch sử này là cùng một dữ liệu, xem từ hai phía.

### 5. Xem đơn được bán ở quầy nào

Bấm **Tổng quan**, chọn **Ca bán**, bấm dòng **Ca đã chốt của quầy này**, rồi bấm **Xem**.

![Ca đã chốt của quầy Q1: bốn đơn, doanh thu 700.000 đồng](evidence/20270102T140436Z-chinh/05-check.png)

**Bạn sẽ thấy:** Biên bản ghi quầy **Q1**, **Số đơn** 4, **Doanh thu** 700.000, đúng bằng tổng 4 đơn ở bước 1. Cửa hàng có nhiều quầy thì mỗi quầy một danh sách, chọn quầy ở góc trên.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số đơn trong ngày ở quầy Q1 | 4 đơn | 4 đơn |
| Tổng tiền 4 đơn | 700.000đ | 700.000đ |
| Số đơn của Khách Mẫu 01 | 2 đơn | 2 đơn |
| Tên khách trên đơn vừa mở | Khách Mẫu 01 | Khách Mẫu 01 |
| Số Sản phẩm A trên đơn | 2 cái | 2 cái |
| Tiền của đơn vừa mở | 300.000đ | 300.000đ |
| Khách Mẫu 01 đã mua hết | 500.000đ | 500.000đ |
| Quầy bán | Q1 | Q1 |
| Doanh thu của ca đã chốt | 700.000đ | 700.000đ |

## Thử làm sai: chọn nhầm ngày rồi tưởng mất đơn

Đóng hộp đang mở, bấm **Tổng quan**, chọn **Đơn hàng**. Ô dưới cột **SĐT** còn số cũ thì bấm **Bỏ lọc, sắp xếp**. Rồi đổi ô **Kỳ** sang **Hôm qua**.

![Chọn nhầm kỳ Hôm qua: danh sách không có đơn nào](evidence/20270102T140436Z-chinh/06-sai-ngay.png)

**Điều đúng phải xảy ra:** Hai ô ngày lùi lại một ngày và màn hình ghi “Không có đơn nào trong khoảng lọc.” Đơn không mất, bạn đang nhìn sai ngày. Chọn lại **Hôm nay** thì đủ 4 đơn. Trước khi lo mất đơn, hãy xem lại **Kỳ** và **Quầy**.

## Đến lượt bạn (7 phút)

Khách có số `0900000002` gọi hỏi đơn của mình. Tự tìm rồi trả lời: khách tên gì, mua gì, hết bao nhiêu, trả bằng cách nào?

Sau đó tìm đơn **50.000đ**. Bạn có gọi lại được cho người mua đơn này không, vì sao?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

Khách Mẫu 02 mua 1 Sản phẩm A, hết 150.000đ, trả chuyển khoản.

Đơn 50.000đ là 1 Túi đựng mẫu B, ghi **Khách lẻ** và không có số điện thoại, nên không biết gọi cho ai. Muốn tìm lại được khách thì phải xin phép lưu số ngay lúc bán.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Số đơn 300.000đ vừa ghi và ảnh chi tiết đơn. Bài cuối buổi này dùng lại khi bạn lần theo đường đi của một đơn hàng.

## Khi nào được nói “tôi làm được”

- Bạn tìm ra đơn bằng số điện thoại, không cần ai chỉ.
- Bạn nói được khách mua gì, hết bao nhiêu, trả bằng gì và mua ở quầy nào.
- Bạn biết kiểm **Kỳ** và **Quầy** khi không thấy đơn.

## Cần nhớ

- Lịch sử mua hàng có số điện thoại của khách. Chỉ người cần dùng mới nên được xem.
- Đây là đơn mẫu, khách không có thật.

---

[← Bài trước: Khách hàng của tôi được lưu ở đâu?](../../B1-lam-chu-cong-nghe/C01-khach-hang-luu-o-dau/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tiền và số liệu của tôi được quản ở đâu?](../../B1-lam-chu-cong-nghe/C03-tien-va-so-lieu-o-dau/README.md)

<sub>V3.1.B1.C02 · chạy trên Open Kiot bản [60d4842c](https://github.com/hoanganh8389/open-kiot/tree/60d4842cf72cab2302deb26784cb4e38c6c237d5) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
