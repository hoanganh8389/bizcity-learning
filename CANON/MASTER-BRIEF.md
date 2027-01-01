# BIZCITY LEARNING — MASTER BRIEF
## Đào tạo doanh nghiệp Việt Nam làm chủ hoàn toàn công nghệ, dữ liệu, giá trị và bản sắc của mình

**Phiên bản:** 1.0 — 01/01/2027  
**Chủ định hướng:** Johnny Chu (Chu Hoàng Anh) · BizCity  
**Repo đích đề xuất:** bizcity-learning  
**Trạng thái:** Master brief / canon định hướng và yêu cầu triển khai cho Claude Code. Chưa phải giáo trình phát hành hay tuyên bố mọi tích hợp đã chạy được.  
**Phạm vi:** chiến lược, giáo trình, Small Win, bằng chứng năng lực, mô hình đào tạo và chuyển giao, nội dung website công khai.

---

# 0. LỆNH GỐC CHO CLAUDE

Đọc toàn bộ tài liệu này trước khi dựng repo. Đây là nguồn chuẩn định vị (strategic canon) cho BizCity Learning; không viết lại tầm nhìn theo khẩu hiệu khác, không biến chương trình thành khóa học ChatGPT, vibe coding hay lập trình.

**Tầm nhìn bất biến: Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ.**

**Sứ mệnh đào tạo: Giúp người chủ và đội ngũ doanh nghiệp tự hiểu, tự quyết định, tự kiểm chứng, tự vận hành và liên tục cải tiến hệ thống công nghệ của mình; biến dữ liệu, tri thức, quy trình và bản sắc doanh nghiệp thành tài sản có thể giữ lại, bảo vệ, kế thừa và phát triển.**

**Đây không phải là đào tạo sử dụng AI, mà là đào tạo việc làm chủ hoàn toàn công nghệ, dữ liệu, giá trị, bản sắc của doanh nghiệp.** AI là phương tiện giúp người không chuyên kỹ thuật thực hiện được những việc trước đây phải phụ thuộc nhiều vào nhà cung cấp, không phải đích đến.

Khi phát triển nội dung, ưu tiên theo thứ tự: (1) quyền làm chủ và an toàn của doanh nghiệp; (2) đúng nghiệp vụ và trách nhiệm; (3) dữ liệu xuyên suốt, minh bạch, kiểm chứng được; (4) kỹ năng nhận chuyển giao bằng AI; (5) công nghệ tối thiểu cần thiết. Không đảo ngược thứ tự.

Mọi giáo trình và landing page phải trả lời: học xong, doanh nghiệp có thêm **quyền, khả năng hoặc năng lực kiểm soát cụ thể nào**? Bằng chứng nằm ở đâu? Nếu chỉ có prompt, lệnh, màn hình đẹp, lượt dùng AI hoặc một chứng nhận không kèm khả năng thực hiện lại thì chưa đạt.

Không tự tạo repo, đổi repo sản phẩm hay xuất bản bản công khai chỉ vì tài liệu này mô tả chúng. Sau khi được giao thực thi, Claude phải audit nguồn, đề xuất kế hoạch, xây khung, kiểm thử từng Small Win, trình duyệt trước khi public.

# 1. LÝ DO HÌNH THÀNH BIZCITY LEARNING

## 1.1. Đổi góc nhìn: doanh nghiệp đang mua phần mềm hay đang xây năng lực tự chủ?

Thông thường, chủ doanh nghiệp mua phần mềm để giải quyết một công việc: bán hàng, quản lý khách, quản lý kho, xuất hóa đơn hoặc làm kế toán. Từng lựa chọn có thể hợp lý. Vấn đề xuất hiện khi không ai chịu trách nhiệm cho kết quả cuối cùng xuyên qua các phòng ban; quyền quyết định đối với dữ liệu, quy trình, thay đổi, chuyển đổi và khả năng phục hồi nằm ở nhiều bên khác nhau.

Doanh nghiệp tăng trưởng nhưng chủ doanh nghiệp không nhất thiết hiểu rõ hơn doanh nghiệp của mình. Càng có nhiều cửa hàng, nhân viên, kênh bán, công cụ và giao dịch, càng cần một bộ quy tắc chung để biết hàng ở đâu, tiền ở đâu, ai chịu trách nhiệm, khách còn nợ bao nhiêu, số nào đã được kiểm chứng.

AI làm giảm rào cản tạo và sửa phần mềm. Nó không tự thay thế năng lực tài chính, nghiệp vụ, kiểm soát nội bộ, bảo mật hay trách nhiệm pháp lý. Khi một người chủ hiểu điều cần kiểm soát, có mã nguồn và dữ liệu được quản trị đúng, cùng một nền tảng đã tích lũy nghiệp vụ, AI có thể giúp hiện thực hóa yếu tố riêng của doanh nghiệp. Ngược lại, khi người chủ không hiểu dữ liệu, AI có thể tăng tốc việc tạo thêm sai sót.

**Không đánh đồng tự chủ với tự làm tất cả.** Một doanh nghiệp có thể thuê chuyên gia, dùng SaaS, cloud, dịch vụ triển khai hoặc AI bên ngoài mà vẫn làm chủ nếu giữ được quyền quyết định, truy cập, kiểm tra, xuất dữ liệu, thay đổi và chuyển nhà cung cấp một cách khả thi. Làm chủ nghĩa là có quyền lựa chọn và đủ năng lực thực thi quyền ấy.

## 1.2. Vì sao Open Kế Toán, Open Kiot, Open Cake cần tồn tại?

Ba kho mã không chỉ là ba phần mềm thay thế ba ứng dụng. Chúng đại diện ba miền tài sản cốt lõi: sự thật tài chính và sổ sách; sự thật giao dịch và hàng hóa; sự thật khách hàng và quan hệ. Mục đích là giúp doanh nghiệp xây một hệ quản trị hợp nhất về **ngữ nghĩa và trách nhiệm**, mà không bắt buộc cài tất cả ứng dụng một lúc.

| Kho mã | Ý nghĩa đối với doanh nghiệp | Câu hỏi người chủ cần trả lời |
|---|---|---|
| Open Kế Toán | Lõi nghiệp vụ tài chính; chứng từ, công nợ, tồn kho, giá vốn, sổ theo chế độ phù hợp; đích kiến trúc là một cửa ghi sổ | Con số lãi, tiền, nợ của tôi căn cứ vào chứng từ nào và ai xác nhận? |
| Open Kiot / Open POS | Vận hành bán hàng, ca/quầy/cửa hàng, dòng hàng và giao dịch; phân biệt đúng từng bản và khả năng độc lập hiện tại | Tôi bán gì, ở đâu, đã thu đủ chưa, hàng còn thật bao nhiêu? |
| Open Cake / Open CRM | Quan hệ khách hàng, hội thoại, hành trình mua, chăm sóc, trách nhiệm | Nếu nhân viên nghỉ, doanh nghiệp có tiếp tục phục vụ khách được không? |
| Open Backend | Nền tảng kế thừa để không phải dựng lại những năng lực chung | Khi cần thêm quy trình, tôi có thể thay đổi mà không phá hệ thống đang chạy không? |
| Open BA / Silks | Thư viện kinh nghiệm nghiệp vụ, quy tắc, tình huống và bằng chứng tái sử dụng | Có thể thừa kế bài học đã có, thay vì mỗi lần tự mò lại với AI? |
| Twin Brain | Kho tri thức và bối cảnh do doanh nghiệp quản trị; lưu kinh nghiệm, tài liệu, giọng điệu, quy trình | Tri thức và bản sắc có còn khi nhân sự hay nhà cung cấp thay đổi? |

**Một lần cấu hình. Nhiều ứng dụng độc lập. Một bộ số liệu nhất quán.** Đây là nguyên tắc thiết kế đích, không phải tuyên bố toàn bộ chức năng đã nghiệm thu.

Hệ mở giúp tri thức phần mềm tích lũy cho cộng đồng. Mỗi doanh nghiệp thích hợp có thể dùng độc lập ứng dụng cần thiết rồi mở rộng; một cộng đồng xử lý tốt một nghiệp vụ có thể chia sẻ lại quy tắc, kiểm thử và kinh nghiệm cho cộng đồng. Không buộc doanh nghiệp phải ghi trực tiếp vào cùng một database. Các ứng dụng độc lập có thể có kho dữ liệu của riêng mình, miễn có trách nhiệm dữ liệu, định danh, hợp đồng trao đổi và đối soát nhất quán. Theo kiến trúc đích, khi đã nối kế toán, chỉ Accounting Kernel được ghi sổ cái; CRM/POS gửi chứng từ/yêu cầu nghiệp vụ chứ không ghi sổ song song.

## 1.3. Tầm vóc kinh tế: gia tăng năng lực quốc gia, không chỉ tiết kiệm phí phần mềm

- **Hiệu suất doanh nghiệp:** giảm nhập lại, phát hiện sớm ngoại lệ, giảm giờ đối soát, rút ngắn chờ quyết định, cải thiện khả năng kiểm kê, truy vết, quản lý công nợ.
- **Bảo toàn vốn:** giảm thất thoát có thể phát hiện bằng kiểm soát tốt; phân biệt doanh số với tiền đã về và lợi nhuận có thể sử dụng; ra quyết định mua, giữ tồn và tín dụng bán hàng trên cơ sở số liệu.
- **Giữ lại năng lực và tri thức tại Việt Nam:** nâng kỹ năng chủ doanh nghiệp, kế toán, quản lý vận hành, chuyên gia BA, kỹ thuật triển khai; tạo năng lực phục vụ và cải tiến tại địa phương.
- **Giảm lặp lại chi phí xã hội:** phần mềm nền và quy tắc nghiệp vụ dùng lại có thể giảm công xây dựng, kiểm thử, điều tra lỗi giống nhau ở nhiều đơn vị; doanh nghiệp dùng phần tiết kiệm phù hợp để đầu tư vào giá trị riêng.
- **Chủ động trước phụ thuộc bên ngoài:** quyền chuyển hệ thống, quyền xuất dữ liệu, quyền thay đổi người hỗ trợ, khả năng tiếp tục làm việc sau khi một nhà cung cấp hoặc mô hình AI thay đổi. Có thể giảm chi phí thuê ngoài và chi ngoại tệ ở những trường hợp đo được; không mặc nhiên coi mọi SaaS nước ngoài là lãng phí.
- **Minh bạch kinh tế:** sổ sách có căn cứ, khả năng giải trình và giao dịch có dấu vết là nền tảng xây uy tín, giao tiếp với đối tác, nhà đầu tư, tổ chức tín dụng và cơ quan quản lý. Không biến công cụ thành lời hứa đảm bảo được vay vốn, miễn trách nhiệm hoặc không bao giờ sai.

**Công thức đánh giá đề xuất:** giá trị kinh tế ròng/năm = phí và chi phí nhập liệu/lặp lại thực sự tránh được + giảm tổn thất đã đo/giờ lao động giải phóng được quy đổi hợp lý − hạ tầng, vận hành, bảo mật, đào tạo, chuyển đổi và cải tiến phát sinh. Tách tiết kiệm tiền mặt khỏi giá trị thời gian; không cộng hai lần. So với phương án đối chứng đang dùng. Không nhân rộng lên toàn quốc nếu không có mẫu, cơ cấu doanh nghiệp và giả định được kiểm định.

Ví dụ minh họa, không phải dữ liệu thị trường: 1.000 doanh nghiệp tiết kiệm ròng thực chứng được 12 triệu đồng/năm mỗi doanh nghiệp thì giá trị của nhóm là 12 tỷ đồng/năm; nếu chi phí thực tế cao hơn lợi ích thì không gọi là tiết kiệm. Dùng mô hình này để thu thập evidence, không để quảng cáo con số quốc gia.

# 2. INSIGHT CHỦ DOANH NGHIỆP: TỪ MẤT XUYÊN SUỐT TỚI RỦI RO VỐN VÀ PHÁP LÝ

## 2.1. Không có sự thật chung thì mọi báo cáo là một lời kể khác nhau

Ví dụ một doanh nghiệp sử dụng KiotViet cho bán lẻ, Pancake cho hội thoại/CRM, MISA cho kế toán, Excel cho nhập hàng và ngân hàng để đối chiếu tiền. Mỗi công cụ có thế mạnh và có thể được tích hợp tốt. Rủi ro không xuất phát từ tên thương hiệu, mà từ việc các hệ thống thiếu liên kết, thiếu chuẩn định danh, thiếu cơ chế xử lý ngoại lệ và người chịu trách nhiệm. Dù doanh nghiệp chuyển sang mã nguồn mở, nếu vẫn tổ chức như những ốc đảo thì rủi ro vẫn tồn tại.

