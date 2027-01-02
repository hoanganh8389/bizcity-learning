// Thêm hai nhân viên mẫu (quản lý, thu ngân) vào bản thử Open Kiot, bằng tài khoản chủ đã có. Chỉ nhận địa chỉ trên chính máy này.
//   KIOT_PASSWORD=<mật khẩu chủ> NV_PASSWORD=<mật khẩu đặt cho nhân viên mẫu> node tools/an-viet-kiot-nguoi-dung.mjs http://127.0.0.1:8130 [mã đơn vị]
const [goc = '', tenantCode] = process.argv.slice(2), { KIOT_PASSWORD: CHU, NV_PASSWORD: NV, KIOT_EMAIL = 'chu@an-viet.example' } = process.env;
if (!CHU || !NV || !/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(goc)) { console.error('Dùng: KIOT_PASSWORD=… NV_PASSWORD=… node tools/an-viet-kiot-nguoi-dung.mjs http://127.0.0.1:<cổng API> [mã đơn vị]'); process.exit(2); }
let ve;
const goi = async (path, body) => {
  const r = await fetch(`${goc}/api/v1${path}`, { method: 'POST', headers: { 'content-type': 'application/json', 'idempotency-key': crypto.randomUUID(), ...(ve && { authorization: `Bearer ${ve}` }) }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => null); if (!r.ok) throw new Error(`${path}: ${r.status} ${j?.error?.message ?? ''} ${JSON.stringify(j?.error?.details ?? '')}`); return j.data;
};
try {
  const v = await goi('/auth/login', { email: KIOT_EMAIL, password: CHU, tenantCode, refreshTransport: 'body' }); ve = v.token ?? v.accessToken;
  const s = await goi('/auth/step-up', { password: CHU }); ve = s?.token ?? s?.accessToken ?? ve; const chu = ve;
  for (const [email, fullName, role] of [['quanly@an-viet.example', 'Quản lý Bình (mẫu)', 'kiot_quan_ly'], ['thungan@an-viet.example', 'Thu ngân Chi (mẫu)', 'kiot_thu_ngan']]) {
    ve = chu; const { temporaryPassword: tam } = await goi('/users', { email, fullName, role }); // phần mềm sinh mật khẩu tạm, người mới phải đổi ở lần vào đầu
    ve = undefined; const n = await goi('/auth/login', { email, password: tam, tenantCode, refreshTransport: 'body' }); ve = n.token ?? n.accessToken;
    await goi('/auth/change-password', { currentPassword: tam, newPassword: NV }); console.log('đã thêm', email, role);
  }
} catch (e) { console.error('LỖI ' + e.message); process.exitCode = 1; }
