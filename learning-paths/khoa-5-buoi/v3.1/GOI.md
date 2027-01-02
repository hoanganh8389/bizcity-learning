<!-- Sinh từ goi/goi.json bằng tools/v3/sinh.mjs, không sửa tay. -->
# Gói Làm chủ doanh nghiệp BizCity

Trạng thái: **chỉ nhận đăng ký quan tâm, chưa bán**. Tên, giá và điều kiện cập nhật chờ chủ chương trình duyệt.

## Bộ mã nguồn: một nền, ba module

Bản nháp. Bốn commit dưới đây chưa được cài chung và thử tương thích với nhau.

| Thành phần | Vai | Commit | Bản | Giấy phép |
|---|---|---|---|---|
| Open Backend | Nền dùng chung | [848df577](https://github.com/hoanganh8389/open-backend/tree/848df577c06c5be3638a5b75da2865d6a601aaf0) | v0.9.18 | GPL-2.0 |
| Open Cake | Khách hàng | [d0a34f13](https://github.com/hoanganh8389/open-cake/tree/d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd) | commit trên main | GPL-2.0-or-later |
| Open Kiot | Bán hàng | [eddc26a5](https://github.com/hoanganh8389/open-kiot/tree/eddc26a5c2913b447e62a91cc75995603c2c21df) | commit trên main | GPL-2.0-or-later |
| Open Kế Toán | Kế toán và tài chính | [774de9da](https://github.com/hoanganh8389/open-ketoan/tree/774de9dac340b899aee3dc823946cdb646519c4b) | commit trên main; bài học chạy ở v0.6.1 | GPL-2.0 |

## Cổng trước khi bán

| Cổng | Trạng thái | Căn cứ |
|---|---|---|
| Một nền, đúng ba module | Đạt | Cả ba app ghim lõi 0.9.18; không có Open CRM, Open POS trong bài, công thức AI hay gói. |
| Cấu hình một lần, dùng chung | Chưa | Ba app còn đăng nhập và cấu hình tổ chức riêng; chưa thử danh tính chung. |
| Bộ cài chung | Chưa | bizcity-open-setup mới dựng Open Kế Toán. Chưa có bộ cài cả bốn phần. |
| Cài sạch, nâng cấp, lùi bản | Chưa | Chờ bộ cài chung. Mới thử sao lưu và khôi phục riêng Open Kế Toán v0.6.1. |
| Bản phát hành chính thức của ba module | Chưa | Open Kế Toán có v0.6.1. Open Cake mới có bản thử v0.1.0, Open Kiot chưa phát hành. |
| Tên, giá, điều kiện cập nhật | Chờ chủ duyệt | Chủ chương trình chưa duyệt. |
| Thanh toán và cấp quyền | Chưa | Chưa tìm thấy luồng mua gói trên bizcity.vn. Trang chỉ nhận đăng ký quan tâm. |

## Cần chủ quyết

1. Tên gói, giá và cách thanh toán.
2. “Cập nhật trọn đời” gồm những gì và tới khi nào.
3. Phần nào được hỗ trợ miễn phí, phần nào tính phí.
