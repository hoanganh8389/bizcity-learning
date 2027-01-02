<!-- Bản V3.0 chủ chương trình chốt 2027-01-02, chép nguyên văn; chỉ bỏ liên kết tới thư viện riêng. -->
# BIZCITY LEARNING — BUSINESS FIRST V3.0
## SKELETON HIỆN HÀNH — 5 module · 26 Small Win · 390 phút — 02/01/2027

**Trạng thái: CHỐT KHUNG V3.0 / PRODUCTION READINESS PENDING.** Anh Hoàng Anh xác nhận khung Business First phù hợp hơn và yêu cầu update skeleton V3. Dùng V3 làm nguồn ưu tiên cho thiết kế module, chapter, video, lab, Claim, marketing và backlog phục vụ khóa cơ bản. Chốt thiết kế không đồng nghĩa đã nghiệm thu repo, video, giảng dạy hoặc kết quả học viên.

**Vision:** Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ.

**Định hướng thay đổi theo yêu cầu anh Hoàng Anh:** không dạy chủ doanh nghiệp như quản trị hệ thống hoặc kế toán viên; CRM → POS → tăng trưởng từ CRM/POS → kế toán, nhìn được nguồn vốn và các cách gia tăng nguồn vốn. Hành trình: Own your Technology → Own your Customers → Own your Sales → Grow & Replicate → Own your Numbers & Capital. Học để có khách, bán hàng, tăng trưởng, quản lý/tăng vốn; phần mềm là phương tiện. Kế toán nằm cuối hành trình, không đòi hỏi làm sổ tay. Giữ 26 Small Win, 15 phút/chapter; chuyển slot thứ 6 từ module 3 sang module 5. Tổng 390 phút (6h30, không phải 20 giờ). Tọa độ Bx.Cxx V3 thay lịch V2; không đổi ID canon 36 SW. V3.0 là skeleton đang áp dụng cho việc biên soạn, thay V2.0 về lịch học, chủ đề và đối tượng từng module; bản V2 và ngân hàng 80 checkpoint là tư liệu lịch sử/nâng cao. Master Scoreboard V1.1 tiếp tục điều chỉnh phương pháp chấm, ngưỡng, quyền và hard gates; các bảng phân bổ/lịch V1.1 cũ không được dùng để override lịch V3. Phải preflight và pilot trước phát hành/dạy; chưa cập nhật repo.

## 1. Bảng kết quả cấp module

| Module | Insight chủ doanh nghiệp | Stakeholder cần chinh phục | Nền tảng | Asset mang về | Phút / SW |
|---|---|---|---|---|---:|
| B1 Làm chủ công nghệ | Nếu nhà cung cấp ngừng dịch vụ, tôi còn giữ khách/hàng/số của mình không? | Chính chủ | Sandbox đã setup, AI, bộ mẫu | Hệ thống riêng bản thử + phiếu tài sản/quyền | 75 / 5 |
| B2 Làm chủ khách hàng | Khách nào đang cần mua, ai đang chờ phản hồi, tôi có bỏ sót khách không? | Khách hàng | CRM Open Cake / Open CRM | Sổ khách hàng + pipeline/chăm sóc mẫu | 75 / 5 |
| B3 Làm chủ doanh số | Hôm nay bán bao nhiêu, còn hàng không, có thất thoát tiền không? | Khách mua/thu ngân/chủ | Open Kiot POS | Một ca bán hàng đã thử đối chiếu | 75 / 5 |
| B4 Tăng trưởng và nhân bản | Làm cách nào bán nhiều hơn cho khách cũ, tăng giá trị mỗi đơn và mở điểm bán mà không phụ thuộc tôi? | Nhân viên, khách cũ, đối tác mở điểm | CRM + POS (lab tách biệt nếu chưa sync) | Growth & Replication Playbook: ba đòn bẩy + SOP | 75 / 5 |
| B5 Làm chủ và gia tăng nguồn vốn | Tại sao bán được hàng vẫn thiếu tiền? Tiền đang nằm ở đâu và lấy vốn từ đâu để tăng trưởng? | Chủ, cổ đông, đối tác vốn | Open Kế Toán + capital planner | Bảng vốn, kế hoạch 30 ngày + bộ minh chứng vốn | 90 / 6 |
| **Tổng** | | | | **5 assets** | **390 / 26** |

B5 tích hợp 4 asset trước bằng các liên kết/chỉ mục, kèm quyền, scope và minh chứng; giữ tinh thần Value Passport của khung cũ dưới dạng tài sản tổng hợp, không bắt chủ doanh nghiệp học pháp lý/bảo hộ hay viết hồ sơ kỹ thuật trong lớp. Các bài IP/nhận diện, backup chuyên sâu, API/CLI, schema, deployment, MCP, test kỹ thuật, định khoản, Store Day integration và certification chuyển vào phụ lục nâng cao / Coach Track. Chủ doanh nghiệp vẫn được biết quyền dữ liệu, giới hạn app và biết khi nào phải nhờ kế toán/kỹ thuật. Không đổi mục tiêu tự chủ thành chỉ dùng SaaS.

