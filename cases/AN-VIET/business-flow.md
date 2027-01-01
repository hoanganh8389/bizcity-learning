# Luồng nghiệp vụ đích

Đây là mô hình nghiệp vụ để học, không phải sơ đồ tích hợp đã phát hành.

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

Mỗi mũi tên cần: mã gốc, nguồn, thời điểm, chi nhánh, trạng thái, người chịu trách nhiệm và cách xử lý khi lệch.
