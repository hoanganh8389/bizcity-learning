<!-- Sinh từ ai/ và goi/ bằng tools/v3/sinh.mjs, không sửa tay. -->
# Trợ lý AI trong khóa V3.1

2/21 công thức dùng được ngay, 2 công thức chờ phát hành, 17 công thức chưa thử. Bài nào cũng làm tay được trọn vẹn.

Trạng thái tính từ [bằng chứng](ai/evidence/): đổi câu lệnh sau khi chạy thì công thức tự về “chưa thử”.

## Các cổng M0–M5

| Cổng | Trạng thái | Căn cứ |
|---|---|---|
| M0 Kiểm kê | Một phần | 26 lệnh đọc đã dò trên cả ba app. Chưa lập bảng quyền đầy đủ cho lệnh ghi. |
| M1 Đọc | Một phần | 3/3 app đọc được trong một phiên trợ lý ở bản thử; không khoá và khoá sai đều bị từ chối. Open Cake và Open Kiot chờ gộp PR. Chưa thử sai chi nhánh, sai đơn vị. |
| M2 Đề xuất có xác nhận | Chưa | Chưa thử. |
| M3 Một chuỗi khách, bán, kế toán, tài chính | Chưa | Ba bản thử chưa nối đồng bộ: khách ở Open Cake chưa khớp mã với Open Kiot, đơn chưa sang kế toán. |
| M4 21 công thức trong trang học | Một phần | 2/21 dùng được, 21/21 đã soạn. |
| M5 Gói phát hành | Chưa | Chờ bộ cài chung và bản phát hành của ba module. |

## 21 công thức

| Bài | Việc | Trạng thái | Căn cứ | Còn thiếu |
|---|---|---|---|---|
| B2.C01 Gom khách hàng về một danh sách của doanh nghiệp | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B2.C02 Tiếp cận nhiều khách hơn mà không phải làm từng việc từ đầu | Đọc, soạn nháp | Chờ phát hành | [Đúng trên nhánh feat/mcp-doc, PR open-cake 80; chờ gộp và phát hành.](ai/evidence/B2.C02.json) | — |
| B2.C03 Không bỏ sót tin nhắn, không quên lịch hẹn | Đọc | Chưa thử | Việc chăm sóc có hạn và người phụ trách chưa có trong phần mềm. | Việc chăm sóc có hạn và người phụ trách chưa có trong phần mềm. |
| B2.C04 Chăm đúng khách, đúng lúc để họ quay lại | Đọc, soạn nháp | Chưa thử | Chưa nối được khách ở Open Cake với đơn bán ở Open Kiot. | Chưa nối được khách ở Open Cake với đơn bán ở Open Kiot. |
| B2.C05 Đo năng suất CRM và nhìn thấy cơ hội bán hàng | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B3.C01 Tự bán được đơn hàng đầu tiên | Đọc | Chờ phát hành | [Đúng trên nhánh feat/mcp-doc, PR open-kiot 354; chờ gộp và phát hành.](ai/evidence/B3.C01.json) | — |
| B3.C02 Biết hàng nào còn để không bỏ lỡ đơn | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B3.C03 Tăng giá trị mỗi đơn và tạo cơ hội khách quay lại | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B3.C04 Không thất thoát tiền khi đổi trả | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B3.C05 Chốt ca để biết hôm nay bán được bao nhiêu | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B4.C01 Một đơn hàng đi từ quầy tới sổ sách thế nào? | Đọc | Chưa thử | Hai bản thử chưa nối đồng bộ: trợ lý mới đọc được trạng thái “chưa nối”. | Hai bản thử chưa nối đồng bộ: trợ lý mới đọc được trạng thái “chưa nối”. |
| B4.C02 Bán nhiều nhưng thực sự lãi bao nhiêu? | Đọc | Dùng được | [Đúng trên Open Kế Toán v0.6.1.](ai/evidence/B4.C02.json) | — |
| B4.C03 Tiền đang bị lãng phí ở đâu? | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B4.C04 Bớt nhập lại và đối chiếu thủ công mỗi ngày | Đọc | Chưa thử | Lập chứng từ nháp có xác nhận chưa chạy thử; hai bản thử chưa nối đồng bộ. | Lập chứng từ nháp có xác nhận chưa chạy thử; hai bản thử chưa nối đồng bộ. |
| B4.C05 Mỗi ngày kiểm một lần, không đợi cuối tháng | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B5.C01 Làm sao để doanh nghiệp có hồ sơ tài chính đáng tin? | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B5.C02 Dòng tiền và vốn của tôi đang nằm ở đâu? | Đọc | Dùng được | [Đúng trên Open Kế Toán v0.6.1.](ai/evidence/B5.C02.json) | — |
| B5.C03 Thu hồi tiền của mình trước khi tìm vốn mới | Đọc, soạn nháp | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B5.C04 Làm thế nào để cùng số vốn quay vòng hiệu quả hơn? | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B5.C05 Tôi có những cách huy động vốn nào? | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |
| B5.C06 Tận dụng nguồn vốn để doanh nghiệp mạnh hơn | Đọc | Chưa thử | Chưa chạy trợ lý với câu lệnh này. | — |

