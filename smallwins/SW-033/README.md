# SW-033: Một quy tắc có nguồn thành checklist của mình

Bài: [05.03 Kế thừa nghiệp vụ, không làm lại](../../curriculum/V05-identity-mastery/chapters/05.03.md) · Dữ liệu mẫu: [F-004](../../cases/AN-VIET/fixtures/F-004.yml) · Cách làm: S/W

## Các bước

1. Tra quy tắc FEFO hoặc đối soát công nợ
2. Đọc nguồn, ghi mức bằng chứng đang có
3. Viết checklist của mình và thử bằng dữ liệu mẫu
4. Làm ca sai: Tìm một điểm quy tắc chung không hợp với doanh nghiệp mình và ghi quyết định khác đi, kèm lý do.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Chọn quy tắc đối soát công nợ, đọc [hướng dẫn nghiệp vụ này](https://github.com/hoanganh8389/open-ba/blob/05ea69c3a8133a7a20b9ddadbde583fad522f852/playbooks/debt.reconcile.md).

| Câu hỏi | Trả lời |
|---|---|
| Tên nguồn, phiên bản (dãy chữ số trong đường dẫn) | |
| Nguồn là nháp hay đã có người rà? | |
| Ba điều mình sẽ làm theo | |
| Một điều mình làm khác, vì sao | |

| Việc trong checklist của tôi | Ai làm | Khi nào | Bằng chứng | Dẫn về nguồn |
|---|---|---|---|---|
| | | | | |

Thử checklist với F-004: khách nợ 6.000.000, trả lại 2 cái giá 150.000. Theo checklist của bạn, khách còn nợ bao nhiêu và tiền mặt có đổi không?

<details>
<summary>Lời giải mẫu (mở sau khi tự làm)</summary>

| Câu hỏi | Trả lời |
|---|---|
| Tên nguồn, phiên bản | Open BA, `playbooks/debt.reconcile.md`, commit `05ea69c3` |
| Nháp hay đã rà? | **Nháp**: nguồn tự ghi `draft-playbook`, chưa có người rà |
| Ba điều làm theo | Tách ba việc: trừ khoản trả vào đúng đơn; đối chiếu với khách; khớp sổ chi tiết với sổ cái |
| Một điều làm khác | Nguồn nói có biên bản hai bên ký. An Việt chỉ ký với khách nợ trên 5.000.000; khách nhỏ thì nhắn xác nhận. Lý do: cửa hàng ít người |

| Việc trong checklist của tôi | Ai làm | Khi nào | Bằng chứng | Dẫn về nguồn |
|---|---|---|---|---|
| Ghi khoản trả vào đúng đơn | Kế toán | Trong ngày | Phiếu có số đơn | Đối trừ |
| Gửi số dư cho khách nợ trên 5.000.000 | Kế toán | Ngày 1 mỗi tháng | Xác nhận của khách | Đối chiếu |
| So tổng nợ từng khách với sổ cái | Kế toán | Cuối tháng | Hai con số và ngày | Khớp sổ |

**Thử với F-004:** 6.000.000 − 2 × 150.000 = 5.700.000. Phiếu trả ghi số đơn BH0001, tiền mặt không đổi. Đúng đáp án.

Ngưỡng 5.000.000 là lựa chọn của An Việt, không phải quy định.

</details>

## Đạt khi

- Checklist dẫn về đúng nguồn và phiên bản
- Ghi rõ nguồn là nháp hay đã kiểm
- Kết quả trên dữ liệu mẫu đúng với đáp án
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
