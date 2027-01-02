<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › CRM: X10 năng lực tiếp cận và chăm sóc khách hàng › Bài 1

# Gom khách hàng về một danh sách của doanh nghiệp

Nhân viên bán hàng xin nghỉ, và số của khách quen nằm hết trong điện thoại của bạn ấy. Phần còn lại ở Zalo, ở Facebook, ở cuốn sổ cạnh quầy. Ngay tối nay, bạn kể được tên bao nhiêu khách của mình?

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi gom được khách từ nhiều nơi về một danh sách của shop, mỗi người một lần.”**

Bạn có 4 khách trong danh bạ của shop và một phiếu ghi rõ từng người đến từ đâu, đang hỏi hay đã mua, có cho nhắn tin chào hàng không.

## Chuẩn bị

- Mở **Open Cake** bản thử, bấm **Danh bạ** (tấm thẻ). Thấy **2 liên hệ** là đúng. Nhiều hơn thì nhờ người phụ trách lớp trả bản thử về ban đầu.
- Coi như shop có thêm hai khách nằm ngoài phần mềm. **Chị Dung**, trong sổ tay ở quầy, đã mua và đồng ý nhận tin. **Anh Phong**, trong điện thoại nhân viên, đang hỏi hàng và không muốn nhận tin chào hàng.
- Tên và số trong bài đều là giả. Đừng gõ khách thật vào bản thử.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Xem ai đã có sẵn

Ở cột biểu tượng bên trái, bấm **Danh bạ** (tấm thẻ). Nhìn dòng đếm dưới danh sách.

![Danh bạ ban đầu có 2 liên hệ là hai khách đã nhắn tin cho shop](evidence/20270102T140849Z-chinh/01-start.png)

**Bạn sẽ thấy:** Có **2 liên hệ**: Anh Khoa và Nguyễn Thu Hương. Hai người này từng nhắn cho shop nên phần mềm tự ghi vào.

### 2. Thêm khách trong sổ tay

Bấm **Thêm khách**. Ô **Tên khách** gõ `Chị Dung`, ô **Số điện thoại** gõ `0909 000 101`, ô **Email** để trống. Bấm **Thêm**.

![Phiếu Thêm khách đã gõ tên và số điện thoại của Chị Dung](evidence/20270102T140849Z-chinh/02-them-khach.png)

**Bạn sẽ thấy:** Trước khi bấm **Thêm**, hộp thoại giống ảnh. Bấm xong, hồ sơ **Chị Dung** mở ra, có số 0909000101.

**Nếu chưa đúng:** Nút **Thêm** còn mờ thì đọc dòng chữ nhỏ dưới ô Email: thường là thiếu số, hoặc số gõ chưa đủ 10 chữ số.

### 3. Ghi khách có cho nhắn tin không

Ngay trong hồ sơ Chị Dung, tìm mục **Nhận tin chào hàng** ở cột trái, bấm **Khách đồng ý nhận tin**.

![Hồ sơ Chị Dung: mục Nhận tin chào hàng ghi Đồng ý nhận](evidence/20270102T140849Z-chinh/03-quyen-nhan.png)

**Bạn sẽ thấy:** Chữ **Chưa rõ** đổi thành **Đồng ý nhận**. Với khách thật, chỉ bấm nút này sau khi bạn đã hỏi họ.

### 4. Thêm người không muốn nhận tin

Bấm **Danh bạ**, bấm **Thêm khách**, gõ `Anh Phong` và `0909 000 102`, bấm **Thêm**. Trong hồ sơ, bấm **Khách từ chối nhận tin**. Bấm **Danh bạ** để quay lại.

![Danh bạ có 4 liên hệ, Anh Phong mang dấu Không nhận tin chào hàng](evidence/20270102T140849Z-chinh/04-danh-ba.png)

**Bạn sẽ thấy:** Danh bạ có **4 liên hệ**. Cạnh tên Anh Phong có dấu **Không nhận tin chào hàng**. Bạn vẫn giữ anh trong danh sách để không ai nhắn nhầm.

### 5. Ghi nguồn và nhóm vào phiếu

Mở phiếu, gõ 4 dòng, mỗi dòng theo thứ tự các cột:

- `Anh Khoa` · `Zalo: Anh Khoa - sỉ HN` · `Zalo của shop` · `Đang hỏi` · để trống · `Chưa hỏi`
- `Nguyễn Thu Hương` · `Facebook: Thu Hương` · `Bình luận Facebook` · `Đang hỏi` · để trống · `Chưa hỏi`
- `Chị Dung` · `0909 000 101` · `Sổ tay ở quầy` · `Đã mua` · `Hóa đơn 28/12` · `Đồng ý`
- `Anh Phong` · `0909 000 102` · `Điện thoại nhân viên` · `Đang hỏi` · để trống · `Từ chối`

Gõ số điện thoại có dấu cách như trên để Excel không xóa mất số 0 ở đầu.

