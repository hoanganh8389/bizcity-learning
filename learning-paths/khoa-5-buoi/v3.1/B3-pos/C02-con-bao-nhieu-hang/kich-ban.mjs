import { docTon, dongTon, moCa, moMenu, themHang, thuTienMat } from '../../kich-ban/kiot.mjs';

const soDong = (t) => t.page.getByRole('table', { name: 'Báo cáo tồn kho' });
export default async (t) => {
  const p = t.page;
  await moCa(t, 500000); await p.getByRole('combobox', { name: 'Tìm sản phẩm' }).fill('SP');
  const a = p.locator('tr', { hasText: 'SP-A' }).first(); await a.waitFor();
  t.so('ton-truoc', t.tien(await a.locator('td').nth(4).innerText()));
  await t.chup('start', 1, 'Gõ SP ở ô Tìm sản phẩm: cột Tồn kho bán của Sản phẩm A ghi 100', a);
  await themHang(t, 'SP-A', 2);
  const so = await thuTienMat(t, 300000, () => t.chup('ban-hai', 2, 'Đơn bán 2 Sản phẩm A đã chốt, có số đơn và dòng tồn đã trừ', p.getByRole('dialog')));
  await moMenu(t, 'Kho', 'Báo cáo tồn kho'); await soDong(t).waitFor();
  t.so('ton-sau', await docTon(t, 'SP-A')); t.so('ton-b', await docTon(t, 'SP-B'));
  await t.chup('result', 3, 'Báo cáo tồn kho sau khi bán: Sản phẩm A còn 98, Túi đựng mẫu B vẫn 100', [dongTon(t, 'SP-A'), dongTon(t, 'SP-B')]);
  await moMenu(t, 'Kho', 'Thẻ kho chi tiết');
  await p.getByRole('combobox', { name: 'Tìm mã hàng' }).fill('SP-A'); await p.getByRole('listbox', { name: 'Kết quả tìm mã hàng' }).getByText('Sản phẩm A').click();
  const dong = p.locator('tr', { hasText: so }).first(); await dong.waitFor();
  t.so('xuat-ban', t.tien(await dong.locator('td').nth(6).innerText()));
  await t.chup('check', 4, 'Thẻ kho của Sản phẩm A có dòng xuất 2 cái, ghi đúng số đơn vừa bán', dong);
};
export const caSai = async (t) => {
  const p = t.page;
  await moCa(t, 500000); await themHang(t, 'SP-A', 2); await thuTienMat(t, 300000);
  // Gõ 99 rồi nhấn F7 luôn, không Enter: đúng thao tác người bán vội
  await themHang(t, 'SP-A', 1); await p.locator('input[aria-label^="Số lượng"]').first().fill('99'); await p.keyboard.press('F7');
  const bao = p.getByText(/99 → 98/).first(); await bao.waitFor();
  const cau = (await bao.innerText()).replace(/\s+/g, ' ');
  await t.chup('ban-qua-ton', 'ca-sai', 'Gõ bán 99 khi chỉ còn 98: phần mềm dừng lại và báo tồn chỉ còn 98', p.getByText('Giỏ vừa được cập nhật').locator('xpath=ancestor::*[contains(., "Đã hiểu")][1]'));
  const mo = await p.getByLabel('Khách đưa').isVisible();
  await p.getByRole('button', { name: 'Đã hiểu' }).click();
  await p.getByRole('button', { name: 'Xóa giỏ' }).click(); await p.getByRole('alertdialog').getByRole('button', { name: 'Xoá giỏ' }).click(); await p.getByText('Giỏ hàng trống').first().waitFor();
  await t.mo('/#/don-hang'); await p.reload(); await p.getByText('HD-2027-0001').first().waitFor();
  const don = new Set((await p.locator('body').innerText()).match(/HD-\d+-\d+/g)).size;
  await moMenu(t, 'Kho', 'Báo cáo tồn kho'); const ton = await docTon(t, 'SP-A');
  t.saiDung('Bán 99 khi kho còn 98', !mo && don === 1 && ton === 98, `${cau}; hộp thanh toán ${mo ? 'CÓ mở' : 'không mở'}; vẫn ${don} đơn, tồn ${ton}`);
};
