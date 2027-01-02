import { dangNhap, docTon, moCa, moMenu, themHang, thuTienMat } from '../../kich-ban/kiot.mjs';

const hop = (t) => t.page.getByRole('dialog');
const oHoan = (t) => hop(t).getByLabel('Hoàn Sản phẩm A');
async function banGoc(t, chup) { await dangNhap(t); await moCa(t, 500000); await themHang(t, 'SP-A', 2); return thuTienMat(t, 300000, chup); }
async function moHoan(t, so) {
  const p = t.page; await moMenu(t, 'Tổng quan', 'Đơn hàng'); await p.waitForTimeout(600);
  if (!(await hop(t).isVisible())) await p.getByText(so).first().click(); // thẻ Đơn hàng có thể còn mở sẵn đơn này
  await hop(t).getByRole('button', { name: 'Hoàn hàng' }).click(); await oHoan(t).waitFor();
}
async function hoanMot(t, chup) {
  const p = t.page; await oHoan(t).fill('1'); await hop(t).getByLabel('Lý do').fill('Khách đổi ý, hàng còn nguyên'); await p.waitForTimeout(400);
  if (chup) await chup(); await hop(t).getByRole('button', { name: 'Xác nhận hoàn' }).click(); await p.getByTestId('return-total').waitFor();
}
const dong = async (t) => { await hop(t).getByRole('button', { name: 'Đóng', exact: true }).last().click(); await hop(t).waitFor({ state: 'hidden' }); };
export default async (t) => {
  const p = t.page;
  const so = await banGoc(t, () => t.chup('start', 1, 'Đơn gốc bán 2 Sản phẩm A, tổng 300.000 đồng', p.getByTestId('receipt-total')));
  await moMenu(t, 'Kho', 'Báo cáo tồn kho'); const tonTruoc = await docTon(t, 'SP-A');
  await moMenu(t, 'Tổng quan', 'Ca bán'); const ketTruoc = t.tien(await p.getByTestId('shift-expected').innerText());
  await moHoan(t, so); await hoanMot(t, () => t.chup('hoan-mot', 2, 'Hộp hoàn hàng: trả 1 cái, trả khách 150.000 đồng', p.getByTestId('return-refund').locator('..')));
  const tien = t.tien(await p.getByTestId('return-total').innerText()), phieu = (await hop(t).innerText()).match(/TH-\d+-\d+/)[0]; t.so('tien-hoan', tien);
  await t.chup('result', 3, 'Phiếu hoàn đã lập, trả khách 150.000 đồng', p.getByTestId('return-total').locator('..'));
  await dong(t);
  await moMenu(t, 'Kho', 'Thẻ kho chi tiết'); await p.getByRole('combobox', { name: 'Tìm mã hàng' }).fill('SP-A'); await p.getByRole('listbox', { name: 'Kết quả tìm mã hàng' }).getByText('Sản phẩm A').click();
  const d = p.locator('tr', { hasText: phieu }).first(); await d.waitFor(); const ton = t.tien(await d.locator('td').last().innerText());
  t.so('nhap-lai', t.tien(await d.locator('td').nth(5).innerText())); t.so('ton-sau', ton);
  await t.chup('kho', 4, 'Thẻ kho: phiếu hoàn nhập lại 1 cái, tồn 99', d);
  await moMenu(t, 'Tổng quan', 'Ca bán'); const ket = t.tien(await p.getByTestId('shift-expected').innerText()); t.so('ket-sau', ket);
  await t.chup('ket', 5, 'Ca bán: tiền mặt hoàn 150.000, két phải có 650.000', p.locator('dl.ks-stats'));
  await t.phieu();
  for (const [o, v] of [['B2', 150000], ['B3', 2], ['B4', 1], ['B5', tonTruoc], ['B6', ketTruoc], ['C9', tien], ['C10', ton], ['C11', ket]]) await t.dien(o, v);
  t.so('phieu', await t.o('B13'));
  await t.chup('check', 6, 'Phiếu so ba dòng: tiền trả khách, hàng trong kho, tiền trong két đều Khớp', p.locator('[data-o=B13]'));
};
export const caSai = async (t) => {
  const p = t.page, so = await banGoc(t); await moHoan(t, so); await hoanMot(t); await dong(t);
  await moHoan(t, so); await oHoan(t).fill('2'); await hop(t).getByLabel('Lý do').click(); await p.waitForTimeout(500);
  const sl = await oHoan(t).inputValue(), tien = t.tien(await p.getByTestId('return-refund').innerText());
  await t.chup('hoan-qua', 'ca-sai', 'Gõ trả 2 cái khi chỉ còn 1 cái trả được: phần mềm hạ xuống 1 và 150.000 đồng', oHoan(t).locator('xpath=ancestor::tr[1]'));
  await hop(t).getByRole('button', { name: 'Huỷ (Esc)' }).click(); await p.reload(); await p.getByText('TH-2027-0001').first().waitFor();
  const n = new Set((await p.locator('body').innerText()).match(/TH-\d+-\d+/g)).size;
  t.saiDung('Trả 2 cái khi chỉ còn 1 cái được trả', sl === '1' && tien === 150000 && n === 1, `ô số lượng còn ${sl}, tiền trả ${tien}; vẫn ${n} phiếu hoàn`);
};
