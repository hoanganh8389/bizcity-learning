# Hướng dẫn cho trợ lý AI

Đọc trước: [CANON/VISION.md](CANON/VISION.md), [CANON/AI-SAFETY-AND-DATA.md](CANON/AI-SAFETY-AND-DATA.md), [governance/RELEASE-GATES.md](governance/RELEASE-GATES.md). Cần chi tiết thì mở [CANON/MASTER-BRIEF.md](CANON/MASTER-BRIEF.md).

## Luật bất biến

1. Tầm nhìn dùng nguyên văn: "Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ."
2. Chương trình dạy chủ doanh nghiệp làm chủ, không phải khóa dùng AI hay lập trình.
3. Không sửa `CANON/` khi chủ dự án chưa yêu cầu.
4. Không đổi ID chapter, Small Win, fixture.
5. Không nâng `readiness` hay đặt `public_ready: true` khi thiếu bằng chứng và người duyệt. Bản giả lập không bao giờ là E2E.
6. Không bịa tính năng, giá, kết quả, trích dẫn hay nội dung pháp luật. Nguồn phải ghim commit.
7. Không đưa khóa, mật khẩu, dữ liệu cá nhân hay dữ liệu doanh nghiệp thật vào repo.
8. Tổng 60 giờ; kỹ thuật 10 đến 15%. Đổi phút ở chapter thì cập nhật `curriculum/index.yml`.
9. Không ghi công AI trong commit, pull request hay ghi chú phát hành.

## Nguồn của từng loại thông tin

| Việc | Tệp |
|---|---|
| Thứ tự, giờ, ánh xạ ID | `curriculum/index.yml` |
| Trạng thái bài | `sources/readiness.yml`, khớp với frontmatter |
| Commit nguồn | `sources/repo-registry.yml` |
| Nội dung lên web | `website/content-manifest.yml` |
| Bảng tiến độ (tự sinh, không sửa tay) | `governance/SCOREBOARD.md` |

Sau khi sửa: `npm run scoreboard`, rồi `npm run check`.
