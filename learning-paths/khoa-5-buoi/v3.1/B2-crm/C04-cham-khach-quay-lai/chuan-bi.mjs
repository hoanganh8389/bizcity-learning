// Chuẩn bị bài B2.C04 và B2.C05: 5 khách mẫu, 2 món hàng, 2 đơn đã giao hôm nay (Cô Chi, Anh Bình) và lời từ chối nhận tin của Anh Bình.
// Đi qua API của Open Cake, không chạm CSDL. Dùng trên bản thử có CAKE_DEV_AUTH=1:  node chuan-bi.mjs http://127.0.0.1:18120
// Chạy lại không tạo trùng. Đơn luôn mang ngày chạy lệnh, nên chạy trong ngày học.
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { napKhach } from '../C02-tiep-can-nhieu-khach-hon/nap-khach.mjs';

const MUA = { 'Cô Chi': { sku: '101010021', name: 'Áo len cổ tròn', price: 290000 }, 'Anh Bình': { sku: '101010022', name: 'Áo khoác kaki', price: 450000 } };

export async function chuanBi(goc) {
  if (!['127.0.0.1', 'localhost'].includes(new URL(goc).hostname)) throw new Error('Chỉ nạp vào bản thử trên máy này (127.0.0.1).');
  await napKhach(goc);
  const doc = async (r, viec) => { const j = await r.json().catch(() => null); if (!j?.ok) throw new Error(`${viec}: ${r.status} ${j?.error?.message ?? ''}`); return j.data; };
  const { token } = await doc(await fetch(`${goc}/api/v1/auth/dev-login`, { method: 'POST' }), 'Vào bản thử');
  const api = async (cach, duong, than) => doc(await fetch(`${goc}/api/v1/${duong}`, { method: cach, headers: { authorization: `Bearer ${token}`, ...(than && { 'content-type': 'application/json', 'idempotency-key': randomUUID() }) }, body: than && JSON.stringify(than) }), duong);

  const khach = await api('GET', 'contacts'), hang = await api('GET', 'catalog/items'), cua = (ten) => khach.find((k) => k.contact.displayName === ten);
  for (const [ten, mon] of Object.entries(MUA)) {
    const k = cua(ten); if (k.lastPurchaseAt) continue;
    const { sku, name, price } = mon, contactId = k.contact.contactId;
    const item = hang.find((h) => h.sku === sku) ?? await api('POST', 'catalog/items', { sku, name, price, taxCode: '8', units: [{ unit: 'Cái', ratio: 1, isDefaultSale: true }] });
    const cu = (await api('GET', `orders?contactId=${contactId}`)).find((d) => ['draft', 'confirmed'].includes(d.status));
    const don = cu ?? await api('POST', 'orders', { contactId, lines: [{ itemId: item.itemId, qty: 1 }], fulfilment: 'pickup', payment: 'prepaid' });
    if (don.status === 'draft') await api('POST', `orders/${don.orderId}/confirm`, {});
    await api('POST', `orders/${don.orderId}/hand-over`, {});
  }
  const binh = cua('Anh Bình'); if (!binh.marketingDenied) await api('POST', `contacts/${binh.contact.contactId}/facts`, { facts: [{ kind: 'consent', value: 'denied' }] });
  const xong = await api('GET', 'contacts'); const mua = xong.filter((k) => k.lastPurchaseAt).length, tuChoi = xong.filter((k) => k.marketingDenied).length;
  if (mua !== 2 || tuChoi !== 1) throw new Error(`Cần 2 khách đã mua và 1 khách từ chối, đang có ${mua} và ${tuChoi}`);
  return { khach: xong.length, mua, tuChoi };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const k = await chuanBi(process.argv[2] ?? 'http://127.0.0.1:18120'); console.log(`Đã đủ ${k.khach} khách mẫu, ${k.mua} khách mua hôm nay, ${k.tuChoi} khách từ chối nhận tin.`); }