## 1.1. Quy tắc dùng skeleton V3 cho mọi brief tiếp theo

- **Business-first:** mở bằng nỗi đau của chủ doanh nghiệp, không mở bằng tính năng hay thuật ngữ kỹ thuật. 1 câu hỏi kinh doanh → 1 thao tác → 1 kết quả → 1 minh chứng → 1 Claim.
- 5 module cố định theo chuỗi công nghệ → khách hàng (CRM) → doanh số (POS) → tăng trưởng/nhân bản (CRM + POS) → số liệu, vốn và cơ hội tăng vốn (Kế Toán). 5/5/5/5/6 Small Win, 75/75/75/75/90 phút. Không đưa kế toán/định khoản lên trước module 5. Chuẩn bị kỹ thuật trước lớp.
- Mỗi video chỉ minh họa một hành động trong phạm vi thực tế hoặc mẫu được dán nhãn; người chủ dành khoảng 7 phút tự làm. Một asset có thể giữ lại hoặc truy xuất lại, không đánh thành tựu bằng việc xem video.
- Đội nội dung dùng 5 nhóm asset trong bảng trên; mọi shot/worksheet/Claim gồm ID Bx.Cxx, curriculum_version: V3.0, stakeholder, giá trị, evidence, scope, expected/actual, lỗi/ngoại lệ, người duyệt. Mỗi bài có một KPI sau học hoặc đóng góp vào KPI module.
- Tách ba trạng thái: thiết kế đã chốt; chức năng/video readiness còn PENDING; học viên chưa có evidence UNKNOWN. Không dùng số dự báo làm điểm học viên; không dùng V2 IDs làm tiêu chí V3 nếu chưa remap.

## 2. Thiết kế hoạt động & chấm điểm dễ hiểu

15 phút: 1 phút hỏi câu hỏi thật và xem sản phẩm cuối; 4 phút video (mỗi video 1 hành động; chỉ màn hình đúng phiên bản); 7 phút người học bấm hoặc điền mẫu; 3 phút đối chiếu, giải thích lại, nộp một evidence và reviewer kiểm. Chuẩn bị tài khoản, role, fixture, reset, app sẵn sàng trước lớp; nếu quá 15 phút thì pilot điều chỉnh phạm vi/đưa setup ra ngoài, không bỏ gate. Không biến 15 phút thành video dài 15 phút. 

**3 ô người học thấy: Tôi làm được – Tôi kiểm được – Tôi có thể làm lại.** Master backend vẫn dùng đầy đủ MS01–MS07, G01–08, L1–5 từ Master V1.1. 5 tiêu chí L (mỗi 0/1/2): hiểu giá trị, tự tạo, kiểm đúng/sai, phân biệt quyền và phạm vi, làm lại/bàn giao; phải ≥9/10 và L2–5=2, G01–06 PASS đúng scope. Module chỉ claim nếu mọi SW PASS + asset đủ; lẻ đã đạt vẫn giữ; G07 trước công bố, G08 nếu claim công nhận bên ngoài. Không có evidence ghi UNKNOWN/HOLD. Q/E/S/V/L và hiệu quả D7/D30 chưa đo. Không gán điểm dự báo của V2 sang slot mới; review lại Q, đặc biệt lowtech, trước duyệt.

**Scoreboard kỹ thuật phục vụ đội quay (không hiện thông tin gây rối cho learner):** A = ứng viên app-led có test liên quan; B = app + worksheet, một phần evidence; C = worksheet/tài sản nghiệp vụ; D = chưa evidence chức năng đích (không có video demo thật nếu chưa đóng blocker). FE0–3/N/A và VR như audit V1.0. Trạng thái dưới đây là remap sơ bộ evidence của audit ngày 02/01, không phải audit mới, không có video READY hoặc learner PASS. Mọi bài cần dry-run/pilot. 

**Data story:** Một doanh nghiệp giả An Việt, gồm hồ sơ khách giả, ca POS độc lập và case sổ F001. Các lab tách riêng: CRM và POS gắn ID bằng worksheet nếu chưa sync, không giả lập số thực trên sổ. CRM sample read-only hoặc form mẫu: không lưu thông tin thật/gửi tin thật; Kiot độc lập bài SW009; kế toán v0.6.1 case F001. Mọi sheet phải hiển thị LAB/SIMULATED, scope và ngày. B5 sử dụng 100×100k mua, 60×150k bán (canon F001) — doanh thu 9m, thu 3m, AR6m, giá vốn6m, tồn40/4m, lãi gộp3m, tiền13m từ 20m đầu kỳ; AP0m, vốn lưu động vận hành 10m. Ca POS riêng 2×150k=300k, không nhập lẫn vào F001. Học viên không nhập dữ liệu thật hoặc thông tin cá nhân vào sandbox.