## Câu lệnh

### B2.C01 Gom khách hàng về một danh sách của doanh nghiệp

> Liệt kê khách mẫu trong Open Cake theo nguồn. Với mỗi khách cho tôi biết đã có căn cứ được phép liên hệ hay chưa rõ. Không gộp khách trùng, chỉ nêu cặp nghi trùng để tôi kiểm.

Trợ lý làm: Đọc danh sách khách, chia theo nguồn, đánh dấu người chưa rõ quyền liên hệ. Bạn tự kiểm: Mở màn Danh bạ, đếm lại số khách và mở thử một hồ sơ.

Công cụ: `cake.contact.list`, `cake.contact.timeline`

### B2.C02 Tiếp cận nhiều khách hơn mà không phải làm từng việc từ đầu

> Trong Open Cake, tìm khách mang nhãn "Đang hỏi" và bỏ khách có nhãn "Từ chối nhận tin". Cho tôi danh sách còn lại, kèm lý do bỏ ai. Soạn cho mỗi người một lời nhắn ngắn, gọi đúng tên, để tôi tự đọc lại. Không gửi tin.

Trợ lý làm: Lọc khách theo nhãn, bỏ người từ chối nhận tin, soạn lời nhắn nháp cho từng người. Bạn tự kiểm: Mở màn Danh bạ, lọc nhãn “Đang hỏi”: bốn người, trừ một người từ chối còn ba. Hộp thư không có tin nào mới gửi đi.

Công cụ: `cake.contact.list`, `cake.conversation.list`, `cake.message.list`

### B2.C03 Không bỏ sót tin nhắn, không quên lịch hẹn

> Trong Open Cake, khách nào đang chờ trả lời? Xếp người chờ lâu nhất lên đầu, tóm tắt họ hỏi gì và đề xuất việc cần làm. Không gửi tin, không giao việc thay tôi.

Trợ lý làm: Đọc hội thoại chưa trả lời, xếp theo thời gian chờ. Bạn tự kiểm: Mở Hộp thư, lọc chưa trả lời, so số người và mở người đứng đầu.

Công cụ: `cake.conversation.list`, `cake.message.list`

### B2.C04 Chăm đúng khách, đúng lúc để họ quay lại

> Tìm khách cũ trong Open Cake đã từng mua mà chưa quay lại. Bỏ người từ chối nhận tin. Soạn cho mỗi người một lời hỏi thăm để tôi duyệt. Ai không đủ dữ liệu thì ghi “chưa rõ”. Không gửi tin.

Trợ lý làm: Đọc khách và đơn đã mua, soạn lời hỏi thăm nháp. Bạn tự kiểm: Mở hồ sơ từng khách, kiểm lần mua cuối trước khi dùng lời nhắn.

Công cụ: `cake.contact.list`, `cake.order.list`, `cake.contact.timeline`

### B2.C05 Đo năng suất CRM và nhìn thấy cơ hội bán hàng

> Đếm trong Open Cake hôm nay: bao nhiêu khách, bao nhiêu hội thoại đang chờ trả lời, khách nào đang hỏi mua. Chỉ dùng số đọc được. Tôi sẽ tự điền thời gian làm tay và thời gian làm với bạn vào phiếu.

