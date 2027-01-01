# SW-020: Chọn lô gần hết hạn trước và kiểm tồn

Bài: [03.02 Từ kho đến bán](../../curriculum/V03-business-flow/chapters/03.02.md) · Dữ liệu mẫu: [F-003](../../cases/AN-VIET/fixtures/F-003.yml) · Cách làm: R/S

## Các bước

1. Nhập hai lô khác hạn vào bản thử
2. Xuất một số lượng và xem lô được chọn
3. Đếm thực tế theo F-003 và lập biên bản chênh lệch
4. Làm ca sai: Xuất nhiều hơn số còn của lô đầu: phần thiếu phải sang lô kế tiếp theo hạn.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Lô hết hạn sớm hơn được xuất trước
- Tồn từng lô và tổng tồn đúng sau khi xuất
- Chênh lệch 2 đơn vị thành biên bản, không tự sửa tồn
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