## 3. 26 chapter và video brief

### B1 — Làm chủ công nghệ (75 phút)
**Chinh phục chính mình: hệ thống không còn là hộp đen.** Người học không cài app tay, không dùng command line; 1 thao tác nhỏ thực tế, 1 quyền kiểm. Coach chuẩn bị sandbox có tên doanh nghiệp giả, đúng version.

| ID / Câu hỏi mở | Video 4 phút (nhìn và làm theo) | Asset / Expected & điều kiện Claim | Khả thi sơ bộ / evidence |
|---|---|---|---|
| B1.C01 Mở phần mềm mang tên doanh nghiệp mình | Mở link sandbox đã setup; đăng nhập tài khoản riêng; xem tên doanh nghiệp và phiên bản, thoát/mở lại | URL thử + config đúng, biết URL demo không đồng nghĩa sở hữu domain. Claim: Tôi mở được hệ thống của mình. | A FE3: audit K-01/02, L-03; chưa domain thật |
| B1.C02 Tôi đang sở hữu những gì? | Coach mở bảng 4 quyền: domain, VPS, admin, dữ liệu; learner tìm đúng thông tin và kiểm một quyền thật trong lab | Phiếu 4 quyền với owner/check/pending; phân biệt quyền truy cập với sở hữu, không lưu password. Claim: Tôi biết ai đang giữ tài sản và quyền. | B FE2: L-05, K-07; domain/VPS có thể pending |
| B1.C03 Tạo sản phẩm đầu tiên của tôi | Mở danh mục Kiot hoặc Kế Toán bản chuẩn bị; tạo/chỉnh một SKU mẫu với mã app sinh, tên/giá bán và kho | SKU thật trong lab, mở lại, kiểm mã. Nếu UI tạo SKU chưa pass dùng mẫu và ghi SIMULATED. Claim: Tôi có sản phẩm mình quản lý. | B FE2: KIO-01/L-06, L-03 lỗi UI SKU; cần preflight |
| B1.C04 Tôi có khách, có hàng, có phần mềm của mình | Điền canvas một trang: khách hàng ở CRM, đơn hàng ở POS, chứng từ/số ở Kế Toán; hỏi AI bằng tiếng Việt cho ví dụ và xác nhận đúng nguồn | Bản đồ hệ thống của mình, phân biệt dữ liệu/lab tách biệt, một câu hỏi nghiệp vụ. Không khẳng định đồng bộ. Claim: Tôi hiểu mỗi phần mềm giúp tôi làm gì. | C N/A: asset/AI dùng mẫu; không yêu cầu MCP |
| B1.C05 Lấy lại tài sản khi cần | Video: xuất/mở lại một file lab được preflight, hoặc backup được coach chuẩn bị và demo kiểm bản A/B; chọn người giữ bản sao và nơi lưu | Một bản export/backup evidence đã xác minh hoặc đường yêu cầu/support được ghi pending; không claim restore nếu chưa thử. Claim: Tôi biết cách giữ dữ liệu, ai giúp tôi lấy lại khi cần. | B FE2: L-05 backup/restore AI lab pass; preflight một thao tác đơn giản |

**Module claim:** 'Tôi có một hệ thống thử nghiệm của mình, biết các quyền/tài sản và đường giữ lại dữ liệu.' Không yêu cầu sở hữu tên miền/hạ tầng production đã hoàn tất trong lớp. Asset: ownership pack 1 trang + SKU/link. 

### B2 — Làm chủ khách hàng (CRM, 75 phút)
**Chinh phục khách hàng: không bỏ sót cơ hội, biết chăm sóc đúng người.** Không vào thuật ngữ phức tạp; dùng 3 contact giả: An (đang hỏi), Bình (đã mua), Chi (cần chăm sóc). CRM có UI sample/partial contact history/tag. Open CRM phụ thuộc WP/Zalo Brain, Cake preview khác sản phẩm; nếu read-only chưa an toàn, dùng template giả có cột tương ứng, học viên vẫn học nghiệp vụ. Không mở màn gửi thực/auto sync chưa nghiệm thu.