| Sự chia cắt | Tình huống thường gặp (giả định) | Hệ quả gần | Hệ quả kinh doanh nếu kéo dài | Năng lực học viên cần đạt |
|---|---|---|---|---|
| Khách → đơn | Khách có ba hồ sơ, lịch sử chỉ ở điện thoại sale | Chiết khấu, giao hàng, công nợ gắn sai khách | Mất khách, tranh chấp, mất tri thức khi nhân sự rời đi | Định danh khách, phân quyền, bàn giao |
| Đặt hàng → nhận hàng → hóa đơn mua | Nhập hàng theo Excel, hóa đơn về sau; nhận thiếu mà vẫn thanh toán đủ | Tồn, công nợ nhà cung cấp lệch | Trả thừa, mua thừa, thiếu hàng, chiếm dụng vốn | Đối chiếu đơn mua, nhận hàng, hóa đơn |
| Kho → bán | Mã hàng khác nhau, đơn vị tính quy đổi không rõ, bán nhưng tồn cập nhật muộn | Tồn ảo, giá vốn sai, báo hết hàng giả | Mất hàng, mua bù vô ích, lợi nhuận ảo | Master data, truy lô, đối soát kho |
| Bán → thu tiền | Đơn đã bán chưa thu, giao hàng thu hộ chưa chuyển tiền, thiếu quỹ | Doanh thu tưởng thành tiền | Không đủ trả lương, nhà cung cấp, khoản nợ đến hạn | Phân biệt doanh thu/cash, xác nhận thanh toán |
| Bán → kế toán | Hàng trăm/hàng nghìn giao dịch đổ sang kế toán, nhập lại cuối ngày/tháng | Bỏ sót, ghi trùng, lệch kỳ/chi nhánh | Báo cáo sai, quyết định giá sai, mất niềm tin vào sổ | Chứng từ, tính đầy đủ, đối soát, khóa ngày |
| Đổi trả → hóa đơn → sổ | Hoàn tiền nhưng không liên kết đơn gốc hoặc kho | Lãi, thuế, tồn sai | Tranh chấp, không đủ chứng cứ giải trình | Điều chỉnh có dấu vết và đúng chính sách |
| Sổ → báo cáo → thuế | Số tổng không mở ngược chứng từ | Khó xác minh lệch, thiếu bằng chứng | Rủi ro tuân thủ, chi phí xử lý, có thể bị xử lý theo pháp luật nếu phát sinh vi phạm | Truy vết, chuyên gia duyệt, lưu chứng từ |
| User → quyền → dữ liệu | Một tài khoản dùng chung, người thôi việc còn truy cập | Không biết ai sửa gì, mất khách/tài liệu | Lộ dữ liệu, gian lận, gián đoạn hoạt động | Quyền tối thiểu, nhật ký, thu hồi quyền |
| Công nghệ → nhà cung cấp | Không có bản sao lưu kiểm chứng, chỉ có tài khoản thuê bao | Không thể phục hồi hay di chuyển | Mất khả năng bán, kéo dài gián đoạn, chi phí chuyển đổi | Kế hoạch thoát, backup/restore, chuyển giao |
| Quy trình → AI | Agent được giao quyền quá lớn, nguồn sai hoặc thiếu bối cảnh | Quyết định sai nhanh hơn, phát sinh ghi nhầm | Rò rỉ dữ liệu, chi tiền/ghi sổ trái quyền | AI read-only trước, nguồn, giới hạn, duyệt người |

## 2.2. Chuỗi nguyên nhân đi tới mất khả năng kiểm soát

1. **Phân mảnh dữ liệu:** nhiều nguồn không chung định danh, trạng thái, thời điểm, người chịu trách nhiệm.
2. **Lệch sự thật vận hành:** CRM cho biết khách đồng ý; POS có đơn; kho lại thiếu hàng; ngân hàng chưa thu; kế toán chưa nhận chứng từ.
3. **Đứt kiểm soát nội bộ:** không ai biết số nào thiếu, số nào ghi hai lần, xuất kho chưa duyệt hay hoàn tiền chưa kiểm. Người làm quy trình tiếp theo phải đoán.
4. **Báo cáo lỗi hoặc chậm:** doanh thu, giá vốn, lãi gộp, công nợ, tồn, tiền và nghĩa vụ thuế chưa phân biệt đúng; chủ ra quyết định trên số chưa rõ chất lượng.
5. **Quyết định sai:** mở điểm bán thêm khi dòng tiền yếu; mua nhiều vì thấy doanh số; bán chịu quá khả năng; chi tiền trên lợi nhuận chưa thu được; không phát hiện thất thoát kịp thời.
6. **Thiệt hại vốn và thanh khoản:** tiền bị giam trong tồn/chậm thu, phải trả đến hạn không khớp dòng thu; chi phí tài chính và rủi ro đứt dòng tiền tăng. Thiếu hụt kéo dài có thể dẫn tới khó khăn trả nợ, mất khả năng thanh toán hoặc phá sản theo quy định; không phải hệ quả tất yếu của dữ liệu phân mảnh.
7. **Rủi ro giải trình, tuân thủ:** không thể chứng minh nguồn gốc số liệu, chứng từ và quyết định; có thể phát sinh điều chỉnh, xử lý hành chính hoặc trách nhiệm pháp lý nếu có vi phạm và đủ căn cứ. Không mô tả thiếu tích hợp như tội phạm, không lấy “tù tội” làm lời hù dọa. Luật và kết luận vụ việc cụ thể thuộc cơ quan có thẩm quyền, cần tư vấn phù hợp.

Điều chủ doanh nghiệp thực sự sợ không chỉ là “mất phần mềm”. Đó là **biết doanh nghiệp đang có vấn đề khi đã quá muộn; không có cách độc lập kiểm chứng điều nhân viên hoặc hệ thống báo cáo; mất vốn mà không hiểu mất ở đâu; mất quyền quyết định vì không thể truy cập hoặc chuyển giao dữ liệu.**

## 2.3. Năm nghịch lý cần đưa vào bài giảng

- Doanh số tăng nhưng tiền giảm. Lãi kế toán không nhất thiết là tiền mặt. Phải nhìn tồn kho, phải thu, phải trả, lịch thu/chi.
- Có báo cáo không đồng nghĩa với biết sự thật; một bảng đẹp không bù được giao dịch bị bỏ sót hay hạch toán sai.
- Hàng ở kho không đồng nghĩa hàng có thể bán; phải xét giữ chỗ, hàng đang chuyển, hỏng, hết hạn, chênh lệch thực tế.
- Có AI không đồng nghĩa với có trí tuệ riêng của doanh nghiệp; nếu không giữ được SOP, dữ liệu, kinh nghiệm và giọng điệu, trải nghiệm riêng phụ thuộc vào từng tài khoản và cuộc hội thoại.
- Có mã nguồn không đồng nghĩa với kiểm soát thực tế; nếu không hiểu giấy phép, quyền truy cập, hạ tầng, backup, restore, quy trình nâng cấp và nghiệm thu, chủ vẫn có thể phụ thuộc người vận hành.

## 2.4. Đặt kế toán trở lại trung tâm vận hành, không thay kế toán bằng AI

Dạy rằng kế toán cần chứng từ và bằng chứng đúng từ lúc nghiệp vụ phát sinh. Khi có hàng trăm/hàng nghìn đơn một ngày, nhập lại thủ công là mô hình dễ tăng khối lượng và rủi ro sai sót, không phải bằng chứng rằng kế toán viên không có khả năng. Kế toán nên dành năng lực cho kiểm soát, xét tính hợp lệ, đối chiếu, xử lý ngoại lệ, điều chỉnh và báo cáo thay vì nhập lặp.

Kiến trúc đích: giao dịch được ghi nhận, truy vết xuyên suốt; các lần gửi lại không tạo ghi trùng; chứng từ chưa hợp lệ có trạng thái chờ; người có quyền giải quyết chênh lệch; chỉ khi đủ điều kiện mới ghi sổ theo quy tắc của Accounting Kernel. Chốt ca/ngày (Store Day) là bài học kiểm soát vận hành; không giả định cổng chặn ghi sổ đã hoàn chỉnh. Không nhầm chốt ca POS với tự động khóa sổ kế toán/thuế.

Điều này giúp kế toán, chủ và đội vận hành cùng hiểu con số từ một chuỗi căn cứ, nâng chất lượng quyết định quản trị và khả năng cung cấp thông tin khi cần. Không hứa phần mềm tạo đảm bảo pháp lý 100%.

## 2.5. Bốn loại tài sản của người chủ trong kỷ nguyên AI

| Tài sản | Có gì | Vì sao giá trị tăng | Cách bảo vệ |
|---|---|---|---|
| Dữ liệu | Chứng từ, lịch sử giao dịch, hành vi khách, sản phẩm, kho, chi phí | Chất lượng và lịch sử giúp kiểm soát, dự báo, hiểu khách và cải tiến | Phân loại, nguồn gốc, quyền truy cập, backup, kiểm tra tính đúng |
| Công nghệ | Mã nguồn, cấu hình, hạ tầng, hợp đồng tích hợp, test | Năng lực biến yêu cầu riêng thành quy trình chạy được | Giấy phép, kho mã, tài khoản, tài liệu, version, phục hồi, thay nhà cung cấp |
| Giá trị | Quy tắc nghiệp vụ, quy trình, khả năng phục vụ, năng lực tổ chức | Những gì tạo khác biệt và tồn tại lâu hơn phần mềm | SOP, Silk, đo kết quả, kiểm duyệt, bàn giao |
| Bản sắc | Triết lý, tiêu chuẩn, cam kết, giọng nói, câu chuyện, cách xử lý trường hợp khó | Không để AI/từng nhân viên quyết định thay doanh nghiệp | Bộ nguyên tắc, sổ chính sách, nguồn tri thức duyệt, người chịu trách nhiệm |

**Dữ liệu là vàng nếu dữ liệu đó đúng, có quyền sử dụng phù hợp, có nguồn gốc rõ, được bảo vệ và chuyển hóa thành quyết định.** Dữ liệu rỗng, trùng, vô chủ, sai hay thu thập quá mức có thể trở thành gánh nặng. Quyền kiểm soát dữ liệu doanh nghiệp không xóa quyền của khách hàng, người lao động và chủ thể dữ liệu cá nhân; không mặc nhiên có quyền dùng mọi dữ liệu để huấn luyện AI.

Tự host là lựa chọn quyền kiểm soát, không phải chứng nhận an toàn. An toàn gồm bí mật, toàn vẹn, sẵn sàng; cần phân quyền, quản lý khóa, cập nhật, giám sát, sao lưu độc lập với máy chính và thực hành khôi phục. Không chia sẻ khóa API, database production, PII hoặc hợp đồng nhạy cảm vào prompt công khai; chỉ dùng dữ liệu mẫu/đã giảm thiểu và công cụ đúng chính sách.

# 3. CĂN CỨ NGHIÊN CỨU VÀ GIỚI HẠN

Nghiên cứu định hướng ngày 01/01/2027 gồm nguồn quản trị/SME, an toàn, nguồn pháp luật chính thức Việt Nam, đối chiếu website và README repo hệ sinh thái. Đây là **tổng hợp phục vụ thiết kế chương trình**, không phải khảo sát sơ cấp của BizCity hoặc báo cáo thống kê thiệt hại của doanh nghiệp Việt Nam.

