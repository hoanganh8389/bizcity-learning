# Điều phối khóa V3.0

Dành cho người biên soạn và các phiên AI chạy bài. Học viên không cần đọc trang này.

Nguồn: brief “Page First” chủ chương trình gửi ngày 2027-01-02, [khung V3.0](curriculum.md), [cách chấm](CACH-CHAM.md). Khi hai nơi khác nhau, khung V3.0 quyết định nội dung, brief Page First quyết định thứ tự làm.

## Hai giai đoạn

| | Đích | Điều kiện đạt |
|---|---|---|
| **Giai đoạn 1** | **26 trang học công khai** | Mỗi bài một URL mở được khi không đăng nhập, đủ ảnh từng bước, kết quả đã chạy, ca sai, bài tự làm |
| Giai đoạn 2 | 26 video | Quay từ 26 trang đã công khai; có người quay làm lại được |

Không chờ video để công khai trang. Không đếm mục lục, trang nháp, bản xem trước hay trang đang giữ lại.

Trang học chính là tệp `README.md` của từng bài trên nhánh `main` của repo công khai này. Đích đó không cần máy chủ riêng hay GitHub Actions. Khi có địa chỉ trên bizcity.vn, trang được dựng lại từ cùng nguồn `bai.json`.

## Một bài gồm những gì

```
v3/
  registry.json            26 mã bài, tên, kiểu, thư mục (nguồn)
  failures.jsonl           sổ lỗi (nguồn)
  public.json              kết quả kiểm URL công khai (công cụ ghi)
  README.md SCOREBOARD.md SO-LOI.md scoreboard.json   sinh tự động
  kich-ban/                thao tác dùng chung theo phần mềm
  Bx-…/Cyy-…/
    bai.json               nội dung và đáp án cố định (nguồn duy nhất của bài)
    kich-ban.mjs           các bước bấm, gõ trên phần mềm thật và ca sai
    phieu.json             phiếu tính, chỉ khi bài cần (sinh phieu.xlsx)
    evidence/<mã lượt>/    run.json và ảnh; lượt lỗi cũng giữ
    evidence/doc-lap.json  kết quả phiên độc lập làm theo trang
    README.md              trang học, sinh từ bai.json và ảnh
```

Brief gợi ý khoảng 14 tệp mỗi bài (runbook, exercise, claim-card, page, manifest…). Ở đây gộp vào `bai.json` rồi sinh ra trang, để hướng dẫn chỉ có một nguồn. Nội dung brief yêu cầu vẫn đủ.

## Vòng làm một bài

`QUEUED → PREFLIGHT → TESTED_PASS / TESTED_FAIL → chạy lại → EVIDENCE_REVIEW → PAGE_READY → PUBLIC_VERIFIED`; kẹt thì `HOLD` kèm lý do và việc tiếp theo.

1. **Chốt đáp án trước.** Viết `expected` trong `bai.json` trước khi chạy, lấy từ khung V3.0. Chạy lệch thì tìm nguyên nhân, không sửa đáp án cho khớp.
2. **Thử kịch bản:** `npm run v3:chay -- V3.Bx.Cyy --ban <số> --nhap`. Xem từng ảnh.
3. **Chạy thật**, rồi **chạy lại** từ dữ liệu gốc với `--lam-lai`. Hai lượt đều phải đạt, có ca sai.
4. **Sinh trang:** `npm run v3`.
5. **Phiên độc lập** chỉ đọc trang học, làm lại trên phần mềm và làm cả phần “Đến lượt bạn”. Chỗ nào kẹt thì sửa trang rồi làm lại.
6. **Rà ảnh và lời hứa**, ghi `ra_soat` vào `bai.json`.
7. Gộp vào `main`, rồi `npm run v3:url` kiểm trang công khai.

Bảng tiến độ tự tính từ bằng chứng. Sửa `kich-ban.mjs` hoặc đáp án sau khi chạy thì bài tự quay về `RETEST_PENDING`.

## Chia lane

| Lane | Hệ thử riêng | Bài |
|---|---|---|
| L1 Công nghệ | Kiot bản 5, Kế Toán cho C03 | B1.C02, C03, C04, C05 |
| L2 Khách hàng | Cake | B2.C01–C05, B4.C01 |
| L3 Bán hàng | Kiot bản 1, bản 4 cho hoàn hàng | B3.C01–C05 |
| L4 Tăng trưởng | Kiot bản 2, bản 6 cho giao việc | B4.C02–C05, B5.C06 |
| L5 Nguồn vốn | Kế Toán | B1.C01, B5.C01–C05 |
| L6 Làm độc lập | Kiot bản 3, hoặc bản của lane đã xong | cả 26 bài, không đọc `bai.json`, `kich-ban.mjs`, `evidence/` |

- Mỗi lane chỉ ghi trong thư mục bài của mình. Phần dùng chung, sổ lỗi, git do người điều phối ghi.
- Bài bị giữ lại không chặn bài khác. Cùng một nguyên nhân sửa quá 3 vòng thì giữ lại và báo.
- Lỗi của phần mềm: ghi lại bước tái hiện, không vá tạm trong bài, không sửa repo phần mềm khi chưa được giao.

## Ranh giới

- Chỉ bản thử trên máy, dữ liệu giả. Không khách thật, không gửi tin, không thanh toán, không ghi sổ thật.
- Bấm và gõ như người dùng. API chỉ để nạp dữ liệu ban đầu và đối chiếu.
- Ảnh chụp từ màn hình thật. Khung đỏ vẽ trên bản sao; băm của ảnh gốc ghi trong `run.json`. Không sửa màn hình, không dùng ảnh tạo bằng AI.
- Không đưa khóa, mật khẩu, phiên đăng nhập vào repo hay ảnh.
- Phiên AI làm đạt không có nghĩa học viên làm đạt. G06 chỉ chấm với người thật.
- Không đổi `CANON/` và 36 mã SW. Mã `V3.Bx.Cyy` là mã lịch học.
