const vao = async (t) => {
  const p = t.page; await t.mo('/dang-nhap'); const o = p.locator('.login-card input');
  await o.nth(0).fill('demo'); await o.nth(1).fill('admin@ketoan.local'); await o.nth(2).fill(t.env('SEED_ADMIN_PASSWORD'));
  await p.getByRole('button', { name: 'Đăng nhập', exact: true }).click(); await p.getByText('Xin chào').waitFor(); await p.waitForTimeout(1200);
};
const chonAV = async (t) => {
  await t.page.getByRole('button', { name: 'Chọn chi nhánh' }).click(); await t.page.getByText('An Việt - Cửa hàng 1').first().click(); await t.page.getByRole('button', { name: 'AV01' }).first().waitFor(); await t.page.waitForTimeout(500);
};
/** Bấm Báo cáo, gõ tên vào ô tìm, mở đúng báo cáo. */
const moBaoCao = async (t, go, ten) => {
  const p = t.page; await p.getByText('Báo cáo', { exact: true }).first().click();
  await p.getByPlaceholder('Tìm báo cáo theo tên hoặc mã').fill(go); await p.getByText(ten, { exact: true }).last().click();
  await p.locator('.rp-tim-ngoai:visible').waitFor(); await p.waitForTimeout(1500);
};
const ky = async (t, tu, den) => {
  for (const [n, v] of [['Từ ngày', tu], ['Đến ngày', den]]) { const o = t.page.locator(`input[title^="${n}"]:visible`); await o.fill(v); await o.press('Tab'); }
  await t.page.locator('.rp-tim-ngoai:visible').click(); await t.page.waitForTimeout(1800);
};
/** Dòng bảng đang hiện có chữ cho trước; o() đọc ô thứ i trên màn hình. */
const dong = (t, chu) => t.page.locator('tr:visible').filter({ hasText: chu }).last();
const ô = (t, chu, i) => dong(t, chu).locator('td').nth(i);
const o = async (t, chu, i) => t.tien(await ô(t, chu, i).innerText());
const oTon = (t, chu) => dong(t, chu).locator('td').filter({ hasText: /\d/ }).last();
/** Giữ Shift và lăn chuột trên bảng để xem các cột bên phải. */
const keoPhai = async (t, chu) => { const p = t.page; await dong(t, chu).hover({ position: { x: 300, y: 8 } }); await p.keyboard.down('Shift'); await p.mouse.wheel(0, 1500); await p.keyboard.up('Shift'); await p.waitForTimeout(400); };
const THANG = ['01/01/2027', '31/01/2027'];
/** Số trong ô lớn: nhãn một dòng, số ở dòng kế. */
const oLon = async (t, nhan) => t.tien((await t.page.locator('body').innerText()).match(new RegExp(nhan + '[^\\n]*\\n+\\s*(-?[\\d.]+)'))[1]);
export default async (t) => {
  const p = t.page; await vao(t); await chonAV(t);
  await t.chup('start', 1, 'Nút chi nhánh trên cùng đã đổi thành AV01', p.getByRole('button', { name: 'AV01' }).first());
  await moBaoCao(t, 'lãi gộp', 'Lãi gộp theo mặt hàng'); await ky(t, ...THANG);
  t.so('doanh-thu', await oLon(t, 'Doanh thu thuần')); t.so('gia-von', await oLon(t, 'Giá vốn')); t.so('lai-gop', await oLon(t, 'Lãi gộp \\('));
  await t.chup('lai-gop', 2, 'Báo cáo Lãi gộp theo mặt hàng tháng 01/2027: doanh thu 9.000.000, giá vốn 6.000.000, lãi gộp 3.000.000', [/^Doanh thu thuần/, /^Giá vốn/, /^Lãi gộp \(/].map((n) => p.getByText(n).first().locator('..')));
  await moBaoCao(t, 'tổng hợp tồn kho', 'Tổng hợp tồn kho');
  t.so('ton', await o(t, 'SP-A', 14)); await keoPhai(t, 'SP-A'); await t.chup('ton-kho', 3, 'Tổng hợp tồn kho: Sản phẩm A còn 40 cái, giá trị 4.000.000', [ô(t, 'SP-A', 13), ô(t, 'SP-A', 14)]);
  await moBaoCao(t, 'công nợ phải thu', 'Tổng hợp công nợ phải thu khách hàng');
  t.so('khach-no', await o(t, 'KH-BINH', 7)); await keoPhai(t, 'KH-BINH'); await t.chup('khach-no', 4, 'Khách mẫu Bình còn nợ 6.000.000 ở cột Số dư cuối kỳ', ô(t, 'KH-BINH', 7));
  await moBaoCao(t, 'sổ quỹ', 'Sổ quỹ tiền mặt');
  t.so('thuc-thu', await o(t, 'BH0001', 5)); t.so('tien-cuoi', t.tien((await dong(t, 'Số tồn cuối kỳ').innerText())));
  await t.chup('result', 5, 'Sổ quỹ tiền mặt: thu 3.000.000 từ đơn BH0001, số tồn cuối kỳ 13.000.000', oTon(t, 'Số tồn cuối kỳ'));
  await p.getByText('Tổng quan', { exact: true }).first().click(); await p.locator('.sidenav-toggle').click(); const k = p.locator('select:visible').filter({ hasText: 'Năm nay' }); await k.selectOption({ label: 'Năm nay' }); await p.waitForTimeout(1500);
  t.so('soat-tien', await oLon(t, '\\nTiền')); await t.chup('check', 6, 'Trang Tổng quan: Tiền 13.000.000, Phải thu 6.000.000, Doanh thu 9.000.000', k);
};
export const caSai = async (t) => {
  await vao(t); await chonAV(t); await moBaoCao(t, 'lãi gộp', 'Lãi gộp theo mặt hàng'); await ky(t, '01/12/2026', '31/12/2026');
  const bao = t.page.getByText('Không có hàng bán trong khoảng này'), dt = await oLon(t, 'Doanh thu thuần'), co = await bao.isVisible();
  await t.chup('nham-thang', 'ca-sai', 'Xem nhầm tháng 12/2026: doanh thu 0 và báo không có hàng bán trong khoảng này', bao);
  t.saiDung('Xem nhầm tháng', dt === 0 && co, `doanh thu ${dt}; ${co ? 'Không có hàng bán trong khoảng này' : 'không có lời báo'}`);
};