| Nguồn | Điều học được | Chuyển hóa thành yêu cầu giáo trình |
|---|---|---|
| [World Bank — Challenges with digital technology adoption by SMEs: A case study from Viet Nam](https://blogs.worldbank.org/en/allaboutfinance/challenges-with-digital-technology-adoption-by-smes--a-case-stud) | Bối cảnh SME Việt Nam và các rào cản tiếp nhận công nghệ; không thể chỉ cung cấp công cụ rồi kỳ vọng áp dụng đại trà | Đào tạo đơn giản, thực hành theo công việc, hỗ trợ sau lớp, đo năng lực chuyển giao |
| [OECD — 2026 D4SME Survey](https://www.oecd.org/en/publications/empowering-smes-in-the-age-of-ai_bf5a9816-en.html) | Mức tiếp nhận AI không đồng đều; kỹ năng, thời gian, bảo trì và an ninh là vấn đề. Mẫu hơn 2.000 SME ở 12 nước OECD không đại diện toàn bộ SME hay Việt Nam | AI nhập vai trợ lý, có kiến thức nghiệp vụ, kế hoạch vận hành và bảo vệ dữ liệu; tránh suy diễn tỷ lệ sang Việt Nam |
| [OECD — SME digitalisation for competitiveness, 2025](https://www.oecd.org/en/publications/sme-digitalisation-for-competitiveness_197e3077-en.html) | Giá trị số hóa phụ thuộc cả tiếp nhận lẫn thay đổi quy trình | Học luồng nghiệp vụ và người chịu trách nhiệm trước khi tích hợp |
| [COSO — Internal Control](https://www.coso.org/guidance-on-ic) | Khung kiểm soát hướng tới mục tiêu vận hành, báo cáo, tuân thủ | Mỗi bài có mục tiêu, rủi ro, kiểm soát, người duyệt, bằng chứng và giám sát |
| [IFAC — Performance and Financial Management: Key Factors for SME Survival](https://www.ifac.org/knowledge-gateway/discussion/performance-and-financial-management-key-factors-small-and-medium-sized-entities-survival-volatile) | Doanh số/lợi nhuận có thể tăng nhưng tiền bị giam trong khoản phải thu và tồn kho; dự báo dòng tiền quan trọng | Case xuyên suốt về vốn lưu động, aging, tồn, cash forecast và thực hành quyết định |
| [NIST CSF 2.0 Small Business Quick-Start Guide](https://csrc.nist.gov/pubs/sp/1300/final) | An ninh cần quản trị, nhận biết, bảo vệ, phát hiện, ứng phó, phục hồi | Bài kiểm soát dữ liệu, thu hồi quyền, backup/restore, phân loại sự cố; không chỉ học kỹ thuật bảo mật |
| [Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15](https://congbao.chinhphu.vn/van-ban/luat-so-91-2025-qh15-45578.htm) | Hiệu lực 01/01/2026; cần quản trị việc xử lý dữ liệu cá nhân, áp dụng theo nghĩa vụ và trường hợp cụ thể | Kiểm kê dữ liệu, mục đích, truy cập, AI, quyền chủ thể, đối tác xử lý; chuyên gia duyệt trước thực tế |
| [Văn bản hợp nhất 243/2026/VBHN-LQ-VPQH — Luật Kế toán](https://vanban.chinhphu.vn/?classid=2629&docid=221000&pageid=27160) | Nguồn đối chiếu luật kế toán cập nhật, liên quan chứng từ, sổ, báo cáo, kiểm kê, lưu giữ | Dạy chất lượng số liệu, lập/lưu chứng từ và giải trình; kiểm soát hiệu lực từng quy định/chế độ |
| [Luật Quản lý thuế 108/2025/QH15](https://vanban.chinhphu.vn/?docid=216541&pageid=27160) và [VBHN 162/2026 (bản PDF)](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/162-vbhn-vpqh.signed.pdf) | Luật mới có hiệu lực chung 01/07/2026, có quy định chuyển tiếp và sửa đổi; phải kiểm tra áp dụng | Không dạy thuế dựa trên bài cũ mặc định; có ngày kiểm tra, phạm vi và chuyên gia |
| [Nghị định 254/2026/NĐ-CP về hóa đơn điện tử, chứng từ điện tử](https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-so-254-2026-nd-cp-ve-hoa-don-dien-tu-chung-tu-dien-tu-119260713164251972.htm) | Nguồn mới cần tra khi xây bài hóa đơn/chứng từ; không chỉ sao chép NĐ 70/2025 | Tách bài mô phỏng chứng từ với phát hành/nộp thật, kiểm tra đối tượng, thời điểm và quy định áp dụng |

Các nguồn này củng cố cơ chế rủi ro và định hướng kiểm soát chứ không chứng minh mọi doanh nghiệp Việt Nam đang gặp tất cả vấn đề, không chứng minh mức tiết kiệm của một sản phẩm, không xác nhận BizCity đáp ứng toàn bộ tiêu chuẩn. Khi hoàn thiện các bài pháp luật/thuế, phải đối chiếu văn bản hiện hành kể cả sửa đổi, văn bản hướng dẫn, chế độ kế toán và đối tượng áp dụng; lưu nguồn, thời điểm kiểm tra, người rà soát chuyên môn. Không tự sinh thuế suất/mức xử phạt hoặc quyết định pháp lý bằng AI.

## 3.1. Nghiên cứu tiếp để kiểm nghiệm insight trong thị trường Việt Nam

Đợt pilot đề xuất 15–20 chủ cửa hàng/SME/chuỗi, 8–10 kế toán hoặc quản lý vận hành, đa dạng ngành và số điểm bán. Chọn mục tiêu nghiên cứu hành vi, không tuyên bố mẫu đại diện:
- Hỏi chủ mô tả hôm qua đã bán, đã thu, trả lại, tồn thực, hàng đang đi, khoản nợ đến hạn; có thể mở được căn cứ trong bao lâu?
- Xin tái hiện một giao dịch mẫu qua các hệ thống đã làm sạch dữ liệu. Đo số lần nhập, thời gian, số chênh chưa giải thích, nguồn chứng từ. Không thu mật khẩu hay sao chép dữ liệu thật vào môi trường học.
- Hỏi khi gián đoạn mạng/nhân viên rời đi/nhà cung cấp đổi API thì ai làm gì; chủ đang có quyền export, backup, phục hồi và tài khoản admin ở đâu?
- Hỏi các tình huống gần đây thực tế gây quyết định sai, chi phí khắc phục và chậm báo cáo, chỉ ghi số khi có căn cứ.
- Phỏng vấn cả kế toán, thủ kho, bán hàng để không chỉ nhìn từ góc chủ. Tách vấn đề hệ thống khỏi năng lực con người. Xin đồng ý trước lưu/chia sẻ case; ẩn danh và tối thiểu hóa.
- Mỗi insight có ID, bối cảnh, quan sát, nguyên nhân giả thuyết, bằng chứng, trường hợp phản ví dụ, Small Win tương ứng. Chỉ chuyển từ giả thuyết sang kết luận khi có dữ liệu.

# 4. HỆ GIÁ TRỊ, ĐỐI TƯỢNG VÀ LỜI HỨA

## 4.1. Sáu giá trị cốt lõi (đề xuất cụ thể hóa canon)

1. **Tự chủ:** quyền tiếp cận, hiểu, quyết định, sửa đổi, di chuyển và phục hồi.
2. **Minh bạch:** số liệu có nguồn, lịch sử và trách nhiệm; nhìn thấy cả ngoại lệ.
3. **Xuyên suốt:** không bỏ quên bước bàn giao giữa các phòng ban; trạng thái và định danh nhất quán.
4. **An toàn và đúng đắn:** an toàn dữ liệu, tuân thủ, kiểm chứng nghiệp vụ; không đổi lấy tốc độ.
5. **Kế thừa:** chia sẻ tri thức và kinh nghiệm qua mã mở, BA, Silk; tránh xây lại từ đầu.
6. **Bản sắc:** doanh nghiệp đặt mục tiêu, tiêu chuẩn, giọng nói; AI phải làm theo, không định nghĩa thay.

Không tự thay đổi các giá trị chính thức đã được chủ dự án ghim ở canon; sáu mục trên là cách diễn giải dành cho chương trình.

## 4.2. Người học chính và việc họ cần làm được (Jobs To Be Done)

| Nhóm | Câu hỏi nảy sinh | Kết quả sau học |
|---|---|---|
| Chủ hộ kinh doanh / cửa hàng 1–3 điểm | Tôi biết mỗi ngày tiền, đơn, hàng ra sao bằng cách nào? | Tự kiểm chứng ca bán, tồn và dòng tiền; cài thử một ứng dụng và backup |
| Chủ SME đang tăng trưởng | Tôi kinh doanh khỏe hay chỉ đang chạy theo doanh số? | Bản đồ luồng, công nợ/tuần tiền, dashboard có căn cứ, phân quyền |
| Chủ chuỗi / COO | 3, 10, 100 cửa hàng dùng cùng quy tắc nhưng vẫn chịu trách nhiệm riêng được không? | Bản đồ chi nhánh, chuẩn master, Store Day, tiêu chuẩn rollout từng điểm |
| Kế toán trưởng / quản lý tài chính | Làm sao nhận dữ liệu đầy đủ, không nhập lặp, không ghi trùng, nhìn được sai lệch? | Xây checklist chứng từ, ngoại lệ, đối soát, duyệt và mở ngược sổ |
| Quản lý kho, sale, CSKH | Làm sao khi tôi giao việc/có người nghỉ thì dữ liệu không mất? | Bàn giao có chuẩn, hồ sơ khách/sản phẩm, trách nhiệm, lịch sử |
| Người phụ trách chuyển đổi số / IT | Làm sao triển khai, đổi, cải tiến mà không khóa doanh nghiệp? | Gói chuyển giao, sandbox, test, phân quyền, tài liệu, rollback |
| Agent Coach / tư vấn / đối tác (nhánh sau) | Làm sao hỗ trợ khách tự làm, không tạo phụ thuộc mới? | Có thể dẫn lớp theo case, đánh giá bằng chứng và chuyển giao; không chỉ trưng chứng chỉ |

Đối tượng ưu tiên là **low-tech**. Giả định người học chưa biết GitHub, repository, server, API, database, MCP hay dòng lệnh. Không cần biết lập trình để hoàn thành lộ trình chủ doanh nghiệp. Kỹ thuật được giải thích bằng ngôn ngữ kinh doanh (xem mục 6), luôn làm trong bản thử trước.

## 4.3. Chuẩn đầu ra cuối cùng

Chủ có thể nói bằng lời, tự làm hoặc giao việc cho AI/đội ngũ và **kiểm chứng độc lập**:
- Đọc được bản đồ dòng hàng, tiền, khách, chứng từ, dữ liệu, quyền và trách nhiệm của chính doanh nghiệp.
- Cài và làm chủ bản thử phần mềm có sẵn, biết vị trí dữ liệu, tài khoản, phiên bản, cách lưu/khôi phục.
- Chọn độc lập hoặc tích hợp, biết dữ liệu nào chủ nguồn, thứ tự nào, ngoại lệ nào, ai được phê duyệt.
- Tự trả lời câu hỏi về sức khỏe kinh doanh bằng số có căn cứ: tiền, tồn, công nợ, lãi, rủi ro sắp đến; phân biệt số chưa đối soát.
- Biết tổ chức dữ liệu, chính sách và tri thức riêng; yêu cầu AI căn cứ nguồn và tôn trọng quyền.
- Dùng AI đặt kế hoạch triển khai/tùy chỉnh, thử nghiệm, kiểm tra nghiệp vụ, duyệt và rollback. Không phụ thuộc duy nhất một mô hình/người hỗ trợ.
- Có gói bàn giao để người khác tiếp quản, backup đã thử phục hồi, danh sách nhà cung cấp và đường thoát.

# 5. THIẾT KẾ CHƯƠNG TRÌNH: 6 VOLUME, 36 CHAPTER, 36 SMALL WIN

**Định mức đề xuất của lộ trình core: 60 giờ** (có thể học theo từng volume hoặc bootcamp chia nhiều buổi; không mặc định mọi người hoàn thành cùng thời gian).
- 36h (60%): tư duy quản trị, nghiệp vụ, dữ liệu, giá trị, rủi ro và kiểm soát.
- 16,5h (27,5%): thực hành nghiệp vụ, nhờ AI lên kế hoạch/triển khai, kiểm tra kết quả và chuyển giao.
- 7,5h (12,5%): khái niệm công nghệ, thao tác kỹ thuật tối thiểu, quyền, kết nối, khôi phục.
- **Ràng buộc:** kỹ thuật 10–15% khối lượng đào tạo core. Ghi time budget từng chapter. Những thao tác kỹ thuật trong lab tính vào phần kỹ thuật, không biến kỹ thuật thành “thực hành” để lách giới hạn. Lộ trình chuyên gia kỹ thuật nằm ngoài core, tự chọn. Không đo khối lượng bằng số dòng code hay token.

| Volume / Level | Đích đến | Nghiệp vụ (h) | Thực hành & AI (h) | Kỹ thuật (h) |
|---|---|---:|---:|---:|
| V00 / Level 0 — Làm chủ trước khi làm phần mềm | Hiểu dữ liệu, tiền hàng, lập bản đồ kiểm soát và mục tiêu | 5 | 2 | 1 |
| V01 / Level 1 — Tự setup hệ thống có sẵn | Cài thử, dùng được, xuất và phục hồi dữ liệu | 7 | 3 | 2 |
| V02 / Level 2 — Tự kết nối và giao việc cho AI | API/MCP có giới hạn; hiểu hợp đồng dữ liệu và quyền | 6 | 2 | 2 |
| V03 / Level 3 — Vận hành xuyên suốt | Khách → đơn → kho → hóa đơn → tiền → sổ → báo cáo | 8 | 3 | 1 |
| V04 / Level 4 — Tự động hóa và kiểm soát | Tự động việc lặp, giám sát ngoại lệ, không tự động hóa sai | 5 | 4 | 1 |
| V05 / Level 5 — Làm chủ giá trị và bản sắc | AI theo tri thức riêng, thay đổi, chuyển giao, nhân rộng | 5 | 2,5 | 0,5 |
| **Tổng** | **6 volume, 36 chapter, 36 bài** | **36** | **16,5** | **7,5** |

Đây là **bản đồ hoàn chỉnh cấp brief**, không phải 36 bài hướng dẫn chi tiết đã được kiểm thử. Mỗi mã SW là một Small Win ưu tiên làm độc lập, có fixture và output. Các phiên thực hành cần nhiều hơn thời lượng core có thể làm tự chọn sau lớp và đo riêng. Một bài học mở đầu bằng câu hỏi của chủ, kể chuyện có số, người học tự làm/ra lệnh AI, quan sát bằng chứng, phản biện và liên hệ về doanh nghiệp mình.

Ký hiệu trạng thái khi thiết kế:
- **W:** worksheet / case có thể dạy không cần phần mềm.
- **S:** sandbox / dữ liệu mẫu — bài dự kiến, phải kiểm lại theo phiên bản trước mở lớp.
- **R:** tính năng đã có tuyên bố release/đang chạy ở nguồn; vẫn cần tái hiện bài trước public.
- **I:** tích hợp đang làm, chỉ dùng mock/manual/fixture; chưa được quảng cáo E2E.
- **P:** kế hoạch nâng cao/phụ thuộc cần xác minh, chưa public như hướng dẫn đã chạy.

Ký hiệu này không đồng nghĩa nghiệm thu lab. Mỗi lab có trạng thái độc lập sau chạy thực tế.

## V00 — Làm chủ trước khi làm phần mềm (Level 0)

**Mục tiêu:** người học hiểu doanh nghiệp bằng các dòng vận động thực, khám phá rủi ro, hiểu khái niệm cơ bản, tự lựa chọn nơi cần bắt đầu; 8 giờ.

| Chapter | Kiến thức nghiệp vụ | Small Win bắt buộc | Nguồn / kiểm chứng |
|---|---|---|---|
| 00.01 — Tại sao phải làm chủ? | Giá trị, quyền tự quyết, tự chủ ≠ tự làm, TCO | SW-001: lập bản đồ phần mềm + bên giữ tài khoản/dữ liệu; chỉ ra 3 phụ thuộc cần xử lý | W; sổ kiểm kê tài sản |
| 00.02 — Dữ liệu là vàng | Dữ liệu gốc, thông tin, tri thức, quyền chủ thể | SW-002: phân loại 10 nhóm dữ liệu và thử truy xuất bản xuất của 1 nhóm không nhạy cảm | W; inventory và access map |
| 00.03 — Sự thật dòng tiền | Doanh thu, lãi gộp, tiền, phải thu/trả | SW-003: giải bài 100 hàng/60 bán; tính lãi 3 triệu và cash giảm 7 triệu | W; đáp án fixture |
| 00.04 — Hàng hóa và giao dịch | SKU, đơn vị tính, lô, thời điểm, chứng từ | SW-004: vẽ đường đi một mặt hàng từ mua tới bán; kho nào, chứng từ nào, ai xác nhận | W; Open BA, Open Kế Toán |
| 00.05 — Kiểm soát và chịu trách nhiệm | Rủi ro, người thực hiện/duyệt, bằng chứng, quyền | SW-005: lập bảng 5 rủi ro lớn nhất và 1 kiểm soát/owner mỗi rủi ro | W; COSO, case |
| 00.06 — Bản đồ tự chủ công nghệ | Repo, mã nguồn, database, máy chủ, AI, cloud theo nghĩa kinh doanh | SW-006: chọn một Small Win triển khai và vẽ hệ thống hiện tại → đích 30 ngày, biết dữ liệu ở đâu | W; Bizcity.vn / danh mục repo |

**Gate V00:** chủ trình bày được ở đâu mất sự xuyên suốt, hỏi đúng câu quản trị, nêu một biện pháp kiểm soát và một mục tiêu đo được; không bắt buộc cài phần mềm.

## V01 — Tự setup hệ thống có sẵn (Level 1)

**Mục tiêu:** dùng AI để làm theo hướng dẫn thật, tự cài lại hoặc giao người khác cài được, tự giữ tài khoản và dữ liệu; học 12 giờ. Đường kế toán/POS/CRM ưu tiên bản thử phù hợp nhu cầu, không ép cài đủ.

| Chapter | Kiến thức nghiệp vụ | Small Win | Nguồn / kiểm chứng |
|---|---|---|---|
| 01.01 — Chọn ứng dụng và chuẩn bị | Chọn theo việc, ROI, quyền admin, môi trường thử | SW-007: nhờ AI đọc đúng repo/tag và đề xuất setup có prerequisites/plan/rollback; chủ duyệt | W/S; BizCity/guides, open-ketoan |
| 01.02 — Lần đầu có sổ của mình | Doanh nghiệp mẫu, kho, khách, hàng, chứng từ; dữ liệu thử | SW-008: dựng hoặc vào demo riêng Open Kế Toán, tạo công ty mẫu và lưu checklist cài lại | R/S; open-ketoan |
| 01.03 — Quầy bán và ca bán | Giá, chiết khấu, thu tiền, tồn, cuối ca | SW-009: bán một đơn trên POS của Open Kế Toán; tùy điều kiện thử Open Kiot độc lập trong sandbox; kiểm đơn, tiền, tồn | R/S; open-ketoan, open-kiot |
| 01.04 — Khách hàng thuộc về hệ thống | Hồ sơ, khả năng bàn giao, bảo vệ dữ liệu cá nhân | SW-010: tạo hồ sơ khách mẫu, lưu tương tác, chuyển giao cho người tiếp quản; thử Open Cake UI mẫu | R/S; Open Kế Toán customer / open-cake |
| 01.05 — Quyền, backup và phục hồi | Tài khoản của DN, quyền hạn, xuất/khôi phục | SW-011: ghi quyền admin và role hạn chế, sao lưu dữ liệu mẫu, restore bản khác, xác nhận số lượng/tổng | S; open-ketoan, open-kiot nếu đã test |
| 01.06 — Handover và lặp lại | Tài liệu hóa công việc, chi phí, quyền thoát | SW-012: người học khác tự dựng lại/làm lại checklist (không cung cấp khóa thật); nhận bộ bàn giao và checklist | S; repo được chọn |

**Gate V01:** demo luồng độc lập, export và restore thành công trên dữ liệu mẫu, giải thích phiên bản và ai kiểm soát tài khoản. Không đạt nếu chỉ đọc slide hoặc để giảng viên thực hiện thay. Nếu tích hợp chưa nghiệm thu, kết thúc bằng phương án độc lập có giá trị.

## V02 — Tự kết nối và giao việc cho AI (Level 2)

**Mục tiêu:** 10 giờ; dùng AI để nối công cụ, không đi sâu coding. Giải thích API và MCP bằng quyền đặt câu hỏi/giao việc; mở từ phạm vi đọc đến nháp có duyệt.

| Chapter | Kiến thức nghiệp vụ | Small Win | Nguồn / kiểm chứng |
|---|---|---|---|
| 02.01 — Một việc, một nguồn sự thật | Khách, hàng, giá, kho, tổ chức, quyền; phân biệt dữ liệu chủ và bản đồng bộ | SW-013: lập bảng master data owner; map 5 khách/5 sản phẩm, không ghép theo tên giống | W; open-ketoan, open-cake |
| 02.02 — API: bàn giao giữa bộ phận | Request, phản hồi, lỗi, chứng từ gốc, mã tham chiếu | SW-014: dùng AI đọc hợp đồng API từ repo và mô tả luồng gửi 1 chứng từ mẫu; thử read hoặc endpoint sandbox được duyệt | S; open-ketoan API |
| 02.03 — MCP: giao công cụ an toàn cho AI | Công cụ, tài nguyên, phạm vi đọc/ghi, tenant, duyệt | SW-015: cấu hình MCP thử nếu phiên bản hỗ trợ, hỏi một báo cáo nguồn mẫu, đối chiếu UI; không dùng token production | R/S; open-ketoan bizcity_mcp contract |
| 02.04 — Kết nối bán hàng và kế toán | Định danh, thời điểm, retry, trùng, trạng thái tiếp nhận | SW-016: gửi chứng từ mẫu hai lần qua harness/fixture; đầu ra kế toán chỉ có một giao dịch hợp lệ theo design, lần lỗi có trạng thái rõ | I hoặc S tùy test; Kiot ↔ Kế Toán |
| 02.05 — Khách sang đơn và người tiếp quản | Một hồ sơ, yêu cầu đặt hàng, quyền sửa, phản hồi | SW-017: mô phỏng CRM → đơn; map ID; có liên kết và người xử lý, không ghi sổ từ CRM | I; open-cake ↔ open-kiot |
| 02.06 — Quy tắc an toàn kết nối | Read-only trước, scope tối thiểu, secrets, log, thu hồi | SW-018: AI được hỏi doanh số mẫu nhưng thao tác sửa/xem tenant khác bị từ chối; kiểm bằng chứng | S/fixture; open-backend, MCP |

**Gate V02:** người học đọc được data contract ở mức nghiệp vụ, biết nơi xác nhận đã tiếp nhận, đối chiếu mẫu và giới hạn quyền. Bài I không là bằng chứng tích hợp production.

## V03 — Vận hành xuyên suốt (Level 3)

**Mục tiêu:** 12 giờ; đi từ sự kiện kinh doanh tới tài chính, hiểu luồng liên phòng ban; một chứng từ có thể truy ngược. Tâm điểm nghiệp vụ, không phải học màn hình.

| Chapter | Kiến thức nghiệp vụ | Small Win | Nguồn / kiểm chứng |
|---|---|---|---|
| 03.01 — Từ mua đến trả tiền (P2P) | Nhu cầu, đơn mua, nhận hàng, công nợ, hóa đơn mua | SW-019: đối chiếu đơn 100, giao 98, hóa đơn 100; lập ngoại lệ 2 đơn vị, xác định người chịu trách nhiệm | R/S + W; open-ketoan, Open BA |
| 03.02 — Từ kho đến bán | Tồn theo kho/lô, kiểm kê, chuyển, FIFO/FEFO theo chính sách | SW-020: nhập 2 lô, chọn lô hạn gần (giả định FEFO), kiểm tồn và chứng từ; giải thích FEFO ≠ định giá vốn | R/S; open-ketoan, Silk FEFO |
| 03.03 — Từ khách đến thu tiền (O2C) | Đơn, giao, bán, phải thu, thu một phần, trả hàng | SW-021: case bán 60, thu 3 triệu, còn phải thu 6 triệu; nối chứng từ và xác nhận thu tiền | R/S; open-ketoan; CRM mock nếu cần |
| 03.04 — Chốt ca, ngày vận hành và đối soát | Tiền đầu ca, doanh số theo phương thức, hoàn tiền, thiếu/thừa, chứng từ chờ | SW-022: fixture ca tiền mặt kỳ vọng 3 triệu thực đếm 2,95 triệu, chênh 50 nghìn; lập điều tra, không tự bù | W/S; Open BA, Store Day; gate I |
| 03.05 — Một sổ, nhiều báo cáo | Giá vốn, doanh thu, công nợ, trial balance, khóa và báo cáo có nguồn | SW-023: mở từ lãi gộp 3 triệu về chứng từ và đối chiếu tồn 4 triệu, AR 6 triệu; ghi rõ thời điểm/scope | R/S; open-ketoan |
| 03.06 — Hóa đơn và giải trình | Liên hệ đơn/chứng từ/hóa đơn điện tử; điều chỉnh, giữ lịch sử, nghĩa vụ theo đối tượng | SW-024: đối chiếu hóa đơn mẫu với đơn và sổ; lập pack chứng cứ cho kế toán duyệt; không phát hành/nộp thật | W/R/S; open-ketoan và nguồn pháp luật hiện hành |

**Gate V03:** chủ/kế toán cùng giải thích trạng thái một giao dịch, chỉ ra ngoại lệ còn mở và trách nhiệm. Mọi tính toán đúng và chứng từ có nguồn. Không công nhận khóa sổ khi thiếu chứng cứ.

## V04 — Tự động hóa và kiểm soát theo ngoại lệ (Level 4)

**Mục tiêu:** 10 giờ; làm cho công việc lặp tự động trong biên giới kiểm soát, giữ việc khó cho người có trách nhiệm, không đẩy rủi ro sang AI.

| Chapter | Kiến thức nghiệp vụ | Small Win | Nguồn / kiểm chứng |
|---|---|---|---|
| 04.01 — Bảng điều hành của chủ | Chỉ số lead/lag, sức khỏe DN, thời điểm cập nhật, drill-down | SW-025: dựng dashboard mẫu 7 chỉ số, mỗi số có source/as-of/status; AI diễn giải, chủ kiểm | W/S; open-ketoan reporting |
| 04.02 — Vốn lưu động và dự báo | Tuổi nợ, hàng chậm bán, lịch thu chi, kịch bản | SW-026: lập forecast 4 tuần và 2 tình huống thu chậm, có thiếu hụt/biện pháp được chủ duyệt | W/S; Open Kế Toán export, IFAC |
| 04.03 — Điều hành nhiều cửa hàng | Chi nhánh, vùng, kho, workspace, luân chuyển và trách nhiệm | SW-027: chuyển 10 đơn vị A→B, nhận 9, báo thiếu 1; tạo bảng trách nhiệm và đối soát hợp nhất fixture | W/S; Open BA / open-ketoan |
| 04.04 — Automation có rào chắn | Triggers, trùng, retry, timeout, nháp, human approval | SW-028: AI soạn nhắc thu nợ cho khách giả, duyệt trước gửi; sự kiện lỗi tạo việc chờ, không tự hạch toán | S/P; Twin Brain / MCP sandbox |
| 04.05 — Dấu hiệu gian lận và sai lệch | Ngoại lệ, đối chiếu độc lập, kiểm soát bù, không quy kết người | SW-029: tìm đơn trùng, trả hàng thiếu đơn gốc và chênh tồn mẫu; lập log điều tra, không tự kết tội | W/S; open-ba, test fixtures |
| 04.06 — Khi hệ thống gián đoạn | Kịch bản sự cố, người chịu trách nhiệm, phục hồi, đối soát sau sự cố | SW-030: mô phỏng mất kết nối; cho chạy lại an toàn trên sandbox, đo RTO/RPO mẫu, đối chiếu đủ giao dịch | W/S; open-backend/open-ketoan; kiểm phiên bản |

**Gate V04:** xử lý ngoại lệ, không để AI vượt quyền; chứng minh số liệu sau recovery; dashboard phân biệt số thực/ước tính/chưa đối soát.

## V05 — Làm chủ giá trị, bản sắc và cải tiến (Level 5)

**Mục tiêu:** 8 giờ; biến kinh nghiệm doanh nghiệp thành tài sản có nguồn, nhờ AI hiện thực hóa nghiệp vụ riêng trên nền mở; tạo năng lực duy trì lâu dài.

| Chapter | Kiến thức nghiệp vụ | Small Win | Nguồn / kiểm chứng |
|---|---|---|---|
| 05.01 — Bản sắc và tri thức của doanh nghiệp | Vì sao khách chọn mình, SOP, chuẩn dịch vụ, quy tắc ngoại lệ | SW-031: tạo 1 trang brand & values canon, 1 SOP hậu mãi, owner/nguồn/phiên bản | W; Twin Brain logic |
| 05.02 — Bộ não thuộc quyền kiểm soát | Kho tri thức, tìm bằng nguồn, quyền theo nhóm, citation | SW-032: đưa 3 tài liệu giả vào kho tri thức thử, hỏi AI và kiểm câu trả lời theo tài liệu, sửa khi nguồn sai | S; twin-brain |
| 05.03 — Kế thừa nghiệp vụ, không làm lại | Business Silk, Trust Silk, BA, trạng thái xác minh | SW-033: tìm một rule FEFO/đối soát công nợ, đọc nguồn, tạo checklist và xác minh fixture | S/W; open-ba và repos nguồn |
| 05.04 — Tùy biến theo yêu cầu của chủ | Business requirements, nghiệm thu, tác động, regression, rollback | SW-034: yêu cầu AI thêm trường dữ liệu/văn bản hiển thị không nhạy cảm trong sandbox, lập acceptance criteria, chạy test hồi quy | S/P; open-backend hoặc repo chấp nhận extension |
| 05.05 — Phương án thay nhà cung cấp | Giấy phép, dữ liệu, config, quản lý khóa, TCO, migration | SW-035: giao cho người khác bộ export/import, tài liệu, tag và bản backup; thử khôi phục hoặc bàn giao | S; repo đã chọn, hoàn nguyên |
| 05.06 — Capstone: doanh nghiệp của chính bạn | Điều phối đa vai trò, nghiệp vụ xuyên suốt, AI có kiểm soát, chuyển giao | SW-036: trình diễn một luồng đã xác minh + kế hoạch 90 ngày và gói bằng chứng; phần chưa tích hợp phải đánh dấu rõ | W/S/R/I theo module |

**Gate V05:** học viên bảo vệ được quyết định quản trị; trình diễn được tài sản doanh nghiệp kiểm soát; người khác thực hiện lại mà không phụ thuộc một tài khoản AI. Mọi nội dung sản phẩm chưa nghiệm thu ở dạng mô phỏng được ghi chú. 

# 6. PHƯƠNG PHÁP SMALL WIN VÀ KHUNG PROMPT

## 6.1. Mỗi bài là một thắng lợi có thể nhìn thấy

Không giảng hai giờ về database rồi mới hỏi doanh nghiệp cần làm gì. Lấy một dòng tiền, một phiếu nhập, một khách hàng hay một việc chốt ca làm đối tượng. Trước hết cho học viên chọn kết quả quản trị; dùng AI đọc hướng dẫn, đề xuất và giải thích kế hoạch; chỉ khi người học duyệt mới thực hiện trên sandbox. Cuối bài bắt buộc giải thích lại bằng lời, xem bằng chứng, kiểm ít nhất một tình huống sai và lưu bài học.

Chu trình: **Hiểu việc → chọn quyền mình cần → mô tả bằng lời → AI đọc nguồn và lập kế hoạch → người duyệt → thực hiện nhỏ → kiểm số đúng/sai → lưu bằng chứng → bàn giao / lặp lại**.

Ví dụ động từ kết quả: truy được đơn, tự xuất dữ liệu, chứng minh tồn kho, bắt được sai lệch, chặn quyền sai, phục hồi bản sao lưu, biết nguyên nhân dòng tiền âm, thay một quy tắc có test. “Hỏi AI được”, “cài xong”, “chạy demo” không đủ nếu thiếu đầu ra và bằng chứng.

### Từ điển cho người low-tech

| Từ | Cách giảng |
|---|---|
| GitHub / repository | Nơi lưu bộ bản thiết kế, tài liệu, lịch sử thay đổi mã; như hồ sơ kỹ thuật có phiên bản |
| Mã nguồn / license | Bản thiết kế có các điều kiện quyền sử dụng và chia sẻ; công khai không tự động là vô điều kiện |
| Server / VPS / cloud | Nơi ứng dụng chạy; phải biết ai quản trị, ai thanh toán, nơi lưu và đường phục hồi |
| Database | Sổ dữ liệu có cấu trúc; không phải file Excel duy nhất, không sửa bừa |
| Backup / restore | Bản sao cứu hộ và việc tập dượt phục hồi; chưa restore thành công thì chưa biết bản sao dùng được |
| API | Cửa nhận/gửi yêu cầu có quy ước; giống bàn giao chứng từ giữa hai bộ phận |
| MCP | Cách để AI tiếp cận công cụ và dữ liệu qua một giao thức; cần khóa quyền và giới hạn phạm vi |
| Master data | Danh mục định danh thống nhất: mặt hàng, khách, nhân viên, đơn vị, chi nhánh |
| Accounting Kernel | Bộ phận logic có thẩm quyền ghi sổ cái; các nguồn khác gửi chứng từ phù hợp |
| Sandbox, test, rollback | Khu tập dượt dùng dữ liệu mẫu, cách kiểm đúng, và đường quay về trạng thái an toàn |
| Agent | Trợ lý nhận việc và thực hiện có công cụ; không phải người chịu trách nhiệm pháp lý |
| Silk / Open BA | Bài học nghiệp vụ/kiểm soát đã được mô tả để người và AI tra, có nguồn và mức bằng chứng |
| Tenant / workspace | Phạm vi doanh nghiệp/đơn vị mà tài khoản được phép truy cập; không lẫn dữ liệu của nhau |

## 6.2. Khung prompt chuẩn: OWNER / nghiệp vụ trước kỹ thuật

Mỗi prompt phải có: vai trò người chủ, tình huống thực, kết quả mong muốn, dữ liệu (mẫu/được phép), nguồn, giới hạn và điều không được làm, điều kiện nghiệm thu, đầu ra bàn giao, bước hỏi lại. Không buộc dùng một hãng AI. Ưu tiên AI làm bạn hướng dẫn, phân tích và thực hiện khi được cấp quyền phù hợp. Không copy nguyên một chuỗi prompt vendor-specific làm giáo trình.

~~~text
Tôi là chủ doanh nghiệp [ngành / số điểm bán / quy mô], không chuyên kỹ thuật.
Việc tôi cần kiểm soát là [vấn đề / quy trình], không phải chỉ tạo thêm một ứng dụng.
Kết quả tôi mong thấy: [số liệu / chứng từ / bằng chứng / quyền kiểm soát].
Nguồn bạn phải đọc: [repo, tag/commit, tài liệu nghiệp vụ, link chính thức].
Chỉ dùng dữ liệu mẫu [fixture], không gửi thông tin nhạy cảm hay lấy khóa thật.
Trước khi làm, hãy:
1. Giải thích bằng ngôn ngữ kinh doanh, nêu giả định và cái chưa biết.
2. Mô tả luồng, người và trạng thái; chỉ ra điểm rủi ro và trách nhiệm.
3. Đưa kế hoạch theo bước nhỏ, ưu tiên cách mặc định trong repo; không tự bịa tính năng.
4. Nêu phần cần người duyệt, sao lưu và cách quay lại. Dừng để tôi duyệt.
Sau khi được duyệt, thực hiện trong sandbox với quyền tối thiểu.
Kiểm chứng bằng [kết quả chuẩn] + tình huống lỗi/trùng/sai quyền [test].
Nêu chính xác cái đã kiểm, cái chưa kiểm và bằng chứng.
Trả checklist để người khác làm lại; không tự ghi sổ/chuyển tiền/nộp thuế/phát hành
hóa đơn/xóa dữ liệu thật; không gọi tích hợp là hoàn tất nếu thiếu bằng chứng.
~~~

### Prompt mẫu cho 6 nhóm việc

- **V00 (chẩn đoán):** “Đừng đề xuất thay phần mềm vội. Hãy hỏi tôi từng bước đơn hàng đi qua ai, tìm ba điểm có thể lệch tiền/hàng, lập bảng trách nhiệm và cách đo. Cho tôi một việc kiểm soát làm được hôm nay.”
- **V01 (setup):** “Đọc README/tag của open-ketoan. Hướng dẫn tôi tạo bản thử trên hạ tầng do tôi có quyền quản lý, dữ liệu công ty giả. Dừng trước mỗi hành động có quyền cao; cho tôi biết cách export, restore và tái thực hiện. Không khai rằng bản chạy production nếu chỉ dùng demo.”
- **V02 (MCP):** “Đọc contract MCP trong repo. Hướng dẫn tôi kết nối chỉ đọc vào tenant mẫu. AI trả doanh số một ngày cùng chứng từ/căn cứ; tôi đối chiếu UI. Thử truy cập tenant ngoài phạm vi và chứng minh bị từ chối; nếu môi trường không có hãy làm worksheet, không giả log.”
- **V03 (nghiệp vụ):** “Tôi nhận 98/100 món nhưng hóa đơn ghi 100. Đừng sửa số; lập phương án đối chiếu ba chứng từ, người xác nhận, trạng thái ngoại lệ và căn cứ kế toán cần duyệt. Viết tiêu chí nghiệm thu bằng số.”
- **V04 (automation):** “Lấy dữ liệu giả 4 tuần, dự báo tiền và cảnh báo khoản phải thu sắp trễ. Gợi ý nhắc nhở, không tự gửi. Mỗi cảnh báo phải có bằng chứng và giả định; khi dữ liệu thiếu phải nói không đủ.”
- **V05 (bản sắc):** “Đọc quy định đổi trả và nguyên tắc phục vụ của doanh nghiệp. Tóm tắt quy tắc có trích nguồn, chỉ ra mâu thuẫn; đề xuất một thay đổi ít rủi ro trên repo, viết acceptance test, không triển khai thật nếu tôi chưa duyệt. Lưu tài liệu bàn giao.”

## 6.3. Cấu trúc bắt buộc từng lesson/Small Win

Mỗi chapter: ID; câu hỏi chủ doanh nghiệp; tình huống; khái niệm dễ hiểu; bản đồ giao thoa/rủi ro; nguyên tắc; Small Win; nguyên văn prompt; nguồn ghim; kết quả đúng; cách kiểm chứng; lỗi hay gặp; bài phản tư; áp dụng vào doanh nghiệp; thời lượng B/P/T; điều kiện tiên quyết; readiness/publication status.

Mỗi lab: ID; repo/path/ref và giấy phép; phiên bản môi trường; dữ liệu mẫu/nguồn; giới hạn quyền; yêu cầu; bước thực hiện có từng checkpoint; tiêu chí PASS/FAIL; test âm (sai quyền, trùng, thiếu dữ liệu, tùy trường hợp); cách khôi phục; evidence log; giải thích ai chịu trách nhiệm; checklist bàn giao; ngày xác minh và người duyệt; hướng dẫn thay thế nếu chưa sẵn sàng. Cấu trúc file YAML frontmatter hoặc JSON chuẩn hóa để website sinh trang và thống kê giờ.

# 7. CASE XUYÊN SUỐT: CỬA HÀNG “AN VIỆT” (GIẢ ĐỊNH)

Dùng một doanh nghiệp hư cấu làm dây xuyên suốt 6 volume; không thay fixture tùy ý giữa bài. Case lõi loại trừ VAT, thuế và chi phí khác để học nguyên lý; **không phải báo cáo kế toán hoặc thuế thực tế**. Phiên bản nâng cao thêm thực tế về nhiều kho, thuế/đổi trả/giá vốn với kế toán duyệt.

## 7.1. Case chuẩn F-001: bán có lãi mà dòng tiền giảm

Đầu kỳ giả định tiền 20 triệu, hàng/phải thu/phải trả = 0. Chủ bỏ vốn ban đầu 20 triệu trong fixture. Nhập 100 sản phẩm A giá vốn 100.000 đồng/đơn vị, thanh toán toàn bộ 10 triệu. Bán 60 sản phẩm giá 150.000 đồng/đơn vị. Thu ngay 3 triệu, 6 triệu chưa thu. Không có chi phí khác và không có thuế trong fixture.

| Dữ kiện/kết quả | Giá trị dự kiến |
|---|---:|
| Giá trị nhập | 10.000.000 |
| Doanh thu | 9.000.000 |
| Giá vốn | 6.000.000 |
| Lợi nhuận gộp | 3.000.000 |
| Tồn cuối | 40 đơn vị = 4.000.000 |
| Phải thu cuối | 6.000.000 |
| Phải trả cuối | 0 |
| Tiền cuối | 13.000.000 |
| Biến động dòng tiền sau vốn ban đầu | -7.000.000 |
| Tổng tài sản cuối | 23.000.000 = tiền 13 triệu + phải thu 6 triệu + tồn 4 triệu |
| Nguồn vốn cuối *theo giả định không chi phí khác* | 23.000.000 = vốn 20 triệu + lãi 3 triệu |

Chủ tự giải thích vì sao thấy lãi 3 triệu nhưng tiền giảm 7 triệu: đã chi 10 triệu, mới thu 3 triệu, tài sản còn nằm ở phải thu và tồn. Số liệu doanh nghiệp thật phức tạp hơn, đừng kết luận sức khỏe tài chính chỉ từ một chỉ số.

Sơ đồ nghiệp vụ cần vẽ tại bài 00.04 và dùng lại ở V03:

~~~mermaid
flowchart LR
 A[Nhu cầu nhập] --> B[Đơn mua]
 B --> C[Nhận hàng và kiểm đếm]
 C --> D[Danh mục / kho / lô]
 B --> E[Chứng từ mua và hóa đơn]
 F[Khách / CRM] --> G[Đơn bán]
 D --> G
 G --> H[Giao hàng / xuất kho]
 G --> I[Thu tiền / phải thu]
 H --> J[Chứng từ bán]
 I --> J
 E --> K[Đối soát và duyệt]
 J --> K
 K --> L[Accounting Kernel]
 L --> M[Sổ và báo cáo]
 M --> N[Quyết định và giải trình]
~~~

Sơ đồ là mô hình nghiệp vụ đích, không phải sơ đồ tích hợp phát hành. Mỗi mũi tên cần ID gốc, nguồn, thời điểm, scope chi nhánh, trạng thái, người chịu trách nhiệm, xử lý lệch.

## 7.2. Bài lỗi có chủ đích (biến thể độc lập từ F-001)

| Fixture | Tình huống | Kỳ vọng & tiêu chí kiểm |
|---|---|---|
| F-002 | Lần gửi đơn bán thứ hai do mất mạng | Không tăng doanh thu/giá vốn hai lần; có log, cùng ID nghiệp vụ; chỉ PASS sản phẩm nếu chạy thật |
| F-003 | Kiểm kho thực 38 thay vì 40 | Chênh -2 đơn vị (-200 nghìn ở giá vốn giả định); lập kiểm kê và điều tra, không tự sửa tồn |
| F-004 | Trả lại 2 đơn vị giá bán 150 nghìn, hàng nhập kho tốt, giảm khoản phải thu (giả định) | Doanh thu 8,7 triệu, giá vốn 5,8 triệu, tồn 4,2 triệu, AR 5,7 triệu, tiền vẫn 13 triệu, lãi gộp 2,9 triệu; liên kết đơn gốc |
| F-005 | Khách thu chậm 4 tuần | AR vẫn 6 triệu nếu chưa có điều chỉnh phù hợp; forecast không giả tiền đã về, xem hạn thanh toán và biện pháp |
| F-006 | Đơn mua 100, thực nhận 98 | Ngoại lệ 2; không chốt số lượng đã nhận là 100; quyết định thanh toán và chứng từ do người có thẩm quyền |
| F-007 | Chốt ca kỳ vọng 3 triệu, đếm 2,95 triệu | Chênh 50 nghìn; ghi nhận ngoại lệ, người điều tra, kết quả; không suy đoán gian lận |
| F-008 | Người phụ trách B thử xem/sửa A không có quyền | Từ chối hoặc dữ liệu bị giới hạn; log theo thiết kế; không lộ thông tin |
| F-009 | Khôi phục backup sandbox | Đối chiếu số chứng từ, tồn, AR, số dư trước/sau, mất tối đa theo mục tiêu phục hồi đã chấp nhận |
| F-010 | Chuyển kho 10 A→B, nhận 9 | Xác minh 1 đang thiếu/đang chuyển; không tự ghi tăng tổng lượng hàng; kiểm trách nhiệm từng điểm và chứng từ |

Mỗi fixture reset trước test. Chỉ chồng biến thể khi định nghĩa lại số chuẩn. Dữ liệu công khai phải **hoàn toàn tổng hợp**; không lấy khách hàng, hợp đồng, hóa đơn thật làm demo. Tách đáp án giảng viên, cho học viên thử trước khi xem.

## 7.3. Capstone — gói làm chủ của một doanh nghiệp

Không cần dựng ERP đúng toàn bộ để tốt nghiệp. Người học chọn phạm vi vừa sức; trình diễn ít nhất một luồng đã xác minh (vd mua → kho → bán → sổ trong ứng dụng có sẵn) và giải thích bằng chứng. Phần CRM/POS rời có thể mock nếu chưa nghiệm thu, không trở thành điều kiện bất khả thi.

Hồ sơ capstone gồm: doanh nghiệp mẫu hoặc dữ liệu đã làm sạch/được phép, bản đồ hiện trạng và mục tiêu, nguồn dữ liệu và người chủ, 3 rủi ro + controls, setup runbook, kết quả F-001 hoặc fixture tương đương, đối soát một ngoại lệ, dashboard có căn cứ, AI prompt log đã lọc secrets, bảng quyền, export/restore test, roadmap 30/60/90, gói bàn giao và giới hạn chưa làm. Kế toán/IT/coach cùng duyệt phần liên quan; owner chịu trách nhiệm chuyển sang dùng thật.

# 8. BẢN ĐỒ REPO VÀ READINESS (SNAPSHOT 01/01/2027)

Đã trực tiếp đọc README trên nhánh mặc định các repo sau và đối chiếu trang [Bizcity.vn](https://bizcity.vn/) và [Open Kiot trên Bizcity](https://bizcity.vn/san-pham/open-kiot/). Blob SHA là định danh nội dung README quan sát được, **không phải commit ứng dụng đã test**. Không có chạy thử live hoặc kiểm tra toàn bộ source/test/CI của từng repo trong nghiên cứu này. Claude phải nghiên cứu sâu code, release, contract/test và thực hành từng bài trước phát hành.

| Nguồn | Vai trò học tập / quan sát hiện tại | README blob SHA |
|---|---|---|
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | README cho biết standalone đã chạy, có API/MCP; website nêu bản 0.6.1 và demo POS/kho/kế toán; bài sản phẩm ưu tiên phiên bản phát hành đã kiểm | 4790b2c4e924d4061f94dfc93cf1d3d18de136da |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | Tại thời điểm đọc, chưa phát hành; standalone thử dữ liệu mẫu; phần tích hợp kế toán mới mock/thử tay một phần, chưa nghiệm thu. Học sandbox; không quảng cáo production | 06374218fe3e789d3f8dd8d86982fec7f2dee34d |
| [open-cake](https://github.com/hoanganh8389/open-cake) | CRM độc lập với UI/dữ liệu mẫu, kết nối kênh và cross-app một phần/mock; không ghi sổ | c386e4214b709b16a3b343f8101295b38bed4b76 |
| [open-backend](https://github.com/hoanganh8389/open-backend) | Nền TypeScript/Node/PostgreSQL; Business/Trust Silk, tái sử dụng. Đào tạo chủ yếu khái niệm, optional extension trong sandbox | a8549164bccde4ba735508c020445ba10e2c95fe |
| [open-ba](https://github.com/hoanganh8389/open-ba) | Thư viện tra cứu có repo nguồn và maturity. README scoreboard ngày 27/12/2026 tách số tài sản và số M2+; không gán quy tắc đã kiểm chỉ vì có tài liệu | 3a2aaf65b84be7eb8338914be8368c5b71d2983b |
| [open-pos](https://github.com/hoanganh8389/open-pos) | Bản plugin WordPress cần Open Kế Toán + bridge để bán thật (README); không áp standalone Kiot cho POS; chưa release tại snapshot | 57f246aa51aadbd07f27f53a3eb9b4873de673c4 |
| [open-crm](https://github.com/hoanganh8389/open-crm) | Plugin WordPress chạy cùng Zalo Brain, chưa nghiệm thu; README nói mã giao diện React chưa public. Không đồng nhất với Open Cake | 0befc336e86f1c115bd1b6f0d1a95173e2efd153 |
| [twin-brain](https://github.com/hoanganh8389/twin-brain) | README giới thiệu WordPress kho tri thức và Zalo trợ lý, tích hợp qua quyền; phải test từng bài và phân biệt tuyên bố README với chứng cứ | ecd97329a83be08016971e7ead6829526539213e |
| [bizcity-open-setup](https://github.com/hoanganh8389/bizcity-open-setup) | Cổng/site manager và điều phối setup; README ghi trạng thái giai đoạn 0 ở phần 21/11, kiểm hiện trạng thực tế trước dùng; fallback setup hướng dẫn chính thức | 2f41a7f40c2f3396b070f77fc07f534cbddcf0a4 |
| [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) | Repo growth, message canon và generator README; Three Less, Silk, tái sử dụng. Dùng đồng bộ thông điệp, không đưa nguyên banner kỹ thuật/campaign gây nhiễu giáo trình | d75df6a9158008b7e00d561198ea044072b721c0 |

**Nguồn Voice:** đã tìm repo tên “voice” dưới tài khoản nêu trên nhưng chưa xác định repo chính xác (fetch 404, search không có kết quả); không suy đoán URL hay công bố vai trò. Claude cần đối chiếu repo, branch và nội dung với chủ dự án trước bổ sung. Nếu Voice là canon giọng thương hiệu, liên kết nguồn sau khi xác thực; nếu là app giọng nói thì đánh giá khả năng hỗ trợ lớp học riêng.

**Nguồn định hướng nội bộ cần giữ:** canon North Star và khung Open Hub đã có trong dự án; bản bàn giao OPEN-BACKEND-CROSS-APP-CONTRACT-SYNC-HANDOFF-SCOREBOARD.md (01/01/2027) nêu cần xác minh E2E cross-app và các hợp đồng/Store Day; không vượt trạng thái bằng lời tiếp thị. Tài liệu kiến trúc Twin Brain của dự án là nguồn bổ sung cho volume tri thức. Dùng tài liệu hiện hành và kiểm lại sản phẩm trước phát hành.

## 8.1. Nguồn nào quyết định điều gì

- Tầm nhìn và giá trị: canon do chủ dự án duyệt; README website không tự định nghĩa lại.
- Tuyên bố code/feature: release, version, hợp đồng, docs nguồn và bằng chứng chạy/test.
- Nghiệp vụ: chính sách loại doanh nghiệp, kế toán/BA duyệt, Open BA/Silk có mức bằng chứng, các quy định hiện hành.
- Curriculum: bizcity-learning lưu giả lập, bài giảng, rubric và bằng chứng học tập; không fork lại source sản phẩm hay sửa quy tắc gốc chỉ để lab PASS.
- Landing page: đọc readiness manifest từ bizcity-learning; giải thích dùng độc lập hoặc nối thêm theo hiện trạng; link trang chính thức từng sản phẩm và hướng dẫn cụ thể.

## 8.2. Readiness promotion gate (không có ngoại lệ do marketing)

Trạng thái: DRAFT → SOURCE_REVIEWED → WORKSHEET_VERIFIED hoặc SANDBOX_VERIFIED → RELEASE_VERIFIED → E2E_VERIFIED (nếu bài tích hợp) → PUBLIC_APPROVED. Nhánh BLOCKED / RETIRED cho feature chưa sẵn sàng/đã đổi. Một bài worksheet có thể public khi được duyệt chính xác và gắn nhãn mô phỏng. Một bài standalone có thể public nếu chạy được phạm vi đã nêu và đủ gate. E2E cần 2 hay nhiều app chạy **phiên bản thực**, show đường trạng thái thực, dữ liệu và đối soát, lỗi retry/trùng, phạm vi quyền; mock không được gắn E2E_VERIFIED.

Ghim commit/tag/env (không chỉ main), data fixture, log đã lọc, ảnh minh chứng đã ẩn dữ liệu, hash output khi thích hợp, thời gian, reviewer, limitation, rollback. Test dạy học: người low-tech khác làm lại không nhờ tác giả. Nếu dependency release thay đổi, chuyển sang cần review trước khi bài public lại. Dữ liệu phi production và sandbox riêng mặc định.

# 9. MÔ HÌNH ĐÀO TẠO VÀ CHUYỂN GIAO — TRỌNG TÂM KINH DOANH NGẮN HẠN

Mục đích thương mại không phải bán quyền truy cập vào phần mềm mà là nâng năng lực làm chủ một cách có trách nhiệm, có chi phí và phạm vi minh bạch. Tự chủ càng cao, khách hàng càng ít phụ thuộc vào BizCity; đó là thành công chứ không phải mất khách.

| Tầng năng lực | Đề xuất hình thức | Thứ người học nhận được |
|---|---|---|
| Open Software | Repo, docs, demo và giấy phép được công bố | Có quyền theo giấy phép, tự trải nghiệm, lựa chọn phù hợp |
| Open Academy / BizCity Learning | Giáo trình public, bài học ngắn, worksheet, lab kiểm chứng, lớp đồng hành | Hiểu nghiệp vụ, tự làm Small Win, năng lực kiểm chứng |
| Open Masters | Chương trình coach/chuyên gia theo ngành (giai đoạn sau) | Năng lực hướng dẫn và chuyển giao, có kết quả được đánh giá |
| Open Hub | Có thể phân phối lớp theo ngành/địa phương và hỗ trợ triển khai | Tiếp cận SME/low-tech, không khóa hệ sinh thái hay dữ liệu |

### Đề xuất sản phẩm đào tạo

1. **Mở khóa tư duy (miễn phí/public):** V00, tự đánh giá và một Small Win, mẫu 30–60 phút; dẫn tới lộ trình phù hợp.
2. **AI Setup thực chiến:** V01, 1–n buổi thực hành, học viên thực hiện lại; có track kế toán/bán hàng/CRM tùy readiness.
3. **Kết nối có kiểm soát:** V02 theo khả năng sản phẩm; từ hỏi báo cáo read-only tới hợp đồng và bản đồ kết nối. 
4. **Điều hành xuyên suốt và quản trị vốn:** V03–04, ưu tiên chủ, kế toán, COO cùng học; bài tình huống và đối soát.
5. **Làm chủ giá trị và bản sắc:** V05, kho tri thức, SOP, cải tiến bằng AI, phương án chuyển giao.
6. **Gói chuyển giao cho doanh nghiệp:** assessment, chọn luồng thực tế, cài sandbox, làm pilot có gate, đào tạo owner, chuyển giao tài sản và kiểm lại sau 30 ngày. Điều kiện, phí (nếu có), nhân sự, phạm vi và thời gian do BizCity xác nhận trước khi công bố; không bịa giá, bảo đảm ROI, hoặc kết quả pháp lý.
7. **Train-the-trainer (sau pilot):** coach có khả năng hướng dẫn người khác hoàn thành một Small Win, chỉ ra rủi ro và giới hạn; chỉ làm chứng nhận năng lực sau khi có quy chế, giám khảo và tiêu chuẩn công khai. Không gọi đây là chứng chỉ hành nghề kế toán/pháp lý.

**Giữ đúng cam kết founder đang công bố tại README:** hỗ trợ miễn phí 100% từ tư vấn, cài đặt, cập nhật và chỉnh sửa tới khi hệ thống chạy ổn định, sử dụng thực tế, cho nhóm doanh nghiệp/cửa hàng áp dụng theo lời cam kết hiện hành. Không tự thu phí phần đã cam kết miễn phí. Đào tạo theo lớp, chuyển giao năng lực chuyên sâu, tư vấn chuyên biệt có thể là sản phẩm giá trị riêng, nhưng phải để chủ xác nhận ranh giới với hỗ trợ miễn phí và công bố rõ. Không tự thu hẹp/mở rộng cam kết. 

Chi phí hạ tầng, AI model, domain, dịch vụ bên thứ ba và nhân sự vẫn có thể phát sinh; mã nguồn mở không đồng nghĩa mọi thứ không tốn chi phí.

### North Star đo thành công

Quan trọng hơn số sao GitHub, lượt xem, số prompt hay số người đã nghe giảng là **số doanh nghiệp Việt Nam có khả năng tự làm chủ công nghệ được chứng minh**, đo không trùng doanh nghiệp trong kỳ.

- Mức O0: biết vấn đề và lập bản đồ quyền/dữ liệu (baseline).
- O1: tự vận hành được 1 luồng thử đã xác minh, có quyền và export/restore phù hợp, làm lại.
- O2: tự kiểm một bàn giao hoặc kết nối đã nghiệm thu trong phạm vi được ghi nhận; xử lý ngoại lệ.
- O3: vận hành pilot thực, có đối soát/backup, tài liệu bàn giao, người chịu trách nhiệm và kế hoạch duy trì; không yêu cầu đã tích hợp mọi app.
- O4: chủ động cải tiến SOP/quy trình/tri thức và chuyển giao cho người khác.

North Star ban đầu: số doanh nghiệp **O1+ có bằng chứng và người chịu trách nhiệm**, theo dõi thêm O3+ và retention 30/90 ngày. Đây là chỉ số chương trình đề xuất, không hứa con số đã đạt; tránh dùng số đăng ký làm số đã tự chủ. Có thể bổ sung hiệu quả đo trước/sau: số lần nhập lại/đơn, giờ đối soát, tỷ lệ đối soát khớp trong phạm vi, thời gian truy chứng từ, chênh lệch tồn, AR trễ, khả năng phục hồi, số tác vụ không cần giảng viên, chi phí ròng. Mỗi chỉ số có mẫu số, thời kỳ, điều kiện so sánh; không suy diễn quan hệ nhân quả từ số trước/sau đơn giản.

## 9.1. Rubric đánh giá học viên và doanh nghiệp

| Tiêu chí | Trọng số (đề xuất) | Bằng chứng |
|---|---:|---|
| Hiểu nghiệp vụ và bất cập xuyên suốt | 25 | map, câu hỏi và trách nhiệm |
| Kiểm soát dữ liệu, số liệu và ngoại lệ | 25 | đối soát, fixture đúng, truy chứng từ |
| Quyền tự chủ/hạ tầng/backup/bàn giao | 20 | export, restore, checklist, owner |
| Sử dụng AI có kiểm soát và tái thực hiện | 15 | prompt, nguồn, test, giải thích |
| Giữ tri thức, giá trị và bản sắc | 15 | SOP, nguồn, version, duyệt |

Thang 0–100: đề xuất 80+ và đủ gate bắt buộc mới hoàn thành core; không có điểm bù cho thất bại an toàn (lộ secrets, hành động ghi ngoài quyền, sai số trọng yếu chưa giải thích, không restore theo scope, bằng chứng giả). Bài low-tech có thể thực hiện cùng coach, nhưng chỉ công nhận năng lực khi học viên tự làm hoặc tự giao đúng yêu cầu và kiểm lại được. Nhãn O0–O4 khác với maturity M1–M5 của Silk và readiness của lab.

# 10. KHUNG LANDING PAGE PUBLIC TRÊN BIZCITY.VN

Không thiết kế site học AI chung chung, không mở bằng logo công nghệ, dàn repo hay những biểu ngữ kiểu “KILL SAAS NOW”, “10 minutes 90% done”. Đừng lấy “nỗi đau” làm trọng tâm marketing liên tục. Bắt đầu bằng **khả năng chủ doanh nghiệp có được** và câu chuyện kinh tế, giải thích ngắn rủi ro hệ thống, minh chứng đúng hiện trạng. Giọng bình dị, tự tin, thực chất, tôn trọng các lựa chọn phần mềm khác. Kỹ thuật nằm sau bước chọn lộ trình.

## 10.1. Website architecture (đề xuất URL, chưa công bố)

- /dao-tao/ — BizCity Learning / tầm nhìn, đầu ra, lộ trình 6 level.
- /dao-tao/lam-chu-cong-nghe/ — chương trình core và bài đánh giá O0.
- /dao-tao/[volume-slug]/ — trang giới thiệu volume, chapter, readiness, thời lượng và prerequisites.
- /dao-tao/[volume-slug]/[chapter-slug]/ — bài học, worksheet, Small Win theo phạm vi.
- /dao-tao/thuc-hanh/[small-win-slug]/ — prompt copy, nguồn phiên bản, bước, expected result, kiểm chứng, cách khắc phục, nhãn môi trường.
- /dao-tao/lo-trinh/cua-hang/ ; /dao-tao/lo-trinh/chuoi-ban-le/ ; /dao-tao/lo-trinh/chu-doanh-nghiep/ ; /dao-tao/lo-trinh/ke-toan/ — chỉ lọc/tổ chức lại nội dung core bằng ID, không nhân bản nguồn.
- /dao-tao/chuyen-giao/ — phạm vi và đăng ký, giới hạn hỗ trợ, cách đo kết quả.
- /dao-tao/thu-vien/ — glossary, template, case công khai, Open BA.
- /dao-tao/tien-do/ — những lab đã nghiệm thu, đang phát triển, blocked; click tới bằng chứng phù hợp với công khai.

Các route là đề xuất; Claude audit website/hạ tầng CMS và SEO slug hiện tại, tránh xung đột. Link tới https://bizcity.vn/san-pham/open-kiot/ và các trang sản phẩm đã xác minh, GitHub, hướng dẫn sử dụng độc lập và tích hợp theo trạng thái, không invent link. Growth repo chịu đồng bộ brand/README; learning repo chịu bài học và data manifest.

## 10.2. Hero copy theo canon (bản mẫu để triển khai)

**Làm chủ công nghệ. Làm chủ dữ liệu. Làm chủ doanh nghiệp của chính bạn.**

BizCity Learning giúp chủ doanh nghiệp Việt Nam, dù không biết lập trình, hiểu và kiểm soát hệ thống vận hành của mình — từ khách hàng, bán hàng, mua hàng, kho, dòng tiền đến sổ sách và tri thức doanh nghiệp. Từng bước học cách tự dùng AI cùng bộ mã nguồn mở để thiết lập, kiểm chứng, cải tiến và chuyển giao theo nhu cầu thực của doanh nghiệp.

**Đây không phải khóa học sử dụng AI. Đây là hành trình làm chủ doanh nghiệp trong kỷ nguyên AI.**

CTA chính: **Bắt đầu với một Small Win miễn phí**. CTA thứ hai: **Xem lộ trình từ cơ bản đến làm chủ**. CTA theo nhu cầu: **Đánh giá mức độ tự chủ của doanh nghiệp** / **Trao đổi về chuyển giao**.

### Thứ tự phần landing (giữ ngắn ở homepage)

1. Vision + Hero + CTA thực hành.
2. Bốn tài sản thuộc quyền kiểm soát: khách hàng, giao dịch, sổ sách, công nghệ; bên cạnh tri thức và bản sắc. Minh chứng được bằng việc gì.
3. Minh họa xuyên suốt: khách → đơn → kho → hóa đơn → tiền → sổ → quyết định; switch hiển thị “đã chạy / đang phát triển” với nguồn. Một case lãi 3 triệu nhưng tiền giảm 7 triệu, trình bày bằng số minh họa.
4. Lộ trình 6 level dễ→khó, cho người không biết kỹ thuật; rõ thời lượng đề xuất và output.
5. Chọn cách bắt đầu: một ứng dụng độc lập; mở rộng từng connector; không bắt buộc thay hệ thống đang dùng ngay.
6. Bộ mã nguồn và why open, vai trò Open Kế Toán / Kiot / Cake / Backend / BA / Twin Brain, trạng thái trực quan; website link và docs.
7. Các Small Win đã kiểm chứng: 3–5 bài demo, nút “Tự làm lại” và rubric/outcome. Không đưa bài đang draft như đã hoàn thành.
8. Mô hình đào tạo/chuyển giao, cách xác nhận kết quả, ranh giới hỗ trợ, chi phí khi có.
9. Câu hỏi thường gặp: cần biết code? cần bỏ SaaS? ai giữ dữ liệu? sao lưu? dùng độc lập? nối thế nào? bản nào sẵn sàng? có được bảo đảm đúng thuế? Giải thích trung thực.
10. Tầm vóc chung: mỗi doanh nghiệp làm chủ thêm tri thức và công nghệ là thêm năng lực kinh tế Việt Nam; chia sẻ bằng chứng và đóng góp, CTA vào GitHub/BizCity.

Website phải đọc tốt mobile, tiếng Việt dễ hiểu, nội dung accessible, dùng nội dung versioned, hình minh họa nghiệp vụ thật/fixture giả lập, không chứa dữ liệu khách thật. No marketing badges không cần thiết. Bài có mục tiêu, thời gian, trình độ, trạng thái và nút xem nguồn; dùng learning analytics tổng hợp/ít dữ liệu, chỉ opt-in nếu phù hợp, không yêu cầu số liệu kế toán thật để đăng ký. Video hướng dẫn phải quay bản đã nghiệm thu, có phụ đề và timestamp phiên bản; số lượt xem không phải bằng chứng học được.

# 11. CẤU TRÚC REPO BIZCITY-LEARNING

Đề xuất cấu trúc versioned, dễ cho người và AI, markdown first; website/công cụ có thể đọc frontmatter, không đóng chặt vào frontend framework.

~~~text
bizcity-learning/
  README.md                      # tầm nhìn; bắt đầu; roadmap; readiness; website
  AGENTS.md                      # yêu cầu bất biến cho AI/Claude, không lặp canon
  LICENSE                        # chủ quyết định giấy phép nội dung; CC BY/CC BY-SA chỉ là đề xuất
  CANON/
    VISION.md
    VALUES.md
    BRAND-VOICE.md               # ghim nguồn Growth/Voice khi đã xác minh
    LEARNING-PRINCIPLES.md
    AI-SAFETY-AND-DATA.md
    MASTER-BRIEF.md              # tài liệu này
  curriculum/
    index.yml                    # volumes, chapters, thời lượng, outcomes
    V00-ownership/
      README.md
      chapters/00.01.md ... 00.06.md
    V01-setup/
    V02-connect/
    V03-business-flow/
    V04-controls-automation/
    V05-identity-mastery/
  smallwins/
    SW-001/lesson.md
    SW-001/README.md             # hướng dẫn người học
    SW-001/prompt.md
    SW-001/expected.yml
    SW-001/evidence/README.md    # mẫu bằng chứng đã lọc; không secrets/PII
    ...
  cases/
    AN-VIET/
      README.md
      fixtures/F-001.csv
      fixtures/F-002.yml ... F-010.yml
      business-flow.md
      answers/                   # cân nhắc tách cho giảng viên
  sources/
    repo-registry.yml
    research.md
    legal-register.yml
    readiness.yml
    source-review-log.md
  rubrics/
    learner-score.yml
    ownership-maturity.yml
    capstone.md
  templates/
    lesson.md
    smallwin.md
    prompt.md
    business-map.md
    controls-register.md
    transfer-pack.md
    data-inventory.md
    case-study.md
  learning-paths/
    chu-cua-hang.md
    chu-doanh-nghiep.md
    chuoi-ban-le.md
    ke-toan.md
    coach.md
  website/
    content-manifest.yml
    routes.yml
    landing-brief.md
    public-copy.md
  governance/
    CONTRIBUTING.md
    RELEASE-GATES.md
    ROADMAP.md
    CHANGELOG.md
  tools/                         # schema/link/time budget/readiness validator (tùy stack)
  .github/workflows/             # CI kiểm nội dung; không tự deploy khi chưa duyệt
~~~

Không đưa nội dung doanh nghiệp riêng lên GitHub công khai. Giữ repo học viên/assessment riêng của nơi đào tạo theo quyền và chính sách. Tài liệu sản phẩm link về nguồn. Giấy phép học liệu phải được chủ duyệt (mã nguồn theo giấy phép từng repo; nội dung, hình, tài liệu bên thứ ba có quyền khác nhau). Đừng copy toàn văn tài liệu bên thứ ba.

### Schema gợi ý một chapter

~~~yaml
id: V03-CH03
volume: V03
title: Tu khach den thu tien
primary_audience: [owner, accountant]
outcomes:
  - Phan biet doanh thu va tien da thu
  - Doi soat khoan phai thu
time_minutes:
  business: 80
  practical: 30
  technical: 10
smallwins: [SW-021]
fixtures: [F-001]
sources:
  - repo_id: open-ketoan
    ref: pending_verified_pin
    path: pending_verified_path
readiness: DRAFT
public_ready: false
review:
  business: pending
  tech: pending
  coach: pending
~~~

Giờ mẫu chapter chỉ minh họa schema; tổng cộng phải khớp các volume sau khi phân bổ từng bài, không bắt buộc tất cả chapter bằng nhau. Source pending không được qua CI public.

# 12. KẾ HOẠCH THỰC THI CHO CLAUDE (SMALL WIN CẤP DỰ ÁN)

Không triển khai nhiều tháng nội dung trước khi thử với người học. Bắt đầu từ core learning và một ca end-to-end nghiệp vụ **có thật trên bản đã kiểm**; việc đồng bộ app riêng là track song song khi repo có evidence.

| Giai đoạn | Việc | Đầu ra nghiệm thu |
|---|---|---|
| P0 — Audit / Canon | Kiểm Growth, xác định Voice, website, README và code/release/contract/guides của repo; xác nhận chính sách free support, giấy phép, URL. Gắn nguồn và readiness | Repo registry, canon, baseline, danh sách blockers, roadmap được owner duyệt |
| P1 — Skeleton | Dựng repo, cấu trúc, 6 volume/36 chapter/36 SW ID, templates, schema và validator | Tất cả ID độc nhất, link map, time budget tổng 60h, technical 10–15%, **draft** đúng nhãn |
| P2 — First Wins | Hoàn chỉnh và thử SW-001,003,007,008,009,011; 1 guide đọc số/case và 1 setup đã chạy | 6 bài core có nguồn, output/negative test khi áp dụng, walkthrough, thực hiện lại bởi người khác |
| P3 — Pilot | Tổ chức nhóm chủ cửa hàng/kế toán; hỏi insight, đo pre/post, ẩn danh; chỉnh giọng và cấu trúc | Báo cáo ẩn danh, tỷ lệ tự làm có mẫu số, blockers; không tuyên bố đại diện |
| P4 — Publish | Landing /dao-tao/ đề xuất; mở V00 và bài đã public approved, link product/docs; không đặt form thu dữ liệu nhạy cảm | Website manifest, kiểm links/mobile/CTA, nhãn readiness, duyệt owner |
| P5 — Scale | Hoàn thiện standalone, MCP read-only, luồng P2P/O2C/Store Day; E2E riêng từng contract khi có | 36 lab hoặc ghi rõ backlog, phiên bản và bằng chứng; coach/review rubric |

**90 ngày đề xuất (không phải deadline cam kết):** ngày 1–30: P0–P2 và V00/V01 pilot; ngày 31–60: V02–V03, đối soát với bản chứng minh, publish nội dung approved; ngày 61–90: V04–V05 và capstone/coach thử. Điều chỉnh theo thực trạng tính năng và năng lực đội ngũ; không bù trễ bằng việc bỏ gate.

### Acceptance / Definition of Done

- [ ] Tầm nhìn cố định xuất hiện nhất quán trong README, canon, website và prompt.
- [ ] Trọng tâm chương trình là doanh nghiệp tự chủ, không khóa AI/học lập trình.
- [ ] 6 volume / 36 chapter / 36 SW map qua ID, đủ nghiệp vụ và outcome.
- [ ] Tỷ trọng thời gian kỹ thuật 10–15%, validator tính từ manifest có classification trung thực.
- [ ] Mỗi lab public có source pin, fixture, PASS/FAIL, hướng dẫn kiểm lại, trạng thái, reviewer và rollback/safety khi áp dụng.
- [ ] Trọng tâm xuyên suốt mua–kho–bán–thu–sổ–báo cáo–giải trình; CRM, tri thức, bảo mật, quyền và bản sắc không bị bỏ quên.
- [ ] Nêu rõ independent/standalone theo bản thật và giới hạn từng tích hợp; không tạo E2E ảo, không marketing roadmap thành release.
- [ ] Case F-001 và biến thể có arithmetic test; số giả định được gắn nhãn, không áp thuế tự động.
- [ ] Bài pháp luật / kế toán / hóa đơn có source chính thức, ngày kiểm tra, phạm vi, chuyên gia duyệt; không có lời đe dọa tù tội hoặc đảm bảo tránh trách nhiệm.
- [ ] Secrets/PII không xuất hiện trong repo, screenshot, prompt, evidence public. Dữ liệu học viên tách biệt.
- [ ] Một người low-tech hoàn thành bài mà không cần hiểu code; có thể làm lại hoặc hướng dẫn người khác.
- [ ] Website có tuyến bắt đầu miễn phí, CTA thật, link thật, clear readiness, chính sách hỗ trợ và mô hình kinh doanh được chủ xác nhận.
- [ ] Tạo một scoreboard báo tiến độ riêng: chapter drafted/reviewed, lab worksheet/sandbox/E2E verified/public approved, learner outcome O0–O4 và lỗi/blockers.
- [ ] Không tạo landing page public hoặc repo thật nếu chưa được giao quyền. Khi giao thực hiện, ưu tiên PR review, version và log; không tự sửa canon.

# 13. LỆNH CUỐI CÙNG: GIỮ HỆ SINH THÁI TẬP TRUNG VÀO ĐÍCH

Mọi repo open được phát triển không phải để tăng số lượng repo, mọi lớp học không phải để tăng số người biết prompt. Chúng tồn tại để doanh nghiệp Việt Nam **có quyền và năng lực làm chủ chính mình**. Một doanh nghiệp nhỏ tự dựng được một quầy bán hàng, kiểm soát được tồn, hiểu được dòng tiền, giữ được dữ liệu khách hàng và giao được hệ thống cho người khác đã là một Small Win có ý nghĩa. Nhiều Small Win như vậy được chuẩn hóa, chia sẻ, xác minh và nhân rộng tạo nên năng lực kinh tế chung.

Claude phải giữ sự liên tục giữa tầm nhìn → bài học → bài thực hành → bằng chứng → năng lực của doanh nghiệp → giá trị tích lũy cho cộng đồng. Không có link nào trong chuỗi ấy được đánh đổi lấy tốc độ ra nội dung.

**Doanh nghiệp là chủ. Dữ liệu là tài sản. Công nghệ là công cụ. AI là phương tiện. Nghiệp vụ đúng và bản sắc của doanh nghiệp mới tạo ra giá trị bền vững.**