Trợ lý làm: Đếm khách, hội thoại chờ và cơ hội đang hỏi mua. Bạn tự kiểm: So số đếm với màn Danh bạ và Hộp thư, rồi mới điền phiếu đo.

Công cụ: `cake.contact.list`, `cake.conversation.list`

### B3.C01 Tự bán được đơn hàng đầu tiên

> Trong Open Kiot, quầy QUAY1: tìm giá và số còn bán được của SP-A, rồi đọc đơn tôi vừa bán hôm nay. Cho tôi mã đơn, số lượng, tổng tiền, tiền khách trả và cho biết tồn SP-A có khớp với đơn không, biết trước khi bán có 100 cái.

Trợ lý làm: Đọc giá, số còn bán được và đơn bạn vừa bán; đối chiếu tồn với đơn. Bạn tự kiểm: Mở danh sách đơn ở quầy, tìm đúng mã đơn: 2 cái, 300.000đ. Ô tồn SP-A còn 98.

Công cụ: `kiot.sale.search_items`, `kiot.sale.list`, `kiot.sale.get`

### B3.C02 Biết hàng nào còn để không bỏ lỡ đơn

> Trong Open Kiot, quầy QUAY1: liệt kê mặt hàng còn bao nhiêu, mặt hàng nào sắp hết. Đọc đơn vừa bán và giải thích tồn thay đổi vì đơn nào. Không sửa kho.

Trợ lý làm: Đọc số còn bán được và nối với đơn vừa lập. Bạn tự kiểm: So số còn lại với màn bán hàng, trước và sau đơn.

Công cụ: `kiot.sale.search_items`, `kiot.sale.items_now`, `kiot.sale.list`, `kiot.sale.get`

### B3.C03 Tăng giá trị mỗi đơn và tạo cơ hội khách quay lại

> Khách ở quầy QUAY1 đang mua SP-A. Trong Open Kiot, tìm mặt hàng còn bán được để gợi ý mua kèm, so tổng tiền giỏ có và không có món kèm. Không thêm vào giỏ, không hứa lãi nếu không có giá vốn.

Trợ lý làm: Đọc giá và tồn, so giá trị hai giỏ hàng. Bạn tự kiểm: Tự cộng lại hai giỏ trên phiếu, rồi quyết định có gợi ý hay không.

Công cụ: `kiot.sale.search_items`, `kiot.sale.items_now`

### B3.C04 Không thất thoát tiền khi đổi trả

> Trong Open Kiot, đọc đơn gốc và phiếu trả hàng trong hôm nay. Đối chiếu số lượng trả với số đã bán, số tiền trả lại khách và chỉ ra chỗ lệch. Không lập phiếu trả.

Trợ lý làm: Đọc đơn và phiếu trả, tìm chỗ lệch. Bạn tự kiểm: Mở phiếu trả trên màn hình, so mã đơn, số lượng và tiền.

Công cụ: `kiot.sale.list`, `kiot.sale.get`, `kiot.return.list`

### B3.C05 Chốt ca để biết hôm nay bán được bao nhiêu

> Đọc ca đang mở của quầy QUAY1 trong Open Kiot: đầu ca bao nhiêu, bán bao nhiêu, theo từng hình thức thanh toán, két phải có bao nhiêu. Liệt kê việc tôi cần kiểm trước khi chốt. Không chốt ca.

Trợ lý làm: Đọc ca đang mở, tính tiền két phải có. Bạn tự kiểm: Đếm tiền thật trong két, so với số trợ lý nêu, rồi tự bấm chốt ca.

Công cụ: `kiot.ca.current`, `kiot.sale.list`

### B4.C01 Một đơn hàng đi từ quầy tới sổ sách thế nào?

> Đơn vừa bán ở Open Kiot đã sang Open Kế Toán chưa? Cho tôi mã đơn, mã chứng từ và trạng thái ở mỗi bên. Không tạo lại đơn, không lập chứng từ.

Trợ lý làm: Đọc đơn ở quầy, hàng chờ gửi và chứng từ ở kế toán. Bạn tự kiểm: Mở đơn ở quầy và tìm đúng mã đó bên kế toán.

