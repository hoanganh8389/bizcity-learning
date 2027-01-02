import { moCa, moMenu, themHang, thuTienMat } from '../../kich-ban/kiot.mjs';

const TEN = 'Khách Mẫu 01', SDT = '0900000001', o = (t, x) => t.page.locator(`[data-o=${x}]`);
const soan = async (t) => { await t.phieu(); await t.dien('B2', 'Túi đựng mẫu B'); await t.dien('C2', 'Bạn lấy thêm túi 50.000đ nhé?'); };
const tongBill = async (t) => t.tien(await t.page.getByTestId('receipt-total').innerText());
const haiDon = async (t, chup = async () => {}) => {
  const p = t.page, h = p.getByRole('dialog'); let a, b;
  await moCa(t, 500000); await themHang(t, 'SP-A');
  await thuTienMat(t, 200000, async () => { a = await tongBill(t); await chup('don-mot', 2, 'Hóa đơn thứ nhất: một Sản phẩm A, tổng 150.000 đồng', p.getByTestId('receipt-total')); });
  await p.getByRole('button', { name: '+ Thêm khách' }).click(); await h.getByLabel('Số điện thoại').fill(SDT); await h.getByLabel('Tên khách').fill(TEN);
  await h.getByRole('button', { name: 'Lưu khách' }).click(); await h.waitFor({ state: 'hidden' });
  await themHang(t, 'SP-A'); await themHang(t, 'SP-B');
  await chup('moi-them', 3, 'Giỏ của Khách Mẫu 01 có Sản phẩm A và Túi đựng mẫu B, tổng thanh toán 200.000 đồng', [p.locator('.ks-customer'), p.getByTestId('total').locator('..')]);
  await thuTienMat(t, 200000, async () => { b = await tongBill(t); });
  return { a, b };
};
const tongQuan = async (t, chup = async () => {}) => {
  const p = t.page; await moMenu(t, 'Tổng quan', 'Tổng quan'); await p.getByText('Tổng doanh thu').first().waitFor(); await p.waitForTimeout(1500);
  const chu = await p.locator('body').innerText();
  await chup('tong-quan', 5, 'Màn Tổng quan hôm nay: 2 đơn, tổng doanh thu 350.000 đồng', [p.getByText('Số đơn', { exact: true }).first().locator('xpath=..'), p.getByText('Tổng doanh thu').first().locator('xpath=..')]);
  return { so: Number(chu.match(/Số đơn\s+(\d+)/)[1]), tong: t.tien(chu.match(/Tổng doanh thu\s+([\d.]+)/)[1]) };
};
const dienPhieu = async (t, k) => {
  await soan(t); for (const [x, v] of [['B5', k.a], ['B6', k.b], ['C6', 'x'], ['B11', k.so], ['B13', k.a], ['B15', 'chưa biết'], ['B18', TEN], ['B19', '1 Sản phẩm A, 1 túi, 200.000đ'], ['B20', 'Hỏi thăm hàng đã mua'], ['B21', 'Hỏi túi có vừa không, 09/01']]) await t.dien(x, v);
};
export default async (t) => {
  const p = t.page;
  await soan(t); await t.chup('start', 1, 'Phiếu đã ghi món mời thêm là túi đựng và câu mời khách', [o(t, 'B2'), o(t, 'C2')]); t.quayLaiApp();
  const d = await haiDon(t, t.chup); t.so('don-1', d.a); t.so('don-2', d.b);
  await moMenu(t, 'Tổng quan', 'Khách hàng'); await p.getByLabel('Tìm khách').fill(SDT); await p.waitForTimeout(1200);
  await p.locator('tr', { hasText: TEN }).first().click(); await p.getByTestId('c-spent').waitFor(); await p.waitForTimeout(500);
  const chi = t.tien(await p.getByTestId('c-spent').innerText()); t.so('khach-chi', chi);
  await p.locator('section.ks-history').getByText(/HD-\d+-\d+/).first().click(); const h = p.getByTestId('order-detail'); await h.waitFor(); await p.waitForTimeout(600);
  await t.chup('khach', 4, 'Đơn của Khách Mẫu 01: một Sản phẩm A, một Túi đựng mẫu B, tổng 200.000', h);
  const mon = await h.locator('tbody tr').allInnerTexts(); if (!/Sản phẩm A/.test(mon[0]) || !/Túi đựng mẫu B/.test(mon[1])) throw new Error('Đơn của khách không đúng hai món');
  await p.getByRole('dialog').getByRole('button', { name: 'Đóng', exact: true }).last().click();
  const k = { ...d, ...(await tongQuan(t, t.chup)) }; t.so('so-don', k.so); t.so('tong', k.tong);
  await dienPhieu(t, k);
  for (const [id, x] of [['trung-binh', 'B12'], ['tang-them', 'B14'], ['ket-qua', 'B16'], ['khach-du', 'B22']]) t.so(id, await t.o(x));
  await t.chup('check', 6, 'Phiếu: trung bình mỗi đơn 175.000 đồng, tăng thêm 25.000, phần khách đã đủ', [o(t, 'A12'), o(t, 'B22')]);
};
export const caSai = async (t) => {
  const d = await haiDon(t), k = { ...d, ...(await tongQuan(t)) };
  await dienPhieu(t, k); await t.dien('B5', '');
  await t.chup('bo-sot-don', 'ca-sai', 'Phiếu chỉ còn đơn 200.000 đồng nên báo số đơn chưa khớp phần mềm', [o(t, 'A9'), o(t, 'B16')]);
  const tb = await t.o('B12'), kq = await t.o('B16');
  t.saiDung('Chỉ tính đơn có mua thêm, bỏ sót đơn còn lại', tb === 200000 && kq === 'Số đơn chưa khớp phần mềm', `trung bình ra ${tb} nhưng phiếu báo: ${kq}`);
};
