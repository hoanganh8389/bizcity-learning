// Người phụ trách máy chạy trước buổi học: lập ba phiếu chi mẫu của An Việt trên bản thử Open Kế Toán, tổng 2.000.000đ.
//   KT_PASSWORD='...' node chuan-bi.mjs nap http://127.0.0.1:18088   lập ba phiếu chi
//   KT_PASSWORD='...' node chuan-bi.mjs go  http://127.0.0.1:18088   hủy ba phiếu, tiền mặt về lại 13.000.000đ cho các bài buổi 5
// Chạy sau tools/an-viet-f001.mjs. Lập và hủy bằng đúng chức năng của phần mềm, không sửa cơ sở dữ liệu. Chỉ nhận địa chỉ trên chính máy này.
// Đã "go" rồi mà muốn dạy lại bài này thì trả bản thử về ban đầu trước: phiếu hủy vẫn để lại dòng ghi âm trong báo cáo chi tiết chi phí.
import { randomUUID } from 'node:crypto';

export const CHI = [
  ['Trả tiền thuê cửa hàng', '64172', 1200000],
  ['Trả tiền điện nước', '64173', 300000],
  ['Trả tiền giao hàng', '64174', 500000],
];
const NGAY = '2027-01-02', CN = 'AV01';

export async function chuanBi(goc, matKhau, viec = 'nap') {
  if (!['127.0.0.1', 'localhost'].includes(new URL(goc).hostname)) throw new Error('Chỉ chạy trên bản thử của máy này');
  let ve;
  const goi = async (method, path, body) => {
    const r = await fetch(`${goc}/api/v1${path}`, { method, headers: { ...(body && { 'content-type': 'application/json' }), ...(method !== 'GET' && { 'idempotency-key': randomUUID() }), ...(ve && { authorization: `Bearer ${ve}` }) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(30000) });
    const j = await r.json().catch(() => null);
    if (!r.ok) throw new Error(`${method} ${path.split('?')[0]}: ${r.status} ${j?.error?.message ?? ''} ${[j?.error?.details ?? []].flat().map((d) => d?.message ?? JSON.stringify(d)).join('; ')}`);
    return j?.data;
  };
  ve = (await goi('POST', '/auth/login', { tenantCode: process.env.KT_DON_VI ?? 'demo', email: process.env.KT_EMAIL ?? 'admin@ketoan.local', password: matKhau })).token;
  const co = (await goi('GET', `/documents?from=${NGAY}&to=${NGAY}&pageSize=50&branchCode=${CN}`)).filter((d) => d.docType === 'payment' && !['cancelled', 'voided'].includes(d.status));
  if (viec === 'go') for (const d of co) await goi('POST', '/documents/cancel', { docKey: d.docKey, reason: 'Trả về dữ liệu gốc sau buổi học' });
  else if (co.length) throw new Error('Ba phiếu chi đã có sẵn, không lập thêm');
  else for (const [description, tk, amount] of CHI) await goi('POST', '/vouchers', { docType: 'payment', branchCode: CN, docDate: NGAY, description, lines: [{ debitAccount: tk, creditAccount: '1111', amount, description }] });
  const k = await goi('GET', `/reports/cash-balances?from=2027-01-01&to=2027-01-31&branchCodes=${CN}`);
  return k.totals.closing;
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('/C02-thuc-su-lai-bao-nhieu/chuan-bi.mjs')) {
  const [viec, goc = 'http://127.0.0.1:18088'] = process.argv.slice(2);
  if (!['nap', 'go'].includes(viec) || !process.env.KT_PASSWORD) { console.error("Dùng: KT_PASSWORD='...' node chuan-bi.mjs nap|go http://127.0.0.1:<cổng>"); process.exit(2); }
  const tien = await chuanBi(goc, process.env.KT_PASSWORD, viec), dung = viec === 'nap' ? 11000000 : 13000000;
  console.log(`${tien === dung ? 'khớp' : 'LỆCH'}  tiền mặt còn ${tien} (đáp án ${dung})`); process.exitCode = tien === dung ? 0 : 1;
}
