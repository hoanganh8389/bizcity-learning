<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Kế toán: Tối ưu chi phí, tự động hóa hệ thống › Bài 1

# Một đơn hàng đi từ quầy tới sổ sách thế nào?

Quầy báo hôm nay bán được một đơn 300.000đ. Cuối tháng, người làm kế toán hỏi: “Đơn này ở đâu trong sổ?” và không ai trả lời được. Bài này đi theo đúng một đơn, từ lúc khách trả tiền tới lúc nó nằm trong sổ.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi lần được một đơn hàng từ quầy tới sổ kế toán.”**

Bạn có phiếu đối chiếu một đơn 300.000đ: số đơn ở quầy, số chứng từ trong sổ, lệch 0đ và đúng một chứng từ.

## Chuẩn bị

- Mở hai bản thử ở hai thẻ trình duyệt: **Open Kiot** ở màn **Bán hàng** và **Open Kế Toán** đã đăng nhập bằng thông tin lớp học.
- Trong Open Kế Toán, bấm nút vàng **Chọn chi nhánh** ở trên cùng, chọn **An Việt - Cửa hàng 1**. Nút đổi thành **AV01** là đúng.
- Mở phiếu bằng Excel hoặc Google Trang tính, để sẵn bên cạnh.
- Hai phần mềm trong bài chưa nối với nhau. Việc chuyển đơn sang kế toán là bạn tự gõ tay.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Bán một đơn ở quầy

Trong Open Kiot, chọn quầy **Q1**, bấm **Mở ca** với tiền đầu ca `500000`. Gõ `SP-A` rồi nhấn **Enter**, làm hai lần. Nhấn **F7**, gõ `300000` vào ô **Khách đưa**, bấm **Xác nhận (Enter)**. Ghi số đơn vào cột **Ở quầy** của phiếu, cùng số lượng `2`, tiền hàng `300000`, tiền đã thu `300000`.

![Open Kiot vừa chốt đơn 300.000 đồng, hộp hiện số đơn](evidence/20270102T143200Z-chinh/01-start.png)

**Bạn sẽ thấy:** Hộp **Đã chốt đơn** hiện **Tổng** 300.000 và số đơn bắt đầu bằng `HD-`. Số này là sợi dây để lần theo đơn.

### 2. Lập phiếu bán bên kế toán

Sang Open Kế Toán. Rê chuột vào **Bán hàng** ở cột trái, bấm dòng **Bán hàng** trong bảng vừa mở, rồi bấm **Thêm**. Chọn **Thu tiền ngay**. Ở ô **Ghi chú**, gõ `Đơn Kiot` kèm số đơn của bạn. Bấm **+ Thêm dòng**, gõ `SP-A` vào **Mã hàng** rồi nhấn **Enter**, **SL** gõ `2`, **Đơn giá** gõ `150000`.

Xem ô **Phải thu khách** ở góc trên ra 300.000 thì bấm **Duyệt (ghi sổ)**, rồi bấm **OK** ở hộp hỏi lại.

![Phiếu bán hàng trên Open Kế Toán: ghi chú mang số đơn ở quầy, 2 Sản phẩm A giá 150.000, phải thu khách 300.000](evidence/20270102T143200Z-chinh/02-lap-phieu.png)

**Bạn sẽ thấy:** Phiếu đổi từ **Nháp** sang **Đã duyệt** và có số bắt đầu bằng `BH`. Ghi số này vào cột **Trong sổ** của phiếu, rồi bấm **Thoát**.

**Nếu chưa đúng:** Nút **Duyệt** mờ đi thì đọc dòng chữ ở góc dưới bên trái, nó nói còn thiếu gì. Báo thiếu thuế suất thì nhờ người phụ trách lớp chạy phần chuẩn bị.

### 3. Đưa chứng từ vào sổ

Rê chuột vào **Tổng hợp**, bấm **Chứng từ chờ vào sổ**. Tích ô ở đầu dòng mang số `BH` của bạn, rồi bấm **Định khoản 1 chứng từ đã chọn**.

![Chứng từ vừa lập đang Chờ định khoản, đã tích chọn để đưa vào sổ](evidence/20270102T143200Z-chinh/03-cho-vao-so.png)

**Bạn sẽ thấy:** Trước khi bấm, trạng thái là **Chờ định khoản**: phiếu có rồi nhưng sổ chưa có. Bấm xong, dòng xanh báo **Đã định khoản 1 chứng từ**. Định khoản là ghi phiếu đó vào sổ kế toán.

### 4. Tìm đơn trong sổ nhật ký chung

Bấm **Báo cáo** ở trên cùng, gõ `nhật ký chung` vào ô tìm, bấm **Sổ nhật ký chung**. Gõ số `BH` của bạn vào ô kính lúp dưới cột **Số chứng từ**.

![Sổ nhật ký chung có chứng từ BH2701000001: tiền hàng 300.000 và thu tiền bán hàng 300.000](evidence/20270102T143200Z-chinh/04-so-nhat-ky.png)

