// Nạp cửa hàng mẫu An Việt vào một bản thử Open Kiot đang chạy trên chính máy này (bản mới, chưa có hàng).
//   KIOT_KEY=<khoá dev trong .env của Open Kiot> node tools/an-viet-kiot.mjs http://127.0.0.1:8130
const goc = process.argv[2] ?? '', KEY = process.env.KIOT_KEY;
if (!KEY || !/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(goc)) { console.error('Dùng: KIOT_KEY=… node tools/an-viet-kiot.mjs http://127.0.0.1:<cổng API>'); process.exit(2); }
const goi = async (method, path, body) => {
  const r = await fetch(`${goc}/api/v1${path}`, { method, headers: { 'x-api-key': KEY, 'content-type': 'application/json', 'idempotency-key': crypto.randomUUID() }, body: body && JSON.stringify(body) });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error(`${method} ${path}: ${r.status} ${j?.error?.message ?? ''} ${(j?.error?.details ?? []).join?.('; ') ?? ''}`);
  return j.data;
};
try {
  if ((await goi('GET', '/catalog/item')).data.length) throw new Error('Bản thử đã có hàng: dùng bản mới');
  await goi('POST', '/kiot/quay', { code: 'Q1', name: 'Quầy 1', kho: 'KHO1' });
  for (const [code, name, ma, gia, ton] of [['SP-A', 'Sản phẩm A', '8930000000017', '150000', '100'], ['SP-B', 'Túi đựng mẫu B', '8930000000024', '50000', '100']]) {
    await goi('POST', '/catalog/item', { code, name, uom: 'Cái' });
    const id = (await goi('GET', '/catalog/item')).data.find((x) => x.code === code).id;
    await goi('POST', `/catalog/item/${id}/codes`, { kind: 'barcode', code: ma });
    await goi('POST', '/kiot/hang-ban', { item_id: id, tax_code: 'KCT' });
    await goi('POST', '/kiot/gia', { item_id: id, unit: 'Cái', kho: '', gia });
    await goi('POST', '/kiot/ton-kho/kiem-ke', { kho: 'KHO1', lines: [{ item_id: id, counted: ton }] });
  }
  await goi('PUT', '/kiot/cai-dat/khung-gio', { branch: '', open: '00:00', close: '23:59' });
  console.log('Đã nạp: quầy Q1, SP-A 150.000đ và SP-B 50.000đ, mỗi thứ 100 cái. Mở màn bán hàng để bắt đầu.');
} catch (e) { console.error('LỖI ' + e.message); process.exitCode = 1; }
