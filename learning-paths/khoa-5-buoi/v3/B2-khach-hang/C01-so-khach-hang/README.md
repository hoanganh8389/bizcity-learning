<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Làm chủ khách hàng › Bài 1

# Có bao nhiêu khách thuộc về doanh nghiệp tôi?

Số điện thoại nằm trong máy nhân viên, khách quen nằm trong Zalo, khách cũ nằm trong cuốn vở. Nếu ngày mai phải kể tên khách của mình, bạn kể được bao nhiêu người?

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi có danh sách khách do mình quản lý.”**

Bạn có một cuốn sổ 3 khách. Mỗi khách có mã riêng, biết đến từ đâu và đã được hỏi có cho shop nhắn tin không.

## Chuẩn bị

- Mở bản thử Open Cake. Góc trên bên trái màn hình ghi **Open CRM**, vậy là đúng chỗ.
- Phần mềm có sẵn 2 khách mẫu. Khách thứ ba, chị An, chỉ ghi trên phiếu.
- Câu đồng ý nhận tin trong bài là giả định. Với khách thật, hãy hỏi: “Khi có mẫu mới, shop nhắn cho mình được không ạ?” rồi ghi đúng câu trả lời.
- Dùng tên giả trong bài này. Đừng gõ tên hay số điện thoại khách thật vào bản thử.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Đếm khách đang có trên phần mềm

Ở cột biểu tượng bên trái, bấm **Danh bạ** (hình tấm thẻ). Nhìn dòng đếm dưới danh sách.

![Danh bạ trên phần mềm có 2 liên hệ: Anh Khoa và Nguyễn Thu Hương](evidence/20270102T090123Z-chinh/01-start.png)

**Bạn sẽ thấy:** Danh sách có **Anh Khoa - sỉ HN** và **Nguyễn Thu Hương**. Dòng đếm ghi **2 liên hệ**.

### 2. Xem khách nhắn từ đâu

Bấm vào **Anh Khoa - sỉ HN**.

![Trang của Anh Khoa cho biết khách nhắn từ Zalo cá nhân](evidence/20270102T090123Z-chinh/02-mot-khach.png)

**Bạn sẽ thấy:** Mục **Danh tính** ghi **Zalo cá nhân**. Đó là nơi anh Khoa nhắn cho shop.

**Nếu chưa đúng:** Mở nhầm người thì bấm mũi tên cạnh ảnh để về danh bạ.

### 3. Ghi mã, nguồn và câu trả lời của khách

Bấm **Nhắn tin**, rồi bấm nút **Ghi chú nội bộ** ở phía dưới. Bấm vào ô trống bên dưới nút đó, rồi gõ `KH01. Biết shop từ: bạn giới thiệu. Đồng ý nhận tin, hỏi ngày 2/1/2027.` Bấm **Lưu ghi chú**.

![Ghi chú nội bộ màu vàng trong hội thoại của Anh Khoa: mã, nguồn, đã đồng ý nhận tin](evidence/20270102T090123Z-chinh/03-ghi-chu.png)

**Bạn sẽ thấy:** Một khung vàng **Ghi chú nội bộ** hiện trong hội thoại. Chỉ người trong shop thấy, khách không nhận được.

**Nếu chưa đúng:** Nếu nút bên phải ghi **Gửi** thì bạn đang ở ô trả lời khách. Bấm lại **Ghi chú nội bộ** trước khi gõ. Nếu hội thoại biến mất và chữ nằm ở ô tìm kiếm thì bạn chưa bấm vào ô ghi chú: xóa chữ ở ô tìm rồi làm lại.

### 4. Chép hai khách vào sổ

Mở phiếu. Dòng 2 gõ `KH01`, `Anh Khoa`, `Bạn giới thiệu`, `Đồng ý`. Dòng 3 gõ `KH02`, `Nguyễn Thu Hương`, `Facebook`, `Đồng ý`.

![Phiếu đã có hai khách đang có trên phần mềm, cả hai dòng báo Đủ](evidence/20270102T090123Z-chinh/04-hai-khach.png)

