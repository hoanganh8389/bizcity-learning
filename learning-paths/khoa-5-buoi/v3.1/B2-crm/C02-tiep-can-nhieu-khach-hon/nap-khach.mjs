// Nạp thêm ba khách mẫu và ba nhãn cho bài này, đi qua đường nhận tin và API của Open Cake, không chạm CSDL.
// Dùng trên bản thử có CAKE_DEV_AUTH=1:  node nap-khach.mjs http://127.0.0.1:18120
// Chạy lại không tạo trùng. Gặp bản đã nối máy kết nối kênh thật thì dừng, không đổi khóa của bản đó.
import { createHmac, randomBytes, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const KHONG_NOI = 'http://127.0.0.1:9'; // địa chỉ không có ai nghe: bản thử không gửi được tin ra ngoài
const ZALO = '7350219485123001001';
const KHACH = [
  { ma: '880101', ten: 'Chị An', tin: 'Áo len này có màu be không shop?', phut: 42 },
  { ma: '880102', ten: 'Anh Bình', tin: 'Áo khoác còn màu đen không? Hỏi vậy thôi, đừng nhắn quảng cáo cho anh nhé.', phut: 38 },
  { ma: '880103', ten: 'Cô Chi', tin: 'Cô nhận được áo rồi, cảm ơn shop', phut: 34 },
];
const NHAN = [['Đang hỏi', 'pri'], ['Đã mua', 'ok'], ['Từ chối nhận tin', 'warn']];
const GAN = { 'Nguyễn Thu Hương': ['Đang hỏi'], 'Anh Khoa - sỉ HN': ['Đang hỏi'], 'Chị An': ['Đang hỏi'], 'Anh Bình': ['Đang hỏi', 'Từ chối nhận tin'], 'Cô Chi': ['Đã mua'] };
const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const ulid = () => { let t = Date.now(), s = ''; for (let i = 0; i < 10; i++) { s = B32[t % 32] + s; t = Math.floor(t / 32); } return s + [...randomBytes(16)].map((x) => B32[x % 32]).join(''); };

export async function napKhach(goc) {
  const doc = async (r, viec) => { const j = await r.json().catch(() => null); if (!j?.ok) throw new Error(`${viec}: ${r.status} ${j?.error?.message ?? ''}`); return j.data; };
  const { token } = await doc(await fetch(`${goc}/api/v1/auth/dev-login`, { method: 'POST' }), 'Vào bản thử');
  const api = async (cach, duong, than) => doc(await fetch(`${goc}/api/v1/${duong}`, { method: cach, headers: { authorization: `Bearer ${token}`, ...(than && { 'content-type': 'application/json', 'idempotency-key': randomUUID() }) }, body: than && JSON.stringify(than) }), duong);

  const noi = await api('GET', 'channel-link');
  if (noi.keyPrefix && noi.connectorUrl !== KHONG_NOI) throw new Error('Bản này đã nối máy kết nối kênh. Chỉ nạp khách mẫu vào bản thử chưa nối kênh.');
  const { issued } = await api('POST', 'channel-link', { connectorUrl: KHONG_NOI, rotate: true });
  await Promise.all(KHACH.map(async (k) => {
    const than = JSON.stringify({
      contract: 'bizcity_touch@1', eventId: ulid(), type: 'message.received', occurredAt: new Date(Date.now() - k.phut * 60_000).toISOString(), source: 'cell:khach-mau',
      channel: 'zalo_personal', channelAccount: { externalAccountId: ZALO, kind: 'personal' }, docKey: `zalo_personal|${ZALO}|u_${k.ma}|mau_${k.ma}`, version: 1,
      thread: { externalThreadId: `u_${k.ma}`, kind: 'dm', anchor: null }, sender: { scope: 'global', externalId: k.ma, displayName: k.ten, avatarRef: null }, direction: 'inbound',
      content: { type: 'text', text: k.tin, attachments: [] }, hints: {}, encryption: { e2ee: false, decryptedOnCell: false }, delivery: null, history: { backfill: false, cursor: null },
    }), t = Math.floor(Date.now() / 1000);
    await doc(await fetch(`${goc}/ingress/v1/touch`, { method: 'POST', body: than, headers: { 'content-type': 'application/json', 'x-bizcity-contract': 'bizcity_touch@1', authorization: `Bearer ${issued.key}`, 'x-bizcity-signature': `t=${t},v1=${createHmac('sha256', issued.secret).update(`${t}.${than}`).digest('hex')}` } }), `Nạp ${k.ten}`);
  }));
  const co = (await api('GET', 'records?type=cake.label')).map((r) => r.data.name);
  for (const [name, tone] of NHAN) if (!co.includes(name)) await api('POST', 'records', { type: 'cake.label', data: { name, tone } });
  const hoi = (await api('GET', 'conversations?limit=50')).filter((h) => h.kind === 'dm' && GAN[h.title]);
  await Promise.all(hoi.map((h) => api('POST', `conversations/${h.conversationId}/tags`, { add: GAN[h.title], remove: [] })));
  if (hoi.length !== 5) throw new Error(`Cần 5 khách mẫu, đang có ${hoi.length}`);
  return hoi.length;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(`Đã đủ ${await napKhach(process.argv[2] ?? 'http://127.0.0.1:18120')} khách mẫu và 3 nhãn.`);
