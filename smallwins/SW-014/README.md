# SW-014: Đọc hợp đồng API và mô tả một chứng từ mẫu

Bài: [02.02 API: bàn giao giữa hai bộ phận](../../curriculum/V02-connect/chapters/02.02.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: S

## Các bước

1. Nhờ AI đọc tài liệu API và giải thích bằng lời thường
2. Vẽ luồng gửi một chứng từ: gửi gì, nhận lại gì, lỗi thì sao
3. Nếu có bản thử được duyệt, gọi một yêu cầu chỉ đọc
4. Làm ca sai: Gửi hoặc mô phỏng một yêu cầu thiếu trường bắt buộc: phải bị từ chối với lý do đọc được.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

API là quầy nhận hồ sơ giữa hai phần mềm: có mẫu đơn, có người nhận và có giấy hẹn. **Yêu cầu chỉ đọc** là chỉ hỏi xem, không làm thay đổi gì.

Đọc hoặc nhờ AI đọc: [tài liệu API](https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/api-tich-hop.md), [thử API](https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/thu-api.md), [khóa API](https://github.com/hoanganh8389/open-ketoan/blob/8f2340d449bb38ca2dccb3b59f2f0f732bb947e3/docs/huong-dan/khoa-api.md).

| Câu hỏi | Trả lời từ tài liệu |
|---|---|
| Gửi đi những gì? | |
| Mã nào để không bị ghi hai lần? | |
| Nhận lại mã gì, trạng thái gì? | |
| Trạng thái nào nghĩa là **đã nhận nhưng chưa vào sổ**? | |
| Thiếu thông tin thì sao? | |
| Ai xử lý khi bị từ chối? | |

<details>
<summary>Lời giải cho Open Kế Toán (mở sau khi tự làm)</summary>

| Câu hỏi | Trả lời từ tài liệu |
|---|---|
| Gửi đi những gì? | Loại chứng từ, chi nhánh, số, ngày, khách, dòng hàng, tiền đã thu, tổng tiền. Không gửi tài khoản kế toán |
| Mã nào để không bị ghi hai lần? | `docKey`, duy nhất và không đổi cho mỗi chứng từ |
| Nhận lại gì? | `docKey`, phiên bản và trạng thái |
| Đã nhận nhưng chưa vào sổ? | `pending`: chờ kế toán định khoản |
| Thiếu thông tin thì sao? | Từ chối, mã 400, kèm tên trường thiếu, ví dụ "Ngày chứng từ: thiếu" |
| Ai xử lý? | Lỗi dữ liệu: bên gửi sửa rồi gửi lại. Lỗi cấu hình: kế toán sửa |

~~~mermaid
sequenceDiagram
  participant B as Bán hàng
  participant K as Kế toán
  B->>K: Gửi chứng từ, kèm mã docKey
  alt Đủ thông tin
    K-->>B: Đã nhận, trạng thái pending
    Note over K: Kế toán kiểm rồi cho vào sổ
  else Thiếu hoặc sai
    K-->>B: Từ chối, nêu trường thiếu
    Note over B: Người phụ trách sửa, gửi lại cùng docKey
  end
~~~

Hai lỗi hay gặp: thiếu ngày chứng từ (bên bán sửa), mã chi nhánh chưa khai (kế toán khai).

</details>

## Trên bản thử Open Kế Toán v0.6.1

Cài bản thử như [SW-008](../SW-008/README.md), không cần khai danh mục. Từ thư mục của repo học (cần Node.js 22 trở lên):

~~~bash
read -rs KT_PASSWORD && export KT_PASSWORD
node tools/an-viet-f001.mjs nap http://127.0.0.1:18088
node tools/an-viet-thu-bai.mjs http://127.0.0.1:18088
~~~

Dòng đầu chờ gõ mật khẩu quản trị và không hiện ra màn hình. Công cụ thứ hai chạy các ca của nhiều bài cùng lúc: dòng "khớp" là đúng đáp án, "xem" là thông tin thêm. Nó chỉ chạy được **một lần** trên một bản vừa nạp; muốn chạy lại thì khôi phục bản sao lưu hoặc dựng bản mới. Đã nạp dữ liệu từ bài khác thì bỏ dòng `nap`.

Xem dòng `SW-014`: phần mềm từ chối với mã nào, lý do có đọc hiểu được không?

## Đạt khi

- Sơ đồ có bước xác nhận đã nhận và mã tham chiếu
- Nêu được ít nhất hai lỗi có thể gặp và người xử lý
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
