import { mayBan, moCa, moMenu, themHang, thuTienMat } from '../../kich-ban/kiot.mjs';

const TEN = 'Khách Mẫu 01', SDT = '0900000001';
async function themKhach(t, chup) {
  const p = t.page, h = p.getByRole('dialog'); await p.getByRole('button', { name: '+ Thêm khách' }).click();
  await h.getByLabel('Số điện thoại').fill(SDT); await h.getByLabel('Tên khách').fill(TEN); if (chup) await chup(h);
  await h.getByRole('button', { name: 'Lưu khách' }).click(); await h.waitFor({ state: 'hidden' });
}
async function xemKhach(t) {
  const p = t.page; await moMenu(t, 'Tổng quan', 'Khách hàng'); await p.getByLabel('Tìm khách').fill(SDT); await p.waitForTimeout(1200);
  await p.locator('tr', { hasText: TEN }).first().click(); await p.getByTestId('c-spent').waitFor(); await p.waitForTimeout(500);
  return { don: t.tien(await p.getByTestId('c-orders').innerText()), chi: t.tien(await p.getByTestId('c-spent').innerText()) };
}
export default async (t) => {
  const p = t.page; await moCa(t, 500000);
  await themKhach(t, (h) => t.chup('start', 1, 'Hộp Thêm khách đã điền số điện thoại và tên khách mẫu', h));
  await themHang(t, 'SP-A', 2); await p.getByLabel('Nguồn bán').selectOption({ label: 'Giới thiệu' });
  await t.chup('gan-khach', 2, 'Đơn có 2 Sản phẩm A, gắn Khách Mẫu 01, nguồn bán là Giới thiệu', p.locator('.ks-customer'));
  const so = await thuTienMat(t, 300000, () => t.chup('chot-don', 3, 'Đơn đã chốt, dòng Khách ghi Khách Mẫu 01', p.getByRole('dialog')));
  const k = await xemKhach(t); t.so('so-don', k.don); t.so('tong-chi', k.chi);
  await t.chup('result', 4, 'Lịch sử đơn hàng của Khách Mẫu 01: 1 đơn, tổng chi 300.000', p.locator('section.ks-history'));
  await p.locator('section.ks-history').getByText(so).click(); const h = p.getByTestId('order-detail'); await h.waitFor(); await p.waitForTimeout(600);
  const chu = (await h.innerText()).replace(/\s+/g, ' ');
  t.so('khach-tren-don', chu.match(/Khách Mẫu \d+/)?.[0] ?? ''); t.so('nguon', chu.match(/Nguồn bán:? (.+?) (?:Thêm ghi chú|Ghi chú|Tên hàng)/)?.[1] ?? '');
  const sl = t.tien(await h.locator('tbody tr').first().locator('td').nth(1).innerText()), tong = t.tien(chu.match(/Tổng ([\d.]+)/)[1]); t.so('so-luong', sl);
  await t.chup('chi-tiet', 5, 'Chi tiết đơn: Khách Mẫu 01 mua 2 Sản phẩm A, tổng 300.000, nguồn bán Giới thiệu', h);
  await t.phieu();
  for (const [o, v] of [['B2', TEN], ['B3', '0900 000 001'], ['B4', so], ['B5', `Sản phẩm A, ${sl} cái`], ['B6', tong], ['B7', k.chi], ['B8', 'Giới thiệu'], ['B9', 'Gọi khi đổi trả'], ['B10', 'Lan, 2/1/2027']]) await t.dien(o, v);
  t.so('kiem-tien', await t.o('B11')); t.so('du-phieu', await t.o('B12'));
  await t.chup('check', 6, 'Phiếu đã điền đủ: kiểm tiền Khớp, có ghi khách đồng ý việc gì', p.locator('[data-o=B9]'));
};
export const caSai = async (t) => {
  const p = t.page; await moCa(t, 500000); await themKhach(t); await themHang(t, 'SP-A', 2); await p.getByLabel('Nguồn bán').selectOption({ label: 'Giới thiệu' }); await thuTienMat(t, 300000);
  await mayBan(t); await themHang(t, 'SP-A', 1); await thuTienMat(t, 150000); // quên gắn khách
  const k = await xemKhach(t);
  await moMenu(t, 'Tổng quan', 'Đơn hàng'); const le = p.locator('tr', { hasText: 'Khách lẻ' }).first(); await le.waitFor();
  const chu = (await le.innerText()).replace(/\s+/g, ' ');
  await t.chup('quen-gan-khach', 'ca-sai', 'Danh sách đơn: đơn 150.000 ghi Khách lẻ, không thuộc về Khách Mẫu 01', le);
  t.saiDung('Bán mà quên gắn khách', k.don === 1 && k.chi === 300000 && /150\.000/.test(chu), `khách vẫn ${k.don} đơn, tổng chi ${k.chi}; đơn 150.000 nằm ở Khách lẻ`);
};