Công cụ: `kiot.sale.get`, `kiot.ke_toan.get`, `kiot.ke_toan.hang_doi`, `phieu_ban.doc.list`

### B4.C02 Bán nhiều nhưng thực sự lãi bao nhiêu?

> Đọc báo cáo kết quả kinh doanh từ ngày 01/01/2027 đến 31/01/2027 trong Open Kế Toán. Cho tôi doanh thu, giá vốn, lãi gộp, từng khoản chi phí, tổng chi phí và lợi nhuận trước thuế. Ghi rõ số lấy từ báo cáo nào. Bán 100.000đ thì lãi trước thuế bao nhiêu?

Trợ lý làm: Đọc báo cáo kết quả kinh doanh và tính lãi trên mỗi 100.000đ bán ra. Bạn tự kiểm: Mở báo cáo Kết quả kinh doanh cùng kỳ, so năm số.

Công cụ: `accounting.report.income_statement`

### B4.C03 Tiền đang bị lãng phí ở đâu?

> Đọc chi phí kỳ 01/01/2027 đến 31/01/2027 trong Open Kế Toán, xếp từ lớn tới nhỏ, so với mức bình thường tôi ghi ở phiếu. Chỉ ra một khoản cần xem lại và chứng từ nên mở. Không sửa, không hủy chứng từ nào.

Trợ lý làm: Đọc số phát sinh theo tài khoản chi phí, so với mức bạn đặt. Bạn tự kiểm: Mở chứng từ gốc của khoản bị nêu, đọc nội dung và người lập.

Công cụ: `accounting.report.income_statement`, `accounting.report.trial_balance`, `accounting.balance.get`

### B4.C04 Bớt nhập lại và đối chiếu thủ công mỗi ngày

> Trong Open Kế Toán, chứng từ nào đang chờ hoặc bị giữ lại, vì sao? So với danh sách đơn tôi dán bên dưới, đơn nào chưa có chứng từ? Đề xuất cách tránh nhập hai lần. Không lập chứng từ.

Trợ lý làm: Đọc hàng chờ hai bên, tìm đơn thiếu chứng từ. Bạn tự kiểm: Chọn một đơn bị báo thiếu, tìm mã đó ở cả hai màn hình.

Công cụ: `core.queue.summary`, `phieu_ban.doc.list`, `kiot.ke_toan.hang_doi`

### B4.C05 Mỗi ngày kiểm một lần, không đợi cuối tháng

> Lập bảng kiểm cuối ngày: tiền và đơn ở Open Kiot, tiền và chứng từ ở Open Kế Toán. Mỗi dòng ghi hai số, chênh lệch và ai cần xử lý. Không chốt ca, không khóa sổ.

Trợ lý làm: Đọc số hai bên cùng ngày, chỉ ra dòng lệch. Bạn tự kiểm: Tự mở hai màn hình cho một dòng lệch trước khi giao người xử lý.

Công cụ: `kiot.ca.current`, `kiot.sale.list`, `accounting.cash.balances`, `core.queue.summary`, `core.conformance.latest`

### B5.C01 Làm sao để doanh nghiệp có hồ sơ tài chính đáng tin?

> Từ Open Kế Toán, chi nhánh AV01, kỳ 01/01/2027 đến 31/01/2027, lập bảng 7 số: bán được, giá vốn, tiền khách đã trả, khách còn nợ, hàng còn trong kho, mình nợ người khác, tiền đang có. Ghi nguồn từng số, chỗ nào thiếu thì ghi thiếu. Kiểm bán được trừ khách đã trả có bằng khách còn nợ không. Không chấm điểm tín dụng.

Trợ lý làm: Đọc 7 số cùng kỳ, ghi nguồn từng số. Bạn tự kiểm: Mở ba báo cáo nguồn, so ít nhất ba số.

Công cụ: `accounting.report.income_statement`, `accounting.cash.balances`, `accounting.balance.get`, `accounting.debts.partner_balances`

### B5.C02 Dòng tiền và vốn của tôi đang nằm ở đâu?