| ID / Câu hỏi mở | Video 4 phút | Asset / Expected & điều kiện Claim | Khả thi sơ bộ / evidence |
|---|---|---|---|
| B2.C01 Có bao nhiêu khách thuộc về doanh nghiệp tôi? | Mở danh sách CRM sample; điền thêm một contact giả trong template hoặc sandbox đã test, đánh dấu nguồn giới thiệu/opt-in | Sổ 3 khách giả, mỗi contact có ID, nguồn, consent được hỏi; không nhập PII thật. Claim: Tôi có danh sách khách do mình quản lý. | B FE1–2: CA-02/CRM-01, contact write phải test |
| B2.C02 Khách nào đang muốn mua gì? | Xem lịch sử/contact/tag, chọn nhu cầu An đang hỏi SKU A, phân loại mới/đang hỏi/đã mua | 3 tag/trạng thái đúng, một nhu cầu rõ; thử contact không có dữ liệu thì ghi chưa biết. Claim: Tôi biết ai đang cần mua. | B FE2: Cake read/tag/history từng thử; tránh lẫn contact |
| B2.C03 Đừng để mất một khách vì quên trả lời | Tạo phiếu việc theo khách: cần trả lời gì, ai phụ trách, khi nào; soạn phản hồi AI từ thông tin mẫu và tự duyệt | Một việc chăm khách có owner, deadline và bản nháp đúng nguồn; không gửi tin thật. Claim: Tôi không để khách bị bỏ quên. | B FE1: pipeline/task docs, hẹn/gửi chưa prove; sheet fallback |
| B2.C04 Chăm đúng khách, đúng thời điểm | Lọc/chọn 2 nhóm khách giả (đang hỏi vs đã mua), viết hai tin chăm sóc khác nhau; check consent và loại người từ chối | 2 nhóm + 2 lời nhắn draft, exclude opt-out, người học giải thích lý do chọn. Claim: Tôi có cách chăm khách phù hợp. | B FE2: read/tag preview + sheet; không campaign gửi thật |
| B2.C05 Nhìn được cơ hội bán hàng mỗi ngày | Trên board mẫu 3 khách, đếm 1 đang hỏi, 1 đã mua, 1 cần chăm; đánh dấu một việc ưu tiên ngày mai | Board/pipeline 3 khách + 1 next action; số lượng theo cohort, không dự đoán doanh thu thật. Claim: Tôi nhìn thấy cơ hội không bị bỏ sót. | B FE1: CRM pipeline docs/sample; worksheet nếu chưa test |

**Module claim:** 'Tôi quản lý được danh sách khách và biết ai cần chăm sóc tiếp.' Asset: CRM customer book/board có nguồn, consent, next action. KPI D7: % contact có nhu cầu/next action/consent status trong tập người dùng có quyền (mẫu số cụ thể); không hứa tăng doanh số.

### B3 — Làm chủ doanh số (POS, 75 phút)
**Chinh phục khách mua và nhân viên bán hàng: bán hàng đơn giản, số và tiền đúng.** Ưu tiên Open Kiot standalone, ca SW009 đã có test trước audit; test reset learner, UI/role và các ca mới trước quay. Không nhập hóa đơn thuế thật hoặc đồng bộ sang kế toán chưa nghiệm thu.

| ID / Câu hỏi mở | Video 4 phút | Asset / Expected & điều kiện Claim | Khả thi sơ bộ / evidence |
|---|---|---|---|
| B3.C01 Bán đơn hàng đầu tiên | Mở Quầy Q1/Mở ca 500k; tìm SKU A, bán 2×150k, khách đưa500k, trả200k, xem đơn | Đơn300k, thanh toán tiền mặt đúng; ID đơn thật lab; không chạy thanh toán thật. Claim: Tôi tự bán được một đơn. | A FE3: L-06 SW009 |
| B3.C02 Bán xong còn bao nhiêu hàng? | Mở kho/đơn vừa bán, 100→98; thử lập số lượng vượt tồn ở ca reset | Tồn98, ca 99 vượt tồn phải được chặn (nếu build lệch HOLD); so ID. Claim: Tôi biết hàng nào còn và tránh bán quá tồn. | A FE3: L-06 |
| B3.C03 Khách nào mua gì, mua bao nhiêu? | Mở đơn 300k; gắn ID contact giả bằng worksheet, chọn nguồn CRM nếu có; lọc/kiểm một đơn | Đơn đúng 300k, ID khách giả & consent/source rõ; liên kết manual không phải sync CRM. Claim: Tôi biết khách đã mua gì. | B FE2: L-06, KIO-04 no connector, CA-02 |
| B3.C04 Khi khách đổi trả, số hàng và tiền phải đúng | Từ đơn gốc, trả 1×150k trên fixture đã preflight, kiểm chứng từ trả hoặc mô phỏng; check vượt số lượng phải HOLD | Return 150k, số hàng/tiền điều chỉnh theo chính sách đã kiểm; không dùng live nếu guard fail; không claim ledger sync. Claim: Tôi biết kiểm việc đổi trả. | B FE2: KIO-02 returns 50/52; audit L-10 lỗi trả quá lượng ở kế toán |
| B3.C05 Chốt ca: hôm nay tôi thực thu bao nhiêu? | Ca riêng SW009 chỉ bán không trả: mở tiền đầu500k, bán300k → 800k expected; đếm500k lệch−300k rồi đếm800k; mở danh sách đơn | Phiếu chốt ca/expected/actual và ngoại lệ hoặc pass; không biến doanh thu toàn doanh nghiệp thành tiền mặt ca. Claim: Tôi kiểm được tiền của một ca bán. | A FE3: L-06 |

