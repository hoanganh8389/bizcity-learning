// Nạp 2 khách và 4 đơn mẫu (700.000đ) rồi chốt ca ở quầy Q1 của một bản thử Open Kiot trên chính máy này, sau khi đã nạp cửa hàng An Việt.
//   KIOT_KEY=<khoá dev trong .env của Open Kiot> node nap-don.mjs http://127.0.0.1:8130
// Chạy lại không tạo trùng: thấy đơn mẫu thì dừng. Có đơn khác hoặc ca đang mở thì cũng dừng, không đụng vào.
const goc = process.argv[2] ?? '', KEY = process.env.KIOT_KEY;
if (!KEY || !/^http:\/\/127\.0\.0\.1:\d+$/.test(goc)) { console.error('Dùng: KIOT_KEY=… node nap-don.mjs http://127.0.0.1:<cổng>'); process.exit(2); }
const goi = async (method, path, body) => {
  const r = await fetch(`${goc}/api/v1${path}`, { method, headers: { 'x-api-key': KEY, 'content-type': 'application/json', 'idempotency-key': crypto.randomUUID() }, body: body && JSON.stringify(body) });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error(`${method} ${path}: ${r.status} ${j?.error?.message ?? ''}`);
  return j.data;
};
const ngay = (lui) => new Date(Date.now() - lui * 864e5).toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
const KHACH = { 1: ['0900000001', 'Khách Mẫu 01'], 2: ['0900000002', 'Khách Mẫu 02'] };
const DON = [[1, { 'SP-A': 2 }, 'TM', 300000], [0, { 'SP-B': 1 }, 'CK', 50000], [1, { 'SP-A': 1, 'SP-B': 1 }, 'TM', 200000], [2, { 'SP-A': 1 }, 'CK', 150000]];
try {
  const cu = await goi('GET', `/kiot/ban-hang?quay=Q1&from=${ngay(30)}&to=${ngay(0)}&limit=200`);
  if (cu.total) {
    const du = cu.total >= 4 && cu.items.filter((d) => d.partner_phone === KHACH[1][0]).length >= 2;
    if (!du) throw new Error('Quầy Q1 đã có đơn khác: trả bản thử về ban đầu rồi chạy lại');
    console.log(`Đơn mẫu đã có sẵn, ngày ${[...new Set(cu.items.map((d) => d.business_date))].join(', ')}. Không nạp thêm.`);
  } else {
    const hang = Object.fromEntries((await goi('GET', '/catalog/item')).data.map((x) => [x.code, x.id]));
    if (!hang['SP-A'] || !hang['SP-B']) throw new Error('Chưa có hàng mẫu: chạy tools/an-viet-kiot.mjs trước');
    const ca = await goi('POST', '/kiot/ca/mo', { quay: 'Q1', opening_cash: '500000' });
    for (const [phone, name] of Object.values(KHACH)) await goi('POST', '/kiot/khach', { phone, name, address: '', tax_code: '', email: '' });
    for (const [k, mon, method, tien] of DON) {
      await goi('POST', '/kiot/ban-hang', {
        quay: 'Q1', source: 'GAN_SHOP', expected_total: String(tien), ...(k && { partner_phone: KHACH[k][0], partner_name: KHACH[k][1] }),
        lines: Object.entries(mon).map(([ma, qty]) => ({ line_key: crypto.randomUUID().replace(/-/g, ''), item_id: hang[ma], unit: 'Cái', qty: String(qty) })),
        payments: [{ method, amount: String(tien), ...(method === 'TM' && { tendered: String(tien) }) }],
      });
    }
    await goi('POST', '/kiot/ca/chot', { ca_id: ca.ca_id, counted_cash: '1000000', cash_count: [{ denom: 500000, qty: 2 }], cash_other: '0' });
    console.log('Đã nạp 2 khách, 4 đơn mẫu, tổng 700.000đ, và chốt ca ở quầy Q1.');
  }
} catch (e) { console.error('LỖI ' + e.message); process.exitCode = 1; }