**Bạn sẽ thấy:** Cột **Kiểm** của cả hai dòng báo **Đủ**. Ô kết quả vẫn nhắc chưa đủ 3 khách.

### 5. Thêm khách thứ ba

Dòng 4 gõ `KH03`, `Chị An`, `Ghé cửa hàng`, `Đồng ý`.

![Sổ có ba khách, mỗi khách một mã, một nguồn và câu trả lời có cho nhắn tin không](evidence/20270102T090123Z-chinh/05-result.png)

**Bạn sẽ thấy:** Sổ báo 3 khách ghi đủ, 3 khách cho phép nhắn tin và **Sổ đã đủ từ 3 khách**.

**Nếu chưa đúng:** Báo **Chưa hỏi khách** là do cột cuối chưa gõ đúng `Đồng ý` hoặc `Từ chối`.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Khách đang có trên phần mềm | 2 khách | 2 khách |
| Câu trả lời ghi cho anh Khoa | Đồng ý nhận tin | Đồng ý nhận tin |
| Khách ghi đủ trong sổ | 3 khách | 3 khách |
| Khách cho phép nhắn tin | 3 khách | 3 khách |
| Kết quả của phiếu | Sổ đã đủ từ 3 khách | Sổ đã đủ từ 3 khách |

## Thử làm sai: hai khách dùng chung một mã

Ở dòng chị An, đổi mã `KH03` thành `KH02`.

![Chị An dùng lại mã KH02, phiếu báo Trùng mã ở cả hai dòng](evidence/20270102T090123Z-chinh/06-trung-ma.png)

**Điều đúng phải xảy ra:** Cả hai dòng báo **Trùng mã** và ô kết quả nhắc sửa lại. Hai người chung một mã thì sau này đơn của người này dễ ghi nhầm cho người kia. Đổi lại `KH03` để sửa.

## Đến lượt bạn (7 phút)

1. Trên phần mềm, làm tương tự cho **Nguyễn Thu Hương**, tin “Còn size M không shop?”: lưu một ghi chú nội bộ có mã `KH02`, nguồn Facebook và câu đồng ý nhận tin.

2. Trên phiếu, thêm khách thứ tư, mã `KH04`: anh Bình, biết shop qua Facebook, **không muốn nhận tin** (cột cuối gõ `Từ chối`). Đoán trước: sổ có mấy khách, được nhắn tin cho mấy khách?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

1. Khung vàng có `KH02` hiện trong hội thoại của chị Hương.

2. Dòng 5: `KH04`, `Anh Bình`, `Facebook`, `Từ chối`. Sổ có **4 khách ghi đủ**, chỉ **3 khách** được nhắn tin. Khách từ chối vẫn ở trong sổ để không ai nhắn nhầm.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu sổ khách với mã của từng người. Các bài sau dùng lại đúng mã KH01, KH02, KH03.

## Khi nào được nói “tôi làm được”

- Mỗi khách có một mã, không trùng ai.
- Khách nào cũng ghi được biết shop từ đâu và đã được hỏi có cho nhắn tin không.
- Bạn chỉ ra được khách nào nằm trên phần mềm, khách nào mới nằm trên phiếu.

## Cần nhớ

- Ở bản này, khách tự vào **Danh bạ** khi họ nhắn tới Zalo hoặc Fanpage đã nối với shop. Khách ghé trực tiếp như chị An thì ghi trên phiếu.
- Phiếu và phần mềm là hai nơi riêng. Sửa một bên thì nhớ sửa bên kia.

---

[← Bài trước: Lấy lại tài sản khi cần](../../B1-cong-nghe/C05-lay-lai-tai-san/README.md) · [Mục lục](../../README.md) · [Bài sau →: Khách nào đang muốn mua gì?](../../B2-khach-hang/C02-khach-can-gi/README.md)

<sub>V3.B2.C01 · chạy trên Open Cake bản [d0a34f13](https://github.com/hoanganh8389/open-cake/tree/d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