**Module claim:** 'Tôi tự bán được hàng, xem tồn và kiểm soát được một ca.' Asset: order ID, stock check, return check, close ca example. KPI D7: số ca thực tế tự kiểm trên số ca trong scope; chỉ đo khi được phép.

### B4 — Tăng trưởng và nhân bản (CRM + POS, 75 phút)
**Chinh phục khách cũ, đội ngũ và đối tác mở điểm bán:** mua lại, giá trị mỗi đơn, năng suất nhân viên, khả năng lặp lại. Không cần viết code. Mỗi Small Win tạo một kế hoạch thử nghiệm nhỏ có KPI, không khẳng định tăng trưởng đã đạt trên dữ liệu giả.

| ID / Câu hỏi mở | Video 4 phút | Asset / Expected & điều kiện Claim | Khả thi sơ bộ / evidence |
|---|---|---|---|
| B4.C01 Làm sao khách cũ quay lại? | CRM sample/worksheet lọc khách không mua trong 30 ngày (giả sử 2/5), soạn đề nghị mua lại tự nguyện; loại deny | Danh sách 2/5 giả, mục tiêu đo tỷ lệ quay lại theo cohort và deadline, draft; không gửi thật. Claim: Tôi xác định được nhóm khách cũ cần chăm. | B FE1–2: tag/history, lọc tiêu chí/opt-out cần test |
| B4.C02 Bán thêm cho mỗi khách thay vì tìm khách mới | POS xem đơn 150k; thiết kế gợi ý món bổ sung 50k, so 150k→200k nếu khách chọn; tính AOV của 2 đơn giả 150k và 200k =175k; nói rõ chi phí/không ép | Một kịch bản bán bổ sung + KPI trung bình giá trị đơn + giả định; không tuyên bố tăng lợi nhuận vì chưa biết cost. Claim: Tôi biết cách thử tăng giá trị mỗi đơn. | B FE2: Kiot sale tested, combo rule chưa xác minh; worksheet |
| B4.C03 Tạo lý do để khách mua lần tiếp theo | Chọn rule đơn đã thanh toán đủ điều kiện 100k=1 điểm floor; đơn300k=3; trả150k còn1, giảm2; ghi ledger giả/replay không cộng thêm | Rule + test point/return/consent/replay; nếu native loyalty chưa qua exact test, chỉ claim chính sách mẫu. Claim: Tôi biết xây quyền lợi khách có thể kiểm. | B FE2: KIO-02 loyalty 23/23, exact rule chưa verify |
| B4.C04 Tôi không ở cửa hàng, nhân viên vẫn làm đúng | Dựa trên ca POS thật tạo checklist 3 việc: bán/xem tồn/chốt ca; phân công owner; bạn học được giao tài khoản scope đã test hoặc worksheet phân vai | SOP 1 trang, ai/việc/kỳ/done; peer thử một thao tác và báo lệch. Không claim role enforcement nếu chưa test direct deny. Claim: Tôi bàn giao được một quy trình. | B FE2: L-06/05, peer chưa pilot |
| B4.C05 Mở thêm một điểm bán cần điều gì? | So mẫu hai quầy/cửa hàng giả với doanh số, số đơn, ca đã chốt; lập readiness 3 việc: hàng/nhân sự/kiểm tiền; dùng AI gợi ý một thử nghiệm tuần tới và kiểm lại | Growth & replication playbook: 3 đòn bẩy C01–03, SOP C04, hai điểm mẫu (chưa real sync), owner+KPI tuần tới. Claim: Tôi biết điều kiện trước khi nhân bản. | C N/A: quản trị/worksheet; không claim multi-store thực |

**Module claim:** 'Tôi có kế hoạch tăng khách mua lại, tăng giá trị đơn và bàn giao quy trình cho đội ngũ.' KPI D7/D30: khách mua lại/mẫu số, giá trị đơn đủ điều kiện, % ca tự chốt, một thử nghiệm có owner; phân biệt tăng doanh thu và tăng lãi.

### B5 — Làm chủ và gia tăng nguồn vốn (Open Kế Toán, 90 phút)
**Chinh phục chủ/cổ đông/đối tác vốn:** biết tiền đang ở đâu, vốn có thể quay nhanh ra sao, nguồn vốn nội bộ và bên ngoài khác nhau thế nào. Không đào tạo hạch toán TK, debit/credit, lập báo cáo pháp định hay tính thuế trong lớp. Bắt đầu bằng 7 số của một case thật đã ghi nhận API F001 và worksheet giản lược. Không cam kết tăng vốn, cấp vốn, hoặc tư vấn vay cụ thể.