**Bạn sẽ thấy:** Bốn dòng, đều mang số chứng từ của bạn. Hai dòng **Đơn Kiot** là tiền hàng 300.000. Hai dòng **Thu tiền bán hàng** là tiền khách trả 300.000. Sổ kế toán luôn ghi mỗi khoản hai lần, một bên **Nợ** một bên **Có**, nên đừng cộng thành 600.000.

Gõ vào phiếu, cột **Trong sổ**: số lượng `2`, tiền hàng `300000`, tiền đã thu `300000`.

### 5. Soát thiếu, soát trùng

Trở lại màn **Bán hàng** của Open Kế Toán. Gõ số đơn ở quầy (số `HD-`) vào ô tìm bên phải rồi bấm **Tìm**. Đếm số dòng hiện ra, gõ vào dòng **Số chứng từ mang số đơn này** trên phiếu.

![Phiếu đối chiếu: số lượng, tiền hàng, tiền đã thu đều lệch 0, ô Kiểm báo Khớp](evidence/20270102T143200Z-chinh/06-check.png)

**Bạn sẽ thấy:** Tìm ra đúng 1 phiếu. Trên phiếu đối chiếu, cột **Lệch** toàn số 0 và ô **Kiểm** báo **Khớp**.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số lượng Sản phẩm A trên phiếu bán | 2 cái | 2 cái |
| Tổng đơn ở quầy | 300.000đ | 300.000đ |
| Trạng thái trước khi vào sổ | Chờ định khoản | Chờ định khoản |
| Tiền hàng trong sổ nhật ký chung | 300.000đ | 300.000đ |
| Tiền đã thu trong sổ nhật ký chung | 300.000đ | 300.000đ |
| Số chứng từ mang số đơn này | 1 chứng từ | 1 chứng từ |
| Lệch tiền hàng giữa hai bên | 0đ | 0đ |
| Ô Kiểm | Khớp | Khớp |

## Thử làm sai: một đơn bị nhập hai lần

Làm lại bước 2 thêm một lần với **cùng số đơn**, như thể buổi chiều có người khác nhập tiếp. Rồi tìm số đơn đó như ở bước 5 và đếm số dòng.

![Một số đơn HD-2027-0001 ra hai phiếu bán: BH2701000001 và BH2701000002](evidence/20270102T143200Z-chinh/07-trung-phieu.png)

**Điều đúng phải xảy ra:** Ra hai phiếu `BH` khác số cho cùng một đơn. Phần mềm không chặn, vì với nó đây là hai phiếu riêng. Trên phiếu, gõ `2` vào dòng **Số chứng từ mang số đơn này** thì cột **Lệch** của dòng đó ra −1, ô **Kiểm** đổi từ **Khớp** sang **Trùng chứng từ**. Các dòng khác vẫn lệch 0, nên chỉ nhìn tiền thì không thấy. Phiếu thừa vẫn đang ở **Chờ định khoản**: đừng đưa nó vào sổ.

## Đến lượt bạn (7 phút)

Bán thêm một đơn ở quầy: **1 cái** Sản phẩm A, khách trả tiền mặt vừa đủ. Tự lập phiếu, đưa vào sổ và đối chiếu trên một bản sao của phiếu. Trả lời: (1) tiền hàng trong sổ là bao nhiêu; (2) nếu quên bước **Định khoản** thì màn **Bán hàng** có phiếu không, **Sổ nhật ký chung** có dòng nào không?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) 150.000đ. (2) Màn **Bán hàng** vẫn có phiếu, ghi đã duyệt, nhưng **Sổ nhật ký chung** không có dòng nào. Vì vậy phải kiểm tới tận sổ.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu đối chiếu đã điền. Khi cần kiểm một đơn bất kỳ, chép ra bản mới và lần theo đúng năm bước này.

## Khi nào được nói “tôi làm được”

- Phiếu có cả số đơn ở quầy lẫn số chứng từ bên kế toán.
- Ô Kiểm báo Khớp và chỉ có một chứng từ mang số đơn đó.
- Bạn chỉ được lúc nào phiếu mới lập, lúc nào đã vào sổ.

## Cần nhớ

- Bài này chuyển đơn bằng tay. Đừng nghĩ cứ bán ở quầy là sổ kế toán tự có.
- Cửa hàng thật có nhiều đơn mỗi ngày thì không ai gõ từng đơn. Người làm kế toán thường lập một phiếu tổng cuối ngày; hỏi họ cách đang làm rồi ghi số đơn đầu và số đơn cuối vào ghi chú.
- Tồn kho hai bản thử khác nhau vì mỗi bên một bộ hàng mẫu. Bài này chỉ so đơn và tiền.

---

[← Bài trước: Chốt ca để biết hôm nay bán được bao nhiêu](../../B3-pos/C05-chot-ca/README.md) · [Mục lục](../../README.md) · [Bài sau →: Bán nhiều nhưng thực sự lãi bao nhiêu?](../../B4-ke-toan/C02-thuc-su-lai-bao-nhieu/README.md)

<sub>V3.1.B4.C01 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
