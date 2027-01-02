# SW-002: Phân loại mười nhóm dữ liệu và xuất thử một nhóm

Bài: [00.02 Dữ liệu là vàng](../../curriculum/V00-ownership/chapters/00.02.md) · Dữ liệu mẫu: không dùng fixture số · Cách làm: W

## Các bước

1. Lập bảng mười nhóm dữ liệu theo mẫu data-inventory
2. Đánh dấu nhóm nhạy cảm và người đang có quyền xem
3. Xuất thử một nhóm không nhạy cảm, mở tệp và đếm số dòng
4. Làm ca sai: Thử để một người không có việc liên quan mở nhóm nhạy cảm: phải bị chặn, hoặc ghi thành rủi ro cần xử lý.
5. Lưu bài làm vào thư mục của bạn, ghi ngày và người xem lại, rồi nói lại kết quả bằng lời của mình. Người soạn khóa lưu theo [hướng dẫn bằng chứng](evidence/README.md).

Cần AI hỗ trợ thì dùng [prompt.md](prompt.md).

## Bảng để điền

Chỉ ghi tên nhóm và vai trò người giữ, không ghi dữ liệu thật.

| Nhóm dữ liệu | Bản gốc nằm ở đâu | Người giữ | Ai đang xem được | Nhạy cảm? | Xuất thử |
|---|---|---|---|---|---|
| Hàng hóa và giá bán | | | | | |
| Giá vốn | | | | | |
| Khách hàng | | | | | |
| Nhà cung cấp | | | | | |
| Đơn bán | | | | | |
| Tồn kho | | | | | |
| Thu, chi, ngân hàng | | | | | |
| Công nợ | | | | | |
| Nhân viên và lương | | | | | |
| Mật khẩu, khóa, tài khoản quản trị | | | | | |

**Nhạy cảm** nghĩa là: lộ ra thì hại khách, hại nhân viên hoặc hại việc kinh doanh.

**Xuất thử:** chọn nhóm "Hàng hóa và giá bán". Ghi số mặt hàng trên màn hình, xuất tệp, mở ra, đếm số dòng rồi trừ dòng tiêu đề. Chưa có phần mềm thì dùng tệp [hang-mau.csv](hang-mau.csv), coi như màn hình đang báo 3 mặt hàng.

<details>
<summary>Lời giải mẫu: An Việt (mở sau khi tự làm)</summary>

| Nhóm dữ liệu | Bản gốc nằm ở đâu | Người giữ | Ai đang xem được | Nhạy cảm? | Xuất thử |
|---|---|---|---|---|---|
| Hàng hóa và giá bán | Phần mềm bán hàng | Quản lý | Mọi nhân viên | Không | 120 trên màn hình, 120 dòng trong tệp |
| Giá vốn | Bảng tính của chủ | Chủ | Chủ, kế toán | Có | Chưa |
| Khách hàng | Phần mềm bán hàng | Quản lý | Mọi nhân viên | Có | Không xuất trong bài này |
| Nhà cung cấp | Sổ tay thủ kho | Thủ kho | Thủ kho | Không | Chưa có tệp |
| Đơn bán | Phần mềm bán hàng | Quản lý | Mọi nhân viên | Có | Chưa |
| Tồn kho | Phần mềm bán hàng | Thủ kho | Mọi nhân viên | Không | Chưa |
| Thu, chi, ngân hàng | Ứng dụng ngân hàng, bảng tính | Chủ | Chủ, kế toán | Có | Chưa |
| Công nợ | Bảng tính của chủ | Chủ | Chủ | Có | Chưa |
| Nhân viên và lương | Bảng tính của chủ | Chủ | Chủ, kế toán | Có | Chưa |
| Mật khẩu, khóa | Điện thoại của chủ | Chủ | Chủ | Có | Không xuất |

**Ca sai:** một nhân viên bán hàng mở được danh sách khách đầy đủ số điện thoại, dù việc của họ chỉ cần tìm từng khách. Không bị chặn, nên An Việt ghi thành rủi ro: "Giới hạn quyền xem danh sách khách, quản lý làm, hẹn 10/01".

</details>

## Đạt khi

- Đủ mười nhóm, mỗi nhóm có nguồn gốc, người giữ và mức nhạy cảm
- Tệp xuất mở được, số dòng khớp với màn hình nguồn
- Ca sai cho kết quả đúng như mô tả ở trên.

## An toàn

Chỉ dùng dữ liệu mẫu trong môi trường thử. Không ghi sổ, chuyển tiền, phát hành hóa đơn, nhắn khách hay xóa dữ liệu thật.
