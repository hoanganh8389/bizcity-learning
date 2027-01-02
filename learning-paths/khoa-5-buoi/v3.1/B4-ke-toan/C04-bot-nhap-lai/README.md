<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->
[Khóa học](../../README.md) › Kế toán: Tối ưu chi phí, tự động hóa hệ thống › Bài 4

# Bớt nhập lại và đối chiếu thủ công mỗi ngày

Ngày nào cũng trả tiền giao hàng, ngày nào cũng gõ lại đúng mấy dòng chữ, chỉ khác số tiền. Cộng cả tháng là mất bao nhiêu buổi tối. Bài này thử một cách nhập khác trên cùng bộ số, rồi để đồng hồ và phép cộng trả lời xem có đáng đổi không.

**15 phút · Phần mềm thử và phiếu mẫu**

## Sau bài này

**“Tôi bớt được phần nhập lặp và biết chắc số vẫn đúng.”**

Bạn có một phiếu so hai cách nhập ba khoản chi: số ô phải gõ từ 9 còn 3, tổng tiền hai cách đều 500.000đ, kèm số phút bạn tự đo.

## Chuẩn bị

- Mở bản thử Open Kế Toán, đăng nhập bằng thông tin lớp học mà người phụ trách lớp đưa cho bạn: **đơn vị**, **email** và **mật khẩu**.
- Bấm nút vàng **Chọn chi nhánh** ở trên cùng, chọn **An Việt - Cửa hàng 1**. Nút đổi thành **AV01** là đúng.
- Rê chuột vào **Quỹ** ở cột trái, bấm **Thu, chi tiền**. Ô **Tổng chi** phải là 0. Khác 0 thì nhờ người phụ trách lớp trả bản thử về ban đầu.
- Viết ba số tiền giao hàng ra giấy: 120.000đ, 130.000đ, 250.000đ. Cộng lại là 500.000đ. Để sẵn đồng hồ bấm giờ trên điện thoại.
- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../../v3/CHUAN-BI.md).
- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.

## Làm theo từng bước

### 1. Cách 1: gõ mới từng phiếu

Bấm đồng hồ. Bấm **+ Chi tiền**. Gõ `Trả tiền giao hàng` vào **Lý do chi**. Ở dòng dưới, gõ `64174` vào **TK Nợ** rồi nhấn **Enter**, gõ `120000` vào **Số tiền**. Bấm **Ghi**. Làm lại y như vậy cho `130000` và `250000`. Dừng đồng hồ.

![Phiếu chi gõ mới: tự gõ lý do chi, tài khoản 64174 và số tiền 120.000](evidence/20270102T142256Z-chinh/01-go-moi.png)

**Bạn sẽ thấy:** Mỗi phiếu bạn phải gõ 3 ô, ba phiếu là 9 ô. `64174` là số tài khoản kế toán của tiền giao hàng; ở cửa hàng bạn, người làm kế toán sẽ cho biết số nào.

### 2. Ghi lại tổng tiền của cách 1

Nhìn ô **Tổng chi** ở đầu trang. Chưa đổi thì bấm **Tìm kiếm**. Gõ vào cột **Gõ mới từng phiếu** của phiếu: `3` phiếu, `9` ô phải gõ, số phút bạn vừa đo, tổng tiền `500000`.

![Ba phiếu gõ mới, ô Tổng chi 500.000](evidence/20270102T142256Z-chinh/02-tong-lan-1.png)

**Bạn sẽ thấy:** **Tổng chi** 500.000, đúng bằng số cộng trên giấy.

### 3. Cách 2: chép phiếu cũ, chỉ sửa số tiền

Bấm đồng hồ lại từ đầu. Tích ô ở dòng phiếu trên cùng, bấm **Copy**. Sửa **Số tiền** thành `120000`, bấm **Ghi**. Lại tích dòng trên cùng, bấm **Copy** cho `130000`, rồi cho `250000`. Mỗi lần chỉ tích một dòng. Dừng đồng hồ.

![Phiếu chi chép từ phiếu cũ: lý do và tài khoản đã có sẵn, chỉ sửa số tiền thành 120.000](evidence/20270102T142256Z-chinh/03-chep-phieu.png)

**Bạn sẽ thấy:** Lý do chi và tài khoản có sẵn, ngày là hôm nay, số phiếu tự cấp mới. Bạn chỉ gõ 1 ô cho mỗi phiếu, ba phiếu là 3 ô.

### 4. Ghi lại tổng tiền của cách 2

Nhìn lại ô **Tổng chi**, lấy số đó trừ đi 500.000 của cách 1. Gõ vào cột **Chép phiếu cũ**: `3` phiếu, `3` ô phải gõ, số phút vừa đo, tổng tiền `500000`.

![Sáu phiếu chi, ô Tổng chi 1.000.000](evidence/20270102T142256Z-chinh/04-tong-lan-2.png)

**Bạn sẽ thấy:** **Tổng chi** 1.000.000: 500.000 của cách 1 và 500.000 của cách 2. Cùng ba khoản mà ghi hai lần là vì đang thử. Ở cửa hàng thật, mỗi khoản chỉ lập một phiếu.

