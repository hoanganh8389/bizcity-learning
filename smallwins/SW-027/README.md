# SW-027: Chuyển 10, nhận 9, tìm một món đang ở đâu

Bài: [04.03 Điều hành nhiều cửa hàng](../../curriculum/V04-controls-automation/chapters/04.03.md) · Dữ liệu mẫu: [F-010](../../cases/AN-VIET/fixtures/F-010.yml) · Cách làm: W/S

## Các bước

1. Lập phiếu chuyển và phiếu nhận theo F-010
2. Ghi trạng thái cho món còn thiếu
3. Lập bảng trách nhiệm và đối soát toàn chuỗi
4. Làm ca sai: B xác nhận nhận 11: phải bị chặn hoặc thành ngoại lệ.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

| | Cửa hàng A | Đang xác minh | Cửa hàng B | Toàn chuỗi |
|---|---:|---:|---:|---:|
| A xuất 10 | | | | |
| B đếm được 9 | | | | |
| **Thay đổi cuối cùng** | | | | |

| Món thiếu | Trạng thái | Cần xem gì | Người xác minh | Hạn |
|---|---|---|---|---|
| 1 | | | | |

<details>
<summary>Lời giải cho F-010 (mở sau khi tự làm)</summary>

| | Cửa hàng A | Đang xác minh | Cửa hàng B | Toàn chuỗi |
|---|---:|---:|---:|---:|
| A xuất 10 | −10 | +10 | 0 | 0 |
| B đếm được 9 | 0 | −9 | +9 | 0 |
| **Thay đổi cuối cùng** | **−10** | **+1** | **+9** | **0** |

| Món thiếu | Trạng thái | Cần xem gì | Người xác minh | Hạn |
|---|---|---|---|---|
| 1 | Đang xác minh | Đếm lại kệ A; biên bản giao của tài xế | Quản lý A | 24 giờ |

**Ca sai:** B ghi nhận 11. Phải bị chặn vì A chỉ xuất 10. Nếu thật sự đếm được 11 thì đó là một ngoại lệ khác: A có thể xuất thừa mà không ghi.

</details>

## Trên bản thử Open Kế Toán v0.6.1

Cài bản thử như [SW-008](../SW-008/README.md), không cần khai danh mục. Từ thư mục của repo học (cần Node.js 22 trở lên):

~~~bash
read -rs KT_PASSWORD && export KT_PASSWORD
node tools/an-viet-f001.mjs nap http://127.0.0.1:18088
node tools/an-viet-thu-bai.mjs http://127.0.0.1:18088
~~~

Dòng đầu chờ gõ mật khẩu quản trị và không hiện ra màn hình. Công cụ thứ hai chạy các ca của nhiều bài cùng lúc: dòng "khớp" là đúng đáp án, "xem" là thông tin thêm. Nó chỉ chạy được **một lần** trên một bản vừa nạp; muốn chạy lại thì khôi phục bản sao lưu hoặc dựng bản mới. Đã nạp dữ liệu từ bài khác thì bỏ dòng `nap`.

**Cách v0.6.1 xử lý nhận thiếu:** khi B xác nhận thực nhận 9, phần mềm tạm ghi B nhận đủ 10 và tự lập một **phiếu trả nháp** cho 1 món thiếu. Phải có người duyệt xuất phiếu trả đó thì B mới còn 9, và món thiếu chuyển sang trạng thái đang đi đường về A. Quên duyệt thì sổ của B thừa 1 món so với kệ. Cuối ngày hãy tìm các phiếu chuyển còn ở trạng thái nháp.

Với v0.6.1, "đang đi đường về A" được tính là đang xác minh. Phần mềm không có ô người và hạn, nên ghi hai thứ đó ra giấy.

## Đạt khi

- Bảng cộng ngang khớp; món thiếu có trạng thái riêng, không biến mất
- Tổng toàn chuỗi không tăng
- Có người và hạn xác minh
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