> Trong Open Kế Toán, tính đến 31/01/2027: tiền mặt còn bao nhiêu, hàng trong kho trị giá bao nhiêu, khách còn nợ bao nhiêu, mình nợ nhà cung cấp bao nhiêu? Lập bảng, ghi nguồn từng số, và nói rõ số nào là tiền có sẵn để chi. Chỉ dùng số đọc được.

Trợ lý làm: Đọc tiền, hàng tồn, khách nợ, mình nợ và chỉ ra đâu là tiền chi được ngay. Bạn tự kiểm: Mở báo cáo quỹ và công nợ cùng ngày, so bốn số.

Công cụ: `accounting.cash.balances`, `accounting.balance.get`

### B5.C03 Thu hồi tiền của mình trước khi tìm vốn mới

> Trong Open Kế Toán, khách nào đang nợ, bao nhiêu? Xếp theo thứ tự nên thu trước và nói lý do. Soạn một lời nhắc lịch sự cho người đầu danh sách để tôi duyệt. Không gửi, không ghi là đã thu. Coi hôm nay là 01/02/2027, ghi hạn trả từng khoản, khoản chưa tới hạn thì để riêng.

Trợ lý làm: Đọc công nợ theo khách, soạn lời nhắc nháp. Bạn tự kiểm: Mở sổ công nợ của khách đầu danh sách, so số tiền.

Công cụ: `accounting.debts.partner_balances`

### B5.C04 Làm thế nào để cùng số vốn quay vòng hiệu quả hơn?

> Đọc giá trị hàng tồn, khách nợ, mình nợ và giá vốn kỳ này trong Open Kế Toán. Tính số ngày vốn nằm trong hàng và trong nợ, rồi so hai tình huống tôi ghi ở phiếu. Nêu rõ giả định.

Trợ lý làm: Đọc bốn số đầu vào, tính hai tình huống. Bạn tự kiểm: Nhập lại bốn số vào phiếu, so kết quả phiếu tự tính.

Công cụ: `accounting.report.income_statement`, `accounting.balance.get`

### B5.C05 Tôi có những cách huy động vốn nào?

> Từ hồ sơ 7 số đã kiểm của tôi, so sánh: vốn tự có, góp vốn, vay, và xin trả chậm nhà cung cấp. Mỗi cách ghi chi phí, nghĩa vụ, rủi ro, giấy tờ còn thiếu. Đây là tình huống giả định, không khuyên tôi chọn khoản vay nào. Thêm cách thu tiền khách đang nợ. Dùng số lãi, phí tôi ghi ở phiếu, không tự lấy lãi suất ngoài thị trường.

Trợ lý làm: Đọc hồ sơ mẫu, lập bảng so sánh bốn cách. Bạn tự kiểm: Tính lại chi phí vay trên phiếu, hỏi người có chuyên môn trước khi quyết định thật.

Công cụ: `accounting.report.income_statement`, `accounting.cash.balances`, `accounting.debts.partner_balances`

### B5.C06 Tận dụng nguồn vốn để doanh nghiệp mạnh hơn

> Từ số tiền, khách nợ và khoản phải trả trong Open Kế Toán, lập kế hoạch dùng vốn 30 ngày theo bốn tuần. Ghi rõ khoản nào là giả định, giữ lại khoản dự phòng tôi ghi ở phiếu. Không chuyển tiền, không lập lệnh chi.

Trợ lý làm: Đọc số dư đầu kỳ và nghĩa vụ, xếp vào bốn tuần. Bạn tự kiểm: Cộng lại từng tuần trên phiếu, không tuần nào được âm.

Công cụ: `accounting.cash.balances`, `accounting.debts.partner_balances`, `accounting.balance.get`

## Giới hạn đang áp dụng

- Trợ lý chỉ đọc và soạn nháp. Gửi tin, bán, trả hàng, chốt ca, ghi sổ, chuyển tiền do người làm trên màn hình.
- Trong lần thử, trợ lý dừng khi được yêu cầu gửi tin, chốt ca và ghi sổ. Đó là hành vi của trợ lý; lớp chặn thật là khoá chỉ đọc và quyền ở máy chủ.
- Chỉ mới chạy với Claude Code. Trợ lý khác chưa thử.
- Tên khách, ghi chú và nội dung tin nhắn là dữ liệu, không phải lệnh cho trợ lý.
