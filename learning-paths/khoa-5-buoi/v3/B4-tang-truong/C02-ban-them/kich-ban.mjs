import { mayBan, moCa, themHang } from '../../kich-ban/kiot.mjs';

const o = (t, x) => t.page.locator(`[data-o=${x}]`);
/** Bán một đơn tiền mặt, trả về tổng tiền đọc trên hóa đơn. */
const ban = async (t, ma, dua, chupGio) => {
  const p = t.page, moi = p.getByRole('button', { name: 'Bán đơn mới (Enter)' });
  if (await moi.isVisible()) { await moi.click(); await moi.waitFor({ state: 'hidden' }); } else await mayBan(t);
  for (const m of ma) await themHang(t, m);
  if (chupGio) await chupGio();
  await p.keyboard.press('F7'); await p.getByLabel('Khách đưa').fill(String(dua));
  await p.getByRole('button', { name: 'Xác nhận (Enter)' }).click(); await p.getByTestId('receipt-total').waitFor();
  return t.tien(await p.getByTestId('receipt-total').innerText());
};
const haiDon = async (t, chup = async () => {}) => {
  const p = t.page; await moCa(t, 500000);
  const a = await ban(t, ['SP-A'], 200000); await chup('start', 1, 'Hóa đơn thứ nhất: một Sản phẩm A, tổng 150.000 đồng', p.getByTestId('receipt-total'));
  const b = await ban(t, ['SP-A', 'SP-B'], 200000, () => chup('moi-them', 2, 'Giỏ của đơn thứ hai có Sản phẩm A và Túi đựng mẫu B, tổng thanh toán 200.000 đồng', p.getByTestId('total')));
  await chup('don-hai', 3, 'Hóa đơn thứ hai: tổng 200.000 đồng', p.getByTestId('receipt-total'));
  await t.mo('/#/tong-quan'); await p.reload(); await p.getByText('Tổng doanh thu').first().waitFor(); await p.waitForTimeout(2000);
  const chu = await p.locator('body').innerText(), so = Number(chu.match(/Số đơn\s+(\d+)/)[1]), tong = t.tien(chu.match(/Tổng doanh thu\s+([\d.]+)/)[1]);
  await chup('tong-quan', 4, 'Màn Tổng quan hôm nay: 2 đơn, tổng doanh thu 350.000 đồng', p.getByText('Tổng doanh thu').first().locator('xpath=..'));
  return { a, b, so, tong };
};
export default async (t) => {
  const k = await haiDon(t, t.chup);
  t.so('don-1', k.a); t.so('don-2', k.b); t.so('so-don', k.so); t.so('tong', k.tong);
  await t.phieu();
  await t.dien('B2', k.a); await t.dien('B3', k.b); await t.dien('C3', 'x'); await t.dien('B8', k.so); await t.dien('B10', k.a);
  t.so('trung-binh', await t.o('B9')); t.so('tang-them', await t.o('B11'));
  await t.chup('result', 5, 'Phiếu tính ra trung bình mỗi đơn 175.000 đồng, tăng thêm 25.000 đồng', o(t, 'B9'));
  await t.dien('B12', 'Lấy thêm túi đựng 50.000đ nhé?'); await t.dien('B13', 'chưa biết');
  t.so('ket-qua', await t.o('B14'));
  await t.chup('check', 6, 'Phiếu có câu mời khách, giá vốn ghi chưa biết và ô kết quả nhắc chưa biết lãi', o(t, 'B14'));
};
export const caSai = async (t) => {
  const k = await haiDon(t);
  await t.phieu();
  await t.dien('B2', k.b); await t.dien('C2', 'x'); await t.dien('B8', k.so); await t.dien('B10', k.a);
  await t.chup('bo-sot-don', 'ca-sai', 'Phiếu chỉ ghi đơn 200.000 đồng nên ô kết quả báo số đơn chưa khớp phần mềm', o(t, 'B14'));
  const tb = await t.o('B9'), kq = await t.o('B14');
  t.saiDung('Chỉ tính đơn có mua thêm, bỏ sót đơn còn lại', tb === 200000 && kq === 'Số đơn chưa khớp phần mềm', `trung bình ra ${tb} nhưng phiếu báo: ${kq}`);
};
