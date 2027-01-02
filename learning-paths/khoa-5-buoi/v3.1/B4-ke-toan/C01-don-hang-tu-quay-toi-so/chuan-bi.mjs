// Người phụ trách máy chạy một lần trước buổi 4: khai loại thuế bán ra cho Sản phẩm A trong bản thử Open Kế Toán, để người học lập được phiếu bán mà không phải chọn thuế.
//   KT_PASSWORD='...' node chuan-bi.mjs http://127.0.0.1:18088
// Chạy sau tools/an-viet-f001.mjs. Chạy lại bao nhiêu lần cũng ra một kết quả. Chỉ nhận địa chỉ trên chính máy này.
import { randomUUID } from 'node:crypto';

/** Đăng nhập, trả về hàm gọi phần mềm. Dùng lại ở chuan-bi.mjs của bài C03 và C05. */
export async function noi(goc, matKhau) {
  if (!['127.0.0.1', 'localhost'].includes(new URL(goc).hostname)) throw new Error('Chỉ chạy trên bản thử của máy này');
  let ve;
  const goi = async (method, path, body) => {
    const r = await fetch(`${goc}/api/v1${path}`, { method, headers: { ...(body && { 'content-type': 'application/json' }), ...(method !== 'GET' && { 'idempotency-key': randomUUID() }), ...(ve && { authorization: `Bearer ${ve}` }) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(30000) });
    const j = await r.json().catch(() => null);
    if (!r.ok) throw new Error(`${method} ${path.split('?')[0]}: ${r.status} ${j?.error?.message ?? ''} ${[j?.error?.details ?? []].flat().map((d) => d?.message ?? JSON.stringify(d)).join('; ')}`);
    return j?.data;
  };
  ve = (await goi('POST', '/auth/login', { tenantCode: process.env.KT_DON_VI ?? 'demo', email: process.env.KT_EMAIL ?? 'admin@ketoan.local', password: matKhau })).token;
  return goi;
}
/** Sản phẩm A là hàng mẫu, khai "không chịu thuế" giống dữ liệu An Việt có sẵn. */
export const khaiThue = async (goi) => (await goi('PUT', '/catalog/products/SP-A', { taxOutCode: 'KCT' })).taxOutCode;

if (process.argv[1]?.replace(/\\/g, '/').endsWith('C01-don-hang-tu-quay-toi-so/chuan-bi.mjs')) {
  const goc = process.argv[2] ?? 'http://127.0.0.1:18088';
  if (!process.env.KT_PASSWORD) { console.error("Dùng: KT_PASSWORD='...' node chuan-bi.mjs http://127.0.0.1:<cổng>"); process.exit(2); }
  const ma = await khaiThue(await noi(goc, process.env.KT_PASSWORD));
  console.log(`${ma === 'KCT' ? 'khớp' : 'LỆCH'}  Sản phẩm A đã khai loại thuế bán ra ${ma}`); process.exitCode = ma === 'KCT' ? 0 : 1;
}
