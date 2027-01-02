// Người phụ trách máy chạy ngay trong ngày học: nạp một ngày bán mẫu để người học kiểm cuối ngày.
//   KIOT_KEY='...' KT_PASSWORD='...' node chuan-bi.mjs http://127.0.0.1:<cổng Open Kiot> http://127.0.0.1:18088
// Open Kiot: mở ca quầy Q1 với 500.000đ, bán ba đơn 300.000đ, 150.000đ, 50.000đ bằng tiền mặt. Open Kế Toán: chỉ lập chứng từ cho hai đơn đầu, cố ý thiếu đơn 50.000đ.
// Bán và lập chứng từ bằng đúng chức năng của phần mềm, không sửa cơ sở dữ liệu. Chỉ nhận địa chỉ trên chính máy này. Chạy lại trong ngày thì tự dừng, không tạo trùng.
import { randomUUID } from 'node:crypto';
import { noi } from '../C01-don-hang-tu-quay-toi-so/chuan-bi.mjs';

const DON = [['SP-A', 2, 300000], ['SP-A', 1, 150000], ['SP-B', 1, 50000]], CN = 'AV01', KHO = 'AV01-KHH';
export const homNay = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });

export async function chuanBi(gocKiot, khoa, gocKt, matKhau) {
  if (!['127.0.0.1', 'localhost'].includes(new URL(gocKiot).hostname)) throw new Error('Chỉ chạy trên bản thử của máy này');
  const ngay = homNay(), kt = await noi(gocKt, matKhau);
  const kiot = async (method, path, body) => {
    const r = await fetch(`${gocKiot}/api/v1${path}`, { method, headers: { 'x-api-key': khoa, 'content-type': 'application/json', 'idempotency-key': randomUUID() }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(30000) });
    const j = await r.json().catch(() => null); if (!r.ok) throw new Error(`Open Kiot ${path.split('?')[0]}: ${r.status} ${j?.error?.message ?? ''}`); return j.data;
  };
  if ((await kt('GET', `/documents?from=${ngay}&to=${ngay}&pageSize=50&branchCode=${CN}`)).some((d) => d.docType === 'sale' && d.status !== 'cancelled' && /^HD-/.test(d.docNo))) throw new Error('Ngày bán mẫu của hôm nay đã nạp, không nạp thêm');
  const hang = (await kiot('GET', '/catalog/item')).data, so = [];
  await kiot('POST', '/kiot/ca/mo', { quay: 'Q1', opening_cash: '500000' });
  for (const [ma, sl, tien] of DON) so.push((await kiot('POST', '/kiot/ban-hang', { quay: 'Q1', lines: [{ line_key: randomUUID().replace(/-/g, ''), item_id: hang.find((x) => x.code === ma).id, unit: 'Cái', qty: String(sl) }], payments: [{ method: 'TM', amount: String(tien), tendered: String(tien) }], source: 'GAN_SHOP', expected_total: String(tien) })).sale_no);
  for (const [i, [, qty, tien]] of DON.slice(0, 2).entries()) await kt('POST', '/documents', { version: 1, branchCode: CN, docDate: ngay, docType: 'sale', docKey: `hoc:${CN}:sale:${so[i]}:${ngay}`, docNo: so[i], description: `Đơn Kiot ${so[i]}`, partner: { code: 'KHACH-LE', name: 'Khách lẻ' }, lines: [{ lineKey: '1', sku: 'SP-A', name: 'Sản phẩm A', unit: 'Cái', qty, unitPrice: 150000, amountBeforeTax: tien, taxCode: 'KCT', taxAmount: 0, warehouseCode: KHO }], payments: [{ methodCode: 'TM', amount: tien }], totals: { beforeTax: tien, tax: 0, total: tien } });
  const cho = (await kt('GET', `/documents?from=${ngay}&to=${ngay}&pageSize=50&branchCode=${CN}`)).filter((d) => so.includes(d.docNo));
  const kq = await kt('POST', '/documents/post', { ids: cho.map((d) => d.id) }); if (kq.posted !== 2) throw new Error(`Chứng từ chưa vào sổ: ${JSON.stringify(kq.errors)}`);
  return so;
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('C05-kiem-moi-ngay/chuan-bi.mjs')) {
  const [gk, gt] = process.argv.slice(2);
  if (!gk || !gt || !process.env.KIOT_KEY || !process.env.KT_PASSWORD) { console.error("Dùng: KIOT_KEY='...' KT_PASSWORD='...' node chuan-bi.mjs http://127.0.0.1:<cổng Open Kiot> http://127.0.0.1:<cổng Open Kế Toán>"); process.exit(2); }
  const so = await chuanBi(gk, process.env.KIOT_KEY, gt, process.env.KT_PASSWORD).catch((e) => { console.error(e.message); process.exitCode = 1; });
  if (so) console.log(`Đã nạp: ba đơn ${so.join(', ')}; bên kế toán có hai chứng từ, thiếu ${so[2]}.`);
}
