import { moCa, moMenu, themHang, thuTienMat } from '../../kich-ban/kiot.mjs';

const moChot = async (t) => { await t.page.getByRole('button', { name: 'Chốt ca', exact: true }).first().click(); await t.page.getByTestId('shift-expected').waitFor(); };
const to = (t, menhGia, sl) => t.page.getByLabel(`Số tờ ${menhGia}`, { exact: true }).fill(String(sl));
const lech = async (t) => { const s = await t.page.getByTestId('shift-diff').innerText(); return /Khớp/.test(s) ? 0 : (/Thiếu/.test(s) ? -1 : 1) * t.tien(s); };
export default async (t) => {
  const p = t.page, doc = async (id) => t.tien(await p.getByTestId(id).innerText());
  await moCa(t, 500000, () => t.chup('start', 1, 'Hộp mở ca với tiền đầu ca 500.000 đồng', p.getByRole('dialog')));
  await themHang(t, 'SP-A', 2);
  const so = await thuTienMat(t, 300000, () => t.chup('ban-hang', 2, 'Đơn 300.000 đồng trả bằng tiền mặt đã chốt', p.getByTestId('receipt-total')));
  await moChot(t);
  t.so('ket-phai-co', await doc('shift-expected'));
  await t.chup('phai-co', 3, 'Hộp chốt ca: tiền đầu ca 500.000, tiền mặt bán 300.000, két phải có 800.000', p.getByTestId('shift-expected').locator('..'));
  await to(t, '500.000', 1); t.so('lech-lan-1', await lech(t));
  await t.chup('dem-thieu', 4, 'Mới đếm 500.000 đồng: phần mềm báo thiếu 300.000', p.getByTestId('shift-diff'));
  await to(t, '200.000', 1); await to(t, '100.000', 1);
  t.so('dem-duoc', await doc('shift-counted')); t.so('lech-lan-2', await lech(t));
  await p.locator('form.ks-shift-close').getByRole('button', { name: 'Chốt ca' }).click(); await p.getByTestId('shift-done').waitFor();
  await t.chup('result', 5, 'Ca đã chốt, khớp két với 800.000 đồng', p.getByTestId('shift-done'));
  await p.getByRole('dialog').getByRole('button', { name: '✕' }).or(p.getByRole('dialog').getByRole('button', { name: 'Đóng' })).first().click();
  await moMenu(t, 'Tổng quan', 'Đơn hàng');
  const dong = p.locator('tr', { hasText: so }).first(); await dong.waitFor();
  const don = new Set((await p.locator('body').innerText()).match(/HD-\d+-\d+/g)).size;
  t.so('so-don', don); t.so('tong-don', t.tien((await dong.innerText()).match(/300\.000/)?.[0] ?? '0'));
  await t.chup('check', 6, 'Danh sách đơn có đúng một đơn 300.000 đồng của ca vừa chốt', dong);
};
export const caSai = async (t) => {
  const p = t.page;
  await moCa(t, 500000); await themHang(t, 'SP-A', 2); await thuTienMat(t, 300000); await moChot(t);
  const f = p.locator('form.ks-shift-close'); await f.getByRole('button', { name: 'Chốt ca' }).click();
  const bao = f.getByRole('alert'); await bao.waitFor();
  await t.chup('chua-dem', 'ca-sai', 'Bấm Chốt ca khi chưa đếm tiền: phần mềm báo phải đếm trước', bao);
  const cau = await bao.innerText(), xong = await p.getByTestId('shift-done').isVisible();
  t.saiDung('Chốt ca khi chưa đếm tiền', !xong, `${cau}; ca ${xong ? 'ĐÃ chốt' : 'vẫn đang mở'}`);
};
