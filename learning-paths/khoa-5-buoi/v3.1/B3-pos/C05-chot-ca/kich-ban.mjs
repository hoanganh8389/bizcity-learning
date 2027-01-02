import { moCa, moMenu, themHang, thuTienMat } from '../../kich-ban/kiot.mjs';

const moChot = async (t) => { await t.page.getByRole('button', { name: 'Chốt ca', exact: true }).first().click(); await t.page.getByTestId('shift-expected').waitFor(); };
const to = (t, menhGia, sl) => t.page.getByLabel(`Số tờ ${menhGia}`, { exact: true }).fill(String(sl));
const lech = async (t) => { const s = await t.page.getByTestId('shift-diff').innerText(); return /Khớp/.test(s) ? 0 : (/Thiếu/.test(s) ? -1 : 1) * t.tien(s); };
export default async (t) => {
  const p = t.page, doc = async (id) => t.tien(await p.getByTestId(id).innerText());
  await moCa(t, 500000); await themHang(t, 'SP-A', 2);
  await thuTienMat(t, 300000, () => t.chup('start', 1, 'Đơn 300.000 đồng trả bằng tiền mặt đã chốt', p.getByTestId('receipt-total')));
  await themHang(t, 'SP-B', 1); await p.keyboard.press('F8'); const xn = p.getByRole('button', { name: 'Xác nhận (Enter)' }); await xn.waitFor();
  await t.chup('chuyen-khoan', 2, 'Hộp thanh toán: dòng Chuyển khoản được chọn với 50.000 đồng', [p.getByRole('dialog').getByText('Chuyển khoản').locator('xpath=ancestor::*[.//input[not(@type="checkbox")]][1]'), p.getByText('Chỉ xác nhận khi tiền đã về')]);
  await xn.click(); await p.getByTestId('receipt-total').waitFor(); await p.getByRole('button', { name: 'Bán đơn mới (Enter)' }).click(); await p.getByRole('dialog').waitFor({ state: 'hidden' });
  await moChot(t);
  const cach = await p.getByTestId('shift-methods').innerText();
  t.so('doanh-thu', await doc('shift-revenue')); t.so('tien-mat', t.tien(cach.match(/Tiền mặt\s*([\d.]+)/)[1])); t.so('chuyen-khoan', t.tien(cach.match(/Chuyển khoản\s*([\d.]+)/)[1])); t.so('ket-phai-co', await doc('shift-expected'));
  await t.chup('phai-co', 3, 'Hộp chốt ca: doanh thu 350.000, tiền mặt 300.000, chuyển khoản 50.000, két phải có 800.000', [p.getByTestId('shift-orders').locator('..'), p.getByTestId('shift-revenue').locator('..'), p.getByTestId('shift-methods')]);
  await to(t, '500.000', 1); t.so('lech-lan-1', await lech(t));
  await t.chup('dem-thieu', 4, 'Mới đếm 500.000 đồng: phần mềm báo thiếu 300.000', p.getByTestId('shift-diff'));
  await to(t, '200.000', 1); await to(t, '100.000', 1);
  t.so('dem-duoc', await doc('shift-counted')); t.so('lech-lan-2', await lech(t));
  await p.locator('form.ks-shift-close').getByRole('button', { name: 'Chốt ca' }).click(); await p.getByTestId('shift-done').waitFor();
  await t.chup('result', 5, 'Ca đã chốt và khớp két', p.getByTestId('shift-done'));
  await p.getByRole('dialog').getByRole('button', { name: '✕' }).or(p.getByRole('dialog').getByRole('button', { name: 'Đóng' })).first().click();
  await moMenu(t, 'Tổng quan', 'Đơn hàng');
  const dong = p.locator('tr', { hasText: 'Tổng cộng' }).first(); await dong.waitFor(); const chu = (await dong.innerText()).replace(/\s+/g, ' ');
  t.so('so-don', Number(chu.match(/(\d+) đơn/)[1])); t.so('tong-don', t.tien(chu.match(/đơn ([\d.]+)/)[1]));
  await t.chup('check', 6, 'Danh sách đơn có hai đơn, tổng cộng 350.000 đồng', [p.locator('tr', { hasText: 'HD-2027-0002' }).first(), dong]);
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