| ID / Câu hỏi mở | Video 4 phút | Asset / Expected & điều kiện Claim | Khả thi sơ bộ / evidence |
|---|---|---|---|
| B5.C01 Tôi bán được bao nhiêu và thật sự còn bao nhiêu tiền? | Mở báo cáo đã xác minh đúng kỳ Open Kế Toán, đọc doanh thu9m, thực thu3m, AR6m, giá vốn6m, lãi gộp3m, tồn4m, tiền cuối13m; không giải mã TK | Bảng 7 số từ nguồn, phân biệt doanh thu/thu tiền/lãi gộp; không gọi lãi gộp là lãi ròng. Claim: Tôi đọc được số vận hành quan trọng. | A FE3: L-04/09, test API ; UI/kỳ cần dry-run, B nếu chỉ API |
| B5.C02 Vốn của tôi đang nằm ở đâu? | Từ tiền đầu20m, mua10m, thu3m→tiền13m; mở tồn4m, phải thu6m, AP0; tài sản giản lược23m; vốn lưu động vận hành 4+6−0=10m, không phải tổng vốn chủ sở hữu | Bản đồ vốn tiền13/tồn4/AR6/AP0, ba nguồn/kỳ; giải thích tiền nằm trong kho và công nợ. Claim: Tôi biết vốn đang ở đâu. | A FE3: L-04/05/09; UI thật phải preflight |
| B5.C03 Tăng tiền sẵn có mà chưa cần vay | Dùng công nợ6m: giả định thu thêm4m khoản phải thu đúng hạn, tiền17m, AR2m, tổng tài sản không đổi; sau đó chọn một khoản đến hạn và cách nhắc lịch sự | Cash release worksheet: 13→17m; AR6→2m; không phát sinh lợi nhuận mới; loại khoản chưa đến hạn/đang tranh chấp khỏi cam kết. Claim: Tôi biết thu hồi vốn bị chiếm dụng để có dòng tiền. | B FE2: nguồn AR thật, kế hoạch thu là simulation |
| B5.C04 Quay vòng vốn nhanh hơn, tạo thêm lợi nhuận | Ca độc lập: tồn4m, bán nửa số hàng có GV2m với giả định doanh thu3m, thu ngay3m; tiền13→16m, tồn4→2m, lãi gộp tăng1m trước chi phí; so với giữ tồn và kế hoạch CRM/POS mua lại; chỉ bán giá phù hợp, không bán bằng mọi giá | Bảng trước/sau, giả định bán được, tách vốn giải phóng khỏi phần lãi; không cộng với C03 như kết quả thực; xác định KPI vòng quay/tồn và chi phí cần kiểm. Claim: Tôi hiểu tăng dòng tiền và tăng giá trị qua kinh doanh. | B FE2: cost & stock F001, scenario là mô phỏng |
| B5.C05 Tôi có thể huy động vốn bằng cách nào? | Mở ma trận 5 nguồn: giữ lại lợi nhuận thực tế sau nghĩa vụ, góp thêm vốn chủ/đối tác, tín dụng nhà cung cấp, vay phù hợp dòng tiền, thu hồi vốn nội bộ; so tiền vào/ra, nghĩa vụ, quyền, chi phí/rủi ro. Học viên chọn hai cách để tiếp tục khảo sát, không ký cam kết | Bảng 5 nguồn, 2 lựa chọn có điều kiện và rủi ro, ví dụ giả 5m góp thêm ≠ doanh thu/lãi; vay 5m tăng cash và nợ cùng lúc, cần kiểm khả năng trả/điều khoản. Claim: Tôi hiểu khác biệt giữa vốn tự có, dòng tiền giải phóng và vốn huy động. | C N/A: giáo dục bảng phương án, không tư vấn tài chính cá nhân/chấp thuận vốn |
| B5.C06 Kế hoạch tăng vốn 30 ngày của doanh nghiệp tôi | Điền mẫu capital plan: số hiện có, nhu cầu vốn giả 5m, 1 hành động nội bộ (thu đúng hạn/giảm tồn), 1 phương án ngoại bộ cần xác minh, deadline/owner, kiểm dòng tiền và chi phí; gắn 4 assets B1–B4 + 7 số/source vào hồ sơ private/public; nêu gap, không chia sẻ thật | Capital plan & Business Value Passport mini: nguồn, đích, dòng tiền trả/điều kiện, risk, 1 KPI D30, link minh chứng, kiểm quyền. Không claim đã tăng vốn, được định giá/được cấp vốn hay đã kiểm toán. Claim: Tôi có kế hoạch rõ ràng để quản lý và tiếp tục gia tăng nguồn vốn. | C N/A: planner + pack, evidence từ B1–5; không cần native data room |

**Module claim:** 'Tôi biết tiền và vốn đang nằm ở đâu, biết phân biệt cách giải phóng vốn lưu động, tạo lợi nhuận và huy động vốn, có kế hoạch 30 ngày để khảo sát/thực hiện.' Asset: Capital map + Capital Playbook + mini Value Passport. Chủ doanh nghiệp mời kế toán/đối tác có chuyên môn kiểm số thực, điều khoản/hồ sơ/gearing/khả năng trả nợ trước quyết định thực tế; bài học không đảm bảo vốn.

