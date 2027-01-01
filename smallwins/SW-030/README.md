# SW-030: Tập dượt mất kết nối và chạy lại an toàn

Bài: [04.06 Khi hệ thống gián đoạn](../../curriculum/V04-controls-automation/chapters/04.06.md) · Dữ liệu mẫu: [F-002](../../cases/AN-VIET/fixtures/F-002.yml), [F-009](../../cases/AN-VIET/fixtures/F-009.yml) · Cách làm: W/S

## Các bước

1. Viết kịch bản một trang và phân vai
2. Tập dượt trên bản thử: dừng, khôi phục, nhập bù
3. Đo thời gian và đối chiếu đủ giao dịch
4. Làm ca sai: Nhập bù một đơn đã có sẵn: phải nhận ra là trùng.
5. Lưu bằng chứng theo [hướng dẫn](evidence/README.md) và nói lại kết quả bằng lời của mình.

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Đạt khi

- Ghi được thời gian dừng và lượng dữ liệu mất thực tế của lần tập
- Số giao dịch sau khôi phục khớp danh sách đối chiếu
- Không có giao dịch ghi hai lần
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
