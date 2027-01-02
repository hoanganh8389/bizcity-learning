import { docTon, dongTon, goSoLuong, mayBan, moCa, moMenu, themHang, thuTienMat } from '../../kich-ban/kiot.mjs';

const soDong = (t) => t.page.getByRole('table', { name: 'Báo cáo tồn kho' });
export default async (t) => {
  const p = t.page;
  await mayBan(t); await moMenu(t, 'Kho', 'Báo cáo tồn kho'); await soDong(t).waitFor();
  t.so('ton-truoc', await docTon(t, 'SP-A'));
  await t.chup('start', 1, 'Báo cáo tồn kho trước khi bán: Sản phẩm A còn 100', dongTon(t, 'SP-A'));
  await moCa(t, 500000); await themHang(t, 'SP-A', 2);
  const so = await thuTienMat(t, 300000, () => t.chup('ban-hai', 2, 'Đơn bán 2 Sản phẩm A đã chốt, có số đơn', p.getByRole('dialog')));
  await moMenu(t, 'Kho', 'Báo cáo tồn kho'); await soDong(t).waitFor();
  t.so('ton-sau', await docTon(t, 'SP-A')); t.so('ton-b', await docTon(t, 'SP-B'));
  await t.chup('result', 3, 'Báo cáo tồn kho sau khi bán: Sản phẩm A còn 98', dongTon(t, 'SP-A'));
  await moMenu(t, 'Kho', 'Thẻ kho chi tiết');
  await p.getByRole('combobox', { name: 'Tìm mã hàng' }).fill('SP-A'); await p.getByRole('listbox', { name: 'Kết quả tìm mã hàng' }).getByText('Sản phẩm A').click();
  const dong = p.locator('tr', { hasText: so }).first(); await dong.waitFor();
  t.so('xuat-ban', t.tien(await dong.locator('td').nth(6).innerText()));
  await t.chup('check', 4, 'Thẻ kho của Sản phẩm A có dòng xuất 2 cái, ghi đúng số đơn vừa bán', dong);
};
export const caSai = async (t) => {
  const p = t.page;
  await moCa(t, 500000); await themHang(t, 'SP-A', 2); await thuTienMat(t, 300000);
  await themHang(t, 'SP-A', 1); await goSoLuong(t, 99); await p.keyboard.press('F7');
  const bao = p.getByText(/99 → 98/).first(); await bao.waitFor();
  const cau = (await bao.innerText()).replace(/\s+/g, ' ');
  await t.chup('ban-qua-ton', 'ca-sai', 'Gõ bán 99 khi chỉ còn 98: phần mềm dừng lại và báo tồn chỉ còn 98', p.getByText('Giỏ vừa được cập nhật').locator('xpath=ancestor::*[contains(., "Đã hiểu")][1]'));
  await p.getByRole('button', { name: 'Đã hiểu' }).click();
  await t.mo('/#/don-hang'); await p.reload(); await p.getByText('HD-2027-0001').first().waitFor();
  const don = new Set((await p.locator('body').innerText()).match(/HD-\d+-\d+/g)).size;
  await moMenu(t, 'Kho', 'Báo cáo tồn kho'); const ton = await docTon(t, 'SP-A');
  t.saiDung('Bán 99 khi kho còn 98', don === 1 && ton === 98, `${cau}; vẫn ${don} đơn, tồn ${ton}`);
};