## 4. B5 — cách trình bày vốn bằng ngôn ngữ chủ doanh nghiệp

| Đòn bẩy | Câu hỏi chủ cần hỏi | Điều không được đánh đồng |
|---|---|---|
| Thu công nợ đúng hạn | Khách nào còn nợ và có thể thu theo cam kết? | Thu nợ chuyển AR thành tiền; không tăng doanh thu/lãi mới. |
| Tồn kho | Hàng nào bán được, hàng nào chậm, hạn chế mua thừa? | Bán tồn về tiền; lợi nhuận phụ thuộc giá và chi phí, không phải toàn bộ tiền thu. |
| Tăng lợi nhuận giữ lại | Bán lại/upsell có lãi sau chi phí không, có thực tiền và quyền giữ lại không? | Lãi gộp không phải lợi nhuận ròng hoặc tiền sẵn có. |
| Góp vốn | Đối tác/chủ muốn tham gia bao nhiêu, quyền và nghĩa vụ thế nào? | Góp vốn không phải doanh thu, có thể chia sẻ quyền. |
| Tín dụng nhà cung cấp | Có điều khoản thanh toán sau phù hợp, điều kiện/chi phí/đến hạn thế nào? | Không phải vốn miễn phí; phát sinh nghĩa vụ phải trả. |
| Vay | Dòng tiền đủ trả gốc/lãi? Điều khoản và rủi ro là gì? | Tiền vay tăng tiền và nợ, không tự tăng vốn chủ sở hữu. |

Mọi con số bài học là đơn vị triệu đồng, case đơn giản, không có chi phí khác/thuế đã tính trong case; không suy ra lợi nhuận ròng 3m. Đồ họa cho B5: 13m tiền +4m hàng +6m phải thu, đối chiếu 23m tài sản giản lược và kỳ; chỉ mô tả vốn lưu động vận hành 10m. Kế hoạch 30 ngày chọn 1–2 đòn bẩy, kiểm số thật và điều kiện trước triển khai, không đưa khuyến nghị tín dụng cụ thể.

## 5. Scoreboard remap & thứ tự ưu tiên sản xuất

| Module | A ứng viên app | B kết hợp | C tài sản/mẫu | D blocker chương trình | Tổng | Learner/VR |
|---|---:|---:|---:|---:|---:|---|
| B1 | 1 | 3 | 1 | 0 | 5 | UNKNOWN/PENDING |
| B2 | 0 | 5 | 0 | 0 | 5 | UNKNOWN/PENDING |
| B3 | 3 | 2 | 0 | 0 | 5 | UNKNOWN/PENDING |
| B4 | 0 | 4 | 1 | 0 | 5 | UNKNOWN/PENDING |
| B5 | 2 | 2 | 2 | 0 | 6 | UNKNOWN/PENDING |
| **Tổng** | **6** | **16** | **4** | **0** | **26** | **0 claim đã đo** |

D=0 trong lịch bắt buộc không có nghĩa hai blocker V2 đã được sửa: QR Product Passport và liên thông CRM–POS–Kế Toán đầy đủ chuyển thành mục phát triển/bonus, không còn điều kiện bắt buộc cho chủ DN hoàn khóa; nếu muốn claim tính năng thật thì phải đóng blocker. Các B có FE1/FE2 chỉ quay app phần đã xác minh, fallback worksheet đúng scope. Mọi video app cần version, fixture, shot path, negative test, independent user dry-run. Không thay đổi trạng thái repo.

### Thứ tự quay theo hiệu quả/thực tế
1. B3.C01/02/05 trên Kiot + B1.C01 + B5.C01/02 Kế Toán sau UI/API smoke. Chứng minh phần mềm có thể tạo kết quả, không chờ full CRM integration.
2. B2 CRM: trước mắt template/CRM read-only demo an toàn; chạy acceptance contact create/tag/history/task/pipeline trên bản được chọn. Nếu UI preview không qua, quay mẫu CRM rõ lab và không claim auto-send/CRM function. Mục B2 là điểm cần ưu tiên nâng sản phẩm.
3. B4 growth: quay ví dụ đơn/khách đã có, worksheet AOV/cohort/loyalty, thử SOP thực. Đóng exact loyalty/return rule khi muốn app-led.
4. B5 capital: ghi một màn báo cáo nguồn thật, bảng 7 số cùng ngày, bản đồ vốn, worksheet scenario 30 ngày; test kiến thức phân biệt doanh thu/lãi/dòng tiền/nguồn vốn. Không ép học viên hạch toán.
5. Dựng 26 clip 4 phút (tổng mục tiêu 104 phút footage nội dung, không tính setup/take lại), phụ đề tiếng Việt; quay 1–2 clip trước, pilot chủ DN không có nền code/kế toán, đo từng chapter thực 15p; giữ HOLD nếu không tự làm/giải thích. 

