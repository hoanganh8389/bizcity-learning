# An Việt: cửa hàng giả định xuyên suốt

Mọi tên và số ở đây đều tự đặt để học. F-001 không tính thuế và chi phí khác; đây không phải báo cáo kế toán hay hồ sơ thuế.

Chủ bỏ vốn 20 triệu, nhập 100 sản phẩm giá 100 nghìn và trả đủ. Bán 60 sản phẩm giá 150 nghìn, thu ngay 3 triệu, còn phải thu 6 triệu. Câu hỏi: lãi bao nhiêu, tiền còn bao nhiêu, và vì sao hai con số đi ngược nhau?

| Fixture | Tình huống | Nền |
|---|---|---|
| [F-001](fixtures/F-001.csv) | Bán có lãi mà tiền giảm | bắt đầu từ đầu |
| [F-002](fixtures/F-002.yml) | Gửi lại đơn bán do mất mạng | F-001 |
| [F-003](fixtures/F-003.yml) | Kiểm kho thực tế 38 thay vì 40 | F-001 |
| [F-004](fixtures/F-004.yml) | Trả lại 2 đơn vị, hàng còn tốt, giảm khoản phải thu | F-001 |
| [F-005](fixtures/F-005.yml) | Khách thu chậm bốn tuần | F-001 |
| [F-006](fixtures/F-006.yml) | Đặt 100, thực nhận 98, hóa đơn 100 | độc lập |
| [F-007](fixtures/F-007.yml) | Chốt ca thiếu 50 nghìn | độc lập |
| [F-008](fixtures/F-008.yml) | Người phụ trách B thử xem và sửa A | độc lập |
| [F-009](fixtures/F-009.yml) | Khôi phục bản sao lưu trên bản thử | F-001 |
| [F-010](fixtures/F-010.yml) | Chuyển kho 10 từ A sang B, nhận 9 | độc lập |

Đặt lại dữ liệu trước mỗi fixture; không cộng dồn các biến thể. Luồng nghiệp vụ: [business-flow](business-flow.md). Đáp án: [answers](answers/README.md).
