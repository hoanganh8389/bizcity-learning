const vao = async (t) => {
  const p = t.page; await t.mo('/dang-nhap'); const o = p.locator('.login-card input');
  await o.nth(0).fill('demo'); await o.nth(1).fill('admin@ketoan.local'); await o.nth(2).fill(t.env('SEED_ADMIN_PASSWORD'));
  await p.getByRole('button', { name: 'Đăng nhập', exact: true }).click(); await p.getByText('Xin chào').waitFor(); await p.waitForTimeout(1200);
};
const dien = async (t, v) => { for (const [k, x] of Object.entries(v)) await t.dien(k, x); };
const c = (t, k) => t.page.locator(`[data-o=${k}]`);
const KHOAN = { B2: 6000000, C2: 'có', D2: 'không', E2: 4000000 }, NHAC = { B13: 'anh Bình', B14: 'BH0001', B15: '4 triệu', B16: 'thứ Sáu này' };
export default async (t) => {
  const p = t.page; await vao(t); const viec = p.locator('button, a').filter({ hasText: 'Khoản phải thu quá hạn' }).first();
  await t.chup('start', 1, 'Trang Tổng quan, khung Hôm nay có dòng Khoản phải thu quá hạn 6.000.000', viec);
  await viec.click(); await p.getByText('Khoản công nợ và đối trừ').first().waitFor(); await p.waitForTimeout(1500);
  await p.locator('select:visible').filter({ hasText: 'Ghi Nợ' }).first().selectOption({ label: 'Ghi Nợ' }); await p.waitForTimeout(1500);
  const d = p.locator('tr:visible').filter({ hasText: 'BH0001' }), no = t.tien(await d.locator('td').nth(10).innerText());
  t.so('khach-no', no); t.so('han', (await d.locator('td').nth(0).innerText()).trim());
  await t.chup('khoan-no', 2, 'Đơn BH0001 của Khách mẫu Bình, hạn 01/01/2027, còn lại 6.000.000', d);
  await t.phieu(); await dien(t, { ...KHOAN, B2: no }); t.so('duoc-tinh', await t.o('F2'));
  await t.chup('xet-khoan', 3, 'Khoản đã đến hạn, không tranh chấp: được tính 4.000.000', c(t, 'F2'));
  await dien(t, { B6: 13000000, B8: 4000000 });
  for (const [id, k] of [['tien-sau', 'C6'], ['no-sau', 'C7'], ['tong-sau', 'C9'], ['tang-them', 'C10']]) t.so(id, await t.o(k));
  await t.chup('result', 4, 'Sau khi thu: tiền 17.000.000, khách nợ 2.000.000, cộng vẫn 23.000.000', c(t, 'C6'));
  await dien(t, NHAC);
  await t.chup('check', 5, 'Câu nhắc lịch sự đủ tên khách, số đơn, số tiền và ngày hẹn', c(t, 'A17'));
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { ...KHOAN, B6: 13000000, B8: 4000000, ...NHAC, D2: 'có' }); const a = [await t.o('F2'), await t.o('C6')];
  await dien(t, { C2: 'không', D2: 'không' }); const b = [await t.o('F2'), await t.o('C6')];
  await t.chup('chua-den-han', 'ca-sai', 'Khoản chưa đến hạn: được tính 0, tiền vẫn 13.000.000', c(t, 'F2'));
  t.saiDung('Khoản đang tranh chấp', a[0] === 0 && a[1] === 13e6, `được tính ${a[0]}, tiền ${a[1]}`); t.saiDung('Khoản chưa đến hạn', b[0] === 0 && b[1] === 13e6, `được tính ${b[0]}, tiền ${b[1]}`);
  const n = await t.o('A17'); t.saiDung('Khoản chưa đến hạn thì không soạn câu nhắc', String(n).startsWith('Chưa có khoản nào được nhắc'), n);
};