### 5. So hai cách

Trên phiếu, gõ số phiếu phải sửa lại ở mỗi cách, không có thì gõ `0`. Đọc cột **Bớt được** và ô **Kiểm**.

![Phiếu so hai cách: 9 ô còn 3 ô, hai cách cùng ra 500.000, ô phút để trống cho bạn tự đo](evidence/20270102T142256Z-chinh/05-check.png)

**Bạn sẽ thấy:** Số ô phải gõ bớt 6, tức giảm 67%. Ô **Kiểm** báo **Hai cách ra cùng số**. Trong ảnh, dòng số phút để trống vì đó là số của riêng bạn.

## Kiểm kết quả

| Kiểm gì | Con số đúng | Lần chạy mẫu |
|---|---:|---:|
| Số ô phải gõ khi gõ mới ba phiếu | 9 ô | 9 ô |
| Số ô phải gõ khi chép phiếu cũ | 3 ô | 3 ô |
| Số ô bớt được | 6 ô | 6 ô |
| Số ô gõ giảm | 67 % | 67 % |
| Tổng tiền ba phiếu gõ mới | 500.000đ | 500.000đ |
| Tổng tiền ba phiếu chép | 500.000đ | 500.000đ |
| Ô Kiểm | Hai cách ra cùng số | Hai cách ra cùng số |

## Thử làm sai: chép phiếu mà quên sửa số tiền

Thử tưởng tượng ở cách 2 bạn bấm **Copy** phiếu 250.000đ rồi bấm **Ghi** luôn, quên sửa thành 120.000đ. Khi đó ba phiếu chép là 250.000đ, 130.000đ và 250.000đ. Trên phiếu, đổi tổng tiền của cách chép thành `630000`.

![Chép phiếu 250.000 mà quên sửa thành 120.000: lệch tiền 130.000, ô Kiểm báo Có cách ra số sai](evidence/20270102T142256Z-chinh/06-quen-sua-tien.png)

**Điều đúng phải xảy ra:** Ở cột **Chép phiếu cũ**, **Lệch tiền** từ 0 thành 130.000, ô **Kiểm** báo **Có cách ra số sai**. Số ô phải gõ vẫn giảm 67%, nên nhanh hơn không có nghĩa là đúng. Phần mềm không nhắc, vì 250.000đ vẫn là một số tiền hợp lệ. So tổng với giấy là cách bắt được lỗi này. Gõ lại `500000` để sửa.

## Đến lượt bạn (7 phút)

Chọn một việc bạn nhập lặp lại ở cửa hàng mình, ví dụ tiền gửi xe hằng ngày. Trước khi thử, tính trên giấy: mỗi ngày 4 phiếu, mỗi phiếu gõ mới 3 ô, chép thì 1 ô. (1) Một ngày bớt bao nhiêu ô? (2) Một tháng 26 ngày bớt bao nhiêu ô? (3) Việc gì vẫn phải làm dù đã chép?

<details><summary>Xem đáp án sau khi đã tự làm</summary>

(1) 4 × 2 = 8 ô. (2) 8 × 26 = 208 ô. (3) Vẫn phải sửa đúng số tiền từng phiếu và so tổng với giấy hoặc biên nhận cuối ngày.

</details>

- [ ] Tôi tự làm được
- [ ] Tôi tự kiểm được
- [ ] Tôi làm lại được mà không nhìn hướng dẫn

## Giữ lại

Phiếu so hai cách, có số phút của chính bạn. Dùng nó để quyết định việc nào nên đổi cách nhập trước.

## Khi nào được nói “tôi làm được”

- Hai cách nhập cùng ba số tiền, cùng ra 500.000đ.
- Số phút trên phiếu là số bạn tự bấm giờ, không phải đoán.
- Bạn nói được bước nào không được bỏ khi chép phiếu.

## Cần nhớ

- Lần đầu làm còn bỡ ngỡ nên số phút chưa nói lên nhiều. Làm lại vài hôm rồi hãy kết luận.
- Gõ ít ô hơn nghĩa là bớt việc nhập, không có nghĩa là cửa hàng bớt chi tiền.
- Đừng chép phiếu cho khoản chi đã có phiếu rồi. Một khoản hai phiếu là tiền bị trừ hai lần trong sổ.

---

[← Bài trước: Tiền đang bị lãng phí ở đâu?](../../B4-ke-toan/C03-tien-lang-phi-o-dau/README.md) · [Mục lục](../../README.md) · [Bài sau →: Mỗi ngày kiểm một lần, không đợi cuối tháng](../../B4-ke-toan/C05-kiem-moi-ngay/README.md)

<sub>V3.1.B4.C04 · chạy trên Open Kế Toán bản [7e652a00](https://github.com/hoanganh8389/open-ketoan/tree/7e652a00b6f3dcfb62a0f467922971ec601f045c) · cập nhật 2027-01-02 · dữ liệu mẫu, không phải khách thật</sub>