## 6. Handoff đội đào tạo/đội code
- P0: sandbox từng learner, clicks stable, data reset, 1 asset template/chapter, role và source/lab provenance, không PII; pin phiên bản.
- P0: CRM sample/contact list/tag/history/next-action pipeline acceptance có lọc consent; tránh lỗi chuyển contact lẫn draft; không coi mock là app; chỉ cần chức năng nhỏ phục vụ B2, không phải build CRM toàn diện.
- P0: Kiot SW009 reproduce, return guard/replay, loyalty rule opt-in kết hợp refund; kiểm đúng role; không tự sync sang sổ.
- P0: Kế Toán F001 source thực vs mock, report/kỳ/costing, 7 số, AR, AP, tồn và cash; UI report dễ đọc cho chủ, đừng bắt dùng API. B5 nếu UI chưa pass cho coach nạp sẵn và learner dùng bản export nguồn thật hoặc worksheet, dán nhãn.
- P1 bonus: QR Product Passport, CRM–POS–Kế Toán integration/Store Day gate; core không ghi sổ trùng; có acceptance riêng. Bỏ khái niệm technical ra khoá cơ bản, không bỏ các nguyên tắc tin cậy trong code.
- P1: Coach Track tự cài VPS, API/MCP, backup/restore, test, định khoản, bảo hộ, recognition; link tài liệu cũ theo SW canon. Học viên core có quyền yêu cầu hỗ trợ và tự làm các thao tác quản trị phù hợp.
- Đo D7/D30: có bằng chứng dùng CRM, tự chốt ca, thử growth, lập capital plan; chỉ thu thập tổng hợp có quyền. Giữ North Star của Master: số DN unique tự áp dụng có xác minh. Không đo success bằng video xem hết.

## 7. Nguồn và crosswalk
- Curriculum [V2.0] và Master Scoreboard V1.1 (tài liệu đã lưu trong BizCity Đào tạo). V3.0 là lịch đã chốt, thay lịch và hook V2, không ghi đè phiên bản lịch sử, không chuyển các Q/E dự báo V2 thành điểm V3.
- Repo audit `BIZCITY-LEARNING-26-SMALLWINS-REPO-AUDIT-VIDEO-BRIEF-V1.0.md` ngày 02/01/2027. Các nhãn K-xx, KIO-xx, CA-xx, CRM-01, L-xx tham chiếu section 7 index trong file audit có pinned links. Chưa chạy lại repo trong lần xây lại curriculum. Cập nhật brief video theo V3 trước production, không dùng ID V2 để chấm V3.
- Crosswalk canon ứng viên: B1 SW001/003/007/008/011; B2 SW010/013/017; B3 SW009/021/022; B4 SW010/013/025/029/035; B5 SW019–024/026/036. Đây là ánh xạ tò mò để tái dùng tài liệu, không ghi nhận canon thay đổi, không khẳng định tất cả SW canon PASS.
- [Bizcity Learning source registry](https://github.com/hoanganh8389/bizcity-learning/blob/0740b56dfdf723508456e753cd5ea252658c5d75/sources/repo-registry.yml); [F001](https://github.com/hoanganh8389/bizcity-learning/blob/0740b56dfdf723508456e753cd5ea252658c5d75/cases/AN-VIET/fixtures/F-001.csv); [SW009 Kiot evidence](https://github.com/hoanganh8389/bizcity-learning/blob/0740b56dfdf723508456e753cd5ea252658c5d75/smallwins/SW-009/evidence/2027-01-01-kiot-doc-lap.md); [Open Cake phase020](https://github.com/hoanganh8389/open-cake/blob/d0a34f13022d60b3a2a4dbbcefee4dfac3aa58dd/docs/phases/PHASE-020-CARE-COMMERCE-DOC-LAP-LIEN-THONG/README.md); [Kiot CRM integration status](https://github.com/hoanganh8389/open-kiot/blob/eddc26a5c2913b447e62a91cc75995603c2c21df/docs/huong-dan/noi-crm.md); [Kế Toán data sources](https://github.com/hoanganh8389/open-ketoan/blob/7e652a00b6f3dcfb62a0f467922971ec601f045c/docs/huong-dan/nguon-du-lieu.md).

**Triết lý V3:** Người chủ không cần biết lập trình hay làm kế toán để nhận ra lợi ích; cần hiểu khách, tự bán thử, biết cách tăng trưởng và quản lý nguồn vốn, bằng chứng đủ tin cậy để ra quyết định. 26 Small Win là hành trình phát triển doanh nghiệp chứ không phải 26 chức năng kỹ thuật.

**Changelog 02/01/2027 — chốt skeleton V3.0:** Xác nhận hướng Business First và khóa trật tự 5 module, 26 Small Win, 390 phút; giữ phương pháp chấm Master V1.1, chuyển các điều kiện/hoạt động chuyên sâu sang Coach Track. Chỉ thay trạng thái và nguyên tắc áp dụng, không nâng điểm hay trạng thái nghiệm thu.