![Phiếu có 4 khách đủ nguồn, nhóm và quyền nhắn tin, kết quả Danh sách dùng được](evidence/20270102T140849Z-chinh/05-result.png)

**Bạn sẽ thấy:** Cả 4 dòng báo **Đủ**: 3 người đang hỏi, 1 người đã mua. Hiện chỉ **1 người** được nhắn chào hàng, còn 2 người phải hỏi. Chưa hỏi thì chưa phải là đồng ý.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Khách có sẵn trong danh bạ | 2 khách | 2 khách |
| Khách trong danh bạ sau khi thêm | 4 khách | 4 khách |
| Lọc “Khách từ chối nhận tin” trên phần mềm | 1 khách | 1 khách |
| Khách ghi đủ trên phiếu | 4 khách | 4 khách |
| Khách đang hỏi | 3 khách | 3 khách |
| Khách đã mua, có căn cứ | 1 khách | 1 khách |
| Khách được nhắn chào hàng | 1 khách | 1 khách |
| Khách còn phải hỏi | 2 khách | 2 khách |
| Kết quả của phiếu | Danh sách dùng được | Danh sách dùng được |

## Thử làm sai: một khách ghi hai lần

Trong cuốn sổ còn một dòng “Dung áo len”, cùng số với Chị Dung. Ở **Danh bạ**, bấm **Thêm khách**, gõ `Dung áo len` và `0909000101`, rồi bấm **Thêm**.

![Thêm lại số của Chị Dung dưới tên khác, phần mềm báo số đã là của một khách](evidence/20270102T140849Z-chinh/06-trung-so.png)

**Điều đúng phải xảy ra:** Phần mềm báo số này **đã là của một khách trong danh bạ, nên không tạo thêm**, và nút **Thêm** mờ đi. Bấm **Mở khách đó** sẽ ra đúng hồ sơ Chị Dung. Hai cái tên, một con người: nếu thêm được, bạn sẽ nhắn chị hai lần. Bấm **Huỷ**, danh bạ vẫn **4 liên hệ**.

## Đến lượt bạn (7 phút)

Trong sổ tay còn **Cô Mai**, số `0909 000 103`, có hóa đơn ngày 30/12, chưa ai hỏi cô có muốn nhận tin không.

1. Thêm Cô Mai vào danh bạ. Mục **Nhận tin chào hàng** nên bấm nút nào?
2. Ghi Cô Mai vào dòng 6 của phiếu, đủ 6 cột.
3. Đoán trước: danh bạ có mấy liên hệ? Phiếu có mấy người đã mua, mấy người được nhắn chào hàng, mấy người còn phải hỏi?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

1. Không bấm nút nào. Chưa hỏi thì để nguyên **Chưa rõ**.

2. `Cô Mai` · `0909 000 103` · `Sổ tay ở quầy` · `Đã mua` · `Hóa đơn 30/12` · `Chưa hỏi`.

3. Danh bạ có **5 liên hệ**. Phiếu có **2 người đã mua**, vẫn chỉ **1 người** được nhắn chào hàng, **3 người** còn phải hỏi. Mua rồi không có nghĩa là đồng ý nhận tin.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Lưu phiếu vào thư mục của shop. Mỗi lần gặp khách mới ở quầy, thêm vào danh bạ và phiếu ngay trong ngày, rồi tranh thủ hỏi: “Khi có mẫu mới, shop nhắn cho mình được không ạ?”

## Khi nào được nói “tôi làm được”

- Danh bạ có đủ 4 khách, không ai bị ghi hai lần.
- Khách nào cũng có nguồn và nhóm; người xếp vào **Đã mua** phải có căn cứ.
- Bạn chỉ ra được ai được nhắn chào hàng, ai phải hỏi trước, ai không nhắn.

## Cần nhớ

- Danh bạ chưa có ô ghi khách đến từ đâu. Khách thêm tay cũng chưa gắn được nhãn nhóm, vì nhãn gắn trong khung chat. Nguồn và nhóm vì thế nằm trên phiếu.
- Phiếu và phần mềm không tự nối với nhau. Đổi một bên thì sửa bên kia.
- Phần mềm nhận ra khách trùng nhờ số điện thoại hoặc email, không nhờ tên. Một người vừa nhắn Facebook vừa đọc số ở quầy có thể nằm thành hai hồ sơ.

---

[← Bài trước: Tôi có thực sự làm chủ công nghệ và dữ liệu?](../../B1-lam-chu-cong-nghe/C05-lam-chu-cong-nghe-va-du-lieu/README.md) · [Mục lục](../../README.md) · [Bài sau →: Tiếp cận nhiều khách hơn mà không phải làm từng việc từ đầu](../../B2-crm/C02-tiep-can-nhieu-khach-hon/README.md)

<sub>V3.1.B2.C01 · chạy trên Open Cake bản [a4ee35f4](https://github.com/hoanganh8389/open-cake/tree/a4ee35f4eaf4c01142bc7c3fccafc042d9769b71) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
