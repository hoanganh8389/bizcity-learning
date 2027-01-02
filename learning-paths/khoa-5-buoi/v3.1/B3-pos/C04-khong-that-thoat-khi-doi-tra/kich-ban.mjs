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
  const p = t.page; await oHoan(t).fill('1'); await hop(t).getByLabel('Lý do').fill('Khách đổi ý, hàng còn nguyên'); await hop(t).getByLabel('Lý do').blur(); await p.waitForTimeout(400);
  if (chup) await chup(); await hop(t).getByRole('button', { name: 'Xác nhận hoàn' }).click(); await p.getByTestId('return-total').waitFor();
}
const dong = async (t) => { await hop(t).getByRole('button', { name: 'Đóng', exact: true }).last().click(); await hop(t).waitFor({ state: 'hidden' }); };
export default async (t) => {
  const p = t.page;
  const so = await banGoc(t, () => t.chup('start', 1, 'Đơn gốc bán 2 Sản phẩm A, tổng 300.000 đồng', p.getByTestId('receipt-total')));
  await moMenu(t, 'Kho', 'Báo cáo tồn kho'); const tonTruoc = await docTon(t, 'SP-A');
  await moMenu(t, 'Tổng quan', 'Ca bán'); const ketTruoc = t.tien(await p.getByTestId('shift-expected').innerText());
  await moHoan(t, so); await hoanMot(t, () => t.chup('hoan-mot', 2, 'Hộp hoàn hàng: trả 1 cái, trả khách 150.000 đồng', [hop(t).locator('tbody tr').first(), p.getByTestId('return-refund').locator('..')]));
  const tien = t.tien(await p.getByTestId('return-total').innerText()), phieu = (await hop(t).innerText()).match(/TH-\d+-\d+/)[0]; t.so('tien-hoan', tien);
  await dong(t);
  await moMenu(t, 'Kho', 'Thẻ kho chi tiết'); await p.getByRole('combobox', { name: 'Tìm mã hàng' }).fill('SP-A'); await p.getByRole('listbox', { name: 'Kết quả tìm mã hàng' }).getByText('Sản phẩm A').click();
  const d = p.locator('tr', { hasText: phieu }).first(); await d.waitFor(); const ton = t.tien(await d.locator('td').last().innerText());
  t.so('nhap-lai', t.tien(await d.locator('td').nth(5).innerText())); t.so('ton-sau', ton);
  await t.chup('kho', 3, 'Thẻ kho: phiếu hoàn nhập lại 1 cái, tồn 99', d);
  await moMenu(t, 'Tổng quan', 'Ca bán'); const ket = t.tien(await p.getByTestId('shift-expected').innerText()); t.so('ket-sau', ket);
  await t.chup('ket', 4, 'Ca bán: tiền mặt hoàn 150.000, két phải có 650.000', p.locator('dl.ks-stats'));
  await moMenu(t, 'Tổng quan', 'Tổng quan'); await p.getByText('Trừ hàng trả lại (1 phiếu)').waitFor(); await p.waitForTimeout(800);
  const tong = p.getByText('Tổng doanh thu').first().locator('xpath=..'); t.so('doanh-thu', t.tien((await tong.innerText()).match(/Tổng doanh thu\s+([\d.]+)/)[1]));
  await t.chup('doanh-thu', 5, 'Tổng quan: trừ hàng trả lại 150.000, tổng doanh thu còn 150.000', [p.getByText('Trừ hàng trả lại (1 phiếu)').locator('xpath=..'), tong]);
  await t.phieu();
  for (const [o, v] of [['B2', 150000], ['B3', 2], ['B4', 1], ['B5', tonTruoc], ['B6', ketTruoc], ['C9', tien], ['C10', ton], ['C11', ket]]) await t.dien(o, v);
  t.so('phieu', await t.o('B13'));
  await t.chup('check', 6, 'Phiếu so ba dòng: tiền trả khách, hàng trong kho, tiền trong két đều Khớp', [p.locator('[data-o=A9]'), p.locator('[data-o=D13]')]);
};
export const caSai = async (t) => {
  const p = t.page, so = await banGoc(t); await moHoan(t, so); await hoanMot(t); await dong(t);
  await moHoan(t, so); await oHoan(t).fill('2'); await hop(t).getByLabel('Lý do').click(); await p.waitForTimeout(500);
  const sl = await oHoan(t).inputValue(), tien = t.tien(await p.getByTestId('return-refund').innerText()), bao = await hop(t).getByText('Chỉ còn trả được 1, đã lấy 1.').isVisible();
  await t.chup('hoan-qua', 'ca-sai', 'Gõ trả 2 cái khi chỉ còn 1 cái trả được: phần mềm hạ xuống 1 và báo Chỉ còn trả được 1', [oHoan(t).locator('xpath=ancestor::tr[1]'), p.getByTestId('return-refund').locator('..')]);
  await hop(t).getByRole('button', { name: 'Huỷ (Esc)' }).click(); await p.reload(); await p.getByText('TH-2027-0001').first().waitFor();
  const n = new Set((await p.locator('body').innerText()).match(/TH-\d+-\d+/g)).size;
  t.saiDung('Trả 2 cái khi chỉ còn 1 cái được trả', sl === '1' && tien === 150000 && bao && n === 1, `ô số lượng còn ${sl}, tiền trả ${tien}, ${bao ? 'có' : 'KHÔNG có'} câu báo; vẫn ${n} phiếu hoàn`);
  // Thu ngân mở cùng đơn: không lập được phiếu hoàn
  const c = await t.page.context().browser().newContext({ viewport: { width: 1440, height: 900 }, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' }), q = await c.newPage(); q.setDefaultTimeout(10000);
  const u = { ...t, page: q, mo: async (r) => { await q.goto(t.goc + r); await q.waitForLoadState('networkidle', { timeout: 2500 }).catch(() => {}); } };
  await dangNhap(u, 'thungan'); await moHoan(u, so); await q.getByText('Tài khoản này không lập được phiếu hoàn, nhờ quản lý.').waitFor();
  const khoa = await hop(u).getByRole('button', { name: 'Xác nhận hoàn' }).isDisabled(); await c.close();
  t.saiDung('Thu ngân tự lập phiếu hoàn', khoa, `màn hình nhắc nhờ quản lý; nút Xác nhận hoàn ${khoa ? 'bị khoá' : 'BẤM ĐƯỢC'}`);
};
