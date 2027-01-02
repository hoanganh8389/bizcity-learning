import { moCa, themHang, mayBan } from '../../kich-ban/kiot.mjs';

export default async (t) => {
  const p = t.page;
  await moCa(t, 500000, () => t.chup('start', 1, 'Hộp mở ca của Quầy 1 với tiền đầu ca 500.000 đồng', p.getByRole('dialog')));
  await themHang(t, 'SP-A', 2);
  t.so('so-luong', t.tien(await p.getByTestId('cart-line-qty').or(p.locator('input[aria-label^="Số lượng"]')).first().inputValue()));
  await t.chup('gio-hang', 2, 'Giỏ hàng có 2 Sản phẩm A, tổng thanh toán 300.000 đồng', p.getByTestId('total'));
  await p.keyboard.press('F7');
  await p.getByLabel('Khách đưa').fill('500000');
  await t.chup('nhan-tien', 3, 'Khách đưa 500.000 đồng, tiền trả lại 200.000 đồng', p.getByTestId('change'));
  await p.getByRole('button', { name: 'Xác nhận (Enter)' }).click();
  await p.getByTestId('receipt-total').waitFor();
  t.so('tong-don', t.tien(await p.getByTestId('receipt-total').innerText()));
  t.so('tien-tra', t.tien(await p.getByTestId('receipt-change').innerText()));
  await t.chup('result', 4, 'Hóa đơn sau khi bán: tổng 300.000, trả lại 200.000 và số đơn', p.getByTestId('receipt-total'));
  const so = (await p.locator('body').innerText()).match(/HD-\d+-\d+/)[0];
  await t.mo('/#/don-hang'); await p.reload(); await p.getByText(so).first().click(); await p.waitForTimeout(1200);
  const chu = await p.locator('body').innerText(), h = p.getByTestId('order-detail');
  t.so('don-mo-lai', chu.includes(so) && /300\.000/.test(chu) ? 300000 : 0);
  await t.chup('check', 5, `Mở lại đơn vừa bán trong danh sách đơn hàng, tổng 300.000 đồng`, [[h.locator('tbody tr').first()], [h.getByText('Tổng', { exact: true }).first().locator('xpath=..')]]);
};
export const caSai = async (t) => {
  const p = t.page;
  await moCa(t, 500000); await themHang(t, 'SP-A', 2); await p.keyboard.press('F7');
  await p.getByLabel('Khách đưa').fill('200000');
  const nut = p.getByRole('button', { name: 'Xác nhận (Enter)' }), khoa = await nut.isDisabled();
  if (!khoa) await nut.click();
  await t.chup('khach-dua-thieu', 'ca-sai', 'Khách đưa 200.000 cho đơn 300.000: phần mềm không cho xác nhận', nut);
  await mayBan(t); await t.mo('/#/don-hang'); await p.reload(); await p.waitForTimeout(1500);
  const co = /HD-\d+-\d+/.test(await p.locator('body').innerText());
  t.saiDung('Khách đưa thiếu tiền', !co, `${khoa ? 'nút Xác nhận bị khoá' : 'nút bấm được nhưng không tạo đơn'}; danh sách đơn ${co ? 'CÓ đơn mới' : 'không có đơn mới'}`);
};
