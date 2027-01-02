// Người phụ trách máy chạy trước bài này: thêm hai khách mẫu đang nợ vào bản thử Open Kế Toán, ghi ở cửa hàng thứ hai của An Việt.
//   KT_PASSWORD='...' node chuan-bi.mjs nap http://127.0.0.1:18088   thêm Khách mẫu Lan nợ 1.000.000đ, Khách mẫu Hoa nợ 2.000.000đ
//   KT_PASSWORD='...' node chuan-bi.mjs go  http://127.0.0.1:18088   hủy hai khoản nợ mẫu
// Chạy sau tools/an-viet-f001.mjs. Chạy lại không tạo trùng. Số của An Việt - Cửa hàng 1 không đổi nên các bài khác vẫn dùng được.
// Ghi bằng đúng chức năng nhập số dư đầu kỳ của phần mềm, không sửa cơ sở dữ liệu. Chỉ nhận địa chỉ trên chính máy này.
import { randomUUID } from 'node:crypto';

export const KHACH = [
  ['KH-LAN', 'Khách mẫu Lan', 14, 'NO-CU-01', 1000000],
  ['KH-HOA', 'Khách mẫu Hoa', 45, 'NO-CU-02', 2000000],
];
const NGAY = '2027-01-01', CN = 'AV02';

export async function chuanBi(goc, matKhau, viec = 'nap') {
  if (!['127.0.0.1', 'localhost'].includes(new URL(goc).hostname)) throw new Error('Chỉ chạy trên bản thử của máy này');
  let ve;
  const goi = async (method, path, body, daCo = false) => {
    const r = await fetch(`${goc}/api/v1${path}`, { method, headers: { ...(body && { 'content-type': 'application/json' }), ...(method !== 'GET' && { 'idempotency-key': randomUUID() }), ...(ve && { authorization: `Bearer ${ve}` }) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(30000) });
    const j = await r.json().catch(() => null);
    if (r.status === 409 && daCo) return null;
    if (!r.ok) throw new Error(`${method} ${path.split('?')[0]}: ${r.status} ${j?.error?.message ?? ''} ${[j?.error?.details ?? []].flat().map((d) => d?.message ?? JSON.stringify(d)).join('; ')}`);
    return j?.data;
  };
  ve = (await goi('POST', '/auth/login', { tenantCode: process.env.KT_DON_VI ?? 'demo', email: process.env.KT_EMAIL ?? 'admin@ketoan.local', password: matKhau })).token;
  await goi('POST', '/branches', { code: CN, name: 'An Việt - Cửa hàng 2' }, true);
  for (const [code, name, paymentTermDays] of KHACH) await goi('POST', '/partners', { code, name, kind: 'customer', paymentTermDays }, true);
  const co = async () => (await goi('GET', `/documents?from=${NGAY}&to=${NGAY}&pageSize=50&branchCode=${CN}`)).filter((d) => d.docType === 'opening' && !['cancelled', 'voided'].includes(d.status));
  const dang = await co();
  if (viec === 'go') for (const d of dang) await goi('POST', '/documents/cancel', { docKey: d.docKey, reason: 'Trả về dữ liệu gốc sau buổi học' });
  else for (const [partnerCode, name, , docNo, debit] of KHACH) if (!dang.some((d) => d.docNo === docNo)) await goi('POST', '/opening-balances', { branchCode: CN, docDate: NGAY, docNo, description: `Nợ cũ của ${name} trước khi dùng phần mềm`, lines: [{ accountCode: '1311', partnerCode, debit, credit: 0 }, { accountCode: '4211', debit: 0, credit: debit }] });
  return (await co()).reduce((s, d) => s + d.total, 0);
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('/chuan-bi.mjs')) {
  const [viec, goc = 'http://127.0.0.1:18088'] = process.argv.slice(2);
  if (!['nap', 'go'].includes(viec) || !process.env.KT_PASSWORD) { console.error("Dùng: KT_PASSWORD='...' node chuan-bi.mjs nap|go http://127.0.0.1:<cổng>"); process.exit(2); }
  const no = await chuanBi(goc, process.env.KT_PASSWORD, viec), dung = viec === 'nap' ? 3000000 : 0;
  console.log(`${no === dung ? 'khớp' : 'LỆCH'}  hai khách mẫu nợ ${no} (đáp án ${dung})`); process.exitCode = no === dung ? 0 : 1;
}
