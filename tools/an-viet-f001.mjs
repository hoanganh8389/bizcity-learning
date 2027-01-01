import { randomUUID } from 'node:crypto';
// Nạp dữ liệu mẫu An Việt (F-001) vào bản thử Open Kế Toán v0.6.1, hoặc chỉ đọc 4 số để đối chiếu.
//   KT_PASSWORD='...' node tools/an-viet-f001.mjs nap   http://127.0.0.1:8088
//   KT_PASSWORD='...' node tools/an-viet-f001.mjs doc   http://127.0.0.1:8089
// Chỉ nhận địa chỉ trên chính máy này. Mật khẩu chỉ lấy từ biến môi trường, không in ra.
const [viec, goc = 'http://127.0.0.1:8088'] = process.argv.slice(2);
const may = new URL(goc).hostname;
if (!['nap', 'doc'].includes(viec) || !['127.0.0.1', 'localhost'].includes(may) || !process.env.KT_PASSWORD) {
  console.error('Dùng: KT_PASSWORD=... node tools/an-viet-f001.mjs nap|doc http://127.0.0.1:<cổng>'); process.exit(2);
}
const NGAY = process.env.KT_NGAY ?? '2027-01-01', THANG = NGAY.slice(0, 7), CN = 'AV01', KHO = 'AV01-KHH';
let ve;
async function goi(method, path, body, daCo = false) {
  const r = await fetch(`${goc}/api/v1${path}`, { method, headers: { 'content-type': 'application/json', ...(method !== 'GET' && { 'idempotency-key': randomUUID() }), ...(ve && { authorization: `Bearer ${ve}` }) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(30000) });
  const j = await r.json().catch(() => null);
  if (r.status === 409 && daCo) return null; // danh mục đã gõ tay ở SW-008: dùng lại
  if (!r.ok) throw new Error(`${method} ${path.split('?')[0]}: ${r.status} ${j?.error?.message ?? ''} ${[j?.error?.details ?? []].flat().map((d) => d?.message ?? String(d)).join('; ')}`);
  return j.data;
}
async function doc() {
  const q = `from=${NGAY}&to=${NGAY}&branchCodes=${CN}`;
  const [ct, ton, no, tien] = await Promise.all([
    goi('GET', `/documents?from=${NGAY}&to=${NGAY}&pageSize=50&branchCode=${CN}`), goi('GET', `/inventory/stock-movement?${q}`),
    goi('GET', `/partners/KH-BINH/balances?asOf=${NGAY}`), goi('GET', `/reports/cash-balances?${q}`)]);
  return { so_chung_tu: ct.filter((d) => d.docType !== 'cogs').length, ton: ton.rows.find((r) => r.sku === 'SP-A')?.closingQty ?? 0, gia_tri_ton: ton.rows.find((r) => r.sku === 'SP-A')?.closingValue ?? 0, phai_thu: no.accounts[0]?.balance ?? 0, tien: tien.totals.closing };
}
async function nap() {
  if ((await goi('GET', `/documents?from=${NGAY}&to=${NGAY}&pageSize=1&branchCode=${CN}`).catch(() => [])).length) throw new Error(`Chi nhánh ${CN} đã có chứng từ: dùng bản thử mới`);
  await goi('POST', '/branches', { code: CN, name: 'An Việt - Cửa hàng 1' }, true);
  await goi('POST', '/warehouses', { code: KHO, name: 'Kho An Việt', branchCode: CN, typeCode: 'KHH' }, true);
  for (const [code, name, kind] of [['CHU-AN', 'Chủ sở hữu mẫu An', 'other'], ['NCC-MAU', 'Nhà cung cấp mẫu', 'supplier'], ['KH-BINH', 'Khách mẫu Bình', 'customer']]) await goi('POST', '/partners', { code, name, kind }, true);
  await goi('PUT', '/catalog/products/SP-A?new=1', { name: 'Sản phẩm A', unit: 'Cái', postingGroupCode: 'HH-BANLE', units: [{ unit: 'Cái', ratio: 1, isDefault: true }] });
  await goi('POST', '/opening-balances', { branchCode: CN, docDate: NGAY, description: 'Vốn chủ góp bằng tiền mặt', lines: [{ accountCode: '1111', debit: 2e7, credit: 0 }, { accountCode: '41111', partnerCode: 'CHU-AN', debit: 0, credit: 2e7 }] });
  const dong = (qty, unitPrice, taxCode) => [{ lineKey: '1', sku: 'SP-A', name: 'Sản phẩm A', unit: 'Cái', qty, unitPrice, amountBeforeTax: qty * unitPrice, taxCode, taxAmount: 0, warehouseCode: KHO }];
  const chung = { version: 1, branchCode: CN, docDate: NGAY }, ncc = { code: 'NCC-MAU', name: 'Nhà cung cấp mẫu' };
  const phieu = [
    { ...chung, docType: 'purchase', docKey: `hoc:${CN}:purchase:1`, docNo: 'NM0001', partner: ncc, lines: dong(100, 1e5, 'KKKN'), payments: [], totals: { beforeTax: 1e7, tax: 0, total: 1e7 } },
    { ...chung, docType: 'supplier_payment', docKey: `hoc:${CN}:supplier_payment:1`, docNo: 'PC0001', partner: ncc, methodCode: 'TM', description: 'Trả tiền mua hàng NM0001', lines: [{ lineKey: '1', amount: 1e7, invoiceDocKey: `hoc:${CN}:purchase:1` }], totals: { total: 1e7 } },
    { ...chung, docType: 'sale', docKey: `hoc:${CN}:sale:1`, docNo: 'BH0001', partner: { code: 'KH-BINH', name: 'Khách mẫu Bình' }, lines: dong(60, 1.5e5, 'KCT'), payments: [{ methodCode: 'TM', amount: 3e6 }], totals: { beforeTax: 9e6, tax: 0, total: 9e6 } },
  ];
  for (const p of phieu) await goi('POST', '/documents', p);
  const cho = await goi('GET', `/documents?from=${NGAY}&to=${NGAY}&pageSize=50&branchCode=${CN}`);
  for (const so of phieu.map((p) => p.docNo)) {
    const kq = await goi('POST', '/documents/post', { ids: [cho.find((d) => d.docNo === so).id] });
    if (kq.posted !== 1) throw new Error(`${so} chưa vào sổ: ${JSON.stringify(kq.errors)}`);
  }
  await goi('POST', '/inventory/costing', { period: THANG });
}
try {
  ve = (await goi('POST', '/auth/login', { tenantCode: process.env.KT_DON_VI ?? 'demo', email: process.env.KT_EMAIL ?? 'admin@ketoan.local', password: process.env.KT_PASSWORD })).token;
  if (viec === 'nap') await nap();
  const so = await doc(), dung = { so_chung_tu: 4, ton: 40, gia_tri_ton: 4e6, phai_thu: 6e6, tien: 1.3e7 };
  const lech = Object.keys(dung).filter((k) => so[k] !== dung[k]);
  for (const k of Object.keys(dung)) console.log(`${lech.includes(k) ? 'LỆCH' : 'khớp'}  ${k.padEnd(12)} ${so[k]} (đáp án ${dung[k]})`);
  process.exitCode = lech.length ? 1 : 0;
} catch (e) { console.error('LỖI ' + e.message); process.exitCode = 1; }
